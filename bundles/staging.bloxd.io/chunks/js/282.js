export const id = 282;
export const ids = [279, 282];
export const modules = {
  54022: (OO, yO, EO) => {
    EO.r(yO), EO.d(yO, {
      GameAchievementsPanel: () => jO,
      default: () => mO
    });
    EO(40928);
    var kO = EO(58),
      LO = EO(1230),
      zO = EO.n(LO),
      nO = EO(1213),
      dO = EO(40942),
      BO = EO(43261),
      HO = EO(1358),
      QO = EO(43247),
      hO = EO(1431),
      VO = EO(1768),
      tO = EO(1674),
      gO = EO(43279),
      wO = EO(43330),
      bO = (EO(43346), EO(4230)),
      DO = EO(40940),
      UO = EO(43301),
      RO = EO(43321),
      KO = EO(43339),
      cO = EO(40957),
      FO = EO(1265);

    function fO(OO) {
      let {
        view: yO,
        className: EO
      } = OO;
      const {
        t: kO
      } = (0, HO.B)(), LO = (0, cO.r)(kO, yO);
      return null !== LO && (0, FO.jsx)("span", {
        className: zO()("AchievementProgressNote", EO),
        title: kO("achievements:progressLimitDetail"),
        children: LO
      })
    }
    var GO = EO(43291);

    function ZO(OO) {
      let {
        view: yO,
        context: EO
      } = OO;
      const {
        t: kO,
        selectedLanguage: LO
      } = (0, HO.B)(), nO = null === yO.unlockedAt, dO = (0, cO.l)(kO, yO), BO = nO || yO.toClaim ? (0, cO.V)(kO, LO.code, yO.xp) : null, QO = EO.rarities.get(yO.key), VO = (0, RO.m)(kO, LO.code, yO, Date.now()), gO = null === EO.claims && yO.scope !== bO.ib ? kO("achievements:claimIn", {
        game: (0, cO.x)(kO, yO.scope)
      }) : kO("achievements:toClaimTag");
      return (0, FO.jsxs)(hO.b, {
        level: 2,
        surface: nO ? "panel" : "card",
        className: zO()("AchievementRow", (0, UO.i)(yO.difficulty), {
          Locked: nO
        }),
        children: [(0, FO.jsx)(DO.d, {
          className: "AchievementRowIcon",
          scope: yO.scope,
          id: yO.id,
          locked: nO,
          hidden: yO.hidden
        }), (0, FO.jsxs)("div", {
          className: "AchievementRowBody",
          children: [(0, FO.jsxs)("div", {
            className: "AchievementRowHeading",
            children: [(0, FO.jsxs)("span", {
              className: "AchievementRowTitle",
              children: [(0, cO.J)(kO, yO), yO.tier && (0, FO.jsx)("span", {
                className: "AchievementRowTier",
                title: (0, cO.B)(kO, yO.tier),
                children: `${(0,GO.y)(yO.tier.index)}/${(0,GO.y)(yO.tier.count)}`
              })]
            }), null !== BO && (0, FO.jsx)("span", {
              className: "AchievementRowXp",
              children: BO
            }), (0, FO.jsx)(UO.e, {
              difficulty: yO.difficulty
            })]
          }), dO && (0, FO.jsx)("span", {
            className: "AchievementRowDescription",
            children: dO
          }), (0, FO.jsx)(fO, {
            view: yO
          }), (0, FO.jsxs)("div", {
            className: "AchievementRowMeta",
            children: [yO.progress && (0, FO.jsx)(wO.b, {
              value: yO.progress.value,
              target: yO.progress.target
            }), !nO && (0, FO.jsx)("span", {
              children: kO("achievements:unlockedOn", {
                date: (0, cO.d)(LO.code, yO.unlockedAt)
              })
            }), yO.toClaim && (0, FO.jsx)("span", {
              className: "AchievementRowToClaim",
              children: gO
            }), null !== VO && (0, FO.jsx)("span", {
              children: VO
            }), QO && (0, FO.jsx)(KO.b, {
              rarity: QO
            }), null !== yO.companion && (0, FO.jsxs)("span", {
              className: "AchievementRowCompanion",
              children: [(0, FO.jsx)(tO.c, {
                name: "user-group"
              }), kO("achievements:earnedWith", {
                name: yO.companion
              })]
            })]
          })]
        })]
      })
    }

    function vO(OO) {
      let {
        secrets: yO
      } = OO;
      const {
        t: EO,
        selectedLanguage: kO
      } = (0, HO.B)();
      return (0, FO.jsxs)(hO.b, {
        level: 2,
        surface: "panel",
        className: "AchievementRow Locked AchievementSecretsRow",
        children: [(0, FO.jsx)(DO.d, {
          className: "AchievementRowIcon",
          scope: yO[0].scope,
          id: yO[0].id,
          locked: !0,
          hidden: !0
        }), (0, FO.jsxs)("div", {
          className: "AchievementRowBody",
          children: [(0, FO.jsx)("span", {
            className: "AchievementRowTitle",
            children: 1 === yO.length ? EO("achievements:secretCountOne") : EO("achievements:secretCountMany", {
              count: yO.length.toLocaleString(kO.code)
            })
          }), (0, GO.n)(yO).map((OO => {
            let [yO, LO] = OO;
            return (0, FO.jsx)("span", {
              className: "AchievementRowDescription",
              children: 1 === LO ? EO("achievements:secretHint", {
                hint: yO
              }) : EO("achievements:secretHintShared", {
                hint: yO,
                count: LO.toLocaleString(kO.code)
              })
            }, yO)
          }))]
        })]
      })
    }
    var JO = EO(40967);
    const pO = 6;

    function mO(OO) {
      var yO;
      let {
        gameNameWithVariation: EO,
        inEventPanel: kO
      } = OO;
      const LO = function(OO) {
          var yO;
          return null !== (yO = dO.f.getAchievementSetsForGame((0, nO.f)(OO, !0))[0]) && void 0 !== yO ? yO : null
        }(EO),
        zO = (0, JO.f)(LO && {
          achScope: LO.scope
        }),
        HO = "loaded" === zO.status ? zO.response : null;
      return LO && null !== (null === HO || void 0 === HO ? void 0 : HO.achView) && (0, BO.i)(null !== (yO = null === HO || void 0 === HO ? void 0 : HO.achReleasedScopes) && void 0 !== yO ? yO : BO.e.releasedSets, LO.scope) ? (0, FO.jsx)(jO, {
        set: LO,
        response: HO,
        inEventPanel: kO
      }) : null
    }

    function jO(OO) {
      let {
        set: yO,
        response: EO,
        inEventPanel: LO
      } = OO;
      const {
        t: nO,
        selectedLanguage: dO
      } = (0, HO.B)(), [bO, DO] = (0, kO.useState)(!1), UO = (0, kO.useMemo)((() => function(OO) {
        var yO, EO, kO, LO, zO, nO, dO, HO;
        return (0, QO.e)({
          hasRecord: null !== OO,
          releasedScopes: null !== (yO = null === OO || void 0 === OO ? void 0 : OO.achReleasedScopes) && void 0 !== yO ? yO : BO.e.releasedSets,
          scopes: [],
          rewardScopes: [],
          unlocks: null !== (EO = null === OO || void 0 === OO || null === (kO = OO.achOwnSet) || void 0 === kO ? void 0 : kO.achUnlocks) && void 0 !== EO ? EO : {},
          claims: null !== (LO = null === OO || void 0 === OO || null === (zO = OO.achOwnSet) || void 0 === zO ? void 0 : zO.achClaims) && void 0 !== LO ? LO : {},
          counters: null !== (nO = null === OO || void 0 === OO || null === (dO = OO.achOwnSet) || void 0 === dO ? void 0 : dO.achCounters) && void 0 !== nO ? nO : {},
          showcase: null !== (HO = null === OO || void 0 === OO ? void 0 : OO.achView.achShowcase) && void 0 !== HO ? HO : [],
          creatorGames: [],
          creatorSet: null,
          companions: {}
        })
      }(EO)), [EO]), RO = (0, GO.o)(UO, yO), KO = RO.filter((OO => !OO.hidden)), cO = RO.filter((OO => OO.hidden)), fO = (0, GO.w)(UO, yO), JO = {
        claims: null,
        saveShowcase: null,
        rarities: (0, gO.b)(),
        friends: null
      }, mO = KO.length > pO || cO.length > 0;
      return 0 === RO.length ? null : (0, FO.jsx)("section", {
        className: zO()("GameAchievementsPanel", {
          InEventPanel: LO
        }),
        children: (0, FO.jsxs)(hO.b, {
          level: 3,
          size: "medium",
          surface: "panel",
          className: "GameAchievementsPanelCard",
          children: [(0, FO.jsxs)("div", {
            className: "GameAchievementsPanelHeader",
            children: [(0, FO.jsxs)("h2", {
              className: "GameAchievementsPanelTitle",
              children: [(0, FO.jsx)(tO.c, {
                name: "trophy"
              }), nO("achievements:tab")]
            }), null !== EO && fO.total > 0 && (0, FO.jsx)(wO.b, {
              value: fO.unlocked,
              target: fO.total,
              compact: !0
            }), null === EO && fO.total > 0 && (0, FO.jsx)("span", {
              className: "GameAchievementsPanelCount",
              children: nO("achievements:gameToEarn", {
                count: fO.total.toLocaleString(dO.code)
              })
            })]
          }), (0, FO.jsxs)("div", {
            className: "GameAchievementsPanelList",
            children: [(bO ? KO : KO.slice(0, pO)).map((OO => (0, FO.jsx)(ZO, {
              view: OO,
              context: JO
            }, OO.key))), bO && cO.length > 0 && (0, FO.jsx)(vO, {
              secrets: cO
            })]
          }), mO && (0, FO.jsx)(VO.X, {
            className: "GameAchievementsPanelMore SmallTextLight",
            onClick: () => {
              DO(!bO)
            },
            children: bO ? nO("achievements:showLess") : nO("achievements:showAll", {
              count: RO.length.toLocaleString(dO.code)
            })
          })]
        })
      })
    }
  },
  38300: (OO, yO, EO) => {
    EO.d(yO, {
      d: () => kO
    });
    const kO = 10
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);