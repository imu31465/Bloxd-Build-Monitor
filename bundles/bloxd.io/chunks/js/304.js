export const id = 304;
export const ids = [302, 304];
export const modules = {
  44525: (UU, jU, eU) => {
    eU.r(jU), eU.d(jU, {
      GameAchievementsPanel: () => BU,
      default: () => EU
    });
    eU(42035);
    var nU = eU(70),
      FU = eU(1406),
      OU = eU.n(FU),
      pU = eU(1383),
      KU = eU(38894),
      TU = eU(44545),
      wU = eU(1527),
      qU = eU(44533),
      uU = eU(1621),
      AU = eU(1979),
      lU = eU(1899),
      JU = eU(44558),
      WU = eU(44582),
      aU = (eU(44589), eU(4538)),
      zU = eU(38888),
      fU = eU(44594),
      tU = eU(44596),
      HU = eU(44614),
      DU = eU(42045),
      RU = eU(1435);

    function LU(UU) {
      let {
        view: jU,
        className: eU
      } = UU;
      const {
        t: nU
      } = (0, wU.P)(), FU = (0, DU.n)(nU, jU);
      return null !== FU && (0, RU.jsx)("span", {
        className: OU()("AchievementProgressNote", eU),
        title: nU("achievements:progressLimitDetail"),
        children: FU
      })
    }
    var SU = eU(44606);

    function cU(UU) {
      let {
        view: jU,
        context: eU
      } = UU;
      const {
        t: nU,
        selectedLanguage: FU
      } = (0, wU.P)(), pU = null === jU.unlockedAt, KU = (0, DU.h)(nU, jU), TU = pU || jU.toClaim ? (0, DU.O)(nU, FU.code, jU.xp) : null, qU = eU.rarities.get(jU.key), AU = (0, tU.k)(nU, FU.code, jU, Date.now()), JU = null === eU.claims && jU.scope !== aU.nb ? nU("achievements:claimIn", {
        game: (0, DU.t)(nU, jU.scope)
      }) : nU("achievements:toClaimTag");
      return (0, RU.jsxs)(uU.c, {
        level: 2,
        surface: pU ? "panel" : "card",
        className: OU()("AchievementRow", (0, fU.d)(jU.difficulty), {
          Locked: pU
        }),
        children: [(0, RU.jsx)(zU.c, {
          className: "AchievementRowIcon",
          scope: jU.scope,
          id: jU.id,
          locked: pU,
          hidden: jU.hidden
        }), (0, RU.jsxs)("div", {
          className: "AchievementRowBody",
          children: [(0, RU.jsxs)("div", {
            className: "AchievementRowHeading",
            children: [(0, RU.jsxs)("span", {
              className: "AchievementRowTitle",
              children: [(0, DU.B)(nU, jU), jU.tier && (0, RU.jsx)("span", {
                className: "AchievementRowTier",
                title: (0, DU.w)(nU, jU.tier),
                children: `${(0,SU.u)(jU.tier.index)}/${(0,SU.u)(jU.tier.count)}`
              })]
            }), null !== TU && (0, RU.jsx)("span", {
              className: "AchievementRowXp",
              children: TU
            }), (0, RU.jsx)(fU.b, {
              difficulty: jU.difficulty
            })]
          }), KU && (0, RU.jsx)("span", {
            className: "AchievementRowDescription",
            children: KU
          }), (0, RU.jsx)(LU, {
            view: jU
          }), (0, RU.jsxs)("div", {
            className: "AchievementRowMeta",
            children: [jU.progress && (0, RU.jsx)(WU.e, {
              value: jU.progress.value,
              target: jU.progress.target
            }), !pU && (0, RU.jsx)("span", {
              children: nU("achievements:unlockedOn", {
                date: (0, DU.b)(FU.code, jU.unlockedAt)
              })
            }), jU.toClaim && (0, RU.jsx)("span", {
              className: "AchievementRowToClaim",
              children: JU
            }), null !== AU && (0, RU.jsx)("span", {
              children: AU
            }), qU && (0, RU.jsx)(HU.e, {
              rarity: qU
            }), null !== jU.companion && (0, RU.jsxs)("span", {
              className: "AchievementRowCompanion",
              children: [(0, RU.jsx)(lU.c, {
                name: "user-group"
              }), nU("achievements:earnedWith", {
                name: jU.companion
              })]
            })]
          })]
        })]
      })
    }

    function NU(UU) {
      let {
        secrets: jU
      } = UU;
      const {
        t: eU,
        selectedLanguage: nU
      } = (0, wU.P)();
      return (0, RU.jsxs)(uU.c, {
        level: 2,
        surface: "panel",
        className: "AchievementRow Locked AchievementSecretsRow",
        children: [(0, RU.jsx)(zU.c, {
          className: "AchievementRowIcon",
          scope: jU[0].scope,
          id: jU[0].id,
          locked: !0,
          hidden: !0
        }), (0, RU.jsxs)("div", {
          className: "AchievementRowBody",
          children: [(0, RU.jsx)("span", {
            className: "AchievementRowTitle",
            children: 1 === jU.length ? eU("achievements:secretCountOne") : eU("achievements:secretCountMany", {
              count: jU.length.toLocaleString(nU.code)
            })
          }), (0, SU.l)(jU).map((UU => {
            let [jU, FU] = UU;
            return (0, RU.jsx)("span", {
              className: "AchievementRowDescription",
              children: 1 === FU ? eU("achievements:secretHint", {
                hint: jU
              }) : eU("achievements:secretHintShared", {
                hint: jU,
                count: FU.toLocaleString(nU.code)
              })
            }, jU)
          }))]
        })]
      })
    }
    var XU = eU(42059);
    const oU = 6;

    function EU(UU) {
      var jU;
      let {
        gameNameWithVariation: eU,
        inEventPanel: nU
      } = UU;
      const FU = function(UU) {
          var jU;
          return null !== (jU = KU.h.getAchievementSetsForGame((0, pU.h)(UU, !0))[0]) && void 0 !== jU ? jU : null
        }(eU),
        OU = (0, XU.g)(FU && {
          achScope: FU.scope
        }),
        wU = "loaded" === OU.status ? OU.response : null;
      return FU && null !== (null === wU || void 0 === wU ? void 0 : wU.achView) && (0, TU.k)(null !== (jU = null === wU || void 0 === wU ? void 0 : wU.achReleasedScopes) && void 0 !== jU ? jU : TU.c.releasedSets, FU.scope) ? (0, RU.jsx)(BU, {
        set: FU,
        response: wU,
        inEventPanel: nU
      }) : null
    }

    function BU(UU) {
      let {
        set: jU,
        response: eU,
        inEventPanel: FU
      } = UU;
      const {
        t: pU,
        selectedLanguage: KU
      } = (0, wU.P)(), [aU, zU] = (0, nU.useState)(!1), fU = (0, nU.useMemo)((() => function(UU) {
        var jU, eU, nU, FU, OU, pU, KU, wU;
        return (0, qU.e)({
          hasRecord: null !== UU,
          releasedScopes: null !== (jU = null === UU || void 0 === UU ? void 0 : UU.achReleasedScopes) && void 0 !== jU ? jU : TU.c.releasedSets,
          scopes: [],
          rewardScopes: [],
          unlocks: null !== (eU = null === UU || void 0 === UU || null === (nU = UU.achOwnSet) || void 0 === nU ? void 0 : nU.achUnlocks) && void 0 !== eU ? eU : {},
          claims: null !== (FU = null === UU || void 0 === UU || null === (OU = UU.achOwnSet) || void 0 === OU ? void 0 : OU.achClaims) && void 0 !== FU ? FU : {},
          counters: null !== (pU = null === UU || void 0 === UU || null === (KU = UU.achOwnSet) || void 0 === KU ? void 0 : KU.achCounters) && void 0 !== pU ? pU : {},
          showcase: null !== (wU = null === UU || void 0 === UU ? void 0 : UU.achView.achShowcase) && void 0 !== wU ? wU : [],
          creatorGames: [],
          creatorSet: null,
          companions: {}
        })
      }(eU)), [eU]), tU = (0, SU.m)(fU, jU), HU = tU.filter((UU => !UU.hidden)), DU = tU.filter((UU => UU.hidden)), LU = (0, SU.t)(fU, jU), XU = {
        claims: null,
        saveShowcase: null,
        rarities: (0, JU.d)(),
        friends: null
      }, EU = HU.length > oU || DU.length > 0;
      return 0 === tU.length ? null : (0, RU.jsx)("section", {
        className: OU()("GameAchievementsPanel", {
          InEventPanel: FU
        }),
        children: (0, RU.jsxs)(uU.c, {
          level: 3,
          size: "medium",
          surface: "panel",
          className: "GameAchievementsPanelCard",
          children: [(0, RU.jsxs)("div", {
            className: "GameAchievementsPanelHeader",
            children: [(0, RU.jsxs)("h2", {
              className: "GameAchievementsPanelTitle",
              children: [(0, RU.jsx)(lU.c, {
                name: "trophy"
              }), pU("achievements:tab")]
            }), null !== eU && LU.total > 0 && (0, RU.jsx)(WU.e, {
              value: LU.unlocked,
              target: LU.total,
              compact: !0
            }), null === eU && LU.total > 0 && (0, RU.jsx)("span", {
              className: "GameAchievementsPanelCount",
              children: pU("achievements:gameToEarn", {
                count: LU.total.toLocaleString(KU.code)
              })
            })]
          }), (0, RU.jsxs)("div", {
            className: "GameAchievementsPanelList",
            children: [(aU ? HU : HU.slice(0, oU)).map((UU => (0, RU.jsx)(cU, {
              view: UU,
              context: XU
            }, UU.key))), aU && DU.length > 0 && (0, RU.jsx)(NU, {
              secrets: DU
            })]
          }), EU && (0, RU.jsx)(AU.Z, {
            className: "GameAchievementsPanelMore SmallTextLight",
            onClick: () => {
              zU(!aU)
            },
            children: aU ? pU("achievements:showLess") : pU("achievements:showAll", {
              count: tU.length.toLocaleString(KU.code)
            })
          })]
        })
      })
    }
  },
  39538: (UU, jU, eU) => {
    eU.d(jU, {
      d: () => nU
    });
    const nU = 10
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);