export const id = 304;
export const ids = [302, 304];
export const modules = {
  44226: (OO, DO, MO) => {
    MO.r(DO), MO.d(DO, {
      GameAchievementsPanel: () => iO,
      default: () => yO
    });
    MO(41639);
    var TO = MO(63),
      SO = MO(1348),
      HO = MO.n(SO),
      IO = MO(1309),
      uO = MO(38497),
      kO = MO(44242),
      aO = MO(1489),
      QO = MO(44231),
      LO = MO(1564),
      gO = MO(1940),
      zO = MO(1844),
      EO = MO(44258),
      PO = MO(44284),
      xO = (MO(44287), MO(4412)),
      XO = MO(38485),
      pO = MO(44296),
      wO = MO(44299),
      CO = MO(44309),
      ZO = MO(41655),
      KO = MO(1386);

    function UO(OO) {
      let {
        view: DO,
        className: MO
      } = OO;
      const {
        t: TO
      } = (0, aO.E)(), SO = (0, ZO.v)(TO, DO);
      return null !== SO && (0, KO.jsx)("span", {
        className: HO()("AchievementProgressNote", MO),
        title: TO("achievements:progressLimitDetail"),
        children: SO
      })
    }
    var sO = MO(44304);

    function AO(OO) {
      let {
        view: DO,
        context: MO
      } = OO;
      const {
        t: TO,
        selectedLanguage: SO
      } = (0, aO.E)(), IO = null === DO.unlockedAt, uO = (0, ZO.m)(TO, DO), kO = IO || DO.toClaim ? (0, ZO.W)(TO, SO.code, DO.xp) : null, QO = MO.rarities.get(DO.key), gO = (0, wO.k)(TO, SO.code, DO, Date.now()), EO = null === MO.claims && DO.scope !== xO.ab ? TO("achievements:claimIn", {
        game: (0, ZO.z)(TO, DO.scope)
      }) : TO("achievements:toClaimTag");
      return (0, KO.jsxs)(LO.b, {
        level: 2,
        surface: IO ? "panel" : "card",
        className: HO()("AchievementRow", (0, pO.d)(DO.difficulty), {
          Locked: IO
        }),
        children: [(0, KO.jsx)(XO.c, {
          className: "AchievementRowIcon",
          scope: DO.scope,
          id: DO.id,
          locked: IO,
          hidden: DO.hidden
        }), (0, KO.jsxs)("div", {
          className: "AchievementRowBody",
          children: [(0, KO.jsxs)("div", {
            className: "AchievementRowHeading",
            children: [(0, KO.jsxs)("span", {
              className: "AchievementRowTitle",
              children: [(0, ZO.I)(TO, DO), DO.tier && (0, KO.jsx)("span", {
                className: "AchievementRowTier",
                title: (0, ZO.C)(TO, DO.tier),
                children: `${(0,sO.A)(DO.tier.index)}/${(0,sO.A)(DO.tier.count)}`
              })]
            }), null !== kO && (0, KO.jsx)("span", {
              className: "AchievementRowXp",
              children: kO
            }), (0, KO.jsx)(pO.c, {
              difficulty: DO.difficulty
            })]
          }), uO && (0, KO.jsx)("span", {
            className: "AchievementRowDescription",
            children: uO
          }), (0, KO.jsx)(UO, {
            view: DO
          }), (0, KO.jsxs)("div", {
            className: "AchievementRowMeta",
            children: [DO.progress && (0, KO.jsx)(PO.b, {
              value: DO.progress.value,
              target: DO.progress.target
            }), !IO && (0, KO.jsx)("span", {
              children: TO("achievements:unlockedOn", {
                date: (0, ZO.e)(SO.code, DO.unlockedAt)
              })
            }), DO.toClaim && (0, KO.jsx)("span", {
              className: "AchievementRowToClaim",
              children: EO
            }), null !== gO && (0, KO.jsx)("span", {
              children: gO
            }), QO && (0, KO.jsx)(CO.b, {
              rarity: QO
            }), null !== DO.companion && (0, KO.jsxs)("span", {
              className: "AchievementRowCompanion",
              children: [(0, KO.jsx)(zO.b, {
                name: "user-group"
              }), TO("achievements:earnedWith", {
                name: DO.companion
              })]
            })]
          })]
        })]
      })
    }

    function RO(OO) {
      let {
        secrets: DO
      } = OO;
      const {
        t: MO,
        selectedLanguage: TO
      } = (0, aO.E)();
      return (0, KO.jsxs)(LO.b, {
        level: 2,
        surface: "panel",
        className: "AchievementRow Locked AchievementSecretsRow",
        children: [(0, KO.jsx)(XO.c, {
          className: "AchievementRowIcon",
          scope: DO[0].scope,
          id: DO[0].id,
          locked: !0,
          hidden: !0
        }), (0, KO.jsxs)("div", {
          className: "AchievementRowBody",
          children: [(0, KO.jsx)("span", {
            className: "AchievementRowTitle",
            children: 1 === DO.length ? MO("achievements:secretCountOne") : MO("achievements:secretCountMany", {
              count: DO.length.toLocaleString(TO.code)
            })
          }), (0, sO.p)(DO).map((OO => {
            let [DO, SO] = OO;
            return (0, KO.jsx)("span", {
              className: "AchievementRowDescription",
              children: 1 === SO ? MO("achievements:secretHint", {
                hint: DO
              }) : MO("achievements:secretHintShared", {
                hint: DO,
                count: SO.toLocaleString(TO.code)
              })
            }, DO)
          }))]
        })]
      })
    }
    var jO = MO(41666);
    const eO = 6;

    function yO(OO) {
      var DO;
      let {
        gameNameWithVariation: MO,
        inEventPanel: TO
      } = OO;
      const SO = function(OO) {
          var DO;
          return null !== (DO = uO.d.getAchievementSetsForGame((0, IO.i)(OO, !0))[0]) && void 0 !== DO ? DO : null
        }(MO),
        HO = (0, jO.j)(SO && {
          achScope: SO.scope
        }),
        aO = "loaded" === HO.status ? HO.response : null;
      return SO && null !== (null === aO || void 0 === aO ? void 0 : aO.achView) && (0, kO.h)(null !== (DO = null === aO || void 0 === aO ? void 0 : aO.achReleasedScopes) && void 0 !== DO ? DO : kO.c.releasedSets, SO.scope) ? (0, KO.jsx)(iO, {
        set: SO,
        response: aO,
        inEventPanel: TO
      }) : null
    }

    function iO(OO) {
      let {
        set: DO,
        response: MO,
        inEventPanel: SO
      } = OO;
      const {
        t: IO,
        selectedLanguage: uO
      } = (0, aO.E)(), [xO, XO] = (0, TO.useState)(!1), pO = (0, TO.useMemo)((() => function(OO) {
        var DO, MO, TO, SO, HO, IO, uO, aO;
        return (0, QO.b)({
          hasRecord: null !== OO,
          releasedScopes: null !== (DO = null === OO || void 0 === OO ? void 0 : OO.achReleasedScopes) && void 0 !== DO ? DO : kO.c.releasedSets,
          scopes: [],
          rewardScopes: [],
          unlocks: null !== (MO = null === OO || void 0 === OO || null === (TO = OO.achOwnSet) || void 0 === TO ? void 0 : TO.achUnlocks) && void 0 !== MO ? MO : {},
          claims: null !== (SO = null === OO || void 0 === OO || null === (HO = OO.achOwnSet) || void 0 === HO ? void 0 : HO.achClaims) && void 0 !== SO ? SO : {},
          counters: null !== (IO = null === OO || void 0 === OO || null === (uO = OO.achOwnSet) || void 0 === uO ? void 0 : uO.achCounters) && void 0 !== IO ? IO : {},
          showcase: null !== (aO = null === OO || void 0 === OO ? void 0 : OO.achView.achShowcase) && void 0 !== aO ? aO : [],
          creatorGames: [],
          creatorSet: null,
          companions: {}
        })
      }(MO)), [MO]), wO = (0, sO.r)(pO, DO), CO = wO.filter((OO => !OO.hidden)), ZO = wO.filter((OO => OO.hidden)), UO = (0, sO.w)(pO, DO), jO = {
        claims: null,
        saveShowcase: null,
        rarities: (0, EO.d)(),
        friends: null
      }, yO = CO.length > eO || ZO.length > 0;
      return 0 === wO.length ? null : (0, KO.jsx)("section", {
        className: HO()("GameAchievementsPanel", {
          InEventPanel: SO
        }),
        children: (0, KO.jsxs)(LO.b, {
          level: 3,
          size: "medium",
          surface: "panel",
          className: "GameAchievementsPanelCard",
          children: [(0, KO.jsxs)("div", {
            className: "GameAchievementsPanelHeader",
            children: [(0, KO.jsxs)("h2", {
              className: "GameAchievementsPanelTitle",
              children: [(0, KO.jsx)(zO.b, {
                name: "trophy"
              }), IO("achievements:tab")]
            }), null !== MO && UO.total > 0 && (0, KO.jsx)(PO.b, {
              value: UO.unlocked,
              target: UO.total,
              compact: !0
            }), null === MO && UO.total > 0 && (0, KO.jsx)("span", {
              className: "GameAchievementsPanelCount",
              children: IO("achievements:gameToEarn", {
                count: UO.total.toLocaleString(uO.code)
              })
            })]
          }), (0, KO.jsxs)("div", {
            className: "GameAchievementsPanelList",
            children: [(xO ? CO : CO.slice(0, eO)).map((OO => (0, KO.jsx)(AO, {
              view: OO,
              context: jO
            }, OO.key))), xO && ZO.length > 0 && (0, KO.jsx)(RO, {
              secrets: ZO
            })]
          }), yO && (0, KO.jsx)(gO.X, {
            className: "GameAchievementsPanelMore SmallTextLight",
            onClick: () => {
              XO(!xO)
            },
            children: xO ? IO("achievements:showLess") : IO("achievements:showAll", {
              count: wO.length.toLocaleString(uO.code)
            })
          })]
        })
      })
    }
  },
  39102: (OO, DO, MO) => {
    MO.d(DO, {
      e: () => TO
    });
    const TO = 10
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);