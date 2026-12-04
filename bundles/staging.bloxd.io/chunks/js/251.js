export const id = 251;
export const ids = [250, 251];
export const modules = {
  39363: (ss, ds, xs) => {
    xs.d(ds, {
      e: () => Fs,
      h: () => ws,
      j: () => Vs
    });
    var fs = xs(1311),
      Bs = xs.n(fs),
      Gs = xs(39395),
      Ys = xs(39389),
      Xs = xs(39407),
      rs = xs(1418),
      Es = xs(39366),
      qs = xs(39398),
      Ns = xs(1518);

    function Ks(ss) {
      let {
        achievementKey: ds,
        unlockedAt: xs
      } = ss;
      const {
        t: fs,
        selectedLanguage: Bs
      } = (0, rs.I)(), Xs = (0, Gs.k)(ds), Ks = Ys.f.getDefinition(ds);
      if (!Xs || !Ks) return null;
      const ws = null === xs ? Ks.title : `${Ks.title}\n${fs("achievements:unlockedOn",{date:(0,qs.b)(Bs.code,xs)})}`;
      return (0, Ns.jsx)("span", {
        className: "UnlockedAchievementIcon",
        title: ws,
        children: (0, Ns.jsx)(Es.d, {
          scope: Xs.scope,
          id: Xs.name,
          locked: !1
        })
      })
    }

    function ws(ss) {
      let {
        unlock: ds
      } = ss;
      const {
        t: xs
      } = (0, rs.I)();
      return null !== ds.achKey ? (0, Ns.jsx)(Ks, {
        achievementKey: ds.achKey,
        unlockedAt: ds.achUnlockedAt
      }) : (0, Ns.jsx)("span", {
        className: "UnlockedAchievementIcon",
        title: xs("achievements:secretTitle"),
        children: (0, Ns.jsx)(Ls, {
          scope: ds.achScope
        })
      })
    }

    function Ls(ss) {
      let {
        scope: ds
      } = ss;
      return (0, Ns.jsx)(Es.d, {
        scope: ds,
        id: "",
        locked: !1,
        hidden: !0
      })
    }

    function Vs(ss) {
      return Ys.f.getKnownKeys(ss)
    }

    function Fs(ss) {
      let {
        showcase: ds,
        compact: xs = !1,
        showsEmptySlots: fs = !1
      } = ss;
      const Gs = Vs(ds);
      return (0, Ns.jsx)("div", {
        className: Bs()("AchievementShowcaseBanner", {
          Compact: xs
        }),
        children: Array.from({
          length: fs ? Xs.g : Gs.length
        }, ((ss, ds) => {
          const fs = ds < Gs.length ? Gs[ds] : null,
            Xs = null === fs ? null : Ys.f.getDefinition(fs);
          return (0, Ns.jsxs)("div", {
            className: Bs()("AchievementShowcaseSlot", {
              Empty: null === Xs
            }),
            children: [null !== fs && (0, Ns.jsx)(Ks, {
              achievementKey: fs,
              unlockedAt: null
            }), !xs && Xs && (0, Ns.jsx)("span", {
              className: "AchievementShowcaseSlotTitle",
              children: Xs.title
            })]
          }, null !== fs && void 0 !== fs ? fs : `empty${ds}`)
        }))
      })
    }
  },
  39354: (ss, ds, xs) => {
    xs.r(ds), xs.d(ds, {
      ProfileCardAchievements: () => Ks,
      default: () => Ns
    });
    xs(39358);
    var fs = xs(39431),
      Bs = xs(1418),
      Gs = xs(1676),
      Ys = xs(39363),
      Xs = xs(39398),
      rs = xs(39424),
      Es = xs(39426),
      qs = xs(1518);

    function Ns(ss) {
      let {
        player: ds
      } = ss;
      const xs = (0, rs.i)((0, rs.d)(ds));
      return "loaded" === xs.status && null !== xs.response.achView && (0, Es.o)(xs.response.achView, !1) ? (0, qs.jsx)(Ks, {
        view: xs.response.achView
      }) : null
    }

    function Ks(ss) {
      var ds;
      let {
        view: xs
      } = ss;
      const {
        t: rs,
        selectedLanguage: Es
      } = (0, Bs.I)();
      if (!fs.c && 0 === xs.achShowcase.length) return null;
      const Ns = (0, fs.i)(null !== (ds = xs.achXp) && void 0 !== ds ? ds : 0);
      return (0, qs.jsxs)("div", {
        className: "ProfileCardAchievements",
        children: [fs.c && (0, qs.jsxs)("span", {
          className: "ProfileCardAchievementsLevel SmallTextBold",
          title: (0, Xs.Q)(rs, Es.code, Ns),
          style: {
            color: (0, fs.g)(Ns.level)
          },
          children: [(0, qs.jsx)(Gs.e, {
            name: "trophy"
          }), rs("achievements:accountLevel", {
            level: Ns.level.toLocaleString(Es.code)
          })]
        }), (0, qs.jsx)(Ys.e, {
          showcase: xs.achShowcase,
          compact: !0
        })]
      })
    }
  },
  39424: (ss, ds, xs) => {
    xs.d(ds, {
      d: () => is,
      g: () => ws,
      i: () => Os
    });
    var fs = xs(66),
      Bs = xs(1971),
      Gs = xs.n(Bs),
      Ys = xs(724),
      Xs = xs(2156),
      rs = xs(1831),
      Es = xs(1981),
      qs = xs(1331);
    const Ns = new(Gs())({
        ttl: 6e4,
        max: 100
      }),
      Ks = new Set;

    function ws() {
      Ns.clear();
      for (const ss of Ks) ss()
    }

    function Ls(ss) {
      var ds, xs, fs;
      return `${null!==(ds=ss.playerUrlId)&&void 0!==ds?ds:""}|${null!==(xs=ss.playerLowerCaseName)&&void 0!==xs?xs:""}|${null!==(fs=ss.achScope)&&void 0!==fs?fs:""}|${!0===ss.achAll}`
    }
    const Vs = new Set([420, 435]);

    function Fs(ss, ds) {
      const xs = Ls(ds),
        fs = Ns.get(xs);
      if ((null === fs || void 0 === fs ? void 0 : fs.userContext) === ss) return fs.response;
      const Bs = rs.b.makeSocialApiRequest("/social/get-player-achievements", ss, ds).then((ss => function(ss) {
        var ds, xs;
        return null === ss.achView ? ss : {
          ...ss,
          achReleasedScopes: null !== (ds = ss.achReleasedScopes) && void 0 !== ds ? ds : [],
          achOwnAll: null !== (xs = ss.achOwnAll) && void 0 !== xs ? xs : null
        }
      }(ss)));
      return Ns.set(xs, {
        userContext: ss,
        response: Bs
      }), Bs.catch((ss => {
        var ds;
        ! function(ss) {
          ss instanceof Ys.e && Vs.has(ss.httpCode) || (0, Xs.reportClientError)("uncaught", ss, `achievements_${(0,Es.f)(ss)}`)
        }(ss), (null === (ds = Ns.get(xs)) || void 0 === ds ? void 0 : ds.response) === Bs && Ns.delete(xs)
      })), Bs
    }

    function is(ss) {
      return ss.urlId ? {
        playerUrlId: ss.urlId
      } : {
        playerLowerCaseName: ss.name.toLowerCase()
      }
    }

    function Os(ss) {
      const {
        userContext: ds,
        isUserContextUpdating: xs
      } = (0, qs.d)(), Bs = null === ss || void 0 === ss ? void 0 : ss.playerUrlId, Gs = null === ss || void 0 === ss ? void 0 : ss.playerLowerCaseName, Ys = null === ss || void 0 === ss ? void 0 : ss.achScope, Xs = null === ss || void 0 === ss ? void 0 : ss.achAll, rs = ss && Ls(ss), [Es, Ns] = (0, fs.useState)({
        key: null,
        userContext: null,
        state: {
          status: "loading"
        }
      }), [ws, Vs] = (0, fs.useState)(0);
      return (0, fs.useEffect)((() => {
        const ss = () => {
          Vs((ss => ss + 1))
        };
        return Ks.add(ss), () => {
          Ks.delete(ss)
        }
      }), []), (0, fs.useEffect)((() => {
        if (null === rs || xs) return;
        let ss = !0;
        return Ns((ss => ss.key === rs && ss.userContext === ds && "loaded" === ss.state.status ? ss : {
          key: rs,
          userContext: ds,
          state: {
            status: "loading"
          }
        })), Fs(ds, {
          playerUrlId: Bs,
          playerLowerCaseName: Gs,
          achScope: Ys,
          achAll: Xs
        }).then((xs => {
          ss && Ns({
            key: rs,
            userContext: ds,
            state: {
              status: "loaded",
              response: xs
            }
          })
        })).catch((xs => {
          console.error("Failed to load player achievements", xs), ss && Ns({
            key: rs,
            userContext: ds,
            state: {
              status: "failed"
            }
          })
        })), () => {
          ss = !1
        }
      }), [rs, xs, ds, ws]), Es.key === rs ? Es.state : {
        status: "loading"
      }
    }
  },
  39426: (ss, ds, xs) => {
    xs.d(ds, {
      c: () => Ks,
      f: () => rs,
      j: () => Ns,
      k: () => Es,
      l: () => Ys,
      o: () => Xs
    });
    var fs = xs(39389),
      Bs = xs(39369),
      Gs = xs(39395);

    function Ys(ss) {
      return ss.achRecent.length > 0 || ss.achSets.some((ss => ss.achUnlocked > 0))
    }

    function Xs(ss, ds) {
      var xs;
      return ds || (null !== (xs = ss.achXp) && void 0 !== xs ? xs : 0) > 0 || Ys(ss)
    }

    function rs(ss) {
      let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : fs.f;
      const xs = [],
        Ys = [];
      let Xs = 0;
      for (const fs of ss) {
        const ss = ds.getDefinition(fs);
        ss && (ds.isClaimableIn(fs, []) ? (xs.push(fs), Xs += (0, Bs.V)(ss)) : Ys.push((0, Gs.k)(fs).scope))
      }
      if (0 === xs.length && 0 === Ys.length) return null;
      const rs = new Set(Ys);
      return {
        keys: xs,
        xp: Xs,
        inGames: Ys.length,
        inGameScope: 1 === rs.size ? [...rs][0] : null
      }
    }

    function Es(ss) {
      return ss.achSets.filter((ss => ss.achScope !== Bs._ && ss.achUnlocked > 0)).sort(((ss, ds) => ds.achUnlocked - ss.achUnlocked || ds.achUnlocked / ds.achTotal - ss.achUnlocked / ss.achTotal))
    }
    const qs = 4;

    function Ns(ss) {
      return ss > qs + 1 ? qs : ss
    }

    function Ks(ss) {
      return ss.achRecent.filter((ds => null === ds.achKey || !ss.achShowcase.includes(ds.achKey)))
    }
  },
  36778: (ss, ds, xs) => {
    xs.d(ds, {
      e: () => fs
    });
    const fs = 10
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);