export const id = 317;
export const ids = [317];
export const modules = {
  42464: (xx, Ex, Hx) => {
    Hx.r(Ex), Hx.d(Ex, {
      AchievementsMenuBody: () => bx,
      AchievementsTabLabel: () => Gx,
      AchievementsTabShown: () => tx,
      default: () => ax
    });
    Hx(40204);
    var Kx = Hx(76),
      rx = Hx(452),
      vx = Hx(25),
      Bx = Hx(1391),
      ox = Hx(1811),
      fx = Hx(42469),
      cx = Hx(42499),
      Tx = Hx(42505),
      px = Hx(42520),
      hx = Hx(42581),
      Px = Hx(42537),
      Zx = Hx(42587),
      jx = Hx(40234),
      Yx = Hx(42605),
      Sx = Hx(1482);
    const dx = 9;

    function Gx() {
      var xx, Ex;
      const {
        t: Hx,
        selectedLanguage: Kx
      } = (0, Bx.J)(), {
        claimable: rx
      } = (0, cx.f)(), ox = (0, cx.j)(), {
        openEverythingMenuName: fx
      } = (0, vx.j)(["openEverythingMenuName"]), Tx = (0, jx.h)(ox || null === fx ? null : Zx.h), px = (0, Zx.j)("loaded" === Tx.status ? Tx.response : null, null), hx = ox ? rx.length : null !== (xx = null === (Ex = px.snapshot) || void 0 === Ex ? void 0 : Ex.claimable.length) && void 0 !== xx ? xx : 0, Px = Kx.code;
      return (0, Sx.jsxs)(Sx.Fragment, {
        children: [Hx("achievements:tab"), hx > 0 && (0, Sx.jsx)("span", {
          className: "AchievementsTabCount",
          role: "img",
          "aria-label": Hx("achievements:toClaim", {
            count: hx.toLocaleString(Px)
          }),
          children: hx > dx ? `${dx.toLocaleString(Px)}+` : hx.toLocaleString(Px)
        })]
      })
    }
    const ux = {
      claim: async xx => {
        if (!fx.achievementClientState.claim(xx)) throw new Error("The claim request wasn't sent");
        (0, jx.f)()
      },
      claimAll: async () => {
        if (!fx.achievementClientState.claimAll(null)) throw new Error("The claim request wasn't sent");
        (0, jx.f)()
      }
    };

    function ax() {
      const xx = (0, cx.f)(),
        Ex = (0, cx.j)(),
        Hx = (0, Px.f)(),
        [rx] = (0, Kx.useState)(Yx.g);
      (0, Kx.useEffect)((() => {
        (0, ox.reportAnalyticsClick)({
          id: "achievements.open_menu"
        }), (0, Yx.c)()
      }), []);
      const vx = (0, jx.h)(Ex ? null : Zx.h),
        Bx = (0, Zx.j)("loaded" === vx.status ? vx.response : null, Zx.e);
      return Ex || null !== Bx.snapshot ? (0, Sx.jsx)(bx, {
        snapshot: Ex ? xx : Bx.snapshot,
        canChange: Ex,
        saveShowcase: Ex ? Ax : Bx.saveShowcase,
        claims: Ex ? ux : Bx.claims,
        friends: Hx,
        openOnKey: rx
      }) : (0, Sx.jsx)(Rx, {
        failed: "loading" !== vx.status
      })
    }

    function Rx(xx) {
      let {
        failed: Ex
      } = xx;
      const {
        t: Hx
      } = (0, Bx.J)();
      return (0, Sx.jsx)("div", {
        className: "AchievementsMenu",
        children: (0, Sx.jsx)("div", {
          className: "AchievementsMenuInner",
          children: (0, Sx.jsx)("div", {
            className: "AchievementsMenuHeader",
            children: Ex && (0, Sx.jsx)("span", {
              className: "AchievementsMenuNotice",
              children: Hx("achievements:loadFailed")
            })
          })
        })
      })
    }

    function tx(xx) {
      let {
        children: Ex
      } = xx;
      const {
        hidden: Hx
      } = (0, cx.f)(), {
        openEverythingMenuName: Bx
      } = (0, vx.j)(["openEverythingMenuName"]), ox = !0 === Hx && Bx === rx.t;
      return (0, Kx.useEffect)((() => {
        ox && vx.d.set({
          openEverythingMenuName: rx.l.SETTINGS
        })
      }), [ox]), !0 === Hx ? null : (0, Sx.jsx)(Sx.Fragment, {
        children: Ex
      })
    }
    async function Ax(xx) {
      if (!fx.achievementClientState.setShowcase(xx)) throw new Error("The showcase request wasn't sent")
    }

    function bx(xx) {
      let {
        snapshot: Ex,
        canChange: Hx,
        saveShowcase: Kx = (Hx ? Ax : null),
        claims: rx = (Hx ? ux : null),
        friends: vx,
        openOnKey: ox = null
      } = xx;
      const {
        t: fx
      } = (0, Bx.J)(), Px = {
        claims: rx,
        saveShowcase: Kx,
        rarities: (0, cx.d)(),
        friends: vx
      };
      return (0, Sx.jsx)("div", {
        className: "AchievementsMenu",
        children: (0, Sx.jsxs)("div", {
          className: "AchievementsMenuInner",
          children: [(0, Sx.jsxs)("div", {
            className: "AchievementsMenuHeader",
            children: [(0, Sx.jsx)(hx.c, {
              level: Ex.level,
              wide: !0
            }), rx && (0, Sx.jsx)(px.e, {
              snapshot: Ex,
              claims: rx,
              className: "AchievementsMenuClaimAll",
              failedClassName: "AchievementsMenuNotice"
            }), !Ex.hasRecord && (0, Sx.jsx)("span", {
              className: "AchievementsMenuNotice",
              children: fx("achievements:noRecordYet")
            }), !Hx && 0 === Ex.claimable.length && Ex.unclaimed.length > 0 && (0, Sx.jsx)("span", {
              className: "AchievementsMenuNotice",
              children: fx("achievements:readOnly")
            })]
          }), (0, Sx.jsx)(Tx.b, {
            snapshot: Ex,
            context: Px,
            openOnKey: ox
          })]
        })
      })
    }
  },
  42605: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      c: () => ox,
      g: () => Bx,
      k: () => vx
    });
    const Kx = 5e3;
    let rx = null;

    function vx(xx) {
      rx = {
        key: xx,
        atMs: performance.now()
      }
    }

    function Bx() {
      return rx && performance.now() - rx.atMs < Kx ? rx.key : null
    }

    function ox() {
      rx = null
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);