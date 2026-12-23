# Changed — Bundle Modifications Report (Part 031 / 099)

- **Updated at**: `2026-12-24T01:04 JST`
- **Part**: `31 / 99` (**320** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 030](part-030.md) · [Part 032 →](part-032.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/272.js` (n07lhx.7a0e17e6 → teh2lt.de3f7299 · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/272.js` (19 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccb)

#### 6. `bundles/preprod.bloxd.io/chunks/js/272.js` (Changed code · before: `L220-L265` → after: `L10793-L10912`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccbR10793) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccb) · [After (L10793-L10912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/272.js#L10793-L10912) · [Before (L220-L265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/272.js#L220-L265)

```diff
-               })]
-             }, Qk)
-           }))
-         })]
-       })
-     }
-     var Nk = Gk(450),
-       Wk = Gk(1762),
-       Vk = Gk(3231);
- 
-     function zk() {
-       (0, Vk.p)({
-         mode: "self",
-         source: "characterCustomisation",
-         openItem: "superRank"
-       })
- ... (30 more removed lines; see GitHub link above)
+               }, FV._handleMutation = function(VV) {
+                 switch (VV.type) {
+                   case "childList":
+                     VV.removedNodes.length > 0 && this._onChildRemove(VV), VV.addedNodes.length > 0 && this._onChildAdd(VV);
+                     break;
+                   case "attributes":
+                     this._onAttributesChange(VV);
+                     break;
+                   case "characterData":
+                     this._onCharacterDataChange(VV)
+                 }
+               }, FV._onChildRemove = function(VV) {
+                 var GV = this.nodeMap.get(VV.target);
+                 if (GV) {
+                   for (var FV = 0; FV < VV.removedNodes.length; FV++) {
+                     var kV = this.nodeMap.get(VV.removedNodes[FV]);
+ ... (104 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/272.js` (Changed code · before: `L267-L280` → after: `L10914-L10932`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccbR10914) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccb) · [After (L10914-L10932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/272.js#L10914-L10932) · [Before (L267-L280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/272.js#L267-L280)

```diff
-           },
-           soldRankUnlocks: !1
-         };
-         const ck = {
-           rank: Zk.l[hk].chatTag[0].str
-         };
-         return {
-           title: "homePage:creatorCape",
-           subtitle: mk.some(Zk.o) ? "homePage:creatorCapeOtherTier" : "homePage:creatorCapeHow",
-           textOpts: {
-             title: ck,
-             subtitle: {
-               ...ck,
-               tierRank: Qk
+             KV.done ? GV(yV) : Promise.resolve(yV).then(kV, iV)
+           }
+ 
+           function Ol(VV) {
+             return function() {
+               var GV = this,
+                 FV = arguments;
+               return new Promise((function(kV, iV) {
+                 var lV = VV.apply(GV, FV);
+ 
+                 function fV(VV) {
+                   ol(lV, kV, iV, fV, KV, "next", VV)
+                 }
+ 
+                 function KV(VV) {
+                   ol(lV, kV, iV, fV, KV, "throw", VV)
+ ... (3 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/272.js` (Changed code · before: `L282-L456` → after: `L10934-L11071`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccbR10934) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccb) · [After (L10934-L11071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/272.js#L10934-L11071) · [Before (L282-L456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/272.js#L282-L456)

```diff
-           },
-           soldRankUnlocks: !1
-         }
-       }(Qk, hk, Jk, Mk), lk = ck && gk;
-       return (0, tk.jsx)(Wk.k, {
-         className: "RankLockedCosmeticPopup",
-         title: ek,
-         subtitle: Xk,
-         textOpts: Uk,
-         confirm: lk ? {
-           text: "general:getItNow",
-           onClick: () => {
-             xk(), zk()
-           }
-         } : {
-           text: "general:ok",
- ... (159 more removed lines; see GitHub link above)
+           }
+           var tl = __nested_webpack_require_223763__(8270);
+ 
+           function ql(VV, GV) {
+             var FV = Object.keys(VV);
+             if (Object.getOwnPropertySymbols) {
+               var kV = Object.getOwnPropertySymbols(VV);
+               GV && (kV = kV.filter((function(GV) {
+                 return Object.getOwnPropertyDescriptor(VV, GV).enumerable
+               }))), FV.push.apply(FV, kV)
+             }
+             return FV
+           }
+ 
+           function Al(VV) {
+             for (var GV = 1; GV < arguments.length; GV++) {
+ ... (122 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/272.js` (Changed code · before: `L458-L461` → after: `L11073-L11075`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccbR11073) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccb) · [After (L11073-L11075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/272.js#L11073-L11075) · [Before (L458-L461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/272.js#L458-L461)

```diff
-                     children: (0, tk.jsx)(vk.c, {
-                       name: ek ? "minus" : "plus",
-                       "aria-hidden": !0
-                     })
+                     fail: function(VV) {
+                       kV(VV)
+                     }
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/272.js` (Changed code · before: `L463-L511` → after: `L11077-L11306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccbR11077) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccb) · [After (L11077-L11306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/272.js#L11077-L11306) · [Before (L463-L511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/272.js#L463-L511)

```diff
-                 })]
-               })]
-             }, Mk)
-           }))
-         })]
-       })
-     }
-     var Hm = Gk(1500);
- 
-     function Jm(kk) {
-       var mk;
-       let {
-         Vk: Gk,
-         zk: Qk,
-         colourGroup: hk,
-         onPickColour: ck
- ... (33 more removed lines; see GitHub link above)
+                 }))
+               }, kV.setItem = function(VV, FV) {
+                 return new Promise((function(kV, iV) {
+                   (0, GV.qt)("setStorage", {
+                     key: VV,
+                     data: FV,
+                     success: function(VV) {
+                       kV(VV)
+                     },
+                     fail: function(VV) {
+                       iV(VV)
+                     }
+                   })
+                 }))
+               }, kV.removeItem = function(VV) {
+                 return new Promise((function(FV, kV) {
+ ... (214 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/272.js` (Changed code · before: `L513-L654` → after: `L11308-L11309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccbR11308) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccb) · [After (L11308-L11309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/272.js#L11308-L11309) · [Before (L513-L654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/272.js#L513-L654)

```diff
-             }, mk.rbg.join())
-           }))
-         })]
-       })
-     }
-     var dm = Gk(45249),
-       Zm = Gk(6769);
- 
-     function jm(kk) {
-       let {
-         name: mk
-       } = kk;
-       const {
-         t: Gk
-       } = (0, nk.F)(), {
-         clientEscMenuOptions: Qk
- ... (126 more removed lines; see GitHub link above)
+             }
+           }
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/272.js` (Changed code · before: `L656-L668` → after: `L11311-L11328`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccbR11311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccb) · [After (L11311-L11328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/272.js#L11311-L11328) · [Before (L656-L668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/272.js#L656-L668)

```diff
-         function ek(kk, mk, Gk) {
-           let Qk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
-             hk = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 30;
-           const Hk = ck.current,
-             Jk = Hk.scrollTop,
-             dk = kk();
-           Hk.scrollTop = dk, xk.current = mk ? dk : Hk.scrollTop;
-           const jk = Hk.scrollTop === Jk ? Qk + 1 : 0;
-           if (hk <= 1 || jk > 2 && (!mk || Math.abs(Hk.scrollTop - dk) < 1)) return Zk.current = null, void Gk();
-           Zk.current = requestAnimationFrame((() => {
-             ek(kk, mk, Gk, jk, hk - 1)
-           }))
-         }
+           function Jl(VV) {
+             var GV, FV, kV, iV, lV, KV = VV[20] + "",
+               yV = VV[5](VV[21]) + "";
+             return {
+               c: function() {
+                 GV = (0, fV.bGB)("div"), FV = (0, fV.fLW)(KV), kV = (0, fV.DhX)(), iV = (0, fV.bGB)("div"), lV = (0, fV.fLW)(yV), (0, fV.Ljt)(GV, "class", "vc-table-col"), (0, fV.Ljt)(iV, "class", "vc-table-col vc-table-col-2")
+               },
+               m: function(VV, KV) {
+                 (0, fV.$Tr)(VV, GV, KV), (0, fV.R3I)(GV, FV), (0, fV.$Tr)(VV, kV, KV), (0, fV.$Tr)(VV, iV, KV), (0, fV.R3I)(iV, lV)
+               },
+               p: function(VV, GV) {
+                 1 & GV && KV !== (KV = VV[20] + "") && (0, fV.rTO)(FV, KV), 1 & GV && yV !== (yV = VV[5](VV[21]) + "") && (0, fV.rTO)(lV, yV)
+               },
+               d: function(VV) {
+                 VV && (0, fV.ogt)(GV), VV && (0, fV.ogt)(kV), VV && (0, fV.ogt)(iV)
+               }
+ ... (2 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/272.js` (Changed code · before: `L670-L726` → after: `L11330-L11345`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccbR11330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccb) · [After (L11330-L11345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/272.js#L11330-L11345) · [Before (L670-L726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/272.js#L670-L726)

```diff
-         function Xk() {
-           if (null !== Zk.current) return;
-           const mk = ck.current;
-           xk.current = mk.scrollTop;
-           const Qk = mk.getBoundingClientRect().top,
-             hk = mk.scrollTop + mk.clientHeight >= mk.scrollHeight - 2;
-           let Hk = kk[0];
-           for (const Gk of kk) {
-             const kk = Jk.current.get(Gk);
-             kk && (hk || kk.getBoundingClientRect().top <= Qk + 48) && (Hk = Gk)
-           }
-           Hk !== dk.current && (dk.current = Hk, Gk(Hk))
-         }
-         return (0, Qk.useEffect)((() => {
-           if (Gm) return;
-           const kk = new Map;
- ... (41 more removed lines; see GitHub link above)
+           function El(VV) {
+             var GV, FV, kV, iV, lV, KV, yV;
+             return {
+               c: function() {
+                 GV = (0, fV.bGB)("div"), FV = (0, fV.bGB)("textarea"), kV = (0, fV.DhX)(), iV = (0, fV.bGB)("div"), lV = (0, fV.bGB)("textarea"), (0, fV.Ljt)(FV, "class", "vc-table-input"), (0, fV.Ljt)(GV, "class", "vc-table-col"), (0, fV.Ljt)(lV, "class", "vc-table-input"), (0,  … [truncated]
+               },
+               m: function(IV, dV) {
+                 (0, fV.$Tr)(IV, GV, dV), (0, fV.R3I)(GV, FV), (0, fV.BmG)(FV, VV[2]), (0, fV.$Tr)(IV, kV, dV), (0, fV.$Tr)(IV, iV, dV), (0, fV.R3I)(iV, lV), (0, fV.BmG)(lV, VV[3]), KV || (yV = [(0, fV.oLt)(FV, "input", VV[11]), (0, fV.oLt)(lV, "input", VV[12])], KV = !0)
+               },
+               p: function(VV, GV) {
+                 4 & GV && (0, fV.BmG)(FV, VV[2]), 8 & GV && (0, fV.BmG)(lV, VV[3])
+               },
+               d: function(VV) {
+                 VV && (0, fV.ogt)(GV), VV && (0, fV.ogt)(kV), VV && (0, fV.ogt)(iV), KV = !1, (0, fV.j7q)(yV)
+               }
+             }
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/272.js` (Changed code · before: `L728-L899` → after: `L11347-L11492`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccbR11347) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccb) · [After (L11347-L11492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/272.js#L11347-L11492) · [Before (L728-L899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/272.js#L728-L899)

```diff
-         }
-       }(Yk, Ok, Kk, null !== (ak = null === cm || void 0 === cm ? void 0 : cm.scrollTop) && void 0 !== ak ? ak : null);
-       (0, pm.i)(Vk, {
-         triedOn: Hm,
-         clicked: em,
-         colourIdx: Mm
-       }, Sm);
-       const [um, Dm] = (0, Qk.useState)(!1), am = (0, Qk.useRef)(null), wm = (0, Qk.useRef)(null);
- 
-       function Em() {
-         null !== am.current && (clearTimeout(am.current), am.current = null);
-         const kk = wm.current;
-         null !== kk && (wm.current = null, (0, yk.c)(Vk, [
-           ["emote", kk]
-         ]))
-       }
- ... (156 more removed lines; see GitHub link above)
+ 
+           function ul(VV) {
+             var GV, FV, kV, iV, lV, KV;
+             return (GV = new dG.Z({
+               props: {
+                 name: "delete"
+               }
+             })).$on("click", (function() {
+               return VV[14](VV[20])
+             })), kV = new jG({
+               props: {
+                 content: [VV[20], VV[21]].join("=")
+               }
+             }), (lV = new dG.Z({
+               props: {
+                 name: "edit"
+ ... (130 more added lines; see GitHub link above)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/272.js` (Changed code · before: `L901-L903` → after: `L11494-L11498`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccbR11494) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccb) · [After (L11494-L11498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/272.js#L11494-L11498) · [Before (L901-L903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/272.js#L901-L903)

```diff
-                 return {
-                   ...Gk,
-                   [kk]: mk
+               },
+               i: function(VV) {
+                 if (!iV) {
+                   for (var GV = 0; GV < lV.length; GV += 1)(0, fV.Ui)(KV[GV]);
+                   iV = !0
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/272.js` (Changed code · before: `L905-L946` → after: `L11500-L11537`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccbR11500) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccb) · [After (L11500-L11537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/272.js#L11500-L11537) · [Before (L905-L946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/272.js#L905-L946)

```diff
-               }));
-               else {
-                 var Qk;
-                 if (Hm[kk] && Om(kk), mk === om.current[kk]) return;
-                 (um || null !== (Qk = Pm.current) && void 0 !== Qk && Qk.isReady()) && Ym(kk, mk, !0)
-               }
-             },
-             children: ["profileEffect" === kk && (0, tk.jsx)(Ik.d, {
-               profileEffect: mk,
-               name: Vk.getPlayerName(),
-               cosmetics: Vk.getPlayerCosmetics()
-             }), "profileEffect" !== kk && (0, tk.jsx)(uk.b, {
-               Vk: kk,
-               zk: mk
-             }), Hk && (0, tk.jsx)(vk.c, {
-               name: "lock",
- ... (26 more removed lines; see GitHub link above)
+               },
+               o: function(VV) {
+                 KV = KV.filter(Boolean);
+                 for (var GV = 0; GV < KV.length; GV += 1)(0, fV.etI)(KV[GV]);
+                 iV = !1
+               },
+               d: function(VV) {
+                 VV && (0, fV.ogt)(GV), (0, fV.RMB)(KV, VV), dV && dV.d()
+               }
+             }
+           }
+ 
+           function vl(VV, FV, kV) {
+             var iV, lV = this && this.__awaiter || function(VV, GV, FV, kV) {
+                 return new(FV || (FV = Promise))((function(iV, lV) {
+                   function fV(VV) {
+ ... (22 more added lines; see GitHub link above)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/272.js` (Changed code · before: `L948-L963` → after: `L11539-L11805`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccbR11539) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccb) · [After (L11539-L11805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/272.js#L11539-L11805) · [Before (L948-L963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/272.js#L948-L963)

```diff
-               }(tm, Qk), Hk = ck || xk, dk = (0, gk.f)(hk, Hm), Zk = !dk && (0, gk.f)(Qk, om.current);
-               return (0, tk.jsx)(gm, {
-                 locked: xk,
-                 children: (0, tk.jsxs)("div", {
-                   "data-pad-focusable": !0,
-                   className: Jk()("CharacterPresetCard", {
-                     CharacterPresetCardActive: Zk,
-                     CharacterPresetCardTryingOn: dk
-                   }),
-                   onClick: () => {
-                     lm({
-                       kind: "characters",
-                       setName: mk
-                     }), Hk && !(0, Fk.E)(Qk, bm) ? function(kk) {
-                       (0, gk.f)(kk, Hm) ? Zm({}): Zm({
-                         ...kk
+               },
+               KV = Dl.getSingleton(Dl, "VConsoleStorageModel"),
+               yV = ml.updateTime;
+             (0, fV.FIv)(VV, yV, (function(VV) {
+               return kV(10, iV = VV)
+             }));
+             var IV = [],
+               dV = -1,
+               XV = "",
+               MV = "",
+               LV = function() {
+                 kV(1, dV = -1), kV(2, XV = ""), kV(3, MV = "")
+               },
+               jV = function(VV) {
+                 return lV(void 0, void 0, void 0, TF().mark((function GV() {
+                   return TF().wrap((function(GV) {
+ ... (251 more added lines; see GitHub link above)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/272.js` (Changed code · before: `L972-L1057` → after: `L11808-L11848`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccbR11808) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccb) · [After (L11808-L11848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/272.js#L11808-L11848) · [Before (L972-L1057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/272.js#L972-L1057)

```diff
-                   }), Hk && (0, tk.jsx)(vk.c, {
-                     name: "lock",
-                     className: "LockedCosmeticIcon"
-                   })]
-                 })
-               }, mk)
-             }))
-           }), Fm.map((kk => {
-             let [mk, {
-               cosmetics: Gk
-             }] = kk;
-             return (0, Fk.E)(Gk, bm) && (0, tk.jsx)("div", {
-               className: "CharCustomisationSectionItems",
-               children: (0, Fk.d)(Gk).map((kk => {
-                 let [mk, Gk] = kk;
-                 return hG(mk, Gk)
- ... (70 more removed lines; see GitHub link above)
+                     GV.compInstance.pluginList[VV.id].topbarList = kV, GV.compInstance.pluginList = GV.compInstance.pluginList
+                   }
+                 })), VV.trigger("addTool", (function(FV) {
+                   if (FV) {
+                     for (var kV = [], iV = 0; iV < FV.length; iV++) {
+                       var lV = FV[iV];
+                       kV.push({
+                         name: lV.name || "Undefined",
+                         global: !!lV.global,
+                         data: lV.data,
+                         onClick: lV.onClick
+                       })
+                     }
+                     GV.compInstance.pluginList[VV.id].toolbarList = kV, GV.compInstance.pluginList = GV.compInstance.pluginList
+                   }
+                 })), VV.isReady = !0, VV.trigger("ready")
+ ... (25 more added lines; see GitHub link above)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/272.js` (Changed code · before: `L1059-L1351` → after: `L11850-L11892`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccbR11850) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccb) · [After (L11850-L11892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/272.js#L11850-L11892) · [Before (L1059-L1351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/272.js#L1059-L1351)

```diff
-               })
-             }), !um && (0, tk.jsx)(Pk.CharacterPreview, {
-               ref: Pm,
-               forcedCosmetics: Hm,
-               ij: qm.id,
-               emotePlaySeq: qm.seq,
-               nametag: ym,
-               xx: !0,
-               loadingOutfit: Vk.getPlayerCosmetics(),
-               onReady: () => {
-                 for (const kk of dk.s) Ym(kk, om.current[kk], !1)
-               },
-               onDrawn: () => {},
-               onSetupFailed: () => {
-                 Dm(!0)
-               }
- ... (277 more removed lines; see GitHub link above)
+                 return this.compInstance.pluginList = this.compInstance.pluginList, this.compInstance.activedPluginId == VV && (this.compInstance.activedPluginId = "", this._showFirstPluginWhenEmpty()), !0
+               }, iV.show = function() {
+                 this.isInited && (this.compInstance.show = !0, this._triggerPluginsEvent("showConsole"))
+               }, iV.hide = function() {
+                 this.isInited && (this.compInstance.show = !1, this._triggerPluginsEvent("hideConsole"))
+               }, iV.showSwitch = function() {
+                 this.isInited && (this.compInstance.showSwitchButton = !0)
+               }, iV.hideSwitch = function() {
+                 this.isInited && (this.compInstance.showSwitchButton = !1)
+               }, iV.showPlugin = function(VV) {
+                 this.isInited && (this.pluginList[VV] || console.debug("[vConsole] Plugin `" + VV + "` does not exist."), this.compInstance.activedPluginId && this._triggerPluginEvent(this.compInstance.activedPluginId, "hide"), this.compInstance.activedPluginId = VV, this._trigge … [truncated]
+               }, iV.setOption = function(VV, FV) {
+                 if ("string" == typeof VV) {
+                   for (var kV = VV.split("."), iV = this.option, lV = 0; lV < kV.length; lV++) {
+                     if ("__proto__" === kV[lV] || "constructor" === kV[lV] || "prototype" === kV[lV]) return void console.debug("[vConsole] Cannot set `" + kV[lV] + "` in `vConsole.setOption()`.");
+                     void 0 === iV[kV[lV]] && (iV[kV[lV]] = {}), lV === kV.length - 1 && (iV[kV[lV]] = FV), iV = iV[kV[lV]]
+ ... (27 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/273.js` (n07lhx.7a0e17e6 → teh2lt.de3f7299)

- **File**: `bundles/preprod.bloxd.io/chunks/js/273.js` (37 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4)

#### 1. `bundles/preprod.bloxd.io/chunks/js/273.js` (Changed code · before: `L4-L8` → after: `L4-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4) · [After (L4-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/273.js#L4-L8) · [Before (L4-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/273.js#L4-L8)

```diff
-   39309: (kk, mk, Gk) => {
-     Gk.d(mk, {
-       d: () => qk,
-       g: () => Ck,
-       i: () => pk
+   42001: (VV, GV, FV) => {
+     FV.r(GV), FV.d(GV, {
+       isMoreOptionsInFooter: () => nV,
+       isOnboardingShort: () => xV,
+       showOnboardingPopup: () => sV
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/273.js` (Changed code · before: `L10` → after: `L10-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4) · [After (L10-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/273.js#L10-L11) · [Before (L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/273.js#L10)

```diff
-     var Qk = Gk(1291),
+     var kV = FV(76),
+       iV = FV(1414),
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/273.js` (Changed code · before: `L12-L31` → after: `L13-L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4R13) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4) · [After (L13-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/273.js#L13-L32) · [Before (L12-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/273.js#L12-L31)

```diff
-       ck = Gk(2031),
-       xk = Gk(711),
-       Hk = Gk(4143),
-       Jk = Gk(1424),
-       dk = Gk(2672),
-       Zk = Gk(1913),
-       jk = Gk(2786),
-       Mk = Gk(3231),
-       nk = Gk(3317),
-       ek = Gk(4684),
-       Xk = Gk(3942),
-       Uk = Gk(4904),
-       gk = Gk(5365),
-       lk = Gk(1322);
- 
-     function pk(kk, mk) {
- ... (4 more removed lines; see GitHub link above)
+       fV = FV(1565),
+       KV = FV(1669),
+       yV = FV(1863),
+       IV = FV(2972),
+       dV = FV(1979),
+       XV = FV(1683),
+       MV = FV(1186),
+       LV = FV(6732),
+       jV = FV(2099),
+       RV = FV(169),
+       eV = FV(2091),
+       gV = FV(3315),
+       YV = FV(1475),
+       wV = FV(38945),
+       oV = FV(4254),
+       OV = FV(3024),
+ ... (4 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/273.js` (Changed code · before: `L35-L37` → after: `L36-L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4R36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4) · [After (L36-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/273.js#L36-L37) · [Before (L35-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/273.js#L35-L37)

```diff
-         waitingCount: mk,
-         hasHyperRank: Gk,
-         accruing: Qk
+         open: GV,
+         onToggle: FV
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/273.js` (Changed code · before: `L41-L48` → after: `L41-L48`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4R41) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4) · [After (L41-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/273.js#L41-L48) · [Before (L41-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/273.js#L41-L48)

```diff
-       } = (0, Jk.F)(), Mk = pk(Gk, Qk), Xk = Qk && (0, ck.h)(xk.f.id, Date.now()), Uk = (0, gk.d)(Mk && Xk);
-       if (!Mk) return null;
-       const qk = () => {
-           (0, ek.e)({
-             productId: Hk.g.id,
-             start: "ask",
-             source: "seasonPassGift"
-           })
+       } = (0, fV.D)();
+       return (0, AV.jsxs)("button", {
+         type: "button",
+         className: "OnboardingMoreOptions",
+         "aria-expanded": GV,
+         "aria-controls": GV ? TV : void 0,
+         onClick: () => {
+           GV || (0, LV.m)("more"), FV()
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/273.js` (Changed code · before: `L50-L103` → after: `L50-L51`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4R50) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4) · [After (L50-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/273.js#L50-L51) · [Before (L50-L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/273.js#L50-L103)

```diff
-         Rk = hk()("SeasonPassHyperUpsell", {
-           SeasonPassHyperUpsellWithTierGift: Uk
-         });
-       return Gk ? (0, lk.jsxs)("div", {
-         className: Rk,
-         children: [(0, lk.jsxs)(Zk.r, {
-           className: "SeasonPassHyperUpsellButton",
-           onClick: qk,
-           children: [nk.e, " ", dk("homePage:giftHyperRank")]
-         }), Uk && (0, lk.jsx)(gk.b, {
-           className: "SeasonPassHyperUpsellButtonTierGift",
-           source: "seasonPassTierGift"
-         })]
-       }) : (0, lk.jsxs)("div", {
-         className: Rk,
-         children: [mk > 0 && (0, lk.jsx)("span", {
- ... (38 more removed lines; see GitHub link above)
+         children: [kV("homePage:onboardingMoreOptions"), (0, AV.jsx)(qV.e, {
+           name: GV ? "caret-up" : "caret-down"
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/273.js` (Changed code · before: `L109-L117` → after: `L61-L84`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4R61) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4) · [After (L61-L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/273.js#L61-L84) · [Before (L109-L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/273.js#L109-L117)

```diff
-       (0, ck.h)(xk.f.id, Date.now()) ? (0, ek.e)({
-         productId: Hk.g.id,
-         start: "me",
-         source: kk
-       }) : (0, Mk.p)({
-         mode: "self",
-         source: kk,
-         openItem: "superRank"
-       })
+       return eV.b.default.colourGroups[VV].colours.map(((VV, GV) => {
+         let {
+           rbg: FV,
+           order: kV
+         } = VV;
+         return {
+           rbg: FV,
+           order: kV,
+           index: GV
+         }
+       })).sort(((VV, GV) => VV.order - GV.order))
+     }
+     const BV = aV("eyes"),
+       mV = aV("skin");
+ 
+     function DV(VV, GV) {
+ ... (8 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/273.js` (Changed code · before: `L160` → after: `L89-L92`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4R89) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4) · [After (L89-L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/273.js#L89-L92) · [Before (L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/273.js#L160)

```diff
-         reward: mk
+         label: GV,
+         colours: FV,
+         picked: kV,
+         onPick: iV
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/273.js` (Changed code · before: `L164-L184` → after: `L96-L129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4R96) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4) · [After (L96-L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/273.js#L96-L129) · [Before (L164-L184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/273.js#L164-L184)

```diff
-       } = (0, dk.F)(), {
-         userContext: Qk
-       } = (0, pk.b)(), hk = (0, Dk.e)(), ck = Qk.getOwnedCosmeticPacks(), xk = (0, jk.w)(mk);
-       if ("cosmetic" !== mk.kind || null === mk.pack || !ck.includes(mk.pack) || null === xk) return null;
-       const Hk = function(kk, mk, Gk) {
-         if (0 === Object.keys(Gk.cosmetics).length) return null === Gk.emote ? null : (0, uk.x)(kk).includes(Gk.emote) ? [] : [
-           ["emote", (0, uk.k)(kk, Gk.emote)]
-         ];
-         return (0, uk.u)(kk, Gk.cosmetics, mk)
-       }(Qk, ck, xk);
-       if (null === Hk) return null;
-       const Jk = 0 === Hk.length;
-       return (0, ak.jsxs)(Ik.d, {
-         className: "SeasonPassRewardPreviewEquip",
-         disabled: Jk,
-         onClick: () => {
- ... (5 more removed lines; see GitHub link above)
+       } = (0, fV.D)();
+       return (0, AV.jsxs)("div", {
+         className: "OnboardingColours",
+         children: [(0, AV.jsx)("div", {
+           className: "OnboardingColoursLabel",
+           children: GV
+         }), (0, AV.jsx)("div", {
+           className: "OnboardingSwatches",
+           role: "radiogroup",
+           "aria-label": GV,
+           children: FV.map(((VV, GV) => {
+             let {
+               rbg: FV,
+               index: fV
+             } = VV;
+             return (0, AV.jsx)("button", {
+ ... (18 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/273.js` (Changed code · before: `L193-L203` → after: `L135-L137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4R135) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4) · [After (L135-L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/273.js#L135-L137) · [Before (L193-L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/273.js#L193-L203)

```diff
-         reward: mk,
-         rewardKey: Gk,
-         tileState: hk,
-         claiming: ck,
-         hasHyperRank: xk,
-         skipPrice: Hk,
-         confirmedSkipPrice: Jk,
-         boostChoice: Zk,
-         onClaim: jk,
-         closePreview: Mk,
-         reopenPreview: nk
+         moreOptions: GV,
+         onToggleMoreOptions: FV,
+         moreOptionsBelowPresets: iV
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/273.js` (Changed code · before: `L206-L221` → after: `L140-L189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4R140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4) · [After (L140-L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/273.js#L140-L189) · [Before (L206-L221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/273.js#L206-L221)

```diff
-         t: ek,
-         selectedLanguage: Uk
-       } = (0, dk.F)(), gk = (0, Pk.usePurchasesAllowed)(), [lk, pk] = (0, Qk.useState)(!1), [qk, Rk] = (0, Qk.useState)(null), Sk = (0, Qk.useRef)(!1), uk = (0, Qk.useRef)(!0), Dk = (0, Qk.useRef)(Gk);
-       Dk.current = Gk;
-       const {
-         tier: Kk
-       } = Gk, bk = (0, Ok.d)(mk);
-       (0, Qk.useEffect)((() => (uk.current = !0, () => {
-         uk.current = !1
-       })), []), (0, Qk.useEffect)((() => {
-         null === Jk || Sk.current || (Sk.current = !0, pk(!0), (0, Ek.e)(Kk, Jk).then((kk => {
-           uk.current ? (pk(!1), Rk(kk)) : null !== kk && Lk.i.showMessage({
-             translationKey: kk
-           })
-         })))
-       }), [Jk, Kk]);
+         t: KV
+       } = (0, fV.D)(), {
+         userContext: yV,
+         isUserContextUpdating: IV
+       } = (0, tV.e)(), [, dV] = (0, kV.useReducer)((VV => VV + 1), 0), XV = (0, kV.useRef)({}), MV = (0, kV.useRef)(null), jV = (0, kV.useRef)({}), eV = (0, OV.d)(), gV = {
+         ...yV.getPlayerCosmetics(),
+         ...MV.current
+       }, qV = (0, kV.useRef)(null);
+       (0, kV.useEffect)((() => {
+         var VV;
+         GV && (null === (VV = qV.current) || void 0 === VV || VV.scrollIntoView({
+           block: "nearest"
+         }))
+       }), [GV]);
+       const aV = (VV, GV) => {
+           (0, wV.e)(VV, Object.entries(GV)), eV.current ? dV() : VV.publishUpdateIfCurrent()
+ ... (34 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/273.js` (Changed code · before: `L223-L257` → after: `L191-L247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4R191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4) · [After (L191-L247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/273.js#L191-L247) · [Before (L223-L257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/273.js#L223-L257)

```diff
-         children: [(0, ak.jsxs)("div", {
-           className: "SeasonPassRewardPreviewActions",
-           children: ["claimed" === hk && (0, ak.jsx)(wk, {
-             reward: mk
-           }), "claimable" === hk && (0, ak.jsx)(Ik.k, {
-             loading: ck,
-             padDefaultFocus: !0,
-             onClick: () => {
-               jk(Zk ? "use" : void 0)
-             },
-             children: ek(Zk ? "seasonPass:useNow" : "seasonPass:claimShort")
-           }), (null !== Hk || lk) && (0, ak.jsx)(Ik.k, {
-             className: "SeasonPassRewardPreviewSkip",
-             loading: lk,
-             padDefaultFocus: !0,
-             onClick: () => {
- ... (19 more removed lines; see GitHub link above)
+         children: [(0, AV.jsx)("div", {
+           className: "OnboardingPresets",
+           children: pV.map(((VV, GV) => {
+             let [FV, {
+               cosmetics: kV
+             }] = VV;
+             const iV = function(VV, GV) {
+               return Object.entries(GV).every((GV => {
+                 let [FV, kV] = GV;
+                 return "skin" === FV || ("eyes" === FV ? (null === (iV = DV("eyes", VV.eyes)) || void 0 === iV ? void 0 : iV[0]) === (null === (lV = DV("eyes", kV)) || void 0 === lV ? void 0 : lV[0]) : VV[FV] === kV);
+                 var iV, lV
+               }))
+             }(gV, kV);
+             return (0, AV.jsx)("button", {
+               type: "button",
+               className: lV()("OnboardingPreset", {
+ ... (41 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/273.js` (Changed code · before: `L259-L268` → after: `L249-L270`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4R249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4) · [After (L249-L270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/273.js#L249-L270) · [Before (L259-L268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/273.js#L259-L268)

```diff
-           }), !xk && gk && (0, ak.jsxs)(Ik.r, {
-             className: "SeasonPassRewardPreviewHyper",
-             onClick: () => {
-               Mk(), (0, Yk.g)(`seasonPassLocked:${bk}`)
-             },
-             analyticsClick: {
-               id: "season_pass.get_hyper",
-               value: bk
-             },
-             children: [(0, ak.jsx)(Ck.d, {}), " ", ek("homePage:getHyperRank")]
+           }), (0, AV.jsxs)("div", {
+             className: "OnboardingMoreColours",
+             children: [(0, AV.jsx)(UV, {
+               label: KV("homePage:onboardingEyeColour"),
+               colours: BV,
+               picked: null === uV || void 0 === uV ? void 0 : uV[1],
+               onPick: VV => {
+                 var GV;
+                 (0, LV.m)("eyes"), XV.current.eyes = VV, JV({
+                   eyes: CV("eyes", null !== (GV = null === uV || void 0 === uV ? void 0 : uV[0]) && void 0 !== GV ? GV : "0", VV)
+                 })
+               }
+             }), (0, AV.jsx)(UV, {
+               label: KV("homePage:onboardingSkinColour"),
+               colours: mV,
+               picked: null === rV || void 0 === rV ? void 0 : rV[1],
+ ... (6 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/273.js` (Changed code · before: `L289-L321` → after: `L275-L276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4R275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4) · [After (L275-L276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/273.js#L275-L276) · [Before (L289-L321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/273.js#L289-L321)

```diff
-     var bk = Gk(5395),
-       tk = Gk(4873);
-     let Bk = null;
- 
-     function Nk(kk, mk) {
-       let Gk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
-       Wk((0, ak.jsx)(Ak, {
-         reward: kk,
-         rewardKey: mk,
-         confirmedSkipPrice: Gk
-       }))
-     }
- 
-     function Wk(kk) {
-       const mk = Zk.NotificationProvider.showCustomPopup({
-         body: kk
- ... (17 more removed lines; see GitHub link above)
+     var EV = FV(838),
+       uV = FV(2954);
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/273.js` (Changed code · before: `L326-L328` → after: `L280-L283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4R280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4) · [After (L280-L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/273.js#L280-L283) · [Before (L326-L328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/273.js#L326-L328)

```diff
-         reward: Gk,
-         rewardKey: hk,
-         confirmedSkipPrice: Hk
+         disabled: GV,
+         loading: FV,
+         onPress: kV,
+         held: iV
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/273.js` (Changed code · before: `L331-L341` → after: `L286-L287`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4R286) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4) · [After (L286-L287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/273.js#L286-L287) · [Before (L331-L341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/273.js#L331-L341)

```diff
-         t: Jk,
-         selectedLanguage: Zk
-       } = (0, dk.F)(), {
-         userContext: gk
-       } = (0, pk.b)(), qk = (0, nk.h)("listen"), Pk = "loaded" === qk.status ? qk.view : null, Lk = (0, jk.A)(Gk), ik = (0, Qk.useMemo)((() => null === Lk ? (0, jk.w)(Gk) : null), [Gk, Lk]), {
-         tier: Ik,
-         track: Tk
-       } = hk, vk = null !== Pk && Ik === Pk.config.tierCount, Sk = null !== (mk = null === Pk || void 0 === Pk ? void 0 : Pk.tileState(hk)) && void 0 !== mk ? mk : null, uk = (0, ek.e)((0, jk.q)(Gk)), Dk = (0, bk.D)(), wk = "superGemBonus" === Gk.kind && "claimed" === Sk ? Gk.bun … [truncated]
-         bonuses: Ek,
-         loading: Yk
-       } = (0, tk.b)(null !== wk), Ok = null === wk ? void 0 : Ek.get(wk), Bk = (null === Ok || void 0 === Ok ? void 0 : Ok.track) === Tk ? "held" : Sk;
+         t: KV
+       } = (0, fV.D)();
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/273.js` (Changed code · before: `L343-L344` → after: `L289-L290`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4R289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4) · [After (L289-L290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/273.js#L289-L290) · [Before (L343-L344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/273.js#L343-L344)

```diff
-         className: ck()("PromptGenericPopup SeasonPassRewardPreview", `SeasonPassRewardPreview-${Tk}`, {
-           SeasonPassRewardPreviewFinal: vk
+         className: lV()("OnboardingSignIn", {
+           OnboardingSignInHeld: iV
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/273.js` (Changed code · before: `L346-L376` → after: `L292-L374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4R292) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4) · [After (L292-L374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/273.js#L292-L374) · [Before (L346-L376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/273.js#L346-L376)

```diff
-         children: [(0, ak.jsx)(Uk.d, {
-           children: (0, jk.o)(Gk, Jk, Zk.code)
-         }), (0, ak.jsxs)("div", {
-           className: "SeasonPassRewardPreviewHeader",
-           children: [(0, ak.jsx)("span", {
-             className: "SeasonPassRewardPreviewTier SmallTextBold",
-             children: Jk("seasonPass:previewTier", {
-               tier: Ik
-             })
-           }), (0, ak.jsxs)("span", {
-             className: "SeasonPassRewardPreviewTrack SmallTextBold",
-             children: ["hyper" === Tk ? (0, ak.jsx)(Ck.d, {}) : (0, ak.jsx)(Xk.c, {
-               name: "star"
-             }), Jk("hyper" === Tk ? "seasonPass:hyperTrack" : "seasonPass:freeTrack")]
-           }), vk && (0, ak.jsx)("span", {
-             className: "SeasonPassRewardPreviewFinalTag SmallTextBold",
- ... (15 more removed lines; see GitHub link above)
+         "aria-hidden": iV || void 0,
+         children: [(0, AV.jsx)(qV.e, {
+           className: "OnboardingSignInIcon",
+           name: "user"
+         }), (0, AV.jsx)("div", {
+           className: "OnboardingSignInText",
+           children: KV("appPrompts:signInTitleOptional")
+         }), (0, AV.jsx)(dV.d, {
+           className: "OnboardingSignInButton",
+           disabled: GV || iV,
+           loading: FV,
+           onClick: kV,
+           children: KV("appPrompts:signInAction")
+         })]
+       })
+     }
+ ... (67 more added lines; see GitHub link above)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/273.js` (Changed code · before: `L378-L383` → after: `L376-L452`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4R376) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4) · [After (L376-L452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/273.js#L376-L452) · [Before (L378-L383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/273.js#L378-L383)

```diff
-           }), null !== ik && (0, ak.jsx)(fk, {
-             outfit: ik
-           }), null === Lk && null === ik && (0, ak.jsx)("div", {
-             className: "SeasonPassRewardPreviewIcon",
-             children: (0, ak.jsx)(Rk.b, {
-               reward: Gk
+           })) : UV()
+         };
+       (0, kV.useEffect)((() => {
+         if (!eV || null !== lV || !TV.current) return;
+         const VV = setTimeout((() => {
+           TV.current = !1, gV(!1), JV(pV, {
+             kind: "noAccount"
+           })
+         }), 2e4);
+         return () => {
+           clearTimeout(VV)
+         }
+       }), [eV, lV]), (0, kV.useEffect)((() => {
+         if (null === lV) return;
+         const VV = oV.current && "tX" === YV.current && FV.isLoggedIn();
+         oV.current = !1, cV.current = null, "noAccount" === (null === XV || void 0 === XV ? void 0 : XV.kind) && MV(null), VV && BV(lV), TV.current && (TV.current = !1, gV(!1), rV(VV ? lV : pV))
+ ... (61 more added lines; see GitHub link above)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/273.js` (Changed code · before: `L386-L404` → after: `L458-L463`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4R458) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4) · [After (L458-L463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/273.js#L458-L463) · [Before (L386-L404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/273.js#L386-L404)

```diff
-         }), null !== Pk && null !== Sk && "empty" !== Sk && (0, ak.jsxs)(ak.Fragment, {
-           children: [!Yk && null !== Bk && "empty" !== Bk && (0, ak.jsxs)("div", {
-             className: ck()("SeasonPassRewardPreviewState SmallTextBold", `SeasonPassRewardPreviewState-${Bk}`),
-             children: [(0, ak.jsx)(Xk.c, {
-               name: zk[Bk]
-             }), yk(Jk, Pk, hk, Bk, Gk)]
-           }), (0, ak.jsx)(Kk, {
-             reward: Gk,
-             rewardKey: hk,
-             tileState: Sk,
-             claiming: "loaded" === qk.status && qk.claimingKeys.has((0, Mk.s)(hk)),
-             hasHyperRank: Pk.state.hasHyperRank,
-             skipPrice: (0, Mk.n)(Pk) && ("free" === Tk || Pk.state.hasHyperRank) ? (0, xk.j)(Pk.config, Pk.state.xp, Ik) : null,
-             confirmedSkipPrice: Hk,
-             boostChoice: (0, Mk.r)(Gk, Pk, Dk),
-             onClaim: kk => nk.d.claim(hk, kk),
- ... (3 more removed lines; see GitHub link above)
+         }),
+         submit: () => {
+           if (!eV && null !== pV) {
+             if (null === lV) {
+               if (uV(pV)) return;
+               return mV.current = document.activeElement === KV.current, TV.current = !0, gV(!0), void MV(null)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/273.js` (Changed code · before: `L406-L408` → after: `L465-L471`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4R465) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4) · [After (L465-L471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/273.js#L465-L471) · [Before (L406-L408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/273.js#L406-L408)

```diff
-           })]
-         })]
-       })
+             rV(pV)
+           }
+         },
+         busy: eV,
+         ready: null !== pV,
+         hadFocus: jV
+       }
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/273.js` (Changed code · before: `L411-L432` → after: `L474-L475`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4R474) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4) · [After (L474-L475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/273.js#L474-L475) · [Before (L411-L432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/273.js#L411-L432)

```diff
-     function yk(kk, mk, Gk, Qk, hk) {
-       let {
-         tier: ck,
-         track: xk
-       } = Gk;
-       const Hk = "hyper" === xk && !mk.state.hasHyperRank;
-       switch (Qk) {
-         case "held":
-           return "superGemBonus" === hk.kind ? kk("superGemBonuses:previewHeld", {
-             bonus: hk.bonusGems.toLocaleString()
-           }) : kk("seasonPass:claimed");
-         case "claimed":
-           return kk("seasonPass:claimed");
-         case "claimable":
-           return "superGemBonus" === hk.kind ? kk("superGemBonuses:previewClaimable") : kk("seasonPass:previewClaimable");
-         case "needsHyper":
- ... (6 more removed lines; see GitHub link above)
+     function nV(VV) {
+       return VV < 500
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/273.js` (Changed code · before: `L436-L437` → after: `L479-L508`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4R479) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4) · [After (L479-L508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/273.js#L479-L508) · [Before (L436-L437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/273.js#L436-L437)

```diff
-       return void 0 !== kk && !((mk = kk).endsWith("_none") || mk === Jk.g);
-       var mk
+       return VV < 320
+     }
+ 
+     function sV() {
+       const VV = {
+           finished: !1,
+           signIn: !1
+         },
+         GV = {
+           press: null
+         };
+       return yV.NotificationProvider.showCustomPopup({
+         body: FV => (0, AV.jsx)(NV, {
+           onFinish: GV => {
+             VV.finished || ((0, LV.i)(), GV && (0, LV.y)(), VV.finished = !0, VV.signIn = GV, FV())
+           },
+ ... (14 more added lines; see GitHub link above)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/273.js` (Changed code · before: `L442-L443` → after: `L513-L514`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4R513) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4) · [After (L513-L514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/273.js#L513-L514) · [Before (L442-L443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/273.js#L442-L443)

```diff
-         outfit: mk,
-         fallback: Gk
+         onFinish: GV,
+         doneRef: FV
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/273.js` (Changed code · before: `L446-L453` → after: `L517-L588`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4R517) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4) · [After (L517-L588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/273.js#L517-L588) · [Before (L446-L453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/273.js#L446-L453)

```diff
-         userContext: hk
-       } = (0, pk.b)(), ck = (0, Qk.useRef)(null), {
-         previewEmote: xk,
-         playEmote: Jk
-       } = (0, qk.h)(), [dk, Zk] = (0, Qk.useState)(!1), jk = mk.emote, Mk = Fk(mk.cosmetics.cape) || Fk(mk.cosmetics.back) ? Hk.e.showcase.yaw : null;
-       return dk && void 0 !== Gk ? Gk : (0, ak.jsx)("div", {
-         className: "SeasonPassRewardPreviewCharacter",
-         children: (0, ak.jsx)(gk.b, {
+         t: iV
+       } = (0, fV.D)(), [yV, IV] = (0, kV.useState)(!1), jV = (0, kV.useRef)(!1), RV = HV((() => {
+         GV(jV.current)
+       })), eV = VV => {
+         jV.current = VV, IV(VV), RV.submit()
+       };
+       (0, kV.useEffect)((() => {
+         !RV.busy && yV && IV(!1)
+       }), [RV.busy, yV]);
+       const gV = RV.busy ? yV ? "signIn" : "done" : null,
+         YV = VV => ({
+           loading: gV === VV,
+           disabled: !RV.ready || null !== gV && gV !== VV
+         }),
+         wV = RV.ready && !RV.busy ? () => {
+           eV(!1)
+ ... (56 more added lines; see GitHub link above)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/273.js` (Changed code · before: `L455-L494` → after: `L590-L600`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4R590) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4) · [After (L590-L600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/273.js#L590-L600) · [Before (L455-L494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/273.js#L455-L494)

```diff
-           framing: "showcase",
-           forcedCosmetics: mk.cosmetics,
-           turntableFromYaw: Mk,
-           ij: xk.id,
-           emotePlaySeq: xk.seq,
-           onReady: () => {
-             var kk, mk;
-             null === (kk = ck.current) || void 0 === kk || kk.resetCamera(), null === (mk = ck.current) || void 0 === mk || mk.setAllCosmetics(hk.getPlayerCosmetics())
-           },
-           onDrawn: () => {
-             null !== jk && Jk(jk)
-           },
-           onSetupFailed: () => {
-             Zk(!0)
-           }
-         })
- ... (24 more removed lines; see GitHub link above)
+           children: [RV.field, null !== oV && (0, AV.jsx)(rV, {
+             ...YV("signIn"),
+             onPress: () => {
+               eV(!0)
+             },
+             held: "held" === oV
+           }), (0, AV.jsx)(JV, {
+             moreOptions: qV,
+             onToggleMoreOptions: mV,
+             moreOptionsBelowPresets: !BV
+           })]
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/273.js` (Changed code · before: `L496-L504` → after: `L602-L613`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4R602) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4) · [After (L602-L613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/273.js#L602-L613) · [Before (L496-L504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/273.js#L496-L504)

```diff
-           className: "PremiumCurrencyPurchaseCardText",
-           children: [(0, dk.jsx)("b", {
-             children: kk("seasonPass:skipCardTitle", {
-               tier: Qk
-             })
-           }), (0, dk.jsx)("span", {
-             children: kk("seasonPass:skipCardDetail", {
-               reward: (0, ck.o)(Gk, kk, mk)
-             })
+           className: "OnboardingFooter",
+           children: [BV && (0, AV.jsx)(cV, {
+             open: qV,
+             onToggle: mV
+           }), (0, AV.jsx)(dV.h, {
+             className: "OnboardingPrimaryButton",
+             padDefaultFocus: !0,
+             ...YV("done"),
+             onClick: () => {
+               eV(!1)
+             },
+             children: iV("homePage:onboardingDone")
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/273.js` (Changed code · before: `L507-L515` → after: `L616`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4R616) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4) · [After (L616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/273.js#L616) · [Before (L507-L515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/273.js#L507-L515)

```diff
-       });
-       return (0, Hk.g)(kk("seasonPass:skipTitle"), xk, hk, "seasonPassSkip")
-     }
-     async function jk(kk, mk) {
-       const Gk = await xk.d.skipToTier(kk, mk);
-       return hk.premiumCurrencyWalletStore.refresh(), null === Gk && (0, Qk.reportAnalyticsClick)({
-         id: "season_pass.skip_done",
-         value: `${kk}:${mk}`
-       }), Gk
+       })
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/273.js` (Changed code · before: `L518` → after: `L619`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4R619) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4) · [After (L619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/273.js#L619) · [Before (L518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/273.js#L518)

```diff
-   38809: (kk, mk, Gk) => {
+   38945: (VV, GV, FV) => {
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/273.js` (Changed code · before: `L520-L521` → after: `L621-L622`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4R621) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4) · [After (L621-L622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/273.js#L621-L622) · [Before (L520-L521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/273.js#L520-L521)

```diff
-       c: () => Hk,
-       d: () => xk
+       e: () => KV,
+       i: () => fV
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/273.js` (Changed code · before: `L523-L524` → after: `L624-L625`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4R624) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4) · [After (L624-L625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/273.js#L624-L625) · [Before (L523-L524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/273.js#L523-L524)

```diff
-     var Qk = Gk(2579),
-       hk = Gk(1958);
+     var kV = FV(2645),
+       iV = FV(2019);
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/273.js` (Changed code · before: `L547-L548` → after: `L648-L649`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4R648) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4) · [After (L648-L649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/273.js#L648-L649) · [Before (L547-L548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/273.js#L547-L548)

```diff
-             Vk: mk,
-             zk: Gk
+             Ii: GV,
+             di: FV
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/273.js` (Changed code · before: `L554` → after: `L655`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4R655) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4) · [After (L655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/273.js#L655) · [Before (L554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/273.js#L554)

```diff
-             Vk: hk
+             Ii: iV
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/273.js` (Changed code · before: `L559` → after: `L660`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4R660) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4) · [After (L660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/273.js#L660) · [Before (L559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/273.js#L559)

```diff
-                 Vk: Qk
+                 Ii: kV
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/273.js` (Changed code · before: `L565` → after: `L666`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4R666) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4) · [After (L666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/273.js#L666) · [Before (L565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/273.js#L565)

```diff
-         const xk = hk.b.updateCosmetics(kk, mk).then((() => (Qk(!0), !0)), (kk => (console.error("Failed to update cosmetics", kk), Qk(!1), !1))),
+         const fV = iV.e.updateCosmetics(VV, GV).then((() => (kV(!0), !0)), (VV => (console.error("Failed to update cosmetics", VV), kV(!1), !1))),
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/273.js` (Changed code · before: `L602-L603` → after: `L703-L704`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4R703) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4) · [After (L703-L704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/273.js#L703-L704) · [Before (L602-L603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/273.js#L602-L603)

```diff
-           Vk: Gk,
-           zk: hk
+           Ii: FV,
+           di: iV
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/273.js` (Changed code · before: `L607-L608` → after: `L708-L792`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4R708) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4) · [After (L708-L792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/273.js#L708-L792) · [Before (L607-L608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/273.js#L607-L608)

```diff
-   39316: () => {},
-   39319: () => {}
+   38937: (VV, GV, FV) => {
+     FV.d(GV, {
+       d: () => YV,
+       e: () => IV,
+       g: () => RV,
+       j: () => jV
+     });
+     var kV = FV(453),
+       iV = FV(1634),
+       lV = FV(1572),
+       fV = FV(1475),
+       KV = FV(2421);
+     const yV = {
+       offline: "homePage:onboardingNameNoAccount",
+       outdated: "general:updatedReloading",
+       busy: "homePage:changeNameTooFast",
+ ... (69 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/274.js` (n07lhx.7a0e17e6 → teh2lt.de3f7299)

- **File**: `bundles/preprod.bloxd.io/chunks/js/274.js` (44 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0)

#### 1. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/274.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/274.js#L2)

```diff
- export const ids = [274, 275];
+ export const ids = [274];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/274.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/274.js#L4)

```diff
-   38827: (kk, mk, Gk) => {
+   54386: (VV, GV, FV) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/274.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/274.js#L6)

```diff
-       GemsBought: () => Vk
+       CharacterCustomisationUI: () => wG
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L8-L9` → after: `L8-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L8-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/274.js#L8-L12) · [Before (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/274.js#L8-L9)

```diff
-     var Qk = Gk(68),
-       hk = Gk(1291),
+     var kV = FV(76),
+       iV = FV(3989),
+       lV = FV(1472),
+       fV = FV(1475),
+       KV = FV(1414),
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L11-L24` → after: `L14-L77`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L14-L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/274.js#L14-L77) · [Before (L11-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/274.js#L11-L24)

```diff
-       xk = Gk(1424),
-       Hk = Gk(4513),
-       Jk = Gk(38836),
-       dk = Gk(6948),
-       Zk = Gk(4204),
-       jk = Gk(5038),
-       Mk = Gk(3240),
-       nk = Gk(6090),
-       ek = Gk(4784),
-       Xk = Gk(4658),
-       Uk = Gk(4650),
-       gk = Gk(4664),
-       lk = Gk(1322);
-     const pk = (0, Qk.forwardRef)((function(kk, mk) {
+       IV = FV(799),
+       dV = FV(448),
+       XV = FV(430),
+       MV = FV(481),
+       LV = FV(1565),
+       jV = FV(3315),
+       RV = FV(2099),
+       eV = FV(4661),
+       gV = FV(7227),
+       YV = FV(5010),
+       wV = FV(2696),
+       oV = FV(1979),
+       OV = FV(4189),
+       tV = FV(21),
+       qV = FV(54394),
+       AV = FV(2091),
+ ... (48 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L26-L36` → after: `L79-L308`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R79) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L79-L308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/274.js#L79-L308) · [Before (L26-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/274.js#L26-L36)

```diff
-         let {
-           counting: hk
-         } = kk;
-         const ck = null !== (Gk = null === (Qk = (0, Xk.h)(Uk.premiumCurrencyWalletStore, !1).data) || void 0 === Qk ? void 0 : Qk.balance) && void 0 !== Gk ? Gk : null,
-           xk = (0, gk.l)(gk.e, null !== ck && void 0 !== ck ? ck : 0, hk);
-         return (0, lk.jsx)("div", {
-           ref: mk,
-           className: "GemsBoughtWallet",
-           children: (0, lk.jsx)(Zk.f, {
-             className: "PremiumCurrencyAmountBalance",
-             amount: null === ck ? null : xk
+         (this.unsaved.moveTo(this.getState().accountId), this.unsaved.before.has(VV)) || this.unsaved.before.set(VV, null !== (FV = null === (kV = this.getState().data) || void 0 === kV ? void 0 : kV[VV]) && void 0 !== FV ? FV : {});
+         this.unsaved.slots.set(VV, GV), this.update((FV => FV.map(((FV, kV) => kV === VV ? GV : FV)))), this.sending || this.sendUnsaved()
+       }
+       clear(VV) {
+         this.save(VV, {})
+       }
+       async sendUnsaved() {
+         this.sending = !0;
+         let VV = !1;
+         for (; this.unsaved.slots.size > 0;) {
+           const FV = new Map(this.unsaved.slots);
+           let kV = this.getState().accountId;
+           try {
+             const VV = await fV.userContextManager.getCurrentUserContext();
+             if (kV = VV.whamm, this.unsaved.moveTo(VV.whamm), 0 === this.unsaved.slots.size) {
+               this.refresh();
+ ... (214 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L39-L42` → after: `L311-L319`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L311-L319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/274.js#L311-L319) · [Before (L39-L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/274.js#L39-L42)

```diff
-       })),
-       qk = 520,
-       Ck = 220,
-       Rk = 100;
+       })
+     }
+     var sV = FV(38945),
+       NV = FV(4634);
+ 
+     function zV(VV, GV) {
+       const FV = (0, jV.f)(VV, GV);
+       return void 0 === (null === FV || void 0 === FV ? void 0 : FV.colourGroup) ? null : `${FV.cosmeticPack}_${VV}_${FV.colourGroup}`
+     }
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L45-L50` → after: `L322-L327`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L322-L327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/274.js#L322-L327) · [Before (L45-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/274.js#L45-L50)

```diff
-       let Gk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
-       try {
-         const Qk = Jk.soundManager.play(kk, mk);
-         1 !== Gk && Qk.rate(Gk)
-       } catch (Qk) {
-         console.warn("[gems-bought] a sound failed to play", Qk)
+       const FV = new Set,
+         kV = new Set,
+         iV = new Set;
+       for (const lV of Object.keys(jV.d[VV])) {
+         const fV = zV(VV, lV);
+         null !== fV && ((0, NV.y)(VV, lV, GV) ? (kV.add(fV), (0, NV.C)((0, jV.f)(VV, lV).cosmeticPack, GV) || iV.add(fV)) : FV.add(fV))
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L55-L61` → after: `L379-L468`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R379) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L379-L468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/274.js#L379-L468) · [Before (L55-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/274.js#L55-L61)

```diff
-       const mk = kk.getBoundingClientRect();
-       if (0 === mk.width || 0 === mk.height) return !1;
-       for (const Gk of document.elementsFromPoint(mk.left + mk.width / 2, mk.top + mk.height / 2))
-         if (null === Gk.closest(".GemsBoughtScreen")) {
-           if (kk.contains(Gk)) return !0;
-           if (!Ik(Gk)) return !1
-         } return !1
+       let {
+         emotes: GV,
+         equippedEmoteIds: FV,
+         ownedPacks: kV,
+         onUpdateLoadout: iV,
+         onEmoteSelected: lV,
+         onEquipPreviewSkin: fV
+       } = VV;
+       const {
+         t: KV
+       } = (0, LV.D)(), dV = new Set(FV), XV = FV.length >= IV.j;
+       return (0, WV.jsxs)(WV.Fragment, {
+         children: [!1, (0, WV.jsxs)("div", {
+           className: "EmoteLoadoutSummary",
+           children: [(0, WV.jsx)("span", {
+             className: "EmoteLoadoutSummaryText SmallTextBold",
+ ... (74 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L63` → after: `L470`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R470) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/274.js#L470) · [Before (L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/274.js#L63)

```diff
-     const ik = .9;
+     var fG = FV(1649);
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L66-L71` → after: `L473-L516`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R473) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L473-L516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/274.js#L473-L516) · [Before (L66-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/274.js#L66-L71)

```diff
-       return !(kk instanceof HTMLImageElement || kk instanceof HTMLCanvasElement || kk instanceof HTMLVideoElement || kk instanceof HTMLIFrameElement || kk instanceof SVGElement) && [null, "::before", "::after"].every((mk => function(kk) {
-         var mk;
-         if ("none" !== kk.backgroundImage) return !1;
-         const Gk = null === (mk = /rgba?\(([^)]*)\)/.exec(kk.backgroundColor)) || void 0 === mk ? void 0 : mk[1].split(/[\s,/]+/).filter(Boolean)[3];
-         return "transparent" === kk.backgroundColor || void 0 !== Gk && Number(Gk) < ik
-       }(getComputedStyle(kk, mk))))
+       var GV;
+       let {
+         Ii: FV,
+         di: kV,
+         colourGroup: iV,
+         onPickColour: lV
+       } = VV;
+       const fV = null === (GV = (0, jV.e)(kV)) || void 0 === GV ? void 0 : GV[1].toString(),
+         KV = iV.colours.map(((VV, GV) => ({
+           colour: VV,
+           index: GV
+         }))).sort(((VV, GV) => VV.colour.order - GV.colour.order));
+       return (0, WV.jsxs)(fG.e, {
+         level: 3,
+         size: "medium",
+         surface: "panel",
+ ... (28 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L76-L81` → after: `L523`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R523) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/274.js#L523) · [Before (L76-L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/274.js#L76-L81)

```diff
-         flight: mk,
-         count: Gk,
-         total: hk,
-         endAfterMs: ck = Rk,
-         takeHeld: xk,
-         onDone: Hk
+         name: GV
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L83-L147` → after: `L525-L571`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R525) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L525-L571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/274.js#L525-L571) · [Before (L83-L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/274.js#L83-L147)

```diff
-       const Jk = (0, Qk.useRef)([]),
-         dk = (0, Qk.useRef)(Hk);
-       dk.current = Hk;
-       const jk = (0, Qk.useRef)(xk);
-       jk.current = xk;
-       const Mk = (0, Qk.useRef)(null);
-       return (0, Qk.useEffect)((() => {
-         if (null === mk) return;
-         const {
-           landing: kk,
-           fromX: Qk,
-           fromY: xk
-         } = mk, Hk = kk.getBoundingClientRect(), Zk = Hk.left + Hk.width / 2, nk = Hk.top + Hk.height / 2, ek = null === Mk.current;
-         Mk.current ??= jk.current();
-         const Xk = Mk.current > 0 ? Mk.current : hk,
-           Uk = Math.floor(Xk / Gk);
- ... (49 more removed lines; see GitHub link above)
+       const {
+         t: FV
+       } = (0, LV.D)(), {
+         clientEscMenuOptions: kV
+       } = (0, tV.l)(["clientEscMenuOptions"]), iV = kV.ownCosmeticsInFirstPerson;
+       return (0, WV.jsxs)("label", {
+         className: "CharCustomisationFirstPersonToggle",
+         children: [FV("general:showInFirstPerson"), (0, WV.jsx)(IG.e, {
+           checked: (0, yG.i)(iV, GV),
+           onChange: VV => {
+             tV.e.setClientEscMenuOptions({
+               ownCosmeticsInFirstPerson: {
+                 ...iV,
+                 [GV]: VV.target.checked
+               }
+             })
+ ... (31 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L149-L158` → after: `L573-L586`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R573) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L573-L586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/274.js#L573-L586) · [Before (L149-L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/274.js#L149-L158)

```diff
-       }), [mk, Gk, hk, ck]), (0, lk.jsx)(lk.Fragment, {
-         children: Array.from({
-           length: Gk
-         }, ((kk, mk) => (0, lk.jsx)("div", {
-           ref: kk => {
-             Jk.current[mk] = kk
-           },
-           className: "GemsBoughtFlyingGem",
-           children: (0, lk.jsx)(Zk.g, {})
-         }, mk)))
+       } = VV;
+       const {
+         t: kV
+       } = (0, LV.D)();
+       return (0, WV.jsxs)(oV.M, {
+         className: "CharCustomisationGet",
+         onClick: () => {
+           (0, XG.h)(FV, "triedOnGet")
+         },
+         children: [(0, WV.jsx)(aV.e, {
+           name: "store"
+         }), "characters" === GV ? kV("homePage:getPack", {
+           name: (0, MG.d)(FV)
+         }) : kV(LG[GV])]
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L161-L234` → after: `L589-L599`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R589) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L589-L599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/274.js#L589-L599) · [Before (L161-L234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/274.js#L161-L234)

```diff
-     var vk = Gk(4777);
-     const Sk = 2600,
-       uk = 1900,
-       Dk = 260,
-       ak = 600,
-       wk = 600,
-       Ek = 600,
-       Yk = new Set(["Escape", "Enter", " "]),
-       Ok = 240,
-       Kk = 250,
-       bk = 580,
-       tk = 920,
-       Bk = 1200,
-       Nk = [
-         [-90, 1],
-         [-150, .9],
- ... (58 more removed lines; see GitHub link above)
+     var RG = FV(4642);
+ 
+     function eG(VV) {
+       let {
+         locked: GV,
+         children: FV
+       } = VV;
+       return GV ? (0, WV.jsx)(gG, {
+         children: FV
+       }) : FV
+     }
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L239` → after: `L604`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R604) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/274.js#L604) · [Before (L239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/274.js#L239)

```diff
-         bought: Gk
+         children: FV
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L243-L254` → after: `L608-L667`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R608) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L608-L667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/274.js#L608-L667) · [Before (L243-L254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/274.js#L243-L254)

```diff
-       } = (0, xk.F)(), [Xk, Uk] = (0, Qk.useState)("load"), [qk, Ck] = (0, Qk.useState)(null), [Rk, ik] = (0, Qk.useState)(!1), [Ik] = (0, Qk.useState)(Hk.c), Vk = (0, Qk.useRef)(null), zk = (0, Qk.useRef)(null), Ak = (0, Qk.useRef)(Xk);
-       Ak.current = Xk;
-       const yk = null !== (mk = Wk[Gk.tier]) && void 0 !== mk ? mk : Wk[0],
-         Fk = Mk.c[Gk.tier],
-         fk = Gk.bonus > 0 && null !== Gk.bonusTrack,
-         [rk, sk] = (0, Qk.useState)(Ik);
-       (0, nk.h)(rk ? "unseen" : null), (0, Qk.useEffect)((() => {
-         const kk = setTimeout((() => {
-           sk(!0)
-         }), Kk + 100);
-         return () => {
-           clearTimeout(kk)
+       } = (0, LV.D)(), {
+         userContext: iV
+       } = (0, lV.e)(), fV = null !== (GV = iV.dailyDrop) && void 0 !== GV && GV.hidden ? kV("dailyDrop:lockedFromHidden") : kV("dailyDrop:lockedFrom");
+       return (0, WV.jsx)(iG.i, {
+         tooltipInner: (0, WV.jsx)(WV.Fragment, {
+           children: fV
+         }),
+         children: FV
+       })
+     }
+     var YG = FV(39244);
+     const wG = (0, kV.memo)((function(VV) {
+       var GV, FV, KV, CV, UV, JV;
+       let {
+         sections: EV,
+         jump: uV,
+ ... (44 more added lines; see GitHub link above)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L256-L259` → after: `L669-L735`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R669) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L669-L735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/274.js#L669-L735) · [Before (L256-L259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/274.js#L256-L259)

```diff
-       }), []);
-       const km = !Ik && void 0 !== Gk.heldInWallet,
-         mm = (0, Qk.useRef)(null),
-         [Gm, Qm] = (0, Qk.useState)(!1);
+ 
+         function RV() {
+           if (null !== dV.current) return;
+           const GV = lV.current;
+           fV.current = GV.scrollTop;
+           const kV = GV.getBoundingClientRect().top,
+             iV = GV.scrollTop + GV.clientHeight >= GV.scrollHeight - 2;
+           let KV = VV[0];
+           for (const FV of VV) {
+             const VV = yV.current.get(FV);
+             VV && (iV || VV.getBoundingClientRect().top <= kV + 48) && (KV = FV)
+           }
+           KV !== IV.current && (IV.current = KV, FV(KV))
+         }
+         return (0, kV.useEffect)((() => {
+           if (GG) return;
+ ... (51 more added lines; see GitHub link above)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L263-L279` → after: `L747-L758`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R747) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L747-L758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/274.js#L747-L758) · [Before (L263-L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/274.js#L263-L279)

```diff
-         let mk = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
-         if ("show" !== Ak.current) return;
-         const Gk = km ? function() {
-           for (const kk of gk.i.getLandings(gk.e))
-             if (Lk(kk)) return kk;
-           return null
-         }() : null;
-         if (km && null === Gk && null === mm.current && !mk) return ik(!0), void setTimeout((() => {
-           Hm.current(!0)
-         }));
-         const Qk = null !== Gk && void 0 !== Gk ? Gk : km ? mm.current : null,
-           hk = null === (kk = Vk.current) || void 0 === kk ? void 0 : kk.getBoundingClientRect();
-         null !== Qk && void 0 !== hk ? (Qm(null === Gk), Ck({
-           landing: Qk,
-           fromX: hk.left + hk.width / 2,
-           fromY: hk.top + hk.height / 2
- ... (1 more removed lines; see GitHub link above)
+         OG.current = {
+           ...OG.current,
+           [VV]: GV
+         }, FG(), FV && (0, sV.e)(HV, [
+           [VV, GV]
+         ]);
+         const iV = (0, jV.e)(GV),
+           lV = zV(VV, GV);
+         iV && null !== lV && MG((VV => ({
+           ...VV,
+           [lV]: parseInt(iV[1])
+         }))), null !== (kV = qG.current) && void 0 !== kV && kV.isReady() && qG.current.updateCosmetic(VV, GV)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L282-L284` → after: `L761-L767`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R761) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L761-L767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/274.js#L761-L767) · [Before (L282-L284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/274.js#L282-L284)

```diff
-       function cm() {
-         const kk = zk.current;
-         "fly" === Ak.current ? (0, ek.g)(Gk) : "show" === Ak.current && null !== kk && performance.now() - kk >= Ek && hm()
+       function EG(VV) {
+         IG((GV => {
+           const FV = {
+             ...GV
+           };
+           return delete FV[VV], FV
+         }))
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L286-L335` → after: `L769-L780`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R769) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L769-L780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/274.js#L769-L780) · [Before (L286-L335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/274.js#L286-L335)

```diff
-       const xm = (0, Qk.useRef)(cm);
-       xm.current = cm;
-       const Hm = (0, Qk.useRef)(hm);
-       Hm.current = hm, (0, Qk.useEffect)((() => {
-         const kk = document.activeElement;
-         kk instanceof HTMLElement && !kk.matches("input, textarea, [contenteditable]") && kk.blur();
-         const mk = kk => {
-           (Yk.has(kk.key) || "Tab" === kk.key) && (kk.preventDefault(), kk.stopImmediatePropagation(), Yk.has(kk.key) && !kk.repeat && xm.current())
-         };
-         return window.addEventListener("keydown", mk, {
-           capture: !0
-         }), () => {
-           window.removeEventListener("keydown", mk, {
-             capture: !0
-           })
-         }
- ... (34 more removed lines; see GitHub link above)
+ 
+       function uG(VV) {
+         Object.keys(fG).length > 0 && IG({});
+         const GV = (0, NV.l)(VV, OG.current, rG, WG);
+         for (const [FV, kV] of GV) JG(FV, kV, !1);
+         GV.length > 0 && (0, sV.e)(HV, GV)
+       }(0, wV.c)("cosmeticsUpdated", (VV => {
+         let GV = !1;
+         for (const {
+             local: FV,
+             Ii: kV,
+             di: iV
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L338-L344` → after: `L786-L790`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R786) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L786-L790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/274.js#L786-L790) · [Before (L338-L344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/274.js#L338-L344)

```diff
-         if ("exit" === Xk) {
-           const kk = setTimeout((() => {
-             (0, ek.g)(Gk)
-           }), Ik ? 0 : Dk);
-           return () => {
-             clearTimeout(kk)
-           }
+         GV && (tG.current = !0)
+       })), (0, kV.useEffect)((() => {
+         if (!QV) {
+           for (const [VV, GV] of Object.entries(HV.getPlayerCosmetics())) JG(VV, GV, !1);
+           FG()
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L346-L373` → after: `L792-L860`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R792) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L792-L860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/274.js#L792-L860) · [Before (L346-L373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/274.js#L346-L373)

```diff
-       }), [Xk, yk, fk, Gk, Ik, km]);
-       const Zm = Gk.amount + Gk.bonus;
-       return (0, lk.jsx)(dk.b, {
-         className: "GemsBoughtScreen",
-         close: cm,
-         togglePointerLock: !0,
-         forcePointerUnlock: !0,
-         globallyUniqueKey: "gemsBought",
-         closeOnPressBackground: !1,
-         escDoesExit: !1,
-         children: (0, lk.jsxs)("div", {
-           className: ck()("GemsBought", `GemsBought_${Xk}`, `GemsBought_tier${Gk.tier}`, {
-             GemsBoughtBig: yk.big,
-             GemsBoughtOwnWallet: Gm
-           }),
-           style: {
- ... (12 more removed lines; see GitHub link above)
+       }), [QV]), (0, kV.useEffect)((() => () => {
+         UG()
+       }), []);
+       const rG = HV.getOwnedCosmeticPacks(),
+         ZG = (0, RG.d)(HV.dailyDrop, rG),
+         WG = (VV, GV) => (0, RG.e)(ZG, VV, GV),
+         vG = (0, BV.usePurchasesAllowed)(),
+         SG = (0, kV.useMemo)((() => {
+           const VV = new Map;
+           for (const GV of EV) "characters" !== GV && VV.set(GV, VG(GV, rG, vG, XG));
+           return VV
+         }), [EV, rG, vG, XG]),
+         PG = HV.getPlayerRanks(),
+         HG = HV === fV.NULL_USER_CONTEXT ? "" : HV.getPlayerName(),
+         nG = null !== (UV = null !== (JV = fG.nameColour) && void 0 !== JV ? JV : HV.getPlayerCosmetics().nameColour) && void 0 !== UV ? UV : dV.e,
+         xG = (0, kV.useMemo)((() => ({
+ ... (53 more added lines; see GitHub link above)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L375-L394` → after: `L862-L965`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R862) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L862-L965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/274.js#L862-L965) · [Before (L375-L394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/274.js#L375-L394)

```diff
-           }), (0, lk.jsxs)("div", {
-             className: "GemsBoughtStage",
-             children: [(0, lk.jsx)("div", {
-               className: "GemsBoughtRays"
-             }), (0, lk.jsx)("div", {
-               className: "GemsBoughtGlow"
-             }), (0, lk.jsx)("div", {
-               className: "GemsBoughtRing"
-             }), yk.big && (0, lk.jsx)("div", {
-               className: "GemsBoughtRing GemsBoughtRingSecond"
-             }), (0, lk.jsx)("div", {
-               className: "GemsBoughtShards",
-               children: Nk.slice(0, yk.shards).map(((kk, mk) => {
-                 let [Gk, Qk] = kk;
-                 return (0, lk.jsx)("div", {
-                   className: "GemsBoughtShard",
- ... (4 more removed lines; see GitHub link above)
+             return "nameColour" !== VV || (0, SV.Pc)(FV, GV) ? [] : [XV.s.rank]
+           }(VV, GV, PG),
+           MV = 0 === IV.length;
+         return (0, WV.jsx)(eG, {
+           locked: fV,
+           children: (0, WV.jsxs)("div", {
+             "data-pad-focusable": !0,
+             className: yV()("CharCustomPartWrapper", {
+               SelectedCharCustomPartWrapper: kV && !iV,
+               TryingOnCharCustomPartWrapper: iV,
+               DisabledCharCustomPartWrapper: !MV,
+               CharCustomPartWrapperProfileEffect: "profileEffect" === VV
+             }),
+             onClick: () => {
+               if (!MV) return FV = {
+                 Ii: VV,
+ ... (88 more added lines; see GitHub link above)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L396-L397` → after: `L967-L987`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R967) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L967-L987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/274.js#L967-L987) · [Before (L396-L397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/274.js#L396-L397)

```diff
-                   children: (0, lk.jsx)(Zk.g, {})
-                 }, mk)
+                   children: [(0, WV.jsx)("div", {
+                     className: "CharacterPresetCardPreview",
+                     style: {
+                       backgroundImage: `url(${(0,pV.i)(GV)})`
+                     }
+                   }), KV && (0, WV.jsx)(aV.e, {
+                     name: "lock",
+                     className: "LockedCosmeticIcon"
+                   })]
+                 })
+               }, GV)
+             }))
+           }), sG.map((VV => {
+             let [GV, {
+               cosmetics: FV
+             }] = VV;
+ ... (5 more added lines; see GitHub link above)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L399-L406` → after: `L989-L1020`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R989) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L989-L1020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/274.js#L989-L1020) · [Before (L399-L406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/274.js#L399-L406)

```diff
-             }), (0, lk.jsx)("div", {
-               className: "GemsBoughtPileDrop",
-               children: (0, lk.jsx)("img", {
-                 ref: Vk,
-                 className: "GemsBoughtPile",
-                 src: Fk,
-                 alt: "",
-                 draggable: !1
+             }, GV)
+           }))]
+         })
+       }
+ 
+       function iF(VV) {
+         return (0, WV.jsxs)(WV.Fragment, {
+           children: [("cape" === VV || "nameColour" === VV) && !(0, XV.d)(PG) && (0, WV.jsxs)("div", {
+             className: "CharCustomisationBodyHeader",
+             children: [(0, WV.jsx)(OV.h, {}), PV((0, OV.q)(Date.now()).unlockWithKey), vG && (0, WV.jsx)(oV.h, {
+               onClick: () => {
+                 nV()
+               },
+               children: PV("general:getItNow")
+             })]
+           }), "characters" === VV && kF(), "emote" === VV && (0, WV.jsx)(lG, {
+ ... (16 more added lines; see GitHub link above)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L409-L425` → after: `L1042-L1053`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R1042) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L1042-L1053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/274.js#L1042-L1053) · [Before (L409-L425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/274.js#L409-L425)

```diff
-           }), (0, lk.jsxs)("div", {
-             className: "GemsBoughtText",
-             children: [(0, lk.jsx)("div", {
-               className: "GemsBoughtTitle SmallTextBold",
-               children: hk("gemsBought:title")
-             }), (0, lk.jsxs)("div", {
-               className: "GemsBoughtAmount",
-               children: [(0, lk.jsx)("div", {
-                 className: "GemsBoughtAmountFlash"
-               }), (0, lk.jsx)(Zk.g, {}), (0, lk.jsx)("span", {
-                 children: Gk.amount.toLocaleString()
-               })]
-             }), (0, lk.jsx)("div", {
-               className: "GemsBoughtName SmallTextBold",
-               children: hk("gemsBought:superGems")
-             }), fk && (0, lk.jsx)("div", {
- ... (1 more removed lines; see GitHub link above)
+           }))]
+         });
+         var GV
+       }
+       return (0, WV.jsx)("div", {
+         className: "CharCustomisationBody",
+         children: (0, WV.jsxs)("div", {
+           className: "CharCustomisationBodyInner",
+           children: [(0, WV.jsxs)("div", {
+             className: "CharCustomisationPreviewColumn",
+             children: [BG && (0, WV.jsx)("div", {
+               className: "CharCustomisationPreview CharCustomisationPreviewFallback",
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L427-L432` → after: `L1055-L1058`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R1055) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L1055-L1058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/274.js#L1055-L1058) · [Before (L427-L432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/274.js#L427-L432)

```diff
-                 track: Gk.bonusTrack,
-                 compact: !0,
-                 kicker: hk("seasonPass:title"),
-                 name: hk("superGemBonuses:bonus", {
-                   bonus: Gk.bonus.toLocaleString()
-                 })
+                 cosmetics: {
+                   ...OG.current,
+                   ...fG
+                 }
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L434-L436` → after: `L1060`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R1060) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L1060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/274.js#L1060) · [Before (L434-L436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/274.js#L434-L436)

```diff
-             })]
-           }), km && (Rk || null !== qk) && (0, lk.jsxs)(lk.Fragment, {
-             children: [(0, lk.jsx)(pk, {
+             }), !BG && (0, WV.jsx)(qV.CharacterPreview, {
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L438-L446` → after: `L1062-L1080`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R1062) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L1062-L1080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/274.js#L1062-L1080) · [Before (L438-L446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/274.js#L438-L446)

```diff
-               counting: Gm
-             }), (0, lk.jsx)(Tk, {
-               flight: qk,
-               count: yk.walletGems,
-               total: Zm,
-               endAfterMs: Gm ? ak : void 0,
-               takeHeld: () => (0, ek.y)(Gk),
-               onDone: () => {
-                 Gm ? Uk("exit") : (0, ek.g)(Gk)
+               forcedCosmetics: fG,
+               Qd: wG.id,
+               emotePlaySeq: wG.seq,
+               nametag: xG,
+               OF: !0,
+               loadingOutfit: HV.getPlayerCosmetics(),
+               onReady: () => {
+                 for (const VV of IV.p) JG(VV, OG.current[VV], !1)
+               },
+               onDrawn: () => {},
+               onSetupFailed: () => {
+                 mG(!0)
+               }
+             }), null !== QG && (0, WV.jsx)(KG, {
+               Ii: QG.Ii,
+               di: QG.di,
+ ... (3 more added lines; see GitHub link above)
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L449-L454` → after: `L1088-L1110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R1088) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L1088-L1110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/274.js#L1088-L1110) · [Before (L449-L454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/274.js#L449-L454)

```diff
-           }), (0, lk.jsx)("button", {
-             type: "button",
-             className: "GemsBoughtTap",
-             "data-pad-default-focus": !0,
-             "aria-label": hk("gemsBought:tapToContinue"),
-             onClick: cm
+           }), (0, WV.jsx)("div", {
+             ref: AG,
+             className: "CharCustomisPartSelectorWrapper",
+             ...TG,
+             children: EV.map((VV => {
+               const GV = (0, yG.e)(VV, OG.current);
+               return (0, WV.jsxs)("section", {
+                 ref: pG(VV),
+                 className: yV()("CharCustomisationSection", {
+                   CharCustomisationSectionPending: !cG(VV)
+                 }),
+                 children: [(0, WV.jsxs)("h3", {
+                   className: yV()("CharCustomisationSectionHeading SmallTextBold", {
+                     CharCustomisationSectionHeadingSwitch: null !== GV
+                   }),
+                   children: [(0, WV.jsx)(aV.e, {
+ ... (7 more added lines; see GitHub link above)
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L458` → after: `L1114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R1114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L1114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/274.js#L1114) · [Before (L458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/274.js#L458)

```diff
-     }
+     }))
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L460-L463` → after: `L1116-L1119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R1116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L1116-L1119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/274.js#L1116-L1119) · [Before (L460-L463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/274.js#L460-L463)

```diff
-   38836: (kk, mk, Gk) => {
-     Gk.r(mk), Gk.d(mk, {
-       soundManager: () => gk,
-       soundVolumes: () => Xk
+   38945: (VV, GV, FV) => {
+     FV.d(GV, {
+       e: () => KV,
+       i: () => fV
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L465-L514` → after: `L1121-L1125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R1121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L1121-L1125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/274.js#L1121-L1125) · [Before (L465-L514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/274.js#L465-L514)

```diff
-     var Qk = Gk(13480),
-       hk = Gk(7847),
-       ck = Gk(13473),
-       xk = Gk(38839),
-       Hk = Gk(38873),
-       Jk = Gk(27),
-       dk = Gk(19),
-       Zk = Gk(38841),
-       jk = Gk(38843),
-       Mk = Gk(38849),
-       nk = Gk(38858),
-       ek = Gk(38871);
-     const Xk = {
-       gunHeadshot: .96,
-       bulletShellBounce: .18,
-       firstPersonReload: .24,
- ... (34 more removed lines; see GitHub link above)
+     var kV = FV(2645),
+       iV = FV(2019);
+     const lV = new class {
+       constructor() {
+         this.pending = new Map, this.userContext = null, this.timer = null, this.lastSentAt = -1 / 0, this.watchingVisibility = !1, this.inFlight = Promise.resolve(!0), this.sendsInFlight = 0, this.heldWaiters = [], this.sends = 0, this.latestSend = new Map, this.unsaved = new Ma … [truncated]
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L516-L517` → after: `L1127-L1136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R1127) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L1127-L1136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/274.js#L1127-L1136) · [Before (L516-L517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/274.js#L516-L517)

```diff
-       liveHowl() {
-         return this._unloaded ? null : this._howl
+       save(VV, GV) {
+         VV !== this.userContext && (this.sendHeld(), this.latestSend.clear(), this.unsaved.clear()), this.userContext = VV;
+         for (const [kV, iV] of GV) this.pending.set(kV, iV);
+         if (null !== this.timer) return;
+         const FV = this.lastSentAt + 1100 - Date.now();
+         FV <= 0 ? this.send(VV) : (this.timer = setTimeout((() => {
+           this.sendHeld()
+         }), FV), this.watchingVisibility || (this.watchingVisibility = !0, document.addEventListener("visibilitychange", (() => {
+           "hidden" === document.visibilityState && this.sendHeld()
+         }))))
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L519-L520` → after: `L1138-L1139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R1138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L1138-L1139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/274.js#L1138-L1139) · [Before (L519-L520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/274.js#L519-L520)

```diff
-       loaded() {
-         return "loaded" === this._howl.state()
+       sendHeld() {
+         null !== this.timer && null !== this.userContext && (clearTimeout(this.timer), this.timer = null, this.send(this.userContext))
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L522-L524` → after: `L1141-L1169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R1141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L1141-L1169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/274.js#L1141-L1169) · [Before (L522-L524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/274.js#L522-L524)

```diff
-       unloadOnceIdle() {
-         (0, ck.g)(this._howl, (() => {
-           this._unloaded = !0
+       send(VV) {
+         const GV = Array.from(this.pending, (VV => {
+           let [GV, FV] = VV;
+           return {
+             Ii: GV,
+             di: FV
+           }
+         }));
+         this.pending.clear(), this.lastSentAt = Date.now();
+         const FV = ++this.sends;
+         for (const {
+             Ii: iV
+           }
+           of GV) this.latestSend.set(iV, FV);
+         const kV = VV => {
+             for (const {
+ ... (13 more added lines; see GitHub link above)
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L527-L528` → after: `L1172-L1173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R1172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L1172-L1173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/274.js#L1172-L1173) · [Before (L527-L528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/274.js#L527-L528)

```diff
-       setGlobalVolume(kk) {
-         this._volumeMultiplier.setMultiplierType("globalVolume", kk), this._howl.volume(kk)
+       get sendCount() {
+         return this.sends
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L530-L535` → after: `L1175-L1176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R1175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L1175-L1176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/274.js#L1175-L1176) · [Before (L530-L535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/274.js#L530-L535)

```diff
-     }
-     const gk = new class {
-       constructor() {
-         this.stereoSounds = {}, this.idlePreloads = new Set, this.idlePreloadGeneration = 0, Jk.l.subscribe("appManagerUpdated|soundVolume", (kk => {
-           for (const mk of Object.values(this.stereoSounds)) mk.setGlobalVolume(kk)
-         }))
+       failedSince(VV) {
+         return [...this.unsaved.values()].some((GV => GV > VV))
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L537-L539` → after: `L1178-L1181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R1178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L1178-L1181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/274.js#L1178-L1181) · [Before (L537-L539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/274.js#L537-L539)

```diff
-       play(kk, mk) {
-         const Gk = this.loadSound(this.stereoSounds, kk).play();
-         return Gk.setRelativeVolume(mk), Gk
+       whenSaved() {
+         return null === this.timer ? this.inFlight : new Promise((VV => {
+           this.heldWaiters.push(VV)
+         }))
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L541-L544` → after: `L1183-L1191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R1183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L1183-L1191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/274.js#L1183-L1191) · [Before (L541-L544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/274.js#L541-L544)

```diff
-       preload(kk) {
-         const mk = (0, Qk.n)(kk) ? [kk] : (0, Qk.s)(kk);
-         if (0 === mk.length) throw new Error(`Invalid sound name ${kk} (no sound has it or starts with it)`);
-         for (const Gk of mk) this.loadSound(this.stereoSounds, Gk)
+     };
+ 
+     function fV() {
+       const VV = lV.sendCount;
+       return {
+         whenSaved: async () => {
+           const GV = await lV.whenSaved();
+           return lV.failedSince(VV) ? "failed" : GV ? "saved" : "unsaved"
+         }
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L546-L561` → after: `L1193-L1201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R1193) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L1193-L1201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/274.js#L1193-L1201) · [Before (L546-L561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/274.js#L546-L561)

```diff
-       preloadAtIdle(kk) {
-         let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Mk.f;
-         const Gk = kk.filter((kk => !this.idlePreloads.has(kk)));
-         for (const hk of Gk) this.idlePreloads.add(hk);
-         const Qk = this.idlePreloadGeneration;
-         (0, jk.d)(Gk, {
-           ...mk,
-           Nm: () => Qk !== this.idlePreloadGeneration,
-           fetchFile: kk => {
-             this.idlePreloads.delete(kk);
-             try {
-               return this.preload(kk), Promise.resolve()
-             } catch (mk) {
-               return Promise.reject(mk)
-             }
-           }
+     }
+ 
+     function KV(VV, GV) {
+       for (const [FV, kV] of GV) VV.setPlayerCosmetics(FV, kV);
+       if (null === kV.gameBridge.latest("connectedGame").websocketUrl) lV.save(VV, GV);
+       else
+         for (const [FV, iV] of GV) kV.gameBridge.send("updateMyCosmetic", {
+           Ii: FV,
+           di: iV
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L563-L564` → after: `L1203-L1232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R1203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L1203-L1232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/274.js#L1203-L1232) · [Before (L563-L564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/274.js#L563-L564)

```diff
-       }
-       loadSound(kk, mk) {
+     }
+   },
+   39244: (VV, GV, FV) => {
+     FV.d(GV, {
+       e: () => XV,
+       i: () => RV,
+       l: () => eV
+     });
+     var kV = FV(76),
+       iV = FV(481),
+       lV = FV(21),
+       fV = FV(1428),
+       KV = FV(4634),
+       yV = FV(4642),
+       IV = FV(27);
+     let dV = null;
+ ... (14 more added lines; see GitHub link above)
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L566-L583` → after: `L1234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R1234) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L1234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/274.js#L1234) · [Before (L566-L583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/274.js#L566-L583)

```diff
-         if (Gk) return Gk;
-         const hk = this.makeSound(kk, mk);
-         for (const xk of null !== (ck = (0, Qk.o)(mk)) && void 0 !== ck ? ck : []) {
-           var ck;
-           kk[xk] || this.makeSound(kk, xk)
-         }
-         return hk
-       }
-       makeSound(kk, mk) {
-         (0, nk.e)(mk);
-         const Gk = new Uk(mk, dk.b.get("soundVolume"));
-         return kk[mk] = Gk, Gk
-       }
-       freeSoundsAfterGame() {
-         (0, ek.e)(), this.idlePreloadGeneration++, this.idlePreloads.clear(), this.freeSounds()
-       }
- ... (2 more removed lines; see GitHub link above)
+         void 0 !== iV && GV(kV, iV) && (FV[kV] = iV)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/275.js` (n07lhx.7a0e17e6 → teh2lt.de3f7299)

- **File**: `bundles/preprod.bloxd.io/chunks/js/275.js` (10 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896)

#### 1. `bundles/preprod.bloxd.io/chunks/js/275.js` (Changed code · before: `L4-L7` → after: `L4-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896) · [After (L4-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/275.js#L4-L8) · [Before (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/275.js#L4-L7)

```diff
-   38836: (kk, mk, Gk) => {
-     Gk.r(mk), Gk.d(mk, {
-       soundManager: () => gk,
-       soundVolumes: () => Xk
+   39447: (VV, GV, FV) => {
+     FV.d(GV, {
+       b: () => oV,
+       e: () => OV,
+       i: () => wV
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/275.js` (Changed code · before: `L9-L20` → after: `L10-L314`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896) · [After (L10-L314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/275.js#L10-L314) · [Before (L9-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/275.js#L9-L20)

```diff
-     var Qk = Gk(13480),
-       hk = Gk(7847),
-       ck = Gk(13473),
-       xk = Gk(38839),
-       Hk = Gk(38873),
-       Jk = Gk(27),
-       dk = Gk(19),
-       Zk = Gk(38841),
-       jk = Gk(38843),
-       Mk = Gk(38849),
-       nk = Gk(38858),
-       ek = Gk(38871);
+     var kV = FV(1414),
+       iV = FV.n(kV),
+       lV = FV(2102),
+       fV = FV(430),
+       KV = FV(4198),
+       yV = FV(1565),
+       IV = FV(2727),
+       dV = FV(1979),
+       XV = FV(2841),
+       MV = FV(3249),
+       LV = FV(3329),
+       jV = FV(4748),
+       RV = FV(3993),
+       eV = FV(4955),
+       gV = FV(5356),
+       YV = FV(1444);
+ ... (289 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/275.js` (Changed code · before: `L22-L26` → after: `L316-L320`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896R316) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896) · [After (L316-L320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/275.js#L316-L320) · [Before (L22-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/275.js#L22-L26)

```diff
-       gunHeadshot: .96,
-       bulletShellBounce: .18,
-       firstPersonReload: .24,
-       thirdPersonReload: .08,
-       gunShot: .4
+       held: "gift",
+       claimed: "check",
+       claimable: "gift",
+       needsHyper: "lock",
+       locked: "lock"
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/275.js` (Changed code · before: `L28-L41` → after: `L322-L462`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896R322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896) · [After (L322-L462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/275.js#L322-L462) · [Before (L28-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/275.js#L28-L41)

```diff
-     class Uk {
-       constructor(kk, mk) {
-         this._howl = void 0, this._volumeMultiplier = void 0, this._unloaded = !1, this._volumeMultiplier = new Hk.g, this._volumeMultiplier.setMultiplierType("globalVolume", mk), this._howl = (0, xk.countDecodesAs)(new hk.Howl({
-           src: [...(0, Qk.q)(kk).src],
-           pool: 15
-         }), "sound")
-       }
-       play() {
-         const kk = this._howl.play(ck.c);
-         (0, ck.e)(this._howl, this._volumeMultiplier.getTotalMultipliedVal(), kk);
-         const mk = {
-           stop: () => {
-             var Gk;
-             return null === (Gk = this.liveHowl()) || void 0 === Gk || Gk.stop(kk), mk
+ 
+     function xV(VV) {
+       var GV;
+       let {
+         reward: FV,
+         rewardKey: iV,
+         confirmedSkipPrice: KV
+       } = VV;
+       const {
+         t: yV,
+         selectedLanguage: dV
+       } = (0, IV.D)(), {
+         userContext: gV
+       } = (0, wV.e)(), oV = (0, LV.d)("listen"), qV = "loaded" === oV.status ? oV.view : null, AV = (0, XV.C)(FV), TV = (0, kV.useMemo)((() => null === AV ? (0, XV.u)(FV) : null), [FV, AV]), {
+         tier: cV,
+         track: pV
+ ... (125 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/275.js` (Changed code · before: `L43-L45` → after: `L464-L465`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896R464) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896) · [After (L464-L465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/275.js#L464-L465) · [Before (L43-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/275.js#L43-L45)

```diff
-           fade: (Gk, Qk, hk) => {
-             var ck;
-             return null === (ck = this.liveHowl()) || void 0 === ck || ck.fade(Gk, Qk, hk, kk), mk
+           onDrawn: () => {
+             null !== XV && yV(XV)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/275.js` (Changed code · before: `L47-L55` → after: `L467-L468`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896R467) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896) · [After (L467-L468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/275.js#L467-L468) · [Before (L47-L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/275.js#L47-L55)

```diff
-           rate: Gk => {
-             var Qk;
-             return null === (Qk = this.liveHowl()) || void 0 === Qk || Qk.rate(Gk, kk), mk
-           },
-           setRelativeVolume: Gk => {
-             if (Gk > 1) throw new Error("Volume should be <= 1");
-             const Qk = dk.b.get("soundOnFromAd") ? Gk : 0,
-               hk = this.liveHowl();
-             return hk && (0, ck.e)(hk, Math.min(1, Qk * this._volumeMultiplier.getTotalMultipliedVal()), kk), mk
+           onSetupFailed: () => {
+             dV(!0)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/275.js` (Changed code · before: `L57-L74` → after: `L470-L524`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896R470) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896) · [After (L470-L524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/275.js#L470-L524) · [Before (L57-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/275.js#L57-L74)

```diff
-         };
-         return mk
-       }
-       liveHowl() {
-         return this._unloaded ? null : this._howl
-       }
-       loaded() {
-         return "loaded" === this._howl.state()
-       }
-       unloadOnceIdle() {
-         (0, ck.g)(this._howl, (() => {
-           this._unloaded = !0
-         }))
-       }
-       setGlobalVolume(kk) {
-         this._volumeMultiplier.setMultiplierType("globalVolume", kk), this._howl.volume(kk)
- ... (2 more removed lines; see GitHub link above)
+         })
+       })
+     }
+   },
+   39442: (VV, GV, FV) => {
+     FV.d(GV, {
+       c: () => dV,
+       d: () => XV
+     });
+     FV(5364);
+     var kV = FV(1996),
+       iV = FV(4713),
+       lV = FV(5167),
+       fV = FV(5387),
+       KV = FV(4784),
+       yV = FV(5232),
+ ... (39 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/275.js` (Changed code · before: `L77-L78` → after: `L527-L571`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896R527) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896) · [After (L527-L571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/275.js#L527-L571) · [Before (L77-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/275.js#L77-L78)

```diff
-         this.stereoSounds = {}, this.idlePreloads = new Set, this.idlePreloadGeneration = 0, Jk.l.subscribe("appManagerUpdated|soundVolume", (kk => {
-           for (const mk of Object.values(this.stereoSounds)) mk.setGlobalVolume(kk)
+         this.pending = new Map, this.userContext = null, this.timer = null, this.lastSentAt = -1 / 0, this.watchingVisibility = !1, this.inFlight = Promise.resolve(!0), this.sendsInFlight = 0, this.heldWaiters = [], this.sends = 0, this.latestSend = new Map, this.unsaved = new Ma … [truncated]
+       }
+       save(VV, GV) {
+         VV !== this.userContext && (this.sendHeld(), this.latestSend.clear(), this.unsaved.clear()), this.userContext = VV;
+         for (const [kV, iV] of GV) this.pending.set(kV, iV);
+         if (null !== this.timer) return;
+         const FV = this.lastSentAt + 1100 - Date.now();
+         FV <= 0 ? this.send(VV) : (this.timer = setTimeout((() => {
+           this.sendHeld()
+         }), FV), this.watchingVisibility || (this.watchingVisibility = !0, document.addEventListener("visibilitychange", (() => {
+           "hidden" === document.visibilityState && this.sendHeld()
+         }))))
+       }
+       sendHeld() {
+         null !== this.timer && null !== this.userContext && (clearTimeout(this.timer), this.timer = null, this.send(this.userContext))
+       }
+ ... (29 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/275.js` (Changed code · before: `L81-L105` → after: `L574-L603`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896R574) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896) · [After (L574-L603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/275.js#L574-L603) · [Before (L81-L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/275.js#L81-L105)

```diff
-       play(kk, mk) {
-         const Gk = this.loadSound(this.stereoSounds, kk).play();
-         return Gk.setRelativeVolume(mk), Gk
-       }
-       preload(kk) {
-         const mk = (0, Qk.n)(kk) ? [kk] : (0, Qk.s)(kk);
-         if (0 === mk.length) throw new Error(`Invalid sound name ${kk} (no sound has it or starts with it)`);
-         for (const Gk of mk) this.loadSound(this.stereoSounds, Gk)
-       }
-       preloadAtIdle(kk) {
-         let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Mk.f;
-         const Gk = kk.filter((kk => !this.idlePreloads.has(kk)));
-         for (const hk of Gk) this.idlePreloads.add(hk);
-         const Qk = this.idlePreloadGeneration;
-         (0, jk.d)(Gk, {
-           ...mk,
- ... (9 more removed lines; see GitHub link above)
+       get sendCount() {
+         return this.sends
+       }
+       failedSince(VV) {
+         return [...this.unsaved.values()].some((GV => GV > VV))
+       }
+       whenSaved() {
+         return null === this.timer ? this.inFlight : new Promise((VV => {
+           this.heldWaiters.push(VV)
+         }))
+       }
+     };
+ 
+     function fV() {
+       const VV = lV.sendCount;
+       return {
+ ... (14 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/275.js` (Changed code · before: `L107-L130` → after: `L605-L608`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896R605) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896) · [After (L605-L608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/275.js#L605-L608) · [Before (L107-L130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/275.js#L107-L130)

```diff
-       }
-       loadSound(kk, mk) {
-         const Gk = kk[mk];
-         if (Gk) return Gk;
-         const hk = this.makeSound(kk, mk);
-         for (const xk of null !== (ck = (0, Qk.o)(mk)) && void 0 !== ck ? ck : []) {
-           var ck;
-           kk[xk] || this.makeSound(kk, xk)
-         }
-         return hk
-       }
-       makeSound(kk, mk) {
-         (0, nk.e)(mk);
-         const Gk = new Uk(mk, dk.b.get("soundVolume"));
-         return kk[mk] = Gk, Gk
-       }
- ... (8 more removed lines; see GitHub link above)
+     }
+   },
+   39460: () => {},
+   39469: () => {}
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/276.js` (n07lhx.7a0e17e6 → teh2lt.de3f7299)

- **File**: `bundles/preprod.bloxd.io/chunks/js/276.js` (49 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651)

#### 1. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/276.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/276.js#L2)

```diff
- export const ids = [275, 276];
+ export const ids = [276, 277];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/276.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/276.js#L4)

```diff
-   41995: (kk, mk, Gk) => {
+   38956: (VV, GV, FV) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/276.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/276.js#L6)

```diff
-       GiftOpening: () => Hm
+       GemsBought: () => HV
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L8-L9` → after: `L8-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/276.js#L8-L9) · [Before (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/276.js#L8-L9)

```diff
-     var Qk = Gk(68),
-       hk = Gk(1291),
+     var kV = FV(76),
+       iV = FV(1414),
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L11-L45` → after: `L11-L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L11-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/276.js#L11-L31) · [Before (L11-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/276.js#L11-L45)

```diff
-       xk = Gk(1424),
-       Hk = Gk(19),
-       Jk = Gk(1935),
-       dk = Gk(4504),
-       Zk = Gk(6948),
-       jk = Gk(1913),
-       Mk = Gk(1807),
-       nk = Gk(4204),
-       ek = Gk(4493),
-       Xk = Gk(4191),
-       Uk = Gk(1355),
-       gk = Gk(6090),
-       lk = Gk(1322);
-     const pk = {
-       festive: "\ud83c\udf84 \u26c4 \ud83c\udf81",
-       sweater: "\u2744"
- ... (19 more removed lines; see GitHub link above)
+       fV = FV(1565),
+       KV = FV(4576),
+       yV = FV(38965),
+       IV = FV(7017),
+       dV = FV(4260),
+       XV = FV(5064),
+       MV = FV(3258),
+       LV = FV(6095),
+       jV = FV(4847),
+       RV = FV(4722),
+       eV = FV(4713),
+       gV = FV(4725),
+       YV = FV(1444);
+     const wV = (0, kV.forwardRef)((function(VV, GV) {
+         var FV, kV;
+         let {
+ ... (5 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L47-L97` → after: `L33-L42`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R33) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L33-L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/276.js#L33-L42) · [Before (L47-L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/276.js#L47-L97)

```diff
-           children: [(0, lk.jsxs)("div", {
-             className: "GiftBoxCube",
-             children: [(0, lk.jsxs)("div", {
-               className: "GiftBoxFace GiftBoxFront",
-               children: [Jk && (0, lk.jsx)("span", {
-                 className: "GiftBoxPrint",
-                 children: Jk
-               }), "blocks" === mk && (0, lk.jsxs)("svg", {
-                 className: "GiftBoxCracks",
-                 viewBox: "0 0 100 80",
-                 "aria-hidden": !0,
-                 children: [(0, lk.jsx)("polyline", {
-                   points: "50,0 44,18 56,30 47,48 58,62 52,80"
-                 }), (0, lk.jsx)("polyline", {
-                   points: "44,18 24,26 14,44"
-                 }), (0, lk.jsx)("polyline", {
- ... (35 more removed lines; see GitHub link above)
+           className: "GemsBoughtWallet",
+           children: (0, YV.jsx)(dV.j, {
+             className: "PremiumCurrencyAmountBalance",
+             amount: null === lV ? null : fV
+           })
+         })
+       })),
+       oV = 520,
+       OV = 220,
+       tV = 100;
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L100-L109` → after: `L45-L51`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R45) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L45-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/276.js#L45-L51) · [Before (L100-L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/276.js#L100-L109)

```diff
-       const [Gk] = mk.cosmeticPacks;
-       return void 0 !== Gk ? (0, Pk.h)(Gk) : mk.superDays > 0 ? kk("paymentHistory:superRankDays", {
-         count: mk.superDays
-       }) : mk.hyperDays > 0 ? kk("paymentHistory:hyperRankDays", {
-         count: mk.hyperDays
-       }) : void 0 !== mk.seasonPassLevel ? kk("paymentHistory:seasonPassLevel", {
-         level: mk.seasonPassLevel
-       }) : kk("paymentHistory:premiumCurrency", {
-         count: mk.premiumCurrency
-       })
+       let FV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
+       try {
+         const kV = yV.soundManager.play(VV, GV);
+         1 !== FV && kV.rate(FV)
+       } catch (kV) {
+         console.warn("[gems-bought] a sound failed to play", kV)
+       }
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L113-L120` → after: `L55-L61`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R55) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L55-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/276.js#L55-L61) · [Before (L113-L120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/276.js#L113-L120)

```diff
-       var mk, Gk;
-       const {
-         t: Qk
-       } = (0, xk.F)(), hk = (0, Rk.g)(null !== (mk = kk.message) && void 0 !== mk ? mk : "");
-       return null === hk ? null : Qk(hk.key, {
-         name: kk.recipientName,
-         tier: null !== (Gk = kk.tierLabel) && void 0 !== Gk ? Gk : ""
-       })
+       const GV = VV.getBoundingClientRect();
+       if (0 === GV.width || 0 === GV.height) return !1;
+       for (const FV of document.elementsFromPoint(GV.left + GV.width / 2, GV.top + GV.height / 2))
+         if (null === FV.closest(".GemsBoughtScreen")) {
+           if (VV.contains(FV)) return !0;
+           if (!cV(FV)) return !1
+         } return !1
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L124-L145` → after: `L66-L71`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R66) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L66-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/276.js#L66-L71) · [Before (L124-L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/276.js#L124-L145)

```diff
-       let {
-         gift: mk,
-         shown: Gk
-       } = kk;
-       const {
-         t: Qk
-       } = (0, xk.F)(), hk = ik(mk);
-       return (0, lk.jsxs)("div", {
-         className: ck()("GiftOpeningCard", {
-           GiftOpeningCardShown: Gk
-         }),
-         children: [(0, lk.jsx)("div", {
-           className: "GiftOpeningItem SmallTextBold",
-           children: Lk(Qk, mk.items)
-         }), null !== hk && (0, lk.jsx)("div", {
-           className: "GiftOpeningCardMessage SmallTextLight",
- ... (6 more removed lines; see GitHub link above)
+       return !(VV instanceof HTMLImageElement || VV instanceof HTMLCanvasElement || VV instanceof HTMLVideoElement || VV instanceof HTMLIFrameElement || VV instanceof SVGElement) && [null, "::before", "::after"].every((GV => function(VV) {
+         var GV;
+         if ("none" !== VV.backgroundImage) return !1;
+         const FV = null === (GV = /rgba?\(([^)]*)\)/.exec(VV.backgroundColor)) || void 0 === GV ? void 0 : GV[1].split(/[\s,/]+/).filter(Boolean)[3];
+         return "transparent" === VV.backgroundColor || void 0 !== FV && Number(FV) < TV
+       }(getComputedStyle(VV, GV))))
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L150` → after: `L76-L81`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R76) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L76-L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/276.js#L76-L81) · [Before (L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/276.js#L150)

```diff
-         gift: mk
+         flight: GV,
+         count: FV,
+         total: iV,
+         endAfterMs: lV = tV,
+         takeHeld: fV,
+         onDone: KV
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L152-L155` → after: `L83-L158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R83) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L83-L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/276.js#L83-L158) · [Before (L152-L155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/276.js#L152-L155)

```diff
-       const Gk = ik(mk);
-       return null === Gk ? null : (0, lk.jsx)("div", {
-         className: "GiftOpeningIntroMessage SmallTextLight",
-         children: `"${Gk}"`
+       const yV = (0, kV.useRef)([]),
+         IV = (0, kV.useRef)(KV);
+       IV.current = KV;
+       const XV = (0, kV.useRef)(fV);
+       XV.current = fV;
+       const MV = (0, kV.useRef)(null);
+       return (0, kV.useEffect)((() => {
+         if (null === GV) return;
+         const {
+           landing: VV,
+           fromX: kV,
+           fromY: fV
+         } = GV, KV = VV.getBoundingClientRect(), dV = KV.left + KV.width / 2, LV = KV.top + KV.height / 2, jV = null === MV.current;
+         MV.current ??= XV.current();
+         const RV = MV.current > 0 ? MV.current : iV,
+           eV = Math.floor(RV / FV);
+ ... (60 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L161-L165` → after: `L239`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R239) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/276.js#L239) · [Before (L161-L165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/276.js#L161-L165)

```diff
-         gift: mk,
-         preview: Gk,
-         analyticsValue: Qk,
-         onReplay: hk,
-         onClose: ck
+         bought: FV
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L169-L642` → after: `L243-L254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L243-L254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/276.js#L243-L254) · [Before (L169-L642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/276.js#L169-L642)

```diff
-       } = (0, xk.F)(), {
-         gameState: Zk
-       } = (0, Hk.o)(["gameState"]), nk = !Gk && mk.items.cosmeticPacks.length > 0 && !(0, Hk.e)(Zk);
-       return (0, lk.jsxs)("div", {
-         className: "GiftOpeningButtons",
-         children: [Gk && (0, lk.jsxs)(jk.d, {
-           className: "GiftOpeningButton",
-           touchPressOn: "pointerup",
-           onClick: hk,
-           children: [(0, lk.jsx)(Mk.c, {
-             name: "rotate-right"
-           }), " ", dk("giftOpening:replay")]
-         }), nk && (0, lk.jsx)(jk.d, {
-           className: "GiftOpeningButton",
-           padDefaultFocus: !0,
-           touchPressOn: "pointerup",
- ... (458 more removed lines; see GitHub link above)
+       } = (0, fV.D)(), [RV, eV] = (0, kV.useState)("load"), [oV, OV] = (0, kV.useState)(null), [tV, TV] = (0, kV.useState)(!1), [cV] = (0, kV.useState)(KV.e), HV = (0, kV.useRef)(null), nV = (0, kV.useRef)(null), xV = (0, kV.useRef)(RV);
+       xV.current = RV;
+       const sV = null !== (GV = PV[FV.tier]) && void 0 !== GV ? GV : PV[0],
+         NV = MV.c[FV.tier],
+         zV = FV.bonus > 0 && null !== FV.bonusTrack,
+         [bV, hV] = (0, kV.useState)(cV);
+       (0, LV.e)(bV ? "unseen" : null), (0, kV.useEffect)((() => {
+         const VV = setTimeout((() => {
+           hV(!0)
+         }), rV + 100);
+         return () => {
+           clearTimeout(VV)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L644-L702` → after: `L256-L259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R256) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L256-L259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/276.js#L256-L259) · [Before (L644-L702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/276.js#L644-L702)

```diff
-         mk.closePath(), mk.fill()
-       }))
-     }
- 
-     function yk(kk, mk) {
-       return Wk(arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 24, mk, ((mk, Gk) => {
-         const Qk = mk.createRadialGradient(Gk / 2, Gk / 2, 0, Gk / 2, Gk / 2, Gk / 2);
-         Qk.addColorStop(0, "rgba(255,255,255,1)"), Qk.addColorStop(.25, kk), Qk.addColorStop(1, "rgba(0,0,0,0)"), mk.fillStyle = Qk, mk.fillRect(0, 0, Gk, Gk)
-       }))
-     }
-     const Fk = {
-       classic: kk => [Vk("#e63946", kk), Vk("#ffffff", kk), Vk("#ffd166", kk), Vk("#2a9d8f", kk), Ak("#ffd166", kk, 14)],
-       blocks: kk => [zk("#6abe30", "#8a5a33", kk), zk("#8a5a33", "#6d4426", kk), zk("#9da3a6", "#7b8083", kk), zk("#7ff3f0", "#3fb7c0", kk)],
-       sweater: kk => [yk("#ffffff", kk, 18), yk("#dff3ff", kk, 12), Ak("#ffffff", kk, 12)],
-       festive: kk => ["\ud83c\udf84", "\u26c4", "\ud83c\udf81", "\u2744\ufe0f", "\u2b50"].map((mk => function(kk, mk) {
-         return Wk(26, mk, ((mk, Gk) => {
- ... (43 more removed lines; see GitHub link above)
+       }), []);
+       const QV = !cV && void 0 !== FV.heldInWallet,
+         VG = (0, kV.useRef)(null),
+         [GG, FG] = (0, kV.useState)(!1);
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L704-L840` → after: `L261`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R261) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/276.js#L261) · [Before (L704-L840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/276.js#L704-L840)

```diff
-     function sk(kk) {
-       return kk[Math.floor(Math.random() * kk.length)]
-     }
-     class km {
-       constructor(kk, mk) {
-         var Gk, Qk, hk;
-         this.canvas = kk, this.options = mk, this.context = void 0, this.sprites = void 0, this.particles = [], this.scale = void 0, this.frame = 0, this.lastAt = 0, this.embersUntil = 0, this.embersX = 0, this.rainUntil = 0, this.spawnCarry = 0, this.stopped = !1, this.frameMs = … [truncated]
-           const mk = Math.min(kk - this.lastAt, 50);
-           this.lastAt = kk, this.spawnLingering(mk), this.step(mk), this.draw();
-           const Gk = kk < this.embersUntil || kk < this.rainUntil;
-           this.frame = this.particles.length > 0 || Gk ? requestAnimationFrame(this.kM) : 0, 0 === this.frame && (this.canvas.style.visibility = "hidden")
-         }, this.context = kk.getContext("2d"), this.scale = Math.min(window.devicePixelRatio || 1, mk.phone ? 1.5 : 2), this.sprites = (Gk = mk.wrap, Qk = Nk[mk.tier], hk = this.scale, {
-           burst: Fk[Gk](hk),
-           spark: yk(Qk, hk),
-           rain: [Ak("#ffc83d", hk, 16), Vk("#ffc83d", hk), Vk("#fff1b8", hk)]
-         }), this.resize()
- ... (121 more removed lines; see GitHub link above)
+       function kG() {
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L842-L864` → after: `L263-L279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L263-L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/276.js#L263-L279) · [Before (L842-L864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/276.js#L842-L864)

```diff
-         this.particles.length = 0, this.embersUntil = 0, this.rainUntil = 0, null === (kk = this.context) || void 0 === kk || kk.clearRect(0, 0, this.canvas.width, this.canvas.height)
-       }
-       stop() {
-         this.stopped = !0, cancelAnimationFrame(this.frame), this.frame = 0, this.clear(), this.canvas.style.visibility = "hidden"
-       }
-       wake() {
-         0 !== this.frame || this.stopped || (this.lastAt = performance.now(), this.frame = requestAnimationFrame(this.kM), this.canvas.style.visibility = "visible")
-       }
-       step(kk) {
-         const mk = kk / 1e3;
-         let Gk = 0;
-         for (const Qk of this.particles)
-           if (Qk.ageMs += kk, !(Qk.ageMs >= Qk.lifeMs)) {
-             if ("converge" === Qk.motion) {
-               const kk = Qk.ageMs / Qk.lifeMs,
-                 mk = kk * kk * kk;
- ... (7 more removed lines; see GitHub link above)
+         let GV = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
+         if ("show" !== xV.current) return;
+         const FV = QV ? function() {
+           for (const VV of gV.f.getLandings(gV.d))
+             if (AV(VV)) return VV;
+           return null
+         }() : null;
+         if (QV && null === FV && null === VG.current && !GV) return TV(!0), void setTimeout((() => {
+           fG.current(!0)
+         }));
+         const kV = null !== FV && void 0 !== FV ? FV : QV ? VG.current : null,
+           iV = null === (VV = HV.current) || void 0 === VV ? void 0 : VV.getBoundingClientRect();
+         null !== kV && void 0 !== iV ? (FG(null === FV), OV({
+           landing: kV,
+           fromX: iV.left + iV.width / 2,
+           fromY: iV.top + iV.height / 2
+ ... (1 more added lines; see GitHub link above)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L894-L959` → after: `L282-L293`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L282-L293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/276.js#L282-L293) · [Before (L894-L959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/276.js#L894-L959)

```diff
-     function Hm(kk) {
-       let {
-         request: mk
-       } = kk;
-       const {
-         t: Gk
-       } = (0, xk.F)(), {
-         userContext: hk
-       } = (0, Uk.b)(), {
-         gift: pk,
-         preview: Rk
-       } = mk, {
-         isTouchScreen: Pk
-       } = (0, Hk.o)(["isTouchScreen"]), Lk = function(kk) {
-         var mk;
-         const Gk = Kk.j.find((mk => mk.id === kk));
- ... (50 more removed lines; see GitHub link above)
+       function iG() {
+         const VV = nV.current;
+         "fly" === xV.current ? (0, jV.f)(FV) : "show" === xV.current && null !== VV && performance.now() - VV >= JV && kG()
+       }
+       const lG = (0, kV.useRef)(iG);
+       lG.current = iG;
+       const fG = (0, kV.useRef)(kG);
+       fG.current = kG, (0, kV.useEffect)((() => {
+         const VV = document.activeElement;
+         VV instanceof HTMLElement && !VV.matches("input, textarea, [contenteditable]") && VV.blur();
+         const GV = VV => {
+           (EV.has(VV.key) || "Tab" === VV.key) && (VV.preventDefault(), VV.stopImmediatePropagation(), EV.has(VV.key) && !VV.repeat && lG.current())
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L961-L964` → after: `L295-L312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R295) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L295-L312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/276.js#L295-L312) · [Before (L961-L964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/276.js#L961-L964)

```diff
-       (0, gk.h)("paused"), (0, Qk.useEffect)((() => {
-         const kk = setTimeout((() => {
-           fk(!0)
-         }), xm);
+         return window.addEventListener("keydown", GV, {
+           capture: !0
+         }), () => {
+           window.removeEventListener("keydown", GV, {
+             capture: !0
+           })
+         }
+       }), []);
+       const [KG, yG] = (0, kV.useState)(!1);
+       (0, kV.useEffect)((() => {
+         let VV = !0;
+         const GV = () => {
+             VV && yG(!0)
+           },
+           FV = setTimeout(GV, UV),
+           kV = HV.current;
+ ... (2 more added lines; see GitHub link above)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L966` → after: `L314`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R314) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/276.js#L314) · [Before (L966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/276.js#L966)

```diff
-           clearTimeout(kk)
+           VV = !1, clearTimeout(FV)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L969-L1004` → after: `L317-L335`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R317) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L317-L335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/276.js#L317-L335) · [Before (L969-L1004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/276.js#L969-L1004)

```diff
-         const kk = (0, cm.c)(),
-           Gk = Hm.canvas.current,
-           Qk = Gk && !kk ? new km(Gk, {
-             wrap: Lk,
-             tier: ik,
-             phone: Pk
-           }) : null,
-           hk = () => {
-             null === Qk || void 0 === Qk || Qk.resize()
-           };
-         window.addEventListener("resize", hk),
-           function(kk) {
-             for (const mk of ["wobble", "pop", "sparkle", "sting"]) Sk.soundManager.preload(wk(mk, kk))
-           }(ik), Yk("arrive");
-         const ck = new Ok({
-           box: Hm.box.current,
- ... (20 more removed lines; see GitHub link above)
+         KG && bV && eV((VV => "load" === VV ? "show" : VV))
+       }), [KG, bV]), (0, kV.useEffect)((() => {
+         if ("show" === RV) {
+           nV.current = performance.now();
+           const VV = [setTimeout((() => {
+             qV(sV.sting, .7)
+           }), uV), setTimeout((() => {
+             qV("exp_collect", .4)
+           }), ZV), setTimeout((() => {
+             TV(!0)
+           }), vV), setTimeout((() => {
+             zV && qV("harp_pling", .35)
+           }), WV), setTimeout((() => {
+             QV && fG.current()
+           }), mV), setTimeout((() => {
+             eV("exit")
+ ... (3 more added lines; see GitHub link above)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L1019-L1038` → after: `L338-L350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R338) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L338-L350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/276.js#L338-L350) · [Before (L1019-L1038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/276.js#L1019-L1038)

```diff
-       }), [tk]);
-       const Jm = () => {
-           (0, Ck.b)(mk)
-         },
-         dm = () => {
-           var kk;
-           Rk || (0, Jk.reportAnalyticsClick)({
-             id: "gift.open_skip",
-             value: `${Dk}:${Ek}`
-           }), null === (kk = sk.current) || void 0 === kk || kk.skip()
-         },
-         Zm = Vk || Fk,
-         jm = "arrive" === Ek || "wait" === Ek || "charge" === Ek,
-         Mm = "charge" === Ek || "reveal" === Ek || "card" === Ek || "wait" === Ek && Zm,
-         nm = {
-           "--gift-tier": Nk[ik]
- ... (4 more removed lines; see GitHub link above)
+         if ("exit" === RV) {
+           const VV = setTimeout((() => {
+             (0, jV.f)(FV)
+           }), cV ? 0 : DV);
+           return () => {
+             clearTimeout(VV)
+           }
+         }
+       }), [RV, sV, zV, FV, cV, QV]);
+       const IG = FV.amount + FV.bonus;
+       return (0, YV.jsx)(IV.d, {
+         className: "GemsBoughtScreen",
+         close: iG,
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L1041` → after: `L353`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R353) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/276.js#L353) · [Before (L1041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/276.js#L1041)

```diff
-         globallyUniqueKey: "giftOpening",
+         globallyUniqueKey: "gemsBought",
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L1044-L1046` → after: `L357-L369`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R357) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L357-L369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/276.js#L357-L369) · [Before (L1044-L1046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/276.js#L1044-L1046)

```diff
-           className: ck()("GiftOpening", `GiftOpeningTier${ik}`, `GiftOpeningPhase_${Ek}`),
-           style: nm,
-           ref: Hm.shake,
+           className: lV()("GemsBought", `GemsBought_${RV}`, `GemsBought_tier${FV.tier}`, {
+             GemsBoughtBig: sV.big,
+             GemsBoughtOwnWallet: GG
+           }),
+           style: {
+             "--reachScale": sV.reach,
+             "--stampFrom": sV.stampFrom
+           },
+           role: "dialog",
+           "aria-modal": "true",
+           "aria-label": iV("gemsBought:label", {
+             amount: IG.toLocaleString()
+           }),
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L1048-L1050` → after: `L371-L374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R371) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L371-L374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/276.js#L371-L374) · [Before (L1048-L1050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/276.js#L1048-L1050)

```diff
-             className: "GiftOpeningBackdrop"
-           }), (0, lk.jsx)("div", {
-             className: "GiftOpeningRays"
+             className: "GemsBoughtBackdrop",
+             onAnimationEnd: VV => {
+               VV.target === VV.currentTarget && hV(!0)
+             }
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L1052` → after: `L376`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R376) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/276.js#L376) · [Before (L1052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/276.js#L1052)

```diff
-             className: "GiftOpeningStage",
+             className: "GemsBoughtStage",
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L1054-L1093` → after: `L378-L398`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R378) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L378-L398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/276.js#L378-L398) · [Before (L1054-L1093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/276.js#L1054-L1093)

```diff
-               className: "GiftOpeningBeam",
-               ref: Hm.beam
-             }), (0, lk.jsxs)("div", {
-               className: "GiftOpeningCharacter",
-               ref: Hm.character,
-               children: [(0, lk.jsx)(ek.b, {
-                 ref: rk,
-                 framing: "store",
-                 owner: "other",
-                 turntableFromYaw: jm ? null : dk.e.store.yaw,
-                 onReady: () => {
-                   var kk, mk;
-                   null === (kk = rk.current) || void 0 === kk || kk.resetCamera(), null === (mk = rk.current) || void 0 === mk || mk.setAllCosmetics(ak.cosmetics)
-                 },
-                 onDrawn: () => {
-                   zk(!0)
- ... (24 more removed lines; see GitHub link above)
+               className: "GemsBoughtRays"
+             }), (0, YV.jsx)("div", {
+               className: "GemsBoughtGlow"
+             }), (0, YV.jsx)("div", {
+               className: "GemsBoughtRing"
+             }), sV.big && (0, YV.jsx)("div", {
+               className: "GemsBoughtRing GemsBoughtRingSecond"
+             }), (0, YV.jsx)("div", {
+               className: "GemsBoughtShards",
+               children: SV.slice(0, sV.shards).map(((VV, GV) => {
+                 let [FV, kV] = VV;
+                 return (0, YV.jsx)("div", {
+                   className: "GemsBoughtShard",
+                   style: {
+                     "--angle": `${FV}deg`,
+                     "--reach": kV,
+ ... (5 more added lines; see GitHub link above)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L1095-L1096` → after: `L400-L407`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R400) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L400-L407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/276.js#L400-L407) · [Before (L1095-L1096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/276.js#L1095-L1096)

```diff
-               className: "GiftOpeningRing",
-               ref: Hm.ring
+               className: "GemsBoughtPileDrop",
+               children: (0, YV.jsx)("img", {
+                 ref: HV,
+                 className: "GemsBoughtPile",
+                 src: NV,
+                 alt: "",
+                 draggable: !1
+               })
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L1098-L1105` → after: `L409-L410`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R409) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L409-L410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/276.js#L409-L410) · [Before (L1098-L1105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/276.js#L1098-L1105)

```diff
-           }), (0, lk.jsx)("canvas", {
-             className: "GiftOpeningFx",
-             ref: Hm.canvas
-           }), (0, lk.jsx)("div", {
-             className: "GiftOpeningFlash",
-             ref: Hm.flash
-           }), jm && (0, lk.jsxs)("div", {
-             className: "GiftOpeningTitle",
+           }), (0, YV.jsxs)("div", {
+             className: "GemsBoughtText",
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L1107-L1109` → after: `L412-L432`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R412) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L412-L432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/276.js#L412-L432) · [Before (L1107-L1109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/276.js#L1107-L1109)

```diff
-               className: "SmallTextBold",
-               children: Gk("giftOpening:sentYou", {
-                 name: pk.senderName
+               className: "GemsBoughtTitle SmallTextBold",
+               children: iV("gemsBought:title")
+             }), (0, YV.jsxs)("div", {
+               className: "GemsBoughtAmount",
+               children: [(0, YV.jsx)("div", {
+                 className: "GemsBoughtAmountFlash"
+               }), (0, YV.jsx)(dV.l, {}), (0, YV.jsx)("span", {
+                 children: FV.amount.toLocaleString()
+               })]
+             }), (0, YV.jsx)("div", {
+               className: "GemsBoughtName SmallTextBold",
+               children: iV("gemsBought:superGems")
+             }), zV && (0, YV.jsx)("div", {
+               className: "GemsBoughtBonus",
+               children: (0, YV.jsx)(XV.e, {
+                 track: FV.bonusTrack,
+ ... (5 more added lines; see GitHub link above)
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L1112` → after: `L440-L447`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R440) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L440-L447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/276.js#L440-L447) · [Before (L1112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/276.js#L1112)

```diff
-               gift: pk
+               flight: oV,
+               count: sV.walletGems,
+               total: IG,
+               endAfterMs: GG ? CV : void 0,
+               takeHeld: () => (0, jV.G)(FV),
+               onDone: () => {
+                 GG ? eV("exit") : (0, jV.f)(FV)
+               }
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L1114-L1120` → after: `L449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R449) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/276.js#L449) · [Before (L1114-L1120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/276.js#L1114-L1120)

```diff
-           }), "wait" === Ek && Zm && (0, lk.jsx)("div", {
-             className: "GiftOpeningHint SmallTextBold",
-             children: Gk("giftOpening:tapToOpen")
-           }), (0, lk.jsx)(Ik, {
-             gift: pk,
-             shown: "card" === Ek || "done" === Ek
-           }), "done" !== Ek && (0, lk.jsx)("button", {
+           }), (0, YV.jsx)("button", {
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L1122` → after: `L451`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R451) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/276.js#L451) · [Before (L1122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/276.js#L1122)

```diff
-             className: "GiftOpeningTap",
+             className: "GemsBoughtTap",
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L1124-L1142` → after: `L453-L454`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R453) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L453-L454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/276.js#L453-L454) · [Before (L1124-L1142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/276.js#L1124-L1142)

```diff
-             "aria-label": Gk("giftOpening:tapToOpen"),
-             onClick: () => {
-               var kk;
-               ("wait" !== Ek || Zm) && (null === (kk = sk.current) || void 0 === kk || kk.tap())
-             }
-           }), Mm && (0, lk.jsxs)(jk.f, {
-             className: "GiftOpeningSkip",
-             onClick: dm,
-             children: [Gk("giftOpening:skip"), " ", (0, lk.jsx)(Mk.c, {
-               name: "arrow-right"
-             })]
-           }), "done" === Ek && (0, lk.jsx)(vk, {
-             gift: pk,
-             preview: Rk,
-             analyticsValue: Dk,
-             onReplay: () => {
- ... (3 more removed lines; see GitHub link above)
+             "aria-label": iV("gemsBought:tapToContinue"),
+             onClick: iG
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L1148` → after: `L460`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R460) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/276.js#L460) · [Before (L1148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/276.js#L1148)

```diff
-   38836: (kk, mk, Gk) => {
+   38965: (VV, GV, FV) => {
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L1153-L1157` → after: `L465-L469`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R465) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L465-L469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/276.js#L465-L469) · [Before (L1153-L1157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/276.js#L1153-L1157)

```diff
-     var Qk = Gk(13480),
-       hk = Gk(7847),
-       ck = Gk(13473),
-       xk = Gk(38839),
-       Hk = Gk(38873),
+     var kV = FV(13507),
+       iV = FV(7941),
+       lV = FV(13505),
+       fV = FV(38968),
+       KV = FV(39006),
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L1159-L1164` → after: `L471-L476`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R471) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L471-L476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/276.js#L471-L476) · [Before (L1159-L1164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/276.js#L1159-L1164)

```diff
-       dk = Gk(19),
-       Zk = Gk(38841),
-       jk = Gk(38843),
-       Mk = Gk(38849),
-       nk = Gk(38858),
-       ek = Gk(38871);
+       IV = FV(21),
+       dV = FV(38974),
+       XV = FV(38976),
+       MV = FV(38978),
+       LV = FV(38986),
+       jV = FV(39001);
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L1174-L1175` → after: `L486-L487`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R486) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L486-L487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/276.js#L486-L487) · [Before (L1174-L1175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/276.js#L1174-L1175)

```diff
-         this._howl = void 0, this._volumeMultiplier = void 0, this._unloaded = !1, this._volumeMultiplier = new Hk.g, this._volumeMultiplier.setMultiplierType("globalVolume", mk), this._howl = (0, xk.countDecodesAs)(new hk.Howl({
-           src: [...(0, Qk.q)(kk).src],
+         this._howl = void 0, this._volumeMultiplier = void 0, this._unloaded = !1, this._volumeMultiplier = new KV.e, this._volumeMultiplier.setMultiplierType("globalVolume", GV), this._howl = (0, fV.countDecodesAs)(new iV.Howl({
+           src: [...(0, kV.v)(VV).src],
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L1180-L1181` → after: `L492-L493`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R492) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L492-L493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/276.js#L492-L493) · [Before (L1180-L1181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/276.js#L1180-L1181)

```diff
-         const kk = this._howl.play(ck.c);
-         (0, ck.e)(this._howl, this._volumeMultiplier.getTotalMultipliedVal(), kk);
+         const VV = this._howl.play(lV.d);
+         (0, lV.f)(this._howl, this._volumeMultiplier.getTotalMultipliedVal(), VV);
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L1197` → after: `L509`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R509) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/276.js#L509) · [Before (L1197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/276.js#L1197)

```diff
-             const Qk = dk.b.get("soundOnFromAd") ? Gk : 0,
+             const kV = IV.e.get("soundOnFromAd") ? FV : 0,
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L1199` → after: `L511`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R511) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/276.js#L511) · [Before (L1199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/276.js#L1199)

```diff
-             return hk && (0, ck.e)(hk, Math.min(1, Qk * this._volumeMultiplier.getTotalMultipliedVal()), kk), mk
+             return iV && (0, lV.f)(iV, Math.min(1, kV * this._volumeMultiplier.getTotalMultipliedVal()), VV), GV
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L1221` → after: `L533`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R533) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/276.js#L533) · [Before (L1221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/276.js#L1221)

```diff
-         this.stereoSounds = {}, this.idlePreloads = new Set, this.idlePreloadGeneration = 0, Jk.l.subscribe("appManagerUpdated|soundVolume", (kk => {
+         this.stereoSounds = {}, this.idlePreloads = new Set, this.idlePreloadGeneration = 0, yV.i.subscribe("appManagerUpdated|soundVolume", (VV => {
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L1230-L1231` → after: `L542-L543`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R542) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L542-L543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/276.js#L542-L543) · [Before (L1230-L1231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/276.js#L1230-L1231)

```diff
-         const mk = (0, Qk.n)(kk) ? [kk] : (0, Qk.s)(kk);
-         if (0 === mk.length) throw new Error(`Invalid sound name ${kk} (no sound has it or starts with it)`);
+         const GV = (0, kV.n)(VV) ? [VV] : (0, kV.y)(VV);
+         if (0 === GV.length) throw new Error(`Invalid sound name ${VV} (no sound has it or starts with it)`);
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L1235` → after: `L547`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R547) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/276.js#L547) · [Before (L1235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/276.js#L1235)

```diff
-         let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Mk.f;
+         let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : MV.c;
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L1239` → after: `L551`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R551) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/276.js#L551) · [Before (L1239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/276.js#L1239)

```diff
-         (0, jk.d)(Gk, {
+         (0, XV.b)(FV, {
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L1241` → after: `L553`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R553) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/276.js#L553) · [Before (L1241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/276.js#L1241)

```diff
-           Nm: () => Qk !== this.idlePreloadGeneration,
+           uG: () => kV !== this.idlePreloadGeneration,
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L1256` → after: `L568`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R568) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/276.js#L568) · [Before (L1256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/276.js#L1256)

```diff
-         for (const xk of null !== (ck = (0, Qk.o)(mk)) && void 0 !== ck ? ck : []) {
+         for (const fV of null !== (lV = (0, kV.r)(GV)) && void 0 !== lV ? lV : []) {
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L1264` → after: `L576`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R576) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/276.js#L576) · [Before (L1264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/276.js#L1264)

```diff
-         const Gk = new Uk(mk, dk.b.get("soundVolume"));
+         const FV = new eV(GV, IV.e.get("soundVolume"));
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L1268` → after: `L580`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R580) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/276.js#L580) · [Before (L1268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/276.js#L1268)

```diff
-         (0, ek.e)(), this.idlePreloadGeneration++, this.idlePreloads.clear(), this.freeSounds()
+         (0, jV.b)(), this.idlePreloadGeneration++, this.idlePreloads.clear(), this.freeSounds()
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L1271` → after: `L583`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R583) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/276.js#L583) · [Before (L1271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/276.js#L1271)

```diff
-         for (const [kk, mk] of Object.entries(this.stereoSounds)) !Zk.b.has((0, Qk.h)(kk)) && mk.loaded() && (mk.unloadOnceIdle(), delete this.stereoSounds[kk])
+         for (const [VV, GV] of Object.entries(this.stereoSounds)) !dV.e.has((0, kV.j)(VV)) && GV.loaded() && (GV.unloadOnceIdle(), delete this.stereoSounds[VV])
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/277.js` (n07lhx.7a0e17e6 → teh2lt.de3f7299)

- **File**: `bundles/preprod.bloxd.io/chunks/js/277.js` (17 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592)

#### 1. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/277.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/277.js#L2)

```diff
- export const ids = [275, 277];
+ export const ids = [277];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L4-L1336` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/277.js#L4) · [Before (L4-L1336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/277.js#L4-L1336)

```diff
-   42019: (kk, mk, Gk) => {
-     Gk.r(mk), Gk.d(mk, {
-       openTeamRace: () => Pm,
-       showTeamRaceResult: () => Lm
-     });
-     Gk(4692), Gk(39316), Gk(39319);
-     var Qk = Gk(1291),
-       hk = Gk.n(Qk),
-       ck = Gk(68),
-       xk = Gk(1424),
-       Hk = Gk(1757),
-       Jk = Gk(5175),
-       dk = Gk(38836),
-       Zk = Gk(38809),
-       jk = Gk(4576),
-       Mk = Gk(4101),
- ... (1317 more removed lines; see GitHub link above)
+   38965: (VV, GV, FV) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L1341-L1345` → after: `L9-L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L9-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/277.js#L9-L13) · [Before (L1341-L1345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/277.js#L1341-L1345)

```diff
-     var Qk = Gk(13480),
-       hk = Gk(7847),
-       ck = Gk(13473),
-       xk = Gk(38839),
-       Hk = Gk(38873),
+     var kV = FV(13507),
+       iV = FV(7941),
+       lV = FV(13505),
+       fV = FV(38968),
+       KV = FV(39006),
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L1347-L1352` → after: `L15-L20`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L15-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/277.js#L15-L20) · [Before (L1347-L1352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/277.js#L1347-L1352)

```diff
-       dk = Gk(19),
-       Zk = Gk(38841),
-       jk = Gk(38843),
-       Mk = Gk(38849),
-       nk = Gk(38858),
-       ek = Gk(38871);
+       IV = FV(21),
+       dV = FV(38974),
+       XV = FV(38976),
+       MV = FV(38978),
+       LV = FV(38986),
+       jV = FV(39001);
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L1362-L1363` → after: `L30-L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L30-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/277.js#L30-L31) · [Before (L1362-L1363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/277.js#L1362-L1363)

```diff
-         this._howl = void 0, this._volumeMultiplier = void 0, this._unloaded = !1, this._volumeMultiplier = new Hk.g, this._volumeMultiplier.setMultiplierType("globalVolume", mk), this._howl = (0, xk.countDecodesAs)(new hk.Howl({
-           src: [...(0, Qk.q)(kk).src],
+         this._howl = void 0, this._volumeMultiplier = void 0, this._unloaded = !1, this._volumeMultiplier = new KV.e, this._volumeMultiplier.setMultiplierType("globalVolume", GV), this._howl = (0, fV.countDecodesAs)(new iV.Howl({
+           src: [...(0, kV.v)(VV).src],
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L1368-L1369` → after: `L36-L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L36-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/277.js#L36-L37) · [Before (L1368-L1369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/277.js#L1368-L1369)

```diff
-         const kk = this._howl.play(ck.c);
-         (0, ck.e)(this._howl, this._volumeMultiplier.getTotalMultipliedVal(), kk);
+         const VV = this._howl.play(lV.d);
+         (0, lV.f)(this._howl, this._volumeMultiplier.getTotalMultipliedVal(), VV);
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L1385` → after: `L53`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R53) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/277.js#L53) · [Before (L1385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/277.js#L1385)

```diff
-             const Qk = dk.b.get("soundOnFromAd") ? Gk : 0,
+             const kV = IV.e.get("soundOnFromAd") ? FV : 0,
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L1387` → after: `L55`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R55) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/277.js#L55) · [Before (L1387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/277.js#L1387)

```diff
-             return hk && (0, ck.e)(hk, Math.min(1, Qk * this._volumeMultiplier.getTotalMultipliedVal()), kk), mk
+             return iV && (0, lV.f)(iV, Math.min(1, kV * this._volumeMultiplier.getTotalMultipliedVal()), VV), GV
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L1409` → after: `L77`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R77) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/277.js#L77) · [Before (L1409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/277.js#L1409)

```diff
-         this.stereoSounds = {}, this.idlePreloads = new Set, this.idlePreloadGeneration = 0, Jk.l.subscribe("appManagerUpdated|soundVolume", (kk => {
+         this.stereoSounds = {}, this.idlePreloads = new Set, this.idlePreloadGeneration = 0, yV.i.subscribe("appManagerUpdated|soundVolume", (VV => {
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L1418-L1419` → after: `L86-L87`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R86) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L86-L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/277.js#L86-L87) · [Before (L1418-L1419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/277.js#L1418-L1419)

```diff
-         const mk = (0, Qk.n)(kk) ? [kk] : (0, Qk.s)(kk);
-         if (0 === mk.length) throw new Error(`Invalid sound name ${kk} (no sound has it or starts with it)`);
+         const GV = (0, kV.n)(VV) ? [VV] : (0, kV.y)(VV);
+         if (0 === GV.length) throw new Error(`Invalid sound name ${VV} (no sound has it or starts with it)`);
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L1423` → after: `L91`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R91) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/277.js#L91) · [Before (L1423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/277.js#L1423)

```diff
-         let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Mk.f;
+         let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : MV.c;
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L1427` → after: `L95`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R95) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/277.js#L95) · [Before (L1427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/277.js#L1427)

```diff
-         (0, jk.d)(Gk, {
+         (0, XV.b)(FV, {
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L1429` → after: `L97`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R97) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/277.js#L97) · [Before (L1429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/277.js#L1429)

```diff
-           Nm: () => Qk !== this.idlePreloadGeneration,
+           uG: () => kV !== this.idlePreloadGeneration,
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L1444` → after: `L112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/277.js#L112) · [Before (L1444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/277.js#L1444)

```diff
-         for (const xk of null !== (ck = (0, Qk.o)(mk)) && void 0 !== ck ? ck : []) {
+         for (const fV of null !== (lV = (0, kV.r)(GV)) && void 0 !== lV ? lV : []) {
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L1452` → after: `L120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/277.js#L120) · [Before (L1452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/277.js#L1452)

```diff
-         const Gk = new Uk(mk, dk.b.get("soundVolume"));
+         const FV = new eV(GV, IV.e.get("soundVolume"));
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L1456` → after: `L124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/277.js#L124) · [Before (L1456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/277.js#L1456)

```diff
-         (0, ek.e)(), this.idlePreloadGeneration++, this.idlePreloads.clear(), this.freeSounds()
+         (0, jV.b)(), this.idlePreloadGeneration++, this.idlePreloads.clear(), this.freeSounds()
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L1459` → after: `L127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R127) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/277.js#L127) · [Before (L1459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/277.js#L1459)

```diff
-         for (const [kk, mk] of Object.entries(this.stereoSounds)) !Zk.b.has((0, Qk.h)(kk)) && mk.loaded() && (mk.unloadOnceIdle(), delete this.stereoSounds[kk])
+         for (const [VV, GV] of Object.entries(this.stereoSounds)) !dV.e.has((0, kV.j)(VV)) && GV.loaded() && (GV.unloadOnceIdle(), delete this.stereoSounds[VV])
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/278.js` (n07lhx.7a0e17e6 → teh2lt.de3f7299)

- **File**: `bundles/preprod.bloxd.io/chunks/js/278.js` (34 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f)

#### 1. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/278.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/278.js#L2)

```diff
- export const ids = [278];
+ export const ids = [277, 278];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/278.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/278.js#L4-L6)

```diff
-   38875: (kk, mk, Gk) => {
-     Gk.d(mk, {
-       encode: () => Ek
+   42021: (VV, GV, FV) => {
+     FV.r(GV), FV.d(GV, {
+       GiftOpening: () => fG
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L8-L11` → after: `L8-L206`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L8-L206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/278.js#L8-L206) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/278.js#L8-L11)

```diff
-     var Qk = (kk => (kk[kk.Border = -1] = "Border", kk[kk.Data = 0] = "Data", kk[kk.Function = 1] = "Function", kk[kk.Position = 2] = "Position", kk[kk.Timing = 3] = "Timing", kk[kk.Alignment = 4] = "Alignment", kk))(Qk || {});
-     const hk = [1, 0],
-       ck = [2, 3],
-       xk = [3, 2],
+     var kV = FV(76),
+       iV = FV(1414),
+       lV = FV.n(iV),
+       fV = FV(1565),
+       KV = FV(21),
+       yV = FV(1996),
+       IV = FV(4554),
+       dV = FV(7017),
+       XV = FV(1979),
+       MV = FV(1897),
+       LV = FV(4260),
+       jV = FV(4544),
+       RV = FV(4254),
+       eV = FV(1472),
+       gV = FV(6095),
+       YV = FV(1444);
+ ... (183 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L13-L16` → after: `L208-L210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR208) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L208-L210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/278.js#L208-L210) · [Before (L13-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/278.js#L13-L16)

```diff
-         L: [0, 1],
-         M: hk,
-         Q: ck,
-         H: xk
+         wobble: "chestClose",
+         pop: "chestOpen",
+         sparkle: "exp_collect"
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L18-L34` → after: `L212-L231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR212) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L212-L231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/278.js#L212-L231) · [Before (L18-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/278.js#L18-L34)

```diff
-       Jk = /^\d*$/,
-       dk = /^[A-Z0-9 $%*+./:-]*$/,
-       Zk = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ $%*+-./:",
-       jk = 1,
-       Mk = 40,
-       nk = [
-         [-1, 7, 10, 15, 20, 26, 18, 20, 24, 30, 18, 20, 24, 26, 30, 22, 24, 28, 30, 28, 28, 28, 28, 30, 30, 26, 28, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30],
-         [-1, 10, 16, 26, 18, 24, 16, 18, 22, 22, 26, 30, 22, 22, 24, 24, 28, 28, 26, 26, 26, 26, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28],
-         [-1, 13, 22, 18, 26, 18, 24, 18, 22, 20, 24, 28, 26, 24, 20, 30, 24, 28, 28, 26, 30, 28, 30, 30, 30, 30, 28, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30],
-         [-1, 17, 28, 22, 16, 22, 28, 26, 26, 24, 28, 24, 28, 22, 24, 24, 30, 28, 28, 26, 28, 30, 24, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30]
-       ],
-       ek = [
-         [-1, 1, 1, 1, 1, 1, 2, 2, 2, 2, 4, 4, 4, 4, 4, 6, 6, 6, 6, 7, 8, 8, 9, 9, 10, 12, 12, 12, 13, 14, 15, 16, 17, 18, 19, 19, 20, 21, 22, 24, 25],
-         [-1, 1, 1, 1, 2, 2, 4, 4, 4, 5, 5, 5, 8, 9, 9, 10, 10, 11, 13, 14, 16, 17, 17, 18, 20, 21, 23, 25, 26, 28, 29, 31, 33, 35, 37, 38, 40, 43, 45, 47, 49],
-         [-1, 1, 1, 2, 2, 4, 4, 6, 6, 8, 8, 8, 10, 12, 16, 12, 17, 16, 18, 21, 20, 23, 23, 25, 27, 29, 34, 34, 35, 38, 40, 43, 45, 48, 51, 53, 56, 59, 62, 65, 68],
-         [-1, 1, 1, 2, 4, 4, 4, 5, 6, 8, 8, 11, 11, 16, 16, 18, 16, 19, 21, 25, 25, 25, 34, 30, 32, 35, 37, 40, 42, 45, 48, 51, 54, 57, 60, 63, 66, 70, 74, 77, 81]
- ... (1 more removed lines; see GitHub link above)
+       CV = {
+         wobble: .55,
+         pop: .8,
+         sparkle: .4,
+         sting: .7
+       };
+ 
+     function UV(VV, GV) {
+       return "sting" === VV ? mV[GV] : DV[VV]
+     }
+ 
+     function JV(VV, GV) {
+       let FV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
+       try {
+         BV.soundManager.play(UV(VV, GV), CV[VV]).rate(Math.pow(2, 2 * FV / 12))
+       } catch (kV) {
+ ... (4 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L36-L94` → after: `L233-L234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L233-L234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/278.js#L233-L234) · [Before (L36-L94)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/278.js#L36-L94)

```diff
-       constructor(kk, mk, Gk, Qk) {
-         if (this.version = kk, this.ecc = mk, kk < jk || kk > Mk) throw new RangeError("Version value out of range");
-         if (Qk < -1 || Qk > 7) throw new RangeError("Mask value out of range");
-         this.size = 4 * kk + 17;
-         const hk = Array.from({
-           length: this.size
-         }).fill(!1);
-         for (let xk = 0; xk < this.size; xk++) this.modules.push(hk.slice()), this.types.push(hk.map((() => 0)));
-         this.drawFunctionPatterns();
-         const ck = this.addEccAndInterleave(Gk);
-         if (this.drawCodewords(ck), -1 === Qk) {
-           let kk = 1e9;
-           for (let mk = 0; mk < 8; mk++) {
-             this.applyMask(mk), this.drawFormatBits(mk);
-             const Gk = this.getPenaltyScore();
-             Gk < kk && (Qk = mk, kk = Gk), this.applyMask(mk)
- ... (43 more removed lines; see GitHub link above)
+       constructor(VV, GV) {
+         this.parts = VV, this.options = GV, this.phase = "arrive", this.timers = [], this.animations = [], this.opened = !1, this.popped = !1
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L96-L103` → after: `L236-L237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L236-L237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/278.js#L236-L237) · [Before (L96-L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/278.js#L96-L103)

```diff
-       drawFinderPattern(kk, mk) {
-         for (let Gk = -4; Gk <= 4; Gk++)
-           for (let hk = -4; hk <= 4; hk++) {
-             const ck = Math.max(Math.abs(hk), Math.abs(Gk)),
-               xk = kk + hk,
-               Hk = mk + Gk;
-             xk >= 0 && xk < this.size && Hk >= 0 && Hk < this.size && this.setFunctionModule(xk, Hk, 2 !== ck && 4 !== ck, Qk.Position)
-           }
+       setPhase(VV) {
+         this.phase = VV, this.options.onPhase(VV)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L105-L145` → after: `L239-L240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR239) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L239-L240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/278.js#L239-L240) · [Before (L105-L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/278.js#L105-L145)

```diff
-       drawAlignmentPattern(kk, mk) {
-         for (let Gk = -2; Gk <= 2; Gk++)
-           for (let hk = -2; hk <= 2; hk++) this.setFunctionModule(kk + hk, mk + Gk, 1 !== Math.max(Math.abs(hk), Math.abs(Gk)), Qk.Alignment)
-       }
-       setFunctionModule(kk, mk, Gk) {
-         let hk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Qk.Function;
-         this.modules[mk][kk] = Gk, this.types[mk][kk] = hk
-       }
-       addEccAndInterleave(kk) {
-         const mk = this.version,
-           Gk = this.ecc;
-         if (kk.length !== Dk(mk, Gk)) throw new RangeError("Invalid argument");
-         const Qk = ek[Gk[0]][mk],
-           hk = nk[Gk[0]][mk],
-           ck = Math.floor(uk(mk) / 8),
-           xk = Qk - ck % Qk,
- ... (25 more removed lines; see GitHub link above)
+       at(VV, GV) {
+         this.timers.push(setTimeout(GV, VV))
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L147-L158` → after: `L242-L246`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L242-L246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/278.js#L242-L246) · [Before (L147-L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/278.js#L147-L158)

```diff
-       drawCodewords(kk) {
-         if (kk.length !== Math.floor(uk(this.version) / 8)) throw new RangeError("Invalid argument");
-         let mk = 0;
-         for (let Gk = this.size - 1; Gk >= 1; Gk -= 2) {
-           6 === Gk && (Gk = 5);
-           for (let Qk = 0; Qk < this.size; Qk++)
-             for (let hk = 0; hk < 2; hk++) {
-               const ck = Gk - hk,
-                 xk = 0 === (Gk + 1 & 2) ? this.size - 1 - Qk : Qk;
-               !this.types[xk][ck] && mk < 8 * kk.length && (this.modules[xk][ck] = gk(kk[mk >>> 3], 7 - (7 & mk)), mk++)
-             }
-         }
+       animate(VV, GV, FV) {
+         this.animations.push(VV.animate(GV, {
+           fill: "forwards",
+           ...FV
+         }))
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L160-L193` → after: `L248-L249`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR248) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L248-L249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/278.js#L248-L249) · [Before (L160-L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/278.js#L160-L193)

```diff
-       applyMask(kk) {
-         if (kk < 0 || kk > 7) throw new RangeError("Mask value out of range");
-         for (let mk = 0; mk < this.size; mk++)
-           for (let Gk = 0; Gk < this.size; Gk++) {
-             let Qk;
-             switch (kk) {
-               case 0:
-                 Qk = (Gk + mk) % 2 === 0;
-                 break;
-               case 1:
-                 Qk = mk % 2 === 0;
-                 break;
-               case 2:
-                 Qk = Gk % 3 === 0;
-                 break;
-               case 3:
- ... (18 more removed lines; see GitHub link above)
+       markOpened() {
+         this.opened || (this.opened = !0, this.options.onOpened())
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L195-L202` → after: `L251-L288`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR251) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L251-L288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/278.js#L251-L288) · [Before (L195-L202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/278.js#L195-L202)

```diff
-       getPenaltyScore() {
-         let kk = 0;
-         for (let Qk = 0; Qk < this.size; Qk++) {
-           let mk = !1,
-             Gk = 0;
-           const hk = [0, 0, 0, 0, 0, 0, 0];
-           for (let ck = 0; ck < this.size; ck++) this.modules[Qk][ck] === mk ? (Gk++, 5 === Gk ? kk += 3 : Gk > 5 && kk++) : (this.finderPenaltyAddHistory(Gk, hk), mk || (kk += 40 * this.finderPenaltyCountPatterns(hk)), mk = this.modules[Qk][ck], Gk = 1);
-           kk += 40 * this.finderPenaltyTerminateAndCount(mk, Gk, hk)
+       arrive() {
+         const {
+           timeline: VV,
+           reducedMotion: GV
+         } = this.options, FV = GV ? [{
+           opacity: 0
+         }, {
+           opacity: 1
+         }] : [{
+           transform: "translateY(-140%) scale(0.9)",
+           opacity: 0,
+           easing: "cubic-bezier(0.55, 0, 1, 0.45)"
+         }, {
+           transform: "translateY(0) scale(1.14, 0.86)",
+           opacity: 1,
+           offset: .68
+ ... (22 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L204-L209` → after: `L290-L390`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR290) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L290-L390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/278.js#L290-L390) · [Before (L204-L209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/278.js#L204-L209)

```diff
-         for (let Qk = 0; Qk < this.size; Qk++) {
-           let mk = !1,
-             Gk = 0;
-           const hk = [0, 0, 0, 0, 0, 0, 0];
-           for (let ck = 0; ck < this.size; ck++) this.modules[ck][Qk] === mk ? (Gk++, 5 === Gk ? kk += 3 : Gk > 5 && kk++) : (this.finderPenaltyAddHistory(Gk, hk), mk || (kk += 40 * this.finderPenaltyCountPatterns(hk)), mk = this.modules[ck][Qk], Gk = 1);
-           kk += 40 * this.finderPenaltyTerminateAndCount(mk, Gk, hk)
+       }
+       openQuietly() {
+         this.setPhase("reveal"), this.markOpened(), this.animate(this.parts.body, [{
+           opacity: 1
+         }, {
+           opacity: 0
+         }], {
+           duration: 300
+         }), this.animate(this.parts.character, [{
+           opacity: 0,
+           transform: "scale(0.95)"
+         }, {
+           opacity: 1,
+           transform: "none"
+         }], {
+           duration: 300
+ ... (85 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L211-L228` → after: `L392-L489`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR392) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L392-L489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/278.js#L392-L489) · [Before (L211-L228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/278.js#L211-L228)

```diff
-         for (let Qk = 0; Qk < this.size - 1; Qk++)
-           for (let mk = 0; mk < this.size - 1; mk++) {
-             const Gk = this.modules[Qk][mk];
-             Gk === this.modules[Qk][mk + 1] && Gk === this.modules[Qk + 1][mk] && Gk === this.modules[Qk + 1][mk + 1] && (kk += 3)
-           }
-         let mk = 0;
-         for (const Qk of this.modules) mk = Qk.reduce(((kk, mk) => kk + (mk ? 1 : 0)), mk);
-         const Gk = this.size * this.size;
-         return kk += 10 * (Math.ceil(Math.abs(20 * mk - 10 * Gk) / Gk) - 1), kk
-       }
-       getAlignmentPatternPositions() {
-         if (1 === this.version) return [];
-         {
-           const kk = Math.floor(this.version / 7) + 2,
-             mk = 32 === this.version ? 26 : 2 * Math.ceil((4 * this.version + 4) / (2 * kk - 2)),
-             Gk = [6];
- ... (2 more removed lines; see GitHub link above)
+       }
+       burst(VV) {
+         const {
+           timeline: GV,
+           tier: FV,
+           fx: kV
+         } = this.options;
+         if (this.popped) return;
+         this.popped = !0, this.markOpened();
+         const iV = GV => Math.max(0, GV - VV),
+           lV = {
+             duration: 620,
+             easing: EV
+           };
+         this.animate(this.parts.lid, [{
+           transform: "translateY(-0.36em)"
+ ... (82 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L231-L234` → after: `L505-L534`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR505) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L505-L534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/278.js#L505-L534) · [Before (L231-L234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/278.js#L231-L234)

```diff
-       finderPenaltyCountPatterns(kk) {
-         const mk = kk[1],
-           Gk = mk > 0 && kk[2] === mk && kk[3] === 3 * mk && kk[4] === mk && kk[5] === mk;
-         return (Gk && kk[0] >= 4 * mk && kk[6] >= mk ? 1 : 0) + (Gk && kk[6] >= 4 * mk && kk[0] >= mk ? 1 : 0)
+       reveal() {
+         const {
+           timeline: VV,
+           tier: GV,
+           fx: FV
+         } = this.options;
+         this.setPhase("reveal"), this.animate(this.parts.character, [{
+           opacity: 0,
+           transform: "translateY(30%) scale(0.5)"
+         }, {
+           opacity: 1,
+           transform: "translateY(-4%) scale(1.08)",
+           offset: .6
+         }, {
+           opacity: 1,
+           transform: "none"
+ ... (14 more added lines; see GitHub link above)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L236-L237` → after: `L536-L539`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR536) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L536-L539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/278.js#L536-L539) · [Before (L236-L237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/278.js#L236-L237)

```diff
-       finderPenaltyTerminateAndCount(kk, mk, Gk) {
-         return kk && (this.finderPenaltyAddHistory(mk, Gk), mk = 0), mk += this.size, this.finderPenaltyAddHistory(mk, Gk), this.finderPenaltyCountPatterns(Gk)
+       skip() {
+         var VV;
+         (this.clearTimers(), this.cancelAnimations(), this.popped) || (null === (VV = this.options.fx) || void 0 === VV || VV.clear());
+         this.markOpened(), this.parts.body.style.opacity = "0", this.parts.character.style.opacity = "1", this.parts.character.style.transform = "none", this.setPhase("done")
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L239-L240` → after: `L541-L543`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR541) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L541-L543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/278.js#L541-L543) · [Before (L239-L240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/278.js#L239-L240)

```diff
-       finderPenaltyAddHistory(kk, mk) {
-         0 === mk[0] && (kk += this.size), mk.pop(), mk.unshift(kk)
+       cancelAnimations() {
+         for (const VV of this.animations) VV.cancel();
+         this.animations = []
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L242-L255` → after: `L545-L547`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR545) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L545-L547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/278.js#L545-L547) · [Before (L242-L255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/278.js#L242-L255)

```diff
-     }
- 
-     function Uk(kk, mk, Gk) {
-       if (mk < 0 || mk > 31 || kk >>> mk !== 0) throw new RangeError("Value out of range");
-       for (let Qk = mk - 1; Qk >= 0; Qk--) Gk.push(kk >>> Qk & 1)
-     }
- 
-     function gk(kk, mk) {
-       return 0 !== (kk >>> mk & 1)
-     }
-     class lk {
-       constructor(kk, mk, Gk) {
-         if (this.mode = kk, this.numChars = mk, this.bitData = Gk, mk < 0) throw new RangeError("Invalid argument");
-         this.bitData = Gk.slice()
+       clearTimers() {
+         for (const VV of this.timers) clearTimeout(VV);
+         this.timers = []
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L257-L258` → after: `L549-L550`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR549) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L549-L550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/278.js#L549-L550) · [Before (L257-L258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/278.js#L257-L258)

```diff
-       getData() {
-         return this.bitData.slice()
+       dispose() {
+         this.clearTimers(), this.cancelAnimations(), this.parts.body.style.removeProperty("opacity"), this.parts.character.style.removeProperty("opacity"), this.parts.character.style.removeProperty("transform")
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L261-L267` → after: `L553-L598`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR553) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L553-L598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/278.js#L553-L598) · [Before (L261-L267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/278.js#L261-L267)

```diff
-     const pk = [1, 10, 12, 14],
-       qk = [2, 9, 11, 13],
-       Ck = [4, 8, 16, 16];
- 
-     function Rk(kk, mk) {
-       return kk[Math.floor((mk + 7) / 17) + 1]
-     }
+     var rV = FV(5102);
+     const ZV = {
+       2: 500,
+       3: 1200
+     };
+     const WV = {
+       1: {
+         arriveMs: 450,
+         wobbles: [5, 9],
+         chargeMs: 500,
+         hitStopMs: 80,
+         revealAt: 700,
+         cardAt: 1050,
+         buttonsAt: 2400,
+         burstParticles: 50,
+         flashAlpha: .25,
+ ... (30 more added lines; see GitHub link above)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L270-L272` → after: `L601-L605`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR601) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L601-L605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/278.js#L601-L605) · [Before (L270-L272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/278.js#L270-L272)

```diff
-       const mk = [];
-       for (const Gk of kk) Uk(Gk, 8, mk);
-       return new lk(Ck, kk.length, mk)
+       const GV = WV[VV];
+       return {
+         ...GV,
+         burstAt: GV.chargeMs + GV.hitStopMs
+       }
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L275-L280` → after: `L613-L619`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR613) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L613-L619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/278.js#L613-L619) · [Before (L275-L280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/278.js#L275-L280)

```diff
-     function Lk(kk) {
-       if (!Ik(kk)) throw new RangeError("String contains non-numeric characters");
-       const mk = [];
-       for (let Gk = 0; Gk < kk.length;) {
-         const Qk = Math.min(kk.length - Gk, 3);
-         Uk(Number.parseInt(kk.substring(Gk, Gk + Qk), 10), 3 * Qk + 1, mk), Gk += Qk
+     function PV(VV, GV, FV) {
+       const kV = document.createElement("canvas"),
+         iV = Math.ceil(VV * GV);
+       kV.width = iV, kV.height = iV;
+       const lV = kV.getContext("2d");
+       return lV && FV(lV, iV), {
+         image: kV
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L285-L293` → after: `L623-L626`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR623) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L623-L626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/278.js#L623-L626) · [Before (L285-L293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/278.js#L285-L293)

```diff
-     function ik(kk) {
-       if (!Tk(kk)) throw new RangeError("String contains unencodable characters in alphanumeric mode");
-       const mk = [];
-       let Gk;
-       for (Gk = 0; Gk + 2 <= kk.length; Gk += 2) {
-         let Qk = 45 * Zk.indexOf(kk.charAt(Gk));
-         Qk += Zk.indexOf(kk.charAt(Gk + 1)), Uk(Qk, 11, mk)
-       }
-       return Gk < kk.length && Uk(Zk.indexOf(kk.charAt(Gk)), 6, mk), new lk(qk, kk.length, mk)
+     function HV(VV, GV) {
+       return PV(16, GV, ((GV, FV) => {
+         GV.fillStyle = VV, GV.fillRect(.3 * FV, 0, .4 * FV, FV)
+       }))
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L296-L297` → after: `L629-L632`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR629) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L629-L632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/278.js#L629-L632) · [Before (L296-L297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/278.js#L296-L297)

```diff
-     function Ik(kk) {
-       return Jk.test(kk)
+     function nV(VV, GV, FV) {
+       return PV(14, FV, ((FV, kV) => {
+         FV.fillStyle = GV, FV.fillRect(0, 0, kV, kV), FV.fillStyle = VV, FV.fillRect(0, 0, kV, .35 * kV)
+       }))
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L300-L301` → after: `L635-L645`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR635) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L635-L645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/278.js#L635-L645) · [Before (L300-L301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/278.js#L300-L301)

```diff
-     function Tk(kk) {
-       return dk.test(kk)
+     function xV(VV, GV) {
+       return PV(arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 20, GV, ((GV, FV) => {
+         const kV = FV / 2;
+         GV.fillStyle = VV, GV.beginPath();
+         for (let VV = 0; VV < 10; VV++) {
+           const FV = VV % 2 === 0 ? kV : .45 * kV,
+             iV = -Math.PI / 2 + VV * Math.PI / 5;
+           GV.lineTo(kV + Math.cos(iV) * FV, kV + Math.sin(iV) * FV)
+         }
+         GV.closePath(), GV.fill()
+       }))
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L305-L311` → after: `L649-L652`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR649) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L649-L652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/278.js#L649-L652) · [Before (L305-L311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/278.js#L305-L311)

```diff
-       let Gk = 0;
-       for (const Qk of kk) {
-         const kk = Rk(Qk.mode, mk);
-         if (Qk.numChars >= 1 << kk) return Number.POSITIVE_INFINITY;
-         Gk += 4 + kk + Qk.bitData.length
-       }
-       return Gk
+       return PV(arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 24, GV, ((GV, FV) => {
+         const kV = GV.createRadialGradient(FV / 2, FV / 2, 0, FV / 2, FV / 2, FV / 2);
+         kV.addColorStop(0, "rgba(255,255,255,1)"), kV.addColorStop(.25, VV), kV.addColorStop(1, "rgba(0,0,0,0)"), GV.fillStyle = kV, GV.fillRect(0, 0, FV, FV)
+       }))
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L315-L318` → after: `L700-L701`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR700) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L700-L701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/278.js#L700-L701) · [Before (L315-L318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/278.js#L315-L318)

```diff
-       kk = encodeURI(kk);
-       const mk = [];
-       for (let Gk = 0; Gk < kk.length; Gk++) "%" !== kk.charAt(Gk) ? mk.push(kk.charCodeAt(Gk)) : (mk.push(Number.parseInt(kk.substring(Gk + 1, Gk + 3), 16)), Gk += 2);
-       return mk
+       let [GV, FV] = VV;
+       return GV + Math.random() * (FV - GV)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L322-L332` → after: `L705`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR705) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/278.js#L705) · [Before (L322-L332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/278.js#L322-L332)

```diff
-       if (kk < jk || kk > Mk) throw new RangeError("Version number out of range");
-       let mk = (16 * kk + 128) * kk + 64;
-       if (kk >= 2) {
-         const Gk = Math.floor(kk / 7) + 2;
-         mk -= (25 * Gk - 10) * Gk - 55, kk >= 7 && (mk -= 36)
-       }
-       return mk
-     }
- 
-     function Dk(kk, mk) {
-       return Math.floor(uk(kk) / 8) - nk[mk[0]][kk] * ek[mk[0]][kk]
+       return VV[Math.floor(Math.random() * VV.length)]
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L334-L339` → after: `L707-L884`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR707) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L707-L884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/278.js#L707-L884) · [Before (L334-L339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/278.js#L334-L339)

```diff
- 
-     function ak(kk, mk) {
-       const Gk = mk.map((kk => 0));
-       for (const Qk of kk) {
-         const kk = Qk ^ Gk.shift();
-         Gk.push(0), mk.forEach(((mk, Qk) => Gk[Qk] ^= wk(mk, kk)))
+     class QV {
+       constructor(VV, GV) {
+         var FV, kV, iV;
+         this.canvas = VV, this.options = GV, this.context = void 0, this.sprites = void 0, this.particles = [], this.scale = void 0, this.frame = 0, this.lastAt = 0, this.embersUntil = 0, this.embersX = 0, this.rainUntil = 0, this.spawnCarry = 0, this.stopped = !1, this.frameMs = … [truncated]
+           const GV = Math.min(VV - this.lastAt, 50);
+           this.lastAt = VV, this.spawnLingering(GV), this.step(GV), this.draw();
+           const FV = VV < this.embersUntil || VV < this.rainUntil;
+           this.frame = this.particles.length > 0 || FV ? requestAnimationFrame(this.PX) : 0, 0 === this.frame && (this.canvas.style.visibility = "hidden")
+         }, this.context = VV.getContext("2d"), this.scale = Math.min(window.devicePixelRatio || 1, GV.phone ? 1.5 : 2), this.sprites = (FV = GV.wrap, kV = SV[GV.tier], iV = this.scale, {
+           burst: NV[FV](iV),
+           spark: sV(kV, iV),
+           rain: [xV("#ffc83d", iV, 16), HV("#ffc83d", iV), HV("#fff1b8", iV)]
+         }), this.resize()
+       }
+       resize() {
+         const {
+ ... (162 more added lines; see GitHub link above)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L351` → after: `L894-L897`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR894) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L894-L897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/278.js#L894-L897) · [Before (L351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/278.js#L351)

```diff
-     function Ek(kk, mk) {
+     function fG(VV) {
+       let {
+         request: GV
+       } = VV;
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L353-L359` → after: `L899-L911`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR899) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L899-L911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/278.js#L899-L911) · [Before (L353-L359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/278.js#L353-L359)

```diff
-         ecc: Gk = "L",
-         boostEcc: Jk = !1,
-         minVersion: dk = 1,
-         maxVersion: Zk = 40,
-         maskPattern: nk = -1,
-         border: ek = 1
-       } = mk || {}, gk = "string" === typeof kk ? "" === (lk = kk) ? [] : Ik(lk) ? [Lk(lk)] : Tk(lk) ? [ik(lk)] : [Pk(Sk(lk))] : Array.isArray(kk) ? [Pk(kk)] : void 0;
+         t: FV
+       } = (0, fV.D)(), {
+         userContext: iV
+       } = (0, eV.e)(), {
+         gift: wV,
+         preview: tV
+       } = GV, {
+         isTouchScreen: qV
+       } = (0, KV.l)(["isTouchScreen"]), AV = function(VV) {
+         var GV;
+         const FV = rV.i.find((GV => GV.id === VV));
+         return null !== (GV = null === FV || void 0 === FV ? void 0 : FV.id) && void 0 !== GV ? GV : "classic"
+       }(wV.wrap), TV = (mV = wV.gems) >= ZV[3] ? 3 : mV >= ZV[2] ? 2 : 1;
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L361-L373` → after: `L913-L1127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR913) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L913-L1127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/278.js#L913-L1127) · [Before (L361-L373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/278.js#L361-L373)

```diff
-       if (!gk) throw new Error("uqr only supports encoding string and binary data, but got: " + typeof kk);
-       const pk = function(kk, mk) {
-           let Gk, Qk, Hk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
-             Jk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 40,
-             dk = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : -1,
-             Zk = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
-           if (!(jk <= Hk && Hk <= Jk && Jk <= Mk) || dk < -1 || dk > 7) throw new RangeError("Invalid value");
-           for (Gk = Hk;; Gk++) {
-             const hk = 8 * Dk(Gk, mk),
-               ck = vk(kk, Gk);
-             if (ck <= hk) {
-               Qk = ck;
-               break
+       const DV = `${AV}:t${TV}`,
+         [CV] = (0, kV.useState)((() => function(VV, GV) {
+           const [FV] = VV.cosmeticPacks;
+           let kV = null;
+           if ((0, VG.d)(VV) ? kV = "rank" : void 0 === FV && VV.premiumCurrency > 0 && (kV = "gems"), void 0 === FV) return {
+             cosmetics: GV,
+             badge: kV
+           };
+           const iV = (0, GG.c)(FV),
+             lV = void 0 === iV ? void 0 : FG.b[iV];
+           if (void 0 !== lV) return {
+             cosmetics: lV.cosmetics,
+             badge: kV
+           };
+           const fV = {
+               ...GV
+ ... (199 more added lines; see GitHub link above)
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L375` → after: `L1129-L1199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR1129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L1129-L1199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/278.js#L1129-L1199) · [Before (L375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/278.js#L375)

```diff
-             if (Gk >= Jk) throw new RangeError("Data too long")
+           }), XG && (0, YV.jsxs)(XV.e, {
+             className: "GiftOpeningSkip",
+             onClick: yG,
+             children: [FV("giftOpening:skip"), " ", (0, YV.jsx)(MV.e, {
+               name: "arrow-right"
+             })]
+           }), "done" === JV && (0, YV.jsx)(aV, {
+             gift: wV,
+             preview: tV,
+             analyticsValue: DV,
+             onReplay: () => {
+               PV(WV + 1)
+             },
+             onClose: KG
+           })]
+         })
+ ... (55 more added lines; see GitHub link above)
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L377-L381` → after: `L1201-L1248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR1201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L1201-L1248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/278.js#L1201-L1248) · [Before (L377-L381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/278.js#L377-L381)

```diff
-           for (const jk of [hk, ck, xk]) Zk && Qk <= 8 * Dk(Gk, jk) && (mk = jk);
-           const nk = [];
-           for (const hk of kk) {
-             Uk(hk.mode[0], 4, nk), Uk(hk.numChars, Rk(hk.mode, Gk), nk);
-             for (const kk of hk.getData()) nk.push(kk)
+         };
+         return GV
+       }
+       liveHowl() {
+         return this._unloaded ? null : this._howl
+       }
+       loaded() {
+         return "loaded" === this._howl.state()
+       }
+       unloadOnceIdle() {
+         (0, lV.g)(this._howl, (() => {
+           this._unloaded = !0
+         }))
+       }
+       setGlobalVolume(VV) {
+         this._volumeMultiplier.setMultiplierType("globalVolume", VV), this._howl.volume(VV)
+ ... (32 more added lines; see GitHub link above)
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L383-L422` → after: `L1250-L1272`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR1250) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L1250-L1272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/278.js#L1250-L1272) · [Before (L383-L422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/278.js#L383-L422)

```diff
-           const ek = 8 * Dk(Gk, mk);
-           Uk(0, Math.min(4, ek - nk.length), nk), Uk(0, (8 - nk.length % 8) % 8, nk);
-           for (let hk = 236; nk.length < ek; hk ^= 253) Uk(hk, 8, nk);
-           const gk = Array.from({
-             length: Math.ceil(nk.length / 8)
-           }, (() => 0));
-           return nk.forEach(((kk, mk) => gk[mk >>> 3] |= kk << 7 - (7 & mk))), new Xk(Gk, mk, gk, dk)
-         }(gk, Hk[Gk], dk, Zk, nk, Jk),
-         qk = function(kk) {
-           let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
-           if (!mk) return kk;
-           const {
-             size: Gk
-           } = kk, hk = Gk + 2 * mk;
-           kk.size = hk, kk.data.forEach((kk => {
-             for (let Gk = 0; Gk < mk; Gk++) kk.unshift(!1), kk.push(!1)
- ... (24 more removed lines; see GitHub link above)
+         })
+       }
+       loadSound(VV, GV) {
+         const FV = VV[GV];
+         if (FV) return FV;
+         const iV = this.makeSound(VV, GV);
+         for (const fV of null !== (lV = (0, kV.r)(GV)) && void 0 !== lV ? lV : []) {
+           var lV;
+           VV[fV] || this.makeSound(VV, fV)
+         }
+         return iV
+       }
+       makeSound(VV, GV) {
+         (0, LV.e)(GV);
+         const FV = new eV(GV, IV.e.get("soundVolume"));
+         return VV[GV] = FV, FV
+ ... (7 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/279.js` (n07lhx.7a0e17e6 → teh2lt.de3f7299)

- **File**: `bundles/preprod.bloxd.io/chunks/js/279.js` (33 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef)

#### 1. `bundles/preprod.bloxd.io/chunks/js/279.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716efR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/279.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/279.js#L2)

```diff
- export const ids = [278, 279];
+ export const ids = [277, 279];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/279.js` (Changed code · before: `L4-L6` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716efR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef) · [After (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/279.js#L4-L7) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/279.js#L4-L6)

```diff
-   39004: (kk, mk, Gk) => {
-     Gk.d(mk, {
-       c: () => Jk
+   42040: (VV, GV, FV) => {
+     FV.r(GV), FV.d(GV, {
+       openTeamRace: () => qG,
+       showTeamRaceResult: () => AG
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/279.js` (Changed code · before: `L8-L12` → after: `L9-L46`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716efR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef) · [After (L9-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/279.js#L9-L46) · [Before (L8-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/279.js#L8-L12)

```diff
-     var Qk = Gk(5436),
-       hk = Gk(1424),
-       ck = Gk(5482),
-       xk = Gk(1913),
-       Hk = Gk(1322);
+     FV(4759), FV(39460), FV(39469);
+     var kV = FV(1414),
+       iV = FV.n(kV),
+       lV = FV(76),
+       fV = FV(1565),
+       KV = FV(1863),
+       yV = FV(5167),
+       IV = FV(38965),
+       dV = FV(38945),
+       XV = FV(4634),
+       MV = FV(4170),
+       LV = FV(1897),
+       jV = FV(3249),
+       RV = FV(1979),
+       eV = FV(1472),
+       gV = (FV(5265), FV(2727)),
+ ... (22 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/279.js` (Changed code · before: `L16-L17` → after: `L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716efR50) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef) · [After (L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/279.js#L50) · [Before (L16-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/279.js#L16-L17)

```diff
-         text: mk,
-         shareLabel: Gk
+         team: GV
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/279.js` (Changed code · before: `L21-L41` → after: `L54-L59`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716efR54) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef) · [After (L54-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/279.js#L54-L59) · [Before (L21-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/279.js#L21-L41)

```diff
-       } = (0, hk.F)(), [dk, Zk] = (0, ck.m)(), jk = void 0 !== Gk && (0, ck.i)();
-       return (0, Hk.jsxs)("div", {
-         className: "CopyTextRow",
-         children: [(0, Hk.jsx)("div", {
-           className: "CopyTextRowText",
-           children: mk
-         }), (0, Hk.jsx)(xk.d, {
-           className: "CopyTextRowButton",
-           onClick: () => {
-             jk ? (0, ck.k)(mk, {
-               useShareSheet: !0,
-               onOutcome: kk => {
-                 "copied" === kk && Zk()
-               }
-             }) : ((0, Qk.g)(mk).catch((kk => {
-               console.error("Failed to copy text:", kk)
- ... (5 more removed lines; see GitHub link above)
+       } = (0, fV.D)();
+       return (0, DV.jsxs)("span", {
+         className: iV()("TeamRaceTeamName", UV(GV)),
+         children: [(0, DV.jsx)(mV.e, {
+           team: GV
+         }), " ", CV(FV, GV)]
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/279.js` (Changed code · before: `L61-L88` → after: `L63-L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716efR63) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef) · [After (L63-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/279.js#L63-L69) · [Before (L61-L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/279.js#L61-L88)

```diff
-     function ek() {
-       const [kk, mk] = (0, Qk.useState)((() => {
-         if ((0, jk.p)(window.location.hostname, (0, Zk.k)())) return window.location.href;
-         const kk = (0, Zk.q)();
-         return null !== kk ? (0, jk.w)(window.location.href, kk) : void 0
-       }));
-       return (0, Qk.useEffect)((() => {
-         if (void 0 !== kk) return;
-         let Gk = !0;
-         return async function() {
-           if ((0, ck.l)(xk.e.localDomain)) return xk.e.localDomain;
-           try {
-             const kk = await fetch(ck.e, {
-                 cache: "no-store"
-               }),
-               {
- ... (12 more removed lines; see GitHub link above)
+     function EV(VV) {
+       const [GV, FV] = VV.teams, kV = GV.superGems + FV.superGems;
+       if (kV <= 0 || GV.superGems === FV.superGems) return [50, 50];
+       const iV = GV.superGems > FV.superGems,
+         [lV, fV] = iV ? [GV.superGems, FV.superGems] : [FV.superGems, GV.superGems],
+         KV = fV > 0 ? Math.min(Math.ceil(100 * lV / kV), 99) : 100;
+       return iV ? [KV, 100 - KV] : [100 - KV, KV]
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/279.js` (Changed code · before: `L93` → after: `L74`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716efR74) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef) · [After (L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/279.js#L74) · [Before (L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/279.js#L93)

```diff
-         text: mk
+         race: GV
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/279.js` (Changed code · before: `L96-L114` → after: `L77-L142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716efR77) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef) · [After (L77-L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/279.js#L77-L142) · [Before (L96-L114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/279.js#L96-L114)

```diff
-         data: Gk,
-         size: ck
-       } = (0, Qk.useMemo)((() => (0, hk.encode)(mk, {
-         ecc: "M",
-         border: 4
-       })), [mk]), xk = Gk.flatMap(((kk, mk) => kk.map(((kk, Gk) => kk ? `M${Gk} ${mk}h1v1h-1z` : "")))).join("");
-       return (0, Mk.jsxs)("svg", {
-         className: "DevPhoneTestQr",
-         viewBox: `0 0 ${ck} ${ck}`,
-         shapeRendering: "crispEdges",
-         role: "img",
-         "aria-label": mk,
-         children: [(0, Mk.jsx)("rect", {
-           width: ck,
-           height: ck,
-           fill: "white"
- ... (3 more removed lines; see GitHub link above)
+         t: FV
+       } = (0, fV.D)(), [kV, KV] = GV.teams, yV = EV(GV), IV = yV[0], [dV, XV] = (0, lV.useState)(50);
+       return (0, lV.useEffect)((() => {
+         const VV = requestAnimationFrame((() => {
+           XV(IV)
+         }));
+         return () => {
+           cancelAnimationFrame(VV)
+         }
+       }), [IV]), (0, DV.jsxs)("div", {
+         className: "TeamRaceVersus",
+         children: [(0, DV.jsx)("div", {
+           className: "TeamRaceVersusTeams",
+           children: GV.teams.map(((VV, kV) => {
+             let {
+               team: fV
+ ... (50 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/279.js` (Changed code · before: `L121` → after: `L149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716efR149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef) · [After (L149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/279.js#L149) · [Before (L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/279.js#L121)

```diff
-         onDismiss: mk
+         race: GV
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/279.js` (Changed code · before: `L123-L126` → after: `L151-L158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716efR151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef) · [After (L151-L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/279.js#L151-L158) · [Before (L123-L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/279.js#L123-L126)

```diff
-       const Gk = ek(),
-         hk = (0, Qk.useRef)({
-           run: 0,
-           at: -1 / 0
+       const {
+         t: FV,
+         selectedLanguage: kV
+       } = (0, fV.D)();
+       if (Date.now() >= GV.endsAtMs) {
+         const VV = (0, fV.i)(kV.code, "teamRace:raceOver", GV.fixAtMs, {
+           day: "numeric",
+           month: "short"
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/279.js` (Changed code · before: `L128-L159` → after: `L160-L173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716efR160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef) · [After (L160-L173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/279.js#L160-L173) · [Before (L128-L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/279.js#L128-L159)

```diff
-       (0, Jk.h)("skipped"), (0, Qk.useEffect)((() => ((0, dk.C)(nk, {
-         overridesPause: !0
-       }), () => {
-         (0, dk.y)(nk)
-       })), []);
-       return (0, Mk.jsxs)("div", {
-         className: "DevPhoneTestOverlay",
-         children: [(0, Mk.jsxs)("h1", {
-           className: "DevPhoneTestTitle",
-           children: ["Test on your ", (0, Mk.jsx)("span", {
-             onClick: () => {
-               const kk = performance.now();
-               hk.current = {
-                 run: (0, jk.m)(hk.current.run, hk.current.at, kk),
-                 at: kk
-               }, hk.current.run >= jk.e && ((0, Zk.c)(), mk())
- ... (16 more removed lines; see GitHub link above)
+         return (0, DV.jsx)("span", {
+           className: "TeamRaceOver SmallTextBold",
+           children: FV("teamRace:raceOver", {
+             date: VV
+           })
+         })
+       }
+       return (0, DV.jsxs)("span", {
+         className: "TeamRaceClock",
+         children: [(0, DV.jsx)(LV.e, {
+           name: "hourglass"
+         }), (0, DV.jsx)(aV.e, {
+           toTime: GV.endsAtMs,
+           short: !0
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/279.js` (Changed code · before: `L163-L305` → after: `L177-L194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716efR177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef) · [After (L177-L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/279.js#L177-L194) · [Before (L163-L305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/279.js#L163-L305)

```diff
-   },
-   38875: (kk, mk, Gk) => {
-     Gk.d(mk, {
-       encode: () => Ek
-     });
-     var Qk = (kk => (kk[kk.Border = -1] = "Border", kk[kk.Data = 0] = "Data", kk[kk.Function = 1] = "Function", kk[kk.Position = 2] = "Position", kk[kk.Timing = 3] = "Timing", kk[kk.Alignment = 4] = "Alignment", kk))(Qk || {});
-     const hk = [1, 0],
-       ck = [2, 3],
-       xk = [3, 2],
-       Hk = {
-         L: [0, 1],
-         M: hk,
-         Q: ck,
-         H: xk
-       },
-       Jk = /^\d*$/,
- ... (127 more removed lines; see GitHub link above)
+     const ZV = "nova",
+       WV = "hands_0";
+ 
+     function vV(VV) {
+       var GV;
+       return null !== (GV = VV.hyperPack) && void 0 !== GV ? GV : null
+     }
+ 
+     function SV(VV, GV) {
+       return "gloves" === GV ? {
+         pack: vV(VV),
+         cut: !1
+       } : "boots" === GV && null !== VV.restPack ? {
+         pack: VV.restPack,
+         cut: !1
+       } : {
+ ... (2 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/279.js` (Changed code · before: `L307-L317` → after: `L196-L208`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716efR196) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef) · [After (L196-L208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/279.js#L196-L208) · [Before (L307-L317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/279.js#L307-L317)

```diff
-       drawCodewords(kk) {
-         if (kk.length !== Math.floor(uk(this.version) / 8)) throw new RangeError("Invalid argument");
-         let mk = 0;
-         for (let Gk = this.size - 1; Gk >= 1; Gk -= 2) {
-           6 === Gk && (Gk = 5);
-           for (let Qk = 0; Qk < this.size; Qk++)
-             for (let hk = 0; hk < 2; hk++) {
-               const ck = Gk - hk,
-                 xk = 0 === (Gk + 1 & 2) ? this.size - 1 - Qk : Qk;
-               !this.types[xk][ck] && mk < 8 * kk.length && (this.modules[xk][ck] = gk(kk[mk >>> 3], 7 - (7 & mk)), mk++)
-             }
+     }
+ 
+     function PV(VV, GV) {
+       return null === SV(VV, GV).pack
+     }
+ 
+     function HV(VV, GV) {
+       var FV, kV;
+       if ("gloves" === GV) {
+         var iV, lV;
+         const GV = vV(VV);
+         return null !== (iV = null === GV ? null : null === (lV = (0, yV.k)(GV)) || void 0 === lV ? void 0 : lV.cosmetics) && void 0 !== iV ? iV : {
+           hands: WV
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/279.js` (Changed code · before: `L320-L374` → after: `L211-L347`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716efR211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef) · [After (L211-L347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/279.js#L211-L347) · [Before (L320-L374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/279.js#L320-L374)

```diff
-       applyMask(kk) {
-         if (kk < 0 || kk > 7) throw new RangeError("Mask value out of range");
-         for (let mk = 0; mk < this.size; mk++)
-           for (let Gk = 0; Gk < this.size; Gk++) {
-             let Qk;
-             switch (kk) {
-               case 0:
-                 Qk = (Gk + mk) % 2 === 0;
-                 break;
-               case 1:
-                 Qk = mk % 2 === 0;
-                 break;
-               case 2:
-                 Qk = Gk % 3 === 0;
-                 break;
-               case 3:
- ... (39 more removed lines; see GitHub link above)
+       const {
+         pack: fV,
+         cut: KV
+       } = SV(VV, GV), IV = null !== (FV = null === fV ? null : null === (kV = (0, yV.k)(fV)) || void 0 === kV ? void 0 : kV.cosmetics) && void 0 !== FV ? FV : OV.b[ZV].cosmetics;
+       return KV ? {
+         shoes: IV.shoes
+       } : IV
+     }
+ 
+     function nV(VV) {
+       var GV;
+       let {
+         prizes: FV,
+         piece: kV,
+         className: lV,
+         onOpen: KV
+ ... (121 more added lines; see GitHub link above)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/279.js` (Changed code · before: `L376-L401` → after: `L349-L350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716efR349) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef) · [After (L349-L350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/279.js#L349-L350) · [Before (L376-L401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/279.js#L376-L401)

```diff
-         let mk = 0;
-         for (const Qk of this.modules) mk = Qk.reduce(((kk, mk) => kk + (mk ? 1 : 0)), mk);
-         const Gk = this.size * this.size;
-         return kk += 10 * (Math.ceil(Math.abs(20 * mk - 10 * Gk) / Gk) - 1), kk
-       }
-       getAlignmentPatternPositions() {
-         if (1 === this.version) return [];
-         {
-           const kk = Math.floor(this.version / 7) + 2,
-             mk = 32 === this.version ? 26 : 2 * Math.ceil((4 * this.version + 4) / (2 * kk - 2)),
-             Gk = [6];
-           for (let Qk = this.size - 7; Gk.length < kk; Qk -= mk) Gk.splice(1, 0, Qk);
-           return Gk
-         }
-       }
-       finderPenaltyCountPatterns(kk) {
- ... (10 more removed lines; see GitHub link above)
+         }, GV)))
+       })
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/279.js` (Changed code · before: `L404-L406` → after: `L353-L365`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716efR353) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef) · [After (L353-L365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/279.js#L353-L365) · [Before (L404-L406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/279.js#L404-L406)

```diff
-     function Uk(kk, mk, Gk) {
-       if (mk < 0 || mk > 31 || kk >>> mk !== 0) throw new RangeError("Value out of range");
-       for (let Qk = mk - 1; Qk >= 0; Qk--) Gk.push(kk >>> Qk & 1)
+     function hV(VV) {
+       let {
+         team: GV
+       } = VV;
+       const {
+         t: FV
+       } = (0, fV.D)();
+       return (0, DV.jsxs)("span", {
+         className: iV()("TeamRaceBadge", UV(GV)),
+         children: [(0, DV.jsx)(LV.e, {
+           name: "award"
+         }), FV("teamRace:profileBadge")]
+       })
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/279.js` (Changed code · before: `L410` → after: `L369`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716efR369) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef) · [After (L369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/279.js#L369) · [Before (L410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/279.js#L410)

```diff
-       return 0 !== (kk >>> mk & 1)
+       return "rest" !== VV && (0, tV.m)(GV) ? "skin" : "boots"
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/279.js` (Changed code · before: `L412-L419` → after: `L371-L399`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716efR371) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef) · [After (L371-L399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/279.js#L371-L399) · [Before (L412-L419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/279.js#L412-L419)

```diff
-     class lk {
-       constructor(kk, mk, Gk) {
-         if (this.mode = kk, this.numChars = mk, this.bitData = Gk, mk < 0) throw new RangeError("Invalid argument");
-         this.bitData = Gk.slice()
-       }
-       getData() {
-         return this.bitData.slice()
-       }
+ 
+     function VG(VV, GV, FV) {
+       return "gloves" === FV ? function(VV, GV) {
+         return null === GV ? VV("teamRace:skinGloves") : (0, TV.d)(GV)
+       }(VV, vV(GV)) : "boots" === FV ? function(VV, GV) {
+         return null === GV ? VV("teamRace:skinBoots") : (0, TV.d)(GV)
+       }(VV, GV.restPack) : function(VV, GV) {
+         return null === GV ? VV("teamRace:fullSkin") : (0, TV.d)(GV)
+       }(VV, GV.topPack)
+     }
+     const GG = "\0";
+ 
+     function FG(VV) {
+       let {
+         labelKey: GV,
+         gems: FV,
+ ... (13 more added lines; see GitHub link above)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/279.js` (Changed code · before: `L426` → after: `L403`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716efR403) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef) · [After (L403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/279.js#L403) · [Before (L426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/279.js#L426)

```diff
-       return kk[Math.floor((mk + 7) / 17) + 1]
+       return null !== GV && GV <= VV.topPlaces ? "top" : null !== GV && GV <= VV.prizePlaces ? "skin" : "rest"
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/279.js` (Changed code · before: `L430-L432` → after: `L407-L468`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716efR407) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef) · [After (L407-L468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/279.js#L407-L468) · [Before (L430-L432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/279.js#L430-L432)

```diff
-       const mk = [];
-       for (const Gk of kk) Uk(Gk, 8, mk);
-       return new lk(Ck, kk.length, mk)
+       var GV, FV;
+       let {
+         race: kV,
+         team: iV,
+         openPrize: lV
+       } = VV;
+       const {
+         t: KV
+       } = (0, fV.D)(), yV = kV.prizes[iV], IV = CV(KV, iV), dV = null === kV.result && kV.own.team === iV && kV.own.superGems > 0 ? QV(kG(kV, kV.own.place), yV) : null, XV = (0, tV.m)(yV), MV = XV ? [{
+         piece: "skin",
+         title: KV("teamRace:topPlayers", {
+           places: kV.prizePlaces
+         })
+       }, {
+         piece: "boots",
+         title: KV("teamRace:everyoneElse", {
+ ... (46 more added lines; see GitHub link above)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/279.js` (Changed code · before: `L436-L442` → after: `L472-L511`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716efR472) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef) · [After (L472-L511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/279.js#L472-L511) · [Before (L436-L442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/279.js#L436-L442)

```diff
-       if (!Ik(kk)) throw new RangeError("String contains non-numeric characters");
-       const mk = [];
-       for (let Gk = 0; Gk < kk.length;) {
-         const Qk = Math.min(kk.length - Gk, 3);
-         Uk(Number.parseInt(kk.substring(Gk, Gk + Qk), 10), 3 * Qk + 1, mk), Gk += Qk
-       }
-       return new lk(pk, kk.length, mk)
+       let {
+         prizes: GV,
+         piece: FV,
+         title: kV,
+         own: lV = !1,
+         className: KV,
+         onOpen: yV
+       } = VV;
+       const {
+         t: IV
+       } = (0, fV.D)(), dV = VG(IV, GV, FV);
+       return (0, DV.jsxs)("button", {
+         type: "button",
+         className: iV()("TeamRaceTier", `TeamRaceTier-${FV}`, KV, {
+           TeamRaceTierOwn: lV
+         }),
+ ... (24 more added lines; see GitHub link above)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/279.js` (Changed code · before: `L446-L453` → after: `L515-L540`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716efR515) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef) · [After (L515-L540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/279.js#L515-L540) · [Before (L446-L453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/279.js#L446-L453)

```diff
-       if (!Tk(kk)) throw new RangeError("String contains unencodable characters in alphanumeric mode");
-       const mk = [];
-       let Gk;
-       for (Gk = 0; Gk + 2 <= kk.length; Gk += 2) {
-         let Qk = 45 * Zk.indexOf(kk.charAt(Gk));
-         Qk += Zk.indexOf(kk.charAt(Gk + 1)), Uk(Qk, 11, mk)
-       }
-       return Gk < kk.length && Uk(Zk.indexOf(kk.charAt(Gk)), 6, mk), new lk(qk, kk.length, mk)
+       var GV;
+       let {
+         race: FV,
+         close: kV
+       } = VV;
+       (0, gV.usePurchasesAllowed)(), (0, wV.d)();
+       const iV = null !== (GV = FV.hyperBonus) && void 0 !== GV ? GV : null;
+       return null === iV || Date.now() >= FV.endsAtMs ? null : iV.subscribed ? (0, DV.jsx)("div", {
+         className: "TeamRaceHyperLine",
+         children: (0, DV.jsx)(FG, {
+           labelKey: "teamRace:hyperYours",
+           gems: iV.dailySuperGems
+         })
+       }) : (0, YV.j)() && (0, gV.subscriptionsSold)() ? (0, DV.jsx)(oV.c, {
+         className: "HyperRankOneOff TeamRaceHyperLine",
+         analyticsClick: {
+ ... (10 more added lines; see GitHub link above)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/279.js` (Changed code · before: `L457` → after: `L544-L557`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716efR544) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef) · [After (L544-L557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/279.js#L544-L557) · [Before (L457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/279.js#L457)

```diff
-       return Jk.test(kk)
+       let {
+         prizes: GV,
+         openPrize: FV
+       } = VV;
+       const {
+         t: kV
+       } = (0, fV.D)();
+       return (0, DV.jsx)(lG, {
+         prizes: GV,
+         piece: "gloves",
+         title: kV("teamRace:hyperPiece"),
+         className: "TeamRaceHyperPiece",
+         onOpen: FV
+       })
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/279.js` (Changed code · before: `L461` → after: `L564-L622`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716efR564) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef) · [After (L564-L622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/279.js#L564-L622) · [Before (L461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/279.js#L461)

```diff
-       return dk.test(kk)
+       let {
+         race: GV,
+         team: FV,
+         piece: kV,
+         back: lV
+       } = VV;
+       const {
+         t: KV
+       } = (0, fV.D)(), yV = GV.prizes[FV], IV = CV(KV, FV), dV = xV(yV, kV), XV = (0, tV.m)(yV), MV = kV === (XV ? "skin" : "boots");
+       return (0, DV.jsxs)("div", {
+         className: "PremiumCurrencyPurchase TeamRace TeamRacePrizeDetail",
+         children: [(0, DV.jsx)("div", {
+           className: "PremiumCurrencyPurchaseTitle SmallTextBold",
+           children: VG(KV, yV, kV)
+         }), (0, DV.jsxs)("div", {
+           className: "TeamRacePrizeDetailStage",
+ ... (43 more added lines; see GitHub link above)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/279.js` (Changed code · before: `L465-L471` → after: `L626-L639`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716efR626) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef) · [After (L626-L639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/279.js#L626-L639) · [Before (L465-L471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/279.js#L465-L471)

```diff
-       let Gk = 0;
-       for (const Qk of kk) {
-         const kk = Rk(Qk.mode, mk);
-         if (Qk.numChars >= 1 << kk) return Number.POSITIVE_INFINITY;
-         Gk += 4 + kk + Qk.bitData.length
-       }
-       return Gk
+       const [FV, kV] = (0, lV.useState)(null);
+       return [null === FV ? null : (0, DV.jsx)(XG, {
+         race: VV,
+         team: FV.team,
+         piece: FV.piece,
+         back: () => {
+           kV(null)
+         }
+       }), function(VV) {
+         kV({
+           team: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : GV,
+           piece: VV
+         })
+       }]
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/279.js` (Changed code · before: `L475-L478` → after: `L643-L667`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716efR643) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef) · [After (L643-L667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/279.js#L643-L667) · [Before (L475-L478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/279.js#L475-L478)

```diff
-       kk = encodeURI(kk);
-       const mk = [];
-       for (let Gk = 0; Gk < kk.length; Gk++) "%" !== kk.charAt(Gk) ? mk.push(kk.charCodeAt(Gk)) : (mk.push(Number.parseInt(kk.substring(Gk + 1, Gk + 3), 16)), Gk += 2);
-       return mk
+       let {
+         race: GV
+       } = VV;
+       const {
+         t: FV
+       } = (0, fV.D)(), {
+         team: kV,
+         place: iV,
+         prizeCutoff: lV,
+         superGems: KV
+       } = GV.own, yV = CV(FV, kV);
+       if (null !== GV.result) return null;
+       if (KV > 0 && "rest" !== kG(GV, iV) || null === lV) return null;
+       const IV = Math.max(lV - KV + 1, 1);
+       return (0, DV.jsx)("span", {
+         className: "TeamRaceStanding",
+ ... (9 more added lines; see GitHub link above)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/279.js` (Changed code · before: `L482-L488` → after: `L673-L782`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716efR673) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef) · [After (L673-L782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/279.js#L673-L782) · [Before (L482-L488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/279.js#L482-L488)

```diff
-       if (kk < jk || kk > Mk) throw new RangeError("Version number out of range");
-       let mk = (16 * kk + 128) * kk + 64;
-       if (kk >= 2) {
-         const Gk = Math.floor(kk / 7) + 2;
-         mk -= (25 * Gk - 10) * Gk - 55, kk >= 7 && (mk -= 36)
-       }
-       return mk
+       let {
+         race: GV,
+         team: FV,
+         row: kV,
+         rowKey: lV,
+         open: KV,
+         toggle: yV,
+         openPrize: IV,
+         rowRef: dV
+       } = VV;
+       const {
+         t: XV
+       } = (0, fV.D)(), {
+         place: MV,
+         superGems: jV,
+         isOwn: RV,
+ ... (94 more added lines; see GitHub link above)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/279.js` (Changed code · before: `L491-L492` → after: `L785-L872`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716efR785) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef) · [After (L785-L872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/279.js#L785-L872) · [Before (L491-L492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/279.js#L491-L492)

```diff
-     function Dk(kk, mk) {
-       return Math.floor(uk(kk) / 8) - nk[mk[0]][kk] * ek[mk[0]][kk]
+     function gG(VV) {
+       let {
+         race: GV,
+         teamState: FV,
+         share: kV,
+         lists: KV,
+         shown: yV,
+         openPrize: IV,
+         openKey: dV,
+         setOpenKey: XV,
+         scrollMemory: MV
+       } = VV;
+       const {
+         t: LV
+       } = (0, fV.D)(), {
+         team: jV,
+ ... (72 more added lines; see GitHub link above)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/279.js` (Changed code · before: `L495-L501` → after: `L875-L962`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716efR875) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef) · [After (L875-L962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/279.js#L875-L962) · [Before (L495-L501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/279.js#L495-L501)

```diff
-     function ak(kk, mk) {
-       const Gk = mk.map((kk => 0));
-       for (const Qk of kk) {
-         const kk = Qk ^ Gk.shift();
-         Gk.push(0), mk.forEach(((mk, Qk) => Gk[Qk] ^= wk(mk, kk)))
-       }
-       return Gk
+     function YG(VV) {
+       let {
+         race: GV,
+         lists: FV
+       } = VV;
+       const {
+         t: kV
+       } = (0, fV.D)(), [KV, yV] = (0, lV.useState)(GV.own.team), [IV, dV] = MG(GV, GV.own.team), [XV, MV] = (0, lV.useState)({
+         sun: null,
+         moon: null
+       }), LV = (VV, GV) => {
+         MV((FV => ({
+           ...FV,
+           [VV]: GV
+         })))
+       }, jV = (0, lV.useRef)({
+ ... (72 more added lines; see GitHub link above)
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/279.js` (Changed code · before: `L505-L508` → after: `L966-L969`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716efR966) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef) · [After (L966-L969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/279.js#L966-L969) · [Before (L505-L508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/279.js#L505-L508)

```diff
-       if (kk >>> 8 !== 0 || mk >>> 8 !== 0) throw new RangeError("Byte out of range");
-       let Gk = 0;
-       for (let Qk = 7; Qk >= 0; Qk--) Gk = Gk << 1 ^ 285 * (Gk >>> 7), Gk ^= (mk >>> Qk & 1) * kk;
-       return Gk
+       null !== VV.result ? ((0, wG.c)("result", VV.raceId, GV), AG(VV, VV.result, !0)) : (0, wG.b)("intro", VV.raceId, GV) ? TG(VV) : ((0, wG.c)("intro", VV.raceId, GV), tG((GV => (0, DV.jsx)(pG, {
+         race: VV,
+         close: GV
+       }))))
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/279.js` (Changed code · before: `L513-L535` → after: `L1007-L1387`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716efR1007) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef) · [After (L1007-L1387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/279.js#L1007-L1387) · [Before (L513-L535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/279.js#L513-L535)

```diff
-         ecc: Gk = "L",
-         boostEcc: Jk = !1,
-         minVersion: dk = 1,
-         maxVersion: Zk = 40,
-         maskPattern: nk = -1,
-         border: ek = 1
-       } = mk || {}, gk = "string" === typeof kk ? "" === (lk = kk) ? [] : Ik(lk) ? [Lk(lk)] : Tk(lk) ? [ik(lk)] : [Pk(Sk(lk))] : Array.isArray(kk) ? [Pk(kk)] : void 0;
-       var lk;
-       if (!gk) throw new Error("uqr only supports encoding string and binary data, but got: " + typeof kk);
-       const pk = function(kk, mk) {
-           let Gk, Qk, Hk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
-             Jk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 40,
-             dk = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : -1,
-             Zk = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
-           if (!(jk <= Hk && Hk <= Jk && Jk <= Mk) || dk < -1 || dk > 7) throw new RangeError("Invalid value");
-           for (Gk = Hk;; Gk++) {
- ... (7 more removed lines; see GitHub link above)
+         t: kV,
+         selectedLanguage: lV
+       } = (0, fV.D)(), KV = GV.own.team, yV = CV(kV, KV), [IV, dV] = MG(GV, KV);
+       if (OG(!0), null !== IV) return IV;
+       const XV = VV => (0, fV.i)(lV.code, "teamRace:dates", VV, {
+         day: "numeric",
+         month: "short"
+       });
+       return (0, DV.jsxs)("div", {
+         className: "PremiumCurrencyPurchase TeamRace",
+         children: [(0, DV.jsx)("div", {
+           className: "TeamRaceKicker SmallTextBold",
+           children: kV("teamRace:dates", {
+             from: XV(GV.startsAtMs),
+             to: XV(GV.endsAtMs)
+           })
+ ... (365 more added lines; see GitHub link above)
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/279.js` (Changed code · before: `L537-L541` → after: `L1389-L1436`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716efR1389) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef) · [After (L1389-L1436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/279.js#L1389-L1436) · [Before (L537-L541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/279.js#L537-L541)

```diff
-           for (const jk of [hk, ck, xk]) Zk && Qk <= 8 * Dk(Gk, jk) && (mk = jk);
-           const nk = [];
-           for (const hk of kk) {
-             Uk(hk.mode[0], 4, nk), Uk(hk.numChars, Rk(hk.mode, Gk), nk);
-             for (const kk of hk.getData()) nk.push(kk)
+         };
+         return GV
+       }
+       liveHowl() {
+         return this._unloaded ? null : this._howl
+       }
+       loaded() {
+         return "loaded" === this._howl.state()
+       }
+       unloadOnceIdle() {
+         (0, lV.g)(this._howl, (() => {
+           this._unloaded = !0
+         }))
+       }
+       setGlobalVolume(VV) {
+         this._volumeMultiplier.setMultiplierType("globalVolume", VV), this._howl.volume(VV)
+ ... (32 more added lines; see GitHub link above)
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/279.js` (Changed code · before: `L543-L582` → after: `L1438-L1460`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716efR1438) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef) · [After (L1438-L1460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/279.js#L1438-L1460) · [Before (L543-L582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/279.js#L543-L582)

```diff
-           const ek = 8 * Dk(Gk, mk);
-           Uk(0, Math.min(4, ek - nk.length), nk), Uk(0, (8 - nk.length % 8) % 8, nk);
-           for (let hk = 236; nk.length < ek; hk ^= 253) Uk(hk, 8, nk);
-           const gk = Array.from({
-             length: Math.ceil(nk.length / 8)
-           }, (() => 0));
-           return nk.forEach(((kk, mk) => gk[mk >>> 3] |= kk << 7 - (7 & mk))), new Xk(Gk, mk, gk, dk)
-         }(gk, Hk[Gk], dk, Zk, nk, Jk),
-         qk = function(kk) {
-           let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
-           if (!mk) return kk;
-           const {
-             size: Gk
-           } = kk, hk = Gk + 2 * mk;
-           kk.size = hk, kk.data.forEach((kk => {
-             for (let Gk = 0; Gk < mk; Gk++) kk.unshift(!1), kk.push(!1)
- ... (24 more removed lines; see GitHub link above)
+         })
+       }
+       loadSound(VV, GV) {
+         const FV = VV[GV];
+         if (FV) return FV;
+         const iV = this.makeSound(VV, GV);
+         for (const fV of null !== (lV = (0, kV.r)(GV)) && void 0 !== lV ? lV : []) {
+           var lV;
+           VV[fV] || this.makeSound(VV, fV)
+         }
+         return iV
+       }
+       makeSound(VV, GV) {
+         (0, LV.e)(GV);
+         const FV = new eV(GV, IV.e.get("soundVolume"));
+         return VV[GV] = FV, FV
+ ... (7 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/280.js` (n07lhx.7a0e17e6 → teh2lt.de3f7299)

- **File**: `bundles/preprod.bloxd.io/chunks/js/280.js` (10 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9)

#### 1. `bundles/preprod.bloxd.io/chunks/js/280.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/280.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/280.js#L4)

```diff
-   38882: function(kk) {
+   39009: function(VV) {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/280.js` (Changed code · before: `L201-L202` → after: `L201-L202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9R201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9) · [After (L201-L202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/280.js#L201-L202) · [Before (L201-L202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/280.js#L201-L202)

```diff
-             nk = Hk(dk ? Mk : jk);
-           return nk || "attemptBoth" !== ck.inversionAttempts && "invertFirst" !== ck.inversionAttempts || (nk = Hk(dk ? jk : Mk)), nk
+             LV = KV(IV ? MV : XV);
+           return LV || "attemptBoth" !== lV.inversionAttempts && "invertFirst" !== lV.inversionAttempts || (LV = KV(IV ? XV : MV)), LV
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/280.js` (Changed code · before: `L212` → after: `L212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9R212) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9) · [After (L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/280.js#L212) · [Before (L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/280.js#L212)

```diff
-           return kk < mk ? mk : kk > Gk ? Gk : kk
+           return VV < GV ? GV : VV > FV ? FV : VV
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/280.js` (Changed code · before: `L513` → after: `L513`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9R513) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9) · [After (L513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/280.js#L513) · [Before (L513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/280.js#L513)

```diff
-               for (var Xk = Mk ? ck - 1 - ek : ek, Uk = 0; Uk < 2; Uk++) {
+               for (var RV = MV ? lV - 1 - jV : jV, eV = 0; eV < 2; eV++) {
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/280.js` (Changed code · before: `L545` → after: `L545`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9R545) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9) · [After (L545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/280.js#L545) · [Before (L545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/280.js#L545)

```diff
-             return jk <= 3 ? Zk : void 0
+             return XV <= 3 ? dV : void 0
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/280.js` (Changed code · before: `L563` → after: `L563`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9R563) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9) · [After (L563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/280.js#L563) · [Before (L563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/280.js#L563)

```diff
-             return xk <= 3 ? Zk : null
+             return fV <= 3 ? dV : null
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/280.js` (Changed code · before: `L751` → after: `L751`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9R751) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9) · [After (L751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/280.js#L751) · [Before (L751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/280.js#L751)

```diff
-                 Qk = kk < Gk ? kk : Gk,
+                 kV = VV < FV ? VV : FV,
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/280.js` (Changed code · before: `L9525-L9526` → after: `L9525-L9526`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9R9525) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9) · [After (L9525-L9526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/280.js#L9525-L9526) · [Before (L9525-L9526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/280.js#L9525-L9526)

```diff
-             var pk = Zk ? lk : gk,
-               qk = Zk ? gk : lk;
+             var wV = dV ? YV : gV,
+               oV = dV ? gV : YV;
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/280.js` (Changed code · before: `L9684` → after: `L9684`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9R9684) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9) · [After (L9684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/280.js#L9684) · [Before (L9684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/280.js#L9684)

```diff
-                       }))).length > 0 ? gk[0].bottom = Uk : Gk.push({
+                       }))).length > 0 ? gV[0].bottom = eV : FV.push({
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/280.js` (Changed code · before: `L9698` → after: `L9698`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9R9698) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9) · [After (L9698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/280.js#L9698) · [Before (L9698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/280.js#L9698)

```diff
-                       }))).length > 0 ? gk[0].bottom = Uk : xk.push({
+                       }))).length > 0 ? gV[0].bottom = eV : fV.push({
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/281.js` (n07lhx.7a0e17e6 → teh2lt.de3f7299)

- **File**: `bundles/preprod.bloxd.io/chunks/js/281.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0)

#### 1. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/281.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/281.js#L4)

```diff
-   38964: (kk, mk, Gk) => {
+   39091: (VV, GV, FV) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L9` → after: `L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/281.js#L9) · [Before (L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/281.js#L9)

```diff
-     var Qk = Gk(1553);
+     var kV = FV(1695);
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L11` → after: `L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/281.js#L11) · [Before (L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/281.js#L11)

```diff
-       tools: Gk(38971).d,
+       tools: FV(39098).e,
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L30` → after: `L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/281.js#L30) · [Before (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/281.js#L30)

```diff
-         this.host = null !== kk && void 0 !== kk ? kk : hk
+         this.host = null !== VV && void 0 !== VV ? VV : iV
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L48` → after: `L48`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R48) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/281.js#L48) · [Before (L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/281.js#L48)

```diff
-     (0, Qk.T)((() => {
+     (0, kV.gb)((() => {
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/282.js` (n07lhx.7a0e17e6 → teh2lt.de3f7299)

- **File**: `bundles/preprod.bloxd.io/chunks/js/282.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70)

#### 1. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/282.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/282.js#L4)

```diff
-   38971: (kk, mk, Gk) => {
+   39098: (VV, GV, FV) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/282.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/282.js#L6)

```diff
-       d: () => Qk
+       e: () => kV
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L10` → after: `L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/282.js#L10) · [Before (L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/282.js#L10)

```diff
-   38964: (kk, mk, Gk) => {
+   39091: (VV, GV, FV) => {
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L15` → after: `L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/282.js#L15) · [Before (L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/282.js#L15)

```diff
-     var Qk = Gk(1553);
+     var kV = FV(1695);
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L17` → after: `L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/282.js#L17) · [Before (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/282.js#L17)

```diff
-       tools: Gk(38971).d,
+       tools: FV(39098).e,
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L36` → after: `L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/282.js#L36) · [Before (L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/282.js#L36)

```diff
-         this.host = null !== kk && void 0 !== kk ? kk : hk
+         this.host = null !== VV && void 0 !== VV ? VV : iV
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L54` → after: `L54`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R54) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/282.js#L54) · [Before (L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/282.js#L54)

```diff
-     (0, Qk.T)((() => {
+     (0, kV.gb)((() => {
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/283.js` (n07lhx.7a0e17e6 → teh2lt.de3f7299)

- **File**: `bundles/preprod.bloxd.io/chunks/js/283.js` (43 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a)

#### 1. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/283.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/283.js#L4)

```diff
-   38975: (kk, mk, Gk) => {
+   39106: (VV, GV, FV) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/283.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/283.js#L6)

```diff
-       c: () => ak
+       d: () => CV
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L8-L28` → after: `L8-L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L8-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/283.js#L8-L28) · [Before (L8-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/283.js#L8-L28)

```diff
-     var Qk = Gk(68),
-       hk = Gk(38992),
-       ck = Gk(19),
-       xk = Gk(1424),
-       Hk = Gk(4650),
-       Jk = Gk(7216),
-       dk = Gk(1919),
-       Zk = Gk(2940),
-       jk = Gk(1922),
-       Mk = Gk(4204),
-       nk = Gk(1913),
-       ek = Gk(1533),
-       Xk = Gk(2214),
-       Uk = Gk(2948),
-       gk = Gk(2983),
-       lk = Gk(1355),
- ... (5 more removed lines; see GitHub link above)
+     var kV = FV(76),
+       iV = FV(39127),
+       lV = FV(21),
+       fV = FV(1565),
+       KV = FV(4713),
+       yV = FV(7270),
+       IV = FV(1981),
+       dV = FV(2984),
+       XV = FV(1988),
+       MV = FV(4260),
+       LV = FV(1979),
+       jV = FV(1683),
+       RV = FV(2351),
+       eV = FV(2991),
+       gV = FV(3024),
+       YV = FV(1472),
+ ... (5 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L44` → after: `L44`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR44) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/283.js#L44) · [Before (L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/283.js#L44)

```diff
-         return console.error("Redeeming a gift card couldn't get a traffic code:", xk), xk instanceof Pk.b ? {
+         return console.error("Redeeming a gift card couldn't get a traffic code:", fV), fV instanceof qV.c ? {
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L54` → after: `L54`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR54) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/283.js#L54) · [Before (L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/283.js#L54)

```diff
-         hk = await kk(Rk.g, {
+         iV = await VV(tV.c, {
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L59` → after: `L59`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR59) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/283.js#L59) · [Before (L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/283.js#L59)

```diff
-         return xk instanceof pk.b && 435 === xk.httpCode && xk.errorMessageForUser === Rk.h ? {
+         return fV instanceof wV.e && 435 === fV.httpCode && fV.errorMessageForUser === tV.f ? {
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L108-L110` → after: `L108-L110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L108-L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/283.js#L108-L110) · [Before (L108-L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/283.js#L108-L110)

```diff
-     var Ik = Gk(38973),
-       Tk = Gk(38989),
-       vk = Gk(1322);
+     var cV = FV(39100),
+       pV = FV(39119),
+       aV = FV(1444);
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L115` → after: `L115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/283.js#L115) · [Before (L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/283.js#L115)

```diff
-       return null === (0, hk.i)(kk) && kk.replace(/[\s-]/g, "").length >= hk.b
+       return null === (0, iV.h)(VV) && VV.replace(/[\s-]/g, "").length >= iV.c
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L125` → after: `L125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/283.js#L125) · [Before (L125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/283.js#L125)

```diff
-       } = (0, xk.F)(), Pk = function() {
+       } = (0, fV.D)(), qV = function() {
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L136` → after: `L136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/283.js#L136) · [Before (L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/283.js#L136)

```diff
-         }), [kk]), null !== kk && void 0 !== kk ? kk : mk ? "on" : null
+         }), [VV]), null !== VV && void 0 !== VV ? VV : GV ? "on" : null
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L140` → after: `L140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/283.js#L140) · [Before (L140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/283.js#L140)

```diff
-       } = (0, lk.b)(), {
+       } = (0, YV.e)(), {
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L142` → after: `L142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/283.js#L142) · [Before (L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/283.js#L142)

```diff
-       } = (0, ck.o)(["gameState"]), Ek = (0, gk.b)(), [Yk, Ok] = (0, Qk.useState)((() => function(kk) {
+       } = (0, lV.l)(["gameState"]), JV = (0, gV.d)(), [EV, uV] = (0, kV.useState)((() => function(VV) {
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L144-L145` → after: `L144-L145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L144-L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/283.js#L144-L145) · [Before (L144-L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/283.js#L144-L145)

```diff
-         const mk = (0, hk.i)(kk);
-         return null === mk ? kk : (0, hk.e)(mk)
+         const GV = (0, iV.h)(VV);
+         return null === GV ? VV : (0, iV.f)(GV)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L148` → after: `L148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/283.js#L148) · [Before (L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/283.js#L148)

```diff
-       }), [tk, Bk] = (0, Qk.useState)(!1), [Nk, Wk] = (0, Qk.useState)(null), [Vk, zk] = (0, Qk.useState)(null), [Ak, yk] = (0, Qk.useState)(0), Fk = (0, Qk.useRef)(null), fk = (0, Qk.useRef)(new Set), rk = (0, hk.i)(Yk), sk = Lk.isLoggedIn();
+       }), [WV, vV] = (0, kV.useState)(!1), [SV, PV] = (0, kV.useState)(null), [HV, nV] = (0, kV.useState)(null), [xV, sV] = (0, kV.useState)(0), NV = (0, kV.useRef)(null), zV = (0, kV.useRef)(new Set), bV = (0, iV.h)(EV), hV = AV.isLoggedIn();
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L168` → after: `L168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/283.js#L168) · [Before (L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/283.js#L168)

```diff
-         }), null === Pk ? (0, vk.jsx)(jk.b, {}) : (0, vk.jsx)("div", {
+         }), null === qV ? (0, aV.jsx)(XV.c, {}) : (0, aV.jsx)("div", {
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L178` → after: `L178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/283.js#L178) · [Before (L178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/283.js#L178)

```diff
-           return ik(((kk, mk) => (0, Ck.postJsonWithMetricsCookiesAndJsonResponse)(`${qk.clientSideServerUrls.indexUrl}${kk}`, mk, {
+           return TV(((VV, GV) => (0, OV.postJsonWithMetricsCookiesAndJsonResponse)(`${oV.clientSideServerUrls.indexUrl}${VV}`, GV, {
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L181` → after: `L181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR181) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/283.js#L181) · [Before (L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/283.js#L181)

```diff
-               if (!(kk instanceof pk.b && 401 === kk.httpCode)) throw kk
+               if (!(VV instanceof wV.e && 401 === VV.httpCode)) throw VV
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L202` → after: `L202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/283.js#L202) · [Before (L202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/283.js#L202)

```diff
-           children: (0, Tk.e)(Rk, Nk)
+           children: (0, pV.b)(tV, SV)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L204` → after: `L204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/283.js#L204) · [Before (L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/283.js#L204)

```diff
-         Qm = (0, vk.jsx)(Uk.b, {
+         FG = (0, aV.jsx)(eV.c, {
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L229` → after: `L229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR229) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/283.js#L229) · [Before (L229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/283.js#L229)

```diff
-             children: ["+", (0, vk.jsx)(Mk.f, {
+             children: ["+", (0, aV.jsx)(MV.j, {
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L235` → after: `L235`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/283.js#L235) · [Before (L235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/283.js#L235)

```diff
-           children: [Rk("giftCardRedeem:balance"), " ", (0, vk.jsx)(Mk.f, {
+           children: [tV("giftCardRedeem:balance"), " ", (0, aV.jsx)(MV.j, {
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L238` → after: `L238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR238) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/283.js#L238) · [Before (L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/283.js#L238)

```diff
-         }), (0, vk.jsx)(nk.k, {
+         }), (0, aV.jsx)(LV.h, {
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L242` → after: `L242`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/283.js#L242) · [Before (L242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/283.js#L242)

```diff
-         }), (0, vk.jsx)(Uk.b, {
+         }), (0, aV.jsx)(eV.c, {
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L255` → after: `L255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR255) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/283.js#L255) · [Before (L255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/283.js#L255)

```diff
-         }), ak ? (0, vk.jsx)(jk.b, {}) : (0, vk.jsxs)(vk.Fragment, {
+         }), CV ? (0, aV.jsx)(XV.c, {}) : (0, aV.jsxs)(aV.Fragment, {
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L259` → after: `L259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/283.js#L259) · [Before (L259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/283.js#L259)

```diff
-           }), (0, vk.jsx)(Zk.d, {
+           }), (0, aV.jsx)(dV.e, {
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L277-L278` → after: `L277-L278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L277-L278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/283.js#L277-L278) · [Before (L277-L278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/283.js#L277-L278)

```diff
-             children: (0, hk.e)(rk)
-           }), Gm, (0, vk.jsx)(nk.k, {
+             children: (0, iV.f)(bV)
+           }), GG, (0, aV.jsx)(LV.h, {
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L288` → after: `L288`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR288) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/283.js#L288) · [Before (L288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/283.js#L288)

```diff
-             children: [Qm, !(0, ck.e)(wk) && (0, vk.jsx)(Uk.b, {
+             children: [FG, !(0, lV.f)(UV) && (0, aV.jsx)(eV.c, {
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L291` → after: `L291`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR291) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/283.js#L291) · [Before (L291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/283.js#L291)

```diff
-                 (0, Jk.d)(Lk.whamm)
+                 (0, yV.i)(AV.whamm)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L311` → after: `L311`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/283.js#L311) · [Before (L311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/283.js#L311)

```diff
-         }), (0, vk.jsx)(Xk.d, {
+         }), (0, aV.jsx)(RV.c, {
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L322` → after: `L322`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/283.js#L322) · [Before (L322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/283.js#L322)

```diff
-             Ok(kk), null === Nk || null !== Vk && (0, hk.i)(kk) === Vk || Wk(null)
+             uV(VV), null === SV || null !== HV && (0, iV.h)(VV) === HV || PV(null)
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L328` → after: `L328`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR328) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/283.js#L328) · [Before (L328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/283.js#L328)

```diff
-         }), (0, vk.jsx)(nk.k, {
+         }), (0, aV.jsx)(LV.h, {
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L337` → after: `L337`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR337) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/283.js#L337) · [Before (L337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/283.js#L337)

```diff
-   38973: (kk, mk, Gk) => {
+   39100: (VV, GV, FV) => {
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L342-L343` → after: `L342-L343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR342) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L342-L343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/283.js#L342-L343) · [Before (L342-L343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/283.js#L342-L343)

```diff
-     var Qk = Gk(110),
-       hk = Gk(4176);
+     var kV = FV(116),
+       iV = FV(4236);
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L355` → after: `L355`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR355) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/283.js#L355) · [Before (L355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/283.js#L355)

```diff
-   38989: (kk, mk, Gk) => {
+   39119: (VV, GV, FV) => {
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L357-L358` → after: `L357-L358`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR357) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L357-L358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/283.js#L357-L358) · [Before (L357-L358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/283.js#L357-L358)

```diff
-       e: () => xk,
-       h: () => hk,
+       b: () => fV,
+       f: () => iV,
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L361` → after: `L361`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR361) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/283.js#L361) · [Before (L361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/283.js#L361)

```diff
-     var Qk = Gk(38980);
+     var kV = FV(39111);
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L386` → after: `L386`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR386) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/283.js#L386) · [Before (L386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/283.js#L386)

```diff
-           return kk(Qk.h);
+           return VV(kV.f);
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L389` → after: `L389`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR389) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/283.js#L389) · [Before (L389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/283.js#L389)

```diff
-           return kk(`giftCardRedeem:${mk.reason}`, {
+           return VV(`giftCardRedeem:${GV.reason}`, {
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L397` → after: `L397`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR397) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/283.js#L397) · [Before (L397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/283.js#L397)

```diff
-           return kk(`giftCardRedeem:${mk.reason}`)
+           return VV(`giftCardRedeem:${GV.reason}`)
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L405` → after: `L405`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR405) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/283.js#L405) · [Before (L405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/283.js#L405)

```diff
-   38980: (kk, mk, Gk) => {
+   39111: (VV, GV, FV) => {
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L408-L411` → after: `L409-L411`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR409) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L409-L411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/283.js#L409-L411) · [Before (L408-L411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/283.js#L408-L411)

```diff
-       g: () => Qk,
-       h: () => ck,
-       l: () => Hk,
-       n: () => xk
+       f: () => lV,
+       i: () => KV,
+       l: () => fV
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L424` → after: `L424`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR424) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/283.js#L424) · [Before (L424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/283.js#L424)

```diff
-   38992: (kk, mk, Gk) => {
+   39127: (VV, GV, FV) => {
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L426-L428` → after: `L426-L428`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR426) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L426-L428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/283.js#L426-L428) · [Before (L426-L428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/283.js#L426-L428)

```diff
-       b: () => hk,
-       e: () => Hk,
-       i: () => xk
+       c: () => iV,
+       f: () => KV,
+       h: () => fV
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/284.js` (n07lhx.7a0e17e6 → teh2lt.de3f7299)

- **File**: `bundles/preprod.bloxd.io/chunks/js/284.js` (91 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5)

#### 1. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/284.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/284.js#L4)

```diff
-   42750: (kk, mk, Gk) => {
+   42711: (VV, GV, FV) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L8-L17` → after: `L8-L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L8-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/284.js#L8-L17) · [Before (L8-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/284.js#L8-L17)

```diff
-     Gk(42759);
-     var Qk = Gk(2063),
-       hk = Gk(1424),
-       ck = Gk(7291),
-       xk = Gk(6134),
-       Hk = Gk(1976),
-       Jk = Gk(39234),
-       dk = Gk(1500),
-       Zk = (Gk(5021), Gk(68)),
-       jk = Gk(1291),
+     FV(42713);
+     var kV = FV(2152),
+       iV = FV(1565),
+       lV = FV(7336),
+       fV = FV(6141),
+       KV = FV(2043),
+       yV = FV(39359),
+       IV = FV(1649),
+       dV = (FV(5045), FV(76)),
+       XV = FV(1414),
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L19-L26` → after: `L19-L26`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L19-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/284.js#L19-L26) · [Before (L19-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/284.js#L19-L26)

```diff
-       nk = Gk(5036),
-       ek = Gk(5044),
-       Xk = Gk(1913),
-       Uk = Gk(6769),
-       gk = Gk(1533),
-       lk = Gk(87),
-       pk = Gk(1762),
-       qk = Gk(1322);
+       LV = FV(5056),
+       jV = FV(5068),
+       RV = FV(1979),
+       eV = FV(6816),
+       gV = FV(1683),
+       YV = FV(89),
+       wV = FV(1870),
+       oV = FV(1444);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L33` → after: `L33`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R33) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/284.js#L33) · [Before (L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/284.js#L33)

```diff
-       return (0, lk.createPortal)((0, qk.jsx)(pk.e, {
+       return (0, YV.createPortal)((0, oV.jsx)(wV.b, {
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L47` → after: `L47`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/284.js#L47) · [Before (L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/284.js#L47)

```diff
-       } = (0, hk.F)(), [xk, Hk] = (0, Zk.useState)(!1);
+       } = (0, iV.D)(), [fV, KV] = (0, dV.useState)(!1);
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L56` → after: `L56`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/284.js#L56) · [Before (L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/284.js#L56)

```diff
-             children: [(0, qk.jsx)(Uk.d, {
+             children: [(0, oV.jsx)(eV.e, {
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L62` → after: `L62`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R62) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/284.js#L62) · [Before (L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/284.js#L62)

```diff
-           }), (0, qk.jsx)(Xk.k, {
+           }), (0, oV.jsx)(RV.h, {
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L71-L75` → after: `L71-L75`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R71) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L71-L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/284.js#L71-L75) · [Before (L71-L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/284.js#L71-L75)

```diff
-     var Pk = Gk(38992),
-       Lk = Gk(39004),
-       ik = Gk(5296),
-       Ik = Gk(2214),
-       Tk = Gk(39338);
+     var qV = FV(39127),
+       AV = FV(39138),
+       TV = FV(5288),
+       cV = FV(2351),
+       pV = FV(39486);
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L89` → after: `L89`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R89) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/284.js#L89) · [Before (L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/284.js#L89)

```diff
-       } = (0, hk.F)();
+       } = (0, iV.D)();
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L113` → after: `L113`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/284.js#L113) · [Before (L113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/284.js#L113)

```diff
-           children: (0, Pk.e)(mk.code)
+           children: (0, qV.f)(GV.code)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L128-L130` → after: `L128-L130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L128-L130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/284.js#L128-L130) · [Before (L128-L130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/284.js#L128-L130)

```diff
-       } = (0, hk.F)(), [ck, xk] = (0, Zk.useState)(Gk[0].code), [Hk, Jk] = (0, Zk.useState)(""), [dk, jk] = (0, Zk.useState)(""), [Mk, nk] = (0, Zk.useState)(""), ek = null !== (mk = Gk.find((kk => kk.code === ck))) && void 0 !== mk ? mk : Gk[0];
-       (0, Tk.e)(uk, !0);
-       const Uk = kk => `${Qk("giftCard:codeGems",{gems:kk.gems.toLocaleString()})} \xb7 ${(0,Pk.e)(kk.code)}`,
+       } = (0, iV.D)(), [lV, fV] = (0, dV.useState)(FV[0].code), [KV, yV] = (0, dV.useState)(""), [IV, XV] = (0, dV.useState)(""), [MV, LV] = (0, dV.useState)(""), jV = null !== (GV = FV.find((VV => VV.code === lV))) && void 0 !== GV ? GV : FV[0];
+       (0, pV.b)(mV, !0);
+       const eV = VV => `${kV("giftCard:codeGems",{gems:VV.gems.toLocaleString()})} \xb7 ${(0,qV.f)(VV.code)}`,
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L153-L154` → after: `L153-L154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L153-L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/284.js#L153-L154) · [Before (L153-L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/284.js#L153-L154)

```diff
-             ariaLabel: `${Qk("giftCard:printPick")}: ${Uk(ek)}`
-           }), (0, qk.jsx)(Ik.d, {
+             ariaLabel: `${kV("giftCard:printPick")}: ${eV(jV)}`
+           }), (0, oV.jsx)(cV.c, {
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L159` → after: `L159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/284.js#L159) · [Before (L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/284.js#L159)

```diff
-           }), (0, qk.jsx)(Ik.d, {
+           }), (0, oV.jsx)(cV.c, {
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L164` → after: `L164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/284.js#L164) · [Before (L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/284.js#L164)

```diff
-           }), (0, qk.jsx)(Ik.d, {
+           }), (0, oV.jsx)(cV.c, {
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L178` → after: `L178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/284.js#L178) · [Before (L178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/284.js#L178)

```diff
-         }), document.body), (0, qk.jsx)(Xk.k, {
+         }), document.body), (0, oV.jsx)(RV.h, {
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L186-L189` → after: `L186-L189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L186-L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/284.js#L186-L189) · [Before (L186-L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/284.js#L186-L189)

```diff
-     var wk = Gk(38989),
-       Ek = Gk(38980),
-       Yk = Gk(1439),
-       Ok = Gk(1362);
+     var UV = FV(39119),
+       JV = FV(39111),
+       EV = FV(1572),
+       uV = FV(1475);
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L211` → after: `L211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/284.js#L211) · [Before (L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/284.js#L211)

```diff
-       } = (0, hk.F)(), Qk = mk.gems.toLocaleString();
+       } = (0, iV.D)(), kV = GV.gems.toLocaleString();
```
