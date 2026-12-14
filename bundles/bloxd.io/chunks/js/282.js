export const id = 282;
export const ids = [279, 282];
export const modules = {
  54416: (YY, QY, bY) => {
    bY.r(QY), bY.d(QY, {
      GameAchievementsPanel: () => dY,
      default: () => wY
    });
    bY(41250);
    var lY = bY(64),
      HY = bY(1391),
      vY = bY.n(HY),
      qY = bY(1354),
      BY = bY(41265),
      VY = bY(43560),
      yY = bY(1517),
      pY = bY(43546),
      ZY = bY(1587),
      fY = bY(1900),
      CY = bY(1813),
      oY = bY(43572),
      FY = bY(43628),
      xY = (bY(43645), bY(4343)),
      KY = bY(41260),
      eY = bY(43601),
      DY = bY(43612),
      GY = bY(43634),
      AY = bY(41278),
      LY = bY(1418);

    function mY(YY) {
      let {
        view: QY,
        className: bY
      } = YY;
      const {
        t: lY
      } = (0, yY.B)(), HY = (0, AY.u)(lY, QY);
      return null !== HY && (0, LY.jsx)("span", {
        className: vY()("AchievementProgressNote", bY),
        title: lY("achievements:progressLimitDetail"),
        children: HY
      })
    }
    var PY = bY(43587);

    function rY(YY) {
      let {
        view: QY,
        context: bY
      } = YY;
      const {
        t: lY,
        selectedLanguage: HY
      } = (0, yY.B)(), qY = null === QY.unlockedAt, BY = (0, AY.j)(lY, QY), VY = qY || QY.toClaim ? (0, AY.R)(lY, HY.code, QY.xp) : null, pY = bY.rarities.get(QY.key), fY = (0, DY.i)(lY, HY.code, QY, Date.now()), oY = null === bY.claims && QY.scope !== xY.bb ? lY("achievements:claimIn", {
        game: (0, AY.B)(lY, QY.scope)
      }) : lY("achievements:toClaimTag");
      return (0, LY.jsxs)(ZY.c, {
        level: 2,
        surface: qY ? "panel" : "card",
        className: vY()("AchievementRow", (0, eY.d)(QY.difficulty), {
          Locked: qY
        }),
        children: [(0, LY.jsx)(KY.b, {
          className: "AchievementRowIcon",
          scope: QY.scope,
          id: QY.id,
          locked: qY,
          hidden: QY.hidden
        }), (0, LY.jsxs)("div", {
          className: "AchievementRowBody",
          children: [(0, LY.jsxs)("div", {
            className: "AchievementRowHeading",
            children: [(0, LY.jsxs)("span", {
              className: "AchievementRowTitle",
              children: [(0, AY.J)(lY, QY), QY.tier && (0, LY.jsx)("span", {
                className: "AchievementRowTier",
                title: (0, AY.F)(lY, QY.tier),
                children: `${(0,PY.z)(QY.tier.index)}/${(0,PY.z)(QY.tier.count)}`
              })]
            }), null !== VY && (0, LY.jsx)("span", {
              className: "AchievementRowXp",
              children: VY
            }), (0, LY.jsx)(eY.b, {
              difficulty: QY.difficulty
            })]
          }), BY && (0, LY.jsx)("span", {
            className: "AchievementRowDescription",
            children: BY
          }), (0, LY.jsx)(mY, {
            view: QY
          }), (0, LY.jsxs)("div", {
            className: "AchievementRowMeta",
            children: [QY.progress && (0, LY.jsx)(FY.c, {
              value: QY.progress.value,
              target: QY.progress.target
            }), !qY && (0, LY.jsx)("span", {
              children: lY("achievements:unlockedOn", {
                date: (0, AY.d)(HY.code, QY.unlockedAt)
              })
            }), QY.toClaim && (0, LY.jsx)("span", {
              className: "AchievementRowToClaim",
              children: oY
            }), null !== fY && (0, LY.jsx)("span", {
              children: fY
            }), pY && (0, LY.jsx)(GY.d, {
              rarity: pY
            }), null !== QY.companion && (0, LY.jsxs)("span", {
              className: "AchievementRowCompanion",
              children: [(0, LY.jsx)(CY.e, {
                name: "user-group"
              }), lY("achievements:earnedWith", {
                name: QY.companion
              })]
            })]
          })]
        })]
      })
    }

    function jY(YY) {
      let {
        secrets: QY
      } = YY;
      const {
        t: bY,
        selectedLanguage: lY
      } = (0, yY.B)();
      return (0, LY.jsxs)(ZY.c, {
        level: 2,
        surface: "panel",
        className: "AchievementRow Locked AchievementSecretsRow",
        children: [(0, LY.jsx)(KY.b, {
          className: "AchievementRowIcon",
          scope: QY[0].scope,
          id: QY[0].id,
          locked: !0,
          hidden: !0
        }), (0, LY.jsxs)("div", {
          className: "AchievementRowBody",
          children: [(0, LY.jsx)("span", {
            className: "AchievementRowTitle",
            children: 1 === QY.length ? bY("achievements:secretCountOne") : bY("achievements:secretCountMany", {
              count: QY.length.toLocaleString(lY.code)
            })
          }), (0, PY.p)(QY).map((YY => {
            let [QY, HY] = YY;
            return (0, LY.jsx)("span", {
              className: "AchievementRowDescription",
              children: 1 === HY ? bY("achievements:secretHint", {
                hint: QY
              }) : bY("achievements:secretHintShared", {
                hint: QY,
                count: HY.toLocaleString(lY.code)
              })
            }, QY)
          }))]
        })]
      })
    }
    var cY = bY(41292);
    const hY = 6;

    function wY(YY) {
      var QY;
      let {
        gameNameWithVariation: bY,
        inEventPanel: lY
      } = YY;
      const HY = function(YY) {
          var QY;
          return null !== (QY = BY.f.getAchievementSetsForGame((0, qY.i)(YY, !0))[0]) && void 0 !== QY ? QY : null
        }(bY),
        vY = (0, cY.h)(HY && {
          achScope: HY.scope
        }),
        yY = "loaded" === vY.status ? vY.response : null;
      return HY && null !== (null === yY || void 0 === yY ? void 0 : yY.achView) && (0, VY.d)(null !== (QY = null === yY || void 0 === yY ? void 0 : yY.achReleasedScopes) && void 0 !== QY ? QY : VY.b.releasedSets, HY.scope) ? (0, LY.jsx)(dY, {
        set: HY,
        response: yY,
        inEventPanel: lY
      }) : null
    }

    function dY(YY) {
      let {
        set: QY,
        response: bY,
        inEventPanel: HY
      } = YY;
      const {
        t: qY,
        selectedLanguage: BY
      } = (0, yY.B)(), [xY, KY] = (0, lY.useState)(!1), eY = (0, lY.useMemo)((() => function(YY) {
        var QY, bY, lY, HY, vY, qY, BY, yY;
        return (0, pY.d)({
          hasRecord: null !== YY,
          releasedScopes: null !== (QY = null === YY || void 0 === YY ? void 0 : YY.achReleasedScopes) && void 0 !== QY ? QY : VY.b.releasedSets,
          scopes: [],
          rewardScopes: [],
          unlocks: null !== (bY = null === YY || void 0 === YY || null === (lY = YY.achOwnSet) || void 0 === lY ? void 0 : lY.achUnlocks) && void 0 !== bY ? bY : {},
          claims: null !== (HY = null === YY || void 0 === YY || null === (vY = YY.achOwnSet) || void 0 === vY ? void 0 : vY.achClaims) && void 0 !== HY ? HY : {},
          counters: null !== (qY = null === YY || void 0 === YY || null === (BY = YY.achOwnSet) || void 0 === BY ? void 0 : BY.achCounters) && void 0 !== qY ? qY : {},
          showcase: null !== (yY = null === YY || void 0 === YY ? void 0 : YY.achView.achShowcase) && void 0 !== yY ? yY : [],
          creatorGames: [],
          creatorSet: null,
          companions: {}
        })
      }(bY)), [bY]), DY = (0, PY.r)(eY, QY), GY = DY.filter((YY => !YY.hidden)), AY = DY.filter((YY => YY.hidden)), mY = (0, PY.y)(eY, QY), cY = {
        claims: null,
        saveShowcase: null,
        rarities: (0, oY.d)(),
        friends: null
      }, wY = GY.length > hY || AY.length > 0;
      return 0 === DY.length ? null : (0, LY.jsx)("section", {
        className: vY()("GameAchievementsPanel", {
          InEventPanel: HY
        }),
        children: (0, LY.jsxs)(ZY.c, {
          level: 3,
          size: "medium",
          surface: "panel",
          className: "GameAchievementsPanelCard",
          children: [(0, LY.jsxs)("div", {
            className: "GameAchievementsPanelHeader",
            children: [(0, LY.jsxs)("h2", {
              className: "GameAchievementsPanelTitle",
              children: [(0, LY.jsx)(CY.e, {
                name: "trophy"
              }), qY("achievements:tab")]
            }), null !== bY && mY.total > 0 && (0, LY.jsx)(FY.c, {
              value: mY.unlocked,
              target: mY.total,
              compact: !0
            }), null === bY && mY.total > 0 && (0, LY.jsx)("span", {
              className: "GameAchievementsPanelCount",
              children: qY("achievements:gameToEarn", {
                count: mY.total.toLocaleString(BY.code)
              })
            })]
          }), (0, LY.jsxs)("div", {
            className: "GameAchievementsPanelList",
            children: [(xY ? GY : GY.slice(0, hY)).map((YY => (0, LY.jsx)(rY, {
              view: YY,
              context: cY
            }, YY.key))), xY && AY.length > 0 && (0, LY.jsx)(jY, {
              secrets: AY
            })]
          }), wY && (0, LY.jsx)(fY.Y, {
            className: "GameAchievementsPanelMore SmallTextLight",
            onClick: () => {
              KY(!xY)
            },
            children: xY ? qY("achievements:showLess") : qY("achievements:showAll", {
              count: DY.length.toLocaleString(BY.code)
            })
          })]
        })
      })
    }
  },
  38588: (YY, QY, bY) => {
    bY.d(QY, {
      b: () => lY
    });
    const lY = 10
  }
};
Object.freeze(modules);
for (const YY in modules) Object.freeze(modules[YY]);