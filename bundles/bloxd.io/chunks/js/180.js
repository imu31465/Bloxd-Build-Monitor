export const id = 180;
export const ids = [180];
export const modules = {
  10105: (XX, RX, CX) => {
    CX.d(RX, {
      e: () => MX,
      f: () => xX
    });
    var fX = CX(58),
      aX = CX(27),
      nX = CX(3570),
      AX = CX(4641),
      oX = CX(10114);
    const iX = 6,
      LX = 4,
      cX = ["HudMove-inventory", "HudLocked-inventory"];

    function dX(XX) {
      let {
        left: RX,
        right: CX,
        height: fX,
        rowTop: aX,
        besideBottom: nX,
        obstacles: AX
      } = XX;
      const oX = AX.filter((XX => XX.left < CX + iX && XX.right > RX - iX));
      let cX = nX;
      for (let iX = 0; iX <= oX.length; iX++) {
        const XX = oX.filter((XX => XX.top < cX + LX && XX.bottom > cX - fX - LX));
        if (0 === XX.length) break;
        cX = Math.min(...XX.map((XX => XX.top))) - LX
      }
      return cX === nX ? null : Math.ceil(aX - cX)
    }

    function hX(XX) {
      return Array.from(XX.children).filter((XX => !XX.classList.contains("HotBarRow")))
    }

    function PX(XX) {
      return function(XX) {
        const RX = [],
          CX = (XX, fX) => {
            const aX = XX.getBoundingClientRect();
            if (aX.width > 0 && aX.height > 0) RX.push(XX);
            else if (fX < 2)
              for (const RX of Array.from(XX.children)) CX(RX, fX + 1)
          };
        for (const fX of XX) CX(fX, 0);
        return RX
      }(hX(XX).flatMap((XX => XX.classList.contains("AuraBarWrapper") ? [] : XX.classList.contains("BottomScreenStatBarList") ? Array.from(XX.children) : [XX]))).filter((XX => !XX.matches(GX)))
    }
    const GX = "[data-over-keys]",
      NX = 8;

    function eX(XX, RX, CX) {
      const fX = (XX.top + XX.bottom) / 2;
      let aX = XX.bottom;
      for (let AX = 0; AX <= RX.length; AX++) {
        const CX = aX - (XX.bottom - XX.top),
          nX = RX.filter((RX => RX.left < XX.right && RX.right > XX.left && RX.top < aX + NX && RX.bottom > CX));
        if (0 === nX.length) break;
        const AX = Math.min(...nX.map((XX => XX.top)));
        if (AX < fX) return 0;
        aX = AX - NX
      }
      const nX = Math.ceil(XX.bottom - aX);
      return XX.top - nX < CX ? 0 : nX
    }

    function bX(XX, RX) {
      var CX;
      const fX = null === (CX = XX.querySelector(":scope > .AuraBarWrapper")) || void 0 === CX ? void 0 : CX.getBoundingClientRect();
      return (fX && fX.height > 0 ? fX.top : RX) - LX
    }
    const QX = ".BottomScreenMessage, [role='status']";

    function TX(XX, RX, CX, fX, aX) {
      const nX = XX => XX.map((XX => XX.getBoundingClientRect())),
        AX = dX({
          ...CX,
          obstacles: nX(CX.obstacles.filter((XX => !XX.matches(QX))))
        }),
        oX = RX.ownerDocument.defaultView,
        iX = `${null===oX||void 0===oX?void 0:oX.innerWidth}x${null===oX||void 0===oX?void 0:oX.innerHeight}:${fX}:${Math.round(CX.rowTop)}`,
        LX = XX.get(RX),
        cX = (null === LX || void 0 === LX ? void 0 : LX.at) === iX ? (hX = LX.rise, PX = AX, null === hX ? PX : null === PX ? hX : Math.max(hX, PX)) : AX;
      var hX, PX;
      const GX = dX({
        ...CX,
        besideBottom: null === cX ? CX.besideBottom : CX.rowTop - cX,
        obstacles: nX(CX.obstacles)
      });
      return aX && XX.set(RX, {
        at: iX,
        rise: cX
      }), null !== GX && void 0 !== GX ? GX : cX
    }

    function uX(XX, RX, CX, fX) {
      XX.classList.toggle(RX, null !== fX), null === fX ? XX.style.removeProperty(CX) : XX.style.setProperty(CX, `${fX}px`)
    }
    const jX = new WeakMap,
      SX = new WeakMap,
      zX = "(orientation: portrait) and (max-width: 600px)";

    function WX(XX, RX) {
      const CX = XX.getBoundingClientRect();
      if (0 === CX.width) return null;
      const fX = [CX, ...Array.from(XX.children).filter((XX => !(XX => RX.contains(XX.classList.contains("ShopKey") ? "HudMove-shop" : "HudMove-bag"))(XX))).map((XX => XX.getBoundingClientRect())).filter((XX => XX.width > 0))];
      return {
        left: Math.min(...fX.map((XX => XX.left))),
        top: Math.min(...fX.map((XX => XX.top))),
        right: Math.max(...fX.map((XX => XX.right))),
        bottom: Math.max(...fX.map((XX => XX.bottom)))
      }
    }

    function ZX(XX) {
      let {
        slotsLeft: RX,
        slotsRight: CX,
        width: fX,
        zoneRight: aX
      } = XX;
      const nX = Math.max(0, Math.floor(CX - RX - fX));
      return null === aX ? 0 : Math.min(nX, Math.max(0, Math.ceil(aX + iX - RX)))
    }

    function JX(XX) {
      var RX;
      const CX = XX.getBoundingClientRect();
      if (0 === CX.width) return null;
      const fX = null === (RX = XX.parentElement) || void 0 === RX ? void 0 : RX.getBoundingClientRect();
      return fX && fX.width > 0 ? Math.min(CX.right, fX.left + fX.width * pX) : CX.right
    }
    const pX = .35,
      BX = new WeakMap,
      VX = new WeakMap;

    function MX(XX) {
      UX(XX) && UX(XX),
        function(XX) {
          var RX, CX;
          const fX = XX.documentElement.classList;
          if (!fX.contains("TouchHotbar") || !fX.contains("TouchHotbarKeysAbove") || cX.some((XX => fX.contains(XX))) || !1 !== (null === (RX = XX.defaultView) || void 0 === RX || null === (CX = RX.matchMedia) || void 0 === CX ? void 0 : CX.call(RX, zX).matches)) return;
          const aX = XX.querySelector(".HotBarContainer.Touch.KeysAbove .TouchInventoryKeys"),
            nX = null === aX || void 0 === aX ? void 0 : aX.closest(".BottomMiddleElements"),
            AX = null === aX || void 0 === aX ? void 0 : aX.parentElement;
          if (!aX || !nX || !AX || nX.classList.contains("TouchInventoryOpen") || aX.querySelector("[data-pressing]")) return;
          const oX = WX(aX, fX),
            iX = AX.getBoundingClientRect().top,
            LX = oX && TX(jX, nX, {
              left: oX.left,
              right: oX.right,
              height: oX.bottom - oX.top,
              rowTop: iX,
              besideBottom: bX(nX, iX),
              obstacles: PX(nX).filter((XX => !XX.classList.contains("BottomScreenMessage")))
            }, `${Math.round(oX.left)}:${Math.round(oX.right-oX.left)}x${Math.round(oX.bottom-oX.top)}`, !0);
          SX.has(nX) && SX.get(nX) === LX || (uX(nX, "KeysAboveUp", "--touch-keys-above-rise", LX), SX.set(nX, LX))
        }(XX),
        function(XX) {
          const RX = XX.querySelector(".BottomMiddleElements"),
            CX = RX ? Array.from(RX.querySelectorAll(GX)) : [];
          if (0 === CX.length || XX.querySelector(".HotBarContainer.Touch .TouchInventoryKey[data-pressing]")) return;
          const fX = Array.from(XX.querySelectorAll(".HotBarContainer.Touch .TouchInventoryKey")).map(oX.b).filter((XX => null !== XX));
          for (const aX of CX) {
            const XX = aX.getBoundingClientRect(),
              RX = parseFloat(aX.style.getPropertyValue("--over-keys-lift")) || 0,
              CX = XX.width > 0 ? eX({
                left: XX.left,
                top: XX.top + RX,
                right: XX.right,
                bottom: XX.bottom + RX
              }, fX, 0) : 0;
            CX !== RX && (0 === CX ? aX.style.removeProperty("--over-keys-lift") : aX.style.setProperty("--over-keys-lift", `${CX}px`))
          }
        }(XX)
    }

    function UX(XX) {
      var RX, CX, fX, aX;
      const nX = XX.documentElement.classList;
      if (!nX.contains("TouchHotbar") || nX.contains("TouchHotbarKeysAbove") || cX.some((XX => nX.contains(XX))) || null === (RX = XX.defaultView) || void 0 === RX || null === (CX = RX.matchMedia) || void 0 === CX || !CX.call(RX, FX).matches) return !1;
      const AX = XX.querySelector(".HotBarContainer.Touch .TouchInventoryKey.ShopKey"),
        oX = null === AX || void 0 === AX ? void 0 : AX.parentElement,
        iX = null === AX || void 0 === AX ? void 0 : AX.closest(".BottomMiddleElements"),
        LX = null === iX || void 0 === iX ? void 0 : iX.querySelector(".HotBarContainer.Touch .HotBarGameItemsContainer");
      if (!AX || !oX || !iX || !LX || iX.classList.contains("TouchInventoryOpen")) return !1;
      const dX = AX.getBoundingClientRect();
      if (0 === dX.width) return !1;
      const hX = XX.querySelector(".JoystickZone"),
        GX = LX.getBoundingClientRect(),
        NX = oX.getBoundingClientRect().top,
        eX = ZX({
          slotsLeft: GX.left,
          slotsRight: GX.right,
          width: dX.width,
          zoneRight: hX ? JX(hX) : null
        }),
        QX = BX.get(iX),
        jX = GX.left + eX,
        SX = {
          shift: eX,
          rise: TX(VX, iX, {
            left: jX,
            right: jX + dX.width,
            height: dX.height,
            rowTop: NX,
            besideBottom: bX(iX, NX),
            obstacles: PX(iX)
          }, `${eX}:${Math.round(dX.width)}`, (null !== (fX = null === QX || void 0 === QX ? void 0 : QX.shift) && void 0 !== fX ? fX : 0) === eX)
        };
      return (null === QX || void 0 === QX ? void 0 : QX.shift) !== SX.shift && iX.style.setProperty("--touch-shop-above-shift", `${SX.shift}px`), (null === QX || void 0 === QX ? void 0 : QX.rise) !== SX.rise && uX(iX, "ShopAboveUp", "--touch-shop-above-rise", SX.rise), BX.set(iX, SX), (null !== (aX = null === QX || void 0 === QX ? void 0 : QX.shift) && void 0 !== aX ? aX : 0) !== SX.shift
    }
    const FX = "(orientation: landscape) and (max-height: 500px)";

    function xX(XX, RX, CX) {
      (0, fX.useLayoutEffect)((() => {
        var RX;
        const fX = null === (RX = XX.current) || void 0 === RX ? void 0 : RX.closest(".BottomMiddleElements");
        if (!fX || CX) return;
        const oX = new ResizeObserver((() => {
            dX(!1)
          })),
          iX = () => {
            oX.disconnect();
            const XX = document.querySelector(".JoystickZone");
            for (const RX of [XX, fX, fX.querySelector(".HotBarGameItemsContainer"), ...PX(fX), ...fX.querySelectorAll(GX)]) RX && oX.observe(RX)
          };
        let LX = null,
          cX = !1;
        const dX = XX => {
            cX ||= XX, LX ??= requestAnimationFrame((() => {
              LX = null, cX && (cX = !1, iX()), MX(document)
            }))
          },
          NX = new MutationObserver((() => {
            dX(!0)
          }));
        NX.observe(fX, {
          childList: !0
        });
        for (const XX of hX(fX)) NX.observe(XX, {
          childList: !0,
          subtree: !0
        });
        MX(document), iX();
        const eX = () => {
            dX(!0)
          },
          bX = [(0, aX.m)(nX.f, eX), (0, aX.m)(AX.b, eX)],
          QX = new MutationObserver((() => {
            dX(!1)
          }));
        return XX.current && QX.observe(XX.current, {
          attributes: !0,
          attributeFilter: ["data-pressing"],
          subtree: !0
        }), () => {
          QX.disconnect(), null !== LX && cancelAnimationFrame(LX), oX.disconnect(), NX.disconnect();
          for (const XX of bX) XX()
        }
      }), [XX, RX, CX])
    }
  },
  10114: (XX, RX, CX) => {
    CX.d(RX, {
      b: () => dX,
      d: () => eX
    });
    var fX = CX(58),
      aX = CX(27),
      nX = CX(10088),
      AX = CX(3570),
      oX = CX(10099),
      iX = CX(10095),
      LX = CX(4641);

    function cX(XX) {
      const RX = XX.getBoundingClientRect();
      return RX.width > 0 && RX.height > 0 ? (0, nX.i)(RX) : null
    }

    function dX(XX) {
      const RX = XX.ownerDocument.documentElement.classList,
        CX = XX.classList.contains("ShopKey") ? "HudHide-shop" : XX.classList.contains("BagKey") ? "HudHide-bag" : null;
      return null !== CX && (RX.contains(CX) || RX.contains("HudHide-inventory")) ? null : cX(XX)
    }

    function hX(XX) {
      const RX = cX(XX),
        CX = XX.firstElementChild;
      if (null === RX) return null;
      const {
        x: fX,
        y: aX
      } = (0, nX.b)(RX), AX = CX.offsetWidth / 2, oX = CX.offsetHeight / 2;
      return {
        left: fX - AX,
        top: aX - oX,
        right: fX + AX,
        bottom: aX + oX
      }
    }

    function PX(XX, RX) {
      const CX = XX.ownerDocument.createElement("div");
      CX.className = `TouchSlotProbe TouchSlot${RX}`, XX.append(CX);
      const fX = cX(CX);
      return CX.remove(), fX
    }
    const GX = `.TouchInventoryKey, .TouchSprintKey, ${AX.b}`;

    function NX(XX, RX) {
      const CX = RX.map((RX => ({
        slot: RX,
        face: PX(XX, RX)
      })));
      if (CX.every((XX => {
          let {
            face: RX
          } = XX;
          return null === RX
        }))) return null;
      return function(XX, RX) {
        const CX = [...RX],
          fX = [],
          aX = [];
        for (const {
            face: oX,
            slot: LX
          }
          of XX) null !== oX && (CX.some((XX => (0, nX.n)(oX, XX, iX.d))) ? aX.push(LX) : (fX.push(LX), CX.push(oX)));
        const AX = [...fX, ...aX];
        return XX.map((XX => {
          let {
            slot: RX,
            face: CX
          } = XX;
          return null === CX ? RX : AX.shift()
        }))
      }(CX, [...[...XX.querySelectorAll(":scope > .TouchKeyHit")].filter((XX => XX.classList.contains("BoostKey") || !RX.some((RX => XX.classList.contains(`TouchSlot${RX}`))))).map(hX), ...[...XX.ownerDocument.querySelectorAll(GX)].map(dX)].filter((XX => null !== XX)))
    }

    function eX(XX, RX) {
      const [CX, nX] = (0, fX.useState)((() => (0, oX.n)(XX)));
      return (0, fX.useLayoutEffect)((() => {
        var CX;
        const fX = RX.current;
        if (!fX) return;
        const iX = (0, oX.n)(XX),
          cX = () => {
            const XX = NX(fX, iX);
            nX((RX => {
              const CX = null !== XX && void 0 !== XX ? XX : RX.length === iX.length ? RX : iX;
              return CX.join() === RX.join() ? RX : CX
            }))
          };
        cX(), window.addEventListener("resize", cX);
        const dX = "undefined" === typeof ResizeObserver ? null : new ResizeObserver(cX);
        null === dX || void 0 === dX || dX.observe(null !== (CX = fX.closest(".BottomRightElements")) && void 0 !== CX ? CX : fX);
        const hX = [(0, aX.m)(AX.f, cX), (0, aX.m)(LX.b, cX), (0, aX.m)(AX.q, cX)];
        return () => {
          window.removeEventListener("resize", cX), null === dX || void 0 === dX || dX.disconnect();
          for (const XX of hX) XX()
        }
      }), [XX, RX]), CX.length === (0, oX.n)(XX).length ? CX : (0, oX.n)(XX)
    }
  },
  10088: (XX, RX, CX) => {
    CX.d(RX, {
      C: () => dX,
      E: () => iX,
      G: () => hX,
      I: () => LX,
      J: () => GX,
      K: () => nX,
      b: () => aX,
      f: () => oX,
      i: () => fX,
      k: () => NX,
      n: () => PX,
      r: () => cX,
      v: () => AX,
      y: () => eX
    });
    const fX = XX => ({
      left: XX.left,
      top: XX.top,
      right: XX.right,
      bottom: XX.bottom
    });

    function aX(XX) {
      return {
        x: (XX.left + XX.right) / 2,
        y: (XX.top + XX.bottom) / 2
      }
    }

    function nX(XX) {
      return 0 === XX.length ? null : XX.reduce(((XX, RX) => ({
        left: Math.min(XX.left, RX.left),
        top: Math.min(XX.top, RX.top),
        right: Math.max(XX.right, RX.right),
        bottom: Math.max(XX.bottom, RX.bottom)
      })))
    }

    function AX(XX, RX) {
      const CX = Math.max(0, (RX - (XX.right - XX.left)) / 2),
        fX = Math.max(0, (RX - (XX.bottom - XX.top)) / 2);
      return {
        left: XX.left - CX,
        top: XX.top - fX,
        right: XX.right + CX,
        bottom: XX.bottom + fX
      }
    }

    function oX(XX, RX) {
      return RX.x >= XX.left && RX.x <= XX.right && RX.y >= XX.top && RX.y <= XX.bottom
    }

    function iX(XX, RX, CX) {
      let fX = null,
        nX = 1 / 0;
      for (const {
          id: aX,
          box: AX
        }
        of RX) {
        const RX = (AX.right - AX.left) * (AX.bottom - AX.top);
        oX(AX, XX) && RX < nX && (nX = RX, fX = aX)
      }
      if (null !== fX) return fX;
      let iX = 1 / 0;
      for (const {
          id: LX,
          box: cX
        }
        of RX) {
        if (!oX(AX(cX, CX), XX)) continue;
        const RX = aX(cX),
          nX = Math.hypot(XX.x - RX.x, XX.y - RX.y);
        nX < iX && (iX = nX, fX = LX)
      }
      return fX
    }

    function LX(XX, RX, CX) {
      return {
        left: CX.left,
        top: CX.top,
        right: XX - CX.right,
        bottom: RX - CX.bottom
      }
    }

    function cX(XX, RX, CX, fX) {
      const aX = (XX, RX, CX) => Math.max(Math.min(RX, 0), Math.min(Math.max(CX, 0), XX));
      return {
        x: aX(RX, fX.left - XX.left, fX.right - XX.right),
        y: aX(CX, fX.top - XX.top, fX.bottom - XX.bottom)
      }
    }

    function dX(XX, RX, CX, fX, aX) {
      const nX = XX.dx * fX + RX,
        AX = XX.dy * aX + CX,
        oX = XX => Math.max(-1, Math.min(1, XX));
      return {
        dx: oX(nX / fX),
        dy: oX(AX / aX)
      }
    }

    function hX(XX, RX, CX, fX) {
      return RX <= 0 || CX <= 0 ? 1 : Math.max(.05, Math.min(1, XX / RX, fX / CX))
    }

    function PX(XX, RX, CX) {
      return Math.min(XX.right, RX.right) - Math.max(XX.left, RX.left) > CX && Math.min(XX.bottom, RX.bottom) - Math.max(XX.top, RX.top) > CX
    }

    function GX(XX, RX) {
      const CX = (XX, RX, CX, fX) => RX - XX > fX - CX ? CX - XX > RX - fX ? fX - RX : CX - XX : XX < CX ? CX - XX : RX > fX ? fX - RX : 0;
      return {
        x: CX(XX.left, XX.right, RX.left, RX.right),
        y: CX(XX.top, XX.bottom, RX.top, RX.bottom)
      }
    }

    function NX(XX, RX, CX) {
      return PX(XX, {
        left: 0,
        top: 0,
        right: RX,
        bottom: CX
      }, 0)
    }

    function eX(XX, RX) {
      let {
        avoid: CX = null,
        bounds: fX = null
      } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {}, aX = 0, nX = 1 / 0;
      return XX.forEach(((XX, AX) => {
        const oX = RX.filter((RX => PX(XX, RX, 0))).length,
          iX = null !== fX && (XX.left < fX.left || XX.top < fX.top || XX.right > fX.right || XX.bottom > fX.bottom),
          LX = oX + (CX && PX(XX, CX, 0) ? 1e3 : 0) + (iX ? 1e6 : 0);
        LX < nX && (aX = AX, nX = LX)
      })), aX
    }
  },
  10082: (XX, RX, CX) => {
    CX.d(RX, {
      A: () => LX,
      B: () => PX,
      E: () => hX,
      H: () => dX,
      c: () => oX,
      f: () => uX,
      i: () => TX,
      l: () => QX,
      m: () => iX,
      n: () => GX,
      p: () => cX,
      s: () => SX,
      w: () => jX
    });
    var fX = CX(10088),
      aX = CX(3500);
    const nX = {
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
        ...Object.fromEntries(aX.J.map((XX => [XX, "menu"])))
      },
      AX = XX => aX.z.filter((RX => nX[RX] === XX)),
      oX = new Set(AX("cluster")),
      iX = new Set(AX("inventory")),
      LX = XX => "inventory" === XX || iX.has(XX),
      cX = XX => {
        const RX = nX[XX];
        return void 0 === RX ? [] : [RX, ...cX(RX)]
      },
      dX = XX => [XX, ...cX(XX)],
      hX = (XX, RX, CX) => "shop" === XX && RX ? CX("inventory") ? ["inventory"] : CX("bag") ? [XX, "bag"] : [XX] : [XX],
      PX = (XX, RX, CX, aX) => {
        const nX = XX => {
          const nX = RX[XX],
            {
              x: AX,
              y: oX
            } = nX && aX(XX) ? (0, fX.J)(nX, CX) : {
              x: 0,
              y: 0
            };
          return nX && {
            left: nX.left + AX,
            top: nX.top + oX,
            right: nX.right + AX,
            bottom: nX.bottom + oX
          }
        };
        return XX.flatMap((XX => {
          const AX = RX[XX];
          if ("inventory" !== XX || !AX || AX.right - AX.left <= CX.right - CX.left && AX.bottom - AX.top <= CX.bottom - CX.top) return [XX];
          const [oX, iX] = [nX("shop"), nX("bag")];
          return oX && iX && !(0, fX.n)(oX, iX, 0) ? ["shop", "bag"].filter(aX) : [XX]
        }))
      },
      GX = new Map([
        ["cluster", oX],
        ["inventory", iX]
      ]),
      NX = ["cluster"],
      eX = [...NX, ...aX.z.filter((XX => !NX.includes(XX) && !nX[XX]))],
      bX = XX => [XX, ...AX(XX).flatMap(bX)],
      QX = eX.flatMap(bX).map((XX => ({
        id: XX,
        label: `hudLayout:${XX}`,
        ...aX.y[XX],
        parent: nX[XX]
      }))),
      TX = Object.fromEntries(QX.map((XX => [XX.id, XX]))),
      uX = "data-hud-el";

    function jX(XX, RX, CX, fX) {
      const aX = CX(function(XX, RX) {
          return "attack" !== XX || RX ? TX[XX].label : "hudLayout:attackContext"
        }(XX, RX)),
        nX = fX[XX];
      return nX ? CX("hudLayout:slotWithKey", {
        slot: aX,
        key: nX
      }) : aX
    }

    function SX(XX, RX, CX, fX) {
      return XX.map((XX => jX(XX, RX, CX, fX))).join(", ")
    }
  },
  10099: (XX, RX, CX) => {
    CX.d(RX, {
      A: () => iX,
      d: () => oX,
      g: () => nX,
      k: () => aX,
      n: () => AX,
      q: () => hX,
      r: () => LX,
      v: () => dX,
      x: () => cX
    });
    var fX = CX(3500);
    const aX = ["J", "C", "A", "P", "U", "X", "G", "Z", "D"],
      nX = {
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

    function AX(XX) {
      return XX ? ["X"] : ["P", "X"]
    }
    const oX = Object.freeze({
      faces: null,
      names: Object.freeze({}),
      shop: !0,
      bag: !0,
      sprint: !0,
      items: null,
      rowIcons: fX.J,
      pinnedIcons: Object.freeze({
        rightOfCamera: null,
        leftEnd: null
      })
    });

    function iX(XX, RX, CX) {
      const fX = XX.querySelector(".InGameUi .TouchComponentsButtons");
      if (!fX) return oX;
      const nX = {},
        AX = {};
      for (const oX of aX) {
        const XX = fX.querySelector(`.TouchSlot${oX} > .TouchKey`);
        if (XX) {
          var iX, LX;
          nX[oX] = XX.cloneNode(!0);
          const RX = (null !== (iX = null === (LX = XX.querySelector(".TouchKeyLabel")) || void 0 === LX ? void 0 : LX.textContent) && void 0 !== iX ? iX : "").split(/\s+/).filter((XX => !/[\d\xd7]/.test(XX))).join(" ");
          RX && (AX[oX] = RX)
        }
      }
      const cX = RX => {
          const CX = XX.querySelector(`.InGameUi ${RX}`);
          return null !== CX && !CX.classList.contains("Hidden")
        },
        dX = [...XX.querySelectorAll(".InGameUi .HotBarContainer.Touch .HotBarGameItemsContainer .InvenItem")].map((XX => XX.cloneNode(!0)));
      return {
        faces: Object.keys(nX).length > 0 ? nX : null,
        names: AX,
        shop: cX(".TouchInventoryKey.ShopKey"),
        bag: cX(".TouchInventoryKey.BagKey"),
        sprint: cX(".TouchSprintHit"),
        items: dX.length > 0 ? dX : null,
        rowIcons: RX,
        pinnedIcons: CX
      }
    }

    function LX(XX, RX) {
      const {
        faces: CX
      } = XX;
      return null === CX || aX.some((XX => nX[XX] === RX && void 0 !== CX[XX]))
    }

    function cX(XX, RX) {
      const CX = {};
      for (const fX of [...AX(RX), "G"]) {
        const RX = XX.names[fX];
        RX && (CX[nX[fX]] = RX)
      }
      return CX
    }

    function dX(XX, RX) {
      const {
        faces: CX
      } = XX;
      if (null === CX) return [];
      const fX = new Set(Object.keys(CX).map((XX => nX[XX])));
      return AX(RX).filter((XX => !fX.has(nX[XX])))
    }

    function hX(XX, RX) {
      XX.replaceChildren(...[...RX.childNodes].map((XX => XX.cloneNode(!0))))
    }
  },
  10095: (XX, RX, CX) => {
    CX.d(RX, {
      d: () => oX,
      e: () => cX
    });
    var fX = CX(10088),
      aX = CX(10082),
      nX = CX(3500),
      AX = CX(3548);
    const oX = 2,
      iX = new Set(["effects"]),
      LX = (XX, RX, CX) => {
        const fX = (0, aX.p)(RX).includes(XX) ? XX : (0, aX.p)(XX).includes(RX) ? RX : null;
        if (null === fX || "joystick" === fX || "chat" === fX) return !1;
        const oX = fX === XX ? RX : XX;
        if ("menu" === fX) return (0, AX.x)(oX, CX.hudElements[oX]);
        if ("hotbar" !== fX || !(0, aX.A)(oX)) return !0;
        if ((0, nX.S)(CX.hudElements[oX]) || (0, nX.S)(CX.hudElements.inventory)) return !1;
        return !(CX.hudLocked.includes(oX) || CX.hudLocked.includes("inventory")) || (0, nX.P)(CX.hudElements.hotbar)
      };

    function cX(XX, RX, CX, cX) {
      const dX = XX => (0, aX.H)(XX).some((XX => (0, nX.w)(CX.hudElements, XX) || (0, AX.v)(XX, CX, cX)));
      if (dX(XX) || iX.has(XX)) return [];
      const hX = XX => {
          var RX, fX;
          return "bag" === XX && 1 !== (null !== (RX = null === (fX = CX.hudElements.shop) || void 0 === fX ? void 0 : fX[2]) && void 0 !== RX ? RX : 1) || (0, aX.H)(XX).some((XX => void 0 !== CX.hudElements[XX]))
        },
        PX = aX.n.get(XX),
        GX = RX.filter((RX => {
          let {
            id: CX
          } = RX;
          return PX ? PX.has(CX) && !dX(CX) : CX === XX
        })),
        NX = new Set;
      for (const aX of RX) aX.id === XX || null !== PX && void 0 !== PX && PX.has(aX.id) || NX.has(aX.id) || dX(aX.id) || iX.has(aX.id) || GX.some((XX => {
        let {
          id: RX,
          box: nX
        } = XX;
        return !LX(RX, aX.id, CX) && (hX(RX) || hX(aX.id)) && (0, fX.n)(nX, aX.box, oX)
      })) && NX.add(aX.id);
      return [...NX]
    }
  },
  9854: (XX, RX, CX) => {
    CX.d(RX, {
      e: () => aX,
      h: () => fX
    });
    const fX = "controllerOpenKeyboard",
      aX = "controllerKeyboardVisible"
  },
  9970: (XX, RX, CX) => {
    CX.d(RX, {
      b: () => bX,
      d: () => jX,
      h: () => uX,
      i: () => TX,
      j: () => SX,
      l: () => zX
    });
    var fX = CX(395),
      aX = CX(58),
      nX = CX(1585),
      AX = CX(1275),
      oX = CX(27),
      iX = CX(34),
      LX = CX(9963);
    const cX = "quickChatPhrases",
      dX = "quickChatCustomPhrasesChanged",
      hX = {
        "quickChat:gg": "gg",
        "quickChat:hi": "hi",
        "quickChat:thanks": "thanks",
        "quickChat:gl": "gl",
        "quickChat:brb": "brb",
        "quickChat:yes": "yes",
        "quickChat:no": "no",
        "quickChat:help": "help"
      },
      PX = XX => {
        if ("string" !== typeof XX) return null;
        const RX = XX.trim().slice(0, fX.Fd).trim();
        return "" === RX || RX.startsWith("/") ? null : RX
      },
      GX = XX => {
        const RX = {};
        if (!Array.isArray(XX)) return RX;
        for (const CX of XX) {
          if (!Array.isArray(CX)) continue;
          const XX = LX.h.find((XX => hX[XX] === CX[0])),
            fX = PX(CX[1]);
          void 0 !== XX && null !== fX && (RX[XX] = fX)
        }
        return RX
      };
    let NX = GX(iX.k.getItem(cX));
    const eX = () => {
      NX = GX(iX.k.getItem(cX))
    };
    "undefined" !== typeof window && window.addEventListener("storage", (XX => {
      XX.key !== iX.k.userKeyToStorageKey(cX) && null !== XX.key || (eX(), oX.j.ed(dX, NX))
    }));
    const bX = () => NX,
      QX = XX => {
        NX = XX;
        const RX = (XX => LX.h.flatMap((RX => {
          const CX = XX[RX];
          return void 0 === CX ? [] : [
            [hX[RX], CX]
          ]
        })))(XX);
        0 === RX.length ? iX.k.removeItem(cX) : iX.k.setItem(cX, RX), oX.j.ed(dX, XX)
      },
      TX = (XX, RX, CX) => {
        const fX = PX(RX),
          aX = {
            ...NX
          };
        null === fX || fX === CX ? delete aX[XX] : aX[XX] = fX, aX[XX] !== NX[XX] && QX(aX)
      },
      uX = XX => {
        if (void 0 !== NX[XX]) {
          const RX = {
            ...NX
          };
          delete RX[XX], QX(RX)
        }
      },
      jX = () => {
        Object.keys(NX).length > 0 && QX({})
      },
      SX = () => (0, nX.d)(dX, NX),
      zX = () => {
        const {
          t: XX
        } = (0, AX.E)(), RX = SX();
        return (0, aX.useMemo)((() => LX.h.map((CX => {
          var fX;
          return null !== (fX = RX[CX]) && void 0 !== fX ? fX : XX(CX)
        }))), [XX, RX])
      }
  },
  9963: (XX, RX, CX) => {
    CX.d(RX, {
      d: () => nX,
      h: () => fX,
      k: () => aX
    });
    const fX = ["quickChat:gg", "quickChat:hi", "quickChat:thanks", "quickChat:gl", "quickChat:brb", "quickChat:yes", "quickChat:no", "quickChat:help"];
    const aX = new class {
        constructor() {
          this.lastSendMs = -1 / 0
        }
        claim(XX) {
          return !(XX - this.lastSendMs < 2e3) && (this.lastSendMs = XX, !0)
        }
        nextClaimMs() {
          return this.lastSendMs + 2e3
        }
      },
      nX = (XX, RX, CX) => {
        if (!XX.startsWith("/")) return [];
        const fX = [];
        for (let aX = RX.length - 1; aX >= 0 && fX.length < CX; aX--) {
          const CX = RX[aX].trim();
          CX.startsWith(XX) && CX !== XX && !fX.includes(CX) && fX.push(CX)
        }
        return fX
      }
  },
  10070: (XX, RX, CX) => {
    CX.d(RX, {
      c: () => oX,
      f: () => iX
    });
    var fX = CX(23),
      aX = CX(1459),
      nX = CX(104);
    const AX = {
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

    function oX() {
      return (0, nX.isMobile)() && "function" === typeof navigator.vibrate
    }
    const iX = new class {
      constructor(XX) {
        this.deps = XX, this.lastAt = new Map, this.lastAnyAt = -1 / 0, this.playingUntil = -1 / 0, this.playingPriority = 0
      }
      play(XX, RX) {
        var CX;
        if (!this.deps.enabled()) return;
        const fX = AX[XX],
          aX = null !== RX && void 0 !== RX ? RX : fX.pattern;
        if (null === aX) return void console.warn("No vibration pattern for", XX);
        const nX = this.deps.now();
        nX - this.lastAnyAt < 40 && fX.priority < this.playingPriority || nX - (null !== (CX = this.lastAt.get(XX)) && void 0 !== CX ? CX : -1 / 0) < fX.minGapMs || nX < this.playingUntil && fX.priority < this.playingPriority || (this.lastAt.set(XX, nX), this.lastAnyAt = nX, this.playingUntil = nX + aX.reduce(((XX, RX) => XX + RX), 0), this.playingPriority = fX.priority, this.deps.vibrate(aX))
      }
    }({
      vibrate: XX => {
        navigator.vibrate([...XX])
      },
      now: () => performance.now(),
      enabled: () => oX() && fX.d.get("isTouchScreen") && fX.d.get("clientEscMenuOptions").vibration && !(0, aX.c)()
    })
  },
  10063: (XX, RX, CX) => {
    CX.d(RX, {
      e: () => aX,
      g: () => AX,
      k: () => oX,
      o: () => iX
    });
    var fX = CX(27);
    const aX = "touchSprintChanged";
    let nX = !0;

    function AX() {
      return nX
    }

    function oX(XX) {
      XX !== nX && (nX = XX, fX.j.ed(aX, XX))
    }

    function iX(XX, RX) {
      return null !== XX && null !== RX && XX > RX
    }
  },
  9957: (XX, RX, CX) => {
    function fX(XX, RX) {
      return !XX.hidden && (RX || !XX.isRewardedAd)
    }

    function aX(XX) {
      return "object" === typeof XX ? XX.option : XX
    }

    function nX(XX, RX) {
      var CX;
      if ("dropdown" === (null === (CX = XX.userInput) || void 0 === CX ? void 0 : CX.type) && "object" === typeof XX.userInput.dropdownOptions[0]) {
        for (const CX of XX.userInput.dropdownOptions)
          if (aX(CX) === RX) return "object" === typeof CX ? CX.cost : XX.cost;
        console.error("Didn't find matching option for dropdown item. Item:", XX, "input:", RX)
      }
      return XX.cost
    }

    function AX(XX, RX, CX) {
      var fX;
      const aX = null !== (fX = CX.excludedPlayers) && void 0 !== fX ? fX : [RX];
      return XX.filter((XX => !aX.includes(XX)))
    }
    CX.d(RX, {
      e: () => nX,
      h: () => aX,
      j: () => AX,
      k: () => fX
    })
  }
};
Object.freeze(modules);
for (const XX in modules) Object.freeze(modules[XX]);