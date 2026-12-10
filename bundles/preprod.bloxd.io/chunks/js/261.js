export const id = 261;
export const ids = [260, 261];
export const modules = {
  40007: (rr, Wr, or) => {
    or.d(Wr, {
      b: () => Ur,
      e: () => Er,
      h: () => Nr
    });
    var mr = or(1247),
      xr = or.n(mr),
      Vr = or(4122),
      Zr = or(40019),
      dr = or(40032),
      Rr = or(1329),
      gr = or(40013),
      Xr = or(40026),
      nr = or(1425);

    function Sr(rr) {
      let {
        achievementKey: Wr,
        unlockedAt: or
      } = rr;
      const {
        t: mr,
        selectedLanguage: xr
      } = (0, Rr.v)(), dr = (0, Vr.k)(Wr), Sr = Zr.h.getDefinition(Wr);
      if (!dr || !Sr) return null;
      const Er = null === or ? Sr.title : `${Sr.title}\n${mr("achievements:unlockedOn",{date:(0,Xr.d)(xr.code,or)})}`;
      return (0, nr.jsx)("span", {
        className: "UnlockedAchievementIcon",
        title: Er,
        children: (0, nr.jsx)(gr.c, {
          scope: dr.scope,
          id: dr.name,
          locked: !1
        })
      })
    }

    function Er(rr) {
      var Wr;
      let {
        unlock: or,
        onPick: mr
      } = rr;
      const {
        t: xr
      } = (0, Rr.v)(), Vr = null === or.achKey ? null : Zr.h.getDefinition(or.achKey);
      if (null !== or.achKey && !Vr) return null;
      const dr = null !== or.achKey ? (0, nr.jsx)(Sr, {
        achievementKey: or.achKey,
        unlockedAt: or.achUnlockedAt
      }) : (0, nr.jsx)("span", {
        className: "UnlockedAchievementIcon",
        title: xr("achievements:secretTitle"),
        children: (0, nr.jsx)(Br, {
          scope: or.achScope
        })
      });
      return mr ? (0, nr.jsx)("button", {
        type: "button",
        className: "RecentAchievementButton",
        "aria-label": null !== (Wr = null === Vr || void 0 === Vr ? void 0 : Vr.title) && void 0 !== Wr ? Wr : xr("achievements:secretTitle"),
        onClick: mr,
        children: dr
      }) : dr
    }

    function Br(rr) {
      let {
        scope: Wr
      } = rr;
      return (0, nr.jsx)(gr.c, {
        scope: Wr,
        id: "",
        locked: !1,
        hidden: !0
      })
    }

    function Nr(rr) {
      return Zr.h.getKnownKeys(rr)
    }

    function Ur(rr) {
      let {
        showcase: Wr,
        compact: or = !1,
        showsEmptySlots: mr = !1,
        onPick: Vr
      } = rr;
      const Rr = Nr(Wr);
      return (0, nr.jsx)("div", {
        className: xr()("AchievementShowcaseBanner", {
          Compact: or
        }),
        children: Array.from({
          length: mr ? dr.f : Rr.length
        }, ((rr, Wr) => {
          const mr = Wr < Rr.length ? Rr[Wr] : null,
            dr = null === mr ? null : Zr.h.getDefinition(mr),
            gr = (0, nr.jsxs)(nr.Fragment, {
              children: [null !== mr && (0, nr.jsx)(Sr, {
                achievementKey: mr,
                unlockedAt: null
              }), !or && dr && (0, nr.jsx)("span", {
                className: "AchievementShowcaseSlotTitle",
                children: dr.title
              })]
            });
          return Vr && null !== mr && dr ? (0, nr.jsx)("button", {
            type: "button",
            className: "AchievementShowcaseSlot Pickable",
            "aria-label": dr.title,
            onClick: () => {
              Vr(mr)
            },
            children: gr
          }, mr) : (0, nr.jsx)("div", {
            className: xr()("AchievementShowcaseSlot", {
              Empty: null === dr
            }),
            children: gr
          }, null !== mr && void 0 !== mr ? mr : `empty${Wr}`)
        }))
      })
    }
  },
  39997: (rr, Wr, or) => {
    or.r(Wr), or.d(Wr, {
      ProfileCardAchievements: () => Sr,
      default: () => nr
    });
    or(39999);
    var mr = or(40043),
      xr = or(1329),
      Vr = or(1644),
      Zr = or(40007),
      dr = or(40026),
      Rr = or(40036),
      gr = or(40040),
      Xr = or(1425);

    function nr(rr) {
      let {
        player: Wr
      } = rr;
      const or = (0, Rr.h)((0, Rr.c)(Wr));
      return "loaded" === or.status && null !== or.response.achView && (0, gr.p)(or.response.achView, !1) ? (0, Xr.jsx)(Sr, {
        view: or.response.achView
      }) : null
    }

    function Sr(rr) {
      var Wr;
      let {
        view: or
      } = rr;
      const {
        t: Rr,
        selectedLanguage: gr
      } = (0, xr.v)();
      if (!mr.d && 0 === or.achShowcase.length) return null;
      const nr = (0, mr.g)(null !== (Wr = or.achXp) && void 0 !== Wr ? Wr : 0);
      return (0, Xr.jsxs)("div", {
        className: "ProfileCardAchievements",
        children: [mr.d && (0, Xr.jsxs)("span", {
          className: "ProfileCardAchievementsLevel SmallTextBold",
          title: (0, dr.T)(Rr, gr.code, nr),
          style: {
            color: (0, mr.f)(nr.level)
          },
          children: [(0, Xr.jsx)(Vr.e, {
            name: "trophy"
          }), Rr("achievements:accountLevel", {
            level: nr.level.toLocaleString(gr.code)
          })]
        }), (0, Xr.jsx)(Zr.b, {
          showcase: or.achShowcase,
          compact: !0
        })]
      })
    }
  },
  40040: (rr, Wr, or) => {
    or.d(Wr, {
      e: () => Sr,
      g: () => Rr,
      i: () => nr,
      m: () => gr,
      n: () => Zr,
      p: () => dr
    });
    var mr = or(40019),
      xr = or(4129),
      Vr = or(4122);

    function Zr(rr) {
      return rr.achRecent.length > 0 || rr.achSets.some((rr => rr.achUnlocked > 0))
    }

    function dr(rr, Wr) {
      var or;
      return Wr || (null !== (or = rr.achXp) && void 0 !== or ? or : 0) > 0 || Zr(rr)
    }

    function Rr(rr) {
      let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : mr.h;
      const or = [],
        Zr = [];
      let dr = 0;
      for (const mr of rr) {
        const rr = Wr.getDefinition(mr);
        rr && (Wr.isClaimableIn(mr, []) ? (or.push(mr), dr += (0, xr.ib)(rr)) : Zr.push((0, Vr.k)(mr).scope))
      }
      if (0 === or.length && 0 === Zr.length) return null;
      const Rr = new Set(Zr);
      return {
        keys: or,
        xp: dr,
        inGames: Zr.length,
        inGameScope: 1 === Rr.size ? [...Rr][0] : null
      }
    }

    function gr(rr) {
      return rr.achSets.filter((rr => rr.achScope !== xr.lb && rr.achUnlocked > 0)).sort(((rr, Wr) => Wr.achUnlocked - rr.achUnlocked || Wr.achUnlocked / Wr.achTotal - rr.achUnlocked / rr.achTotal))
    }
    const Xr = 4;

    function nr(rr) {
      return rr > Xr + 1 ? Xr : rr
    }

    function Sr(rr) {
      return rr.achRecent.filter((Wr => null === Wr.achKey || !rr.achShowcase.includes(Wr.achKey)))
    }
  },
  37512: (rr, Wr, or) => {
    or.d(Wr, {
      d: () => mr
    });
    const mr = 10
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);