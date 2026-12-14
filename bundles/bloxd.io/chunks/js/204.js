export const id = 204;
export const ids = [204];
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
  68263: (YY, QY, bY) => {
    bY.r(QY), bY.d(QY, {
      Smp2OnboardingUi: () => xY
    });
    var lY = bY(64),
      HY = bY(1391),
      vY = bY.n(HY),
      qY = bY(65790),
      BY = bY(18),
      VY = bY(41701),
      yY = bY(3911),
      pY = bY(2676),
      ZY = bY(1587),
      fY = bY(5098),
      CY = bY(1393),
      oY = bY(65786),
      FY = bY(1418);

    function xY(YY) {
      let {
        store: QY
      } = YY;
      const bY = function(YY) {
          const [QY, bY] = (0, lY.useState)((() => YY.get()));
          return (0, lY.useEffect)((() => {
            const QY = BY.n.subscribe(oY.e, (YY => {
              bY(YY)
            }));
            return bY(YY.get()), () => {
              BY.n.unsubscribe(QY)
            }
          }), [YY]), QY
        }(QY),
        HY = (0, fY.b)(),
        vY = (0, CY.h)().length > 0,
        qY = !HY && !vY;
      (0, lY.useEffect)((() => {
        QY.setShowing(qY)
      }), [QY, qY]);
      const xY = Boolean(bY.path);
      return (0, lY.useEffect)((() => {
        if (xY) return (0, yY.d)()
      }), [xY]), qY ? (0, FY.jsxs)(FY.Fragment, {
        children: [bY.path && (0, FY.jsx)(VY.g, {
          placement: "topRight",
          children: (0, FY.jsx)(KY, {
            path: bY.path
          })
        }), bY.reward && (0, FY.jsxs)(ZY.c, {
          level: 3,
          surface: "hud",
          className: "Smp2RewardCard",
          role: "status",
          style: {
            "--smp2-reward-show-ms": `${oY.f}ms`
          },
          children: [(0, FY.jsx)("span", {
            className: "Smp2RewardBurst",
            "aria-hidden": "true"
          }), (0, FY.jsx)("div", {
            className: "Smp2RewardIcon",
            children: (0, FY.jsx)(pY.d, {
              itemName: bY.reward.icon,
              amount: 1
            })
          }), (0, FY.jsxs)("div", {
            className: "Smp2RewardText",
            children: [(0, FY.jsx)("strong", {
              children: bY.reward.title
            }), (0, FY.jsx)("span", {
              children: bY.reward.text
            })]
          })]
        }, bY.reward.id)]
      }) : null
    }

    function KY(YY) {
      let {
        path: QY
      } = YY;
      const bY = QY.steps[QY.step],
        lY = (0, qY.j)(bY);
      return (0, FY.jsxs)(ZY.c, {
        level: 2,
        surface: "hud",
        className: "Smp2PathCard",
        children: [(0, FY.jsx)("span", {
          className: "Smp2PathTitle",
          children: QY.title
        }), (0, FY.jsx)("div", {
          className: "Smp2PathSegments",
          "aria-hidden": "true",
          children: QY.steps.map(((YY, bY) => (0, FY.jsx)("span", {
            className: vY()("Smp2PathSegment", {
              Filled: bY < QY.step,
              Current: bY === QY.step
            })
          }, YY.key)))
        }), (0, FY.jsxs)("div", {
          className: "Smp2PathStep",
          children: [(0, FY.jsx)(ZY.c, {
            level: 2,
            surface: "tint",
            className: "Smp2PathStepIcon",
            children: (0, FY.jsx)(pY.d, {
              itemName: bY.icon,
              amount: 1
            })
          }), (0, FY.jsx)("span", {
            className: "Smp2PathStepText",
            children: bY.text
          }), lY > 1 && (0, FY.jsxs)("span", {
            className: "Smp2PathStepProgress",
            children: [QY.progress, "/", lY]
          })]
        }, `${QY.step}`)]
      })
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
  }
};
Object.freeze(modules);
for (const YY in modules) Object.freeze(modules[YY]);