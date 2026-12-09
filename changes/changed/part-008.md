# Changed — Bundle Modifications Report (Part 008 / 168)

- **Updated at**: `2026-12-09T10:25 JST`
- **Part**: `8 / 168` (**418** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 007](part-007.md) · [Part 009 →](part-009.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/100.js` (i61msn.7a9e44af → pj3onf.6e808522 · continued)

- **File**: `bundles/bloxd.io/chunks/js/100.js` (4948 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13)

#### 2654. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20229-L20231` → after: `L19888-L19890`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19888) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19888-L19890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L19888-L19890) · [Before (L20229-L20231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L20229-L20231)

```diff
-         this.bloxd.setEntityName(this.eId, PP), this.bloxd.setEntityName((0, sP.b)(this.eId), PP);
-         const JP = this.mj.pY;
-         if (JP.asP(this.eId)) lP.m.lg(`entityNameChanged|${this.eId}`);
+         this.bloxd.setEntityName(this.eId, ee), this.bloxd.setEntityName((0, ae.c)(this.eId), ee);
+         const Qe = this.xi.qL;
+         if (Qe.Nae(this.eId)) Ye.i.iK(`entityNameChanged|${this.eId}`);
```

#### 2655. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20234` → after: `L19893`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19893) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L19893) · [Before (L20234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L20234)

```diff
-           JP.oV(this.eId, JP.names.entityName, {
+           Qe.KV(this.eId, Qe.names.entityName, {
```

#### 2656. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20238` → after: `L19897`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19897) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L19897) · [Before (L20238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L20238)

```diff
-         "Player" === this.lifeformType && lP.m.lg("playerNamesUpdated")
+         "Player" === this.lifeformType && Ye.i.iK("playerNamesUpdated")
```

#### 2657. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20241-L20247` → after: `L19900-L19906`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19900) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19900-L19906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L19900-L19906) · [Before (L20241-L20247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L20241-L20247)

```diff
-     var jP, vP, yP = RP(42059),
-       zP = RP(762),
-       pP = RP(41453),
-       xP = RP(3016),
-       LP = RP(3007),
-       HP = RP(3127),
-       ZP = RP(42016);
+     var ie, Ae, we = je(41991),
+       fe = je(726),
+       Ne = je(41396),
+       Pe = je(2981),
+       me = je(2960),
+       pe = je(3077),
+       ce = je(41931);
```

#### 2658. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20256-L20257` → after: `L19915-L19916`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19915) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19915-L19916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L19915-L19916) · [Before (L20256-L20257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L20256-L20257)

```diff
-           (0, ZP.setRigAiState)(this.mj, this.eId, null !== (RP = zP.i[JP]) && void 0 !== RP ? RP : null)
-         } else "armSwinging" === PP && JP && !this.mj.pY.isP(this.eId) && (0, ZP.playRigAction)(this.mj, this.eId, pP.o)
+           (0, ce.setRigAiState)(this.xi, this.eId, null !== (je = fe.n[Qe]) && void 0 !== je ? je : null)
+         } else "armSwinging" === ee && Qe && !this.xi.qL.Pae(this.eId) && (0, ce.playRigAction)(this.xi, this.eId, Ne.m)
```

#### 2659. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20261` → after: `L19920`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19920) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L19920) · [Before (L20261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L20261)

```diff
-         return this.mj.pY.getState(this.eId, PP.meshMetadata.type).WU
+         return this.xi.qL.getState(this.eId, ee.meshMetadata.type).uE
```

#### 2660. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20267` → after: `L19926`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19926) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L19926) · [Before (L20267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L20267)

```diff
-     const DP = [2, 0, 1, "h", 74, 53, 9, 7, 6, "f", "d", 8, 255, "length", "c", "e", "b", "undefined", void 0, 4, 228, 237, "a", 63, "fromCodePoint", 12, "push", 193, 153, 3, 233, 168, !1, !0, 46, 243, 91, 89, 8191, 88, 13, 14, 230, 73, "g", 245, 202, 112, 183, 87, 101, 199, 157, … [truncated]
+     const Se = [0, 1, 8, 255, "length", 2, "d", 170, 17, "undefined", 7, void 0, 3, "b", 63, 6, "fromCodePoint", 12, "push", 50, 175, 160, !1, 5, 4, 133, !0, "h", "a", 9, 119, 91, "e", "f", 8191, 88, 13, 14, 128, 208, 76, 57];
```

#### 2661. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20270-L20273` → after: `L19929-L19934`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19929) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19929-L19934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L19929-L19934) · [Before (L20270-L20273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L20270-L20273)

```diff
-       return PP[DP[13]] = DP[2], typeof jP[PP[DP[1]]] === DP[17] ? jP[PP[DP[1]]] = function(...PP) {
-         for (YP(PP[DP[13]] = DP[2], PP[-DP[5]] = 'T2Ar15H0N]oBeSzpC^tDEJ`L/nsm~=d9,y.4cI@"KX*|6[Pga$&:xOF;{}%QZwR!vU(f3)G<8?bYWuiM+#_>7Vhjlkq', PP[DP[0]] = "" + (PP[DP[1]] || ""), PP[DP[4]] = PP[DP[0]].length, PP[DP[10]] = [], PP[DP[8]] = DP[1], PP[DP[9]] = DP[1], PP[DP[7]] = -DP … [truncated]
-           if (PP[DP[6]] = PP[-DP[5]].indexOf(PP[DP[0]][PP[DP[3]]]), PP[DP[6]] !== -DP[2])
-             if (PP[DP[7]] < DP[1]) PP[DP[7]] = PP[DP[6]];
+       return ee[Se[4]] = Se[1], typeof ie[ee[Se[0]]] === Se[9] ? ie[ee[Se[0]]] = function(ee) {
+         var Qe, je, le, Me, ae, Re, ne;
+         for (Fe(Qe = "" + (ee || ""), je = Qe.length, le = [], Me = Se[0], ae = Se[0], Re = -Se[1]), ne = Se[0]; ne < je; ne++) {
+           var Ye = 'mYFwhEk19p.qG]J~SIg{T8"XHD4C>B(;a203^K/O})eU#ZAP7i`vsQnl*%u@yc!fRWN6rxodVM+Ltb[j=:?,z$5_|&<'.indexOf(Qe[ne]);
+           if (Ye !== -Se[1])
+             if (Re < Se[0]) Re = Ye;
```

#### 2662. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20275` → after: `L19936`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19936) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L19936) · [Before (L20275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L20275)

```diff
-               YP(PP[DP[7]] += PP[DP[6]] * DP[36], PP[DP[8]] |= PP[DP[7]] << PP[DP[9]], PP[DP[9]] += (PP[DP[7]] & DP[38]) > DP[39] ? DP[40] : DP[41]);
+               Fe(Re += Ye * Se[31], Me |= Re << ae, ae += (Re & Se[34]) > Se[35] ? Se[36] : Se[37]);
```

#### 2663. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20277-L20281` → after: `L19938-L19944`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19938) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19938-L19944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L19938-L19944) · [Before (L20277-L20281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L20277-L20281)

```diff
-                 YP(PP[DP[10]].push(PP[DP[8]] & DP[12]), PP[DP[8]] >>= DP[11], PP[DP[9]] -= DP[11])
-               } while (PP[DP[9]] > DP[7]);
-               PP[DP[7]] = -DP[2]
-             } return PP[DP[7]] > -DP[2] && PP[DP[10]].push((PP[DP[8]] | PP[DP[7]] << PP[DP[9]]) & DP[12]), hP(PP[DP[10]])
-       }(vP[PP[DP[1]]]) : jP[PP[DP[1]]]
+                 Fe(le.push(Me & Se[3]), Me >>= Se[2], ae -= Se[2])
+               } while (ae > Se[10]);
+               Re = -Se[1]
+             }
+         }
+         return Re > -Se[1] && le.push((Me | Re << ae) & Se[3]), Ge(le)
+       }(Ae[ee[Se[0]]]) : ie[ee[Se[0]]]
```

#### 2664. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20285` → after: `L19948`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19948) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L19948) · [Before (L20285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L20285)

```diff
-       return PP[DP[13]] = DP[2], typeof OP !== DP[17] && OP ? (new OP).decode(new rP(PP[DP[1]])) : typeof XP !== DP[17] && XP ? XP.from(PP[DP[1]]).toString("utf-8") : cP(PP[DP[1]])
+       return ee[Se[4]] = Se[1], typeof ze !== Se[9] && ze ? (new ze).decode(new Le(ee[Se[0]])) : typeof Te !== Se[9] && Te ? Te.from(ee[Se[0]]).toString("utf-8") : Je(ee[Se[0]])
```

#### 2665. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20293-L20294` → after: `L19954-L19955`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19954) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19954-L19955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L19954-L19955) · [Before (L20293-L20294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L20293-L20294)

```diff
-     YP(jP = {}, vP = ['k"!1;IPxWQ_uU$.dSt%:yxD=~Qc~9sJ4,3E0]}HcQ^', "SeI0#xExq^=0ZrB", 'r(WbM>etGD0gN"]"D:;xMcu=v}Bdhn7Kb{KF4QotAZ9EUaW@', "O}Io;IH*lU;1XaXDc3W5o@_ebB[~`5MKZR|u8M2#gOT:2", "*HW5R%)=Tpdo}cn4WT", "=bgW(OT", '>UDu:Y%38E^MF@%=v~CHgw(+];HF&INDgef,"3O0feH3[n<Di.OoE', 'P … [truncated]
-       YP(PP[DP[13]] = DP[1], PP[DP[16]] = [function() {
+     Fe(ie = {}, Ae = ["7G8.+7@]`nZJ8S@3", "YnUVcVssa8sx$=hg07z`eifXJNGT2VV;.fw", "BXjp2PKPa~4734(3,D;iBcH(:pBxbh*0&@m[Jxm", "ok}k]7bBAqwVWKm(MeSkjZ.Hg~FLC4tOcJ$d$Z,jgyYn2SG{$m", "zvrdr+8Q4J", "2rz+vbWY", "(y7v%fl)n]VyaCE{ZUT+k^p]h", "6w^BS!oHG@B]FK;I", "8aiCXx?sqWU3?Db{|vbdcOq:1] … [truncated]
+       Fe(ee[Se[4]] = Se[0], ee[Se[7]] = [function() {
```

#### 2666. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20302` → after: `L19963`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19963) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L19963) · [Before (L20302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L20302)

```diff
-       }], PP[DP[14]] = DP[18], PP[DP[0]] = []);
+       }], ee[Se[1]] = Se[11], ee[Se[5]] = []);
```

#### 2667. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20304` → after: `L19965`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19965) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L19965) · [Before (L20304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L20304)

```diff
-         YP(PP[DP[14]] = Object, PP[DP[0]][DP[26]]("".__proto__.constructor.name))
+         Fe(ee[Se[1]] = Object, ee[Se[5]][Se[18]]("".__proto__.constructor.name))
```

#### 2668. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20306-L20309` → after: `L19967-L19970`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19967) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19967-L19970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L19967-L19970) · [Before (L20306-L20309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L20306-L20309)

```diff
-       PP: for (PP[DP[15]] = DP[1]; PP[DP[15]] < PP[DP[16]][DP[13]]; PP[DP[15]]++) try {
-         for (PP[DP[14]] = PP[DP[16]][PP[DP[15]]](), PP[-DP[8]] = DP[1]; PP[-DP[8]] < PP[DP[0]][DP[13]]; PP[-DP[8]]++)
-           if (typeof PP[DP[14]][PP[DP[0]][PP[-DP[8]]]] === DP[17]) continue PP;
-         return PP[DP[14]]
+       ee: for (ee[Se[6]] = Se[0]; ee[Se[6]] < ee[Se[7]][Se[4]]; ee[Se[6]]++) try {
+         for (ee[Se[1]] = ee[Se[7]][ee[Se[6]]](), ee[-Se[8]] = Se[0]; ee[-Se[8]] < ee[Se[5]][Se[4]]; ee[-Se[8]]++)
+           if (typeof ee[Se[1]][ee[Se[5]][ee[-Se[8]]]] === Se[9]) continue ee;
+         return ee[Se[1]]
```

#### 2669. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20311-L20313` → after: `L19972-L19974`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19972) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19972-L19974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L19972-L19974) · [Before (L20311-L20313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L20311-L20313)

```diff
-       return PP[DP[14]] || this
-     }() || {}, OP = mP.TextDecoder, rP = mP.Uint8Array, XP = mP.Ig, oP = mP.String || String, NP = mP.Array || Array, cP = function(...PP) {
-       return YP(PP[DP[13]] = DP[1], PP[-DP[27]] = new NP(128), PP[-DP[28]] = oP[DP[24]] || oP.fromCharCode, PP[DP[0]] = []),
+       return ee[Se[1]] || this
+     }() || {}, ze = Be.TextDecoder, Le = Be.Uint8Array, Te = Be.AK, Ue = Be.String || String, qe = Be.Array || Array, Je = function(...ee) {
+       return Fe(ee[Se[4]] = Se[0], ee[Se[19]] = new qe(Se[38]), ee[-Se[20]] = Ue[Se[16]] || Ue.fromCharCode, ee[-Se[10]] = []),
```

#### 2670. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20315-L20316` → after: `L19976-L19977`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19976) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19976-L19977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L19976-L19977) · [Before (L20315-L20316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L20315-L20316)

```diff
-           for (YP(JP[DP[13]] = DP[2], JP[DP[22]] = DP[18], JP[-DP[21]] = DP[18], JP[DP[20]] = JP[DP[1]][DP[13]], PP[DP[0]][DP[13]] = DP[1]), JP[DP[19]] = DP[1]; JP[DP[19]] < JP[DP[20]];) YP(JP[-DP[21]] = JP[DP[1]][JP[DP[19]]++], JP[-DP[21]] <= 127 ? JP[DP[22]] = JP[-DP[21]] : JP[ … [truncated]
-           return PP[DP[0]].join("")
+           for (Fe(Qe[Se[4]] = Se[1], Qe[Se[1]] = Se[11], Qe[Se[13]] = Se[11], Qe[Se[12]] = Qe[Se[0]][Se[4]], ee[-Se[10]][Se[4]] = Se[0]), Qe[Se[6]] = Se[0]; Qe[Se[6]] < Qe[Se[12]];) Fe(Qe[Se[13]] = Qe[Se[0]][Qe[Se[6]]++], Qe[Se[13]] <= 127 ? Qe[Se[1]] = Qe[Se[13]] : Qe[Se[13]] <= … [truncated]
+           return ee[-Se[10]].join("")
```

#### 2671. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20319-L20332` → after: `L19980`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19980) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L19980) · [Before (L20319-L20332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L20319-L20332)

```diff
-       if ([][DP[13]] = DP[1], TP(DP[49]) in aP && function(...PP) {
-           YP(PP[DP[13]] = DP[1], PP[DP[14]] = function(...JP) {
-             return JP[DP[13]] = DP[0], PP[DP[10]]({}, JP[DP[1]], JP[DP[2]])
-           }, PP[DP[10]] = function(...JP) {
-             if (YP(JP[DP[13]] = DP[29], JP[-DP[30]] = {}), JP[DP[1]][JP[DP[2]] + JP[DP[0]]] !== DP[18]) return JP[DP[1]][JP[DP[2]] + JP[DP[0]]];
-             if (JP[DP[2]] === JP[DP[0]]) return DP[33];
-             for (JP[DP[16]] = DP[1]; JP[DP[16]] < JP[DP[2]].length; JP[DP[16]]++) JP[-DP[30]][JP[DP[2]][JP[DP[16]]]] === DP[18] && (JP[-DP[30]][JP[DP[2]][JP[DP[16]]]] = DP[1]), JP[-DP[30]][JP[DP[0]][JP[DP[16]]]] === DP[18] && (JP[-DP[30]][JP[DP[0]][JP[DP[16]]]] = DP[1]), YP(JP[-D … [truncated]
-             for (JP[-DP[31]] in JP[-DP[30]])
-               if (JP[-DP[30]][JP[-DP[31]]] !== DP[1]) return JP[DP[1]][JP[DP[2]] + JP[DP[0]]] = DP[32], DP[32];
-             for (JP[DP[8]] = DP[2]; JP[DP[8]] < JP[DP[2]].length; JP[DP[8]]++)
-               if (PP[DP[10]](JP[DP[1]], JP[DP[2]].substr(DP[1], JP[DP[8]]), JP[DP[0]].substr(DP[1], JP[DP[8]])) && PP[DP[10]](JP[DP[1]], JP[DP[2]].substr(JP[DP[8]]), JP[DP[0]].substr(JP[DP[8]])) || PP[DP[10]](JP[DP[1]], JP[DP[2]].substr(DP[1], JP[DP[8]]), JP[DP[0]].substr(JP[DP[0 … [truncated]
-             return JP[DP[1]][JP[DP[2]] + JP[DP[0]]] = DP[32], DP[32]
-           }, console.log(PP[DP[14]]))
-         }(), DP[33]) {
+       if (Se[26]) {
```

#### 2672. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20334-L20336` → after: `L19982-L19984`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19982) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19982-L19984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L19982-L19984) · [Before (L20334-L20336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L20334-L20336)

```diff
-           for (YP(PP[DP[13]] = DP[2], PP[DP[22]] = 'JvYuPbxiS}V>s4T?D6/a~nN%|{yKz1rB;*:=G`ZcFmHC2Q58dXI+Rj.]eqlow^Lt"#f,!ph[kWEO<M&(gA)$@3_907U', PP[DP[34]] = "" + (PP[DP[1]] || ""), PP[-DP[35]] = PP[DP[34]].length, PP[DP[19]] = [], PP[-DP[37]] = DP[1], PP[DP[8]] = DP[1], PP[DP[7 … [truncated]
-             if (PP[DP[6]] = PP[DP[22]].indexOf(PP[DP[34]][PP[DP[11]]]), PP[DP[6]] !== -DP[2])
-               if (PP[DP[7]] < DP[1]) PP[DP[7]] = PP[DP[6]];
+           for (Fe(ee[Se[4]] = Se[1], ee[Se[28]] = '}VnCBgjoScIm({`Ra4E[.py$K,#W<1LJQ/sbH_Mk&@l5Pxq8~zTf=X76NDh+G?^9Z|]>OF)!d%*wYevur03Ui;"A2:t', ee[Se[5]] = "" + (ee[Se[0]] || ""), ee[Se[12]] = ee[Se[5]].length, ee[-Se[5]] = [], ee[Se[32]] = Se[0], ee[Se[33]] = Se[0], ee[-Se[30]] … [truncated]
+             if (ee[Se[29]] = ee[Se[28]].indexOf(ee[Se[5]][ee[Se[27]]]), ee[Se[29]] !== -Se[1])
+               if (ee[-Se[30]] < Se[0]) ee[-Se[30]] = ee[Se[29]];
```

#### 2673. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20338` → after: `L19986`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19986) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L19986) · [Before (L20338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L20338)

```diff
-                 YP(PP[DP[7]] += PP[DP[6]] * DP[36], PP[-DP[37]] |= PP[DP[7]] << PP[DP[8]], PP[DP[8]] += (PP[DP[7]] & DP[38]) > DP[39] ? DP[40] : DP[41]);
+                 Fe(ee[-Se[30]] += ee[Se[29]] * Se[31], ee[Se[32]] |= ee[-Se[30]] << ee[Se[33]], ee[Se[33]] += (ee[-Se[30]] & Se[34]) > Se[35] ? Se[36] : Se[37]);
```

#### 2674. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20340-L20343` → after: `L19988-L19991`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19988) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19988-L19991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L19988-L19991) · [Before (L20340-L20343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L20340-L20343)

```diff
-                   YP(PP[DP[19]].push(PP[-DP[37]] & DP[12]), PP[-DP[37]] >>= DP[11], PP[DP[8]] -= DP[11])
-                 } while (PP[DP[8]] > DP[7]);
-                 PP[DP[7]] = -DP[2]
-               } return PP[DP[7]] > -DP[2] && PP[DP[19]].push((PP[-DP[37]] | PP[DP[7]] << PP[DP[8]]) & DP[12]), hP(PP[DP[19]])
+                   Fe(ee[-Se[5]].push(ee[Se[32]] & Se[3]), ee[Se[32]] >>= Se[2], ee[Se[33]] -= Se[2])
+                 } while (ee[Se[33]] > Se[10]);
+                 ee[-Se[30]] = -Se[1]
+               } return ee[-Se[30]] > -Se[1] && ee[-Se[5]].push((ee[Se[32]] | ee[-Se[30]] << ee[Se[33]]) & Se[3]), Ge(ee[-Se[5]])
```

#### 2675. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20347` → after: `L19995`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19995) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L19995) · [Before (L20347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L20347)

```diff
-           return JP[DP[13]] = DP[2], typeof jP[JP[DP[1]]] === DP[17] ? jP[JP[DP[1]]] = PP(vP[JP[DP[1]]]) : jP[JP[DP[1]]]
+           return Qe[Se[4]] = Se[1], typeof ie[Qe[Se[0]]] === Se[9] ? ie[Qe[Se[0]]] = ee(Ae[Qe[Se[0]]]) : ie[Qe[Se[0]]]
```

#### 2676. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20349-L20353` → after: `L19997-L19999`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R19997) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L19997-L19999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L19997-L19999) · [Before (L20349-L20353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L20349-L20353)

```diff
-         let RP = DP[32];
-         YP(setInterval(((...PP) => {
-           if (PP[DP[13]] = DP[1], TP(DP[39]) + "W" in aP && function(...PP) {
-               PP[DP[13]] = DP[1]
-             }(), !RP && (DP[1], xP[DP[3]])()) {
+         let je = Se[22];
+         Fe(setInterval((() => {
+           if (!je && (0, Pe.i)()) {
```

#### 2677. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20355-L20357` → after: `L20001-L20003`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20001) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20001-L20003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L20001-L20003) · [Before (L20355-L20357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L20355-L20357)

```diff
-               for (YP(PP[DP[13]] = DP[2], PP[-DP[53]] = 'q4ncoFkAaGIXgz,R%iBmZC<>1_e5SKH#wb?N}s[jV~2p"7M|)PuW&f`:xT@l.6$9dhQD;J+^](vEY0O*y!=rt83/UL{', PP[DP[52]] = "" + (PP[DP[1]] || ""), PP[DP[14]] = PP[DP[52]].length, PP[DP[57]] = [], PP[DP[15]] = DP[1], PP[DP[56]] = DP[1], PP[ … [truncated]
-                 if (PP[DP[54]] = PP[-DP[53]].indexOf(PP[DP[52]][PP[DP[3]]]), PP[DP[54]] !== -DP[2])
-                   if (PP[-DP[55]] < DP[1]) PP[-DP[55]] = PP[DP[54]];
+               for (Fe(ee[Se[4]] = Se[1], ee[Se[28]] = 'Cc4IQ~,NpJB.[g?5<6THDA$/0f!_"hO{F1yis82]m&EaZjR;=w9qxXoSkM%Pv(#*Yt+lu`:z@e|W}^K>7)nrbGdULV3', ee[Se[38]] = "" + (ee[Se[0]] || ""), ee[Se[12]] = ee[Se[38]].length, ee[Se[41]] = [], ee[Se[32]] = Se[0], ee[Se[15]] = Se[0], ee[Se … [truncated]
+                 if (ee[Se[39]] = ee[Se[28]].indexOf(ee[Se[38]][ee[Se[27]]]), ee[Se[39]] !== -Se[1])
+                   if (ee[Se[40]] < Se[0]) ee[Se[40]] = ee[Se[39]];
```

#### 2678. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20359` → after: `L20005`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20005) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L20005) · [Before (L20359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L20359)

```diff
-                     YP(PP[-DP[55]] += PP[DP[54]] * DP[36], PP[DP[15]] |= PP[-DP[55]] << PP[DP[56]], PP[DP[56]] += (PP[-DP[55]] & DP[38]) > DP[39] ? DP[40] : DP[41]);
+                     Fe(ee[Se[40]] += ee[Se[39]] * Se[31], ee[Se[32]] |= ee[Se[40]] << ee[Se[15]], ee[Se[15]] += (ee[Se[40]] & Se[34]) > Se[35] ? Se[36] : Se[37]);
```

#### 2679. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20361-L20368` → after: `L20007-L20010`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20007) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20007-L20010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L20007-L20010) · [Before (L20361-L20368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L20361-L20368)

```diff
-                       YP(PP[DP[57]].push(PP[DP[15]] & DP[12]), PP[DP[15]] >>= DP[11], PP[DP[56]] -= DP[11])
-                     } while (PP[DP[56]] > DP[7]);
-                     PP[-DP[55]] = -DP[2]
-                   } return PP[-DP[55]] > -DP[2] && PP[DP[57]].push((PP[DP[15]] | PP[-DP[55]] << PP[DP[56]]) & DP[12]), hP(PP[DP[57]])
-             }
- 
-             function AP(...PP) {
-               return PP[DP[13]] = DP[2], typeof jP[PP[DP[1]]] === DP[17] ? jP[PP[DP[1]]] = JP(vP[PP[DP[1]]]) : jP[PP[DP[1]]]
+                       Fe(ee[Se[41]].push(ee[Se[32]] & Se[3]), ee[Se[32]] >>= Se[2], ee[Se[15]] -= Se[2])
+                     } while (ee[Se[15]] > Se[10]);
+                     ee[Se[40]] = -Se[1]
+                   } return ee[Se[40]] > -Se[1] && ee[Se[41]].push((ee[Se[32]] | ee[Se[40]] << ee[Se[15]]) & Se[3]), Ge(ee[Se[41]])
```

#### 2680. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20372-L20383` → after: `L20014`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20014) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L20014) · [Before (L20372-L20383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L20372-L20383)

```diff
-               YP(PP[DP[13]] = DP[1], PP[DP[22]] = function(...JP) {
-                 return JP[DP[13]] = DP[0], PP[DP[16]]({}, JP[DP[1]], JP[DP[2]])
-               }, PP[DP[16]] = function(...JP) {
-                 if (YP(JP[DP[13]] = DP[29], JP[DP[59]] = {}), JP[DP[1]][JP[DP[2]] + JP[DP[0]]] !== DP[18]) return JP[DP[1]][JP[DP[2]] + JP[DP[0]]];
-                 if (JP[DP[2]] === JP[DP[0]]) return DP[33];
-                 for (JP[DP[58]] = DP[1]; JP[DP[58]] < JP[DP[2]].length; JP[DP[58]]++) JP[DP[59]][JP[DP[2]][JP[DP[58]]]] === DP[18] && (JP[DP[59]][JP[DP[2]][JP[DP[58]]]] = DP[1]), JP[DP[59]][JP[DP[0]][JP[DP[58]]]] === DP[18] && (JP[DP[59]][JP[DP[0]][JP[DP[58]]]] = DP[1]), YP(JP[DP … [truncated]
-                 for (JP[DP[60]] in JP[DP[59]])
-                   if (JP[DP[59]][JP[DP[60]]] !== DP[1]) return JP[DP[1]][JP[DP[2]] + JP[DP[0]]] = DP[32], DP[32];
-                 for (JP[-DP[59]] = DP[2]; JP[-DP[59]] < JP[DP[2]].length; JP[-DP[59]]++)
-                   if (PP[DP[16]](JP[DP[1]], JP[DP[2]].substr(DP[1], JP[-DP[59]]), JP[DP[0]].substr(DP[1], JP[-DP[59]])) && PP[DP[16]](JP[DP[1]], JP[DP[2]].substr(JP[-DP[59]]), JP[DP[0]].substr(JP[-DP[59]])) || PP[DP[16]](JP[DP[1]], JP[DP[2]].substr(DP[1], JP[-DP[59]]), JP[DP[0]]. … [truncated]
-                 return JP[DP[1]][JP[DP[2]] + JP[DP[0]]] = DP[32], DP[32]
-               }, console.log(PP[DP[22]]))
+               return Qe[Se[4]] = Se[1], typeof ie[Qe[Se[0]]] === Se[9] ? ie[Qe[Se[0]]] = ee(Ae[Qe[Se[0]]]) : ie[Qe[Se[0]]]
```

#### 2681. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20387` → after: `L20017`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20017) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L20017) · [Before (L20387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L20387)

```diff
-               [AP(99) + "m2"]: AP(100)
+               [Qe(93) + "m2"]: Qe(94)
```

#### 2682. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20389` → after: `L20019`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20019) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L20019) · [Before (L20389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L20389)

```diff
-             YP(RP = DP[33], (DP[1], LP[AP(DP[50])])(HP.dj, sP))
+             Fe(je = Se[26], (0, me[Qe(95)])(pe.ej, le))
```

#### 2683. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20391-L20414` → after: `L20021-L20022`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20021) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20021-L20022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L20021-L20022) · [Before (L20391-L20414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L20391-L20414)

```diff
-         }), 6682), (DP[1], LP[JP(102) + JP(103)])(((...PP) => {
-           PP[DP[13]] = DP[1], JP(104) in aP && function(...PP) {
-             function RP(PP) {
-               var JP, RP, AP, fP, sP, SP, GP, lP = '~ODdgkEJF1s8#6:qHuZ9aj/vK={x?%+P!"Lei2nz^;[,mylA_Q7f)WGB]}bV5@U`tSr$X*|oR&c.w<>3N(4hCIMYTp0';
-               for (YP(JP = "" + (PP || ""), RP = JP.length, AP = [], fP = DP[1], sP = DP[1], SP = -DP[2]), GP = DP[1]; GP < RP; GP++) {
-                 var wP = lP.indexOf(JP[GP]);
-                 if (wP !== -DP[2])
-                   if (SP < DP[1]) SP = wP;
-                   else {
-                     YP(SP += wP * DP[36], fP |= SP << sP, sP += (SP & DP[38]) > DP[39] ? DP[40] : DP[41]);
-                     do {
-                       YP(AP.push(fP & DP[12]), fP >>= DP[11], sP -= DP[11])
-                     } while (sP > DP[7]);
-                     SP = -DP[2]
-                   }
-               }
- ... (8 more removed lines; see GitHub link above)
+         }), 16963), (0, me[he(96) + Qe(97)])((() => {
+           je = Se[22]
```

#### 2684. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20418-L20430` → after: `L20026-L20038`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20026) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20026-L20038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L20026-L20038) · [Before (L20418-L20430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L20418-L20430)

```diff
-     var iP, WP, mP, OP, rP, XP, oP, NP, cP, FP = RP(42064),
-       kP = RP(42070),
-       qP = RP(41224),
-       eP = RP(41229),
-       dP = RP(41207),
-       KP = RP(42386),
-       BP = RP(5319),
-       QP = RP(5324),
-       CP = RP(41117),
-       MP = RP(41079),
-       UP = RP(41139),
-       tP = RP(41131);
-     class bP extends FP.e {
+     var ge, te, Be, ze, Le, Te, Ue, qe, Je, We = je(41994),
+       Ce = je(41996),
+       ye = je(41177),
+       Ie = je(41183),
+       He = je(41170),
+       se = je(42338),
+       be = je(5312),
+       de = je(5315),
+       ke = je(41080),
+       Oe = je(41032),
+       Xe = je(41099),
+       xe = je(41087);
+     class Ee extends We.c {
```

#### 2685. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20435` → after: `L20043`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20043) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L20043) · [Before (L20435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L20435)

```diff
-           Rp: RP,
+           KN: je,
```

#### 2686. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20442` → after: `L20050`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20050) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L20050) · [Before (L20442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L20442)

```diff
-           } = fP[sP], SP = BP.c.getTexture(`${JP}${sP}_Atlas`, QP.k.LIFEFORM_ATLAS).url, {
+           } = Me[ae], Re = be.d.getTexture(`${Qe}${ae}_Atlas`, de.k.LIFEFORM_ATLAS).url, {
```

#### 2687. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20444-L20446` → after: `L20052-L20054`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20052) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20052-L20054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L20052-L20054) · [Before (L20444-L20446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L20444-L20446)

```diff
-           } = (0, CP.d)({
-             name: `${JP}${sP}SpriteSheet`,
-             Rp: RP,
+           } = (0, ke.c)({
+             name: `${Qe}${ae}SpriteSheet`,
+             KN: je,
```

#### 2688. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20448` → after: `L20056`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20056) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L20056) · [Before (L20448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L20448)

```diff
-               transparencyMode: MP.d.MATERIAL_ALPHATEST,
+               transparencyMode: Oe.e.MATERIAL_ALPHATEST,
```

#### 2689. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20454` → after: `L20062`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20062) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L20062) · [Before (L20454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L20454)

```diff
-                 samplingMode: UP.d.nearestNearestMipLinear,
+                 samplingMode: Xe.h.nearestNearestMipLinear,
```

#### 2690. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20463` → after: `L20071`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20071) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L20071) · [Before (L20463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L20463)

```diff
-               (0, kP.e)(JP, PP, 1, 1), (0, tP.s)(JP, qP.e), (0, eP.b)(JP, (0, xP.h)().og), (0, dP.e)(JP), (0, tP.O)(JP)
+               (0, Ce.c)(Qe, ee, 1, 1), (0, xe.p)(Qe, ye.d), (0, Ie.b)(Qe, (0, Pe.i)().CK), (0, He.c)(Qe), (0, xe.N)(Qe)
```

#### 2691. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20471-L20472` → after: `L20079-L20080`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20079) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20079-L20080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L20079-L20080) · [Before (L20471-L20472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L20471-L20472)

```diff
-         const AP = (0, KP.e)(JP, RP);
-         if (!AP) return void console.error(`No texture metadata found for variation "${RP}" of mob type "${JP}"`);
+         const le = (0, se.c)(Qe, je);
+         if (!le) return void console.error(`No texture metadata found for variation "${je}" of mob type "${Qe}"`);
```

#### 2692. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20488` → after: `L20096`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20096) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L20096) · [Before (L20488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L20488)

```diff
-     const VP = [240, 0, 1, "h", 201, 9, "i", "g", "e", 47, 160, 8, 255, "length", "f", "d", 140, "undefined", void 0, 2, "c", 133, 63, 6, "fromCodePoint", 7, 12, "push", 116, 91, 8191, 88, 13, 14, "b", 37, 218, 112, 3, 69, "a", 89, 4, !1, 57, 22, 5, !0, 125, 105, 185, 209, null,  … [truncated]
+     const Ve = [2, 0, 1, "h", 51, "a", "i", 111, 117, 221, "d", 8, 255, "length", "undefined", void 0, 4, 3, 126, 63, 6, "fromCodePoint", 7, 12, "push", 74, 53, 89, 91, "e", 185, 8191, 88, 13, 14, 241, !0, 127, 128, !1];
```

#### 2693. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20490-L20494` → after: `L20098-L20102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20098) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20098-L20102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L20098-L20102) · [Before (L20490-L20494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L20490-L20494)

```diff
-     function EP(PP) {
-       return typeof iP[PP] === VP[17] ? iP[PP] = function(...PP) {
-         for (JJ(PP[VP[13]] = VP[2], PP[-VP[5]] = '@.%^u(+=pB1O_!ci;?"hv{8zK,PL7>jZAY]3nG6RX&2[wt9x5<mM/NrdbJW:S`g}HIfQeEk|aC4DqF0oV#l*)Uy~s$T', PP[-VP[0]] = "" + (PP[VP[1]] || ""), PP[VP[4]] = PP[-VP[0]].length, PP[VP[10]] = [], PP[VP[8]] = VP[1], PP[VP[9]] = VP[1], PP[VP[7]] = - … [truncated]
-           if (PP[VP[6]] = PP[-VP[5]].indexOf(PP[-VP[0]][PP[VP[3]]]), PP[VP[6]] !== -VP[2])
-             if (PP[VP[7]] < VP[1]) PP[VP[7]] = PP[VP[6]];
+     function ue(...ee) {
+       return ee[Ve[13]] = Ve[2], typeof ge[ee[Ve[1]]] === Ve[14] ? ge[ee[Ve[1]]] = function(...ee) {
+         for (De(ee[Ve[13]] = Ve[2], ee[Ve[5]] = '3/Rn[oK)M9Ndp_E6YSC"^bcxGj7WB;&LywZr0$f?HvOUF>D84~X{<te%Q5J]P|sVhT1=#.mI}i!,2kq*(gA`+@:uzal', ee[Ve[0]] = "" + (ee[Ve[1]] || ""), ee[-Ve[4]] = ee[Ve[0]].length, ee[Ve[10]] = [], ee[-Ve[8]] = Ve[1], ee[-Ve[9]] = Ve[1], ee[-Ve[7]] =  … [truncated]
+           if (ee[Ve[6]] = ee[Ve[5]].indexOf(ee[Ve[0]][ee[Ve[3]]]), ee[Ve[6]] !== -Ve[2])
+             if (ee[-Ve[7]] < Ve[1]) ee[-Ve[7]] = ee[Ve[6]];
```

#### 2694. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20496` → after: `L20104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L20104) · [Before (L20496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L20496)

```diff
-               JJ(PP[VP[7]] += PP[VP[6]] * VP[29], PP[VP[8]] |= PP[VP[7]] << PP[VP[9]], PP[VP[9]] += (PP[VP[7]] & VP[30]) > VP[31] ? VP[32] : VP[33]);
+               De(ee[-Ve[7]] += ee[Ve[6]] * Ve[28], ee[-Ve[8]] |= ee[-Ve[7]] << ee[-Ve[9]], ee[-Ve[9]] += (ee[-Ve[7]] & Ve[31]) > Ve[32] ? Ve[33] : Ve[34]);
```

#### 2695. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20498-L20502` → after: `L20106-L20110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20106-L20110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L20106-L20110) · [Before (L20498-L20502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L20498-L20502)

```diff
-                 JJ(PP[VP[10]].push(PP[VP[8]] & VP[12]), PP[VP[8]] >>= VP[11], PP[VP[9]] -= VP[11])
-               } while (PP[VP[9]] > VP[25]);
-               PP[VP[7]] = -VP[2]
-             } return PP[VP[7]] > -VP[2] && PP[VP[10]].push((PP[VP[8]] | PP[VP[7]] << PP[VP[9]]) & VP[12]), uP(PP[VP[10]])
-       }(WP[PP]) : iP[PP]
+                 De(ee[Ve[10]].push(ee[-Ve[8]] & Ve[12]), ee[-Ve[8]] >>= Ve[11], ee[-Ve[9]] -= Ve[11])
+               } while (ee[-Ve[9]] > Ve[22]);
+               ee[-Ve[7]] = -Ve[2]
+             } return ee[-Ve[7]] > -Ve[2] && ee[Ve[10]].push((ee[-Ve[8]] | ee[-Ve[7]] << ee[-Ve[9]]) & Ve[12]), Ze(ee[Ve[10]])
+       }(te[ee[Ve[1]]]) : ge[ee[Ve[1]]]
```

#### 2696. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20506` → after: `L20114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L20114) · [Before (L20506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L20506)

```diff
-       return PP[VP[13]] = VP[2], typeof OP !== VP[17] && OP ? (new OP).decode(new rP(PP[VP[1]])) : typeof XP !== VP[17] && XP ? XP.from(PP[VP[1]]).toString("utf-8") : cP(PP[VP[1]])
+       return ee[Ve[13]] = Ve[2], typeof ze !== Ve[14] && ze ? (new ze).decode(new Le(ee[Ve[1]])) : typeof Te !== Ve[14] && Te ? Te.from(ee[Ve[1]]).toString("utf-8") : Je(ee[Ve[1]])
```

#### 2697. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20514-L20515` → after: `L20120-L20121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20120-L20121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L20120-L20121) · [Before (L20514-L20515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L20514-L20515)

```diff
-     JJ(iP = {}, WP = ['dv|/baPK<SIN;i%[gC6Z+mh#A"SchcJ>F?fp', 'JMlp8E&!H"ilUu~]geEu', "1}bMYVZ&3HAIZ%b20Cn>ogI!x{~kSK)Xqb>qK:g%=", 'X4U|ua*.Lc)QViU7+48u"', "G4uF&3Nz&ce,EKMX<M?+Fnz#(!xZg<M]Z]^", "Ir&r]0U36HIbLP8LbgTAc5)WuH}C)Kk6._,L,/q]#By>hcSz*t.", "Y>?D(nxUZ{:fFu2,:|Rq;d+jt{;jv … [truncated]
-       JJ(PP[VP[13]] = VP[1], PP[VP[15]] = [function() {
+     De(ge = {}, te = ['T#+I7`{,r"hQ<`sS?n|NY0CR', "c^+75};83bT(D_@Bi>2t;Il:]S3qu`Ij", "JH9e?AwrO]5)1_}C:SZyq2L5:J`km_3&a]c9", 'X9w&T0Wg="STt}ff9VMe%mm#S6{G~YKG,St)', 'hB"}6`.xLbL*_o', "G;l{Y0E0oh_&|0_WYHh9ds5/TC", "2TpLy<pM<e=M[`nUcIA;mg3", 'W#Y{$@b.r"Ji+(aBE69K|ZL"2TGWj}hGv#.L2s … [truncated]
+       var ee, Qe, je, le = [function() {
```

#### 2698. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20523` → after: `L20129-L20130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20129-L20130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L20129-L20130) · [Before (L20523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L20523)

```diff
-       }], PP[VP[8]] = VP[18], PP[VP[14]] = []);
+       }];
+       De(ee = void 0, Qe = []);
```

#### 2699. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20525` → after: `L20132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L20132) · [Before (L20525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L20525)

```diff
-         JJ(PP[VP[8]] = Object, PP[VP[14]][VP[27]]("".__proto__.constructor.name))
+         De(ee = Object, Qe[Ve[24]]("".__proto__.constructor.name))
```

#### 2700. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20527-L20530` → after: `L20134-L20138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20134-L20138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L20134-L20138) · [Before (L20527-L20530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L20527-L20530)

```diff
-       PP: for (PP[VP[7]] = VP[1]; PP[VP[7]] < PP[VP[15]][VP[13]]; PP[VP[7]]++) try {
-         for (PP[VP[8]] = PP[VP[15]][PP[VP[7]]](), PP[-VP[16]] = VP[1]; PP[-VP[16]] < PP[VP[14]][VP[13]]; PP[-VP[16]]++)
-           if (typeof PP[VP[8]][PP[VP[14]][PP[-VP[16]]]] === VP[17]) continue PP;
-         return PP[VP[8]]
+       ee: for (je = Ve[1]; je < le[Ve[13]]; je++) try {
+         var Me;
+         for (ee = le[je](), Me = Ve[1]; Me < Qe[Ve[13]]; Me++)
+           if (typeof ee[Qe[Me]] === Ve[14]) continue ee;
+         return ee
```

#### 2701. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20532-L20534` → after: `L20140-L20143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20140-L20143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L20140-L20143) · [Before (L20532-L20534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L20532-L20534)

```diff
-       return PP[VP[8]] || this
-     }() || {}, OP = mP.TextDecoder, rP = mP.Uint8Array, XP = mP.Ig, oP = mP.String || String, NP = mP.Array || Array, cP = function(...PP) {
-       return JJ(PP[VP[13]] = VP[1], PP[VP[28]] = new NP(VP[59]), PP[VP[20]] = oP[VP[24]] || oP.fromCharCode, PP[VP[19]] = []),
+       return ee || this
+     }() || {}, ze = Be.TextDecoder, Le = Be.Uint8Array, Te = Be.AK, Ue = Be.String || String, qe = Be.Array || Array, Je = function() {
+       var ee, Qe, je = new qe(Ve[38]);
+       return De(ee = Ue[Ve[21]] || Ue.fromCharCode, Qe = []),
```

#### 2702. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20536-L20607` → after: `L20145-L20146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20145-L20146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L20145-L20146) · [Before (L20536-L20607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L20536-L20607)

```diff
-           for (JJ(JP[VP[13]] = VP[2], JP[VP[2]] = VP[18], JP[VP[19]] = VP[18], JP[VP[20]] = JP[VP[1]][VP[13]], PP[VP[19]][VP[13]] = VP[1]), JP[VP[21]] = VP[1]; JP[VP[21]] < JP[VP[20]];) JJ(JP[VP[19]] = JP[VP[1]][JP[VP[21]]++], JP[VP[19]] <= VP[57] ? JP[VP[2]] = JP[VP[19]] : JP[VP … [truncated]
-           return PP[VP[19]].join("")
-         }
-     }()), EP(117) in PJ && function(...PP) {
-       function JP(PP) {
-         var JP, RP, AP, fP, sP, SP, GP, lP = 'R}9{G]yT[wW)~lain>gr5#Hhep_JBQ43^vFPs.%D8xVZIMf,@Y:u(z/L$U!*1S?AK26mb&<0dj=E|oX7`+kN;"cCtOq';
-         for (JJ(JP = "" + (PP || ""), RP = JP.length, AP = [], fP = VP[1], sP = VP[1], SP = -VP[2]), GP = VP[1]; GP < RP; GP++) {
-           var wP = lP.indexOf(JP[GP]);
-           if (wP !== -VP[2])
-             if (SP < VP[1]) SP = wP;
-             else {
-               JJ(SP += wP * VP[29], fP |= SP << sP, sP += (SP & VP[30]) > VP[31] ? VP[32] : VP[33]);
-               do {
-                 JJ(AP.push(fP & VP[12]), fP >>= VP[11], sP -= VP[11])
-               } while (sP > VP[25]);
-               SP = -VP[2]
- ... (56 more removed lines; see GitHub link above)
+           for (De(le[Ve[13]] = Ve[2], le[Ve[5]] = Ve[15], le[Ve[18]] = Ve[15], le[Ve[17]] = le[Ve[1]][Ve[13]], Qe[Ve[13]] = Ve[1]), le[Ve[16]] = Ve[1]; le[Ve[16]] < le[Ve[17]];) De(le[Ve[18]] = le[Ve[1]][le[Ve[16]]++], le[Ve[18]] <= Ve[37] ? le[Ve[5]] = le[Ve[18]] : le[Ve[18]] <= … [truncated]
+           return Qe.join("")
```

#### 2703. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20609-L20610` → after: `L20148-L20150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20148-L20150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L20148-L20150) · [Before (L20609-L20610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L20609-L20610)

```diff
-         EP(126) + "R" in PJ && RP();
-         let AP = VP[43];
+     }()), (() => {
+       if (Ve[36]) {
+         let ee = Ve[39];
```

#### 2704. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20612` → after: `L20152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L20152) · [Before (L20612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L20612)

```diff
-           if (!AP && (0, xP[VP[3]])()) {
+           if (!ee && (0, Pe[Ve[6]])()) {
```

#### 2705. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20614-L20616` → after: `L20154-L20156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20154) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20154-L20156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L20154-L20156) · [Before (L20614-L20616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L20614-L20616)

```diff
-               for (JJ(PP[VP[13]] = VP[2], PP[VP[2]] = 'mQ96%rMe1Tu"Ef?,is4phn[vlBbF<_AU*wLH8@)>~gaKc/|yN`.z:tS{^}Dx=XY0&(5W2+OVqC;!$ZPj]3#7odJGkIR', PP[VP[19]] = "" + (PP[VP[1]] || ""), PP[VP[20]] = PP[VP[19]].length, PP[VP[5]] = [], PP[VP[46]] = VP[1], PP[-VP[56]] = VP[1], PP[VP … [truncated]
-                 if (PP[VP[55]] = PP[VP[2]].indexOf(PP[VP[19]][PP[VP[3]]]), PP[VP[55]] !== -VP[2])
-                   if (PP[VP[25]] < VP[1]) PP[VP[25]] = PP[VP[55]];
+               for (De(ee[Ve[13]] = Ve[2], ee[-Ve[25]] = '#NQmJL%zeT![rDt5xF94}$,nwv@H*=XS^yu_&Vo.fCq~6"K2E/c:;h7b`+1M<iaYk3{08R|>IUB)Ap?sGP(Wl]OjZgd', ee[Ve[0]] = "" + (ee[Ve[1]] || ""), ee[-Ve[18]] = ee[Ve[0]].length, ee[-Ve[35]] = [], ee[Ve[29]] = Ve[1], ee[Ve[30]] = Ve[1], ee[ … [truncated]
+                 if (ee[-Ve[26]] = ee[-Ve[25]].indexOf(ee[Ve[0]][ee[Ve[11]]]), ee[-Ve[26]] !== -Ve[2])
+                   if (ee[-Ve[27]] < Ve[1]) ee[-Ve[27]] = ee[-Ve[26]];
```

#### 2706. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20618` → after: `L20158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L20158) · [Before (L20618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L20618)

```diff
-                     JJ(PP[VP[25]] += PP[VP[55]] * VP[29], PP[VP[46]] |= PP[VP[25]] << PP[-VP[56]], PP[-VP[56]] += (PP[VP[25]] & VP[30]) > VP[31] ? VP[32] : VP[33]);
+                     De(ee[-Ve[27]] += ee[-Ve[26]] * Ve[28], ee[Ve[29]] |= ee[-Ve[27]] << ee[Ve[30]], ee[Ve[30]] += (ee[-Ve[27]] & Ve[31]) > Ve[32] ? Ve[33] : Ve[34]);
```

#### 2707. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20620-L20623` → after: `L20160-L20163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20160-L20163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L20160-L20163) · [Before (L20620-L20623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L20620-L20623)

```diff
-                       JJ(PP[VP[5]].push(PP[VP[46]] & VP[12]), PP[VP[46]] >>= VP[11], PP[-VP[56]] -= VP[11])
-                     } while (PP[-VP[56]] > VP[25]);
-                     PP[VP[25]] = -VP[2]
-                   } return PP[VP[25]] > -VP[2] && PP[VP[5]].push((PP[VP[46]] | PP[VP[25]] << PP[-VP[56]]) & VP[12]), uP(PP[VP[5]])
+                       De(ee[-Ve[35]].push(ee[Ve[29]] & Ve[12]), ee[Ve[29]] >>= Ve[11], ee[Ve[30]] -= Ve[11])
+                     } while (ee[Ve[30]] > Ve[22]);
+                     ee[-Ve[27]] = -Ve[2]
+                   } return ee[-Ve[27]] > -Ve[2] && ee[-Ve[35]].push((ee[Ve[29]] | ee[-Ve[27]] << ee[Ve[30]]) & Ve[12]), Ze(ee[-Ve[35]])
```

#### 2708. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20627` → after: `L20167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20167) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L20167) · [Before (L20627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L20627)

```diff
-               return JP[VP[13]] = VP[2], typeof iP[JP[VP[1]]] === VP[17] ? iP[JP[VP[1]]] = PP(WP[JP[VP[1]]]) : iP[JP[VP[1]]]
+               return ee[Ve[13]] = Ve[2], typeof ge[ee[Ve[1]]] === Ve[14] ? ge[ee[Ve[1]]] = Qe(te[ee[Ve[1]]]) : ge[ee[Ve[1]]]
```

#### 2709. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20682-L20689` → after: `L20170-L20177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20170) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20170-L20177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L20170-L20177) · [Before (L20682-L20689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L20682-L20689)

```diff
-               [JP(VP[59])]: JP(129),
-               [JP(130)]: JP(131) + "p",
-               [JP(132) + "o"]: JP(VP[21]) + VP[14],
-               [JP(134)]: JP(135),
-               [JP(136)]: JP(137) + VP[60],
-               rb: JP(138) + JP(139),
-               [JP(VP[16])]: "2e",
-               [JP(141)]: JP(142) + JP(143)
+               [je(110)]: je(Ve[7]),
+               [je(112)]: je(113) + "p",
+               [je(114) + "o"]: je(115) + "f",
+               [je(116)]: je(Ve[8]),
+               [je(118)]: je(119) + "1",
+               rb: je(120) + je(121),
+               [je(122)]: "2e",
+               [je(123)]: je(124) + je(125)
```

#### 2710. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20691` → after: `L20179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L20179) · [Before (L20691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L20691)

```diff
-             JJ(AP = VP[47], (0, LP[JP(144)])(HP.jj, fP))
+             De(ee = Ve[36], (0, me[je(Ve[18])])(pe.jj, le))
```

#### 2711. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20693-L20694` → after: `L20181-L20182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20181) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20181-L20182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L20181-L20182) · [Before (L20693-L20694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L20693-L20694)

```diff
-         }), 19744), (0, LP[JP(145) + JP(146)])((() => {
-           AP = VP[43]
+         }), 8344), (0, me[ue(Ve[37]) + ue(Ve[38])])((() => {
+           ee = Ve[39]
```

#### 2712. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20698` → after: `L20186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L20186) · [Before (L20698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L20698)

```diff
-     var RJ = RP(766);
+     var eQ = je(735);
```

#### 2713. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20821` → after: `L20309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20309) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L20309) · [Before (L20821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L20821)

```diff
-     class fJ extends yP.e {
+     class jQ extends we.c {
```

#### 2714. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20823` → after: `L20311`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L20311) · [Before (L20823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L20823)

```diff
-         if (super(PP), PP.lifeformType !== sJ) throw new Error(`NPC Meshes are not supported for lifeform type "${PP.lifeformType}"`)
+         if (super(ee), ee.lifeformType !== lQ) throw new Error(`NPC Meshes are not supported for lifeform type "${ee.lifeformType}"`)
```

#### 2715. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20826` → after: `L20314`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20314) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L20314) · [Before (L20826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L20826)

```diff
-         const AP = (0, xP.h)().og.aU.getEntityId(PP),
+         const le = (0, Pe.i)().CK.XE.getEntityId(ee),
```

#### 2716. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20872` → after: `L20360`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20360) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L20360) · [Before (L20872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L20872)

```diff
-             super.onChangeClient(PP, JP), "ownerDbId" === PP && this.setCollarVisible(!(0, RJ.J)(JP))
+             super.onChangeClient(ee, Qe), "ownerDbId" === ee && this.setCollarVisible(!(0, eQ.F)(Qe))
```

#### 2717. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20880` → after: `L20368`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20368) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L20368) · [Before (L20880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L20880)

```diff
-         Player: yP.e,
+         Player: we.c,
```

#### 2718. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20883` → after: `L20371`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20371) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L20371) · [Before (L20883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L20883)

```diff
-       wJ = Object.fromEntries(Object.entries(AP.b).map((PP => {
+       nQ = Object.fromEntries(Object.entries(le.d).map((ee => {
```

#### 2719. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20886-L20887` → after: `L20374-L20375`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20374) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20374-L20375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L20374-L20375) · [Before (L20886-L20887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L20886-L20887)

```diff
-         const sP = (0, fP.g)(RP),
-           SP = null !== (JP = lJ[RP]) && void 0 !== JP ? JP : bP,
+         const ae = (0, Me.h)(je),
+           Re = null !== (Qe = RQ[je]) && void 0 !== Qe ? Qe : Ee,
```

#### 2720. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20901` → after: `L20389`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20389) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L20389) · [Before (L20901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L20901)

```diff
-                 atlas: null === PP.atlasTexture ? BP.c.getArmourAtlas() : BP.c.getTexture(PP.atlasTexture, QP.k.LIFEFORM_ATLAS).url,
+                 atlas: null === ee.atlasTexture ? be.d.getArmourAtlas() : be.d.getTexture(ee.atlasTexture, de.k.LIFEFORM_ATLAS).url,
```

#### 2721. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20910` → after: `L20398`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20398) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L20398) · [Before (L20910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L20910)

```diff
-           IG: GJ[AP.handler],
+           uR: aQ[le.handler],
```

#### 2722. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20916` → after: `L20404`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20404) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L20404) · [Before (L20916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L20916)

```diff
-   42046: (PP, JP, RP) => {
+   41970: (ee, Qe, je) => {
```

#### 2723. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20918` → after: `L20406`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20406) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L20406) · [Before (L20918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L20918)

```diff
-       b: () => fP
+       e: () => Me
```

#### 2724. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20920` → after: `L20408`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20408) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L20408) · [Before (L20920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L20920)

```diff
-     var AP = RP(41067);
+     var le = je(41021);
```

#### 2725. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20923` → after: `L20411`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20411) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L20411) · [Before (L20923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L20923)

```diff
-       return null !== JP && void 0 !== JP ? JP : AP.c[PP]
+       return null !== Qe && void 0 !== Qe ? Qe : le.e[ee]
```

#### 2726. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20926` → after: `L20414`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20414) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L20414) · [Before (L20926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L20926)

```diff
-   42051: (PP, JP, RP) => {
+   41976: (ee, Qe, je) => {
```

#### 2727. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20928-L20929` → after: `L20416-L20417`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20416) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20416-L20417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L20416-L20417) · [Before (L20928-L20929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L20928-L20929)

```diff
-       d: () => AP,
-       e: () => fP
+       c: () => le,
+       f: () => Me
```

#### 2728. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20937` → after: `L20425`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20425) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L20425) · [Before (L20937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L20937)

```diff
-   41201: (PP, JP, RP) => {
+   41162: (ee, Qe, je) => {
```

#### 2729. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20941-L20942` → after: `L20428-L20430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20428) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20428-L20430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L20428-L20430) · [Before (L20941-L20942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L20941-L20942)

```diff
-       g: () => HP,
-       i: () => pP
+       i: () => Ae,
+       j: () => pe,
+       m: () => Ne
```

#### 2730. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20944-L20950` → after: `L20432-L20438`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20432) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20432-L20438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L20432-L20438) · [Before (L20944-L20950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L20944-L20950)

```diff
-     var AP = RP(41131),
-       fP = RP(41252),
-       sP = RP(41229),
-       SP = RP(2951),
-       GP = RP(41207),
-       lP = RP(41224),
-       wP = RP(41055),
+     var le = je(41087),
+       Me = je(41208),
+       ae = je(41183),
+       Re = je(2913),
+       ne = je(41170),
+       Ye = je(41177),
+       re = je(40997),
```

#### 2731. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20952-L20953` → after: `L20440-L20441`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20440) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20440-L20441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L20440-L20441) · [Before (L20952-L20953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L20952-L20953)

```diff
-       gP = RP(2211),
-       jP = RP(4409);
+       Ke = je(2166),
+       ie = je(4386);
```

#### 2732. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20958` → after: `L20446`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20446) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L20446) · [Before (L20958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L20958)

```diff
-         keepTransforms: (0, SP.q)(PP),
+         keepTransforms: (0, Re.v)(ee),
```

#### 2733. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20966` → after: `L20454`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20454) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L20454) · [Before (L20966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L20966)

```diff
-       return yP.get((0, wP.l)(PP, JP))
+       return we.get((0, re.j)(ee, Qe))
```

#### 2734. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20970` → after: `L20458`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20458) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L20458) · [Before (L20970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L20970)

```diff
-       return zP.has((0, wP.l)(PP, JP))
+       return fe.has((0, re.j)(ee, Qe))
```

#### 2735. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20975` → after: `L20463`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20463) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L20463) · [Before (L20975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L20975)

```diff
-       const vP = (0, wP.l)(JP, RP),
+       const Ae = (0, re.j)(Qe, je),
```

#### 2736. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20979` → after: `L20467`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20467) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L20467) · [Before (L20979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L20979)

```diff
-         const pP = await (0, wP.m)(JP, PP.og.Rp).catch((PP => {
+         const Ne = await (0, re.k)(Qe, ee.CK.KN).catch((ee => {
```

#### 2737. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20981` → after: `L20469`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20469) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L20469) · [Before (L20981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L20981)

```diff
-               return PP instanceof IP.o ? 0 === PP.status || PP.status >= 500 || LP.includes(PP.status) : (0, gP.c)(PP) || (0, jP.h)(PP)
+               return ee instanceof oe.n ? 0 === ee.status || ee.status >= 500 || me.includes(ee.status) : (0, Ke.d)(ee) || (0, ie.e)(ee)
```

#### 2738. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20984-L20985` → after: `L20472-L20473`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20472) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20472-L20473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L20472-L20473) · [Before (L20984-L20985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L20984-L20985)

```diff
-           xP = (0, wP.i)(null !== RP && void 0 !== RP ? RP : JP, PP.og.Rp, (JP => {
-             (0, AP.s)(JP, lP.e), (0, sP.b)(JP, PP.og), (0, GP.e)(JP), (0, AP.O)(JP)
+           Pe = (0, re.f)(null !== je && void 0 !== je ? je : Qe, ee.CK.KN, (Qe => {
+             (0, le.p)(Qe, Ye.d), (0, ae.b)(Qe, ee.CK), (0, ne.c)(Qe), (0, le.N)(Qe)
```

#### 2739. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20987` → after: `L20475`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20475) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L20475) · [Before (L20987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L20987)

```diff
-         (0, wP.q)(pP, xP, {
+         (0, re.l)(Ne, Pe, {
```

#### 2740. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L20991` → after: `L20479`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20479) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L20479) · [Before (L20991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L20991)

```diff
-             (0, fP.f)(PP) || PP.YM().GV(PP)
+             (0, Me.h)(ee) || ee.yE().RV(ee)
```

#### 2741. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L21000` → after: `L20488`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20488) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L20488) · [Before (L21000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L21000)

```diff
-   41055: (PP, JP, RP) => {
+   40997: (ee, Qe, je) => {
```

#### 2742. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L21003` → after: `L20491-L20493`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20491) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20491-L20493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L20491-L20493) · [Before (L21003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L21003)

```diff
-       i: () => HP,
+       f: () => pe,
+       j: () => fe,
+       k: () => Ne,
```

#### 2743. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L21005-L21008` → after: `L20495-L20496`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20495) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20495-L20496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L20495-L20496) · [Before (L21005-L21008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L21005-L21008)

```diff
-       m: () => pP,
-       q: () => ZP,
-       t: () => LP,
-       u: () => TP
+       p: () => me,
+       s: () => he
```

#### 2744. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L21010-L21021` → after: `L20498-L20509`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20498) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20498-L20509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L20498-L20509) · [Before (L21010-L21021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L21010-L21021)

```diff
-     var AP = RP(41059),
-       fP = RP(41074),
-       sP = RP(41084),
-       SP = RP(41079),
-       GP = RP(41139),
-       lP = RP(41131),
-       wP = RP(41183),
-       IP = RP(40683),
-       gP = RP(40965),
-       jP = RP(41095),
-       vP = RP(41117);
-     RP(41167);
+     var le = je(41004),
+       Me = je(41029),
+       ae = je(41040),
+       Re = je(41032),
+       ne = je(41099),
+       Ye = je(41087),
+       re = je(41149),
+       oe = je(40609),
+       Ke = je(40907),
+       ie = je(41055),
+       Ae = je(41080);
+     je(41135);
```

#### 2745. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L21023` → after: `L20511`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20511) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L20511) · [Before (L21023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L21023)

```diff
-     var yP = RP(41174);
+     var we = je(41137);
```

#### 2746. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L21026` → after: `L20514`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20514) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L20514) · [Before (L21026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L21026)

```diff
-       return JP ? `${PP}|${JP}` : PP
+       return Qe ? `${ee}|${Qe}` : ee
```

#### 2747. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L21030-L21031` → after: `L20518-L20519`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20518) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20518-L20519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L20518-L20519) · [Before (L21030-L21031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L21030-L21031)

```diff
-       const RP = (0, AP.l)("Player", `${PP}.glb`).replace("model/gltf-binary;", "");
-       return (0, yP.f)("", JP, {
+       const je = (0, le.m)("Player", `${ee}.glb`).replace("model/gltf-binary;", "");
+       return (0, we.h)("", Qe, {
```

#### 2748. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L21037` → after: `L20525`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20525) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L20525) · [Before (L21037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L21037)

```diff
-       PP.position.BRP(0), PP.rotation = gP.Cy.Zero(), PP.rg.BRP(1), PP.KU();
+       ee.position.yje(0), ee.rotation = Ke.Qf.Zero(), ee.JK.yje(1), ee.QV();
```

#### 2749. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L21044` → after: `L20532`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20532) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L20532) · [Before (L21044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L21044)

```diff
-         PP.position.BRP(0), PP.rotationQuaternion ? PP.rotationQuaternion.set(0, 0, 0, 1) : PP.rotation.BRP(0), PP.rg.BRP(1), PP.KU();
+         ee.position.yje(0), ee.rotationQuaternion ? ee.rotationQuaternion.set(0, 0, 0, 1) : ee.rotation.yje(0), ee.JK.yje(1), ee.QV();
```

#### 2750. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L21052-L21054` → after: `L20540-L20542`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20540) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20540-L20542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L20540-L20542) · [Before (L21052-L21054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L21052-L21054)

```diff
-       return (0, vP.d)({
-         name: `${PP}Attachment`,
-         Rp: JP,
+       return (0, Ae.c)({
+         name: `${ee}Attachment`,
+         KN: Qe,
```

#### 2751. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L21057` → after: `L20545`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20545) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L20545) · [Before (L21057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L21057)

```diff
-           transparencyMode: SP.d.MATERIAL_ALPHATEST,
+           transparencyMode: Re.e.MATERIAL_ALPHATEST,
```

#### 2752. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L21060` → after: `L20548`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20548) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L20548) · [Before (L21060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L21060)

```diff
-             url: (0, AP.l)("Player", `${PP}.png`),
+             url: (0, le.m)("Player", `${ee}.png`),
```

#### 2753. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L21063` → after: `L20551`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20551) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L20551) · [Before (L21063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L21063)

```diff
-             samplingMode: GP.d.nearestNearestMipLinear,
+             samplingMode: ne.h.nearestNearestMipLinear,
```

#### 2754. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L21072-L21073` → after: `L20560-L20561`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20560) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20560-L20561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L20560-L20561) · [Before (L21072-L21073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L21072-L21073)

```diff
-           (0, lP.s)(JP, jP.d);
-           const AP = (0, IP.b)(PP);
+           (0, Ye.p)(Qe, ie.e);
+           const le = (0, oe.d)(ee);
```

#### 2755. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L21075-L21076` → after: `L20563-L20564`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20563) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20563-L20564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L20563-L20564) · [Before (L21075-L21076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L21075-L21076)

```diff
-             const PP = (0, wP.i)(AP);
-             0, (0, lP.s)(JP, wP.e, PP)
+             const ee = (0, re.c)(le);
+             0, (0, Ye.p)(Qe, re.b, ee)
```

#### 2756. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L21090` → after: `L20578`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20578) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L20578) · [Before (L21090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L21090)

```diff
-         if (GP.getVerticesData("uv")) GP.material = JP, (0, fP.x)(GP) || (0, fP.F)(GP, 1 / 512), nP(GP), GP.sideOrientation = null !== RP && void 0 !== RP && RP.backFaceCulling ? SP.d.ClockWiseSideOrientation : SP.d.CounterClockWiseSideOrientation, null === RP || void 0 === RP || … [truncated]
+         if (ne.getVerticesData("uv")) ne.material = Qe, (0, Me.u)(ne) || (0, Me.x)(ne, 1 / 512), ve(ne), ne.sideOrientation = null !== je && void 0 !== je && je.backFaceCulling ? Re.e.ClockWiseSideOrientation : Re.e.CounterClockWiseSideOrientation, null === je || void 0 === je || … [truncated]
```

#### 2757. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L21096` → after: `L20584`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20584) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L20584) · [Before (L21096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L21096)

```diff
-       PP.VV("aHueColour", 4), PP.sE.aHueColour = new sP.c(0, 0, 0, 0)
+       ee.VV("aHueColour", 4), ee.eZ.aHueColour = new ae.e(0, 0, 0, 0)
```

#### 2758. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L21107-L21108` → after: `L20595-L20596`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20595) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20595-L20596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L20595-L20596) · [Before (L21107-L21108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L21107-L21108)

```diff
-       const RP = JP ? new sP.c(JP[0] / 255, JP[1] / 255, JP[2] / 255, 1) : new sP.c(0, 0, 0, 0);
-       for (const AP of [PP, ...PP.getChildMeshes()]) AP.sE && (AP.sE.aHueColour = RP)
+       const je = Qe ? new ae.e(Qe[0] / 255, Qe[1] / 255, Qe[2] / 255, 1) : new ae.e(0, 0, 0, 0);
+       for (const le of [ee, ...ee.getChildMeshes()]) le.eZ && (le.eZ.aHueColour = je)
```

#### 2759. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L21111` → after: `L20599`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20599) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L20599) · [Before (L21111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L21111)

```diff
-   41059: (PP, JP, RP) => {
+   41004: (ee, Qe, je) => {
```

#### 2760. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L21114-L21117` → after: `L20604-L20605`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20604) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20604-L20605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L20604-L20605) · [Before (L21114-L21117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L21114-L21117)

```diff
-       h: () => jP,
-       j: () => lP,
-       k: () => yP,
-       l: () => GP,
+       i: () => we,
+       m: () => ne,
```

#### 2761. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L21119-L21120` → after: `L20607-L20608`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20607) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20607-L20608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L20607-L20608) · [Before (L21119-L21120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L21119-L21120)

```diff
-       r: () => wP,
-       t: () => gP
+       o: () => re,
+       s: () => Ke
```

#### 2762. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L21122-L21125` → after: `L20610-L20613`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20610) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20610-L20613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L20610-L20613) · [Before (L21122-L21125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L21122-L21125)

```diff
-     var AP = RP(23),
-       fP = RP(41067),
-       sP = RP(40022),
-       SP = RP(3016);
+     var le = je(28),
+       Me = je(41021),
+       ae = je(39995),
+       Re = je(2981);
```

#### 2763. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L21128` → after: `L20616`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20616) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L20616) · [Before (L21128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L21128)

```diff
-       return RP(41063)(`./${PP}/${JP}`)
+       return je(41013)(`./${ee}/${Qe}`)
```

#### 2764. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L21137` → after: `L20625`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20625) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L20625) · [Before (L21137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L21137)

```diff
-       const sP = AP.m.subscribe(`otherEntitySettingsClientifiedEId|${JP}|multilineTextBox`, (RP => {
+       const ae = le.i.subscribe(`otherEntitySettingsClientifiedEId|${Qe}|multilineTextBox`, (je => {
```

#### 2765. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L21140` → after: `L20628`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20628) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L20628) · [Before (L21140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L21140)

```diff
-       return IP(PP, JP, null === (RP = PP.bp[PP.gM]) || void 0 === RP || null === (fP = RP[JP]) || void 0 === fP ? void 0 : fP.multilineTextBox), sP
+       return oe(ee, Qe, null === (je = ee.DN[ee.TE]) || void 0 === je || null === (Me = je[Qe]) || void 0 === Me ? void 0 : Me.multilineTextBox), ae
```

#### 2766. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L21144-L21145` → after: `L20632-L20633`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20632) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20632-L20633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L20632-L20633) · [Before (L21144-L21145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L21144-L21145)

```diff
-       const AP = PP.pY.xfP(JP, "entityMultilineTextBox");
-       null === RP || void 0 === RP ? AP && PP.pY.cV(JP, "entityMultilineTextBox") : AP || PP.pY.oV(JP, "entityMultilineTextBox")
+       const le = ee.qL.aMe(Qe, "entityMultilineTextBox");
+       null === je || void 0 === je ? le && ee.qL.cV(Qe, "entityMultilineTextBox") : le || ee.qL.KV(Qe, "entityMultilineTextBox")
```

#### 2767. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L21150` → after: `L20638`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20638) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L20638) · [Before (L21150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L21150)

```diff
-         sP = PP.pY.getState(JP, "meshRotation");
+         ae = ee.qL.getState(Qe, "meshRotation");
```

#### 2768. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L21155-L21158` → after: `L20643-L20646`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20643) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20643-L20646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L20643-L20646) · [Before (L21155-L21158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L21155-L21158)

```diff
-       const JP = (0, SP.h)();
-       if (JP.bp[JP.gM][PP]) return;
-       const RP = (0, sP.b)(PP);
-       JP.bp[JP.gM][PP] = {}, JP.bp[JP.gM][RP] = {}, JP.bp[JP.uC][PP] = {}, JP.bp[JP.uC][RP] = {}
+       const Qe = (0, Re.i)();
+       if (Qe.DN[Qe.TE][ee]) return;
+       const je = (0, ae.c)(ee);
+       Qe.DN[Qe.TE][ee] = {}, Qe.DN[Qe.TE][je] = {}, Qe.DN[Qe.Ix][ee] = {}, Qe.DN[Qe.Ix][je] = {}
```

#### 2769. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L21162-L21164` → after: `L20650-L20652`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20650) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20650-L20652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L20650-L20652) · [Before (L21162-L21164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L21162-L21164)

```diff
-       const AP = (0, SP.h)(),
-         fP = (0, sP.b)(PP);
-       AP.bp[AP.gM][PP][JP] = RP, AP.bp[AP.gM][fP][JP] = RP, AP.bp[AP.uC][PP][JP] = RP, AP.bp[AP.uC][fP][JP] = RP, yP(PP, JP, RP)
+       const le = (0, Re.i)(),
+         Me = (0, ae.c)(ee);
+       le.DN[le.TE][ee][Qe] = je, le.DN[le.TE][Me][Qe] = je, le.DN[le.Ix][ee][Qe] = je, le.DN[le.Ix][Me][Qe] = je, we(ee, Qe, je)
```

#### 2770. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L21168-L21170` → after: `L20656-L20658`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20656) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20656-L20658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L20656-L20658) · [Before (L21168-L21170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L21168-L21170)

```diff
-       const SP = void 0 === RP ? fP.c[JP] : RP,
-         GP = (0, sP.b)(PP);
-       AP.m.lg(`otherEntitySettings|${JP}`, {
+       const Re = void 0 === je ? Me.e[Qe] : je,
+         ne = (0, ae.c)(ee);
+       le.i.iK(`otherEntitySettings|${Qe}`, {
```

#### 2771. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L21173` → after: `L20661`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20661) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L20661) · [Before (L21173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L21173)

```diff
-       }), AP.m.lg(`otherEntitySettings|${PP}|${JP}`, SP), AP.m.lg(`otherEntitySettingsClientifiedEId|${GP}|${JP}`, SP)
+       }), le.i.iK(`otherEntitySettings|${ee}|${Qe}`, Re), le.i.iK(`otherEntitySettingsClientifiedEId|${ne}|${Qe}`, Re)
```

#### 2772. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L21177-L21178` → after: `L20665-L20666`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20665) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20665-L20666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L20665-L20666) · [Before (L21177-L21178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L21177-L21178)

```diff
-       const AP = PP.pY.tfP(JP);
-       AP && (null !== AP.WU ? PP.og.aU.lD(AP.WU, RP) : PP.og.hjP(AP.mesh, RP))
+       const le = ee.qL.WMe(Qe);
+       le && (null !== le.uE ? ee.CK.XE.sG(le.uE, je) : ee.CK.eie(le.mesh, je))
```

#### 2773. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L21181` → after: `L20669`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20669) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L20669) · [Before (L21181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L21181)

```diff
-   42022: (PP, JP, RP) => {
+   41946: (ee, Qe, je) => {
```

#### 2774. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L21184` → after: `L20672`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20672) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L20672) · [Before (L21184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L21184)

```diff
-       const fP = null === (RP = PP.pY.TsP(JP)) || void 0 === RP ? void 0 : RP.XT;
+       const Me = null === (je = ee.qL.Aae(Qe)) || void 0 === je ? void 0 : je.YL;
```

#### 2775. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L21188` → after: `L20676`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20676) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L20676) · [Before (L21188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L21188)

```diff
-       c: () => AP
+       d: () => le
```

#### 2776. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L21191` → after: `L20679`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20679) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L20679) · [Before (L21191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L21191)

```diff
-   41864: (PP, JP, RP) => {
+   41806: (ee, Qe, je) => {
```

#### 2777. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L21194-L21195` → after: `L20682-L20683`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20682) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20682-L20683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L20682-L20683) · [Before (L21194-L21195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L21194-L21195)

```diff
-       c: () => IP,
-       e: () => wP
+       f: () => oe,
+       h: () => re
```

#### 2778. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L21197-L21201` → after: `L20685-L20689`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20685) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20685-L20689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L20685-L20689) · [Before (L21197-L21201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L21197-L21201)

```diff
-     var AP = RP(41131),
-       fP = RP(41394),
-       sP = RP(41869),
-       SP = RP(41229),
-       GP = RP(3016);
+     var le = je(41087),
+       Me = je(41344),
+       ae = je(41811),
+       Re = je(41183),
+       ne = je(2981);
```

#### 2779. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L21204-L21206` → after: `L20692-L20694`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20692) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20692-L20694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L20692-L20694) · [Before (L21204-L21206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L21204-L21206)

```diff
-       (0, sP.d)(PP, (PP => {
-         const JP = (0, AP.eb)(PP);
-         JP && !(0, AP.z)(JP, SP.e.name) && (0, SP.b)(JP, (0, GP.h)().og)
+       (0, ae.e)(ee, (ee => {
+         const Qe = (0, le.fb)(ee);
+         Qe && !(0, le.w)(Qe, Re.f.name) && (0, Re.b)(Qe, (0, ne.i)().CK)
```

#### 2780. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L21215` → after: `L20703`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20703) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L20703) · [Before (L21215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L21215)

```diff
-       PP.VV("aLightLevels", 4), PP.sE.aLightLevels = (0, fP.m)()
+       ee.VV("aLightLevels", 4), ee.eZ.aLightLevels = (0, Me.m)()
```

#### 2781. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L21218` → after: `L20706`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20706) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L20706) · [Before (L21218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L21218)

```diff
-   40948: (PP, JP, RP) => {
+   40886: (ee, Qe, je) => {
```

#### 2782. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L21221` → after: `L20709`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20709) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L20709) · [Before (L21221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L21221)

```diff
-       h: () => xP,
+       g: () => Pe,
```

#### 2783. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L21224-L21236` → after: `L20712-L20724`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20712) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20712-L20724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L20712-L20724) · [Before (L21224-L21236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L21224-L21236)

```diff
-     var AP = RP(41394),
-       fP = RP(41255),
-       sP = RP(41079),
-       SP = RP(3016),
-       GP = RP(3007),
-       lP = RP(40022),
-       wP = RP(40957),
-       IP = RP(41506),
-       gP = RP(41528),
-       jP = RP(40965),
-       vP = RP(3587),
-       yP = RP(41536),
-       zP = RP(41031);
+     var le = je(41344),
+       Me = je(41212),
+       ae = je(41032),
+       Re = je(2981),
+       ne = je(2960),
+       Ye = je(39995),
+       re = je(40895),
+       oe = je(41449),
+       Ke = je(41462),
+       ie = je(40907),
+       Ae = je(3600),
+       we = je(41467),
+       fe = je(40978);
```

#### 2784. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L21248-L21251` → after: `L20736-L20739`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20736) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20736-L20739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L20736-L20739) · [Before (L21248-L21251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L21248-L21251)

```diff
-           sR: RP,
-           GR: AP,
-           lR: fP
-         } = JP, sP = (0, lP.b)(RP), SP = (0, zP.d)(PP);
+           wj: je,
+           fj: le,
+           Nj: Me
+         } = Qe, ae = (0, Ye.c)(je), Re = (0, fe.c)(ee);
```

#### 2785. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L21253-L21254` → after: `L20741-L20742`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20741) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20741-L20742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L20741-L20742) · [Before (L21253-L21254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L21253-L21254)

```diff
-         const GP = PP.pY.tfP(sP);
-         if (GP && null === GP.WU) return;
+         const ne = ee.qL.WMe(ae);
+         if (ne && null === ne.uE) return;
```

#### 2786. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L21260` → after: `L20748`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20748) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L20748) · [Before (L21260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L21260)

```diff
-       for (const RP of (0, zP.d)(PP).getAttachments(JP)) ZP(PP, RP)
+       for (const je of (0, fe.c)(ee).getAttachments(Qe)) ce(ee, je)
```

#### 2787. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L21264` → after: `L20752`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20752) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L20752) · [Before (L21264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L21264)

```diff
-       (0, zP.d)((0, SP.h)()).clearAttachments((0, lP.b)(PP))
+       (0, fe.c)((0, Re.i)()).clearAttachments((0, Ye.c)(ee))
```

#### 2788. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L21270-L21273` → after: `L20758-L20761`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20758) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20758-L20761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L20758-L20761) · [Before (L21270-L21273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L21270-L21273)

```diff
-           sR: RP,
-           GR: AP,
-           lR: fP
-         } = JP, sP = (0, lP.b)(RP), SP = PP.pY.tfP(sP);
+           wj: je,
+           fj: le,
+           Nj: Me
+         } = Qe, ae = (0, Ye.c)(je), Re = ee.qL.WMe(ae);
```

#### 2789. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L21275-L21277` → after: `L20763-L20765`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20763) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20763-L20765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L20763-L20765) · [Before (L21275-L21277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L21275-L21277)

```diff
-         const GP = SP.WU;
-         if (null === GP) return console.error(`attachMeshToEntity: parent ${RP} has no thin instance - not supported`), null;
-         const wP = PP.og.aU,
+         const ne = Re.uE;
+         if (null === ne) return console.error(`attachMeshToEntity: parent ${je} has no thin instance - not supported`), null;
+         const re = ee.CK.XE,
```

#### 2790. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L21279` → after: `L20767`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20767) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L20767) · [Before (L21279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L21279)

```diff
-         return null === IP ? (console.error(`Couldn't find node ${AP} on ${RP} to attach mesh ${fP}`), null) : {
+         return null === oe ? (console.error(`Couldn't find node ${le} on ${je} to attach mesh ${Me}`), null) : {
```

#### 2791. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L21295` → after: `L20783`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20783) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L20783) · [Before (L21295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L21295)

```diff
-       }(PP, RP), JP.lR && function(PP, JP, RP) {
+       }(ee, je), Qe.Nj && function(ee, Qe, je) {
```

#### 2792. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L21297-L21301` → after: `L20785-L20789`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20785) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20785-L20789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L20785-L20789) · [Before (L21297-L21301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L21297-L21301)

```diff
-           sR: AP,
-           lR: GP,
-           GR: lP,
-           wR: wP,
-           IR: IP
+           wj: le,
+           Nj: ne,
+           fj: Ye,
+           Pj: re,
+           mj: oe
```

#### 2793. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L21312` → after: `L20800`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20800) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L20800) · [Before (L21312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L21312)

```diff
-         } = ZP, rP = (0, zP.d)(PP).bumpAttachmentGeneration(HP, lP), XP = {
+         } = ce, Te = (0, fe.c)(ee).bumpAttachmentGeneration(pe, Ye), Ue = {
```

#### 2794. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L21315-L21316` → after: `L20803-L20804`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20803) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20803-L20804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L20803-L20804) · [Before (L21315-L21316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L21315-L21316)

```diff
-           wR: wP,
-           IR: IP,
+           Pj: re,
+           mj: oe,
```

#### 2795. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L21318` → after: `L20806`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20806) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L20806) · [Before (L21318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L21318)

```diff
-           GR: lP,
+           fj: Ye,
```

#### 2796. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L21327` → after: `L20815`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20815) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L20815) · [Before (L21327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L21327)

```diff
-           } = RP, lP = SP.i.itemsClient[fP];
+           } = je, Ye = Re.k.itemsClient[Me];
```

#### 2797. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L21330` → after: `L20818`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20818) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L20818) · [Before (L21330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L21330)

```diff
-             [IP, gP, jP] = Array.isArray(sP) ? sP : [sP, sP, sP],
+             [oe, Ke, ie] = Array.isArray(ae) ? ae : [ae, ae, ae],
```

#### 2798. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L21337` → after: `L20825`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20825) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L20825) · [Before (L21337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L21337)

```diff
-             pP = yP.g.includes(GP) ? GP : void 0;
+             Ne = we.f.includes(ne) ? ne : void 0;
```

#### 2799. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L21346` → after: `L20834`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20834) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L20834) · [Before (L21346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L21346)

```diff
-         const NP = (0, SP.d)().client.meshCreator.getEntityMesh(mP, OP, (JP => {
+         const Je = (0, Re.e)().client.meshCreator.getEntityMesh(ze, Le, (Qe => {
```

#### 2800. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L21348` → after: `L20836`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20836) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L20836) · [Before (L21348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L21348)

```diff
-             if (fP = RP, !("jU" in fP) || !0 !== fP.jU) return void console.error(`Box attachment ${RP.name} is not an instance`);
+             if (Me = je, !("OE" in Me) || !0 !== Me.OE) return void console.error(`Box attachment ${je.name} is not an instance`);
```

#### 2801. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L21351` → after: `L20839`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20839) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L20839) · [Before (L21351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L21351)

```diff
-               GP = TP(RP.rg, SP),
+               ne = he(je.JK, Re),
```

#### 2802. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L21353-L21355` → after: `L20841-L20843`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20841) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20841-L20843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L20841-L20843) · [Before (L21353-L21355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L21353-L21355)

```diff
-                 const fP = RP.sE.aShaderPackItem,
-                   SP = (0, gP.i)(AP),
-                   GP = `nodeAttachment|${RP.name}|${RP.uniqueId}|${SP}`;
+                 const Me = je.eZ.aShaderPackItem,
+                   Re = (0, Ke.e)(le),
+                   ne = `nodeAttachment|${je.name}|${je.uniqueId}|${Re}`;
```

#### 2803. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L21357-L21358` → after: `L20845-L20846`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20845) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20845-L20846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L20845-L20846) · [Before (L21357-L21358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L21357-L21358)

```diff
-                   const lP = RP.clone(`thinNodeAttachment_${RP.name}|${SP}`, null);
-                   lP.makeGeometryUnique(), AP && (lP.sideOrientation = sP.d.ClockWiseSideOrientation), JP.newObjectType(GP, lP, {
+                   const Ye = je.clone(`thinNodeAttachment_${je.name}|${Re}`, null);
+                   Ye.makeGeometryUnique(), le && (Ye.sideOrientation = ae.e.ClockWiseSideOrientation), Qe.newObjectType(ne, Ye, {
```

#### 2804. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L21361-L21362` → after: `L20849-L20850`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20849) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20849-L20850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L20849-L20850) · [Before (L21361-L21362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L21361-L21362)

```diff
-                     strides: fP ? WP : iP
-                   }), JP.setPickableForType(GP, !1), PP.og.yV(lP)
+                     strides: Me ? Be : te
+                   }), Qe.setPickableForType(ne, !1), ee.CK.YV(Ye)
```

#### 2805. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L21367` → after: `L20855`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20855) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L20855) · [Before (L21367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L21367)

```diff
-               }(PP, JP, RP.uIP, hP(GP, SP));
+               }(ee, Qe, je.Foe, Ge(ne, Re));
```

#### 2806. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L21374` → after: `L20862`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20862) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L20862) · [Before (L21374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L21374)

```diff
-           WU: FP
+           uE: Ce
```

#### 2807. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L21377-L21379` → after: `L20865-L20867`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20865) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20865-L20867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L20865-L20867) · [Before (L21377-L21379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L21377-L21379)

```diff
-         cP && !cP.qm() && (! function(PP, JP, RP, AP) {
-           (0, fP.t)(JP, RP[0], RP[1], RP[2]), JP.rotation.set(AP[0], AP[1], AP[2])
-         }(PP.og, cP, wP, IP), jP.attachTransformNode(cP, xP, LP))
+         We && !We.mq() && (! function(ee, Qe, je, le) {
+           (0, Me.o)(Qe, je[0], je[1], je[2]), Qe.rotation.set(le[0], le[1], le[2])
+         }(ee.CK, We, re, oe), ie.attachTransformNode(We, Pe, me))
```

#### 2808. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L21384` → after: `L20872`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20872) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L20872) · [Before (L21384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L21384)

```diff
-       return !JP.has(RP.parentThinObjectId) || (0, zP.d)(PP).getAttachmentGeneration(RP.clientifiedAttachToEId, RP.GR) !== RP.generation
+       return !Qe.has(je.parentThinObjectId) || (0, fe.c)(ee).getAttachmentGeneration(je.clientifiedAttachToEId, je.fj) !== je.generation
```

#### 2809. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L21392` → after: `L20880`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20880) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L20880) · [Before (L21392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L21392)

```diff
-       return new jP.Cy(JP ? -PP.x : PP.x, PP.y, PP.z)
+       return new ie.Qf(Qe ? -ee.x : ee.x, ee.y, ee.z)
```

#### 2810. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L21396` → after: `L20884`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20884) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L20884) · [Before (L21396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L21396)

```diff
-       return (0, gP.f)(PP.x * PP.y * PP.z < 0, JP)
+       return (0, Ke.d)(ee.x * ee.y * ee.z < 0, Qe)
```

#### 2811. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L21404-L21405` → after: `L20892-L20893`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20892) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20892-L20893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L20892-L20893) · [Before (L21404-L21405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L21404-L21405)

```diff
-         wR: gP,
-         IR: jP,
+         Pj: Ke,
+         mj: ie,
```

#### 2812. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L21408` → after: `L20896`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20896) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L20896) · [Before (L21408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L21408)

```diff
-       YP(JP, RP, gP, jP), JP.setScale(RP, fP.x, fP.y, fP.z), JP.attachThinObject(RP, lP, wP), JP.set(RP, "aOpacity", (0, IP.holderAttachmentOpacity)(PP, vP)), JP.set(RP, "aLightLevels", null !== (SP = null === (GP = PP.pY.xsP(vP)) || void 0 === GP ? void 0 : GP._lightLevels) && v … [truncated]
+       ge(Qe, je, Ke, ie), Qe.setScale(je, Me.x, Me.y, Me.z), Qe.attachThinObject(je, Ye, re), Qe.set(je, "aOpacity", (0, oe.holderAttachmentOpacity)(ee, Ae)), Qe.set(je, "aLightLevels", null !== (Re = null === (ne = ee.qL.nae(Ae)) || void 0 === ne ? void 0 : ne._lightLevels) && v … [truncated]
```

#### 2813. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L21414` → after: `L20902`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20902) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L20902) · [Before (L21414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L21414)

```diff
-       const PP = (0, SP.h)();
+       const ee = (0, Re.i)();
```

#### 2814. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L21416-L21422` → after: `L20904-L20910`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20904) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20904-L20910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L20904-L20910) · [Before (L21416-L21422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L21416-L21422)

```diff
-           GR: RP
-         }] of(0, zP.d)(PP).iterateAttachments()) ZP(PP, {
-         sR: JP,
-         GR: RP,
-         lR: null,
-         wR: [0, 0, 0],
-         IR: [0, 0, 0]
+           fj: je
+         }] of(0, fe.c)(ee).iterateAttachments()) ce(ee, {
+         wj: Qe,
+         fj: je,
+         Nj: null,
+         Pj: [0, 0, 0],
+         mj: [0, 0, 0]
```

#### 2815. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L21435` → after: `L20923`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20923) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L20923) · [Before (L21435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L21435)

```diff
-   41878: (PP, JP, RP) => {
+   41818: (ee, Qe, je) => {
```

#### 2816. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L21437-L21438` → after: `L20925-L20926`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20925) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20925-L20926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L20925-L20926) · [Before (L21437-L21438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L21437-L21438)

```diff
-       d: () => SP,
-       g: () => GP
+       e: () => Re,
+       f: () => ne
```

#### 2817. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L21440-L21442` → after: `L20928-L20930`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20928) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20928-L20930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L20928-L20930) · [Before (L21440-L21442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L21440-L21442)

```diff
-     var AP = RP(41869),
-       fP = RP(41207),
-       sP = RP(41131);
+     var le = je(41811),
+       Me = je(41170),
+       ae = je(41087);
```

#### 2818. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L21446-L21448` → after: `L20934-L20936`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20934) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20934-L20936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L20934-L20936) · [Before (L21446-L21448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L21446-L21448)

```diff
-       PP.VV("aOpacity", 1), PP.sE.aOpacity = 1, PP.material && (JP = PP.material, (0, AP.d)(JP, (PP => {
-         const JP = (0, sP.eb)(PP);
-         JP && (0, fP.e)(JP, !0)
+       ee.VV("aOpacity", 1), ee.eZ.aOpacity = 1, ee.material && (Qe = ee.material, (0, le.e)(Qe, (ee => {
+         const Qe = (0, ae.fb)(ee);
+         Qe && (0, Me.c)(Qe, !0)
```

#### 2819. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L21461` → after: `L20949`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20949) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L20949) · [Before (L21461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L21461)

```diff
-         sE: RP
+         eZ: je
```

#### 2820. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L21466` → after: `L20954`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20954) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L20954) · [Before (L21466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L21466)

```diff
-   40022: (PP, JP, RP) => {
+   39995: (ee, Qe, je) => {
```

#### 2821. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L21468-L21471` → after: `L20956-L20959`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20956) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20956-L20959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L20956-L20959) · [Before (L21468-L21471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L21468-L21471)

```diff
-       b: () => sP,
-       d: () => wP,
-       e: () => SP,
-       i: () => GP
+       c: () => ae,
+       g: () => re,
+       j: () => Re,
+       k: () => ne
```

#### 2822. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L21473-L21474` → after: `L20961-L20962`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20961) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20961-L20962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L20961-L20962) · [Before (L21473-L21474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L21473-L21474)

```diff
-     var AP = RP(766),
-       fP = RP(3016);
+     var le = je(735),
+       Me = je(2981);
```

#### 2823. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L21477` → after: `L20965`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20965) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L20965) · [Before (L21477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L21477)

```diff
-       return PP === (0, fP.h)().uC ? (0, fP.h)().gM : PP
+       return ee === (0, Me.i)().Ix ? (0, Me.i)().TE : ee
```

#### 2824. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L21482` → after: `L20970`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20970) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L20970) · [Before (L21482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L21482)

```diff
-       return String(RP) === String(PP.gM) ? PP.gM : RP
+       return String(je) === String(ee.TE) ? ee.TE : je
```

#### 2825. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L21486` → after: `L20974`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20974) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L20974) · [Before (L21486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L21486)

```diff
-       return !(0, AP.J)(PP) && sP(PP) === (0, fP.h)().gM
+       return !(0, le.F)(ee) && ae(ee) === (0, Me.i)().TE
```

#### 2826. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L21491` → after: `L20979`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20979) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L20979) · [Before (L21491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L21491)

```diff
-       return (0, fP.h)().physics[lP][1]
+       return (0, Me.i)().physics[Ye][1]
```

#### 2827. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L21494` → after: `L20982`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20982) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L20982) · [Before (L21494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L21494)

```diff
-   42382: (PP, JP, RP) => {
+   42335: (ee, Qe, je) => {
```

#### 2828. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L21496` → after: `L20984`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20984) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L20984) · [Before (L21496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L21496)

```diff
-       c: () => IP,
+       b: () => oe,
```

#### 2829. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L21498-L21499` → after: `L20986-L20987`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20986) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20986-L20987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L20986-L20987) · [Before (L21498-L21499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L21498-L21499)

```diff
-       h: () => fP,
-       i: () => sP
+       i: () => Me,
+       j: () => ae
```

#### 2830. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L21501` → after: `L20989`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20989) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L20989) · [Before (L21501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L21501)

```diff
-     var AP = RP(3016);
+     var le = je(2981);
```

#### 2831. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L21505` → after: `L20993`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R20993) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L20993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L20993) · [Before (L21505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L21505)

```diff
-       const JP = (0, AP.d)().client;
+       const Qe = (0, le.e)().client;
```

#### 2832. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L21519` → after: `L21007`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R21007) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L21007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L21007) · [Before (L21519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L21519)

```diff
-       (SP = !1, null !== PP && void 0 !== PP && PP.isChargeable()) ? PP.clearChargingPose(): null === (RP = JP.pY.getState(JP.gM, "playerCameraAdjustment")) || void 0 === RP || RP.fovMultiplier.removeMultiplier("chargeableZoom")
+       (Re = !1, null !== ee && void 0 !== ee && ee.isChargeable()) ? ee.clearChargingPose(): null === (je = Qe.qL.getState(Qe.TE, "playerCameraAdjustment")) || void 0 === je || je.fovMultiplier.removeMultiplier("chargeableZoom")
```

#### 2833. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L21532` → after: `L21020`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R21020) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L21020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L21020) · [Before (L21532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L21532)

```diff
-       } = RP, gP = PP.pY.msP(JP);
+       } = je, Ke = ee.qL.pae(Qe);
```

#### 2834. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L21534-L21535` → after: `L21022-L21023`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R21022) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L21022-L21023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L21022-L21023) · [Before (L21534-L21535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L21534-L21535)

```diff
-       const jP = PP.pY.TsP(JP),
-         vP = PP.pY.hsP(JP);
+       const ie = ee.qL.Aae(Qe),
+         Ae = ee.qL.wae(Qe);
```

#### 2835. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L21539` → after: `L21027`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R21027) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L21027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L21027) · [Before (L21539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L21539)

```diff
-         jP.replayUseFirstPersonMesh = AP, PP !== AP && (null === vP || void 0 === vP || vP.CvP())
+         ie.replayUseFirstPersonMesh = le, ee !== le && (null === Ae || void 0 === Ae || Ae.vAe())
```

#### 2836. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L21541` → after: `L21029`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R21029) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L21029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L21029) · [Before (L21541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L21541)

```diff
-       const zP = PP.pY.xsP(JP);
+       const fe = ee.qL.nae(Qe);
```

#### 2837. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L21551` → after: `L21039`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R21039) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L21039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L21039) · [Before (L21551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L21551)

```diff
-       const RP = PP.pY.msP(JP);
+       const je = ee.qL.pae(Qe);
```

#### 2838. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L21553-L21556` → after: `L21041-L21044`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R21041) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L21041-L21044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L21041-L21044) · [Before (L21553-L21556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L21553-L21556)

```diff
-       const AP = PP.pY.TsP(JP),
-         fP = PP.pY.hsP(JP);
-       void 0 !== (null === AP || void 0 === AP ? void 0 : AP.replayUseFirstPersonMesh) && (AP.replayUseFirstPersonMesh = void 0, null === fP || void 0 === fP || fP.CvP());
-       const sP = PP.pY.xsP(JP);
+       const le = ee.qL.Aae(Qe),
+         Me = ee.qL.wae(Qe);
+       void 0 !== (null === le || void 0 === le ? void 0 : le.replayUseFirstPersonMesh) && (le.replayUseFirstPersonMesh = void 0, null === Me || void 0 === Me || Me.vAe());
+       const ae = ee.qL.nae(Qe);
```

#### 2839. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L21562-L21567` → after: `L21050-L21054`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R21050) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L21050-L21054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L21050-L21054) · [Before (L21562-L21567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L21562-L21567)

```diff
-       d: () => zP,
-       f: () => yP,
-       i: () => xP,
-       l: () => SP,
-       o: () => GP,
-       p: () => sP,
+       c: () => fe,
+       e: () => we,
+       h: () => Pe,
+       k: () => Re,
+       n: () => ne,
```

#### 2840. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L21572` → after: `L21059-L21060`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R21059) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L21059-L21060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L21059-L21060) · [Before (L21572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L21572)

```diff
-       y: () => gP
+       z: () => Ye,
+       D: () => Ke
```

#### 2841. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L21578` → after: `L21066`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R21066) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L21066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L21066) · [Before (L21578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L21578)

```diff
-         super(`GLB refused: it ${PP}`), this.reason = PP, this.name = "GlbRefused"
+         super(`GLB refused: it ${ee}`), this.reason = ee, this.name = "GlbRefused"
```

#### 2842. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L21588` → after: `L21076`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R21076) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L21076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L21076) · [Before (L21588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L21588)

```diff
-         super(`fetching ${PP} failed: ${0===JP?RP:`${JP} ${RP}`}`), this.status = JP
+         super(`fetching ${ee} failed: ${0===Qe?je:`${Qe} ${je}`}`), this.status = Qe
```

#### 2843. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L21600` → after: `L21088`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R21088) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L21088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L21088) · [Before (L21600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L21600)

```diff
-       const RP = PP instanceof Uint8Array ? PP : new Uint8Array(PP),
+       const je = ee instanceof Uint8Array ? ee : new Uint8Array(ee),
```

#### 2844. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L21664` → after: `L21152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R21152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L21152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L21152) · [Before (L21664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L21664)

```diff
-         if (RP instanceof TypeError) throw new GP(PP, 0, `its download was cut off: ${RP.message}`);
+         if (je instanceof TypeError) throw new ne(ee, 0, `its download was cut off: ${je.message}`);
```

#### 2845. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L21706` → after: `L21194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R21194) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L21194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L21194) · [Before (L21706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L21706)

```diff
-   41176: (PP, JP, RP) => {
+   41143: (ee, Qe, je) => {
```

#### 2846. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L21708-L21709` → after: `L21196-L21197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R21196) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L21196-L21197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L21196-L21197) · [Before (L21708-L21709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L21708-L21709)

```diff
-       e: () => fP,
-       f: () => AP
+       c: () => Me,
+       d: () => le
```

#### 2847. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L21726` → after: `L21214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R21214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L21214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L21214) · [Before (L21726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L21726)

```diff
-   41174: (PP, JP, RP) => {
+   41137: (ee, Qe, je) => {
```

#### 2848. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L21728-L21729` → after: `L21216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R21216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L21216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L21216) · [Before (L21728-L21729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L21728-L21729)

```diff
-       d: () => lP,
-       f: () => wP,
+       e: () => Ye,
```

#### 2849. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L21731` → after: `L21218-L21219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R21218) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L21218-L21219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L21218-L21219) · [Before (L21731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L21731)

```diff
-       k: () => SP
+       k: () => oe,
+       m: () => Re
```

#### 2850. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L21733` → after: `L21221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R21221) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L21221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L21221) · [Before (L21733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L21733)

```diff
-     var AP = RP(41176);
+     var le = je(41143);
```

#### 2851. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L21737` → after: `L21225`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R21225) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L21225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L21225) · [Before (L21737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L21737)

```diff
-       return fP ??= Promise.all([RP.e(262), RP.e(267)]).then((() => RP(57566))).then((PP => PP), (PP => {
+       return Me ??= Promise.all([je.e(262), je.e(267)]).then((() => je(57341))).then((ee => ee), (ee => {
```

#### 2852. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L21752` → after: `L21240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R21240) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L21240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L21240) · [Before (L21752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L21752)

```diff
-         AP.f.failed++;
+         le.d.failed++;
```

#### 2853. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L21760` → after: `L21248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R21248) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L21248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L21248) · [Before (L21760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L21760)

```diff
-       return (0, AP.e)("importMesh"), GP(PP, RP, fP, ((PP, RP, AP) => {
+       return (0, le.c)("importMesh"), ne(ee, je, Me, ((ee, je, le) => {
```

#### 2854. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L21762` → after: `L21250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R21250) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L21250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L21250) · [Before (L21762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L21762)

```diff
-         return PP.loadGlbTree(RP, JP, null !== (fP = AP.rootUrl) && void 0 !== fP ? fP : "", !1, AP.materials)
+         return ee.loadGlbTree(je, Qe, null !== (Me = le.rootUrl) && void 0 !== Me ? Me : "", !1, le.materials)
```

#### 2855. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L21767` → after: `L21255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R21255) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L21255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L21255) · [Before (L21767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L21767)

```diff
-       return (0, AP.e)("assetContainer"), GP(PP, RP, fP, ((PP, RP, AP) => {
+       return (0, le.c)("assetContainer"), ne(ee, je, Me, ((ee, je, le) => {
```

#### 2856. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L21769` → after: `L21257`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R21257) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L21257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L21257) · [Before (L21769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L21769)

```diff
-         return PP.loadGlbTree(RP, JP, null !== (fP = AP.rootUrl) && void 0 !== fP ? fP : "", !0, AP.materials)
+         return ee.loadGlbTree(je, Qe, null !== (Me = le.rootUrl) && void 0 !== Me ? Me : "", !0, le.materials)
```

#### 2857. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L21774` → after: `L21262`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R21262) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L21262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L21262) · [Before (L21774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L21774)

```diff
-       return (0, AP.e)("importMesh"), GP(PP, {
+       return (0, le.c)("importMesh"), ne(ee, {
```

#### 2858. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L21778` → after: `L21266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R21266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L21266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L21266) · [Before (L21778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L21778)

```diff
-         return PP.loadGlbAsset(RP, JP, null !== (fP = AP.rootUrl) && void 0 !== fP ? fP : "", sP)
+         return ee.loadGlbAsset(je, Qe, null !== (Me = le.rootUrl) && void 0 !== Me ? Me : "", ae)
```

#### 2859. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L21782` → after: `L21270`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R21270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L21270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L21270) · [Before (L21782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L21782)

```diff
-   41816: (PP, JP, RP) => {
+   41772: (ee, Qe, je) => {
```

#### 2860. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L21784-L21785` → after: `L21272-L21273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R21272) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L21272-L21273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L21272-L21273) · [Before (L21784-L21785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L21784-L21785)

```diff
-       c: () => wP,
-       d: () => IP
+       d: () => re,
+       h: () => oe
```

#### 2861. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L21787-L21788` → after: `L21275-L21276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R21275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L21275-L21276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L21275-L21276) · [Before (L21787-L21788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L21787-L21788)

```diff
-     var AP = RP(41131),
-       fP = RP(41084);
+     var le = je(41087),
+       Me = je(41040);
```

#### 2862. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L21799` → after: `L21287`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R21287) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L21287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L21287) · [Before (L21799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L21799)

```diff
-     var GP = RP(41117);
+     var ne = je(41080);
```

#### 2863. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L21816` → after: `L21304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R21304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L21304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L21304) · [Before (L21816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L21816)

```diff
-         emissiveTexture: PP.emissionColorTexture ? (0, GP.l)(PP.emissionColorTexture) : null,
+         emissiveTexture: ee.emissionColorTexture ? (0, ne.i)(ee.emissionColorTexture) : null,
```

#### 2864. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L21820` → after: `L21308`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R21308) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L21308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L21308) · [Before (L21820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L21820)

```diff
-         ...null !== JP && JP !== AP.q.opaque ? {
+         ...null !== Qe && Qe !== le.o.opaque ? {
```

#### 2865. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L21835-L21836` → after: `L21323-L21324`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R21323) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L21323-L21324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L21323-L21324) · [Before (L21835-L21836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L21835-L21836)

```diff
-           return AP && (PP.baseColor = fP.Color3.FromArray(AP), PP.geometryOpacity = AP[3]), JP.unlit ? PP.isUnlit = !0 : PP.emissionColor = JP.emissiveFactor ? fP.Color3.FromArray(JP.emissiveFactor) : new fP.Color3(0, 0, 0), JP.doubleSided && (PP.backFaceCulling = !1, PP.twoSide … [truncated]
-         }(wP, JP) : AP.q.opaque;
+           return le && (ee.baseColor = Me.Color3.FromArray(le), ee.geometryOpacity = le[3]), Qe.unlit ? ee.isUnlit = !0 : ee.emissionColor = Qe.emissiveFactor ? Me.Color3.FromArray(Qe.emissiveFactor) : new Me.Color3(0, 0, 0), Qe.doubleSided && (ee.backFaceCulling = !1, ee.twoSide … [truncated]
+         }(re, Qe) : le.o.opaque;
```

#### 2866. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L21839` → after: `L21327`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R21327) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L21327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L21327) · [Before (L21839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L21839)

```diff
-         ...lP(wP, IP, RP, GP, null !== JP && void 0 !== JP && JP.pbr && JP.baseColorTexture ? PP.textureDesc(JP.baseColorTexture, IP !== AP.q.opaque) : null)
+         ...Ye(re, oe, je, ne, null !== Qe && void 0 !== Qe && Qe.pbr && Qe.baseColorTexture ? ee.textureDesc(Qe.baseColorTexture, oe !== le.o.opaque) : null)
```

#### 2867. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L21857` → after: `L21345`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R21345) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L21345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L21345) · [Before (L21857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L21857)

```diff
-   42122: (PP, JP, RP) => {
+   42058: (ee, Qe, je) => {
```

#### 2868. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L21859` → after: `L21347`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R21347) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L21347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L21347) · [Before (L21859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L21859)

```diff
-       d: () => sP
+       b: () => ae
```

#### 2869. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L21861` → after: `L21349`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R21349) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L21349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L21349) · [Before (L21861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L21861)

```diff
-     var AP = RP(766);
+     var le = je(735);
```

#### 2870. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L21864` → after: `L21352`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R21352) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L21352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L21352) · [Before (L21864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L21864)

```diff
-       const AP = JP => PP.mj.bloxd.getMetaInfo(JP).rootName,
+       const le = Qe => ee.xi.bloxd.getMetaInfo(Qe).rootName,
```

#### 2871. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L21866` → after: `L21354`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R21354) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L21354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L21354) · [Before (L21866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L21866)

```diff
-       return fP && AP(fP.name) === AP(RP) ? fP : null
+       return Me && le(Me.name) === le(je) ? Me : null
```

#### 2872. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L21880` → after: `L21368`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R21368) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L21368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L21368) · [Before (L21880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L21880)

```diff
-         return !(!SP || (null !== (sP = SP.amount) && void 0 !== sP ? sP : 1) < JP) && AP.removeItem(PP, JP)
+         return !(!Re || (null !== (ae = Re.amount) && void 0 !== ae ? ae : 1) < Qe) && le.removeItem(ee, Qe)
```

#### 2873. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L21897` → after: `L21385`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R21385) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L21385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L21385) · [Before (L21897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L21897)

```diff
-       return sP => PP.craftItem(JP, sP.playerInventory, RP, AP, fP).dI === fP
+       return ae => ee.craftItem(Qe, ae.playerInventory, je, le, Me).ko === Me
```

#### 2874. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L21902` → after: `L21390`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R21390) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L21390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L21390) · [Before (L21902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L21902)

```diff
-         return null !== sP && RP <= (null !== (fP = sP.amount) && void 0 !== fP ? fP : 0) && PP.salvageItem(AP.playerInventory, JP, sP.name, RP)
+         return null !== ae && je <= (null !== (Me = ae.amount) && void 0 !== Me ? Me : 0) && ee.salvageItem(le.playerInventory, Qe, ae.name, je)
```

#### 2875. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L21917` → after: `L21405`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R21405) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L21405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L21405) · [Before (L21917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L21917)

```diff
-         return !!SP && (sP.playerInventory.setItemSlot(PP, RP, 1, null !== AP && void 0 !== AP ? AP : SP.attributes), !0)
+         return !!Re && (ae.playerInventory.setItemSlot(ee, je, 1, null !== le && void 0 !== le ? le : Re.attributes), !0)
```

#### 2876. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L21923` → after: `L21411`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R21411) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L21411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L21411) · [Before (L21923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L21923)

```diff
-         return (null === GP || void 0 === GP ? void 0 : GP.name) === JP && (1 === GP.amount || null === GP.amount ? (SP.setItemSlot(PP, RP, 1, {}), !0) : !(null === fP || fP < 0 || fP >= AP.o || null !== SP.getItemAtIdx(fP)) && (SP.setItemSlot(PP, JP, GP.amount - 1, {}), SP.setIt … [truncated]
+         return (null === ne || void 0 === ne ? void 0 : ne.name) === Qe && (1 === ne.amount || null === ne.amount ? (Re.setItemSlot(ee, je, 1, {}), !0) : !(null === Me || Me < 0 || Me >= le.m || null !== Re.getItemAtIdx(Me)) && (Re.setItemSlot(ee, Qe, ne.amount - 1, {}), Re.setIt … [truncated]
```

#### 2877. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L21926` → after: `L21414`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R21414) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L21414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L21414) · [Before (L21926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L21926)

```diff
-       return AP => !!fP(AP, JP, RP) && (AP.mj.bloxd.removeEatenItem(PP, AP.playerInventory, JP), !0)
+       return le => !!Me(le, Qe, je) && (le.xi.bloxd.removeEatenItem(ee, le.playerInventory, Qe), !0)
```

#### 2878. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L21935` → after: `L21423`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R21423) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L21423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L21423) · [Before (L21935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L21935)

```diff
-   41736: (PP, JP, RP) => {
+   41668: (ee, Qe, je) => {
```

#### 2879. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L21937` → after: `L21425`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R21425) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L21425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L21425) · [Before (L21937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L21937)

```diff
-       d: () => AP
+       b: () => le
```

#### 2880. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L21944` → after: `L21432`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R21432) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L21432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L21432) · [Before (L21944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L21944)

```diff
-   41796: (PP, JP, RP) => {
+   41760: (ee, Qe, je) => {
```

#### 2881. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L21946-L21948` → after: `L21434-L21436`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R21434) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L21434-L21436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L21434-L21436) · [Before (L21946-L21948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L21946-L21948)

```diff
-       c: () => pP,
-       g: () => wP,
-       j: () => hP
+       e: () => Ne,
+       f: () => re,
+       i: () => Ge
```

#### 2882. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L21952-L21955` → after: `L21440-L21443`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R21440) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L21440-L21443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L21440-L21443) · [Before (L21952-L21955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L21952-L21955)

```diff
-       sP = RP(2437),
-       SP = RP(3007),
-       GP = RP(23),
-       lP = RP(3016);
+       ae = je(2407),
+       Re = je(2960),
+       ne = je(28),
+       Ye = je(2981);
```

#### 2883. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L21969-L21970` → after: `L21457-L21458`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R21457) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L21457-L21458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L21457-L21458) · [Before (L21969-L21970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L21969-L21970)

```diff
-       const RP = (0, AP.b)(PP, JP);
-       return (null === RP || void 0 === RP ? void 0 : RP.name) === JP ? RP : void 0
+       const je = (0, le.c)(ee, Qe);
+       return (null === je || void 0 === je ? void 0 : je.name) === Qe ? je : void 0
```

#### 2884. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L21978` → after: `L21466`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R21466) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L21466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L21466) · [Before (L21978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L21978)

```diff
-       LP(lP.i.blocksClient, PP)
+       me(Ye.k.blocksClient, ee)
```

#### 2885. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L21990` → after: `L21478`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R21478) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L21478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L21478) · [Before (L21990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L21990)

```diff
-       return fP.f[PP.name].ttb
+       return Me.l[ee.name].ttb
```

#### 2886. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L21994` → after: `L21482`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R21482) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L21482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L21482) · [Before (L21994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L21994)

```diff
-       if ("droppedItemScale" === PP) jP = "number" === typeof JP && isFinite(JP) ? JP : 1;
+       if ("droppedItemScale" === ee) ie = "number" === typeof Qe && isFinite(Qe) ? Qe : 1;
```

#### 2887. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L21998` → after: `L21486`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R21486) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L21486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L21486) · [Before (L21998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L21998)

```diff
-         const RP = xP(lP.i.itemsClient, PP.slice(0, -IP.length));
+         const je = Pe(Ye.k.itemsClient, ee.slice(0, -oe.length));
```

#### 2888. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L22001` → after: `L21489`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R21489) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L21489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L21489) · [Before (L22001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L22001)

```diff
-         const RP = xP(lP.i.blocksClient, PP.slice(0, -gP.length));
+         const je = Pe(Ye.k.blocksClient, ee.slice(0, -Ke.length));
```

#### 2889. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L22007` → after: `L21495`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R21495) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L21495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L21495) · [Before (L22007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L22007)

```diff
-       sP.b.subscribeAll((PP => {
+       ae.e.subscribeAll((ee => {
```

#### 2890. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L22009` → after: `L21497`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R21497) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L21497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L21497) · [Before (L22009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L22009)

```diff
-       })), GP.m.subscribe("ttbEffectMultiplier", (PP => {
+       })), ne.i.subscribe("ttbEffectMultiplier", (ee => {
```

#### 2891. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L22012` → after: `L21500`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R21500) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L21500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L21500) · [Before (L22012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L22012)

```diff
-         jP = 1, vP = !1, yP = 1, zP = 1, LP(lP.i.itemsClient, (PP => {
+         ie = 1, Ae = !1, we = 1, fe = 1, me(Ye.k.itemsClient, (ee => {
```

#### 2892. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L22020` → after: `L21508`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R21508) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L21508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L21508) · [Before (L22020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L22020)

```diff
-   41619: (PP, JP, RP) => {
+   41542: (ee, Qe, je) => {
```

#### 2893. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L22022` → after: `L21510`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R21510) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L21510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L21510) · [Before (L22022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L22022)

```diff
-       c: () => AP
+       d: () => le
```

#### 2894. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L22122` → after: `L21610`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R21610) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L21610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L21610) · [Before (L22122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L22122)

```diff
-         const AP = Array.isArray(JP) ? JP : null !== (RP = null === JP || void 0 === JP ? void 0 : JP.transfer) && void 0 !== RP ? RP : [];
+         const le = Array.isArray(Qe) ? Qe : null !== (je = null === Qe || void 0 === Qe ? void 0 : Qe.transfer) && void 0 !== je ? je : [];
```

#### 2895. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L22161` → after: `L21649`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R21649) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L21649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L21649) · [Before (L22161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L22161)

```diff
-   41549: (PP, JP, RP) => {
+   41478: (ee, Qe, je) => {
```

#### 2896. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L22163-L22164` → after: `L21651-L21652`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R21651) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L21651-L21652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L21651-L21652) · [Before (L22163-L22164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L22163-L22164)

```diff
-       let RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : PP.pY.qsP(JP);
-       return JP === PP.gM || (null === RP || void 0 === RP ? void 0 : RP.Hy) === PP.gM && RP.esP
+       let je = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : ee.qL.Bae(Qe);
+       return Qe === ee.TE || (null === je || void 0 === je ? void 0 : je.Jw) === ee.TE && je.zae
```

#### 2897. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L22170` → after: `L21658`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R21658) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L21658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L21658) · [Before (L22170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L22170)

```diff
-   41869: (PP, JP, RP) => {
+   41811: (ee, Qe, je) => {
```

#### 2898. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L22172-L22173` → after: `L21660-L21661`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R21660) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L21660-L21661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L21660-L21661) · [Before (L22172-L22173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L22172-L22173)

```diff
-       if ("xAP" in PP && Array.isArray(PP.xAP))
-         for (const RP of PP.xAP) RP && JP(RP);
+       if ("ole" in ee && Array.isArray(ee.ole))
+         for (const je of ee.ole) je && Qe(je);
```

#### 2899. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L22177` → after: `L21665`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R21665) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L21665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L21665) · [Before (L22177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L22177)

```diff
-       d: () => AP
+       e: () => le
```

#### 2900. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L22180` → after: `L21668`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R21668) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L21668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L21668) · [Before (L22180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L22180)

```diff
-   41074: (PP, JP, RP) => {
+   41029: (ee, Qe, je) => {
```

#### 2901. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L22182-L22189` → after: `L21670-L21675`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R21670) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L21670-L21675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L21670-L21675) · [Before (L22182-L22189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L22182-L22189)

```diff
-       B: () => wP,
-       F: () => gP,
-       H: () => xP,
-       b: () => SP,
-       e: () => LP,
-       i: () => yP,
-       m: () => pP,
-       q: () => vP,
+       c: () => Re,
+       f: () => me,
+       j: () => we,
+       l: () => Ne,
+       o: () => Ae,
+       r: () => oe,
```

#### 2902. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L22192` → after: `L21680`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R21680) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L21680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L21680) · [Before (L22192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L22192)

```diff
-       z: () => lP
+       y: () => Pe
```

#### 2903. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L22194-L22196` → after: `L21682-L21684`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R21682) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L21682-L21684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L21682-L21684) · [Before (L22194-L22196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L22194-L22196)

```diff
-     var AP = RP(40965),
-       fP = RP(2356),
-       sP = RP(41079);
+     var le = je(40907),
+       Me = je(2311),
+       ae = je(41032);
```

#### 2904. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L22222` → after: `L21710`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R21710) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L21710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L21710) · [Before (L22222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L22222)

```diff
-         AP = null !== RP && void 0 !== RP && RP.model ? RP : null;
+         le = null !== je && void 0 !== je && je.model ? je : null;
```

#### 2905. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L22242` → after: `L21730`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R21730) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L21730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L21730) · [Before (L22242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L22242)

```diff
-         indices: null !== (RP = null === (AP = JP.geometry.indexData) || void 0 === AP ? void 0 : AP.slice()) && void 0 !== RP ? RP : [],
+         indices: null !== (je = null === (le = Qe.geometry.indexData) || void 0 === le ? void 0 : le.slice()) && void 0 !== je ? je : [],
```

#### 2906. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L22257` → after: `L21745`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R21745) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L21745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L21745) · [Before (L22257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L22257)

```diff
-         const RP = sP.d.UVKind,
+         const je = ae.e.UVKind,
```

#### 2907. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L22259` → after: `L21747`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R21747) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L21747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L21747) · [Before (L22259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L22259)

```diff
-         GP(AP, PP.SGP(), JP), PP.setVerticesData(RP, AP)
+         ne(le, ee.xRe(), Qe), ee.setVerticesData(je, le)
```

#### 2908. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L22265` → after: `L21753`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R21753) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L21753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L21753) · [Before (L22265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L22265)

```diff
-       return !!(null !== (JP = PP.metadata) && void 0 !== JP && null !== (RP = JP.JC) && void 0 !== RP && null !== (AP = RP.extras) && void 0 !== AP && AP.bloxdProcessed || null !== (fP = PP.parent) && void 0 !== fP && null !== (sP = fP.metadata) && void 0 !== sP && null !== (SP  … [truncated]
+       return !!(null !== (Qe = ee.metadata) && void 0 !== Qe && null !== (je = Qe.Rk) && void 0 !== je && null !== (le = je.extras) && void 0 !== le && le.bloxdProcessed || null !== (Me = ee.parent) && void 0 !== Me && null !== (ae = Me.metadata) && void 0 !== ae && null !== (Re  … [truncated]
```

#### 2909. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L22281` → after: `L21769`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R21769) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L21769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L21769) · [Before (L22281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L22281)

```diff
-         PP.rg.set(JP, JP, JP), PP.bakeCurrentTransformIntoVertices(!1)
+         ee.JK.set(Qe, Qe, Qe), ee.bakeCurrentTransformIntoVertices(!1)
```

#### 2910. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L22287` → after: `L21775`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R21775) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L21775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L21775) · [Before (L22287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L22287)

```diff
-       return (0, fP.w)(`v${zP}|${JSON.stringify(PP)}|${JP}`)
+       return (0, Me.v)(`v${fe}|${JSON.stringify(ee)}|${Qe}`)
```

#### 2911. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L22308` → after: `L21796`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R21796) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L21796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L21796) · [Before (L22308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L22308)

```diff
-         }(PP)) || void 0 === RP || null === (AP = RP.extras) || void 0 === AP ? void 0 : AP.bloxdBuildHash) && void 0 !== JP ? JP : null
+         }(ee)) || void 0 === je || null === (le = je.extras) || void 0 === le ? void 0 : le.bloxdBuildHash) && void 0 !== Qe ? Qe : null
```

#### 2912. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L22321-L22322` → after: `L21809-L21810`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R21809) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L21809-L21810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L21809-L21810) · [Before (L22321-L22322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L22321-L22322)

```diff
-         RP = AP.Cy.One(),
-         fP = new AP.Cy;
+         je = le.Qf.One(),
+         Me = new le.Qf;
```

#### 2913. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L22329` → after: `L21817`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R21817) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L21817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L21817) · [Before (L22329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L22329)

```diff
-         const PP = AP.Matrix.Compose(RP, AP.Quaternion.RotationYawPitchRoll(jP, vP, 0), new AP.Cy(wP, IP, gP)),
+         const ee = le.Matrix.Compose(je, le.Quaternion.RotationYawPitchRoll(ie, Ae, 0), new le.Qf(re, oe, Ke)),
```

#### 2914. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L22331` → after: `L21819`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R21819) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L21819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L21819) · [Before (L22331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L22331)

```diff
-         for (let RP = 0; RP < sP.length; RP += 3) AP.Cy.TransformCoordinatesFromFloatsToRef(sP[RP], sP[RP + 1], sP[RP + 2], PP, fP), JP.positions.push(fP.x, fP.y, fP.z), AP.Cy.TransformNormalFromFloatsToRef(SP[RP], SP[RP + 1], SP[RP + 2], PP, fP), JP.normals.push(fP.x, fP.y, fP.z … [truncated]
+         for (let je = 0; je < ae.length; je += 3) le.Qf.TransformCoordinatesFromFloatsToRef(ae[je], ae[je + 1], ae[je + 2], ee, Me), Qe.positions.push(Me.x, Me.y, Me.z), le.Qf.TransformNormalFromFloatsToRef(Re[je], Re[je + 1], Re[je + 2], ee, Me), Qe.normals.push(Me.x, Me.y, Me.z … [truncated]
```

#### 2915. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L22338` → after: `L21826`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R21826) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L21826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L21826) · [Before (L22338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L22338)

```diff
-   41980: (PP, JP, RP) => {
+   41909: (ee, Qe, je) => {
```

#### 2916. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L22342-L22343` → after: `L21831`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R21831) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L21831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L21831) · [Before (L22342-L22343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L22342-L22343)

```diff
-       i: () => BJ,
-       m: () => SR
+       j: () => Rj
```

#### 2917. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L22345-L22347` → after: `L21833-L21835`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R21833) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L21833-L21835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L21833-L21835) · [Before (L22345-L22347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L22345-L22347)

```diff
-     var AP = RP(40906),
-       fP = (RP(3007), RP(41725)),
-       sP = RP(41989),
+     var le = je(40840),
+       Me = (je(2960), je(41656)),
+       ae = je(41912),
```

#### 2918. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L22350` → after: `L21838`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R21838) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L21838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L21838) · [Before (L22350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L22350)

```diff
-       lP = RP(11740);
+       Ye = je(11733);
```

#### 2919. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L22353` → after: `L21841`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R21841) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L21841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L21841) · [Before (L22353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L22353)

```diff
-       return new Set(lP.i.filter((PP => "water" === PP.family)).flatMap((JP => {
+       return new Set(Ye.p.filter((ee => "water" === ee.family)).flatMap((Qe => {
```

#### 2920. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L22359` → after: `L21847`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R21847) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L21847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L21847) · [Before (L22359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L22359)

```diff
-         return [...PP ? [fP] : [], RP, (0, lP.c)(RP), ...(0, lP.e)(RP, AP)]
+         return [...ee ? [Me] : [], je, (0, Ye.g)(je), ...(0, Ye.k)(je, le)]
```

#### 2921. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L22368` → after: `L21856`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R21856) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L21856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L21856) · [Before (L22368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L22368)

```diff
-       let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : lP.b;
+       let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Ye.d;
```

#### 2922. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L22373` → after: `L21861`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R21861) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L21861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L21861) · [Before (L22373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L22373)

```diff
-       let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : lP.b;
+       let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Ye.d;
```

#### 2923. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L22376` → after: `L21864`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R21864) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L21864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L21864) · [Before (L22376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L22376)

```diff
-     const vP = new Set(lP.i.filter((PP => "lava" === PP.family)).flatMap((PP => {
+     const Ae = new Set(Ye.p.filter((ee => "lava" === ee.family)).flatMap((ee => {
```

#### 2924. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L22382` → after: `L21870`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R21870) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L21870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L21870) · [Before (L22382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L22382)

```diff
-       return [AP, JP, (0, lP.c)(JP), ...(0, lP.e)(JP, RP)]
+       return [le, Qe, (0, Ye.g)(Qe), ...(0, Ye.k)(Qe, je)]
```

#### 2925. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L22388-L22404` → after: `L21876-L21892`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R21876) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L21876-L21892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L21876-L21892) · [Before (L22388-L22404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L22388-L22404)

```diff
-     var zP = RP(41952),
-       pP = RP(23),
-       xP = RP(756),
-       LP = RP(5319),
-       HP = RP(41732),
-       ZP = RP(5324),
-       nP = RP(16),
-       DP = RP(3016),
-       TP = (RP(3127), RP(41803)),
-       hP = RP(41117),
-       aP = RP(41174),
-       YP = RP(40965),
-       iP = RP(41139),
-       WP = RP(41079),
-       mP = RP(41827),
-       OP = RP(41427),
- ... (1 more removed lines; see GitHub link above)
+     var fe = je(41878),
+       Ne = je(28),
+       Pe = je(713),
+       me = je(5312),
+       pe = je(41659),
+       ce = je(5315),
+       ve = je(20),
+       Se = je(2981),
+       he = (je(3077), je(41765)),
+       Ge = je(41080),
+       Fe = je(41137),
+       ge = je(40907),
+       te = je(41099),
+       Be = je(41032),
+       ze = je(41784),
+       Le = je(41369),
+ ... (1 more added lines; see GitHub link above)
```

#### 2926. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L22408-L22409` → after: `L21896-L21897`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R21896) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L21896-L21897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L21896-L21897) · [Before (L22408-L22409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L22408-L22409)

```diff
-       (0, rP.c)(PP);
-       const RP = LP.c.getTexture(JP, ZP.k.BLOCK).url,
+       (0, Te.e)(ee);
+       const je = me.d.getTexture(Qe, ce.k.BLOCK).url,
```

#### 2927. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L22412` → after: `L21900`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R21900) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L21900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L21900) · [Before (L22412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L22412)

```diff
-       const fP = (0, iP.o)(PP, {
+       const Me = (0, te.v)(ee, {
```

#### 2928. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L22416` → after: `L21904`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R21904) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L21904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L21904) · [Before (L22416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L22416)

```diff
-           samplingMode: iP.d.nearestNearestMipLinear,
+           samplingMode: te.h.nearestNearestMipLinear,
```

#### 2929. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L22418-L22419` → after: `L21906-L21907`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R21906) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L21906-L21907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L21906-L21907) · [Before (L22418-L22419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L22418-L22419)

```diff
-             wrapU: iP.b.clamp,
-             wrapV: iP.b.clamp,
+             wrapU: te.c.clamp,
+             wrapV: te.c.clamp,
```

#### 2930. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L22425-L22427` → after: `L21913-L21915`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R21913) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L21913-L21915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L21913-L21915) · [Before (L22425-L22427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L22425-L22427)

```diff
-         } = (0, hP.d)({
-           name: `${JP}BlockModelMeshMat`,
-           Rp: PP,
+         } = (0, Ge.c)({
+           name: `${Qe}BlockModelMeshMat`,
+           KN: ee,
```

#### 2931. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L22430` → after: `L21918`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R21918) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L21918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L21918) · [Before (L22430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L22430)

```diff
-             transparencyMode: WP.d.MATERIAL_ALPHATEST,
+             transparencyMode: Be.e.MATERIAL_ALPHATEST,
```

#### 2932. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L22450` → after: `L21938`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R21938) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L21938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L21938) · [Before (L22450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L22450)

```diff
-       return (0, mP.o)((0, DP.h)().og, PP, (0, OP.h)({
+       return (0, ze.q)((0, Se.i)().CK, ee, (0, Le.k)({
```

#### 2933. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L22465-L22466` → after: `L21953-L21954`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R21953) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L21953-L21954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L21953-L21954) · [Before (L22465-L22466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L22465-L22466)

```diff
-         const RP = cP(`${JP}CstmPlnMdl1`);
-         RP.sp = !1, RP.rotation.set(...GP.rotation), RP.bakeCurrentTransformIntoVertices();
+         const je = We(`${Qe}CstmPlnMdl1`);
+         je.AN = !1, je.rotation.set(...ne.rotation), je.bakeCurrentTransformIntoVertices();
```

#### 2934. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L22470-L22471` → after: `L21958-L21959`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R21958) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L21958-L21959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L21958-L21959) · [Before (L22470-L22471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L22470-L22471)

```diff
-       const SP = (0, mP.m)(fP, sP.size > 1, !1);
-       return SP.sp = !1, SP
+       const Re = (0, ze.n)(Me, ae.size > 1, !1);
+       return Re.AN = !1, Re
```

#### 2935. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L22502` → after: `L21990`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R21990) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L21990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L21990) · [Before (L22502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L22502)

```diff
-     const eP = new YP.Cy(.5, .5, .5);
+     const He = new ge.Qf(.5, .5, .5);
```

#### 2936. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L22506` → after: `L21994`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R21994) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L21994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L21994) · [Before (L22506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L22506)

```diff
-           const RP = YP.Matrix.Compose(YP.Cy.One(), YP.Quaternion.RotationYawPitchRoll(PP.rotation[1], PP.rotation[0], PP.rotation[2]), YP.Cy.FromArray(PP.position)),
+           const je = ge.Matrix.Compose(ge.Qf.One(), ge.Quaternion.RotationYawPitchRoll(ee.rotation[1], ee.rotation[0], ee.rotation[2]), ge.Qf.FromArray(ee.position)),
```

#### 2937. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L22510` → after: `L21998`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R21998) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L21998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L21998) · [Before (L22510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L22510)

```diff
-               rg: sP
+               JK: ae
```

#### 2938. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L22515-L22517` → after: `L22003-L22005`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R22003) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L22003-L22005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L22003-L22005) · [Before (L22515-L22517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L22515-L22517)

```diff
-         fP = YP.Cy.TransformCoordinates(YP.Cy.Zero(), AP),
-         sP = YP.Cy.TransformNormal(new YP.Cy(1, 0, 0), AP),
-         SP = YP.Cy.TransformNormal(new YP.Cy(0, 1, 0), AP),
+         Me = ge.Qf.TransformCoordinates(ge.Qf.Zero(), le),
+         ae = ge.Qf.TransformNormal(new ge.Qf(1, 0, 0), le),
+         Re = ge.Qf.TransformNormal(new ge.Qf(0, 1, 0), le),
```

#### 2939. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L22523` → after: `L22011`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R22011) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L22011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L22011) · [Before (L22523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L22523)

```diff
-         texture: LP.c.getTexture(JP, ZP.k.BLOCK).url
+         texture: me.d.getTexture(Qe, ce.k.BLOCK).url
```

#### 2940. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L22533` → after: `L22021`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R22021) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L22021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L22021) · [Before (L22533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L22533)

```diff
-           return kP("CentreCross" === RP ? NP : PP.customPlanesInfo).map((PP => {
+           return ye("CentreCross" === je ? Je : ee.customPlanesInfo).map((ee => {
```

#### 2941. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L22565` → after: `L22053`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R22053) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L22053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L22053) · [Before (L22565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L22565)

```diff
-       (0, rP.c)(PP);
+       (0, Te.e)(ee);
```

#### 2942. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L22571` → after: `L22059`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R22059) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L22059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L22059) · [Before (L22571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L22571)

```diff
-       return UP(PP, JP, QP(PP, JP.name, fP.c))
+       return xe(ee, Qe, ke(ee, Qe.name, Me.b))
```

#### 2943. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L22575` → after: `L22063`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R22063) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L22063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L22063) · [Before (L22575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L22575)

```diff
-       return UP(PP, JP, QP(PP, JP.name, fP.d), RP)
+       return xe(ee, Qe, ke(ee, Qe.name, Me.f), je)
```

#### 2944. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L22579` → after: `L22067`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R22067) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L22067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L22067) · [Before (L22579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L22579)

```diff
-       const fP = HP.d.getBlockAtlasMaterialForPlacement(PP, !!JP.transTex, !!JP.unlitStandaloneMesh),
+       const Me = pe.e.getBlockAtlasMaterialForPlacement(ee, !!Qe.transTex, !!Qe.unlitStandaloneMesh),
```

#### 2945. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L22585` → after: `L22073`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R22073) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L22073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L22073) · [Before (L22585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L22585)

```diff
-       return sP.lD(!0), sP
+       return ae.sG(!0), ae
```

#### 2946. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L22587-L22593` → after: `L22075-L22081`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R22075) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L22075-L22081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L22075-L22081) · [Before (L22587-L22593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L22587-L22593)

```diff
-     var tP = RP(11693),
-       bP = RP(433),
-       VP = RP(41893),
-       EP = RP(11696),
-       uP = RP(6095),
-       PJ = RP(41822),
-       JJ = RP(41074);
+     var Ee = je(11682),
+       Ve = je(430),
+       ue = je(41824),
+       Ze = je(11686),
+       De = je(6075),
+       eQ = je(41780),
+       QQ = je(41029);
```

#### 2947. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L22597` → after: `L22085`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R22085) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L22085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L22085) · [Before (L22597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L22597)

```diff
-         cA: RP,
+         bl: je,
```

#### 2948. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L22609` → after: `L22097`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R22097) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L22097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L22097) · [Before (L22609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L22609)

```diff
-           cA: RP[1],
+           bl: je[1],
```

#### 2949. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L22614-L22615` → after: `L22102-L22103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R22102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L22102-L22103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L22102-L22103) · [Before (L22614-L22615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L22614-L22615)

```diff
-       }(JP((0, EP.p)(PP.postPiece, null))), SP = YP.Matrix.Translation(-fP, -RP, -sP).multiply(YP.Matrix.Scaling(1 / AP, 1 / AP, 1 / AP)).multiply(YP.Matrix.Translation(0, -.5, 0)), GP = (PP, RP) => {
-         const AP = AP => (0, PJ.h)((0, PJ.c)(JP((0, EP.p)(PP, AP))), RP.m);
+       }(Qe((0, Ze.k)(ee.postPiece, null))), Re = ge.Matrix.Translation(-Me, -je, -ae).multiply(ge.Matrix.Scaling(1 / le, 1 / le, 1 / le)).multiply(ge.Matrix.Translation(0, -.5, 0)), ne = (ee, je) => {
+         const le = le => (0, eQ.f)((0, eQ.c)(Qe((0, Ze.k)(ee, le))), je.m);
```

#### 2950. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L22618` → after: `L22106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R22106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L22106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L22106) · [Before (L22618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L22618)

```diff
-           arms: EP.s.map(((PP, JP) => AP(JP)))
+           arms: Ze.p.map(((ee, Qe) => le(Qe)))
```

#### 2951. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L22626` → after: `L22114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R22114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L22114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L22114) · [Before (L22626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L22626)

```diff
-           arms: lP.arms.map(((PP, JP) => (0, PJ.e)([
+           arms: Ye.arms.map(((ee, Qe) => (0, eQ.d)([
```

#### 2952. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L22640` → after: `L22128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R22128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L22128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L22128) · [Before (L22640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L22640)

```diff
-       return (0, PJ.e)([RP, ...fP].map((PP => [PP, null])))
+       return (0, eQ.d)([je, ...Me].map((ee => [ee, null])))
```

#### 2953. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L22652-L22653` → after: `L22140-L22141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R22140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L22140-L22141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L22140-L22141) · [Before (L22652-L22653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L22652-L22653)

```diff
-       if (!AP) throw new Error(`"${RP}" has no node named "${JP}"`);
-       if (!AP.length) throw new Error(`"${RP}" node "${JP}" has no mesh`);
+       if (!le) throw new Error(`"${je}" has no node named "${Qe}"`);
+       if (!le.length) throw new Error(`"${je}" node "${Qe}" has no mesh`);
```

#### 2954. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L22655-L22656` → after: `L22143-L22144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R22143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L22143-L22144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L22143-L22144) · [Before (L22655-L22656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L22655-L22656)

```diff
-         const RP = (0, JJ.u)(PP, JP);
-         return (0, PJ.h)(RP, PP.worldMatrix(JP, !1)),
+         const je = (0, QQ.r)(ee, Qe);
+         return (0, eQ.f)(je, ee.worldMatrix(Qe, !1)),
```

#### 2955. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L22670` → after: `L22158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R22158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L22158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L22158) · [Before (L22670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L22670)

```diff
-       return (0, PJ.e)(fP)
+       return (0, eQ.d)(Me)
```

#### 2956. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L22672` → after: `L22160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R22160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L22160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L22160) · [Before (L22672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L22672)

```diff
-     var SJ = RP(41787);
+     var RQ = je(41732);
```

#### 2957. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L22674` → after: `L22162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R22162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L22162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L22162) · [Before (L22674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L22674)

```diff
-         fence: EP.w
+         fence: Ze.t
```

#### 2958. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L22680-L22681` → after: `L22168-L22169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R22168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L22168-L22169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L22168-L22169) · [Before (L22680-L22681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L22680-L22681)

```diff
-       const AP = LP.c.getModel(JP, ZP.h.BLOCK).url,
-         fP = await (0, aP.h)("", PP, AP, (() => LP.c.getModelOverride(JP) ? {
+       const le = me.d.getModel(Qe, ce.h.BLOCK).url,
+         Me = await (0, Fe.k)("", ee, le, (() => me.d.getModelOverride(Qe) ? {
```

#### 2959. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L22684` → after: `L22172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R22172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L22172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L22172) · [Before (L22684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L22684)

```diff
-             rootUrl: LP.c.getModel(JP, ZP.h.BLOCK, !0).url
+             rootUrl: me.d.getModel(Qe, ce.h.BLOCK, !0).url
```

#### 2960. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L22691` → after: `L22179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R22179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L22179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L22179) · [Before (L22691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L22691)

```diff
-       return JP ? RP & EP.i ? PP.stackedPost : PP.post : PP.top
+       return Qe ? je & Ze.f ? ee.stackedPost : ee.post : ee.top
```

#### 2961. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L22696` → after: `L22184`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R22184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L22184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L22184) · [Before (L22696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L22696)

```diff
-       const sP = GP.v[(0, uP.m)(JP.textureInfo)];
+       const ae = ne.y[(0, De.l)(Qe.textureInfo)];
```

#### 2962. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L22702` → after: `L22190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R22190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L22190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L22190) · [Before (L22702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L22702)

```diff
-         for (let fP = 1; fP < RP.length; fP += 2) RP[fP] = (0, SJ.h)(JP, RP[fP], AP)
+         for (let Me = 1; Me < je.length; Me += 2) je[Me] = (0, RQ.i)(Qe, je[Me], le)
```

#### 2963. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L22708` → after: `L22196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R22196) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L22196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L22196) · [Before (L22708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L22708)

```diff
-         } = null !== (fP = AP.named) && void 0 !== fP ? fP : {},
+         } = null !== (Me = le.named) && void 0 !== Me ? Me : {},
```

#### 2964. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L22710` → after: `L22198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R22198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L22198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L22198) · [Before (L22710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L22710)

```diff
-         gP = (0, mP.o)((0, DP.h)().og, RP, {
+         Ke = (0, ze.q)((0, Se.i)().CK, je, {
```

#### 2965. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L22715` → after: `L22203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R22203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L22203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L22203) · [Before (L22715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L22715)

```diff
-             color: (0, JJ.q)(SP, JJ.b, lP)
+             color: (0, QQ.o)(Re, QQ.c, Ye)
```

#### 2966. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L22718` → after: `L22206`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R22206) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L22206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L22206) · [Before (L22718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L22718)

```diff
-       return gP.material = HP.d.getBlockAtlasMaterialForPlacement(PP, !!JP.transTex, !!JP.unlitStandaloneMesh), gP.sp = !1, gP
+       return Ke.material = pe.e.getBlockAtlasMaterialForPlacement(ee, !!Qe.transTex, !!Qe.unlitStandaloneMesh), Ke.AN = !1, Ke
```

#### 2967. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L22722` → after: `L22210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R22210) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L22210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L22210) · [Before (L22722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L22722)

```diff
-       if (!RP) throw new Error(`"${JP.name}" has no connecting model GLB for model "${JP.model}"`);
+       if (!je) throw new Error(`"${Qe.name}" has no connecting model GLB for model "${Qe.model}"`);
```

#### 2968. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L22727-L22728` → after: `L22215-L22216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R22215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L22215-L22216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L22215-L22216) · [Before (L22727-L22728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L22727-L22728)

```diff
-       }(PP, RP), fP = void 0 !== JP.attachedTop, sP = fP ? [...EP.h, ...EP.h.map((PP => PP | EP.i))] : EP.h, SP = new Map;
-       for (const GP of sP) SP.set(GP, (() => vJ(PP, JP, `${JP.name}|${GP}ConnectingModel`, AJ(jJ(AP, fP, GP), GP))));
+       }(ee, je), Me = void 0 !== Qe.attachedTop, ae = Me ? [...Ze.c, ...Ze.c.map((ee => ee | Ze.f))] : Ze.c, Re = new Map;
+       for (const ne of ae) Re.set(ne, (() => AQ(ee, Qe, `${Qe.name}|${ne}ConnectingModel`, lQ(iQ(le, Me, ne), ne))));
```

#### 2969. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L22734-L22735` → after: `L22222-L22223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R22222) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L22222-L22223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L22222-L22223) · [Before (L22734-L22735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L22734-L22735)

```diff
-       if (!RP) throw new Error(`"${PP}" variants registered before its connecting meshes were built`);
-       return RP.get((0, EP.q)(JP))
+       if (!je) throw new Error(`"${ee}" variants registered before its connecting meshes were built`);
+       return je.get((0, Ze.l)(Qe))
```

#### 2970. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L22737` → after: `L22225`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R22225) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L22225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L22225) · [Before (L22737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L22737)

```diff
-     var pJ = RP(11703);
+     var NQ = je(11694);
```

#### 2971. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L22755` → after: `L22243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R22243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L22243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L22243) · [Before (L22755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L22755)

```diff
-       const [JP, RP] = pJ.o.bottom.map(PP), {
+       const [Qe, je] = NQ.i.bottom.map(ee), {
```

#### 2972. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L22761-L22762` → after: `L22249-L22250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R22249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L22249-L22250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L22249-L22250) · [Before (L22761-L22762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L22761-L22762)

```diff
-           left: (0, PJ.h)((0, PJ.c)(RP), JP.m),
-           right: (0, PJ.h)((0, PJ.c)(AP), JP.m)
+           left: (0, eQ.f)((0, eQ.c)(je), Qe.m),
+           right: (0, eQ.f)((0, eQ.c)(le), Qe.m)
```

#### 2973. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L22764` → after: `L22252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R22252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L22252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L22252) · [Before (L22764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L22764)

```diff
-       }, [lP, wP] = pJ.o.top.map(PP);
+       }, [Ye, re] = NQ.i.top.map(ee);
```

#### 2974. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L22776` → after: `L22264`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R22264) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L22264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L22264) · [Before (L22776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L22776)

```diff
-       return (0, PJ.h)((0, PJ.c)(PP), SP.m)
+       return (0, eQ.f)((0, eQ.c)(ee), Re.m)
```

#### 2975. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L22785` → after: `L22273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R22273) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L22273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L22273) · [Before (L22785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L22785)

```diff
-         SP = (0, PJ.e)([
+         Re = (0, eQ.d)([
```

#### 2976. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L22789` → after: `L22277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R22277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L22277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L22277) · [Before (L22789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L22789)

```diff
-       return (0, PJ.h)(SP, YP.Matrix.RotationY((JP - 1) * Math.PI / 2).m)
+       return (0, eQ.f)(Re, ge.Matrix.RotationY((Qe - 1) * Math.PI / 2).m)
```

#### 2977. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L22796` → after: `L22284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R22284) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L22284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L22284) · [Before (L22796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L22796)

```diff
-       return `${PP}|${JP}`
+       return `${ee}|${Qe}`
```

#### 2978. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L22801` → after: `L22289`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R22289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L22289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L22289) · [Before (L22801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L22801)

```diff
-       if (!AP) throw new Error(`"${PP}" variants registered before its fence gate meshes were built`);
+       if (!le) throw new Error(`"${ee}" variants registered before its fence gate meshes were built`);
```

#### 2979. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L22804` → after: `L22292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R22292) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L22292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L22292) · [Before (L22804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L22804)

```diff
-     var YJ = RP(41899);
+     var gQ = je(41829);
```

#### 2980. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L22808` → after: `L22296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R22296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L22296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L22296) · [Before (L22808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L22808)

```diff
-       OJ = new Set((0, lP.k)());
+       LQ = new Set((0, Ye.q)());
```

#### 2981. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L22819` → after: `L22307`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R22307) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L22307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L22307) · [Before (L22819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L22819)

```diff
-         return (JP.endsWith(" Leaves") || RP) && (fP |= YJ.b.vegetation), ("Dirt" === JP || JP.endsWith(" Dirt") || JP.endsWith(" Soil") || RP) && (fP |= YJ.b.dirt), (iJ.has(JP) || AP) && (fP |= YJ.b.sand), (WJ.has(JP) || AP || JP.endsWith(" Ore") || mJ.test(JP)) && (fP |= YJ.b.r … [truncated]
+         return (Qe.endsWith(" Leaves") || je) && (Me |= gQ.c.vegetation), ("Dirt" === Qe || Qe.endsWith(" Dirt") || Qe.endsWith(" Soil") || je) && (Me |= gQ.c.dirt), (tQ.has(Qe) || le) && (Me |= gQ.c.sand), (BQ.has(Qe) || le || Qe.endsWith(" Ore") || zQ.test(Qe)) && (Me |= gQ.c.r … [truncated]
```

#### 2982. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L22825` → after: `L22313`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R22313) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L22313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L22313) · [Before (L22825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L22825)

```diff
-             return YJ.b.slab;
+             return gQ.c.slab;
```

#### 2983. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L22827` → after: `L22315`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R22315) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L22315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L22315) · [Before (L22827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L22827)

```diff
-             return YJ.b.stairs
+             return gQ.c.stairs
```

#### 2984. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L22829` → after: `L22317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R22317) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L22317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L22317) · [Before (L22829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L22829)

```diff
-         return RP && rJ.has(RP) ? YJ.b.flat | (XJ.has(AP) ? 0 : YJ.b.vegetation) : RP && oJ.has(AP) ? YJ.b.vegetation : 0
+         return je && TQ.has(je) ? gQ.c.flat | (UQ.has(le) ? 0 : gQ.c.vegetation) : je && qQ.has(le) ? gQ.c.vegetation : 0
```

#### 2985. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L22832-L22837` → after: `L22320-L22325`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R22320) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L22320-L22325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L22320-L22325) · [Before (L22832-L22837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L22832-L22837)

```diff
-     var cJ = RP(41131),
-       FJ = RP(41148),
-       kJ = RP(41995),
-       qJ = RP(5441),
-       eJ = RP(6362),
-       dJ = RP(42004);
+     var WQ = je(41087),
+       CQ = je(41113),
+       yQ = je(41918),
+       IQ = je(5422),
+       HQ = je(6355),
+       sQ = je(41921);
```

#### 2986. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L22841` → after: `L22329`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R22329) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L22329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L22329) · [Before (L22841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L22841)

```diff
-       return [PP.animTextures.length - 1, 1, null !== (JP = PP.animationInterval) && void 0 !== JP ? JP : 200]
+       return [ee.animTextures.length - 1, 1, null !== (Qe = ee.animationInterval) && void 0 !== Qe ? Qe : 200]
```

#### 2987. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L22845` → after: `L22333`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R22333) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L22333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L22333) · [Before (L22845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L22845)

```diff
-       (0, qJ.k)(function() {
+       (0, IQ.j)(function() {
```

#### 2988. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L22847` → after: `L22335`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R22335) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L22335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L22335) · [Before (L22847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L22847)

```diff
-         for (const JP of [GP.f, AP.t])
+         for (const Qe of [ne.l, le.t])
```

#### 2989. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L22852-L22853` → after: `L22340-L22341`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R22340) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L22340-L22341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L22340-L22341) · [Before (L22852-L22853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L22852-L22853)

```diff
-         return Array.from(PP, (PP => null !== PP && void 0 !== PP ? PP : ""))
-       }()), await (0, eJ.r)("block textures");
+         return Array.from(ee, (ee => null !== ee && void 0 !== ee ? ee : ""))
+       }()), await (0, HQ.s)("block textures");
```

#### 2990. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L22860-L22861` → after: `L22348-L22349`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R22348) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L22348-L22349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L22348-L22349) · [Before (L22860-L22861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L22860-L22861)

```diff
-         IP = RP(42010);
-       wP(new window.FontFace("Jetbrains Mono", `url(${IP})`).load().then((PP => {
+         oe = je(41923);
+       re(new window.FontFace("Jetbrains Mono", `url(${oe})`).load().then((ee => {
```

#### 2991. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L22863` → after: `L22351`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R22351) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L22351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L22351) · [Before (L22863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L22863)

```diff
-       }))), PP.pY.nsP({
+       }))), ee.qL.Kae({
```

#### 2992. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L22865-L22866` → after: `L22353-L22354`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R22353) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L22353-L22354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L22353-L22354) · [Before (L22865-L22866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L22865-L22866)

```diff
-       }), (0, aP.k)(), await LP.c.requiredAssetsAreGenerated();
-       const vP = LP.c.getGenerationFailure();
+       }), (0, Fe.m)(), await me.d.requiredAssetsAreGenerated();
+       const Ae = me.d.getGenerationFailure();
```

#### 2993. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L22868-L22872` → after: `L22356-L22360`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R22356) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L22356-L22360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L22356-L22360) · [Before (L22868-L22872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L22868-L22872)

```diff
-       await (0, eJ.r)("items object"), (0, fP.r)(), await (0, eJ.r)("pick helper"), DP.i.localPlayerPickActionHelper = new zP.b(PP, PP.gM), await (0, eJ.r)("block atlas");
-       const TP = LP.c.getBlockAtlasArr(),
-         YP = LP.c.getBlockAtlasPixels(),
-         WP = LP.c.getBlockAtlasWidth(),
-         rP = GP.s.flatMap((PP => {
+       await (0, HQ.s)("items object"), (0, Me.s)(), await (0, HQ.s)("pick helper"), Se.k.localPlayerPickActionHelper = new fe.b(ee, ee.TE), await (0, HQ.s)("block atlas");
+       const he = me.d.getBlockAtlasArr(),
+         ge = me.d.getBlockAtlasPixels(),
+         Be = me.d.getBlockAtlasWidth(),
+         Te = ne.w.flatMap((ee => {
```

#### 2994. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L22881-L22882` → after: `L22369-L22370`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R22369) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L22369-L22370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L22369-L22370) · [Before (L22881-L22882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L22881-L22882)

```diff
-       const XP = PP.og.Lz();
-       HP.d.setUseWebGL2(XP);
+       const Ue = ee.CK.zf();
+       pe.e.setUseWebGL2(Ue);
```

#### 2995. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L22885-L22886` → after: `L22373-L22374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R22373) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L22373-L22374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L22373-L22374) · [Before (L22885-L22886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L22885-L22886)

```diff
-       nP.e.get("clientEscMenuOptions").disableTexAtlas && !PP.xy && (oP = !1, NP = "options");
-       let cP = LP.c.getImagesPerAtlas();
+       ve.d.get("clientEscMenuOptions").disableTexAtlas && !ee.Uw && (qe = !1, Je = "options");
+       let We = me.d.getImagesPerAtlas();
```

#### 2996. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L22888` → after: `L22376`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R22376) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L22376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L22376) · [Before (L22888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L22888)

```diff
-         const PP = `imagesPerAtlas = ${cP}`;
+         const ee = `imagesPerAtlas = ${We}`;
```

#### 2997. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L22891-L22893` → after: `L22379-L22381`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R22379) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L22379-L22381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L22379-L22381) · [Before (L22891-L22893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L22891-L22893)

```diff
-       const FP = PP.og.engine.getCaps().texture2DArrayMaxLayerCount;
-       oP && XP && FP < cP[0] && (oP = !1, NP = `maxLayerCount = ${FP}, layerCount = ${cP[0]}`);
-       const kP = PP.og.engine.getCaps().maxTextureSize,
+       const Ce = ee.CK.engine.getCaps().texture2DArrayMaxLayerCount;
+       qe && Ue && Ce < We[0] && (qe = !1, Je = `maxLayerCount = ${Ce}, layerCount = ${We[0]}`);
+       const ye = ee.CK.engine.getCaps().maxTextureSize,
```

#### 2998. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L22895-L22896` → after: `L22383-L22384`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R22383) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L22383-L22384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L22383-L22384) · [Before (L22895-L22896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L22895-L22896)

```diff
-       oP && kP < qP && (oP = !1, NP = `maxTextureSize = ${kP}, textureSize = ${qP}`), console.log("Graphics backend", null !== (JP = null === (sP = PP.og.jz) || void 0 === sP ? void 0 : sP.backendName) && void 0 !== JP ? JP : `webgl${PP.og.engine.Zz}`, "useTexAtlas", oP, "reason" … [truncated]
-       const eP = Math.floor(Object.keys((0, bP.fb)(GP.f)).length / 50);
+       qe && ye < Ie && (qe = !1, Je = `maxTextureSize = ${ye}, textureSize = ${Ie}`), console.log("Graphics backend", null !== (Qe = null === (ae = ee.CK.hf) || void 0 === ae ? void 0 : ae.backendName) && void 0 !== Qe ? Qe : `webgl${ee.CK.engine.Lf}`, "useTexAtlas", qe, "reason" … [truncated]
+       const He = Math.floor(Object.keys((0, Ve.$)(ne.l)).length / 50);
```

#### 2999. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L22898` → after: `L22386`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R22386) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L22386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L22386) · [Before (L22898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L22898)

```diff
-         KP += 1, KP % 50 === 0 && (pP.m.lg("matchmakeAndPlayStepCompleted", {
+         be += 1, be % 50 === 0 && (Ne.i.iK("matchmakeAndPlayStepCompleted", {
```

#### 3000. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L22903` → after: `L22391`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R22391) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L22391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L22391) · [Before (L22903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L22903)

```diff
-         }))), await (0, eJ.r)(`block ${PP}`)
+         }))), await (0, HQ.s)(`block ${ee}`)
```

#### 3001. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L22906-L22907` → after: `L22394-L22395`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R22394) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L22394-L22395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L22394-L22395) · [Before (L22906-L22907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L22906-L22907)

```diff
-       for (const RP in (0, bP.fb)(GP.f)) {
-         const JP = GP.f[RP],
+       for (const je in (0, Ve.$)(ne.l)) {
+         const Qe = ne.l[je],
```

#### 3002. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L22911` → after: `L22399`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R22399) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L22399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L22399) · [Before (L22911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L22911)

```diff
-           if (RR(GP.f[PP], JP)) {
+           if (jj(ne.l[ee], Qe)) {
```

#### 3003. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L22917` → after: `L22405`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R22405) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L22405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L22405) · [Before (L22917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L22917)

```diff
-           await (0, eJ.r)(`block ${RP} model`);
+           await (0, HQ.s)(`block ${je} model`);
```

#### 3004. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L22920` → after: `L22408`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R22408) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L22408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L22408) · [Before (L22920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L22920)

```diff
-               JRP: await PR(JP.model).getMesh(PP.og.YM(), JP),
+               Qje: await ej(Qe.model).getMesh(ee.CK.yE(), Qe),
```

#### 3005. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L22923-L22929` → after: `L22411-L22417`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R22411) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L22411-L22417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L22411-L22417) · [Before (L22923-L22929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L22923-L22929)

```diff
-               Tp: JP.Tp,
-               Jm: AR(RP),
-               Xy: null !== (fP = JP.Xy) && void 0 !== fP ? fP : null,
-               hp: null !== (sP = JP.hp) && void 0 !== sP ? sP : null,
-               Ny: JP.Ny,
-               pM: NJ(RP, JP.model),
-               QJP: () => sR(JP, JP)
+               BN: Qe.BN,
+               Mq: lj(je),
+               Xw: null !== (Me = Qe.Xw) && void 0 !== Me ? Me : null,
+               zN: null !== (ae = Qe.zN) && void 0 !== ae ? ae : null,
+               xw: Qe.xw,
+               qE: JQ(je, Qe.model),
+               OQe: () => aj(Qe, Qe)
```

#### 3006. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L22931` → after: `L22419`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R22419) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L22419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L22419) · [Before (L22931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L22931)

```diff
-             PP.Hg.i4(JP.id, SP), null !== JP.meta.metaStr && await QJ(PP, RP, SP), await dP(RP)
+             ee.SK.R7(Qe.id, Re), null !== Qe.meta.metaStr && await kQ(ee, je, Re), await se(je)
```

#### 3007. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L22937-L22938` → after: `L22425-L22426`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R22425) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L22425-L22426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L22425-L22426) · [Before (L22937-L22938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L22937-L22938)

```diff
-             if ("number" === typeof JP.textureInfo[0]) JP.textureInfo.length > 3 && (fP = !0), PP.Hg.ARP(RP, {
-               CJP: [],
+             if ("number" === typeof Qe.textureInfo[0]) Qe.textureInfo.length > 3 && (Me = !0), ee.SK.lje(je, {
+               XQe: [],
```

#### 3008. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L22940` → after: `L22428`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R22428) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L22428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L22428) · [Before (L22940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L22940)

```diff
-               MJP: fP
+               xQe: Me
```

#### 3009. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L22947-L22954` → after: `L22435-L22442`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R22435) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L22435-L22442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L22435-L22442) · [Before (L22947-L22954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L22947-L22954)

```diff
-                 const GP = `${RP}${SP}`;
-                 if (oP && void 0 !== JP.atlasIdx[SP]) PP.Hg.ARP(GP, {
-                   CJP: TP,
-                   uJP: YP,
-                   PRP: WP,
-                   EJP: JP.atlasIdx[SP],
-                   MJP: fP,
-                   ap: rP
+                 const ne = `${je}${Re}`;
+                 if (qe && void 0 !== Qe.atlasIdx[Re]) ee.SK.lje(ne, {
+                   XQe: he,
+                   DQe: ge,
+                   eje: Be,
+                   ZQe: Qe.atlasIdx[Re],
+                   xQe: Me,
+                   LN: Te
```

#### 3010. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L22959-L22960` → after: `L22447-L22448`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R22447) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L22447-L22448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L22447-L22448) · [Before (L22959-L22960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L22959-L22960)

```diff
-                       CJP: [LP.c.getTexture("string" === typeof JP ? JP : GP, ZP.k.BLOCK).url],
-                       MJP: fP
+                       XQe: [me.d.getTexture("string" === typeof Qe ? Qe : ne, ce.k.BLOCK).url],
+                       xQe: Me
```

#### 3011. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L22962` → after: `L22450`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R22450) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L22450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L22450) · [Before (L22962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L22962)

```diff
-                   ("string" === typeof JP ? 0 : JP.animTextures.length) > 0 && (RP.ap = KJ(JP)), PP.Hg.ARP(GP, RP)
+                   ("string" === typeof Qe ? 0 : Qe.animTextures.length) > 0 && (je.LN = bQ(Qe)), ee.SK.lje(ne, je)
```

#### 3012. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L22968` → after: `L22456`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R22456) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L22456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L22456) · [Before (L22968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L22968)

```diff
-                   const JP = `${RP}${PP}`;
+                   const Qe = `${je}${ee}`;
```

#### 3013. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L22978-L22981` → after: `L22466-L22469`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R22466) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L22466-L22469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L22466-L22469) · [Before (L22978-L22981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L22978-L22981)

```diff
-             if (oP && void 0 !== JP.atlasIdx) PP.Hg.ARP(RP, {
-               CJP: TP,
-               uJP: YP,
-               PRP: WP,
+             if (qe && void 0 !== Qe.atlasIdx) ee.SK.lje(je, {
+               XQe: he,
+               DQe: ge,
+               eje: Be,
```

#### 3014. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L22983-L22989` → after: `L22471-L22477`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R22471) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L22471-L22477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L22471-L22477) · [Before (L22983-L22989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L22983-L22989)

```diff
-               fRP: !1,
-               EJP: JP.atlasIdx[0],
-               MJP: fP && !AP,
-               tJP: AP,
-               bJP: sP,
-               VJP: GP,
-               ap: rP
+               Mje: !1,
+               ZQe: Qe.atlasIdx[0],
+               xQe: Me && !le,
+               EQe: le,
+               VQe: ae,
+               uQe: ne,
+               LN: Te
```

#### 3015. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L22992-L22994` → after: `L22480-L22482`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R22480) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L22480-L22482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L22480-L22482) · [Before (L22992-L22994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L22992-L22994)

```diff
-               const lP = LP.c.getTexture(RP, ZP.k.BLOCK).url;
-               PP.Hg.ARP(RP, {
-                 CJP: [lP],
+               const Ye = me.d.getTexture(je, ce.k.BLOCK).url;
+               ee.SK.lje(je, {
+                 XQe: [Ye],
```

#### 3016. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L22996-L23001` → after: `L22484-L22489`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R22484) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L22484-L22489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L22484-L22489) · [Before (L22996-L23001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L22996-L23001)

```diff
-                 fRP: !1,
-                 MJP: fP,
-                 tJP: AP,
-                 bJP: sP,
-                 VJP: GP,
-                 ap: KJ(JP.textureInfo)
+                 Mje: !1,
+                 xQe: Me,
+                 EQe: le,
+                 VQe: ae,
+                 uQe: ne,
+                 LN: bQ(Qe.textureInfo)
```

#### 3017. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L23006-L23012` → after: `L22494-L22500`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R22494) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L22494-L22500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L22494-L22500) · [Before (L23006-L23012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L23006-L23012)

```diff
-             PP.Hg.ARP(RP, {
-               CJP: TP,
-               uJP: YP,
-               PRP: WP,
-               EJP: AP,
-               MJP: fP,
-               ap: rP
+             ee.SK.lje(je, {
+               XQe: he,
+               DQe: ge,
+               eje: Be,
+               ZQe: le,
+               xQe: Me,
+               LN: Te
```

#### 3018. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L23015-L23018` → after: `L22503-L22506`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R22503) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L22503-L22506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L22503-L22506) · [Before (L23015-L23018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L23015-L23018)

```diff
-             const AP = LP.c.getTexture(JP.textureInfo, ZP.k.BLOCK).url;
-             PP.Hg.ARP(RP, {
-               CJP: [AP],
-               MJP: fP
+             const le = me.d.getTexture(Qe.textureInfo, ce.k.BLOCK).url;
+             ee.SK.lje(je, {
+               XQe: [le],
+               xQe: Me
```

#### 3019. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L23021-L23025` → after: `L22509-L22513`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R22509) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L22509-L22513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L22509-L22513) · [Before (L23021-L23025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L23021-L23025)

```diff
-           PP.Hg.i4(JP.id, {
-             material: void 0 === AP ? RP : AP,
-             Tv: JP.Tv,
-             solid: null !== (BP = JP.solid) && void 0 !== BP ? BP : !JP.Tv,
-             Tp: JP.Tp,
+           ee.SK.R7(Qe.id, {
+             material: void 0 === le ? je : le,
+             HA: Qe.HA,
+             solid: null !== (de = Qe.solid) && void 0 !== de ? de : !Qe.HA,
+             BN: Qe.BN,
```

#### 3020. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L23027-L23030` → after: `L22515-L22518`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R22515) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L22515-L22518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L22515-L22518) · [Before (L23027-L23030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L23027-L23030)

```diff
-             Xy: null !== (QP = JP.Xy) && void 0 !== QP ? QP : null,
-             hp: null !== (CP = JP.hp) && void 0 !== CP ? CP : null,
-             Ny: JP.Ny,
-             pM: NJ(RP, JP.model)
+             Xw: null !== (ke = Qe.Xw) && void 0 !== ke ? ke : null,
+             zN: null !== (Oe = Qe.zN) && void 0 !== Oe ? Oe : null,
+             xw: Qe.xw,
+             qE: JQ(je, Qe.model)
```

#### 3021. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L23032` → after: `L22520`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R22520) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L22520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L22520) · [Before (L23032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L23032)

```diff
-         }(0, fP.A)(RP, JP.id, PP.og.YM(), void 0)
+         }(0, Me.E)(je, Qe.id, ee.CK.yE(), void 0)
```

#### 3022. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L23037` → after: `L22525`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R22525) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L22525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L22525) · [Before (L23037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L23037)

```diff
-         await (0, eJ.r)(`item ${RP}`), (0, fP.A)(RP, JP.id, PP.og.YM(), JP.type)
+         await (0, HQ.s)(`item ${je}`), (0, Me.E)(je, Qe.id, ee.CK.yE(), Qe.type)
```

#### 3023. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L23039` → after: `L22527`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R22527) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L22527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L22527) · [Before (L23039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L23039)

```diff
-       return await (0, eJ.r)("block overlays"),
+       return await (0, HQ.s)("block overlays"),
```

#### 3024. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L23041` → after: `L22529`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R22529) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L22529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L22529) · [Before (L23041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L23041)

```diff
-           const JP = PP.og.YM();
+           const Qe = ee.CK.yE();
```

#### 3025. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L23044` → after: `L22532`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R22532) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L22532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L22532) · [Before (L23044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L23044)

```diff
-             const fP = LP.c.getTexture(`destroy_stage_${AP}`, ZP.k.BLOCK).url,
+             const Me = me.d.getTexture(`destroy_stage_${le}`, ce.k.BLOCK).url,
```

#### 3026. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L23046-L23047` → after: `L22534-L22535`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R22534) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L22534-L22535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L22534-L22535) · [Before (L23046-L23047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L23046-L23047)

```diff
-                 wrapU: iP.b.clamp,
-                 wrapV: iP.b.clamp,
+                 wrapU: te.c.clamp,
+                 wrapV: te.c.clamp,
```

#### 3027. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L23050` → after: `L22538`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R22538) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L22538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L22538) · [Before (L23050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L23050)

```diff
-               SP = (0, iP.o)(JP, {
+               Re = (0, te.v)(Qe, {
```

#### 3028. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L23054` → after: `L22542`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R22542) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L22542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L22542) · [Before (L23054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L23054)

```diff
-                 samplingMode: iP.d.nearestNearestMipLinear,
+                 samplingMode: te.h.nearestNearestMipLinear,
```

#### 3029. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L23058` → after: `L22546`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R22546) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L22546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L22546) · [Before (L23058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L23058)

```diff
-                 transparencyMode: cJ.q.alphaTest,
+                 transparencyMode: WQ.o.alphaTest,
```

#### 3030. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L23063-L23065` → after: `L22551-L22553`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R22551) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L22551-L22553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L22551-L22553) · [Before (L23063-L23065)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L23063-L23065)

```diff
-               lP = (0, hP.d)({
-                 name: `breakingBoxTexture${AP}`,
-                 Rp: JP,
+               Ye = (0, Ge.c)({
+                 name: `breakingBoxTexture${le}`,
+                 KN: Qe,
```

#### 3031. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L23069-L23070` → after: `L22557-L22558`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R22557) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L22557-L22558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L22557-L22558) · [Before (L23069-L23070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L23069-L23070)

```diff
-             null === (RP = PP.og.jz) || void 0 === RP || RP.prepareTexture(SP);
-             const wP = (0, mP.o)(PP.og, `breakingBox${AP}`, (0, OP.c)({
+             null === (je = ee.CK.hf) || void 0 === je || je.prepareTexture(Re);
+             const re = (0, ze.q)(ee.CK, `breakingBox${le}`, (0, Le.d)({
```

#### 3032. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L23075` → after: `L22563`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R22563) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L22563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L22563) · [Before (L23075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L23075)

```diff
-             wP.material = lP, PP.og.Gp(wP), wP.lD(!1), PP.og.GjP.push(wP)
+             re.material = Ye, ee.CK.fN(re), re.sG(!1), ee.CK.JKe.push(re)
```

#### 3033. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L23080-L23084` → after: `L22568-L22572`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R22568) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L22568-L22572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L22568-L22572) · [Before (L23080-L23084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L23080-L23084)

```diff
-             Rp: JP
-           } = PP.og, RP = (0, OP.c)({
-             width: kJ.c,
-             height: kJ.c,
-             depth: kJ.c
+             KN: Qe
+           } = ee.CK, je = (0, Le.d)({
+             width: yQ.g,
+             height: yQ.g,
+             depth: yQ.g
```

#### 3034. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L23086-L23087` → after: `L22574-L22575`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R22574) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L22574-L22575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L22574-L22575) · [Before (L23086-L23087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L23086-L23087)

```diff
-           for (let yP = 0; yP < AP; yP++) fP[4 * yP + 3] = RP.positions[3 * yP + 2] < 0 ? CJ : kJ.g;
-           const sP = (0, mP.o)(PP.og, "highlight", {
+           for (let we = 0; we < le; we++) Me[4 * we + 3] = je.positions[3 * we + 2] < 0 ? OQ : yQ.h;
+           const ae = (0, ze.q)(ee.CK, "highlight", {
```

#### 3035. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L23098` → after: `L22586`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R22586) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L22586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L22586) · [Before (L23098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L23098)

```diff
-               transparencyMode: cJ.q.alphaBlend
+               transparencyMode: WQ.o.alphaBlend
```

#### 3036. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L23100` → after: `L22588`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R22588) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L22588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L22588) · [Before (L23100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L23100)

```diff
-           sP.material = (0, hP.d)({
+           ae.material = (0, Ge.c)({
```

#### 3037. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L23102` → after: `L22590`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R22590) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L22590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L22590) · [Before (L23102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L23102)

```diff
-             Rp: JP,
+             KN: Qe,
```

#### 3038. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L23110` → after: `L22598`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R22598) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L22598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L22598) · [Before (L23110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L23110)

```diff
-           (0, dJ.l)(GP, lP, wP);
+           (0, sQ.i)(ne, Ye, re);
```

#### 3039. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L23112` → after: `L22600`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R22600) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L22600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L22600) · [Before (L23112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L23112)

```diff
-               const SP = (0, mP.r)(PP.og, RP, {
+               const Re = (0, ze.u)(ee.CK, je, {
```

#### 3040. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L23114` → after: `L22602`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R22602) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L22602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L22602) · [Before (L23114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L23114)

```diff
-                 indices: dJ.e
+                 indices: sQ.c
```

#### 3041. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L23116` → after: `L22604`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R22604) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L22604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L22604) · [Before (L23116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L23116)

```diff
-               return SP.material = (0, hP.d)({
+               return Re.material = (0, Ge.c)({
```

#### 3042. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L23118` → after: `L22606`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R22606) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L22606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L22606) · [Before (L23118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L23118)

```diff
-                 Rp: JP,
+                 KN: Qe,
```

#### 3043. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L23120` → after: `L22608`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R22608) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L22608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L22608) · [Before (L23120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L23120)

```diff
-               }).mirror, SP.parent = sP, SP.sp = !1, SP.Qy = !0, PP.og.Gp(SP), SP
+               }).mirror, Re.parent = ae, Re.AN = !1, Re.ef = !0, ee.CK.fN(Re), Re
```

#### 3044. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L23124-L23126` → after: `L22612-L22614`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R22612) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L22612-L22614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L22612-L22614) · [Before (L23124-L23126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L23124-L23126)

```diff
-           sP.sp = !1, sP.Qy = !0, sP.Uy = !0, PP.og.Gp(sP), sP.metadata.HjP = () => {
-             if (sP.visibility !== IP && (IP = sP.visibility, jP.visibility = (0, kJ.u)(IP)), sP.rg.x !== lP || sP.rg.y !== wP) {
-               lP = sP.rg.x, wP = sP.rg.y, (0, dJ.l)(GP, lP, wP);
+           ae.AN = !1, ae.ef = !0, ae.lf = !0, ee.CK.fN(ae), ae.metadata.EKe = () => {
+             if (ae.visibility !== oe && (oe = ae.visibility, ie.visibility = (0, yQ.w)(oe)), ae.JK.x !== Ye || ae.JK.y !== re) {
+               Ye = ae.JK.x, re = ae.JK.y, (0, sQ.i)(ne, Ye, re);
```

#### 3045. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L23129` → after: `L22617`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R22617) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L22617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L22617) · [Before (L23129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L23129)

```diff
-           }, sP.lD(!1), PP.og.SjP = sP
+           }, ae.sG(!1), ee.CK.qKe = ae
```

#### 3046. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L23133-L23134` → after: `L22621-L22622`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R22621) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L22621-L22622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L22621-L22622) · [Before (L23133-L23134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L23133-L23134)

```diff
-             Rp: JP
-           } = PP.og, RP = (0, mP.o)(PP.og, "floating", (0, OP.h)({
+             KN: Qe
+           } = ee.CK, je = (0, ze.q)(ee.CK, "floating", (0, Le.k)({
```

#### 3047. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L23143` → after: `L22631`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R22631) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L22631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L22631) · [Before (L23143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L23143)

```diff
-           RP.material = (0, hP.d)({
+           je.material = (0, Ge.c)({
```

#### 3048. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L23145` → after: `L22633`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R22633) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L22633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L22633) · [Before (L23145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L23145)

```diff
-             Rp: JP,
+             KN: Qe,
```

#### 3049. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L23148-L23149` → after: `L22636-L22637`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R22636) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L22636-L22637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L22636-L22637) · [Before (L23148-L23149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L23148-L23149)

```diff
-           }).mirror, RP.rotation.set(-Math.PI / 2, 0, 0), RP.Qy = !0, RP.Uy = !0, PP.og.Gp(RP), RP.sp = !1, RP.lD(!1), PP.og.wSP = RP
-         }(PP), pP.m.lg("loadingScreenState", "loadingPage:loadingAssets"), await Promise.all(lP), {
+           }).mirror, je.rotation.set(-Math.PI / 2, 0, 0), je.ef = !0, je.lf = !0, ee.CK.fN(je), je.AN = !1, je.sG(!1), ee.CK.eRe = je
+         }(ee), Ne.i.iK("loadingScreenState", "loadingPage:loadingAssets"), await Promise.all(Ye), {
```

#### 3050. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L23156` → after: `L22644`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R22644) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L22644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L22644) · [Before (L23156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L23156)

```diff
-       const sP = GP.p[JP];
+       const ae = ne.v[Qe];
```

#### 3051. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L23158` → after: `L22646`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R22646) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L22646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L22646) · [Before (L23158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L23158)

```diff
-       const SP = GP.f[JP],
+       const Re = ne.l[Qe],
```

#### 3052. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L23164` → after: `L22652`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R22652) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L22652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L22652) · [Before (L23164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L23164)

```diff
-         const AP = GP.f[HP];
+         const le = ne.l[pe];
```

#### 3053. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L23167` → after: `L22655`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R22655) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L22655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L22655) · [Before (L23167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L23167)

```diff
-           await (0, eJ.r)(`block ${HP}`);
+           await (0, HQ.s)(`block ${pe}`);
```

#### 3054. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L23169` → after: `L22657`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R22657) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L22657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L22657) · [Before (L23169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L23169)

```diff
-           let GP = RP.JRP;
+           let ne = je.Qje;
```

#### 3055. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L23175-L23176` → after: `L22663-L22664`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R22663) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L22663-L22664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L22663-L22664) · [Before (L23175-L23176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L23175-L23176)

```diff
-             } = AP.meta, sP = (0, VP.h)(JP === tP.e.top, RP, null !== fP && void 0 !== fP ? fP : 1);
-             sP !== VP.e && (lP.has(sP.key) || lP.set(sP.key, (() => MP(PP.og.YM(), SP, sP))), GP = lP.get(sP.key))
+             } = le.meta, ae = (0, ue.m)(Qe === Ee.b.top, je, null !== Me && void 0 !== Me ? Me : 1);
+             ae !== ue.g && (Ye.has(ae.key) || Ye.set(ae.key, (() => Xe(ee.CK.yE(), Re, ae))), ne = Ye.get(ae.key))
```

#### 3056. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L23179-L23181` → after: `L22667-L22669`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R22667) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L22667-L22669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L22667-L22669) · [Before (L23179-L23181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L23179-L23181)

```diff
-             JP !== gP && (wP.has(JP) || wP.set(JP, (() => CP(PP.og.YM(), AP))), GP = wP.get(JP))
-           } else(0, EP.D)(SP) ? GP = zJ(JP, AP.meta.metaStr) : (0, pJ.y)(SP) && (GP = aJ(JP, AP.meta.rot, AP.meta.open));
-           PP.Hg.i4(AP.id, {
+             Qe !== Ke && (re.has(Qe) || re.set(Qe, (() => Oe(ee.CK.yE(), le))), ne = re.get(Qe))
+           } else(0, Ze.F)(Re) ? ne = fQ(Qe, le.meta.metaStr) : (0, NQ.x)(Re) && (ne = FQ(Qe, le.meta.rot, le.meta.open));
+           ee.SK.R7(le.id, {
```

#### 3057. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L23183-L23184` → after: `L22671-L22672`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R22671) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L22671-L22672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L22671-L22672) · [Before (L23183-L23184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L23183-L23184)

```diff
-             JRP: GP,
-             Jm: sP,
+             Qje: ne,
+             Mq: ae,
```

#### 3058. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L23186-L23192` → after: `L22674-L22680`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R22674) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L22674-L22680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L22674-L22680) · [Before (L23186-L23192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L23186-L23192)

```diff
-             Tp: AP.Tp,
-             Xy: null !== (vP = null !== (yP = AP.Xy) && void 0 !== yP ? yP : RP.Xy) && void 0 !== vP ? vP : null,
-             hp: null !== (zP = null !== (pP = AP.hp) && void 0 !== pP ? pP : RP.hp) && void 0 !== zP ? zP : null,
-             Ny: null !== (xP = AP.Ny) && void 0 !== xP ? xP : RP.Ny,
-             pM: NJ(HP, null !== (LP = AP.model) && void 0 !== LP ? LP : SP.model),
-             QJP: () => sR(SP, AP)
-           }), (0, fP.A)(HP, AP.id, PP.og.YM(), void 0)
+             BN: le.BN,
+             Xw: null !== (Ae = null !== (we = le.Xw) && void 0 !== we ? we : je.Xw) && void 0 !== Ae ? Ae : null,
+             zN: null !== (fe = null !== (Ne = le.zN) && void 0 !== Ne ? Ne : je.zN) && void 0 !== fe ? fe : null,
+             xw: null !== (Pe = le.xw) && void 0 !== Pe ? Pe : je.xw,
+             qE: JQ(pe, null !== (me = le.model) && void 0 !== me ? me : Re.model),
+             OQe: () => aj(Re, le)
+           }), (0, Me.E)(pe, le.id, ee.CK.yE(), void 0)
```

#### 3059. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L23200` → after: `L22688`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R22688) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L22688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L22688) · [Before (L23200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L23200)

```diff
-         alpha: kJ.n
+         alpha: yQ.o
```

#### 3060. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L23204` → after: `L22692`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R22692) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L22692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L22692) · [Before (L23204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L23204)

```diff
-         alpha: kJ.q
+         alpha: yQ.t
```

#### 3061. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L23208` → after: `L22696`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R22696) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L22696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L22696) · [Before (L23208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L23208)

```diff
-         alpha: kJ.p,
+         alpha: yQ.q,
```

#### 3062. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L23210` → after: `L22698`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R22698) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L22698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L22698) · [Before (L23210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L23210)

```diff
-         depthFunction: cJ.k.always,
+         depthFunction: WQ.g.always,
```

#### 3063. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L23216` → after: `L22704`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R22704) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L22704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L22704) · [Before (L23216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L23216)

```diff
-         og: JP
+         CK: Qe
```

#### 3064. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L23218-L23222` → after: `L22706-L22710`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R22706) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L22706-L22710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L22706-L22710) · [Before (L23218-L23222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L23218-L23222)

```diff
-         Rp: RP
-       } = JP, AP = (0, mP.o)(JP, "ezBridgeGhost", (0, OP.c)({
-         width: kJ.c,
-         height: kJ.c,
-         depth: kJ.c
+         KN: je
+       } = Qe, le = (0, ze.q)(Qe, "ezBridgeGhost", (0, Le.d)({
+         width: yQ.g,
+         height: yQ.g,
+         depth: yQ.g
```

#### 3065. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L23227-L23228` → after: `L22715-L22716`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R22715) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L22715-L22716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L22715-L22716) · [Before (L23227-L23228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L23227-L23228)

```diff
-         transparencyMode: cJ.q.alphaBlend,
-         alpha: kJ.g,
+         transparencyMode: WQ.o.alphaBlend,
+         alpha: yQ.h,
```

#### 3066. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L23232` → after: `L22720`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R22720) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L22720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L22720) · [Before (L23232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L23232)

```diff
-       AP.material = (0, hP.d)({
+       le.material = (0, Ge.c)({
```

#### 3067. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L23234` → after: `L22722`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R22722) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L22722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L22722) · [Before (L23234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L23234)

```diff
-         Rp: RP,
+         KN: je,
```

#### 3068. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L23238` → after: `L22726`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R22726) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L22726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L22726) · [Before (L23238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L23238)

```diff
-       const sP = (0, mP.o)(JP, "ezBridgeGhostOutline", (0, JJ.e)((0, kJ.b)().map((PP => {
+       const ae = (0, ze.q)(Qe, "ezBridgeGhostOutline", (0, QQ.f)((0, yQ.c)().map((ee => {
```

#### 3069. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L23240` → after: `L22728`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R22728) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L22728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L22728) · [Before (L23240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L23240)

```diff
-         return [(0, OP.c)({
+         return [(0, Le.d)({
```

#### 3070. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L23246` → after: `L22734`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R22734) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L22734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L22734) · [Before (L23246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L23246)

```diff
-       return sP.sp = !1, sP.Qy = !0, sP.Uy = !0, sP.material = (0, hP.d)({
+       return ae.AN = !1, ae.ef = !0, ae.lf = !0, ae.material = (0, Ge.c)({
```

#### 3071. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L23248` → after: `L22736`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R22736) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L22736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L22736) · [Before (L23248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L23248)

```diff
-         Rp: RP,
+         KN: je,
```
