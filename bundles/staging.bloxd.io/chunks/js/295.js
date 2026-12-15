export const id = 295;
export const ids = [293, 295];
export const modules = {
  55352: (DD, JD, FD) => {
    FD.r(JD), FD.d(JD, {
      GameAchievementsPanel: () => TD,
      default: () => bD
    });
    FD(41656);
    var kD = FD(66),
      sD = FD(1319),
      UD = FD.n(sD),
      xD = FD(1299),
      dD = FD(12639),
      uD = FD(44587),
      pD = FD(1447),
      zD = FD(44573),
      jD = FD(1530),
      tD = FD(1862),
      eD = FD(1788),
      yD = FD(44600),
      hD = FD(44657),
      rD = (FD(44679), FD(4323)),
      GD = FD(12636),
      BD = FD(44634),
      LD = FD(44647),
      SD = FD(44665),
      fD = FD(41669),
      nD = FD(1349);

    function qD(DD) {
      let {
        view: JD,
        className: FD
      } = DD;
      const {
        t: kD
      } = (0, pD.I)(), sD = (0, fD.q)(kD, JD);
      return null !== sD && (0, nD.jsx)("span", {
        className: UD()("AchievementProgressNote", FD),
        title: kD("achievements:progressLimitDetail"),
        children: sD
      })
    }
    var ID = FD(44625);

    function cD(DD) {
      let {
        view: JD,
        context: FD
      } = DD;
      const {
        t: kD,
        selectedLanguage: sD
      } = (0, pD.I)(), xD = null === JD.unlockedAt, dD = (0, fD.k)(kD, JD), uD = xD || JD.toClaim ? (0, fD.S)(kD, sD.code, JD.xp) : null, zD = FD.rarities.get(JD.key), tD = (0, LD.l)(kD, sD.code, JD, Date.now()), yD = null === FD.claims && JD.scope !== rD.W ? kD("achievements:claimIn", {
        game: (0, fD.u)(kD, JD.scope)
      }) : kD("achievements:toClaimTag");
      return (0, nD.jsxs)(jD.e, {
        level: 2,
        surface: xD ? "panel" : "card",
        className: UD()("AchievementRow", (0, BD.h)(JD.difficulty), {
          Locked: xD
        }),
        children: [(0, nD.jsx)(GD.d, {
          className: "AchievementRowIcon",
          scope: JD.scope,
          id: JD.id,
          locked: xD,
          hidden: JD.hidden
        }), (0, nD.jsxs)("div", {
          className: "AchievementRowBody",
          children: [(0, nD.jsxs)("div", {
            className: "AchievementRowHeading",
            children: [(0, nD.jsxs)("span", {
              className: "AchievementRowTitle",
              children: [(0, fD.E)(kD, JD), JD.tier && (0, nD.jsx)("span", {
                className: "AchievementRowTier",
                title: (0, fD.x)(kD, JD.tier),
                children: `${(0,ID.B)(JD.tier.index)}/${(0,ID.B)(JD.tier.count)}`
              })]
            }), null !== uD && (0, nD.jsx)("span", {
              className: "AchievementRowXp",
              children: uD
            }), (0, nD.jsx)(BD.d, {
              difficulty: JD.difficulty
            })]
          }), dD && (0, nD.jsx)("span", {
            className: "AchievementRowDescription",
            children: dD
          }), (0, nD.jsx)(qD, {
            view: JD
          }), (0, nD.jsxs)("div", {
            className: "AchievementRowMeta",
            children: [JD.progress && (0, nD.jsx)(hD.c, {
              value: JD.progress.value,
              target: JD.progress.target
            }), !xD && (0, nD.jsx)("span", {
              children: kD("achievements:unlockedOn", {
                date: (0, fD.c)(sD.code, JD.unlockedAt)
              })
            }), JD.toClaim && (0, nD.jsx)("span", {
              className: "AchievementRowToClaim",
              children: yD
            }), null !== tD && (0, nD.jsx)("span", {
              children: tD
            }), zD && (0, nD.jsx)(SD.b, {
              rarity: zD
            }), null !== JD.companion && (0, nD.jsxs)("span", {
              className: "AchievementRowCompanion",
              children: [(0, nD.jsx)(eD.e, {
                name: "user-group"
              }), kD("achievements:earnedWith", {
                name: JD.companion
              })]
            })]
          })]
        })]
      })
    }

    function CD(DD) {
      let {
        secrets: JD
      } = DD;
      const {
        t: FD,
        selectedLanguage: kD
      } = (0, pD.I)();
      return (0, nD.jsxs)(jD.e, {
        level: 2,
        surface: "panel",
        className: "AchievementRow Locked AchievementSecretsRow",
        children: [(0, nD.jsx)(GD.d, {
          className: "AchievementRowIcon",
          scope: JD[0].scope,
          id: JD[0].id,
          locked: !0,
          hidden: !0
        }), (0, nD.jsxs)("div", {
          className: "AchievementRowBody",
          children: [(0, nD.jsx)("span", {
            className: "AchievementRowTitle",
            children: 1 === JD.length ? FD("achievements:secretCountOne") : FD("achievements:secretCountMany", {
              count: JD.length.toLocaleString(kD.code)
            })
          }), (0, ID.n)(JD).map((DD => {
            let [JD, sD] = DD;
            return (0, nD.jsx)("span", {
              className: "AchievementRowDescription",
              children: 1 === sD ? FD("achievements:secretHint", {
                hint: JD
              }) : FD("achievements:secretHintShared", {
                hint: JD,
                count: sD.toLocaleString(kD.code)
              })
            }, JD)
          }))]
        })]
      })
    }
    var ZD = FD(41681);
    const VD = 6;

    function bD(DD) {
      var JD;
      let {
        gameNameWithVariation: FD,
        inEventPanel: kD
      } = DD;
      const sD = function(DD) {
          var JD;
          return null !== (JD = dD.f.getAchievementSetsForGame((0, xD.e)(DD, !0))[0]) && void 0 !== JD ? JD : null
        }(FD),
        UD = (0, ZD.i)(sD && {
          achScope: sD.scope
        }),
        pD = "loaded" === UD.status ? UD.response : null;
      return sD && null !== (null === pD || void 0 === pD ? void 0 : pD.achView) && (0, uD.k)(null !== (JD = null === pD || void 0 === pD ? void 0 : pD.achReleasedScopes) && void 0 !== JD ? JD : uD.e.releasedSets, sD.scope) ? (0, nD.jsx)(TD, {
        set: sD,
        response: pD,
        inEventPanel: kD
      }) : null
    }

    function TD(DD) {
      let {
        set: JD,
        response: FD,
        inEventPanel: sD
      } = DD;
      const {
        t: xD,
        selectedLanguage: dD
      } = (0, pD.I)(), [rD, GD] = (0, kD.useState)(!1), BD = (0, kD.useMemo)((() => function(DD) {
        var JD, FD, kD, sD, UD, xD, dD, pD;
        return (0, zD.c)({
          hasRecord: null !== DD,
          releasedScopes: null !== (JD = null === DD || void 0 === DD ? void 0 : DD.achReleasedScopes) && void 0 !== JD ? JD : uD.e.releasedSets,
          scopes: [],
          rewardScopes: [],
          unlocks: null !== (FD = null === DD || void 0 === DD || null === (kD = DD.achOwnSet) || void 0 === kD ? void 0 : kD.achUnlocks) && void 0 !== FD ? FD : {},
          claims: null !== (sD = null === DD || void 0 === DD || null === (UD = DD.achOwnSet) || void 0 === UD ? void 0 : UD.achClaims) && void 0 !== sD ? sD : {},
          counters: null !== (xD = null === DD || void 0 === DD || null === (dD = DD.achOwnSet) || void 0 === dD ? void 0 : dD.achCounters) && void 0 !== xD ? xD : {},
          showcase: null !== (pD = null === DD || void 0 === DD ? void 0 : DD.achView.achShowcase) && void 0 !== pD ? pD : [],
          creatorGames: [],
          creatorSet: null,
          companions: {}
        })
      }(FD)), [FD]), LD = (0, ID.q)(BD, JD), SD = LD.filter((DD => !DD.hidden)), fD = LD.filter((DD => DD.hidden)), qD = (0, ID.x)(BD, JD), ZD = {
        claims: null,
        saveShowcase: null,
        rarities: (0, yD.b)(),
        friends: null
      }, bD = SD.length > VD || fD.length > 0;
      return 0 === LD.length ? null : (0, nD.jsx)("section", {
        className: UD()("GameAchievementsPanel", {
          InEventPanel: sD
        }),
        children: (0, nD.jsxs)(jD.e, {
          level: 3,
          size: "medium",
          surface: "panel",
          className: "GameAchievementsPanelCard",
          children: [(0, nD.jsxs)("div", {
            className: "GameAchievementsPanelHeader",
            children: [(0, nD.jsxs)("h2", {
              className: "GameAchievementsPanelTitle",
              children: [(0, nD.jsx)(eD.e, {
                name: "trophy"
              }), xD("achievements:tab")]
            }), null !== FD && qD.total > 0 && (0, nD.jsx)(hD.c, {
              value: qD.unlocked,
              target: qD.total,
              compact: !0
            }), null === FD && qD.total > 0 && (0, nD.jsx)("span", {
              className: "GameAchievementsPanelCount",
              children: xD("achievements:gameToEarn", {
                count: qD.total.toLocaleString(dD.code)
              })
            })]
          }), (0, nD.jsxs)("div", {
            className: "GameAchievementsPanelList",
            children: [(rD ? SD : SD.slice(0, VD)).map((DD => (0, nD.jsx)(cD, {
              view: DD,
              context: ZD
            }, DD.key))), rD && fD.length > 0 && (0, nD.jsx)(CD, {
              secrets: fD
            })]
          }), bD && (0, nD.jsx)(tD.X, {
            className: "GameAchievementsPanelMore SmallTextLight",
            onClick: () => {
              GD(!rD)
            },
            children: rD ? xD("achievements:showLess") : xD("achievements:showAll", {
              count: LD.length.toLocaleString(dD.code)
            })
          })]
        })
      })
    }
  },
  38950: (DD, JD, FD) => {
    FD.d(JD, {
      e: () => kD
    });
    const kD = 10
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);