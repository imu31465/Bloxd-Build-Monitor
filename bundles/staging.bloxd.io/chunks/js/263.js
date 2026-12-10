export const id = 263;
export const ids = [260, 263];
export const modules = {
  52854: (ff, tf, If) => {
    If.r(tf), If.d(tf, {
      GameAchievementsPanel: () => Af,
      default: () => Yf
    });
    If(40001);
    var bf = If(77),
      ef = If(1293),
      Lf = If.n(ef),
      nf = If(1273),
      Ef = If(40019),
      af = If(42297),
      df = If(1379),
      sf = If(42284),
      Df = If(1768),
      zf = If(1686),
      uf = If(42309),
      Xf = If(42354),
      of = (If(42374), If(4147)),
      Cf = If(40014),
      wf = If(42334),
      Uf = If(42346),
      Jf = If(42358),
      rf = If(40035),
      Tf = If(1474);

    function Of(ff) {
      let {
        view: tf,
        className: If
      } = ff;
      const {
        t: bf
      } = (0, df.B)(), ef = (0, rf.r)(bf, tf);
      return null !== ef && (0, Tf.jsx)("span", {
        className: Lf()("AchievementProgressNote", If),
        title: bf("achievements:progressLimitDetail"),
        children: ef
      })
    }
    var kf = If(42328);

    function Kf(ff) {
      let {
        view: tf,
        context: If
      } = ff;
      const {
        t: bf,
        selectedLanguage: ef
      } = (0, df.B)(), nf = null === tf.unlockedAt, Ef = (0, rf.h)(bf, tf), af = nf || tf.toClaim ? (0, rf.M)(bf, ef.code, tf.xp) : null, sf = If.rarities.get(tf.key), Df = (0, Uf.j)(bf, ef.code, tf, Date.now()), uf = null === If.claims && tf.scope !== of.bb ? bf("achievements:claimIn", {
        game: (0, rf.u)(bf, tf.scope)
      }) : bf("achievements:toClaimTag");
      return (0, Tf.jsxs)("div", {
        className: Lf()("AchievementRow", (0, wf.g)(tf.difficulty), {
          Locked: nf
        }),
        children: [(0, Tf.jsx)(Cf.e, {
          className: "AchievementRowIcon",
          scope: tf.scope,
          id: tf.id,
          locked: nf,
          hidden: tf.hidden
        }), (0, Tf.jsxs)("div", {
          className: "AchievementRowBody",
          children: [(0, Tf.jsxs)("div", {
            className: "AchievementRowHeading",
            children: [(0, Tf.jsxs)("span", {
              className: "AchievementRowTitle",
              children: [(0, rf.B)(bf, tf), tf.tier && (0, Tf.jsx)("span", {
                className: "AchievementRowTier",
                title: (0, rf.x)(bf, tf.tier),
                children: `${(0,kf.u)(tf.tier.index)}/${(0,kf.u)(tf.tier.count)}`
              })]
            }), null !== af && (0, Tf.jsx)("span", {
              className: "AchievementRowXp",
              children: af
            }), (0, Tf.jsx)(wf.e, {
              difficulty: tf.difficulty
            })]
          }), Ef && (0, Tf.jsx)("span", {
            className: "AchievementRowDescription",
            children: Ef
          }), (0, Tf.jsx)(Of, {
            view: tf
          }), (0, Tf.jsxs)("div", {
            className: "AchievementRowMeta",
            children: [tf.progress && (0, Tf.jsx)(Xf.b, {
              value: tf.progress.value,
              target: tf.progress.target
            }), !nf && (0, Tf.jsx)("span", {
              children: bf("achievements:unlockedOn", {
                date: (0, rf.c)(ef.code, tf.unlockedAt)
              })
            }), tf.toClaim && (0, Tf.jsx)("span", {
              className: "AchievementRowToClaim",
              children: uf
            }), null !== Df && (0, Tf.jsx)("span", {
              children: Df
            }), sf && (0, Tf.jsx)(Jf.d, {
              rarity: sf
            }), null !== tf.companion && (0, Tf.jsxs)("span", {
              className: "AchievementRowCompanion",
              children: [(0, Tf.jsx)(zf.b, {
                name: "user-group"
              }), bf("achievements:earnedWith", {
                name: tf.companion
              })]
            })]
          })]
        })]
      })
    }

    function lf(ff) {
      let {
        secrets: tf
      } = ff;
      const {
        t: If,
        selectedLanguage: bf
      } = (0, df.B)();
      return (0, Tf.jsxs)("div", {
        className: "AchievementRow Locked AchievementSecretsRow",
        children: [(0, Tf.jsx)(Cf.e, {
          className: "AchievementRowIcon",
          scope: tf[0].scope,
          id: tf[0].id,
          locked: !0,
          hidden: !0
        }), (0, Tf.jsxs)("div", {
          className: "AchievementRowBody",
          children: [(0, Tf.jsx)("span", {
            className: "AchievementRowTitle",
            children: 1 === tf.length ? If("achievements:secretCountOne") : If("achievements:secretCountMany", {
              count: tf.length.toLocaleString(bf.code)
            })
          }), (0, kf.k)(tf).map((ff => {
            let [tf, ef] = ff;
            return (0, Tf.jsx)("span", {
              className: "AchievementRowDescription",
              children: 1 === ef ? If("achievements:secretHint", {
                hint: tf
              }) : If("achievements:secretHintShared", {
                hint: tf,
                count: ef.toLocaleString(bf.code)
              })
            }, tf)
          }))]
        })]
      })
    }
    var Bf = If(40050);
    const Qf = 6;

    function Yf(ff) {
      var tf;
      let {
        gameNameWithVariation: If,
        inEventPanel: bf
      } = ff;
      const ef = function(ff) {
          var tf;
          return null !== (tf = Ef.g.getAchievementSetsForGame((0, nf.h)(ff, !0))[0]) && void 0 !== tf ? tf : null
        }(If),
        Lf = (0, Bf.i)(ef && {
          achScope: ef.scope
        }),
        df = "loaded" === Lf.status ? Lf.response : null;
      return ef && null !== (null === df || void 0 === df ? void 0 : df.achView) && (0, af.h)(null !== (tf = null === df || void 0 === df ? void 0 : df.achReleasedScopes) && void 0 !== tf ? tf : af.c.releasedSets, ef.scope) ? (0, Tf.jsx)(Af, {
        set: ef,
        response: df,
        inEventPanel: bf
      }) : null
    }

    function Af(ff) {
      let {
        set: tf,
        response: If,
        inEventPanel: ef
      } = ff;
      const {
        t: nf,
        selectedLanguage: Ef
      } = (0, df.B)(), [of, Cf] = (0, bf.useState)(!1), wf = (0, bf.useMemo)((() => function(ff) {
        var tf, If, bf, ef, Lf, nf, Ef, df;
        return (0, sf.e)({
          hasRecord: null !== ff,
          releasedScopes: null !== (tf = null === ff || void 0 === ff ? void 0 : ff.achReleasedScopes) && void 0 !== tf ? tf : af.c.releasedSets,
          scopes: [],
          rewardScopes: [],
          unlocks: null !== (If = null === ff || void 0 === ff || null === (bf = ff.achOwnSet) || void 0 === bf ? void 0 : bf.achUnlocks) && void 0 !== If ? If : {},
          claims: null !== (ef = null === ff || void 0 === ff || null === (Lf = ff.achOwnSet) || void 0 === Lf ? void 0 : Lf.achClaims) && void 0 !== ef ? ef : {},
          counters: null !== (nf = null === ff || void 0 === ff || null === (Ef = ff.achOwnSet) || void 0 === Ef ? void 0 : Ef.achCounters) && void 0 !== nf ? nf : {},
          showcase: null !== (df = null === ff || void 0 === ff ? void 0 : ff.achView.achShowcase) && void 0 !== df ? df : [],
          creatorGames: [],
          creatorSet: null,
          companions: {}
        })
      }(If)), [If]), Uf = (0, kf.l)(wf, tf), Jf = Uf.filter((ff => !ff.hidden)), rf = Uf.filter((ff => ff.hidden)), Of = (0, kf.s)(wf, tf), Bf = {
        claims: null,
        saveShowcase: null,
        rarities: (0, uf.b)(),
        friends: null
      }, Yf = Jf.length > Qf || rf.length > 0;
      return 0 === Uf.length ? null : (0, Tf.jsx)("section", {
        className: Lf()("GameAchievementsPanel", {
          InEventPanel: ef
        }),
        children: (0, Tf.jsxs)("div", {
          className: "GameAchievementsPanelCard",
          children: [(0, Tf.jsxs)("div", {
            className: "GameAchievementsPanelHeader",
            children: [(0, Tf.jsxs)("h2", {
              className: "GameAchievementsPanelTitle",
              children: [(0, Tf.jsx)(zf.b, {
                name: "trophy"
              }), nf("achievements:tab")]
            }), null !== If && Of.total > 0 && (0, Tf.jsx)(Xf.b, {
              value: Of.unlocked,
              target: Of.total,
              compact: !0
            }), null === If && Of.total > 0 && (0, Tf.jsx)("span", {
              className: "GameAchievementsPanelCount",
              children: nf("achievements:gameToEarn", {
                count: Of.total.toLocaleString(Ef.code)
              })
            })]
          }), (0, Tf.jsxs)("div", {
            className: "GameAchievementsPanelList",
            children: [(of ? Jf : Jf.slice(0, Qf)).map((ff => (0, Tf.jsx)(Kf, {
              view: ff,
              context: Bf
            }, ff.key))), of && rf.length > 0 && (0, Tf.jsx)(lf, {
              secrets: rf
            })]
          }), Yf && (0, Tf.jsx)(Df.db, {
            className: "GameAchievementsPanelMore SmallTextLight",
            onClick: () => {
              Cf(!of)
            },
            children: of ? nf("achievements:showLess") : nf("achievements:showAll", {
              count: Uf.length.toLocaleString(Ef.code)
            })
          })]
        })
      })
    }
  },
  37492: (ff, tf, If) => {
    If.d(tf, {
      e: () => bf
    });
    const bf = 10
  }
};
Object.freeze(modules);
for (const ff in modules) Object.freeze(modules[ff]);