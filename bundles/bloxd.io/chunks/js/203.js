export const id = 203;
export const ids = [203];
export const modules = {
  41701: (YY, QY, bY) => {
    bY.d(QY, {
      c: () => xY,
      g: () => eY,
      j: () => CY,
      n: () => GY,
      p: () => fY,
      t: () => DY,
      x: () => KY
    });
    var lY = bY(38365),
      HY = bY(4196),
      vY = bY(4204),
      qY = bY(11844),
      BY = bY(1897),
      VY = bY(41315),
      yY = bY(64),
      pY = bY(84),
      ZY = bY(1418);

    function fY() {
      var YY;
      return (0, BY.f)(HY.g, (0, HY.I)()), (0, ZY.jsx)(ZY.Fragment, {
        children: null === (YY = (0, HY.I)()) || void 0 === YY ? void 0 : YY.content
      })
    }

    function CY(YY) {
      var QY;
      let {
        show: bY
      } = YY;
      (0, BY.f)(HY.g, (0, HY.I)());
      const VY = null === (QY = (0, HY.I)()) || void 0 === QY ? void 0 : QY.menu;
      return (0, yY.useEffect)((() => {
        var YY;
        bY || (null === VY || void 0 === VY || null === (YY = VY.onClose) || void 0 === YY || YY.call(VY), (0, vY.l)())
      }), [bY, VY]), (0, yY.useEffect)((() => bY ? (0, qY.f)(vY.v, vY.e) : void 0), [bY]), (0, ZY.jsx)(lY.b, {
        showing: bY,
        globallyUniqueKey: "clientGameMenu",
        children: null === VY || void 0 === VY ? void 0 : VY.content
      })
    }
    const oY = new Map;

    function FY(YY) {
      let QY = oY.get(YY);
      return QY || (QY = new VY.e, oY.set(YY, QY)), QY
    }

    function xY(YY) {
      let {
        placement: QY = "bottom"
      } = YY;
      const bY = (0, yY.useRef)(null);
      return (0, yY.useLayoutEffect)((() => FY(QY).claim(bY.current)), [QY]), (0, ZY.jsx)("div", {
        ref: bY,
        id: `clientGameHud-${QY}`,
        style: {
          display: "contents"
        }
      })
    }

    function KY(YY) {
      return (0, VY.h)(FY(YY))
    }

    function eY(YY) {
      let {
        children: QY,
        placement: bY = "bottom"
      } = YY;
      const lY = KY(bY);
      return lY ? (0, pY.createPortal)(QY, lY) : null
    }
    const DY = new VY.e;

    function GY() {
      const YY = (0, VY.h)(DY);
      return (0, ZY.jsx)("div", {
        className: "ClientGameTopCentre",
        style: null === YY ? void 0 : {
          "--top-hud-floor": `${YY}px`
        },
        children: (0, ZY.jsx)(xY, {
          placement: "topCentre"
        })
      })
    }
  },
  38365: (YY, QY, bY) => {
    bY.d(QY, {
      b: () => vY
    });
    var lY = bY(6691),
      HY = bY(6673);

    function vY(YY) {
      let {
        children: QY,
        showing: bY,
        globallyUniqueKey: vY,
        alwaysMountChildren: qY = !1,
        doGameplayStartStopOnShow: BY = !0,
        keepsMovement: VY = !1
      } = YY;
      return (0, HY.d)(!0, bY, vY, VY), (0, lY.b)(BY, bY), bY || qY ? QY : null
    }
  },
  38720: (YY, QY, bY) => {
    bY.d(QY, {
      B: () => DY,
      D: () => GY,
      H: () => AY,
      J: () => fY,
      N: () => rY,
      d: () => eY,
      e: () => KY,
      h: () => FY,
      l: () => xY,
      p: () => VY,
      t: () => yY,
      x: () => pY,
      y: () => ZY
    });
    var lY = bY(64),
      HY = bY(4809),
      vY = bY(4293),
      qY = bY(18),
      BY = bY(6335);
    const VY = 8,
      yY = "InGameHeaderContainer",
      pY = "TopRightElements",
      ZY = "TopRightAlerts";

    function fY(YY) {
      const [QY] = (0, HY.c)(), [bY, vY] = (0, lY.useState)(!1);
      return (0, lY.useLayoutEffect)((() => {
        if (!YY) return;
        const QY = document.querySelector(`.${yY}`),
          bY = document.querySelector(`.${pY}`),
          lY = () => {
            const lY = YY.getBoundingClientRect(),
              HY = QY ? QY.getBoundingClientRect().right : 0,
              qY = bY ? bY.getBoundingClientRect().left : window.innerWidth,
              BY = lY.left < HY + VY,
              yY = lY.right > qY - VY;
            vY(BY || yY)
          };
        lY();
        const HY = new ResizeObserver(lY);
        return HY.observe(YY), QY && HY.observe(QY), bY && HY.observe(bY), () => {
          HY.disconnect()
        }
      }), [YY, QY]), bY
    }
    const CY = `.InGameUi .${yY}`,
      oY = [CY, ".InGameUi .TopRightIcons", ".InGameUi .TopRightElementsRight"],
      FY = `.InGameUi .${pY}`,
      xY = `${FY} .${BY.b}`,
      KY = "cornerPushed",
      eY = 1e3;

    function DY(YY, QY, bY) {
      for (const lY of bY) QY.includes(lY) || YY.observe(lY);
      for (const lY of QY) bY.includes(lY) || YY.unobserve(lY);
      return bY
    }

    function GY(YY, QY) {
      return LY(YY).some((YY => mY(YY, QY)))
    }

    function AY(YY, QY) {
      return LY(YY).some((YY => {
        var bY;
        return YY.getBoundingClientRect().bottom > QY.top && 0 !== (null === (bY = YY.closest(`.${BY.f}-exit`)) || void 0 === bY ? void 0 : bY.getBoundingClientRect().height) && mY(YY, QY)
      }))
    }

    function LY(YY) {
      return Array.from(YY.querySelectorAll(`:scope > .${BY.f} .NotificationToast`))
    }

    function mY(YY, QY) {
      const bY = YY.getBoundingClientRect(),
        lY = new DOMMatrixReadOnly(getComputedStyle(YY).transform).m41;
      return bY.width > 0 && QY.left < bY.right - lY + VY && QY.right > bY.left - lY - VY
    }
    const PY = {
      top: null,
      bottom: null,
      belowToasts: null
    };

    function rY(YY) {
      let QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : YY,
        bY = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        HY = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const [BY, yY] = (0, lY.useState)(PY), pY = (0, lY.useRef)(null);
      return (0, lY.useLayoutEffect)((() => {
        if (!YY) return;
        const lY = new ResizeObserver((() => {
          LY()
        }));
        lY.observe(YY), QY && QY !== YY && lY.observe(QY);
        let BY = [],
          fY = null;

        function KY(YY, QY, bY) {
          yY((lY => lY.top === YY && lY.bottom === QY && lY.belowToasts === bY ? lY : {
            top: YY,
            bottom: QY,
            belowToasts: bY
          }))
        }

        function AY(YY) {
          var bY, lY;
          const HY = null !== (bY = null === QY || void 0 === QY || null === (lY = QY.offsetParent) || void 0 === lY ? void 0 : lY.getBoundingClientRect().top) && void 0 !== bY ? bY : 0;
          return Math.ceil(YY + VY / 2) - Math.round(HY)
        }

        function LY() {
          var QY;
          const vY = YY.getBoundingClientRect(),
            qY = Math.ceil(vY.bottom),
            yY = function() {
              var YY, QY;
              const bY = oY.map((YY => document.querySelector(YY))).filter((YY => null !== YY));
              fY = HY ? document.querySelector(xY) : null;
              const vY = null === (YY = fY) || void 0 === YY ? void 0 : YY.closest(FY),
                qY = null === (QY = fY) || void 0 === QY ? void 0 : QY.closest(`.${ZY}`);
              return BY = DY(lY, BY, fY && vY && qY ? [...bY, fY, vY, qY] : bY), bY
            }(),
            pY = function(YY) {
              if (!fY) return null;
              const QY = fY.getBoundingClientRect();
              return QY.height <= 0 ? null : GY(fY, YY) ? AY(QY.bottom) : null
            }(vY),
            eY = yY.filter((YY => {
              const QY = YY.getBoundingClientRect();
              return QY.width > 0 && QY.height > 0 && vY.left < QY.right + VY && vY.right > QY.left - VY
            }));
          if (0 === eY.length && !bY) return void KY(null, qY, pY);
          const LY = yY.find((YY => YY.matches(CY)));
          KY(AY(Math.max(null !== (QY = null === LY || void 0 === LY ? void 0 : LY.getBoundingClientRect().bottom) && void 0 !== QY ? QY : 0, ...eY.map((YY => YY.getBoundingClientRect().bottom)))), qY, pY)
        }
        pY.current = LY;
        const mY = setInterval(LY, eY);
        LY(), window.addEventListener("resize", LY);
        const PY = (0, qY.p)(vY.f, LY);
        return () => {
          pY.current = null, lY.disconnect(), clearInterval(mY), window.removeEventListener("resize", LY), PY()
        }
      }), [YY, QY, bY, HY]), (0, lY.useLayoutEffect)((() => {
        var YY;
        null === (YY = pY.current) || void 0 === YY || YY.call(pY)
      }), [BY.top, BY.belowToasts]), BY
    }
  },
  11844: (YY, QY, bY) => {
    bY.d(QY, {
      d: () => vY,
      f: () => HY
    });
    let lY = null;
    const HY = function(YY) {
        const QY = {
          cycle: YY,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return lY = QY, () => {
          lY === QY && (lY = null)
        }
      },
      vY = () => {
        var YY;
        return null !== (YY = lY) && void 0 !== YY && YY.canCycle() ? lY.cycle : null
      }
  },
  65589: (YY, QY, bY) => {
    bY.d(QY, {
      c: () => VY,
      d: () => qY,
      e: () => BY,
      i: () => yY,
      j: () => ZY,
      m: () => fY,
      n: () => pY
    });
    const lY = [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1],
      HY = [0, 1, 2, 0, 2, 3],
      vY = [4, 5];

    function qY(YY, QY, bY, lY, HY) {
      for (let qY = 0; qY < 6; qY++) vY.includes(qY) === HY && CY(YY, QY, bY, lY, qY)
    }

    function BY(YY, QY, bY, lY) {
      for (let HY = 0; HY < 6; HY++) CY(YY, QY, bY, lY, HY)
    }

    function VY(YY, QY, bY, lY, HY) {
      for (let vY = 0; vY < 3; vY++) {
        const [qY, VY] = [(vY + 1) % 3, (vY + 2) % 3];
        for (const yY of [-1, 1])
          for (const pY of [-1, 1]) {
            const ZY = [bY[0], bY[1], bY[2]];
            ZY[qY] += yY * lY[qY] / 2, ZY[VY] += pY * lY[VY] / 2;
            const fY = [HY, HY, HY];
            fY[vY] = lY[vY] + HY, BY(YY, QY, ZY, fY)
          }
      }
    }

    function yY(YY, QY, bY, vY, qY) {
      for (let BY = 0; BY < 6; BY++)
        for (const VY of [0, 1]) {
          const [yY, pY, ZY] = [VY + 2, VY + 1, (VY + 3) % 4], fY = YY.length / 3;
          for (const [QY, HY] of [
              [VY, pY],
              [yY, pY],
              [yY, ZY],
              [VY, ZY]
            ])
            for (let VY = 0; VY < 3; VY++) {
              const yY = lY[3 * (4 * BY + QY) + VY],
                pY = lY[3 * (4 * BY + HY) + VY];
              YY.push((yY + (pY - yY) * qY) * vY / 2 + bY[VY])
            }
          for (const YY of HY) QY.push(fY + YY)
        }
    }

    function pY(YY, QY, bY) {
      const lY = [QY[0] - YY[0], QY[1] - YY[1], QY[2] - YY[2]],
        HY = [(YY[0] + QY[0]) / 2, (YY[1] + QY[1]) / 2, (YY[2] + QY[2]) / 2],
        vY = [];
      for (let qY = 0; qY < 3; qY++) {
        const BY = (qY + 1) % 3,
          VY = (qY + 2) % 3;
        for (const yY of [YY[BY], QY[BY]])
          for (const pY of [YY[VY], QY[VY]]) {
            const YY = [0, 0, 0],
              QY = [bY, bY, bY];
            YY[qY] = HY[qY], QY[qY] = lY[qY] + bY, YY[BY] = yY, YY[VY] = pY, vY.push([YY, QY])
          }
      }
      return vY
    }

    function ZY(YY, QY, bY) {
      const lY = QY[0][0],
        HY = [],
        vY = [];
      for (const [qY, VY] of QY) BY(HY, vY, [qY[0] - lY[0], qY[1] - lY[1], qY[2] - lY[2]], VY);
      return YY.createGameMesh({
        positions: HY,
        indices: vY
      }, bY, lY)
    }

    function fY(YY, QY, bY, lY) {
      const HY = [],
        vY = [];
      for (const [qY, VY, yY, pY, ZY, fY] of QY) BY(HY, vY, [pY + .5, ZY + .5, fY + .5], [qY, VY, yY]);
      return YY.createGameMesh({
        positions: HY,
        indices: vY
      }, bY, lY)
    }

    function CY(YY, QY, bY, vY, qY) {
      let [BY, VY, yY] = bY, [pY, ZY, fY] = vY;
      const CY = YY.length / 3;
      for (let HY = 4 * qY; HY < 4 * qY + 4; HY++) YY.push(lY[3 * HY] * pY / 2 + BY, lY[3 * HY + 1] * ZY / 2 + VY, lY[3 * HY + 2] * fY / 2 + yY);
      for (const lY of HY) QY.push(CY + lY)
    }
  },
  65736: (YY, QY, bY) => {
    bY.d(QY, {
      d: () => BY
    });
    var lY = bY(65734);
    const HY = 5,
      vY = [0, 0, 0],
      qY = {
        x: 0,
        y: 0,
        distSq: 0
      };

    function BY(YY, QY, bY, BY, VY, yY) {
      let [pY, ZY, fY] = BY;
      const CY = (pY + .5 - bY[0]) ** 2 + (ZY - bY[1]) ** 2 + (fY + .5 - bY[2]) ** 2;
      let oY = null;
      CY <= yY ** 2 && (vY[0] = pY + .5, vY[1] = ZY + VY, vY[2] = fY + .5, oY = QY.projectWorldPosToViewport(vY));
      const FY = null !== oY && oY.x > -HY && oY.x < 100 + HY && oY.y > -HY && oY.y < 100 + HY;
      return (0, lY.h)(YY, !FY), FY ? (qY.x = oY.x, qY.y = oY.y, qY.distSq = CY, qY) : null
    }
  },
  41315: (YY, QY, bY) => {
    bY.d(QY, {
      e: () => HY,
      h: () => vY
    });
    var lY = bY(64);
    class HY {
      constructor() {
        this.value = null, this.listeners = new Set
      }
      set(YY) {
        if (YY !== this.value) {
          this.value = YY;
          for (const YY of this.listeners) YY()
        }
      }
      claim(YY) {
        return this.set(YY), () => {
          this.value === YY && this.set(null)
        }
      }
      get() {
        return this.value
      }
      subscribe(YY) {
        return this.listeners.add(YY), () => {
          this.listeners.delete(YY)
        }
      }
    }

    function vY(YY) {
      const [QY, bY] = (0, lY.useState)((() => YY.get()));
      return (0, lY.useEffect)((() => (bY(YY.get()), YY.subscribe((() => {
        bY(YY.get())
      })))), [YY]), QY
    }
  },
  65734: (YY, QY, bY) => {
    bY.d(QY, {
      e: () => qY,
      h: () => vY
    });
    const lY = new WeakMap;

    function HY(YY) {
      let QY = lY.get(YY);
      return QY || (QY = {
        hidden: YY.hidden,
        x: NaN,
        y: NaN
      }, lY.set(YY, QY)), QY
    }

    function vY(YY, QY) {
      const bY = HY(YY);
      bY.hidden !== QY && (bY.hidden = QY, YY.hidden = QY)
    }

    function qY(YY, QY, bY) {
      const lY = HY(YY);
      lY.x === QY && lY.y === bY || (lY.x = QY, lY.y = bY, YY.style.translate = `${QY}vw ${bY}vh`)
    }
  }
};
Object.freeze(modules);
for (const YY in modules) Object.freeze(modules[YY]);