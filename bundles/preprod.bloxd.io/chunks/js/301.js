export const id = 301;
export const ids = [298, 301];
export const modules = {
  56049: (II, JI, iI) => {
    iI.r(JI), iI.d(JI, {
      GameAchievementsPanel: () => VI,
      default: () => AI
    });
    iI(42060);
    var pI = iI(66),
      rI = iI(1427),
      mI = iI.n(rI),
      EI = iI(1395),
      gI = iI(38357),
      wI = iI(44995),
      MI = iI(1566),
      uI = iI(44983),
      xI = iI(1639),
      kI = iI(2008),
      eI = iI(1908),
      PI = iI(45008),
      DI = iI(45066),
      LI = (iI(45089), iI(4572)),
      XI = iI(38350),
      HI = iI(45045),
      qI = iI(45060),
      hI = iI(45074),
      ZI = iI(42071),
      KI = iI(1453);

    function yI(II) {
      let {
        view: JI,
        className: iI
      } = II;
      const {
        t: pI
      } = (0, MI.D)(), rI = (0, ZI.t)(pI, JI);
      return null !== rI && (0, KI.jsx)("span", {
        className: mI()("AchievementProgressNote", iI),
        title: pI("achievements:progressLimitDetail"),
        children: rI
      })
    }
    var cI = iI(45028);

    function nI(II) {
      let {
        view: JI,
        context: iI
      } = II;
      const {
        t: pI,
        selectedLanguage: rI
      } = (0, MI.D)(), EI = null === JI.unlockedAt, gI = (0, ZI.l)(pI, JI), wI = EI || JI.toClaim ? (0, ZI.M)(pI, rI.code, JI.xp) : null, uI = iI.rarities.get(JI.key), kI = (0, qI.i)(pI, rI.code, JI, Date.now()), PI = null === iI.claims && JI.scope !== LI.mb ? pI("achievements:claimIn", {
        game: (0, ZI.A)(pI, JI.scope)
      }) : pI("achievements:toClaimTag");
      return (0, KI.jsxs)(xI.d, {
        level: 2,
        surface: EI ? "panel" : "card",
        className: mI()("AchievementRow", (0, HI.h)(JI.difficulty), {
          Locked: EI
        }),
        children: [(0, KI.jsx)(XI.b, {
          className: "AchievementRowIcon",
          scope: JI.scope,
          id: JI.id,
          locked: EI,
          hidden: JI.hidden
        }), (0, KI.jsxs)("div", {
          className: "AchievementRowBody",
          children: [(0, KI.jsxs)("div", {
            className: "AchievementRowHeading",
            children: [(0, KI.jsxs)("span", {
              className: "AchievementRowTitle",
              children: [(0, ZI.G)(pI, JI), JI.tier && (0, KI.jsx)("span", {
                className: "AchievementRowTier",
                title: (0, ZI.E)(pI, JI.tier),
                children: `${(0,cI.A)(JI.tier.index)}/${(0,cI.A)(JI.tier.count)}`
              })]
            }), null !== wI && (0, KI.jsx)("span", {
              className: "AchievementRowXp",
              children: wI
            }), (0, KI.jsx)(HI.e, {
              difficulty: JI.difficulty
            })]
          }), gI && (0, KI.jsx)("span", {
            className: "AchievementRowDescription",
            children: gI
          }), (0, KI.jsx)(yI, {
            view: JI
          }), (0, KI.jsxs)("div", {
            className: "AchievementRowMeta",
            children: [JI.progress && (0, KI.jsx)(DI.e, {
              value: JI.progress.value,
              target: JI.progress.target
            }), !EI && (0, KI.jsx)("span", {
              children: pI("achievements:unlockedOn", {
                date: (0, ZI.b)(rI.code, JI.unlockedAt)
              })
            }), JI.toClaim && (0, KI.jsx)("span", {
              className: "AchievementRowToClaim",
              children: PI
            }), null !== kI && (0, KI.jsx)("span", {
              children: kI
            }), uI && (0, KI.jsx)(hI.e, {
              rarity: uI
            }), null !== JI.companion && (0, KI.jsxs)("span", {
              className: "AchievementRowCompanion",
              children: [(0, KI.jsx)(eI.d, {
                name: "user-group"
              }), pI("achievements:earnedWith", {
                name: JI.companion
              })]
            })]
          })]
        })]
      })
    }

    function CI(II) {
      let {
        secrets: JI
      } = II;
      const {
        t: iI,
        selectedLanguage: pI
      } = (0, MI.D)();
      return (0, KI.jsxs)(xI.d, {
        level: 2,
        surface: "panel",
        className: "AchievementRow Locked AchievementSecretsRow",
        children: [(0, KI.jsx)(XI.b, {
          className: "AchievementRowIcon",
          scope: JI[0].scope,
          id: JI[0].id,
          locked: !0,
          hidden: !0
        }), (0, KI.jsxs)("div", {
          className: "AchievementRowBody",
          children: [(0, KI.jsx)("span", {
            className: "AchievementRowTitle",
            children: 1 === JI.length ? iI("achievements:secretCountOne") : iI("achievements:secretCountMany", {
              count: JI.length.toLocaleString(pI.code)
            })
          }), (0, cI.l)(JI).map((II => {
            let [JI, rI] = II;
            return (0, KI.jsx)("span", {
              className: "AchievementRowDescription",
              children: 1 === rI ? iI("achievements:secretHint", {
                hint: JI
              }) : iI("achievements:secretHintShared", {
                hint: JI,
                count: rI.toLocaleString(pI.code)
              })
            }, JI)
          }))]
        })]
      })
    }
    var FI = iI(42082);
    const NI = 6;

    function AI(II) {
      var JI;
      let {
        gameNameWithVariation: iI,
        inEventPanel: pI
      } = II;
      const rI = function(II) {
          var JI;
          return null !== (JI = gI.d.getAchievementSetsForGame((0, EI.g)(II, !0))[0]) && void 0 !== JI ? JI : null
        }(iI),
        mI = (0, FI.g)(rI && {
          achScope: rI.scope
        }),
        MI = "loaded" === mI.status ? mI.response : null;
      return rI && null !== (null === MI || void 0 === MI ? void 0 : MI.achView) && (0, wI.k)(null !== (JI = null === MI || void 0 === MI ? void 0 : MI.achReleasedScopes) && void 0 !== JI ? JI : wI.c.releasedSets, rI.scope) ? (0, KI.jsx)(VI, {
        set: rI,
        response: MI,
        inEventPanel: pI
      }) : null
    }

    function VI(II) {
      let {
        set: JI,
        response: iI,
        inEventPanel: rI
      } = II;
      const {
        t: EI,
        selectedLanguage: gI
      } = (0, MI.D)(), [LI, XI] = (0, pI.useState)(!1), HI = (0, pI.useMemo)((() => function(II) {
        var JI, iI, pI, rI, mI, EI, gI, MI;
        return (0, uI.b)({
          hasRecord: null !== II,
          releasedScopes: null !== (JI = null === II || void 0 === II ? void 0 : II.achReleasedScopes) && void 0 !== JI ? JI : wI.c.releasedSets,
          scopes: [],
          rewardScopes: [],
          unlocks: null !== (iI = null === II || void 0 === II || null === (pI = II.achOwnSet) || void 0 === pI ? void 0 : pI.achUnlocks) && void 0 !== iI ? iI : {},
          claims: null !== (rI = null === II || void 0 === II || null === (mI = II.achOwnSet) || void 0 === mI ? void 0 : mI.achClaims) && void 0 !== rI ? rI : {},
          counters: null !== (EI = null === II || void 0 === II || null === (gI = II.achOwnSet) || void 0 === gI ? void 0 : gI.achCounters) && void 0 !== EI ? EI : {},
          showcase: null !== (MI = null === II || void 0 === II ? void 0 : II.achView.achShowcase) && void 0 !== MI ? MI : [],
          creatorGames: [],
          creatorSet: null,
          companions: {}
        })
      }(iI)), [iI]), qI = (0, cI.o)(HI, JI), hI = qI.filter((II => !II.hidden)), ZI = qI.filter((II => II.hidden)), yI = (0, cI.w)(HI, JI), FI = {
        claims: null,
        saveShowcase: null,
        rarities: (0, PI.b)(),
        friends: null
      }, AI = hI.length > NI || ZI.length > 0;
      return 0 === qI.length ? null : (0, KI.jsx)("section", {
        className: mI()("GameAchievementsPanel", {
          InEventPanel: rI
        }),
        children: (0, KI.jsxs)(xI.d, {
          level: 3,
          size: "medium",
          surface: "panel",
          className: "GameAchievementsPanelCard",
          children: [(0, KI.jsxs)("div", {
            className: "GameAchievementsPanelHeader",
            children: [(0, KI.jsxs)("h2", {
              className: "GameAchievementsPanelTitle",
              children: [(0, KI.jsx)(eI.d, {
                name: "trophy"
              }), EI("achievements:tab")]
            }), null !== iI && yI.total > 0 && (0, KI.jsx)(DI.e, {
              value: yI.unlocked,
              target: yI.total,
              compact: !0
            }), null === iI && yI.total > 0 && (0, KI.jsx)("span", {
              className: "GameAchievementsPanelCount",
              children: EI("achievements:gameToEarn", {
                count: yI.total.toLocaleString(gI.code)
              })
            })]
          }), (0, KI.jsxs)("div", {
            className: "GameAchievementsPanelList",
            children: [(LI ? hI : hI.slice(0, NI)).map((II => (0, KI.jsx)(nI, {
              view: II,
              context: FI
            }, II.key))), LI && ZI.length > 0 && (0, KI.jsx)(CI, {
              secrets: ZI
            })]
          }), AI && (0, KI.jsx)(kI.V, {
            className: "GameAchievementsPanelMore SmallTextLight",
            onClick: () => {
              XI(!LI)
            },
            children: LI ? EI("achievements:showLess") : EI("achievements:showAll", {
              count: qI.length.toLocaleString(gI.code)
            })
          })]
        })
      })
    }
  },
  39331: (II, JI, iI) => {
    iI.d(JI, {
      d: () => pI
    });
    const pI = 10
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);