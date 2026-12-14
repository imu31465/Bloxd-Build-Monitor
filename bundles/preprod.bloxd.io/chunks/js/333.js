export const id = 333;
export const ids = [333];
export const modules = {
  43281: (pp, op, gp) => {
    gp.r(op), gp.d(op, {
      AchievementsMenuBody: () => yp,
      AchievementsTabLabel: () => Vp,
      AchievementsTabShown: () => Fp,
      default: () => Sp
    });
    gp(41039);
    var Zp = gp(64),
      Tp = gp(432),
      zp = gp(1401),
      Op = gp(1521),
      Dp = gp(1981),
      ap = gp(43290),
      Bp = gp(43322),
      Ip = gp(43326),
      lp = gp(43348),
      bp = gp(43423),
      jp = gp(43372),
      qp = gp(43430),
      Cp = gp(41085),
      ip = gp(43438),
      Up = gp(37850),
      rp = gp(1620);
    const dp = 9;

    function Vp() {
      var pp, op;
      const {
        t: gp,
        selectedLanguage: Zp
      } = (0, Op.D)(), {
        claimable: Tp
      } = (0, Bp.f)(), zp = (0, Bp.j)(), Dp = (0, Cp.i)(zp ? null : qp.f), ap = (0, qp.g)("loaded" === Dp.status ? Dp.response : null, null), Ip = zp ? Tp.length : null !== (pp = null === (op = ap.snapshot) || void 0 === op ? void 0 : op.claimable.length) && void 0 !== pp ? pp : 0, lp = Zp.code;
      return (0, rp.jsxs)(rp.Fragment, {
        children: [(0, rp.jsx)("span", {
          className: "VisuallyHidden",
          children: gp("achievements:tab")
        }), Ip > 0 && (0, rp.jsx)("span", {
          className: "AchievementsTabCount",
          role: "img",
          "aria-label": gp("achievements:toClaim", {
            count: Ip.toLocaleString(lp)
          }),
          children: Ip > dp ? `${dp.toLocaleString(lp)}+` : Ip.toLocaleString(lp)
        })]
      })
    }
    const vp = {
      claim: async pp => {
        if (!ap.achievementClientState.claim(pp)) throw new Error("The claim request wasn't sent");
        (0, Cp.e)()
      },
      claimAll: async () => {
        if (!ap.achievementClientState.claimAll(null)) throw new Error("The claim request wasn't sent");
        (0, Cp.e)()
      }
    };

    function Sp() {
      const pp = (0, Bp.f)(),
        op = !0 === pp.hidden;
      (0, Zp.useEffect)((() => {
        op && zp.b.openPage(Tp.t.SETTINGS)
      }), [op]);
      const gp = (0, Bp.j)(),
        Op = (0, jp.d)(),
        [ap] = (0, Zp.useState)(ip.g);
      (0, Zp.useEffect)((() => {
        (0, Dp.reportAnalyticsClick)({
          id: "achievements.open_menu"
        }), (0, ip.c)()
      }), []);
      const Ip = (0, Cp.i)(gp ? null : qp.f),
        lp = (0, qp.g)("loaded" === Ip.status ? Ip.response : null, qp.c);
      return gp || null !== lp.snapshot ? (0, rp.jsx)(yp, {
        snapshot: gp ? pp : lp.snapshot,
        canChange: gp,
        saveShowcase: gp ? Ap : lp.saveShowcase,
        claims: gp ? vp : lp.claims,
        friends: Op,
        openOnKey: ap
      }) : (0, rp.jsx)(Rp, {
        failed: "loading" !== Ip.status
      })
    }

    function Rp(pp) {
      let {
        failed: op
      } = pp;
      const {
        t: gp
      } = (0, Op.D)();
      return (0, rp.jsx)(Up.d, {
        className: "AchievementsMenu",
        children: (0, rp.jsx)("div", {
          className: "AchievementsMenuInner",
          children: (0, rp.jsx)("div", {
            className: "AchievementsMenuHeader",
            children: op && (0, rp.jsx)("span", {
              className: "AchievementsMenuNotice",
              children: gp("achievements:loadFailed")
            })
          })
        })
      })
    }

    function Fp(pp) {
      let {
        children: op
      } = pp;
      const {
        hidden: gp
      } = (0, Bp.f)();
      return !0 === gp ? null : (0, rp.jsx)(rp.Fragment, {
        children: op
      })
    }
    async function Ap(pp) {
      if (!ap.achievementClientState.setShowcase(pp)) throw new Error("The showcase request wasn't sent")
    }

    function yp(pp) {
      let {
        snapshot: op,
        canChange: gp,
        saveShowcase: Zp = (gp ? Ap : null),
        claims: Tp = (gp ? vp : null),
        friends: zp,
        openOnKey: Dp = null,
        tabsInMenuBar: ap = !0
      } = pp;
      const {
        t: jp
      } = (0, Op.D)(), qp = {
        claims: Tp,
        saveShowcase: Zp,
        rarities: (0, Bp.e)(),
        friends: zp
      };
      return (0, rp.jsx)(Up.d, {
        className: "AchievementsMenu",
        children: (0, rp.jsxs)("div", {
          className: "AchievementsMenuInner",
          children: [(0, rp.jsxs)("div", {
            className: "AchievementsMenuHeader",
            children: [(0, rp.jsx)(bp.e, {
              level: op.level,
              wide: !0
            }), Tp && (0, rp.jsx)(lp.b, {
              snapshot: op,
              claims: Tp,
              className: "AchievementsMenuClaimAll",
              failedClassName: "AchievementsMenuNotice"
            }), !op.hasRecord && (0, rp.jsx)("span", {
              className: "AchievementsMenuNotice",
              children: jp("achievements:noRecordYet")
            }), !gp && 0 === op.claimable.length && op.unclaimed.length > 0 && (0, rp.jsx)("span", {
              className: "AchievementsMenuNotice",
              children: jp("achievements:readOnly")
            })]
          }), (0, rp.jsx)(Ip.b, {
            snapshot: op,
            context: qp,
            openOnKey: Dp,
            tabsInMenuBar: ap
          })]
        })
      })
    }
  },
  43438: (pp, op, gp) => {
    gp.d(op, {
      c: () => Dp,
      g: () => Op,
      h: () => zp
    });
    const Zp = 5e3;
    let Tp = null;

    function zp(pp) {
      Tp = {
        key: pp,
        atMs: performance.now()
      }
    }

    function Op() {
      return Tp && performance.now() - Tp.atMs < Zp ? Tp.key : null
    }

    function Dp() {
      Tp = null
    }
  }
};
Object.freeze(modules);
for (const pp in modules) Object.freeze(modules[pp]);