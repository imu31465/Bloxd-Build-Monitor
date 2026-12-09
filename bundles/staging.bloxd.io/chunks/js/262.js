export const id = 262;
export const ids = [259, 262];
export const modules = {
  55351: (tt, pt, ht) => {
    ht.r(pt), ht.d(pt, {
      GameAchievementsPanel: () => Xt,
      default: () => lt
    });
    ht(40208);
    var Lt = ht(64),
      Rt = ht(1330),
      At = ht.n(Rt),
      bt = ht(1300),
      Ut = ht(40227),
      Gt = ht(45738),
      et = ht(1418),
      kt = ht(45731),
      mt = ht(1762),
      Tt = ht(1679),
      Ot = ht(45745),
      rt = ht(45788),
      ft = (ht(45809), ht(4137)),
      Kt = ht(40222),
      it = ht(45770),
      qt = ht(45781),
      ot = ht(45796),
      It = ht(40239),
      Qt = ht(1504);

    function Yt(tt) {
      let {
        view: pt,
        className: ht
      } = tt;
      const {
        t: Lt
      } = (0, et.A)(), Rt = (0, It.n)(Lt, pt);
      return null !== Rt && (0, Qt.jsx)("span", {
        className: At()("AchievementProgressNote", ht),
        title: Lt("achievements:progressLimitDetail"),
        children: Rt
      })
    }
    var Bt = ht(45756);

    function Dt(tt) {
      let {
        view: pt,
        context: ht
      } = tt;
      const {
        t: Lt,
        selectedLanguage: Rt
      } = (0, et.A)(), bt = null === pt.unlockedAt, Ut = (0, It.j)(Lt, pt), Gt = bt || pt.toClaim ? (0, It.L)(Lt, Rt.code, pt.xp) : null, kt = ht.rarities.get(pt.key), mt = (0, qt.j)(Lt, Rt.code, pt, Date.now()), Ot = null === ht.claims && pt.scope !== ft.db ? Lt("achievements:claimIn", {
        game: (0, It.t)(Lt, pt.scope)
      }) : Lt("achievements:toClaimTag");
      return (0, Qt.jsxs)("div", {
        className: At()("AchievementRow", (0, it.e)(pt.difficulty), {
          Locked: bt
        }),
        children: [(0, Qt.jsx)(Kt.e, {
          className: "AchievementRowIcon",
          scope: pt.scope,
          id: pt.id,
          locked: bt,
          hidden: pt.hidden
        }), (0, Qt.jsxs)("div", {
          className: "AchievementRowBody",
          children: [(0, Qt.jsxs)("div", {
            className: "AchievementRowHeading",
            children: [(0, Qt.jsxs)("span", {
              className: "AchievementRowTitle",
              children: [(0, It.B)(Lt, pt), pt.tier && (0, Qt.jsx)("span", {
                className: "AchievementRowTier",
                title: (0, It.v)(Lt, pt.tier),
                children: `${(0,Bt.y)(pt.tier.index)}/${(0,Bt.y)(pt.tier.count)}`
              })]
            }), null !== Gt && (0, Qt.jsx)("span", {
              className: "AchievementRowXp",
              children: Gt
            }), (0, Qt.jsx)(it.b, {
              difficulty: pt.difficulty
            })]
          }), Ut && (0, Qt.jsx)("span", {
            className: "AchievementRowDescription",
            children: Ut
          }), (0, Qt.jsx)(Yt, {
            view: pt
          }), (0, Qt.jsxs)("div", {
            className: "AchievementRowMeta",
            children: [pt.progress && (0, Qt.jsx)(rt.b, {
              value: pt.progress.value,
              target: pt.progress.target
            }), !bt && (0, Qt.jsx)("span", {
              children: Lt("achievements:unlockedOn", {
                date: (0, It.d)(Rt.code, pt.unlockedAt)
              })
            }), pt.toClaim && (0, Qt.jsx)("span", {
              className: "AchievementRowToClaim",
              children: Ot
            }), null !== mt && (0, Qt.jsx)("span", {
              children: mt
            }), kt && (0, Qt.jsx)(ot.e, {
              rarity: kt
            }), null !== pt.companion && (0, Qt.jsxs)("span", {
              className: "AchievementRowCompanion",
              children: [(0, Qt.jsx)(Tt.e, {
                name: "user-group"
              }), Lt("achievements:earnedWith", {
                name: pt.companion
              })]
            })]
          })]
        })]
      })
    }

    function Mt(tt) {
      let {
        secrets: pt
      } = tt;
      const {
        t: ht,
        selectedLanguage: Lt
      } = (0, et.A)();
      return (0, Qt.jsxs)("div", {
        className: "AchievementRow Locked AchievementSecretsRow",
        children: [(0, Qt.jsx)(Kt.e, {
          className: "AchievementRowIcon",
          scope: pt[0].scope,
          id: pt[0].id,
          locked: !0,
          hidden: !0
        }), (0, Qt.jsxs)("div", {
          className: "AchievementRowBody",
          children: [(0, Qt.jsx)("span", {
            className: "AchievementRowTitle",
            children: 1 === pt.length ? ht("achievements:secretCountOne") : ht("achievements:secretCountMany", {
              count: pt.length.toLocaleString(Lt.code)
            })
          }), (0, Bt.k)(pt).map((tt => {
            let [pt, Rt] = tt;
            return (0, Qt.jsx)("span", {
              className: "AchievementRowDescription",
              children: 1 === Rt ? ht("achievements:secretHint", {
                hint: pt
              }) : ht("achievements:secretHintShared", {
                hint: pt,
                count: Rt.toLocaleString(Lt.code)
              })
            }, pt)
          }))]
        })]
      })
    }
    var Ct = ht(40250);
    const jt = 6;

    function lt(tt) {
      var pt;
      let {
        gameNameWithVariation: ht,
        inEventPanel: Lt
      } = tt;
      const Rt = function(tt) {
          var pt;
          return null !== (pt = Ut.g.getAchievementSetsForGame((0, bt.e)(tt, !0))[0]) && void 0 !== pt ? pt : null
        }(ht),
        At = (0, Ct.d)(Rt && {
          achScope: Rt.scope
        }),
        et = "loaded" === At.status ? At.response : null;
      return Rt && null !== (null === et || void 0 === et ? void 0 : et.achView) && (0, Gt.i)(null !== (pt = null === et || void 0 === et ? void 0 : et.achReleasedScopes) && void 0 !== pt ? pt : Gt.e.releasedSets, Rt.scope) ? (0, Qt.jsx)(Xt, {
        set: Rt,
        response: et,
        inEventPanel: Lt
      }) : null
    }

    function Xt(tt) {
      let {
        set: pt,
        response: ht,
        inEventPanel: Rt
      } = tt;
      const {
        t: bt,
        selectedLanguage: Ut
      } = (0, et.A)(), [ft, Kt] = (0, Lt.useState)(!1), it = (0, Lt.useMemo)((() => function(tt) {
        var pt, ht, Lt, Rt, At, bt, Ut, et;
        return (0, kt.d)({
          hasRecord: null !== tt,
          releasedScopes: null !== (pt = null === tt || void 0 === tt ? void 0 : tt.achReleasedScopes) && void 0 !== pt ? pt : Gt.e.releasedSets,
          scopes: [],
          rewardScopes: [],
          unlocks: null !== (ht = null === tt || void 0 === tt || null === (Lt = tt.achOwnSet) || void 0 === Lt ? void 0 : Lt.achUnlocks) && void 0 !== ht ? ht : {},
          claims: null !== (Rt = null === tt || void 0 === tt || null === (At = tt.achOwnSet) || void 0 === At ? void 0 : At.achClaims) && void 0 !== Rt ? Rt : {},
          counters: null !== (bt = null === tt || void 0 === tt || null === (Ut = tt.achOwnSet) || void 0 === Ut ? void 0 : Ut.achCounters) && void 0 !== bt ? bt : {},
          showcase: null !== (et = null === tt || void 0 === tt ? void 0 : tt.achView.achShowcase) && void 0 !== et ? et : [],
          creatorGames: [],
          creatorSet: null,
          companions: {}
        })
      }(ht)), [ht]), qt = (0, Bt.n)(it, pt), ot = qt.filter((tt => !tt.hidden)), It = qt.filter((tt => tt.hidden)), Yt = (0, Bt.w)(it, pt), Ct = {
        claims: null,
        saveShowcase: null,
        rarities: (0, Ot.d)(),
        friends: null
      }, lt = ot.length > jt || It.length > 0;
      return 0 === qt.length ? null : (0, Qt.jsx)("section", {
        className: At()("GameAchievementsPanel", {
          InEventPanel: Rt
        }),
        children: (0, Qt.jsxs)("div", {
          className: "GameAchievementsPanelCard",
          children: [(0, Qt.jsxs)("div", {
            className: "GameAchievementsPanelHeader",
            children: [(0, Qt.jsxs)("h2", {
              className: "GameAchievementsPanelTitle",
              children: [(0, Qt.jsx)(Tt.e, {
                name: "trophy"
              }), bt("achievements:tab")]
            }), null !== ht && Yt.total > 0 && (0, Qt.jsx)(rt.b, {
              value: Yt.unlocked,
              target: Yt.total,
              compact: !0
            }), null === ht && Yt.total > 0 && (0, Qt.jsx)("span", {
              className: "GameAchievementsPanelCount",
              children: bt("achievements:gameToEarn", {
                count: Yt.total.toLocaleString(Ut.code)
              })
            })]
          }), (0, Qt.jsxs)("div", {
            className: "GameAchievementsPanelList",
            children: [(ft ? ot : ot.slice(0, jt)).map((tt => (0, Qt.jsx)(Dt, {
              view: tt,
              context: Ct
            }, tt.key))), ft && It.length > 0 && (0, Qt.jsx)(Mt, {
              secrets: It
            })]
          }), lt && (0, Qt.jsx)(mt.S, {
            className: "GameAchievementsPanelMore SmallTextLight",
            onClick: () => {
              Kt(!ft)
            },
            children: ft ? bt("achievements:showLess") : bt("achievements:showAll", {
              count: qt.length.toLocaleString(Ut.code)
            })
          })]
        })
      })
    }
  },
  37529: (tt, pt, ht) => {
    ht.d(pt, {
      d: () => Lt
    });
    const Lt = 10
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);