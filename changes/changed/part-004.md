# Changed — Bundle Modifications Report (Part 004 / 084)

- **Updated at**: `2026-12-08T00:10 JST`
- **Part**: `4 / 84` (**244** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 003](part-003.md) · [Part 005 →](part-005.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/112.js` (tjvbl.ddc90569 → c6caxy.bad429cd · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/112.js` (428 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295)

#### 97. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L4741-L4783` → after: `L2902-L2949`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R2902) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L2902-L2949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/112.js#L2902-L2949) · [Before (L4741-L4783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/112.js#L4741-L4783)

```diff
-         lF = (0, NI.g)(lF, TF, dF, XF), yF && (lF = (0, NI.f)(lF, yF, FK))
-       }
-       const OF = FF => lF.find((cF => FK(cF) === FF)),
-         UF = `${GF}|${YF}`,
-         [hF, mF] = (0, sF.useState)(null),
-         nF = (null === hF || void 0 === hF ? void 0 : hF.context) === UF ? hF.key : null,
-         ZF = bF ? FK(bF) : null,
-         jF = null !== (IF = null !== (KF = OF(ZF)) && void 0 !== KF ? KF : OF(nF)) && void 0 !== IF ? IF : lF[0],
-         NF = jF ? FK(jF) : null,
-         wF = jF ? {
-           name: jF.name,
-           yu: jF.yu
-         } : null;
-       AF && xF({
-         station: LF,
-         recipe: wF
- ... (27 more removed lines; see GitHub link above)
+ 
+         function fY(bb, Lb) {
+           const Qb = new Map,
+             Yb = new Map;
+           bb.forEach((bb => {
+             Qb.set(bb, 0), Yb.set(bb, [])
+           })), Lb.forEach((bb => {
+             var Lb, Vb;
+             Qb.set(bb.toKey, (null !== (Lb = Qb.get(bb.toKey)) && void 0 !== Lb ? Lb : 0) + 1), null === (Vb = Yb.get(bb.fromKey)) || void 0 === Vb || Vb.push(bb.toKey)
+           }));
+           const Vb = bb.filter((bb => 0 === Qb.get(bb))),
+             Hb = [];
+           for (let rb = 0; rb < Vb.length; rb++) {
+             var Sb;
+             const bb = Vb[rb];
+             Hb.push(bb), null === (Sb = Yb.get(bb)) || void 0 === Sb || Sb.forEach((bb => {
+ ... (32 more added lines; see GitHub link above)
```

#### 98. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L4785-L4802` → after: `L2951-L2953`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R2951) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L2951-L2953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/112.js#L2951-L2953) · [Before (L4785-L4802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/112.js#L4785-L4802)

```diff
-             choose: () => {
-               iF(cF), (0, AI.t)(RF.current)
-             },
-             craft: () => {
-               var FF, IF;
-               return iF(cF), FK(cF) !== FK(jF) ? (cc.current = {
-                 key: FK(cF),
-                 nu: !0,
-                 afterRender: Ic.current
-               }, !0) : null !== (FF = null === (IF = Fc()) || void 0 === IF ? void 0 : IF.press("primary")) && void 0 !== FF && FF
-             },
-             stopCraft: () => {
-               var FF, cF;
-               cc.current ? cc.current.nu = !1 : null === (FF = Fc()) || void 0 === FF || null === (cF = FF.release) || void 0 === cF || cF.call(FF)
-             },
-             refuse: () => {
- ... (2 more removed lines; see GitHub link above)
+             game_category_id: bb.game_category_id,
+             event_type: bb.event_type,
+             event_value: bb.event_value
```

#### 99. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L4908-L4960` → after: `L2956-L2969`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R2956) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L2956-L2969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/112.js#L2956-L2969) · [Before (L4908-L4960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/112.js#L4908-L4960)

```diff
-       }
-       type(FF) {
-         this.pending = FF, clearTimeout(this.timer), this.nu || this.defers() ? this.nu || (this.timer = setTimeout(this.flush, this.delayMs)) : this.flush()
-       }
-       getTyped(FF) {
-         var cF;
-         return null !== (cF = this.pending) && void 0 !== cF ? cF : FF
-       }
-       isHeld() {
-         return this.nu
-       }
-       setHeld(FF) {
-         this.nu = FF, FF || this.flush()
-       }
-     }
- 
- ... (37 more removed lines; see GitHub link above)
+ 
+         function lY(bb) {
+           return "" === bb.event_value ? bb.event_type : `${bb.event_type}: ${bb.event_value}`
+         }
+ 
+         function NY(bb) {
+           var Lb;
+           return null !== (Lb = bb.alias) && void 0 !== Lb ? Lb : lY(bb)
+         }
+ 
+         function sY(bb, Lb) {
+           return null === fY(bb, Lb)
+         }
+         const xY = {
```

#### 100. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L4962` → after: `L2971-L2972`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R2971) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L2971-L2972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/112.js#L2971-L2972) · [Before (L4962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/112.js#L4962)

```diff
-               translationKey: cF
+               fontSize: 12,
+               fontWeight: 700
```

#### 101. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L4964-L5010` → after: `L2974-L2976`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R2974) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L2974-L2976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/112.js#L2974-L2976) · [Before (L4964-L5010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/112.js#L4964-L5010)

```diff
-             desc: ""
-           })
-         },
-         onPointerLeave: () => {
-           sF(!1)
-         },
-         children: AF
-       })
-     }
- 
-     function SK(FF) {
-       let {
-         categories: cF,
-         selectedCategory: IF,
-         onSelect: KF
-       } = FF;
- ... (31 more removed lines; see GitHub link above)
+             detail: {
+               fontSize: 11,
+               fontWeight: 400
```

#### 102. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L5012-L5175` → after: `L2978-L2981`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R2978) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L2978-L2981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/112.js#L2978-L2981) · [Before (L5012-L5175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/112.js#L5012-L5175)

```diff
-             children: [(0, rF.jsx)("div", {
-               className: "CreativeCategoryIcon",
-               children: (0, rF.jsx)(BK, {
-                 category: FF
-               })
-             }), (0, rF.jsx)("span", {
-               children: AF(zK(FF))
-             })]
-           }, null !== FF && void 0 !== FF ? FF : "all")))
-         })]
-       })
-     }
-     const VK = (0, sF.memo)((function(FF) {
-       let {
-         creativeScrollDiv: cF,
-         playerInvenNumSlots: IF,
- ... (148 more removed lines; see GitHub link above)
+             value: {
+               fontSize: 11,
+               fontWeight: 400
+             }
```

#### 103. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L5177-L5623` → after: `L2983-L3017`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R2983) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L2983-L3017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/112.js#L2983-L3017) · [Before (L5177-L5623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/112.js#L5177-L5623)

```diff
-           children: qF.map((FF => (0, rF.jsx)(JK, {
-             labelKey: zK(FF),
-             isSelected: eF === FF,
-             onSelect: () => {
-               aF(FF)
-             },
-             setHovered: xF,
-             children: (0, rF.jsx)(BK, {
-               category: FF
-             })
-           }, null !== FF && void 0 !== FF ? FF : "all")))
-         }), (0, rF.jsxs)("div", {
-           className: "CreativeItemSlotsMain",
-           children: [(0, rF.jsxs)("div", {
-             className: "CreativeItemSlotsSearchRow",
-             children: [jF, !TF && (0, rF.jsx)(SK, {
- ... (431 more removed lines; see GitHub link above)
+           zY = 3,
+           PY = 10,
+           gY = 8,
+           JY = 64,
+           eY = 200,
+           KY = 11,
+           pY = 700,
+           MY = 6,
+           oY = 18,
+           jY = 3,
+           IY = 2,
+           EY = 14,
+           OY = 3,
+           BY = 8,
+           hY = 2 * OY + 2,
+           tY = 8,
+ ... (19 more added lines; see GitHub link above)
```

#### 104. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L5625-L5676` → after: `L3019`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R3019) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L3019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/112.js#L3019) · [Before (L5625-L5676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/112.js#L5625-L5676)

```diff
-                 for (let iF = IF - 1; iF >= cF; iF--)
-                   if (null === FF(iF)) {
-                     AF.push({
-                       start: iF,
-                       end: iF + 1,
-                       amount: uF
-                     });
-                     break
-                   } return AF
-               })(FF, 10, zF, GF, fI.g.maxItemStackSize)) rF(cF.start, cF.end, sF, cF.amount)
-           };
-         if (!iF || "Enchanting Table" !== bF && "Salvaging Table" !== bF) {
-           const IF = (0, eF.Mb)(cF.name),
-             KF = IF ? (0, eF.Lb)(IF) : null;
-           if (!aK.e.includes(IF) || sF !== KF && (0, GI.o)(kF, FF.itemInfo, KF, sF))
-             if (YF)
- ... (36 more removed lines; see GitHub link above)
+                 "" !== Vb && Yb.push(Vb);
```

#### 105. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L5678-L5912` → after: `L3021-L3024`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R3021) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L3021-L3024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/112.js#L3021-L3024) · [Before (L5678-L5912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/112.js#L5678-L5912)

```diff
-                 IF && (FF -= AF.current.amount), sF.current = IF && 0 === FF ? null : {
-                   idx: sF.current.idx,
-                   name: uF.name,
-                   attributes: uF.attributes,
-                   amount: FF
-                 }
-               } else oF()
-             }
-           }
-         else uF(cF, 1)
-       }(FF, IF, KF, sF) : function(FF, cF, IF, KF) {
-         var sF;
-         const {
-           draggedInfoRef: AF,
-           specialItemRef: uF
-         } = FF;
- ... (219 more removed lines; see GitHub link above)
+                 for (; Qb(Sb.join("")) > Lb;) {
+                   let bb = 1;
+                   for (; bb < Sb.length && Qb(Sb.slice(0, bb + 1).join("")) <= Lb;) bb++;
+                   Yb.push(Sb.slice(0, bb).join("")), Sb = Sb.slice(bb)
```

#### 106. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L5915-L5941` → after: `L3028-L3032`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R3028) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L3028-L3032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/112.js#L3028-L3032) · [Before (L5915-L5941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/112.js#L5915-L5941)

```diff
-               qF(cF, FF)
-             }
-           else FF === QI.e && (0, GI.r)(cF) && IF()
-         }), [MF, qF, uF, IF, RF]),
-         nF = (0, sF.useCallback)((FF => FF => {
-           if (UF(FF.pointerId)) return;
-           const cF = (0, GI.v)(FF);
-           if (hF(FF), !OF()) {
-             if (cF && BF.current && FF.timeStamp - PF.current > 150) {
-               const cF = document.elementFromPoint(FF.clientX, FF.clientY);
-               if (null !== cF) {
-                 const IF = cF.getAttribute("data-inven-idx");
-                 null !== IF ? qF(FF, parseInt(IF)) : cF.classList.contains("InventoryBackgroundScreen") && qF(FF, -1)
-               }
-             }
-             MF(FF.pageX, FF.pageY)
- ... (11 more removed lines; see GitHub link above)
+               return Yb.push(Vb), Yb
+             }(bb, eY, (bb => Qb(bb, Yb, Vb))).map((bb => ({
+               text: bb,
+               kind: Lb
+             })))
```

#### 107. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L5943-L6190` → after: `L3034-L3037`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R3034) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L3034-L3037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/112.js#L3034-L3037) · [Before (L5943-L6190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/112.js#L5943-L6190)

```diff
-         if (cF) {
-           for (const FF of IF) document.addEventListener(FF, KF, !0);
-           if (!HF.current.isTouch) {
-             const FF = lF.current;
-             MF(FF.x, FF.y)
-           }
-           FF = FF => {
-             FF.preventDefault(), UF(FF.pointerId) || (hF(FF), MF(FF.pageX, FF.pageY), dF.current && FF.pointerId === XF.current && (FF => {
-               if (!BF.current) return dF.current = null, void RF();
-               const {
-                 initTouchX: cF,
-                 maxAmount: IF
-               } = dF.current, KF = (FF.pageX - cF) * dF.current.maxAmount / 160, sF = Math.ceil(IF / 2) + Math.ceil(KF);
-               BF.current.amount = Math.min(IF, Math.max(1, sF)), RF()
-             })(FF))
-           }, document.addEventListener("pointermove", FF, !0)
- ... (232 more removed lines; see GitHub link above)
+           return [...Yb(NY(bb), "name"), ...void 0 === bb.alias ? [] : Yb(lY(bb), "detail"), ..."" === bb.game_category_id ? [] : Yb(bb.game_category_id, "detail"), {
+             text: Lb,
+             kind: "value"
+           }]
```

#### 108. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L6192-L6210` → after: `L3039-L3042`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R3039) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L3039-L3042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/112.js#L3039-L3042) · [Before (L6192-L6210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/112.js#L6192-L6210)

```diff
-       };
-       (0, DF.c)("inventoryDropRequested", (FF => {
-         IF && nF !== QI.f && Ac(nF, FF)
-       }));
-       const uc = (FF, cF) => {
-         let IF = cF;
-         if (cF === QI.f) {
-           if (!UF.current) return;
-           IF = UF.current.idx
-         }
-         const KF = WF(FF, IF);
-         if (KF && HF.current && (HF.current.idx === IF ? HF.current.idx = FF : HF.current.idx === FF && (HF.current.idx = IF)), KF && cF === QI.f) {
-           const FF = (0, GI.m)(oF.gameBridge.latest("inventory"), IF);
-           UF.current = FF ? {
-             idx: IF,
-             name: FF.name,
- ... (3 more removed lines; see GitHub link above)
+ 
+         function WY(bb) {
+           if (0 === bb.length) return 0;
+           return bb.reduce(((bb, Lb) => bb + Lb), 0) + hY * (bb.length - 1)
```

#### 109. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L6212-L6300` → after: `L3044-L3141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R3044) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L3044-L3141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/112.js#L3044-L3141) · [Before (L6212-L6300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/112.js#L6212-L6300)

```diff
-         NF()
-       };
-       (0, DF.c)("numberKeyPressed", (FF => {
-         null !== nF && IF && uc(FF - 1, nF)
-       })), (0, sF.useEffect)((() => {
-         IF || (UF.current = null, wF(), Ic(null))
-       }), [IF, wF, Ic, UF]);
-       const ic = UF.current;
-       (0, sF.useEffect)((() => {
-         nF === QI.f && cc(QI.f)(!0)
-       }), [ic, nF, cc]);
-       const bc = () => {
-         EF(), gF(), NF()
-       };
-       (0, DF.c)("chestRefreshed", bc), (0, DF.c)("inventorySynced", bc);
-       const [oc, rc] = (0, sF.useState)(new Map), Gc = null !== (cF = oc.get(iF)) && void 0 !== cF ? cF : null, kc = (FF, cF) => {
- ... (73 more removed lines; see GitHub link above)
+ 
+         function DY(bb, Lb, Qb, Yb) {
+           const Vb = (bb + Qb) / 2;
+           return ` C ${Vb} ${Lb} ${Vb} ${Yb} ${Qb} ${Yb}`
+         }
+ 
+         function UY(bb) {
+           const {
+             tipX: Lb,
+             tipY: Qb
+           } = bb, Yb = Lb - BY, Vb = bb.strokeWidth / 2 + OY;
+           return `${Lb},${Qb} ${Yb},${Qb-Vb} ${Yb},${Qb+Vb}`
+         }
+ 
+         function ZY(bb) {
+           var Lb, Qb;
+ ... (82 more added lines; see GitHub link above)
```

#### 110. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L6302-L6307` → after: `L3143-L3264`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R3143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L3143-L3264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/112.js#L3143-L3264) · [Before (L6302-L6307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/112.js#L6302-L6307)

```diff
-                   moveFollowerTo: KF,
-                   getSetHovering: sF
-                 } = cF.current;
-                 KF(IF.clientX, IF.clientY), sF(null !== FF && void 0 !== FF ? FF : void 0)(null !== FF, void 0, {
-                   pageX: IF.clientX,
-                   pageY: IF.clientY
+                   fontSize: Yb
+                 } = xY[Qb], Vb = Sb + Yb / 2;
+                 return Sb += Yb + zY, {
+                   text: Lb,
+                   kind: Qb,
+                   offsetY: Vb
+                 }
+               })),
+               fb = WY(wb(Ab(Lb))),
+               mb = WY(wb(Fb(Lb))),
+               Tb = {
+                 key: Lb,
+                 node: bb,
+                 textLines: rb,
+                 centreX: 0,
+                 centreY: 0,
+ ... (106 more added lines; see GitHub link above)
```

#### 111. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L6309-L6314` → after: `L3266-L3285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R3266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L3266-L3285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/112.js#L3266-L3285) · [Before (L6309-L6314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/112.js#L6309-L6314)

```diff
-               },
-               moveTo: FF => {
-                 cF.current.moveFollowerTo(FF.clientX, FF.clientY)
-               },
-               close: () => {
-                 cF.current.close()
+               }));
+               const Gb = Fb.centreX - Fb.width / 2,
+                 kb = gb[Lb];
+               return Xb.push({
+                 x1: Fb.centreX - zb(Fb.centreX) - BY,
+                 x2: Gb - BY + .5,
+                 y: kb
+               }), {
+                 edge: Sb,
+                 fromKey: fb,
+                 toKey: mb,
+                 strokeWidth: rb[Lb],
+                 runs: Xb,
+                 tipX: Gb,
+                 tipY: kb,
+                 labelText: Tb[Lb],
+ ... (4 more added lines; see GitHub link above)
```

#### 112. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L6317-L6462` → after: `L3322-L3359`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R3322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L3322-L3359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/112.js#L3322-L3359) · [Before (L6317-L6462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/112.js#L6317-L6462)

```diff
-           return (0, AI.p)(KF)
-         }), [FF.show])
-       })({
-         show: IF,
-         close: aF,
-         draggedInfoRef: HF,
-         specialItemRef: UF,
-         getPointerDownForIdx: vF,
-         getPointerUpForIdx: Fc,
-         getSetHovering: cc,
-         moveFollowerTo: Kc,
-         removeDraggedInfoRef: wF,
-         dropFromIdx: Ac,
-         swapWithHotbar: uc
-       }), (0, sF.useEffect)((() => {
-         YF.k.YG("inventoryDraggedItemUpdated", {
- ... (130 more removed lines; see GitHub link above)
+           return (0, pb.jsxs)("g", {
+             transform: `translate(${Qb.x} ${Qb.y}) scale(${Qb.scale})`,
+             children: [Lb.edges.map(((bb, Lb) => {
+               const Qb = Fb(bb, Lb),
+                 Vb = function(bb) {
+                   let Lb = "";
+                   return bb.forEach(((Qb, Yb) => {
+                     const Vb = bb[Yb - 1];
+                     Lb += void 0 === Vb ? `M ${Qb.x1} ${Qb.y}` : DY(Vb.x2, Vb.y, Qb.x1, Qb.y), Lb += ` H ${Qb.x2}`
+                   })), Lb
+                 }(bb.runs);
+               return (0, pb.jsxs)("g", {
+                 "data-edge-index": Lb,
+                 className: Sb()("StudioEventGraphEdge", {
+                   StudioEventGraphEdgeHighlighted: Qb,
+                   StudioEventGraphEdgeDimmed: null !== Yb && !Qb,
+ ... (22 more added lines; see GitHub link above)
```

#### 113. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L6464-L6471` → after: `L3361-L3372`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R3361) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L3361-L3372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/112.js#L3361-L3372) · [Before (L6464-L6471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/112.js#L6464-L6471)

```diff
-               })]
-             }), (0, rF.jsx)("div", {
-               className: "InventoryAdOuter",
-               children: (0, rF.jsx)("div", {
-                 ref: kF,
-                 className: "InventoryAd",
-                 children: (0, rF.jsx)("div", {
-                   className: "InventoryAdInner"
+               }, `StudioEventGraphEdge-${bb.fromKey}-${bb.toKey}`)
+             })), Lb.edges.map(((bb, Lb) => (0, pb.jsxs)("g", {
+               "data-edge-index": Lb,
+               className: Sb()("StudioEventGraphEdgeLabel", {
+                 StudioEventGraphEdgeLabelHighlighted: Fb(bb, Lb),
+                 StudioEventGraphEdgeLabelDimmed: null !== Yb && !Fb(bb, Lb),
+                 StudioEventGraphEdgeLabelPending: !0 === bb.edge.isPending
+               }),
+               onPointerEnter: () => {
+                 mb({
+                   kind: "edge",
+                   edgeIndex: Lb
```

#### 114. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L6522-L6529` → after: `L3375-L3411`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R3375) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L3375-L3411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/112.js#L3375-L3411) · [Before (L6522-L6529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/112.js#L6522-L6529)

```diff
-               children: (0, rF.jsx)("div", {
-                 className: "CantCtrlCrouchButton",
-                 children: "Go Fullscreen"
-               })
-             }), (0, rF.jsx)(QF.J, {
-               className: "CantCtrlCrouchButtonWrapper",
-               onClick: () => {
-                 bF()
+               onPointerLeave: Ab,
+               children: [void 0 !== bb.edge.tooltip && (0, pb.jsx)("title", {
+                 children: bb.edge.tooltip
+               }), (0, pb.jsx)("rect", {
+                 x: bb.labelCentreX - bb.labelWidth / 2,
+                 y: bb.labelCentreY - bb.labelHeight / 2,
+                 width: bb.labelWidth,
+                 height: bb.labelHeight
+               }), (0, pb.jsx)("text", {
+                 x: bb.labelCentreX,
+                 y: bb.labelCentreY,
+                 fontSize: KY,
+                 fontWeight: pY,
+                 textAnchor: "middle",
+                 dominantBaseline: "central",
+                 children: bb.labelText
+ ... (21 more added lines; see GitHub link above)
```

#### 115. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L6531-L6604` → after: `L3413-L3431`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R3413) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L3413-L3431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/112.js#L3413-L3431) · [Before (L6531-L6604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/112.js#L6531-L6604)

```diff
-               children: (0, rF.jsx)("div", {
-                 className: "CantCtrlCrouchButton",
-                 children: "Nevermind"
-               })
-             })]
-           })]
-         })
-       })
-     }));
-     var us = IF(4210),
-       is = IF(4223),
-       bs = IF(1590),
-       os = IF(5391),
-       rs = IF(1598),
-       Gs = IF(4235),
-       ks = IF(5402),
- ... (58 more removed lines; see GitHub link above)
+               onPointerLeave: Ab,
+               children: [void 0 !== bb.node.tooltip && (0, pb.jsx)("title", {
+                 children: bb.node.tooltip
+               }), (0, pb.jsx)("rect", {
+                 x: bb.centreX - bb.width / 2,
+                 y: bb.centreY - bb.height / 2,
+                 width: bb.width,
+                 height: bb.height
+               }), bb.textLines.map(((Lb, Qb) => (0, pb.jsx)("text", {
+                 className: nY[Lb.kind],
+                 x: bb.centreX,
+                 y: bb.centreY + Lb.offsetY,
+                 fontSize: xY[Lb.kind].fontSize,
+                 fontWeight: xY[Lb.kind].fontWeight,
+                 textAnchor: "middle",
+                 dominantBaseline: "central",
+ ... (3 more added lines; see GitHub link above)
```

#### 116. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L6607-L6618` → after: `L3434-L3447`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R3434) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L3434-L3447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/112.js#L3434-L3447) · [Before (L6607-L6618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/112.js#L6607-L6618)

```diff
-       }, SF = {
-         kind: "player",
-         shownPlayerName: (0, Kc.g)(AF, BF),
-         onSubmit: (FF, cF) => {
-           KF(), (0, is.e)({
-             playerId: bF,
-             playerName: AF,
-             chatMsgId: YF,
-             policyId: FF,
-             details: cF,
-             onAccepted: Ys(AF, BF)
-           })
+ 
+         function RY(bb) {
+           let {
+             isFullscreen: Lb,
+             onClick: Qb
+           } = bb;
+           const {
+             t: Yb
+           } = (0, Gb.F)();
+           return (0, wY.i)() ? (0, pb.jsx)(FL, {
+             icon: Lb ? "compress" : "expand",
+             label: Yb(Lb ? "Exit Fullscreen" : "Fullscreen"),
+             onClick: Qb
+           }) : null
```

#### 117. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L6620-L6770` → after: `L3449-L3539`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R3449) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L3449-L3539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/112.js#L3449-L3539) · [Before (L6620-L6770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/112.js#L6620-L6770)

```diff
-       };
-       return (0, MF.e)("OpenReportMenu", (FF => {
-         let {
-           playerEId: cF,
-           playerName: KF,
-           FG: sF,
-           serverChatMsgId: AF
-         } = FF;
-         GF(cF), iF(KF), QF(sF), zF(AF), IF()
-       })), (0, rF.jsx)(uF.c, {
-         show: cF,
-         close: KF,
-         padShowsHud: !0,
-         togglePointerLock: !1,
-         escDoesExit: !0,
-         className: "ReportBackgroundScreen",
- ... (135 more removed lines; see GitHub link above)
+ 
+         function dY(bb, Lb, Qb) {
+           return bb + (Lb - bb) * Qb
+         }
+ 
+         function bV(bb, Lb, Qb) {
+           const Yb = Lb.nodes.map((Lb => {
+               var Yb;
+               const Vb = null !== (Yb = bb.nodesByKey.get(Lb.key)) && void 0 !== Yb ? Yb : Lb;
+               return {
+                 ...Lb,
+                 centreX: dY(Vb.centreX, Lb.centreX, Qb),
+                 centreY: dY(Vb.centreY, Lb.centreY, Qb),
+                 width: dY(Vb.width, Lb.width, Qb),
+                 height: dY(Vb.height, Lb.height, Qb)
+               }
+ ... (75 more added lines; see GitHub link above)
```

#### 118. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L6772-L6780` → after: `L3541-L3552`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R3541) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L3541-L3552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/112.js#L3541-L3552) · [Before (L6772-L6780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/112.js#L6772-L6780)

```diff
-         },
-         "game:bridge": {
-           "customLobbyBlock:bridgeSpawns": {
-             blocks: ["Spawn Block (Red)", "Spawn Block (Blue)"],
-             tooltip: "customLobbyBlock:bridgeSpawnsDescription"
-           },
-           "customLobbyBlock:bridgeGoals": {
-             blocks: ["Goal Block (Red)", "Goal Block (Blue)"],
-             tooltip: "customLobbyBlock:bridgeGoalsDescription"
+         }
+         const LV = 12,
+           QV = 4,
+           YV = 500;
+ 
+         function VV(bb, Lb, Qb, Yb, Vb) {
+           const Hb = Math.min(QV, Math.max(Vb, bb.scale * Lb)),
+             Sb = Hb / bb.scale;
+           return {
+             x: Qb - (Qb - bb.x) * Sb,
+             y: Yb - (Yb - bb.y) * Sb,
+             scale: Hb
```

#### 119. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L6782-L6786` → after: `L3554-L3559`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R3554) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L3554-L3559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/112.js#L3554-L3559) · [Before (L6782-L6786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/112.js#L6782-L6786)

```diff
-         },
-         "game:rocketSpleef": {
-           "customLobbyBlock:rocketSpleefSpawns": {
-             blocks: ["Spawn Block (White)", "Drop Location Block"],
-             tooltip: "customLobbyBlock:rocketSpleefSpawnsDescription"
+         }
+ 
+         function HV(bb, Lb) {
+           return {
+             x: (bb.x - Lb.x) / Lb.scale,
+             y: (bb.y - Lb.y) / Lb.scale
```

#### 120. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L6788-L6792` → after: `L3561-L3639`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R3561) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L3561-L3639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/112.js#L3561-L3639) · [Before (L6788-L6792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/112.js#L6788-L6792)

```diff
-         },
-         "game:rocketObby": {
-           "customLobbyBlock:rocketObbyBlocks": {
-             blocks: ["Spawn Block (White)", "Checkpoint Block", "Finish Block", "Obby Death Block", "Obby Absorb Block", "Obby Absorb Death Block"],
-             tooltip: "customLobbyBlock:rocketObbyBlocksDescription"
+         }
+ 
+         function SV(bb, Lb) {
+           const [Qb, Vb] = (0, Yb.useState)(null), [Hb, Sb] = (0, Yb.useState)(null), [rb, fb] = (0, Yb.useState)(1), mb = (0, Yb.useRef)(null), Ab = (0, Yb.useRef)({
+             layout: null,
+             view: null
+           });
+           (0, Yb.useLayoutEffect)((() => {
+             const Lb = Ab.current,
+               Qb = mb.current;
+             if (mb.current = null, null === Lb.layout || null === Lb.view || null === bb || ! function(bb, Lb) {
+                 return Lb.nodes.some((Lb => bb.nodesByKey.has(Lb.key)))
+               }(Lb.layout, bb)) return Vb(null), void Sb(null);
+             const Yb = null === Qb ? void 0 : Lb.layout.nodesByKey.get(Qb),
+               Hb = null === Qb ? void 0 : bb.nodesByKey.get(Qb);
+             let rb = Lb.view;
+ ... (63 more added lines; see GitHub link above)
```

#### 121. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L6795-L6805` → after: `L3642-L3646`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R3642) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L3642-L3646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/112.js#L3642-L3646) · [Before (L6795-L6805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/112.js#L6795-L6805)

```diff
-       },
-       fs = (0, sF.memo)((function(FF) {
-         let {
-           show: cF,
-           onOpen: IF,
-           onClose: KF
-         } = FF;
-         const [AF, iF] = (0, sF.useState)(null), bF = (0, sF.useRef)(0), GF = (0, sF.useRef)(null), {
-           t: kF
-         } = (0, EF.F)();
-         (0, MF.e)("EditCustomLobbyBlock", (FF => {
+         const rV = .002,
+           fV = 4;
+ 
+         function mV(bb) {
+           var Lb;
```

#### 122. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L6807` → after: `L3648-L3654`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R3648) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L3648-L3654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/112.js#L3648-L3654) · [Before (L6807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/112.js#L6807)

```diff
-             pos: cF
+             layout: Qb,
+             viewState: Vb,
+             svgElement: Hb,
+             isEditing: Sb,
+             onAddEdge: rb,
+             onRemoveEdge: fb,
+             onRemoveNode: mb
```

#### 123. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L6809-L6828` → after: `L3656-L3693`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R3656) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L3656-L3693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/112.js#L3656-L3693) · [Before (L6809-L6828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/112.js#L6809-L6828)

```diff
-           iF(cF), null !== cF && IF(), GF.current.scrollTo(0, bF.current)
-         }));
-         const QF = FF => {
-           oF.gameBridge.send("setCustomLobbyBlock", {
-             pos: AF,
-             blockName: FF
-           }), KF()
-         };
-         return (0, rF.jsx)(uF.c, {
-           className: "CustomLobbyBlockEditorOuter",
-           close: KF,
-           escDoesExit: !0,
-           show: cF,
-           togglePointerLock: !1,
-           globallyUniqueKey: "CustomLobbyBlockEditor",
-           children: (0, rF.jsx)("div", {
- ... (4 more removed lines; see GitHub link above)
+           const {
+             view: Ab,
+             minScale: Fb,
+             drawnLayout: wb,
+             drawnView: Xb,
+             moveView: Gb,
+             editAnchorKey: Tb
+           } = Vb, [kb, ib] = (0, Yb.useState)(null), [ab, lb] = (0, Yb.useState)(!1), [Nb, sb] = (0, Yb.useState)(null), xb = (0, Yb.useRef)(new Map), zb = (0, Yb.useRef)(null), Pb = (0, Yb.useRef)(null), gb = Sb && void 0 !== rb, Jb = Sb && void 0 !== fb, eb = Sb && void 0 !== m … [truncated]
+             sb(null), zb.current = null, Pb.current = null
+           };
+           (0, Yb.useLayoutEffect)((() => {
+             ib(null), sb(null), zb.current = null, Pb.current = null
+           }), [Qb]);
+           const pb = (0, Yb.useRef)(Ab);
+           pb.current = Ab;
+           const Mb = (0, Yb.useRef)(Fb);
+ ... (22 more added lines; see GitHub link above)
```

#### 124. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L6830-L6935` → after: `L3695-L3711`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R3695) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L3695-L3711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/112.js#L3695-L3711) · [Before (L6830-L6935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/112.js#L6830-L6935)

```diff
-             children: (0, rF.jsx)("div", {
-               className: "CustomLobbyBlockGameContainer",
-               children: Object.entries(ps).map((FF => {
-                 let [cF, IF] = FF;
-                 return (0, rF.jsxs)("div", {
-                   className: "CustomLobbyBlockGame",
-                   children: [(0, rF.jsx)("h2", {
-                     className: "CustomLobbyBlockGameTitle",
-                     children: kF(cF)
-                   }), (0, rF.jsx)("div", {
-                     className: "CustomLobbyBlockCategoryContainer",
-                     children: Object.entries(IF).map((FF => {
-                       let [cF, {
-                         tooltip: IF,
-                         blocks: KF
-                       }] = FF;
- ... (90 more removed lines; see GitHub link above)
+             jb = null === wb || null === Nb ? null : function(bb, Lb, Qb) {
+               var Yb;
+               return null !== (Yb = bb.nodes.find((bb => Math.abs(Lb - bb.centreX) <= bb.width / 2 && Math.abs(Qb - bb.centreY) <= bb.height / 2))) && void 0 !== Yb ? Yb : null
+             }(wb, Nb.toX, Nb.toY),
+             Ib = null !== jb && jb.key !== (null === Nb || void 0 === Nb ? void 0 : Nb.fromKey) ? jb : null,
+             Eb = null !== Qb && null !== Nb && null !== Ib && function(bb, Lb, Qb) {
+               return Lb !== Qb && (!bb.edges.some((bb => bb.fromKey === Lb && bb.toKey === Qb)) && !sY(bb.nodes.map((bb => bb.key)), [...bb.edges, {
+                 fromKey: Lb,
+                 toKey: Qb
+               }]))
+             }(Qb, Nb.fromKey, Ib.key);
+           let Ob = null;
+           const Bb = null === Nb || null === wb || void 0 === wb ? void 0 : wb.nodesByKey.get(Nb.fromKey);
+           if (null !== Nb && void 0 !== Bb) {
+             const bb = Bb.centreX + Bb.width / 2,
+               Lb = Bb.centreY;
+ ... (1 more added lines; see GitHub link above)
```

#### 125. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L6937-L6948` → after: `L3713-L3725`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R3713) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L3713-L3725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/112.js#L3713-L3725) · [Before (L6937-L6948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/112.js#L6937-L6948)

```diff
-         }), [aF]), (0, sF.useEffect)((() => {
-           aF && hF && UF.current.show(function(FF) {
-             var cF;
-             let {
-               mobType: IF,
-               mobSettings: KF
-             } = FF;
-             return {
-               mobType: IF,
-               variation: null !== (cF = KF.variation) && void 0 !== cF ? cF : "default",
-               metaInfo: KF.metaInfo,
-               tamed: !(0, fK.y)(KF.ownerDbId)
+           const hb = (bb, Lb) => {
+             var Yb, Vb;
+             xb.current.delete(bb.pointerId);
+             const Hb = (null === (Yb = Pb.current) || void 0 === Yb ? void 0 : Yb.pointerId) === bb.pointerId ? null === Qb || void 0 === Qb ? void 0 : Qb.nodesByKey.get(Pb.current.key) : void 0;
+             if ((null === (Vb = Pb.current) || void 0 === Vb ? void 0 : Vb.pointerId) === bb.pointerId && (Pb.current = null), Lb && void 0 !== Hb && null !== Qb && (Tb.current = function(bb, Lb) {
+                 var Qb;
+                 const Yb = bb.edges.find((bb => bb.toKey === Lb));
+                 if (void 0 !== Yb) return Yb.fromKey;
+                 const Vb = bb.edges.find((bb => bb.fromKey === Lb));
+                 return null !== (Qb = null === Vb || void 0 === Vb ? void 0 : Vb.toKey) && void 0 !== Qb ? Qb : null
+               }(Qb, Hb.key), null === mb || void 0 === mb || mb(aY(Hb.node))), null !== Nb && Nb.pointerId === bb.pointerId) {
+               const bb = null === Qb || void 0 === Qb ? void 0 : Qb.nodesByKey.get(Nb.fromKey);
+               return Lb && Eb && void 0 !== bb && null !== Ib && (Tb.current = bb.key, null === rb || void 0 === rb || rb(aY(bb.node), aY(Ib.node))), void sb(null)
```

#### 126. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L6950-L6962` → after: `L3727-L3818`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R3727) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L3727-L3818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/112.js#L3727-L3818) · [Before (L6950-L6962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/112.js#L6950-L6962)

```diff
-           }(hF))
-         }), [aF, hF]), (0, sF.useEffect)((() => {
-           const FF = () => {
-             var FF;
-             const cF = Ds.e.getMobHungerLevel(null === (FF = XF.current) || void 0 === FF ? void 0 : FF.mobSettings.petInfo.lastFedAt);
-             if (cF !== yF.current && (yF.current = cF, HF()), lF.current) {
-               var IF;
-               const FF = Date.now(),
-                 cF = Ds.e.getNextStateAt(null === (IF = XF.current) || void 0 === IF ? void 0 : IF.mobSettings.petInfo.lastFedAt);
-               let KF = Math.floor((cF - FF) / 1e3),
-                 sF = "";
-               if (KF > 3600) {
-                 sF += Math.floor(KF / 60 / 60).toString().padStart(2, "0"), sF += ":", KF %= 3600
+             const Sb = zb.current;
+             null !== Sb && Sb.pointerId === bb.pointerId && (zb.current = null, Lb && (Tb.current = kY(Sb.from), null === fb || void 0 === fb || fb(aY(Sb.from), aY(Sb.to)))), 0 === xb.current.size && lb(!1)
+           };
+           return {
+             hover: kb,
+             isPanning: ab,
+             edgeDraftFromKey: null !== (Lb = null === Nb || void 0 === Nb ? void 0 : Nb.fromKey) && void 0 !== Lb ? Lb : null,
+             draftTarget: Ib,
+             isDraftTargetValid: Eb,
+             draftPath: Ob,
+             canAddEdges: gb,
+             canRemoveEdges: Jb,
+             canRemoveNodes: eb,
+             cancelGesture: Kb,
+             onItemPointerEnter: bb => {
+               ab || ib(bb)
+ ... (76 more added lines; see GitHub link above)
```

#### 127. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L6973` → after: `L3822-L3825`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R3822) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L3822-L3825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/112.js#L3822-L3825) · [Before (L6973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/112.js#L6973)

```diff
-         }), [hF, HF]), (0, MF.e)("showPetUi", (FF => {
+         }
+         const AV = 1.4;
+ 
+         function FV(bb) {
```

#### 128. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L6975-L6976` → after: `L3827-L3841`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R3827) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L3827-L3841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/112.js#L3827-L3841) · [Before (L6975-L6976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/112.js#L6975-L6976)

```diff
-             mobType: cF,
-             mobSettings: IF
+             title: Lb,
+             hoverInfo: Qb,
+             status: Vb,
+             graph: Hb,
+             headerActions: rb,
+             filters: fb,
+             onAddEdge: mb,
+             onRemoveEdge: Ab,
+             onRemoveNode: Fb,
+             emptyMessage: wb,
+             emptyEditingMessage: Xb = wb,
+             editFilters: Tb,
+             onExport: kb,
+             onImport: ib,
+             csvExport: ab
```

#### 129. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L6978-L7304` → after: `L3843-L3907`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R3843) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L3843-L3907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/112.js#L3843-L3907) · [Before (L6978-L7304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/112.js#L6978-L7304)

```diff
-           XF.current = {
-             mobType: cF,
-             mobSettings: IF
-           }, aF || qF()
-         }));
-         const mF = null === (cF = XF.current) || void 0 === cF ? void 0 : cF.mobSettings.health,
-           nF = null === (IF = XF.current) || void 0 === IF ? void 0 : IF.mobSettings.maxHealth,
-           ZF = Ds.e.getFriendshipLevelInfo(null !== (KF = null === (AF = XF.current) || void 0 === AF ? void 0 : AF.mobSettings.petInfo.friendshipPoints) && void 0 !== KF ? KF : 0);
-         return (0, rF.jsx)(uF.c, {
-           className: "PetUIOuter",
-           close: PF,
-           escDoesExit: !0,
-           show: aF,
-           togglePointerLock: xF,
-           forcePointerUnlock: aF,
-           globallyUniqueKey: "PetUI",
- ... (311 more removed lines; see GitHub link above)
+           const {
+             t: lb
+           } = (0, Gb.F)(), sb = (0, Yb.useMemo)((() => null === Hb || 0 === Hb.nodes.length ? null : ZY(Hb)), [Hb]), [xb, zb] = (0, Yb.useState)(null), [Pb, gb] = (0, Yb.useState)(null), [Jb, eb] = (0, Yb.useState)({
+             width: 0,
+             height: 0
+           }), [Kb, Mb] = (0, Yb.useState)(!1), [ob, jb] = (0, Yb.useState)(null), Ib = (0, Yb.useRef)(null), Eb = (0, wY.y)(), Ob = SV(sb, Jb), {
+             drawnLayout: Bb,
+             drawnView: hb
+           } = Ob, tb = mV({
+             layout: sb,
+             viewState: Ob,
+             svgElement: Pb,
+             isEditing: Kb,
+             onAddEdge: mb,
+             onRemoveEdge: Ab,
+             onRemoveNode: Fb
+ ... (49 more added lines; see GitHub link above)
```

#### 130. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L7306` → after: `L3909-L3915`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R3909) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L3909-L3915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/112.js#L3909-L3915) · [Before (L7306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/112.js#L7306)

```diff
-                   })]
+                   }
+                 }), (0, pb.jsx)(FL, {
+                   icon: "upload",
+                   label: lb("Upload Flow"),
+                   onClick: () => {
+                     (0, XY.g)(Ib.current)
+                   }
```

#### 131. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L7309-L7349` → after: `L3918-L3946`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R3918) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L3918-L3946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/112.js#L3918-L3946) · [Before (L7309-L7349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/112.js#L7309-L7349)

```diff
-             })
-           })
-         })
-       })),
-       as = (0, sF.memo)((function(FF) {
-         let {
-           food: cF,
-           includeDescription: IF = !1
-         } = FF;
-         const KF = Cs(),
-           sF = KF.getDefaultItemStat(cF, "displayName"),
-           AF = KF.getDefaultItemStat(cF, "description");
-         return (0, rF.jsx)(qs, {
-           icon: cF,
-           displayName: sF,
-           description: IF ? AF : null
- ... (25 more removed lines; see GitHub link above)
+             }),
+             Db = null !== sb && (0, pb.jsxs)(pb.Fragment, {
+               children: [(0, pb.jsx)(FL, {
+                 icon: "minus",
+                 label: lb("Zoom Out"),
+                 onClick: () => {
+                   Ob.zoomAboutCentre(1 / AV)
+                 }
+               }), (0, pb.jsx)(FL, {
+                 icon: "plus",
+                 label: lb("Zoom In"),
+                 onClick: () => {
+                   Ob.zoomAboutCentre(AV)
+                 }
+               }), (0, pb.jsx)(FL, {
+                 icon: "eye",
+ ... (13 more added lines; see GitHub link above)
```

#### 132. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L7351-L7357` → after: `L3948-L3997`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R3948) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L3948-L3997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/112.js#L3948-L3997) · [Before (L7351-L7357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/112.js#L7351-L7357)

```diff
-           }),
-           children: (0, rF.jsx)("div", {
-             className: AF,
-             children: (0, rF.jsx)(iI.c, {
-               itemName: cF,
-               amount: 1,
-               tintColor: sF
+           }));
+           const nb = Kb ? Tb : void 0;
+           let vb = fb;
+           return void 0 === nb && null === ob || (vb = (0, pb.jsxs)(pb.Fragment, {
+             children: [fb, nb, null !== ob && (0, pb.jsxs)("div", {
+               className: "SmallTextLight",
+               children: [(0, pb.jsx)(Nb.b, {
+                 name: "triangle-exclamation"
+               }), " ", ob]
+             })]
+           })), (0, pb.jsx)(pL, {
+             className: Sb()("StudioEventGraph", {
+               StudioEventGraphFullscreen: Eb.isFullscreen
+             }),
+             cardRef: Eb.ref,
+             title: Lb,
+ ... (34 more added lines; see GitHub link above)
```

#### 133. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L7360-L7445` → after: `L4000`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R4000) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L4000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/112.js#L4000) · [Before (L7360-L7445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/112.js#L7360-L7445)

```diff
-         })
-       }));
-     var Ps = IF(39833),
-       Ts = IF(2811),
-       ds = IF(1322),
-       Xs = IF(771),
-       ys = IF(3753),
-       ls = IF(39854),
-       Hs = IF(759),
-       Os = IF(3675);
- 
-     function Us(FF) {
-       let {
-         peers: cF
-       } = FF;
-       const [IF, KF] = (0, sF.useState)(null), AF = (0, DF.h)("players");
- ... (70 more removed lines; see GitHub link above)
+         }
```

#### 134. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L7447-L7448` → after: `L4002-L4003`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R4002) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L4002-L4003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/112.js#L4002-L4003) · [Before (L7447-L7448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/112.js#L7447-L7448)

```diff
-           folders: new Map,
-           files: []
+           nodes: [],
+           edges: []
```

#### 135. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L7450-L7451` → after: `L4005-L4014`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R4005) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L4005-L4014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/112.js#L4005-L4014) · [Before (L7450-L7451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/112.js#L7450-L7451)

```diff
-         for (const uF of FF) {
-           if (uF === cF) continue;
+ 
+         function XV(bb, Lb) {
+           return bb.nodes.length < VY && !GV(Lb) && !bb.nodes.some((bb => iY(bb, Lb)))
+         }
+ 
+         function GV(bb) {
+           return [bb.game_category_id, bb.event_type, bb.event_value].some((bb => bb.length > SY))
+         }
+ 
+         function TV(bb, Lb) {
```

#### 136. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L7453-L7458` → after: `L4016-L4032`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R4016) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L4016-L4032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/112.js#L4016-L4032) · [Before (L7453-L7458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/112.js#L7453-L7458)

```diff
-           for (const cF of Ns(uF)) {
-             let IF = FF.folders.get(cF);
-             IF || (IF = {
-               folders: new Map,
-               files: []
-             }, FF.folders.set(cF, IF)), FF = IF
+           return Lb.forEach((bb => {
+             XV(Qb, bb) && (Qb = {
+               ...Qb,
+               nodes: [...Qb.nodes, bb]
+             })
+           })), Qb
+         }
+ 
+         function kV(bb) {
+           return bb.nodes.filter((Lb => !bb.edges.some((bb => iY(bb.from, Lb) || iY(bb.to, Lb)))))
+         }
+ 
+         function iV(bb) {
+           const Lb = kV(bb);
+           return {
+             ...bb,
+ ... (1 more added lines; see GitHub link above)
```

#### 137. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L7462-L7475` → after: `L4035-L4093`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R4035) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L4035-L4093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/112.js#L4035-L4093) · [Before (L7462-L7475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/112.js#L7462-L7475)

```diff
-         const sF = [];
-         FF.includes(cF) && sF.push({
-           kind: "file",
-           path: cF,
-           name: ws(cF),
-           depth: 0
-         });
-         const AF = (FF, cF) => {
-           const KF = [...FF.folders.entries()].sort(((FF, cF) => {
-             let [IF] = FF, [KF] = cF;
-             return IF.localeCompare(KF)
-           }));
-           for (const [uF, iF] of KF) {
-             const FF = IF.has(uF);
+ 
+         function aV(bb) {
+           if ("object" !== typeof bb || null === bb) return null;
+           const {
+             game_category_id: Lb,
+             event_type: Qb,
+             event_value: Yb
+           } = bb;
+           return "string" !== typeof Lb || "string" !== typeof Qb || "string" !== typeof Yb ? null : {
+             game_category_id: Lb,
+             event_type: Qb,
+             event_value: Yb
+           }
+         }
+ 
+         function lV(bb, Lb) {
+ ... (43 more added lines; see GitHub link above)
```

#### 138. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L7477-L7482` → after: `L4095-L4100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R4095) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L4095-L4100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/112.js#L4095-L4100) · [Before (L7477-L7482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/112.js#L7477-L7482)

```diff
-               kind: "folder",
-               path: uF,
-               name: ws(uF),
-               depth: cF,
-               collapsed: FF
-             }), FF || AF(iF, cF + 1)
+               from: Vb,
+               to: Hb
+             }), mb.push({
+               fromKey: Sb,
+               toKey: Fb
+             })
```

#### 139. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L7484-L7511` → after: `L4102-L4110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R4102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L4102-L4110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/112.js#L4102-L4110) · [Before (L7484-L7511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/112.js#L7484-L7511)

```diff
-           FF.files.sort(((FF, cF) => FF.localeCompare(cF)));
-           for (const IF of FF.files) sF.push({
-             kind: "file",
-             path: IF,
-             name: ws(IF),
-             depth: cF
-           })
-         };
-         return AF(KF, 0), sF
-       }(MF, fF, eF);
-       (0, sF.useEffect)((() => {
-         DF((FF => {
-           const cF = new Set(FF);
-           let IF = !1;
-           for (const sF of Ns(KF)) IF = cF.delete(sF) || IF;
-           return IF ? cF : FF
- ... (12 more removed lines; see GitHub link above)
+           return Sb.length > VY || fb.length > HY ? Qb(Lb("studioEventFlow:importTooLarge", {
+             maxNodes: VY,
+             maxEdges: HY
+           })) : sY(Array.from(rb), mb) ? Qb(Lb("This file isn't an event flow layout: its arrows lead round in a loop.")) : {
+             shape: {
+               nodes: Sb,
+               edges: fb
+             },
+             error: null
```

#### 140. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L7513-L7558` → after: `L4112-L4138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R4112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L4112-L4138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/112.js#L4112-L4138) · [Before (L7513-L7558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/112.js#L7513-L7558)

```diff
-           return null
-         },
-         aF = FF => {
-           bs.NotificationProvider.showInputPopup({
-             title: "codeEditor:newFile",
-             subtitle: "codeEditor:newFilePathHint",
-             placeholderText: "lib/util.js",
-             initialValue: void 0 === FF ? void 0 : `${FF}/`,
-             submitText: "general:create",
-             secondaryButtonText: "general:cancel",
-             middleScreenPopupContainerClassName: `FileTreePathPopup ${Es.b}`,
-             validate: FF => xF(FF)
-           }).getResult().then((FF => {
-             "notificationTornDown" !== FF && null !== FF && "submit" === FF.type && YF(FF.value)
-           }))
-         },
- ... (30 more removed lines; see GitHub link above)
+         }
+         const NV = {
+           sketchError: .02,
+           minPlayers: 10,
+           minDominance: .85,
+           minLeadDeviations: 3,
+           maxTieShare: .5,
+           minWeight: .05,
+           minShareOfStrongest: .1,
+           minSharedSuccessorShare: .8,
+           nextNameMinDominance: .6,
+           nextNameMinLeadDeviations: 1,
+           similarNameMinDominance: .75,
+           similarNameMinLeadDeviations: 2
+         };
+ 
+ ... (11 more added lines; see GitHub link above)
```

#### 141. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L7560-L7570` → after: `L4140-L4151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R4140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L4140-L4151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/112.js#L4140-L4151) · [Before (L7560-L7570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/112.js#L7560-L7570)

```diff
-           }).getResult().then((IF => {
-             "notificationTornDown" !== IF && null !== IF && "submit" === IF.type && JF(FF, cF(IF.value))
-           }))
-         },
-         TF = FF => {
-           bs.NotificationProvider.showPromptPopup({
-             title: "codeEditor:deleteFile",
-             subtitle: "codeEditor:deleteFileConfirm",
-             textOpts: {
-               subtitle: {
-                 path: FF
+           }
+           const Sb = (Lb, Qb) => Math.min(PV(bb.before, Lb, Qb), Hb[Lb][Qb]),
+             rb = Vb.map((bb => bb >= Qb.minPlayers)),
+             fb = (bb, Lb) => {
+               const Yb = Hb[bb][Lb],
+                 Vb = Math.max(0, Yb - Sb(Lb, bb)),
+                 rb = Math.max(0, Yb - Sb(bb, Lb)),
+                 fb = Math.max(0, Sb(bb, Lb) + Sb(Lb, bb) - Yb);
+               return Vb + rb < Qb.minPlayers || fb > Qb.maxTieShare * Math.max(Yb, 1) ? null : {
+                 pairPlayers: Yb,
+                 strictlyBefore: Vb,
+                 strictlyAfter: rb
```

#### 142. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L7573-L7590` → after: `L4154-L4168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R4154) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L4154-L4168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/112.js#L4154-L4168) · [Before (L7573-L7590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/112.js#L7573-L7590)

```diff
-             confirmText: "general:delete",
-             destructive: !0,
-             cancelText: "general:cancel",
-             middleScreenPopupContainerClassName: Es.b
-           }).getResult().then((cF => {
-             !0 === cF && SF(FF)
-           }))
-         };
-       return (0, rF.jsxs)("div", {
-         className: "CodeEditorFileTree",
-         children: [(0, rF.jsxs)("div", {
-           className: "FileTreeHeader",
-           children: [(0, rF.jsx)("span", {
-             children: "Files"
-           }), AF && !CF && (0, rF.jsx)(QF.p, {
-             className: "FileTreeHeaderButton",
- ... (2 more removed lines; see GitHub link above)
+             mb = (bb, Qb) => {
+               const Yb = Lb[bb],
+                 Vb = Lb[Qb];
+               return Yb && Vb ? function(bb, Lb) {
+                 if (bb.game_category_id !== Lb.game_category_id) return "none";
+                 const Qb = xV(bb),
+                   Yb = xV(Lb);
+                 if (!Qb || !Yb || Qb.start !== Yb.start || Qb.last === Yb.last) return "none";
+                 const Vb = /^\d+$/;
+                 if (!Vb.test(Qb.last) || !Vb.test(Yb.last)) return "similar";
+                 const Hb = Number(Qb.last),
+                   Sb = Number(Yb.last);
+                 if (Sb === Hb + 1) return "next";
+                 return Sb > Hb ? "similar" : "none"
+               }(Yb, Vb) : "none"
```

#### 143. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L7592-L7656` → after: `L4170-L4191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R4170) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L4170-L4191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/112.js#L4170-L4191) · [Before (L7592-L7656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/112.js#L7592-L7656)

```diff
-             children: (0, rF.jsx)(BF.b, {
-               name: "plus"
-             })
-           })]
-         }), (0, rF.jsxs)("div", {
-           className: "FileTreeList",
-           children: [LF.map((FF => {
-             const cF = FF.path;
-             if ("folder" === FF.kind) return (0, rF.jsx)(FA, {
-               path: cF,
-               name: FF.name,
-               depth: FF.depth,
-               collapsed: FF.collapsed,
-               onToggle: () => {
-                 var FF;
-                 FF = cF, DF((cF => {
- ... (49 more removed lines; see GitHub link above)
+             Ab = [];
+           for (let Nb = 0; Nb < Yb; Nb++)
+             for (let bb = 0; bb < Yb; bb++) {
+               if (Nb === bb || !rb[Nb] || !rb[bb]) continue;
+               const Lb = fb(Nb, bb);
+               if (null === Lb) continue;
+               const {
+                 pairPlayers: Yb,
+                 strictlyBefore: Hb,
+                 strictlyAfter: Sb
+               } = Lb, Fb = Hb + Sb, wb = mb(Nb, bb), {
+                 minDominance: Xb,
+                 minLeadDeviations: Gb
+               } = zV(wb, Qb), Tb = Hb / Fb;
+               if (Tb < Xb || Hb - Sb < Gb * Math.sqrt(Fb) + 3 * Qb.sketchError * Yb) continue;
+               const kb = Hb / Math.min(Vb[Nb], Vb[bb]);
+ ... (6 more added lines; see GitHub link above)
```

#### 144. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L7658-L7743` → after: `L4193-L4217`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R4193) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L4193-L4217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/112.js#L4193-L4217) · [Before (L7658-L7743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/112.js#L7658-L7743)

```diff
-             }), iF.map((FF => {
-               var cF;
-               const IF = ms.g[FF],
-                 KF = Object.keys(null !== (cF = null === IF || void 0 === IF ? void 0 : IF.files) && void 0 !== cF ? cF : {
-                   "index.ts": ""
-                 }).sort(((FF, cF) => "index.ts" === FF ? -1 : "index.ts" === cF ? 1 : FF.localeCompare(cF)));
-               return (0, rF.jsxs)("div", {
-                 children: [(0, rF.jsx)("div", {
-                   className: "FileTreePluginName",
-                   children: (0, ls.v)(FF)
-                 }), KF.map((cF => (0, rF.jsx)(IA, {
-                   path: cF,
-                   nested: !0,
-                   isActive: bF === FF && oF === cF,
-                   canRename: !1,
-                   onSelect: () => {
- ... (70 more removed lines; see GitHub link above)
+             }
+           Ab.sort(((bb, Lb) => Number("next" === Lb.nameLink) - Number("next" === bb.nameLink) || Math.round(200 * Lb.dominance) - Math.round(200 * bb.dominance) || Lb.weight - bb.weight || bb.from - Lb.from || bb.to - Lb.to));
+           const Fb = [],
+             wb = Array.from({
+               length: Yb
+             }, (() => new Set));
+           for (const Nb of Ab) gV(wb, Nb.to, Nb.from) || (Fb.push(Nb), wb[Nb.from].add(Nb.to));
+           const Xb = new Array(Yb).fill(0),
+             Gb = new Array(Yb).fill(0);
+           for (const Nb of Fb) Xb[Nb.from] = Math.max(Xb[Nb.from], Nb.weight), Gb[Nb.to] = Math.max(Gb[Nb.to], Nb.weight);
+           const Tb = Fb.filter((bb => "next" === bb.nameLink || bb.weight >= Qb.minShareOfStrongest * Xb[bb.from] || bb.weight >= Qb.minShareOfStrongest * Gb[bb.to])),
+             kb = Array.from({
+               length: Yb
+             }, (() => new Set)),
+             ib = [];
+           for (const Nb of Tb) kb[Nb.from].add(Nb.to), ib.push([Nb.from, Nb.to]);
+ ... (9 more added lines; see GitHub link above)
```

#### 145. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L7745-L7818` → after: `L4219-L4226`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R4219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L4219-L4226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/112.js#L4219-L4226) · [Before (L7745-L7818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/112.js#L7745-L7818)

```diff
-       });
-       const kF = Ws(KF);
-       return (0, rF.jsxs)("div", {
-         className: pI()("FileTreeItem FileTreeFolder", kF.className),
-         style: kF.style,
-         children: [(0, rF.jsx)(vs, {
-           depth: KF
-         }), (0, rF.jsxs)("button", {
-           type: "button",
-           className: "FileTreeItemName",
-           "aria-expanded": !sF,
-           onClick: AF,
-           children: [(0, rF.jsx)(BF.b, {
-             className: "FileTreeFolderCaret",
-             name: sF ? "caret-right" : "caret-down"
-           }), (0, rF.jsx)(BF.b, {
- ... (58 more removed lines; see GitHub link above)
+ 
+         function xV(bb) {
+           const Lb = ("" === bb.event_value ? bb.event_type : `${bb.event_type}_${bb.event_value}`).toLowerCase().replace(/[\s-]+/g, "_"),
+             Qb = Lb.lastIndexOf("_");
+           return Qb <= 0 || Qb === Lb.length - 1 ? null : {
+             start: Lb.slice(0, Qb),
+             last: Lb.slice(Qb + 1)
+           }
```

#### 146. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L7876-L8014` → after: `L4229-L4238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R4229) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L4229-L4238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/112.js#L4229-L4238) · [Before (L7876-L8014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/112.js#L7876-L8014)

```diff
-     function iA(FF, cF) {
-       var IF;
-       const KF = {
-           ...FF
-         },
-         sF = (0, ls.c)(cF),
-         AF = (0, ls.c)(KF);
-       if (Xs.j in KF && Xs.k in KF) {
-         const FF = null !== sF && void 0 !== sF ? sF : Xs.k,
-           IF = FF === Xs.j ? Xs.k : Xs.j;
-         var uF;
-         if (!(FF in KF)) KF[FF] = null !== (uF = cF[FF]) && void 0 !== uF ? uF : "";
-         return delete KF[IF], KF
-       }
-       var iF;
-       return sF && !(sF in KF) ? (AF || (KF[sF] = null !== (iF = cF[sF]) && void 0 !== iF ? iF : ""), KF) : (AF || sF || (KF[Xs.j] = null !== (IF = KF[Xs.j]) && void 0 !== IF ? IF : "", delete KF[Xs.k]), KF)
- ... (123 more removed lines; see GitHub link above)
+         function zV(bb, Lb) {
+           return "next" === bb ? {
+             minDominance: Lb.nextNameMinDominance,
+             minLeadDeviations: Lb.nextNameMinLeadDeviations
+           } : "similar" === bb ? {
+             minDominance: Lb.similarNameMinDominance,
+             minLeadDeviations: Lb.similarNameMinLeadDeviations
+           } : {
+             minDominance: Lb.minDominance,
+             minLeadDeviations: Lb.minLeadDeviations
```

#### 147. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L8016-L8046` → after: `L4240-L4255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R4240) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L4240-L4255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/112.js#L4240-L4255) · [Before (L8016-L8046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/112.js#L8016-L8046)

```diff
-         })), this.scaffoldingLocalTypes
-       }
-       async startWhenReady() {
-         this.linked && this.handle && !this.running && !this.reconcileInFlight && this.bridge.getCollabSnapshot() && (this.reconcileSettled ? this.beginWatch() : await this.runInitialReconcileAndSync())
-       }
-       stopContinuousSync() {
-         this.flushDocTextToDisk(), this.running = !1, this.stopWatch && (this.stopWatch(), this.stopWatch = null), this.lobbyPollTimer && (clearInterval(this.lobbyPollTimer), this.lobbyPollTimer = null)
-       }
-       async onLobbyFilesChanged(FF) {
-         this.handle && await this.scaffoldLocalTypes(this.handle, FF), this.running && this.handle && !this.applying && await this.applyRemoteTreeToDisk(FF)
-       }
-       async onDocTextChanged(FF, cF) {
-         if (!this.handle) return;
-         const IF = [this.scaffoldLocalTypes(this.handle, {
-           ...this.bridge.getLobbyFiles(),
-           [FF]: cF
- ... (15 more removed lines; see GitHub link above)
+         }
+ 
+         function PV(bb, Lb, Qb) {
+           var Yb, Vb;
+           return Math.max(0, null !== (Yb = null === (Vb = bb[Lb]) || void 0 === Vb ? void 0 : Vb[Qb]) && void 0 !== Yb ? Yb : 0)
+         }
+ 
+         function gV(bb, Lb, Qb) {
+           const Yb = new Set([Lb]),
+             Vb = [Lb];
+           for (; Vb.length > 0;) {
+             const Lb = Vb.pop();
+             if (Lb === Qb) return !0;
+             bb[Lb].forEach((bb => {
+               Yb.has(bb) || (Yb.add(bb), Vb.push(bb))
+             }))
```

#### 148. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L8048-L8051` → after: `L4257`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R4257) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L4257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/112.js#L4257) · [Before (L8048-L8051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/112.js#L8048-L8051)

```diff
-         } catch (cF) {
-           console.error("[WorldCodeDirectorySync] Failed to write remote doc to disk", cF), this.bridge.setMessage(this.bridge.t("codeEditor:directorySyncError"), "warning")
-         } finally {
-           this.flushingDocText = !1, this.applying = !1, this.settleAfterApplying()
+           return !1
```

#### 149. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L8053-L8065` → after: `L4259-L4293`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R4259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L4259-L4293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/112.js#L4259-L4293) · [Before (L8053-L8065)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/112.js#L8053-L8065)

```diff
-       }
-       settleAfterApplying() {
-         this.flushDocTextToDisk(), this.recheckDiskFiles()
-       }
-       async recheckDiskFiles() {
-         if (this.running && this.handle && !this.applying && !this.recheckingDisk) {
-           this.recheckingDisk = !0;
-           try {
-             await this.onDiskFilesChanged(await (0, sA.u)(this.handle))
-           } catch (FF) {
-             console.error("[WorldCodeDirectorySync] Failed to re-check disk after sync", FF)
-           } finally {
-             this.recheckingDisk = !1
+ 
+         function JV(bb, Lb, Qb) {
+           const Yb = bb.map(((Lb, Qb) => function(bb, Lb) {
+               const Qb = new Set,
+                 Yb = [Lb];
+               for (; Yb.length > 0;) bb[Yb.pop()].forEach((bb => {
+                 Qb.has(bb) || (Qb.add(bb), Yb.push(bb))
+               }));
+               return Qb
+             }(bb, Qb))),
+             Vb = bb.map((bb => {
+               const Lb = Array.from(bb);
+               return new Set(Lb.filter((bb => !Lb.some((Lb => Lb !== bb && Yb[Lb].has(bb))))))
+             }));
+           let Hb = null;
+           for (let Sb = 0; Sb < bb.length; Sb++) {
+ ... (19 more added lines; see GitHub link above)
```

#### 150. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L8068-L8102` → after: `L4297-L4317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R4297) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L4297-L4317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/112.js#L4297-L4317) · [Before (L8068-L8102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/112.js#L8068-L8102)

```diff
-       }
-       async runInitialReconcileAndSync() {
-         if (this.handle && !this.reconcileInFlight) {
-           this.reconcileInFlight = !0;
-           try {
-             if (!await (0, sA.g)(this.handle, "readwrite")) return this.bridge.setMessage(this.bridge.t("codeEditor:directorySyncPermissionDenied"), "warning"), void(this.reconcileSettled = !0);
-             await this.bridge.pullLobbyFiles();
-             const cF = this.bridge.getLobbyFiles(),
-               IF = await (0, sA.u)(this.handle);
-             for (const FF of Object.keys(cF).filter(Zs.d)) {
-               if (IF[FF] === sA.k) return void this.bridge.setMessage(`Move ${FF} outside the linked folder before syncing its placeholder.`, "warning");
-               IF[FF] = Zs.k
-             }
-             if (AA(IF, cF)) {
-               for (const FF of Object.keys(cF).filter(Zs.d)) await (0, sA.L)(this.handle, FF, Zs.k);
-               return this.lastSynced = {
- ... (19 more removed lines; see GitHub link above)
+ 
+         function eV(bb, Lb, Qb) {
+           const Yb = Lb.nodes.map(aY),
+             Vb = Lb.edges.map((bb => ({
+               from: aY(bb.from),
+               to: aY(bb.to)
+             }))),
+             Hb = Yb.map(rY),
+             Sb = function(bb, Lb) {
+               const Qb = new Map;
+               bb.forEach((bb => {
+                 Qb.set(bb, [])
+               })), Lb.forEach((bb => {
+                 var Lb;
+                 null === (Lb = Qb.get(bb.toKey)) || void 0 === Lb || Lb.push(bb.fromKey)
+               }));
+ ... (5 more added lines; see GitHub link above)
```

#### 151. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L8104-L8111` → after: `L4319-L4333`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R4319) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L4319-L4333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/112.js#L4319-L4333) · [Before (L8104-L8111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/112.js#L8104-L8111)

```diff
-             } catch (FF) {
-               return console.error("[WorldCodeDirectorySync] Reconcile failed", FF), this.bridge.setMessage(this.bridge.t("codeEditor:directorySyncError"), "warning"), void(this.reconcileSettled = !0)
-             } finally {
-               this.applying = !1, this.settleAfterApplying()
-             }
-             this.beginWatch()
-           } finally {
-             this.reconcileInFlight = !1
+               return Yb
+             }(Hb, Vb.map((bb => ({
+               fromKey: rY(bb.from),
+               toKey: rY(bb.to)
+             })))),
+             rb = JSON.stringify([bb, Qb]);
+           return {
+             request: {
+               gameAnalyticsId: bb,
+               includesPlayersFromBeforeTracking: Qb,
+               nodes: Yb,
+               edges: Vb
+             },
+             nodeKeys: Hb,
+             resultKeys: Hb.map((bb => `${rb}|${Sb.get(bb)}`))
```

#### 152. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L8114-L8173` → after: `L4336-L4368`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R4336) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L4336-L4368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/112.js#L4336-L4368) · [Before (L8114-L8173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/112.js#L8114-L8173)

```diff
-       }
-       async promptReconcile(FF) {
-         return await new Promise((cF => {
-           const IF = [{
-               choice: "local",
-               Button: QF.e,
-               labelKey: "directorySyncUseLocal",
-               descriptionKey: "directorySyncUseLocalDescription"
-             }, {
-               choice: "live",
-               Button: QF.e,
-               labelKey: "directorySyncUseLive",
-               descriptionKey: "directorySyncUseLiveDescription"
-             }, {
-               choice: "unlink",
-               Button: QF.e,
- ... (44 more removed lines; see GitHub link above)
+ 
+         function KV(bb, Lb) {
+           const Qb = new Map;
+           return Lb.nodes.forEach((Lb => {
+             const Yb = bb.resultKeys[Lb.nodeIndex];
+             void 0 !== Yb && Qb.set(Yb, {
+               playerCount: Lb.playerCount,
+               relativeError: Lb.relativeError,
+               medianFirstPlaytimeMs: Lb.medianFirstPlaytimeMs,
+               incomingEdges: new Map(Lb.incomingEdges.map((Lb => [bb.nodeKeys[Lb.fromNodeIndex], {
+                 playerCount: Lb.playerCount,
+                 relativeError: Lb.relativeError,
+                 medianDeltaMs: Lb.medianDeltaMs
+               }])))
+             })
+           })), Qb
+ ... (17 more added lines; see GitHub link above)
```

#### 153. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L8175-L8191` → after: `L4370-L4375`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R4370) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L4370-L4375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/112.js#L4370-L4375) · [Before (L8175-L8191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/112.js#L8175-L8191)

```diff
-           sF.getResult().then((FF => {
-             "notificationTornDown" === FF && cF("dismissed")
-           }))
-         }))
-       }
-       beginWatch() {
-         this.handle && (this.stopContinuousSync(), this.reconcileSettled = !0, this.running = !0, this.stopWatch = (0, sA.F)(this.handle, (FF => {
-           this.onDiskFilesChanged(FF)
-         })), this.lobbyPollTimer = setInterval((() => {
-           this.pollRemoteLobbyFiles()
-         }), 2e3))
-       }
-       async pollRemoteLobbyFiles() {
-         if (this.running && !this.applying) try {
-           await this.bridge.pullLobbyFiles()
-         } catch (FF) {
- ... (1 more removed lines; see GitHub link above)
+             const rb = Qb.get(Vb);
+             void 0 !== rb && Yb.set(Vb, {
+               ...rb,
+               isStale: !0
+             })
+           })), Yb
```

#### 154. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L8193-L8209` → after: `L4377-L4382`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R4377) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L4377-L4382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/112.js#L4377-L4382) · [Before (L8193-L8209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/112.js#L8193-L8209)

```diff
-       }
-       async onDiskFilesChanged(FF) {
-         if (!this.running || !this.handle || this.applying) return;
-         if (!this.bridge.canEditCode()) return;
-         const cF = this.bridge.getLobbyFiles();
-         let IF = iA(FF, this.lastSynced);
-         for (const AF in cF)
-           if ((0, Zs.d)(AF) && IF[AF] === sA.k) return void this.bridge.setMessage("Move binary schematic files outside the linked folder. Add them through the Code Editor.", "warning");
-         const KF = Object.keys(IF).filter((FF => (0, Zs.d)(FF) && !(FF in cF)));
-         KF.length > 0 && this.bridge.setMessage("Add or rename schematics in the Code Editor. Unknown local schematic files are not uploaded.", "warning");
-         for (const AF of Object.keys(cF).filter(Zs.d))(AF in IF || KF.length > 0 || !(AF in this.lastSynced)) && (IF[AF] = Zs.k);
-         if (!AA(IF, FF)) {
-           this.applying = !0;
-           try {
-             await this.persistEntryRepair(FF, IF), IF = iA(await (0, sA.u)(this.handle), this.lastSynced)
-           } finally {
- ... (1 more removed lines; see GitHub link above)
+ 
+         function oV(bb) {
+           const Lb = new Set(bb.nodes.map((bb => bb.game_category_id)));
+           return bb => {
+             const Qb = lY(bb);
+             return Lb.size > 1 ? `${bb.game_category_id} / ${Qb}` : Qb
```

#### 155. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L8212-L8219` → after: `L4385-L4396`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R4385) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L4385-L4396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/112.js#L4385-L4396) · [Before (L8212-L8219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/112.js#L8212-L8219)

```diff
-         if (!AA(IF, this.lastSynced)) {
-           this.applying = !0;
-           try {
-             const FF = uA(this.lastSynced, IF);
-             if (await this.pushDiskDeltaToLobby(IF, cF), null !== this.lastLobbySeen)
-               for (const IF of [...FF.creates, ...FF.updates, ...FF.deletes])(0, Zs.d)(IF) || (IF in cF ? this.lastLobbySeen[IF] = cF[IF] : delete this.lastLobbySeen[IF]);
-             this.lastSynced = {
-               ...IF
+ 
+         function jV(bb, Lb) {
+           const Qb = bb => {
+             const Qb = Lb.get(rY(bb));
+             return void 0 === Qb || Qb.isStale ? null : Qb
+           };
+           return bb.edges.map((bb => {
+             var Lb, Yb;
+             return {
+               edge: bb,
+               fromCounts: Qb(bb.from),
+               edgeCounts: null !== (Lb = null === (Yb = Qb(bb.to)) || void 0 === Yb ? void 0 : Yb.incomingEdges.get(rY(bb.from))) && void 0 !== Lb ? Lb : null
```

#### 156. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L8221-L8225` → after: `L4398`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R4398) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L4398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/112.js#L4398) · [Before (L8221-L8225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/112.js#L8221-L8225)

```diff
-           } catch (sF) {
-             console.error("[WorldCodeDirectorySync] Disk\u2192lobby sync failed", sF), this.bridge.setMessage(this.bridge.t("codeEditor:directorySyncError"), "warning")
-           } finally {
-             this.applying = !1, this.settleAfterApplying()
-           }
+           }))
```

#### 157. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L8227-L8231` → after: `L4400-L4403`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R4400) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L4400-L4403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/112.js#L4400-L4403) · [Before (L8227-L8231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/112.js#L8227-L8231)

```diff
-       }
-       async persistEntryRepair(FF, cF) {
-         if (this.handle) {
-           for (const IF of Object.keys(FF)) IF in cF || await (0, sA.x)(this.handle, IF);
-           for (const [IF, KF] of Object.entries(cF)) FF[IF] !== KF && await (0, sA.L)(this.handle, IF, KF)
+         const IV = 300;
+ 
+         function EV(bb, Lb) {
+           return "" === bb ? Lb("general:default") : bb === WQ ? Lb("studioBloxdCategory:label") : bb
```

#### 158. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L8233-L8268` → after: `L4405-L4422`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R4405) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L4405-L4422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/112.js#L4405-L4422) · [Before (L8233-L8268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/112.js#L8233-L8268)

```diff
-       }
-       async applyRemoteTreeToDisk(FF) {
-         if (!this.handle) return;
-         const cF = this.lastLobbySeen;
-         if (null === cF) return void(this.lastLobbySeen = {
-           ...FF
-         });
-         const IF = Object.keys(FF).filter((IF => cF[IF] !== FF[IF])),
-           KF = Object.keys(cF).filter((cF => !(cF in FF)));
-         if (0 !== IF.length || 0 !== KF.length) {
-           this.applying = !0;
-           try {
-             for (const cF of [...KF, ...IF]) try {
-               if (cF in FF) await (0, sA.L)(this.handle, cF, FF[cF]), this.lastSynced = {
-                 ...this.lastSynced,
-                 [cF]: FF[cF]
- ... (20 more removed lines; see GitHub link above)
+         const OV = {
+           gameCategory: null,
+           eventType: null,
+           eventValue: null
+         };
+ 
+         function BV(bb, Lb) {
+           const Qb = (bb, Lb) => null !== Lb && Object.hasOwn(bb, Lb) ? Lb : Object.keys(bb).sort()[0];
+           if (null === bb) return null;
+           const Yb = Qb(bb, Lb.gameCategory);
+           if (void 0 === Yb) return null;
+           const Vb = Qb(bb[Yb], Lb.eventType);
+           if (void 0 === Vb) return null;
+           const Hb = Qb(bb[Yb][Vb], Lb.eventValue);
+           return void 0 === Hb ? null : {
+             gameCategory: Yb,
+ ... (2 more added lines; see GitHub link above)
```

#### 159. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L8271-L8301` → after: `L4425-L4430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R4425) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L4425-L4430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/112.js#L4425-L4430) · [Before (L8271-L8301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/112.js#L8271-L8301)

```diff
-       }
-       async renameLobbyEntryIfSwitched(FF, cF) {
-         const IF = function(FF, cF) {
-           const IF = (0, ls.c)(FF),
-             KF = (0, ls.c)(cF);
-           return IF && KF && IF !== KF ? {
-             from: IF,
-             to: KF
-           } : null
-         }(FF, cF);
-         return !!IF && (this.bridge.renameFile(IF.from, IF.to), await this.bridge.waitForLobbyPath(IF.to, !0), !0)
-       }
-       async applyLocalTreeToLobby(FF) {
-         var cF;
-         const IF = this.bridge.getActivePath();
-         await this.renameLobbyEntryIfSwitched(this.bridge.getLobbyFiles(), FF);
- ... (15 more removed lines; see GitHub link above)
+ 
+         function hV(bb, Lb) {
+           return null === bb ? [] : Object.keys(bb).sort().map((bb => ({
+             value: bb,
+             label: Lb(bb)
+           })))
```

#### 160. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L8303-L8444` → after: `L4432-L4465`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R4432) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L4432-L4465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/112.js#L4432-L4465) · [Before (L8303-L8444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/112.js#L8303-L8444)

```diff
-         const uF = this.bridge.getLobbyFiles();
-         for (const oF of Object.keys(FF))(0, Zs.d)(oF) || uF[oF] !== FF[oF] && await oA(this.bridge, oF, FF[oF]);
-         const iF = this.bridge.getLobbyFiles(),
-           bF = IF in iF ? IF : null !== (cF = (0, ls.c)(iF)) && void 0 !== cF ? cF : Xs.j;
-         await this.bridge.ensureJoined(bF)
-       }
-       async pushDiskDeltaToLobby(FF, cF) {
-         const IF = this.bridge.getActivePath(),
-           KF = await this.renameLobbyEntryIfSwitched(cF, FF) ? this.bridge.getLobbyFiles() : cF,
-           sF = uA(this.lastSynced, FF),
-           AF = bA(sF.deletes, KF).filter((FF => FF in KF));
-         for (const uF of sF.creates)(0, Zs.d)(uF) || (uF in this.bridge.getLobbyFiles() || (this.bridge.createFile(uF, {
-           focus: !1
-         }), await this.bridge.waitForLobbyPath(uF, !0)), await oA(this.bridge, uF, FF[uF]));
-         for (const uF of AF)(0, Zs.d)(uF) ? await this.bridge.deleteSchematic(uF) : (this.bridge.deleteFile(uF), await this.bridge.waitForLobbyPath(uF, !1));
-         for (const uF of sF.updates)(0, Zs.d)(uF) || await oA(this.bridge, uF, FF[uF]);
- ... (126 more removed lines; see GitHub link above)
+ 
+         function tV(bb, Lb, Qb, Yb) {
+           var Vb;
+           const Hb = bb.find((bb => bb.value === Lb));
+           return void 0 !== Hb ? Hb : Qb && null !== Lb ? {
+             value: Lb,
+             label: Yb(Lb)
+           } : null !== (Vb = bb[0]) && void 0 !== Vb ? Vb : null
+         }
+ 
+         function CV(bb) {
+           var Lb, Qb;
+           let {
+             events: Vb,
+             picks: Hb,
+             onPicksChange: Sb,
+ ... (18 more added lines; see GitHub link above)
```

#### 161. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L8449-L8508` → after: `L4468-L4514`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R4468) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L4468-L4514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/112.js#L4468-L4514) · [Before (L8449-L8508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/112.js#L8449-L8508)

```diff
-         }
-       }
-       return (0, rF.jsxs)("div", {
-         className: "WorldCodeSchematicPanel InputGenericPopup PromptGenericPopup FileTreePathPopup",
-         children: [(0, rF.jsx)("div", {
-           className: "PromptGenericPopupTitle SmallTextBold",
-           children: uF ? "New schematic" : kF ? "Rename schematic" : "Schematic"
-         }), RF && (0, rF.jsx)("div", {
-           className: "InputGenericPopupError SmallTextLight",
-           role: "alert",
-           children: RF
-         }), !iF && !RF && (0, rF.jsx)("div", {
-           className: "SmallTextLight",
-           children: "Loading schematic\u2026"
-         }), (0, rF.jsxs)("fieldset", {
-           disabled: qF,
- ... (44 more removed lines; see GitHub link above)
+           const sb = rb || null !== Xb,
+             xb = (0, Yb.useMemo)((() => hV(Vb, ab)), [Vb, ab]),
+             zb = (0, Yb.useMemo)((() => tV(xb, Nb.gameCategory, sb, ab)), [xb, Nb.gameCategory, sb, ab]),
+             Pb = null === zb ? null : null !== (Lb = null === Vb || void 0 === Vb ? void 0 : Vb[zb.value]) && void 0 !== Lb ? Lb : null,
+             gb = (0, Yb.useMemo)((() => hV(Pb, ib)), [Pb, ib]),
+             Jb = (0, Yb.useMemo)((() => tV(gb, Nb.eventType, sb, ib)), [gb, Nb.eventType, sb, ib]),
+             eb = null === Jb ? null : null !== (Qb = null === Pb || void 0 === Pb ? void 0 : Pb[Jb.value]) && void 0 !== Qb ? Qb : null,
+             Kb = (0, Yb.useMemo)((() => hV(eb, ib)), [eb, ib]),
+             Mb = (0, Yb.useMemo)((() => tV(Kb, Nb.eventValue, rb, ib)), [Kb, Nb.eventValue, rb, ib]);
+           let ob = null;
+           null !== zb && null !== Jb && null !== Mb && (ob = {
+             gameCategory: zb.value,
+             eventType: Jb.value,
+             eventValue: Mb.value
+           });
+           const jb = null === zb || null === Jb ? [] : Kb.map((bb => ({
+ ... (31 more added lines; see GitHub link above)
```

#### 162. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L8510-L8518` → after: `L4516-L4525`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R4516) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L4516-L4525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/112.js#L4516-L4525) · [Before (L8510-L8518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/112.js#L8510-L8518)

```diff
-               }), (0, rF.jsx)("div", {
-                 className: "InputGenericPopupButtons",
-                 children: (0, rF.jsx)(QF.e, {
-                   className: "InputGenericPopupButton",
-                   disabled: qF,
-                   onClick: () => {
-                     BF(!1)
-                   },
-                   children: "Back"
+               }
+             })), Ib(gb, Nb.eventType, sb) && Eb((0, pb.jsx)(Rb.e, {
+               options: gb,
+               value: Jb,
+               disabled: null !== Xb,
+               onChange: bb => {
+                 Sb({
+                   ...Nb,
+                   eventType: bb.value,
+                   eventValue: rb ? null : Nb.eventValue
```

#### 163. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L8520-L8552` → after: `L4527-L4530`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R4527) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L4527-L4530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/112.js#L4527-L4530) · [Before (L8520-L8552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/112.js#L8520-L8552)

```diff
-               })]
-             }) : (0, rF.jsxs)("div", {
-               className: "InputGenericPopupButtons",
-               children: [(0, rF.jsx)(QF.e, {
-                 className: "InputGenericPopupButton",
-                 disabled: qF || !aF,
-                 onClick: () => {
-                   (0, BA.e)(fF.current)
-                 },
-                 children: "Upload Schematic"
-               }), (0, rF.jsx)(QF.e, {
-                 className: "InputGenericPopupButton",
-                 disabled: qF || !aF,
-                 onClick: () => {
-                   !async function() {
-                     if (BF(!0), pF(""), !JF) try {
- ... (17 more removed lines; see GitHub link above)
+               }
+             })), Ib(Kb, Nb.eventValue, rb) && (0, pb.jsx)(Rb.e, {
+               options: Kb,
+               value: Mb,
```

#### 164. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L8554-L8569` → after: `L4532-L4535`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R4532) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L4532-L4535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/112.js#L4532-L4535) · [Before (L8554-L8569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/112.js#L8554-L8569)

```diff
-                 var cF;
-                 const IF = null === (cF = FF.target.files) || void 0 === cF ? void 0 : cF[0];
-                 if (FF.target.value = "", !IF) return;
-                 if (IF.size > Zs.i) return void pF("The schematic file is too large.");
-                 const KF = CF;
-                 tF(!0);
-                 const sF = new FileReader;
-                 sF.onload = () => {
-                   PF({
-                     action: "upload",
-                     path: KF,
-                     base64: String(sF.result).split(",")[1]
-                   })
-                 }, sF.onerror = () => {
-                   console.error("Could not read schematic file", sF.error), eF.current && (tF(!1), pF("Could not read the selected file."))
-                 }, sF.readAsDataURL(IF)
+                 Sb({
+                   ...Nb,
+                   eventValue: bb.value
+                 })
```

#### 165. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L8661-L8665` → after: `L4554-L4569`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R4554) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L4554-L4569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/112.js#L4554-L4569) · [Before (L8661-L8665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/112.js#L8661-L8665)

```diff
-         }), (0, rF.jsx)("div", {
-           className: "full" === sF ? "CodeEditorLengthNotice" : void 0,
-           role: "status",
-           children: "full" === sF && IF(AF, {
-             max: iF
+         }
+ 
+         function qV(bb) {
+           return {
+             game_category_id: bb.gameCategory,
+             event_type: bb.eventType,
+             event_value: bb.eventValue
+           }
+         }
+         const uV = .01,
+           cV = .1;
+ 
+         function yV(bb) {
+           return Math.min(1, bb).toLocaleString(void 0, {
+             style: "percent",
+             maximumFractionDigits: 0
```

#### 166. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L8667-L8858` → after: `L4571-L4635`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R4571) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L4571-L4635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/112.js#L4571-L4635) · [Before (L8667-L8858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/112.js#L8667-L8858)

```diff
-         })]
-       })
-     }
- 
-     function tA(FF) {
-       let {
-         fallback: cF,
-         onGoToLine: IF
-       } = FF;
-       const {
-         t: KF
-       } = (0, EF.F)(), {
-         location: sF
-       } = cF;
-       return (0, rF.jsxs)("div", {
-         className: "CodeEditorEngineNotice",
- ... (176 more removed lines; see GitHub link above)
+         }
+ 
+         function WV(bb) {
+           let {
+             gameName: Lb,
+             gameAnalyticsId: Qb,
+             enabled: Vb,
+             playerTotalsState: Hb,
+             includesPlayersFromBeforeTracking: Sb,
+             setIncludesPlayersFromBeforeTracking: rb,
+             shape: mb,
+             setShape: Ab,
+             picks: Fb,
+             onPicksChange: wb,
+             openedEvent: Xb = null
+           } = bb;
+ ... (49 more added lines; see GitHub link above)
```

#### 167. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L8860-L8861` → after: `L4637-L4687`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R4637) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L4637-L4687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/112.js#L4637-L4687) · [Before (L8860-L8861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/112.js#L8860-L8861)

```diff
-               onClick: () => {
-                 uF() || sF(FF)
+               lb = (0, Yb.useMemo)((() => {
+                 const bb = ab.current.gameAnalyticsId === Lb ? ab.current.shown : new Map;
+                 return MV(rb, fb, bb)
+               }), [rb, fb, Lb]);
+             return (0, Yb.useEffect)((() => {
+               ab.current = {
+                 gameAnalyticsId: Lb,
+                 shown: lb
+               }
+             }), [Lb, lb]), {
+               shown: lb,
+               hasFailed: Ab === rb,
+               retry: () => {
+                 Fb(null)
+               }
+             }
+ ... (35 more added lines; see GitHub link above)
```

#### 168. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L8863-L8870` → after: `L4689-L4795`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R4689) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L4689-L4795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/112.js#L4689-L4795) · [Before (L8863-L8870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/112.js#L8863-L8870)

```diff
-               children: [AF && (0, rF.jsx)(BF.b, {
-                 name: "grip-dots-vertical",
-                 className: "PanelTabGrip"
-               }), (0, rF.jsx)(BF.b, {
-                 name: oF ? "pause" : NA[FF]
-               }), (0, rF.jsx)("span", {
-                 className: "PanelTabTitle",
-                 children: oF ? iF("codeEditorPanels:worldPaused") : cF
+               addAllLabel: kb("studioEventFlow:addAll"),
+               onAddAll: bb => {
+                 Ab((Lb => TV(Lb, bb.map(qV))))
+               },
+               lockedTo: Jb
+             }),
+             ob = kV(mb).length,
+             jb = mb.nodes.length >= VY,
+             Ib = (0, pb.jsxs)(pb.Fragment, {
+               children: [Mb, (0, pb.jsxs)(nL, {
+                 children: [jb && (0, pb.jsx)("div", {
+                   className: "SmallTextLight",
+                   children: kb("studioEventFlow:full", {
+                     maxNodes: VY
+                   })
+                 }), "done" === sb.status && sb.shape === mb && (0, pb.jsx)("div", {
+ ... (91 more added lines; see GitHub link above)
```

#### 169. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L8872-L8985` → after: `L4797-L4881`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R4797) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L4797-L4881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/112.js#L4797-L4881) · [Before (L8872-L8985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/112.js#L8872-L8985)

```diff
-             }), bF && (0, rF.jsx)("button", {
-               type: "button",
-               className: "PanelTabClose",
-               "aria-label": iF("codeEditorPanels:closeTab", {
-                 panel: cF
-               }),
-               onClick: bF,
-               children: (0, rF.jsx)(BF.b, {
-                 name: "xmark"
-               })
-             })]
-           }, FF)
-         }))
-       })
-     }
-     const EA = [
- ... (98 more removed lines; see GitHub link above)
+             }),
+             Eb = (0, Yb.useMemo)((() => {
+               const bb = (bb, Lb, Qb, Yb) => {
+                 const Vb = kb(Lb >= uV ? Yb : Qb, {
+                   players: Math.round(bb).toLocaleString()
+                 });
+                 return Lb < cV ? Vb : `${Vb} ${kb("studioEventFlow:uncertain",{error:yV(Lb)})}`
+               };
+               return {
+                 nodeValue: bb => {
+                   if (null === bb) return "\u2026";
+                   const Lb = ((bb, Lb) => `${Lb>=uV?"~":""}${(0,fb.N)(bb)}`)(bb.playerCount, bb.relativeError);
+                   return null === bb.medianFirstPlaytimeMs ? Lb : `${Lb} \xb7 ${(0,VL.p)(bb.medianFirstPlaytimeMs)}`
+                 },
+                 nodeTooltip: (Lb, Qb) => {
+                   if (null === Lb) return;
+ ... (69 more added lines; see GitHub link above)
```

#### 170. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L8987-L8999` → after: `L4883-L4986`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R4883) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L4883-L4986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/112.js#L4883-L4986) · [Before (L8987-L8999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/112.js#L8987-L8999)

```diff
-               })
-             }, KF(FF))
-           }))
-         })
-       })
-     }
-     const cu = 40,
-       Iu = {
-         left: [-1, 0],
-         right: [1, 0],
-         top: [0, -1],
-         bottom: [0, 1]
-       };
+               }), eb && (0, pb.jsxs)("div", {
+                 className: "SmallTextLight",
+                 children: [(0, pb.jsx)(Nb.b, {
+                   name: "triangle-exclamation"
+                 }), " ", kb("studioEventFlow:mixedEvents")]
+               }), Kb && (0, pb.jsxs)("div", {
+                 className: "SmallTextLight",
+                 children: [(0, pb.jsx)(Nb.b, {
+                   name: "triangle-exclamation"
+                 }), " ", kb("studioEventFlow:allGameCategoriesEvents")]
+               }), ab.hasFailed && (0, pb.jsxs)(pb.Fragment, {
+                 children: [(0, pb.jsxs)("div", {
+                   className: "SmallTextLight",
+                   children: [(0, pb.jsx)(Nb.b, {
+                     name: "triangle-exclamation"
+                   }), " ", kb("studioEventFlow:countsFailed")]
+ ... (88 more added lines; see GitHub link above)
```

#### 171. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L9001-L9046` → after: `L4988-L4994`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R4988) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L4988-L4994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/112.js#L4988-L4994) · [Before (L9001-L9046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/112.js#L9001-L9046)

```diff
-     function Ku(FF) {
-       return [FF.left + FF.width / 2, FF.top + FF.height / 2]
-     }
- 
-     function su(FF) {
-       const [cF, IF] = Ku(FF);
-       return {
-         left: cF - 70,
-         top: IF - 70,
-         width: 140,
-         height: 140
-       }
-     }
- 
-     function Au(FF, cF) {
-       const {
- ... (30 more removed lines; see GitHub link above)
+         function RV(bb) {
+           const Lb = Number(bb.toPrecision(3));
+           for (const [Qb, Yb, Vb] of vV)
+             if (Math.abs(Lb) >= Qb) return `${Number((Lb/Yb).toPrecision(3)).toLocaleString("en-GB")}${Vb}`;
+           return Lb.toLocaleString("en-GB", {
+             maximumSignificantDigits: 3
+           })
```

#### 172. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L9048-L9070` → after: `L4996-L5007`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R4996) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L4996-L5007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/112.js#L4996-L5007) · [Before (L9048-L9070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/112.js#L9048-L9070)

```diff
-       }
-       const sF = .3 * KF.height;
-       return {
-         left: KF.left,
-         top: "top" === FF ? KF.top : KF.top + KF.height - sF,
-         width: KF.width,
-         height: sF
-       }
-     }
- 
-     function iu(FF, cF, IF, KF) {
-       return XA(FF) ? IF.codeWidth + KF - cF.width < 280 : IF.code.height + KF - cF.height < 160
-     }
- 
-     function bu(FF, cF, IF) {
-       const [KF, sF] = Ku(cF), AF = FF.filter((FF => "worldView" !== FF));
- ... (7 more removed lines; see GitHub link above)
+ 
+         function dV(bb, Lb) {
+           return Lb >= 60 ? `${bb} min-${Lb/60} h` : `${bb}-${Lb} min`
+         }
+         const bH = QL.plays;
+ 
+         function LH(bb) {
+           return bb.toLocaleString("en-GB")
+         }
+ 
+         function QH(bb, Lb, Qb) {
+           return `${bb} / ${""===Lb?Qb:Lb}`
```

#### 173. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L9120` → after: `L5010-L5012`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R5010) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L5010-L5012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/112.js#L5010-L5012) · [Before (L9120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/112.js#L9120)

```diff
-             dock: VF
+             line: "StudioEventValuesSwatchLine",
+             band: "StudioStatsChartLegendSwatchComparisonBand",
+             dashed: "StudioStatsChartLegendSwatchComparison"
```

#### 174. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L9122-L9159` → after: `L5014-L5023`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R5014) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L5014-L5023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/112.js#L5014-L5023) · [Before (L9122-L9159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/112.js#L9122-L9159)

```diff
-           cF = KF.docks[VF],
-           IF = uF(VF) > 1 && cF ? Au(cF, XA(VF)) : uu(VF, KF),
-           iF = (0 === sF[VF].length ? iu(VF, IF, KF, oF(VF)) : GF(VF)) ? bu(AF, IF, KF) : null,
-           [bF, rF] = Iu[VF];
-         QF({
-           key: `edge-${VF}`,
-           kind: "edge",
-           arrow: VF,
-           x: SF[VF][0],
-           y: SF[VF][1],
-           place: FF,
-           preview: IF
-         }, iF), QF({
-           key: `compass-${VF}`,
-           kind: "compass",
-           arrow: VF,
- ... (22 more removed lines; see GitHub link above)
+           VH = 6;
+ 
+         function HH(bb, Lb) {
+           if (void 0 !== Lb) return (0, VL.B)(Lb, RV);
+           const Qb = bb.some((bb => bb < 0)),
+             Yb = bb.map((bb => ({
+               dateMs: 0,
+               value: Math.abs(bb)
+             })));
+           return (0, VL.C)(Yb, RV, !0) + (Qb ? VH : 0)
```

#### 175. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L9165-L9219` → after: `L5026-L5031`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R5026) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L5026-L5031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/112.js#L5026-L5031) · [Before (L9165-L9219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/112.js#L9165-L9219)

```diff
-     function ru(FF, cF, IF) {
-       var KF, sF;
-       return null !== (KF = null !== (sF = FF.find((FF => Math.abs(cF - FF.x) <= 20 && Math.abs(IF - FF.y) <= 20))) && void 0 !== sF ? sF : FF.find((FF => "tab" === FF.kind && (FF => {
-         let {
-           left: KF,
-           top: sF,
-           width: AF,
-           height: uF
-         } = FF;
-         return cF >= KF && cF <= KF + AF && IF >= sF && IF <= sF + uF
-       })(FF.preview)))) && void 0 !== KF ? KF : null
-     }
-     const Gu = {
-       left: {
-         name: "arrow-left"
-       },
- ... (39 more removed lines; see GitHub link above)
+         function SH(bb) {
+           let {
+             legend: Lb,
+             notes: Qb = [],
+             reading: Yb
+           } = bb;
```

#### 176. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L9221-L9234` → after: `L5033-L5050`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R5033) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L5033-L5050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/112.js#L5033-L5050) · [Before (L9221-L9234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/112.js#L9221-L9234)

```diff
-             className: pI()("PanelDockGuide", `PanelDockGuide-${FF.kind}`, {
-               Targeted: FF === AF
-             }),
-             style: uF({
-               left: FF.x - 20,
-               top: FF.y - 20,
-               width: cu,
-               height: cu
-             }),
-             children: [cF && (0, rF.jsx)(BF.b, {
-               name: cF.name,
-               flip: cF.flip
-             }), !cF && (0, rF.jsx)(BF.b, {
-               name: "layer-group"
+             className: "StudioEventValuesFooter",
+             children: [(Lb.length > 0 || Qb.length > 0) && (0, pb.jsxs)("div", {
+               className: "StudioStatsChartLegend SmallTextLight",
+               children: [Lb.map((bb => (0, pb.jsxs)("span", {
+                 className: "StudioStatsChartLegendEntry",
+                 children: [(0, pb.jsx)("span", {
+                   className: Sb()("StudioStatsChartLegendSwatch", YH[bb.kind]),
+                   style: {
+                     color: bb.colour
+                   }
+                 }), bb.label]
+               }, bb.label))), Qb.map((bb => (0, pb.jsx)("span", {
+                 className: "StudioEventValuesChartNote",
+                 children: bb
+               }, bb)))]
+             }), (0, pb.jsx)("div", {
+ ... (2 more added lines; see GitHub link above)
```

#### 177. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L9448-L9746` → after: `L5054-L5055`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R5054) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L5054-L5055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/112.js#L5054-L5055) · [Before (L9448-L9746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/112.js#L9448-L9746)

```diff
-       }(QF.values())), (0, sF.useLayoutEffect)((() => {
-         var FF;
-         YF.current = iF, null === (FF = zF.current) || void 0 === FF || FF.call(zF), zF.current = null
-       }), [iF]);
-       const [BF, JF] = (0, sF.useState)(null);
-       (0, sF.useEffect)((() => {
-         if (!BF) return;
-         const FF = setTimeout((() => {
-           JF(null)
-         }), 5e3);
-         return () => {
-           clearTimeout(FF)
-         }
-       }), [BF]);
-       const SF = (0, sF.useCallback)(((FF, cF) => {
-           JF({
- ... (283 more removed lines; see GitHub link above)
+ 
+         function rH(bb) {
```

#### 178. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L9748` → after: `L5057-L5058`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R5057) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L5057-L5058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/112.js#L5057-L5058) · [Before (L9748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/112.js#L9748)

```diff
-             onPublish: cF
+             title: Lb,
+             rows: Qb
```

#### 179. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L9750-L9763` → after: `L5060-L5068`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R5060) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L5060-L5068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/112.js#L5060-L5068) · [Before (L9750-L9763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/112.js#L9750-L9763)

```diff
-           return bs.NotificationProvider.showCustomPopup({
-             body: FF => (0, rF.jsx)(rs.f, {
-               className: "WinterGameJamPopup",
-               title: "winterGameJam:title",
-               subtitle: (0, rF.jsx)(xu, {}),
-               confirm: {
-                 text: "winterGameJam:publish",
-                 onClick: () => {
-                   FF(), cF()
-                 }
-               }
-             }),
-             unlockPointerKey: "winterGameJam",
-             middleScreenPopupContainerClassName: Es.b
+           return (0, pb.jsxs)("div", {
+             className: "StudioStatsChartTooltip",
+             children: [(0, pb.jsx)("div", {
+               className: "StudioStatsChartTooltipTitle SmallTextLight",
+               children: Lb
+             }), Qb.map(((bb, Lb) => (0, pb.jsx)("div", {
+               className: 0 === Lb ? "StudioStatsChartTooltipValue" : "StudioStatsChartTooltipSub SmallTextLight",
+               children: bb
+             }, Lb)))]
```

#### 180. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L9765-L9767` → after: `L5070-L5078`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R5070) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L5070-L5078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/112.js#L5070-L5078) · [Before (L9765-L9767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/112.js#L9765-L9767)

```diff
-         }({
-           onPublish: () => {
-             AF.current("Holiday")
+         }
+ 
+         function fH(bb) {
+           const {
+             t: Lb
+           } = (0, Gb.F)();
+           return {
+             short: bb.map((bb => TL(bb, !0))),
+             long: bb.map(((Qb, Yb) => (Lb => Lb === bb.length - 1)(Yb) ? Lb("Today, so far") : TL(Qb, !0)))
```

#### 181. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L9769-L9949` → after: `L5080-L5085`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R5080) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L5080-L5085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/112.js#L5080-L5085) · [Before (L9769-L9949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/112.js#L9769-L9949)

```diff
-         })
-       };
-       return (0, sF.useEffect)((() => {
-         const FF = () => {
-           !0 === PF.g.getItem(au) || qu.some((FF => null !== (0, Lu.m)(FF))) || bs.NotificationProvider.hasPopup() || uF()
-         };
-         let cF = setTimeout(FF, 0);
-         const IF = () => {
-             clearTimeout(cF), cF = setTimeout(FF, 0)
-           },
-           sF = (0, Lu.L)(IF),
-           AF = bs.NotificationProvider.subscribePopupChanges(IF);
-         return () => {
-           var FF;
-           clearTimeout(cF), sF(), AF(), null === (FF = KF.current) || void 0 === FF || FF.tearDownNotification()
-         }
- ... (165 more removed lines; see GitHub link above)
+         }
+         var mH = Qb(8228);
+ 
+         function AH(bb) {
+           return bb
+         }
```

#### 182. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L9951-L9993` → after: `L5087-L5089`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R5087) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L5087-L5089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/112.js#L5087-L5089) · [Before (L9951-L9993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/112.js#L9951-L9993)

```diff
-           rect: FF,
-           bufferSize: KF
-         };
-         var uF, iF;
-         null !== IF && (iF = AF, (uF = IF).rect.left === iF.rect.left && uF.rect.top === iF.rect.top && uF.rect.width === iF.rect.width && uF.rect.height === iF.rect.height && uF.bufferSize.width === iF.bufferSize.width && uF.bufferSize.height === iF.bufferSize.height) || (this.l … [truncated]
-       }
-       stop() {
-         null !== this.last && (this.last = null, this.apply(null))
-       }
-     }
- 
-     function hu(FF) {
-       const {
-         style: cF
-       } = document.documentElement;
-       for (const [IF, KF] of [
- ... (27 more removed lines; see GitHub link above)
+             toPlot: AH,
+             fromPlot: AH,
+             isLog: !1
```

#### 183. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L9995-L9999` → after: `L5091-L5101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R5091) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L5091-L5101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/112.js#L5091-L5101) · [Before (L9995-L9999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/112.js#L9995-L9999)

```diff
-           IF = () => {
-             const IF = cF ? oF.gameBridge.lookup("freeCameraPos", null) : null;
-             FF(uF.current, nu(null !== IF && void 0 !== IF ? IF : oF.gameBridge.lookup("localPos", null), !1));
-             const KF = oF.gameBridge.lookup("targetedBlockPos", null);
-             FF(iF.current, KF ? nu(KF, !0) : "-")
+           wH = Array.from({
+             length: 13
+           }, ((bb, Lb) => 0 === Lb ? 0 : 10 ** (Lb - 1)));
+         const XH = .25,
+           GH = .5,
+           TH = 5,
+           kH = {
+             top: 8,
+             right: 16,
+             bottom: 0,
+             left: 0
```

#### 184. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L10001-L10020` → after: `L5103-L5112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R5103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L5103-L5112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/112.js#L5103-L5112) · [Before (L10001-L10020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/112.js#L10001-L10020)

```diff
-         return IF(), (0, Ou.S)(IF)
-       }), [cF]), (0, rF.jsxs)("div", {
-         className: "WorldPanelCoordinates",
-         children: [(0, rF.jsx)("span", {
-           className: "WorldPanelCoordsLabel",
-           children: AF(cF ? "codeEditorWorld:camera" : "codeEditorWorld:position")
-         }), (0, rF.jsx)("span", {
-           ref: uF
-         }), (0, rF.jsx)("span", {
-           className: "WorldPanelCoordsLabel",
-           children: AF("codeEditorWorld:lookingAt")
-         }), (0, rF.jsx)("span", {
-           ref: iF,
-           hidden: IF
-         }), IF && (0, rF.jsxs)(rF.Fragment, {
-           children: [(0, rF.jsx)("span", {
- ... (4 more removed lines; see GitHub link above)
+ 
+         function iH(bb) {
+           const {
+             t: Lb
+           } = (0, Gb.F)();
+           return Qb => bb ? [Lb("studioEventValues:tooltipPlayersOnly", {
+             players: LH(Qb.playerCount)
+           })] : [Lb("studioEventValues:tooltipPlayers", {
+             values: LH(Qb.count),
+             players: LH(Qb.playerCount)
```

#### 185. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L10206-L10465` → after: `L5115-L5118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R5115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L5115-L5118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/112.js#L5115-L5118) · [Before (L10206-L10465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/112.js#L10206-L10465)

```diff
-       }(), CF = (0, bF.e)("hideCoordinates"), xF = (0, DF.h)("localPlayerAlive"), aF = !xF || SF;
-       (0, sF.useEffect)((() => {
-         xF || JF()
-       }), [xF, JF]), (0, sF.useEffect)((() => {
-         !aF && AF && IF || RF(!1)
-       }), [aF, AF, IF, RF]);
-       const qF = LF.on ? QF.m : QF.e,
-         PF = tF ? QF.m : QF.e;
-       return (0, rF.jsxs)("div", {
-         className: "WorldPanel",
-         children: [(0, rF.jsxs)("div", {
-           className: "WorldPanelHeader",
-           "data-panel-drag": !0,
-           children: [(0, rF.jsx)("span", {
-             className: "WorldPanelTitle",
-             children: uF("codeEditorWorld:title")
- ... (244 more removed lines; see GitHub link above)
+ 
+         function aH(bb, Lb) {
+           return [Lb, bb("Median"), bb("25th percentile"), bb("75th percentile")]
+         }
```

#### 186. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L10468-L10656` → after: `L5121-L5140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R5121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L5121-L5140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/112.js#L5121-L5140) · [Before (L10468-L10656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/112.js#L10468-L10656)

```diff
-           tF(FF), clearTimeout(Cc.current), Cc.current = setTimeout((() => {
-             tF({
-               message: null,
-               type: null
-             })
-           }), 3e3)
-         }
-         const fI = (0, sF.useCallback)((function() {
-             let FF = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
-             sI.current && AI.current && (oF.gameBridge.send("sendCodeCollab", {
-               rA: ys.d.Leave,
-               GA: (0, ys.r)(AI.current),
-               Xr: !!FF || null
-             }), sI.current = !1, AI.current = null), Hc(null)
-           }), []),
-           MI = (0, sF.useCallback)((FF => {
- ... (173 more removed lines; see GitHub link above)
+           var Lb, Qb, Yb;
+           return [null !== (Lb = null === bb || void 0 === bb ? void 0 : bb.median) && void 0 !== Lb ? Lb : null, null !== (Qb = null === bb || void 0 === bb ? void 0 : bb.p25) && void 0 !== Qb ? Qb : null, null !== (Yb = null === bb || void 0 === bb ? void 0 : bb.p75) && void 0  … [truncated]
+         }
+ 
+         function NH(bb) {
+           const Lb = bb.flatMap((bb => null === bb.point ? [] : [bb.point]));
+           return function(bb, Lb) {
+             var Qb, Yb;
+             const Vb = Math.min(...Lb),
+               Hb = Math.max(...Lb);
+             if (Vb < 0 || Math.max(...bb) < 30 * Math.max(1, Math.min(...bb))) return FH;
+             const Sb = bb => Math.log10(1 + bb),
+               rb = null !== (Qb = [...wH].reverse().find((bb => bb <= Vb))) && void 0 !== Qb ? Qb : 0,
+               fb = null !== (Yb = wH.find((bb => bb >= Hb))) && void 0 !== Yb ? Yb : Hb;
+             return {
+               toPlot: Sb,
+ ... (4 more added lines; see GitHub link above)
```

#### 187. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L10658-L10659` → after: `L5142-L5145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R5142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L5142-L5145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/112.js#L5142-L5145) · [Before (L10658-L10659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/112.js#L10658-L10659)

```diff
-           }), [Jc, GF]);
-         (0, MF.e)("EditLobbyCode", (FF => {
+           }(Lb.map((bb => bb.median)), Lb.flatMap((bb => [bb.p25, bb.p75])))
+         }
+ 
+         function sH(bb) {
```

#### 188. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L10662-L10663` → after: `L5148-L5150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R5148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L5148-L5150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/112.js#L5148-L5150) · [Before (L10662-L10663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/112.js#L10662-L10663)

```diff
-             pos: IF,
-             source: KF
+             points: Qb,
+             scale: Yb,
+             partialLabel: Vb
```

#### 189. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L10665-L10668` → after: `L5152-L5175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R5152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L5152-L5175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/112.js#L5152-L5175) · [Before (L10665-L10668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/112.js#L10665-L10668)

```diff
-           qF.featureFlags.canSeePlayerWrittenText && GF && (fI(), JF(IF), kF.current = "", Uc({
-             [Xs.j]: ""
-           }), dc(null), vc(Xs.j), cI(null), KI(null), kI.current = null, QI.current = null, null === (cF = SI.current) || void 0 === cF || cF.stopContinuousSync(), AF(), Gi(KF, "lobbyCodeEditor"), MI(Xs.j))
-         })), (0, MF.e)("EditCodeBlock", (FF => {
+           const {
+             t: Hb
+           } = (0, Gb.F)(), Sb = [{
+             label: Hb("Median"),
+             kind: "line",
+             colour: bH
+           }, {
+             label: Hb("Middle half"),
+             kind: "band",
+             colour: bH
+           }];
+           void 0 !== Vb && null !== (null === (Lb = Qb[Qb.length - 1]) || void 0 === Lb ? void 0 : Lb.point) && Sb.push({
+             label: Vb,
+             kind: "dashed",
+             colour: bH
+           });
+ ... (8 more added lines; see GitHub link above)
```

#### 190. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L10670-L10672` → after: `L5177-L5180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R5177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L5177-L5180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/112.js#L5177-L5180) · [Before (L10670-L10672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/112.js#L10670-L10672)

```diff
-             pos: cF,
-             canChangePos: IF,
-             source: sF
+             points: Qb,
+             scale: Yb,
+             isLastPartial: Vb = !1,
+             labelEvery: Hb
```

#### 191. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L10674-L10703` → after: `L5182-L5198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R5182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L5182-L5198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/112.js#L5182-L5198) · [Before (L10674-L10703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/112.js#L10674-L10703)

```diff
-           if (qF.featureFlags.canSeePlayerWrittenText && !GF)
-             if (fI(), null !== cF && (cF = [...cF]), JF(cF), SF.current = IF, null !== cF) {
-               kF.current = "", Gc(""), AF(), Gi(sF, "codeEditor");
-               const FF = {
-                   kind: "codeBlock",
-                   pos: cF
-                 },
-                 KF = (0, ys.r)(FF);
-               kc.current !== KF && (kc.current = KF, Ac([]), oc(uc)), zc((0, si.d)(KF, [cF[0], cF[1], cF[2]], !!IF)), AI.current = FF, oF.gameBridge.send("sendCodeCollab", {
-                 rA: ys.d.Join,
-                 GA: (0, ys.r)(FF)
-               }), sI.current = !0
-             } else KF && iF()
-         })), (0, MF.e)("codeCollabRejoin", (FF => {
-           const cF = AI.current ? (0, ys.r)(AI.current) : null;
-           cF && FF.docKey === cF && (kF.current = FF.doc, GF || Gc(FF.doc), Hc((cF => cF ? {
- ... (14 more removed lines; see GitHub link above)
+           const {
+             t: Sb
+           } = (0, Gb.F)(), rb = Qb.length - 1, fb = Qb.map(((bb, Lb) => {
+             const {
+               point: Qb
+             } = bb, Hb = null === Qb ? null : Yb.toPlot(Qb.median), Sb = null === Qb ? null : [Yb.toPlot(Qb.p25), Yb.toPlot(Qb.p75)], fb = null === Hb || null === Sb ? null : [Hb - Sb[0], Sb[1] - Hb], mb = Vb && Lb === rb;
+             return {
+               index: Lb,
+               label: bb.label,
+               tooltipTitle: bb.tooltipTitle,
+               tooltipNotes: bb.tooltipNotes,
+               point: Qb,
+               median: Hb,
+               band: Sb,
+               whisker: mb ? null : fb,
+               partialWhisker: mb ? fb : null,
+ ... (1 more added lines; see GitHub link above)
```

#### 192. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L10705-L10713` → after: `L5200-L5234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R5200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L5200-L5234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/112.js#L5200-L5234) · [Before (L10705-L10713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/112.js#L10705-L10713)

```diff
-             return
-           }
-           if (FF.type === ys.e.EngineSettings && GF) return void dc(SA(FF.engineSettings));
-           const sF = FF.type === ys.e.Joined ? (0, ys.i)(FF.docKey) : null,
-             AF = GF && "lobby" === (null === (cF = AI.current) || void 0 === cF ? void 0 : cF.kind) && (0, ls.h)(AI.current.path) && "lobby" === (null === sF || void 0 === sF ? void 0 : sF.kind) && (0, ls.h)(sF.path);
-           if (!IF || FF.docKey === IF || AF)
-             if (FF.type !== ys.e.ForceClose) {
-               if (KF)
-                 if (FF.type === ys.e.Joined) {
+           })), mb = fb.findLastIndex((bb => null !== bb.median && !bb.isPartial)), Ab = bb => !bb.isPartial, Fb = bb => bb.isPartial || bb.index === mb;
+           return (0, pb.jsx)(ub.b, {
+             width: "100%",
+             height: "100%",
+             children: (0, pb.jsxs)(cb.d, {
+               data: fb,
+               margin: kH,
+               children: [(0, pb.jsx)(yb.d, {
+                 stroke: QL.grid,
+                 strokeOpacity: .3,
+                 strokeDasharray: "3 3",
+                 vertical: !1
+               }), (0, pb.jsx)(Wb.c, {
+                 dataKey: "label",
+                 stroke: QL.axis,
+                 pF: {
+ ... (19 more added lines; see GitHub link above)
```

#### 193. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L10715-L10732` → after: `L5236-L5329`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R5236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L5236-L5329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/112.js#L5236-L5329) · [Before (L10715-L10732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/112.js#L10715-L10732)

```diff
-                   const rF = JSON.parse(FF.peers),
-                     QF = FF.existingCursors ? JSON.parse(FF.existingCursors) : [],
-                     BF = (0, hs.e)(),
-                     JF = kA(),
-                     {
-                       gsUrl: SF,
-                       gameNameWithVariation: VF,
-                       lobbyName: RF
-                     } = JF,
-                     pF = null !== (uF = (0, ys.i)(FF.docKey)) && void 0 !== uF ? uF : AI.current;
-                   pF && (AI.current = pF, "lobby" === pF.kind && (vc(pF.path), uI.current = pF.path));
-                   const fF = pF || (GF ? {
-                     kind: "lobby",
-                     path: uI.current
-                   } : {
-                     kind: "codeBlock",
- ... (2 more removed lines; see GitHub link above)
+                   let {
+                     active: Qb,
+                     payload: Yb
+                   } = bb;
+                   const Vb = null === Yb || void 0 === Yb || null === (Lb = Yb[0]) || void 0 === Lb ? void 0 : Lb.payload;
+                   return Qb && void 0 !== Vb && null !== Vb.point ? (0, pb.jsx)(rH, {
+                     title: Vb.tooltipTitle,
+                     rows: [Sb("studioEventValues:tooltipMedian", {
+                       median: RV(Vb.point.median)
+                     }), Sb("studioEventValues:tooltipMiddleHalf", {
+                       from: RV(Vb.point.p25),
+                       to: RV(Vb.point.p75)
+                     }), ...Vb.tooltipNotes]
+                   }) : null
+                 }
+               }), (0, pb.jsx)(Zb.c, {
+ ... (78 more added lines; see GitHub link above)
```

#### 194. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L10734-L10807` → after: `L5331-L5358`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R5331) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L5331-L5358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/112.js#L5331-L5358) · [Before (L10734-L10807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/112.js#L10734-L10807)

```diff
-                   function MF(cF) {
-                     var IF, KF;
-                     if (cF.schematicId && nc(cF.schematicId), !sI.current) return;
-                     const sF = null !== (IF = cF.code) && void 0 !== IF ? IF : "",
-                       AF = null !== (KF = cF.collabVersion) && void 0 !== KF ? KF : 0;
-                     kF.current = sF, GF || Gc(sF), GF && cF.files ? Uc(cF.files) : GF && Uc((FF => ({
-                       ...FF,
-                       [uI.current]: sF
-                     })));
-                     const uF = {
-                       doc: sF,
-                       version: AF,
-                       clientID: BF,
-                       docKey: fF,
-                       peers: rF,
-                       editorCount: FF.editorCount,
- ... (58 more removed lines; see GitHub link above)
+         function PH(bb) {
+           let {
+             stats: Lb,
+             eventLabel: Qb,
+             isPerPlayer: Vb,
+             includesPlayersFromBeforeTracking: Hb,
+             setIncludesPlayersFromBeforeTracking: Sb
+           } = bb;
+           const {
+             t: rb
+           } = (0, Gb.F)(), [fb, mb] = (0, Yb.useState)("minute"), Ab = iH(Vb), {
+             stepMinutes: Fb
+           } = Bb[fb], wb = (Hb ? Lb.byPlaytimeIncludingPlayersFromBeforeTracking : Lb.byPlaytime)[fb], Xb = wb.map(((bb, Lb) => dV(Lb * Fb, (Lb + 1) * Fb))), Tb = wb.map(((bb, Lb) => ({
+             label: Lb * Fb + " min",
+             tooltipTitle: Xb[Lb],
+             point: bb,
+ ... (12 more added lines; see GitHub link above)
```

#### 195. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L10809-L10841` → after: `L5360-L5369`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R5360) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L5360-L5369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/112.js#L5360-L5369) · [Before (L10809-L10841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/112.js#L10809-L10841)

```diff
-         })), (0, MF.e)("WorldLinkedSchematic", (FF => {
-           nc(FF)
-         })), (0, MF.e)("refetchCode", (() => {
-           qF.featureFlags.canSeePlayerWrittenText && KF && sI.current && (Jc || (fI(), GF ? YF.k.YG("EditLobbyCode", {
-             pos: zF
-           }) : YF.k.YG("EditCodeBlock", {
-             pos: zF,
-             canChangePos: SF.current
-           })))
-         }));
-         const HI = (0, sF.useCallback)((() => {
-             KF && (yF(!1), window.open("/docs", "_blank", "popup=yes,width=1200,height=800"))
-           }), [KF]),
-           OI = (0, sF.useCallback)((() => {
-             yF(!1)
-           }), []);
- ... (17 more removed lines; see GitHub link above)
+           }(wb);
+           let sb = rb("Too few players in each band of playtime to compare them yet.");
+           if (null !== Nb) {
+             const [bb, Lb] = [wb[Nb.first], wb[Nb.last]];
+             null !== bb && null !== Lb && (sb = rb("studioEventValues:playtime", {
+               from: RV(bb.median),
+               fromBand: Xb[Nb.first],
+               to: RV(Lb.median),
+               toBand: Xb[Nb.last]
+             }))
```

#### 196. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L10843-L10931` → after: `L5371-L5420`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R5371) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L5371-L5420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/112.js#L5371-L5420) · [Before (L10843-L10931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/112.js#L10843-L10931)

```diff
-         }), [KF]), (0, sF.useEffect)((() => {
-           (0, Lu.F)("exportButton", !!Sc)
-         }), [Sc]);
-         const {
-           t: hI
-         } = (0, EF.F)(), mI = !Fc && uc > bc, nI = mI ? QF.J : QF.z, ZI = (0, sF.useCallback)(((FF, cF) => {
-           YF.k.YG("CodeEditorGoToLine", {
-             path: FF,
-             line: cF
-           }), CI(FF)
-         }), [CI]), jI = (0, sF.useCallback)((FF => {
-           tI.current = FF
-         }), []), NI = function(FF, cF) {
-           const [IF, KF] = (0, sF.useState)(null);
-           return (0, sF.useEffect)((() => {
-             if (!cF) return void KF(null);
- ... (73 more removed lines; see GitHub link above)
+           const xb = {
+             fileNameParts: [rb("As players play on"), Qb, rb(Vb ? "Per player" : "Overall"), rb("minute" === fb ? "20 min" : "1 hour")],
+             getTable: () => [aH(rb, rb("Playtime (min)")), ...wb.map(((bb, Lb) => [Lb * Fb, ...lH(bb)]))]
+           };
+           return (0, pb.jsx)(pL, {
+             title: rb("As players play on"),
+             hoverInfo: rb(Vb ? "The median of players' latest values by how long they had played your game in all when they got it, with the middle half shaded. Only players who stay reach the later bands, so those come from fewer, keener players." : "The median for players by ho … [truncated]
+             status: "ready",
+             hasData: wb.some((bb => null !== bb)),
+             csvExport: xb,
+             className: "StudioEventValuesChart",
+             headerActions: (0, pb.jsxs)(pb.Fragment, {
+               children: [(0, pb.jsx)(lb.ab, {
+                 active: "minute" === fb,
+                 onClick: () => {
+                   mb("minute")
+ ... (34 more added lines; see GitHub link above)
```

#### 197. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L10933-L11129` → after: `L5422-L5450`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R5422) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L5422-L5450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/112.js#L5422-L5450) · [Before (L10933-L11129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/112.js#L10933-L11129)

```diff
-           },
-           deleteFile: FF => {
-             LI(FF)
-           },
-           waitForLobbyPath: (FF, cF, IF) => VI.current.waitForLobbyPath(FF, cF, IF),
-           pullLobbyFiles: () => VI.current.pullLobbyFiles(),
-           setMessage: (FF, cF) => {
-             RI({
-               message: FF,
-               type: cF
-             })
-           },
-           onUnlinked: () => {
-             zI(!1)
-           },
-           t: FF => VI.current.t(FF),
- ... (181 more removed lines; see GitHub link above)
+           })
+         }
+ 
+         function gH(bb) {
+           return Number(bb.toPrecision(12))
+         }
+ 
+         function JH(bb, Lb) {
+           const Qb = [];
+           for (let Yb = Math.floor(Math.log10(bb)); Yb <= Math.ceil(Math.log10(Lb)); Yb++)
+             for (const bb of [1, 2, 5]) Qb.push(gH(bb * 10 ** Yb));
+           return Qb
+         }
+ 
+         function eH(bb) {
+           let Lb = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
+ ... (13 more added lines; see GitHub link above)
```

#### 198. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L11131` → after: `L5452-L5455`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R5452) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L5452-L5455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/112.js#L5452-L5455) · [Before (L11131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/112.js#L11131)

```diff
-             content: cF
+             gameAnalyticsId: Qb,
+             selection: Yb,
+             eventLabel: Vb,
+             isPerPlayer: Hb
```

#### 199. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L11133-L11169` → after: `L5457-L5475`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R5457) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L5457-L5475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/112.js#L5457-L5475) · [Before (L11133-L11169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/112.js#L11133-L11169)

```diff
-           if (!GF && null === kc.current) return;
-           const IF = Array.isArray(cF) ? cF : [cF],
-             KF = IF.some((FF => {
-               var cF;
-               return (null === FF || void 0 === FF || null === (cF = FF.style) || void 0 === cF ? void 0 : cF.color) === eF.M.redUiText
-             })),
-             sF = IF.map((FF => {
-               var cF;
-               const IF = null !== (cF = null === FF || void 0 === FF ? void 0 : FF.str) && void 0 !== cF ? cF : FF;
-               return "string" === typeof IF ? IF : ""
-             })).join("");
-           KF && /world code|error/i.test(sF) && (Ac((FF => [...FF, sF].slice(-10))), ic((FF => FF + 1)), (0, Ki.g)(sF))
-         })), (0, sF.useEffect)((() => {
-           if (!KF || !GF || !BI) return;
-           let FF = !1;
-           return (async (cF, IF) => {
- ... (21 more removed lines; see GitHub link above)
+           const {
+             t: Sb
+           } = (0, Gb.F)(), {
+             userContext: rb,
+             isUserContextUpdating: fb
+           } = (0, Tb.e)(), mb = Hb ? "latest" : "total", Ab = vQ((() => Cb.b.getGameEventValueSpread(rb, {
+             gameAnalyticsId: Qb,
+             gameCategoryId: Yb.gameCategory,
+             eventType: Yb.eventType,
+             eventValue: Yb.eventValue,
+             measure: mb
+           })), [Qb, Yb.gameCategory, Yb.eventType, Yb.eventValue, mb], !fb, "Failed to load game event value spread"), Fb = "loaded" === Ab.status ? Ab.data : null, wb = (null !== (Lb = null === Fb || void 0 === Fb ? void 0 : Fb.bins) && void 0 !== Lb ? Lb : []).map(((bb, Lb) =>  … [truncated]
+             let Qb = `${RV(bb.from)} \u2013 ${RV(bb.to)}`;
+             return bb.isTop ? Qb = Sb("studioEventValues:spreadOver", {
+               value: RV(bb.from)
+             }) : bb.from === bb.to && (Qb = RV(bb.from)), {
+ ... (3 more added lines; see GitHub link above)
```

#### 200. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L11171-L11220` → after: `L5477-L5508`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R5477) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L5477-L5508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/112.js#L5477-L5508) · [Before (L11171-L11220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/112.js#L11171-L11220)

```diff
-           }), [BI, hI]),
-           tK = (0, sF.useCallback)((async () => {
-             SI.current && await SI.current.unlinkFolder()
-           }), []),
-           RK = (0, sF.useCallback)((() => {
-             BI ? YI ? tK() : VK() : bs.NotificationProvider.showAlertPopup({
-               title: "codeEditor:directorySyncUnsupported",
-               subtitle: "codeEditor:directorySyncUnsupportedBody",
-               confirmText: "general:ok",
-               middleScreenPopupContainerClassName: Es.b
-             })
-           }), [BI, YI, VK, tK]),
-           pK = {
-             chat: lF && nF,
-             worldView: "hidden" !== oK,
-             docs: XF,
- ... (34 more removed lines; see GitHub link above)
+           })), Xb = wb.find((bb => bb.isTop)), kb = function(bb) {
+             const Lb = bb <= 4 ? 1 : eH(bb / 4);
+             return Array.from({
+               length: Math.ceil(bb / Lb) + 1
+             }, ((bb, Qb) => Qb * Lb))
+           }(Math.max(0, ...wb.map((bb => bb.players))));
+           let ib = "";
+           null !== Fb && 1 === Fb.playerCount ? ib = Sb(Hb ? "studioEventValues:spreadOnePlayerLatest" : "studioEventValues:spreadOnePlayerTotal", {
+             event: Vb,
+             value: RV(Fb.median)
+           }) : null !== Fb && (ib = Sb(Hb ? "studioEventValues:spreadLatest" : "studioEventValues:spreadTotal", {
+             players: LH(Fb.playerCount),
+             event: Vb,
+             median: RV(Fb.median),
+             p90: RV(Fb.p90)
+           })), void 0 !== Xb && (ib += ` ${Sb("studioEventValues:spreadTop",{from:RV(Xb.from),to:RV(Xb.to)})}`);
+ ... (16 more added lines; see GitHub link above)
```

#### 201. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L11222-L11280` → after: `L5510-L5592`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R5510) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L5510-L5592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/112.js#L5510-L5592) · [Before (L11222-L11280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/112.js#L11222-L11280)

```diff
-             children: (0, rF.jsx)(ii, {
-               target: Qc,
-               chatKey: `${Xc.gameNameWithVariation}/${Xc.lobbyName}/aiHelper`,
-               historyKey: `${Xc.gameNameWithVariation}/${Xc.lobbyName}/${Qc.key}`,
-               schematicId: hc,
-               files: Qc.codeBlock ? WI : Oc,
-               activePath: Qc.codeBlock ? Ii.d : Wc,
-               canEdit: !!Jc && (Qc.codeBlock ? !!SF.current : !FI),
-               isLoaded: null !== lc,
-               errors: sc,
-               errorCount: uc,
-               applyFiles: Qc.codeBlock ? EI : wI,
-               submit: FK,
-               testRun: cK,
-               close: IK,
-               goToLine: Qc.codeBlock ? vI : ZI,
- ... (43 more removed lines; see GitHub link above)
+             children: null !== Fb && (0, pb.jsx)(ub.b, {
+               width: "100%",
+               height: "100%",
+               children: (0, pb.jsxs)(db.b, {
+                 data: wb,
+                 margin: {
+                   top: 18,
+                   right: 8,
+                   bottom: 0,
+                   left: 0
+                 },
+                 barCategoryGap: "8%",
+                 children: [(0, pb.jsx)(yb.d, {
+                   stroke: QL.grid,
+                   strokeOpacity: .3,
+                   strokeDasharray: "3 3",
+ ... (67 more added lines; see GitHub link above)
```

#### 202. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L11282-L11308` → after: `L5594-L5667`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R5594) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L5594-L5667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/112.js#L5594-L5667) · [Before (L11282-L11308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/112.js#L11282-L11308)

```diff
-               })]
-             }),
-             enabled: !!Jc && GF
-           }), (0, rF.jsx)("div", {
-             className: "CodeEditorTitle",
-             children: GF ? "World Code" : "Code Block"
-           }), (0, rF.jsxs)("div", {
-             className: "CodeEditorTopBar",
-             children: [(0, rF.jsxs)("div", {
-               className: "CodeEditorTopLeft",
-               children: [(0, rF.jsx)(NF.h, {
-                 tooltipInner: hI(Sc ? "codeEditor:exportTooltip" : "codeEditor:exportOwnerOnly"),
-                 delayShow: Sc ? void 0 : 0,
-                 hideTooltip: "exportButton" === Vc,
-                 children: (0, rF.jsx)(Du.g, {
-                   tutorial: "welcome",
- ... (11 more removed lines; see GitHub link above)
+               })
+             })
+           })
+         }
+         const MH = 1.5;
+ 
+         function oH(bb, Lb) {
+           const Qb = hb(bb.summary, Lb),
+             Yb = nV(bb.summary, Lb),
+             Vb = [];
+           Qb.playerCount < DV && Vb.push({
+             kind: "fewPlayers",
+             players: Qb.playerCount
+           }), Qb.max > Yb.above && Vb.push({
+             kind: "biggest",
+             biggest: Qb.max,
+ ... (58 more added lines; see GitHub link above)
```

#### 203. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L11310-L11346` → after: `L5669-L5687`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R5669) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L5669-L5687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/112.js#L5669-L5687) · [Before (L11310-L11346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/112.js#L11310-L11346)

```diff
-                 })
-               }), Sc && Date.now() < Date.UTC(2027, 0, 1) && (0, rF.jsx)(Pu, {
-                 onExport: dI
-               }), (0, rF.jsx)(Fi, {
-                 NG: oK,
-                 setWorld: rK,
-                 toggleWorld: GK,
-                 aiShown: YK,
-                 closeAi: IK
-               })]
-             }), (0, rF.jsxs)("div", {
-               className: "CodeEditorTopRight",
-               children: [Jc && (0, rF.jsx)(NF.h, {
-                 tooltipInner: hI("codeEditor:helpTooltip"),
-                 hideTooltip: "helpButton" === Vc,
-                 children: (0, rF.jsx)(Du.g, {
- ... (21 more removed lines; see GitHub link above)
+                 }
+               }, (0, pb.jsx)(Nb.b, {
+                 name: "triangle-exclamation"
+               }), function(bb, Lb, Qb) {
+                 switch (bb.kind) {
+                   case "fewPlayers":
+                     return 1 === bb.players ? Qb("studioEventValues:flagOnePlayer", {
+                       event: Lb
+                     }) : Qb("studioEventValues:flagFewPlayers", {
+                       event: Lb,
+                       players: LH(bb.players)
+                     });
+                   case "biggest":
+                     return Qb("studioEventValues:flagBiggest", {
+                       event: Lb
+                     });
+ ... (3 more added lines; see GitHub link above)
```

#### 204. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L11348-L11376` → after: `L5689-L5774`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R5689) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L5689-L5774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/112.js#L5689-L5774) · [Before (L11348-L11376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/112.js#L11348-L11376)

```diff
-                   })
-                 })
-               }), (0, rF.jsx)(NF.h, {
-                 tooltipInner: hI("codeEditor:closeTooltip"),
-                 children: (0, rF.jsx)("div", {
-                   className: "CodeEditorCloseButtonClickZone",
-                   onClick: () => {
-                     PI()
-                   },
-                   children: (0, rF.jsx)(QF.j, {
-                     className: "CodeEditorCloseButton"
-                   })
-                 })
-               })]
-             })]
-           }), (0, rF.jsx)(Us, {
- ... (13 more removed lines; see GitHub link above)
+                 }
+               }(fb, mb, rb))
+             }))]
+           })
+         }
+ 
+         function IH(bb, Lb) {
+           switch (bb.kind) {
+             case "fewPlayers":
+               return 1 === bb.players ? Lb("studioEventValues:fewPlayersOne") : Lb("studioEventValues:fewPlayers", {
+                 players: LH(bb.players)
+               });
+             case "biggest":
+               return Lb("studioEventValues:biggestFarOut", {
+                 biggest: RV(bb.biggest),
+                 p95: RV(bb.p95)
+ ... (70 more added lines; see GitHub link above)
```

#### 205. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L11378-L11380` → after: `L5776-L5781`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R5776) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L5776-L5781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/112.js#L5776-L5781) · [Before (L11378-L11380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/112.js#L11378-L11380)

```diff
-                 worldView: pK.worldView && {
-                   content: aK,
-                   close: kK
+                 interval: "preserveStartEnd",
+                 minTickGap: 6
+               }), (0, pb.jsx)(Db.c, {
+                 stroke: QL.axis,
+                 pF: {
+                   fontSize: 11
```

#### 206. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L11382-L11384` → after: `L5783-L5788`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R5783) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L5783-L5788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/112.js#L5783-L5788) · [Before (L11382-L11384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/112.js#L11382-L11384)

```diff
-                 docs: pK.docs && {
-                   content: qK,
-                   close: uK ? void 0 : OI
+                 tickFormatter: bb => RV(bb),
+                 width: HH(Qb)
+               }), (0, pb.jsx)(Ub.b, {
+                 cursor: {
+                   stroke: QL.axis,
+                   strokeDasharray: "3 3"
```

#### 207. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L11386-L11388` → after: `L5790-L5800`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R5790) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L5790-L5800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/112.js#L5790-L5800) · [Before (L11386-L11388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/112.js#L11386-L11388)

```diff
-                 ai: pK.ai && {
-                   content: PK,
-                   close: iK ? void 0 : IK
+                 content: bb => {
+                   var Lb;
+                   let {
+                     active: Qb,
+                     payload: Yb
+                   } = bb;
+                   const Vb = null === Yb || void 0 === Yb || null === (Lb = Yb[0]) || void 0 === Lb ? void 0 : Lb.payload;
+                   return Qb && void 0 !== Vb && null !== Vb.total ? (0, pb.jsx)(rH, {
+                     title: Vb.tooltipTitle,
+                     rows: [RV(Vb.total), ...Vb.tooltipNotes]
+                   }) : null
```

#### 208. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L11390-L11437` → after: `L5802-L5819`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R5802) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L5802-L5819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/112.js#L5802-L5819) · [Before (L11390-L11437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/112.js#L11390-L11437)

```diff
-               },
-               worldExpanded: "expanded" === oK,
-               children: [GF && (0, rF.jsx)(gs, {
-                 schematics: Nc.assets,
-                 onManageSchematic: FF => {
-                   Jc && bs.NotificationProvider.showCustomPopup({
-                     body: cF => (0, rF.jsx)(JA, {
-                       initialPath: FF,
-                       onChanged: gc,
-                       onClose: cF
-                     }),
-                     unlockPointerKey: "worldCodeSchematics",
-                     middleScreenPopupContainerClassName: Es.b
-                   })
-                 },
-                 files: Oc,
- ... (32 more removed lines; see GitHub link above)
+               }), (0, pb.jsx)(nb.d, {
+                 dataKey: "todayTotal",
+                 stroke: bH,
+                 strokeOpacity: GH,
+                 strokeWidth: 2,
+                 strokeDasharray: "4 4",
+                 dot: OH,
+                 activeDot: !1,
+                 connectNulls: !0,
+                 isAnimationActive: !1
+               }), (0, pb.jsx)(nb.d, {
+                 dataKey: "solidTotal",
+                 stroke: bH,
+                 strokeWidth: 2,
+                 dot: {
+                   r: 3,
+ ... (2 more added lines; see GitHub link above)
```

#### 209. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L11439-L11452` → after: `L5821-L5823`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R5821) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L5821-L5823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/112.js#L5821-L5823) · [Before (L11439-L11452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/112.js#L11439-L11452)

```diff
-                 onRenameFolder: (FF, cF) => {
-                   const [IF] = (0, ls.o)([uI.current], FF, cF);
-                   IF && (QI.current = {
-                     fromPath: IF[0],
-                     toPath: IF[1]
-                   }, vc(IF[1])), oF.gameBridge.send("sendCodeCollab", {
-                     rA: ys.d.RenameFolder,
-                     GA: (0, ys.r)({
-                       kind: "lobby",
-                       path: uI.current
-                     }),
-                     yr: FF,
-                     lr: cF
-                   })
+                 activeDot: {
+                   r: 4,
+                   strokeWidth: 0
```

#### 210. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L11454-L11485` → after: `L5825-L5826`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R5825) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L5825-L5826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/112.js#L5825-L5826) · [Before (L11454-L11485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/112.js#L11454-L11485)

```diff
-                 onDelete: LI
-               }), (0, rF.jsx)(sF.Suspense, {
-                 fallback: (0, rF.jsx)("div", {
-                   className: "CodeEditorContent",
-                   children: (0, rF.jsx)(LF.b, {})
-                 }),
-                 children: (0, rF.jsx)(Ai, {
-                   isLobbyCode: GF,
-                   code: lc ? lc.doc : kF.current,
-                   files: GF ? Oc : void 0,
-                   activePath: GF ? Wc : void 0,
-                   pluginName: FI,
-                   pluginFile: II,
-                   pluginSource: FI && II ? null === (IF = ms.g[FI]) || void 0 === IF ? void 0 : IF.files[II] : void 0,
-                   onChange: lI,
-                   canEditCode: Jc,
- ... (16 more removed lines; see GitHub link above)
+                 connectNulls: !0,
+                 isAnimationActive: !1
```

#### 211. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L11487-L11522` → after: `L5828-L5908`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R5828) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L5828-L5908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/112.js#L5828-L5908) · [Before (L11487-L11522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/112.js#L11487-L11522)

```diff
-             }), (0, rF.jsx)("div", {
-               className: pI()("CodeEditorMessage", {
-                 CodeEditorMessageHidden: !fF.message,
-                 CodeEditorMessageSuccess: "success" === fF.type
-               }),
-               children: fF.message && (0, rF.jsx)("div", {
-                 className: "CodeEditorMessageText",
-                 children: fF.message
-               })
-             })]
-           }), !GF && Jc && SF.current && (0, rF.jsx)(VA, {
-             length: rc.length
-           }), (null === bI || void 0 === bI ? void 0 : bI.fallback) && (0, rF.jsx)(tA, {
-             fallback: bI.fallback,
-             onGoToLine: ZI
-           }), (0, rF.jsxs)("div", {
- ... (20 more removed lines; see GitHub link above)
+             })
+           })
+         }
+ 
+         function hH(bb) {
+           var Lb;
+           let {
+             stats: Qb,
+             dayMs: Vb,
+             percentiles: Hb,
+             eventLabel: Sb,
+             isPerPlayer: rb
+           } = bb;
+           const {
+             t: fb
+           } = (0, Gb.F)(), [mb, Ab] = (0, Yb.useState)(!1), Fb = fH(Vb), wb = iH(rb), Xb = Qb.byDay.length - 1, Tb = Qb.byDay.map(((bb, Lb) => ({
+ ... (65 more added lines; see GitHub link above)
```

#### 212. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L11524` → after: `L5910`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R5910) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L5910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/112.js#L5910) · [Before (L11524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/112.js#L11524)

```diff
-                   TI(TK), TK && jA("worldView")
+                   Ab(!1)
```

#### 213. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L11526-L11586` → after: `L5912-L5914`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R5912) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L5912-L5914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/112.js#L5912-L5914) · [Before (L11526-L11586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/112.js#L11526-L11586)

```diff
-                 padDefaultFocus: !0,
-                 children: hI("codeEditor:submitCode")
-               })
-             }), (0, rF.jsx)(NF.h, {
-               tooltipInner: eK("docs") ? hI("codeEditor:hideDocsTooltip") : hI("codeEditor:showDocsTooltip"),
-               placement: "top",
-               hideTooltip: "docsButton" === pc || "hideDocsButton" === pc,
-               children: (0, rF.jsx)(Du.g, {
-                 tutorial: Rc,
-                 step: XF ? "hideDocsButton" : "docsButton",
-                 text: hI(XF ? "codeEditor:tutorialHideDocs" : "codeEditor:tutorialDocs"),
-                 enabled: !!Jc,
-                 placement: "top",
-                 waitForClick: !0,
-                 onPrevious: XF && "welcome" === Rc ? OI : void 0,
-                 children: (0, rF.jsx)(QF.z, {
- ... (45 more removed lines; see GitHub link above)
+                 children: fb("Total")
+               }), (0, pb.jsx)(lb.ab, {
+                 active: mb,
```

#### 214. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L11588` → after: `L5916`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R5916) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L5916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/112.js#L5916) · [Before (L11588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/112.js#L11588)

```diff
-                   YF.k.YG("FormatCode")
+                   Ab(!0)
```

#### 215. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L11590-L12122` → after: `L5918-L5931`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R5918) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L5918-L5931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/112.js#L5918-L5931) · [Before (L11590-L12122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/112.js#L11590-L12122)

```diff
-                 children: hI("codeEditor:formatCode")
-               })
-             }), (0, rF.jsx)(NF.h, {
-               tooltipInner: hI("codeEditor:copyCodeTooltip"),
-               placement: "top",
-               children: (0, rF.jsx)(QF.e, {
-                 className: "CodeEditorButton",
-                 onClick: () => {
-                   navigator.clipboard.writeText(kF.current).then((() => {
-                     RI({
-                       message: "Successfully copied code to clipboard",
-                       type: "success"
-                     })
-                   })).catch((() => {
-                     RI({
-                       message: "Failed to copy code to clipboard",
- ... (517 more removed lines; see GitHub link above)
+                 children: fb("Spread")
+               })]
+             }),
+             legend: (0, pb.jsx)(SH, {
+               legend: mb ? ib.legend : Pb,
+               notes: mb ? ib.notes : [],
+               reading: eb
+             }),
+             children: [mb && (0, pb.jsx)(xH, {
+               points: Tb,
+               scale: kb,
+               isLastPartial: !0
+             }), !mb && (0, pb.jsx)(BH, {
+               data: zb
```

#### 216. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L12181-L12244` → after: `L5935-L5940`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R5935) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L5935-L5940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/112.js#L5935-L5940) · [Before (L12181-L12244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/112.js#L12181-L12244)

```diff
-         return AF ? (0, rF.jsxs)("div", {
-           className: "TopRightHelperBox",
-           style: {
-             ...cF
-           },
-           children: [(0, rF.jsx)("div", {
-             className: "LeftSide",
-             style: IF,
-             children: (0, rF.jsx)(yF.b, {
-               name: this.currMessage.icon,
-               className: `fa-${this.currMessage.iconSizeMult||3}x HelperIcon`
-             })
-           }), (0, rF.jsx)("div", {
-             className: "RightSide",
-             style: KF,
-             children: (0, rF.jsx)("div", {
- ... (48 more removed lines; see GitHub link above)
+         var tH = Qb(6900);
+         const CH = 2e3,
+           qH = 2e4;
+ 
+         function uH(bb) {
+           return bb.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")
```

#### 217. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L12246-L12458` → after: `L5942-L5944`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R5942) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L5942-L5944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/112.js#L5942-L5944) · [Before (L12246-L12458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/112.js#L12246-L12458)

```diff
-       }), [cF, KF, FF])
-     }
-     var jF = IF(1661);
-     const NF = (0, jF.i)((FF => FF.PadSneakChip));
- 
-     function wF(FF) {
-       const [cF, IF, KF] = function(FF) {
-         const cF = parseInt(FF.substring(1), 16),
-           IF = (cF >> 16) / 255,
-           KF = (cF >> 8 & 255) / 255,
-           sF = (255 & cF) / 255,
-           AF = Math.max(IF, KF, sF),
-           uF = Math.min(IF, KF, sF),
-           iF = (AF + uF) / 2,
-           bF = AF - uF;
-         if (0 === bF) return [0, 0, iF];
- ... (197 more removed lines; see GitHub link above)
+ 
+         function cH(bb) {
+           return bb.replace(/\$/g, "\\$")
```

#### 218. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L12460-L12501` → after: `L5946-L5951`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R5946) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L5946-L5951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/112.js#L5946-L5951) · [Before (L12460-L12501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/112.js#L12460-L12501)

```diff
-       }), [FF]), (0, UF.c)("localPlayerAliveSet", (() => {
-         KF.current && IF.current({
-           cause: "aliveSet"
-         })
-       }))
-     }
- 
-     function tc(FF, cF) {
-       const IF = (0, sF.useRef)(null),
-         KF = (0, sF.useRef)(cF);
-       return KF.current = cF, (0, sF.useEffect)((() => {
-         if (!FF) return;
-         const {
-           create: cF,
-           elementRef: sF,
-           ringRef: AF,
- ... (26 more removed lines; see GitHub link above)
+         const yH = /[.!?](?=\s|\*|_|$)|\n|$/g;
+ 
+         function WH(bb, Lb) {
+           yH.lastIndex = Lb;
+           const Qb = yH.exec(bb);
+           return Qb.index + Qb[0].length
```

#### 219. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L12503-L12582` → after: `L5953-L5955`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R5953) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L5953-L5955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/112.js#L5953-L5955) · [Before (L12503-L12582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/112.js#L12503-L12582)

```diff
-       }), [FF]), Vc(FF, (FF => {
-         const cF = IF.current;
-         if (null === cF) return;
-         const {
-           keptBehindMovementPanels: sF,
-           resizeEnds: AF
-         } = KF.current;
-         "unlock" === FF.cause && FF.keepsMovement && sF || "resize" === FF.cause && !(AF && FF.widthChanged) ? cF.suspendArming() : cF.suspend()
-       })), IF
-     }
-     var Rc = IF(1731);
-     const pc = "data-joystick-tap";
- 
-     function fc(FF) {
-       var cF, IF;
-       const KF = null === (cF = (IF = FF).closest) || void 0 === cF ? void 0 : cF.call(IF, `[${pc}]`);
- ... (64 more removed lines; see GitHub link above)
+ 
+         function DH(bb) {
+           return (0, tH.z)(bb, /\s+/g, (0, tH.w)(".!?")).flatMap((bb => bb.split("\n")))
```

#### 220. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L12766-L12769` → after: `L5958-L5964`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R5958) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L5958-L5964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/112.js#L5958-L5964) · [Before (L12766-L12769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/112.js#L12766-L12769)

```diff
-       function XF() {
-         const FF = oF.current.getBoundingClientRect();
-         SF.current = uc(JF.current, FF, 80, ic(`.TouchInventoryKey, .TouchSprintKey, ${Cc.d}`)), VF.current = null !== SF.current && bc(RF.current, SF.current)
-       }
+         function UH(bb, Lb) {
+           let Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Lb;
+           const Yb = [...bb.matchAll(/[.!?](?!\d)(?=\s|$)/g)].map((bb => bb.index)),
+             Vb = Yb.filter((bb => bb < Lb)),
+             Hb = Yb.find((bb => bb >= Qb));
+           return [0 === Vb.length ? 0 : Vb.at(-1) + 1, void 0 === Hb ? bb.length : Hb + 1]
+         }
```

#### 221. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L12771-L12778` → after: `L5966-L5968`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R5966) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L5966-L5968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/112.js#L5966-L5968) · [Before (L12771-L12778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/112.js#L12771-L12778)

```diff
-       function lF() {
-         const {
-           innerWidth: FF,
-           innerHeight: cF
-         } = window, IF = (0, Cc.D)(PF, FF, cF, (0, Cc.G)(eF, FF, cF), LF.current);
-         return {
-           left: IF[3],
-           bottom: IF[2]
+         function ZH(bb, Lb) {
+           const Qb = bb.charCodeAt(Lb - 1);
+           return bb.slice(0, Lb > 0 && Lb < bb.length && Qb >= 55296 && Qb <= 56319 ? Lb - 1 : Lb)
```

#### 222. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L12782-L12789` → after: `L5971-L5972`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R5971) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L5971-L5972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/112.js#L5971-L5972) · [Before (L12782-L12789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/112.js#L12782-L12789)

```diff
-       function HF() {
-         const {
-           innerWidth: FF,
-           innerHeight: cF
-         } = window, IF = lF(), KF = DF * FF / 100 + IF.left, sF = iF.current.offsetHeight || cF, AF = ((0, Dc.f)(FF, cF) ? yc.g : yc.d) + IF.bottom;
-         return {
-           x: Math.min(FF - TF, Math.max(TF, KF + yc.h + xF * FF)),
-           y: Math.min(sF - TF, Math.max(TF, sF - AF + aF * sF))
+         function nH(bb, Lb) {
+           return `${Lb}${bb.replace(/\\/g,"\\\\").split(Lb).join(`\\${Lb}`)}${Lb}`
```

#### 223. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L12793-L12795` → after: `L5975-L5977`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R5975) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L5975-L5977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/112.js#L5975-L5977) · [Before (L12793-L12795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/112.js#L12793-L12795)

```diff
-       function OF(FF) {
-         oF.current.style.transform = `translate(${FF.x-TF}px, ${FF.y-TF}px)`
-       }
+         function vH(bb) {
+           return bb.charAt(0).toUpperCase() + bb.slice(1)
+         }
```

#### 224. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L12797-L12800` → after: `L5979-L5981`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R5979) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L5979-L5981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/112.js#L5979-L5981) · [Before (L12797-L12800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/112.js#L12797-L12800)

```diff
-       function UF(FF) {
-         const cF = oF.current;
-         cF.classList.add("Resting"), cF.classList.toggle("Returning", FF), cF.style.display = "fixed_hidden" === IF ? "none" : "block", OF(HF())
-       }
+         function RH(bb) {
+           return Math.round(bb).toLocaleString("en-US")
+         }
```

#### 225. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L12802-L12812` → after: `L5983-L5985`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R5983) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L5983-L5985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/112.js#L5983-L5985) · [Before (L12802-L12812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/112.js#L12802-L12812)

```diff
-       function hF() {
-         var FF;
-         if (null !== (FF = dF.current) && void 0 !== FF && FF.locked) {
-           const FF = oF.current;
-           FF.classList.remove("Resting", "Returning"), FF.style.display = "block", OF(HF())
-         } else UF(!1)
-       }
-       const mF = (0, sF.useRef)({
-         rehomeFixed: hF,
-         release: jF
-       });
+         function dH(bb) {
+           return bb.replace(/([a-z\d])([A-Z])/g, "$1 $2").toLowerCase().split(/[^a-z\d]+/).filter((bb => "" !== bb))
+         }
```

#### 226. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L12814-L12819` → after: `L5987-L5989`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R5987) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L5987-L5989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/112.js#L5987-L5989) · [Before (L12814-L12819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/112.js#L12814-L12819)

```diff
-       function nF() {
-         MF ? UF("fixed_shown" === IF) : "floating" === IF && (oF.current.style.display = "none"), cF({
-           x: 0,
-           y: 0
-         })
-       }
+         function bS(bb, Lb) {
+           return dH(bb).filter((bb => bb.length >= 3 && !/\d/.test(bb))).map((bb => `${bb} ${Lb}`))
+         }
```

#### 227. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L12821-L12823` → after: `L5991-L5993`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R5991) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L5991-L5993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/112.js#L5991-L5993) · [Before (L12821-L12823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/112.js#L12821-L12823)

```diff
-       function ZF() {
-         QF.current = null, kF.current = null, GF.current.style.transform = "translate(-50%, -50%)"
-       }
+         function LS(bb) {
+           return bb.split(/[\s:_]+/).filter((bb => "" !== bb)).map(uH).join("[`:_\\s]+")
+         }
```

#### 228. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L12825-L12832` → after: `L5995-L5997`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R5995) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L5995-L5997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/112.js#L5995-L5997) · [Before (L12825-L12832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/112.js#L12825-L12832)

