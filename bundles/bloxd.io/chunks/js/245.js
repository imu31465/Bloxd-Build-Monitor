export const id = 245;
export const ids = [245];
export const modules = {
  12529: (YY, QY, bY) => {
    bY.r(QY), bY.d(QY, {
      LegacyTouchCodeEditorIcon: () => KY,
      LegacyTouchMenusRightOfCamera: () => xY
    });
    var lY = bY(64),
      HY = bY(1391),
      vY = bY.n(HY),
      qY = bY(1393),
      BY = bY(18),
      VY = bY(2743),
      yY = bY(4141),
      pY = bY(4217),
      ZY = bY(4283),
      fY = bY(4293),
      CY = bY(12532),
      oY = bY(1418);

    function FY(YY) {
      let {
        menuIcon: QY
      } = YY;
      return (0, oY.jsx)(yY.d, {
        menuIcon: QY,
        className: "TopRightIcon"
      })
    }

    function xY(YY) {
      let {
        placed: QY,
        column: bY,
        movedKey: HY
      } = YY;
      const [xY, KY] = (0, lY.useState)(!1), eY = (0, qY.j)(), DY = (0, pY.ab)().hudLayouts.portrait, GY = (0, CY.c)(), AY = (0, CY.g)(), LY = (0, ZY.C)(DY, AY.map((YY => YY.hudId))), mY = AY.filter((YY => LY.inTray.includes(YY.hudId))), PY = AY.filter((YY => LY.outOfTray.includes(YY.hudId)));
      (0, lY.useLayoutEffect)((() => {
        KY(!1)
      }), [bY, eY]);
      const rY = AY.map((YY => YY.hudId)).join();
      (0, lY.useLayoutEffect)((() => {
        if ("" !== HY) return BY.n.Rp(fY.x), () => {
          BY.n.Rp(fY.x)
        }
      }), [HY, rY, bY]);
      const jY = YY => bY => (0, oY.jsx)(yY.d, {
          menuIcon: bY,
          className: vY()("TopRightIcon", fY.q[bY.hudId], YY),
          showPress: !(0, ZY.u)(bY.hudId, QY.hudElements[bY.hudId])
        }, bY.id),
        cY = jY(),
        hY = jY("OutOfTray");
      return (0, oY.jsxs)(oY.Fragment, {
        children: [!bY && [...AY].reverse().map(cY), bY && AY.length > 0 && (0, oY.jsxs)("div", {
          className: vY()("TopRightIcon TopRightTrayToggle", {
            Open: xY && "filled" === LY.state,
            Empty: "empty" === LY.state,
            [ZY.i]: "gone" === LY.state
          }),
          children: [(0, oY.jsx)(VY.c, {
            icon: "ellipsis",
            touchPressOn: "pointerup",
            onClick: () => {
              KY(!xY)
            }
          }), xY && "filled" === LY.state && (0, oY.jsx)("div", {
            className: "TopRightTray",
            children: mY.map(cY)
          })]
        }), bY && PY.map(hY), GY.rightOfCamera && (0, oY.jsx)(FY, {
          menuIcon: GY.rightOfCamera
        })]
      })
    }

    function KY() {
      const {
        leftEnd: YY
      } = (0, CY.c)();
      return YY && (0, oY.jsx)(FY, {
        menuIcon: YY
      })
    }
  },
  12532: (YY, QY, bY) => {
    bY.d(QY, {
      c: () => LY,
      g: () => GY,
      i: () => AY
    });
    var lY = bY(2547),
      HY = bY(2596),
      vY = bY(4210),
      qY = bY(4148),
      BY = bY(4217),
      VY = bY(4283),
      yY = bY(4141),
      pY = bY(4179),
      ZY = bY(4158),
      fY = bY(4214);
    const CY = {
        ...yY.x,
        hudId: "tasks"
      },
      oY = {
        ...yY.h,
        hudId: "cosmetics"
      },
      FY = {
        ...yY.r,
        hudId: "scoreboard"
      },
      xY = {
        ...yY.l,
        hudId: "emotes"
      },
      KY = {
        ...yY.o,
        hudId: "invite"
      },
      eY = {
        ...yY.E,
        hudId: "invite"
      },
      DY = {
        id: "CodeEditor",
        icon: "code",
        noaAction: null,
        open: () => {
          (0, qY.k)(lY.gameBridge.lookup("localPos", null), "touch_button")
        }
      };

    function GY() {
      return function(YY, QY) {
        const bY = [...YY, ...QY];
        return (0, VY.B)(BY.B).flatMap((YY => bY.filter((QY => QY.hudId === YY))))
      }(function() {
        const YY = !!(0, ZY.k)("canCustomiseChar"),
          QY = [];
        return (0, yY.B)() && QY.push(CY), YY && QY.push(oY), QY.push(FY, xY), QY
      }(), function() {
        const YY = (0, HY.h)("connectedGame", fY.d);
        return (0, vY.e)() ? [KY] : YY ? [eY] : []
      }())
    }

    function AY() {
      const YY = GY();
      return BY.B.filter((QY => !VY.k.has(QY) || YY.some((YY => YY.hudId === QY))))
    }

    function LY() {
      return {
        rightOfCamera: (0, pY.b)() ? yY.t : null,
        leftEnd: null === (0, yY.A)() ? null : DY
      }
    }
  }
};
Object.freeze(modules);
for (const YY in modules) Object.freeze(modules[YY]);