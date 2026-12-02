export const id = 177;
export const ids = [177];
export const modules = {
  10671: (VV, XV, PV) => {
    PV.d(XV, {
      b: () => zV,
      c: () => DV
    });
    var tV = PV(70),
      pV = PV(32),
      fV = PV(3860),
      IV = PV(5213),
      SV = PV(10673);
    const gV = 6,
      jV = 4,
      ZV = ["HudMove-inventory", "HudLocked-inventory"];

    function cV(VV) {
      let {
        left: XV,
        right: PV,
        height: tV,
        rowTop: pV,
        besideBottom: fV,
        obstacles: IV
      } = VV;
      const SV = IV.filter((VV => VV.left < PV + gV && VV.right > XV - gV));
      let ZV = fV;
      for (let gV = 0; gV <= SV.length; gV++) {
        const VV = SV.filter((VV => VV.top < ZV + jV && VV.bottom > ZV - tV - jV));
        if (0 === VV.length) break;
        ZV = Math.min(...VV.map((VV => VV.top))) - jV
      }
      return ZV === fV ? null : Math.ceil(pV - ZV)
    }

    function bV(VV) {
      let {
        start: XV,
        end: PV,
        width: tV,
        zoneRight: pV
      } = VV;
      const fV = Math.max(0, Math.floor(PV - XV - tV));
      return null === pV ? 0 : Math.min(fV, Math.max(0, Math.ceil(pV + gV - XV)))
    }

    function kV(VV) {
      var XV;
      const PV = VV.querySelector(".JoystickZone"),
        tV = null === PV || void 0 === PV ? void 0 : PV.getBoundingClientRect();
      if (!PV || !tV || 0 === tV.width) return null;
      const pV = null === (XV = PV.parentElement) || void 0 === XV ? void 0 : XV.getBoundingClientRect();
      return pV && pV.width > 0 ? Math.min(tV.right, pV.left + pV.width * LV) : tV.right
    }
    const LV = .35;

    function TV(VV) {
      return Array.from(VV.children).filter((VV => !VV.classList.contains("HotBarRow")))
    }

    function wV(VV) {
      return function(VV) {
        const XV = [],
          PV = (VV, tV) => {
            const pV = VV.getBoundingClientRect();
            if (pV.width > 0 && pV.height > 0) XV.push(VV);
            else if (tV < 2)
              for (const XV of Array.from(VV.children)) PV(XV, tV + 1)
          };
        for (const tV of VV) PV(tV, 0);
        return XV
      }(TV(VV).flatMap((VV => VV.classList.contains("AuraBarWrapper") ? [] : VV.classList.contains("BottomScreenStatBarList") ? Array.from(VV.children) : [VV]))).filter((VV => !VV.matches(nV)))
    }
    const nV = "[data-over-keys]",
      eV = 8;

    function sV(VV, XV, PV) {
      const tV = (VV.top + VV.bottom) / 2;
      let pV = VV.bottom;
      for (let IV = 0; IV <= XV.length; IV++) {
        const PV = pV - (VV.bottom - VV.top),
          fV = XV.filter((XV => XV.left < VV.right && XV.right > VV.left && XV.top < pV + eV && XV.bottom > PV));
        if (0 === fV.length) break;
        const IV = fV.reduce(((VV, XV) => XV.top < VV.top ? XV : VV));
        if (IV.top < tV && IV.bottom < VV.bottom) return 0;
        pV = IV.top - eV
      }
      const fV = Math.ceil(VV.bottom - pV);
      return VV.top - fV < PV ? 0 : fV
    }

    function YV(VV, XV) {
      var PV;
      const tV = null === (PV = VV.querySelector(":scope > .AuraBarWrapper")) || void 0 === PV ? void 0 : PV.getBoundingClientRect();
      return (tV && tV.height > 0 ? tV.top : XV) - jV
    }
    const UV = ".BottomScreenMessage, [data-passing-over-row]";

    function CV(VV, XV, PV, tV, pV) {
      const fV = VV => VV.map((VV => VV.getBoundingClientRect())),
        IV = cV({
          ...PV,
          obstacles: fV(PV.obstacles.filter((VV => !VV.matches(UV))))
        }),
        SV = XV.ownerDocument.defaultView,
        gV = `${null===SV||void 0===SV?void 0:SV.innerWidth}x${null===SV||void 0===SV?void 0:SV.innerHeight}:${tV}:${Math.round(PV.rowTop)}`,
        jV = VV.get(XV),
        ZV = (null === jV || void 0 === jV ? void 0 : jV.at) === gV ? (bV = jV.rise, kV = IV, null === bV ? kV : null === kV ? bV : Math.max(bV, kV)) : IV;
      var bV, kV;
      const LV = cV({
        ...PV,
        besideBottom: null === ZV ? PV.besideBottom : PV.rowTop - ZV,
        obstacles: fV(PV.obstacles)
      });
      return pV && VV.set(XV, {
        at: gV,
        rise: ZV
      }), null !== LV && void 0 !== LV ? LV : ZV
    }

    function lV(VV, XV, PV, tV) {
      var pV;
      return (null === XV || void 0 === XV ? void 0 : XV.shift) !== PV.shift && VV.style.setProperty(tV.shift, `${PV.shift}px`), (null === XV || void 0 === XV ? void 0 : XV.rise) !== PV.rise && function(VV, XV, PV, tV) {
        VV.classList.toggle(XV, null !== tV), null === tV ? VV.style.removeProperty(PV) : VV.style.setProperty(PV, `${tV}px`)
      }(VV, tV.riseClass, tV.rise, PV.rise), (null !== (pV = null === XV || void 0 === XV ? void 0 : XV.shift) && void 0 !== pV ? pV : 0) !== PV.shift
    }
    const EV = new WeakMap,
      OV = new WeakMap,
      FV = new WeakMap,
      KV = new WeakMap,
      rV = "(orientation: portrait) and (max-width: 600px)";

    function WV(VV, XV) {
      const PV = VV.getBoundingClientRect();
      if (0 === PV.width) return null;
      const tV = [PV, ...Array.from(VV.children).filter((VV => !(VV => XV.contains(VV.classList.contains("ShopKey") ? "HudMove-shop" : "HudMove-bag"))(VV))).map((VV => VV.getBoundingClientRect())).filter((VV => VV.width > 0))];
      return {
        left: Math.min(...tV.map((VV => VV.left))),
        top: Math.min(...tV.map((VV => VV.top))),
        right: Math.max(...tV.map((VV => VV.right))),
        bottom: Math.max(...tV.map((VV => VV.bottom)))
      }
    }

    function dV(VV) {
      var XV, PV, tV;
      const pV = VV.documentElement.classList;
      if (!pV.contains("TouchHotbar") || !pV.contains("TouchHotbarKeysAbove") || ZV.some((VV => pV.contains(VV))) || !1 !== (null === (XV = VV.defaultView) || void 0 === XV || null === (PV = XV.matchMedia) || void 0 === PV ? void 0 : PV.call(XV, rV).matches)) return !1;
      const fV = VV.querySelector(".HotBarContainer.Touch.KeysAbove .TouchInventoryKeys"),
        IV = null === fV || void 0 === fV ? void 0 : fV.closest(".BottomMiddleElements"),
        SV = null === fV || void 0 === fV ? void 0 : fV.parentElement,
        gV = null === SV || void 0 === SV ? void 0 : SV.querySelector(".HotBarGameItemsContainer");
      if (!fV || !IV || !SV || !gV || IV.classList.contains("TouchInventoryOpen") || fV.querySelector("[data-pressing]")) return !1;
      const jV = WV(fV, pV),
        cV = FV.get(IV),
        LV = {
          shift: 0,
          rise: null
        };
      let TV = 0;
      if (jV) {
        var nV;
        const XV = gV.getBoundingClientRect(),
          PV = jV.right - jV.left,
          tV = jV.bottom - jV.top;
        LV.shift = bV({
          start: XV.left,
          end: XV.right,
          width: PV,
          zoneRight: kV(VV)
        });
        const fV = SV.getBoundingClientRect().top,
          ZV = YV(IV, fV),
          eV = wV(IV).filter((VV => !VV.classList.contains("BottomScreenMessage"))),
          sV = (null !== (nV = null === cV || void 0 === cV ? void 0 : cV.shift) && void 0 !== nV ? nV : 0) === LV.shift,
          UV = (VV, pV) => {
            const SV = XV.left + pV;
            return CV(VV, IV, {
              left: SV,
              right: SV + PV,
              height: tV,
              rowTop: fV,
              besideBottom: ZV,
              obstacles: eV
            }, `${Math.round(XV.left)}+${pV}:${Math.round(PV)}x${Math.round(tV)}`, sV)
          };
        if (LV.rise = UV(EV, LV.shift), 0 !== LV.shift && (pV.contains("HudMove-shop") || pV.contains("HudMove-bag"))) {
          const VV = VV => null === VV ? ZV : fV - VV;
          TV = Math.round(VV(UV(OV, 0)) - VV(LV.rise))
        }
      }
      return FV.set(IV, LV), (null !== (tV = KV.get(IV)) && void 0 !== tV ? tV : 0) !== TV && (0 === TV ? IV.style.removeProperty("--touch-keys-above-moved-drop") : IV.style.setProperty("--touch-keys-above-moved-drop", `${TV}px`), KV.set(IV, TV)), lV(IV, cV, LV, {
        shift: "--touch-keys-above-shift",
        riseClass: "KeysAboveUp",
        rise: "--touch-keys-above-rise"
      })
    }
    const aV = new WeakMap,
      iV = new WeakMap;

    function zV(VV) {
      uV(VV) && uV(VV),
        function(VV) {
          dV(VV) && dV(VV)
        }(VV),
        function(VV) {
          const XV = VV.querySelector(".BottomMiddleElements"),
            PV = XV ? Array.from(XV.querySelectorAll(nV)) : [];
          if (0 === PV.length || VV.querySelector(".HotBarContainer.Touch .TouchInventoryKey[data-pressing]")) return;
          const tV = Array.from(VV.querySelectorAll(".HotBarContainer.Touch .TouchInventoryKey")).map(SV.b).filter((VV => null !== VV));
          for (const pV of PV) {
            const VV = pV.getBoundingClientRect(),
              XV = parseFloat(pV.style.getPropertyValue("--over-keys-lift")) || 0,
              PV = VV.width > 0 ? sV({
                left: VV.left,
                top: VV.top + XV,
                right: VV.right,
                bottom: VV.bottom + XV
              }, tV, 0) : 0;
            PV !== XV && (0 === PV ? pV.style.removeProperty("--over-keys-lift") : pV.style.setProperty("--over-keys-lift", `${PV}px`))
          }
        }(VV)
    }

    function uV(VV) {
      var XV, PV, tV;
      const pV = VV.documentElement.classList;
      if (!pV.contains("TouchHotbar") || pV.contains("TouchHotbarKeysAbove") || ZV.some((VV => pV.contains(VV))) || null === (XV = VV.defaultView) || void 0 === XV || null === (PV = XV.matchMedia) || void 0 === PV || !PV.call(XV, vV).matches) return !1;
      const fV = VV.querySelector(".HotBarContainer.Touch .TouchInventoryKey.ShopKey"),
        IV = null === fV || void 0 === fV ? void 0 : fV.parentElement,
        SV = null === fV || void 0 === fV ? void 0 : fV.closest(".BottomMiddleElements"),
        gV = null === SV || void 0 === SV ? void 0 : SV.querySelector(".HotBarContainer.Touch .HotBarGameItemsContainer");
      if (!fV || !IV || !SV || !gV || SV.classList.contains("TouchInventoryOpen")) return !1;
      const jV = fV.getBoundingClientRect();
      if (0 === jV.width) return !1;
      const cV = gV.getBoundingClientRect(),
        LV = IV.getBoundingClientRect().top,
        TV = bV({
          start: cV.left,
          end: cV.right,
          width: jV.width,
          zoneRight: kV(VV)
        }),
        nV = aV.get(SV),
        eV = cV.left + TV,
        sV = {
          shift: TV,
          rise: CV(iV, SV, {
            left: eV,
            right: eV + jV.width,
            height: jV.height,
            rowTop: LV,
            besideBottom: YV(SV, LV),
            obstacles: wV(SV)
          }, `${TV}:${Math.round(jV.width)}`, (null !== (tV = null === nV || void 0 === nV ? void 0 : nV.shift) && void 0 !== tV ? tV : 0) === TV)
        };
      return aV.set(SV, sV), lV(SV, nV, sV, {
        shift: "--touch-shop-above-shift",
        riseClass: "ShopAboveUp",
        rise: "--touch-shop-above-rise"
      })
    }
    const vV = "(orientation: landscape) and (max-height: 500px)";

    function DV(VV, XV, PV) {
      (0, tV.useLayoutEffect)((() => {
        var XV;
        const tV = null === (XV = VV.current) || void 0 === XV ? void 0 : XV.closest(".BottomMiddleElements");
        if (!tV || PV) return;
        const SV = new ResizeObserver((() => {
            cV(!1)
          })),
          gV = () => {
            SV.disconnect();
            const VV = document.querySelector(".JoystickZone");
            for (const XV of [VV, tV, tV.querySelector(".HotBarGameItemsContainer"), ...wV(tV), ...tV.querySelectorAll(nV)]) XV && SV.observe(XV)
          };
        let jV = null,
          ZV = !1;
        const cV = VV => {
            ZV ||= VV, jV ??= requestAnimationFrame((() => {
              jV = null, ZV && (ZV = !1, gV()), zV(document)
            }))
          },
          bV = new MutationObserver((() => {
            cV(!0)
          }));
        bV.observe(tV, {
          childList: !0
        });
        for (const VV of TV(tV)) bV.observe(VV, {
          childList: !0,
          subtree: !0
        });
        zV(document), gV();
        const kV = () => {
            cV(!0)
          },
          LV = [(0, pV.n)(fV.g, kV), (0, pV.n)(IV.c, kV)],
          eV = new MutationObserver((() => {
            cV(!1)
          }));
        return VV.current && eV.observe(VV.current, {
          attributes: !0,
          attributeFilter: ["data-pressing"],
          subtree: !0
        }), () => {
          eV.disconnect(), null !== jV && cancelAnimationFrame(jV), SV.disconnect(), bV.disconnect();
          for (const VV of LV) VV()
        }
      }), [VV, XV, PV])
    }
  },
  10673: (VV, XV, PV) => {
    PV.d(XV, {
      b: () => cV,
      c: () => TV
    });
    var tV = PV(70),
      pV = PV(32),
      fV = PV(10652),
      IV = PV(3860),
      SV = PV(10662),
      gV = PV(10659),
      jV = PV(5213);

    function ZV(VV) {
      const XV = VV.getBoundingClientRect();
      return XV.width > 0 && XV.height > 0 ? (0, fV.g)(XV) : null
    }

    function cV(VV) {
      const XV = VV.ownerDocument.documentElement.classList,
        PV = VV.classList.contains("ShopKey") ? "HudHide-shop" : VV.classList.contains("BagKey") ? "HudHide-bag" : null;
      return null !== PV && (XV.contains(PV) || XV.contains("HudHide-inventory")) ? null : ZV(VV)
    }

    function bV(VV) {
      const XV = ZV(VV),
        PV = VV.firstElementChild;
      if (null === XV) return null;
      const {
        x: tV,
        y: pV
      } = (0, fV.c)(XV), IV = PV.offsetWidth / 2, SV = PV.offsetHeight / 2;
      return {
        left: tV - IV,
        top: pV - SV,
        right: tV + IV,
        bottom: pV + SV
      }
    }
    const kV = `.TouchInventoryKey, .TouchSprintKey, ${IV.e}`;

    function LV(VV, XV) {
      const PV = XV.map((XV => {
        const PV = VV.ownerDocument.createElement("div");
        return PV.className = `TouchSlotProbe TouchSlot${XV}`, {
          slot: XV,
          probe: PV
        }
      }));
      VV.append(...PV.map((VV => {
        let {
          probe: XV
        } = VV;
        return XV
      })));
      try {
        const tV = PV.map((VV => {
          let {
            slot: XV,
            probe: PV
          } = VV;
          return {
            slot: XV,
            face: ZV(PV)
          }
        }));
        if (tV.every((VV => {
            let {
              face: XV
            } = VV;
            return null === XV
          }))) return null;
        const pV = [...VV.querySelectorAll(":scope > .TouchKeyHit")].filter((VV => VV.classList.contains("BoostKey") || !XV.some((XV => VV.classList.contains(`TouchSlot${XV}`))))).map(bV),
          IV = [...VV.ownerDocument.querySelectorAll(kV)].map(cV);
        return function(VV, XV) {
          const PV = [...XV],
            tV = [],
            pV = [];
          for (const {
              face: SV,
              slot: jV
            }
            of VV) null !== SV && (PV.some((VV => (0, fV.k)(SV, VV, gV.d))) ? pV.push(jV) : (tV.push(jV), PV.push(SV)));
          const IV = [...tV, ...pV];
          return VV.map((VV => {
            let {
              slot: XV,
              face: PV
            } = VV;
            return null === PV ? XV : IV.shift()
          }))
        }(tV, [...pV, ...IV].filter((VV => null !== VV)))
      } finally {
        for (const {
            probe: VV
          }
          of PV) VV.remove()
      }
    }

    function TV(VV, XV) {
      const [PV, fV] = (0, tV.useState)((() => (0, SV.l)(VV)));
      return (0, tV.useLayoutEffect)((() => {
        var PV;
        const tV = XV.current;
        if (!tV) return;
        const gV = (0, SV.l)(VV),
          ZV = () => {
            const VV = LV(tV, gV);
            fV((XV => {
              const PV = null !== VV && void 0 !== VV ? VV : XV.length === gV.length ? XV : gV;
              return PV.join() === XV.join() ? XV : PV
            }))
          };
        ZV(), window.addEventListener("resize", ZV);
        const cV = "undefined" === typeof ResizeObserver ? null : new ResizeObserver(ZV);
        null === cV || void 0 === cV || cV.observe(null !== (PV = tV.closest(".BottomRightElements")) && void 0 !== PV ? PV : tV);
        const bV = [(0, pV.n)(IV.g, ZV), (0, pV.n)(jV.c, ZV), (0, pV.n)(IV.u, ZV)];
        return () => {
          window.removeEventListener("resize", ZV), null === cV || void 0 === cV || cV.disconnect();
          for (const VV of bV) VV()
        }
      }), [VV, XV]), PV.length === (0, SV.l)(VV).length ? PV : (0, SV.l)(VV)
    }
  },
  10652: (VV, XV, PV) => {
    PV.d(XV, {
      B: () => jV,
      F: () => LV,
      I: () => fV,
      c: () => pV,
      d: () => SV,
      g: () => tV,
      i: () => TV,
      k: () => kV,
      l: () => ZV,
      p: () => IV,
      q: () => wV,
      u: () => cV,
      y: () => gV,
      z: () => bV
    });
    const tV = VV => ({
      left: VV.left,
      top: VV.top,
      right: VV.right,
      bottom: VV.bottom
    });

    function pV(VV) {
      return {
        x: (VV.left + VV.right) / 2,
        y: (VV.top + VV.bottom) / 2
      }
    }

    function fV(VV) {
      return 0 === VV.length ? null : VV.reduce(((VV, XV) => ({
        left: Math.min(VV.left, XV.left),
        top: Math.min(VV.top, XV.top),
        right: Math.max(VV.right, XV.right),
        bottom: Math.max(VV.bottom, XV.bottom)
      })))
    }

    function IV(VV, XV) {
      const PV = Math.max(0, (XV - (VV.right - VV.left)) / 2),
        tV = Math.max(0, (XV - (VV.bottom - VV.top)) / 2);
      return {
        left: VV.left - PV,
        top: VV.top - tV,
        right: VV.right + PV,
        bottom: VV.bottom + tV
      }
    }

    function SV(VV, XV) {
      return XV.x >= VV.left && XV.x <= VV.right && XV.y >= VV.top && XV.y <= VV.bottom
    }

    function gV(VV, XV, PV) {
      let tV = null,
        fV = 1 / 0;
      for (const {
          id: pV,
          box: IV
        }
        of XV) {
        const XV = (IV.right - IV.left) * (IV.bottom - IV.top);
        SV(IV, VV) && XV < fV && (fV = XV, tV = pV)
      }
      if (null !== tV) return tV;
      let gV = 1 / 0;
      for (const {
          id: jV,
          box: ZV
        }
        of XV) {
        if (!SV(IV(ZV, PV), VV)) continue;
        const XV = pV(ZV),
          fV = Math.hypot(VV.x - XV.x, VV.y - XV.y);
        fV < gV && (gV = fV, tV = jV)
      }
      return tV
    }

    function jV(VV, XV, PV) {
      return {
        left: PV.left,
        top: PV.top,
        right: VV - PV.right,
        bottom: XV - PV.bottom
      }
    }

    function ZV(VV, XV, PV, tV) {
      const pV = (VV, XV, PV) => Math.max(Math.min(XV, 0), Math.min(Math.max(PV, 0), VV));
      return {
        x: pV(XV, tV.left - VV.left, tV.right - VV.right),
        y: pV(PV, tV.top - VV.top, tV.bottom - VV.bottom)
      }
    }

    function cV(VV, XV, PV, tV, pV) {
      const fV = VV.dx * tV + XV,
        IV = VV.dy * pV + PV,
        SV = VV => Math.max(-1, Math.min(1, VV));
      return {
        dx: SV(fV / tV),
        dy: SV(IV / pV)
      }
    }

    function bV(VV, XV, PV, tV) {
      return XV <= 0 || PV <= 0 ? 1 : Math.max(.05, Math.min(1, VV / XV, tV / PV))
    }

    function kV(VV, XV, PV) {
      return Math.min(VV.right, XV.right) - Math.max(VV.left, XV.left) > PV && Math.min(VV.bottom, XV.bottom) - Math.max(VV.top, XV.top) > PV
    }

    function LV(VV, XV) {
      const PV = (VV, XV, PV, tV) => XV - VV > tV - PV ? PV - VV > XV - tV ? tV - XV : PV - VV : VV < PV ? PV - VV : XV > tV ? tV - XV : 0;
      return {
        x: PV(VV.left, VV.right, XV.left, XV.right),
        y: PV(VV.top, VV.bottom, XV.top, XV.bottom)
      }
    }

    function TV(VV, XV, PV) {
      return kV(VV, {
        left: 0,
        top: 0,
        right: XV,
        bottom: PV
      }, 0)
    }

    function wV(VV, XV) {
      let {
        avoid: PV = null,
        bounds: tV = null
      } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {}, pV = 0, fV = 1 / 0;
      return VV.forEach(((VV, IV) => {
        const SV = XV.filter((XV => kV(VV, XV, 0))).length,
          gV = null !== tV && (VV.left < tV.left || VV.top < tV.top || VV.right > tV.right || VV.bottom > tV.bottom),
          jV = SV + (PV && kV(VV, PV, 0) ? 1e3 : 0) + (gV ? 1e6 : 0);
        jV < fV && (pV = IV, fV = jV)
      })), pV
    }
  },
  10649: (VV, XV, PV) => {
    PV.d(XV, {
      A: () => UV,
      C: () => jV,
      G: () => kV,
      I: () => bV,
      L: () => cV,
      e: () => SV,
      h: () => YV,
      l: () => sV,
      p: () => eV,
      q: () => gV,
      t: () => LV,
      v: () => ZV,
      z: () => CV
    });
    var tV = PV(10652),
      pV = PV(3771);
    const fV = {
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
        ...Object.fromEntries(pV.D.map((VV => [VV, "menu"])))
      },
      IV = VV => pV.A.filter((XV => fV[XV] === VV)),
      SV = new Set(IV("cluster")),
      gV = new Set(IV("inventory")),
      jV = VV => "inventory" === VV || gV.has(VV),
      ZV = VV => {
        const XV = fV[VV];
        return void 0 === XV ? [] : [XV, ...ZV(XV)]
      },
      cV = VV => [VV, ...ZV(VV)],
      bV = (VV, XV, PV) => "shop" === VV && XV ? PV("inventory") ? ["inventory"] : PV("bag") ? [VV, "bag"] : [VV] : [VV],
      kV = (VV, XV, PV, pV) => {
        const fV = VV => {
          const fV = XV[VV],
            {
              x: IV,
              y: SV
            } = fV && pV(VV) ? (0, tV.F)(fV, PV) : {
              x: 0,
              y: 0
            };
          return fV && {
            left: fV.left + IV,
            top: fV.top + SV,
            right: fV.right + IV,
            bottom: fV.bottom + SV
          }
        };
        return VV.flatMap((VV => {
          const IV = XV[VV];
          if ("inventory" !== VV || !IV || IV.right - IV.left <= PV.right - PV.left && IV.bottom - IV.top <= PV.bottom - PV.top) return [VV];
          const [SV, gV] = [fV("shop"), fV("bag")];
          return SV && gV && !(0, tV.k)(SV, gV, 0) ? ["shop", "bag"].filter(pV) : [VV]
        }))
      },
      LV = new Map([
        ["cluster", SV],
        ["inventory", gV]
      ]),
      TV = ["cluster"],
      wV = [...TV, ...pV.A.filter((VV => !TV.includes(VV) && !fV[VV]))],
      nV = VV => [VV, ...IV(VV).flatMap(nV)],
      eV = wV.flatMap(nV).map((VV => ({
        id: VV,
        label: `hudLayout:${VV}`,
        ...pV.w[VV],
        parent: fV[VV]
      }))),
      sV = Object.fromEntries(eV.map((VV => [VV.id, VV]))),
      YV = "data-hud-el";

    function UV(VV, XV, PV, tV) {
      const pV = PV(function(VV, XV) {
          return "attack" !== VV || XV ? sV[VV].label : "hudLayout:attackContext"
        }(VV, XV)),
        fV = tV[VV];
      return fV ? PV("hudLayout:slotWithKey", {
        slot: pV,
        key: fV
      }) : pV
    }

    function CV(VV, XV, PV, tV) {
      return VV.map((VV => UV(VV, XV, PV, tV))).join(", ")
    }
  },
  10662: (VV, XV, PV) => {
    PV.d(XV, {
      c: () => SV,
      g: () => fV,
      i: () => pV,
      l: () => IV,
      p: () => bV,
      q: () => jV,
      u: () => cV,
      x: () => ZV,
      z: () => gV
    });
    var tV = PV(3771);
    const pV = ["J", "C", "A", "P", "U", "X", "G", "Z", "D"],
      fV = {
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

    function IV(VV) {
      return VV ? ["X"] : ["P", "X"]
    }
    const SV = Object.freeze({
      faces: null,
      names: Object.freeze({}),
      shop: !0,
      bag: !0,
      sprint: !0,
      items: null,
      rowIcons: tV.D,
      pinnedIcons: Object.freeze({
        rightOfCamera: null,
        leftEnd: null
      })
    });

    function gV(VV, XV, PV) {
      const tV = VV.querySelector(".InGameUi .TouchComponentsButtons");
      if (!tV) return SV;
      const fV = {},
        IV = {};
      for (const SV of pV) {
        const VV = tV.querySelector(`.TouchSlot${SV} > .TouchKey`);
        if (VV) {
          var gV, jV;
          fV[SV] = VV.cloneNode(!0);
          const XV = (null !== (gV = null === (jV = VV.querySelector(".TouchKeyLabel")) || void 0 === jV ? void 0 : jV.textContent) && void 0 !== gV ? gV : "").split(/\s+/).filter((VV => !/[\d\xd7]/.test(VV))).join(" ");
          XV && (IV[SV] = XV)
        }
      }
      const ZV = XV => {
          const PV = VV.querySelector(`.InGameUi ${XV}`);
          return null !== PV && !PV.classList.contains("Hidden")
        },
        cV = [...VV.querySelectorAll(".InGameUi .HotBarContainer.Touch .HotBarGameItemsContainer .InvenItem")].map((VV => VV.cloneNode(!0)));
      return {
        faces: Object.keys(fV).length > 0 ? fV : null,
        names: IV,
        shop: ZV(".TouchInventoryKey.ShopKey"),
        bag: ZV(".TouchInventoryKey.BagKey"),
        sprint: ZV(".TouchSprintHit"),
        items: cV.length > 0 ? cV : null,
        rowIcons: XV,
        pinnedIcons: PV
      }
    }

    function jV(VV, XV) {
      const {
        faces: PV
      } = VV;
      return null === PV || pV.some((VV => fV[VV] === XV && void 0 !== PV[VV]))
    }

    function ZV(VV, XV) {
      const PV = {};
      for (const tV of [...IV(XV), "G"]) {
        const XV = VV.names[tV];
        XV && (PV[fV[tV]] = XV)
      }
      return PV
    }

    function cV(VV, XV) {
      const {
        faces: PV
      } = VV;
      if (null === PV) return [];
      const tV = new Set(Object.keys(PV).map((VV => fV[VV])));
      return IV(XV).filter((VV => !tV.has(fV[VV])))
    }

    function bV(VV, XV) {
      VV.replaceChildren(...[...XV.childNodes].map((VV => VV.cloneNode(!0))))
    }
  },
  10659: (VV, XV, PV) => {
    PV.d(XV, {
      d: () => SV,
      e: () => ZV
    });
    var tV = PV(10652),
      pV = PV(10649),
      fV = PV(3771),
      IV = PV(3839);
    const SV = 2,
      gV = new Set(["effects"]),
      jV = (VV, XV, PV) => {
        const tV = (0, pV.v)(XV).includes(VV) ? VV : (0, pV.v)(VV).includes(XV) ? XV : null;
        if (null === tV || "joystick" === tV || "chat" === tV) return !1;
        const SV = tV === VV ? XV : VV;
        if ("menu" === tV) return (0, IV.t)(SV, PV.hudElements[SV]);
        if ("hotbar" !== tV || !(0, pV.C)(SV)) return !0;
        if ((0, fV.K)(PV.hudElements[SV]) || (0, fV.K)(PV.hudElements.inventory)) return !1;
        return !(PV.hudLocked.includes(SV) || PV.hudLocked.includes("inventory")) || (0, fV.H)(PV.hudElements.hotbar)
      };

    function ZV(VV, XV, PV, ZV) {
      const cV = VV => (0, pV.L)(VV).some((VV => (0, fV.v)(PV.hudElements, VV) || (0, IV.r)(VV, PV, ZV)));
      if (cV(VV) || gV.has(VV)) return [];
      const bV = VV => {
          var XV, tV;
          return "bag" === VV && 1 !== (null !== (XV = null === (tV = PV.hudElements.shop) || void 0 === tV ? void 0 : tV[2]) && void 0 !== XV ? XV : 1) || (0, pV.L)(VV).some((VV => void 0 !== PV.hudElements[VV]))
        },
        kV = pV.t.get(VV),
        LV = XV.filter((XV => {
          let {
            id: PV
          } = XV;
          return kV ? kV.has(PV) && !cV(PV) : PV === VV
        })),
        TV = new Set;
      for (const pV of XV) pV.id === VV || null !== kV && void 0 !== kV && kV.has(pV.id) || TV.has(pV.id) || cV(pV.id) || gV.has(pV.id) || LV.some((VV => {
        let {
          id: XV,
          box: fV
        } = VV;
        return !jV(XV, pV.id, PV) && (bV(XV) || bV(pV.id)) && (0, tV.k)(fV, pV.box, SV)
      })) && TV.add(pV.id);
      return [...TV]
    }
  },
  10397: (VV, XV, PV) => {
    PV.d(XV, {
      c: () => pV,
      d: () => tV
    });
    const tV = "controllerOpenKeyboard",
      pV = "controllerKeyboardVisible"
  },
  10531: (VV, XV, PV) => {
    PV.d(XV, {
      b: () => nV,
      d: () => UV,
      e: () => YV,
      i: () => sV,
      m: () => CV,
      n: () => lV
    });
    var tV = PV(411),
      pV = PV(70),
      fV = PV(1728),
      IV = PV(1338),
      SV = PV(32),
      gV = PV(42),
      jV = PV(10522);
    const ZV = "quickChatPhrases",
      cV = "quickChatCustomPhrasesChanged",
      bV = {
        "quickChat:gg": "gg",
        "quickChat:hi": "hi",
        "quickChat:thanks": "thanks",
        "quickChat:gl": "gl",
        "quickChat:brb": "brb",
        "quickChat:yes": "yes",
        "quickChat:no": "no",
        "quickChat:help": "help"
      },
      kV = VV => {
        if ("string" !== typeof VV) return null;
        const XV = VV.trim().slice(0, tV.md).trim();
        return "" === XV || XV.startsWith("/") ? null : XV
      },
      LV = VV => {
        const XV = {};
        if (!Array.isArray(VV)) return XV;
        for (const PV of VV) {
          if (!Array.isArray(PV)) continue;
          const VV = jV.f.find((VV => bV[VV] === PV[0])),
            tV = kV(PV[1]);
          void 0 !== VV && null !== tV && (XV[VV] = tV)
        }
        return XV
      };
    let TV = LV(gV.l.getItem(ZV));
    const wV = () => {
      TV = LV(gV.l.getItem(ZV))
    };
    "undefined" !== typeof window && window.addEventListener("storage", (VV => {
      VV.key !== gV.l.userKeyToStorageKey(ZV) && null !== VV.key || (wV(), SV.j.mZ(cV, TV))
    }));
    const nV = () => TV,
      eV = VV => {
        TV = VV;
        const XV = (VV => jV.f.flatMap((XV => {
          const PV = VV[XV];
          return void 0 === PV ? [] : [
            [bV[XV], PV]
          ]
        })))(VV);
        0 === XV.length ? gV.l.removeItem(ZV) : gV.l.setItem(ZV, XV), SV.j.mZ(cV, VV)
      },
      sV = (VV, XV, PV) => {
        const tV = kV(XV),
          pV = {
            ...TV
          };
        null === tV || tV === PV ? delete pV[VV] : pV[VV] = tV, pV[VV] !== TV[VV] && eV(pV)
      },
      YV = VV => {
        if (void 0 !== TV[VV]) {
          const XV = {
            ...TV
          };
          delete XV[VV], eV(XV)
        }
      },
      UV = () => {
        Object.keys(TV).length > 0 && eV({})
      },
      CV = () => (0, fV.j)(cV, TV),
      lV = () => {
        const {
          t: VV
        } = (0, IV.F)(), XV = CV();
        return (0, pV.useMemo)((() => jV.f.map((PV => {
          var tV;
          return null !== (tV = XV[PV]) && void 0 !== tV ? tV : VV(PV)
        }))), [VV, XV])
      }
  },
  10522: (VV, XV, PV) => {
    PV.d(XV, {
      e: () => fV,
      f: () => tV,
      j: () => pV
    });
    const tV = ["quickChat:gg", "quickChat:hi", "quickChat:thanks", "quickChat:gl", "quickChat:brb", "quickChat:yes", "quickChat:no", "quickChat:help"];
    const pV = new class {
        constructor() {
          this.lastSendMs = -1 / 0
        }
        claim(VV) {
          return !(VV - this.lastSendMs < 2e3) && (this.lastSendMs = VV, !0)
        }
        nextClaimMs() {
          return this.lastSendMs + 2e3
        }
      },
      fV = (VV, XV, PV) => {
        if (!VV.startsWith("/")) return [];
        const tV = [];
        for (let pV = XV.length - 1; pV >= 0 && tV.length < PV; pV--) {
          const PV = XV[pV].trim();
          PV.startsWith(VV) && PV !== VV && !tV.includes(PV) && tV.push(PV)
        }
        return tV
      }
  },
  10632: (VV, XV, PV) => {
    PV.d(XV, {
      d: () => SV,
      g: () => gV
    });
    var tV = PV(24),
      pV = PV(1559),
      fV = PV(112);
    const IV = {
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

    function SV() {
      return (0, fV.isMobile)() && "function" === typeof navigator.vibrate
    }
    const gV = new class {
      constructor(VV) {
        this.deps = VV, this.lastAt = new Map, this.lastAnyAt = -1 / 0, this.playingUntil = -1 / 0, this.playingPriority = 0
      }
      play(VV, XV) {
        var PV;
        if (!this.deps.enabled()) return;
        const tV = IV[VV],
          pV = null !== XV && void 0 !== XV ? XV : tV.pattern;
        if (null === pV) return void console.warn("No vibration pattern for", VV);
        const fV = this.deps.now();
        fV - this.lastAnyAt < 40 && tV.priority < this.playingPriority || fV - (null !== (PV = this.lastAt.get(VV)) && void 0 !== PV ? PV : -1 / 0) < tV.minGapMs || fV < this.playingUntil && tV.priority < this.playingPriority || (this.lastAt.set(VV, fV), this.lastAnyAt = fV, this.playingUntil = fV + pV.reduce(((VV, XV) => VV + XV), 0), this.playingPriority = tV.priority, this.deps.vibrate(pV))
      }
    }({
      vibrate: VV => {
        navigator.vibrate([...VV])
      },
      now: () => performance.now(),
      enabled: () => SV() && tV.b.get("isTouchScreen") && tV.b.get("clientEscMenuOptions").vibration && !(0, pV.f)()
    })
  },
  10624: (VV, XV, PV) => {
    PV.d(XV, {
      e: () => pV,
      i: () => IV,
      m: () => SV,
      n: () => gV
    });
    var tV = PV(32);
    const pV = "touchSprintChanged";
    let fV = !0;

    function IV() {
      return fV
    }

    function SV(VV) {
      VV !== fV && (fV = VV, tV.j.mZ(pV, VV))
    }

    function gV(VV, XV) {
      return null !== VV && null !== XV && VV > XV
    }
  },
  10516: (VV, XV, PV) => {
    function tV(VV, XV) {
      return !VV.hidden && (XV || !VV.isRewardedAd)
    }

    function pV(VV) {
      return "object" === typeof VV ? VV.option : VV
    }

    function fV(VV, XV) {
      var PV;
      if ("dropdown" === (null === (PV = VV.userInput) || void 0 === PV ? void 0 : PV.type) && "object" === typeof VV.userInput.dropdownOptions[0]) {
        for (const PV of VV.userInput.dropdownOptions)
          if (pV(PV) === XV) return "object" === typeof PV ? PV.cost : VV.cost;
        console.error("Didn't find matching option for dropdown item. Item:", VV, "input:", XV)
      }
      return VV.cost
    }

    function IV(VV, XV, PV) {
      var tV;
      const pV = null !== (tV = PV.excludedPlayers) && void 0 !== tV ? tV : [XV];
      return VV.filter((VV => !pV.includes(VV)))
    }
    PV.d(XV, {
      b: () => fV,
      e: () => pV,
      h: () => IV,
      i: () => tV
    })
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);