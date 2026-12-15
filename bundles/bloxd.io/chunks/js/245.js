export const id = 245;
export const ids = [245];
export const modules = {
  12288: (OO, yO, EO) => {
    EO.r(yO), EO.d(yO, {
      LegacyTouchCodeEditorIcon: () => DO,
      LegacyTouchMenusRightOfCamera: () => bO
    });
    var kO = EO(58),
      LO = EO(1230),
      zO = EO.n(LO),
      nO = EO(1235),
      dO = EO(24),
      BO = EO(2639),
      HO = EO(4060),
      QO = EO(4134),
      hO = EO(4180),
      VO = EO(4185),
      tO = EO(12290),
      gO = EO(1265);

    function wO(OO) {
      let {
        menuIcon: yO
      } = OO;
      return (0, gO.jsx)(HO.g, {
        menuIcon: yO,
        className: "TopRightIcon"
      })
    }

    function bO(OO) {
      let {
        placed: yO,
        column: EO,
        movedKey: LO
      } = OO;
      const [bO, DO] = (0, kO.useState)(!1), UO = (0, nO.l)(), RO = (0, QO.db)().hudLayouts.portrait, KO = (0, tO.c)(), cO = (0, tO.d)(), FO = (0, hO.H)(RO, cO.map((OO => OO.hudId))), fO = cO.filter((OO => FO.inTray.includes(OO.hudId))), GO = cO.filter((OO => FO.outOfTray.includes(OO.hudId)));
      (0, kO.useLayoutEffect)((() => {
        DO(!1)
      }), [EO, UO]);
      const ZO = cO.map((OO => OO.hudId)).join();
      (0, kO.useLayoutEffect)((() => {
        if ("" !== LO) return dO.l.Bh(VO.p), () => {
          dO.l.Bh(VO.p)
        }
      }), [LO, ZO, EO]);
      const vO = OO => EO => (0, gO.jsx)(HO.g, {
          menuIcon: EO,
          className: zO()("TopRightIcon", VO.i[EO.hudId], OO),
          showPress: !(0, hO.y)(EO.hudId, yO.hudElements[EO.hudId])
        }, EO.id),
        JO = vO(),
        pO = vO("OutOfTray");
      return (0, gO.jsxs)(gO.Fragment, {
        children: [!EO && [...cO].reverse().map(JO), EO && cO.length > 0 && (0, gO.jsxs)("div", {
          className: zO()("TopRightIcon TopRightTrayToggle", {
            Open: bO && "filled" === FO.state,
            Empty: "empty" === FO.state,
            [hO.i]: "gone" === FO.state
          }),
          children: [(0, gO.jsx)(BO.e, {
            icon: "ellipsis",
            touchPressOn: "pointerup",
            onClick: () => {
              DO(!bO)
            }
          }), bO && "filled" === FO.state && (0, gO.jsx)("div", {
            className: "TopRightTray",
            children: fO.map(JO)
          })]
        }), EO && GO.map(pO), KO.rightOfCamera && (0, gO.jsx)(wO, {
          menuIcon: KO.rightOfCamera
        })]
      })
    }

    function DO() {
      const {
        leftEnd: OO
      } = (0, tO.c)();
      return OO && (0, gO.jsx)(wO, {
        menuIcon: OO
      })
    }
  },
  12290: (OO, yO, EO) => {
    EO.d(yO, {
      c: () => FO,
      d: () => KO,
      h: () => cO
    });
    var kO = EO(2436),
      LO = EO(2498),
      zO = EO(4123),
      nO = EO(4067),
      dO = EO(4134),
      BO = EO(4180),
      HO = EO(4060),
      QO = EO(4096),
      hO = EO(4082),
      VO = EO(4125);
    const tO = {
        ...HO.y,
        hudId: "tasks"
      },
      gO = {
        ...HO.k,
        hudId: "cosmetics"
      },
      wO = {
        ...HO.s,
        hudId: "scoreboard"
      },
      bO = {
        ...HO.m,
        hudId: "emotes"
      },
      DO = {
        ...HO.p,
        hudId: "invite"
      },
      UO = {
        ...HO.J,
        hudId: "invite"
      },
      RO = {
        id: "CodeEditor",
        icon: "code",
        noaAction: null,
        open: () => {
          (0, nO.s)(kO.gameBridge.lookup("localPos", null), "touch_button")
        }
      };

    function KO() {
      return function(OO, yO) {
        const EO = [...OO, ...yO];
        return (0, BO.E)(dO.E).flatMap((OO => EO.filter((yO => yO.hudId === OO))))
      }(function() {
        const OO = !!(0, hO.k)("canCustomiseChar"),
          yO = [];
        return (0, HO.C)() && yO.push(tO), OO && yO.push(gO), yO.push(wO, bO), yO
      }(), function() {
        const OO = (0, LO.h)("connectedGame", VO.d);
        return (0, zO.b)() ? [DO] : OO ? [UO] : []
      }())
    }

    function cO() {
      const OO = KO();
      return dO.E.filter((yO => !BO.k.has(yO) || OO.some((OO => OO.hudId === yO))))
    }

    function FO() {
      return {
        rightOfCamera: (0, QO.e)() ? HO.u : null,
        leftEnd: null === (0, HO.A)() ? null : RO
      }
    }
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);