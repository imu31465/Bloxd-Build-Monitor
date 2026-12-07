export const id = 343;
export const ids = [343];
export const modules = {
  45024: (bb, Lb, Qb) => {
    Qb.r(Lb), Qb.d(Lb, {
      AchievementsMenuBody: () => gb,
      AchievementsTabLabel: () => lb,
      AchievementsTabShown: () => zb,
      default: () => sb
    });
    Qb(39640);
    var Yb = Qb(73),
      Vb = Qb(430),
      Hb = Qb(23),
      Sb = Qb(1477),
      rb = Qb(1852),
      fb = Qb(45032),
      mb = Qb(45064),
      Ab = Qb(45068),
      Fb = Qb(45085),
      wb = Qb(45132),
      Xb = Qb(45094),
      Gb = Qb(45140),
      Tb = Qb(39688),
      kb = Qb(45156),
      ib = Qb(1569);
    const ab = 9;

    function lb() {
      var bb, Lb;
      const {
        t: Qb,
        selectedLanguage: Yb
      } = (0, Sb.F)(), {
        claimable: Vb
      } = (0, mb.d)(), rb = (0, mb.e)(), {
        openEverythingMenuName: fb
      } = (0, Hb.m)(["openEverythingMenuName"]), Ab = (0, Tb.h)(rb || null === fb ? null : Gb.f), Fb = (0, Gb.h)("loaded" === Ab.status ? Ab.response : null, null), wb = rb ? Vb.length : null !== (bb = null === (Lb = Fb.snapshot) || void 0 === Lb ? void 0 : Lb.claimable.length) && void 0 !== bb ? bb : 0, Xb = Yb.code;
      return (0, ib.jsxs)(ib.Fragment, {
        children: [Qb("achievements:tab"), wb > 0 && (0, ib.jsx)("span", {
          className: "AchievementsTabCount",
          role: "img",
          "aria-label": Qb("achievements:toClaim", {
            count: wb.toLocaleString(Xb)
          }),
          children: wb > ab ? `${ab.toLocaleString(Xb)}+` : wb.toLocaleString(Xb)
        })]
      })
    }
    const Nb = {
      claim: async bb => {
        if (!fb.achievementClientState.claim(bb)) throw new Error("The claim request wasn't sent");
        (0, Tb.f)()
      },
      claimAll: async () => {
        if (!fb.achievementClientState.claimAll(null)) throw new Error("The claim request wasn't sent");
        (0, Tb.f)()
      }
    };

    function sb() {
      const bb = (0, mb.d)(),
        Lb = (0, mb.e)(),
        Qb = (0, Xb.f)(),
        [Vb] = (0, Yb.useState)(kb.d);
      (0, Yb.useEffect)((() => {
        (0, rb.reportAnalyticsClick)({
          id: "achievements.open_menu"
        }), (0, kb.b)()
      }), []);
      const Hb = (0, Tb.h)(Lb ? null : Gb.f),
        Sb = (0, Gb.h)("loaded" === Hb.status ? Hb.response : null, Gb.c);
      return Lb || null !== Sb.snapshot ? (0, ib.jsx)(gb, {
        snapshot: Lb ? bb : Sb.snapshot,
        canChange: Lb,
        saveShowcase: Lb ? Pb : Sb.saveShowcase,
        claims: Lb ? Nb : Sb.claims,
        friends: Qb,
        openOnKey: Vb
      }) : (0, ib.jsx)(xb, {
        failed: "loading" !== Hb.status
      })
    }

    function xb(bb) {
      let {
        failed: Lb
      } = bb;
      const {
        t: Qb
      } = (0, Sb.F)();
      return (0, ib.jsx)("div", {
        className: "AchievementsMenu",
        children: (0, ib.jsx)("div", {
          className: "AchievementsMenuInner",
          children: (0, ib.jsx)("div", {
            className: "AchievementsMenuHeader",
            children: Lb && (0, ib.jsx)("span", {
              className: "AchievementsMenuNotice",
              children: Qb("achievements:loadFailed")
            })
          })
        })
      })
    }

    function zb(bb) {
      let {
        children: Lb
      } = bb;
      const {
        hidden: Qb
      } = (0, mb.d)(), {
        openEverythingMenuName: Sb
      } = (0, Hb.m)(["openEverythingMenuName"]), rb = !0 === Qb && Sb === Vb.x;
      return (0, Yb.useEffect)((() => {
        rb && Hb.c.set({
          openEverythingMenuName: Vb.p.SETTINGS
        })
      }), [rb]), !0 === Qb ? null : (0, ib.jsx)(ib.Fragment, {
        children: Lb
      })
    }
    async function Pb(bb) {
      if (!fb.achievementClientState.setShowcase(bb)) throw new Error("The showcase request wasn't sent")
    }

    function gb(bb) {
      let {
        snapshot: Lb,
        canChange: Qb,
        saveShowcase: Yb = (Qb ? Pb : null),
        claims: Vb = (Qb ? Nb : null),
        friends: Hb,
        openOnKey: rb = null
      } = bb;
      const {
        t: fb
      } = (0, Sb.F)(), Xb = {
        claims: Vb,
        saveShowcase: Yb,
        rarities: (0, mb.b)(),
        friends: Hb
      };
      return (0, ib.jsx)("div", {
        className: "AchievementsMenu",
        children: (0, ib.jsxs)("div", {
          className: "AchievementsMenuInner",
          children: [(0, ib.jsxs)("div", {
            className: "AchievementsMenuHeader",
            children: [(0, ib.jsx)(wb.c, {
              level: Lb.level,
              wide: !0
            }), Vb && (0, ib.jsx)(Fb.b, {
              snapshot: Lb,
              claims: Vb,
              className: "AchievementsMenuClaimAll",
              failedClassName: "AchievementsMenuNotice"
            }), !Lb.hasRecord && (0, ib.jsx)("span", {
              className: "AchievementsMenuNotice",
              children: fb("achievements:noRecordYet")
            }), !Qb && 0 === Lb.claimable.length && Lb.unclaimed.length > 0 && (0, ib.jsx)("span", {
              className: "AchievementsMenuNotice",
              children: fb("achievements:readOnly")
            })]
          }), (0, ib.jsx)(Ab.d, {
            snapshot: Lb,
            context: Xb,
            openOnKey: rb
          })]
        })
      })
    }
  },
  45156: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      b: () => rb,
      d: () => Sb,
      e: () => Hb
    });
    const Yb = 5e3;
    let Vb = null;

    function Hb(bb) {
      Vb = {
        key: bb,
        atMs: performance.now()
      }
    }

    function Sb() {
      return Vb && performance.now() - Vb.atMs < Yb ? Vb.key : null
    }

    function rb() {
      Vb = null
    }
  }
};
Object.freeze(modules);
for (const bb in modules) Object.freeze(modules[bb]);