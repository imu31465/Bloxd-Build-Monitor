export const id = 180;
export const ids = [180];
export const modules = {
  10218: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      e: () => QJ,
      f: () => kJ
    });
    var eJ = cJ(45),
      sJ = cJ(18),
      nJ = cJ(3608),
      WJ = cJ(4731),
      PJ = cJ(10223);
    const xJ = 6,
      FJ = 4,
      iJ = ["HudMove-inventory", "HudLocked-inventory"];

    function hJ(JJ) {
      let {
        left: ZJ,
        right: cJ,
        height: eJ,
        rowTop: sJ,
        besideBottom: nJ,
        obstacles: WJ
      } = JJ;
      const PJ = WJ.filter((JJ => JJ.left < cJ + xJ && JJ.right > ZJ - xJ));
      let iJ = nJ;
      for (let xJ = 0; xJ <= PJ.length; xJ++) {
        const JJ = PJ.filter((JJ => JJ.top < iJ + FJ && JJ.bottom > iJ - eJ - FJ));
        if (0 === JJ.length) break;
        iJ = Math.min(...JJ.map((JJ => JJ.top))) - FJ
      }
      return iJ === nJ ? null : Math.ceil(sJ - iJ)
    }

    function SJ(JJ) {
      return Array.from(JJ.children).filter((JJ => !JJ.classList.contains("HotBarRow")))
    }

    function RJ(JJ) {
      return function(JJ) {
        const ZJ = [],
          cJ = (JJ, eJ) => {
            const sJ = JJ.getBoundingClientRect();
            if (sJ.width > 0 && sJ.height > 0) ZJ.push(JJ);
            else if (eJ < 2)
              for (const ZJ of Array.from(JJ.children)) cJ(ZJ, eJ + 1)
          };
        for (const eJ of JJ) cJ(eJ, 0);
        return ZJ
      }(SJ(JJ).flatMap((JJ => JJ.classList.contains("AuraBarWrapper") ? [] : JJ.classList.contains("BottomScreenStatBarList") ? Array.from(JJ.children) : [JJ]))).filter((JJ => !JJ.matches(CJ)))
    }
    const CJ = "[data-over-keys]",
      tJ = 8;

    function gJ(JJ, ZJ, cJ) {
      const eJ = (JJ.top + JJ.bottom) / 2;
      let sJ = JJ.bottom;
      for (let WJ = 0; WJ <= ZJ.length; WJ++) {
        const cJ = sJ - (JJ.bottom - JJ.top),
          nJ = ZJ.filter((ZJ => ZJ.left < JJ.right && ZJ.right > JJ.left && ZJ.top < sJ + tJ && ZJ.bottom > cJ));
        if (0 === nJ.length) break;
        const WJ = Math.min(...nJ.map((JJ => JJ.top)));
        if (WJ < eJ) return 0;
        sJ = WJ - tJ
      }
      const nJ = Math.ceil(JJ.bottom - sJ);
      return JJ.top - nJ < cJ ? 0 : nJ
    }

    function pJ(JJ, ZJ) {
      var cJ;
      const eJ = null === (cJ = JJ.querySelector(":scope > .AuraBarWrapper")) || void 0 === cJ ? void 0 : cJ.getBoundingClientRect();
      return (eJ && eJ.height > 0 ? eJ.top : ZJ) - FJ
    }
    const qJ = ".BottomScreenMessage, [role='status']";

    function jJ(JJ, ZJ, cJ, eJ, sJ) {
      const nJ = JJ => JJ.map((JJ => JJ.getBoundingClientRect())),
        WJ = hJ({
          ...cJ,
          obstacles: nJ(cJ.obstacles.filter((JJ => !JJ.matches(qJ))))
        }),
        PJ = ZJ.ownerDocument.defaultView,
        xJ = `${null===PJ||void 0===PJ?void 0:PJ.innerWidth}x${null===PJ||void 0===PJ?void 0:PJ.innerHeight}:${eJ}:${Math.round(cJ.rowTop)}`,
        FJ = JJ.get(ZJ),
        iJ = (null === FJ || void 0 === FJ ? void 0 : FJ.at) === xJ ? (SJ = FJ.rise, RJ = WJ, null === SJ ? RJ : null === RJ ? SJ : Math.max(SJ, RJ)) : WJ;
      var SJ, RJ;
      const CJ = hJ({
        ...cJ,
        besideBottom: null === iJ ? cJ.besideBottom : cJ.rowTop - iJ,
        obstacles: nJ(cJ.obstacles)
      });
      return sJ && JJ.set(ZJ, {
        at: xJ,
        rise: iJ
      }), null !== CJ && void 0 !== CJ ? CJ : iJ
    }

    function IJ(JJ, ZJ, cJ, eJ) {
      JJ.classList.toggle(ZJ, null !== eJ), null === eJ ? JJ.style.removeProperty(cJ) : JJ.style.setProperty(cJ, `${eJ}px`)
    }
    const wJ = new WeakMap,
      LJ = new WeakMap,
      AJ = "(orientation: portrait) and (max-width: 600px)";

    function bJ(JJ, ZJ) {
      const cJ = JJ.getBoundingClientRect();
      if (0 === cJ.width) return null;
      const eJ = [cJ, ...Array.from(JJ.children).filter((JJ => !(JJ => ZJ.contains(JJ.classList.contains("ShopKey") ? "HudMove-shop" : "HudMove-bag"))(JJ))).map((JJ => JJ.getBoundingClientRect())).filter((JJ => JJ.width > 0))];
      return {
        left: Math.min(...eJ.map((JJ => JJ.left))),
        top: Math.min(...eJ.map((JJ => JJ.top))),
        right: Math.max(...eJ.map((JJ => JJ.right))),
        bottom: Math.max(...eJ.map((JJ => JJ.bottom)))
      }
    }

    function EJ(JJ) {
      let {
        slotsLeft: ZJ,
        slotsRight: cJ,
        width: eJ,
        zoneRight: sJ
      } = JJ;
      const nJ = Math.max(0, Math.floor(cJ - ZJ - eJ));
      return null === sJ ? 0 : Math.min(nJ, Math.max(0, Math.ceil(sJ + xJ - ZJ)))
    }

    function HJ(JJ) {
      var ZJ;
      const cJ = JJ.getBoundingClientRect();
      if (0 === cJ.width) return null;
      const eJ = null === (ZJ = JJ.parentElement) || void 0 === ZJ ? void 0 : ZJ.getBoundingClientRect();
      return eJ && eJ.width > 0 ? Math.min(cJ.right, eJ.left + eJ.width * aJ) : cJ.right
    }
    const aJ = .35,
      vJ = new WeakMap,
      zJ = new WeakMap;

    function QJ(JJ) {
      VJ(JJ) && VJ(JJ),
        function(JJ) {
          var ZJ, cJ;
          const eJ = JJ.documentElement.classList;
          if (!eJ.contains("TouchHotbar") || !eJ.contains("TouchHotbarKeysAbove") || iJ.some((JJ => eJ.contains(JJ))) || !1 !== (null === (ZJ = JJ.defaultView) || void 0 === ZJ || null === (cJ = ZJ.matchMedia) || void 0 === cJ ? void 0 : cJ.call(ZJ, AJ).matches)) return;
          const sJ = JJ.querySelector(".HotBarContainer.Touch.KeysAbove .TouchInventoryKeys"),
            nJ = null === sJ || void 0 === sJ ? void 0 : sJ.closest(".BottomMiddleElements"),
            WJ = null === sJ || void 0 === sJ ? void 0 : sJ.parentElement;
          if (!sJ || !nJ || !WJ || nJ.classList.contains("TouchInventoryOpen") || sJ.querySelector("[data-pressing]")) return;
          const PJ = bJ(sJ, eJ),
            xJ = WJ.getBoundingClientRect().top,
            FJ = PJ && jJ(wJ, nJ, {
              left: PJ.left,
              right: PJ.right,
              height: PJ.bottom - PJ.top,
              rowTop: xJ,
              besideBottom: pJ(nJ, xJ),
              obstacles: RJ(nJ).filter((JJ => !JJ.classList.contains("BottomScreenMessage")))
            }, `${Math.round(PJ.left)}:${Math.round(PJ.right-PJ.left)}x${Math.round(PJ.bottom-PJ.top)}`, !0);
          LJ.has(nJ) && LJ.get(nJ) === FJ || (IJ(nJ, "KeysAboveUp", "--touch-keys-above-rise", FJ), LJ.set(nJ, FJ))
        }(JJ),
        function(JJ) {
          const ZJ = JJ.querySelector(".BottomMiddleElements"),
            cJ = ZJ ? Array.from(ZJ.querySelectorAll(CJ)) : [];
          if (0 === cJ.length || JJ.querySelector(".HotBarContainer.Touch .TouchInventoryKey[data-pressing]")) return;
          const eJ = Array.from(JJ.querySelectorAll(".HotBarContainer.Touch .TouchInventoryKey")).map(PJ.b).filter((JJ => null !== JJ));
          for (const sJ of cJ) {
            const JJ = sJ.getBoundingClientRect(),
              ZJ = parseFloat(sJ.style.getPropertyValue("--over-keys-lift")) || 0,
              cJ = JJ.width > 0 ? gJ({
                left: JJ.left,
                top: JJ.top + ZJ,
                right: JJ.right,
                bottom: JJ.bottom + ZJ
              }, eJ, 0) : 0;
            cJ !== ZJ && (0 === cJ ? sJ.style.removeProperty("--over-keys-lift") : sJ.style.setProperty("--over-keys-lift", `${cJ}px`))
          }
        }(JJ)
    }

    function VJ(JJ) {
      var ZJ, cJ, eJ, sJ;
      const nJ = JJ.documentElement.classList;
      if (!nJ.contains("TouchHotbar") || nJ.contains("TouchHotbarKeysAbove") || iJ.some((JJ => nJ.contains(JJ))) || null === (ZJ = JJ.defaultView) || void 0 === ZJ || null === (cJ = ZJ.matchMedia) || void 0 === cJ || !cJ.call(ZJ, GJ).matches) return !1;
      const WJ = JJ.querySelector(".HotBarContainer.Touch .TouchInventoryKey.ShopKey"),
        PJ = null === WJ || void 0 === WJ ? void 0 : WJ.parentElement,
        xJ = null === WJ || void 0 === WJ ? void 0 : WJ.closest(".BottomMiddleElements"),
        FJ = null === xJ || void 0 === xJ ? void 0 : xJ.querySelector(".HotBarContainer.Touch .HotBarGameItemsContainer");
      if (!WJ || !PJ || !xJ || !FJ || xJ.classList.contains("TouchInventoryOpen")) return !1;
      const hJ = WJ.getBoundingClientRect();
      if (0 === hJ.width) return !1;
      const SJ = JJ.querySelector(".JoystickZone"),
        CJ = FJ.getBoundingClientRect(),
        tJ = PJ.getBoundingClientRect().top,
        gJ = EJ({
          slotsLeft: CJ.left,
          slotsRight: CJ.right,
          width: hJ.width,
          zoneRight: SJ ? HJ(SJ) : null
        }),
        qJ = vJ.get(xJ),
        wJ = CJ.left + gJ,
        LJ = {
          shift: gJ,
          rise: jJ(zJ, xJ, {
            left: wJ,
            right: wJ + hJ.width,
            height: hJ.height,
            rowTop: tJ,
            besideBottom: pJ(xJ, tJ),
            obstacles: RJ(xJ)
          }, `${gJ}:${Math.round(hJ.width)}`, (null !== (eJ = null === qJ || void 0 === qJ ? void 0 : qJ.shift) && void 0 !== eJ ? eJ : 0) === gJ)
        };
      return (null === qJ || void 0 === qJ ? void 0 : qJ.shift) !== LJ.shift && xJ.style.setProperty("--touch-shop-above-shift", `${LJ.shift}px`), (null === qJ || void 0 === qJ ? void 0 : qJ.rise) !== LJ.rise && IJ(xJ, "ShopAboveUp", "--touch-shop-above-rise", LJ.rise), vJ.set(xJ, LJ), (null !== (sJ = null === qJ || void 0 === qJ ? void 0 : qJ.shift) && void 0 !== sJ ? sJ : 0) !== LJ.shift
    }
    const GJ = "(orientation: landscape) and (max-height: 500px)";

    function kJ(JJ, ZJ, cJ) {
      (0, eJ.useLayoutEffect)((() => {
        var ZJ;
        const eJ = null === (ZJ = JJ.current) || void 0 === ZJ ? void 0 : ZJ.closest(".BottomMiddleElements");
        if (!eJ || cJ) return;
        const PJ = new ResizeObserver((() => {
            hJ(!1)
          })),
          xJ = () => {
            PJ.disconnect();
            const JJ = document.querySelector(".JoystickZone");
            for (const ZJ of [JJ, eJ, eJ.querySelector(".HotBarGameItemsContainer"), ...RJ(eJ), ...eJ.querySelectorAll(CJ)]) ZJ && PJ.observe(ZJ)
          };
        let FJ = null,
          iJ = !1;
        const hJ = JJ => {
            iJ ||= JJ, FJ ??= requestAnimationFrame((() => {
              FJ = null, iJ && (iJ = !1, xJ()), QJ(document)
            }))
          },
          tJ = new MutationObserver((() => {
            hJ(!0)
          }));
        tJ.observe(eJ, {
          childList: !0
        });
        for (const JJ of SJ(eJ)) tJ.observe(JJ, {
          childList: !0,
          subtree: !0
        });
        QJ(document), xJ();
        const gJ = () => {
            hJ(!0)
          },
          pJ = [(0, sJ.k)(nJ.f, gJ), (0, sJ.k)(WJ.d, gJ)],
          qJ = new MutationObserver((() => {
            hJ(!1)
          }));
        return JJ.current && qJ.observe(JJ.current, {
          attributes: !0,
          attributeFilter: ["data-pressing"],
          subtree: !0
        }), () => {
          qJ.disconnect(), null !== FJ && cancelAnimationFrame(FJ), PJ.disconnect(), tJ.disconnect();
          for (const JJ of pJ) JJ()
        }
      }), [JJ, ZJ, cJ])
    }
  },
  10223: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      b: () => hJ,
      f: () => gJ
    });
    var eJ = cJ(45),
      sJ = cJ(18),
      nJ = cJ(10203),
      WJ = cJ(3608),
      PJ = cJ(10214),
      xJ = cJ(10206),
      FJ = cJ(4731);

    function iJ(JJ) {
      const ZJ = JJ.getBoundingClientRect();
      return ZJ.width > 0 && ZJ.height > 0 ? (0, nJ.i)(ZJ) : null
    }

    function hJ(JJ) {
      const ZJ = JJ.ownerDocument.documentElement.classList,
        cJ = JJ.classList.contains("ShopKey") ? "HudHide-shop" : JJ.classList.contains("BagKey") ? "HudHide-bag" : null;
      return null !== cJ && (ZJ.contains(cJ) || ZJ.contains("HudHide-inventory")) ? null : iJ(JJ)
    }

    function SJ(JJ) {
      const ZJ = iJ(JJ),
        cJ = JJ.firstElementChild;
      if (null === ZJ) return null;
      const {
        x: eJ,
        y: sJ
      } = (0, nJ.d)(ZJ), WJ = cJ.offsetWidth / 2, PJ = cJ.offsetHeight / 2;
      return {
        left: eJ - WJ,
        top: sJ - PJ,
        right: eJ + WJ,
        bottom: sJ + PJ
      }
    }

    function RJ(JJ, ZJ) {
      const cJ = JJ.ownerDocument.createElement("div");
      cJ.className = `TouchSlotProbe TouchSlot${ZJ}`, JJ.append(cJ);
      const eJ = iJ(cJ);
      return cJ.remove(), eJ
    }
    const CJ = `.TouchInventoryKey, .TouchSprintKey, ${WJ.c}`;

    function tJ(JJ, ZJ) {
      const cJ = ZJ.map((ZJ => ({
        slot: ZJ,
        face: RJ(JJ, ZJ)
      })));
      if (cJ.every((JJ => {
          let {
            face: ZJ
          } = JJ;
          return null === ZJ
        }))) return null;
      return function(JJ, ZJ) {
        const cJ = [...ZJ],
          eJ = [],
          sJ = [];
        for (const {
            face: PJ,
            slot: FJ
          }
          of JJ) null !== PJ && (cJ.some((JJ => (0, nJ.n)(PJ, JJ, xJ.c))) ? sJ.push(FJ) : (eJ.push(FJ), cJ.push(PJ)));
        const WJ = [...eJ, ...sJ];
        return JJ.map((JJ => {
          let {
            slot: ZJ,
            face: cJ
          } = JJ;
          return null === cJ ? ZJ : WJ.shift()
        }))
      }(cJ, [...[...JJ.querySelectorAll(":scope > .TouchKeyHit")].filter((JJ => JJ.classList.contains("BoostKey") || !ZJ.some((ZJ => JJ.classList.contains(`TouchSlot${ZJ}`))))).map(SJ), ...[...JJ.ownerDocument.querySelectorAll(CJ)].map(hJ)].filter((JJ => null !== JJ)))
    }

    function gJ(JJ, ZJ) {
      const [cJ, nJ] = (0, eJ.useState)((() => (0, PJ.j)(JJ)));
      return (0, eJ.useLayoutEffect)((() => {
        var cJ;
        const eJ = ZJ.current;
        if (!eJ) return;
        const xJ = (0, PJ.j)(JJ),
          iJ = () => {
            const JJ = tJ(eJ, xJ);
            nJ((ZJ => {
              const cJ = null !== JJ && void 0 !== JJ ? JJ : ZJ.length === xJ.length ? ZJ : xJ;
              return cJ.join() === ZJ.join() ? ZJ : cJ
            }))
          };
        iJ(), window.addEventListener("resize", iJ);
        const hJ = "undefined" === typeof ResizeObserver ? null : new ResizeObserver(iJ);
        null === hJ || void 0 === hJ || hJ.observe(null !== (cJ = eJ.closest(".BottomRightElements")) && void 0 !== cJ ? cJ : eJ);
        const SJ = [(0, sJ.k)(WJ.f, iJ), (0, sJ.k)(FJ.d, iJ), (0, sJ.k)(WJ.s, iJ)];
        return () => {
          window.removeEventListener("resize", iJ), null === hJ || void 0 === hJ || hJ.disconnect();
          for (const JJ of SJ) JJ()
        }
      }), [JJ, ZJ]), cJ.length === (0, PJ.j)(JJ).length ? cJ : (0, PJ.j)(JJ)
    }
  },
  10203: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      A: () => FJ,
      C: () => CJ,
      D: () => nJ,
      d: () => sJ,
      e: () => PJ,
      i: () => eJ,
      j: () => tJ,
      n: () => RJ,
      o: () => iJ,
      p: () => WJ,
      q: () => gJ,
      r: () => hJ,
      t: () => xJ,
      x: () => SJ
    });
    const eJ = JJ => ({
      left: JJ.left,
      top: JJ.top,
      right: JJ.right,
      bottom: JJ.bottom
    });

    function sJ(JJ) {
      return {
        x: (JJ.left + JJ.right) / 2,
        y: (JJ.top + JJ.bottom) / 2
      }
    }

    function nJ(JJ) {
      return 0 === JJ.length ? null : JJ.reduce(((JJ, ZJ) => ({
        left: Math.min(JJ.left, ZJ.left),
        top: Math.min(JJ.top, ZJ.top),
        right: Math.max(JJ.right, ZJ.right),
        bottom: Math.max(JJ.bottom, ZJ.bottom)
      })))
    }

    function WJ(JJ, ZJ) {
      const cJ = Math.max(0, (ZJ - (JJ.right - JJ.left)) / 2),
        eJ = Math.max(0, (ZJ - (JJ.bottom - JJ.top)) / 2);
      return {
        left: JJ.left - cJ,
        top: JJ.top - eJ,
        right: JJ.right + cJ,
        bottom: JJ.bottom + eJ
      }
    }

    function PJ(JJ, ZJ) {
      return ZJ.x >= JJ.left && ZJ.x <= JJ.right && ZJ.y >= JJ.top && ZJ.y <= JJ.bottom
    }

    function xJ(JJ, ZJ, cJ) {
      let eJ = null,
        nJ = 1 / 0;
      for (const {
          id: sJ,
          box: WJ
        }
        of ZJ) {
        const ZJ = (WJ.right - WJ.left) * (WJ.bottom - WJ.top);
        PJ(WJ, JJ) && ZJ < nJ && (nJ = ZJ, eJ = sJ)
      }
      if (null !== eJ) return eJ;
      let xJ = 1 / 0;
      for (const {
          id: FJ,
          box: iJ
        }
        of ZJ) {
        if (!PJ(WJ(iJ, cJ), JJ)) continue;
        const ZJ = sJ(iJ),
          nJ = Math.hypot(JJ.x - ZJ.x, JJ.y - ZJ.y);
        nJ < xJ && (xJ = nJ, eJ = FJ)
      }
      return eJ
    }

    function FJ(JJ, ZJ, cJ) {
      return {
        left: cJ.left,
        top: cJ.top,
        right: JJ - cJ.right,
        bottom: ZJ - cJ.bottom
      }
    }

    function iJ(JJ, ZJ, cJ, eJ) {
      const sJ = (JJ, ZJ, cJ) => Math.max(Math.min(ZJ, 0), Math.min(Math.max(cJ, 0), JJ));
      return {
        x: sJ(ZJ, eJ.left - JJ.left, eJ.right - JJ.right),
        y: sJ(cJ, eJ.top - JJ.top, eJ.bottom - JJ.bottom)
      }
    }

    function hJ(JJ, ZJ, cJ, eJ, sJ) {
      const nJ = JJ.dx * eJ + ZJ,
        WJ = JJ.dy * sJ + cJ,
        PJ = JJ => Math.max(-1, Math.min(1, JJ));
      return {
        dx: PJ(nJ / eJ),
        dy: PJ(WJ / sJ)
      }
    }

    function SJ(JJ, ZJ, cJ, eJ) {
      return ZJ <= 0 || cJ <= 0 ? 1 : Math.max(.05, Math.min(1, JJ / ZJ, eJ / cJ))
    }

    function RJ(JJ, ZJ, cJ) {
      return Math.min(JJ.right, ZJ.right) - Math.max(JJ.left, ZJ.left) > cJ && Math.min(JJ.bottom, ZJ.bottom) - Math.max(JJ.top, ZJ.top) > cJ
    }

    function CJ(JJ, ZJ) {
      const cJ = (JJ, ZJ, cJ, eJ) => ZJ - JJ > eJ - cJ ? cJ - JJ > ZJ - eJ ? eJ - ZJ : cJ - JJ : JJ < cJ ? cJ - JJ : ZJ > eJ ? eJ - ZJ : 0;
      return {
        x: cJ(JJ.left, JJ.right, ZJ.left, ZJ.right),
        y: cJ(JJ.top, JJ.bottom, ZJ.top, ZJ.bottom)
      }
    }

    function tJ(JJ, ZJ, cJ) {
      return RJ(JJ, {
        left: 0,
        top: 0,
        right: ZJ,
        bottom: cJ
      }, 0)
    }

    function gJ(JJ, ZJ) {
      let {
        avoid: cJ = null,
        bounds: eJ = null
      } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {}, sJ = 0, nJ = 1 / 0;
      return JJ.forEach(((JJ, WJ) => {
        const PJ = ZJ.filter((ZJ => RJ(JJ, ZJ, 0))).length,
          xJ = null !== eJ && (JJ.left < eJ.left || JJ.top < eJ.top || JJ.right > eJ.right || JJ.bottom > eJ.bottom),
          FJ = PJ + (cJ && RJ(JJ, cJ, 0) ? 1e3 : 0) + (xJ ? 1e6 : 0);
        FJ < nJ && (sJ = WJ, nJ = FJ)
      })), sJ
    }
  },
  10197: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      B: () => wJ,
      D: () => FJ,
      F: () => RJ,
      H: () => SJ,
      J: () => hJ,
      c: () => PJ,
      f: () => IJ,
      i: () => jJ,
      m: () => qJ,
      o: () => xJ,
      q: () => CJ,
      t: () => iJ,
      x: () => LJ
    });
    var eJ = cJ(10203),
      sJ = cJ(3522);
    const nJ = {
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
        ...Object.fromEntries(sJ.N.map((JJ => [JJ, "menu"])))
      },
      WJ = JJ => sJ.E.filter((ZJ => nJ[ZJ] === JJ)),
      PJ = new Set(WJ("cluster")),
      xJ = new Set(WJ("inventory")),
      FJ = JJ => "inventory" === JJ || xJ.has(JJ),
      iJ = JJ => {
        const ZJ = nJ[JJ];
        return void 0 === ZJ ? [] : [ZJ, ...iJ(ZJ)]
      },
      hJ = JJ => [JJ, ...iJ(JJ)],
      SJ = (JJ, ZJ, cJ) => "shop" === JJ && ZJ ? cJ("inventory") ? ["inventory"] : cJ("bag") ? [JJ, "bag"] : [JJ] : [JJ],
      RJ = (JJ, ZJ, cJ, sJ) => {
        const nJ = JJ => {
          const nJ = ZJ[JJ],
            {
              x: WJ,
              y: PJ
            } = nJ && sJ(JJ) ? (0, eJ.C)(nJ, cJ) : {
              x: 0,
              y: 0
            };
          return nJ && {
            left: nJ.left + WJ,
            top: nJ.top + PJ,
            right: nJ.right + WJ,
            bottom: nJ.bottom + PJ
          }
        };
        return JJ.flatMap((JJ => {
          const WJ = ZJ[JJ];
          if ("inventory" !== JJ || !WJ || WJ.right - WJ.left <= cJ.right - cJ.left && WJ.bottom - WJ.top <= cJ.bottom - cJ.top) return [JJ];
          const [PJ, xJ] = [nJ("shop"), nJ("bag")];
          return PJ && xJ && !(0, eJ.n)(PJ, xJ, 0) ? ["shop", "bag"].filter(sJ) : [JJ]
        }))
      },
      CJ = new Map([
        ["cluster", PJ],
        ["inventory", xJ]
      ]),
      tJ = ["cluster"],
      gJ = [...tJ, ...sJ.E.filter((JJ => !tJ.includes(JJ) && !nJ[JJ]))],
      pJ = JJ => [JJ, ...WJ(JJ).flatMap(pJ)],
      qJ = gJ.flatMap(pJ).map((JJ => ({
        id: JJ,
        label: `hudLayout:${JJ}`,
        ...sJ.B[JJ],
        parent: nJ[JJ]
      }))),
      jJ = Object.fromEntries(qJ.map((JJ => [JJ.id, JJ]))),
      IJ = "data-hud-el";

    function wJ(JJ, ZJ, cJ, eJ) {
      const sJ = cJ(function(JJ, ZJ) {
          return "attack" !== JJ || ZJ ? jJ[JJ].label : "hudLayout:attackContext"
        }(JJ, ZJ)),
        nJ = eJ[JJ];
      return nJ ? cJ("hudLayout:slotWithKey", {
        slot: sJ,
        key: nJ
      }) : sJ
    }

    function LJ(JJ, ZJ, cJ, eJ) {
      return JJ.map((JJ => wJ(JJ, ZJ, cJ, eJ))).join(", ")
    }
  },
  10214: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      c: () => PJ,
      f: () => nJ,
      g: () => sJ,
      j: () => WJ,
      m: () => SJ,
      n: () => FJ,
      o: () => hJ,
      p: () => iJ,
      s: () => xJ
    });
    var eJ = cJ(3522);
    const sJ = ["J", "C", "A", "P", "U", "X", "G", "Z", "D"],
      nJ = {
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

    function WJ(JJ) {
      return JJ ? ["X"] : ["P", "X"]
    }
    const PJ = Object.freeze({
      faces: null,
      names: Object.freeze({}),
      shop: !0,
      bag: !0,
      sprint: !0,
      items: null,
      rowIcons: eJ.N,
      pinnedIcons: Object.freeze({
        rightOfCamera: null,
        leftEnd: null
      })
    });

    function xJ(JJ, ZJ, cJ) {
      const eJ = JJ.querySelector(".InGameUi .TouchComponentsButtons");
      if (!eJ) return PJ;
      const nJ = {},
        WJ = {};
      for (const PJ of sJ) {
        const JJ = eJ.querySelector(`.TouchSlot${PJ} > .TouchKey`);
        if (JJ) {
          var xJ, FJ;
          nJ[PJ] = JJ.cloneNode(!0);
          const ZJ = (null !== (xJ = null === (FJ = JJ.querySelector(".TouchKeyLabel")) || void 0 === FJ ? void 0 : FJ.textContent) && void 0 !== xJ ? xJ : "").split(/\s+/).filter((JJ => !/[\d\xd7]/.test(JJ))).join(" ");
          ZJ && (WJ[PJ] = ZJ)
        }
      }
      const iJ = ZJ => {
          const cJ = JJ.querySelector(`.InGameUi ${ZJ}`);
          return null !== cJ && !cJ.classList.contains("Hidden")
        },
        hJ = [...JJ.querySelectorAll(".InGameUi .HotBarContainer.Touch .HotBarGameItemsContainer .InvenItem")].map((JJ => JJ.cloneNode(!0)));
      return {
        faces: Object.keys(nJ).length > 0 ? nJ : null,
        names: WJ,
        shop: iJ(".TouchInventoryKey.ShopKey"),
        bag: iJ(".TouchInventoryKey.BagKey"),
        sprint: iJ(".TouchSprintHit"),
        items: hJ.length > 0 ? hJ : null,
        rowIcons: ZJ,
        pinnedIcons: cJ
      }
    }

    function FJ(JJ, ZJ) {
      const {
        faces: cJ
      } = JJ;
      return null === cJ || sJ.some((JJ => nJ[JJ] === ZJ && void 0 !== cJ[JJ]))
    }

    function iJ(JJ, ZJ) {
      const cJ = {};
      for (const eJ of [...WJ(ZJ), "G"]) {
        const ZJ = JJ.names[eJ];
        ZJ && (cJ[nJ[eJ]] = ZJ)
      }
      return cJ
    }

    function hJ(JJ, ZJ) {
      const {
        faces: cJ
      } = JJ;
      if (null === cJ) return [];
      const eJ = new Set(Object.keys(cJ).map((JJ => nJ[JJ])));
      return WJ(ZJ).filter((JJ => !eJ.has(nJ[JJ])))
    }

    function SJ(JJ, ZJ) {
      JJ.replaceChildren(...[...ZJ.childNodes].map((JJ => JJ.cloneNode(!0))))
    }
  },
  10206: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      c: () => PJ,
      f: () => iJ
    });
    var eJ = cJ(10203),
      sJ = cJ(10197),
      nJ = cJ(3522),
      WJ = cJ(3586);
    const PJ = 2,
      xJ = new Set(["effects"]),
      FJ = (JJ, ZJ, cJ) => {
        const eJ = (0, sJ.t)(ZJ).includes(JJ) ? JJ : (0, sJ.t)(JJ).includes(ZJ) ? ZJ : null;
        if (null === eJ || "joystick" === eJ || "chat" === eJ) return !1;
        const PJ = eJ === JJ ? ZJ : JJ;
        if ("menu" === eJ) return (0, WJ.D)(PJ, cJ.hudElements[PJ]);
        if ("hotbar" !== eJ || !(0, sJ.D)(PJ)) return !0;
        if ((0, nJ.T)(cJ.hudElements[PJ]) || (0, nJ.T)(cJ.hudElements.inventory)) return !1;
        return !(cJ.hudLocked.includes(PJ) || cJ.hudLocked.includes("inventory")) || (0, nJ.R)(cJ.hudElements.hotbar)
      };

    function iJ(JJ, ZJ, cJ, iJ) {
      const hJ = JJ => (0, sJ.J)(JJ).some((JJ => (0, nJ.y)(cJ.hudElements, JJ) || (0, WJ.z)(JJ, cJ, iJ)));
      if (hJ(JJ) || xJ.has(JJ)) return [];
      const SJ = JJ => {
          var ZJ, eJ;
          return "bag" === JJ && 1 !== (null !== (ZJ = null === (eJ = cJ.hudElements.shop) || void 0 === eJ ? void 0 : eJ[2]) && void 0 !== ZJ ? ZJ : 1) || (0, sJ.J)(JJ).some((JJ => void 0 !== cJ.hudElements[JJ]))
        },
        RJ = sJ.q.get(JJ),
        CJ = ZJ.filter((ZJ => {
          let {
            id: cJ
          } = ZJ;
          return RJ ? RJ.has(cJ) && !hJ(cJ) : cJ === JJ
        })),
        tJ = new Set;
      for (const sJ of ZJ) sJ.id === JJ || null !== RJ && void 0 !== RJ && RJ.has(sJ.id) || tJ.has(sJ.id) || hJ(sJ.id) || xJ.has(sJ.id) || CJ.some((JJ => {
        let {
          id: ZJ,
          box: nJ
        } = JJ;
        return !FJ(ZJ, sJ.id, cJ) && (SJ(ZJ) || SJ(sJ.id)) && (0, eJ.n)(nJ, sJ.box, PJ)
      })) && tJ.add(sJ.id);
      return [...tJ]
    }
  },
  9969: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      c: () => sJ,
      f: () => eJ
    });
    const eJ = "controllerOpenKeyboard",
      sJ = "controllerKeyboardVisible"
  },
  10080: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      d: () => pJ,
      g: () => wJ,
      h: () => IJ,
      k: () => jJ,
      m: () => LJ,
      o: () => AJ
    });
    var eJ = cJ(378),
      sJ = cJ(45),
      nJ = cJ(1532),
      WJ = cJ(1201),
      PJ = cJ(18),
      xJ = cJ(31),
      FJ = cJ(10075);
    const iJ = "quickChatPhrases",
      hJ = "quickChatCustomPhrasesChanged",
      SJ = {
        "quickChat:gg": "gg",
        "quickChat:hi": "hi",
        "quickChat:thanks": "thanks",
        "quickChat:gl": "gl",
        "quickChat:brb": "brb",
        "quickChat:yes": "yes",
        "quickChat:no": "no",
        "quickChat:help": "help"
      },
      RJ = JJ => {
        if ("string" !== typeof JJ) return null;
        const ZJ = JJ.trim().slice(0, eJ.pd).trim();
        return "" === ZJ || ZJ.startsWith("/") ? null : ZJ
      },
      CJ = JJ => {
        const ZJ = {};
        if (!Array.isArray(JJ)) return ZJ;
        for (const cJ of JJ) {
          if (!Array.isArray(cJ)) continue;
          const JJ = FJ.f.find((JJ => SJ[JJ] === cJ[0])),
            eJ = RJ(cJ[1]);
          void 0 !== JJ && null !== eJ && (ZJ[JJ] = eJ)
        }
        return ZJ
      };
    let tJ = CJ(xJ.k.getItem(iJ));
    const gJ = () => {
      tJ = CJ(xJ.k.getItem(iJ))
    };
    "undefined" !== typeof window && window.addEventListener("storage", (JJ => {
      JJ.key !== xJ.k.userKeyToStorageKey(iJ) && null !== JJ.key || (gJ(), PJ.j.ph(hJ, tJ))
    }));
    const pJ = () => tJ,
      qJ = JJ => {
        tJ = JJ;
        const ZJ = (JJ => FJ.f.flatMap((ZJ => {
          const cJ = JJ[ZJ];
          return void 0 === cJ ? [] : [
            [SJ[ZJ], cJ]
          ]
        })))(JJ);
        0 === ZJ.length ? xJ.k.removeItem(iJ) : xJ.k.setItem(iJ, ZJ), PJ.j.ph(hJ, JJ)
      },
      jJ = (JJ, ZJ, cJ) => {
        const eJ = RJ(ZJ),
          sJ = {
            ...tJ
          };
        null === eJ || eJ === cJ ? delete sJ[JJ] : sJ[JJ] = eJ, sJ[JJ] !== tJ[JJ] && qJ(sJ)
      },
      IJ = JJ => {
        if (void 0 !== tJ[JJ]) {
          const ZJ = {
            ...tJ
          };
          delete ZJ[JJ], qJ(ZJ)
        }
      },
      wJ = () => {
        Object.keys(tJ).length > 0 && qJ({})
      },
      LJ = () => (0, nJ.h)(hJ, tJ),
      AJ = () => {
        const {
          t: JJ
        } = (0, WJ.y)(), ZJ = LJ();
        return (0, sJ.useMemo)((() => FJ.f.map((cJ => {
          var eJ;
          return null !== (eJ = ZJ[cJ]) && void 0 !== eJ ? eJ : JJ(cJ)
        }))), [JJ, ZJ])
      }
  },
  10075: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      b: () => nJ,
      f: () => eJ,
      i: () => sJ
    });
    const eJ = ["quickChat:gg", "quickChat:hi", "quickChat:thanks", "quickChat:gl", "quickChat:brb", "quickChat:yes", "quickChat:no", "quickChat:help"];
    const sJ = new class {
        constructor() {
          this.lastSendMs = -1 / 0
        }
        claim(JJ) {
          return !(JJ - this.lastSendMs < 2e3) && (this.lastSendMs = JJ, !0)
        }
        nextClaimMs() {
          return this.lastSendMs + 2e3
        }
      },
      nJ = (JJ, ZJ, cJ) => {
        if (!JJ.startsWith("/")) return [];
        const eJ = [];
        for (let sJ = ZJ.length - 1; sJ >= 0 && eJ.length < cJ; sJ--) {
          const cJ = ZJ[sJ].trim();
          cJ.startsWith(JJ) && cJ !== JJ && !eJ.includes(cJ) && eJ.push(cJ)
        }
        return eJ
      }
  },
  10185: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      c: () => PJ,
      f: () => xJ
    });
    var eJ = cJ(16),
      sJ = cJ(1385),
      nJ = cJ(80);
    const WJ = {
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
      }
    };

    function PJ() {
      return (0, nJ.isMobile)() && "function" === typeof navigator.vibrate
    }
    const xJ = new class {
      constructor(JJ) {
        this.deps = JJ, this.lastAt = new Map, this.lastAnyAt = -1 / 0, this.playingUntil = -1 / 0, this.playingPriority = 0
      }
      play(JJ, ZJ) {
        var cJ;
        if (!this.deps.enabled()) return;
        const eJ = WJ[JJ],
          sJ = null !== ZJ && void 0 !== ZJ ? ZJ : eJ.pattern;
        if (null === sJ) return void console.warn("No vibration pattern for", JJ);
        const nJ = this.deps.now();
        nJ - this.lastAnyAt < 40 && eJ.priority < this.playingPriority || nJ - (null !== (cJ = this.lastAt.get(JJ)) && void 0 !== cJ ? cJ : -1 / 0) < eJ.minGapMs || nJ < this.playingUntil && eJ.priority < this.playingPriority || (this.lastAt.set(JJ, nJ), this.lastAnyAt = nJ, this.playingUntil = nJ + sJ.reduce(((JJ, ZJ) => JJ + ZJ), 0), this.playingPriority = eJ.priority, this.deps.vibrate(sJ))
      }
    }({
      vibrate: JJ => {
        navigator.vibrate([...JJ])
      },
      now: () => performance.now(),
      enabled: () => PJ() && eJ.d.get("isTouchScreen") && eJ.d.get("clientEscMenuOptions").vibration && !(0, sJ.d)()
    })
  },
  10183: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      d: () => sJ,
      f: () => WJ,
      j: () => PJ,
      m: () => xJ
    });
    var eJ = cJ(18);
    const sJ = "touchSprintChanged";
    let nJ = !0;

    function WJ() {
      return nJ
    }

    function PJ(JJ) {
      JJ !== nJ && (nJ = JJ, eJ.j.ph(sJ, JJ))
    }

    function xJ(JJ, ZJ) {
      return null !== JJ && null !== ZJ && JJ > ZJ
    }
  },
  10071: (JJ, ZJ, cJ) => {
    function eJ(JJ, ZJ) {
      return !JJ.hidden && (ZJ || !JJ.isRewardedAd)
    }

    function sJ(JJ) {
      return "object" === typeof JJ ? JJ.option : JJ
    }

    function nJ(JJ, ZJ) {
      var cJ;
      if ("dropdown" === (null === (cJ = JJ.userInput) || void 0 === cJ ? void 0 : cJ.type) && "object" === typeof JJ.userInput.dropdownOptions[0]) {
        for (const cJ of JJ.userInput.dropdownOptions)
          if (sJ(cJ) === ZJ) return "object" === typeof cJ ? cJ.cost : JJ.cost;
        console.error("Didn't find matching option for dropdown item. Item:", JJ, "input:", ZJ)
      }
      return JJ.cost
    }

    function WJ(JJ, ZJ, cJ) {
      var eJ;
      const sJ = null !== (eJ = cJ.excludedPlayers) && void 0 !== eJ ? eJ : [ZJ];
      return JJ.filter((JJ => !sJ.includes(JJ)))
    }
    cJ.d(ZJ, {
      e: () => nJ,
      h: () => sJ,
      l: () => WJ,
      m: () => eJ
    })
  }
};
Object.freeze(modules);
for (const JJ in modules) Object.freeze(modules[JJ]);