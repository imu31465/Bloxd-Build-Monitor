export const id = 256;
export const ids = [253, 256];
export const modules = {
  54529: (xx, px, gx) => {
    gx.r(px), gx.d(px, {
      GameAchievementsPanel: () => Bx,
      default: () => Hx
    });
    gx(39682);
    var Zx = gx(74),
      Px = gx(1352),
      Ux = gx.n(Px),
      bx = gx(1333),
      Fx = gx(39707),
      fx = gx(45010),
      zx = gx(1429),
      kx = gx(45e3),
      sx = gx(1770),
      ax = gx(1693),
      wx = gx(45019),
      Nx = gx(45067),
      lx = (gx(45081), gx(39699)),
      Ix = gx(39691),
      cx = gx(45048),
      vx = gx(45059),
      dx = gx(45074),
      Yx = gx(39722),
      qx = gx(1526);

    function hx(xx) {
      let {
        view: px,
        className: gx
      } = xx;
      const {
        t: Zx
      } = (0, zx.D)(), Px = (0, Yx.m)(Zx, px);
      return null !== Px && (0, qx.jsx)("span", {
        className: Ux()("AchievementProgressNote", gx),
        title: Zx("achievements:progressLimitDetail"),
        children: Px
      })
    }
    var nx = gx(45035);

    function ox(xx) {
      let {
        view: px,
        context: gx
      } = xx;
      const {
        t: Zx,
        selectedLanguage: Px
      } = (0, zx.D)(), bx = null === px.unlockedAt, Fx = (0, Yx.i)(Zx, px), fx = bx || px.toClaim ? (0, Yx.M)(Zx, Px.code, px.xp) : null, kx = gx.rarities.get(px.key), sx = (0, vx.m)(Zx, Px.code, px, Date.now()), wx = null === gx.claims && px.scope !== lx.hb ? Zx("achievements:claimIn", {
        game: (0, Yx.r)(Zx, px.scope)
      }) : Zx("achievements:toClaimTag");
      return (0, qx.jsxs)("div", {
        className: Ux()("AchievementRow", (0, cx.c)(px.difficulty), {
          Locked: bx
        }),
        children: [(0, qx.jsx)(Ix.e, {
          className: "AchievementRowIcon",
          scope: px.scope,
          id: px.id,
          locked: bx,
          hidden: px.hidden
        }), (0, qx.jsxs)("div", {
          className: "AchievementRowBody",
          children: [(0, qx.jsxs)("div", {
            className: "AchievementRowHeading",
            children: [(0, qx.jsxs)("span", {
              className: "AchievementRowTitle",
              children: [(0, Yx.B)(Zx, px), px.tier && (0, qx.jsx)("span", {
                className: "AchievementRowTier",
                title: (0, Yx.u)(Zx, px.tier),
                children: `${(0,nx.D)(px.tier.index)}/${(0,nx.D)(px.tier.count)}`
              })]
            }), null !== fx && (0, qx.jsx)("span", {
              className: "AchievementRowXp",
              children: fx
            }), (0, qx.jsx)(cx.b, {
              difficulty: px.difficulty
            })]
          }), Fx && (0, qx.jsx)("span", {
            className: "AchievementRowDescription",
            children: Fx
          }), (0, qx.jsx)(hx, {
            view: px
          }), (0, qx.jsxs)("div", {
            className: "AchievementRowMeta",
            children: [px.progress && (0, qx.jsx)(Nx.b, {
              value: px.progress.value,
              target: px.progress.target
            }), !bx && (0, qx.jsx)("span", {
              children: Zx("achievements:unlockedOn", {
                date: (0, Yx.c)(Px.code, px.unlockedAt)
              })
            }), px.toClaim && (0, qx.jsx)("span", {
              className: "AchievementRowToClaim",
              children: wx
            }), null !== sx && (0, qx.jsx)("span", {
              children: sx
            }), kx && (0, qx.jsx)(dx.d, {
              rarity: kx
            }), null !== px.companion && (0, qx.jsxs)("span", {
              className: "AchievementRowCompanion",
              children: [(0, qx.jsx)(ax.b, {
                name: "user-group"
              }), Zx("achievements:earnedWith", {
                name: px.companion
              })]
            })]
          })]
        })]
      })
    }

    function Lx(xx) {
      let {
        secrets: px
      } = xx;
      const {
        t: gx,
        selectedLanguage: Zx
      } = (0, zx.D)();
      return (0, qx.jsxs)("div", {
        className: "AchievementRow Locked AchievementSecretsRow",
        children: [(0, qx.jsx)(Ix.e, {
          className: "AchievementRowIcon",
          scope: px[0].scope,
          id: px[0].id,
          locked: !0,
          hidden: !0
        }), (0, qx.jsxs)("div", {
          className: "AchievementRowBody",
          children: [(0, qx.jsx)("span", {
            className: "AchievementRowTitle",
            children: 1 === px.length ? gx("achievements:secretCountOne") : gx("achievements:secretCountMany", {
              count: px.length.toLocaleString(Zx.code)
            })
          }), (0, nx.m)(px).map((xx => {
            let [px, Px] = xx;
            return (0, qx.jsx)("span", {
              className: "AchievementRowDescription",
              children: 1 === Px ? gx("achievements:secretHint", {
                hint: px
              }) : gx("achievements:secretHintShared", {
                hint: px,
                count: Px.toLocaleString(Zx.code)
              })
            }, px)
          }))]
        })]
      })
    }
    var Tx = gx(39735);
    const Cx = 6;

    function Hx(xx) {
      var px;
      let {
        gameNameWithVariation: gx,
        inEventPanel: Zx
      } = xx;
      const Px = function(xx) {
          var px;
          return null !== (px = Fx.f.getAchievementSetsForGame((0, bx.d)(xx, !0))[0]) && void 0 !== px ? px : null
        }(gx),
        Ux = (0, Tx.h)(Px && {
          achScope: Px.scope
        }),
        zx = "loaded" === Ux.status ? Ux.response : null;
      return Px && null !== (null === zx || void 0 === zx ? void 0 : zx.achView) && (0, fx.h)(null !== (px = null === zx || void 0 === zx ? void 0 : zx.achReleasedScopes) && void 0 !== px ? px : fx.b.releasedSets, Px.scope) ? (0, qx.jsx)(Bx, {
        set: Px,
        response: zx,
        inEventPanel: Zx
      }) : null
    }

    function Bx(xx) {
      let {
        set: px,
        response: gx,
        inEventPanel: Px
      } = xx;
      const {
        t: bx,
        selectedLanguage: Fx
      } = (0, zx.D)(), [lx, Ix] = (0, Zx.useState)(!1), cx = (0, Zx.useMemo)((() => function(xx) {
        var px, gx, Zx, Px, Ux, bx, Fx, zx;
        return (0, kx.c)({
          hasRecord: null !== xx,
          releasedScopes: null !== (px = null === xx || void 0 === xx ? void 0 : xx.achReleasedScopes) && void 0 !== px ? px : fx.b.releasedSets,
          scopes: [],
          rewardScopes: [],
          unlocks: null !== (gx = null === xx || void 0 === xx || null === (Zx = xx.achOwnSet) || void 0 === Zx ? void 0 : Zx.achUnlocks) && void 0 !== gx ? gx : {},
          claims: null !== (Px = null === xx || void 0 === xx || null === (Ux = xx.achOwnSet) || void 0 === Ux ? void 0 : Ux.achClaims) && void 0 !== Px ? Px : {},
          counters: null !== (bx = null === xx || void 0 === xx || null === (Fx = xx.achOwnSet) || void 0 === Fx ? void 0 : Fx.achCounters) && void 0 !== bx ? bx : {},
          showcase: null !== (zx = null === xx || void 0 === xx ? void 0 : xx.achView.achShowcase) && void 0 !== zx ? zx : [],
          creatorGames: [],
          creatorSet: null,
          companions: {}
        })
      }(gx)), [gx]), vx = (0, nx.o)(cx, px), dx = vx.filter((xx => !xx.hidden)), Yx = vx.filter((xx => xx.hidden)), hx = (0, nx.A)(cx, px), Tx = {
        claims: null,
        saveShowcase: null,
        rarities: (0, wx.c)(),
        friends: null
      }, Hx = dx.length > Cx || Yx.length > 0;
      return 0 === vx.length ? null : (0, qx.jsx)("section", {
        className: Ux()("GameAchievementsPanel", {
          InEventPanel: Px
        }),
        children: (0, qx.jsxs)("div", {
          className: "GameAchievementsPanelCard",
          children: [(0, qx.jsxs)("div", {
            className: "GameAchievementsPanelHeader",
            children: [(0, qx.jsxs)("h2", {
              className: "GameAchievementsPanelTitle",
              children: [(0, qx.jsx)(ax.b, {
                name: "trophy"
              }), bx("achievements:tab")]
            }), null !== gx && hx.total > 0 && (0, qx.jsx)(Nx.b, {
              value: hx.unlocked,
              target: hx.total,
              compact: !0
            }), null === gx && hx.total > 0 && (0, qx.jsx)("span", {
              className: "GameAchievementsPanelCount",
              children: bx("achievements:gameToEarn", {
                count: hx.total.toLocaleString(Fx.code)
              })
            })]
          }), (0, qx.jsxs)("div", {
            className: "GameAchievementsPanelList",
            children: [(lx ? dx : dx.slice(0, Cx)).map((xx => (0, qx.jsx)(ox, {
              view: xx,
              context: Tx
            }, xx.key))), lx && Yx.length > 0 && (0, qx.jsx)(Lx, {
              secrets: Yx
            })]
          }), Hx && (0, qx.jsx)(sx.S, {
            className: "GameAchievementsPanelMore SmallTextLight",
            onClick: () => {
              Ix(!lx)
            },
            children: lx ? bx("achievements:showLess") : bx("achievements:showAll", {
              count: vx.length.toLocaleString(Fx.code)
            })
          })]
        })
      })
    }
  },
  37048: (xx, px, gx) => {
    gx.d(px, {
      b: () => Zx
    });
    const Zx = 10
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);