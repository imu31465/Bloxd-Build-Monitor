export const id = 280;
export const ids = [279, 280];
export const modules = {
  41048: (pp, op, gp) => {
    gp.d(op, {
      d: () => ip,
      f: () => jp,
      j: () => Cp
    });
    var Zp = gp(1396),
      Tp = gp.n(Zp),
      zp = gp(4400),
      Op = gp(41060),
      Dp = gp(41080),
      ap = gp(1521),
      Bp = gp(41056),
      Ip = gp(41077),
      lp = gp(1620);

    function bp(pp) {
      let {
        achievementKey: op,
        unlockedAt: gp
      } = pp;
      const {
        t: Zp,
        selectedLanguage: Tp
      } = (0, ap.D)(), Dp = (0, zp.o)(op), bp = Op.f.getDefinition(op);
      if (!Dp || !bp) return null;
      const jp = null === gp ? bp.title : `${bp.title}\n${Zp("achievements:unlockedOn",{date:(0,Ip.d)(Tp.code,gp)})}`;
      return (0, lp.jsx)("span", {
        className: "UnlockedAchievementIcon",
        title: jp,
        children: (0, lp.jsx)(Bp.b, {
          scope: Dp.scope,
          id: Dp.name,
          locked: !1
        })
      })
    }

    function jp(pp) {
      var op;
      let {
        unlock: gp,
        onPick: Zp
      } = pp;
      const {
        t: Tp
      } = (0, ap.D)(), zp = null === gp.achKey ? null : Op.f.getDefinition(gp.achKey);
      if (null !== gp.achKey && !zp) return null;
      const Dp = null !== gp.achKey ? (0, lp.jsx)(bp, {
        achievementKey: gp.achKey,
        unlockedAt: gp.achUnlockedAt
      }) : (0, lp.jsx)("span", {
        className: "UnlockedAchievementIcon",
        title: Tp("achievements:secretTitle"),
        children: (0, lp.jsx)(qp, {
          scope: gp.achScope
        })
      });
      return Zp ? (0, lp.jsx)("button", {
        type: "button",
        className: "RecentAchievementButton",
        "aria-label": null !== (op = null === zp || void 0 === zp ? void 0 : zp.title) && void 0 !== op ? op : Tp("achievements:secretTitle"),
        onClick: Zp,
        children: Dp
      }) : Dp
    }

    function qp(pp) {
      let {
        scope: op
      } = pp;
      return (0, lp.jsx)(Bp.b, {
        scope: op,
        id: "",
        locked: !1,
        hidden: !0
      })
    }

    function Cp(pp) {
      return Op.f.getKnownKeys(pp)
    }

    function ip(pp) {
      let {
        showcase: op,
        compact: gp = !1,
        showsEmptySlots: Zp = !1,
        onPick: zp
      } = pp;
      const ap = Cp(op);
      return (0, lp.jsx)("div", {
        className: Tp()("AchievementShowcaseBanner", {
          Compact: gp
        }),
        children: Array.from({
          length: Zp ? Dp.h : ap.length
        }, ((pp, op) => {
          const Zp = op < ap.length ? ap[op] : null,
            Dp = null === Zp ? null : Op.f.getDefinition(Zp),
            Bp = (0, lp.jsxs)(lp.Fragment, {
              children: [null !== Zp && (0, lp.jsx)(bp, {
                achievementKey: Zp,
                unlockedAt: null
              }), !gp && Dp && (0, lp.jsx)("span", {
                className: "AchievementShowcaseSlotTitle",
                children: Dp.title
              })]
            });
          return zp && null !== Zp && Dp ? (0, lp.jsx)("button", {
            type: "button",
            className: "AchievementShowcaseSlot Pickable",
            "aria-label": Dp.title,
            onClick: () => {
              zp(Zp)
            },
            children: Bp
          }, Zp) : (0, lp.jsx)("div", {
            className: Tp()("AchievementShowcaseSlot", {
              Empty: null === Dp
            }),
            children: Bp
          }, null !== Zp && void 0 !== Zp ? Zp : `empty${op}`)
        }))
      })
    }
  },
  41036: (pp, op, gp) => {
    gp.r(op), gp.d(op, {
      ProfileCardAchievements: () => bp,
      default: () => lp
    });
    gp(41039);
    var Zp = gp(41099),
      Tp = gp(1521),
      zp = gp(1875),
      Op = gp(41048),
      Dp = gp(41077),
      ap = gp(41085),
      Bp = gp(41094),
      Ip = gp(1620);

    function lp(pp) {
      let {
        player: op
      } = pp;
      const gp = (0, ap.i)((0, ap.b)(op));
      return "loaded" === gp.status && null !== gp.response.achView && (0, Bp.o)(gp.response.achView, !1) ? (0, Ip.jsx)(bp, {
        view: gp.response.achView
      }) : null
    }

    function bp(pp) {
      var op;
      let {
        view: gp
      } = pp;
      const {
        t: ap,
        selectedLanguage: Bp
      } = (0, Tp.D)();
      if (!Zp.c && 0 === gp.achShowcase.length) return null;
      const lp = (0, Zp.g)(null !== (op = gp.achXp) && void 0 !== op ? op : 0);
      return (0, Ip.jsxs)("div", {
        className: "ProfileCardAchievements",
        children: [Zp.c && (0, Ip.jsxs)("span", {
          className: "ProfileCardAchievementsLevel SmallTextBold",
          title: (0, Dp.P)(ap, Bp.code, lp),
          style: {
            color: (0, Zp.f)(lp.level)
          },
          children: [(0, Ip.jsx)(zp.e, {
            name: "trophy"
          }), ap("achievements:accountLevel", {
            level: lp.level.toLocaleString(Bp.code)
          })]
        }), (0, Ip.jsx)(Op.d, {
          showcase: gp.achShowcase,
          compact: !0
        })]
      })
    }
  },
  41094: (pp, op, gp) => {
    gp.d(op, {
      c: () => bp,
      f: () => ap,
      j: () => lp,
      k: () => Bp,
      n: () => Op,
      o: () => Dp
    });
    var Zp = gp(41060),
      Tp = gp(4406),
      zp = gp(4400);

    function Op(pp) {
      return pp.achRecent.length > 0 || pp.achSets.some((pp => pp.achUnlocked > 0))
    }

    function Dp(pp, op) {
      var gp;
      return op || (null !== (gp = pp.achXp) && void 0 !== gp ? gp : 0) > 0 || Op(pp)
    }

    function ap(pp) {
      let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Zp.f;
      const gp = [],
        Op = [];
      let Dp = 0;
      for (const Zp of pp) {
        const pp = op.getDefinition(Zp);
        pp && (op.isClaimableIn(Zp, []) ? (gp.push(Zp), Dp += (0, Tp.fb)(pp)) : Op.push((0, zp.o)(Zp).scope))
      }
      if (0 === gp.length && 0 === Op.length) return null;
      const ap = new Set(Op);
      return {
        keys: gp,
        xp: Dp,
        inGames: Op.length,
        inGameScope: 1 === ap.size ? [...ap][0] : null
      }
    }

    function Bp(pp) {
      return pp.achSets.filter((pp => pp.achScope !== Tp.kb && pp.achUnlocked > 0)).sort(((pp, op) => op.achUnlocked - pp.achUnlocked || op.achUnlocked / op.achTotal - pp.achUnlocked / pp.achTotal))
    }
    const Ip = 4;

    function lp(pp) {
      return pp > Ip + 1 ? Ip : pp
    }

    function bp(pp) {
      return pp.achRecent.filter((op => null === op.achKey || !pp.achShowcase.includes(op.achKey)))
    }
  },
  38460: (pp, op, gp) => {
    gp.d(op, {
      c: () => Zp
    });
    const Zp = 10
  }
};
Object.freeze(modules);
for (const pp in modules) Object.freeze(modules[pp]);