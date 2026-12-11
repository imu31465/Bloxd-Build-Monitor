export const id = 268;
export const ids = [267, 268];
export const modules = {
  40207: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      b: () => Yx,
      e: () => Px,
      h: () => jx
    });
    var Kx = Hx(1311),
      rx = Hx.n(Kx),
      vx = Hx(4199),
      Bx = Hx(40217),
      ox = Hx(40228),
      fx = Hx(1391),
      cx = Hx(40215),
      Tx = Hx(40225),
      px = Hx(1482);

    function hx(xx) {
      let {
        achievementKey: Ex,
        unlockedAt: Hx
      } = xx;
      const {
        t: Kx,
        selectedLanguage: rx
      } = (0, fx.J)(), ox = (0, vx.i)(Ex), hx = Bx.c.getDefinition(Ex);
      if (!ox || !hx) return null;
      const Px = null === Hx ? hx.title : `${hx.title}\n${Kx("achievements:unlockedOn",{date:(0,Tx.c)(rx.code,Hx)})}`;
      return (0, px.jsx)("span", {
        className: "UnlockedAchievementIcon",
        title: Px,
        children: (0, px.jsx)(cx.e, {
          scope: ox.scope,
          id: ox.name,
          locked: !1
        })
      })
    }

    function Px(xx) {
      var Ex;
      let {
        unlock: Hx,
        onPick: Kx
      } = xx;
      const {
        t: rx
      } = (0, fx.J)(), vx = null === Hx.achKey ? null : Bx.c.getDefinition(Hx.achKey);
      if (null !== Hx.achKey && !vx) return null;
      const ox = null !== Hx.achKey ? (0, px.jsx)(hx, {
        achievementKey: Hx.achKey,
        unlockedAt: Hx.achUnlockedAt
      }) : (0, px.jsx)("span", {
        className: "UnlockedAchievementIcon",
        title: rx("achievements:secretTitle"),
        children: (0, px.jsx)(Zx, {
          scope: Hx.achScope
        })
      });
      return Kx ? (0, px.jsx)("button", {
        type: "button",
        className: "RecentAchievementButton",
        "aria-label": null !== (Ex = null === vx || void 0 === vx ? void 0 : vx.title) && void 0 !== Ex ? Ex : rx("achievements:secretTitle"),
        onClick: Kx,
        children: ox
      }) : ox
    }

    function Zx(xx) {
      let {
        scope: Ex
      } = xx;
      return (0, px.jsx)(cx.e, {
        scope: Ex,
        id: "",
        locked: !1,
        hidden: !0
      })
    }

    function jx(xx) {
      return Bx.c.getKnownKeys(xx)
    }

    function Yx(xx) {
      let {
        showcase: Ex,
        compact: Hx = !1,
        showsEmptySlots: Kx = !1,
        onPick: vx
      } = xx;
      const fx = jx(Ex);
      return (0, px.jsx)("div", {
        className: rx()("AchievementShowcaseBanner", {
          Compact: Hx
        }),
        children: Array.from({
          length: Kx ? ox.f : fx.length
        }, ((xx, Ex) => {
          const Kx = Ex < fx.length ? fx[Ex] : null,
            ox = null === Kx ? null : Bx.c.getDefinition(Kx),
            cx = (0, px.jsxs)(px.Fragment, {
              children: [null !== Kx && (0, px.jsx)(hx, {
                achievementKey: Kx,
                unlockedAt: null
              }), !Hx && ox && (0, px.jsx)("span", {
                className: "AchievementShowcaseSlotTitle",
                children: ox.title
              })]
            });
          return vx && null !== Kx && ox ? (0, px.jsx)("button", {
            type: "button",
            className: "AchievementShowcaseSlot Pickable",
            "aria-label": ox.title,
            onClick: () => {
              vx(Kx)
            },
            children: cx
          }, Kx) : (0, px.jsx)("div", {
            className: rx()("AchievementShowcaseSlot", {
              Empty: null === ox
            }),
            children: cx
          }, null !== Kx && void 0 !== Kx ? Kx : `empty${Ex}`)
        }))
      })
    }
  },
  40198: (xx, Ex, Hx) => {
    Hx.r(Ex), Hx.d(Ex, {
      ProfileCardAchievements: () => hx,
      default: () => px
    });
    Hx(40204);
    var Kx = Hx(40244),
      rx = Hx(1391),
      vx = Hx(1700),
      Bx = Hx(40207),
      ox = Hx(40225),
      fx = Hx(40234),
      cx = Hx(40241),
      Tx = Hx(1482);

    function px(xx) {
      let {
        player: Ex
      } = xx;
      const Hx = (0, fx.h)((0, fx.b)(Ex));
      return "loaded" === Hx.status && null !== Hx.response.achView && (0, cx.t)(Hx.response.achView, !1) ? (0, Tx.jsx)(hx, {
        view: Hx.response.achView
      }) : null
    }

    function hx(xx) {
      var Ex;
      let {
        view: Hx
      } = xx;
      const {
        t: fx,
        selectedLanguage: cx
      } = (0, rx.J)();
      if (!Kx.e && 0 === Hx.achShowcase.length) return null;
      const px = (0, Kx.i)(null !== (Ex = Hx.achXp) && void 0 !== Ex ? Ex : 0);
      return (0, Tx.jsxs)("div", {
        className: "ProfileCardAchievements",
        children: [Kx.e && (0, Tx.jsxs)("span", {
          className: "ProfileCardAchievementsLevel SmallTextBold",
          title: (0, ox.K)(fx, cx.code, px),
          style: {
            color: (0, Kx.f)(px.level)
          },
          children: [(0, Tx.jsx)(vx.c, {
            name: "trophy"
          }), fx("achievements:accountLevel", {
            level: px.level.toLocaleString(cx.code)
          })]
        }), (0, Tx.jsx)(Bx.b, {
          showcase: Hx.achShowcase,
          compact: !0
        })]
      })
    }
  },
  40241: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      e: () => hx,
      i: () => fx,
      m: () => px,
      q: () => cx,
      s: () => Bx,
      t: () => ox
    });
    var Kx = Hx(40217),
      rx = Hx(4202),
      vx = Hx(4199);

    function Bx(xx) {
      return xx.achRecent.length > 0 || xx.achSets.some((xx => xx.achUnlocked > 0))
    }

    function ox(xx, Ex) {
      var Hx;
      return Ex || (null !== (Hx = xx.achXp) && void 0 !== Hx ? Hx : 0) > 0 || Bx(xx)
    }

    function fx(xx) {
      let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Kx.c;
      const Hx = [],
        Bx = [];
      let ox = 0;
      for (const Kx of xx) {
        const xx = Ex.getDefinition(Kx);
        xx && (Ex.isClaimableIn(Kx, []) ? (Hx.push(Kx), ox += (0, rx._)(xx)) : Bx.push((0, vx.i)(Kx).scope))
      }
      if (0 === Hx.length && 0 === Bx.length) return null;
      const fx = new Set(Bx);
      return {
        keys: Hx,
        xp: ox,
        inGames: Bx.length,
        inGameScope: 1 === fx.size ? [...fx][0] : null
      }
    }

    function cx(xx) {
      return xx.achSets.filter((xx => xx.achScope !== rx.eb && xx.achUnlocked > 0)).sort(((xx, Ex) => Ex.achUnlocked - xx.achUnlocked || Ex.achUnlocked / Ex.achTotal - xx.achUnlocked / xx.achTotal))
    }
    const Tx = 4;

    function px(xx) {
      return xx > Tx + 1 ? Tx : xx
    }

    function hx(xx) {
      return xx.achRecent.filter((Ex => null === Ex.achKey || !xx.achShowcase.includes(Ex.achKey)))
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