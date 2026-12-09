export const id = 257;
export const ids = [254, 257];
export const modules = {
  54904: (ee, Qe, je) => {
    je.r(Qe), je.d(Qe, {
      GameAchievementsPanel: () => ze,
      default: () => Be
    });
    je(39875);
    var le = je(69),
      Me = je(1315),
      ae = je.n(Me),
      Re = je(1288),
      ne = je(39888),
      Ye = je(45356),
      re = je(1412),
      oe = je(45343),
      Ke = je(1768),
      ie = je(1676),
      Ae = je(45373),
      we = je(45424),
      fe = (je(45444), je(4058)),
      Ne = je(39885),
      Pe = je(45399),
      me = je(45411),
      pe = je(45431),
      ce = je(39898),
      ve = je(1515);

    function Se(ee) {
      let {
        view: Qe,
        className: je
      } = ee;
      const {
        t: le
      } = (0, re.F)(), Me = (0, ce.r)(le, Qe);
      return null !== Me && (0, ve.jsx)("span", {
        className: ae()("AchievementProgressNote", je),
        title: le("achievements:progressLimitDetail"),
        children: Me
      })
    }
    var he = je(45391);

    function Ge(ee) {
      let {
        view: Qe,
        context: je
      } = ee;
      const {
        t: le,
        selectedLanguage: Me
      } = (0, re.F)(), Re = null === Qe.unlockedAt, ne = (0, ce.k)(le, Qe), Ye = Re || Qe.toClaim ? (0, ce.R)(le, Me.code, Qe.xp) : null, oe = je.rarities.get(Qe.key), Ke = (0, me.f)(le, Me.code, Qe, Date.now()), Ae = null === je.claims && Qe.scope !== fe.cb ? le("achievements:claimIn", {
        game: (0, ce.v)(le, Qe.scope)
      }) : le("achievements:toClaimTag");
      return (0, ve.jsxs)("div", {
        className: ae()("AchievementRow", (0, Pe.d)(Qe.difficulty), {
          Locked: Re
        }),
        children: [(0, ve.jsx)(Ne.d, {
          className: "AchievementRowIcon",
          scope: Qe.scope,
          id: Qe.id,
          locked: Re,
          hidden: Qe.hidden
        }), (0, ve.jsxs)("div", {
          className: "AchievementRowBody",
          children: [(0, ve.jsxs)("div", {
            className: "AchievementRowHeading",
            children: [(0, ve.jsxs)("span", {
              className: "AchievementRowTitle",
              children: [(0, ce.G)(le, Qe), Qe.tier && (0, ve.jsx)("span", {
                className: "AchievementRowTier",
                title: (0, ce.y)(le, Qe.tier),
                children: `${(0,he.t)(Qe.tier.index)}/${(0,he.t)(Qe.tier.count)}`
              })]
            }), null !== Ye && (0, ve.jsx)("span", {
              className: "AchievementRowXp",
              children: Ye
            }), (0, ve.jsx)(Pe.c, {
              difficulty: Qe.difficulty
            })]
          }), ne && (0, ve.jsx)("span", {
            className: "AchievementRowDescription",
            children: ne
          }), (0, ve.jsx)(Se, {
            view: Qe
          }), (0, ve.jsxs)("div", {
            className: "AchievementRowMeta",
            children: [Qe.progress && (0, ve.jsx)(we.b, {
              value: Qe.progress.value,
              target: Qe.progress.target
            }), !Re && (0, ve.jsx)("span", {
              children: le("achievements:unlockedOn", {
                date: (0, ce.d)(Me.code, Qe.unlockedAt)
              })
            }), Qe.toClaim && (0, ve.jsx)("span", {
              className: "AchievementRowToClaim",
              children: Ae
            }), null !== Ke && (0, ve.jsx)("span", {
              children: Ke
            }), oe && (0, ve.jsx)(pe.d, {
              rarity: oe
            }), null !== Qe.companion && (0, ve.jsxs)("span", {
              className: "AchievementRowCompanion",
              children: [(0, ve.jsx)(ie.e, {
                name: "user-group"
              }), le("achievements:earnedWith", {
                name: Qe.companion
              })]
            })]
          })]
        })]
      })
    }

    function Fe(ee) {
      let {
        secrets: Qe
      } = ee;
      const {
        t: je,
        selectedLanguage: le
      } = (0, re.F)();
      return (0, ve.jsxs)("div", {
        className: "AchievementRow Locked AchievementSecretsRow",
        children: [(0, ve.jsx)(Ne.d, {
          className: "AchievementRowIcon",
          scope: Qe[0].scope,
          id: Qe[0].id,
          locked: !0,
          hidden: !0
        }), (0, ve.jsxs)("div", {
          className: "AchievementRowBody",
          children: [(0, ve.jsx)("span", {
            className: "AchievementRowTitle",
            children: 1 === Qe.length ? je("achievements:secretCountOne") : je("achievements:secretCountMany", {
              count: Qe.length.toLocaleString(le.code)
            })
          }), (0, he.k)(Qe).map((ee => {
            let [Qe, Me] = ee;
            return (0, ve.jsx)("span", {
              className: "AchievementRowDescription",
              children: 1 === Me ? je("achievements:secretHint", {
                hint: Qe
              }) : je("achievements:secretHintShared", {
                hint: Qe,
                count: Me.toLocaleString(le.code)
              })
            }, Qe)
          }))]
        })]
      })
    }
    var ge = je(39909);
    const te = 6;

    function Be(ee) {
      var Qe;
      let {
        gameNameWithVariation: je,
        inEventPanel: le
      } = ee;
      const Me = function(ee) {
          var Qe;
          return null !== (Qe = ne.d.getAchievementSetsForGame((0, Re.d)(ee, !0))[0]) && void 0 !== Qe ? Qe : null
        }(je),
        ae = (0, ge.h)(Me && {
          achScope: Me.scope
        }),
        re = "loaded" === ae.status ? ae.response : null;
      return Me && null !== (null === re || void 0 === re ? void 0 : re.achView) && (0, Ye.j)(null !== (Qe = null === re || void 0 === re ? void 0 : re.achReleasedScopes) && void 0 !== Qe ? Qe : Ye.b.releasedSets, Me.scope) ? (0, ve.jsx)(ze, {
        set: Me,
        response: re,
        inEventPanel: le
      }) : null
    }

    function ze(ee) {
      let {
        set: Qe,
        response: je,
        inEventPanel: Me
      } = ee;
      const {
        t: Re,
        selectedLanguage: ne
      } = (0, re.F)(), [fe, Ne] = (0, le.useState)(!1), Pe = (0, le.useMemo)((() => function(ee) {
        var Qe, je, le, Me, ae, Re, ne, re;
        return (0, oe.b)({
          hasRecord: null !== ee,
          releasedScopes: null !== (Qe = null === ee || void 0 === ee ? void 0 : ee.achReleasedScopes) && void 0 !== Qe ? Qe : Ye.b.releasedSets,
          scopes: [],
          rewardScopes: [],
          unlocks: null !== (je = null === ee || void 0 === ee || null === (le = ee.achOwnSet) || void 0 === le ? void 0 : le.achUnlocks) && void 0 !== je ? je : {},
          claims: null !== (Me = null === ee || void 0 === ee || null === (ae = ee.achOwnSet) || void 0 === ae ? void 0 : ae.achClaims) && void 0 !== Me ? Me : {},
          counters: null !== (Re = null === ee || void 0 === ee || null === (ne = ee.achOwnSet) || void 0 === ne ? void 0 : ne.achCounters) && void 0 !== Re ? Re : {},
          showcase: null !== (re = null === ee || void 0 === ee ? void 0 : ee.achView.achShowcase) && void 0 !== re ? re : [],
          creatorGames: [],
          creatorSet: null,
          companions: {}
        })
      }(je)), [je]), me = (0, he.l)(Pe, Qe), pe = me.filter((ee => !ee.hidden)), ce = me.filter((ee => ee.hidden)), Se = (0, he.q)(Pe, Qe), ge = {
        claims: null,
        saveShowcase: null,
        rarities: (0, Ae.e)(),
        friends: null
      }, Be = pe.length > te || ce.length > 0;
      return 0 === me.length ? null : (0, ve.jsx)("section", {
        className: ae()("GameAchievementsPanel", {
          InEventPanel: Me
        }),
        children: (0, ve.jsxs)("div", {
          className: "GameAchievementsPanelCard",
          children: [(0, ve.jsxs)("div", {
            className: "GameAchievementsPanelHeader",
            children: [(0, ve.jsxs)("h2", {
              className: "GameAchievementsPanelTitle",
              children: [(0, ve.jsx)(ie.e, {
                name: "trophy"
              }), Re("achievements:tab")]
            }), null !== je && Se.total > 0 && (0, ve.jsx)(we.b, {
              value: Se.unlocked,
              target: Se.total,
              compact: !0
            }), null === je && Se.total > 0 && (0, ve.jsx)("span", {
              className: "GameAchievementsPanelCount",
              children: Re("achievements:gameToEarn", {
                count: Se.total.toLocaleString(ne.code)
              })
            })]
          }), (0, ve.jsxs)("div", {
            className: "GameAchievementsPanelList",
            children: [(fe ? pe : pe.slice(0, te)).map((ee => (0, ve.jsx)(Ge, {
              view: ee,
              context: ge
            }, ee.key))), fe && ce.length > 0 && (0, ve.jsx)(Fe, {
              secrets: ce
            })]
          }), Be && (0, ve.jsx)(Ke.$, {
            className: "GameAchievementsPanelMore SmallTextLight",
            onClick: () => {
              Ne(!fe)
            },
            children: fe ? Re("achievements:showLess") : Re("achievements:showAll", {
              count: me.length.toLocaleString(ne.code)
            })
          })]
        })
      })
    }
  },
  37218: (ee, Qe, je) => {
    je.d(Qe, {
      c: () => le
    });
    const le = 10
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);