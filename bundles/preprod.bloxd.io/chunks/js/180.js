export const id = 180;
export const ids = [180];
export const modules = {
  10911: (II, RI, sI) => {
    sI.d(RI, {
      e: () => CI,
      f: () => mI
    });
    var WI = sI(73),
      QI = sI(35),
      TI = sI(3969),
      eI = sI(5343),
      gI = sI(10914);
    const MI = 6,
      OI = 4,
      lI = ["HudMove-inventory", "HudLocked-inventory"];

    function AI(II) {
      let {
        left: RI,
        right: sI,
        height: WI,
        rowTop: QI,
        besideBottom: TI,
        obstacles: eI
      } = II;
      const gI = eI.filter((II => II.left < sI + MI && II.right > RI - MI));
      let lI = TI;
      for (let MI = 0; MI <= gI.length; MI++) {
        const II = gI.filter((II => II.top < lI + OI && II.bottom > lI - WI - OI));
        if (0 === II.length) break;
        lI = Math.min(...II.map((II => II.top))) - OI
      }
      return lI === TI ? null : Math.ceil(QI - lI)
    }

    function cI(II) {
      let {
        start: RI,
        end: sI,
        width: WI,
        zoneRight: QI
      } = II;
      const TI = Math.max(0, Math.floor(sI - RI - WI));
      return null === QI ? 0 : Math.min(TI, Math.max(0, Math.ceil(QI + MI - RI)))
    }

    function zI(II) {
      var RI;
      const sI = II.querySelector(".JoystickZone"),
        WI = null === sI || void 0 === sI ? void 0 : sI.getBoundingClientRect();
      if (!sI || !WI || 0 === WI.width) return null;
      const QI = null === (RI = sI.parentElement) || void 0 === RI ? void 0 : RI.getBoundingClientRect();
      return QI && QI.width > 0 ? Math.min(WI.right, QI.left + QI.width * JI) : WI.right
    }
    const JI = .35;

    function qI(II) {
      return Array.from(II.children).filter((II => !II.classList.contains("HotBarRow")))
    }

    function XI(II) {
      return function(II) {
        const RI = [],
          sI = (II, WI) => {
            const QI = II.getBoundingClientRect();
            if (QI.width > 0 && QI.height > 0) RI.push(II);
            else if (WI < 2)
              for (const RI of Array.from(II.children)) sI(RI, WI + 1)
          };
        for (const WI of II) sI(WI, 0);
        return RI
      }(qI(II).flatMap((II => II.classList.contains("AuraBarWrapper") ? [] : II.classList.contains("BottomScreenStatBarList") ? Array.from(II.children) : [II]))).filter((II => !II.matches(wI)))
    }
    const wI = "[data-over-keys]",
      EI = 8;

    function kI(II, RI, sI) {
      const WI = (II.top + II.bottom) / 2;
      let QI = II.bottom;
      for (let eI = 0; eI <= RI.length; eI++) {
        const sI = QI - (II.bottom - II.top),
          TI = RI.filter((RI => RI.left < II.right && RI.right > II.left && RI.top < QI + EI && RI.bottom > sI));
        if (0 === TI.length) break;
        const eI = TI.reduce(((II, RI) => RI.top < II.top ? RI : II));
        if (eI.top < WI && eI.bottom < II.bottom) return 0;
        QI = eI.top - EI
      }
      const TI = Math.ceil(II.bottom - QI);
      return II.top - TI < sI ? 0 : TI
    }

    function bI(II, RI) {
      var sI;
      const WI = null === (sI = II.querySelector(":scope > .AuraBarWrapper")) || void 0 === sI ? void 0 : sI.getBoundingClientRect();
      return (WI && WI.height > 0 ? WI.top : RI) - OI
    }
    const xI = ".BottomScreenMessage, [data-passing-over-row]";

    function SI(II, RI, sI, WI, QI) {
      const TI = II => II.map((II => II.getBoundingClientRect())),
        eI = AI({
          ...sI,
          obstacles: TI(sI.obstacles.filter((II => !II.matches(xI))))
        }),
        gI = RI.ownerDocument.defaultView,
        MI = `${null===gI||void 0===gI?void 0:gI.innerWidth}x${null===gI||void 0===gI?void 0:gI.innerHeight}:${WI}:${Math.round(sI.rowTop)}`,
        OI = II.get(RI),
        lI = (null === OI || void 0 === OI ? void 0 : OI.at) === MI ? (cI = OI.rise, zI = eI, null === cI ? zI : null === zI ? cI : Math.max(cI, zI)) : eI;
      var cI, zI;
      const JI = AI({
        ...sI,
        besideBottom: null === lI ? sI.besideBottom : sI.rowTop - lI,
        obstacles: TI(sI.obstacles)
      });
      return QI && II.set(RI, {
        at: MI,
        rise: lI
      }), null !== JI && void 0 !== JI ? JI : lI
    }

    function HI(II, RI, sI, WI) {
      var QI;
      return (null === RI || void 0 === RI ? void 0 : RI.shift) !== sI.shift && II.style.setProperty(WI.shift, `${sI.shift}px`), (null === RI || void 0 === RI ? void 0 : RI.rise) !== sI.rise && function(II, RI, sI, WI) {
        II.classList.toggle(RI, null !== WI), null === WI ? II.style.removeProperty(sI) : II.style.setProperty(sI, `${WI}px`)
      }(II, WI.riseClass, WI.rise, sI.rise), (null !== (QI = null === RI || void 0 === RI ? void 0 : RI.shift) && void 0 !== QI ? QI : 0) !== sI.shift
    }
    const pI = new WeakMap,
      vI = new WeakMap,
      KI = new WeakMap,
      rI = new WeakMap,
      dI = "(orientation: portrait) and (max-width: 600px)";

    function jI(II, RI) {
      const sI = II.getBoundingClientRect();
      if (0 === sI.width) return null;
      const WI = [sI, ...Array.from(II.children).filter((II => !(II => RI.contains(II.classList.contains("ShopKey") ? "HudMove-shop" : "HudMove-bag"))(II))).map((II => II.getBoundingClientRect())).filter((II => II.width > 0))];
      return {
        left: Math.min(...WI.map((II => II.left))),
        top: Math.min(...WI.map((II => II.top))),
        right: Math.max(...WI.map((II => II.right))),
        bottom: Math.max(...WI.map((II => II.bottom)))
      }
    }

    function nI(II) {
      var RI, sI, WI;
      const QI = II.documentElement.classList;
      if (!QI.contains("TouchHotbar") || !QI.contains("TouchHotbarKeysAbove") || lI.some((II => QI.contains(II))) || !1 !== (null === (RI = II.defaultView) || void 0 === RI || null === (sI = RI.matchMedia) || void 0 === sI ? void 0 : sI.call(RI, dI).matches)) return !1;
      const TI = II.querySelector(".HotBarContainer.Touch.KeysAbove .TouchInventoryKeys"),
        eI = null === TI || void 0 === TI ? void 0 : TI.closest(".BottomMiddleElements"),
        gI = null === TI || void 0 === TI ? void 0 : TI.parentElement,
        MI = null === gI || void 0 === gI ? void 0 : gI.querySelector(".HotBarGameItemsContainer");
      if (!TI || !eI || !gI || !MI || eI.classList.contains("TouchInventoryOpen") || TI.querySelector("[data-pressing]")) return !1;
      const OI = jI(TI, QI),
        AI = KI.get(eI),
        JI = {
          shift: 0,
          rise: null
        };
      let qI = 0;
      if (OI) {
        var wI;
        const RI = MI.getBoundingClientRect(),
          sI = OI.right - OI.left,
          WI = OI.bottom - OI.top;
        JI.shift = cI({
          start: RI.left,
          end: RI.right,
          width: sI,
          zoneRight: zI(II)
        });
        const TI = gI.getBoundingClientRect().top,
          lI = bI(eI, TI),
          EI = XI(eI).filter((II => !II.classList.contains("BottomScreenMessage"))),
          kI = (null !== (wI = null === AI || void 0 === AI ? void 0 : AI.shift) && void 0 !== wI ? wI : 0) === JI.shift,
          xI = (II, QI) => {
            const gI = RI.left + QI;
            return SI(II, eI, {
              left: gI,
              right: gI + sI,
              height: WI,
              rowTop: TI,
              besideBottom: lI,
              obstacles: EI
            }, `${Math.round(RI.left)}+${QI}:${Math.round(sI)}x${Math.round(WI)}`, kI)
          };
        if (JI.rise = xI(pI, JI.shift), 0 !== JI.shift && (QI.contains("HudMove-shop") || QI.contains("HudMove-bag"))) {
          const II = II => null === II ? lI : TI - II;
          qI = Math.round(II(xI(vI, 0)) - II(JI.rise))
        }
      }
      return KI.set(eI, JI), (null !== (WI = rI.get(eI)) && void 0 !== WI ? WI : 0) !== qI && (0 === qI ? eI.style.removeProperty("--touch-keys-above-moved-drop") : eI.style.setProperty("--touch-keys-above-moved-drop", `${qI}px`), rI.set(eI, qI)), HI(eI, AI, JI, {
        shift: "--touch-keys-above-shift",
        riseClass: "KeysAboveUp",
        rise: "--touch-keys-above-rise"
      })
    }
    const ZI = new WeakMap,
      LI = new WeakMap;

    function CI(II) {
      FI(II) && FI(II),
        function(II) {
          nI(II) && nI(II)
        }(II),
        function(II) {
          const RI = II.querySelector(".BottomMiddleElements"),
            sI = RI ? Array.from(RI.querySelectorAll(wI)) : [];
          if (0 === sI.length || II.querySelector(".HotBarContainer.Touch .TouchInventoryKey[data-pressing]")) return;
          const WI = Array.from(II.querySelectorAll(".HotBarContainer.Touch .TouchInventoryKey")).map(gI.c).filter((II => null !== II));
          for (const QI of sI) {
            const II = QI.getBoundingClientRect(),
              RI = parseFloat(QI.style.getPropertyValue("--over-keys-lift")) || 0,
              sI = II.width > 0 ? kI({
                left: II.left,
                top: II.top + RI,
                right: II.right,
                bottom: II.bottom + RI
              }, WI, 0) : 0;
            sI !== RI && (0 === sI ? QI.style.removeProperty("--over-keys-lift") : QI.style.setProperty("--over-keys-lift", `${sI}px`))
          }
        }(II)
    }

    function FI(II) {
      var RI, sI, WI;
      const QI = II.documentElement.classList;
      if (!QI.contains("TouchHotbar") || QI.contains("TouchHotbarKeysAbove") || lI.some((II => QI.contains(II))) || null === (RI = II.defaultView) || void 0 === RI || null === (sI = RI.matchMedia) || void 0 === sI || !sI.call(RI, iI).matches) return !1;
      const TI = II.querySelector(".HotBarContainer.Touch .TouchInventoryKey.ShopKey"),
        eI = null === TI || void 0 === TI ? void 0 : TI.parentElement,
        gI = null === TI || void 0 === TI ? void 0 : TI.closest(".BottomMiddleElements"),
        MI = null === gI || void 0 === gI ? void 0 : gI.querySelector(".HotBarContainer.Touch .HotBarGameItemsContainer");
      if (!TI || !eI || !gI || !MI || gI.classList.contains("TouchInventoryOpen")) return !1;
      const OI = TI.getBoundingClientRect();
      if (0 === OI.width) return !1;
      const AI = MI.getBoundingClientRect(),
        JI = eI.getBoundingClientRect().top,
        qI = cI({
          start: AI.left,
          end: AI.right,
          width: OI.width,
          zoneRight: zI(II)
        }),
        wI = ZI.get(gI),
        EI = AI.left + qI,
        kI = {
          shift: qI,
          rise: SI(LI, gI, {
            left: EI,
            right: EI + OI.width,
            height: OI.height,
            rowTop: JI,
            besideBottom: bI(gI, JI),
            obstacles: XI(gI)
          }, `${qI}:${Math.round(OI.width)}`, (null !== (WI = null === wI || void 0 === wI ? void 0 : wI.shift) && void 0 !== WI ? WI : 0) === qI)
        };
      return ZI.set(gI, kI), HI(gI, wI, kI, {
        shift: "--touch-shop-above-shift",
        riseClass: "ShopAboveUp",
        rise: "--touch-shop-above-rise"
      })
    }
    const iI = "(orientation: landscape) and (max-height: 500px)";

    function mI(II, RI, sI) {
      (0, WI.useLayoutEffect)((() => {
        var RI;
        const WI = null === (RI = II.current) || void 0 === RI ? void 0 : RI.closest(".BottomMiddleElements");
        if (!WI || sI) return;
        const gI = new ResizeObserver((() => {
            AI(!1)
          })),
          MI = () => {
            gI.disconnect();
            const II = document.querySelector(".JoystickZone");
            for (const RI of [II, WI, WI.querySelector(".HotBarGameItemsContainer"), ...XI(WI), ...WI.querySelectorAll(wI)]) RI && gI.observe(RI)
          };
        let OI = null,
          lI = !1;
        const AI = II => {
            lI ||= II, OI ??= requestAnimationFrame((() => {
              OI = null, lI && (lI = !1, MI()), CI(document)
            }))
          },
          cI = new MutationObserver((() => {
            AI(!0)
          }));
        cI.observe(WI, {
          childList: !0
        });
        for (const II of qI(WI)) cI.observe(II, {
          childList: !0,
          subtree: !0
        });
        CI(document), MI();
        const zI = () => {
            AI(!0)
          },
          JI = [(0, QI.o)(TI.c, zI), (0, QI.o)(eI.c, zI)],
          EI = new MutationObserver((() => {
            AI(!1)
          }));
        return II.current && EI.observe(II.current, {
          attributes: !0,
          attributeFilter: ["data-pressing"],
          subtree: !0
        }), () => {
          EI.disconnect(), null !== OI && cancelAnimationFrame(OI), gI.disconnect(), cI.disconnect();
          for (const II of JI) II()
        }
      }), [II, RI, sI])
    }
  },
  10914: (II, RI, sI) => {
    sI.d(RI, {
      c: () => AI,
      d: () => qI
    });
    var WI = sI(73),
      QI = sI(35),
      TI = sI(10901),
      eI = sI(3969),
      gI = sI(10908),
      MI = sI(10906),
      OI = sI(5343);

    function lI(II) {
      const RI = II.getBoundingClientRect();
      return RI.width > 0 && RI.height > 0 ? (0, TI.k)(RI) : null
    }

    function AI(II) {
      const RI = II.ownerDocument.documentElement.classList,
        sI = II.classList.contains("ShopKey") ? "HudHide-shop" : II.classList.contains("BagKey") ? "HudHide-bag" : null;
      return null !== sI && (RI.contains(sI) || RI.contains("HudHide-inventory")) ? null : lI(II)
    }

    function cI(II) {
      const RI = lI(II),
        sI = II.firstElementChild;
      if (null === RI) return null;
      const {
        x: WI,
        y: QI
      } = (0, TI.e)(RI), eI = sI.offsetWidth / 2, gI = sI.offsetHeight / 2;
      return {
        left: WI - eI,
        top: QI - gI,
        right: WI + eI,
        bottom: QI + gI
      }
    }
    const zI = `.TouchInventoryKey, .TouchSprintKey, ${eI.b}`;

    function JI(II, RI) {
      const sI = RI.map((RI => {
        const sI = II.ownerDocument.createElement("div");
        return sI.className = `TouchSlotProbe TouchSlot${RI}`, {
          slot: RI,
          probe: sI
        }
      }));
      II.append(...sI.map((II => {
        let {
          probe: RI
        } = II;
        return RI
      })));
      try {
        const WI = sI.map((II => {
          let {
            slot: RI,
            probe: sI
          } = II;
          return {
            slot: RI,
            face: lI(sI)
          }
        }));
        if (WI.every((II => {
            let {
              face: RI
            } = II;
            return null === RI
          }))) return null;
        const QI = [...II.querySelectorAll(":scope > .TouchKeyHit")].filter((II => II.classList.contains("BoostKey") || !RI.some((RI => II.classList.contains(`TouchSlot${RI}`))))).map(cI),
          eI = [...II.ownerDocument.querySelectorAll(zI)].map(AI);
        return function(II, RI) {
          const sI = [...RI],
            WI = [],
            QI = [];
          for (const {
              face: gI,
              slot: OI
            }
            of II) null !== gI && (sI.some((II => (0, TI.q)(gI, II, MI.e))) ? QI.push(OI) : (WI.push(OI), sI.push(gI)));
          const eI = [...WI, ...QI];
          return II.map((II => {
            let {
              slot: RI,
              face: sI
            } = II;
            return null === sI ? RI : eI.shift()
          }))
        }(WI, [...QI, ...eI].filter((II => null !== II)))
      } finally {
        for (const {
            probe: II
          }
          of sI) II.remove()
      }
    }

    function qI(II, RI) {
      const [sI, TI] = (0, WI.useState)((() => (0, gI.o)(II)));
      return (0, WI.useLayoutEffect)((() => {
        var sI;
        const WI = RI.current;
        if (!WI) return;
        const MI = (0, gI.o)(II),
          lI = () => {
            const II = JI(WI, MI);
            TI((RI => {
              const sI = null !== II && void 0 !== II ? II : RI.length === MI.length ? RI : MI;
              return sI.join() === RI.join() ? RI : sI
            }))
          };
        lI(), window.addEventListener("resize", lI);
        const AI = "undefined" === typeof ResizeObserver ? null : new ResizeObserver(lI);
        null === AI || void 0 === AI || AI.observe(null !== (sI = WI.closest(".BottomRightElements")) && void 0 !== sI ? sI : WI);
        const cI = [(0, QI.o)(eI.c, lI), (0, QI.o)(OI.c, lI), (0, QI.o)(eI.t, lI)];
        return () => {
          window.removeEventListener("resize", lI), null === AI || void 0 === AI || AI.disconnect();
          for (const II of cI) II()
        }
      }), [II, RI]), sI.length === (0, gI.o)(II).length ? sI : (0, gI.o)(II)
    }
  },
  10901: (II, RI, sI) => {
    sI.d(RI, {
      C: () => XI,
      G: () => AI,
      K: () => MI,
      N: () => cI,
      Q: () => OI,
      U: () => JI,
      W: () => TI,
      e: () => QI,
      i: () => gI,
      k: () => WI,
      o: () => qI,
      q: () => zI,
      u: () => lI,
      y: () => eI
    });
    const WI = II => ({
      left: II.left,
      top: II.top,
      right: II.right,
      bottom: II.bottom
    });

    function QI(II) {
      return {
        x: (II.left + II.right) / 2,
        y: (II.top + II.bottom) / 2
      }
    }

    function TI(II) {
      return 0 === II.length ? null : II.reduce(((II, RI) => ({
        left: Math.min(II.left, RI.left),
        top: Math.min(II.top, RI.top),
        right: Math.max(II.right, RI.right),
        bottom: Math.max(II.bottom, RI.bottom)
      })))
    }

    function eI(II, RI) {
      const sI = Math.max(0, (RI - (II.right - II.left)) / 2),
        WI = Math.max(0, (RI - (II.bottom - II.top)) / 2);
      return {
        left: II.left - sI,
        top: II.top - WI,
        right: II.right + sI,
        bottom: II.bottom + WI
      }
    }

    function gI(II, RI) {
      return RI.x >= II.left && RI.x <= II.right && RI.y >= II.top && RI.y <= II.bottom
    }

    function MI(II, RI, sI) {
      let WI = null,
        TI = 1 / 0;
      for (const {
          id: QI,
          box: eI
        }
        of RI) {
        const RI = (eI.right - eI.left) * (eI.bottom - eI.top);
        gI(eI, II) && RI < TI && (TI = RI, WI = QI)
      }
      if (null !== WI) return WI;
      let MI = 1 / 0;
      for (const {
          id: OI,
          box: lI
        }
        of RI) {
        if (!gI(eI(lI, sI), II)) continue;
        const RI = QI(lI),
          TI = Math.hypot(II.x - RI.x, II.y - RI.y);
        TI < MI && (MI = TI, WI = OI)
      }
      return WI
    }

    function OI(II, RI, sI) {
      return {
        left: sI.left,
        top: sI.top,
        right: II - sI.right,
        bottom: RI - sI.bottom
      }
    }

    function lI(II, RI, sI, WI) {
      const QI = (II, RI, sI) => Math.max(Math.min(RI, 0), Math.min(Math.max(sI, 0), II));
      return {
        x: QI(RI, WI.left - II.left, WI.right - II.right),
        y: QI(sI, WI.top - II.top, WI.bottom - II.bottom)
      }
    }

    function AI(II, RI, sI, WI, QI) {
      const TI = II.dx * WI + RI,
        eI = II.dy * QI + sI,
        gI = II => Math.max(-1, Math.min(1, II));
      return {
        dx: gI(TI / WI),
        dy: gI(eI / QI)
      }
    }

    function cI(II, RI, sI, WI) {
      return RI <= 0 || sI <= 0 ? 1 : Math.max(.05, Math.min(1, II / RI, WI / sI))
    }

    function zI(II, RI, sI) {
      return Math.min(II.right, RI.right) - Math.max(II.left, RI.left) > sI && Math.min(II.bottom, RI.bottom) - Math.max(II.top, RI.top) > sI
    }

    function JI(II, RI) {
      const sI = (II, RI, sI, WI) => RI - II > WI - sI ? sI - II > RI - WI ? WI - RI : sI - II : II < sI ? sI - II : RI > WI ? WI - RI : 0;
      return {
        x: sI(II.left, II.right, RI.left, RI.right),
        y: sI(II.top, II.bottom, RI.top, RI.bottom)
      }
    }

    function qI(II, RI, sI) {
      return zI(II, {
        left: 0,
        top: 0,
        right: RI,
        bottom: sI
      }, 0)
    }

    function XI(II, RI) {
      let {
        avoid: sI = null,
        bounds: WI = null
      } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {}, QI = 0, TI = 1 / 0;
      return II.forEach(((II, eI) => {
        const gI = RI.filter((RI => zI(II, RI, 0))).length,
          MI = null !== WI && (II.left < WI.left || II.top < WI.top || II.right > WI.right || II.bottom > WI.bottom),
          OI = gI + (sI && zI(II, sI, 0) ? 1e3 : 0) + (MI ? 1e6 : 0);
        OI < TI && (QI = eI, TI = OI)
      })), QI
    }
  },
  10894: (II, RI, sI) => {
    sI.d(RI, {
      A: () => zI,
      E: () => cI,
      G: () => AI,
      e: () => gI,
      h: () => bI,
      i: () => kI,
      k: () => EI,
      l: () => MI,
      o: () => JI,
      q: () => lI,
      u: () => SI,
      v: () => xI,
      x: () => OI
    });
    var WI = sI(10901),
      QI = sI(3888);
    const TI = {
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
        ...Object.fromEntries(QI.J.map((II => [II, "menu"])))
      },
      eI = II => QI.E.filter((RI => TI[RI] === II)),
      gI = new Set(eI("cluster")),
      MI = new Set(eI("inventory")),
      OI = II => "inventory" === II || MI.has(II),
      lI = II => {
        const RI = TI[II];
        return void 0 === RI ? [] : [RI, ...lI(RI)]
      },
      AI = II => [II, ...lI(II)],
      cI = (II, RI, sI) => "shop" === II && RI ? sI("inventory") ? ["inventory"] : sI("bag") ? [II, "bag"] : [II] : [II],
      zI = (II, RI, sI, QI) => {
        const TI = II => {
          const TI = RI[II],
            {
              x: eI,
              y: gI
            } = TI && QI(II) ? (0, WI.U)(TI, sI) : {
              x: 0,
              y: 0
            };
          return TI && {
            left: TI.left + eI,
            top: TI.top + gI,
            right: TI.right + eI,
            bottom: TI.bottom + gI
          }
        };
        return II.flatMap((II => {
          const eI = RI[II];
          if ("inventory" !== II || !eI || eI.right - eI.left <= sI.right - sI.left && eI.bottom - eI.top <= sI.bottom - sI.top) return [II];
          const [gI, MI] = [TI("shop"), TI("bag")];
          return gI && MI && !(0, WI.q)(gI, MI, 0) ? ["shop", "bag"].filter(QI) : [II]
        }))
      },
      JI = new Map([
        ["cluster", gI],
        ["inventory", MI]
      ]),
      qI = ["cluster"],
      XI = [...qI, ...QI.E.filter((II => !qI.includes(II) && !TI[II]))],
      wI = II => [II, ...eI(II).flatMap(wI)],
      EI = XI.flatMap(wI).map((II => ({
        id: II,
        label: `hudLayout:${II}`,
        ...QI.A[II],
        parent: TI[II]
      }))),
      kI = Object.fromEntries(EI.map((II => [II.id, II]))),
      bI = "data-hud-el";

    function xI(II, RI, sI, WI) {
      const QI = sI(function(II, RI) {
          return "attack" !== II || RI ? kI[II].label : "hudLayout:attackContext"
        }(II, RI)),
        TI = WI[II];
      return TI ? sI("hudLayout:slotWithKey", {
        slot: QI,
        key: TI
      }) : QI
    }

    function SI(II, RI, sI, WI) {
      return II.map((II => xI(II, RI, sI, WI))).join(", ")
    }
  },
  10908: (II, RI, sI) => {
    sI.d(RI, {
      D: () => MI,
      d: () => gI,
      g: () => TI,
      k: () => QI,
      o: () => eI,
      s: () => cI,
      w: () => OI,
      x: () => AI,
      z: () => lI
    });
    var WI = sI(3888);
    const QI = ["J", "C", "A", "P", "U", "X", "G", "Z", "D"],
      TI = {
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

    function eI(II) {
      return II ? ["X"] : ["P", "X"]
    }
    const gI = Object.freeze({
      faces: null,
      names: Object.freeze({}),
      shop: !0,
      bag: !0,
      sprint: !0,
      items: null,
      rowIcons: WI.J,
      pinnedIcons: Object.freeze({
        rightOfCamera: null,
        leftEnd: null
      })
    });

    function MI(II, RI, sI) {
      const WI = II.querySelector(".InGameUi .TouchComponentsButtons");
      if (!WI) return gI;
      const TI = {},
        eI = {};
      for (const gI of QI) {
        const II = WI.querySelector(`.TouchSlot${gI} > .TouchKey`);
        if (II) {
          var MI, OI;
          TI[gI] = II.cloneNode(!0);
          const RI = (null !== (MI = null === (OI = II.querySelector(".TouchKeyLabel")) || void 0 === OI ? void 0 : OI.textContent) && void 0 !== MI ? MI : "").split(/\s+/).filter((II => !/[\d\xd7]/.test(II))).join(" ");
          RI && (eI[gI] = RI)
        }
      }
      const lI = RI => {
          const sI = II.querySelector(`.InGameUi ${RI}`);
          return null !== sI && !sI.classList.contains("Hidden")
        },
        AI = [...II.querySelectorAll(".InGameUi .HotBarContainer.Touch .HotBarGameItemsContainer .InvenItem")].map((II => II.cloneNode(!0)));
      return {
        faces: Object.keys(TI).length > 0 ? TI : null,
        names: eI,
        shop: lI(".TouchInventoryKey.ShopKey"),
        bag: lI(".TouchInventoryKey.BagKey"),
        sprint: lI(".TouchSprintHit"),
        items: AI.length > 0 ? AI : null,
        rowIcons: RI,
        pinnedIcons: sI
      }
    }

    function OI(II, RI) {
      const {
        faces: sI
      } = II;
      return null === sI || QI.some((II => TI[II] === RI && void 0 !== sI[II]))
    }

    function lI(II, RI) {
      const sI = {};
      for (const WI of [...eI(RI), "G"]) {
        const RI = II.names[WI];
        RI && (sI[TI[WI]] = RI)
      }
      return sI
    }

    function AI(II, RI) {
      const {
        faces: sI
      } = II;
      if (null === sI) return [];
      const WI = new Set(Object.keys(sI).map((II => TI[II])));
      return eI(RI).filter((II => !WI.has(TI[II])))
    }

    function cI(II, RI) {
      II.replaceChildren(...[...RI.childNodes].map((II => II.cloneNode(!0))))
    }
  },
  10906: (II, RI, sI) => {
    sI.d(RI, {
      e: () => gI,
      h: () => lI
    });
    var WI = sI(10901),
      QI = sI(10894),
      TI = sI(3888),
      eI = sI(3958);
    const gI = 2,
      MI = new Set(["effects"]),
      OI = (II, RI, sI) => {
        const WI = (0, QI.q)(RI).includes(II) ? II : (0, QI.q)(II).includes(RI) ? RI : null;
        if (null === WI || "joystick" === WI || "chat" === WI) return !1;
        const gI = WI === II ? RI : II;
        if ("menu" === WI) return (0, eI.F)(gI, sI.hudElements[gI]);
        if ("hotbar" !== WI || !(0, QI.x)(gI)) return !0;
        if ((0, TI.P)(sI.hudElements[gI]) || (0, TI.P)(sI.hudElements.inventory)) return !1;
        return !(sI.hudLocked.includes(gI) || sI.hudLocked.includes("inventory")) || (0, TI.O)(sI.hudElements.hotbar)
      };

    function lI(II, RI, sI, lI) {
      const AI = II => (0, QI.G)(II).some((II => (0, TI.w)(sI.hudElements, II) || (0, eI.B)(II, sI, lI)));
      if (AI(II) || MI.has(II)) return [];
      const cI = II => {
          var RI, WI;
          return "bag" === II && 1 !== (null !== (RI = null === (WI = sI.hudElements.shop) || void 0 === WI ? void 0 : WI[2]) && void 0 !== RI ? RI : 1) || (0, QI.G)(II).some((II => void 0 !== sI.hudElements[II]))
        },
        zI = QI.o.get(II),
        JI = RI.filter((RI => {
          let {
            id: sI
          } = RI;
          return zI ? zI.has(sI) && !AI(sI) : sI === II
        })),
        qI = new Set;
      for (const QI of RI) QI.id === II || null !== zI && void 0 !== zI && zI.has(QI.id) || qI.has(QI.id) || AI(QI.id) || MI.has(QI.id) || JI.some((II => {
        let {
          id: RI,
          box: TI
        } = II;
        return !OI(RI, QI.id, sI) && (cI(RI) || cI(QI.id)) && (0, WI.q)(TI, QI.box, gI)
      })) && qI.add(QI.id);
      return [...qI]
    }
  },
  10673: (II, RI, sI) => {
    sI.d(RI, {
      d: () => QI,
      f: () => WI
    });
    const WI = "controllerOpenKeyboard",
      QI = "controllerKeyboardVisible"
  },
  10808: (II, RI, sI) => {
    sI.d(RI, {
      d: () => wI,
      e: () => xI,
      f: () => bI,
      h: () => kI,
      l: () => SI,
      p: () => HI
    });
    var WI = sI(421),
      QI = sI(73),
      TI = sI(1825),
      eI = sI(1468),
      gI = sI(35),
      MI = sI(43),
      OI = sI(10799);
    const lI = "quickChatPhrases",
      AI = "quickChatCustomPhrasesChanged",
      cI = {
        "quickChat:gg": "gg",
        "quickChat:hi": "hi",
        "quickChat:thanks": "thanks",
        "quickChat:gl": "gl",
        "quickChat:brb": "brb",
        "quickChat:yes": "yes",
        "quickChat:no": "no",
        "quickChat:help": "help"
      },
      zI = II => {
        if ("string" !== typeof II) return null;
        const RI = II.trim().slice(0, WI.wd).trim();
        return "" === RI || RI.startsWith("/") ? null : RI
      },
      JI = II => {
        const RI = {};
        if (!Array.isArray(II)) return RI;
        for (const sI of II) {
          if (!Array.isArray(sI)) continue;
          const II = OI.d.find((II => cI[II] === sI[0])),
            WI = zI(sI[1]);
          void 0 !== II && null !== WI && (RI[II] = WI)
        }
        return RI
      };
    let qI = JI(MI.j.getItem(lI));
    const XI = () => {
      qI = JI(MI.j.getItem(lI))
    };
    "undefined" !== typeof window && window.addEventListener("storage", (II => {
      II.key !== MI.j.userKeyToStorageKey(lI) && null !== II.key || (XI(), gI.m.QA(AI, qI))
    }));
    const wI = () => qI,
      EI = II => {
        qI = II;
        const RI = (II => OI.d.flatMap((RI => {
          const sI = II[RI];
          return void 0 === sI ? [] : [
            [cI[RI], sI]
          ]
        })))(II);
        0 === RI.length ? MI.j.removeItem(lI) : MI.j.setItem(lI, RI), gI.m.QA(AI, II)
      },
      kI = (II, RI, sI) => {
        const WI = zI(RI),
          QI = {
            ...qI
          };
        null === WI || WI === sI ? delete QI[II] : QI[II] = WI, QI[II] !== qI[II] && EI(QI)
      },
      bI = II => {
        if (void 0 !== qI[II]) {
          const RI = {
            ...qI
          };
          delete RI[II], EI(RI)
        }
      },
      xI = () => {
        Object.keys(qI).length > 0 && EI({})
      },
      SI = () => (0, TI.i)(AI, qI),
      HI = () => {
        const {
          t: II
        } = (0, eI.H)(), RI = SI();
        return (0, QI.useMemo)((() => OI.d.map((sI => {
          var WI;
          return null !== (WI = RI[sI]) && void 0 !== WI ? WI : II(sI)
        }))), [II, RI])
      }
  },
  10799: (II, RI, sI) => {
    sI.d(RI, {
      b: () => TI,
      d: () => WI,
      e: () => QI
    });
    const WI = ["quickChat:gg", "quickChat:hi", "quickChat:thanks", "quickChat:gl", "quickChat:brb", "quickChat:yes", "quickChat:no", "quickChat:help"];
    const QI = new class {
        constructor() {
          this.lastSendMs = -1 / 0
        }
        claim(II) {
          return !(II - this.lastSendMs < 2e3) && (this.lastSendMs = II, !0)
        }
        nextClaimMs() {
          return this.lastSendMs + 2e3
        }
      },
      TI = (II, RI, sI) => {
        if (!II.startsWith("/")) return [];
        const WI = [];
        for (let QI = RI.length - 1; QI >= 0 && WI.length < sI; QI--) {
          const sI = RI[QI].trim();
          sI.startsWith(II) && sI !== II && !WI.includes(sI) && WI.push(sI)
        }
        return WI
      }
  },
  10886: (II, RI, sI) => {
    sI.d(RI, {
      c: () => gI,
      d: () => MI
    });
    var WI = sI(30),
      QI = sI(1686),
      TI = sI(117);
    const eI = {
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

    function gI() {
      return (0, TI.isMobile)() && "function" === typeof navigator.vibrate
    }
    const MI = new class {
      constructor(II) {
        this.deps = II, this.lastAt = new Map, this.lastAnyAt = -1 / 0, this.playingUntil = -1 / 0, this.playingPriority = 0
      }
      play(II, RI) {
        var sI;
        if (!this.deps.enabled()) return;
        const WI = eI[II],
          QI = null !== RI && void 0 !== RI ? RI : WI.pattern;
        if (null === QI) return void console.warn("No vibration pattern for", II);
        const TI = this.deps.now();
        TI - this.lastAnyAt < 40 && WI.priority < this.playingPriority || TI - (null !== (sI = this.lastAt.get(II)) && void 0 !== sI ? sI : -1 / 0) < WI.minGapMs || TI < this.playingUntil && WI.priority < this.playingPriority || (this.lastAt.set(II, TI), this.lastAnyAt = TI, this.playingUntil = TI + QI.reduce(((II, RI) => II + RI), 0), this.playingPriority = WI.priority, this.deps.vibrate(QI))
      }
    }({
      vibrate: II => {
        navigator.vibrate([...II])
      },
      now: () => performance.now(),
      enabled: () => gI() && WI.b.get("isTouchScreen") && WI.b.get("clientEscMenuOptions").vibration && !(0, QI.e)()
    })
  },
  10878: (II, RI, sI) => {
    sI.d(RI, {
      d: () => QI,
      f: () => eI,
      j: () => gI,
      k: () => MI
    });
    var WI = sI(35);
    const QI = "touchSprintChanged";
    let TI = !0;

    function eI() {
      return TI
    }

    function gI(II) {
      II !== TI && (TI = II, WI.m.QA(QI, II))
    }

    function MI(II, RI) {
      return null !== II && null !== RI && II > RI
    }
  },
  10795: (II, RI, sI) => {
    function WI(II, RI) {
      return !II.hidden && (RI || !II.isRewardedAd)
    }

    function QI(II) {
      return "object" === typeof II ? II.option : II
    }

    function TI(II, RI) {
      var sI;
      if ("dropdown" === (null === (sI = II.userInput) || void 0 === sI ? void 0 : sI.type) && "object" === typeof II.userInput.dropdownOptions[0]) {
        for (const sI of II.userInput.dropdownOptions)
          if (QI(sI) === RI) return "object" === typeof sI ? sI.cost : II.cost;
        console.error("Didn't find matching option for dropdown item. Item:", II, "input:", RI)
      }
      return II.cost
    }

    function eI(II, RI, sI) {
      var WI;
      const QI = null !== (WI = sI.excludedPlayers) && void 0 !== WI ? WI : [RI];
      return II.filter((II => !QI.includes(II)))
    }
    sI.d(RI, {
      d: () => TI,
      e: () => QI,
      h: () => eI,
      j: () => WI
    })
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);