export const id = 275;
export const ids = [272, 275];
export const modules = {
  53017: (TT, wT, NT) => {
    NT.r(wT), NT.d(wT, {
      GameAchievementsPanel: () => LT,
      default: () => eT
    });
    NT(40036);
    var dT = NT(78),
      yT = NT(1318),
      rT = NT.n(yT),
      xT = NT(1290),
      YT = NT(40043),
      GT = NT(42268),
      oT = NT(1414),
      VT = NT(42263),
      hT = NT(1501),
      mT = NT(1828),
      WT = NT(1763),
      BT = NT(42285),
      FT = NT(42333),
      RT = (NT(42354), NT(4260)),
      ST = NT(40041),
      AT = NT(42315),
      DT = NT(42323),
      MT = NT(42341),
      uT = NT(40056),
      fT = NT(1513);

    function kT(TT) {
      let {
        view: wT,
        className: NT
      } = TT;
      const {
        t: dT
      } = (0, oT.G)(), yT = (0, uT.q)(dT, wT);
      return null !== yT && (0, fT.jsx)("span", {
        className: rT()("AchievementProgressNote", NT),
        title: dT("achievements:progressLimitDetail"),
        children: yT
      })
    }
    var XT = NT(42303);

    function UT(TT) {
      let {
        view: wT,
        context: NT
      } = TT;
      const {
        t: dT,
        selectedLanguage: yT
      } = (0, oT.G)(), xT = null === wT.unlockedAt, YT = (0, uT.i)(dT, wT), GT = xT || wT.toClaim ? (0, uT.N)(dT, yT.code, wT.xp) : null, VT = NT.rarities.get(wT.key), mT = (0, DT.l)(dT, yT.code, wT, Date.now()), BT = null === NT.claims && wT.scope !== RT.cb ? dT("achievements:claimIn", {
        game: (0, uT.u)(dT, wT.scope)
      }) : dT("achievements:toClaimTag");
      return (0, fT.jsxs)(hT.d, {
        level: 2,
        surface: xT ? "panel" : "card",
        className: rT()("AchievementRow", (0, AT.h)(wT.difficulty), {
          Locked: xT
        }),
        children: [(0, fT.jsx)(ST.d, {
          className: "AchievementRowIcon",
          scope: wT.scope,
          id: wT.id,
          locked: xT,
          hidden: wT.hidden
        }), (0, fT.jsxs)("div", {
          className: "AchievementRowBody",
          children: [(0, fT.jsxs)("div", {
            className: "AchievementRowHeading",
            children: [(0, fT.jsxs)("span", {
              className: "AchievementRowTitle",
              children: [(0, uT.B)(dT, wT), wT.tier && (0, fT.jsx)("span", {
                className: "AchievementRowTier",
                title: (0, uT.y)(dT, wT.tier),
                children: `${(0,XT.w)(wT.tier.index)}/${(0,XT.w)(wT.tier.count)}`
              })]
            }), null !== GT && (0, fT.jsx)("span", {
              className: "AchievementRowXp",
              children: GT
            }), (0, fT.jsx)(AT.e, {
              difficulty: wT.difficulty
            })]
          }), YT && (0, fT.jsx)("span", {
            className: "AchievementRowDescription",
            children: YT
          }), (0, fT.jsx)(kT, {
            view: wT
          }), (0, fT.jsxs)("div", {
            className: "AchievementRowMeta",
            children: [wT.progress && (0, fT.jsx)(FT.e, {
              value: wT.progress.value,
              target: wT.progress.target
            }), !xT && (0, fT.jsx)("span", {
              children: dT("achievements:unlockedOn", {
                date: (0, uT.c)(yT.code, wT.unlockedAt)
              })
            }), wT.toClaim && (0, fT.jsx)("span", {
              className: "AchievementRowToClaim",
              children: BT
            }), null !== mT && (0, fT.jsx)("span", {
              children: mT
            }), VT && (0, fT.jsx)(MT.e, {
              rarity: VT
            }), null !== wT.companion && (0, fT.jsxs)("span", {
              className: "AchievementRowCompanion",
              children: [(0, fT.jsx)(WT.d, {
                name: "user-group"
              }), dT("achievements:earnedWith", {
                name: wT.companion
              })]
            })]
          })]
        })]
      })
    }

    function lT(TT) {
      let {
        secrets: wT
      } = TT;
      const {
        t: NT,
        selectedLanguage: dT
      } = (0, oT.G)();
      return (0, fT.jsxs)(hT.d, {
        level: 2,
        surface: "panel",
        className: "AchievementRow Locked AchievementSecretsRow",
        children: [(0, fT.jsx)(ST.d, {
          className: "AchievementRowIcon",
          scope: wT[0].scope,
          id: wT[0].id,
          locked: !0,
          hidden: !0
        }), (0, fT.jsxs)("div", {
          className: "AchievementRowBody",
          children: [(0, fT.jsx)("span", {
            className: "AchievementRowTitle",
            children: 1 === wT.length ? NT("achievements:secretCountOne") : NT("achievements:secretCountMany", {
              count: wT.length.toLocaleString(dT.code)
            })
          }), (0, XT.j)(wT).map((TT => {
            let [wT, yT] = TT;
            return (0, fT.jsx)("span", {
              className: "AchievementRowDescription",
              children: 1 === yT ? NT("achievements:secretHint", {
                hint: wT
              }) : NT("achievements:secretHintShared", {
                hint: wT,
                count: yT.toLocaleString(dT.code)
              })
            }, wT)
          }))]
        })]
      })
    }
    var bT = NT(40071);
    const gT = 6;

    function eT(TT) {
      var wT;
      let {
        gameNameWithVariation: NT,
        inEventPanel: dT
      } = TT;
      const yT = function(TT) {
          var wT;
          return null !== (wT = YT.f.getAchievementSetsForGame((0, xT.e)(TT, !0))[0]) && void 0 !== wT ? wT : null
        }(NT),
        rT = (0, bT.f)(yT && {
          achScope: yT.scope
        }),
        oT = "loaded" === rT.status ? rT.response : null;
      return yT && null !== (null === oT || void 0 === oT ? void 0 : oT.achView) && (0, GT.j)(null !== (wT = null === oT || void 0 === oT ? void 0 : oT.achReleasedScopes) && void 0 !== wT ? wT : GT.d.releasedSets, yT.scope) ? (0, fT.jsx)(LT, {
        set: yT,
        response: oT,
        inEventPanel: dT
      }) : null
    }

    function LT(TT) {
      let {
        set: wT,
        response: NT,
        inEventPanel: yT
      } = TT;
      const {
        t: xT,
        selectedLanguage: YT
      } = (0, oT.G)(), [RT, ST] = (0, dT.useState)(!1), AT = (0, dT.useMemo)((() => function(TT) {
        var wT, NT, dT, yT, rT, xT, YT, oT;
        return (0, VT.c)({
          hasRecord: null !== TT,
          releasedScopes: null !== (wT = null === TT || void 0 === TT ? void 0 : TT.achReleasedScopes) && void 0 !== wT ? wT : GT.d.releasedSets,
          scopes: [],
          rewardScopes: [],
          unlocks: null !== (NT = null === TT || void 0 === TT || null === (dT = TT.achOwnSet) || void 0 === dT ? void 0 : dT.achUnlocks) && void 0 !== NT ? NT : {},
          claims: null !== (yT = null === TT || void 0 === TT || null === (rT = TT.achOwnSet) || void 0 === rT ? void 0 : rT.achClaims) && void 0 !== yT ? yT : {},
          counters: null !== (xT = null === TT || void 0 === TT || null === (YT = TT.achOwnSet) || void 0 === YT ? void 0 : YT.achCounters) && void 0 !== xT ? xT : {},
          showcase: null !== (oT = null === TT || void 0 === TT ? void 0 : TT.achView.achShowcase) && void 0 !== oT ? oT : [],
          creatorGames: [],
          creatorSet: null,
          companions: {}
        })
      }(NT)), [NT]), DT = (0, XT.n)(AT, wT), MT = DT.filter((TT => !TT.hidden)), uT = DT.filter((TT => TT.hidden)), kT = (0, XT.v)(AT, wT), bT = {
        claims: null,
        saveShowcase: null,
        rarities: (0, BT.b)(),
        friends: null
      }, eT = MT.length > gT || uT.length > 0;
      return 0 === DT.length ? null : (0, fT.jsx)("section", {
        className: rT()("GameAchievementsPanel", {
          InEventPanel: yT
        }),
        children: (0, fT.jsxs)(hT.d, {
          level: 3,
          size: "medium",
          surface: "panel",
          className: "GameAchievementsPanelCard",
          children: [(0, fT.jsxs)("div", {
            className: "GameAchievementsPanelHeader",
            children: [(0, fT.jsxs)("h2", {
              className: "GameAchievementsPanelTitle",
              children: [(0, fT.jsx)(WT.d, {
                name: "trophy"
              }), xT("achievements:tab")]
            }), null !== NT && kT.total > 0 && (0, fT.jsx)(FT.e, {
              value: kT.unlocked,
              target: kT.total,
              compact: !0
            }), null === NT && kT.total > 0 && (0, fT.jsx)("span", {
              className: "GameAchievementsPanelCount",
              children: xT("achievements:gameToEarn", {
                count: kT.total.toLocaleString(YT.code)
              })
            })]
          }), (0, fT.jsxs)("div", {
            className: "GameAchievementsPanelList",
            children: [(RT ? MT : MT.slice(0, gT)).map((TT => (0, fT.jsx)(UT, {
              view: TT,
              context: bT
            }, TT.key))), RT && uT.length > 0 && (0, fT.jsx)(lT, {
              secrets: uT
            })]
          }), eT && (0, fT.jsx)(mT.W, {
            className: "GameAchievementsPanelMore SmallTextLight",
            onClick: () => {
              ST(!RT)
            },
            children: RT ? xT("achievements:showLess") : xT("achievements:showAll", {
              count: DT.length.toLocaleString(YT.code)
            })
          })]
        })
      })
    }
  },
  37467: (TT, wT, NT) => {
    NT.d(wT, {
      d: () => dT
    });
    const dT = 10
  }
};
Object.freeze(modules);
for (const TT in modules) Object.freeze(modules[TT]);