```diff
-       function jF(FF) {
-         ZF();
-         const IF = dF.current;
-         FF && null !== IF && void 0 !== IF && IF.lift() ? cF({
-           x: 0,
-           y: -IF.lockedSpeed
-         }) : (null === IF || void 0 === IF || IF.cancel(), nF())
-       }
+         function QS(bb) {
+           return dH(bb.split(".").pop())
+         }
```

#### 229. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L12834-L12840` → after: `L5999-L6009`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R5999) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L5999-L6009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/112.js#L5999-L6009) · [Before (L12834-L12840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/112.js#L12834-L12840)

```diff
-       function NF(FF) {
-         var cF;
-         if (null === (cF = dF.current) || void 0 === cF || cF.startTouch(), "pinned" === IF) {
-           const FF = oF.current.getBoundingClientRect();
-           kF.current = {
-             x: FF.left + FF.width / 2,
-             y: FF.top + FF.height / 2
+         function YS(bb) {
+           return bb.replace(/([a-z0-9])([A-Z])/g, "$1 $2").toLowerCase().replace(/[^\p{L}\p{N}]+/gu, " ").trim()
+         }
+ 
+         function VS(bb) {
+           let Lb = null;
+           return () => {
+             const Qb = Lb ??= bb();
+             return Qb.catch((() => {
+               Lb === Qb && (Lb = null)
+             })), Qb
```

