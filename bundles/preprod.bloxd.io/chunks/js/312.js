export const id = 312;
export const ids = [312];
export const modules = {
  42309: (rr, Wr, or) => {
    or.r(Wr), or.d(Wr, {
      AchievementsMenuBody: () => ar,
      AchievementsTabLabel: () => pr,
      AchievementsTabShown: () => Qr,
      default: () => Lr
    });
    or(39999);
    var mr = or(68),
      xr = or(412),
      Vr = or(20),
      Zr = or(1329),
      dr = or(1776),
      Rr = or(42313),
      gr = or(42345),
      Xr = or(42351),
      nr = or(42370),
      Sr = or(42425),
      Er = or(42379),
      Br = or(42427),
      Nr = or(40036),
      Ur = or(42437),
      zr = or(1425);
    const Dr = 9;

    function pr() {
      var rr, Wr;
      const {
        t: or,
        selectedLanguage: mr
      } = (0, Zr.v)(), {
        claimable: xr
      } = (0, gr.f)(), dr = (0, gr.g)(), {
        openEverythingMenuName: Rr
      } = (0, Vr.s)(["openEverythingMenuName"]), Xr = (0, Nr.h)(dr || null === Rr ? null : Br.i), nr = (0, Br.j)("loaded" === Xr.status ? Xr.response : null, null), Sr = dr ? xr.length : null !== (rr = null === (Wr = nr.snapshot) || void 0 === Wr ? void 0 : Wr.claimable.length) && void 0 !== rr ? rr : 0, Er = mr.code;
      return (0, zr.jsxs)(zr.Fragment, {
        children: [or("achievements:tab"), Sr > 0 && (0, zr.jsx)("span", {
          className: "AchievementsTabCount",
          role: "img",
          "aria-label": or("achievements:toClaim", {
            count: Sr.toLocaleString(Er)
          }),
          children: Sr > Dr ? `${Dr.toLocaleString(Er)}+` : Sr.toLocaleString(Er)
        })]
      })
    }
    const Kr = {
      claim: async rr => {
        if (!Rr.achievementClientState.claim(rr)) throw new Error("The claim request wasn't sent");
        (0, Nr.d)()
      },
      claimAll: async () => {
        if (!Rr.achievementClientState.claimAll(null)) throw new Error("The claim request wasn't sent");
        (0, Nr.d)()
      }
    };

    function Lr() {
      const rr = (0, gr.f)(),
        Wr = (0, gr.g)(),
        or = (0, Er.g)(),
        [xr] = (0, mr.useState)(Ur.f);
      (0, mr.useEffect)((() => {
        (0, dr.reportAnalyticsClick)({
          id: "achievements.open_menu"
        }), (0, Ur.b)()
      }), []);
      const Vr = (0, Nr.h)(Wr ? null : Br.i),
        Zr = (0, Br.j)("loaded" === Vr.status ? Vr.response : null, Br.e);
      return Wr || null !== Zr.snapshot ? (0, zr.jsx)(ar, {
        snapshot: Wr ? rr : Zr.snapshot,
        canChange: Wr,
        saveShowcase: Wr ? Fr : Zr.saveShowcase,
        claims: Wr ? Kr : Zr.claims,
        friends: or,
        openOnKey: xr
      }) : (0, zr.jsx)(lr, {
        failed: "loading" !== Vr.status
      })
    }

    function lr(rr) {
      let {
        failed: Wr
      } = rr;
      const {
        t: or
      } = (0, Zr.v)();
      return (0, zr.jsx)("div", {
        className: "AchievementsMenu",
        children: (0, zr.jsx)("div", {
          className: "AchievementsMenuInner",
          children: (0, zr.jsx)("div", {
            className: "AchievementsMenuHeader",
            children: Wr && (0, zr.jsx)("span", {
              className: "AchievementsMenuNotice",
              children: or("achievements:loadFailed")
            })
          })
        })
      })
    }

    function Qr(rr) {
      let {
        children: Wr
      } = rr;
      const {
        hidden: or
      } = (0, gr.f)(), {
        openEverythingMenuName: Zr
      } = (0, Vr.s)(["openEverythingMenuName"]), dr = !0 === or && Zr === xr.w;
      return (0, mr.useEffect)((() => {
        dr && Vr.d.set({
          openEverythingMenuName: xr.o.SETTINGS
        })
      }), [dr]), !0 === or ? null : (0, zr.jsx)(zr.Fragment, {
        children: Wr
      })
    }
    async function Fr(rr) {
      if (!Rr.achievementClientState.setShowcase(rr)) throw new Error("The showcase request wasn't sent")
    }

    function ar(rr) {
      let {
        snapshot: Wr,
        canChange: or,
        saveShowcase: mr = (or ? Fr : null),
        claims: xr = (or ? Kr : null),
        friends: Vr,
        openOnKey: dr = null
      } = rr;
      const {
        t: Rr
      } = (0, Zr.v)(), Er = {
        claims: xr,
        saveShowcase: mr,
        rarities: (0, gr.c)(),
        friends: Vr
      };
      return (0, zr.jsx)("div", {
        className: "AchievementsMenu",
        children: (0, zr.jsxs)("div", {
          className: "AchievementsMenuInner",
          children: [(0, zr.jsxs)("div", {
            className: "AchievementsMenuHeader",
            children: [(0, zr.jsx)(Sr.e, {
              level: Wr.level,
              wide: !0
            }), xr && (0, zr.jsx)(nr.c, {
              snapshot: Wr,
              claims: xr,
              className: "AchievementsMenuClaimAll",
              failedClassName: "AchievementsMenuNotice"
            }), !Wr.hasRecord && (0, zr.jsx)("span", {
              className: "AchievementsMenuNotice",
              children: Rr("achievements:noRecordYet")
            }), !or && 0 === Wr.claimable.length && Wr.unclaimed.length > 0 && (0, zr.jsx)("span", {
              className: "AchievementsMenuNotice",
              children: Rr("achievements:readOnly")
            })]
          }), (0, zr.jsx)(Xr.e, {
            snapshot: Wr,
            context: Er,
            openOnKey: dr
          })]
        })
      })
    }
  },
  42437: (rr, Wr, or) => {
    or.d(Wr, {
      b: () => dr,
      f: () => Zr,
      g: () => Vr
    });
    const mr = 5e3;
    let xr = null;

    function Vr(rr) {
      xr = {
        key: rr,
        atMs: performance.now()
      }
    }

    function Zr() {
      return xr && performance.now() - xr.atMs < mr ? xr.key : null
    }

    function dr() {
      xr = null
    }
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);