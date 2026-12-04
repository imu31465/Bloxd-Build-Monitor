export const id = 253;
export const ids = [250, 253];
export const modules = {
  53854: (FF, cF, IF) => {
    IF.r(cF), IF.d(cF, {
      GameAchievementsPanel: () => CF,
      default: () => LF
    });
    IF(39227);
    var KF = IF(83),
      sF = IF(1294),
      AF = IF.n(sF),
      uF = IF(1277),
      iF = IF(39247),
      bF = IF(44316),
      oF = IF(1393),
      rF = IF(44305),
      GF = IF(1714),
      kF = IF(1625),
      QF = IF(44323),
      YF = IF(44372),
      zF = (IF(44392), IF(39237)),
      BF = IF(44353),
      JF = IF(44362),
      SF = IF(44378),
      VF = IF(44383),
      tF = IF(39262),
      RF = IF(44340),
      pF = IF(1490);

    function fF(FF) {
      let {
        view: cF,
        context: IF
      } = FF;
      const {
        t: KF,
        selectedLanguage: sF
      } = (0, oF.F)(), uF = null === cF.unlockedAt, iF = (0, tF.g)(KF, cF), bF = uF || cF.toClaim ? (0, tF.H)(KF, sF.code, cF.xp) : null, rF = IF.rarities.get(cF.key), GF = (0, JF.k)(KF, sF.code, cF, Date.now());
      return (0, pF.jsxs)("div", {
        className: AF()("AchievementRow", (0, BF.g)(cF.difficulty), {
          Locked: uF
        }),
        children: [(0, pF.jsx)(zF.d, {
          className: "AchievementRowIcon",
          scope: cF.scope,
          id: cF.id,
          locked: uF,
          hidden: cF.hidden
        }), (0, pF.jsxs)("div", {
          className: "AchievementRowBody",
          children: [(0, pF.jsxs)("div", {
            className: "AchievementRowHeading",
            children: [(0, pF.jsxs)("span", {
              className: "AchievementRowTitle",
              children: [(0, tF.B)(KF, cF), cF.tier && (0, pF.jsx)("span", {
                className: "AchievementRowTier",
                title: (0, tF.x)(KF, cF.tier),
                children: `${(0,RF.u)(cF.tier.index)}/${(0,RF.u)(cF.tier.count)}`
              })]
            }), null !== bF && (0, pF.jsx)("span", {
              className: "AchievementRowXp",
              children: bF
            }), (0, pF.jsx)(BF.d, {
              difficulty: cF.difficulty
            })]
          }), iF && (0, pF.jsx)("span", {
            className: "AchievementRowDescription",
            children: iF
          }), (0, pF.jsx)(VF.b, {
            view: cF
          }), (0, pF.jsxs)("div", {
            className: "AchievementRowMeta",
            children: [cF.progress && (0, pF.jsx)(YF.b, {
              value: cF.progress.value,
              target: cF.progress.target
            }), !uF && (0, pF.jsx)("span", {
              children: KF("achievements:unlockedOn", {
                date: (0, tF.c)(sF.code, cF.unlockedAt)
              })
            }), cF.toClaim && (0, pF.jsx)("span", {
              className: "AchievementRowToClaim",
              children: KF("achievements:toClaimTag")
            }), null !== GF && (0, pF.jsx)("span", {
              children: GF
            }), rF && (0, pF.jsx)(SF.c, {
              rarity: rF
            }), null !== cF.companion && (0, pF.jsxs)("span", {
              className: "AchievementRowCompanion",
              children: [(0, pF.jsx)(kF.b, {
                name: "user-group"
              }), KF("achievements:earnedWith", {
                name: cF.companion
              })]
            })]
          })]
        })]
      })
    }

    function MF(FF) {
      let {
        secrets: cF
      } = FF;
      const {
        t: IF,
        selectedLanguage: KF
      } = (0, oF.F)();
      return (0, pF.jsxs)("div", {
        className: "AchievementRow Locked AchievementSecretsRow",
        children: [(0, pF.jsx)(zF.d, {
          className: "AchievementRowIcon",
          scope: cF[0].scope,
          id: cF[0].id,
          locked: !0,
          hidden: !0
        }), (0, pF.jsxs)("div", {
          className: "AchievementRowBody",
          children: [(0, pF.jsx)("span", {
            className: "AchievementRowTitle",
            children: 1 === cF.length ? IF("achievements:secretCountOne") : IF("achievements:secretCountMany", {
              count: cF.length.toLocaleString(KF.code)
            })
          }), (0, RF.j)(cF).map((FF => {
            let [cF, sF] = FF;
            return (0, pF.jsx)("span", {
              className: "AchievementRowDescription",
              children: 1 === sF ? IF("achievements:secretHint", {
                hint: cF
              }) : IF("achievements:secretHintShared", {
                hint: cF,
                count: sF.toLocaleString(KF.code)
              })
            }, cF)
          }))]
        })]
      })
    }
    var eF = IF(39278);
    const DF = 6;

    function LF(FF) {
      var cF;
      let {
        gameNameWithVariation: IF,
        inEventPanel: KF
      } = FF;
      const sF = function(FF) {
          var cF;
          return null !== (cF = iF.e.getAchievementSetsForGame((0, uF.i)(FF, !0))[0]) && void 0 !== cF ? cF : null
        }(IF),
        AF = (0, eF.k)(sF && {
          achScope: sF.scope
        }),
        oF = "loaded" === AF.status ? AF.response : null;
      return sF && null !== (null === oF || void 0 === oF ? void 0 : oF.achView) && (0, bF.m)(null !== (cF = null === oF || void 0 === oF ? void 0 : oF.achReleasedScopes) && void 0 !== cF ? cF : bF.e.releasedSets, sF.scope) ? (0, pF.jsx)(CF, {
        set: sF,
        response: oF,
        inEventPanel: KF
      }) : null
    }

    function CF(FF) {
      let {
        set: cF,
        response: IF,
        inEventPanel: sF
      } = FF;
      const {
        t: uF,
        selectedLanguage: iF
      } = (0, oF.F)(), [zF, BF] = (0, KF.useState)(!1), JF = (0, KF.useMemo)((() => function(FF) {
        var cF, IF, KF, sF, AF, uF, iF, oF;
        return (0, rF.b)({
          hasRecord: null !== FF,
          releasedScopes: null !== (cF = null === FF || void 0 === FF ? void 0 : FF.achReleasedScopes) && void 0 !== cF ? cF : bF.e.releasedSets,
          scopes: [],
          rewardScopes: [],
          unlocks: null !== (IF = null === FF || void 0 === FF || null === (KF = FF.achOwnSet) || void 0 === KF ? void 0 : KF.achUnlocks) && void 0 !== IF ? IF : {},
          claims: null !== (sF = null === FF || void 0 === FF || null === (AF = FF.achOwnSet) || void 0 === AF ? void 0 : AF.achClaims) && void 0 !== sF ? sF : {},
          counters: null !== (uF = null === FF || void 0 === FF || null === (iF = FF.achOwnSet) || void 0 === iF ? void 0 : iF.achCounters) && void 0 !== uF ? uF : {},
          showcase: null !== (oF = null === FF || void 0 === FF ? void 0 : FF.achView.achShowcase) && void 0 !== oF ? oF : [],
          creatorGames: [],
          creatorSet: null,
          companions: {}
        })
      }(IF)), [IF]), SF = (0, RF.n)(JF, cF), VF = SF.filter((FF => !FF.hidden)), tF = SF.filter((FF => FF.hidden)), eF = (0, RF.r)(JF, cF), LF = {
        claims: null,
        saveShowcase: null,
        rarities: (0, QF.e)(),
        friends: null
      }, CF = VF.length > DF || tF.length > 0;
      return 0 === SF.length ? null : (0, pF.jsx)("section", {
        className: AF()("GameAchievementsPanel", {
          InEventPanel: sF
        }),
        children: (0, pF.jsxs)("div", {
          className: "GameAchievementsPanelCard",
          children: [(0, pF.jsxs)("div", {
            className: "GameAchievementsPanelHeader",
            children: [(0, pF.jsxs)("h2", {
              className: "GameAchievementsPanelTitle",
              children: [(0, pF.jsx)(kF.b, {
                name: "trophy"
              }), uF("achievements:tab")]
            }), null !== IF && eF.total > 0 && (0, pF.jsx)(YF.b, {
              value: eF.unlocked,
              target: eF.total,
              compact: !0
            }), null === IF && eF.total > 0 && (0, pF.jsx)("span", {
              className: "GameAchievementsPanelCount",
              children: uF("achievements:gameToEarn", {
                count: eF.total.toLocaleString(iF.code)
              })
            })]
          }), (0, pF.jsxs)("div", {
            className: "GameAchievementsPanelList",
            children: [(zF ? VF : VF.slice(0, DF)).map((FF => (0, pF.jsx)(fF, {
              view: FF,
              context: LF
            }, FF.key))), zF && tF.length > 0 && (0, pF.jsx)(MF, {
              secrets: tF
            })]
          }), CF && (0, pF.jsx)(GF.T, {
            className: "GameAchievementsPanelMore SmallTextLight",
            onClick: () => {
              BF(!zF)
            },
            children: zF ? uF("achievements:showLess") : uF("achievements:showAll", {
              count: SF.length.toLocaleString(iF.code)
            })
          })]
        })
      })
    }
  },
  36578: (FF, cF, IF) => {
    IF.d(cF, {
      b: () => KF
    });
    const KF = 10
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);