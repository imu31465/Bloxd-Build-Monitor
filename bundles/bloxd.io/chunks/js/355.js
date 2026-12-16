export const id = 355;
export const ids = [355];
export const modules = {
  44413: (ww, Pw, Uw) => {
    Uw.r(Pw), Uw.d(Pw, {
      AchievementsMenuBody: () => qw,
      AchievementsTabLabel: () => sw,
      AchievementsTabShown: () => dw,
      default: () => Aw
    });
    Uw(41600);
    var Fw = Uw(76),
      Dw = Uw(459),
      uw = Uw(1392),
      jw = Uw(1527),
      pw = Uw(1972),
      ow = Uw(44422),
      Lw = Uw(44468),
      Kw = Uw(44475),
      tw = Uw(44485),
      ew = Uw(44550),
      Qw = Uw(44502),
      hw = Uw(44555),
      Ew = Uw(41613),
      Zw = Uw(44570),
      gw = Uw(38285),
      Ww = Uw(1428);
    const nw = 9;

    function sw(ww) {
      var Pw, Uw;
      let {
        labelled: Fw
      } = ww;
      const {
        t: Dw,
        selectedLanguage: uw
      } = (0, jw.F)(), {
        claimable: pw
      } = (0, Lw.e)(), ow = (0, Lw.h)(), Kw = (0, Ew.e)(ow ? null : hw.f), tw = (0, hw.i)("loaded" === Kw.status ? Kw.response : null, null), ew = ow ? pw.length : null !== (Pw = null === (Uw = tw.snapshot) || void 0 === Uw ? void 0 : Uw.claimable.length) && void 0 !== Pw ? Pw : 0, Qw = uw.code;
      return (0, Ww.jsxs)(Ww.Fragment, {
        children: [(0, Ww.jsx)("span", {
          className: Fw ? "PauseMenuIconName" : "VisuallyHidden",
          children: Dw("achievements:tab")
        }), ew > 0 && (0, Ww.jsx)("span", {
          className: "AchievementsTabCount",
          role: "img",
          "aria-label": Dw("achievements:toClaim", {
            count: ew.toLocaleString(Qw)
          }),
          children: ew > nw ? `${nw.toLocaleString(Qw)}+` : ew.toLocaleString(Qw)
        })]
      })
    }
    const aw = {
      claim: async ww => {
        if (!ow.achievementClientState.claim(ww)) throw new Error("The claim request wasn't sent");
        (0, Ew.c)()
      },
      claimAll: async () => {
        if (!ow.achievementClientState.claimAll(null)) throw new Error("The claim request wasn't sent");
        (0, Ew.c)()
      }
    };

    function Aw() {
      const ww = (0, Lw.e)(),
        Pw = !0 === ww.hidden;
      (0, Fw.useEffect)((() => {
        Pw && uw.b.openPage(Dw.p.SETTINGS)
      }), [Pw]);
      const Uw = (0, Lw.h)(),
        jw = (0, Qw.f)(),
        [ow] = (0, Fw.useState)(Zw.d);
      (0, Fw.useEffect)((() => {
        (0, pw.reportAnalyticsClick)({
          id: "achievements.open_menu"
        }), (0, Zw.b)()
      }), []);
      const Kw = (0, Ew.e)(Uw ? null : hw.f),
        tw = (0, hw.i)("loaded" === Kw.status ? Kw.response : null, hw.b);
      return Uw || null !== tw.snapshot ? (0, Ww.jsx)(qw, {
        snapshot: Uw ? ww : tw.snapshot,
        canChange: Uw,
        saveShowcase: Uw ? Hw : tw.saveShowcase,
        claims: Uw ? aw : tw.claims,
        friends: jw,
        openOnKey: ow
      }) : (0, Ww.jsx)(lw, {
        failed: "loading" !== Kw.status
      })
    }

    function lw(ww) {
      let {
        failed: Pw
      } = ww;
      const {
        t: Uw
      } = (0, jw.F)();
      return (0, Ww.jsx)(gw.b, {
        className: "AchievementsMenu",
        children: (0, Ww.jsx)("div", {
          className: "AchievementsMenuInner",
          children: (0, Ww.jsx)("div", {
            className: "AchievementsMenuHeader",
            children: Pw && (0, Ww.jsx)("span", {
              className: "AchievementsMenuNotice",
              children: Uw("achievements:loadFailed")
            })
          })
        })
      })
    }

    function dw(ww) {
      let {
        children: Pw
      } = ww;
      const {
        hidden: Uw
      } = (0, Lw.e)();
      return !0 === Uw ? null : (0, Ww.jsx)(Ww.Fragment, {
        children: Pw
      })
    }
    async function Hw(ww) {
      if (!ow.achievementClientState.setShowcase(ww)) throw new Error("The showcase request wasn't sent")
    }

    function qw(ww) {
      let {
        snapshot: Pw,
        canChange: Uw,
        saveShowcase: Fw = (Uw ? Hw : null),
        claims: Dw = (Uw ? aw : null),
        friends: uw,
        openOnKey: pw = null,
        tabsInMenuBar: ow = !0
      } = ww;
      const {
        t: Qw
      } = (0, jw.F)(), hw = {
        claims: Dw,
        saveShowcase: Fw,
        rarities: (0, Lw.c)(),
        friends: uw
      };
      return (0, Ww.jsx)(gw.b, {
        className: "AchievementsMenu",
        children: (0, Ww.jsxs)("div", {
          className: "AchievementsMenuInner",
          children: [(0, Ww.jsxs)("div", {
            className: "AchievementsMenuHeader",
            children: [(0, Ww.jsx)(ew.e, {
              level: Pw.level,
              wide: !0
            }), Dw && (0, Ww.jsx)(tw.b, {
              snapshot: Pw,
              claims: Dw,
              className: "AchievementsMenuClaimAll",
              failedClassName: "AchievementsMenuNotice"
            }), !Pw.hasRecord && (0, Ww.jsx)("span", {
              className: "AchievementsMenuNotice",
              children: Qw("achievements:noRecordYet")
            }), !Uw && 0 === Pw.claimable.length && Pw.unclaimed.length > 0 && (0, Ww.jsx)("span", {
              className: "AchievementsMenuNotice",
              children: Qw("achievements:readOnly")
            })]
          }), (0, Ww.jsx)(Kw.e, {
            snapshot: Pw,
            context: hw,
            openOnKey: pw,
            tabsInMenuBar: ow
          })]
        })
      })
    }
  },
  44570: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      b: () => pw,
      d: () => jw,
      h: () => uw
    });
    const Fw = 5e3;
    let Dw = null;

    function uw(ww) {
      Dw = {
        key: ww,
        atMs: performance.now()
      }
    }

    function jw() {
      return Dw && performance.now() - Dw.atMs < Fw ? Dw.key : null
    }

    function pw() {
      Dw = null
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);