export const id = 185;
export const ids = [185];
export const modules = {
  11753: (NN, nN, eN) => {
    eN.d(nN, {
      C: () => HN,
      D: () => LN,
      G: () => JN,
      H: () => iN,
      K: () => FN,
      c: () => ON,
      g: () => VN,
      k: () => jN,
      m: () => uN,
      n: () => XN,
      o: () => fN,
      q: () => gN,
      r: () => KN,
      v: () => RN,
      w: () => BN,
      z: () => dN
    });
    var tN = eN(11747);
    const ON = 6,
      VN = 4,
      uN = ["HudMove-inventory", "HudLocked-inventory"];

    function KN(NN) {
      return NN.contains("TouchHotbar") && !NN.contains("TouchHotbarKeysAbove") && !uN.some((nN => NN.contains(nN)))
    }

    function HN(NN) {
      let {
        left: nN,
        right: eN,
        height: tN,
        rowTop: uN,
        besideBottom: KN,
        obstacles: HN
      } = NN;
      const FN = HN.filter((NN => NN.left < eN + ON && NN.right > nN - ON));
      let fN = KN;
      for (let ON = 0; ON <= FN.length; ON++) {
        const NN = FN.filter((NN => NN.top < fN + VN && NN.bottom > fN - tN - VN));
        if (0 === NN.length) break;
        fN = Math.min(...NN.map((NN => NN.top))) - VN
      }
      return fN === KN ? null : Math.ceil(uN - fN)
    }

    function FN(NN) {
      let {
        start: nN,
        end: eN,
        width: tN,
        zoneRight: VN
      } = NN;
      const uN = Math.max(0, Math.floor(eN - nN - tN));
      return null === VN ? 0 : Math.min(uN, Math.max(0, Math.ceil(VN + ON - nN)))
    }

    function fN(NN) {
      var nN;
      const eN = NN.querySelector(".JoystickZone"),
        tN = null === eN || void 0 === eN ? void 0 : eN.getBoundingClientRect();
      if (!eN || !tN || 0 === tN.width) return null;
      const ON = null === (nN = eN.parentElement) || void 0 === nN ? void 0 : nN.getBoundingClientRect();
      return ON && ON.width > 0 ? Math.min(tN.right, ON.left + ON.width * rN) : tN.right
    }
    const rN = .35;

    function dN(NN) {
      return Array.from(NN.children).filter((NN => !NN.classList.contains("HotBarRow")))
    }

    function LN(NN, nN, eN, tN) {
      let ON = NN;
      for (let VN = 0; VN < nN.length; VN++) {
        const NN = eN(ON),
          VN = nN.filter((nN => nN.left < NN.right && nN.right > NN.left && nN.top < NN.bottom && nN.bottom > NN.top));
        if (0 === VN.length) break;
        ON = tN(Math.min(...VN.map((NN => NN.top))))
      }
      return ON
    }

    function BN(NN) {
      return function(NN) {
        const nN = [],
          eN = (NN, tN) => {
            const ON = NN.getBoundingClientRect();
            if (ON.width > 0 && ON.height > 0) nN.push(NN);
            else if (tN < 2)
              for (const nN of Array.from(NN.children)) eN(nN, tN + 1)
          };
        for (const tN of NN) eN(tN, 0);
        return nN
      }(dN(NN).flatMap((NN => NN.classList.contains("AuraBarWrapper") ? [] : NN.classList.contains("BottomScreenStatBarList") ? Array.from(NN.children) : [NN]))).filter((NN => !NN.matches(jN)))
    }
    const jN = "[data-over-keys]",
      TN = 8;

    function hN(NN, nN, eN) {
      const tN = (NN.top + NN.bottom) / 2;
      let ON = NN.bottom;
      for (let uN = 0; uN <= nN.length; uN++) {
        const eN = ON - (NN.bottom - NN.top),
          VN = nN.filter((nN => nN.left < NN.right && nN.right > NN.left && nN.top < ON + TN && nN.bottom > eN));
        if (0 === VN.length) break;
        const uN = VN.reduce(((NN, nN) => nN.top < NN.top ? nN : NN));
        if (uN.top < tN && uN.bottom < NN.bottom) return 0;
        ON = uN.top - TN
      }
      const VN = Math.ceil(NN.bottom - ON);
      return NN.top - VN < eN ? 0 : VN
    }

    function RN(NN) {
      const nN = NN.querySelector(".BottomMiddleElements"),
        eN = nN ? Array.from(nN.querySelectorAll(jN)) : [];
      if (0 === eN.length || NN.querySelector(".HotBarContainer.Touch .TouchInventoryKey[data-pressing]")) return;
      const ON = Array.from(NN.querySelectorAll(".HotBarContainer.Touch .TouchInventoryKey")).map(tN.g).filter((NN => null !== NN));
      for (const tN of eN) {
        const NN = tN.getBoundingClientRect(),
          nN = parseFloat(tN.style.getPropertyValue("--over-keys-lift")) || 0,
          eN = NN.width > 0 ? hN({
            left: NN.left,
            top: NN.top + nN,
            right: NN.right,
            bottom: NN.bottom + nN
          }, ON, 0) : 0;
        eN !== nN && (0 === eN ? tN.style.removeProperty("--over-keys-lift") : tN.style.setProperty("--over-keys-lift", `${eN}px`))
      }
    }

    function XN(NN, nN) {
      var eN;
      const tN = null === (eN = NN.querySelector(":scope > .AuraBarWrapper")) || void 0 === eN ? void 0 : eN.getBoundingClientRect();
      return (tN && tN.height > 0 ? tN.top : nN) - VN
    }
    const YN = ".BottomScreenMessage, [data-passing-over-row]";

    function gN(NN, nN, eN, tN, ON) {
      const VN = NN => NN.map((NN => NN.getBoundingClientRect())),
        uN = HN({
          ...eN,
          obstacles: VN(eN.obstacles.filter((NN => !NN.matches(YN))))
        }),
        KN = nN.ownerDocument.defaultView,
        FN = `${null===KN||void 0===KN?void 0:KN.innerWidth}x${null===KN||void 0===KN?void 0:KN.innerHeight}:${tN}:${Math.round(eN.rowTop)}`,
        fN = NN.get(nN),
        rN = (null === fN || void 0 === fN ? void 0 : fN.at) === FN ? (dN = fN.rise, LN = uN, null === dN ? LN : null === LN ? dN : Math.max(dN, LN)) : uN;
      var dN, LN;
      const BN = HN({
        ...eN,
        besideBottom: null === rN ? eN.besideBottom : eN.rowTop - rN,
        obstacles: VN(eN.obstacles)
      });
      return ON && NN.set(nN, {
        at: FN,
        rise: rN
      }), null !== BN && void 0 !== BN ? BN : rN
    }

    function JN(NN, nN, eN, tN) {
      var ON;
      return (null === nN || void 0 === nN ? void 0 : nN.shift) !== eN.shift && NN.style.setProperty(tN.shift, `${eN.shift}px`), (null === nN || void 0 === nN ? void 0 : nN.rise) !== eN.rise && iN(NN, tN.riseClass, tN.rise, eN.rise), (null !== (ON = null === nN || void 0 === nN ? void 0 : nN.shift) && void 0 !== ON ? ON : 0) !== eN.shift
    }

    function iN(NN, nN, eN, tN) {
      NN.classList.toggle(nN, null !== tN), null === tN ? NN.style.removeProperty(eN) : NN.style.setProperty(eN, `${tN}px`)
    }
  },
  11762: (NN, nN, eN) => {
    eN.d(nN, {
      c: () => HN,
      d: () => fN
    });
    var tN = eN(11753);
    const ON = new WeakMap,
      VN = new WeakMap,
      uN = new WeakMap,
      KN = new WeakMap,
      HN = "(orientation: portrait) and (max-width: 600px)";

    function FN(NN, nN) {
      const eN = NN.getBoundingClientRect();
      if (0 === eN.width) return null;
      const tN = [eN, ...Array.from(NN.children).filter((NN => !(NN => nN.contains(NN.classList.contains("ShopKey") ? "HudMove-shop" : "HudMove-bag"))(NN))).map((NN => NN.getBoundingClientRect())).filter((NN => NN.width > 0))];
      return {
        left: Math.min(...tN.map((NN => NN.left))),
        top: Math.min(...tN.map((NN => NN.top))),
        right: Math.max(...tN.map((NN => NN.right))),
        bottom: Math.max(...tN.map((NN => NN.bottom)))
      }
    }

    function fN(NN) {
      rN(NN) && rN(NN)
    }

    function rN(NN) {
      var nN, eN, fN;
      const rN = NN.documentElement.classList;
      if (!rN.contains("TouchHotbar") || !rN.contains("TouchHotbarKeysAbove") || tN.m.some((NN => rN.contains(NN))) || !1 !== (null === (nN = NN.defaultView) || void 0 === nN || null === (eN = nN.matchMedia) || void 0 === eN ? void 0 : eN.call(nN, HN).matches)) return !1;
      const dN = NN.querySelector(".HotBarContainer.Touch.KeysAbove .TouchInventoryKeys"),
        LN = null === dN || void 0 === dN ? void 0 : dN.closest(".BottomMiddleElements"),
        BN = null === dN || void 0 === dN ? void 0 : dN.parentElement,
        jN = null === BN || void 0 === BN ? void 0 : BN.querySelector(".HotBarGameItemsContainer");
      if (!dN || !LN || !BN || !jN || LN.classList.contains("TouchInventoryOpen") || dN.querySelector("[data-pressing]")) return !1;
      const TN = FN(dN, rN),
        hN = uN.get(LN),
        RN = {
          shift: 0,
          rise: null
        };
      let XN = 0;
      if (TN) {
        var YN;
        const nN = jN.getBoundingClientRect(),
          eN = TN.right - TN.left,
          uN = TN.bottom - TN.top;
        RN.shift = (0, tN.K)({
          start: nN.left,
          end: nN.right,
          width: eN,
          zoneRight: (0, tN.o)(NN)
        });
        const KN = BN.getBoundingClientRect().top,
          HN = (0, tN.n)(LN, KN),
          FN = (0, tN.w)(LN).filter((NN => !NN.classList.contains("BottomScreenMessage"))),
          fN = (null !== (YN = null === hN || void 0 === hN ? void 0 : hN.shift) && void 0 !== YN ? YN : 0) === RN.shift,
          dN = (NN, ON) => {
            const VN = nN.left + ON;
            return (0, tN.q)(NN, LN, {
              left: VN,
              right: VN + eN,
              height: uN,
              rowTop: KN,
              besideBottom: HN,
              obstacles: FN
            }, `${Math.round(nN.left)}+${ON}:${Math.round(eN)}x${Math.round(uN)}`, fN)
          };
        if (RN.rise = dN(ON, RN.shift), 0 !== RN.shift && (rN.contains("HudMove-shop") || rN.contains("HudMove-bag"))) {
          const NN = NN => null === NN ? HN : KN - NN;
          XN = Math.round(NN(dN(VN, 0)) - NN(RN.rise))
        }
      }
      return uN.set(LN, RN), (null !== (fN = KN.get(LN)) && void 0 !== fN ? fN : 0) !== XN && (0 === XN ? LN.style.removeProperty("--touch-keys-above-moved-drop") : LN.style.setProperty("--touch-keys-above-moved-drop", `${XN}px`), KN.set(LN, XN)), (0, tN.G)(LN, hN, RN, {
        shift: "--touch-keys-above-shift",
        riseClass: "KeysAboveUp",
        rise: "--touch-keys-above-rise"
      })
    }
  },
  11744: (NN, nN, eN) => {
    eN.d(nN, {
      e: () => ZN,
      h: () => oN
    });
    var tN = eN(77),
      ON = eN(27),
      VN = eN(11721),
      uN = eN(4130),
      KN = eN(11747),
      HN = eN(5874),
      FN = eN(1368),
      fN = eN(11753),
      rN = eN(11762);
    const dN = 8,
      LN = 10,
      BN = 6.5;

    function jN(NN) {
      var nN, eN, tN, ON;
      const VN = NN.querySelector(".BottomMiddleElements"),
        uN = null === VN || void 0 === VN || null === (nN = VN.querySelector(".HotBarContainer.Touch .HotBarGameItemsContainer")) || void 0 === nN ? void 0 : nN.getBoundingClientRect();
      if (!VN || !uN || 0 === uN.width || VN.classList.contains("TouchInventoryOpen")) return;
      const HN = null === (eN = VN.querySelector(":scope > .AuraBarWrapper")) || void 0 === eN ? void 0 : eN.getBoundingClientRect(),
        FN = parseFloat(null !== (tN = null === (ON = NN.defaultView) || void 0 === ON ? void 0 : ON.getComputedStyle(NN.documentElement).fontSize) && void 0 !== tN ? tN : "") || 16,
        rN = [...(0, fN.w)(VN), ...Array.from(VN.querySelectorAll(fN.k)), ...Array.from(VN.querySelectorAll(".HotBarContainer.Touch .TouchInventoryKey"))].map((NN => NN.classList.contains("TouchInventoryKey") ? (0, KN.g)(NN) : NN.getBoundingClientRect())).filter((NN => null !== NN && NN.right > NN.left && NN.bottom > NN.top)),
        jN = HN && HN.height > 0 ? null : function(NN) {
          let {
            slotsLeft: nN,
            slotsRight: eN,
            slotsTop: tN,
            reach: ON,
            minRoom: VN,
            boxes: uN
          } = NN, KN = eN + dN;
          for (const FN of uN) FN.left < eN && FN.right > nN && FN.top < tN && FN.bottom > tN - ON && (KN = Math.min(KN, FN.left));
          const HN = Math.floor(KN - dN - nN);
          return HN >= VN ? HN : null
        }({
          slotsLeft: uN.left,
          slotsRight: uN.right,
          slotsTop: uN.top,
          reach: BN * FN,
          minRoom: LN * FN,
          boxes: rN
        }),
        TN = null === jN ? "" : `${jN}px`;
      VN.style.getPropertyValue("--selected-name-room") !== TN && (0, fN.H)(VN, "NameOverSlots", "--selected-name-room", jN)
    }
    var TN = eN(11770);

    function hN(NN) {
      var nN, eN, tN, ON;
      let VN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : nN => (0, fN.C)({
        ...NN,
        ...nN
      });
      if (NN.shopMoved) {
        const nN = (0, fN.K)({
            start: NN.slotsLeft,
            end: NN.slotsRight,
            width: NN.width,
            zoneRight: NN.zoneRight
          }),
          eN = NN.slotsLeft + nN;
        return {
          overSlots: !0,
          shift: nN,
          rise: VN({
            overSlots: !0,
            left: eN,
            right: eN + NN.width,
            height: NN.height,
            besideBottom: NN.besideBottom
          })
        }
      }
      const uN = null !== (nN = NN.endLift) && void 0 !== nN ? nN : 0,
        KN = Math.min(null !== (eN = NN.roomWidth) && void 0 !== eN ? eN : NN.width, NN.width),
        HN = Math.min(null !== (tN = NN.roomHeight) && void 0 !== tN ? tN : NN.height, NN.height),
        FN = uN > 0 || KN !== NN.width || HN !== NN.height,
        rN = {
          overSlots: !1,
          left: NN.endRight - KN,
          right: NN.endRight,
          height: HN,
          besideBottom: NN.endBottom,
          judge: FN
        },
        dN = function(NN, nN, eN, tN) {
          const ON = fN.c;
          return YN(NN, nN, eN, tN, NN.touchKeys, ON, (NN => ({
            left: nN.left - ON,
            top: NN - nN.height - ON,
            right: nN.right + ON,
            bottom: NN + ON
          })))
        }(NN, rN, VN(rN), VN);
      if (!FN) return {
        overSlots: !1,
        shift: 0,
        rise: RN(NN, XN(NN, rN, dN, VN))
      };
      const LN = NN.endBottom - uN,
        BN = null === dN ? LN : Math.min(LN, NN.rowTop - dN),
        jN = {
          overSlots: !1,
          left: NN.endRight - NN.width,
          right: NN.endRight,
          height: NN.height,
          besideBottom: BN
        },
        TN = BN === LN ? VN(jN) : null !== (ON = VN(jN)) && void 0 !== ON ? ON : Math.ceil(NN.rowTop - BN);
      return {
        overSlots: !1,
        shift: 0,
        rise: RN(NN, XN(NN, jN, TN, VN))
      }
    }

    function RN(NN, nN) {
      return null === nN ? null : Math.min(nN, Math.max(0, Math.floor(NN.rowTop - NN.height)))
    }

    function XN(NN, nN, eN, tN) {
      var ON;
      const VN = nN.right - Math.max(NN.width, gN);
      return YN(NN, nN, eN, tN, null !== (ON = NN.keyFaces) && void 0 !== ON ? ON : [], fN.g, (eN => ({
        left: VN,
        top: eN - Math.max(NN.height, gN),
        right: nN.right,
        bottom: eN
      })))
    }

    function YN(NN, nN, eN, tN, ON, VN, uN) {
      return (0, fN.D)(eN, ON, (eN => uN(null === eN ? nN.besideBottom : NN.rowTop - eN)), (eN => {
        var ON;
        const uN = eN - VN;
        return null !== (ON = tN({
          ...nN,
          besideBottom: uN,
          judge: !0
        })) && void 0 !== ON ? ON : Math.ceil(NN.rowTop - uN)
      }))
    }
    const gN = 36,
      JN = 6,
      iN = new WeakMap,
      wN = new WeakMap;

    function ZN(NN) {
      bN(NN) && bN(NN), (0, rN.d)(NN), (0, TN.c)(NN), (0, fN.v)(NN), jN(NN)
    }

    function bN(NN) {
      var nN, eN, tN;
      const ON = NN.documentElement.classList;
      if (!(0, fN.r)(ON) || ON.contains("HudMove-shop") && (null === (nN = NN.defaultView) || void 0 === nN || null === (eN = nN.matchMedia) || void 0 === eN || !eN.call(nN, FN.g).matches)) return !1;
      const VN = NN.querySelector(".HotBarContainer.Touch .TouchInventoryKey.ShopKey"),
        uN = null === VN || void 0 === VN ? void 0 : VN.parentElement,
        KN = null === VN || void 0 === VN ? void 0 : VN.closest(".BottomMiddleElements"),
        HN = null === KN || void 0 === KN ? void 0 : KN.querySelector(".HotBarContainer.Touch .HotBarGameItemsContainer");
      if (!VN || !uN || !KN || !HN || KN.classList.contains("TouchInventoryOpen")) return !1;
      const rN = VN.getBoundingClientRect(),
        dN = function(NN) {
          const nN = NN.querySelector(".BagKey"),
            eN = nN.offsetHeight;
          if (0 === eN) return null;
          const tN = NN.getBoundingClientRect(),
            ON = Math.max(0, nN.getBoundingClientRect().height - eN);
          return {
            right: tN.right,
            bottom: tN.bottom - eN - JN,
            lift: ON
          }
        }(uN);
      if (0 === rN.width || null === dN) return !1;
      const LN = HN.getBoundingClientRect(),
        BN = uN.getBoundingClientRect().top,
        jN = iN.get(KN),
        TN = (0, fN.w)(KN),
        RN = hN({
          slotsLeft: LN.left,
          slotsRight: LN.right,
          width: rN.width,
          height: rN.height,
          roomWidth: VN.offsetWidth || rN.width,
          roomHeight: VN.offsetHeight || rN.height,
          zoneRight: (0, fN.o)(NN),
          rowTop: BN,
          besideBottom: (0, fN.n)(KN, BN),
          obstacles: [],
          endRight: dN.right,
          endBottom: dN.bottom,
          endLift: dN.lift,
          touchKeys: cN(NN),
          keyFaces: GN(NN),
          shopMoved: ON.contains("HudMove-shop")
        }, (NN => {
          var nN;
          const {
            overSlots: eN,
            judge: tN = !1
          } = NN, ON = Math.round(NN.left - LN.left);
          return (0, fN.q)(wN, KN, {
            ...NN,
            rowTop: BN,
            obstacles: TN
          }, `${eN?`slots ${ON}`:`end ${Math.round(dN.bottom-NN.besideBottom)}`}:${Math.round(NN.right-NN.left)}x${Math.round(NN.height)}`, !tN && (null !== (nN = null === jN || void 0 === jN ? void 0 : jN.overSlots) && void 0 !== nN && nN) === eN && (!eN || (null === jN || void 0 === jN ? void 0 : jN.shift) === ON))
        }));
      iN.set(KN, RN), (null === jN || void 0 === jN ? void 0 : jN.overSlots) !== RN.overSlots && KN.classList.toggle("ShopOverSlots", RN.overSlots);
      return (0, fN.G)(KN, jN, RN, {
        shift: "--touch-shop-above-shift",
        riseClass: "ShopAboveUp",
        rise: "--touch-shop-above-rise"
      }) || (null !== (tN = null === jN || void 0 === jN ? void 0 : jN.overSlots) && void 0 !== tN && tN) !== RN.overSlots
    }

    function GN(NN) {
      return Array.from(NN.querySelectorAll(sN)).flatMap((NN => {
        const nN = NN.firstElementChild ? (0, KN.e)(NN) : null;
        return nN && nN.right > nN.left && nN.bottom > nN.top ? [nN] : []
      }))
    }
    const sN = ".TouchComponentsButtons .TouchKeyHit:not(.HudPreviewGhost):not(.HudPreviewContextSlot)";

    function cN(NN) {
      return Array.from(NN.querySelectorAll(sN)).flatMap((NN => {
        const nN = NN.getBoundingClientRect();
        return nN.width > 0 && nN.height > 0 ? [(0, VN.f)(nN)] : []
      }))
    }

    function oN(NN, nN, eN) {
      (0, tN.useLayoutEffect)((() => {
        var nN;
        const tN = null === (nN = NN.current) || void 0 === nN ? void 0 : nN.closest(".BottomMiddleElements");
        if (!tN || eN) return;
        const VN = new ResizeObserver((() => {
          BN(!1)
        }));
        let KN = "";
        const FN = new MutationObserver((NN => {
            const nN = (0, TN.d)(NN[0].target);
            nN !== KN && (KN = nN, BN(!1))
          })),
          rN = () => {
            VN.disconnect(), FN.disconnect();
            const NN = document.querySelector(".JoystickZone"),
              nN = null === NN || void 0 === NN ? void 0 : NN.querySelector(".Joystick");
            nN && (KN = (0, TN.d)(nN), FN.observe(nN, {
              attributes: !0,
              attributeFilter: ["class", "style"]
            }));
            for (const eN of [NN, document.querySelector(".BottomRightElements"), tN, tN.querySelector(".HotBarGameItemsContainer"), ...(0, fN.w)(tN), ...tN.querySelectorAll(fN.k)]) eN && VN.observe(eN)
          };
        let dN = null,
          LN = !1;
        const BN = NN => {
            LN ||= NN, dN ??= requestAnimationFrame((() => {
              dN = null, LN && (LN = !1, rN()), ZN(document)
            }))
          },
          jN = new MutationObserver((() => {
            BN(!0)
          }));
        jN.observe(tN, {
          childList: !0
        });
        for (const NN of (0, fN.z)(tN)) jN.observe(NN, {
          childList: !0,
          subtree: !0
        });
        ZN(document), rN();
        const hN = () => {
            BN(!0)
          },
          RN = [(0, ON.l)(uN.f, hN), (0, ON.l)(HN.e, hN)],
          XN = new MutationObserver((() => {
            BN(!1)
          }));
        return NN.current && XN.observe(NN.current, {
          attributes: !0,
          attributeFilter: ["data-pressing"],
          subtree: !0
        }), () => {
          XN.disconnect(), null !== dN && cancelAnimationFrame(dN), VN.disconnect(), FN.disconnect(), jN.disconnect();
          for (const NN of RN) NN()
        }
      }), [NN, nN, eN])
    }
  },
  11770: (NN, nN, eN) => {
    eN.d(nN, {
      c: () => jN,
      d: () => BN
    });
    var tN = eN(11721),
      ON = eN(11753),
      VN = eN(11762),
      uN = eN(6351);
    const KN = 36;

    function HN(NN, nN, eN, VN) {
      var uN, KN;
      let HN = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : ON.c;
      if (!nN) return {
        x: 0,
        y: 0
      };
      const FN = {
        left: nN.left - HN,
        top: nN.top - HN,
        right: nN.right + HN,
        bottom: nN.bottom + HN
      };
      if (!(0, tN.l)(NN, FN, 0)) return {
        x: 0,
        y: 0
      };
      const fN = [{
          x: 0,
          y: FN.top - NN.bottom
        }, {
          x: 0,
          y: FN.bottom - NN.top
        }, {
          x: FN.left - NN.right,
          y: 0
        }, {
          x: FN.right - NN.left,
          y: 0
        }].sort(((NN, nN) => Math.abs(NN.x) + Math.abs(NN.y) - (Math.abs(nN.x) + Math.abs(nN.y)))),
        rN = nN => ({
          left: NN.left + nN.x,
          top: NN.top + nN.y,
          right: NN.right + nN.x,
          bottom: NN.bottom + nN.y
        }),
        dN = NN => {
          const nN = rN(NN);
          return nN.left >= eN.left && nN.top >= eN.top && nN.right <= eN.right && nN.bottom <= eN.bottom
        },
        LN = null !== (uN = null !== (KN = fN.find((NN => dN(NN) && (NN => !VN.some((nN => (0, tN.l)(rN(NN), nN, 0))))(NN)))) && void 0 !== KN ? KN : fN.find(dN)) && void 0 !== uN ? uN : fN[0];
      return {
        x: Math.round(LN.x),
        y: Math.round(LN.y)
      }
    }

    function FN(NN, nN, eN, VN) {
      let uN = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : ON.c;
      if (!nN || !(0, tN.l)(NN, {
          left: nN.left - uN,
          top: nN.top - uN,
          right: nN.right + uN,
          bottom: nN.bottom + uN
        }, 0)) return {
        x: 0,
        y: 0
      };
      const KN = (0, ON.D)(Math.floor(nN.top - uN - NN.bottom), VN, (nN => ({
        left: NN.left,
        top: NN.top + nN,
        right: NN.right,
        bottom: NN.bottom + nN
      })), (nN => Math.floor(nN - uN - NN.bottom)));
      return NN.top + KN >= eN.top ? {
        x: 0,
        y: KN
      } : {
        x: 0,
        y: 0
      }
    }
    const fN = new WeakMap,
      rN = ["--shop-ring-clear-x", "--shop-ring-clear-y", "--shop-ring-clear-on"];

    function dN(NN, nN) {
      var eN;
      const tN = `${nN.x},${nN.y}`;
      if ((null !== (eN = fN.get(NN)) && void 0 !== eN ? eN : "0,0") !== tN) {
        fN.set(NN, tN);
        for (const [eN, ON] of [
            [rN[0], 0 === nN.x ? "" : `${nN.x}px`],
            [rN[1], 0 === nN.y ? "" : `${nN.y}px`],
            [rN[2], "0,0" === tN ? "" : "1"]
          ]) "" === ON ? NN.style.removeProperty(eN) : NN.style.setProperty(eN, ON)
      }
    }
    const LN = [".HotBarContainer.Touch .HotBarGameItemsContainer", ".TouchComponentsButtons .TouchKeyHit:not(.HudPreviewGhost):not(.HudPreviewContextSlot)", ".TouchSprintHit:not(.HudPreviewGhost)"].join(", ");

    function BN(NN) {
      const {
        classList: nN,
        style: eN
      } = NN, tN = nN.contains("Resting") || nN.contains("AutorunHome");
      return [nN.contains("Resting"), tN, eN.display, eN.width, tN ? eN.transform : "" !== eN.transform].join("|")
    }

    function jN(NN) {
      var nN;
      const eN = NN.documentElement.classList,
        tN = NN.querySelector(".HotBarContainer.Touch .TouchInventoryKey.ShopKey"),
        fN = null === tN || void 0 === tN ? void 0 : tN.closest(".BottomMiddleElements"),
        rN = null !== fN && void 0 !== fN ? fN : NN.querySelector(".BottomMiddleElements"),
        BN = NN.defaultView,
        jN = (0, ON.r)(eN) && !eN.contains("HudMove-shop");
      if (!tN || !fN || !BN || !eN.contains("TouchHotbar") || !jN && (!eN.contains("TouchHotbarKeysAbove") || !0 !== (null === (nN = BN.matchMedia) || void 0 === nN ? void 0 : nN.call(BN, VN.c).matches)) || "hidden" === getComputedStyle(tN).visibility) return void(rN && dN(rN, {
        x: 0,
        y: 0
      }));
      if (tN.closest(".InventoryOpen") || NN.querySelector(".HotBarContainer.Touch .TouchInventoryKey[data-pressing]")) return;
      const TN = function(NN, nN) {
        const eN = NN.querySelector(".JoystickZone .Joystick"),
          tN = null === eN || void 0 === eN ? void 0 : eN.closest(".JoystickZone");
        if (!eN || !tN) return null;
        const ON = eN.classList.contains("Resting"),
          VN = ON && NN.documentElement.classList.contains(uN.d),
          KN = function(NN) {
            let {
              resting: nN,
              shown: eN,
              placed: tN
            } = NN;
            return nN ? eN ? "drawn" : "none" : eN ? tN ? "hold" : "drawn" : "placeholder"
          }({
            resting: ON || eN.classList.contains("AutorunHome"),
            shown: !VN && "none" !== nN.getComputedStyle(eN).display,
            placed: "" !== eN.style.transform
          });
        if ("hold" === KN || "none" === KN) return "hold" === KN ? "hold" : null;
        const HN = tN.getBoundingClientRect();
        if (0 === HN.width || 0 === HN.height) return null;
        const FN = "drawn" === KN && (ON || eN.classList.contains("AutorunHome")) ? function(NN, nN) {
          const eN = /^translate\((-?[\d.]+)px, (-?[\d.]+)px\)$/.exec(NN.style.transform),
            tN = parseFloat(NN.style.width);
          if (!eN || !(tN > 0)) return null;
          const ON = nN.left + Number(eN[1]),
            VN = nN.top + Number(eN[2]);
          return {
            left: ON,
            top: VN,
            right: ON + tN,
            bottom: VN + tN
          }
        }(eN, HN) : null;
        if (FN) return FN;
        if ("drawn" === KN) {
          var fN;
          const NN = (null !== (fN = eN.querySelector(".JoystickBase")) && void 0 !== fN ? fN : eN).getBoundingClientRect();
          return NN.width > 0 ? {
            left: NN.left,
            top: NN.top,
            right: NN.right,
            bottom: NN.bottom
          } : null
        }
        const rN = parseFloat(eN.style.width);
        if (!(rN > 0)) return null;
        const dN = HN.left + .15 * nN.innerWidth,
          LN = HN.top + .5 * nN.innerHeight;
        return {
          left: dN,
          top: LN,
          right: dN + rN,
          bottom: LN + rN
        }
      }(NN, BN);
      if ("hold" === TN) return;
      dN(fN, {
        x: 0,
        y: 0
      });
      const hN = tN.getBoundingClientRect();
      if (0 === hN.width) return;
      const RN = {
          left: Math.min(hN.left, hN.right - KN),
          top: Math.min(hN.top, hN.bottom - KN),
          right: hN.right,
          bottom: hN.bottom
        },
        XN = NN.querySelector(".HotBarContainer.Touch .TouchInventoryKey.BagKey"),
        YN = XN && "hidden" !== getComputedStyle(XN).visibility ? XN.getBoundingClientRect() : null,
        gN = YN && YN.width > 0 && YN.height > 0 ? [{
          left: YN.left,
          top: Math.min(YN.top, YN.bottom - KN),
          right: Math.max(YN.right, YN.left + KN),
          bottom: YN.bottom
        }] : [],
        JN = jN ? (0, ON.w)(fN) : [],
        iN = gN.concat(Array.from(NN.querySelectorAll(LN)).concat(JN).flatMap((NN => {
          const nN = NN.getBoundingClientRect();
          return nN.width > 0 && nN.height > 0 ? [{
            left: nN.left,
            top: nN.top,
            right: nN.right,
            bottom: nN.bottom
          }] : []
        })));
      dN(fN, (jN ? FN : HN)(RN, TN, {
        left: 0,
        top: 0,
        right: BN.innerWidth,
        bottom: BN.innerHeight
      }, iN))
    }
  },
  11747: (NN, nN, eN) => {
    eN.d(nN, {
      e: () => dN,
      g: () => rN,
      k: () => jN
    });
    var tN = eN(77),
      ON = eN(27),
      VN = eN(11721),
      uN = eN(4130),
      KN = eN(11735),
      HN = eN(11727),
      FN = eN(5874);

    function fN(NN) {
      const nN = NN.getBoundingClientRect();
      return nN.width > 0 && nN.height > 0 ? (0, VN.f)(nN) : null
    }

    function rN(NN) {
      if (NN.classList.contains("TouchInventoryKey") && NN.classList.contains("Hidden")) return null;
      const nN = NN.ownerDocument.documentElement.classList,
        eN = NN.classList.contains("ShopKey") ? "HudHide-shop" : NN.classList.contains("BagKey") ? "HudHide-bag" : null;
      return null !== eN && (nN.contains(eN) || nN.contains("HudHide-inventory")) ? null : fN(NN)
    }

    function dN(NN) {
      const nN = fN(NN),
        eN = NN.firstElementChild;
      if (null === nN) return null;
      const {
        x: tN,
        y: ON
      } = (0, VN.c)(nN), uN = eN.offsetWidth / 2, KN = eN.offsetHeight / 2;
      return {
        left: tN - uN,
        top: ON - KN,
        right: tN + uN,
        bottom: ON + KN
      }
    }
    const LN = `.TouchInventoryKey, .TouchSprintKey, ${uN.c}`;

    function BN(NN, nN) {
      const eN = nN.map((nN => {
        const eN = NN.ownerDocument.createElement("div");
        return eN.className = `TouchSlotProbe TouchSlot${nN}`, {
          slot: nN,
          probe: eN
        }
      }));
      NN.append(...eN.map((NN => {
        let {
          probe: nN
        } = NN;
        return nN
      })));
      try {
        const tN = eN.map((NN => {
          let {
            slot: nN,
            probe: eN
          } = NN;
          return {
            slot: nN,
            face: fN(eN)
          }
        }));
        if (tN.every((NN => {
            let {
              face: nN
            } = NN;
            return null === nN
          }))) return null;
        const ON = [...NN.querySelectorAll(":scope > .TouchKeyHit")].filter((NN => NN.classList.contains("BoostKey") || !nN.some((nN => NN.classList.contains(`TouchSlot${nN}`))))).map(dN),
          uN = [...NN.ownerDocument.querySelectorAll(LN)].map(rN);
        return function(NN, nN) {
          const eN = [...nN],
            tN = [],
            ON = [];
          for (const {
              face: KN,
              slot: FN
            }
            of NN) null !== KN && (eN.some((NN => (0, VN.l)(KN, NN, HN.b))) ? ON.push(FN) : (tN.push(FN), eN.push(KN)));
          const uN = [...tN, ...ON];
          return NN.map((NN => {
            let {
              slot: nN,
              face: eN
            } = NN;
            return null === eN ? nN : uN.shift()
          }))
        }(tN, [...ON, ...uN].filter((NN => null !== NN)))
      } finally {
        for (const {
            probe: NN
          }
          of eN) NN.remove()
      }
    }

    function jN(NN, nN) {
      const [eN, VN] = (0, tN.useState)((() => (0, KN.j)(NN)));
      return (0, tN.useLayoutEffect)((() => {
        var eN;
        const tN = nN.current;
        if (!tN) return;
        const HN = (0, KN.j)(NN),
          fN = () => {
            const NN = BN(tN, HN);
            VN((nN => {
              const eN = null !== NN && void 0 !== NN ? NN : nN.length === HN.length ? nN : HN;
              return eN.join() === nN.join() ? nN : eN
            }))
          };
        fN(), window.addEventListener("resize", fN);
        const rN = "undefined" === typeof ResizeObserver ? null : new ResizeObserver(fN);
        null === rN || void 0 === rN || rN.observe(null !== (eN = tN.closest(".BottomRightElements")) && void 0 !== eN ? eN : tN);
        const dN = [(0, ON.l)(uN.f, fN), (0, ON.l)(FN.e, fN), (0, ON.l)(uN.w, fN)];
        return () => {
          window.removeEventListener("resize", fN), null === rN || void 0 === rN || rN.disconnect();
          for (const NN of dN) NN()
        }
      }), [NN, nN]), eN.length === (0, KN.j)(NN).length ? eN : (0, KN.j)(NN)
    }
  },
  11721: (NN, nN, eN) => {
    eN.d(nN, {
      B: () => dN,
      F: () => FN,
      H: () => BN,
      L: () => VN,
      c: () => ON,
      e: () => KN,
      f: () => tN,
      i: () => jN,
      l: () => LN,
      o: () => fN,
      s: () => uN,
      t: () => TN,
      w: () => rN,
      x: () => HN
    });
    const tN = NN => ({
      left: NN.left,
      top: NN.top,
      right: NN.right,
      bottom: NN.bottom
    });

    function ON(NN) {
      return {
        x: (NN.left + NN.right) / 2,
        y: (NN.top + NN.bottom) / 2
      }
    }

    function VN(NN) {
      return 0 === NN.length ? null : NN.reduce(((NN, nN) => ({
        left: Math.min(NN.left, nN.left),
        top: Math.min(NN.top, nN.top),
        right: Math.max(NN.right, nN.right),
        bottom: Math.max(NN.bottom, nN.bottom)
      })))
    }

    function uN(NN, nN) {
      const eN = Math.max(0, (nN - (NN.right - NN.left)) / 2),
        tN = Math.max(0, (nN - (NN.bottom - NN.top)) / 2);
      return {
        left: NN.left - eN,
        top: NN.top - tN,
        right: NN.right + eN,
        bottom: NN.bottom + tN
      }
    }

    function KN(NN, nN) {
      return nN.x >= NN.left && nN.x <= NN.right && nN.y >= NN.top && nN.y <= NN.bottom
    }

    function HN(NN, nN, eN) {
      let tN = null,
        VN = 1 / 0;
      for (const {
          id: ON,
          box: uN
        }
        of nN) {
        const nN = (uN.right - uN.left) * (uN.bottom - uN.top);
        KN(uN, NN) && nN < VN && (VN = nN, tN = ON)
      }
      if (null !== tN) return tN;
      let HN = 1 / 0;
      for (const {
          id: FN,
          box: fN
        }
        of nN) {
        if (!KN(uN(fN, eN), NN)) continue;
        const nN = ON(fN),
          VN = Math.hypot(NN.x - nN.x, NN.y - nN.y);
        VN < HN && (HN = VN, tN = FN)
      }
      return tN
    }

    function FN(NN, nN, eN) {
      return {
        left: eN.left,
        top: eN.top,
        right: NN - eN.right,
        bottom: nN - eN.bottom
      }
    }

    function fN(NN, nN, eN, tN) {
      const ON = (NN, nN, eN) => Math.max(Math.min(nN, 0), Math.min(Math.max(eN, 0), NN));
      return {
        x: ON(nN, tN.left - NN.left, tN.right - NN.right),
        y: ON(eN, tN.top - NN.top, tN.bottom - NN.bottom)
      }
    }

    function rN(NN, nN, eN, tN, ON) {
      const VN = NN.dx * tN + nN,
        uN = NN.dy * ON + eN,
        KN = NN => Math.max(-1, Math.min(1, NN));
      return {
        dx: KN(VN / tN),
        dy: KN(uN / ON)
      }
    }

    function dN(NN, nN, eN, tN) {
      return nN <= 0 || eN <= 0 ? 1 : Math.max(.05, Math.min(1, NN / nN, tN / eN))
    }

    function LN(NN, nN, eN) {
      return Math.min(NN.right, nN.right) - Math.max(NN.left, nN.left) > eN && Math.min(NN.bottom, nN.bottom) - Math.max(NN.top, nN.top) > eN
    }

    function BN(NN, nN) {
      const eN = (NN, nN, eN, tN) => nN - NN > tN - eN ? eN - NN > nN - tN ? tN - nN : eN - NN : NN < eN ? eN - NN : nN > tN ? tN - nN : 0;
      return {
        x: eN(NN.left, NN.right, nN.left, nN.right),
        y: eN(NN.top, NN.bottom, nN.top, nN.bottom)
      }
    }

    function jN(NN, nN, eN) {
      return LN(NN, {
        left: 0,
        top: 0,
        right: nN,
        bottom: eN
      }, 0)
    }

    function TN(NN, nN) {
      let {
        avoid: eN = null,
        bounds: tN = null
      } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {}, ON = 0, VN = 1 / 0;
      return NN.forEach(((NN, uN) => {
        const KN = nN.filter((nN => LN(NN, nN, 0))).length,
          HN = null !== tN && (NN.left < tN.left || NN.top < tN.top || NN.right > tN.right || NN.bottom > tN.bottom),
          FN = KN + (eN && LN(NN, eN, 0) ? 1e3 : 0) + (HN ? 1e6 : 0);
        FN < VN && (ON = uN, VN = FN)
      })), ON
    }
  },
  11719: (NN, nN, eN) => {
    eN.d(nN, {
      C: () => gN,
      D: () => FN,
      E: () => LN,
      F: () => dN,
      H: () => rN,
      d: () => KN,
      g: () => YN,
      j: () => XN,
      n: () => RN,
      q: () => HN,
      r: () => BN,
      v: () => fN,
      y: () => JN
    });
    var tN = eN(11721),
      ON = eN(4064);
    const VN = {
        sprint: "joystick",
        quickChat: "chat",
        jump: "cluster",
        crouch: "cluster",
        attack: "cluster",
        use: "cluster",
        extra: "cluster",
        game: "cluster",
        zoom: "cluster",
        drop: "cluster",
        inventory: "hotbar",
        shop: "inventory",
        bag: "inventory",
        ...Object.fromEntries(ON.J.map((NN => [NN, "menu"])))
      },
      uN = NN => ON.B.filter((nN => VN[nN] === NN)),
      KN = new Set(uN("cluster")),
      HN = new Set(uN("inventory")),
      FN = NN => "inventory" === NN || HN.has(NN),
      fN = NN => {
        const nN = VN[NN];
        return void 0 === nN ? [] : [nN, ...fN(nN)]
      },
      rN = NN => [NN, ...fN(NN)],
      dN = (NN, nN, eN) => "bag" === NN && nN ? eN("inventory") ? ["inventory"] : eN("shop") ? [NN, "shop"] : [NN] : [NN],
      LN = (NN, nN, eN, ON) => {
        const VN = NN => {
          const VN = nN[NN],
            {
              x: uN,
              y: KN
            } = VN && ON(NN) ? (0, tN.H)(VN, eN) : {
              x: 0,
              y: 0
            };
          return VN && {
            left: VN.left + uN,
            top: VN.top + KN,
            right: VN.right + uN,
            bottom: VN.bottom + KN
          }
        };
        return NN.flatMap((NN => {
          const uN = nN[NN];
          if ("inventory" !== NN || !uN || uN.right - uN.left <= eN.right - eN.left && uN.bottom - uN.top <= eN.bottom - eN.top) return [NN];
          const [KN, HN] = [VN("shop"), VN("bag")];
          return KN && HN && !(0, tN.l)(KN, HN, 0) ? ["shop", "bag"].filter(ON) : [NN]
        }))
      },
      BN = new Map([
        ["cluster", KN],
        ["inventory", HN]
      ]),
      jN = ["cluster"],
      TN = [...jN, ...ON.B.filter((NN => !jN.includes(NN) && !VN[NN]))],
      hN = NN => [NN, ...uN(NN).flatMap(hN)],
      RN = TN.flatMap(hN).map((NN => ({
        id: NN,
        label: `hudLayout:${NN}`,
        ...ON.z[NN],
        parent: VN[NN]
      }))),
      XN = Object.fromEntries(RN.map((NN => [NN.id, NN]))),
      YN = "data-hud-el";

    function gN(NN, nN, eN, tN) {
      const ON = eN(function(NN, nN) {
          return "attack" !== NN || nN ? XN[NN].label : "hudLayout:attackContext"
        }(NN, nN)),
        VN = tN[NN];
      return VN ? eN("hudLayout:slotWithKey", {
        slot: ON,
        key: VN
      }) : ON
    }

    function JN(NN, nN, eN, tN) {
      return NN.map((NN => gN(NN, nN, eN, tN))).join(", ")
    }
  },
  11735: (NN, nN, eN) => {
    eN.d(nN, {
      d: () => KN,
      f: () => VN,
      g: () => ON,
      j: () => uN,
      l: () => dN,
      p: () => FN,
      q: () => rN,
      t: () => fN,
      w: () => HN
    });
    var tN = eN(4064);
    const ON = ["J", "C", "A", "P", "U", "X", "G", "Z", "D"],
      VN = {
        J: "jump",
        C: "crouch",
        A: "attack",
        P: "attack",
        U: "use",
        X: "extra",
        G: "game",
        Z: "zoom",
        D: "drop"
      };

    function uN(NN) {
      return NN ? ["X"] : ["P", "X"]
    }
    const KN = Object.freeze({
      faces: null,
      names: Object.freeze({}),
      shop: !0,
      bag: !0,
      sprint: !0,
      items: null,
      rowIcons: tN.J,
      pinnedIcons: Object.freeze({
        rightOfCamera: null,
        leftEnd: null
      })
    });

    function HN(NN, nN, eN) {
      const tN = NN.querySelector(".InGameUi .TouchComponentsButtons");
      if (!tN) return KN;
      const VN = {},
        uN = {};
      for (const KN of ON) {
        const NN = tN.querySelector(`.TouchSlot${KN} > .TouchKey`);
        if (NN) {
          var HN, FN;
          VN[KN] = NN.cloneNode(!0);
          const nN = (null !== (HN = null === (FN = NN.querySelector(".TouchKeyLabel")) || void 0 === FN ? void 0 : FN.textContent) && void 0 !== HN ? HN : "").split(/\s+/).filter((NN => !/[\d\xd7]/.test(NN))).join(" ");
          nN && (uN[KN] = nN)
        }
      }
      const fN = nN => {
          const eN = NN.querySelector(`.InGameUi ${nN}`);
          return null !== eN && !eN.classList.contains("Hidden")
        },
        rN = [...NN.querySelectorAll(".InGameUi .HotBarContainer.Touch .HotBarGameItemsContainer .InvenItem")].map((NN => NN.cloneNode(!0)));
      return {
        faces: Object.keys(VN).length > 0 ? VN : null,
        names: uN,
        shop: fN(".TouchInventoryKey.ShopKey"),
        bag: fN(".TouchInventoryKey.BagKey"),
        sprint: fN(".TouchSprintHit"),
        items: rN.length > 0 ? rN : null,
        rowIcons: nN,
        pinnedIcons: eN
      }
    }

    function FN(NN, nN) {
      const {
        faces: eN
      } = NN;
      return null === eN || ON.some((NN => VN[NN] === nN && void 0 !== eN[NN]))
    }

    function fN(NN, nN) {
      const eN = {};
      for (const tN of [...uN(nN), "G"]) {
        const nN = NN.names[tN];
        nN && (eN[VN[tN]] = nN)
      }
      return eN
    }

    function rN(NN, nN) {
      const {
        faces: eN
      } = NN;
      if (null === eN) return [];
      const tN = new Set(Object.keys(eN).map((NN => VN[NN])));
      return uN(nN).filter((NN => !tN.has(VN[NN])))
    }

    function dN(NN, nN) {
      NN.replaceChildren(...[...nN.childNodes].map((NN => NN.cloneNode(!0))))
    }
  },
  11727: (NN, nN, eN) => {
    eN.d(nN, {
      b: () => KN,
      c: () => fN
    });
    var tN = eN(11721),
      ON = eN(11719),
      VN = eN(4064),
      uN = eN(4119);
    const KN = 2,
      HN = new Set(["effects"]),
      FN = (NN, nN, eN) => {
        const tN = (0, ON.v)(nN).includes(NN) ? NN : (0, ON.v)(NN).includes(nN) ? nN : null;
        if (null === tN || "joystick" === tN || "chat" === tN) return !1;
        const KN = tN === NN ? nN : NN;
        if ("menu" === tN) return (0, uN.F)(KN, eN.hudElements[KN]);
        if ("hotbar" !== tN || !(0, ON.D)(KN)) return !0;
        if ((0, VN.O)(eN.hudElements[KN]) || (0, VN.O)(eN.hudElements.inventory)) return !1;
        return !(eN.hudLocked.includes(KN) || eN.hudLocked.includes("inventory")) || (0, VN.N)(eN.hudElements.hotbar)
      };

    function fN(NN, nN, eN, fN) {
      const rN = NN => (0, ON.H)(NN).some((NN => (0, VN.v)(eN.hudElements, NN) || (0, uN.B)(NN, eN, fN)));
      if (rN(NN) || HN.has(NN)) return [];
      const dN = NN => {
          var nN, tN;
          return "shop" === NN && 1 !== (null !== (nN = null === (tN = eN.hudElements.bag) || void 0 === tN ? void 0 : tN[2]) && void 0 !== nN ? nN : 1) || (0, ON.H)(NN).some((NN => void 0 !== eN.hudElements[NN]))
        },
        LN = ON.r.get(NN),
        BN = nN.filter((nN => {
          let {
            id: eN
          } = nN;
          return LN ? LN.has(eN) && !rN(eN) : eN === NN
        })),
        jN = new Set;
      for (const ON of nN) ON.id === NN || null !== LN && void 0 !== LN && LN.has(ON.id) || jN.has(ON.id) || rN(ON.id) || HN.has(ON.id) || BN.some((NN => {
        let {
          id: nN,
          box: VN
        } = NN;
        return !FN(nN, ON.id, eN) && (dN(nN) || dN(ON.id)) && (0, tN.l)(VN, ON.box, KN)
      })) && jN.add(ON.id);
      return [...jN]
    }
  },
  11458: (NN, nN, eN) => {
    eN.d(nN, {
      d: () => ON,
      f: () => tN
    });
    const tN = "controllerOpenKeyboard",
      ON = "controllerKeyboardVisible"
  },
  11588: (NN, nN, eN) => {
    eN.d(nN, {
      e: () => hN,
      g: () => gN,
      j: () => YN,
      n: () => XN,
      q: () => JN,
      t: () => iN
    });
    var tN = eN(448),
      ON = eN(77),
      VN = eN(1791),
      uN = eN(1441),
      KN = eN(27),
      HN = eN(40),
      FN = eN(11580);
    const fN = "quickChatPhrases",
      rN = "quickChatCustomPhrasesChanged",
      dN = {
        "quickChat:gg": "gg",
        "quickChat:hi": "hi",
        "quickChat:thanks": "thanks",
        "quickChat:gl": "gl",
        "quickChat:brb": "brb",
        "quickChat:yes": "yes",
        "quickChat:no": "no",
        "quickChat:help": "help"
      },
      LN = NN => {
        if ("string" !== typeof NN) return null;
        const nN = NN.trim().slice(0, tN.Qd).trim();
        return "" === nN || nN.startsWith("/") ? null : nN
      },
      BN = NN => {
        const nN = {};
        if (!Array.isArray(NN)) return nN;
        for (const eN of NN) {
          if (!Array.isArray(eN)) continue;
          const NN = FN.f.find((NN => dN[NN] === eN[0])),
            tN = LN(eN[1]);
          void 0 !== NN && null !== tN && (nN[NN] = tN)
        }
        return nN
      };
    let jN = BN(HN.h.getItem(fN));
    const TN = () => {
      jN = BN(HN.h.getItem(fN))
    };
    "undefined" !== typeof window && window.addEventListener("storage", (NN => {
      NN.key !== HN.h.userKeyToStorageKey(fN) && null !== NN.key || (TN(), KN.k.dr(rN, jN))
    }));
    const hN = () => jN,
      RN = NN => {
        jN = NN;
        const nN = (NN => FN.f.flatMap((nN => {
          const eN = NN[nN];
          return void 0 === eN ? [] : [
            [dN[nN], eN]
          ]
        })))(NN);
        0 === nN.length ? HN.h.removeItem(fN) : HN.h.setItem(fN, nN), KN.k.dr(rN, NN)
      },
      XN = (NN, nN, eN) => {
        const tN = LN(nN),
          ON = {
            ...jN
          };
        null === tN || tN === eN ? delete ON[NN] : ON[NN] = tN, ON[NN] !== jN[NN] && RN(ON)
      },
      YN = NN => {
        if (void 0 !== jN[NN]) {
          const nN = {
            ...jN
          };
          delete nN[NN], RN(nN)
        }
      },
      gN = () => {
        Object.keys(jN).length > 0 && RN({})
      },
      JN = () => (0, VN.f)(rN, jN),
      iN = () => {
        const {
          t: NN
        } = (0, uN.D)(), nN = JN();
        return (0, ON.useMemo)((() => FN.f.map((eN => {
          var tN;
          return null !== (tN = nN[eN]) && void 0 !== tN ? tN : NN(eN)
        }))), [NN, nN])
      }
  },
  11580: (NN, nN, eN) => {
    eN.d(nN, {
      e: () => VN,
      f: () => tN,
      j: () => ON
    });
    const tN = ["quickChat:gg", "quickChat:hi", "quickChat:thanks", "quickChat:gl", "quickChat:brb", "quickChat:yes", "quickChat:no", "quickChat:help"];
    const ON = new class {
        constructor() {
          this.lastSendMs = -1 / 0
        }
        claim(NN) {
          return !(NN - this.lastSendMs < 2e3) && (this.lastSendMs = NN, !0)
        }
        nextClaimMs() {
          return this.lastSendMs + 2e3
        }
      },
      VN = (NN, nN, eN) => {
        if (!NN.startsWith("/")) return [];
        const tN = [];
        for (let ON = nN.length - 1; ON >= 0 && tN.length < eN; ON--) {
          const eN = nN[ON].trim();
          eN.startsWith(NN) && eN !== NN && !tN.includes(eN) && tN.push(eN)
        }
        return tN
      }
  },
  11707: (NN, nN, eN) => {
    eN.d(nN, {
      e: () => KN,
      g: () => HN
    });
    var tN = eN(21),
      ON = eN(1650),
      VN = eN(125);
    const uN = {
      blockMined: {
        pattern: [18],
        priority: 1,
        minGapMs: 120
      },
      hitLanded: {
        pattern: [20],
        priority: 2,
        minGapMs: 80
      },
      damageTaken: {
        pattern: [45],
        priority: 3,
        minGapMs: 250
      },
      fishBite: {
        pattern: null,
        priority: 3,
        minGapMs: 0
      },
      death: {
        pattern: [60, 70, 120],
        priority: 4,
        minGapMs: 0
      },
      lockReady: {
        pattern: [8],
        priority: 2,
        minGapMs: 0
      },
      lockLocked: {
        pattern: [15, 50, 15],
        priority: 2,
        minGapMs: 0
      },
      autorunLedgeStop: {
        pattern: [40],
        priority: 3,
        minGapMs: 0
      },
      badgePickedUp: {
        pattern: [10],
        priority: 1,
        minGapMs: 0
      }
    };

    function KN() {
      return (0, VN.isMobile)() && "function" === typeof navigator.vibrate
    }
    const HN = new class {
      constructor(NN) {
        this.deps = NN, this.lastAt = new Map, this.lastAnyAt = -1 / 0, this.playingUntil = -1 / 0, this.playingPriority = 0
      }
      play(NN, nN) {
        var eN;
        if (!this.deps.enabled()) return;
        const tN = uN[NN],
          ON = null !== nN && void 0 !== nN ? nN : tN.pattern;
        if (null === ON) return void console.warn("No vibration pattern for", NN);
        const VN = this.deps.now();
        VN - this.lastAnyAt < 40 && tN.priority < this.playingPriority || VN - (null !== (eN = this.lastAt.get(NN)) && void 0 !== eN ? eN : -1 / 0) < tN.minGapMs || VN < this.playingUntil && tN.priority < this.playingPriority || (this.lastAt.set(NN, VN), this.lastAnyAt = VN, this.playingUntil = VN + ON.reduce(((NN, nN) => NN + nN), 0), this.playingPriority = tN.priority, this.deps.vibrate(ON))
      }
    }({
      vibrate: NN => {
        navigator.vibrate([...NN])
      },
      now: () => performance.now(),
      enabled: () => KN() && tN.d.get("isTouchScreen") && tN.d.get("clientEscMenuOptions").vibration && !(0, ON.c)()
    })
  },
  11700: (NN, nN, eN) => {
    eN.d(nN, {
      c: () => ON,
      e: () => uN,
      h: () => KN,
      i: () => HN
    });
    var tN = eN(27);
    const ON = "touchSprintChanged";
    let VN = !0;

    function uN() {
      return VN
    }

    function KN(NN) {
      NN !== VN && (VN = NN, tN.k.dr(ON, NN))
    }

    function HN(NN, nN) {
      return null !== NN && null !== nN && NN > nN
    }
  },
  11578: (NN, nN, eN) => {
    function tN(NN, nN) {
      return !NN.hidden && (nN || !NN.isRewardedAd)
    }

    function ON(NN) {
      return "object" === typeof NN ? NN.option : NN
    }

    function VN(NN, nN) {
      var eN;
      if ("dropdown" === (null === (eN = NN.userInput) || void 0 === eN ? void 0 : eN.type) && "object" === typeof NN.userInput.dropdownOptions[0]) {
        for (const eN of NN.userInput.dropdownOptions)
          if (ON(eN) === nN) return "object" === typeof eN ? eN.cost : NN.cost;
        console.error("Didn't find matching option for dropdown item. Item:", NN, "input:", nN)
      }
      return NN.cost
    }

    function uN(NN, nN, eN) {
      var tN;
      const ON = null !== (tN = eN.excludedPlayers) && void 0 !== tN ? tN : [nN];
      return NN.filter((NN => !ON.includes(NN)))
    }
    eN.d(nN, {
      c: () => VN,
      e: () => ON,
      f: () => uN,
      i: () => tN
    })
  }
};
Object.freeze(modules);
for (const NN in modules) Object.freeze(modules[NN]);