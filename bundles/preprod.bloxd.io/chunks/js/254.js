export const id = 254;
export const ids = [253, 254];
export const modules = {
  39643: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      b: () => kb,
      c: () => Xb,
      d: () => Tb
    });
    var Yb = Qb(1385),
      Vb = Qb.n(Yb),
      Hb = Qb(39660),
      Sb = Qb(39652),
      rb = Qb(39673),
      fb = Qb(1477),
      mb = Qb(39645),
      Ab = Qb(39669),
      Fb = Qb(1569);

    function wb(bb) {
      let {
        achievementKey: Lb,
        unlockedAt: Qb
      } = bb;
      const {
        t: Yb,
        selectedLanguage: Vb
      } = (0, fb.F)(), rb = (0, Hb.n)(Lb), wb = Sb.e.getDefinition(Lb);
      if (!rb || !wb) return null;
      const Xb = null === Qb ? wb.title : `${wb.title}\n${Yb("achievements:unlockedOn",{date:(0,Ab.d)(Vb.code,Qb)})}`;
      return (0, Fb.jsx)("span", {
        className: "UnlockedAchievementIcon",
        title: Xb,
        children: (0, Fb.jsx)(mb.c, {
          scope: rb.scope,
          id: rb.name,
          locked: !1
        })
      })
    }

    function Xb(bb) {
      var Lb;
      let {
        unlock: Qb,
        onPick: Yb
      } = bb;
      const {
        t: Vb
      } = (0, fb.F)(), Hb = null === Qb.achKey ? null : Sb.e.getDefinition(Qb.achKey);
      if (null !== Qb.achKey && !Hb) return null;
      const rb = null !== Qb.achKey ? (0, Fb.jsx)(wb, {
        achievementKey: Qb.achKey,
        unlockedAt: Qb.achUnlockedAt
      }) : (0, Fb.jsx)("span", {
        className: "UnlockedAchievementIcon",
        title: Vb("achievements:secretTitle"),
        children: (0, Fb.jsx)(Gb, {
          scope: Qb.achScope
        })
      });
      return Yb ? (0, Fb.jsx)("button", {
        type: "button",
        className: "RecentAchievementButton",
        "aria-label": null !== (Lb = null === Hb || void 0 === Hb ? void 0 : Hb.title) && void 0 !== Lb ? Lb : Vb("achievements:secretTitle"),
        onClick: Yb,
        children: rb
      }) : rb
    }

    function Gb(bb) {
      let {
        scope: Lb
      } = bb;
      return (0, Fb.jsx)(mb.c, {
        scope: Lb,
        id: "",
        locked: !1,
        hidden: !0
      })
    }

    function Tb(bb) {
      return Sb.e.getKnownKeys(bb)
    }

    function kb(bb) {
      let {
        showcase: Lb,
        compact: Qb = !1,
        showsEmptySlots: Yb = !1,
        onPick: Hb
      } = bb;
      const fb = Tb(Lb);
      return (0, Fb.jsx)("div", {
        className: Vb()("AchievementShowcaseBanner", {
          Compact: Qb
        }),
        children: Array.from({
          length: Yb ? rb.f : fb.length
        }, ((bb, Lb) => {
          const Yb = Lb < fb.length ? fb[Lb] : null,
            rb = null === Yb ? null : Sb.e.getDefinition(Yb),
            mb = (0, Fb.jsxs)(Fb.Fragment, {
              children: [null !== Yb && (0, Fb.jsx)(wb, {
                achievementKey: Yb,
                unlockedAt: null
              }), !Qb && rb && (0, Fb.jsx)("span", {
                className: "AchievementShowcaseSlotTitle",
                children: rb.title
              })]
            });
          return Hb && null !== Yb && rb ? (0, Fb.jsx)("button", {
            type: "button",
            className: "AchievementShowcaseSlot Pickable",
            "aria-label": rb.title,
            onClick: () => {
              Hb(Yb)
            },
            children: mb
          }, Yb) : (0, Fb.jsx)("div", {
            className: Vb()("AchievementShowcaseSlot", {
              Empty: null === rb
            }),
            children: mb
          }, null !== Yb && void 0 !== Yb ? Yb : `empty${Lb}`)
        }))
      })
    }
  },
  39631: (bb, Lb, Qb) => {
    Qb.r(Lb), Qb.d(Lb, {
      ProfileCardAchievements: () => wb,
      default: () => Fb
    });
    Qb(39640);
    var Yb = Qb(39705),
      Vb = Qb(1477),
      Hb = Qb(1729),
      Sb = Qb(39643),
      rb = Qb(39669),
      fb = Qb(39688),
      mb = Qb(39696),
      Ab = Qb(1569);

    function Fb(bb) {
      let {
        player: Lb
      } = bb;
      const Qb = (0, fb.h)((0, fb.c)(Lb));
      return "loaded" === Qb.status && null !== Qb.response.achView && (0, mb.q)(Qb.response.achView, !1) ? (0, Ab.jsx)(wb, {
        view: Qb.response.achView
      }) : null
    }

    function wb(bb) {
      var Lb;
      let {
        view: Qb
      } = bb;
      const {
        t: fb,
        selectedLanguage: mb
      } = (0, Vb.F)();
      if (!Yb.b && 0 === Qb.achShowcase.length) return null;
      const Fb = (0, Yb.g)(null !== (Lb = Qb.achXp) && void 0 !== Lb ? Lb : 0);
      return (0, Ab.jsxs)("div", {
        className: "ProfileCardAchievements",
        children: [Yb.b && (0, Ab.jsxs)("span", {
          className: "ProfileCardAchievementsLevel SmallTextBold",
          title: (0, rb.N)(fb, mb.code, Fb),
          style: {
            color: (0, Yb.d)(Fb.level)
          },
          children: [(0, Ab.jsx)(Hb.b, {
            name: "trophy"
          }), fb("achievements:accountLevel", {
            level: Fb.level.toLocaleString(mb.code)
          })]
        }), (0, Ab.jsx)(Sb.b, {
          showcase: Qb.achShowcase,
          compact: !0
        })]
      })
    }
  },
  39696: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      c: () => wb,
      e: () => fb,
      f: () => Fb,
      i: () => mb,
      m: () => Sb,
      q: () => rb
    });
    var Yb = Qb(39652),
      Vb = Qb(39650),
      Hb = Qb(39660);

    function Sb(bb) {
      return bb.achRecent.length > 0 || bb.achSets.some((bb => bb.achUnlocked > 0))
    }

    function rb(bb, Lb) {
      var Qb;
      return Lb || (null !== (Qb = bb.achXp) && void 0 !== Qb ? Qb : 0) > 0 || Sb(bb)
    }

    function fb(bb) {
      let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Yb.e;
      const Qb = [],
        Sb = [];
      let rb = 0;
      for (const Yb of bb) {
        const bb = Lb.getDefinition(Yb);
        bb && (Lb.isClaimableIn(Yb, []) ? (Qb.push(Yb), rb += (0, Vb._)(bb)) : Sb.push((0, Hb.n)(Yb).scope))
      }
      if (0 === Qb.length && 0 === Sb.length) return null;
      const fb = new Set(Sb);
      return {
        keys: Qb,
        xp: rb,
        inGames: Sb.length,
        inGameScope: 1 === fb.size ? [...fb][0] : null
      }
    }

    function mb(bb) {
      return bb.achSets.filter((bb => bb.achScope !== Vb.db && bb.achUnlocked > 0)).sort(((bb, Lb) => Lb.achUnlocked - bb.achUnlocked || Lb.achUnlocked / Lb.achTotal - bb.achUnlocked / bb.achTotal))
    }
    const Ab = 4;

    function Fb(bb) {
      return bb > Ab + 1 ? Ab : bb
    }

    function wb(bb) {
      return bb.achRecent.filter((Lb => null === Lb.achKey || !bb.achShowcase.includes(Lb.achKey)))
    }
  },
  36931: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      d: () => Yb
    });
    const Yb = 10
  }
};
Object.freeze(modules);
for (const bb in modules) Object.freeze(modules[bb]);