export const id = 256;
export const ids = [253, 256];
export const modules = {
  54656: (bb, Lb, Qb) => {
    Qb.r(Lb), Qb.d(Lb, {
      GameAchievementsPanel: () => pb,
      default: () => Kb
    });
    Qb(39640);
    var Yb = Qb(73),
      Vb = Qb(1385),
      Hb = Qb.n(Vb),
      Sb = Qb(1360),
      rb = Qb(39652),
      fb = Qb(45054),
      mb = Qb(1477),
      Ab = Qb(45042),
      Fb = Qb(1811),
      wb = Qb(1729),
      Xb = Qb(45064),
      Gb = Qb(45109),
      Tb = (Qb(45118), Qb(39650)),
      kb = Qb(39645),
      ib = Qb(45091),
      ab = Qb(45099),
      lb = Qb(45114),
      Nb = Qb(39669),
      sb = Qb(1569);

    function xb(bb) {
      let {
        view: Lb,
        className: Qb
      } = bb;
      const {
        t: Yb
      } = (0, mb.F)(), Vb = (0, Nb.q)(Yb, Lb);
      return null !== Vb && (0, sb.jsx)("span", {
        className: Hb()("AchievementProgressNote", Qb),
        title: Yb("achievements:progressLimitDetail"),
        children: Vb
      })
    }
    var zb = Qb(45078);

    function Pb(bb) {
      let {
        view: Lb,
        context: Qb
      } = bb;
      const {
        t: Yb,
        selectedLanguage: Vb
      } = (0, mb.F)(), Sb = null === Lb.unlockedAt, rb = (0, Nb.j)(Yb, Lb), fb = Sb || Lb.toClaim ? (0, Nb.M)(Yb, Vb.code, Lb.xp) : null, Ab = Qb.rarities.get(Lb.key), Fb = (0, ab.j)(Yb, Vb.code, Lb, Date.now()), Xb = null === Qb.claims && Lb.scope !== Tb.db ? Yb("achievements:claimIn", {
        game: (0, Nb.u)(Yb, Lb.scope)
      }) : Yb("achievements:toClaimTag");
      return (0, sb.jsxs)("div", {
        className: Hb()("AchievementRow", (0, ib.h)(Lb.difficulty), {
          Locked: Sb
        }),
        children: [(0, sb.jsx)(kb.c, {
          className: "AchievementRowIcon",
          scope: Lb.scope,
          id: Lb.id,
          locked: Sb,
          hidden: Lb.hidden
        }), (0, sb.jsxs)("div", {
          className: "AchievementRowBody",
          children: [(0, sb.jsxs)("div", {
            className: "AchievementRowHeading",
            children: [(0, sb.jsxs)("span", {
              className: "AchievementRowTitle",
              children: [(0, Nb.B)(Yb, Lb), Lb.tier && (0, sb.jsx)("span", {
                className: "AchievementRowTier",
                title: (0, Nb.w)(Yb, Lb.tier),
                children: `${(0,zb.t)(Lb.tier.index)}/${(0,zb.t)(Lb.tier.count)}`
              })]
            }), null !== fb && (0, sb.jsx)("span", {
              className: "AchievementRowXp",
              children: fb
            }), (0, sb.jsx)(ib.e, {
              difficulty: Lb.difficulty
            })]
          }), rb && (0, sb.jsx)("span", {
            className: "AchievementRowDescription",
            children: rb
          }), (0, sb.jsx)(xb, {
            view: Lb
          }), (0, sb.jsxs)("div", {
            className: "AchievementRowMeta",
            children: [Lb.progress && (0, sb.jsx)(Gb.c, {
              value: Lb.progress.value,
              target: Lb.progress.target
            }), !Sb && (0, sb.jsx)("span", {
              children: Yb("achievements:unlockedOn", {
                date: (0, Nb.d)(Vb.code, Lb.unlockedAt)
              })
            }), Lb.toClaim && (0, sb.jsx)("span", {
              className: "AchievementRowToClaim",
              children: Xb
            }), null !== Fb && (0, sb.jsx)("span", {
              children: Fb
            }), Ab && (0, sb.jsx)(lb.c, {
              rarity: Ab
            }), null !== Lb.companion && (0, sb.jsxs)("span", {
              className: "AchievementRowCompanion",
              children: [(0, sb.jsx)(wb.b, {
                name: "user-group"
              }), Yb("achievements:earnedWith", {
                name: Lb.companion
              })]
            })]
          })]
        })]
      })
    }

    function gb(bb) {
      let {
        secrets: Lb
      } = bb;
      const {
        t: Qb,
        selectedLanguage: Yb
      } = (0, mb.F)();
      return (0, sb.jsxs)("div", {
        className: "AchievementRow Locked AchievementSecretsRow",
        children: [(0, sb.jsx)(kb.c, {
          className: "AchievementRowIcon",
          scope: Lb[0].scope,
          id: Lb[0].id,
          locked: !0,
          hidden: !0
        }), (0, sb.jsxs)("div", {
          className: "AchievementRowBody",
          children: [(0, sb.jsx)("span", {
            className: "AchievementRowTitle",
            children: 1 === Lb.length ? Qb("achievements:secretCountOne") : Qb("achievements:secretCountMany", {
              count: Lb.length.toLocaleString(Yb.code)
            })
          }), (0, zb.l)(Lb).map((bb => {
            let [Lb, Vb] = bb;
            return (0, sb.jsx)("span", {
              className: "AchievementRowDescription",
              children: 1 === Vb ? Qb("achievements:secretHint", {
                hint: Lb
              }) : Qb("achievements:secretHintShared", {
                hint: Lb,
                count: Vb.toLocaleString(Yb.code)
              })
            }, Lb)
          }))]
        })]
      })
    }
    var Jb = Qb(39688);
    const eb = 6;

    function Kb(bb) {
      var Lb;
      let {
        gameNameWithVariation: Qb,
        inEventPanel: Yb
      } = bb;
      const Vb = function(bb) {
          var Lb;
          return null !== (Lb = rb.e.getAchievementSetsForGame((0, Sb.e)(bb, !0))[0]) && void 0 !== Lb ? Lb : null
        }(Qb),
        Hb = (0, Jb.h)(Vb && {
          achScope: Vb.scope
        }),
        mb = "loaded" === Hb.status ? Hb.response : null;
      return Vb && null !== (null === mb || void 0 === mb ? void 0 : mb.achView) && (0, fb.g)(null !== (Lb = null === mb || void 0 === mb ? void 0 : mb.achReleasedScopes) && void 0 !== Lb ? Lb : fb.e.releasedSets, Vb.scope) ? (0, sb.jsx)(pb, {
        set: Vb,
        response: mb,
        inEventPanel: Yb
      }) : null
    }

    function pb(bb) {
      let {
        set: Lb,
        response: Qb,
        inEventPanel: Vb
      } = bb;
      const {
        t: Sb,
        selectedLanguage: rb
      } = (0, mb.F)(), [Tb, kb] = (0, Yb.useState)(!1), ib = (0, Yb.useMemo)((() => function(bb) {
        var Lb, Qb, Yb, Vb, Hb, Sb, rb, mb;
        return (0, Ab.d)({
          hasRecord: null !== bb,
          releasedScopes: null !== (Lb = null === bb || void 0 === bb ? void 0 : bb.achReleasedScopes) && void 0 !== Lb ? Lb : fb.e.releasedSets,
          scopes: [],
          rewardScopes: [],
          unlocks: null !== (Qb = null === bb || void 0 === bb || null === (Yb = bb.achOwnSet) || void 0 === Yb ? void 0 : Yb.achUnlocks) && void 0 !== Qb ? Qb : {},
          claims: null !== (Vb = null === bb || void 0 === bb || null === (Hb = bb.achOwnSet) || void 0 === Hb ? void 0 : Hb.achClaims) && void 0 !== Vb ? Vb : {},
          counters: null !== (Sb = null === bb || void 0 === bb || null === (rb = bb.achOwnSet) || void 0 === rb ? void 0 : rb.achCounters) && void 0 !== Sb ? Sb : {},
          showcase: null !== (mb = null === bb || void 0 === bb ? void 0 : bb.achView.achShowcase) && void 0 !== mb ? mb : [],
          creatorGames: [],
          creatorSet: null,
          companions: {}
        })
      }(Qb)), [Qb]), ab = (0, zb.m)(ib, Lb), lb = ab.filter((bb => !bb.hidden)), Nb = ab.filter((bb => bb.hidden)), xb = (0, zb.r)(ib, Lb), Jb = {
        claims: null,
        saveShowcase: null,
        rarities: (0, Xb.b)(),
        friends: null
      }, Kb = lb.length > eb || Nb.length > 0;
      return 0 === ab.length ? null : (0, sb.jsx)("section", {
        className: Hb()("GameAchievementsPanel", {
          InEventPanel: Vb
        }),
        children: (0, sb.jsxs)("div", {
          className: "GameAchievementsPanelCard",
          children: [(0, sb.jsxs)("div", {
            className: "GameAchievementsPanelHeader",
            children: [(0, sb.jsxs)("h2", {
              className: "GameAchievementsPanelTitle",
              children: [(0, sb.jsx)(wb.b, {
                name: "trophy"
              }), Sb("achievements:tab")]
            }), null !== Qb && xb.total > 0 && (0, sb.jsx)(Gb.c, {
              value: xb.unlocked,
              target: xb.total,
              compact: !0
            }), null === Qb && xb.total > 0 && (0, sb.jsx)("span", {
              className: "GameAchievementsPanelCount",
              children: Sb("achievements:gameToEarn", {
                count: xb.total.toLocaleString(rb.code)
              })
            })]
          }), (0, sb.jsxs)("div", {
            className: "GameAchievementsPanelList",
            children: [(Tb ? lb : lb.slice(0, eb)).map((bb => (0, sb.jsx)(Pb, {
              view: bb,
              context: Jb
            }, bb.key))), Tb && Nb.length > 0 && (0, sb.jsx)(gb, {
              secrets: Nb
            })]
          }), Kb && (0, sb.jsx)(Fb.ab, {
            className: "GameAchievementsPanelMore SmallTextLight",
            onClick: () => {
              kb(!Tb)
            },
            children: Tb ? Sb("achievements:showLess") : Sb("achievements:showAll", {
              count: ab.length.toLocaleString(rb.code)
            })
          })]
        })
      })
    }
  },
  36931: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      d: () => Yb
    });
    const Yb = 10
  }
};
Object.freeze(modules);
for (const bb in modules) Object.freeze(modules[bb]);