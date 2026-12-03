export const id = 253;
export const ids = [250, 253];
export const modules = {
  54018: (II, RI, sI) => {
    sI.r(RI), sI.d(RI, {
      GameAchievementsPanel: () => rI,
      default: () => KI
    });
    sI(39347);
    var WI = sI(73),
      QI = sI(1368),
      TI = sI.n(QI),
      eI = sI(1339),
      gI = sI(39369),
      MI = sI(44534),
      OI = sI(1468),
      lI = sI(44521),
      AI = sI(1829),
      cI = sI(1747),
      zI = sI(44549),
      JI = sI(44587),
      qI = (sI(44618), sI(39358)),
      XI = sI(44573),
      wI = sI(44596),
      EI = sI(44605),
      kI = sI(39373),
      bI = sI(44568),
      xI = sI(1575);

    function SI(II) {
      let {
        view: RI,
        context: sI
      } = II;
      const {
        t: WI,
        selectedLanguage: QI
      } = (0, OI.H)(), eI = null === RI.unlockedAt, gI = (0, kI.e)(WI, RI), MI = eI || RI.toClaim ? (0, kI.K)(WI, QI.code, RI.xp) : null, lI = sI.rarities.get(RI.key);
      return (0, xI.jsxs)("div", {
        className: TI()("AchievementRow", (0, XI.g)(RI.difficulty), {
          Locked: eI
        }),
        children: [(0, xI.jsx)(qI.c, {
          className: "AchievementRowIcon",
          scope: RI.scope,
          id: RI.id,
          locked: eI,
          hidden: RI.hidden
        }), (0, xI.jsxs)("div", {
          className: "AchievementRowBody",
          children: [(0, xI.jsxs)("div", {
            className: "AchievementRowHeading",
            children: [(0, xI.jsxs)("span", {
              className: "AchievementRowTitle",
              children: [(0, kI.B)(WI, RI), RI.tier && (0, xI.jsx)("span", {
                className: "AchievementRowTier",
                title: (0, kI.x)(WI, RI.tier),
                children: `${(0,bI.u)(RI.tier.index)}/${(0,bI.u)(RI.tier.count)}`
              })]
            }), null !== MI && (0, xI.jsx)("span", {
              className: "AchievementRowXp",
              children: MI
            }), (0, xI.jsx)(XI.d, {
              difficulty: RI.difficulty
            })]
          }), gI && (0, xI.jsx)("span", {
            className: "AchievementRowDescription",
            children: gI
          }), (0, xI.jsx)(EI.e, {
            view: RI
          }), (0, xI.jsxs)("div", {
            className: "AchievementRowMeta",
            children: [RI.progress && (0, xI.jsx)(JI.e, {
              value: RI.progress.value,
              target: RI.progress.target
            }), !eI && (0, xI.jsx)("span", {
              children: WI("achievements:unlockedOn", {
                date: (0, kI.b)(QI.code, RI.unlockedAt)
              })
            }), RI.toClaim && (0, xI.jsx)("span", {
              className: "AchievementRowToClaim",
              children: WI("achievements:toClaimTag")
            }), lI && (0, xI.jsx)(wI.b, {
              rarity: lI
            }), null !== RI.companion && (0, xI.jsxs)("span", {
              className: "AchievementRowCompanion",
              children: [(0, xI.jsx)(cI.b, {
                name: "user-group"
              }), WI("achievements:earnedWith", {
                name: RI.companion
              })]
            })]
          })]
        })]
      })
    }

    function HI(II) {
      let {
        secrets: RI
      } = II;
      const {
        t: sI,
        selectedLanguage: WI
      } = (0, OI.H)();
      return (0, xI.jsxs)("div", {
        className: "AchievementRow Locked AchievementSecretsRow",
        children: [(0, xI.jsx)(qI.c, {
          className: "AchievementRowIcon",
          scope: RI[0].scope,
          id: RI[0].id,
          locked: !0,
          hidden: !0
        }), (0, xI.jsxs)("div", {
          className: "AchievementRowBody",
          children: [(0, xI.jsx)("span", {
            className: "AchievementRowTitle",
            children: 1 === RI.length ? sI("achievements:secretCountOne") : sI("achievements:secretCountMany", {
              count: RI.length.toLocaleString(WI.code)
            })
          }), (0, bI.j)(RI).map((II => {
            let [RI, QI] = II;
            return (0, xI.jsx)("span", {
              className: "AchievementRowDescription",
              children: 1 === QI ? sI("achievements:secretHint", {
                hint: RI
              }) : sI("achievements:secretHintShared", {
                hint: RI,
                count: QI.toLocaleString(WI.code)
              })
            }, RI)
          }))]
        })]
      })
    }
    var pI = sI(39398);
    const vI = 6;

    function KI(II) {
      var RI;
      let {
        gameNameWithVariation: sI,
        inEventPanel: WI
      } = II;
      const QI = function(II) {
          var RI;
          return null !== (RI = gI.i.getAchievementSetsForGame((0, eI.f)(II, !0))[0]) && void 0 !== RI ? RI : null
        }(sI),
        TI = (0, pI.f)(QI && {
          achScope: QI.scope
        }),
        OI = "loaded" === TI.status ? TI.response : null;
      return QI && null !== (null === OI || void 0 === OI ? void 0 : OI.achView) && (0, MI.h)(null !== (RI = null === OI || void 0 === OI ? void 0 : OI.achReleasedScopes) && void 0 !== RI ? RI : MI.c.releasedSets, QI.scope) ? (0, xI.jsx)(rI, {
        set: QI,
        response: OI,
        inEventPanel: WI
      }) : null
    }

    function rI(II) {
      let {
        set: RI,
        response: sI,
        inEventPanel: QI
      } = II;
      const {
        t: eI,
        selectedLanguage: gI
      } = (0, OI.H)(), [qI, XI] = (0, WI.useState)(!1), wI = (0, WI.useMemo)((() => function(II) {
        var RI, sI, WI, QI, TI, eI, gI, OI;
        return (0, lI.b)({
          hasRecord: null !== II,
          releasedScopes: null !== (RI = null === II || void 0 === II ? void 0 : II.achReleasedScopes) && void 0 !== RI ? RI : MI.c.releasedSets,
          scopes: [],
          rewardScopes: [],
          unlocks: null !== (sI = null === II || void 0 === II || null === (WI = II.achOwnSet) || void 0 === WI ? void 0 : WI.achUnlocks) && void 0 !== sI ? sI : {},
          claims: null !== (QI = null === II || void 0 === II || null === (TI = II.achOwnSet) || void 0 === TI ? void 0 : TI.achClaims) && void 0 !== QI ? QI : {},
          counters: null !== (eI = null === II || void 0 === II || null === (gI = II.achOwnSet) || void 0 === gI ? void 0 : gI.achCounters) && void 0 !== eI ? eI : {},
          showcase: null !== (OI = null === II || void 0 === II ? void 0 : II.achView.achShowcase) && void 0 !== OI ? OI : [],
          creatorGames: [],
          creatorSet: null,
          companions: {}
        })
      }(sI)), [sI]), EI = (0, bI.m)(wI, RI), kI = EI.filter((II => !II.hidden)), pI = EI.filter((II => II.hidden)), KI = (0, bI.s)(wI, RI), rI = {
        claims: null,
        saveShowcase: null,
        rarities: (0, zI.c)(),
        friends: null
      }, dI = kI.length > vI || pI.length > 0;
      return (0, xI.jsx)("section", {
        className: TI()("GameAchievementsPanel", {
          InEventPanel: QI
        }),
        children: (0, xI.jsxs)("div", {
          className: "GameAchievementsPanelCard",
          children: [(0, xI.jsxs)("div", {
            className: "GameAchievementsPanelHeader",
            children: [(0, xI.jsxs)("h2", {
              className: "GameAchievementsPanelTitle",
              children: [(0, xI.jsx)(cI.b, {
                name: "trophy"
              }), eI("achievements:tab")]
            }), null !== sI && (0, xI.jsx)(JI.e, {
              value: KI.unlocked,
              target: KI.total,
              compact: !0
            }), null === sI && (0, xI.jsx)("span", {
              className: "GameAchievementsPanelCount",
              children: eI("achievements:gameToEarn", {
                count: KI.total.toLocaleString(gI.code)
              })
            })]
          }), (0, xI.jsxs)("div", {
            className: "GameAchievementsPanelList",
            children: [(qI ? kI : kI.slice(0, vI)).map((II => (0, xI.jsx)(SI, {
              view: II,
              context: rI
            }, II.key))), qI && pI.length > 0 && (0, xI.jsx)(HI, {
              secrets: pI
            })]
          }), dI && (0, xI.jsx)(AI.V, {
            className: "GameAchievementsPanelMore SmallTextLight",
            onClick: () => {
              XI(!qI)
            },
            children: qI ? eI("achievements:showLess") : eI("achievements:showAll", {
              count: EI.length.toLocaleString(gI.code)
            })
          })]
        })
      })
    }
  },
  36703: (II, RI, sI) => {
    sI.d(RI, {
      c: () => WI
    });
    const WI = 10
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);