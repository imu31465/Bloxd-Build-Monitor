# Changed — Bundle Modifications Report (Part 006 / 087)

- **Updated at**: `2026-12-04T01:13 JST`
- **Part**: `6 / 87` (**306** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 005](part-005.md) · [Part 007 →](part-007.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/110.js` (rnibpp.06cc369f → gn1nl.b9ab5dee · continued)

- **File**: `bundles/bloxd.io/chunks/js/110.js` (420 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a)

#### 403. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L25131-L25361` → after: `L32179-L32348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR32179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L32179-L32348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/110.js#L32179-L32348) · [Before (L25131-L25361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/110.js#L25131-L25361)

```diff
-     function No(UU, oU) {
-       return {
-         [UU]: {
-           x: oU
-         }
-       }
-     }
- 
-     function zo(UU) {
-       if (null === UU || "object" !== typeof UU || Array.isArray(UU)) return UU;
-       const oU = Object.keys(UU);
-       if (1 !== oU.length) return UU;
-       const yU = UU[oU[0]];
-       return null !== yU && "object" === typeof yU && !Array.isArray(yU) && "x" in yU ? yU.x : UU
-     }
- 
- ... (215 more removed lines; see GitHub link above)
+                             function yU(UU) {
+                               const uU = new DataView(UU),
+                                 FU = UU.byteLength < nU ? 0 : uU.getUint8(4);
+                               if (FU < pU || FU > gU || uU.getUint32(0, !0) !== aU) throw new Error(`Not a version ${pU}-${gU} replay telemetry chunk`);
+                               const hU = uU.getFloat64(5, !0),
+                                 EU = {
+                                   baseEpochMs: hU,
+                                   inputRecorded: FU >= 2,
+                                   frames: [],
+                                   states: [],
+                                   events: [],
+                                   actions: [],
+                                   keys: []
+                                 },
+                                 yU = UU => hU + uU.getUint32(UU, !0) / sU;
+                               let cU = nU;
+ ... (154 more added lines; see GitHub link above)
```

#### 404. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L25363-L25524` → after: `L32350-L32457`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR32350) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L32350-L32457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/110.js#L32350-L32457) · [Before (L25363-L25524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/110.js#L25363-L25524)

```diff
-     function Ry(UU) {
-       var oU;
-       const yU = {
-           entities: So(UU.entities, (UU => {
-             const oU = Xo(UU, Ho.n, Wo),
-               yU = oU.type ? (0, qU.w)(oU.type) : null;
-             return yU && (oU.type = "Mesh", oU.meshKind = yU.meshKind, oU.meshOpts = yU.meshOpts), oU
-           })),
-           items: So(UU.items, (UU => Xo(UU, Ho.q, Lo))),
-           camera: {
-             ...UU.camera,
-             charging: null !== (oU = UU.camera.charging) && void 0 !== oU && oU
-           },
-           uiElements: Xo(UU.uiElements, Ho.B, ((UU, oU) => "string" === typeof oU ? JSON.parse(oU) : oU)),
-           environment: Xo(UU.environment, Ho.u, Lo),
-           structuralEvents: UU.structuralEvents.map((UU => {
- ... (146 more removed lines; see GitHub link above)
+                             function pU(UU) {
+                               const uU = [],
+                                 FU = [];
+                               for (const [aU, gU] of Object.entries(UU.values))
+                                 for (const [UU, tU] of Object.entries(gU)) tU > 0 && (uU.push(Number(aU), Number(UU)), FU.push(tU));
+                               const tU = gU(uU, FU, 2);
+                               return null === tU ? {
+                                 minX: UU.minX,
+                                 maxX: UU.maxX,
+                                 minZ: UU.minZ,
+                                 maxZ: UU.maxZ
+                               } : {
+                                 minX: tU.min[0],
+                                 maxX: tU.max[0],
+                                 minZ: tU.min[1],
+                                 maxZ: tU.max[1]
+ ... (92 more added lines; see GitHub link above)
```

#### 405. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L25526-L25528` → after: `L32459-L32461`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR32459) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L32459-L32461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/110.js#L32459-L32461) · [Before (L25526-L25528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/110.js#L25526-L25528)

```diff
-         function ZU(UU) {
-           return typeof ky[UU] === Cy[14] ? ky[UU] = MU(My[UU]) : ky[UU]
-         }
+                             function sU(UU) {
+                               return Object.values(UU.frequencies).flatMap((UU => Object.values(UU).flatMap((UU => Object.values(UU)))))
+                             }
```

#### 406. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L25530-L25548` → after: `L32463-L32471`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR32463) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L32463-L32471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/110.js#L32463-L32471) · [Before (L25530-L25548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/110.js#L25530-L25548)

```diff
-         function nU() {
-           function UU(...UU) {
-             return UU[Cy[13]] = Cy[2], typeof ky[UU[Cy[1]]] === Cy[14] ? ky[UU[Cy[1]]] = function(...UU) {
-               for (ey(UU[Cy[13]] = Cy[2], UU[Cy[2]] = 'jeOqhbTJLkYoSaDCftrsVcFgZKpRNAInQUGPBHXmliWEMdwz}5?1&+%],6|90=)@_.`~"!7*4<v#:[{>(/$x;8u32^y', UU[Cy[0]] = "" + (UU[Cy[1]] || ""), UU[Cy[81]] = UU[Cy[0]].length, UU[Cy[16]] = [], UU[Cy[35]] = Cy[1], UU[Cy[58]] = Cy[1], UU[Cy[3 … [truncated]
-                 if (UU[Cy[32]] = UU[Cy[2]].indexOf(UU[Cy[0]][UU[-Cy[80]]]), UU[Cy[32]] !== -Cy[2])
-                   if (UU[Cy[33]] < Cy[1]) UU[Cy[33]] = UU[Cy[32]];
-                   else {
-                     ey(UU[Cy[33]] += UU[Cy[32]] * Cy[34], UU[Cy[35]] |= UU[Cy[33]] << UU[Cy[58]], UU[Cy[58]] += (UU[Cy[33]] & Cy[36]) > Cy[37] ? Cy[38] : Cy[39]);
-                     do {
-                       ey(UU[Cy[16]].push(UU[Cy[35]] & Cy[12]), UU[Cy[35]] >>= Cy[11], UU[Cy[58]] -= Cy[11])
-                     } while (UU[Cy[58]] > Cy[7]);
-                     UU[Cy[33]] = -Cy[2]
-                   } return UU[Cy[33]] > -Cy[2] && UU[Cy[16]].push((UU[Cy[35]] | UU[Cy[33]] << UU[Cy[58]]) & Cy[12]), Ky(UU[Cy[16]])
-             }(My[UU[Cy[1]]]) : ky[UU[Cy[1]]]
-           }! function(...UU) {
-             function oU(...UU) {
- ... (3 more removed lines; see GitHub link above)
+                             function GU(UU, uU, FU) {
+                               if (UU <= 0 || UU < uU.hiddenBelow) return 0;
+                               if (FU <= 0) return 1;
+                               const tU = Math.min(1, KU(UU, uU) / FU),
+                                 aU = tU * tU;
+                               return aU < vU ? 0 : aU
+                             }
+                             const PU = [62, 82, 106],
+                               hU = [.16, .55];
```

#### 407. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L25550-L25570` → after: `L32473-L32490`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR32473) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L32473-L32490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/110.js#L32473-L32490) · [Before (L25550-L25570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/110.js#L25550-L25570)

```diff
-             function yU(...UU) {
-               if (UU[Cy[13]] = Cy[2], UU[Cy[1]] >= Cy[47] && UU[Cy[1]] <= Cy[86]) {
-                 function oU(...UU) {
-                   for (ey(UU[Cy[13]] = Cy[2], UU[Cy[20]] = 'xPmGjHlcaoEDidMC(Jw]|rZ{<k7I@zF35U0Q/gN_BV>`Rv}$q2p=)+n1,K#&"XA:8?4S*[sy!9h6TL^Ou.;WYbtfe~%', UU[Cy[0]] = "" + (UU[Cy[1]] || ""), UU[Cy[87]] = UU[Cy[0]].length, UU[Cy[10]] = [], UU[Cy[8]] = Cy[1], UU[Cy[58]] = Cy[1], UU[ … [truncated]
-                     if (UU[Cy[89]] = UU[Cy[20]].indexOf(UU[Cy[0]][UU[-Cy[88]]]), UU[Cy[89]] !== -Cy[2])
-                       if (UU[Cy[7]] < Cy[1]) UU[Cy[7]] = UU[Cy[89]];
-                       else {
-                         ey(UU[Cy[7]] += UU[Cy[89]] * Cy[34], UU[Cy[8]] |= UU[Cy[7]] << UU[Cy[58]], UU[Cy[58]] += (UU[Cy[7]] & Cy[36]) > Cy[37] ? Cy[38] : Cy[39]);
-                         do {
-                           ey(UU[Cy[10]].push(UU[Cy[8]] & Cy[12]), UU[Cy[8]] >>= Cy[11], UU[Cy[58]] -= Cy[11])
-                         } while (UU[Cy[58]] > Cy[7]);
-                         UU[Cy[7]] = -Cy[2]
-                       } return UU[Cy[7]] > -Cy[2] && UU[Cy[10]].push((UU[Cy[8]] | UU[Cy[7]] << UU[Cy[58]]) & Cy[12]), Ky(UU[Cy[10]])
-                 }
- 
-                 function yU(...UU) {
- ... (5 more removed lines; see GitHub link above)
+                             function EU(UU, uU) {
+                               if (UU <= 0 || UU < uU.hiddenBelow) return 0;
+                               const [FU, tU] = hU;
+                               return FU + (tU - FU) * KU(UU, uU)
+                             }
+                             const yU = 5;
+ 
+                             function cU() {
+                               const [UU, uU] = hU;
+                               return `linear-gradient(to right, ${Array.from({length:yU},((FU,tU)=>{var aU;return`
+                               rgb($ {
+                                 (aU = UU + (uU - UU) * tU / (yU - 1), [0, 1, 2].map((UU => Math.round(LU[UU] + (PU[UU] - LU[UU]) * aU)))).join(", ")
+                               }) $ {
+                                 tU / yU * 100
+                               } % $ {
+                                 (tU + 1) / yU * 100
+ ... (2 more added lines; see GitHub link above)
```

#### 408. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L25572-L25574` → after: `L32492-L32522`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR32492) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L32492-L32522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/110.js#L32492-L32522) · [Before (L25572-L25574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/110.js#L25572-L25574)

```diff
-             function qU(...oU) {
-               return oU[Cy[13]] = Cy[19], UU[Cy[20]](oU[Cy[1]] >> oU[Cy[2]] & Cy[21] | Cy[49])
-             }
+                             function zU() {
+                               return `linear-gradient(to right, ${xU.map(((UU,uU)=>`rgb(${UU[0]}, ${UU[1]}, ${UU[2]}) ${uU/(xU.length-1)*100}%`)).join(", ")})`
+                             }
+                           }, 6690: (UU, uU, FU) => {
+                             FU.d(uU, {
+                               A: () => nU,
+                               B: () => JU,
+                               C: () => AU,
+                               F: () => NU,
+                               G: () => iU,
+                               H: () => pU,
+                               e: () => dU,
+                               h: () => GU,
+                               i: () => hU,
+                               j: () => sU,
+                               k: () => zU,
+ ... (15 more added lines; see GitHub link above)
```

#### 409. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L25576-L25579` → after: `L32524-L32540`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR32524) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L32524-L32540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/110.js#L32524-L32540) · [Before (L25576-L25579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/110.js#L25576-L25579)

```diff
-             function RU(oU) {
-               var RU;
-               return (oU & Cy[91]) == Cy[1] ? UU[Cy[20]](oU) : (RU = "", (oU & Cy[92]) == Cy[1] ? RU = UU[Cy[20]](oU >> Cy[22] & Cy[50] | Cy[62]) : (oU & Cy[93]) == Cy[1] ? ey(yU(oU), RU = UU[Cy[20]](oU >> Cy[24] & Cy[51] | Cy[65]), RU += qU(oU, Cy[22])) : (oU & Cy[94]) == Cy[1]  … [truncated]
-             }
+                             function pU(UU) {
+                               const uU = UU.plays.data.length,
+                                 FU = Date.parse(`${UU.endDay}T00:00:00Z`);
+                               return UU.plays.data.map(((tU, pU) => {
+                                 const nU = UU.totalDurationMs.data[pU],
+                                   NU = UU.playtimeSamples.data[pU];
+                                 return {
+                                   dateMs: FU - (uU - 1 - pU) * aU,
+                                   plays: tU,
+                                   uniquePlayers: UU.uniquePlayers.data[pU],
+                                   avgSessionMs: gU(nU, NU),
+                                   totalDurationMs: nU,
+                                   playtimeSamples: NU,
+                                   sessionsPerPlayer: UU.sessionsPerPlayer.data[pU]
+                                 }
+                               }))
+ ... (1 more added lines; see GitHub link above)
```

#### 410. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L25581-L25603` → after: `L32542-L32544`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR32542) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L32542-L32544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/110.js#L32542-L32544) · [Before (L25581-L25603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/110.js#L25581-L25603)

```diff
-             function DU(...oU) {
-               if (oU[Cy[13]] = Cy[1], UU[Cy[0]] >= UU[Cy[76]]) {
-                 function yU(...UU) {
-                   for (ey(UU[Cy[13]] = Cy[2], UU[Cy[2]] = 'kDR/&tLxM3C;J+Xp@u7!6<%:VI^Zj=~$gHG}8]o>qT*9zd?fwy2Qe_51hbm{W|40sU",i`BAv[(Kl#cYn)aFSrPNOE.', UU[Cy[0]] = "" + (UU[Cy[1]] || ""), UU[-Cy[96]] = UU[Cy[0]].length, UU[Cy[16]] = [], UU[Cy[8]] = Cy[1], UU[-Cy[98]] = Cy[1], UU … [truncated]
-                     if (UU[-Cy[97]] = UU[Cy[2]].indexOf(UU[Cy[0]][UU[Cy[3]]]), UU[-Cy[97]] !== -Cy[2])
-                       if (UU[Cy[7]] < Cy[1]) UU[Cy[7]] = UU[-Cy[97]];
-                       else {
-                         ey(UU[Cy[7]] += UU[-Cy[97]] * Cy[34], UU[Cy[8]] |= UU[Cy[7]] << UU[-Cy[98]], UU[-Cy[98]] += (UU[Cy[7]] & Cy[36]) > Cy[37] ? Cy[38] : Cy[39]);
-                         do {
-                           ey(UU[Cy[16]].push(UU[Cy[8]] & Cy[12]), UU[Cy[8]] >>= Cy[11], UU[-Cy[98]] -= Cy[11])
-                         } while (UU[-Cy[98]] > Cy[7]);
-                         UU[Cy[7]] = -Cy[2]
-                       } return UU[Cy[7]] > -Cy[2] && UU[Cy[16]].push((UU[Cy[8]] | UU[Cy[7]] << UU[-Cy[98]]) & Cy[12]), Ky(UU[Cy[16]])
-                 }
- 
-                 function qU(...UU) {
- ... (7 more removed lines; see GitHub link above)
+                             function nU(UU, uU) {
+                               return UU.slice(Math.max(0, UU.length - uU))
+                             }
```

#### 411. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L25605-L26938` → after: `L32546-L32551`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR32546) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L32546-L32551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/110.js#L32546-L32551) · [Before (L25605-L26938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/110.js#L25605-L26938)

```diff
-             function VU(...oU) {
-               if (oU[Cy[13]] = Cy[1], ey(oU[Cy[76]] = Cy[15], oU[-Cy[63]] = Cy[15], oU[Cy[35]] = Cy[15], oU[Cy[58]] = Cy[15], oU[-Cy[102]] = Cy[15]), UU[Cy[0]] > UU[Cy[76]]) throw Error(ZU(116));
-               if (UU[Cy[0]] == UU[Cy[76]]) return Cy[27];
-               if (ey(oU[Cy[76]] = UU[Cy[10]][UU[Cy[0]]] & Cy[12], UU[Cy[0]]++), (oU[Cy[76]] & Cy[49]) == Cy[1]) return oU[Cy[76]];
-               if ((oU[Cy[76]] & Cy[65]) == Cy[62]) {
-                 if (ey(oU[-Cy[63]] = DU(), oU[-Cy[102]] = (oU[Cy[76]] & Cy[50]) << Cy[22] | oU[-Cy[63]]), oU[-Cy[102]] >= Cy[49]) return oU[-Cy[102]];
-                 throw Error(ZU(Cy[103]))
-               }
-               if ((oU[Cy[76]] & Cy[18]) == Cy[65]) {
-                 if (ey(oU[-Cy[63]] = DU(), oU[Cy[35]] = DU(), oU[-Cy[102]] = (oU[Cy[76]] & Cy[51]) << Cy[24] | oU[-Cy[63]] << Cy[22] | oU[Cy[35]]), oU[-Cy[102]] >= Cy[104]) return yU(oU[-Cy[102]]), oU[-Cy[102]];
-                 throw Error(ZU(Cy[103]))
-               }
-               if ((oU[Cy[76]] & Cy[105]) == Cy[18] && (ey(oU[-Cy[63]] = DU(), oU[Cy[35]] = DU(), oU[Cy[58]] = DU(), oU[-Cy[102]] = (oU[Cy[76]] & Cy[7]) << Cy[52] | oU[-Cy[63]] << Cy[24] | oU[Cy[35]] << Cy[22] | oU[Cy[58]]), oU[-Cy[102]] >= Cy[45] && oU[-Cy[102]] <= Cy[106])) retu … [truncated]
-               throw Error(function(...UU) {
-                 return UU[Cy[13]] = Cy[2], typeof ky[UU[Cy[1]]] === Cy[14] ? ky[UU[Cy[1]]] = function(...UU) {
-                   for (ey(UU[Cy[13]] = Cy[2], UU[Cy[2]] = 'x1#^~o5Z>AHP[u<b*;dST+z7]%._n36=Bh`Gq}LDKs{QFC8MmyI$Y?R&j9ikteE,Vv/clwf":OJ4W)a02(gprUN!|@X', UU[Cy[19]] = "" + (UU[Cy[1]] || ""), UU[Cy[99]] = UU[Cy[19]].length, UU[Cy[10]] = [], UU[Cy[35]] = Cy[1], UU[-Cy[101]] = Cy[1], … [truncated]
- ... (1318 more removed lines; see GitHub link above)
+                             function NU(UU, uU) {
+                               return UU.map((UU => ({
+                                 dateMs: UU.dateMs,
+                                 value: UU[uU]
+                               })))
+                             }
```

#### 412. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L26940-L26943` → after: `L32553-L32559`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR32553) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L32553-L32559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/110.js#L32553-L32559) · [Before (L26940-L26943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/110.js#L26940-L26943)

```diff
-     function YU(UU) {
-       var oU;
-       return "string" === typeof UU && OU && null !== (oU = aU.get(UU.toLowerCase())) && void 0 !== oU ? oU : null
-     }
+                             function dU(UU, uU) {
+                               const FU = uU.bucketMinutes * tU,
+                                 aU = uU.ccuEndBucketMs - (UU - 1) * FU;
+                               return Array.from({
+                                 length: UU
+                               }, ((UU, uU) => aU + uU * FU))
+                             }
```

#### 413. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L26945-L27168` → after: `L32561-L32587`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR32561) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L32561-L32587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/110.js#L32561-L32587) · [Before (L26945-L27168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/110.js#L26945-L27168)

```diff
-     function QU(UU) {
-       return JU.add(UU), () => {
-         JU.delete(UU)
-       }
-     }
-   },
-   39530: (UU, oU, yU) => {
-     function qU(UU, oU) {
-       for (let yU = 0; yU < UU.length; yU++)
-         if (UU[yU].identifier === oU) return UU[yU];
-       return null
-     }
- 
-     function RU(UU, oU) {
-       return null !== qU(UU, oU)
-     }
- ... (208 more removed lines; see GitHub link above)
+                             function AU(UU, uU) {
+                               const FU = dU(UU.data.length, uU);
+                               return UU.data.map(((UU, uU) => ({
+                                 dateMs: FU[uU],
+                                 value: UU
+                               })))
+                             }
+                             const oU = 7,
+                               WU = 12,
+                               KU = 48,
+                               xU = 8;
+ 
+                             function LU(UU, uU) {
+                               let FU = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
+                               const tU = UU.reduce(((UU, uU) => {
+                                 var FU, tU, aU, gU;
+ ... (11 more added lines; see GitHub link above)
```

#### 414. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L27170-L27172` → after: `L32589-L32591`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR32589) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L32589-L32591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/110.js#L32589-L32591) · [Before (L27170-L27172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/110.js#L27170-L27172)

```diff
-     function PU() {
-       return document.documentElement.classList.contains(kU.l)
-     }
+                             function eU(UU, uU) {
+                               return bU(Math.max(0, ...UU.map((UU => uU(UU).length))))
+                             }
```

#### 415. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L27174-L27301` → after: `L32593-L32622`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR32593) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L32593-L32622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/110.js#L32593-L32622) · [Before (L27174-L27301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/110.js#L27174-L27301)

```diff
-     function pU(UU) {
-       return !(UU instanceof HTMLElement) || UU.offsetWidth <= 0 || UU.offsetHeight <= 0 ? null : {
-         width: UU.offsetWidth,
-         height: UU.offsetHeight
-       }
-     }
- 
-     function mU(UU, oU) {
-       const yU = UU => Math.min(65535, Math.round(4 * UU));
-       return (yU(UU) | yU(oU) << 16) >>> 0
-     }
- 
-     function CU(UU) {
-       return {
-         x: UU.left + UU.width / 2,
-         y: UU.top + UU.height / 2,
- ... (112 more removed lines; see GitHub link above)
+                             function bU(UU) {
+                               return Math.max(KU, Math.ceil(UU * oU) + WU)
+                             }
+                             const qU = [1, 2, 5],
+                               CU = 6;
+ 
+                             function vU(UU, uU) {
+                               if (!(UU > 0)) return;
+                               const FU = 10 ** Math.floor(Math.log10(UU / CU)),
+                                 tU = uU ? FU : Math.max(1, FU);
+                               let aU;
+                               for (const nU of [tU, 10 * tU])
+                                 for (const FU of qU) {
+                                   const tU = FU * nU;
+                                   if (!uU && !Number.isInteger(tU)) continue;
+                                   const gU = Math.ceil(UU / tU - 1e-9);
+ ... (14 more added lines; see GitHub link above)
```

#### 416. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L27303-L27500` → after: `L32624-L32643`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR32624) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L32624-L32643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/110.js#L32624-L32643) · [Before (L27303-L27500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/110.js#L27303-L27500)

```diff
-     function VU(UU, oU) {
-       return {
-         ...DU(UU, oU),
-         help: oU ? "wasmUnsupported:stillBlockedHelpApp" : `wasmUnsupported:${UU}StillHelp`
-       }
-     }
- 
-     function kU(UU) {
-       return {
-         icon: "face-dizzy",
-         title: `wasmUnsupported:${UU}Title`,
-         help: "wasmScreens:noContextHelp",
-         helpValues: {},
-         discordLink: !1,
-         confirm: "general:tryAgain",
-         cancel: "general:back"
- ... (182 more removed lines; see GitHub link above)
+                             function iU(UU, uU) {
+                               const FU = UU.reduce(((UU, uU) => UU + uU), 0);
+                               if (0 === FU) return null;
+                               let tU = FU;
+                               const aU = UU.map(((UU, uU) => {
+                                 const aU = {
+                                   minute: uU,
+                                   percent: tU / FU * 100,
+                                   sessions: tU
+                                 };
+                                 return tU -= UU, aU
+                               }));
+                               return {
+                                 totalSessions: FU,
+                                 maxBucketMinute: uU,
+                                 points: aU
+ ... (4 more added lines; see GitHub link above)
```

#### 417. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L27502-L27747` → after: `L32645-L32657`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR32645) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L32645-L32657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/110.js#L32645-L32657) · [Before (L27502-L27747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/110.js#L27502-L27747)

```diff
-     function MU(UU) {
-       const oU = [],
-         yU = new Set,
-         qU = UU => {
-           if (yU.has(UU)) return;
-           const RU = kU[UU];
-           if (RU) {
-             yU.add(UU);
-             for (const UU of RU.dependencies) qU(UU);
-             oU.push(UU)
-           }
-         };
-       for (const RU of UU) qU(RU);
-       return oU
-     }
-   },
- ... (230 more removed lines; see GitHub link above)
+                             function PU(UU, uU) {
+                               var FU, tU;
+                               return null !== (FU = null === (tU = UU[uU]) || void 0 === tU ? void 0 : tU.percent) && void 0 !== FU ? FU : null
+                             }
+ 
+                             function hU(UU) {
+                               const uU = UU.points.findIndex((UU => UU.percent <= 50));
+                               return {
+                                 percentStayedSessions: PU(UU.points, sU),
+                                 percentLongSessions: PU(UU.points, GU),
+                                 medianMinute: -1 === uU ? UU.maxBucketMinute : uU
+                               }
+                             }
```

#### 418. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L27749-L27751` → after: `L32659-L32661`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR32659) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L32659-L32661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/110.js#L32659-L32661) · [Before (L27749-L27751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/110.js#L27749-L27751)

```diff
-     function VU(UU) {
-       return "string" !== typeof UU ? UU : Object.hasOwn(DU, UU) ? DU[UU] : null
-     }
+                             function EU(UU) {
+                               return `${Math.round(UU)}%`
+                             }
```

#### 419. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L27753-L27755` → after: `L32663-L32665`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR32663) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L32663-L32665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/110.js#L32663-L32665) · [Before (L27753-L27755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/110.js#L27753-L27755)

```diff
-     function kU(UU, oU, yU) {
-       return Math.min(yU, Math.max(oU, UU))
-     }
+                             function yU(UU) {
+                               return `${UU.toFixed(1)}%`
+                             }
```

#### 420. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L27757-L27806` → after: `L32667-L32742`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR32667) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L32667-L32742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/110.js#L32667-L32742) · [Before (L27757-L27806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/110.js#L27757-L27806)

```diff
-     function MU(UU) {
-       const oU = kU(UU.durationMs, 10, 500),
-         yU = kU(UU.attackMs, 0, oU),
-         {
-           intonation: RU
-         } = UU;
-       return {
-         waveform: qU.includes(UU.waveform) ? UU.waveform : "sine",
-         pitchHz: kU(UU.pitchHz, 20, 4e3),
-         glideSemitones: kU(UU.glideSemitones, -24, 24),
-         durationMs: oU,
-         attackMs: yU,
-         releaseMs: kU(UU.releaseMs, 0, oU - yU),
-         lowpassHz: null === UU.lowpassHz ? null : kU(UU.lowpassHz, 20, 2e4),
-         volume: kU(UU.volume, 0, 2),
-         intonation: {
- ... (34 more removed lines; see GitHub link above)
+                             function cU(UU, uU) {
+                               return UU >= uU ? `${UU}m+` : `${UU}m`
+                             }
+ 
+                             function zU(UU) {
+                               return Math.round(UU).toLocaleString("en-US")
+                             }
+ 
+                             function JU(UU) {
+                               return {
+                                 avgDailyPlays: 0 === UU.activeDays ? null : UU.plays / UU.activeDays,
+                                 avgSessionMs: gU(UU.totalDurationMs, UU.playtimeSamples),
+                                 sessionsPerPlayer: 0 === UU.uniquePlayers ? null : UU.plays / UU.uniquePlayers
+                               }
+                             }
+ 
+ ... (60 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/111.js` (rnibpp.06cc369f → gn1nl.b9ab5dee)

- **File**: `bundles/bloxd.io/chunks/js/111.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4)

#### 1. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L4-L7` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/111.js#L4-L6) · [Before (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/111.js#L4-L7)

```diff
-   6277: (UU, oU, yU) => {
-     yU.d(oU, {
-       e: () => eU,
-       g: () => wU
+   6402: (UU, uU, FU) => {
+     FU.r(uU), FU.d(uU, {
+       default: () => tU
```

#### 2. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L9-L871` → after: `L8-L4553`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L8-L4553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/111.js#L8-L4553) · [Before (L9-L871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/111.js#L9-L871)

```diff
-     var qU = yU(1644),
-       RU = yU(28);
-     var DU = yU(411);
-     var VU = yU(734);
-     var kU = yU(3725),
-       MU = yU(6282),
-       ZU = yU(6307),
-       nU = yU(6316);
-     class TU {
-       constructor(UU, oU, yU, qU, RU, DU) {
-         this.id = UU, this.type = oU, this.parameters = yU, this.tearDownNotification = qU, this.onDonePromise = RU, this.resolveRequest = DU
-       }
-     }
-     const hU = new Set(["primary-fire", "alt-fire", "TouchDig", "TouchInteract", "TouchBoost"]);
-     class PU {
-       constructor(UU, oU, yU, qU, RU, DU) {
- ... (847 more removed lines; see GitHub link above)
+     const tU = String.raw`export interface GameApi {
+ 		/** The ID of the player running the code.
+ 		 *
+ 		 * Lobby code usually has nobody running it, so this is null.
+ 		 */
+ 		myId: string | null
+ 		/** The position of the code block or press to code board */
+ 		thisPos: [number, number, number]
+ 		/** The owner of the current custom lobby */
+ 		lobbyOwnerId: string | null
+ 		/**
+  * Get position of a player / entity.
+  * @param entityId
+  */
+ getPosition(entityId: EntityId): Pos
+ /**
+ ... (4530 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/112.js` (rnibpp.06cc369f → gn1nl.b9ab5dee)

- **File**: `bundles/bloxd.io/chunks/js/112.js` (52 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e)

#### 1. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/112.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/112.js#L2)

```diff
- export const ids = [112];
+ export const ids = [112, 271];
```

#### 2. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L4` → after: `L4-L646`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L4-L646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/112.js#L4-L646) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/112.js#L4)

```diff
-   44128: (UU, oU, yU) => {
+   39879: (UU, uU, FU) => {
+     FU.d(uU, {
+       c: () => mU,
+       g: () => TU
+     });
+     var tU = FU(55),
+       aU = FU(2400),
+       gU = FU(39888),
+       pU = FU.n(gU),
+       nU = FU(6053),
+       NU = FU(2363),
+       dU = FU(1789),
+       AU = FU(101),
+       oU = FU(121),
+       WU = FU(384),
+       KU = FU(1331),
+ ... (627 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L9` → after: `L853-L27160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR853) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L853-L27160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/112.js#L853-L27160) · [Before (L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/112.js#L9)

```diff
-     let qU = Number.NEGATIVE_INFINITY;
+     var tU = FU(55),
+       aU = FU(25),
+       gU = FU(34);
+     let pU = null;
+     async function nU() {
+       var UU, uU;
+       return pU ??= Promise.resolve().then((() => FU(1345))).then((UU => UU.userContextManager)), null !== (UU = null === (uU = (await pU).peekCurrentUserContextOwner()) || void 0 === uU ? void 0 : uU.whamm) && void 0 !== UU ? UU : null
+     }
+     class NU {
+       constructor(UU) {
+         this.storageKey = UU, this.player = null, this.accountChanges = 0, this.unsaved = new Map, this.listeners = new Set, this.listening = !1, this.subscribe = UU => (this.listen(), this.listeners.add(UU), () => {
+           this.listeners.delete(UU)
+         })
+       }
+       get() {
+         var UU, uU;
+ ... (26292 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L12` → after: `L27163-L27453`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR27163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L27163-L27453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/112.js#L27163-L27453) · [Before (L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/112.js#L12)

```diff
-       qU = performance.now()
+       return nU.e.errorWithCode("Left the game while it loaded", gU.i.REQUEST_TO_MATCHMAKING, {
+         severity: "low",
+         oU: !0
+       })
+     }
+ 
+     function MU(UU, uU, FU, aU, gU) {
+       const pU = XU(UU);
+       !(0, tU.Q)(pU) && (0, GU.k)() && bU.e.getLobbyKnownPlayers(FU, uU, pU).then((UU => {
+         !0 !== (null === aU || void 0 === aU ? void 0 : aU.aborted) && (0, GU.o)(UU.knownPlayers, gU)
+       })).catch((UU => {
+         console.warn("Couldn't read the lobby's friends and network players", UU), !0 !== (null === aU || void 0 === aU ? void 0 : aU.aborted) && (0, GU.o)([], gU)
+       }))
+     }
+ 
+     function XU(UU) {
+ ... (275 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L16` → after: `L27457`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR27457) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L27457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/112.js#L27457) · [Before (L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/112.js#L16)

```diff
-       return oU - qU <= UU
+       return null !== tU(UU, uU)
```

#### 6. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L19` → after: `L27464`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR27464) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L27464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/112.js#L27464) · [Before (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/112.js#L19)

```diff
-   6282: (UU, oU, yU) => {
+   40200: (UU, uU, FU) => {
```

#### 7. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L22-L25` → after: `L27467`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR27467) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L27467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/112.js#L27467) · [Before (L22-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/112.js#L22-L25)

```diff
-       E: () => KU,
-       H: () => VU,
-       I: () => kU,
-       J: () => OU,
+       b: () => NU,
```

#### 8. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L27-L28` → after: `L27469-L27470`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR27469) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L27469-L27470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/112.js#L27469-L27470) · [Before (L27-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/112.js#L27-L28)

```diff
-       e: () => eU,
-       i: () => AU,
+       g: () => nU,
+       k: () => ZU,
```

#### 9. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L32` → after: `L27476`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR27476) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L27476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/112.js#L27476) · [Before (L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/112.js#L32)

```diff
-       s: () => FU,
+       r: () => QU,
```

#### 10. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L34-L35` → after: `L27478-L27632`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR27478) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L27478-L27632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/112.js#L27478-L27632) · [Before (L34-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/112.js#L34-L35)

```diff
-       w: () => JU,
-       x: () => GU
+       v: () => IU,
+       y: () => jU
+     });
+     var tU = FU(34);
+     const aU = {
+         codeBlock: ["codeBlockIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "worldCodeButton", "exportButton", "helpButton"],
+         worldCode: ["worldCodeIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "exportButton", "helpButton"]
+       },
+       gU = ["docsButton", "docsPanel", "docsClientOptionsTab", "docsClientOptions", "docsApiReferenceTab", "docsApiReference", "docsCallbacksTab", "docsCallbacks", "hideDocsButton"],
+       pU = ["aiHelperButton", "aiPanel", "aiAskBox", "aiModelChip", "aiAnswer", "aiEdits", "aiGear", "aiNotes", "aiGameSettings", "hideAiHelperButton"],
+       nU = gU.filter((UU => "docsButton" !== UU)),
+       NU = pU.filter((UU => "aiHelperButton" !== UU)),
+       dU = "codeEditorTutorials",
+       AU = {
+         codeBlockIntro: "codeBlockIntroShown",
+         worldCodeIntro: "worldCodeIntroShown"
+ ... (139 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L37` → after: `L27634-L27643`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR27634) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L27634-L27643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/112.js#L27634-L27643) · [Before (L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/112.js#L37)

```diff
-     var qU = yU(6290);
+     var tU = FU(22),
+       aU = FU(3850),
+       gU = FU(3855),
+       pU = FU(3862),
+       nU = FU(4003),
+       NU = FU(25);
+ 
+     function dU(UU, uU) {
+       return (!(0, pU.d)() || 0 === UU && 0 === uU) && (0, gU.A)(aU.j.Joystick, 0, UU, uU, 0)
+     }
```

#### 12. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L39-L41` → after: `L27645-L27651`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR27645) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L27645-L27651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/112.js#L27645-L27651) · [Before (L39-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/112.js#L39-L41)

```diff
-       lockPointer: () => !1,
-       unlockPointer: () => {},
-       leaveGame: () => {}
+       Action1: 1,
+       Action2: 2,
+       Action3: 3,
+       Attack: 4,
+       Use: 5,
+       Interact: 6,
+       Boost: 7
```

#### 13. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L46` → after: `L27655-L27665`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR27655) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L27655-L27665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/112.js#L27655-L27665) · [Before (L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/112.js#L46)

```diff
-       DU = null !== UU && void 0 !== UU ? UU : RU
+       return UU.classList.contains("TouchKeyHit") && KU() ? null : UU.firstElementChild
+     }
+ 
+     function WU(UU) {
+       return UU.classList.contains("TouchKeyHit") && !UU.classList.contains("CanvasZone") ? {
+         whole: !KU(),
+         keyBox: null
+       } : {
+         whole: !1,
+         keyBox: xU(oU(UU))
+       }
```

#### 14. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L50` → after: `L27669`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR27669) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L27669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/112.js#L27669) · [Before (L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/112.js#L50)

```diff
-       return DU
+       return document.documentElement.classList.contains(nU.l)
```

#### 15. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L63-L64` → after: `L27673-L27675`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR27673) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L27673-L27675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/112.js#L27673-L27675) · [Before (L63-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/112.js#L63-L64)

```diff
-       return MU.add(UU), () => {
-         MU.delete(UU)
+       return !(UU instanceof HTMLElement) || UU.offsetWidth <= 0 || UU.offsetHeight <= 0 ? null : {
+         width: UU.offsetWidth,
+         height: UU.offsetHeight
```

#### 16. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L69-L73` → after: `L27680-L27681`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR27680) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L27680-L27681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/112.js#L27680-L27681) · [Before (L69-L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/112.js#L69-L73)

```diff
-       for (const qU of MU) try {
-         qU(UU)
-       } catch (yU) {
-         oU(yU)
-       }
+       const FU = UU => Math.min(65535, Math.round(4 * UU));
+       return (FU(UU) | FU(uU) << 16) >>> 0
```

#### 17. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L77-L78` → after: `L27685-L27750`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR27685) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L27685-L27750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/112.js#L27685-L27750) · [Before (L77-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/112.js#L77-L78)

```diff
-       return ZU.add(UU), () => {
-         ZU.delete(UU)
+       return {
+         x: UU.left + UU.width / 2,
+         y: UU.top + UU.height / 2,
+         radius: Math.min(UU.width, UU.height) / 2
+       }
+     }
+     const bU = new class {
+       constructor(UU) {
+         this.write = UU, this.elements = new Map, this.canvasLeft = 0, this.canvasTop = 0
+       }
+       set(UU, uU) {
+         let FU = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
+         uU ? this.elements.set(UU, {
+           element: uU,
+           hidden: FU
+         }) : this.elements.delete(UU), this.measureOne(UU)
+ ... (50 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L83-L88` → after: `L27774-L27797`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR27774) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L27774-L27797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/112.js#L27774-L27797) · [Before (L83-L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/112.js#L83-L88)

```diff
-       const yU = nU < 0 ? 0 : UU - nU;
-       nU = UU;
-       for (const RU of ZU) try {
-         RU(yU)
-       } catch (qU) {
-         oU(qU)
+       return "download" === UU ? {
+         icon: "wifi",
+         title: "wasmScreens:downloadFailedTitle",
+         help: "wasmScreens:downloadFailedHelp",
+         helpValues: {},
+         discordLink: !1,
+         confirm: "general:tryAgain",
+         cancel: "general:back"
+       } : "memory" === UU || "noContext" === UU || "graphicsLost" === UU ? {
+         icon: "face-dizzy",
+         title: `wasmUnsupported:${UU}Title`,
+         help: `wasmUnsupported:${UU}Help${uU?"App":""}`,
+         helpValues: {},
+         discordLink: !1,
+         confirm: "general:tryAgain",
+         cancel: "general:back"
+ ... (8 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L92-L94` → after: `L27801-L27804`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR27801) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L27801-L27804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/112.js#L27801-L27804) · [Before (L92-L94)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/112.js#L92-L94)

```diff
-     function lU(UU) {
-       return TU.add(UU), () => {
-         TU.delete(UU)
+     function pU(UU, uU) {
+       return {
+         ...gU(UU, uU),
+         help: uU ? "wasmUnsupported:stillBlockedHelpApp" : `wasmUnsupported:${UU}StillHelp`
```

#### 20. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L99-L100` → after: `L27809-L27816`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR27809) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L27809-L27816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/112.js#L27809-L27816) · [Before (L99-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/112.js#L99-L100)

```diff
-       return hU.add(UU), () => {
-         hU.delete(UU)
+       return {
+         icon: "face-dizzy",
+         title: `wasmUnsupported:${UU}Title`,
+         help: "wasmScreens:noContextHelp",
+         helpValues: {},
+         discordLink: !1,
+         confirm: "general:tryAgain",
+         cancel: "general:back"
```

#### 21. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L105-L106` → after: `L27820-L27831`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR27820) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L27820-L27831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/112.js#L27820-L27831) · [Before (L105-L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/112.js#L105-L106)

```diff
-     function aU(UU) {
-       rU += UU
+     function NU(UU, uU) {
+       return {
+         icon: "face-dizzy",
+         title: "wasmScreens:crashTitle",
+         help: uU ? "wasmScreens:crashHelp" : "wasmScreens:crashHelpNoDiscord",
+         helpValues: {
+           code: UU.code
+         },
+         discordLink: uU,
+         confirm: "general:reload",
+         cancel: "general:back"
+       }
```

#### 22. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L110-L111` → after: `L27835-L27843`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR27835) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L27835-L27843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/112.js#L27835-L27843) · [Before (L110-L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/112.js#L110-L111)

```diff
-       const UU = rU;
-       return rU = 0, UU
+       return {
+         icon: "face-dizzy",
+         title: "wasmScreens:turnstilePageTitle",
+         help: "wasmScreens:turnstilePageHelp",
+         helpValues: {},
+         discordLink: !1,
+         confirm: "general:ok",
+         cancel: null
+       }
```

#### 23. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L114-L116` → after: `L27846-L27856`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR27846) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L27846-L27856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/112.js#L27846-L27856) · [Before (L114-L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/112.js#L114-L116)

```diff
-     function JU(UU) {
-       return mU.add(UU), () => {
-         mU.delete(UU)
+     function AU(UU, uU, FU) {
+       return {
+         icon: "wifi",
+         title: "wasmScreens:disconnectedTitle",
+         help: FU ? "wasmScreens:reconnectingHelp" : "wasmScreens:disconnectedHelp",
+         helpValues: {
+           reason: UU.reason
+         },
+         discordLink: null === UU.name,
+         confirm: uU ? "general:reconnect" : UU.requiresRefresh ? "general:reload" : "general:ok",
+         cancel: null
```

#### 24. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L121-L123` → after: `L27866`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR27866) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L27866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/112.js#L27866) · [Before (L121-L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/112.js#L121-L123)

```diff
-       return CU.add(UU), () => {
-         CU.delete(UU)
-       }
+       return [UU[0] + .5, UU[1] + .5, UU[2] + .5]
```

#### 25. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L126-L127` → after: `L27883-L27884`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR27883) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L27883-L27884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/112.js#L27883-L27884) · [Before (L126-L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/112.js#L126-L127)

```diff
-     function YU() {
-       PU = 0, pU = 0, nU = -1
+     function aU(UU) {
+       return `${tU}${UU}`
```

#### 26. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L130-L134` → after: `L27887-L27888`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR27887) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L27887-L27888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/112.js#L27887-L27888) · [Before (L130-L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/112.js#L130-L134)

```diff
-     function QU(UU, oU) {
-       if ("paced" === UU) return pU += oU, null;
-       if ("drawn" !== UU && "skipped" !== UU) return null;
-       const yU = oU + pU;
-       return pU = 0, yU
+     function gU(UU) {
+       return UU.slice(tU.length)
```

#### 27. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L137-L167` → after: `L27891-L27896`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR27891) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L27891-L27896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/112.js#L27891-L27896) · [Before (L137-L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/112.js#L137-L167)

```diff
-     function AU(UU, oU, yU, RU) {
-       const DU = (0, qU.h)(oU),
-         VU = UU > 0 ? performance.now() : 0;
-       for (let qU = 0; qU < UU; qU++)
-         for (const UU of mU) try {
-           UU()
-         } catch (kU) {
-           RU(kU)
-         }
-       if (UU > 0 && aU(performance.now() - VU), null !== yU) {
-         for (const UU of TU) try {
-           UU(yU)
-         } catch (kU) {
-           RU(kU)
-         }
-         PU += yU
- ... (15 more removed lines; see GitHub link above)
+     function pU(UU) {
+       return UU.startsWith(aU("game-server-"))
+     }
+ 
+     function nU(UU) {
+       return /^game-server-[a-z0-9-]+\.bloxd\.io$/i.test(UU)
```

#### 28. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L170` → after: `L27900`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR27900) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L27900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/112.js#L27900) · [Before (L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/112.js#L170)

```diff
-   44104: (UU, oU, yU) => {
+   39800: (UU, uU, FU) => {
```

#### 29. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L175-L182` → after: `L27917-L28013`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR27917) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L27917-L28013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/112.js#L27917-L28013) · [Before (L175-L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/112.js#L175-L182)

```diff
-       stop: () => qU,
-       fade: () => qU,
-       rate: () => qU,
-       getVolume: () => 0,
-       getRelativeVolume: () => 0,
-       setRelativeVolume: () => qU,
-       setPannerAttr: () => qU,
-       setPosition: () => qU
+         files: {
+           "debugLog.ts": "export function debugLog(message: string): void {\n\tconsole.log(`[debug] ${message}`)\n}\n",
+           "index.ts": 'import type { PlayerId } from "@bloxd"\nimport { debugLog } from "./debugLog"\n\nonPlayerJoin = (player: PlayerId) => {\n\tapi.log(`Player ${player} joined - Love from Debug Plugin!`)\n}\n\nexport { debugLog }\n'
+         },
+         dependencies: [],
+         bundledSource: 'var __defProp = Object.defineProperty;\nvar __getOwnPropDesc = Object.getOwnPropertyDescriptor;\nvar __getOwnPropNames = Object.getOwnPropertyNames;\nvar __hasOwnProp = Object.prototype.hasOwnProperty;\nvar __export = (target, all) => {\n  for (var name in … [truncated]
+         types: "declare function debugLog(message: string): void;\n\nexport { debugLog };\n"
+       },
+       aU = {
+         files: {
+           "index.ts": 'import type { CustomTextStyling, DialogueText, PlayerId, SpeechVoice } from "@bloxd"\nimport { clearTimeout, setTimeout, TimeoutId } from "@plugins/helpers"\n\n/** Long enough to read most lines once they have appeared. */\nconst DEFAULT_DURATION_MS = 6000\ … [truncated]
+         },
+         dependencies: ["helpers"],
+         bundledSource: 'var __defProp = Object.defineProperty;\nvar __getOwnPropDesc = Object.getOwnPropertyDescriptor;\nvar __getOwnPropNames = Object.getOwnPropertyNames;\nvar __hasOwnProp = Object.prototype.hasOwnProperty;\nvar __export = (target, all) => {\n  for (var name in … [truncated]
+         types: "import { CustomTextStyling, SpeechVoice, PlayerId, DialogueText } from '@bloxd';\n\ntype DialogueOpts = {\n    /** Shown above the line, such as a name. */\n    speakerName?: string | CustomTextStyling;\n    /** A preset such as \"regular\" or \"gruff\", or every  … [truncated]
+       },
+ ... (81 more added lines; see GitHub link above)
```

#### 30. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L185` → after: `L28016`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR28016) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L28016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/112.js#L28016) · [Before (L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/112.js#L185)

