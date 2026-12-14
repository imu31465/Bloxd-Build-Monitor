export const id = 338;
export const ids = [338];
export const modules = {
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
  },
  44586: (pp, op, gp) => {
    gp.r(op), gp.d(op, {
      LegacyAchievementsMenuBody: () => yp,
      LegacyAchievementsTabLabel: () => Vp,
      LegacyAchievementsTabShown: () => Fp,
      default: () => Sp
    });
    gp(41039);
    var Zp = gp(64),
      Tp = gp(432),
      zp = gp(1401),
      Op = gp(1415),
      Dp = gp(1521),
      ap = gp(1981),
      Bp = gp(43290),
      Ip = gp(43322),
      lp = gp(44590),
      bp = gp(43348),
      jp = gp(43423),
      qp = gp(43372),
      Cp = gp(43430),
      ip = gp(41085),
      Up = gp(43438),
      rp = gp(1620);
    const dp = 9;

    function Vp() {
      var pp, op;
      const {
        t: gp,
        selectedLanguage: Zp
      } = (0, Dp.D)(), {
        claimable: Tp
      } = (0, Ip.f)(), ap = (0, Ip.j)(), Bp = (0, Op.t)((0, zp.h)()), lp = (0, ip.i)(ap || null === Bp ? null : Cp.f), bp = (0, Cp.g)("loaded" === lp.status ? lp.response : null, null), jp = ap ? Tp.length : null !== (pp = null === (op = bp.snapshot) || void 0 === op ? void 0 : op.claimable.length) && void 0 !== pp ? pp : 0, qp = Zp.code;
      return (0, rp.jsxs)(rp.Fragment, {
        children: [gp("achievements:tab"), jp > 0 && (0, rp.jsx)("span", {
          className: "AchievementsTabCount",
          role: "img",
          "aria-label": gp("achievements:toClaim", {
            count: jp.toLocaleString(qp)
          }),
          children: jp > dp ? `${dp.toLocaleString(qp)}+` : jp.toLocaleString(qp)
        })]
      })
    }
    const vp = {
      claim: async pp => {
        if (!Bp.achievementClientState.claim(pp)) throw new Error("The claim request wasn't sent");
        (0, ip.e)()
      },
      claimAll: async () => {
        if (!Bp.achievementClientState.claimAll(null)) throw new Error("The claim request wasn't sent");
        (0, ip.e)()
      }
    };

    function Sp() {
      const pp = (0, Ip.f)(),
        op = (0, Ip.j)(),
        gp = (0, qp.d)(),
        [Tp] = (0, Zp.useState)(Up.g);
      (0, Zp.useEffect)((() => {
        (0, ap.reportAnalyticsClick)({
          id: "achievements.open_menu"
        }), (0, Up.c)()
      }), []);
      const zp = (0, ip.i)(op ? null : Cp.f),
        Op = (0, Cp.g)("loaded" === zp.status ? zp.response : null, Cp.c);
      return op || null !== Op.snapshot ? (0, rp.jsx)(yp, {
        snapshot: op ? pp : Op.snapshot,
        canChange: op,
        saveShowcase: op ? Ap : Op.saveShowcase,
        claims: op ? vp : Op.claims,
        friends: gp,
        openOnKey: Tp
      }) : (0, rp.jsx)(Rp, {
        failed: "loading" !== zp.status
      })
    }

    function Rp(pp) {
      let {
        failed: op
      } = pp;
      const {
        t: gp
      } = (0, Dp.D)();
      return (0, rp.jsx)("div", {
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
      } = (0, Ip.f)(), Dp = (0, Op.t)((0, zp.h)()), ap = !0 === gp && Dp === Tp.D;
      return (0, Zp.useEffect)((() => {
        ap && zp.b.openPage(Tp.t.SETTINGS)
      }), [ap]), !0 === gp ? null : (0, rp.jsx)(rp.Fragment, {
        children: op
      })
    }
    async function Ap(pp) {
      if (!Bp.achievementClientState.setShowcase(pp)) throw new Error("The showcase request wasn't sent")
    }

    function yp(pp) {
      let {
        snapshot: op,
        canChange: gp,
        saveShowcase: Zp = (gp ? Ap : null),
        claims: Tp = (gp ? vp : null),
        friends: zp,
        openOnKey: Op = null
      } = pp;
      const {
        t: ap
      } = (0, Dp.D)(), Bp = {
        claims: Tp,
        saveShowcase: Zp,
        rarities: (0, Ip.e)(),
        friends: zp
      };
      return (0, rp.jsx)("div", {
        className: "AchievementsMenu",
        children: (0, rp.jsxs)("div", {
          className: "AchievementsMenuInner",
          children: [(0, rp.jsxs)("div", {
            className: "AchievementsMenuHeader",
            children: [(0, rp.jsx)(jp.e, {
              level: op.level,
              wide: !0
            }), Tp && (0, rp.jsx)(bp.b, {
              snapshot: op,
              claims: Tp,
              className: "AchievementsMenuClaimAll",
              failedClassName: "AchievementsMenuNotice"
            }), !op.hasRecord && (0, rp.jsx)("span", {
              className: "AchievementsMenuNotice",
              children: ap("achievements:noRecordYet")
            }), !gp && 0 === op.claimable.length && op.unclaimed.length > 0 && (0, rp.jsx)("span", {
              className: "AchievementsMenuNotice",
              children: ap("achievements:readOnly")
            })]
          }), (0, rp.jsx)(lp.e, {
            snapshot: op,
            context: Bp,
            openOnKey: Op
          })]
        })
      })
    }
  }
};
Object.freeze(modules);
for (const pp in modules) Object.freeze(modules[pp]);