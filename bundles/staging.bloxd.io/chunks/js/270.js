export const id = 270;
export const ids = [267, 270];
export const modules = {
  53027: (xx, Ex, Hx) => {
    Hx.r(Ex), Hx.d(Ex, {
      GameAchievementsPanel: () => Fx,
      default: () => Dx
    });
    Hx(40204);
    var Kx = Hx(76),
      rx = Hx(1311),
      vx = Hx.n(rx),
      Bx = Hx(1273),
      ox = Hx(40217),
      fx = Hx(42484),
      cx = Hx(1391),
      Tx = Hx(42474),
      px = Hx(1475),
      hx = Hx(1772),
      Px = Hx(1700),
      Zx = Hx(42499),
      jx = Hx(42558),
      Yx = (Hx(42570), Hx(4202)),
      Sx = Hx(40215),
      dx = Hx(42529),
      Gx = Hx(42541),
      ux = Hx(42560),
      ax = Hx(40225),
      Rx = Hx(1482);

    function tx(xx) {
      let {
        view: Ex,
        className: Hx
      } = xx;
      const {
        t: Kx
      } = (0, cx.J)(), rx = (0, ax.o)(Kx, Ex);
      return null !== rx && (0, Rx.jsx)("span", {
        className: vx()("AchievementProgressNote", Hx),
        title: Kx("achievements:progressLimitDetail"),
        children: rx
      })
    }
    var Ax = Hx(42517);

    function bx(xx) {
      let {
        view: Ex,
        context: Hx
      } = xx;
      const {
        t: Kx,
        selectedLanguage: rx
      } = (0, cx.J)(), Bx = null === Ex.unlockedAt, ox = (0, ax.g)(Kx, Ex), fx = Bx || Ex.toClaim ? (0, ax.I)(Kx, rx.code, Ex.xp) : null, Tx = Hx.rarities.get(Ex.key), hx = (0, Gx.k)(Kx, rx.code, Ex, Date.now()), Zx = null === Hx.claims && Ex.scope !== Yx.eb ? Kx("achievements:claimIn", {
        game: (0, ax.t)(Kx, Ex.scope)
      }) : Kx("achievements:toClaimTag");
      return (0, Rx.jsxs)(px.b, {
        level: 2,
        surface: Bx ? "panel" : "card",
        className: vx()("AchievementRow", (0, dx.f)(Ex.difficulty), {
          Locked: Bx
        }),
        children: [(0, Rx.jsx)(Sx.e, {
          className: "AchievementRowIcon",
          scope: Ex.scope,
          id: Ex.id,
          locked: Bx,
          hidden: Ex.hidden
        }), (0, Rx.jsxs)("div", {
          className: "AchievementRowBody",
          children: [(0, Rx.jsxs)("div", {
            className: "AchievementRowHeading",
            children: [(0, Rx.jsxs)("span", {
              className: "AchievementRowTitle",
              children: [(0, ax.C)(Kx, Ex), Ex.tier && (0, Rx.jsx)("span", {
                className: "AchievementRowTier",
                title: (0, ax.v)(Kx, Ex.tier),
                children: `${(0,Ax.z)(Ex.tier.index)}/${(0,Ax.z)(Ex.tier.count)}`
              })]
            }), null !== fx && (0, Rx.jsx)("span", {
              className: "AchievementRowXp",
              children: fx
            }), (0, Rx.jsx)(dx.d, {
              difficulty: Ex.difficulty
            })]
          }), ox && (0, Rx.jsx)("span", {
            className: "AchievementRowDescription",
            children: ox
          }), (0, Rx.jsx)(tx, {
            view: Ex
          }), (0, Rx.jsxs)("div", {
            className: "AchievementRowMeta",
            children: [Ex.progress && (0, Rx.jsx)(jx.d, {
              value: Ex.progress.value,
              target: Ex.progress.target
            }), !Bx && (0, Rx.jsx)("span", {
              children: Kx("achievements:unlockedOn", {
                date: (0, ax.c)(rx.code, Ex.unlockedAt)
              })
            }), Ex.toClaim && (0, Rx.jsx)("span", {
              className: "AchievementRowToClaim",
              children: Zx
            }), null !== hx && (0, Rx.jsx)("span", {
              children: hx
            }), Tx && (0, Rx.jsx)(ux.b, {
              rarity: Tx
            }), null !== Ex.companion && (0, Rx.jsxs)("span", {
              className: "AchievementRowCompanion",
              children: [(0, Rx.jsx)(Px.c, {
                name: "user-group"
              }), Kx("achievements:earnedWith", {
                name: Ex.companion
              })]
            })]
          })]
        })]
      })
    }

    function Qx(xx) {
      let {
        secrets: Ex
      } = xx;
      const {
        t: Hx,
        selectedLanguage: Kx
      } = (0, cx.J)();
      return (0, Rx.jsxs)(px.b, {
        level: 2,
        surface: "panel",
        className: "AchievementRow Locked AchievementSecretsRow",
        children: [(0, Rx.jsx)(Sx.e, {
          className: "AchievementRowIcon",
          scope: Ex[0].scope,
          id: Ex[0].id,
          locked: !0,
          hidden: !0
        }), (0, Rx.jsxs)("div", {
          className: "AchievementRowBody",
          children: [(0, Rx.jsx)("span", {
            className: "AchievementRowTitle",
            children: 1 === Ex.length ? Hx("achievements:secretCountOne") : Hx("achievements:secretCountMany", {
              count: Ex.length.toLocaleString(Kx.code)
            })
          }), (0, Ax.k)(Ex).map((xx => {
            let [Ex, rx] = xx;
            return (0, Rx.jsx)("span", {
              className: "AchievementRowDescription",
              children: 1 === rx ? Hx("achievements:secretHint", {
                hint: Ex
              }) : Hx("achievements:secretHintShared", {
                hint: Ex,
                count: rx.toLocaleString(Kx.code)
              })
            }, Ex)
          }))]
        })]
      })
    }
    var nx = Hx(40234);
    const wx = 6;

    function Dx(xx) {
      var Ex;
      let {
        gameNameWithVariation: Hx,
        inEventPanel: Kx
      } = xx;
      const rx = function(xx) {
          var Ex;
          return null !== (Ex = ox.c.getAchievementSetsForGame((0, Bx.h)(xx, !0))[0]) && void 0 !== Ex ? Ex : null
        }(Hx),
        vx = (0, nx.h)(rx && {
          achScope: rx.scope
        }),
        cx = "loaded" === vx.status ? vx.response : null;
      return rx && null !== (null === cx || void 0 === cx ? void 0 : cx.achView) && (0, fx.j)(null !== (Ex = null === cx || void 0 === cx ? void 0 : cx.achReleasedScopes) && void 0 !== Ex ? Ex : fx.c.releasedSets, rx.scope) ? (0, Rx.jsx)(Fx, {
        set: rx,
        response: cx,
        inEventPanel: Kx
      }) : null
    }

    function Fx(xx) {
      let {
        set: Ex,
        response: Hx,
        inEventPanel: rx
      } = xx;
      const {
        t: Bx,
        selectedLanguage: ox
      } = (0, cx.J)(), [Yx, Sx] = (0, Kx.useState)(!1), dx = (0, Kx.useMemo)((() => function(xx) {
        var Ex, Hx, Kx, rx, vx, Bx, ox, cx;
        return (0, Tx.b)({
          hasRecord: null !== xx,
          releasedScopes: null !== (Ex = null === xx || void 0 === xx ? void 0 : xx.achReleasedScopes) && void 0 !== Ex ? Ex : fx.c.releasedSets,
          scopes: [],
          rewardScopes: [],
          unlocks: null !== (Hx = null === xx || void 0 === xx || null === (Kx = xx.achOwnSet) || void 0 === Kx ? void 0 : Kx.achUnlocks) && void 0 !== Hx ? Hx : {},
          claims: null !== (rx = null === xx || void 0 === xx || null === (vx = xx.achOwnSet) || void 0 === vx ? void 0 : vx.achClaims) && void 0 !== rx ? rx : {},
          counters: null !== (Bx = null === xx || void 0 === xx || null === (ox = xx.achOwnSet) || void 0 === ox ? void 0 : ox.achCounters) && void 0 !== Bx ? Bx : {},
          showcase: null !== (cx = null === xx || void 0 === xx ? void 0 : xx.achView.achShowcase) && void 0 !== cx ? cx : [],
          creatorGames: [],
          creatorSet: null,
          companions: {}
        })
      }(Hx)), [Hx]), Gx = (0, Ax.o)(dx, Ex), ux = Gx.filter((xx => !xx.hidden)), ax = Gx.filter((xx => xx.hidden)), tx = (0, Ax.x)(dx, Ex), nx = {
        claims: null,
        saveShowcase: null,
        rarities: (0, Zx.d)(),
        friends: null
      }, Dx = ux.length > wx || ax.length > 0;
      return 0 === Gx.length ? null : (0, Rx.jsx)("section", {
        className: vx()("GameAchievementsPanel", {
          InEventPanel: rx
        }),
        children: (0, Rx.jsxs)(px.b, {
          level: 3,
          size: "medium",
          surface: "panel",
          className: "GameAchievementsPanelCard",
          children: [(0, Rx.jsxs)("div", {
            className: "GameAchievementsPanelHeader",
            children: [(0, Rx.jsxs)("h2", {
              className: "GameAchievementsPanelTitle",
              children: [(0, Rx.jsx)(Px.c, {
                name: "trophy"
              }), Bx("achievements:tab")]
            }), null !== Hx && tx.total > 0 && (0, Rx.jsx)(jx.d, {
              value: tx.unlocked,
              target: tx.total,
              compact: !0
            }), null === Hx && tx.total > 0 && (0, Rx.jsx)("span", {
              className: "GameAchievementsPanelCount",
              children: Bx("achievements:gameToEarn", {
                count: tx.total.toLocaleString(ox.code)
              })
            })]
          }), (0, Rx.jsxs)("div", {
            className: "GameAchievementsPanelList",
            children: [(Yx ? ux : ux.slice(0, wx)).map((xx => (0, Rx.jsx)(bx, {
              view: xx,
              context: nx
            }, xx.key))), Yx && ax.length > 0 && (0, Rx.jsx)(Qx, {
              secrets: ax
            })]
          }), Dx && (0, Rx.jsx)(hx.ab, {
            className: "GameAchievementsPanelMore SmallTextLight",
            onClick: () => {
              Sx(!Yx)
            },
            children: Yx ? Bx("achievements:showLess") : Bx("achievements:showAll", {
              count: Gx.length.toLocaleString(ox.code)
            })
          })]
        })
      })
    }
  },
  37593: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      c: () => Kx
    });
    const Kx = 10
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);