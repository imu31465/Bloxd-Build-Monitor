export const id = 260;
export const ids = [259, 260];
export const modules = {
  40213: (tt, pt, ht) => {
    ht.d(pt, {
      b: () => Kt,
      e: () => Ot,
      g: () => ft
    });
    var Lt = ht(1330),
      Rt = ht.n(Lt),
      At = ht(4129),
      bt = ht(40227),
      Ut = ht(40247),
      Gt = ht(1418),
      et = ht(40222),
      kt = ht(40239),
      mt = ht(1504);

    function Tt(tt) {
      let {
        achievementKey: pt,
        unlockedAt: ht
      } = tt;
      const {
        t: Lt,
        selectedLanguage: Rt
      } = (0, Gt.A)(), Ut = (0, At.k)(pt), Tt = bt.g.getDefinition(pt);
      if (!Ut || !Tt) return null;
      const Ot = null === ht ? Tt.title : `${Tt.title}\n${Lt("achievements:unlockedOn",{date:(0,kt.d)(Rt.code,ht)})}`;
      return (0, mt.jsx)("span", {
        className: "UnlockedAchievementIcon",
        title: Ot,
        children: (0, mt.jsx)(et.e, {
          scope: Ut.scope,
          id: Ut.name,
          locked: !1
        })
      })
    }

    function Ot(tt) {
      var pt;
      let {
        unlock: ht,
        onPick: Lt
      } = tt;
      const {
        t: Rt
      } = (0, Gt.A)(), At = null === ht.achKey ? null : bt.g.getDefinition(ht.achKey);
      if (null !== ht.achKey && !At) return null;
      const Ut = null !== ht.achKey ? (0, mt.jsx)(Tt, {
        achievementKey: ht.achKey,
        unlockedAt: ht.achUnlockedAt
      }) : (0, mt.jsx)("span", {
        className: "UnlockedAchievementIcon",
        title: Rt("achievements:secretTitle"),
        children: (0, mt.jsx)(rt, {
          scope: ht.achScope
        })
      });
      return Lt ? (0, mt.jsx)("button", {
        type: "button",
        className: "RecentAchievementButton",
        "aria-label": null !== (pt = null === At || void 0 === At ? void 0 : At.title) && void 0 !== pt ? pt : Rt("achievements:secretTitle"),
        onClick: Lt,
        children: Ut
      }) : Ut
    }

    function rt(tt) {
      let {
        scope: pt
      } = tt;
      return (0, mt.jsx)(et.e, {
        scope: pt,
        id: "",
        locked: !1,
        hidden: !0
      })
    }

    function ft(tt) {
      return bt.g.getKnownKeys(tt)
    }

    function Kt(tt) {
      let {
        showcase: pt,
        compact: ht = !1,
        showsEmptySlots: Lt = !1,
        onPick: At
      } = tt;
      const Gt = ft(pt);
      return (0, mt.jsx)("div", {
        className: Rt()("AchievementShowcaseBanner", {
          Compact: ht
        }),
        children: Array.from({
          length: Lt ? Ut.e : Gt.length
        }, ((tt, pt) => {
          const Lt = pt < Gt.length ? Gt[pt] : null,
            Ut = null === Lt ? null : bt.g.getDefinition(Lt),
            et = (0, mt.jsxs)(mt.Fragment, {
              children: [null !== Lt && (0, mt.jsx)(Tt, {
                achievementKey: Lt,
                unlockedAt: null
              }), !ht && Ut && (0, mt.jsx)("span", {
                className: "AchievementShowcaseSlotTitle",
                children: Ut.title
              })]
            });
          return At && null !== Lt && Ut ? (0, mt.jsx)("button", {
            type: "button",
            className: "AchievementShowcaseSlot Pickable",
            "aria-label": Ut.title,
            onClick: () => {
              At(Lt)
            },
            children: et
          }, Lt) : (0, mt.jsx)("div", {
            className: Rt()("AchievementShowcaseSlot", {
              Empty: null === Ut
            }),
            children: et
          }, null !== Lt && void 0 !== Lt ? Lt : `empty${pt}`)
        }))
      })
    }
  },
  40204: (tt, pt, ht) => {
    ht.r(pt), ht.d(pt, {
      ProfileCardAchievements: () => Tt,
      default: () => mt
    });
    ht(40208);
    var Lt = ht(40255),
      Rt = ht(1418),
      At = ht(1679),
      bt = ht(40213),
      Ut = ht(40239),
      Gt = ht(40250),
      et = ht(40252),
      kt = ht(1504);

    function mt(tt) {
      let {
        player: pt
      } = tt;
      const ht = (0, Gt.d)((0, Gt.b)(pt));
      return "loaded" === ht.status && null !== ht.response.achView && (0, et.n)(ht.response.achView, !1) ? (0, kt.jsx)(Tt, {
        view: ht.response.achView
      }) : null
    }

    function Tt(tt) {
      var pt;
      let {
        view: ht
      } = tt;
      const {
        t: Gt,
        selectedLanguage: et
      } = (0, Rt.A)();
      if (!Lt.c && 0 === ht.achShowcase.length) return null;
      const mt = (0, Lt.g)(null !== (pt = ht.achXp) && void 0 !== pt ? pt : 0);
      return (0, kt.jsxs)("div", {
        className: "ProfileCardAchievements",
        children: [Lt.c && (0, kt.jsxs)("span", {
          className: "ProfileCardAchievementsLevel SmallTextBold",
          title: (0, Ut.O)(Gt, et.code, mt),
          style: {
            color: (0, Lt.d)(mt.level)
          },
          children: [(0, kt.jsx)(At.e, {
            name: "trophy"
          }), Gt("achievements:accountLevel", {
            level: mt.level.toLocaleString(et.code)
          })]
        }), (0, kt.jsx)(bt.b, {
          showcase: ht.achShowcase,
          compact: !0
        })]
      })
    }
  },
  40252: (tt, pt, ht) => {
    ht.d(pt, {
      b: () => Tt,
      c: () => Gt,
      e: () => mt,
      i: () => et,
      k: () => bt,
      n: () => Ut
    });
    var Lt = ht(40227),
      Rt = ht(4137),
      At = ht(4129);

    function bt(tt) {
      return tt.achRecent.length > 0 || tt.achSets.some((tt => tt.achUnlocked > 0))
    }

    function Ut(tt, pt) {
      var ht;
      return pt || (null !== (ht = tt.achXp) && void 0 !== ht ? ht : 0) > 0 || bt(tt)
    }

    function Gt(tt) {
      let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Lt.g;
      const ht = [],
        bt = [];
      let Ut = 0;
      for (const Lt of tt) {
        const tt = pt.getDefinition(Lt);
        tt && (pt.isClaimableIn(Lt, []) ? (ht.push(Lt), Ut += (0, Rt.ab)(tt)) : bt.push((0, At.k)(Lt).scope))
      }
      if (0 === ht.length && 0 === bt.length) return null;
      const Gt = new Set(bt);
      return {
        keys: ht,
        xp: Ut,
        inGames: bt.length,
        inGameScope: 1 === Gt.size ? [...Gt][0] : null
      }
    }

    function et(tt) {
      return tt.achSets.filter((tt => tt.achScope !== Rt.db && tt.achUnlocked > 0)).sort(((tt, pt) => pt.achUnlocked - tt.achUnlocked || pt.achUnlocked / pt.achTotal - tt.achUnlocked / tt.achTotal))
    }
    const kt = 4;

    function mt(tt) {
      return tt > kt + 1 ? kt : tt
    }

    function Tt(tt) {
      return tt.achRecent.filter((pt => null === pt.achKey || !tt.achShowcase.includes(pt.achKey)))
    }
  },
  37529: (tt, pt, ht) => {
    ht.d(pt, {
      d: () => Lt
    });
    const Lt = 10
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);