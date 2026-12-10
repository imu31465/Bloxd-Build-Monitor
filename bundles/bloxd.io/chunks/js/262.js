export const id = 262;
export const ids = [259, 262];
export const modules = {
  55356: (NN, nN, eN) => {
    eN.r(nN), eN.d(nN, {
      GameAchievementsPanel: () => cN,
      default: () => sN
    });
    eN(40208);
    var tN = eN(77),
      ON = eN(1354),
      VN = eN.n(ON),
      uN = eN(1329),
      KN = eN(40229),
      HN = eN(45665),
      FN = eN(1441),
      fN = eN(45649),
      rN = eN(1797),
      dN = eN(1709),
      LN = eN(45674),
      BN = eN(45717),
      jN = (eN(45739), eN(4183)),
      TN = eN(40221),
      hN = eN(45697),
      RN = eN(45708),
      XN = eN(45726),
      YN = eN(40242),
      gN = eN(1521);

    function JN(NN) {
      let {
        view: nN,
        className: eN
      } = NN;
      const {
        t: tN
      } = (0, FN.D)(), ON = (0, YN.q)(tN, nN);
      return null !== ON && (0, gN.jsx)("span", {
        className: VN()("AchievementProgressNote", eN),
        title: tN("achievements:progressLimitDetail"),
        children: ON
      })
    }
    var iN = eN(45688);

    function wN(NN) {
      let {
        view: nN,
        context: eN
      } = NN;
      const {
        t: tN,
        selectedLanguage: ON
      } = (0, FN.D)(), uN = null === nN.unlockedAt, KN = (0, YN.k)(tN, nN), HN = uN || nN.toClaim ? (0, YN.S)(tN, ON.code, nN.xp) : null, fN = eN.rarities.get(nN.key), rN = (0, RN.k)(tN, ON.code, nN, Date.now()), LN = null === eN.claims && nN.scope !== jN.bb ? tN("achievements:claimIn", {
        game: (0, YN.w)(tN, nN.scope)
      }) : tN("achievements:toClaimTag");
      return (0, gN.jsxs)("div", {
        className: VN()("AchievementRow", (0, hN.h)(nN.difficulty), {
          Locked: uN
        }),
        children: [(0, gN.jsx)(TN.d, {
          className: "AchievementRowIcon",
          scope: nN.scope,
          id: nN.id,
          locked: uN,
          hidden: nN.hidden
        }), (0, gN.jsxs)("div", {
          className: "AchievementRowBody",
          children: [(0, gN.jsxs)("div", {
            className: "AchievementRowHeading",
            children: [(0, gN.jsxs)("span", {
              className: "AchievementRowTitle",
              children: [(0, YN.F)(tN, nN), nN.tier && (0, gN.jsx)("span", {
                className: "AchievementRowTier",
                title: (0, YN.z)(tN, nN.tier),
                children: `${(0,iN.u)(nN.tier.index)}/${(0,iN.u)(nN.tier.count)}`
              })]
            }), null !== HN && (0, gN.jsx)("span", {
              className: "AchievementRowXp",
              children: HN
            }), (0, gN.jsx)(hN.d, {
              difficulty: nN.difficulty
            })]
          }), KN && (0, gN.jsx)("span", {
            className: "AchievementRowDescription",
            children: KN
          }), (0, gN.jsx)(JN, {
            view: nN
          }), (0, gN.jsxs)("div", {
            className: "AchievementRowMeta",
            children: [nN.progress && (0, gN.jsx)(BN.d, {
              value: nN.progress.value,
              target: nN.progress.target
            }), !uN && (0, gN.jsx)("span", {
              children: tN("achievements:unlockedOn", {
                date: (0, YN.d)(ON.code, nN.unlockedAt)
              })
            }), nN.toClaim && (0, gN.jsx)("span", {
              className: "AchievementRowToClaim",
              children: LN
            }), null !== rN && (0, gN.jsx)("span", {
              children: rN
            }), fN && (0, gN.jsx)(XN.c, {
              rarity: fN
            }), null !== nN.companion && (0, gN.jsxs)("span", {
              className: "AchievementRowCompanion",
              children: [(0, gN.jsx)(dN.d, {
                name: "user-group"
              }), tN("achievements:earnedWith", {
                name: nN.companion
              })]
            })]
          })]
        })]
      })
    }

    function ZN(NN) {
      let {
        secrets: nN
      } = NN;
      const {
        t: eN,
        selectedLanguage: tN
      } = (0, FN.D)();
      return (0, gN.jsxs)("div", {
        className: "AchievementRow Locked AchievementSecretsRow",
        children: [(0, gN.jsx)(TN.d, {
          className: "AchievementRowIcon",
          scope: nN[0].scope,
          id: nN[0].id,
          locked: !0,
          hidden: !0
        }), (0, gN.jsxs)("div", {
          className: "AchievementRowBody",
          children: [(0, gN.jsx)("span", {
            className: "AchievementRowTitle",
            children: 1 === nN.length ? eN("achievements:secretCountOne") : eN("achievements:secretCountMany", {
              count: nN.length.toLocaleString(tN.code)
            })
          }), (0, iN.j)(nN).map((NN => {
            let [nN, ON] = NN;
            return (0, gN.jsx)("span", {
              className: "AchievementRowDescription",
              children: 1 === ON ? eN("achievements:secretHint", {
                hint: nN
              }) : eN("achievements:secretHintShared", {
                hint: nN,
                count: ON.toLocaleString(tN.code)
              })
            }, nN)
          }))]
        })]
      })
    }
    var bN = eN(40255);
    const GN = 6;

    function sN(NN) {
      var nN;
      let {
        gameNameWithVariation: eN,
        inEventPanel: tN
      } = NN;
      const ON = function(NN) {
          var nN;
          return null !== (nN = KN.c.getAchievementSetsForGame((0, uN.g)(NN, !0))[0]) && void 0 !== nN ? nN : null
        }(eN),
        VN = (0, bN.l)(ON && {
          achScope: ON.scope
        }),
        FN = "loaded" === VN.status ? VN.response : null;
      return ON && null !== (null === FN || void 0 === FN ? void 0 : FN.achView) && (0, HN.i)(null !== (nN = null === FN || void 0 === FN ? void 0 : FN.achReleasedScopes) && void 0 !== nN ? nN : HN.e.releasedSets, ON.scope) ? (0, gN.jsx)(cN, {
        set: ON,
        response: FN,
        inEventPanel: tN
      }) : null
    }

    function cN(NN) {
      let {
        set: nN,
        response: eN,
        inEventPanel: ON
      } = NN;
      const {
        t: uN,
        selectedLanguage: KN
      } = (0, FN.D)(), [jN, TN] = (0, tN.useState)(!1), hN = (0, tN.useMemo)((() => function(NN) {
        var nN, eN, tN, ON, VN, uN, KN, FN;
        return (0, fN.e)({
          hasRecord: null !== NN,
          releasedScopes: null !== (nN = null === NN || void 0 === NN ? void 0 : NN.achReleasedScopes) && void 0 !== nN ? nN : HN.e.releasedSets,
          scopes: [],
          rewardScopes: [],
          unlocks: null !== (eN = null === NN || void 0 === NN || null === (tN = NN.achOwnSet) || void 0 === tN ? void 0 : tN.achUnlocks) && void 0 !== eN ? eN : {},
          claims: null !== (ON = null === NN || void 0 === NN || null === (VN = NN.achOwnSet) || void 0 === VN ? void 0 : VN.achClaims) && void 0 !== ON ? ON : {},
          counters: null !== (uN = null === NN || void 0 === NN || null === (KN = NN.achOwnSet) || void 0 === KN ? void 0 : KN.achCounters) && void 0 !== uN ? uN : {},
          showcase: null !== (FN = null === NN || void 0 === NN ? void 0 : NN.achView.achShowcase) && void 0 !== FN ? FN : [],
          creatorGames: [],
          creatorSet: null,
          companions: {}
        })
      }(eN)), [eN]), RN = (0, iN.n)(hN, nN), XN = RN.filter((NN => !NN.hidden)), YN = RN.filter((NN => NN.hidden)), JN = (0, iN.t)(hN, nN), bN = {
        claims: null,
        saveShowcase: null,
        rarities: (0, LN.d)(),
        friends: null
      }, sN = XN.length > GN || YN.length > 0;
      return 0 === RN.length ? null : (0, gN.jsx)("section", {
        className: VN()("GameAchievementsPanel", {
          InEventPanel: ON
        }),
        children: (0, gN.jsxs)("div", {
          className: "GameAchievementsPanelCard",
          children: [(0, gN.jsxs)("div", {
            className: "GameAchievementsPanelHeader",
            children: [(0, gN.jsxs)("h2", {
              className: "GameAchievementsPanelTitle",
              children: [(0, gN.jsx)(dN.d, {
                name: "trophy"
              }), uN("achievements:tab")]
            }), null !== eN && JN.total > 0 && (0, gN.jsx)(BN.d, {
              value: JN.unlocked,
              target: JN.total,
              compact: !0
            }), null === eN && JN.total > 0 && (0, gN.jsx)("span", {
              className: "GameAchievementsPanelCount",
              children: uN("achievements:gameToEarn", {
                count: JN.total.toLocaleString(KN.code)
              })
            })]
          }), (0, gN.jsxs)("div", {
            className: "GameAchievementsPanelList",
            children: [(jN ? XN : XN.slice(0, GN)).map((NN => (0, gN.jsx)(wN, {
              view: NN,
              context: bN
            }, NN.key))), jN && YN.length > 0 && (0, gN.jsx)(ZN, {
              secrets: YN
            })]
          }), sN && (0, gN.jsx)(rN.bb, {
            className: "GameAchievementsPanelMore SmallTextLight",
            onClick: () => {
              TN(!jN)
            },
            children: jN ? uN("achievements:showLess") : uN("achievements:showAll", {
              count: RN.length.toLocaleString(KN.code)
            })
          })]
        })
      })
    }
  },
  37522: (NN, nN, eN) => {
    eN.d(nN, {
      d: () => tN
    });
    const tN = 10
  }
};
Object.freeze(modules);
for (const NN in modules) Object.freeze(modules[NN]);