export const id = 335;
export const ids = [335];
export const modules = {
  44451: (ss, Cs, ts) => {
    ts.r(Cs), ts.d(Cs, {
      AchievementsMenuBody: () => Fs,
      AchievementsTabLabel: () => ns,
      AchievementsTabShown: () => Gs,
      default: () => ls
    });
    ts(39280);
    var ks = ts(49),
      os = ts(392),
      Es = ts(12),
      Ps = ts(1428),
      Os = ts(1803),
      zs = ts(44456),
      hs = ts(44485),
      ps = ts(44493),
      xs = ts(44509),
      Ds = ts(44564),
      qs = ts(1824),
      fs = ts(1343);
    const Hs = 6e4;
    let Ts = null;

    function Ms() {
      const {
        userContext: ss,
        isUserContextUpdating: Cs
      } = (0, fs.b)(), [ts, os] = (0, ks.useState)(null);
      return (0, ks.useEffect)((() => {
        if (Cs) return;
        let ts = !0;
        return os(null),
          function(ss, Cs) {
            var ts;
            if ((null === (ts = Ts) || void 0 === ts ? void 0 : ts.userContext) === ss && Cs - Ts.requestedAtMs < Hs) return Ts.response;
            const ks = qs.e.makeSocialApiRequest("/social/get-friends-achievements", ss, {}),
              os = {
                userContext: ss,
                response: ks,
                requestedAtMs: Cs
              };
            return Ts = os, ks.catch((() => {
              Ts === os && (Ts = null)
            })), ks
          }(ss, Date.now()).then((ss => {
            ts && null !== ss.achHeld && os(ss)
          })).catch((ss => {
            console.error("Failed to load friends' achievements", ss)
          })), () => {
            ts = !1
          }
      }), [Cs, ss]), ts
    }
    var ws = ts(44570),
      Xs = ts(39328),
      As = ts(44579),
      Ss = ts(1516);
    const us = 9;

    function ns() {
      var ss, Cs;
      const {
        t: ts,
        selectedLanguage: ks
      } = (0, Ps.F)(), {
        claimable: os
      } = (0, hs.g)(), Os = (0, hs.j)(), {
        openEverythingMenuName: zs
      } = (0, Es.j)(["openEverythingMenuName"]), ps = (0, Xs.i)(Os || null === zs ? null : ws.f), xs = (0, ws.g)("loaded" === ps.status ? ps.response : null, null), Ds = Os ? os.length : null !== (ss = null === (Cs = xs.snapshot) || void 0 === Cs ? void 0 : Cs.claimable.length) && void 0 !== ss ? ss : 0, qs = ks.code;
      return (0, Ss.jsxs)(Ss.Fragment, {
        children: [ts("achievements:tab"), Ds > 0 && (0, Ss.jsx)("span", {
          className: "AchievementsTabCount",
          role: "img",
          "aria-label": ts("achievements:toClaim", {
            count: Ds.toLocaleString(qs)
          }),
          children: Ds > us ? `${us.toLocaleString(qs)}+` : Ds.toLocaleString(qs)
        })]
      })
    }
    const vs = {
      claim: async ss => {
        if (!zs.achievementClientState.claim(ss)) throw new Error("The claim request wasn't sent");
        (0, Xs.g)()
      },
      claimAll: async () => {
        if (!zs.achievementClientState.claimAll(null)) throw new Error("The claim request wasn't sent");
        (0, Xs.g)()
      }
    };

    function ls() {
      const ss = (0, hs.g)(),
        Cs = (0, hs.j)(),
        ts = Ms(),
        [os] = (0, ks.useState)(As.f);
      (0, ks.useEffect)((() => {
        (0, Os.reportAnalyticsClick)({
          id: "achievements.open_menu"
        }), (0, As.c)()
      }), []);
      const Es = (0, Xs.i)(Cs ? null : ws.f),
        Ps = (0, ws.g)("loaded" === Es.status ? Es.response : null, ws.e);
      return Cs || null !== Ps.snapshot ? (0, Ss.jsx)(Fs, {
        snapshot: Cs ? ss : Ps.snapshot,
        canChange: Cs,
        saveShowcase: Cs ? as : Ps.saveShowcase,
        claims: Cs ? vs : Ps.claims,
        friends: ts,
        openOnKey: os
      }) : (0, Ss.jsx)(Vs, {
        failed: "loading" !== Es.status
      })
    }

    function Vs(ss) {
      let {
        failed: Cs
      } = ss;
      const {
        t: ts
      } = (0, Ps.F)();
      return (0, Ss.jsx)("div", {
        className: "AchievementsMenu",
        children: (0, Ss.jsx)("div", {
          className: "AchievementsMenuInner",
          children: (0, Ss.jsx)("div", {
            className: "AchievementsMenuHeader",
            children: Cs && (0, Ss.jsx)("span", {
              className: "AchievementsMenuNotice",
              children: ts("achievements:loadFailed")
            })
          })
        })
      })
    }

    function Gs(ss) {
      let {
        children: Cs
      } = ss;
      const {
        hidden: ts
      } = (0, hs.g)(), {
        openEverythingMenuName: Ps
      } = (0, Es.j)(["openEverythingMenuName"]), Os = !0 === ts && Ps === os.s;
      return (0, ks.useEffect)((() => {
        Os && Es.c.set({
          openEverythingMenuName: os.l.SETTINGS
        })
      }), [Os]), !0 === ts ? null : (0, Ss.jsx)(Ss.Fragment, {
        children: Cs
      })
    }
    async function as(ss) {
      if (!zs.achievementClientState.setShowcase(ss)) throw new Error("The showcase request wasn't sent")
    }

    function Fs(ss) {
      let {
        snapshot: Cs,
        canChange: ts,
        saveShowcase: ks = (ts ? as : null),
        claims: os = (ts ? vs : null),
        friends: Es,
        openOnKey: Os = null
      } = ss;
      const {
        t: zs
      } = (0, Ps.F)(), qs = {
        claims: os,
        saveShowcase: ks,
        rarities: (0, hs.d)(),
        friends: Es
      };
      return (0, Ss.jsx)("div", {
        className: "AchievementsMenu",
        children: (0, Ss.jsxs)("div", {
          className: "AchievementsMenuInner",
          children: [(0, Ss.jsxs)("div", {
            className: "AchievementsMenuHeader",
            children: [(0, Ss.jsx)(Ds.b, {
              level: Cs.level,
              wide: !0
            }), os && (0, Ss.jsx)(xs.d, {
              snapshot: Cs,
              claims: os,
              className: "AchievementsMenuClaimAll",
              failedClassName: "AchievementsMenuNotice"
            }), !Cs.hasRecord && (0, Ss.jsx)("span", {
              className: "AchievementsMenuNotice",
              children: zs("achievements:noRecordYet")
            }), !ts && 0 === Cs.claimable.length && Cs.unclaimed.length > 0 && (0, Ss.jsx)("span", {
              className: "AchievementsMenuNotice",
              children: zs("achievements:readOnly")
            })]
          }), (0, Ss.jsx)(ps.c, {
            snapshot: Cs,
            context: qs,
            openOnKey: Os
          })]
        })
      })
    }
  },
  44579: (ss, Cs, ts) => {
    ts.d(Cs, {
      c: () => Os,
      f: () => Ps,
      j: () => Es
    });
    const ks = 5e3;
    let os = null;

    function Es(ss) {
      os = {
        key: ss,
        atMs: performance.now()
      }
    }

    function Ps() {
      return os && performance.now() - os.atMs < ks ? os.key : null
    }

    function Os() {
      os = null
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);