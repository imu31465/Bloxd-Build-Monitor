export const id = 262;
export const ids = [259, 262];
export const modules = {
  55010: (ss, ws, Gs) => {
    Gs.r(ws), Gs.d(ws, {
      GameAchievementsPanel: () => es,
      default: () => Is
    });
    Gs(40087);
    var us = Gs(67),
      ns = Gs(1294),
      cs = Gs.n(ns),
      Es = Gs(1277),
      Ks = Gs(40108),
      bs = Gs(45374),
      os = Gs(1389),
      Zs = Gs(45360),
      Us = Gs(1733),
      Ps = Gs(1656),
      xs = Gs(45385),
      qs = Gs(45437),
      ks = (Gs(45457), Gs(4087)),
      Qs = Gs(40099),
      Ms = Gs(45417),
      ls = Gs(45430),
      Cs = Gs(45446),
      ms = Gs(40120),
      gs = Gs(1481);

    function rs(ss) {
      let {
        view: ws,
        className: Gs
      } = ss;
      const {
        t: us
      } = (0, os.B)(), ns = (0, ms.u)(us, ws);
      return null !== ns && (0, gs.jsx)("span", {
        className: cs()("AchievementProgressNote", Gs),
        title: us("achievements:progressLimitDetail"),
        children: ns
      })
    }
    var Ds = Gs(45404);

    function ys(ss) {
      let {
        view: ws,
        context: Gs
      } = ss;
      const {
        t: us,
        selectedLanguage: ns
      } = (0, os.B)(), Es = null === ws.unlockedAt, Ks = (0, ms.m)(us, ws), bs = Es || ws.toClaim ? (0, ms.P)(us, ns.code, ws.xp) : null, Zs = Gs.rarities.get(ws.key), Us = (0, ls.j)(us, ns.code, ws, Date.now()), xs = null === Gs.claims && ws.scope !== ks.db ? us("achievements:claimIn", {
        game: (0, ms.z)(us, ws.scope)
      }) : us("achievements:toClaimTag");
      return (0, gs.jsxs)("div", {
        className: cs()("AchievementRow", (0, Ms.f)(ws.difficulty), {
          Locked: Es
        }),
        children: [(0, gs.jsx)(Qs.e, {
          className: "AchievementRowIcon",
          scope: ws.scope,
          id: ws.id,
          locked: Es,
          hidden: ws.hidden
        }), (0, gs.jsxs)("div", {
          className: "AchievementRowBody",
          children: [(0, gs.jsxs)("div", {
            className: "AchievementRowHeading",
            children: [(0, gs.jsxs)("span", {
              className: "AchievementRowTitle",
              children: [(0, ms.F)(us, ws), ws.tier && (0, gs.jsx)("span", {
                className: "AchievementRowTier",
                title: (0, ms.A)(us, ws.tier),
                children: `${(0,Ds.C)(ws.tier.index)}/${(0,Ds.C)(ws.tier.count)}`
              })]
            }), null !== bs && (0, gs.jsx)("span", {
              className: "AchievementRowXp",
              children: bs
            }), (0, gs.jsx)(Ms.c, {
              difficulty: ws.difficulty
            })]
          }), Ks && (0, gs.jsx)("span", {
            className: "AchievementRowDescription",
            children: Ks
          }), (0, gs.jsx)(rs, {
            view: ws
          }), (0, gs.jsxs)("div", {
            className: "AchievementRowMeta",
            children: [ws.progress && (0, gs.jsx)(qs.c, {
              value: ws.progress.value,
              target: ws.progress.target
            }), !Es && (0, gs.jsx)("span", {
              children: us("achievements:unlockedOn", {
                date: (0, ms.c)(ns.code, ws.unlockedAt)
              })
            }), ws.toClaim && (0, gs.jsx)("span", {
              className: "AchievementRowToClaim",
              children: xs
            }), null !== Us && (0, gs.jsx)("span", {
              children: Us
            }), Zs && (0, gs.jsx)(Cs.d, {
              rarity: Zs
            }), null !== ws.companion && (0, gs.jsxs)("span", {
              className: "AchievementRowCompanion",
              children: [(0, gs.jsx)(Ps.e, {
                name: "user-group"
              }), us("achievements:earnedWith", {
                name: ws.companion
              })]
            })]
          })]
        })]
      })
    }

    function Fs(ss) {
      let {
        secrets: ws
      } = ss;
      const {
        t: Gs,
        selectedLanguage: us
      } = (0, os.B)();
      return (0, gs.jsxs)("div", {
        className: "AchievementRow Locked AchievementSecretsRow",
        children: [(0, gs.jsx)(Qs.e, {
          className: "AchievementRowIcon",
          scope: ws[0].scope,
          id: ws[0].id,
          locked: !0,
          hidden: !0
        }), (0, gs.jsxs)("div", {
          className: "AchievementRowBody",
          children: [(0, gs.jsx)("span", {
            className: "AchievementRowTitle",
            children: 1 === ws.length ? Gs("achievements:secretCountOne") : Gs("achievements:secretCountMany", {
              count: ws.length.toLocaleString(us.code)
            })
          }), (0, Ds.n)(ws).map((ss => {
            let [ws, ns] = ss;
            return (0, gs.jsx)("span", {
              className: "AchievementRowDescription",
              children: 1 === ns ? Gs("achievements:secretHint", {
                hint: ws
              }) : Gs("achievements:secretHintShared", {
                hint: ws,
                count: ns.toLocaleString(us.code)
              })
            }, ws)
          }))]
        })]
      })
    }
    var zs = Gs(40127);
    const Os = 6;

    function Is(ss) {
      var ws;
      let {
        gameNameWithVariation: Gs,
        inEventPanel: us
      } = ss;
      const ns = function(ss) {
          var ws;
          return null !== (ws = Ks.g.getAchievementSetsForGame((0, Es.g)(ss, !0))[0]) && void 0 !== ws ? ws : null
        }(Gs),
        cs = (0, zs.g)(ns && {
          achScope: ns.scope
        }),
        os = "loaded" === cs.status ? cs.response : null;
      return ns && null !== (null === os || void 0 === os ? void 0 : os.achView) && (0, bs.g)(null !== (ws = null === os || void 0 === os ? void 0 : os.achReleasedScopes) && void 0 !== ws ? ws : bs.d.releasedSets, ns.scope) ? (0, gs.jsx)(es, {
        set: ns,
        response: os,
        inEventPanel: us
      }) : null
    }

    function es(ss) {
      let {
        set: ws,
        response: Gs,
        inEventPanel: ns
      } = ss;
      const {
        t: Es,
        selectedLanguage: Ks
      } = (0, os.B)(), [ks, Qs] = (0, us.useState)(!1), Ms = (0, us.useMemo)((() => function(ss) {
        var ws, Gs, us, ns, cs, Es, Ks, os;
        return (0, Zs.e)({
          hasRecord: null !== ss,
          releasedScopes: null !== (ws = null === ss || void 0 === ss ? void 0 : ss.achReleasedScopes) && void 0 !== ws ? ws : bs.d.releasedSets,
          scopes: [],
          rewardScopes: [],
          unlocks: null !== (Gs = null === ss || void 0 === ss || null === (us = ss.achOwnSet) || void 0 === us ? void 0 : us.achUnlocks) && void 0 !== Gs ? Gs : {},
          claims: null !== (ns = null === ss || void 0 === ss || null === (cs = ss.achOwnSet) || void 0 === cs ? void 0 : cs.achClaims) && void 0 !== ns ? ns : {},
          counters: null !== (Es = null === ss || void 0 === ss || null === (Ks = ss.achOwnSet) || void 0 === Ks ? void 0 : Ks.achCounters) && void 0 !== Es ? Es : {},
          showcase: null !== (os = null === ss || void 0 === ss ? void 0 : ss.achView.achShowcase) && void 0 !== os ? os : [],
          creatorGames: [],
          creatorSet: null,
          companions: {}
        })
      }(Gs)), [Gs]), ls = (0, Ds.r)(Ms, ws), Cs = ls.filter((ss => !ss.hidden)), ms = ls.filter((ss => ss.hidden)), rs = (0, Ds.z)(Ms, ws), zs = {
        claims: null,
        saveShowcase: null,
        rarities: (0, xs.c)(),
        friends: null
      }, Is = Cs.length > Os || ms.length > 0;
      return 0 === ls.length ? null : (0, gs.jsx)("section", {
        className: cs()("GameAchievementsPanel", {
          InEventPanel: ns
        }),
        children: (0, gs.jsxs)("div", {
          className: "GameAchievementsPanelCard",
          children: [(0, gs.jsxs)("div", {
            className: "GameAchievementsPanelHeader",
            children: [(0, gs.jsxs)("h2", {
              className: "GameAchievementsPanelTitle",
              children: [(0, gs.jsx)(Ps.e, {
                name: "trophy"
              }), Es("achievements:tab")]
            }), null !== Gs && rs.total > 0 && (0, gs.jsx)(qs.c, {
              value: rs.unlocked,
              target: rs.total,
              compact: !0
            }), null === Gs && rs.total > 0 && (0, gs.jsx)("span", {
              className: "GameAchievementsPanelCount",
              children: Es("achievements:gameToEarn", {
                count: rs.total.toLocaleString(Ks.code)
              })
            })]
          }), (0, gs.jsxs)("div", {
            className: "GameAchievementsPanelList",
            children: [(ks ? Cs : Cs.slice(0, Os)).map((ss => (0, gs.jsx)(ys, {
              view: ss,
              context: zs
            }, ss.key))), ks && ms.length > 0 && (0, gs.jsx)(Fs, {
              secrets: ms
            })]
          }), Is && (0, gs.jsx)(Us.cb, {
            className: "GameAchievementsPanelMore SmallTextLight",
            onClick: () => {
              Qs(!ks)
            },
            children: ks ? Es("achievements:showLess") : Es("achievements:showAll", {
              count: ls.length.toLocaleString(Ks.code)
            })
          })]
        })
      })
    }
  },
  37437: (ss, ws, Gs) => {
    Gs.d(ws, {
      d: () => us
    });
    const us = 10
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);