```diff
-   6307: (UU, oU, yU) => {
+   40149: (UU, uU, FU) => {
```

#### 31. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L189` → after: `L28019-L28026`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR28019) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L28019-L28026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/112.js#L28019-L28026) · [Before (L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/112.js#L189)

```diff
-       g: () => kU
+       f: () => nU,
+       h: () => pU,
+       j: () => gU,
+       l: () => dU,
+       o: () => AU,
+       r: () => xU,
+       s: () => KU,
+       w: () => WU
```

#### 32. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L191-L192` → after: `L28028-L28029`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR28028) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L28028-L28029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/112.js#L28028-L28029) · [Before (L191-L192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/112.js#L191-L192)

```diff
-     var qU = yU(3725),
-       RU = yU(6314);
+     var tU = FU(1487);
+     const aU = ["quickjs", "ses"];
```

#### 33. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L195-L199` → after: `L28032`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR28032) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L28032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/112.js#L28032) · [Before (L195-L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/112.js#L195-L199)

```diff
-       let {
-         action: oU,
-         flags: yU
-       } = UU;
-       return "mid-fire" === oU && 0 !== (yU & qU.b.AltLeftClick)
+       return aU.includes(UU)
```

#### 34. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L204-L206` → after: `L28036-L28040`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR28036) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L28036-L28040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/112.js#L28036-L28040) · [Before (L204-L206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/112.js#L204-L206)

```diff
-       return VU.add(UU), () => {
-         VU.delete(UU)
-       }
+       return UU === tU.g || UU === tU.i
+     }
+ 
+     function nU(UU, uU) {
+       return UU === tU.g && uU === tU.i || UU === tU.i && uU === tU.g
```

#### 35. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L210-L219` → after: `L28044-L28046`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR28044) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L28044-L28046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/112.js#L28044-L28046) · [Before (L210-L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/112.js#L210-L219)

```diff
-       const oU = RU.d[255 & UU];
-       if (void 0 === oU) return;
-       const yU = UU >>> 8 & 255,
-         DU = {
-           action: oU,
-           down: 0 !== (yU & qU.b.Down),
-           flags: yU,
-           press: UU >>> 16
-         };
-       for (const qU of VU) qU(DU)
+       const uU = tU.i in UU,
+         FU = tU.g in UU;
+       return uU && FU ? null : uU ? tU.i : FU ? tU.g : null
```

#### 36. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L221-L512` → after: `L28048-L28059`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR28048) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L28048-L28059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/112.js#L28048-L28059) · [Before (L221-L512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/112.js#L221-L512)

```diff
-   },
-   6314: (UU, oU, yU) => {
-     yU.d(oU, {
-       d: () => RU,
-       h: () => DU,
-       l: () => VU,
-       n: () => qU,
-       o: () => kU
-     });
-     const qU = {
-         Mouse1: 1,
-         Mouse2: 2,
-         Mouse3: 3,
-         "Alt+Left Click": 4,
-         F2: 5,
-         F4: 6,
- ... (276 more removed lines; see GitHub link above)
+ 
+     function dU(UU, uU, FU) {
+       const tU = `${uU}/`;
+       return UU.filter((UU => UU.startsWith(tU))).map((UU => [UU, `${FU}/${UU.slice(tU.length)}`]))
+     }
+ 
+     function AU(UU, uU) {
+       let FU = 0;
+       for (const [tU, aU] of Object.entries(UU)) tU !== uU && (FU += aU.length);
+       return FU
+     }
+     const oU = "@plugins/";
```

#### 37. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L515-L520` → after: `L28062`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR28062) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L28062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/112.js#L28062) · [Before (L515-L520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/112.js#L515-L520)

```diff
-       VU = !0;
-       try {
-         UU()
-       } finally {
-         VU = !1
-       }
+       return `${oU}${UU}`
```

#### 38. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L524-L538` → after: `L28066`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR28066) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L28066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/112.js#L28066) · [Before (L524-L538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/112.js#L524-L538)

```diff
-       if (VU) return !1;
-       switch (UU) {
-         case qU.R.MouseDown:
-         case qU.R.MouseUp:
-         case qU.R.TouchStart:
-         case qU.R.TouchEnd:
-         case qU.R.TouchCancel:
-         case qU.R.TouchButton:
-           return !0;
-         case qU.R.KeyDown:
-         case qU.R.KeyUp:
-           return 0 === (oU & RU.e.Repeat) && !(0, DU.g)(document.activeElement);
-         default:
-           return !1
-       }
+       return `/node_modules/@plugins/${UU}/${uU}`
```

#### 39. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L542-L544` → after: `L28070-L28074`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR28070) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L28070-L28074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/112.js#L28070-L28074) · [Before (L542-L544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/112.js#L542-L544)

```diff
-       kU || (kU = !0, queueMicrotask((() => {
-         kU = !1, UU()
-       })))
+       if (!UU.startsWith(oU)) return null;
+       const uU = UU.slice(oU.length);
+       return function(UU) {
+         return /^[a-zA-Z][a-zA-Z0-9_-]*$/.test(UU)
+       }(uU) ? uU : null
```

#### 40. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L547` → after: `L28077`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR28077) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L28077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/112.js#L28077) · [Before (L547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/112.js#L547)

```diff
-   6316: (UU, oU, yU) => {
+   40153: (UU, uU, FU) => {
```

#### 41. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L551` → after: `L28082-L28083`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR28082) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L28082-L28083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/112.js#L28082-L28083) · [Before (L551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/112.js#L551)

```diff
-       k: () => ZU
+       h: () => NU,
+       i: () => gU
```

#### 42. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L553-L555` → after: `L28085-L28088`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR28085) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L28085-L28088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/112.js#L28085-L28088) · [Before (L553-L555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/112.js#L553-L555)

```diff
-     var qU = yU(3725),
-       RU = yU(3730);
-     const DU = new Set(["button", "checkbox", "color", "file", "image", "radio", "range", "reset", "submit"]);
+     var tU = FU(3884);
+     const aU = 5,
+       gU = "[SCHEMATIC]",
+       pU = 1024e4;
```

#### 43. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L558` → after: `L28091`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR28091) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L28091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/112.js#L28091) · [Before (L558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/112.js#L558)

```diff
-       return UU instanceof HTMLElement && (!!(UU.isContentEditable || UU instanceof HTMLTextAreaElement || UU instanceof HTMLSelectElement) || UU instanceof HTMLInputElement && !DU.has(UU.type))
+       return UU.endsWith(".bloxdschem") && (0, tU.p)(UU.slice(0, -11) + ".ts") && UU.length <= 64
```

#### 44. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L562-L592` → after: `L28095`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR28095) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L28095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/112.js#L28095) · [Before (L562-L592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/112.js#L562-L592)

```diff
-       let oU = null;
-       const yU = yU => {
-           const RU = VU(yU);
-           RU !== oU && (oU = RU, UU(qU.h.UiCapture, qU.x.Keyboard, 0, 0, RU ? qU.x.Keyboard : 0))
-         },
-         RU = UU => {
-           yU(UU.target)
-         },
-         DU = UU => {
-           yU(UU.relatedTarget)
-         },
-         kU = () => {
-           yU(document.activeElement)
-         },
-         MU = {
-           capture: !0,
- ... (15 more removed lines; see GitHub link above)
+       return Object.fromEntries(Object.keys(UU).map((UU => [UU, gU])))
```

#### 45. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L595-L601` → after: `L28098`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR28098) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L28098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/112.js#L28098) · [Before (L595-L601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/112.js#L595-L601)

```diff
-   44193: (UU, oU, yU) => {
-     yU.d(oU, {
-       b: () => qU
-     });
-     const qU = 2e3
-   },
-   44201: (UU, oU, yU) => {
+   6484: (UU, uU, FU) => {
```

#### 46. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L603-L605` → after: `L28100-L28104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR28100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L28100-L28104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/112.js#L28100-L28104) · [Before (L603-L605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/112.js#L603-L605)

```diff
-       b: () => VU,
-       f: () => DU,
-       h: () => RU
+       c: () => aU,
+       g: () => tU,
+       i: () => gU,
+       k: () => NU,
+       m: () => pU
```

#### 47. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L607` → after: `L28106-L28245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR28106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L28106-L28245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/112.js#L28106-L28245) · [Before (L607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/112.js#L607)

```diff
-     let qU = null;
+     const tU = ["sine", "triangle", "square", "sawtooth"],
+       aU = 55,
+       gU = {
+         soft: {
+           waveform: "sine",
+           pitchHz: 300,
+           glideSemitones: -.5,
+           durationMs: 80,
+           attackMs: 6,
+           releaseMs: 18,
+           lowpassHz: null,
+           volume: .6,
+           intonation: {
+             variationSemitones: 1.2,
+             declineSemitones: 1.5,
+             questionRiseSemitones: 3.5,
+ ... (124 more added lines; see GitHub link above)
```

#### 48. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L610` → after: `L28248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR28248) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L28248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/112.js#L28248) · [Before (L610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/112.js#L610)

```diff
-       qU = UU
+       return "string" !== typeof UU ? UU : Object.hasOwn(gU, UU) ? gU[UU] : null
```

#### 49. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L613-L614` → after: `L28251-L28252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR28251) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L28251-L28252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/112.js#L28251-L28252) · [Before (L613-L614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/112.js#L613-L614)

```diff
-     function DU(UU) {
-       qU === UU && (qU = null)
+     function nU(UU, uU, FU) {
+       return Math.min(FU, Math.max(uU, UU))
```

#### 50. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L617-L619` → after: `L28255-L28277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR28255) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L28255-L28277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/112.js#L28255-L28277) · [Before (L617-L619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/112.js#L617-L619)

```diff
-     function VU() {
-       var UU;
-       null === (UU = qU) || void 0 === UU || UU()
+     function NU(UU) {
+       const uU = nU(UU.durationMs, 10, 500),
+         FU = nU(UU.attackMs, 0, uU),
+         {
+           intonation: aU
+         } = UU;
+       return {
+         waveform: tU.includes(UU.waveform) ? UU.waveform : "sine",
+         pitchHz: nU(UU.pitchHz, 20, 4e3),
+         glideSemitones: nU(UU.glideSemitones, -24, 24),
+         durationMs: uU,
+         attackMs: FU,
+         releaseMs: nU(UU.releaseMs, 0, uU - FU),
+         lowpassHz: null === UU.lowpassHz ? null : nU(UU.lowpassHz, 20, 2e4),
+         volume: nU(UU.volume, 0, 2),
+         intonation: {
+ ... (7 more added lines; see GitHub link above)
```

#### 51. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L622-L629` → after: `L28280-L28282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR28280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L28280-L28282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/112.js#L28280-L28282) · [Before (L622-L629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/112.js#L622-L629)

```diff
-   44110: (UU, oU, yU) => {
-     function qU(UU, oU) {
-       if (!Object.prototype.hasOwnProperty.call(UU, oU)) throw new TypeError("attempted to use private field on non-instance");
-       return UU
-     }
-     yU.d(oU, {
-       c: () => qU
-     })
+   10814: () => {},
+   12095: UU => {
+     UU.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAICAYAAADA+m62AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAHklEQVR4nGNY3x/6nxjMQH2Fcyq8/hODaWA11d0IAPvLyX36T0UzAAAAAElFTkSuQmCC"
```

#### 52. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L631-L639` → after: `L28284-L28300`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR28284) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L28284-L28300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/112.js#L28284-L28300) · [Before (L631-L639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/112.js#L631-L639)

```diff
-   44112: (UU, oU, yU) => {
-     yU.d(oU, {
-       c: () => RU
-     });
-     var qU = 0;
- 
-     function RU(UU) {
-       return "__private_" + qU++ + "_" + UU
-     }
+   20355: UU => {
+     UU.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAJUAAAC4CAYAAADqkK6nAAAAAXNSR0IArs4c6QAAAuxJREFUeJzt1jFOFHEchuEfxpqeaGusuYDhCpbewMbEwmNYmNBwA0quYLgAtaGF2HuBtVpEWHBNXnBXnqeanUzxT+bNtzMDsOl21nhm8eCnYBvd2c6zxzwFT8N9S7WYmfn0am9mZl6+2H2M87DhLi5/zMzM5/Pvy1u3GrJU5FYt1WJm … [truncated]
+   },
+   22297: UU => {
+     UU.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAJUlEQVR4nGMwsIpkIAYz0FThfyjGymcgVSFMEJtCsBjJCgcgeABOGmAZtndiFgAAAABJRU5ErkJggg=="
+   },
+   22302: UU => {
+     UU.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAJ0lEQVR4nGMwsIpkIAYzQBn/kTBWMQYsgtgwA+0UMuBTNIgU4g1wAE6xgffL0CuLAAAAAElFTkSuQmCC"
+   },
+   22308: UU => {
+     UU.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAJElEQVR4nGMwsIpkIAYzkKrwPxLGKsZAc4UMaJh8hdQPHoIKAboeZhN3YNlSAAAAAElFTkSuQmCC"
+   },
+   22313: UU => {
+     UU.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAMUlEQVR4nGMwsIpkIAYzoAn8R8MM2BSiK/qPrJiQov8wxWQrxMkm2USiPUNS8OANcADc3H37DfNNQQAAAABJRU5ErkJggg=="
+   },
+   22315: UU => {
+ ... (1 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/113.js` (rnibpp.06cc369f → gn1nl.b9ab5dee)

- **File**: `bundles/bloxd.io/chunks/js/113.js` (24 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787)

#### 1. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L4-L6` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/113.js#L4-L7) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/113.js#L4-L6)

```diff
-   43910: (UU, oU, yU) => {
-     yU.r(oU), yU.d(oU, {
-       startWasmPadGameplay: () => gU
+   6415: (UU, uU, FU) => {
+     FU.d(uU, {
+       b: () => vU,
+       d: () => bU
```

#### 2. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L8-L51` → after: `L9-L98`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L9-L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/113.js#L9-L98) · [Before (L8-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/113.js#L8-L51)