#### 230. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L12858-L12884` → after: `L6013-L6020`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R6013) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L6013-L6020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/112.js#L6013-L6020) · [Before (L12858-L12884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/112.js#L12858-L12884)

```diff
-       function wF(FF) {
-         const IF = zF.slidFrom(Array.from(FF.touches));
-         IF && null === QF.current && (QF.current = IF.identifier, NF(IF));
-         const sF = Array.from(FF.touches).find((FF => FF.identifier === QF.current));
-         if (null === kF.current || null === QF.current || (0, Ac.y)(sF)) return;
-         const AF = dF.current,
-           uF = sF.clientX - kF.current.x,
-           iF = sF.clientY - kF.current.y,
-           bF = Math.hypot(uF, iF),
-           oF = bF > 0 ? Math.min(1, TF / bF) : 0,
-           rF = uF * oF,
-           YF = iF * oF,
-           BF = Math.hypot(rF, YF) / TF,
-           JF = KF && BF > 0 ? KF(BF) / BF : 1;
-         GF.current.style.transform = `translate(calc(-50% + ${rF}px), calc(-50% + ${YF}px))`;
-         const tF = rF / TF,
- ... (11 more removed lines; see GitHub link above)
+         function HS(bb, Lb) {
+           for (const Yb of Object.values(null !== Lb && void 0 !== Lb ? Lb : {}))
+             for (const [Lb, Vb] of Object.entries(Yb)) {
+               var Qb;
+               const Yb = null !== (Qb = bb.get(Lb)) && void 0 !== Qb ? Qb : new Set;
+               for (const bb of Object.keys(Vb)) "" !== bb && Yb.add(bb);
+               bb.set(Lb, Yb)
+             }
```

