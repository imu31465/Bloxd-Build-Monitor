# Changed — Bundle Modifications Report (Part 049 / 118)

- **Updated at**: `2026-12-12T01:22 JST`
- **Part**: `49 / 118` (**289** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 048](part-048.md) · [Part 050 →](part-050.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/319.js` (u5xdw.1043d2f9 → bvbs3a.145410a6 · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/319.js` (25 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d)

#### 17. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L248-L249` → after: `L1073-L1112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR1073) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L1073-L1112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/319.js#L1073-L1112) · [Before (L248-L249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/319.js#L248-L249)

```diff
-           dispose() {
-             super.dispose(), this.onLoadObservable.clear(), this._delayedOnLoad = null, this._delayedOnError = null, this._buffer = null
+         }),
+         Sx = xx => ({
+           ref: hx.scrollBlocker,
+           draggable: fx,
+           onPointerDown: Ex => {
+             cx("mouse" === Ex.pointerType), "mouse" !== Ex.pointerType && hx.press(Ex.nativeEvent, Ex.currentTarget, xx)
+           },
+           onDragStart: Ex => {
+             ! function(xx) {
+               xx.dataTransfer.effectAllowed = "move", xx.dataTransfer.setData("text/plain", "")
+             }(Ex), clearTimeout(Tx.current), Tx.current = setTimeout((() => {
+               vx(xx)
+             }))
+           },
+           onDragEnd: px
+         });
+ ... (24 more added lines; see GitHub link above)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L251-L336` → after: `L1114-L1154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR1114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L1114-L1154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/319.js#L1114-L1154) · [Before (L251-L336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/319.js#L251-L336)

```diff
-           static Parse(Wr, or, mr) {
-             if (Wr.customType) {
-               const rr = nr.e.Instantiate(Wr.customType).Parse(Wr, or, mr);
-               return Wr.samplingMode && rr.updateSamplingMode && rr._samplingMode && rr._samplingMode !== Wr.samplingMode && rr.updateSamplingMode(Wr.samplingMode), rr
-             }
-             if (Wr.isCube && !Wr.isRenderTarget) return rr._CubeTextureParser(Wr, or, mr);
-             const xr = void 0 !== Wr.internalTextureUniqueId;
-             if (!Wr.name && !Wr.isRenderTarget && !xr) return null;
-             let Vr;
-             if (xr) {
-               const rr = or.pD().getLoadedTexturesCache();
-               for (const or of rr)
-                 if (or.uniqueId === Wr.internalTextureUniqueId) {
-                   Vr = or;
-                   break
-                 }
- ... (70 more removed lines; see GitHub link above)
+         },
+         off: () => null === Ex ? {} : Yx("off")
+       }
+     }
+     const GE = "(max-width: 600px)",
+       uE = .6,
+       aE = 120;
+ 
+     function RE(xx, Ex) {
+       return Ex.offsetHeight + (parseFloat(getComputedStyle(xx).rowGap) || 0)
+     }
+ 
+     function tE(xx) {
+       let {
+         snapshot: Ex,
+         context: Hx,
+ ... (25 more added lines; see GitHub link above)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L338-L340` → after: `L1156-L1169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR1156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L1156-L1169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/319.js#L1156-L1169) · [Before (L338-L340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/319.js#L338-L340)

```diff
-           static CreateFromBase64String(Wr, or, mr, xr, Vr) {
-             let Zr = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : rr.TRILINEAR_SAMPLINGMODE;
-             return new rr("data:" + or, mr, xr, Vr, Zr, arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null, arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null, Wr, !1, arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : 5, void 0 … [truncated]
+         }), [Bx, ox, fx, vx]);
+         const Tx = (0, Kx.useRef)(null);
+         return (0, Kx.useLayoutEffect)((() => {
+           if (null === Hx) return;
+           const xx = Tx.current;
+           if (Tx.current = vx, !1 !== xx || !vx) return;
+           const Ex = ox.current,
+             Kx = fx.current,
+             rx = cx.current,
+             Bx = null === rx || void 0 === rx ? void 0 : rx.querySelector(".AchievementCabinetBadge.Picked");
+           if (Ex && Kx && rx && Bx) {
+             const xx = Bx.getBoundingClientRect(),
+               Hx = rx.getBoundingClientRect().top - xx.top;
+             Hx > 0 && Hx < RE(Ex, Kx) + xx.height && (rx.scrollTop -= Hx)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L342-L352` → after: `L1171-L1284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR1171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L1171-L1284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/319.js#L1171-L1284) · [Before (L342-L352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/319.js#L342-L352)

```diff
-           static LoadFromDataString(Wr, or, mr) {
-             let xr = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
-               Vr = arguments.length > 4 ? arguments[4] : void 0,
-               Zr = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
-               dr = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : rr.TRILINEAR_SAMPLINGMODE,
-               Rr = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
-               gr = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : null,
-               Xr = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 5,
-               nr = arguments.length > 10 ? arguments[10] : void 0,
-               Sr = arguments.length > 11 ? arguments[11] : void 0;
-             return "data:" !== Wr.substring(0, 5) && (Wr = "data:" + Wr), new rr(Wr, mr, Vr, Zr, dr, Rr, gr, or, xr, Xr, void 0, void 0, nr, Sr)
+         }), [ox, fx, cx, vx, Hx]), vx
+       }({
+         cabinet: Ax,
+         column: Rx,
+         showcase: tx,
+         shelves: ax
+       }, wx && Ex.showcase.length > 0), Fx = (0, Kx.useMemo)((() => (0, qx.g)(Ex, bx)), [Ex, bx]), {
+         after: Xx
+       } = (0, cx.h)(ax, "y", `${nx}|${Dx}|${Fx.length>0}`), {
+         saveShowcase: Vx
+       } = Hx, Ix = (0, gx.e)(), Ux = dE(Ex.showcase, Vx && !Ix ? xx => {
+         Vx(xx).catch((xx => {
+           console.warn("Couldn't save the achievement showcase", xx)
+         }))
+       } : null, ax), kx = (0, Kx.useMemo)((() => Qx.map((xx => ({
+         set: xx,
+ ... (98 more added lines; see GitHub link above)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L354-L480` → after: `L1286-L1369`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR1286) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L1286-L1369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/319.js#L1286-L1369) · [Before (L354-L480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/319.js#L354-L480)

```diff
-         }, (() => {
-           const Vr = "function" === typeof Symbol && Symbol.metadata ? Object.create(wr[Symbol.metadata] ?? null) : void 0;
-           Wr = [(0, xr.G)()], or = [(0, xr.G)()], Br = [(0, xr.G)()], pr = [(0, xr.G)()], Kr = [(0, xr.G)()], Lr = [(0, xr.G)()], lr = [(0, xr.G)()], Qr = [(0, xr.G)()], Fr = [(0, xr.G)()], ar = [(0, xr.G)()], Cr = [(0, xr.G)()], Ar = [(0, xr.G)()], fr = [(0, xr.G)()], (0, mr.g)( … [truncated]
-             kind: "getter",
-             name: "isBlocking",
-             static: !1,
-             private: !1,
-             access: {
-               has: rr => "isBlocking" in rr,
-               get: rr => rr.isBlocking
-             },
-             metadata: Vr
-           }, null, Or), (0, mr.g)(null, null, Wr, {
-             kind: "field",
-             name: "url",
-             static: !1,
- ... (111 more removed lines; see GitHub link above)
+         }), (0, Px.jsxs)("div", {
+           className: "AchievementCabinetPanes",
+           children: [(0, Px.jsxs)("div", {
+             ...Ux.off(),
+             ref: Rx,
+             className: "AchievementCabinetShelvesColumn",
+             children: [Dx && KE, (0, Px.jsxs)("div", {
+               ref: ax,
+               className: vx()("AchievementCabinetShelves", {
+                 MoreBelow: Xx
+               }),
+               children: [!Dx && KE, kx.map((xx => {
+                 let {
+                   set: Kx,
+                   badges: rx,
+                   mastered: vx,
+ ... (68 more added lines; see GitHub link above)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L482-L493` → after: `L1371-L1372`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR1371) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L1371-L1372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/319.js#L1371-L1372) · [Before (L482-L493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/319.js#L482-L493)

```diff
-             metadata: Vr
-           }, sr, yr), (0, mr.g)(null, null, ar, {
-             kind: "field",
-             name: "vRotationCenter",
-             static: !1,
-             private: !1,
-             access: {
-               has: rr => "vRotationCenter" in rr,
-               get: rr => rr.vRotationCenter,
-               set: (rr, Wr) => {
-                 rr.vRotationCenter = Wr
-               }
+             onClose: () => {
+               Nx(!1)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L495-L518` → after: `L1374-L1647`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR1374) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L1374-L1647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/319.js#L1374-L1647) · [Before (L495-L518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/319.js#L495-L518)

```diff
-             metadata: Vr
-           }, ir, Pr), (0, mr.g)(null, null, Cr, {
-             kind: "field",
-             name: "wRotationCenter",
-             static: !1,
-             private: !1,
-             access: {
-               has: rr => "wRotationCenter" in rr,
-               get: rr => rr.wRotationCenter,
-               set: (rr, Wr) => {
-                 rr.wRotationCenter = Wr
-               }
-             },
-             metadata: Vr
-           }, jr, rW), (0, mr.g)(null, null, Ar, {
-             kind: "field",
- ... (8 more removed lines; see GitHub link above)
+             nowMs: bx
+           }, EE.key)]
+         })]
+       })
+     }
+   },
+   42520: (xx, Ex, Hx) => {
+     Hx.d(Ex, {
+       e: () => px,
+       g: () => Tx,
+       j: () => cx
+     });
+     var Kx = Hx(76),
+       rx = Hx(1391),
+       vx = Hx(1772),
+       Bx = Hx(42513),
+ ... (258 more added lines; see GitHub link above)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L521-L536` → after: `L1675-L1708`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR1675) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L1675-L1708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/319.js#L1675-L1708) · [Before (L521-L536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/319.js#L521-L536)

```diff
-             metadata: Vr
-           }, WW, oW), Vr && Object.defineProperty(rr, Symbol.metadata, {
-             enumerable: !0,
-             configurable: !0,
-             writable: !0,
-             value: Vr
-           })
-         })(), rr.SerializeBuffers = !0, rr.ForceSerializeBuffers = !1, rr.OnTextureLoadErrorObservable = new Vr.e, rr._SerializeInternalTextureUniqueId = !1, rr._CubeTextureParser = (rr, Wr, or) => {
-           throw (0, gr.j)("CubeTexture")
-         }, rr._CreateMirror = (rr, Wr, or, mr) => {
-           throw (0, gr.j)("MirrorTexture")
-         }, rr._CreateRenderTargetTexture = (rr, Wr, or, mr, xr) => {
-           throw (0, gr.j)("RenderTargetTexture")
-         }, rr.NEAREST_SAMPLINGMODE = 1, rr.NEAREST_NEAREST_MIPLINEAR = 8, rr.BILINEAR_SAMPLINGMODE = 2, rr.LINEAR_LINEAR_MIPNEAREST = 11, rr.TRILINEAR_SAMPLINGMODE = 3, rr.LINEAR_LINEAR_MIPLINEAR = 3, rr.NEAREST_NEAREST_MIPNEAREST = 4, rr.NEAREST_LINEAR_MIPNEAREST = 5, rr.NEAREST … [truncated]
-       })(),
-       Kr = !1;
+             fx = await rx.d.makeSocialApiRequest("/social/claim-achievements", Ex, ox, {
+               retries: 0
+             });
+           if (Hx.push(...fx.achClaimed), fx.achPass) {
+             const {
+               achPassSeasonId: xx,
+               achPassXp: Hx,
+               achPassGainedXp: Kx
+             } = fx.achPass;
+             Bx.c.noteClaimedXp(Ex, xx, Hx, Kx)
+           }
+         }
+       } finally {
+         (0, ox.f)()
+       }
+       return Hx
+ ... (18 more added lines; see GitHub link above)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L539` → after: `L1711-L1969`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR1711) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L1711-L1969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/319.js#L1711-L1969) · [Before (L539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/319.js#L539)

```diff
-       Kr || (Kr = !0, (0, Rr.f)("BABYLON.Texture", pr), Dr.c._TextureParser = pr.Parse)
+       const [xx, Ex] = (0, Kx.useState)(ox > 0);
+       return (0, Kx.useEffect)((() => {
+         const xx = () => {
+           Ex(ox > 0)
+         };
+         return xx(), fx.add(xx), () => {
+           fx.delete(xx)
+         }
+       }), []), xx
+     }
+     async function px(xx) {
+       cx(ox + 1);
+       try {
+         const Ex = {
+             achKeys: [...xx]
+           },
+ ... (243 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/320.js` (u5xdw.1043d2f9 → bvbs3a.145410a6)

- **File**: `bundles/preprod.bloxd.io/chunks/js/320.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68)

#### 1. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/320.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/320.js#L4)

```diff
-   52857: (rr, Wr, or) => {
+   42609: (xx, Ex, Hx) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/320.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/320.js#L6)

```diff
-       default: () => mr
+       BloxdInformation: () => Px
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L8-L63` → after: `L8-L151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L8-L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/320.js#L8-L151) · [Before (L8-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/320.js#L8-L63)

```diff
-     const mr = {
-       welcome: or.p + "static/media/welcome.be414805a7c783d387a7.svg",
-       games_10: or.p + "static/media/games_10.dec8738350e8ca033dfd.svg",
-       games_25: or.p + "static/media/games_25.ee8d0b5789e37a993e67.svg",
-       games_100: or.p + "static/media/games_100.7c5a5363be5ad161affa.svg",
-       games_1000: or.p + "static/media/games_1000.0fe023ec367e2a894903.svg",
-       play_hour: or.p + "static/media/play_hour.e5c21282e59766955a85.svg",
-       play_3_hours: or.p + "static/media/play_3_hours.e1ad1717a53c198adf24.svg",
-       play_10_hours: or.p + "static/media/play_10_hours.6e77a3d24a27474ed76e.svg",
-       first_win: or.p + "static/media/first_win.61235402b633372c130b.svg",
-       wins_25: or.p + "static/media/wins_25.18a43f30215d6a26c84d.svg",
-       wins_250: or.p + "static/media/wins_250.ddee71edf476f3b4f320.svg",
-       try_again: or.p + "static/media/try_again.cc21320de2af593b8f51.svg",
-       losses_100: or.p + "static/media/losses_100.f8513593a160579d325e.svg",
-       losses_1000: or.p + "static/media/losses_1000.fdb33ec214bdc4028bcc.svg",
-       blocks_placed_100: or.p + "static/media/blocks_placed_100.51ed3e3a13f9cbc7af1d.svg",
- ... (40 more removed lines; see GitHub link above)
+     var Kx = Hx(1391),
+       rx = Hx(76),
+       vx = Hx(113),
+       Bx = Hx(1772),
+       ox = Hx(799),
+       fx = Hx(1700),
+       cx = Hx(1482);
+     const Tx = (0, rx.lazy)((() => Promise.all([Hx.e(163), Hx.e(686)]).then((() => Hx(8941))))),
+       px = (0, rx.lazy)((() => Hx.e(166).then((() => Hx(8955)))));
+ 
+     function hx() {
+       return (0, cx.jsxs)("div", {
+         className: "LegalText",
+         children: [(0, cx.jsx)("div", {
+           className: "BloxdInformationHeader FullyFancyText",
+           children: "Security Exploit Bounty Program"
+ ... (128 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/321.js` (u5xdw.1043d2f9 → bvbs3a.145410a6)

- **File**: `bundles/preprod.bloxd.io/chunks/js/321.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80)

#### 1. `bundles/preprod.bloxd.io/chunks/js/321.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/321.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/321.js#L4)

```diff
-   53220: (rr, Wr, or) => {
+   42616: (xx, Ex, Hx) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/321.js` (Changed code · before: `L6` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/321.js#L6-L7) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/321.js#L6)

```diff
-       default: () => sW
+       blankPhotoCode: () => fx,
+       reportBlankPhoto: () => cx
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/321.js` (Changed code · before: `L8-L1232` → after: `L9-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80) · [After (L9-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/321.js#L9-L24) · [Before (L8-L1232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/321.js#L8-L1232)

```diff
-     var mr = or(53225),
-       xr = or(53265),
-       Vr = or(53273),
-       Zr = or(68),
-       dr = or(79),
-       Rr = or(53290),
-       gr = or(53296),
-       Xr = or(6953),
-       nr = or(53298),
-       Sr = or(2286),
-       Er = or(53300),
-       Br = or(53320),
-       Nr = or.n(Br),
-       Ur = or(53277),
-       zr = or(53283),
-       Dr = or(1743),
- ... (1209 more removed lines; see GitHub link above)
+     var Kx = Hx(2225),
+       rx = Hx(1520),
+       vx = Hx(113),
+       Bx = Hx(937),
+       ox = Hx(6321);
+ 
+     function fx(xx, Ex, Hx, Kx, rx) {
+       return `${xx}-${Ex}-${null===Hx?"noloss":Hx>=Kx?"loss_photo":`loss_${(0,ox.d)(Kx-Hx)}`}-${rx}`
+     }
+ 
+     function cx(xx, Ex, Hx, ox) {
+       var cx, Tx;
+       const px = (0, vx.getOperatingSystem)(),
+         hx = "ios" === px ? `ios_${(0,Bx.d)()}` : px,
+         Px = fx(null !== (cx = null === (Tx = (0, rx.W)().gameRender()) || void 0 === Tx ? void 0 : Tx.renderer) && void 0 !== cx ? cx : "unknown", hx, ox, Hx, Ex);
+       (0, Kx.reportClientError)("photo_blank", new Error(`Screenshot mode's photo came out blank ${xx} times on ${(0,vx.getBrowserName)()}, then ${Ex}`), Px)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/322.js` (u5xdw.1043d2f9 → bvbs3a.145410a6)

- **File**: `bundles/preprod.bloxd.io/chunks/js/322.js` (66 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6)

#### 1. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L4-L12` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/322.js#L4-L6) · [Before (L4-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/322.js#L4-L12)

```diff
-   53225: (rr, Wr, or) => {
-     or.d(Wr, {
-       c: () => hW,
-       e: () => FW,
-       i: () => DW,
-       k: () => Rr,
-       o: () => cW,
-       p: () => gr,
-       q: () => SW
+   42628: (xx, Ex, Hx) => {
+     Hx.r(Ex), Hx.d(Ex, {
+       LobbyManageView: () => uE
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L14-L47` → after: `L8-L52`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L8-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/322.js#L8-L52) · [Before (L14-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/322.js#L14-L47)

```diff
-     var mr = or(53231),
-       xr = or(53233),
-       Vr = or(53246);
-     class Zr {
-       constructor(rr, Wr, or, mr) {
-         this.state = rr, this.pos = Wr, this.explicit = or, this.view = mr, this.abortListeners = [], this.abortOnDocChange = !1
-       }
-       tokenBefore(rr) {
-         let Wr = (0, Vr.sb)(this.state).resolveInner(this.pos, -1);
-         for (; Wr && rr.indexOf(Wr.name) < 0;) Wr = Wr.parent;
-         return Wr ? {
-           from: Wr.from,
-           to: this.pos,
-           text: this.state.sliceDoc(Wr.from, this.pos),
-           type: Wr.type
-         } : null
- ... (18 more removed lines; see GitHub link above)
+     var Kx = Hx(76),
+       rx = Hx(1811),
+       vx = Hx(40989),
+       Bx = Hx(4049),
+       ox = Hx(4053),
+       fx = Hx(4028),
+       cx = Hx(40522);
+ 
+     function Tx() {
+       const [xx, Ex] = (0, Kx.useState)(new Map);
+       return {
+         get: Ex => xx.get(Ex),
+         hold: (0, Kx.useCallback)(((xx, Hx, Kx) => {
+           Ex((Ex => new Map(Ex).set(xx, Hx))), Kx.then((() => {
+             Ex((Ex => {
+               const Hx = new Map(Ex);
+ ... (29 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L50-L53` → after: `L55-L58`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R55) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L55-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/322.js#L55-L58) · [Before (L50-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/322.js#L50-L53)

```diff
-     function dr(rr) {
-       let Wr = Object.keys(rr).join(""),
-         or = /\w/.test(Wr);
-       return or && (Wr = Wr.replace(/\w/g, "")), `[${or?"\\w":""}${Wr.replace(/[^\w\s]/g,"\\$&")}]`
+     function wx(xx, Ex, Hx, Kx, rx) {
+       return rx - Kx < 6e4 ? xx(`${Hx}JustNow`) : xx(Hx, {
+         time: (0, Qx.cb)((0, Px.r)(Ex, Hx), Kx, rx)
+       })
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L57-L80` → after: `L65-L75`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R65) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L65-L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/322.js#L65-L75) · [Before (L57-L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/322.js#L57-L80)

```diff
-       let Wr = rr.map((rr => "string" == typeof rr ? {
-           label: rr
-         } : rr)),
-         [or, mr] = Wr.every((rr => /^\w+$/.test(rr.label))) ? [/\w*$/, /\w+$/] : function(rr) {
-           let Wr = Object.create(null),
-             or = Object.create(null);
-           for (let {
-               label: xr
-             }
-             of rr) {
-             Wr[xr[0]] = !0;
-             for (let rr = 1; rr < xr.length; rr++) or[xr[rr]] = !0
-           }
-           let mr = dr(Wr) + dr(or) + "*$";
-           return [new RegExp("^" + mr), new RegExp(mr)]
-         }(Wr);
- ... (8 more removed lines; see GitHub link above)
+       let {
+         status: Ex
+       } = xx;
+       return (0, Xx.jsx)("span", {
+         className: hx()("LobbyManageStatus", {
+           LobbyManageStatusRefused: !Ex.ok
+         }),
+         children: (0, Xx.jsx)(Dx.c, {
+           text: Ex.text
+         })
+       })
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L83-L95` → after: `L78-L115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R78) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L78-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/322.js#L78-L115) · [Before (L83-L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/322.js#L83-L95)

```diff
-     function gr(rr, Wr) {
-       return or => {
-         for (let Wr = (0, Vr.sb)(or.state).resolveInner(or.pos, -1); Wr; Wr = Wr.parent) {
-           if (rr.indexOf(Wr.name) > -1) return null;
-           if (Wr.type.isTop) break
-         }
-         return Wr(or)
-       }
-     }
-     class Xr {
-       constructor(rr, Wr, or, mr) {
-         this.completion = rr, this.source = Wr, this.match = or, this.score = mr
-       }
+     function gx(xx) {
+       let {
+         names: Ex,
+         cap: Hx,
+         filterFrom: rx,
+         moreLabel: vx,
+         reveal: Bx = null,
+         renderRow: ox
+       } = xx;
+       const {
+         t: fx
+       } = (0, Px.J)(), [cx, Tx] = (0, Kx.useState)(!1), [px, hx] = (0, Kx.useState)(""), jx = cx || null !== Bx && Ex.indexOf(Bx) >= Hx, Sx = (jx || Ex.length <= Hx) && null !== rx && Ex.length > rx, dx = px.trim().toLowerCase();
+       let Gx = jx ? Ex : Ex.slice(0, Hx);
+       return Sx && "" !== dx && (Gx = Gx.filter((xx => xx.toLowerCase().includes(dx)))), (0, Xx.jsxs)(Xx.Fragment, {
+         children: [Sx && (0, Xx.jsx)(Fx.b, {
+           className: "LobbyManageFilter",
+ ... (22 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L99` → after: `L119-L165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L119-L165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/322.js#L119-L165) · [Before (L99)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/322.js#L99)

```diff
-       return rr.selection.main.from
+       let {
+         value: Ex,
+         placeholder: Hx,
+         ariaLabel: rx,
+         maxLength: vx,
+         wide: Bx = !1,
+         onSave: ox
+       } = xx;
+       const fx = (0, Kx.useRef)(null),
+         [cx, Tx] = (0, Kx.useState)(0),
+         px = (0, Kx.useRef)(!0),
+         Px = (0, Kx.useRef)(null),
+         Zx = (0, Kx.useRef)({
+           value: Ex,
+           onSave: ox
+         });
+ ... (31 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L102-L103` → after: `L175-L176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L175-L176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/322.js#L175-L176) · [Before (L102-L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/322.js#L102-L103)

```diff
-     function Sr(rr, Wr) {
-       var or;
+     function yx(xx) {
+       var Ex, Hx, vx;
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L105-L107` → after: `L178-L383`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L178-L383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/322.js#L178-L383) · [Before (L105-L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/322.js#L105-L107)

```diff
-         source: mr
-       } = rr, xr = Wr && "^" != mr[0], Vr = "$" != mr[mr.length - 1];
-       return xr || Vr ? new RegExp(`${xr?"^":""}(?:${mr})${Vr?"$":""}`, null !== (or = rr.flags) && void 0 !== or ? or : rr.ignoreCase ? "i" : "") : rr
+         name: Bx,
+         place: ox,
+         openedIn: fx,
+         isYou: cx,
+         manage: px,
+         hiddenNames: hx,
+         zIndex: jx
+       } = xx;
+       const {
+         t: Yx,
+         selectedLanguage: Sx
+       } = (0, Px.J)(), [dx, Gx] = (0, Kx.useState)(null), {
+         state: Qx
+       } = px, Dx = `player:${Bx}`, Fx = (0, ax.j)(ox, null !== Qx.gamemodes), gx = px.statusOf(Dx), Vx = px.isPending(Dx), yx = Tx(), Ux = Date.now(), kx = xx => {
+         var Ex, Hx;
+         return null !== (Ex = null === (Hx = (xx => Qx.roles.find((Ex => Ex.role === xx)))(xx)) || void 0 === Hx ? void 0 : Hx.label) && void 0 !== Ex ? Ex : xx
+ ... (190 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L109` → after: `L385`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R385) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/322.js#L385) · [Before (L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/322.js#L109)

```diff
-     const Er = mr.c.define();
+     var Ux = Hx(5175);
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L111` → after: `L387-L388`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R387) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L387-L388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/322.js#L387-L388) · [Before (L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/322.js#L111)

```diff
-     function Br(rr, Wr, or, xr) {
+     function kx(xx) {
+       var Ex, Hx, rx, vx;
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L113-L132` → after: `L390-L510`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R390) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L390-L510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/322.js#L390-L510) · [Before (L113-L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/322.js#L113-L132)

```diff
-         main: Vr
-       } = rr.selection, Zr = or - Vr.from, dr = xr - Vr.from;
-       return {
-         ...rr.changeByRange((Rr => {
-           if (Rr != Vr && or != xr && rr.sliceDoc(Rr.from + Zr, Rr.from + dr) != rr.sliceDoc(or, xr)) return {
-             range: Rr
-           };
-           let gr = rr.toText(Wr);
-           return {
-             changes: {
-               from: Rr.from + Zr,
-               to: xr == Vr.from ? Rr.to : Rr.from + dr,
-               insert: gr
-             },
-             range: mr.n.cursor(Rr.from + Zr + gr.length)
-           }
- ... (4 more removed lines; see GitHub link above)
+         manage: Bx,
+         focusRequest: ox,
+         onFocused: fx
+       } = xx;
+       const {
+         t: cx
+       } = (0, Px.J)(), Tx = (0, Gx.m)("players"), px = (0, Gx.m)("hiddenPlayerNames"), hx = (0, Kx.useRef)(null), {
+         state: jx
+       } = Bx, Sx = null === Tx.localId ? null : null !== (Ex = null === (Hx = Tx.byId[Tx.localId]) || void 0 === Hx ? void 0 : Hx.name) && void 0 !== Ex ? Ex : null, [dx] = (0, Kx.useState)((() => (0, ax.u)(jx, Sx))), Rx = (0, ax.n)(dx, jx, Sx), [tx, Ax] = (0, Kx.useState)(!1), b … [truncated]
+       (0, Kx.useEffect)((() => {
+         var xx, Ex;
+         if (null === ox) return;
+         const Hx = null === (xx = hx.current) || void 0 === xx ? void 0 : xx.querySelector(`[data-lobby-manage-row="${CSS.escape(ox.name)}"]`);
+         null === Hx || void 0 === Hx || Hx.scrollIntoView({
+           block: "center"
+         }), null === Hx || void 0 === Hx || null === (Ex = Hx.querySelector(".ProfilePreview")) || void 0 === Ex || Ex.focus({
+ ... (105 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L134` → after: `L512-L520`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R512) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L512-L520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/322.js#L512-L520) · [Before (L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/322.js#L134)

```diff
-     const Nr = new WeakMap;
+     var Mx = Hx(6524),
+       Jx = Hx(2003),
+       ex = Hx(40761),
+       mx = Hx(40783),
+       Lx = Hx(40776),
+       Ox = Hx(40770),
+       Wx = Hx(2822),
+       ix = Hx(40791),
+       zx = Hx(40794);
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L137-L139` → after: `L523-L525`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R523) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L523-L525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/322.js#L523-L525) · [Before (L137-L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/322.js#L137-L139)

```diff
-       if (!Array.isArray(rr)) return rr;
-       let Wr = Nr.get(rr);
-       return Wr || Nr.set(rr, Wr = Rr(rr)), Wr
+       const Ex = new Set;
+       for (const Hx of xx) Ex.add(Hx.toLowerCase());
+       return Ex
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L141-L152` → after: `L527-L559`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R527) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L527-L559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/322.js#L527-L559) · [Before (L141-L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/322.js#L141-L152)

```diff
-     const zr = mr.H.define(),
-       Dr = mr.H.define();
-     class pr {
-       constructor(rr) {
-         this.pattern = rr, this.chars = [], this.folded = [], this.any = [], this.precise = [], this.byWord = [], this.score = 0, this.matched = [];
-         for (let Wr = 0; Wr < rr.length;) {
-           let or = (0, mr.R)(rr, Wr),
-             xr = (0, mr.V)(or);
-           this.chars.push(or);
-           let Vr = rr.slice(Wr, Wr + xr),
-             Zr = Vr.toUpperCase();
-           this.folded.push((0, mr.R)(Zr == Vr ? Vr.toLowerCase() : Zr, 0)), Wr += xr
+ 
+     function Cx(xx) {
+       var Ex, Hx;
+       let {
+         state: rx,
+         lobbyName: vx,
+         listed: Bx,
+         isListed: ox,
+         wG: fx,
+         qD: cx,
+         statusOf: Tx
+       } = xx;
+       const {
+         t: px,
+         selectedLanguage: hx
+       } = (0, Px.J)(), Zx = (0, Jx.j)(), jx = (0, Gx.m)("players"), Sx = null === jx.localId ? null : null !== (Ex = null === (Hx = jx.byId[jx.localId]) || void 0 === Hx ? void 0 : Hx.name) && void 0 !== Ex ? Ex : null, dx = (0, Kx.useMemo)((() => (0, Ox.f)(Zx.friends, vx, rx.her … [truncated]
+ ... (17 more added lines; see GitHub link above)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L154-L178` → after: `L561-L578`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R561) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L561-L578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/322.js#L561-L578) · [Before (L154-L178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/322.js#L154-L178)

```diff
-         this.astral = rr.length != this.chars.length
-       }
-       ret(rr, Wr) {
-         return this.score = rr, this.matched = Wr, this
-       }
-       match(rr) {
-         if (0 == this.pattern.length) return this.ret(-100, []);
-         if (rr.length < this.pattern.length) return null;
-         let {
-           chars: Wr,
-           folded: or,
-           any: xr,
-           precise: Vr,
-           byWord: Zr
-         } = this;
-         if (1 == Wr.length) {
- ... (9 more removed lines; see GitHub link above)
+       }({
+         refused: rx.refused.map((xx => xx.name)),
+         listed: Bx,
+         here: rx.here.map((xx => xx.name)),
+         friends: dx.flatMap((xx => "here" === xx.place ? [] : [xx.friend.name])),
+         excluded: [...null === Sx ? [] : [Sx], ...[...rx.here, ...rx.away].flatMap((xx => "none" === xx.role || (0, Ox.j)(Bx, xx.name) ? [] : [xx.name]))]
+       }), [Rx] = (0, Kx.useState)(ax), [bx, Qx] = (0, Kx.useState)([]), nx = function(xx, Ex, Hx) {
+         const Kx = Nx(Hx),
+           rx = Nx([...Hx, ...xx.refused, ...xx.listed, ...xx.suggested]),
+           vx = Hx => [...xx[Hx].filter((xx => !Kx.has(xx.toLowerCase()))), ...Ex[Hx].filter((xx => {
+             const Ex = xx.toLowerCase();
+             return !rx.has(Ex) && (rx.add(Ex), !0)
+           }))];
+         return {
+           added: [...Hx],
+           refused: vx("refused"),
+ ... (2 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L180-L187` → after: `L580-L602`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R580) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L580-L602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/322.js#L580-L602) · [Before (L180-L187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/322.js#L180-L187)

```diff
-         let dr = rr.indexOf(this.pattern);
-         if (0 == dr) return this.ret(rr.length == this.pattern.length ? 0 : -100, [0, this.pattern.length]);
-         let Rr = Wr.length,
-           gr = 0;
-         if (dr < 0) {
-           for (let Vr = 0, Zr = Math.min(rr.length, 200); Vr < Zr && gr < Rr;) {
-             let Zr = (0, mr.R)(rr, Vr);
-             Zr != Wr[gr] && Zr != or[gr] || (xr[gr++] = Vr), Vr += (0, mr.V)(Zr)
+       }(Rx, ax, bx), Dx = (xx, Ex) => {
+         var Hx, Kx;
+         const vx = xx.toLowerCase(),
+           Bx = ux.get(vx),
+           cx = rx.here.find((xx => xx.name.toLowerCase() === vx)),
+           Px = rx.refused.find((xx => xx.name.toLowerCase() === vx)),
+           Zx = null !== (Hx = null === Tx || void 0 === Tx ? void 0 : Tx(xx)) && void 0 !== Hx ? Hx : null;
+         let jx = null;
+         Zx ? jx = (0, Xx.jsx)(qx, {
+           status: Zx
+         }) : Px ? jx = wx(px, hx.code, "lobbyManage:triedToJoinAgo", Px.at, Date.now()) : Bx && cx ? jx = px("lobbyManage:friendHere") : Bx ? jx = "online" === Bx.place ? px("lobbyManage:friendOnline") : px("lobbyManage:friend") : cx && (jx = px("lobbyManage:hereStatus"));
+         let Yx = null !== (Kx = null === Bx || void 0 === Bx ? void 0 : Bx.friend) && void 0 !== Kx ? Kx : (0, Ax.k)(xx, null);
+         return !Bx && null !== cx && void 0 !== cx && cx.id && (Yx = (0, tx.h)(cx.id, cx.name).playerSocialPreview), (0, Xx.jsx)(ix.d, {
+           playerSocialPreview: Yx,
+           isFriend: void 0 !== Bx,
+           hideFriendBadge: !0,
+ ... (7 more added lines; see GitHub link above)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L189-L255` → after: `L604-L638`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R604) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L604-L638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/322.js#L604-L638) · [Before (L189-L255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/322.js#L189-L255)

```diff
-           if (gr < Rr) return null
-         }
-         let Xr = 0,
-           nr = 0,
-           Sr = !1,
-           Er = 0,
-           Br = -1,
-           Nr = -1,
-           Ur = /[a-z]/.test(rr),
-           zr = !0;
-         for (let Dr = 0, pr = Math.min(rr.length, 200), Kr = 0; Dr < pr && nr < Rr;) {
-           let xr = (0, mr.R)(rr, Dr);
-           dr < 0 && (Xr < Rr && xr == Wr[Xr] && (Vr[Xr++] = Dr), Er < Rr && (xr == Wr[Er] || xr == or[Er] ? (0 == Er && (Br = Dr), Nr = Dr + 1, Er++) : Er = 0));
-           let gr, pr = xr < 255 ? xr >= 48 && xr <= 57 || xr >= 97 && xr <= 122 ? 2 : xr >= 65 && xr <= 90 ? 1 : 0 : (gr = (0, mr.cb)(xr)) != gr.toLowerCase() ? 1 : gr != gr.toUpperCase() ? 2 : 0;
-           (!Dr || 1 == pr && Ur || 0 == Kr && 0 != pr) && (Wr[nr] == xr || or[nr] == xr && (Sr = !0) ? Zr[nr++] = Dr : Zr.length && (zr = !1)), Kr = pr, Dr += (0, mr.V)(xr)
-         }
- ... (51 more removed lines; see GitHub link above)
+         }, vx)
+       }, Fx = [...nx.added, ...nx.refused];
+       return (0, Xx.jsxs)(Ux.e, {
+         className: "LobbyManageBox",
+         children: [(0, Xx.jsx)(Yx.e, {
+           label: px("worldSocial:whitelist"),
+           meta: Bx.length
+         }), (0, Xx.jsx)(zx.b, {
+           label: px("lobbyManage:add"),
+           icon: "user-check",
+           placeholder: px("socialBar:enterPlayerName"),
+           onSubmit: async xx => {
+             const Ex = await cx(xx);
+             return Ex.ok && Qx((Ex => [xx, ...Ex])), Ex
+           }
+         }), Fx.length > 0 && (0, Xx.jsx)("div", {
+ ... (19 more added lines; see GitHub link above)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L263-L281` → after: `L642-L703`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R642) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L642-L703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/322.js#L642-L703) · [Before (L263-L281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/322.js#L263-L281)

```diff
-     function Qr(rr, Wr, or, mr, Vr, Zr) {
-       let dr, Rr, gr = rr.textDirection == xr.f.RTL,
-         Xr = gr,
-         nr = !1,
-         Sr = "top",
-         Er = Wr.left - Vr.left,
-         Br = Vr.right - Wr.right,
-         Nr = mr.right - mr.left,
-         Ur = mr.bottom - mr.top;
-       if (Xr && Er < Math.min(Nr, Br) ? Xr = !1 : !Xr && Br < Math.min(Nr, Er) && (Xr = !0), Nr <= (Xr ? Er : Br)) dr = Math.max(Vr.top, Math.min(or.top, Vr.bottom - Ur)) - Wr.top, Rr = Math.min(400, Xr ? Er : Br);
-       else {
-         nr = !0, Rr = Math.min(400, (gr ? Wr.right : Vr.right - Wr.left) - 30);
-         let rr = Vr.bottom - Wr.bottom;
-         rr >= Ur || rr > Wr.top ? dr = or.bottom - Wr.top : (Sr = "bottom", dr = Wr.bottom - or.top)
-       }
-       return {
- ... (3 more removed lines; see GitHub link above)
+     function sx(xx) {
+       let {
+         manage: Ex,
+         listing: Hx
+       } = xx;
+       const {
+         t: Kx
+       } = (0, Px.J)(), vx = (xx, Hx) => ((0, rx.reportAnalyticsClick)({
+         id: "lobby_manage.set_listing",
+         value: xx
+       }), Ex.send({
+         type: "setListing",
+         field: xx,
+         value: Hx
+       }, `listing:${xx}`)), Bx = xx => {
+         const Hx = Ex.statusOf(`listing:${xx}`);
+ ... (46 more added lines; see GitHub link above)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L285-L288` → after: `L706-L719`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R706) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L706-L719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/322.js#L706-L719) · [Before (L285-L288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/322.js#L285-L288)

```diff
-     function ar(rr, Wr, or) {
-       if (rr <= or) return {
-         from: 0,
-         to: rr
+     function xE(xx) {
+       let {
+         value: Ex,
+         ariaLabel: Hx,
+         onSave: rx
+       } = xx;
+       const vx = (0, Kx.useRef)(null),
+         Bx = (0, Kx.useRef)({
+           value: Ex,
+           onSave: rx
+         });
+       Bx.current = {
+         value: Ex,
+         onSave: rx
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L290-L456` → after: `L721-L734`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R721) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L721-L734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/322.js#L721-L734) · [Before (L290-L456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/322.js#L290-L456)

```diff
-       if (Wr < 0 && (Wr = 0), Wr <= rr >> 1) {
-         let rr = Math.floor(Wr / or);
-         return {
-           from: rr * or,
-           to: (rr + 1) * or
-         }
-       }
-       let mr = Math.floor((rr - Wr) / or);
-       return {
-         from: rr - (mr + 1) * or,
-         to: rr - mr * or
-       }
-     }
-     class Cr {
-       constructor(rr, Wr, or) {
-         this.view = rr, this.stateField = Wr, this.applyCompletion = or, this.info = null, this.infoDestroy = null, this.placeInfoReq = {
- ... (151 more removed lines; see GitHub link above)
+       const ox = (0, Kx.useRef)(null),
+         fx = (0, Kx.useRef)(!1),
+         cx = xx => {
+           fx.current && xx.value !== Bx.current.value && xx.value !== ox.current && (ox.current = xx.value, Bx.current.onSave(xx.value))
+         };
+       return (0, Kx.useEffect)((() => {
+         vx.current && document.activeElement !== vx.current && (vx.current.value = Ex)
+       }), [Ex]), (0, Kx.useEffect)((() => {
+         const xx = vx.current,
+           Ex = () => {
+             cx(xx)
+           };
+         return xx.addEventListener("change", Ex), () => {
+           xx.removeEventListener("change", Ex), cx(xx)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L458-L491` → after: `L736-L746`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R736) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L736-L746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/322.js#L736-L746) · [Before (L458-L491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/322.js#L458-L491)

```diff
-         return mr.top > Math.min(xr.bottom, Wr.bottom) - 10 || mr.bottom < Math.max(xr.top, Wr.top) + 10 ? null : this.view.state.facet(Lr).positionInfo(this.view, Wr, mr, or, xr, this.dom)
-       }
-       placeInfo(rr) {
-         this.info && (rr ? (rr.style && (this.info.style.cssText = rr.style), this.info.className = "cm-tooltip cm-completionInfo " + (rr.class || "")) : this.info.style.cssText = "top: -1e6px")
-       }
-       createListBox(rr, Wr, or) {
-         const mr = document.createElement("ul");
-         mr.id = Wr, mr.setAttribute("role", "listbox"), mr.setAttribute("aria-expanded", "true"), mr.setAttribute("aria-label", this.view.state.phrase("Completions")), mr.addEventListener("mousedown", (rr => {
-           rr.target == mr && rr.preventDefault()
-         }));
-         let xr = null;
-         for (let Vr = or.from; Vr < or.to; Vr++) {
-           let {
-             completion: Zr,
-             match: dr
-           } = rr[Vr], {
- ... (18 more removed lines; see GitHub link above)
+       }), []), (0, Xx.jsx)("input", {
+         ref: vx,
+         type: "color",
+         className: "LobbyManageColour",
+         defaultValue: Ex,
+         "aria-label": Hx,
+         onInput: () => {
+           fx.current = !0
+         },
+         onBlur: xx => {
+           cx(xx.currentTarget)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L493-L500` → after: `L748`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R748) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/322.js#L748) · [Before (L493-L500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/322.js#L493-L500)

```diff
-         return or.from && mr.classList.add("cm-completionListIncompleteTop"), or.to < rr.length && mr.classList.add("cm-completionListIncompleteBottom"), mr
-       }
-       destroyInfo() {
-         this.info && (this.infoDestroy && this.infoDestroy(), this.info.remove(), this.info = null)
-       }
-       destroy() {
-         this.destroyInfo()
-       }
+       })
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L503-L504` → after: `L751-L766`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R751) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L751-L766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/322.js#L751-L766) · [Before (L503-L504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/322.js#L503-L504)

```diff
-     function Ar(rr, Wr) {
-       return or => new Cr(or, rr, Wr)
+     function EE(xx) {
+       let {
+         manage: Ex
+       } = xx;
+       const {
+         lobbyName: Hx,
+         shownLobbyName: Kx
+       } = (0, Gx.m)("connectedGame");
+       return Ex.state.you.canSetVisibility && null !== Hx ? (0, Xx.jsx)(KE, {
+         manage: Ex,
+         lobbyName: Hx,
+         worldCode: null !== Kx && void 0 !== Kx ? Kx : Hx
+       }, Hx) : (0, Xx.jsx)(rE, {
+         manage: Ex,
+         lobbyName: null !== Hx && void 0 !== Hx ? Hx : ""
+       })
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L508` → after: `L770`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R770) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/322.js#L770) · [Before (L508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/322.js#L508)

```diff
-       return 100 * (rr.boost || 0) + (rr.apply ? 10 : 0) + (rr.info ? 5 : 0) + (rr.type ? 1 : 0)
+       return xx.map((xx => xx.toLowerCase())).sort().join(",")
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L510-L574` → after: `L772-L803`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R772) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L772-L803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/322.js#L772-L803) · [Before (L510-L574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/322.js#L510-L574)

```diff
-     class wr {
-       constructor(rr, Wr, or, mr, xr, Vr) {
-         this.options = rr, this.attrs = Wr, this.tooltip = or, this.timestamp = mr, this.selected = xr, this.disabled = Vr
-       }
-       setSelected(rr, Wr) {
-         return rr == this.selected || rr >= this.options.length ? this : new wr(this.options, cr(Wr, rr), this.tooltip, this.timestamp, rr, this.disabled)
-       }
-       static build(rr, Wr, or, mr, xr, Vr) {
-         if (mr && !Vr && rr.some((rr => rr.isPending))) return mr.setDisabled();
-         let Zr = function(rr, Wr) {
-           let or = [],
-             mr = null,
-             xr = null,
-             Vr = rr => {
-               or.push(rr);
-               let {
- ... (49 more removed lines; see GitHub link above)
+ 
+     function KE(xx) {
+       var Ex;
+       let {
+         manage: Hx,
+         lobbyName: vx,
+         worldCode: Bx
+       } = xx;
+       const {
+         t: ox
+       } = (0, Px.J)(), {
+         settings: fx,
+         loading: cx,
+         change: Tx,
+         retry: px,
+         refresh: hx
+ ... (16 more added lines; see GitHub link above)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L576-L585` → after: `L805-L904`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R805) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L805-L904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/322.js#L805-L904) · [Before (L576-L585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/322.js#L576-L585)

```diff
-           return dr
-         }(rr, Wr);
-         if (!Zr.length) return mr && rr.some((rr => rr.isPending)) ? mr.setDisabled() : null;
-         let dr = Wr.facet(Lr).selectOnOpen ? 0 : -1;
-         if (mr && mr.selected != dr && -1 != mr.selected) {
-           let rr = mr.options[mr.selected].completion;
-           for (let Wr = 0; Wr < Zr.length; Wr++)
-             if (Zr[Wr].completion == rr) {
-               dr = Wr;
-               break
+         }), Hx
+       }, tx = (xx, Ex) => {
+         null !== Ex && "error" in Ex && Hx.showStatus(xx, {
+           ok: !1,
+           text: [ox(Ex.error)]
+         })
+       }, Ax = async xx => {
+         if (null === fx || xx === fx.visibility) return;
+         (0, rx.reportAnalyticsClick)({
+           id: "lobby_manage.set_mode",
+           value: xx
+         });
+         const Ex = "whitelist" === xx ? (0, Ox.d)((0, Ox.f)(Zx.friends, vx, Sx.here.map((xx => xx.name))), Wx.g.getRecentlyInvited(vx), fx.whitelist) : [],
+           Hx = await Rx({
+             setVisibility: xx
+           }, (Ex => ({
+ ... (84 more added lines; see GitHub link above)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L15407-L15757` → after: `L907-L911`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R907) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L907-L911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/322.js#L907-L911) · [Before (L15407-L15757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/322.js#L15407-L15757)

```diff
-           close: {
-             pos: mr - Br - dr.length,
-             margin: /\s/.test(Vr.charAt(Ur - 1)) ? 1 : 0
-           }
-         } : null
-       }(Wr, mr[or], rr.from, rr.to)));
-       if (2 != rr && !xr.every((rr => rr))) return {
-         changes: Wr.changes(or.map(((rr, Wr) => xr[Wr] ? [] : [{
-           from: rr.from,
-           insert: mr[Wr].open + " "
-         }, {
-           from: rr.to,
-           insert: " " + mr[Wr].close
-         }])))
-       };
-       if (1 != rr && xr.some((rr => rr))) {
- ... (335 more removed lines; see GitHub link above)
+           statusOf: xx => Hx.statusOf(`whitelist:${xx.toLowerCase()}`)
+         }), "public" === (null === fx || void 0 === fx ? void 0 : fx.visibility) && null !== Sx.listing && (0, Xx.jsx)(sx, {
+           manage: Hx,
+           listing: Sx.listing
+         })]
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L15816-L15948` → after: `L916`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R916) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/322.js#L916) · [Before (L15816-L15948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/322.js#L15816-L15948)

```diff
-       let Wr, or = rr.scrollDOM.clientHeight < rr.scrollDOM.scrollHeight - 2,
-         mr = 0,
-         xr = 0;
-       if (or) {
-         for (let Wr of rr.state.facet(dr.i.scrollMargins)) {
-           let or = Wr(rr);
-           (null === or || void 0 === or ? void 0 : or.top) && (mr = Math.max(null === or || void 0 === or ? void 0 : or.top, mr)), (null === or || void 0 === or ? void 0 : or.bottom) && (xr = Math.max(null === or || void 0 === or ? void 0 : or.bottom, xr))
-         }
-         Wr = rr.scrollDOM.clientHeight - mr - xr
-       } else Wr = (rr.dom.ownerDocument.defaultView || window).innerHeight;
-       return {
-         marginTop: mr,
-         marginBottom: xr,
-         selfScroll: or,
-         height: Math.max(rr.defaultLineHeight, Wr - 5)
-       }
- ... (117 more removed lines; see GitHub link above)
+       var Ex;
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L15951-L15959` → after: `L925-L975`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R925) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L925-L975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/322.js#L925-L975) · [Before (L15951-L15959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/322.js#L15951-L15959)

```diff
-       } = rr, mr = or.selection, xr = or.selection.zS.slice();
-       for (let Vr of or.selection.zS) {
-         let mr = or.doc.lineAt(Vr.head);
-         if (Wr ? mr.to < rr.state.doc.length : mr.from > 0)
-           for (let or = Vr;;) {
-             let Vr = rr.moveVertically(or, Wr);
-             if (Vr.head < mr.from || Vr.head > mr.to) {
-               xr.some((rr => rr.head == Vr.head)) || xr.push(Vr);
-               break
+       } = Hx, ox = Tx(), fx = null !== (Ex = Bx.whitelist) && void 0 !== Ex ? Ex : [];
+       return (0, Xx.jsxs)("div", {
+         className: "LobbyManagePage",
+         children: [(0, Xx.jsxs)(Ux.e, {
+           className: "LobbyManageBox",
+           children: [(0, Xx.jsx)(Yx.e, {
+             label: vx("worldSocial:whoCanJoin")
+           }), (0, Xx.jsx)("div", {
+             className: "LobbyManageModeText",
+             children: vx(`worldSocial:${Bx.visibility}`)
+           })]
+         }), "whitelist" === Bx.visibility && Bx.you.canEditWhitelist && (0, Xx.jsx)(Cx, {
+           state: Bx,
+           lobbyName: Kx,
+           listed: fx,
+           isListed: xx => {
+ ... (35 more added lines; see GitHub link above)
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L15961-L16005` → after: `L977-L983`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R977) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L977-L983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/322.js#L977-L983) · [Before (L15961-L16005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/322.js#L15961-L16005)

```diff
-             if (Vr.head == or.head) break;
-             or = Vr
-           }
-       }
-       return xr.length != mr.zS.length && (rr.dispatch(Jr(or, Zr.n.create(xr, xr.length - 1))), !0)
-     }
- 
-     function FW(rr, Wr) {
-       if (rr.state.readOnly) return !1;
-       let or = "delete.selection",
-         {
-           state: mr
-         } = rr,
-         xr = mr.changeByRange((mr => {
-           let {
-             from: xr,
- ... (29 more removed lines; see GitHub link above)
+           },
+           statusOf: xx => Hx.statusOf(`whitelist:${xx.toLowerCase()}`)
+         }), "public" === Bx.visibility && null !== Bx.listing && (0, Xx.jsx)(sx, {
+           manage: Hx,
+           listing: Bx.listing
+         })]
+       })
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L16007-L16040` → after: `L985-L1008`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R985) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L985-L1008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/322.js#L985-L1008) · [Before (L16007-L16040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/322.js#L16007-L16040)

```diff
-     const CW = (rr, Wr, or) => FW(rr, (mr => {
-         let xr, Vr, dr = mr.from,
-           {
-             state: gr
-           } = rr,
-           Xr = gr.doc.lineAt(dr);
-         if (or && !Wr && dr > Xr.from && dr < Xr.from + 200 && !/[^ \t]/.test(xr = Xr.text.slice(0, dr - Xr.from))) {
-           if ("\t" == xr[xr.length - 1]) return dr - 1;
-           let rr = (0, Zr.Z)(xr, gr.tabSize) % (0, Rr.X)(gr) || (0, Rr.X)(gr);
-           for (let Wr = 0; Wr < rr && " " == xr[xr.length - 1 - Wr]; Wr++) dr--;
-           Vr = dr
-         } else Vr = (0, Zr._)(Xr.text, dr - Xr.from, Wr, Wr) + Xr.from, Vr == dr && Xr.number != (Wr ? gr.doc.lines : 1) ? Vr += Wr ? 1 : -1 : !Wr && /[\ufe00-\ufe0f]/.test(Xr.text.slice(Vr - Xr.from, dr - Xr.from)) && (Vr = (0, Zr._)(Xr.text, Vr - Xr.from, !1, !1) + Xr.from);
-         return Vr
-       })),
-       AW = rr => CW(rr, !1, !0),
-       fW = rr => CW(rr, !0, !1),
- ... (18 more removed lines; see GitHub link above)
+     var vE = Hx(9104),
+       BE = Hx(1670);
+     const oE = /[\p{Script_Extensions=Han}\p{Script_Extensions=Hiragana}\p{Script_Extensions=Katakana}\p{Script_Extensions=Hangul}\u{3000}-\u{303F}\u{FF01}-\u{FF60}\u{FFE0}-\u{FFE6}]/u;
+     const fE = (0, Kx.memo)((function(xx) {
+       var Ex;
+       let {
+         rule: Hx,
+         value: Kx,
+         status: rx,
+         pending: vx,
+         hiddenNames: Bx,
+         pC: ox,
+         onAction: fx
+       } = xx;
+       const {
+         t: cx
+ ... (8 more added lines; see GitHub link above)
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L16042-L16108` → after: `L1010-L1020`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R1010) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L1010-L1020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/322.js#L1010-L1020) · [Before (L16042-L16108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/322.js#L16042-L16108)

```diff
-       })),
-       OW = rr => wW(rr, !1);
- 
-     function kW(rr) {
-       let Wr = [],
-         or = -1;
-       for (let mr of rr.selection.zS) {
-         let xr = rr.doc.lineAt(mr.from),
-           Vr = rr.doc.lineAt(mr.to);
-         if (mr.empty || mr.to != Vr.from || (Vr = rr.doc.lineAt(mr.to - 1)), or >= xr.number) {
-           let rr = Wr[Wr.length - 1];
-           rr.to = Vr.to, rr.zS.push(mr)
-         } else Wr.push({
-           from: xr.from,
-           to: Vr.to,
-           zS: [mr]
- ... (51 more removed lines; see GitHub link above)
+       }(xx.label)))), dx = rx && (0, Xx.jsx)("div", {
+         className: "LobbyManageRuleStatus",
+         children: (0, Xx.jsx)(qx, {
+           status: rx
+         })
+       }), Gx = (0, Xx.jsxs)("div", {
+         className: "SliderText",
+         children: [hx, void 0 !== Zx && (0, Xx.jsx)(BE.d, {
+           className: "SettingsTextInputCircleInfo",
+           hoverInfo: Zx
+         })]
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L16110-L16118` → after: `L1022-L1097`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R1022) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L1022-L1097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/322.js#L1022-L1097) · [Before (L16110-L16118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/322.js#L16110-L16118)

```diff
-       let xr = rr.changes(mr);
-       return Wr(rr.update({
-         changes: xr,
-         selection: rr.selection.map(xr, or ? 1 : -1),
-         scrollIntoView: !0,
-         userEvent: "input.copyline"
-       })), !0
-     }
-     const bW = GW(!1);
+       return "toggle" === Hx.kind ? (0, Xx.jsxs)(Xx.Fragment, {
+         children: [(0, Xx.jsx)(vE.d, {
+           label: hx,
+           checked: !0 === Kx,
+           circleInfoText: Zx,
+           disabled: vx,
+           onClick: Tx
+         }), dx]
+       }) : "choice" === Hx.kind && Yx.length <= 3 ? (0, Xx.jsxs)(Xx.Fragment, {
+         children: [(0, Xx.jsx)(vE.h, {
+           label: hx,
+           options: Yx,
+           value: String(Kx),
+           circleInfoText: Zx,
+           onChange: Tx
+         }), dx]
+ ... (60 more added lines; see GitHub link above)
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L16121-L16147` → after: `L1100-L1121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R1100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L1100-L1121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/322.js#L1100-L1121) · [Before (L16121-L16147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/322.js#L16121-L16147)

```diff
-       return Wr => {
-         let {
-           state: or,
-           dispatch: mr
-         } = Wr;
-         if (or.readOnly) return !1;
-         let xr = or.changeByRange((Wr => {
-           let {
-             from: mr,
-             to: xr
-           } = Wr, Vr = or.doc.lineAt(mr), dr = !rr && mr == xr && function(rr, Wr) {
-             if (/\(\)|\[\]|\{\}/.test(rr.sliceDoc(Wr - 1, Wr + 1))) return {
-               from: Wr,
-               to: Wr
-             };
-             let or, mr = (0, Rr.sb)(rr).resolveInner(Wr),
- ... (11 more removed lines; see GitHub link above)
+       let {
+         names: Ex,
+         pending: Hx,
+         onAction: rx
+       } = xx;
+       const {
+         t: vx
+       } = (0, Px.J)(), Bx = (0, Kx.useRef)(null), [ox, fx] = (0, Kx.useState)(""), cx = () => {
+         const xx = ox.trim();
+         "" !== xx && (rx(xx, "add"), Bx.current && (Bx.current.value = ""), fx(""))
+       };
+       return (0, Xx.jsxs)("div", {
+         className: "LobbyManageNames",
+         children: [Ex.map((xx => (0, Xx.jsxs)("div", {
+           className: "LobbyManageName",
+           children: [(0, Xx.jsx)("span", {
+ ... (6 more added lines; see GitHub link above)
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L16149-L16160` → after: `L1123-L1125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R1123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L1123-L1125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/322.js#L1123-L1125) · [Before (L16149-L16160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/322.js#L16149-L16160)

```diff
-             nr = (0, Rr.Z)(Xr, mr);
-           for (null == nr && (nr = (0, Zr.Z)(/^\s*/.exec(or.doc.lineAt(mr).text)[0], or.tabSize)); xr < Vr.to && /\s/.test(Vr.text[xr - Vr.from]);) xr++;
-           dr ? ({
-             from: mr,
-             to: xr
-           } = dr) : mr > Vr.from && mr < Vr.from + 100 && !/\S/.test(Vr.text.slice(0, mr)) && (mr = Vr.from);
-           let Sr = ["", (0, Rr.db)(or, nr)];
-           return dr && Sr.push((0, Rr.db)(or, Xr.lineIndent(Vr.from, -1))), {
-             changes: {
-               from: mr,
-               to: xr,
-               insert: Zr.M.of(Sr)
+             disabled: Hx,
+             onClick: () => {
+               rx(xx, "remove")
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L16162-L16169` → after: `L1127-L1149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R1127) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L1127-L1149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/322.js#L1127-L1149) · [Before (L16162-L16169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/322.js#L16162-L16169)

```diff
-             range: Zr.n.cursor(mr + 1 + Sr[1].length)
-           }
-         }));
-         return mr(or.update(xr, {
-           scrollIntoView: !0,
-           userEvent: "input"
-         })), !0
-       }
+             children: (0, Xx.jsx)(Zx.c, {
+               name: "xmark"
+             })
+           })]
+         }, xx))), (0, Xx.jsxs)("div", {
+           className: "LobbyManageRuleInput",
+           children: [(0, Xx.jsx)(Fx.b, {
+             domRef: Bx,
+             placeholderText: vx("lobbyManage:namePlaceholder"),
+             ariaLabel: vx("lobbyManage:namePlaceholder"),
+             maxLength: 32,
+             onValueChange: xx => {
+               fx(xx)
+             },
+             onEnter: cx
+           }), (0, Xx.jsx)(ux.i, {
+ ... (7 more added lines; see GitHub link above)
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L16173-L16180` → after: `L1160-L1171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R1160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L1160-L1171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/322.js#L1160-L1171) · [Before (L16173-L16180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/322.js#L16173-L16180)

```diff
-       let or = -1;
-       return rr.changeByRange((mr => {
-         let xr = [];
-         for (let Zr = mr.from; Zr <= mr.to;) {
-           let Vr = rr.doc.lineAt(Zr);
-           Vr.number > or && (mr.empty || mr.to > Vr.from) && (Wr(Vr, xr, mr), or = Vr.number), Zr = Vr.to + 1
-         }
-         let Vr = rr.changes(xr);
+       return TE.map((Hx => {
+         let {
+           group: Kx,
+           title: rx
+         } = Hx;
+         const vx = xx.filter((xx => xx.group === Kx && void 0 === xx.parent)).map((Hx => {
+           const Kx = !0 === Ex(Hx) ? xx.filter((xx => xx.parent === Hx.key)) : [];
+           return {
+             rule: Hx,
+             children: Kx
+           }
+         }));
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L16182-L16183` → after: `L1173-L1175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R1173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L1173-L1175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/322.js#L1173-L1175) · [Before (L16182-L16183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/322.js#L16182-L16183)

```diff
-           changes: xr,
-           range: Zr.n.range(Vr.mapPos(mr.anchor, 1), Vr.mapPos(mr.head, 1))
+           group: Kx,
+           title: rx,
+           items: vx
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L16187-L16201` → after: `L1179-L1181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R1179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L1179-L1181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/322.js#L1179-L1181) · [Before (L16187-L16201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/322.js#L16187-L16201)

```diff
-     const eW = rr => {
-         let {
-           state: Wr,
-           dispatch: or
-         } = rr;
-         return !Wr.readOnly && (or(Wr.update(tW(Wr, ((rr, or) => {
-           or.push({
-             from: rr.from,
-             insert: Wr.facet(Rr.hb)
-           })
-         })), {
-           userEvent: "input.indent"
-         })), !0)
-       },
-       IW = rr => {
+ 
+     function hE(xx) {
+       return xx.flatMap((xx => {
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L16203-L16204` → after: `L1183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R1183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L1183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/322.js#L1183) · [Before (L16203-L16204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/322.js#L16203-L16204)

```diff
-           state: Wr,
-           dispatch: or
+           items: Ex
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L16206-L16243` → after: `L1185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R1185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L1185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/322.js#L1185) · [Before (L16206-L16243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/322.js#L16206-L16243)

```diff
-         return !Wr.readOnly && (or(Wr.update(tW(Wr, ((rr, or) => {
-           let mr = /^\s*/.exec(rr.text)[0];
-           if (!mr) return;
-           let xr = (0, Zr.Z)(mr, Wr.tabSize),
-             Vr = 0,
-             dr = (0, Rr.db)(Wr, Math.max(0, xr - (0, Rr.X)(Wr)));
-           for (; Vr < mr.length && Vr < dr.length && mr.charCodeAt(Vr) == dr.charCodeAt(Vr);) Vr++;
-           or.push({
-             from: rr.from + Vr,
-             to: rr.from + mr.length,
-             insert: dr.slice(Vr)
-           })
-         })), {
-           userEvent: "delete.dedent"
-         })), !0)
-       },
- ... (22 more removed lines; see GitHub link above)
+         return Ex.flatMap((xx => {
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L16245-L16255` → after: `L1187-L1188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R1187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L1187-L1188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/322.js#L1187-L1188) · [Before (L16245-L16255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/322.js#L16245-L16255)

```diff
-             state: Wr,
-             dispatch: or
-           } = rr;
-           return cW(Wr, or, !1)
-         }
-       }, {
-         key: "Alt-ArrowDown",
-         run: rr => {
-           let {
-             state: Wr,
-             dispatch: or
+             rule: Ex,
+             children: Hx
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L16257-L16261` → after: `L1190-L1248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R1190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L1190-L1248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/322.js#L1190-L1248) · [Before (L16257-L16261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/322.js#L16257-L16261)

```diff
-           return hW(Wr, or, !0)
-         }
-       }, {
-         key: "Shift-Alt-ArrowDown",
-         run: rr => {
+           return [Ex, ...Hx]
+         }))
+       }))
+     }
+ 
+     function PE(xx) {
+       let {
+         manage: Ex,
+         rowsShown: Hx
+       } = xx;
+       const {
+         t: vx
+       } = (0, Px.J)(), Bx = (0, Gx.m)("hiddenPlayerNames"), {
+         rules: ox
+       } = Ex.state, fx = Tx(), cx = xx => {
+         const Ex = fx.get(xx.key);
+ ... (43 more added lines; see GitHub link above)
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L16263-L16264` → after: `L1250-L1252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R1250) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L1250-L1252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/322.js#L1250-L1252) · [Before (L16263-L16264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/322.js#L16263-L16264)

```diff
-             state: Wr,
-             dispatch: or
+             group: Ex,
+             title: Hx,
+             items: rx
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L16266-L16293` → after: `L1254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R1254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L1254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/322.js#L1254) · [Before (L16266-L16293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/322.js#L16266-L16293)

```diff
-           return cW(Wr, or, !0)
-         }
-       }, {
-         key: "Mod-Alt-ArrowUp",
-         run: rr => QW(rr, !1)
-       }, {
-         key: "Mod-Alt-ArrowDown",
-         run: rr => QW(rr, !0)
-       }, {
-         key: "Escape",
-         run: rr => {
-           let {
-             state: Wr,
-             dispatch: or
-           } = rr, mr = Wr.selection, xr = null;
-           return mr.zS.length > 1 ? xr = Zr.n.create([mr.main]) : mr.main.empty || (xr = Zr.n.create([Zr.n.cursor(mr.main.head)])), !!xr && (or(Jr(Wr, xr)), !0)
- ... (12 more removed lines; see GitHub link above)
+           const Bx = rx.filter((xx => {
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L16295-L16296` → after: `L1256`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R1256) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L1256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/322.js#L1256) · [Before (L16295-L16296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/322.js#L16295-L16296)

```diff
-               from: or,
-               to: mr
+               rule: Ex
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L16298` → after: `L1258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R1258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L1258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/322.js#L1258) · [Before (L16298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/322.js#L16298)

```diff
-             return Zr.n.range(or, Math.min(mr + 1, Wr.doc.length))
+             return jx(Ex)
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L16300-L16318` → after: `L1260-L1263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R1260) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L1260-L1263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/322.js#L1260-L1263) · [Before (L16300-L16318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/322.js#L16300-L16318)

```diff
-           return or(Wr.update({
-             selection: Zr.n.create(mr),
-             userEvent: "select"
-           })), !0
-         }
-       }, {
-         key: "Mod-i",
-         run: rr => {
-           let {
-             state: Wr,
-             dispatch: or
-           } = rr, mr = Mr(Wr.selection, (rr => {
-             let or = (0, Rr.sb)(Wr),
-               mr = or.resolveStack(rr.from, 1);
-             if (rr.empty) {
-               let Wr = or.resolveStack(rr.from, -1);
- ... (3 more removed lines; see GitHub link above)
+           return 0 === Bx.length ? null : (0, Xx.jsxs)(Kx.Fragment, {
+             children: [(0, Xx.jsx)(Yx.e, {
+               label: vx(Hx)
+             }), Bx.map((xx => {
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L16320` → after: `L1265-L1266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R1265) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L1265-L1266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/322.js#L1265-L1266) · [Before (L16320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/322.js#L16320)

```diff
-                 node: or
+                 rule: Ex,
+                 children: Hx
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L16322-L16592` → after: `L1268-L1273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R1268) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L1268-L1273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/322.js#L1268-L1273) · [Before (L16322-L16592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/322.js#L16322-L16592)

```diff
-               if ((or.from < rr.from && or.to >= rr.to || or.to > rr.to && or.from <= rr.from) && Wr.next) return Zr.n.range(or.to, or.from)
-             }
-             return rr
-           }));
-           return !mr.eq(Wr.selection) && (or(Jr(Wr, mr)), !0)
-         },
-         preventDefault: !0
-       }, {
-         key: "Mod-[",
-         run: IW
-       }, {
-         key: "Mod-]",
-         run: eW
-       }, {
-         key: "Mod-Alt-\\",
-         run: rr => {
- ... (255 more removed lines; see GitHub link above)
+               return 0 === Hx.length ? ax(Ex) : (0, Xx.jsxs)("div", {
+                 className: "SettingBoxGroup",
+                 children: [ax(Ex), Hx.filter(jx).map(ax)]
+               }, Ex.key)
+             }))]
+           }, Ex)
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L16594-L16729` → after: `L1275-L1280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R1275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L1275-L1280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/322.js#L1275-L1280) · [Before (L16594-L16729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/322.js#L16594-L16729)

```diff
-       }, {
-         key: "Ctrl-Alt-h",
-         run: OW
-       }, {
-         key: "Ctrl-o",
-         run: rr => {
-           let {
-             state: Wr,
-             dispatch: or
-           } = rr;
-           if (Wr.readOnly) return !1;
-           let mr = Wr.changeByRange((rr => ({
-             changes: {
-               from: rr.from,
-               to: rr.to,
-               insert: Zr.M.of(["", ""])
- ... (120 more removed lines; see GitHub link above)
+       })
+     }
+     const ZE = {
+         players: {
+           icon: "user-group",
+           title: "lobbyManage:players"
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L16731-L16732` → after: `L1282-L1284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R1282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L1282-L1284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/322.js#L1282-L1284) · [Before (L16731-L16732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/322.js#L16731-L16732)

```diff
-         ".cm-activeLine": {
-           backgroundColor: "#6699ff0b"
+         joining: {
+           icon: "door-open",
+           title: "lobbyManage:joining"
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L16734-L16735` → after: `L1286-L1288`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R1286) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L1286-L1288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/322.js#L1286-L1288) · [Before (L16734-L16735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/322.js#L16734-L16735)

```diff
-         ".cm-selectionMatch": {
-           backgroundColor: "#aafe661a"
+         rules: {
+           icon: "list",
+           title: "lobbyManage:rules"
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L16737-L16738` → after: `L1290-L1364`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R1290) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L1290-L1364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/322.js#L1290-L1364) · [Before (L16737-L16738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/322.js#L16737-L16738)

```diff
-         "&.cm-focused .cm-matchingBracket, &.cm-focused .cm-nonmatchingBracket": {
-           backgroundColor: "#bad0f847"
+         leaderboard: {
+           icon: "trophy",
+           title: "lobbyManage:leaderboard"
+         }
+       },
+       jE = 5,
+       YE = (0, Kx.memo)((function(xx) {
+         let {
+           page: Ex,
+           manage: Hx,
+           leaderboard: rx,
+           focusRequest: vx,
+           onFocused: Bx,
+           ruleRowsShown: ox
+         } = xx;
+         return "leaderboard" === Ex ? (0, Xx.jsx)(Kx.Suspense, {
+ ... (59 more added lines; see GitHub link above)
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L16740-L16743` → after: `L1366-L1368`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R1366) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L1366-L1368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/322.js#L1366-L1368) · [Before (L16740-L16743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/322.js#L16740-L16743)

```diff
-         ".cm-gutters": {
-           backgroundColor: Zo,
-           color: jW,
-           border: "none"
+         lx = () => {
+           var xx, Ex;
+           fx.current.style.scrollPaddingTop = `${null!==(xx=null===(Ex=Tx.current)||void 0===Ex?void 0:Ex.offsetHeight)&&void 0!==xx?xx:0}px`
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L16745-L16746` → after: `L1370-L1381`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R1370) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L1370-L1381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/322.js#L1370-L1381) · [Before (L16745-L16746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/322.js#L16745-L16746)

```diff
-         ".cm-activeLineGutter": {
-           backgroundColor: Vo
+         yx = xx => {
+           const Ex = fx.current,
+             Hx = px.current.get(xx);
+           if (void 0 === Hx) return;
+           const Kx = document.activeElement,
+             rx = Vx.current,
+             vx = null === rx ? null : Hx.querySelector(`[data-lobby-manage-row="${CSS.escape(rx.name)}"]`);
+           lx(), Kx instanceof HTMLElement && null !== vx && void 0 !== vx && vx.contains(Kx) ? Kx.scrollIntoView({
+             block: "center"
+           }) : null === Hx.previousElementSibling ? Ex.scrollTop = 0 : Hx.scrollIntoView({
+             block: "start"
+           }), ux.current = Ex.scrollTop
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L16748-L16751` → after: `L1383-L1387`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R1383) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L1383-L1387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/322.js#L1383-L1387) · [Before (L16748-L16751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/322.js#L16748-L16751)

```diff
-         ".cm-foldPlaceholder": {
-           backgroundColor: "transparent",
-           border: "none",
-           color: "#ddd"
+         Ux = xx => {
+           (0, rx.reportAnalyticsClick)({
+             id: "lobby_manage.page",
+             value: xx
+           }), Ix(xx), yx(xx)
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L16753-L16755` → after: `L1389-L1398`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R1389) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L1389-L1398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/322.js#L1389-L1398) · [Before (L16753-L16755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/322.js#L16753-L16755)

```diff
-         ".cm-tooltip": {
-           border: "none",
-           backgroundColor: Ro
+         kx = () => {
+           var xx, Ex;
+           const Hx = fx.current,
+             Kx = Hx.getBoundingClientRect().top + (null !== (xx = null === (Ex = Tx.current) || void 0 === Ex ? void 0 : Ex.offsetHeight) && void 0 !== xx ? xx : 0),
+             rx = vx.map((xx => {
+               var Ex, Hx;
+               return (null !== (Ex = null === (Hx = px.current.get(xx)) || void 0 === Hx ? void 0 : Hx.getBoundingClientRect().top) && void 0 !== Ex ? Ex : 1 / 0) - Kx
+             })),
+             Bx = !qx && Hx.scrollTop + Hx.clientHeight >= Hx.scrollHeight - 1;
+           Rx(vx[(0, ox.f)(rx, Bx)])
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L16757-L16759` → after: `L1400-L1436`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R1400) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L1400-L1436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/322.js#L1400-L1436) · [Before (L16757-L16759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/322.js#L16757-L16759)

```diff
-         ".cm-tooltip .cm-tooltip-arrow:before": {
-           borderTopColor: "transparent",
-           borderBottomColor: "transparent"
+         Mx = () => {
+           null !== Gx.current && (Ix(null), kx())
+         };
+       (0, Kx.useLayoutEffect)((() => {
+         null !== Bx && vx.includes(Bx.page) && Ux(Bx.page)
+       }), [null === Bx || void 0 === Bx ? void 0 : Bx.seq]), (0, Kx.useLayoutEffect)((() => {
+         null === Gx.current || vx.includes(Gx.current) || Mx()
+       }));
+       const {
+         onFocused: Jx
+       } = xx, ex = (0, Kx.useCallback)((xx => {
+         null !== Gx.current && yx(Gx.current), Jx(xx)
+       }), [Jx]);
+       (0, Kx.useLayoutEffect)((() => {
+         const xx = Gx.current;
+         null !== xx && (!qx || vx.indexOf(nx[wx - 1]) < vx.indexOf(xx)) && yx(xx)
+ ... (21 more added lines; see GitHub link above)
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L16761-L16763` → after: `L1438-L1441`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R1438) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L1438-L1441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/322.js#L1438-L1441) · [Before (L16761-L16763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/322.js#L16761-L16763)

```diff
-         ".cm-tooltip .cm-tooltip-arrow:after": {
-           borderTopColor: Ro,
-           borderBottomColor: Ro
+         onFocus: xx => {
+           var Ex;
+           const Hx = null === Gx.current ? null : px.current.get(Gx.current);
+           !Hx || Hx.contains(xx.target) || null !== (Ex = Tx.current) && void 0 !== Ex && Ex.contains(xx.target) || Mx()
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L16765-L16846` → after: `L1443-L1490`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R1443) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L1443-L1490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/322.js#L1443-L1490) · [Before (L16765-L16846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/322.js#L16765-L16846)

```diff
-         ".cm-tooltip-autocomplete": {
-           "& > ul > li[aria-selected]": {
-             backgroundColor: Vo,
-             color: PW
-           }
-         }
-       }, {
-         dark: !0
-       }),
-       So = Rr.c.define([{
-         tag: TW.k.keyword,
-         color: mo
-       }, {
-         tag: [TW.k.name, TW.k.deleted, TW.k.character, TW.k.propertyName, TW.k.macroName],
-         color: sW
-       }, {
- ... (66 more removed lines; see GitHub link above)
+         children: [vx.length > 1 && (0, Xx.jsx)("div", {
+           ref: Tx,
+           className: "LobbyManageChips",
+           children: (0, Xx.jsx)(Sx.d, {
+             options: vx.map((xx => ({
+               value: xx,
+               label: (0, Xx.jsx)(SE, {
+                 page: xx
+               }),
+               ariaLabel: Hx(ZE[xx].title)
+             }))),
+             value: tx,
+             padTabs: "2",
+             ariaLabel: Hx("lobbyManageEntry:manageLobby"),
+             reselectable: !0,
+             onChange: Ux
+ ... (32 more added lines; see GitHub link above)
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L16848-L16858` → after: `L1492-L1493`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R1492) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L1492-L1493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/322.js#L1492-L1493) · [Before (L16848-L16858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/322.js#L16848-L16858)

```diff
-         }
-       }
-       cancel() {
-         this.isCancelled = !0, this.callbacks.length = 0
-       }
-       reset() {
-         this.timeLeftMS = this.timeoutMS, this.isCancelled = !1, this.isTimeExhausted = !1
-       }
-       get isDone() {
-         return this.isCancelled || this.isTimeExhausted
-       }
+         })]
+       })
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L16860-L16878` → after: `L1495-L1499`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R1495) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L1495-L1499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/322.js#L1495-L1499) · [Before (L16860-L16878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/322.js#L16860-L16878)

```diff
-     class Uo {
-       constructor() {
-         this.interval = null, this.latches = new Set
-       }
-       add(rr) {
-         this.latches.add(rr), this.start()
-       }
-       remove(rr) {
-         this.latches.delete(rr), 0 === this.latches.size && this.stop()
-       }
-       start() {
-         null === this.interval && (this.interval = setInterval((() => {
-           this.latches.forEach((rr => {
-             rr.yn(), rr.isDone && this.remove(rr)
-           }))
-         }), 1))
- ... (3 more removed lines; see GitHub link above)
+ 
+     function GE(xx) {
+       return void 0 === (null === xx || void 0 === xx ? void 0 : xx.page) ? null : {
+         page: xx.page,
+         seq: xx.seq
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L16886-L16987` → after: `L1504-L1524`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R1504) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L1504-L1524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/322.js#L1504-L1524) · [Before (L16886-L16987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/322.js#L16886-L16987)

```diff
-       var {
-         value: Wr,
-         selection: or,
-         onChange: mr,
-         onStatistics: xr,
-         onCreateEditor: Rr,
-         onUpdate: gr,
-         extensions: Xr = po,
-         autoFocus: nr,
-         theme: Sr = "light",
-         height: Er = null,
-         minHeight: Br = null,
-         maxHeight: Nr = null,
-         width: Ur = null,
-         minWidth: zr = null,
-         maxWidth: Dr = null,
- ... (86 more removed lines; see GitHub link above)
+       let {
+         leaderboard: Ex
+       } = xx;
+       const Hx = function() {
+           const xx = (0, fx.l)("lobbyManage"),
+             [Ex, Hx] = (0, Kx.useReducer)((xx => xx + 1), 0),
+             [rx] = (0, Kx.useState)((() => new cx.d(Hx)));
+           return (0, Kx.useEffect)((() => {
+             const xx = rx.nextDeadline();
+             if (null === xx) return;
+             const Ex = setTimeout((() => {
+               rx.expire(Date.now()), Hx()
+             }), Math.max(0, xx - Date.now()));
+             return () => {
+               clearTimeout(Ex)
+             }
+ ... (5 more added lines; see GitHub link above)
```

#### 65. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L16989-L17010` → after: `L1526-L1540`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R1526) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L1526-L1540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/322.js#L1526-L1540) · [Before (L16989-L17010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/322.js#L16989-L17010)

```diff
-             mr = ar ? Zr.q.fromJSON(ar.json, rr, ar.fields) : Zr.q.create(rr);
-           if (kr(mr), !fr) {
-             var xr = new dr.i({
-               state: mr,
-               parent: Cr,
-               root: Fr
-             });
-             wr(xr), Rr && Rr(xr, mr)
-           }
-         }
-         return () => {
-           fr && (kr(void 0), wr(void 0))
-         }
-       }), [Cr, Or]), (0, Vr.useEffect)((() => {
-         rr.container && Ar(rr.container)
-       }), [rr.container]), (0, Vr.useEffect)((() => () => {
- ... (6 more removed lines; see GitHub link above)
+             statusOf: xx => rx.statusOf(xx, Date.now()),
+             showStatus: (xx, Ex) => {
+               rx.show(xx, Ex)
+             },
+             isPending: xx => rx.isPending(xx)
+           }), [xx, Ex, rx])
+         }(),
+         Tx = (0, ox.g)((0, vx.c)()),
+         px = (0, Bx.l)(),
+         [hx, Px] = (0, Kx.useState)((() => GE(px))),
+         [Zx, jx] = (0, Kx.useState)(null);
+       return (0, Kx.useEffect)((() => {
+         null === px && (0, rx.reportAnalyticsClick)({
+           id: "lobby_manage.open",
+           value: "menu_tab"
```

#### 66. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L17012-L17227` → after: `L1542-L1557`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R1542) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L1542-L1557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/322.js#L1542-L1557) · [Before (L17012-L17227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/322.js#L17012-L17227)

```diff
-       }), [Sr, Xr, Er, Br, Nr, Ur, zr, Dr, pr, Kr, Lr, lr, Qr, mr, gr]), (0, Vr.useEffect)((() => {
-         if (void 0 !== Wr) {
-           var rr = fr ? fr.state.doc.toString() : "";
-           if (fr && Wr !== rr) {
-             var or = () => {
-               fr && Wr !== fr.state.doc.toString() && fr.dispatch({
-                 changes: {
-                   from: 0,
-                   to: fr.state.doc.toString().length,
-                   insert: Wr || ""
-                 },
-                 annotations: [Do.of(!0)]
-               })
-             };
-             hr.current && !hr.current.isDone ? cr.current = or : or()
-           }
- ... (200 more removed lines; see GitHub link above)
+       }), []), (0, Kx.useEffect)((() => {
+         null !== px && (Px((xx => (null === xx || void 0 === xx ? void 0 : xx.seq) === px.seq ? xx : GE(px))), void 0 !== px.focusName && "players" === px.page ? jx({
+           name: px.focusName,
+           seq: px.seq
+         }) : (0, Bx.i)(px.seq))
+       }), [null === px || void 0 === px ? void 0 : px.seq]), null === Hx ? null : (0, Xx.jsx)("div", {
+         className: "LobbyManage Menu",
+         children: (0, Xx.jsx)(dE, {
+           pages: (0, ox.e)(Hx.state, Tx),
+           manage: Hx,
+           leaderboard: Ex,
+           focusRequest: Zx,
+           onFocused: Bx.i,
+           landing: hx
+         })
+       })
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/323.js` (u5xdw.1043d2f9 → bvbs3a.145410a6)

- **File**: `bundles/preprod.bloxd.io/chunks/js/323.js` (56 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a)

#### 1. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/323.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/323.js#L4)

```diff
-   53231: (rr, Wr, or) => {
+   43457: (xx, Ex, Hx) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L7-L8` → after: `L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR7) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/323.js#L7) · [Before (L7-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/323.js#L7-L8)

```diff
-       g: () => kr,
-       ChangeSet: () => hr,
+       f: () => Kx,
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L10-L11` → after: `L9-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L9-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/323.js#L9-L10) · [Before (L10-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/323.js#L10-L11)

```diff
-       n: () => Mr,
-       q: () => cW,
+       k: () => rx,
+       o: () => Bx,
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L13-L15` → after: `L12-L42`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L12-L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/323.js#L12-L42) · [Before (L13-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/323.js#L13-L15)

```diff
-       v: () => Or,
-       y: () => xW,
-       E: () => MW,
+       s: () => fx
+     });
+     const Kx = 1.001,
+       rx = .501,
+       vx = .025,
+       Bx = .75,
+       ox = .375,
+       fx = 1 - (1 - Bx) / (1 - ox);
+     const cx = .08,
+       Tx = 4;
+ 
+     function px() {
+       const xx = rx,
+         Ex = vx,
+         Hx = xx - Ex / 2,
+         Kx = (2 * xx - 2 * Ex) / (2 * Tx - 1),
+ ... (15 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L17` → after: `L44`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR44) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/323.js#L44) · [Before (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/323.js#L17)

```diff
-       F: () => GW,
+       E: () => hx,
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L19-L20` → after: `L46`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR46) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/323.js#L46) · [Before (L19-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/323.js#L19-L20)

```diff
-       I: () => Pr,
-       M: () => Nr,
+       L: () => Sx,
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L22-L28` → after: `L48-L58`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR48) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L48-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/323.js#L48-L58) · [Before (L22-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/323.js#L22-L28)

```diff
-       R: () => Cr,
-       V: () => fr,
-       X: () => bW,
-       Z: () => ro,
-       _: () => ar,
-       bb: () => Wo,
-       cb: () => Ar
+       b: () => Tx,
+       c: () => fx,
+       f: () => Gx,
+       i: () => cx,
+       j: () => ox,
+       k: () => Bx,
+       n: () => vx,
+       q: () => Px,
+       r: () => Rx,
+       v: () => tx,
+       w: () => ax
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L30-L31` → after: `L60`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR60) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/323.js#L60) · [Before (L30-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/323.js#L30-L31)

```diff
-     let mr = [],
-       xr = [];
+     var Kx = Hx(12141);
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L34-L43` → after: `L63`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR63) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/323.js#L63) · [Before (L34-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/323.js#L34-L43)

```diff
-       if (rr < 768) return !1;
-       for (let Wr = 0, or = mr.length;;) {
-         let Vr = Wr + or >> 1;
-         if (rr < mr[Vr]) or = Vr;
-         else {
-           if (!(rr >= xr[Vr])) return !0;
-           Wr = Vr + 1
-         }
-         if (Wr == or) return !1
-       }
+       return Math.floor(xx).toLocaleString("en-US")
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L47-L52` → after: `L74-L85`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR74) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L74-L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/323.js#L74-L85) · [Before (L47-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/323.js#L47-L52)

```diff
-       return rr >= 127462 && rr <= 127487
-     }(() => {
-       let rr = "lc,34,7n,7,7b,19,,,,2,,2,,,20,b,1c,l,g,,2t,7,2,6,2,2,,4,z,,u,r,2j,b,1m,9,9,,o,4,,9,,3,,5,17,3,3b,f,,w,1j,,,,4,8,4,,3,7,a,2,t,,1m,,,,2,4,8,,9,,a,2,q,,2,2,1l,,4,2,4,2,2,3,3,,u,2,3,,b,2,1l,,4,5,,2,4,,k,2,m,6,,,1m,,,2,,4,8,,7,3,a,2,u,,1n,,,,c,,9,,14,,3,,1l,3,5,3,,4,7, … [truncated]
-       for (let Wr = 0, or = 0; Wr < rr.length; Wr++)(Wr % 2 ? xr : mr).push(or += rr[Wr])
-     })();
-     const dr = 8205;
+       const Ex = xx.split("|")[0];
+       return (0, Kx.j)(Ex) ? Ex === Kx.c ? "cryo" : "water" : null
+     }
+     const Px = [
+         [1, 0, 0],
+         [-1, 0, 0],
+         [0, 1, 0],
+         [0, -1, 0],
+         [0, 0, 1],
+         [0, 0, -1]
+       ],
+       Zx = 63;
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L54-L55` → after: `L87-L105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR87) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L87-L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/323.js#L87-L105) · [Before (L54-L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/323.js#L54-L55)

```diff
-     function Rr(rr, Wr) {
-       return (!(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2] ? gr : Xr)(rr, Wr, !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3])
+     function jx(xx) {
+       let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
+       const Hx = Ex ? function(xx, Ex, Hx) {
+         const Kx = Px.findIndex((Kx => {
+           let [rx, vx, Bx] = Kx;
+           return rx === xx && vx === Ex && Bx === Hx
+         }));
+         return Kx < 0 ? 0 : 1 << Kx
+       }(Ex[0], Ex[1], Ex[2]) : 0;
+       return "maker" === xx ? {
+         kind: xx,
+         faces: Hx
+       } : "user" === xx ? {
+         kind: xx,
+         faces: Zx & ~Hx
+       } : {
+ ... (3 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L58-L76` → after: `L108-L109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L108-L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/323.js#L108-L109) · [Before (L58-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/323.js#L58-L76)

```diff
-     function gr(rr, Wr, or) {
-       if (Wr == rr.length) return Wr;
-       Wr && Sr(rr.charCodeAt(Wr)) && Er(rr.charCodeAt(Wr - 1)) && Wr--;
-       let mr = nr(rr, Wr);
-       for (Wr += Br(mr); Wr < rr.length;) {
-         let xr = nr(rr, Wr);
-         if (mr == dr || xr == dr || or && Vr(xr)) Wr += Br(xr), mr = xr;
-         else {
-           if (!Zr(xr)) break;
-           {
-             let or = 0,
-               mr = Wr - 2;
-             for (; mr >= 0 && Zr(nr(rr, mr));) or++, mr -= 2;
-             if (or % 2 == 0) break;
-             Wr += 2
-           }
- ... (3 more removed lines; see GitHub link above)
+     function Yx(xx) {
+       return "pipe" === xx || "tank" === xx || "maker" === xx
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L80-L85` → after: `L113`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/323.js#L113) · [Before (L80-L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/323.js#L80-L85)

```diff
-       for (; Wr > 0;) {
-         let mr = gr(rr, Wr - 2, or);
-         if (mr < Wr) return mr;
-         Wr--
-       }
-       return 0
+       return 0 !== (xx.faces & 1 << Hx) && 0 !== (Ex.faces & 1 << (1 ^ Hx)) && (Yx(xx.kind) || Yx(Ex.kind))
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L89-L92` → after: `L171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/323.js#L171) · [Before (L89-L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/323.js#L89-L92)

```diff
-       let or = rr.charCodeAt(Wr);
-       if (!Er(or) || Wr + 1 == rr.length) return or;
-       let mr = rr.charCodeAt(Wr + 1);
-       return Sr(mr) ? mr - 56320 + (or - 55296 << 10) + 65536 : or
+       return 1e3 * (null !== Ex && void 0 !== Ex ? Ex : 0) / xx.opMs
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L96-L97` → after: `L175-L205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L175-L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/323.js#L175-L205) · [Before (L96-L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/323.js#L96-L97)

```diff
-       return rr >= 56320 && rr < 57344
-     }
+       let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
+       const Hx = ux(Gx["Coolant Mixer"], px) * Ex;
+       return xx <= 0 ? 0 : Math.ceil(xx / Hx - 1e-9)
+     }
+     const Rx = "baf2Water",
+       tx = "baf2WaterRequest"
+   },
+   43483: (xx, Ex, Hx) => {
+     Hx.d(Ex, {
+       e: () => Vx,
+       f: () => Ix
+     });
+     var Kx = Hx(12047),
+       rx = Hx(12090);
+     const vx = [
+       [1, 0, 0],
+ ... (15 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L100` → after: `L208-L209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR208) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L208-L209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/323.js#L208-L209) · [Before (L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/323.js#L100)

```diff
-       return rr >= 55296 && rr < 56320
+       let [Ex, Hx] = xx;
+       return [-Hx, Ex]
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L103-L236` → after: `L212-L213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR212) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L212-L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/323.js#L212-L213) · [Before (L103-L236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/323.js#L103-L236)

```diff
-     function Br(rr) {
-       return rr < 65536 ? 1 : 2
-     }
-     class Nr {
-       lineAt(rr) {
-         if (rr < 0 || rr > this.length) throw new RangeError(`Invalid position ${rr} in document of length ${this.length}`);
-         return this.lineInner(rr, !1, 1, 0)
-       }
-       line(rr) {
-         if (rr < 1 || rr > this.lines) throw new RangeError(`Invalid line number ${rr} in ${this.lines}-line document`);
-         return this.lineInner(rr, !0, 1, 0)
-       }
-       replace(rr, Wr, or) {
-         [rr, Wr] = Fr(this, rr, Wr);
-         let mr = [];
-         return this.decompose(0, rr, mr, 2), or.length && or.decompose(0, or.length, mr, 3), this.decompose(Wr, this.length, mr, 1), zr.from(mr, this.length - (Wr - rr) + or.length)
- ... (118 more removed lines; see GitHub link above)
+     function px(xx, Ex) {
+       return xx[0] === Ex[0] && xx[1] === Ex[1]
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L325-L330` → after: `L216-L242`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L216-L242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/323.js#L216-L242) · [Before (L325-L330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/323.js#L325-L330)

```diff
-         function Xr(rr) {
-           let Wr;
-           if (rr.lines > xr && rr instanceof zr)
-             for (let or of rr.children) Xr(or);
-           else rr.lines > Vr && (dr > Vr || !dr) ? (nr(), Zr.push(rr)) : rr instanceof Ur && dr && (Wr = gr[gr.length - 1]) instanceof Ur && rr.lines + Wr.lines <= 32 ? (dr += rr.lines, Rr += rr.length + 1, gr[gr.length - 1] = new Ur(Wr.text.concat(rr.text), Wr.length + 1 + rr.le … [truncated]
-         }
+     function hx(xx, Ex) {
+       return xx[0] * Ex[0] + xx[1] * Ex[1] === 0
+     }
+     const Px = [
+       [1, 0, 0],
+       [-1, 0, 0],
+       [0, 0, 1],
+       [0, 0, -1]
+     ];
+     var Zx = Hx(12133);
+ 
+     function jx(xx, Ex, Hx, Kx, rx) {
+       return Ex < Zx.q || Ex >= Zx.q + Zx.s || Math.floor(xx / Zx.z) === Math.floor(Kx / Zx.z) && Math.floor(Hx / Zx.z) === Math.floor(rx / Zx.z)
+     }
+     const Yx = "Splitter",
+       Sx = "Sorting Gate",
+ ... (11 more added lines; see GitHub link above)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L332-L337` → after: `L244-L246`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR244) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L244-L246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/323.js#L244-L246) · [Before (L332-L337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/323.js#L332-L337)

```diff
-         function nr() {
-           0 != dr && (Zr.push(1 == gr.length ? gr[0] : zr.from(gr, Rr)), Rr = -1, dr = gr.length = 0)
-         }
-         for (let Sr of rr) Xr(Sr);
-         return nr(), 1 == Zr.length ? Zr[0] : new zr(Zr, Wr)
-       }
+     function Rx(xx) {
+       var Ex, Hx;
+       return null !== (Ex = null === (Hx = Kx.h[xx]) || void 0 === Hx ? void 0 : Hx.meta.rootName) && void 0 !== Ex ? Ex : ""
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L340-L348` → after: `L249-L250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L249-L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/323.js#L249-L250) · [Before (L340-L348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/323.js#L340-L348)

```diff
-     function Dr(rr, Wr) {
-       let or = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
-         mr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1e9;
-       for (let xr = 0, Vr = 0, Zr = !0; Vr < rr.length && xr <= mr; Vr++) {
-         let dr = rr[Vr],
-           Rr = xr + dr.length;
-         Rr >= or && (Rr > mr && (dr = dr.slice(0, mr - xr)), xr < or && (dr = dr.slice(or - xr)), Zr ? (Wr[Wr.length - 1] += dr, Zr = !1) : Wr.push(dr)), xr = Rr + 1
-       }
-       return Wr
+     function tx(xx) {
+       return Rx(xx) === Zx.h && (0, Zx.U)(Kx.h[xx].name)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L351-L437` → after: `L261-L266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR261) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L261-L266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/323.js#L261-L266) · [Before (L351-L437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/323.js#L351-L437)

```diff
-     function pr(rr, Wr, or) {
-       return Dr(rr, [""], Wr, or)
-     }
-     Nr.empty = new Ur([""], 0);
-     class Kr {
-       constructor(rr) {
-         let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
-         this.dir = Wr, this.done = !1, this.lineBreak = !1, this.value = "", this.nodes = [rr], this.offsets = [Wr > 0 ? 1 : (rr instanceof Ur ? rr.text.length : rr.children.length) << 1]
-       }
-       nextInner(rr, Wr) {
-         for (this.done = this.lineBreak = !1;;) {
-           let or = this.nodes.length - 1,
-             mr = this.nodes[or],
-             xr = this.offsets[or],
-             Vr = xr >> 1,
-             Zr = mr instanceof Ur ? mr.text.length : mr.children.length;
- ... (71 more removed lines; see GitHub link above)
+     function nx(xx) {
+       var Ex, Hx;
+       const rx = null === (Ex = Kx.h[xx]) || void 0 === Ex ? void 0 : Ex.meta;
+       return (null === rx || void 0 === rx ? void 0 : rx.rootName) !== bx.o ? null : {
+         rot: null !== (Hx = rx.rot) && void 0 !== Hx ? Hx : 1,
+         half: (0, bx.e)(rx.rootName, rx.metaStr)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L441-L446` → after: `L270-L271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L270-L271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/323.js#L270-L271) · [Before (L441-L446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/323.js#L441-L446)

```diff
-     function Fr(rr, Wr, or) {
-       return [Wr = Math.max(0, Math.min(rr.length, Wr)), Math.max(Wr, Math.min(rr.length, or))]
-     }
- 
-     function ar(rr, Wr) {
-       return Rr(rr, Wr, !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2], !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3])
+     function wx(xx, Ex, Hx, Kx) {
+       return nx(xx(Ex, Hx, Kx))
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L450-L460` → after: `L275`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/323.js#L275) · [Before (L450-L460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/323.js#L450-L460)

```diff
-       let or = rr.charCodeAt(Wr);
-       if (!((mr = or) >= 55296 && mr < 56320) || Wr + 1 == rr.length) return or;
-       var mr;
-       let xr = rr.charCodeAt(Wr + 1);
-       return function(rr) {
-         return rr >= 56320 && rr < 57344
-       }(xr) ? xr - 56320 + (or - 55296 << 10) + 65536 : or
-     }
- 
-     function Ar(rr) {
-       return rr <= 65535 ? String.fromCharCode(rr) : (rr -= 65536, String.fromCharCode(55296 + (rr >> 10), 56320 + (1023 & rr)))
+       return null !== Ex ? (0, bx.b)(bx.o, xx, Ex) : 1 === xx ? bx.o : `${bx.o}|meta|rot${xx}`
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L463-L464` → after: `L278-L284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR278) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L278-L284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/323.js#L278-L284) · [Before (L463-L464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/323.js#L463-L464)

```diff
-     function fr(rr) {
-       return rr < 65536 ? 1 : 2
+     function Fx(xx, Ex, Hx, Kx, rx) {
+       let {
+         rot: vx,
+         half: Bx
+       } = rx;
+       const [ox, fx] = (0, bx.k)(vx, Bx), cx = wx(xx, Ex + ox, Hx, Kx + fx);
+       return null !== cx && cx.rot === vx && cx.half === bx.p[Bx]
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L466-L514` → after: `L286-L290`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR286) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L286-L290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/323.js#L286-L290) · [Before (L466-L514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/323.js#L466-L514)

```diff
-     const wr = /\r\n?|\n/;
-     var Or = function(rr) {
-       return rr[rr.Simple = 0] = "Simple", rr[rr.TrackDel = 1] = "TrackDel", rr[rr.TrackBefore = 2] = "TrackBefore", rr[rr.TrackAfter = 3] = "TrackAfter", rr
-     }(Or || (Or = {}));
-     class kr {
-       constructor(rr) {
-         this.sections = rr
-       }
-       get length() {
-         let rr = 0;
-         for (let Wr = 0; Wr < this.sections.length; Wr += 2) rr += this.sections[Wr];
-         return rr
-       }
-       get newLength() {
-         let rr = 0;
-         for (let Wr = 0; Wr < this.sections.length; Wr += 2) {
- ... (33 more removed lines; see GitHub link above)
+     var Xx = Hx(12166);
+     var qx = Hx(43492);
+     const gx = [new class {
+       constructor() {
+         this.reshapeOffsets = Px
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L516-L533` → after: `L292-L312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR292) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L292-L312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/323.js#L292-L312) · [Before (L516-L533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/323.js#L516-L533)

```diff
-       mapPos(rr) {
-         let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1,
-           or = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Or.Simple,
-           mr = 0,
-           xr = 0;
-         for (let Vr = 0; Vr < this.sections.length;) {
-           let Zr = this.sections[Vr++],
-             dr = this.sections[Vr++],
-             Rr = mr + Zr;
-           if (dr < 0) {
-             if (Rr > rr) return xr + (rr - mr);
-             xr += Zr
-           } else {
-             if (or != Or.Simple && Rr >= rr && (or == Or.TrackDel && mr < rr && Rr > rr || or == Or.TrackBefore && mr < rr || or == Or.TrackAfter && Rr > rr)) return null;
-             if (Rr > rr || Rr == rr && Wr < 0 && !Zr) return rr == mr || Wr < 0 ? xr : xr + dr;
-             xr += dr
- ... (2 more removed lines; see GitHub link above)
+       handles(xx) {
+         var Ex;
+         return "Stairs" === (null === (Ex = Kx.h[xx]) || void 0 === Ex ? void 0 : Ex.model)
+       }
+       affects(xx) {
+         return this.handles(xx)
+       }
+       shape(xx, Ex, Hx, rx, vx) {
+         const Bx = this.stairsOf(vx),
+           ox = this.cornerAt(xx, Ex, Hx, rx, Bx),
+           cx = Bx.half === fx.e.top ? "top" : "bot";
+         return (0, Kx.l)(`${Kx.h[vx].meta.rootName}|meta|rot${Bx.rot}|${cx}${null===ox?"":`|${ox}`}`)
+       }
+       stairsOf(xx) {
+         const {
+           rot: Ex,
+ ... (5 more added lines; see GitHub link above)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L538-L545` → after: `L315-L317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR315) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L315-L317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/323.js#L315-L317) · [Before (L538-L545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/323.js#L538-L545)

```diff
-       touchesRange(rr) {
-         let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : rr;
-         for (let or = 0, mr = 0; or < this.sections.length && mr <= Wr;) {
-           let xr = mr + this.sections[or++];
-           if (this.sections[or++] >= 0 && mr <= Wr && xr >= rr) return !(mr < rr && xr > Wr) || "cover";
-           mr = xr
-         }
-         return !1
+       stairsAt(xx, Ex, Hx, Kx) {
+         const rx = xx(Ex, Hx, Kx);
+         return this.handles(rx) ? this.stairsOf(rx) : null
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L547-L552` → after: `L319-L333`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR319) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L319-L333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/323.js#L319-L333) · [Before (L547-L552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/323.js#L547-L552)

```diff
-       toString() {
-         let rr = "";
-         for (let Wr = 0; Wr < this.sections.length;) {
-           let or = this.sections[Wr++],
-             mr = this.sections[Wr++];
-           rr += (rr ? " " : "") + or + (mr >= 0 ? ":" + mr : "")
+       cornerAt(xx, Ex, Hx, Kx, rx) {
+         let {
+           rot: vx,
+           half: Bx
+         } = rx;
+         const ox = cx[vx],
+           fx = rx => {
+             let [ox, fx] = rx;
+             const cx = this.stairsAt(xx, Ex + ox, Hx, Kx + fx);
+             return null !== cx && cx.rot === vx && cx.half === Bx
+           },
+           Px = this.stairsAt(xx, Ex + ox[0], Hx, Kx + ox[1]);
+         if (null !== Px && Px.half === Bx) {
+           const xx = cx[Px.rot];
+           if (hx(ox, xx) && !fx([-xx[0], -xx[1]])) return px(xx, Tx(ox)) ? "outerLeft" : "outerRight"
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L554-L590` → after: `L335-L338`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR335) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L335-L338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/323.js#L335-L338) · [Before (L554-L590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/323.js#L554-L590)

```diff
-         return rr
-       }
-       toJSON() {
-         return this.sections
-       }
-       static fromJSON(rr) {
-         if (!Array.isArray(rr) || rr.length % 2 || rr.some((rr => "number" != typeof rr))) throw new RangeError("Invalid JSON representation of ChangeDesc");
-         return new kr(rr)
-       }
-       static create(rr) {
-         return new kr(rr)
-       }
-     }
-     class hr extends kr {
-       constructor(rr, Wr) {
-         super(rr), this.inserted = Wr
- ... (21 more removed lines; see GitHub link above)
+         const Zx = this.stairsAt(xx, Ex - ox[0], Hx, Kx - ox[1]);
+         if (null !== Zx && Zx.half === Bx) {
+           const xx = cx[Zx.rot];
+           if (hx(ox, xx) && !fx(xx)) return px(xx, Tx(ox)) ? "innerLeft" : "innerRight"
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L592` → after: `L340`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR340) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/323.js#L340) · [Before (L592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/323.js#L592)

```diff
-         return new hr(Wr, or)
+         return null
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L594-L595` → after: `L342-L344`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR342) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L342-L344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/323.js#L342-L344) · [Before (L594-L595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/323.js#L594-L595)

```diff
-       compose(rr) {
-         return this.empty ? rr : rr.empty ? this : er(this, rr, !0)
+     }, new class {
+       constructor() {
+         this.reshapeOffsets = vx, this.rootIds = new Set(rx.h.map((xx => (0, Kx.l)(xx))))
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L597-L599` → after: `L346-L349`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR346) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L346-L349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/323.js#L346-L349) · [Before (L597-L599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/323.js#L597-L599)

```diff
-       map(rr) {
-         let Wr = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-         return rr.empty ? this : tr(this, rr, Wr, !0)
+       handles(xx) {
+         var Ex;
+         const Hx = null === (Ex = Kx.h[xx]) || void 0 === Ex ? void 0 : Ex.meta;
+         return void 0 !== Hx && this.rootIds.has(Hx.rootId)
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L601-L602` → after: `L351-L352`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR351) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L351-L352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/323.js#L351-L352) · [Before (L601-L602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/323.js#L601-L602)

```diff
-       iterChanges(rr) {
-         Gr(this, rr, arguments.length > 1 && void 0 !== arguments[1] && arguments[1])
+       affects(xx) {
+         return this.handles(xx)
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L604-L605` → after: `L354-L355`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR354) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L354-L355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/323.js#L354-L355) · [Before (L604-L605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/323.js#L604-L605)

```diff
-       get desc() {
-         return kr.create(this.sections)
+       placedBy(xx) {
+         return Kx.h[xx].meta.rootName === rx.n ? null : rx.n
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L607-L625` → after: `L357-L392`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR357) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L357-L392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/323.js#L357-L392) · [Before (L607-L625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/323.js#L607-L625)

```diff
-       filter(rr) {
-         let Wr = [],
-           or = [],
-           mr = [],
-           xr = new Ir(this);
-         rr: for (let Vr = 0, Zr = 0;;) {
-           let dr = Vr == rr.length ? 1e9 : rr[Vr++];
-           for (; Zr < dr || Zr == dr && 0 == xr.len;) {
-             if (xr.done) break rr;
-             let rr = Math.min(xr.len, dr - Zr);
-             cr(mr, rr, -1);
-             let Vr = -1 == xr.ins ? -1 : 0 == xr.off ? xr.ins : 0;
-             cr(Wr, rr, Vr), Vr > 0 && br(or, Wr, xr.text), xr.forward(rr), Zr += rr
-           }
-           let Rr = rr[Vr++];
-           for (; Zr < Rr;) {
- ... (3 more removed lines; see GitHub link above)
+       shape(xx, Ex, Hx, vx, Bx) {
+         const {
+           rootId: ox,
+           rootName: fx,
+           rot: cx
+         } = Kx.h[Bx].meta;
+         let Tx = 0;
+         return rx.v[cx].forEach(((rx, Bx) => {
+           var fx;
+           let [px, hx, Px] = rx;
+           const Zx = null === (fx = Kx.h[xx(Ex + px, Hx + hx, vx + Px)]) || void 0 === fx ? void 0 : fx.meta;
+           (null === Zx || void 0 === Zx ? void 0 : Zx.rootId) === ox && Zx.rot === cx && (Tx |= 1 << Bx)
+         })), (0, Kx.l)((0, rx.f)(fx, cx, Tx))
+       }
+     }, ...Bx.b.map((xx => new ox.b(xx))), new class {
+       constructor() {
+ ... (20 more added lines; see GitHub link above)
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L627-L631` → after: `L394-L421`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR394) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L394-L421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/323.js#L394-L421) · [Before (L627-L631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/323.js#L627-L631)

```diff
-         }
-         return {
-           changes: new hr(Wr, or),
-           filtered: kr.create(mr)
-         }
+           return (0, Kx.l)((0, Zx.$)(vx, !1))
+         }(xx, Ex, Hx, rx, fx) : (0, Kx.l)((0, Zx.O)(ox, fx, function(xx, Ex, Hx, rx, vx) {
+           const [Bx, ox] = Zx.f[vx - 1], fx = (vx, Bx) => function(xx, Ex, Hx) {
+             var rx;
+             const vx = null === (rx = Kx.h[xx]) || void 0 === rx ? void 0 : rx.meta;
+             if (!vx) return !1;
+             const Bx = vx.rootName,
+               ox = Gx.has(Bx) || tx(xx);
+             if (!ox && !ux.has(Bx) && Bx !== Yx) return !1;
+             const [fx, cx] = Zx.f[vx.rot - 1];
+             if (ox && fx === -Ex && cx === -Hx) return !0;
+             if (ux.has(Bx)) return fx === Ex && cx === Hx;
+             const Tx = Kx.h[xx].name;
+             return (Bx === Yx ? (0, Zx.Y)(Tx, fx, cx) : Bx === Sx ? [(0, Zx.P)(Tx, fx, cx)] : []).some((xx => {
+               let [Kx, rx] = xx;
+               return Kx === -Ex && rx === -Hx
+ ... (12 more added lines; see GitHub link above)
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L633-L638` → after: `L423-L443`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR423) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L423-L443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/323.js#L423-L443) · [Before (L633-L638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/323.js#L633-L638)

```diff
-       toJSON() {
-         let rr = [];
-         for (let Wr = 0; Wr < this.sections.length; Wr += 2) {
-           let or = this.sections[Wr],
-             mr = this.sections[Wr + 1];
-           mr < 0 ? rr.push(or) : 0 == mr ? rr.push([or]) : rr.push([or].concat(this.inserted[Wr >> 1].toJSON()))
+       handles(xx) {
+         var Ex;
+         return (null === (Ex = Kx.h[xx]) || void 0 === Ex ? void 0 : Ex.meta.rootId) === this.rootId
+       }
+       affects(xx) {
+         return this.handles(xx)
+       }
+       shape(xx, Ex, Hx, rx, vx, Bx, ox) {
+         const fx = nx(vx);
+         return Bx ? (0, Kx.l)(Dx(fx.rot, this.reshapedHalf(xx, Ex, Hx, rx, fx))) : (0, Kx.l)(Dx(fx.rot, ox ? null : this.placedHalf(xx, Ex, Hx, rx, fx.rot)))
+       }
+       placedHalf(xx, Ex, Hx, Kx, rx) {
+         const [vx, Bx] = Ax.b[rx];
+         for (const [ox, fx] of [
+             ["right", 1],
+             ["left", -1]
+ ... (5 more added lines; see GitHub link above)
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L640` → after: `L445`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR445) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/323.js#L445) · [Before (L640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/323.js#L640)

```diff
-         return rr
+         return null
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L642-L652` → after: `L447-L451`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR447) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L447-L451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/323.js#L447-L451) · [Before (L642-L652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/323.js#L642-L652)

```diff
-       static of (rr, Wr, or) {
-         let mr = [],
-           xr = [],
-           Vr = 0,
-           Zr = null;
- 
-         function dr() {
-           if (!(arguments.length > 0 && void 0 !== arguments[0] && arguments[0]) && !mr.length) return;
-           Vr < Wr && cr(mr, Wr - Vr, -1);
-           let rr = new hr(mr, xr);
-           Zr = Zr ? Zr.compose(rr.map(Zr)) : rr, mr = [], xr = [], Vr = 0
+       reshapedHalf(xx, Ex, Hx, Kx, rx) {
+         if (null !== rx.half && Fx(xx, Ex, Hx, Kx, rx)) return rx.half;
+         for (const vx of ["right", "left"]) {
+           const [Bx, ox] = (0, bx.k)(rx.rot, vx), fx = wx(xx, Ex + Bx, Hx, Kx + ox);
+           if (null !== fx && fx.rot === rx.rot && fx.half === bx.p[vx]) return vx
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L654-L672` → after: `L453`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR453) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/323.js#L453) · [Before (L654-L672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/323.js#L654-L672)

```diff
-         return function rr(Rr) {
-           if (Array.isArray(Rr))
-             for (let Wr of Rr) rr(Wr);
-           else if (Rr instanceof hr) {
-             if (Rr.length != Wr) throw new RangeError(`Mismatched change set length (got ${Rr.length}, expected ${Wr})`);
-             dr(), Zr = Zr ? Zr.compose(Rr.map(Zr)) : Rr
-           } else {
-             let {
-               from: rr,
-               to: Zr = rr,
-               insert: gr
-             } = Rr;
-             if (rr > Zr || rr < 0 || Zr > Wr) throw new RangeError(`Invalid change range ${rr} to ${Zr} (in doc of length ${Wr})`);
-             let Xr = gr ? "string" == typeof gr ? Nr.of(gr.split(or || wr)) : gr : Nr.empty,
-               nr = Xr.length;
-             if (rr == Zr && 0 == nr) return;
- ... (3 more removed lines; see GitHub link above)
+         return null
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L674-L675` → after: `L455-L457`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR455) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L455-L457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/323.js#L455-L457) · [Before (L674-L675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/323.js#L674-L675)

```diff
-       static empty(rr) {
-         return new hr(rr ? [rr, -1] : [], [])
+     }, new class {
+       constructor() {
+         this.reshapeOffsets = []
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L677-L693` → after: `L459-L462`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR459) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L459-L462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/323.js#L459-L462) · [Before (L677-L693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/323.js#L677-L693)

```diff
-       static fromJSON(rr) {
-         if (!Array.isArray(rr)) throw new RangeError("Invalid JSON representation of ChangeSet");
-         let Wr = [],
-           or = [];
-         for (let mr = 0; mr < rr.length; mr++) {
-           let xr = rr[mr];
-           if ("number" == typeof xr) Wr.push(xr, -1);
-           else {
-             if (!Array.isArray(xr) || "number" != typeof xr[0] || xr.some(((rr, Wr) => Wr && "string" != typeof rr))) throw new RangeError("Invalid JSON representation of ChangeSet");
-             if (1 == xr.length) Wr.push(xr[0], 0);
-             else {
-               for (; or.length < mr;) or.push(Nr.empty);
-               or[mr] = Nr.of(xr.slice(1)), Wr.push(xr[0], or[mr].length)
-             }
-           }
-         }
- ... (1 more removed lines; see GitHub link above)
+       handles(xx) {
+         var Ex;
+         const Hx = null === (Ex = Kx.h[xx]) || void 0 === Ex ? void 0 : Ex.meta.rootId;
+         return void 0 !== Hx && !0 === Kx.h[Hx].connectedTexture
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L695-L696` → after: `L464-L465`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR464) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L464-L465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/323.js#L464-L465) · [Before (L695-L696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/323.js#L695-L696)

```diff
-       static createSet(rr, Wr) {
-         return new hr(rr, Wr)
+       affects() {
+         return !1
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L700-L713` → after: `L485-L488`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR485) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L485-L488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/323.js#L485-L488) · [Before (L700-L713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/323.js#L700-L713)

```diff
-     function cr(rr, Wr, or) {
-       let mr = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
-       if (0 == Wr && or <= 0) return;
-       let xr = rr.length - 2;
-       xr >= 0 && or <= 0 && or == rr[xr + 1] ? rr[xr] += Wr : xr >= 0 && 0 == Wr && 0 == rr[xr] ? rr[xr + 1] += or : mr ? (rr[xr] += Wr, rr[xr + 1] += or) : rr.push(Wr, or)
-     }
- 
-     function br(rr, Wr, or) {
-       if (0 == or.length) return;
-       let mr = Wr.length - 2 >> 1;
-       if (mr < rr.length) rr[rr.length - 1] = rr[rr.length - 1].append(or);
-       else {
-         for (; rr.length < mr;) rr.push(Nr.empty);
-         rr.push(or)
+     function Ix(xx) {
+       for (const Kx of gx) {
+         var Ex, Hx;
+         if (Kx.handles(xx)) return null !== (Ex = null === (Hx = Kx.placedBy) || void 0 === Hx ? void 0 : Hx.call(Kx, xx)) && void 0 !== Ex ? Ex : null
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L718-L729` → after: `L510-L513`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR510) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L510-L513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/323.js#L510-L513) · [Before (L718-L729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/323.js#L718-L729)

```diff
-       let mr = rr.inserted;
-       for (let xr = 0, Vr = 0, Zr = 0; Zr < rr.sections.length;) {
-         let dr = rr.sections[Zr++],
-           Rr = rr.sections[Zr++];
-         if (Rr < 0) xr += dr, Vr += dr;
-         else {
-           let gr = xr,
-             Xr = Vr,
-             nr = Nr.empty;
-           for (; gr += dr, Xr += Rr, Rr && mr && (nr = nr.append(mr[Zr - 2 >> 1])), !(or || Zr == rr.sections.length || rr.sections[Zr + 1] < 0);) dr = rr.sections[Zr++], Rr = rr.sections[Zr++];
-           Wr(xr, gr, Vr, Xr, nr), xr = gr, Vr = Xr
-         }
+       const Kx = new Set([vx.e, vx.c, px, ...Ex, ...Hx, ...xx ? [Bx.i] : []]);
+       return {
+         makers: new Set(Ex),
+         roots: Kx
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L733-L773` → after: `L538-L548`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR538) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L538-L548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/323.js#L538-L548) · [Before (L733-L773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/323.js#L733-L773)

```diff
-     function tr(rr, Wr, or) {
-       let mr = [],
-         xr = arguments.length > 3 && void 0 !== arguments[3] && arguments[3] ? [] : null,
-         Vr = new Ir(rr),
-         Zr = new Ir(Wr),
-         dr = 0;
-       for (let Rr = -1;;) {
-         if (++dr > 2e6) throw new Error("BLOXD CODEMIRROR: mapSet exceeded max iterations - likely malformed ChangeSet");
-         if (Vr.done && Zr.len || Zr.done && Vr.len) throw new Error("Mismatched change set lengths");
-         if (-1 == Vr.ins && -1 == Zr.ins) {
-           let rr = Math.min(Vr.len, Zr.len);
-           cr(mr, rr, -1), Vr.forward(rr), Zr.forward(rr)
-         } else if (Zr.ins >= 0 && (Vr.ins < 0 || Rr == Vr.i || 0 == Vr.off && (Zr.len < Vr.len || Zr.len == Vr.len && !or))) {
-           let rr = Zr.len;
-           for (cr(mr, Zr.ins, -1); rr;) {
-             if (++dr > 2e6) throw new Error("BLOXD CODEMIRROR: mapSet exceeded max iterations - inner while-b");
- ... (25 more removed lines; see GitHub link above)
+     function dx(xx) {
+       let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "water";
+       const Hx = Kx.h[xx],
+         rx = null === Hx || void 0 === Hx ? void 0 : Hx.meta.rootName,
+         hx = Px[Ex];
+       if (!rx || !hx.roots.has(rx)) return null;
+       if ((0, vx.j)(rx)) return (0, Bx.E)(Hx.name) === Ex ? fx : null;
+       if (rx === Bx.i) return cx;
+       if (rx === px) return Hx.name.endsWith("|Water") ? Tx : null;
+       const [Zx, jx] = ox.f[(Hx.meta.rot || 1) - 1];
+       return (0, Bx.H)(hx.makers.has(rx) ? "maker" : "user", [-Zx, 0, -jx])
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L776-L798` → after: `L551-L562`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR551) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L551-L562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/323.js#L551-L562) · [Before (L776-L798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/323.js#L776-L798)

```diff
-     function er(rr, Wr) {
-       let or = [],
-         mr = arguments.length > 2 && void 0 !== arguments[2] && arguments[2] ? [] : null,
-         xr = new Ir(rr),
-         Vr = new Ir(Wr),
-         Zr = 0;
-       for (let dr = !1;;) {
-         if (++Zr > 2e6) throw new Error("BLOXD CODEMIRROR: composeSets exceeded max iterations - likely malformed ChangeSet");
-         if (xr.done && Vr.done) return mr ? hr.createSet(or, mr) : kr.create(or);
-         if (0 == xr.ins) cr(or, xr.len, 0, dr), xr.next();
-         else if (0 != Vr.len || Vr.done) {
-           if (xr.done || Vr.done) throw new Error("Mismatched change set lengths");
-           {
-             let rr = Math.min(xr.len2, Vr.len),
-               Wr = or.length;
-             if (-1 == xr.ins) {
- ... (7 more removed lines; see GitHub link above)
+     function Gx(xx, Ex, Hx, rx) {
+       let vx = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "water";
+       const {
+         makers: ox
+       } = Px[vx];
+       return Yx.some(((cx, Tx) => {
+         var px, hx;
+         let [Px, Zx, jx] = cx;
+         const Yx = xx(Ex + Px, Hx + Zx, rx + jx),
+           Gx = dx(Yx, vx);
+         return null !== Gx && ox.has(null !== (px = null === (hx = Kx.h[Yx]) || void 0 === hx ? void 0 : hx.meta.rootName) && void 0 !== px ? px : "") && !(0, Bx.L)(fx, Gx, Sx[Tx])
+       }))
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L800-L833` → after: `L564-L567`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR564) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L564-L567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/323.js#L564-L567) · [Before (L800-L833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/323.js#L800-L833)

```diff
-     class Ir {
-       constructor(rr) {
-         this.set = rr, this.i = 0, this.next()
-       }
-       next() {
-         let {
-           sections: rr
-         } = this.set;
-         this.i < rr.length ? (this.len = rr[this.i++], this.ins = rr[this.i++]) : (this.len = 0, this.ins = -2), this.off = 0
-       }
-       get done() {
-         return -2 == this.ins
-       }
-       get len2() {
-         return this.ins < 0 ? this.len : this.ins
-       }
- ... (18 more removed lines; see GitHub link above)
+ 
+     function ux(xx) {
+       const Ex = Kx.h[xx];
+       return Ex ? (0, Bx.E)(Ex.name) : null
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L835-L886` → after: `L569-L599`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR569) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L569-L599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/323.js#L569-L599) · [Before (L835-L886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/323.js#L835-L886)

```diff
-     class vr {
-       constructor(rr, Wr, or) {
-         this.from = rr, this.to = Wr, this.flags = or
-       }
-       get anchor() {
-         return 32 & this.flags ? this.to : this.from
-       }
-       get head() {
-         return 32 & this.flags ? this.from : this.to
-       }
-       get empty() {
-         return this.from == this.to
-       }
-       get assoc() {
-         return 8 & this.flags ? -1 : 16 & this.flags ? 1 : 0
-       }
- ... (36 more removed lines; see GitHub link above)
+     let ax = null;
+ 
+     function Rx(xx) {
+       if (!ax) {
+         ax = new Map;
+         for (const xx of ["water", "cryo"])
+           for (let Ex = 0; Ex < 64; Ex++)
+             for (const Hx of [!1, !0]) ax.set((0, vx.m)(xx, Ex, Hx), {
+               Th: xx,
+               mask: Ex,
+               full: Hx
+             })
+       }
+       return ax.get(xx)
+     }
+     const tx = new Map(Array.from({
+ ... (15 more added lines; see GitHub link above)
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L889-L946` → after: `L602-L603`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR602) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L602-L603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/323.js#L602-L603) · [Before (L889-L946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/323.js#L889-L946)

```diff
-       constructor(rr, Wr) {
-         this.zS = rr, this.mainIndex = Wr
-       }
-       map(rr) {
-         let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1;
-         return rr.empty ? this : Mr.create(this.zS.map((or => or.map(rr, Wr))), this.mainIndex)
-       }
-       eq(rr) {
-         let Wr = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-         if (this.zS.length != rr.zS.length || this.mainIndex != rr.mainIndex) return !1;
-         for (let or = 0; or < this.zS.length; or++)
-           if (!this.zS[or].eq(rr.zS[or], Wr)) return !1;
-         return !0
-       }
-       get main() {
-         return this.zS[this.mainIndex]
- ... (42 more removed lines; see GitHub link above)
+       constructor() {
+         this.reshapeOffsets = Yx
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L948-L950` → after: `L605-L606`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR605) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L605-L606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/323.js#L605-L606) · [Before (L948-L950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/323.js#L948-L950)

```diff
-       static range(rr, Wr, or, mr, xr) {
-         let Vr = (null !== or && void 0 !== or ? or : 16777215) << 6 | (null == mr ? 7 : Math.min(6, mr));
-         return xr || rr == Wr || (xr = Wr < rr ? 1 : -1), Wr < rr ? vr.create(Wr, rr, 48 | Vr) : vr.create(rr, Wr, (xr ? xr < 0 ? 8 : 16 : 0) | Vr)
+       handles(xx) {
+         return null !== ux(xx)
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L952-L965` → after: `L608-L610`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR608) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L608-L610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/323.js#L608-L610) · [Before (L952-L965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/323.js#L952-L965)

```diff
-       static normalized(rr) {
-         let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
-           or = rr[Wr];
-         rr.sort(((rr, Wr) => rr.from - Wr.from)), Wr = rr.indexOf(or);
-         for (let mr = 1; mr < rr.length; mr++) {
-           let or = rr[mr],
-             xr = rr[mr - 1];
-           if (or.empty ? or.from <= xr.to : or.from < xr.to) {
-             let Vr = xr.from,
-               Zr = Math.max(or.to, xr.to);
-             mr <= Wr && Wr--, rr.splice(--mr, 2, or.anchor > or.head ? Mr.range(Zr, Vr) : Mr.range(Vr, Zr))
-           }
-         }
-         return new Mr(rr, Wr)
+       affects(xx) {
+         var Ex, Hx;
+         return Zx.has(null !== (Ex = null === (Hx = Kx.h[xx]) || void 0 === Hx ? void 0 : Hx.meta.rootName) && void 0 !== Ex ? Ex : "")
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L967-L1008` → after: `L612`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR612) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/323.js#L612) · [Before (L967-L1008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/323.js#L967-L1008)

```diff
-     }
- 
-     function Jr(rr, Wr) {
-       for (let or of rr.zS)
-         if (or.to > Wr) throw new RangeError("Selection points outside of document")
-     }
-     let qr = 0;
-     class Hr {
-       constructor(rr, Wr, or, mr, xr) {
-         this.combine = rr, this.compareInput = Wr, this.compare = or, this.isStatic = mr, this.id = qr++, this.default = rr([]), this.extensions = "function" == typeof xr ? xr(this) : xr
-       }
-       get reader() {
-         return this
-       }
-       static define() {
-         let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
- ... (26 more removed lines; see GitHub link above)
+       placedBy(xx) {
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L1010-L1090` → after: `L614-L646`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR614) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L614-L646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/323.js#L614-L646) · [Before (L1010-L1090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/323.js#L1010-L1090)

```diff
-         let or = this.value,
-           mr = this.facet.compareInput,
-           xr = this.id,
-           Vr = rr[xr] >> 1,
-           Zr = 2 == this.type,
-           dr = !1,
-           Rr = !1,
-           gr = [];
-         for (let Xr of this.dependencies) "doc" == Xr ? dr = !0 : "selection" == Xr ? Rr = !0 : 0 == (1 & (null !== (Wr = rr[Xr.id]) && void 0 !== Wr ? Wr : 1)) && gr.push(rr[Xr.id]);
-         return {
-           create: rr => (rr.values[Vr] = or(rr), 1),
-           update(rr, Wr) {
-             if (dr && Wr.docChanged || Rr && (Wr.docChanged || Wr.selection) || sr(rr, gr)) {
-               let Wr = or(rr);
-               if (Zr ? !Yr(Wr, rr.values[Vr], mr) : !mr(Wr, rr.values[Vr])) return rr.values[Vr] = Wr, 1
-             }
- ... (65 more removed lines; see GitHub link above)
+         return (null === (Ex = Kx.h[xx]) || void 0 === Ex ? void 0 : Ex.meta.rootName) === vx.c ? vx.e : null
+       }
+       shape(xx, Ex, Hx, rx, ox, cx) {
+         var Tx, px, hx;
+         const Px = null !== (Tx = null === (px = Kx.h[ox]) || void 0 === px ? void 0 : px.name) && void 0 !== Tx ? Tx : "",
+           Zx = cx || Px !== vx.e ? null !== (hx = (0, Bx.E)(Px)) && void 0 !== hx ? hx : "water" : function(xx, Ex, Hx, Kx) {
+             return Yx.some(((rx, vx) => {
+               let [ox, cx, Tx] = rx;
+               const px = dx(xx(Ex + ox, Hx + cx, Kx + Tx), "cryo");
+               return null !== px && "port" !== px.kind && (0, Bx.L)(fx, px, Sx[vx])
+             })) ? "cryo" : "water"
+           }(xx, Ex, Hx, rx),
+           jx = function(xx, Ex, Hx, Kx) {
+             let rx = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "water",
+               vx = 0;
+             return Yx.forEach(((ox, cx) => {
+ ... (17 more added lines; see GitHub link above)
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L1092-L1133` → after: `L648-L667`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR648) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L648-L667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/323.js#L648-L667) · [Before (L1092-L1133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/323.js#L1092-L1133)

```diff
-     class Pr {
-       constructor(rr, Wr, or, mr, xr) {
-         this.id = rr, this.createF = Wr, this.updateF = or, this.compareF = mr, this.spec = xr, this.provides = void 0
-       }
-       static define(rr) {
-         let Wr = new Pr(qr++, rr.create, rr.update, rr.compare || ((rr, Wr) => rr === Wr), rr);
-         return rr.provide && (Wr.provides = rr.provide(Wr)), Wr
-       }
-       create(rr) {
-         let Wr = rr.facet(ir).find((rr => rr.field == this));
-         return ((null === Wr || void 0 === Wr ? void 0 : Wr.create) || this.createF)(rr)
-       }
-       slot(rr) {
-         let Wr = rr[this.id] >> 1;
-         return {
-           create: rr => (rr.values[Wr] = this.create(rr), 1),
- ... (26 more removed lines; see GitHub link above)
+     const Kx = ["Chest", "Loot Chest", "Moonstone Chest"],
+       rx = [{
+         name: "Workbench",
+         exactMatch: !0
+       }, {
+         name: "Furnace",
+         exactMatch: !0
+       }, {
+         name: "Artisan Bench",
+         exactMatch: !0
+       }, {
+         name: "Potion Table",
+         exactMatch: !0
+       }, {
+         name: "Salvaging Table",
+         exactMatch: !0
+ ... (4 more added lines; see GitHub link above)
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L1136-L2145` → after: `L670`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR670) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/323.js#L670) · [Before (L1136-L2145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/323.js#L1136-L2145)

```diff
-       return Wr => new VW(Wr, rr)
-     }
-     const xW = {
-       highest: mW(0),
-       high: mW(oW),
-       default: mW(WW),
-       low: mW(rW),
-       lowest: mW(jr)
-     };
-     class VW {
-       constructor(rr, Wr) {
-         this.inner = rr, this.prec = Wr
-       }
-     }
-     class ZW {
-       of(rr) {
- ... (994 more removed lines; see GitHub link above)
+       return rx.find((Ex => Ex.exactMatch ? xx === Ex.name : xx.includes(Ex.name)))
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/324.js` (u5xdw.1043d2f9 → bvbs3a.145410a6)

- **File**: `bundles/preprod.bloxd.io/chunks/js/324.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05)

#### 1. `bundles/preprod.bloxd.io/chunks/js/324.js` (Changed code · before: `L4-L22` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/324.js#L4) · [Before (L4-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/324.js#L4-L22)

```diff
-   53314: rr => {
-     function Wr(rr) {
-       var Wr = new Error("Cannot find module '" + rr + "'");
-       throw Wr.code = "MODULE_NOT_FOUND", Wr
-     }
-     Wr.keys = () => [], Wr.resolve = Wr, Wr.id = 53314, rr.exports = Wr
-   },
-   53382: (rr, Wr, or) => {
-     or.d(Wr, {
-       e: () => mr,
-       h: () => xr
-     });
-     const mr = "Sends one question to the AI",
-       xr = {
-         title: mr,
-         "data-asks-ai": !0
- ... (3 more removed lines; see GitHub link above)
+   43572: (xx, Ex, Hx) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/324.js` (Changed code · before: `L24` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/324.js#L6-L7) · [Before (L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/324.js#L24)

```diff
-       b: () => mr
+       d: () => ax,
+       f: () => Gx
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/324.js` (Changed code · before: `L26-L2598` → after: `L9-L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05) · [After (L9-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/324.js#L9-L19) · [Before (L26-L2598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/324.js#L26-L2598)

```diff
-     const mr = String.raw`
- 	/** The ID of the player running the code.
- 	 *
- 	 * Lobby code usually has nobody running it, so this is null.
- 	 */
- 	declare const myId: string | null
- 	/** The position of the code block or press to code board */
- 	declare const thisPos: [number, number, number]
- 	/** The owner of the current custom lobby */
- 	declare const lobbyOwnerId: string | null
- 
- 	interface Console {
- 		/** Log a message to chat. */
- 		log(message: any): void
- 	}
- 	declare const console: Console
- ... (2557 more removed lines; see GitHub link above)
+     var Kx = Hx(41556),
+       rx = Hx(41563),
+       vx = Hx(41363),
+       Bx = Hx(41527),
+       ox = Hx(41554),
+       fx = Hx(41552),
+       cx = Hx(41432),
+       Tx = Hx(41442),
+       px = Hx(41651),
+       hx = Hx(41760),
+       Px = Hx(41612);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/324.js` (Changed code · before: `L2600-L4081` → after: `L21-L46`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05) · [After (L21-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/324.js#L21-L46) · [Before (L2600-L4081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/324.js#L2600-L4081)

```diff
- 	// Not defined on client, must be defined on server
- 	boughtCallback?: (
- 		playerId: PlayerId,
- 		cost: number,
- 		currency: string,
- 		categoryKey: ShopCategoryKey,
- 		itemKey: ShopItemKey,
- 		userInput: string,
- 		amount: number | undefined,
- 	) => void
- 	sell?: boolean // Optional, defaults to false. If true, the sign of "cost" is flipped. So a "cost" of -25 would give the player 25 currency AND be displayed as "25" (instead of -25)
- 	sortPriority?: number // Descending, bigger number means closer to the top
- 	hidden?: boolean
- 	smp?: SmpShopItemMeta // Set by the SMP marketplace plugin only, for its own shop screens
- 	loadout?: LoadoutShopItemMeta // Set by Cube Warfare only, for its loadout screen
- 	bedwars?: BedwarsShopItemMeta // Set by classic Bedwars only, for its shop skin
- ... (1466 more removed lines; see GitHub link above)
+     function Zx(xx, Ex) {
+       let Hx = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
+       const Kx = Ex.width,
+         rx = Ex.height;
+       if (xx instanceof Float32Array) {
+         let Ex = xx.byteLength / xx.BYTES_PER_ELEMENT;
+         const Hx = new Uint8Array(Ex);
+         for (; --Ex >= 0;) {
+           let Kx = xx[Ex];
+           Kx < 0 ? Kx = 0 : Kx > 1 && (Kx = 1), Hx[Ex] = 255 * Kx
+         }
+         xx = Hx
+       }
+       const vx = document.createElement("canvas");
+       vx.width = Kx, vx.height = rx;
+       const Bx = vx.getContext("2d");
+ ... (10 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/324.js` (Changed code · before: `L4336-L4337` → after: `L49-L539`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05R49) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05) · [After (L49-L539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/324.js#L49-L539) · [Before (L4336-L4337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/324.js#L4336-L4337)

```diff
-       var Wr = new Error("Cannot find module '" + rr + "'");
-       throw Wr.code = "MODULE_NOT_FOUND", Wr
+       let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
+         Hx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
+       const Kx = xx.getInternalTexture();
+       if (!Kx) return null;
+       const rx = xx._readPixelsSync(Ex, Hx);
+       return rx ? Zx(rx, xx.getSize(), Kx.invertY) : null
+     }
+     async function Yx(xx) {
+       let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
+         Hx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
+       const Kx = xx.getInternalTexture();
+       if (!Kx) return null;
+       const rx = await xx.readPixels(Ex, Hx);
+       return rx ? Zx(rx, xx.getSize(), Kx.invertY) : null
+     }
+     var Sx = Hx(41962),
+ ... (475 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/324.js` (Changed code · before: `L4339-L4348` → after: `L541`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05R541) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05) · [After (L541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/324.js#L541) · [Before (L4339-L4348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/324.js#L4339-L4348)

```diff
-     Wr.keys = () => [], Wr.resolve = Wr, Wr.id = 53363, rr.exports = Wr
-   },
-   53305: () => {},
-   53351: () => {},
-   53336: () => {},
-   53366: () => {},
-   53348: () => {},
-   53343: () => {},
-   53328: () => {},
-   53355: () => {}
+   }
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/325.js` (u5xdw.1043d2f9 → bvbs3a.145410a6)

- **File**: `bundles/preprod.bloxd.io/chunks/js/325.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02)

#### 1. `bundles/preprod.bloxd.io/chunks/js/325.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/325.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/325.js#L4-L6)

```diff
-   53298: (rr, Wr, or) => {
-     or.d(Wr, {
-       b: () => mr
+   53031: (xx, Ex, Hx) => {
+     Hx.r(Ex), Hx.d(Ex, {
+       default: () => Kx
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/325.js` (Changed code · before: `L8-L7377` → after: `L8-L64`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02) · [After (L8-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/325.js#L8-L64) · [Before (L8-L7377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/325.js#L8-L7377)

```diff
-     const mr = String.raw`interface Map<K, V> {
-     clear(): void;
-     /**
-      * @returns true if an element in the Map existed and has been removed, or false if the element does not exist.
-      */
-     delete(key: K): boolean;
-     /**
-      * Executes a provided function once per each key/value pair in the Map, in insertion order.
-      */
-     forEach(callbackfn: (value: V, key: K, map: Map<K, V>) => void, thisArg?: any): void;
-     /**
-      * Returns a specified element from the Map object. If the value that is associated to the provided key is an object, then you will get a reference to that object and any change made to that object will effectively modify it inside the Map.
-      * @returns Returns the element associated with the specified key. If no element is associated with the specified key, undefined is returned.
-      */
-     get(key: K): V | undefined;
-     /**
- ... (7354 more removed lines; see GitHub link above)
+     const Kx = {
+       welcome: Hx.p + "static/media/welcome.be414805a7c783d387a7.svg",
+       games_10: Hx.p + "static/media/games_10.dec8738350e8ca033dfd.svg",
+       games_25: Hx.p + "static/media/games_25.ee8d0b5789e37a993e67.svg",
+       games_100: Hx.p + "static/media/games_100.7c5a5363be5ad161affa.svg",
+       games_1000: Hx.p + "static/media/games_1000.0fe023ec367e2a894903.svg",
+       play_hour: Hx.p + "static/media/play_hour.e5c21282e59766955a85.svg",
+       play_3_hours: Hx.p + "static/media/play_3_hours.e1ad1717a53c198adf24.svg",
+       play_10_hours: Hx.p + "static/media/play_10_hours.6e77a3d24a27474ed76e.svg",
+       first_win: Hx.p + "static/media/first_win.61235402b633372c130b.svg",
+       wins_25: Hx.p + "static/media/wins_25.18a43f30215d6a26c84d.svg",
+       wins_250: Hx.p + "static/media/wins_250.ddee71edf476f3b4f320.svg",
+       try_again: Hx.p + "static/media/try_again.cc21320de2af593b8f51.svg",
+       losses_100: Hx.p + "static/media/losses_100.f8513593a160579d325e.svg",
+       losses_1000: Hx.p + "static/media/losses_1000.fdb33ec214bdc4028bcc.svg",
+       blocks_placed_100: Hx.p + "static/media/blocks_placed_100.51ed3e3a13f9cbc7af1d.svg",
+ ... (41 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/326.js` (u5xdw.1043d2f9 → bvbs3a.145410a6)

- **File**: `bundles/preprod.bloxd.io/chunks/js/326.js` (17 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea)

#### 1. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L4-L9` → after: `L4-L58`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L4-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/326.js#L4-L58) · [Before (L4-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/326.js#L4-L9)

```diff
-   53300: (rr, Wr, or) => {
-     function mr() {
-       return mr = Object.assign ? Object.assign.bind() : function(rr) {
-         for (var Wr = 1; Wr < arguments.length; Wr++) {
-           var or = arguments[Wr];
-           for (var mr in or)({}).hasOwnProperty.call(or, mr) && (rr[mr] = or[mr])
+   53411: (xx, Ex, Hx) => {
+     Hx.r(Ex), Hx.d(Ex, {
+       default: () => iE
+     });
+     var Kx = Hx(53415),
+       rx = Hx(53462),
+       vx = Hx(53464),
+       Bx = Hx(76),
+       ox = Hx(89),
+       fx = Hx(53482),
+       cx = Hx(53485),
+       Tx = Hx(7126),
+       px = Hx(53494),
+       hx = Hx(2395),
+       Px = Hx(53501),
+       Zx = Hx(53517),
+ ... (39 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L12` → after: `L61-L70`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR61) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L61-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/326.js#L61-L70) · [Before (L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/326.js#L12)

```diff
-       }, mr.apply(null, arguments)
+       }
+       eq(xx) {
+         return this.colour === xx.colour && this.playerName === xx.playerName && this.showName === xx.showName
+       }
+       get estimatedHeight() {
+         return -1
+       }
+       ignoreEvent() {
+         return !0
+       }
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L14-L16` → after: `L72-L153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR72) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L72-L153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/326.js#L72-L153) · [Before (L14-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/326.js#L14-L16)

```diff
-     or.d(Wr, {
-       d: () => Sr,
-       f: () => dr
+ 
+     function Lx(xx, Ex) {
+       const Hx = [],
+         Kx = [];
+       for (const [, Bx] of xx) {
+         const xx = Ex - Bx.lastMoved < kx;
+         if (Hx.push({
+             pos: Bx.head,
+             decoration: wx.c.widget({
+               widget: new mx(Bx.colour, Bx.playerName, xx),
+               side: 1
+             })
+           }), Bx.anchor !== Bx.head) {
+           const xx = Math.min(Bx.anchor, Bx.head),
+             Ex = Math.max(Bx.anchor, Bx.head);
+           Kx.push({
+ ... (66 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L18-L32` → after: `L155-L223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR155) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L155-L223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/326.js#L155-L223) · [Before (L18-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/326.js#L18-L32)

```diff
-     var xr = !1;
-     try {
-       xr = "undefined" !== typeof localStorage
-     } catch (Br) {}
-     var Vr = "undefined" !== typeof process,
-       Zr = xr && "function" === typeof localStorage.getItem && localStorage.getItem("DEBUG") || Vr && {
-         NODE_ENV: "production",
-         PUBLIC_URL: "",
-         WDS_SOCKET_HOST: void 0,
-         WDS_SOCKET_PATH: void 0,
-         WDS_SOCKET_PORT: void 0,
-         FAST_REFRESH: !0,
-         REACT_APP_DEV_URLS: "false"
-       }.DEBUG ? console.log : function(rr) {
-         return ""
+     const Wx = nx.L.define(),
+       ix = wx.c.mark({
+         class: "CodeInsertFlash"
+       }),
+       zx = nx.P.define({
+         create: () => wx.c.none,
+         update(xx, Ex) {
+           let Hx = xx.map(Ex.changes);
+           for (const Kx of Ex.effects) Kx.is(Wx) && (Hx = Kx.value ? wx.c.set(ix.range(Kx.value.from, Kx.value.to)) : wx.c.none);
+           return Hx
+         },
+         provide: xx => wx.h.mK.from(xx)
+       }),
+       Nx = nx.P.define({
+         create: () => !1,
+         update: (xx, Ex) => xx || void 0 !== Ex.annotation(nx.V.userEvent) && !Ex.annotation(nx.V.remote)
+ ... (53 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L35-L61` → after: `L256-L276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR256) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L256-L276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/326.js#L256-L276) · [Before (L35-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/326.js#L35-L61)

```diff
-     function dr(rr, Wr, or, xr, Vr) {
-       void 0 === xr && (xr = {});
-       var Zr = mr({}, Xr(or), xr),
-         dr = function(rr, Wr, or, xr, Vr) {
-           var Zr = [].concat(Wr),
-             dr = Er(rr, or, xr),
-             Rr = dr.compilerHost,
-             gr = dr.updateFile,
-             Xr = dr.deleteFile,
-             nr = new Map,
-             Sr = 0,
-             Br = mr({}, Rr, {
-               getProjectVersion: function() {
-                 return Sr.toString()
-               },
-               getCompilationSettings: function() {
- ... (11 more removed lines; see GitHub link above)
+     function rE(xx, Ex) {
+       const {
+         t: Hx
+       } = (0, KE.J)();
+       (0, tx.g)("CodeEditorInsertText", (Kx => {
+         let {
+           text: rx,
+           focus: vx
+         } = Kx;
+         const Bx = xx.current,
+           ox = null !== Bx && void 0 !== Bx && Bx.dom.isConnected ? function(xx, Ex) {
+             if (!sx(xx)) return null;
+             const {
+               from: Hx,
+               to: Kx
+             } = xx.selection.main, rx = Hx + Ex.length;
+ ... (5 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L63-L64` → after: `L278-L279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR278) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L278-L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/326.js#L278-L279) · [Before (L63-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/326.js#L63-L64)

```diff
-               getScriptVersion: function(rr) {
-                 return nr.get(rr) || "0"
+               selection: {
+                 anchor: rx
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L66` → after: `L281-L297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L281-L297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/326.js#L281-L297) · [Before (L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/326.js#L66)

```diff
-               writeFile: rr.writeFile
+               effects: [wx.h.scrollIntoView(rx, {
+                 y: "center"
+               }), Wx.of({
+                 from: Hx,
+                 to: rx
+               })],
+               userEvent: "input"
+             }
+           }(Bx.state, rx) : null;
+         null !== Bx && null !== ox ? (Bx.dispatch(ox), vx && Bx.focus(), setTimeout((() => {
+           Bx.dom.isConnected && Bx.dispatch({
+             effects: Wx.of(null)
+           })
+         }), 1500)) : (0, HE.j)(rx).then((() => {
+           Ex({
+             message: Hx("codeEditorWorld:pickCopied", {
+ ... (1 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L68-L95` → after: `L299-L363`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR299) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L299-L363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/326.js#L299-L363) · [Before (L68-L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/326.js#L68-L95)

```diff
-             Nr = {
-               languageServiceHost: Br,
-               updateFile: function(rr) {
-                 Sr++, nr.set(rr.fileName, Sr.toString()), Zr.includes(rr.fileName) || Zr.push(rr.fileName), gr(rr)
-               },
-               deleteFile: function(rr) {
-                 Sr++, nr.set(rr.fileName, Sr.toString());
-                 var Wr = Zr.indexOf(rr.fileName); - 1 !== Wr && Zr.splice(Wr, 1), Xr(rr)
-               }
-             };
-           return Nr
-         }(rr, Wr, Zr, or, Vr),
-         Rr = dr.languageServiceHost,
-         gr = dr.updateFile,
-         nr = dr.deleteFile,
-         Sr = or.createLanguageService(Rr),
- ... (12 more removed lines; see GitHub link above)
+             type: "success"
+           })
+         }), (xx => {
+           console.error("Pick could not copy the coordinates", xx), Ex({
+             message: Hx("codeEditorWorld:pickPlaceCursor", {
+               coords: rx
+             }),
+             type: "warning"
+           })
+         }))
+       }))
+     }
+     var vE = Hx(53455);
+     const BE = "#e45649",
+       oE = "#383a42",
+       fE = "#696c77",
+ ... (49 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L97-L98` → after: `L365-L366`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR365) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L365-L366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/326.js#L365-L366) · [Before (L97-L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/326.js#L97-L98)

```diff
-         createFile: function(rr, Wr) {
-           gr(or.createSourceFile(rr, Wr, Zr.target, !1))
+         ".cm-activeLineGutter": {
+           backgroundColor: TE
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L100-L110` → after: `L368-L371`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR368) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L368-L371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/326.js#L368-L371) · [Before (L100-L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/326.js#L100-L110)

```diff
-         updateFile: function(rr, Wr, mr) {
-           var xr = Sr.getProgram().getSourceFile(rr);
-           if (!xr) throw new Error("Did not find a source file for " + rr);
-           var Vr = xr.text,
-             Zr = null != mr ? mr : or.createTextSpan(0, Vr.length),
-             dr = Vr.slice(0, Zr.start) + Wr + Vr.slice(Zr.start + Zr.length),
-             Rr = or.updateSourceFile(xr, dr, {
-               span: Zr,
-               newLength: Wr.length
-             });
-           gr(Rr)
+         ".cm-foldPlaceholder": {
+           backgroundColor: "transparent",
+           border: "none",
+           color: "#555"
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L112-L114` → after: `L373-L389`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR373) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L373-L389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/326.js#L373-L389) · [Before (L112-L114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/326.js#L112-L114)

```diff
-         deleteFile: function(rr) {
-           var Wr = Sr.getProgram().getSourceFile(rr);
-           Wr && nr(Wr)
+         ".cm-tooltip": {
+           border: "none",
+           backgroundColor: hE
+         },
+         ".cm-tooltip .cm-tooltip-arrow:before": {
+           borderTopColor: "transparent",
+           borderBottomColor: "transparent"
+         },
+         ".cm-tooltip .cm-tooltip-arrow:after": {
+           borderTopColor: hE,
+           borderBottomColor: hE
+         },
+         ".cm-tooltip-autocomplete": {
+           "& > ul > li[aria-selected]": {
+             backgroundColor: TE,
+             color: oE
+ ... (1 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L116` → after: `L391-L523`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR391) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L391-L523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/326.js#L391-L523) · [Before (L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/326.js#L116)

```diff
-       }
+       }, {
+         dark: !1
+       }),
+       jE = lx.c.define([{
+         tag: vE.k.keyword,
+         color: "#a626a4"
+       }, {
+         tag: [vE.k.name, vE.k.deleted, vE.k.character, vE.k.propertyName, vE.k.macroName],
+         color: BE
+       }, {
+         tag: [vE.k.function(vE.k.variableName), vE.k.labelName],
+         color: "#4078f2"
+       }, {
+         tag: [vE.k.color, vE.k.constant(vE.k.name), vE.k.standard(vE.k.name)],
+         color: cE
+       }, {
+ ... (117 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L119-L120` → after: `L526-L529`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR526) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L526-L529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/326.js#L526-L529) · [Before (L119-L120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/326.js#L119-L120)

```diff
-     function Rr(rr) {
-       throw new Error("Method '" + rr + "' is not implemented.")
+     function tE(xx, Ex, Hx) {
+       const Kx = Hx || "\n",
+         rx = xx.getSourceFile(Ex);
+       (null === rx || void 0 === rx ? void 0 : rx.text) !== Kx && (rx && xx.deleteFile(Ex), xx.createFile(Ex, Kx))
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L124-L128` → after: `L534-L588`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR534) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L534-L588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/326.js#L534-L588) · [Before (L124-L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/326.js#L124-L128)

```diff
-       return function() {
-         for (var or = arguments.length, mr = new Array(or), xr = 0; xr < or; xr++) mr[xr] = arguments[xr];
-         var Vr = Wr.apply(void 0, mr),
-           dr = "string" === typeof Vr ? Vr.slice(0, 80) + "..." : Vr;
-         return Zr.apply(void 0, ["> " + rr].concat(mr)), Zr("< " + dr), Vr
+       let Hx;
+       const Kx = new Map;
+       return rx => {
+         var vx, Bx, ox;
+         null === (vx = Hx) || void 0 === vx || vx.disconnect(), Hx = new nE;
+         const fx = Hx.whenVisible,
+           cx = xx.languageService.getCompletionsAtPosition(Ex, rx.pos, {}),
+           Tx = xx.getSourceFile(Ex);
+         if (!cx) return {
+           from: rx.pos,
+           options: []
+         };
+         let px = null !== (Bx = null === (ox = cx.optionalReplacementSpan) || void 0 === ox ? void 0 : ox.start) && void 0 !== Bx ? Bx : rx.pos;
+         if (!cx.optionalReplacementSpan) {
+           const xx = rx.state.doc.sliceString(0, rx.pos);
+           for (; px > 0 && /[\w$]/.test(xx[px - 1]);) px--
+ ... (39 more added lines; see GitHub link above)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L131-L147` → after: `L591-L630`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR591) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L591-L630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/326.js#L591-L630) · [Before (L131-L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/326.js#L131-L147)

```diff
-     var Xr = function(rr) {
-         return mr({}, rr.getDefaultCompilerOptions(), {
-           jsx: rr.JsxEmit.React,
-           strict: !0,
-           esModuleInterop: !0,
-           module: rr.ModuleKind.ESNext,
-           suppressOutputPathCheck: !0,
-           skipLibCheck: !0,
-           skipDefaultLibCheck: !0
-         }, rr.versionMajorMinor && Number(rr.versionMajorMinor.split(".")[0]) >= 6 ? {
-           ignoreDeprecations: "6.0"
-         } : {
-           moduleResolution: rr.ModuleResolutionKind.NodeJs
-         })
-       },
-       nr = function(rr) {
- ... (1 more removed lines; see GitHub link above)
+     const QE = {
+       position: 80,
+       render(xx) {
+         const Ex = AE.get(xx);
+         if (!Ex) return null;
+         const Hx = document.createElement("span");
+         return Hx.className = "cm-completionDetail", Hx.textContent = Ex.knownType.get(Ex.typeKey) || "\xa0", Ex.whenVisible(Hx, (() => {
+           const xx = Ex.details();
+           if (xx) {
+             const Kx = jx().displayPartsToString(xx.displayParts);
+             Ex.knownType.set(Ex.typeKey, Kx), Hx.textContent = Kx || "\xa0"
+           }
+         })), Hx
+       }
+     };
+     class nE {
+ ... (24 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L151-L195` → after: `L634-L656`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR634) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L634-L656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/326.js#L634-L656) · [Before (L151-L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/326.js#L151-L195)

```diff
-       return {
-         args: [],
-         createDirectory: function() {
-           return Rr("createDirectory")
-         },
-         directoryExists: gr("directoryExists", (function(Wr) {
-           return Array.from(rr.keys()).some((function(rr) {
-             return rr.startsWith(Wr)
-           }))
-         })),
-         exit: function() {
-           return Rr("exit")
-         },
-         fileExists: gr("fileExists", (function(Wr) {
-           return rr.has(Wr) || rr.has(nr(Wr))
-         })),
- ... (29 more removed lines; see GitHub link above)
+       let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
+ 
+       function Hx(xx, Ex) {
+         let Hx = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
+         const Kx = [];
+         for (const rx of xx) {
+           let xx;
+           xx = "punctuation" === rx.kind ? XE.text : "parameterName" === rx.kind ? XE.parameterName : Ex, Kx.push({
+             str: rx.text,
+             style: {
+               color: xx,
+               opacity: Hx ? .5 : void 0
+             }
+           })
+         }
+         return Kx
+ ... (7 more added lines; see GitHub link above)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L201-L218` → after: `L678-L703`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR678) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L678-L703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/326.js#L678-L703) · [Before (L201-L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/326.js#L201-L218)

```diff
-       var xr = new Map;
-       return {
-         compilerHost: mr({}, rr, {
-           getCanonicalFileName: function(rr) {
-             return rr
-           },
-           getDefaultLibFileName: function() {
-             return "/" + or.getDefaultLibFileName(Wr)
-           },
-           getNewLine: function() {
-             return rr.newLine
-           },
-           getSourceFile: function(mr, Vr) {
-             var Zr, dr;
-             return xr.get(mr) || (dr = or.createSourceFile(mr, rr.readFile(mr), null != (Zr = null != Vr ? Vr : Wr.target) ? Zr : Xr(or).target, !1), xr.set(dr.fileName, dr), dr)
-           },
- ... (2 more removed lines; see GitHub link above)
+       return () => {
+         let Kx = [...Ex.languageService.getSemanticDiagnostics(Hx), ...Ex.languageService.getSyntacticDiagnostics(Hx)];
+         return Kx = Kx.filter((xx => !(0, Ax.F)(xx.start) && !(0, Ax.F)(xx.length) && !VE.has(xx.code))), xx || (Kx = Kx.filter((xx => !IE.has(xx.code)))), Kx.map((xx => ({
+           from: xx.start,
+           to: xx.start + xx.length,
+           message: "string" === typeof xx.messageText ? xx.messageText : xx.messageText.messageText,
+           severity: lE.has(xx.code) ? "warning" : "error"
+         })))
+       }
+     }
+ 
+     function JE(xx) {
+       return Ex => {
+         const Hx = document.createElement("div");
+         Hx.className = "CodeEditorTooltip";
+         let Kx = !1;
+ ... (10 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/327.js` (u5xdw.1043d2f9 → bvbs3a.145410a6)

- **File**: `bundles/preprod.bloxd.io/chunks/js/327.js` (867 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9)

#### 1. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L4-L2269` → after: `L4-L79`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L4-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L4-L79) · [Before (L4-L2269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L4-L2269)

```diff
-   53320: (rr, Wr, or) => {
-     var mr = "/index.js",
-       xr = {};
-     (rr => {
-       var Wr = Object.defineProperty,
-         xr = (Object.getOwnPropertyDescriptor, Object.getOwnPropertyNames, Object.prototype.hasOwnProperty, (rr, or) => {
-           for (var mr in or) Wr(rr, mr, {
-             get: or[mr],
-             enumerable: !0
-           })
-         }),
-         Vr = {};
-       xr(Vr, {
-         ANONYMOUS: () => Y4,
-         AccessFlags: () => gV,
-         AssertionLevel: () => Ko,
- ... (2250 more removed lines; see GitHub link above)
+   53415: (xx, Ex, Hx) => {
+     Hx.d(Ex, {
+       c: () => qE,
+       g: () => AE,
+       h: () => dE,
+       j: () => fx,
+       l: () => gE,
+       n: () => cx,
+       o: () => hE
+     });
+     var Kx = Hx(53421),
+       rx = Hx(53423),
+       vx = Hx(53441);
+     class Bx {
+       constructor(xx, Ex, Hx, Kx) {
+         this.state = xx, this.pos = Ex, this.explicit = Hx, this.view = Kx, this.abortListeners = [], this.abortOnDocChange = !1
+ ... (60 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L2272-L2277` → after: `L83-L89`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R83) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L83-L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L83-L89) · [Before (L2272-L2277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L2272-L2277)

```diff
-       function Sr(rr, Wr) {
-         if (void 0 !== rr)
-           for (let or = 0; or < rr.length; or++) {
-             const mr = Wr(rr[or], or);
-             if (mr) return mr
-           }
+     function cx(xx, Ex) {
+       return Hx => {
+         for (let Ex = (0, vx.sb)(Hx.state).resolveInner(Hx.pos, -1); Ex; Ex = Ex.parent) {
+           if (xx.indexOf(Ex.name) > -1) return null;
+           if (Ex.type.isTop) break
+         }
+         return Ex(Hx)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L2279-L2284` → after: `L91-L127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R91) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L91-L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L91-L127) · [Before (L2279-L2284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L2279-L2284)

```diff
- 
-       function Er(rr, Wr) {
-         if (void 0 !== rr)
-           for (let or = rr.length - 1; or >= 0; or--) {
-             const mr = Wr(rr[or], or);
-             if (mr) return mr
+     }
+     class Tx {
+       constructor(xx, Ex, Hx, Kx) {
+         this.completion = xx, this.source = Ex, this.match = Hx, this.score = Kx
+       }
+     }
+ 
+     function px(xx) {
+       return xx.selection.main.from
+     }
+ 
+     function hx(xx, Ex) {
+       var Hx;
+       let {
+         source: Kx
+       } = xx, rx = Ex && "^" != Kx[0], vx = "$" != Kx[Kx.length - 1];
+ ... (21 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L2286-L2292` → after: `L129-L176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L129-L176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L129-L176) · [Before (L2286-L2292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L2286-L2292)

```diff
-       }
- 
-       function Br(rr, Wr) {
-         if (void 0 !== rr)
-           for (let or = 0; or < rr.length; or++) {
-             const mr = Wr(rr[or], or);
-             if (void 0 !== mr) return mr
+         })),
+         scrollIntoView: !0,
+         userEvent: "input.complete"
+       }
+     }
+     const jx = new WeakMap;
+ 
+     function Yx(xx) {
+       if (!Array.isArray(xx)) return xx;
+       let Ex = jx.get(xx);
+       return Ex || jx.set(xx, Ex = fx(xx)), Ex
+     }
+     const Sx = Kx.L.define(),
+       dx = Kx.L.define();
+     class Gx {
+       constructor(xx) {
+ ... (32 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L2294-L2299` → after: `L178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L178) · [Before (L2294-L2299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L2294-L2299)

```diff
-       }
- 
-       function Nr(rr, Wr) {
-         for (const or of rr) {
-           const rr = Wr(or);
-           if (void 0 !== rr) return rr
+           return this.ret(Bx, [0, vx])
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L2301-L2345` → after: `L180-L187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L180-L187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L180-L187) · [Before (L2301-L2345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L2301-L2345)

```diff
-       }
- 
-       function Ur(rr, Wr, or) {
-         let mr = or;
-         if (rr) {
-           let or = 0;
-           for (const xr of rr) mr = Wr(mr, xr, or), or++
-         }
-         return mr
-       }
- 
-       function zr(rr, Wr, or) {
-         const mr = [];
-         pm.assertEqual(rr.length, Wr.length);
-         for (let xr = 0; xr < rr.length; xr++) mr.push(or(rr[xr], Wr[xr], xr));
-         return mr
- ... (29 more removed lines; see GitHub link above)
+         let ox = xx.indexOf(this.pattern);
+         if (0 == ox) return this.ret(xx.length == this.pattern.length ? 0 : -100, [0, this.pattern.length]);
+         let fx = Ex.length,
+           cx = 0;
+         if (ox < 0) {
+           for (let vx = 0, Bx = Math.min(xx.length, 200); vx < Bx && cx < fx;) {
+             let Bx = (0, Kx.Y)(xx, vx);
+             Bx != Ex[cx] && Bx != Hx[cx] || (rx[cx++] = vx), vx += (0, Kx.ab)(Bx)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L2349-L2361` → after: `L259-L261`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L259-L261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L259-L261) · [Before (L2349-L2361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L2349-L2361)

```diff
-       function lr(rr, Wr, or) {
-         if (void 0 === rr) return -1;
-         for (let mr = or ?? 0; mr < rr.length; mr++)
-           if (Wr(rr[mr], mr)) return mr;
-         return -1
-       }
- 
-       function Qr(rr, Wr, or) {
-         if (void 0 === rr) return -1;
-         for (let mr = or ?? rr.length - 1; mr >= 0; mr--)
-           if (Wr(rr[mr], mr)) return mr;
-         return -1
-       }
+     function Rx(xx, Ex) {
+       return xx ? Ex ? xx + " " + Ex : xx : Ex
+     }
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L2363-L2368` → after: `L263-L365`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L263-L365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L263-L365) · [Before (L2363-L2368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L2363-L2368)

```diff
-       function Fr(rr, Wr) {
-         let or = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Lo;
-         if (void 0 !== rr)
-           for (let mr = 0; mr < rr.length; mr++)
-             if (or(rr[mr], Wr)) return !0;
-         return !1
+     function tx(xx, Ex, Hx, Kx, vx, Bx) {
+       let ox, fx, cx = xx.textDirection == rx.f.RTL,
+         Tx = cx,
+         px = !1,
+         hx = "top",
+         Px = Ex.left - vx.left,
+         Zx = vx.right - Ex.right,
+         jx = Kx.right - Kx.left,
+         Yx = Kx.bottom - Kx.top;
+       if (Tx && Px < Math.min(jx, Zx) ? Tx = !1 : !Tx && Zx < Math.min(jx, Px) && (Tx = !0), jx <= (Tx ? Px : Zx)) ox = Math.max(vx.top, Math.min(Hx.top, vx.bottom - Yx)) - Ex.top, fx = Math.min(400, Tx ? Px : Zx);
+       else {
+         px = !0, fx = Math.min(400, (cx ? Ex.right : vx.right - Ex.left) - 30);
+         let xx = vx.bottom - Ex.bottom;
+         xx >= Yx || xx > Ex.top ? ox = Hx.bottom - Ex.top : (hx = "bottom", ox = Ex.bottom - Hx.top)
+       }
+       return {
+ ... (87 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L2370-L2374` → after: `L367-L368`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R367) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L367-L368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L367-L368) · [Before (L2370-L2374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L2370-L2374)

```diff
- 
-       function ar(rr, Wr, or) {
-         for (let mr = or ?? 0; mr < rr.length; mr++)
-           if (Fr(Wr, rr.charCodeAt(mr))) return mr;
-         return -1
+       mount() {
+         this.updateSel()
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L2376-L2383` → after: `L370-L373`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R370) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L370-L373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L370-L373) · [Before (L2376-L2383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L2376-L2383)

```diff
- 
-       function Cr(rr, Wr) {
-         let or = 0;
-         if (void 0 !== rr)
-           for (let mr = 0; mr < rr.length; mr++) {
-             Wr(rr[mr], mr) && or++
-           }
-         return or
+       showOptions(xx, Ex) {
+         this.list && this.list.remove(), this.list = this.dom.appendChild(this.createListBox(xx, Ex, this.range)), this.list.addEventListener("scroll", (() => {
+           this.info && this.view.requestMeasure(this.placeInfoReq)
+         }))
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L2385-L2398` → after: `L375-L385`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R375) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L375-L385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L375-L385) · [Before (L2385-L2398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L2385-L2398)

```diff
- 
-       function Ar(rr, Wr) {
-         if (void 0 !== rr) {
-           const or = rr.length;
-           let mr = 0;
-           for (; mr < or && Wr(rr[mr]);) mr++;
-           if (mr < or) {
-             const xr = rr.slice(0, mr);
-             for (mr++; mr < or;) {
-               const or = rr[mr];
-               Wr(or) && xr.push(or), mr++
-             }
-             return xr
-           }
+       update(xx) {
+         var Ex;
+         let Hx = xx.state.field(this.stateField),
+           Kx = xx.startState.field(this.stateField);
+         if (this.updateTooltipClass(xx.state), Hx != Kx) {
+           let {
+             options: rx,
+             selected: vx,
+             disabled: Bx
+           } = Hx.open;
+           Kx.open && Kx.open.options == rx || (this.range = bx(rx.length, vx, xx.state.facet(ax).maxRenderedOptions), this.showOptions(rx, Hx.id)), this.updateSel(), Bx != (null === (Ex = Kx.open) || void 0 === Ex ? void 0 : Ex.disabled) && this.dom.classList.toggle("cm-tooltip-a … [truncated]
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L2402-L2406` → after: `L388-L394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R388) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L388-L394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L388-L394) · [Before (L2402-L2406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L2402-L2406)

```diff
- 
-       function fr(rr, Wr) {
-         let or = 0;
-         for (let mr = 0; mr < rr.length; mr++) Wr(rr[mr], mr, rr) && (rr[or] = rr[mr], or++);
-         rr.length = or
+       updateTooltipClass(xx) {
+         let Ex = this.tooltipClass(xx);
+         if (Ex != this.currentClass) {
+           for (let xx of this.currentClass.split(" ")) xx && this.dom.classList.remove(xx);
+           for (let xx of Ex.split(" ")) xx && this.dom.classList.add(xx);
+           this.currentClass = Ex
+         }
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L2408-L2410` → after: `L396-L397`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R396) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L396-L397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L396-L397) · [Before (L2408-L2410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L2408-L2410)

```diff
- 
-       function wr(rr) {
-         rr.length = 0
+       positioned(xx) {
+         this.space = xx, this.info && this.view.requestMeasure(this.placeInfoReq)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L2412-L2417` → after: `L399-L416`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R399) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L399-L416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L399-L416) · [Before (L2412-L2417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L2412-L2417)

```diff
- 
-       function Or(rr, Wr) {
-         let or;
-         if (void 0 !== rr) {
-           or = [];
-           for (let mr = 0; mr < rr.length; mr++) or.push(Wr(rr[mr], mr))
+       updateSel() {
+         let xx = this.view.state.field(this.stateField),
+           Ex = xx.open;
+         (Ex.selected > -1 && Ex.selected < this.range.from || Ex.selected >= this.range.to) && (this.range = bx(Ex.options.length, Ex.selected, this.view.state.facet(ax).maxRenderedOptions), this.showOptions(Ex.options, xx.id));
+         let Hx = this.updateSelectedOption(Ex.selected);
+         if (Hx) {
+           this.destroyInfo();
+           let {
+             completion: Kx
+           } = Ex.options[Ex.selected], {
+             info: vx
+           } = Kx;
+           if (!vx) return;
+           let Bx = "string" === typeof vx ? document.createTextNode(vx) : vx(Kx);
+           if (!Bx) return;
+           "then" in Bx ? Bx.then((Ex => {
+ ... (2 more added lines; see GitHub link above)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L2421-L2435` → after: `L419-L455`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R419) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L419-L455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L419-L455) · [Before (L2421-L2435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L2421-L2435)

```diff
- 
-       function* kr(rr, Wr) {
-         for (const or of rr) yield Wr(or)
-       }
- 
-       function hr(rr, Wr) {
-         if (void 0 !== rr)
-           for (let or = 0; or < rr.length; or++) {
-             const mr = rr[or],
-               xr = Wr(mr, or);
-             if (mr !== xr) {
-               const mr = rr.slice(0, or);
-               for (mr.push(xr), or++; or < rr.length; or++) mr.push(Wr(rr[or], or));
-               return mr
-             }
+       addInfoPane(xx, Ex) {
+         this.destroyInfo();
+         let Hx = this.info = document.createElement("div");
+         if (Hx.className = "cm-tooltip cm-completionInfo", Hx.id = "cm-completionInfo-" + Math.floor(65535 * Math.random()).toString(16), null != xx.nodeType) Hx.appendChild(xx), this.infoDestroy = null;
+         else {
+           let {
+             dom: Ex,
+             destroy: Kx
+           } = xx;
+           Hx.appendChild(Ex), this.infoDestroy = Kx || null
+         }
+         this.dom.appendChild(Hx), this.view.requestMeasure(this.placeInfoReq)
+       }
+       updateSelectedOption(xx) {
+         let Ex = null;
+         for (let Hx = this.list.firstChild, Kx = this.range.from; Hx; Hx = Hx.nextSibling, Kx++) "LI" == Hx.nodeName && Hx.id ? Kx == xx ? Hx.hasAttribute("aria-selected") || (Hx.setAttribute("aria-selected", "true"), Ex = Hx) : Hx.hasAttribute("aria-selected") && (Hx.removeAttri … [truncated]
+ ... (21 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L2446` → after: `L458`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R458) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L458) · [Before (L2446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L2446)

```diff
-         return Wr
+         return Kx.top > Math.min(rx.bottom, Ex.bottom) - 10 || Kx.bottom < Math.max(rx.top, Ex.top) + 10 ? null : this.view.state.facet(ax).positionInfo(this.view, Ex, Kx, Hx, rx, this.dom)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L2448-L2456` → after: `L460-L461`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R460) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L460-L461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L460-L461) · [Before (L2448-L2456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L2448-L2456)

```diff
- 
-       function br(rr, Wr) {
-         let or;
-         if (void 0 !== rr)
-           for (let mr = 0; mr < rr.length; mr++) {
-             const xr = Wr(rr[mr], mr);
-             xr && (or = oo(xr) ? XW(or, xr) : dW(or, xr))
-           }
-         return or ?? gr
+       placeInfo(xx) {
+         this.info && (xx ? (xx.style && (this.info.style.cssText = xx.style), this.info.className = "cm-tooltip cm-completionInfo " + (xx.class || "")) : this.info.style.cssText = "top: -1e6px")
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L2458-L2464` → after: `L463-L482`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R463) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L463-L482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L463-L482) · [Before (L2458-L2464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L2458-L2464)

```diff
- 
-       function Gr(rr, Wr) {
-         const or = [];
-         if (void 0 !== rr)
-           for (let mr = 0; mr < rr.length; mr++) {
-             const xr = Wr(rr[mr], mr);
-             xr && (oo(xr) ? XW(or, xr) : or.push(xr))
+       createListBox(xx, Ex, Hx) {
+         const Kx = document.createElement("ul");
+         Kx.id = Ex, Kx.setAttribute("role", "listbox"), Kx.setAttribute("aria-expanded", "true"), Kx.setAttribute("aria-label", this.view.state.phrase("Completions")), Kx.addEventListener("mousedown", (xx => {
+           xx.target == Kx && xx.preventDefault()
+         }));
+         let rx = null;
+         for (let vx = Hx.from; vx < Hx.to; vx++) {
+           let {
+             completion: Bx,
+             match: ox
+           } = xx[vx], {
+             section: fx
+           } = Bx;
+           if (fx) {
+             let xx = "string" == typeof fx ? fx : fx.name;
+             if (xx != rx && (vx > Hx.from || 0 == Hx.from))
+ ... (4 more added lines; see GitHub link above)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L2466-L2482` → after: `L484-L490`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R484) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L484-L490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L484-L490) · [Before (L2466-L2482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L2466-L2482)

```diff
-         return or
-       }
- 
-       function* tr(rr, Wr) {
-         for (const or of rr) {
-           const rr = Wr(or);
-           rr && (yield* rr)
-         }
-       }
- 
-       function er(rr, Wr) {
-         let or;
-         if (void 0 !== rr)
-           for (let mr = 0; mr < rr.length; mr++) {
-             const xr = rr[mr],
-               Vr = Wr(xr, mr);
- ... (1 more removed lines; see GitHub link above)
+           const cx = Kx.appendChild(document.createElement("li"));
+           cx.id = Ex + "-" + vx, cx.setAttribute("role", "option");
+           let Tx = this.optionClass(Bx);
+           Tx && (cx.className = Tx);
+           for (let xx of this.optionContent) {
+             let Ex = xx(Bx, this.view.state, this.view, ox);
+             Ex && cx.appendChild(Ex)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L2494` → after: `L493`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R493) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L493) · [Before (L2494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L2494)

```diff
-         return or
+         return Hx.from && Kx.classList.add("cm-completionListIncompleteTop"), Hx.to < xx.length && Kx.classList.add("cm-completionListIncompleteBottom"), Kx
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L2496-L2504` → after: `L495-L496`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R495) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L495-L496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L495-L496) · [Before (L2496-L2504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L2496-L2504)

```diff
- 
-       function vr(rr, Wr) {
-         const or = [];
-         if (void 0 !== rr)
-           for (let mr = 0; mr < rr.length; mr++) {
-             const xr = Wr(rr[mr], mr);
-             void 0 !== xr && or.push(xr)
-           }
-         return or
+       destroyInfo() {
+         this.info && (this.infoDestroy && this.infoDestroy(), this.info.remove(), this.info = null)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L2506-L2511` → after: `L498-L499`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R498) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L498-L499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L498-L499) · [Before (L2506-L2511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L2506-L2511)

```diff
- 
-       function* Mr(rr, Wr) {
-         for (const or of rr) {
-           const rr = Wr(or);
-           void 0 !== rr && (yield rr)
-         }
+       destroy() {
+         this.destroyInfo()
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L2514-L2518` → after: `L503-L505`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R503) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L503-L505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L503-L505) · [Before (L2514-L2518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L2514-L2518)

```diff
-       function Jr(rr, Wr, or) {
-         if (rr.has(Wr)) return rr.get(Wr);
-         const mr = or();
-         return rr.set(Wr, mr), mr
-       }
+     function nx(xx, Ex) {
+       return Hx => new Qx(Hx, xx, Ex)
+     }
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L2520-L2521` → after: `L507-L512`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R507) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L507-L512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L507-L512) · [Before (L2520-L2521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L2520-L2521)

```diff
-       function qr(rr, Wr) {
-         return !rr.has(Wr) && (rr.add(Wr), !0)
+     function wx(xx) {
+       return 100 * (xx.boost || 0) + (xx.apply ? 10 : 0) + (xx.info ? 5 : 0) + (xx.type ? 1 : 0)
+     }
+     class Dx {
+       constructor(xx, Ex, Hx, Kx, rx, vx) {
+         this.options = xx, this.attrs = Ex, this.tooltip = Hx, this.timestamp = Kx, this.selected = rx, this.disabled = vx
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L2523-L2525` → after: `L514-L515`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R514) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L514-L515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L514-L515) · [Before (L2523-L2525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L2523-L2525)

```diff
- 
-       function* Hr(rr) {
-         yield rr
+       setSelected(xx, Ex) {
+         return xx == this.selected || xx >= this.options.length ? this : new Dx(this.options, gx(Ex, xx), this.tooltip, this.timestamp, xx, this.disabled)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L2527-L2543` → after: `L517-L566`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R517) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L517-L566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L517-L566) · [Before (L2527-L2543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L2527-L2543)

```diff
- 
-       function ur(rr, Wr, or) {
-         let mr;
-         if (void 0 !== rr) {
-           mr = [];
-           const xr = rr.length;
-           let Vr, Zr, dr = 0,
-             Rr = 0;
-           for (; dr < xr;) {
-             for (; Rr < xr;) {
-               if (Zr = Wr(rr[Rr], Rr), 0 === Rr) Vr = Zr;
-               else if (Zr !== Vr) break;
-               Rr++
-             }
-             if (dr < Rr) {
-               const Wr = or(rr.slice(dr, Rr), Vr, dr, Rr);
- ... (1 more removed lines; see GitHub link above)
+       static build(xx, Ex, Hx, Kx, rx, vx) {
+         if (Kx && !vx && xx.some((xx => xx.isPending))) return Kx.setDisabled();
+         let Bx = function(xx, Ex) {
+           let Hx = [],
+             Kx = null,
+             rx = null,
+             vx = xx => {
+               Hx.push(xx);
+               let {
+                 section: Ex
+               } = xx.completion;
+               if (Ex) {
+                 Kx || (Kx = []);
+                 let xx = "string" == typeof Ex ? Ex : Ex.name;
+                 Kx.some((Ex => Ex.name == xx)) || Kx.push("string" == typeof Ex ? {
+                   name: xx
+ ... (34 more added lines; see GitHub link above)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L2548` → after: `L588-L592`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R588) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L588-L592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L588-L592) · [Before (L2548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L2548)

```diff
-         return mr
+         return new Dx(Bx, gx(Hx, ox), {
+           pos: xx.reduce(((xx, Ex) => Ex.hasResult() ? Math.min(xx, Ex.from) : xx), 1e8),
+           create: Jx,
+           above: rx.aboveCursor
+         }, Kx ? Kx.timestamp : Date.now(), ox, !1)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L2550-L2557` → after: `L594-L598`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R594) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L594-L598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L594-L598) · [Before (L2550-L2557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L2550-L2557)

```diff
- 
-       function Tr(rr, Wr) {
-         if (void 0 === rr) return;
-         const or = new Map;
-         return rr.forEach(((rr, mr) => {
-           const [xr, Vr] = Wr(mr, rr);
-           or.set(xr, Vr)
-         })), or
+       map(xx) {
+         return new Dx(this.options, this.attrs, {
+           ...this.tooltip,
+           pos: xx.mapPos(this.tooltip.pos)
+         }, this.timestamp, this.selected, this.disabled)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L2559-L2566` → after: `L600-L601`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R600) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L600-L601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L600-L601) · [Before (L2559-L2566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L2559-L2566)

```diff
- 
-       function Yr(rr, Wr) {
-         if (void 0 !== rr) {
-           if (void 0 === Wr) return rr.length > 0;
-           for (let or = 0; or < rr.length; or++)
-             if (Wr(rr[or])) return !0
-         }
-         return !1
+       setDisabled() {
+         return new Dx(this.options, this.attrs, this.tooltip, this.timestamp, this.selected, !0)
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L2568-L2572` → after: `L603-L606`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R603) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L603-L606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L603-L606) · [Before (L2568-L2572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L2568-L2572)

```diff
- 
-       function sr(rr, Wr, or) {
-         let mr;
-         for (let xr = 0; xr < rr.length; xr++) Wr(rr[xr]) ? mr = void 0 === mr ? xr : mr : void 0 !== mr && (or(mr, xr), mr = void 0);
-         void 0 !== mr && or(mr, rr.length)
+     }
+     class Fx {
+       constructor(xx, Ex, Hx) {
+         this.active = xx, this.id = Ex, this.open = Hx
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L2574-L2576` → after: `L608-L609`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R608) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L608-L609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L608-L609) · [Before (L2574-L2576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L2574-L2576)

```diff
- 
-       function yr(rr, Wr) {
-         return void 0 === Wr || 0 === Wr.length ? rr : void 0 === rr || 0 === rr.length ? Wr : [...rr, ...Wr]
+       static start() {
+         return new Fx(Vx, "cm-ac-" + Math.floor(2e6 * Math.random()).toString(36), null)
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L2579` → after: `L644-L681`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R644) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L644-L681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L644-L681) · [Before (L2579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L2579)

```diff
-       function ir(rr, Wr) {
+     function gx(xx, Ex) {
+       let Hx = {
+         "aria-autocomplete": "list",
+         "aria-haspopup": "listbox",
+         "aria-controls": xx
+       };
+       return Ex > -1 && (Hx["aria-activedescendant"] = xx + "-" + Ex), Hx
+     }
+     const Vx = [];
+ 
+     function Ix(xx, Ex) {
+       if (xx.isUserEvent("input.complete")) {
+         let Hx = xx.annotation(Px);
+         if (Hx && Ex.activateOnCompletion(Hx)) return 12
+       }
+       let Hx = xx.isUserEvent("input.type");
+ ... (22 more added lines; see GitHub link above)
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L2582-L2584` → after: `L684-L685`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R684) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L684-L685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L684-L685) · [Before (L2582-L2584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L2582-L2584)

```diff
- 
-       function Pr(rr) {
-         return rr.map(ir)
+       updateFor(xx, Ex) {
+         return this.map(xx.changes)
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L2586-L2599` → after: `L687-L688`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R687) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L687-L688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L687-L688) · [Before (L2586-L2599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L2586-L2599)

```diff
- 
-       function jr(rr, Wr, or) {
-         const mr = Pr(rr);
-         ! function(rr, Wr, or) {
-           Wr.sort(((Wr, mr) => or(rr[Wr], rr[mr]) || Co(Wr, mr)))
-         }(rr, mr, or);
-         let xr = rr[mr[0]];
-         const Vr = [mr[0]];
-         for (let Zr = 1; Zr < mr.length; Zr++) {
-           const or = mr[Zr],
-             dr = rr[or];
-           Wr(xr, dr) || (Vr.push(or), xr = dr)
-         }
-         return Vr.sort(), Vr.map((Wr => rr[Wr]))
+       map(xx) {
+         return this
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L2601-L2607` → after: `L690-L691`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R690) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L690-L691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L690-L691) · [Before (L2601-L2607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L2601-L2607)

```diff
- 
-       function rW(rr, Wr, or) {
-         return 0 === rr.length ? [] : 1 === rr.length ? rr.slice() : or ? jr(rr, Wr, or) : function(rr, Wr) {
-           const or = [];
-           for (let mr = 0; mr < rr.length; mr++) nW(or, rr[mr], Wr);
-           return or
-         }(rr, Wr)
+       touches(xx) {
+         return xx.changes.touchesRange(px(xx.state))
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L2609-L2611` → after: `L693-L696`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R693) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L693-L696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L693-L696) · [Before (L2609-L2611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L2609-L2611)

```diff
- 
-       function WW() {
-         return []
+     }
+     class yx extends lx {
+       constructor(xx, Ex, Hx, Kx, rx, vx) {
+         super(xx, 3, Ex), this.limit = Hx, this.result = Kx, this.from = rx, this.to = vx
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L2613-L2625` → after: `L698-L699`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R698) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L698-L699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L698-L699) · [Before (L2613-L2625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L2613-L2625)

```diff
- 
-       function oW(rr, Wr, or, mr, xr) {
-         if (0 === rr.length) return rr.push(Wr), !0;
-         const Vr = AW(rr, Wr, Eo, or);
-         if (Vr < 0) {
-           if (mr && !xr) {
-             const or = ~Vr;
-             if (or > 0 && mr(Wr, rr[or - 1])) return !1;
-             if (or < rr.length && mr(Wr, rr[or])) return rr.splice(or, 1, Wr), !0
-           }
-           return rr.splice(~Vr, 0, Wr), !0
-         }
-         return !!xr && (rr.splice(Vr, 0, Wr), !0)
+       hasResult() {
+         return !0
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L2628-L2640` → after: `L734-L836`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R734) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L734-L836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L734-L836) · [Before (L2628-L2640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L2628-L2640)

```diff
-       function mW(rr, Wr, or) {
-         return function(rr, Wr) {
-           if (0 === rr.length) return gr;
-           let or = rr[0];
-           const mr = [or];
-           for (let xr = 1; xr < rr.length; xr++) {
-             const Vr = rr[xr];
-             switch (Wr(Vr, or)) {
-               case !0:
-               case 0:
-                 continue;
-               case -1:
-                 return pm.fail("Array is unsorted.")
+     function Mx(xx, Ex) {
+       const Hx = Ex.completion.apply || Ex.completion.label;
+       let Kx = xx.state.field(kx).active.find((xx => xx.source == Ex.source));
+       return Kx instanceof yx && ("string" == typeof Hx ? xx.dispatch({
+         ...Zx(xx.state, Hx, Kx.from, Kx.to),
+         annotations: Px.of(Ex.completion)
+       }) : Hx(xx, Ex.completion, Kx.from, Kx.to), !0)
+     }
+     const Jx = nx(kx, Mx);
+ 
+     function ex(xx) {
+       let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "option";
+       return Hx => {
+         let Kx = Hx.state.field(kx, !1);
+         if (!Kx || !Kx.open || Kx.open.disabled || Date.now() - Kx.open.timestamp < Hx.state.facet(ax).interactionDelay) return !1;
+         let vx, Bx = 1;
+ ... (87 more added lines; see GitHub link above)
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L2642` → after: `L838-L984`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R838) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L838-L984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L838-L984) · [Before (L2642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L2642)

```diff
-             mr.push(or = Vr)
+             let Bx = Kx.active.find((xx => xx.source == vx.active.source));
+             if (Bx && Bx.isPending)
+               if (null == vx.done) {
+                 let xx = new lx(vx.active.source, 0);
+                 for (let Ex of vx.updates) xx = xx.update(Ex, Hx);
+                 xx.isPending || Ex.push(xx)
+               } else this.startQuery(Bx)
+           }(Ex.length || Kx.open && Kx.open.disabled) && this.view.dispatch({
+             effects: Ux.of(Ex)
+           })
+         }
+       }, {
+         eventHandlers: {
+           blur(xx) {
+             let Ex = this.view.state.field(kx, !1);
+             if (Ex && Ex.tooltip && this.view.state.facet(ax).closeOnBlur) {
+ ... (131 more added lines; see GitHub link above)
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L2644-L2654` → after: `L986-L1077`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R986) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L986-L1077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L986-L1077) · [Before (L2644-L2654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L2644-L2654)

```diff
-           return mr
-         }(EW(rr, Wr), or ?? Wr ?? ho)
-       }
- 
-       function xW(rr, Wr) {
-         let or = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Lo;
-         if (void 0 === rr || void 0 === Wr) return rr === Wr;
-         if (rr.length !== Wr.length) return !1;
-         for (let mr = 0; mr < rr.length; mr++)
-           if (!or(rr[mr], Wr[mr], mr)) return !1;
-         return !0
+         },
+         ".cm-completionIcon-class": {
+           "&:after": {
+             content: "'\u25cb'"
+           }
+         },
+         ".cm-completionIcon-interface": {
+           "&:after": {
+             content: "'\u25cc'"
+           }
+         },
+         ".cm-completionIcon-variable": {
+           "&:after": {
+             content: "'\ud835\udc65'"
+           }
+         },
+ ... (76 more added lines; see GitHub link above)
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L2656-L2662` → after: `L1079-L1103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R1079) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L1079-L1103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L1079-L1103) · [Before (L2656-L2662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L2656-L2662)

```diff
- 
-       function VW(rr) {
-         let Wr;
-         if (void 0 !== rr)
-           for (let or = 0; or < rr.length; or++) {
-             const mr = rr[or];
-             (Wr ?? !mr) && (Wr ?? (Wr = rr.slice(0, or)), mr && Wr.push(mr))
+       static parse(xx) {
+         let Ex, Hx = [],
+           Kx = [],
+           rx = [];
+         for (let vx of xx.split(/\r\n?|\n/)) {
+           for (; Ex = /[#$]\{(?:(\d+)(?::([^{}]*))?|((?:\\[{}]|[^{}])*))\}/.exec(vx);) {
+             let xx = Ex[1] ? +Ex[1] : null,
+               Bx = Ex[2] || Ex[3] || "",
+               ox = -1,
+               fx = Bx.replace(/\\[{}]/g, (xx => xx[1]));
+             for (let Ex = 0; Ex < Hx.length; Ex++)(null != xx ? Hx[Ex].seq == xx : fx && Hx[Ex].name == fx) && (ox = Ex);
+             if (ox < 0) {
+               let Ex = 0;
+               for (; Ex < Hx.length && (null == xx || null != Hx[Ex].seq && Hx[Ex].seq < xx);) Ex++;
+               Hx.splice(Ex, 0, {
+                 seq: xx,
+ ... (9 more added lines; see GitHub link above)
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L2664` → after: `L1105-L1110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R1105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L1105-L1110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L1105-L1110) · [Before (L2664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L2664)

```diff
-         return Wr ?? rr
+           vx = vx.replace(/\\([{}])/g, ((xx, Ex, Hx) => {
+             for (let vx of rx) vx.line == Kx.length && vx.from > Hx && (vx.from--, vx.to--);
+             return Ex
+           })), Kx.push(vx)
+         }
+         return new sx(Kx, rx)
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L2666-L2679` → after: `L1112-L1120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R1112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L1112-L1120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L1112-L1120) · [Before (L2666-L2679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L2666-L2679)

```diff
- 
-       function ZW(rr, Wr, or) {
-         if (!Wr || !rr || 0 === Wr.length || 0 === rr.length) return Wr;
-         const mr = [];
-         rr: for (let xr = 0, Vr = 0; Vr < Wr.length; Vr++) {
-           Vr > 0 && pm.assertGreaterThanOrEqual(or(Wr[Vr], Wr[Vr - 1]), 0);
-           Wr: for (const Zr = xr; xr < rr.length; xr++) switch (xr > Zr && pm.assertGreaterThanOrEqual(or(rr[xr], rr[xr - 1]), 0), or(Wr[Vr], rr[xr])) {
-             case -1:
-               mr.push(Wr[Vr]);
-               continue rr;
-             case 0:
-               continue rr;
-             case 1:
-               continue Wr
+     }
+     let xE = rx.c.widget({
+         widget: new class extends rx.n {
+           toDOM() {
+             let xx = document.createElement("span");
+             return xx.className = "cm-snippetFieldPosition", xx
+           }
+           ignoreEvent() {
+             return !1
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L2682` → after: `L1123-L1129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R1123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L1123-L1129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L1123-L1129) · [Before (L2682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L2682)

```diff
-         return mr
+       }),
+       EE = rx.c.mark({
+         class: "cm-snippetField"
+       });
+     class HE {
+       constructor(xx, Ex) {
+         this.Ph = xx, this.active = Ex, this.deco = rx.c.set(xx.map((xx => (xx.from == xx.to ? xE : EE).range(xx.from, xx.to))), !0)
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L2684-L2686` → after: `L1131-L1138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R1131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L1131-L1138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L1131-L1138) · [Before (L2684-L2686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L2684-L2686)

```diff
- 
-       function dW(rr, Wr) {
-         return void 0 === Wr ? rr : void 0 === rr ? [Wr] : (rr.push(Wr), rr)
+       map(xx) {
+         let Ex = [];
+         for (let Hx of this.Ph) {
+           let Kx = Hx.map(xx);
+           if (!Kx) return null;
+           Ex.push(Kx)
+         }
+         return new HE(Ex, this.active)
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L2688-L2690` → after: `L1140-L1141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R1140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L1140-L1141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L1140-L1141) · [Before (L2688-L2690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L2688-L2690)

```diff
- 
-       function RW(rr, Wr) {
-         return void 0 === rr ? Wr : void 0 === Wr ? rr : oo(rr) ? oo(Wr) ? yr(rr, Wr) : dW(rr, Wr) : oo(Wr) ? dW(Wr, rr) : [rr, Wr]
+       selectionInsideField(xx) {
+         return xx.Ph.every((xx => this.Ph.some((Ex => Ex.field == this.active && Ex.from <= xx.from && Ex.to >= xx.to))))
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L2693-L2694` → after: `L1160-L1186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R1160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L1160-L1186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L1160-L1186) · [Before (L2693-L2694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L2693-L2694)

```diff
-       function gW(rr, Wr) {
-         return Wr < 0 ? rr.length + Wr : Wr
+     function BE(xx, Ex) {
+       return Kx.o.create(xx.filter((xx => xx.field == Ex)).map((xx => Kx.o.range(xx.from, xx.to))))
+     }
+ 
+     function oE(xx) {
+       let Ex = sx.parse(xx);
+       return (xx, Hx, rx, vx) => {
+         let {
+           text: Bx,
+           Ph: ox
+         } = Ex.instantiate(xx.state, rx), {
+           main: fx
+         } = xx.state.selection, cx = {
+           changes: {
+             from: rx,
+             to: vx == fx.from ? fx.to : vx,
+ ... (11 more added lines; see GitHub link above)
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L2697-L2701` → after: `L1190-L1272`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R1190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L1190-L1272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L1190-L1272) · [Before (L2697-L2701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L2697-L2701)

```diff
-       function XW(rr, Wr, or, mr) {
-         if (void 0 === Wr || 0 === Wr.length) return rr;
-         if (void 0 === rr) return Wr.slice(or, mr);
-         or = void 0 === or ? 0 : gW(Wr, or), mr = void 0 === mr ? Wr.length : gW(Wr, mr);
-         for (let xr = or; xr < mr && xr < Wr.length; xr++) void 0 !== Wr[xr] && rr.push(Wr[xr]);
+     function fE(xx) {
+       return Ex => {
+         let {
+           state: Hx,
+           dispatch: Kx
+         } = Ex, rx = Hx.field(vE, !1);
+         if (!rx || xx < 0 && 0 == rx.active) return !1;
+         let vx = rx.active + xx,
+           Bx = xx > 0 && !rx.Ph.some((Ex => Ex.field == vx + xx));
+         return Kx(Hx.update({
+           selection: BE(rx.Ph, vx),
+           effects: KE.of(Bx ? null : new HE(rx.Ph, vx)),
+           scrollIntoView: !0
+         })), !0
+       }
+     }
+ ... (67 more added lines; see GitHub link above)
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L2705-L2706` → after: `L1591-L1655`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R1591) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L1591-L1655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L1591-L1655) · [Before (L2705-L2706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L2705-L2706)

```diff
-       function nW(rr, Wr, or) {
-         return !Fr(rr, Wr, or) && (rr.push(Wr), !0)
+     function cx() {
+       let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
+       return [fx, Bx.of(Object.assign({
+         generatedID: Math.floor(1e9 * Math.random()).toString(36)
+       }, xx))]
+     }
+ 
+     function Tx(xx, Ex) {
+       let {
+         version: Hx,
+         unconfirmed: cx
+       } = xx.field(fx), {
+         clientID: Tx
+       } = xx.facet(Bx);
+       Hx += Ex.length;
+       let px = [],
+ ... (49 more added lines; see GitHub link above)
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L2708-L2710` → after: `L1657-L1658`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R1657) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L1657-L1658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L1657-L1658) · [Before (L2708-L2710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L2708-L2710)

```diff
- 
-       function SW(rr, Wr, or) {
-         return void 0 !== rr ? (nW(rr, Wr, or), rr) : [Wr]
+       get context() {
+         return this.curContext ? this.curContext.context : null
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L2712-L2714` → after: `L1660-L1661`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R1660) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L1660-L1661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L1660-L1661) · [Before (L2712-L2714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L2712-L2714)

```diff
- 
-       function EW(rr, Wr) {
-         return 0 === rr.length ? gr : rr.slice().sort(Wr)
+       pushState(xx, Ex) {
+         this.stack.push(this.state, Ex, this.bufferBase + this.buffer.length), this.state = xx
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L2716-L2718` → after: `L1663-L1714`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R1663) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L1663-L1714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L1663-L1714) · [Before (L2716-L2718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L2716-L2718)

```diff
- 
-       function* BW(rr) {
-         for (let Wr = rr.length - 1; Wr >= 0; Wr--) yield rr[Wr]
+       reduce(xx) {
+         var Ex;
+         let Hx = xx >> 19,
+           Kx = 65535 & xx,
+           {
+             parser: rx
+           } = this.p,
+           vx = this.reducePos < this.pos - 25 && this.setLookAhead(this.pos),
+           Bx = rx.dynamicPrecedence(Kx);
+         if (Bx && (this.score += Bx), 0 == Hx) return this.pushState(rx.getGoto(this.state, Kx, !0), this.reducePos), Kx < rx.minRepeatTerm && this.storeNode(Kx, this.reducePos, this.reducePos, vx ? 8 : 4, !0), void this.reduceContext(Kx, this.reducePos);
+         let ox = this.stack.length - 3 * (Hx - 1) - (262144 & xx ? 6 : 0),
+           fx = ox ? this.stack[ox - 2] : this.p.Ph[0].from,
+           cx = this.reducePos - fx;
+         cx >= 2e3 && !(null === (Ex = this.p.parser.nodeSet.types[Kx]) || void 0 === Ex ? void 0 : Ex.isAnonymous) && (fx == this.p.lastBigReductionStart ? (this.p.bigReductionCount++, this.p.lastBigReductionSize = cx) : this.p.lastBigReductionSize < cx && (this.p.bigReductionCou … [truncated]
+         let Tx = ox ? this.stack[ox - 1] : 0,
+           px = this.bufferBase + this.buffer.length - Tx;
+ ... (36 more added lines; see GitHub link above)
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L2720-L2724` → after: `L1716-L1769`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R1716) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L1716-L1769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L1716-L1769) · [Before (L2720-L2724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L2720-L2724)

```diff
- 
-       function NW(rr, Wr, or, mr) {
-         for (; or < mr;) {
-           if (rr[or] !== Wr[or]) return !1;
-           or++
+       shift(xx, Ex, Hx, Kx) {
+         if (131072 & xx) this.pushState(65535 & xx, this.pos);
+         else if (0 == (262144 & xx)) {
+           let rx = xx,
+             {
+               parser: vx
+             } = this.p;
+           this.pos = Kx;
+           let Bx = vx.stateFlag(rx, 1);
+           !Bx && (Kx > Hx || Ex <= vx.maxNode) && (this.reducePos = Kx), this.pushState(rx, Bx ? Hx : Math.min(Hx, this.reducePos)), this.shiftContext(Ex, Hx), Ex <= vx.maxNode && this.buffer.push(Ex, Hx, Kx, 4)
+         } else this.pos = Kx, this.shiftContext(Ex, Hx), Ex <= this.p.parser.maxNode && this.buffer.push(Ex, Hx, Kx, 4)
+       }
+       apply(xx, Ex, Hx, Kx) {
+         65536 & xx ? this.reduce(xx) : this.shift(xx, Ex, Hx, Kx)
+       }
+       useNode(xx, Ex) {
+ ... (38 more added lines; see GitHub link above)
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L2726` → after: `L1771-L1778`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R1771) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L1771-L1778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L1771-L1778) · [Before (L2726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L2726)

```diff
-         return !0
+         let Hx = [];
+         for (let Kx = 0; Kx < Ex.length && Hx.length < 4; Kx += 2) {
+           let xx = Ex[Kx + 1];
+           if (xx == this.state) continue;
+           let rx = this.split();
+           rx.pushState(xx, this.pos), rx.storeNode(0, rx.pos, rx.pos, 4, !0), rx.shiftContext(Ex[Kx], this.pos), rx.reducePos = this.pos, rx.score -= 200, Hx.push(rx)
+         }
+         return Hx
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L2728-L2733` → after: `L1780-L1796`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R1780) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L1780-L1796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L1780-L1796) · [Before (L2728-L2733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L2728-L2733)

```diff
-       var UW = Array.prototype.at ? (rr, Wr) => null == rr ? void 0 : rr.at(Wr) : (rr, Wr) => {
-         if (void 0 !== rr && (Wr = gW(rr, Wr)) < rr.length) return rr[Wr]
-       };
- 
-       function zW(rr) {
-         return void 0 === rr || 0 === rr.length ? void 0 : rr[0]
+       forceReduce() {
+         let {
+           parser: xx
+         } = this.p, Ex = xx.stateSlot(this.state, 5);
+         if (0 == (65536 & Ex)) return !1;
+         if (!xx.validAction(this.state, Ex)) {
+           let Hx = Ex >> 19,
+             Kx = 65535 & Ex,
+             rx = this.stack.length - 3 * Hx;
+           if (rx < 0 || xx.getGoto(this.stack[rx], Kx, !1) < 0) {
+             let xx = this.findForcedReduction();
+             if (null == xx) return !1;
+             Ex = xx
+           }
+           this.storeNode(0, this.pos, this.pos, 4, !0), this.score -= 100
+         }
+ ... (1 more added lines; see GitHub link above)
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L2735-L2738` → after: `L1798-L1817`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R1798) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L1798-L1817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L1798-L1817) · [Before (L2735-L2738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L2735-L2738)

```diff
- 
-       function DW(rr) {
-         if (void 0 !== rr)
-           for (const Wr of rr) return Wr
+       findForcedReduction() {
+         let {
+           parser: xx
+         } = this.p, Ex = [], Hx = (Kx, rx) => {
+           if (!Ex.includes(Kx)) return Ex.push(Kx), xx.allActions(Kx, (Ex => {
+             if (393216 & Ex);
+             else if (65536 & Ex) {
+               let Hx = (Ex >> 19) - rx;
+               if (Hx > 1) {
+                 let Kx = 65535 & Ex,
+                   rx = this.stack.length - 3 * Hx;
+                 if (rx >= 0 && xx.getGoto(this.stack[rx], Kx, !1) >= 0) return Hx << 19 | 65536 | Kx
+               }
+             } else {
+               let xx = Hx(Ex, rx + 1);
+               if (null != xx) return xx
+ ... (4 more added lines; see GitHub link above)
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L2740-L2742` → after: `L1819-L1824`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R1819) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L1819-L1824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L1819-L1824) · [Before (L2740-L2742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L2740-L2742)

```diff
- 
-       function pW(rr) {
-         return pm.assert(0 !== rr.length), rr[0]
+       forceAll() {
+         for (; !this.p.parser.stateFlag(this.state, 2);)
+           if (!this.forceReduce()) {
+             this.storeNode(0, this.pos, this.pos, 4, !0);
+             break
+           } return this
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L2744-L2747` → after: `L1826-L1831`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R1826) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L1826-L1831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L1826-L1831) · [Before (L2744-L2747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L2744-L2747)

```diff
- 
-       function KW(rr) {
-         for (const Wr of rr) return Wr;
-         pm.fail("iterator is empty")
+       get deadEnd() {
+         if (3 != this.stack.length) return !1;
+         let {
+           parser: xx
+         } = this.p;
+         return 65535 == xx.data[xx.stateSlot(this.state, 1)] && !xx.stateSlot(this.state, 4)
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L2749-L2751` → after: `L1833-L1834`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R1833) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L1833-L1834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L1833-L1834) · [Before (L2749-L2751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L2749-L2751)

```diff
- 
-       function LW(rr) {
-         return void 0 === rr || 0 === rr.length ? void 0 : rr[rr.length - 1]
+       restart() {
+         this.storeNode(0, this.pos, this.pos, 4, !0), this.state = this.stack[0], this.stack.length = 0
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L2753-L2755` → after: `L1836-L1840`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R1836) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L1836-L1840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L1836-L1840) · [Before (L2753-L2755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L2753-L2755)

```diff
- 
-       function lW(rr) {
-         return pm.assert(0 !== rr.length), rr[rr.length - 1]
+       sameState(xx) {
+         if (this.state != xx.state || this.stack.length != xx.stack.length) return !1;
+         for (let Ex = 0; Ex < this.stack.length; Ex += 3)
+           if (this.stack[Ex] != xx.stack[Ex]) return !1;
+         return !0
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L2757-L2759` → after: `L1842-L1843`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R1842) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L1842-L1843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L1842-L1843) · [Before (L2757-L2759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L2757-L2759)

```diff
- 
-       function QW(rr) {
-         return void 0 !== rr && 1 === rr.length ? rr[0] : void 0
+       get parser() {
+         return this.p.parser
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L2761-L2763` → after: `L1845-L1846`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R1845) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L1845-L1846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L1845-L1846) · [Before (L2761-L2763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L2761-L2763)

```diff
- 
-       function FW(rr) {
-         return pm.checkDefined(QW(rr))
+       dialectEnabled(xx) {
+         return this.p.parser.dialect.flags[xx]
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L2765-L2767` → after: `L1848-L1849`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R1848) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L1848-L1849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L1848-L1849) · [Before (L2765-L2767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L2765-L2767)

```diff
- 
-       function aW(rr) {
-         return void 0 !== rr && 1 === rr.length ? rr[0] : rr
+       shiftContext(xx, Ex) {
+         this.curContext && this.updateContext(this.curContext.tracker.shift(this.curContext.context, xx, this, this.p.stream.reset(Ex)))
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L2769-L2772` → after: `L1851-L1852`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R1851) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L1851-L1852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L1851-L1852) · [Before (L2769-L2772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L2769-L2772)

```diff
- 
-       function CW(rr, Wr, or) {
-         const mr = rr.slice(0);
-         return mr[Wr] = or, mr
+       reduceContext(xx, Ex) {
+         this.curContext && this.updateContext(this.curContext.tracker.reduce(this.curContext.context, xx, this, this.p.stream.reset(Ex)))
```

#### 65. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L2774-L2776` → after: `L1854-L1856`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R1854) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L1854-L1856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L1854-L1856) · [Before (L2774-L2776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L2774-L2776)

```diff
- 
-       function AW(rr, Wr, or, mr, xr) {
-         return fW(rr, or(Wr), or, mr, xr)
+       emitContext() {
+         let xx = this.buffer.length - 1;
+         (xx < 0 || -3 != this.buffer[xx]) && this.buffer.push(this.curContext.hash, this.pos, this.pos, -3)
```

#### 66. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L2778-L2795` → after: `L1858-L1860`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R1858) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L1858-L1860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L1858-L1860) · [Before (L2778-L2795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L2778-L2795)

```diff
- 
-       function fW(rr, Wr, or, mr, xr) {
-         if (!Yr(rr)) return -1;
-         let Vr = xr ?? 0,
-           Zr = rr.length - 1;
-         for (; Vr <= Zr;) {
-           const xr = Vr + (Zr - Vr >> 1);
-           switch (mr(or(rr[xr], xr), Wr)) {
-             case -1:
-               Vr = xr + 1;
-               break;
-             case 0:
-               return xr;
-             case 1:
-               Zr = xr - 1
-           }
- ... (2 more removed lines; see GitHub link above)
+       emitLookAhead() {
+         let xx = this.buffer.length - 1;
+         (xx < 0 || -4 != this.buffer[xx]) && this.buffer.push(this.lookAhead, this.pos, this.pos, -4)
```

#### 67. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L2797-L2807` → after: `L1862-L1865`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R1862) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L1862-L1865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L1862-L1865) · [Before (L2797-L2807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L2797-L2807)

```diff
- 
-       function wW(rr, Wr, or, mr, xr) {
-         if (rr && rr.length > 0) {
-           const Vr = rr.length;
-           if (Vr > 0) {
-             let Zr = void 0 === mr || mr < 0 ? 0 : mr;
-             const dr = void 0 === xr || Zr + xr > Vr - 1 ? Vr - 1 : Zr + xr;
-             let Rr;
-             for (arguments.length <= 2 ? (Rr = rr[Zr], Zr++) : Rr = or; Zr <= dr;) Rr = Wr(Rr, rr[Zr], Zr), Zr++;
-             return Rr
-           }
+       updateContext(xx) {
+         if (xx != this.curContext.context) {
+           let Ex = new vx(this.curContext.tracker, xx);
+           Ex.hash != this.curContext.hash && this.emitContext(), this.curContext = Ex
```

#### 68. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L2811-L2814` → after: `L1868-L1869`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R1868) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L1868-L1869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L1868-L1869) · [Before (L2811-L2814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L2811-L2814)

```diff
-       var OW = Object.prototype.hasOwnProperty;
- 
-       function kW(rr, Wr) {
-         return OW.call(rr, Wr)
+       setLookAhead(xx) {
+         return !(xx <= this.lookAhead) && (this.emitLookAhead(), this.lookAhead = xx, !0)
```

#### 69. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L2816-L2818` → after: `L1871-L1872`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R1871) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L1871-L1872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L1871-L1872) · [Before (L2816-L2818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L2816-L2818)

```diff
- 
-       function hW(rr, Wr) {
-         return OW.call(rr, Wr) ? rr[Wr] : void 0
+       close() {
+         this.curContext && this.curContext.tracker.strict && this.emitContext(), this.lookAhead > 0 && this.emitLookAhead()
```

#### 70. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L2820-L2824` → after: `L1874-L1877`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R1874) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L1874-L1877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L1874-L1877) · [Before (L2820-L2824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L2820-L2824)

```diff
- 
-       function cW(rr) {
-         const Wr = [];
-         for (const or in rr) OW.call(rr, or) && Wr.push(or);
-         return Wr
+     }
+     class vx {
+       constructor(xx, Ex) {
+         this.tracker = xx, this.context = Ex, this.hash = xx.strict ? xx.hash(Ex) : 0
```

#### 71. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L2826-L2833` → after: `L1879-L1882`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R1879) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L1879-L1882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L1879-L1882) · [Before (L2826-L2833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L2826-L2833)

```diff
- 
-       function bW(rr) {
-         const Wr = [];
-         do {
-           const or = Object.getOwnPropertyNames(rr);
-           for (const rr of or) nW(Wr, rr)
-         } while (rr = Object.getPrototypeOf(rr));
-         return Wr
+     }
+     class Bx {
+       constructor(xx) {
+         this.start = xx, this.state = xx.state, this.stack = xx.stack, this.base = this.stack.length
```

#### 72. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L2835-L2839` → after: `L1884-L1889`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R1884) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L1884-L1889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L1884-L1889) · [Before (L2835-L2839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L2835-L2839)

```diff
- 
-       function GW(rr) {
-         const Wr = [];
-         for (const or in rr) OW.call(rr, or) && Wr.push(rr[or]);
-         return Wr
+       reduce(xx) {
+         let Ex = 65535 & xx,
+           Hx = xx >> 19;
+         0 == Hx ? (this.stack == this.start.stack && (this.stack = this.stack.slice()), this.stack.push(this.state, 0, 0), this.base += 3) : this.base -= 3 * (Hx - 1);
+         let Kx = this.start.p.parser.getGoto(this.stack[this.base - 3], Ex, !0);
+         this.state = Kx
```

#### 73. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L2841-L2845` → after: `L1891-L1894`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R1891) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L1891-L1894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L1891-L1894) · [Before (L2841-L2845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L2841-L2845)

```diff
- 
-       function tW(rr, Wr) {
-         const or = new Array(rr);
-         for (let mr = 0; mr < rr; mr++) or[mr] = Wr(mr);
-         return or
+     }
+     class ox {
+       constructor(xx, Ex, Hx) {
+         this.stack = xx, this.pos = Ex, this.index = Hx, this.buffer = xx.buffer, 0 == this.index && this.maybeNext()
```

#### 74. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L2847-L2851` → after: `L1896-L1898`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R1896) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L1896-L1898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L1896-L1898) · [Before (L2847-L2851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L2847-L2851)

```diff
- 
-       function eW(rr, Wr) {
-         const or = [];
-         for (const mr of rr) or.push(Wr ? Wr(mr) : mr);
-         return or
+       static create(xx) {
+         let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : xx.bufferBase + xx.buffer.length;
+         return new ox(xx, Ex, Ex - xx.bufferBase)
```

#### 75. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L2853-L2859` → after: `L1900-L1902`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R1900) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L1900-L1902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L1900-L1902) · [Before (L2853-L2859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L2853-L2859)

```diff
- 
-       function IW(rr) {
-         for (var Wr = arguments.length, or = new Array(Wr > 1 ? Wr - 1 : 0), mr = 1; mr < Wr; mr++) or[mr - 1] = arguments[mr];
-         for (const xr of or)
-           if (void 0 !== xr)
-             for (const Wr in xr) kW(xr, Wr) && (rr[Wr] = xr[Wr]);
-         return rr
+       maybeNext() {
+         let xx = this.stack.parent;
+         null != xx && (this.index = this.stack.bufferBase - xx.bufferBase, this.stack = xx, this.buffer = xx.buffer)
```

#### 76. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L2861-L2872` → after: `L1904-L1911`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R1904) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L1904-L1911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L1904-L1911) · [Before (L2861-L2872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L2861-L2872)

```diff
- 
-       function vW(rr, Wr) {
-         let or = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Lo;
-         if (rr === Wr) return !0;
-         if (!rr || !Wr) return !1;
-         for (const mr in rr)
-           if (OW.call(rr, mr)) {
-             if (!OW.call(Wr, mr)) return !1;
-             if (!or(rr[mr], Wr[mr])) return !1
-           } for (const mr in Wr)
-           if (OW.call(Wr, mr) && !OW.call(rr, mr)) return !1;
-         return !0
+       get id() {
+         return this.buffer[this.index - 4]
+       }
+       get start() {
+         return this.buffer[this.index - 3]
+       }
+       get end() {
+         return this.buffer[this.index - 2]
```

#### 77. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L2875-L2881` → after: `L1924-L1968`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R1924) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L1924-L1968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L1924-L1968) · [Before (L2875-L2881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L2875-L2881)

```diff
-       function MW(rr, Wr) {
-         let or = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Eo;
-         const mr = new Map;
-         for (let xr = 0; xr < rr.length; xr++) {
-           const Vr = rr[xr],
-             Zr = Wr(Vr);
-           void 0 !== Zr && mr.set(Zr, or(Vr))
+     function fx(xx) {
+       let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Uint16Array;
+       if ("string" != typeof xx) return xx;
+       let Hx = null;
+       for (let Kx = 0, rx = 0; Kx < xx.length;) {
+         let vx = 0;
+         for (;;) {
+           let Ex = xx.charCodeAt(Kx++),
+             Hx = !1;
+           if (126 == Ex) {
+             vx = 65535;
+             break
+           }
+           Ex >= 92 && Ex--, Ex >= 34 && Ex--;
+           let rx = Ex - 32;
+           if (rx >= 46 && (rx -= 46, Hx = !0), vx += rx, Hx) break;
+ ... (29 more added lines; see GitHub link above)
```

#### 78. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L2885-L2891` → after: `L1972-L1990`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R1972) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L1972-L1990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L1972-L1990) · [Before (L2885-L2891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L2885-L2891)

```diff
- 
-       function JW(rr, Wr) {
-         let or = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Eo;
-         const mr = [];
-         for (let xr = 0; xr < rr.length; xr++) {
-           const Vr = rr[xr];
-           mr[Wr(Vr)] = or(Vr)
+       clipPos(xx) {
+         if (xx >= this.range.from && xx < this.range.to) return xx;
+         for (let Ex of this.Ph)
+           if (Ex.to > xx) return Math.max(xx, Ex.from);
+         return this.end
+       }
+       peek(xx) {
+         let Ex, Hx, Kx = this.chunkOff + xx;
+         if (Kx >= 0 && Kx < this.chunk.length) Ex = this.pos + xx, Hx = this.chunk.charCodeAt(Kx);
+         else {
+           let Kx = this.resolveOffset(xx, 1);
+           if (null == Kx) return -1;
+           if (Ex = Kx, Ex >= this.chunk2Pos && Ex < this.chunk2Pos + this.chunk2.length) Hx = this.chunk2.charCodeAt(Ex - this.chunk2Pos);
+           else {
+             let xx = this.rangeIndex,
+               Kx = this.range;
+ ... (3 more added lines; see GitHub link above)
```

#### 79. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L2893` → after: `L1992`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R1992) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L1992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L1992) · [Before (L2893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L2893)

```diff
-         return mr
+         return Ex >= this.token.lookAhead && (this.token.lookAhead = Ex + 1), Hx
```

#### 80. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L2895-L2901` → after: `L1994-L2014`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R1994) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L1994-L2014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L1994-L2014) · [Before (L2895-L2901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L2895-L2901)

```diff
- 
-       function qW(rr, Wr) {
-         let or = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Eo;
-         const mr = iW();
-         for (let xr = 0; xr < rr.length; xr++) {
-           const Vr = rr[xr];
-           mr.add(Wr(Vr), or(Vr))
+       acceptToken(xx) {
+         let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
+           Hx = Ex ? this.resolveOffset(Ex, -1) : this.pos;
+         if (null == Hx || Hx < this.token.start) throw new RangeError("Token end out of bounds");
+         this.token.value = xx, this.token.end = Hx
+       }
+       acceptTokenTo(xx, Ex) {
+         this.token.value = xx, this.token.end = Ex
+       }
+       getChunk() {
+         if (this.pos >= this.chunk2Pos && this.pos < this.chunk2Pos + this.chunk2.length) {
+           let {
+             chunk: xx,
+             chunkPos: Ex
+           } = this;
+           this.chunk = this.chunk2, this.chunkPos = this.chunk2Pos, this.chunk2 = xx, this.chunk2Pos = Ex, this.chunkOff = this.pos - this.chunkPos
+ ... (5 more added lines; see GitHub link above)
```

#### 81. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L2905-L2908` → after: `L2017-L2018`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R2017) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L2017-L2018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L2017-L2018) · [Before (L2905-L2908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L2905-L2908)

```diff
- 
-       function HW(rr, Wr) {
-         let or = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Eo;
-         return eW(qW(rr, Wr).values(), or)
+       readNext() {
+         return this.chunkOff >= this.chunk.length && (this.getChunk(), this.chunkOff == this.chunk.length) ? this.next = -1 : this.next = this.chunk.charCodeAt(this.chunkOff)
```

#### 82. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L2910-L2919` → after: `L2020-L2026`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R2020) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L2020-L2026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L2020-L2026) · [Before (L2910-L2919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L2910-L2919)

```diff
- 
-       function uW(rr, Wr) {
-         const or = {};
-         if (void 0 !== rr)
-           for (let mr = 0; mr < rr.length; mr++) {
-             const xr = rr[mr],
-               Vr = `${Wr(xr)}`;
-             (or[Vr] ?? (or[Vr] = [])).push(xr)
-           }
-         return or
+       advance() {
+         let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1;
+         for (this.chunkOff += xx; this.pos + xx >= this.range.to;) {
+           if (this.rangeIndex == this.Ph.length - 1) return this.setDone();
+           xx -= this.range.to - this.pos, this.range = this.Ph[++this.rangeIndex], this.pos = this.range.from
+         }
+         return this.pos += xx, this.pos >= this.token.lookAhead && (this.token.lookAhead = this.pos + 1), this.readNext()
```

#### 83. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L2921-L2925` → after: `L2028-L2029`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R2028) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L2028-L2029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L2028-L2029) · [Before (L2921-L2925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L2921-L2925)

```diff
- 
-       function TW(rr) {
-         const Wr = {};
-         for (const or in rr) OW.call(rr, or) && (Wr[or] = rr[or]);
-         return Wr
+       setDone() {
+         return this.pos = this.chunkPos = this.end, this.range = this.Ph[this.rangeIndex = this.Ph.length - 1], this.chunk = "", this.next = -1
```

#### 84. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L2927-L2931` → after: `L2031-L2048`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R2031) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L2031-L2048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L2031-L2048) · [Before (L2927-L2931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L2927-L2931)

```diff
- 
-       function YW(rr, Wr) {
-         const or = {};
-         for (const mr in Wr) OW.call(Wr, mr) && (or[mr] = Wr[mr]);
-         for (const mr in rr) OW.call(rr, mr) && (or[mr] = rr[mr]);
+       reset(xx, Ex) {
+         if (Ex ? (this.token = Ex, Ex.start = xx, Ex.lookAhead = xx + 1, Ex.value = Ex.extended = -1) : this.token = Tx, this.pos != xx) {
+           if (this.pos = xx, xx == this.end) return this.setDone(), this;
+           for (; xx < this.range.from;) this.range = this.Ph[--this.rangeIndex];
+           for (; xx >= this.range.to;) this.range = this.Ph[++this.rangeIndex];
+           xx >= this.chunkPos && xx < this.chunkPos + this.chunk.length ? this.chunkOff = xx - this.chunkPos : (this.chunk = "", this.chunkOff = 0), this.readNext()
+         }
+         return this
+       }
+       read(xx, Ex) {
+         if (xx >= this.chunkPos && Ex <= this.chunkPos + this.chunk.length) return this.chunk.slice(xx - this.chunkPos, Ex - this.chunkPos);
+         if (xx >= this.chunk2Pos && Ex <= this.chunk2Pos + this.chunk2.length) return this.chunk2.slice(xx - this.chunk2Pos, Ex - this.chunk2Pos);
+         if (xx >= this.range.from && Ex <= this.range.to) return this.input.read(xx, Ex);
+         let Hx = "";
+         for (let Kx of this.Ph) {
+           if (Kx.from >= Ex) break;
+ ... (2 more added lines; see GitHub link above)
```

#### 85. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L2934-L2936` → after: `L2051-L2054`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R2051) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L2051-L2054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L2051-L2054) · [Before (L2934-L2936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L2934-L2936)

```diff
- 
-       function sW(rr, Wr) {
-         for (const or in Wr) OW.call(Wr, or) && (rr[or] = Wr[or])
+     }
+     class hx {
+       constructor(xx, Ex) {
+         this.data = xx, this.id = Ex
```

#### 86. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L2938-L2940` → after: `L2056-L2086`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R2056) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L2056-L2086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L2056-L2086) · [Before (L2938-L2940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L2938-L2940)

```diff
- 
-       function yW(rr, Wr) {
-         return null == Wr ? void 0 : Wr.bind(rr)
+       token(xx, Ex) {
+         let {
+           parser: Hx
+         } = Ex.p;
+         jx(this.data, xx, Ex, this.id, Hx.data, Hx.tokenPrecTable)
+       }
+     }
+     hx.prototype.contextual = hx.prototype.fallback = hx.prototype.extend = !1;
+     class Px {
+       constructor(xx, Ex, Hx) {
+         this.precTable = Ex, this.elseToken = Hx, this.data = "string" == typeof xx ? fx(xx) : xx
+       }
+       token(xx, Ex) {
+         let Hx = xx.pos,
+           Kx = 0;
+         for (;;) {
+ ... (15 more added lines; see GitHub link above)
```

#### 87. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L2943-L2945` → after: `L2090-L2170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R2090) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L2090-L2170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L2090-L2170) · [Before (L2943-L2945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L2943-L2945)

```diff
-       function iW() {
-         const rr = new Map;
-         return rr.add = PW, rr.remove = jW, rr
+     function jx(xx, Ex, Hx, Kx, rx, vx) {
+       let Bx = 0,
+         ox = 1 << Kx,
+         {
+           dialect: fx
+         } = Hx.p.parser;
+       xx: for (; 0 != (ox & xx[Bx]);) {
+         let Hx = xx[Bx + 1];
+         for (let px = Bx + 3; px < Hx; px += 2)
+           if ((xx[px + 1] & ox) > 0) {
+             let Hx = xx[px];
+             if (fx.allows(Hx) && (-1 == Ex.token.value || Ex.token.value == Hx || Sx(Hx, Ex.token.value, rx, vx))) {
+               Ex.acceptToken(Hx);
+               break
+             }
+           } let Kx = Ex.next,
+ ... (65 more added lines; see GitHub link above)
```

#### 88. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L2947-L2950` → after: `L2172-L2206`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R2172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L2172-L2206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L2172-L2206) · [Before (L2947-L2950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L2947-L2950)

```diff
- 
-       function PW(rr, Wr) {
-         let or = this.get(rr);
-         return void 0 !== or ? or.push(Wr) : this.set(rr, or = [Wr]), or
+       nextFragment() {
+         let xx = this.fragment = this.i == this.fragments.length ? null : this.fragments[this.i++];
+         if (xx) {
+           for (this.safeFrom = xx.openStart ? ux(xx.tree, xx.from + xx.offset, 1) - xx.offset : xx.from, this.safeTo = xx.openEnd ? ux(xx.tree, xx.to + xx.offset, -1) - xx.offset : xx.to; this.trees.length;) this.trees.pop(), this.start.pop(), this.index.pop();
+           this.trees.push(xx.tree), this.start.push(-xx.offset), this.index.push(0), this.nextStart = this.safeFrom
+         } else this.nextStart = 1e9
+       }
+       nodeAt(xx) {
+         if (xx < this.nextStart) return null;
+         for (; this.fragment && this.safeTo <= xx;) this.nextFragment();
+         if (!this.fragment) return null;
+         for (;;) {
+           let Ex = this.trees.length - 1;
+           if (Ex < 0) return this.nextFragment(), null;
+           let Hx = this.trees[Ex],
+             rx = this.index[Ex];
+ ... (19 more added lines; see GitHub link above)
```

#### 89. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L2952-L2955` → after: `L2208-L2211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R2208) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L2208-L2211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L2208-L2211) · [Before (L2952-L2955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L2952-L2955)

```diff
- 
-       function jW(rr, Wr) {
-         const or = this.get(rr);
-         void 0 !== or && (jo(or, Wr), or.length || this.delete(rr))
+     }
+     class Rx {
+       constructor(xx, Ex) {
+         this.stream = Ex, this.tokens = [], this.mainToken = null, this.actions = [], this.tokens = xx.tokenizers.map((xx => new cx))
```

#### 90. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L2957-L2963` → after: `L2213-L2232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R2213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L2213-L2232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L2213-L2232) · [Before (L2957-L2963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L2957-L2963)

```diff
- 
-       function ro(rr) {
-         const Wr = (null == rr ? void 0 : rr.slice()) ?? [];
-         let or = 0;
- 
-         function mr() {
-           return or === Wr.length
+       getActions(xx) {
+         let Ex = 0,
+           Hx = null,
+           {
+             parser: Kx
+           } = xx.p,
+           {
+             tokenizers: rx
+           } = Kx,
+           vx = Kx.stateSlot(xx.state, 3),
+           Bx = xx.curContext ? xx.curContext.hash : 0,
+           ox = 0;
+         for (let fx = 0; fx < rx.length; fx++) {
+           if (0 == (1 << fx & vx)) continue;
+           let Kx = rx[fx],
+             cx = this.tokens[fx];
+ ... (4 more added lines; see GitHub link above)
```

#### 91. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L2965-L2974` → after: `L2234-L2258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R2234) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L2234-L2258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L2234-L2258) · [Before (L2965-L2974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L2965-L2974)

```diff
-         return {
-           enqueue: function() {
-             Wr.push(...arguments)
-           },
-           dequeue: function() {
-             if (mr()) throw new Error("Queue is empty");
-             const rr = Wr[or];
-             if (Wr[or] = void 0, or++, or > 100 && or > Wr.length >> 1) {
-               const rr = Wr.length - or;
-               Wr.copyWithin(0, or), Wr.length = rr, or = 0
+         for (; this.actions.length > Ex;) this.actions.pop();
+         return ox && xx.setLookAhead(ox), Hx || xx.pos != this.stream.end || (Hx = new cx, Hx.value = xx.p.parser.eofTerm, Hx.start = Hx.end = xx.pos, Ex = this.addActions(xx, Hx.value, Hx.end, Ex)), this.mainToken = Hx, this.actions
+       }
+       getMainToken(xx) {
+         if (this.mainToken) return this.mainToken;
+         let Ex = new cx,
+           {
+             pos: Hx,
+             p: Kx
+           } = xx;
+         return Ex.start = Hx, Ex.end = Math.min(Hx + 1, Kx.stream.end), Ex.value = Hx == Kx.stream.end ? Kx.parser.eofTerm : 0, Ex
+       }
+       updateCachedToken(xx, Ex, Hx) {
+         let Kx = this.stream.clipPos(Hx.pos);
+         if (Ex.token(this.stream.reset(Kx, xx), Hx), xx.value > -1) {
+           let {
+ ... (9 more added lines; see GitHub link above)
```

#### 92. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L2976-L2979` → after: `L2260`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R2260) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L2260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L2260) · [Before (L2976-L2979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L2976-L2979)

```diff
-             return rr
-           },
-           Mn: mr
-         }
+         } else xx.value = 0, xx.end = this.stream.clipPos(Kx + 1)
```

#### 93. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L2981-L2987` → after: `L2262-L2307`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R2262) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L2262-L2307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L2262-L2307) · [Before (L2981-L2987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L2981-L2987)

```diff
- 
-       function Wo(rr, Wr) {
-         const or = new Map;
-         let mr = 0;
- 
-         function* xr() {
-           for (const rr of or.values()) oo(rr) ? yield* rr: yield rr
+       putAction(xx, Ex, Hx, Kx) {
+         for (let rx = 0; rx < Kx; rx += 3)
+           if (this.actions[rx] == xx) return Kx;
+         return this.actions[Kx++] = xx, this.actions[Kx++] = Ex, this.actions[Kx++] = Hx, Kx
+       }
+       addActions(xx, Ex, Hx, Kx) {
+         let {
+           state: rx
+         } = xx, {
+           parser: vx
+         } = xx.p, {
+           data: Bx
+         } = vx;
+         for (let ox = 0; ox < 2; ox++)
+           for (let xx = vx.stateSlot(rx, ox ? 2 : 1);; xx += 3) {
+             if (65535 == Bx[xx]) {
+ ... (30 more added lines; see GitHub link above)
```

#### 94. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L2989-L3003` → after: `L2309-L2318`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R2309) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L2309-L2318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L2309-L2318) · [Before (L2989-L3003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L2989-L3003)

```diff
-         const Vr = {
-           has(mr) {
-             const xr = rr(mr);
-             if (!or.has(xr)) return !1;
-             const Vr = or.get(xr);
-             return oo(Vr) ? Fr(Vr, mr, Wr) : Wr(Vr, mr)
-           },
-           add(xr) {
-             const Vr = rr(xr);
-             if (or.has(Vr)) {
-               const rr = or.get(Vr);
-               if (oo(rr)) Fr(rr, xr, Wr) || (rr.push(xr), mr++);
-               else {
-                 const Zr = rr;
-                 Wr(Zr, xr) || (or.set(Vr, [Zr, xr]), mr++)
+         for (let vx = 0; vx < Hx.length; vx++) {
+           let Bx = Hx[vx];
+           for (;;) {
+             if (this.tokens.mainToken = null, Bx.pos > Kx) rx.push(Bx);
+             else {
+               if (this.advanceStack(Bx, rx, Hx)) continue;
+               {
+                 xx || (xx = [], Ex = []), xx.push(Bx);
+                 let Hx = this.tokens.getMainToken(Bx);
+                 Ex.push(Hx.value, Hx.end)
```

#### 95. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L3018-L3023` → after: `L2321-L2330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R2321) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L2321-L2330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L2321-L2330) · [Before (L3018-L3023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L3018-L3023)

```diff
-             return !1
-           },
-           clear() {
-             or.clear(), mr = 0
-           },
-           get size() {
+             break
+           }
+         }
+         if (!rx.length) {
+           let Ex = xx && function(xx) {
+             let Ex = null;
+             for (let Hx of xx) {
+               let xx = Hx.p.stoppedAt;
+               (Hx.pos == Hx.p.stream.end || null != xx && Hx.pos > xx) && Hx.p.parser.stateFlag(Hx.state, 2) && (!Ex || Ex.score < Hx.score) && (Ex = Hx)
+             }
```

#### 96. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L3025-L3031` → after: `L2332-L2356`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R2332) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L2332-L2356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L2332-L2356) · [Before (L3025-L3031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L3025-L3031)

```diff
-           },
-           forEach(rr) {
-             for (const Wr of eW(or.values()))
-               if (oo(Wr))
-                 for (const or of Wr) rr(or, or, Vr);
-               else {
-                 rr(Wr, Wr, Vr)
+           }(xx);
+           if (Ex) return dx && console.log("Finish with " + this.stackID(Ex)), this.stackToTree(Ex);
+           if (this.parser.strict) throw dx && xx && console.log("Stuck with token " + (this.tokens.mainToken ? this.parser.getName(this.tokens.mainToken.value) : "none")), new SyntaxError("No parse at " + Kx);
+           this.recovering || (this.recovering = 5)
+         }
+         if (this.recovering && xx) {
+           let Hx = null != this.stoppedAt && xx[0].pos > this.stoppedAt ? xx[0] : this.runRecovery(xx, Ex, rx);
+           if (Hx) return dx && console.log("Force-finish " + this.stackID(Hx)), this.stackToTree(Hx.forceAll())
+         }
+         if (this.recovering) {
+           let xx = 1 == this.recovering ? 1 : 3 * this.recovering;
+           if (rx.length > xx)
+             for (rx.sort(((xx, Ex) => Ex.score - xx.score)); rx.length > xx;) rx.pop();
+           rx.some((xx => xx.reducePos > Kx)) && this.recovering--
+         } else if (rx.length > 1) {
+           xx: for (let xx = 0; xx < rx.length - 1; xx++) {
+ ... (9 more added lines; see GitHub link above)
```

#### 97. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L3033-L3042` → after: `L2358-L2364`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R2358) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L2358-L2364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L2358-L2364) · [Before (L3033-L3042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L3033-L3042)

```diff
-           },
-           keys: () => xr(),
-           values: () => xr(),
-           * entries() {
-             for (const rr of xr()) yield [rr, rr]
-           },
-           [Symbol.iterator]: () => xr(),
-           [Symbol.toStringTag]: or[Symbol.toStringTag]
-         };
-         return Vr
+             }
+           }
+           rx.length > 12 && (rx.sort(((xx, Ex) => Ex.score - xx.score)), rx.splice(12, rx.length - 12))
+         }
+         this.minStackPos = rx[0].pos;
+         for (let vx = 1; vx < rx.length; vx++) rx[vx].pos < this.minStackPos && (this.minStackPos = rx[vx].pos);
+         return null
```

#### 98. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L3044-L3046` → after: `L2366-L2368`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R2366) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L2366-L2368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L2366-L2368) · [Before (L3044-L3046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L3044-L3046)

```diff
- 
-       function oo(rr) {
-         return Array.isArray(rr)
+       stopAt(xx) {
+         if (null != this.stoppedAt && this.stoppedAt < xx) throw new RangeError("Can't move stoppedAt forward");
+         this.stoppedAt = xx
```

#### 99. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L3048-L3050` → after: `L2370-L2404`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R2370) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L2370-L2404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L2370-L2404) · [Before (L3048-L3050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L3048-L3050)

```diff
- 
-       function mo(rr) {
-         return oo(rr) ? rr : [rr]
+       advanceStack(xx, Ex, Hx) {
+         let rx = xx.pos,
+           {
+             parser: vx
+           } = this,
+           Bx = dx ? this.stackID(xx) + " -> " : "";
+         if (null != this.stoppedAt && rx > this.stoppedAt) return xx.forceReduce() ? xx : null;
+         if (this.fragments) {
+           let Ex = xx.curContext && xx.curContext.tracker.strict,
+             Hx = Ex ? xx.curContext.hash : 0;
+           for (let ox = this.fragments.nodeAt(rx); ox;) {
+             let rx = this.parser.nodeSet.types[ox.type.id] == ox.type ? vx.getGoto(xx.state, ox.type.id) : -1;
+             if (rx > -1 && ox.length && (!Ex || (ox.prop(Kx.i.contextHash) || 0) == Hx)) return xx.useNode(ox, rx), dx && console.log(Bx + this.stackID(xx) + ` (via reuse of ${vx.getName(ox.type.id)})`), !0;
+             if (!(ox instanceof Kx.y) || 0 == ox.children.length || ox.positions[0] > 0) break;
+             let fx = ox.children[0];
+             if (!(fx instanceof Kx.y && 0 == ox.positions[0])) break;
+ ... (19 more added lines; see GitHub link above)
```

#### 100. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L3052-L3054` → after: `L2406-L2411`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R2406) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L2406-L2411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L2406-L2411) · [Before (L3052-L3054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L3052-L3054)

```diff
- 
-       function xo(rr) {
-         return "string" === typeof rr
+       advanceFully(xx, Ex) {
+         let Hx = xx.pos;
+         for (;;) {
+           if (!this.advanceStack(xx, null, null)) return !1;
+           if (xx.pos > Hx) return Ax(xx, Ex), !0
+         }
```

#### 101. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L3056-L3058` → after: `L2413-L2434`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R2413) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L2413-L2434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L2413-L2434) · [Before (L3056-L3058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L3056-L3058)

```diff
- 
-       function Vo(rr) {
-         return "number" === typeof rr
+       runRecovery(xx, Ex, Hx) {
+         let Kx = null,
+           rx = !1;
+         for (let vx = 0; vx < xx.length; vx++) {
+           let Bx = xx[vx],
+             ox = Ex[vx << 1],
+             fx = Ex[1 + (vx << 1)],
+             cx = dx ? this.stackID(Bx) + " -> " : "";
+           if (Bx.deadEnd) {
+             if (rx) continue;
+             if (rx = !0, Bx.restart(), dx && console.log(cx + this.stackID(Bx) + " (restarted)"), this.advanceFully(Bx, Hx)) continue
+           }
+           let Tx = Bx.split(),
+             px = cx;
+           for (let xx = 0; xx < 10 && Tx.forceReduce(); xx++) {
+             if (dx && console.log(px + this.stackID(Tx) + " (via force-reduce)"), this.advanceFully(Tx, Hx)) break;
+ ... (6 more added lines; see GitHub link above)
```

#### 102. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L3060-L3062` → after: `L2436-L2446`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R2436) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L2436-L2446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L2436-L2446) · [Before (L3060-L3062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L3060-L3062)

```diff
- 
-       function Zo(rr, Wr) {
-         return void 0 !== rr && Wr(rr) ? rr : void 0
+       stackToTree(xx) {
+         return xx.close(), Kx.y.build({
+           buffer: ox.create(xx),
+           nodeSet: this.parser.nodeSet,
+           topID: this.topTerm,
+           maxBufferLength: this.parser.bufferLength,
+           reused: this.reused,
+           start: this.Ph[0].from,
+           length: xx.pos - this.Ph[0].from,
+           minRepeatType: this.parser.minRepeatTerm
+         })
```

#### 103. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L3064-L3066` → after: `L2448-L2450`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R2448) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L2448-L2450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L2448-L2450) · [Before (L3064-L3066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L3064-L3066)

```diff
- 
-       function Ro(rr, Wr) {
-         return void 0 !== rr && Wr(rr) ? rr : pm.fail(`Invalid cast. The supplied value ${rr} did not pass the test '${pm.getFunctionName(Wr)}'.`)
+       stackID(xx) {
+         let Ex = (Gx || (Gx = new WeakMap)).get(xx);
+         return Ex || Gx.set(xx, Ex = String.fromCodePoint(this.nextStackID++)), Ex + xx
```

#### 104. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L3069-L3073` → after: `L2454-L2478`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R2454) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L2454-L2478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L2454-L2478) · [Before (L3069-L3073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L3069-L3073)

```diff
-       function go(rr) {}
- 
-       function Xo() {
-         return !1
-       }
+     function Ax(xx, Ex) {
+       for (let Hx = 0; Hx < Ex.length; Hx++) {
+         let Kx = Ex[Hx];
+         if (Kx.pos == xx.pos && Kx.sameState(xx)) return void(Ex[Hx].score < xx.score && (Ex[Hx] = xx))
+       }
+       Ex.push(xx)
+     }
+     class bx {
+       constructor(xx, Ex, Hx) {
+         this.source = xx, this.flags = Ex, this.disabled = Hx
+       }
+       allows(xx) {
+         return !this.disabled || 0 == this.disabled[xx]
+       }
+     }
+     const Qx = xx => xx;
+ ... (9 more added lines; see GitHub link above)
```

#### 105. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L3075-L3076` → after: `L2480-L2508`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R2480) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L2480-L2508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L2480-L2508) · [Before (L3075-L3076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L3075-L3076)

```diff
-       function no() {
-         return !0
+         function vx(xx, Ex, Hx) {
+           rx[xx].push([Ex, Ex.deserialize(String(Hx))])
+         }
+         if (xx.nodeProps)
+           for (let ox of xx.nodeProps) {
+             let xx = ox[0];
+             "string" == typeof xx && (xx = Kx.i[xx]);
+             for (let Ex = 1; Ex < ox.length;) {
+               let Hx = ox[Ex++];
+               if (Hx >= 0) vx(Hx, xx, ox[Ex++]);
+               else {
+                 let Kx = ox[Ex + -Hx];
+                 for (let rx = -Hx; rx > 0; rx--) vx(ox[Ex++], xx, Kx);
+                 Ex++
+               }
+             }
+ ... (13 more added lines; see GitHub link above)
```

#### 106. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L3078-L3081` → after: `L2510-L2512`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R2510) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L2510-L2512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L2510-L2512) · [Before (L3078-L3081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L3078-L3081)

```diff
- 
-       function So() {}
- 
-       function Eo(rr) {
+       createParse(xx, Ex, Hx) {
+         let Kx = new tx(this, xx, Ex, Hx);
+         for (let rx of this.wrappers) Kx = rx(Kx, xx, Ex, Hx);
```

#### 107. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L3084-L3086` → after: `L2515-L2542`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R2515) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L2515-L2542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L2515-L2542) · [Before (L3084-L3086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L3084-L3086)

```diff
- 
-       function Bo(rr) {
-         return rr.toLowerCase()
+       getGoto(xx, Ex) {
+         let Hx = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
+           Kx = this.goto;
+         if (Ex >= Kx[0]) return -1;
+         for (let rx = Kx[Ex + 1];;) {
+           let Ex = Kx[rx++],
+             vx = 1 & Ex,
+             Bx = Kx[rx++];
+           if (vx && Hx) return Bx;
+           for (let Hx = rx + (Ex >> 1); rx < Hx; rx++)
+             if (Kx[rx] == xx) return Bx;
+           if (vx) return -1
+         }
+       }
+       hasAction(xx, Ex) {
+         let Hx = this.data;
+ ... (12 more added lines; see GitHub link above)
```

#### 108. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L3088-L3091` → after: `L2544-L2545`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R2544) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L2544-L2545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L2544-L2545) · [Before (L3088-L3091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L3088-L3091)

```diff
-       var No = /[^\u0130\u0131\u00DFa-z0-9\\/:\-_. ]+/g;
- 
-       function Uo(rr) {
-         return No.test(rr) ? rr.replace(No, Bo) : rr
+       stateSlot(xx, Ex) {
+         return this.states[6 * xx + Ex]
```

#### 109. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L3093-L3095` → after: `L2547-L2548`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R2547) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L2547-L2548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L2547-L2548) · [Before (L3093-L3095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L3093-L3095)

```diff
- 
-       function zo() {
-         throw new Error("Not implemented")
+       stateFlag(xx, Ex) {
+         return (this.stateSlot(xx, 0) & Ex) > 0
```

#### 110. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L3097-L3100` → after: `L2550-L2551`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R2550) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L2550-L2551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L2550-L2551) · [Before (L3097-L3100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L3097-L3100)

```diff
- 
-       function Do(rr) {
-         let Wr;
-         return () => (rr && (Wr = rr(), rr = void 0), Wr)
+       validAction(xx, Ex) {
+         return !!this.allActions(xx, (xx => xx == Ex || null))
```

#### 111. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L3102-L3108` → after: `L2553-L2561`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R2553) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L2553-L2561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L2553-L2561) · [Before (L3102-L3108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L3102-L3108)

```diff
- 
-       function po(rr) {
-         const Wr = new Map;
-         return or => {
-           const mr = `${typeof or}:${or}`;
-           let xr = Wr.get(mr);
-           return void 0 !== xr || Wr.has(mr) || (xr = rr(or), Wr.set(mr, xr)), xr
+       allActions(xx, Ex) {
+         let Hx = this.stateSlot(xx, 4),
+           Kx = Hx ? Ex(Hx) : void 0;
+         for (let rx = this.stateSlot(xx, 1); null == Kx; rx += 3) {
+           if (65535 == this.data[rx]) {
+             if (1 != this.data[rx + 1]) break;
+             rx = wx(this.data, rx + 2)
+           }
+           Kx = Ex(wx(this.data, rx + 1))
```

#### 112. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L3111-L3114` → after: `L2565-L2577`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R2565) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L2565-L2577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L2565-L2577) · [Before (L3111-L3114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L3111-L3114)

```diff
-       var Ko = (rr => (rr[rr.None = 0] = "None", rr[rr.Normal = 1] = "Normal", rr[rr.Aggressive = 2] = "Aggressive", rr[rr.VeryAggressive = 3] = "VeryAggressive", rr))(Ko || {});
- 
-       function Lo(rr, Wr) {
-         return rr === Wr
+       nextStates(xx) {
+         let Ex = [];
+         for (let Hx = this.stateSlot(xx, 1);; Hx += 3) {
+           if (65535 == this.data[Hx]) {
+             if (1 != this.data[Hx + 1]) break;
+             Hx = wx(this.data, Hx + 2)
+           }
+           if (0 == (1 & this.data[Hx + 2])) {
+             let xx = this.data[Hx + 1];
+             Ex.some(((Ex, Hx) => 1 & Hx && Ex == xx)) || Ex.push(this.data[Hx], xx)
+           }
+         }
+         return Ex
```

#### 113. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L3116-L3118` → after: `L2579-L2596`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R2579) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L2579-L2596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L2579-L2596) · [Before (L3116-L3118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L3116-L3118)

```diff
- 
-       function Qo(rr, Wr) {
-         return rr === Wr || void 0 !== rr && void 0 !== Wr && rr.toUpperCase() === Wr.toUpperCase()
+       configure(xx) {
+         let Ex = Object.assign(Object.create(nx.prototype), this);
+         if (xx.props && (Ex.nodeSet = this.nodeSet.extend(...xx.props)), xx.top) {
+           let Hx = this.topRules[xx.top];
+           if (!Hx) throw new RangeError(`Invalid top rule name ${xx.top}`);
+           Ex.top = Hx
+         }
+         return xx.tokenizers && (Ex.tokenizers = this.tokenizers.map((Ex => {
+           let Hx = xx.tokenizers.find((xx => xx.from == Ex));
+           return Hx ? Hx.to : Ex
+         }))), xx.specializers && (Ex.specializers = this.specializers.slice(), Ex.specializerSpecs = this.specializerSpecs.map(((Hx, Kx) => {
+           let rx = xx.specializers.find((xx => xx.from == Hx.external));
+           if (!rx) return Hx;
+           let vx = Object.assign(Object.assign({}, Hx), {
+             external: rx.to
+           });
+ ... (2 more added lines; see GitHub link above)
```

#### 114. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L3120-L3122` → after: `L2598-L2599`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R2598) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L2598-L2599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L2598-L2599) · [Before (L3120-L3122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L3120-L3122)

```diff
- 
-       function Fo(rr, Wr) {
-         return Lo(rr, Wr)
+       hasWrappers() {
+         return this.wrappers.length > 0
```

#### 115. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L3124-L3126` → after: `L2601-L2602`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R2601) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L2601-L2602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L2601-L2602) · [Before (L3124-L3126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L3124-L3126)

```diff
- 
-       function ao(rr, Wr) {
-         return rr === Wr ? 0 : void 0 === rr ? -1 : void 0 === Wr ? 1 : rr < Wr ? -1 : 1
+       getName(xx) {
+         return this.termNames ? this.termNames[xx] : String(xx <= this.maxNode && this.nodeSet.types[xx].name || xx)
```

#### 116. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L3128-L3130` → after: `L2604-L2605`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R2604) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L2604-L2605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L2604-L2605) · [Before (L3128-L3130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L3128-L3130)

```diff
- 
-       function Co(rr, Wr) {
-         return ao(rr, Wr)
+       get eofTerm() {
+         return this.maxNode + 1
```

#### 117. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L3132-L3134` → after: `L2607-L2608`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R2607) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L2607-L2608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L2607-L2608) · [Before (L3132-L3134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L3132-L3134)

```diff
- 
-       function Ao(rr, Wr) {
-         return Co(null == rr ? void 0 : rr.start, null == Wr ? void 0 : Wr.start) || Co(null == rr ? void 0 : rr.length, null == Wr ? void 0 : Wr.length)
+       get topNode() {
+         return this.nodeSet.types[this.top[1]]
```

#### 118. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L3136-L3139` → after: `L2610-L2612`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R2610) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L2610-L2612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L2610-L2612) · [Before (L3136-L3139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L3136-L3139)

```diff
- 
-       function fo(rr, Wr, or) {
-         for (let mr = 0; mr < rr.length; mr++) Wr = Math.max(Wr, or(rr[mr]));
-         return Wr
+       dynamicPrecedence(xx) {
+         let Ex = this.dynamicPrecedences;
+         return null == Ex ? 0 : Ex[xx] || 0
```

#### 119. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L3141-L3143` → after: `L2614-L2626`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R2614) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L2614-L2626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L2614-L2626) · [Before (L3141-L3143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L3141-L3143)

```diff
- 
-       function wo(rr, Wr) {
-         return wW(rr, ((rr, or) => -1 === Wr(rr, or) ? rr : or))
+       parseDialect(xx) {
+         let Ex = Object.keys(this.dialects),
+           Hx = Ex.map((() => !1));
+         if (xx)
+           for (let rx of xx.split(" ")) {
+             let xx = Ex.indexOf(rx);
+             xx >= 0 && (Hx[xx] = !0)
+           }
+         let Kx = null;
+         for (let rx = 0; rx < Ex.length; rx++)
+           if (!Hx[rx])
+             for (let xx, Hx = this.dialects[Ex[rx]]; 65535 != (xx = this.data[Hx++]);)(Kx || (Kx = new Uint8Array(this.maxTerm + 1)))[xx] = 1;
+         return new bx(xx, Hx, Kx)
```

#### 120. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L3145-L3147` → after: `L2628-L2629`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R2628) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L2628-L2629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L2628-L2629) · [Before (L3145-L3147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L3145-L3147)

```diff
- 
-       function Oo(rr, Wr) {
-         return rr === Wr ? 0 : void 0 === rr ? -1 : void 0 === Wr ? 1 : (rr = rr.toUpperCase()) < (Wr = Wr.toUpperCase()) ? -1 : rr > Wr ? 1 : 0
+       static deserialize(xx) {
+         return new nx(xx)
```

#### 121. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L3150-L3152` → after: `L2633-L2635`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R2633) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L2633-L2635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L2633-L2635) · [Before (L3150-L3152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L3150-L3152)

```diff
-       function ko(rr, Wr) {
-         return rr === Wr ? 0 : void 0 === rr ? -1 : void 0 === Wr ? 1 : (rr = rr.toLowerCase()) < (Wr = Wr.toLowerCase()) ? -1 : rr > Wr ? 1 : 0
-       }
+     function wx(xx, Ex) {
+       return xx[Ex] | xx[Ex + 1] << 16
+     }
```

#### 122. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L3154-L3155` → after: `L2637-L2640`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R2637) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L2637-L2640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L2637-L2640) · [Before (L3154-L3155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L3154-L3155)

```diff
-       function ho(rr, Wr) {
-         return ao(rr, Wr)
+     function Dx(xx) {
+       if (xx.external) {
+         let Ex = xx.extend ? 1 : 0;
+         return (Hx, Kx) => xx.external(Hx, Kx) << 1 | Ex
```

#### 123. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L3158-L3178` → after: `L2692-L2993`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R2692) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L2692-L2993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L2692-L2993) · [Before (L3158-L3178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L3158-L3178)

```diff
-       function co(rr) {
-         return rr ? Oo : ho
-       }
-       var bo, Go, to = (() => function(rr) {
-         const Wr = new Intl.Collator(rr, {
-           usage: "sort",
-           sensitivity: "variant",
-           numeric: !0
-         }).compare;
-         return (rr, or) => function(rr, Wr, or) {
-           if (rr === Wr) return 0;
-           if (void 0 === rr) return -1;
-           if (void 0 === Wr) return 1;
-           const mr = or(rr, Wr);
-           return mr < 0 ? -1 : mr > 0 ? 1 : 0
-         }(rr, or, Wr)
- ... (5 more removed lines; see GitHub link above)
+     function yx(xx, Ex) {
+       return xx >= 65 && xx <= 90 || xx >= 97 && xx <= 122 || 95 == xx || xx >= 192 || !Ex && xx >= 48 && xx <= 57
+     }
+     const Ux = new Zx(((xx, Ex) => {
+         if (60 != xx.next || !Ex.dialectEnabled(0)) return;
+         if (xx.advance(), 47 == xx.next) return;
+         let Hx = 0;
+         for (; Xx.indexOf(xx.next) > -1;) xx.advance(), Hx++;
+         if (yx(xx.next, !0)) {
+           for (xx.advance(), Hx++; yx(xx.next, !1);) xx.advance(), Hx++;
+           for (; Xx.indexOf(xx.next) > -1;) xx.advance(), Hx++;
+           if (44 == xx.next) return;
+           for (let Ex = 0;; Ex++) {
+             if (7 == Ex) {
+               if (!yx(xx.next, !0)) return;
+               break
+ ... (286 more added lines; see GitHub link above)
```

#### 124. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L3180-L3182` → after: `L2995-L2999`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R2995) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L2995-L2999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L2995-L2999) · [Before (L3180-L3182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L3180-L3182)

```diff
-       function Io(rr) {
-         Go !== rr && (Go = rr, bo = void 0)
-       }
+     function KE(xx, Ex) {
+       let Hx = Cx.get(Ex);
+       if (Hx) return Hx;
+       let rx = [],
+         vx = !0;
```

#### 125. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L3185` → after: `L3002-L3006`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R3002) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L3002-L3006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L3002-L3006) · [Before (L3185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L3185)

```diff
-         return bo ?? (bo = to(Go)), bo(rr, Wr)
+         let Kx = xx.sliceString(Ex.from, Ex.to);
+         rx.push({
+           label: Kx,
+           type: Hx
+         })
```

#### 126. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L3187-L3189` → after: `L3008-L3283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R3008) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L3008-L3283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L3008-L3283) · [Before (L3187-L3189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L3187-L3189)

```diff
- 
-       function Mo(rr, Wr, or, mr) {
-         return rr === Wr ? 0 : void 0 === rr ? -1 : void 0 === Wr ? 1 : mr(rr[or], Wr[or])
+       return Ex.cursor(Kx.f.IncludeAnonymous).iterate((Ex => {
+         if (vx) vx = !1;
+         else if (Ex.name) {
+           let xx = HE[Ex.name];
+           if (xx && xx(Ex, Bx) || sx.has(Ex.name)) return !1
+         } else if (Ex.to - Ex.from > 8192) {
+           for (let Hx of KE(xx, Ex.node)) rx.push(Hx);
+           return !1
+         }
+       })), Cx.set(Ex, rx), rx
+     }
+     const rE = /^[\w$\xa1-\uffff][\w$\d\xa1-\uffff]*$/,
+       vE = ["TemplateString", "String", "RegExp", "LineComment", "BlockComment", "VariableDefinition", "TypeDefinition", "Label", "PropertyDefinition", "PropertyName", "PrivatePropertyDefinition", "PrivatePropertyName", "JSXText", "JSXAttributeValue", "JSXOpenTag", "JSXCloseTag", … [truncated]
+ 
+     function BE(xx) {
+       let Ex = (0, Lx.sb)(xx.state).resolveInner(xx.pos, -1);
+ ... (260 more added lines; see GitHub link above)
```

#### 127. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L3191-L3193` → after: `L3285-L3286`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R3285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L3285-L3286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L3285-L3286) · [Before (L3191-L3193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L3191-L3193)

```diff
- 
-       function Jo(rr, Wr) {
-         return Co(rr ? 1 : 0, Wr ? 1 : 0)
+       isActiveAt(xx, Ex) {
+         return Px(xx, Ex, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : -1).type.prop(cx) == this.data
```
