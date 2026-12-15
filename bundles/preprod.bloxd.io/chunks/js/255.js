export const id = 255;
export const ids = [255];
export const modules = {
  12672: (DD, JD, FD) => {
    FD.r(JD), FD.d(JD, {
      LegacyTouchCodeEditorIcon: () => GD,
      LegacyTouchMenusRightOfCamera: () => rD
    });
    var kD = FD(66),
      sD = FD(1319),
      UD = FD.n(sD),
      xD = FD(1324),
      dD = FD(22),
      uD = FD(2888),
      pD = FD(4136),
      zD = FD(4203),
      jD = FD(4252),
      tD = FD(4261),
      eD = FD(12675),
      yD = FD(1349);

    function hD(DD) {
      let {
        menuIcon: JD
      } = DD;
      return (0, yD.jsx)(pD.e, {
        menuIcon: JD,
        className: "TopRightIcon"
      })
    }

    function rD(DD) {
      let {
        placed: JD,
        column: FD,
        movedKey: sD
      } = DD;
      const [rD, GD] = (0, kD.useState)(!1), BD = (0, xD.l)(), LD = (0, zD.fb)().hudLayouts.portrait, SD = (0, eD.d)(), fD = (0, eD.h)(), nD = (0, jD.O)(LD, fD.map((DD => DD.hudId))), qD = fD.filter((DD => nD.inTray.includes(DD.hudId))), ID = fD.filter((DD => nD.outOfTray.includes(DD.hudId)));
      (0, kD.useLayoutEffect)((() => {
        GD(!1)
      }), [FD, BD]);
      const cD = fD.map((DD => DD.hudId)).join();
      (0, kD.useLayoutEffect)((() => {
        if ("" !== sD) return dD.h.zj(tD.u), () => {
          dD.h.zj(tD.u)
        }
      }), [sD, cD, FD]);
      const CD = DD => FD => (0, yD.jsx)(pD.e, {
          menuIcon: FD,
          className: UD()("TopRightIcon", tD.o[FD.hudId], DD),
          showPress: !(0, jD.D)(FD.hudId, JD.hudElements[FD.hudId])
        }, FD.id),
        ZD = CD(),
        VD = CD("OutOfTray");
      return (0, yD.jsxs)(yD.Fragment, {
        children: [!FD && [...fD].reverse().map(ZD), FD && fD.length > 0 && (0, yD.jsxs)("div", {
          className: UD()("TopRightIcon TopRightTrayToggle", {
            Open: rD && "filled" === nD.state,
            Empty: "empty" === nD.state,
            [jD.k]: "gone" === nD.state
          }),
          children: [(0, yD.jsx)(uD.d, {
            icon: "ellipsis",
            touchPressOn: "pointerup",
            onClick: () => {
              GD(!rD)
            }
          }), rD && "filled" === nD.state && (0, yD.jsx)("div", {
            className: "TopRightTray",
            children: qD.map(ZD)
          })]
        }), FD && ID.map(VD), SD.rightOfCamera && (0, yD.jsx)(hD, {
          menuIcon: SD.rightOfCamera
        })]
      })
    }

    function GD() {
      const {
        leftEnd: DD
      } = (0, eD.d)();
      return DD && (0, yD.jsx)(hD, {
        menuIcon: DD
      })
    }
  },
  12675: (DD, JD, FD) => {
    FD.d(JD, {
      d: () => nD,
      h: () => SD,
      l: () => fD
    });
    var kD = FD(2711),
      sD = FD(2772),
      UD = FD(4192),
      xD = FD(4144),
      dD = FD(4203),
      uD = FD(4252),
      pD = FD(4136),
      zD = FD(4168),
      jD = FD(4150),
      tD = FD(4199);
    const eD = {
        ...pD.x,
        hudId: "tasks"
      },
      yD = {
        ...pD.i,
        hudId: "cosmetics"
      },
      hD = {
        ...pD.p,
        hudId: "scoreboard"
      },
      rD = {
        ...pD.l,
        hudId: "emotes"
      },
      GD = {
        ...pD.m,
        hudId: "invite"
      },
      BD = {
        ...pD.F,
        hudId: "invite"
      },
      LD = {
        id: "CodeEditor",
        icon: "code",
        noaAction: null,
        open: () => {
          (0, xD.l)(kD.gameBridge.lookup("localPos", null), "touch_button")
        }
      };

    function SD() {
      return function(DD, JD) {
        const FD = [...DD, ...JD];
        return (0, uD.K)(dD.A).flatMap((DD => FD.filter((JD => JD.hudId === DD))))
      }(function() {
        const DD = !!(0, jD.n)("canCustomiseChar"),
          JD = [];
        return (0, pD.D)() && JD.push(eD), DD && JD.push(yD), JD.push(hD, rD), JD
      }(), function() {
        const DD = (0, sD.h)("connectedGame", tD.c);
        return (0, UD.d)() ? [GD] : DD ? [BD] : []
      }())
    }

    function fD() {
      const DD = SD();
      return dD.A.filter((JD => !uD.o.has(JD) || DD.some((DD => DD.hudId === JD))))
    }

    function nD() {
      return {
        rightOfCamera: (0, zD.e)() ? pD.t : null,
        leftEnd: null === (0, pD.B)() ? null : LD
      }
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);