export const id = 180;
export const ids = [180];
export const modules = {
  10912: (UU, uU, FU) => {
    FU.d(uU, {
      d: () => jU,
      h: () => IU
    });
    var tU = FU(55),
      aU = FU(25),
      gU = FU(4003),
      pU = FU(5406),
      nU = FU(10919);
    const NU = 6,
      dU = 4,
      AU = ["HudMove-inventory", "HudLocked-inventory"];

    function oU(UU) {
      let {
        left: uU,
        right: FU,
        height: tU,
        rowTop: aU,
        besideBottom: gU,
        obstacles: pU
      } = UU;
      const nU = pU.filter((UU => UU.left < FU + NU && UU.right > uU - NU));
      let AU = gU;
      for (let NU = 0; NU <= nU.length; NU++) {
        const UU = nU.filter((UU => UU.top < AU + dU && UU.bottom > AU - tU - dU));
        if (0 === UU.length) break;
        AU = Math.min(...UU.map((UU => UU.top))) - dU
      }
      return AU === gU ? null : Math.ceil(aU - AU)
    }

    function WU(UU) {
      let {
        start: uU,
        end: FU,
        width: tU,
        zoneRight: aU
      } = UU;
      const gU = Math.max(0, Math.floor(FU - uU - tU));
      return null === aU ? 0 : Math.min(gU, Math.max(0, Math.ceil(aU + NU - uU)))
    }

    function KU(UU) {
      var uU;
      const FU = UU.querySelector(".JoystickZone"),
        tU = null === FU || void 0 === FU ? void 0 : FU.getBoundingClientRect();
      if (!FU || !tU || 0 === tU.width) return null;
      const aU = null === (uU = FU.parentElement) || void 0 === uU ? void 0 : uU.getBoundingClientRect();
      return aU && aU.width > 0 ? Math.min(tU.right, aU.left + aU.width * xU) : tU.right
    }
    const xU = .35;

    function LU(UU) {
      return Array.from(UU.children).filter((UU => !UU.classList.contains("HotBarRow")))
    }

    function eU(UU) {
      return function(UU) {
        const uU = [],
          FU = (UU, tU) => {
            const aU = UU.getBoundingClientRect();
            if (aU.width > 0 && aU.height > 0) uU.push(UU);
            else if (tU < 2)
              for (const uU of Array.from(UU.children)) FU(uU, tU + 1)
          };
        for (const tU of UU) FU(tU, 0);
        return uU
      }(LU(UU).flatMap((UU => UU.classList.contains("AuraBarWrapper") ? [] : UU.classList.contains("BottomScreenStatBarList") ? Array.from(UU.children) : [UU]))).filter((UU => !UU.matches(bU)))
    }
    const bU = "[data-over-keys]",
      qU = 8;

    function CU(UU, uU, FU) {
      const tU = (UU.top + UU.bottom) / 2;
      let aU = UU.bottom;
      for (let pU = 0; pU <= uU.length; pU++) {
        const FU = aU - (UU.bottom - UU.top),
          gU = uU.filter((uU => uU.left < UU.right && uU.right > UU.left && uU.top < aU + qU && uU.bottom > FU));
        if (0 === gU.length) break;
        const pU = gU.reduce(((UU, uU) => uU.top < UU.top ? uU : UU));
        if (pU.top < tU && pU.bottom < UU.bottom) return 0;
        aU = pU.top - qU
      }
      const gU = Math.ceil(UU.bottom - aU);
      return UU.top - gU < FU ? 0 : gU
    }

    function vU(UU, uU) {
      var FU;
      const tU = null === (FU = UU.querySelector(":scope > .AuraBarWrapper")) || void 0 === FU ? void 0 : FU.getBoundingClientRect();
      return (tU && tU.height > 0 ? tU.top : uU) - dU
    }
    const iU = ".BottomScreenMessage, [data-passing-over-row]";

    function sU(UU, uU, FU, tU, aU) {
      const gU = UU => UU.map((UU => UU.getBoundingClientRect())),
        pU = oU({
          ...FU,
          obstacles: gU(FU.obstacles.filter((UU => !UU.matches(iU))))
        }),
        nU = uU.ownerDocument.defaultView,
        NU = `${null===nU||void 0===nU?void 0:nU.innerWidth}x${null===nU||void 0===nU?void 0:nU.innerHeight}:${tU}:${Math.round(FU.rowTop)}`,
        dU = UU.get(uU),
        AU = (null === dU || void 0 === dU ? void 0 : dU.at) === NU ? (WU = dU.rise, KU = pU, null === WU ? KU : null === KU ? WU : Math.max(WU, KU)) : pU;
      var WU, KU;
      const xU = oU({
        ...FU,
        besideBottom: null === AU ? FU.besideBottom : FU.rowTop - AU,
        obstacles: gU(FU.obstacles)
      });
      return aU && UU.set(uU, {
        at: NU,
        rise: AU
      }), null !== xU && void 0 !== xU ? xU : AU
    }

    function GU(UU, uU, FU, tU) {
      var aU;
      return (null === uU || void 0 === uU ? void 0 : uU.shift) !== FU.shift && UU.style.setProperty(tU.shift, `${FU.shift}px`), (null === uU || void 0 === uU ? void 0 : uU.rise) !== FU.rise && function(UU, uU, FU, tU) {
        UU.classList.toggle(uU, null !== tU), null === tU ? UU.style.removeProperty(FU) : UU.style.setProperty(FU, `${tU}px`)
      }(UU, tU.riseClass, tU.rise, FU.rise), (null !== (aU = null === uU || void 0 === uU ? void 0 : uU.shift) && void 0 !== aU ? aU : 0) !== FU.shift
    }
    const PU = new WeakMap,
      hU = new WeakMap,
      EU = new WeakMap,
      yU = new WeakMap,
      cU = "(orientation: portrait) and (max-width: 600px)";

    function zU(UU, uU) {
      const FU = UU.getBoundingClientRect();
      if (0 === FU.width) return null;
      const tU = [FU, ...Array.from(UU.children).filter((UU => !(UU => uU.contains(UU.classList.contains("ShopKey") ? "HudMove-shop" : "HudMove-bag"))(UU))).map((UU => UU.getBoundingClientRect())).filter((UU => UU.width > 0))];
      return {
        left: Math.min(...tU.map((UU => UU.left))),
        top: Math.min(...tU.map((UU => UU.top))),
        right: Math.max(...tU.map((UU => UU.right))),
        bottom: Math.max(...tU.map((UU => UU.bottom)))
      }
    }

    function JU(UU) {
      var uU, FU, tU;
      const aU = UU.documentElement.classList;
      if (!aU.contains("TouchHotbar") || !aU.contains("TouchHotbarKeysAbove") || AU.some((UU => aU.contains(UU))) || !1 !== (null === (uU = UU.defaultView) || void 0 === uU || null === (FU = uU.matchMedia) || void 0 === FU ? void 0 : FU.call(uU, cU).matches)) return !1;
      const gU = UU.querySelector(".HotBarContainer.Touch.KeysAbove .TouchInventoryKeys"),
        pU = null === gU || void 0 === gU ? void 0 : gU.closest(".BottomMiddleElements"),
        nU = null === gU || void 0 === gU ? void 0 : gU.parentElement,
        NU = null === nU || void 0 === nU ? void 0 : nU.querySelector(".HotBarGameItemsContainer");
      if (!gU || !pU || !nU || !NU || pU.classList.contains("TouchInventoryOpen") || gU.querySelector("[data-pressing]")) return !1;
      const dU = zU(gU, aU),
        oU = EU.get(pU),
        xU = {
          shift: 0,
          rise: null
        };
      let LU = 0;
      if (dU) {
        var bU;
        const uU = NU.getBoundingClientRect(),
          FU = dU.right - dU.left,
          tU = dU.bottom - dU.top;
        xU.shift = WU({
          start: uU.left,
          end: uU.right,
          width: FU,
          zoneRight: KU(UU)
        });
        const gU = nU.getBoundingClientRect().top,
          AU = vU(pU, gU),
          qU = eU(pU).filter((UU => !UU.classList.contains("BottomScreenMessage"))),
          CU = (null !== (bU = null === oU || void 0 === oU ? void 0 : oU.shift) && void 0 !== bU ? bU : 0) === xU.shift,
          iU = (UU, aU) => {
            const nU = uU.left + aU;
            return sU(UU, pU, {
              left: nU,
              right: nU + FU,
              height: tU,
              rowTop: gU,
              besideBottom: AU,
              obstacles: qU
            }, `${Math.round(uU.left)}+${aU}:${Math.round(FU)}x${Math.round(tU)}`, CU)
          };
        if (xU.rise = iU(PU, xU.shift), 0 !== xU.shift && (aU.contains("HudMove-shop") || aU.contains("HudMove-bag"))) {
          const UU = UU => null === UU ? AU : gU - UU;
          LU = Math.round(UU(iU(hU, 0)) - UU(xU.rise))
        }
      }
      return EU.set(pU, xU), (null !== (tU = yU.get(pU)) && void 0 !== tU ? tU : 0) !== LU && (0 === LU ? pU.style.removeProperty("--touch-keys-above-moved-drop") : pU.style.setProperty("--touch-keys-above-moved-drop", `${LU}px`), yU.set(pU, LU)), GU(pU, oU, xU, {
        shift: "--touch-keys-above-shift",
        riseClass: "KeysAboveUp",
        rise: "--touch-keys-above-rise"
      })
    }
    const SU = new WeakMap,
      ZU = new WeakMap;

    function jU(UU) {
      QU(UU) && QU(UU),
        function(UU) {
          JU(UU) && JU(UU)
        }(UU),
        function(UU) {
          const uU = UU.querySelector(".BottomMiddleElements"),
            FU = uU ? Array.from(uU.querySelectorAll(bU)) : [];
          if (0 === FU.length || UU.querySelector(".HotBarContainer.Touch .TouchInventoryKey[data-pressing]")) return;
          const tU = Array.from(UU.querySelectorAll(".HotBarContainer.Touch .TouchInventoryKey")).map(nU.b).filter((UU => null !== UU));
          for (const aU of FU) {
            const UU = aU.getBoundingClientRect(),
              uU = parseFloat(aU.style.getPropertyValue("--over-keys-lift")) || 0,
              FU = UU.width > 0 ? CU({
                left: UU.left,
                top: UU.top + uU,
                right: UU.right,
                bottom: UU.bottom + uU
              }, tU, 0) : 0;
            FU !== uU && (0 === FU ? aU.style.removeProperty("--over-keys-lift") : aU.style.setProperty("--over-keys-lift", `${FU}px`))
          }
        }(UU)
    }

    function QU(UU) {
      var uU, FU, tU;
      const aU = UU.documentElement.classList;
      if (!aU.contains("TouchHotbar") || aU.contains("TouchHotbarKeysAbove") || AU.some((UU => aU.contains(UU))) || null === (uU = UU.defaultView) || void 0 === uU || null === (FU = uU.matchMedia) || void 0 === FU || !FU.call(uU, rU).matches) return !1;
      const gU = UU.querySelector(".HotBarContainer.Touch .TouchInventoryKey.ShopKey"),
        pU = null === gU || void 0 === gU ? void 0 : gU.parentElement,
        nU = null === gU || void 0 === gU ? void 0 : gU.closest(".BottomMiddleElements"),
        NU = null === nU || void 0 === nU ? void 0 : nU.querySelector(".HotBarContainer.Touch .HotBarGameItemsContainer");
      if (!gU || !pU || !nU || !NU || nU.classList.contains("TouchInventoryOpen")) return !1;
      const dU = gU.getBoundingClientRect();
      if (0 === dU.width) return !1;
      const oU = NU.getBoundingClientRect(),
        xU = pU.getBoundingClientRect().top,
        LU = WU({
          start: oU.left,
          end: oU.right,
          width: dU.width,
          zoneRight: KU(UU)
        }),
        bU = SU.get(nU),
        qU = oU.left + LU,
        CU = {
          shift: LU,
          rise: sU(ZU, nU, {
            left: qU,
            right: qU + dU.width,
            height: dU.height,
            rowTop: xU,
            besideBottom: vU(nU, xU),
            obstacles: eU(nU)
          }, `${LU}:${Math.round(dU.width)}`, (null !== (tU = null === bU || void 0 === bU ? void 0 : bU.shift) && void 0 !== tU ? tU : 0) === LU)
        };
      return SU.set(nU, CU), GU(nU, bU, CU, {
        shift: "--touch-shop-above-shift",
        riseClass: "ShopAboveUp",
        rise: "--touch-shop-above-rise"
      })
    }
    const rU = "(orientation: landscape) and (max-height: 500px)";

    function IU(UU, uU, FU) {
      (0, tU.useLayoutEffect)((() => {
        var uU;
        const tU = null === (uU = UU.current) || void 0 === uU ? void 0 : uU.closest(".BottomMiddleElements");
        if (!tU || FU) return;
        const nU = new ResizeObserver((() => {
            oU(!1)
          })),
          NU = () => {
            nU.disconnect();
            const UU = document.querySelector(".JoystickZone");
            for (const uU of [UU, tU, tU.querySelector(".HotBarGameItemsContainer"), ...eU(tU), ...tU.querySelectorAll(bU)]) uU && nU.observe(uU)
          };
        let dU = null,
          AU = !1;
        const oU = UU => {
            AU ||= UU, dU ??= requestAnimationFrame((() => {
              dU = null, AU && (AU = !1, NU()), jU(document)
            }))
          },
          WU = new MutationObserver((() => {
            oU(!0)
          }));
        WU.observe(tU, {
          childList: !0
        });
        for (const UU of LU(tU)) WU.observe(UU, {
          childList: !0,
          subtree: !0
        });
        jU(document), NU();
        const KU = () => {
            oU(!0)
          },
          xU = [(0, aU.j)(gU.e, KU), (0, aU.j)(pU.d, KU)],
          qU = new MutationObserver((() => {
            oU(!1)
          }));
        return UU.current && qU.observe(UU.current, {
          attributes: !0,
          attributeFilter: ["data-pressing"],
          subtree: !0
        }), () => {
          qU.disconnect(), null !== dU && cancelAnimationFrame(dU), nU.disconnect(), WU.disconnect();
          for (const UU of xU) UU()
        }
      }), [UU, uU, FU])
    }
  },
  10919: (UU, uU, FU) => {
    FU.d(uU, {
      b: () => oU,
      f: () => LU
    });
    var tU = FU(55),
      aU = FU(25),
      gU = FU(10896),
      pU = FU(4003),
      nU = FU(10907),
      NU = FU(10898),
      dU = FU(5406);

    function AU(UU) {
      const uU = UU.getBoundingClientRect();
      return uU.width > 0 && uU.height > 0 ? (0, gU.i)(uU) : null
    }

    function oU(UU) {
      const uU = UU.ownerDocument.documentElement.classList,
        FU = UU.classList.contains("ShopKey") ? "HudHide-shop" : UU.classList.contains("BagKey") ? "HudHide-bag" : null;
      return null !== FU && (uU.contains(FU) || uU.contains("HudHide-inventory")) ? null : AU(UU)
    }

    function WU(UU) {
      const uU = AU(UU),
        FU = UU.firstElementChild;
      if (null === uU) return null;
      const {
        x: tU,
        y: aU
      } = (0, gU.d)(uU), pU = FU.offsetWidth / 2, nU = FU.offsetHeight / 2;
      return {
        left: tU - pU,
        top: aU - nU,
        right: tU + pU,
        bottom: aU + nU
      }
    }
    const KU = `.TouchInventoryKey, .TouchSprintKey, ${pU.d}`;

    function xU(UU, uU) {
      const FU = uU.map((uU => {
        const FU = UU.ownerDocument.createElement("div");
        return FU.className = `TouchSlotProbe TouchSlot${uU}`, {
          slot: uU,
          probe: FU
        }
      }));
      UU.append(...FU.map((UU => {
        let {
          probe: uU
        } = UU;
        return uU
      })));
      try {
        const tU = FU.map((UU => {
          let {
            slot: uU,
            probe: FU
          } = UU;
          return {
            slot: uU,
            face: AU(FU)
          }
        }));
        if (tU.every((UU => {
            let {
              face: uU
            } = UU;
            return null === uU
          }))) return null;
        const aU = [...UU.querySelectorAll(":scope > .TouchKeyHit")].filter((UU => UU.classList.contains("BoostKey") || !uU.some((uU => UU.classList.contains(`TouchSlot${uU}`))))).map(WU),
          pU = [...UU.ownerDocument.querySelectorAll(KU)].map(oU);
        return function(UU, uU) {
          const FU = [...uU],
            tU = [],
            aU = [];
          for (const {
              face: nU,
              slot: dU
            }
            of UU) null !== nU && (FU.some((UU => (0, gU.l)(nU, UU, NU.d))) ? aU.push(dU) : (tU.push(dU), FU.push(nU)));
          const pU = [...tU, ...aU];
          return UU.map((UU => {
            let {
              slot: uU,
              face: FU
            } = UU;
            return null === FU ? uU : pU.shift()
          }))
        }(tU, [...aU, ...pU].filter((UU => null !== UU)))
      } finally {
        for (const {
            probe: UU
          }
          of FU) UU.remove()
      }
    }

    function LU(UU, uU) {
      const [FU, gU] = (0, tU.useState)((() => (0, nU.n)(UU)));
      return (0, tU.useLayoutEffect)((() => {
        var FU;
        const tU = uU.current;
        if (!tU) return;
        const NU = (0, nU.n)(UU),
          AU = () => {
            const UU = xU(tU, NU);
            gU((uU => {
              const FU = null !== UU && void 0 !== UU ? UU : uU.length === NU.length ? uU : NU;
              return FU.join() === uU.join() ? uU : FU
            }))
          };
        AU(), window.addEventListener("resize", AU);
        const oU = "undefined" === typeof ResizeObserver ? null : new ResizeObserver(AU);
        null === oU || void 0 === oU || oU.observe(null !== (FU = tU.closest(".BottomRightElements")) && void 0 !== FU ? FU : tU);
        const WU = [(0, aU.j)(pU.e, AU), (0, aU.j)(dU.d, AU), (0, aU.j)(pU.r, AU)];
        return () => {
          window.removeEventListener("resize", AU), null === oU || void 0 === oU || oU.disconnect();
          for (const UU of WU) UU()
        }
      }), [UU, uU]), FU.length === (0, nU.n)(UU).length ? FU : (0, nU.n)(UU)
    }
  },
  10896: (UU, uU, FU) => {
    FU.d(uU, {
      B: () => WU,
      E: () => dU,
      F: () => xU,
      G: () => gU,
      d: () => aU,
      f: () => nU,
      i: () => tU,
      k: () => LU,
      l: () => KU,
      o: () => AU,
      p: () => pU,
      r: () => eU,
      v: () => oU,
      x: () => NU
    });
    const tU = UU => ({
      left: UU.left,
      top: UU.top,
      right: UU.right,
      bottom: UU.bottom
    });

    function aU(UU) {
      return {
        x: (UU.left + UU.right) / 2,
        y: (UU.top + UU.bottom) / 2
      }
    }

    function gU(UU) {
      return 0 === UU.length ? null : UU.reduce(((UU, uU) => ({
        left: Math.min(UU.left, uU.left),
        top: Math.min(UU.top, uU.top),
        right: Math.max(UU.right, uU.right),
        bottom: Math.max(UU.bottom, uU.bottom)
      })))
    }

    function pU(UU, uU) {
      const FU = Math.max(0, (uU - (UU.right - UU.left)) / 2),
        tU = Math.max(0, (uU - (UU.bottom - UU.top)) / 2);
      return {
        left: UU.left - FU,
        top: UU.top - tU,
        right: UU.right + FU,
        bottom: UU.bottom + tU
      }
    }

    function nU(UU, uU) {
      return uU.x >= UU.left && uU.x <= UU.right && uU.y >= UU.top && uU.y <= UU.bottom
    }

    function NU(UU, uU, FU) {
      let tU = null,
        gU = 1 / 0;
      for (const {
          id: aU,
          box: pU
        }
        of uU) {
        const uU = (pU.right - pU.left) * (pU.bottom - pU.top);
        nU(pU, UU) && uU < gU && (gU = uU, tU = aU)
      }
      if (null !== tU) return tU;
      let NU = 1 / 0;
      for (const {
          id: dU,
          box: AU
        }
        of uU) {
        if (!nU(pU(AU, FU), UU)) continue;
        const uU = aU(AU),
          gU = Math.hypot(UU.x - uU.x, UU.y - uU.y);
        gU < NU && (NU = gU, tU = dU)
      }
      return tU
    }

    function dU(UU, uU, FU) {
      return {
        left: FU.left,
        top: FU.top,
        right: UU - FU.right,
        bottom: uU - FU.bottom
      }
    }

    function AU(UU, uU, FU, tU) {
      const aU = (UU, uU, FU) => Math.max(Math.min(uU, 0), Math.min(Math.max(FU, 0), UU));
      return {
        x: aU(uU, tU.left - UU.left, tU.right - UU.right),
        y: aU(FU, tU.top - UU.top, tU.bottom - UU.bottom)
      }
    }

    function oU(UU, uU, FU, tU, aU) {
      const gU = UU.dx * tU + uU,
        pU = UU.dy * aU + FU,
        nU = UU => Math.max(-1, Math.min(1, UU));
      return {
        dx: nU(gU / tU),
        dy: nU(pU / aU)
      }
    }

    function WU(UU, uU, FU, tU) {
      return uU <= 0 || FU <= 0 ? 1 : Math.max(.05, Math.min(1, UU / uU, tU / FU))
    }

    function KU(UU, uU, FU) {
      return Math.min(UU.right, uU.right) - Math.max(UU.left, uU.left) > FU && Math.min(UU.bottom, uU.bottom) - Math.max(UU.top, uU.top) > FU
    }

    function xU(UU, uU) {
      const FU = (UU, uU, FU, tU) => uU - UU > tU - FU ? FU - UU > uU - tU ? tU - uU : FU - UU : UU < FU ? FU - UU : uU > tU ? tU - uU : 0;
      return {
        x: FU(UU.left, UU.right, uU.left, uU.right),
        y: FU(UU.top, UU.bottom, uU.top, uU.bottom)
      }
    }

    function LU(UU, uU, FU) {
      return KU(UU, {
        left: 0,
        top: 0,
        right: uU,
        bottom: FU
      }, 0)
    }

    function eU(UU, uU) {
      let {
        avoid: FU = null,
        bounds: tU = null
      } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {}, aU = 0, gU = 1 / 0;
      return UU.forEach(((UU, pU) => {
        const nU = uU.filter((uU => KU(UU, uU, 0))).length,
          NU = null !== tU && (UU.left < tU.left || UU.top < tU.top || UU.right > tU.right || UU.bottom > tU.bottom),
          dU = nU + (FU && KU(UU, FU, 0) ? 1e3 : 0) + (NU ? 1e6 : 0);
        dU < gU && (aU = pU, gU = dU)
      })), aU
    }
  },
  10890: (UU, uU, FU) => {
    FU.d(uU, {
      A: () => dU,
      C: () => KU,
      D: () => WU,
      H: () => oU,
      d: () => nU,
      f: () => vU,
      i: () => CU,
      m: () => qU,
      q: () => NU,
      t: () => xU,
      v: () => AU,
      y: () => sU,
      z: () => iU
    });
    var tU = FU(10896),
      aU = FU(3934);
    const gU = {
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
        arrows: "hotbar",
        inventory: "hotbar",
        shop: "inventory",
        bag: "inventory",
        ...Object.fromEntries(aU.B.map((UU => [UU, "menu"])))
      },
      pU = UU => aU.u.filter((uU => gU[uU] === UU)),
      nU = new Set(pU("cluster")),
      NU = new Set(pU("inventory")),
      dU = UU => "inventory" === UU || NU.has(UU),
      AU = UU => {
        const uU = gU[UU];
        return void 0 === uU ? [] : [uU, ...AU(uU)]
      },
      oU = UU => [UU, ...AU(UU)],
      WU = (UU, uU, FU) => "shop" === UU && uU ? FU("inventory") ? ["inventory"] : FU("bag") ? [UU, "bag"] : [UU] : [UU],
      KU = (UU, uU, FU, aU) => {
        const gU = UU => {
          const gU = uU[UU],
            {
              x: pU,
              y: nU
            } = gU && aU(UU) ? (0, tU.F)(gU, FU) : {
              x: 0,
              y: 0
            };
          return gU && {
            left: gU.left + pU,
            top: gU.top + nU,
            right: gU.right + pU,
            bottom: gU.bottom + nU
          }
        };
        return UU.flatMap((UU => {
          const pU = uU[UU];
          if ("inventory" !== UU || !pU || pU.right - pU.left <= FU.right - FU.left && pU.bottom - pU.top <= FU.bottom - FU.top) return [UU];
          const [nU, NU] = [gU("shop"), gU("bag")];
          return nU && NU && !(0, tU.l)(nU, NU, 0) ? ["shop", "bag"].filter(aU) : [UU]
        }))
      },
      xU = new Map([
        ["cluster", nU],
        ["inventory", NU]
      ]),
      LU = ["cluster"],
      eU = [...LU, ...aU.u.filter((UU => !LU.includes(UU) && !gU[UU]))],
      bU = UU => [UU, ...pU(UU).flatMap(bU)],
      qU = eU.flatMap(bU).map((UU => ({
        id: UU,
        label: `hudLayout:${UU}`,
        ...aU.r[UU],
        parent: gU[UU]
      }))),
      CU = Object.fromEntries(qU.map((UU => [UU.id, UU]))),
      vU = "data-hud-el";

    function iU(UU, uU, FU, tU) {
      const aU = FU(function(UU, uU) {
          return "attack" !== UU || uU ? CU[UU].label : "hudLayout:attackContext"
        }(UU, uU)),
        gU = tU[UU];
      return gU ? FU("hudLayout:slotWithKey", {
        slot: aU,
        key: gU
      }) : aU
    }

    function sU(UU, uU, FU, tU) {
      return UU.map((UU => iU(UU, uU, FU, tU))).join(", ")
    }
  },
  10907: (UU, uU, FU) => {
    FU.d(uU, {
      A: () => AU,
      D: () => NU,
      d: () => nU,
      h: () => gU,
      j: () => aU,
      n: () => pU,
      r: () => WU,
      v: () => dU,
      z: () => oU
    });
    var tU = FU(3934);
    const aU = ["J", "C", "A", "P", "U", "X", "G", "Z", "D"],
      gU = {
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

    function pU(UU) {
      return UU ? ["X"] : ["P", "X"]
    }
    const nU = Object.freeze({
      faces: null,
      names: Object.freeze({}),
      shop: !0,
      bag: !0,
      sprint: !0,
      items: null,
      rowIcons: tU.B,
      pinnedIcons: Object.freeze({
        rightOfCamera: null,
        leftEnd: null
      })
    });

    function NU(UU, uU, FU) {
      const tU = UU.querySelector(".InGameUi .TouchComponentsButtons");
      if (!tU) return nU;
      const gU = {},
        pU = {};
      for (const nU of aU) {
        const UU = tU.querySelector(`.TouchSlot${nU} > .TouchKey`);
        if (UU) {
          var NU, dU;
          gU[nU] = UU.cloneNode(!0);
          const uU = (null !== (NU = null === (dU = UU.querySelector(".TouchKeyLabel")) || void 0 === dU ? void 0 : dU.textContent) && void 0 !== NU ? NU : "").split(/\s+/).filter((UU => !/[\d\xd7]/.test(UU))).join(" ");
          uU && (pU[nU] = uU)
        }
      }
      const AU = uU => {
          const FU = UU.querySelector(`.InGameUi ${uU}`);
          return null !== FU && !FU.classList.contains("Hidden")
        },
        oU = [...UU.querySelectorAll(".InGameUi .HotBarContainer.Touch .HotBarGameItemsContainer .InvenItem")].map((UU => UU.cloneNode(!0)));
      return {
        faces: Object.keys(gU).length > 0 ? gU : null,
        names: pU,
        shop: AU(".TouchInventoryKey.ShopKey"),
        bag: AU(".TouchInventoryKey.BagKey"),
        sprint: AU(".TouchSprintHit"),
        items: oU.length > 0 ? oU : null,
        rowIcons: uU,
        pinnedIcons: FU
      }
    }

    function dU(UU, uU) {
      const {
        faces: FU
      } = UU;
      return null === FU || aU.some((UU => gU[UU] === uU && void 0 !== FU[UU]))
    }

    function AU(UU, uU) {
      const FU = {};
      for (const tU of [...pU(uU), "G"]) {
        const uU = UU.names[tU];
        uU && (FU[gU[tU]] = uU)
      }
      return FU
    }

    function oU(UU, uU) {
      const {
        faces: FU
      } = UU;
      if (null === FU) return [];
      const tU = new Set(Object.keys(FU).map((UU => gU[UU])));
      return pU(uU).filter((UU => !tU.has(gU[UU])))
    }

    function WU(UU, uU) {
      UU.replaceChildren(...[...uU.childNodes].map((UU => UU.cloneNode(!0))))
    }
  },
  10898: (UU, uU, FU) => {
    FU.d(uU, {
      d: () => nU,
      g: () => AU
    });
    var tU = FU(10896),
      aU = FU(10890),
      gU = FU(3934),
      pU = FU(3989);
    const nU = 2,
      NU = new Set(["effects"]),
      dU = (UU, uU, FU) => {
        const tU = (0, aU.v)(uU).includes(UU) ? UU : (0, aU.v)(UU).includes(uU) ? uU : null;
        if (null === tU || "joystick" === tU || "chat" === tU) return !1;
        const nU = tU === UU ? uU : UU;
        if ("menu" === tU) return (0, pU.B)(nU, FU.hudElements[nU]);
        if ("hotbar" !== tU || !(0, aU.A)(nU)) return !0;
        if ((0, gU.G)(FU.hudElements[nU]) || (0, gU.G)(FU.hudElements.inventory)) return !1;
        return !(FU.hudLocked.includes(nU) || FU.hudLocked.includes("inventory")) || (0, gU.E)(FU.hudElements.hotbar)
      };

    function AU(UU, uU, FU, AU) {
      const oU = UU => (0, aU.H)(UU).some((UU => (0, gU.p)(FU.hudElements, UU) || (0, pU.z)(UU, FU, AU)));
      if (oU(UU) || NU.has(UU)) return [];
      const WU = UU => {
          var uU, tU;
          return "bag" === UU && 1 !== (null !== (uU = null === (tU = FU.hudElements.shop) || void 0 === tU ? void 0 : tU[2]) && void 0 !== uU ? uU : 1) || (0, aU.H)(UU).some((UU => void 0 !== FU.hudElements[UU]))
        },
        KU = aU.t.get(UU),
        xU = uU.filter((uU => {
          let {
            id: FU
          } = uU;
          return KU ? KU.has(FU) && !oU(FU) : FU === UU
        })),
        LU = new Set;
      for (const aU of uU) aU.id === UU || null !== KU && void 0 !== KU && KU.has(aU.id) || LU.has(aU.id) || oU(aU.id) || NU.has(aU.id) || xU.some((UU => {
        let {
          id: uU,
          box: gU
        } = UU;
        return !dU(uU, aU.id, FU) && (WU(uU) || WU(aU.id)) && (0, tU.l)(gU, aU.box, nU)
      })) && LU.add(aU.id);
      return [...LU]
    }
  },
  10678: (UU, uU, FU) => {
    FU.d(uU, {
      d: () => aU,
      h: () => tU
    });
    const tU = "controllerOpenKeyboard",
      aU = "controllerKeyboardVisible"
  },
  10792: (UU, uU, FU) => {
    FU.d(uU, {
      d: () => bU,
      h: () => iU,
      k: () => vU,
      m: () => CU,
      q: () => sU,
      r: () => GU
    });
    var tU = FU(384),
      aU = FU(55),
      gU = FU(1789),
      pU = FU(1424),
      nU = FU(25),
      NU = FU(34),
      dU = FU(10785);
    const AU = "quickChatPhrases",
      oU = "quickChatCustomPhrasesChanged",
      WU = {
        "quickChat:gg": "gg",
        "quickChat:hi": "hi",
        "quickChat:thanks": "thanks",
        "quickChat:gl": "gl",
        "quickChat:brb": "brb",
        "quickChat:yes": "yes",
        "quickChat:no": "no",
        "quickChat:help": "help"
      },
      KU = UU => {
        if ("string" !== typeof UU) return null;
        const uU = UU.trim().slice(0, tU.id).trim();
        return "" === uU || uU.startsWith("/") ? null : uU
      },
      xU = UU => {
        const uU = {};
        if (!Array.isArray(UU)) return uU;
        for (const FU of UU) {
          if (!Array.isArray(FU)) continue;
          const UU = dU.d.find((UU => WU[UU] === FU[0])),
            tU = KU(FU[1]);
          void 0 !== UU && null !== tU && (uU[UU] = tU)
        }
        return uU
      };
    let LU = xU(NU.g.getItem(AU));
    const eU = () => {
      LU = xU(NU.g.getItem(AU))
    };
    "undefined" !== typeof window && window.addEventListener("storage", (UU => {
      UU.key !== NU.g.userKeyToStorageKey(AU) && null !== UU.key || (eU(), nU.h.ao(oU, LU))
    }));
    const bU = () => LU,
      qU = UU => {
        LU = UU;
        const uU = (UU => dU.d.flatMap((uU => {
          const FU = UU[uU];
          return void 0 === FU ? [] : [
            [WU[uU], FU]
          ]
        })))(UU);
        0 === uU.length ? NU.g.removeItem(AU) : NU.g.setItem(AU, uU), nU.h.ao(oU, UU)
      },
      CU = (UU, uU, FU) => {
        const tU = KU(uU),
          aU = {
            ...LU
          };
        null === tU || tU === FU ? delete aU[UU] : aU[UU] = tU, aU[UU] !== LU[UU] && qU(aU)
      },
      vU = UU => {
        if (void 0 !== LU[UU]) {
          const uU = {
            ...LU
          };
          delete uU[UU], qU(uU)
        }
      },
      iU = () => {
        Object.keys(LU).length > 0 && qU({})
      },
      sU = () => (0, gU.h)(oU, LU),
      GU = () => {
        const {
          t: UU
        } = (0, pU.C)(), uU = sU();
        return (0, aU.useMemo)((() => dU.d.map((FU => {
          var tU;
          return null !== (tU = uU[FU]) && void 0 !== tU ? tU : UU(FU)
        }))), [UU, uU])
      }
  },
  10785: (UU, uU, FU) => {
    FU.d(uU, {
      c: () => gU,
      d: () => tU,
      g: () => aU
    });
    const tU = ["quickChat:gg", "quickChat:hi", "quickChat:thanks", "quickChat:gl", "quickChat:brb", "quickChat:yes", "quickChat:no", "quickChat:help"];
    const aU = new class {
        constructor() {
          this.lastSendMs = -1 / 0
        }
        claim(UU) {
          return !(UU - this.lastSendMs < 2e3) && (this.lastSendMs = UU, !0)
        }
        nextClaimMs() {
          return this.lastSendMs + 2e3
        }
      },
      gU = (UU, uU, FU) => {
        if (!UU.startsWith("/")) return [];
        const tU = [];
        for (let aU = uU.length - 1; aU >= 0 && tU.length < FU; aU--) {
          const FU = uU[aU].trim();
          FU.startsWith(UU) && FU !== UU && !tU.includes(FU) && tU.push(FU)
        }
        return tU
      }
  },
  10877: (UU, uU, FU) => {
    FU.d(uU, {
      d: () => nU,
      g: () => NU
    });
    var tU = FU(22),
      aU = FU(1646),
      gU = FU(101);
    const pU = {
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

    function nU() {
      return (0, gU.isMobile)() && "function" === typeof navigator.vibrate
    }
    const NU = new class {
      constructor(UU) {
        this.deps = UU, this.lastAt = new Map, this.lastAnyAt = -1 / 0, this.playingUntil = -1 / 0, this.playingPriority = 0
      }
      play(UU, uU) {
        var FU;
        if (!this.deps.enabled()) return;
        const tU = pU[UU],
          aU = null !== uU && void 0 !== uU ? uU : tU.pattern;
        if (null === aU) return void console.warn("No vibration pattern for", UU);
        const gU = this.deps.now();
        gU - this.lastAnyAt < 40 && tU.priority < this.playingPriority || gU - (null !== (FU = this.lastAt.get(UU)) && void 0 !== FU ? FU : -1 / 0) < tU.minGapMs || gU < this.playingUntil && tU.priority < this.playingPriority || (this.lastAt.set(UU, gU), this.lastAnyAt = gU, this.playingUntil = gU + aU.reduce(((UU, uU) => UU + uU), 0), this.playingPriority = tU.priority, this.deps.vibrate(aU))
      }
    }({
      vibrate: UU => {
        navigator.vibrate([...UU])
      },
      now: () => performance.now(),
      enabled: () => nU() && tU.d.get("isTouchScreen") && tU.d.get("clientEscMenuOptions").vibration && !(0, aU.g)()
    })
  },
  10871: (UU, uU, FU) => {
    FU.d(uU, {
      e: () => aU,
      h: () => pU,
      k: () => nU,
      l: () => NU
    });
    var tU = FU(25);
    const aU = "touchSprintChanged";
    let gU = !0;

    function pU() {
      return gU
    }

    function nU(UU) {
      UU !== gU && (gU = UU, tU.h.ao(aU, UU))
    }

    function NU(UU, uU) {
      return null !== UU && null !== uU && UU > uU
    }
  },
  10783: (UU, uU, FU) => {
    function tU(UU, uU) {
      return !UU.hidden && (uU || !UU.isRewardedAd)
    }

    function aU(UU) {
      return "object" === typeof UU ? UU.option : UU
    }

    function gU(UU, uU) {
      var FU;
      if ("dropdown" === (null === (FU = UU.userInput) || void 0 === FU ? void 0 : FU.type) && "object" === typeof UU.userInput.dropdownOptions[0]) {
        for (const FU of UU.userInput.dropdownOptions)
          if (aU(FU) === uU) return "object" === typeof FU ? FU.cost : UU.cost;
        console.error("Didn't find matching option for dropdown item. Item:", UU, "input:", uU)
      }
      return UU.cost
    }

    function pU(UU, uU, FU) {
      var tU;
      const aU = null !== (tU = FU.excludedPlayers) && void 0 !== tU ? tU : [uU];
      return UU.filter((UU => !aU.includes(UU)))
    }
    FU.d(uU, {
      b: () => gU,
      c: () => aU,
      e: () => pU,
      g: () => tU
    })
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);