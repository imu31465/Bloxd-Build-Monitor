export const id = 335;
export const ids = [335];
export const modules = {
  44397: (ss, Ms, qs) => {
    qs.r(Ms), qs.d(Ms, {
      AchievementsMenuBody: () => Ks,
      AchievementsTabLabel: () => Ws,
      AchievementsTabShown: () => ps,
      default: () => cs
    });
    qs(39122);
    var Ps = qs(60),
      as = qs(436),
      Ys = qs(25),
      bs = qs(1467),
      gs = qs(1814),
      vs = qs(44400),
      Fs = qs(44436),
      zs = qs(44440),
      Xs = qs(44459),
      ds = qs(44517),
      os = qs(1831),
      Bs = qs(1368);
    const Os = 6e4;
    let is = null;

    function Ds() {
      const {
        userContext: ss,
        isUserContextUpdating: Ms
      } = (0, Bs.b)(), [qs, as] = (0, Ps.useState)(null);
      return (0, Ps.useEffect)((() => {
        if (Ms) return;
        let qs = !0;
        return as(null),
          function(ss, Ms) {
            var qs;
            if ((null === (qs = is) || void 0 === qs ? void 0 : qs.userContext) === ss && Ms - is.requestedAtMs < Os) return is.response;
            const Ps = os.e.makeSocialApiRequest("/social/get-friends-achievements", ss, {}),
              as = {
                userContext: ss,
                response: Ps,
                requestedAtMs: Ms
              };
            return is = as, Ps.catch((() => {
              is === as && (is = null)
            })), Ps
          }(ss, Date.now()).then((ss => {
            qs && null !== ss.achHeld && as(ss)
          })).catch((ss => {
            console.error("Failed to load friends' achievements", ss)
          })), () => {
            qs = !1
          }
      }), [Ms, ss]), qs
    }
    var ts = qs(44519),
      Gs = qs(39184),
      Zs = qs(44530),
      Us = qs(1552);
    const Qs = 9;

    function Ws() {
      var ss, Ms;
      const {
        t: qs,
        selectedLanguage: Ps
      } = (0, bs.H)(), {
        claimable: as
      } = (0, Fs.h)(), gs = (0, Fs.i)(), {
        openEverythingMenuName: vs
      } = (0, Ys.p)(["openEverythingMenuName"]), zs = (0, Gs.g)(gs || null === vs ? null : ts.d), Xs = (0, ts.f)("loaded" === zs.status ? zs.response : null, null), ds = gs ? as.length : null !== (ss = null === (Ms = Xs.snapshot) || void 0 === Ms ? void 0 : Ms.claimable.length) && void 0 !== ss ? ss : 0, os = Ps.code;
      return (0, Us.jsxs)(Us.Fragment, {
        children: [qs("achievements:tab"), ds > 0 && (0, Us.jsx)("span", {
          className: "AchievementsTabCount",
          role: "img",
          "aria-label": qs("achievements:toClaim", {
            count: ds.toLocaleString(os)
          }),
          children: ds > Qs ? `${Qs.toLocaleString(os)}+` : ds.toLocaleString(os)
        })]
      })
    }
    const Es = {
      claim: async ss => {
        if (!vs.achievementClientState.claim(ss)) throw new Error("The claim request wasn't sent");
        (0, Gs.e)()
      },
      claimAll: async () => {
        if (!vs.achievementClientState.claimAll(null)) throw new Error("The claim request wasn't sent");
        (0, Gs.e)()
      }
    };

    function cs() {
      const ss = (0, Fs.h)(),
        Ms = (0, Fs.i)(),
        qs = Ds(),
        [as] = (0, Ps.useState)(Zs.i);
      (0, Ps.useEffect)((() => {
        (0, gs.reportAnalyticsClick)({
          id: "achievements.open_menu"
        }), (0, Zs.e)()
      }), []);
      const Ys = (0, Gs.g)(Ms ? null : ts.d),
        bs = (0, ts.f)("loaded" === Ys.status ? Ys.response : null, ts.c);
      return Ms || null !== bs.snapshot ? (0, Us.jsx)(Ks, {
        snapshot: Ms ? ss : bs.snapshot,
        canChange: Ms,
        saveShowcase: Ms ? Hs : bs.saveShowcase,
        claims: Ms ? Es : bs.claims,
        friends: qs,
        openOnKey: as
      }) : (0, Us.jsx)(Ss, {
        failed: "loading" !== Ys.status
      })
    }

    function Ss(ss) {
      let {
        failed: Ms
      } = ss;
      const {
        t: qs
      } = (0, bs.H)();
      return (0, Us.jsx)("div", {
        className: "AchievementsMenu",
        children: (0, Us.jsx)("div", {
          className: "AchievementsMenuInner",
          children: (0, Us.jsx)("div", {
            className: "AchievementsMenuHeader",
            children: Ms && (0, Us.jsx)("span", {
              className: "AchievementsMenuNotice",
              children: qs("achievements:loadFailed")
            })
          })
        })
      })
    }

    function ps(ss) {
      let {
        children: Ms
      } = ss;
      const {
        hidden: qs
      } = (0, Fs.h)(), {
        openEverythingMenuName: bs
      } = (0, Ys.p)(["openEverythingMenuName"]), gs = !0 === qs && bs === as.D;
      return (0, Ps.useEffect)((() => {
        gs && Ys.d.set({
          openEverythingMenuName: as.q.SETTINGS
        })
      }), [gs]), !0 === qs ? null : (0, Us.jsx)(Us.Fragment, {
        children: Ms
      })
    }
    async function Hs(ss) {
      if (!vs.achievementClientState.setShowcase(ss)) throw new Error("The showcase request wasn't sent")
    }

    function Ks(ss) {
      let {
        snapshot: Ms,
        canChange: qs,
        saveShowcase: Ps = (qs ? Hs : null),
        claims: as = (qs ? Es : null),
        friends: Ys,
        openOnKey: gs = null
      } = ss;
      const {
        t: vs
      } = (0, bs.H)(), os = {
        claims: as,
        saveShowcase: Ps,
        rarities: (0, Fs.e)(),
        friends: Ys
      };
      return (0, Us.jsx)("div", {
        className: "AchievementsMenu",
        children: (0, Us.jsxs)("div", {
          className: "AchievementsMenuInner",
          children: [(0, Us.jsxs)("div", {
            className: "AchievementsMenuHeader",
            children: [(0, Us.jsx)(ds.d, {
              level: Ms.level,
              wide: !0
            }), as && (0, Us.jsx)(Xs.e, {
              snapshot: Ms,
              claims: as,
              className: "AchievementsMenuClaimAll",
              failedClassName: "AchievementsMenuNotice"
            }), !Ms.hasRecord && (0, Us.jsx)("span", {
              className: "AchievementsMenuNotice",
              children: vs("achievements:noRecordYet")
            }), !qs && 0 === Ms.claimable.length && Ms.unclaimed.length > 0 && (0, Us.jsx)("span", {
              className: "AchievementsMenuNotice",
              children: vs("achievements:readOnly")
            })]
          }), (0, Us.jsx)(zs.d, {
            snapshot: Ms,
            context: os,
            openOnKey: gs
          })]
        })
      })
    }
  },
  44530: (ss, Ms, qs) => {
    qs.d(Ms, {
      e: () => gs,
      i: () => bs,
      m: () => Ys
    });
    const Ps = 5e3;
    let as = null;

    function Ys(ss) {
      as = {
        key: ss,
        atMs: performance.now()
      }
    }

    function bs() {
      return as && performance.now() - as.atMs < Ps ? as.key : null
    }

    function gs() {
      as = null
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);