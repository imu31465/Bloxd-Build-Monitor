export const id = 185;
export const ids = [185];
export const modules = {
  12125: (YY, QY, bY) => {
    bY.d(QY, {
      c: () => yY,
      g: () => VY,
      h: () => CY,
      i: () => pY
    });
    var lY = bY(12088),
      HY = bY(4293);
    const vY = [{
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
      qY = ".HotBarContainer.Touch .TouchInventoryKeys";

    function BY(YY) {
      return vY.find((QY => YY.matches(QY.key)))
    }

    function VY(YY) {
      var QY, bY;
      return null !== (QY = null === (bY = BY(YY)) || void 0 === bY ? void 0 : bY.id) && void 0 !== QY ? QY : null
    }

    function yY(YY) {
      const QY = YY.getBoundingClientRect(),
        bY = function(YY) {
          var QY;
          const bY = BY(YY),
            lY = null === (QY = YY.parentElement) || void 0 === QY ? void 0 : QY.style;
          return bY && lY ? {
            x: parseFloat(lY.getPropertyValue(bY.x)) || 0,
            y: parseFloat(lY.getPropertyValue(bY.y)) || 0
          } : {
            x: 0,
            y: 0
          }
        }(YY);
      return {
        left: QY.left - bY.x,
        top: QY.top - bY.y,
        right: QY.right - bY.x,
        bottom: QY.bottom - bY.y,
        width: QY.width,
        height: QY.height,
        move: bY
      }
    }

    function pY(YY, QY) {
      return YY.classList.contains((0, HY.M)(QY))
    }

    function ZY(YY, QY) {
      return ["hotbar", "inventory", QY].some((QY => YY.classList.contains((0, HY.M)(QY)) || "" !== YY.style.getPropertyValue((0, HY.P)(QY))))
    }

    function fY(YY) {
      return Math.abs(YY) < 1 ? 0 : Math.round(YY)
    }

    function CY(YY) {
      let QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : function(YY) {
        var QY;
        const bY = YY.defaultView;
        if (!bY || !YY.body) return null;
        let lY = oY.get(YY);
        null !== (QY = lY) && void 0 !== QY && QY.isConnected || (lY = YY.createElement("div"), lY.setAttribute("aria-hidden", "true"), lY.style.cssText = "position: fixed; inset: var(--hud-inset-top) var(--hud-inset-right) var(--hud-inset-bottom) var(--hud-inset-left); visibility: hidden; pointer-events: none", YY.body.appendChild(lY), oY.set(YY, lY));
        const HY = lY.getBoundingClientRect();
        if (HY.width <= 0 || HY.height <= 0) return null;
        return {
          top: HY.top,
          right: bY.innerWidth - HY.right,
          bottom: bY.innerHeight - HY.bottom,
          left: HY.left
        }
      }(YY);
      const bY = YY.querySelector(qY),
        HY = YY.defaultView;
      if (!bY || !HY || null === QY || bY.classList.contains("InventoryOpen") || bY.closest(".TouchInventoryOpen") || bY.querySelector("[data-pressing]")) return;
      const BY = (0, lY.B)(HY.innerWidth, HY.innerHeight, QY),
        VY = vY.map((QY => {
          var lY;
          const HY = bY.querySelector(QY.key),
            vY = HY ? yY(HY) : null;
          return {
            vars: QY,
            was: null !== (lY = null === vY || void 0 === vY ? void 0 : vY.move) && void 0 !== lY ? lY : {
              x: 0,
              y: 0
            },
            box: vY && vY.width > 0 && vY.height > 0 ? vY : null,
            placed: ZY(YY.documentElement, QY.id),
            ownMove: pY(YY.documentElement, QY.id)
          }
        })),
        [CY, FY] = VY,
        xY = CY.box && FY.box && !CY.ownMove && !FY.ownMove && (CY.placed || FY.placed) && CY.box.left < FY.box.right && FY.box.left < CY.box.right ? (0, lY.F)([CY.box, FY.box]) : null;
      for (const {
          vars: vY,
          was: qY,
          box: yY,
          placed: pY
        }
        of VY) {
        let YY = {
          x: 0,
          y: 0
        };
        if (pY && !yY) continue;
        const QY = null !== xY && void 0 !== xY ? xY : pY ? yY : null;
        if (QY) {
          const bY = (0, lY.E)(QY, BY);
          YY = {
            x: fY(bY.x),
            y: fY(bY.y)
          }
        }
        YY.x === qY.x && YY.y === qY.y || (0 === YY.x && 0 === YY.y ? (bY.style.removeProperty(vY.x), bY.style.removeProperty(vY.y), vY.on && bY.style.removeProperty(vY.on)) : (bY.style.setProperty(vY.x, `${YY.x}px`), bY.style.setProperty(vY.y, `${YY.y}px`), vY.on && bY.style.setProperty(vY.on, "1")))
      }
    }
    const oY = new WeakMap
  },
  12109: (YY, QY, bY) => {
    bY.d(QY, {
      A: () => xY,
      B: () => oY,
      E: () => pY,
      I: () => FY,
      J: () => PY,
      M: () => rY,
      N: () => ZY,
      d: () => HY,
      g: () => vY,
      h: () => KY,
      j: () => VY,
      k: () => BY,
      m: () => qY,
      n: () => AY,
      o: () => fY,
      q: () => mY,
      t: () => yY,
      x: () => GY
    });
    var lY = bY(12118);
    const HY = 6,
      vY = 4,
      qY = ["HudMove-inventory", "HudLocked-inventory"],
      BY = ["HudMove-inventory", "HudMove-shop", "HudMove-bag"],
      VY = [...qY, "HudMove-shop", "HudMove-bag"];

    function yY(YY) {
      return YY.contains("TouchHotbar") && !YY.contains("TouchHotbarKeysAbove") && !qY.some((QY => YY.contains(QY)))
    }

    function pY(YY) {
      let {
        left: QY,
        right: bY,
        height: lY,
        rowTop: qY,
        besideBottom: BY,
        obstacles: VY
      } = YY;
      const yY = VY.filter((YY => YY.left < bY + HY && YY.right > QY - HY));
      let pY = BY;
      for (let HY = 0; HY <= yY.length; HY++) {
        const YY = yY.filter((YY => YY.top < pY + vY && YY.bottom > pY - lY - vY));
        if (0 === YY.length) break;
        pY = Math.min(...YY.map((YY => YY.top))) - vY
      }
      return pY === BY ? null : Math.ceil(qY - pY)
    }

    function ZY(YY) {
      let {
        start: QY,
        end: bY,
        width: lY,
        zoneRight: vY
      } = YY;
      const qY = Math.max(0, Math.floor(bY - QY - lY));
      return null === vY ? 0 : Math.min(qY, Math.max(0, Math.ceil(vY + HY - QY)))
    }

    function fY(YY) {
      var QY;
      const bY = YY.querySelector(".JoystickZone"),
        lY = null === bY || void 0 === bY ? void 0 : bY.getBoundingClientRect();
      if (!bY || !lY || 0 === lY.width) return null;
      const HY = null === (QY = bY.parentElement) || void 0 === QY ? void 0 : QY.getBoundingClientRect();
      return HY && HY.width > 0 ? Math.min(lY.right, HY.left + HY.width * CY) : lY.right
    }
    const CY = .35;

    function oY(YY) {
      return Array.from(YY.children).filter((YY => !YY.classList.contains("HotBarRow")))
    }

    function FY(YY, QY, bY, lY) {
      let HY = YY;
      for (let vY = 0; vY < QY.length; vY++) {
        const YY = bY(HY),
          vY = QY.filter((QY => QY.left < YY.right && QY.right > YY.left && QY.top < YY.bottom && QY.bottom > YY.top));
        if (0 === vY.length) break;
        HY = lY(Math.min(...vY.map((YY => YY.top))))
      }
      return HY
    }

    function xY(YY) {
      return function(YY) {
        const QY = [],
          bY = (YY, lY) => {
            const HY = YY.getBoundingClientRect();
            if (HY.width > 0 && HY.height > 0) QY.push(YY);
            else if (lY < 2)
              for (const QY of Array.from(YY.children)) bY(QY, lY + 1)
          };
        for (const lY of YY) bY(lY, 0);
        return QY
      }(oY(YY).flatMap((YY => YY.classList.contains("AuraBarWrapper") ? [] : YY.classList.contains("BottomScreenStatBarList") ? Array.from(YY.children) : [YY]))).filter((YY => !YY.matches(KY)))
    }
    const KY = "[data-over-keys]",
      eY = 8;

    function DY(YY, QY, bY) {
      const lY = (YY.top + YY.bottom) / 2;
      let HY = YY.bottom;
      for (let qY = 0; qY <= QY.length; qY++) {
        const bY = HY - (YY.bottom - YY.top),
          vY = QY.filter((QY => QY.left < YY.right && QY.right > YY.left && QY.top < HY + eY && QY.bottom > bY));
        if (0 === vY.length) break;
        const qY = vY.reduce(((YY, QY) => QY.top < YY.top ? QY : YY));
        if (qY.top < lY && qY.bottom < YY.bottom) return 0;
        HY = qY.top - eY
      }
      const vY = Math.ceil(YY.bottom - HY);
      return YY.top - vY < bY ? 0 : vY
    }

    function GY(YY) {
      const QY = YY.querySelector(".BottomMiddleElements"),
        bY = QY ? Array.from(QY.querySelectorAll(KY)) : [];
      if (0 === bY.length || YY.querySelector(".HotBarContainer.Touch .TouchInventoryKey[data-pressing]")) return;
      const HY = Array.from(YY.querySelectorAll(".HotBarContainer.Touch .TouchInventoryKey")).map(lY.g).filter((YY => null !== YY));
      for (const lY of bY) {
        const YY = lY.getBoundingClientRect(),
          QY = parseFloat(lY.style.getPropertyValue("--over-keys-lift")) || 0,
          bY = YY.width > 0 ? DY({
            left: YY.left,
            top: YY.top + QY,
            right: YY.right,
            bottom: YY.bottom + QY
          }, HY, 0) : 0;
        bY !== QY && (0 === bY ? lY.style.removeProperty("--over-keys-lift") : lY.style.setProperty("--over-keys-lift", `${bY}px`))
      }
    }

    function AY(YY, QY) {
      var bY;
      const lY = null === (bY = YY.querySelector(":scope > .AuraBarWrapper")) || void 0 === bY ? void 0 : bY.getBoundingClientRect();
      return (lY && lY.height > 0 ? lY.top : QY) - vY
    }
    const LY = ".BottomScreenMessage, [data-passing-over-row]";

    function mY(YY, QY, bY, lY, HY) {
      const vY = YY => YY.map((YY => YY.getBoundingClientRect())),
        qY = pY({
          ...bY,
          obstacles: vY(bY.obstacles.filter((YY => !YY.matches(LY))))
        }),
        BY = QY.ownerDocument.defaultView,
        VY = `${null===BY||void 0===BY?void 0:BY.innerWidth}x${null===BY||void 0===BY?void 0:BY.innerHeight}:${lY}:${Math.round(bY.rowTop)}`,
        yY = YY.get(QY),
        ZY = (null === yY || void 0 === yY ? void 0 : yY.at) === VY ? (fY = yY.rise, CY = qY, null === fY ? CY : null === CY ? fY : Math.max(fY, CY)) : qY;
      var fY, CY;
      const oY = pY({
        ...bY,
        besideBottom: null === ZY ? bY.besideBottom : bY.rowTop - ZY,
        obstacles: vY(bY.obstacles)
      });
      return HY && YY.set(QY, {
        at: VY,
        rise: ZY
      }), null !== oY && void 0 !== oY ? oY : ZY
    }

    function PY(YY, QY, bY, lY) {
      var HY;
      return (null === QY || void 0 === QY ? void 0 : QY.shift) !== bY.shift && YY.style.setProperty(lY.shift, `${bY.shift}px`), (null === QY || void 0 === QY ? void 0 : QY.rise) !== bY.rise && rY(YY, lY.riseClass, lY.rise, bY.rise), (null !== (HY = null === QY || void 0 === QY ? void 0 : QY.shift) && void 0 !== HY ? HY : 0) !== bY.shift
    }

    function rY(YY, QY, bY, lY) {
      YY.classList.toggle(QY, null !== lY), null === lY ? YY.style.removeProperty(bY) : YY.style.setProperty(bY, `${lY}px`)
    }
  },
  12106: (YY, QY, bY) => {
    bY.d(QY, {
      c: () => pY,
      f: () => ZY
    });
    var lY = bY(12109),
      HY = bY(4293),
      vY = bY(12125);
    const qY = new WeakMap,
      BY = new WeakMap,
      VY = new WeakMap,
      yY = 1.9,
      pY = "(orientation: portrait) and (max-width: 600px)";

    function ZY(YY) {
      fY(YY) && fY(YY)
    }

    function fY(YY) {
      var QY, bY, ZY;
      const fY = YY.documentElement,
        CY = fY.classList;
      if (!CY.contains("TouchHotbar") || !CY.contains("TouchHotbarKeysAbove") || lY.m.some((YY => CY.contains(YY))) || !1 !== (null === (QY = YY.defaultView) || void 0 === QY || null === (bY = QY.matchMedia) || void 0 === bY ? void 0 : bY.call(QY, pY).matches)) return !1;
      const oY = YY.querySelector(".HotBarContainer.Touch.KeysAbove .TouchInventoryKeys"),
        FY = null === oY || void 0 === oY ? void 0 : oY.closest(".BottomMiddleElements"),
        xY = null === oY || void 0 === oY ? void 0 : oY.parentElement,
        KY = null === xY || void 0 === xY ? void 0 : xY.querySelector(".HotBarGameItemsContainer");
      if (!oY || !FY || !xY || !KY || FY.classList.contains("TouchInventoryOpen") || oY.querySelector("[data-pressing]")) return !1;
      const eY = function(YY, QY) {
          const bY = YY.getBoundingClientRect();
          if (0 === bY.width) return null;
          const lY = [bY, ...Array.from(YY.children).filter((YY => {
            const bY = (0, vY.g)(YY);
            return null !== bY && !(0, vY.i)(QY, bY)
          })).map((YY => (0, vY.c)(YY))).filter((YY => YY.width > 0))];
          return {
            left: Math.min(...lY.map((YY => YY.left))),
            top: Math.min(...lY.map((YY => YY.top))),
            right: Math.max(...lY.map((YY => YY.right))),
            bottom: Math.max(...lY.map((YY => YY.bottom)))
          }
        }(oY, fY),
        DY = BY.get(FY),
        GY = {
          shift: 0,
          rise: null
        };
      let AY = 0;
      if (eY) {
        var LY;
        const QY = KY.getBoundingClientRect(),
          bY = eY.right - eY.left,
          BY = eY.bottom - eY.top;
        GY.shift = (0, lY.N)({
          start: QY.left,
          end: QY.right,
          width: bY,
          zoneRight: (0, lY.o)(YY)
        });
        const VY = xY.getBoundingClientRect().top,
          pY = (0, lY.n)(FY, VY),
          ZY = (0, lY.A)(FY).filter((YY => !YY.classList.contains("BottomScreenMessage"))),
          CY = QY.left + GY.shift;
        if (GY.rise = (0, lY.q)(qY, FY, {
            left: CY,
            right: CY + bY,
            height: BY,
            rowTop: VY,
            besideBottom: pY,
            obstacles: ZY
          }, `${Math.round(QY.left)}+${GY.shift}:${Math.round(bY)}x${Math.round(BY)}`, (null !== (LY = null === DY || void 0 === DY ? void 0 : DY.shift) && void 0 !== LY ? LY : 0) === GY.shift), (0, vY.i)(fY, "shop") || (0, vY.i)(fY, "bag")) {
          const QY = yY * (0, HY.X)(YY),
            bY = null !== GY.rise ? VY - GY.rise : VY - lY.g - (oY.classList.contains("NoAuraBar") ? 0 : QY);
          AY = Math.round(VY - lY.g - QY - bY)
        }
      }
      return BY.set(FY, GY), (null !== (ZY = VY.get(FY)) && void 0 !== ZY ? ZY : 0) !== AY && (0 === AY ? FY.style.removeProperty("--touch-keys-above-moved-drop") : FY.style.setProperty("--touch-keys-above-moved-drop", `${AY}px`), VY.set(FY, AY)), (0, lY.J)(FY, DY, GY, {
        shift: "--touch-keys-above-shift",
        riseClass: "KeysAboveUp",
        rise: "--touch-keys-above-rise"
      })
    }
  },
  12134: (YY, QY, bY) => {
    bY.d(QY, {
      d: () => jY,
      g: () => gY
    });
    var lY = bY(64),
      HY = bY(18),
      vY = bY(12088),
      qY = bY(4293),
      BY = bY(12118),
      VY = bY(6046),
      yY = bY(1436),
      pY = bY(12109),
      ZY = bY(12125),
      fY = bY(12106);
    const CY = 8,
      oY = 10,
      FY = 6.5;

    function xY(YY) {
      var QY, bY, lY, HY;
      const vY = YY.querySelector(".BottomMiddleElements"),
        qY = null === vY || void 0 === vY || null === (QY = vY.querySelector(".HotBarContainer.Touch .HotBarGameItemsContainer")) || void 0 === QY ? void 0 : QY.getBoundingClientRect();
      if (!vY || !qY || 0 === qY.width || vY.classList.contains("TouchInventoryOpen")) return;
      const VY = null === (bY = vY.querySelector(":scope > .AuraBarWrapper")) || void 0 === bY ? void 0 : bY.getBoundingClientRect(),
        yY = parseFloat(null !== (lY = null === (HY = YY.defaultView) || void 0 === HY ? void 0 : HY.getComputedStyle(YY.documentElement).fontSize) && void 0 !== lY ? lY : "") || 16,
        ZY = [...(0, pY.A)(vY), ...Array.from(vY.querySelectorAll(pY.h)), ...Array.from(vY.querySelectorAll(".HotBarContainer.Touch .TouchInventoryKey"))].map((YY => YY.classList.contains("TouchInventoryKey") ? (0, BY.g)(YY) : YY.getBoundingClientRect())).filter((YY => null !== YY && YY.right > YY.left && YY.bottom > YY.top)),
        fY = VY && VY.height > 0 ? null : function(YY) {
          let {
            slotsLeft: QY,
            slotsRight: bY,
            slotsTop: lY,
            reach: HY,
            minRoom: vY,
            boxes: qY
          } = YY, BY = bY + CY;
          for (const yY of qY) yY.left < bY && yY.right > QY && yY.top < lY && yY.bottom > lY - HY && (BY = Math.min(BY, yY.left));
          const VY = Math.floor(BY - CY - QY);
          return VY >= vY ? VY : null
        }({
          slotsLeft: qY.left,
          slotsRight: qY.right,
          slotsTop: qY.top,
          reach: FY * yY,
          minRoom: oY * yY,
          boxes: ZY
        }),
        xY = null === fY ? "" : `${fY}px`;
      vY.style.getPropertyValue("--selected-name-room") !== xY && (0, pY.M)(vY, "NameOverSlots", "--selected-name-room", fY)
    }
    var KY = bY(12138);

    function eY(YY) {
      var QY, bY, lY, HY;
      let vY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : QY => (0, pY.E)({
        ...YY,
        ...QY
      });
      if (YY.shopMoved) return {
        overSlots: !0,
        shift: (0, pY.N)({
          start: YY.slotsLeft,
          end: YY.slotsRight,
          width: YY.width,
          zoneRight: YY.zoneRight
        }),
        rise: null
      };
      const qY = null !== (QY = YY.endLift) && void 0 !== QY ? QY : 0,
        BY = Math.min(null !== (bY = YY.roomWidth) && void 0 !== bY ? bY : YY.width, YY.width),
        VY = Math.min(null !== (lY = YY.roomHeight) && void 0 !== lY ? lY : YY.height, YY.height),
        yY = qY > 0 || BY !== YY.width || VY !== YY.height,
        ZY = {
          left: YY.endRight - BY,
          right: YY.endRight,
          height: VY,
          besideBottom: YY.endBottom,
          judge: yY
        },
        fY = function(YY, QY, bY, lY) {
          const HY = pY.d;
          return AY(YY, QY, bY, lY, YY.touchKeys, HY, (YY => ({
            left: QY.left - HY,
            top: YY - QY.height - HY,
            right: QY.right + HY,
            bottom: YY + HY
          })))
        }(YY, ZY, vY(ZY), vY);
      if (!yY) return {
        overSlots: !1,
        shift: 0,
        rise: DY(YY, GY(YY, ZY, fY, vY))
      };
      const CY = YY.endBottom - qY,
        oY = null === fY ? CY : Math.min(CY, YY.rowTop - fY),
        FY = {
          left: YY.endRight - YY.width,
          right: YY.endRight,
          height: YY.height,
          besideBottom: oY
        },
        xY = oY === CY ? vY(FY) : null !== (HY = vY(FY)) && void 0 !== HY ? HY : Math.ceil(YY.rowTop - oY);
      return {
        overSlots: !1,
        shift: 0,
        rise: DY(YY, GY(YY, FY, xY, vY))
      }
    }

    function DY(YY, QY) {
      return null === QY ? null : Math.min(QY, Math.max(0, Math.floor(YY.rowTop - YY.height)))
    }

    function GY(YY, QY, bY, lY) {
      var HY;
      const vY = QY.right - Math.max(YY.width, LY);
      return AY(YY, QY, bY, lY, null !== (HY = YY.keyFaces) && void 0 !== HY ? HY : [], pY.g, (bY => ({
        left: vY,
        top: bY - Math.max(YY.height, LY),
        right: QY.right,
        bottom: bY
      })))
    }

    function AY(YY, QY, bY, lY, HY, vY, qY) {
      return (0, pY.I)(bY, HY, (bY => qY(null === bY ? QY.besideBottom : YY.rowTop - bY)), (bY => {
        var HY;
        const qY = bY - vY;
        return null !== (HY = lY({
          ...QY,
          besideBottom: qY,
          judge: !0
        })) && void 0 !== HY ? HY : Math.ceil(YY.rowTop - qY)
      }))
    }
    const LY = 36,
      mY = 6,
      PY = new WeakMap,
      rY = new WeakMap;

    function jY(YY) {
      let {
        inGame: QY = !0
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      cY(YY) && cY(YY), (0, fY.f)(YY), (0, KY.d)(YY), QY && (0, ZY.h)(YY), (0, pY.x)(YY), xY(YY)
    }

    function cY(YY) {
      var QY, bY, lY;
      const HY = YY.documentElement.classList,
        vY = (0, ZY.i)(YY.documentElement, "shop");
      if (!(0, pY.t)(HY) || vY && (null === (QY = YY.defaultView) || void 0 === QY || null === (bY = QY.matchMedia) || void 0 === bY || !bY.call(QY, yY.b).matches)) return !1;
      const qY = YY.querySelector(".HotBarContainer.Touch .TouchInventoryKey.ShopKey"),
        BY = null === qY || void 0 === qY ? void 0 : qY.parentElement,
        VY = null === qY || void 0 === qY ? void 0 : qY.closest(".BottomMiddleElements"),
        fY = null === VY || void 0 === VY ? void 0 : VY.querySelector(".HotBarContainer.Touch .HotBarGameItemsContainer");
      if (!qY || !BY || !VY || !fY || VY.classList.contains("TouchInventoryOpen")) return !1;
      const CY = qY.getBoundingClientRect(),
        oY = function(YY) {
          const QY = YY.querySelector(".BagKey"),
            bY = QY.offsetHeight;
          if (0 === bY) return null;
          const lY = YY.getBoundingClientRect(),
            HY = Math.max(0, QY.getBoundingClientRect().height - bY);
          return {
            right: lY.right,
            bottom: lY.bottom - bY - mY,
            lift: HY
          }
        }(BY);
      if (0 === CY.width || null === oY) return !1;
      const FY = fY.getBoundingClientRect(),
        xY = BY.getBoundingClientRect().top,
        KY = PY.get(VY),
        DY = (0, pY.A)(VY),
        GY = eY({
          slotsLeft: FY.left,
          slotsRight: FY.right,
          width: CY.width,
          height: CY.height,
          roomWidth: qY.offsetWidth || CY.width,
          roomHeight: qY.offsetHeight || CY.height,
          zoneRight: (0, pY.o)(YY),
          rowTop: xY,
          obstacles: [],
          endRight: oY.right,
          endBottom: oY.bottom,
          endLift: oY.lift,
          touchKeys: dY(YY),
          keyFaces: hY(YY),
          shopMoved: vY
        }, (YY => {
          var QY, bY;
          return (0, pY.q)(rY, VY, {
            ...YY,
            rowTop: xY,
            obstacles: DY
          }, `end ${Math.round(oY.bottom-YY.besideBottom)}:${Math.round(YY.right-YY.left)}x${Math.round(YY.height)}`, !(null !== (QY = YY.judge) && void 0 !== QY && QY) && !(null !== (bY = null === KY || void 0 === KY ? void 0 : KY.overSlots) && void 0 !== bY && bY))
        }));
      PY.set(VY, GY), (null === KY || void 0 === KY ? void 0 : KY.overSlots) !== GY.overSlots && VY.classList.toggle("ShopOverSlots", GY.overSlots);
      return (0, pY.J)(VY, KY, GY, {
        shift: "--touch-shop-above-shift",
        riseClass: "ShopAboveUp",
        rise: "--touch-shop-above-rise"
      }) || (null !== (lY = null === KY || void 0 === KY ? void 0 : KY.overSlots) && void 0 !== lY && lY) !== GY.overSlots
    }

    function hY(YY) {
      return Array.from(YY.querySelectorAll(wY)).flatMap((YY => {
        const QY = YY.firstElementChild ? (0, BY.c)(YY) : null;
        return QY && QY.right > QY.left && QY.bottom > QY.top ? [QY] : []
      }))
    }
    const wY = ".TouchComponentsButtons .TouchKeyHit:not(.HudPreviewGhost):not(.HudPreviewContextSlot)";

    function dY(YY) {
      return Array.from(YY.querySelectorAll(wY)).flatMap((YY => {
        const QY = YY.getBoundingClientRect();
        return QY.width > 0 && QY.height > 0 ? [(0, vY.j)(QY)] : []
      }))
    }

    function gY(YY, QY, bY) {
      (0, lY.useLayoutEffect)((() => {
        var QY;
        const lY = null === (QY = YY.current) || void 0 === QY ? void 0 : QY.closest(".BottomMiddleElements");
        if (!lY || bY) return;
        const vY = new ResizeObserver((() => {
          oY(!1)
        }));
        let BY = "";
        const yY = new MutationObserver((YY => {
            const QY = (0, KY.e)(YY[0].target);
            QY !== BY && (BY = QY, oY(!1))
          })),
          ZY = () => {
            vY.disconnect(), yY.disconnect();
            const YY = document.querySelector(".JoystickZone"),
              QY = null === YY || void 0 === YY ? void 0 : YY.querySelector(".Joystick");
            QY && (BY = (0, KY.e)(QY), yY.observe(QY, {
              attributes: !0,
              attributeFilter: ["class", "style"]
            }));
            for (const bY of [YY, document.querySelector(".BottomRightElements"), lY, lY.querySelector(".HotBarGameItemsContainer"), ...(0, pY.A)(lY), ...lY.querySelectorAll(pY.h)]) bY && vY.observe(bY)
          };
        let fY = null,
          CY = !1;
        const oY = YY => {
            CY ||= YY, fY ??= requestAnimationFrame((() => {
              fY = null, CY && (CY = !1, ZY()), jY(document)
            }))
          },
          FY = new MutationObserver((() => {
            oY(!0)
          }));
        FY.observe(lY, {
          childList: !0
        });
        for (const YY of (0, pY.B)(lY)) FY.observe(YY, {
          childList: !0,
          subtree: !0
        });
        jY(document), ZY();
        const xY = () => {
            oY(!0)
          },
          eY = [(0, HY.p)(qY.f, xY), (0, HY.p)(VY.c, xY)],
          DY = new MutationObserver((() => {
            oY(!1)
          }));
        return YY.current && DY.observe(YY.current, {
          attributes: !0,
          attributeFilter: ["data-pressing"],
          subtree: !0
        }), () => {
          DY.disconnect(), null !== fY && cancelAnimationFrame(fY), vY.disconnect(), yY.disconnect(), FY.disconnect();
          for (const YY of eY) YY()
        }
      }), [YY, QY, bY])
    }
  },
  12138: (YY, QY, bY) => {
    bY.d(QY, {
      d: () => xY,
      e: () => FY
    });
    var lY = bY(12088),
      HY = bY(12109),
      vY = bY(12125),
      qY = bY(12106),
      BY = bY(6583);
    const VY = 36;

    function yY(YY, QY, bY, vY) {
      var qY, BY;
      let VY = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : HY.d;
      if (!QY) return {
        x: 0,
        y: 0
      };
      const yY = {
        left: QY.left - VY,
        top: QY.top - VY,
        right: QY.right + VY,
        bottom: QY.bottom + VY
      };
      if (!(0, lY.o)(YY, yY, 0)) return {
        x: 0,
        y: 0
      };
      const pY = [{
          x: 0,
          y: yY.top - YY.bottom
        }, {
          x: 0,
          y: yY.bottom - YY.top
        }, {
          x: yY.left - YY.right,
          y: 0
        }, {
          x: yY.right - YY.left,
          y: 0
        }].sort(((YY, QY) => Math.abs(YY.x) + Math.abs(YY.y) - (Math.abs(QY.x) + Math.abs(QY.y)))),
        ZY = QY => ({
          left: YY.left + QY.x,
          top: YY.top + QY.y,
          right: YY.right + QY.x,
          bottom: YY.bottom + QY.y
        }),
        fY = YY => {
          const QY = ZY(YY);
          return QY.left >= bY.left && QY.top >= bY.top && QY.right <= bY.right && QY.bottom <= bY.bottom
        },
        CY = null !== (qY = null !== (BY = pY.find((YY => fY(YY) && (YY => !vY.some((QY => (0, lY.o)(ZY(YY), QY, 0))))(YY)))) && void 0 !== BY ? BY : pY.find(fY)) && void 0 !== qY ? qY : pY[0];
      return {
        x: Math.round(CY.x),
        y: Math.round(CY.y)
      }
    }

    function pY(YY, QY, bY, vY) {
      let qY = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : HY.d;
      if (!QY || !(0, lY.o)(YY, {
          left: QY.left - qY,
          top: QY.top - qY,
          right: QY.right + qY,
          bottom: QY.bottom + qY
        }, 0)) return {
        x: 0,
        y: 0
      };
      const BY = (0, HY.I)(Math.floor(QY.top - qY - YY.bottom), vY, (QY => ({
        left: YY.left,
        top: YY.top + QY,
        right: YY.right,
        bottom: YY.bottom + QY
      })), (QY => Math.floor(QY - qY - YY.bottom)));
      return YY.top + BY >= bY.top ? {
        x: 0,
        y: BY
      } : {
        x: 0,
        y: 0
      }
    }
    const ZY = new WeakMap,
      fY = ["--shop-ring-clear-x", "--shop-ring-clear-y", "--shop-ring-clear-on"];

    function CY(YY, QY) {
      var bY;
      const lY = `${QY.x},${QY.y}`;
      if ((null !== (bY = ZY.get(YY)) && void 0 !== bY ? bY : "0,0") !== lY) {
        ZY.set(YY, lY);
        for (const [bY, HY] of [
            [fY[0], 0 === QY.x ? "" : `${QY.x}px`],
            [fY[1], 0 === QY.y ? "" : `${QY.y}px`],
            [fY[2], "0,0" === lY ? "" : "1"]
          ]) "" === HY ? YY.style.removeProperty(bY) : YY.style.setProperty(bY, HY)
      }
    }
    const oY = [".HotBarContainer.Touch .HotBarGameItemsContainer", ".TouchComponentsButtons .TouchKeyHit:not(.HudPreviewGhost):not(.HudPreviewContextSlot)", ".TouchSprintHit:not(.HudPreviewGhost)"].join(", ");

    function FY(YY) {
      const {
        classList: QY,
        style: bY
      } = YY, lY = QY.contains("Resting") || QY.contains("AutorunHome");
      return [QY.contains("Resting"), lY, bY.display, bY.width, lY ? bY.transform : "" !== bY.transform].join("|")
    }

    function xY(YY) {
      var QY;
      const bY = YY.documentElement.classList,
        lY = YY.querySelector(".HotBarContainer.Touch .TouchInventoryKey.ShopKey"),
        ZY = null === lY || void 0 === lY ? void 0 : lY.closest(".BottomMiddleElements"),
        fY = null !== ZY && void 0 !== ZY ? ZY : YY.querySelector(".BottomMiddleElements"),
        FY = YY.defaultView,
        xY = (0, vY.i)(YY.documentElement, "shop"),
        KY = (0, HY.t)(bY) && !xY;
      if (!lY || !ZY || !FY || !bY.contains("TouchHotbar") || xY || !KY && (!bY.contains("TouchHotbarKeysAbove") || !0 !== (null === (QY = FY.matchMedia) || void 0 === QY ? void 0 : QY.call(FY, qY.c).matches)) || "hidden" === getComputedStyle(lY).visibility) return void(fY && CY(fY, {
        x: 0,
        y: 0
      }));
      if (lY.closest(".InventoryOpen") || YY.querySelector(".HotBarContainer.Touch .TouchInventoryKey[data-pressing]")) return;
      const eY = function(YY, QY) {
        const bY = YY.querySelector(".JoystickZone .Joystick"),
          lY = null === bY || void 0 === bY ? void 0 : bY.closest(".JoystickZone");
        if (!bY || !lY) return null;
        const HY = bY.classList.contains("Resting"),
          vY = HY && YY.documentElement.classList.contains(BY.c),
          qY = function(YY) {
            let {
              resting: QY,
              shown: bY,
              placed: lY
            } = YY;
            return QY ? bY ? "drawn" : "none" : bY ? lY ? "hold" : "drawn" : "placeholder"
          }({
            resting: HY || bY.classList.contains("AutorunHome"),
            shown: !vY && "none" !== QY.getComputedStyle(bY).display,
            placed: "" !== bY.style.transform
          });
        if ("hold" === qY || "none" === qY) return "hold" === qY ? "hold" : null;
        const VY = lY.getBoundingClientRect();
        if (0 === VY.width || 0 === VY.height) return null;
        const yY = "drawn" === qY && (HY || bY.classList.contains("AutorunHome")) ? function(YY, QY) {
          const bY = /^translate\((-?[\d.]+)px, (-?[\d.]+)px\)$/.exec(YY.style.transform),
            lY = parseFloat(YY.style.width);
          if (!bY || !(lY > 0)) return null;
          const HY = QY.left + Number(bY[1]),
            vY = QY.top + Number(bY[2]);
          return {
            left: HY,
            top: vY,
            right: HY + lY,
            bottom: vY + lY
          }
        }(bY, VY) : null;
        if (yY) return yY;
        if ("drawn" === qY) {
          var pY;
          const YY = (null !== (pY = bY.querySelector(".JoystickBase")) && void 0 !== pY ? pY : bY).getBoundingClientRect();
          return YY.width > 0 ? {
            left: YY.left,
            top: YY.top,
            right: YY.right,
            bottom: YY.bottom
          } : null
        }
        const ZY = parseFloat(bY.style.width);
        if (!(ZY > 0)) return null;
        const fY = VY.left + .15 * QY.innerWidth,
          CY = VY.top + .5 * QY.innerHeight;
        return {
          left: fY,
          top: CY,
          right: fY + ZY,
          bottom: CY + ZY
        }
      }(YY, FY);
      if ("hold" === eY) return;
      CY(ZY, {
        x: 0,
        y: 0
      });
      const DY = (0, vY.c)(lY);
      if (0 === DY.width) return;
      const GY = {
          left: Math.min(DY.left, DY.right - VY),
          top: Math.min(DY.top, DY.bottom - VY),
          right: DY.right,
          bottom: DY.bottom
        },
        AY = YY.querySelector(".HotBarContainer.Touch .TouchInventoryKey.BagKey"),
        LY = AY && "hidden" !== getComputedStyle(AY).visibility ? (0, vY.c)(AY) : null,
        mY = LY && LY.width > 0 && LY.height > 0 ? [{
          left: LY.left,
          top: Math.min(LY.top, LY.bottom - VY),
          right: Math.max(LY.right, LY.left + VY),
          bottom: LY.bottom
        }] : [],
        PY = KY ? (0, HY.A)(ZY) : [],
        rY = mY.concat(Array.from(YY.querySelectorAll(oY)).concat(PY).flatMap((YY => {
          const QY = YY.getBoundingClientRect();
          return QY.width > 0 && QY.height > 0 ? [{
            left: QY.left,
            top: QY.top,
            right: QY.right,
            bottom: QY.bottom
          }] : []
        })));
      CY(ZY, (KY ? pY : yY)(GY, eY, {
        left: 0,
        top: 0,
        right: FY.innerWidth,
        bottom: FY.innerHeight
      }, rY))
    }
  },
  12118: (YY, QY, bY) => {
    bY.d(QY, {
      c: () => fY,
      g: () => ZY,
      j: () => FY
    });
    var lY = bY(64),
      HY = bY(18),
      vY = bY(12088),
      qY = bY(4293),
      BY = bY(12100),
      VY = bY(12097),
      yY = bY(6046);

    function pY(YY) {
      const QY = YY.getBoundingClientRect();
      return QY.width > 0 && QY.height > 0 ? (0, vY.j)(QY) : null
    }

    function ZY(YY) {
      if (YY.classList.contains("TouchInventoryKey") && YY.classList.contains("Hidden")) return null;
      const QY = YY.ownerDocument.documentElement.classList,
        bY = YY.classList.contains("ShopKey") ? "HudHide-shop" : YY.classList.contains("BagKey") ? "HudHide-bag" : null;
      return null !== bY && (QY.contains(bY) || QY.contains("HudHide-inventory")) ? null : pY(YY)
    }

    function fY(YY) {
      const QY = pY(YY),
        bY = YY.firstElementChild;
      if (null === QY) return null;
      const {
        x: lY,
        y: HY
      } = (0, vY.e)(QY), qY = bY.offsetWidth / 2, BY = bY.offsetHeight / 2;
      return {
        left: lY - qY,
        top: HY - BY,
        right: lY + qY,
        bottom: HY + BY
      }
    }
    const CY = `.TouchInventoryKey, .TouchSprintKey, ${qY.b}`;

    function oY(YY, QY) {
      const bY = QY.map((QY => {
        const bY = YY.ownerDocument.createElement("div");
        return bY.className = `TouchSlotProbe TouchSlot${QY}`, {
          slot: QY,
          probe: bY
        }
      }));
      YY.append(...bY.map((YY => {
        let {
          probe: QY
        } = YY;
        return QY
      })));
      try {
        const lY = bY.map((YY => {
          let {
            slot: QY,
            probe: bY
          } = YY;
          return {
            slot: QY,
            face: pY(bY)
          }
        }));
        if (lY.every((YY => {
            let {
              face: QY
            } = YY;
            return null === QY
          }))) return null;
        const HY = [...YY.querySelectorAll(":scope > .TouchKeyHit")].filter((YY => YY.classList.contains("BoostKey") || !QY.some((QY => YY.classList.contains(`TouchSlot${QY}`))))).map(fY),
          qY = [...YY.ownerDocument.querySelectorAll(CY)].map(ZY);
        return function(YY, QY) {
          const bY = [...QY],
            lY = [],
            HY = [];
          for (const {
              face: BY,
              slot: yY
            }
            of YY) null !== BY && (bY.some((YY => (0, vY.o)(BY, YY, VY.e))) ? HY.push(yY) : (lY.push(yY), bY.push(BY)));
          const qY = [...lY, ...HY];
          return YY.map((YY => {
            let {
              slot: QY,
              face: bY
            } = YY;
            return null === bY ? QY : qY.shift()
          }))
        }(lY, [...HY, ...qY].filter((YY => null !== YY)))
      } finally {
        for (const {
            probe: YY
          }
          of bY) YY.remove()
      }
    }

    function FY(YY, QY) {
      const [bY, vY] = (0, lY.useState)((() => (0, BY.i)(YY)));
      return (0, lY.useLayoutEffect)((() => {
        var bY;
        const lY = QY.current;
        if (!lY) return;
        const VY = (0, BY.i)(YY),
          pY = () => {
            const YY = oY(lY, VY);
            vY((QY => {
              const bY = null !== YY && void 0 !== YY ? YY : QY.length === VY.length ? QY : VY;
              return bY.join() === QY.join() ? QY : bY
            }))
          };
        pY(), window.addEventListener("resize", pY);
        const ZY = "undefined" === typeof ResizeObserver ? null : new ResizeObserver(pY);
        null === ZY || void 0 === ZY || ZY.observe(null !== (bY = lY.closest(".BottomRightElements")) && void 0 !== bY ? bY : lY);
        const fY = [(0, HY.p)(qY.f, pY), (0, HY.p)(yY.c, pY), (0, HY.p)(qY.x, pY)];
        return () => {
          window.removeEventListener("resize", pY), null === ZY || void 0 === ZY || ZY.disconnect();
          for (const YY of fY) YY()
        }
      }), [YY, QY]), bY.length === (0, BY.i)(YY).length ? bY : (0, BY.i)(YY)
    }
  },
  12088: (YY, QY, bY) => {
    bY.d(QY, {
      A: () => fY,
      B: () => yY,
      E: () => oY,
      F: () => vY,
      e: () => HY,
      g: () => BY,
      j: () => lY,
      m: () => FY,
      o: () => CY,
      r: () => pY,
      s: () => qY,
      t: () => xY,
      v: () => ZY,
      w: () => VY
    });
    const lY = YY => ({
      left: YY.left,
      top: YY.top,
      right: YY.right,
      bottom: YY.bottom
    });

    function HY(YY) {
      return {
        x: (YY.left + YY.right) / 2,
        y: (YY.top + YY.bottom) / 2
      }
    }

    function vY(YY) {
      return 0 === YY.length ? null : YY.reduce(((YY, QY) => ({
        left: Math.min(YY.left, QY.left),
        top: Math.min(YY.top, QY.top),
        right: Math.max(YY.right, QY.right),
        bottom: Math.max(YY.bottom, QY.bottom)
      })))
    }

    function qY(YY, QY) {
      const bY = Math.max(0, (QY - (YY.right - YY.left)) / 2),
        lY = Math.max(0, (QY - (YY.bottom - YY.top)) / 2);
      return {
        left: YY.left - bY,
        top: YY.top - lY,
        right: YY.right + bY,
        bottom: YY.bottom + lY
      }
    }

    function BY(YY, QY) {
      return QY.x >= YY.left && QY.x <= YY.right && QY.y >= YY.top && QY.y <= YY.bottom
    }

    function VY(YY, QY, bY) {
      let lY = null,
        vY = 1 / 0;
      for (const {
          id: HY,
          box: qY
        }
        of QY) {
        const QY = (qY.right - qY.left) * (qY.bottom - qY.top);
        BY(qY, YY) && QY < vY && (vY = QY, lY = HY)
      }
      if (null !== lY) return lY;
      let VY = 1 / 0;
      for (const {
          id: yY,
          box: pY
        }
        of QY) {
        if (!BY(qY(pY, bY), YY)) continue;
        const QY = HY(pY),
          vY = Math.hypot(YY.x - QY.x, YY.y - QY.y);
        vY < VY && (VY = vY, lY = yY)
      }
      return lY
    }

    function yY(YY, QY, bY) {
      return {
        left: bY.left,
        top: bY.top,
        right: YY - bY.right,
        bottom: QY - bY.bottom
      }
    }

    function pY(YY, QY, bY, lY) {
      const HY = (YY, QY, bY) => Math.max(Math.min(QY, 0), Math.min(Math.max(bY, 0), YY));
      return {
        x: HY(QY, lY.left - YY.left, lY.right - YY.right),
        y: HY(bY, lY.top - YY.top, lY.bottom - YY.bottom)
      }
    }

    function ZY(YY, QY, bY, lY, HY) {
      const vY = YY.dx * lY + QY,
        qY = YY.dy * HY + bY,
        BY = YY => Math.max(-1, Math.min(1, YY));
      return {
        dx: BY(vY / lY),
        dy: BY(qY / HY)
      }
    }

    function fY(YY, QY, bY, lY) {
      return QY <= 0 || bY <= 0 ? 1 : Math.max(.05, Math.min(1, YY / QY, lY / bY))
    }

    function CY(YY, QY, bY) {
      return Math.min(YY.right, QY.right) - Math.max(YY.left, QY.left) > bY && Math.min(YY.bottom, QY.bottom) - Math.max(YY.top, QY.top) > bY
    }

    function oY(YY, QY) {
      const bY = (YY, QY, bY, lY) => QY - YY > lY - bY ? bY - YY > QY - lY ? lY - QY : bY - YY : YY < bY ? bY - YY : QY > lY ? lY - QY : 0;
      return {
        x: bY(YY.left, YY.right, QY.left, QY.right),
        y: bY(YY.top, YY.bottom, QY.top, QY.bottom)
      }
    }

    function FY(YY, QY, bY) {
      return CY(YY, {
        left: 0,
        top: 0,
        right: QY,
        bottom: bY
      }, 0)
    }

    function xY(YY, QY) {
      let {
        avoid: bY = null,
        bounds: lY = null
      } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {}, HY = 0, vY = 1 / 0;
      return YY.forEach(((YY, qY) => {
        const BY = QY.filter((QY => CY(YY, QY, 0))).length,
          VY = null !== lY && (YY.left < lY.left || YY.top < lY.top || YY.right > lY.right || YY.bottom > lY.bottom),
          yY = BY + (bY && CY(YY, bY, 0) ? 1e3 : 0) + (VY ? 1e6 : 0);
        yY < vY && (HY = qY, vY = yY)
      })), HY
    }
  },
  12080: (YY, QY, bY) => {
    bY.d(QY, {
      B: () => yY,
      E: () => CY,
      F: () => fY,
      G: () => ZY,
      c: () => BY,
      f: () => GY,
      i: () => DY,
      l: () => eY,
      o: () => VY,
      q: () => oY,
      r: () => pY,
      v: () => LY,
      x: () => AY
    });
    var lY = bY(12088),
      HY = bY(4217);
    const vY = {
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
        ...Object.fromEntries(HY.B.map((YY => [YY, "menu"])))
      },
      qY = YY => HY.u.filter((QY => vY[QY] === YY)),
      BY = new Set(qY("cluster")),
      VY = new Set(qY("inventory")),
      yY = YY => "inventory" === YY || VY.has(YY),
      pY = YY => {
        const QY = vY[YY];
        return void 0 === QY ? [] : [QY, ...pY(QY)]
      },
      ZY = YY => [YY, ...pY(YY)],
      fY = (YY, QY, bY) => "bag" === YY && QY ? bY("inventory") ? ["inventory"] : bY("shop") ? [YY, "shop"] : [YY] : [YY],
      CY = (YY, QY, bY, HY) => {
        const vY = YY => {
          const vY = QY[YY],
            {
              x: qY,
              y: BY
            } = vY && HY(YY) ? (0, lY.E)(vY, bY) : {
              x: 0,
              y: 0
            };
          return vY && {
            left: vY.left + qY,
            top: vY.top + BY,
            right: vY.right + qY,
            bottom: vY.bottom + BY
          }
        };
        return YY.flatMap((YY => {
          const qY = QY[YY];
          if ("inventory" !== YY || !qY || qY.right - qY.left <= bY.right - bY.left && qY.bottom - qY.top <= bY.bottom - bY.top) return [YY];
          const [BY, VY] = [vY("shop"), vY("bag")];
          return BY && VY && !(0, lY.o)(BY, VY, 0) ? ["shop", "bag"].filter(HY) : [YY]
        }))
      },
      oY = new Map([
        ["cluster", BY],
        ["inventory", VY]
      ]),
      FY = ["cluster"],
      xY = [...FY, ...HY.u.filter((YY => !FY.includes(YY) && !vY[YY]))],
      KY = YY => [YY, ...qY(YY).flatMap(KY)],
      eY = xY.flatMap(KY).map((YY => ({
        id: YY,
        label: `hudLayout:${YY}`,
        ...HY.r[YY],
        parent: vY[YY]
      }))),
      DY = Object.fromEntries(eY.map((YY => [YY.id, YY]))),
      GY = "data-hud-el";

    function AY(YY, QY, bY, lY) {
      const HY = bY(function(YY, QY) {
          return "attack" !== YY || QY ? DY[YY].label : "hudLayout:attackContext"
        }(YY, QY)),
        vY = lY[YY];
      return vY ? bY("hudLayout:slotWithKey", {
        slot: HY,
        key: vY
      }) : HY
    }

    function LY(YY, QY, bY, lY) {
      return YY.map((YY => AY(YY, QY, bY, lY))).join(", ")
    }
  },
  12100: (YY, QY, bY) => {
    bY.d(QY, {
      b: () => VY,
      e: () => qY,
      h: () => vY,
      i: () => BY,
      j: () => CY,
      m: () => pY,
      n: () => fY,
      o: () => ZY,
      r: () => yY
    });
    var lY = bY(1400),
      HY = bY(4217);
    const vY = ["J", "C", "A", "P", "U", "X", "G", "Z", "D"],
      qY = {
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

    function BY(YY) {
      return YY ? ["X"] : ["P", "X"]
    }
    const VY = Object.freeze({
      faces: null,
      names: Object.freeze({}),
      shop: !0,
      bag: !0,
      sprint: !0,
      items: null,
      legacyRow: lY.b ? null : Object.freeze({
        rowIcons: HY.B,
        pinnedIcons: Object.freeze({
          rightOfCamera: null,
          leftEnd: null
        })
      })
    });

    function yY(YY) {
      let QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      const bY = YY.querySelector(".InGameUi .TouchComponentsButtons");
      if (!bY) return VY;
      const lY = {},
        HY = {};
      for (const VY of vY) {
        const YY = bY.querySelector(`.TouchSlot${VY} > .TouchKey`);
        if (YY) {
          var qY, BY;
          lY[VY] = YY.cloneNode(!0);
          const QY = (null !== (qY = null === (BY = YY.querySelector(".TouchKeyLabel")) || void 0 === BY ? void 0 : BY.textContent) && void 0 !== qY ? qY : "").split(/\s+/).filter((YY => !/[\d\xd7]/.test(YY))).join(" ");
          QY && (HY[VY] = QY)
        }
      }
      const yY = QY => {
          const bY = YY.querySelector(`.InGameUi ${QY}`);
          return null !== bY && !bY.classList.contains("Hidden")
        },
        pY = [...YY.querySelectorAll(".InGameUi .HotBarContainer.Touch .HotBarGameItemsContainer .InvenItem")].map((YY => YY.cloneNode(!0)));
      return {
        faces: Object.keys(lY).length > 0 ? lY : null,
        names: HY,
        shop: yY(".TouchInventoryKey.ShopKey"),
        bag: yY(".TouchInventoryKey.BagKey"),
        sprint: yY(".TouchSprintHit"),
        items: pY.length > 0 ? pY : null,
        legacyRow: QY
      }
    }

    function pY(YY, QY) {
      const {
        faces: bY
      } = YY;
      return null === bY || vY.some((YY => qY[YY] === QY && void 0 !== bY[YY]))
    }

    function ZY(YY, QY) {
      const bY = {};
      for (const lY of [...BY(QY), "G"]) {
        const QY = YY.names[lY];
        QY && (bY[qY[lY]] = QY)
      }
      return bY
    }

    function fY(YY, QY) {
      const {
        faces: bY
      } = YY;
      if (null === bY) return [];
      const lY = new Set(Object.keys(bY).map((YY => qY[YY])));
      return BY(QY).filter((YY => !lY.has(qY[YY])))
    }

    function CY(YY, QY) {
      YY.replaceChildren(...[...QY.childNodes].map((YY => YY.cloneNode(!0))))
    }
  },
  12097: (YY, QY, bY) => {
    bY.d(QY, {
      e: () => BY,
      f: () => pY
    });
    var lY = bY(12088),
      HY = bY(12080),
      vY = bY(4217),
      qY = bY(4283);
    const BY = 2,
      VY = new Set(["effects"]),
      yY = (YY, QY, bY) => {
        const lY = (0, HY.r)(QY).includes(YY) ? YY : (0, HY.r)(YY).includes(QY) ? QY : null;
        if (null === lY || "joystick" === lY || "chat" === lY) return !1;
        const BY = lY === YY ? QY : YY;
        if ("menu" === lY) return (0, qY.u)(BY, bY.hudElements[BY]);
        if ("hotbar" !== lY || !(0, HY.B)(BY)) return !0;
        if ((0, vY.F)(bY.hudElements[BY]) || (0, vY.F)(bY.hudElements.inventory)) return !1;
        return !(bY.hudLocked.includes(BY) || bY.hudLocked.includes("inventory")) || (0, vY.D)(bY.hudElements.hotbar)
      };

    function pY(YY, QY, bY) {
      let pY = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const ZY = YY => (0, HY.G)(YY).some((YY => (0, vY.o)(bY.hudElements, YY) || (0, qY.t)(YY, bY, pY)));
      if (ZY(YY) || VY.has(YY)) return [];
      const fY = YY => {
          var QY, lY;
          return "shop" === YY && 1 !== (null !== (QY = null === (lY = bY.hudElements.bag) || void 0 === lY ? void 0 : lY[2]) && void 0 !== QY ? QY : 1) || (0, HY.G)(YY).some((YY => void 0 !== bY.hudElements[YY]))
        },
        CY = HY.q.get(YY),
        oY = QY.filter((QY => {
          let {
            id: bY
          } = QY;
          return CY ? CY.has(bY) && !ZY(bY) : bY === YY
        })),
        FY = new Set;
      for (const HY of QY) HY.id === YY || null !== CY && void 0 !== CY && CY.has(HY.id) || FY.has(HY.id) || ZY(HY.id) || VY.has(HY.id) || oY.some((YY => {
        let {
          id: QY,
          box: vY
        } = YY;
        return !yY(QY, HY.id, bY) && (fY(QY) || fY(HY.id)) && (0, lY.o)(vY, HY.box, BY)
      })) && FY.add(HY.id);
      return [...FY]
    }
  },
  9520: (YY, QY, bY) => {
    bY.d(QY, {
      c: () => vY,
      g: () => ZY
    });
    var lY = bY(64);
    const HY = "data-tab-swipe-ignore",
      vY = {
        [HY]: ""
      },
      qY = 60,
      BY = 2.5,
      VY = 700,
      yY = 24,
      pY = `input, textarea, select, [contenteditable], [${HY}]`;

    function ZY(YY, QY, bY) {
      const HY = (0, lY.useRef)(bY);
      HY.current = bY, (0, lY.useEffect)((() => {
        const bY = YY.current;
        if (!QY || null === bY) return;
        let lY = null;
        const vY = YY => {
            lY = null;
            const QY = YY.touches[0];
            1 !== YY.touches.length || !(YY.target instanceof Element) || QY.clientX < yY || QY.clientX > window.innerWidth - yY || null !== YY.target.closest(pY) || (lY = {
              x: QY.clientX,
              y: QY.clientY,
              time: YY.timeStamp,
              target: YY.target
            })
          },
          ZY = YY => {
            const QY = lY;
            if (lY = null, null === QY || YY.touches.length > 0 || YY.timeStamp - QY.time > VY) return;
            const vY = YY.changedTouches[0],
              yY = vY.clientX - QY.x,
              pY = vY.clientY - QY.y;
            Math.abs(yY) >= qY && Math.abs(yY) >= BY * Math.abs(pY) && ! function(YY, QY) {
              for (let bY = YY; null !== bY && bY !== QY; bY = bY.parentElement)
                if (bY.scrollWidth > bY.clientWidth + 1) {
                  const YY = getComputedStyle(bY).overflowX;
                  if ("auto" === YY || "scroll" === YY) return !0
                } return !1
            }(QY.target, bY) && HY.current(yY < 0 ? 1 : -1)
          },
          fY = () => {
            lY = null
          };
        return bY.addEventListener("touchstart", vY, {
          passive: !0
        }), bY.addEventListener("touchend", ZY, {
          passive: !0
        }), bY.addEventListener("touchcancel", fY, {
          passive: !0
        }), () => {
          bY.removeEventListener("touchstart", vY), bY.removeEventListener("touchend", ZY), bY.removeEventListener("touchcancel", fY)
        }
      }), [YY, QY])
    }
  },
  11806: (YY, QY, bY) => {
    bY.d(QY, {
      e: () => HY,
      f: () => lY
    });
    const lY = "controllerOpenKeyboard",
      HY = "controllerKeyboardVisible"
  },
  11905: (YY, QY, bY) => {
    bY.d(QY, {
      c: () => KY,
      f: () => AY,
      g: () => GY,
      i: () => DY,
      j: () => LY,
      n: () => mY
    });
    var lY = bY(446),
      HY = bY(64),
      vY = bY(1897),
      qY = bY(1517),
      BY = bY(18),
      VY = bY(29),
      yY = bY(11903);
    const pY = "quickChatPhrases",
      ZY = "quickChatCustomPhrasesChanged",
      fY = {
        "quickChat:gg": "gg",
        "quickChat:hi": "hi",
        "quickChat:thanks": "thanks",
        "quickChat:gl": "gl",
        "quickChat:brb": "brb",
        "quickChat:yes": "yes",
        "quickChat:no": "no",
        "quickChat:help": "help"
      },
      CY = YY => {
        if ("string" !== typeof YY) return null;
        const QY = YY.trim().slice(0, lY._c).trim();
        return "" === QY || QY.startsWith("/") ? null : QY
      },
      oY = YY => {
        const QY = {};
        if (!Array.isArray(YY)) return QY;
        for (const bY of YY) {
          if (!Array.isArray(bY)) continue;
          const YY = yY.e.find((YY => fY[YY] === bY[0])),
            lY = CY(bY[1]);
          void 0 !== YY && null !== lY && (QY[YY] = lY)
        }
        return QY
      };
    let FY = oY(VY.k.getItem(pY));
    const xY = () => {
      FY = oY(VY.k.getItem(pY))
    };
    "undefined" !== typeof window && window.addEventListener("storage", (YY => {
      YY.key !== VY.k.userKeyToStorageKey(pY) && null !== YY.key || (xY(), BY.n.Rp(ZY, FY))
    }));
    const KY = () => FY,
      eY = YY => {
        FY = YY;
        const QY = (YY => yY.e.flatMap((QY => {
          const bY = YY[QY];
          return void 0 === bY ? [] : [
            [fY[QY], bY]
          ]
        })))(YY);
        0 === QY.length ? VY.k.removeItem(pY) : VY.k.setItem(pY, QY), BY.n.Rp(ZY, YY)
      },
      DY = (YY, QY, bY) => {
        const lY = CY(QY),
          HY = {
            ...FY
          };
        null === lY || lY === bY ? delete HY[YY] : HY[YY] = lY, HY[YY] !== FY[YY] && eY(HY)
      },
      GY = YY => {
        if (void 0 !== FY[YY]) {
          const QY = {
            ...FY
          };
          delete QY[YY], eY(QY)
        }
      },
      AY = () => {
        Object.keys(FY).length > 0 && eY({})
      },
      LY = () => (0, vY.f)(ZY, FY),
      mY = () => {
        const {
          t: YY
        } = (0, qY.B)(), QY = LY();
        return (0, HY.useMemo)((() => yY.e.map((bY => {
          var lY;
          return null !== (lY = QY[bY]) && void 0 !== lY ? lY : YY(bY)
        }))), [YY, QY])
      }
  },
  11903: (YY, QY, bY) => {
    bY.d(QY, {
      c: () => vY,
      e: () => lY,
      f: () => HY
    });
    const lY = ["quickChat:gg", "quickChat:hi", "quickChat:thanks", "quickChat:gl", "quickChat:brb", "quickChat:yes", "quickChat:no", "quickChat:help"];
    const HY = new class {
        constructor() {
          this.lastSendMs = -1 / 0
        }
        claim(YY) {
          return !(YY - this.lastSendMs < 2e3) && (this.lastSendMs = YY, !0)
        }
        nextClaimMs() {
          return this.lastSendMs + 2e3
        }
      },
      vY = (YY, QY, bY) => {
        if (!YY.startsWith("/")) return [];
        const lY = [];
        for (let HY = QY.length - 1; HY >= 0 && lY.length < bY; HY--) {
          const bY = QY[HY].trim();
          bY.startsWith(YY) && bY !== YY && !lY.includes(bY) && lY.push(bY)
        }
        return lY
      }
  },
  12062: (YY, QY, bY) => {
    bY.d(QY, {
      e: () => BY,
      h: () => VY
    });
    var lY = bY(16),
      HY = bY(1765),
      vY = bY(105);
    const qY = {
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

    function BY() {
      return (0, vY.isMobile)() && "function" === typeof navigator.vibrate
    }
    const VY = new class {
      constructor(YY) {
        this.deps = YY, this.lastAt = new Map, this.lastAnyAt = -1 / 0, this.playingUntil = -1 / 0, this.playingPriority = 0
      }
      play(YY, QY) {
        var bY;
        if (!this.deps.enabled()) return;
        const lY = qY[YY],
          HY = null !== QY && void 0 !== QY ? QY : lY.pattern;
        if (null === HY) return void console.warn("No vibration pattern for", YY);
        const vY = this.deps.now();
        vY - this.lastAnyAt < 40 && lY.priority < this.playingPriority || vY - (null !== (bY = this.lastAt.get(YY)) && void 0 !== bY ? bY : -1 / 0) < lY.minGapMs || vY < this.playingUntil && lY.priority < this.playingPriority || (this.lastAt.set(YY, vY), this.lastAnyAt = vY, this.playingUntil = vY + HY.reduce(((YY, QY) => YY + QY), 0), this.playingPriority = lY.priority, this.deps.vibrate(HY))
      }
    }({
      vibrate: YY => {
        navigator.vibrate([...YY])
      },
      now: () => performance.now(),
      enabled: () => BY() && lY.d.get("isTouchScreen") && lY.d.get("clientEscMenuOptions").vibration && !(0, HY.g)()
    })
  },
  11963: (YY, QY, bY) => {
    bY.d(QY, {
      e: () => vY,
      f: () => HY
    });
    let lY = null;

    function HY() {
      lY = performance.now()
    }

    function vY() {
      return lY
    }
  },
  12052: (YY, QY, bY) => {
    bY.d(QY, {
      e: () => HY,
      h: () => qY,
      i: () => BY,
      j: () => VY
    });
    var lY = bY(18);
    const HY = "touchSprintChanged";
    let vY = !0;

    function qY() {
      return vY
    }

    function BY(YY) {
      YY !== vY && (vY = YY, lY.n.Rp(HY, YY))
    }

    function VY(YY, QY) {
      return null !== YY && null !== QY && YY > QY
    }
  },
  11898: (YY, QY, bY) => {
    function lY(YY, QY) {
      return !YY.hidden && (QY || !YY.isRewardedAd)
    }

    function HY(YY) {
      return "object" === typeof YY ? YY.option : YY
    }

    function vY(YY, QY) {
      var bY;
      if ("dropdown" === (null === (bY = YY.userInput) || void 0 === bY ? void 0 : bY.type) && "object" === typeof YY.userInput.dropdownOptions[0]) {
        for (const bY of YY.userInput.dropdownOptions)
          if (HY(bY) === QY) return "object" === typeof bY ? bY.cost : YY.cost;
        console.error("Didn't find matching option for dropdown item. Item:", YY, "input:", QY)
      }
      return YY.cost
    }

    function qY(YY, QY, bY) {
      var lY;
      const HY = null !== (lY = bY.excludedPlayers) && void 0 !== lY ? lY : [QY];
      return YY.filter((YY => !HY.includes(YY)))
    }
    bY.d(QY, {
      e: () => vY,
      i: () => HY,
      l: () => qY,
      n: () => lY
    })
  }
};
Object.freeze(modules);
for (const YY in modules) Object.freeze(modules[YY]);