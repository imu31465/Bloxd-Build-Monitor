export const id = 301;
export const ids = [298, 301];
export const modules = {
  55297: (ww, Pw, Uw) => {
    Uw.r(Pw), Uw.d(Pw, {
      GameAchievementsPanel: () => Bw,
      default: () => fw
    });
    Uw(41600);
    var Fw = Uw(76),
      Dw = Uw(1390),
      uw = Uw.n(Dw),
      jw = Uw(1366),
      pw = Uw(38034),
      ow = Uw(44455),
      Lw = Uw(1527),
      Kw = Uw(44444),
      tw = Uw(1597),
      ew = Uw(1943),
      Qw = Uw(1853),
      hw = Uw(44468),
      Ew = Uw(44524),
      Zw = (Uw(44536), Uw(4506)),
      gw = Uw(38027),
      Ww = Uw(44488),
      nw = Uw(44508),
      sw = Uw(44528),
      aw = Uw(41606),
      Aw = Uw(1428);

    function lw(ww) {
      let {
        view: Pw,
        className: Uw
      } = ww;
      const {
        t: Fw
      } = (0, Lw.F)(), Dw = (0, aw.q)(Fw, Pw);
      return null !== Dw && (0, Aw.jsx)("span", {
        className: uw()("AchievementProgressNote", Uw),
        title: Fw("achievements:progressLimitDetail"),
        children: Dw
      })
    }
    var dw = Uw(44483);

    function Hw(ww) {
      let {
        view: Pw,
        context: Uw
      } = ww;
      const {
        t: Fw,
        selectedLanguage: Dw
      } = (0, Lw.F)(), jw = null === Pw.unlockedAt, pw = (0, aw.k)(Fw, Pw), ow = jw || Pw.toClaim ? (0, aw.U)(Fw, Dw.code, Pw.xp) : null, Kw = Uw.rarities.get(Pw.key), ew = (0, nw.m)(Fw, Dw.code, Pw, Date.now()), hw = null === Uw.claims && Pw.scope !== Zw.cb ? Fw("achievements:claimIn", {
        game: (0, aw.y)(Fw, Pw.scope)
      }) : Fw("achievements:toClaimTag");
      return (0, Aw.jsxs)(tw.d, {
        level: 2,
        surface: jw ? "panel" : "card",
        className: uw()("AchievementRow", (0, Ww.d)(Pw.difficulty), {
          Locked: jw
        }),
        children: [(0, Aw.jsx)(gw.d, {
          className: "AchievementRowIcon",
          scope: Pw.scope,
          id: Pw.id,
          locked: jw,
          hidden: Pw.hidden
        }), (0, Aw.jsxs)("div", {
          className: "AchievementRowBody",
          children: [(0, Aw.jsxs)("div", {
            className: "AchievementRowHeading",
            children: [(0, Aw.jsxs)("span", {
              className: "AchievementRowTitle",
              children: [(0, aw.H)(Fw, Pw), Pw.tier && (0, Aw.jsx)("span", {
                className: "AchievementRowTier",
                title: (0, aw.C)(Fw, Pw.tier),
                children: `${(0,dw.x)(Pw.tier.index)}/${(0,dw.x)(Pw.tier.count)}`
              })]
            }), null !== ow && (0, Aw.jsx)("span", {
              className: "AchievementRowXp",
              children: ow
            }), (0, Aw.jsx)(Ww.b, {
              difficulty: Pw.difficulty
            })]
          }), pw && (0, Aw.jsx)("span", {
            className: "AchievementRowDescription",
            children: pw
          }), (0, Aw.jsx)(lw, {
            view: Pw
          }), (0, Aw.jsxs)("div", {
            className: "AchievementRowMeta",
            children: [Pw.progress && (0, Aw.jsx)(Ew.d, {
              value: Pw.progress.value,
              target: Pw.progress.target
            }), !jw && (0, Aw.jsx)("span", {
              children: Fw("achievements:unlockedOn", {
                date: (0, aw.e)(Dw.code, Pw.unlockedAt)
              })
            }), Pw.toClaim && (0, Aw.jsx)("span", {
              className: "AchievementRowToClaim",
              children: hw
            }), null !== ew && (0, Aw.jsx)("span", {
              children: ew
            }), Kw && (0, Aw.jsx)(sw.d, {
              rarity: Kw
            }), null !== Pw.companion && (0, Aw.jsxs)("span", {
              className: "AchievementRowCompanion",
              children: [(0, Aw.jsx)(Qw.b, {
                name: "user-group"
              }), Fw("achievements:earnedWith", {
                name: Pw.companion
              })]
            })]
          })]
        })]
      })
    }

    function qw(ww) {
      let {
        secrets: Pw
      } = ww;
      const {
        t: Uw,
        selectedLanguage: Fw
      } = (0, Lw.F)();
      return (0, Aw.jsxs)(tw.d, {
        level: 2,
        surface: "panel",
        className: "AchievementRow Locked AchievementSecretsRow",
        children: [(0, Aw.jsx)(gw.d, {
          className: "AchievementRowIcon",
          scope: Pw[0].scope,
          id: Pw[0].id,
          locked: !0,
          hidden: !0
        }), (0, Aw.jsxs)("div", {
          className: "AchievementRowBody",
          children: [(0, Aw.jsx)("span", {
            className: "AchievementRowTitle",
            children: 1 === Pw.length ? Uw("achievements:secretCountOne") : Uw("achievements:secretCountMany", {
              count: Pw.length.toLocaleString(Fw.code)
            })
          }), (0, dw.k)(Pw).map((ww => {
            let [Pw, Dw] = ww;
            return (0, Aw.jsx)("span", {
              className: "AchievementRowDescription",
              children: 1 === Dw ? Uw("achievements:secretHint", {
                hint: Pw
              }) : Uw("achievements:secretHintShared", {
                hint: Pw,
                count: Dw.toLocaleString(Fw.code)
              })
            }, Pw)
          }))]
        })]
      })
    }
    var Mw = Uw(41613);
    const mw = 6;

    function fw(ww) {
      var Pw;
      let {
        gameNameWithVariation: Uw,
        inEventPanel: Fw
      } = ww;
      const Dw = function(ww) {
          var Pw;
          return null !== (Pw = pw.f.getAchievementSetsForGame((0, jw.f)(ww, !0))[0]) && void 0 !== Pw ? Pw : null
        }(Uw),
        uw = (0, Mw.e)(Dw && {
          achScope: Dw.scope
        }),
        Lw = "loaded" === uw.status ? uw.response : null;
      return Dw && null !== (null === Lw || void 0 === Lw ? void 0 : Lw.achView) && (0, ow.k)(null !== (Pw = null === Lw || void 0 === Lw ? void 0 : Lw.achReleasedScopes) && void 0 !== Pw ? Pw : ow.e.releasedSets, Dw.scope) ? (0, Aw.jsx)(Bw, {
        set: Dw,
        response: Lw,
        inEventPanel: Fw
      }) : null
    }

    function Bw(ww) {
      let {
        set: Pw,
        response: Uw,
        inEventPanel: Dw
      } = ww;
      const {
        t: jw,
        selectedLanguage: pw
      } = (0, Lw.F)(), [Zw, gw] = (0, Fw.useState)(!1), Ww = (0, Fw.useMemo)((() => function(ww) {
        var Pw, Uw, Fw, Dw, uw, jw, pw, Lw;
        return (0, Kw.b)({
          hasRecord: null !== ww,
          releasedScopes: null !== (Pw = null === ww || void 0 === ww ? void 0 : ww.achReleasedScopes) && void 0 !== Pw ? Pw : ow.e.releasedSets,
          scopes: [],
          rewardScopes: [],
          unlocks: null !== (Uw = null === ww || void 0 === ww || null === (Fw = ww.achOwnSet) || void 0 === Fw ? void 0 : Fw.achUnlocks) && void 0 !== Uw ? Uw : {},
          claims: null !== (Dw = null === ww || void 0 === ww || null === (uw = ww.achOwnSet) || void 0 === uw ? void 0 : uw.achClaims) && void 0 !== Dw ? Dw : {},
          counters: null !== (jw = null === ww || void 0 === ww || null === (pw = ww.achOwnSet) || void 0 === pw ? void 0 : pw.achCounters) && void 0 !== jw ? jw : {},
          showcase: null !== (Lw = null === ww || void 0 === ww ? void 0 : ww.achView.achShowcase) && void 0 !== Lw ? Lw : [],
          creatorGames: [],
          creatorSet: null,
          companions: {}
        })
      }(Uw)), [Uw]), nw = (0, dw.l)(Ww, Pw), sw = nw.filter((ww => !ww.hidden)), aw = nw.filter((ww => ww.hidden)), lw = (0, dw.t)(Ww, Pw), Mw = {
        claims: null,
        saveShowcase: null,
        rarities: (0, hw.c)(),
        friends: null
      }, fw = sw.length > mw || aw.length > 0;
      return 0 === nw.length ? null : (0, Aw.jsx)("section", {
        className: uw()("GameAchievementsPanel", {
          InEventPanel: Dw
        }),
        children: (0, Aw.jsxs)(tw.d, {
          level: 3,
          size: "medium",
          surface: "panel",
          className: "GameAchievementsPanelCard",
          children: [(0, Aw.jsxs)("div", {
            className: "GameAchievementsPanelHeader",
            children: [(0, Aw.jsxs)("h2", {
              className: "GameAchievementsPanelTitle",
              children: [(0, Aw.jsx)(Qw.b, {
                name: "trophy"
              }), jw("achievements:tab")]
            }), null !== Uw && lw.total > 0 && (0, Aw.jsx)(Ew.d, {
              value: lw.unlocked,
              target: lw.total,
              compact: !0
            }), null === Uw && lw.total > 0 && (0, Aw.jsx)("span", {
              className: "GameAchievementsPanelCount",
              children: jw("achievements:gameToEarn", {
                count: lw.total.toLocaleString(pw.code)
              })
            })]
          }), (0, Aw.jsxs)("div", {
            className: "GameAchievementsPanelList",
            children: [(Zw ? sw : sw.slice(0, mw)).map((ww => (0, Aw.jsx)(Hw, {
              view: ww,
              context: Mw
            }, ww.key))), Zw && aw.length > 0 && (0, Aw.jsx)(qw, {
              secrets: aw
            })]
          }), fw && (0, Aw.jsx)(ew.W, {
            className: "GameAchievementsPanelMore SmallTextLight",
            onClick: () => {
              gw(!Zw)
            },
            children: Zw ? jw("achievements:showLess") : jw("achievements:showAll", {
              count: nw.length.toLocaleString(pw.code)
            })
          })]
        })
      })
    }
  },
  38945: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      b: () => Fw
    });
    const Fw = 10
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);