export const id = 198;
export const ids = [198];
export const modules = {
  11658: (TT, wT, NT) => {
    NT.d(wT, {
      b: () => oT,
      d: () => GT,
      g: () => WT,
      j: () => VT
    });
    var dT = NT(11618),
      yT = NT(4203);
    const rT = [{
        id: "shop",
        key: ".TouchInventoryKey.ShopKey",
        x: "--touch-shop-onscreen-x",
        y: "--touch-shop-onscreen-y",
        on: "--touch-shop-onscreen-on"
      }, {
        id: "bag",
        key: ".TouchInventoryKey.BagKey",
        x: "--touch-bag-onscreen-x",
        y: "--touch-bag-onscreen-y",
        on: null
      }],
      xT = ".HotBarContainer.Touch .TouchInventoryKeys";

    function YT(TT) {
      return rT.find((wT => TT.matches(wT.key)))
    }

    function GT(TT) {
      var wT, NT;
      return null !== (wT = null === (NT = YT(TT)) || void 0 === NT ? void 0 : NT.id) && void 0 !== wT ? wT : null
    }

    function oT(TT) {
      const wT = TT.getBoundingClientRect(),
        NT = function(TT) {
          var wT;
          const NT = YT(TT),
            dT = null === (wT = TT.parentElement) || void 0 === wT ? void 0 : wT.style;
          return NT && dT ? {
            x: parseFloat(dT.getPropertyValue(NT.x)) || 0,
            y: parseFloat(dT.getPropertyValue(NT.y)) || 0
          } : {
            x: 0,
            y: 0
          }
        }(TT);
      return {
        left: wT.left - NT.x,
        top: wT.top - NT.y,
        right: wT.right - NT.x,
        bottom: wT.bottom - NT.y,
        width: wT.width,
        height: wT.height,
        move: NT
      }
    }

    function VT(TT, wT) {
      return TT.classList.contains((0, yT.I)(wT))
    }

    function hT(TT, wT) {
      return ["hotbar", "inventory", wT].some((wT => TT.classList.contains((0, yT.I)(wT)) || "" !== TT.style.getPropertyValue((0, yT.N)(wT))))
    }

    function mT(TT) {
      return Math.abs(TT) < 1 ? 0 : Math.round(TT)
    }

    function WT(TT) {
      let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : function(TT) {
        var wT;
        const NT = TT.defaultView;
        if (!NT || !TT.body) return null;
        let dT = BT.get(TT);
        null !== (wT = dT) && void 0 !== wT && wT.isConnected || (dT = TT.createElement("div"), dT.setAttribute("aria-hidden", "true"), dT.style.cssText = "position: fixed; inset: var(--hud-inset-top) var(--hud-inset-right) var(--hud-inset-bottom) var(--hud-inset-left); visibility: hidden; pointer-events: none", TT.body.appendChild(dT), BT.set(TT, dT));
        const yT = dT.getBoundingClientRect();
        if (yT.width <= 0 || yT.height <= 0) return null;
        return {
          top: yT.top,
          right: NT.innerWidth - yT.right,
          bottom: NT.innerHeight - yT.bottom,
          left: yT.left
        }
      }(TT);
      const NT = TT.querySelector(xT),
        yT = TT.defaultView;
      if (!NT || !yT || null === wT || NT.classList.contains("InventoryOpen") || NT.closest(".TouchInventoryOpen") || NT.querySelector("[data-pressing]")) return;
      const YT = (0, dT.B)(yT.innerWidth, yT.innerHeight, wT),
        GT = rT.map((wT => {
          var dT;
          const yT = NT.querySelector(wT.key),
            rT = yT ? oT(yT) : null;
          return {
            vars: wT,
            was: null !== (dT = null === rT || void 0 === rT ? void 0 : rT.move) && void 0 !== dT ? dT : {
              x: 0,
              y: 0
            },
            box: rT && rT.width > 0 && rT.height > 0 ? rT : null,
            placed: hT(TT.documentElement, wT.id),
            ownMove: VT(TT.documentElement, wT.id)
          }
        })),
        [WT, FT] = GT,
        RT = WT.box && FT.box && !WT.ownMove && !FT.ownMove && (WT.placed || FT.placed) && WT.box.left < FT.box.right && FT.box.left < WT.box.right ? (0, dT.F)([WT.box, FT.box]) : null;
      for (const {
          vars: rT,
          was: xT,
          box: oT,
          placed: VT
        }
        of GT) {
        let TT = {
          x: 0,
          y: 0
        };
        if (VT && !oT) continue;
        const wT = null !== RT && void 0 !== RT ? RT : VT ? oT : null;
        if (wT) {
          const NT = (0, dT.C)(wT, YT);
          TT = {
            x: mT(NT.x),
            y: mT(NT.y)
          }
        }
        TT.x === xT.x && TT.y === xT.y || (0 === TT.x && 0 === TT.y ? (NT.style.removeProperty(rT.x), NT.style.removeProperty(rT.y), rT.on && NT.style.removeProperty(rT.on)) : (NT.style.setProperty(rT.x, `${TT.x}px`), NT.style.setProperty(rT.y, `${TT.y}px`), rT.on && NT.style.setProperty(rT.on, "1")))
      }
    }
    const BT = new WeakMap
  },
  11640: (TT, wT, NT) => {
    NT.d(wT, {
      B: () => BT,
      C: () => VT,
      F: () => FT,
      I: () => XT,
      M: () => UT,
      P: () => hT,
      d: () => yT,
      g: () => rT,
      h: () => ST,
      k: () => GT,
      o: () => YT,
      p: () => xT,
      q: () => uT,
      t: () => mT,
      u: () => kT,
      x: () => oT,
      y: () => MT,
      z: () => RT
    });
    var dT = NT(11649);
    const yT = 6,
      rT = 4,
      xT = ["HudMove-inventory", "HudLocked-inventory"],
      YT = ["HudMove-inventory", "HudMove-shop", "HudMove-bag"],
      GT = [...xT, "HudMove-shop", "HudMove-bag"];

    function oT(TT) {
      return TT.contains("TouchHotbar") && !TT.contains("TouchHotbarKeysAbove") && !xT.some((wT => TT.contains(wT)))
    }

    function VT(TT) {
      let {
        left: wT,
        right: NT,
        height: dT,
        rowTop: xT,
        besideBottom: YT,
        obstacles: GT
      } = TT;
      const oT = GT.filter((TT => TT.left < NT + yT && TT.right > wT - yT));
      let VT = YT;
      for (let yT = 0; yT <= oT.length; yT++) {
        const TT = oT.filter((TT => TT.top < VT + rT && TT.bottom > VT - dT - rT));
        if (0 === TT.length) break;
        VT = Math.min(...TT.map((TT => TT.top))) - rT
      }
      return VT === YT ? null : Math.ceil(xT - VT)
    }

    function hT(TT) {
      let {
        start: wT,
        end: NT,
        width: dT,
        zoneRight: rT
      } = TT;
      const xT = Math.max(0, Math.floor(NT - wT - dT));
      return null === rT ? 0 : Math.min(xT, Math.max(0, Math.ceil(rT + yT - wT)))
    }

    function mT(TT) {
      var wT;
      const NT = TT.querySelector(".JoystickZone"),
        dT = null === NT || void 0 === NT ? void 0 : NT.getBoundingClientRect();
      if (!NT || !dT || 0 === dT.width) return null;
      const yT = null === (wT = NT.parentElement) || void 0 === wT ? void 0 : wT.getBoundingClientRect();
      return yT && yT.width > 0 ? Math.min(dT.right, yT.left + yT.width * WT) : dT.right
    }
    const WT = .35;

    function BT(TT) {
      return Array.from(TT.children).filter((TT => !TT.classList.contains("HotBarRow")))
    }

    function FT(TT, wT, NT, dT) {
      let yT = TT;
      for (let rT = 0; rT < wT.length; rT++) {
        const TT = NT(yT),
          rT = wT.filter((wT => wT.left < TT.right && wT.right > TT.left && wT.top < TT.bottom && wT.bottom > TT.top));
        if (0 === rT.length) break;
        yT = dT(Math.min(...rT.map((TT => TT.top))))
      }
      return yT
    }

    function RT(TT) {
      return function(TT) {
        const wT = [],
          NT = (TT, dT) => {
            const yT = TT.getBoundingClientRect();
            if (yT.width > 0 && yT.height > 0) wT.push(TT);
            else if (dT < 2)
              for (const wT of Array.from(TT.children)) NT(wT, dT + 1)
          };
        for (const dT of TT) NT(dT, 0);
        return wT
      }(BT(TT).flatMap((TT => TT.classList.contains("AuraBarWrapper") ? [] : TT.classList.contains("BottomScreenStatBarList") ? Array.from(TT.children) : [TT]))).filter((TT => !TT.matches(ST)))
    }
    const ST = "[data-over-keys]",
      AT = 8;

    function DT(TT, wT, NT) {
      const dT = (TT.top + TT.bottom) / 2;
      let yT = TT.bottom;
      for (let xT = 0; xT <= wT.length; xT++) {
        const NT = yT - (TT.bottom - TT.top),
          rT = wT.filter((wT => wT.left < TT.right && wT.right > TT.left && wT.top < yT + AT && wT.bottom > NT));
        if (0 === rT.length) break;
        const xT = rT.reduce(((TT, wT) => wT.top < TT.top ? wT : TT));
        if (xT.top < dT && xT.bottom < TT.bottom) return 0;
        yT = xT.top - AT
      }
      const rT = Math.ceil(TT.bottom - yT);
      return TT.top - rT < NT ? 0 : rT
    }

    function MT(TT) {
      const wT = TT.querySelector(".BottomMiddleElements"),
        NT = wT ? Array.from(wT.querySelectorAll(ST)) : [];
      if (0 === NT.length || TT.querySelector(".HotBarContainer.Touch .TouchInventoryKey[data-pressing]")) return;
      const yT = Array.from(TT.querySelectorAll(".HotBarContainer.Touch .TouchInventoryKey")).map(dT.e).filter((TT => null !== TT));
      for (const dT of NT) {
        const TT = dT.getBoundingClientRect(),
          wT = parseFloat(dT.style.getPropertyValue("--over-keys-lift")) || 0,
          NT = TT.width > 0 ? DT({
            left: TT.left,
            top: TT.top + wT,
            right: TT.right,
            bottom: TT.bottom + wT
          }, yT, 0) : 0;
        NT !== wT && (0 === NT ? dT.style.removeProperty("--over-keys-lift") : dT.style.setProperty("--over-keys-lift", `${NT}px`))
      }
    }

    function uT(TT, wT) {
      var NT;
      const dT = null === (NT = TT.querySelector(":scope > .AuraBarWrapper")) || void 0 === NT ? void 0 : NT.getBoundingClientRect();
      return (dT && dT.height > 0 ? dT.top : wT) - rT
    }
    const fT = ".BottomScreenMessage, [data-passing-over-row]";

    function kT(TT, wT, NT, dT, yT) {
      const rT = TT => TT.map((TT => TT.getBoundingClientRect())),
        xT = VT({
          ...NT,
          obstacles: rT(NT.obstacles.filter((TT => !TT.matches(fT))))
        }),
        YT = wT.ownerDocument.defaultView,
        GT = `${null===YT||void 0===YT?void 0:YT.innerWidth}x${null===YT||void 0===YT?void 0:YT.innerHeight}:${dT}:${Math.round(NT.rowTop)}`,
        oT = TT.get(wT),
        hT = (null === oT || void 0 === oT ? void 0 : oT.at) === GT ? (mT = oT.rise, WT = xT, null === mT ? WT : null === WT ? mT : Math.max(mT, WT)) : xT;
      var mT, WT;
      const BT = VT({
        ...NT,
        besideBottom: null === hT ? NT.besideBottom : NT.rowTop - hT,
        obstacles: rT(NT.obstacles)
      });
      return yT && TT.set(wT, {
        at: GT,
        rise: hT
      }), null !== BT && void 0 !== BT ? BT : hT
    }

    function XT(TT, wT, NT, dT) {
      var yT;
      return (null === wT || void 0 === wT ? void 0 : wT.shift) !== NT.shift && TT.style.setProperty(dT.shift, `${NT.shift}px`), (null === wT || void 0 === wT ? void 0 : wT.rise) !== NT.rise && UT(TT, dT.riseClass, dT.rise, NT.rise), (null !== (yT = null === wT || void 0 === wT ? void 0 : wT.shift) && void 0 !== yT ? yT : 0) !== NT.shift
    }

    function UT(TT, wT, NT, dT) {
      TT.classList.toggle(wT, null !== dT), null === dT ? TT.style.removeProperty(NT) : TT.style.setProperty(NT, `${dT}px`)
    }
  },
  11631: (TT, wT, NT) => {
    NT.d(wT, {
      b: () => VT,
      c: () => hT
    });
    var dT = NT(11640),
      yT = NT(4203),
      rT = NT(11658);
    const xT = new WeakMap,
      YT = new WeakMap,
      GT = new WeakMap,
      oT = 1.9,
      VT = "(orientation: portrait) and (max-width: 600px)";

    function hT(TT) {
      mT(TT) && mT(TT)
    }

    function mT(TT) {
      var wT, NT, hT;
      const mT = TT.documentElement,
        WT = mT.classList;
      if (!WT.contains("TouchHotbar") || !WT.contains("TouchHotbarKeysAbove") || dT.p.some((TT => WT.contains(TT))) || !1 !== (null === (wT = TT.defaultView) || void 0 === wT || null === (NT = wT.matchMedia) || void 0 === NT ? void 0 : NT.call(wT, VT).matches)) return !1;
      const BT = TT.querySelector(".HotBarContainer.Touch.KeysAbove .TouchInventoryKeys"),
        FT = null === BT || void 0 === BT ? void 0 : BT.closest(".BottomMiddleElements"),
        RT = null === BT || void 0 === BT ? void 0 : BT.parentElement,
        ST = null === RT || void 0 === RT ? void 0 : RT.querySelector(".HotBarGameItemsContainer");
      if (!BT || !FT || !RT || !ST || FT.classList.contains("TouchInventoryOpen") || BT.querySelector("[data-pressing]")) return !1;
      const AT = function(TT, wT) {
          const NT = TT.getBoundingClientRect();
          if (0 === NT.width) return null;
          const dT = [NT, ...Array.from(TT.children).filter((TT => {
            const NT = (0, rT.d)(TT);
            return null !== NT && !(0, rT.j)(wT, NT)
          })).map((TT => (0, rT.b)(TT))).filter((TT => TT.width > 0))];
          return {
            left: Math.min(...dT.map((TT => TT.left))),
            top: Math.min(...dT.map((TT => TT.top))),
            right: Math.max(...dT.map((TT => TT.right))),
            bottom: Math.max(...dT.map((TT => TT.bottom)))
          }
        }(BT, mT),
        DT = YT.get(FT),
        MT = {
          shift: 0,
          rise: null
        };
      let uT = 0;
      if (AT) {
        var fT;
        const wT = ST.getBoundingClientRect(),
          NT = AT.right - AT.left,
          YT = AT.bottom - AT.top;
        MT.shift = (0, dT.P)({
          start: wT.left,
          end: wT.right,
          width: NT,
          zoneRight: (0, dT.t)(TT)
        });
        const GT = RT.getBoundingClientRect().top,
          VT = (0, dT.q)(FT, GT),
          hT = (0, dT.z)(FT).filter((TT => !TT.classList.contains("BottomScreenMessage"))),
          WT = wT.left + MT.shift;
        if (MT.rise = (0, dT.u)(xT, FT, {
            left: WT,
            right: WT + NT,
            height: YT,
            rowTop: GT,
            besideBottom: VT,
            obstacles: hT
          }, `${Math.round(wT.left)}+${MT.shift}:${Math.round(NT)}x${Math.round(YT)}`, (null !== (fT = null === DT || void 0 === DT ? void 0 : DT.shift) && void 0 !== fT ? fT : 0) === MT.shift), (0, rT.j)(mT, "shop") || (0, rT.j)(mT, "bag")) {
          const wT = oT * (0, yT.X)(TT),
            NT = null !== MT.rise ? GT - MT.rise : GT - dT.g - (BT.classList.contains("NoAuraBar") ? 0 : wT);
          uT = Math.round(GT - dT.g - wT - NT)
        }
      }
      return YT.set(FT, MT), (null !== (hT = GT.get(FT)) && void 0 !== hT ? hT : 0) !== uT && (0 === uT ? FT.style.removeProperty("--touch-keys-above-moved-drop") : FT.style.setProperty("--touch-keys-above-moved-drop", `${uT}px`), GT.set(FT, uT)), (0, dT.I)(FT, DT, MT, {
        shift: "--touch-keys-above-shift",
        riseClass: "KeysAboveUp",
        rise: "--touch-keys-above-rise"
      })
    }
  },
  11666: (TT, wT, NT) => {
    NT.d(wT, {
      e: () => lT,
      f: () => ET
    });
    var dT = NT(78),
      yT = NT(32),
      rT = NT(11618),
      xT = NT(4203),
      YT = NT(11649),
      GT = NT(5936),
      oT = NT(1332),
      VT = NT(11640),
      hT = NT(11658),
      mT = NT(11631);
    const WT = 8,
      BT = 10,
      FT = 6.5;

    function RT(TT) {
      var wT, NT, dT, yT;
      const rT = TT.querySelector(".BottomMiddleElements"),
        xT = null === rT || void 0 === rT || null === (wT = rT.querySelector(".HotBarContainer.Touch .HotBarGameItemsContainer")) || void 0 === wT ? void 0 : wT.getBoundingClientRect();
      if (!rT || !xT || 0 === xT.width || rT.classList.contains("TouchInventoryOpen")) return;
      const GT = null === (NT = rT.querySelector(":scope > .AuraBarWrapper")) || void 0 === NT ? void 0 : NT.getBoundingClientRect(),
        oT = parseFloat(null !== (dT = null === (yT = TT.defaultView) || void 0 === yT ? void 0 : yT.getComputedStyle(TT.documentElement).fontSize) && void 0 !== dT ? dT : "") || 16,
        hT = [...(0, VT.z)(rT), ...Array.from(rT.querySelectorAll(VT.h)), ...Array.from(rT.querySelectorAll(".HotBarContainer.Touch .TouchInventoryKey"))].map((TT => TT.classList.contains("TouchInventoryKey") ? (0, YT.e)(TT) : TT.getBoundingClientRect())).filter((TT => null !== TT && TT.right > TT.left && TT.bottom > TT.top)),
        mT = GT && GT.height > 0 ? null : function(TT) {
          let {
            slotsLeft: wT,
            slotsRight: NT,
            slotsTop: dT,
            reach: yT,
            minRoom: rT,
            boxes: xT
          } = TT, YT = NT + WT;
          for (const oT of xT) oT.left < NT && oT.right > wT && oT.top < dT && oT.bottom > dT - yT && (YT = Math.min(YT, oT.left));
          const GT = Math.floor(YT - WT - wT);
          return GT >= rT ? GT : null
        }({
          slotsLeft: xT.left,
          slotsRight: xT.right,
          slotsTop: xT.top,
          reach: FT * oT,
          minRoom: BT * oT,
          boxes: hT
        }),
        RT = null === mT ? "" : `${mT}px`;
      rT.style.getPropertyValue("--selected-name-room") !== RT && (0, VT.M)(rT, "NameOverSlots", "--selected-name-room", mT)
    }
    var ST = NT(11669);

    function AT(TT) {
      var wT, NT, dT, yT;
      let rT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : wT => (0, VT.C)({
        ...TT,
        ...wT
      });
      if (TT.shopMoved) return {
        overSlots: !0,
        shift: (0, VT.P)({
          start: TT.slotsLeft,
          end: TT.slotsRight,
          width: TT.width,
          zoneRight: TT.zoneRight
        }),
        rise: null
      };
      const xT = null !== (wT = TT.endLift) && void 0 !== wT ? wT : 0,
        YT = Math.min(null !== (NT = TT.roomWidth) && void 0 !== NT ? NT : TT.width, TT.width),
        GT = Math.min(null !== (dT = TT.roomHeight) && void 0 !== dT ? dT : TT.height, TT.height),
        oT = xT > 0 || YT !== TT.width || GT !== TT.height,
        hT = {
          left: TT.endRight - YT,
          right: TT.endRight,
          height: GT,
          besideBottom: TT.endBottom,
          judge: oT
        },
        mT = function(TT, wT, NT, dT) {
          const yT = VT.d;
          return uT(TT, wT, NT, dT, TT.touchKeys, yT, (TT => ({
            left: wT.left - yT,
            top: TT - wT.height - yT,
            right: wT.right + yT,
            bottom: TT + yT
          })))
        }(TT, hT, rT(hT), rT);
      if (!oT) return {
        overSlots: !1,
        shift: 0,
        rise: DT(TT, MT(TT, hT, mT, rT))
      };
      const WT = TT.endBottom - xT,
        BT = null === mT ? WT : Math.min(WT, TT.rowTop - mT),
        FT = {
          left: TT.endRight - TT.width,
          right: TT.endRight,
          height: TT.height,
          besideBottom: BT
        },
        RT = BT === WT ? rT(FT) : null !== (yT = rT(FT)) && void 0 !== yT ? yT : Math.ceil(TT.rowTop - BT);
      return {
        overSlots: !1,
        shift: 0,
        rise: DT(TT, MT(TT, FT, RT, rT))
      }
    }

    function DT(TT, wT) {
      return null === wT ? null : Math.min(wT, Math.max(0, Math.floor(TT.rowTop - TT.height)))
    }

    function MT(TT, wT, NT, dT) {
      var yT;
      const rT = wT.right - Math.max(TT.width, fT);
      return uT(TT, wT, NT, dT, null !== (yT = TT.keyFaces) && void 0 !== yT ? yT : [], VT.g, (NT => ({
        left: rT,
        top: NT - Math.max(TT.height, fT),
        right: wT.right,
        bottom: NT
      })))
    }

    function uT(TT, wT, NT, dT, yT, rT, xT) {
      return (0, VT.F)(NT, yT, (NT => xT(null === NT ? wT.besideBottom : TT.rowTop - NT)), (NT => {
        var yT;
        const xT = NT - rT;
        return null !== (yT = dT({
          ...wT,
          besideBottom: xT,
          judge: !0
        })) && void 0 !== yT ? yT : Math.ceil(TT.rowTop - xT)
      }))
    }
    const fT = 36,
      kT = 6,
      XT = new WeakMap,
      UT = new WeakMap;

    function lT(TT) {
      let {
        inGame: wT = !0
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      bT(TT) && bT(TT), (0, mT.c)(TT), (0, ST.d)(TT), wT && (0, hT.g)(TT), (0, VT.y)(TT), RT(TT)
    }

    function bT(TT) {
      var wT, NT, dT;
      const yT = TT.documentElement.classList,
        rT = (0, hT.j)(TT.documentElement, "shop");
      if (!(0, VT.x)(yT) || rT && (null === (wT = TT.defaultView) || void 0 === wT || null === (NT = wT.matchMedia) || void 0 === NT || !NT.call(wT, oT.b).matches)) return !1;
      const xT = TT.querySelector(".HotBarContainer.Touch .TouchInventoryKey.ShopKey"),
        YT = null === xT || void 0 === xT ? void 0 : xT.parentElement,
        GT = null === xT || void 0 === xT ? void 0 : xT.closest(".BottomMiddleElements"),
        mT = null === GT || void 0 === GT ? void 0 : GT.querySelector(".HotBarContainer.Touch .HotBarGameItemsContainer");
      if (!xT || !YT || !GT || !mT || GT.classList.contains("TouchInventoryOpen")) return !1;
      const WT = xT.getBoundingClientRect(),
        BT = function(TT) {
          const wT = TT.querySelector(".BagKey"),
            NT = wT.offsetHeight;
          if (0 === NT) return null;
          const dT = TT.getBoundingClientRect(),
            yT = Math.max(0, wT.getBoundingClientRect().height - NT);
          return {
            right: dT.right,
            bottom: dT.bottom - NT - kT,
            lift: yT
          }
        }(YT);
      if (0 === WT.width || null === BT) return !1;
      const FT = mT.getBoundingClientRect(),
        RT = YT.getBoundingClientRect().top,
        ST = XT.get(GT),
        DT = (0, VT.z)(GT),
        MT = AT({
          slotsLeft: FT.left,
          slotsRight: FT.right,
          width: WT.width,
          height: WT.height,
          roomWidth: xT.offsetWidth || WT.width,
          roomHeight: xT.offsetHeight || WT.height,
          zoneRight: (0, VT.t)(TT),
          rowTop: RT,
          obstacles: [],
          endRight: BT.right,
          endBottom: BT.bottom,
          endLift: BT.lift,
          touchKeys: LT(TT),
          keyFaces: gT(TT),
          shopMoved: rT
        }, (TT => {
          var wT, NT;
          return (0, VT.u)(UT, GT, {
            ...TT,
            rowTop: RT,
            obstacles: DT
          }, `end ${Math.round(BT.bottom-TT.besideBottom)}:${Math.round(TT.right-TT.left)}x${Math.round(TT.height)}`, !(null !== (wT = TT.judge) && void 0 !== wT && wT) && !(null !== (NT = null === ST || void 0 === ST ? void 0 : ST.overSlots) && void 0 !== NT && NT))
        }));
      XT.set(GT, MT), (null === ST || void 0 === ST ? void 0 : ST.overSlots) !== MT.overSlots && GT.classList.toggle("ShopOverSlots", MT.overSlots);
      return (0, VT.I)(GT, ST, MT, {
        shift: "--touch-shop-above-shift",
        riseClass: "ShopAboveUp",
        rise: "--touch-shop-above-rise"
      }) || (null !== (dT = null === ST || void 0 === ST ? void 0 : ST.overSlots) && void 0 !== dT && dT) !== MT.overSlots
    }

    function gT(TT) {
      return Array.from(TT.querySelectorAll(eT)).flatMap((TT => {
        const wT = TT.firstElementChild ? (0, YT.b)(TT) : null;
        return wT && wT.right > wT.left && wT.bottom > wT.top ? [wT] : []
      }))
    }
    const eT = ".TouchComponentsButtons .TouchKeyHit:not(.HudPreviewGhost):not(.HudPreviewContextSlot)";

    function LT(TT) {
      return Array.from(TT.querySelectorAll(eT)).flatMap((TT => {
        const wT = TT.getBoundingClientRect();
        return wT.width > 0 && wT.height > 0 ? [(0, rT.j)(wT)] : []
      }))
    }

    function ET(TT, wT, NT) {
      (0, dT.useLayoutEffect)((() => {
        var wT;
        const dT = null === (wT = TT.current) || void 0 === wT ? void 0 : wT.closest(".BottomMiddleElements");
        if (!dT || NT) return;
        const rT = new ResizeObserver((() => {
          BT(!1)
        }));
        let YT = "";
        const oT = new MutationObserver((TT => {
            const wT = (0, ST.h)(TT[0].target);
            wT !== YT && (YT = wT, BT(!1))
          })),
          hT = () => {
            rT.disconnect(), oT.disconnect();
            const TT = document.querySelector(".JoystickZone"),
              wT = null === TT || void 0 === TT ? void 0 : TT.querySelector(".Joystick");
            wT && (YT = (0, ST.h)(wT), oT.observe(wT, {
              attributes: !0,
              attributeFilter: ["class", "style"]
            }));
            for (const NT of [TT, document.querySelector(".BottomRightElements"), dT, dT.querySelector(".HotBarGameItemsContainer"), ...(0, VT.z)(dT), ...dT.querySelectorAll(VT.h)]) NT && rT.observe(NT)
          };
        let mT = null,
          WT = !1;
        const BT = TT => {
            WT ||= TT, mT ??= requestAnimationFrame((() => {
              mT = null, WT && (WT = !1, hT()), lT(document)
            }))
          },
          FT = new MutationObserver((() => {
            BT(!0)
          }));
        FT.observe(dT, {
          childList: !0
        });
        for (const TT of (0, VT.B)(dT)) FT.observe(TT, {
          childList: !0,
          subtree: !0
        });
        lT(document), hT();
        const RT = () => {
            BT(!0)
          },
          AT = [(0, yT.i)(xT.f, RT), (0, yT.i)(GT.e, RT)],
          DT = new MutationObserver((() => {
            BT(!1)
          }));
        return TT.current && DT.observe(TT.current, {
          attributes: !0,
          attributeFilter: ["data-pressing"],
          subtree: !0
        }), () => {
          DT.disconnect(), null !== mT && cancelAnimationFrame(mT), rT.disconnect(), oT.disconnect(), FT.disconnect();
          for (const TT of AT) TT()
        }
      }), [TT, wT, NT])
    }
  },
  11669: (TT, wT, NT) => {
    NT.d(wT, {
      d: () => RT,
      h: () => FT
    });
    var dT = NT(11618),
      yT = NT(11640),
      rT = NT(11658),
      xT = NT(11631),
      YT = NT(6414);
    const GT = 36;

    function oT(TT, wT, NT, rT) {
      var xT, YT;
      let GT = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : yT.d;
      if (!wT) return {
        x: 0,
        y: 0
      };
      const oT = {
        left: wT.left - GT,
        top: wT.top - GT,
        right: wT.right + GT,
        bottom: wT.bottom + GT
      };
      if (!(0, dT.m)(TT, oT, 0)) return {
        x: 0,
        y: 0
      };
      const VT = [{
          x: 0,
          y: oT.top - TT.bottom
        }, {
          x: 0,
          y: oT.bottom - TT.top
        }, {
          x: oT.left - TT.right,
          y: 0
        }, {
          x: oT.right - TT.left,
          y: 0
        }].sort(((TT, wT) => Math.abs(TT.x) + Math.abs(TT.y) - (Math.abs(wT.x) + Math.abs(wT.y)))),
        hT = wT => ({
          left: TT.left + wT.x,
          top: TT.top + wT.y,
          right: TT.right + wT.x,
          bottom: TT.bottom + wT.y
        }),
        mT = TT => {
          const wT = hT(TT);
          return wT.left >= NT.left && wT.top >= NT.top && wT.right <= NT.right && wT.bottom <= NT.bottom
        },
        WT = null !== (xT = null !== (YT = VT.find((TT => mT(TT) && (TT => !rT.some((wT => (0, dT.m)(hT(TT), wT, 0))))(TT)))) && void 0 !== YT ? YT : VT.find(mT)) && void 0 !== xT ? xT : VT[0];
      return {
        x: Math.round(WT.x),
        y: Math.round(WT.y)
      }
    }

    function VT(TT, wT, NT, rT) {
      let xT = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : yT.d;
      if (!wT || !(0, dT.m)(TT, {
          left: wT.left - xT,
          top: wT.top - xT,
          right: wT.right + xT,
          bottom: wT.bottom + xT
        }, 0)) return {
        x: 0,
        y: 0
      };
      const YT = (0, yT.F)(Math.floor(wT.top - xT - TT.bottom), rT, (wT => ({
        left: TT.left,
        top: TT.top + wT,
        right: TT.right,
        bottom: TT.bottom + wT
      })), (wT => Math.floor(wT - xT - TT.bottom)));
      return TT.top + YT >= NT.top ? {
        x: 0,
        y: YT
      } : {
        x: 0,
        y: 0
      }
    }
    const hT = new WeakMap,
      mT = ["--shop-ring-clear-x", "--shop-ring-clear-y", "--shop-ring-clear-on"];

    function WT(TT, wT) {
      var NT;
      const dT = `${wT.x},${wT.y}`;
      if ((null !== (NT = hT.get(TT)) && void 0 !== NT ? NT : "0,0") !== dT) {
        hT.set(TT, dT);
        for (const [NT, yT] of [
            [mT[0], 0 === wT.x ? "" : `${wT.x}px`],
            [mT[1], 0 === wT.y ? "" : `${wT.y}px`],
            [mT[2], "0,0" === dT ? "" : "1"]
          ]) "" === yT ? TT.style.removeProperty(NT) : TT.style.setProperty(NT, yT)
      }
    }
    const BT = [".HotBarContainer.Touch .HotBarGameItemsContainer", ".TouchComponentsButtons .TouchKeyHit:not(.HudPreviewGhost):not(.HudPreviewContextSlot)", ".TouchSprintHit:not(.HudPreviewGhost)"].join(", ");

    function FT(TT) {
      const {
        classList: wT,
        style: NT
      } = TT, dT = wT.contains("Resting") || wT.contains("AutorunHome");
      return [wT.contains("Resting"), dT, NT.display, NT.width, dT ? NT.transform : "" !== NT.transform].join("|")
    }

    function RT(TT) {
      var wT;
      const NT = TT.documentElement.classList,
        dT = TT.querySelector(".HotBarContainer.Touch .TouchInventoryKey.ShopKey"),
        hT = null === dT || void 0 === dT ? void 0 : dT.closest(".BottomMiddleElements"),
        mT = null !== hT && void 0 !== hT ? hT : TT.querySelector(".BottomMiddleElements"),
        FT = TT.defaultView,
        RT = (0, rT.j)(TT.documentElement, "shop"),
        ST = (0, yT.x)(NT) && !RT;
      if (!dT || !hT || !FT || !NT.contains("TouchHotbar") || RT || !ST && (!NT.contains("TouchHotbarKeysAbove") || !0 !== (null === (wT = FT.matchMedia) || void 0 === wT ? void 0 : wT.call(FT, xT.b).matches)) || "hidden" === getComputedStyle(dT).visibility) return void(mT && WT(mT, {
        x: 0,
        y: 0
      }));
      if (dT.closest(".InventoryOpen") || TT.querySelector(".HotBarContainer.Touch .TouchInventoryKey[data-pressing]")) return;
      const AT = function(TT, wT) {
        const NT = TT.querySelector(".JoystickZone .Joystick"),
          dT = null === NT || void 0 === NT ? void 0 : NT.closest(".JoystickZone");
        if (!NT || !dT) return null;
        const yT = NT.classList.contains("Resting"),
          rT = yT && TT.documentElement.classList.contains(YT.d),
          xT = function(TT) {
            let {
              resting: wT,
              shown: NT,
              placed: dT
            } = TT;
            return wT ? NT ? "drawn" : "none" : NT ? dT ? "hold" : "drawn" : "placeholder"
          }({
            resting: yT || NT.classList.contains("AutorunHome"),
            shown: !rT && "none" !== wT.getComputedStyle(NT).display,
            placed: "" !== NT.style.transform
          });
        if ("hold" === xT || "none" === xT) return "hold" === xT ? "hold" : null;
        const GT = dT.getBoundingClientRect();
        if (0 === GT.width || 0 === GT.height) return null;
        const oT = "drawn" === xT && (yT || NT.classList.contains("AutorunHome")) ? function(TT, wT) {
          const NT = /^translate\((-?[\d.]+)px, (-?[\d.]+)px\)$/.exec(TT.style.transform),
            dT = parseFloat(TT.style.width);
          if (!NT || !(dT > 0)) return null;
          const yT = wT.left + Number(NT[1]),
            rT = wT.top + Number(NT[2]);
          return {
            left: yT,
            top: rT,
            right: yT + dT,
            bottom: rT + dT
          }
        }(NT, GT) : null;
        if (oT) return oT;
        if ("drawn" === xT) {
          var VT;
          const TT = (null !== (VT = NT.querySelector(".JoystickBase")) && void 0 !== VT ? VT : NT).getBoundingClientRect();
          return TT.width > 0 ? {
            left: TT.left,
            top: TT.top,
            right: TT.right,
            bottom: TT.bottom
          } : null
        }
        const hT = parseFloat(NT.style.width);
        if (!(hT > 0)) return null;
        const mT = GT.left + .15 * wT.innerWidth,
          WT = GT.top + .5 * wT.innerHeight;
        return {
          left: mT,
          top: WT,
          right: mT + hT,
          bottom: WT + hT
        }
      }(TT, FT);
      if ("hold" === AT) return;
      WT(hT, {
        x: 0,
        y: 0
      });
      const DT = (0, rT.b)(dT);
      if (0 === DT.width) return;
      const MT = {
          left: Math.min(DT.left, DT.right - GT),
          top: Math.min(DT.top, DT.bottom - GT),
          right: DT.right,
          bottom: DT.bottom
        },
        uT = TT.querySelector(".HotBarContainer.Touch .TouchInventoryKey.BagKey"),
        fT = uT && "hidden" !== getComputedStyle(uT).visibility ? (0, rT.b)(uT) : null,
        kT = fT && fT.width > 0 && fT.height > 0 ? [{
          left: fT.left,
          top: Math.min(fT.top, fT.bottom - GT),
          right: Math.max(fT.right, fT.left + GT),
          bottom: fT.bottom
        }] : [],
        XT = ST ? (0, yT.z)(hT) : [],
        UT = kT.concat(Array.from(TT.querySelectorAll(BT)).concat(XT).flatMap((TT => {
          const wT = TT.getBoundingClientRect();
          return wT.width > 0 && wT.height > 0 ? [{
            left: wT.left,
            top: wT.top,
            right: wT.right,
            bottom: wT.bottom
          }] : []
        })));
      WT(hT, (ST ? VT : oT)(MT, AT, {
        left: 0,
        top: 0,
        right: FT.innerWidth,
        bottom: FT.innerHeight
      }, UT))
    }
  },
  11649: (TT, wT, NT) => {
    NT.d(wT, {
      b: () => mT,
      e: () => hT,
      i: () => FT
    });
    var dT = NT(78),
      yT = NT(32),
      rT = NT(11618),
      xT = NT(4203),
      YT = NT(11628),
      GT = NT(11622),
      oT = NT(5936);

    function VT(TT) {
      const wT = TT.getBoundingClientRect();
      return wT.width > 0 && wT.height > 0 ? (0, rT.j)(wT) : null
    }

    function hT(TT) {
      if (TT.classList.contains("TouchInventoryKey") && TT.classList.contains("Hidden")) return null;
      const wT = TT.ownerDocument.documentElement.classList,
        NT = TT.classList.contains("ShopKey") ? "HudHide-shop" : TT.classList.contains("BagKey") ? "HudHide-bag" : null;
      return null !== NT && (wT.contains(NT) || wT.contains("HudHide-inventory")) ? null : VT(TT)
    }

    function mT(TT) {
      const wT = VT(TT),
        NT = TT.firstElementChild;
      if (null === wT) return null;
      const {
        x: dT,
        y: yT
      } = (0, rT.e)(wT), xT = NT.offsetWidth / 2, YT = NT.offsetHeight / 2;
      return {
        left: dT - xT,
        top: yT - YT,
        right: dT + xT,
        bottom: yT + YT
      }
    }
    const WT = `.TouchInventoryKey, .TouchSprintKey, ${xT.d}`;

    function BT(TT, wT) {
      const NT = wT.map((wT => {
        const NT = TT.ownerDocument.createElement("div");
        return NT.className = `TouchSlotProbe TouchSlot${wT}`, {
          slot: wT,
          probe: NT
        }
      }));
      TT.append(...NT.map((TT => {
        let {
          probe: wT
        } = TT;
        return wT
      })));
      try {
        const dT = NT.map((TT => {
          let {
            slot: wT,
            probe: NT
          } = TT;
          return {
            slot: wT,
            face: VT(NT)
          }
        }));
        if (dT.every((TT => {
            let {
              face: wT
            } = TT;
            return null === wT
          }))) return null;
        const yT = [...TT.querySelectorAll(":scope > .TouchKeyHit")].filter((TT => TT.classList.contains("BoostKey") || !wT.some((wT => TT.classList.contains(`TouchSlot${wT}`))))).map(mT),
          xT = [...TT.ownerDocument.querySelectorAll(WT)].map(hT);
        return function(TT, wT) {
          const NT = [...wT],
            dT = [],
            yT = [];
          for (const {
              face: YT,
              slot: oT
            }
            of TT) null !== YT && (NT.some((TT => (0, rT.m)(YT, TT, GT.e))) ? yT.push(oT) : (dT.push(oT), NT.push(YT)));
          const xT = [...dT, ...yT];
          return TT.map((TT => {
            let {
              slot: wT,
              face: NT
            } = TT;
            return null === NT ? wT : xT.shift()
          }))
        }(dT, [...yT, ...xT].filter((TT => null !== TT)))
      } finally {
        for (const {
            probe: TT
          }
          of NT) TT.remove()
      }
    }

    function FT(TT, wT) {
      const [NT, rT] = (0, dT.useState)((() => (0, YT.l)(TT)));
      return (0, dT.useLayoutEffect)((() => {
        var NT;
        const dT = wT.current;
        if (!dT) return;
        const GT = (0, YT.l)(TT),
          VT = () => {
            const TT = BT(dT, GT);
            rT((wT => {
              const NT = null !== TT && void 0 !== TT ? TT : wT.length === GT.length ? wT : GT;
              return NT.join() === wT.join() ? wT : NT
            }))
          };
        VT(), window.addEventListener("resize", VT);
        const hT = "undefined" === typeof ResizeObserver ? null : new ResizeObserver(VT);
        null === hT || void 0 === hT || hT.observe(null !== (NT = dT.closest(".BottomRightElements")) && void 0 !== NT ? NT : dT);
        const mT = [(0, yT.i)(xT.f, VT), (0, yT.i)(oT.e, VT), (0, yT.i)(xT.r, VT)];
        return () => {
          window.removeEventListener("resize", VT), null === hT || void 0 === hT || hT.disconnect();
          for (const TT of mT) TT()
        }
      }), [TT, wT]), NT.length === (0, YT.l)(TT).length ? NT : (0, YT.l)(TT)
    }
  },
  11618: (TT, wT, NT) => {
    NT.d(wT, {
      A: () => mT,
      B: () => oT,
      C: () => BT,
      F: () => rT,
      e: () => yT,
      g: () => YT,
      j: () => dT,
      k: () => FT,
      m: () => WT,
      n: () => VT,
      p: () => xT,
      r: () => RT,
      u: () => hT,
      y: () => GT
    });
    const dT = TT => ({
      left: TT.left,
      top: TT.top,
      right: TT.right,
      bottom: TT.bottom
    });

    function yT(TT) {
      return {
        x: (TT.left + TT.right) / 2,
        y: (TT.top + TT.bottom) / 2
      }
    }

    function rT(TT) {
      return 0 === TT.length ? null : TT.reduce(((TT, wT) => ({
        left: Math.min(TT.left, wT.left),
        top: Math.min(TT.top, wT.top),
        right: Math.max(TT.right, wT.right),
        bottom: Math.max(TT.bottom, wT.bottom)
      })))
    }

    function xT(TT, wT) {
      const NT = Math.max(0, (wT - (TT.right - TT.left)) / 2),
        dT = Math.max(0, (wT - (TT.bottom - TT.top)) / 2);
      return {
        left: TT.left - NT,
        top: TT.top - dT,
        right: TT.right + NT,
        bottom: TT.bottom + dT
      }
    }

    function YT(TT, wT) {
      return wT.x >= TT.left && wT.x <= TT.right && wT.y >= TT.top && wT.y <= TT.bottom
    }

    function GT(TT, wT, NT) {
      let dT = null,
        rT = 1 / 0;
      for (const {
          id: yT,
          box: xT
        }
        of wT) {
        const wT = (xT.right - xT.left) * (xT.bottom - xT.top);
        YT(xT, TT) && wT < rT && (rT = wT, dT = yT)
      }
      if (null !== dT) return dT;
      let GT = 1 / 0;
      for (const {
          id: oT,
          box: VT
        }
        of wT) {
        if (!YT(xT(VT, NT), TT)) continue;
        const wT = yT(VT),
          rT = Math.hypot(TT.x - wT.x, TT.y - wT.y);
        rT < GT && (GT = rT, dT = oT)
      }
      return dT
    }

    function oT(TT, wT, NT) {
      return {
        left: NT.left,
        top: NT.top,
        right: TT - NT.right,
        bottom: wT - NT.bottom
      }
    }

    function VT(TT, wT, NT, dT) {
      const yT = (TT, wT, NT) => Math.max(Math.min(wT, 0), Math.min(Math.max(NT, 0), TT));
      return {
        x: yT(wT, dT.left - TT.left, dT.right - TT.right),
        y: yT(NT, dT.top - TT.top, dT.bottom - TT.bottom)
      }
    }

    function hT(TT, wT, NT, dT, yT) {
      const rT = TT.dx * dT + wT,
        xT = TT.dy * yT + NT,
        YT = TT => Math.max(-1, Math.min(1, TT));
      return {
        dx: YT(rT / dT),
        dy: YT(xT / yT)
      }
    }

    function mT(TT, wT, NT, dT) {
      return wT <= 0 || NT <= 0 ? 1 : Math.max(.05, Math.min(1, TT / wT, dT / NT))
    }

    function WT(TT, wT, NT) {
      return Math.min(TT.right, wT.right) - Math.max(TT.left, wT.left) > NT && Math.min(TT.bottom, wT.bottom) - Math.max(TT.top, wT.top) > NT
    }

    function BT(TT, wT) {
      const NT = (TT, wT, NT, dT) => wT - TT > dT - NT ? NT - TT > wT - dT ? dT - wT : NT - TT : TT < NT ? NT - TT : wT > dT ? dT - wT : 0;
      return {
        x: NT(TT.left, TT.right, wT.left, wT.right),
        y: NT(TT.top, TT.bottom, wT.top, wT.bottom)
      }
    }

    function FT(TT, wT, NT) {
      return WT(TT, {
        left: 0,
        top: 0,
        right: wT,
        bottom: NT
      }, 0)
    }

    function RT(TT, wT) {
      let {
        avoid: NT = null,
        bounds: dT = null
      } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {}, yT = 0, rT = 1 / 0;
      return TT.forEach(((TT, xT) => {
        const YT = wT.filter((wT => WT(TT, wT, 0))).length,
          GT = null !== dT && (TT.left < dT.left || TT.top < dT.top || TT.right > dT.right || TT.bottom > dT.bottom),
          oT = YT + (NT && WT(TT, NT, 0) ? 1e3 : 0) + (GT ? 1e6 : 0);
        oT < rT && (yT = xT, rT = oT)
      })), yT
    }
  },
  11614: (TT, wT, NT) => {
    NT.d(wT, {
      A: () => mT,
      C: () => hT,
      d: () => YT,
      e: () => MT,
      h: () => DT,
      j: () => AT,
      l: () => GT,
      o: () => BT,
      r: () => VT,
      u: () => fT,
      w: () => uT,
      x: () => oT,
      y: () => WT
    });
    var dT = NT(11618),
      yT = NT(4134);
    const rT = {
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
        ...Object.fromEntries(yT.I.map((TT => [TT, "menu"])))
      },
      xT = TT => yT.B.filter((wT => rT[wT] === TT)),
      YT = new Set(xT("cluster")),
      GT = new Set(xT("inventory")),
      oT = TT => "inventory" === TT || GT.has(TT),
      VT = TT => {
        const wT = rT[TT];
        return void 0 === wT ? [] : [wT, ...VT(wT)]
      },
      hT = TT => [TT, ...VT(TT)],
      mT = (TT, wT, NT) => "bag" === TT && wT ? NT("inventory") ? ["inventory"] : NT("shop") ? [TT, "shop"] : [TT] : [TT],
      WT = (TT, wT, NT, yT) => {
        const rT = TT => {
          const rT = wT[TT],
            {
              x: xT,
              y: YT
            } = rT && yT(TT) ? (0, dT.C)(rT, NT) : {
              x: 0,
              y: 0
            };
          return rT && {
            left: rT.left + xT,
            top: rT.top + YT,
            right: rT.right + xT,
            bottom: rT.bottom + YT
          }
        };
        return TT.flatMap((TT => {
          const xT = wT[TT];
          if ("inventory" !== TT || !xT || xT.right - xT.left <= NT.right - NT.left && xT.bottom - xT.top <= NT.bottom - NT.top) return [TT];
          const [YT, GT] = [rT("shop"), rT("bag")];
          return YT && GT && !(0, dT.m)(YT, GT, 0) ? ["shop", "bag"].filter(yT) : [TT]
        }))
      },
      BT = new Map([
        ["cluster", YT],
        ["inventory", GT]
      ]),
      FT = ["cluster"],
      RT = [...FT, ...yT.B.filter((TT => !FT.includes(TT) && !rT[TT]))],
      ST = TT => [TT, ...xT(TT).flatMap(ST)],
      AT = RT.flatMap(ST).map((TT => ({
        id: TT,
        label: `hudLayout:${TT}`,
        ...yT.y[TT],
        parent: rT[TT]
      }))),
      DT = Object.fromEntries(AT.map((TT => [TT.id, TT]))),
      MT = "data-hud-el";

    function uT(TT, wT, NT, dT) {
      const yT = NT(function(TT, wT) {
          return "attack" !== TT || wT ? DT[TT].label : "hudLayout:attackContext"
        }(TT, wT)),
        rT = dT[TT];
      return rT ? NT("hudLayout:slotWithKey", {
        slot: yT,
        key: rT
      }) : yT
    }

    function fT(TT, wT, NT, dT) {
      return TT.map((TT => uT(TT, wT, NT, dT))).join(", ")
    }
  },
  11628: (TT, wT, NT) => {
    NT.d(wT, {
      d: () => YT,
      f: () => rT,
      j: () => yT,
      l: () => xT,
      n: () => mT,
      p: () => oT,
      t: () => hT,
      w: () => VT,
      z: () => GT
    });
    var dT = NT(4134);
    const yT = ["J", "C", "A", "P", "U", "X", "G", "Z", "D"],
      rT = {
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

    function xT(TT) {
      return TT ? ["X"] : ["P", "X"]
    }
    const YT = Object.freeze({
      faces: null,
      names: Object.freeze({}),
      shop: !0,
      bag: !0,
      sprint: !0,
      items: null,
      rowIcons: dT.I,
      pinnedIcons: Object.freeze({
        rightOfCamera: null,
        leftEnd: null
      })
    });

    function GT(TT, wT, NT) {
      const dT = TT.querySelector(".InGameUi .TouchComponentsButtons");
      if (!dT) return YT;
      const rT = {},
        xT = {};
      for (const YT of yT) {
        const TT = dT.querySelector(`.TouchSlot${YT} > .TouchKey`);
        if (TT) {
          var GT, oT;
          rT[YT] = TT.cloneNode(!0);
          const wT = (null !== (GT = null === (oT = TT.querySelector(".TouchKeyLabel")) || void 0 === oT ? void 0 : oT.textContent) && void 0 !== GT ? GT : "").split(/\s+/).filter((TT => !/[\d\xd7]/.test(TT))).join(" ");
          wT && (xT[YT] = wT)
        }
      }
      const VT = wT => {
          const NT = TT.querySelector(`.InGameUi ${wT}`);
          return null !== NT && !NT.classList.contains("Hidden")
        },
        hT = [...TT.querySelectorAll(".InGameUi .HotBarContainer.Touch .HotBarGameItemsContainer .InvenItem")].map((TT => TT.cloneNode(!0)));
      return {
        faces: Object.keys(rT).length > 0 ? rT : null,
        names: xT,
        shop: VT(".TouchInventoryKey.ShopKey"),
        bag: VT(".TouchInventoryKey.BagKey"),
        sprint: VT(".TouchSprintHit"),
        items: hT.length > 0 ? hT : null,
        rowIcons: wT,
        pinnedIcons: NT
      }
    }

    function oT(TT, wT) {
      const {
        faces: NT
      } = TT;
      return null === NT || yT.some((TT => rT[TT] === wT && void 0 !== NT[TT]))
    }

    function VT(TT, wT) {
      const NT = {};
      for (const dT of [...xT(wT), "G"]) {
        const wT = TT.names[dT];
        wT && (NT[rT[dT]] = wT)
      }
      return NT
    }

    function hT(TT, wT) {
      const {
        faces: NT
      } = TT;
      if (null === NT) return [];
      const dT = new Set(Object.keys(NT).map((TT => rT[TT])));
      return xT(wT).filter((TT => !dT.has(rT[TT])))
    }

    function mT(TT, wT) {
      TT.replaceChildren(...[...wT.childNodes].map((TT => TT.cloneNode(!0))))
    }
  },
  11622: (TT, wT, NT) => {
    NT.d(wT, {
      e: () => YT,
      i: () => VT
    });
    var dT = NT(11618),
      yT = NT(11614),
      rT = NT(4134),
      xT = NT(4198);
    const YT = 2,
      GT = new Set(["effects"]),
      oT = (TT, wT, NT) => {
        const dT = (0, yT.r)(wT).includes(TT) ? TT : (0, yT.r)(TT).includes(wT) ? wT : null;
        if (null === dT || "joystick" === dT || "chat" === dT) return !1;
        const YT = dT === TT ? wT : TT;
        if ("menu" === dT) return (0, xT.B)(YT, NT.hudElements[YT]);
        if ("hotbar" !== dT || !(0, yT.x)(YT)) return !0;
        if ((0, rT.Q)(NT.hudElements[YT]) || (0, rT.Q)(NT.hudElements.inventory)) return !1;
        return !(NT.hudLocked.includes(YT) || NT.hudLocked.includes("inventory")) || (0, rT.N)(NT.hudElements.hotbar)
      };

    function VT(TT, wT, NT, VT) {
      const hT = TT => (0, yT.C)(TT).some((TT => (0, rT.v)(NT.hudElements, TT) || (0, xT.A)(TT, NT, VT)));
      if (hT(TT) || GT.has(TT)) return [];
      const mT = TT => {
          var wT, dT;
          return "shop" === TT && 1 !== (null !== (wT = null === (dT = NT.hudElements.bag) || void 0 === dT ? void 0 : dT[2]) && void 0 !== wT ? wT : 1) || (0, yT.C)(TT).some((TT => void 0 !== NT.hudElements[TT]))
        },
        WT = yT.o.get(TT),
        BT = wT.filter((wT => {
          let {
            id: NT
          } = wT;
          return WT ? WT.has(NT) && !hT(NT) : NT === TT
        })),
        FT = new Set;
      for (const yT of wT) yT.id === TT || null !== WT && void 0 !== WT && WT.has(yT.id) || FT.has(yT.id) || hT(yT.id) || GT.has(yT.id) || BT.some((TT => {
        let {
          id: wT,
          box: rT
        } = TT;
        return !oT(wT, yT.id, NT) && (mT(wT) || mT(yT.id)) && (0, dT.m)(rT, yT.box, YT)
      })) && FT.add(yT.id);
      return [...FT]
    }
  },
  11337: (TT, wT, NT) => {
    NT.d(wT, {
      c: () => yT,
      f: () => dT
    });
    const dT = "controllerOpenKeyboard",
      yT = "controllerKeyboardVisible"
  },
  11475: (TT, wT, NT) => {
    NT.d(wT, {
      b: () => ST,
      d: () => uT,
      f: () => MT,
      j: () => DT,
      k: () => fT,
      l: () => kT
    });
    var dT = NT(433),
      yT = NT(78),
      rT = NT(1826),
      xT = NT(1414),
      YT = NT(32),
      GT = NT(46),
      oT = NT(11470);
    const VT = "quickChatPhrases",
      hT = "quickChatCustomPhrasesChanged",
      mT = {
        "quickChat:gg": "gg",
        "quickChat:hi": "hi",
        "quickChat:thanks": "thanks",
        "quickChat:gl": "gl",
        "quickChat:brb": "brb",
        "quickChat:yes": "yes",
        "quickChat:no": "no",
        "quickChat:help": "help"
      },
      WT = TT => {
        if ("string" !== typeof TT) return null;
        const wT = TT.trim().slice(0, dT.Sc).trim();
        return "" === wT || wT.startsWith("/") ? null : wT
      },
      BT = TT => {
        const wT = {};
        if (!Array.isArray(TT)) return wT;
        for (const NT of TT) {
          if (!Array.isArray(NT)) continue;
          const TT = oT.e.find((TT => mT[TT] === NT[0])),
            dT = WT(NT[1]);
          void 0 !== TT && null !== dT && (wT[TT] = dT)
        }
        return wT
      };
    let FT = BT(GT.i.getItem(VT));
    const RT = () => {
      FT = BT(GT.i.getItem(VT))
    };
    "undefined" !== typeof window && window.addEventListener("storage", (TT => {
      TT.key !== GT.i.userKeyToStorageKey(VT) && null !== TT.key || (RT(), YT.h.Xh(hT, FT))
    }));
    const ST = () => FT,
      AT = TT => {
        FT = TT;
        const wT = (TT => oT.e.flatMap((wT => {
          const NT = TT[wT];
          return void 0 === NT ? [] : [
            [mT[wT], NT]
          ]
        })))(TT);
        0 === wT.length ? GT.i.removeItem(VT) : GT.i.setItem(VT, wT), YT.h.Xh(hT, TT)
      },
      DT = (TT, wT, NT) => {
        const dT = WT(wT),
          yT = {
            ...FT
          };
        null === dT || dT === NT ? delete yT[TT] : yT[TT] = dT, yT[TT] !== FT[TT] && AT(yT)
      },
      MT = TT => {
        if (void 0 !== FT[TT]) {
          const wT = {
            ...FT
          };
          delete wT[TT], AT(wT)
        }
      },
      uT = () => {
        Object.keys(FT).length > 0 && AT({})
      },
      fT = () => (0, rT.j)(hT, FT),
      kT = () => {
        const {
          t: TT
        } = (0, xT.G)(), wT = fT();
        return (0, yT.useMemo)((() => oT.e.map((NT => {
          var dT;
          return null !== (dT = wT[NT]) && void 0 !== dT ? dT : TT(NT)
        }))), [TT, wT])
      }
  },
  11470: (TT, wT, NT) => {
    NT.d(wT, {
      c: () => rT,
      e: () => dT,
      h: () => yT
    });
    const dT = ["quickChat:gg", "quickChat:hi", "quickChat:thanks", "quickChat:gl", "quickChat:brb", "quickChat:yes", "quickChat:no", "quickChat:help"];
    const yT = new class {
        constructor() {
          this.lastSendMs = -1 / 0
        }
        claim(TT) {
          return !(TT - this.lastSendMs < 2e3) && (this.lastSendMs = TT, !0)
        }
        nextClaimMs() {
          return this.lastSendMs + 2e3
        }
      },
      rT = (TT, wT, NT) => {
        if (!TT.startsWith("/")) return [];
        const dT = [];
        for (let yT = wT.length - 1; yT >= 0 && dT.length < NT; yT--) {
          const NT = wT[yT].trim();
          NT.startsWith(TT) && NT !== TT && !dT.includes(NT) && dT.push(NT)
        }
        return dT
      }
  },
  11603: (TT, wT, NT) => {
    NT.d(wT, {
      d: () => YT,
      g: () => GT
    });
    var dT = NT(26),
      yT = NT(1706),
      rT = NT(120);
    const xT = {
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

    function YT() {
      return (0, rT.isMobile)() && "function" === typeof navigator.vibrate
    }
    const GT = new class {
      constructor(TT) {
        this.deps = TT, this.lastAt = new Map, this.lastAnyAt = -1 / 0, this.playingUntil = -1 / 0, this.playingPriority = 0
      }
      play(TT, wT) {
        var NT;
        if (!this.deps.enabled()) return;
        const dT = xT[TT],
          yT = null !== wT && void 0 !== wT ? wT : dT.pattern;
        if (null === yT) return void console.warn("No vibration pattern for", TT);
        const rT = this.deps.now();
        rT - this.lastAnyAt < 40 && dT.priority < this.playingPriority || rT - (null !== (NT = this.lastAt.get(TT)) && void 0 !== NT ? NT : -1 / 0) < dT.minGapMs || rT < this.playingUntil && dT.priority < this.playingPriority || (this.lastAt.set(TT, rT), this.lastAnyAt = rT, this.playingUntil = rT + yT.reduce(((TT, wT) => TT + wT), 0), this.playingPriority = dT.priority, this.deps.vibrate(yT))
      }
    }({
      vibrate: TT => {
        navigator.vibrate([...TT])
      },
      now: () => performance.now(),
      enabled: () => YT() && dT.b.get("isTouchScreen") && dT.b.get("clientEscMenuOptions").vibration && !(0, yT.i)()
    })
  },
  11534: (TT, wT, NT) => {
    NT.d(wT, {
      e: () => rT,
      g: () => yT
    });
    let dT = null;

    function yT() {
      dT = performance.now()
    }

    function rT() {
      return dT
    }
  },
  11598: (TT, wT, NT) => {
    NT.d(wT, {
      b: () => yT,
      e: () => xT,
      i: () => YT,
      j: () => GT
    });
    var dT = NT(32);
    const yT = "touchSprintChanged";
    let rT = !0;

    function xT() {
      return rT
    }

    function YT(TT) {
      TT !== rT && (rT = TT, dT.h.Xh(yT, TT))
    }

    function GT(TT, wT) {
      return null !== TT && null !== wT && TT > wT
    }
  },
  11462: (TT, wT, NT) => {
    function dT(TT, wT) {
      return !TT.hidden && (wT || !TT.isRewardedAd)
    }

    function yT(TT) {
      return "object" === typeof TT ? TT.option : TT
    }

    function rT(TT, wT) {
      var NT;
      if ("dropdown" === (null === (NT = TT.userInput) || void 0 === NT ? void 0 : NT.type) && "object" === typeof TT.userInput.dropdownOptions[0]) {
        for (const NT of TT.userInput.dropdownOptions)
          if (yT(NT) === wT) return "object" === typeof NT ? NT.cost : TT.cost;
        console.error("Didn't find matching option for dropdown item. Item:", TT, "input:", wT)
      }
      return TT.cost
    }

    function xT(TT, wT, NT) {
      var dT;
      const yT = null !== (dT = NT.excludedPlayers) && void 0 !== dT ? dT : [wT];
      return TT.filter((TT => !yT.includes(TT)))
    }
    NT.d(wT, {
      d: () => rT,
      h: () => yT,
      i: () => xT,
      m: () => dT
    })
  }
};
Object.freeze(modules);
for (const TT in modules) Object.freeze(modules[TT]);