```diff
-     yU(43916);
-     var qU = yU(43925),
-       RU = yU(43943),
-       DU = yU(2367),
-       VU = yU(43959),
-       kU = yU(6298),
-       MU = yU(6282),
-       ZU = yU(43964),
-       nU = yU(38958),
-       TU = yU(6314),
-       hU = yU(44031),
-       PU = yU(3730),
-       pU = yU(10598),
-       mU = yU(43931),
-       CU = yU(10579),
-       wU = yU(42080);
- ... (28 more removed lines; see GitHub link above)
+     var tU = FU(1636),
+       aU = FU(25);
+     var gU = FU(384);
+     var pU = FU(721);
+     var nU = FU(3850),
+       NU = FU(6420),
+       dU = FU(6443),
+       AU = FU(6451);
+     class oU {
+       constructor(UU, uU, FU, tU, aU, gU) {
+         this.id = UU, this.type = uU, this.parameters = FU, this.tearDownNotification = tU, this.onDonePromise = aU, this.resolveRequest = gU
+       }
+     }
+     const WU = new Set(["primary-fire", "alt-fire", "TouchDig", "TouchInteract", "TouchBoost"]);
+     class KU {
+       constructor(UU, uU, FU, tU, aU, gU) {
+ ... (74 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L53-L55` → after: `L100-L131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L100-L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/113.js#L100-L131) · [Before (L53-L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/113.js#L53-L55)

```diff
-       bU = () => {
-         const UU = (0, nU.j)();
-         return null !== UU && void 0 !== UU && UU.isCoreRunning ? UU : null
+       timedClick: class {
+         constructor(UU, uU, FU) {
+           var tU;
+           this.resolveRequest = uU, this.tearDownNotification = FU, this.startTime = void 0, this.timeWindowMs = void 0, this.isCompleted = !1, this.parameters = void 0, this.type = "timedClick", this.parameters = UU, this.timeWindowMs = null !== (tU = this.parameters.ga) && void … [truncated]
+         }
+         handleMouseInput(UU) {
+           if (!UU || this.isCompleted) return;
+           Date.now() - this.startTime <= this.timeWindowMs && this.complete(!0)
+         }
+         handleTick() {
+           if (this.isCompleted) return;
+           Date.now() - this.startTime > this.timeWindowMs && this.complete(!1)
+         }
+         complete(UU) {
+           this.isCompleted = !0, this.resolveRequest(UU)
+         }
+ ... (16 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L57-L78` → after: `L133-L193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L133-L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/113.js#L133-L193) · [Before (L57-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/113.js#L57-L78)

```diff
-       xU = UU => VU.y.playerFlags(UU.api.apiView, 0),
-       NU = UU => null !== UU && VU.y.targetBlockId(UU.api.apiView, 0) !== VU.Uc,
-       zU = () => {
-         const UU = (0, pU.e)(),
-           oU = new mU.d;
-         let yU = !1;
-         const qU = (UU, oU) => {
-             (0, PU.o)(kU.R.PadLook, VU.yd.Rate, UU, oU, 0)
-           },
-           RU = () => {
-             yU = !1, oU.reset(), qU(0, 0)
-           };
-         return {
-           update: (RU, DU, MU) => {
-             yU || (UU.discardPending(), yU = !0);
-             const ZU = (0, mU.p)(oU, RU, DU, MU, performance.now());
- ... (6 more removed lines; see GitHub link above)
+       gravityBar: class {
+         constructor(UU, uU, FU) {
+           var tU;
+           this.resolveRequest = uU, this.tearDownNotification = FU, this.parameters = void 0, this.type = "gravityBar", this.catchZonePosition = .5, this.catchZoneVelocity = 0, this.isMouseDown = !1, this.moverPosition = .5, this.moverTarget = Math.random(), this.ticksUntilDirect … [truncated]
+           const aU = UU;
+           this.parameters = {
+             ...aU,
+             da: gU.c.clamp(aU.da, .05, 1)
+           }, this.progress = null !== (tU = aU.Yt) && void 0 !== tU ? tU : 30, this.ticksUntilDirectionChange = this.randomNumTicksUntilDirectionChange()
+         }
+         handleMouseInput(UU) {
+           this.isMouseDown = UU
+         }
+         handleTick(UU) {
+           this.isCompleted || (this.updateMover(), this.updateCatchZone(), this.updateProgress(UU))
+         }
+ ... (45 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L81-L83` → after: `L196-L242`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R196) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L196-L242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/113.js#L196-L242) · [Before (L81-L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/113.js#L81-L83)

```diff
-       vU = () => {
-         const UU = bU();
-         return null !== UU && 0 !== (xU(UU) & VU.Ed.PadSneakToggled)
+       precisionBar: class {
+         constructor(UU, uU, FU) {
+           var tU, aU, pU, nU, NU;
+           this.resolveRequest = uU, this.tearDownNotification = FU, this.startTime = void 0, this.speed = void 0, this.ea = void 0, this.isCompleted = !1, this.markerPosition = 0, this.parameters = void 0, this.type = "precisionBar";
+           const dU = UU;
+           this.parameters = {
+             ...dU,
+             speed: null !== (tU = dU.speed) && void 0 !== tU ? tU : .5,
+             ea: gU.c.clamp(dU.ea, .05, 1),
+             label: null !== (aU = dU.label) && void 0 !== aU ? aU : [{
+               str: "Click when the marker is within the green zone."
+             }],
+             icon: null !== (pU = dU.icon) && void 0 !== pU ? pU : null,
+             scale: null !== (nU = dU.scale) && void 0 !== nU ? nU : 1,
+             rotation: null !== (NU = dU.rotation) && void 0 !== NU ? NU : 0
+           }, this.speed = this.parameters.speed, this.ea = this.parameters.ea, this.startTime = Date.now()
+ ... (31 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L85-L89` → after: `L244-L269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R244) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L244-L269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/113.js#L244-L269) · [Before (L85-L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/113.js#L85-L89)

```diff
-       tU = () => {
-         const UU = (UU => {
-           const oU = UU => function() {
-             return (0, hU.d)(), UU(...arguments)
-           };
+       rhythmClick: class {
+         constructor(UU, uU, FU) {
+           this.resolveRequest = uU, this.tearDownNotification = FU, this.parameters = void 0, this.type = "rhythmClick", this.shrinkStartTime = void 0, this.isCompleted = !1, this.successes = 0, this.misses = 0, this.lastClickResult = null, this.parameters = UU, this.shrinkStartT … [truncated]
+         }
+         handleMouseInput(UU) {
+           if (!UU || this.isCompleted) return;
+           const uU = this.getOuterCircleProgress();
+           if (uU <= this.parameters.va && uU >= -this.parameters.va) {
+             if (this.successes++, this.lastClickResult = !0, this.successes >= this.parameters.qa) return void this.complete(!0)
+           } else this.handleMiss();
+           this.shrinkStartTime = Date.now()
+         }
+         handleMiss() {
+           this.misses++, this.lastClickResult = !1, !(0, pU.Q)(this.parameters.ia) && this.misses > this.parameters.ia ? this.complete(!1) : this.shrinkStartTime = Date.now()
+         }
+         handleTick() {
+ ... (10 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L91-L120` → after: `L271-L280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L271-L280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/113.js#L271-L280) · [Before (L91-L120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/113.js#L91-L120)

```diff
-             primaryFireDown: oU((UU => (YU(FU, VU.pd.Down | (UU ? VU.pd.Repeat : 0)), 0))),
-             primaryFireUp: oU((() => {
-               AU(FU)
-             })),
-             altFireDown: oU((() => (QU(eU), 0))),
-             altFireUp: oU((() => {
-               AU(eU)
-             })),
-             jumpDown: oU((() => {
-               HU(sU)
-             })),
-             specialActionDown: oU((UU => {
-               QU(GU[UU])
-             })),
-             specialActionUp: oU((UU => {
-               AU(GU[UU])
- ... (14 more removed lines; see GitHub link above)
+             type: this.type,
+             parameters: this.parameters,
+             state: {
+               outerCircleProgress: this.getOuterCircleProgress(),
+               successes: this.successes,
+               qa: this.parameters.qa,
+               misses: this.misses,
+               lastClickResult: this.lastClickResult
+             },
+             isActive: !0
```

#### 8. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L122-L199` → after: `L282-L316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L282-L316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/113.js#L282-L316) · [Before (L122-L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/113.js#L122-L199)

```diff
-         })(bU);
-         let oU = !1,
-           yU = null;
-         const qU = () => {
-           var UU;
-           null === (UU = yU) || void 0 === UU || UU(), yU = null
-         };
-         return {
-           bodies: () => UU,
-           look: zU(),
-           move: (UU, yU) => {
-             var RU;
-             qU();
-             const {
-               bits: DU,
-               flips: kU
- ... (62 more removed lines; see GitHub link above)
+         }
+         tearDown() {
+           this.tearDownNotification()
+         }
+       }
+     };
+ 
+     function qU() {
+       (0, AU.h)(nU.D.Qte, eU ? nU.D.Qte : 0), eU ? aU.h.ao("qteStateUpdated", eU.getState()) : aU.h.ao("qteStateUpdated", {
+         type: null,
+         typeSpecificParameters: null,
+         isActive: !1
+       })
+     }
+     class CU {
+       constructor(UU, uU) {
+ ... (19 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L201-L204` → after: `L318-L333`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R318) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L318-L333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/113.js#L318-L333) · [Before (L201-L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/113.js#L201-L204)

```diff
-           },
-           pressTouchButton: UU => {
-             UU ? QU(JU) : AU(JU)
-           }
+           })),
+           nU = Promise.race([gU, pU]).then((() => {})),
+           NU = new oU(UU, uU, FU, aU, nU, tU);
+         return LU.set(UU, NU), xU.enqueue(NU), eU || this.processNextQTE(), CU.create(gU, pU, aU)
+       }
+       static async processNextQTE() {
+         if (eU || xU.zo()) return void(xU.zo() && eU && (eU = null, qU()));
+         const UU = await xU.dequeue();
+         if (!LU.has(UU.id)) return void await this.processNextQTE();
+         LU.delete(UU.id);
+         const uU = new KU(UU.id, UU.type, UU.parameters, UU.resolveRequest, UU.onDonePromise, UU.tearDownNotification);
+         eU = uU, qU();
+         try {
+           await uU.waitUntilDone()
+         } catch (FU) {
+           console.error("Error while waiting for QTE to resolve:", FU.stack)
```

#### 10. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L206-L212` → after: `L335-L347`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R335) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L335-L347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/113.js#L335-L347) · [Before (L206-L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/113.js#L206-L212)

```diff
-       },
-       gU = () => {
-         const UU = (0, RU.b)(tU()),
-           oU = (0, qU.c)(),
-           yU = null;
-         return () => {
-           UU(), oU(), null === yU || void 0 === yU || yU()
+         eU === uU && (eU.cleanup(), eU = null, qU()), await this.processNextQTE()
+       }
+       static cancelQTE(UU) {
+         if (eU && eU.id === UU) return eU.tearDown(), eU = null, qU(), void this.processNextQTE();
+         const uU = LU.get(UU);
+         uU && (LU.delete(UU), uU.tearDownNotification())
+       }
+       static getCurrentState() {
+         return eU ? eU.getState() : {
+           type: null,
+           parameters: null,
+           state: null,
+           isActive: !1
```

#### 11. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L216` → after: `L357`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R357) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/113.js#L357) · [Before (L216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/113.js#L216)

```diff
-   6282: (UU, oU, yU) => {
+   6420: (UU, uU, FU) => {
```

#### 12. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L220-L221` → after: `L362`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R362) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/113.js#L362) · [Before (L220-L221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/113.js#L220-L221)

```diff
-       H: () => VU,
-       I: () => kU,
+       G: () => nU,
```

#### 13. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L223` → after: `L364`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R364) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/113.js#L364) · [Before (L223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/113.js#L223)

```diff
-       d: () => aU,
+       c: () => PU,
```

#### 14. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L226-L232` → after: `L368-L373`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R368) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L368-L373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/113.js#L368-L373) · [Before (L226-L232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/113.js#L226-L232)

```diff
-       m: () => QU,
-       o: () => wU,
-       q: () => sU,
-       s: () => FU,
-       u: () => lU,
-       w: () => JU,
-       x: () => GU
+       l: () => bU,
+       n: () => sU,
+       r: () => CU,
+       v: () => iU,
+       x: () => EU,
+       y: () => yU
```

#### 15. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L234` → after: `L375`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R375) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/113.js#L375) · [Before (L234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/113.js#L234)

```diff
-     var qU = yU(6290);
+     var tU = FU(6425);
```

#### 16. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L335` → after: `L476`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R476) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/113.js#L476) · [Before (L335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/113.js#L335)

```diff
-       const DU = (0, qU.h)(oU),
+       const gU = (0, tU.f)(uU),
```

#### 17. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L367` → after: `L508-L545`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R508) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L508-L545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/113.js#L508-L545) · [Before (L367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/113.js#L367)

```diff
-   6314: (UU, oU, yU) => {
+   6443: (UU, uU, FU) => {
+     FU.d(uU, {
+       b: () => NU,
+       f: () => gU,
+       j: () => nU
+     });
+     var tU = FU(3850),
+       aU = FU(6448);
+ 
+     function gU(UU) {
+       let {
+         action: uU,
+         flags: FU
+       } = UU;
+       return "mid-fire" === uU && 0 !== (FU & tU.c.AltLeftClick)
+     }
+ ... (22 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L371-L373` → after: `L551`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R551) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/113.js#L551) · [Before (L371-L373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/113.js#L371-L373)

```diff
-       l: () => VU,
-       n: () => qU,
-       o: () => kU
+       i: () => nU
```

#### 19. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L647-L668` → after: `L825`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R825) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/113.js#L825) · [Before (L647-L668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/113.js#L647-L668)

```diff
-   44031: (UU, oU, yU) => {
-     yU.d(oU, {
-       d: () => VU,
-       h: () => DU,
-       l: () => RU
-     });
-     let qU = null;
- 
-     function RU(UU) {
-       qU = UU
-     }
- 
-     function DU(UU) {
-       qU === UU && (qU = null)
-     }
- 
- ... (6 more removed lines; see GitHub link above)
+   6451: (UU, uU, FU) => {
```

#### 20. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L670-L672` → after: `L827-L829`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R827) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L827-L829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/113.js#L827-L829) · [Before (L670-L672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/113.js#L670-L672)

```diff
-       c: () => kU,
-       g: () => VU,
-       k: () => ZU
+       b: () => nU,
+       f: () => pU,
+       h: () => dU
```

#### 21. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L674-L675` → after: `L831-L832`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R831) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L831-L832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/113.js#L831-L832) · [Before (L674-L675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/113.js#L674-L675)

```diff
-     var qU = yU(3725),
-       RU = yU(3730);
+     var tU = FU(3850),
+       aU = FU(3855);
```

#### 22. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L686` → after: `L843`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R843) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/113.js#L843) · [Before (L686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/113.js#L686)

```diff
-           RU !== oU && (oU = RU, UU(qU.h.UiCapture, qU.x.Keyboard, 0, 0, RU ? qU.x.Keyboard : 0))
+           aU !== uU && (uU = aU, UU(tU.j.UiCapture, tU.D.Keyboard, 0, 0, aU ? tU.D.Keyboard : 0))
```

#### 23. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L710` → after: `L867`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R867) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/113.js#L867) · [Before (L710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/113.js#L710)

```diff
-       MU.set(qU, (null !== (yU = MU.get(qU)) && void 0 !== yU ? yU : 0) & ~UU | oU & UU);
+       NU.set(tU, (null !== (FU = NU.get(tU)) && void 0 !== FU ? FU : 0) & ~UU | uU & UU);
```

#### 24. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L713-L726` → after: `L870`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R870) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/113.js#L870) · [Before (L713-L726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/113.js#L713-L726)

```diff
-       return (0, RU.x)(UU, DU & UU)
-     }
-   },
-   39834: (UU, oU, yU) => {
-     function qU(UU) {
-       return UU.includes("Leaf Bed")
-     }
- 
-     function RU(UU) {
-       return / Bed(?: Head)?(?:\||$)/.test(UU) && !qU(UU)
-     }
- 
-     function DU(UU) {
-       return UU.includes(" Strongbed")
+       return (0, aU.H)(UU, gU & UU)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/114.js` (rnibpp.06cc369f → gn1nl.b9ab5dee)

- **File**: `bundles/bloxd.io/chunks/js/114.js` (11 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731)

#### 1. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L4-L6` → after: `L4-L216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L4-L216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/114.js#L4-L216) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/114.js#L4-L6)

```diff
-   6298: (UU, oU, yU) => {
-     yU.d(oU, {
-       $: () => nU,
+   44540: (UU, uU, FU) => {
+     FU.d(uU, {
+       A: () => IU,
+       E: () => JU,
+       H: () => rU,
+       L: () => zU,
+       P: () => lU,
+       S: () => fU,
+       T: () => ZU,
+       c: () => OU,
+       f: () => BU,
+       h: () => yU,
+       l: () => TU,
+       n: () => cU,
+       p: () => EU,
+       r: () => kU,
+ ... (197 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L8-L11` → after: `L218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R218) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/114.js#L218) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/114.js#L8-L11)

```diff
-       Cb: () => uU,
-       Eb: () => SU,
-       F: () => VU,
-       Fb: () => IU,
+       E: () => pU,
```

#### 3. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L13-L30` → after: `L220-L221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L220-L221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/114.js#L220-L221) · [Before (L13-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/114.js#L13-L30)

```diff
-       Hb: () => zU,
-       K: () => qU,
-       Lb: () => gU,
-       Mb: () => vU,
-       O: () => DU,
-       Qb: () => wU,
-       R: () => lU,
-       Rb: () => QU,
-       T: () => fU,
-       U: () => hU,
-       Ub: () => YU,
-       X: () => PU,
-       Xb: () => tU,
-       Yb: () => dU,
-       _: () => TU,
-       _b: () => LU,
- ... (2 more removed lines; see GitHub link above)
+       J: () => hU,
+       c: () => PU,
```

#### 4. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L38-L57` → after: `L225-L623`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R225) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L225-L623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/114.js#L225-L623) · [Before (L38-L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/114.js#L38-L57)

```diff
-       ib: () => CU,
-       jb: () => mU,
-       k: () => eU,
-       lc: () => GU,
-       mb: () => AU,
-       nc: () => XU,
-       o: () => WU,
-       pb: () => bU,
-       pc: () => RU,
-       q: () => pU,
-       qc: () => iU,
-       s: () => OU,
-       tb: () => xU,
-       w: () => EU,
-       xb: () => HU,
-       z: () => aU,
- ... (4 more removed lines; see GitHub link above)
+       l: () => bU,
+       n: () => sU,
+       r: () => CU,
+       v: () => iU,
+       x: () => EU,
+       y: () => yU
+     });
+     var tU = FU(6425);
+     const aU = {
+       lockPointer: () => !1,
+       unlockPointer: () => {},
+       leaveGame: () => {}
+     };
+     let gU = aU;
+ 
+     function pU(UU) {
+ ... (383 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L59-L90` → after: `L625-L685`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R625) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L625-L685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/114.js#L625-L685) · [Before (L59-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/114.js#L59-L90)

```diff
-         AbiVersion: 0,
-         Status: 1,
-         LastError: 2,
-         ErrorCount: 3,
-         FrameIndex: 4,
-         TicksRun: 5,
-         TicksDropped: 6,
-         Alpha: 7,
-         NetOutPtr: 8,
-         NetOutLen: 9,
-         WorkerOutPtr: 10,
-         WorkerOutLen: 11,
-         EventsPtr: 12,
-         EventsLen: 13,
-         ScenePtr: 14,
-         SceneLen: 15,
- ... (16 more removed lines; see GitHub link above)
+         forward: [21, 46],
+         backward: [31, 49],
+         left: [30, 47],
+         right: [32, 48],
+         sprint: [50, 51],
+         jump: [59],
+         crouch: [52, 41, 60, 61, 62, 53],
+         "primary-fire": [1],
+         "alt-fire": [3, 22],
+         SpecialAction1: [23],
+         SpecialAction2: [33],
+         ReloadGun: [23],
+         DropItem: [20],
+         "mid-fire": [2, 4],
+         Zoom: [42],
+         SwapCameraZoom: [29, 7],
+ ... (45 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L93-L96` → after: `L688-L693`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R688) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L688-L693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/114.js#L688-L693) · [Before (L93-L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/114.js#L93-L96)

```diff
-         NotYet: 0,
-         Drawn: 1,
-         Backstop: 2,
-         HeldBackstop: 3
+         jump: [188],
+         crouch: [189],
+         SwapCameraZoom: [190],
+         Zoom: [191],
+         "primary-fire": [195],
+         "alt-fire": [196]
```

#### 7. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L98-L638` → after: `L695-L699`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R695) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L695-L699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/114.js#L695-L699) · [Before (L98-L638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/114.js#L98-L638)

```diff
-       kU = {
-         NotDrawn: 0,
-         Drawn: 1,
-         Paced: 2
-       },
-       MU = {
-         Refused: 0,
-         Drawn: 1,
-         Paced: 2,
-         NotDrawn: 3
-       },
-       ZU = {
-         AheadMask: 15,
-         Defaulted: 128,
-         LagsShift: 8,
-         CountMask: 4095
- ... (525 more removed lines; see GitHub link above)
+       nU = [16]
+   },
+   44582: (UU, uU, FU) => {
+     FU.d(uU, {
+       b: () => AU,
```

#### 8. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L640-L809` → after: `L701-L716`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R701) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L701-L716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/114.js#L701-L716) · [Before (L640-L809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/114.js#L640-L809)

```diff
-       d: () => CU,
-       db: () => qU.F,
-       dc: () => qU.eb,
-       dd: () => fU,
-       ee: () => uU,
-       f: () => mU,
-       fe: () => Zo,
-       gb: () => qU.G,
-       gc: () => HU,
-       gd: () => qU.Rb,
-       hb: () => TU,
-       hd: () => qU.Ub,
-       i: () => To,
-       jd: () => qU.Xb,
-       je: () => wo,
-       kb: () => FU,
- ... (154 more removed lines; see GitHub link above)
+       d: () => NU
+     });
+     var tU = FU(6434),
+       aU = FU(3850),
+       gU = FU(6451);
+     let pU = !1,
+       nU = !1;
+ 
+     function NU(UU) {
+       pU = !0;
+       try {
+         UU()
+       } finally {
+         pU = !1
+       }
+     }
```

#### 9. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L812-L961` → after: `L719-L742`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R719) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L719-L742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/114.js#L719-L742) · [Before (L812-L961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/114.js#L812-L961)

```diff
-       return (UU | oU << 8) >>> 0
-     }
- 
-     function NU(UU) {
-       return 255 & UU
-     }
- 
-     function zU(UU) {
-       return UU >>> 8
-     }
- 
-     function vU(UU) {
-       return UU + 3 & -4
-     }
-     const tU = 16777216,
-       gU = 20;
- ... (134 more removed lines; see GitHub link above)
+       if (pU) return !1;
+       switch (UU) {
+         case tU.L.MouseDown:
+         case tU.L.MouseUp:
+         case tU.L.TouchStart:
+         case tU.L.TouchEnd:
+         case tU.L.TouchCancel:
+         case tU.L.TouchButton:
+           return !0;
+         case tU.L.KeyDown:
+         case tU.L.KeyUp:
+           return 0 === (uU & aU.g.Repeat) && !(0, gU.f)(document.activeElement);
+         default:
+           return !1
+       }
+     }
+ ... (8 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L967-L971` → after: `L748-L779`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R748) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L748-L779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/114.js#L748-L779) · [Before (L967-L971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/114.js#L967-L971)

```diff
-     var qU = yU(6296);
- 
-     function RU(UU) {
-       return "none" !== UU
-     }
+     var tU = FU(3850),
+       aU = FU(3855);
+     const gU = new Set(["button", "checkbox", "color", "file", "image", "radio", "range", "reset", "submit"]);
+ 
+     function pU(UU) {
+       return UU instanceof HTMLElement && (!!(UU.isContentEditable || UU instanceof HTMLTextAreaElement || UU instanceof HTMLSelectElement) || UU instanceof HTMLInputElement && !gU.has(UU.type))
+     }
+ 
+     function nU(UU) {
+       let uU = null;
+       const FU = FU => {
+           const aU = pU(FU);
+           aU !== uU && (uU = aU, UU(tU.j.UiCapture, tU.D.Keyboard, 0, 0, aU ? tU.D.Keyboard : 0))
+         },
+         aU = UU => {
+           FU(UU.target)
+ ... (16 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L974-L986` → after: `L782-L1029`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R782) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L782-L1029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/114.js#L782-L1029) · [Before (L974-L986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/114.js#L974-L986)

```diff
-       if (!UU) return "none";
-       switch (oU) {
-         case qU.gb.Drawn:
-           return "drawn";
-         case qU.gb.Paced:
-           return "paced";
-         default:
-           return "skipped"
-       }
-     }
- 
-     function VU(UU) {
-       return "drawn" === UU
+       var FU;
+       let tU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "ui";
+       NU.set(tU, (null !== (FU = NU.get(tU)) && void 0 !== FU ? FU : 0) & ~UU | uU & UU);
+       let gU = 0;
+       for (const aU of NU.values()) gU |= aU;
+       return (0, aU.H)(UU, gU & UU)
+     }
+   },
+   44644: (UU, uU, FU) => {
+     FU.d(uU, {
+       d: () => tU
+     });
+     const tU = 2e3
+   },
+   44383: (UU, uU, FU) => {
+     FU.d(uU, {
+ ... (232 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/115.js` (rnibpp.06cc369f → gn1nl.b9ab5dee)

- **File**: `bundles/bloxd.io/chunks/js/115.js` (34 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387)

#### 1. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L4-L10` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/115.js#L4-L6) · [Before (L4-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/115.js#L4-L10)

```diff
-   39205: (UU, oU, yU) => {
-     yU.d(oU, {
-       c: () => nU,
-       g: () => kU,
-       k: () => ZU,
-       o: () => MU,
-       p: () => FU
+   44332: (UU, uU, FU) => {
+     FU.r(uU), FU.d(uU, {
+       startWasmPadGameplay: () => BU
```

#### 2. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L12-L34` → after: `L8-L26`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L8-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/115.js#L8-L26) · [Before (L12-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/115.js#L12-L34)

```diff
-     var qU = yU(741),
-       RU = yU(2111),
-       DU = yU(6298);
-     class VU {
-       constructor(UU, oU) {
-         this.width = UU, this.capacity = oU, this.data = void 0, this.next = 0, this.size = 0, this.data = new Float64Array(UU * oU)
-       }
-       push(UU) {
-         let oU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
-         const yU = this.data,
-           qU = this.next * this.width;
-         for (let RU = 0; RU < this.width; RU++) yU[qU + RU] = UU[oU + RU];
-         this.next = (this.next + 1) % this.capacity, this.size = Math.min(this.size + 1, this.capacity)
-       }
-       rows() {
-         let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
- ... (7 more removed lines; see GitHub link above)
+     FU(44341);
+     var tU = FU(44344),
+       aU = FU(44361),
+       gU = FU(2430),
+       pU = FU(44372),
+       nU = FU(6434),
+       NU = FU(6420),
+       dU = FU(44379),
+       AU = FU(39375),
+       oU = FU(6448),
+       WU = FU(44467),
+       KU = FU(3855),
+       xU = FU(10843),
+       LU = FU(44350),
+       eU = FU(10828),
+       bU = FU(42462);
+ ... (3 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L49-L53` → after: `L29-L79`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R29) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L29-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/115.js#L29-L79) · [Before (L49-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/115.js#L49-L53)

```diff
-       ZU = {
-         none: 0,
-         skipped: 1,
-         paced: 2,
-         drawn: 3
+       CU = qU("primary-fire"),
+       vU = qU("alt-fire"),
+       iU = qU("mid-fire"),
+       sU = qU("jump"),
+       GU = qU("ReloadGun"),
+       PU = qU("SwapCameraZoom"),
+       hU = qU("Zoom"),
+       EU = qU("TouchAction1"),
+       yU = {
+         SpecialAction1: qU("SpecialAction1"),
+         SpecialAction2: qU("SpecialAction2")
+       },
+       cU = (UU, uU) => {
+         (0, KU.w)(nU.L.PadAction, UU, 0, 0, (0, KU.t)(uU, performance.now()))
+       },
+       zU = UU => {
+ ... (35 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L55-L67` → after: `L81-L83`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R81) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L81-L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/115.js#L81-L83) · [Before (L55-L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/115.js#L55-L67)

```diff
-       nU = {
-         lockGained: 1,
-         lockLost: 2,
-         lockError: 3,
-         visible: 4,
-         hidden: 5,
-         focus: 6,
-         blur: 7,
-         jsClient: 8,
-         wasmClient: 9,
-         droppedCopies: 10,
-         stepsLost: 11,
-         cameraSetsLost: 12
+       IU = () => {
+         const UU = ZU();
+         return null !== UU && 0 !== (jU(UU) & pU.Md.PadSneakToggled)
```

#### 5. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L69-L139` → after: `L85-L132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R85) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L85-L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/115.js#L85-L132) · [Before (L69-L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/115.js#L69-L139)