#### 231. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L12886-L12969` → after: `L6022-L6043`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R6022) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L6022-L6043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/112.js#L6022-L6043) · [Before (L12886-L12969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/112.js#L12886-L12969)

```diff
-       }
-       return mF.current = {
-         rehomeFixed: hF,
-         release: jF
-       }, (0, sF.useLayoutEffect)((() => {
-         if (!MF) return;
-         const FF = () => {
-           LF.current = (0, Cc.L)(document)
-         };
-         FF(), null === QF.current && mF.current.rehomeFixed();
-         const cF = new ResizeObserver((() => {
-           FF(), null === QF.current && mF.current.rehomeFixed()
-         }));
-         cF.observe(iF.current);
-         const IF = oF.current;
-         return () => {
- ... (68 more removed lines; see GitHub link above)
+ 
+         function SS(bb) {
+           var Lb, Qb, Yb;
+           const Vb = new Map;
+           HS(Vb, null === (Lb = bb.playerTotals) || void 0 === Lb ? void 0 : Lb.playerTotals), HS(Vb, null === (Qb = bb.customEvents) || void 0 === Qb ? void 0 : Qb.byEvent), HS(Vb, null === (Yb = bb.eventValues) || void 0 === Yb ? void 0 : Yb.eventValues);
+           const Hb = bb.heatmaps.flatMap((bb => {
+             const Lb = new Map;
+             for (const Yb of bb.events) {
+               var Qb;
+               const bb = null !== (Qb = Lb.get(Yb.eventType)) && void 0 !== Qb ? Qb : new Set;
+               "" !== Yb.eventValue && bb.add(Yb.eventValue), Lb.set(Yb.eventType, bb)
+             }
+             return [...Lb].map((Lb => {
+               var Qb;
+               let [Yb, Hb] = Lb;
+               const Sb = null !== (Qb = Vb.get(Yb)) && void 0 !== Qb ? Qb : new Set;
+ ... (6 more added lines; see GitHub link above)
```

