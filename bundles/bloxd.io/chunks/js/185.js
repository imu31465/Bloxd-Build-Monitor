export const id = 185;
export const ids = [185];
export const modules = {
  11881: (OO, yO, EO) => {
    EO.d(yO, {
      c: () => HO,
      g: () => BO,
      i: () => tO,
      j: () => QO
    });
    var kO = EO(11854),
      LO = EO(4185);
    const zO = [{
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
      nO = ".HotBarContainer.Touch .TouchInventoryKeys";

    function dO(OO) {
      return zO.find((yO => OO.matches(yO.key)))
    }

    function BO(OO) {
      var yO, EO;
      return null !== (yO = null === (EO = dO(OO)) || void 0 === EO ? void 0 : EO.id) && void 0 !== yO ? yO : null
    }

    function HO(OO) {
      const yO = OO.getBoundingClientRect(),
        EO = function(OO) {
          var yO;
          const EO = dO(OO),
            kO = null === (yO = OO.parentElement) || void 0 === yO ? void 0 : yO.style;
          return EO && kO ? {
            x: parseFloat(kO.getPropertyValue(EO.x)) || 0,
            y: parseFloat(kO.getPropertyValue(EO.y)) || 0
          } : {
            x: 0,
            y: 0
          }
        }(OO);
      return {
        left: yO.left - EO.x,
        top: yO.top - EO.y,
        right: yO.right - EO.x,
        bottom: yO.bottom - EO.y,
        width: yO.width,
        height: yO.height,
        move: EO
      }
    }

    function QO(OO, yO) {
      return OO.classList.contains((0, LO.H)(yO))
    }

    function hO(OO, yO) {
      return ["hotbar", "inventory", yO].some((yO => OO.classList.contains((0, LO.H)(yO)) || "" !== OO.style.getPropertyValue((0, LO.M)(yO))))
    }

    function VO(OO) {
      return Math.abs(OO) < 1 ? 0 : Math.round(OO)
    }

    function tO(OO) {
      let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : function(OO) {
        var yO;
        const EO = OO.defaultView;
        if (!EO || !OO.body) return null;
        let kO = gO.get(OO);
        null !== (yO = kO) && void 0 !== yO && yO.isConnected || (kO = OO.createElement("div"), kO.setAttribute("aria-hidden", "true"), kO.style.cssText = "position: fixed; inset: var(--hud-inset-top) var(--hud-inset-right) var(--hud-inset-bottom) var(--hud-inset-left); visibility: hidden; pointer-events: none", OO.body.appendChild(kO), gO.set(OO, kO));
        const LO = kO.getBoundingClientRect();
        if (LO.width <= 0 || LO.height <= 0) return null;
        return {
          top: LO.top,
          right: EO.innerWidth - LO.right,
          bottom: EO.innerHeight - LO.bottom,
          left: LO.left
        }
      }(OO);
      const EO = OO.querySelector(nO),
        LO = OO.defaultView;
      if (!EO || !LO || null === yO || EO.classList.contains("InventoryOpen") || EO.closest(".TouchInventoryOpen") || EO.querySelector("[data-pressing]")) return;
      const dO = (0, kO.P)(LO.innerWidth, LO.innerHeight, yO),
        BO = zO.map((yO => {
          var kO;
          const LO = EO.querySelector(yO.key),
            zO = LO ? HO(LO) : null;
          return {
            vars: yO,
            was: null !== (kO = null === zO || void 0 === zO ? void 0 : zO.move) && void 0 !== kO ? kO : {
              x: 0,
              y: 0
            },
            box: zO && zO.width > 0 && zO.height > 0 ? zO : null,
            placed: hO(OO.documentElement, yO.id),
            ownMove: QO(OO.documentElement, yO.id)
          }
        })),
        [tO, wO] = BO,
        bO = tO.box && wO.box && !tO.ownMove && !wO.ownMove && (tO.placed || wO.placed) && tO.box.left < wO.box.right && wO.box.left < tO.box.right ? (0, kO.T)([tO.box, wO.box]) : null;
      for (const {
          vars: zO,
          was: nO,
          box: HO,
          placed: QO
        }
        of BO) {
        let OO = {
          x: 0,
          y: 0
        };
        if (QO && !HO) continue;
        const yO = null !== bO && void 0 !== bO ? bO : QO ? HO : null;
        if (yO) {
          const EO = (0, kO.Q)(yO, dO);
          OO = {
            x: VO(EO.x),
            y: VO(EO.y)
          }
        }
        OO.x === nO.x && OO.y === nO.y || (0 === OO.x && 0 === OO.y ? (EO.style.removeProperty(zO.x), EO.style.removeProperty(zO.y), zO.on && EO.style.removeProperty(zO.on)) : (EO.style.setProperty(zO.x, `${OO.x}px`), EO.style.setProperty(zO.y, `${OO.y}px`), zO.on && EO.style.setProperty(zO.on, "1")))
      }
    }
    const gO = new WeakMap
  },
  11872: (OO, yO, EO) => {
    EO.d(yO, {
      B: () => gO,
      F: () => QO,
      H: () => wO,
      J: () => GO,
      N: () => ZO,
      O: () => hO,
      d: () => LO,
      f: () => zO,
      i: () => DO,
      j: () => BO,
      k: () => dO,
      l: () => nO,
      m: () => cO,
      p: () => VO,
      r: () => fO,
      t: () => HO,
      v: () => KO,
      z: () => bO
    });
    var kO = EO(11874);
    const LO = 6,
      zO = 4,
      nO = ["HudMove-inventory", "HudLocked-inventory"],
      dO = ["HudMove-inventory", "HudMove-shop", "HudMove-bag"],
      BO = [...nO, "HudMove-shop", "HudMove-bag"];

    function HO(OO) {
      return OO.contains("TouchHotbar") && !OO.contains("TouchHotbarKeysAbove") && !nO.some((yO => OO.contains(yO)))
    }

    function QO(OO) {
      let {
        left: yO,
        right: EO,
        height: kO,
        rowTop: nO,
        besideBottom: dO,
        obstacles: BO
      } = OO;
      const HO = BO.filter((OO => OO.left < EO + LO && OO.right > yO - LO));
      let QO = dO;
      for (let LO = 0; LO <= HO.length; LO++) {
        const OO = HO.filter((OO => OO.top < QO + zO && OO.bottom > QO - kO - zO));
        if (0 === OO.length) break;
        QO = Math.min(...OO.map((OO => OO.top))) - zO
      }
      return QO === dO ? null : Math.ceil(nO - QO)
    }

    function hO(OO) {
      let {
        start: yO,
        end: EO,
        width: kO,
        zoneRight: zO
      } = OO;
      const nO = Math.max(0, Math.floor(EO - yO - kO));
      return null === zO ? 0 : Math.min(nO, Math.max(0, Math.ceil(zO + LO - yO)))
    }

    function VO(OO) {
      var yO;
      const EO = OO.querySelector(".JoystickZone"),
        kO = null === EO || void 0 === EO ? void 0 : EO.getBoundingClientRect();
      if (!EO || !kO || 0 === kO.width) return null;
      const LO = null === (yO = EO.parentElement) || void 0 === yO ? void 0 : yO.getBoundingClientRect();
      return LO && LO.width > 0 ? Math.min(kO.right, LO.left + LO.width * tO) : kO.right
    }
    const tO = .35;

    function gO(OO) {
      return Array.from(OO.children).filter((OO => !OO.classList.contains("HotBarRow")))
    }

    function wO(OO, yO, EO, kO) {
      let LO = OO;
      for (let zO = 0; zO < yO.length; zO++) {
        const OO = EO(LO),
          zO = yO.filter((yO => yO.left < OO.right && yO.right > OO.left && yO.top < OO.bottom && yO.bottom > OO.top));
        if (0 === zO.length) break;
        LO = kO(Math.min(...zO.map((OO => OO.top))))
      }
      return LO
    }

    function bO(OO) {
      return function(OO) {
        const yO = [],
          EO = (OO, kO) => {
            const LO = OO.getBoundingClientRect();
            if (LO.width > 0 && LO.height > 0) yO.push(OO);
            else if (kO < 2)
              for (const yO of Array.from(OO.children)) EO(yO, kO + 1)
          };
        for (const kO of OO) EO(kO, 0);
        return yO
      }(gO(OO).flatMap((OO => OO.classList.contains("AuraBarWrapper") ? [] : OO.classList.contains("BottomScreenStatBarList") ? Array.from(OO.children) : [OO]))).filter((OO => !OO.matches(DO)))
    }
    const DO = "[data-over-keys]",
      UO = 8;

    function RO(OO, yO, EO) {
      const kO = (OO.top + OO.bottom) / 2;
      let LO = OO.bottom;
      for (let nO = 0; nO <= yO.length; nO++) {
        const EO = LO - (OO.bottom - OO.top),
          zO = yO.filter((yO => yO.left < OO.right && yO.right > OO.left && yO.top < LO + UO && yO.bottom > EO));
        if (0 === zO.length) break;
        const nO = zO.reduce(((OO, yO) => yO.top < OO.top ? yO : OO));
        if (nO.top < kO && nO.bottom < OO.bottom) return 0;
        LO = nO.top - UO
      }
      const zO = Math.ceil(OO.bottom - LO);
      return OO.top - zO < EO ? 0 : zO
    }

    function KO(OO) {
      const yO = OO.querySelector(".BottomMiddleElements"),
        EO = yO ? Array.from(yO.querySelectorAll(DO)) : [];
      if (0 === EO.length || OO.querySelector(".HotBarContainer.Touch .TouchInventoryKey[data-pressing]")) return;
      const LO = Array.from(OO.querySelectorAll(".HotBarContainer.Touch .TouchInventoryKey")).map(kO.i).filter((OO => null !== OO));
      for (const kO of EO) {
        const OO = kO.getBoundingClientRect(),
          yO = parseFloat(kO.style.getPropertyValue("--over-keys-lift")) || 0,
          EO = OO.width > 0 ? RO({
            left: OO.left,
            top: OO.top + yO,
            right: OO.right,
            bottom: OO.bottom + yO
          }, LO, 0) : 0;
        EO !== yO && (0 === EO ? kO.style.removeProperty("--over-keys-lift") : kO.style.setProperty("--over-keys-lift", `${EO}px`))
      }
    }

    function cO(OO, yO) {
      var EO;
      const kO = null === (EO = OO.querySelector(":scope > .AuraBarWrapper")) || void 0 === EO ? void 0 : EO.getBoundingClientRect();
      return (kO && kO.height > 0 ? kO.top : yO) - zO
    }
    const FO = ".BottomScreenMessage, [data-passing-over-row]";

    function fO(OO, yO, EO, kO, LO) {
      const zO = OO => OO.map((OO => OO.getBoundingClientRect())),
        nO = QO({
          ...EO,
          obstacles: zO(EO.obstacles.filter((OO => !OO.matches(FO))))
        }),
        dO = yO.ownerDocument.defaultView,
        BO = `${null===dO||void 0===dO?void 0:dO.innerWidth}x${null===dO||void 0===dO?void 0:dO.innerHeight}:${kO}:${Math.round(EO.rowTop)}`,
        HO = OO.get(yO),
        hO = (null === HO || void 0 === HO ? void 0 : HO.at) === BO ? (VO = HO.rise, tO = nO, null === VO ? tO : null === tO ? VO : Math.max(VO, tO)) : nO;
      var VO, tO;
      const gO = QO({
        ...EO,
        besideBottom: null === hO ? EO.besideBottom : EO.rowTop - hO,
        obstacles: zO(EO.obstacles)
      });
      return LO && OO.set(yO, {
        at: BO,
        rise: hO
      }), null !== gO && void 0 !== gO ? gO : hO
    }

    function GO(OO, yO, EO, kO) {
      var LO;
      return (null === yO || void 0 === yO ? void 0 : yO.shift) !== EO.shift && OO.style.setProperty(kO.shift, `${EO.shift}px`), (null === yO || void 0 === yO ? void 0 : yO.rise) !== EO.rise && ZO(OO, kO.riseClass, kO.rise, EO.rise), (null !== (LO = null === yO || void 0 === yO ? void 0 : yO.shift) && void 0 !== LO ? LO : 0) !== EO.shift
    }

    function ZO(OO, yO, EO, kO) {
      OO.classList.toggle(yO, null !== kO), null === kO ? OO.style.removeProperty(EO) : OO.style.setProperty(EO, `${kO}px`)
    }
  },
  11866: (OO, yO, EO) => {
    EO.d(yO, {
      c: () => QO,
      e: () => hO
    });
    var kO = EO(11872),
      LO = EO(4185),
      zO = EO(11881);
    const nO = new WeakMap,
      dO = new WeakMap,
      BO = new WeakMap,
      HO = 1.9,
      QO = "(orientation: portrait) and (max-width: 600px)";

    function hO(OO) {
      VO(OO) && VO(OO)
    }

    function VO(OO) {
      var yO, EO, hO;
      const VO = OO.documentElement,
        tO = VO.classList;
      if (!tO.contains("TouchHotbar") || !tO.contains("TouchHotbarKeysAbove") || kO.l.some((OO => tO.contains(OO))) || !1 !== (null === (yO = OO.defaultView) || void 0 === yO || null === (EO = yO.matchMedia) || void 0 === EO ? void 0 : EO.call(yO, QO).matches)) return !1;
      const gO = OO.querySelector(".HotBarContainer.Touch.KeysAbove .TouchInventoryKeys"),
        wO = null === gO || void 0 === gO ? void 0 : gO.closest(".BottomMiddleElements"),
        bO = null === gO || void 0 === gO ? void 0 : gO.parentElement,
        DO = null === bO || void 0 === bO ? void 0 : bO.querySelector(".HotBarGameItemsContainer");
      if (!gO || !wO || !bO || !DO || wO.classList.contains("TouchInventoryOpen") || gO.querySelector("[data-pressing]")) return !1;
      const UO = function(OO, yO) {
          const EO = OO.getBoundingClientRect();
          if (0 === EO.width) return null;
          const kO = [EO, ...Array.from(OO.children).filter((OO => {
            const EO = (0, zO.g)(OO);
            return null !== EO && !(0, zO.j)(yO, EO)
          })).map((OO => (0, zO.c)(OO))).filter((OO => OO.width > 0))];
          return {
            left: Math.min(...kO.map((OO => OO.left))),
            top: Math.min(...kO.map((OO => OO.top))),
            right: Math.max(...kO.map((OO => OO.right))),
            bottom: Math.max(...kO.map((OO => OO.bottom)))
          }
        }(gO, VO),
        RO = dO.get(wO),
        KO = {
          shift: 0,
          rise: null
        };
      let cO = 0;
      if (UO) {
        var FO;
        const yO = DO.getBoundingClientRect(),
          EO = UO.right - UO.left,
          dO = UO.bottom - UO.top;
        KO.shift = (0, kO.O)({
          start: yO.left,
          end: yO.right,
          width: EO,
          zoneRight: (0, kO.p)(OO)
        });
        const BO = bO.getBoundingClientRect().top,
          QO = (0, kO.m)(wO, BO),
          hO = (0, kO.z)(wO).filter((OO => !OO.classList.contains("BottomScreenMessage"))),
          tO = yO.left + KO.shift;
        if (KO.rise = (0, kO.r)(nO, wO, {
            left: tO,
            right: tO + EO,
            height: dO,
            rowTop: BO,
            besideBottom: QO,
            obstacles: hO
          }, `${Math.round(yO.left)}+${KO.shift}:${Math.round(EO)}x${Math.round(dO)}`, (null !== (FO = null === RO || void 0 === RO ? void 0 : RO.shift) && void 0 !== FO ? FO : 0) === KO.shift), (0, zO.j)(VO, "shop") || (0, zO.j)(VO, "bag")) {
          const yO = HO * (0, LO.S)(OO),
            EO = null !== KO.rise ? BO - KO.rise : BO - kO.f - (gO.classList.contains("NoAuraBar") ? 0 : yO);
          cO = Math.round(BO - kO.f - yO - EO)
        }
      }
      return dO.set(wO, KO), (null !== (hO = BO.get(wO)) && void 0 !== hO ? hO : 0) !== cO && (0 === cO ? wO.style.removeProperty("--touch-keys-above-moved-drop") : wO.style.setProperty("--touch-keys-above-moved-drop", `${cO}px`), BO.set(wO, cO)), (0, kO.J)(wO, RO, KO, {
        shift: "--touch-keys-above-shift",
        riseClass: "KeysAboveUp",
        rise: "--touch-keys-above-rise"
      })
    }
  },
  11884: (OO, yO, EO) => {
    EO.d(yO, {
      b: () => vO,
      f: () => sO
    });
    var kO = EO(58),
      LO = EO(24),
      zO = EO(11854),
      nO = EO(4185),
      dO = EO(11874),
      BO = EO(5910),
      HO = EO(1280),
      QO = EO(11872),
      hO = EO(11881),
      VO = EO(11866);
    const tO = 8,
      gO = 10,
      wO = 6.5;

    function bO(OO) {
      var yO, EO, kO, LO;
      const zO = OO.querySelector(".BottomMiddleElements"),
        nO = null === zO || void 0 === zO || null === (yO = zO.querySelector(".HotBarContainer.Touch .HotBarGameItemsContainer")) || void 0 === yO ? void 0 : yO.getBoundingClientRect();
      if (!zO || !nO || 0 === nO.width || zO.classList.contains("TouchInventoryOpen")) return;
      const BO = null === (EO = zO.querySelector(":scope > .AuraBarWrapper")) || void 0 === EO ? void 0 : EO.getBoundingClientRect(),
        HO = parseFloat(null !== (kO = null === (LO = OO.defaultView) || void 0 === LO ? void 0 : LO.getComputedStyle(OO.documentElement).fontSize) && void 0 !== kO ? kO : "") || 16,
        hO = [...(0, QO.z)(zO), ...Array.from(zO.querySelectorAll(QO.i)), ...Array.from(zO.querySelectorAll(".HotBarContainer.Touch .TouchInventoryKey"))].map((OO => OO.classList.contains("TouchInventoryKey") ? (0, dO.i)(OO) : OO.getBoundingClientRect())).filter((OO => null !== OO && OO.right > OO.left && OO.bottom > OO.top)),
        VO = BO && BO.height > 0 ? null : function(OO) {
          let {
            slotsLeft: yO,
            slotsRight: EO,
            slotsTop: kO,
            reach: LO,
            minRoom: zO,
            boxes: nO
          } = OO, dO = EO + tO;
          for (const HO of nO) HO.left < EO && HO.right > yO && HO.top < kO && HO.bottom > kO - LO && (dO = Math.min(dO, HO.left));
          const BO = Math.floor(dO - tO - yO);
          return BO >= zO ? BO : null
        }({
          slotsLeft: nO.left,
          slotsRight: nO.right,
          slotsTop: nO.top,
          reach: wO * HO,
          minRoom: gO * HO,
          boxes: hO
        }),
        bO = null === VO ? "" : `${VO}px`;
      zO.style.getPropertyValue("--selected-name-room") !== bO && (0, QO.N)(zO, "NameOverSlots", "--selected-name-room", VO)
    }
    var DO = EO(11886);

    function UO(OO) {
      var yO, EO, kO, LO;
      let zO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : yO => (0, QO.F)({
        ...OO,
        ...yO
      });
      if (OO.shopMoved) return {
        overSlots: !0,
        shift: (0, QO.O)({
          start: OO.slotsLeft,
          end: OO.slotsRight,
          width: OO.width,
          zoneRight: OO.zoneRight
        }),
        rise: null
      };
      const nO = null !== (yO = OO.endLift) && void 0 !== yO ? yO : 0,
        dO = Math.min(null !== (EO = OO.roomWidth) && void 0 !== EO ? EO : OO.width, OO.width),
        BO = Math.min(null !== (kO = OO.roomHeight) && void 0 !== kO ? kO : OO.height, OO.height),
        HO = nO > 0 || dO !== OO.width || BO !== OO.height,
        hO = {
          left: OO.endRight - dO,
          right: OO.endRight,
          height: BO,
          besideBottom: OO.endBottom,
          judge: HO
        },
        VO = function(OO, yO, EO, kO) {
          const LO = QO.d;
          return cO(OO, yO, EO, kO, OO.touchKeys, LO, (OO => ({
            left: yO.left - LO,
            top: OO - yO.height - LO,
            right: yO.right + LO,
            bottom: OO + LO
          })))
        }(OO, hO, zO(hO), zO);
      if (!HO) return {
        overSlots: !1,
        shift: 0,
        rise: RO(OO, KO(OO, hO, VO, zO))
      };
      const tO = OO.endBottom - nO,
        gO = null === VO ? tO : Math.min(tO, OO.rowTop - VO),
        wO = {
          left: OO.endRight - OO.width,
          right: OO.endRight,
          height: OO.height,
          besideBottom: gO
        },
        bO = gO === tO ? zO(wO) : null !== (LO = zO(wO)) && void 0 !== LO ? LO : Math.ceil(OO.rowTop - gO);
      return {
        overSlots: !1,
        shift: 0,
        rise: RO(OO, KO(OO, wO, bO, zO))
      }
    }

    function RO(OO, yO) {
      return null === yO ? null : Math.min(yO, Math.max(0, Math.floor(OO.rowTop - OO.height)))
    }

    function KO(OO, yO, EO, kO) {
      var LO;
      const zO = yO.right - Math.max(OO.width, FO);
      return cO(OO, yO, EO, kO, null !== (LO = OO.keyFaces) && void 0 !== LO ? LO : [], QO.f, (EO => ({
        left: zO,
        top: EO - Math.max(OO.height, FO),
        right: yO.right,
        bottom: EO
      })))
    }

    function cO(OO, yO, EO, kO, LO, zO, nO) {
      return (0, QO.H)(EO, LO, (EO => nO(null === EO ? yO.besideBottom : OO.rowTop - EO)), (EO => {
        var LO;
        const nO = EO - zO;
        return null !== (LO = kO({
          ...yO,
          besideBottom: nO,
          judge: !0
        })) && void 0 !== LO ? LO : Math.ceil(OO.rowTop - nO)
      }))
    }
    const FO = 36,
      fO = 6,
      GO = new WeakMap,
      ZO = new WeakMap;

    function vO(OO) {
      let {
        inGame: yO = !0
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      JO(OO) && JO(OO), (0, VO.e)(OO), (0, DO.d)(OO), yO && (0, hO.i)(OO), (0, QO.v)(OO), bO(OO)
    }

    function JO(OO) {
      var yO, EO, kO;
      const LO = OO.documentElement.classList,
        zO = (0, hO.j)(OO.documentElement, "shop");
      if (!(0, QO.t)(LO) || zO && (null === (yO = OO.defaultView) || void 0 === yO || null === (EO = yO.matchMedia) || void 0 === EO || !EO.call(yO, HO.b).matches)) return !1;
      const nO = OO.querySelector(".HotBarContainer.Touch .TouchInventoryKey.ShopKey"),
        dO = null === nO || void 0 === nO ? void 0 : nO.parentElement,
        BO = null === nO || void 0 === nO ? void 0 : nO.closest(".BottomMiddleElements"),
        VO = null === BO || void 0 === BO ? void 0 : BO.querySelector(".HotBarContainer.Touch .HotBarGameItemsContainer");
      if (!nO || !dO || !BO || !VO || BO.classList.contains("TouchInventoryOpen")) return !1;
      const tO = nO.getBoundingClientRect(),
        gO = function(OO) {
          const yO = OO.querySelector(".BagKey"),
            EO = yO.offsetHeight;
          if (0 === EO) return null;
          const kO = OO.getBoundingClientRect(),
            LO = Math.max(0, yO.getBoundingClientRect().height - EO);
          return {
            right: kO.right,
            bottom: kO.bottom - EO - fO,
            lift: LO
          }
        }(dO);
      if (0 === tO.width || null === gO) return !1;
      const wO = VO.getBoundingClientRect(),
        bO = dO.getBoundingClientRect().top,
        DO = GO.get(BO),
        RO = (0, QO.z)(BO),
        KO = UO({
          slotsLeft: wO.left,
          slotsRight: wO.right,
          width: tO.width,
          height: tO.height,
          roomWidth: nO.offsetWidth || tO.width,
          roomHeight: nO.offsetHeight || tO.height,
          zoneRight: (0, QO.p)(OO),
          rowTop: bO,
          obstacles: [],
          endRight: gO.right,
          endBottom: gO.bottom,
          endLift: gO.lift,
          touchKeys: jO(OO),
          keyFaces: pO(OO),
          shopMoved: zO
        }, (OO => {
          var yO, EO;
          return (0, QO.r)(ZO, BO, {
            ...OO,
            rowTop: bO,
            obstacles: RO
          }, `end ${Math.round(gO.bottom-OO.besideBottom)}:${Math.round(OO.right-OO.left)}x${Math.round(OO.height)}`, !(null !== (yO = OO.judge) && void 0 !== yO && yO) && !(null !== (EO = null === DO || void 0 === DO ? void 0 : DO.overSlots) && void 0 !== EO && EO))
        }));
      GO.set(BO, KO), (null === DO || void 0 === DO ? void 0 : DO.overSlots) !== KO.overSlots && BO.classList.toggle("ShopOverSlots", KO.overSlots);
      return (0, QO.J)(BO, DO, KO, {
        shift: "--touch-shop-above-shift",
        riseClass: "ShopAboveUp",
        rise: "--touch-shop-above-rise"
      }) || (null !== (kO = null === DO || void 0 === DO ? void 0 : DO.overSlots) && void 0 !== kO && kO) !== KO.overSlots
    }

    function pO(OO) {
      return Array.from(OO.querySelectorAll(mO)).flatMap((OO => {
        const yO = OO.firstElementChild ? (0, dO.e)(OO) : null;
        return yO && yO.right > yO.left && yO.bottom > yO.top ? [yO] : []
      }))
    }
    const mO = ".TouchComponentsButtons .TouchKeyHit:not(.HudPreviewGhost):not(.HudPreviewContextSlot)";

    function jO(OO) {
      return Array.from(OO.querySelectorAll(mO)).flatMap((OO => {
        const yO = OO.getBoundingClientRect();
        return yO.width > 0 && yO.height > 0 ? [(0, zO.m)(yO)] : []
      }))
    }

    function sO(OO, yO, EO) {
      (0, kO.useLayoutEffect)((() => {
        var yO;
        const kO = null === (yO = OO.current) || void 0 === yO ? void 0 : yO.closest(".BottomMiddleElements");
        if (!kO || EO) return;
        const zO = new ResizeObserver((() => {
          gO(!1)
        }));
        let dO = "";
        const HO = new MutationObserver((OO => {
            const yO = (0, DO.e)(OO[0].target);
            yO !== dO && (dO = yO, gO(!1))
          })),
          hO = () => {
            zO.disconnect(), HO.disconnect();
            const OO = document.querySelector(".JoystickZone"),
              yO = null === OO || void 0 === OO ? void 0 : OO.querySelector(".Joystick");
            yO && (dO = (0, DO.e)(yO), HO.observe(yO, {
              attributes: !0,
              attributeFilter: ["class", "style"]
            }));
            for (const EO of [OO, document.querySelector(".BottomRightElements"), kO, kO.querySelector(".HotBarGameItemsContainer"), ...(0, QO.z)(kO), ...kO.querySelectorAll(QO.i)]) EO && zO.observe(EO)
          };
        let VO = null,
          tO = !1;
        const gO = OO => {
            tO ||= OO, VO ??= requestAnimationFrame((() => {
              VO = null, tO && (tO = !1, hO()), vO(document)
            }))
          },
          wO = new MutationObserver((() => {
            gO(!0)
          }));
        wO.observe(kO, {
          childList: !0
        });
        for (const OO of (0, QO.B)(kO)) wO.observe(OO, {
          childList: !0,
          subtree: !0
        });
        vO(document), hO();
        const bO = () => {
            gO(!0)
          },
          UO = [(0, LO.n)(nO.c, bO), (0, LO.n)(BO.e, bO)],
          RO = new MutationObserver((() => {
            gO(!1)
          }));
        return OO.current && RO.observe(OO.current, {
          attributes: !0,
          attributeFilter: ["data-pressing"],
          subtree: !0
        }), () => {
          RO.disconnect(), null !== VO && cancelAnimationFrame(VO), zO.disconnect(), HO.disconnect(), wO.disconnect();
          for (const OO of UO) OO()
        }
      }), [OO, yO, EO])
    }
  },
  11886: (OO, yO, EO) => {
    EO.d(yO, {
      d: () => bO,
      e: () => wO
    });
    var kO = EO(11854),
      LO = EO(11872),
      zO = EO(11881),
      nO = EO(11866),
      dO = EO(6398);
    const BO = 36;

    function HO(OO, yO, EO, zO) {
      var nO, dO;
      let BO = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : LO.d;
      if (!yO) return {
        x: 0,
        y: 0
      };
      const HO = {
        left: yO.left - BO,
        top: yO.top - BO,
        right: yO.right + BO,
        bottom: yO.bottom + BO
      };
      if (!(0, kO.t)(OO, HO, 0)) return {
        x: 0,
        y: 0
      };
      const QO = [{
          x: 0,
          y: HO.top - OO.bottom
        }, {
          x: 0,
          y: HO.bottom - OO.top
        }, {
          x: HO.left - OO.right,
          y: 0
        }, {
          x: HO.right - OO.left,
          y: 0
        }].sort(((OO, yO) => Math.abs(OO.x) + Math.abs(OO.y) - (Math.abs(yO.x) + Math.abs(yO.y)))),
        hO = yO => ({
          left: OO.left + yO.x,
          top: OO.top + yO.y,
          right: OO.right + yO.x,
          bottom: OO.bottom + yO.y
        }),
        VO = OO => {
          const yO = hO(OO);
          return yO.left >= EO.left && yO.top >= EO.top && yO.right <= EO.right && yO.bottom <= EO.bottom
        },
        tO = null !== (nO = null !== (dO = QO.find((OO => VO(OO) && (OO => !zO.some((yO => (0, kO.t)(hO(OO), yO, 0))))(OO)))) && void 0 !== dO ? dO : QO.find(VO)) && void 0 !== nO ? nO : QO[0];
      return {
        x: Math.round(tO.x),
        y: Math.round(tO.y)
      }
    }

    function QO(OO, yO, EO, zO) {
      let nO = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : LO.d;
      if (!yO || !(0, kO.t)(OO, {
          left: yO.left - nO,
          top: yO.top - nO,
          right: yO.right + nO,
          bottom: yO.bottom + nO
        }, 0)) return {
        x: 0,
        y: 0
      };
      const dO = (0, LO.H)(Math.floor(yO.top - nO - OO.bottom), zO, (yO => ({
        left: OO.left,
        top: OO.top + yO,
        right: OO.right,
        bottom: OO.bottom + yO
      })), (yO => Math.floor(yO - nO - OO.bottom)));
      return OO.top + dO >= EO.top ? {
        x: 0,
        y: dO
      } : {
        x: 0,
        y: 0
      }
    }
    const hO = new WeakMap,
      VO = ["--shop-ring-clear-x", "--shop-ring-clear-y", "--shop-ring-clear-on"];

    function tO(OO, yO) {
      var EO;
      const kO = `${yO.x},${yO.y}`;
      if ((null !== (EO = hO.get(OO)) && void 0 !== EO ? EO : "0,0") !== kO) {
        hO.set(OO, kO);
        for (const [EO, LO] of [
            [VO[0], 0 === yO.x ? "" : `${yO.x}px`],
            [VO[1], 0 === yO.y ? "" : `${yO.y}px`],
            [VO[2], "0,0" === kO ? "" : "1"]
          ]) "" === LO ? OO.style.removeProperty(EO) : OO.style.setProperty(EO, LO)
      }
    }
    const gO = [".HotBarContainer.Touch .HotBarGameItemsContainer", ".TouchComponentsButtons .TouchKeyHit:not(.HudPreviewGhost):not(.HudPreviewContextSlot)", ".TouchSprintHit:not(.HudPreviewGhost)"].join(", ");

    function wO(OO) {
      const {
        classList: yO,
        style: EO
      } = OO, kO = yO.contains("Resting") || yO.contains("AutorunHome");
      return [yO.contains("Resting"), kO, EO.display, EO.width, kO ? EO.transform : "" !== EO.transform].join("|")
    }

    function bO(OO) {
      var yO;
      const EO = OO.documentElement.classList,
        kO = OO.querySelector(".HotBarContainer.Touch .TouchInventoryKey.ShopKey"),
        hO = null === kO || void 0 === kO ? void 0 : kO.closest(".BottomMiddleElements"),
        VO = null !== hO && void 0 !== hO ? hO : OO.querySelector(".BottomMiddleElements"),
        wO = OO.defaultView,
        bO = (0, zO.j)(OO.documentElement, "shop"),
        DO = (0, LO.t)(EO) && !bO;
      if (!kO || !hO || !wO || !EO.contains("TouchHotbar") || bO || !DO && (!EO.contains("TouchHotbarKeysAbove") || !0 !== (null === (yO = wO.matchMedia) || void 0 === yO ? void 0 : yO.call(wO, nO.c).matches)) || "hidden" === getComputedStyle(kO).visibility) return void(VO && tO(VO, {
        x: 0,
        y: 0
      }));
      if (kO.closest(".InventoryOpen") || OO.querySelector(".HotBarContainer.Touch .TouchInventoryKey[data-pressing]")) return;
      const UO = function(OO, yO) {
        const EO = OO.querySelector(".JoystickZone .Joystick"),
          kO = null === EO || void 0 === EO ? void 0 : EO.closest(".JoystickZone");
        if (!EO || !kO) return null;
        const LO = EO.classList.contains("Resting"),
          zO = LO && OO.documentElement.classList.contains(dO.b),
          nO = function(OO) {
            let {
              resting: yO,
              shown: EO,
              placed: kO
            } = OO;
            return yO ? EO ? "drawn" : "none" : EO ? kO ? "hold" : "drawn" : "placeholder"
          }({
            resting: LO || EO.classList.contains("AutorunHome"),
            shown: !zO && "none" !== yO.getComputedStyle(EO).display,
            placed: "" !== EO.style.transform
          });
        if ("hold" === nO || "none" === nO) return "hold" === nO ? "hold" : null;
        const BO = kO.getBoundingClientRect();
        if (0 === BO.width || 0 === BO.height) return null;
        const HO = "drawn" === nO && (LO || EO.classList.contains("AutorunHome")) ? function(OO, yO) {
          const EO = /^translate\((-?[\d.]+)px, (-?[\d.]+)px\)$/.exec(OO.style.transform),
            kO = parseFloat(OO.style.width);
          if (!EO || !(kO > 0)) return null;
          const LO = yO.left + Number(EO[1]),
            zO = yO.top + Number(EO[2]);
          return {
            left: LO,
            top: zO,
            right: LO + kO,
            bottom: zO + kO
          }
        }(EO, BO) : null;
        if (HO) return HO;
        if ("drawn" === nO) {
          var QO;
          const OO = (null !== (QO = EO.querySelector(".JoystickBase")) && void 0 !== QO ? QO : EO).getBoundingClientRect();
          return OO.width > 0 ? {
            left: OO.left,
            top: OO.top,
            right: OO.right,
            bottom: OO.bottom
          } : null
        }
        const hO = parseFloat(EO.style.width);
        if (!(hO > 0)) return null;
        const VO = BO.left + .15 * yO.innerWidth,
          tO = BO.top + .5 * yO.innerHeight;
        return {
          left: VO,
          top: tO,
          right: VO + hO,
          bottom: tO + hO
        }
      }(OO, wO);
      if ("hold" === UO) return;
      tO(hO, {
        x: 0,
        y: 0
      });
      const RO = (0, zO.c)(kO);
      if (0 === RO.width) return;
      const KO = {
          left: Math.min(RO.left, RO.right - BO),
          top: Math.min(RO.top, RO.bottom - BO),
          right: RO.right,
          bottom: RO.bottom
        },
        cO = OO.querySelector(".HotBarContainer.Touch .TouchInventoryKey.BagKey"),
        FO = cO && "hidden" !== getComputedStyle(cO).visibility ? (0, zO.c)(cO) : null,
        fO = FO && FO.width > 0 && FO.height > 0 ? [{
          left: FO.left,
          top: Math.min(FO.top, FO.bottom - BO),
          right: Math.max(FO.right, FO.left + BO),
          bottom: FO.bottom
        }] : [],
        GO = DO ? (0, LO.z)(hO) : [],
        ZO = fO.concat(Array.from(OO.querySelectorAll(gO)).concat(GO).flatMap((OO => {
          const yO = OO.getBoundingClientRect();
          return yO.width > 0 && yO.height > 0 ? [{
            left: yO.left,
            top: yO.top,
            right: yO.right,
            bottom: yO.bottom
          }] : []
        })));
      tO(hO, (DO ? QO : HO)(KO, UO, {
        left: 0,
        top: 0,
        right: wO.innerWidth,
        bottom: wO.innerHeight
      }, ZO))
    }
  },
  11874: (OO, yO, EO) => {
    EO.d(yO, {
      e: () => VO,
      i: () => hO,
      j: () => wO
    });
    var kO = EO(58),
      LO = EO(24),
      zO = EO(11854),
      nO = EO(4185),
      dO = EO(11864),
      BO = EO(11860),
      HO = EO(5910);

    function QO(OO) {
      const yO = OO.getBoundingClientRect();
      return yO.width > 0 && yO.height > 0 ? (0, zO.m)(yO) : null
    }

    function hO(OO) {
      if (OO.classList.contains("TouchInventoryKey") && OO.classList.contains("Hidden")) return null;
      const yO = OO.ownerDocument.documentElement.classList,
        EO = OO.classList.contains("ShopKey") ? "HudHide-shop" : OO.classList.contains("BagKey") ? "HudHide-bag" : null;
      return null !== EO && (yO.contains(EO) || yO.contains("HudHide-inventory")) ? null : QO(OO)
    }

    function VO(OO) {
      const yO = QO(OO),
        EO = OO.firstElementChild;
      if (null === yO) return null;
      const {
        x: kO,
        y: LO
      } = (0, zO.e)(yO), nO = EO.offsetWidth / 2, dO = EO.offsetHeight / 2;
      return {
        left: kO - nO,
        top: LO - dO,
        right: kO + nO,
        bottom: LO + dO
      }
    }
    const tO = `.TouchInventoryKey, .TouchSprintKey, ${nO.b}`;

    function gO(OO, yO) {
      const EO = yO.map((yO => {
        const EO = OO.ownerDocument.createElement("div");
        return EO.className = `TouchSlotProbe TouchSlot${yO}`, {
          slot: yO,
          probe: EO
        }
      }));
      OO.append(...EO.map((OO => {
        let {
          probe: yO
        } = OO;
        return yO
      })));
      try {
        const kO = EO.map((OO => {
          let {
            slot: yO,
            probe: EO
          } = OO;
          return {
            slot: yO,
            face: QO(EO)
          }
        }));
        if (kO.every((OO => {
            let {
              face: yO
            } = OO;
            return null === yO
          }))) return null;
        const LO = [...OO.querySelectorAll(":scope > .TouchKeyHit")].filter((OO => OO.classList.contains("BoostKey") || !yO.some((yO => OO.classList.contains(`TouchSlot${yO}`))))).map(VO),
          nO = [...OO.ownerDocument.querySelectorAll(tO)].map(hO);
        return function(OO, yO) {
          const EO = [...yO],
            kO = [],
            LO = [];
          for (const {
              face: dO,
              slot: HO
            }
            of OO) null !== dO && (EO.some((OO => (0, zO.t)(dO, OO, BO.b))) ? LO.push(HO) : (kO.push(HO), EO.push(dO)));
          const nO = [...kO, ...LO];
          return OO.map((OO => {
            let {
              slot: yO,
              face: EO
            } = OO;
            return null === EO ? yO : nO.shift()
          }))
        }(kO, [...LO, ...nO].filter((OO => null !== OO)))
      } finally {
        for (const {
            probe: OO
          }
          of EO) OO.remove()
      }
    }

    function wO(OO, yO) {
      const [EO, zO] = (0, kO.useState)((() => (0, dO.l)(OO)));
      return (0, kO.useLayoutEffect)((() => {
        var EO;
        const kO = yO.current;
        if (!kO) return;
        const BO = (0, dO.l)(OO),
          QO = () => {
            const OO = gO(kO, BO);
            zO((yO => {
              const EO = null !== OO && void 0 !== OO ? OO : yO.length === BO.length ? yO : BO;
              return EO.join() === yO.join() ? yO : EO
            }))
          };
        QO(), window.addEventListener("resize", QO);
        const hO = "undefined" === typeof ResizeObserver ? null : new ResizeObserver(QO);
        null === hO || void 0 === hO || hO.observe(null !== (EO = kO.closest(".BottomRightElements")) && void 0 !== EO ? EO : kO);
        const VO = [(0, LO.n)(nO.c, QO), (0, LO.n)(HO.e, QO), (0, LO.n)(nO.p, QO)];
        return () => {
          window.removeEventListener("resize", QO), null === hO || void 0 === hO || hO.disconnect();
          for (const OO of VO) OO()
        }
      }), [OO, yO]), EO.length === (0, dO.l)(OO).length ? EO : (0, dO.l)(OO)
    }
  },
  11854: (OO, yO, EO) => {
    EO.d(yO, {
      A: () => nO,
      D: () => bO,
      F: () => hO,
      J: () => BO,
      M: () => VO,
      P: () => HO,
      Q: () => gO,
      T: () => zO,
      e: () => LO,
      i: () => dO,
      m: () => kO,
      p: () => wO,
      t: () => tO,
      w: () => QO
    });
    const kO = OO => ({
      left: OO.left,
      top: OO.top,
      right: OO.right,
      bottom: OO.bottom
    });

    function LO(OO) {
      return {
        x: (OO.left + OO.right) / 2,
        y: (OO.top + OO.bottom) / 2
      }
    }

    function zO(OO) {
      return 0 === OO.length ? null : OO.reduce(((OO, yO) => ({
        left: Math.min(OO.left, yO.left),
        top: Math.min(OO.top, yO.top),
        right: Math.max(OO.right, yO.right),
        bottom: Math.max(OO.bottom, yO.bottom)
      })))
    }

    function nO(OO, yO) {
      const EO = Math.max(0, (yO - (OO.right - OO.left)) / 2),
        kO = Math.max(0, (yO - (OO.bottom - OO.top)) / 2);
      return {
        left: OO.left - EO,
        top: OO.top - kO,
        right: OO.right + EO,
        bottom: OO.bottom + kO
      }
    }

    function dO(OO, yO) {
      return yO.x >= OO.left && yO.x <= OO.right && yO.y >= OO.top && yO.y <= OO.bottom
    }

    function BO(OO, yO, EO) {
      let kO = null,
        zO = 1 / 0;
      for (const {
          id: LO,
          box: nO
        }
        of yO) {
        const yO = (nO.right - nO.left) * (nO.bottom - nO.top);
        dO(nO, OO) && yO < zO && (zO = yO, kO = LO)
      }
      if (null !== kO) return kO;
      let BO = 1 / 0;
      for (const {
          id: HO,
          box: QO
        }
        of yO) {
        if (!dO(nO(QO, EO), OO)) continue;
        const yO = LO(QO),
          zO = Math.hypot(OO.x - yO.x, OO.y - yO.y);
        zO < BO && (BO = zO, kO = HO)
      }
      return kO
    }

    function HO(OO, yO, EO) {
      return {
        left: EO.left,
        top: EO.top,
        right: OO - EO.right,
        bottom: yO - EO.bottom
      }
    }

    function QO(OO, yO, EO, kO) {
      const LO = (OO, yO, EO) => Math.max(Math.min(yO, 0), Math.min(Math.max(EO, 0), OO));
      return {
        x: LO(yO, kO.left - OO.left, kO.right - OO.right),
        y: LO(EO, kO.top - OO.top, kO.bottom - OO.bottom)
      }
    }

    function hO(OO, yO, EO, kO, LO) {
      const zO = OO.dx * kO + yO,
        nO = OO.dy * LO + EO,
        dO = OO => Math.max(-1, Math.min(1, OO));
      return {
        dx: dO(zO / kO),
        dy: dO(nO / LO)
      }
    }

    function VO(OO, yO, EO, kO) {
      return yO <= 0 || EO <= 0 ? 1 : Math.max(.05, Math.min(1, OO / yO, kO / EO))
    }

    function tO(OO, yO, EO) {
      return Math.min(OO.right, yO.right) - Math.max(OO.left, yO.left) > EO && Math.min(OO.bottom, yO.bottom) - Math.max(OO.top, yO.top) > EO
    }

    function gO(OO, yO) {
      const EO = (OO, yO, EO, kO) => yO - OO > kO - EO ? EO - OO > yO - kO ? kO - yO : EO - OO : OO < EO ? EO - OO : yO > kO ? kO - yO : 0;
      return {
        x: EO(OO.left, OO.right, yO.left, yO.right),
        y: EO(OO.top, OO.bottom, yO.top, yO.bottom)
      }
    }

    function wO(OO, yO, EO) {
      return tO(OO, {
        left: 0,
        top: 0,
        right: yO,
        bottom: EO
      }, 0)
    }

    function bO(OO, yO) {
      let {
        avoid: EO = null,
        bounds: kO = null
      } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {}, LO = 0, zO = 1 / 0;
      return OO.forEach(((OO, nO) => {
        const dO = yO.filter((yO => tO(OO, yO, 0))).length,
          BO = null !== kO && (OO.left < kO.left || OO.top < kO.top || OO.right > kO.right || OO.bottom > kO.bottom),
          HO = dO + (EO && tO(OO, EO, 0) ? 1e3 : 0) + (BO ? 1e6 : 0);
        HO < zO && (LO = nO, zO = HO)
      })), LO
    }
  },
  11849: (OO, yO, EO) => {
    EO.d(yO, {
      A: () => hO,
      c: () => dO,
      f: () => KO,
      h: () => RO,
      l: () => UO,
      m: () => BO,
      o: () => gO,
      p: () => QO,
      q: () => FO,
      r: () => cO,
      v: () => HO,
      w: () => tO,
      y: () => VO
    });
    var kO = EO(11854),
      LO = EO(4134);
    const zO = {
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
        ...Object.fromEntries(LO.E.map((OO => [OO, "menu"])))
      },
      nO = OO => LO.w.filter((yO => zO[yO] === OO)),
      dO = new Set(nO("cluster")),
      BO = new Set(nO("inventory")),
      HO = OO => "inventory" === OO || BO.has(OO),
      QO = OO => {
        const yO = zO[OO];
        return void 0 === yO ? [] : [yO, ...QO(yO)]
      },
      hO = OO => [OO, ...QO(OO)],
      VO = (OO, yO, EO) => "bag" === OO && yO ? EO("inventory") ? ["inventory"] : EO("shop") ? [OO, "shop"] : [OO] : [OO],
      tO = (OO, yO, EO, LO) => {
        const zO = OO => {
          const zO = yO[OO],
            {
              x: nO,
              y: dO
            } = zO && LO(OO) ? (0, kO.Q)(zO, EO) : {
              x: 0,
              y: 0
            };
          return zO && {
            left: zO.left + nO,
            top: zO.top + dO,
            right: zO.right + nO,
            bottom: zO.bottom + dO
          }
        };
        return OO.flatMap((OO => {
          const nO = yO[OO];
          if ("inventory" !== OO || !nO || nO.right - nO.left <= EO.right - EO.left && nO.bottom - nO.top <= EO.bottom - EO.top) return [OO];
          const [dO, BO] = [zO("shop"), zO("bag")];
          return dO && BO && !(0, kO.t)(dO, BO, 0) ? ["shop", "bag"].filter(LO) : [OO]
        }))
      },
      gO = new Map([
        ["cluster", dO],
        ["inventory", BO]
      ]),
      wO = ["cluster"],
      bO = [...wO, ...LO.w.filter((OO => !wO.includes(OO) && !zO[OO]))],
      DO = OO => [OO, ...nO(OO).flatMap(DO)],
      UO = bO.flatMap(DO).map((OO => ({
        id: OO,
        label: `hudLayout:${OO}`,
        ...LO.v[OO],
        parent: zO[OO]
      }))),
      RO = Object.fromEntries(UO.map((OO => [OO.id, OO]))),
      KO = "data-hud-el";

    function cO(OO, yO, EO, kO) {
      const LO = EO(function(OO, yO) {
          return "attack" !== OO || yO ? RO[OO].label : "hudLayout:attackContext"
        }(OO, yO)),
        zO = kO[OO];
      return zO ? EO("hudLayout:slotWithKey", {
        slot: LO,
        key: zO
      }) : LO
    }

    function FO(OO, yO, EO, kO) {
      return OO.map((OO => cO(OO, yO, EO, kO))).join(", ")
    }
  },
  11864: (OO, yO, EO) => {
    EO.d(yO, {
      A: () => HO,
      c: () => BO,
      g: () => nO,
      k: () => zO,
      l: () => dO,
      o: () => tO,
      s: () => QO,
      t: () => VO,
      x: () => hO
    });
    var kO = EO(1238),
      LO = EO(4134);
    const zO = ["J", "C", "A", "P", "U", "X", "G", "Z", "D"],
      nO = {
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

    function dO(OO) {
      return OO ? ["X"] : ["P", "X"]
    }
    const BO = Object.freeze({
      faces: null,
      names: Object.freeze({}),
      shop: !0,
      bag: !0,
      sprint: !0,
      items: null,
      legacyRow: kO.b ? null : Object.freeze({
        rowIcons: LO.E,
        pinnedIcons: Object.freeze({
          rightOfCamera: null,
          leftEnd: null
        })
      })
    });

    function HO(OO) {
      let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      const EO = OO.querySelector(".InGameUi .TouchComponentsButtons");
      if (!EO) return BO;
      const kO = {},
        LO = {};
      for (const BO of zO) {
        const OO = EO.querySelector(`.TouchSlot${BO} > .TouchKey`);
        if (OO) {
          var nO, dO;
          kO[BO] = OO.cloneNode(!0);
          const yO = (null !== (nO = null === (dO = OO.querySelector(".TouchKeyLabel")) || void 0 === dO ? void 0 : dO.textContent) && void 0 !== nO ? nO : "").split(/\s+/).filter((OO => !/[\d\xd7]/.test(OO))).join(" ");
          yO && (LO[BO] = yO)
        }
      }
      const HO = yO => {
          const EO = OO.querySelector(`.InGameUi ${yO}`);
          return null !== EO && !EO.classList.contains("Hidden")
        },
        QO = [...OO.querySelectorAll(".InGameUi .HotBarContainer.Touch .HotBarGameItemsContainer .InvenItem")].map((OO => OO.cloneNode(!0)));
      return {
        faces: Object.keys(kO).length > 0 ? kO : null,
        names: LO,
        shop: HO(".TouchInventoryKey.ShopKey"),
        bag: HO(".TouchInventoryKey.BagKey"),
        sprint: HO(".TouchSprintHit"),
        items: QO.length > 0 ? QO : null,
        legacyRow: yO
      }
    }

    function QO(OO, yO) {
      const {
        faces: EO
      } = OO;
      return null === EO || zO.some((OO => nO[OO] === yO && void 0 !== EO[OO]))
    }

    function hO(OO, yO) {
      const EO = {};
      for (const kO of [...dO(yO), "G"]) {
        const yO = OO.names[kO];
        yO && (EO[nO[kO]] = yO)
      }
      return EO
    }

    function VO(OO, yO) {
      const {
        faces: EO
      } = OO;
      if (null === EO) return [];
      const kO = new Set(Object.keys(EO).map((OO => nO[OO])));
      return dO(yO).filter((OO => !kO.has(nO[OO])))
    }

    function tO(OO, yO) {
      OO.replaceChildren(...[...yO.childNodes].map((OO => OO.cloneNode(!0))))
    }
  },
  11860: (OO, yO, EO) => {
    EO.d(yO, {
      b: () => dO,
      d: () => QO
    });
    var kO = EO(11854),
      LO = EO(11849),
      zO = EO(4134),
      nO = EO(4180);
    const dO = 2,
      BO = new Set(["effects"]),
      HO = (OO, yO, EO) => {
        const kO = (0, LO.p)(yO).includes(OO) ? OO : (0, LO.p)(OO).includes(yO) ? yO : null;
        if (null === kO || "joystick" === kO || "chat" === kO) return !1;
        const dO = kO === OO ? yO : OO;
        if ("menu" === kO) return (0, nO.y)(dO, EO.hudElements[dO]);
        if ("hotbar" !== kO || !(0, LO.v)(dO)) return !0;
        if ((0, zO.K)(EO.hudElements[dO]) || (0, zO.K)(EO.hudElements.inventory)) return !1;
        return !(EO.hudLocked.includes(dO) || EO.hudLocked.includes("inventory")) || (0, zO.I)(EO.hudElements.hotbar)
      };

    function QO(OO, yO, EO) {
      let QO = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const hO = OO => (0, LO.A)(OO).some((OO => (0, zO.u)(EO.hudElements, OO) || (0, nO.u)(OO, EO, QO)));
      if (hO(OO) || BO.has(OO)) return [];
      const VO = OO => {
          var yO, kO;
          return "shop" === OO && 1 !== (null !== (yO = null === (kO = EO.hudElements.bag) || void 0 === kO ? void 0 : kO[2]) && void 0 !== yO ? yO : 1) || (0, LO.A)(OO).some((OO => void 0 !== EO.hudElements[OO]))
        },
        tO = LO.o.get(OO),
        gO = yO.filter((yO => {
          let {
            id: EO
          } = yO;
          return tO ? tO.has(EO) && !hO(EO) : EO === OO
        })),
        wO = new Set;
      for (const LO of yO) LO.id === OO || null !== tO && void 0 !== tO && tO.has(LO.id) || wO.has(LO.id) || hO(LO.id) || BO.has(LO.id) || gO.some((OO => {
        let {
          id: yO,
          box: zO
        } = OO;
        return !HO(yO, LO.id, EO) && (VO(yO) || VO(LO.id)) && (0, kO.t)(zO, LO.box, dO)
      })) && wO.add(LO.id);
      return [...wO]
    }
  },
  9256: (OO, yO, EO) => {
    EO.d(yO, {
      d: () => zO,
      e: () => hO
    });
    var kO = EO(58);
    const LO = "data-tab-swipe-ignore",
      zO = {
        [LO]: ""
      },
      nO = 60,
      dO = 2.5,
      BO = 700,
      HO = 24,
      QO = `input, textarea, select, [contenteditable], [${LO}]`;

    function hO(OO, yO, EO) {
      const LO = (0, kO.useRef)(EO);
      LO.current = EO, (0, kO.useEffect)((() => {
        const EO = OO.current;
        if (!yO || null === EO) return;
        let kO = null;
        const zO = OO => {
            kO = null;
            const yO = OO.touches[0];
            1 !== OO.touches.length || !(OO.target instanceof Element) || yO.clientX < HO || yO.clientX > window.innerWidth - HO || null !== OO.target.closest(QO) || (kO = {
              x: yO.clientX,
              y: yO.clientY,
              time: OO.timeStamp,
              target: OO.target
            })
          },
          hO = OO => {
            const yO = kO;
            if (kO = null, null === yO || OO.touches.length > 0 || OO.timeStamp - yO.time > BO) return;
            const zO = OO.changedTouches[0],
              HO = zO.clientX - yO.x,
              QO = zO.clientY - yO.y;
            Math.abs(HO) >= nO && Math.abs(HO) >= dO * Math.abs(QO) && ! function(OO, yO) {
              for (let EO = OO; null !== EO && EO !== yO; EO = EO.parentElement)
                if (EO.scrollWidth > EO.clientWidth + 1) {
                  const OO = getComputedStyle(EO).overflowX;
                  if ("auto" === OO || "scroll" === OO) return !0
                } return !1
            }(yO.target, EO) && LO.current(HO < 0 ? 1 : -1)
          },
          VO = () => {
            kO = null
          };
        return EO.addEventListener("touchstart", zO, {
          passive: !0
        }), EO.addEventListener("touchend", hO, {
          passive: !0
        }), EO.addEventListener("touchcancel", VO, {
          passive: !0
        }), () => {
          EO.removeEventListener("touchstart", zO), EO.removeEventListener("touchend", hO), EO.removeEventListener("touchcancel", VO)
        }
      }), [OO, yO])
    }
  },
  11537: (OO, yO, EO) => {
    EO.d(yO, {
      d: () => LO,
      f: () => kO
    });
    const kO = "controllerOpenKeyboard",
      LO = "controllerKeyboardVisible"
  },
  11669: (OO, yO, EO) => {
    EO.d(yO, {
      e: () => DO,
      h: () => cO,
      l: () => KO,
      p: () => RO,
      q: () => FO,
      u: () => fO
    });
    var kO = EO(404),
      LO = EO(58),
      zO = EO(1759),
      nO = EO(1358),
      dO = EO(24),
      BO = EO(32),
      HO = EO(11660);
    const QO = "quickChatPhrases",
      hO = "quickChatCustomPhrasesChanged",
      VO = {
        "quickChat:gg": "gg",
        "quickChat:hi": "hi",
        "quickChat:thanks": "thanks",
        "quickChat:gl": "gl",
        "quickChat:brb": "brb",
        "quickChat:yes": "yes",
        "quickChat:no": "no",
        "quickChat:help": "help"
      },
      tO = OO => {
        if ("string" !== typeof OO) return null;
        const yO = OO.trim().slice(0, kO.Dc).trim();
        return "" === yO || yO.startsWith("/") ? null : yO
      },
      gO = OO => {
        const yO = {};
        if (!Array.isArray(OO)) return yO;
        for (const EO of OO) {
          if (!Array.isArray(EO)) continue;
          const OO = HO.c.find((OO => VO[OO] === EO[0])),
            kO = tO(EO[1]);
          void 0 !== OO && null !== kO && (yO[OO] = kO)
        }
        return yO
      };
    let wO = gO(BO.i.getItem(QO));
    const bO = () => {
      wO = gO(BO.i.getItem(QO))
    };
    "undefined" !== typeof window && window.addEventListener("storage", (OO => {
      OO.key !== BO.i.userKeyToStorageKey(QO) && null !== OO.key || (bO(), dO.l.Bh(hO, wO))
    }));
    const DO = () => wO,
      UO = OO => {
        wO = OO;
        const yO = (OO => HO.c.flatMap((yO => {
          const EO = OO[yO];
          return void 0 === EO ? [] : [
            [VO[yO], EO]
          ]
        })))(OO);
        0 === yO.length ? BO.i.removeItem(QO) : BO.i.setItem(QO, yO), dO.l.Bh(hO, OO)
      },
      RO = (OO, yO, EO) => {
        const kO = tO(yO),
          LO = {
            ...wO
          };
        null === kO || kO === EO ? delete LO[OO] : LO[OO] = kO, LO[OO] !== wO[OO] && UO(LO)
      },
      KO = OO => {
        if (void 0 !== wO[OO]) {
          const yO = {
            ...wO
          };
          delete yO[OO], UO(yO)
        }
      },
      cO = () => {
        Object.keys(wO).length > 0 && UO({})
      },
      FO = () => (0, zO.k)(hO, wO),
      fO = () => {
        const {
          t: OO
        } = (0, nO.B)(), yO = FO();
        return (0, LO.useMemo)((() => HO.c.map((EO => {
          var kO;
          return null !== (kO = yO[EO]) && void 0 !== kO ? kO : OO(EO)
        }))), [OO, yO])
      }
  },
  11660: (OO, yO, EO) => {
    EO.d(yO, {
      b: () => zO,
      c: () => kO,
      f: () => LO
    });
    const kO = ["quickChat:gg", "quickChat:hi", "quickChat:thanks", "quickChat:gl", "quickChat:brb", "quickChat:yes", "quickChat:no", "quickChat:help"];
    const LO = new class {
        constructor() {
          this.lastSendMs = -1 / 0
        }
        claim(OO) {
          return !(OO - this.lastSendMs < 2e3) && (this.lastSendMs = OO, !0)
        }
        nextClaimMs() {
          return this.lastSendMs + 2e3
        }
      },
      zO = (OO, yO, EO) => {
        if (!OO.startsWith("/")) return [];
        const kO = [];
        for (let LO = yO.length - 1; LO >= 0 && kO.length < EO; LO--) {
          const EO = yO[LO].trim();
          EO.startsWith(OO) && EO !== OO && !kO.includes(EO) && kO.push(EO)
        }
        return kO
      }
  },
  11824: (OO, yO, EO) => {
    EO.d(yO, {
      c: () => dO,
      g: () => BO
    });
    var kO = EO(21),
      LO = EO(1611),
      zO = EO(92);
    const nO = {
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

    function dO() {
      return (0, zO.isMobile)() && "function" === typeof navigator.vibrate
    }
    const BO = new class {
      constructor(OO) {
        this.deps = OO, this.lastAt = new Map, this.lastAnyAt = -1 / 0, this.playingUntil = -1 / 0, this.playingPriority = 0
      }
      play(OO, yO) {
        var EO;
        if (!this.deps.enabled()) return;
        const kO = nO[OO],
          LO = null !== yO && void 0 !== yO ? yO : kO.pattern;
        if (null === LO) return void console.warn("No vibration pattern for", OO);
        const zO = this.deps.now();
        zO - this.lastAnyAt < 40 && kO.priority < this.playingPriority || zO - (null !== (EO = this.lastAt.get(OO)) && void 0 !== EO ? EO : -1 / 0) < kO.minGapMs || zO < this.playingUntil && kO.priority < this.playingPriority || (this.lastAt.set(OO, zO), this.lastAnyAt = zO, this.playingUntil = zO + LO.reduce(((OO, yO) => OO + yO), 0), this.playingPriority = kO.priority, this.deps.vibrate(LO))
      }
    }({
      vibrate: OO => {
        navigator.vibrate([...OO])
      },
      now: () => performance.now(),
      enabled: () => dO() && kO.e.get("isTouchScreen") && kO.e.get("clientEscMenuOptions").vibration && !(0, LO.f)()
    })
  },
  11721: (OO, yO, EO) => {
    EO.d(yO, {
      e: () => zO,
      h: () => LO
    });
    let kO = null;

    function LO() {
      kO = performance.now()
    }

    function zO() {
      return kO
    }
  },
  11812: (OO, yO, EO) => {
    EO.d(yO, {
      c: () => LO,
      g: () => nO,
      k: () => dO,
      l: () => BO
    });
    var kO = EO(24);
    const LO = "touchSprintChanged";
    let zO = !0;

    function nO() {
      return zO
    }

    function dO(OO) {
      OO !== zO && (zO = OO, kO.l.Bh(LO, OO))
    }

    function BO(OO, yO) {
      return null !== OO && null !== yO && OO > yO
    }
  },
  11658: (OO, yO, EO) => {
    function kO(OO, yO) {
      return !OO.hidden && (yO || !OO.isRewardedAd)
    }

    function LO(OO) {
      return "object" === typeof OO ? OO.option : OO
    }

    function zO(OO, yO) {
      var EO;
      if ("dropdown" === (null === (EO = OO.userInput) || void 0 === EO ? void 0 : EO.type) && "object" === typeof OO.userInput.dropdownOptions[0]) {
        for (const EO of OO.userInput.dropdownOptions)
          if (LO(EO) === yO) return "object" === typeof EO ? EO.cost : OO.cost;
        console.error("Didn't find matching option for dropdown item. Item:", OO, "input:", yO)
      }
      return OO.cost
    }

    function nO(OO, yO, EO) {
      var kO;
      const LO = null !== (kO = EO.excludedPlayers) && void 0 !== kO ? kO : [yO];
      return OO.filter((OO => !LO.includes(OO)))
    }
    EO.d(yO, {
      b: () => zO,
      c: () => LO,
      d: () => nO,
      e: () => kO
    })
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);