export const id = 305;
export const ids = [303, 305];
export const modules = {
  44112: (ee, Pe, Ne) => {
    Ne.r(Pe), Ne.d(Pe, {
      GameAchievementsPanel: () => Je,
      default: () => De
    });
    Ne(41603);
    var Me = Ne(64),
      qe = Ne(1373),
      ye = Ne.n(qe),
      Ye = Ne(1341),
      te = Ne(38434),
      le = Ne(44120),
      se = Ne(1535),
      Qe = Ne(44114),
      xe = Ne(1623),
      Re = Ne(1974),
      Le = Ne(1874),
      me = Ne(44133),
      he = Ne(44157),
      ue = (Ne(44164), Ne(4456)),
      He = Ne(38421),
      Xe = Ne(44173),
      de = Ne(44180),
      Ve = Ne(44197),
      Fe = Ne(41614),
      Se = Ne(1411);

    function Ze(ee) {
      let {
        view: Pe,
        className: Ne
      } = ee;
      const {
        t: Me
      } = (0, se.D)(), qe = (0, Fe.r)(Me, Pe);
      return null !== qe && (0, Se.jsx)("span", {
        className: ye()("AchievementProgressNote", Ne),
        title: Me("achievements:progressLimitDetail"),
        children: qe
      })
    }
    var je = Ne(44193);

    function Ke(ee) {
      let {
        view: Pe,
        context: Ne
      } = ee;
      const {
        t: Me,
        selectedLanguage: qe
      } = (0, se.D)(), Ye = null === Pe.unlockedAt, te = (0, Fe.i)(Me, Pe), le = Ye || Pe.toClaim ? (0, Fe.O)(Me, qe.code, Pe.xp) : null, Qe = Ne.rarities.get(Pe.key), Re = (0, de.m)(Me, qe.code, Pe, Date.now()), me = null === Ne.claims && Pe.scope !== ue.ob ? Me("achievements:claimIn", {
        game: (0, Fe.w)(Me, Pe.scope)
      }) : Me("achievements:toClaimTag");
      return (0, Se.jsxs)(xe.e, {
        level: 2,
        surface: Ye ? "panel" : "card",
        className: ye()("AchievementRow", (0, Xe.d)(Pe.difficulty), {
          Locked: Ye
        }),
        children: [(0, Se.jsx)(He.e, {
          className: "AchievementRowIcon",
          scope: Pe.scope,
          id: Pe.id,
          locked: Ye,
          hidden: Pe.hidden
        }), (0, Se.jsxs)("div", {
          className: "AchievementRowBody",
          children: [(0, Se.jsxs)("div", {
            className: "AchievementRowHeading",
            children: [(0, Se.jsxs)("span", {
              className: "AchievementRowTitle",
              children: [(0, Fe.H)(Me, Pe), Pe.tier && (0, Se.jsx)("span", {
                className: "AchievementRowTier",
                title: (0, Fe.A)(Me, Pe.tier),
                children: `${(0,je.D)(Pe.tier.index)}/${(0,je.D)(Pe.tier.count)}`
              })]
            }), null !== le && (0, Se.jsx)("span", {
              className: "AchievementRowXp",
              children: le
            }), (0, Se.jsx)(Xe.b, {
              difficulty: Pe.difficulty
            })]
          }), te && (0, Se.jsx)("span", {
            className: "AchievementRowDescription",
            children: te
          }), (0, Se.jsx)(Ze, {
            view: Pe
          }), (0, Se.jsxs)("div", {
            className: "AchievementRowMeta",
            children: [Pe.progress && (0, Se.jsx)(he.b, {
              value: Pe.progress.value,
              target: Pe.progress.target
            }), !Ye && (0, Se.jsx)("span", {
              children: Me("achievements:unlockedOn", {
                date: (0, Fe.d)(qe.code, Pe.unlockedAt)
              })
            }), Pe.toClaim && (0, Se.jsx)("span", {
              className: "AchievementRowToClaim",
              children: me
            }), null !== Re && (0, Se.jsx)("span", {
              children: Re
            }), Qe && (0, Se.jsx)(Ve.c, {
              rarity: Qe
            }), null !== Pe.companion && (0, Se.jsxs)("span", {
              className: "AchievementRowCompanion",
              children: [(0, Se.jsx)(Le.b, {
                name: "user-group"
              }), Me("achievements:earnedWith", {
                name: Pe.companion
              })]
            })]
          })]
        })]
      })
    }

    function ze(ee) {
      let {
        secrets: Pe
      } = ee;
      const {
        t: Ne,
        selectedLanguage: Me
      } = (0, se.D)();
      return (0, Se.jsxs)(xe.e, {
        level: 2,
        surface: "panel",
        className: "AchievementRow Locked AchievementSecretsRow",
        children: [(0, Se.jsx)(He.e, {
          className: "AchievementRowIcon",
          scope: Pe[0].scope,
          id: Pe[0].id,
          locked: !0,
          hidden: !0
        }), (0, Se.jsxs)("div", {
          className: "AchievementRowBody",
          children: [(0, Se.jsx)("span", {
            className: "AchievementRowTitle",
            children: 1 === Pe.length ? Ne("achievements:secretCountOne") : Ne("achievements:secretCountMany", {
              count: Pe.length.toLocaleString(Me.code)
            })
          }), (0, je.l)(Pe).map((ee => {
            let [Pe, qe] = ee;
            return (0, Se.jsx)("span", {
              className: "AchievementRowDescription",
              children: 1 === qe ? Ne("achievements:secretHint", {
                hint: Pe
              }) : Ne("achievements:secretHintShared", {
                hint: Pe,
                count: qe.toLocaleString(Me.code)
              })
            }, Pe)
          }))]
        })]
      })
    }
    var We = Ne(41622);
    const ke = 6;

    function De(ee) {
      var Pe;
      let {
        gameNameWithVariation: Ne,
        inEventPanel: Me
      } = ee;
      const qe = function(ee) {
          var Pe;
          return null !== (Pe = te.c.getAchievementSetsForGame((0, Ye.e)(ee, !0))[0]) && void 0 !== Pe ? Pe : null
        }(Ne),
        ye = (0, We.h)(qe && {
          achScope: qe.scope
        }),
        se = "loaded" === ye.status ? ye.response : null;
      return qe && null !== (null === se || void 0 === se ? void 0 : se.achView) && (0, le.k)(null !== (Pe = null === se || void 0 === se ? void 0 : se.achReleasedScopes) && void 0 !== Pe ? Pe : le.e.releasedSets, qe.scope) ? (0, Se.jsx)(Je, {
        set: qe,
        response: se,
        inEventPanel: Me
      }) : null
    }

    function Je(ee) {
      let {
        set: Pe,
        response: Ne,
        inEventPanel: qe
      } = ee;
      const {
        t: Ye,
        selectedLanguage: te
      } = (0, se.D)(), [ue, He] = (0, Me.useState)(!1), Xe = (0, Me.useMemo)((() => function(ee) {
        var Pe, Ne, Me, qe, ye, Ye, te, se;
        return (0, Qe.c)({
          hasRecord: null !== ee,
          releasedScopes: null !== (Pe = null === ee || void 0 === ee ? void 0 : ee.achReleasedScopes) && void 0 !== Pe ? Pe : le.e.releasedSets,
          scopes: [],
          rewardScopes: [],
          unlocks: null !== (Ne = null === ee || void 0 === ee || null === (Me = ee.achOwnSet) || void 0 === Me ? void 0 : Me.achUnlocks) && void 0 !== Ne ? Ne : {},
          claims: null !== (qe = null === ee || void 0 === ee || null === (ye = ee.achOwnSet) || void 0 === ye ? void 0 : ye.achClaims) && void 0 !== qe ? qe : {},
          counters: null !== (Ye = null === ee || void 0 === ee || null === (te = ee.achOwnSet) || void 0 === te ? void 0 : te.achCounters) && void 0 !== Ye ? Ye : {},
          showcase: null !== (se = null === ee || void 0 === ee ? void 0 : ee.achView.achShowcase) && void 0 !== se ? se : [],
          creatorGames: [],
          creatorSet: null,
          companions: {}
        })
      }(Ne)), [Ne]), de = (0, je.p)(Xe, Pe), Ve = de.filter((ee => !ee.hidden)), Fe = de.filter((ee => ee.hidden)), Ze = (0, je.z)(Xe, Pe), We = {
        claims: null,
        saveShowcase: null,
        rarities: (0, me.b)(),
        friends: null
      }, De = Ve.length > ke || Fe.length > 0;
      return 0 === de.length ? null : (0, Se.jsx)("section", {
        className: ye()("GameAchievementsPanel", {
          InEventPanel: qe
        }),
        children: (0, Se.jsxs)(xe.e, {
          level: 3,
          size: "medium",
          surface: "panel",
          className: "GameAchievementsPanelCard",
          children: [(0, Se.jsxs)("div", {
            className: "GameAchievementsPanelHeader",
            children: [(0, Se.jsxs)("h2", {
              className: "GameAchievementsPanelTitle",
              children: [(0, Se.jsx)(Le.b, {
                name: "trophy"
              }), Ye("achievements:tab")]
            }), null !== Ne && Ze.total > 0 && (0, Se.jsx)(he.b, {
              value: Ze.unlocked,
              target: Ze.total,
              compact: !0
            }), null === Ne && Ze.total > 0 && (0, Se.jsx)("span", {
              className: "GameAchievementsPanelCount",
              children: Ye("achievements:gameToEarn", {
                count: Ze.total.toLocaleString(te.code)
              })
            })]
          }), (0, Se.jsxs)("div", {
            className: "GameAchievementsPanelList",
            children: [(ue ? Ve : Ve.slice(0, ke)).map((ee => (0, Se.jsx)(Ke, {
              view: ee,
              context: We
            }, ee.key))), ue && Fe.length > 0 && (0, Se.jsx)(ze, {
              secrets: Fe
            })]
          }), De && (0, Se.jsx)(Re.Z, {
            className: "GameAchievementsPanelMore SmallTextLight",
            onClick: () => {
              He(!ue)
            },
            children: ue ? Ye("achievements:showLess") : Ye("achievements:showAll", {
              count: de.length.toLocaleString(te.code)
            })
          })]
        })
      })
    }
  },
  39051: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      c: () => Me
    });
    const Me = 10
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);