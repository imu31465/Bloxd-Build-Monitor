export const id = 253;
export const ids = [250, 253];
export const modules = {
  53993: (ss, Ms, qs) => {
    qs.r(Ms), qs.d(Ms, {
      GameAchievementsPanel: () => Hs,
      default: () => ps
    });
    qs(39122);
    var Ps = qs(60),
      as = qs(1345),
      Ys = qs.n(as),
      bs = qs(1326),
      gs = qs(39149),
      vs = qs(44425),
      Fs = qs(1467),
      zs = qs(44408),
      Xs = qs(1785),
      ds = qs(1713),
      os = qs(44436),
      Bs = qs(44483),
      Os = (qs(44502), qs(39136)),
      is = qs(44466),
      Ds = qs(44470),
      ts = qs(44485),
      Gs = qs(44492),
      Zs = qs(39166),
      Us = qs(44457),
      Qs = qs(1552);

    function Ws(ss) {
      let {
        view: Ms,
        context: qs
      } = ss;
      const {
        t: Ps,
        selectedLanguage: as
      } = (0, Fs.H)(), bs = null === Ms.unlockedAt, gs = (0, Zs.g)(Ps, Ms), vs = bs || Ms.toClaim ? (0, Zs.K)(Ps, as.code, Ms.xp) : null, zs = qs.rarities.get(Ms.key), Xs = (0, Ds.m)(Ps, as.code, Ms, Date.now());
      return (0, Qs.jsxs)("div", {
        className: Ys()("AchievementRow", (0, is.g)(Ms.difficulty), {
          Locked: bs
        }),
        children: [(0, Qs.jsx)(Os.b, {
          className: "AchievementRowIcon",
          scope: Ms.scope,
          id: Ms.id,
          locked: bs,
          hidden: Ms.hidden
        }), (0, Qs.jsxs)("div", {
          className: "AchievementRowBody",
          children: [(0, Qs.jsxs)("div", {
            className: "AchievementRowHeading",
            children: [(0, Qs.jsxs)("span", {
              className: "AchievementRowTitle",
              children: [(0, Zs.B)(Ps, Ms), Ms.tier && (0, Qs.jsx)("span", {
                className: "AchievementRowTier",
                title: (0, Zs.w)(Ps, Ms.tier),
                children: `${(0,Us.A)(Ms.tier.index)}/${(0,Us.A)(Ms.tier.count)}`
              })]
            }), null !== vs && (0, Qs.jsx)("span", {
              className: "AchievementRowXp",
              children: vs
            }), (0, Qs.jsx)(is.e, {
              difficulty: Ms.difficulty
            })]
          }), gs && (0, Qs.jsx)("span", {
            className: "AchievementRowDescription",
            children: gs
          }), (0, Qs.jsx)(Gs.e, {
            view: Ms
          }), (0, Qs.jsxs)("div", {
            className: "AchievementRowMeta",
            children: [Ms.progress && (0, Qs.jsx)(Bs.b, {
              value: Ms.progress.value,
              target: Ms.progress.target
            }), !bs && (0, Qs.jsx)("span", {
              children: Ps("achievements:unlockedOn", {
                date: (0, Zs.b)(as.code, Ms.unlockedAt)
              })
            }), Ms.toClaim && (0, Qs.jsx)("span", {
              className: "AchievementRowToClaim",
              children: Ps("achievements:toClaimTag")
            }), null !== Xs && (0, Qs.jsx)("span", {
              children: Xs
            }), zs && (0, Qs.jsx)(ts.e, {
              rarity: zs
            }), null !== Ms.companion && (0, Qs.jsxs)("span", {
              className: "AchievementRowCompanion",
              children: [(0, Qs.jsx)(ds.c, {
                name: "user-group"
              }), Ps("achievements:earnedWith", {
                name: Ms.companion
              })]
            })]
          })]
        })]
      })
    }

    function Es(ss) {
      let {
        secrets: Ms
      } = ss;
      const {
        t: qs,
        selectedLanguage: Ps
      } = (0, Fs.H)();
      return (0, Qs.jsxs)("div", {
        className: "AchievementRow Locked AchievementSecretsRow",
        children: [(0, Qs.jsx)(Os.b, {
          className: "AchievementRowIcon",
          scope: Ms[0].scope,
          id: Ms[0].id,
          locked: !0,
          hidden: !0
        }), (0, Qs.jsxs)("div", {
          className: "AchievementRowBody",
          children: [(0, Qs.jsx)("span", {
            className: "AchievementRowTitle",
            children: 1 === Ms.length ? qs("achievements:secretCountOne") : qs("achievements:secretCountMany", {
              count: Ms.length.toLocaleString(Ps.code)
            })
          }), (0, Us.q)(Ms).map((ss => {
            let [Ms, as] = ss;
            return (0, Qs.jsx)("span", {
              className: "AchievementRowDescription",
              children: 1 === as ? qs("achievements:secretHint", {
                hint: Ms
              }) : qs("achievements:secretHintShared", {
                hint: Ms,
                count: as.toLocaleString(Ps.code)
              })
            }, Ms)
          }))]
        })]
      })
    }
    var cs = qs(39184);
    const Ss = 6;

    function ps(ss) {
      var Ms;
      let {
        gameNameWithVariation: qs,
        inEventPanel: Ps
      } = ss;
      const as = function(ss) {
          var Ms;
          return null !== (Ms = gs.g.getAchievementSetsForGame((0, bs.g)(ss, !0))[0]) && void 0 !== Ms ? Ms : null
        }(qs),
        Ys = (0, cs.g)(as && {
          achScope: as.scope
        }),
        Fs = "loaded" === Ys.status ? Ys.response : null;
      return as && null !== (null === Fs || void 0 === Fs ? void 0 : Fs.achView) && (0, vs.g)(null !== (Ms = null === Fs || void 0 === Fs ? void 0 : Fs.achReleasedScopes) && void 0 !== Ms ? Ms : vs.b.releasedSets, as.scope) ? (0, Qs.jsx)(Hs, {
        set: as,
        response: Fs,
        inEventPanel: Ps
      }) : null
    }

    function Hs(ss) {
      let {
        set: Ms,
        response: qs,
        inEventPanel: as
      } = ss;
      const {
        t: bs,
        selectedLanguage: gs
      } = (0, Fs.H)(), [Os, is] = (0, Ps.useState)(!1), Ds = (0, Ps.useMemo)((() => function(ss) {
        var Ms, qs, Ps, as, Ys, bs, gs, Fs;
        return (0, zs.d)({
          hasRecord: null !== ss,
          releasedScopes: null !== (Ms = null === ss || void 0 === ss ? void 0 : ss.achReleasedScopes) && void 0 !== Ms ? Ms : vs.b.releasedSets,
          scopes: [],
          rewardScopes: [],
          unlocks: null !== (qs = null === ss || void 0 === ss || null === (Ps = ss.achOwnSet) || void 0 === Ps ? void 0 : Ps.achUnlocks) && void 0 !== qs ? qs : {},
          claims: null !== (as = null === ss || void 0 === ss || null === (Ys = ss.achOwnSet) || void 0 === Ys ? void 0 : Ys.achClaims) && void 0 !== as ? as : {},
          counters: null !== (bs = null === ss || void 0 === ss || null === (gs = ss.achOwnSet) || void 0 === gs ? void 0 : gs.achCounters) && void 0 !== bs ? bs : {},
          showcase: null !== (Fs = null === ss || void 0 === ss ? void 0 : ss.achView.achShowcase) && void 0 !== Fs ? Fs : [],
          creatorGames: [],
          creatorSet: null,
          companions: {}
        })
      }(qs)), [qs]), ts = (0, Us.r)(Ds, Ms), Gs = ts.filter((ss => !ss.hidden)), Zs = ts.filter((ss => ss.hidden)), cs = (0, Us.y)(Ds, Ms), ps = {
        claims: null,
        saveShowcase: null,
        rarities: (0, os.e)(),
        friends: null
      }, Hs = Gs.length > Ss || Zs.length > 0;
      return 0 === ts.length ? null : (0, Qs.jsx)("section", {
        className: Ys()("GameAchievementsPanel", {
          InEventPanel: as
        }),
        children: (0, Qs.jsxs)("div", {
          className: "GameAchievementsPanelCard",
          children: [(0, Qs.jsxs)("div", {
            className: "GameAchievementsPanelHeader",
            children: [(0, Qs.jsxs)("h2", {
              className: "GameAchievementsPanelTitle",
              children: [(0, Qs.jsx)(ds.c, {
                name: "trophy"
              }), bs("achievements:tab")]
            }), null !== qs && cs.total > 0 && (0, Qs.jsx)(Bs.b, {
              value: cs.unlocked,
              target: cs.total,
              compact: !0
            }), null === qs && cs.total > 0 && (0, Qs.jsx)("span", {
              className: "GameAchievementsPanelCount",
              children: bs("achievements:gameToEarn", {
                count: cs.total.toLocaleString(gs.code)
              })
            })]
          }), (0, Qs.jsxs)("div", {
            className: "GameAchievementsPanelList",
            children: [(Os ? Gs : Gs.slice(0, Ss)).map((ss => (0, Qs.jsx)(Ws, {
              view: ss,
              context: ps
            }, ss.key))), Os && Zs.length > 0 && (0, Qs.jsx)(Es, {
              secrets: Zs
            })]
          }), Hs && (0, Qs.jsx)(Xs.P, {
            className: "GameAchievementsPanelMore SmallTextLight",
            onClick: () => {
              is(!Os)
            },
            children: Os ? bs("achievements:showLess") : bs("achievements:showAll", {
              count: ts.length.toLocaleString(gs.code)
            })
          })]
        })
      })
    }
  },
  36531: (ss, Ms, qs) => {
    qs.d(Ms, {
      d: () => Ps
    });
    const Ps = 10
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);