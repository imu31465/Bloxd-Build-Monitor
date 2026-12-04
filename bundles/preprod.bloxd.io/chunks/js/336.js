export const id = 336;
export const ids = [336];
export const modules = {
  44640: (ss, ds, xs) => {
    xs.r(ds), xs.d(ds, {
      AchievementsMenuBody: () => vs,
      AchievementsTabLabel: () => Rs,
      AchievementsTabShown: () => cs,
      default: () => bs
    });
    xs(39358);
    var fs = xs(66),
      Bs = xs(447),
      Gs = xs(16),
      Ys = xs(1418),
      Xs = xs(1807),
      rs = xs(44646),
      Es = xs(44677),
      qs = xs(44682),
      Ns = xs(44697),
      Ks = xs(44763),
      ws = xs(1831),
      Ls = xs(1331);
    const Vs = 6e4;
    let Fs = null;

    function is() {
      const {
        userContext: ss,
        isUserContextUpdating: ds
      } = (0, Ls.d)(), [xs, Bs] = (0, fs.useState)(null);
      return (0, fs.useEffect)((() => {
        if (ds) return;
        let xs = !0;
        return Bs(null),
          function(ss, ds) {
            var xs;
            if ((null === (xs = Fs) || void 0 === xs ? void 0 : xs.userContext) === ss && ds - Fs.requestedAtMs < Vs) return Fs.response;
            const fs = ws.b.makeSocialApiRequest("/social/get-friends-achievements", ss, {}),
              Bs = {
                userContext: ss,
                response: fs,
                requestedAtMs: ds
              };
            return Fs = Bs, fs.catch((() => {
              Fs === Bs && (Fs = null)
            })), fs
          }(ss, Date.now()).then((ss => {
            xs && null !== ss.achHeld && Bs(ss)
          })).catch((ss => {
            console.error("Failed to load friends' achievements", ss)
          })), () => {
            xs = !1
          }
      }), [ds, ss]), xs
    }
    var Os = xs(44765),
      ps = xs(39424),
      us = xs(44778),
      gs = xs(1518);
    const es = 9;

    function Rs() {
      var ss, ds;
      const {
        t: xs,
        selectedLanguage: fs
      } = (0, Ys.I)(), {
        claimable: Bs
      } = (0, Es.g)(), Xs = (0, Es.k)(), {
        openEverythingMenuName: rs
      } = (0, Gs.o)(["openEverythingMenuName"]), qs = (0, ps.i)(Xs || null === rs ? null : Os.f), Ns = (0, Os.g)("loaded" === qs.status ? qs.response : null, null), Ks = Xs ? Bs.length : null !== (ss = null === (ds = Ns.snapshot) || void 0 === ds ? void 0 : ds.claimable.length) && void 0 !== ss ? ss : 0, ws = fs.code;
      return (0, gs.jsxs)(gs.Fragment, {
        children: [xs("achievements:tab"), Ks > 0 && (0, gs.jsx)("span", {
          className: "AchievementsTabCount",
          role: "img",
          "aria-label": xs("achievements:toClaim", {
            count: Ks.toLocaleString(ws)
          }),
          children: Ks > es ? `${es.toLocaleString(ws)}+` : Ks.toLocaleString(ws)
        })]
      })
    }
    const Ss = {
      claim: async ss => {
        if (!rs.achievementClientState.claim(ss)) throw new Error("The claim request wasn't sent");
        (0, ps.g)()
      },
      claimAll: async () => {
        if (!rs.achievementClientState.claimAll(null)) throw new Error("The claim request wasn't sent");
        (0, ps.g)()
      }
    };

    function bs() {
      const ss = (0, Es.g)(),
        ds = (0, Es.k)(),
        xs = is(),
        [Bs] = (0, fs.useState)(us.d);
      (0, fs.useEffect)((() => {
        (0, Xs.reportAnalyticsClick)({
          id: "achievements.open_menu"
        }), (0, us.b)()
      }), []);
      const Gs = (0, ps.i)(ds ? null : Os.f),
        Ys = (0, Os.g)("loaded" === Gs.status ? Gs.response : null, Os.d);
      return ds || null !== Ys.snapshot ? (0, gs.jsx)(vs, {
        snapshot: ds ? ss : Ys.snapshot,
        canChange: ds,
        saveShowcase: ds ? Hs : Ys.saveShowcase,
        claims: ds ? Ss : Ys.claims,
        friends: xs,
        openOnKey: Bs
      }) : (0, gs.jsx)(Ws, {
        failed: "loading" !== Gs.status
      })
    }

    function Ws(ss) {
      let {
        failed: ds
      } = ss;
      const {
        t: xs
      } = (0, Ys.I)();
      return (0, gs.jsx)("div", {
        className: "AchievementsMenu",
        children: (0, gs.jsx)("div", {
          className: "AchievementsMenuInner",
          children: (0, gs.jsx)("div", {
            className: "AchievementsMenuHeader",
            children: ds && (0, gs.jsx)("span", {
              className: "AchievementsMenuNotice",
              children: xs("achievements:loadFailed")
            })
          })
        })
      })
    }

    function cs(ss) {
      let {
        children: ds
      } = ss;
      const {
        hidden: xs
      } = (0, Es.g)(), {
        openEverythingMenuName: Ys
      } = (0, Gs.o)(["openEverythingMenuName"]), Xs = !0 === xs && Ys === Bs.G;
      return (0, fs.useEffect)((() => {
        Xs && Gs.c.set({
          openEverythingMenuName: Bs.u.SETTINGS
        })
      }), [Xs]), !0 === xs ? null : (0, gs.jsx)(gs.Fragment, {
        children: ds
      })
    }
    async function Hs(ss) {
      if (!rs.achievementClientState.setShowcase(ss)) throw new Error("The showcase request wasn't sent")
    }

    function vs(ss) {
      let {
        snapshot: ds,
        canChange: xs,
        saveShowcase: fs = (xs ? Hs : null),
        claims: Bs = (xs ? Ss : null),
        friends: Gs,
        openOnKey: Xs = null
      } = ss;
      const {
        t: rs
      } = (0, Ys.I)(), ws = {
        claims: Bs,
        saveShowcase: fs,
        rarities: (0, Es.c)(),
        friends: Gs
      };
      return (0, gs.jsx)("div", {
        className: "AchievementsMenu",
        children: (0, gs.jsxs)("div", {
          className: "AchievementsMenuInner",
          children: [(0, gs.jsxs)("div", {
            className: "AchievementsMenuHeader",
            children: [(0, gs.jsx)(Ks.d, {
              level: ds.level,
              wide: !0
            }), Bs && (0, gs.jsx)(Ns.b, {
              snapshot: ds,
              claims: Bs,
              className: "AchievementsMenuClaimAll",
              failedClassName: "AchievementsMenuNotice"
            }), !ds.hasRecord && (0, gs.jsx)("span", {
              className: "AchievementsMenuNotice",
              children: rs("achievements:noRecordYet")
            }), !xs && 0 === ds.claimable.length && ds.unclaimed.length > 0 && (0, gs.jsx)("span", {
              className: "AchievementsMenuNotice",
              children: rs("achievements:readOnly")
            })]
          }), (0, gs.jsx)(qs.d, {
            snapshot: ds,
            context: ws,
            openOnKey: Xs
          })]
        })
      })
    }
  },
  44778: (ss, ds, xs) => {
    xs.d(ds, {
      b: () => Xs,
      d: () => Ys,
      g: () => Gs
    });
    const fs = 5e3;
    let Bs = null;

    function Gs(ss) {
      Bs = {
        key: ss,
        atMs: performance.now()
      }
    }

    function Ys() {
      return Bs && performance.now() - Bs.atMs < fs ? Bs.key : null
    }

    function Xs() {
      Bs = null
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);