```diff
-       TU = 12e3,
-       hU = ["nowMs", "dtMs", "rawX", "rawY", "turnedX", "turnedY", "outcome", "velocityX", "velocityY", "limit", "menu", "lookFrozen", "lockless", "unpointedDrops", "menuDrops", "frozenDrops"],
-       PU = ["timeStamp", "nowMs", "movementX", "movementY", "locked"],
-       pU = ["nowMs", "dtMs", "heading", "pitch", "kind"],
-       mU = ["nowMs", "source", "headingBefore", "pitchBefore", "headingAfter", "pitchAfter"],
-       CU = ["nowMs", "change", "count"];
- 
-     function wU(UU) {
-       return "js" === UU ? nU.jsClient : nU.wasmClient
-     }
-     class KU {
-       constructor() {
-         this.steps = new VU(kU, TU), this.events = new VU(PU.length, TU), this.frames = new VU(pU.length, TU), this.cameraSets = new VU(DU.f, 256), this.changes = new VU(CU.length, 256)
-       }
-     }
-     const FU = new class {
- ... (55 more removed lines; see GitHub link above)
+       kU = () => {
+         const UU = (UU => {
+           const uU = UU => function() {
+             return (0, WU.d)(), UU(...arguments)
+           };
+           return {
+             primaryFireDown: uU((UU => (cU(CU, pU.yd.Down | (UU ? pU.yd.Repeat : 0)), 0))),
+             primaryFireUp: uU((() => {
+               JU(CU)
+             })),
+             altFireDown: uU((() => (zU(vU), 0))),
+             altFireUp: uU((() => {
+               JU(vU)
+             })),
+             jumpDown: uU((() => {
+               SU(sU)
+ ... (32 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L141-L142` → after: `L134-L195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L134-L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/115.js#L134-L195) · [Before (L141-L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/115.js#L141-L142)

```diff
-             let qU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
-             const DU = null !== (yU = null === UU || void 0 === UU ? void 0 : UU.rows(qU, RU)) && void 0 !== yU ? yU : [];
+             tU();
+             const {
+               bits: gU,
+               flips: nU
+             } = (UU => {
+               if (null === UU) return {
+                 bits: pU.Ed.Peek,
+                 flips: 0
+               };
+               const uU = UU.sneakHeld ? pU.Ed.SneakHeld : 0;
+               return "hold" === UU.mode ? {
+                 bits: uU | pU.Ed.SneakHoldMode,
+                 flips: UU.sneakTogglePressed ? 1 : 0
+               } : {
+                 bits: uU,
+                 flips: UU.sneakPressed || UU.sneakTogglePressed ? 1 : 0
+ ... (46 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L144-L146` → after: `L197-L199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L197-L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/115.js#L197-L199) · [Before (L144-L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/115.js#L144-L146)

```diff
-               columns: oU,
-               fromMs: 0 === DU.length ? null : DU[0][qU],
-               rows: DU
+               holdingGun: !1 !== (null === aU || void 0 === aU ? void 0 : aU.localPlayerAlive()) && "Gun" === (null === aU || void 0 === aU || null === (UU = aU.items.ld()) || void 0 === UU || null === (uU = UU.typeObj) || void 0 === uU ? void 0 : uU.type),
+               customButtons: null !== (FU = gU.d.get("customButtons")) && void 0 !== FU ? FU : null,
+               touchscreenActionButton: null !== (tU = gU.d.get("touchscreenActionButton")) && void 0 !== tU ? tU : null
```

#### 8. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L162-L172` → after: `L202-L212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L202-L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/115.js#L202-L212) · [Before (L162-L172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/115.js#L162-L172)

```diff
-           Cw: null !== document.pointerLockElement,
-           visibility: document.visibilityState,
-           ...oU,
-           outcomes: MU,
-           frameKinds: ZU,
-           changes: nU,
-           lookSteps: VU(null === DU || void 0 === DU ? void 0 : DU.steps, hU),
-           mouseMoves: VU(null === DU || void 0 === DU ? void 0 : DU.events, PU, 1),
-           frames: VU(null === DU || void 0 === DU ? void 0 : DU.frames, pU),
-           cameraSets: VU(null === DU || void 0 === DU ? void 0 : DU.cameraSets, mU),
-           pageChanges: VU(null === DU || void 0 === DU ? void 0 : DU.changes, CU)
+           pressTouchButton: UU => {
+             UU ? zU(EU) : JU(EU)
+           }
+         }
+       },
+       BU = () => {
+         const UU = (0, aU.d)(kU()),
+           uU = (0, tU.b)(),
+           FU = null;
+         return () => {
+           UU(), uU(), null === FU || void 0 === FU || FU()
```

#### 9. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L183-L189` → after: `L216-L232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L216-L232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/115.js#L216-L232) · [Before (L183-L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/115.js#L183-L189)

```diff
-   39198: (UU, oU, yU) => {
-     yU.r(oU), yU.d(oU, {
-       LOOK_DEBUG_HEADER: () => nU,
-       endLookDebugTake: () => wU,
-       noteLookDroppedCopy: () => KU,
-       saveLookCapture: () => FU,
-       startLookDebug: () => CU
+   6420: (UU, uU, FU) => {
+     FU.d(uU, {
+       A: () => cU,
+       C: () => qU,
+       E: () => pU,
+       G: () => nU,
+       J: () => hU,
+       c: () => PU,
+       e: () => vU,
+       f: () => JU,
+       i: () => zU,
+       l: () => bU,
+       n: () => sU,
+       r: () => CU,
+       v: () => iU,
+       x: () => EU,
+ ... (1 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L191-L197` → after: `L234-L240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R234) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L234-L240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/115.js#L234-L240) · [Before (L191-L197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/115.js#L191-L197)

```diff
-     var qU = yU(6298),
-       RU = yU(4308),
-       DU = yU(2298);
-     const VU = new Map(Object.entries(qU.k).map((UU => {
-       let [oU, yU] = UU;
-       return [yU, oU]
-     })));
+     var tU = FU(6425);
+     const aU = {
+       lockPointer: () => !1,
+       unlockPointer: () => {},
+       leaveGame: () => {}
+     };
+     let gU = aU;
```

#### 11. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L200` → after: `L243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/115.js#L243) · [Before (L200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/115.js#L200)

```diff
-       return (0, DU.D)(UU).toFixed(1)
+       gU = null !== UU && void 0 !== UU ? UU : aU
```

#### 12. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L203-L204` → after: `L246-L247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R246) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L246-L247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/115.js#L246-L247) · [Before (L203-L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/115.js#L203-L204)

```diff
-     function MU(UU, oU) {
-       return `camera set by ${VU.get(UU[oU+1])}: heading ${`${kU(UU[oU+2])} -> ${kU(UU[oU+4])}`} deg, pitch ${`${kU(UU[oU+3])} -> ${kU(UU[oU+5])}`} deg, at ${UU[oU].toFixed(1)} ms`
+     function nU() {
+       return gU
```

#### 13. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L206-L207` → after: `L249-L257`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L249-L257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/115.js#L249-L257) · [Before (L206-L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/115.js#L206-L207)

```diff
-     var ZU = yU(39205);
-     const nU = 2;
+     const NU = new Set,
+       dU = new Set;
+     let AU = -1;
+     const oU = new Set,
+       WU = new Set;
+     let KU = 0,
+       xU = 0;
+     const LU = new Set,
+       eU = new Set;
```

#### 14. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L210` → after: `L260-L262`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R260) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L260-L262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/115.js#L260-L262) · [Before (L210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/115.js#L210)

```diff
-       return Number.isFinite(UU) ? String(Math.round(10 * UU) / 10) : String(UU)
+       return NU.add(UU), () => {
+         NU.delete(UU)
+       }
```

#### 15. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L213-L214` → after: `L265-L270`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R265) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L265-L270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/115.js#L265-L270) · [Before (L213-L214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/115.js#L213-L214)

```diff
-     function hU(UU) {
-       return Number.isFinite(UU) ? UU.toFixed(1) : String(UU)
+     function qU(UU, uU) {
+       for (const tU of NU) try {
+         tU(UU)
+       } catch (FU) {
+         uU(FU)
+       }
```

#### 16. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L216-L218` → after: `L272-L275`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R272) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L272-L275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/115.js#L272-L275) · [Before (L216-L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/115.js#L216-L218)

```diff
-     class PU {
-       constructor() {
-         this.frames = 0, this.looked = 0, this.idle = 0, this.UW = 0, this.pastLimit = 0, this.lockSkips = 0, this.bC = 0, this.lost = 0, this.dropped = 0, this.longFrames = 0, this.dtMin = 1 / 0, this.dtMax = 0, this.dtSum = 0, this.raw = [0, 0], this.rawFrames = 0, this.turned  … [truncated]
+ 
+     function CU(UU) {
+       return dU.add(UU), () => {
+         dU.delete(UU)
```

#### 17. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L220-L221` → after: `L277-L285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L277-L285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/115.js#L277-L285) · [Before (L220-L221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/115.js#L220-L221)

```diff
-       moved() {
-         return this.events > 0 || 0 !== this.raw[0] || 0 !== this.raw[1] || this.lockSkips > 0 || this.UW > 0 || this.dropped > 0 || this.cameraSets > 0
+     }
+ 
+     function vU(UU, uU) {
+       const FU = AU < 0 ? 0 : UU - AU;
+       AU = UU;
+       for (const aU of dU) try {
+         aU(FU)
+       } catch (tU) {
+         uU(tU)
```

#### 18. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L223-L224` → after: `L287-L291`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R287) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L287-L291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/115.js#L287-L291) · [Before (L223-L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/115.js#L223-L224)

```diff
-       unlooked() {
-         return this.locklessFrames > 0 && this.pointerMoves >= 2 && 0 === this.rawFrames
+     }
+ 
+     function iU(UU) {
+       return oU.add(UU), () => {
+         oU.delete(UU)
```

#### 19. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L226-L227` → after: `L293-L297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R293) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L293-L297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/115.js#L293-L297) · [Before (L226-L227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/115.js#L226-L227)

```diff
-       inputWorthLogging() {
-         return this.locklessFrames > 0 || this.unpointedDrops > 0 || this.menuDrops > 0 || this.frozenDrops > 0
+     }
+ 
+     function sU(UU) {
+       return WU.add(UU), () => {
+         WU.delete(UU)
```

#### 20. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L229-L230` → after: `L299-L313`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R299) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L299-L313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/115.js#L299-L313) · [Before (L229-L230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/115.js#L229-L230)

```diff
-       hasEvent() {
-         return this.UW > 0 || this.pastLimit > 0 || this.bigEvents > 0 || this.dropped > 0 || this.cameraSets > 0
+     }
+     let GU = 0;
+ 
+     function PU(UU) {
+       GU += UU
+     }
+ 
+     function hU() {
+       const UU = GU;
+       return GU = 0, UU
+     }
+ 
+     function EU(UU) {
+       return LU.add(UU), () => {
+         LU.delete(UU)
```

#### 21. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L233-L301` → after: `L316-L319`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R316) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L316-L319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/115.js#L316-L319) · [Before (L233-L301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/115.js#L233-L301)

```diff
-     class pU {
-       constructor() {
-         var UU = this;
-         this.topicOn = (0, RU.n)("look"), this.remote = (0, RU.q)(), this.tally = new PU, this.takes = null, this.started = !1, this.unlookedAtMs = -1 / 0, this.record = function(oU) {
-           let yU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
-           if (ZU.p.step(oU, yU), !UU.topicOn) return;
-           const qU = oU[yU],
-             RU = oU[yU + 1],
-             DU = oU[yU + 2],
-             VU = oU[yU + 3],
-             kU = oU[yU + 4],
-             MU = oU[yU + 5],
-             nU = oU[yU + 6],
-             PU = oU[yU + 7],
-             pU = oU[yU + 8],
-             mU = oU[yU + 9],
- ... (53 more removed lines; see GitHub link above)
+ 
+     function yU(UU) {
+       return eU.add(UU), () => {
+         eU.delete(UU)
```

#### 22. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L303-L319` → after: `L321-L341`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R321) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L321-L341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/115.js#L321-L341) · [Before (L303-L319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/115.js#L303-L319)

```diff
-       start(UU, oU) {
-         if (ZU.p.start(UU, null !== document.pointerLockElement), this.takes = oU, this.topicOn) {
-           const {
-             screen: oU
-           } = window;
-           (0, RU.j)("look", `start: ${UU} client, dpr ${window.devicePixelRatio}, screen ${oU.width}x${oU.height}, pointer lock ${document.pointerLockElement?"AZ":"free"}`)
-         }
-         if (!this.started) {
-           if (this.started = !0, window.addEventListener("mousemove", this.onMouseMove, {
-               capture: !0,
-               passive: !0
-             }), window.addEventListener("focus", this.onFocus), window.addEventListener("blur", this.onBlur), document.addEventListener("pointerlockchange", this.onLockChange), document.addEventListener("pointerlockerror", this.onLockError), document.addEventListener("visibilityc … [truncated]
-             for (const UU of ["pointermove", "pointerdown", "pointerup"]) window.addEventListener(UU, this.onPointer, {
-               capture: !0,
-               passive: !0
-             });
- ... (1 more removed lines; see GitHub link above)
+     }
+ 
+     function cU() {
+       KU = 0, xU = 0, AU = -1
+     }
+ 
+     function zU(UU, uU) {
+       if ("paced" === UU) return xU += uU, null;
+       if ("drawn" !== UU && "skipped" !== UU) return null;
+       const FU = uU + xU;
+       return xU = 0, FU
+     }
+ 
+     function JU(UU, uU, FU, aU) {
+       const gU = (0, tU.f)(uU),
+         pU = UU > 0 ? performance.now() : 0;
+ ... (5 more added lines; see GitHub link above)
```

#### 23. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L321-L335` → after: `L343-L347`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L343-L347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/115.js#L343-L347) · [Before (L321-L335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/115.js#L321-L335)

```diff
-       }
-       outlier(UU) {
-         const oU = this.tally;
-         oU.outliers >= 20 ? oU.suppressed++ : (oU.outliers++, (0, RU.j)("look", UU))
-       }
-       eventOutlier(UU) {
-         const oU = this.tally;
-         oU.eventLines >= 10 ? oU.suppressed++ : (oU.eventLines++, (0, RU.j)("look", UU))
-       }
-       takeRecords() {
-         if (null === this.takes) return;
-         const UU = this.takes.look();
-         if (UU.length >= nU) {
-           this.counted(ZU.c.stepsLost, UU[0]), this.counted(ZU.c.droppedCopies, UU[1]);
-           for (let oU = nU; oU + ZU.g <= UU.length; oU += ZU.g) this.record(UU, oU)
+       if (UU > 0 && PU(performance.now() - pU), null !== FU) {
+         for (const UU of oU) try {
+           UU(FU)
+         } catch (nU) {
+           aU(nU)
```

#### 24. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L337-L340` → after: `L349-L357`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R349) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L349-L357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/115.js#L349-L357) · [Before (L337-L340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/115.js#L337-L340)

```diff
-         const oU = this.takes.cameraSets();
-         if (oU.length >= qU.e) {
-           this.counted(ZU.c.cameraSetsLost, oU[0]);
-           for (let UU = qU.e; UU + qU.f <= oU.length; UU += qU.f) ZU.p.cameraSet(oU, UU), this.topicOn && (this.tally.cameraSets++, this.outlier(MU(oU, UU)))
+         KU += FU
+       }
+       if ("drawn" === uU) {
+         const UU = KU;
+         KU = 0;
+         for (const uU of WU) try {
+           uU(UU)
+         } catch (nU) {
+           aU(nU)
```

#### 25. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L343-L353` → after: `L360-L363`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R360) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L360-L363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/115.js#L360-L363) · [Before (L343-L353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/115.js#L343-L353)

```diff
-       droppedCopy() {
-         this.counted(ZU.c.droppedCopies, 1)
-       }
-       counted(UU, oU) {
-         if (0 === oU) return;
-         if (ZU.p.change(UU, oU), !this.topicOn) return;
-         const yU = this.tally;
-         UU === ZU.c.droppedCopies ? yU.dropped += oU : UU === ZU.c.stepsLost ? yU.lost += oU : yU.cameraSetsLost += oU
-       }
-       endTake() {
-         this.takeRecords(), this.takes = null
+       for (const tU of eU) try {
+         tU(UU, gU)
+       } catch (nU) {
+         aU(nU)
```

#### 26. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L359-L360` → after: `L656`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R656) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/115.js#L656) · [Before (L359-L360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/115.js#L359-L360)

```diff
-       let oU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
-       return mU ??= new pU, mU.start(UU, oU), mU.record
+       tU = UU
```

#### 27. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L363-L365` → after: `L659-L660`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R659) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L659-L660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/115.js#L659-L660) · [Before (L363-L365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/115.js#L363-L365)

```diff
-     function wU() {
-       var UU;
-       null === (UU = mU) || void 0 === UU || UU.endTake()
+     function gU(UU) {
+       tU === UU && (tU = null)
```

#### 28. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L370` → after: `L665-L679`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R665) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L665-L679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/115.js#L665-L679) · [Before (L370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/115.js#L370)

```diff
-       null === (UU = mU) || void 0 === UU || UU.droppedCopy()
+       null === (UU = tU) || void 0 === UU || UU()
+     }
+   },
+   6451: (UU, uU, FU) => {
+     FU.d(uU, {
+       b: () => nU,
+       f: () => pU,
+       h: () => dU
+     });
+     var tU = FU(3850),
+       aU = FU(3855);
+     const gU = new Set(["button", "checkbox", "color", "file", "image", "radio", "range", "reset", "submit"]);
+ 
+     function pU(UU) {
+       return UU instanceof HTMLElement && (!!(UU.isContentEditable || UU instanceof HTMLTextAreaElement || UU instanceof HTMLSelectElement) || UU instanceof HTMLInputElement && !gU.has(UU.type))
```

#### 29. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L372` → after: `L681-L707`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R681) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L681-L707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/115.js#L681-L707) · [Before (L372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/115.js#L372)

```diff
-     async function FU(UU) {
+ 
+     function nU(UU) {
+       let uU = null;
+       const FU = FU => {
+           const aU = pU(FU);
+           aU !== uU && (uU = aU, UU(tU.j.UiCapture, tU.D.Keyboard, 0, 0, aU ? tU.D.Keyboard : 0))
+         },
+         aU = UU => {
+           FU(UU.target)
+         },
+         gU = UU => {
+           FU(UU.relatedTarget)
+         },
+         nU = () => {
+           FU(document.activeElement)
+         },
+ ... (11 more added lines; see GitHub link above)
```

#### 30. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L374-L382` → after: `L709-L713`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R709) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L709-L713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/115.js#L709-L713) · [Before (L374-L382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/115.js#L374-L382)

```diff
-       null === (oU = mU) || void 0 === oU || oU.takeRecords();
-       const {
-         clientHintsRead: qU,
-         debugDeviceLines: RU
-       } = await yU.e(38).then((() => yU(36204)));
-       await qU, ZU.p.save({
-         ...UU,
-         device: RU()
-       })
+       let tU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "ui";
+       NU.set(tU, (null !== (FU = NU.get(tU)) && void 0 !== FU ? FU : 0) & ~UU | uU & UU);
+       let gU = 0;
+       for (const aU of NU.values()) gU |= aU;
+       return (0, aU.H)(UU, gU & UU)
```

#### 31. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L385` → after: `L716-L731`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R716) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L716-L731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/115.js#L716-L731) · [Before (L385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/115.js#L385)

```diff
-   6298: (UU, oU, yU) => {
+   40242: (UU, uU, FU) => {
+     function tU(UU) {
+       return UU.includes("Leaf Bed")
+     }
+ 
+     function aU(UU) {
+       return / Bed(?: Head)?(?:\||$)/.test(UU) && !tU(UU)
+     }
+ 
+     function gU(UU) {
+       return UU.includes(" Strongbed")
+     }
+ 
+     function pU(UU) {
+       return tU(UU) || aU(UU) || gU(UU)
+     }
```

#### 32. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L422-L424` → after: `L736-L765`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R736) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L736-L765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/115.js#L736-L765) · [Before (L422-L424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/115.js#L422-L424)

```diff
-       lc: () => GU,
-       mb: () => AU,
-       nc: () => XU,
+       l: () => aU
+     })
+   },
+   40237: (UU, uU, FU) => {
+     FU.d(uU, {
+       d: () => dU
+     });
+     var tU = FU(40242),
+       aU = FU(11314);
+     const gU = [],
+       pU = [],
+       nU = [],
+       NU = [];
+     for (const AU of Object.keys(aU.o))(0, tU.i)(AU) ? gU.push(AU) : (0, tU.l)(AU) && pU.push(AU), (0, tU.k)(AU) && nU.push(AU), (AU.includes(" Bed Head") || AU.includes(" Strongbed Head")) && NU.push(AU);
+     const dU = {
+       leafBeds: gU,
+ ... (14 more added lines; see GitHub link above)
```

#### 33. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L426-L435` → after: `L767`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R767) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/115.js#L767) · [Before (L426-L435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/115.js#L426-L435)

```diff
-       pb: () => bU,
-       pc: () => RU,
-       q: () => pU,
-       qc: () => iU,
-       s: () => OU,
-       tb: () => xU,
-       w: () => EU,
-       xb: () => HU,
-       z: () => aU,
-       zb: () => NU
+       s: () => nU
```

#### 34. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L437-L968` → after: `L769-L790`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R769) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L769-L790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/115.js#L769-L790) · [Before (L437-L968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/115.js#L437-L968)

```diff
-     const qU = 32,
-       RU = 33.333333333333336,
-       DU = {
-         AbiVersion: 0,
-         Status: 1,
-         LastError: 2,
-         ErrorCount: 3,
-         FrameIndex: 4,
-         TicksRun: 5,
-         TicksDropped: 6,
-         Alpha: 7,
-         NetOutPtr: 8,
-         NetOutLen: 9,
-         WorkerOutPtr: 10,
-         WorkerOutLen: 11,
-         EventsPtr: 12,
- ... (516 more removed lines; see GitHub link above)
+     let tU = function(UU) {
+         return UU[UU.DEFAULT = 0] = "DEFAULT", UU[UU.BOAT = 1] = "BOAT", UU[UU.GLIDER = 2] = "GLIDER", UU[UU.BALLOON = 3] = "BALLOON", UU[UU.SLEEPING = 4] = "SLEEPING", UU[UU.RIDING_MOB = 5] = "RIDING_MOB", UU[UU.CAR = 6] = "CAR", UU[UU.HOVERCRAFT = 7] = "HOVERCRAFT", UU
+       }({}),
+       aU = function(UU) {
+         return UU[UU.WOOD = 0] = "WOOD", UU[UU.OBSIDIAN = 1] = "OBSIDIAN", UU[UU.SPEED = 2] = "SPEED", UU
+       }({}),
+       gU = function(UU) {
+         return UU[UU.WOOD = 0] = "WOOD", UU[UU.IRON = 1] = "IRON", UU[UU.GOLD = 2] = "GOLD", UU[UU.DIAMOND = 3] = "DIAMOND", UU
+       }({}),
+       pU = function(UU) {
+         return UU[UU.YELLOW = 0] = "YELLOW", UU[UU.WHITE = 1] = "WHITE", UU[UU.RED = 2] = "RED", UU[UU.PURPLE = 3] = "PURPLE", UU[UU.PINK = 4] = "PINK", UU[UU.ORANGE = 5] = "ORANGE", UU[UU.MAGENTA = 6] = "MAGENTA", UU[UU.LIME = 7] = "LIME", UU[UU.LIGHT_GRAY = 8] = "LIGHT_GRAY", U … [truncated]
+       }({}),
+       nU = function(UU) {
+         return UU[UU.ROTATION_1 = 0] = "ROTATION_1", UU[UU.ROTATION_2 = 1] = "ROTATION_2", UU[UU.ROTATION_3 = 2] = "ROTATION_3", UU[UU.ROTATION_4 = 3] = "ROTATION_4", UU
+       }({}),
+       NU = function(UU) {
+ ... (6 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/116.js` (rnibpp.06cc369f → gn1nl.b9ab5dee)

- **File**: `bundles/bloxd.io/chunks/js/116.js` (10 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6)

#### 1. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L4-L132` → after: `L4-L54`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L4-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/116.js#L4-L54) · [Before (L4-L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/116.js#L4-L132)

```diff
-   53838: (UU, oU, yU) => {
-     yU.r(oU), yU.d(oU, {
-       DOCS_AGENT_PART_CHARS: () => go.d,
-       DOCS_LLMS_FULL_TXT_PATH: () => go.g,
-       DOCS_LLMS_TXT_PATH: () => go.j,
-       DOCS_LLMS_TXT_URL: () => go.k,
-       ROOT_LLMS_TXT_PATH: () => go.o,
-       allGamemodeSettings: () => qU.c,
-       arcadeModeStaticConfig: () => mU.b,
-       arenaStaticConfig: () => Vo,
-       backroomsStaticConfig: () => Do.b,
-       battleBoxStaticConfig: () => no,
-       bedwarsStaticConfig: () => QU.b,
-       bloxdAggregatorConfig: () => kU.e,
-       bloxdPreprodAggregatorConfig: () => MU.b,
-       bloxdStagingAggregatorConfig: () => ZU.b,
- ... (113 more removed lines; see GitHub link above)
+   6434: (UU, uU, FU) => {
+     FU.d(uU, {
+       $: () => NU,
+       A: () => PU,
+       C: () => GU,
+       Cb: () => lU,
+       D: () => pU,
+       Db: () => XU,
+       E: () => nU,
+       Gb: () => rU,
+       I: () => tU,
+       K: () => gU,
+       Kb: () => BU,
+       L: () => iU,
+       Ob: () => IU,
+       P: () => DU,
+ ... (35 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L134-L188` → after: `L56-L697`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L56-L697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/116.js#L56-L697) · [Before (L134-L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/116.js#L134-L188)

```diff
-     var qU = yU(996),
-       RU = yU(39398),
-       DU = yU(1311),
-       VU = yU(1345),
-       kU = yU(1303),
-       MU = yU(1289),
-       ZU = yU(1298),
-       nU = yU(1286),
-       TU = yU(1282),
-       hU = yU(1001),
-       PU = yU(1032),
-       pU = yU(1006),
-       mU = yU(1015),
-       CU = yU(1023),
-       wU = yU(1026),
-       KU = yU(1038),
- ... (39 more removed lines; see GitHub link above)
+     const tU = 32,
+       aU = 33.333333333333336,
+       gU = {
+         AbiVersion: 0,
+         Status: 1,
+         LastError: 2,
+         ErrorCount: 3,
+         FrameIndex: 4,
+         TicksRun: 5,
+         TicksDropped: 6,
+         Alpha: 7,
+         NetOutPtr: 8,
+         NetOutLen: 9,
+         WorkerOutPtr: 10,
+         WorkerOutLen: 11,
+         EventsPtr: 12,
+ ... (626 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L190-L402` → after: `L699-L715`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R699) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L699-L715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/116.js#L699-L715) · [Before (L190-L402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/116.js#L190-L402)

```diff
-         type: "Arena",
-         title: "Battle Arena",
-         description: "Fight for glory in a 2v2v2v2v2v2v2v2 arena!",
-         smallPicture: "battle_arena",
-         thumbnailUseLongRatio: !1,
-         badges: [{
-           type: "limitedTimeGame"
-         }],
-         useRejoinLastLobbyButton: !1,
-         additionalMetaTags: [],
-         gameMonId: "wzap3u9jp9ki78o4dohtfdfnklxyci19"
-       },
-       ko = {
-         type: "Arena",
-         title: "Goldrush",
-         description: "Who is the best miner?\nMine gold and deposit it at your spawn, but beware of others killing you",
- ... (197 more removed lines; see GitHub link above)
+         Ok: 0,
+         Errors: 1,
+         Fatal: 2
+       },
+       AU = 16,
+       oU = {
+         Draws: 1,
+         NetAll: 2,
+         StopForSends: 4
+       },
+       WU = 3,
+       KU = {
+         ShowFog: 1,
+         Lighting: 2,
+         ChunkFade: 4,
+         CellLight: 8,
+ ... (1 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L418-L419` → after: `L719-L755`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R719) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L719-L755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/116.js#L719-L755) · [Before (L418-L419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/116.js#L418-L419)

```diff
-       return UU.map((UU => `<p>${(0,Yo.d)(UU)}</p>`)).join("")
-     }
+       return (UU.nametagsHidden ? GU.NametagsHidden : 0) | (UU.crouchToggle ? GU.CrouchToggle : 0) | (UU.bhopDisabled ? GU.BhopDisabled : 0) | (UU.disableBobbing ? GU.DisableBobbing : 0) | (UU.hitFreezeOff ? GU.HitFreezeOff : 0) | (UU.hitFreezeFull ? GU.HitFreezeFull : 0) | (null … [truncated]
+     }
+     const LU = {
+         Flags: 0,
+         PhysicsVersion: 1,
+         InbuiltOverwritten: 2,
+         AltComplete: 3,
+         ProbeUsedProp: 4
+       },
+       eU = {
+         Ready: 1,
+         SendFnReplaced: 2,
+         Butto: 4,
+         IdentityChanged: 32,
+         CheckFuncHit: 128,
+         OriginStackHit: 256
+ ... (21 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L422-L452` → after: `L758-L959`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R758) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L758-L959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/116.js#L758-L959) · [Before (L422-L452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/116.js#L422-L452)

```diff
-       return `<ul>${UU.map((UU=>`<li>${UU}</li>`)).join("")}</ul>`
-     }
- 
-     function xo(UU) {
-       return bo(UU.map(Yo.d))
-     }
- 
-     function No(UU, oU) {
-       return bo(UU.similarGames.map((UU => {
-         var yU, RU;
-         const DU = null !== (yU = null === (RU = Qo.c[UU]) || void 0 === RU ? void 0 : RU.name) && void 0 !== yU ? yU : oU(qU.c[UU].title);
-         return `<a href="${(0,Yo.d)((0,Yo.w)(UU))}">${(0,Yo.d)(DU)}</a>`
-       })))
-     }
-     async function zo(UU, oU) {
-       const yU = (0, Yo.D)(UU);
- ... (15 more removed lines; see GitHub link above)
+       const uU = {
+         off: 0,
+         lit: KU.CellLight,
+         all: KU.CellLight | KU.CellLightUnlit
+       } [UU.cellLight];
+       return (UU.showFog ? KU.ShowFog : 0) | (UU.lighting ? KU.Lighting : 0) | (UU.chunkFade ? KU.ChunkFade : 0) | uU
+     }
+     const sU = {
+         ResetFirst: 1,
+         AdStart: 2,
+         PreventMovement: 4,
+         AdEnd: 8,
+         PayloadMaxBytes: 1 << 20
+       },
+       GU = {
+         NametagsHidden: 1,
+ ... (186 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L454` → after: `L961`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R961) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/116.js#L961) · [Before (L454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/116.js#L454)

```diff
-   6320: (UU, oU, yU) => {
+   6425: (UU, uU, FU) => {
```

#### 7. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L456-L465` → after: `L963-L965`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R963) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L963-L965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/116.js#L963-L965) · [Before (L456-L465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/116.js#L456-L465)

```diff
-       B: () => PU,
-       d: () => RU,
-       g: () => MU,
-       j: () => DU,
-       k: () => VU,
-       o: () => kU,
-       r: () => CU,
-       u: () => nU,
-       v: () => TU,
-       z: () => mU
+       c: () => pU,
+       e: () => gU,
+       f: () => aU
```

#### 8. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L467-L472` → after: `L967`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R967) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/116.js#L967) · [Before (L467-L472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/116.js#L467-L472)

```diff
-     var qU = yU(1940);
-     const RU = 24e3,
-       DU = "/docs/llms.txt",
-       VU = `${qU.b}${DU}`,
-       kU = "/llms.txt",
-       MU = "/docs/llms-full.txt";
+     var tU = FU(6432);
```

#### 9. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L475` → after: `L970-L982`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R970) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L970-L982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/116.js#L970-L982) · [Before (L475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/116.js#L475)

```diff
-       return UU || "index"
+       return "none" !== UU
+     }
+ 
+     function gU(UU, uU) {
+       if (!UU) return "none";
+       switch (uU) {
+         case tU._.Drawn:
+           return "drawn";
+         case tU._.Paced:
+           return "paced";
+         default:
+           return "skipped"
+       }
```

#### 10. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L479-L515` → after: `L986`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R986) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/116.js#L986) · [Before (L479-L515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/116.js#L479-L515)

```diff
-       return `/docs/${ZU(UU)}.md`
-     }
- 
-     function TU(UU, oU) {
-       return `/docs/${ZU(UU)}/${oU+1}.md`
-     }
-     const hU = /^\/docs\/([a-z0-9-]+)(?:\/(\d+))?\.md$/;
- 
-     function PU(UU) {
-       const oU = hU.exec(UU);
-       return null === oU ? null : {
-         name: oU[1],
-         part: void 0 === oU[2] ? null : Number(oU[2])
-       }
-     }
-     const pU = /^(?:\/studio)?\/docs(?:\/([a-z0-9-]+)(?:\/(\d+))?)?\/?$/;
- ... (21 more removed lines; see GitHub link above)
+       return "drawn" === UU
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/117.js` (rnibpp.06cc369f → gn1nl.b9ab5dee)

- **File**: `bundles/bloxd.io/chunks/js/117.js` (53 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41)

#### 1. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L3` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/117.js#L2) · [Before (L3)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/117.js#L3)

```diff
- export const ids = [11, 15, 16, 18, 19, 21, 23, 25, 26, 29, 32, 117];
+ export const ids = [117];
```

#### 2. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L5-L288` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/117.js#L4) · [Before (L5-L288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/117.js#L5-L288)

```diff
-   42242: (UU, oU, yU) => {
-     var qU = {
-       "./bedwars/bedwarsClient": 42249,
-       "./bridgeBattle/bridgeBattleClient": 42342,
-       "./buildAFactory2/buildAFactory2Client": 41402,
-       "./carDash/carDashClient": 42349,
-       "./classic/classicClient": 42352,
-       "./classic/smp2/smp2Client": 42355,
-       "./clutch/clutchClient": 42374,
-       "./containmentBreach/containmentBreachClient": 42378,
-       "./cooking/cookingClient": 42520,
-       "./defusal/defusalClient": 42528,
-       "./frontline/frontlineClient": 42536,
-       "./goalRush/goalRushClient": 42557,
-       "./greenville/greenvilleClient": 42560,
-       "./hideseek/hideseekClient": 42596,
- ... (268 more removed lines; see GitHub link above)
+   39620: (UU, uU, FU) => {
```

#### 3. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L292` → after: `L9-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L9-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/117.js#L9-L10) · [Before (L292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/117.js#L292)

```diff
-       i: () => RU
+       g: () => NU,
+       k: () => CU
```

#### 4. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L294-L330` → after: `L12-L33`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L12-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/117.js#L12-L33) · [Before (L294-L330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/117.js#L294-L330)

```diff
-     const qU = 6e3;
- 
-     function RU(UU, oU) {
-       return [Math.floor(UU[0] / oU) * oU, Math.floor(UU[1] / oU) * oU, Math.floor(UU[2] / oU) * oU]
-     }
- 
-     function DU(UU) {
-       const oU = (null !== UU && void 0 !== UU ? UU : "").match(/-?\d+(?:\.\d+)?/g);
-       return oU && oU.length >= 3 ? [Number(oU[0]), Number(oU[1]), Number(oU[2])] : null
-     }
- 
-     function VU(UU, oU) {
-       return UU === oU ? String(UU) : `${UU}-${oU}`
-     }
- 
-     function kU(UU, oU, yU, qU) {
- ... (21 more removed lines; see GitHub link above)
+     var tU = FU(726),
+       aU = FU(2170),
+       gU = FU(6434);
+     class pU {
+       constructor(UU, uU) {
+         this.width = UU, this.capacity = uU, this.data = void 0, this.next = 0, this.size = 0, this.data = new Float64Array(UU * uU)
+       }
+       push(UU) {
+         let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
+         const FU = this.data,
+           tU = this.next * this.width;
+         for (let aU = 0; aU < this.width; aU++) FU[tU + aU] = UU[uU + aU];
+         this.next = (this.next + 1) % this.capacity, this.size = Math.min(this.size + 1, this.capacity)
+       }
+       rows() {
+         let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
+ ... (6 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L332-L351` → after: `L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R35) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/117.js#L35) · [Before (L332-L351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/117.js#L332-L351)

```diff
-         RU.push(...DU.values()), DU = kU
-       }
-       return RU.push(...DU.values()), RU.sort(((UU, oU) => UU.z0 - oU.z0 || UU.x0 - oU.x0)).map((UU => `x${VU(UU.x0,UU.x1)} z${VU(UU.z0,UU.z1)} ${UU.name}`))
-     }
- 
-     function MU(UU, oU, yU, RU) {
-       let DU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : qU;
-       const MU = [UU[0] + oU - 1, UU[1] + oU - 1, UU[2] + oU - 1],
-         ZU = null !== RU && RU.every(((oU, yU) => Math.floor(oU) >= UU[yU] && Math.floor(oU) <= MU[yU])),
-         nU = [`The chunk from ${UU.join(" ")} to ${MU.join(" ")}. Each line is one layer (y), with boxes of one block: x from-to, z from-to, then the block. Air is left out.`];
-       null !== RU && nU.push(`The player's feet are at ${RU.map(Math.floor).join(" ")}, ${ZU?"in this chunk":"outside this chunk"}.`);
-       const TU = [];
-       for (let qU = UU[1]; qU <= MU[1]; qU++) {
-         const RU = kU(UU, oU, qU, yU).join("; "),
-           DU = TU[TU.length - 1];
-         (null === DU || void 0 === DU ? void 0 : DU.boxes) === RU ? DU.to = qU : TU.push({
- ... (4 more removed lines; see GitHub link above)
+         return FU
```

#### 6. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L353-L362` → after: `L37-L38`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R37) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L37-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/117.js#L37-L38) · [Before (L353-L362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/117.js#L353-L362)

```diff
-       const hU = TU.filter((UU => "" !== UU.boxes));
-       0 === hU.length && nU.push("It is all air.");
-       let PU = nU.join("\n").length;
-       for (const qU of hU) {
-         const UU = `y${VU(qU.from,qU.to)}: ${qU.boxes}`;
-         if (PU += UU.length + 1, PU > DU) {
-           nU.push(`Cut short: the layers from y${qU.from} up aren't shown, as there are too many blocks.`);
-           break
-         }
-         nU.push(UU)
+       lines() {
+         return this.rows().map((UU => UU.join(",")))
```

#### 7. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L431-L461` → after: `L77`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R77) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/117.js#L77) · [Before (L431-L461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/117.js#L431-L461)

```diff
-       let {
-         cards: oU
-       } = UU;
-       return (0, mU.jsx)("div", {
-         className: "ReplayVideoExportOptionCards",
-         children: oU.map((UU => (0, mU.jsxs)("div", {
-           className: "ReplayVideoExportOptionColumn",
-           children: [(0, mU.jsx)("div", {
-             className: kU()("ReplayVideoExportOptionCard", {
-               Selected: UU.selected,
-               Disabled: UU.disabled
-             }),
-             onClick: () => {
-               UU.disabled || UU.onSelect()
-             },
-             children: (0, mU.jsxs)("div", {
- ... (15 more removed lines; see GitHub link above)
+       return "js" === UU ? AU.jsClient : AU.wasmClient
```

#### 8. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L463-L607` → after: `L79-L81`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R79) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L79-L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/117.js#L79-L81) · [Before (L463-L607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/117.js#L463-L607)

```diff
-     const FU = (0, DU.memo)((function(UU) {
-       let {
-         hasPlaybackMark: oU,
-         canIncludeUi: yU,
-         includeUiDisabledReason: qU,
-         selectionRef: RU,
-         closePopup: VU
-       } = UU;
-       const kU = pU("webm") || pU("mp4"),
-         [nU, TU] = (0, DU.useState)(wU),
-         [hU, PU] = (0, DU.useState)(yU),
-         FU = kU && pU(nU);
-       if (!kU) {
-         const UU = (0, ZU.isMobile)() ? "screen recording" : "OBS";
-         return (0, mU.jsxs)("div", {
-           className: "PromptPopupNotification ReplayVideoExportOptionsPopup",
- ... (129 more removed lines; see GitHub link above)
+     class qU {
+       constructor() {
+         this.steps = new pU(nU, oU), this.events = new pU(KU.length, oU), this.frames = new pU(xU.length, oU), this.cameraSets = new pU(gU.h, 256), this.changes = new pU(eU.length, 256)
```

#### 9. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L610-L674` → after: `L84-L86`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R84) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L84-L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/117.js#L84-L86) · [Before (L610-L674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/117.js#L610-L674)

```diff
-     async function GU(UU, oU, yU) {
-       return UU ? async function() {
-         const UU = await navigator.mediaDevices.getDisplayMedia({
-           video: !0,
-           audio: !1,
-           preferCurrentTab: !0,
-           selfBrowserSurface: "include"
-         });
-         for (const oU of UU.getAudioTracks()) oU.stop(), UU.removeTrack(oU);
-         return UU
-       }(): oU().captureStream(Math.max(1, Math.round(yU)))
-     }
-     var YU = yU(42063);
-     let QU = !1;
- 
-     function AU(UU) {
- ... (49 more removed lines; see GitHub link above)
+     const CU = new class {
+       constructor() {
+         this.rings = null, this.sample = new Float64Array(KU.length), this.startedClient = null, this.startedAtMs = 0
```

#### 10. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L676-L692` → after: `L88-L89`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R88) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L88-L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/117.js#L88-L89) · [Before (L676-L692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/117.js#L676-L692)

```diff
-       if (!VU) return;
-       const nU = null !== (oU = null === (yU = DU.startFailure) || void 0 === yU ? void 0 : yU.call(DU)) && void 0 !== oU ? oU : null;
-       if (null !== nU) return void RU.NotificationProvider.showAlertPopup({
-         title: "Video export failed",
-         subtitle: nU
-       });
-       if (! function(UU) {
-           return !(0, YU.b)() && ((0, YU.e)(!0), UU.holdInput(!0), !0)
-         }(DU)) return;
-       let TU = null;
-       try {
-         TU = await GU(VU.includeUi, (() => DU.canvas()), DU.yw)
-       } catch (bU) {
-         return console.error("Failed to create video stream for export", bU), AU(DU), void RU.NotificationProvider.showAlertPopup({
-           title: "Video export failed",
-           subtitle: bU instanceof Error ? bU.message : "Could not start capture."
- ... (1 more removed lines; see GitHub link above)
+       get client() {
+         return this.startedClient
```

#### 11. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L694-L800` → after: `L91-L92`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R91) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L91-L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/117.js#L91-L92) · [Before (L694-L800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/117.js#L694-L800)

```diff
-       let pU = null;
-       const CU = [];
-       let wU = null,
-         KU = null;
-       try {
-         var rU, aU, HU;
-         pU = DU.playbackSpeed(), DU.closeViewer(), DU.setPlaybackSpeed(1), DU.pause(), DU.seekToTick(null !== kU && void 0 !== kU ? kU : 0);
-         const UU = await async function() {
-           const UU = sU.Howler.masterGain;
-           if (!sU.Howler.ctx || !UU) return null;
-           await sU.Howler.ctx.resume();
-           const oU = sU.Howler.ctx.createMediaStreamDestination();
-           UU.connect(oU), OU = oU;
-           const [yU] = oU.stream.getAudioTracks();
-           return null !== yU && void 0 !== yU ? yU : null
-         }();
- ... (91 more removed lines; see GitHub link above)
+       start(UU, uU) {
+         this.startedClient = UU, this.startedAtMs = performance.now(), null !== this.rings ? this.change(bU(UU)) : uU && this.allocate()
```

#### 12. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L802-L831` → after: `L94-L95`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R94) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L94-L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/117.js#L94-L95) · [Before (L802-L831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/117.js#L802-L831)

```diff
-     }
-   },
-   6349: (UU, oU, yU) => {
-     yU.d(oU, {
-       c: () => nU,
-       d: () => TU
-     });
-     var qU = yU(6353),
-       RU = yU(21);
-     const DU = .25,
-       VU = .85,
-       kU = .02,
-       MU = .01;
- 
-     function ZU(UU, oU, yU, qU, RU, DU, kU) {
-       const {
- ... (14 more removed lines; see GitHub link above)
+       lockGained() {
+         this.allocate(), this.change(AU.lockGained)
```

#### 13. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L833-L852` → after: `L97-L98`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R97) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L97-L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/117.js#L97-L98) · [Before (L833-L852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/117.js#L833-L852)

```diff
-       KU.push(wU, oU);
-       for (let VU = 1; VU < KU.length; VU++) KU[VU - 1].connect(KU[VU]);
-       return mU.onended = () => {
-         for (const UU of KU.slice(0, -1)) UU.disconnect();
-         kU()
-       }, mU.start(RU), mU.stop(PU), mU
-     }
- 
-     function nU(UU, oU, yU, qU, RU, VU) {
-       if (0 === qU.length) return VU(), () => {};
-       const nU = DU * yU.volume * RU,
-         TU = UU.createGain();
-       TU.connect(oU);
-       const hU = UU.currentTime + kU,
-         PU = new Set;
-       for (const DU of qU) {
- ... (4 more removed lines; see GitHub link above)
+       allocate() {
+         null === this.rings && (this.rings = new qU, null !== this.startedClient && this.changeAt(this.startedAtMs, bU(this.startedClient), 1))
```

#### 14. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L854-L859` → after: `L100-L102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L100-L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/117.js#L100-L102) · [Before (L854-L859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/117.js#L854-L859)

```diff
-       return () => {
-         const oU = UU.currentTime;
-         TU.gain.setTargetAtTime(0, oU, MU);
-         for (const UU of PU) try {
-           UU.stop(oU + 5 * MU)
-         } catch {}
+       step(UU, uU) {
+         var FU;
+         UU[uU + 6] !== NU.fe && (null === (FU = this.rings) || void 0 === FU || FU.steps.push(UU, uU))
```

#### 15. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L861-L869` → after: `L104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/117.js#L104) · [Before (L861-L869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/117.js#L861-L869)

```diff
-     }
- 
-     function TU(UU, oU) {
-       var yU;
-       const DU = qU.Howler.ctx,
-         VU = qU.Howler.masterGain;
-       if (!DU || !VU || !RU.e.get("soundOnFromAd")) return () => {};
-       const kU = qU.Howler;
-       return null === (yU = kU._autoResume) || void 0 === yU || yU.call(kU), nU(DU, VU, UU, oU, RU.e.get("soundVolume"), (() => {
+       cameraSet(UU, uU) {
```

#### 16. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L871-L935` → after: `L106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/117.js#L106) · [Before (L871-L935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/117.js#L871-L935)

```diff
-         null === (UU = kU._autoSuspend) || void 0 === UU || UU.call(kU)
-       }))
-     }
-   },
-   42782: (UU, oU, yU) => {
-     yU.d(oU, {
-       d: () => PU,
-       f: () => mU,
-       j: () => ZU,
-       l: () => TU,
-       n: () => hU,
-       q: () => MU,
-       u: () => VU,
-       x: () => nU,
-       y: () => CU
-     });
- ... (49 more removed lines; see GitHub link above)
+         null === (FU = this.rings) || void 0 === FU || FU.cameraSets.push(UU, uU)
```

#### 17. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L937-L960` → after: `L108-L112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L108-L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/117.js#L108-L112) · [Before (L937-L960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/117.js#L937-L960)

```diff
-     }
- 
-     function TU(UU) {
-       return (0, DU.d)("chat", (oU => {
-         let {
-           serverChatMsgId: yU,
-           worldCodeLineId: qU,
-           content: RU,
-           chatterEId: DU,
-           chatterObjectsToReplay: VU
-         } = oU;
-         return {
-           serverChatMsgId: null !== yU && void 0 !== yU ? yU : null,
-           worldCodeLineId: null !== qU && void 0 !== qU ? qU : null,
-           content: RU,
-           author: DU ? UU(DU) : null,
- ... (8 more removed lines; see GitHub link above)
+       mouseMove(UU, uU) {
+         const FU = this.rings;
+         if (null === FU) return;
+         const tU = this.sample;
+         tU[0] = UU.timeStamp, tU[1] = performance.now(), tU[2] = UU.movementX, tU[3] = UU.movementY, tU[4] = uU ? 1 : 0, FU.events.push(tU)
```

#### 18. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L962-L965` → after: `L114-L118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L114-L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/117.js#L114-L118) · [Before (L962-L965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/117.js#L962-L965)

```diff
-       update(UU) {
-         let oU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
-         const yU = this.shown;
-         return UU !== this.needed && (this.needed = UU, this.neededSince = oU, null === UU && (this.shown = null)), this.shown !== this.needed && oU - this.neededSince > 200 && (this.shown = this.needed), this.shown !== yU
+       frame(UU, uU, FU, tU) {
+         const aU = this.rings;
+         if (null === aU || tU === dU.none) return;
+         const gU = this.sample;
+         gU[0] = performance.now(), gU[1] = UU, gU[2] = uU, gU[3] = FU, gU[4] = tU, aU.frames.push(gU)
```

#### 19. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L967-L1063` → after: `L120-L122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L120-L122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/117.js#L120-L122) · [Before (L967-L1063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/117.js#L967-L1063)

```diff
-     }
- 
-     function pU(UU) {
-       return [{
-         translationKey: `touchKeys:${UU}`
-       }]
-     }
-     const mU = {
-       open: pU("open"),
-       close: pU("close"),
-       milk: pU("milk"),
-       shear: pU("shear"),
-       tame: pU("tame"),
-       feed: pU("feed"),
-       ride: pU("ride")
-     };
- ... (81 more removed lines; see GitHub link above)
+       change(UU) {
+         let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
+         this.changeAt(performance.now(), UU, uU)
```

#### 20. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L1065-L1168` → after: `L124-L135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L124-L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/117.js#L124-L135) · [Before (L1065-L1168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/117.js#L1065-L1168)

```diff
-     }
-     var ZU = yU(36238),
-       nU = yU(11120),
-       TU = yU(236),
-       hU = yU(3444),
-       PU = yU(41088),
-       pU = yU(224),
-       mU = yU(5001),
-       CU = yU(28),
-       wU = yU(422),
-       KU = yU.n(wU),
-       FU = yU(40824),
-       eU = yU(40151),
-       lU = yU(40418),
-       sU = yU(40157),
-       rU = yU(40888),
- ... (88 more removed lines; see GitHub link above)
+       changeAt(UU, uU, FU) {
+         const tU = this.rings;
+         if (null === tU) return;
+         const aU = this.sample;
+         aU[0] = UU, aU[1] = uU, aU[2] = FU, tU.changes.push(aU)
+       }
+       dumpText() {
+         var UU, uU;
+         const FU = this.rings;
+         return [`look records (${this.startedClient}): ${WU.join(",")}`, ...null !== (UU = null === FU || void 0 === FU ? void 0 : FU.steps.lines()) && void 0 !== UU ? UU : [], `mousemove events: ${KU.join(",")}`, ...null !== (uU = null === FU || void 0 === FU ? void 0 : FU.event … [truncated]
+       }
+       toJson(UU, uU) {
```

#### 21. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L1170-L1193` → after: `L137-L139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L137-L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/117.js#L137-L139) · [Before (L1170-L1193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/117.js#L1170-L1193)

```diff
-         return UU + ("string" === typeof oU ? 1 : (void 0 === oU.collapsesTo ? 0 : 1) + ko(null !== (yU = oU.children) && void 0 !== yU ? yU : []))
-       }), 0)
-     }
- 
-     function Mo(UU, oU) {
-       const yU = UU => UU.getChildren(),
-         qU = UU => {
-           if ("w6" in UU && !0 === UU.w6) throw new Error(`${UU.name} is drawn as an instance of another mesh`);
-           return "getTotalVertices" in UU && UU.getTotalVertices() > 0
-         },
-         RU = UU => {
-           var oU, RU;
-           return !qU(UU) || yU(UU).length > 0 ? null : `${null!==(oU=null===(RU=UU.material)||void 0===RU?void 0:RU.uniqueId)&&void 0!==oU?oU:"none"} ${UU.getVerticesDataKinds().sort().join(",")}`
-         };
-       ! function(UU, oU, yU) {
-         const qU = new Set,
- ... (8 more removed lines; see GitHub link above)
+         const aU = UU - 6e4,
+           gU = this.rings,
+           pU = function(UU, uU) {
```

#### 22. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L1195-L1209` → after: `L141-L146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L141-L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/117.js#L141-L146) · [Before (L1195-L1209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/117.js#L1195-L1209)

```diff
-             const yU = UU.toLowerCase();
-             let RU, DU = null !== (oU = VU.get(yU)) && void 0 !== oU ? oU : 1;
-             do {
-               DU++, RU = `${UU}|${DU}`
-             } while (qU.has(RU.toLowerCase()));
-             return VU.set(yU, DU), qU.add(RU.toLowerCase()), RU
-           },
-           ZU = UU => {
-             const qU = new Map;
-             for (const RU of UU) {
-               const UU = yU(RU),
-                 VU = RU.name,
-                 nU = null === UU ? null : `${UU}/${VU.toLowerCase()}`;
-               let TU = null === nU ? void 0 : qU.get(nU);
-               void 0 === TU && (TU = DU.has(VU.toLowerCase()) ? MU(VU) : VU, DU.add(TU.toLowerCase()), null !== nU && qU.set(nU, TU)), TU !== VU && (RU.name = TU, kU.push(RU)), ZU(oU(RU))
+             let tU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
+             const gU = null !== (FU = null === UU || void 0 === UU ? void 0 : UU.rows(tU, aU)) && void 0 !== FU ? FU : [];
+             return {
+               columns: uU,
+               fromMs: 0 === gU.length ? null : gU[0][tU],
+               rows: gU
```

#### 23. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L1212-L1224` → after: `L149-L200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L149-L200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/117.js#L149-L200) · [Before (L1212-L1224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/117.js#L1212-L1224)

```diff
-         ZU(UU)
-       }(yU(UU), yU, RU);
-       const DU = new Set,
-         VU = UU => {
-           const oU = yU(UU).map(VU);
-           return 0 === oU.length && qU(UU) && DU.add(RU(UU)), {
-             name: UU.name,
-             hasGeometry: qU(UU),
-             children: oU
-           }
-         },
-         kU = yU(UU).map(VU);
-       return null === oU || 1 !== DU.size ? Do(kU) : Vo(kU, oU)
+         return {
+           version: tU.c,
+           client: null !== (FU = this.startedClient) && void 0 !== FU ? FU : "not started",
+           savedAt: (new Date).toISOString(),
+           savedAtMs: UU,
+           keptMs: 6e4,
+           page: window.location.href,
+           userAgent: navigator.userAgent,
+           devicePixelRatio: window.devicePixelRatio,
+           screen: {
+             width: window.screen.width,
+             height: window.screen.height
+           },
+           ib: null !== document.pointerLockElement,
+           visibility: document.visibilityState,
+           ...uU,
+ ... (36 more added lines; see GitHub link above)
```

#### 24. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L1228-L1328` → after: `L203-L204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L203-L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/117.js#L203-L204) · [Before (L1228-L1328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/117.js#L1228-L1328)

```diff
-     function no(UU, oU, yU) {
-       const qU = XU.h.itemsClient[oU],
-         RU = function(UU) {
-           var oU;
-           const yU = (0, cU.p)(UU);
-           if (null !== yU) return fU.d.enabled && fU.d.hasAnimation(yU) ? {
-             vehicleType: yU,
-             moved: fU.d.bonesMoved(yU)
-           } : null;
-           const qU = null === (oU = nU.i[UU]) || void 0 === oU ? void 0 : oU.meshEntityBones;
-           return null !== qU && void 0 !== qU && qU.length ? {
-             vehicleType: null,
-             moved: new Set(qU)
-           } : null
-         }(oU);
-       if (null === RU || void 0 === qU) return null;
- ... (85 more removed lines; see GitHub link above)
+     function NU(UU, uU) {
+       return `camera set by ${pU.get(UU[uU+1])}: heading ${`${nU(UU[uU+2])} -> ${nU(UU[uU+4])}`} deg, pitch ${`${nU(UU[uU+3])} -> ${nU(UU[uU+5])}`} deg, at ${UU[uU].toFixed(1)} ms`
```

#### 25. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L1332-L1335` → after: `L210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R210) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/117.js#L210) · [Before (L1332-L1335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/117.js#L1332-L1335)

```diff
-       return UU.flatMap((UU => {
-         var oU;
-         return "string" === typeof UU ? [UU] : [UU.nodeName, ...To(null !== (oU = UU.children) && void 0 !== oU ? oU : [])]
-       }))
+       return Number.isFinite(UU) ? String(Math.round(10 * UU) / 10) : String(UU)
```

#### 26. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L1338-L1343` → after: `L213-L214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L213-L214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/117.js#L213-L214) · [Before (L1338-L1343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/117.js#L1338-L1343)

```diff
-     function ho(UU, oU, yU) {
-       oU.name = `${yU}SkeletalVehicleMat`;
-       const qU = (0, JU.fb)(oU);
-       (0, JU.H)(qU), (0, Ro.c)(oU, (() => {
-         (0, qo.e)(qU, UU), (0, jU.d)(qU, !0)
-       })), (0, Ro.g)(oU)
+     function WU(UU) {
+       return Number.isFinite(UU) ? UU.toFixed(1) : String(UU)
```

#### 27. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L1363-L1374` → after: `L218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R218) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/117.js#L218) · [Before (L1363-L1374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/117.js#L1363-L1374)

```diff
-         this.bloxd = void 0, this.Lh = void 0
-       }
-       static sourcesFor(UU) {
-         const oU = mo.sourcesByScene.get(UU);
-         if (oU) return oU;
-         const yU = {
-           boxes: new Map,
-           particleEmitter: null
-         };
-         return mo.sourcesByScene.set(UU, yU), (0, uU.e)(UU, (() => {
-           for (const UU of [...yU.boxes.values(), yU.particleEmitter]) null === UU || void 0 === UU || UU._rebuild()
-         })), yU
+         this.frames = 0, this.looked = 0, this.idle = 0, this.Iw = 0, this.pastLimit = 0, this.lockSkips = 0, this.fe = 0, this.lost = 0, this.dropped = 0, this.longFrames = 0, this.dtMin = 1 / 0, this.dtMax = 0, this.dtSum = 0, this.raw = [0, 0], this.rawFrames = 0, this.turned  … [truncated]
```

#### 28. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L1376-L1389` → after: `L220-L221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L220-L221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/117.js#L220-L221) · [Before (L1376-L1389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/117.js#L1376-L1389)

```diff
-       init(UU) {
-         this.bloxd = UU, this.Lh = UU.Lh;
-         const oU = (0, uU.e)(this.Lh.bT.iW(), (() => {
-           for (const UU of this.bloxd.YG.Y5("isBoard")) {
-             const oU = this.bloxd.YG.getState(UU.I5, "hidingMeshManager");
-             oU.isMeshShown && (oU.removeMeshComponent(), oU.isMeshShown = !1)
-           }
-         }), {
-           afterLiteRebuild: !0
-         });
-         (0, vU.onGameResetOnce)((() => {
-           oU();
-           for (const UU of this.bloxd.YG.Y5("isBoard")) this.bloxd.YG.deleteEntity(UU.I5)
-         }))
+       moved() {
+         return this.events > 0 || 0 !== this.raw[0] || 0 !== this.raw[1] || this.lockSkips > 0 || this.Iw > 0 || this.dropped > 0 || this.cameraSets > 0
```

#### 29. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L1391-L1395` → after: `L223-L224`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L223-L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/117.js#L223-L224) · [Before (L1391-L1395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/117.js#L1391-L1395)

```diff
-       handleParticleSystemUpdate(UU, oU, yU) {
-         var qU;
-         (0, gU.d)(this.Lh).mergeParticleSystemUpdate((0, tU.b)(UU), oU, yU);
-         const RU = null === (qU = this.bloxd.meshParticleSystems[UU]) || void 0 === qU ? void 0 : qU[oU];
-         (0, zU.P)(RU) || (0, bU.c)(RU, yU)
+       unlooked() {
+         return this.locklessFrames > 0 && this.pointerMoves >= 2 && 0 === this.rawFrames
```

#### 30. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L1397-L1398` → after: `L226-L227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L226-L227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/117.js#L226-L227) · [Before (L1397-L1398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/117.js#L1397-L1398)

```diff
-       getLatestParticleSystemUpdate(UU, oU) {
-         return (0, gU.d)(this.Lh).getParticleSystemUpdate((0, tU.b)(UU), null !== oU && void 0 !== oU ? oU : "__root__")
+       inputWorthLogging() {
+         return this.locklessFrames > 0 || this.unpointedDrops > 0 || this.menuDrops > 0 || this.frozenDrops > 0
```

#### 31. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L1400-L1418` → after: `L229-L230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R229) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L229-L230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/117.js#L229-L230) · [Before (L1400-L1418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/117.js#L1400-L1418)

```diff
-       addBoard(UU, oU, yU, qU) {
-         var RU, DU, VU;
-         this.removeBoard(UU, oU, yU);
-         const kU = this.bloxd.blockDataOwner.getBlockData(UU, oU, yU),
-           MU = null !== (RU = null === kU || void 0 === kU || null === (DU = kU.persisted.shared.text) || void 0 === DU ? void 0 : DU.toString()) && void 0 !== RU ? RU : "",
-           ZU = null !== (VU = null === kU || void 0 === kU ? void 0 : kU.persisted.shared.textSize) && void 0 !== VU ? VU : 0;
-         this.addBoardTextEntity([UU, oU, yU], 25, (() => {
-           const UU = {
-             position: WU.cp.Zero(),
-             rotation: WU.cp.Zero(),
-             AT: WU.cp.One()
-           };
-           let oU;
-           "" === MU.trim() ? oU = (0, FU.f)(this.Lh.bT, "EmptyBoardMesh") : (oU = this.createBoardTextPlane(MU, ZU, 1, 7 / 8, 256), (0, LU.l)(UU, qU, .375), UU.rotation.y += Math.PI, oU.rotation = UU.rotation);
-           return {
-             mesh: oU,
- ... (3 more removed lines; see GitHub link above)
+       hasEvent() {
+         return this.Iw > 0 || this.pastLimit > 0 || this.bigEvents > 0 || this.dropped > 0 || this.cameraSets > 0
```

#### 32. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L1420-L1443` → after: `L232-L294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L232-L294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/117.js#L232-L294) · [Before (L1420-L1443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/117.js#L1420-L1443)

```diff
-       addNoticeboardText(UU, oU, yU) {
-         const {
-           anchor: qU,
-           rot: RU,
-           width: kU,
-           height: MU
-         } = UU;
-         this.removeBoard(...qU);
-         const {
-           faceOffset: ZU
-         } = DU.m.find((oU => {
-           let {
-             root: yU
-           } = oU;
-           return yU === this.bloxd.getMetaInfo(UU.rootId).rootName
-         })), [nU, , TU] = DU.A[RU][1], [hU, PU] = DU.n[RU], pU = ZU + .01, mU = [.5 + nU * (kU - 1) / 2 + hU * pU, .5 - (MU - 1) / 2, .5 + TU * (kU - 1) / 2 + PU * pU];
- ... (8 more removed lines; see GitHub link above)
+     }
+     class xU {
+       constructor() {
+         var UU = this;
+         this.topicOn = (0, aU.q)("look"), this.remote = (0, aU.s)(), this.tally = new KU, this.takes = null, this.started = !1, this.unlookedAtMs = -1 / 0, this.record = function(uU) {
+           let FU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
+           if (dU.k.step(uU, FU), !UU.topicOn) return;
+           const tU = uU[FU],
+             aU = uU[FU + 1],
+             gU = uU[FU + 2],
+             pU = uU[FU + 3],
+             nU = uU[FU + 4],
+             NU = uU[FU + 5],
+             AU = uU[FU + 6],
+             KU = uU[FU + 7],
+             xU = uU[FU + 8],
+ ... (47 more added lines; see GitHub link above)
```

#### 33. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L1445` → after: `L296-L301`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L296-L301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/117.js#L296-L301) · [Before (L1445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/117.js#L1445)

```diff
-         }))
+           const uU = UU.looked > 0 ? UU.dtSum / UU.looked : NaN,
+             FU = [`${UU.frames} frames (${UU.looked} looked, ${UU.idle} idle${"wasm"===dU.k.client?`, ${UU.fe} carried`:""})`, `dt avg ${WU(uU)} min ${WU(UU.dtMin)} max ${WU(UU.dtMax)}, ${UU.longFrames} long`, `${UU.events} mousemoves (max ${oU(UU.eventMax)} px, ${UU.bigEvents} b … [truncated]
+           UU.dropped > 0 && FU.push(`${UU.dropped} doubled spike copies dropped`), UU.cameraSets > 0 && FU.push(`${UU.cameraSets} camera sets`), UU.cameraSetsLost > 0 && FU.push(`${UU.cameraSetsLost} camera set records lost`), UU.lost > 0 && FU.push(`${UU.lost} records lost`), UU … [truncated]
+           const tU = [];
+           UU.events > 0 && tU.push(`moves by pointer: ${Array.from(UU.pointers,(UU=>{let[uU,FU]=UU;return`${uU} ${FU}`})).join(", ")}`), "wasm" === dU.k.client && tU.push(`menu ${UU.menuFrames}, frozen ${UU.frozenFrames}, lockless ${UU.locklessFrames} frames`, `moves dropped: unp … [truncated]
+         }
```

#### 34. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L1447-L1477` → after: `L303-L320`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R303) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L303-L320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/117.js#L303-L320) · [Before (L1447-L1477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/117.js#L1447-L1477)

```diff
-       createBoardTextPlane(UU, oU, yU, qU, DU) {
-         const {
-           bT: kU
-         } = this.Lh, {
-           kC: MU
-         } = kU, ZU = Math.round(DU * yU), nU = Math.round(DU * qU), TU = (0, dU.e)(this.Lh, "BoardDynamicTexture", ZU, nU, {
-           mipped: eU.h.trilinear,
-           unmipped: eU.h.bilinear
-         }), hU = (0, FU.m)(kU, "BoardPlane", (0, lU.g)({
-           width: yU,
-           height: qU
-         })), PU = DU / 256, pU = (0, sU.j)(TU);
-         RU.b.fontSize = VU.c[oU].ingameFontSize * PU, RU.b.fontWeight = "bold", RU.b.font = "'Jetbrains Mono', monospace", xU.featureFlags.canSeePlayerWrittenText && RU.b.drawText(pU, UU, 0, (-10 - 7 * oU) * PU, ZU, nU), (0, dU.i)(TU);
-         const {
-           mirror: mU
-         } = (0, SU.b)({
- ... (15 more removed lines; see GitHub link above)
+       start(UU, uU) {
+         if (dU.k.start(UU, null !== document.pointerLockElement), this.takes = uU, this.topicOn) {
+           const {
+             screen: uU
+           } = window;
+           (0, aU.l)("look", `start: ${UU} client, dpr ${window.devicePixelRatio}, screen ${uU.width}x${uU.height}, pointer lock ${document.pointerLockElement?"ld":"free"}`)
+         }
+         if (!this.started) {
+           if (this.started = !0, window.addEventListener("mousemove", this.onMouseMove, {
+               capture: !0,
+               passive: !0
+             }), window.addEventListener("focus", this.onFocus), window.addEventListener("blur", this.onBlur), document.addEventListener("pointerlockchange", this.onLockChange), document.addEventListener("pointerlockerror", this.onLockError), document.addEventListener("visibilityc … [truncated]
+             for (const UU of ["pointermove", "pointerdown", "pointerup"]) window.addEventListener(UU, this.onPointer, {
+               capture: !0,
+               passive: !0
+             });
+ ... (2 more added lines; see GitHub link above)
```

#### 35. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L1479-L1504` → after: `L322-L324`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L322-L324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/117.js#L322-L324) · [Before (L1479-L1504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/117.js#L1479-L1504)

```diff
-       addBoardTextEntity(UU, oU, yU) {
-         const {
-           YG: qU
-         } = this.Lh, RU = qU.add(UU, 1, 1);
-         let DU = null;
-         qU.B5(RU, "hidingMeshManager", {
-           addMeshComponent: () => {
-             if ((0, uU.c)(this.Lh)) return;
-             const {
-               mesh: UU,
-               offset: oU
-             } = yU();
-             DU = UU, qU.B5(RU, qU.names.mesh, {
-               mesh: UU,
-               offset: oU
-             })
- ... (10 more removed lines; see GitHub link above)
+       outlier(UU) {
+         const uU = this.tally;
+         uU.outliers >= 20 ? uU.suppressed++ : (uU.outliers++, (0, aU.l)("look", UU))
```

#### 36. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L1506-L1509` → after: `L326-L328`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L326-L328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/117.js#L326-L328) · [Before (L1506-L1509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/117.js#L1506-L1509)

```diff
-       removeBoard(UU, oU, yU) {
-         const qU = [UU, oU, yU];
-         for (const RU of this.bloxd.YG.Y5("isBoard"))
-           if (KU().squaredDistance(this.bloxd.YG.SF(RU.I5), qU) < .01) return void this.bloxd.YG.deleteEntity(RU.I5)
+       eventOutlier(UU) {
+         const uU = this.tally;
+         uU.eventLines >= 10 ? uU.suppressed++ : (uU.eventLines++, (0, aU.l)("look", UU))
```

#### 37. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L1511-L1514` → after: `L330-L340`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L330-L340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/117.js#L330-L340) · [Before (L1511-L1514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/117.js#L1511-L1514)

```diff
-       removeBoardsInChunk(UU, oU, yU) {
-         for (const qU of this.bloxd.YG.Y5("isBoard")) {
-           const [RU, DU, VU] = (0, zU.hb)(this.bloxd.YG.SF(qU.I5));
-           RU === UU && DU === oU && VU === yU && this.bloxd.YG.deleteEntity(qU.I5)
+       takeRecords() {
+         if (null === this.takes) return;
+         const UU = this.takes.look();
+         if (UU.length >= AU) {
+           this.counted(dU.c.stepsLost, UU[0]), this.counted(dU.c.droppedCopies, UU[1]);
+           for (let uU = AU; uU + dU.d <= UU.length; uU += dU.d) this.record(UU, uU)
+         }
+         const uU = this.takes.cameraSets();
+         if (uU.length >= tU.e) {
+           this.counted(dU.c.cameraSetsLost, uU[0]);
+           for (let UU = tU.e; UU + tU.h <= uU.length; UU += tU.h) dU.k.cameraSet(uU, UU), this.topicOn && (this.tally.cameraSets++, this.outlier(NU(uU, UU)))
```

#### 38. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L1517-L1548` → after: `L343-L344`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L343-L344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/117.js#L343-L344) · [Before (L1517-L1548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/117.js#L1517-L1548)

```diff
-       getThrowableMesh(UU) {
-         const oU = function(UU) {
-             return "Fireball" === UU ? MU("Fireball Block", .95) : "RPG" === UU ? MU("Rocket", .5) : "Obby RPG" === UU ? MU("Obby Rocket", .5) : "Super RPG" === UU ? MU("Super Rocket", .7) : "Grenade Launcher" === UU ? MU("Grenade", .357) : "Iceball" === UU ? MU("Iceball Block",  … [truncated]
-               item: "Bullet",
-               scale: 2,
-               billboard: !1,
-               thrownRole: !1
-             } : MU(UU, .13, !0)
-           }(UU),
-           yU = XU.h.itemsClient[oU.item],
-           qU = oU.thrownRole ? yU.getMeshWithRole(oU.scale, rU.e.thrown) : yU.getMesh(oU.scale);
-         return oU.billboard && (qU.billboardMode = aU.c.BILLBOARDMODE_Y), qU
-       }
-       newMeshParticleSystem(UU, oU) {
-         const yU = this.Lh.bT.iW(),
-           qU = this.newParticleSystem(yU, oU);
- ... (16 more removed lines; see GitHub link above)
+       droppedCopy() {
+         this.counted(dU.c.droppedCopies, 1)
```

#### 39. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L1550-L1554` → after: `L346-L350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R346) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L346-L350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/117.js#L346-L350) · [Before (L1550-L1554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/117.js#L1550-L1554)

```diff
-       newSingleBurstParticleSystem(UU) {
-         const oU = this.Lh.bT.iW(),
-           yU = this.newParticleSystem(oU, UU);
-         (0, bU.v)(this.Lh, yU), yU.createBoxEmitter(new WU.cp(Math.min(UU.dir1[0], UU.dir2[0]), Math.min(UU.dir1[1], UU.dir2[1]), Math.min(UU.dir1[2], UU.dir2[2])), new WU.cp(Math.max(UU.dir1[0], UU.dir2[0]), Math.max(UU.dir1[1], UU.dir2[1]), Math.max(UU.dir1[2], UU.dir2[2])), ne … [truncated]
-         new HU.f(yU, UU.maxLifeTime).emitAmount(UU.manualEmitCount), this.bloxd.client.gameRecorder.recordParticleEffectPlayed(UU)
+       counted(UU, uU) {
+         if (0 === uU) return;
+         if (dU.k.change(UU, uU), !this.topicOn) return;
+         const FU = this.tally;
+         UU === dU.c.droppedCopies ? FU.dropped += uU : UU === dU.c.stepsLost ? FU.lost += uU : FU.cameraSetsLost += uU
```

#### 40. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L1556-L28276` → after: `L352-L353`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R352) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L352-L353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/117.js#L352-L353) · [Before (L1556-L28276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/117.js#L1556-L28276)

```diff
-       tryRetainParticleShader(UU) {
-         if (UU instanceof OU.c) return !1;
-         const oU = `${UU.blendMode}|${UU.useRampGradients}`,
-           yU = mo.warmParticleShaderKeys,
-           qU = this.Lh.bT.iW();
-         return mo.warmedForScene !== qU && (mo.warmedForScene = qU, yU.clear()), !(yU.has(oU) || yU.size >= mo.MAX_WARM_PARTICLE_SHADERS) && (yU.add(oU), !0)
-       }
-       getEntityMesh(UU, oU, yU) {
-         const qU = this.Lh.bT.iW();
-         if ("BloxdBlock" === UU) {
-           var RU, DU, VU;
-           const UU = Array.isArray(oU.size) ? oU.size[1] : oU.size,
-             qU = null !== (RU = oU.meshOffset) && void 0 !== RU ? RU : KU().pp(0, UU / 2, 0),
-             kU = UU + .3,
-             MU = no(this.Lh, oU.blockName, oU.size);
-           if ("number" === typeof MU) return yU(MU), {
- ... (26705 more removed lines; see GitHub link above)
+       endTake() {
+         this.takeRecords(), this.takes = null
```

#### 41. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L28279-L28335` → after: `L356`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R356) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/117.js#L356) · [Before (L28279-L28335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/117.js#L28279-L28335)

```diff
- 
-     function wU() {}
-     const KU = 5;
- 
-     function FU(UU, oU) {
-       const yU = [];
-       let qU = 0;
-       for (const RU of UU) RU.isReady() || (qU++, yU.length < KU && yU.push(`${oU} particle system ${RU.name}`));
-       return qU > yU.length && yU.push(`${qU-yU.length} more ${oU} particle systems`), yU
-     }
- 
-     function eU(UU) {
-       return void 0 !== UU.position
-     }
-   },
-   42752: (UU, oU, yU) => {
- ... (41 more removed lines; see GitHub link above)
+     let LU = null;
```

#### 42. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L28338` → after: `L359-L360`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R359) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L359-L360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/117.js#L359-L360) · [Before (L28338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/117.js#L28338)

```diff
-       return PU.get(UU)
+       let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
+       return LU ??= new xU, LU.start(UU, uU), LU.record
```

#### 43. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L28432-L28482` → after: `L365`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R365) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/117.js#L365) · [Before (L28432-L28482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/117.js#L28432-L28482)

```diff
-       return null === (oU = UU.im) || void 0 === oU ? void 0 : oU.AyU
-     }
- 
-     function eU(UU, oU, yU, qU, RU, DU) {
-       let VU = 0,
-         kU = !1,
-         MU = 0,
-         ZU = 0,
-         nU = 0;
-       for (let TU = 0; TU < yU; TU++) {
-         const yU = oU[TU];
-         1 === qU[UU[TU]] && (kU && nU - ZU <= RU || (kU && (DU[2 * VU] = MU, DU[2 * VU + 1] = ZU - MU, VU++), kU = !0, MU = nU), ZU = yU), nU = yU
-       }
-       if (kU) {
-         if (0 === VU && 0 === MU && ZU === nU) return -1;
-         DU[2 * VU] = MU, DU[2 * VU + 1] = ZU - MU, VU++
- ... (35 more removed lines; see GitHub link above)
+       null === (UU = LU) || void 0 === UU || UU.endTake()
```

#### 44. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L28485` → after: `L368`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R368) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/117.js#L368) · [Before (L28485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/117.js#L28485)

```diff
-     function aU(UU) {
+     function qU() {
```

#### 45. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L28487-L28517` → after: `L370`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R370) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/117.js#L370) · [Before (L28487-L28517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/117.js#L28487-L28517)

```diff
-       const yU = UU.material,
-         qU = null !== (oU = yU.pqU) && void 0 !== oU ? oU : [yU];
-       for (const RU of qU)
-         if (RU && RU.needAlphaBlendingForMesh(UU)) return !1;
-       return !0
-     }
- 
-     function OU(UU) {
-       if (!UU.computeWorldMatrix(!0).isIdentity()) return null;
-       const oU = UU.getVerticesData("position");
-       if (!oU || oU.length < 3) return null;
-       const yU = {
-           x: 1 / 0,
-           y: 1 / 0,
-           z: 1 / 0
-         },
- ... (15 more removed lines; see GitHub link above)
+       null === (UU = LU) || void 0 === UU || UU.droppedCopy()
```

#### 46. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L28519-L28539` → after: `L372`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R372) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/117.js#L372) · [Before (L28519-L28539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/117.js#L28519-L28539)

```diff
-   },
-   41719: (UU, oU, yU) => {
-     yU.d(oU, {
-       d: () => DU,
-       g: () => RU,
-       i: () => MU,
-       j: () => TU
-     });
-     var qU = yU(40077);
-     const RU = 0,
-       DU = 3,
-       VU = 4,
-       kU = new Map([
-         [RU, qU.c.ALPHA_ONEONE],
-         [1, qU.c.ALPHA_COMBINE],
-         [2, qU.c.ALPHA_ADD],
- ... (5 more removed lines; see GitHub link above)
+     async function CU(UU) {
```

#### 47. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L28541-L28549` → after: `L374-L382`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R374) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L374-L382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/117.js#L374-L382) · [Before (L28541-L28549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/117.js#L28541-L28549)

```diff
-       return null !== (oU = kU.get(UU)) && void 0 !== oU ? oU : UU
-     }
-     const ZU = [DU, 2],
-       nU = new Map;
- 
-     function TU(UU) {
-       if (UU === VU) return ZU;
-       let oU = nU.get(UU);
-       return oU || (oU = [UU], nU.set(UU, oU)), oU
+       null === (uU = LU) || void 0 === uU || uU.takeRecords();
+       const {
+         clientHintsRead: tU,
+         debugDeviceLines: aU
+       } = await FU.e(38).then((() => FU(36495)));
+       await tU, dU.k.save({
+         ...UU,
+         device: aU()
+       })
```

#### 48. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L28552` → after: `L385`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R385) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/117.js#L385) · [Before (L28552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/117.js#L28552)

```diff
-   41757: (UU, oU, yU) => {
+   6434: (UU, uU, FU) => {
```

#### 49. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L28554` → after: `L387-L417`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R387) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L387-L417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/117.js#L387-L417) · [Before (L28554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/117.js#L28554)

```diff
-       d: () => ZU,
+       $: () => NU,
+       A: () => PU,
+       C: () => GU,
+       Cb: () => lU,
+       D: () => pU,
+       Db: () => XU,
+       E: () => nU,
+       Gb: () => rU,
+       I: () => tU,
+       K: () => gU,
+       Kb: () => BU,
+       L: () => iU,
+       Ob: () => IU,
+       P: () => DU,
+       Pb: () => bU,
+       R: () => WU,
+ ... (15 more added lines; see GitHub link above)
```

#### 50. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L28557-L28622` → after: `L424-L425`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R424) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L424-L425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/117.js#L424-L425) · [Before (L28557-L28622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/117.js#L28557-L28622)

```diff
-       m: () => kU
-     });
-     var qU = yU(8139),
-       RU = yU(41765);
-     const DU = new Map,
-       VU = new Map;
- 
-     function kU(UU) {
-       const oU = JSON.stringify(UU),
-         yU = DU.get(oU);
-       if (void 0 !== yU) return yU;
-       const qU = DU.size + 1;
-       return DU.set(oU, qU), VU.set(qU, UU), qU
-     }
- 
-     function MU(UU) {
- ... (50 more removed lines; see GitHub link above)
+       nc: () => VU,
+       ob: () => JU,
```

#### 51. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L28626-L28756` → after: `L430-L505`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R430) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L430-L505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/117.js#L430-L505) · [Before (L28626-L28756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/117.js#L28626-L28756)

```diff
-       w: () => TU,
-       x: () => nU,
-       z: () => hU
-     });
-     const qU = [128, 64, 128],
-       RU = [qU[0] / 2, qU[1] / 2, qU[2] / 2],
-       DU = 16,
-       VU = 128,
-       kU = 64,
-       MU = 5,
-       ZU = 16 + 32 * MU;
- 
-     function nU(UU) {
-       return [Math.floor(UU[0]) - RU[0], Math.floor(UU[1]) - RU[1], Math.floor(UU[2]) - RU[2]]
-     }
- 
- ... (115 more removed lines; see GitHub link above)
+       sb: () => jU,
+       u: () => hU,
+       ub: () => SU,
+       vb: () => QU,
+       y: () => mU,
+       yb: () => TU
+     });
+     const tU = 32,
+       aU = 33.333333333333336,
+       gU = {
+         AbiVersion: 0,
+         Status: 1,
+         LastError: 2,
+         ErrorCount: 3,
+         FrameIndex: 4,
+         TicksRun: 5,
+ ... (60 more added lines; see GitHub link above)
```

#### 52. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L28758-L28801` → after: `L507`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R507) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/117.js#L507) · [Before (L28758-L28801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/117.js#L28758-L28801)

```diff
-       RU = "fn bloxdFragmentBlockPosition(position: vec3f, normal: vec3f) -> vec3i {\n\treturn vec3i();\n}\nfn bloxdShadow() -> f32 {\n\treturn f32();\n}\nfn bloxdAirShadow(t: f32) -> f32 {\n\treturn f32();\n}\nfn bloxdAirShadowSteps(offset: f32, count: u32) -> f32 {\n\treturn f3 … [truncated]
-       DU = "@group(0) @binding(0) var bloxdSkyCellsValues: texture_2d<f32>;\n@group(0) @binding(1) var bloxdSkyCellsReachOut: texture_storage_2d<rgba16float, write>;\nvar<workgroup> bloxdSkyCellsValued: array<atomic<u32>, 124>;\nvar<workgroup> bloxdSkyCellsAlong: array<u32, 1984> … [truncated]
-   },
-   42621: (UU, oU, yU) => {
-     yU.d(oU, {
-       d: () => VU,
-       g: () => TU
-     });
-     var qU = yU(11120),
-       RU = yU(11148),
-       DU = yU(11155);
-     const VU = [0, 0, 0, 1, 1, 1],
-       kU = (0, RU.e)([
-         [2, 0, 2, 6, 6, 6]
-       ]),
-       MU = (0, RU.e)([
- ... (28 more removed lines; see GitHub link above)
+       WU = 14,
```

#### 53. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L28803-L38426` → after: `L509-L968`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R509) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L509-L968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/117.js#L509-L968) · [Before (L28803-L38426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/117.js#L28803-L38426)

```diff
-         starter_path: {
-           title: "Starter Path",
-           steps: [{
-             key: "sell",
-             goal: "sell",
-             text: "Sell your dirt at Instant Sell",
-             icon: "Dirt"
-           }, {
-             key: "portal",
-             goal: "portal",
-             text: "Jump into the portal to go out into the world",
-             icon: "Compass"
-           }, {
-             key: "logs",
-             goal: "logs",
-             amount: 4,
- ... (9608 more removed lines; see GitHub link above)
+         ChunksReceived: 0,
+         ChunksStored: 1,
+         JobsSent: 2,
+         JobsDone: 3,
+         JobsInFlight: 4,
+         WorkersLive: 5,
+         WorkersRetired: 6,
+         ViewQueuedPrograms: 7,
+         FirstViewLinkMs: 8,
+         FirstViewTerrainMs: 9,
+         FirstViewHeldMs: 10,
+         FirstViewOtherMs: 11,
+         FirstViewGaps: 12,
+         FirstViewGapMs: 13
+       },
+       xU = {
+ ... (444 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/118.js` (rnibpp.06cc369f → gn1nl.b9ab5dee)

- **File**: `bundles/bloxd.io/chunks/js/118.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29)

#### 1. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/118.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/118.js#L4)

```diff
-   6353: (UU, oU, yU) => {
+   54267: (UU, uU, FU) => {
```

#### 2. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L6-L10` → after: `L6-L132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L6-L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/118.js#L6-L132) · [Before (L6-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/118.js#L6-L10)

```diff
-       Howl: () => RU.Howl,
-       Howler: () => RU.Howler,
-       musicOutput: () => FU,
-       readyAudioContext: () => eU,
-       whenAudioOutput: () => mU
+       DOCS_AGENT_PART_CHARS: () => ku.d,
+       DOCS_LLMS_FULL_TXT_PATH: () => ku.h,
+       DOCS_LLMS_TXT_PATH: () => ku.i,
+       DOCS_LLMS_TXT_URL: () => ku.k,
+       ROOT_LLMS_TXT_PATH: () => ku.m,
+       allGamemodeSettings: () => tU.c,
+       arcadeModeStaticConfig: () => LU.d,
+       arenaStaticConfig: () => pu,
+       backroomsStaticConfig: () => gu.b,
+       battleBoxStaticConfig: () => Au,
+       bedwarsStaticConfig: () => zU.c,
+       bloxdAggregatorConfig: () => nU.e,
+       bloxdPreprodAggregatorConfig: () => NU.e,
+       bloxdStagingAggregatorConfig: () => dU.c,
+       bridgeBattleStaticConfig: () => MU.d,
+       captureTheFlagStaticConfig: () => Lu,
+ ... (111 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L12-L17` → after: `L134-L513`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L134-L513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/118.js#L134-L513) · [Before (L12-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/118.js#L12-L17)

```diff
-     var qU, RU = yU(6356),
-       DU = yU(5298),
-       VU = yU(6045);
-     const kU = RU.Howler;
- 
-     function MU() {
+     var tU = FU(990),
+       aU = FU(39800),
+       gU = FU(1295),
+       pU = FU(1321),
+       nU = FU(1286),
+       NU = FU(1275),
+       dU = FU(1284),
+       AU = FU(1273),
+       oU = FU(1265),
+       WU = FU(998),
+       KU = FU(1033),
+       xU = FU(1002),
+       LU = FU(1011),
+       eU = FU(1018),
+       bU = FU(1026),
+       qU = FU(1039),
+ ... (364 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L19-L140` → after: `L515-L516`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R515) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L515-L516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/118.js#L515-L516) · [Before (L19-L140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/118.js#L19-L140)

```diff
-       if (kU.ctx || !kU.usingWebAudio || "undefined" === typeof AudioContext || !(0, VU.l)()) return;
-       const yU = navigator.audioSession;
-       let qU;
-       "auto" === (null === yU || void 0 === yU ? void 0 : yU.type) && (yU.type = "ambient");
-       try {
-         qU = new AudioContext({
-           sampleRate: 44100
-         })
-       } catch {
-         return
-       }
-       const RU = qU.createGain();
-       RU.gain.setValueAtTime(kU._muted ? 0 : null !== (UU = kU._volume) && void 0 !== UU ? UU : 1, qU.currentTime), RU.connect(qU.destination), kU.ctx = qU, kU.masterGain = RU, null === (oU = kU._setup) || void 0 === oU || oU.call(kU)
-     }
-     kU._mobileUnloaded = !0;
-     const ZU = kU.volume.bind(RU.Howler);
- ... (106 more removed lines; see GitHub link above)
+       return null !== (uU = null === (FU = (0, tU.k)(UU)) || void 0 === FU ? void 0 : FU.defaultListedVariation) && void 0 !== uU ? uU : UU
+     }
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/119.js` (rnibpp.06cc369f → gn1nl.b9ab5dee)

- **File**: `bundles/bloxd.io/chunks/js/119.js` (26 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050)

#### 1. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L2` → after: `L3`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R3) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L3)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/119.js#L3) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/119.js#L2)

```diff
- export const ids = [118, 119];
+ export const ids = [11, 15, 16, 18, 19, 21, 23, 25, 26, 29, 32, 119];
```

#### 2. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L4` → after: `L5-L996`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L5-L996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/119.js#L5-L996) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/119.js#L4)

```diff
-   39257: (UU, oU, yU) => {
+   42642: (UU, uU, FU) => {
+     var tU = {
+       "./bedwars/bedwarsClient": 42646,
+       "./bridgeBattle/bridgeBattleClient": 42738,
+       "./buildAFactory2/buildAFactory2Client": 41797,
+       "./carDash/carDashClient": 42746,
+       "./classic/classicClient": 42752,
+       "./classic/smp2/smp2Client": 42755,
+       "./clutch/clutchClient": 42774,
+       "./containmentBreach/containmentBreachClient": 42783,
+       "./cooking/cookingClient": 42908,
+       "./defusal/defusalClient": 42916,
+       "./frontline/frontlineClient": 42923,
+       "./goalRush/goalRushClient": 42951,
+       "./greenville/greenvilleClient": 42956,
+       "./hideseek/hideseekClient": 42987,
+ ... (976 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L6-L7` → after: `L998-L28746`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R998) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L998-L28746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/119.js#L998-L28746) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/119.js#L6-L7)

```diff
-       countDecodesAs: () => TU,
-       decodedAudio: () => hU
+       BloxdWasmFetchError: () => Gp.c,
+       BloxdWasmHttpError: () => Gp.e,
+       BloxdWasmIntegrityError: () => Gp.i,
+       BloxdWasmTimeoutError: () => Gp.l,
+       MAX_RETRY_AFTER_MS: () => Gp.p,
+       PROMISE_HOOK_CODES: () => Pp.e,
+       RETRY_DELAYS_MS: () => Gp.s,
+       STALL_TIMEOUT_MS: () => Gp.w,
+       WASM_HOOKS_ENFORCED: () => zp.e,
+       WasmBufferView: () => cp.b,
+       bloxdTextureWasmUrl: () => yp.b,
+       bloxdWasmCore: () => sp.c,
+       compileBloxdTextureWasm: () => yp.f,
+       compileBloxdWasmAhead: () => ip.d,
+       compileBloxdWasmBrowser: () => ip.g,
+       describeBloxdWasmFailure: () => Cp.j,
+ ... (27733 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L9-L19` → after: `L28748-L28765`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R28748) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L28748-L28765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/119.js#L28748-L28765) · [Before (L9-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/119.js#L9-L19)

```diff
-     var qU = yU(4671),
-       RU = yU(6353);
-     const DU = RU.Howler,
-       VU = new Map;
-     let kU = 0;
-     const MU = {
-         song: 0,
-         sound: 0
-       },
-       ZU = new WeakMap,
-       nU = new WeakSet;
+     var tU = FU(43173);
+     const aU = 6144,
+       gU = 64;
+     let pU = !0;
+     const nU = new WeakMap;
+     let NU = !0;
+ 
+     function dU() {
+       return NU
+     }
+ 
+     function AU(UU) {
+       NU = UU
+     }
+ 
+     function oU(UU) {
+ ... (2 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L22` → after: `L28768-L28774`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R28768) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L28768-L28774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/119.js#L28768-L28774) · [Before (L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/119.js#L22)

```diff
-       return ZU.set(UU, oU), UU
+       uU ? nU.set(UU, uU) : nU.delete(UU)
+     }
+     const KU = new WeakMap;
+     let xU = 0;
+ 
+     function LU(UU) {
+       return KU.get(UU)
```

#### 6. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L26-L29` → after: `L28778-L28862`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R28778) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L28778-L28862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/119.js#L28778-L28862) · [Before (L26-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/119.js#L26-L29)

```diff
-       return {
-         bytes: kU,
-         songsDecoded: MU.song,
-         soundsDecoded: MU.sound
+       return xU
+     }
+ 
+     function bU(UU, uU) {
+       void 0 === uU ? KU.delete(UU) : KU.set(UU, uU), xU++
+     }
+     class qU {
+       constructor() {
+         let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : aU;
+         this.slots = UU, this.visible = void 0, this.recorded = void 0, this.keys = void 0, this.used = 0, this.qFU = new Set, this.coords = void 0, this.ld = void 0, this.free = [], this.pending = [], this.top = 1, this.recordedCount = 0, this.visibleCount = 0, this.updates = 0, … [truncated]
+         const uU = Math.min(UU, 64);
+         this.visible = new Uint8Array(uU).fill(1), this.recorded = new Uint8Array(uU).fill(1), this.keys = new Float64Array(uU).fill(-1), this.coords = new Int32Array(3 * uU), this.ld = new Uint8Array(uU)
+       }
+       ZJ(UU) {
+         const uU = UU._objectCullSlot;
+         if (void 0 !== uU) return uU;
+ ... (69 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L34-L52` → after: `L28867-L28942`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R28867) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L28867-L28942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/119.js#L28867-L28942) · [Before (L34-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/119.js#L34-L52)

```diff
-       if (nU.has(UU)) return;
-       nU.add(UU);
-       const oU = 1 === UU.decodeAudioData.length,
-         yU = UU.decodeAudioData.bind(UU);
-       UU.decodeAudioData = (UU, qU, RU) => {
-         const nU = UU => {
-           const oU = DU._howls.filter((UU => "loaded" !== UU._state));
-           try {
-             null === qU || void 0 === qU || qU(UU)
-           } finally {
-             const yU = oU.find((UU => "loaded" === UU._state));
-             void 0 !== yU && "string" === typeof yU._src && function(UU, oU, yU) {
-               var qU;
-               kU += yU - (null !== (qU = VU.get(oU)) && void 0 !== qU ? qU : 0), VU.set(oU, yU);
-               const RU = ZU.get(UU);
-               void 0 !== RU && MU[RU]++
- ... (3 more removed lines; see GitHub link above)
+       var uU;
+       return null === (uU = UU.DL) || void 0 === uU ? void 0 : uU.FFU
+     }
+ 
+     function vU(UU, uU, FU, tU, aU, gU) {
+       let pU = 0,
+         nU = !1,
+         NU = 0,
+         dU = 0,
+         AU = 0;
+       for (let oU = 0; oU < FU; oU++) {
+         const FU = uU[oU];
+         1 === tU[UU[oU]] && (nU && AU - dU <= aU || (nU && (gU[2 * pU] = NU, gU[2 * pU + 1] = dU - NU, pU++), nU = !0, NU = AU), dU = FU), AU = FU
+       }
+       if (nU) {
+         if (0 === pU && 0 === NU && dU === AU) return -1;
+ ... (60 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L54-L58` → after: `L28944-L28952`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R28944) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L28944-L28952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/119.js#L28944-L28952) · [Before (L54-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/119.js#L54-L58)

