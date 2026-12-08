export const id = 257;
export const ids = [254, 257];
export const modules = {
  55252: (PP, JP, RP) => {
    RP.r(JP), RP.d(JP, {
      GameAchievementsPanel: () => mP,
      default: () => WP
    });
    RP(39906);
    var AP = RP(71),
      fP = RP(1337),
      sP = RP.n(fP),
      SP = RP(1316),
      GP = RP(39921),
      lP = RP(45458),
      wP = RP(1442),
      IP = RP(45442),
      gP = RP(1784),
      jP = RP(1706),
      vP = RP(45476),
      yP = RP(45524),
      zP = (RP(45539), RP(4067)),
      pP = RP(39917),
      xP = RP(45504),
      LP = RP(45518),
      HP = RP(45527),
      ZP = RP(39930),
      nP = RP(1536);

    function DP(PP) {
      let {
        view: JP,
        className: RP
      } = PP;
      const {
        t: AP
      } = (0, wP.A)(), fP = (0, ZP.s)(AP, JP);
      return null !== fP && (0, nP.jsx)("span", {
        className: sP()("AchievementProgressNote", RP),
        title: AP("achievements:progressLimitDetail"),
        children: fP
      })
    }
    var TP = RP(45493);

    function hP(PP) {
      let {
        view: JP,
        context: RP
      } = PP;
      const {
        t: AP,
        selectedLanguage: fP
      } = (0, wP.A)(), SP = null === JP.unlockedAt, GP = (0, ZP.l)(AP, JP), lP = SP || JP.toClaim ? (0, ZP.P)(AP, fP.code, JP.xp) : null, IP = RP.rarities.get(JP.key), gP = (0, LP.g)(AP, fP.code, JP, Date.now()), vP = null === RP.claims && JP.scope !== zP.nb ? AP("achievements:claimIn", {
        game: (0, ZP.A)(AP, JP.scope)
      }) : AP("achievements:toClaimTag");
      return (0, nP.jsxs)("div", {
        className: sP()("AchievementRow", (0, xP.e)(JP.difficulty), {
          Locked: SP
        }),
        children: [(0, nP.jsx)(pP.b, {
          className: "AchievementRowIcon",
          scope: JP.scope,
          id: JP.id,
          locked: SP,
          hidden: JP.hidden
        }), (0, nP.jsxs)("div", {
          className: "AchievementRowBody",
          children: [(0, nP.jsxs)("div", {
            className: "AchievementRowHeading",
            children: [(0, nP.jsxs)("span", {
              className: "AchievementRowTitle",
              children: [(0, ZP.J)(AP, JP), JP.tier && (0, nP.jsx)("span", {
                className: "AchievementRowTier",
                title: (0, ZP.E)(AP, JP.tier),
                children: `${(0,TP.u)(JP.tier.index)}/${(0,TP.u)(JP.tier.count)}`
              })]
            }), null !== lP && (0, nP.jsx)("span", {
              className: "AchievementRowXp",
              children: lP
            }), (0, nP.jsx)(xP.d, {
              difficulty: JP.difficulty
            })]
          }), GP && (0, nP.jsx)("span", {
            className: "AchievementRowDescription",
            children: GP
          }), (0, nP.jsx)(DP, {
            view: JP
          }), (0, nP.jsxs)("div", {
            className: "AchievementRowMeta",
            children: [JP.progress && (0, nP.jsx)(yP.b, {
              value: JP.progress.value,
              target: JP.progress.target
            }), !SP && (0, nP.jsx)("span", {
              children: AP("achievements:unlockedOn", {
                date: (0, ZP.c)(fP.code, JP.unlockedAt)
              })
            }), JP.toClaim && (0, nP.jsx)("span", {
              className: "AchievementRowToClaim",
              children: vP
            }), null !== gP && (0, nP.jsx)("span", {
              children: gP
            }), IP && (0, nP.jsx)(HP.c, {
              rarity: IP
            }), null !== JP.companion && (0, nP.jsxs)("span", {
              className: "AchievementRowCompanion",
              children: [(0, nP.jsx)(jP.b, {
                name: "user-group"
              }), AP("achievements:earnedWith", {
                name: JP.companion
              })]
            })]
          })]
        })]
      })
    }

    function aP(PP) {
      let {
        secrets: JP
      } = PP;
      const {
        t: RP,
        selectedLanguage: AP
      } = (0, wP.A)();
      return (0, nP.jsxs)("div", {
        className: "AchievementRow Locked AchievementSecretsRow",
        children: [(0, nP.jsx)(pP.b, {
          className: "AchievementRowIcon",
          scope: JP[0].scope,
          id: JP[0].id,
          locked: !0,
          hidden: !0
        }), (0, nP.jsxs)("div", {
          className: "AchievementRowBody",
          children: [(0, nP.jsx)("span", {
            className: "AchievementRowTitle",
            children: 1 === JP.length ? RP("achievements:secretCountOne") : RP("achievements:secretCountMany", {
              count: JP.length.toLocaleString(AP.code)
            })
          }), (0, TP.k)(JP).map((PP => {
            let [JP, fP] = PP;
            return (0, nP.jsx)("span", {
              className: "AchievementRowDescription",
              children: 1 === fP ? RP("achievements:secretHint", {
                hint: JP
              }) : RP("achievements:secretHintShared", {
                hint: JP,
                count: fP.toLocaleString(AP.code)
              })
            }, JP)
          }))]
        })]
      })
    }
    var YP = RP(39941);
    const iP = 6;

    function WP(PP) {
      var JP;
      let {
        gameNameWithVariation: RP,
        inEventPanel: AP
      } = PP;
      const fP = function(PP) {
          var JP;
          return null !== (JP = GP.g.getAchievementSetsForGame((0, SP.f)(PP, !0))[0]) && void 0 !== JP ? JP : null
        }(RP),
        sP = (0, YP.f)(fP && {
          achScope: fP.scope
        }),
        wP = "loaded" === sP.status ? sP.response : null;
      return fP && null !== (null === wP || void 0 === wP ? void 0 : wP.achView) && (0, lP.h)(null !== (JP = null === wP || void 0 === wP ? void 0 : wP.achReleasedScopes) && void 0 !== JP ? JP : lP.e.releasedSets, fP.scope) ? (0, nP.jsx)(mP, {
        set: fP,
        response: wP,
        inEventPanel: AP
      }) : null
    }

    function mP(PP) {
      let {
        set: JP,
        response: RP,
        inEventPanel: fP
      } = PP;
      const {
        t: SP,
        selectedLanguage: GP
      } = (0, wP.A)(), [zP, pP] = (0, AP.useState)(!1), xP = (0, AP.useMemo)((() => function(PP) {
        var JP, RP, AP, fP, sP, SP, GP, wP;
        return (0, IP.c)({
          hasRecord: null !== PP,
          releasedScopes: null !== (JP = null === PP || void 0 === PP ? void 0 : PP.achReleasedScopes) && void 0 !== JP ? JP : lP.e.releasedSets,
          scopes: [],
          rewardScopes: [],
          unlocks: null !== (RP = null === PP || void 0 === PP || null === (AP = PP.achOwnSet) || void 0 === AP ? void 0 : AP.achUnlocks) && void 0 !== RP ? RP : {},
          claims: null !== (fP = null === PP || void 0 === PP || null === (sP = PP.achOwnSet) || void 0 === sP ? void 0 : sP.achClaims) && void 0 !== fP ? fP : {},
          counters: null !== (SP = null === PP || void 0 === PP || null === (GP = PP.achOwnSet) || void 0 === GP ? void 0 : GP.achCounters) && void 0 !== SP ? SP : {},
          showcase: null !== (wP = null === PP || void 0 === PP ? void 0 : PP.achView.achShowcase) && void 0 !== wP ? wP : [],
          creatorGames: [],
          creatorSet: null,
          companions: {}
        })
      }(RP)), [RP]), LP = (0, TP.m)(xP, JP), HP = LP.filter((PP => !PP.hidden)), ZP = LP.filter((PP => PP.hidden)), DP = (0, TP.s)(xP, JP), YP = {
        claims: null,
        saveShowcase: null,
        rarities: (0, vP.c)(),
        friends: null
      }, WP = HP.length > iP || ZP.length > 0;
      return 0 === LP.length ? null : (0, nP.jsx)("section", {
        className: sP()("GameAchievementsPanel", {
          InEventPanel: fP
        }),
        children: (0, nP.jsxs)("div", {
          className: "GameAchievementsPanelCard",
          children: [(0, nP.jsxs)("div", {
            className: "GameAchievementsPanelHeader",
            children: [(0, nP.jsxs)("h2", {
              className: "GameAchievementsPanelTitle",
              children: [(0, nP.jsx)(jP.b, {
                name: "trophy"
              }), SP("achievements:tab")]
            }), null !== RP && DP.total > 0 && (0, nP.jsx)(yP.b, {
              value: DP.unlocked,
              target: DP.total,
              compact: !0
            }), null === RP && DP.total > 0 && (0, nP.jsx)("span", {
              className: "GameAchievementsPanelCount",
              children: SP("achievements:gameToEarn", {
                count: DP.total.toLocaleString(GP.code)
              })
            })]
          }), (0, nP.jsxs)("div", {
            className: "GameAchievementsPanelList",
            children: [(zP ? HP : HP.slice(0, iP)).map((PP => (0, nP.jsx)(hP, {
              view: PP,
              context: YP
            }, PP.key))), zP && ZP.length > 0 && (0, nP.jsx)(aP, {
              secrets: ZP
            })]
          }), WP && (0, nP.jsx)(gP.O, {
            className: "GameAchievementsPanelMore SmallTextLight",
            onClick: () => {
              pP(!zP)
            },
            children: zP ? SP("achievements:showLess") : SP("achievements:showAll", {
              count: LP.length.toLocaleString(GP.code)
            })
          })]
        })
      })
    }
  },
  37218: (PP, JP, RP) => {
    RP.d(JP, {
      e: () => AP
    });
    const AP = 10
  }
};
Object.freeze(modules);
for (const PP in modules) Object.freeze(modules[PP]);