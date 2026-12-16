export const id = 257;
export const ids = [257];
export const modules = {
  12973: (II, JI, iI) => {
    iI.r(JI), iI.d(JI, {
      LegacyTouchCodeEditorIcon: () => XI,
      LegacyTouchMenusRightOfCamera: () => LI
    });
    var pI = iI(66),
      rI = iI(1427),
      mI = iI.n(rI),
      EI = iI(1429),
      gI = iI(19),
      wI = iI(2895),
      MI = iI(4366),
      uI = iI(4437),
      xI = iI(4511),
      kI = iI(4523),
      eI = iI(12978),
      PI = iI(1453);

    function DI(II) {
      let {
        menuIcon: JI
      } = II;
      return (0, PI.jsx)(MI.d, {
        menuIcon: JI,
        className: "TopRightIcon"
      })
    }

    function LI(II) {
      let {
        placed: JI,
        column: iI,
        movedKey: rI
      } = II;
      const [LI, XI] = (0, pI.useState)(!1), HI = (0, EI.g)(), qI = (0, uI.db)().hudLayouts.portrait, hI = (0, eI.c)(), ZI = (0, eI.g)(), KI = (0, xI.N)(qI, ZI.map((II => II.hudId))), yI = ZI.filter((II => KI.inTray.includes(II.hudId))), cI = ZI.filter((II => KI.outOfTray.includes(II.hudId)));
      (0, pI.useLayoutEffect)((() => {
        XI(!1)
      }), [iI, HI]);
      const nI = ZI.map((II => II.hudId)).join();
      (0, pI.useLayoutEffect)((() => {
        if ("" !== rI) return gI.p.Mx(kI.t), () => {
          gI.p.Mx(kI.t)
        }
      }), [rI, nI, iI]);
      const CI = II => iI => (0, PI.jsx)(MI.d, {
          menuIcon: iI,
          className: mI()("TopRightIcon", kI.n[iI.hudId], II),
          showPress: !(0, xI.F)(iI.hudId, JI.hudElements[iI.hudId])
        }, iI.id),
        FI = CI(),
        NI = CI("OutOfTray");
      return (0, PI.jsxs)(PI.Fragment, {
        children: [!iI && [...ZI].reverse().map(FI), iI && ZI.length > 0 && (0, PI.jsxs)("div", {
          className: mI()("TopRightIcon TopRightTrayToggle", {
            Open: LI && "filled" === KI.state,
            Empty: "empty" === KI.state,
            [xI.o]: "gone" === KI.state
          }),
          children: [(0, PI.jsx)(wI.e, {
            icon: "ellipsis",
            touchPressOn: "pointerup",
            onClick: () => {
              XI(!LI)
            }
          }), LI && "filled" === KI.state && (0, PI.jsx)("div", {
            className: "TopRightTray",
            children: yI.map(FI)
          })]
        }), iI && cI.map(NI), hI.rightOfCamera && (0, PI.jsx)(DI, {
          menuIcon: hI.rightOfCamera
        })]
      })
    }

    function XI() {
      const {
        leftEnd: II
      } = (0, eI.c)();
      return II && (0, PI.jsx)(DI, {
        menuIcon: II
      })
    }
  },
  12978: (II, JI, iI) => {
    iI.d(JI, {
      c: () => KI,
      g: () => hI,
      h: () => ZI
    });
    var pI = iI(2679),
      rI = iI(2734),
      mI = iI(4429),
      EI = iI(4370),
      gI = iI(4437),
      wI = iI(4511),
      MI = iI(4366),
      uI = iI(4394),
      xI = iI(4376),
      kI = iI(4433);
    const eI = {
        ...MI.s,
        hudId: "tasks"
      },
      PI = {
        ...MI.f,
        hudId: "cosmetics"
      },
      DI = {
        ...MI.n,
        hudId: "scoreboard"
      },
      LI = {
        ...MI.h,
        hudId: "emotes"
      },
      XI = {
        ...MI.j,
        hudId: "invite"
      },
      HI = {
        ...MI.G,
        hudId: "invite"
      },
      qI = {
        id: "CodeEditor",
        icon: "code",
        noaAction: null,
        open: () => {
          (0, EI.i)(pI.gameBridge.lookup("localPos", null), "touch_button")
        }
      };

    function hI() {
      return function(II, JI) {
        const iI = [...II, ...JI];
        return (0, wI.L)(gI.I).flatMap((II => iI.filter((JI => JI.hudId === II))))
      }(function() {
        const II = !!(0, xI.m)("canCustomiseChar"),
          JI = [];
        return (0, MI.y)() && JI.push(eI), II && JI.push(PI), JI.push(DI, LI), JI
      }(), function() {
        const II = (0, rI.l)("connectedGame", kI.e);
        return (0, mI.d)() ? [XI] : II ? [HI] : []
      }())
    }

    function ZI() {
      const II = hI();
      return gI.I.filter((JI => !wI.q.has(JI) || II.some((II => II.hudId === JI))))
    }

    function KI() {
      return {
        rightOfCamera: (0, uI.b)() ? MI.r : null,
        leftEnd: null === (0, MI.u)() ? null : qI
      }
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);