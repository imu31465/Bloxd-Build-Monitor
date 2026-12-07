export const id = 343;
export const ids = [343];
export const modules = {
  44984: (xx, px, gx) => {
    gx.r(px), gx.d(px, {
      AchievementsMenuBody: () => Lx,
      AchievementsTabLabel: () => dx,
      AchievementsTabShown: () => nx,
      default: () => qx
    });
    gx(39682);
    var Zx = gx(74),
      Px = gx(475),
      Ux = gx(24),
      bx = gx(1429),
      Fx = gx(1812),
      fx = gx(44991),
      zx = gx(45019),
      kx = gx(45022),
      sx = gx(45043),
      ax = gx(45094),
      wx = gx(45052),
      Nx = gx(45097),
      lx = gx(39735),
      Ix = gx(45111),
      cx = gx(1526);
    const vx = 9;

    function dx() {
      var xx, px;
      const {
        t: gx,
        selectedLanguage: Zx
      } = (0, bx.D)(), {
        claimable: Px
      } = (0, zx.g)(), Fx = (0, zx.i)(), {
        openEverythingMenuName: fx
      } = (0, Ux.p)(["openEverythingMenuName"]), kx = (0, lx.h)(Fx || null === fx ? null : Nx.g), sx = (0, Nx.i)("loaded" === kx.status ? kx.response : null, null), ax = Fx ? Px.length : null !== (xx = null === (px = sx.snapshot) || void 0 === px ? void 0 : px.claimable.length) && void 0 !== xx ? xx : 0, wx = Zx.code;
      return (0, cx.jsxs)(cx.Fragment, {
        children: [gx("achievements:tab"), ax > 0 && (0, cx.jsx)("span", {
          className: "AchievementsTabCount",
          role: "img",
          "aria-label": gx("achievements:toClaim", {
            count: ax.toLocaleString(wx)
          }),
          children: ax > vx ? `${vx.toLocaleString(wx)}+` : ax.toLocaleString(wx)
        })]
      })
    }
    const Yx = {
      claim: async xx => {
        if (!fx.achievementClientState.claim(xx)) throw new Error("The claim request wasn't sent");
        (0, lx.g)()
      },
      claimAll: async () => {
        if (!fx.achievementClientState.claimAll(null)) throw new Error("The claim request wasn't sent");
        (0, lx.g)()
      }
    };

    function qx() {
      const xx = (0, zx.g)(),
        px = (0, zx.i)(),
        gx = (0, wx.h)(),
        [Px] = (0, Zx.useState)(Ix.g);
      (0, Zx.useEffect)((() => {
        (0, Fx.reportAnalyticsClick)({
          id: "achievements.open_menu"
        }), (0, Ix.d)()
      }), []);
      const Ux = (0, lx.h)(px ? null : Nx.g),
        bx = (0, Nx.i)("loaded" === Ux.status ? Ux.response : null, Nx.c);
      return px || null !== bx.snapshot ? (0, cx.jsx)(Lx, {
        snapshot: px ? xx : bx.snapshot,
        canChange: px,
        saveShowcase: px ? ox : bx.saveShowcase,
        claims: px ? Yx : bx.claims,
        friends: gx,
        openOnKey: Px
      }) : (0, cx.jsx)(hx, {
        failed: "loading" !== Ux.status
      })
    }

    function hx(xx) {
      let {
        failed: px
      } = xx;
      const {
        t: gx
      } = (0, bx.D)();
      return (0, cx.jsx)("div", {
        className: "AchievementsMenu",
        children: (0, cx.jsx)("div", {
          className: "AchievementsMenuInner",
          children: (0, cx.jsx)("div", {
            className: "AchievementsMenuHeader",
            children: px && (0, cx.jsx)("span", {
              className: "AchievementsMenuNotice",
              children: gx("achievements:loadFailed")
            })
          })
        })
      })
    }

    function nx(xx) {
      let {
        children: px
      } = xx;
      const {
        hidden: gx
      } = (0, zx.g)(), {
        openEverythingMenuName: bx
      } = (0, Ux.p)(["openEverythingMenuName"]), Fx = !0 === gx && bx === Px.q;
      return (0, Zx.useEffect)((() => {
        Fx && Ux.e.set({
          openEverythingMenuName: Px.k.SETTINGS
        })
      }), [Fx]), !0 === gx ? null : (0, cx.jsx)(cx.Fragment, {
        children: px
      })
    }
    async function ox(xx) {
      if (!fx.achievementClientState.setShowcase(xx)) throw new Error("The showcase request wasn't sent")
    }

    function Lx(xx) {
      let {
        snapshot: px,
        canChange: gx,
        saveShowcase: Zx = (gx ? ox : null),
        claims: Px = (gx ? Yx : null),
        friends: Ux,
        openOnKey: Fx = null
      } = xx;
      const {
        t: fx
      } = (0, bx.D)(), wx = {
        claims: Px,
        saveShowcase: Zx,
        rarities: (0, zx.c)(),
        friends: Ux
      };
      return (0, cx.jsx)("div", {
        className: "AchievementsMenu",
        children: (0, cx.jsxs)("div", {
          className: "AchievementsMenuInner",
          children: [(0, cx.jsxs)("div", {
            className: "AchievementsMenuHeader",
            children: [(0, cx.jsx)(ax.b, {
              level: px.level,
              wide: !0
            }), Px && (0, cx.jsx)(sx.d, {
              snapshot: px,
              claims: Px,
              className: "AchievementsMenuClaimAll",
              failedClassName: "AchievementsMenuNotice"
            }), !px.hasRecord && (0, cx.jsx)("span", {
              className: "AchievementsMenuNotice",
              children: fx("achievements:noRecordYet")
            }), !gx && 0 === px.claimable.length && px.unclaimed.length > 0 && (0, cx.jsx)("span", {
              className: "AchievementsMenuNotice",
              children: fx("achievements:readOnly")
            })]
          }), (0, cx.jsx)(kx.c, {
            snapshot: px,
            context: wx,
            openOnKey: Fx
          })]
        })
      })
    }
  },
  45111: (xx, px, gx) => {
    gx.d(px, {
      d: () => Fx,
      g: () => bx,
      j: () => Ux
    });
    const Zx = 5e3;
    let Px = null;

    function Ux(xx) {
      Px = {
        key: xx,
        atMs: performance.now()
      }
    }

    function bx() {
      return Px && performance.now() - Px.atMs < Zx ? Px.key : null
    }

    function Fx() {
      Px = null
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);