export const id = 257;
export const ids = [257];
export const modules = {
  12805: (ww, Pw, Uw) => {
    Uw.r(Pw), Uw.d(Pw, {
      LegacyTouchCodeEditorIcon: () => gw,
      LegacyTouchMenusRightOfCamera: () => Zw
    });
    var Fw = Uw(76),
      Dw = Uw(1390),
      uw = Uw.n(Dw),
      jw = Uw(1392),
      pw = Uw(25),
      ow = Uw(2865),
      Lw = Uw(4314),
      Kw = Uw(4367),
      tw = Uw(4441),
      ew = Uw(4447),
      Qw = Uw(12807),
      hw = Uw(1428);

    function Ew(ww) {
      let {
        menuIcon: Pw
      } = ww;
      return (0, hw.jsx)(Lw.h, {
        menuIcon: Pw,
        className: "TopRightIcon"
      })
    }

    function Zw(ww) {
      let {
        placed: Pw,
        column: Uw,
        movedKey: Dw
      } = ww;
      const [Zw, gw] = (0, Fw.useState)(!1), Ww = (0, jw.k)(), nw = (0, Kw.mb)().hudLayouts.portrait, sw = (0, Qw.b)(), aw = (0, Qw.c)(), Aw = (0, tw.H)(nw, aw.map((ww => ww.hudId))), lw = aw.filter((ww => Aw.inTray.includes(ww.hudId))), dw = aw.filter((ww => Aw.outOfTray.includes(ww.hudId)));
      (0, Fw.useLayoutEffect)((() => {
        gw(!1)
      }), [Uw, Ww]);
      const Hw = aw.map((ww => ww.hudId)).join();
      (0, Fw.useLayoutEffect)((() => {
        if ("" !== Dw) return pw.l.Kt(ew.u), () => {
          pw.l.Kt(ew.u)
        }
      }), [Dw, Hw, Uw]);
      const qw = ww => Uw => (0, hw.jsx)(Lw.h, {
          menuIcon: Uw,
          className: uw()("TopRightIcon", ew.o[Uw.hudId], ww),
          showPress: !(0, tw.B)(Uw.hudId, Pw.hudElements[Uw.hudId])
        }, Uw.id),
        Mw = qw(),
        mw = qw("OutOfTray");
      return (0, hw.jsxs)(hw.Fragment, {
        children: [!Uw && [...aw].reverse().map(Mw), Uw && aw.length > 0 && (0, hw.jsxs)("div", {
          className: uw()("TopRightIcon TopRightTrayToggle", {
            Open: Zw && "filled" === Aw.state,
            Empty: "empty" === Aw.state,
            [tw.l]: "gone" === Aw.state
          }),
          children: [(0, hw.jsx)(ow.e, {
            icon: "ellipsis",
            touchPressOn: "pointerup",
            onClick: () => {
              gw(!Zw)
            }
          }), Zw && "filled" === Aw.state && (0, hw.jsx)("div", {
            className: "TopRightTray",
            children: lw.map(Mw)
          })]
        }), Uw && dw.map(mw), sw.rightOfCamera && (0, hw.jsx)(Ew, {
          menuIcon: sw.rightOfCamera
        })]
      })
    }

    function gw() {
      const {
        leftEnd: ww
      } = (0, Qw.b)();
      return ww && (0, hw.jsx)(Ew, {
        menuIcon: ww
      })
    }
  },
  12807: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      b: () => Aw,
      c: () => sw,
      d: () => aw
    });
    var Fw = Uw(2629),
      Dw = Uw(2683),
      uw = Uw(4357),
      jw = Uw(4321),
      pw = Uw(4367),
      ow = Uw(4441),
      Lw = Uw(4314),
      Kw = Uw(4334),
      tw = Uw(4325),
      ew = Uw(4359);
    const Qw = {
        ...Lw.y,
        hudId: "tasks"
      },
      hw = {
        ...Lw.l,
        hudId: "cosmetics"
      },
      Ew = {
        ...Lw.u,
        hudId: "scoreboard"
      },
      Zw = {
        ...Lw.p,
        hudId: "emotes"
      },
      gw = {
        ...Lw.q,
        hudId: "invite"
      },
      Ww = {
        ...Lw.I,
        hudId: "invite"
      },
      nw = {
        id: "CodeEditor",
        icon: "code",
        noaAction: null,
        open: () => {
          (0, jw.k)(Fw.gameBridge.lookup("localPos", null), "touch_button")
        }
      };

    function sw() {
      return function(ww, Pw) {
        const Uw = [...ww, ...Pw];
        return (0, ow.G)(pw.F).flatMap((ww => Uw.filter((Pw => Pw.hudId === ww))))
      }(function() {
        const ww = !!(0, tw.n)("canCustomiseChar"),
          Pw = [];
        return (0, Lw.F)() && Pw.push(Qw), ww && Pw.push(hw), Pw.push(Ew, Zw), Pw
      }(), function() {
        const ww = (0, Dw.h)("connectedGame", ew.c);
        return (0, uw.b)() ? [gw] : ww ? [Ww] : []
      }())
    }

    function aw() {
      const ww = sw();
      return pw.F.filter((Pw => !ow.m.has(Pw) || ww.some((ww => ww.hudId === Pw))))
    }

    function Aw() {
      return {
        rightOfCamera: (0, Kw.d)() ? Lw.w : null,
        leftEnd: null === (0, Lw.B)() ? null : nw
      }
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);