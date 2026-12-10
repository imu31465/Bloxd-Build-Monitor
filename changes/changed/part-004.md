# Changed — Bundle Modifications Report (Part 004 / 076)

- **Updated at**: `2026-12-11T01:35 JST`
- **Part**: `4 / 76` (**260** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 003](part-003.md) · [Part 005 →](part-005.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/105.js` (8wx45.6e265ffb → u5xdw.1043d2f9 · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/105.js` (46 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff)

#### 8. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L71-L72` → after: `L188-L196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L188-L196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/105.js#L188-L196) · [Before (L71-L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/105.js#L71-L72)

```diff
-           } finally {
-             tt.restore()
+           }), wr.push({
+             str: " "
+           }), wr.push({
+             str: rr.baseRunningSpeed.toFixed(2)
+           })), "Saddled" === rr.metaInfo) wr.push({
+           str: "\n"
+         }), wr.push({
+           str: {
+             translationKey: "general:has"
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L75-L103` → after: `L237-L293`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR237) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L237-L293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/105.js#L237-L293) · [Before (L75-L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/105.js#L75-L103)

```diff
-         return this.drawLines(tt, pt, Lt, Ut, Gt, et, Ot)
-       },
-       drawLines: function(tt, pt, ht, Rt, At, bt, Ut) {
-         const Gt = ht + At,
-           et = Rt + bt;
-         let kt, mt = Rt + bt / 2 + Ut / 2;
-         "right" === this.align ? (kt = Gt, tt.textAlign = "right") : "left" === this.align ? (kt = ht, tt.textAlign = "left") : (kt = ht + At / 2, tt.textAlign = "center");
-         for (const Lt of pt) {
-           tt.measureText(Lt).width >= At && (pt = pt.replace(Lt, ""))
-         }
-         pt = (0, Lt.R)(pt);
-         const Tt = [],
-           Ot = pt.split("\n"),
-           rt = this.justify ? tt.measureText("\u200a").width : 0;
-         Ot.forEach((pt => {
-           let ht = tt.measureText(pt).width;
- ... (13 more removed lines; see GitHub link above)
+         if (rr.tameInfo && null !== (kr = rr.tameInfo) && void 0 !== kr && kr.supportsFriendship) {
+           var br, Gr;
+           let Wr = null !== (br = rr.tameInfo.likedFoods) && void 0 !== br ? br : [];
+           wr.push({
+             str: "\n"
+           }), wr.push({
+             icon: "Pixelated Heart",
+             style: {
+               fontSize: "1.5em",
+               color: Zr.b.feedTextColours[Zr.b.MobFoodType.Superliked]
+             }
+           }), wr.push({
+             str: " "
+           }), null !== (Gr = rr.petInfo) && void 0 !== Gr && Gr.superlikedFoodKnown ? (wr.push({
+             icon: rr.petInfo.superlikedFood,
+             style: {
+ ... (41 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L105` → after: `L295-L303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR295) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L295-L303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/105.js#L295-L303) · [Before (L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/105.js#L105)

```diff
-               Gt = this.justify ? this.justifyLine(tt, Gt, rt, "\u200a", At) : Gt, Lt = Lt.substr(bt), ht = tt.measureText(Lt).width, Tt.push(Gt)
+             })
+           }
+           wr.push({
+             str: "\n"
+           }), wr.push({
+             icon: "Pixelated Heart",
+             style: {
+               fontSize: "1.5em",
+               color: Zr.b.feedTextColours[Zr.b.MobFoodType.Disliked]
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L107` → after: `L305-L315`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR305) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L305-L315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/105.js#L305-L315) · [Before (L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/105.js#L107)

```diff
-             ht > 0 && Tt.push(Lt)
+           }), wr.push({
+             str: " "
+           });
+           for (const or of null !== (er = rr.tameInfo.dislikedFoods) && void 0 !== er ? er : []) {
+             var er;
+             wr.push({
+               icon: or,
+               style: {
+                 fontSize: "1.5em"
+               }
+             })
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L120-L143` → after: `L318-L351`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR318) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L318-L351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/105.js#L318-L351) · [Before (L120-L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/105.js#L120-L143)

```diff
-       },
-       getTextHeight: function(tt, pt) {
-         const ht = tt.textBaseline;
-         tt.textBaseline = "bottom";
-         const {
-           actualBoundingBoxAscent: Lt
-         } = tt.measureText(pt);
-         return tt.textBaseline = ht, Lt
-       },
-       justifyLine: function(tt, pt, ht, Lt, Rt) {
-         const At = pt.trim(),
-           bt = tt.measureText(At).width,
-           Ut = At.split(/\s+/).length - 1,
-           Gt = Math.floor((Rt - bt) / ht);
-         if (Ut <= 0 || Gt <= 0) return At;
-         const et = Math.floor(Gt / Ut);
- ... (8 more removed lines; see GitHub link above)
+         wr.length > 0 ? (wr.shift(), wr.unshift(...(0, Vr.Bb)(fr))) : wr = (0, Vr.Bb)(fr)
+       }
+       return {
+         name: Cr,
+         desc: wr,
+         fontStyle: null !== (lr = Qr.customAttributes) && void 0 !== lr && lr.author ? "italic" : "normal"
+       }
+     }
+ 
+     function zr(rr, Wr, or, mr) {
+       const xr = Rr(rr, or),
+         Vr = Rr(rr, mr);
+       if (!xr) return !1;
+       const Zr = Wr[xr.name].armourReduction,
+         dr = Wr[Vr.name].armourReduction;
+       if (dr === Zr) {
+ ... (18 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L147` → after: `L355`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR355) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/105.js#L355) · [Before (L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/105.js#L147)

```diff
-   7054: (tt, pt, ht) => {
+   37237: (rr, Wr, or) => {
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L152-L153` → after: `L601`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR601) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/105.js#L601) · [Before (L152-L153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/105.js#L152-L153)

```diff
-       h: () => kt,
-       l: () => mt
+       g: () => nr
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L155-L163` → after: `L603-L609`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR603) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L603-L609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/105.js#L603-L609) · [Before (L155-L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/105.js#L155-L163)

```diff
-     var Lt = ht(3658),
-       Rt = ht(432);
-     const At = 1024,
-       bt = 1536,
-       Ut = 2 * Lt.m + 1,
-       Gt = new Intl.NumberFormat("en", {
-         maximumSignificantDigits: 15
-       }),
-       et = 1.5;
+     var mr = or(11297),
+       xr = or(25),
+       Vr = or(1725),
+       Zr = or(37412),
+       dr = or(37425);
+     const Rr = "bedwarsShopKey";
+     let gr = null;
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L165-L171` → after: `L611-L659`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR611) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L611-L659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/105.js#L611-L659) · [Before (L165-L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/105.js#L165-L171)

```diff
-     function kt(tt, pt, ht) {
-       if ("string" !== typeof tt) return pt;
-       try {
-         const ht = JSON.parse(tt);
-         return ht && "object" === typeof ht ? ht : pt
-       } catch (Lt) {
-         return void 0 !== ht && console.error(`Couldn't parse ${ht}`, Lt), pt
+     function Xr(rr, Wr) {
+       const or = (0, dr.t)(rr, (rr => (0, Zr.h)(Wr, rr, (0, mr.b)(rr, null))));
+       JSON.stringify(or) !== JSON.stringify(gr) && (gr = or, xr.l.Un(Rr, or, !0))
+     }
+ 
+     function nr() {
+       return (0, Vr.i)(Rr, gr)
+     }
+   },
+   37425: (rr, Wr, or) => {
+     or.d(Wr, {
+       A: () => nr,
+       d: () => Zr,
+       e: () => Vr,
+       g: () => Rr,
+       i: () => Er,
+ ... (33 more added lines; see GitHub link above)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L176` → after: `L665-L670`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR665) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L665-L670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/105.js#L665-L670) · [Before (L176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/105.js#L176)

```diff
-       return kt(tt, null, "a leaderboard's rows")
+       return Rr(rr).map((rr => {
+         let {
+           categoryKey: Wr
+         } = rr;
+         return Wr
+       }))
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L181-L183` → after: `L675-L715`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR675) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L675-L715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/105.js#L675-L715) · [Before (L181-L183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/105.js#L181-L183)

```diff
-       return null !== pt && void 0 !== pt ? pt : {
-         status: null !== (ht = tt.status) && void 0 !== ht ? ht : "loading",
-         entries: null !== (Lt = tt.entries) && void 0 !== Lt ? Lt : []
+       return null !== (or = null === (mr = Rr(rr).find((rr => rr.tab === Wr))) || void 0 === mr ? void 0 : mr.categoryKey) && void 0 !== or ? or : null
+     }
+ 
+     function nr(rr, Wr) {
+       const or = rr.bedwars;
+       return null !== or && void 0 !== or && or.lost ? "lost" : !1 === rr.canBuy || null !== or && void 0 !== or && or.tiers && or.tiers.owned >= or.tiers.total ? "done" : Wr ? "buy" : "short"
+     }
+ 
+     function Sr(rr) {
+       return (0, xr.n)(rr).filter((Wr => {
+         var or;
+         return !(null !== (or = rr[Wr].bedwars) && void 0 !== or && or.board)
+       }))
+     }
+ 
+     function Er(rr) {
+ ... (25 more added lines; see GitHub link above)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L188` → after: `L721-L722`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR721) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L721-L722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/105.js#L721-L722) · [Before (L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/105.js#L188)

```diff
-       return "number" === typeof tt && Number.isFinite(tt) && tt > 0 ? tt : pt
+       const or = Xr(rr, "quickBuy");
+       return null !== or && Object.values(rr[or].items).some(Wr)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L192-L197` → after: `L726-L729`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR726) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L726-L729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/105.js#L726-L729) · [Before (L192-L197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/105.js#L192-L197)

```diff
-       const ht = Ot(tt.size, 1);
-       let Lt = Ot(tt.width, Ot(2.5 * ht, 2.5)),
-         Rt = Ot(tt.height, Ot(3.75 * ht, 3.75));
-       Number.isFinite(At * Rt / Lt) && Number.isFinite(bt * Lt / Rt) || (Lt = 2.5, Rt = 3.75);
-       const Ut = Rt / Lt,
-         Gt = Math.max(1, Math.min(At, pt / Ut));
+       if (!dr(rr)) return null;
+       const or = function(rr) {
+         return null !== Xr(rr, "quickBuy") ? "quickBuy" : null !== Xr(rr, "upgrades") ? "upgrades" : null
+       }(rr);
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L199-L204` → after: `L731-L732`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR731) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L731-L732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/105.js#L731-L732) · [Before (L199-L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/105.js#L199-L204)

```diff
-         width: Lt,
-         height: Rt,
-         layoutWidth: Math.max(At, bt / Ut),
-         layoutHeight: Math.max(bt, At * Ut),
-         pixelWidth: Math.round(Gt),
-         pixelHeight: Math.round(Math.max(1, Math.min(pt, Gt * Ut)))
+         opens: or && Xr(rr, or),
+         goldDot: Nr(rr, Wr)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L208-L229` → after: `L756-L859`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR756) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L756-L859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/105.js#L756-L859) · [Before (L208-L229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/105.js#L208-L229)

```diff
-     function ft(tt, pt, ht, bt, kt, mt) {
-       tt.setTransform(1, 0, 0, 1, 0, 0), tt.fillStyle = Rt.I.defaultNameTagBackground, tt.fillRect(0, 0, pt, ht), tt.scale(pt / bt.layoutWidth, ht / bt.layoutHeight), tt.translate((bt.layoutWidth - At) / 2, 0),
-         function(tt, pt, ht, At) {
-           var bt, kt, mt, Tt;
-           const {
-             top: Ot,
-             around: rt,
-             showPlayerText: ft,
-             localPlayerDbId: qt
-           } = ht, {
-             whiteUiText: ot,
-             grayUiText: It,
-             yellowUiText: Qt
-           } = Rt.I;
-           tt.textBaseline = "middle";
-           const Yt = function(pt, ht, Lt, Rt, At, bt) {
- ... (6 more removed lines; see GitHub link above)
+     function Rr() {
+       return !(0, Vr.isMobileApp)() || mr.appBridge.supports("photos")
+     }
+     async function gr(rr) {
+       var Wr, or;
+       if ((0, Vr.isMobileApp)()) {
+         const {
+           saved: Wr
+         } = await mr.appBridge.request("photos.save", {
+           data: await (0, xr.d)(rr),
+           mimeType: dr.e
+         });
+         return Wr ? "saved" : "denied"
+       }
+       return (0, Vr.isIOS)() && null !== (Wr = (or = navigator).canShare) && void 0 !== Wr && Wr.call(or, {
+         files: [rr]
+ ... (88 more added lines; see GitHub link above)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L231-L277` → after: `L861-L865`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR861) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L861-L865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/105.js#L861-L865) · [Before (L231-L277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/105.js#L231-L277)

```diff
-               tt.fillText(Gt, ht, Lt)
-             },
-             Bt = pt => {
-               tt.fillStyle = ot, tt.globalAlpha = .15, tt.fillRect(24, pt, 976, 2), tt.globalAlpha = 1
-             },
-             Dt = null === qt ? null : (0, Rt.zc)(qt),
-             Mt = tt => null !== Dt && tt.playerHash === Dt,
-             Ct = Kt(Ot.entries, Lt.p),
-             jt = "ready" === Ot.status && Ct.length > 0,
-             lt = null === rt ? [] : Kt(rt.entries, Ut),
-             Xt = Ct.some(Mt),
-             st = null === rt ? null : function(tt) {
-               const pt = tt;
-               if (!pt || !Number.isFinite(pt.rank) || !Number.isFinite(pt.tied) || !Number.isFinite(pt.total)) return null;
-               return pt
-             }(rt.standing),
- ... (31 more removed lines; see GitHub link above)
+             }
+             if (!await Wr(xr)) return {
+               outcome: "saved",
+               blob: xr,
+               blanks: or
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L279-L286` → after: `L867`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR867) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/105.js#L867) · [Before (L279-L286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/105.js#L279-L286)

```diff
-           if (jt)
-             for (const [Lt, Rt] of Ct.entries()) zt(Rt, Pt[Lt], 208 + (Lt + .5) * Ht, Lt % 2 === 0);
-           else {
-             const tt = "error" === Ot.status,
-               pt = tt ? "Couldn't load leaderboard" : "ready" === Ot.status ? "No scores yet" : "Loading leaderboard\u2026",
-               ht = tt ? "Trying again shortly" : "ready" === Ot.status ? "Be the first on the board!" : "Fetching the top players",
-               Lt = (208 + Vt) / 2;
-             Yt(pt, 512, Lt - 28, 40, tt ? Rt.I.redUiText : ot, 960, "center"), Yt(ht, 512, Lt + 27, 30, It, 960, "center")
+             or++
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L288-L295` → after: `L869-L871`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR869) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L869-L871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/105.js#L869-L871) · [Before (L288-L295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/105.js#L288-L295)

```diff
-           const Et = Vt + et * Ht / 2;
-           if (null === nt) Bt(Et);
-           else {
-             const pt = null === st ? 0 : st.tied - 1,
-               ht = `YOUR RANK #${Gt.format(nt)}${null===st?"":` of ${Gt.format(st.total)}`}`;
-             tt.font = "bold 36px 'Jetbrains Mono', monospace";
-             const Lt = Math.max(20, Math.min(36, Math.floor(34560 / tt.measureText(ht).width)));
-             Yt(ht, 512, Et - (pt > 0 ? 15 : 0), Lt, Qt, 960, "center"), pt > 0 && Yt(`Tied with ${Gt.format(pt)} other${1===pt?"":"s"}`, 512, Et + 24, 24, It, 960, "center")
+           return {
+             outcome: "refused",
+             blanks: or
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L297-L303` → after: `L873-L919`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR873) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L873-L919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/105.js#L873-L919) · [Before (L297-L303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/105.js#L297-L303)

```diff
-           if (null === rt) return;
-           const St = ct + Ut * Ht / 2;
-           if (Xt) Yt(`You're in the top ${Lt.p}!`, 512, St, 40, Qt, 960, "center");
-           else if (0 === lt.length) Yt("You're not on this board yet", 512, St, 34, It, 960, "center");
-           else
-             for (const [Lt, Rt] of lt.entries()) zt(Rt, gt[Lt], ct + (Lt + .5) * Ht, Lt % 2 === 0)
-         }(tt, kt, mt, bt.layoutHeight)
+         }((async () => {
+           const {
+             width: rr,
+             height: Wr,
+             scale: or
+           } = function(rr, Wr, or) {
+             const mr = Math.max(1, rr),
+               xr = Math.max(1, Wr),
+               Vr = Math.min(Math.max(1, or), Math.sqrt(nr / (mr * xr)));
+             return {
+               width: Math.round(mr * Vr),
+               height: Math.round(xr * Vr),
+               scale: Vr
+             }
+           }(window.innerWidth, window.innerHeight, window.devicePixelRatio);
+           return (await xr.devTools.capturePhoto(rr, Wr, {
+ ... (31 more added lines; see GitHub link above)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L307` → after: `L933`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR933) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/105.js#L933) · [Before (L307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/105.js#L307)

```diff
-       return Array.isArray(tt) ? tt.slice(0, pt).filter((tt => tt && Number.isFinite(tt.rank) && Number.isFinite(tt.value))) : []
+       return !(0, mr.E)(Wr) && !(0, mr.E)(rr) && Wr in rr
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L310-L317` → after: `L936-L938`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR936) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L936-L938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/105.js#L936-L938) · [Before (L310-L317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/105.js#L310-L317)

```diff
-     function it(tt, pt) {
-       const ht = [];
-       let Lt = !1;
-       return tt.forEach(((Rt, At) => {
-         if (null !== pt && Rt.value === pt.value) return void ht.push(pt.rank);
-         const bt = At > 0 && Rt.value === tt[At - 1].value;
-         bt || (Lt = 0 === At && 1 !== Rt.rank), ht.push(bt && !Lt ? ht[At - 1] : Rt.rank)
-       })), ht
+     function Vr(rr, Wr, or) {
+       var xr, Vr;
+       return (isNaN(or) || (0, mr.E)(Wr.currency) || !(0, mr.E)(rr) && Wr.currency in rr && or <= rr[Wr.currency].amount) && (null === (xr = Wr.canBuy) || void 0 === xr || xr) && !(null !== (Vr = Wr.hidden) && void 0 !== Vr && Vr)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L320` → after: `L951`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR951) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/105.js#L951) · [Before (L320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/105.js#L320)

```diff
-   39812: (tt, pt, ht) => {
+   37530: (rr, Wr, or) => {
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L325` → after: `L956-L959`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR956) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L956-L959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/105.js#L956-L959) · [Before (L325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/105.js#L325)

```diff
-     const Lt = 32;
+     var mr = or(68),
+       xr = or(6835),
+       Vr = or(103),
+       Zr = or(2376);
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L327-L328` → after: `L961-L968`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR961) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L961-L968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/105.js#L961-L968) · [Before (L327-L328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/105.js#L327-L328)

```diff
-     function Rt(tt) {
-       return Array.from(tt).length
+     function dr(rr, Wr, or, Zr) {
+       (0, mr.useEffect)((() => {
+         var mr;
+         const dr = (0, xr.e)();
+         if (!Wr || null === dr || (0, Vr.isMobileApp)()) return;
+         const Rr = null === (mr = rr.current) || void 0 === mr ? void 0 : mr.querySelector(or);
+         return Rr ? dr(Rr, Zr) : void 0
+       }), [rr, Wr, or, Zr])
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L332-L346` → after: `L972-L973`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR972) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L972-L973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/105.js#L972-L973) · [Before (L332-L346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/105.js#L332-L346)

```diff
-       const pt = [""];
-       let ht = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
-         Rt = "";
-       const At = () => {
-         pt.push(""), ht = 0, Rt = ""
-       };
-       for (const bt of tt.replace(/\\n/g, "\n").split(/(\r?\n|[^\S\r\n]+)/))
-         if (/^\r?\n$/.test(bt)) At();
-         else if (/^\s+$/.test(bt)) Rt += bt;
-       else if (bt.length > 0) {
-         const tt = Array.from(bt);
-         ht > 0 && ht + Rt.length + tt.length > Lt && At(), pt[pt.length - 1] += Rt, ht += Rt.length, Rt = "";
-         for (const Rt of tt) ht >= Lt && At(), pt[pt.length - 1] += Rt, ht++
-       }
-       return pt[pt.length - 1] += Rt, pt
+       const Wr = (0, mr.useRef)(null);
+       return dr(Wr, rr, ".InvenBody", (0, Zr.h)("inventory", (rr => null !== rr.chest)) ? "chest" : "inventory"), Wr
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L349` → after: `L976`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR976) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/105.js#L976) · [Before (L349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/105.js#L349)

```diff
-   39899: (tt, pt, ht) => {
+   6835: (rr, Wr, or) => {
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L357-L364` → after: `L979`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR979) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/105.js#L979) · [Before (L357-L364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/105.js#L357-L364)

```diff
-       f: () => bt,
-       i: () => rt,
-       m: () => qt,
-       q: () => Tt,
-       s: () => It,
-       u: () => At,
-       v: () => kt,
-       x: () => mt
+       g: () => xr
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L366-L382` → after: `L981`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR981) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/105.js#L981) · [Before (L366-L382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/105.js#L366-L382)

```diff
-     var Lt = ht(2345);
-     const Rt = [{
-       numLines: 7,
-       charsPerLine: 16,
-       uiFontSize: 3.3,
-       ingameFontSize: 25
-     }, {
-       numLines: 5,
-       charsPerLine: 11,
-       uiFontSize: 4.6,
-       ingameFontSize: 36
-     }, {
-       numLines: 3,
-       charsPerLine: 7,
-       uiFontSize: 7.5,
-       ingameFontSize: 58
- ... (1 more removed lines; see GitHub link above)
+     let mr = null;
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L385` → after: `L984`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR984) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/105.js#L984) · [Before (L385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/105.js#L385)

```diff
-       return (0, Lt.o)(tt.toWellFormed().replace(/\uFFFD+/g, "\ufffd"))
+       mr = rr
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L388-L393` → after: `L987-L988`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR987) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L987-L988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/105.js#L987-L988) · [Before (L388-L393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/105.js#L388-L393)

```diff
-     function bt(tt, pt) {
-       const {
-         numLines: ht,
-         charsPerLine: Lt
-       } = Rt[pt];
-       return Qt(tt, ht, Lt, !1)
+     function Vr() {
+       return mr
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L395-L397` → after: `L990-L1075`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR990) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L990-L1075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/105.js#L990-L1075) · [Before (L395-L397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/105.js#L395-L397)

```diff
-     const Ut = 7 / 8,
-       Gt = .25,
-       et = 8;
+   },
+   37486: (rr, Wr, or) => {
+     or.d(Wr, {
+       c: () => Vr
+     });
+     const mr = {
+         yaw: .61 * Math.PI,
+         pitch: Math.PI / 2.05,
+         radius: 30,
+         target: [0, 0, 0]
+       },
+       xr = {
+         ...mr,
+         radius: 33,
+         target: [0, 3.9, 0]
+       },
+ ... (70 more added lines; see GitHub link above)
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L399` → after: `L1077-L1078`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR1077) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L1077-L1078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/105.js#L1077-L1078) · [Before (L399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/105.js#L399)

```diff
-     function kt(tt, pt) {
+     function Vr(rr) {
+       var Wr;
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L401-L402` → after: `L1080-L1081`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR1080) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L1080-L1081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/105.js#L1080-L1081) · [Before (L401-L402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/105.js#L401-L402)

```diff
-         width: Math.min(tt, et) - 2 * Gt,
-         height: Math.min(pt, et) - 2 * Gt
+         ...xr.c.store,
+         yaw: xr.c.store.yaw + (null !== (Wr = mr.b[rr].previewYaw) && void 0 !== Wr ? Wr : 0)
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L406-L414` → after: `L1085-L1109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR1085) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L1085-L1109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/105.js#L1085-L1109) · [Before (L406-L414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/105.js#L406-L414)

```diff
-     function mt(tt, pt, ht) {
-       const Lt = kt(tt, pt),
-         {
-           numLines: At,
-           charsPerLine: bt
-         } = Rt[ht];
-       return {
-         numLines: Math.max(1, Math.floor(At / Ut * Lt.height)),
-         charsPerLine: Math.max(1, Math.floor(bt * Lt.width))
+     function Zr(rr, Wr) {
+       rr instanceof Promise ? rr.then(Wr).catch((rr => {
+         console.error("Couldn't open the preview", rr)
+       })) : Wr(rr)
+     }
+     class dr {
+       constructor(rr) {
+         this.opened = null, this.view = null, this.size = null, this.closed = !1, Zr(rr, (rr => {
+           this.closed ? rr.close() : (this.opened = rr, null !== this.size && rr.resize(this.size.width, this.size.height), null !== this.view && rr.show(this.view))
+         }))
+       }
+       show(rr) {
+         var Wr;
+         this.view = rr, null === (Wr = this.opened) || void 0 === Wr || Wr.show(rr)
+       }
+       resize(rr, Wr) {
+ ... (9 more added lines; see GitHub link above)
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L417-L423` → after: `L1112-L1244`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR1112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L1112-L1244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/105.js#L1112-L1244) · [Before (L417-L423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/105.js#L417-L423)

```diff
- 
-     function Tt(tt, pt, ht, Lt) {
-       const {
-         numLines: Rt,
-         charsPerLine: At
-       } = mt(ht, Lt, pt);
-       return Qt(tt, Rt, At, !1)
+     class Rr {
+       constructor(rr) {
+         this.ready = void 0, this.opened = null, this.size = null, this.cosmetics = new Map, this.armour = null, this.parked = !1, this.still = !1, this.closed = !1, this.ready = Promise.resolve(rr).then((rr => rr.ready)), Zr(rr, (rr => {
+           if (this.closed) rr.close();
+           else {
+             this.opened = rr, null !== this.size && rr.resize(...this.size);
+             for (const [Wr, or] of this.cosmetics) rr.setCosmetic(Wr, or);
+             null !== this.armour && rr.setArmour(this.armour), this.still && rr.setStill(!0), this.parked && rr.setParked(!0)
+           }
+         }))
+       }
+       get dev() {
+         return this.opened.dev
+       }
+       isReady() {
+         var rr, Wr;
+ ... (117 more added lines; see GitHub link above)
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L428` → after: `L1248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR1248) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L1248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/105.js#L1248) · [Before (L428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/105.js#L428)

```diff
-       return tt.slice(0, Ot)
+       return mr.d.openMobLineup(rr)
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L430-L432` → after: `L1250-L1257`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR1250) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L1250-L1257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/105.js#L1250-L1257) · [Before (L430-L432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/105.js#L430-L432)

```diff
-     const ft = 512e3,
-       Kt = 64,
-       it = ft;
+     mr.d.setDefaultHost((() => new Vr))
+   },
+   37262: (rr, Wr, or) => {
+     or.d(Wr, {
+       b: () => Vr,
+       c: () => xr
+     });
+     let mr = null;
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L434-L437` → after: `L1259-L1260`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR1259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L1259-L1260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/105.js#L1259-L1260) · [Before (L434-L437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/105.js#L434-L437)

```diff
-     function qt(tt, pt) {
-       const ht = Math.max(0, it - pt),
-         Lt = Math.min(ft, ht);
-       return tt.slice(0, Lt)
+     function xr() {
+       mr = performance.now()
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L457-L473` → after: `L1263-L1264`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR1263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L1263-L1264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/105.js#L1263-L1264) · [Before (L457-L473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/105.js#L457-L473)

```diff
-     function It(tt, pt) {
-       const {
-         numLines: ht,
-         charsPerLine: Lt
-       } = ot[pt];
-       return Qt(tt, ht, Lt, !1)
-     }
- 
-     function Qt(tt, pt, ht, Lt, Rt) {
-       (Rt || Lt) && (tt = tt.slice(0, null !== Rt && void 0 !== Rt ? Rt : pt * ht));
-       const At = tt.split("\n");
-       if (At.length > pt && At.splice(pt, At.length - pt), !Lt)
-         for (let bt = 0; bt < At.length; bt++) {
-           const tt = At[bt];
-           tt.length > ht && (At[bt] = tt.substring(0, ht), At.length < pt && At.splice(bt + 1, 0, tt.substring(ht)))
-         }
- ... (1 more removed lines; see GitHub link above)
+     function Vr() {
+       return mr
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/106.js` (8wx45.6e265ffb → u5xdw.1043d2f9)

- **File**: `bundles/preprod.bloxd.io/chunks/js/106.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-eb57953f7bb07b819f5cd0d3f9dc42a287d59c51271713b29b59eb88582f5e66)

#### 1. `bundles/preprod.bloxd.io/chunks/js/106.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-eb57953f7bb07b819f5cd0d3f9dc42a287d59c51271713b29b59eb88582f5e66R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-eb57953f7bb07b819f5cd0d3f9dc42a287d59c51271713b29b59eb88582f5e66) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/106.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/106.js#L4)

```diff
-   7060: (tt, pt, ht) => {
+   8986: (rr, Wr, or) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/106.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-eb57953f7bb07b819f5cd0d3f9dc42a287d59c51271713b29b59eb88582f5e66R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-eb57953f7bb07b819f5cd0d3f9dc42a287d59c51271713b29b59eb88582f5e66) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/106.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/106.js#L6)

```diff
-       reportCarriedGlLossWait: () => Rt
+       AdinPlaySdkAdaptor: () => Ur
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/106.js` (Changed code · before: `L8-L15` → after: `L8-L369`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-eb57953f7bb07b819f5cd0d3f9dc42a287d59c51271713b29b59eb88582f5e66R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-eb57953f7bb07b819f5cd0d3f9dc42a287d59c51271713b29b59eb88582f5e66) · [After (L8-L369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/106.js#L8-L369) · [Before (L8-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/106.js#L8-L15)

```diff
-     var Lt = ht(6256);
- 
-     function Rt(tt) {
-       try {
-         (0, Lt.c)(tt.message, tt.code, void 0, {}, {})
-       } catch (pt) {
-         console.warn("Couldn't report the last page's WebGL context wait", pt)
-       }
+     var mr = or(1579),
+       xr = or(1310),
+       Vr = or(867),
+       Zr = or(5303),
+       dr = or(5310);
+ 
+     function Rr(rr) {
+       let Wr = 0;
+       rr("addEventListener", 2, ((rr, or) => {
+         if (!or) return void console.warn("TCF CMP couldn't report a consent event, so our consent defaults stand");
+         !1 === rr.gdprApplies && (0, Zr.noteNoGdprChoiceComing)();
+         const mr = function(rr) {
+           const Wr = "useractioncomplete" === rr.eventStatus || "tcloaded" === rr.eventStatus && !!rr.tcString;
+           return rr.gdprApplies && Wr ? dr.b.every((Wr => !0 === rr.purpose.consents[Wr])) : null
+         }(rr);
+         if (null === mr) return;
+ ... (346 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/107.js` (8wx45.6e265ffb → u5xdw.1043d2f9)

- **File**: `bundles/preprod.bloxd.io/chunks/js/107.js` (28 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0)

#### 1. `bundles/preprod.bloxd.io/chunks/js/107.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/107.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/107.js#L2)

```diff
- export const ids = [107, 123];
+ export const ids = [107];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/107.js` (Changed code · before: `L4-L23` → after: `L4-L102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0) · [After (L4-L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/107.js#L4-L102) · [Before (L4-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/107.js#L4-L23)

```diff
-     7179: (tt, pt, ht) => {
-       ht.d(pt, {
-         e: () => Kt,
-         h: () => it
-       });
-       var Lt = ht(1330),
-         Rt = ht.n(Lt),
-         At = ht(64),
-         bt = ht(1418),
-         Ut = ht(7186),
-         Gt = ht(2353),
-         et = ht(3941),
-         kt = ht(7193),
-         mt = ht(1504);
-       const Tt = new WeakMap;
-       let Ot = 0;
- ... (4 more removed lines; see GitHub link above)
+   6877: (rr, Wr, or) => {
+     or.d(Wr, {
+       d: () => dr,
+       f: () => Rr,
+       g: () => Sr,
+       j: () => Zr,
+       k: () => Er,
+       n: () => Br
+     });
+     var mr = or(1587),
+       xr = or(6886);
+     const Vr = "skyblock_hub";
+ 
+     function Zr() {
+       var rr;
+       const Wr = (0, mr.c)();
+ ... (83 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/107.js` (Changed code · before: `L26-L41` → after: `L106-L108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0R106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0) · [After (L106-L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/107.js#L106-L108) · [Before (L26-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/107.js#L26-L41)

```diff
-       function ft(tt) {
-         let {
-           piece: pt
-         } = tt;
-         return "space" === pt.kind ? (0, mt.jsx)(mt.Fragment, {
-           children: pt.text
-         }) : (0, mt.jsx)("span", {
-           className: "DialogueWord",
-           style: {
-             "--word-delay": `${pt.delayMs}ms`
-           },
-           children: (0, mt.jsx)(Ut.b, {
-             text: "icon" === pt.kind ? `[[${pt.icon}]]` : pt.text
-           })
-         })
-       }
+     function nr(rr) {
+       return Xr(rr, null, "a leaderboard's rows")
+     }
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/107.js` (Changed code · before: `L43-L66` → after: `L110-L114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0R110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0) · [After (L110-L114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/107.js#L110-L114) · [Before (L43-L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/107.js#L43-L66)

```diff
-       function Kt(tt) {
-         let {
-           display: pt
-         } = tt;
-         const {
-           selectedLanguage: ht
-         } = (0, bt.A)(), Lt = (0, At.useMemo)((() => (0, kt.b)((0, kt.e)(pt).plan.pieces)), [pt, ht.code]);
-         return (0, mt.jsxs)("div", {
-           className: Rt()("Dialogue", {
-             DialogueAnimateIn: !1 !== pt.animateIn
-           }),
-           children: [pt.speakerName && (0, mt.jsx)(Gt.c, {
-             text: pt.speakerName,
-             className: "DialogueSpeaker"
-           }), (0, mt.jsx)("p", {
-             className: "DialogueLine",
- ... (8 more removed lines; see GitHub link above)
+     function Sr(rr, Wr) {
+       var or, mr;
+       return null !== Wr && void 0 !== Wr ? Wr : {
+         status: null !== (or = rr.status) && void 0 !== or ? or : "loading",
+         entries: null !== (mr = rr.entries) && void 0 !== mr ? mr : []
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/107.js` (Changed code · before: `L68-L116` → after: `L116-L160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0R116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0) · [After (L116-L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/107.js#L116-L160) · [Before (L68-L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/107.js#L68-L116)

```diff
-       const it = (0, At.memo)((function() {
-         const tt = (0, et.j)("dialogue");
-         return (0, mt.jsx)("div", {
-           className: "DialogueAnchor",
-           "data-camera-keeper": "",
-           role: "status",
-           "aria-live": "polite",
-           "aria-atomic": "true",
-           children: tt && (0, mt.jsx)(Kt, {
-             display: tt
-           }, rt(tt))
-         })
-       }))
-     },
-     7064: (tt, pt, ht) => {
-         ht.r(pt), ht.d(pt, {
- ... (33 more removed lines; see GitHub link above)
+     }
+ 
+     function Er(rr, Wr) {
+       return "number" === typeof rr && Number.isFinite(rr) && rr > 0 ? rr : Wr
+     }
+ 
+     function Br(rr, Wr) {
+       const or = Er(rr.size, 1);
+       let mr = Er(rr.width, Er(2.5 * or, 2.5)),
+         xr = Er(rr.height, Er(3.75 * or, 3.75));
+       Number.isFinite(Vr * xr / mr) && Number.isFinite(Zr * mr / xr) || (mr = 2.5, xr = 3.75);
+       const dr = xr / mr,
+         Rr = Math.max(1, Math.min(Vr, Wr / dr));
+       return {
+         width: mr,
+         height: xr,
+ ... (29 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/107.js` (Changed code · before: `L118-L383` → after: `L162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0R162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0) · [After (L162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/107.js#L162) · [Before (L118-L383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/107.js#L118-L383)

```diff
-             }), (0, rt.jsx)("img", {
-               src: bt,
-               alt: ""
-             })]
-           }) : (0, rt.jsx)("img", {
-             className: At()("DocsPixelIcon", Lt),
-             src: bt,
-             alt: "",
-             "aria-hidden": "true",
-             style: Rt
-           })
-         }
-         const it = 1500;
- 
-         function qt() {
-           const [tt, pt] = (0, Lt.useState)(null);
- ... (250 more removed lines; see GitHub link above)
+               rr.fillText(Rr, or, mr)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/107.js` (Changed code · before: `L385-L545` → after: `L164-L208`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0R164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0) · [After (L164-L208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/107.js#L164-L208) · [Before (L385-L545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/107.js#L385-L545)

```diff
-             Plugins: {
-               icon: "puzzle",
-               summary: "Reusable first-party World Code features, imported from @plugins."
-             },
-             "Building a SessionBasedGame": {
-               icon: "trophy",
-               summary: "A full team game: lobby, teams, map voting, rounds and a winner."
-             },
-             "Interactable NPCs": {
-               icon: "speech-bubble",
-               summary: "Entities players talk to or use, such as shopkeepers and guards."
-             },
-             Dialogue: {
-               icon: "volume",
-               summary: "Lines of dialogue below the crosshair, read out a syllable at a time in a voice."
-             },
- ... (145 more removed lines; see GitHub link above)
+             Qr = Wr => {
+               rr.fillStyle = pr, rr.globalAlpha = .15, rr.fillRect(24, Wr, 976, 2), rr.globalAlpha = 1
+             },
+             Fr = null === Dr ? null : (0, xr.wc)(Dr),
+             ar = rr => null !== Fr && rr.playerHash === Fr,
+             Cr = Ur(Er.entries, mr.n),
+             Ar = "ready" === Er.status && Cr.length > 0,
+             fr = null === Br ? [] : Ur(Br.entries, dr),
+             wr = Cr.some(ar),
+             Or = null === Br ? null : function(rr) {
+               const Wr = rr;
+               if (!Wr || !Number.isFinite(Wr.rank) || !Number.isFinite(Wr.tied) || !Number.isFinite(Wr.total)) return null;
+               return Wr
+             }(Br.standing),
+             kr = fr.find(ar),
+             hr = Cr.find(ar),
+ ... (29 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/107.js` (Changed code · before: `L547-L568` → after: `L210-L217`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0R210) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0) · [After (L210-L217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/107.js#L210-L217) · [Before (L547-L568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/107.js#L547-L568)

```diff
-             if (yt(tt, Rt)) return {
-               page: tt,
-               anchor: Rt
-             }
-           }
-           return {
-             page: Lt,
-             anchor: Rt
-           }
-         }
-         const wt = {
-           Examples: {
-             pageId: "snippets",
-             anchor: ""
-           },
-           Notes: {
- ... (6 more removed lines; see GitHub link above)
+           if (Ar)
+             for (const [mr, xr] of Cr.entries()) sr(xr, br[mr], 208 + (mr + .5) * ur, mr % 2 === 0);
+           else {
+             const rr = "error" === Er.status,
+               Wr = rr ? "Couldn't load leaderboard" : "ready" === Er.status ? "No scores yet" : "Loading leaderboard\u2026",
+               or = rr ? "Trying again shortly" : "ready" === Er.status ? "Be the first on the board!" : "Fetching the top players",
+               mr = (208 + Tr) / 2;
+             lr(Wr, 512, mr - 28, 40, rr ? xr.E.redUiText : pr, 960, "center"), lr(or, 512, mr + 27, 30, Kr, 960, "center")
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/107.js` (Changed code · before: `L570-L601` → after: `L219-L226`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0R219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0) · [After (L219-L226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/107.js#L219-L226) · [Before (L570-L601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/107.js#L570-L601)

```diff
-         };
- 
-         function xt(tt, pt) {
-           let ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
-           const Lt = pt.slug ? `${tt}/${pt.slug}` : tt;
-           return ht ? `${Lt}#${ht}` : Lt
-         }
-         var Ht = ht(7116);
-         const Vt = /^export\s+(?:declare\s+)?(?:type|interface|enum|const enum|class)\s+([A-Za-z_$][\w$]*)/,
-           ct = new Set(["GameApi", "Console", "_TypeOf"]),
-           zt = 4;
- 
-         function Et(tt) {
-           let pt = tt.length;
-           for (; pt > 0 && "" === tt[pt - 1].trim();) pt--;
-           return tt.slice(0, pt)
- ... (16 more removed lines; see GitHub link above)
+           const yr = Tr + gr * ur / 2;
+           if (null === er) Qr(yr);
+           else {
+             const Wr = null === Or ? 0 : Or.tied - 1,
+               or = `YOUR RANK #${Rr.format(er)}${null===Or?"":` of ${Rr.format(Or.total)}`}`;
+             rr.font = "bold 36px 'Jetbrains Mono', monospace";
+             const mr = Math.max(20, Math.min(36, Math.floor(34560 / rr.measureText(or).width)));
+             lr(or, 512, yr - (Wr > 0 ? 15 : 0), mr, Lr, 960, "center"), Wr > 0 && lr(`Tied with ${Rr.format(Wr)} other${1===Wr?"":"s"}`, 512, yr + 24, 24, Kr, 960, "center")
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/107.js` (Changed code · before: `L603-L687` → after: `L228-L314`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0R228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0) · [After (L228-L314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/107.js#L228-L314) · [Before (L603-L687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/107.js#L603-L687)

```diff
-         }
- 
-         function Jt(tt) {
-           var pt;
-           const ht = tt.split("\n"),
-             Lt = ht.flatMap(((tt, pt) => Vt.test(tt) ? [pt] : []));
-           let Rt = St(ht.slice(0, null !== (pt = Lt[0]) && void 0 !== pt ? pt : ht.length)).doc;
-           return Lt.map(((tt, pt) => {
-             var At;
-             const bt = St(ht.slice(tt, null !== (At = Lt[pt + 1]) && void 0 !== At ? At : ht.length)),
-               Ut = {
-                 name: ht[tt].match(Vt)[1],
-                 doc: Rt,
-                 lines: bt.lines
-               };
-             return Rt = bt.doc, Ut
- ... (69 more removed lines; see GitHub link above)
+           if (null === Br) return;
+           const ir = Yr + dr * ur / 2;
+           if (wr) lr(`You're in the top ${mr.n}!`, 512, ir, 40, Lr, 960, "center");
+           else if (0 === fr.length) lr("You're not on this board yet", 512, ir, 34, Kr, 960, "center");
+           else
+             for (const [mr, xr] of fr.entries()) sr(xr, Gr[mr], Yr + (mr + .5) * ur, mr % 2 === 0)
+         }(rr, Xr, nr, Zr.layoutHeight)
+     }
+ 
+     function Ur(rr, Wr) {
+       return Array.isArray(rr) ? rr.slice(0, Wr).filter((rr => rr && Number.isFinite(rr.rank) && Number.isFinite(rr.value))) : []
+     }
+ 
+     function zr(rr, Wr) {
+       const or = [];
+       let mr = !1;
+ ... (71 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/107.js` (Changed code · before: `L689-L741` → after: `L316-L317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0R316) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0) · [After (L316-L317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/107.js#L316-L317) · [Before (L689-L741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/107.js#L689-L741)

```diff
-               };
-               for (const At of ht.lines.slice(1, -1)) {
-                 const tt = At.match(/^\t([\w$]+): (.+)$/);
-                 tt ? (Rt(), Lt = {
-                   name: tt[1],
-                   lines: [tt[2]]
-                 }) : Lt && Lt.lines.push(At.replace(/^\t/, ""))
-               }
-               return Rt(), pt
-             }(pt),
-             Lt = new Map;
-           for (const Rt of pt) ct.has(Rt.name) || Lt.has(Rt.name) || Lt.set(Rt.name, Lp(Rt, ht));
-           return Lt
-         }
-         let Ap, bp, Up;
- 
- ... (37 more removed lines; see GitHub link above)
+               });
+               continue
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/107.js` (Changed code · before: `L743` → after: `L319-L338`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0R319) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0) · [After (L319-L338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/107.js#L319-L338) · [Before (L743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/107.js#L743)

```diff
-             for (const [tt, pt] of(Ap ??= Rp(Ht.default), Ap)) Up.has(tt) || Up.set(tt, pt)
+             if (0 === Vr.text.length) continue;
+             const rr = mr[mr.length - 1].items.reduce(((rr, Wr) => rr + ("text" === Wr.content.kind ? Rr(Wr.content.text) : Wr.chars)), 0);
+             gr(Vr.text, rr).forEach(((rr, Wr) => {
+               Wr > 0 && mr.push({
+                 width: 0,
+                 height: 0,
+                 y: 0,
+                 items: []
+               }), rr.length > 0 && mr[mr.length - 1].items.push({
+                 content: {
+                   ...Vr,
+                   text: rr
+                 },
+                 chars: rr.length,
+                 size: {
+                   x: 0,
+ ... (4 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/107.js` (Changed code · before: `L745-L774` → after: `L340-L350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0R340) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0) · [After (L340-L350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/107.js#L340-L350) · [Before (L745-L774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/107.js#L745-L774)

```diff
-           return Up
-         }
-         const kp = {
-           BlockName: "blockNames",
-           BlockNameOrId: "blockNames",
-           ItemName: "itemNames",
-           Song: "sounds",
-           ParticlePresetId: "particles",
-           PlayerPose: "skins",
-           IngameIconName: "icons",
-           ClientOptions: "clientOptions",
-           ClientOption: "clientOptions",
-           OtherEntitySettings: "entitySettings",
-           OtherEntitySetting: "entitySettings",
-           MobSettings: "mobSettings",
-           MobSetting: "mobSettings",
- ... (14 more removed lines; see GitHub link above)
+           let xr = Xr.b.VERTICAL_PADDING / 2;
+           for (const Vr of mr) {
+             if (0 === Vr.items.length) continue;
+             const {
+               width: rr,
+               height: mr,
+               sizes: Zr
+             } = (0, Xr.d)(Vr.items.map((rr => rr.content)), Wr, or);
+             Vr.items.forEach(((rr, Wr) => {
+               rr.size = Zr[Wr]
+             })), Vr.width = rr, Vr.height = mr, Vr.y = xr, xr += mr + Xr.b.LINE_SPACING
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/107.js` (Changed code · before: `L777-L807` → after: `L353-L366`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0R353) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0) · [After (L353-L366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/107.js#L353-L366) · [Before (L777-L807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/107.js#L777-L807)

```diff
-         }
- 
-         function Op(tt) {
-           const pt = tt.trim().match(/^(?:api\.)?([A-Za-z_$][\w$]*)(?:\(.*\))?$/);
-           return pt ? Tp().get(pt[1]) : void 0
-         }
-         var rp = ht(1496);
-         const fp = (0, Lt.createContext)("/docs"),
-           Kp = (0, Lt.createContext)(null),
-           ip = (0, Lt.createContext)(!1),
-           qp = /#(?=\d*[a-fA-F])[0-9a-fA-F]{6}\b/g;
- 
-         function op(tt) {
-           const pt = tt.match(/^["']?(#[0-9a-fA-F]{6})["']?$/);
-           return pt ? pt[1] : null
-         }
- ... (15 more removed lines; see GitHub link above)
+         }(mr.content, Wr, or);
+       let Vr = 0,
+         Zr = Xr.b.VERTICAL_PADDING,
+         dr = 0;
+       for (const Rr of xr) {
+         Vr = Math.max(Vr, Rr.width + 2 * Xr.b.HORIZONTAL_PADDING), Zr += Rr.height + Xr.b.LINE_SPACING;
+         for (const rr of Rr.items) dr += rr.chars
+       }
+       const nr = "string" === typeof mr.backgroundColor ? mr.backgroundColor : "#22283b";
+       return {
+         width: Vr,
+         height: Zr,
+         chars: dr,
+         draw: (rr, Wr) => {
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/107.js` (Changed code · before: `L809-L867` → after: `L368-L381`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0R368) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0) · [After (L368-L381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/107.js#L368-L381) · [Before (L809-L867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/107.js#L809-L867)

```diff
-           let ht = 0;
-           for (const Lt of tt.matchAll(qp)) pt.push(tt.slice(ht, Lt.index), (0, rt.jsx)(Ip, {
-             colour: Lt[0]
-           }), Lt[0]), ht = Lt.index + Lt[0].length;
-           return pt.push(tt.slice(ht)), pt
-         }
- 
-         function Yp(tt) {
-           let {
-             href: pt,
-             children: ht
-           } = tt;
-           const Rt = (0, Lt.useContext)(fp);
-           if (pt.startsWith("#")) {
-             const tt = Nt(pt);
-             if (tt) return (0, rt.jsx)(bt.c, {
- ... (43 more removed lines; see GitHub link above)
+           if (rr.fillStyle = nr, rr.fillRect(0, 0, Vr, Zr), null === Wr)
+             for (const Vr of xr) Vr.items.length > 0 && (0, Xr.m)(Vr.items.map((rr => rr.content)), 0, Vr.y, Vr.height, rr, or, mr);
+           else {
+             let Vr = 0;
+             for (const Zr of xr)
+               for (const xr of Zr.items) {
+                 if (Vr >= Wr) break;
+                 const dr = "text" === xr.content.kind ? {
+                   ...xr.content,
+                   text: xr.content.text.substring(0, Wr - Vr)
+                 } : xr.content;
+                 (0, Xr.i)(dr, xr.size.x, Zr.y, Zr.height, rr, or, mr, xr.size.width), Vr += xr.chars
+               }
+           }(0, Xr.h)(mr, rr)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/107.js` (Changed code · before: `L869-L888` → after: `L383-L437`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0R383) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0) · [After (L383-L437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/107.js#L383-L437) · [Before (L869-L888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/107.js#L869-L888)

```diff
- 
-         function Dp(tt) {
-           let {
-             text: pt
-           } = tt;
-           const ht = [];
-           let Rt = 0;
-           for (const Lt of pt.matchAll(Dt.i)) {
-             Lt.index > Rt && ht.push(...Qp(pt.slice(Rt, Lt.index)));
-             const [, tt, At, bt, Ut, Gt] = Lt;
-             tt ? ht.push((0, rt.jsx)(Bp, {
-               code: (0, Dt.q)(tt, At)
-             })) : bt ? ht.push((0, rt.jsx)("strong", {
-               children: (0, rt.jsx)(Dp, {
-                 text: bt
-               })
- ... (4 more removed lines; see GitHub link above)
+       }
+     }
+     var Sr = or(39619),
+       Er = or(400);
+ 
+     function Br(rr) {
+       const Wr = /(\d*\.?\d+)px/.exec(rr);
+       return Wr ? Number(Wr[1]) : null
+     }
+ 
+     function Nr(rr) {
+       return rr.split(/[\s,]+/).pop()
+     }
+     let Ur = !1;
+     const zr = {
+         debug: !1,
+ ... (39 more added lines; see GitHub link above)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/107.js` (Changed code · before: `L890-L966` → after: `L439-L447`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0R439) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0) · [After (L439-L447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/107.js#L439-L447) · [Before (L890-L966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/107.js#L890-L966)

```diff
-             })), Rt = Lt.index + Lt[0].length
-           }
-           return Rt < pt.length && ht.push(...Qp(pt.slice(Rt))), (0, rt.jsx)(rt.Fragment, {
-             children: ht.map(((tt, pt) => (0, rt.jsx)(Lt.Fragment, {
-               children: tt
-             }, pt)))
-           })
-         }
-         const Mp = /("[^"]*"|'[^']*'|`[^`]*`)|([A-Za-z_$][\w$]*)|(\d+(?:\.\d+)?)|(\s+)|([^\w\s"'`$]+)/g,
-           Cp = new Set(["string", "number", "boolean", "null", "undefined", "void", "any", "unknown", "never", "object", "true", "false", "keyof", "typeof", "in", "extends", "readonly"]);
- 
-         function jp(tt) {
-           let {
-             type: pt
-           } = tt;
-           const ht = ep(),
- ... (61 more removed lines; see GitHub link above)
+             })).catch((() => {})))
+           }(Sr, zr, Dr);
+           const pr = Br(rr.font);
+           if (null === Dr && null !== pr && pr > 0) {
+             const or = Xr / pr;
+             rr.save();
+             try {
+               return rr.scale(or, or), {
+                 height: this.drawLines(rr, Wr, mr / or, xr / or, Vr / or, Zr / or, pr).height * or
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/107.js` (Changed code · before: `L968-L970` → after: `L449-L450`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0R449) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0) · [After (L449-L450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/107.js#L449-L450) · [Before (L968-L970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/107.js#L968-L970)

```diff
-             };
-             return document.addEventListener("keydown", tt), () => {
-               document.removeEventListener("keydown", tt)
+             } finally {
+               rr.restore()
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/107.js` (Changed code · before: `L1115-L1319` → after: `L453-L461`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0R453) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0) · [After (L453-L461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/107.js#L453-L461) · [Before (L1115-L1319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/107.js#L1115-L1319)

```diff
-         };
-         var vp = ht(424),
-           Zp = ht(2370);
- 
-         function yp(tt) {
-           return tt.startsWith("fa-")
-         }
-         const Np = {
-             text: "Text",
-             icon: "Icon",
-             progressBar: "Progress bar",
-             keyBinding: "Key binding",
-             other: "Other"
-           },
-           wp = {
-             text: "Text",
- ... (189 more removed lines; see GitHub link above)
+           return this.drawLines(rr, Wr, mr, xr, Vr, Zr, Xr)
+         },
+         drawLines: function(rr, Wr, or, mr, xr, Vr, Zr) {
+           const dr = or + xr,
+             Rr = mr + Vr;
+           let gr, Xr = mr + Vr / 2 + Zr / 2;
+           "right" === this.align ? (gr = dr, rr.textAlign = "right") : "left" === this.align ? (gr = or, rr.textAlign = "left") : (gr = or + xr / 2, rr.textAlign = "center");
+           for (const Er of Wr) {
+             rr.measureText(Er).width >= xr && (Wr = Wr.replace(Er, ""))
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/107.js` (Changed code · before: `L1321-L1355` → after: `L463-L469`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0R463) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0) · [After (L463-L469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/107.js#L463-L469) · [Before (L1321-L1355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/107.js#L1321-L1355)

```diff
-         }
-         const Jp = /^[A-Za-z_$][\w$]*$/;
- 
-         function th(tt) {
-           if (Array.isArray(tt)) return `[${tt.map(th).join(", ")}]`;
-           if (tt && "object" === typeof tt) {
-             const pt = Object.entries(tt).map((tt => {
-               let [pt, ht] = tt;
-               return `${Jp.test(pt)?pt:JSON.stringify(pt)}: ${th(ht)}`
-             }));
-             return 0 === pt.length ? "{}" : `{ ${pt.join(", ")} }`
-           }
-           return JSON.stringify(tt)
-         }
- 
-         function ph(tt) {
- ... (19 more removed lines; see GitHub link above)
+           Wr = (0, Er.G)(Wr);
+           const nr = [],
+             Sr = Wr.split("\n"),
+             Br = this.justify ? rr.measureText("\u200a").width : 0;
+           Sr.forEach((Wr => {
+             let or = rr.measureText(Wr).width;
+             if (or <= xr) nr.push(Wr);
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/107.js` (Changed code · before: `L1357-L1393` → after: `L471-L481`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0R471) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0) · [After (L471-L481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/107.js#L471-L481) · [Before (L1357-L1393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/107.js#L1357-L1393)

```diff
-               var Lt;
-               pt += null !== (Lt = hh[At]) && void 0 !== Lt ? Lt : At
-             }
-           }
-           return `"${pt}"`
-         }
- 
-         function Rh(tt) {
-           if ("string" === typeof tt) return !0;
-           if (!tt || "object" !== typeof tt || Array.isArray(tt)) return !1;
-           const pt = tt;
-           return "ProgressBar" === pt.type ? "number" === typeof pt.progress : "StyledKeyBinding" === pt.type ? Zp.i.includes(pt.action) : "string" === typeof pt.icon || "string" === typeof pt.str || "string" === typeof pt.entityName || "string" === typeof pt.translationKey
-         }
- 
-         function Ah(tt) {
-           let pt;
- ... (21 more removed lines; see GitHub link above)
+               let mr = Wr;
+               const Vr = xr;
+               let Zr, dr, Rr;
+               for (or = rr.measureText(mr).width; or > Vr;) {
+                 for (Zr = 0, dr = 0, Rr = ""; dr < Vr;) Zr++, Rr = mr.substr(0, Zr), dr = rr.measureText(Rr).width;
+                 Zr--, Rr = Rr.substr(0, Zr);
+                 const Wr = Zr;
+                 if (" " !== mr.substr(Zr, 1)) {
+                   for (;
+                     " " !== mr.substr(Zr, 1) && 0 !== Zr;) Zr--;
+                   0 === Zr && (Zr = Wr), Rr = mr.substr(0, Zr)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/107.js` (Changed code · before: `L1395-L1400` → after: `L483`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0R483) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0) · [After (L483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/107.js#L483) · [Before (L1395-L1400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/107.js#L1395-L1400)

```diff
-                 if (Rt(), "`" === Ut) throw new Error("Use quotes rather than template strings.");
-                 let Gt = bt + 1;
-                 for (; Gt < tt.length && tt[Gt] !== Ut;) Gt += "\\" === tt[Gt] ? 2 : 1;
-                 if (Gt >= tt.length) throw new Error("A string is missing its closing quote.");
-                 const et = tt.slice(bt + 1, Gt);
-                 pt += Lh(et), Lt = Gt + 1
+                 Rr = this.justify ? this.justifyLine(rr, Rr, Br, "\u200a", xr) : Rr, mr = mr.substr(Zr), or = rr.measureText(mr).width, nr.push(Rr)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/107.js` (Changed code · before: `L1402-L1407` → after: `L485`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0R485) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0) · [After (L485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/107.js#L485) · [Before (L1402-L1407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/107.js#L1402-L1407)

```diff
-               return Rt(), JSON.parse(pt)
-             }(tt.trim())
-           } catch (Lt) {
-             return {
-               parts: null,
-               error: Lt instanceof SyntaxError ? "This isn't a valid array yet." : Lt.message
+               or > 0 && nr.push(mr)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/107.js` (Changed code · before: `L1410-L1420` → after: `L498-L631`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0R498) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0) · [After (L498-L631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/107.js#L498-L631) · [Before (L1410-L1420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/107.js#L1410-L1420)

```diff
-           if (!Array.isArray(pt)) return {
-             parts: null,
-             error: 'Styled text is an array, e.g. ["Hello ", { str: "world" }]'
-           };
-           const ht = pt.findIndex((tt => !Rh(tt)));
-           return -1 !== ht ? {
-             parts: null,
-             error: `Part ${ht+1} isn't one Bloxd draws: use a string, { str }, { icon }, a ProgressBar or a StyledKeyBinding.`
-           } : {
-             parts: pt,
-             error: null
+         },
+         getTextHeight: function(rr, Wr) {
+           const or = rr.textBaseline;
+           rr.textBaseline = "bottom";
+           const {
+             actualBoundingBoxAscent: mr
+           } = rr.measureText(Wr);
+           return rr.textBaseline = or, mr
+         },
+         justifyLine: function(rr, Wr, or, mr, xr) {
+           const Vr = Wr.trim(),
+             Zr = rr.measureText(Vr).width,
+             dr = Vr.split(/\s+/).length - 1,
+             Rr = Math.floor((xr - Zr) / or);
+           if (dr <= 0 || Rr <= 0) return Vr;
+           const gr = Math.floor(Rr / dr);
+ ... (118 more added lines; see GitHub link above)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/107.js` (Changed code · before: `L1423-L1430` → after: `L634-L671`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0R634) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0) · [After (L634-L671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/107.js#L634-L671) · [Before (L1423-L1430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/107.js#L1423-L1430)

```diff
-         const bh = 1 / Wp.e.clientTicksPerSecond,
-           Uh = 700,
-           Gh = {
-             type: null,
-             parameters: null,
-             state: null,
-             isActive: !1
-           },
+       }
+       if (rr === Fr.e.Board) return function(rr, Wr) {
+         var or;
+         if (!Wr.canSeePlayerWrittenText) return null;
+         const {
+           shared: xr,
+           w: Vr = 0,
+           h: Zr = 0
+         } = rr, dr = !Vr;
+         let Rr;
+         if (dr) {
+           var gr, Xr;
+           Rr = null !== (gr = null === xr || void 0 === xr || null === (Xr = xr.text) || void 0 === Xr ? void 0 : Xr.toString()) && void 0 !== gr ? gr : ""
+         } else {
+           if ("string" !== typeof(null === xr || void 0 === xr ? void 0 : xr.text)) return null;
+           Rr = xr.text
+ ... (22 more added lines; see GitHub link above)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/107.js` (Changed code · before: `L1432-L1493` → after: `L673-L676`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0R673) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0) · [After (L673-L676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/107.js#L673-L676) · [Before (L1432-L1493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/107.js#L1432-L1493)

```diff
-             progressBar: np.progressBar.WR,
-             timedClick: np.timedClick.icon,
-             gravityBar: np.gravityBar.icon,
-             precisionBar: np.precisionBar.icon,
-             rhythmClick: np.rhythmClick.icon
-           };
- 
-         function kh(tt) {
-           let {
-             type: pt
-           } = tt;
-           const [ht, Rt] = (0, Lt.useState)("ready"), [bt, Ut] = (0, Lt.useState)(1), [Gt, et] = (0, Lt.useState)(!0), kt = (0, Lt.useRef)(null), mt = (0, Lt.useRef)(null), Tt = (0, Lt.useRef)(null), Ot = (0, Lt.useRef)(new Set), ft = (0, Lt.useRef)(!1), it = eh[pt], qt = (0, Lt. … [truncated]
-             getState: () => {
-               var tt, pt;
-               return null !== (tt = null === (pt = Tt.current) || void 0 === pt ? void 0 : pt.getState()) && void 0 !== tt ? tt : Gh
-             },
- ... (46 more removed lines; see GitHub link above)
+             top: (0, Lr.h)(xr, (0, Lr.m)(rr.top)),
+             around: null !== (mr = rr.around) && void 0 !== mr ? mr : null,
+             showPlayerText: Wr.canSeePlayerWrittenText,
+             localPlayerDbId: Wr.localPlayerDbId
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/107.js` (Changed code · before: `L1495-L1568` → after: `L678-L687`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0R678) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0) · [After (L678-L687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/107.js#L678-L687) · [Before (L1495-L1568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/107.js#L1495-L1568)

```diff
-           return (0, rt.jsxs)("div", {
-             className: "DocsQteDemo",
-             children: [(0, rt.jsxs)("div", {
-               ref: kt,
-               className: At()("DocsQteStage", {
-                 Playing: "playing" === ht
-               }),
-               tabIndex: "playing" === ht ? 0 : -1,
-               role: "playing" === ht ? "button" : void 0,
-               "aria-label": "playing" === ht ? `${pt} quick time event: click or press Space` : void 0,
-               onPointerDown: tt => {
-                 0 === tt.button && ot(!0)
-               },
-               onPointerUp: () => {
-                 ot(!1)
-               },
- ... (58 more removed lines; see GitHub link above)
+         return {
+           width: Vr.pixelWidth,
+           height: Vr.pixelHeight,
+           draw: rr => {
+             const {
+               a: Wr,
+               d: or
+             } = rr.getTransform();
+             (0, Lr.c)(rr, Math.round(Vr.pixelWidth * Wr), Math.round(Vr.pixelHeight * or), Vr, xr, Zr)
+           }
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/107.js` (Changed code · before: `L1570-L7385` → after: `L689-L881`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0R689) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0) · [After (L689-L881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/107.js#L689-L881) · [Before (L1570-L7385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/107.js#L1570-L7385)

```diff
- 
-         function mh(tt) {
-           let {
-             level: pt,
-             text: ht,
-             anchor: Lt,
-             className: Rt
-           } = tt;
-           const bt = `h${Math.min(pt,6)}`;
-           return (0, rt.jsxs)(bt, {
-                 id: Lt,
-                 className: At()("DocsHeading", Rt),
-                 children: [(0, rt.jsx)(Dp, {
-                       text: ht
-                     }), (0, rt.jsx)("a", {
-                         className: "DocsHeadingAnchor",
- ... (5800 more removed lines; see GitHub link above)
+       }(JSON.parse(Wr), kr, ar);
+       throw new Error(`unknown text plane kind ${rr}`)
+     }
+ 
+     function Yr(rr, Wr) {
+       Gr < Ar && (Gr++, console.warn(`[bloxd-wasm-client] ${rr}`, Wr))
+     }
+     const sr = 2 ** Math.floor(Math.log2(ar));
+ 
+     function yr(rr, Wr) {
+       let or = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
+         mr = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
+       try {
+         if (rr.length < 2) return [0, 0];
+         const Rr = (0, Zr.d)(Wr);
+         if (!Rr) return [0, 0];
+ ... (177 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/108.js` (8wx45.6e265ffb → u5xdw.1043d2f9)

- **File**: `bundles/preprod.bloxd.io/chunks/js/108.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d)

#### 1. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L4-L332` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/108.js#L4-L6) · [Before (L4-L332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/108.js#L4-L332)

```diff
-   7076: tt => {
-     function pt(tt) {
-       return tt instanceof Map ? tt.clear = tt.delete = tt.set = function() {
-         throw new Error("map is read-only")
-       } : tt instanceof Set && (tt.add = tt.clear = tt.delete = function() {
-         throw new Error("set is read-only")
-       }), Object.freeze(tt), Object.getOwnPropertyNames(tt).forEach((ht => {
-         const Lt = tt[ht],
-           Rt = typeof Lt;
-         "object" !== Rt && "function" !== Rt || Object.isFrozen(Lt) || pt(Lt)
-       })), tt
-     }
-     class ht {
-       constructor(tt) {
-         void 0 === tt.data && (tt.data = {}), this.data = tt.data, this.isMatchIgnored = !1
-       }
- ... (313 more removed lines; see GitHub link above)
+   6894: (rr, Wr, or) => {
+     or.r(Wr), or.d(Wr, {
+       reportCarriedGlLossWait: () => xr
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L334-L450` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/108.js#L8) · [Before (L334-L450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/108.js#L334-L450)

```diff
- 
-     function Zt(tt, pt) {
-       "." === tt.input[tt.index - 1] && pt.ignoreMatch()
-     }
- 
-     function yt(tt, pt) {
-       void 0 !== tt.className && (tt.scope = tt.className, delete tt.className)
-     }
- 
-     function Nt(tt, pt) {
-       pt && tt.beginKeywords && (tt.Mm = "\\b(" + tt.beginKeywords.split(" ").join("|") + ")(?!\\.)(?=\\b|\\s)", tt.__beforeBegin = Zt, tt.keywords = tt.keywords || tt.beginKeywords, delete tt.beginKeywords, void 0 === tt.relevance && (tt.relevance = 0))
-     }
- 
-     function wt(tt, pt) {
-       Array.isArray(tt.illegal) && (tt.illegal = ft(...tt.illegal))
-     }
- ... (101 more removed lines; see GitHub link above)
+     var mr = or(6197);
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L453-L477` → after: `L11-L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L11-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/108.js#L11-L14) · [Before (L453-L477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/108.js#L453-L477)

```diff
-       function pt(pt, ht) {
-         return new RegExp(kt(pt), "m" + (tt.case_insensitive ? "i" : "") + (tt.unicodeRegex ? "u" : "") + (ht ? "g" : ""))
-       }
-       class ht {
-         constructor() {
-           this.matchIndexes = {}, this.regexes = [], this.matchAt = 1, this.position = 0
-         }
-         addRule(tt, pt) {
-           pt.position = this.position++, this.matchIndexes[this.matchAt] = pt, this.regexes.push([pt, tt]), this.matchAt += Kt(tt) + 1
-         }
-         compile() {
-           0 === this.regexes.length && (this.exec = () => null);
-           const tt = this.regexes.map((tt => tt[1]));
-           this.matcherRe = pt(qt(tt, {
-             joinWith: "|"
-           }), !0), this.lastIndex = 0
- ... (9 more removed lines; see GitHub link above)
+       try {
+         (0, mr.b)(rr.message, rr.code, void 0, {}, {})
+       } catch (Wr) {
+         console.warn("Couldn't report the last page's WebGL context wait", Wr)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/109.js` (8wx45.6e265ffb → u5xdw.1043d2f9)

- **File**: `bundles/preprod.bloxd.io/chunks/js/109.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80)

#### 1. `bundles/preprod.bloxd.io/chunks/js/109.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/109.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/109.js#L2)

```diff
- export const ids = [109];
+ export const ids = [109, 127];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/109.js` (Changed code · before: `L4-L116` → after: `L4-L6966`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80) · [After (L4-L6966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/109.js#L4-L6966) · [Before (L4-L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/109.js#L4-L116)

```diff
-   7091: (tt, pt, ht) => {
-     ht.d(pt, {
-       e: () => ft
-     });
-     const Lt = '# Callbacks\n\nPlayers can use World Code in custom worlds get functions they\'ve written to run when game events happen. These special functions are called callbacks. The world code can be viewed by pressing F8 by default. Initially the world code will have this  … [truncated]
-       Rt = '# Client Options\n\nA player\'s "Client Options" impact what they are capable of doing in the world. For example you can give them a double jump by setting the player\'s `airJumpCount` to `1`. Alternatively their health bar can be increased by setting their `maxHealth … [truncated]
-       At = '# Entity Settings\n\nAn "Entity Setting" impacts how a player sees or interacts with another player or entity.\nE.g. Player 1 could have an otherEntitySetting for entity 2 as opacity set to 0.5. This means player 1 sees entity 2 as partly see-through. Player1 is the r … [truncated]
-       bt = '# Mob Settings\n\nThese impact the behaviour of mobs, what they look like, and how they sound. These can either be set on a per-mob basis or the default can be set for all mobs of a particular type.\nThese API methods allow you to modify mob settings:\n\n```js\n/**\n  … [truncated]
-       Ut = '# Vehicle Settings\n\nA vehicle is something you get into and ride, like a boat or a kart. A physics type is a list of settings describing how something moves - its weight, speed, steering, and so on. The two are separate: riding a vehicle normally changes your physic … [truncated]
-       Gt = "# API Reference\n\n## addCustomKillfeedMessage\nAdd a custom killfeed message to the killfeed\n\n### Parameters:\n| Parameter | Type | Description |\n|-----------|------|-------------|\n| killer | ` { eId: EntityId } \\| { name: string; colour: string } ` | The entity … [truncated]
-     var et = ht(7095),
-       kt = ht(7103);
-     const mt = '# How-Tos\n\nThis contains a quick list of tutorials for some features that may be harder to understand on first glance.\n\n## Variations\n\nCustom games now support *variations*, which allow you to create your own alterations of gameplay.\n\n### Custom Games\n\nI … [truncated]
-       Tt = '# Snippets\n\nShort pieces of code to copy into a code block and change to suit your world. In a code block or board, `myId` is the player who ran it. In World Code, use the player ID a callback is given instead.\n\n## Make the player jump\n\nSets the player\'s veloci … [truncated]
- 
-     function Ot(tt) {
- ... (97 more removed lines; see GitHub link above)
+     6899: (rr, Wr, or) => {
+         or.r(Wr), or.d(Wr, {
+           default: () => WZ
+         });
+         var mr = or(68),
+           xr = or(1247),
+           Vr = or.n(xr),
+           Zr = or(1813),
+           dr = or(1820),
+           Rr = or(20),
+           gr = or(79),
+           Xr = or(6901),
+           nr = or(6916),
+           Sr = or(6920),
+           Er = or(4904),
+           Br = or(1425);
+ ... (6947 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/110.js` (8wx45.6e265ffb → u5xdw.1043d2f9)

- **File**: `bundles/preprod.bloxd.io/chunks/js/110.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae)

#### 1. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L4-L5` → after: `L4-L1724`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L4-L1724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/110.js#L4-L1724) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/110.js#L4-L5)

```diff
-   7095: tt => {
-     tt.exports = '# Block Names (1590 blocks)\n#\n# Each block name listed below is the ROOT block - use it exactly as shown (no suffix).\n# Some blocks also have meta variants, indicated by codes in brackets.\n#\n# ROOT BLOCK: Use the block name exactly as listed (e.g. "Maple Do … [truncated]
+   6910: rr => {
+     function Wr(rr) {
+       return rr instanceof Map ? rr.clear = rr.delete = rr.set = function() {
+         throw new Error("map is read-only")
+       } : rr instanceof Set && (rr.add = rr.clear = rr.delete = function() {
+         throw new Error("set is read-only")
+       }), Object.freeze(rr), Object.getOwnPropertyNames(rr).forEach((or => {
+         const mr = rr[or],
+           xr = typeof mr;
+         "object" !== xr && "function" !== xr || Object.isFrozen(mr) || Wr(mr)
+       })), rr
+     }
+     class or {
+       constructor(rr) {
+         void 0 === rr.data && (rr.data = {}), this.data = rr.data, this.isMatchIgnored = !1
+       }
+ ... (1705 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/111.js` (8wx45.6e265ffb → u5xdw.1043d2f9)

- **File**: `bundles/preprod.bloxd.io/chunks/js/111.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4)

#### 1. `bundles/preprod.bloxd.io/chunks/js/111.js` (Changed code · before: `L4-L5` → after: `L4-L112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4) · [After (L4-L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/111.js#L4-L112) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/111.js#L4-L5)

```diff
-   7103: tt => {
-     tt.exports = "# Item Names (1571 items)\n\nWood Pickaxe\nStone Pickaxe\nIron Pickaxe\nGold Pickaxe\nDiamond Pickaxe\nMoonstone Pickaxe\nGolem Pickaxe\nWood Axe\nStone Axe\nIron Axe\nGold Axe\nDiamond Axe\nMoonstone Axe\nArtisan Axe\nWood Spade\nStone Spade\nIron Spade\nGold S … [truncated]
+   6925: (rr, Wr, or) => {
+     or.d(Wr, {
+       c: () => Nr
+     });
+     const mr = '# Callbacks\n\nPlayers can use World Code in custom worlds get functions they\'ve written to run when game events happen. These special functions are called callbacks. The world code can be viewed by pressing F8 by default. Initially the world code will have this  … [truncated]
+       xr = '# Client Options\n\nA player\'s "Client Options" impact what they are capable of doing in the world. For example you can give them a double jump by setting the player\'s `airJumpCount` to `1`. Alternatively their health bar can be increased by setting their `maxHealth … [truncated]
+       Vr = '# Entity Settings\n\nAn "Entity Setting" impacts how a player sees or interacts with another player or entity.\nE.g. Player 1 could have an otherEntitySetting for entity 2 as opacity set to 0.5. This means player 1 sees entity 2 as partly see-through. Player1 is the r … [truncated]
+       Zr = '# Mob Settings\n\nThese impact the behaviour of mobs, what they look like, and how they sound. These can either be set on a per-mob basis or the default can be set for all mobs of a particular type.\nThese API methods allow you to modify mob settings:\n\n```js\n/**\n  … [truncated]
+       dr = '# Vehicle Settings\n\nA vehicle is something you get into and ride, like a boat or a kart. A physics type is a list of settings describing how something moves - its weight, speed, steering, and so on. The two are separate: riding a vehicle normally changes your physic … [truncated]
+       Rr = "# API Reference\n\n## addCustomKillfeedMessage\nAdd a custom killfeed message to the killfeed\n\n### Parameters:\n| Parameter | Type | Description |\n|-----------|------|-------------|\n| killer | ` { eId: EntityId } \\| { name: string; colour: string } ` | The entity … [truncated]
+     var gr = or(6933),
+       Xr = or(6937);
+     const nr = '# How-Tos\n\nThis contains a quick list of tutorials for some features that may be harder to understand on first glance.\n\n## Variations\n\nCustom games now support *variations*, which allow you to create your own alterations of gameplay.\n\n### Custom Games\n\nI … [truncated]
+       Sr = '# Snippets\n\nShort pieces of code to copy into a code block and change to suit your world. In a code block or board, `myId` is the player who ran it. In World Code, use the player ID a callback is given instead.\n\n## Make the player jump\n\nSets the player\'s veloci … [truncated]
+ 
+     function Er(rr) {
+ ... (93 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/112.js` (8wx45.6e265ffb → u5xdw.1043d2f9)

- **File**: `bundles/preprod.bloxd.io/chunks/js/112.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295)

#### 1. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/112.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/112.js#L2)

```diff
- export const ids = [112, 760];
+ export const ids = [112];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L4-L2129` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/112.js#L4-L5) · [Before (L4-L2129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/112.js#L4-L2129)

```diff
-   57643: (tt, pt, ht) => {
-     ht.d(pt, {
-       c: () => Ot,
-       d: () => Tt,
-       e: () => mt,
-       i: () => et,
-       j: () => bt,
-       m: () => kt,
-       n: () => Ut
-     });
-     var Lt = ht(64),
-       Rt = ht(57606),
-       At = ht(57617);
-     const bt = new class {
-       constructor() {
-         this.status = null, this.listeners = new Set, this.statusRequest = new Rt.ServerBotStatusRequest("/ai-helper/bot-xd/status", "Bot.xd", (tt => {
- ... (2110 more removed lines; see GitHub link above)
+   6933: rr => {
+     rr.exports = '# Block Names (1590 blocks)\n#\n# Each block name listed below is the ROOT block - use it exactly as shown (no suffix).\n# Some blocks also have meta variants, indicated by codes in brackets.\n#\n# ROOT BLOCK: Use the block name exactly as listed (e.g. "Maple Do … [truncated]
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/113.js` (8wx45.6e265ffb → u5xdw.1043d2f9)

- **File**: `bundles/preprod.bloxd.io/chunks/js/113.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1)

#### 1. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L4-L32851` → after: `L4-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L4-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/113.js#L4-L9) · [Before (L4-L32851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/113.js#L4-L32851)

```diff
-     8880: (tt, pt, ht) => {
-       ht.d(pt, {
-         e: () => qt
-       });
-       var Lt = ht(64),
-         Rt = ht(1762),
-         At = ht(1823),
-         bt = ht(2680),
-         Ut = ht(1345),
-         Gt = ht(1771),
-         et = ht(1646),
-         kt = ht(1679),
-         mt = ht(1330),
-         Tt = ht.n(mt),
-         Ot = ht(8872),
-         rt = ht(1504);
- ... (32832 more removed lines; see GitHub link above)
+   6937: rr => {
+     rr.exports = "# Item Names (1571 items)\n\nWood Pickaxe\nStone Pickaxe\nIron Pickaxe\nGold Pickaxe\nDiamond Pickaxe\nMoonstone Pickaxe\nGolem Pickaxe\nWood Axe\nStone Axe\nIron Axe\nGold Axe\nDiamond Axe\nMoonstone Axe\nArtisan Axe\nWood Spade\nStone Spade\nIron Spade\nGold S … [truncated]
+   }
+ };
+ Object.freeze(modules);
+ for (const rr in modules) Object.freeze(modules[rr]);
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/114.js` (8wx45.6e265ffb → u5xdw.1043d2f9)

- **File**: `bundles/preprod.bloxd.io/chunks/js/114.js` (32 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1)

#### 1. `bundles/preprod.bloxd.io/chunks/js/114.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/114.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/114.js#L2)

```diff
- export const ids = [114];
+ export const ids = [114, 681];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/114.js` (Changed code · before: `L4` → after: `L4-L1418`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1) · [After (L4-L1418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/114.js#L4-L1418) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/114.js#L4)

```diff
-   7116: (tt, pt, ht) => {
+   53571: (rr, Wr, or) => {
+     or.d(Wr, {
+       e: () => Er,
+       i: () => Sr,
+       m: () => nr,
+       o: () => gr,
+       r: () => Zr,
+       s: () => Xr,
+       v: () => dr
+     });
+     var mr = or(68),
+       xr = or(53526),
+       Vr = or(53541);
+     const Zr = new class {
+       constructor() {
+         this.status = null, this.listeners = new Set, this.statusRequest = new xr.ServerBotStatusRequest("/ai-helper/bot-xd/status", "Bot.xd", (rr => {
+ ... (1399 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/114.js` (Changed code · before: `L8-L2827` → after: `L1423-L5031`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1R1423) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1) · [After (L1423-L5031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/114.js#L1423-L5031) · [Before (L8-L2827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/114.js#L8-L2827)

```diff
-     const Lt = String.raw`export interface GameApi {
- 		/** The ID of the player running the code.
- 		 *
- 		 * Lobby code usually has nobody running it, so this is null.
- 		 */
- 		myId: string | null
- 		/** The position of the code block or press to code board */
- 		thisPos: [number, number, number]
- 		/** The owner of the current custom lobby */
- 		lobbyOwnerId: string | null
- 		/**
-  * Get position of a player / entity.
-  * @param entityId
-  */
- getPosition(entityId: EntityId): Pos
- /**
- ... (2804 more removed lines; see GitHub link above)
+     var mr = or(68),
+       xr = or(1247),
+       Vr = or.n(xr),
+       Zr = or(1425);
+ 
+     function dr(rr) {
+       let {
+         title: Wr,
+         summary: or,
+         children: xr,
+         isCalm: dr = !1,
+         isElsewhere: Rr = !1,
+         defaultOpen: gr = !1,
+         isOpen: Xr,
+         onToggle: nr,
+         className: Sr
+ ... (3593 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/114.js` (Changed code · before: `L2829-L2835` → after: `L5033-L5051`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1R5033) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1) · [After (L5033-L5051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/114.js#L5033-L5051) · [Before (L2829-L2835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/114.js#L2829-L2835)

```diff
- export type TempParticleSystemOpts = ParticleSystemOpts & {
- 	dir1: number[]
- 	dir2: number[]
- 	pos1: number[]
- 	pos2: number[]
- 	manualEmitCount: number
- 	hideDist: number
+ function nx(rr) {
+   return rr ? "direct" : "offer"
+ }
+ const Sx = ["Reading your code", "Writing", "Safety check"];
+ const Ex = {
+   sexual: "aiHelperRefusal:sexual",
+   hate_and_discrimination: "aiHelperRefusal:hate",
+   violence_and_threats: "aiHelperRefusal:violence",
+   dangerous: "aiHelperRefusal:dangerous",
+   criminal: "aiHelperRefusal:criminal",
+   health: "aiHelperRefusal:health",
+   financial: "aiHelperRefusal:financial",
+   law: "aiHelperRefusal:law",
+   pii: "aiHelperRefusal:personalInfo",
+   jailbreaking: "aiHelperRefusal:jailbreaking"
+ };
+ ... (3 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/114.js` (Changed code · before: `L2838-L2841` → after: `L5054-L5058`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1R5054) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1) · [After (L5054-L5058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/114.js#L5054-L5058) · [Before (L2838-L2841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/114.js#L2838-L2841)

```diff
- export type ParticlePresetOpts = {
- 	presetId: ParticlePresetId
- 	pos1: number[]
- 	pos2: number[]
+ function Nx(rr, Wr) {
+   return Wr.map((Wr => {
+     const or = (0, Dr.d)(Ex, Wr);
+     return void 0 === or ? Wr.replaceAll("_", " ") : rr(or)
+   })).join(", ")
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/114.js` (Changed code · before: `L2844-L2871` → after: `L5061-L5070`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1R5061) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1) · [After (L5061-L5070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/114.js#L5061-L5070) · [Before (L2844-L2871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/114.js#L2844-L2871)

```diff
- export type ParticleSystemOpts = {
- 	texture: string
- 	minLifeTime: number
- 	maxLifeTime: number
- 	minEmitPower: number
- 	maxEmitPower: number
- 	minSize: number
- 	maxSize: number
- 	gravity: number[]
- 	velocityGradients: VelocityGradient[]
- 	colorGradients: TimeColorGradient[] | RandomColorGradient[]
- 	blendMode: ParticleSystemBlendMode
- }
- 
- export type VelocityGradient = {
- 	timeFraction: number
- ... (12 more removed lines; see GitHub link above)
+ function Ux(rr, Wr) {
+   let {
+     safety: or,
+     categories: mr
+   } = Wr;
+   if (Bx(mr)) return rr("unsafeContext" === or ? "aiHelperRefusal:codeRefused" : "aiHelperRefusal:questionRefused");
+   const xr = {
+     categories: Nx(rr, mr)
+   };
+   return rr("unsafeContext" === or ? "aiHelperRefusal:codeFlagged" : "personalInfo" === or ? "aiHelperRefusal:questionFlaggedPersonalInfo" : "aiHelperRefusal:questionFlagged", xr)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/114.js` (Changed code · before: `L2874` → after: `L5073-L5092`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1R5073) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1) · [After (L5073-L5092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/114.js#L5073-L5092) · [Before (L2874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/114.js#L2874)

```diff
- export type ParticlePresetId = keyof _TypeOf["particlePresets"]
+ function zx(rr, Wr) {
+   return Wr.length > 0 && !Bx(Wr) ? rr("aiHelperRefusal:answerFlagged", {
+     categories: Nx(rr, Wr)
+   }) : rr("aiHelperRefusal:answerFailedCheck")
+ }
+ const Dx = "findahelpline.com";
+ var px = or(2026),
+   Kx = or(8762);
+ 
+ function Lx() {
+   const {
+     t: rr
+   } = (0, Qo.v)(), [Wr, or] = (0, px.e)(rr, "aiHelperRefusal:helpline", "site");
+   return (0, Zr.jsxs)("p", {
+     children: [Wr, (0, Zr.jsx)(Kx.c, {
+       href: `https://${Dx}`,
+ ... (4 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/114.js` (Changed code · before: `L2876-L2880` → after: `L5094-L5107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1R5094) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1) · [After (L5094-L5107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/114.js#L5094-L5107) · [Before (L2876-L2880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/114.js#L2876-L2880)

```diff
- export type AnimationSchema = Readonly<{
- 	animationDurationMs: number
- 	loop?: LoopModeSchema
- 	nodeAnimations?: NodeSkeletonAnimationSchema
- }>
+ function lx(rr) {
+   const Wr = [];
+   return Cx(rr, 0, !1, Wr), Wr.map((rr => rr.trim())).filter((rr => "" !== rr))
+ }
+ const Qx = new Set(["return", "typeof", "case", "do", "else", "in", "of", "new", "delete", "void", "throw", "instanceof", "yield", "await"]);
+ 
+ function Fx(rr, Wr) {
+   let or = Wr - 1;
+   for (; or >= 0 && /\s/.test(rr[or]);) or--;
+   if (or < 0 || /[(,=:[!&|?{};+\-*%<>~^]/.test(rr[or])) return !0;
+   let mr = or;
+   for (; mr > 0 && /[\w$]/.test(rr[mr - 1]);) mr--;
+   return Qx.has(rr.slice(mr, or + 1))
+ }
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/114.js` (Changed code · before: `L2882-L2886` → after: `L5109-L5122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1R5109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1) · [After (L5109-L5122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/114.js#L5109-L5122) · [Before (L2882-L2886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/114.js#L2882-L2886)

```diff
- export type BlockbenchAnimationSchema = Readonly<{
- 	animation_length: number // The duration of the animation in seconds.
- 	loop?: BlockbenchLoopModeSchema
- 	bones?: BlockbenchBonesAnimationSchema
- }>
+ function ax(rr, Wr) {
+   let or = !1;
+   for (let mr = Wr + 1; mr < rr.length; mr++) {
+     const Wr = rr[mr];
+     if ("\\" === Wr) mr++;
+     else {
+       if ("\n" === Wr) break;
+       if (or) or = "]" !== Wr;
+       else if ("[" === Wr) or = !0;
+       else if ("/" === Wr) return mr + 1
+     }
+   }
+   return Wr + 1
+ }
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/114.js` (Changed code · before: `L2888` → after: `L5124-L5153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1R5124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1) · [After (L5124-L5153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/114.js#L5124-L5153) · [Before (L2888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/114.js#L2888)

```diff
- export type LoopModeSchema = boolean | "hold-on-last-frame"
+ function Cx(rr, Wr, or, mr) {
+   let xr = Wr,
+     Vr = 0;
+   for (; xr < rr.length;) {
+     const Wr = rr[xr],
+       Zr = rr[xr + 1];
+     if ("/" === Wr && "/" === Zr) {
+       const Wr = rr.indexOf("\n", xr);
+       mr.push(rr.slice(xr + 2, -1 === Wr ? rr.length : Wr)), xr = -1 === Wr ? rr.length : Wr
+     } else if ("/" === Wr && "*" === Zr) {
+       const Wr = rr.indexOf("*/", xr + 2);
+       mr.push(rr.slice(xr + 2, -1 === Wr ? rr.length : Wr)), xr = -1 === Wr ? rr.length : Wr + 2
+     } else if ("/" === Wr && Fx(rr, xr)) xr = ax(rr, xr);
+     else if ('"' === Wr || "'" === Wr || "`" === Wr) {
+       const or = mr.length;
+       mr.push("");
+ ... (14 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/114.js` (Changed code · before: `L2890` → after: `L5155-L5199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1R5155) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1) · [After (L5155-L5199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/114.js#L5155-L5199) · [Before (L2890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/114.js#L2890)

```diff
- export type AnimationTimelineSchema = readonly KeyframeSchema[]
+ function Ax(rr, Wr) {
+   const or = new Map;
+   for (const xr of lx(rr)) {
+     var mr;
+     or.set(xr, (null !== (mr = or.get(xr)) && void 0 !== mr ? mr : 0) + 1)
+   }
+   return lx(Wr).filter((rr => {
+     var Wr;
+     const mr = null !== (Wr = or.get(rr)) && void 0 !== Wr ? Wr : 0;
+     return or.set(rr, mr - 1), mr <= 0
+   }))
+ }
+ async function fx(rr, Wr, or, mr) {
+   try {
+     return await (0, WW.postToGameServer)(rr, Wr, mr)
+   } catch (xr) {
+ ... (29 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/114.js` (Changed code · before: `L2892-L2897` → after: `L5201-L5382`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1R5201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1) · [After (L5201-L5382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/114.js#L5201-L5382) · [Before (L2892-L2897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/114.js#L2892-L2897)

```diff
- export type KeyframeSchema = Readonly<{
- 	timeFraction: number
- 	rotation?: LerpPointSchema // Rotations are assumed to be in radians.
- 	position?: LerpPointSchema // Position offsets in mesh-local units; (0, 0, 0) means the node's rest pose.
- 	scale?: LerpPointSchema // Multipliers of the node's own scale, clamped to -16..16; (1, 1, 1) leaves it as it is.
- }>
+ function hx(rr, Wr) {
+   var or;
+   const mr = Wr && null !== (or = rr[Wr]) && void 0 !== or ? or : [],
+     xr = mr.length >= 2 ? mr : Object.values(rr).flat();
+   return xr.length < 2 ? "Usually under a minute." : `Usually ${function(rr){const Wr=Math.max(5,5*Math.round(rr/5e3));if(Wr<60)return`about ${Wr} seconds`;const or=10*Math.round(rr/1e4),mr=Math.floor(or/60),xr=or%60,Vr=`${mr} ${1===mr?"minute":"minutes"}`;return 0===xr?`about ${ … [truncated]
+ }
+ var cx = or(1776),
+   bx = or(7032),
+   Gx = or(53487),
+   tx = or(53504);
+ var ex = or(40698);
+ const Ix = "aiHelperChatGptNotice",
+   vx = new ex.e((() => {
+     To.g.setItem(Ix, !0)
+   }), {
+     title: "aiHelperChatGpt:title",
+ ... (166 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/114.js` (Changed code · before: `L2899-L2909` → after: `L5384-L5389`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1R5384) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1) · [After (L5384-L5389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/114.js#L5384-L5389) · [Before (L2899-L2909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/114.js#L2899-L2909)

```diff
- export type LerpPointSchema =
- 	| Point
- 	| Readonly<{
- 			lerpMode?: LerpModeSchema
- 			point: Point
- 	  }>
- 	| Readonly<{
- 			lerpMode?: LerpModeSchema
- 			pre: Point // When lerping towards a point, we lerp towards its pre.
- 			post: Point // When lerping away from a point, we lerp away from its post.
- 	  }>
+ function Tx(rr, Wr) {
+   return rr.filter((rr => rr.path !== Wr)).map((rr => ({
+     path: rr.path,
+     line: ux(rr.before, rr.after)
+   })))
+ }
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/114.js` (Changed code · before: `L2911` → after: `L5391-L5393`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1R5391) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1) · [After (L5391-L5393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/114.js#L5391-L5393) · [Before (L2911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/114.js#L2911)

```diff
- export type Point = Readonly<Vec3>
+ function Yx(rr) {
+   return `Moving to ${rr} code\u2026`
+ }
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/114.js` (Changed code · before: `L2913` → after: `L5395-L5397`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1R5395) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1) · [After (L5395-L5397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/114.js#L5395-L5397) · [Before (L2913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/114.js#L2913)

```diff
- export type LerpModeSchema = "linear" | "catmull-rom-spline"
+ function sx(rr) {
+   return rr.fromLine === rr.toLine ? `line ${rr.fromLine}` : `lines ${rr.fromLine}-${rr.toLine}`
+ }
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/114.js` (Changed code · before: `L2915` → after: `L5399-L5402`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1R5399) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1) · [After (L5399-L5402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/114.js#L5399-L5402) · [Before (L2915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/114.js#L2915)

```diff
- export type BlockbenchLoopModeSchema = boolean | "hold_on_last_frame"
+ function yx(rr) {
+   const Wr = rr.text.length > 4e3 ? `${rr.text.slice(0,4e3)}\n...` : rr.text;
+   return `The part I picked (${rr.path}, ${sx(rr)}):\n\`\`\`\n${Wr}\n\`\`\``
+ }
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/114.js` (Changed code · before: `L2917` → after: `L5404-L5414`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1R5404) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1) · [After (L5404-L5414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/114.js#L5404-L5414) · [Before (L2917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/114.js#L2917)

```diff
- export type BlockbenchAnimationTimelineSchema<P = Point> = P | Readonly<Record<TimestampString, BlockbenchAnimationFrameSchema<P>>>
+ function ix(rr) {
+   let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
+   switch (rr.action) {
+     case "explain":
+       return `Explain what this part of my code does, in 2 or 3 short sentences. Don't change any code.\n\n${yx(rr)}`;
+     case "fix":
+       return `Fix what is wrong in this part of my code. Change only what it needs.\n\n${yx(rr)}`;
+     case "change":
+       return `${Wr.trim()}\n\nChange only this part of my code, unless more is needed for it to work.\n\n${yx(rr)}`
+   }
+ }
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/114.js` (Changed code · before: `L2919` → after: `L5416-L5475`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1R5416) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1) · [After (L5416-L5475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/114.js#L5416-L5475) · [Before (L2919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/114.js#L2919)

```diff
- export type TimestampString = string
+ function Px(rr) {
+   let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
+   const or = sx(rr);
+   switch (rr.action) {
+     case "explain":
+       return `Explain ${or}`;
+     case "fix":
+       return `Fix ${or}`;
+     case "change":
+       return `${Wr.trim()} (${or})`
+   }
+ }
+ var jx = or(53497),
+   rV = or(53300),
+   WV = or(6953),
+   oV = or(53290),
+ ... (44 more added lines; see GitHub link above)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/114.js` (Changed code · before: `L2921-L2927` → after: `L5477-L5483`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1R5477) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1) · [After (L5477-L5483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/114.js#L5477-L5483) · [Before (L2921-L2927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/114.js#L2921-L2927)

```diff
- export type BlockbenchAnimationFrameSchema<P = Point> =
- 	| P
- 	| Readonly<{
- 			lerp_mode?: BlockbenchLerpModeSchema
- 			pre?: P // When lerping towards a point, we lerp towards its pre.
- 			post: P // When lerping away from a point, we lerp away from its post.
- 	  }>
+ function SV(rr, Wr, or) {
+   let mr;
+   const xr = Vr => {
+     Wr < Vr.getStart(rr) || Wr >= Vr.getEnd() || (IW().isFunctionLike(Vr) && Wr > Vr.getStart(rr) && (mr = void 0), IW().isCallExpression(Vr) && (Wr >= Vr.expression.getEnd() || or <= Vr.expression.getEnd()) && (mr = Vr), IW().forEachChild(Vr, xr))
+   };
+   return xr(rr), mr && (0, VV.g)(mr, rr) ? mr : void 0
+ }
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/114.js` (Changed code · before: `L2929` → after: `L5485-L5491`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1R5485) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1) · [After (L5485-L5491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/114.js#L5485-L5491) · [Before (L2929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/114.js#L2929)

```diff
- export type BlockbenchLerpModeSchema = "linear" | "catmullrom"
+ function EV(rr, Wr, or) {
+   let mr;
+   const xr = Vr => {
+     Wr < Vr.getStart(rr) || or > Vr.getEnd() || (mr = Vr, IW().forEachChild(Vr, xr))
+   };
+   return xr(rr), mr
+ }
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/114.js` (Changed code · before: `L2931` → after: `L5493-L5495`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1R5493) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1) · [After (L5493-L5495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/114.js#L5493-L5495) · [Before (L2931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/114.js#L2931)

```diff
- export type NodeSkeletonAnimationSchema = Readonly<Record<NodeName, NodeAnimationSchema>>
+ function BV(rr) {
+   return rr.toLowerCase().replace(/[^a-z0-9]/g, "")
+ }
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/114.js` (Changed code · before: `L2933` → after: `L5497-L5517`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1R5497) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1) · [After (L5497-L5517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/114.js#L5497-L5517) · [Before (L2933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/114.js#L2933)

```diff
- export type NodeName = string
+ function NV(rr, Wr) {
+   const or = BV(rr);
+   if (!or) return;
+   const mr = Wr.find((rr => BV(rr) === or));
+   if (mr) return `"${mr}"`;
+   const xr = Wr.filter((rr => {
+     const Wr = BV(rr);
+     return Wr.includes(or) || or.includes(Wr)
+   })).sort(((rr, Wr) => rr.length - Wr.length));
+   if (xr.length > 0) return xr.slice(0, 2).map((rr => `"${rr}"`)).join(" or ");
+   const Vr = new Set(rr.toLowerCase().split(/[^a-z0-9]+/).filter(Boolean));
+   let Zr;
+   for (const dr of Wr) {
+     const rr = dr.toLowerCase().split(/[^a-z0-9]+/).filter((rr => Vr.has(rr))).length;
+     rr > 0 && (!Zr || rr > Zr.shared) && (Zr = {
+       option: dr,
+ ... (5 more added lines; see GitHub link above)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/114.js` (Changed code · before: `L2935-L2937` → after: `L5519-L5525`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1R5519) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1) · [After (L5519-L5525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/114.js#L5519-L5525) · [Before (L2935-L2937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/114.js#L2935-L2937)

```diff
- export type NodeAnimationSchema = Readonly<{
- 	timeline: AnimationTimelineSchema
- }>
+ function UV(rr) {
+   for (let Wr = rr; Wr && !IW().isSourceFile(Wr); Wr = Wr.parent)
+     if (IW().isExpressionWithTypeArguments(Wr)) {
+       if (IW().isHeritageClause(Wr.parent) && Wr.parent.token === IW().SyntaxKind.ImplementsKeyword) return !0
+     } else if (IW().isTypeNode(Wr)) return !0;
+   return !1
+ }
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/114.js` (Changed code · before: `L2939` → after: `L5527-L5679`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1R5527) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1) · [After (L5527-L5679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/114.js#L5527-L5679) · [Before (L2939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/114.js#L2939)

```diff
- export type BlockbenchBonesAnimationSchema = Readonly<Record<NodeName, BlockbenchBoneAnimationSchema>>
+ function zV(rr) {
+   var Wr;
+   let or = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
+     mr = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
+   const xr = ZV(mr && !or),
+     Vr = nV(or, mr);
+   Vr.updateFile(xr, rr || "\n");
+   const Zr = Vr.getSourceFile(xr),
+     dr = null === (Wr = Vr.languageService.getProgram()) || void 0 === Wr ? void 0 : Wr.getTypeChecker();
+   if (!Zr || !dr) return [];
+   const Rr = new Set,
+     gr = Vr.languageService.getSyntacticDiagnostics(xr)[0];
+   if (void 0 !== (null === gr || void 0 === gr ? void 0 : gr.start)) {
+     var Xr, nr;
+     const Wr = Zr.getLineAndCharacterOfPosition(gr.start).line,
+       or = null !== (Xr = null === (nr = rr.split("\n")[Wr]) || void 0 === nr ? void 0 : nr.trim()) && void 0 !== Xr ? Xr : "",
+ ... (137 more added lines; see GitHub link above)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/114.js` (Changed code · before: `L2941-L2947` → after: `L5681-L5683`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1R5681) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1) · [After (L5681-L5683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/114.js#L5681-L5683) · [Before (L2941-L2947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/114.js#L2941-L2947)

```diff
- export type BlockbenchBoneAnimationSchema = Readonly<{
- 	rotation?: BlockbenchAnimationTimelineSchema // Blockbench rotations are in degrees.
- 	position?: BlockbenchAnimationTimelineSchema // Blockbench position offsets in mesh-local units; rest pose is (0, 0, 0).
- 	// Multipliers of the node's own scale, clamped to -16..16; (1, 1, 1) leaves it as it is. A number scales every axis
- 	// alike, as Blockbench writes a uniform scale.
- 	scale?: BlockbenchAnimationTimelineSchema<Point | number>
- }>
+ function DV(rr) {
+   return rr.replace(/^Line \d+ /, "")
+ }
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/114.js` (Changed code · before: `L2949` → after: `L5685-L5698`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1R5685) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1) · [After (L5685-L5698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/114.js#L5685-L5698) · [Before (L2949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/114.js#L2949)

```diff
- export type MobId = LifeformId
+ function pV(rr) {
+   const Wr = new Map;
+   for (const xr of rr.split("\n")) {
+     var or;
+     const rr = /^(?:async\s+)?function\s*\*?\s*(\w+)\s*\(|^(\w+)\s*=\s*(?:async\s*)?(?:\([^()]*\)\s*=>|function\b|\w+\s*=>)/.exec(xr),
+       Vr = null !== (or = null === rr || void 0 === rr ? void 0 : rr[1]) && void 0 !== or ? or : null === rr || void 0 === rr ? void 0 : rr[2];
+     var mr;
+     if (Vr) Wr.set(Vr, (null !== (mr = Wr.get(Vr)) && void 0 !== mr ? mr : 0) + 1)
+   }
+   return [...Wr].flatMap((rr => {
+     let [Wr, or] = rr;
+     return or > 1 ? [`${Wr} is in the code ${or} times, so only the last one runs. Put them together in one ${Wr}.`] : []
+   }))
+ }
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/114.js` (Changed code · before: `L2951` → after: `L5700-L5726`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1R5700) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1) · [After (L5700-L5726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/114.js#L5700-L5726) · [Before (L2951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/114.js#L2951)

```diff
- export type MobDbId = string
+ function KV(rr, Wr) {
+   var or, mr, xr, Vr;
+   const Zr = Wr.after.split("\n"),
+     dr = rr => {
+       var Wr, or;
+       const mr = null !== (Wr = null === (or = Zr[rr]) || void 0 === or ? void 0 : or.trim()) && void 0 !== Wr ? Wr : "";
+       return "" === mr ? void 0 : {
+         line: rr + 1,
+         text: mr.length > 50 ? `${mr.slice(0,47)}...` : mr
+       }
+     },
+     Rr = /^Line (\d+) /.exec(rr);
+   if (Rr) return dr(Number(Rr[1]) - 1);
+   const gr = /^([\w$]+) is in the code \d+ times\b/.exec(rr);
+   if (gr) {
+     const rr = gr[1].replaceAll("$", "\\$"),
+ ... (11 more added lines; see GitHub link above)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/114.js` (Changed code · before: `L2953` → after: `L5728-L5730`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1R5728) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1) · [After (L5728-L5730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/114.js#L5728-L5730) · [Before (L2953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/114.js#L2953)

```diff
- export type BlockName = string
+ function LV(rr) {
+   return /^Line \d+ stops all of this code from running: "/.test(rr)
+ }
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/114.js` (Changed code · before: `L2955` → after: `L5732-L5734`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1R5732) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1) · [After (L5732-L5734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/114.js#L5732-L5734) · [Before (L2955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/114.js#L2955)

```diff
- export type BlockId = number
+ function lV(rr) {
+   return /^Line \d+ (?:stops all of this code from running|never runs): "/.test(rr)
+ }
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/114.js` (Changed code · before: `L2957-L2962` → after: `L5736-L5770`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1R5736) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1) · [After (L5736-L5770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/114.js#L5736-L5770) · [Before (L2957-L2962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/114.js#L2957-L2962)

```diff
- export type WorldBlockChangedInfo = {
- 	cause: WorldBlockChangedCause | null
- 	/** Cause FluidFlow: the cell the fluid flows in from, so a claim can let its own water flow within it */
- 	flowFrom?: readonly [number, number, number]
- 	/** Cause StemFruit or Sapling: the stem or sapling growing the block, so a claim lets what grows inside it grow within it */
- 	growFrom?: readonly [number, number, number]
+ function QV(rr) {
+   return rr.replace(/^Line \d+ (\w)/, ((rr, Wr) => Wr.toUpperCase()))
+ }
+ const FV = new Set([IW().SyntaxKind.EqualsToken, IW().SyntaxKind.QuestionQuestionEqualsToken, IW().SyntaxKind.BarBarEqualsToken]);
+ 
+ function aV(rr) {
+   const Wr = IW().createSourceFile("worldCode.js", rr, IW().ScriptTarget.Latest, !0, IW().ScriptKind.JS),
+     or = Wr.statements.flatMap((rr => IW().isVariableStatement(rr) ? rr.declarationList.declarations.filter((rr => IW().isIdentifier(rr.name) && "CONFIG" === rr.name.text)) : [])),
+     mr = 1 === or.length ? or[0].initializer : void 0;
+   if (!mr || !IW().isObjectLiteralExpression(mr)) return [];
+   const xr = new Set;
+   for (const Rr of mr.properties) {
+     if (!IW().isPropertyAssignment(Rr) && !IW().isShorthandPropertyAssignment(Rr) && !IW().isMethodDeclaration(Rr)) return [];
+     if (IW().isComputedPropertyName(Rr.name)) return [];
+     xr.add(Rr.name.text)
+   }
+ ... (19 more added lines; see GitHub link above)
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/114.js` (Changed code · before: `L2965` → after: `L5773-L5811`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1R5773) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1) · [After (L5773-L5811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/114.js#L5773-L5811) · [Before (L2965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/114.js#L2965)

```diff
- export type WorldBlockChangedCause = "Paintball" | "FloorCreator" | "Sapling" | "StemFruit" | "MeltingIce" | "Explosion" | "AutoShape" | "FluidFlow"
+ function CV(rr, Wr) {
+   var or;
+   const mr = arguments.length > 2 && void 0 !== arguments[2] && arguments[2] && !(void 0 !== Wr.path && (0, Ur.e)(Wr.path)),
+     xr = !0 === (null === (or = Wr.path) || void 0 === or ? void 0 : or.endsWith(".ts")),
+     Vr = Wr => [...rr.codeWarnings(Wr, mr), ...zV(Wr, mr, xr), ...pV(Wr), ...aV(Wr)],
+     Zr = Vr(Wr.before),
+     dr = new Set(Zr.map(DV)),
+     Rr = Zr.some(LV) ? function(rr, Wr) {
+       const or = function(rr, Wr) {
+           const or = (0, vW.n)(rr, Wr),
+             mr = new Set,
+             xr = rr => {
+               (IW().isVariableDeclaration(rr) || IW().isParameter(rr) || IW().isBindingElement(rr) || IW().isFunctionDeclaration(rr) || IW().isFunctionExpression(rr) || IW().isClassDeclaration(rr) || IW().isClassExpression(rr)) && rr.name && IW().isIdentifier(rr.name) ? mr.add(rr … [truncated]
+             };
+           return xr(or), mr
+         }(rr.before, Wr),
+ ... (23 more added lines; see GitHub link above)
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/114.js` (Changed code · before: `L2967-L4572` → after: `L5813-L17876`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1R5813) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1) · [After (L5813-L17876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/114.js#L5813-L17876) · [Before (L2967-L4572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/114.js#L2967-L4572)

```diff
- export type GameChunk = {
- 	blockData: any
- 	extraInfo: PersistedExtraInfo
- }
- 
- export type PersistedExtraInfo = {
- 	specialBlocks: any[]
- 	entities: any[]
- 	// We allow games and plugins to store custom metadata in the chunk,
- 	// but that metadata should be:
- 	// - minimal, to avoid issues where the chunk is too large to store;
- 	// - updated infrequently, to avoid excessive writes to the DB.
- 	customMetadata: any
- }
- 
- export type StairsCorner = (_TypeOf["stairsCorners"])[number]
- ... (1590 more removed lines; see GitHub link above)
+ function wV(rr) {
+   return {
+     ...rr,
+     call: void 0
+   }
+ }
+ const OV = 15e3,
+   kV = new Map;
+ const hV = function(rr) {
+     let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "bloxd_worldCodeAi";
+     if ("undefined" === typeof indexedDB) return rr;
+     let or = "unknown",
+       mr = null;
+     const xr = () => (mr ??= new Promise(((rr, or) => {
+         const xr = indexedDB.open(Wr, 1);
+         xr.onupgradeneeded = () => {
+ ... (12048 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/115.js` (8wx45.6e265ffb → u5xdw.1043d2f9)

- **File**: `bundles/preprod.bloxd.io/chunks/js/115.js` (444 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6)

#### 1. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L4-L61` → after: `L4-L63`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L4-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L4-L63) · [Before (L4-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L4-L61)

```diff
-   40600: (tt, pt, ht) => {
-     ht.d(pt, {
-       e: () => Et
-     });
-     var Lt = ht(64),
-       Rt = ht(2391),
-       At = ht(40602),
-       bt = ht.n(At),
-       Ut = ht(6450),
-       Gt = ht(2353),
-       et = ht(1760),
-       kt = ht(97),
-       mt = ht(764),
-       Tt = ht(432),
-       Ot = ht(1330),
-       rt = ht.n(Ot),
- ... (42 more removed lines; see GitHub link above)
+     8713: (rr, Wr, or) => {
+       or.d(Wr, {
+         c: () => Dr
+       });
+       var mr = or(68),
+         xr = or(1733),
+         Vr = or(1793),
+         Zr = or(2635),
+         dr = or(1267),
+         Rr = or(1743),
+         gr = or(1618),
+         Xr = or(1644),
+         nr = or(1247),
+         Sr = or.n(nr),
+         Er = or(8709),
+         Br = or(1425);
+ ... (44 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L63-L64` → after: `L65-L76`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R65) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L65-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L65-L76) · [Before (L63-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L63-L64)

```diff
-       keyboardSettled() {
-         this.saved && (this.settled = !0, this.putBack())
+       var Ur = or(1329),
+         zr = or(1604);
+ 
+       function Dr(rr) {
+         zr.NotificationProvider.showCustomPopup({
+           body: () => (0, Br.jsx)(pr, {
+             ...rr
+           }),
+           middleScreenPopupClassName: "ApprovalInfoPopup",
+           onClose: () => {},
+           unlockPointerKey: "approvalInfoPopup"
+         })
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L66-L69` → after: `L78-L84`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R78) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L78-L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L78-L84) · [Before (L66-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L66-L69)

```diff
-       putBack() {
-         if (!this.saved) return;
-         if (this.touchesDown > 0) return void(this.due = !0);
-         this.due = !1;
+ 
+       function pr(rr) {
+         let {
+           schematicId: Wr,
+           canOverride: or,
+           onApprovalChanged: nr
+         } = rr;
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L71-L99` → after: `L86-L98`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R86) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L86-L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L86-L98) · [Before (L71-L99)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L71-L99)

```diff
-           x: tt,
-           y: pt,
-           viewportTop: ht,
-           viewportLeft: Lt
-         } = this.saved, Rt = window.visualViewport;
-         if (window.scrollX === tt && window.scrollY === pt && Rt.offsetTop === ht && Rt.offsetLeft === Lt || window.scrollTo(tt, pt), this.settled) {
-           this.saved = null, this.settled = !1;
-           for (const tt of ut) window.removeEventListener(tt, this.countTouches, {
-             capture: !0
-           })
-         }
-       }
-     };
-     dt.b.onRelease((() => {
-       Pt.keyboardSettled()
-     }));
- ... (13 more removed lines; see GitHub link above)
+           t: Sr
+         } = (0, Ur.v)(), {
+           userContext: Er
+         } = (0, dr.d)(), zr = (0, Zr.d)(), [Dr, pr] = (0, mr.useState)(null), [Kr, Lr] = (0, mr.useState)(null), [lr, Qr] = (0, mr.useState)(!1), Fr = (0, mr.useCallback)((() => {
+           Lr(null), Vr.e.getGameApprovalInfo(Er, Wr).then((rr => {
+             zr.current && pr(rr)
+           })).catch((rr => {
+             console.error("Failed to get game approval info", rr), zr.current && Lr(Sr("studio:approvalLoadFailed"))
+           }))
+         }), [Er, Wr, zr, Sr]);
+         (0, mr.useEffect)((() => {
+           Fr()
+         }), [Fr]);
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L101-L134` → after: `L100-L106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L100-L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L100-L106) · [Before (L101-L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L101-L134)

```diff
-           var pt;
-           tt.target instanceof Node && null !== (pt = Gt.current) && void 0 !== pt && pt.contains(tt.target) || ht(!1)
-         };
-         return document.addEventListener("pointerdown", tt, {
-           capture: !0,
-           passive: !0
-         }), () => {
-           document.removeEventListener("pointerdown", tt, {
-             capture: !0
-           })
-         }
-       }), [pt]), (0, Lt.useEffect)((() => {
-         const tt = Rt - performance.now();
-         if (!pt || tt <= 0) return;
-         const ht = setTimeout((() => {
-           At(0)
- ... (18 more removed lines; see GitHub link above)
+           lr || (Qr(!0), Vr.e.setGameApproval(Er, Wr, rr).then((() => {
+             null === nr || void 0 === nr || nr(), zr.current && Fr()
+           })).catch((rr => {
+             console.error("Failed to set game approval", rr)
+           })).finally((() => {
+             zr.current && Qr(!1)
+           })))
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L136-L247` → after: `L108-L186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L108-L186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L108-L186) · [Before (L136-L247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L136-L247)

```diff
-         Rt();
-         const At = "undefined" === typeof ResizeObserver ? null : new ResizeObserver(Rt);
-         null === At || void 0 === At || At.observe(null !== (tt = Lt.closest(".Chat")) && void 0 !== tt ? tt : Lt);
-         const bt = (0, nt.o)(Rt);
-         return () => {
-           null === At || void 0 === At || At.disconnect(), bt()
-         }
-       }), [pt]);
-       const mt = Rt > performance.now();
-       return (0, vt.jsxs)("div", {
-         ref: Gt,
-         className: "QuickChat",
-         children: [(0, vt.jsx)("button", {
-           type: "button",
-           className: rt()("QuickChatIconWrapper SmallTextLight", {
-             Open: pt
- ... (96 more removed lines; see GitHub link above)
+         return (0, Br.jsxs)("div", {
+           className: "ApprovalInfoPopupBody",
+           children: [(0, Br.jsx)("h1", {
+             className: "ApprovalInfoPopupTitle",
+             children: Sr("studio:approvalTitle")
+           }), !Dr && !Kr && (0, Br.jsx)("div", {
+             className: "ApprovalInfoPopupLoader",
+             children: (0, Br.jsx)(Rr.d, {})
+           }), Kr && (0, Br.jsx)("div", {
+             className: "ApprovalInfoPopupError",
+             children: Kr
+           }), Dr && (0, Br.jsxs)(Br.Fragment, {
+             children: [(0, Br.jsx)(Nr, {
+               info: Dr
+             }), or && (0, Br.jsxs)("div", {
+               className: "ApprovalInfoPopupActions",
+ ... (63 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L250` → after: `L189-L247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L189-L247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L189-L247) · [Before (L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L250)

```diff
-         ut.current = !1, Yt(!1), ep.current.blur()
+         const {
+           t: rr,
+           selectedLanguage: Wr
+         } = (0, xr.v)();
+         return {
+           statusText: Wr => rr(Vr[Wr]),
+           rowText: or => {
+             const Vr = (rr, or) => (0, mr.hb)((0, xr.l)(Wr.code, rr), 0, or),
+               Zr = (Wr, or) => null === or ? Wr : rr("studio:approvalWithMinDays", {
+                 value: Wr,
+                 days: or
+               });
+             switch (or.kind) {
+               case "ownerAccountAge": {
+                 const Wr = or.ownerIsLoggedIn ? "studio:approvalAccountAgeLoggedIn" : "studio:approvalAccountAgeNotLoggedIn";
+                 return {
+ ... (43 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L254-L255` → after: `L251-L264`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R251) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L251-L264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L251-L264) · [Before (L254-L255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L254-L255)

```diff
-         Ap.current = tt, hp(tt)
-       }
+         return null === rr.manualOverride && rr.rows.some((rr => "reportHold" === rr.kind && !rr.passed))
+       }
+     },
+     8686: (rr, Wr, or) => {
+       or.d(Wr, {
+         c: () => nr,
+         e: () => Zr,
+         i: () => dr
+       });
+       or(8677);
+       var mr = or(68),
+         xr = or(6944),
+         Vr = or(1425);
+       const Zr = /\[([^\][\n]{1,200})\]\(([^)\s]{1,500})\)|\*\*([^*]+)\*\*|__([^_]+)__|\*([^*\s][^*]*)\*|`([^`]+)`/g;
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L257-L259` → after: `L266-L267`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L266-L267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L266-L267) · [Before (L257-L259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L257-L259)

```diff
-       function fp() {
-         const tt = ep.current.value;
-         ep.current.value = "", Kp(tt)
+       function dr(rr, Wr) {
+         return rr === Wr ? rr : `${rr} (${Wr})`
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L263` → after: `L271-L284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L271-L284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L271-L284) · [Before (L263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L263)

```diff
-         (0, Dt.i)(tt), (0, xt.j)(), yt.current = 0, rp(!1)
+         const Wr = [];
+         let or = 0;
+         for (const mr of rr.matchAll(Zr)) {
+           mr.index > or && Wr.push(rr.slice(or, mr.index));
+           const [, xr, Zr, Rr, gr, Xr, nr] = mr;
+           void 0 !== xr ? Wr.push(dr(xr, Zr)) : void 0 !== Rr || void 0 !== gr ? Wr.push((0, Vr.jsx)("strong", {
+             children: null !== Rr && void 0 !== Rr ? Rr : gr
+           }, mr.index)) : void 0 !== Xr ? Wr.push((0, Vr.jsx)("em", {
+             children: Xr
+           }, mr.index)) : Wr.push((0, Vr.jsx)("code", {
+             children: nr
+           }, mr.index)), or = mr.index + mr[0].length
+         }
+         return or < rr.length && Wr.push(rr.slice(or)), Wr
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L267-L271` → after: `L288-L297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R288) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L288-L297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L288-L297) · [Before (L267-L271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L267-L271)

```diff
-         0 === yt.current && (Et.current = ep.current.value);
-         const ht = (0, Dt.f)(yt.current + tt, pt);
-         yt.current = ht.stepsBack, ep.current.value = 0 === ht.stepsBack ? Et.current : ht.text, setTimeout((() => {
-           ep.current && ep.current.setSelectionRange(-1, -1)
-         }), 0)
+         let or = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
+         const mr = rr.map(((rr, Wr) => (0, Vr.jsxs)("li", {
+           children: [Rr(rr.text), rr.children.length > 0 && gr(rr.children, !1)]
+         }, Wr)));
+         return Wr ? (0, Vr.jsx)("ol", {
+           start: or,
+           children: mr
+         }) : (0, Vr.jsx)("ul", {
+           children: mr
+         })
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L274-L276` → after: `L300-L344`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R300) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L300-L344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L300-L344) · [Before (L274-L276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L274-L276)

```diff
-       function qp() {
-         let tt = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
-         Jt.current && (!tt && Ap.current || (Jt.current.scrollTop = 1e5))
+       function Xr(rr, Wr) {
+         switch (rr.kind) {
+           case "heading":
+             return rr.level <= 2 ? (0, Vr.jsx)("h3", {
+               children: Rr(rr.text)
+             }, Wr) : (0, Vr.jsx)("h4", {
+               children: Rr(rr.text)
+             }, Wr);
+           case "paragraph":
+             return (0, Vr.jsx)("p", {
+               children: Rr(rr.text)
+             }, Wr);
+           case "list":
+             return (0, Vr.jsx)(mr.Fragment, {
+               children: gr(rr.items, rr.ordered)
+             }, Wr);
+ ... (29 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L278-L409` → after: `L346-L411`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R346) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L346-L411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L346-L411) · [Before (L278-L409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L278-L409)

```diff
-       return (0, Ut.b)(!0, Qt, "ChatComponent", !0), (0, Lt.useEffect)((() => ((0, xt.r)(Qt), () => {
-           (0, xt.r)(!1)
-         })), [Qt]), (0, Ht.f)(), (0, et.e)("appManagerUpdated|openEverythingMenuName", (() => {
-           (0, it.s)() && Yt(!1)
-         })), (0, Lt.useEffect)((() => {
-           ep.current.addEventListener("blur", (tt => {
-             if (null === ep.current) return;
-             Array.from(document.querySelectorAll(":hover")).some((tt => tt.classList.contains("ChatInputChannel") || tt.classList.contains("ChatMsgSelectWrapper"))) || ((0, kt.isMobile)() && ut.current && "" !== ep.current.value && mp.current(), Yt(!1))
-           }));
-           const tt = tt => {
-             gt.current.contains(tt.target) || (0, ot.j)(tt.target) || Yt(!1)
-           };
-           document.addEventListener("touchstart", tt, {
-             capture: !0
-           });
-           const pt = tt => {
- ... (116 more removed lines; see GitHub link above)
+ 
+       function nr(rr) {
+         let {
+           markdown: Wr
+         } = rr, or = 0;
+         return (0, Vr.jsx)("div", {
+           className: "StudioAiAnswerText",
+           children: (0, xr.A)(Wr).map(((rr, Wr) => {
+             if ("list" !== rr.kind || !rr.ordered) return or = 0, Xr(rr, Wr);
+             const xr = or + 1;
+             return or += rr.items.length, (0, Vr.jsx)(mr.Fragment, {
+               children: gr(rr.items, !0, xr)
+             }, Wr)
+           }))
+         })
+       }
+ ... (50 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L411-L419` → after: `L413-L418`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R413) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L413-L418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L413-L418) · [Before (L411-L419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L411-L419)

```diff
-           }), [tt, pt])
-         }(gt, Qt && pt), (0, vt.jsx)(vt.Fragment, {
-           children: (0, vt.jsxs)("div", {
-             ref: gt,
-             className: rt()("Chat", {
-               Chatting: Qt,
-               UnderTouchInventory: Ot
-             }),
-             "data-camera-keeper": Qt ? "" : void 0,
+           }(or.review)), [Rr, gr] = (0, mr.useState)(""), [Xr, nr] = (0, mr.useState)(null), Sr = null !== or.policyId && null !== or.at ? xr("creatorModeration:bannerTitle", {
+             date: new Date(or.at).toLocaleDateString(),
+             policyName: (0, fr.i)(xr, or.policyId)
+           }) : xr("creatorModeration:bannerTitleLegacy");
+           return (0, wr.jsxs)("div", {
+             className: "ManageWarningBanner StudioTakedownBanner",
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L421-L428` → after: `L420-L424`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R420) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L420-L424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L420-L424) · [Before (L421-L428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L421-L428)

```diff
-               ref: Jt,
-               className: rt()("ChatMessages", {
-                 HideScrollbar: !pp && !Qt,
-                 NoScrolling: !(0, kt.isMobile)() && Lp
-               }),
-               children: (0, vt.jsx)(Mt.b, {
-                 messages: Ft,
-                 reportedPlayers: nt
+               className: "StudioTakedownBannerTitle",
+               children: Sr
+             }), null !== or.reason && (0, wr.jsx)("div", {
+               children: xr("creatorModeration:moderatorNote", {
+                 reason: or.reason
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L430-L448` → after: `L426-L437`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R426) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L426-L437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L426-L437) · [Before (L430-L448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L430-L448)

```diff
-             }), (pt || ht) && !Qt && !Ot && (0, vt.jsxs)("div", {
-               className: "ChatIcons",
-               children: [(0, vt.jsx)("button", {
-                 type: "button",
-                 className: "ChatIconWrapper SmallTextLight",
-                 "aria-label": tt("general:chat"),
-                 ...(0, jt.g)((() => {
-                   Yt(!0), kp.current.style.display = "flex", (0, kt.isIOS)() && ep.current.focus()
-                 }), "pointerup"),
-                 children: (0, vt.jsx)(Kt.e, {
-                   name: "comment-dots",
-                   className: "ChatIcon"
-                 })
-               }), pt && (0, vt.jsx)(Nt, {})]
-             }), (0, vt.jsxs)("div", {
-               ref: kp,
- ... (3 more removed lines; see GitHub link above)
+             }), (0, wr.jsx)("div", {
+               children: (0, fr.e)(xr, or.policyId)
+             }), 1 === or.recentStrikeCount && (0, wr.jsx)("div", {
+               children: xr("creatorModeration:strikeOne")
+             }), or.recentStrikeCount > 1 && (0, wr.jsx)("div", {
+               children: xr("creatorModeration:strikeMany", {
+                 count: or.recentStrikeCount
+               })
+             }), "closed" === Zr && (0, wr.jsx)(pr.e, {
+               className: "StudioTakedownBannerAction",
+               onClick: () => {
+                 dr("writing")
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L450-L457` → after: `L439-L456`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R439) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L439-L456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L439-L456) · [Before (L450-L457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L450-L457)

```diff
-               children: [Zt && (0, vt.jsx)("button", {
-                 type: "button",
-                 className: "ChatInputChannel",
-                 style: {
-                   backgroundColor: Zt.elementBgColor
-                 },
-                 onClick: tt => {
-                   Dt.b.selectNextChannel(), ep.current.focus()
+               children: xr("creatorModeration:askForReview")
+             }), ("writing" === Zr || "sending" === Zr) && (0, wr.jsxs)("div", {
+               className: "StudioTakedownBannerReview",
+               children: [(0, wr.jsx)(Ar.e, {
+                 useTextarea: !0,
+                 placeholderText: xr("creatorModeration:reviewNotePlaceholder"),
+                 maxLength: Cr.Q,
+                 onValueChange: gr,
+                 stopPropagation: !0
+               }), (0, wr.jsx)(pr.e, {
+                 onClick: () => {
+                   dr("sending"), nr(null), Ur.e.askForTakedownReview(Vr, Wr, Rr.trim()).then((() => {
+                     dr("sent")
+                   })).catch((rr => {
+                     console.error("Failed to ask for a takedown review", rr);
+                     const Wr = null === rr || void 0 === rr ? void 0 : rr.errorMessageForUser;
+ ... (2 more added lines; see GitHub link above)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L459-L473` → after: `L458-L459`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R458) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L458-L459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L458-L459) · [Before (L459-L473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L459-L473)

```diff
-                 children: (0, vt.jsx)("span", {
-                   className: "SmallTextBold",
-                   children: (0, vt.jsx)(Gt.c, {
-                     text: Zt.elementContent
-                   })
-                 })
-               }), Zt && It && (0, vt.jsx)(zt, {}), (0, vt.jsx)("input", {
-                 className: "ChatInput",
-                 maxLength: Tt.td,
-                 ref: ep,
-                 spellCheck: "false",
-                 autoComplete: "off",
-                 autoCorrect: "off",
-                 "aria-label": tt("general:chat"),
-                 placeholder: Zt ? `${Zt.channelName} Chat${"touchOnly"===(0,mt.d)()||It?"":" [Tab]"}` : ""
+                 disabled: "sending" === Zr || "" === Rr.trim(),
+                 children: xr("creatorModeration:sendReview")
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L572-L581` → after: `L469-L482`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R469) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L469-L482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L469-L482) · [Before (L572-L581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L572-L581)

```diff
-       }), null !== ut && Zt.push({
-         icon: "flag",
-         text: vt ? "general:reportGameMessage" : "general:report",
-         onClick: () => {
-           Ut.m.bm("OpenReportMenu", {
-             playerEId: null,
-             playerName: void 0,
-             Jk: {
-               text: (0, bt.c)(ht.content),
-               hiddenFromReplay: ht.hiddenFromReplay
+         var kr = or(1806),
+           hr = or(6303),
+           cr = or(4145);
+         const br = ["1h", "24h", "7d", "30d"];
+         const Gr = {
+             "1h": 60,
+             "24h": 1440,
+             "7d": 10080,
+             "30d": 43200
+           },
+           tr = {
+             minute: {
+               stepMinutes: 1,
+               untilMinutes: 20
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L583-L623` → after: `L484-L486`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R484) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L484-L486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L484-L486) · [Before (L583-L623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L583-L623)

```diff
-             serverChatMsgId: ut
-           })
-         }
-       });
-       const yt = Wt && void 0 !== Xt ? (0, ot.c)(Ft, Xt, gt) : [];
-       return (0, Bt.jsxs)("div", {
-         ref: Mt,
-         className: At()("MessageWrapper", {
-           ChatMsgSelectWrapper: lt,
-           Still: Ct
-         }),
-         "data-replay-hidden": ht.hiddenFromReplay ? "" : void 0,
-         onContextMenu: Pt ? tt => {
-           (0, Kt.c)(Mt, tt, {
-             ...(0, ft.h)(lt, Xt),
-             showLocation: !1,
- ... (25 more removed lines; see GitHub link above)
+             fiveMinutes: {
+               stepMinutes: 5,
+               untilMinutes: 60
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L625-L715` → after: `L488-L530`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R488) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L488-L530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L488-L530) · [Before (L625-L715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L625-L715)

```diff
-           })), ...yt, {
-             icon: "user-plus",
-             text: "socialBar:sendFriendRequest",
-             onPointerDown: tt => {
-               (0, Gt.h)(Xt, "chat")
-             },
-             analyticsClick: {
-               id: "social.add_friend",
-               value: "chat"
-             },
-             show: Pt && "blocked" !== Ft
-           }]
-         }), (0, Bt.jsx)(Tt.c, {
-           text: ht.content,
-           friendBadgeFor: st ? Xt : void 0
-         }, ht.clientChatMsgId)]
- ... (75 more removed lines; see GitHub link above)
+           };
+ 
+         function er(rr, Wr) {
+           const or = or => rr.percentiles[Wr.indexOf(or)];
+           return {
+             count: rr.count,
+             playerCount: rr.playerCount,
+             sum: rr.sum,
+             min: rr.min,
+             max: rr.max,
+             p25: or(.25),
+             median: or(.5),
+             p75: or(.75),
+             p90: or(.9)
+           }
+         }
+ ... (27 more added lines; see GitHub link above)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L717-L898` → after: `L532-L534`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R532) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L532-L534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L532-L534) · [Before (L717-L898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L717-L898)

```diff
-           onPointerMove: tt => {
-             const ht = qt.current;
-             if (!ht) return;
-             const Lt = "right" === pt || "bottom" === pt ? ht.start - It(tt) : It(tt) - ht.start;
-             ft(Math.min(ht.maxSize, Math.max(ht.minSize, ht.startSize + Lt)))
-           },
-           onPointerUp: Qt,
-           onPointerCancel: Qt,
-           onLostPointerCapture: Qt
-         }), kt && (0, Ut.jsx)(bt.k, {
-           className: "ResizableSidePanelClose",
-           onClick: kt
-         })]
-       })
-     }
-   },
- ... (166 more removed lines; see GitHub link above)
+           mW = .14;
+         var xW = or(7255);
+         const VW = /^[=+\-@\t\r]/;
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L900-L938` → after: `L536-L540`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R536) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L536-L540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L536-L540) · [Before (L900-L938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L900-L938)

```diff
-     function et(tt) {
-       return {
-         answer: tt.get(),
-         hasPlayer: null !== tt.getPlayer()
-       }
-     }
- 
-     function kt(tt) {
-       const [pt, ht] = (0, Lt.useState)((() => et(tt)));
-       return (0, Lt.useEffect)((() => {
-         const pt = tt.subscribe((() => {
-           ht(et(tt))
-         }));
-         return tt.refresh(), pt
-       }), [tt]), pt
-     }
- ... (23 more removed lines; see GitHub link above)
+         function ZW(rr) {
+           if (null === rr) return "";
+           if ("number" === typeof rr) return Number.isFinite(rr) ? String(rr) : "";
+           const Wr = VW.test(rr) ? `'${rr}` : rr;
+           return /[",\r\n]/.test(Wr) ? `"${Wr.replace(/"/g,'""')}"` : Wr
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L940-L943` → after: `L542-L545`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R542) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L542-L545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L542-L545) · [Before (L940-L943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L940-L943)

```diff
-       }
-       subscribe(tt) {
-         return this.listeners.add(tt), () => {
-           this.listeners.delete(tt)
+ 
+         function dW(rr, Wr) {
+           const or = new Date(rr).toISOString();
+           return "1d" === Wr ? or.slice(0, 10) : or.replace(/\.\d{3}Z$/, "Z")
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L945-L1226` → after: `L547-L550`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R547) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L547-L550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L547-L550) · [Before (L945-L1226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L945-L1226)

```diff
-       }
-     }
- 
-     function Ut(tt) {
-       return "boolean" === typeof tt ? tt : null
-     }
-     const Gt = new bt("codeEditorLightMode", !1, Ut),
-       et = new bt("codeEditorAiHints", !0, Ut),
-       kt = new bt("codeEditorAiKeySafetyCheck", !0, Ut, At.featureFlags.isOwnTopLevelSite);
- 
-     function mt(tt) {
-       const [pt, ht] = (0, Lt.useState)(tt.get);
-       return (0, Lt.useEffect)((() => {
-         const pt = tt.subscribe(ht);
-         return ht(tt.get()), pt
-       }), [tt]), [pt, tt.set]
- ... (266 more removed lines; see GitHub link above)
+         const RW = /[\\/:*?"<>|\u0000-\u001f]/g;
+ 
+         function gW(rr) {
+           return rr.replace(RW, "").replace(/ {2,}/g, " ").trim()
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L1228-L1832` → after: `L552-L554`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R552) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L552-L554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L552-L554) · [Before (L1228-L1832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L1228-L1832)

```diff
-         await Ct(tt, pt)
-       }
-     }
-     async function Xt(tt) {
-       if (tt.size > 64) return Ut;
-       const pt = await tt.text();
-       return Array.from(pt).some((tt => {
-         const pt = tt.charCodeAt(0);
-         return pt < 9 || pt > 13 && pt < 32 || 65533 === pt
-       })) ? Ut : pt
-     }
-     async function st(tt, pt) {
-       try {
-         const {
-           dir: ht,
-           fileName: Lt
- ... (589 more removed lines; see GitHub link above)
+         var XW = or(2083);
+ 
+         function nW(rr) {
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L1835-L1837` → after: `L557-L561`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R557) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L557-L561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L557-L561) · [Before (L1835-L1837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L1835-L1837)

```diff
-             text: ht,
-             onPointerDown: Lt,
-             analyticsClick: Rt
+             label: or,
+             onClick: mr,
+             disabled: xr = !1,
+             active: Vr = !1,
+             small: Zr = !1
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L1839-L2005` → after: `L563-L571`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R563) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L563-L571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L563-L571) · [Before (L1839-L2005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L1839-L2005)

```diff
-           return (0, rt.jsxs)("div", {
-             className: "FloatingAction",
-             "data-pad-focusable": !0,
-             onPointerUp: tt => {
-               void 0 !== Rt && (0, mt.reportAnalyticsClick)(Rt), Lt(tt), qt(!1), tt.stopPropagation()
-             },
-             children: [(0, rt.jsx)(et.e, {
-               name: pt
-             }), (0, rt.jsx)("div", {
-               children: Kt(ht)
-             })]
-           }, ht)
-         }))
-       }), function() {
-         var tt;
-         return null !== (tt = document.querySelector(".WholeAppWrapperInner")) && void 0 !== tt ? tt : document.body
- ... (151 more removed lines; see GitHub link above)
+           return (0, wr.jsx)(Mr.e, {
+             tooltipInner: or,
+             placement: "top",
+             delayShow: 0,
+             children: (0, wr.jsxs)(pr.cb, {
+               className: Zr ? "StudioSmallIconButton" : void 0,
+               active: Vr,
+               disabled: xr,
+               onClick: mr,
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L2007-L2227` → after: `L573-L576`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R573) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L573-L576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L573-L576) · [Before (L2007-L2227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L2007-L2227)

```diff
-                 name: pt.icon,
-                 className: "3x UiCurrencyIcon RewardIcon",
-                 style: {
-                   color: pt.iconColour
-                 }
-               }), (0, kt.jsx)("div", {
-                 className: "RewardAmountText",
-                 children: "animStart" === bt ? 0 : Lt[tt]
-               })]
-             }, tt)
-           })) : null
-         }), "animStart" === bt ? (0, kt.jsx)(It, {}) : null, (0, kt.jsx)("div", {
-           className: "ChestsLeft",
-           children: pt.rewards.length
-         })]
-       })
- ... (205 more removed lines; see GitHub link above)
+                 name: Wr
+               }), (0, wr.jsx)("span", {
+                 className: "VisuallyHidden",
+                 children: or
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L2231-L2267` → after: `L580-L605`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R580) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L580-L605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L580-L605) · [Before (L2231-L2267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L2231-L2267)

```diff
-         })]
-       }) : (0, kt.jsxs)("div", {
-         className: "LBLoginDiv",
-         children: [(0, kt.jsx)("div", {
-           className: "LBLoginInfo",
-           children: "Login to see the leaderboard"
-         }), (0, kt.jsx)("div", {
-           className: "LBLoginInfo",
-           children: "You can login from the top left homescreen"
-         })]
-       })
-     }
-     var st = ht(4547),
-       dt = ht(97),
-       Wt = ht(39),
-       ut = ht(5801),
- ... (21 more removed lines; see GitHub link above)
+         }
+         const SW = String.fromCharCode(65279);
+ 
+         function EW(rr) {
+           let {
+             fileNameParts: Wr,
+             getTable: or,
+             disabled: mr = !1
+           } = rr;
+           const {
+             t: xr
+           } = (0, Br.v)();
+           return (0, wr.jsx)(nW, {
+             small: !0,
+             icon: "download",
+             label: xr("Export Data"),
+ ... (10 more added lines; see GitHub link above)
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L2269-L2275` → after: `L607-L619`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R607) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L607-L619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L607-L619) · [Before (L2269-L2275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L2269-L2275)

```diff
-         },
-         leaderboard: {
-           Title: "Leaderboard",
-           getIsDefined: () => (null === At || void 0 === At ? void 0 : At.length) > 0,
-           content: (0, kt.jsx)(Xt, {
-             lbStats: At,
-             storedState: Tt.leaderboard
+         }
+         const BW = {
+           hour: "2-digit",
+           minute: "2-digit",
+           hourCycle: "h23"
+         };
+ 
+         function NW(rr) {
+           let Wr = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+           return new Date(rr).toLocaleDateString(void 0, {
+             day: "numeric",
+             month: "short",
+             timeZone: Wr ? "UTC" : void 0
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L2280-L2285` → after: `L623-L626`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R623) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L623-L626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L623-L626) · [Before (L2280-L2285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L2280-L2285)

```diff
-       function rt() {
-         for (const tt in Ot)
-           if (Ot[tt].getIsDefined()) return tt;
-         return null
-       }
-       const [ft, Kt] = (0, Rt.useState)(rt());
+         function UW(rr) {
+           return new Date(rr).toLocaleTimeString(void 0, BW)
+         }
+         const zW = 864e5;
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L2287-L2334` → after: `L628-L654`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R628) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L628-L654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L628-L654) · [Before (L2287-L2334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L2287-L2334)

```diff
-       function qt() {
-         mt({
-           ...Lt
-         }), ht()
-       }(0, Rt.useEffect)((() => {
-         ft || Kt(rt())
-       }), [rt()]), (0, Ut.d)(!0, ft && pt), (0, Rt.useEffect)((() => {
-         pt && !ft && (console.log("CLOSE"), qt())
-       }), [pt, ft]);
-       const [ot, It] = (0, Rt.useState)(!1);
-       return (0, Rt.useEffect)((() => {
-         pt && ft && !ot && It(!0)
-       }), [pt, ot, ft]), (0, Rt.useEffect)((() => {
-         !ot && Lt && "tasks" !== ft && Kt("tasks")
-       }), [ot, Lt, ft]), (0, kt.jsx)(kt.Fragment, {
-         children: ft ? (0, kt.jsx)(ut.d, {
- ... (32 more removed lines; see GitHub link above)
+         function DW(rr, Wr) {
+           return "1d" === Wr ? NW(rr, !0) : `${NW(rr)}, ${UW(rr)}`
+         }
+ 
+         function pW(rr) {
+           let {
+             point: Wr,
+             label: or,
+             formatValue: mr,
+             noDataLabel: xr
+           } = rr;
+           const {
+             t: Vr
+           } = (0, Br.v)(), Zr = rr => null === rr || void 0 === rr ? xr : mr(rr), dr = Wr.comparisonBand;
+           return dr ? (0, wr.jsxs)(wr.Fragment, {
+             children: [(0, wr.jsx)("div", {
+ ... (11 more added lines; see GitHub link above)
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L2337-L2375` → after: `L660-L709`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R660) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L660-L709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L660-L709) · [Before (L2337-L2375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L2337-L2375)

```diff
-         }) : null
-       })
-     }));
- 
-     function Ft(tt) {
-       let {
-         selectedCat: pt,
-         setCategory: ht,
-         menuCategories: Lt
-       } = tt;
-       return (0, kt.jsx)("div", {
-         className: "MenuHeader",
-         children: Object.keys(Lt).map((tt => Lt[tt].getIsDefined() ? (0, kt.jsx)("div", {
-           className: "MenuHeaderCategory " + (tt === pt ? "SelectedHeaderCat" : "UnselectedHeaderCat"),
-           onClick: () => {
-             ht(tt)
- ... (23 more removed lines; see GitHub link above)
+         }
+ 
+         function KW(rr, Wr, or) {
+           return or ? [`${Wr}: ${rr("studio:comparisonPercentile20")}`, `${Wr}: ${rr("studio:comparisonPercentile50")}`, `${Wr}: ${rr("studio:comparisonPercentile80")}`] : [Wr]
+         }
+ 
+         function LW(rr, Wr) {
+           var or, mr, xr, Vr, Zr, dr;
+           return Wr ? [null !== (or = null === (mr = rr.comparisonBand) || void 0 === mr ? void 0 : mr[0]) && void 0 !== or ? or : null, null !== (xr = rr.comparisonValue) && void 0 !== xr ? xr : null, null !== (Vr = null === (Zr = rr.comparisonBand) || void 0 === Zr ? void 0 : Z … [truncated]
+         }
+ 
+         function lW(rr) {
+           let {
+             active: Wr,
+             payload: or,
+             label: mr,
+ ... (34 more added lines; see GitHub link above)
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L2399-L2452` → after: `L712-L725`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R712) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L712-L725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L712-L725) · [Before (L2399-L2452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L2399-L2452)

```diff
-         },
-         children: [(0, kt.jsx)(Kt.e, {
-           name: "discord",
-           kit: "brands",
-           className: "DiscordButton"
-         }), (0, kt.jsx)(At.e, {})]
-       })
-     }
-     var Zt = ht(22),
-       yt = ht(1982),
-       Nt = ht(37245),
-       wt = ht(37293),
-       xt = ht(6550),
-       Ht = ht(707),
-       Vt = ht(1441),
-       ct = ht(1646),
- ... (38 more removed lines; see GitHub link above)
+         }
+         const QW = .6;
+ 
+         function FW(rr, Wr, or, mr) {
+           if (!rr || 0 === or.length || mr <= 0) return null;
+           const xr = "1d" === Wr ? function(rr) {
+               const Wr = new Date(rr);
+               return Wr.setUTCHours(0, 0, 0, 0), Wr.getTime()
+             }(rr.dateMs) : rr.dateMs,
+             Vr = (xr - or[0].dateMs) / mr;
+           return Vr < 0 || Vr > 1 ? null : {
+             dateMs: xr,
+             label: rr.label,
+             alignLeft: Vr > QW
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L2454-L2461` → after: `L727-L729`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R727) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L727-L729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L727-L729) · [Before (L2454-L2461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L2454-L2461)

```diff
-         }, At("worldSocial:playedWithYou"));
-       const Tt = tt => {
-         Gt((pt => [...pt, tt])), Lt(tt).finally((() => {
-           Gt((pt => pt.filter((pt => pt !== tt))))
-         }))
-       };
-       return (0, kt.jsx)(kt.Fragment, {
-         children: et.map(((tt, pt) => {
+         }
+ 
+         function aW(rr) {
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L2463-L2464` → after: `L731-L733`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R731) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L731-L733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L731-L733) · [Before (L2463-L2464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L2463-L2464)

```diff
-             player: ht,
-             status: Lt
+             viewBox: Wr,
+             text: or,
+             alignLeft: mr
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L2466-L2636` → after: `L735-L768`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R735) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L735-L768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L735-L768) · [Before (L2466-L2636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L2466-L2636)

```diff
-           return (0, kt.jsx)(kp.e, {
-             zIndex: et.length - pt,
-             player: ht,
-             status: Lt,
-             onSendFriendRequest: () => {
-               Tt(ht.name)
-             },
-             actions: (0, kt.jsx)(ct.d, {
-               tooltipInner: (0, kt.jsx)(kt.Fragment, {
-                 children: At("recentPlayers:addFriend")
-               }),
-               delayShow: 0,
-               hoverOnly: !0,
-               children: (0, kt.jsx)(Ot.e, {
-                 className: "FriendRequestButton",
-                 disabled: Ut.includes(ht.name),
- ... (155 more removed lines; see GitHub link above)
+           return void 0 === (null === Wr || void 0 === Wr ? void 0 : Wr.x) || void 0 === Wr.y ? null : (0, wr.jsx)("text", {
+             className: "StudioStatsChartMarkerLabel",
+             x: Wr.x + (mr ? -5 : 5),
+             y: Wr.y + 10,
+             textAnchor: mr ? "end" : "start",
+             children: or
+           })
+         }
+ 
+         function CW(rr) {
+           const Wr = new Set;
+           return rr.forEach(((or, mr) => {
+             if (null === or) return;
+             [rr[mr - 1], rr[mr + 1]].some((rr => void 0 !== rr && null !== rr)) || Wr.add(mr)
+           })), Wr
+         }
+ ... (18 more added lines; see GitHub link above)
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L2638-L2725` → after: `L770-L779`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R770) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L770-L779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L770-L779) · [Before (L2638-L2725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L2638-L2725)

```diff
-                 whitelistRemove: tt
-               }, (ht => (0, Up.o)(ht, [tt], pt)))
-             }
-           }
-         }, Dp = async (tt, pt) => {
-           (0, Ap.reportAnalyticsClick)({
-             id: "world_social.add_friend",
-             value: pt
-           });
-           const ht = await (0, pp.g)(tt, "world_social");
-           return (0, pp.c)(ht, tt, {
-             announceSent: !1
-           }), "failed" !== ht.kind && ("sent" === ht.kind && It((pt => (0, Up.j)(pt, tt) ? pt : [...pt, tt])), Ft && await Qp([tt]), !0)
-         };
-       return (0, kt.jsxs)("div", {
-         ref: Ut,
- ... (72 more removed lines; see GitHub link above)
+                 color: or
+               }
+             }), xr, void 0 !== Vr && (0, wr.jsx)("span", {
+               ...(0, pr.lb)(),
+               className: "StudioStatsChartLegendRemove",
+               title: dr("general:remove"),
+               "aria-label": dr("general:remove"),
+               onClick: Vr,
+               children: (0, wr.jsx)(Kr.e, {
+                 name: "x"
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L2727-L2777` → after: `L781-L813`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R781) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L781-L813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L781-L813) · [Before (L2727-L2777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L2727-L2777)

```diff
-             }), (0, kt.jsx)("div", {
-               className: "PlayerRows",
-               children: Ip.map(((tt, pt) => (0, kt.jsx)(kp.e, {
-                 zIndex: Ip.length - pt,
-                 player: tt,
-                 actions: (0, kt.jsxs)(kt.Fragment, {
-                   children: [(0, kt.jsx)(ct.d, {
-                     tooltipInner: (0, kt.jsx)(kt.Fragment, {
-                       children: bt("general:accept")
-                     }),
-                     delayShow: 0,
-                     hoverOnly: !0,
-                     children: (0, kt.jsx)(Ot.e, {
-                       className: "FriendRequestButton",
-                       ariaLabel: `${bt("general:accept")} ${tt.name}`,
-                       analyticsClick: {
- ... (35 more removed lines; see GitHub link above)
+             })]
+           })
+         }
+ 
+         function fW(rr) {
+           let {
+             seriesLabel: Wr,
+             seriesColour: or,
+             comparisonLabel: mr,
+             comparisonIsBand: xr,
+             lines: Vr
+           } = rr;
+           const {
+             t: Zr
+           } = (0, Br.v)();
+           return (0, wr.jsxs)("div", {
+ ... (17 more added lines; see GitHub link above)
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L2779` → after: `L815-L825`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R815) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L815-L825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L815-L825) · [Before (L2779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L2779)

```diff
-               }, `incoming:${tt.name}`)))
+               }), (0, wr.jsx)(AW, {
+                 swatchClassName: "StudioStatsChartLegendSwatchComparison",
+                 colour: oW.comparison,
+                 isFill: !1,
+                 label: Zr("studio:comparisonLegendMedian")
+               })]
+             }), void 0 !== mr && !xr && (0, wr.jsx)(AW, {
+               swatchClassName: "StudioStatsChartLegendSwatchComparison",
+               colour: oW.comparison,
+               isFill: !1,
+               label: mr
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L2781-L2803` → after: `L827-L854`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R827) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L827-L854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L827-L854) · [Before (L2781-L2803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L2781-L2803)

```diff
-           }), (0, kt.jsxs)("div", {
-             className: "WorldSocialSection",
-             children: [(0, kt.jsx)(zt.b, {
-               label: (0, kt.jsxs)(kt.Fragment, {
-                 children: [(0, kt.jsx)(Kt.e, {
-                   name: Lp.d
-                 }), " ", bt("socialBar:friends")]
-               }),
-               meta: ft.loaded && !nt ? ft.friends.length : void 0
-             }), (0, kt.jsx)(Op.b, {
-               label: bt("socialBar:sendRequest"),
-               icon: "user-plus",
-               placeholder: bt("worldSocial:addFriendPlaceholder"),
-               onSubmit: async tt => await Dp(tt, "field") ? {
-                 ok: !0
-               } : {
- ... (7 more removed lines; see GitHub link above)
+           })
+         }
+ 
+         function wW(rr) {
+           let {
+             title: Wr,
+             hoverInfo: or,
+             anchorId: mr,
+             status: xr,
+             hasData: Vr,
+             headerActions: dr,
+             filters: Rr,
+             legend: gr,
+             csvExport: Xr,
+             footerActions: nr,
+             className: Sr,
+ ... (12 more added lines; see GitHub link above)
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L2805-L2841` → after: `L856-L885`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R856) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L856-L885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L856-L885) · [Before (L2805-L2841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L2805-L2841)

```diff
-                 className: "PlayerRows",
-                 children: [ip.map(((tt, pt) => (0, kt.jsx)(kp.e, {
-                   zIndex: op - pt,
-                   player: (0, kp.f)(tt, null),
-                   status: bt("worldSocial:requestSent"),
-                   Pm: Bp(tt)
-                 }, `request:${tt}`))), !nt && st.map(((tt, pt) => (0, kt.jsx)(kp.b, {
-                   zIndex: qp - pt,
-                   row: tt,
-                   Pm: Bp(tt.friend.name),
-                   canInvite: (0, Up.c)(Gt) && "here" !== tt.place,
-                   invited: Qt.includes(tt.friend.name),
-                   onInvite: () => {
-                     (async tt => {
-                       (0, Ap.reportAnalyticsClick)({
-                         id: "world_social.invite",
- ... (21 more removed lines; see GitHub link above)
+                 className: "StudioStatsChartTitle",
+                 children: [Wr, (0, wr.jsx)(Mr.c, {
+                   hoverInfo: or,
+                   placement: "top"
+                 })]
+               }), void 0 !== dr && (0, wr.jsx)("div", {
+                 className: "StudioStatsChartHeaderActions",
+                 children: dr
+               })]
+             }), void 0 !== Rr && (0, wr.jsx)("div", {
+               className: "StudioStatsChartFilters",
+               children: Rr
+             }), "loading" === xr && (0, wr.jsx)("div", {
+               className: "StudioStatsChartPlaceholder",
+               children: (0, wr.jsx)(Lr.d, {})
+             }), "error" === xr && (0, wr.jsx)("div", {
+ ... (14 more added lines; see GitHub link above)
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L2848-L3048` → after: `L889-L890`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R889) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L889-L890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L889-L890) · [Before (L2848-L3048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L2848-L3048)

```diff
-           })]
-         }), lt && (0, kt.jsxs)(Ot.S, {
-           className: "WorldSocialManageLobby SmallTextLight",
-           onClick: () => {
-             (0, lp.i)({
-               page: "players",
-               source: "invite_popup"
-             }), At()
-           },
-           children: [(0, kt.jsx)(Kt.e, {
-             name: "users-gear"
-           }), " ", bt("lobbyManageEntry:manageLobby")]
-         })]
-       })
-     }
-     var dp = ht(3993),
- ... (185 more removed lines; see GitHub link above)
+           })
+         }
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L3050-L3070` → after: `L892-L1111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R892) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L892-L1111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L892-L1111) · [Before (L3050-L3070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L3050-L3070)

```diff
-     function th(tt) {
-       return 1.3 * tt
-     }
-     var ph = ht(2093);
-     const hh = (0, Rt.memo)((function(tt) {
-         let {
-           show: pt,
-           onOpen: ht,
-           onClose: Lt
-         } = tt;
-         const [At, Ut] = (0, Rt.useState)(null), [Gt, mt] = (0, Rt.useState)(""), [Tt, rt] = (0, Rt.useState)(0), [ft, Kt] = (0, Rt.useState)(null), [it, qt] = (0, Rt.useState)({
-           text: "",
-           textSize: 0
-         }), ot = (tt, pt) => ft ? (0, Hp.q)(tt, pt, ft.width, ft.height) : (0, Hp.f)(tt, pt), It = tt => {
-           mt(ot(Gt, tt)), rt(tt), Wt.g.setItem("lastBoardTextSize", tt)
-         }, Qt = () => {
- ... (5 more removed lines; see GitHub link above)
+         function OW(rr) {
+           let {
+             title: Wr,
+             hoverInfo: or,
+             anchorId: mr,
+             status: xr,
+             points: Vr,
+             interval: Zr,
+             colour: dr,
+             formatValue: Rr,
+             headerActions: gr,
+             markers: Xr,
+             comparisonLabel: nr,
+             seriesLabel: Sr,
+             allowDecimals: Er = !1,
+             lines: Nr,
+ ... (204 more added lines; see GitHub link above)
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L3072-L3073` → after: `L1113-L1167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R1113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L1113-L1167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L1113-L1167) · [Before (L3072-L3073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L3072-L3073)

```diff
-         };
-         (0, Ct.b)("boardEditRequested", (tt => {
+         }
+ 
+         function kW(rr) {
+           return Array.isArray(rr.labels) && Array.isArray(rr.values)
+         }
+         const hW = 11,
+           cW = 6,
+           bW = 2,
+           GW = 30,
+           tW = 6,
+           eW = 18,
+           IW = 140,
+           vW = 4,
+           MW = {
+             top: 8,
+             right: 8,
+ ... (39 more added lines; see GitHub link above)
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L3075-L3080` → after: `L1169-L1176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R1169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L1169-L1176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L1169-L1176) · [Before (L3075-L3080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L3075-L3080)

```diff
-           if (!dt.featureFlags.canSeePlayerWrittenText) return;
-           if (null === tt) return Ut(null), void(pt && Lt());
-           const {
-             pos: bt,
-             noticeboardSpan: Gt,
-             text: et
+           let {
+             x: mr = 0,
+             y: xr = 0,
+             index: Vr = 0,
+             fill: Zr,
+             layout: dr,
+             labels: Rr,
+             openedIndex: gr
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L3082-L3186` → after: `L1178-L1189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R1178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L1178-L1189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L1178-L1189) · [Before (L3082-L3186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L3082-L3186)

```diff
-           Ut(bt), Kt(Gt), mt(et);
-           const kt = null !== (Rt = null !== (At = tt.textSize) && void 0 !== At ? At : Wt.g.getItem("lastBoardTextSize")) && void 0 !== Rt ? Rt : 0;
-           rt(kt), qt({
-             text: et,
-             textSize: kt
-           }), Wt.g.setItem("lastBoardTextSize", kt), ht()
-         }));
-         const Yt = (0, Rt.useRef)(null);
-         Sp(Yt, pt), (0, ph.p)(Yt, {
-           kind: "sign",
-           submit: Qt
-         });
-         const Bt = function(tt, pt) {
-             const ht = Hp.b[tt];
-             if (!pt) return ht.uiFontSize;
-             const {
- ... (89 more removed lines; see GitHub link above)
+           const Xr = null !== (Wr = dr.texts[Vr]) && void 0 !== Wr ? Wr : "",
+             nr = null !== (or = Rr[Vr]) && void 0 !== or ? or : "",
+             Sr = Vr === gr ? "bold" : void 0,
+             Er = Xr !== nr ? (0, wr.jsx)("title", {
+               children: nr
+             }) : null;
+           return dr.rotated ? (0, wr.jsx)("g", {
+             transform: `translate(${mr},${xr})`,
+             children: (0, wr.jsxs)("text", {
+               transform: "rotate(-90)",
+               textAnchor: "end",
+               dominantBaseline: "central",
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L3188-L3189` → after: `L1191-L1193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R1191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L1191-L1193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L1191-L1193) · [Before (L3188-L3189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L3188-L3189)

```diff
-               lineHeight: rt,
-               currText: At
+               fontWeight: Sr,
+               fill: Zr,
+               children: [Er, Xr]
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L3191-L3228` → after: `L1195-L1203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R1195) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L1195-L1203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L1195-L1203) · [Before (L3191-L3228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L3191-L3228)

```diff
-           }), (0, kt.jsx)(Ot.e, {
-             onClick: Gt,
-             className: "WriteOnNameTagCloseButton",
-             children: "Finish"
-           })]
-         })
-       }));
-     var Rh = ht(20845);
-     const Ah = (0, Rt.memo)((function(tt) {
-       let {
-         show: pt,
-         onOpen: ht,
-         onClose: Lt
-       } = tt;
-       const [At, Ut] = (0, Rt.useState)(""), [Gt, mt] = (0, Rt.useState)(0), [Tt, rt] = (0, Rt.useState)(!1), [ft, Kt] = (0, Rt.useState)(["", "", "", "", "", "", "", "", "", ""]), [it, qt] = (0, Rt.useState)("Title"), [ot, It] = (0, Rt.useState)(!0), [Qt, Yt] = (0, Rt.useState)( … [truncated]
-       (0, Dt.e)("EditBook", (tt => {
- ... (22 more removed lines; see GitHub link above)
+           }) : (0, wr.jsxs)("text", {
+             x: mr,
+             y: xr,
+             dy: "0.71em",
+             textAnchor: "middle",
+             fontSize: hW,
+             fontWeight: Sr,
+             fill: Zr,
+             children: [Er, Xr]
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L3230-L3300` → after: `L1205-L1233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R1205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L1205-L1233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L1205-L1233) · [Before (L3230-L3300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L3230-L3300)

```diff
-         },
-         Xt = tt => {
-           Tt && (ft[Gt] = At, rt(!1)), Ut(ft[tt]), mt(tt)
-         };
-       return (0, kt.jsxs)(bt.b, {
-         className: "WriteOnBoardBg",
-         close: () => {
-           Lt(), ft[Gt] = At, lt()
-         },
-         escDoesExit: !0,
-         show: pt,
-         togglePointerLock: !1,
-         globallyUniqueKey: "WriteOnBookComp",
-         children: [(0, kt.jsxs)("div", {
-           className: "WriteOnBookWrapper",
-           children: [(0, kt.jsx)("textarea", {
- ... (55 more removed lines; see GitHub link above)
+         }
+ 
+         function TW(rr) {
+           var Wr, or;
+           let {
+             points: xr,
+             colour: Vr,
+             formatValue: Zr,
+             allowDecimals: dr,
+             yAxisWidth: Rr,
+             yAxisTicks: gr,
+             openedLabel: Xr,
+             openedId: nr
+           } = rr;
+           const Sr = (0, mr.useRef)(null),
+             [Er, Br] = (0, mr.useState)(null),
+ ... (13 more added lines; see GitHub link above)
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L3302-L3309` → after: `L1235-L1253`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R1235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L1235-L1253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L1235-L1253) · [Before (L3302-L3309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L3302-L3309)

```diff
-           }), (0, kt.jsx)(Ot.e, {
-             disabled: 9 === Gt,
-             onClick: () => {
-               Xt(Gt + 1)
-             },
-             className: "BookNavButton",
-             children: ">"
-           }), (0, kt.jsx)("div", {
+           }), [Nr]);
+           const Ur = Rr + MW.left + MW.right,
+             zr = Ur + xr.length * eW,
+             Dr = Math.max(null !== (Wr = null === Er || void 0 === Er ? void 0 : Er.width) && void 0 !== Wr ? Wr : 0, zr),
+             pr = (0, mr.useMemo)((() => xr.map((rr => rr.label))), [xr]),
+             Kr = (0, mr.useMemo)((() => null === Er || null === Sr.current ? null : HW(pr, Dr - Ur, Sr.current)), [pr, Er, Dr, Ur]),
+             Lr = (null !== (or = null === Kr || void 0 === Kr ? void 0 : Kr.xAxisHeight) && void 0 !== or ? or : GW) - GW,
+             lr = null !== Er && zr > Er.width,
+             Qr = null === Xr ? -1 : xr.findIndex((rr => rr.raw === Xr)),
+             Fr = (0, mr.useRef)(null);
+           return (0, mr.useLayoutEffect)((() => {
+             const rr = Sr.current;
+             if (null === rr || !lr || -1 === Qr || Fr.current === nr) return;
+             Fr.current = nr;
+             const Wr = (Dr - Ur) / pr.length;
+             rr.scrollLeft = Rr + MW.left + (Qr + .5) * Wr - rr.clientWidth / 2
+ ... (3 more added lines; see GitHub link above)
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L3311-L3357` → after: `L1255-L1256`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R1255) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L1255-L1256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L1255-L1256) · [Before (L3311-L3357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L3311-L3357)

```diff
-               width: "2rem"
-             }
-           }), (0, kt.jsx)(Ot.e, {
-             onClick: () => {
-               It(!ot), Yt(!0)
-             },
-             className: "BookNavButton",
-             children: ot ? "Publish" : "Edit"
-           })]
-         })]
-       })
-     }));
-     var bh = ht(3986),
-       Uh = ht(11286),
-       Gh = ht(1702),
-       eh = ht(2509);
- ... (31 more removed lines; see GitHub link above)
+               height: `calc(var(--studio-chart-height, 14rem) + ${Lr}px)`,
+               overflowX: lr ? "auto" : "hidden"
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L3359-L3371` → after: `L1258-L1304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R1258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L1258-L1304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L1258-L1304) · [Before (L3359-L3371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L3359-L3371)

```diff
-             ariaLabel: tt.iconOnly ? pt : void 0,
-             title: tt.iconOnly ? pt : void 0,
-             children: [tt.icon && (0, kt.jsxs)("div", {
-               className: "ClientGameInventoryButtonIcon",
-               children: ["item" === tt.icon.kind && (0, kt.jsx)(eh.e, {
-                 itemName: tt.icon.name,
-                 amount: 0
-               }), "image" === tt.icon.kind && (0, kt.jsx)("img", {
-                 src: tt.icon.src,
-                 alt: "",
-                 draggable: !1
-               }), "icon" === tt.icon.kind && (0, kt.jsx)(Kt.e, {
-                 name: tt.icon.name
+             children: null !== Kr && null !== Er && (0, wr.jsxs)(jr.e, {
+               width: Dr,
+               height: Er.height,
+               data: xr,
+               margin: MW,
+               barCategoryGap: "12%",
+               children: [(0, wr.jsx)(Hr.e, {
+                 stroke: oW.grid,
+                 strokeOpacity: .3,
+                 strokeDasharray: "3 3",
+                 vertical: !1
+               }), (0, wr.jsx)(ur.e, {
+                 dataKey: "label",
+                 stroke: oW.axis,
+                 interval: 0,
+                 height: Kr.xAxisHeight,
+ ... (31 more added lines; see GitHub link above)
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L3373-L3431` → after: `L1306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R1306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L1306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L1306) · [Before (L3373-L3431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L3373-L3431)

```diff
-             }), !tt.iconOnly && pt]
-           }, tt.id)
-         }))
-       })
-     }
-     var mh = ht(37549),
-       Th = ht(5853),
-       Oh = ht(40304),
-       rh = ht(5134),
-       fh = ht(37444),
-       Kh = ht(40587),
-       ih = ht(40581),
-       qh = ht(1628);
-     let oh = null;
-     window.setShowInventoryAdsOverride = tt => {
-       oh = tt
- ... (43 more removed lines; see GitHub link above)
+             })
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L3433-L3533` → after: `L1308-L1326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R1308) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L1308-L1326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L1308-L1326) · [Before (L3433-L3533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L3433-L3533)

```diff
-         })]
-       })
-     }
- 
-     function Dh(tt) {
-       let {
-         info: pt,
-         draggedInfo: ht
-       } = tt;
-       const Lt = (0, Rt.useRef)(null);
-       return (0, Rt.useLayoutEffect)((() => {
-         const tt = Lt.current,
-           {
-             left: ht,
-             top: Rt
-           } = function(tt, pt, ht, Lt) {
- ... (85 more removed lines; see GitHub link above)
+         }
+ 
+         function YW(rr) {
+           let {
+             active: Wr,
+             payload: or,
+             formatValue: mr
+           } = rr;
+           if (!Wr || !or || 0 === or.length) return null;
+           const xr = or[0].payload;
+           return (0, wr.jsxs)("div", {
+             className: "StudioStatsChartTooltip",
+             children: [(0, wr.jsx)("div", {
+               className: "StudioStatsChartTooltipTitle SmallTextLight",
+               children: xr.label
+             }), (0, wr.jsx)("div", {
+ ... (3 more added lines; see GitHub link above)
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L3535-L3590` → after: `L1328-L1340`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R1328) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L1328-L1340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L1328-L1340) · [Before (L3535-L3590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L3535-L3590)

```diff
-         })
-       })
-     }));
- 
-     function Xh(tt) {
-       let {
-         className: pt = "",
-         ie: ht,
-         onPasskeyUpdated: Lt,
-         confirmText: Rt,
-         onConfirm: At
-       } = tt;
-       const {
-         t: bt
-       } = (0, Et.A)();
-       return (0, kt.jsxs)("div", {
- ... (40 more removed lines; see GitHub link above)
+         }
+ 
+         function sW(rr) {
+           if (!(rr.target instanceof Element)) return;
+           const Wr = rr.target.closest(".Dropdown-root");
+           if (!(Wr instanceof HTMLElement)) return;
+           let or = 0;
+           const mr = Wr.closest(".StudioStatsChart");
+           null !== mr && (or = mr.getBoundingClientRect().left + parseFloat(getComputedStyle(mr).paddingLeft)), Wr.style.setProperty("--studio-filter-menu-max-width", Wr.getBoundingClientRect().right - or + "px")
+         }
+ 
+         function yW(rr) {
+           let {
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L3592-L3629` → after: `L1342-L1351`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R1342) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L1342-L1351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L1342-L1351) · [Before (L3592-L3629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L3592-L3629)

```diff
-           }), (0, kt.jsx)(Ot.m, {
-             className: "IronChestPasskeyChangeDigitButton",
-             onClick: () => {
-               ht(Mt.d.mod(pt - 1, 10))
-             },
-             children: (0, kt.jsx)(Kt.e, {
-               name: "angle-down"
-             })
-           })]
-         })
-       })
-     }
-     var dh = ht(40901),
-       Wh = ht(37438),
-       uh = ht(40909),
-       Ph = ht(40575);
- ... (22 more removed lines; see GitHub link above)
+           } = rr;
+           return (0, wr.jsx)("div", {
+             className: "StudioStatsBarChartFilters",
+             onMouseDownCapture: sW,
+             onTouchEndCapture: sW,
+             children: Wr
+           })
+         }
+ 
+         function iW(rr) {
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L3631-L3632` → after: `L1353-L1365`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R1353) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L1353-L1365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L1353-L1365) · [Before (L3631-L3632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L3631-L3632)

```diff
-             perks: At,
-             options: bt
+             title: Wr,
+             hoverInfo: or,
+             anchorId: xr,
+             status: Vr,
+             filters: Zr,
+             data: dr,
+             colour: Rr,
+             formatValue: gr,
+             allowDecimals: Xr = !1,
+             pickedValues: nr,
+             onPickedValuesChange: Sr,
+             openedLabel: Er = null,
+             openedId: Nr = 0
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L3634-L3645` → after: `L1367-L1388`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R1367) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L1367-L1388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L1367-L1388) · [Before (L3634-L3645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L3634-L3645)

```diff
-           if (!tt) return;
-           const Ut = {
-             isEnchantable: At.length > 0,
-             possibleEnchantments: At,
-             options: bt.map((tt => {
-               let {
-                 level: pt,
-                 odds: ht
-               } = tt;
-               return {
-                 level: pt,
-                 possibilities: Object.fromEntries(ht.map(((tt, pt) => [`Tier ${pt+1}`, tt])))
+           const {
+             t: Ur
+           } = (0, Br.v)(), [zr, Dr] = (0, mr.useState)(""), pr = (0, mr.useMemo)((() => Zr.map((rr => function(rr, Wr) {
+             return rr.map((rr => "" === rr.label ? {
+               value: rr.value,
+               label: Wr
+             } : rr))
+           }(rr, Ur("general:default"))))), [Zr, Ur]), Kr = pr.map(((rr, Wr) => {
+             var or;
+             return function(rr, Wr) {
+               var or;
+               const mr = rr.find((rr => rr.value === Wr));
+               return null !== (or = null !== mr && void 0 !== mr ? mr : rr[0]) && void 0 !== or ? or : null
+             }(rr, null !== (or = nr[Wr]) && void 0 !== or ? or : null)
+           })), Lr = [];
+           for (const mr of Kr) null !== mr && Lr.push(mr.value);
+ ... (6 more added lines; see GitHub link above)
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L3647-L3657` → after: `L1390-L1392`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R1390) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L1390-L1392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L1390-L1392) · [Before (L3647-L3657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L3647-L3657)

```diff
-             })),
-             isAlreadyEnchanted: At.length > 0 && void 0 !== (null === (Lt = pt.attributes) || void 0 === Lt || null === (Rt = Lt.customAttributes) || void 0 === Rt ? void 0 : Rt.enchantmentTier)
-           };
-           rt(Ut), (tt => {
-             const pt = tt.options.map((tt => Object.entries(tt.possibilities).map((tt => {
-               let [pt, ht] = tt;
-               return {
-                 str: `${pt}: ${ht>0?ht<.01?ht.toPrecision(1):ht.toFixed(2):0}%\n`,
-                 style: {
-                   color: Mt.sb[pt]
-                 }
+               if (void 0 !== or) {
+                 if (kW(or)) return or;
+                 console.warn(`StudioStatsBarChart got ${Wr.length} filters for data nested more deeply`)
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L3659-L3888` → after: `L1394-L1453`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R1394) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L1394-L1453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L1394-L1453) · [Before (L3659-L3888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L3659-L3888)

```diff
-             }))));
-             Kt(pt)
-           })(Ut)
-         })), () => {
-           tt = !1
-         }
-       }), [pt, bt, Ut]);
-       const ot = [];
-       for (let Rt = 0; Rt < uh.e; Rt++) {
-         const tt = null === Tt || void 0 === Tt ? void 0 : Tt.options[Rt],
-           Lt = !tt || null === qt || tt.level > qt;
-         ot.push((0, kt.jsx)(Ot.e, {
-           className: "EnchantmentButton",
-           onPointerEnter: tt ? tt => null === ht || void 0 === ht ? void 0 : ht()(!0, {
-             name: "",
-             desc: ft[Rt]
- ... (214 more removed lines; see GitHub link above)
+             }(dr, Lr) : void 0,
+             Qr = Ur("general:default"),
+             Fr = (0, mr.useMemo)((() => void 0 === lr ? [] : function(rr, Wr) {
+               rr.labels.length !== rr.values.length && console.warn(`StudioStatsBarChart got ${rr.labels.length} labels for ${rr.values.length} values, drawing the shorter`);
+               const or = Math.min(rr.labels.length, rr.values.length);
+               return rr.labels.slice(0, or).map(((or, mr) => ({
+                 label: "" === or ? Wr : or,
+                 raw: or,
+                 value: rr.values[mr]
+               }))).filter((rr => 0 !== rr.value))
+             }(lr, Qr)), [lr, Qr]),
+             ar = (0, mr.useMemo)((() => function(rr, Wr) {
+               const or = Wr.trim().toLowerCase();
+               return "" === or ? rr : rr.filter((rr => rr.label.toLowerCase().includes(or)))
+             }(Fr, zr)), [Fr, zr]),
+             {
+ ... (44 more added lines; see GitHub link above)
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L3890-L3897` → after: `L1455-L1467`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R1455) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L1455-L1467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L1455-L1467) · [Before (L3890-L3897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L3890-L3897)

```diff
-                     }, pt)
-                   }))
-                 })]
-               }) : (0, kt.jsx)("div", {
-                 className: "SalvageButtonText",
-                 children: (0, kt.jsx)("div", {
-                   className: "SalvageText Error",
-                   children: Gt("salvagingTable:unsalvageable")
+                     }
+                   }), (0, wr.jsx)(nW, {
+                     small: !0,
+                     icon: "plus",
+                     label: or("Zoom In"),
+                     disabled: !Rr,
+                     onClick: () => {
+                       Vr({
+                         points: rr,
+                         level: 2 * Zr
+                       })
+                     }
+                   })]
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L3899` → after: `L1469-L1519`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R1469) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L1469-L1519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L1469-L1519) · [Before (L3899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L3899)

```diff
-               }) : (0, kt.jsx)(kt.Fragment, {})
+               }
+             }(ar, Xr),
+             Or = void 0 === Cr ? (0, xW.G)(ar.map((rr => ({
+               dateMs: 0,
+               value: rr.value
+             }))), gr, Xr) : (0, xW.F)(Cr, gr),
+             kr = (0, wr.jsxs)(yW, {
+               children: [(0, wr.jsx)(Ar.e, {
+                 className: "StudioStatsBarChartNameFilter",
+                 placeholderText: Ur("Filter by name"),
+                 onValueChange: Dr
+               }), pr.map(((rr, Wr) => function(rr) {
+                 return rr.length > 0
+               }(rr) ? (0, wr.jsx)(Pr.e, {
+                 options: rr,
+                 value: Kr[Wr],
+ ... (35 more added lines; see GitHub link above)
```

#### 65. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L3901-L3954` → after: `L1521-L1525`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R1521) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L1521-L1525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L1521-L1525) · [Before (L3901-L3954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L3901-L3954)

```diff
-           })]
-         })]
-       })
-     }
-     var vh = ht(131),
-       Zh = ht(11932),
-       yh = ht(4973),
-       Nh = ht(2084),
-       wh = ht(11300),
-       xh = ht(11291),
-       Hh = ht(2071),
-       Vh = ht(2376),
-       ch = ht(1716),
-       zh = ht(2573);
- 
-     function ah(tt, pt, ht) {
- ... (38 more removed lines; see GitHub link above)
+           })
+         }
+         const PW = 48,
+           jW = 22,
+           ro = 14;
```

#### 66. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L3956-L4069` → after: `L1527-L1529`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R1527) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L1527-L1529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L1527-L1529) · [Before (L3956-L4069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L3956-L4069)

```diff
-     function RL(tt, pt, ht) {
-       var Lt, Rt;
-       const At = (0, fh.q)(pt, tt);
-       let bt = null === (Lt = pt[tt]) || void 0 === Lt ? void 0 : Lt.description;
-       if (ht && (null === (Rt = (0, Jh.g)().get(tt)) || void 0 === Rt || !Rt.hideIngredients)) {
-         bt ? (bt = (0, Mt.Db)(bt), bt.push({
-           str: "\n"
-         })) : bt = [], bt.push({
-           str: "\n"
-         }), bt.push({
-           str: "Can be crafted from:\n"
-         });
-         for (const tt of ht) "string" === typeof tt && (bt.push({
-           icon: tt,
-           style: {
-             fontSize: "1.5em"
- ... (98 more removed lines; see GitHub link above)
+         function Wo(rr, Wr) {
+           const or = rr.filter((rr => Math.round(rr.position) === Wr)).map((rr => Number.isInteger(rr.position) ? rr.key : `${rr.key} (${rr.position})`));
+           return or.length > 0 ? or.join("; ") : null
```

#### 67. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L4071-L4124` → after: `L1531-L1539`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R1531) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L1531-L1539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L1531-L1539) · [Before (L4071-L4124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L4071-L4124)

```diff
-       });
-       const mt = ht.need > 0 ? Math.min(ht.have / ht.need, 1) : 1;
-       return (0, kt.jsxs)("div", {
-         ref: et,
-         className: Ch()("CupTile", {
-           Short: ht.missing > 0
-         }),
-         style: {
-           width: At,
-           height: At
-         },
-         "data-craft-ingredient": pt,
-         onPointerEnter: bt,
-         onPointerLeave: Ut,
-         children: [(0, kt.jsx)("div", {
-           className: "CupFill",
- ... (38 more removed lines; see GitHub link above)
+ 
+         function oo(rr) {
+           const Wr = new Map;
+           return null === rr || void 0 === rr || rr.points.forEach((rr => {
+             Wr.set(rr.minute, rr)
+           })), Wr
+         }
+ 
+         function mo(rr) {
```

#### 68. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L4126-L4179` → after: `L1541-L1589`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R1541) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L1541-L1589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L1541-L1589) · [Before (L4126-L4179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L4126-L4179)

```diff
-             items: ht,
-             amt: Lt
-           } = tt, Rt = 0;
-           const At = [];
-           for (const bt of ht) {
-             const tt = pt(bt);
-             Rt += tt, tt > 0 && At.push(bt)
-           }
-           return 0 === At.length && At.push(ht[0]), {
-             shownItems: At,
-             need: Lt,
-             have: Rt,
-             missing: Math.max(Lt - Rt, 0)
-           }
-         }))
-       }(Tt, (tt => {
- ... (38 more removed lines; see GitHub link above)
+             active: Wr,
+             payload: or,
+             maxBucketMinute: mr,
+             totalSessions: xr,
+             comparisonLabel: Vr,
+             clickable: Zr,
+             lines: dr
+           } = rr;
+           const {
+             t: gr
+           } = (0, Br.v)();
+           if (!Wr || !or || 0 === or.length) return null;
+           const Xr = or[0].payload;
+           return (0, wr.jsxs)("div", {
+             className: "StudioStatsChartTooltip",
+             children: [(0, wr.jsx)("div", {
+ ... (33 more added lines; see GitHub link above)
```

#### 69. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L4182-L4222` → after: `L1592-L1620`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R1592) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L1592-L1620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L1592-L1620) · [Before (L4182-L4222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L4182-L4222)

```diff
-       }), [Qt]);
-       const gt = (tt, pt, ht) => {
-           var Lt;
-           if ((0, Jh.g)().has(Gt)) return void(ht && clearInterval(Ft.current));
-           const Rt = null !== (Lt = null === ft || void 0 === ft ? void 0 : ft.resultStackable) && void 0 !== Lt && Lt,
-             At = Eh(et.gameBridge.latest("inventory").player),
-             {
-               cG: bt,
-               xk: Ut,
-               amountAddedToSlot: kt
-             } = et.gameBridge.send("craftRecipe", {
-               name: Gt,
-               VG: mt,
-               times: pt || tt && Rt ? null : 1
-             });
-           if (bt > 0) {
- ... (25 more removed lines; see GitHub link above)
+ 
+         function xo(rr) {
+           var Wr, or;
+           let {
+             title: xr,
+             hoverInfo: Vr,
+             anchorId: Zr,
+             status: dr,
+             curve: Rr,
+             headerActions: gr,
+             comparisonCurve: Xr,
+             comparisonLabel: nr,
+             seriesLabel: Sr,
+             onMinuteClick: Er,
+             verticalLabelFilters: Nr = [],
+             verticalLabels: Ur = [],
+ ... (13 more added lines; see GitHub link above)
```

#### 70. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L4224-L4241` → after: `L1622-L1632`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R1622) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L1622-L1632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L1622-L1632) · [Before (L4224-L4241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L4224-L4241)

```diff
-               const ht = Tt.findIndex((pt => {
-                   let {
-                     items: ht
-                   } = pt;
-                   return ht.includes(tt.itemName)
-                 })),
-                 Lt = null === (Ot = Wt.current) || void 0 === Ot ? void 0 : Ot.querySelector(`[data-craft-ingredient="${ht}"]`),
-                 Rt = (0, fh.e)(tt.idx);
-               Lt && Rt && pt.push({
-                 kind: "ingredient",
-                 itemName: tt.itemName,
-                 amount: tt.amount,
-                 xk: tt.idx,
-                 from: Rt,
-                 to: (0, fh.e)(Lt),
-                 delayMs: Math.round(pt.length * mt),
- ... (2 more removed lines; see GitHub link above)
+               const mr = rr.find((rr => rr.value === Wr));
+               return null !== (or = null !== mr && void 0 !== mr ? mr : rr[0]) && void 0 !== or ? or : null
+             }(rr, null !== (or = Kr[Wr]) && void 0 !== or ? or : null)
+           })), ar = [];
+           for (const mr of Fr) null !== mr && ar.push(mr.value);
+           const Cr = ar.length === Fr.length ? function(rr, Wr) {
+             let or = rr;
+             for (const mr of Wr) {
+               if (void 0 === or) return [];
+               if (Array.isArray(or)) return console.warn(`StudioDropoffChart got ${Wr.length} filters for vertical labels nested less deeply`), [];
+               or = or[mr]
```

#### 71. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L4243-L4251` → after: `L1634-L1645`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R1634) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L1634-L1645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L1634-L1645) · [Before (L4243-L4251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L4243-L4251)

```diff
-             let ft;
-             if (null !== Ut && kt > 0 && ut.current) {
-               const tt = pt.length > 0 ? pt[pt.length - 1].delayMs + .6 * rt : 0;
-               ft = {
-                 itemName: Gt,
-                 amount: kt,
-                 xk: Ut,
-                 from: (0, fh.e)(ut.current),
-                 delayMs: Math.round(tt)
+             return void 0 === or ? [] : Array.isArray(or) ? or : (console.warn(`StudioDropoffChart got ${Wr.length} filters for vertical labels nested more deeply`), [])
+           }(Ur, ar) : [];
+           let Ar;
+           Qr.some((rr => rr.length > 0)) && (Ar = (0, wr.jsx)(yW, {
+             children: Qr.map(((rr, Wr) => 0 === rr.length ? null : (0, wr.jsx)(Pr.e, {
+               options: rr,
+               value: Fr[Wr],
+               onChange: rr => {
+                 Lr((or => {
+                   const mr = [...or];
+                   return mr[Wr] = rr.value, mr
+                 }))
```

#### 72. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L4253-L4290` → after: `L1647-L1848`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R1647) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L1647-L1848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L1647-L1848) · [Before (L4253-L4290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L4253-L4290)

```diff
-             }
-             Kt(ft, tt && !Rt ? Ut : null, pt), Oh.c.play("wood1", .5).rate(1.75)
-           }
-         },
-         Ft = (0, Rt.useRef)(null);
-       (0, Rt.useEffect)((() => () => {
-         clearInterval(Ft.current)
-       }), []);
-       const nt = (tt, pt) => {
-           gt(tt, !1, !1), clearInterval(Ft.current), pt && (Ft.current = setTimeout((() => {
-             Ft.current = setInterval((() => {
-               gt(tt, !1, !0)
-             }), pt.intervalMs)
-           }), pt.initialDelayMs))
-         },
-         vt = () => {
- ... (22 more removed lines; see GitHub link above)
+             }, Wr)))
+           }));
+           let fr = null !== gr && void 0 !== gr ? gr : Ar;
+           void 0 !== gr && void 0 !== Ar && (fr = (0, wr.jsxs)(wr.Fragment, {
+             children: [gr, Ar]
+           }));
+           const Or = oW.dropoff,
+             kr = zr.reduce(((rr, Wr) => {
+               var or, mr;
+               return Math.max(rr, null !== (or = null === (mr = Wr.curve) || void 0 === mr ? void 0 : mr.maxBucketMinute) && void 0 !== or ? or : 0)
+             }), null !== (Wr = null === Rr || void 0 === Rr ? void 0 : Rr.maxBucketMinute) && void 0 !== Wr ? Wr : 0),
+             hr = function(rr, Wr, or, mr) {
+               if ([rr, ...or.map((rr => rr.curve))].every((rr => null === rr))) return [];
+               const xr = new Map;
+               null === Wr || void 0 === Wr || Wr.survivalPercents.forEach(((rr, Wr) => {
+                 xr.set(Wr, rr)
+ ... (186 more added lines; see GitHub link above)
```

#### 73. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L4292-L4301` → after: `L1850-L1859`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R1850) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L1850-L1859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L1850-L1859) · [Before (L4292-L4301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L4292-L4301)

```diff
-       });
-       const [Ht, Vt] = (0, Rt.useState)(0), [ct, zt] = (0, Rt.useState)(null);
-       (0, Rt.useEffect)((() => {
-         if (!0 === Ut) {
-           Vt(0);
-           const tt = setInterval((() => {
-             Vt((tt => tt + 1))
-           }), 1e3);
-           return () => {
-             clearInterval(tt)
+ 
+         function Vo(rr, Wr) {
+           return "customGamePercentiles" === rr.type || "customGamePercentiles" === Wr.type ? rr.type === Wr.type : rr.gameAnalyticsId === Wr.gameAnalyticsId
+         }
+ 
+         function Zo(rr) {
+           return {
+             p20: null,
+             p50: rr,
+             p80: null
```

#### 74. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L4304-L4339` → after: `L1862-L1865`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R1862) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L1862-L1865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L1862-L1865) · [Before (L4304-L4339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L4304-L4339)

```diff
-         return () => {}
-       }), [Ut]);
-       const St = null === ft || void 0 === ft ? void 0 : ft.ingredientsCraftedFrom,
-         Jt = (0, Rt.useRef)(it);
-       (0, Rt.useEffect)((() => {
-         Jt.current = it
-       }), [it]);
-       const tp = !(null === Yt || void 0 === Yt || !Yt.hideIngredients);
-       (0, Rt.useEffect)((() => {
-         var tt, pt;
-         if (!ct) return;
-         if (tp) return zt(null), void(null === (pt = Jt.current) || void 0 === pt || pt.call(Jt, !1));
-         const ht = ct[Ht % ct.length];
-         null === (tt = Jt.current) || void 0 === tt || tt.call(Jt, !0, RL(ht, Dt, null === St || void 0 === St ? void 0 : St[ht]))
-       }), [ct, Ht, Dt, St, tp]);
-       const pp = !!Yt,
- ... (20 more removed lines; see GitHub link above)
+         const Ro = {
+             p20: null,
+             p50: null,
+             p80: null
```

#### 75. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L4341-L4370` → after: `L1867-L1879`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R1867) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L1867-L1879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L1867-L1879) · [Before (L4341-L4370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L4341-L4370)

```diff
-           children: lt.map(((tt, pt) => {
-             const ht = tt.shownItems[Ht % tt.shownItems.length];
-             return (0, kt.jsx)(UL, {
-               idx: pt,
-               status: tt,
-               shownItem: ht,
-               dim: Xt,
-               onHoverStart: () => {
-                 zt(tt.shownItems)
-               },
-               onHoverEnd: () => {
-                 zt(null), null === it || void 0 === it || it(!1)
-               },
-               onPadBack: ot
-             }, pt)
-           }))
- ... (14 more removed lines; see GitHub link above)
+           go = 864e5;
+ 
+         function Xo(rr) {
+           const Wr = (0, xW.O)(rr.rankingWindow),
+             or = rr.sessionDurationHistogram ? (0, xW.W)(rr.sessionDurationHistogram.sessionCounts, rr.sessionDurationHistogram.maxBucketMinute) : null;
+           return {
+             endDay: rr.endDay,
+             kind: "game",
+             points: (0, xW.Z)(rr).map(no),
+             ranking: {
+               avgDailyPlays: Zo(Wr.avgDailyPlays),
+               avgSessionMs: Zo(Wr.avgSessionMs),
+               sessionsPerPlayer: Zo(Wr.sessionsPerPlayer)
```

#### 76. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L4372-L4396` → after: `L1881-L1883`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R1881) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L1881-L1883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L1881-L1883) · [Before (L4372-L4396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L4372-L4396)

```diff
-             onPointerUp: vt,
-             onPointerLeave: vt,
-             disabled: Zt,
-             children: [It && wt && !Zt && !Nt && (0, kt.jsx)(Vh.d, {
-               className: "CraftShortcutGlyph",
-               glyph: wt
-             }), (0, kt.jsx)("div", {
-               ref: ut,
-               className: "DoCraftItem",
-               onPointerEnter: () => {
-                 hp.current = !0, null === it || void 0 === it || it(!0, RL(Gt, Dt))
-               },
-               onPointerLeave: () => {
-                 hp.current = !1, null === it || void 0 === it || it(!1)
-               },
-               children: (0, kt.jsx)(eh.e, {
- ... (9 more removed lines; see GitHub link above)
+             dropoffCurve: null === or ? null : {
+               maxBucketMinute: or.maxBucketMinute,
+               survivalPercents: or.points.map((rr => Zo(rr.percent)))
```

#### 77. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L4398-L4553` → after: `L1885-L1886`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R1885) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L1885-L1886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L1885-L1886) · [Before (L4398-L4553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L4398-L4553)

```diff
-             disabled: Zt,
-             children: [(0, kt.jsx)("span", {
-               className: "CraftAllLabel",
-               children: Mt("general:craftAll")
-             }), jt > 0 && (0, kt.jsxs)("span", {
-               className: "CraftAllCount",
-               children: ["x", Sh(jt)]
-             })]
-           })]
-         })]
-       })
-     }
- 
-     function eL(tt) {
-       let {
-         selectedIdx: pt,
- ... (140 more removed lines; see GitHub link above)
+             scope: null
+           }
```

#### 78. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L4555-L4564` → after: `L1888-L1896`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R1888) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L1888-L1896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L1888-L1896) · [Before (L4555-L4564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L4555-L4564)

```diff
-         tt.sort(((tt, pt) => tt.rank - pt.rank)), nt = tt.map((tt => {
-           let {
-             item: pt
-           } = tt;
-           return pt
-         }))
-       } else {
-         if (Ft && Ft.size > 0) {
-           const tt = st.recipes.filter((tt => !tt.listed && Ft.has(AL(tt))));
-           nt = nt.concat(tt)
+ 
+         function no(rr) {
+           return {
+             dateMs: rr.dateMs,
+             plays: Zo(rr.plays),
+             uniquePlayers: Zo(rr.uniquePlayers),
+             avgSessionMs: Zo(rr.avgSessionMs),
+             sessionsPerPlayer: Zo(rr.sessionsPerPlayer)
+           }
```

#### 79. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L4566-L4608` → after: `L1898-L1909`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R1898) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L1898-L1909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L1898-L1909) · [Before (L4566-L4608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L4566-L4608)

```diff
-         nt = (0, Jh.i)(nt, ut, Pt, gt), Ft && (nt = (0, Jh.h)(nt, Ft, AL))
-       }
-       const Zt = tt => nt.find((pt => AL(pt) === tt)),
-         yt = `${mt}|${rt}`,
-         [Nt, wt] = (0, Rt.useState)(null),
-         xt = (null === Nt || void 0 === Nt ? void 0 : Nt.context) === yt ? Nt.key : null,
-         Ht = Gt ? AL(Gt) : null,
-         Vt = null !== (ht = null !== (Lt = Zt(Ht)) && void 0 !== Lt ? Lt : Zt(xt)) && void 0 !== ht ? ht : nt[0],
-         ct = Vt ? AL(Vt) : null,
-         zt = Vt ? {
-           name: Vt.name,
-           VG: Vt.VG
-         } : null;
-       At && Xt({
-         station: jt,
-         recipe: zt
- ... (27 more removed lines; see GitHub link above)
+ 
+         function So(rr) {
+           const Wr = rr.plays.data.length,
+             or = Date.parse(`${rr.endDay}T00:00:00Z`),
+             mr = rr.plays.data.map(((mr, xr) => ({
+               dateMs: or - (Wr - 1 - xr) * go,
+               plays: mr,
+               uniquePlayers: rr.uniquePlayers.data[xr],
+               avgSessionMs: rr.sessionMs.data[xr],
+               sessionsPerPlayer: rr.rankingWindow.sessionsPerPlayer
+             }))),
+             xr = rr.dropoffCurve;
```

#### 80. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L4610-L4619` → after: `L1911-L1917`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R1911) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L1911-L1917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L1911-L1917) · [Before (L4610-L4619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L4610-L4619)

```diff
-             choose: () => {
-               Ut(pt), (0, Uh.p)(Qt.current)
-             },
-             craft: () => {
-               var tt, ht;
-               return Ut(pt), AL(pt) !== AL(Vt) ? (hp.current = {
-                 key: AL(pt),
-                 held: !0,
-                 afterRender: Lp.current
-               }, !0) : null !== (tt = null === (ht = pp()) || void 0 === ht ? void 0 : ht.press("primary")) && void 0 !== tt && tt
+             endDay: rr.endDay,
+             kind: "percentiles",
+             points: mr,
+             ranking: {
+               avgDailyPlays: rr.rankingWindow.dailyPlays,
+               avgSessionMs: rr.rankingWindow.sessionMs,
+               sessionsPerPlayer: rr.rankingWindow.sessionsPerPlayer
```

#### 81. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L4621-L4623` → after: `L1919-L1921`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R1919) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L1919-L1921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L1919-L1921) · [Before (L4621-L4623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L4621-L4623)

```diff
-             stopCraft: () => {
-               var tt, pt;
-               hp.current ? hp.current.held = !1 : null === (tt = pp()) || void 0 === tt || null === (pt = tt.release) || void 0 === pt || pt.call(tt)
+             dropoffCurve: null === xr ? null : {
+               maxBucketMinute: xr.maxBucketMinute,
+               survivalPercents: xr.survivalPercents
```

#### 82. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L4625-L4626` → after: `L1923-L1957`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R1923) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L1923-L1957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L1923-L1957) · [Before (L4625-L4626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L4625-L4626)

```diff
-             refuse: () => {
-               AL(pt) !== AL(Vt) && Ut(pt), Mt((tt => tt + 1))
+             scope: rr.scope
+           }
+         }
+ 
+         function Eo(rr) {
+           const Wr = (0, xW.c)(rr.ccu.data.length, rr);
+           return rr.ccu.data.map(((rr, or) => ({
+             dateMs: Wr[or],
+             band: rr
+           })))
+         }
+ 
+         function Bo(rr) {
+           const Wr = (0, xW.c)(rr.ccu.data.length, rr);
+           return rr.ccu.data.map(((rr, or) => ({
+             dateMs: Wr[or],
+ ... (19 more added lines; see GitHub link above)
```

#### 83. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L4733-L4816` → after: `L1987-L2013`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R1987) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L1987-L2013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L1987-L2013) · [Before (L4733-L4816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L4733-L4816)

```diff
-       }
-       type(tt) {
-         this.pending = tt, clearTimeout(this.timer), this.held || this.defers() ? this.held || (this.timer = setTimeout(this.flush, this.delayMs)) : this.flush()
-       }
-       getTyped(tt) {
-         var pt;
-         return null !== (pt = this.pending) && void 0 !== pt ? pt : tt
-       }
-       isHeld() {
-         return this.held
-       }
-       setHeld(tt) {
-         this.held = tt, tt || this.flush()
-       }
-     }
- 
- ... (68 more removed lines; see GitHub link above)
+ 
+         function Ko(rr, Wr) {
+           const {
+             p20: or,
+             p50: mr,
+             p80: xr
+           } = Wr;
+           return null === rr || null === or || null === mr || null === xr ? null : rr >= xr ? "topFifth" : rr >= mr ? "aboveMedian" : rr >= or ? "belowMedian" : "bottomFifth"
+         }
+         const Lo = {
+             currentPlayers: "studio-current-players",
+             playersOverTime: "studio-players-over-time",
+             ranks: "studio-ranks",
+             rankingMetrics: "studio-ranking-metrics",
+             historicalMetrics: "studio-historical-metrics",
+             totalPlays: "studio-total-plays",
+ ... (11 more added lines; see GitHub link above)
```

#### 84. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L4818-L4821` → after: `L2015-L2197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R2015) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L2015-L2197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L2015-L2197) · [Before (L4818-L4821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L4818-L4821)

```diff
-           children: [(0, kt.jsx)("div", {
-             className: "CreativeCategoryIcon",
-             children: (0, kt.jsx)(QL, {
-               category: ht
+           Qo = [{
+             key: "currentPlayers",
+             tab: "metrics",
+             anchorId: Lo.currentPlayers,
+             label: "Current Players",
+             labelKey: "studio:sectionCurrentPlayers",
+             icon: "user-group",
+             shows: "players on at once on the last day listed, on average and at the busiest",
+             needs: "daily"
+           }, {
+             key: "playersOverTime",
+             tab: "metrics",
+             anchorId: Lo.playersOverTime,
+             label: "Players Over Time",
+             labelKey: "studio:chartCcu",
+             icon: "user-friends",
+ ... (167 more added lines; see GitHub link above)
```

#### 85. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L4823-L4882` → after: `L2199-L2200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R2199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L2199-L2200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L2199-L2200) · [Before (L4823-L4882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L4823-L4882)

```diff
-           }), (0, kt.jsx)("span", {
-             children: At(IL(ht))
-           }), (0, kt.jsx)(Kt.e, {
-             name: bt ? "caret-up" : "caret-down"
-           })]
-         }), bt && (0, kt.jsx)("div", {
-           className: "CreativeCategoryDropdownMenu",
-           children: pt.map((tt => (0, kt.jsxs)("div", {
-             className: Ch()("CreativeCategoryDropdownOption", {
-               Selected: ht === tt
-             }),
-             onClick: () => {
-               Lt(tt), Ut(!1)
-             },
-             children: [(0, kt.jsx)("div", {
-               className: "CreativeCategoryIcon",
- ... (44 more removed lines; see GitHub link above)
+           })
+         }
```

#### 86. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L4884-L4910` → after: `L2202-L2214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R2202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L2202-L2214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L2202-L2214) · [Before (L4884-L4910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L4884-L4910)

```diff
-       function st(tt) {
-         Ot(tt), pt.current.scrollTop = 0
-       }
-       const dt = [null, ...Bt],
-         {
-           isTouchScreen: Wt
-         } = (0, Zt.l)(["isTouchScreen"]),
-         ut = !Wt,
-         Pt = (0, Rt.useRef)(null),
-         [gt, Ft] = (0, Rt.useState)(0);
-       (0, Rt.useEffect)((() => {
-         const tt = Pt.current;
-         if (!tt) return;
-         const pt = new ResizeObserver((tt => {
-           Ft(tt[0].contentRect.height)
-         }));
- ... (11 more removed lines; see GitHub link above)
+         function vo(rr, Wr) {
+           return Wr(to[rr])
+         }
+         const Mo = [7, 30, 90, 365],
+           Jo = 7,
+           qo = "24h",
+           Ho = {
+             "1h": "studio:ccuPeriod1h",
+             "24h": "studio:ccuPeriod24h",
+             "7d": "studio:ccuPeriod7d",
+             "30d": "studio:ccuPeriod30d"
+           },
+           uo = 7;
```

#### 87. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L4912-L5010` → after: `L2216-L2244`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R2216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L2216-L2244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L2216-L2244) · [Before (L4912-L5010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L4912-L5010)

```diff
-       function Nt() {
-         nt.current = null
-       }
-       const wt = (0, Rt.useRef)({
-         creativeSearchVal: Ut,
-         setCreativeSearchVal: mt
-       });
-       wt.current = {
-         creativeSearchVal: Ut,
-         setCreativeSearchVal: mt
-       };
-       const [xt] = (0, Rt.useState)((() => new qL((tt => {
-         wt.current.setCreativeSearchVal(tt)
-       }), 250, Gh.j))), Ht = tt => {
-         var ht;
-         null === (ht = pt.current) || void 0 === ht || ht.classList.toggle("CreativeItemSlotsStale", tt)
- ... (83 more removed lines; see GitHub link above)
+         function To(rr) {
+           let {
+             title: Wr,
+             id: or,
+             children: mr
+           } = rr;
+           return (0, wr.jsxs)("section", {
+             id: or,
+             className: "StudioMetricsSection",
+             children: [(0, wr.jsx)("h2", {
+               className: "StudioMetricsSectionTitle",
+               children: Wr
+             }), mr]
+           })
+         }
+ 
+ ... (13 more added lines; see GitHub link above)
```

#### 88. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L5012-L5020` → after: `L2246-L2255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R2246) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L2246-L2255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L2246-L2255) · [Before (L5012-L5020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L5012-L5020)

```diff
-           }, null !== tt && void 0 !== tt ? tt : "all")))
-         }), (0, kt.jsxs)("div", {
-           className: "CreativeItemSlotsMain",
-           children: [(0, kt.jsxs)("div", {
-             className: "CreativeItemSlotsSearchRow",
-             children: [Vt, !ut && (0, kt.jsx)(BL, {
-               categories: dt,
-               selectedCategory: Mt,
-               onSelect: st
+           }) : (0, wr.jsxs)("div", {
+             className: Zr()("StudioMetricCardChange", {
+               StudioMetricCardChangeUp: "up" === Wr.value.direction,
+               StudioMetricCardChangeDown: "down" === Wr.value.direction
+             }),
+             children: [(0, wr.jsx)(Kr.e, {
+               name: "up" === Wr.value.direction ? "caret-up" : "caret-down"
+             }), or("studio:metricChangeVsPrevious", {
+               percent: Wr.value.percent,
+               days: Wr.comparisonDays
```

#### 89. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L5131-L5140` → after: `L2258-L2285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R2258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L2258-L2285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L2258-L2285) · [Before (L5131-L5140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L5131-L5140)

```diff
-         }), (0, kt.jsx)(Xh, {
-           className: "IronChestPasskeyEditor",
-           ie: Ut,
-           onPasskeyUpdated: Gt,
-           confirmText: "ironChest:changePasskey",
-           onConfirm: () => {
-             et.gameBridge.send("changeIronChestPasskey", {
-               pos: [...pt],
-               ie: [...Ut]
-             }), bt([...Ut])
+         }
+         const so = {
+           topFifth: "studio:comparisonPlacementTopFifth",
+           aboveMedian: "studio:comparisonPlacementAboveMedian",
+           belowMedian: "studio:comparisonPlacementBelowMedian",
+           bottomFifth: "studio:comparisonPlacementBottomFifth"
+         };
+ 
+         function yo(rr) {
+           let {
+             comparison: Wr
+           } = rr;
+           const {
+             t: or
+           } = (0, Br.v)();
+           if (null === Wr.formattedValue) return (0, wr.jsx)("div", {
+ ... (12 more added lines; see GitHub link above)
```

#### 90. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L5142-L5218` → after: `L2287-L2306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R2287) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L2287-L2306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L2287-L2306) · [Before (L5142-L5218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L5142-L5218)

```diff
-         })]
-       })
-     }
- 
-     function uL(tt, pt) {
-       return "Iron" === tt.type && tt.ironChest.ownerDbId === pt
-     }
- 
-     function PL(tt) {
-       let {
-         variation: pt,
-         canCraft: ht,
-         show: Lt,
-         creativeMounted: Rt,
-         specialItemRef: At,
-         draggedInfo: bt,
- ... (61 more removed lines; see GitHub link above)
+           const xr = Wr.change;
+           if (null === xr || "unchanged" === xr.direction) return (0, wr.jsx)("div", {
+             className: "StudioMetricCardComparison",
+             children: or("studio:metricVsComparison", {
+               label: Wr.label,
+               value: Wr.formattedValue
+             })
+           });
+           const Vr = "up" === xr.direction;
+           return (0, wr.jsxs)("div", {
+             className: Zr()("StudioMetricCardComparison", {
+               StudioMetricCardComparisonAhead: Vr,
+               StudioMetricCardComparisonBehind: !Vr
+             }),
+             children: [(0, wr.jsx)(Kr.e, {
+               name: Vr ? "caret-up" : "caret-down"
+ ... (4 more added lines; see GitHub link above)
```

#### 91. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L5651-L5993` → after: `L2309-L2379`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R2309) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L2309-L2379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L2309-L2379) · [Before (L5651-L5993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L5651-L5993)

```diff
-         } else Tt(null);
-         Lt && setTimeout((() => {
-           Dt(Lt.pageX, Lt.pageY)
-         }), 0)
-       }), [Dt]), lt = (0, Rt.useCallback)(((tt, pt) => {
-         const ht = et.gameBridge.send("moveInventoryItem", {
-           from: Kt.current.idx,
-           to: tt,
-           amount: pt
-         });
-         return ht ? (Kt.current.amount -= pt, Kt.current.amount <= 0 && Yt()) : console.error("moveInventoryItem failed"), ht
-       }), [Yt]), Xt = (0, Rt.useCallback)(((tt, pt) => {
-         const ht = it.current,
-           Lt = null === ht || void 0 === ht ? void 0 : ht.idx;
-         ht && (ht.idx = function(tt, pt, ht) {
-           return tt === pt ? ht : tt === ht ? pt : tt
- ... (327 more removed lines; see GitHub link above)
+         }
+ 
+         function io(rr) {
+           let {
+             icon: Wr,
+             iconImage: or,
+             className: mr,
+             label: xr,
+             value: Vr,
+             hoverInfo: dr,
+             change: Rr,
+             comparison: gr,
+             isPlaceholder: Xr = !1
+           } = rr;
+           return (0, wr.jsxs)("div", {
+             className: Zr()("StudioMetricCard", mr, {
+ ... (55 more added lines; see GitHub link above)
```

#### 92. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L5995-L6011` → after: `L2381`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R2381) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L2381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L2381) · [Before (L5995-L6011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L5995-L6011)

```diff
-             if (!kt && ht) {
-               if (!pt) return Tt.whenShown((() => {
-                 const tt = setTimeout((() => {
-                   mt(!0)
-                 }), 6e3);
-                 return () => {
-                   clearTimeout(tt)
-                 }
-               }));
-               mt(!0)
-             }
-           }), [kt, ht, pt, Tt]), (0, Rt.useEffect)((() => {
-             const pt = tt.current;
-             if (!kt || null === pt) return;
-             const ht = mR.j.openCharacter(pt, "player");
-             bt.current = ht, ht.setStill(!0), it.current.clear(), qt(), ht.setArmour(MR(et.gameBridge.latest("inventory").player));
- ... (1 more removed lines; see GitHub link above)
+             if (cr) return;
```

#### 93. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L6013-L6023` → after: `L2383-L2394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R2383) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L2383-L2394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L2383-L2394) · [Before (L6013-L6023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L6013-L6023)

```diff
-             const At = ht.ready.then((() => {
-               if (!Rt) return Promise.all(eR.y.map((tt => ht.untilDrawn(tt))))
-             }));
-             let Ut;
-             const mt = new Promise((tt => {
-               Ut = setTimeout(tt, 1e4)
-             }));
-             return Promise.race([At, mt]).catch((tt => {
-               console.warn("[inventory-character] the character couldn't draw", tt)
-             })).finally((() => {
-               Lt(), Rt || Gt(!0)
+             return er({
+               status: "loading"
+             }), vr.c.getGameStats(hr, ar.gameAnalyticsId, fr).then((Wr => {
+               rr || er({
+                 status: "loaded",
+                 stats: Wr
+               })
+             })).catch((Wr => {
+               console.error("Failed to load studio game stats", Wr), rr || er({
+                 status: "error",
+                 message: Wr.errorMessageForUser ? Or(Wr.errorMessageForUser, Wr.errorMessageTranslationParams) : Or("studio:failedToLoadStats")
+               })
```

#### 94. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L6025-L6038` → after: `L2396`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R2396) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L2396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L2396) · [Before (L6025-L6038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L6025-L6038)

```diff
-               Rt = !0, clearTimeout(Ut), Lt(), bt.current = null, ht.close()
-             }
-           }), [kt, tt, qt]), (0, Rt.useEffect)((() => {
-             Kt.current = ft;
-             const tt = bt.current;
-             if (null === tt) return;
-             if (qt(), !pt) return void tt.setParked(Ut);
-             let ht = requestAnimationFrame((() => {
-               ht = requestAnimationFrame((() => {
-                 tt.setParked(!1)
-               }))
-             }));
-             return () => {
-               cancelAnimationFrame(ht)
+               rr = !0
```

#### 95. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L6040-L6060` → after: `L2398-L2413`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R2398) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L2398-L2413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L2398-L2413) · [Before (L6040-L6060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L6040-L6060)

```diff
-           }), [pt, Ut, ft, qt]);
-           const ot = null !== (At = IR.fps) && void 0 !== At ? At : 15,
-             It = "still" === ot ? null : ot,
-             Qt = null !== It && (Lt || function(tt) {
-               return eR.y.some((pt => {
-                 var ht, Lt;
-                 const Rt = tt[pt],
-                   At = void 0 === Rt || null === (ht = (0, rR.j)(pt, Rt)) || void 0 === ht ? void 0 : ht.attachments;
-                 return null !== (Lt = null === At || void 0 === At ? void 0 : At.some((tt => {
-                   var pt;
-                   return void 0 !== tt.animation || void 0 !== (0, fR.c)(null !== (pt = tt.texture) && void 0 !== pt ? pt : tt.modelGlb)
-                 }))) && void 0 !== Lt && Lt
-               }))
-             }(ft));
-           return (0, Rt.useEffect)((() => {
-             const tt = bt.current;
- ... (5 more removed lines; see GitHub link above)
+           }), [cr, ar.gameAnalyticsId, fr, Yr, hr, Or]), (0, mr.useEffect)((() => {
+             if (cr) return;
+             let rr = !1;
+             return Jr({
+               status: "loading"
+             }), vr.c.getGameCcu(hr, ar.gameAnalyticsId, ur, fr).then((Wr => {
+               rr || Jr({
+                 status: "loaded",
+                 ccuStats: Wr
+               })
+             })).catch((Wr => {
+               console.error("Failed to load studio game ccu", Wr), rr || Jr({
+                 status: "error"
+               })
+             })), () => {
+               rr = !0
```

#### 96. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L6062-L6066` → after: `L2415-L2416`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R2415) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L2415-L2416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L2415-L2416) · [Before (L6062-L6066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L6062-L6066)

```diff
-           }), [kt, pt, Qt, It]), (0, Rt.useEffect)((() => {
-             const pt = tt.current;
-             if (!kt || null === pt) return;
-             const ht = new ResizeObserver((tt => {
-               let [pt] = tt;
+           }), [cr, ar.gameAnalyticsId, ur, fr, Yr, hr]);
+           const yr = function(rr, Wr, or) {
```

#### 97. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L6068-L6070` → after: `L2418-L2491`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R2418) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L2418-L2491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L2418-L2491) · [Before (L6068-L6070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L6068-L6070)

```diff
-                 width: ht,
-                 height: Lt
-               } = pt.contentRect;
+                 userContext: xr,
+                 isUserContextUpdating: Vr
+               } = (0, Nr.d)(), [Zr, dr] = (0, mr.useState)("loading"), [Rr, gr] = (0, mr.useState)(null), Xr = ho(rr);
+               return (0, mr.useEffect)((() => {
+                 if (Vr) return;
+                 let rr = !1;
+                 return dr("loading"), gr(null), (null === Xr ? vr.c.getCustomGameBaselineCcu(xr, Wr, or).then(Eo) : vr.c.getGameCcu(xr, Xr, Wr, or).then(Bo)).then((Wr => {
+                   rr || (gr(Wr), dr("loaded"))
+                 })).catch((Wr => {
+                   console.error("Failed to load studio comparison ccu", Wr), rr || dr("error")
+                 })), () => {
+                   rr = !0
+                 }
+               }), [Vr, Xr, Wr, or, xr]), {
+                 ccuStatus: Zr,
+                 ccuPoints: Rr
+ ... (58 more added lines; see GitHub link above)
```

#### 98. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L6072-L6389` → after: `L2493-L2511`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R2493) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L2493-L2511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L2493-L2511) · [Before (L6072-L6389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L6072-L6389)

```diff
-               ht > 0 && Lt > 0 && (null === (Rt = bt.current) || void 0 === Rt || Rt.resize(ht, Lt))
-             }));
-             return ht.observe(pt), () => {
-               ht.disconnect()
-             }
-           }), [kt, tt]), bt
-         }(ht, bt, At, Ut);
-       (0, Ct.b)("inventory", (tt => {
-         var pt;
-         let {
-           player: ht
-         } = tt;
-         const Lt = MR(ht);
-         null === (pt = mt.current) || void 0 === pt || pt.setArmour(Lt), Gt(qR(Lt))
-       }));
-       const Tt = Math.round(Lt * OR.e);
- ... (302 more removed lines; see GitHub link above)
+               if ("all" === rr) return null;
+               let mr = null;
+               for (let xr = Wr.length - 1; xr >= 0 && null !== Wr[xr].value; xr--) mr = Wr[xr].dateMs;
+               return mr === (null === (or = Wr[0]) || void 0 === or ? void 0 : or.dateMs) ? null : mr
+             }(fr, WW),
+             AW = "all" === fr ? ar.ranks : null !== (Ur = ar.ranksByPlatform[fr]) && void 0 !== Ur ? Ur : null,
+             fW = "customGamePercentiles" === Cr.type ? Or("studio:comparisonCustomGamePercentiles") : Cr.name,
+             wW = null === jr ? void 0 : fW;
+           let kW = wW;
+           void 0 !== wW && "percentiles" === (null === jr || void 0 === jr ? void 0 : jr.kind) && (kW = Or("studio:comparisonCurrentWindow", {
+             label: fW,
+             days: zW
+           }));
+           const hW = (rr, Wr, or) => {
+               if (null !== Wr && null !== Wr.p50) return {
+                 label: fW,
+ ... (3 more added lines; see GitHub link above)
```

#### 99. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L6663-L6802` → after: `L2514-L2551`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R2514) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L2514-L2551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L2514-L2551) · [Before (L6663-L6802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L6663-L6802)

```diff
-             disableExitButton: !0,
-             unlockPointerKey: "exclusionAfterReport"
-           })
-         }(tt)
-       } : null
-     }
-     ht(5052);
-     const NR = (0, Rt.memo)((function(tt) {
-       let {
-         show: pt,
-         onOpen: ht,
-         onClose: Lt
-       } = tt;
-       const [At, Ut] = (0, Rt.useState)(""), [Gt, mt] = (0, Rt.useState)(""), [Tt, Ot] = (0, Rt.useState)(null), [rt, ft] = (0, Rt.useState)(null), Kt = (0, Ct.i)("hiddenPlayerNames"), it = {
-         kind: "worldCodeLine",
-         onSubmit: (tt, pt) => {
- ... (124 more removed lines; see GitHub link above)
+             cW = (rr, Wr) => {
+               var or, mr;
+               return hW(null !== (or = null === RW || void 0 === RW ? void 0 : RW[rr]) && void 0 !== or ? or : null, null !== (mr = null === jr || void 0 === jr ? void 0 : jr.ranking[rr]) && void 0 !== mr ? mr : null, Wr)
+             };
+           return (0, wr.jsx)("div", {
+             className: "StudioMetricsTab AnimFadeIn",
+             children: (0, wr.jsxs)("div", {
+               className: "StudioMetricsTabBody",
+               children: [(0, wr.jsxs)(To, {
+                 title: kr(Or("studio:sectionCurrentPlayers")),
+                 id: Lo.currentPlayers,
+                 children: [null !== CW && (0, wr.jsx)("div", {
+                   className: "StudioMetricsBanner",
+                   children: (0, wr.jsx)("div", {
+                     children: Io(CW, Or)
+                   })
+ ... (22 more added lines; see GitHub link above)
```

#### 100. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L6804-L6916` → after: `L2553-L2571`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R2553) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L2553-L2571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L2553-L2571) · [Before (L6804-L6916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L6804-L6916)

```diff
-               })]
-             })
-           })
-         })
-       }));
-     var cR = ht(1516);
-     const zR = {
-         "game:sandbox": {
-           "customLobbyBlock:classicLobbySpawn": {
-             blocks: ["Spawn Block (White)"],
-             tooltip: "customLobbyBlock:classicLobbySpawnDescription"
-           }
-         },
-         "game:bedwars": {
-           "customLobbyBlock:bedwarsBeds": {
-             blocks: ["Red Bed", "Blue Bed", "Lime Bed", "Yellow Bed", "Cyan Bed", "White Bed", "Pink Bed", "Gray Bed"],
- ... (97 more removed lines; see GitHub link above)
+               }), null !== ar.ranks && ar.ranks.length > 0 && (0, wr.jsxs)(To, {
+                 title: kr(Or("studio:sectionRanks")),
+                 id: Lo.ranks,
+                 children: [null === AW && (0, wr.jsx)("div", {
+                   className: "StudioMetricsBanner",
+                   children: (0, wr.jsx)("div", {
+                     children: Or("studio:notRankedOnDevice", {
+                       device: vo(fr, Or),
+                       days: BW
+                     })
+                   })
+                 }), null !== AW && (0, wr.jsxs)(wr.Fragment, {
+                   children: [(0, wr.jsx)("div", {
+                     className: "StudioMetricsBanner",
+                     children: (0, wr.jsx)("div", {
+                       children: Or("studio:rankingMetricsBanner", {
+ ... (3 more added lines; see GitHub link above)
```

#### 101. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L6918-L6938` → after: `L2573-L2592`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R2573) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L2573-L2592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L2573-L2592) · [Before (L6918-L6938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L6918-L6938)

```diff
-                     className: "CustomLobbyBlockCategoryContainer",
-                     children: Object.entries(ht).map((tt => {
-                       let [pt, {
-                         tooltip: ht,
-                         blocks: Lt
-                       }] = tt;
-                       return (0, kt.jsxs)("div", {
-                         className: "CustomLobbyBlockCategory",
-                         children: [(0, kt.jsxs)("h3", {
-                           className: "CustomLobbyBlockCategoryTitle",
-                           children: [Tt(pt), (0, kt.jsx)(ct.c, {
-                             hoverInfo: Tt(ht),
-                             className: "CustomLobbyBlockTooltip"
-                           })]
-                         }), (0, kt.jsx)("div", {
-                           className: "CustonLobbyBlockContainer",
- ... (5 more removed lines; see GitHub link above)
+                     className: "StudioMetricsGrid",
+                     children: AW.map((rr => {
+                       let {
+                         rankCategory: Wr,
+                         rank: or
+                       } = rr;
+                       const mr = function(rr, Wr) {
+                           return "bloxd" === rr ? Wr("studio:rankCategoryAllGames") : "playerSchematic" === rr ? Wr("studio:rankCategoryCustomGames") : (0, gr.Z)(rr)
+                         }(Wr, Or),
+                         xr = null === or ? void 0 : bo.e[or];
+                       return (0, wr.jsx)(io, {
+                         icon: "trophy",
+                         iconImage: xr,
+                         className: void 0 !== xr ? `StudioMetricCardTopRank StudioMetricCardTopRank${or}` : void 0,
+                         label: mr,
+                         value: null !== or ? `#${(0,Rr.D)(or)}` : Or("studio:unranked"),
+ ... (4 more added lines; see GitHub link above)
```

#### 102. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L6942-L6977` → after: `L2596-L2776`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R2596) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L2596-L2776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L2596-L2776) · [Before (L6942-L6977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L6942-L6977)

```diff
-                 }, pt)
-               }))
-             })
-           })
-         })
-       })),
-       ER = (0, Rt.memo)((function(tt) {
-         var pt;
-         let {
-           blockName: ht,
-           selectBlock: Lt
-         } = tt;
-         const Rt = (0, fL.c)(ht),
-           At = null !== (pt = void 0 === Rt ? void 0 : (0, rL.displayNameOf)(Rt)) && void 0 !== pt ? pt : ht,
-           bt = void 0 === Rt ? void 0 : (0, rL.descriptionOf)(Rt);
-         return (0, kt.jsx)(ct.d, {
- ... (20 more removed lines; see GitHub link above)
+                 })]
+               }), (0, wr.jsx)(To, {
+                 title: kr(Or("studio:sectionRankingMetrics", {
+                   days: BW
+                 })),
+                 id: Lo.rankingMetrics,
+                 children: (0, wr.jsxs)("div", {
+                   className: "StudioMetricsGrid",
+                   children: [(0, wr.jsx)(io, {
+                     icon: "joystick",
+                     label: Or("studio:metricAvgDailyPlays"),
+                     value: RW && null !== RW.avgDailyPlays ? (0, Rr.D)(Math.round(RW.avgDailyPlays)) : "-",
+                     hoverInfo: Or("studio:metricAvgDailyPlaysInfo", {
+                       range: NW
+                     }),
+                     change: QW("avgDailyPlays"),
+ ... (165 more added lines; see GitHub link above)
```

#### 103. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L6995-L7016` → after: `L2780-L2782`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R2780) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L2780-L2782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L2780-L2782) · [Before (L6995-L7016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L6995-L7016)

```diff
-       }(tt)), [tt])
-     }
-     const pA = (0, Rt.memo)((function(tt) {
-         var pt, ht, Lt, At, Ut, Gt, et, mt, Tt, Ot, rt, ft, it, qt, ot, It, Qt, Yt, Bt, Mt, Ct, jt, lt;
-         let {
-           togglePointerLock: Xt,
-           show: st,
-           onOpen: dt,
-           onClose: Wt
-         } = tt;
-         const {
-           t: ut
-         } = (0, Et.A)(), Pt = tA(), gt = (0, Rt.useRef)(null), Ft = (0, Rt.useRef)(JR.e.MobHungerLevel.Hungry), nt = (0, Rt.useRef)(null), vt = (0, SR.e)(), Zt = (0, Rt.useRef)(null), yt = (0, Rt.useRef)(null), Nt = gt.current;
-         (0, Rt.useEffect)((() => {
-           if (!st) return;
-           const tt = mR.j.openPet(Zt.current);
- ... (6 more removed lines; see GitHub link above)
+ 
+         function jo(rr, Wr) {
+           const or = new Map(Wr.map((rr => {
```

#### 104. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L7018-L7019` → after: `L2784-L2785`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R2784) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L2784-L2785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L2784-L2785) · [Before (L7018-L7019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L7018-L7019)

```diff
-               mobType: ht,
-               mobSettings: Lt
+               rankCategory: Wr,
+               rank: or
```

#### 105. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L7022-L7025` → after: `L2792-L2793`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R2792) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L2792-L2793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L2792-L2793) · [Before (L7022-L7025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L7022-L7025)

```diff
-               mobType: ht,
-               variation: null !== (pt = Lt.variation) && void 0 !== pt ? pt : "default",
-               metaInfo: Lt.metaInfo,
-               tamed: !(0, lL.I)(Lt.ownerDbId)
+               rankCategory: rr,
+               rank: null !== (Wr = or.get(rr)) && void 0 !== Wr ? Wr : null
```

#### 106. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L7027-L7029` → after: `L2795-L2801`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R2795) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L2795-L2801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L2795-L2801) · [Before (L7027-L7029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L7027-L7029)

```diff
-           }(Nt))
-         }), [st, Nt]), (0, Rt.useEffect)((() => {
-           const tt = () => {
+           }))
+         }
+ 
+         function rm(rr, Wr) {
+           var or;
+           const mr = {};
+           for (const Vr of Go.e) {
```

#### 107. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L7031-L7043` → after: `L2803-L2822`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R2803) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L2803-L2822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L2803-L2822) · [Before (L7031-L7043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L7031-L7043)

```diff
-             const pt = JR.e.getMobHungerLevel(null === (tt = gt.current) || void 0 === tt ? void 0 : tt.mobSettings.petInfo.lastFedAt);
-             if (pt !== Ft.current && (Ft.current = pt, vt()), nt.current) {
-               var ht;
-               const tt = Date.now(),
-                 pt = JR.e.getNextStateAt(null === (ht = gt.current) || void 0 === ht ? void 0 : ht.mobSettings.petInfo.lastFedAt);
-               let Lt = Math.floor((pt - tt) / 1e3),
-                 Rt = "";
-               if (Lt > 3600) {
-                 Rt += Math.floor(Lt / 60 / 60).toString().padStart(2, "0"), Rt += ":", Lt %= 3600
-               }
-               const At = Lt % 60;
-               Rt += Math.floor(Lt / 60).toString().padStart(2, "0"), Rt += ":", Rt += At.toString().padStart(2, "0"), nt.current.textContent = Rt
-             }
+             const or = null === (xr = Wr.rankCategoriesByPlatform) || void 0 === xr ? void 0 : xr[Vr];
+             void 0 !== or && (mr[Vr] = jo(rr, or))
+           }
+           return {
+             ranks: jo(rr, null !== (or = Wr.rankCategories) && void 0 !== or ? or : []),
+             ranksByPlatform: mr
+           }
+         }
+         const Wm = "_bloxd",
+           om = {
+             eventsPerPlayerPerMinute: 20,
+             positionsPerPlayerPerMinute: 120,
+             maxEventTypeLength: 64,
+             maxEventValueLength: 128,
+             maxGameCategoryIdLength: 128,
+             maxGameCategories: 20,
+ ... (4 more added lines; see GitHub link above)
```

#### 108. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L7045-L7048` → after: `L2824-L2836`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R2824) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L2824-L2836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L2824-L2836) · [Before (L7045-L7048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L7045-L7048)

```diff
-           tt();
-           const pt = setInterval(tt, 250);
-           return () => {
-             clearInterval(pt)
+ 
+         function mm(rr) {
+           const Wr = 6e4 * rr.bucketMinutes,
+             or = {};
+           for (const [mr, xr] of Object.entries(rr.eventCounts)) {
+             or[mr] = {};
+             for (const [Vr, Zr] of Object.entries(xr)) {
+               or[mr][Vr] = {};
+               for (const [xr, dr] of Object.entries(Zr)) or[mr][Vr][xr] = dr.map(((or, mr) => ({
+                 minuteMs: rr.eventCountEndBucketMs - (dr.length - 1 - mr) * Wr,
+                 eventCount: or
+               })))
+             }
```

#### 109. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L7050` → after: `L2838-L2852`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R2838) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L2838-L2852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L2838-L2852) · [Before (L7050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L7050)

```diff
-         }), [Nt, vt]), (0, Dt.e)("showPetUi", (tt => {
+           return or
+         }
+ 
+         function xm(rr) {
+           const Wr = 6e4 * rr.bucketMinutes,
+             or = Math.round(Gr[rr.period] / rr.bucketMinutes);
+           return Array.from({
+             length: or
+           }, ((mr, xr) => ({
+             minuteMs: rr.eventCountEndBucketMs - (or - 1 - xr) * Wr,
+             eventCount: 0
+           })))
+         }
+ 
+         function Vm(rr, Wr) {
```

#### 110. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L7052-L7420` → after: `L2854-L2904`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R2854) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L2854-L2904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L2854-L2904) · [Before (L7052-L7420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L7052-L7420)

```diff
-             mobType: pt,
-             mobSettings: ht
-           } = tt;
-           gt.current = {
-             mobType: pt,
-             mobSettings: ht
-           }, st || dt()
-         }));
-         const wt = null === (pt = gt.current) || void 0 === pt ? void 0 : pt.mobSettings.health,
-           xt = null === (ht = gt.current) || void 0 === ht ? void 0 : ht.mobSettings.maxHealth,
-           Ht = JR.e.getFriendshipLevelInfo(null !== (Lt = null === (At = gt.current) || void 0 === At ? void 0 : At.mobSettings.petInfo.friendshipPoints) && void 0 !== Lt ? Lt : 0);
-         return (0, kt.jsx)(bt.b, {
-           className: "PetUIOuter",
-           close: Wt,
-           escDoesExit: !0,
-           show: st,
- ... (353 more removed lines; see GitHub link above)
+             excludedEventType: or,
+             categoryLabelOf: mr
+           } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
+           const xr = (rr, Wr) => [...rr].sort().map((rr => {
+               var or;
+               return {
+                 value: rr,
+                 label: null !== (or = null === Wr || void 0 === Wr ? void 0 : Wr(rr)) && void 0 !== or ? or : rr
+               }
+             })),
+             Vr = Object.keys(rr),
+             Zr = [...new Set(Object.values(rr).flatMap((rr => Object.keys(rr))))].filter((rr => rr !== or)),
+             dr = Object.fromEntries(Object.entries(rr).map((rr => {
+               let [or, mr] = rr;
+               return [or, Object.fromEntries(Object.entries(mr).map((rr => {
+                 let [or, mr] = rr;
+ ... (35 more added lines; see GitHub link above)
```

#### 111. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L7422-L7425` → after: `L2906-L2908`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R2906) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L2906-L2908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L2906-L2908) · [Before (L7422-L7425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L7422-L7425)

```diff
-             }), Lt && (0, kt.jsx)("div", {
-               className: "PetUIFoodItemDescription",
-               children: (0, kt.jsx)(Bt.c, {
-                 text: Lt
+             })).catch((rr => {
+               console.error(xr, rr), Wr || Zr({
+                 status: "error"
```

#### 112. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L7427-L7536` → after: `L2910-L2913`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R2910) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L2910-L2913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L2910-L2913) · [Before (L7427-L7536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L7427-L7536)

```diff
-             })]
-           }),
-           children: (0, kt.jsx)("div", {
-             className: At,
-             children: (0, kt.jsx)(eh.e, {
-               itemName: pt,
-               amount: 1,
-               tintColor: Rt
-             })
-           })
-         })
-       }));
-     var RA = ht(40953),
-       AA = ht(3132),
-       bA = ht(1348),
-       UA = ht(3939),
- ... (94 more removed lines; see GitHub link above)
+             })), () => {
+               Wr = !0
+             }
+           }), [or, ...Wr]), Vr
```

#### 113. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L7538-L7632` → after: `L2915-L2952`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R2915) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L2915-L2952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L2915-L2952) · [Before (L7538-L7632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L7538-L7632)

```diff
-         const Rt = [];
-         tt.includes(pt) && Rt.push({
-           kind: "file",
-           path: pt,
-           name: iA(pt),
-           depth: 0
-         });
-         const At = (tt, pt) => {
-           const Lt = [...tt.folders.entries()].sort(((tt, pt) => {
-             let [ht] = tt, [Lt] = pt;
-             return ht.localeCompare(Lt)
-           }));
-           for (const [bt, Ut] of Lt) {
-             const tt = ht.has(bt);
-             Rt.push({
-               kind: "folder",
- ... (79 more removed lines; see GitHub link above)
+ 
+         function dm() {
+           for (var rr = arguments.length, Wr = new Array(rr), or = 0; or < rr; or++) Wr[or] = arguments[or];
+           return Wr.some((rr => "error" === rr.status)) ? "error" : Wr.some((rr => "loading" === rr.status)) ? "loading" : "ready"
+         }
+         const Rm = .8;
+ 
+         function gm(rr, Wr) {
+           return rr > Wr ? "reached" : rr >= Wr * Rm ? "near" : null
+         }
+ 
+         function Xm(rr, Wr) {
+           return "reached" === rr || "reached" === Wr ? "reached" : null !== rr && void 0 !== rr ? rr : Wr
+         }
+ 
+         function nm(rr) {
+ ... (22 more added lines; see GitHub link above)
```

#### 114. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L7634-L7646` → after: `L2954-L2958`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R2954) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L2954-L2958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L2954-L2958) · [Before (L7634-L7646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L7634-L7646)

```diff
-               return null
-             }
-           }).getResult().then((ht => {
-             "notificationTornDown" !== ht && null !== ht && "submit" === ht.type && it(tt, pt(ht.value))
-           }))
-         },
-         ut = tt => {
-           PR.NotificationProvider.showPromptPopup({
-             title: "codeEditor:deleteFile",
-             subtitle: "codeEditor:deleteFileConfirm",
-             textOpts: {
-               subtitle: {
-                 path: tt
+               or = Xm(or, gm(Wr.size, om.maxGameCategories));
+               for (const xr of Wr.values()) or = Xm(or, gm(xr, om.maxEventTypesPerCategory));
+               return {
+                 events: or,
+                 positions: gm(rr.distinctPositions, om.maxGameDistinctPositions)
```

#### 115. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L7648-L7739` → after: `L2960-L2979`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R2960) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L2960-L2979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L2960-L2979) · [Before (L7648-L7739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L7648-L7739)

```diff
-             },
-             confirmText: "general:delete",
-             destructive: !0,
-             cancelText: "general:cancel",
-             middleScreenPopupContainerClassName: qA.c
-           }).getResult().then((pt => {
-             !0 === pt && qt(tt)
-           }))
-         };
-       return (0, kt.jsxs)("div", {
-         className: "CodeEditorFileTree",
-         children: [(0, kt.jsxs)("div", {
-           className: "FileTreeHeader",
-           children: [(0, kt.jsx)("span", {
-             children: "Files"
-           }), At && !lt && (0, kt.jsx)(Ot.q, {
- ... (76 more removed lines; see GitHub link above)
+             }(Rr.data),
+             Xr = [{
+               key: "events",
+               level: gr.events
+             }, {
+               key: "positions",
+               level: gr.positions
+             }].filter((rr => {
+               let {
+                 level: Wr
+               } = rr;
+               return null !== Wr
+             }));
+           return (0, wr.jsx)(wr.Fragment, {
+             children: Xr.map((rr => {
+               let {
+ ... (4 more added lines; see GitHub link above)
```

#### 116. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L7741-L7753` → after: `L2981-L2984`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R2981) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L2981-L2984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L2981-L2984) · [Before (L7741-L7753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L7741-L7753)

```diff
-                 children: [(0, kt.jsx)("div", {
-                   className: "FileTreePluginName",
-                   children: (0, GA.s)(tt)
-                 }), Lt.map((pt => (0, kt.jsx)(DA, {
-                   path: pt,
-                   nested: !0,
-                   isActive: Gt === tt && et === pt,
-                   canRename: !1,
-                   onSelect: () => {
-                     Tt(tt, pt)
-                   },
-                   canDelete: !1
-                 }, pt)))]
+                 className: Zr()("StudioMetricsBanner", xr ? "StudioMetricsBannerError" : "StudioMetricsBannerWarning"),
+                 children: [(0, wr.jsx)(Kr.e, {
+                   name: "triangle-exclamation"
+                 }), or(`studioAnalyticsLimits:${Wr}${xr?"Reached":"Near"}`)]
```

#### 117. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L7755-L7762` → after: `L2986`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R2986) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L2986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L2986) · [Before (L7755-L7762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L7755-L7762)

```diff
-             }))]
-           })]
-         }), (0, kt.jsx)("div", {
-           className: "FileTreeFooter",
-           children: (0, kt.jsx)(Ot.e, {
-             className: "FileTreeFooterButton",
-             onClick: ot,
-             children: Yt(bt ? "codeEditor:directorySyncUnlink" : "codeEditor:directorySyncLink")
+             }))
```

#### 118. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L7821-L7894` → after: `L2989-L2995`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R2989) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L2989-L2995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L2989-L2995) · [Before (L7821-L7894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L7821-L7894)

```diff
-       });
-       const Tt = IA(Lt);
-       return (0, kt.jsxs)("div", {
-         className: Ch()("FileTreeItem FileTreeFolder", Tt.className),
-         style: Tt.style,
-         children: [(0, kt.jsx)(QA, {
-           depth: Lt
-         }), (0, kt.jsxs)("button", {
-           type: "button",
-           className: "FileTreeItemName",
-           "aria-expanded": !Rt,
-           onClick: At,
-           children: [(0, kt.jsx)(Kt.e, {
-             className: "FileTreeFolderCaret",
-             name: Rt ? "caret-right" : "caret-down"
-           }), (0, kt.jsx)(Kt.e, {
- ... (58 more removed lines; see GitHub link above)
+         const Sm = "All Game Categories",
+           Em = 120,
+           Bm = 200,
+           Nm = 500;
+ 
+         function Um(rr) {
+           return JSON.stringify([rr.game_category_id, rr.event_type, rr.event_value])
```

#### 119. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L7952-L8090` → after: `L2998-L3015`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R2998) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L2998-L3015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L2998-L3015) · [Before (L7952-L8090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L7952-L8090)

```diff
-     function XA(tt, pt) {
-       var ht;
-       const Lt = {
-           ...tt
-         },
-         Rt = (0, GA.b)(pt),
-         At = (0, GA.b)(Lt);
-       if (eR.f in Lt && eR.i in Lt) {
-         const tt = null !== Rt && void 0 !== Rt ? Rt : eR.i,
-           ht = tt === eR.f ? eR.i : eR.f;
-         var bt;
-         if (!(tt in Lt)) Lt[tt] = null !== (bt = pt[tt]) && void 0 !== bt ? bt : "";
-         return delete Lt[ht], Lt
-       }
-       var Ut;
-       return Rt && !(Rt in Lt) ? (At || (Lt[Rt] = null !== (Ut = pt[Rt]) && void 0 !== Ut ? Ut : ""), Lt) : (At || Rt || (Lt[eR.f] = null !== (ht = Lt[eR.f]) && void 0 !== ht ? ht : "", delete Lt[eR.i]), Lt)
- ... (123 more removed lines; see GitHub link above)
+         function zm(rr, Wr) {
+           const or = new Map,
+             mr = new Map;
+           rr.forEach((rr => {
+             or.set(rr, 0), mr.set(rr, [])
+           })), Wr.forEach((rr => {
+             var Wr, xr;
+             or.set(rr.toKey, (null !== (Wr = or.get(rr.toKey)) && void 0 !== Wr ? Wr : 0) + 1), null === (xr = mr.get(rr.fromKey)) || void 0 === xr || xr.push(rr.toKey)
+           }));
+           const xr = rr.filter((rr => 0 === or.get(rr))),
+             Vr = [];
+           for (let dr = 0; dr < xr.length; dr++) {
+             var Zr;
+             const rr = xr[dr];
+             Vr.push(rr), null === (Zr = mr.get(rr)) || void 0 === Zr || Zr.forEach((rr => {
+               const Wr = or.get(rr) - 1;
+ ... (2 more added lines; see GitHub link above)
```

#### 120. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L8092-L8122` → after: `L3017-L3025`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R3017) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L3017-L3025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L3017-L3025) · [Before (L8092-L8122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L8092-L8122)

```diff
-         })), this.scaffoldingLocalTypes
-       }
-       async startWhenReady() {
-         this.linked && this.handle && !this.running && !this.reconcileInFlight && this.bridge.getCollabSnapshot() && (this.reconcileSettled ? this.beginWatch() : await this.runInitialReconcileAndSync())
-       }
-       stopContinuousSync() {
-         this.flushDocTextToDisk(), this.running = !1, this.stopWatch && (this.stopWatch(), this.stopWatch = null), this.lobbyPollTimer && (clearInterval(this.lobbyPollTimer), this.lobbyPollTimer = null)
-       }
-       async onLobbyFilesChanged(tt) {
-         this.handle && await this.scaffoldLocalTypes(this.handle, tt), this.running && this.handle && !this.applying && await this.applyRemoteTreeToDisk(tt)
-       }
-       async onDocTextChanged(tt, pt) {
-         if (!this.handle) return;
-         const ht = [this.scaffoldLocalTypes(this.handle, {
-           ...this.bridge.getLobbyFiles(),
-           [tt]: pt
- ... (15 more removed lines; see GitHub link above)
+           return Vr.length === or.size ? Vr : null
+         }
+ 
+         function Dm(rr) {
+           let Wr = 3735928559,
+             or = 1103547991;
+           for (let mr = 0; mr < rr.length; mr++) {
+             const xr = rr.charCodeAt(mr);
+             Wr = Math.imul(Wr ^ xr, 2654435761), or = Math.imul(or ^ xr, 1597334677)
```

#### 121. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L8124-L8127` → after: `L3027`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R3027) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L3027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L3027) · [Before (L8124-L8127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L8124-L8127)

```diff
-         } catch (pt) {
-           console.error("[WorldCodeDirectorySync] Failed to write remote doc to disk", pt), this.bridge.setMessage(this.bridge.t("codeEditor:directorySyncError"), "warning")
-         } finally {
-           this.flushingDocText = !1, this.applying = !1, this.settleAfterApplying()
+           return Wr = Math.imul(Wr ^ Wr >>> 16, 2246822507) ^ Math.imul(or ^ or >>> 13, 3266489909), or = Math.imul(or ^ or >>> 16, 2246822507) ^ Math.imul(Wr ^ Wr >>> 13, 3266489909), (4294967296 * (2097151 & or) + (Wr >>> 0)).toString(36)
```

#### 122. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L8129-L8141` → after: `L3029-L3048`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R3029) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L3029-L3048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L3029-L3048) · [Before (L8129-L8141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L8129-L8141)

```diff
-       }
-       settleAfterApplying() {
-         this.flushDocTextToDisk(), this.recheckDiskFiles()
-       }
-       async recheckDiskFiles() {
-         if (this.running && this.handle && !this.applying && !this.recheckingDisk) {
-           this.recheckingDisk = !0;
-           try {
-             await this.onDiskFilesChanged(await (0, CA.s)(this.handle))
-           } catch (tt) {
-             console.error("[WorldCodeDirectorySync] Failed to re-check disk after sync", tt)
-           } finally {
-             this.recheckingDisk = !1
+         var pm = or(1604),
+           Km = or(6137),
+           Lm = or(1718),
+           lm = or(5465),
+           Qm = or(8640),
+           Fm = or(8644);
+ 
+         function am(rr) {
+           return Um(rr)
+         }
+ 
+         function Cm(rr, Wr) {
+           return am(rr) === am(Wr)
+         }
+ 
+         function Am(rr) {
+ ... (4 more added lines; see GitHub link above)
```

#### 123. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L8144-L8161` → after: `L3051-L3075`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R3051) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L3051-L3075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L3051-L3075) · [Before (L8144-L8161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L8144-L8161)

```diff
-       }
-       async runInitialReconcileAndSync() {
-         if (this.handle && !this.reconcileInFlight) {
-           this.reconcileInFlight = !0;
-           try {
-             if (!await (0, CA.e)(this.handle, "readwrite")) return this.bridge.setMessage(this.bridge.t("codeEditor:directorySyncPermissionDenied"), "warning"), void(this.reconcileSettled = !0);
-             await this.bridge.pullLobbyFiles();
-             const pt = this.bridge.getLobbyFiles(),
-               ht = await (0, CA.s)(this.handle);
-             for (const tt of Object.keys(pt).filter(fA.c)) {
-               if (ht[tt] === CA.h) return void this.bridge.setMessage(`Move ${tt} outside the linked folder before syncing its placeholder.`, "warning");
-               ht[tt] = fA.p
-             }
-             if (jA(ht, pt)) {
-               for (const tt of Object.keys(pt).filter(fA.c)) await (0, CA.I)(this.handle, tt, fA.p);
-               return this.lastSynced = {
- ... (2 more removed lines; see GitHub link above)
+ 
+         function fm(rr) {
+           return "" === rr.event_value ? rr.event_type : `${rr.event_type}: ${rr.event_value}`
+         }
+ 
+         function wm(rr) {
+           var Wr;
+           return null !== (Wr = rr.alias) && void 0 !== Wr ? Wr : fm(rr)
+         }
+ 
+         function Om(rr, Wr) {
+           return null === zm(rr, Wr)
+         }
+         const km = {
+             name: {
+               fontSize: 12,
+ ... (9 more added lines; see GitHub link above)
```

#### 124. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L8163-L8178` → after: `L3077-L3121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R3077) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L3077-L3121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L3077-L3121) · [Before (L8163-L8178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L8163-L8178)

```diff
-             const Lt = await this.promptReconcile(function(tt) {
-               return null !== (0, GA.b)(tt)
-             }(ht));
-             if ("unlink" === Lt) return void await this.unlinkFolder();
-             if ("dismissed" === Lt) return void(this.reconcileSettled = !0);
-             this.applying = !0;
-             try {
-               if ("local" === Lt) {
-                 if (!this.bridge.canEditCode()) return this.bridge.setMessage(this.bridge.t("codeEditor:directorySyncNeedEdit"), "warning"), void(this.reconcileSettled = !0);
-                 await this.applyLocalTreeToLobby(ht);
-                 for (const tt of Object.keys(pt).filter(fA.c)) await (0, CA.I)(this.handle, tt, fA.p);
-                 this.lastSynced = {
-                   ...await (0, CA.s)(this.handle)
-                 }
-               } else await (0, CA.K)(this.handle, pt), this.lastSynced = {
-                 ...pt
+           },
+           hm = 3,
+           cm = 10,
+           bm = 8,
+           Gm = 64,
+           tm = 200,
+           em = 11,
+           Im = 700,
+           Mm = 6,
+           Jm = 18,
+           qm = 3,
+           Hm = 2,
+           um = 14,
+           Tm = 3,
+           Ym = 8,
+           sm = 2 * Tm + 2,
+ ... (29 more added lines; see GitHub link above)
```

#### 125. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L8180-L8188` → after: `L3123-L3132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R3123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L3123-L3132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L3123-L3132) · [Before (L8180-L8188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L8180-L8188)

```diff
-             } catch (tt) {
-               return console.error("[WorldCodeDirectorySync] Reconcile failed", tt), this.bridge.setMessage(this.bridge.t("codeEditor:directorySyncError"), "warning"), void(this.reconcileSettled = !0)
-             } finally {
-               this.applying = !1, this.settleAfterApplying()
-             }
-             this.beginWatch()
-           } finally {
-             this.reconcileInFlight = !1
-           }
+               return mr.push(xr), mr
+             }(rr, tm, (rr => or(rr, mr, xr))).map((rr => ({
+               text: rr,
+               kind: Wr
+             })))
+           };
+           return [...mr(wm(rr), "name"), ...void 0 === rr.alias ? [] : mr(fm(rr), "detail"), ..."" === rr.game_category_id ? [] : mr(rr.game_category_id, "detail"), {
+             text: Wr,
+             kind: "value"
+           }]
```

#### 126. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L8190-L8267` → after: `L3134-L3137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R3134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L3134-L3137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L3134-L3137) · [Before (L8190-L8267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L8190-L8267)

```diff
-       }
-       async promptReconcile(tt) {
-         return await new Promise((pt => {
-           const ht = [{
-               choice: "local",
-               Button: Ot.e,
-               labelKey: "directorySyncUseLocal",
-               descriptionKey: "directorySyncUseLocalDescription"
-             }, {
-               choice: "live",
-               Button: Ot.e,
-               labelKey: "directorySyncUseLive",
-               descriptionKey: "directorySyncUseLiveDescription"
-             }, {
-               choice: "unlink",
-               Button: Ot.e,
- ... (62 more removed lines; see GitHub link above)
+ 
+         function ox(rr) {
+           if (0 === rr.length) return 0;
+           return rr.reduce(((rr, Wr) => rr + Wr), 0) + sm * (rr.length - 1)
```

#### 127. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L8269-L8286` → after: `L3139-L3142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R3139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L3139-L3142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L3139-L3142) · [Before (L8269-L8286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L8269-L8286)

```diff
-       }
-       async onDiskFilesChanged(tt) {
-         if (!this.running || !this.handle || this.applying) return;
-         if (!this.bridge.canEditCode()) return;
-         const pt = this.bridge.getLobbyFiles();
-         let ht = XA(tt, this.lastSynced);
-         for (const At in pt)
-           if ((0, fA.c)(At) && ht[At] === CA.h) return void this.bridge.setMessage("Move binary schematic files outside the linked folder. Add them through the Code Editor.", "warning");
-         const Lt = Object.keys(ht).filter((tt => (0, fA.c)(tt) && !(tt in pt)));
-         Lt.length > 0 && this.bridge.setMessage("Add or rename schematics in the Code Editor. Unknown local schematic files are not uploaded.", "warning");
-         for (const At of Object.keys(pt).filter(fA.c))(At in ht || Lt.length > 0 || !(At in this.lastSynced)) && (ht[At] = fA.p);
-         if (!jA(ht, tt)) {
-           this.applying = !0;
-           try {
-             await this.persistEntryRepair(tt, ht), ht = XA(await (0, CA.s)(this.handle), this.lastSynced)
-           } finally {
- ... (2 more removed lines; see GitHub link above)
+ 
+         function mx(rr, Wr, or, mr) {
+           const xr = (rr + or) / 2;
+           return ` C ${xr} ${Wr} ${xr} ${mr} ${or} ${mr}`
```

#### 128. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L8288-L8300` → after: `L3144-L3389`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R3144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L3144-L3389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L3144-L3389) · [Before (L8288-L8300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L8288-L8300)

```diff
-         if (!jA(ht, this.lastSynced)) {
-           this.applying = !0;
-           try {
-             const tt = lA(this.lastSynced, ht);
-             if (await this.pushDiskDeltaToLobby(ht, pt), null !== this.lastLobbySeen)
-               for (const ht of [...tt.creates, ...tt.updates, ...tt.deletes])(0, fA.c)(ht) || (ht in pt ? this.lastLobbySeen[ht] = pt[ht] : delete this.lastLobbySeen[ht]);
-             this.lastSynced = {
-               ...ht
-             }
-           } catch (Rt) {
-             console.error("[WorldCodeDirectorySync] Disk\u2192lobby sync failed", Rt), this.bridge.setMessage(this.bridge.t("codeEditor:directorySyncError"), "warning")
-           } finally {
-             this.applying = !1, this.settleAfterApplying()
+ 
+         function xx(rr) {
+           const {
+             tipX: Wr,
+             tipY: or
+           } = rr, mr = Wr - Ym, xr = rr.strokeWidth / 2 + Tm;
+           return `${Wr},${or} ${mr},${or-xr} ${mr},${or+xr}`
+         }
+ 
+         function Vx(rr) {
+           var Wr, or;
+           const mr = function() {
+               const rr = document.createElement("canvas").getContext("2d"),
+                 Wr = getComputedStyle(document.body).fontFamily;
+               return (or, mr, xr) => null === rr ? or.length * mr * .65 : (rr.font = `${xr} ${mr}px ${Wr}`, rr.measureText(or).width)
+             }(),
+ ... (230 more added lines; see GitHub link above)
```

#### 129. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L8303-L8307` → after: `L3392-L3527`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R3392) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L3392-L3527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L3392-L3527) · [Before (L8303-L8307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L8303-L8307)

```diff
-       }
-       async persistEntryRepair(tt, pt) {
-         if (this.handle) {
-           for (const ht of Object.keys(tt)) ht in pt || await (0, CA.v)(this.handle, ht);
-           for (const [ht, Lt] of Object.entries(pt)) tt[ht] !== Lt && await (0, CA.I)(this.handle, ht, Lt)
+         const Zx = {
+           name: "StudioEventGraphNodeName",
+           detail: "StudioEventGraphNodeDetail",
+           value: "StudioEventGraphNodeValue"
+         };
+ 
+         function dx(rr) {
+           let {
+             layout: Wr,
+             view: or,
+             hover: mr,
+             edgeDraftFromKey: xr,
+             draftPath: Vr,
+             draftTarget: dr,
+             isDraftTargetValid: Rr,
+             onItemPointerEnter: gr,
+ ... (120 more added lines; see GitHub link above)
```

#### 130. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L8309-L8338` → after: `L3529-L3558`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R3529) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L3529-L3558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L3529-L3558) · [Before (L8309-L8338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L8309-L8338)

```diff
-       }
-       async applyRemoteTreeToDisk(tt) {
-         if (!this.handle) return;
-         const pt = this.lastLobbySeen;
-         if (null === pt) return void(this.lastLobbySeen = {
-           ...tt
-         });
-         const ht = Object.keys(tt).filter((ht => pt[ht] !== tt[ht])),
-           Lt = Object.keys(pt).filter((pt => !(pt in tt)));
-         if (0 !== ht.length || 0 !== Lt.length) {
-           this.applying = !0;
-           try {
-             for (const pt of [...Lt, ...ht]) try {
-               if (pt in tt) await (0, CA.I)(this.handle, pt, tt[pt]), this.lastSynced = {
-                 ...this.lastSynced,
-                 [pt]: tt[pt]
- ... (14 more removed lines; see GitHub link above)
+ 
+         function Rx(rr) {
+           let {
+             isFullscreen: Wr,
+             onClick: or
+           } = rr;
+           const {
+             t: mr
+           } = (0, Br.v)();
+           return (0, Lm.k)() ? (0, wr.jsx)(nW, {
+             icon: Wr ? "compress" : "expand",
+             label: mr(Wr ? "Exit Fullscreen" : "Fullscreen"),
+             onClick: or
+           }) : null
+         }
+ 
+ ... (14 more added lines; see GitHub link above)
```

#### 131. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L8340-L8344` → after: `L3560-L3634`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R3560) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L3560-L3634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L3560-L3634) · [Before (L8340-L8344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L8340-L8344)

```diff
-             } catch (Rt) {
-               console.error("[WorldCodeDirectorySync] Lobby\u2192disk sync failed", Rt), this.bridge.setMessage(this.bridge.t("codeEditor:directorySyncError"), "warning")
-             }
-           } finally {
-             this.applying = !1, this.settleAfterApplying()
+             })),
+             xr = rr => JSON.stringify([rr.fromKey, rr.toKey]),
+             Vr = new Map(rr.edges.map((rr => [xr(rr), rr]))),
+             Zr = Wr.edges.map((mr => {
+               var Zr;
+               const dr = null !== (Zr = Vr.get(xr(mr))) && void 0 !== Zr ? Zr : function(rr, Wr, or) {
+                   var mr, xr;
+                   const Vr = Wr.nodesByKey.get(rr.fromKey),
+                     Zr = Wr.nodesByKey.get(rr.toKey),
+                     dr = null !== (mr = or.nodesByKey.get(rr.fromKey)) && void 0 !== mr ? mr : Vr,
+                     Rr = null !== (xr = or.nodesByKey.get(rr.toKey)) && void 0 !== xr ? xr : Zr,
+                     gr = dr.centreX + dr.width / 2,
+                     Xr = dr.centreY + rr.runs[0].y - Vr.centreY,
+                     nr = Rr.centreX - Rr.width / 2,
+                     Sr = Rr.centreY + rr.tipY - Zr.centreY;
+                   return {
+ ... (59 more added lines; see GitHub link above)
```

#### 132. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L8347-L8376` → after: `L3637-L3647`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R3637) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L3637-L3647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L3637-L3647) · [Before (L8347-L8376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L8347-L8376)

```diff
-       }
-       async renameLobbyEntryIfSwitched(tt, pt) {
-         const ht = function(tt, pt) {
-           const ht = (0, GA.b)(tt),
-             Lt = (0, GA.b)(pt);
-           return ht && Lt && ht !== Lt ? {
-             from: ht,
-             to: Lt
-           } : null
-         }(tt, pt);
-         return !!ht && (this.bridge.renameFile(ht.from, ht.to), await this.bridge.waitForLobbyPath(ht.to, !0), !0)
-       }
-       async applyLocalTreeToLobby(tt) {
-         var pt;
-         const ht = this.bridge.getActivePath();
-         await this.renameLobbyEntryIfSwitched(this.bridge.getLobbyFiles(), tt);
- ... (14 more removed lines; see GitHub link above)
+         const nx = 12,
+           Sx = 4,
+           Ex = 500;
+ 
+         function Bx(rr, Wr, or, mr, xr) {
+           const Vr = Math.min(Sx, Math.max(xr, rr.scale * Wr)),
+             Zr = Vr / rr.scale;
+           return {
+             x: or - (or - rr.x) * Zr,
+             y: mr - (mr - rr.y) * Zr,
+             scale: Vr
```

#### 133. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L8379-L8523` → after: `L3650-L3654`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R3650) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L3650-L3654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L3650-L3654) · [Before (L8379-L8523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L8379-L8523)

```diff
-         const bt = this.bridge.getLobbyFiles();
-         for (const et of Object.keys(tt))(0, fA.c)(et) || bt[et] !== tt[et] && await dA(this.bridge, et, tt[et]);
-         const Ut = this.bridge.getLobbyFiles(),
-           Gt = ht in Ut ? ht : null !== (pt = (0, GA.b)(Ut)) && void 0 !== pt ? pt : eR.f;
-         await this.bridge.ensureJoined(Gt)
-       }
-       async pushDiskDeltaToLobby(tt, pt) {
-         const ht = this.bridge.getActivePath(),
-           Lt = await this.renameLobbyEntryIfSwitched(pt, tt) ? this.bridge.getLobbyFiles() : pt,
-           Rt = lA(this.lastSynced, tt),
-           At = sA(Rt.deletes, Lt).filter((tt => tt in Lt));
-         for (const bt of Rt.creates)(0, fA.c)(bt) || (bt in this.bridge.getLobbyFiles() || (this.bridge.createFile(bt, {
-           focus: !1
-         }), await this.bridge.waitForLobbyPath(bt, !0)), await dA(this.bridge, bt, tt[bt]));
-         for (const bt of At)(0, fA.c)(bt) ? await this.bridge.deleteSchematic(bt) : (this.bridge.deleteFile(bt), await this.bridge.waitForLobbyPath(bt, !1));
-         for (const bt of Rt.updates)(0, fA.c)(bt) || await dA(this.bridge, bt, tt[bt]);
- ... (129 more removed lines; see GitHub link above)
+ 
+         function Nx(rr, Wr) {
+           return {
+             x: (rr.x - Wr.x) / Wr.scale,
+             y: (rr.y - Wr.y) / Wr.scale
```

#### 134. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L9076-L9171` → after: `L3658-L3706`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R3658) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L3658-L3706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L3658-L3706) · [Before (L9076-L9171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L9076-L9171)

```diff
-     function Db(tt) {
-       return [tt.left + tt.width / 2, tt.top + tt.height / 2]
-     }
- 
-     function Mb(tt) {
-       const [pt, ht] = Db(tt);
-       return {
-         left: pt - 70,
-         top: ht - 70,
-         width: 140,
-         height: 140
-       }
-     }
- 
-     function Cb(tt, pt) {
-       const {
- ... (80 more removed lines; see GitHub link above)
+         function Ux(rr, Wr) {
+           const [or, xr] = (0, mr.useState)(null), [Vr, Zr] = (0, mr.useState)(null), [dr, Rr] = (0, mr.useState)(1), gr = (0, mr.useRef)(null), Xr = (0, mr.useRef)({
+             layout: null,
+             view: null
+           });
+           (0, mr.useLayoutEffect)((() => {
+             const Wr = Xr.current,
+               or = gr.current;
+             if (gr.current = null, null === Wr.layout || null === Wr.view || null === rr || ! function(rr, Wr) {
+                 return Wr.nodes.some((Wr => rr.nodesByKey.has(Wr.key)))
+               }(Wr.layout, rr)) return xr(null), void Zr(null);
+             const mr = null === or ? void 0 : Wr.layout.nodesByKey.get(or),
+               Vr = null === or ? void 0 : rr.nodesByKey.get(or);
+             let dr = Wr.view;
+             void 0 !== mr && void 0 !== Vr && (dr = {
+               scale: Wr.view.scale,
+ ... (33 more added lines; see GitHub link above)
```

#### 135. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L9173-L9176` → after: `L3708-L3729`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R3708) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L3708-L3729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L3708-L3729) · [Before (L9173-L9176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L9173-L9176)

```diff
-           bt ? Tt.push({
-             ...At,
-             place: {
-               join: bt
+           const Ur = (0, mr.useMemo)((() => null === rr || null === Vr ? rr : Xx(Vr.from, rr, Br)), [rr, Vr, Br]),
+             zr = null !== Sr && null !== Vr ? function(rr, Wr, or) {
+               return {
+                 x: gx(rr.x, Wr.x, or),
+                 y: gx(rr.y, Wr.y, or),
+                 scale: gx(rr.scale, Wr.scale, or)
+               }
+             }(Vr.fromView, Sr, Br) : Sr;
+           return (0, mr.useLayoutEffect)((() => {
+             Xr.current = {
+               layout: Ur,
+               view: zr
+             }
+           })), {
+             view: Sr,
+             minScale: Er,
+ ... (6 more added lines; see GitHub link above)
```

#### 136. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L9178-L9230` → after: `L3731-L3732`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R3731) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L3731-L3732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L3731-L3732) · [Before (L9178-L9230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L9178-L9230)

```diff
-             preview: Lt.groups[bt],
-             keepsCodeRoom: !0
-           }) : (Ut = At.place, Tb(mb(eb(tt, ht, Ut), pt), Rt) || Tt.push({
-             ...At,
-             keepsCodeRoom: !1
-           }))
-         },
-         [rt, ft] = Db(Lt.main),
-         [Kt, it] = Db(Lt.code),
-         qt = {
-           left: [Lt.main.left + 10 + 20, ft],
-           right: [Lt.main.left + Lt.main.width - 10 - 20, ft],
-           top: [rt, Lt.main.top + 10 + 20],
-           bottom: [rt, Lt.main.top + Lt.main.height - 10 - 20]
-         };
-       for (const ot of pb) {
- ... (37 more removed lines; see GitHub link above)
+             zoomAboutCentre: rr => {
+               null !== Sr && xr(Bx(Sr, rr, Wr.width / 2, Wr.height / 2, Er))
```

#### 137. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L9232-L9234` → after: `L3734-L3735`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R3734) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L3734-L3735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L3734-L3735) · [Before (L9232-L9234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L9232-L9234)

```diff
-             preview: tt,
-             keepsCodeRoom: !1
-           })
+             editAnchorKey: gr
+           }
```

#### 138. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L9236-L9238` → after: `L3737-L3738`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R3737) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L3737-L3738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L3737-L3738) · [Before (L9236-L9238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L9236-L9238)

```diff
-       }
-       return Tt
-     }
+         const zx = .002,
+           Dx = 4;
```

#### 139. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L9240-L9410` → after: `L3740-L3749`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R3740) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L3740-L3749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L3740-L3749) · [Before (L9240-L9410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L9240-L9410)

```diff
-     function db(tt, pt, ht) {
-       var Lt, Rt;
-       return null !== (Lt = null !== (Rt = tt.find((tt => Math.abs(pt - tt.x) <= 20 && Math.abs(ht - tt.y) <= 20))) && void 0 !== Rt ? Rt : tt.find((tt => "tab" === tt.kind && (tt => {
-         let {
-           left: Lt,
-           top: Rt,
-           width: At,
-           height: bt
-         } = tt;
-         return pt >= Lt && pt <= Lt + At && ht >= Rt && ht <= Rt + bt
-       })(tt.preview)))) && void 0 !== Lt ? Lt : null
-     }
-     const Wb = {
-       left: {
-         name: "arrow-left"
-       },
- ... (155 more removed lines; see GitHub link above)
+         function px(rr) {
+           var Wr;
+           let {
+             layout: or,
+             viewState: xr,
+             svgElement: Vr,
+             isEditing: Zr,
+             onAddEdge: dr,
+             onRemoveEdge: Rr,
+             onRemoveNode: gr
```

#### 140. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L9412-L9430` → after: `L3751-L3787`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R3751) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L3751-L3787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L3751-L3787) · [Before (L9412-L9430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L9412-L9430)

```diff
-         let mt = null;
-         Gt.current = !1;
-         const Tt = pt => {
-             if (pt.pointerId === Rt) {
-               if (!mt) {
-                 if (Math.hypot(pt.clientX - et, pt.clientY - kt) < 6) return;
-                 const {
-                   layout: ht,
-                   shown: Rt
-                 } = bt.current, At = vb(Lt);
-                 mt = {
-                   id: tt,
-                   x: 0,
-                   y: 0,
-                   main: At.main,
-                   code: At.code,
- ... (3 more removed lines; see GitHub link above)
+           const {
+             view: Xr,
+             minScale: nr,
+             drawnLayout: Sr,
+             drawnView: Er,
+             moveView: Br,
+             editAnchorKey: Nr
+           } = xr, [Ur, zr] = (0, mr.useState)(null), [Dr, pr] = (0, mr.useState)(!1), [Kr, Lr] = (0, mr.useState)(null), lr = (0, mr.useRef)(new Map), Qr = (0, mr.useRef)(null), Fr = (0, mr.useRef)(null), ar = Zr && void 0 !== dr, Cr = Zr && void 0 !== Rr, Ar = Zr && void 0 !== g … [truncated]
+             Lr(null), Qr.current = null, Fr.current = null
+           };
+           (0, mr.useLayoutEffect)((() => {
+             zr(null), Lr(null), Qr.current = null, Fr.current = null
+           }), [or]);
+           const wr = (0, mr.useRef)(Xr);
+           wr.current = Xr;
+           const Or = (0, mr.useRef)(nr);
+ ... (21 more added lines; see GitHub link above)
```

#### 141. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L9432-L9437` → after: `L3789-L3820`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R3789) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L3789-L3820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L3789-L3820) · [Before (L9432-L9437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L9432-L9437)

```diff
-               pt.preventDefault(), mt = {
-                 ...mt,
-                 x: pt.clientX,
-                 y: pt.clientY,
-                 target: db(mt.guides, pt.clientX, pt.clientY)
-               }, At(mt)
+             },
+             hr = null === Sr || null === Kr ? null : function(rr, Wr, or) {
+               var mr;
+               return null !== (mr = rr.nodes.find((rr => Math.abs(Wr - rr.centreX) <= rr.width / 2 && Math.abs(or - rr.centreY) <= rr.height / 2))) && void 0 !== mr ? mr : null
+             }(Sr, Kr.toX, Kr.toY),
+             cr = null !== hr && hr.key !== (null === Kr || void 0 === Kr ? void 0 : Kr.fromKey) ? hr : null,
+             br = null !== or && null !== Kr && null !== cr && function(rr, Wr, or) {
+               return Wr !== or && (!rr.edges.some((rr => rr.fromKey === Wr && rr.toKey === or)) && !Om(rr.nodes.map((rr => rr.key)), [...rr.edges, {
+                 fromKey: Wr,
+                 toKey: or
+               }]))
+             }(or, Kr.fromKey, cr.key);
+           let Gr = null;
+           const tr = null === Kr || null === Sr || void 0 === Sr ? void 0 : Sr.nodesByKey.get(Kr.fromKey);
+           if (null !== Kr && void 0 !== tr) {
+             const rr = tr.centreX + tr.width / 2,
+ ... (16 more added lines; see GitHub link above)
```

#### 142. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L9439-L9459` → after: `L3822-L3823`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R3822) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L3822-L3823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L3822-L3823) · [Before (L9439-L9459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L9439-L9459)

```diff
-           },
-           Ot = pt => {
-             if (pt.pointerId !== Rt) return;
-             const ht = mt && db(mt.guides, pt.clientX, pt.clientY);
-             Kt(), ft(), ht && bt.current.onDrop(tt, ht.place, ht.keepsCodeRoom)
-           },
-           rt = tt => {
-             tt.pointerId === Rt && it()
-           },
-           ft = () => {
-             setTimeout((() => {
-               Gt.current = !1
-             }))
-           },
-           Kt = () => {
-             Ut.current = null, window.removeEventListener("pointermove", Tt), window.removeEventListener("pointerup", Ot), window.removeEventListener("lostpointercapture", rt), ht.isConnected && ht.hasPointerCapture(Rt) && ht.releasePointerCapture(Rt), At(null)
- ... (5 more removed lines; see GitHub link above)
+             const Zr = Qr.current;
+             null !== Zr && Zr.pointerId === rr.pointerId && (Qr.current = null, Wr && (Nr.current = am(Zr.from), null === Rr || void 0 === Rr || Rr(Am(Zr.from), Am(Zr.to)))), 0 === lr.current.size && pr(!1)
```

#### 143. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L9604-L9673` → after: `L3826-L3837`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R3826) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L3826-L3837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L3826-L3837) · [Before (L9604-L9673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L9604-L9673)

```diff
-             left: ht("left"),
-             right: Lt ? `min(${ht("right")}, calc(70% - ${ht("left")}))` : ht("right"),
-             top: ob(pt("top")),
-             bottom: ob(pt("bottom"))
-           }
-         }(Xt),
-         Wt = tt => Xt[tt].length > 0 && (0, kt.jsx)(Qb, {
-           dock: tt,
-           groups: Xt[tt],
-           groupKey: st,
-           size: dt[tt],
-           hostFor: Dt,
-           closers: lt,
-           worldExpanded: ht,
-           movable: et,
-           onPress: Qt,
- ... (54 more removed lines; see GitHub link above)
+             hover: Ur,
+             isPanning: Dr,
+             edgeDraftFromKey: null !== (Wr = null === Kr || void 0 === Kr ? void 0 : Kr.fromKey) && void 0 !== Wr ? Wr : null,
+             draftTarget: cr,
+             isDraftTargetValid: br,
+             draftPath: Gr,
+             canAddEdges: ar,
+             canRemoveEdges: Cr,
+             canRemoveNodes: Ar,
+             cancelGesture: fr,
+             onItemPointerEnter: rr => {
+               Dr || zr(rr)
```

#### 144. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L9675-L9788` → after: `L3839-L3840`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R3839) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L3839-L3840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L3839-L3840) · [Before (L9675-L9788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L9675-L9788)

```diff
-             disabled: !1
-           })
-         })]
-       })
-     }
- 
-     function Vb() {
-       const {
-         t: tt
-       } = (0, Et.A)(), {
-         reset: pt
-       } = yb();
-       return pt ? (0, kt.jsxs)("div", {
-         className: "CodeEditorMoreOptionsRow",
-         children: [(0, kt.jsx)(xb, {
-           label: tt("codeEditorPanels:panelLayout"),
- ... (98 more removed lines; see GitHub link above)
+             onItemPointerLeave: () => {
+               zr(null)
```

#### 145. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L9790-L9833` → after: `L3842-L3903`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R3842) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L3842-L3903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L3842-L3903) · [Before (L9790-L9833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L9790-L9833)

```diff
-             children: tt.name
-           }, tt.tutorial)))
-         })]
-       })
-     }
- 
-     function Sb() {
-       const {
-         t: tt
-       } = (0, Et.A)();
-       return (0, kt.jsxs)("div", {
-         className: "WinterGameJamDescription",
-         children: [(0, kt.jsx)("p", {
-           children: tt("winterGameJam:enter")
-         }), (0, kt.jsx)("p", {
-           children: tt("winterGameJam:prize")
- ... (28 more removed lines; see GitHub link above)
+             svgHandlers: {
+               onPointerDown: rr => {
+                 var Wr, mr, xr, Vr;
+                 const Zr = rr.target,
+                   dr = kr(rr);
+                 rr.currentTarget.setPointerCapture(rr.pointerId), zr(null);
+                 const Rr = 0 === rr.button && 0 === lr.current.size;
+                 Rr || fr(), lr.current.set(rr.pointerId, dr);
+                 const gr = null !== (Wr = null === (mr = Zr.closest("[data-node-key]")) || void 0 === mr ? void 0 : mr.getAttribute("data-node-key")) && void 0 !== Wr ? Wr : null;
+                 if (Rr && Ar && null !== gr && (Fr.current = {
+                     pointerId: rr.pointerId,
+                     key: gr,
+                     ...dr
+                   }), Rr && ar && null !== gr && null !== Er) {
+                   const Wr = Nx(dr, Er);
+                   return void Lr({
+ ... (46 more added lines; see GitHub link above)
```

#### 146. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L9991-L10024` → after: `L3917-L4095`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R3917) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L3917-L4095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L3917-L4095) · [Before (L9991-L10024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L9991-L10024)

```diff
-         })]
-       })
-     }
-     var UU = ht(2357),
-       GU = ht(1526);
-     class eU {
-       constructor(tt, pt, ht) {
-         this.measure = tt, this.apply = pt, this.now = ht, this.last = null, this.resizedAt = -1 / 0, this.resizing = !1, this.stretchedAt = null
-       }
-       get rect() {
-         var tt, pt;
-         return null !== (tt = null === (pt = this.last) || void 0 === pt ? void 0 : pt.rect) && void 0 !== tt ? tt : null
-       }
-       sync() {
-         const tt = function(tt) {
-           const pt = Math.round(tt.left),
- ... (18 more removed lines; see GitHub link above)
+         }
+         const Kx = 1.4;
+ 
+         function Lx(rr) {
+           let {
+             title: Wr,
+             hoverInfo: or,
+             status: xr,
+             graph: Vr,
+             headerActions: dr,
+             filters: Rr,
+             onAddEdge: gr,
+             onRemoveEdge: Xr,
+             onRemoveNode: nr,
+             emptyMessage: Sr,
+             emptyEditingMessage: Er = Sr,
+ ... (163 more added lines; see GitHub link above)
```

#### 147. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L10026-L10027` → after: `L4097-L4098`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R4097) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L4097-L4098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L4097-L4098) · [Before (L10026-L10027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L10026-L10027)

```diff
-           rect: tt,
-           bufferSize: Lt
+           nodes: [],
+           edges: []
```

#### 148. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L10029-L10153` → after: `L4100-L4127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R4100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L4100-L4127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L4100-L4127) · [Before (L10029-L10153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L10029-L10153)

```diff
-         var bt, Ut;
-         null !== ht && (Ut = At, (bt = ht).rect.left === Ut.rect.left && bt.rect.top === Ut.rect.top && bt.rect.width === Ut.rect.width && bt.rect.height === Ut.rect.height && bt.bufferSize.width === Ut.bufferSize.width && bt.bufferSize.height === Ut.bufferSize.height) || (this.l … [truncated]
-       }
-       stop() {
-         null !== this.last && (this.last = null, this.apply(null))
-       }
-     }
- 
-     function kU(tt) {
-       const {
-         style: pt
-       } = document.documentElement;
-       for (const [ht, Lt] of [
-           ["--worldViewLeft", null === tt || void 0 === tt ? void 0 : tt.left],
-           ["--worldViewTop", null === tt || void 0 === tt ? void 0 : tt.top],
-           ["--worldViewWidth", null === tt || void 0 === tt ? void 0 : tt.width],
- ... (109 more removed lines; see GitHub link above)
+ 
+         function Qx(rr, Wr) {
+           return rr.nodes.length < Em && !Fx(Wr) && !rr.nodes.some((rr => Cm(rr, Wr)))
+         }
+ 
+         function Fx(rr) {
+           return [rr.game_category_id, rr.event_type, rr.event_value].some((rr => rr.length > Nm))
+         }
+ 
+         function ax(rr, Wr) {
+           let or = rr;
+           return Wr.forEach((rr => {
+             Qx(or, rr) && (or = {
+               ...or,
+               nodes: [...or.nodes, rr]
+             })
+ ... (12 more added lines; see GitHub link above)
```
