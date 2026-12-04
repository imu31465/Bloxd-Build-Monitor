export const id = 180;
export const ids = [180];
export const modules = {
  10912: (FF, cF, IF) => {
    IF.d(cF, {
      c: () => dF,
      f: () => yF
    });
    var KF = IF(83),
      sF = IF(34),
      AF = IF(3874),
      uF = IF(5187),
      iF = IF(1307),
      bF = IF(10919);
    const oF = 6,
      rF = 4,
      GF = ["HudMove-inventory", "HudLocked-inventory"];

    function kF(FF) {
      let {
        left: cF,
        right: IF,
        height: KF,
        rowTop: sF,
        besideBottom: AF,
        obstacles: uF
      } = FF;
      const iF = uF.filter((FF => FF.left < IF + oF && FF.right > cF - oF));
      let bF = AF;
      for (let oF = 0; oF <= iF.length; oF++) {
        const FF = iF.filter((FF => FF.top < bF + rF && FF.bottom > bF - KF - rF));
        if (0 === FF.length) break;
        bF = Math.min(...FF.map((FF => FF.top))) - rF
      }
      return bF === AF ? null : Math.ceil(sF - bF)
    }

    function QF(FF) {
      let {
        start: cF,
        end: IF,
        width: KF,
        zoneRight: sF
      } = FF;
      const AF = Math.max(0, Math.floor(IF - cF - KF));
      return null === sF ? 0 : Math.min(AF, Math.max(0, Math.ceil(sF + oF - cF)))
    }

    function YF(FF) {
      var cF;
      const IF = FF.querySelector(".JoystickZone"),
        KF = null === IF || void 0 === IF ? void 0 : IF.getBoundingClientRect();
      if (!IF || !KF || 0 === KF.width) return null;
      const sF = null === (cF = IF.parentElement) || void 0 === cF ? void 0 : cF.getBoundingClientRect();
      return sF && sF.width > 0 ? Math.min(KF.right, sF.left + sF.width * zF) : KF.right
    }
    const zF = .35;

    function BF(FF) {
      return Array.from(FF.children).filter((FF => !FF.classList.contains("HotBarRow")))
    }

    function JF(FF) {
      return function(FF) {
        const cF = [],
          IF = (FF, KF) => {
            const sF = FF.getBoundingClientRect();
            if (sF.width > 0 && sF.height > 0) cF.push(FF);
            else if (KF < 2)
              for (const cF of Array.from(FF.children)) IF(cF, KF + 1)
          };
        for (const KF of FF) IF(KF, 0);
        return cF
      }(BF(FF).flatMap((FF => FF.classList.contains("AuraBarWrapper") ? [] : FF.classList.contains("BottomScreenStatBarList") ? Array.from(FF.children) : [FF]))).filter((FF => !FF.matches(SF)))
    }
    const SF = "[data-over-keys]",
      VF = 8;

    function tF(FF, cF, IF) {
      const KF = (FF.top + FF.bottom) / 2;
      let sF = FF.bottom;
      for (let uF = 0; uF <= cF.length; uF++) {
        const IF = sF - (FF.bottom - FF.top),
          AF = cF.filter((cF => cF.left < FF.right && cF.right > FF.left && cF.top < sF + VF && cF.bottom > IF));
        if (0 === AF.length) break;
        const uF = AF.reduce(((FF, cF) => cF.top < FF.top ? cF : FF));
        if (uF.top < KF && uF.bottom < FF.bottom) return 0;
        sF = uF.top - VF
      }
      const AF = Math.ceil(FF.bottom - sF);
      return FF.top - AF < IF ? 0 : AF
    }

    function RF(FF, cF) {
      var IF;
      const KF = null === (IF = FF.querySelector(":scope > .AuraBarWrapper")) || void 0 === IF ? void 0 : IF.getBoundingClientRect();
      return (KF && KF.height > 0 ? KF.top : cF) - rF
    }
    const pF = ".BottomScreenMessage, [data-passing-over-row]";

    function fF(FF, cF, IF, KF, sF) {
      const AF = FF => FF.map((FF => FF.getBoundingClientRect())),
        uF = kF({
          ...IF,
          obstacles: AF(IF.obstacles.filter((FF => !FF.matches(pF))))
        }),
        iF = cF.ownerDocument.defaultView,
        bF = `${null===iF||void 0===iF?void 0:iF.innerWidth}x${null===iF||void 0===iF?void 0:iF.innerHeight}:${KF}:${Math.round(IF.rowTop)}`,
        oF = FF.get(cF),
        rF = (null === oF || void 0 === oF ? void 0 : oF.at) === bF ? (GF = oF.rise, QF = uF, null === GF ? QF : null === QF ? GF : Math.max(GF, QF)) : uF;
      var GF, QF;
      const YF = kF({
        ...IF,
        besideBottom: null === rF ? IF.besideBottom : IF.rowTop - rF,
        obstacles: AF(IF.obstacles)
      });
      return sF && FF.set(cF, {
        at: bF,
        rise: rF
      }), null !== YF && void 0 !== YF ? YF : rF
    }

    function MF(FF, cF, IF, KF) {
      var sF;
      return (null === cF || void 0 === cF ? void 0 : cF.shift) !== IF.shift && FF.style.setProperty(KF.shift, `${IF.shift}px`), (null === cF || void 0 === cF ? void 0 : cF.rise) !== IF.rise && function(FF, cF, IF, KF) {
        FF.classList.toggle(cF, null !== KF), null === KF ? FF.style.removeProperty(IF) : FF.style.setProperty(IF, `${KF}px`)
      }(FF, KF.riseClass, KF.rise, IF.rise), (null !== (sF = null === cF || void 0 === cF ? void 0 : cF.shift) && void 0 !== sF ? sF : 0) !== IF.shift
    }
    const eF = new WeakMap,
      DF = new WeakMap,
      LF = new WeakMap,
      CF = new WeakMap,
      xF = "(orientation: portrait) and (max-width: 600px)";

    function aF(FF, cF) {
      const IF = FF.getBoundingClientRect();
      if (0 === IF.width) return null;
      const KF = [IF, ...Array.from(FF.children).filter((FF => !(FF => cF.contains(FF.classList.contains("ShopKey") ? "HudMove-shop" : "HudMove-bag"))(FF))).map((FF => FF.getBoundingClientRect())).filter((FF => FF.width > 0))];
      return {
        left: Math.min(...KF.map((FF => FF.left))),
        top: Math.min(...KF.map((FF => FF.top))),
        right: Math.max(...KF.map((FF => FF.right))),
        bottom: Math.max(...KF.map((FF => FF.bottom)))
      }
    }

    function qF(FF) {
      var cF, IF, KF;
      const sF = FF.documentElement.classList;
      if (!sF.contains("TouchHotbar") || !sF.contains("TouchHotbarKeysAbove") || GF.some((FF => sF.contains(FF))) || !1 !== (null === (cF = FF.defaultView) || void 0 === cF || null === (IF = cF.matchMedia) || void 0 === IF ? void 0 : IF.call(cF, xF).matches)) return !1;
      const AF = FF.querySelector(".HotBarContainer.Touch.KeysAbove .TouchInventoryKeys"),
        uF = null === AF || void 0 === AF ? void 0 : AF.closest(".BottomMiddleElements"),
        iF = null === AF || void 0 === AF ? void 0 : AF.parentElement,
        bF = null === iF || void 0 === iF ? void 0 : iF.querySelector(".HotBarGameItemsContainer");
      if (!AF || !uF || !iF || !bF || uF.classList.contains("TouchInventoryOpen") || AF.querySelector("[data-pressing]")) return !1;
      const oF = aF(AF, sF),
        rF = LF.get(uF),
        kF = {
          shift: 0,
          rise: null
        };
      let zF = 0;
      if (oF) {
        var BF;
        const cF = bF.getBoundingClientRect(),
          IF = oF.right - oF.left,
          KF = oF.bottom - oF.top;
        kF.shift = QF({
          start: cF.left,
          end: cF.right,
          width: IF,
          zoneRight: YF(FF)
        });
        const AF = iF.getBoundingClientRect().top,
          GF = RF(uF, AF),
          SF = JF(uF).filter((FF => !FF.classList.contains("BottomScreenMessage"))),
          VF = (null !== (BF = null === rF || void 0 === rF ? void 0 : rF.shift) && void 0 !== BF ? BF : 0) === kF.shift,
          tF = (FF, sF) => {
            const iF = cF.left + sF;
            return fF(FF, uF, {
              left: iF,
              right: iF + IF,
              height: KF,
              rowTop: AF,
              besideBottom: GF,
              obstacles: SF
            }, `${Math.round(cF.left)}+${sF}:${Math.round(IF)}x${Math.round(KF)}`, VF)
          };
        if (kF.rise = tF(eF, kF.shift), 0 !== kF.shift && (sF.contains("HudMove-shop") || sF.contains("HudMove-bag"))) {
          const FF = FF => null === FF ? GF : AF - FF;
          zF = Math.round(FF(tF(DF, 0)) - FF(kF.rise))
        }
      }
      return LF.set(uF, kF), (null !== (KF = CF.get(uF)) && void 0 !== KF ? KF : 0) !== zF && (0 === zF ? uF.style.removeProperty("--touch-keys-above-moved-drop") : uF.style.setProperty("--touch-keys-above-moved-drop", `${zF}px`), CF.set(uF, zF)), MF(uF, rF, kF, {
        shift: "--touch-keys-above-shift",
        riseClass: "KeysAboveUp",
        rise: "--touch-keys-above-rise"
      })
    }
    const PF = new WeakMap,
      TF = new WeakMap;

    function dF(FF) {
      XF(FF) && XF(FF),
        function(FF) {
          qF(FF) && qF(FF)
        }(FF),
        function(FF) {
          const cF = FF.querySelector(".BottomMiddleElements"),
            IF = cF ? Array.from(cF.querySelectorAll(SF)) : [];
          if (0 === IF.length || FF.querySelector(".HotBarContainer.Touch .TouchInventoryKey[data-pressing]")) return;
          const KF = Array.from(FF.querySelectorAll(".HotBarContainer.Touch .TouchInventoryKey")).map(bF.b).filter((FF => null !== FF));
          for (const sF of IF) {
            const FF = sF.getBoundingClientRect(),
              cF = parseFloat(sF.style.getPropertyValue("--over-keys-lift")) || 0,
              IF = FF.width > 0 ? tF({
                left: FF.left,
                top: FF.top + cF,
                right: FF.right,
                bottom: FF.bottom + cF
              }, KF, 0) : 0;
            IF !== cF && (0 === IF ? sF.style.removeProperty("--over-keys-lift") : sF.style.setProperty("--over-keys-lift", `${IF}px`))
          }
        }(FF)
    }

    function XF(FF) {
      var cF, IF, KF;
      const sF = FF.documentElement.classList;
      if (!sF.contains("TouchHotbar") || sF.contains("TouchHotbarKeysAbove") || GF.some((FF => sF.contains(FF))) || null === (cF = FF.defaultView) || void 0 === cF || null === (IF = cF.matchMedia) || void 0 === IF || !IF.call(cF, iF.c).matches) return !1;
      const AF = FF.querySelector(".HotBarContainer.Touch .TouchInventoryKey.ShopKey"),
        uF = null === AF || void 0 === AF ? void 0 : AF.parentElement,
        bF = null === AF || void 0 === AF ? void 0 : AF.closest(".BottomMiddleElements"),
        oF = null === bF || void 0 === bF ? void 0 : bF.querySelector(".HotBarContainer.Touch .HotBarGameItemsContainer");
      if (!AF || !uF || !bF || !oF || bF.classList.contains("TouchInventoryOpen")) return !1;
      const rF = AF.getBoundingClientRect();
      if (0 === rF.width) return !1;
      const kF = oF.getBoundingClientRect(),
        zF = uF.getBoundingClientRect().top,
        BF = QF({
          start: kF.left,
          end: kF.right,
          width: rF.width,
          zoneRight: YF(FF)
        }),
        SF = PF.get(bF),
        VF = kF.left + BF,
        tF = {
          shift: BF,
          rise: fF(TF, bF, {
            left: VF,
            right: VF + rF.width,
            height: rF.height,
            rowTop: zF,
            besideBottom: RF(bF, zF),
            obstacles: JF(bF)
          }, `${BF}:${Math.round(rF.width)}`, (null !== (KF = null === SF || void 0 === SF ? void 0 : SF.shift) && void 0 !== KF ? KF : 0) === BF)
        };
      return PF.set(bF, tF), MF(bF, SF, tF, {
        shift: "--touch-shop-above-shift",
        riseClass: "ShopAboveUp",
        rise: "--touch-shop-above-rise"
      })
    }

    function yF(FF, cF, IF) {
      (0, KF.useLayoutEffect)((() => {
        var cF;
        const KF = null === (cF = FF.current) || void 0 === cF ? void 0 : cF.closest(".BottomMiddleElements");
        if (!KF || IF) return;
        const iF = new ResizeObserver((() => {
            GF(!1)
          })),
          bF = () => {
            iF.disconnect();
            const FF = document.querySelector(".JoystickZone");
            for (const cF of [FF, KF, KF.querySelector(".HotBarGameItemsContainer"), ...JF(KF), ...KF.querySelectorAll(SF)]) cF && iF.observe(cF)
          };
        let oF = null,
          rF = !1;
        const GF = FF => {
            rF ||= FF, oF ??= requestAnimationFrame((() => {
              oF = null, rF && (rF = !1, bF()), dF(document)
            }))
          },
          kF = new MutationObserver((() => {
            GF(!0)
          }));
        kF.observe(KF, {
          childList: !0
        });
        for (const FF of BF(KF)) kF.observe(FF, {
          childList: !0,
          subtree: !0
        });
        dF(document), bF();
        const QF = () => {
            GF(!0)
          },
          YF = [(0, sF.o)(AF.e, QF), (0, sF.o)(uF.b, QF)],
          zF = new MutationObserver((() => {
            GF(!1)
          }));
        return FF.current && zF.observe(FF.current, {
          attributes: !0,
          attributeFilter: ["data-pressing"],
          subtree: !0
        }), () => {
          zF.disconnect(), null !== oF && cancelAnimationFrame(oF), iF.disconnect(), kF.disconnect();
          for (const FF of YF) FF()
        }
      }), [FF, cF, IF])
    }
  },
  10919: (FF, cF, IF) => {
    IF.d(cF, {
      b: () => GF,
      d: () => zF
    });
    var KF = IF(83),
      sF = IF(34),
      AF = IF(10897),
      uF = IF(3874),
      iF = IF(10910),
      bF = IF(10901),
      oF = IF(5187);

    function rF(FF) {
      const cF = FF.getBoundingClientRect();
      return cF.width > 0 && cF.height > 0 ? (0, AF.i)(cF) : null
    }

    function GF(FF) {
      if (FF.classList.contains("TouchInventoryKey") && FF.classList.contains("Hidden")) return null;
      const cF = FF.ownerDocument.documentElement.classList,
        IF = FF.classList.contains("ShopKey") ? "HudHide-shop" : FF.classList.contains("BagKey") ? "HudHide-bag" : null;
      return null !== IF && (cF.contains(IF) || cF.contains("HudHide-inventory")) ? null : rF(FF)
    }

    function kF(FF) {
      const cF = rF(FF),
        IF = FF.firstElementChild;
      if (null === cF) return null;
      const {
        x: KF,
        y: sF
      } = (0, AF.c)(cF), uF = IF.offsetWidth / 2, iF = IF.offsetHeight / 2;
      return {
        left: KF - uF,
        top: sF - iF,
        right: KF + uF,
        bottom: sF + iF
      }
    }
    const QF = `.TouchInventoryKey, .TouchSprintKey, ${uF.d}`;

    function YF(FF, cF) {
      const IF = cF.map((cF => {
        const IF = FF.ownerDocument.createElement("div");
        return IF.className = `TouchSlotProbe TouchSlot${cF}`, {
          slot: cF,
          probe: IF
        }
      }));
      FF.append(...IF.map((FF => {
        let {
          probe: cF
        } = FF;
        return cF
      })));
      try {
        const KF = IF.map((FF => {
          let {
            slot: cF,
            probe: IF
          } = FF;
          return {
            slot: cF,
            face: rF(IF)
          }
        }));
        if (KF.every((FF => {
            let {
              face: cF
            } = FF;
            return null === cF
          }))) return null;
        const sF = [...FF.querySelectorAll(":scope > .TouchKeyHit")].filter((FF => FF.classList.contains("BoostKey") || !cF.some((cF => FF.classList.contains(`TouchSlot${cF}`))))).map(kF),
          uF = [...FF.ownerDocument.querySelectorAll(QF)].map(GF);
        return function(FF, cF) {
          const IF = [...cF],
            KF = [],
            sF = [];
          for (const {
              face: iF,
              slot: oF
            }
            of FF) null !== iF && (IF.some((FF => (0, AF.m)(iF, FF, bF.d))) ? sF.push(oF) : (KF.push(oF), IF.push(iF)));
          const uF = [...KF, ...sF];
          return FF.map((FF => {
            let {
              slot: cF,
              face: IF
            } = FF;
            return null === IF ? cF : uF.shift()
          }))
        }(KF, [...sF, ...uF].filter((FF => null !== FF)))
      } finally {
        for (const {
            probe: FF
          }
          of IF) FF.remove()
      }
    }

    function zF(FF, cF) {
      const [IF, AF] = (0, KF.useState)((() => (0, iF.k)(FF)));
      return (0, KF.useLayoutEffect)((() => {
        var IF;
        const KF = cF.current;
        if (!KF) return;
        const bF = (0, iF.k)(FF),
          rF = () => {
            const FF = YF(KF, bF);
            AF((cF => {
              const IF = null !== FF && void 0 !== FF ? FF : cF.length === bF.length ? cF : bF;
              return IF.join() === cF.join() ? cF : IF
            }))
          };
        rF(), window.addEventListener("resize", rF);
        const GF = "undefined" === typeof ResizeObserver ? null : new ResizeObserver(rF);
        null === GF || void 0 === GF || GF.observe(null !== (IF = KF.closest(".BottomRightElements")) && void 0 !== IF ? IF : KF);
        const kF = [(0, sF.o)(uF.e, rF), (0, sF.o)(oF.b, rF), (0, sF.o)(uF.s, rF)];
        return () => {
          window.removeEventListener("resize", rF), null === GF || void 0 === GF || GF.disconnect();
          for (const FF of kF) FF()
        }
      }), [FF, cF]), IF.length === (0, iF.k)(FF).length ? IF : (0, iF.k)(FF)
    }
  },
  10897: (FF, cF, IF) => {
    IF.d(cF, {
      A: () => kF,
      C: () => oF,
      G: () => YF,
      J: () => AF,
      c: () => sF,
      e: () => iF,
      i: () => KF,
      k: () => zF,
      m: () => QF,
      n: () => rF,
      p: () => uF,
      s: () => BF,
      u: () => GF,
      x: () => bF
    });
    const KF = FF => ({
      left: FF.left,
      top: FF.top,
      right: FF.right,
      bottom: FF.bottom
    });

    function sF(FF) {
      return {
        x: (FF.left + FF.right) / 2,
        y: (FF.top + FF.bottom) / 2
      }
    }

    function AF(FF) {
      return 0 === FF.length ? null : FF.reduce(((FF, cF) => ({
        left: Math.min(FF.left, cF.left),
        top: Math.min(FF.top, cF.top),
        right: Math.max(FF.right, cF.right),
        bottom: Math.max(FF.bottom, cF.bottom)
      })))
    }

    function uF(FF, cF) {
      const IF = Math.max(0, (cF - (FF.right - FF.left)) / 2),
        KF = Math.max(0, (cF - (FF.bottom - FF.top)) / 2);
      return {
        left: FF.left - IF,
        top: FF.top - KF,
        right: FF.right + IF,
        bottom: FF.bottom + KF
      }
    }

    function iF(FF, cF) {
      return cF.x >= FF.left && cF.x <= FF.right && cF.y >= FF.top && cF.y <= FF.bottom
    }

    function bF(FF, cF, IF) {
      let KF = null,
        AF = 1 / 0;
      for (const {
          id: sF,
          box: uF
        }
        of cF) {
        const cF = (uF.right - uF.left) * (uF.bottom - uF.top);
        iF(uF, FF) && cF < AF && (AF = cF, KF = sF)
      }
      if (null !== KF) return KF;
      let bF = 1 / 0;
      for (const {
          id: oF,
          box: rF
        }
        of cF) {
        if (!iF(uF(rF, IF), FF)) continue;
        const cF = sF(rF),
          AF = Math.hypot(FF.x - cF.x, FF.y - cF.y);
        AF < bF && (bF = AF, KF = oF)
      }
      return KF
    }

    function oF(FF, cF, IF) {
      return {
        left: IF.left,
        top: IF.top,
        right: FF - IF.right,
        bottom: cF - IF.bottom
      }
    }

    function rF(FF, cF, IF, KF) {
      const sF = (FF, cF, IF) => Math.max(Math.min(cF, 0), Math.min(Math.max(IF, 0), FF));
      return {
        x: sF(cF, KF.left - FF.left, KF.right - FF.right),
        y: sF(IF, KF.top - FF.top, KF.bottom - FF.bottom)
      }
    }

    function GF(FF, cF, IF, KF, sF) {
      const AF = FF.dx * KF + cF,
        uF = FF.dy * sF + IF,
        iF = FF => Math.max(-1, Math.min(1, FF));
      return {
        dx: iF(AF / KF),
        dy: iF(uF / sF)
      }
    }

    function kF(FF, cF, IF, KF) {
      return cF <= 0 || IF <= 0 ? 1 : Math.max(.05, Math.min(1, FF / cF, KF / IF))
    }

    function QF(FF, cF, IF) {
      return Math.min(FF.right, cF.right) - Math.max(FF.left, cF.left) > IF && Math.min(FF.bottom, cF.bottom) - Math.max(FF.top, cF.top) > IF
    }

    function YF(FF, cF) {
      const IF = (FF, cF, IF, KF) => cF - FF > KF - IF ? IF - FF > cF - KF ? KF - cF : IF - FF : FF < IF ? IF - FF : cF > KF ? KF - cF : 0;
      return {
        x: IF(FF.left, FF.right, cF.left, cF.right),
        y: IF(FF.top, FF.bottom, cF.top, cF.bottom)
      }
    }

    function zF(FF, cF, IF) {
      return QF(FF, {
        left: 0,
        top: 0,
        right: cF,
        bottom: IF
      }, 0)
    }

    function BF(FF, cF) {
      let {
        avoid: IF = null,
        bounds: KF = null
      } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {}, sF = 0, AF = 1 / 0;
      return FF.forEach(((FF, uF) => {
        const iF = cF.filter((cF => QF(FF, cF, 0))).length,
          bF = null !== KF && (FF.left < KF.left || FF.top < KF.top || FF.right > KF.right || FF.bottom > KF.bottom),
          oF = iF + (IF && QF(FF, IF, 0) ? 1e3 : 0) + (bF ? 1e6 : 0);
        oF < AF && (sF = uF, AF = oF)
      })), sF
    }
  },
  10890: (FF, cF, IF) => {
    IF.d(cF, {
      B: () => oF,
      D: () => QF,
      F: () => kF,
      G: () => GF,
      e: () => iF,
      i: () => tF,
      m: () => VF,
      n: () => SF,
      p: () => bF,
      q: () => YF,
      t: () => rF,
      x: () => pF,
      y: () => RF
    });
    var KF = IF(10897),
      sF = IF(3816);
    const AF = {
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
        ...Object.fromEntries(sF.H.map((FF => [FF, "menu"])))
      },
      uF = FF => sF.z.filter((cF => AF[cF] === FF)),
      iF = new Set(uF("cluster")),
      bF = new Set(uF("inventory")),
      oF = FF => "inventory" === FF || bF.has(FF),
      rF = FF => {
        const cF = AF[FF];
        return void 0 === cF ? [] : [cF, ...rF(cF)]
      },
      GF = FF => [FF, ...rF(FF)],
      kF = (FF, cF, IF) => "shop" === FF && cF ? IF("inventory") ? ["inventory"] : IF("bag") ? [FF, "bag"] : [FF] : [FF],
      QF = (FF, cF, IF, sF) => {
        const AF = FF => {
          const AF = cF[FF],
            {
              x: uF,
              y: iF
            } = AF && sF(FF) ? (0, KF.G)(AF, IF) : {
              x: 0,
              y: 0
            };
          return AF && {
            left: AF.left + uF,
            top: AF.top + iF,
            right: AF.right + uF,
            bottom: AF.bottom + iF
          }
        };
        return FF.flatMap((FF => {
          const uF = cF[FF];
          if ("inventory" !== FF || !uF || uF.right - uF.left <= IF.right - IF.left && uF.bottom - uF.top <= IF.bottom - IF.top) return [FF];
          const [iF, bF] = [AF("shop"), AF("bag")];
          return iF && bF && !(0, KF.m)(iF, bF, 0) ? ["shop", "bag"].filter(sF) : [FF]
        }))
      },
      YF = new Map([
        ["cluster", iF],
        ["inventory", bF]
      ]),
      zF = ["cluster"],
      BF = [...zF, ...sF.z.filter((FF => !zF.includes(FF) && !AF[FF]))],
      JF = FF => [FF, ...uF(FF).flatMap(JF)],
      SF = BF.flatMap(JF).map((FF => ({
        id: FF,
        label: `hudLayout:${FF}`,
        ...sF.x[FF],
        parent: AF[FF]
      }))),
      VF = Object.fromEntries(SF.map((FF => [FF.id, FF]))),
      tF = "data-hud-el";

    function RF(FF, cF, IF, KF) {
      const sF = IF(function(FF, cF) {
          return "attack" !== FF || cF ? VF[FF].label : "hudLayout:attackContext"
        }(FF, cF)),
        AF = KF[FF];
      return AF ? IF("hudLayout:slotWithKey", {
        slot: sF,
        key: AF
      }) : sF
    }

    function pF(FF, cF, IF, KF) {
      return FF.map((FF => RF(FF, cF, IF, KF))).join(", ")
    }
  },
  10910: (FF, cF, IF) => {
    IF.d(cF, {
      d: () => iF,
      f: () => AF,
      j: () => sF,
      k: () => uF,
      n: () => kF,
      p: () => oF,
      r: () => GF,
      u: () => rF,
      v: () => bF
    });
    var KF = IF(3816);
    const sF = ["J", "C", "A", "P", "U", "X", "G", "Z", "D"],
      AF = {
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

    function uF(FF) {
      return FF ? ["X"] : ["P", "X"]
    }
    const iF = Object.freeze({
      faces: null,
      names: Object.freeze({}),
      shop: !0,
      bag: !0,
      sprint: !0,
      items: null,
      rowIcons: KF.H,
      pinnedIcons: Object.freeze({
        rightOfCamera: null,
        leftEnd: null
      })
    });

    function bF(FF, cF, IF) {
      const KF = FF.querySelector(".InGameUi .TouchComponentsButtons");
      if (!KF) return iF;
      const AF = {},
        uF = {};
      for (const iF of sF) {
        const FF = KF.querySelector(`.TouchSlot${iF} > .TouchKey`);
        if (FF) {
          var bF, oF;
          AF[iF] = FF.cloneNode(!0);
          const cF = (null !== (bF = null === (oF = FF.querySelector(".TouchKeyLabel")) || void 0 === oF ? void 0 : oF.textContent) && void 0 !== bF ? bF : "").split(/\s+/).filter((FF => !/[\d\xd7]/.test(FF))).join(" ");
          cF && (uF[iF] = cF)
        }
      }
      const rF = cF => {
          const IF = FF.querySelector(`.InGameUi ${cF}`);
          return null !== IF && !IF.classList.contains("Hidden")
        },
        GF = [...FF.querySelectorAll(".InGameUi .HotBarContainer.Touch .HotBarGameItemsContainer .InvenItem")].map((FF => FF.cloneNode(!0)));
      return {
        faces: Object.keys(AF).length > 0 ? AF : null,
        names: uF,
        shop: rF(".TouchInventoryKey.ShopKey"),
        bag: rF(".TouchInventoryKey.BagKey"),
        sprint: rF(".TouchSprintHit"),
        items: GF.length > 0 ? GF : null,
        rowIcons: cF,
        pinnedIcons: IF
      }
    }

    function oF(FF, cF) {
      const {
        faces: IF
      } = FF;
      return null === IF || sF.some((FF => AF[FF] === cF && void 0 !== IF[FF]))
    }

    function rF(FF, cF) {
      const IF = {};
      for (const KF of [...uF(cF), "G"]) {
        const cF = FF.names[KF];
        cF && (IF[AF[KF]] = cF)
      }
      return IF
    }

    function GF(FF, cF) {
      const {
        faces: IF
      } = FF;
      if (null === IF) return [];
      const KF = new Set(Object.keys(IF).map((FF => AF[FF])));
      return uF(cF).filter((FF => !KF.has(AF[FF])))
    }

    function kF(FF, cF) {
      FF.replaceChildren(...[...cF.childNodes].map((FF => FF.cloneNode(!0))))
    }
  },
  10901: (FF, cF, IF) => {
    IF.d(cF, {
      d: () => iF,
      h: () => rF
    });
    var KF = IF(10897),
      sF = IF(10890),
      AF = IF(3816),
      uF = IF(3866);
    const iF = 2,
      bF = new Set(["effects"]),
      oF = (FF, cF, IF) => {
        const KF = (0, sF.t)(cF).includes(FF) ? FF : (0, sF.t)(FF).includes(cF) ? cF : null;
        if (null === KF || "joystick" === KF || "chat" === KF) return !1;
        const iF = KF === FF ? cF : FF;
        if ("menu" === KF) return (0, uF.t)(iF, IF.hudElements[iF]);
        if ("hotbar" !== KF || !(0, sF.B)(iF)) return !0;
        if ((0, AF.O)(IF.hudElements[iF]) || (0, AF.O)(IF.hudElements.inventory)) return !1;
        return !(IF.hudLocked.includes(iF) || IF.hudLocked.includes("inventory")) || (0, AF.M)(IF.hudElements.hotbar)
      };

    function rF(FF, cF, IF, rF) {
      const GF = FF => (0, sF.G)(FF).some((FF => (0, AF.u)(IF.hudElements, FF) || (0, uF.q)(FF, IF, rF)));
      if (GF(FF) || bF.has(FF)) return [];
      const kF = FF => {
          var cF, KF;
          return "bag" === FF && 1 !== (null !== (cF = null === (KF = IF.hudElements.shop) || void 0 === KF ? void 0 : KF[2]) && void 0 !== cF ? cF : 1) || (0, sF.G)(FF).some((FF => void 0 !== IF.hudElements[FF]))
        },
        QF = sF.q.get(FF),
        YF = cF.filter((cF => {
          let {
            id: IF
          } = cF;
          return QF ? QF.has(IF) && !GF(IF) : IF === FF
        })),
        zF = new Set;
      for (const sF of cF) sF.id === FF || null !== QF && void 0 !== QF && QF.has(sF.id) || zF.has(sF.id) || GF(sF.id) || bF.has(sF.id) || YF.some((FF => {
        let {
          id: cF,
          box: AF
        } = FF;
        return !oF(cF, sF.id, IF) && (kF(cF) || kF(sF.id)) && (0, KF.m)(AF, sF.box, iF)
      })) && zF.add(sF.id);
      return [...zF]
    }
  },
  10665: (FF, cF, IF) => {
    IF.d(cF, {
      b: () => sF,
      f: () => KF
    });
    const KF = "controllerOpenKeyboard",
      sF = "controllerKeyboardVisible"
  },
  10781: (FF, cF, IF) => {
    IF.d(cF, {
      d: () => JF,
      e: () => RF,
      h: () => tF,
      j: () => VF,
      n: () => pF,
      q: () => fF
    });
    var KF = IF(450),
      sF = IF(83),
      AF = IF(1710),
      uF = IF(1393),
      iF = IF(34),
      bF = IF(49),
      oF = IF(10772);
    const rF = "quickChatPhrases",
      GF = "quickChatCustomPhrasesChanged",
      kF = {
        "quickChat:gg": "gg",
        "quickChat:hi": "hi",
        "quickChat:thanks": "thanks",
        "quickChat:gl": "gl",
        "quickChat:brb": "brb",
        "quickChat:yes": "yes",
        "quickChat:no": "no",
        "quickChat:help": "help"
      },
      QF = FF => {
        if ("string" !== typeof FF) return null;
        const cF = FF.trim().slice(0, KF.wd).trim();
        return "" === cF || cF.startsWith("/") ? null : cF
      },
      YF = FF => {
        const cF = {};
        if (!Array.isArray(FF)) return cF;
        for (const IF of FF) {
          if (!Array.isArray(IF)) continue;
          const FF = oF.d.find((FF => kF[FF] === IF[0])),
            KF = QF(IF[1]);
          void 0 !== FF && null !== KF && (cF[FF] = KF)
        }
        return cF
      };
    let zF = YF(bF.g.getItem(rF));
    const BF = () => {
      zF = YF(bF.g.getItem(rF))
    };
    "undefined" !== typeof window && window.addEventListener("storage", (FF => {
      FF.key !== bF.g.userKeyToStorageKey(rF) && null !== FF.key || (BF(), iF.k.YG(GF, zF))
    }));
    const JF = () => zF,
      SF = FF => {
        zF = FF;
        const cF = (FF => oF.d.flatMap((cF => {
          const IF = FF[cF];
          return void 0 === IF ? [] : [
            [kF[cF], IF]
          ]
        })))(FF);
        0 === cF.length ? bF.g.removeItem(rF) : bF.g.setItem(rF, cF), iF.k.YG(GF, FF)
      },
      VF = (FF, cF, IF) => {
        const KF = QF(cF),
          sF = {
            ...zF
          };
        null === KF || KF === IF ? delete sF[FF] : sF[FF] = KF, sF[FF] !== zF[FF] && SF(sF)
      },
      tF = FF => {
        if (void 0 !== zF[FF]) {
          const cF = {
            ...zF
          };
          delete cF[FF], SF(cF)
        }
      },
      RF = () => {
        Object.keys(zF).length > 0 && SF({})
      },
      pF = () => (0, AF.g)(GF, zF),
      fF = () => {
        const {
          t: FF
        } = (0, uF.F)(), cF = pF();
        return (0, sF.useMemo)((() => oF.d.map((IF => {
          var KF;
          return null !== (KF = cF[IF]) && void 0 !== KF ? KF : FF(IF)
        }))), [FF, cF])
      }
  },
  10772: (FF, cF, IF) => {
    IF.d(cF, {
      c: () => AF,
      d: () => KF,
      h: () => sF
    });
    const KF = ["quickChat:gg", "quickChat:hi", "quickChat:thanks", "quickChat:gl", "quickChat:brb", "quickChat:yes", "quickChat:no", "quickChat:help"];
    const sF = new class {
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
      AF = (FF, cF, IF) => {
        if (!FF.startsWith("/")) return [];
        const KF = [];
        for (let sF = cF.length - 1; sF >= 0 && KF.length < IF; sF--) {
          const IF = cF[sF].trim();
          IF.startsWith(FF) && IF !== FF && !KF.includes(IF) && KF.push(IF)
        }
        return KF
      }
  },
  10880: (FF, cF, IF) => {
    IF.d(cF, {
      e: () => iF,
      h: () => bF
    });
    var KF = IF(26),
      sF = IF(1582),
      AF = IF(120);
    const uF = {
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

    function iF() {
      return (0, AF.isMobile)() && "function" === typeof navigator.vibrate
    }
    const bF = new class {
      constructor(FF) {
        this.deps = FF, this.lastAt = new Map, this.lastAnyAt = -1 / 0, this.playingUntil = -1 / 0, this.playingPriority = 0
      }
      play(FF, cF) {
        var IF;
        if (!this.deps.enabled()) return;
        const KF = uF[FF],
          sF = null !== cF && void 0 !== cF ? cF : KF.pattern;
        if (null === sF) return void console.warn("No vibration pattern for", FF);
        const AF = this.deps.now();
        AF - this.lastAnyAt < 40 && KF.priority < this.playingPriority || AF - (null !== (IF = this.lastAt.get(FF)) && void 0 !== IF ? IF : -1 / 0) < KF.minGapMs || AF < this.playingUntil && KF.priority < this.playingPriority || (this.lastAt.set(FF, AF), this.lastAnyAt = AF, this.playingUntil = AF + sF.reduce(((FF, cF) => FF + cF), 0), this.playingPriority = KF.priority, this.deps.vibrate(sF))
      }
    }({
      vibrate: FF => {
        navigator.vibrate([...FF])
      },
      now: () => performance.now(),
      enabled: () => iF() && KF.c.get("isTouchScreen") && KF.c.get("clientEscMenuOptions").vibration && !(0, sF.f)()
    })
  },
  10878: (FF, cF, IF) => {
    IF.d(cF, {
      b: () => sF,
      e: () => uF,
      i: () => iF,
      j: () => bF
    });
    var KF = IF(34);
    const sF = "touchSprintChanged";
    let AF = !0;

    function uF() {
      return AF
    }

    function iF(FF) {
      FF !== AF && (AF = FF, KF.k.YG(sF, FF))
    }

    function bF(FF, cF) {
      return null !== FF && null !== cF && FF > cF
    }
  },
  10763: (FF, cF, IF) => {
    function KF(FF, cF) {
      return !FF.hidden && (cF || !FF.isRewardedAd)
    }

    function sF(FF) {
      return "object" === typeof FF ? FF.option : FF
    }

    function AF(FF, cF) {
      var IF;
      if ("dropdown" === (null === (IF = FF.userInput) || void 0 === IF ? void 0 : IF.type) && "object" === typeof FF.userInput.dropdownOptions[0]) {
        for (const IF of FF.userInput.dropdownOptions)
          if (sF(IF) === cF) return "object" === typeof IF ? IF.cost : FF.cost;
        console.error("Didn't find matching option for dropdown item. Item:", FF, "input:", cF)
      }
      return FF.cost
    }

    function uF(FF, cF, IF) {
      var KF;
      const sF = null !== (KF = IF.excludedPlayers) && void 0 !== KF ? KF : [cF];
      return FF.filter((FF => !sF.includes(FF)))
    }
    IF.d(cF, {
      c: () => AF,
      d: () => sF,
      h: () => uF,
      k: () => KF
    })
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);