export const id = 260;
export const ids = [259, 260];
export const modules = {
  40096: (ss, ws, Gs) => {
    Gs.d(ws, {
      e: () => Qs,
      g: () => xs,
      j: () => ks
    });
    var us = Gs(1294),
      ns = Gs.n(us),
      cs = Gs(4079),
      Es = Gs(40108),
      Ks = Gs(40124),
      bs = Gs(1389),
      os = Gs(40099),
      Zs = Gs(40120),
      Us = Gs(1481);

    function Ps(ss) {
      let {
        achievementKey: ws,
        unlockedAt: Gs
      } = ss;
      const {
        t: us,
        selectedLanguage: ns
      } = (0, bs.B)(), Ks = (0, cs.n)(ws), Ps = Es.g.getDefinition(ws);
      if (!Ks || !Ps) return null;
      const xs = null === Gs ? Ps.title : `${Ps.title}\n${us("achievements:unlockedOn",{date:(0,Zs.c)(ns.code,Gs)})}`;
      return (0, Us.jsx)("span", {
        className: "UnlockedAchievementIcon",
        title: xs,
        children: (0, Us.jsx)(os.e, {
          scope: Ks.scope,
          id: Ks.name,
          locked: !1
        })
      })
    }

    function xs(ss) {
      var ws;
      let {
        unlock: Gs,
        onPick: us
      } = ss;
      const {
        t: ns
      } = (0, bs.B)(), cs = null === Gs.achKey ? null : Es.g.getDefinition(Gs.achKey);
      if (null !== Gs.achKey && !cs) return null;
      const Ks = null !== Gs.achKey ? (0, Us.jsx)(Ps, {
        achievementKey: Gs.achKey,
        unlockedAt: Gs.achUnlockedAt
      }) : (0, Us.jsx)("span", {
        className: "UnlockedAchievementIcon",
        title: ns("achievements:secretTitle"),
        children: (0, Us.jsx)(qs, {
          scope: Gs.achScope
        })
      });
      return us ? (0, Us.jsx)("button", {
        type: "button",
        className: "RecentAchievementButton",
        "aria-label": null !== (ws = null === cs || void 0 === cs ? void 0 : cs.title) && void 0 !== ws ? ws : ns("achievements:secretTitle"),
        onClick: us,
        children: Ks
      }) : Ks
    }

    function qs(ss) {
      let {
        scope: ws
      } = ss;
      return (0, Us.jsx)(os.e, {
        scope: ws,
        id: "",
        locked: !1,
        hidden: !0
      })
    }

    function ks(ss) {
      return Es.g.getKnownKeys(ss)
    }

    function Qs(ss) {
      let {
        showcase: ws,
        compact: Gs = !1,
        showsEmptySlots: us = !1,
        onPick: cs
      } = ss;
      const bs = ks(ws);
      return (0, Us.jsx)("div", {
        className: ns()("AchievementShowcaseBanner", {
          Compact: Gs
        }),
        children: Array.from({
          length: us ? Ks.g : bs.length
        }, ((ss, ws) => {
          const us = ws < bs.length ? bs[ws] : null,
            Ks = null === us ? null : Es.g.getDefinition(us),
            os = (0, Us.jsxs)(Us.Fragment, {
              children: [null !== us && (0, Us.jsx)(Ps, {
                achievementKey: us,
                unlockedAt: null
              }), !Gs && Ks && (0, Us.jsx)("span", {
                className: "AchievementShowcaseSlotTitle",
                children: Ks.title
              })]
            });
          return cs && null !== us && Ks ? (0, Us.jsx)("button", {
            type: "button",
            className: "AchievementShowcaseSlot Pickable",
            "aria-label": Ks.title,
            onClick: () => {
              cs(us)
            },
            children: os
          }, us) : (0, Us.jsx)("div", {
            className: ns()("AchievementShowcaseSlot", {
              Empty: null === Ks
            }),
            children: os
          }, null !== us && void 0 !== us ? us : `empty${ws}`)
        }))
      })
    }
  },
  40078: (ss, ws, Gs) => {
    Gs.r(ws), Gs.d(ws, {
      ProfileCardAchievements: () => Ps,
      default: () => Us
    });
    Gs(40087);
    var us = Gs(40134),
      ns = Gs(1389),
      cs = Gs(1656),
      Es = Gs(40096),
      Ks = Gs(40120),
      bs = Gs(40127),
      os = Gs(40132),
      Zs = Gs(1481);

    function Us(ss) {
      let {
        player: ws
      } = ss;
      const Gs = (0, bs.g)((0, bs.b)(ws));
      return "loaded" === Gs.status && null !== Gs.response.achView && (0, os.q)(Gs.response.achView, !1) ? (0, Zs.jsx)(Ps, {
        view: Gs.response.achView
      }) : null
    }

    function Ps(ss) {
      var ws;
      let {
        view: Gs
      } = ss;
      const {
        t: bs,
        selectedLanguage: os
      } = (0, ns.B)();
      if (!us.c && 0 === Gs.achShowcase.length) return null;
      const Us = (0, us.e)(null !== (ws = Gs.achXp) && void 0 !== ws ? ws : 0);
      return (0, Zs.jsxs)("div", {
        className: "ProfileCardAchievements",
        children: [us.c && (0, Zs.jsxs)("span", {
          className: "ProfileCardAchievementsLevel SmallTextBold",
          title: (0, Ks.T)(bs, os.code, Us),
          style: {
            color: (0, us.d)(Us.level)
          },
          children: [(0, Zs.jsx)(cs.e, {
            name: "trophy"
          }), bs("achievements:accountLevel", {
            level: Us.level.toLocaleString(os.code)
          })]
        }), (0, Zs.jsx)(Es.e, {
          showcase: Gs.achShowcase,
          compact: !0
        })]
      })
    }
  },
  40132: (ss, ws, Gs) => {
    Gs.d(ws, {
      e: () => Ps,
      g: () => bs,
      h: () => Us,
      k: () => os,
      o: () => Es,
      q: () => Ks
    });
    var us = Gs(40108),
      ns = Gs(4087),
      cs = Gs(4079);

    function Es(ss) {
      return ss.achRecent.length > 0 || ss.achSets.some((ss => ss.achUnlocked > 0))
    }

    function Ks(ss, ws) {
      var Gs;
      return ws || (null !== (Gs = ss.achXp) && void 0 !== Gs ? Gs : 0) > 0 || Es(ss)
    }

    function bs(ss) {
      let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : us.g;
      const Gs = [],
        Es = [];
      let Ks = 0;
      for (const us of ss) {
        const ss = ws.getDefinition(us);
        ss && (ws.isClaimableIn(us, []) ? (Gs.push(us), Ks += (0, ns.Z)(ss)) : Es.push((0, cs.n)(us).scope))
      }
      if (0 === Gs.length && 0 === Es.length) return null;
      const bs = new Set(Es);
      return {
        keys: Gs,
        xp: Ks,
        inGames: Es.length,
        inGameScope: 1 === bs.size ? [...bs][0] : null
      }
    }

    function os(ss) {
      return ss.achSets.filter((ss => ss.achScope !== ns.db && ss.achUnlocked > 0)).sort(((ss, ws) => ws.achUnlocked - ss.achUnlocked || ws.achUnlocked / ws.achTotal - ss.achUnlocked / ss.achTotal))
    }
    const Zs = 4;

    function Us(ss) {
      return ss > Zs + 1 ? Zs : ss
    }

    function Ps(ss) {
      return ss.achRecent.filter((ws => null === ws.achKey || !ss.achShowcase.includes(ws.achKey)))
    }
  },
  37437: (ss, ws, Gs) => {
    Gs.d(ws, {
      d: () => us
    });
    const us = 10
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);