```diff
-         if (!oU) return yU(UU, nU, RU);
-         const TU = yU(UU).then(nU);
-         return TU.catch((UU => {
-           null === RU || void 0 === RU || RU(UU)
-         })), TU
+       for (let aU = 0; aU + 2 < uU.length; aU += 3) {
+         const UU = uU[aU],
+           gU = uU[aU + 1],
+           pU = uU[aU + 2];
+         FU.x = Math.min(FU.x, UU), FU.y = Math.min(FU.y, gU), FU.z = Math.min(FU.z, pU), tU.x = Math.max(tU.x, UU), tU.y = Math.max(tU.y, gU), tU.z = Math.max(tU.z, pU)
+       }
+       return {
+         min: FU,
+         max: tU
```

#### 9. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L77-L83` → after: `L28956-L28961`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R28956) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L28956-L28961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/119.js#L28956-L28961) · [Before (L77-L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/119.js#L77-L83)

```diff
-   6353: (UU, oU, yU) => {
-     yU.r(oU), yU.d(oU, {
-       Howl: () => RU.Howl,
-       Howler: () => RU.Howler,
-       musicOutput: () => FU,
-       readyAudioContext: () => eU,
-       whenAudioOutput: () => mU
+   42094: (UU, uU, FU) => {
+     FU.d(uU, {
+       c: () => gU,
+       d: () => aU,
+       f: () => NU,
+       h: () => oU
```

