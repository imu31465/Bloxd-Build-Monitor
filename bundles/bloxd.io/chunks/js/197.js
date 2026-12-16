export const id = 197;
export const ids = [197];
export const modules = {
  12590: (II, JI, iI) => {
    iI.d(JI, {
      e: () => MI,
      i: () => wI,
      k: () => eI,
      l: () => uI
    });
    var pI = iI(12556),
      rI = iI(4523);
    const mI = [{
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
      EI = ".HotBarContainer.Touch .TouchInventoryKeys";

    function gI(II) {
      return mI.find((JI => II.matches(JI.key)))
    }

    function wI(II) {
      var JI, iI;
      return null !== (JI = null === (iI = gI(II)) || void 0 === iI ? void 0 : iI.id) && void 0 !== JI ? JI : null
    }

    function MI(II) {
      const JI = II.getBoundingClientRect(),
        iI = function(II) {
          var JI;
          const iI = gI(II),
            pI = null === (JI = II.parentElement) || void 0 === JI ? void 0 : JI.style;
          return iI && pI ? {
            x: parseFloat(pI.getPropertyValue(iI.x)) || 0,
            y: parseFloat(pI.getPropertyValue(iI.y)) || 0
          } : {
            x: 0,
            y: 0
          }
        }(II);
      return {
        left: JI.left - iI.x,
        top: JI.top - iI.y,
        right: JI.right - iI.x,
        bottom: JI.bottom - iI.y,
        width: JI.width,
        height: JI.height,
        move: iI
      }
    }

    function uI(II, JI) {
      return II.classList.contains((0, rI.E)(JI))
    }

    function xI(II, JI) {
      return ["hotbar", "inventory", JI].some((JI => II.classList.contains((0, rI.E)(JI)) || "" !== II.style.getPropertyValue((0, rI.I)(JI))))
    }

    function kI(II) {
      return Math.abs(II) < 1 ? 0 : Math.round(II)
    }

    function eI(II) {
      let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : function(II) {
        var JI;
        const iI = II.defaultView;
        if (!iI || !II.body) return null;
        let pI = PI.get(II);
        null !== (JI = pI) && void 0 !== JI && JI.isConnected || (pI = II.createElement("div"), pI.setAttribute("aria-hidden", "true"), pI.style.cssText = "position: fixed; inset: var(--hud-inset-top) var(--hud-inset-right) var(--hud-inset-bottom) var(--hud-inset-left); visibility: hidden; pointer-events: none", II.body.appendChild(pI), PI.set(II, pI));
        const rI = pI.getBoundingClientRect();
        if (rI.width <= 0 || rI.height <= 0) return null;
        return {
          top: rI.top,
          right: iI.innerWidth - rI.right,
          bottom: iI.innerHeight - rI.bottom,
          left: rI.left
        }
      }(II);
      const iI = II.querySelector(EI),
        rI = II.defaultView;
      if (!iI || !rI || null === JI || iI.classList.contains("InventoryOpen") || iI.closest(".TouchInventoryOpen") || iI.querySelector("[data-pressing]")) return;
      const gI = (0, pI.H)(rI.innerWidth, rI.innerHeight, JI),
        wI = mI.map((JI => {
          var pI;
          const rI = iI.querySelector(JI.key),
            mI = rI ? MI(rI) : null;
          return {
            vars: JI,
            was: null !== (pI = null === mI || void 0 === mI ? void 0 : mI.move) && void 0 !== pI ? pI : {
              x: 0,
              y: 0
            },
            box: mI && mI.width > 0 && mI.height > 0 ? mI : null,
            placed: xI(II.documentElement, JI.id),
            ownMove: uI(II.documentElement, JI.id)
          }
        })),
        [eI, DI] = wI,
        LI = eI.box && DI.box && !eI.ownMove && !DI.ownMove && (eI.placed || DI.placed) && eI.box.left < DI.box.right && DI.box.left < eI.box.right ? (0, pI.L)([eI.box, DI.box]) : null;
      for (const {
          vars: mI,
          was: EI,
          box: MI,
          placed: uI
        }
        of wI) {
        let II = {
          x: 0,
          y: 0
        };
        if (uI && !MI) continue;
        const JI = null !== LI && void 0 !== LI ? LI : uI ? MI : null;
        if (JI) {
          const iI = (0, pI.K)(JI, gI);
          II = {
            x: kI(iI.x),
            y: kI(iI.y)
          }
        }
        II.x === EI.x && II.y === EI.y || (0 === II.x && 0 === II.y ? (iI.style.removeProperty(mI.x), iI.style.removeProperty(mI.y), mI.on && iI.style.removeProperty(mI.on)) : (iI.style.setProperty(mI.x, `${II.x}px`), iI.style.setProperty(mI.y, `${II.y}px`), mI.on && iI.style.setProperty(mI.on, "1")))
      }
    }
    const PI = new WeakMap
  },
  12573: (II, JI, iI) => {
    iI.d(JI, {
      D: () => LI,
      H: () => PI,
      K: () => uI,
      N: () => DI,
      Q: () => cI,
      R: () => nI,
      T: () => xI,
      c: () => rI,
      f: () => mI,
      i: () => XI,
      j: () => wI,
      n: () => gI,
      r: () => EI,
      t: () => ZI,
      u: () => kI,
      v: () => yI,
      x: () => MI,
      z: () => hI
    });
    var pI = iI(12581);
    const rI = 6,
      mI = 4,
      EI = ["HudMove-inventory", "HudLocked-inventory"],
      gI = ["HudMove-inventory", "HudMove-shop", "HudMove-bag"],
      wI = [...EI, "HudMove-shop", "HudMove-bag"];

    function MI(II) {
      return II.contains("TouchHotbar") && !II.contains("TouchHotbarKeysAbove") && !EI.some((JI => II.contains(JI)))
    }

    function uI(II) {
      let {
        left: JI,
        right: iI,
        height: pI,
        rowTop: EI,
        besideBottom: gI,
        obstacles: wI
      } = II;
      const MI = wI.filter((II => II.left < iI + rI && II.right > JI - rI));
      let uI = gI;
      for (let rI = 0; rI <= MI.length; rI++) {
        const II = MI.filter((II => II.top < uI + mI && II.bottom > uI - pI - mI));
        if (0 === II.length) break;
        uI = Math.min(...II.map((II => II.top))) - mI
      }
      return uI === gI ? null : Math.ceil(EI - uI)
    }

    function xI(II) {
      let {
        start: JI,
        end: iI,
        width: pI,
        zoneRight: mI
      } = II;
      const EI = Math.max(0, Math.floor(iI - JI - pI));
      return null === mI ? 0 : Math.min(EI, Math.max(0, Math.ceil(mI + rI - JI)))
    }

    function kI(II) {
      var JI;
      const iI = II.querySelector(".JoystickZone"),
        pI = null === iI || void 0 === iI ? void 0 : iI.getBoundingClientRect();
      if (!iI || !pI || 0 === pI.width) return null;
      const rI = null === (JI = iI.parentElement) || void 0 === JI ? void 0 : JI.getBoundingClientRect();
      return rI && rI.width > 0 ? Math.min(pI.right, rI.left + rI.width * eI) : pI.right
    }
    const eI = .35;

    function PI(II) {
      return Array.from(II.children).filter((II => !II.classList.contains("HotBarRow")))
    }

    function DI(II, JI, iI, pI) {
      let rI = II;
      for (let mI = 0; mI < JI.length; mI++) {
        const II = iI(rI),
          mI = JI.filter((JI => JI.left < II.right && JI.right > II.left && JI.top < II.bottom && JI.bottom > II.top));
        if (0 === mI.length) break;
        rI = pI(Math.min(...mI.map((II => II.top))))
      }
      return rI
    }

    function LI(II) {
      return function(II) {
        const JI = [],
          iI = (II, pI) => {
            const rI = II.getBoundingClientRect();
            if (rI.width > 0 && rI.height > 0) JI.push(II);
            else if (pI < 2)
              for (const JI of Array.from(II.children)) iI(JI, pI + 1)
          };
        for (const pI of II) iI(pI, 0);
        return JI
      }(PI(II).flatMap((II => II.classList.contains("AuraBarWrapper") ? [] : II.classList.contains("BottomScreenStatBarList") ? Array.from(II.children) : [II]))).filter((II => !II.matches(XI)))
    }
    const XI = "[data-over-keys]",
      HI = 8;

    function qI(II, JI, iI) {
      const pI = (II.top + II.bottom) / 2;
      let rI = II.bottom;
      for (let EI = 0; EI <= JI.length; EI++) {
        const iI = rI - (II.bottom - II.top),
          mI = JI.filter((JI => JI.left < II.right && JI.right > II.left && JI.top < rI + HI && JI.bottom > iI));
        if (0 === mI.length) break;
        const EI = mI.reduce(((II, JI) => JI.top < II.top ? JI : II));
        if (EI.top < pI && EI.bottom < II.bottom) return 0;
        rI = EI.top - HI
      }
      const mI = Math.ceil(II.bottom - rI);
      return II.top - mI < iI ? 0 : mI
    }

    function hI(II) {
      const JI = II.querySelector(".BottomMiddleElements"),
        iI = JI ? Array.from(JI.querySelectorAll(XI)) : [];
      if (0 === iI.length || II.querySelector(".HotBarContainer.Touch .TouchInventoryKey[data-pressing]")) return;
      const rI = Array.from(II.querySelectorAll(".HotBarContainer.Touch .TouchInventoryKey")).map(pI.e).filter((II => null !== II));
      for (const pI of iI) {
        const II = pI.getBoundingClientRect(),
          JI = parseFloat(pI.style.getPropertyValue("--over-keys-lift")) || 0,
          iI = II.width > 0 ? qI({
            left: II.left,
            top: II.top + JI,
            right: II.right,
            bottom: II.bottom + JI
          }, rI, 0) : 0;
        iI !== JI && (0 === iI ? pI.style.removeProperty("--over-keys-lift") : pI.style.setProperty("--over-keys-lift", `${iI}px`))
      }
    }

    function ZI(II, JI) {
      var iI;
      const pI = null === (iI = II.querySelector(":scope > .AuraBarWrapper")) || void 0 === iI ? void 0 : iI.getBoundingClientRect();
      return (pI && pI.height > 0 ? pI.top : JI) - mI
    }
    const KI = ".BottomScreenMessage, [data-passing-over-row]";

    function yI(II, JI, iI, pI, rI) {
      const mI = II => II.map((II => II.getBoundingClientRect())),
        EI = uI({
          ...iI,
          obstacles: mI(iI.obstacles.filter((II => !II.matches(KI))))
        }),
        gI = JI.ownerDocument.defaultView,
        wI = `${null===gI||void 0===gI?void 0:gI.innerWidth}x${null===gI||void 0===gI?void 0:gI.innerHeight}:${pI}:${Math.round(iI.rowTop)}`,
        MI = II.get(JI),
        xI = (null === MI || void 0 === MI ? void 0 : MI.at) === wI ? (kI = MI.rise, eI = EI, null === kI ? eI : null === eI ? kI : Math.max(kI, eI)) : EI;
      var kI, eI;
      const PI = uI({
        ...iI,
        besideBottom: null === xI ? iI.besideBottom : iI.rowTop - xI,
        obstacles: mI(iI.obstacles)
      });
      return rI && II.set(JI, {
        at: wI,
        rise: xI
      }), null !== PI && void 0 !== PI ? PI : xI
    }

    function cI(II, JI, iI, pI) {
      var rI;
      return (null === JI || void 0 === JI ? void 0 : JI.shift) !== iI.shift && II.style.setProperty(pI.shift, `${iI.shift}px`), (null === JI || void 0 === JI ? void 0 : JI.rise) !== iI.rise && nI(II, pI.riseClass, pI.rise, iI.rise), (null !== (rI = null === JI || void 0 === JI ? void 0 : JI.shift) && void 0 !== rI ? rI : 0) !== iI.shift
    }

    function nI(II, JI, iI, pI) {
      II.classList.toggle(JI, null !== pI), null === pI ? II.style.removeProperty(iI) : II.style.setProperty(iI, `${pI}px`)
    }
  },
  12571: (II, JI, iI) => {
    iI.d(JI, {
      c: () => xI
    });
    var pI = iI(12573),
      rI = iI(4523),
      mI = iI(1477),
      EI = iI(12590);
    const gI = new WeakMap,
      wI = new WeakMap,
      MI = new WeakMap,
      uI = 1.9;

    function xI(II) {
      kI(II) && kI(II)
    }

    function kI(II) {
      var JI, iI, xI;
      const kI = II.documentElement,
        eI = kI.classList;
      if (!eI.contains("TouchHotbar") || !eI.contains("TouchHotbarKeysAbove") || pI.r.some((II => eI.contains(II))) || !1 !== (null === (JI = II.defaultView) || void 0 === JI || null === (iI = JI.matchMedia) || void 0 === iI ? void 0 : iI.call(JI, mI.g).matches)) return !1;
      const PI = II.querySelector(".HotBarContainer.Touch.KeysAbove .TouchInventoryKeys"),
        DI = null === PI || void 0 === PI ? void 0 : PI.closest(".BottomMiddleElements"),
        LI = null === PI || void 0 === PI ? void 0 : PI.parentElement,
        XI = null === LI || void 0 === LI ? void 0 : LI.querySelector(".HotBarGameItemsContainer");
      if (!PI || !DI || !LI || !XI || DI.classList.contains("TouchInventoryOpen") || PI.querySelector("[data-pressing]")) return !1;
      const HI = function(II, JI) {
          const iI = II.getBoundingClientRect();
          if (0 === iI.width) return null;
          const pI = [iI, ...Array.from(II.children).filter((II => {
            const iI = (0, EI.i)(II);
            return null !== iI && !(0, EI.l)(JI, iI)
          })).map((II => (0, EI.e)(II))).filter((II => II.width > 0))];
          return {
            left: Math.min(...pI.map((II => II.left))),
            top: Math.min(...pI.map((II => II.top))),
            right: Math.max(...pI.map((II => II.right))),
            bottom: Math.max(...pI.map((II => II.bottom)))
          }
        }(PI, kI),
        qI = wI.get(DI),
        hI = {
          shift: 0,
          rise: null
        };
      let ZI = 0;
      if (HI) {
        var KI;
        const JI = XI.getBoundingClientRect(),
          iI = HI.right - HI.left,
          mI = HI.bottom - HI.top;
        hI.shift = (0, pI.T)({
          start: JI.left,
          end: JI.right,
          width: iI,
          zoneRight: (0, pI.u)(II)
        });
        const wI = LI.getBoundingClientRect().top,
          MI = (0, pI.t)(DI, wI),
          xI = (0, pI.D)(DI).filter((II => !II.classList.contains("BottomScreenMessage"))),
          eI = JI.left + hI.shift;
        if (hI.rise = (0, pI.v)(gI, DI, {
            left: eI,
            right: eI + iI,
            height: mI,
            rowTop: wI,
            besideBottom: MI,
            obstacles: xI
          }, `${Math.round(JI.left)}+${hI.shift}:${Math.round(iI)}x${Math.round(mI)}`, (null !== (KI = null === qI || void 0 === qI ? void 0 : qI.shift) && void 0 !== KI ? KI : 0) === hI.shift), (0, EI.l)(kI, "shop") || (0, EI.l)(kI, "bag")) {
          const JI = uI * (0, rI.O)(II),
            iI = null !== hI.rise ? wI - hI.rise : wI - pI.f - (PI.classList.contains("NoAuraBar") ? 0 : JI);
          ZI = Math.round(wI - pI.f - JI - iI)
        }
      }
      return wI.set(DI, hI), (null !== (xI = MI.get(DI)) && void 0 !== xI ? xI : 0) !== ZI && (0 === ZI ? DI.style.removeProperty("--touch-keys-above-moved-drop") : DI.style.setProperty("--touch-keys-above-moved-drop", `${ZI}px`), MI.set(DI, ZI)), (0, pI.Q)(DI, qI, hI, {
        shift: "--touch-keys-above-shift",
        riseClass: "KeysAboveUp",
        rise: "--touch-keys-above-rise"
      })
    }
  },
  12598: (II, JI, iI) => {
    iI.d(JI, {
      e: () => CI,
      i: () => WI
    });
    var pI = iI(66),
      rI = iI(19),
      mI = iI(12556),
      EI = iI(4523),
      gI = iI(12581),
      wI = iI(6446),
      MI = iI(1477),
      uI = iI(12573),
      xI = iI(12590);
    const kI = 6;
    var eI = iI(12571);
    const PI = 8,
      DI = 10,
      LI = 6.5;

    function XI(II) {
      var JI, iI, pI, rI;
      const mI = II.querySelector(".BottomMiddleElements"),
        EI = null === mI || void 0 === mI || null === (JI = mI.querySelector(".HotBarContainer.Touch .HotBarGameItemsContainer")) || void 0 === JI ? void 0 : JI.getBoundingClientRect();
      if (!mI || !EI || 0 === EI.width || mI.classList.contains("TouchInventoryOpen")) return;
      const wI = null === (iI = mI.querySelector(":scope > .AuraBarWrapper")) || void 0 === iI ? void 0 : iI.getBoundingClientRect(),
        MI = parseFloat(null !== (pI = null === (rI = II.defaultView) || void 0 === rI ? void 0 : rI.getComputedStyle(II.documentElement).fontSize) && void 0 !== pI ? pI : "") || 16,
        xI = [...(0, uI.D)(mI), ...Array.from(mI.querySelectorAll(uI.i)), ...Array.from(mI.querySelectorAll(".HotBarContainer.Touch .TouchInventoryKey"))].map((II => II.classList.contains("TouchInventoryKey") ? (0, gI.e)(II) : II.getBoundingClientRect())).filter((II => null !== II && II.right > II.left && II.bottom > II.top)),
        kI = wI && wI.height > 0 ? null : function(II) {
          let {
            slotsLeft: JI,
            slotsRight: iI,
            slotsTop: pI,
            reach: rI,
            minRoom: mI,
            boxes: EI
          } = II, gI = iI + PI;
          for (const MI of EI) MI.left < iI && MI.right > JI && MI.top < pI && MI.bottom > pI - rI && (gI = Math.min(gI, MI.left));
          const wI = Math.floor(gI - PI - JI);
          return wI >= mI ? wI : null
        }({
          slotsLeft: EI.left,
          slotsRight: EI.right,
          slotsTop: EI.top,
          reach: LI * MI,
          minRoom: DI * MI,
          boxes: xI
        }),
        eI = null === kI ? "" : `${kI}px`;
      mI.style.getPropertyValue("--selected-name-room") !== eI && (0, uI.R)(mI, "NameOverSlots", "--selected-name-room", kI)
    }
    var HI = iI(12604);

    function qI(II) {
      var JI, iI, pI, rI;
      let mI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : JI => (0, uI.K)({
        ...II,
        ...JI
      });
      if (II.shopMoved) return {
        overSlots: !0,
        shift: (0, uI.T)({
          start: II.slotsLeft,
          end: II.slotsRight,
          width: II.width,
          zoneRight: II.zoneRight
        }),
        rise: null
      };
      const EI = null !== (JI = II.endLift) && void 0 !== JI ? JI : 0,
        gI = Math.min(null !== (iI = II.roomWidth) && void 0 !== iI ? iI : II.width, II.width),
        wI = Math.min(null !== (pI = II.roomHeight) && void 0 !== pI ? pI : II.height, II.height),
        MI = EI > 0 || gI !== II.width || wI !== II.height,
        xI = {
          left: II.endRight - gI,
          right: II.endRight,
          height: wI,
          besideBottom: II.endBottom,
          judge: MI
        },
        kI = function(II, JI, iI, pI) {
          const rI = uI.c;
          return KI(II, JI, iI, pI, II.touchKeys, rI, (II => ({
            left: JI.left - rI,
            top: II - JI.height - rI,
            right: JI.right + rI,
            bottom: II + rI
          })))
        }(II, xI, mI(xI), mI);
      if (!MI) return {
        overSlots: !1,
        shift: 0,
        rise: hI(II, ZI(II, xI, kI, mI))
      };
      const eI = II.endBottom - EI,
        PI = null === kI ? eI : Math.min(eI, II.rowTop - kI),
        DI = {
          left: II.endRight - II.width,
          right: II.endRight,
          height: II.height,
          besideBottom: PI
        },
        LI = PI === eI ? mI(DI) : null !== (rI = mI(DI)) && void 0 !== rI ? rI : Math.ceil(II.rowTop - PI);
      return {
        overSlots: !1,
        shift: 0,
        rise: hI(II, ZI(II, DI, LI, mI))
      }
    }

    function hI(II, JI) {
      return null === JI ? null : Math.min(JI, Math.max(0, Math.floor(II.rowTop - II.height)))
    }

    function ZI(II, JI, iI, pI) {
      var rI;
      const mI = JI.right - Math.max(II.width, yI);
      return KI(II, JI, iI, pI, null !== (rI = II.keyFaces) && void 0 !== rI ? rI : [], uI.f, (iI => ({
        left: mI,
        top: iI - Math.max(II.height, yI),
        right: JI.right,
        bottom: iI
      })))
    }

    function KI(II, JI, iI, pI, rI, mI, EI) {
      return (0, uI.N)(iI, rI, (iI => EI(null === iI ? JI.besideBottom : II.rowTop - iI)), (iI => {
        var rI;
        const EI = iI - mI;
        return null !== (rI = pI({
          ...JI,
          besideBottom: EI,
          judge: !0
        })) && void 0 !== rI ? rI : Math.ceil(II.rowTop - EI)
      }))
    }
    const yI = 36,
      cI = new WeakMap,
      nI = new WeakMap;

    function CI(II) {
      let {
        inGame: JI = !0
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      FI(II) && FI(II), (0, eI.c)(II), (0, HI.e)(II), JI && (0, xI.k)(II), (0, uI.z)(II), XI(II)
    }

    function FI(II) {
      var JI, iI;
      const pI = II.documentElement.classList,
        rI = (0, xI.l)(II.documentElement, "shop"),
        mI = II.querySelector(".HotBarContainer.Touch .TouchInventoryKey.ShopKey"),
        EI = null === mI || void 0 === mI ? void 0 : mI.parentElement,
        gI = null === mI || void 0 === mI ? void 0 : mI.closest(".BottomMiddleElements"),
        wI = null === gI || void 0 === gI ? void 0 : gI.querySelector(".HotBarContainer.Touch .HotBarGameItemsContainer");
      if (!mI || !EI || !gI || !wI || gI.classList.contains("TouchInventoryOpen")) return !1;
      const eI = cI.get(gI);
      if (function(II, JI) {
          var iI;
          return !(!II.contains("TouchHotbar") || !II.contains("TouchHotbarBagOnly")) && (uI.r.some((JI => II.contains(JI))) || II.contains("HudMove-shop") && !0 === (null === JI || void 0 === JI || null === (iI = JI.matchMedia) || void 0 === iI ? void 0 : iI.call(JI, MI.g).matches))
        }(pI, II.defaultView)) return NI(gI, eI, {
        shift: 0,
        rise: null,
        overSlots: !1
      });
      if (!(0, uI.x)(pI) || rI && (null === (JI = II.defaultView) || void 0 === JI || null === (iI = JI.matchMedia) || void 0 === iI || !iI.call(JI, MI.d).matches)) return !1;
      const PI = mI.getBoundingClientRect(),
        DI = function(II) {
          const JI = II.querySelector(".BagKey"),
            iI = JI.offsetHeight;
          if (0 === iI) return null;
          const pI = II.getBoundingClientRect(),
            rI = Math.max(0, JI.getBoundingClientRect().height - iI);
          return {
            right: pI.right,
            bottom: pI.bottom - iI - kI,
            lift: rI
          }
        }(EI);
      if (0 === PI.width || null === DI) return !1;
      const LI = wI.getBoundingClientRect(),
        XI = EI.getBoundingClientRect().top,
        HI = (0, uI.D)(gI),
        hI = qI({
          slotsLeft: LI.left,
          slotsRight: LI.right,
          width: PI.width,
          height: PI.height,
          roomWidth: mI.offsetWidth || PI.width,
          roomHeight: mI.offsetHeight || PI.height,
          zoneRight: (0, uI.u)(II),
          rowTop: XI,
          obstacles: [],
          endRight: DI.right,
          endBottom: DI.bottom,
          endLift: DI.lift,
          touchKeys: bI(II),
          keyFaces: AI(II),
          shopMoved: rI
        }, (II => {
          var JI, iI;
          return (0, uI.v)(nI, gI, {
            ...II,
            rowTop: XI,
            obstacles: HI
          }, `end ${Math.round(DI.bottom-II.besideBottom)}:${Math.round(II.right-II.left)}x${Math.round(II.height)}`, !(null !== (JI = II.judge) && void 0 !== JI && JI) && !(null !== (iI = null === eI || void 0 === eI ? void 0 : eI.overSlots) && void 0 !== iI && iI))
        }));
      return NI(gI, eI, hI)
    }

    function NI(II, JI, iI) {
      var pI;
      cI.set(II, iI), (null === JI || void 0 === JI ? void 0 : JI.overSlots) !== iI.overSlots && II.classList.toggle("ShopOverSlots", iI.overSlots);
      return (0, uI.Q)(II, JI, iI, {
        shift: "--touch-shop-above-shift",
        riseClass: "ShopAboveUp",
        rise: "--touch-shop-above-rise"
      }) || (null !== (pI = null === JI || void 0 === JI ? void 0 : JI.overSlots) && void 0 !== pI && pI) !== iI.overSlots
    }

    function AI(II) {
      return Array.from(II.querySelectorAll(VI)).flatMap((II => {
        const JI = II.firstElementChild ? (0, gI.d)(II) : null;
        return JI && JI.right > JI.left && JI.bottom > JI.top ? [JI] : []
      }))
    }
    const VI = ".TouchComponentsButtons .TouchKeyHit:not(.HudPreviewGhost):not(.HudPreviewContextSlot)";

    function bI(II) {
      return Array.from(II.querySelectorAll(VI)).flatMap((II => {
        const JI = II.getBoundingClientRect();
        return JI.width > 0 && JI.height > 0 ? [(0, mI.i)(JI)] : []
      }))
    }

    function WI(II, JI, iI) {
      (0, pI.useLayoutEffect)((() => {
        var JI;
        const pI = null === (JI = II.current) || void 0 === JI ? void 0 : JI.closest(".BottomMiddleElements");
        if (!pI || iI) return;
        const mI = new ResizeObserver((() => {
          PI(!1)
        }));
        let gI = "";
        const MI = new MutationObserver((II => {
            const JI = (0, HI.g)(II[0].target);
            JI !== gI && (gI = JI, PI(!1))
          })),
          xI = () => {
            mI.disconnect(), MI.disconnect();
            const II = document.querySelector(".JoystickZone"),
              JI = null === II || void 0 === II ? void 0 : II.querySelector(".Joystick");
            JI && (gI = (0, HI.g)(JI), MI.observe(JI, {
              attributes: !0,
              attributeFilter: ["class", "style"]
            }));
            for (const iI of [II, document.querySelector(".BottomRightElements"), pI, pI.querySelector(".HotBarGameItemsContainer"), ...(0, uI.D)(pI), ...pI.querySelectorAll(uI.i)]) iI && mI.observe(iI)
          };
        let kI = null,
          eI = !1;
        const PI = II => {
            eI ||= II, kI ??= requestAnimationFrame((() => {
              kI = null, eI && (eI = !1, xI()), CI(document)
            }))
          },
          DI = new MutationObserver((() => {
            PI(!0)
          }));
        DI.observe(pI, {
          childList: !0
        });
        for (const II of (0, uI.H)(pI)) DI.observe(II, {
          childList: !0,
          subtree: !0
        });
        CI(document), xI();
        const LI = () => {
            PI(!0)
          },
          XI = [(0, rI.r)(EI.g, LI), (0, rI.r)(wI.e, LI)],
          qI = new MutationObserver((() => {
            PI(!1)
          }));
        return II.current && qI.observe(II.current, {
          attributes: !0,
          attributeFilter: ["data-pressing"],
          subtree: !0
        }), () => {
          qI.disconnect(), null !== kI && cancelAnimationFrame(kI), mI.disconnect(), MI.disconnect(), DI.disconnect();
          for (const II of XI) II()
        }
      }), [II, JI, iI])
    }
  },
  12604: (II, JI, iI) => {
    iI.d(JI, {
      e: () => LI,
      g: () => DI
    });
    var pI = iI(12556),
      rI = iI(12573),
      mI = iI(12590),
      EI = iI(1477),
      gI = iI(6945);
    const wI = 36;

    function MI(II, JI, iI, mI) {
      var EI, gI;
      let wI = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : rI.c;
      if (!JI) return {
        x: 0,
        y: 0
      };
      const MI = {
        left: JI.left - wI,
        top: JI.top - wI,
        right: JI.right + wI,
        bottom: JI.bottom + wI
      };
      if (!(0, pI.m)(II, MI, 0)) return {
        x: 0,
        y: 0
      };
      const uI = [{
          x: 0,
          y: MI.top - II.bottom
        }, {
          x: 0,
          y: MI.bottom - II.top
        }, {
          x: MI.left - II.right,
          y: 0
        }, {
          x: MI.right - II.left,
          y: 0
        }].sort(((II, JI) => Math.abs(II.x) + Math.abs(II.y) - (Math.abs(JI.x) + Math.abs(JI.y)))),
        xI = JI => ({
          left: II.left + JI.x,
          top: II.top + JI.y,
          right: II.right + JI.x,
          bottom: II.bottom + JI.y
        }),
        kI = II => {
          const JI = xI(II);
          return JI.left >= iI.left && JI.top >= iI.top && JI.right <= iI.right && JI.bottom <= iI.bottom
        },
        eI = null !== (EI = null !== (gI = uI.find((II => kI(II) && (II => !mI.some((JI => (0, pI.m)(xI(II), JI, 0))))(II)))) && void 0 !== gI ? gI : uI.find(kI)) && void 0 !== EI ? EI : uI[0];
      return {
        x: Math.round(eI.x),
        y: Math.round(eI.y)
      }
    }

    function uI(II, JI, iI, mI) {
      let EI = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : rI.c;
      if (!JI || !(0, pI.m)(II, {
          left: JI.left - EI,
          top: JI.top - EI,
          right: JI.right + EI,
          bottom: JI.bottom + EI
        }, 0)) return {
        x: 0,
        y: 0
      };
      const gI = (0, rI.N)(Math.floor(JI.top - EI - II.bottom), mI, (JI => ({
        left: II.left,
        top: II.top + JI,
        right: II.right,
        bottom: II.bottom + JI
      })), (JI => Math.floor(JI - EI - II.bottom)));
      return II.top + gI >= iI.top ? {
        x: 0,
        y: gI
      } : {
        x: 0,
        y: 0
      }
    }
    const xI = new WeakMap,
      kI = ["--shop-ring-clear-x", "--shop-ring-clear-y", "--shop-ring-clear-on"];

    function eI(II, JI) {
      var iI;
      const pI = `${JI.x},${JI.y}`;
      if ((null !== (iI = xI.get(II)) && void 0 !== iI ? iI : "0,0") !== pI) {
        xI.set(II, pI);
        for (const [iI, rI] of [
            [kI[0], 0 === JI.x ? "" : `${JI.x}px`],
            [kI[1], 0 === JI.y ? "" : `${JI.y}px`],
            [kI[2], "0,0" === pI ? "" : "1"]
          ]) "" === rI ? II.style.removeProperty(iI) : II.style.setProperty(iI, rI)
      }
    }
    const PI = [".HotBarContainer.Touch .HotBarGameItemsContainer", ".TouchComponentsButtons .TouchKeyHit:not(.HudPreviewGhost):not(.HudPreviewContextSlot)", ".TouchSprintHit:not(.HudPreviewGhost)"].join(", ");

    function DI(II) {
      const {
        classList: JI,
        style: iI
      } = II, pI = JI.contains("Resting") || JI.contains("AutorunHome");
      return [JI.contains("Resting"), pI, iI.display, iI.width, pI ? iI.transform : "" !== iI.transform].join("|")
    }

    function LI(II) {
      var JI;
      const iI = II.documentElement.classList,
        pI = II.querySelector(".HotBarContainer.Touch .TouchInventoryKey.ShopKey"),
        xI = null === pI || void 0 === pI ? void 0 : pI.closest(".BottomMiddleElements"),
        kI = null !== xI && void 0 !== xI ? xI : II.querySelector(".BottomMiddleElements"),
        DI = II.defaultView,
        LI = (0, mI.l)(II.documentElement, "shop"),
        XI = (0, rI.x)(iI) && !LI;
      if (!pI || !xI || !DI || !iI.contains("TouchHotbar") || LI || !XI && (!iI.contains("TouchHotbarKeysAbove") || !0 !== (null === (JI = DI.matchMedia) || void 0 === JI ? void 0 : JI.call(DI, EI.g).matches)) || "hidden" === getComputedStyle(pI).visibility) return void(kI && eI(kI, {
        x: 0,
        y: 0
      }));
      if (pI.closest(".InventoryOpen") || II.querySelector(".HotBarContainer.Touch .TouchInventoryKey[data-pressing]")) return;
      const HI = function(II, JI) {
        const iI = II.querySelector(".JoystickZone .Joystick"),
          pI = null === iI || void 0 === iI ? void 0 : iI.closest(".JoystickZone");
        if (!iI || !pI) return null;
        const rI = iI.classList.contains("Resting"),
          mI = rI && II.documentElement.classList.contains(gI.b),
          EI = function(II) {
            let {
              resting: JI,
              shown: iI,
              placed: pI
            } = II;
            return JI ? iI ? "drawn" : "none" : iI ? pI ? "hold" : "drawn" : "placeholder"
          }({
            resting: rI || iI.classList.contains("AutorunHome"),
            shown: !mI && "none" !== JI.getComputedStyle(iI).display,
            placed: "" !== iI.style.transform
          });
        if ("hold" === EI || "none" === EI) return "hold" === EI ? "hold" : null;
        const wI = pI.getBoundingClientRect();
        if (0 === wI.width || 0 === wI.height) return null;
        const MI = "drawn" === EI && (rI || iI.classList.contains("AutorunHome")) ? function(II, JI) {
          const iI = /^translate\((-?[\d.]+)px, (-?[\d.]+)px\)$/.exec(II.style.transform),
            pI = parseFloat(II.style.width);
          if (!iI || !(pI > 0)) return null;
          const rI = JI.left + Number(iI[1]),
            mI = JI.top + Number(iI[2]);
          return {
            left: rI,
            top: mI,
            right: rI + pI,
            bottom: mI + pI
          }
        }(iI, wI) : null;
        if (MI) return MI;
        if ("drawn" === EI) {
          var uI;
          const II = (null !== (uI = iI.querySelector(".JoystickBase")) && void 0 !== uI ? uI : iI).getBoundingClientRect();
          return II.width > 0 ? {
            left: II.left,
            top: II.top,
            right: II.right,
            bottom: II.bottom
          } : null
        }
        const xI = parseFloat(iI.style.width);
        if (!(xI > 0)) return null;
        const kI = wI.left + .15 * JI.innerWidth,
          eI = wI.top + .5 * JI.innerHeight;
        return {
          left: kI,
          top: eI,
          right: kI + xI,
          bottom: eI + xI
        }
      }(II, DI);
      if ("hold" === HI) return;
      eI(xI, {
        x: 0,
        y: 0
      });
      const qI = (0, mI.e)(pI);
      if (0 === qI.width) return;
      const hI = {
          left: Math.min(qI.left, qI.right - wI),
          top: Math.min(qI.top, qI.bottom - wI),
          right: qI.right,
          bottom: qI.bottom
        },
        ZI = II.querySelector(".HotBarContainer.Touch .TouchInventoryKey.BagKey"),
        KI = ZI && "hidden" !== getComputedStyle(ZI).visibility ? (0, mI.e)(ZI) : null,
        yI = KI && KI.width > 0 && KI.height > 0 ? [{
          left: KI.left,
          top: Math.min(KI.top, KI.bottom - wI),
          right: Math.max(KI.right, KI.left + wI),
          bottom: KI.bottom
        }] : [],
        cI = XI ? (0, rI.D)(xI) : [],
        nI = yI.concat(Array.from(II.querySelectorAll(PI)).concat(cI).flatMap((II => {
          const JI = II.getBoundingClientRect();
          return JI.width > 0 && JI.height > 0 ? [{
            left: JI.left,
            top: JI.top,
            right: JI.right,
            bottom: JI.bottom
          }] : []
        })));
      eI(xI, (XI ? uI : MI)(hI, HI, {
        left: 0,
        top: 0,
        right: DI.innerWidth,
        bottom: DI.innerHeight
      }, nI))
    }
  },
  12609: (II, JI, iI) => {
    iI.d(JI, {
      e: () => uI,
      h: () => kI
    });
    var pI = iI(66),
      rI = iI(1182),
      mI = iI(1477),
      EI = iI(2002),
      gI = iI(4523),
      wI = iI(12573);

    function MI(II, JI) {
      return parseFloat(getComputedStyle(II.documentElement).getPropertyValue(JI))
    }

    function uI(II) {
      var JI, iI;
      if (MI(II, "--touch-hotbar-ends-spare") >= 0) return "ends";
      const pI = II.defaultView;
      return (!0 === (null === pI || void 0 === pI || null === (JI = pI.matchMedia) || void 0 === JI ? void 0 : JI.call(pI, mI.d).matches) || !0 === (null === pI || void 0 === pI || null === (iI = pI.matchMedia) || void 0 === iI ? void 0 : iI.call(pI, mI.g).matches)) && !II.documentElement.classList.contains(gI.l) && MI(II, "--touch-hotbar-bag-only-spare") >= 0 ? "bagOnly" : "above"
    }

    function xI(II) {
      var JI, iI;
      const pI = II.documentElement.classList;
      return wI.j.some((II => pI.contains(II))) || !0 !== (null === (JI = II.defaultView) || void 0 === JI || null === (iI = JI.matchMedia) || void 0 === iI ? void 0 : iI.call(JI, mI.d).matches) ? null : MI(II, "--touch-hotbar-open-ends-spare") >= 0 ? "ends" : "above"
    }

    function kI(II) {
      const JI = (0, rI.n)(((II, JI) => `${II}:${(0,mI.j)(II,JI)?"portrait":"landscape"}`)),
        [iI, wI] = (0, pI.useState)((() => uI(document))),
        [MI, kI] = (0, pI.useState)((() => xI(document)));
      return (0, pI.useLayoutEffect)((() => {
        wI(uI(document))
      }), [JI]), (0, pI.useLayoutEffect)((() => {
        kI(xI(document))
      }), [JI, II]), (0, EI.d)(gI.g, (() => {
        wI(uI(document)), kI(xI(document))
      })), "bagOnly" === iI && II && MI ? MI : iI
    }
  },
  12581: (II, JI, iI) => {
    iI.d(JI, {
      d: () => kI,
      e: () => xI,
      g: () => DI
    });
    var pI = iI(66),
      rI = iI(19),
      mI = iI(12556),
      EI = iI(4523),
      gI = iI(12563),
      wI = iI(12558),
      MI = iI(6446);

    function uI(II) {
      const JI = II.getBoundingClientRect();
      return JI.width > 0 && JI.height > 0 ? (0, mI.i)(JI) : null
    }

    function xI(II) {
      if (II.classList.contains("TouchInventoryKey") && II.classList.contains("Hidden")) return null;
      const JI = II.ownerDocument.documentElement.classList,
        iI = II.classList.contains("ShopKey") ? "HudHide-shop" : II.classList.contains("BagKey") ? "HudHide-bag" : null;
      return null !== iI && (JI.contains(iI) || JI.contains("HudHide-inventory")) ? null : uI(II)
    }

    function kI(II) {
      const JI = uI(II),
        iI = II.firstElementChild;
      if (null === JI) return null;
      const {
        x: pI,
        y: rI
      } = (0, mI.d)(JI), EI = iI.offsetWidth / 2, gI = iI.offsetHeight / 2;
      return {
        left: pI - EI,
        top: rI - gI,
        right: pI + EI,
        bottom: rI + gI
      }
    }
    const eI = `.TouchInventoryKey, .TouchSprintKey, ${EI.c}`;

    function PI(II, JI) {
      const iI = JI.map((JI => {
        const iI = II.ownerDocument.createElement("div");
        return iI.className = `TouchSlotProbe TouchSlot${JI}`, {
          slot: JI,
          probe: iI
        }
      }));
      II.append(...iI.map((II => {
        let {
          probe: JI
        } = II;
        return JI
      })));
      try {
        const pI = iI.map((II => {
          let {
            slot: JI,
            probe: iI
          } = II;
          return {
            slot: JI,
            face: uI(iI)
          }
        }));
        if (pI.every((II => {
            let {
              face: JI
            } = II;
            return null === JI
          }))) return null;
        const rI = [...II.querySelectorAll(":scope > .TouchKeyHit")].filter((II => II.classList.contains("BoostKey") || !JI.some((JI => II.classList.contains(`TouchSlot${JI}`))))).map(kI),
          EI = [...II.ownerDocument.querySelectorAll(eI)].map(xI);
        return function(II, JI) {
          const iI = [...JI],
            pI = [],
            rI = [];
          for (const {
              face: gI,
              slot: MI
            }
            of II) null !== gI && (iI.some((II => (0, mI.m)(gI, II, wI.c))) ? rI.push(MI) : (pI.push(MI), iI.push(gI)));
          const EI = [...pI, ...rI];
          return II.map((II => {
            let {
              slot: JI,
              face: iI
            } = II;
            return null === iI ? JI : EI.shift()
          }))
        }(pI, [...rI, ...EI].filter((II => null !== II)))
      } finally {
        for (const {
            probe: II
          }
          of iI) II.remove()
      }
    }

    function DI(II, JI) {
      const [iI, mI] = (0, pI.useState)((() => (0, gI.i)(II)));
      return (0, pI.useLayoutEffect)((() => {
        var iI;
        const pI = JI.current;
        if (!pI) return;
        const wI = (0, gI.i)(II),
          uI = () => {
            const II = PI(pI, wI);
            mI((JI => {
              const iI = null !== II && void 0 !== II ? II : JI.length === wI.length ? JI : wI;
              return iI.join() === JI.join() ? JI : iI
            }))
          };
        uI(), window.addEventListener("resize", uI);
        const xI = "undefined" === typeof ResizeObserver ? null : new ResizeObserver(uI);
        null === xI || void 0 === xI || xI.observe(null !== (iI = pI.closest(".BottomRightElements")) && void 0 !== iI ? iI : pI);
        const kI = [(0, rI.r)(EI.g, uI), (0, rI.r)(MI.e, uI), (0, rI.r)(EI.t, uI)];
        return () => {
          window.removeEventListener("resize", uI), null === xI || void 0 === xI || xI.disconnect();
          for (const II of kI) II()
        }
      }), [II, JI]), iI.length === (0, gI.i)(II).length ? iI : (0, gI.i)(II)
    }
  },
  12556: (II, JI, iI) => {
    iI.d(JI, {
      A: () => wI,
      D: () => kI,
      H: () => MI,
      K: () => PI,
      L: () => mI,
      d: () => rI,
      f: () => gI,
      i: () => pI,
      l: () => DI,
      m: () => eI,
      q: () => uI,
      t: () => EI,
      v: () => LI,
      z: () => xI
    });
    const pI = II => ({
      left: II.left,
      top: II.top,
      right: II.right,
      bottom: II.bottom
    });

    function rI(II) {
      return {
        x: (II.left + II.right) / 2,
        y: (II.top + II.bottom) / 2
      }
    }

    function mI(II) {
      return 0 === II.length ? null : II.reduce(((II, JI) => ({
        left: Math.min(II.left, JI.left),
        top: Math.min(II.top, JI.top),
        right: Math.max(II.right, JI.right),
        bottom: Math.max(II.bottom, JI.bottom)
      })))
    }

    function EI(II, JI) {
      const iI = Math.max(0, (JI - (II.right - II.left)) / 2),
        pI = Math.max(0, (JI - (II.bottom - II.top)) / 2);
      return {
        left: II.left - iI,
        top: II.top - pI,
        right: II.right + iI,
        bottom: II.bottom + pI
      }
    }

    function gI(II, JI) {
      return JI.x >= II.left && JI.x <= II.right && JI.y >= II.top && JI.y <= II.bottom
    }

    function wI(II, JI, iI) {
      let pI = null,
        mI = 1 / 0;
      for (const {
          id: rI,
          box: EI
        }
        of JI) {
        const JI = (EI.right - EI.left) * (EI.bottom - EI.top);
        gI(EI, II) && JI < mI && (mI = JI, pI = rI)
      }
      if (null !== pI) return pI;
      let wI = 1 / 0;
      for (const {
          id: MI,
          box: uI
        }
        of JI) {
        if (!gI(EI(uI, iI), II)) continue;
        const JI = rI(uI),
          mI = Math.hypot(II.x - JI.x, II.y - JI.y);
        mI < wI && (wI = mI, pI = MI)
      }
      return pI
    }

    function MI(II, JI, iI) {
      return {
        left: iI.left,
        top: iI.top,
        right: II - iI.right,
        bottom: JI - iI.bottom
      }
    }

    function uI(II, JI, iI, pI) {
      const rI = (II, JI, iI) => Math.max(Math.min(JI, 0), Math.min(Math.max(iI, 0), II));
      return {
        x: rI(JI, pI.left - II.left, pI.right - II.right),
        y: rI(iI, pI.top - II.top, pI.bottom - II.bottom)
      }
    }

    function xI(II, JI, iI, pI, rI) {
      const mI = II.dx * pI + JI,
        EI = II.dy * rI + iI,
        gI = II => Math.max(-1, Math.min(1, II));
      return {
        dx: gI(mI / pI),
        dy: gI(EI / rI)
      }
    }

    function kI(II, JI, iI, pI) {
      return JI <= 0 || iI <= 0 ? 1 : Math.max(.05, Math.min(1, II / JI, pI / iI))
    }

    function eI(II, JI, iI) {
      return Math.min(II.right, JI.right) - Math.max(II.left, JI.left) > iI && Math.min(II.bottom, JI.bottom) - Math.max(II.top, JI.top) > iI
    }

    function PI(II, JI) {
      const iI = (II, JI, iI, pI) => JI - II > pI - iI ? iI - II > JI - pI ? pI - JI : iI - II : II < iI ? iI - II : JI > pI ? pI - JI : 0;
      return {
        x: iI(II.left, II.right, JI.left, JI.right),
        y: iI(II.top, II.bottom, JI.top, JI.bottom)
      }
    }

    function DI(II, JI, iI) {
      return eI(II, {
        left: 0,
        top: 0,
        right: JI,
        bottom: iI
      }, 0)
    }

    function LI(II, JI) {
      let {
        avoid: iI = null,
        bounds: pI = null
      } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {}, rI = 0, mI = 1 / 0;
      return II.forEach(((II, EI) => {
        const gI = JI.filter((JI => eI(II, JI, 0))).length,
          wI = null !== pI && (II.left < pI.left || II.top < pI.top || II.right > pI.right || II.bottom > pI.bottom),
          MI = gI + (iI && eI(II, iI, 0) ? 1e3 : 0) + (wI ? 1e6 : 0);
        MI < mI && (rI = EI, mI = MI)
      })), rI
    }
  },
  12547: (II, JI, iI) => {
    iI.d(JI, {
      B: () => ZI,
      F: () => MI,
      I: () => eI,
      L: () => kI,
      O: () => xI,
      d: () => gI,
      f: () => hI,
      j: () => qI,
      m: () => HI,
      o: () => wI,
      s: () => PI,
      u: () => uI,
      x: () => KI
    });
    var pI = iI(12556),
      rI = iI(4437);
    const mI = {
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
        ...Object.fromEntries(rI.I.map((II => [II, "menu"])))
      },
      EI = II => rI.B.filter((JI => mI[JI] === II)),
      gI = new Set(EI("cluster")),
      wI = new Set(EI("inventory")),
      MI = II => "inventory" === II || wI.has(II),
      uI = II => {
        const JI = mI[II];
        return void 0 === JI ? [] : [JI, ...uI(JI)]
      },
      xI = II => [II, ...uI(II)],
      kI = (II, JI, iI) => "bag" === II && JI ? iI("inventory") ? ["inventory"] : iI("shop") ? [II, "shop"] : [II] : [II],
      eI = (II, JI, iI, rI) => {
        const mI = II => {
          const mI = JI[II],
            {
              x: EI,
              y: gI
            } = mI && rI(II) ? (0, pI.K)(mI, iI) : {
              x: 0,
              y: 0
            };
          return mI && {
            left: mI.left + EI,
            top: mI.top + gI,
            right: mI.right + EI,
            bottom: mI.bottom + gI
          }
        };
        return II.flatMap((II => {
          const EI = JI[II];
          if ("inventory" !== II || !EI || EI.right - EI.left <= iI.right - iI.left && EI.bottom - EI.top <= iI.bottom - iI.top) return [II];
          const [gI, wI] = [mI("shop"), mI("bag")];
          return gI && wI && !(0, pI.m)(gI, wI, 0) ? ["shop", "bag"].filter(rI) : [II]
        }))
      },
      PI = new Map([
        ["cluster", gI],
        ["inventory", wI]
      ]),
      DI = ["cluster"],
      LI = [...DI, ...rI.B.filter((II => !DI.includes(II) && !mI[II]))],
      XI = II => [II, ...EI(II).flatMap(XI)],
      HI = LI.flatMap(XI).map((II => ({
        id: II,
        label: `hudLayout:${II}`,
        ...rI.z[II],
        parent: mI[II]
      }))),
      qI = Object.fromEntries(HI.map((II => [II.id, II]))),
      hI = "data-hud-el";

    function ZI(II, JI, iI, pI) {
      const rI = iI(function(II, JI) {
          return "attack" !== II || JI ? qI[II].label : "hudLayout:attackContext"
        }(II, JI)),
        mI = pI[II];
      return mI ? iI("hudLayout:slotWithKey", {
        slot: rI,
        key: mI
      }) : rI
    }

    function KI(II, JI, iI, pI) {
      return II.map((II => ZI(II, JI, iI, pI))).join(", ")
    }
  },
  12563: (II, JI, iI) => {
    iI.d(JI, {
      c: () => wI,
      d: () => EI,
      e: () => mI,
      i: () => gI,
      k: () => eI,
      o: () => uI,
      p: () => kI,
      r: () => xI,
      t: () => MI
    });
    var pI = iI(1432),
      rI = iI(4437);
    const mI = ["J", "C", "A", "P", "U", "X", "G", "Z", "D"],
      EI = {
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

    function gI(II) {
      return II ? ["X"] : ["P", "X"]
    }
    const wI = Object.freeze({
      faces: null,
      names: Object.freeze({}),
      shop: !0,
      bag: !0,
      sprint: !0,
      items: null,
      legacyRow: pI.b ? null : Object.freeze({
        rowIcons: rI.I,
        pinnedIcons: Object.freeze({
          rightOfCamera: null,
          leftEnd: null
        })
      })
    });

    function MI(II) {
      let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      const iI = II.querySelector(".InGameUi .TouchComponentsButtons");
      if (!iI) return wI;
      const pI = {},
        rI = {};
      for (const wI of mI) {
        const II = iI.querySelector(`.TouchSlot${wI} > .TouchKey`);
        if (II) {
          var EI, gI;
          pI[wI] = II.cloneNode(!0);
          const JI = (null !== (EI = null === (gI = II.querySelector(".TouchKeyLabel")) || void 0 === gI ? void 0 : gI.textContent) && void 0 !== EI ? EI : "").split(/\s+/).filter((II => !/[\d\xd7]/.test(II))).join(" ");
          JI && (rI[wI] = JI)
        }
      }
      const MI = JI => {
          const iI = II.querySelector(`.InGameUi ${JI}`);
          return null !== iI && !iI.classList.contains("Hidden")
        },
        uI = [...II.querySelectorAll(".InGameUi .HotBarContainer.Touch .HotBarGameItemsContainer .InvenItem")].map((II => II.cloneNode(!0)));
      return {
        faces: Object.keys(pI).length > 0 ? pI : null,
        names: rI,
        shop: MI(".TouchInventoryKey.ShopKey"),
        bag: MI(".TouchInventoryKey.BagKey"),
        sprint: MI(".TouchSprintHit"),
        items: uI.length > 0 ? uI : null,
        legacyRow: JI
      }
    }

    function uI(II, JI) {
      const {
        faces: iI
      } = II;
      return null === iI || mI.some((II => EI[II] === JI && void 0 !== iI[II]))
    }

    function xI(II, JI) {
      const iI = {};
      for (const pI of [...gI(JI), "G"]) {
        const JI = II.names[pI];
        JI && (iI[EI[pI]] = JI)
      }
      return iI
    }

    function kI(II, JI) {
      const {
        faces: iI
      } = II;
      if (null === iI) return [];
      const pI = new Set(Object.keys(iI).map((II => EI[II])));
      return gI(JI).filter((II => !pI.has(EI[II])))
    }

    function eI(II, JI) {
      II.replaceChildren(...[...JI.childNodes].map((II => II.cloneNode(!0))))
    }
  },
  12558: (II, JI, iI) => {
    iI.d(JI, {
      c: () => gI,
      g: () => uI
    });
    var pI = iI(12556),
      rI = iI(12547),
      mI = iI(4437),
      EI = iI(4511);
    const gI = 2,
      wI = new Set(["effects"]),
      MI = (II, JI, iI) => {
        const pI = (0, rI.u)(JI).includes(II) ? II : (0, rI.u)(II).includes(JI) ? JI : null;
        if (null === pI || "joystick" === pI || "chat" === pI) return !1;
        const gI = pI === II ? JI : II;
        if ("menu" === pI) return (0, EI.F)(gI, iI.hudElements[gI]);
        if ("hotbar" !== pI || !(0, rI.F)(gI)) return !0;
        if ((0, mI.N)(iI.hudElements[gI]) || (0, mI.N)(iI.hudElements.inventory)) return !1;
        return !(iI.hudLocked.includes(gI) || iI.hudLocked.includes("inventory")) || (0, mI.L)(iI.hudElements.hotbar)
      };

    function uI(II, JI, iI) {
      let uI = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const xI = II => (0, rI.O)(II).some((II => (0, mI.v)(iI.hudElements, II) || (0, EI.D)(II, iI, uI)));
      if (xI(II) || wI.has(II)) return [];
      const kI = II => {
          var JI, pI;
          return "shop" === II && 1 !== (null !== (JI = null === (pI = iI.hudElements.bag) || void 0 === pI ? void 0 : pI[2]) && void 0 !== JI ? JI : 1) || (0, rI.O)(II).some((II => void 0 !== iI.hudElements[II]))
        },
        eI = rI.s.get(II),
        PI = JI.filter((JI => {
          let {
            id: iI
          } = JI;
          return eI ? eI.has(iI) && !xI(iI) : iI === II
        })),
        DI = new Set;
      for (const rI of JI) rI.id === II || null !== eI && void 0 !== eI && eI.has(rI.id) || DI.has(rI.id) || xI(rI.id) || wI.has(rI.id) || PI.some((II => {
        let {
          id: JI,
          box: mI
        } = II;
        return !MI(JI, rI.id, iI) && (kI(JI) || kI(rI.id)) && (0, pI.m)(mI, rI.box, gI)
      })) && DI.add(rI.id);
      return [...DI]
    }
  },
  9951: (II, JI, iI) => {
    iI.d(JI, {
      c: () => mI,
      e: () => xI
    });
    var pI = iI(66);
    const rI = "data-tab-swipe-ignore",
      mI = {
        [rI]: ""
      },
      EI = 60,
      gI = 2.5,
      wI = 700,
      MI = 24,
      uI = `input, textarea, select, [contenteditable], [${rI}]`;

    function xI(II, JI, iI) {
      const rI = (0, pI.useRef)(iI);
      rI.current = iI, (0, pI.useEffect)((() => {
        const iI = II.current;
        if (!JI || null === iI) return;
        let pI = null;
        const mI = II => {
            pI = null;
            const JI = II.touches[0];
            1 !== II.touches.length || !(II.target instanceof Element) || JI.clientX < MI || JI.clientX > window.innerWidth - MI || null !== II.target.closest(uI) || (pI = {
              x: JI.clientX,
              y: JI.clientY,
              time: II.timeStamp,
              target: II.target
            })
          },
          xI = II => {
            const JI = pI;
            if (pI = null, null === JI || II.touches.length > 0 || II.timeStamp - JI.time > wI) return;
            const mI = II.changedTouches[0],
              MI = mI.clientX - JI.x,
              uI = mI.clientY - JI.y;
            Math.abs(MI) >= EI && Math.abs(MI) >= gI * Math.abs(uI) && ! function(II, JI) {
              for (let iI = II; null !== iI && iI !== JI; iI = iI.parentElement)
                if (iI.scrollWidth > iI.clientWidth + 1) {
                  const II = getComputedStyle(iI).overflowX;
                  if ("auto" === II || "scroll" === II) return !0
                } return !1
            }(JI.target, iI) && rI.current(MI < 0 ? 1 : -1)
          },
          kI = () => {
            pI = null
          };
        return iI.addEventListener("touchstart", mI, {
          passive: !0
        }), iI.addEventListener("touchend", xI, {
          passive: !0
        }), iI.addEventListener("touchcancel", kI, {
          passive: !0
        }), () => {
          iI.removeEventListener("touchstart", mI), iI.removeEventListener("touchend", xI), iI.removeEventListener("touchcancel", kI)
        }
      }), [II, JI])
    }
  },
  12222: (II, JI, iI) => {
    iI.d(JI, {
      d: () => rI,
      h: () => pI
    });
    const pI = "controllerOpenKeyboard",
      rI = "controllerKeyboardVisible"
  },
  12353: (II, JI, iI) => {
    iI.d(JI, {
      d: () => XI,
      h: () => ZI,
      k: () => hI,
      o: () => qI,
      s: () => KI,
      t: () => yI
    });
    var pI = iI(468),
      rI = iI(66),
      mI = iI(2002),
      EI = iI(1566),
      gI = iI(19),
      wI = iI(32),
      MI = iI(12351);
    const uI = "quickChatPhrases",
      xI = "quickChatCustomPhrasesChanged",
      kI = {
        "quickChat:gg": "gg",
        "quickChat:hi": "hi",
        "quickChat:thanks": "thanks",
        "quickChat:gl": "gl",
        "quickChat:brb": "brb",
        "quickChat:yes": "yes",
        "quickChat:no": "no",
        "quickChat:help": "help"
      },
      eI = II => {
        if ("string" !== typeof II) return null;
        const JI = II.trim().slice(0, pI._c).trim();
        return "" === JI || JI.startsWith("/") ? null : JI
      },
      PI = II => {
        const JI = {};
        if (!Array.isArray(II)) return JI;
        for (const iI of II) {
          if (!Array.isArray(iI)) continue;
          const II = MI.h.find((II => kI[II] === iI[0])),
            pI = eI(iI[1]);
          void 0 !== II && null !== pI && (JI[II] = pI)
        }
        return JI
      };
    let DI = PI(wI.g.getItem(uI));
    const LI = () => {
      DI = PI(wI.g.getItem(uI))
    };
    "undefined" !== typeof window && window.addEventListener("storage", (II => {
      II.key !== wI.g.userKeyToStorageKey(uI) && null !== II.key || (LI(), gI.p.Mx(xI, DI))
    }));
    const XI = () => DI,
      HI = II => {
        DI = II;
        const JI = (II => MI.h.flatMap((JI => {
          const iI = II[JI];
          return void 0 === iI ? [] : [
            [kI[JI], iI]
          ]
        })))(II);
        0 === JI.length ? wI.g.removeItem(uI) : wI.g.setItem(uI, JI), gI.p.Mx(xI, II)
      },
      qI = (II, JI, iI) => {
        const pI = eI(JI),
          rI = {
            ...DI
          };
        null === pI || pI === iI ? delete rI[II] : rI[II] = pI, rI[II] !== DI[II] && HI(rI)
      },
      hI = II => {
        if (void 0 !== DI[II]) {
          const JI = {
            ...DI
          };
          delete JI[II], HI(JI)
        }
      },
      ZI = () => {
        Object.keys(DI).length > 0 && HI({})
      },
      KI = () => (0, mI.h)(xI, DI),
      yI = () => {
        const {
          t: II
        } = (0, EI.D)(), JI = KI();
        return (0, rI.useMemo)((() => MI.h.map((iI => {
          var pI;
          return null !== (pI = JI[iI]) && void 0 !== pI ? pI : II(iI)
        }))), [II, JI])
      }
  },
  12351: (II, JI, iI) => {
    iI.d(JI, {
      d: () => mI,
      h: () => pI,
      j: () => rI
    });
    const pI = ["quickChat:gg", "quickChat:hi", "quickChat:thanks", "quickChat:gl", "quickChat:brb", "quickChat:yes", "quickChat:no", "quickChat:help"];
    const rI = new class {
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
      mI = (II, JI, iI) => {
        if (!II.startsWith("/")) return [];
        const pI = [];
        for (let rI = JI.length - 1; rI >= 0 && pI.length < iI; rI--) {
          const iI = JI[rI].trim();
          iI.startsWith(II) && iI !== II && !pI.includes(iI) && pI.push(iI)
        }
        return pI
      }
  },
  12527: (II, JI, iI) => {
    iI.d(JI, {
      b: () => gI,
      e: () => wI
    });
    var pI = iI(12),
      rI = iI(1829),
      mI = iI(114);
    const EI = {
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
      return (0, mI.isMobile)() && "function" === typeof navigator.vibrate
    }
    const wI = new class {
      constructor(II) {
        this.deps = II, this.lastAt = new Map, this.lastAnyAt = -1 / 0, this.playingUntil = -1 / 0, this.playingPriority = 0
      }
      play(II, JI) {
        var iI;
        if (!this.deps.enabled()) return;
        const pI = EI[II],
          rI = null !== JI && void 0 !== JI ? JI : pI.pattern;
        if (null === rI) return void console.warn("No vibration pattern for", II);
        const mI = this.deps.now();
        mI - this.lastAnyAt < 40 && pI.priority < this.playingPriority || mI - (null !== (iI = this.lastAt.get(II)) && void 0 !== iI ? iI : -1 / 0) < pI.minGapMs || mI < this.playingUntil && pI.priority < this.playingPriority || (this.lastAt.set(II, mI), this.lastAnyAt = mI, this.playingUntil = mI + rI.reduce(((II, JI) => II + JI), 0), this.playingPriority = pI.priority, this.deps.vibrate(rI))
      }
    }({
      vibrate: II => {
        navigator.vibrate([...II])
      },
      now: () => performance.now(),
      enabled: () => gI() && pI.d.get("isTouchScreen") && pI.d.get("clientEscMenuOptions").vibration && !(0, rI.f)()
    })
  },
  12414: (II, JI, iI) => {
    iI.d(JI, {
      d: () => mI,
      f: () => rI
    });
    let pI = null;

    function rI() {
      pI = performance.now()
    }

    function mI() {
      return pI
    }
  },
  12516: (II, JI, iI) => {
    iI.d(JI, {
      e: () => rI,
      i: () => EI,
      j: () => gI,
      m: () => wI
    });
    var pI = iI(19);
    const rI = "touchSprintChanged";
    let mI = !0;

    function EI() {
      return mI
    }

    function gI(II) {
      II !== mI && (mI = II, pI.p.Mx(rI, II))
    }

    function wI(II, JI) {
      return null !== II && null !== JI && II > JI
    }
  },
  12343: (II, JI, iI) => {
    function pI(II, JI) {
      return !II.hidden && (JI || !II.isRewardedAd)
    }

    function rI(II) {
      return "object" === typeof II ? II.option : II
    }

    function mI(II, JI) {
      var iI;
      if ("dropdown" === (null === (iI = II.userInput) || void 0 === iI ? void 0 : iI.type) && "object" === typeof II.userInput.dropdownOptions[0]) {
        for (const iI of II.userInput.dropdownOptions)
          if (rI(iI) === JI) return "object" === typeof iI ? iI.cost : II.cost;
        console.error("Didn't find matching option for dropdown item. Item:", II, "input:", JI)
      }
      return II.cost
    }

    function EI(II, JI, iI) {
      var pI;
      const rI = null !== (pI = iI.excludedPlayers) && void 0 !== pI ? pI : [JI];
      return II.filter((II => !rI.includes(II)))
    }
    iI.d(JI, {
      d: () => mI,
      f: () => rI,
      g: () => EI,
      j: () => pI
    })
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);