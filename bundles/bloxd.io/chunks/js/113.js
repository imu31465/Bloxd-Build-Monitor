export const id = 113;
export const ids = [113];
export const modules = {
  13146: (UU, jU, eU) => {
    eU.d(jU, {
      e: () => wU,
      h: () => TU,
      j: () => lU,
      k: () => qU
    });
    var nU = eU(13112),
      FU = eU(4478);
    const OU = [{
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
      pU = ".HotBarContainer.Touch .TouchInventoryKeys";

    function KU(UU) {
      return OU.find((jU => UU.matches(jU.key)))
    }

    function TU(UU) {
      var jU, eU;
      return null !== (jU = null === (eU = KU(UU)) || void 0 === eU ? void 0 : eU.id) && void 0 !== jU ? jU : null
    }

    function wU(UU) {
      const jU = UU.getBoundingClientRect(),
        eU = function(UU) {
          var jU;
          const eU = KU(UU),
            nU = null === (jU = UU.parentElement) || void 0 === jU ? void 0 : jU.style;
          return eU && nU ? {
            x: parseFloat(nU.getPropertyValue(eU.x)) || 0,
            y: parseFloat(nU.getPropertyValue(eU.y)) || 0
          } : {
            x: 0,
            y: 0
          }
        }(UU);
      return {
        left: jU.left - eU.x,
        top: jU.top - eU.y,
        right: jU.right - eU.x,
        bottom: jU.bottom - eU.y,
        width: jU.width,
        height: jU.height,
        move: eU
      }
    }

    function qU(UU, jU) {
      return UU.classList.contains((0, FU.L)(jU))
    }

    function uU(UU, jU) {
      return ["hotbar", "inventory", jU].some((jU => UU.classList.contains((0, FU.L)(jU)) || "" !== UU.style.getPropertyValue((0, FU.S)(jU))))
    }

    function AU(UU) {
      return Math.abs(UU) < 1 ? 0 : Math.round(UU)
    }

    function lU(UU) {
      let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : function(UU) {
        var jU;
        const eU = UU.defaultView;
        if (!eU || !UU.body) return null;
        let nU = JU.get(UU);
        null !== (jU = nU) && void 0 !== jU && jU.isConnected || (nU = UU.createElement("div"), nU.setAttribute("aria-hidden", "true"), nU.style.cssText = "position: fixed; inset: var(--hud-inset-top) var(--hud-inset-right) var(--hud-inset-bottom) var(--hud-inset-left); visibility: hidden; pointer-events: none", UU.body.appendChild(nU), JU.set(UU, nU));
        const FU = nU.getBoundingClientRect();
        if (FU.width <= 0 || FU.height <= 0) return null;
        return {
          top: FU.top,
          right: eU.innerWidth - FU.right,
          bottom: eU.innerHeight - FU.bottom,
          left: FU.left
        }
      }(UU);
      const eU = UU.querySelector(pU),
        FU = UU.defaultView;
      if (!eU || !FU || null === jU || eU.classList.contains("InventoryOpen") || eU.closest(".TouchInventoryOpen") || eU.querySelector("[data-pressing]")) return;
      const KU = (0, nU.Q)(FU.innerWidth, FU.innerHeight, jU),
        TU = OU.map((jU => {
          var nU;
          const FU = eU.querySelector(jU.key),
            OU = FU ? wU(FU) : null;
          return {
            vars: jU,
            was: null !== (nU = null === OU || void 0 === OU ? void 0 : OU.move) && void 0 !== nU ? nU : {
              x: 0,
              y: 0
            },
            box: OU && OU.width > 0 && OU.height > 0 ? OU : null,
            placed: uU(UU.documentElement, jU.id),
            ownMove: qU(UU.documentElement, jU.id)
          }
        })),
        [lU, WU] = TU,
        aU = lU.box && WU.box && !lU.ownMove && !WU.ownMove && (lU.placed || WU.placed) && lU.box.left < WU.box.right && WU.box.left < lU.box.right ? (0, nU.Y)([lU.box, WU.box]) : null;
      for (const {
          vars: OU,
          was: pU,
          box: wU,
          placed: qU
        }
        of TU) {
        let UU = {
          x: 0,
          y: 0
        };
        if (qU && !wU) continue;
        const jU = null !== aU && void 0 !== aU ? aU : qU ? wU : null;
        if (jU) {
          const eU = (0, nU.U)(jU, KU);
          UU = {
            x: AU(eU.x),
            y: AU(eU.y)
          }
        }
        UU.x === pU.x && UU.y === pU.y || (0 === UU.x && 0 === UU.y ? (eU.style.removeProperty(OU.x), eU.style.removeProperty(OU.y), OU.on && eU.style.removeProperty(OU.on)) : (eU.style.setProperty(OU.x, `${UU.x}px`), eU.style.setProperty(OU.y, `${UU.y}px`), OU.on && eU.style.setProperty(OU.on, "1")))
      }
    }
    const JU = new WeakMap
  },
  13140: (UU, jU, eU) => {
    eU.d(jU, {
      A: () => lU,
      C: () => wU,
      G: () => JU,
      I: () => LU,
      K: () => SU,
      O: () => qU,
      c: () => FU,
      g: () => OU,
      k: () => aU,
      n: () => KU,
      o: () => pU,
      r: () => HU,
      s: () => uU,
      u: () => RU,
      w: () => TU,
      x: () => tU,
      z: () => WU
    });
    var nU = eU(13142);
    const FU = 6,
      OU = 4,
      pU = ["HudMove-inventory", "HudLocked-inventory"],
      KU = ["HudMove-inventory", "HudMove-shop", "HudMove-bag"];

    function TU(UU) {
      return UU.contains("TouchHotbar") && !UU.contains("TouchHotbarKeysAbove") && !pU.some((jU => UU.contains(jU)))
    }

    function wU(UU) {
      let {
        left: jU,
        right: eU,
        height: nU,
        rowTop: pU,
        besideBottom: KU,
        obstacles: TU
      } = UU;
      const wU = TU.filter((UU => UU.left < eU + FU && UU.right > jU - FU));
      let qU = KU;
      for (let FU = 0; FU <= wU.length; FU++) {
        const UU = wU.filter((UU => UU.top < qU + OU && UU.bottom > qU - nU - OU));
        if (0 === UU.length) break;
        qU = Math.min(...UU.map((UU => UU.top))) - OU
      }
      return qU === KU ? null : Math.ceil(pU - qU)
    }

    function qU(UU) {
      let {
        start: jU,
        end: eU,
        width: nU,
        zoneRight: OU
      } = UU;
      const pU = Math.max(0, Math.floor(eU - jU - nU));
      return null === OU ? 0 : Math.min(pU, Math.max(0, Math.ceil(OU + FU - jU)))
    }

    function uU(UU) {
      var jU;
      const eU = UU.querySelector(".JoystickZone"),
        nU = null === eU || void 0 === eU ? void 0 : eU.getBoundingClientRect();
      if (!eU || !nU || 0 === nU.width) return null;
      const FU = null === (jU = eU.parentElement) || void 0 === jU ? void 0 : jU.getBoundingClientRect();
      return FU && FU.width > 0 ? Math.min(nU.right, FU.left + FU.width * AU) : nU.right
    }
    const AU = .35;

    function lU(UU) {
      return Array.from(UU.children).filter((UU => !UU.classList.contains("HotBarRow")))
    }

    function JU(UU, jU, eU, nU) {
      let FU = UU;
      for (let OU = 0; OU < jU.length; OU++) {
        const UU = eU(FU),
          OU = jU.filter((jU => jU.left < UU.right && jU.right > UU.left && jU.top < UU.bottom && jU.bottom > UU.top));
        if (0 === OU.length) break;
        FU = nU(Math.min(...OU.map((UU => UU.top))))
      }
      return FU
    }

    function WU(UU) {
      return function(UU) {
        const jU = [],
          eU = (UU, nU) => {
            const FU = UU.getBoundingClientRect();
            if (FU.width > 0 && FU.height > 0) jU.push(UU);
            else if (nU < 2)
              for (const jU of Array.from(UU.children)) eU(jU, nU + 1)
          };
        for (const nU of UU) eU(nU, 0);
        return jU
      }(lU(UU).flatMap((UU => UU.classList.contains("AuraBarWrapper") ? [] : UU.classList.contains("BottomScreenStatBarList") ? Array.from(UU.children) : [UU]))).filter((UU => !UU.matches(aU)))
    }
    const aU = "[data-over-keys]",
      zU = 8;

    function fU(UU, jU, eU) {
      const nU = (UU.top + UU.bottom) / 2;
      let FU = UU.bottom;
      for (let pU = 0; pU <= jU.length; pU++) {
        const eU = FU - (UU.bottom - UU.top),
          OU = jU.filter((jU => jU.left < UU.right && jU.right > UU.left && jU.top < FU + zU && jU.bottom > eU));
        if (0 === OU.length) break;
        const pU = OU.reduce(((UU, jU) => jU.top < UU.top ? jU : UU));
        if (pU.top < nU && pU.bottom < UU.bottom) return 0;
        FU = pU.top - zU
      }
      const OU = Math.ceil(UU.bottom - FU);
      return UU.top - OU < eU ? 0 : OU
    }

    function tU(UU) {
      const jU = UU.querySelector(".BottomMiddleElements"),
        eU = jU ? Array.from(jU.querySelectorAll(aU)) : [];
      if (0 === eU.length || UU.querySelector(".HotBarContainer.Touch .TouchInventoryKey[data-pressing]")) return;
      const FU = Array.from(UU.querySelectorAll(".HotBarContainer.Touch .TouchInventoryKey")).map(nU.f).filter((UU => null !== UU));
      for (const nU of eU) {
        const UU = nU.getBoundingClientRect(),
          jU = parseFloat(nU.style.getPropertyValue("--over-keys-lift")) || 0,
          eU = UU.width > 0 ? fU({
            left: UU.left,
            top: UU.top + jU,
            right: UU.right,
            bottom: UU.bottom + jU
          }, FU, 0) : 0;
        eU !== jU && (0 === eU ? nU.style.removeProperty("--over-keys-lift") : nU.style.setProperty("--over-keys-lift", `${eU}px`))
      }
    }

    function HU(UU, jU) {
      var eU;
      const nU = null === (eU = UU.querySelector(":scope > .AuraBarWrapper")) || void 0 === eU ? void 0 : eU.getBoundingClientRect();
      return (nU && nU.height > 0 ? nU.top : jU) - OU
    }
    const DU = ".BottomScreenMessage, [data-passing-over-row]";

    function RU(UU, jU, eU, nU, FU) {
      const OU = UU => UU.map((UU => UU.getBoundingClientRect())),
        pU = wU({
          ...eU,
          obstacles: OU(eU.obstacles.filter((UU => !UU.matches(DU))))
        }),
        KU = jU.ownerDocument.defaultView,
        TU = `${null===KU||void 0===KU?void 0:KU.innerWidth}x${null===KU||void 0===KU?void 0:KU.innerHeight}:${nU}:${Math.round(eU.rowTop)}`,
        qU = UU.get(jU),
        uU = (null === qU || void 0 === qU ? void 0 : qU.at) === TU ? (AU = qU.rise, lU = pU, null === AU ? lU : null === lU ? AU : Math.max(AU, lU)) : pU;
      var AU, lU;
      const JU = wU({
        ...eU,
        besideBottom: null === uU ? eU.besideBottom : eU.rowTop - uU,
        obstacles: OU(eU.obstacles)
      });
      return FU && UU.set(jU, {
        at: TU,
        rise: uU
      }), null !== JU && void 0 !== JU ? JU : uU
    }

    function LU(UU, jU, eU, nU) {
      var FU;
      return (null === jU || void 0 === jU ? void 0 : jU.shift) !== eU.shift && UU.style.setProperty(nU.shift, `${eU.shift}px`), (null === jU || void 0 === jU ? void 0 : jU.rise) !== eU.rise && SU(UU, nU.riseClass, nU.rise, eU.rise), (null !== (FU = null === jU || void 0 === jU ? void 0 : jU.shift) && void 0 !== FU ? FU : 0) !== eU.shift
    }

    function SU(UU, jU, eU, nU) {
      UU.classList.toggle(jU, null !== nU), null === nU ? UU.style.removeProperty(eU) : UU.style.setProperty(eU, `${nU}px`)
    }
  },
  13133: (UU, jU, eU) => {
    eU.d(jU, {
      d: () => uU
    });
    var nU = eU(13140),
      FU = eU(4478),
      OU = eU(1466),
      pU = eU(13146);
    const KU = new WeakMap,
      TU = new WeakMap,
      wU = new WeakMap,
      qU = 1.9;

    function uU(UU) {
      AU(UU) && AU(UU)
    }

    function AU(UU) {
      var jU, eU, uU;
      const AU = UU.documentElement,
        lU = AU.classList;
      if (!lU.contains("TouchHotbar") || !lU.contains("TouchHotbarKeysAbove") || nU.o.some((UU => lU.contains(UU))) || !1 !== (null === (jU = UU.defaultView) || void 0 === jU || null === (eU = jU.matchMedia) || void 0 === eU ? void 0 : eU.call(jU, OU.g).matches)) return !1;
      const JU = UU.querySelector(".HotBarContainer.Touch.KeysAbove .TouchInventoryKeys"),
        WU = null === JU || void 0 === JU ? void 0 : JU.closest(".BottomMiddleElements"),
        aU = null === JU || void 0 === JU ? void 0 : JU.parentElement,
        zU = null === aU || void 0 === aU ? void 0 : aU.querySelector(".HotBarGameItemsContainer");
      if (!JU || !WU || !aU || !zU || WU.classList.contains("TouchInventoryOpen") || JU.querySelector("[data-pressing]")) return !1;
      const fU = function(UU, jU) {
          const eU = UU.getBoundingClientRect();
          if (0 === eU.width) return null;
          const nU = [eU, ...Array.from(UU.children).filter((UU => {
            const eU = (0, pU.h)(UU);
            return null !== eU && !(0, pU.k)(jU, eU)
          })).map((UU => (0, pU.e)(UU))).filter((UU => UU.width > 0))];
          return {
            left: Math.min(...nU.map((UU => UU.left))),
            top: Math.min(...nU.map((UU => UU.top))),
            right: Math.max(...nU.map((UU => UU.right))),
            bottom: Math.max(...nU.map((UU => UU.bottom)))
          }
        }(JU, AU),
        tU = TU.get(WU),
        HU = {
          shift: 0,
          rise: null
        };
      let DU = 0;
      if (fU) {
        var RU;
        const jU = zU.getBoundingClientRect(),
          eU = fU.right - fU.left,
          OU = fU.bottom - fU.top;
        HU.shift = (0, nU.O)({
          start: jU.left,
          end: jU.right,
          width: eU,
          zoneRight: (0, nU.s)(UU)
        });
        const TU = aU.getBoundingClientRect().top,
          wU = (0, nU.r)(WU, TU),
          uU = (0, nU.z)(WU).filter((UU => !UU.classList.contains("BottomScreenMessage"))),
          lU = jU.left + HU.shift;
        if (HU.rise = (0, nU.u)(KU, WU, {
            left: lU,
            right: lU + eU,
            height: OU,
            rowTop: TU,
            besideBottom: wU,
            obstacles: uU
          }, `${Math.round(jU.left)}+${HU.shift}:${Math.round(eU)}x${Math.round(OU)}`, (null !== (RU = null === tU || void 0 === tU ? void 0 : tU.shift) && void 0 !== RU ? RU : 0) === HU.shift), (0, pU.k)(AU, "shop") || (0, pU.k)(AU, "bag")) {
          const jU = qU * (0, FU.$)(UU),
            eU = null !== HU.rise ? TU - HU.rise : TU - nU.g - (JU.classList.contains("NoAuraBar") ? 0 : jU);
          DU = Math.round(TU - nU.g - jU - eU)
        }
      }
      return TU.set(WU, HU), (null !== (uU = wU.get(WU)) && void 0 !== uU ? uU : 0) !== DU && (0 === DU ? WU.style.removeProperty("--touch-keys-above-moved-drop") : WU.style.setProperty("--touch-keys-above-moved-drop", `${DU}px`), wU.set(WU, DU)), (0, nU.I)(WU, tU, HU, {
        shift: "--touch-keys-above-shift",
        riseClass: "KeysAboveUp",
        rise: "--touch-keys-above-rise"
      })
    }
  },
  13155: (UU, jU, eU) => {
    eU.d(jU, {
      e: () => RU
    });
    var nU = eU(13112),
      FU = eU(13142),
      OU = eU(1466),
      pU = eU(13140),
      KU = eU(13146);
    const TU = 6;
    var wU = eU(13133);
    const qU = 8,
      uU = 10,
      AU = 6.5;

    function lU(UU) {
      var jU, eU, nU, OU;
      const KU = UU.querySelector(".BottomMiddleElements"),
        TU = null === KU || void 0 === KU || null === (jU = KU.querySelector(".HotBarContainer.Touch .HotBarGameItemsContainer")) || void 0 === jU ? void 0 : jU.getBoundingClientRect();
      if (!KU || !TU || 0 === TU.width || KU.classList.contains("TouchInventoryOpen")) return;
      const wU = null === (eU = KU.querySelector(":scope > .AuraBarWrapper")) || void 0 === eU ? void 0 : eU.getBoundingClientRect(),
        lU = parseFloat(null !== (nU = null === (OU = UU.defaultView) || void 0 === OU ? void 0 : OU.getComputedStyle(UU.documentElement).fontSize) && void 0 !== nU ? nU : "") || 16,
        JU = [...(0, pU.z)(KU), ...Array.from(KU.querySelectorAll(pU.k)), ...Array.from(KU.querySelectorAll(".HotBarContainer.Touch .TouchInventoryKey"))].map((UU => UU.classList.contains("TouchInventoryKey") ? (0, FU.f)(UU) : UU.getBoundingClientRect())).filter((UU => null !== UU && UU.right > UU.left && UU.bottom > UU.top)),
        WU = wU && wU.height > 0 ? null : function(UU) {
          let {
            slotsLeft: jU,
            slotsRight: eU,
            slotsTop: nU,
            reach: FU,
            minRoom: OU,
            boxes: pU
          } = UU, KU = eU + qU;
          for (const wU of pU) wU.left < eU && wU.right > jU && wU.top < nU && wU.bottom > nU - FU && (KU = Math.min(KU, wU.left));
          const TU = Math.floor(KU - qU - jU);
          return TU >= OU ? TU : null
        }({
          slotsLeft: TU.left,
          slotsRight: TU.right,
          slotsTop: TU.top,
          reach: AU * lU,
          minRoom: uU * lU,
          boxes: JU
        }),
        aU = null === WU ? "" : `${WU}px`;
      KU.style.getPropertyValue("--selected-name-room") !== aU && (0, pU.K)(KU, "NameOverSlots", "--selected-name-room", WU)
    }
    var JU = eU(13161);

    function WU(UU) {
      var jU, eU, nU, FU;
      let OU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : jU => (0, pU.C)({
        ...UU,
        ...jU
      });
      if (UU.shopMoved) return {
        overSlots: !0,
        shift: (0, pU.O)({
          start: UU.slotsLeft,
          end: UU.slotsRight,
          width: UU.width,
          zoneRight: UU.zoneRight
        }),
        rise: null
      };
      const KU = null !== (jU = UU.endLift) && void 0 !== jU ? jU : 0,
        TU = Math.min(null !== (eU = UU.roomWidth) && void 0 !== eU ? eU : UU.width, UU.width),
        wU = Math.min(null !== (nU = UU.roomHeight) && void 0 !== nU ? nU : UU.height, UU.height),
        qU = KU > 0 || TU !== UU.width || wU !== UU.height,
        uU = {
          left: UU.endRight - TU,
          right: UU.endRight,
          height: wU,
          besideBottom: UU.endBottom,
          judge: qU
        },
        AU = function(UU, jU, eU, nU) {
          const FU = pU.c;
          return fU(UU, jU, eU, nU, UU.touchKeys, FU, (UU => ({
            left: jU.left - FU,
            top: UU - jU.height - FU,
            right: jU.right + FU,
            bottom: UU + FU
          })))
        }(UU, uU, OU(uU), OU);
      if (!qU) return {
        overSlots: !1,
        shift: 0,
        rise: aU(UU, zU(UU, uU, AU, OU))
      };
      const lU = UU.endBottom - KU,
        JU = null === AU ? lU : Math.min(lU, UU.rowTop - AU),
        WU = {
          left: UU.endRight - UU.width,
          right: UU.endRight,
          height: UU.height,
          besideBottom: JU
        },
        tU = JU === lU ? OU(WU) : null !== (FU = OU(WU)) && void 0 !== FU ? FU : Math.ceil(UU.rowTop - JU);
      return {
        overSlots: !1,
        shift: 0,
        rise: aU(UU, zU(UU, WU, tU, OU))
      }
    }

    function aU(UU, jU) {
      return null === jU ? null : Math.min(jU, Math.max(0, Math.floor(UU.rowTop - UU.height)))
    }

    function zU(UU, jU, eU, nU) {
      var FU;
      const OU = jU.right - Math.max(UU.width, tU);
      return fU(UU, jU, eU, nU, null !== (FU = UU.keyFaces) && void 0 !== FU ? FU : [], pU.g, (eU => ({
        left: OU,
        top: eU - Math.max(UU.height, tU),
        right: jU.right,
        bottom: eU
      })))
    }

    function fU(UU, jU, eU, nU, FU, OU, KU) {
      return (0, pU.G)(eU, FU, (eU => KU(null === eU ? jU.besideBottom : UU.rowTop - eU)), (eU => {
        var FU;
        const pU = eU - OU;
        return null !== (FU = nU({
          ...jU,
          besideBottom: pU,
          judge: !0
        })) && void 0 !== FU ? FU : Math.ceil(UU.rowTop - pU)
      }))
    }
    const tU = 36,
      HU = new WeakMap,
      DU = new WeakMap;

    function RU(UU) {
      let {
        inGame: jU = !0
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      LU(UU) && LU(UU), (0, wU.d)(UU), (0, JU.m)(UU), jU && (0, KU.j)(UU), (0, pU.x)(UU), lU(UU)
    }

    function LU(UU) {
      var jU, eU;
      const FU = UU.documentElement.classList,
        wU = (0, KU.k)(UU.documentElement, "shop"),
        qU = UU.querySelector(".HotBarContainer.Touch .TouchInventoryKey.ShopKey"),
        uU = null === qU || void 0 === qU ? void 0 : qU.parentElement,
        AU = null === qU || void 0 === qU ? void 0 : qU.closest(".BottomMiddleElements"),
        lU = null === AU || void 0 === AU ? void 0 : AU.querySelector(".HotBarContainer.Touch .HotBarGameItemsContainer");
      if (!qU || !uU || !AU || !lU || AU.classList.contains("TouchInventoryOpen")) return !1;
      const JU = HU.get(AU);
      if (function(UU, jU) {
          var eU;
          return !(!UU.contains("TouchHotbar") || !UU.contains("TouchHotbarBagOnly")) && (pU.o.some((jU => UU.contains(jU))) || UU.contains("HudMove-shop") && !0 === (null === jU || void 0 === jU || null === (eU = jU.matchMedia) || void 0 === eU ? void 0 : eU.call(jU, OU.g).matches))
        }(FU, UU.defaultView)) return SU(AU, JU, {
        shift: 0,
        rise: null,
        overSlots: !1
      });
      if (!(0, pU.w)(FU) || wU && (null === (jU = UU.defaultView) || void 0 === jU || null === (eU = jU.matchMedia) || void 0 === eU || !eU.call(jU, OU.d).matches)) return !1;
      const aU = qU.getBoundingClientRect(),
        zU = function(UU) {
          const jU = UU.querySelector(".BagKey"),
            eU = jU.offsetHeight;
          if (0 === eU) return null;
          const nU = UU.getBoundingClientRect(),
            FU = Math.max(0, jU.getBoundingClientRect().height - eU);
          return {
            right: nU.right,
            bottom: nU.bottom - eU - TU,
            lift: FU
          }
        }(uU);
      if (0 === aU.width || null === zU) return !1;
      const fU = lU.getBoundingClientRect(),
        tU = uU.getBoundingClientRect().top,
        RU = (0, pU.z)(AU),
        LU = WU({
          slotsLeft: fU.left,
          slotsRight: fU.right,
          width: aU.width,
          height: aU.height,
          roomWidth: qU.offsetWidth || aU.width,
          roomHeight: qU.offsetHeight || aU.height,
          zoneRight: (0, pU.s)(UU),
          rowTop: tU,
          obstacles: [],
          endRight: zU.right,
          endBottom: zU.bottom,
          endLift: zU.lift,
          touchKeys: (0, nU.x)(UU.querySelectorAll(NU)),
          keyFaces: cU(UU),
          shopMoved: wU
        }, (UU => {
          var jU, eU;
          return (0, pU.u)(DU, AU, {
            ...UU,
            rowTop: tU,
            obstacles: RU
          }, `end ${Math.round(zU.bottom-UU.besideBottom)}:${Math.round(UU.right-UU.left)}x${Math.round(UU.height)}`, !(null !== (jU = UU.judge) && void 0 !== jU && jU) && !(null !== (eU = null === JU || void 0 === JU ? void 0 : JU.overSlots) && void 0 !== eU && eU))
        }));
      return SU(AU, JU, LU)
    }

    function SU(UU, jU, eU) {
      var nU;
      HU.set(UU, eU), (null === jU || void 0 === jU ? void 0 : jU.overSlots) !== eU.overSlots && UU.classList.toggle("ShopOverSlots", eU.overSlots);
      return (0, pU.I)(UU, jU, eU, {
        shift: "--touch-shop-above-shift",
        riseClass: "ShopAboveUp",
        rise: "--touch-shop-above-rise"
      }) || (null !== (nU = null === jU || void 0 === jU ? void 0 : jU.overSlots) && void 0 !== nU && nU) !== eU.overSlots
    }

    function cU(UU) {
      return Array.from(UU.querySelectorAll(NU)).flatMap((UU => {
        const jU = UU.firstElementChild ? (0, FU.e)(UU) : null;
        return jU && jU.right > jU.left && jU.bottom > jU.top ? [jU] : []
      }))
    }
    const NU = ".TouchComponentsButtons .TouchKeyHit:not(.HudPreviewGhost):not(.HudPreviewContextSlot)"
  },
  13161: (UU, jU, eU) => {
    eU.d(jU, {
      b: () => fU,
      f: () => tU,
      g: () => WU,
      k: () => aU,
      m: () => DU,
      o: () => HU
    });
    var nU = eU(13112),
      FU = eU(13140),
      OU = eU(13146),
      pU = eU(1466),
      KU = eU(7051),
      TU = eU(7824);
    const wU = 36;

    function qU(UU) {
      return {
        box: UU,
        gap: TU.e.minGap
      }
    }
    const uU = new WeakMap,
      AU = ["--shop-ring-clear-x", "--shop-ring-clear-y", "--shop-ring-clear-on"];

    function lU(UU, jU) {
      var eU;
      const nU = `${jU.x},${jU.y}`;
      if ((null !== (eU = uU.get(UU)) && void 0 !== eU ? eU : "0,0") !== nU) {
        uU.set(UU, nU);
        for (const [eU, FU] of [
            [AU[0], 0 === jU.x ? "" : `${jU.x}px`],
            [AU[1], 0 === jU.y ? "" : `${jU.y}px`],
            [AU[2], "0,0" === nU ? "" : "1"]
          ]) "" === FU ? UU.style.removeProperty(eU) : UU.style.setProperty(eU, FU)
      }
    }
    const JU = [".HotBarContainer.Touch .HotBarGameItemsContainer", ".TouchComponentsButtons .TouchKeyHit:not(.HudPreviewGhost):not(.HudPreviewContextSlot)", ".TouchSprintHit:not(.HudPreviewGhost)"].join(", "),
      WU = ".LeftCentre",
      aU = `${WU} .CustomIcon`,
      zU = ".ChatIconWrapper:not(.HudPreviewGhost), .QuickChatIconWrapper:not(.HudPreviewGhost)",
      fU = ".InGameHeaderAndChat",
      tU = `${fU} > .Chat`;

    function HU(UU) {
      const {
        classList: jU,
        style: eU
      } = UU, nU = jU.contains("Resting") || jU.contains("AutorunHome");
      return [jU.contains("Resting"), nU, eU.display, eU.width, nU ? eU.transform : "" !== eU.transform].join("|")
    }

    function DU(UU) {
      var jU;
      const eU = UU.documentElement.classList,
        TU = UU.querySelector(".HotBarContainer.Touch .TouchInventoryKey.ShopKey"),
        uU = null === TU || void 0 === TU ? void 0 : TU.closest(".BottomMiddleElements"),
        AU = null !== uU && void 0 !== uU ? uU : UU.querySelector(".BottomMiddleElements"),
        WU = UU.defaultView,
        fU = (0, OU.k)(UU.documentElement, "shop"),
        tU = (0, FU.w)(eU) && !fU;
      if (!TU || !uU || !WU || !eU.contains("TouchHotbar") || fU || !tU && (!eU.contains("TouchHotbarKeysAbove") || !0 !== (null === (jU = WU.matchMedia) || void 0 === jU ? void 0 : jU.call(WU, pU.g).matches)) || "hidden" === getComputedStyle(TU).visibility) return void(AU && lU(AU, {
        x: 0,
        y: 0
      }));
      if (TU.closest(".InventoryOpen") || UU.querySelector(".HotBarContainer.Touch .TouchInventoryKey[data-pressing]")) return;
      const HU = function(UU, jU) {
        const eU = UU.querySelector(".JoystickZone .Joystick"),
          FU = null === eU || void 0 === eU ? void 0 : eU.closest(".JoystickZone");
        if (!eU || !FU) return null;
        const OU = eU.classList.contains("Resting"),
          pU = OU && UU.documentElement.classList.contains(KU.d),
          TU = function(UU) {
            let {
              resting: jU,
              shown: eU,
              placed: nU
            } = UU;
            return jU ? eU ? "drawn" : "none" : eU ? nU ? "hold" : "drawn" : "placeholder"
          }({
            resting: OU || eU.classList.contains("AutorunHome"),
            shown: !pU && "none" !== jU.getComputedStyle(eU).display,
            placed: "" !== eU.style.transform
          });
        if ("hold" === TU || "none" === TU) return "hold" === TU ? "hold" : null;
        const wU = FU.getBoundingClientRect();
        if (0 === wU.width || 0 === wU.height) return null;
        const qU = "drawn" === TU && (OU || eU.classList.contains("AutorunHome")) ? function(UU, jU) {
          const eU = /^translate\((-?[\d.]+)px, (-?[\d.]+)px\)$/.exec(UU.style.transform),
            nU = parseFloat(UU.style.width);
          if (!eU || !(nU > 0)) return null;
          const FU = jU.left + Number(eU[1]),
            OU = jU.top + Number(eU[2]);
          return {
            left: FU,
            top: OU,
            right: FU + nU,
            bottom: OU + nU
          }
        }(eU, wU) : null;
        if (qU) return qU;
        if ("drawn" === TU) {
          var uU;
          const UU = (null !== (uU = eU.querySelector(".JoystickBase")) && void 0 !== uU ? uU : eU).getBoundingClientRect();
          return UU.width > 0 ? (0, nU.i)(UU) : null
        }
        const AU = parseFloat(eU.style.width);
        if (!(AU > 0)) return null;
        const lU = wU.left + .15 * jU.innerWidth,
          JU = wU.top + .5 * jU.innerHeight;
        return {
          left: lU,
          top: JU,
          right: lU + AU,
          bottom: JU + AU
        }
      }(UU, WU);
      if ("hold" === HU) return;
      lU(uU, {
        x: 0,
        y: 0
      });
      const DU = (0, OU.e)(TU);
      if (0 === DU.width) return;
      const RU = {
          left: Math.min(DU.left, DU.right - wU),
          top: Math.min(DU.top, DU.bottom - wU),
          right: DU.right,
          bottom: DU.bottom
        },
        LU = UU.querySelector(".HotBarContainer.Touch .TouchInventoryKey.BagKey"),
        SU = LU && "hidden" !== getComputedStyle(LU).visibility ? (0, OU.e)(LU) : null,
        cU = SU && SU.width > 0 && SU.height > 0 ? [{
          left: SU.left,
          top: Math.min(SU.top, SU.bottom - wU),
          right: Math.max(SU.right, SU.left + wU),
          bottom: SU.bottom
        }] : [],
        NU = tU ? (0, FU.z)(uU) : [],
        XU = (0, nU.x)([...UU.querySelectorAll(JU), ...NU]),
        oU = {
          left: 0,
          top: 0,
          right: WU.innerWidth,
          bottom: WU.innerHeight
        };
      if (tU) return void lU(uU, function(UU, jU, eU, OU) {
        if (!jU || !(0, nU.o)(UU, (0, nU.H)(jU, FU.c), 0)) return {
          x: 0,
          y: 0
        };
        const pU = (0, FU.G)(Math.floor(jU.top - FU.c - UU.bottom), OU, (jU => ({
          left: UU.left,
          top: UU.top + jU,
          right: UU.right,
          bottom: UU.bottom + jU
        })), (jU => Math.floor(jU - FU.c - UU.bottom)));
        return UU.top + pU >= eU.top ? {
          x: 0,
          y: pU
        } : {
          x: 0,
          y: 0
        }
      }(RU, HU, oU, cU.concat(XU)));
      var EU;
      lU(uU, function(UU, jU, eU, FU, OU) {
        var pU, KU, TU;
        const wU = jU.map((UU => {
            let {
              box: jU,
              gap: eU
            } = UU;
            return (0, nU.H)(jU, eU)
          })),
          qU = jU => ({
            left: UU.left + jU.x,
            top: UU.top + jU.y,
            right: UU.right + jU.x,
            bottom: UU.bottom + jU.y
          }),
          uU = (UU, jU) => !UU.some((UU => (0, nU.o)(qU(jU), UU, 0)));
        if (uU(wU, {
            x: 0,
            y: 0
          })) return {
          x: 0,
          y: 0
        };
        const AU = wU.flatMap((jU => [{
            x: 0,
            y: jU.top - UU.bottom
          }, {
            x: 0,
            y: jU.bottom - UU.top
          }, {
            x: jU.left - UU.right,
            y: 0
          }, {
            x: jU.right - UU.left,
            y: 0
          }])).sort(((UU, jU) => Math.abs(UU.x) + Math.abs(UU.y) - (Math.abs(jU.x) + Math.abs(jU.y)))),
          lU = UU => {
            const jU = qU(UU);
            return jU.left >= eU.left && jU.top >= eU.top && jU.right <= eU.right && jU.bottom <= eU.bottom
          },
          JU = null !== (pU = null !== (KU = null !== (TU = AU.find((UU => uU(wU, UU) && lU(UU) && uU(FU, UU) && uU(OU, UU)))) && void 0 !== TU ? TU : AU.find((UU => uU(wU, UU) && lU(UU) && uU(FU, UU)))) && void 0 !== KU ? KU : AU.find(lU)) && void 0 !== pU ? pU : AU[0];
        return {
          x: Math.round(JU.x),
          y: Math.round(JU.y)
        }
      }(RU, (HU ? [(EU = HU, {
        box: EU,
        gap: FU.c
      })] : []).concat((0, nU.x)(UU.querySelectorAll(aU)).map(qU)), oU, cU, XU.concat((0, nU.x)(UU.querySelectorAll(zU)))))
    }
  },
  13167: (UU, jU, eU) => {
    eU.d(jU, {
      e: () => wU,
      f: () => qU
    });
    var nU = eU(70),
      FU = eU(1173),
      OU = eU(1466),
      pU = eU(1970),
      KU = eU(4478);

    function TU(UU, jU) {
      return parseFloat(getComputedStyle(UU.documentElement).getPropertyValue(jU))
    }

    function wU(UU) {
      var jU, eU;
      if (TU(UU, "--touch-hotbar-ends-spare") >= 0) return "ends";
      const nU = UU.defaultView;
      return (!0 === (null === nU || void 0 === nU || null === (jU = nU.matchMedia) || void 0 === jU ? void 0 : jU.call(nU, OU.d).matches) || !0 === (null === nU || void 0 === nU || null === (eU = nU.matchMedia) || void 0 === eU ? void 0 : eU.call(nU, OU.g).matches)) && !UU.documentElement.classList.contains(KU.m) && TU(UU, "--touch-hotbar-bag-only-spare") >= 0 ? "bagOnly" : "above"
    }

    function qU() {
      const UU = (0, FU.o)(((UU, jU) => `${UU}:${(0,OU.h)(UU,jU)?"portrait":"landscape"}`)),
        [jU, eU] = (0, nU.useState)((() => wU(document)));
      return (0, nU.useLayoutEffect)((() => {
        eU(wU(document))
      }), [UU]), (0, pU.f)(KU.g, (() => {
        eU(wU(document))
      })), jU
    }
  },
  13142: (UU, jU, eU) => {
    eU.d(jU, {
      e: () => AU,
      f: () => uU,
      i: () => WU
    });
    var nU = eU(70),
      FU = eU(22),
      OU = eU(13112),
      pU = eU(4478),
      KU = eU(13128),
      TU = eU(13119),
      wU = eU(6554);

    function qU(UU) {
      const jU = UU.getBoundingClientRect();
      return jU.width > 0 && jU.height > 0 ? (0, OU.i)(jU) : null
    }

    function uU(UU) {
      if (UU.classList.contains("TouchInventoryKey") && UU.classList.contains("Hidden")) return null;
      const jU = UU.ownerDocument.documentElement.classList,
        eU = UU.classList.contains("ShopKey") ? "HudHide-shop" : UU.classList.contains("BagKey") ? "HudHide-bag" : null;
      return null !== eU && (jU.contains(eU) || jU.contains("HudHide-inventory")) ? null : qU(UU)
    }

    function AU(UU) {
      const jU = qU(UU),
        eU = UU.firstElementChild;
      if (null === jU) return null;
      const {
        x: nU,
        y: FU
      } = (0, OU.c)(jU), pU = eU.offsetWidth / 2, KU = eU.offsetHeight / 2;
      return {
        left: nU - pU,
        top: FU - KU,
        right: nU + pU,
        bottom: FU + KU
      }
    }
    const lU = `.TouchInventoryKey, .TouchSprintKey, ${pU.c}`;

    function JU(UU, jU) {
      const eU = jU.map((jU => {
        const eU = UU.ownerDocument.createElement("div");
        return eU.className = `TouchSlotProbe TouchSlot${jU}`, {
          slot: jU,
          probe: eU
        }
      }));
      UU.append(...eU.map((UU => {
        let {
          probe: jU
        } = UU;
        return jU
      })));
      try {
        const nU = eU.map((UU => {
          let {
            slot: jU,
            probe: eU
          } = UU;
          return {
            slot: jU,
            face: qU(eU)
          }
        }));
        if (nU.every((UU => {
            let {
              face: jU
            } = UU;
            return null === jU
          }))) return null;
        const FU = [...UU.querySelectorAll(":scope > .TouchKeyHit")].filter((UU => UU.classList.contains("BoostKey") || !jU.some((jU => UU.classList.contains(`TouchSlot${jU}`))))).map(AU),
          pU = [...UU.ownerDocument.querySelectorAll(lU)].map(uU);
        return function(UU, jU) {
          const eU = [...jU],
            nU = [],
            FU = [];
          for (const {
              face: KU,
              slot: wU
            }
            of UU) null !== KU && (eU.some((UU => (0, OU.o)(KU, UU, TU.d))) ? FU.push(wU) : (nU.push(wU), eU.push(KU)));
          const pU = [...nU, ...FU];
          return UU.map((UU => {
            let {
              slot: jU,
              face: eU
            } = UU;
            return null === eU ? jU : pU.shift()
          }))
        }(nU, [...FU, ...pU].filter((UU => null !== UU)))
      } finally {
        for (const {
            probe: UU
          }
          of eU) UU.remove()
      }
    }

    function WU(UU, jU) {
      const [eU, OU] = (0, nU.useState)((() => (0, KU.j)(UU)));
      return (0, nU.useLayoutEffect)((() => {
        var eU;
        const nU = jU.current;
        if (!nU) return;
        const TU = (0, KU.j)(UU),
          qU = () => {
            const UU = JU(nU, TU);
            OU((jU => {
              const eU = null !== UU && void 0 !== UU ? UU : jU.length === TU.length ? jU : TU;
              return eU.join() === jU.join() ? jU : eU
            }))
          };
        qU(), window.addEventListener("resize", qU);
        const uU = "undefined" === typeof ResizeObserver ? null : new ResizeObserver(qU);
        null === uU || void 0 === uU || uU.observe(null !== (eU = nU.closest(".BottomRightElements")) && void 0 !== eU ? eU : nU);
        const AU = [(0, FU.q)(pU.g, qU), (0, FU.q)(wU.b, qU), (0, FU.q)(pU.w, qU)];
        return () => {
          window.removeEventListener("resize", qU), null === uU || void 0 === uU || uU.disconnect();
          for (const UU of AU) UU()
        }
      }), [UU, jU]), eU.length === (0, KU.j)(UU).length ? eU : (0, KU.j)(UU)
    }
  },
  13112: (UU, jU, eU) => {
    eU.d(jU, {
      D: () => lU,
      H: () => KU,
      I: () => qU,
      M: () => JU,
      Q: () => uU,
      U: () => aU,
      Y: () => OU,
      c: () => FU,
      f: () => wU,
      i: () => nU,
      k: () => zU,
      o: () => WU,
      q: () => AU,
      t: () => pU,
      x: () => TU,
      z: () => fU
    });
    const nU = UU => ({
      left: UU.left,
      top: UU.top,
      right: UU.right,
      bottom: UU.bottom
    });

    function FU(UU) {
      return {
        x: (UU.left + UU.right) / 2,
        y: (UU.top + UU.bottom) / 2
      }
    }

    function OU(UU) {
      return 0 === UU.length ? null : UU.reduce(((UU, jU) => ({
        left: Math.min(UU.left, jU.left),
        top: Math.min(UU.top, jU.top),
        right: Math.max(UU.right, jU.right),
        bottom: Math.max(UU.bottom, jU.bottom)
      })))
    }

    function pU(UU, jU) {
      const eU = Math.max(0, (jU - (UU.right - UU.left)) / 2),
        nU = Math.max(0, (jU - (UU.bottom - UU.top)) / 2);
      return {
        left: UU.left - eU,
        top: UU.top - nU,
        right: UU.right + eU,
        bottom: UU.bottom + nU
      }
    }

    function KU(UU, jU) {
      return {
        left: UU.left - jU,
        top: UU.top - jU,
        right: UU.right + jU,
        bottom: UU.bottom + jU
      }
    }

    function TU(UU) {
      return Array.from(UU).flatMap((UU => {
        const jU = UU.getBoundingClientRect();
        return jU.width > 0 && jU.height > 0 ? [nU(jU)] : []
      }))
    }

    function wU(UU, jU) {
      return jU.x >= UU.left && jU.x <= UU.right && jU.y >= UU.top && jU.y <= UU.bottom
    }

    function qU(UU, jU, eU) {
      let nU = null,
        OU = 1 / 0;
      for (const {
          id: FU,
          box: pU
        }
        of jU) {
        const jU = (pU.right - pU.left) * (pU.bottom - pU.top);
        wU(pU, UU) && jU < OU && (OU = jU, nU = FU)
      }
      if (null !== nU) return nU;
      let KU = 1 / 0;
      for (const {
          id: TU,
          box: qU
        }
        of jU) {
        if (!wU(pU(qU, eU), UU)) continue;
        const jU = FU(qU),
          OU = Math.hypot(UU.x - jU.x, UU.y - jU.y);
        OU < KU && (KU = OU, nU = TU)
      }
      return nU
    }

    function uU(UU, jU, eU) {
      return {
        left: eU.left,
        top: eU.top,
        right: UU - eU.right,
        bottom: jU - eU.bottom
      }
    }

    function AU(UU, jU, eU, nU) {
      const FU = (UU, jU, eU) => Math.max(Math.min(jU, 0), Math.min(Math.max(eU, 0), UU));
      return {
        x: FU(jU, nU.left - UU.left, nU.right - UU.right),
        y: FU(eU, nU.top - UU.top, nU.bottom - UU.bottom)
      }
    }

    function lU(UU, jU, eU, nU, FU) {
      const OU = UU.dx * nU + jU,
        pU = UU.dy * FU + eU,
        KU = UU => Math.max(-1, Math.min(1, UU));
      return {
        dx: KU(OU / nU),
        dy: KU(pU / FU)
      }
    }

    function JU(UU, jU, eU, nU) {
      return jU <= 0 || eU <= 0 ? 1 : Math.max(.05, Math.min(1, UU / jU, nU / eU))
    }

    function WU(UU, jU, eU) {
      return Math.min(UU.right, jU.right) - Math.max(UU.left, jU.left) > eU && Math.min(UU.bottom, jU.bottom) - Math.max(UU.top, jU.top) > eU
    }

    function aU(UU, jU) {
      const eU = (UU, jU, eU, nU) => jU - UU > nU - eU ? eU - UU > jU - nU ? nU - jU : eU - UU : UU < eU ? eU - UU : jU > nU ? nU - jU : 0;
      return {
        x: eU(UU.left, UU.right, jU.left, jU.right),
        y: eU(UU.top, UU.bottom, jU.top, jU.bottom)
      }
    }

    function zU(UU, jU, eU) {
      return WU(UU, {
        left: 0,
        top: 0,
        right: jU,
        bottom: eU
      }, 0)
    }

    function fU(UU, jU) {
      let {
        avoid: eU = null,
        bounds: nU = null
      } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {}, FU = 0, OU = 1 / 0;
      return UU.forEach(((UU, pU) => {
        const KU = jU.filter((jU => WU(UU, jU, 0))).length,
          TU = null !== nU && (UU.left < nU.left || UU.top < nU.top || UU.right > nU.right || UU.bottom > nU.bottom),
          wU = KU + (eU && WU(UU, eU, 0) ? 1e3 : 0) + (TU ? 1e6 : 0);
        wU < OU && (FU = pU, OU = wU)
      })), FU
    }
  },
  13106: (UU, jU, eU) => {
    eU.d(jU, {
      C: () => wU,
      G: () => lU,
      K: () => AU,
      L: () => uU,
      e: () => KU,
      i: () => HU,
      j: () => tU,
      l: () => fU,
      p: () => TU,
      r: () => JU,
      v: () => qU,
      x: () => RU,
      z: () => DU
    });
    var nU = eU(13112),
      FU = eU(4399);
    const OU = {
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
        ...Object.fromEntries(FU.J.map((UU => [UU, "menu"])))
      },
      pU = UU => FU.z.filter((jU => OU[jU] === UU)),
      KU = new Set(pU("cluster")),
      TU = new Set(pU("inventory")),
      wU = UU => "inventory" === UU || TU.has(UU),
      qU = UU => {
        const jU = OU[UU];
        return void 0 === jU ? [] : [jU, ...qU(jU)]
      },
      uU = UU => [UU, ...qU(UU)],
      AU = (UU, jU, eU) => "bag" === UU && jU ? eU("inventory") ? ["inventory"] : eU("shop") ? [UU, "shop"] : [UU] : [UU],
      lU = (UU, jU, eU, FU) => {
        const OU = UU => {
          const OU = jU[UU],
            {
              x: pU,
              y: KU
            } = OU && FU(UU) ? (0, nU.U)(OU, eU) : {
              x: 0,
              y: 0
            };
          return OU && {
            left: OU.left + pU,
            top: OU.top + KU,
            right: OU.right + pU,
            bottom: OU.bottom + KU
          }
        };
        return UU.flatMap((UU => {
          const pU = jU[UU];
          if ("inventory" !== UU || !pU || pU.right - pU.left <= eU.right - eU.left && pU.bottom - pU.top <= eU.bottom - eU.top) return [UU];
          const [KU, TU] = [OU("shop"), OU("bag")];
          return KU && TU && !(0, nU.o)(KU, TU, 0) ? ["shop", "bag"].filter(FU) : [UU]
        }))
      },
      JU = new Map([
        ["cluster", KU],
        ["inventory", TU]
      ]),
      WU = ["cluster"],
      aU = [...WU, ...FU.z.filter((UU => !WU.includes(UU) && !OU[UU]))],
      zU = UU => [UU, ...pU(UU).flatMap(zU)],
      fU = aU.flatMap(zU).map((UU => ({
        id: UU,
        label: `hudLayout:${UU}`,
        ...FU.x[UU],
        parent: OU[UU]
      }))),
      tU = Object.fromEntries(fU.map((UU => [UU.id, UU]))),
      HU = "data-hud-el";

    function DU(UU, jU, eU, nU) {
      const FU = eU(function(UU, jU) {
          return "attack" !== UU || jU ? tU[UU].label : "hudLayout:attackContext"
        }(UU, jU)),
        OU = nU[UU];
      return OU ? eU("hudLayout:slotWithKey", {
        slot: FU,
        key: OU
      }) : FU
    }

    function RU(UU, jU, eU, nU) {
      return UU.map((UU => DU(UU, jU, eU, nU))).join(", ")
    }
  },
  13128: (UU, jU, eU) => {
    eU.d(jU, {
      d: () => pU,
      g: () => FU,
      h: () => nU,
      j: () => OU,
      n: () => uU,
      o: () => TU,
      r: () => qU,
      t: () => wU,
      v: () => KU
    });
    const nU = ["J", "C", "A", "P", "U", "X", "G", "Z", "D"],
      FU = {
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

    function OU(UU) {
      return UU ? ["X"] : ["P", "X"]
    }
    const pU = Object.freeze({
      faces: null,
      names: Object.freeze({}),
      shop: !0,
      bag: !0,
      sprint: !0,
      items: null
    });

    function KU(UU) {
      const jU = UU.querySelector(".InGameUi .TouchComponentsButtons");
      if (!jU) return pU;
      const eU = {},
        FU = {};
      for (const pU of nU) {
        const UU = jU.querySelector(`.TouchSlot${pU} > .TouchKey`);
        if (UU) {
          var OU, KU;
          eU[pU] = UU.cloneNode(!0);
          const jU = (null !== (OU = null === (KU = UU.querySelector(".TouchKeyLabel")) || void 0 === KU ? void 0 : KU.textContent) && void 0 !== OU ? OU : "").split(/\s+/).filter((UU => !/[\d\xd7]/.test(UU))).join(" ");
          jU && (FU[pU] = jU)
        }
      }
      const TU = jU => {
          const eU = UU.querySelector(`.InGameUi ${jU}`);
          return null !== eU && !eU.classList.contains("Hidden")
        },
        wU = [...UU.querySelectorAll(".InGameUi .HotBarContainer.Touch .HotBarGameItemsContainer .InvenItem")].map((UU => UU.cloneNode(!0)));
      return {
        faces: Object.keys(eU).length > 0 ? eU : null,
        names: FU,
        shop: TU(".TouchInventoryKey.ShopKey"),
        bag: TU(".TouchInventoryKey.BagKey"),
        sprint: TU(".TouchSprintHit"),
        items: wU.length > 0 ? wU : null
      }
    }

    function TU(UU, jU) {
      const {
        faces: eU
      } = UU;
      return null === eU || nU.some((UU => FU[UU] === jU && void 0 !== eU[UU]))
    }

    function wU(UU, jU) {
      const eU = {};
      for (const nU of [...OU(jU), "G"]) {
        const jU = UU.names[nU];
        jU && (eU[FU[nU]] = jU)
      }
      return eU
    }

    function qU(UU, jU) {
      const {
        faces: eU
      } = UU;
      if (null === eU) return [];
      const nU = new Set(Object.keys(eU).map((UU => FU[UU])));
      return OU(jU).filter((UU => !nU.has(FU[UU])))
    }

    function uU(UU, jU) {
      UU.replaceChildren(...[...jU.childNodes].map((UU => UU.cloneNode(!0))))
    }
  },
  13119: (UU, jU, eU) => {
    eU.d(jU, {
      d: () => KU,
      h: () => qU
    });
    var nU = eU(13112),
      FU = eU(13106),
      OU = eU(4399),
      pU = eU(4466);
    const KU = 2,
      TU = new Set(["effects"]),
      wU = (UU, jU, eU) => {
        const nU = (0, FU.v)(jU).includes(UU) ? UU : (0, FU.v)(UU).includes(jU) ? jU : null;
        if (null === nU || "joystick" === nU || "chat" === nU) return !1;
        const KU = nU === UU ? jU : UU;
        if ("menu" === nU) return (0, pU.s)(KU, eU.hudElements[KU]);
        if ("hotbar" !== nU || !(0, FU.C)(KU)) return !0;
        if ((0, OU.T)(eU.hudElements[KU]) || (0, OU.T)(eU.hudElements.inventory)) return !1;
        return !(eU.hudLocked.includes(KU) || eU.hudLocked.includes("inventory")) || (0, OU.Q)(eU.hudElements.hotbar)
      };

    function qU(UU, jU, eU) {
      const pU = UU => (0, FU.L)(UU).some((UU => (0, OU.v)(eU.hudElements, UU)));
      if (pU(UU) || TU.has(UU)) return [];
      const qU = UU => {
          var jU, nU;
          return "shop" === UU && 1 !== (null !== (jU = null === (nU = eU.hudElements.bag) || void 0 === nU ? void 0 : nU[2]) && void 0 !== jU ? jU : 1) || (0, FU.L)(UU).some((UU => void 0 !== eU.hudElements[UU]))
        },
        uU = FU.r.get(UU),
        AU = jU.filter((jU => {
          let {
            id: eU
          } = jU;
          return uU ? uU.has(eU) && !pU(eU) : eU === UU
        })),
        lU = new Set;
      for (const FU of jU) FU.id === UU || null !== uU && void 0 !== uU && uU.has(FU.id) || lU.has(FU.id) || pU(FU.id) || TU.has(FU.id) || AU.some((UU => {
        let {
          id: jU,
          box: OU
        } = UU;
        return !wU(jU, FU.id, eU) && (qU(jU) || qU(FU.id)) && (0, nU.o)(OU, FU.box, KU)
      })) && lU.add(FU.id);
      return [...lU]
    }
  },
  10477: (UU, jU, eU) => {
    eU.d(jU, {
      b: () => OU,
      d: () => uU
    });
    var nU = eU(70);
    const FU = "data-tab-swipe-ignore",
      OU = {
        [FU]: ""
      },
      pU = 60,
      KU = 2.5,
      TU = 700,
      wU = 24,
      qU = `input, textarea, select, [contenteditable], [${FU}]`;

    function uU(UU, jU, eU) {
      const FU = (0, nU.useRef)(eU);
      FU.current = eU, (0, nU.useEffect)((() => {
        const eU = UU.current;
        if (!jU || null === eU) return;
        let nU = null;
        const OU = UU => {
            nU = null;
            const jU = UU.touches[0];
            1 !== UU.touches.length || !(UU.target instanceof Element) || jU.clientX < wU || jU.clientX > window.innerWidth - wU || null !== UU.target.closest(qU) || (nU = {
              x: jU.clientX,
              y: jU.clientY,
              time: UU.timeStamp,
              target: UU.target
            })
          },
          uU = UU => {
            const jU = nU;
            if (nU = null, null === jU || UU.touches.length > 0 || UU.timeStamp - jU.time > TU) return;
            const OU = UU.changedTouches[0],
              wU = OU.clientX - jU.x,
              qU = OU.clientY - jU.y;
            Math.abs(wU) >= pU && Math.abs(wU) >= KU * Math.abs(qU) && ! function(UU, jU) {
              for (let eU = UU; null !== eU && eU !== jU; eU = eU.parentElement)
                if (eU.scrollWidth > eU.clientWidth + 1) {
                  const UU = getComputedStyle(eU).overflowX;
                  if ("auto" === UU || "scroll" === UU) return !0
                } return !1
            }(jU.target, eU) && FU.current(wU < 0 ? 1 : -1)
          },
          AU = () => {
            nU = null
          };
        return eU.addEventListener("touchstart", OU, {
          passive: !0
        }), eU.addEventListener("touchend", uU, {
          passive: !0
        }), eU.addEventListener("touchcancel", AU, {
          passive: !0
        }), () => {
          eU.removeEventListener("touchstart", OU), eU.removeEventListener("touchend", uU), eU.removeEventListener("touchcancel", AU)
        }
      }), [UU, jU])
    }
  },
  12823: (UU, jU, eU) => {
    eU.d(jU, {
      c: () => FU,
      f: () => nU
    });
    const nU = "controllerOpenKeyboard",
      FU = "controllerKeyboardVisible"
  },
  12957: (UU, jU, eU) => {
    eU.d(jU, {
      e: () => zU,
      f: () => DU,
      g: () => HU,
      j: () => tU,
      k: () => RU,
      m: () => LU
    });
    var nU = eU(474),
      FU = eU(70),
      OU = eU(1970),
      pU = eU(1527),
      KU = eU(22),
      TU = eU(32),
      wU = eU(12955);
    const qU = "quickChatPhrases",
      uU = "quickChatCustomPhrasesChanged",
      AU = {
        "quickChat:gg": "gg",
        "quickChat:hi": "hi",
        "quickChat:thanks": "thanks",
        "quickChat:gl": "gl",
        "quickChat:brb": "brb",
        "quickChat:yes": "yes",
        "quickChat:no": "no",
        "quickChat:help": "help"
      },
      lU = UU => {
        if ("string" !== typeof UU) return null;
        const jU = UU.trim().slice(0, nU.Sc).trim();
        return "" === jU || jU.startsWith("/") ? null : jU
      },
      JU = UU => {
        const jU = {};
        if (!Array.isArray(UU)) return jU;
        for (const eU of UU) {
          if (!Array.isArray(eU)) continue;
          const UU = wU.g.find((UU => AU[UU] === eU[0])),
            nU = lU(eU[1]);
          void 0 !== UU && null !== nU && (jU[UU] = nU)
        }
        return jU
      };
    let WU = JU(TU.g.getItem(qU));
    const aU = () => {
      WU = JU(TU.g.getItem(qU))
    };
    "undefined" !== typeof window && window.addEventListener("storage", (UU => {
      UU.key !== TU.g.userKeyToStorageKey(qU) && null !== UU.key || (aU(), KU.m.Au(uU, WU))
    }));
    const zU = () => WU,
      fU = UU => {
        WU = UU;
        const jU = (UU => wU.g.flatMap((jU => {
          const eU = UU[jU];
          return void 0 === eU ? [] : [
            [AU[jU], eU]
          ]
        })))(UU);
        0 === jU.length ? TU.g.removeItem(qU) : TU.g.setItem(qU, jU), KU.m.Au(uU, UU)
      },
      tU = (UU, jU, eU) => {
        const nU = lU(jU),
          FU = {
            ...WU
          };
        null === nU || nU === eU ? delete FU[UU] : FU[UU] = nU, FU[UU] !== WU[UU] && fU(FU)
      },
      HU = UU => {
        if (void 0 !== WU[UU]) {
          const jU = {
            ...WU
          };
          delete jU[UU], fU(jU)
        }
      },
      DU = () => {
        Object.keys(WU).length > 0 && fU({})
      },
      RU = () => (0, OU.i)(uU, WU),
      LU = () => {
        const {
          t: UU
        } = (0, pU.P)(), jU = RU();
        return (0, FU.useMemo)((() => wU.g.map((eU => {
          var nU;
          return null !== (nU = jU[eU]) && void 0 !== nU ? nU : UU(eU)
        }))), [UU, jU])
      }
  },
  12955: (UU, jU, eU) => {
    eU.d(jU, {
      e: () => OU,
      g: () => nU,
      j: () => FU
    });
    const nU = ["quickChat:gg", "quickChat:hi", "quickChat:thanks", "quickChat:gl", "quickChat:brb", "quickChat:yes", "quickChat:no", "quickChat:help"];
    const FU = new class {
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
      OU = (UU, jU, eU) => {
        if (!UU.startsWith("/")) return [];
        const nU = [];
        for (let FU = jU.length - 1; FU >= 0 && nU.length < eU; FU--) {
          const eU = jU[FU].trim();
          eU.startsWith(UU) && eU !== UU && !nU.includes(eU) && nU.push(eU)
        }
        return nU
      }
  },
  13099: (UU, jU, eU) => {
    eU.d(jU, {
      e: () => KU,
      h: () => TU
    });
    var nU = eU(15),
      FU = eU(1827),
      OU = eU(113);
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

    function KU() {
      return (0, OU.isMobile)() && "function" === typeof navigator.vibrate
    }
    const TU = new class {
      constructor(UU) {
        this.deps = UU, this.lastAt = new Map, this.lastAnyAt = -1 / 0, this.playingUntil = -1 / 0, this.playingPriority = 0
      }
      play(UU, jU) {
        var eU;
        if (!this.deps.enabled()) return;
        const nU = pU[UU],
          FU = null !== jU && void 0 !== jU ? jU : nU.pattern;
        if (null === FU) return void console.warn("No vibration pattern for", UU);
        const OU = this.deps.now();
        OU - this.lastAnyAt < 40 && nU.priority < this.playingPriority || OU - (null !== (eU = this.lastAt.get(UU)) && void 0 !== eU ? eU : -1 / 0) < nU.minGapMs || OU < this.playingUntil && nU.priority < this.playingPriority || (this.lastAt.set(UU, OU), this.lastAnyAt = OU, this.playingUntil = OU + FU.reduce(((UU, jU) => UU + jU), 0), this.playingPriority = nU.priority, this.deps.vibrate(FU))
      }
    }({
      vibrate: UU => {
        navigator.vibrate([...UU])
      },
      now: () => performance.now(),
      enabled: () => KU() && nU.e.get("isTouchScreen") && nU.e.get("clientEscMenuOptions").vibration && !(0, FU.f)()
    })
  },
  13024: (UU, jU, eU) => {
    eU.d(jU, {
      b: () => OU,
      c: () => FU
    });
    let nU = null;

    function FU() {
      nU = performance.now()
    }

    function OU() {
      return nU
    }
  },
  7824: (UU, jU, eU) => {
    eU.d(jU, {
      e: () => nU
    });
    const nU = {
      minTarget: 44,
      minFrequent: 60,
      minGap: 8,
      minText: 11,
      reachPx: 360
    }
  },
  12952: (UU, jU, eU) => {
    function nU(UU, jU) {
      return !UU.hidden && (jU || !UU.isRewardedAd)
    }

    function FU(UU) {
      return "object" === typeof UU ? UU.option : UU
    }

    function OU(UU, jU) {
      var eU;
      if ("dropdown" === (null === (eU = UU.userInput) || void 0 === eU ? void 0 : eU.type) && "object" === typeof UU.userInput.dropdownOptions[0]) {
        for (const eU of UU.userInput.dropdownOptions)
          if (FU(eU) === jU) return "object" === typeof eU ? eU.cost : UU.cost;
        console.error("Didn't find matching option for dropdown item. Item:", UU, "input:", jU)
      }
      return UU.cost
    }

    function pU(UU, jU, eU) {
      var nU;
      const FU = null !== (nU = eU.excludedPlayers) && void 0 !== nU ? nU : [jU];
      return UU.filter((UU => !FU.includes(UU)))
    }
    eU.d(jU, {
      b: () => OU,
      f: () => FU,
      j: () => pU,
      m: () => nU
    })
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);