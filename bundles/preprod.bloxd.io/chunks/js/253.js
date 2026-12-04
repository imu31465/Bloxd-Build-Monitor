export const id = 253;
export const ids = [250, 253];
export const modules = {
  53958: (ss, ds, xs) => {
    xs.r(ds), xs.d(ds, {
      GameAchievementsPanel: () => Hs,
      default: () => cs
    });
    xs(39358);
    var fs = xs(66),
      Bs = xs(1311),
      Gs = xs.n(Bs),
      Ys = xs(1294),
      Xs = xs(39389),
      rs = xs(44669),
      Es = xs(1418),
      qs = xs(44657),
      Ns = xs(1774),
      Ks = xs(1676),
      ws = xs(44677),
      Ls = xs(44725),
      Vs = (xs(44745), xs(39366)),
      Fs = xs(44706),
      is = xs(44710),
      Os = xs(44727),
      ps = xs(44735),
      us = xs(39398),
      gs = xs(44691),
      es = xs(1518);

    function Rs(ss) {
      let {
        view: ds,
        context: xs
      } = ss;
      const {
        t: fs,
        selectedLanguage: Bs
      } = (0, Es.I)(), Ys = null === ds.unlockedAt, Xs = (0, us.g)(fs, ds), rs = Ys || ds.toClaim ? (0, us.N)(fs, Bs.code, ds.xp) : null, qs = xs.rarities.get(ds.key), Ns = (0, is.m)(fs, Bs.code, ds, Date.now());
      return (0, es.jsxs)("div", {
        className: Gs()("AchievementRow", (0, Fs.g)(ds.difficulty), {
          Locked: Ys
        }),
        children: [(0, es.jsx)(Vs.d, {
          className: "AchievementRowIcon",
          scope: ds.scope,
          id: ds.id,
          locked: Ys,
          hidden: ds.hidden
        }), (0, es.jsxs)("div", {
          className: "AchievementRowBody",
          children: [(0, es.jsxs)("div", {
            className: "AchievementRowHeading",
            children: [(0, es.jsxs)("span", {
              className: "AchievementRowTitle",
              children: [(0, us.C)(fs, ds), ds.tier && (0, es.jsx)("span", {
                className: "AchievementRowTier",
                title: (0, us.v)(fs, ds.tier),
                children: `${(0,gs.z)(ds.tier.index)}/${(0,gs.z)(ds.tier.count)}`
              })]
            }), null !== rs && (0, es.jsx)("span", {
              className: "AchievementRowXp",
              children: rs
            }), (0, es.jsx)(Fs.e, {
              difficulty: ds.difficulty
            })]
          }), Xs && (0, es.jsx)("span", {
            className: "AchievementRowDescription",
            children: Xs
          }), (0, es.jsx)(ps.d, {
            view: ds
          }), (0, es.jsxs)("div", {
            className: "AchievementRowMeta",
            children: [ds.progress && (0, es.jsx)(Ls.d, {
              value: ds.progress.value,
              target: ds.progress.target
            }), !Ys && (0, es.jsx)("span", {
              children: fs("achievements:unlockedOn", {
                date: (0, us.b)(Bs.code, ds.unlockedAt)
              })
            }), ds.toClaim && (0, es.jsx)("span", {
              className: "AchievementRowToClaim",
              children: fs("achievements:toClaimTag")
            }), null !== Ns && (0, es.jsx)("span", {
              children: Ns
            }), qs && (0, es.jsx)(Os.c, {
              rarity: qs
            }), null !== ds.companion && (0, es.jsxs)("span", {
              className: "AchievementRowCompanion",
              children: [(0, es.jsx)(Ks.e, {
                name: "user-group"
              }), fs("achievements:earnedWith", {
                name: ds.companion
              })]
            })]
          })]
        })]
      })
    }

    function Ss(ss) {
      let {
        secrets: ds
      } = ss;
      const {
        t: xs,
        selectedLanguage: fs
      } = (0, Es.I)();
      return (0, es.jsxs)("div", {
        className: "AchievementRow Locked AchievementSecretsRow",
        children: [(0, es.jsx)(Vs.d, {
          className: "AchievementRowIcon",
          scope: ds[0].scope,
          id: ds[0].id,
          locked: !0,
          hidden: !0
        }), (0, es.jsxs)("div", {
          className: "AchievementRowBody",
          children: [(0, es.jsx)("span", {
            className: "AchievementRowTitle",
            children: 1 === ds.length ? xs("achievements:secretCountOne") : xs("achievements:secretCountMany", {
              count: ds.length.toLocaleString(fs.code)
            })
          }), (0, gs.o)(ds).map((ss => {
            let [ds, Bs] = ss;
            return (0, es.jsx)("span", {
              className: "AchievementRowDescription",
              children: 1 === Bs ? xs("achievements:secretHint", {
                hint: ds
              }) : xs("achievements:secretHintShared", {
                hint: ds,
                count: Bs.toLocaleString(fs.code)
              })
            }, ds)
          }))]
        })]
      })
    }
    var bs = xs(39424);
    const Ws = 6;

    function cs(ss) {
      var ds;
      let {
        gameNameWithVariation: xs,
        inEventPanel: fs
      } = ss;
      const Bs = function(ss) {
          var ds;
          return null !== (ds = Xs.f.getAchievementSetsForGame((0, Ys.g)(ss, !0))[0]) && void 0 !== ds ? ds : null
        }(xs),
        Gs = (0, bs.i)(Bs && {
          achScope: Bs.scope
        }),
        Es = "loaded" === Gs.status ? Gs.response : null;
      return Bs && null !== (null === Es || void 0 === Es ? void 0 : Es.achView) && (0, rs.l)(null !== (ds = null === Es || void 0 === Es ? void 0 : Es.achReleasedScopes) && void 0 !== ds ? ds : rs.d.releasedSets, Bs.scope) ? (0, es.jsx)(Hs, {
        set: Bs,
        response: Es,
        inEventPanel: fs
      }) : null
    }

    function Hs(ss) {
      let {
        set: ds,
        response: xs,
        inEventPanel: Bs
      } = ss;
      const {
        t: Ys,
        selectedLanguage: Xs
      } = (0, Es.I)(), [Vs, Fs] = (0, fs.useState)(!1), is = (0, fs.useMemo)((() => function(ss) {
        var ds, xs, fs, Bs, Gs, Ys, Xs, Es;
        return (0, qs.b)({
          hasRecord: null !== ss,
          releasedScopes: null !== (ds = null === ss || void 0 === ss ? void 0 : ss.achReleasedScopes) && void 0 !== ds ? ds : rs.d.releasedSets,
          scopes: [],
          rewardScopes: [],
          unlocks: null !== (xs = null === ss || void 0 === ss || null === (fs = ss.achOwnSet) || void 0 === fs ? void 0 : fs.achUnlocks) && void 0 !== xs ? xs : {},
          claims: null !== (Bs = null === ss || void 0 === ss || null === (Gs = ss.achOwnSet) || void 0 === Gs ? void 0 : Gs.achClaims) && void 0 !== Bs ? Bs : {},
          counters: null !== (Ys = null === ss || void 0 === ss || null === (Xs = ss.achOwnSet) || void 0 === Xs ? void 0 : Xs.achCounters) && void 0 !== Ys ? Ys : {},
          showcase: null !== (Es = null === ss || void 0 === ss ? void 0 : ss.achView.achShowcase) && void 0 !== Es ? Es : [],
          creatorGames: [],
          creatorSet: null,
          companions: {}
        })
      }(xs)), [xs]), Os = (0, gs.s)(is, ds), ps = Os.filter((ss => !ss.hidden)), us = Os.filter((ss => ss.hidden)), bs = (0, gs.y)(is, ds), cs = {
        claims: null,
        saveShowcase: null,
        rarities: (0, ws.c)(),
        friends: null
      }, Hs = ps.length > Ws || us.length > 0;
      return 0 === Os.length ? null : (0, es.jsx)("section", {
        className: Gs()("GameAchievementsPanel", {
          InEventPanel: Bs
        }),
        children: (0, es.jsxs)("div", {
          className: "GameAchievementsPanelCard",
          children: [(0, es.jsxs)("div", {
            className: "GameAchievementsPanelHeader",
            children: [(0, es.jsxs)("h2", {
              className: "GameAchievementsPanelTitle",
              children: [(0, es.jsx)(Ks.e, {
                name: "trophy"
              }), Ys("achievements:tab")]
            }), null !== xs && bs.total > 0 && (0, es.jsx)(Ls.d, {
              value: bs.unlocked,
              target: bs.total,
              compact: !0
            }), null === xs && bs.total > 0 && (0, es.jsx)("span", {
              className: "GameAchievementsPanelCount",
              children: Ys("achievements:gameToEarn", {
                count: bs.total.toLocaleString(Xs.code)
              })
            })]
          }), (0, es.jsxs)("div", {
            className: "GameAchievementsPanelList",
            children: [(Vs ? ps : ps.slice(0, Ws)).map((ss => (0, es.jsx)(Rs, {
              view: ss,
              context: cs
            }, ss.key))), Vs && us.length > 0 && (0, es.jsx)(Ss, {
              secrets: us
            })]
          }), Hs && (0, es.jsx)(Ns.Z, {
            className: "GameAchievementsPanelMore SmallTextLight",
            onClick: () => {
              Fs(!Vs)
            },
            children: Vs ? Ys("achievements:showLess") : Ys("achievements:showAll", {
              count: Os.length.toLocaleString(Xs.code)
            })
          })]
        })
      })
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