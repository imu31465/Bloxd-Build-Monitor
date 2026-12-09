export const id = 349;
export const ids = [349];
export const modules = {
  45718: (tt, pt, ht) => {
    ht.r(pt), ht.d(pt, {
      AchievementsMenuBody: () => Mt,
      AchievementsTabLabel: () => ot,
      AchievementsTabShown: () => Bt,
      default: () => Qt
    });
    ht(40208);
    var Lt = ht(64),
      Rt = ht(424),
      At = ht(22),
      bt = ht(1418),
      Ut = ht(1797),
      Gt = ht(45720),
      et = ht(45745),
      kt = ht(45747),
      mt = ht(45765),
      Tt = ht(45820),
      Ot = ht(45772),
      rt = ht(45824),
      ft = ht(40250),
      Kt = ht(45833),
      it = ht(1504);
    const qt = 9;

    function ot() {
      var tt, pt;
      const {
        t: ht,
        selectedLanguage: Lt
      } = (0, bt.A)(), {
        claimable: Rt
      } = (0, et.h)(), Ut = (0, et.i)(), {
        openEverythingMenuName: Gt
      } = (0, At.l)(["openEverythingMenuName"]), kt = (0, ft.d)(Ut || null === Gt ? null : rt.f), mt = (0, rt.h)("loaded" === kt.status ? kt.response : null, null), Tt = Ut ? Rt.length : null !== (tt = null === (pt = mt.snapshot) || void 0 === pt ? void 0 : pt.claimable.length) && void 0 !== tt ? tt : 0, Ot = Lt.code;
      return (0, it.jsxs)(it.Fragment, {
        children: [ht("achievements:tab"), Tt > 0 && (0, it.jsx)("span", {
          className: "AchievementsTabCount",
          role: "img",
          "aria-label": ht("achievements:toClaim", {
            count: Tt.toLocaleString(Ot)
          }),
          children: Tt > qt ? `${qt.toLocaleString(Ot)}+` : Tt.toLocaleString(Ot)
        })]
      })
    }
    const It = {
      claim: async tt => {
        if (!Gt.achievementClientState.claim(tt)) throw new Error("The claim request wasn't sent");
        (0, ft.c)()
      },
      claimAll: async () => {
        if (!Gt.achievementClientState.claimAll(null)) throw new Error("The claim request wasn't sent");
        (0, ft.c)()
      }
    };

    function Qt() {
      const tt = (0, et.h)(),
        pt = (0, et.i)(),
        ht = (0, Ot.e)(),
        [Rt] = (0, Lt.useState)(Kt.e);
      (0, Lt.useEffect)((() => {
        (0, Ut.reportAnalyticsClick)({
          id: "achievements.open_menu"
        }), (0, Kt.b)()
      }), []);
      const At = (0, ft.d)(pt ? null : rt.f),
        bt = (0, rt.h)("loaded" === At.status ? At.response : null, rt.b);
      return pt || null !== bt.snapshot ? (0, it.jsx)(Mt, {
        snapshot: pt ? tt : bt.snapshot,
        canChange: pt,
        saveShowcase: pt ? Dt : bt.saveShowcase,
        claims: pt ? It : bt.claims,
        friends: ht,
        openOnKey: Rt
      }) : (0, it.jsx)(Yt, {
        failed: "loading" !== At.status
      })
    }

    function Yt(tt) {
      let {
        failed: pt
      } = tt;
      const {
        t: ht
      } = (0, bt.A)();
      return (0, it.jsx)("div", {
        className: "AchievementsMenu",
        children: (0, it.jsx)("div", {
          className: "AchievementsMenuInner",
          children: (0, it.jsx)("div", {
            className: "AchievementsMenuHeader",
            children: pt && (0, it.jsx)("span", {
              className: "AchievementsMenuNotice",
              children: ht("achievements:loadFailed")
            })
          })
        })
      })
    }

    function Bt(tt) {
      let {
        children: pt
      } = tt;
      const {
        hidden: ht
      } = (0, et.h)(), {
        openEverythingMenuName: bt
      } = (0, At.l)(["openEverythingMenuName"]), Ut = !0 === ht && bt === Rt.B;
      return (0, Lt.useEffect)((() => {
        Ut && At.b.set({
          openEverythingMenuName: Rt.q.SETTINGS
        })
      }), [Ut]), !0 === ht ? null : (0, it.jsx)(it.Fragment, {
        children: pt
      })
    }
    async function Dt(tt) {
      if (!Gt.achievementClientState.setShowcase(tt)) throw new Error("The showcase request wasn't sent")
    }

    function Mt(tt) {
      let {
        snapshot: pt,
        canChange: ht,
        saveShowcase: Lt = (ht ? Dt : null),
        claims: Rt = (ht ? It : null),
        friends: At,
        openOnKey: Ut = null
      } = tt;
      const {
        t: Gt
      } = (0, bt.A)(), Ot = {
        claims: Rt,
        saveShowcase: Lt,
        rarities: (0, et.d)(),
        friends: At
      };
      return (0, it.jsx)("div", {
        className: "AchievementsMenu",
        children: (0, it.jsxs)("div", {
          className: "AchievementsMenuInner",
          children: [(0, it.jsxs)("div", {
            className: "AchievementsMenuHeader",
            children: [(0, it.jsx)(Tt.b, {
              level: pt.level,
              wide: !0
            }), Rt && (0, it.jsx)(mt.e, {
              snapshot: pt,
              claims: Rt,
              className: "AchievementsMenuClaimAll",
              failedClassName: "AchievementsMenuNotice"
            }), !pt.hasRecord && (0, it.jsx)("span", {
              className: "AchievementsMenuNotice",
              children: Gt("achievements:noRecordYet")
            }), !ht && 0 === pt.claimable.length && pt.unclaimed.length > 0 && (0, it.jsx)("span", {
              className: "AchievementsMenuNotice",
              children: Gt("achievements:readOnly")
            })]
          }), (0, it.jsx)(kt.c, {
            snapshot: pt,
            context: Ot,
            openOnKey: Ut
          })]
        })
      })
    }
  },
  45833: (tt, pt, ht) => {
    ht.d(pt, {
      b: () => Ut,
      e: () => bt,
      f: () => At
    });
    const Lt = 5e3;
    let Rt = null;

    function At(tt) {
      Rt = {
        key: tt,
        atMs: performance.now()
      }
    }

    function bt() {
      return Rt && performance.now() - Rt.atMs < Lt ? Rt.key : null
    }

    function Ut() {
      Rt = null
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);