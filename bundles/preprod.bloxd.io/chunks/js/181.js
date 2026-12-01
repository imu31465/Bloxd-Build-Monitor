export const id = 181;
export const ids = [181];
export const modules = {
  10461: (FF, jF, pF) => {
    pF.d(jF, {
      d: () => fF,
      h: () => EF
    });
    var HF = pF(51),
      oF = pF(23),
      vF = pF(3681),
      WF = pF(4989),
      tF = pF(10469);
    const KF = 6,
      zF = 4,
      CF = ["HudMove-inventory", "HudLocked-inventory"];

    function qF(FF) {
      let {
        left: jF,
        right: pF,
        height: HF,
        rowTop: oF,
        besideBottom: vF,
        obstacles: WF
      } = FF;
      const tF = WF.filter((FF => FF.left < pF + KF && FF.right > jF - KF));
      let CF = vF;
      for (let KF = 0; KF <= tF.length; KF++) {
        const FF = tF.filter((FF => FF.top < CF + zF && FF.bottom > CF - HF - zF));
        if (0 === FF.length) break;
        CF = Math.min(...FF.map((FF => FF.top))) - zF
      }
      return CF === vF ? null : Math.ceil(oF - CF)
    }

    function gF(FF) {
      let {
        start: jF,
        end: pF,
        width: HF,
        zoneRight: oF
      } = FF;
      const vF = Math.max(0, Math.floor(pF - jF - HF));
      return null === oF ? 0 : Math.min(vF, Math.max(0, Math.ceil(oF + KF - jF)))
    }

    function iF(FF) {
      var jF;
      const pF = FF.querySelector(".JoystickZone"),
        HF = null === pF || void 0 === pF ? void 0 : pF.getBoundingClientRect();
      if (!pF || !HF || 0 === HF.width) return null;
      const oF = null === (jF = pF.parentElement) || void 0 === jF ? void 0 : jF.getBoundingClientRect();
      return oF && oF.width > 0 ? Math.min(HF.right, oF.left + oF.width * lF) : HF.right
    }
    const lF = .35;

    function sF(FF) {
      return Array.from(FF.children).filter((FF => !FF.classList.contains("HotBarRow")))
    }

    function ZF(FF) {
      return function(FF) {
        const jF = [],
          pF = (FF, HF) => {
            const oF = FF.getBoundingClientRect();
            if (oF.width > 0 && oF.height > 0) jF.push(FF);
            else if (HF < 2)
              for (const jF of Array.from(FF.children)) pF(jF, HF + 1)
          };
        for (const HF of FF) pF(HF, 0);
        return jF
      }(sF(FF).flatMap((FF => FF.classList.contains("AuraBarWrapper") ? [] : FF.classList.contains("BottomScreenStatBarList") ? Array.from(FF.children) : [FF]))).filter((FF => !FF.matches(yF)))
    }
    const yF = "[data-over-keys]",
      JF = 8;

    function RF(FF, jF, pF) {
      const HF = (FF.top + FF.bottom) / 2;
      let oF = FF.bottom;
      for (let WF = 0; WF <= jF.length; WF++) {
        const pF = oF - (FF.bottom - FF.top),
          vF = jF.filter((jF => jF.left < FF.right && jF.right > FF.left && jF.top < oF + JF && jF.bottom > pF));
        if (0 === vF.length) break;
        const WF = vF.reduce(((FF, jF) => jF.top < FF.top ? jF : FF));
        if (WF.top < HF && WF.bottom < FF.bottom) return 0;
        oF = WF.top - JF
      }
      const vF = Math.ceil(FF.bottom - oF);
      return FF.top - vF < pF ? 0 : vF
    }

    function DF(FF, jF) {
      var pF;
      const HF = null === (pF = FF.querySelector(":scope > .AuraBarWrapper")) || void 0 === pF ? void 0 : pF.getBoundingClientRect();
      return (HF && HF.height > 0 ? HF.top : jF) - zF
    }
    const hF = ".BottomScreenMessage, [data-passing-over-row]";

    function bF(FF, jF, pF, HF, oF) {
      const vF = FF => FF.map((FF => FF.getBoundingClientRect())),
        WF = qF({
          ...pF,
          obstacles: vF(pF.obstacles.filter((FF => !FF.matches(hF))))
        }),
        tF = jF.ownerDocument.defaultView,
        KF = `${null===tF||void 0===tF?void 0:tF.innerWidth}x${null===tF||void 0===tF?void 0:tF.innerHeight}:${HF}:${Math.round(pF.rowTop)}`,
        zF = FF.get(jF),
        CF = (null === zF || void 0 === zF ? void 0 : zF.at) === KF ? (gF = zF.rise, iF = WF, null === gF ? iF : null === iF ? gF : Math.max(gF, iF)) : WF;
      var gF, iF;
      const lF = qF({
        ...pF,
        besideBottom: null === CF ? pF.besideBottom : pF.rowTop - CF,
        obstacles: vF(pF.obstacles)
      });
      return oF && FF.set(jF, {
        at: KF,
        rise: CF
      }), null !== lF && void 0 !== lF ? lF : CF
    }

    function OF(FF, jF, pF, HF) {
      var oF;
      return (null === jF || void 0 === jF ? void 0 : jF.shift) !== pF.shift && FF.style.setProperty(HF.shift, `${pF.shift}px`), (null === jF || void 0 === jF ? void 0 : jF.rise) !== pF.rise && function(FF, jF, pF, HF) {
        FF.classList.toggle(jF, null !== HF), null === HF ? FF.style.removeProperty(pF) : FF.style.setProperty(pF, `${HF}px`)
      }(FF, HF.riseClass, HF.rise, pF.rise), (null !== (oF = null === jF || void 0 === jF ? void 0 : jF.shift) && void 0 !== oF ? oF : 0) !== pF.shift
    }
    const YF = new WeakMap,
      XF = new WeakMap,
      QF = new WeakMap,
      mF = new WeakMap,
      IF = "(orientation: portrait) and (max-width: 600px)";

    function MF(FF, jF) {
      const pF = FF.getBoundingClientRect();
      if (0 === pF.width) return null;
      const HF = [pF, ...Array.from(FF.children).filter((FF => !(FF => jF.contains(FF.classList.contains("ShopKey") ? "HudMove-shop" : "HudMove-bag"))(FF))).map((FF => FF.getBoundingClientRect())).filter((FF => FF.width > 0))];
      return {
        left: Math.min(...HF.map((FF => FF.left))),
        top: Math.min(...HF.map((FF => FF.top))),
        right: Math.max(...HF.map((FF => FF.right))),
        bottom: Math.max(...HF.map((FF => FF.bottom)))
      }
    }

    function TF(FF) {
      var jF, pF, HF;
      const oF = FF.documentElement.classList;
      if (!oF.contains("TouchHotbar") || !oF.contains("TouchHotbarKeysAbove") || CF.some((FF => oF.contains(FF))) || !1 !== (null === (jF = FF.defaultView) || void 0 === jF || null === (pF = jF.matchMedia) || void 0 === pF ? void 0 : pF.call(jF, IF).matches)) return !1;
      const vF = FF.querySelector(".HotBarContainer.Touch.KeysAbove .TouchInventoryKeys"),
        WF = null === vF || void 0 === vF ? void 0 : vF.closest(".BottomMiddleElements"),
        tF = null === vF || void 0 === vF ? void 0 : vF.parentElement,
        KF = null === tF || void 0 === tF ? void 0 : tF.querySelector(".HotBarGameItemsContainer");
      if (!vF || !WF || !tF || !KF || WF.classList.contains("TouchInventoryOpen") || vF.querySelector("[data-pressing]")) return !1;
      const zF = MF(vF, oF),
        qF = QF.get(WF),
        lF = {
          shift: 0,
          rise: null
        };
      let sF = 0;
      if (zF) {
        var yF;
        const jF = KF.getBoundingClientRect(),
          pF = zF.right - zF.left,
          HF = zF.bottom - zF.top;
        lF.shift = gF({
          start: jF.left,
          end: jF.right,
          width: pF,
          zoneRight: iF(FF)
        });
        const vF = tF.getBoundingClientRect().top,
          CF = DF(WF, vF),
          JF = ZF(WF).filter((FF => !FF.classList.contains("BottomScreenMessage"))),
          RF = (null !== (yF = null === qF || void 0 === qF ? void 0 : qF.shift) && void 0 !== yF ? yF : 0) === lF.shift,
          hF = (FF, oF) => {
            const tF = jF.left + oF;
            return bF(FF, WF, {
              left: tF,
              right: tF + pF,
              height: HF,
              rowTop: vF,
              besideBottom: CF,
              obstacles: JF
            }, `${Math.round(jF.left)}+${oF}:${Math.round(pF)}x${Math.round(HF)}`, RF)
          };
        if (lF.rise = hF(YF, lF.shift), 0 !== lF.shift && (oF.contains("HudMove-shop") || oF.contains("HudMove-bag"))) {
          const FF = FF => null === FF ? CF : vF - FF;
          sF = Math.round(FF(hF(XF, 0)) - FF(lF.rise))
        }
      }
      return QF.set(WF, lF), (null !== (HF = mF.get(WF)) && void 0 !== HF ? HF : 0) !== sF && (0 === sF ? WF.style.removeProperty("--touch-keys-above-moved-drop") : WF.style.setProperty("--touch-keys-above-moved-drop", `${sF}px`), mF.set(WF, sF)), OF(WF, qF, lF, {
        shift: "--touch-keys-above-shift",
        riseClass: "KeysAboveUp",
        rise: "--touch-keys-above-rise"
      })
    }
    const LF = new WeakMap,
      xF = new WeakMap;

    function fF(FF) {
      aF(FF) && aF(FF),
        function(FF) {
          TF(FF) && TF(FF)
        }(FF),
        function(FF) {
          const jF = FF.querySelector(".BottomMiddleElements"),
            pF = jF ? Array.from(jF.querySelectorAll(yF)) : [];
          if (0 === pF.length || FF.querySelector(".HotBarContainer.Touch .TouchInventoryKey[data-pressing]")) return;
          const HF = Array.from(FF.querySelectorAll(".HotBarContainer.Touch .TouchInventoryKey")).map(tF.e).filter((FF => null !== FF));
          for (const oF of pF) {
            const FF = oF.getBoundingClientRect(),
              jF = parseFloat(oF.style.getPropertyValue("--over-keys-lift")) || 0,
              pF = FF.width > 0 ? RF({
                left: FF.left,
                top: FF.top + jF,
                right: FF.right,
                bottom: FF.bottom + jF
              }, HF, 0) : 0;
            pF !== jF && (0 === pF ? oF.style.removeProperty("--over-keys-lift") : oF.style.setProperty("--over-keys-lift", `${pF}px`))
          }
        }(FF)
    }

    function aF(FF) {
      var jF, pF, HF;
      const oF = FF.documentElement.classList;
      if (!oF.contains("TouchHotbar") || oF.contains("TouchHotbarKeysAbove") || CF.some((FF => oF.contains(FF))) || null === (jF = FF.defaultView) || void 0 === jF || null === (pF = jF.matchMedia) || void 0 === pF || !pF.call(jF, VF).matches) return !1;
      const vF = FF.querySelector(".HotBarContainer.Touch .TouchInventoryKey.ShopKey"),
        WF = null === vF || void 0 === vF ? void 0 : vF.parentElement,
        tF = null === vF || void 0 === vF ? void 0 : vF.closest(".BottomMiddleElements"),
        KF = null === tF || void 0 === tF ? void 0 : tF.querySelector(".HotBarContainer.Touch .HotBarGameItemsContainer");
      if (!vF || !WF || !tF || !KF || tF.classList.contains("TouchInventoryOpen")) return !1;
      const zF = vF.getBoundingClientRect();
      if (0 === zF.width) return !1;
      const qF = KF.getBoundingClientRect(),
        lF = WF.getBoundingClientRect().top,
        sF = gF({
          start: qF.left,
          end: qF.right,
          width: zF.width,
          zoneRight: iF(FF)
        }),
        yF = LF.get(tF),
        JF = qF.left + sF,
        RF = {
          shift: sF,
          rise: bF(xF, tF, {
            left: JF,
            right: JF + zF.width,
            height: zF.height,
            rowTop: lF,
            besideBottom: DF(tF, lF),
            obstacles: ZF(tF)
          }, `${sF}:${Math.round(zF.width)}`, (null !== (HF = null === yF || void 0 === yF ? void 0 : yF.shift) && void 0 !== HF ? HF : 0) === sF)
        };
      return LF.set(tF, RF), OF(tF, yF, RF, {
        shift: "--touch-shop-above-shift",
        riseClass: "ShopAboveUp",
        rise: "--touch-shop-above-rise"
      })
    }
    const VF = "(orientation: landscape) and (max-height: 500px)";

    function EF(FF, jF, pF) {
      (0, HF.useLayoutEffect)((() => {
        var jF;
        const HF = null === (jF = FF.current) || void 0 === jF ? void 0 : jF.closest(".BottomMiddleElements");
        if (!HF || pF) return;
        const tF = new ResizeObserver((() => {
            qF(!1)
          })),
          KF = () => {
            tF.disconnect();
            const FF = document.querySelector(".JoystickZone");
            for (const jF of [FF, HF, HF.querySelector(".HotBarGameItemsContainer"), ...ZF(HF), ...HF.querySelectorAll(yF)]) jF && tF.observe(jF)
          };
        let zF = null,
          CF = !1;
        const qF = FF => {
            CF ||= FF, zF ??= requestAnimationFrame((() => {
              zF = null, CF && (CF = !1, KF()), fF(document)
            }))
          },
          gF = new MutationObserver((() => {
            qF(!0)
          }));
        gF.observe(HF, {
          childList: !0
        });
        for (const FF of sF(HF)) gF.observe(FF, {
          childList: !0,
          subtree: !0
        });
        fF(document), KF();
        const iF = () => {
            qF(!0)
          },
          lF = [(0, oF.p)(vF.c, iF), (0, oF.p)(WF.d, iF)],
          JF = new MutationObserver((() => {
            qF(!1)
          }));
        return FF.current && JF.observe(FF.current, {
          attributes: !0,
          attributeFilter: ["data-pressing"],
          subtree: !0
        }), () => {
          JF.disconnect(), null !== zF && cancelAnimationFrame(zF), tF.disconnect(), gF.disconnect();
          for (const FF of lF) FF()
        }
      }), [FF, jF, pF])
    }
  },
  10469: (FF, jF, pF) => {
    pF.d(jF, {
      e: () => qF,
      f: () => sF
    });
    var HF = pF(51),
      oF = pF(23),
      vF = pF(10451),
      WF = pF(3681),
      tF = pF(10459),
      KF = pF(10453),
      zF = pF(4989);

    function CF(FF) {
      const jF = FF.getBoundingClientRect();
      return jF.width > 0 && jF.height > 0 ? (0, vF.j)(jF) : null
    }

    function qF(FF) {
      const jF = FF.ownerDocument.documentElement.classList,
        pF = FF.classList.contains("ShopKey") ? "HudHide-shop" : FF.classList.contains("BagKey") ? "HudHide-bag" : null;
      return null !== pF && (jF.contains(pF) || jF.contains("HudHide-inventory")) ? null : CF(FF)
    }

    function gF(FF) {
      const jF = CF(FF),
        pF = FF.firstElementChild;
      if (null === jF) return null;
      const {
        x: HF,
        y: oF
      } = (0, vF.c)(jF), WF = pF.offsetWidth / 2, tF = pF.offsetHeight / 2;
      return {
        left: HF - WF,
        top: oF - tF,
        right: HF + WF,
        bottom: oF + tF
      }
    }
    const iF = `.TouchInventoryKey, .TouchSprintKey, ${WF.b}`;

    function lF(FF, jF) {
      const pF = jF.map((jF => {
        const pF = FF.ownerDocument.createElement("div");
        return pF.className = `TouchSlotProbe TouchSlot${jF}`, {
          slot: jF,
          probe: pF
        }
      }));
      FF.append(...pF.map((FF => {
        let {
          probe: jF
        } = FF;
        return jF
      })));
      try {
        const HF = pF.map((FF => {
          let {
            slot: jF,
            probe: pF
          } = FF;
          return {
            slot: jF,
            face: CF(pF)
          }
        }));
        if (HF.every((FF => {
            let {
              face: jF
            } = FF;
            return null === jF
          }))) return null;
        const oF = [...FF.querySelectorAll(":scope > .TouchKeyHit")].filter((FF => FF.classList.contains("BoostKey") || !jF.some((jF => FF.classList.contains(`TouchSlot${jF}`))))).map(gF),
          WF = [...FF.ownerDocument.querySelectorAll(iF)].map(qF);
        return function(FF, jF) {
          const pF = [...jF],
            HF = [],
            oF = [];
          for (const {
              face: tF,
              slot: zF
            }
            of FF) null !== tF && (pF.some((FF => (0, vF.n)(tF, FF, KF.c))) ? oF.push(zF) : (HF.push(zF), pF.push(tF)));
          const WF = [...HF, ...oF];
          return FF.map((FF => {
            let {
              slot: jF,
              face: pF
            } = FF;
            return null === pF ? jF : WF.shift()
          }))
        }(HF, [...oF, ...WF].filter((FF => null !== FF)))
      } finally {
        for (const {
            probe: FF
          }
          of pF) FF.remove()
      }
    }

    function sF(FF, jF) {
      const [pF, vF] = (0, HF.useState)((() => (0, tF.m)(FF)));
      return (0, HF.useLayoutEffect)((() => {
        var pF;
        const HF = jF.current;
        if (!HF) return;
        const KF = (0, tF.m)(FF),
          CF = () => {
            const FF = lF(HF, KF);
            vF((jF => {
              const pF = null !== FF && void 0 !== FF ? FF : jF.length === KF.length ? jF : KF;
              return pF.join() === jF.join() ? jF : pF
            }))
          };
        CF(), window.addEventListener("resize", CF);
        const qF = "undefined" === typeof ResizeObserver ? null : new ResizeObserver(CF);
        null === qF || void 0 === qF || qF.observe(null !== (pF = HF.closest(".BottomRightElements")) && void 0 !== pF ? pF : HF);
        const gF = [(0, oF.p)(WF.c, CF), (0, oF.p)(zF.d, CF), (0, oF.p)(WF.o, CF)];
        return () => {
          window.removeEventListener("resize", CF), null === qF || void 0 === qF || qF.disconnect();
          for (const FF of gF) FF()
        }
      }), [FF, jF]), pF.length === (0, tF.m)(FF).length ? pF : (0, tF.m)(FF)
    }
  },
  10451: (FF, jF, pF) => {
    pF.d(jF, {
      A: () => KF,
      C: () => gF,
      D: () => zF,
      H: () => lF,
      I: () => vF,
      c: () => oF,
      f: () => tF,
      j: () => HF,
      l: () => sF,
      n: () => iF,
      q: () => CF,
      s: () => WF,
      u: () => ZF,
      x: () => qF
    });
    const HF = FF => ({
      left: FF.left,
      top: FF.top,
      right: FF.right,
      bottom: FF.bottom
    });

    function oF(FF) {
      return {
        x: (FF.left + FF.right) / 2,
        y: (FF.top + FF.bottom) / 2
      }
    }

    function vF(FF) {
      return 0 === FF.length ? null : FF.reduce(((FF, jF) => ({
        left: Math.min(FF.left, jF.left),
        top: Math.min(FF.top, jF.top),
        right: Math.max(FF.right, jF.right),
        bottom: Math.max(FF.bottom, jF.bottom)
      })))
    }

    function WF(FF, jF) {
      const pF = Math.max(0, (jF - (FF.right - FF.left)) / 2),
        HF = Math.max(0, (jF - (FF.bottom - FF.top)) / 2);
      return {
        left: FF.left - pF,
        top: FF.top - HF,
        right: FF.right + pF,
        bottom: FF.bottom + HF
      }
    }

    function tF(FF, jF) {
      return jF.x >= FF.left && jF.x <= FF.right && jF.y >= FF.top && jF.y <= FF.bottom
    }

    function KF(FF, jF, pF) {
      let HF = null,
        vF = 1 / 0;
      for (const {
          id: oF,
          box: WF
        }
        of jF) {
        const jF = (WF.right - WF.left) * (WF.bottom - WF.top);
        tF(WF, FF) && jF < vF && (vF = jF, HF = oF)
      }
      if (null !== HF) return HF;
      let KF = 1 / 0;
      for (const {
          id: zF,
          box: CF
        }
        of jF) {
        if (!tF(WF(CF, pF), FF)) continue;
        const jF = oF(CF),
          vF = Math.hypot(FF.x - jF.x, FF.y - jF.y);
        vF < KF && (KF = vF, HF = zF)
      }
      return HF
    }

    function zF(FF, jF, pF) {
      return {
        left: pF.left,
        top: pF.top,
        right: FF - pF.right,
        bottom: jF - pF.bottom
      }
    }

    function CF(FF, jF, pF, HF) {
      const oF = (FF, jF, pF) => Math.max(Math.min(jF, 0), Math.min(Math.max(pF, 0), FF));
      return {
        x: oF(jF, HF.left - FF.left, HF.right - FF.right),
        y: oF(pF, HF.top - FF.top, HF.bottom - FF.bottom)
      }
    }

    function qF(FF, jF, pF, HF, oF) {
      const vF = FF.dx * HF + jF,
        WF = FF.dy * oF + pF,
        tF = FF => Math.max(-1, Math.min(1, FF));
      return {
        dx: tF(vF / HF),
        dy: tF(WF / oF)
      }
    }

    function gF(FF, jF, pF, HF) {
      return jF <= 0 || pF <= 0 ? 1 : Math.max(.05, Math.min(1, FF / jF, HF / pF))
    }

    function iF(FF, jF, pF) {
      return Math.min(FF.right, jF.right) - Math.max(FF.left, jF.left) > pF && Math.min(FF.bottom, jF.bottom) - Math.max(FF.top, jF.top) > pF
    }

    function lF(FF, jF) {
      const pF = (FF, jF, pF, HF) => jF - FF > HF - pF ? pF - FF > jF - HF ? HF - jF : pF - FF : FF < pF ? pF - FF : jF > HF ? HF - jF : 0;
      return {
        x: pF(FF.left, FF.right, jF.left, jF.right),
        y: pF(FF.top, FF.bottom, jF.top, jF.bottom)
      }
    }

    function sF(FF, jF, pF) {
      return iF(FF, {
        left: 0,
        top: 0,
        right: jF,
        bottom: pF
      }, 0)
    }

    function ZF(FF, jF) {
      let {
        avoid: pF = null,
        bounds: HF = null
      } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {}, oF = 0, vF = 1 / 0;
      return FF.forEach(((FF, WF) => {
        const tF = jF.filter((jF => iF(FF, jF, 0))).length,
          KF = null !== HF && (FF.left < HF.left || FF.top < HF.top || FF.right > HF.right || FF.bottom > HF.bottom),
          zF = tF + (pF && iF(FF, pF, 0) ? 1e3 : 0) + (KF ? 1e6 : 0);
        zF < vF && (oF = WF, vF = zF)
      })), oF
    }
  },
  10445: (FF, jF, pF) => {
    pF.d(jF, {
      A: () => hF,
      D: () => zF,
      G: () => iF,
      H: () => gF,
      K: () => qF,
      e: () => tF,
      h: () => DF,
      i: () => RF,
      m: () => JF,
      q: () => KF,
      r: () => lF,
      v: () => CF,
      y: () => bF
    });
    var HF = pF(10451),
      oF = pF(3601);
    const vF = {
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
        ...Object.fromEntries(oF.E.map((FF => [FF, "menu"])))
      },
      WF = FF => oF.x.filter((jF => vF[jF] === FF)),
      tF = new Set(WF("cluster")),
      KF = new Set(WF("inventory")),
      zF = FF => "inventory" === FF || KF.has(FF),
      CF = FF => {
        const jF = vF[FF];
        return void 0 === jF ? [] : [jF, ...CF(jF)]
      },
      qF = FF => [FF, ...CF(FF)],
      gF = (FF, jF, pF) => "shop" === FF && jF ? pF("inventory") ? ["inventory"] : pF("bag") ? [FF, "bag"] : [FF] : [FF],
      iF = (FF, jF, pF, oF) => {
        const vF = FF => {
          const vF = jF[FF],
            {
              x: WF,
              y: tF
            } = vF && oF(FF) ? (0, HF.H)(vF, pF) : {
              x: 0,
              y: 0
            };
          return vF && {
            left: vF.left + WF,
            top: vF.top + tF,
            right: vF.right + WF,
            bottom: vF.bottom + tF
          }
        };
        return FF.flatMap((FF => {
          const WF = jF[FF];
          if ("inventory" !== FF || !WF || WF.right - WF.left <= pF.right - pF.left && WF.bottom - WF.top <= pF.bottom - pF.top) return [FF];
          const [tF, KF] = [vF("shop"), vF("bag")];
          return tF && KF && !(0, HF.n)(tF, KF, 0) ? ["shop", "bag"].filter(oF) : [FF]
        }))
      },
      lF = new Map([
        ["cluster", tF],
        ["inventory", KF]
      ]),
      sF = ["cluster"],
      ZF = [...sF, ...oF.x.filter((FF => !sF.includes(FF) && !vF[FF]))],
      yF = FF => [FF, ...WF(FF).flatMap(yF)],
      JF = ZF.flatMap(yF).map((FF => ({
        id: FF,
        label: `hudLayout:${FF}`,
        ...oF.w[FF],
        parent: vF[FF]
      }))),
      RF = Object.fromEntries(JF.map((FF => [FF.id, FF]))),
      DF = "data-hud-el";

    function hF(FF, jF, pF, HF) {
      const oF = pF(function(FF, jF) {
          return "attack" !== FF || jF ? RF[FF].label : "hudLayout:attackContext"
        }(FF, jF)),
        vF = HF[FF];
      return vF ? pF("hudLayout:slotWithKey", {
        slot: oF,
        key: vF
      }) : oF
    }

    function bF(FF, jF, pF, HF) {
      return FF.map((FF => hF(FF, jF, pF, HF))).join(", ")
    }
  },
  10459: (FF, jF, pF) => {
    pF.d(jF, {
      A: () => KF,
      e: () => tF,
      h: () => vF,
      k: () => oF,
      m: () => WF,
      o: () => gF,
      q: () => zF,
      u: () => qF,
      w: () => CF
    });
    var HF = pF(3601);
    const oF = ["J", "C", "A", "P", "U", "X", "G", "Z", "D"],
      vF = {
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

    function WF(FF) {
      return FF ? ["X"] : ["P", "X"]
    }
    const tF = Object.freeze({
      faces: null,
      names: Object.freeze({}),
      shop: !0,
      bag: !0,
      sprint: !0,
      items: null,
      rowIcons: HF.E,
      pinnedIcons: Object.freeze({
        rightOfCamera: null,
        leftEnd: null
      })
    });

    function KF(FF, jF, pF) {
      const HF = FF.querySelector(".InGameUi .TouchComponentsButtons");
      if (!HF) return tF;
      const vF = {},
        WF = {};
      for (const tF of oF) {
        const FF = HF.querySelector(`.TouchSlot${tF} > .TouchKey`);
        if (FF) {
          var KF, zF;
          vF[tF] = FF.cloneNode(!0);
          const jF = (null !== (KF = null === (zF = FF.querySelector(".TouchKeyLabel")) || void 0 === zF ? void 0 : zF.textContent) && void 0 !== KF ? KF : "").split(/\s+/).filter((FF => !/[\d\xd7]/.test(FF))).join(" ");
          jF && (WF[tF] = jF)
        }
      }
      const CF = jF => {
          const pF = FF.querySelector(`.InGameUi ${jF}`);
          return null !== pF && !pF.classList.contains("Hidden")
        },
        qF = [...FF.querySelectorAll(".InGameUi .HotBarContainer.Touch .HotBarGameItemsContainer .InvenItem")].map((FF => FF.cloneNode(!0)));
      return {
        faces: Object.keys(vF).length > 0 ? vF : null,
        names: WF,
        shop: CF(".TouchInventoryKey.ShopKey"),
        bag: CF(".TouchInventoryKey.BagKey"),
        sprint: CF(".TouchSprintHit"),
        items: qF.length > 0 ? qF : null,
        rowIcons: jF,
        pinnedIcons: pF
      }
    }

    function zF(FF, jF) {
      const {
        faces: pF
      } = FF;
      return null === pF || oF.some((FF => vF[FF] === jF && void 0 !== pF[FF]))
    }

    function CF(FF, jF) {
      const pF = {};
      for (const HF of [...WF(jF), "G"]) {
        const jF = FF.names[HF];
        jF && (pF[vF[HF]] = jF)
      }
      return pF
    }

    function qF(FF, jF) {
      const {
        faces: pF
      } = FF;
      if (null === pF) return [];
      const HF = new Set(Object.keys(pF).map((FF => vF[FF])));
      return WF(jF).filter((FF => !HF.has(vF[FF])))
    }

    function gF(FF, jF) {
      FF.replaceChildren(...[...jF.childNodes].map((FF => FF.cloneNode(!0))))
    }
  },
  10453: (FF, jF, pF) => {
    pF.d(jF, {
      c: () => tF,
      e: () => CF
    });
    var HF = pF(10451),
      oF = pF(10445),
      vF = pF(3601),
      WF = pF(3661);
    const tF = 2,
      KF = new Set(["effects"]),
      zF = (FF, jF, pF) => {
        const HF = (0, oF.v)(jF).includes(FF) ? FF : (0, oF.v)(FF).includes(jF) ? jF : null;
        if (null === HF || "joystick" === HF || "chat" === HF) return !1;
        const tF = HF === FF ? jF : FF;
        if ("menu" === HF) return (0, WF.A)(tF, pF.hudElements[tF]);
        if ("hotbar" !== HF || !(0, oF.D)(tF)) return !0;
        if ((0, vF.L)(pF.hudElements[tF]) || (0, vF.L)(pF.hudElements.inventory)) return !1;
        return !(pF.hudLocked.includes(tF) || pF.hudLocked.includes("inventory")) || (0, vF.I)(pF.hudElements.hotbar)
      };

    function CF(FF, jF, pF, CF) {
      const qF = FF => (0, oF.K)(FF).some((FF => (0, vF.u)(pF.hudElements, FF) || (0, WF.y)(FF, pF, CF)));
      if (qF(FF) || KF.has(FF)) return [];
      const gF = FF => {
          var jF, HF;
          return "bag" === FF && 1 !== (null !== (jF = null === (HF = pF.hudElements.shop) || void 0 === HF ? void 0 : HF[2]) && void 0 !== jF ? jF : 1) || (0, oF.K)(FF).some((FF => void 0 !== pF.hudElements[FF]))
        },
        iF = oF.r.get(FF),
        lF = jF.filter((jF => {
          let {
            id: pF
          } = jF;
          return iF ? iF.has(pF) && !qF(pF) : pF === FF
        })),
        sF = new Set;
      for (const oF of jF) oF.id === FF || null !== iF && void 0 !== iF && iF.has(oF.id) || sF.has(oF.id) || qF(oF.id) || KF.has(oF.id) || lF.some((FF => {
        let {
          id: jF,
          box: vF
        } = FF;
        return !zF(jF, oF.id, pF) && (gF(jF) || gF(oF.id)) && (0, HF.n)(vF, oF.box, tF)
      })) && sF.add(oF.id);
      return [...sF]
    }
  },
  10204: (FF, jF, pF) => {
    pF.d(jF, {
      d: () => oF,
      h: () => HF
    });
    const HF = "controllerOpenKeyboard",
      oF = "controllerKeyboardVisible"
  },
  10325: (FF, jF, pF) => {
    pF.d(jF, {
      d: () => yF,
      f: () => hF,
      h: () => DF,
      l: () => RF,
      m: () => bF,
      n: () => OF
    });
    var HF = pF(362),
      oF = pF(51),
      vF = pF(1659),
      WF = pF(1314),
      tF = pF(23),
      KF = pF(29),
      zF = pF(10320);
    const CF = "quickChatPhrases",
      qF = "quickChatCustomPhrasesChanged",
      gF = {
        "quickChat:gg": "gg",
        "quickChat:hi": "hi",
        "quickChat:thanks": "thanks",
        "quickChat:gl": "gl",
        "quickChat:brb": "brb",
        "quickChat:yes": "yes",
        "quickChat:no": "no",
        "quickChat:help": "help"
      },
      iF = FF => {
        if ("string" !== typeof FF) return null;
        const jF = FF.trim().slice(0, HF.kd).trim();
        return "" === jF || jF.startsWith("/") ? null : jF
      },
      lF = FF => {
        const jF = {};
        if (!Array.isArray(FF)) return jF;
        for (const pF of FF) {
          if (!Array.isArray(pF)) continue;
          const FF = zF.c.find((FF => gF[FF] === pF[0])),
            HF = iF(pF[1]);
          void 0 !== FF && null !== HF && (jF[FF] = HF)
        }
        return jF
      };
    let sF = lF(KF.j.getItem(CF));
    const ZF = () => {
      sF = lF(KF.j.getItem(CF))
    };
    "undefined" !== typeof window && window.addEventListener("storage", (FF => {
      FF.key !== KF.j.userKeyToStorageKey(CF) && null !== FF.key || (ZF(), tF.l.Hq(qF, sF))
    }));
    const yF = () => sF,
      JF = FF => {
        sF = FF;
        const jF = (FF => zF.c.flatMap((jF => {
          const pF = FF[jF];
          return void 0 === pF ? [] : [
            [gF[jF], pF]
          ]
        })))(FF);
        0 === jF.length ? KF.j.removeItem(CF) : KF.j.setItem(CF, jF), tF.l.Hq(qF, FF)
      },
      RF = (FF, jF, pF) => {
        const HF = iF(jF),
          oF = {
            ...sF
          };
        null === HF || HF === pF ? delete oF[FF] : oF[FF] = HF, oF[FF] !== sF[FF] && JF(oF)
      },
      DF = FF => {
        if (void 0 !== sF[FF]) {
          const jF = {
            ...sF
          };
          delete jF[FF], JF(jF)
        }
      },
      hF = () => {
        Object.keys(sF).length > 0 && JF({})
      },
      bF = () => (0, vF.j)(qF, sF),
      OF = () => {
        const {
          t: FF
        } = (0, WF.C)(), jF = bF();
        return (0, oF.useMemo)((() => zF.c.map((pF => {
          var HF;
          return null !== (HF = jF[pF]) && void 0 !== HF ? HF : FF(pF)
        }))), [FF, jF])
      }
  },
  10320: (FF, jF, pF) => {
    pF.d(jF, {
      b: () => vF,
      c: () => HF,
      g: () => oF
    });
    const HF = ["quickChat:gg", "quickChat:hi", "quickChat:thanks", "quickChat:gl", "quickChat:brb", "quickChat:yes", "quickChat:no", "quickChat:help"];
    const oF = new class {
        constructor() {
          this.lastSendMs = -1 / 0
        }
        claim(FF) {
          return !(FF - this.lastSendMs < 2e3) && (this.lastSendMs = FF, !0)
        }
        nextClaimMs() {
          return this.lastSendMs + 2e3
        }
      },
      vF = (FF, jF, pF) => {
        if (!FF.startsWith("/")) return [];
        const HF = [];
        for (let oF = jF.length - 1; oF >= 0 && HF.length < pF; oF--) {
          const pF = jF[oF].trim();
          pF.startsWith(FF) && pF !== FF && !HF.includes(pF) && HF.push(pF)
        }
        return HF
      }
  },
  10432: (FF, jF, pF) => {
    pF.d(jF, {
      c: () => tF,
      e: () => KF
    });
    var HF = pF(20),
      oF = pF(1518),
      vF = pF(84);
    const WF = {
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

    function tF() {
      return (0, vF.isMobile)() && "function" === typeof navigator.vibrate
    }
    const KF = new class {
      constructor(FF) {
        this.deps = FF, this.lastAt = new Map, this.lastAnyAt = -1 / 0, this.playingUntil = -1 / 0, this.playingPriority = 0
      }
      play(FF, jF) {
        var pF;
        if (!this.deps.enabled()) return;
        const HF = WF[FF],
          oF = null !== jF && void 0 !== jF ? jF : HF.pattern;
        if (null === oF) return void console.warn("No vibration pattern for", FF);
        const vF = this.deps.now();
        vF - this.lastAnyAt < 40 && HF.priority < this.playingPriority || vF - (null !== (pF = this.lastAt.get(FF)) && void 0 !== pF ? pF : -1 / 0) < HF.minGapMs || vF < this.playingUntil && HF.priority < this.playingPriority || (this.lastAt.set(FF, vF), this.lastAnyAt = vF, this.playingUntil = vF + oF.reduce(((FF, jF) => FF + jF), 0), this.playingPriority = HF.priority, this.deps.vibrate(oF))
      }
    }({
      vibrate: FF => {
        navigator.vibrate([...FF])
      },
      now: () => performance.now(),
      enabled: () => tF() && HF.e.get("isTouchScreen") && HF.e.get("clientEscMenuOptions").vibration && !(0, oF.d)()
    })
  },
  10424: (FF, jF, pF) => {
    pF.d(jF, {
      b: () => oF,
      f: () => WF,
      j: () => tF,
      l: () => KF
    });
    var HF = pF(23);
    const oF = "touchSprintChanged";
    let vF = !0;

    function WF() {
      return vF
    }

    function tF(FF) {
      FF !== vF && (vF = FF, HF.l.Hq(oF, FF))
    }

    function KF(FF, jF) {
      return null !== FF && null !== jF && FF > jF
    }
  },
  10313: (FF, jF, pF) => {
    function HF(FF, jF) {
      return !FF.hidden && (jF || !FF.isRewardedAd)
    }

    function oF(FF) {
      return "object" === typeof FF ? FF.option : FF
    }

    function vF(FF, jF) {
      var pF;
      if ("dropdown" === (null === (pF = FF.userInput) || void 0 === pF ? void 0 : pF.type) && "object" === typeof FF.userInput.dropdownOptions[0]) {
        for (const pF of FF.userInput.dropdownOptions)
          if (oF(pF) === jF) return "object" === typeof pF ? pF.cost : FF.cost;
        console.error("Didn't find matching option for dropdown item. Item:", FF, "input:", jF)
      }
      return FF.cost
    }

    function WF(FF, jF, pF) {
      var HF;
      const oF = null !== (HF = pF.excludedPlayers) && void 0 !== HF ? HF : [jF];
      return FF.filter((FF => !oF.includes(FF)))
    }
    pF.d(jF, {
      e: () => vF,
      h: () => oF,
      i: () => WF,
      m: () => HF
    })
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);