#### 10. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L85-L88` → after: `L28963-L28973`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R28963) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L28963-L28973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/119.js#L28963-L28973) · [Before (L85-L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/119.js#L85-L88)

```diff
-     var qU, RU = yU(6356),
-       DU = yU(5298),
-       VU = yU(6045);
-     const kU = RU.Howler;
+     var tU = FU(40504);
+     const aU = 0,
+       gU = 3,
+       pU = 4,
+       nU = new Map([
+         [aU, tU.c.ALPHA_ONEONE],
+         [1, tU.c.ALPHA_COMBINE],
+         [2, tU.c.ALPHA_ADD],
+         [gU, tU.c.ALPHA_MULTIPLY],
+         [-1, tU.c.ALPHA_SUBTRACT]
+       ]);
```

#### 11. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L90-L101` → after: `L28975-L29048`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R28975) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L28975-L29048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/119.js#L28975-L29048) · [Before (L90-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/119.js#L90-L101)

```diff
-     function MU() {
-       var UU, oU;
-       if (kU.ctx || !kU.usingWebAudio || "undefined" === typeof AudioContext || !(0, VU.l)()) return;
-       const yU = navigator.audioSession;
-       let qU;
-       "auto" === (null === yU || void 0 === yU ? void 0 : yU.type) && (yU.type = "ambient");
-       try {
-         qU = new AudioContext({
-           sampleRate: 44100
-         })
-       } catch {
-         return
+     function NU(UU) {
+       var uU;
+       return null !== (uU = nU.get(UU)) && void 0 !== uU ? uU : UU
+     }
+     const dU = [gU, 2],
+       AU = new Map;
+ 
+     function oU(UU) {
+       if (UU === pU) return dU;
+       let uU = AU.get(UU);
+       return uU || (uU = [UU], AU.set(UU, uU)), uU
+     }
+   },
+   42126: (UU, uU, FU) => {
+     FU.d(uU, {
+       d: () => dU,
+ ... (58 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L106-L119` → after: `L29051-L29072`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R29051) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L29051-L29072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/119.js#L29051-L29072) · [Before (L106-L119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/119.js#L106-L119)

```diff
-     kU._mobileUnloaded = !0;
-     const ZU = kU.volume.bind(RU.Howler);
-     kU.volume = function() {
-       return MU(), ZU(...arguments)
-     };
-     const nU = kU.mute.bind(RU.Howler);
-     kU.mute = UU => (MU(), nU(UU));
-     const TU = RU.Howl.prototype,
-       hU = TU.init;
-     TU.init = function(UU) {
-       return MU(), hU.call(this, UU)
-     };
-     let PU = [];
-     const pU = kU._setup;
+   },
+   42134: (UU, uU, FU) => {
+     FU.d(uU, {
+       D: () => WU,
+       E: () => LU,
+       c: () => NU,
+       e: () => pU,
+       g: () => gU,
+       i: () => nU,
+       k: () => dU,
+       n: () => tU,
+       r: () => xU,
+       v: () => oU,
+       z: () => AU
+     });
+     const tU = [128, 64, 128],
+ ... (6 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L122` → after: `L29075`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R29075) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L29075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/119.js#L29075) · [Before (L122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/119.js#L122)

```diff
-       kU.ctx && kU.masterGain ? UU() : PU.push(UU)
+       return [Math.floor(UU[0]) - aU[0], Math.floor(UU[1]) - aU[1], Math.floor(UU[2]) - aU[2]]
```

#### 14. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L125-L128` → after: `L29078-L29095`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R29078) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L29078-L29095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/119.js#L29078-L29095) · [Before (L125-L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/119.js#L125-L128)

```diff
-     function CU() {
-       for (; kU._html5AudioPool.length < kU.html5PoolSize;) {
-         const UU = new Audio;
-         UU._unlocked = !0, kU._releaseHtml5Audio(UU)
+     function oU(UU, uU) {
+       const FU = tU,
+         aU = {
+           lo: [0, 0, 0],
+           size: [FU[0], FU[1], FU[2]]
+         };
+       if (!UU) return [aU];
+       const gU = [];
+       for (let tU = 0; tU < 3; tU++) {
+         const pU = uU[tU] - UU[tU];
+         if (Math.abs(pU) >= FU[tU]) return [aU];
+         if (0 === pU) continue;
+         const nU = [0, 0, 0],
+           NU = [FU[0], FU[1], FU[2]];
+         nU[tU] = pU > 0 ? FU[tU] - pU : 0, NU[tU] = Math.abs(pU), gU.push({
+           lo: nU,
+ ... (2 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L130-L136` → after: `L29097`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R29097) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L29097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/119.js#L29097) · [Before (L130-L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/119.js#L130-L136)

```diff
-       for (const oU of kU._howls)
-         if (!oU._webAudio)
-           for (const yU of oU._getSoundIds()) {
-             var UU;
-             const qU = null === (UU = oU._soundById(yU)) || void 0 === UU ? void 0 : UU._node;
-             qU && !qU._unlocked && (qU._unlocked = !0, qU.load())
-           }
+       return gU
```

#### 16. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L138-L146` → after: `L29099-L29156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R29099) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L29099-L29156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/119.js#L29099-L29156) · [Before (L138-L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/119.js#L138-L146)

