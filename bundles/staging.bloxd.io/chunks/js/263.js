export const id = 263;
export const ids = [260, 263];
export const modules = {
  52854: (rr, Wr, or) => {
    or.r(Wr), or.d(Wr, {
      GameAchievementsPanel: () => wr,
      default: () => fr
    });
    or(39999);
    var mr = or(68),
      xr = or(1247),
      Vr = or.n(xr),
      Zr = or(1224),
      dr = or(40019),
      Rr = or(42329),
      gr = or(1329),
      Xr = or(42320),
      nr = or(1733),
      Sr = or(1644),
      Er = or(42345),
      Br = or(42388),
      Nr = (or(42408), or(4129)),
      Ur = or(40013),
      zr = or(42374),
      Dr = or(42381),
      pr = or(42397),
      Kr = or(40026),
      Lr = or(1425);

    function lr(rr) {
      let {
        view: Wr,
        className: or
      } = rr;
      const {
        t: mr
      } = (0, gr.v)(), xr = (0, Kr.m)(mr, Wr);
      return null !== xr && (0, Lr.jsx)("span", {
        className: Vr()("AchievementProgressNote", or),
        title: mr("achievements:progressLimitDetail"),
        children: xr
      })
    }
    var Qr = or(42362);

    function Fr(rr) {
      let {
        view: Wr,
        context: or
      } = rr;
      const {
        t: mr,
        selectedLanguage: xr
      } = (0, gr.v)(), Zr = null === Wr.unlockedAt, dr = (0, Kr.h)(mr, Wr), Rr = Zr || Wr.toClaim ? (0, Kr.P)(mr, xr.code, Wr.xp) : null, Xr = or.rarities.get(Wr.key), nr = (0, Dr.j)(mr, xr.code, Wr, Date.now()), Er = null === or.claims && Wr.scope !== Nr.lb ? mr("achievements:claimIn", {
        game: (0, Kr.r)(mr, Wr.scope)
      }) : mr("achievements:toClaimTag");
      return (0, Lr.jsxs)("div", {
        className: Vr()("AchievementRow", (0, zr.d)(Wr.difficulty), {
          Locked: Zr
        }),
        children: [(0, Lr.jsx)(Ur.c, {
          className: "AchievementRowIcon",
          scope: Wr.scope,
          id: Wr.id,
          locked: Zr,
          hidden: Wr.hidden
        }), (0, Lr.jsxs)("div", {
          className: "AchievementRowBody",
          children: [(0, Lr.jsxs)("div", {
            className: "AchievementRowHeading",
            children: [(0, Lr.jsxs)("span", {
              className: "AchievementRowTitle",
              children: [(0, Kr.B)(mr, Wr), Wr.tier && (0, Lr.jsx)("span", {
                className: "AchievementRowTier",
                title: (0, Kr.u)(mr, Wr.tier),
                children: `${(0,Qr.D)(Wr.tier.index)}/${(0,Qr.D)(Wr.tier.count)}`
              })]
            }), null !== Rr && (0, Lr.jsx)("span", {
              className: "AchievementRowXp",
              children: Rr
            }), (0, Lr.jsx)(zr.c, {
              difficulty: Wr.difficulty
            })]
          }), dr && (0, Lr.jsx)("span", {
            className: "AchievementRowDescription",
            children: dr
          }), (0, Lr.jsx)(lr, {
            view: Wr
          }), (0, Lr.jsxs)("div", {
            className: "AchievementRowMeta",
            children: [Wr.progress && (0, Lr.jsx)(Br.b, {
              value: Wr.progress.value,
              target: Wr.progress.target
            }), !Zr && (0, Lr.jsx)("span", {
              children: mr("achievements:unlockedOn", {
                date: (0, Kr.d)(xr.code, Wr.unlockedAt)
              })
            }), Wr.toClaim && (0, Lr.jsx)("span", {
              className: "AchievementRowToClaim",
              children: Er
            }), null !== nr && (0, Lr.jsx)("span", {
              children: nr
            }), Xr && (0, Lr.jsx)(pr.e, {
              rarity: Xr
            }), null !== Wr.companion && (0, Lr.jsxs)("span", {
              className: "AchievementRowCompanion",
              children: [(0, Lr.jsx)(Sr.e, {
                name: "user-group"
              }), mr("achievements:earnedWith", {
                name: Wr.companion
              })]
            })]
          })]
        })]
      })
    }

    function ar(rr) {
      let {
        secrets: Wr
      } = rr;
      const {
        t: or,
        selectedLanguage: mr
      } = (0, gr.v)();
      return (0, Lr.jsxs)("div", {
        className: "AchievementRow Locked AchievementSecretsRow",
        children: [(0, Lr.jsx)(Ur.c, {
          className: "AchievementRowIcon",
          scope: Wr[0].scope,
          id: Wr[0].id,
          locked: !0,
          hidden: !0
        }), (0, Lr.jsxs)("div", {
          className: "AchievementRowBody",
          children: [(0, Lr.jsx)("span", {
            className: "AchievementRowTitle",
            children: 1 === Wr.length ? or("achievements:secretCountOne") : or("achievements:secretCountMany", {
              count: Wr.length.toLocaleString(mr.code)
            })
          }), (0, Qr.q)(Wr).map((rr => {
            let [Wr, xr] = rr;
            return (0, Lr.jsx)("span", {
              className: "AchievementRowDescription",
              children: 1 === xr ? or("achievements:secretHint", {
                hint: Wr
              }) : or("achievements:secretHintShared", {
                hint: Wr,
                count: xr.toLocaleString(mr.code)
              })
            }, Wr)
          }))]
        })]
      })
    }
    var Cr = or(40036);
    const Ar = 6;

    function fr(rr) {
      var Wr;
      let {
        gameNameWithVariation: or,
        inEventPanel: mr
      } = rr;
      const xr = function(rr) {
          var Wr;
          return null !== (Wr = dr.h.getAchievementSetsForGame((0, Zr.f)(rr, !0))[0]) && void 0 !== Wr ? Wr : null
        }(or),
        Vr = (0, Cr.h)(xr && {
          achScope: xr.scope
        }),
        gr = "loaded" === Vr.status ? Vr.response : null;
      return xr && null !== (null === gr || void 0 === gr ? void 0 : gr.achView) && (0, Rr.f)(null !== (Wr = null === gr || void 0 === gr ? void 0 : gr.achReleasedScopes) && void 0 !== Wr ? Wr : Rr.c.releasedSets, xr.scope) ? (0, Lr.jsx)(wr, {
        set: xr,
        response: gr,
        inEventPanel: mr
      }) : null
    }

    function wr(rr) {
      let {
        set: Wr,
        response: or,
        inEventPanel: xr
      } = rr;
      const {
        t: Zr,
        selectedLanguage: dr
      } = (0, gr.v)(), [Nr, Ur] = (0, mr.useState)(!1), zr = (0, mr.useMemo)((() => function(rr) {
        var Wr, or, mr, xr, Vr, Zr, dr, gr;
        return (0, Xr.e)({
          hasRecord: null !== rr,
          releasedScopes: null !== (Wr = null === rr || void 0 === rr ? void 0 : rr.achReleasedScopes) && void 0 !== Wr ? Wr : Rr.c.releasedSets,
          scopes: [],
          rewardScopes: [],
          unlocks: null !== (or = null === rr || void 0 === rr || null === (mr = rr.achOwnSet) || void 0 === mr ? void 0 : mr.achUnlocks) && void 0 !== or ? or : {},
          claims: null !== (xr = null === rr || void 0 === rr || null === (Vr = rr.achOwnSet) || void 0 === Vr ? void 0 : Vr.achClaims) && void 0 !== xr ? xr : {},
          counters: null !== (Zr = null === rr || void 0 === rr || null === (dr = rr.achOwnSet) || void 0 === dr ? void 0 : dr.achCounters) && void 0 !== Zr ? Zr : {},
          showcase: null !== (gr = null === rr || void 0 === rr ? void 0 : rr.achView.achShowcase) && void 0 !== gr ? gr : [],
          creatorGames: [],
          creatorSet: null,
          companions: {}
        })
      }(or)), [or]), Dr = (0, Qr.t)(zr, Wr), pr = Dr.filter((rr => !rr.hidden)), Kr = Dr.filter((rr => rr.hidden)), lr = (0, Qr.z)(zr, Wr), Cr = {
        claims: null,
        saveShowcase: null,
        rarities: (0, Er.c)(),
        friends: null
      }, fr = pr.length > Ar || Kr.length > 0;
      return 0 === Dr.length ? null : (0, Lr.jsx)("section", {
        className: Vr()("GameAchievementsPanel", {
          InEventPanel: xr
        }),
        children: (0, Lr.jsxs)("div", {
          className: "GameAchievementsPanelCard",
          children: [(0, Lr.jsxs)("div", {
            className: "GameAchievementsPanelHeader",
            children: [(0, Lr.jsxs)("h2", {
              className: "GameAchievementsPanelTitle",
              children: [(0, Lr.jsx)(Sr.e, {
                name: "trophy"
              }), Zr("achievements:tab")]
            }), null !== or && lr.total > 0 && (0, Lr.jsx)(Br.b, {
              value: lr.unlocked,
              target: lr.total,
              compact: !0
            }), null === or && lr.total > 0 && (0, Lr.jsx)("span", {
              className: "GameAchievementsPanelCount",
              children: Zr("achievements:gameToEarn", {
                count: lr.total.toLocaleString(dr.code)
              })
            })]
          }), (0, Lr.jsxs)("div", {
            className: "GameAchievementsPanelList",
            children: [(Nr ? pr : pr.slice(0, Ar)).map((rr => (0, Lr.jsx)(Fr, {
              view: rr,
              context: Cr
            }, rr.key))), Nr && Kr.length > 0 && (0, Lr.jsx)(ar, {
              secrets: Kr
            })]
          }), fr && (0, Lr.jsx)(nr.cb, {
            className: "GameAchievementsPanelMore SmallTextLight",
            onClick: () => {
              Ur(!Nr)
            },
            children: Nr ? Zr("achievements:showLess") : Zr("achievements:showAll", {
              count: Dr.length.toLocaleString(dr.code)
            })
          })]
        })
      })
    }
  },
  37512: (rr, Wr, or) => {
    or.d(Wr, {
      d: () => mr
    });
    const mr = 10
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);