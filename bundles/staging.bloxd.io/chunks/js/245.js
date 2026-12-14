export const id = 245;
export const ids = [245];
export const modules = {
  12340: (pp, op, gp) => {
    gp.r(op), gp.d(op, {
      LegacyTouchCodeEditorIcon: () => Up,
      LegacyTouchMenusRightOfCamera: () => ip
    });
    var Zp = gp(64),
      Tp = gp(1396),
      zp = gp.n(Tp),
      Op = gp(1401),
      Dp = gp(20),
      ap = gp(2819),
      Bp = gp(4227),
      Ip = gp(4291),
      lp = gp(4338),
      bp = gp(4344),
      jp = gp(12344),
      qp = gp(1620);

    function Cp(pp) {
      let {
        menuIcon: op
      } = pp;
      return (0, qp.jsx)(Bp.e, {
        menuIcon: op,
        className: "TopRightIcon"
      })
    }

    function ip(pp) {
      let {
        placed: op,
        column: gp,
        movedKey: Tp
      } = pp;
      const [ip, Up] = (0, Zp.useState)(!1), rp = (0, Op.j)(), dp = (0, Ip.gb)().hudLayouts.portrait, Vp = (0, jp.b)(), vp = (0, jp.d)(), Sp = (0, lp.P)(dp, vp.map((pp => pp.hudId))), Rp = vp.filter((pp => Sp.inTray.includes(pp.hudId))), Fp = vp.filter((pp => Sp.outOfTray.includes(pp.hudId)));
      (0, Zp.useLayoutEffect)((() => {
        Up(!1)
      }), [gp, rp]);
      const Ap = vp.map((pp => pp.hudId)).join();
      (0, Zp.useLayoutEffect)((() => {
        if ("" !== Tp) return Dp.e.Zl(bp.u), () => {
          Dp.e.Zl(bp.u)
        }
      }), [Tp, Ap, gp]);
      const yp = pp => gp => (0, qp.jsx)(Bp.e, {
          menuIcon: gp,
          className: zp()("TopRightIcon", bp.o[gp.hudId], pp),
          showPress: !(0, lp.H)(gp.hudId, op.hudElements[gp.hudId])
        }, gp.id),
        sp = yp(),
        Jp = yp("OutOfTray");
      return (0, qp.jsxs)(qp.Fragment, {
        children: [!gp && [...vp].reverse().map(sp), gp && vp.length > 0 && (0, qp.jsxs)("div", {
          className: zp()("TopRightIcon TopRightTrayToggle", {
            Open: ip && "filled" === Sp.state,
            Empty: "empty" === Sp.state,
            [lp.o]: "gone" === Sp.state
          }),
          children: [(0, qp.jsx)(ap.b, {
            icon: "ellipsis",
            touchPressOn: "pointerup",
            onClick: () => {
              Up(!ip)
            }
          }), ip && "filled" === Sp.state && (0, qp.jsx)("div", {
            className: "TopRightTray",
            children: Rp.map(sp)
          })]
        }), gp && Fp.map(Jp), Vp.rightOfCamera && (0, qp.jsx)(Cp, {
          menuIcon: Vp.rightOfCamera
        })]
      })
    }

    function Up() {
      const {
        leftEnd: pp
      } = (0, jp.b)();
      return pp && (0, qp.jsx)(Cp, {
        menuIcon: pp
      })
    }
  },
  12344: (pp, op, gp) => {
    gp.d(op, {
      b: () => Sp,
      d: () => Vp,
      h: () => vp
    });
    var Zp = gp(2611),
      Tp = gp(2670),
      zp = gp(4286),
      Op = gp(4232),
      Dp = gp(4291),
      ap = gp(4338),
      Bp = gp(4227),
      Ip = gp(4253),
      lp = gp(4239),
      bp = gp(4289);
    const jp = {
        ...Bp.t,
        hudId: "tasks"
      },
      qp = {
        ...Bp.f,
        hudId: "cosmetics"
      },
      Cp = {
        ...Bp.n,
        hudId: "scoreboard"
      },
      ip = {
        ...Bp.h,
        hudId: "emotes"
      },
      Up = {
        ...Bp.k,
        hudId: "invite"
      },
      rp = {
        ...Bp.C,
        hudId: "invite"
      },
      dp = {
        id: "CodeEditor",
        icon: "code",
        noaAction: null,
        open: () => {
          (0, Op.m)(Zp.gameBridge.lookup("localPos", null), "touch_button")
        }
      };

    function Vp() {
      return function(pp, op) {
        const gp = [...pp, ...op];
        return (0, ap.N)(Dp.E).flatMap((pp => gp.filter((op => op.hudId === pp))))
      }(function() {
        const pp = !!(0, lp.h)("canCustomiseChar"),
          op = [];
        return (0, Bp.y)() && op.push(jp), pp && op.push(qp), op.push(Cp, ip), op
      }(), function() {
        const pp = (0, Tp.h)("connectedGame", bp.b);
        return (0, zp.b)() ? [Up] : pp ? [rp] : []
      }())
    }

    function vp() {
      const pp = Vp();
      return Dp.E.filter((op => !ap.s.has(op) || pp.some((pp => pp.hudId === op))))
    }

    function Sp() {
      return {
        rightOfCamera: (0, Ip.e)() ? Bp.q : null,
        leftEnd: null === (0, Bp.x)() ? null : dp
      }
    }
  }
};
Object.freeze(modules);
for (const pp in modules) Object.freeze(modules[pp]);