```diff
-     kU._setup = function() {
-       if (null === pU || void 0 === pU || pU.call(this), kU.ctx && kU.masterGain && PU.length > 0) {
-         const oU = PU;
-         PU = [];
-         for (const yU of oU) try {
-           yU()
-         } catch (UU) {
-           console.error("Audio output waiter failed", UU)
-         }
+ 
+     function WU(UU, uU) {
+       const FU = tU,
+         aU = FU[0] / gU,
+         pU = uU * aU - UU[0] & FU[0] - 1,
+         nU = Math.min(aU, FU[0] - pU),
+         NU = [{
+           lo: [pU, 0, 0],
+           size: [nU, FU[1], FU[2]]
+         }];
+       return nU < aU && NU.push({
+         lo: [0, 0, 0],
+         size: [aU - nU, FU[1], FU[2]]
+       }), NU
+     }
+     const KU = [-.5590169943749475, .8090169943749475, -.18163563200134025];
+ ... (42 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L148-L164` → after: `L29158-L29177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R29158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L29158-L29177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/119.js#L29158-L29177) · [Before (L148-L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/119.js#L148-L164)

```diff
-     }, (0, VU.l)() && (kU._unlockAudio = () => {
-       const UU = kU.ctx;
-       if (kU._audioUnlocked || !UU) return;
-       kU.autoUnlock = !1;
-       const oU = UU.createBuffer(1, 1, 22050);
-       kU._scratchBuffer = oU;
-       const yU = new AbortController;
-       let qU = "afterPaint";
-       const RU = () => {
-           var qU;
-           if (kU._audioUnlocked) return;
-           null === (qU = kU._autoResume) || void 0 === qU || qU.call(kU);
-           const RU = UU.createBufferSource();
-           RU.buffer = oU, RU.connect(UU.destination), RU.start(0), UU.resume().catch((() => {})), RU.onended = () => {
-             RU.disconnect(0), kU._audioUnlocked = !0, yU.abort();
-             for (const UU of kU._howls) UU._emit("unlock")
- ... (1 more removed lines; see GitHub link above)
+       return !0
+     }
+     FU.d(uU, {
+       d: () => gU,
+       f: () => tU
+     })
+   },
+   42129: (UU, uU, FU) => {
+     FU.d(uU, {
+       d: () => aU,
+       e: () => gU,
+       f: () => tU
+     });
+     const tU = {
+         texture: 20,
+         declaration: "@group(3) @binding(20) var bloxdSkyCellTexture: texture_2d<f32>;",
+ ... (4 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L166-L167` → after: `L29179-L29180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R29179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L29179-L29180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/119.js#L29179-L29180) · [Before (L166-L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/119.js#L166-L167)

```diff
-         MU = () => {
-           CU(), RU()
+         entries: {
+           bake: "bloxdSkyCellsBake"
```

#### 19. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L169-L184` → after: `L29182-L29200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R29182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L29182-L29200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/119.js#L29182-L29200) · [Before (L169-L184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/119.js#L169-L184)

```diff
-         ZU = oU => {
-           if (CU(), "inTap" === qU) {
-             if ("running" === UU.state) return;
-             console.warn("A click's resume after its frame left Howler's context suspended, so this click resumes it"), RU()
-           } else "afterPaint" === qU && (qU = "queued", (0, DU.c)(oU.timeStamp, (() => {
-             qU = "inTap", RU()
-           })))
-         };
-       for (const DU of ["touchstart", "touchend"]) document.addEventListener(DU, MU, {
-         capture: !0,
-         signal: yU.signal
-       });
-       for (const DU of VU.e) document.addEventListener(DU, ZU, {
-         capture: !0,
-         signal: yU.signal
-       })
+         reach: {
+           texture: 21,
+           declaration: "@group(3) @binding(21) var bloxdSkyCellReachTexture: texture_2d<f32>;",
+           format: "rgba16float",
+           workgroups: 16,
+           entry: "bloxdSkyCellsReach",
+           bindings: {
+             values: 0,
+             out: 1
+           }
+         }
+       },
+       aU = "fn bloxdFragmentBlockPosition(position: vec3f, normal: vec3f) -> vec3i {\n\treturn vec3i();\n}\nfn bloxdShadow() -> f32 {\n\treturn f32();\n}\nfn bloxdAirShadow(t: f32) -> f32 {\n\treturn f32();\n}\nfn bloxdAirShadowSteps(offset: f32, count: u32) -> f32 {\n\treturn f3 … [truncated]
+       gU = "@group(0) @binding(0) var bloxdSkyCellsValues: texture_2d<f32>;\n@group(0) @binding(1) var bloxdSkyCellsReachOut: texture_storage_2d<rgba16float, write>;\nvar<workgroup> bloxdSkyCellsValued: array<atomic<u32>, 124>;\nvar<workgroup> bloxdSkyCellsAlong: array<u32, 1984> … [truncated]
+   },
+   43027: (UU, uU, FU) => {
+ ... (3 more added lines; see GitHub link above)
```

#### 20. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L186-L187` → after: `L29202-L29217`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R29202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L29202-L29217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/119.js#L29202-L29217) · [Before (L186-L187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/119.js#L186-L187)

```diff
-     let wU = 0;
-     const KU = null === (qU = kU._autoSuspend) || void 0 === qU ? void 0 : qU.bind(RU.Howler);
+     var tU = FU(11314),
+       aU = FU(11340),
+       gU = FU(11361);
+     const pU = [0, 0, 0, 1, 1, 1],
+       nU = (0, aU.d)([
+         [2, 0, 2, 6, 6, 6]
+       ]),
+       NU = (0, aU.d)([
+         [3, 0, 3, 5, 5, 5]
+       ]),
+       dU = (0, aU.d)([
+         [3, 3, 3, 5, 8, 5]
+       ]),
+       AU = [0, 1, 2, 3].map((UU => (0, aU.d)((0, aU.m)([
+         [3, 2, 0, 5, 7, 3]
+       ], UU))));
```

#### 21. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L189-L190` → after: `L29219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R29219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L29219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/119.js#L29219) · [Before (L189-L190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/119.js#L189-L190)

```diff
-     function FU() {
-       eU();
+     function oU(UU) {
```

#### 22. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L192-L200` → after: `L29221-L29269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R29221) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L29221-L29269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/119.js#L29221-L29269) · [Before (L192-L200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/119.js#L192-L200)

```diff
-         ctx: UU,
-         masterGain: oU
-       } = kU;
-       return UU && oU ? {
-         ctx: UU,
-         destination: oU,
-         holdAwake: UU => {
-           var oU, yU;
-           (wU += UU ? 1 : -1, UU) ? null === (oU = kU._autoResume) || void 0 === oU || oU.call(kU): null === (yU = kU._autoSuspend) || void 0 === yU || yU.call(kU)
+         ke: uU,
+         model: FU,
+         blockModel: aU,
+         meta: oU
+       } = tU.j[UU];
+       return void 0 !== uU ? uU : "CentreCross" === FU ? nU : null !== aU && void 0 !== aU && aU.startsWith("torch") ? oU.halfblockPlacement === gU.d.side ? AU[oU.rot - 1] : oU.halfblockPlacement === gU.d.top ? dU : NU : pU
+     }
+   },
+   42766: (UU, uU, FU) => {
+     FU.d(uU, {
+       c: () => gU,
+       f: () => tU,
+       j: () => nU,
+       n: () => pU
+     });
+     const tU = ["starter_path", "portal_first"],
+ ... (33 more added lines; see GitHub link above)
```

#### 23. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L202-L204` → after: `L29271-L29284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R29271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L29271-L29284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/119.js#L29271-L29284) · [Before (L202-L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/119.js#L202-L204)

```diff
-         wake: () => {
-           var oU;
-           "running" !== UU.state && (null === (oU = kU._autoResume) || void 0 === oU || oU.call(kU), UU.resume().catch((() => {})))
+         portal_first: {
+           title: "First steps",
+           steps: [{
+             key: "portal",
+             goal: "portal",
+             text: "Jump into the portal to go out into the world",
+             icon: "Compass"
+           }, {
+             key: "logs",
+             goal: "logs",
+             amount: 3,
+             text: "Chop 3 logs",
+             icon: "Maple Log"
+           }]
```

#### 24. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L206` → after: `L29286-L29289`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R29286) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L29286-L29289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/119.js#L29286-L29289) · [Before (L206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/119.js#L206)

```diff
-       } : null
+       };
+ 
+     function pU(UU) {
+       return "logs" === UU.goal ? UU.amount : 1
```

#### 25. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L209` → after: `L29320-L38759`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R29320) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L29320-L38759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/119.js#L29320-L38759) · [Before (L209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/119.js#L209)

```diff
-     function eU() {
+     function aU(UU) {
+       return tU && gU(UU), UU
+     }
+ 
+     function gU(UU) {
+       if ("object" === typeof UU && null !== UU && !Object.isFrozen(UU)) {
+         Object.freeze(UU);
+         for (const uU of Object.keys(UU)) gU(UU[uU])
+       }
+     }
+   },
+   42609: (UU, uU, FU) => {
+     FU.d(uU, {
+       c: () => gU,
+       e: () => pU
+     });
+ ... (9424 more added lines; see GitHub link above)
```

#### 26. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L211` → after: `L38761-L38844`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R38761) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L38761-L38844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/119.js#L38761-L38844) · [Before (L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/119.js#L211)

```diff
-       (kU.volume(), kU.ctx && kU.autoUnlock) && (null === (UU = kU._unlockAudio) || void 0 === UU || UU.call(kU))
+       return null !== (uU = tU.get(UU)) && void 0 !== uU ? uU : UU
+     }
+   },
+   42102: (UU, uU, FU) => {
+     FU.d(uU, {
+       e: () => gU
+     });
+     var tU = FU(2863);
+     const aU = ["none", "idle", "now"];
+ 
+     function gU() {
+       const UU = () => (0, tU.C)();
+       return {
+         memoryBytes: () => (0, tU.v)().buffer.byteLength,
+         reserveUpFront: uU => UU().wo(uU),
+         reserveAhead: uU => UU().Ho(uU),
+ ... (68 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/120.js` (rnibpp.06cc369f → gn1nl.b9ab5dee)

- **File**: `bundles/bloxd.io/chunks/js/120.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72)

#### 1. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/120.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/120.js#L2)

```diff
- export const ids = [118, 119, 120];
+ export const ids = [120];
```

#### 2. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L4-L90` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/120.js#L4) · [Before (L4-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/120.js#L4-L90)

```diff
-   39257: (UU, oU, yU) => {
-     yU.r(oU), yU.d(oU, {
-       countDecodesAs: () => TU,
-       decodedAudio: () => hU
-     });
-     var qU = yU(4671),
-       RU = yU(6353);
-     const DU = RU.Howler,
-       VU = new Map;
-     let kU = 0;
-     const MU = {
-         song: 0,
-         sound: 0
-       },
-       ZU = new WeakMap,
-       nU = new WeakSet;
- ... (71 more removed lines; see GitHub link above)
+   6491: (UU, uU, FU) => {
```

#### 3. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L98-L100` → after: `L12-L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L12-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/120.js#L12-L14) · [Before (L98-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/120.js#L98-L100)

```diff
-     var qU, RU = yU(6356),
-       DU = yU(5298),
-       VU = yU(6045);
+     var tU, aU = FU(6493),
+       gU = FU(5441),
+       pU = FU(6183);
```

#### 4. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L105` → after: `L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/120.js#L19) · [Before (L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/120.js#L105)

```diff
-       if (kU.ctx || !kU.usingWebAudio || "undefined" === typeof AudioContext || !(0, VU.l)()) return;
+       if (nU.ctx || !nU.usingWebAudio || "undefined" === typeof AudioContext || !(0, pU.f)()) return;
```

#### 5. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L161` → after: `L75`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R75) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/120.js#L75) · [Before (L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/120.js#L161)

```diff
-     }, (0, VU.l)() && (kU._unlockAudio = () => {
+     }, (0, pU.f)() && (nU._unlockAudio = () => {
```

#### 6. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L194` → after: `L108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/120.js#L108) · [Before (L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/120.js#L194)

```diff
-       for (const DU of VU.e) document.addEventListener(DU, ZU, {
+       for (const gU of pU.b) document.addEventListener(gU, dU, {
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/121.js` (rnibpp.06cc369f → gn1nl.b9ab5dee)

- **File**: `bundles/bloxd.io/chunks/js/121.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a)

#### 1. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L3` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/121.js#L2) · [Before (L3)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/121.js#L3)

```diff
- export const ids = [121];
+ export const ids = [120, 121];
```

#### 2. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L5-L68` → after: `L4-L40`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L4-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/121.js#L4-L40) · [Before (L5-L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/121.js#L5-L68)

```diff
-   6356: (UU, oU, yU) => {
-     var qU;
-     ! function() {
-       var RU = function() {
-         this.init()
-       };
-       RU.prototype = {
-         init: function() {
-           var UU = this || DU;
-           return UU._counter = 1e3, UU._html5AudioPool = [], UU.html5PoolSize = 10, UU._codecs = {}, UU._howls = [], UU._muted = !1, UU._volume = 1, UU._canPlayEvent = "canplaythrough", UU._navigator = "undefined" !== typeof window && window.navigator ? window.navigator : null, U … [truncated]
-         },
-         volume: function(UU) {
-           var oU = this || DU;
-           if (UU = parseFloat(UU), oU.ctx || PU(), "undefined" !== typeof UU && UU >= 0 && UU <= 1) {
-             if (oU._volume = UU, oU._muted) return oU;
-             oU.usingWebAudio && oU.masterGain.gain.setValueAtTime(UU, DU.ctx.currentTime);
- ... (48 more removed lines; see GitHub link above)
+   39659: (UU, uU, FU) => {
+     FU.r(uU), FU.d(uU, {
+       countDecodesAs: () => oU,
+       decodedAudio: () => WU
+     });
+     var tU = FU(4820),
+       aU = FU(6491);
+     const gU = aU.Howler,
+       pU = new Map;
+     let nU = 0;
+     const NU = {
+         song: 0,
+         sound: 0
+       },
+       dU = new WeakMap,
+       AU = new WeakSet;
+ ... (21 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L70-L125` → after: `L42-L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR42) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L42-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/121.js#L42-L50) · [Before (L70-L125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/121.js#L70-L125)

```diff
-             oU = "undefined" !== typeof Audio ? new Audio : null
-           } catch (nU) {
-             return UU
-           }
-           if (!oU || "function" !== typeof oU.canPlayType) return UU;
-           var yU = oU.canPlayType("audio/mpeg;").replace(/^no$/, ""),
-             qU = UU._navigator ? UU._navigator.userAgent : "",
-             RU = qU.match(/OPR\/([0-6].)/g),
-             VU = RU && parseInt(RU[0].split("/")[1], 10) < 33,
-             kU = -1 !== qU.indexOf("Safari") && -1 === qU.indexOf("Chrome"),
-             MU = qU.match(/Version\/(.*?) /),
-             ZU = kU && MU && parseInt(MU[1], 10) < 15;
-           return UU._codecs = {
-             mp3: !(VU || !yU && !oU.canPlayType("audio/mp3;").replace(/^no$/, "")),
-             mpeg: !!yU,
-             opus: !!oU.canPlayType('audio/ogg; codecs="opus"').replace(/^no$/, ""),
- ... (40 more removed lines; see GitHub link above)
+             null === tU || void 0 === tU || tU(UU)
+           } finally {
+             const FU = uU.find((UU => "loaded" === UU._state));
+             void 0 !== FU && "string" === typeof FU._src && function(UU, uU, FU) {
+               var tU;
+               nU += FU - (null !== (tU = pU.get(uU)) && void 0 !== tU ? tU : 0), pU.set(uU, FU);
+               const aU = dU.get(UU);
+               void 0 !== aU && NU[aU]++
+             }(FU, FU._src, UU.length * UU.numberOfChannels * Float32Array.BYTES_PER_ELEMENT)
```

#### 4. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L378-L669` → after: `L53-L145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR53) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L53-L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/121.js#L53-L145) · [Before (L378-L669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/121.js#L378-L669)

```diff
-         },
-         fade: function(UU, oU, yU, qU) {
-           var RU = this;
-           if ("loaded" !== RU._state || RU._playLock) return RU._queue.push({
-             event: "fade",
-             action: function() {
-               RU.fade(UU, oU, yU, qU)
-             }
-           }), RU;
-           UU = Math.min(Math.max(0, parseFloat(UU)), 1), oU = Math.min(Math.max(0, parseFloat(oU)), 1), yU = parseFloat(yU), RU.volume(UU, qU);
-           for (var VU = RU._getSoundIds(qU), kU = 0; kU < VU.length; kU++) {
-             var MU = RU._soundById(VU[kU]);
-             if (MU) {
-               if (qU || RU._stopFade(VU[kU]), RU._webAudio && !MU._muted) {
-                 var ZU = DU.ctx.currentTime,
-                   nU = ZU + yU / 1e3;
- ... (276 more removed lines; see GitHub link above)
+         };
+         if (!uU) return FU(UU, AU, aU);
+         const oU = FU(UU).then(AU);
+         return oU.catch((UU => {
+           null === aU || void 0 === aU || aU(UU)
+         })), oU
+       }
+     }(0, tU.e)(WU);
+     const xU = aU.Howl.prototype,
+       LU = xU.init;
+     xU.init = function(UU) {
+       return aU.Howler.volume(), gU.ctx && KU(gU.ctx), LU.call(this, UU)
+     };
+     const eU = xU.unload;
+     xU.unload = function() {
+       const UU = this._src,
+ ... (77 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L671-L728` → after: `L147-L175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L147-L175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/121.js#L147-L175) · [Before (L671-L728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/121.js#L671-L728)

```diff
-       };
-       var MU = {},
-         ZU = function(UU) {
-           var oU = UU._src;
-           if (MU[oU]) return UU._duration = MU[oU].duration, void hU(UU);
-           if (/^data:[^;]+;base64,/.test(oU)) {
-             for (var yU = atob(oU.split(",")[1]), qU = new Uint8Array(yU.length), RU = 0; RU < yU.length; ++RU) qU[RU] = yU.charCodeAt(RU);
-             TU(qU.buffer, UU)
-           } else {
-             var DU = new XMLHttpRequest;
-             DU.open(UU._xhr.method, oU, !0), DU.withCredentials = UU._xhr.withCredentials, DU.responseType = "arraybuffer", UU._xhr.headers && Object.keys(UU._xhr.headers).forEach((function(oU) {
-               DU.setRequestHeader(oU, UU._xhr.headers[oU])
-             })), DU.onload = function() {
-               var oU = (DU.status + "")[0];
-               "0" === oU || "2" === oU || "3" === oU ? TU(DU.response, UU) : UU._emit("loaderror", null, "Failed loading audio file with status: " + DU.status + ".")
-             }, DU.onerror = function() {
- ... (42 more removed lines; see GitHub link above)
+       }
+     }, (0, pU.f)() && (nU._unlockAudio = () => {
+       const UU = nU.ctx;
+       if (nU._audioUnlocked || !UU) return;
+       nU.autoUnlock = !1;
+       const uU = UU.createBuffer(1, 1, 22050);
+       nU._scratchBuffer = uU;
+       const FU = new AbortController;
+       let tU = "afterPaint";
+       const aU = () => {
+           var tU;
+           if (nU._audioUnlocked) return;
+           null === (tU = nU._autoResume) || void 0 === tU || tU.call(nU);
+           const aU = UU.createBufferSource();
+           aU.buffer = uU, aU.connect(UU.destination), aU.start(0), UU.resume().catch((() => {})), aU.onended = () => {
+             aU.disconnect(0), nU._audioUnlocked = !0, FU.abort();
+ ... (13 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L730-L733` → after: `L177-L204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L177-L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/121.js#L177-L204) · [Before (L730-L733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/121.js#L730-L733)

```diff
-       void 0 === (qU = function() {
-         return {
-           Howler: DU,
-           Howl: VU
+       for (const gU of ["touchstart", "touchend"]) document.addEventListener(gU, NU, {
+         capture: !0,
+         signal: FU.signal
+       });
+       for (const gU of pU.b) document.addEventListener(gU, dU, {
+         capture: !0,
+         signal: FU.signal
+       })
+     });
+     let bU = 0;
+     const qU = null === (tU = nU._autoSuspend) || void 0 === tU ? void 0 : tU.bind(aU.Howler);
+ 
+     function CU() {
+       vU();
+       const {
+         ctx: UU,
+ ... (12 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L735-L737` → after: `L206-L209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR206) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L206-L209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/121.js#L206-L209) · [Before (L735-L737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/121.js#L735-L737)

```diff
-       }.apply(oU, [])) || (UU.exports = qU), oU.Howler = DU, oU.Howl = VU, "undefined" !== typeof yU.g ? (yU.g.HowlerGlobal = RU, yU.g.Howler = DU, yU.g.Howl = VU, yU.g.Sound = kU) : "undefined" !== typeof window && (window.HowlerGlobal = RU, window.Howler = DU, window.Howl = VU, … [truncated]
-     }(),
-     function() {
+       } : null
+     }
+ 
+     function vU() {
```

#### 8. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L739-L893` → after: `L211-L213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L211-L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/121.js#L211-L213) · [Before (L739-L893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/121.js#L739-L893)

```diff
-       HowlerGlobal.prototype._pos = [0, 0, 0], HowlerGlobal.prototype._orientation = [0, 0, -1, 0, 1, 0], HowlerGlobal.prototype.stereo = function(UU) {
-         var oU = this;
-         if (!oU.ctx || !oU.ctx.listener) return oU;
-         for (var yU = oU._howls.length - 1; yU >= 0; yU--) oU._howls[yU].stereo(UU);
-         return oU
-       }, HowlerGlobal.prototype.pos = function(UU, oU, yU) {
-         var qU = this;
-         return qU.ctx && qU.ctx.listener ? (oU = "number" !== typeof oU ? qU._pos[1] : oU, yU = "number" !== typeof yU ? qU._pos[2] : yU, "number" !== typeof UU ? qU._pos : (qU._pos = [UU, oU, yU], "undefined" !== typeof qU.ctx.listener.positionX ? (qU.ctx.listener.positionX.setT … [truncated]
-       }, HowlerGlobal.prototype.orientation = function(UU, oU, yU, qU, RU, DU) {
-         var VU = this;
-         if (!VU.ctx || !VU.ctx.listener) return VU;
-         var kU = VU._orientation;
-         return oU = "number" !== typeof oU ? kU[1] : oU, yU = "number" !== typeof yU ? kU[2] : yU, qU = "number" !== typeof qU ? kU[3] : qU, RU = "number" !== typeof RU ? kU[4] : RU, DU = "number" !== typeof DU ? kU[5] : DU, "number" !== typeof UU ? kU : (VU._orientation = [UU, o … [truncated]
-       }, Howl.prototype.init = (UU = Howl.prototype.init, function(oU) {
-         var yU = this;
-         return yU._orientation = oU.orientation || [1, 0, 0], yU._stereo = oU.stereo || null, yU._pos = oU.pos || null, yU._pannerAttr = {
- ... (139 more removed lines; see GitHub link above)
+       (nU.volume(), nU.ctx && nU.autoUnlock) && (null === (UU = nU._unlockAudio) || void 0 === UU || UU.call(nU))
+     }
+     qU && (nU._autoSuspend = () => bU > 0 ? aU.Howler : qU())
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/122.js` (rnibpp.06cc369f → gn1nl.b9ab5dee)

- **File**: `bundles/bloxd.io/chunks/js/122.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260)

#### 1. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/122.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/122.js#L2)

```diff
- export const ids = [122];
+ export const ids = [120, 121, 122];
```

#### 2. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/122.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/122.js#L4)

```diff
-   6365: (UU, oU, yU) => {
+   39659: (UU, uU, FU) => {
```

#### 3. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L6-L39` → after: `L6-L244`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L6-L244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/122.js#L6-L244) · [Before (L6-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/122.js#L6-L39)

```diff
-       default: () => eU
-     });
-     var qU = yU(1877),
-       RU = yU(68),
-       DU = yU(1440),
-       VU = yU(1369),
-       kU = yU(1361),
-       MU = yU(2570),
-       ZU = yU(1870),
-       nU = yU(1812),
-       TU = yU(1356),
-       hU = yU(21),
-       PU = yU(1799),
-       pU = yU(1721),
-       mU = yU(4082),
-       CU = yU(1889),
- ... (18 more removed lines; see GitHub link above)
+       countDecodesAs: () => oU,
+       decodedAudio: () => WU
+     });
+     var tU = FU(4820),
+       aU = FU(6491);
+     const gU = aU.Howler,
+       pU = new Map;
+     let nU = 0;
+     const NU = {
+         song: 0,
+         sound: 0
+       },
+       dU = new WeakMap,
+       AU = new WeakSet;
+ 
+     function oU(UU, uU) {
+ ... (223 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L41-L42` → after: `L246-L404`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R246) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L246-L404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/122.js#L246-L404) · [Before (L41-L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/122.js#L41-L42)

```diff
- 
-     function eU() {
+       nU(0)
+     }
+     FU.d(uU, {
+       c: () => tU
+     })
+   },
+   39676: (UU, uU, FU) => {
+     FU.d(uU, {
+       c: () => tU
+     });
+     const tU = new Set(["gunSemiAutomatic", "gunSubmachineGun", "gunShotgun", "gunRifle", "gunPistol", "gunMisc", "step", "dig", "randomItems", "randomExp", "randomCash", "randomFallsmall", "note", "rpg", "phoneAndMoney"])
+   },
+   39706: (UU, uU, FU) => {
+     FU.d(uU, {
+       e: () => gU,
+       g: () => nU,
+ ... (143 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L44-L111` → after: `L406-L535`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R406) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L406-L535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/122.js#L406-L535) · [Before (L44-L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/122.js#L44-L111)

```diff
-         t: UU
-       } = (0, DU.J)(), oU = (0, ZU.useNavigatePreserveSearch)(), yU = (0, qU.s)(), {
-         isUserContextUpdating: eU
-       } = (0, VU.c)(), lU = (0, MU.b)("studio"), sU = (0, kU.e)(), rU = (aU = yU.pathname).startsWith(CU.A) ? null : aU.startsWith(FU.docs) ? "docs" : aU.startsWith(FU.leaderboard) ? "leaderboard" : "myGames";
-       var aU;
-       const OU = function(UU) {
-         return UU.startsWith(CU.A) ? {
-           title: "studio:backToStudio",
-           icon: "arrow-left",
-           to: FU.myGames
-         } : {
-           title: "studio:leaveStudio",
-           icon: "left-from-bracket",
-           to: "/"
-         }
-       }(yU.pathname);
- ... (52 more removed lines; see GitHub link above)
+         ctx: uU,
+         masterGain: FU
+       } = aU.Howler;
+       if (!uU || !FU) return WU = !1, void((0, tU.q)("audio") && (0, tU.l)("audio", `water: no audio output yet, not muffled (${UU?"under":"out"})`));
+       WU = UU, null !== KU && (clearTimeout(KU), KU = null), AU && AU.context === uU && oU || (AU = uU.createBiquadFilter(), AU.type = "lowpass", AU.Q.value = pU, oU = !1);
+       const eU = AU.frequency,
+         bU = uU.currentTime;
+       if (eU.cancelScheduledValues(bU), UU) return oU ? eU.setValueAtTime(eU.value, bU) : (eU.setValueAtTime(LU(uU), bU), AU.connect(uU.destination), FU.connect(AU), CU(FU, uU.destination), oU = !0, (0, tU.q)("audio") && (0, tU.l)("audio", `water: low-pass in the graph (context $ … [truncated]
+       eU.setValueAtTime(eU.value, bU), eU.exponentialRampToValueAtTime(LU(uU), bU + NU), KU = setTimeout(qU, 1e3 * NU + dU)
+     }
+ 
+     function bU() {
+       xU = !1, WU = !1, null !== KU && (clearTimeout(KU), KU = null), qU()
+     }
+ 
+     function qU() {
+ ... (114 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/123.js` (rnibpp.06cc369f → gn1nl.b9ab5dee)

- **File**: `bundles/bloxd.io/chunks/js/123.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496)

#### 1. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L4-L116` → after: `L5-L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L5-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/123.js#L5-L27) · [Before (L4-L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/123.js#L4-L116)

```diff
-   6381: (UU, oU, yU) => {
-     yU.d(oU, {
-       d: () => hU
-     });
-     var qU = yU(1350),
-       RU = yU.n(qU),
-       DU = yU(1721),
-       VU = yU(1812),
-       kU = yU(5414),
-       MU = yU(142),
-       ZU = yU(4347),
-       nU = yU(5430),
-       TU = yU(1548);
- 
-     function hU(UU) {
-       let {
- ... (97 more removed lines; see GitHub link above)
+   6493: (UU, uU, FU) => {
+     var tU;
+     ! function() {
+       var aU = function() {
+         this.init()
+       };
+       aU.prototype = {
+         init: function() {
+           var UU = this || gU;
+           return UU._counter = 1e3, UU._html5AudioPool = [], UU.html5PoolSize = 10, UU._codecs = {}, UU._howls = [], UU._muted = !1, UU._volume = 1, UU._canPlayEvent = "canplaythrough", UU._navigator = "undefined" !== typeof window && window.navigator ? window.navigator : null, U … [truncated]
+         },
+         volume: function(UU) {
+           var uU = this || gU;
+           if (UU = parseFloat(UU), uU.ctx || KU(), "undefined" !== typeof UU && UU >= 0 && UU <= 1) {
+             if (uU._volume = UU, uU._muted) return uU;
+             uU.usingWebAudio && uU.masterGain.gain.setValueAtTime(UU, gU.ctx.currentTime);
+ ... (7 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L118-L229` → after: `L29-L830`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R29) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L29-L830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/123.js#L29-L830) · [Before (L118-L229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/123.js#L118-L229)

```diff
-         })]
-       })
-     }
- 
-     function OU() {
-       const {
-         t: UU
-       } = (0, ZU.J)(), oU = (0, CU.useNavigatePreserveSearch)(), {
-         userContext: yU,
-         isUserContextUpdating: RU
-       } = (0, nU.c)(), {
-         isCreating: FU,
-         create: eU
-       } = (0, wU.g)(), [OU, JU] = (0, qU.useState)(null), [GU, YU] = (0, qU.useState)(null), [QU, AU] = (0, qU.useState)(!1);
-       (0, qU.useEffect)((() => {
-         RU || (AU(!1), TU.b.getPublishedGamePreviews(yU, {
- ... (96 more removed lines; see GitHub link above)
+           return uU._volume
+         },
+         mute: function(UU) {
+           var uU = this || gU;
+           uU.ctx || KU(), uU._muted = UU, uU.usingWebAudio && uU.masterGain.gain.setValueAtTime(UU ? 0 : uU._volume, gU.ctx.currentTime);
+           for (var FU = 0; FU < uU._howls.length; FU++)
+             if (!uU._howls[FU]._webAudio)
+               for (var tU = uU._howls[FU]._getSoundIds(), aU = 0; aU < tU.length; aU++) {
+                 var pU = uU._howls[FU]._soundById(tU[aU]);
+                 pU && pU._node && (pU._node.muted = !!UU || pU._muted)
+               }
+           return uU
+         },
+         stop: function() {
+           for (var UU = this || gU, uU = 0; uU < UU._howls.length; uU++) UU._howls[uU].stop();
+           return UU
+ ... (786 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L231-L294` → after: `L832-L858`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R832) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L832-L858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/123.js#L832-L858) · [Before (L231-L294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/123.js#L231-L294)

```diff
-         }), NU && (0, rU.jsx)(aU, {})]
-       })
-     }
-   },
-   6392: (UU, oU, yU) => {
-     yU.d(oU, {
-       b: () => VU,
-       c: () => DU
-     });
-     var qU = yU(1889),
-       RU = yU(1548);
- 
-     function DU(UU) {
-       let {
-         thumbnail: oU,
-         name: yU
- ... (48 more removed lines; see GitHub link above)
+         }
+         return gU
+       }, Howl.prototype.pannerAttr = function() {
+         var UU, FU, tU, aU = this,
+           gU = arguments;
+         if (!aU._webAudio) return aU;
+         if (0 === gU.length) return aU._pannerAttr;
+         if (1 === gU.length) {
+           if ("object" !== typeof gU[0]) return (tU = aU._soundById(parseInt(gU[0], 10))) ? tU._pannerAttr : aU._pannerAttr;
+           UU = gU[0], "undefined" === typeof FU && (UU.pannerAttr || (UU.pannerAttr = {
+             coneInnerAngle: UU.coneInnerAngle,
+             coneOuterAngle: UU.coneOuterAngle,
+             coneOuterGain: UU.coneOuterGain,
+             distanceModel: UU.distanceModel,
+             maxDistance: UU.maxDistance,
+             refDistance: UU.refDistance,
+ ... (11 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L296-L304` → after: `L860-L894`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R860) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L860-L894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/123.js#L860-L894) · [Before (L296-L304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/123.js#L296-L304)

```diff
-         }), (0, VU.jsx)("tbody", {
-           children: yU.map(((UU, oU) => (0, VU.jsx)(qU.Fragment, {
-             children: kU(UU, oU)
-           }, RU(UU))))
-         })]
-       })
-     }
-   },
-   6377: () => {}
+         } else 2 === gU.length && (UU = gU[0], FU = parseInt(gU[1], 10));
+         for (var pU = aU._getSoundIds(FU), nU = 0; nU < pU.length; nU++)
+           if (tU = aU._soundById(pU[nU])) {
+             var NU = tU._pannerAttr;
+             NU = {
+               coneInnerAngle: "undefined" !== typeof UU.coneInnerAngle ? UU.coneInnerAngle : NU.coneInnerAngle,
+               coneOuterAngle: "undefined" !== typeof UU.coneOuterAngle ? UU.coneOuterAngle : NU.coneOuterAngle,
+               coneOuterGain: "undefined" !== typeof UU.coneOuterGain ? UU.coneOuterGain : NU.coneOuterGain,
+               distanceModel: "undefined" !== typeof UU.distanceModel ? UU.distanceModel : NU.distanceModel,
+               maxDistance: "undefined" !== typeof UU.maxDistance ? UU.maxDistance : NU.maxDistance,
+               refDistance: "undefined" !== typeof UU.refDistance ? UU.refDistance : NU.refDistance,
+               rolloffFactor: "undefined" !== typeof UU.rolloffFactor ? UU.rolloffFactor : NU.rolloffFactor,
+               panningModel: "undefined" !== typeof UU.panningModel ? UU.panningModel : NU.panningModel
+             };
+             var dU = tU._panner;
+             dU ? (dU.coneInnerAngle = NU.coneInnerAngle, dU.coneOuterAngle = NU.coneOuterAngle, dU.coneOuterGain = NU.coneOuterGain, dU.distanceModel = NU.distanceModel, dU.maxDistance = NU.maxDistance, dU.refDistance = NU.refDistance, dU.rolloffFactor = NU.rolloffFactor, dU.pann … [truncated]
+ ... (19 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/124.js` (rnibpp.06cc369f → gn1nl.b9ab5dee)

- **File**: `bundles/bloxd.io/chunks/js/124.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c)

#### 1. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/124.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/124.js#L4-L6)

```diff
-   6381: (UU, oU, yU) => {
-     yU.d(oU, {
-       d: () => hU
+   6506: (UU, uU, FU) => {
+     FU.r(uU), FU.d(uU, {
+       default: () => vU
```

#### 2. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L8-L15` → after: `L8-L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L8-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/124.js#L8-L21) · [Before (L8-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/124.js#L8-L15)

```diff
-     var qU = yU(1350),
-       RU = yU.n(qU),
-       DU = yU(1721),
-       VU = yU(1812),
-       kU = yU(5414),
-       MU = yU(142),
-       ZU = yU(4347),
-       nU = yU(5430),
+     var tU = FU(1872),
+       aU = FU(55),
+       gU = FU(1424),
+       pU = FU(1342),
+       nU = FU(1338),
+       NU = FU(2624),
+       dU = FU(1862),
+       AU = FU(1811),
+       oU = FU(1336),
+       WU = FU(22),
+       KU = FU(1796),
+       xU = FU(1712),
+       LU = FU(4191),
+       eU = FU(1887),
```

#### 3. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L18-L42` → after: `L42-L108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR42) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L42-L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/124.js#L42-L108) · [Before (L18-L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/124.js#L18-L42)

```diff
-     function hU(UU) {
-       let {
-         game: oU
-       } = UU;
-       const yU = (0, MU.is99NightsCrazyGamesBundle)() ? "large" : "small",
-         qU = (0, ZU.e)(oU, yU),
-         hU = (0, kU.f)(qU),
-         PU = void 0 !== hU.blurhash;
-       return (0, TU.jsxs)("div", {
-         className: "SchematicImageContainer",
-         children: [hU.isLoading && !PU && (0, TU.jsx)(VU.b, {
-           loaderType: "Secondary"
-         }), !hU.failed && (null !== hU.src || PU) && (0, TU.jsx)("div", {
-           className: RU()("SchematicImage", nU.i, {
-             SchematicImageFadeIn: hU.fadeIn && !PU
-           }),
- ... (9 more removed lines; see GitHub link above)
+     function vU() {
+       const {
+         t: UU
+       } = (0, gU.C)(), uU = (0, dU.useNavigatePreserveSearch)(), FU = (0, tU.u)(), {
+         isUserContextUpdating: vU
+       } = (0, pU.b)(), iU = (0, NU.e)("studio"), sU = (0, nU.g)(), GU = (PU = FU.pathname).startsWith(eU.t) ? null : PU.startsWith(CU.docs) ? "docs" : PU.startsWith(CU.leaderboard) ? "leaderboard" : "myGames";
+       var PU;
+       const hU = function(UU) {
+         return UU.startsWith(eU.t) ? {
+           title: "studio:backToStudio",
+           icon: "arrow-left",
+           to: CU.myGames
+         } : {
+           title: "studio:leaveStudio",
+           icon: "left-from-bracket",
+           to: "/"
+ ... (51 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/125.js` (rnibpp.06cc369f → gn1nl.b9ab5dee)

- **File**: `bundles/bloxd.io/chunks/js/125.js` (19 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c)

#### 1. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/125.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/125.js#L4)

```diff
-   6381: (UU, oU, yU) => {
+   6513: (UU, uU, FU) => {
```

#### 2. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/125.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/125.js#L6)

```diff
-       d: () => hU
+       b: () => WU
```

#### 3. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L8` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/125.js#L8) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/125.js#L8)

```diff
-     var qU = yU(1350),
+     var tU = FU(1331),
```

#### 4. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L10-L15` → after: `L10-L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L10-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/125.js#L10-L15) · [Before (L10-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/125.js#L10-L15)

```diff
-       DU = yU(1721),
-       VU = yU(1812),
-       kU = yU(5414),
-       MU = yU(142),
-       ZU = yU(4347),
-       nU = yU(5430),
+       gU = FU(1712),
+       pU = FU(1811),
+       nU = FU(5548),
+       NU = FU(147),
+       dU = FU(4473),
+       AU = FU(5575),
```

#### 5. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L23-L24` → after: `L23-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR23) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L23-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/125.js#L23-L24) · [Before (L23-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/125.js#L23-L24)

```diff
-         qU = (0, ZU.e)(oU, yU),
-         hU = (0, kU.f)(qU),
+         tU = (0, dU.f)(uU, FU),
+         WU = (0, nU.g)(tU),
```

#### 6. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L28` → after: `L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR28) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/125.js#L28) · [Before (L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/125.js#L28)

```diff
-         children: [hU.isLoading && !PU && (0, TU.jsx)(VU.b, {
+         children: [WU.isLoading && !KU && (0, oU.jsx)(pU.d, {
```

#### 7. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L31` → after: `L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR31) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/125.js#L31) · [Before (L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/125.js#L31)

```diff
-           className: RU()("SchematicImage", nU.i, {
+           className: aU()("SchematicImage", AU.f, {
```

#### 8. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L34-L35` → after: `L34-L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L34-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/125.js#L34-L35) · [Before (L34-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/125.js#L34-L35)

```diff
-           style: (0, nU.h)(hU),
-           children: (0, TU.jsx)(nU.e, {
+           style: (0, AU.d)(WU),
+           children: (0, oU.jsx)(AU.c, {
```

#### 9. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L47` → after: `L47-L235`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L47-L235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/125.js#L47-L235) · [Before (L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/125.js#L47)

```diff
-   6517: (UU, oU, yU) => {
+   6508: (UU, uU, FU) => {
+     FU.r(uU), FU.d(uU, {
+       default: () => hU
+     });
+     FU(6510);
+     var tU = FU(55),
+       aU = FU(1331),
+       gU = FU.n(aU),
+       pU = FU(371),
+       nU = FU(1314),
+       NU = FU(1471),
+       dU = FU(1424),
+       AU = FU(1342),
+       oU = FU(1849),
+       WU = FU(6513),
+       KU = FU(1796),
+ ... (173 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L49` → after: `L237-L238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR237) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L237-L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/125.js#L237-L238) · [Before (L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/125.js#L49)

```diff
-       b: () => CU
+       c: () => pU,
+       d: () => gU
```

#### 11. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L51-L62` → after: `L240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR240) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/125.js#L240) · [Before (L51-L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/125.js#L51-L62)

```diff
-     var qU = yU(68),
-       RU = yU(1350),
-       DU = yU.n(RU),
-       VU = yU(6440),
-       kU = yU(1812),
-       MU = yU(1440),
-       ZU = yU(5004),
-       nU = yU(5142),
-       TU = yU(1721),
-       hU = yU(5013),
-       PU = yU(6519),
-       pU = yU(6527),
+     var tU = FU(1887),
```

#### 12. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L67-L71` → after: `L245-L246`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L245-L246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/125.js#L245-L246) · [Before (L67-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/125.js#L67-L71)

```diff
-         folderName: oU,
-         onTexturePackUpdated: RU,
-         disabled: CU = !1,
-         maxFileSizeMb: wU,
-         packOwner: KU
+         thumbnail: uU,
+         name: FU
```

#### 13. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L127-L140` → after: `L249-L251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L249-L251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/125.js#L249-L251) · [Before (L127-L140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/125.js#L127-L140)

```diff
-         className: "CustomTexturePackContainer",
-         children: [(0, mU.jsxs)("div", {
-           className: "CustomTextureWarning",
-           children: [FU("settingsMenu:customTextureWarning"), ".", (0, mU.jsx)("br", {}), FU("settingsMenu:viewDocumentation"), ":", " ", (0, mU.jsx)("a", {
-             href: "https://github.com/Bloxdy/texturePacks",
-             target: "_blank",
-             rel: "noreferrer",
-             children: "github.com/Bloxdy/texturePacks"
-           })]
-         }), sU && (0, mU.jsxs)("div", {
-           className: "CustomTextureError",
-           children: [FU("general:error"), ": ", sU]
-         }), aU && (0, mU.jsx)("div", {
-           className: "CustomTextureError",
+         className: "StudioTableGameCell",
+         children: [(0, aU.jsx)("div", {
+           className: "StudioTableThumbnail",
```

#### 14. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L142-L182` → after: `L253-L255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L253-L255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/125.js#L253-L255) · [Before (L142-L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/125.js#L142-L182)

```diff
-         }), (0, mU.jsxs)("div", {
-           ...YU({
-             className: DU()("CustomTextureFolderUpload", {
-               ActiveDrag: AU,
-               Disabled: CU
-             })
-           }),
-           children: [(0, mU.jsx)("input", {
-             ...QU({
-               webkitdirectory: "true"
-             })
-           }), eU && (0, mU.jsx)("div", {
-             className: "CustomTextureFolderUploadLoading",
-             children: (0, mU.jsx)(kU.b, {})
-           }), !eU && !AU && oU && (0, mU.jsxs)(mU.Fragment, {
-             children: [(0, mU.jsx)("div", {
- ... (25 more removed lines; see GitHub link above)
+         }), (0, aU.jsx)("span", {
+           className: "StudioTableGameName",
+           children: FU
```

#### 15. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L187` → after: `L271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/125.js#L271) · [Before (L187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/125.js#L187)

```diff
-   6527: (UU, oU, yU) => {
+   6522: (UU, uU, FU) => {
```

#### 16. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L192-L196` → after: `L275-L277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L275-L277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/125.js#L275-L277) · [Before (L192-L196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/125.js#L192-L196)

```diff
-     var qU = yU(68),
-       RU = yU(1799),
-       DU = yU(1440),
-       VU = yU(99),
-       kU = yU(4972),
+     var tU = FU(55),
+       aU = FU(1331),
+       gU = FU.n(aU),
```

#### 17. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L205-L207` → after: `L282-L286`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L282-L286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/125.js#L282-L286) · [Before (L205-L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/125.js#L205-L207)

```diff
-         disabled: oU,
-         openFolderPicker: yU,
-         onFiles: VU
+         columns: uU,
+         rows: FU,
+         getRowKey: aU,
+         renderRow: nU,
+         className: NU
```

#### 18. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L209-L233` → after: `L288-L299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR288) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L288-L299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/125.js#L288-L299) · [Before (L209-L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/125.js#L209-L233)

```diff
-       const {
-         t: nU
-       } = (0, DU.J)(), TU = (0, qU.useRef)(null);
-       return (0, MU.jsxs)("div", {
-         className: "PackPickButtons",
-         "data-pad-mouse-only": !0,
-         children: [(0, MU.jsx)("input", {
-           ref: TU,
-           type: "file",
-           accept: ".zip,application/zip",
-           hidden: !0,
-           onChange: function(UU) {
-             const oU = Array.from(UU.target.files);
-             UU.target.value = "", VU(oU)
-           }
-         }), ZU() && (0, MU.jsx)(RU.e, {
- ... (9 more removed lines; see GitHub link above)
+       return (0, pU.jsxs)("table", {
+         className: gU()("Table", NU),
+         children: [(0, pU.jsx)("thead", {
+           children: (0, pU.jsx)("tr", {
+             children: uU.map((UU => (0, pU.jsx)("th", {
+               children: UU.header
+             }, UU.key)))
+           })
+         }), (0, pU.jsx)("tbody", {
+           children: FU.map(((UU, uU) => (0, pU.jsx)(tU.Fragment, {
+             children: nU(UU, uU)
+           }, aU(UU))))
```

#### 19. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L238-L803` → after: `L304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/125.js#L304) · [Before (L238-L803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/125.js#L238-L803)

```diff
-   6486: (UU, oU, yU) => {
-     yU.d(oU, {
-       d: () => pU,
-       e: () => eU,
-       g: () => mU,
-       k: () => FU
-     });
-     var qU = yU(68),
-       RU = yU(6488),
-       DU = yU(5675),
-       VU = yU(1695),
-       kU = yU(4802),
-       MU = yU(1350),
-       ZU = yU.n(MU),
-       nU = yU(1687),
-       TU = yU(2105),
- ... (550 more removed lines; see GitHub link above)
+   6510: () => {}
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/126.js` (rnibpp.06cc369f → gn1nl.b9ab5dee)

- **File**: `bundles/bloxd.io/chunks/js/126.js` (49 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b)

#### 1. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/126.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/126.js#L4)

```diff
-   6401: (UU, oU, yU) => {
+   6513: (UU, uU, FU) => {
```

#### 2. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L6-L8` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/126.js#L6) · [Before (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/126.js#L6-L8)

```diff
-       c: () => TU,
-       d: () => nU,
-       g: () => hU
+       b: () => WU
```

#### 3. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L10-L12` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/126.js#L8) · [Before (L10-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/126.js#L10-L12)

```diff
-     yU(6409);
-     var qU = yU(1440),
-       RU = yU(1350),
+     var tU = FU(1331),
```

#### 4. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L14-L16` → after: `L10-L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L10-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/126.js#L10-L15) · [Before (L14-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/126.js#L14-L16)

```diff
-       VU = yU(1695),
-       kU = (yU(68), yU(5675)),
-       MU = yU(1721),
+       gU = FU(1712),
+       pU = FU(1811),
+       nU = FU(5548),
+       NU = FU(147),
+       dU = FU(4473),
+       AU = FU(5575),
```

#### 5. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L21-L26` → after: `L20`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR20) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/126.js#L20) · [Before (L21-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/126.js#L21-L26)

```diff
-         children: oU,
-         label: yU,
-         className: RU,
-         circleInfoText: kU,
-         disabled: nU,
-         onLabelClick: TU
+         game: uU
```

#### 6. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L28-L38` → after: `L22-L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR22) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L22-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/126.js#L22-L25) · [Before (L28-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/126.js#L28-L38)

```diff
-       const {
-         t: hU
-       } = (0, qU.J)(), PU = (0, ZU.jsxs)("div", {
-         className: DU()("Label", {
-           ClickableLabel: void 0 !== TU
-         }),
-         onClick: TU,
-         children: [hU(yU), kU && (0, ZU.jsx)(MU.c, {
-           name: "circle-info"
-         })]
-       });
+       const FU = (0, NU.is99NightsCrazyGamesBundle)() ? "large" : "small",
+         tU = (0, dU.f)(uU, FU),
+         WU = (0, nU.g)(tU),
+         KU = void 0 !== WU.blurhash;
```

#### 7. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L40-L47` → after: `L27-L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L27-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/126.js#L27-L32) · [Before (L40-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/126.js#L40-L47)

```diff
-         className: DU()("LabeledInput", {
-           [RU]: RU,
-           DisabledLabelInput: nU
-         }),
-         children: [kU && (0, ZU.jsx)(VU.h, {
-           tooltipInner: (0, ZU.jsx)("div", {
-             className: "LabeledInputTooltip",
-             children: hU(kU)
+         className: "SchematicImageContainer",
+         children: [WU.isLoading && !KU && (0, oU.jsx)(pU.d, {
+           loaderType: "Secondary"
+         }), !WU.failed && (null !== WU.src || KU) && (0, oU.jsx)("div", {
+           className: aU()("SchematicImage", AU.f, {
+             SchematicImageFadeIn: WU.fadeIn && !KU
```

#### 8. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L49-L166` → after: `L34-L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L34-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/126.js#L34-L36) · [Before (L49-L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/126.js#L49-L166)

```diff
-           children: PU
-         }), !kU && PU, oU]
-       })
-     }
- 
-     function TU(UU) {
-       let {
-         checked: oU,
-         setChecked: yU,
-         disabled: qU = !1
-       } = UU;
-       return (0, ZU.jsx)("div", {
-         className: "OtherInput ClickableOtherInput",
-         "data-pad-focusable": !0,
-         "aria-disabled": qU || void 0,
-         onClick: UU => {
- ... (102 more removed lines; see GitHub link above)
+           style: (0, AU.d)(WU),
+           children: (0, oU.jsx)(AU.c, {
+             image: WU
```

#### 9. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L168-L366` → after: `L38-L41`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR38) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L38-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/126.js#L38-L41) · [Before (L168-L366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/126.js#L168-L366)

```diff
-         }), (0, kU.jsxs)("div", {
-           className: "PluginCardBody",
-           children: [(0, kU.jsx)("div", {
-             className: "PluginCardTitle",
-             children: MU(TU[oU])
-           }), (0, kU.jsx)("div", {
-             className: "PluginCardDescription",
-             children: MU(hU[oU])
-           })]
-         }), (0, kU.jsx)("span", {
-           className: "PluginCardToggleLabel",
-           children: MU(ZU ? "general:on" : "general:off")
-         })]
-       })
-     }
-     const TU = {
- ... (183 more removed lines; see GitHub link above)
+         }), WU.failed && (0, oU.jsx)("div", {
+           className: "SchematicImageError",
+           children: (0, oU.jsx)(gU.c, {
+             name: "face-dizzy"
```

#### 10. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L372-L377` → after: `L47-L49`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L47-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/126.js#L47-L49) · [Before (L372-L377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/126.js#L372-L377)

```diff
-   6397: (UU, oU, yU) => {
-     yU.d(oU, {
-       k: () => To,
-       e: () => no,
-       i: () => Zo,
-       l: () => ho
+   8198: (UU, uU, FU) => {
+     FU.r(uU), FU.d(uU, {
+       default: () => kU
```

#### 11. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L379-L388` → after: `L51-L53`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR51) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L51-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/126.js#L51-L53) · [Before (L379-L388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/126.js#L379-L388)

```diff
-     var qU = yU(68),
-       RU = yU(1687),
-       DU = yU(1799),
-       VU = yU(2028),
-       kU = yU(1440),
-       MU = yU(1812),
-       ZU = yU(1695),
-       nU = yU(1721),
-       TU = yU(1477),
-       hU = yU(1350),
+     FU(6510);
+     var tU = FU(55),
+       aU = FU(1331),
```

#### 12. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L390-L395` → after: `L55-L74`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR55) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L55-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/126.js#L55-L74) · [Before (L390-L395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/126.js#L390-L395)

```diff
-       pU = yU(390),
-       mU = yU(5995),
-       CU = yU(1493),
-       wU = yU(6401),
-       KU = yU(4961),
-       FU = yU(6412),
+       pU = FU(371),
+       nU = FU(1314),
+       NU = FU(1471),
+       dU = FU(1295),
+       AU = FU(1424),
+       oU = FU(1849),
+       WU = FU(5598),
+       KU = FU(1342),
+       xU = FU(6513),
+       LU = FU(4206),
+       eU = FU(1796),
+       bU = FU(6080),
+       qU = FU(6522),
+       CU = FU(1811),
+       vU = FU(1862),
+       iU = FU(6072),
+ ... (4 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L397-L514` → after: `L76-L94`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR76) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L76-L94)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/126.js#L76-L94) · [Before (L397-L514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/126.js#L397-L514)

```diff
- 
-     function lU(UU) {
-       let {
-         icon: oU,
-         title: yU,
-         disabled: qU,
-         children: RU
-       } = UU;
-       return (0, eU.jsxs)("div", {
-         className: PU()("ManageCard", {
-           ManageCardDisabled: qU
-         }),
-         children: [(0, eU.jsxs)("div", {
-           className: "ManageCardHead",
-           children: [(0, eU.jsx)("div", {
-             className: "ManageCardIcon",
- ... (102 more removed lines; see GitHub link above)
+     const yU = [{
+         scope: "customGames",
+         title: "studio:leaderboardCustomGames"
+       }, {
+         scope: "allGames",
+         title: "studio:leaderboardAllGames"
+       }, {
+         scope: "dormantGames",
+         title: "studio:leaderboardDormantGames"
+       }],
+       cU = 25,
+       zU = "scope",
+       JU = "category",
+       SU = "customGames";
+     const ZU = 7,
+       jU = {
+ ... (3 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L711-L714` → after: `L99`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR99) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L99)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/126.js#L99) · [Before (L711-L714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/126.js#L711-L714)

```diff
-         schematicId: yU,
-         hasReadUploadPolicy: RU,
-         onPolicyValidationError: MU,
-         onThumbnailReady: ZU
+         position: uU
```

#### 15. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L716-L900` → after: `L101-L105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L101-L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/126.js#L101-L105) · [Before (L716-L900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/126.js#L716-L900)

```diff
-       const {
-         t: hU
-       } = (0, kU.J)(), [pU, mU] = (0, qU.useState)(null), [CU, wU] = (0, qU.useState)(""), [KU, FU] = (0, qU.useState)(""), [lU, sU] = (0, qU.useState)(!0), [rU, aU] = (0, qU.useState)(!1), OU = (0, qU.useRef)(!1), [JU, GU] = (0, qU.useState)(null), [YU, QU] = (0, qU.useState)(!1 … [truncated]
-         getRootProps: NU,
-         getInputProps: zU,
-         isDragActive: vU
-       } = (0, HU.e)({
-         accept: {
-           "image/*": [".png", ".jpg", ".jpeg", ".webp", ".gif", ".bmp"]
-         },
-         multiple: !1,
-         onDrop: async UU => {
-           if (0 === UU.length) return;
-           const oU = UU[0],
-             yU = ++xU.current;
-           GU(null), QU(!1), mU(null), wU(oU.name);
- ... (169 more removed lines; see GitHub link above)
+       const FU = PU.e[uU];
+       return (0, EU.jsxs)("td", {
+         className: gU()("StudioLeaderboardPosition", {
+           StudioLeaderboardTopPosition: void 0 !== FU,
+           [`StudioLeaderboardTopPosition${uU}`]: void 0 !== FU
```

#### 16. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L902-L1003` → after: `L107-L111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L107-L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/126.js#L107-L111) · [Before (L902-L1003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/126.js#L902-L1003)

```diff
-         children: [hU && (0, eU.jsxs)("div", {
-           className: "ThumbnailUploadSuccessOverlay",
-           children: [(0, eU.jsxs)("div", {
-             className: "ThumbnailUploadSuccessIcon FullyFancyText AnimFadeInScaleUp",
-             children: [(0, eU.jsx)(nU.c, {
-               name: "check"
-             }), (0, eU.jsx)(bU.c, {})]
-           }), (0, eU.jsx)("div", {
-             className: "ThumbnailUploadSuccessText AnimFadeInScaleUp",
-             children: VU("thumbnail:thumbnailUploaded")
-           })]
-         }), (0, eU.jsx)("h1", {
-           className: "SchematicPopupTitle",
-           children: VU("thumbnail:uploadThumbnail")
-         }), (0, eU.jsxs)("div", {
-           className: "ThumbnailUploaderBody",
- ... (86 more removed lines; see GitHub link above)
+         children: [void 0 !== FU && (0, EU.jsx)("img", {
+           className: "StudioLeaderboardPositionItem",
+           src: FU,
+           alt: ""
+         }), uU]
```

#### 17. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L1048-L1050` → after: `L117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/126.js#L117) · [Before (L1048-L1050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/126.js#L1048-L1050)

```diff
-         rejectedThumbnails: oU,
-         isAcknowledging: yU,
-         onAcknowledge: qU
+         discoverability: uU
```

#### 18. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L1053-L1066` → after: `L120-L130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L120-L130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/126.js#L120-L130) · [Before (L1053-L1066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/126.js#L1053-L1066)

```diff
-         t: RU
-       } = (0, kU.J)();
-       return (0, eU.jsxs)("div", {
-         className: "ManageWarningBanner ThumbnailRejectionNotice",
-         children: [(0, eU.jsx)("div", {
-           className: "ThumbnailRejectionNoticeTitle",
-           children: RU("thumbnail:rejectedByModerators")
-         }), oU.map((UU => (0, eU.jsx)(WU, {
-           rejected: UU
-         }, UU.thumbnail.id))), (0, eU.jsx)(DU.l, {
-           className: "ThumbnailRejectionNoticeButton",
-           onClick: qU,
-           disabled: yU,
-           children: yU ? (0, eU.jsx)(MU.b, {}) : RU("thumbnail:gotIt")
+         playsPerDay: FU,
+         avgPlaytimeMinutes: aU,
+         retention: gU
+       } = null === uU ? jU : (0, WU.l)(uU);
+       return (0, EU.jsxs)(tU.Fragment, {
+         children: [(0, EU.jsx)("td", {
+           children: null !== FU ? (0, WU.e)(FU) : "-"
+         }), (0, EU.jsx)("td", {
+           children: null !== aU ? (0, WU.f)(aU) : "-"
+         }), (0, EU.jsx)("td", {
+           children: null !== gU ? (0, WU.i)(gU) : "-"
```

#### 19. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L1074-L1077` → after: `L137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/126.js#L137) · [Before (L1074-L1077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/126.js#L1074-L1077)

```diff
-         rejected: {
-           thumbnail: yU,
-           rejection: qU
-         }
+         discoverability: uU
```

#### 20. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L1079-L1118` → after: `L139-L141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L139-L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/126.js#L139-L141) · [Before (L1079-L1118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/126.js#L1079-L1118)

```diff
-       const {
-         t: RU
-       } = (0, kU.J)(), DU = null !== (oU = (0, dU.e)(XU, qU.policyId)) && void 0 !== oU ? oU : XU["custom-game-bad-thumbnail"], VU = new Date(qU.at).toLocaleDateString();
-       return (0, eU.jsxs)("div", {
-         className: "RejectedThumbnail",
-         children: [(0, eU.jsxs)("div", {
-           className: "RejectedThumbnailImage",
-           children: [null !== yU.preview && (0, eU.jsx)("img", {
-             src: yU.preview,
-             alt: yU.name
-           }), null === yU.preview && (0, eU.jsx)(nU.c, {
-             name: "image-slash"
-           })]
-         }), (0, eU.jsxs)("div", {
-           className: "RejectedThumbnailDetails",
-           children: [(0, eU.jsx)("div", {
- ... (24 more removed lines; see GitHub link above)
+       return (0, EU.jsx)("td", {
+         className: "StudioLeaderboardEngagementScore",
+         children: void 0 !== (null === uU || void 0 === uU ? void 0 : uU.engagementScore) ? (0, NU.P)(Math.round(uU.engagementScore)) : "-"
```

#### 21. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L1127-L1135` → after: `L145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/126.js#L145) · [Before (L1127-L1135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/126.js#L1127-L1135)

```diff
-     function fU(UU) {
-       return null !== UU.pendingKey ? {
-         pendingKey: UU.pendingKey
-       } : {
-         thumbnailId: UU.id
-       }
-     }
- 
-     function Uo(UU) {
+     function kU() {
```

#### 22. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L1145` → after: `L149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/126.js#L149) · [Before (L1145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/126.js#L1145)

```diff
-       } = (0, kU.J)(), {
+       } = (0, AU.C)(), aU = (0, vU.useNavigatePreserveSearch)(), {
```

#### 23. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L1148` → after: `L152-L159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L152-L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/126.js#L152-L159) · [Before (L1148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/126.js#L1148)

```diff
-       } = (0, QU.c)(), wU = (0, YU.e)(), [KU, FU] = (0, qU.useState)([]), [lU, sU] = (0, qU.useState)([]), [rU, aU] = (0, qU.useState)(!0), [OU, JU] = (0, qU.useState)(!1), [HU, bU] = (0, qU.useState)(null !== (oU = VU.customThumbnailId) && void 0 !== oU ? oU : null), [xU, NU] =  … [truncated]
+       } = (0, KU.b)(), jU = (0, sU.p)(), [kU, BU] = (0, iU.p)(), MU = (XU = kU.get(zU), yU.some((UU => UU.scope === XU)) ? XU : SU);
+       var XU;
+       const RU = function(UU) {
+           return pU.hb.includes(UU) ? UU : null
+         }(kU.get(JU)),
+         fU = (0, iU.f)(kU.get(iU.b)),
+         [lU, OU] = (0, tU.useState)(null),
+         [TU, HU] = (0, tU.useState)(!1);
```

#### 24. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L1150-L1181` → after: `L161-L163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L161-L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/126.js#L161-L163) · [Before (L1150-L1181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/126.js#L1150-L1181)

```diff
-       function BU(UU, oU) {
-         LU.current && (clearTimeout(LU.current), LU.current = null), NU(UU), null !== UU && oU && (LU.current = setTimeout((() => {
-           NU(null), LU.current = null
-         }), 5e3))
-       }(0, qU.useEffect)((() => () => {
-         clearTimeout(gU.current), clearTimeout(LU.current)
-       }), []);
-       const dU = (0, qU.useCallback)((() => {
-         aU(!0), GU.b.getOwnedThumbnails(mU).then((UU => {
-           const oU = [],
-             yU = [];
-           for (const qU of UU.thumbnails) qU.rejection ? oU.push({
-             thumbnail: qU,
-             rejection: qU.rejection
-           }) : yU.push(qU);
-           oU.sort(((UU, oU) => oU.rejection.at - UU.rejection.at)), yU.sort(((UU, oU) => {
- ... (16 more removed lines; see GitHub link above)
+       function mU(UU) {
+         BU((uU => {
+           (0, iU.i)(uU, zU, UU.scope === SU ? null : UU.scope), (0, iU.i)(uU, JU, UU.category), (0, iU.m)(uU, UU.page)
```

#### 25. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L1184-L1195` → after: `L166-L187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L166-L187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/126.js#L166-L187) · [Before (L1184-L1195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/126.js#L1184-L1195)

```diff
- 
-       function XU() {
-         vU.current = Date.now(), gU.current = null;
-         const UU = tU.current;
-         tU.current = null, BU({
-           text: pU("thumbnail:settingThumbnail"),
-           type: "info"
-         }, !1), GU.b.setSchematicThumbnail(mU, VU.schematicId, UU).then((() => {
-           wU.current && (BU({
-             text: pU("thumbnail:thumbnailUpdated"),
-             type: "success"
-           }, !0), zU.current = UU, ZU("customThumbnailId", UU), ZU("customThumbnailBlurhash", void 0), ZU("customThumbnailVariants", void 0))
+       const wU = !PU && gU.playerHasRank("developer"),
+         YU = wU && "allGames" === MU,
+         VU = wU && "dormantGames" === MU;
+       (0, tU.useEffect)((() => {
+         if (PU) return;
+         let UU = !1;
+         return OU(null), HU(!1), oU.e.getPublishedGamePreviews(gU, {
+           searchQuery: null,
+           pageNumber: fU,
+           pageSize: cU,
+           onlyFavouriteGames: !1,
+           onlyOwnedGames: !1,
+           onlyApprovedGames: !1,
+           schematicIdsToExclude: [],
+           gameCategories: null !== RU ? [RU] : [],
+           upAndComing: !1,
+ ... (6 more added lines; see GitHub link above)
```

#### 26. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L1197-L1243` → after: `L189-L205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L189-L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/126.js#L189-L205) · [Before (L1197-L1243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/126.js#L1197-L1243)

```diff
-           wU.current && (BU({
-             text: UU.errorMessageForUser ? pU(UU.errorMessageForUser, UU.errorMessageTranslationParams) : pU("thumbnail:failedToSetThumbnail"),
-             type: "error"
-           }, !0), bU(zU.current))
-         }))
-       }
- 
-       function WU(UU) {
-         bU(UU), tU.current = UU;
-         const oU = Date.now() - vU.current;
-         oU >= 1e3 ? XU() : (BU({
-           text: pU("thumbnail:settingThumbnail"),
-           type: "info"
-         }, !1), gU.current || (gU.current = setTimeout((() => {
-           XU()
-         }), 1e3 - oU)))
- ... (31 more removed lines; see GitHub link above)
+           console.error("Failed to load the studio leaderboard", uU), UU || HU(!0)
+         })), () => {
+           UU = !0
+         }
+       }), [PU, YU, VU, RU, fU, gU]);
+       const DU = null !== (UU = null === lU || void 0 === lU ? void 0 : lU.results) && void 0 !== UU ? UU : null,
+         Uu = function(UU, uU, FU) {
+           const [aU, gU] = (0, tU.useState)({}), pU = FU ? (null !== UU && void 0 !== UU ? UU : []).flatMap((UU => "firstPartyGame" === UU.type ? [(0, nU.f)(UU.gameNameWithVariation, !0)] : [])).join(",") : "", NU = (0, tU.useMemo)((() => "" === pU ? [] : pU.split(",")), [pU]);
+           return (0, tU.useEffect)((() => {
+             if (0 === NU.length) return void gU({});
+             let UU = !1;
+             return oU.e.getGamesByAnalyticsIds(uU, NU).then((uU => {
+               UU || gU(uU)
+             })).catch((UU => {
+               console.error("Failed to load first party discoverability for the studio leaderboard", UU)
+             })), () => {
+ ... (1 more added lines; see GitHub link above)
```

#### 27. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L1245-L1267` → after: `L207-L219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L207-L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/126.js#L207-L219) · [Before (L1245-L1267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/126.js#L1245-L1267)

```diff
-           }), (0, eU.jsxs)("div", {
-             className: "ThumbnailGrid",
-             children: [(0, eU.jsxs)("div", {
-               className: PU()("ThumbnailGridItem ThumbnailGridItemDefault", {
-                 ThumbnailGridItemSelected: null === HU
-               }),
-               onClick: () => WU(null),
-               children: [(0, eU.jsx)(AU.d, {
-                 game: {
-                   schematicId: VU.schematicId,
-                   imageBlurhash: VU.imageBlurhash
-                 }
-               }), (0, eU.jsx)("div", {
-                 className: "ThumbnailGridItemLabel ThumbnailDefaultLabel",
-                 children: pU("general:default")
-               })]
- ... (7 more removed lines; see GitHub link above)
+           }), [NU, uU]), aU
+         }(DU, gU, wU),
+         uu = null !== DU ? function(UU, uU, FU, tU, aU) {
+           return UU.map(((UU, gU) => {
+             var pU;
+             const NU = tU + gU + 1;
+             if ("customGame" === UU.type) {
+               const uU = UU.preview;
+               return {
+                 key: uU.schematicId,
+                 position: NU,
+                 thumbnail: (0, EU.jsx)(xU.b, {
+                   game: uU
```
