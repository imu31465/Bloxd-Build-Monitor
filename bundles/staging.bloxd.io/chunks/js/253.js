export const id = 253;
export const ids = [250, 253];
export const modules = {
  53957: (ss, Cs, ts) => {
    ts.r(Cs), ts.d(Cs, {
      GameAchievementsPanel: () => as,
      default: () => Gs
    });
    ts(39280);
    var ks = ts(49),
      os = ts(1325),
      Es = ts.n(os),
      Ps = ts(1300),
      Os = ts(39297),
      zs = ts(44479),
      hs = ts(1428),
      ps = ts(44472),
      xs = ts(1766),
      Ds = ts(1679),
      qs = ts(44485),
      fs = ts(44529),
      Hs = (ts(44553), ts(39292)),
      Ts = ts(44512),
      Ms = ts(44514),
      ws = ts(44538),
      Xs = ts(44543),
      As = ts(39314),
      Ss = ts(44505),
      us = ts(1516);

    function ns(ss) {
      let {
        view: Cs,
        context: ts
      } = ss;
      const {
        t: ks,
        selectedLanguage: os
      } = (0, hs.F)(), Ps = null === Cs.unlockedAt, Os = (0, As.i)(ks, Cs), zs = Ps || Cs.toClaim ? (0, As.O)(ks, os.code, Cs.xp) : null, ps = ts.rarities.get(Cs.key), xs = (0, Ms.m)(ks, os.code, Cs, Date.now());
      return (0, us.jsxs)("div", {
        className: Es()("AchievementRow", (0, Ts.d)(Cs.difficulty), {
          Locked: Ps
        }),
        children: [(0, us.jsx)(Hs.e, {
          className: "AchievementRowIcon",
          scope: Cs.scope,
          id: Cs.id,
          locked: Ps,
          hidden: Cs.hidden
        }), (0, us.jsxs)("div", {
          className: "AchievementRowBody",
          children: [(0, us.jsxs)("div", {
            className: "AchievementRowHeading",
            children: [(0, us.jsxs)("span", {
              className: "AchievementRowTitle",
              children: [(0, As.H)(ks, Cs), Cs.tier && (0, us.jsx)("span", {
                className: "AchievementRowTier",
                title: (0, As.C)(ks, Cs.tier),
                children: `${(0,Ss.A)(Cs.tier.index)}/${(0,Ss.A)(Cs.tier.count)}`
              })]
            }), null !== zs && (0, us.jsx)("span", {
              className: "AchievementRowXp",
              children: zs
            }), (0, us.jsx)(Ts.c, {
              difficulty: Cs.difficulty
            })]
          }), Os && (0, us.jsx)("span", {
            className: "AchievementRowDescription",
            children: Os
          }), (0, us.jsx)(Xs.b, {
            view: Cs
          }), (0, us.jsxs)("div", {
            className: "AchievementRowMeta",
            children: [Cs.progress && (0, us.jsx)(fs.e, {
              value: Cs.progress.value,
              target: Cs.progress.target
            }), !Ps && (0, us.jsx)("span", {
              children: ks("achievements:unlockedOn", {
                date: (0, As.d)(os.code, Cs.unlockedAt)
              })
            }), Cs.toClaim && (0, us.jsx)("span", {
              className: "AchievementRowToClaim",
              children: ks("achievements:toClaimTag")
            }), null !== xs && (0, us.jsx)("span", {
              children: xs
            }), ps && (0, us.jsx)(ws.d, {
              rarity: ps
            }), null !== Cs.companion && (0, us.jsxs)("span", {
              className: "AchievementRowCompanion",
              children: [(0, us.jsx)(Ds.c, {
                name: "user-group"
              }), ks("achievements:earnedWith", {
                name: Cs.companion
              })]
            })]
          })]
        })]
      })
    }

    function vs(ss) {
      let {
        secrets: Cs
      } = ss;
      const {
        t: ts,
        selectedLanguage: ks
      } = (0, hs.F)();
      return (0, us.jsxs)("div", {
        className: "AchievementRow Locked AchievementSecretsRow",
        children: [(0, us.jsx)(Hs.e, {
          className: "AchievementRowIcon",
          scope: Cs[0].scope,
          id: Cs[0].id,
          locked: !0,
          hidden: !0
        }), (0, us.jsxs)("div", {
          className: "AchievementRowBody",
          children: [(0, us.jsx)("span", {
            className: "AchievementRowTitle",
            children: 1 === Cs.length ? ts("achievements:secretCountOne") : ts("achievements:secretCountMany", {
              count: Cs.length.toLocaleString(ks.code)
            })
          }), (0, Ss.p)(Cs).map((ss => {
            let [Cs, os] = ss;
            return (0, us.jsx)("span", {
              className: "AchievementRowDescription",
              children: 1 === os ? ts("achievements:secretHint", {
                hint: Cs
              }) : ts("achievements:secretHintShared", {
                hint: Cs,
                count: os.toLocaleString(ks.code)
              })
            }, Cs)
          }))]
        })]
      })
    }
    var ls = ts(39328);
    const Vs = 6;

    function Gs(ss) {
      var Cs;
      let {
        gameNameWithVariation: ts,
        inEventPanel: ks
      } = ss;
      const os = function(ss) {
          var Cs;
          return null !== (Cs = Os.c.getAchievementSetsForGame((0, Ps.f)(ss, !0))[0]) && void 0 !== Cs ? Cs : null
        }(ts),
        Es = (0, ls.i)(os && {
          achScope: os.scope
        }),
        hs = "loaded" === Es.status ? Es.response : null;
      return os && null !== (null === hs || void 0 === hs ? void 0 : hs.achView) && (0, zs.j)(null !== (Cs = null === hs || void 0 === hs ? void 0 : hs.achReleasedScopes) && void 0 !== Cs ? Cs : zs.e.releasedSets, os.scope) ? (0, us.jsx)(as, {
        set: os,
        response: hs,
        inEventPanel: ks
      }) : null
    }

    function as(ss) {
      let {
        set: Cs,
        response: ts,
        inEventPanel: os
      } = ss;
      const {
        t: Ps,
        selectedLanguage: Os
      } = (0, hs.F)(), [Hs, Ts] = (0, ks.useState)(!1), Ms = (0, ks.useMemo)((() => function(ss) {
        var Cs, ts, ks, os, Es, Ps, Os, hs;
        return (0, ps.d)({
          hasRecord: null !== ss,
          releasedScopes: null !== (Cs = null === ss || void 0 === ss ? void 0 : ss.achReleasedScopes) && void 0 !== Cs ? Cs : zs.e.releasedSets,
          scopes: [],
          rewardScopes: [],
          unlocks: null !== (ts = null === ss || void 0 === ss || null === (ks = ss.achOwnSet) || void 0 === ks ? void 0 : ks.achUnlocks) && void 0 !== ts ? ts : {},
          claims: null !== (os = null === ss || void 0 === ss || null === (Es = ss.achOwnSet) || void 0 === Es ? void 0 : Es.achClaims) && void 0 !== os ? os : {},
          counters: null !== (Ps = null === ss || void 0 === ss || null === (Os = ss.achOwnSet) || void 0 === Os ? void 0 : Os.achCounters) && void 0 !== Ps ? Ps : {},
          showcase: null !== (hs = null === ss || void 0 === ss ? void 0 : ss.achView.achShowcase) && void 0 !== hs ? hs : [],
          creatorGames: [],
          creatorSet: null,
          companions: {}
        })
      }(ts)), [ts]), ws = (0, Ss.r)(Ms, Cs), Xs = ws.filter((ss => !ss.hidden)), As = ws.filter((ss => ss.hidden)), ls = (0, Ss.z)(Ms, Cs), Gs = {
        claims: null,
        saveShowcase: null,
        rarities: (0, qs.d)(),
        friends: null
      }, as = Xs.length > Vs || As.length > 0;
      return 0 === ws.length ? null : (0, us.jsx)("section", {
        className: Es()("GameAchievementsPanel", {
          InEventPanel: os
        }),
        children: (0, us.jsxs)("div", {
          className: "GameAchievementsPanelCard",
          children: [(0, us.jsxs)("div", {
            className: "GameAchievementsPanelHeader",
            children: [(0, us.jsxs)("h2", {
              className: "GameAchievementsPanelTitle",
              children: [(0, us.jsx)(Ds.c, {
                name: "trophy"
              }), Ps("achievements:tab")]
            }), null !== ts && ls.total > 0 && (0, us.jsx)(fs.e, {
              value: ls.unlocked,
              target: ls.total,
              compact: !0
            }), null === ts && ls.total > 0 && (0, us.jsx)("span", {
              className: "GameAchievementsPanelCount",
              children: Ps("achievements:gameToEarn", {
                count: ls.total.toLocaleString(Os.code)
              })
            })]
          }), (0, us.jsxs)("div", {
            className: "GameAchievementsPanelList",
            children: [(Hs ? Xs : Xs.slice(0, Vs)).map((ss => (0, us.jsx)(ns, {
              view: ss,
              context: Gs
            }, ss.key))), Hs && As.length > 0 && (0, us.jsx)(vs, {
              secrets: As
            })]
          }), as && (0, us.jsx)(xs.P, {
            className: "GameAchievementsPanelMore SmallTextLight",
            onClick: () => {
              Ts(!Hs)
            },
            children: Hs ? Ps("achievements:showLess") : Ps("achievements:showAll", {
              count: ws.length.toLocaleString(Os.code)
            })
          })]
        })
      })
    }
  },
  36629: (ss, Cs, ts) => {
    ts.d(Cs, {
      e: () => ks
    });
    const ks = 10
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);