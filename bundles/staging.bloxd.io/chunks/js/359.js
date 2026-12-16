export const id = 359;
export const ids = [359];
export const modules = {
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
  },
  45697: (ww, Pw, Uw) => {
    Uw.r(Pw), Uw.d(Pw, {
      LegacyAchievementsMenuBody: () => qw,
      LegacyAchievementsTabLabel: () => sw,
      LegacyAchievementsTabShown: () => dw,
      default: () => Aw
    });
    Uw(41600);
    var Fw = Uw(76),
      Dw = Uw(459),
      uw = Uw(1392),
      jw = Uw(1409),
      pw = Uw(1527),
      ow = Uw(1972),
      Lw = Uw(44422),
      Kw = Uw(44468),
      tw = Uw(45706),
      ew = Uw(44485),
      Qw = Uw(44550),
      hw = Uw(44502),
      Ew = Uw(44555),
      Zw = Uw(41613),
      gw = Uw(44570),
      Ww = Uw(1428);
    const nw = 9;

    function sw() {
      var ww, Pw;
      const {
        t: Uw,
        selectedLanguage: Fw
      } = (0, pw.F)(), {
        claimable: Dw
      } = (0, Kw.e)(), ow = (0, Kw.h)(), Lw = (0, jw.p)((0, uw.i)()), tw = (0, Zw.e)(ow || null === Lw ? null : Ew.f), ew = (0, Ew.i)("loaded" === tw.status ? tw.response : null, null), Qw = ow ? Dw.length : null !== (ww = null === (Pw = ew.snapshot) || void 0 === Pw ? void 0 : Pw.claimable.length) && void 0 !== ww ? ww : 0, hw = Fw.code;
      return (0, Ww.jsxs)(Ww.Fragment, {
        children: [Uw("achievements:tab"), Qw > 0 && (0, Ww.jsx)("span", {
          className: "AchievementsTabCount",
          role: "img",
          "aria-label": Uw("achievements:toClaim", {
            count: Qw.toLocaleString(hw)
          }),
          children: Qw > nw ? `${nw.toLocaleString(hw)}+` : Qw.toLocaleString(hw)
        })]
      })
    }
    const aw = {
      claim: async ww => {
        if (!Lw.achievementClientState.claim(ww)) throw new Error("The claim request wasn't sent");
        (0, Zw.c)()
      },
      claimAll: async () => {
        if (!Lw.achievementClientState.claimAll(null)) throw new Error("The claim request wasn't sent");
        (0, Zw.c)()
      }
    };

    function Aw() {
      const ww = (0, Kw.e)(),
        Pw = (0, Kw.h)(),
        Uw = (0, hw.f)(),
        [Dw] = (0, Fw.useState)(gw.d);
      (0, Fw.useEffect)((() => {
        (0, ow.reportAnalyticsClick)({
          id: "achievements.open_menu"
        }), (0, gw.b)()
      }), []);
      const uw = (0, Zw.e)(Pw ? null : Ew.f),
        jw = (0, Ew.i)("loaded" === uw.status ? uw.response : null, Ew.b);
      return Pw || null !== jw.snapshot ? (0, Ww.jsx)(qw, {
        snapshot: Pw ? ww : jw.snapshot,
        canChange: Pw,
        saveShowcase: Pw ? Hw : jw.saveShowcase,
        claims: Pw ? aw : jw.claims,
        friends: Uw,
        openOnKey: Dw
      }) : (0, Ww.jsx)(lw, {
        failed: "loading" !== uw.status
      })
    }

    function lw(ww) {
      let {
        failed: Pw
      } = ww;
      const {
        t: Uw
      } = (0, pw.F)();
      return (0, Ww.jsx)("div", {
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
      } = (0, Kw.e)(), pw = (0, jw.p)((0, uw.i)()), ow = !0 === Uw && pw === Dw.A;
      return (0, Fw.useEffect)((() => {
        ow && uw.b.openPage(Dw.p.SETTINGS)
      }), [ow]), !0 === Uw ? null : (0, Ww.jsx)(Ww.Fragment, {
        children: Pw
      })
    }
    async function Hw(ww) {
      if (!Lw.achievementClientState.setShowcase(ww)) throw new Error("The showcase request wasn't sent")
    }

    function qw(ww) {
      let {
        snapshot: Pw,
        canChange: Uw,
        saveShowcase: Fw = (Uw ? Hw : null),
        claims: Dw = (Uw ? aw : null),
        friends: uw,
        openOnKey: jw = null
      } = ww;
      const {
        t: ow
      } = (0, pw.F)(), Lw = {
        claims: Dw,
        saveShowcase: Fw,
        rarities: (0, Kw.c)(),
        friends: uw
      };
      return (0, Ww.jsx)("div", {
        className: "AchievementsMenu",
        children: (0, Ww.jsxs)("div", {
          className: "AchievementsMenuInner",
          children: [(0, Ww.jsxs)("div", {
            className: "AchievementsMenuHeader",
            children: [(0, Ww.jsx)(Qw.e, {
              level: Pw.level,
              wide: !0
            }), Dw && (0, Ww.jsx)(ew.b, {
              snapshot: Pw,
              claims: Dw,
              className: "AchievementsMenuClaimAll",
              failedClassName: "AchievementsMenuNotice"
            }), !Pw.hasRecord && (0, Ww.jsx)("span", {
              className: "AchievementsMenuNotice",
              children: ow("achievements:noRecordYet")
            }), !Uw && 0 === Pw.claimable.length && Pw.unclaimed.length > 0 && (0, Ww.jsx)("span", {
              className: "AchievementsMenuNotice",
              children: ow("achievements:readOnly")
            })]
          }), (0, Ww.jsx)(tw.c, {
            snapshot: Pw,
            context: Lw,
            openOnKey: jw
          })]
        })
      })
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);