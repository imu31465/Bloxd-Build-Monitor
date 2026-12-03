export const id = 253;
export const ids = [250, 253];
export const modules = {
  54271: (UU, uU, FU) => {
    FU.r(uU), FU.d(uU, {
      GameAchievementsPanel: () => yU,
      default: () => EU
    });
    FU(39516);
    var tU = FU(55),
      aU = FU(1331),
      gU = FU.n(aU),
      pU = FU(1314),
      nU = FU(39564),
      NU = FU(44718),
      dU = FU(1424),
      AU = FU(44710),
      oU = FU(1796),
      WU = FU(1712),
      KU = FU(44732),
      xU = FU(44768),
      LU = (FU(44783), FU(39533)),
      eU = FU(44756),
      bU = FU(44771),
      qU = FU(44773),
      CU = FU(39573),
      vU = FU(44751),
      iU = FU(1548);

    function sU(UU) {
      let {
        view: uU,
        context: FU
      } = UU;
      const {
        t: tU,
        selectedLanguage: aU
      } = (0, dU.C)(), pU = null === uU.unlockedAt, nU = (0, CU.f)(tU, uU), NU = pU || uU.toClaim ? (0, CU.E)(tU, aU.code, uU.xp) : null, AU = FU.rarities.get(uU.key);
      return (0, iU.jsxs)("div", {
        className: gU()("AchievementRow", (0, eU.g)(uU.difficulty), {
          Locked: pU
        }),
        children: [(0, iU.jsx)(LU.c, {
          className: "AchievementRowIcon",
          scope: uU.scope,
          id: uU.id,
          locked: pU,
          hidden: uU.hidden
        }), (0, iU.jsxs)("div", {
          className: "AchievementRowBody",
          children: [(0, iU.jsxs)("div", {
            className: "AchievementRowHeading",
            children: [(0, iU.jsxs)("span", {
              className: "AchievementRowTitle",
              children: [(0, CU.q)(tU, uU), uU.tier && (0, iU.jsx)("span", {
                className: "AchievementRowTier",
                title: (0, CU.n)(tU, uU.tier),
                children: `${(0,vU.z)(uU.tier.index)}/${(0,vU.z)(uU.tier.count)}`
              })]
            }), null !== NU && (0, iU.jsx)("span", {
              className: "AchievementRowXp",
              children: NU
            }), (0, iU.jsx)(eU.d, {
              difficulty: uU.difficulty
            })]
          }), nU && (0, iU.jsx)("span", {
            className: "AchievementRowDescription",
            children: nU
          }), (0, iU.jsx)(qU.d, {
            view: uU
          }), (0, iU.jsxs)("div", {
            className: "AchievementRowMeta",
            children: [uU.progress && (0, iU.jsx)(xU.c, {
              value: uU.progress.value,
              target: uU.progress.target
            }), !pU && (0, iU.jsx)("span", {
              children: tU("achievements:unlockedOn", {
                date: (0, CU.e)(aU.code, uU.unlockedAt)
              })
            }), uU.toClaim && (0, iU.jsx)("span", {
              className: "AchievementRowToClaim",
              children: tU("achievements:toClaimTag")
            }), AU && (0, iU.jsx)(bU.b, {
              rarity: AU
            }), null !== uU.companion && (0, iU.jsxs)("span", {
              className: "AchievementRowCompanion",
              children: [(0, iU.jsx)(WU.c, {
                name: "user-group"
              }), tU("achievements:earnedWith", {
                name: uU.companion
              })]
            })]
          })]
        })]
      })
    }

    function GU(UU) {
      let {
        secrets: uU
      } = UU;
      const {
        t: FU,
        selectedLanguage: tU
      } = (0, dU.C)();
      return (0, iU.jsxs)("div", {
        className: "AchievementRow Locked AchievementSecretsRow",
        children: [(0, iU.jsx)(LU.c, {
          className: "AchievementRowIcon",
          scope: uU[0].scope,
          id: uU[0].id,
          locked: !0,
          hidden: !0
        }), (0, iU.jsxs)("div", {
          className: "AchievementRowBody",
          children: [(0, iU.jsx)("span", {
            className: "AchievementRowTitle",
            children: 1 === uU.length ? FU("achievements:secretCountOne") : FU("achievements:secretCountMany", {
              count: uU.length.toLocaleString(tU.code)
            })
          }), (0, vU.m)(uU).map((UU => {
            let [uU, aU] = UU;
            return (0, iU.jsx)("span", {
              className: "AchievementRowDescription",
              children: 1 === aU ? FU("achievements:secretHint", {
                hint: uU
              }) : FU("achievements:secretHintShared", {
                hint: uU,
                count: aU.toLocaleString(tU.code)
              })
            }, uU)
          }))]
        })]
      })
    }
    var PU = FU(39595);
    const hU = 6;

    function EU(UU) {
      var uU;
      let {
        gameNameWithVariation: FU,
        inEventPanel: tU
      } = UU;
      const aU = function(UU) {
          var uU;
          return null !== (uU = nU.h.getAchievementSetsForGame((0, pU.f)(UU, !0))[0]) && void 0 !== uU ? uU : null
        }(FU),
        gU = (0, PU.h)(aU && {
          achScope: aU.scope
        }),
        dU = "loaded" === gU.status ? gU.response : null;
      return aU && null !== (null === dU || void 0 === dU ? void 0 : dU.achView) && (0, NU.j)(null !== (uU = null === dU || void 0 === dU ? void 0 : dU.achReleasedScopes) && void 0 !== uU ? uU : NU.b.releasedSets, aU.scope) ? (0, iU.jsx)(yU, {
        set: aU,
        response: dU,
        inEventPanel: tU
      }) : null
    }

    function yU(UU) {
      let {
        set: uU,
        response: FU,
        inEventPanel: aU
      } = UU;
      const {
        t: pU,
        selectedLanguage: nU
      } = (0, dU.C)(), [LU, eU] = (0, tU.useState)(!1), bU = (0, tU.useMemo)((() => function(UU) {
        var uU, FU, tU, aU, gU, pU, nU, dU;
        return (0, AU.d)({
          hasRecord: null !== UU,
          releasedScopes: null !== (uU = null === UU || void 0 === UU ? void 0 : UU.achReleasedScopes) && void 0 !== uU ? uU : NU.b.releasedSets,
          scopes: [],
          rewardScopes: [],
          unlocks: null !== (FU = null === UU || void 0 === UU || null === (tU = UU.achOwnSet) || void 0 === tU ? void 0 : tU.achUnlocks) && void 0 !== FU ? FU : {},
          claims: null !== (aU = null === UU || void 0 === UU || null === (gU = UU.achOwnSet) || void 0 === gU ? void 0 : gU.achClaims) && void 0 !== aU ? aU : {},
          counters: null !== (pU = null === UU || void 0 === UU || null === (nU = UU.achOwnSet) || void 0 === nU ? void 0 : nU.achCounters) && void 0 !== pU ? pU : {},
          showcase: null !== (dU = null === UU || void 0 === UU ? void 0 : UU.achView.achShowcase) && void 0 !== dU ? dU : [],
          creatorGames: [],
          creatorSet: null,
          companions: {}
        })
      }(FU)), [FU]), qU = (0, vU.q)(bU, uU), CU = qU.filter((UU => !UU.hidden)), PU = qU.filter((UU => UU.hidden)), EU = (0, vU.x)(bU, uU), yU = {
        claims: null,
        saveShowcase: null,
        rarities: (0, KU.d)(),
        friends: null
      }, cU = CU.length > hU || PU.length > 0;
      return (0, iU.jsx)("section", {
        className: gU()("GameAchievementsPanel", {
          InEventPanel: aU
        }),
        children: (0, iU.jsxs)("div", {
          className: "GameAchievementsPanelCard",
          children: [(0, iU.jsxs)("div", {
            className: "GameAchievementsPanelHeader",
            children: [(0, iU.jsxs)("h2", {
              className: "GameAchievementsPanelTitle",
              children: [(0, iU.jsx)(WU.c, {
                name: "trophy"
              }), pU("achievements:tab")]
            }), null !== FU && (0, iU.jsx)(xU.c, {
              value: EU.unlocked,
              target: EU.total,
              compact: !0
            }), null === FU && (0, iU.jsx)("span", {
              className: "GameAchievementsPanelCount",
              children: pU("achievements:gameToEarn", {
                count: EU.total.toLocaleString(nU.code)
              })
            })]
          }), (0, iU.jsxs)("div", {
            className: "GameAchievementsPanelList",
            children: [(LU ? CU : CU.slice(0, hU)).map((UU => (0, iU.jsx)(sU, {
              view: UU,
              context: yU
            }, UU.key))), LU && PU.length > 0 && (0, iU.jsx)(GU, {
              secrets: PU
            })]
          }), cU && (0, iU.jsx)(oU.bb, {
            className: "GameAchievementsPanelMore SmallTextLight",
            onClick: () => {
              eU(!LU)
            },
            children: LU ? pU("achievements:showLess") : pU("achievements:showAll", {
              count: qU.length.toLocaleString(nU.code)
            })
          })]
        })
      })
    }
  },
  36838: (UU, uU, FU) => {
    FU.d(uU, {
      c: () => tU
    });
    const tU = 10
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);