#### 232. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L12971-L12973` → after: `L6045-L6053`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R6045) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L6045-L6053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/112.js#L6045-L6053) · [Before (L12971-L12973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/112.js#L12971-L12973)

```diff
-           for (const KF of cF) {
-             const FF = fc(KF.target);
-             FF && zF.land(FF, KF)
+           return {
+             events: [...Vb].map((bb => {
+               let [Lb, Qb] = bb;
+               return {
+                 eventType: Lb,
+                 values: [...Qb]
+               }
+             })),
+             heatmaps: Hb
```

#### 233. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L12975-L13049` → after: `L6055-L6060`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R6055) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L6055-L6060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/112.js#L6055-L6060) · [Before (L12975-L13049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/112.js#L12975-L13049)

```diff
-           const IF = cF.find((FF => null === fc(FF.target)));
-           IF && null === QF.current && (QF.current = IF.identifier, NF(IF), wF(FF))
-         },
-         onTouchMove: wF,
-         children: [(0, rF.jsx)("div", {
-           ref: bF,
-           className: "JoystickTouchLayer"
-         }), (0, rF.jsxs)("div", {
-           ref: oF,
-           className: "Joystick",
-           style: {
-             width: 2 * TF + "px",
-             height: 2 * TF + "px",
-             transform: "pinned" === IF ? "translate(4vw, calc(50vh - 50%))" : void 0
-           },
-           children: [(0, rF.jsx)("div", {
- ... (59 more removed lines; see GitHub link above)
+         }
+         const rS = "(?![\\w-]|[.,]\\d)",
+           fS = "[`'\"\u201c\u201d\u2018\u2019]?",
+           mS = new RegExp(`^${fS}\\s*(?:(?:->|\u2192|\u2013|-|to)\\s*${fS}\\d|(?:and|or|,)\\s*${fS}\\d+${fS}(?=\\s*(?:,|and\\b|or\\b|[.;:!?)[]|$)))`, "i"),
+           AS = /\d\s*(?:->|\u2192|\u2013|-)\s*[`'"\u201c\u2018]?$/;
+         const FS = /(?:^| )(?:checkpoint|wave|island|zone|level|stage|round|floor|room|chapter|world|step|part|phase|lap|day|night|area|section|tier)s?(?: |$)/;
```

#### 234. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L13051-L13195` → after: `L6062`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R6062) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L6062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/112.js#L6062) · [Before (L13051-L13195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/112.js#L13051-L13195)

```diff
-     function hc(FF) {
-       return function(FF, cF) {
-         const {
-           deadZone: IF,
-           creepEnd: KF,
-           fullSpeedAt: sF,
-           creepMin: AF,
-           creepMax: uF
-         } = FF;
-         if (cF < IF) return 0;
-         if (cF < KF) {
-           const FF = (cF - IF) / (KF - IF);
-           return AF + (uF - AF) * FF * FF
-         }
-         return cF < sF ? uF + (1 - uF) * (cF - KF) / (sF - KF) : 1
-       }(Uc[Hc.b.mobile_walk_curve_v1], FF)
- ... (129 more removed lines; see GitHub link above)
+         function wS(bb, Lb, Qb) {
```

#### 235. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L13197-L13276` → after: `L6064-L6090`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R6064) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L6064-L6090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/112.js#L6064-L6090) · [Before (L13197-L13276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/112.js#L13197-L13276)

```diff
-           JF.onTouchEnd(FF);
-           const IF = SF(FF);
-           null !== IF && ("dropped" !== IF ? (bF.current = null, null !== (cF = zF.current) && void 0 !== cF && cF.lift() ? (0, Rc.h)(FF.currentTarget, !1) : YF(FF.nativeEvent)) : BF(FF.nativeEvent))
-         },
-         onTouchCancel: FF => {
-           JF.onTouchCancel(FF), null !== SF(FF) && BF(FF.nativeEvent)
-         },
-         children: [(0, rF.jsx)(yF.b, {
-           name: "arrow-up-from-line"
-         }), cF && (0, rF.jsxs)(rF.Fragment, {
-           children: [(0, rF.jsx)("span", {
-             className: "JumpLockBadge",
-             children: (0, rF.jsx)(yF.b, {
-               name: "lock"
-             })
-           }), (0, rF.jsx)(Jc, {
- ... (64 more removed lines; see GitHub link above)
+           const Vb = uH(Qb),
+             Hb = Lb.replace(/([a-z0-9])([A-Z])/g, "$1 $2").toLowerCase().replace(/[^a-z0-9]+/g, " ").trim(),
+             Sb = /^\d+$/.test(Qb) && !FS.test(Hb) ? "\\s*:\\s*" : "(?:\\s*:\\s*|\\s+)",
+             rb = /^[A-Za-z]{1,2}$/.test(Qb) ? "g" : "gi",
+             fb = new RegExp(`${uH(Lb)}${fS}${Sb}${fS}${Vb}${rS}`, rb),
+             mb = (0, tH.m)("\\w-"),
+             Ab = (0, tH.i)(bb, fb, mb),
+             Fb = /^\d+$/.test(Qb) ? null === (Yb = FS.exec(Hb)) || void 0 === Yb ? void 0 : Yb[0].trim() : void 0;
+           return void 0 !== Fb && Fb !== Hb && Ab.push(...(0, tH.i)(bb, new RegExp(`${Fb}s?${fS}\\s+${fS}${Vb}${rS}`, "gi"), mb)), /[A-Za-z]/.test(Qb) && Ab.push(...bb.matchAll(new RegExp(`[\`'"\u201c\u2018]${Vb}[\`'"\u201d\u2019]`, "gi"))),
+             function(bb) {
+               return /[A-Za-z]/.test(bb) && (/_|[a-z][A-Z]/.test(bb) || /\d/.test(bb) && /\s/.test(bb))
+             }(Qb) && Ab.push(...(0, tH.i)(bb, new RegExp(`${Vb}${rS}`, "gi"), mb)), Ab
+         }
+ 
+         function XS(bb, Lb, Qb) {
+           var Yb, Vb;
+ ... (11 more added lines; see GitHub link above)
```

#### 236. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L13278-L13293` → after: `L6092-L6101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R6092) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L6092-L6101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/112.js#L6092-L6101) · [Before (L13278-L13293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/112.js#L13278-L13293)

```diff
-             isTrusted: AF
-           } = cF;
-           iF.current = {
-             pointerId: IF,
-             ring: Bc(uF.current),
-             stopWatching: () => {
-               window.removeEventListener("pointerdown", KF, {
-                 capture: !0
-               }), sF()
-             },
-             timer: setTimeout((() => {
-               bF(), (0, Ic.k)(cc.t.DropStack, {
-                 isTrusted: AF,
-                 timeStamp: performance.now()
-               }) && oc.h.play("lockLocked")
-             }), rc)
+             gameCategory: Qb,
+             eventType: Yb,
+             eventValue: Vb
+           } = bb, Hb = null !== Qb && null !== Yb && function(bb, Lb, Qb, Yb) {
+             var Vb;
+             return (null !== (Vb = null === Yb || void 0 === Yb ? void 0 : Yb.heatmaps) && void 0 !== Vb ? Vb : []).some((Yb => Yb.gameCategory === bb && Yb.eventType === Lb && Yb.values.includes(Qb)))
+           }(Qb, Yb, Vb, Lb);
+           return Hb ? bb : {
+             ...bb,
+             eventValue: null
```

#### 237. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L13295-L13380` → after: `L6103-L6158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R6103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L6103-L6158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/112.js#L6103-L6158) · [Before (L13295-L13380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/112.js#L13295-L13380)

```diff
-         },
-         onPointerUp: GF,
-         onPointerCancel: GF,
-         onPointerMove: FF => {
-           null !== iF.current && (iF.current.pointerId !== FF.pointerId || bc(FF, FF.currentTarget.getBoundingClientRect()) || oF())
-         },
-         children: [(0, rF.jsx)(yF.b, {
-           name: "hand-holding-box"
-         }), (0, rF.jsx)(Jc, {
-           ref: uF,
-           className: "DropKeyRing"
-         })]
-       }) : null
-     }
-     var Wc = IF(10878);
- 
- ... (70 more removed lines; see GitHub link above)
+         }
+         const TS = new Set(["playersPerEvent", "eventsPerGame", "eventValues", "heatmap", "eventFlow"]);
+ 
+         function kS(bb, Lb) {
+           var Qb;
+           const Yb = Qb => Object.hasOwn(Lb, Qb) && (null === bb.eventType || Object.hasOwn(Lb[Qb], bb.eventType));
+           return null !== bb.gameCategory ? Yb(bb.gameCategory) ? bb.gameCategory : null : null === bb.eventType ? null : Yb(YY) ? YY : null !== (Qb = Object.keys(Lb).sort().find(Yb)) && void 0 !== Qb ? Qb : null
+         }
+ 
+         function iS(bb, Lb) {
+           if (null !== bb.gameCategory) return bb;
+           const Qb = bb.eventType,
+             Yb = (null !== Lb && void 0 !== Lb ? Lb : []).filter((bb => null !== Qb && bb.eventTypes.includes(Qb)));
+           return 1 === Yb.length ? {
+             ...bb,
+             gameCategory: Yb[0].gameCategory
+ ... (40 more added lines; see GitHub link above)
```

#### 238. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L13387-L13393` → after: `L6161-L6171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R6161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L6161-L6171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/112.js#L6161-L6171) · [Before (L13387-L13393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/112.js#L13387-L13393)

```diff
-       }
-       start() {
-         const FF = {
-           passive: !0
-         };
-         return document.addEventListener("touchstart", this.onStart, FF), document.addEventListener("touchmove", this.onMove, FF), document.addEventListener("touchend", this.onEnd, FF), document.addEventListener("touchcancel", this.onEnd, FF), document.addEventListener("visibilit … [truncated]
-           document.removeEventListener("touchstart", this.onStart), document.removeEventListener("touchmove", this.onMove), document.removeEventListener("touchend", this.onEnd), document.removeEventListener("touchcancel", this.onEnd), document.removeEventListener("visibilitychang … [truncated]
+         var zS = Qb(4423);
+         const PS = 1500,
+           gS = 1e4,
+           JS = 3e3,
+           eS = "StudioOpenedStat",
+           KS = ["wheel", "touchstart", "keydown", "pointerdown"];
+ 
+         function pS(bb) {
+           let Lb = bb.getBoundingClientRect().top;
+           for (let Qb = bb.parentElement; null !== Qb; Qb = Qb.parentElement) Lb += Qb.scrollTop;
+           return Lb
```

#### 239. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L13395-L13488` → after: `L6173-L6176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R6173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L6173-L6176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/112.js#L6173-L6176) · [Before (L13395-L13488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/112.js#L13395-L13488)

```diff
-       }
-       releaseMissing(FF) {
-         for (const cF of [...this.followed.keys()])(0, nc.g)(FF, cF) || this.release(cF)
-       }
-       releaseAll() {
-         for (const FF of [...this.followed.keys()]) this.release(FF)
-       }
-       release(FF) {
-         const cF = this.followed.get(FF);
-         if (!cF) return;
-         this.followed.delete(FF);
-         for (const sF of this.followed.values())
-           if (sF.key === cF.key) return;
-         (0, Rc.h)(cF.hit, !1);
-         const {
-           key: IF
- ... (78 more removed lines; see GitHub link above)
+         const MS = {
+           gameCategory: null,
+           eventType: null,
+           eventValue: null
```

#### 240. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L13490-L13768` → after: `L6178-L6201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R6178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L6178-L6201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/112.js#L6178-L6201) · [Before (L13490-L13768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/112.js#L13490-L13768)

```diff
-       return document.addEventListener("touchstart", AF, oF), document.addEventListener("touchcancel", uF, oF), document.addEventListener("visibilitychange", iF), window.addEventListener("blur", bF), window.addEventListener("resize", iF), window.addEventListener("orientationchang … [truncated]
-         document.removeEventListener("touchstart", AF, oF), document.removeEventListener("touchcancel", uF, oF), document.removeEventListener("visibilitychange", iF), window.removeEventListener("blur", bF), window.removeEventListener("resize", iF), window.removeEventListener("ori … [truncated]
-       }
-     }
-     var kI = IF(5247);
-     const QI = () => {
-       const FF = (0, vF.l)(),
-         cF = (0, Fc.y)(),
-         IF = (0, kI.f)();
-       return FF || cF || IF
-     };
- 
-     function YI(FF) {
-       (0, Kc.i)(FF.x, FF.y), 0 === FF.x && 0 === FF.y || QF.k.YG("stickMoved")
-     }
-     const zI = (0, sF.memo)((function() {
- ... (263 more removed lines; see GitHub link above)
+ 
+         function oS() {
+           let bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
+           const [Lb, Qb] = (0, Yb.useState)(null), [Vb, Hb] = (0, Yb.useState)(0), Sb = (0, Yb.useRef)(0), rb = (0, Yb.useCallback)((bb => {
+             Qb((Lb => (null === Lb || void 0 === Lb ? void 0 : Lb.id) === bb ? null : Lb))
+           }), []), fb = (0, Yb.useCallback)((bb => {
+             Qb(bb), window.clearTimeout(Sb.current), null !== bb && (Sb.current = window.setTimeout((() => {
+               rb(bb.id)
+             }), gS))
+           }), [rb]);
+           (0, Yb.useEffect)((() => () => {
+             window.clearTimeout(Sb.current)
+           }), []), (0, Yb.useEffect)((() => {
+             window.clearTimeout(Sb.current), Qb(null)
+           }), [bb]);
+           const mb = (0, Yb.useCallback)((() => {
+ ... (8 more added lines; see GitHub link above)
```

#### 241. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L13811-L13813` → after: `L6205-L6209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R6205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L6205-L6209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/112.js#L6205-L6209) · [Before (L13811-L13813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/112.js#L13811-L13813)

```diff
-       function iF(cF) {
-         FF.current = FF.current.filter((FF => FF.id !== cF))
-       }
+         function jS(bb, Lb, Qb) {
+           (0, Yb.useEffect)((() => {
+             null !== bb && Qb(bb) && Lb(bb.id)
+           }))
+         }
```

#### 242. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L13815-L13885` → after: `L6211-L6269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R6211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L6211-L6269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/112.js#L6211-L6269) · [Before (L13815-L13885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/112.js#L13815-L13885)

```diff
-       function GF(IF, KF, sF, AF, uF) {
-         if (uF && UI(IF)) {
-           const cF = FF.current.filter((FF => FF.isMessage && UI(FF.content)));
-           cF.length >= 6 && (clearTimeout(cF[0].removeTimeout), iF(cF[0].id))
-         }
-         const bF = (0, PI.e)(),
-           oF = setTimeout((() => {
-             iF(bF), cF()
-           }), AF);
-         YF.gameBridge.send("recordFlyingMiddleText", {
-           content: IF,
-           eF: KF,
-           angle: sF,
-           DF: AF
-         }), FF.current.push({
-           id: bF,
- ... (55 more removed lines; see GitHub link above)
+         function IS(bb, Lb) {
+           const Qb = (0, Yb.useRef)(null),
+             Vb = (0, Yb.useRef)(0);
+           return (0, Yb.useEffect)((() => () => {
+             var bb;
+             null === (bb = Qb.current) || void 0 === bb || bb.call(Qb)
+           }), []), (0, Yb.useCallback)((function(Yb) {
+             var Hb;
+             let Sb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
+             const rb = gQ(Yb);
+             if (null === rb) return;
+             null === (Hb = Qb.current) || void 0 === Hb || Hb.call(Qb), null === Lb || void 0 === Lb || Lb(TS.has(Yb) ? {
+               key: Yb,
+               selection: null !== Sb && void 0 !== Sb ? Sb : MS,
+               id: ++Vb.current
+             } : null), bb(rb.tab);
+ ... (43 more added lines; see GitHub link above)
```

#### 243. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L13887-L13895` → after: `L6271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R6271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L6271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/112.js#L6271) · [Before (L13887-L13895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/112.js#L13887-L13895)

```diff
-             return uF
-           }(KF.current);
-           KF.current = uF, IF.current = Date.now(), GF(FF, cF, uF, sF, !0)
-         };
-         if (!uF.current) {
-           const FF = () => {
-             AF.current.length > 0 && oF(), 0 === AF.current.length && (clearInterval(uF.current), uF.current = null)
-           };
-           uF.current = setInterval(FF, 200), IF.current + 200 < Date.now() && FF()
+           }), [bb, Lb])
```

#### 244. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L13897-L13917` → after: `L6273-L6283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R6273) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L6273-L6283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/112.js#L6273-L6283) · [Before (L13897-L13917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/112.js#L13897-L13917)

```diff
-         for (; AF.current.length > 4;) oF()
-       })), (0, bF.e)("forceFlyingMiddleMessage", (FF => {
-         let {
-           content: cF,
-           eF: IF,
-           angle: KF,
-           DF: sF
-         } = FF;
-         GF(cF, IF, KF, sF, !0)
-       })), (0, sF.useEffect)((() => () => {
-         clearInterval(uF.current), uF.current = null;
-         for (const cF of FF.current) clearTimeout(cF.removeTimeout)
-       }), []), (0, TI.f)(FF.current.some((FF => FF.isMessage))), (0, rF.jsx)("div", {
-         className: "FlyingMiddleTextWrapper",
-         children: FF.current.map((FF => {
-           const {
- ... (5 more removed lines; see GitHub link above)
+ 
+         function ES(bb) {
+           var Lb, Qb, Vb, Hb;
+           let {
+             gameAnalyticsId: Sb,
+             picks: rb,
+             onPicksChange: fb,
+             includesPlayersFromBeforeTracking: mb,
+             setIncludesPlayersFromBeforeTracking: Ab,
+             statRequest: Fb,
+             onStatRequestApplied: wb
```

#### 245. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L13919-L14077` → after: `L6285-L6327`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R6285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L6285-L6327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/112.js#L6285-L6327) · [Before (L13919-L14077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/112.js#L13919-L14077)

```diff
-           return FF.pos || (FF.pos = function(FF, cF) {
-             const IF = 50 / (FF ** .7 * .35);
-             return {
-               x: IF * Math.sin(cF),
-               y: -IF * Math.cos(cF)
-             }
-           }(KF, AF)), (0, rF.jsx)(mI, {
-             className: "FlyingMiddleText",
-             classNames: "FlyingMiddleText",
-             timeout: sF,
-             enterActiveStyle: {
-               transform: `translate(${FF.pos.x}vw, ${FF.pos.y}vh)`,
-               transition: `transform ${sF}ms ease-out`
-             },
-             children: (0, rF.jsx)("div", {
-               children: (0, rF.jsx)(oF.d, {
- ... (143 more removed lines; see GitHub link above)
+           const {
+             t: Xb
+           } = (0, Gb.F)(), {
+             userContext: kb,
+             isUserContextUpdating: ib
+           } = (0, Tb.e)(), [ab, Nb] = (0, Yb.useState)(!1), xb = vQ((() => Cb.b.getGameEventValues(kb, Sb)), [Sb], !ib, "Failed to load game event values"), zb = vQ((() => Cb.b.getGamePlayerEventValues(kb, Sb)), [Sb], !ib, "Failed to load game player event values"), Pb = "loaded" … [truncated]
+             events: null !== (Lb = null === Pb || void 0 === Pb ? void 0 : Pb.eventValues) && void 0 !== Lb ? Lb : null,
+             picks: rb,
+             onPicksChange: fb,
+             keepMissingPick: !1
+           }), Kb = BV(null !== (Qb = null === Pb || void 0 === Pb ? void 0 : Pb.eventValues) && void 0 !== Qb ? Qb : null, rb);
+           jS(Fb, wb, (bb => {
+             if ("eventValues" !== bb.key || "loading" === xb.status) return !1;
+             const Lb = null === Pb ? null : function(bb, Lb) {
+               const Qb = kS(bb, Lb);
+               if (null === Qb || null === bb.eventType) return null;
+ ... (27 more added lines; see GitHub link above)
```

#### 246. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L14079-L14100` → after: `L6329-L6345`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R6329) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L6329-L6345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/112.js#L6329-L6345) · [Before (L14079-L14100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/112.js#L14079-L14100)

```diff
-             children: [(0, rF.jsx)(YK.d, {
-               reward: (0, QK.f)(cF, {
-                 tier: FF,
-                 track: IF
-               }),
-               tileState: sF(FF),
-               track: IF,
-               size: "small",
-               ownedSuperGems: (0, BK.g)(cF, {
-                 tier: FF,
-                 track: IF
-               }, iF)
-             }), (0, rF.jsx)(zK.c, {
-               tier: FF,
-               state: FF === GF ? "earning" : FF <= bF ? "reached" : "locked",
-               progress: JF,
- ... (6 more removed lines; see GitHub link above)
+             ob = (0, pb.jsxs)("div", {
+               className: "StudioEventValuesHeader",
+               children: [null !== Pb && null !== Kb ? Mb : (0, pb.jsx)("div", {}), eb]
+             }),
+             jb = bb => (0, pb.jsx)("div", {
+               className: "StudioEventValuesMessage SmallTextLight",
+               children: bb
+             }),
+             Ib = (0, pb.jsx)("div", {
+               className: "StudioEventValuesMessage",
+               children: (0, pb.jsx)(sb.c, {})
+             });
+           if (null === Pb || null === Kb) {
+             let bb = jb(Xb("No events have carried a number yet. Pass one as the last argument of registerAnalyticsEvent, such as the coins a player earned, to see it here."));
+             return "loading" === xb.status ? bb = Ib : "error" === xb.status && (bb = jb(Xb("studio:statsUnavailable"))), (0, pb.jsxs)("div", {
+               className: "StudioEventValues",
+ ... (1 more added lines; see GitHub link above)
```

#### 247. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L14268-L14331` → after: `L6348-L6355`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R6348) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L6348-L6355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/112.js#L6348-L6355) · [Before (L14268-L14331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/112.js#L14268-L14331)

```diff
-           return () => {}
-         }), [GF]);
-         (0, UF.c)("kill", (FF => {
-           let {
-             killer: cF,
-             victim: IF,
-             withItem: KF
-           } = FF;
-           if (!IF.local) return;
-           const sF = ((FF, cF) => {
-             if (FF.local) {
-               const FF = CK[cF];
-               return FF ? AF(FF) : null
-             }
-             const IF = bK(FF, AF);
-             return IF ? AF("respawnPage:killedBy", {
- ... (48 more removed lines; see GitHub link above)
+           const Eb = null !== (Vb = null === Jb || void 0 === Jb ? void 0 : Jb.eventValues[Kb.gameCategory]) && void 0 !== Vb ? Vb : null,
+             Ob = null === Eb || void 0 === Eb || null === (Hb = Eb[Kb.eventType]) || void 0 === Hb ? void 0 : Hb[Kb.eventValue];
+           if (null === Jb || null === Eb || void 0 === Ob) {
+             let bb = jb(Xb("No player has a latest value for this event yet."));
+             return "loading" === gb.status ? bb = Ib : "error" === gb.status && (bb = jb(Xb("studio:statsUnavailable"))), (0, pb.jsxs)("div", {
+               className: "StudioEventValues",
+               children: [ob, bb]
+             })
```

#### 248. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L14333-L14348` → after: `L6357-L6399`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R6357) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L6357-L6399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/112.js#L6357-L6399) · [Before (L14333-L14348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/112.js#L14333-L14348)

```diff
-         }), [uc]);
-         const rc = Kc || uc && !GF,
-           Gc = (GF && QF || rc) && !iF,
-           kc = oF && EF && null !== (FF = null === (cF = (0, jF.g)()) || void 0 === cF ? void 0 : cF.getBoundButton("menuConfirm")) && void 0 !== FF ? FF : null,
-           Qc = FF => cc ? FF : AF("respawnPage:actionInSeconds", {
-             action: FF,
-             seconds: qF.current
-           }),
-           Yc = (0, rF.jsxs)(DK, {
-             enabled: OF,
-             children: [null === kc && (PF.current ? AF("respawnPage:pressAnywhereToContinue") : cc ? AF("respawnPage:respawning") : Qc(AF("general:respawn"))), null !== kc && (0, rF.jsx)(tK.c, {
-               text: AF("controller:screensPressToContinue", {
-                 button: tK.f
-               }),
-               glyph: kc,
-               className: "AutoRespawnContinueGlyph"
+           let Bb = Xb(1 === Ob.summary.playerCount ? "studioEventValues:basisOnePlayer" : "studioEventValues:basis", {
+             values: LH(Ob.summary.count),
+             events: LH(Ob.eventCount),
+             players: LH(Ob.summary.playerCount)
+           });
+           ab && (Bb = Xb(1 === Ob.summary.playerCount ? "studioEventValues:basisPerPlayerOne" : "studioEventValues:basisPerPlayer", {
+             players: LH(Ob.summary.playerCount),
+             events: LH(Ob.eventCount)
+           }));
+           const hb = QH(Kb.eventType, Kb.eventValue, Xb("general:default"));
+           return (0, pb.jsxs)("div", {
+             className: "StudioEventValues",
+             children: [ob, (0, pb.jsx)(jH, {
+               byEventType: Eb,
+               percentiles: Jb.percentiles,
+               selection: Kb,
+ ... (27 more added lines; see GitHub link above)
```

#### 249. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L14805-L14910` → after: `L6402-L6456`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R6402) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L6402-L6456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/112.js#L6402-L6456) · [Before (L14805-L14910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/112.js#L14805-L14910)

```diff
-         });
-         if (sF.length < 2) return null
-       }
-       return null !== KF && sF.length > 2 && (0, TK.f)(cF.MG) ? (0, rF.jsxs)("span", {
-         children: [IF("postMatch:yourPlace", {
-           place: String((0, TK.g)(KF)),
-           count: String(sF.length)
-         }), !KF.won && void 0 !== AF && ` \xb7 ${IF("postMatch:playerWins",{name:AF.name})}`]
-       }) : void 0 !== AF ? (0, rF.jsx)("span", {
-         children: IF("postMatch:playerWins", {
-           name: AF.name
-         })
-       }) : null
-     }
- 
-     function EK(FF) {
- ... (90 more removed lines; see GitHub link above)
+         }
+         const OS = [QL.ccu, QL.plays, QL.sessionsPerPlayer, QL.avgSession, QL.dropoff];
+ 
+         function BS(bb, Lb) {
+           const Qb = [Lb, ...OS.filter((bb => bb !== Lb))],
+             Yb = Qb[bb % Qb.length],
+             Vb = Math.floor(bb / Qb.length);
+           if (0 === Vb) return Yb;
+           return function(bb, Lb, Qb) {
+             return `#${[1,3,5].map((Yb=>{const Vb=parseInt(bb.slice(Yb,Yb+2),16),Hb=parseInt(Lb.slice(Yb,Yb+2),16);return Math.round(Vb+(Hb-Vb)*Qb).toString(16).padStart(2,"0")})).join("")}`
+           }(Yb, Vb % 2 === 1 ? "#ffffff" : "#000000", Math.min(.2 * Math.ceil(Vb / 2), .8))
+         }
+ 
+         function hS(bb, Lb) {
+           const Qb = Lb("general:default");
+           return [EV(bb.gameCategory, Lb), ...[bb.eventType, bb.eventValue].map((bb => "" === bb ? Qb : bb))].join(" / ")
+ ... (39 more added lines; see GitHub link above)
```

#### 250. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L14914-L14922` → after: `L6460-L6569`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R6460) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L6460-L6569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/112.js#L6460-L6569) · [Before (L14914-L14922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/112.js#L14914-L14922)

```diff
-           let {
-             Ss: sF,
-             screenPos: AF
-           } = IF;
-           const uF = FF.current;
-           null === (KF = cF.current) || void 0 === KF || KF.cancel(), uF.classList.remove("HitmarkerCrit"), AF ? (uF.style.left = `${AF.x}%`, uF.style.top = `${AF.y}%`) : (uF.style.left = "50%", uF.style.top = "50%"), uF.style.rotate = 16 * (Math.random() - .5) + "deg", sF && uF. … [truncated]
-           const iF = uF.animate(sF ? Fs : vK, sF ? Is : cs);
-           cF.current = iF, iF.onfinish = () => {
-             uF.classList.remove("HitmarkerCrit")
+           if (bb.length <= 1) return null !== (Lb = bb[0]) && void 0 !== Lb ? Lb : null;
+           const Qb = {},
+             Yb = [1 / 0, 1 / 0, 1 / 0],
+             Vb = [-1 / 0, -1 / 0, -1 / 0];
+           let Hb = 0,
+             Sb = 0;
+           for (const fb of bb) {
+             for (const [bb, Lb] of Object.entries(fb.frequencies)) {
+               const Yb = Qb[Number(bb)] ??= {};
+               for (const [bb, Qb] of Object.entries(Lb)) {
+                 const Lb = Yb[Number(bb)] ??= {};
+                 for (const [bb, Yb] of Object.entries(Qb)) {
+                   var rb;
+                   const Qb = (null !== (rb = Lb[Number(bb)]) && void 0 !== rb ? rb : 0) + Yb;
+                   Lb[Number(bb)] = Qb, Sb = Math.max(Sb, Qb)
+                 }
+ ... (94 more added lines; see GitHub link above)
```

#### 251. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L14925` → after: `L6572-L6593`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R6572) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L6572-L6593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/112.js#L6572-L6593) · [Before (L14925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/112.js#L14925)

```diff
-         return (0, bF.e)("localGunHitmarker", (FF => {
+ 
+         function Lr(bb) {
+           let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "positions";
+           if (bb.max <= 0) return [];
+           if ("positions" !== Lb) return [{
+             count: 0,
+             position: 0
+           }, {
+             count: (Qb = bb.max / 4, Qb >= 10 ? Math.round(Qb) : Number(Qb.toPrecision(2))),
+             position: .5
+           }, {
+             count: "perPosition" === Lb ? Number(bb.max.toPrecision(2)) : bb.max,
+             position: 1
+           }];
+           var Qb;
+           return [...new Set([1, Math.max(1, Math.round(bb.max / 4)), bb.max])].map((Lb => ({
+ ... (6 more added lines; see GitHub link above)
```

#### 252. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L14927` → after: `L6595-L6597`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R6595) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L6595-L6597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/112.js#L6595-L6597) · [Before (L14927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/112.js#L14927)

```diff
-             Ss: cF
+             chip: Lb,
+             onPick: Qb,
+             buttonRef: Yb
```

#### 253. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L14929-L14930` → after: `L6599-L6614`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R6599) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L6599-L6614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/112.js#L6599-L6614) · [Before (L14929-L14930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/112.js#L14929-L14930)

```diff
-           IF({
-             Ss: cF
+           return (0, pb.jsxs)(lb.ab, {
+             ref: Yb,
+             className: "StudioHeatmapChip",
+             active: Lb.isPicked,
+             pressed: Lb.isPicked,
+             onClick: () => {
+               Qb(Lb.selection)
+             },
+             children: [(0, pb.jsx)("span", {
+               className: "StudioHeatmapChipName",
+               title: Lb.label,
+               children: Lb.label
+             }), null !== Lb.count && (0, pb.jsx)("span", {
+               className: "StudioHeatmapChipCount",
+               children: (0, fb.N)(Lb.count)
+             })]
```

#### 254. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L14932` → after: `L6616-L6618`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R6616) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L6616-L6618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/112.js#L6616-L6618) · [Before (L14932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/112.js#L14932)

```diff
-         })), (0, bF.e)("yourAttackHit", (FF => {
+         }
+ 
+         function Yr(bb) {
```

#### 255. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L14934-L14935` → after: `L6620-L6622`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R6620) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L6620-L6622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/112.js#L6620-L6622) · [Before (L14934-L14935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/112.js#L14934-L14935)

```diff
-             Ss: cF,
-             screenPos: KF
+             eventTypes: Lb,
+             selection: Qb,
+             onPick: Vb
```

#### 256. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L14937-L14939` → after: `L6624-L6707`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R6624) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L6624-L6707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/112.js#L6624-L6707) · [Before (L14937-L14939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/112.js#L14937-L14939)

```diff
-           IF({
-             Ss: cF,
-             screenPos: tF.c.get("isTouchScreen") ? KF : void 0
+           const {
+             t: Hb
+           } = (0, Gb.F)(), Sb = (0, Yb.useRef)(null), {
+             chips: rb,
+             moreTypes: mb
+           } = function(bb, Lb) {
+             let Qb = bb,
+               Yb = [];
+             if (bb.length > yS) {
+               const Vb = bb.slice(0, yS - 1),
+                 Hb = bb.slice(yS - 1),
+                 Sb = Hb.find((bb => bb.eventType === (null === Lb || void 0 === Lb ? void 0 : Lb.eventType)));
+               Qb = void 0 === Sb ? Vb : [...Vb, Sb], Yb = Hb.filter((bb => bb !== Sb))
+             }
+             return {
+               chips: Qb.map((bb => ({
+ ... (68 more added lines; see GitHub link above)
```

#### 257. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L14941` → after: `L6709-L6711`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R6709) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L6709-L6711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/112.js#L6709-L6711) · [Before (L14941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/112.js#L14941)

```diff
-         })), (0, bF.e)("sendHitmarker", (FF => {
+         }
+ 
+         function Vr(bb) {
```

#### 258. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L14943-L14944` → after: `L6713-L6715`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R6713) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L6713-L6715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/112.js#L6713-L6715) · [Before (L14943-L14944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/112.js#L14943-L14944)

```diff
-             Ss: cF,
-             screenPos: KF
+             eventType: Lb,
+             selection: Qb,
+             onPick: Yb
```

#### 259. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L14946-L14948` → after: `L6717-L6750`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R6717) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L6717-L6750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/112.js#L6717-L6750) · [Before (L14946-L14948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/112.js#L14946-L14948)

```diff
-           IF({
-             Ss: cF,
-             screenPos: KF
+           const {
+             t: Vb
+           } = (0, Gb.F)(), Hb = function(bb, Lb, Qb) {
+             return 0 === bb.values.length ? [] : [{
+               selection: {
+                 eventType: bb.eventType,
+                 eventValue: null
+               },
+               label: Qb,
+               count: null,
+               isPicked: null === Lb.eventValue
+             }, ...bb.values.map((Qb => ({
+               selection: {
+                 eventType: bb.eventType,
+                 eventValue: Qb.eventValue
+               },
+ ... (18 more added lines; see GitHub link above)
```

#### 260. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L15056-L15061` → after: `L6753-L6755`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R6753) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L6753-L6755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/112.js#L6753-L6755) · [Before (L15056-L15061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/112.js#L15056-L15061)

```diff
-       }), []);
-       const KF = (0, Gs.k)();
-       return (0, rF.jsx)("div", {
-         className: "Killfeed",
-         children: cF.current.map((FF => {
-           var cF, IF, sF;
+ 
+         function Hr(bb) {
+           var Lb;
```

#### 261. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L15063-L15077` → after: `L6757-L6759`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R6757) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L6757-L6759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/112.js#L6757-L6759) · [Before (L15063-L15077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/112.js#L15063-L15077)

```diff
-             kill: AF,
-             arrivedAt: iF,
-             deadName: bF,
-             killerName: oF,
-             withItem: GF,
-             wasHeadshot: kF,
-             killstreak: QF,
-             killstreakLabel: YF,
-             isLocal: zF,
-             killerBackground: BF,
-             deadBackground: JF,
-             killerColour: SF,
-             deadColour: VF,
-             reactId: tF,
-             isFriend: RF
+             eventTypes: Qb,
+             selection: Yb,
+             onPick: Vb
```

#### 262. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L15079` → after: `L6761-L6763`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R6761) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L6761-L6763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/112.js#L6761-L6763) · [Before (L15079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/112.js#L15079)

```diff
-           const pF = null !== (cF = null === KF || void 0 === KF || null === (IF = KF.mark) || void 0 === IF ? void 0 : IF.call(KF, AF, iF)) && void 0 !== cF ? cF : null;
+           const {
+             t: Hb
+           } = (0, Gb.F)(), Sb = null !== (Lb = Qb.find((bb => bb.eventType === (null === Yb || void 0 === Yb ? void 0 : Yb.eventType)))) && void 0 !== Lb ? Lb : null;
```

#### 263. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L15081-L15097` → after: `L6765-L6781`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R6765) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L6765-L6781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/112.js#L6765-L6781) · [Before (L15081-L15097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/112.js#L15081-L15097)

```diff
-             className: uF()("IndividualKillWrapper SmallTextLight", null === pF || void 0 === pF ? void 0 : pF.className, {
-               Local: zF
-             }),
-             style: {
-               "--killfeedBackground": `linear-gradient(90deg, ${BF} calc(100% - 10rem), ${JF} 100%)`,
-               "--killfeedKillerColour": null !== SF && void 0 !== SF ? SF : void 0,
-               "--killfeedDeadColour": null !== VF && void 0 !== VF ? VF : void 0
-             },
-             children: [QF >= 2 && null === YF && (0, rF.jsx)("div", {
-               className: "KillfeedKillstreak",
-               children: (0, iK.R)(QF)
-             }), (0, rF.jsx)("div", {
-               className: "KillfeedKillerName",
-               children: oF
-             }), RF.killer && (0, rF.jsx)(bs.b, {}), null !== YF && (0, rF.jsx)("div", {
-               className: "KillfeedKillstreak",
- ... (1 more removed lines; see GitHub link above)
+             className: "StudioHeatmapLayerBar",
+             children: [(0, pb.jsxs)("div", {
+               className: "StudioHeatmapLayerTitle",
+               children: [(0, pb.jsx)("span", {
+                 className: "SmallTextLight",
+                 children: Hb("Events")
+               }), null !== Yb && (0, pb.jsx)(lb.ab, {
+                 className: "StudioHeatmapClear",
+                 onClick: () => {
+                   Vb(null)
+                 },
+                 children: Hb("Clear")
+               })]
+             }), (0, pb.jsx)(Yr, {
+               eventTypes: Qb,
+               selection: Yb,
+ ... (1 more added lines; see GitHub link above)
```

#### 264. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L15099-L15106` → after: `L6783-L6787`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R6783) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L6783-L6787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/112.js#L6783-L6787) · [Before (L15099-L15106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/112.js#L15099-L15106)

```diff
-               className: uF()("KillfeedItem", {
-                 Gun: Ys(GF)
-               }),
-               children: (0, rF.jsx)(TF.c, {
-                 itemName: GF,
-                 amount: 0,
-                 gunTransform: "scaleX(-1)",
-                 itemMarginTop: 0
+               className: "StudioHeatmapLayerLine",
+               children: null !== Yb && null !== Sb && (0, pb.jsx)(Vr, {
+                 eventType: Sb,
+                 selection: Yb,
+                 onPick: Vb
```

#### 265. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L15108-L15169` → after: `L6789-L6820`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R6789) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L6789-L6820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/112.js#L6789-L6820) · [Before (L15108-L15169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/112.js#L15108-L15169)

```diff
-             }), kF ? (0, rF.jsx)(yF.b, {
-               name: "crosshairs",
-               className: "3x KillfeedHeadshotIcon"
-             }) : null, (null === pF || void 0 === pF ? void 0 : pF.tag) && (0, rF.jsx)("div", {
-               className: "KillfeedTag",
-               children: pF.tag
-             }), (0, rF.jsx)("div", {
-               className: "KillfeedDeadName",
-               children: null !== (sF = null === pF || void 0 === pF ? void 0 : pF.victimName) && void 0 !== sF ? sF : bF
-             }), RF.dead && (0, rF.jsx)(bs.b, {})]
-           }, tF)
-         }))
-       })
-     }));
-     var Ss = IF(39710),
-       Vs = IF(39717),
- ... (46 more removed lines; see GitHub link above)
+             })]
+           })
+         }
+         Qb(8447);
+         var Sr = Qb(4805);
+         const rr = .002;
+         const fr = 48,
+           mr = 4096,
+           Ar = 16e6,
+           Fr = .25,
+           wr = 8,
+           Xr = [.5, .25, .125, 0],
+           Gr = 1.5,
+           Tr = 70,
+           kr = 14,
+           ir = 18,
+ ... (16 more added lines; see GitHub link above)
```

#### 266. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L15171` → after: `L6822-L6832`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R6822) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L6822-L6832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/112.js#L6822-L6832) · [Before (L15171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/112.js#L15171)

```diff
-             id: KF
+             grid: Vb,
+             area: Hb,
+             fitArea: rb = Hb,
+             scale: mb,
+             fullyOpaqueFrom: Ab = cS.d,
+             backdrop: Fb = null,
+             background: wb = null,
+             controls: Xb = null,
+             getReadout: Tb = null,
+             canPan: kb = !1,
+             canZoom: ib = !1
```

#### 267. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L15173-L15402` → after: `L6834-L6851`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R6834) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L6834-L6851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/112.js#L6834-L6851) · [Before (L15173-L15402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/112.js#L15173-L15402)

```diff
-           const sF = FF.current;
-           if (null === KF)
-             for (const FF in sF) delete sF[FF];
-           else delete sF[KF];
-           cF()
-         })), (0, sF.useEffect)((() => {
-           const cF = FF.current,
-             IF = (0, es.L)((() => {
-               ! function(FF) {
-                 const cF = YF.gameBridge.lookup("localPos", null),
-                   IF = fs.b - Cs,
-                   KF = (0, fs.j)() - Cs;
-                 for (const sF in FF) {
-                   const AF = FF[sF];
-                   if (!AF.i4) continue;
-                   const uF = YF.gameBridge.lookup("screenPos", AF.position),
- ... (214 more removed lines; see GitHub link above)
+           const {
+             t: ab
+           } = (0, Gb.F)(), sb = (0, Yb.useRef)(null), xb = (0, Yb.useRef)(null), zb = (0, Sr.c)(sb), [Pb, gb] = (0, Yb.useState)(null), [Jb, eb] = (0, Yb.useState)({
+             maxX: Hb.maxX,
+             minZ: Hb.minZ
+           });
+           Jb.maxX === Hb.maxX && Jb.minZ === Hb.minZ || (eb({
+             maxX: Hb.maxX,
+             minZ: Hb.minZ
+           }), null !== Pb && gb({
+             ...Pb,
+             x: Pb.x + (Jb.maxX - Hb.maxX) * Pb.scale,
+             y: Pb.y + (Hb.minZ - Jb.minZ) * Pb.scale
+           }));
+           const [Kb, Mb] = (0, Yb.useState)(null), ob = kb || ib, [jb, Ib] = (0, Yb.useState)(null), Eb = (0, Yb.useRef)(null), Ob = (0, Yb.useMemo)((() => function(bb, Lb) {
+             const Qb = {
+ ... (2 more added lines; see GitHub link above)
```

#### 268. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L15404-L15431` → after: `L6853-L6863`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R6853) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L6853-L6863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/112.js#L6853-L6863) · [Before (L15404-L15431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/112.js#L15404-L15431)

```diff
-             cF();
-             const sF = new ResizeObserver(cF);
-             sF.observe(FF), sF.observe(KF), window.addEventListener("resize", cF);
-             const AF = () => ys.map((FF => document.documentElement.style.getPropertyValue(FF))).join();
-             let uF = AF();
-             const iF = new MutationObserver((() => {
-               const FF = AF();
-               FF !== uF && (uF = FF, cF())
-             }));
-             iF.observe(document.documentElement, {
-               attributes: !0,
-               attributeFilter: ["style"]
-             });
-             const bF = (0, QF.o)(Cc.e, cF),
-               oF = new MutationObserver((() => {
-                 (function(FF) {
- ... (12 more removed lines; see GitHub link above)
+             if (1 === Qb.blocksPerPixel) return {
+               whole: Qb,
+               fitted: null
+             };
+             const Yb = Jr(Lb, Math.max(wr, Math.ceil(lr(Lb) * Fr)), Math.max(wr, Math.ceil(Nr(Lb) * Fr)), bb);
+             return {
+               whole: Qb,
+               fitted: {
+                 region: Yb,
+                 blocksPerPixel: er(Yb)
+               }
```

#### 269. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L15433-L15482` → after: `L6865-L6869`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R6865) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L6865-L6869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/112.js#L6865-L6869) · [Before (L15433-L15482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/112.js#L15433-L15482)

```diff
-           },
-           AF = () => KF.querySelector(".TopRightIconsContainer"),
-           uF = AF();
-         let iF;
-         if (uF) iF = sF(uF);
-         else {
-           const FF = new MutationObserver((() => {
-             const cF = AF();
-             cF && (FF.disconnect(), iF = sF(cF))
-           }));
-           FF.observe(KF, {
-             childList: !0,
-             subtree: !0
-           }), iF = () => {
-             FF.disconnect()
-           }
- ... (34 more removed lines; see GitHub link above)
+           }(Hb, rb)), [Hb, rb]), Bb = (0, Yb.useMemo)((() => {
+             if (null === Fb) return null;
+             return {
+               grid: br(Fb, Vb, (bb => (0, cS.s)(bb, mb, Ab) > 0)),
+               scale: (0, cS.w)((0, cS.f)(Fb))
```

#### 270. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L15484-L15493` → after: `L6871-L6928`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R6871) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L6871-L6928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/112.js#L6871-L6928) · [Before (L15484-L15493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/112.js#L15484-L15493)

```diff
-             if (!IF || (0, gs.n)(IF.name, Date.now())) return;
-             const KF = IF;
-             ! function(FF, cF) {
-               const IF = Date.now() + FA;
-               let KF = Date.now(),
-                 sF = 0;
-               const AF = () => {
-                 const uF = Date.now(),
-                   iF = YF.gameBridge.latest("connectedGame");
-                 iF.lobbyName !== FF || uF > IF || (null === iF.websocketUrl ? KF = 1 / 0 : KF === 1 / 0 && !tF.c.get("loadingOverlayVisible") && YF.gameBridge.latest("localPlayerAlive") && (KF = uF + vs), sF = uF < KF || !YF.gameBridge.latest("localPlayerAlive") || tF.c.get("isUi … [truncated]
+           }), [Fb, Vb, mb, Ab]), hb = zr(Hb, rb, zb, ob), tb = null !== Pb && void 0 !== Pb ? Pb : hb, Cb = 0 === zb.width || 0 === zb.height ? null : function(bb, Lb) {
+             const Qb = {
+               minX: Math.max(bb.minX, Lb.minX),
+               maxX: Math.min(bb.maxX, Lb.maxX),
+               minZ: Math.max(bb.minZ, Lb.minZ),
+               maxZ: Math.min(bb.maxZ, Lb.maxZ)
+             };
+             return Qb.minX > Qb.maxX || Qb.minZ > Qb.maxZ ? null : Qb
+           }(function(bb, Lb, Qb) {
+             return {
+               minX: bb.maxX - Math.ceil((Qb.width - Lb.x) / Lb.scale) + 1,
+               maxX: bb.maxX - Math.floor(-Lb.x / Lb.scale),
+               minZ: bb.minZ + Math.floor(-Lb.y / Lb.scale),
+               maxZ: bb.minZ + Math.ceil((Qb.height - Lb.y) / Lb.scale) - 1
+             }
+           }(Hb, tb, zb), Hb);
+ ... (42 more added lines; see GitHub link above)
```

#### 271. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L15495-L15544` → after: `L6930-L6971`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R6930) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L6930-L6971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/112.js#L6930-L6971) · [Before (L15495-L15544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/112.js#L15495-L15544)

```diff
-               AF()
-             }(FF, (() => {
-               (0, gs.g)(Ns.e.getSocialState().friends, KF.name) || ((0, gs.m)(KF.name, Date.now()), ws.j.showWorldOwnerOffer(KF), (0, sI.reportAnalyticsClick)({
-                 id: "social.world_owner_offer",
-                 value: "shown"
-               }))
-             }))
-           }(uF).catch((FF => {
-             console.error("Failed to offer the world's owner as a friend", FF)
-           }))
-         }), vs);
-         return () => {
-           clearTimeout(cF)
-         }
-       }), [FF, uF, IF]), null
-     }
- ... (34 more removed lines; see GitHub link above)
+               return bb.images.set(Lb, Hb), Hb
+             }), [qb, jb, Ob, Vb, Fb, Bb, mb, Ab]),
+             yb = .5 * Math.min(hb.scale, zr(Hb, Hb, zb, ob).scale),
+             Wb = Math.max(hb.scale, fr),
+             {
+               isDragging: Db,
+               pointerHandlers: Ub
+             } = function(bb, Lb) {
+               const Qb = (0, Yb.useRef)(Lb);
+               Qb.current = Lb;
+               const Vb = (0, Yb.useRef)(new Map),
+                 [Hb, Sb] = (0, Yb.useState)(!1),
+                 rb = null !== Lb.onDrag || null !== Lb.onZoom;
+               (0, Yb.useEffect)((() => {
+                 const Lb = bb.current;
+                 if (!Lb) return;
+ ... (26 more added lines; see GitHub link above)
```

#### 272. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L15546-L15548` → after: `L6973-L7003`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R6973) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L6973-L7003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/112.js#L6973-L7003) · [Before (L15546-L15548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/112.js#L15546-L15548)

```diff
-                 signIn: !FF.isLoggedIn() && (0, bA.d)().length > 0 && await (0, sA.d)(),
-                 appDownload: null !== (0, sA.g)(),
-                 dailyDrop: "ready" === (null === (cF = (0, uA.j)(FF.dailyDrop, Date.now())) || void 0 === cF ? void 0 : cF.kind)
+                 isDragging: Hb,
+                 pointerHandlers: {
+                   onPointerDown: bb => {
+                     rb && (bb.currentTarget.setPointerCapture(bb.pointerId), Vb.current.set(bb.pointerId, fb(bb)), Sb(!0), Lb.onHover(null))
+                   },
+                   onPointerMove: bb => {
+                     const Qb = fb(bb),
+                       Yb = Vb.current,
+                       Hb = Yb.get(bb.pointerId);
+                     if (void 0 !== Hb) {
+                       var Sb;
+                       if (1 === Yb.size) null === (Sb = Lb.onDrag) || void 0 === Sb || Sb.call(Lb, Qb.x - Hb.x, Qb.y - Hb.y);
+                       else if (2 === Yb.size && null !== Lb.onZoom) {
+                         const Vb = Array.from(Yb.entries()).find((Lb => {
+                           let [Qb] = Lb;
+                           return Qb !== bb.pointerId
+ ... (15 more added lines; see GitHub link above)
```

#### 273. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L15550-L15565` → after: `L7005-L7032`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R7005) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L7005-L7032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/112.js#L7005-L7032) · [Before (L15550-L15565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/112.js#L15550-L15565)

```diff
-             }(cF.current).then((FF => {
-               (0, iA.Z)(FF),
-               function(FF) {
-                 GA(FF) || FF.dailyDrop && (0, iA.x)("daily_drop_ingame_v1")
-               }(FF)
-             }), (FF => {
-               console.error("Couldn't read who the in-game prompts may ask", FF)
-             })), FF = (0, iA.K)(IF) ? 0 : FF + 1,
-             function(FF, cF, IF, KF) {
-               var sF;
-               const AF = (0, iA.z)();
-               if (null === AF || (0, iA.E)()) return;
-               const uF = !FF.isLoggedIn(),
-                 iF = Hc.b.save_prompt_where_v1;
-               if (AF.signIn && uF && "hud_chip" === iF && cF >= 3e5 && !(0, iA.i)() && (0, iA.l)("signIn", "hud")) return void(0, iA.bb)(!0);
-               if (uF && GA(AF)) return;
+             }(xb, {
+               onDrag: kb ? (bb, Lb) => {
+                 gb((Qb => {
+                   const Yb = null !== Qb && void 0 !== Qb ? Qb : hb;
+                   return {
+                     ...Yb,
+                     x: Yb.x + bb,
+                     y: Yb.y + Lb
+                   }
+                 }))
+               } : null,
+               onZoom: ib ? (bb, Lb) => {
+                 gb((Qb => Pr(null !== Qb && void 0 !== Qb ? Qb : hb, bb, Lb, yb, Wb)))
+               } : null,
+               onHover: bb => {
+                 Mb(null === bb ? null : (bb => ({
+ ... (12 more added lines; see GitHub link above)
```

#### 274. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L15567-L15673` → after: `L7034-L7116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R7034) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L7034-L7116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/112.js#L7034-L7116) · [Before (L15567-L15673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/112.js#L15567-L15673)

```diff
-               const bF = FF.dailyDrop;
-               if (null !== bF && AF.dailyDrop && "toast" === Hc.b.daily_drop_ingame_v1 && cF >= 18e4 && "ready" === (null === (sF = (0, uA.j)(bF, KF)) || void 0 === sF ? void 0 : sF.kind) && pF.g.getItem(rA) !== bF.collected.length && (0, iA.p)()) return pF.g.setItem(rA, bF.colle … [truncated]
-               if (cF < 6e5) return;
-               const oF = AF.signIn && uF && (0, sA.b)("signIn");
-               oF && (0, iA.x)("save_prompt_where_v1"), oF && "in_game" === iF && (0, iA.l)("signIn", "in_game") ? ws.j.showInGamePrompt("signIn") : AF.appDownload && !oF && ((0, iA.x)("app_prompt_ingame_v1"), "in_game" === Hc.b.app_prompt_ingame_v1 && (0, iA.l)("appDownload", "in … [truncated]
-             }(cF.current, KF, FF >= 2, IF)
-         }), 1e3);
-         return () => {
-           clearInterval(IF)
-         }
-       }), []), (0, sF.useEffect)((() => (0, oA.f)()), []);
-       const [AF, uF] = (0, sF.useState)(iA.N);
-       return (0, sF.useEffect)((() => (uF((0, iA.N)()), (0, iA.U)((() => {
-         uF((0, iA.N)())
-       })))), []), !AF || FF.isLoggedIn() ? null : (0, rF.jsx)(YA, {})
-     }
- ... (91 more removed lines; see GitHub link above)
+               Ab.setTransform(mb, 0, 0, mb, 0, 0), Ab.clearRect(0, 0, Qb.width, Qb.height), Ab.imageSmoothingEnabled = !1, Ab.fillStyle = cS.L, Ab.fillRect(0, 0, Qb.width, Qb.height), null !== Vb && Ab.drawImage(Vb.canvas, sr(Hb, Sb, Vb.maxX), Sb.y + (Vb.minZ - Hb.minZ) * Sb.scal … [truncated]
+               for (const Fb of null === Yb ? [] : [Yb.backdropImage, Yb.image])
+                 if (null !== Fb) {
+                   const bb = Fb.blocksPerPixel * Sb.scale;
+                   Ab.drawImage(Fb.canvas, sr(Hb, Sb, Fb.region.maxX), Sb.y + (Fb.region.minZ - Hb.minZ) * Sb.scale, Fb.canvas.width * bb, Fb.canvas.height * bb)
+                 } if (Sb.scale >= kr) {
+                 Ab.strokeStyle = "rgba(0, 40, 80, 0.1)", Ab.lineWidth = 1, Ab.beginPath();
+                 for (let bb = Math.floor(-Sb.x / Sb.scale); bb <= Math.ceil((Qb.width - Sb.x) / Sb.scale); bb++) {
+                   const Lb = Math.round(Sb.x + bb * Sb.scale) + .5;
+                   Ab.moveTo(Lb, 0), Ab.lineTo(Lb, Qb.height)
+                 }
+                 for (let bb = Math.floor(-Sb.y / Sb.scale); bb <= Math.ceil((Qb.height - Sb.y) / Sb.scale); bb++) {
+                   const Lb = Math.round(Sb.y + bb * Sb.scale) + .5;
+                   Ab.moveTo(0, Lb), Ab.lineTo(Qb.width, Lb)
+                 }
+                 Ab.stroke()
+ ... (67 more added lines; see GitHub link above)
```

#### 275. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L15676-L15764` → after: `L7127-L7140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R7127) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L7127-L7140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/112.js#L7127-L7140) · [Before (L15676-L15764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/112.js#L15676-L15764)

```diff
-             }, cF)
-           })), (0, rF.jsx)(nI.e, {
-             placement: "bottomLeft"
-           })]
-         })
-       }));
-     var SA = IF(39736),
-       VA = IF(39904),
-       tA = IF(879),
-       RA = IF(4401);
-     var pA = IF(4598);
- 
-     function fA(FF, cF) {
-       (0, sF.useLayoutEffect)((() => {
-         let cF, IF;
-         const KF = requestAnimationFrame((() => {
- ... (73 more removed lines; see GitHub link above)
+             })]
+           })
+         }
+ 
+         function zr(bb, Lb, Qb, Yb) {
+           const Vb = Yb ? ar : 0,
+             Hb = Yb ? ir : 0,
+             Sb = Math.max(1, Qb.width - Vb - (Yb ? ir : 0)),
+             rb = Math.max(1, Qb.height - 2 * Hb),
+             fb = Math.min(Sb / lr(Lb), rb / Nr(Lb));
+           return {
+             x: Vb + (Sb - lr(Lb) * fb) / 2 - (bb.maxX - Lb.maxX) * fb,
+             y: Hb + (rb - Nr(Lb) * fb) / 2 - (Lb.minZ - bb.minZ) * fb,
+             scale: fb
```

#### 276. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L15766-L15771` → after: `L7142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R7142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L7142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/112.js#L7142) · [Before (L15766-L15771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/112.js#L15766-L15771)

```diff
-         }));
-         let AF = performance.now();
-         cF = 0;
-         let bF = null,
-           oF = !document.hidden,
-           rF = !1;
+         }
```

#### 277. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L15773-L15776` → after: `L7144-L7151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R7144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L7144-L7151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/112.js#L7144-L7151) · [Before (L15773-L15776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/112.js#L15773-L15776)

```diff
-         function GF() {
-           const FF = performance.now() - AF,
-             IF = 1e3 * cF / FF;
-           oF && !rF && (null === bF && (bF = IF), RA.d.setFps(IF, bF)), cF = 0, AF = performance.now()
+         function Pr(bb, Lb, Qb, Yb, Vb) {
+           const Hb = Math.min(Vb, Math.max(Yb, bb.scale * Lb)),
+             Sb = Hb / bb.scale;
+           return {
+             x: Qb.x - (Qb.x - bb.x) * Sb,
+             y: Qb.y - (Qb.y - bb.y) * Sb,
+             scale: Hb
+           }
```

#### 278. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L15780-L15781` → after: `L7154-L7155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R7154) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L7154-L7155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/112.js#L7154-L7155) · [Before (L15780-L15781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/112.js#L15780-L15781)

```diff
-         function zF() {
-           cF = 0, AF = performance.now(), clearInterval(kF), kF = setInterval(GF, pA.e)
+         function gr(bb, Lb) {
+           return bb.minX <= Lb.minX && bb.maxX >= Lb.maxX && bb.minZ <= Lb.minZ && bb.maxZ >= Lb.maxZ
```

#### 279. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L15784-L15808` → after: `L7158-L7163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R7158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L7158-L7163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/112.js#L7158-L7163) · [Before (L15784-L15808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/112.js#L15784-L15808)

```diff
-         function BF() {
-           const FF = oF;
-           oF = !document.hidden, !FF && oF && zF()
-         }
-         document.addEventListener("visibilitychange", BF);
-         const JF = (0, QF.o)(cK.r, (FF => {
-           const cF = rF;
-           rF = (0, cK.s)(FF), cF && !rF && zF()
-         }));
-         return () => {
-           sF(), document.removeEventListener("visibilitychange", BF), JF(), clearInterval(kF)
-         }
-       }))), [bF]), fA((() => {
-         var FF;
-         if (IF) {
-           const FF = document.createTextNode("");
- ... (9 more removed lines; see GitHub link above)
+         function Jr(bb, Lb, Qb, Yb) {
+           return {
+             minX: Math.max(Yb.minX, bb.minX - Lb),
+             maxX: Math.min(Yb.maxX, bb.maxX + Lb),
+             minZ: Math.max(Yb.minZ, bb.minZ - Qb),
+             maxZ: Math.min(Yb.maxZ, bb.maxZ + Qb)
```

#### 280. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L15985-L16018` → after: `L7167-L7168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R7167) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L7167-L7168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/112.js#L7167-L7168) · [Before (L15985-L16018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/112.js#L15985-L16018)

```diff
-       function JF() {
-         if (null !== zF.current) return;
-         if (0 === kF.current.length) return;
-         const {
-           width: FF,
-           level: cF
-         } = kF.current.shift();
-         let IF;
-         if (cF !== QF.current.level && cF > QF.current.level !== FF > QF.current.width) {
-           const KF = cF > QF.current.level;
-           IF = KF ? FF : 100 - FF, GF.current.style.transition = "none", GF.current.style.width = KF ? "0%" : "100%", GF.current.offsetWidth
-         } else IF = Math.abs(FF - QF.current.width);
-         const KF = 100 * IF / 20;
-         GF.current.style.transition = `width ${KF}ms linear`, iF(FF), QF.current = {
-           width: FF,
-           level: cF
- ... (18 more removed lines; see GitHub link above)
+         function er(bb) {
+           const Lb = lr(bb),
```

#### 281. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L16020-L16182` → after: `L7170-L7201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R7170) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L7170-L7201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/112.js#L7170-L7201) · [Before (L16020-L16182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/112.js#L16020-L16182)

```diff
-           FF > KF && lA.c.play("exp_collect", .1).rate(1.6 + .5 * Math.random()), sF > cF ? (sF % 5 === 0 && lA.c.play("exp_levelup", .45).rate(.95 + .1 * Math.random()), oF(), kF.current.push({
-             width: 100,
-             level: cF
-           })) : sF < cF && kF.current.push({
-             width: 0,
-             level: cF
-           }), FF === KF && sF === cF || kF.current.push({
-             width: uF,
-             level: sF
-           }), AF(FF), JF()
-         }), 50)
-       })), (0, LF.f)(), (0, rF.jsxs)("div", {
-         className: "AuraBarWrapper",
-         children: [(0, rF.jsxs)("div", {
-           className: "AuraBarLabel SmallTextBold",
-           children: [(0, rF.jsx)(HA.d, {
- ... (147 more removed lines; see GitHub link above)
+           return Math.max(1, Math.ceil(Lb / mr), Math.ceil(Qb / mr), Math.ceil(Math.sqrt(Lb * Qb / Ar)))
+         }
+ 
+         function Kr(bb) {
+           let {
+             region: Lb,
+             blocksPerPixel: Qb
+           } = bb;
+           return `${Lb.minX},${Lb.maxX},${Lb.minZ},${Lb.maxZ},${Qb}`
+         }
+ 
+         function pr(bb, Lb, Qb) {
+           const {
+             region: Yb,
+             blocksPerPixel: Vb
+           } = Lb, Hb = Math.ceil(lr(Yb) / Vb), Sb = Math.ceil(Nr(Yb) / Vb), rb = document.createElement("canvas");
+ ... (16 more added lines; see GitHub link above)
```

#### 282. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L16184-L16294` → after: `L7203-L7211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R7203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L7203-L7211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/112.js#L7203-L7211) · [Before (L16184-L16294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/112.js#L16184-L16294)

```diff
-         }]);
-         const JF = (0, sF.useRef)(null),
-           SF = JSON.stringify(zF ? null !== (FF = IF.label) && void 0 !== FF ? FF : Fu : BF);
-         var VF;
-         return (0, TI.f)(zF || !!BF, JF, SF), zF ? (0, rF.jsxs)("div", {
-           ref: JF,
-           className: "CrosshairText SmallTextBold InteractPrompt",
-           children: [(0, rF.jsx)(vA.d, {
-             noaAction: "alt-fire"
-           }), (0, rF.jsx)(oF.d, {
-             text: null !== (VF = IF.label) && void 0 !== VF ? VF : Fu
-           })]
-         }) : BF ? (0, rF.jsx)("div", {
-           ref: JF,
-           className: "CrosshairText SmallTextBold",
-           children: (0, rF.jsx)(oF.d, {
- ... (95 more removed lines; see GitHub link above)
+           const Ab = fb.createImageData(Hb, Sb);
+           return mb.forEach(((bb, Lb) => {
+             const Yb = bb > 0 ? Qb(bb) : null;
+             if (null === Yb) return;
+             const [Vb, Hb, Sb, rb] = Yb;
+             Ab.data[4 * Lb] = Vb, Ab.data[4 * Lb + 1] = Hb, Ab.data[4 * Lb + 2] = Sb, Ab.data[4 * Lb + 3] = Math.round(255 * rb)
+           })), fb.putImageData(Ab, 0, 0), {
+             ...Lb,
+             canvas: rb
```

#### 283. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L16296-L16334` → after: `L7213-L7227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R7213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L7213-L7227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/112.js#L7213-L7227) · [Before (L16296-L16334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/112.js#L16296-L16334)

```diff
-         },
-         YF = cF => {
-           console.error("Screenshot mode: the photo wasn't saved", cF), kF(FF(cF instanceof Au.b ? "screenshotMode:blank" : "screenshotMode:failed"))
-         };
-       return (0, rF.jsxs)("div", {
-         className: "ScreenshotModeOverlay",
-         children: [(0, rF.jsx)("div", {
-           className: "ScreenshotModeViewfinder",
-           "aria-hidden": !0
-         }), (0, rF.jsx)("div", {
-           className: "ScreenshotModeCentre",
-           "aria-hidden": !0
-         }), KF > 0 && (0, rF.jsx)("div", {
-           className: "ScreenshotModeFlash"
-         }, KF), (0, rF.jsx)("button", {
-           type: "button",
- ... (23 more removed lines; see GitHub link above)
+         }
+ 
+         function Mr(bb) {
+           let {
+             categories: Lb,
+             getCategoryLabel: Qb,
+             onPick: Yb
+           } = bb;
+           return (0, pb.jsx)("div", {
+             className: "StudioHeatmapOverview",
+             children: Lb.map((bb => (0, pb.jsx)(or, {
+               category: bb,
+               label: Qb(bb.gameCategoryId),
+               onPick: () => {
+                 Yb(bb.gameCategoryId)
```

#### 284. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L16336-L16339` → after: `L7229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R7229) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L7229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/112.js#L7229) · [Before (L16336-L16339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/112.js#L16336-L16339)

```diff
-             })()
-           },
-           children: (0, rF.jsx)(yF.b, {
-             name: "camera-alt"
+             }, bb.gameCategoryId)))
```

#### 285. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L16341-L16594` → after: `L7231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R7231) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L7231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/112.js#L7231) · [Before (L16341-L16594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/112.js#L16341-L16594)

```diff
-         }), null !== uF ? (0, rF.jsx)("div", {
-           className: "ScreenshotModeNote",
-           role: "status",
-           children: uF
-         }) : bF.length > 0 && (0, rF.jsxs)("button", {
-           type: "button",
-           className: "ScreenshotModeNote ScreenshotModeSaveNote",
-           onClick: () => {
-             if (GF.current) return;
-             GF.current = !0;
-             const [FF] = ou;
-             Gu(ou.slice(1));
-             const cF = cF => {
-               console.warn("Screenshot mode: downloading a photo the share sheet didn't take", cF), (0, uu.d)(FF, FF.name), QF("saved", FF)
-             };
-             (0, iu.k)(FF).then((IF => {
- ... (238 more removed lines; see GitHub link above)
+         }
```

#### 286. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L16596-L16650` → after: `L7233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R7233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L7233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/112.js#L7233) · [Before (L16596-L16650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/112.js#L16596-L16650)

```diff
-     function gu(FF, cF, IF, KF, sF) {
-       return {
-         x: (0, mu.q)(FF, IF, sF),
-         y: (0, mu.q)(cF, KF, sF)
-       }
-     }
-     const Wu = (0, sF.memo)((function(FF) {
-       let {
-         value: cF,
-         onChange: IF
-       } = FF;
-       const KF = (0, sF.useRef)(null),
-         AF = (0, sF.useRef)(null),
-         [uF, iF] = (0, sF.useState)(null),
-         bF = (0, sF.useCallback)((() => {
-           const FF = KF.current;
- ... (39 more removed lines; see GitHub link above)
+         function or(bb) {
```

#### 287. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L16652-L16746` → after: `L7235-L7245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R7235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L7235-L7245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/112.js#L7235-L7245) · [Before (L16652-L16746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/112.js#L16652-L16746)

```diff
-             x: uF,
-             y: bF
-           } = Eu(FF.clientX, FF.clientY, sF);
-           uF = iK.d.clamp(uF, 0, 1), bF = iK.d.clamp(bF, 0, 1);
-           const [rF, GF, kF, QF] = cF.map((FF => iK.d.clamp(FF, 0, 1))), YF = Math.hypot(uF - rF, bF - GF), zF = Math.hypot(uF - kF, bF - QF), BF = YF <= zF ? "p1" : "p2";
-           ("p1" === BF ? YF : zF) > .12 || (AF.current = BF, iF(BF), IF.setPointerCapture(FF.pointerId), oF(FF.clientX, FF.clientY))
-         }), [oF, cF]),
-         kF = (0, sF.useCallback)((FF => {
-           AF.current && oF(FF.clientX, FF.clientY)
-         }), [oF]),
-         QF = (0, sF.useCallback)((FF => {
-           AF.current = null, iF(null), FF.currentTarget.hasPointerCapture(FF.pointerId) && FF.currentTarget.releasePointerCapture(FF.pointerId)
-         }), []);
-       return (0, rF.jsxs)("div", {
-         className: "CubicBezierEasingEditor",
-         children: [(0, rF.jsx)("canvas", {
- ... (79 more removed lines; see GitHub link above)
+             category: Lb,
+             label: Qb,
+             onPick: Vb
+           } = bb;
+           const Hb = (0, Yb.useMemo)((() => (0, cS.P)(Lb.heatmap)), [Lb.heatmap]),
+             Sb = (0, Yb.useMemo)((() => ZS(Lb.heatmap)), [Lb]),
+             rb = (0, Yb.useMemo)((() => (0, cS.e)(Hb)), [Hb]),
+             fb = (0, Yb.useMemo)((() => (0, cS.w)((0, cS.f)(Hb))), [Hb]);
+           return (0, pb.jsxs)("button", {
+             className: "StudioHeatmapTile",
+             onClick: Vb,
```

#### 288. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L16750-L16752` → after: `L7279-L7282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R7279) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L7279-L7282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/112.js#L7279-L7282) · [Before (L16750-L16752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/112.js#L16750-L16752)

```diff
-               type: "number",
-               step: "any",
-               value: IF[cF],
+               ref: rb,
+               type: "file",
+               accept: ".bloxdschem",
+               hidden: !0,
```

#### 289. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L16754-L16757` → after: `L7284-L7287`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R7284) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L7284-L7287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/112.js#L7284-L7287) · [Before (L16754-L16757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/112.js#L16754-L16757)

```diff
-                 const sF = Number.parseFloat(FF.target.value);
-                 if (Number.isNaN(sF)) return;
-                 const AF = [IF[0], IF[1], IF[2]];
-                 AF[cF] = sF, KF(AF)
+                 var Lb;
+                 const Qb = bb.currentTarget,
+                   Yb = null === (Lb = Qb.files) || void 0 === Lb ? void 0 : Lb[0];
+                 Qb.value = "", void 0 !== Yb && Vb(Yb)
```

#### 290. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L16759-L16856` → after: `L7289`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R7289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L7289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/112.js#L7289) · [Before (L16759-L16856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/112.js#L16759-L16856)

```diff
-             })]
-           }, FF)))
-         })]
-       })
-     }
-     const ui = (0, sF.memo)((function(FF) {
-         var cF, IF, KF;
-         let {
-           keyframe: AF,
-           anchor: iF,
-           hasOutgoingSegment: bF,
-           onClose: oF,
-           onApply: GF,
-           onDelete: kF,
-           onUseCurrentCamera: QF
-         } = FF;
- ... (82 more removed lines; see GitHub link above)
+             }), Lb && (0, pb.jsxs)(lb.ab, {
```

#### 291. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L16858-L16941` → after: `L7291-L7294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R7291) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L7291-L7294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/112.js#L7291-L7294) · [Before (L16858-L16941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/112.js#L16858-L16941)

```diff
-               children: "Use current view"
-             }), (0, rF.jsx)(WI.m, {
-               className: "ReplayViewerCompactButton",
-               onClick: pF,
-               children: "Apply"
-             }), (0, rF.jsx)(WI.J, {
-               className: "ReplayViewerCompactButton",
-               onClick: fF,
-               children: "Delete"
-             })]
-           })]
-         })
-       })),
-       ii = (0, sF.memo)((function(FF) {
-         var cF, IF, KF;
-         let {
- ... (68 more removed lines; see GitHub link above)
+               children: [(0, pb.jsx)(Nb.b, {
+                 name: "xmark"
+               }), Sb("Remove schematic")]
+             }), (0, pb.jsxs)(lb.ab, {
```

#### 292. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L16943` → after: `L7296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R7296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L7296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/112.js#L7296) · [Before (L16943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/112.js#L16943)

```diff
-                 YF()
+                 (0, XY.g)(rb.current)
```

#### 293. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L16945-L16947` → after: `L7298-L7300`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R7298) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L7298-L7300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/112.js#L7298-L7300) · [Before (L16945-L16947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/112.js#L16945-L16947)

```diff
-               children: (0, rF.jsx)("span", {
-                 children: " Clear range "
-               })
+               children: [(0, pb.jsx)(Nb.b, {
+                 name: "upload"
+               }), Sb("Upload schematic")]
```

#### 294. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L16950-L17030` → after: `L7303-L7315`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R7303) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L7303-L7315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/112.js#L7303-L7315) · [Before (L16950-L17030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/112.js#L16950-L17030)

```diff
-         })
-       }));
-     var bi = IF(4794);
- 
-     function oi(FF) {
-       FF.stopPropagation()
-     }
- 
-     function ri(FF) {
-       let {
-         cluster: cF,
-         KJ: IF,
-         onSeek: KF
-       } = FF;
-       const [sF] = cF.markers, AF = cF.markers.length, uF = cF.markers.every((FF => FF.tone === sF.tone));
-       return (0, rF.jsx)(XF.h, {
- ... (65 more removed lines; see GitHub link above)
+         }
+ 
+         function Ir(bb) {
+           const Lb = Math.floor(bb / 3600),
+             Qb = Math.floor(bb % 3600 / 60),
+             Yb = String(bb % 60).padStart(2, "0");
+           return Lb > 0 ? `${Lb}:${String(Qb).padStart(2,"0")}:${Yb}` : `${Qb}:${Yb}`
+         }
+ 
+         function Er(bb, Lb, Qb) {
+           return null === Qb ? function(bb, Lb) {
+             return 1 === Lb ? bb("studio:heatmapPositionCountOne") : bb("studio:heatmapPositionCount", {
+               count: (0, fb.N)(Lb)
```

#### 295. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L17032-L17062` → after: `L7317-L7319`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R7317) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L7317-L7319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/112.js#L7317-L7319) · [Before (L17032-L17062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/112.js#L17032-L17062)

```diff
-           }
-           return AF.flatMap((FF => {
-             const KF = FF.markers.filter((FF => FF.mG >= cF)),
-               sF = 0 === KF.length ? -1 : du(KF[0].mG, cF, IF);
-             return sF >= 0 && sF <= 100 ? [{
-               left: sF,
-               markers: KF
-             }] : []
-           }))
-         }(cF.markers, IF, KF, bF.track, bF.marker) : []), [cF.markers, KF, IF, bF]);
-         return (0, rF.jsx)("div", {
-           ref: iF,
-           className: "ReplayTimelineMoments",
-           children: GF.map((FF => (0, rF.jsx)(ri, {
-             cluster: FF,
-             KJ: AF,
- ... (15 more removed lines; see GitHub link above)
+           }(bb, Lb) : function(bb, Lb) {
+             return 1 === Lb ? bb("studio:heatmapEventCountOne") : bb("studio:heatmapEventCount", {
+               count: (0, fb.N)(Lb)
```

#### 296. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L17064-L17207` → after: `L7321-L7341`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R7321) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L7321-L7341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/112.js#L7321-L7341) · [Before (L17064-L17207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/112.js#L17064-L17207)

```diff
-           }, {
-             value: "all",
-             label: "All"
-           }],
-           value: cF.scope,
-           onChange: cF.onScopeChange,
-           ariaLabel: "Moments shown",
-           keepsFocus: !0
-         })
-       })),
-       Qi = (0, sF.memo)((function(FF) {
-         var cF, IF;
-         let {
-           maxTick: KF,
-           displayTick: AF,
-           KJ: iF,
- ... (128 more removed lines; see GitHub link above)
+           }(bb, Lb)
+         }
+ 
+         function Or(bb) {
+           return String(Number(bb.toPrecision(2)))
+         }
+ 
+         function Br(bb, Lb) {
+           return (Qb, Yb, Vb) => {
+             var Hb, Sb;
+             if (null === Lb) return bb("studio:heatmapEventColumnReadout", {
+               x: Qb,
+               z: Yb,
+               count: (0, fb.N)(Vb)
+             });
+             const rb = null !== (Hb = null === (Sb = Lb.values[Qb]) || void 0 === Sb ? void 0 : Sb[Yb]) && void 0 !== Hb ? Hb : 0;
+ ... (5 more added lines; see GitHub link above)
```

#### 297. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L17209-L17235` → after: `L7343-L7361`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R7343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L7343-L7361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/112.js#L7343-L7361) · [Before (L17209-L17235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/112.js#L17209-L17235)

```diff
-           }), [Kc, QF, kF]),
-           rc = (0, sF.useCallback)(((FF, cF) => IF => {
-             0 === IF.button && (IF.stopPropagation(), hF(null), Kc(), QF(), aF.current = {
-               fromTick: FF,
-               startX: IF.clientX,
-               startY: IF.clientY,
-               didDrag: !1,
-               track: cF
-             }, OF({
-               fromTick: FF,
-               previewTick: FF,
-               track: cF
-             }), IF.currentTarget.setPointerCapture(IF.pointerId))
-           }), [Kc, QF]),
-           Gc = (0, sF.useCallback)((FF => {
-             if (!HF) return;
- ... (11 more removed lines; see GitHub link above)
+           }
+         }
+ 
+         function hr(bb, Lb) {
+           return (Qb, Yb, Vb, Hb) => {
+             var Sb, rb, mb;
+             if (null === Lb) return bb("studio:heatmapEventBlockReadout", {
+               x: Qb,
+               y: Yb,
+               z: Vb,
+               count: (0, fb.N)(Hb)
+             });
+             const Ab = null !== (Sb = null === (rb = Lb.frequencies[Qb]) || void 0 === rb || null === (mb = rb[Yb]) || void 0 === mb ? void 0 : mb[Vb]) && void 0 !== Sb ? Sb : 0;
+             return bb("studio:heatmapEventBlockReadoutWithPlayers", {
+               x: Qb,
+               y: Yb,
+ ... (3 more added lines; see GitHub link above)
```

#### 298. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L17237-L17272` → after: `L7363-L7374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R7363) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L7363-L7374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/112.js#L7363-L7374) · [Before (L17237-L17272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/112.js#L17237-L17272)

```diff
-           }), [HF, sc, Ac]),
-           kc = (0, sF.useCallback)((FF => {
-             if (!HF) return;
-             FF.stopPropagation();
-             const cF = aF.current,
-               IF = "detail" === HF.track ? sc(FF.clientX) : Ac(FF.clientX);
-             cF && !cF.didDrag ? oc(cF.fromTick, FF.currentTarget) : IF !== HF.fromTick && zF(HF.fromTick, IF), OF(null), aF.current = null, FF.currentTarget.releasePointerCapture(FF.pointerId)
-           }), [HF, zF, oc, sc, Ac]),
-           Qc = (0, sF.useCallback)((FF => {
-             if (0 !== FF.button) return;
-             hF(null), QF();
-             const cF = sc(FF.clientX);
-             qF.current = {
-               pointerId: FF.pointerId,
-               startX: FF.clientX,
-               startY: FF.clientY,
- ... (20 more removed lines; see GitHub link above)
+           }
+         }
+ 
+         function tr(bb, Lb, Qb) {
+           return (Yb, Vb, Hb) => {
+             var Sb, rb, mb, Ab;
+             return bb("studio:heatmapPerPositionColumnReadout", {
+               x: Yb,
+               z: Vb,
+               share: Or(Hb),
+               count: (0, fb.N)(null !== (Sb = null === (rb = Lb.values[Yb]) || void 0 === rb ? void 0 : rb[Vb]) && void 0 !== Sb ? Sb : 0),
+               players: (0, fb.N)(null !== (mb = null === (Ab = Qb.values[Yb]) || void 0 === Ab ? void 0 : Ab[Vb]) && void 0 !== mb ? mb : 0)
```

#### 299. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L17274-L17296` → after: `L7376-L7388`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R7376) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L7376-L7388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/112.js#L7376-L7388) · [Before (L17274-L17296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/112.js#L17274-L17296)

```diff
-           }), [sc]),
-           zc = (0, sF.useCallback)((FF => {
-             const cF = qF.current;
-             if (!cF || cF.pointerId !== FF.pointerId) return;
-             if (qF.current = null, FF.currentTarget.releasePointerCapture(FF.pointerId), !cF.didSelect) return Kc(), void Fc(cF.startTick, !0);
-             const IF = sc(FF.clientX),
-               KF = Math.min(cF.startTick, IF),
-               sF = Math.max(cF.startTick, IF),
-               AF = {
-                 startTick: KF,
-                 endTick: sF
-               };
-             nF(AF);
-             const uF = eF.current;
-             if (!uF) return;
-             const iF = uF.getBoundingClientRect(),
- ... (7 more removed lines; see GitHub link above)
+           }
+         }
+ 
+         function Cr(bb, Lb, Qb) {
+           return (Yb, Vb, Hb, Sb) => {
+             var rb, mb, Ab, Fb, wb, Xb;
+             return bb("studio:heatmapPerPositionBlockReadout", {
+               x: Yb,
+               y: Vb,
+               z: Hb,
+               share: Or(Sb),
+               count: (0, fb.N)(null !== (rb = null === (mb = Lb.frequencies[Yb]) || void 0 === mb || null === (Ab = mb[Vb]) || void 0 === Ab ? void 0 : Ab[Hb]) && void 0 !== rb ? rb : 0),
+               players: (0, fb.N)(null !== (Fb = null === (wb = Qb.frequencies[Yb]) || void 0 === wb || null === (Xb = wb[Vb]) || void 0 === Xb ? void 0 : Xb[Hb]) && void 0 !== Fb ? Fb : 0)
```

#### 300. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L17367-L17407` → after: `L7391-L7416`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R7391) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L7391-L7416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/112.js#L7391-L7416) · [Before (L17367-L17407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/112.js#L17367-L17407)

```diff
-         }), [KF, MF, gF, EF, fF]);
-         const Lc = du(wF, EF, gF),
-           Cc = Uu(wF, KF),
-           xc = Uu(EF, KF),
-           ac = KF > 0 ? Uu(gF, KF) : 100,
-           qc = null !== oF,
-           Pc = null !== (cF = null === oF || void 0 === oF ? void 0 : oF.inTick) && void 0 !== cF ? cF : 0,
-           Tc = null !== (IF = null === oF || void 0 === oF ? void 0 : oF.outTick) && void 0 !== IF ? IF : KF,
-           dc = Uu(Pc, KF),
-           Xc = Math.max(Uu(Tc, KF) - dc, 0),
-           yc = du(Math.max(Pc, EF), EF, gF),
-           lc = du(Math.min(Tc, gF), EF, gF),
-           Hc = Math.max(lc - yc, 0),
-           Oc = qc && Tc >= EF && Pc <= gF,
-           Uc = du(Pc, EF, gF),
-           hc = du(Tc, EF, gF),
- ... (25 more removed lines; see GitHub link above)
+         }
+ 
+         function qr(bb, Lb) {
+           return null !== Lb && void 0 !== Lb ? Lb : bb("Positions per Block")
+         }
+ 
+         function ur(bb, Lb, Qb, Yb, Vb) {
+           return bb("studio:heatmapTimeSliderText", {
+             time: Ir(Lb * Qb),
+             count: Er(bb, Yb, Vb)
+           })
+         }
+ 
+         function cr(bb) {
+           let {
+             title: Lb,
+ ... (10 more added lines; see GitHub link above)
```

#### 301. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L17409-L17476` → after: `L7418-L7424`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R7418) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L7418-L7424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/112.js#L7418-L7424) · [Before (L17409-L17476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/112.js#L17409-L17476)

```diff
-                 left: `${sF}%`
-               },
-               onPointerDown: rc(IF, cF),
-               onPointerMove: Gc,
-               onPointerUp: kc,
-               onPointerCancel: kc,
-               "aria-label": `Camera keyframe at tick ${IF}`
-             }, `cam-${cF}-${IF}`)
-           }), [rc, UF, kc, HF, KF, Gc, gF, EF]),
-           KI = (0, sF.useCallback)((FF => HF && FF === HF.previewTick ? HF.fromTick : FF), [HF]);
-         return KF <= 0 ? null : (0, rF.jsxs)("div", {
-           className: "ReplayTimeline",
-           children: [UF && ic && (0, KA.createPortal)((0, rF.jsx)(ui, {
-             keyframe: ic,
-             anchor: UF,
-             hasOutgoingSegment: bc,
- ... (52 more removed lines; see GitHub link above)
+                 background: (0, cS.q)()
+               }
+             }), null !== Qb && Qb.max > 0 && (0, pb.jsx)("div", {
+               className: "StudioHeatmapLegendTicks",
+               children: Lr(Qb, Yb).map((bb => {
+                 const Lb = 100 * bb.position + "%";
+                 return (0, pb.jsx)("span", {
```

#### 302. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L17478` → after: `L7426-L7427`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R7426) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L7426-L7427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/112.js#L7426-L7427) · [Before (L17478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/112.js#L17478)

```diff
-                     left: `${Zc}%`
+                     left: Lb,
+                     transform: `translateX(-${Lb})`
```

#### 303. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L17480-L17507` → after: `L7429-L7431`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R7429) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L7429-L7431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/112.js#L7429-L7431) · [Before (L17480-L17507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/112.js#L17480-L17507)

```diff
-                   "aria-hidden": !0
-                 }), (0, rF.jsx)("div", {
-                   className: "ReplayTimelineMarkMarker Out Overview",
-                   style: {
-                     left: `${jc}%`
-                   },
-                   "aria-hidden": !0
-                 })]
-               }), uc.map((FF => II(FF, "overview", KI(FF)))), (0, rF.jsx)("div", {
-                 className: "ReplayTimelineViewport",
-                 style: {
-                   left: `${xc}%`,
-                   width: `${Math.max(ac-xc,.5)}%`
-                 }
-               }), (0, rF.jsx)("button", {
-                 type: "button",
- ... (12 more removed lines; see GitHub link above)
+                   children: "perPosition" === Yb ? Or(bb.count) : (0, fb.N)(bb.count)
+                 }, bb.count)
+               }))
```

#### 304. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L17509-L17525` → after: `L7433-L7524`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R7433) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L7433-L7524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/112.js#L7433-L7524) · [Before (L17509-L17525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/112.js#L17509-L17525)

```diff
-           }), (0, rF.jsxs)("div", {
-             className: "ReplayTimelineDetailSection",
-             children: [(0, rF.jsxs)("div", {
-               className: "ReplayTimelineDetailHeader",
-               children: [(0, rF.jsx)("span", {
-                 className: "ReplayTimelineSectionLabel",
-                 children: "Timeline"
-               }), GF && (0, rF.jsx)(ki, {
-                 moments: GF
-               }), (0, rF.jsxs)("span", {
-                 className: "ReplayTimelineDetailRange",
-                 children: [yu(EF, iF), " \u2013 ", yu(gF, iF), fF > 1 && (0, rF.jsx)("span", {
-                   className: "ReplayTimelineZoomBadge",
-                   children: lu(fF)
-                 })]
-               })]
- ... (1 more removed lines; see GitHub link above)
+           })
+         }
+ 
+         function yr() {
+           const {
+             t: bb
+           } = (0, Gb.F)();
+           return (0, pb.jsxs)("div", {
+             className: "StudioHeatmapLegendKey StudioHeatmapPlayersKey",
+             children: [(0, pb.jsx)("span", {
+               className: "StudioHeatmapLegendTitle",
+               children: bb("Where players were")
+             }), (0, pb.jsx)("div", {
+               className: "StudioHeatmapLegendGradient",
+               style: {
+                 background: (0, cS.i)()
+ ... (76 more added lines; see GitHub link above)
```

#### 305. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L17527-L17550` → after: `L7526-L7535`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R7526) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L7526-L7535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/112.js#L7526-L7535) · [Before (L17527-L17550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/112.js#L17527-L17550)

```diff
-               className: "ReplayTimelineDetailTrack",
-               onPointerDown: Qc,
-               onPointerMove: Yc,
-               onPointerUp: zc,
-               onPointerCancel: zc,
-               role: "slider",
-               "aria-label": "Recording timeline",
-               "aria-valuemin": EF,
-               "aria-valuemax": gF,
-               "aria-valuenow": wF,
-               tabIndex: 0,
-               children: [FI.map((FF => {
-                 const cF = du(FF, EF, gF);
-                 return (0, rF.jsx)("div", {
-                   className: "ReplayTimelineSecondMarker Detail",
-                   style: {
- ... (8 more removed lines; see GitHub link above)
+               children: [(0, pb.jsx)("div", {
+                 className: "StudioHeatmapTimeAxisLine"
+               }), (0, pb.jsx)("div", {
+                 className: "StudioHeatmapTimeAxisPicked",
+                 style: null === rb ? {
+                   left: "0%",
+                   right: "0%"
+                 } : {
+                   left: rb / kb * 100 + "%",
+                   right: 100 * (1 - (rb + 1) / kb) + "%"
```

#### 306. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L17552-L17559` → after: `L7537-L7538`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R7537) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L7537-L7538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/112.js#L7537-L7538) · [Before (L17552-L17559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/112.js#L17552-L17559)

```diff
-               }), mc && (0, rF.jsx)("div", {
-                 className: "ReplayTimelineMarkMarker In Detail",
-                 style: {
-                   left: `${Uc}%`
-                 },
-                 "aria-label": `Play range start at tick ${Pc}`
-               }), nc && (0, rF.jsx)("div", {
-                 className: "ReplayTimelineMarkMarker Out Detail",
+               }), zb.map((bb => (0, pb.jsx)("div", {
+                 className: "StudioHeatmapTimeAxisLabel SmallTextLight",
```

#### 307. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L17561` → after: `L7540`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R7540) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L7540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/112.js#L7540) · [Before (L17561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/112.js#L17561)

```diff
-                   left: `${hc}%`
+                   left: bb / ib * 100 + "%"
```

#### 308. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L17563-L17579` → after: `L7542-L7545`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R7542) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L7542-L7545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/112.js#L7542-L7545) · [Before (L17563-L17579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/112.js#L17563-L17579)

```diff
-                 "aria-label": `Play range end at tick ${Tc}`
-               }), Wc && Nc && (0, rF.jsx)("div", {
-                 className: "ReplayTimelineSelectionRegion Detail",
-                 style: {
-                   left: `${wc}%`,
-                   width: `${gc}%`
-                 }
-               }), GF && (0, rF.jsx)(Gi, {
-                 moments: GF,
-                 viewStart: EF,
-                 viewEnd: gF,
-                 KJ: iF,
-                 onSeekMoment: vF
-               }), cI.map((FF => II(FF, "detail", KI(FF)))), (0, rF.jsx)("button", {
-                 type: "button",
-                 className: uF()("ReplayTimelinePlayhead Detail", {
- ... (1 more removed lines; see GitHub link above)
+                 children: Ir(bb)
+               }, bb))), (0, pb.jsx)("div", {
+                 className: Sb()("StudioHeatmapTimeAxisPoint", {
+                   StudioHeatmapTimeAxisPointIdle: null === rb
```

#### 309. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L17582` → after: `L7548`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R7548) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L7548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/112.js#L7548) · [Before (L17582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/112.js#L17582)

```diff
-                   left: `${Lc}%`
+                   left: 100 * Pb + "%"
```

#### 310. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L17584-L17694` → after: `L7550-L7566`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R7550) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L7550-L7566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/112.js#L7550-L7566) · [Before (L17584-L17694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/112.js#L17584-L17694)

```diff
-                 onPointerDown: Bc("detail"),
-                 onPointerMove: Jc,
-                 onPointerUp: Sc,
-                 onPointerCancel: Sc,
-                 "aria-label": "Scrub playhead"
-               })]
-             }), (0, rF.jsxs)("div", {
-               className: "ReplayTimelineWheelHint",
-               children: [(0, rF.jsx)("span", {
-                 className: "Select",
-                 children: "Drag timeline to select"
-               }), " \xb7 Scroll to zoom \xb7 Drag playhead to scrub"]
-             })]
-           })]
-         })
-       }));
- ... (95 more removed lines; see GitHub link above)
+                 role: "slider",
+                 tabIndex: 0,
+                 "aria-label": mb("Time into the game"),
+                 "aria-valuemin": 0,
+                 "aria-valuemax": Tb * Xb,
+                 "aria-valuenow": null === rb ? void 0 : rb * Xb,
+                 "aria-valuetext": null === rb ? mb("Whole game") : ur(mb, rb, Xb, lb, Hb),
+                 onKeyDown: bb => {
+                   const Lb = {
+                     ArrowRight: Zr(rb, 1, Tb),
+                     ArrowUp: Zr(rb, 1, Tb),
+                     ArrowLeft: Zr(rb, -1, Tb),
+                     ArrowDown: Zr(rb, -1, Tb),
+                     Home: 0,
+                     End: Tb
+                   } [bb.key];
+ ... (1 more added lines; see GitHub link above)
```

#### 311. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L17788-L17938` → after: `L7571-L7659`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R7571) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L7571-L7659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/112.js#L7571-L7659) · [Before (L17788-L17938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/112.js#L17788-L17938)

```diff
-         }), (0, rF.jsxs)("div", {
-           className: "ReplayFreecamVerticalButtons",
-           children: [(0, rF.jsx)("button", {
-             type: "button",
-             className: "ReplayFreecamVerticalButton",
-             "aria-label": "Freecam up",
-             ...cF("freeCamUp"),
-             children: (0, rF.jsx)(yF.b, {
-               name: "angle-up",
-               className: "ReplayFreecamVerticalIcon"
-             })
-           }), (0, rF.jsx)("button", {
-             type: "button",
-             className: "ReplayFreecamVerticalButton",
-             "aria-label": "Freecam down",
-             ...cF("freeCamDown"),
- ... (135 more removed lines; see GitHub link above)
+         }
+         var vr = Qb(8451);
+         const Rr = 500;
+         const dr = (0, Yb.lazy)((() => Promise.all([Qb.e(298), Qb.e(297), Qb.e(322), Qb.e(323), Qb.e(320), Qb.e(330), Qb.e(324), Qb.e(329), Qb.e(327), Qb.e(319), Qb.e(332), Qb.e(326), Qb.e(295), Qb.e(289)]).then((() => Qb(43986)))));
+ 
+         function bf(bb) {
+           var Lb, Qb;
+           let {
+             category: Vb,
+             eventName: Hb,
+             timelineState: rb,
+             timelineProgress: fb,
+             playersTimeline: mb,
+             pickedInterval: Ab,
+             onPickInterval: Fb,
+             is3D: wb,
+ ... (73 more added lines; see GitHub link above)
```

#### 312. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L17940-L17983` → after: `L7661-L7679`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R7661) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L7661-L7679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/112.js#L7661-L7679) · [Before (L17940-L17983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/112.js#L17940-L17983)

```diff
-             const IF = null === (cF = FF.target.files) || void 0 === cF ? void 0 : cF[0];
-             if (FF.target.value = "", !IF) return;
-             const KF = new FileReader;
-             KF.onload = () => {
-               Gc(new Uint8Array(KF.result), {
-                 fileName: IF.name
-               })
-             }, KF.onerror = () => {
-               (0, ei.g)(KF.error)
-             }, KF.readAsArrayBuffer(IF)
-           }), [Gc]),
-           Qc = (0, sF.useCallback)((() => {
-             const FF = () => {
-               null !== JF.current && (0, Mi.e)(JF.current)
-             };
-             (0, eu.o)() ? (0, eu.h)().then((FF => {
- ... (28 more removed lines; see GitHub link above)
+             return vS(null === Ab || null === jb ? hb : null !== (bb = jb.allHeightsGrids[Ab]) && void 0 !== bb ? bb : {
+               ...Cb,
+               values: {}
+             }, Cb)
+           }), [hb, jb, Ab, Cb]), yb = (0, Yb.useMemo)((() => {
+             var bb;
+             if (null === Ab || null === jb) return RS(Mb, ub);
+             return RS(null !== (bb = jb.heatmapsByInterval[Ab]) && void 0 !== bb ? bb : {
+               min: Mb.min,
+               max: Mb.max,
+               frequencies: {},
+               totalCount: 0,
+               maxCount: 0
+             }, ub)
+           }), [Mb, jb, Ab, ub]), Wb = Tb && null !== ob && (null === Ab || null !== mb), Db = (0, Yb.useMemo)((() => {
+             var bb;
+ ... (3 more added lines; see GitHub link above)
```

#### 313. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L17985-L18016` → after: `L7681-L7688`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R7681) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L7681-L7688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/112.js#L7681-L7688) · [Before (L17985-L18016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/112.js#L17985-L18016)

```diff
-             "written" !== cF && "downloaded" !== cF || (() => {
-               const FF = uI.NotificationProvider.showAlertPopup({
-                 title: "Recording saved",
-                 disableBackground: !0
-               });
-               setTimeout((() => {
-                 FF.tearDownNotification()
-               }), 1e3)
-             })()
-           }), []),
-           zc = (0, sF.useCallback)((FF => {
-             YF.gameBridge.send("replayAction", FF)
-           }), []),
-           Bc = (0, sF.useCallback)((FF => {
-             VF((cF => Hu(cF, FF)))
-           }), []),
- ... (16 more removed lines; see GitHub link above)
+           }), [tb, mb, Ab, Cb]), Ub = (0, Yb.useMemo)((() => {
+             var bb;
+             return null === Ab ? Bb : null !== (bb = null === mb || void 0 === mb ? void 0 : mb.heatmapsByInterval[Ab]) && void 0 !== bb ? bb : {
+               min: Bb.min,
+               max: Bb.max,
+               frequencies: {},
+               totalCount: 0,
+               maxCount: 0
```

#### 314. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L18018-L18038` → after: `L7690-L7737`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R7690) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L7690-L7737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/112.js#L7690-L7737) · [Before (L18018-L18038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/112.js#L18018-L18038)

```diff
-           }), [Qc, Yc, Bc]);
-         (0, UF.c)("replayUiActionRequested", Jc);
-         const Sc = (0, sF.useCallback)((FF => {
-             YF.gameBridge.send("setReplayCameraMode", FF)
-           }), []),
-           Vc = CF ? WI.e : WI.m,
-           tc = jF && !NF ? WI.m : WI.e,
-           Rc = jF && NF ? WI.m : WI.e;
-         return (0, rF.jsxs)("div", {
-           className: "ReplayViewerOverlay",
-           children: [(0, rF.jsx)(zi, {
-             enabled: EF
-           }), gF && (0, rF.jsx)(fi, {}), (0, rF.jsx)("input", {
-             ref: JF,
-             type: "file",
-             accept: Mu.b,
- ... (5 more removed lines; see GitHub link above)
+           }), [Bb, mb, Ab]), Zb = (0, Yb.useMemo)((() => Wb ? function(bb, Lb) {
+             const Qb = {};
+             for (const [Hb, Sb] of Object.entries(bb.values)) {
+               const bb = Number(Hb),
+                 rb = {};
+               for (const [Qb, Hb] of Object.entries(Sb)) {
+                 var Yb, Vb;
+                 const Sb = Number(Qb);
+                 rb[Sb] = dS(Hb, null !== (Yb = null === (Vb = Lb.values[bb]) || void 0 === Vb ? void 0 : Vb[Sb]) && void 0 !== Yb ? Yb : 0)
+               }
+               Qb[bb] = rb
+             }
+             return {
+               ...bb,
+               values: Qb
+             }
+ ... (32 more added lines; see GitHub link above)
```

#### 315. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L18040-L18214` → after: `L7739-L7829`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R7739) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L7739-L7829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/112.js#L7739-L7829) · [Before (L18040-L18214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/112.js#L18040-L18214)

```diff
-             children: [(0, rF.jsx)("button", {
-               type: "button",
-               className: "ReplayViewerCollapseTab",
-               onClick: () => {
-                 fF ? MF(!1) : CF ? MF(!0) : (0, vF.e)()
-               },
-               "aria-expanded": !fF,
-               "aria-label": fF ? "Expand replay viewer" : "Collapse replay viewer",
-               children: (0, rF.jsx)(yF.b, {
-                 name: fF ? "angle-up" : "angle-down"
-               })
-             }), !fF && (0, rF.jsxs)("div", {
-               className: "ReplayViewerBarBody",
-               children: [CF && aF > 0 && (0, rF.jsx)(Qi, {
-                 maxTick: qF,
-                 displayTick: lF,
- ... (159 more removed lines; see GitHub link above)
+             children: [(0, pb.jsxs)("div", {
+               className: "StudioHeatmapExpandedHeader",
+               children: [(0, pb.jsx)(lb.ab, {
+                 onClick: Jb,
+                 children: Kb("Back to all categories")
+               }), (0, pb.jsxs)("span", {
+                 className: "StudioHeatmapExpandedName",
+                 children: [gb, (0, pb.jsx)(qb.c, {
+                   hoverInfo: null === Hb ? VL : `${Kb("Counts only include events recorded with a position.")} ${VL}`,
+                   placement: "bottom"
+                 })]
+               }), (0, pb.jsxs)("div", {
+                 className: "StudioHeatmapExpandedViews",
+                 children: [(0, pb.jsx)(lb.ab, {
+                   active: !wb,
+                   onClick: () => {
+ ... (75 more added lines; see GitHub link above)
```

#### 316. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L18216-L18282` → after: `L7831-L7840`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R7831) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L7831-L7840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/112.js#L7831-L7840) · [Before (L18216-L18282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/112.js#L18216-L18282)

```diff
-                 }), (0, rF.jsxs)("div", {
-                   className: "ReplayViewerControlsGroup TimeGroup",
-                   children: [(0, rF.jsxs)("div", {
-                     className: "ReplayViewerTimecodeContainer",
-                     children: [(0, rF.jsxs)("span", {
-                       className: "ReplayViewerTimecode",
-                       children: [(0, rF.jsx)("span", {
-                         className: "ReplayViewerTimecodeNow",
-                         children: yu(lF, dF)
-                       }), (0, rF.jsx)("span", {
-                         className: "ReplayViewerTimecodeDivider",
-                         children: "/"
-                       }), (0, rF.jsx)("span", {
-                         className: "ReplayViewerTimecodeTotal",
-                         children: yu(qF, dF)
-                       })]
- ... (51 more removed lines; see GitHub link above)
+                 }), null !== ob && (0, pb.jsxs)("label", {
+                   className: "StudioHeatmapPerPositionToggle",
+                   children: [(0, pb.jsx)("input", {
+                     type: "checkbox",
+                     checked: Tb,
+                     onChange: bb => {
+                       kb(bb.target.checked)
+                     }
+                   }), (0, pb.jsx)("span", {
+                     children: Kb("Divide by player positions")
```

#### 317. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L18284-L18375` → after: `L7842-L7867`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R7842) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L7842-L7867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/112.js#L7842-L7867) · [Before (L18284-L18375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/112.js#L18284-L18375)

```diff
-                 }), (0, rF.jsxs)("div", {
-                   className: "ReplayViewerControlsRightSide",
-                   children: [(0, rF.jsxs)("div", {
-                     className: "ReplayViewerControlsGroup RecordKeyframeGroup",
-                     children: [(0, rF.jsxs)(WI.m, {
-                       className: "ReplayViewerActionButton",
-                       onClick: () => {
-                         zc("replayRecordKeyframe")
-                       },
-                       disabled: !CF,
-                       children: [(0, rF.jsx)(vA.d, {
-                         noaAction: "replayRecordKeyframe",
-                         padHidesKey: !0
-                       }), (0, rF.jsx)("span", {
-                         children: " Record keyframe "
-                       })]
- ... (76 more removed lines; see GitHub link above)
+                 })]
+               })]
+             }), (0, pb.jsxs)("div", {
+               className: "StudioHeatmapExpandedTimeline",
+               children: [(0, pb.jsx)(lb.ab, {
+                 active: null === Ab,
+                 onClick: Ob,
+                 children: Kb("Show all")
+               }), null !== jb && (0, pb.jsxs)(pb.Fragment, {
+                 children: [(0, pb.jsx)(lb.ab, {
+                   className: "StudioHeatmapExpandedPlay",
+                   pressed: Ib,
+                   onClick: Eb,
+                   children: (0, pb.jsx)(Nb.b, {
+                     name: Ib ? "pause" : "play"
+                   })
+ ... (10 more added lines; see GitHub link above)
```

#### 318. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L18378-L18380` → after: `L7873-L7875`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R7873) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L7873-L7875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/112.js#L7873-L7875) · [Before (L18378-L18380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/112.js#L18378-L18380)

```diff
-               }), (0, rF.jsx)("div", {
-                 className: "ReplayViewerEmptyState",
-                 children: !CF && "Load a recording to begin playback"
+               }), null === jb && (0, pb.jsxs)("span", {
+                 className: "StudioHeatmapExpandedTimelineStatus SmallTextLight",
+                 children: ["loading" === rb.status && Kb("Loading times into the game..."), "error" === rb.status && Kb("Times into the game are unavailable right now."), "loaded" === rb.status && Kb("No times into the game were recorded.")]
```

#### 319. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L18382-L18396` → after: `L7877-L7883`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R7877) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L7877-L7883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/112.js#L7877-L7883) · [Before (L18382-L18396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/112.js#L18382-L18396)

```diff
-             })]
-           })]
-         })
-       }));
-     var Pi = IF(1582);
- 
-     function Ti() {
-       const [, FF] = (0, sF.useState)(0);
-       return (0, bF.e)("replayViewer|uiVisibilityChanged", (() => {
-           FF((FF => FF + 1))
-         })), (0, bF.e)("replayViewer|replayLoaded", (() => {
-           FF((FF => FF + 1))
-         })),
-         function() {
-           if (!(0, Pi.f)()) return {};
+             }), eb]
+           });
+           var HL, SL
+         }
+ 
+         function Lf(bb, Lb, Qb) {
+           var Yb, Vb, Hb, Sb;
```

#### 320. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L18398` → after: `L7885`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R7885) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L7885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/112.js#L7885) · [Before (L18398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/112.js#L18398)

```diff
-               [Bi.d]: "true"
+               ...null === bb || void 0 === bb ? void 0 : bb.heatmapsByInterval
```

#### 321. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L18400-L18634` → after: `L7887-L7909`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R7887) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L7887-L7909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/112.js#L7887-L7909) · [Before (L18400-L18634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/112.js#L18400-L18634)

```diff
-             cF = (0, Ji.e)();
-           for (const {
-               group: IF,
-               dataAttr: KF
-             }
-             of Bi.h) KF && !cF[IF] && (FF[KF] = "true");
-           return FF
-         }()
-     }
-     var di = IF(36422),
-       Xi = IF(2502),
-       yi = IF(10734);
-     const li = new Set(Object.values(ps.s));
-     var Hi = IF(10720),
-       Oi = IF(2512);
-     const Ui = (0, sF.memo)((function() {
- ... (219 more removed lines; see GitHub link above)
+             fb = {
+               ...null === bb || void 0 === bb ? void 0 : bb.allHeightsGrids
+             };
+           let mb = null !== (Yb = null === bb || void 0 === bb ? void 0 : bb.lastInterval) && void 0 !== Yb ? Yb : -1,
+             Ab = null !== (Vb = null === bb || void 0 === bb ? void 0 : bb.area) && void 0 !== Vb ? Vb : null,
+             Fb = null !== (Hb = null === bb || void 0 === bb ? void 0 : bb.uQ) && void 0 !== Hb ? Hb : 1 / 0,
+             wb = null !== (Sb = null === bb || void 0 === bb ? void 0 : bb.cQ) && void 0 !== Sb ? Sb : -1 / 0;
+           for (const [Xb, Gb] of Object.entries(Lb)) {
+             if (Gb.totalCount <= 0) continue;
+             const bb = Number(Xb),
+               Lb = (0, cS.P)(Gb);
+             rb[bb] = Gb, fb[bb] = Lb, mb = Math.max(mb, bb);
+             const Qb = ZS(Gb);
+             Ab = null === Ab ? Qb : nS(Ab, Qb), Fb = Math.min(Fb, Gb.min[1]), wb = Math.max(wb, Gb.max[1])
+           }
+           return null === Ab ? null : {
+ ... (7 more added lines; see GitHub link above)
```

#### 322. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L18708-L18712` → after: `L7912-L7930`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R7912) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L7912-L7930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/112.js#L7912-L7930) · [Before (L18708-L18712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/112.js#L18708-L18712)

```diff
-       },
-       afterFrame: FF => {
-         const cF = setTimeout(FF, 0);
-         return () => {
-           clearTimeout(cF)
+ 
+         function Qf(bb, Lb, Qb, Yb) {
+           const Vb = function(bb, Lb) {
+             return Lf(null, bb, Lb)
+           }(bb, Lb);
+           if (null === Qb) return Vb;
+           if (null === Vb) return {
+             ...Qb,
+             heatmapsByInterval: {},
+             allHeightsGrids: {}
+           };
+           const Hb = Math.max(Vb.lastInterval, Qb.lastInterval);
+           return {
+             ...Vb,
+             lastInterval: null === Yb ? Hb : Math.min(Hb, Yb - 1),
+             area: nS(Vb.area, Qb.area),
+ ... (3 more added lines; see GitHub link above)
```

#### 323. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L18714-L18751` → after: `L7932-L7937`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R7932) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L7932-L7937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/112.js#L7932-L7937) · [Before (L18714-L18751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/112.js#L18714-L18751)

```diff
-       }
-     };
-     class Ab {
-       constructor() {
-         let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Kb.e,
-           cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : sb,
-           IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {};
-         this.idle = FF, this.frames = cF, this.onHiddenMount = IF, this.waiting = [], this.cancelIdle = null, this.cancelFrame = null, this.cancelAfterFrame = null, this.starvedFrames = 0, this.shown = !1
-       }
-       request(FF) {
-         let cF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-         return this.shown ? (FF(), () => {}) : (cF ? this.waiting.unshift(FF) : this.waiting.push(FF), this.schedule(), () => {
-           const cF = this.waiting.indexOf(FF);
-           cF >= 0 && (this.waiting.splice(cF, 1), this.settle())
-         })
-       }
- ... (22 more removed lines; see GitHub link above)
+         const Yf = 2e4;
+ 
+         function Vf(bb) {
+           return (0, pb.jsx)(Hf, {
+             ...bb
+           }, bb.game.gameAnalyticsId)
```

#### 324. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L18753-L18811` → after: `L7939-L8018`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R7939) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L7939-L8018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/112.js#L7939-L8018) · [Before (L18753-L18811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/112.js#L18753-L18811)

```diff
-       }
-       settle() {
-         0 === this.waiting.length && this.stop()
-       }
-       stop() {
-         var FF, cF, IF;
-         null === (FF = this.cancelIdle) || void 0 === FF || FF.call(this), this.cancelIdle = null, null === (cF = this.cancelFrame) || void 0 === cF || cF.call(this), this.cancelFrame = null, null === (IF = this.cancelAfterFrame) || void 0 === IF || IF.call(this), this.cancelAfte … [truncated]
-       }
-     }
-     const ub = (0, sF.createContext)(null);
- 
-     function ib(FF) {
-       let {
-         children: cF,
-         first: IF = !1
-       } = FF;
- ... (43 more removed lines; see GitHub link above)
+ 
+         function Hf(bb) {
+           var Lb;
+           let {
+             game: Vb,
+             statRequest: Hb,
+             onStatRequestApplied: rb
+           } = bb;
+           const {
+             t: fb
+           } = (0, Gb.F)(), {
+             userContext: mb,
+             isUserContextUpdating: Ab
+           } = (0, Tb.e)(), [Fb, wb] = (0, Yb.useState)(null), [Xb, kb] = (0, Yb.useState)(null), ib = vQ((() => Cb.b.getGamePlayerHeatmap(mb, Vb.gameAnalyticsId).then((bb => bb.heatmapsByCategory))), [mb, Vb.gameAnalyticsId], !Ab, "Failed to load player heatmaps"), ab = vQ((() => … [truncated]
+             gameCategoryId: Fb,
+             response: bb
+ ... (64 more added lines; see GitHub link above)
```

#### 325. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L18813-L18819` → after: `L8020-L8048`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R8020) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L8020-L8048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/112.js#L8020-L8048) · [Before (L18813-L18819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/112.js#L18813-L18819)

```diff
-                 panel: cF,
-                 slot: IF,
-                 slotSelected: KF,
-                 slotUnavailable: sF
-               } = wF(FF), AF = document.documentElement.style;
-               return AF.setProperty("--InventoryPanelColour", cF), AF.setProperty("--InventorySlotColour", IF), AF.setProperty("--InventorySlotSelectedColour", KF), AF.setProperty("--InventorySlotUnavailableColour", sF), () => {
-                 AF.removeProperty("--InventoryPanelColour"), AF.removeProperty("--InventorySlotColour"), AF.removeProperty("--InventorySlotSelectedColour"), AF.removeProperty("--InventorySlotUnavailableColour")
+                 progress: bb,
+                 loadedUntil: Qb
+               } = Hb;
+               return null !== Hb.timeline ? {
+                 timelineState: {
+                   status: "loaded",
+                   data: Hb.timeline
+                 },
+                 progress: bb,
+                 loadedUntil: Qb
+               } : "loading" === bb ? {
+                 timelineState: {
+                   status: "loading"
+                 },
+                 progress: bb,
+                 loadedUntil: Qb
+ ... (13 more added lines; see GitHub link above)
```

#### 326. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L18821-L18822` → after: `L8050-L8059`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R8050) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L8050-L8059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/112.js#L8050-L8059) · [Before (L18821-L18822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/112.js#L18821-L18822)

```diff
-             }), [FF])
-           }(), (0, sF.useLayoutEffect)((() => GF.whenShown((() => {
+             }), [Hb, Lb])
+           }(Vb.gameAnalyticsId, Fb), zb = RQ(ib), Pb = (0, Yb.useMemo)((() => "loaded" === ib.status ? function(bb) {
+             const Lb = [];
+             for (const [Qb, Yb] of Object.entries(bb)) Yb.totalCount > 0 && Lb.push({
+               gameCategoryId: Qb,
+               heatmap: Yb,
+               players: null
+             });
+             return Lb.sort(((bb, Lb) => bb.gameCategoryId.localeCompare(Lb.gameCategoryId)))
+           }(ib.data) : []), [ib]), gb = (0, Yb.useMemo)((() => {
```

#### 327. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L18824-L19023` → after: `L8061-L8066`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R8061) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L8061-L8066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/112.js#L8061-L8066) · [Before (L18824-L19023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/112.js#L18824-L19023)

```diff
-             null === (FF = kF.current) || void 0 === FF || FF.classList.remove("PreMounted")
-           }))), [GF]), (0, rF.jsxs)(rF.Fragment, {
-             children: [(0, rF.jsxs)("div", {
-               ref: kF,
-               className: uF()("InGameUi", {
-                 PreMounted: !GF.shown,
-                 Hidden: FF,
-                 HiddenByCamera: cF,
-                 HiddenByPostMatch: IF,
-                 ChatFoldedByPostMatch: KF,
-                 HiddenByWorldPanel: null !== AF,
-                 WorldPanelTouchControl: "touchControls" === AF
-               }),
-               ...oF,
-               children: [(0, rF.jsxs)(ib, {
-                 children: [(0, rF.jsx)(Ei, {}), (0, rF.jsx)(WK.e, {}), (0, rF.jsx)(Ks, {})]
- ... (184 more removed lines; see GitHub link above)
+             return function(bb, Lb) {
+               const Qb = new Map;
+               for (const Vb of bb) {
+                 var Yb;
+                 const bb = null !== (Yb = Qb.get(Vb.eventType)) && void 0 !== Yb ? Yb : [];
+                 bb.push(Vb), Qb.set(Vb.eventType, bb)
```

#### 328. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L19025-L19030` → after: `L8068-L8136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R8068) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L8068-L8136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/112.js#L8068-L8136) · [Before (L19025-L19030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/112.js#L19025-L19030)

```diff
-               uF = iF(cF), AF = KF.getBoundingClientRect().width
-             };
-           bF();
-           let oF = 0;
-           const rF = () => {
-               cancelAnimationFrame(oF), oF = requestAnimationFrame(bF)
+               return [...Qb.entries()].map((bb => {
+                 let [Qb, Yb] = bb;
+                 const Vb = Yb.reduce(((bb, Lb) => bb + Lb.heatmap.totalCount), 0);
+                 if (1 === Yb.length) {
+                   const bb = Yb[0].eventValue;
+                   return {
+                     eventType: Qb,
+                     name: "" === bb ? Qb : `${Qb}: ${bb}`,
+                     count: Vb,
+                     values: []
+                   }
+                 }
+                 const Hb = Yb.map((bb => ({
+                   eventValue: bb.eventValue,
+                   label: "" === bb.eventValue ? Lb : bb.eventValue,
+                   count: bb.heatmap.totalCount
+ ... (53 more added lines; see GitHub link above)
```

#### 329. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L19032-L19111` → after: `L8138-L8176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R8138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L8138-L8176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/112.js#L8138-L8176) · [Before (L19032-L19111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/112.js#L19032-L19111)

```diff
-             GF = new ResizeObserver((() => {
-               const {
-                 width: FF,
-                 height: cF
-               } = KF.getBoundingClientRect();
-               FF === AF && cF === uF || rF()
-             }));
-           return GF.observe(KF), window.addEventListener("resize", rF), () => {
-             GF.disconnect(), window.removeEventListener("resize", rF), cancelAnimationFrame(oF), sF.style.removeProperty("zoom")
-           }
-         }), [FF, cF, IF, KF])
-       }(uF, iF, KF, cF.content), (0, TI.f)(AF && cF.hasText, iF, cF.content), (0, rF.jsx)("div", {
-         ref: uF,
-         className: "MiddleTextFit",
-         children: (0, rF.jsx)(Bu, {
-           ref: iF,
- ... (64 more removed lines; see GitHub link above)
+             Zb = bb => {
+               DS(bb) !== DS(Xb) && (kb(bb), jb(null))
+             },
+             nb = Pb.some((bb => bb.gameCategoryId === Fb));
+           (0, Yb.useEffect)((() => {
+             "ready" !== zb || null === Fb || nb || (wb(null), kb(null), jb(null), yb())
+           }), [zb, Fb, nb]);
+           const vb = (0, Yb.useRef)(null);
+           jS(Hb, rb, (bb => {
+             var Lb;
+             if ("heatmap" !== bb.key || "loading" === zb) return !1;
+             const Qb = function(bb, Lb) {
+                 const Qb = bb.gameCategory;
+                 return null !== Qb && Lb.includes(Qb) ? {
+                   gameCategoryId: Qb,
+                   event: null === bb.eventType ? null : {
+ ... (23 more added lines; see GitHub link above)
```

#### 330. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L19113-L19123` → after: `L8178-L8219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R8178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L8178-L8219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/112.js#L8178-L8219) · [Before (L19113-L19123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/112.js#L19113-L19123)

```diff
-             ref: CF,
-             children: [(0, rF.jsxs)("div", {
-               className: "InGameHeader",
-               children: [(0, rF.jsxs)("div", {
-                 className: "InGameHeaderLogo",
-                 onMouseDown: FF => {
-                   FF.stopPropagation(), FF.preventDefault()
-                 },
-                 onClick: () => {
-                   tF.c.set({
-                     openEverythingMenuName: ps.q.SETTINGS
+             title: fb("Heatmap"),
+             hoverInfo: fb(null === eb ? "Where players spent their time over the past week, one map per game category. Brighter areas are where players were recorded more often." : "Where the picked event happened over the past week, over where players were in faint grey. Brighte … [truncated]
+             status: zb,
+             hasData: Pb.length > 0,
+             headerActions: (0, pb.jsx)("span", {
+               className: "StudioHeatmapPeriod SmallTextLight",
+               children: fb("Past week")
+             }),
+             legend: null === bL ? (0, pb.jsx)(Wr, {}) : void 0,
+             children: [null === bL && (0, pb.jsx)(Mr, {
+               categories: Pb,
+               getCategoryLabel: Rb,
+               onPick: Ub
+             }), null !== bL && (0, pb.jsx)(bf, {
+               category: bL,
+               eventName: eb,
+ ... (26 more added lines; see GitHub link above)
```

#### 331. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L19125-L19161` → after: `L8221-L8224`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R8221) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L8221-L8224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/112.js#L8221-L8224) · [Before (L19125-L19161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/112.js#L19125-L19161)

```diff
-                 },
-                 children: [(0, rF.jsx)(dA.b, {
-                   showFace: !0,
-                   loading: !1
-                 }), "bloxd.io"]
-               }), (0, rF.jsx)("div", {
-                 className: "InGameHeaderSpacer"
-               }), (0, rF.jsxs)("div", {
-                 className: "InGameHeaderGameName",
-                 children: [null === VF && (0, rF.jsx)(dA.b, {}), null !== VF && (0, rF.jsxs)(rF.Fragment, {
-                   children: [VF, DF && ` ${DF}`]
-                 })]
-               }), (0, rF.jsx)("div", {
-                 className: "InGameHeaderSpacer"
-               }), (0, rF.jsx)("div", {
-                 className: "InGameHeaderLobbyName",
- ... (21 more removed lines; see GitHub link above)
+                 })).catch((bb => {
+                   console.error("Failed to load a schematic for the heatmap", bb), Lb === cb.current && ub({
+                     status: "error",
+                     message: fb("That file couldn't be read as a schematic.")
```

#### 332. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L19163-L19202` → after: `L8226-L8234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R8226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L8226-L8234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/112.js#L8226-L8234) · [Before (L19163-L19202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/112.js#L19163-L19202)

```diff
-                 })
-               }), (0, rF.jsx)(tu, {})]
-             }), (0, rF.jsx)(CA, {
-               show: KF.showFPS,
-               asText: AF
-             }), !GF && KF.showCoordinates && (0, rF.jsx)(qA, {}), !GF && KF.showChunkCoordinates && (0, rF.jsx)(PA, {}), (0, rF.jsx)(Su, {})]
-           }), (0, rF.jsx)("div", {
-             className: "TopLeftElements",
-             "data-holds-camera-keeper": "",
-             children: (0, rF.jsx)("div", {
-               className: "InGameHeaderAndChat",
-               "data-holds-camera-keeper": "",
-               children: cF && (0, rF.jsx)(WF.d, {})
-             })
-           })]
-         })
- ... (24 more removed lines; see GitHub link above)
+                 }))
+               },
+               onRemoveSchematic: yb,
+               label: Rb(bL.gameCategoryId),
+               onBack: () => {
+                 Ub(null)
+               },
+               eventPicker: LL
+             }, bL.gameCategoryId)]
```

#### 333. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L19204-L19494` → after: `L8236-L8243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R8236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L8236-L8243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/112.js#L8236-L8243) · [Before (L19204-L19494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/112.js#L19204-L19494)

```diff
-         }) : null
-       }))
-   },
-   6544: (FF, cF, IF) => {
-     IF.d(cF, {
-       e: () => iF
-     });
-     var KF = IF(83),
-       sF = IF(440),
-       AF = IF(2441),
-       uF = IF(1490);
- 
-     function iF(FF) {
-       let {
-         text: cF
-       } = FF;
- ... (275 more removed lines; see GitHub link above)
+         }
+         var Sf = Qb(40);
+ 
+         function rf(bb) {
+           return `studioEventFlow:${bb}`
+         }
+ 
+         function ff(bb) {
```

#### 334. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L19496-L19501` → after: `L8245-L8247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R8245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L8245-L8247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/112.js#L8245-L8247) · [Before (L19496-L19501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/112.js#L19496-L19501)

```diff
-           const KF = FF && null !== (IF = cF.amount) && void 0 !== IF ? IF : 1;
-           DF.gameBridge.send("removeInventoryItem", {
-             slot: CF,
-             amount: KF,
-             drop: !0
-           })
+           const Qb = Sf.j.getItem(rf(bb));
+           if ("object" !== typeof Qb || null === Qb) return wV;
+           return null !== (Lb = lV(JSON.stringify(Qb), (bb => bb)).shape) && void 0 !== Lb ? Lb : wV
```

#### 335. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L19503-L19549` → after: `L8249-L8269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R8249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L8249-L8269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/112.js#L8249-L8269) · [Before (L19503-L19549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/112.js#L19503-L19549)

```diff
-       }));
-       const HF = FF => {
-           DF.gameBridge.send("selectHotbarSlot", FF), cF(FF)
-         },
-         OF = FF => {
-           HF((CF + FF + LF.k) % LF.k)
-         };
-       let nF, ZF = null,
-         NF = null,
-         wF = FF => FF => {},
-         EF = FF => cF => {
-           HF(FF)
-         },
-         gF = FF => FF => {},
-         WF = [];
-       if (QF) {
- ... (31 more removed lines; see GitHub link above)
+ 
+         function mf(bb) {
+           const [Lb, Qb] = (0, Yb.useState)((() => ({
+             gameAnalyticsId: bb,
+             shape: ff(bb)
+           })));
+           let Vb = Lb;
+           Lb.gameAnalyticsId !== bb && (Vb = {
+             gameAnalyticsId: bb,
+             shape: ff(bb)
+           }, Qb(Vb)), (0, Yb.useEffect)((() => {
+             ! function(bb, Lb) {
+               0 !== Lb.nodes.length ? Sf.j.setItem(rf(bb), Lb) : Sf.j.removeItem(rf(bb))
+             }(Lb.gameAnalyticsId, Lb.shape)
+           }), [Lb]);
+           const Hb = (0, Yb.useCallback)((bb => {
+ ... (5 more added lines; see GitHub link above)
```

#### 336. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L19551-L19643` → after: `L8271-L8325`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R8271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L8271-L8325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/112.js#L8271-L8325) · [Before (L19551-L19643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/112.js#L19551-L19643)

```diff
-             })]
-           }), !bF && (0, pF.jsxs)(pF.Fragment, {
-             children: [(0, pF.jsx)(mF, {}), (0, pF.jsx)("div", {
-               className: "HotBarFiller"
-             })]
-           }), (0, pF.jsx)("div", {
-             className: "HotBarGameItemsContainer",
-             children: new Array(10).fill(0).map(((FF, cF) => (0, pF.jsx)(JF.b, {
-               idx: cF,
-               draggedInfo: ZF,
-               specialItemInfo: NF,
-               craftFlyHoldbackInfo: (0, MF.k)(WF, cF),
-               setHovered: wF(cF),
-               pointerDown: EF(cF),
-               pointerUp: gF(cF),
-               variation: nF,
- ... (77 more removed lines; see GitHub link above)
+             }))
+           }), []);
+           return [Vb.shape, Hb]
+         }
+         const Af = "24h",
+           Ff = {
+             "1h": "studio:ccuPeriod1h",
+             "24h": "studio:ccuPeriod24h",
+             "7d": "studio:ccuPeriod7d",
+             "30d": "studio:ccuPeriod30d"
+           };
+ 
+         function wf(bb) {
+           var Lb, Qb, Vb, Hb;
+           let {
+             game: Sb,
+ ... (39 more added lines; see GitHub link above)
```

#### 337. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L19645-L19796` → after: `L8327-L8347`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R8327) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L8327-L8347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/112.js#L8327-L8347) · [Before (L19645-L19796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/112.js#L19645-L19796)

```diff
-           })]
-         })
-       })),
-       mF = (0, KF.memo)((function(FF) {
-         var cF, IF;
-         let {
-           touchKey: KF = !1
-         } = FF;
-         const sF = (0, bF.c)(),
-           AF = (0, oF.f)(),
-           iF = (0, lF.f)(),
-           kF = KF && null !== (cF = null === iF || void 0 === iF ? void 0 : iF.opens) && void 0 !== cF ? cF : null;
-         return (0, pF.jsx)("div", {
-           className: KF ? zF()("TouchInventoryKey ShopKey", {
-             Hidden: !sF || AF,
-             ShopKeyGlow: null !== kF
- ... (136 more removed lines; see GitHub link above)
+           }), [Rb])), HL = (0, Yb.useMemo)((() => "loaded" !== db.status ? null : nQ(db.data, (bb => bb), {
+             categoryLabelOf: wb
+           })), [db, wb]);
+           jS(rb, mb, (bb => {
+             const Lb = "eventsPerGame" === bb.key ? {
+               status: Rb.status,
+               bars: YL,
+               setPicks: tb
+             } : "playersPerEvent" === bb.key ? {
+               status: db.status,
+               bars: HL,
+               setPicks: ub
+             } : null;
+             if (null === Lb) return yb(null), !1;
+             if ("loading" === Lb.status) return !1;
+             const Qb = "eventsPerGame" === bb.key && "match" === bb.selection.eventType,
+ ... (5 more added lines; see GitHub link above)
```

#### 338. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L19798-L19904` → after: `L8349-L8382`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R8349) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L8349-L8382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/112.js#L8349-L8382) · [Before (L19798-L19904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/112.js#L19798-L19904)

```diff
-               enchantable: IF,
-               salvageable: KF
-             } = bF.gameBridge.latest("stationItems");
-             return "Enchanting Table" === FF ? !0 === IF[cF] : "Salvaging Table" === FF && !0 === KF[cF]
-           }(pF, xF);
-         return (0, QF.jsxs)("div", {
-           className: AF()("InvenItem", {
-             Highlighted: HF && OF,
-             Selected: fF,
-             HotbarHighlighted: MF,
-             HoverDisabled: eF
-           }),
-           onPointerEnter: () => {
-             null === kF || void 0 === kF || kF(!0)
-           },
-           onPointerLeave: () => {
- ... (91 more removed lines; see GitHub link above)
+               eventValue: Vb
+             } = bb.selection;
+             return yb(null === Yb || null === Vb ? null : {
+               key: bb.key,
+               picks: Yb,
+               eventValue: Vb,
+               id: bb.id,
+               answerId: Ab
+             }), !0
+           })), jS(rb, mb, (bb => {
+             if ("eventFlow" !== bb.key) return Db(null), !1;
+             const {
+               eventType: Lb,
+               eventValue: Qb
+             } = bb.selection;
+             return Db(null === Lb || null === Qb ? null : {
+ ... (18 more added lines; see GitHub link above)
```

#### 339. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L19906-L19908` → after: `L8384-L8394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R8384) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L8384-L8394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/112.js#L8384-L8394) · [Before (L19906-L19908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/112.js#L19906-L19908)

```diff
-               return 0
-             }));
-             for (const FF of KF) {
+             }),
+             FL = (0, Yb.useMemo)((() => null === fL ? [] : fL.emptySeries.map((bb => {
+               let {
+                 minuteMs: Lb
+               } = bb;
+               return {
+                 dateMs: Lb,
+                 value: null
+               }
+             }))), [fL]),
+             wL = (0, Yb.useMemo)((() => null === fL ? [] : mL.map((bb => {
```

#### 340. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L19910-L19933` → after: `L8396-L8415`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R8396) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L8396-L8415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/112.js#L8396-L8415) · [Before (L19910-L19933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/112.js#L19910-L19933)

```diff
-               const {
-                 name: KF,
-                 ranks: sF,
-                 cosmetics: AF
-               } = cF.byId[FF], iF = [], bF = null !== (YF = null === (zF = IF[FF]) || void 0 === zF || null === (BF = zF.tags) || void 0 === BF ? void 0 : BF.flatMap((FF => 0 === FF.length ? FF : [...FF, String.fromCharCode(8198)]))) && void 0 !== YF ? YF : [];
-               iF.push(...bF), iF.push(...(0, tF.x)(sF, KF, (null === AF || void 0 === AF ? void 0 : AF.nameColour) === uF.e || null === AF || void 0 === AF ? void 0 : AF.nameColour)), oF[FF] ??= {}, oF[FF].name = iF
-             }
- 
-             function JF(FF, IF) {
-               if (oF[FF] && void 0 !== oF[FF][IF]) {
-                 if ("name" === IF) {
-                   const {
-                     name: KF,
-                     cosmetics: sF
-                   } = cF.byId[FF];
-                   return (0, MF.jsxs)("div", {
- ... (8 more removed lines; see GitHub link above)
+               const Vb = null !== (Lb = null === (Qb = fL.absolute[bb.gameCategory]) || void 0 === Qb || null === (Yb = Qb[bb.eventType]) || void 0 === Yb ? void 0 : Yb[bb.eventValue]) && void 0 !== Lb ? Lb : [],
+                 Hb = new Map(Vb.map((bb => {
+                   let {
+                     minuteMs: Lb,
+                     eventCount: Qb
+                   } = bb;
+                   return [Lb, Qb]
+                 })));
+               return {
+                 label: hS(bb, Fb),
+                 colour: BS(bb.colourIndex, QL.ccu),
+                 values: fL.emptySeries.map((bb => {
+                   var Lb;
+                   let {
+                     minuteMs: Qb
+                   } = bb;
+ ... (4 more added lines; see GitHub link above)
```
