export const id = 254;
export const ids = [253, 254];
export const modules = {
  39685: (xx, px, gx) => {
    gx.d(px, {
      d: () => Ix,
      f: () => wx,
      h: () => lx
    });
    var Zx = gx(1352),
      Px = gx.n(Zx),
      Ux = gx(39709),
      bx = gx(39707),
      Fx = gx(39726),
      fx = gx(1429),
      zx = gx(39691),
      kx = gx(39722),
      sx = gx(1526);

    function ax(xx) {
      let {
        achievementKey: px,
        unlockedAt: gx
      } = xx;
      const {
        t: Zx,
        selectedLanguage: Px
      } = (0, fx.D)(), Fx = (0, Ux.j)(px), ax = bx.f.getDefinition(px);
      if (!Fx || !ax) return null;
      const wx = null === gx ? ax.title : `${ax.title}\n${Zx("achievements:unlockedOn",{date:(0,kx.c)(Px.code,gx)})}`;
      return (0, sx.jsx)("span", {
        className: "UnlockedAchievementIcon",
        title: wx,
        children: (0, sx.jsx)(zx.e, {
          scope: Fx.scope,
          id: Fx.name,
          locked: !1
        })
      })
    }

    function wx(xx) {
      var px;
      let {
        unlock: gx,
        onPick: Zx
      } = xx;
      const {
        t: Px
      } = (0, fx.D)(), Ux = null === gx.achKey ? null : bx.f.getDefinition(gx.achKey);
      if (null !== gx.achKey && !Ux) return null;
      const Fx = null !== gx.achKey ? (0, sx.jsx)(ax, {
        achievementKey: gx.achKey,
        unlockedAt: gx.achUnlockedAt
      }) : (0, sx.jsx)("span", {
        className: "UnlockedAchievementIcon",
        title: Px("achievements:secretTitle"),
        children: (0, sx.jsx)(Nx, {
          scope: gx.achScope
        })
      });
      return Zx ? (0, sx.jsx)("button", {
        type: "button",
        className: "RecentAchievementButton",
        "aria-label": null !== (px = null === Ux || void 0 === Ux ? void 0 : Ux.title) && void 0 !== px ? px : Px("achievements:secretTitle"),
        onClick: Zx,
        children: Fx
      }) : Fx
    }

    function Nx(xx) {
      let {
        scope: px
      } = xx;
      return (0, sx.jsx)(zx.e, {
        scope: px,
        id: "",
        locked: !1,
        hidden: !0
      })
    }

    function lx(xx) {
      return bx.f.getKnownKeys(xx)
    }

    function Ix(xx) {
      let {
        showcase: px,
        compact: gx = !1,
        showsEmptySlots: Zx = !1,
        onPick: Ux
      } = xx;
      const fx = lx(px);
      return (0, sx.jsx)("div", {
        className: Px()("AchievementShowcaseBanner", {
          Compact: gx
        }),
        children: Array.from({
          length: Zx ? Fx.f : fx.length
        }, ((xx, px) => {
          const Zx = px < fx.length ? fx[px] : null,
            Fx = null === Zx ? null : bx.f.getDefinition(Zx),
            zx = (0, sx.jsxs)(sx.Fragment, {
              children: [null !== Zx && (0, sx.jsx)(ax, {
                achievementKey: Zx,
                unlockedAt: null
              }), !gx && Fx && (0, sx.jsx)("span", {
                className: "AchievementShowcaseSlotTitle",
                children: Fx.title
              })]
            });
          return Ux && null !== Zx && Fx ? (0, sx.jsx)("button", {
            type: "button",
            className: "AchievementShowcaseSlot Pickable",
            "aria-label": Fx.title,
            onClick: () => {
              Ux(Zx)
            },
            children: zx
          }, Zx) : (0, sx.jsx)("div", {
            className: Px()("AchievementShowcaseSlot", {
              Empty: null === Fx
            }),
            children: zx
          }, null !== Zx && void 0 !== Zx ? Zx : `empty${px}`)
        }))
      })
    }
  },
  39679: (xx, px, gx) => {
    gx.r(px), gx.d(px, {
      ProfileCardAchievements: () => ax,
      default: () => sx
    });
    gx(39682);
    var Zx = gx(39739),
      Px = gx(1429),
      Ux = gx(1693),
      bx = gx(39685),
      Fx = gx(39722),
      fx = gx(39735),
      zx = gx(39737),
      kx = gx(1526);

    function sx(xx) {
      let {
        player: px
      } = xx;
      const gx = (0, fx.h)((0, fx.e)(px));
      return "loaded" === gx.status && null !== gx.response.achView && (0, zx.n)(gx.response.achView, !1) ? (0, kx.jsx)(ax, {
        view: gx.response.achView
      }) : null
    }

    function ax(xx) {
      var px;
      let {
        view: gx
      } = xx;
      const {
        t: fx,
        selectedLanguage: zx
      } = (0, Px.D)();
      if (!Zx.d && 0 === gx.achShowcase.length) return null;
      const sx = (0, Zx.l)(null !== (px = gx.achXp) && void 0 !== px ? px : 0);
      return (0, kx.jsxs)("div", {
        className: "ProfileCardAchievements",
        children: [Zx.d && (0, kx.jsxs)("span", {
          className: "ProfileCardAchievementsLevel SmallTextBold",
          title: (0, Fx.O)(fx, zx.code, sx),
          style: {
            color: (0, Zx.h)(sx.level)
          },
          children: [(0, kx.jsx)(Ux.b, {
            name: "trophy"
          }), fx("achievements:accountLevel", {
            level: sx.level.toLocaleString(zx.code)
          })]
        }), (0, kx.jsx)(bx.d, {
          showcase: gx.achShowcase,
          compact: !0
        })]
      })
    }
  },
  39737: (xx, px, gx) => {
    gx.d(px, {
      c: () => ax,
      d: () => fx,
      g: () => sx,
      j: () => zx,
      l: () => bx,
      n: () => Fx
    });
    var Zx = gx(39707),
      Px = gx(39699),
      Ux = gx(39709);

    function bx(xx) {
      return xx.achRecent.length > 0 || xx.achSets.some((xx => xx.achUnlocked > 0))
    }

    function Fx(xx, px) {
      var gx;
      return px || (null !== (gx = xx.achXp) && void 0 !== gx ? gx : 0) > 0 || bx(xx)
    }

    function fx(xx) {
      let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Zx.f;
      const gx = [],
        bx = [];
      let Fx = 0;
      for (const Zx of xx) {
        const xx = px.getDefinition(Zx);
        xx && (px.isClaimableIn(Zx, []) ? (gx.push(Zx), Fx += (0, Px.db)(xx)) : bx.push((0, Ux.j)(Zx).scope))
      }
      if (0 === gx.length && 0 === bx.length) return null;
      const fx = new Set(bx);
      return {
        keys: gx,
        xp: Fx,
        inGames: bx.length,
        inGameScope: 1 === fx.size ? [...fx][0] : null
      }
    }

    function zx(xx) {
      return xx.achSets.filter((xx => xx.achScope !== Px.hb && xx.achUnlocked > 0)).sort(((xx, px) => px.achUnlocked - xx.achUnlocked || px.achUnlocked / px.achTotal - xx.achUnlocked / xx.achTotal))
    }
    const kx = 4;

    function sx(xx) {
      return xx > kx + 1 ? kx : xx
    }

    function ax(xx) {
      return xx.achRecent.filter((px => null === px.achKey || !xx.achShowcase.includes(px.achKey)))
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