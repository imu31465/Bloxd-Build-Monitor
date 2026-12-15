export const id = 192;
export const ids = [192];
export const modules = {
  12231: (DD, JD, FD) => {
    FD.d(JD, {
      d: () => pD,
      g: () => uD,
      h: () => eD,
      l: () => zD
    });
    var kD = FD(12192),
      sD = FD(4261);
    const UD = [{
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
      xD = ".HotBarContainer.Touch .TouchInventoryKeys";

    function dD(DD) {
      return UD.find((JD => DD.matches(JD.key)))
    }

    function uD(DD) {
      var JD, FD;
      return null !== (JD = null === (FD = dD(DD)) || void 0 === FD ? void 0 : FD.id) && void 0 !== JD ? JD : null
    }

    function pD(DD) {
      const JD = DD.getBoundingClientRect(),
        FD = function(DD) {
          var JD;
          const FD = dD(DD),
            kD = null === (JD = DD.parentElement) || void 0 === JD ? void 0 : JD.style;
          return FD && kD ? {
            x: parseFloat(kD.getPropertyValue(FD.x)) || 0,
            y: parseFloat(kD.getPropertyValue(FD.y)) || 0
          } : {
            x: 0,
            y: 0
          }
        }(DD);
      return {
        left: JD.left - FD.x,
        top: JD.top - FD.y,
        right: JD.right - FD.x,
        bottom: JD.bottom - FD.y,
        width: JD.width,
        height: JD.height,
        move: FD
      }
    }

    function zD(DD, JD) {
      return DD.classList.contains((0, sD.I)(JD))
    }

    function jD(DD, JD) {
      return ["hotbar", "inventory", JD].some((JD => DD.classList.contains((0, sD.I)(JD)) || "" !== DD.style.getPropertyValue((0, sD.Q)(JD))))
    }

    function tD(DD) {
      return Math.abs(DD) < 1 ? 0 : Math.round(DD)
    }

    function eD(DD) {
      let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : function(DD) {
        var JD;
        const FD = DD.defaultView;
        if (!FD || !DD.body) return null;
        let kD = yD.get(DD);
        null !== (JD = kD) && void 0 !== JD && JD.isConnected || (kD = DD.createElement("div"), kD.setAttribute("aria-hidden", "true"), kD.style.cssText = "position: fixed; inset: var(--hud-inset-top) var(--hud-inset-right) var(--hud-inset-bottom) var(--hud-inset-left); visibility: hidden; pointer-events: none", DD.body.appendChild(kD), yD.set(DD, kD));
        const sD = kD.getBoundingClientRect();
        if (sD.width <= 0 || sD.height <= 0) return null;
        return {
          top: sD.top,
          right: FD.innerWidth - sD.right,
          bottom: FD.innerHeight - sD.bottom,
          left: sD.left
        }
      }(DD);
      const FD = DD.querySelector(xD),
        sD = DD.defaultView;
      if (!FD || !sD || null === JD || FD.classList.contains("InventoryOpen") || FD.closest(".TouchInventoryOpen") || FD.querySelector("[data-pressing]")) return;
      const dD = (0, kD.B)(sD.innerWidth, sD.innerHeight, JD),
        uD = UD.map((JD => {
          var kD;
          const sD = FD.querySelector(JD.key),
            UD = sD ? pD(sD) : null;
          return {
            vars: JD,
            was: null !== (kD = null === UD || void 0 === UD ? void 0 : UD.move) && void 0 !== kD ? kD : {
              x: 0,
              y: 0
            },
            box: UD && UD.width > 0 && UD.height > 0 ? UD : null,
            placed: jD(DD.documentElement, JD.id),
            ownMove: zD(DD.documentElement, JD.id)
          }
        })),
        [eD, hD] = uD,
        rD = eD.box && hD.box && !eD.ownMove && !hD.ownMove && (eD.placed || hD.placed) && eD.box.left < hD.box.right && hD.box.left < eD.box.right ? (0, kD.G)([eD.box, hD.box]) : null;
      for (const {
          vars: UD,
          was: xD,
          box: pD,
          placed: zD
        }
        of uD) {
        let DD = {
          x: 0,
          y: 0
        };
        if (zD && !pD) continue;
        const JD = null !== rD && void 0 !== rD ? rD : zD ? pD : null;
        if (JD) {
          const FD = (0, kD.D)(JD, dD);
          DD = {
            x: tD(FD.x),
            y: tD(FD.y)
          }
        }
        DD.x === xD.x && DD.y === xD.y || (0 === DD.x && 0 === DD.y ? (FD.style.removeProperty(UD.x), FD.style.removeProperty(UD.y), UD.on && FD.style.removeProperty(UD.on)) : (FD.style.setProperty(UD.x, `${DD.x}px`), FD.style.setProperty(UD.y, `${DD.y}px`), UD.on && FD.style.setProperty(UD.on, "1")))
      }
    }
    const yD = new WeakMap
  },
  12217: (DD, JD, FD) => {
    FD.d(JD, {
      B: () => pD,
      D: () => SD,
      G: () => rD,
      H: () => yD,
      K: () => zD,
      M: () => hD,
      N: () => ID,
      Q: () => cD,
      T: () => jD,
      e: () => sD,
      f: () => UD,
      g: () => GD,
      k: () => uD,
      l: () => dD,
      p: () => xD,
      q: () => fD,
      u: () => tD,
      y: () => qD
    });
    var kD = FD(12225);
    const sD = 6,
      UD = 4,
      xD = ["HudMove-inventory", "HudLocked-inventory"],
      dD = ["HudMove-inventory", "HudMove-shop", "HudMove-bag"],
      uD = [...xD, "HudMove-shop", "HudMove-bag"];

    function pD(DD) {
      return DD.contains("TouchHotbar") && !DD.contains("TouchHotbarKeysAbove") && !xD.some((JD => DD.contains(JD)))
    }

    function zD(DD) {
      let {
        left: JD,
        right: FD,
        height: kD,
        rowTop: xD,
        besideBottom: dD,
        obstacles: uD
      } = DD;
      const pD = uD.filter((DD => DD.left < FD + sD && DD.right > JD - sD));
      let zD = dD;
      for (let sD = 0; sD <= pD.length; sD++) {
        const DD = pD.filter((DD => DD.top < zD + UD && DD.bottom > zD - kD - UD));
        if (0 === DD.length) break;
        zD = Math.min(...DD.map((DD => DD.top))) - UD
      }
      return zD === dD ? null : Math.ceil(xD - zD)
    }

    function jD(DD) {
      let {
        start: JD,
        end: FD,
        width: kD,
        zoneRight: UD
      } = DD;
      const xD = Math.max(0, Math.floor(FD - JD - kD));
      return null === UD ? 0 : Math.min(xD, Math.max(0, Math.ceil(UD + sD - JD)))
    }

    function tD(DD) {
      var JD;
      const FD = DD.querySelector(".JoystickZone"),
        kD = null === FD || void 0 === FD ? void 0 : FD.getBoundingClientRect();
      if (!FD || !kD || 0 === kD.width) return null;
      const sD = null === (JD = FD.parentElement) || void 0 === JD ? void 0 : JD.getBoundingClientRect();
      return sD && sD.width > 0 ? Math.min(kD.right, sD.left + sD.width * eD) : kD.right
    }
    const eD = .35;

    function yD(DD) {
      return Array.from(DD.children).filter((DD => !DD.classList.contains("HotBarRow")))
    }

    function hD(DD, JD, FD, kD) {
      let sD = DD;
      for (let UD = 0; UD < JD.length; UD++) {
        const DD = FD(sD),
          UD = JD.filter((JD => JD.left < DD.right && JD.right > DD.left && JD.top < DD.bottom && JD.bottom > DD.top));
        if (0 === UD.length) break;
        sD = kD(Math.min(...UD.map((DD => DD.top))))
      }
      return sD
    }

    function rD(DD) {
      return function(DD) {
        const JD = [],
          FD = (DD, kD) => {
            const sD = DD.getBoundingClientRect();
            if (sD.width > 0 && sD.height > 0) JD.push(DD);
            else if (kD < 2)
              for (const JD of Array.from(DD.children)) FD(JD, kD + 1)
          };
        for (const kD of DD) FD(kD, 0);
        return JD
      }(yD(DD).flatMap((DD => DD.classList.contains("AuraBarWrapper") ? [] : DD.classList.contains("BottomScreenStatBarList") ? Array.from(DD.children) : [DD]))).filter((DD => !DD.matches(GD)))
    }
    const GD = "[data-over-keys]",
      BD = 8;

    function LD(DD, JD, FD) {
      const kD = (DD.top + DD.bottom) / 2;
      let sD = DD.bottom;
      for (let xD = 0; xD <= JD.length; xD++) {
        const FD = sD - (DD.bottom - DD.top),
          UD = JD.filter((JD => JD.left < DD.right && JD.right > DD.left && JD.top < sD + BD && JD.bottom > FD));
        if (0 === UD.length) break;
        const xD = UD.reduce(((DD, JD) => JD.top < DD.top ? JD : DD));
        if (xD.top < kD && xD.bottom < DD.bottom) return 0;
        sD = xD.top - BD
      }
      const UD = Math.ceil(DD.bottom - sD);
      return DD.top - UD < FD ? 0 : UD
    }

    function SD(DD) {
      const JD = DD.querySelector(".BottomMiddleElements"),
        FD = JD ? Array.from(JD.querySelectorAll(GD)) : [];
      if (0 === FD.length || DD.querySelector(".HotBarContainer.Touch .TouchInventoryKey[data-pressing]")) return;
      const sD = Array.from(DD.querySelectorAll(".HotBarContainer.Touch .TouchInventoryKey")).map(kD.e).filter((DD => null !== DD));
      for (const kD of FD) {
        const DD = kD.getBoundingClientRect(),
          JD = parseFloat(kD.style.getPropertyValue("--over-keys-lift")) || 0,
          FD = DD.width > 0 ? LD({
            left: DD.left,
            top: DD.top + JD,
            right: DD.right,
            bottom: DD.bottom + JD
          }, sD, 0) : 0;
        FD !== JD && (0 === FD ? kD.style.removeProperty("--over-keys-lift") : kD.style.setProperty("--over-keys-lift", `${FD}px`))
      }
    }

    function fD(DD, JD) {
      var FD;
      const kD = null === (FD = DD.querySelector(":scope > .AuraBarWrapper")) || void 0 === FD ? void 0 : FD.getBoundingClientRect();
      return (kD && kD.height > 0 ? kD.top : JD) - UD
    }
    const nD = ".BottomScreenMessage, [data-passing-over-row]";

    function qD(DD, JD, FD, kD, sD) {
      const UD = DD => DD.map((DD => DD.getBoundingClientRect())),
        xD = zD({
          ...FD,
          obstacles: UD(FD.obstacles.filter((DD => !DD.matches(nD))))
        }),
        dD = JD.ownerDocument.defaultView,
        uD = `${null===dD||void 0===dD?void 0:dD.innerWidth}x${null===dD||void 0===dD?void 0:dD.innerHeight}:${kD}:${Math.round(FD.rowTop)}`,
        pD = DD.get(JD),
        jD = (null === pD || void 0 === pD ? void 0 : pD.at) === uD ? (tD = pD.rise, eD = xD, null === tD ? eD : null === eD ? tD : Math.max(tD, eD)) : xD;
      var tD, eD;
      const yD = zD({
        ...FD,
        besideBottom: null === jD ? FD.besideBottom : FD.rowTop - jD,
        obstacles: UD(FD.obstacles)
      });
      return sD && DD.set(JD, {
        at: uD,
        rise: jD
      }), null !== yD && void 0 !== yD ? yD : jD
    }

    function ID(DD, JD, FD, kD) {
      var sD;
      return (null === JD || void 0 === JD ? void 0 : JD.shift) !== FD.shift && DD.style.setProperty(kD.shift, `${FD.shift}px`), (null === JD || void 0 === JD ? void 0 : JD.rise) !== FD.rise && cD(DD, kD.riseClass, kD.rise, FD.rise), (null !== (sD = null === JD || void 0 === JD ? void 0 : JD.shift) && void 0 !== sD ? sD : 0) !== FD.shift
    }

    function cD(DD, JD, FD, kD) {
      DD.classList.toggle(JD, null !== kD), null === kD ? DD.style.removeProperty(FD) : DD.style.setProperty(FD, `${kD}px`)
    }
  },
  12212: (DD, JD, FD) => {
    FD.d(JD, {
      c: () => zD,
      d: () => jD
    });
    var kD = FD(12217),
      sD = FD(4261),
      UD = FD(12231);
    const xD = new WeakMap,
      dD = new WeakMap,
      uD = new WeakMap,
      pD = 1.9,
      zD = "(orientation: portrait) and (max-width: 600px)";

    function jD(DD) {
      tD(DD) && tD(DD)
    }

    function tD(DD) {
      var JD, FD, jD;
      const tD = DD.documentElement,
        eD = tD.classList;
      if (!eD.contains("TouchHotbar") || !eD.contains("TouchHotbarKeysAbove") || kD.p.some((DD => eD.contains(DD))) || !1 !== (null === (JD = DD.defaultView) || void 0 === JD || null === (FD = JD.matchMedia) || void 0 === FD ? void 0 : FD.call(JD, zD).matches)) return !1;
      const yD = DD.querySelector(".HotBarContainer.Touch.KeysAbove .TouchInventoryKeys"),
        hD = null === yD || void 0 === yD ? void 0 : yD.closest(".BottomMiddleElements"),
        rD = null === yD || void 0 === yD ? void 0 : yD.parentElement,
        GD = null === rD || void 0 === rD ? void 0 : rD.querySelector(".HotBarGameItemsContainer");
      if (!yD || !hD || !rD || !GD || hD.classList.contains("TouchInventoryOpen") || yD.querySelector("[data-pressing]")) return !1;
      const BD = function(DD, JD) {
          const FD = DD.getBoundingClientRect();
          if (0 === FD.width) return null;
          const kD = [FD, ...Array.from(DD.children).filter((DD => {
            const FD = (0, UD.g)(DD);
            return null !== FD && !(0, UD.l)(JD, FD)
          })).map((DD => (0, UD.d)(DD))).filter((DD => DD.width > 0))];
          return {
            left: Math.min(...kD.map((DD => DD.left))),
            top: Math.min(...kD.map((DD => DD.top))),
            right: Math.max(...kD.map((DD => DD.right))),
            bottom: Math.max(...kD.map((DD => DD.bottom)))
          }
        }(yD, tD),
        LD = dD.get(hD),
        SD = {
          shift: 0,
          rise: null
        };
      let fD = 0;
      if (BD) {
        var nD;
        const JD = GD.getBoundingClientRect(),
          FD = BD.right - BD.left,
          dD = BD.bottom - BD.top;
        SD.shift = (0, kD.T)({
          start: JD.left,
          end: JD.right,
          width: FD,
          zoneRight: (0, kD.u)(DD)
        });
        const uD = rD.getBoundingClientRect().top,
          zD = (0, kD.q)(hD, uD),
          jD = (0, kD.G)(hD).filter((DD => !DD.classList.contains("BottomScreenMessage"))),
          eD = JD.left + SD.shift;
        if (SD.rise = (0, kD.y)(xD, hD, {
            left: eD,
            right: eD + FD,
            height: dD,
            rowTop: uD,
            besideBottom: zD,
            obstacles: jD
          }, `${Math.round(JD.left)}+${SD.shift}:${Math.round(FD)}x${Math.round(dD)}`, (null !== (nD = null === LD || void 0 === LD ? void 0 : LD.shift) && void 0 !== nD ? nD : 0) === SD.shift), (0, UD.l)(tD, "shop") || (0, UD.l)(tD, "bag")) {
          const JD = pD * (0, sD.Z)(DD),
            FD = null !== SD.rise ? uD - SD.rise : uD - kD.f - (yD.classList.contains("NoAuraBar") ? 0 : JD);
          fD = Math.round(uD - kD.f - JD - FD)
        }
      }
      return dD.set(hD, SD), (null !== (jD = uD.get(hD)) && void 0 !== jD ? jD : 0) !== fD && (0 === fD ? hD.style.removeProperty("--touch-keys-above-moved-drop") : hD.style.setProperty("--touch-keys-above-moved-drop", `${fD}px`), uD.set(hD, fD)), (0, kD.N)(hD, LD, SD, {
        shift: "--touch-keys-above-shift",
        riseClass: "KeysAboveUp",
        rise: "--touch-keys-above-rise"
      })
    }
  },
  12233: (DD, JD, FD) => {
    FD.d(JD, {
      d: () => CD,
      f: () => iD
    });
    var kD = FD(66),
      sD = FD(22),
      UD = FD(12192),
      xD = FD(4261),
      dD = FD(12225),
      uD = FD(6152),
      pD = FD(1377),
      zD = FD(12217),
      jD = FD(12231),
      tD = FD(12212);
    const eD = 8,
      yD = 10,
      hD = 6.5;

    function rD(DD) {
      var JD, FD, kD, sD;
      const UD = DD.querySelector(".BottomMiddleElements"),
        xD = null === UD || void 0 === UD || null === (JD = UD.querySelector(".HotBarContainer.Touch .HotBarGameItemsContainer")) || void 0 === JD ? void 0 : JD.getBoundingClientRect();
      if (!UD || !xD || 0 === xD.width || UD.classList.contains("TouchInventoryOpen")) return;
      const uD = null === (FD = UD.querySelector(":scope > .AuraBarWrapper")) || void 0 === FD ? void 0 : FD.getBoundingClientRect(),
        pD = parseFloat(null !== (kD = null === (sD = DD.defaultView) || void 0 === sD ? void 0 : sD.getComputedStyle(DD.documentElement).fontSize) && void 0 !== kD ? kD : "") || 16,
        jD = [...(0, zD.G)(UD), ...Array.from(UD.querySelectorAll(zD.g)), ...Array.from(UD.querySelectorAll(".HotBarContainer.Touch .TouchInventoryKey"))].map((DD => DD.classList.contains("TouchInventoryKey") ? (0, dD.e)(DD) : DD.getBoundingClientRect())).filter((DD => null !== DD && DD.right > DD.left && DD.bottom > DD.top)),
        tD = uD && uD.height > 0 ? null : function(DD) {
          let {
            slotsLeft: JD,
            slotsRight: FD,
            slotsTop: kD,
            reach: sD,
            minRoom: UD,
            boxes: xD
          } = DD, dD = FD + eD;
          for (const pD of xD) pD.left < FD && pD.right > JD && pD.top < kD && pD.bottom > kD - sD && (dD = Math.min(dD, pD.left));
          const uD = Math.floor(dD - eD - JD);
          return uD >= UD ? uD : null
        }({
          slotsLeft: xD.left,
          slotsRight: xD.right,
          slotsTop: xD.top,
          reach: hD * pD,
          minRoom: yD * pD,
          boxes: jD
        }),
        rD = null === tD ? "" : `${tD}px`;
      UD.style.getPropertyValue("--selected-name-room") !== rD && (0, zD.Q)(UD, "NameOverSlots", "--selected-name-room", tD)
    }
    var GD = FD(12241);

    function BD(DD) {
      var JD, FD, kD, sD;
      let UD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : JD => (0, zD.K)({
        ...DD,
        ...JD
      });
      if (DD.shopMoved) return {
        overSlots: !0,
        shift: (0, zD.T)({
          start: DD.slotsLeft,
          end: DD.slotsRight,
          width: DD.width,
          zoneRight: DD.zoneRight
        }),
        rise: null
      };
      const xD = null !== (JD = DD.endLift) && void 0 !== JD ? JD : 0,
        dD = Math.min(null !== (FD = DD.roomWidth) && void 0 !== FD ? FD : DD.width, DD.width),
        uD = Math.min(null !== (kD = DD.roomHeight) && void 0 !== kD ? kD : DD.height, DD.height),
        pD = xD > 0 || dD !== DD.width || uD !== DD.height,
        jD = {
          left: DD.endRight - dD,
          right: DD.endRight,
          height: uD,
          besideBottom: DD.endBottom,
          judge: pD
        },
        tD = function(DD, JD, FD, kD) {
          const sD = zD.e;
          return fD(DD, JD, FD, kD, DD.touchKeys, sD, (DD => ({
            left: JD.left - sD,
            top: DD - JD.height - sD,
            right: JD.right + sD,
            bottom: DD + sD
          })))
        }(DD, jD, UD(jD), UD);
      if (!pD) return {
        overSlots: !1,
        shift: 0,
        rise: LD(DD, SD(DD, jD, tD, UD))
      };
      const eD = DD.endBottom - xD,
        yD = null === tD ? eD : Math.min(eD, DD.rowTop - tD),
        hD = {
          left: DD.endRight - DD.width,
          right: DD.endRight,
          height: DD.height,
          besideBottom: yD
        },
        rD = yD === eD ? UD(hD) : null !== (sD = UD(hD)) && void 0 !== sD ? sD : Math.ceil(DD.rowTop - yD);
      return {
        overSlots: !1,
        shift: 0,
        rise: LD(DD, SD(DD, hD, rD, UD))
      }
    }

    function LD(DD, JD) {
      return null === JD ? null : Math.min(JD, Math.max(0, Math.floor(DD.rowTop - DD.height)))
    }

    function SD(DD, JD, FD, kD) {
      var sD;
      const UD = JD.right - Math.max(DD.width, nD);
      return fD(DD, JD, FD, kD, null !== (sD = DD.keyFaces) && void 0 !== sD ? sD : [], zD.f, (FD => ({
        left: UD,
        top: FD - Math.max(DD.height, nD),
        right: JD.right,
        bottom: FD
      })))
    }

    function fD(DD, JD, FD, kD, sD, UD, xD) {
      return (0, zD.M)(FD, sD, (FD => xD(null === FD ? JD.besideBottom : DD.rowTop - FD)), (FD => {
        var sD;
        const xD = FD - UD;
        return null !== (sD = kD({
          ...JD,
          besideBottom: xD,
          judge: !0
        })) && void 0 !== sD ? sD : Math.ceil(DD.rowTop - xD)
      }))
    }
    const nD = 36,
      qD = 6,
      ID = new WeakMap,
      cD = new WeakMap;

    function CD(DD) {
      let {
        inGame: JD = !0
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      ZD(DD) && ZD(DD), (0, tD.d)(DD), (0, GD.e)(DD), JD && (0, jD.h)(DD), (0, zD.D)(DD), rD(DD)
    }

    function ZD(DD) {
      var JD, FD, kD;
      const sD = DD.documentElement.classList,
        UD = (0, jD.l)(DD.documentElement, "shop");
      if (!(0, zD.B)(sD) || UD && (null === (JD = DD.defaultView) || void 0 === JD || null === (FD = JD.matchMedia) || void 0 === FD || !FD.call(JD, pD.b).matches)) return !1;
      const xD = DD.querySelector(".HotBarContainer.Touch .TouchInventoryKey.ShopKey"),
        dD = null === xD || void 0 === xD ? void 0 : xD.parentElement,
        uD = null === xD || void 0 === xD ? void 0 : xD.closest(".BottomMiddleElements"),
        tD = null === uD || void 0 === uD ? void 0 : uD.querySelector(".HotBarContainer.Touch .HotBarGameItemsContainer");
      if (!xD || !dD || !uD || !tD || uD.classList.contains("TouchInventoryOpen")) return !1;
      const eD = xD.getBoundingClientRect(),
        yD = function(DD) {
          const JD = DD.querySelector(".BagKey"),
            FD = JD.offsetHeight;
          if (0 === FD) return null;
          const kD = DD.getBoundingClientRect(),
            sD = Math.max(0, JD.getBoundingClientRect().height - FD);
          return {
            right: kD.right,
            bottom: kD.bottom - FD - qD,
            lift: sD
          }
        }(dD);
      if (0 === eD.width || null === yD) return !1;
      const hD = tD.getBoundingClientRect(),
        rD = dD.getBoundingClientRect().top,
        GD = ID.get(uD),
        LD = (0, zD.G)(uD),
        SD = BD({
          slotsLeft: hD.left,
          slotsRight: hD.right,
          width: eD.width,
          height: eD.height,
          roomWidth: xD.offsetWidth || eD.width,
          roomHeight: xD.offsetHeight || eD.height,
          zoneRight: (0, zD.u)(DD),
          rowTop: rD,
          obstacles: [],
          endRight: yD.right,
          endBottom: yD.bottom,
          endLift: yD.lift,
          touchKeys: TD(DD),
          keyFaces: VD(DD),
          shopMoved: UD
        }, (DD => {
          var JD, FD;
          return (0, zD.y)(cD, uD, {
            ...DD,
            rowTop: rD,
            obstacles: LD
          }, `end ${Math.round(yD.bottom-DD.besideBottom)}:${Math.round(DD.right-DD.left)}x${Math.round(DD.height)}`, !(null !== (JD = DD.judge) && void 0 !== JD && JD) && !(null !== (FD = null === GD || void 0 === GD ? void 0 : GD.overSlots) && void 0 !== FD && FD))
        }));
      ID.set(uD, SD), (null === GD || void 0 === GD ? void 0 : GD.overSlots) !== SD.overSlots && uD.classList.toggle("ShopOverSlots", SD.overSlots);
      return (0, zD.N)(uD, GD, SD, {
        shift: "--touch-shop-above-shift",
        riseClass: "ShopAboveUp",
        rise: "--touch-shop-above-rise"
      }) || (null !== (kD = null === GD || void 0 === GD ? void 0 : GD.overSlots) && void 0 !== kD && kD) !== SD.overSlots
    }

    function VD(DD) {
      return Array.from(DD.querySelectorAll(bD)).flatMap((DD => {
        const JD = DD.firstElementChild ? (0, dD.b)(DD) : null;
        return JD && JD.right > JD.left && JD.bottom > JD.top ? [JD] : []
      }))
    }
    const bD = ".TouchComponentsButtons .TouchKeyHit:not(.HudPreviewGhost):not(.HudPreviewContextSlot)";

    function TD(DD) {
      return Array.from(DD.querySelectorAll(bD)).flatMap((DD => {
        const JD = DD.getBoundingClientRect();
        return JD.width > 0 && JD.height > 0 ? [(0, UD.f)(JD)] : []
      }))
    }

    function iD(DD, JD, FD) {
      (0, kD.useLayoutEffect)((() => {
        var JD;
        const kD = null === (JD = DD.current) || void 0 === JD ? void 0 : JD.closest(".BottomMiddleElements");
        if (!kD || FD) return;
        const UD = new ResizeObserver((() => {
          yD(!1)
        }));
        let dD = "";
        const pD = new MutationObserver((DD => {
            const JD = (0, GD.f)(DD[0].target);
            JD !== dD && (dD = JD, yD(!1))
          })),
          jD = () => {
            UD.disconnect(), pD.disconnect();
            const DD = document.querySelector(".JoystickZone"),
              JD = null === DD || void 0 === DD ? void 0 : DD.querySelector(".Joystick");
            JD && (dD = (0, GD.f)(JD), pD.observe(JD, {
              attributes: !0,
              attributeFilter: ["class", "style"]
            }));
            for (const FD of [DD, document.querySelector(".BottomRightElements"), kD, kD.querySelector(".HotBarGameItemsContainer"), ...(0, zD.G)(kD), ...kD.querySelectorAll(zD.g)]) FD && UD.observe(FD)
          };
        let tD = null,
          eD = !1;
        const yD = DD => {
            eD ||= DD, tD ??= requestAnimationFrame((() => {
              tD = null, eD && (eD = !1, jD()), CD(document)
            }))
          },
          hD = new MutationObserver((() => {
            yD(!0)
          }));
        hD.observe(kD, {
          childList: !0
        });
        for (const DD of (0, zD.H)(kD)) hD.observe(DD, {
          childList: !0,
          subtree: !0
        });
        CD(document), jD();
        const rD = () => {
            yD(!0)
          },
          BD = [(0, sD.j)(xD.e, rD), (0, sD.j)(uD.d, rD)],
          LD = new MutationObserver((() => {
            yD(!1)
          }));
        return DD.current && LD.observe(DD.current, {
          attributes: !0,
          attributeFilter: ["data-pressing"],
          subtree: !0
        }), () => {
          LD.disconnect(), null !== tD && cancelAnimationFrame(tD), UD.disconnect(), pD.disconnect(), hD.disconnect();
          for (const DD of BD) DD()
        }
      }), [DD, JD, FD])
    }
  },
  12241: (DD, JD, FD) => {
    FD.d(JD, {
      e: () => rD,
      f: () => hD
    });
    var kD = FD(12192),
      sD = FD(12217),
      UD = FD(12231),
      xD = FD(12212),
      dD = FD(6656);
    const uD = 36;

    function pD(DD, JD, FD, UD) {
      var xD, dD;
      let uD = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : sD.e;
      if (!JD) return {
        x: 0,
        y: 0
      };
      const pD = {
        left: JD.left - uD,
        top: JD.top - uD,
        right: JD.right + uD,
        bottom: JD.bottom + uD
      };
      if (!(0, kD.l)(DD, pD, 0)) return {
        x: 0,
        y: 0
      };
      const zD = [{
          x: 0,
          y: pD.top - DD.bottom
        }, {
          x: 0,
          y: pD.bottom - DD.top
        }, {
          x: pD.left - DD.right,
          y: 0
        }, {
          x: pD.right - DD.left,
          y: 0
        }].sort(((DD, JD) => Math.abs(DD.x) + Math.abs(DD.y) - (Math.abs(JD.x) + Math.abs(JD.y)))),
        jD = JD => ({
          left: DD.left + JD.x,
          top: DD.top + JD.y,
          right: DD.right + JD.x,
          bottom: DD.bottom + JD.y
        }),
        tD = DD => {
          const JD = jD(DD);
          return JD.left >= FD.left && JD.top >= FD.top && JD.right <= FD.right && JD.bottom <= FD.bottom
        },
        eD = null !== (xD = null !== (dD = zD.find((DD => tD(DD) && (DD => !UD.some((JD => (0, kD.l)(jD(DD), JD, 0))))(DD)))) && void 0 !== dD ? dD : zD.find(tD)) && void 0 !== xD ? xD : zD[0];
      return {
        x: Math.round(eD.x),
        y: Math.round(eD.y)
      }
    }

    function zD(DD, JD, FD, UD) {
      let xD = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : sD.e;
      if (!JD || !(0, kD.l)(DD, {
          left: JD.left - xD,
          top: JD.top - xD,
          right: JD.right + xD,
          bottom: JD.bottom + xD
        }, 0)) return {
        x: 0,
        y: 0
      };
      const dD = (0, sD.M)(Math.floor(JD.top - xD - DD.bottom), UD, (JD => ({
        left: DD.left,
        top: DD.top + JD,
        right: DD.right,
        bottom: DD.bottom + JD
      })), (JD => Math.floor(JD - xD - DD.bottom)));
      return DD.top + dD >= FD.top ? {
        x: 0,
        y: dD
      } : {
        x: 0,
        y: 0
      }
    }
    const jD = new WeakMap,
      tD = ["--shop-ring-clear-x", "--shop-ring-clear-y", "--shop-ring-clear-on"];

    function eD(DD, JD) {
      var FD;
      const kD = `${JD.x},${JD.y}`;
      if ((null !== (FD = jD.get(DD)) && void 0 !== FD ? FD : "0,0") !== kD) {
        jD.set(DD, kD);
        for (const [FD, sD] of [
            [tD[0], 0 === JD.x ? "" : `${JD.x}px`],
            [tD[1], 0 === JD.y ? "" : `${JD.y}px`],
            [tD[2], "0,0" === kD ? "" : "1"]
          ]) "" === sD ? DD.style.removeProperty(FD) : DD.style.setProperty(FD, sD)
      }
    }
    const yD = [".HotBarContainer.Touch .HotBarGameItemsContainer", ".TouchComponentsButtons .TouchKeyHit:not(.HudPreviewGhost):not(.HudPreviewContextSlot)", ".TouchSprintHit:not(.HudPreviewGhost)"].join(", ");

    function hD(DD) {
      const {
        classList: JD,
        style: FD
      } = DD, kD = JD.contains("Resting") || JD.contains("AutorunHome");
      return [JD.contains("Resting"), kD, FD.display, FD.width, kD ? FD.transform : "" !== FD.transform].join("|")
    }

    function rD(DD) {
      var JD;
      const FD = DD.documentElement.classList,
        kD = DD.querySelector(".HotBarContainer.Touch .TouchInventoryKey.ShopKey"),
        jD = null === kD || void 0 === kD ? void 0 : kD.closest(".BottomMiddleElements"),
        tD = null !== jD && void 0 !== jD ? jD : DD.querySelector(".BottomMiddleElements"),
        hD = DD.defaultView,
        rD = (0, UD.l)(DD.documentElement, "shop"),
        GD = (0, sD.B)(FD) && !rD;
      if (!kD || !jD || !hD || !FD.contains("TouchHotbar") || rD || !GD && (!FD.contains("TouchHotbarKeysAbove") || !0 !== (null === (JD = hD.matchMedia) || void 0 === JD ? void 0 : JD.call(hD, xD.c).matches)) || "hidden" === getComputedStyle(kD).visibility) return void(tD && eD(tD, {
        x: 0,
        y: 0
      }));
      if (kD.closest(".InventoryOpen") || DD.querySelector(".HotBarContainer.Touch .TouchInventoryKey[data-pressing]")) return;
      const BD = function(DD, JD) {
        const FD = DD.querySelector(".JoystickZone .Joystick"),
          kD = null === FD || void 0 === FD ? void 0 : FD.closest(".JoystickZone");
        if (!FD || !kD) return null;
        const sD = FD.classList.contains("Resting"),
          UD = sD && DD.documentElement.classList.contains(dD.b),
          xD = function(DD) {
            let {
              resting: JD,
              shown: FD,
              placed: kD
            } = DD;
            return JD ? FD ? "drawn" : "none" : FD ? kD ? "hold" : "drawn" : "placeholder"
          }({
            resting: sD || FD.classList.contains("AutorunHome"),
            shown: !UD && "none" !== JD.getComputedStyle(FD).display,
            placed: "" !== FD.style.transform
          });
        if ("hold" === xD || "none" === xD) return "hold" === xD ? "hold" : null;
        const uD = kD.getBoundingClientRect();
        if (0 === uD.width || 0 === uD.height) return null;
        const pD = "drawn" === xD && (sD || FD.classList.contains("AutorunHome")) ? function(DD, JD) {
          const FD = /^translate\((-?[\d.]+)px, (-?[\d.]+)px\)$/.exec(DD.style.transform),
            kD = parseFloat(DD.style.width);
          if (!FD || !(kD > 0)) return null;
          const sD = JD.left + Number(FD[1]),
            UD = JD.top + Number(FD[2]);
          return {
            left: sD,
            top: UD,
            right: sD + kD,
            bottom: UD + kD
          }
        }(FD, uD) : null;
        if (pD) return pD;
        if ("drawn" === xD) {
          var zD;
          const DD = (null !== (zD = FD.querySelector(".JoystickBase")) && void 0 !== zD ? zD : FD).getBoundingClientRect();
          return DD.width > 0 ? {
            left: DD.left,
            top: DD.top,
            right: DD.right,
            bottom: DD.bottom
          } : null
        }
        const jD = parseFloat(FD.style.width);
        if (!(jD > 0)) return null;
        const tD = uD.left + .15 * JD.innerWidth,
          eD = uD.top + .5 * JD.innerHeight;
        return {
          left: tD,
          top: eD,
          right: tD + jD,
          bottom: eD + jD
        }
      }(DD, hD);
      if ("hold" === BD) return;
      eD(jD, {
        x: 0,
        y: 0
      });
      const LD = (0, UD.d)(kD);
      if (0 === LD.width) return;
      const SD = {
          left: Math.min(LD.left, LD.right - uD),
          top: Math.min(LD.top, LD.bottom - uD),
          right: LD.right,
          bottom: LD.bottom
        },
        fD = DD.querySelector(".HotBarContainer.Touch .TouchInventoryKey.BagKey"),
        nD = fD && "hidden" !== getComputedStyle(fD).visibility ? (0, UD.d)(fD) : null,
        qD = nD && nD.width > 0 && nD.height > 0 ? [{
          left: nD.left,
          top: Math.min(nD.top, nD.bottom - uD),
          right: Math.max(nD.right, nD.left + uD),
          bottom: nD.bottom
        }] : [],
        ID = GD ? (0, sD.G)(jD) : [],
        cD = qD.concat(Array.from(DD.querySelectorAll(yD)).concat(ID).flatMap((DD => {
          const JD = DD.getBoundingClientRect();
          return JD.width > 0 && JD.height > 0 ? [{
            left: JD.left,
            top: JD.top,
            right: JD.right,
            bottom: JD.bottom
          }] : []
        })));
      eD(jD, (GD ? zD : pD)(SD, BD, {
        left: 0,
        top: 0,
        right: hD.innerWidth,
        bottom: hD.innerHeight
      }, cD))
    }
  },
  12225: (DD, JD, FD) => {
    FD.d(JD, {
      b: () => tD,
      e: () => jD,
      i: () => hD
    });
    var kD = FD(66),
      sD = FD(22),
      UD = FD(12192),
      xD = FD(4261),
      dD = FD(12208),
      uD = FD(12201),
      pD = FD(6152);

    function zD(DD) {
      const JD = DD.getBoundingClientRect();
      return JD.width > 0 && JD.height > 0 ? (0, UD.f)(JD) : null
    }

    function jD(DD) {
      if (DD.classList.contains("TouchInventoryKey") && DD.classList.contains("Hidden")) return null;
      const JD = DD.ownerDocument.documentElement.classList,
        FD = DD.classList.contains("ShopKey") ? "HudHide-shop" : DD.classList.contains("BagKey") ? "HudHide-bag" : null;
      return null !== FD && (JD.contains(FD) || JD.contains("HudHide-inventory")) ? null : zD(DD)
    }

    function tD(DD) {
      const JD = zD(DD),
        FD = DD.firstElementChild;
      if (null === JD) return null;
      const {
        x: kD,
        y: sD
      } = (0, UD.c)(JD), xD = FD.offsetWidth / 2, dD = FD.offsetHeight / 2;
      return {
        left: kD - xD,
        top: sD - dD,
        right: kD + xD,
        bottom: sD + dD
      }
    }
    const eD = `.TouchInventoryKey, .TouchSprintKey, ${xD.b}`;

    function yD(DD, JD) {
      const FD = JD.map((JD => {
        const FD = DD.ownerDocument.createElement("div");
        return FD.className = `TouchSlotProbe TouchSlot${JD}`, {
          slot: JD,
          probe: FD
        }
      }));
      DD.append(...FD.map((DD => {
        let {
          probe: JD
        } = DD;
        return JD
      })));
      try {
        const kD = FD.map((DD => {
          let {
            slot: JD,
            probe: FD
          } = DD;
          return {
            slot: JD,
            face: zD(FD)
          }
        }));
        if (kD.every((DD => {
            let {
              face: JD
            } = DD;
            return null === JD
          }))) return null;
        const sD = [...DD.querySelectorAll(":scope > .TouchKeyHit")].filter((DD => DD.classList.contains("BoostKey") || !JD.some((JD => DD.classList.contains(`TouchSlot${JD}`))))).map(tD),
          xD = [...DD.ownerDocument.querySelectorAll(eD)].map(jD);
        return function(DD, JD) {
          const FD = [...JD],
            kD = [],
            sD = [];
          for (const {
              face: dD,
              slot: pD
            }
            of DD) null !== dD && (FD.some((DD => (0, UD.l)(dD, DD, uD.c))) ? sD.push(pD) : (kD.push(pD), FD.push(dD)));
          const xD = [...kD, ...sD];
          return DD.map((DD => {
            let {
              slot: JD,
              face: FD
            } = DD;
            return null === FD ? JD : xD.shift()
          }))
        }(kD, [...sD, ...xD].filter((DD => null !== DD)))
      } finally {
        for (const {
            probe: DD
          }
          of FD) DD.remove()
      }
    }

    function hD(DD, JD) {
      const [FD, UD] = (0, kD.useState)((() => (0, dD.j)(DD)));
      return (0, kD.useLayoutEffect)((() => {
        var FD;
        const kD = JD.current;
        if (!kD) return;
        const uD = (0, dD.j)(DD),
          zD = () => {
            const DD = yD(kD, uD);
            UD((JD => {
              const FD = null !== DD && void 0 !== DD ? DD : JD.length === uD.length ? JD : uD;
              return FD.join() === JD.join() ? JD : FD
            }))
          };
        zD(), window.addEventListener("resize", zD);
        const jD = "undefined" === typeof ResizeObserver ? null : new ResizeObserver(zD);
        null === jD || void 0 === jD || jD.observe(null !== (FD = kD.closest(".BottomRightElements")) && void 0 !== FD ? FD : kD);
        const tD = [(0, sD.j)(xD.e, zD), (0, sD.j)(pD.d, zD), (0, sD.j)(xD.u, zD)];
        return () => {
          window.removeEventListener("resize", zD), null === jD || void 0 === jD || jD.disconnect();
          for (const DD of tD) DD()
        }
      }), [DD, JD]), FD.length === (0, dD.j)(DD).length ? FD : (0, dD.j)(DD)
    }
  },
  12192: (DD, JD, FD) => {
    FD.d(JD, {
      B: () => pD,
      D: () => yD,
      G: () => UD,
      c: () => sD,
      d: () => dD,
      f: () => kD,
      i: () => hD,
      l: () => eD,
      m: () => zD,
      q: () => xD,
      s: () => rD,
      v: () => jD,
      w: () => uD,
      y: () => tD
    });
    const kD = DD => ({
      left: DD.left,
      top: DD.top,
      right: DD.right,
      bottom: DD.bottom
    });

    function sD(DD) {
      return {
        x: (DD.left + DD.right) / 2,
        y: (DD.top + DD.bottom) / 2
      }
    }

    function UD(DD) {
      return 0 === DD.length ? null : DD.reduce(((DD, JD) => ({
        left: Math.min(DD.left, JD.left),
        top: Math.min(DD.top, JD.top),
        right: Math.max(DD.right, JD.right),
        bottom: Math.max(DD.bottom, JD.bottom)
      })))
    }

    function xD(DD, JD) {
      const FD = Math.max(0, (JD - (DD.right - DD.left)) / 2),
        kD = Math.max(0, (JD - (DD.bottom - DD.top)) / 2);
      return {
        left: DD.left - FD,
        top: DD.top - kD,
        right: DD.right + FD,
        bottom: DD.bottom + kD
      }
    }

    function dD(DD, JD) {
      return JD.x >= DD.left && JD.x <= DD.right && JD.y >= DD.top && JD.y <= DD.bottom
    }

    function uD(DD, JD, FD) {
      let kD = null,
        UD = 1 / 0;
      for (const {
          id: sD,
          box: xD
        }
        of JD) {
        const JD = (xD.right - xD.left) * (xD.bottom - xD.top);
        dD(xD, DD) && JD < UD && (UD = JD, kD = sD)
      }
      if (null !== kD) return kD;
      let uD = 1 / 0;
      for (const {
          id: pD,
          box: zD
        }
        of JD) {
        if (!dD(xD(zD, FD), DD)) continue;
        const JD = sD(zD),
          UD = Math.hypot(DD.x - JD.x, DD.y - JD.y);
        UD < uD && (uD = UD, kD = pD)
      }
      return kD
    }

    function pD(DD, JD, FD) {
      return {
        left: FD.left,
        top: FD.top,
        right: DD - FD.right,
        bottom: JD - FD.bottom
      }
    }

    function zD(DD, JD, FD, kD) {
      const sD = (DD, JD, FD) => Math.max(Math.min(JD, 0), Math.min(Math.max(FD, 0), DD));
      return {
        x: sD(JD, kD.left - DD.left, kD.right - DD.right),
        y: sD(FD, kD.top - DD.top, kD.bottom - DD.bottom)
      }
    }

    function jD(DD, JD, FD, kD, sD) {
      const UD = DD.dx * kD + JD,
        xD = DD.dy * sD + FD,
        dD = DD => Math.max(-1, Math.min(1, DD));
      return {
        dx: dD(UD / kD),
        dy: dD(xD / sD)
      }
    }

    function tD(DD, JD, FD, kD) {
      return JD <= 0 || FD <= 0 ? 1 : Math.max(.05, Math.min(1, DD / JD, kD / FD))
    }

    function eD(DD, JD, FD) {
      return Math.min(DD.right, JD.right) - Math.max(DD.left, JD.left) > FD && Math.min(DD.bottom, JD.bottom) - Math.max(DD.top, JD.top) > FD
    }

    function yD(DD, JD) {
      const FD = (DD, JD, FD, kD) => JD - DD > kD - FD ? FD - DD > JD - kD ? kD - JD : FD - DD : DD < FD ? FD - DD : JD > kD ? kD - JD : 0;
      return {
        x: FD(DD.left, DD.right, JD.left, JD.right),
        y: FD(DD.top, DD.bottom, JD.top, JD.bottom)
      }
    }

    function hD(DD, JD, FD) {
      return eD(DD, {
        left: 0,
        top: 0,
        right: JD,
        bottom: FD
      }, 0)
    }

    function rD(DD, JD) {
      let {
        avoid: FD = null,
        bounds: kD = null
      } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {}, sD = 0, UD = 1 / 0;
      return DD.forEach(((DD, xD) => {
        const dD = JD.filter((JD => eD(DD, JD, 0))).length,
          uD = null !== kD && (DD.left < kD.left || DD.top < kD.top || DD.right > kD.right || DD.bottom > kD.bottom),
          pD = dD + (FD && eD(DD, FD, 0) ? 1e3 : 0) + (uD ? 1e6 : 0);
        pD < UD && (sD = xD, UD = pD)
      })), sD
    }
  },
  12188: (DD, JD, FD) => {
    FD.d(JD, {
      C: () => pD,
      E: () => eD,
      G: () => tD,
      J: () => jD,
      d: () => dD,
      f: () => SD,
      j: () => LD,
      l: () => BD,
      p: () => uD,
      s: () => yD,
      w: () => zD,
      x: () => nD,
      y: () => fD
    });
    var kD = FD(12192),
      sD = FD(4203);
    const UD = {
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
        ...Object.fromEntries(sD.A.map((DD => [DD, "menu"])))
      },
      xD = DD => sD.u.filter((JD => UD[JD] === DD)),
      dD = new Set(xD("cluster")),
      uD = new Set(xD("inventory")),
      pD = DD => "inventory" === DD || uD.has(DD),
      zD = DD => {
        const JD = UD[DD];
        return void 0 === JD ? [] : [JD, ...zD(JD)]
      },
      jD = DD => [DD, ...zD(DD)],
      tD = (DD, JD, FD) => "bag" === DD && JD ? FD("inventory") ? ["inventory"] : FD("shop") ? [DD, "shop"] : [DD] : [DD],
      eD = (DD, JD, FD, sD) => {
        const UD = DD => {
          const UD = JD[DD],
            {
              x: xD,
              y: dD
            } = UD && sD(DD) ? (0, kD.D)(UD, FD) : {
              x: 0,
              y: 0
            };
          return UD && {
            left: UD.left + xD,
            top: UD.top + dD,
            right: UD.right + xD,
            bottom: UD.bottom + dD
          }
        };
        return DD.flatMap((DD => {
          const xD = JD[DD];
          if ("inventory" !== DD || !xD || xD.right - xD.left <= FD.right - FD.left && xD.bottom - xD.top <= FD.bottom - FD.top) return [DD];
          const [dD, uD] = [UD("shop"), UD("bag")];
          return dD && uD && !(0, kD.l)(dD, uD, 0) ? ["shop", "bag"].filter(sD) : [DD]
        }))
      },
      yD = new Map([
        ["cluster", dD],
        ["inventory", uD]
      ]),
      hD = ["cluster"],
      rD = [...hD, ...sD.u.filter((DD => !hD.includes(DD) && !UD[DD]))],
      GD = DD => [DD, ...xD(DD).flatMap(GD)],
      BD = rD.flatMap(GD).map((DD => ({
        id: DD,
        label: `hudLayout:${DD}`,
        ...sD.r[DD],
        parent: UD[DD]
      }))),
      LD = Object.fromEntries(BD.map((DD => [DD.id, DD]))),
      SD = "data-hud-el";

    function fD(DD, JD, FD, kD) {
      const sD = FD(function(DD, JD) {
          return "attack" !== DD || JD ? LD[DD].label : "hudLayout:attackContext"
        }(DD, JD)),
        UD = kD[DD];
      return UD ? FD("hudLayout:slotWithKey", {
        slot: sD,
        key: UD
      }) : sD
    }

    function nD(DD, JD, FD, kD) {
      return DD.map((DD => fD(DD, JD, FD, kD))).join(", ")
    }
  },
  12208: (DD, JD, FD) => {
    FD.d(JD, {
      b: () => uD,
      e: () => xD,
      h: () => UD,
      j: () => dD,
      k: () => eD,
      n: () => zD,
      p: () => tD,
      s: () => jD,
      u: () => pD
    });
    var kD = FD(1331),
      sD = FD(4203);
    const UD = ["J", "C", "A", "P", "U", "X", "G", "Z", "D"],
      xD = {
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

    function dD(DD) {
      return DD ? ["X"] : ["P", "X"]
    }
    const uD = Object.freeze({
      faces: null,
      names: Object.freeze({}),
      shop: !0,
      bag: !0,
      sprint: !0,
      items: null,
      legacyRow: kD.b ? null : Object.freeze({
        rowIcons: sD.A,
        pinnedIcons: Object.freeze({
          rightOfCamera: null,
          leftEnd: null
        })
      })
    });

    function pD(DD) {
      let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      const FD = DD.querySelector(".InGameUi .TouchComponentsButtons");
      if (!FD) return uD;
      const kD = {},
        sD = {};
      for (const uD of UD) {
        const DD = FD.querySelector(`.TouchSlot${uD} > .TouchKey`);
        if (DD) {
          var xD, dD;
          kD[uD] = DD.cloneNode(!0);
          const JD = (null !== (xD = null === (dD = DD.querySelector(".TouchKeyLabel")) || void 0 === dD ? void 0 : dD.textContent) && void 0 !== xD ? xD : "").split(/\s+/).filter((DD => !/[\d\xd7]/.test(DD))).join(" ");
          JD && (sD[uD] = JD)
        }
      }
      const pD = JD => {
          const FD = DD.querySelector(`.InGameUi ${JD}`);
          return null !== FD && !FD.classList.contains("Hidden")
        },
        zD = [...DD.querySelectorAll(".InGameUi .HotBarContainer.Touch .HotBarGameItemsContainer .InvenItem")].map((DD => DD.cloneNode(!0)));
      return {
        faces: Object.keys(kD).length > 0 ? kD : null,
        names: sD,
        shop: pD(".TouchInventoryKey.ShopKey"),
        bag: pD(".TouchInventoryKey.BagKey"),
        sprint: pD(".TouchSprintHit"),
        items: zD.length > 0 ? zD : null,
        legacyRow: JD
      }
    }

    function zD(DD, JD) {
      const {
        faces: FD
      } = DD;
      return null === FD || UD.some((DD => xD[DD] === JD && void 0 !== FD[DD]))
    }

    function jD(DD, JD) {
      const FD = {};
      for (const kD of [...dD(JD), "G"]) {
        const JD = DD.names[kD];
        JD && (FD[xD[kD]] = JD)
      }
      return FD
    }

    function tD(DD, JD) {
      const {
        faces: FD
      } = DD;
      if (null === FD) return [];
      const kD = new Set(Object.keys(FD).map((DD => xD[DD])));
      return dD(JD).filter((DD => !kD.has(xD[DD])))
    }

    function eD(DD, JD) {
      DD.replaceChildren(...[...JD.childNodes].map((DD => DD.cloneNode(!0))))
    }
  },
  12201: (DD, JD, FD) => {
    FD.d(JD, {
      c: () => dD,
      d: () => zD
    });
    var kD = FD(12192),
      sD = FD(12188),
      UD = FD(4203),
      xD = FD(4252);
    const dD = 2,
      uD = new Set(["effects"]),
      pD = (DD, JD, FD) => {
        const kD = (0, sD.w)(JD).includes(DD) ? DD : (0, sD.w)(DD).includes(JD) ? JD : null;
        if (null === kD || "joystick" === kD || "chat" === kD) return !1;
        const dD = kD === DD ? JD : DD;
        if ("menu" === kD) return (0, xD.D)(dD, FD.hudElements[dD]);
        if ("hotbar" !== kD || !(0, sD.C)(dD)) return !0;
        if ((0, UD.E)(FD.hudElements[dD]) || (0, UD.E)(FD.hudElements.inventory)) return !1;
        return !(FD.hudLocked.includes(dD) || FD.hudLocked.includes("inventory")) || (0, UD.D)(FD.hudElements.hotbar)
      };

    function zD(DD, JD, FD) {
      let zD = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const jD = DD => (0, sD.J)(DD).some((DD => (0, UD.p)(FD.hudElements, DD) || (0, xD.A)(DD, FD, zD)));
      if (jD(DD) || uD.has(DD)) return [];
      const tD = DD => {
          var JD, kD;
          return "shop" === DD && 1 !== (null !== (JD = null === (kD = FD.hudElements.bag) || void 0 === kD ? void 0 : kD[2]) && void 0 !== JD ? JD : 1) || (0, sD.J)(DD).some((DD => void 0 !== FD.hudElements[DD]))
        },
        eD = sD.s.get(DD),
        yD = JD.filter((JD => {
          let {
            id: FD
          } = JD;
          return eD ? eD.has(FD) && !jD(FD) : FD === DD
        })),
        hD = new Set;
      for (const sD of JD) sD.id === DD || null !== eD && void 0 !== eD && eD.has(sD.id) || hD.has(sD.id) || jD(sD.id) || uD.has(sD.id) || yD.some((DD => {
        let {
          id: JD,
          box: UD
        } = DD;
        return !pD(JD, sD.id, FD) && (tD(JD) || tD(sD.id)) && (0, kD.l)(UD, sD.box, dD)
      })) && hD.add(sD.id);
      return [...hD]
    }
  },
  9577: (DD, JD, FD) => {
    FD.d(JD, {
      d: () => UD,
      h: () => jD
    });
    var kD = FD(66);
    const sD = "data-tab-swipe-ignore",
      UD = {
        [sD]: ""
      },
      xD = 60,
      dD = 2.5,
      uD = 700,
      pD = 24,
      zD = `input, textarea, select, [contenteditable], [${sD}]`;

    function jD(DD, JD, FD) {
      const sD = (0, kD.useRef)(FD);
      sD.current = FD, (0, kD.useEffect)((() => {
        const FD = DD.current;
        if (!JD || null === FD) return;
        let kD = null;
        const UD = DD => {
            kD = null;
            const JD = DD.touches[0];
            1 !== DD.touches.length || !(DD.target instanceof Element) || JD.clientX < pD || JD.clientX > window.innerWidth - pD || null !== DD.target.closest(zD) || (kD = {
              x: JD.clientX,
              y: JD.clientY,
              time: DD.timeStamp,
              target: DD.target
            })
          },
          jD = DD => {
            const JD = kD;
            if (kD = null, null === JD || DD.touches.length > 0 || DD.timeStamp - JD.time > uD) return;
            const UD = DD.changedTouches[0],
              pD = UD.clientX - JD.x,
              zD = UD.clientY - JD.y;
            Math.abs(pD) >= xD && Math.abs(pD) >= dD * Math.abs(zD) && ! function(DD, JD) {
              for (let FD = DD; null !== FD && FD !== JD; FD = FD.parentElement)
                if (FD.scrollWidth > FD.clientWidth + 1) {
                  const DD = getComputedStyle(FD).overflowX;
                  if ("auto" === DD || "scroll" === DD) return !0
                } return !1
            }(JD.target, FD) && sD.current(pD < 0 ? 1 : -1)
          },
          tD = () => {
            kD = null
          };
        return FD.addEventListener("touchstart", UD, {
          passive: !0
        }), FD.addEventListener("touchend", jD, {
          passive: !0
        }), FD.addEventListener("touchcancel", tD, {
          passive: !0
        }), () => {
          FD.removeEventListener("touchstart", UD), FD.removeEventListener("touchend", jD), FD.removeEventListener("touchcancel", tD)
        }
      }), [DD, JD])
    }
  },
  11854: (DD, JD, FD) => {
    FD.d(JD, {
      d: () => sD,
      g: () => kD
    });
    const kD = "controllerOpenKeyboard",
      sD = "controllerKeyboardVisible"
  },
  12006: (DD, JD, FD) => {
    FD.d(JD, {
      c: () => GD,
      g: () => fD,
      k: () => SD,
      m: () => LD,
      o: () => nD,
      s: () => qD
    });
    var kD = FD(424),
      sD = FD(66),
      UD = FD(1855),
      xD = FD(1447),
      dD = FD(22),
      uD = FD(27),
      pD = FD(11999);
    const zD = "quickChatPhrases",
      jD = "quickChatCustomPhrasesChanged",
      tD = {
        "quickChat:gg": "gg",
        "quickChat:hi": "hi",
        "quickChat:thanks": "thanks",
        "quickChat:gl": "gl",
        "quickChat:brb": "brb",
        "quickChat:yes": "yes",
        "quickChat:no": "no",
        "quickChat:help": "help"
      },
      eD = DD => {
        if ("string" !== typeof DD) return null;
        const JD = DD.trim().slice(0, kD.fd).trim();
        return "" === JD || JD.startsWith("/") ? null : JD
      },
      yD = DD => {
        const JD = {};
        if (!Array.isArray(DD)) return JD;
        for (const FD of DD) {
          if (!Array.isArray(FD)) continue;
          const DD = pD.g.find((DD => tD[DD] === FD[0])),
            kD = eD(FD[1]);
          void 0 !== DD && null !== kD && (JD[DD] = kD)
        }
        return JD
      };
    let hD = yD(uD.h.getItem(zD));
    const rD = () => {
      hD = yD(uD.h.getItem(zD))
    };
    "undefined" !== typeof window && window.addEventListener("storage", (DD => {
      DD.key !== uD.h.userKeyToStorageKey(zD) && null !== DD.key || (rD(), dD.h.zj(jD, hD))
    }));
    const GD = () => hD,
      BD = DD => {
        hD = DD;
        const JD = (DD => pD.g.flatMap((JD => {
          const FD = DD[JD];
          return void 0 === FD ? [] : [
            [tD[JD], FD]
          ]
        })))(DD);
        0 === JD.length ? uD.h.removeItem(zD) : uD.h.setItem(zD, JD), dD.h.zj(jD, DD)
      },
      LD = (DD, JD, FD) => {
        const kD = eD(JD),
          sD = {
            ...hD
          };
        null === kD || kD === FD ? delete sD[DD] : sD[DD] = kD, sD[DD] !== hD[DD] && BD(sD)
      },
      SD = DD => {
        if (void 0 !== hD[DD]) {
          const JD = {
            ...hD
          };
          delete JD[DD], BD(JD)
        }
      },
      fD = () => {
        Object.keys(hD).length > 0 && BD({})
      },
      nD = () => (0, UD.i)(jD, hD),
      qD = () => {
        const {
          t: DD
        } = (0, xD.I)(), JD = nD();
        return (0, sD.useMemo)((() => pD.g.map((FD => {
          var kD;
          return null !== (kD = JD[FD]) && void 0 !== kD ? kD : DD(FD)
        }))), [DD, JD])
      }
  },
  11999: (DD, JD, FD) => {
    FD.d(JD, {
      c: () => UD,
      g: () => kD,
      k: () => sD
    });
    const kD = ["quickChat:gg", "quickChat:hi", "quickChat:thanks", "quickChat:gl", "quickChat:brb", "quickChat:yes", "quickChat:no", "quickChat:help"];
    const sD = new class {
        constructor() {
          this.lastSendMs = -1 / 0
        }
        claim(DD) {
          return !(DD - this.lastSendMs < 2e3) && (this.lastSendMs = DD, !0)
        }
        nextClaimMs() {
          return this.lastSendMs + 2e3
        }
      },
      UD = (DD, JD, FD) => {
        if (!DD.startsWith("/")) return [];
        const kD = [];
        for (let sD = JD.length - 1; sD >= 0 && kD.length < FD; sD--) {
          const FD = JD[sD].trim();
          FD.startsWith(DD) && FD !== DD && !kD.includes(FD) && kD.push(FD)
        }
        return kD
      }
  },
  12164: (DD, JD, FD) => {
    FD.d(JD, {
      d: () => dD,
      f: () => uD
    });
    var kD = FD(18),
      sD = FD(1725),
      UD = FD(105);
    const xD = {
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

    function dD() {
      return (0, UD.isMobile)() && "function" === typeof navigator.vibrate
    }
    const uD = new class {
      constructor(DD) {
        this.deps = DD, this.lastAt = new Map, this.lastAnyAt = -1 / 0, this.playingUntil = -1 / 0, this.playingPriority = 0
      }
      play(DD, JD) {
        var FD;
        if (!this.deps.enabled()) return;
        const kD = xD[DD],
          sD = null !== JD && void 0 !== JD ? JD : kD.pattern;
        if (null === sD) return void console.warn("No vibration pattern for", DD);
        const UD = this.deps.now();
        UD - this.lastAnyAt < 40 && kD.priority < this.playingPriority || UD - (null !== (FD = this.lastAt.get(DD)) && void 0 !== FD ? FD : -1 / 0) < kD.minGapMs || UD < this.playingUntil && kD.priority < this.playingPriority || (this.lastAt.set(DD, UD), this.lastAnyAt = UD, this.playingUntil = UD + sD.reduce(((DD, JD) => DD + JD), 0), this.playingPriority = kD.priority, this.deps.vibrate(sD))
      }
    }({
      vibrate: DD => {
        navigator.vibrate([...DD])
      },
      now: () => performance.now(),
      enabled: () => dD() && kD.e.get("isTouchScreen") && kD.e.get("clientEscMenuOptions").vibration && !(0, sD.h)()
    })
  },
  12067: (DD, JD, FD) => {
    FD.d(JD, {
      c: () => UD,
      e: () => sD
    });
    let kD = null;

    function sD() {
      kD = performance.now()
    }

    function UD() {
      return kD
    }
  },
  12156: (DD, JD, FD) => {
    FD.d(JD, {
      d: () => sD,
      f: () => xD,
      g: () => dD,
      k: () => uD
    });
    var kD = FD(22);
    const sD = "touchSprintChanged";
    let UD = !0;

    function xD() {
      return UD
    }

    function dD(DD) {
      DD !== UD && (UD = DD, kD.h.zj(sD, DD))
    }

    function uD(DD, JD) {
      return null !== DD && null !== JD && DD > JD
    }
  },
  11994: (DD, JD, FD) => {
    function kD(DD, JD) {
      return !DD.hidden && (JD || !DD.isRewardedAd)
    }

    function sD(DD) {
      return "object" === typeof DD ? DD.option : DD
    }

    function UD(DD, JD) {
      var FD;
      if ("dropdown" === (null === (FD = DD.userInput) || void 0 === FD ? void 0 : FD.type) && "object" === typeof DD.userInput.dropdownOptions[0]) {
        for (const FD of DD.userInput.dropdownOptions)
          if (sD(FD) === JD) return "object" === typeof FD ? FD.cost : DD.cost;
        console.error("Didn't find matching option for dropdown item. Item:", DD, "input:", JD)
      }
      return DD.cost
    }

    function xD(DD, JD, FD) {
      var kD;
      const sD = null !== (kD = FD.excludedPlayers) && void 0 !== kD ? kD : [JD];
      return DD.filter((DD => !sD.includes(DD)))
    }
    FD.d(JD, {
      d: () => UD,
      h: () => sD,
      k: () => xD,
      n: () => kD
    })
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);