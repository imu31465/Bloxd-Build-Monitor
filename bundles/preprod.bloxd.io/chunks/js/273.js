export const id = 273;
export const ids = [272, 273];
export const modules = {
  40039: (TT, wT, NT) => {
    NT.d(wT, {
      b: () => RT,
      e: () => WT,
      h: () => FT
    });
    var dT = NT(1318),
      yT = NT.n(dT),
      rT = NT(4253),
      xT = NT(40043),
      YT = NT(40062),
      GT = NT(1414),
      oT = NT(40041),
      VT = NT(40056),
      hT = NT(1513);

    function mT(TT) {
      let {
        achievementKey: wT,
        unlockedAt: NT
      } = TT;
      const {
        t: dT,
        selectedLanguage: yT
      } = (0, GT.G)(), YT = (0, rT.l)(wT), mT = xT.f.getDefinition(wT);
      if (!YT || !mT) return null;
      const WT = null === NT ? mT.title : `${mT.title}\n${dT("achievements:unlockedOn",{date:(0,VT.c)(yT.code,NT)})}`;
      return (0, hT.jsx)("span", {
        className: "UnlockedAchievementIcon",
        title: WT,
        children: (0, hT.jsx)(oT.d, {
          scope: YT.scope,
          id: YT.name,
          locked: !1
        })
      })
    }

    function WT(TT) {
      var wT;
      let {
        unlock: NT,
        onPick: dT
      } = TT;
      const {
        t: yT
      } = (0, GT.G)(), rT = null === NT.achKey ? null : xT.f.getDefinition(NT.achKey);
      if (null !== NT.achKey && !rT) return null;
      const YT = null !== NT.achKey ? (0, hT.jsx)(mT, {
        achievementKey: NT.achKey,
        unlockedAt: NT.achUnlockedAt
      }) : (0, hT.jsx)("span", {
        className: "UnlockedAchievementIcon",
        title: yT("achievements:secretTitle"),
        children: (0, hT.jsx)(BT, {
          scope: NT.achScope
        })
      });
      return dT ? (0, hT.jsx)("button", {
        type: "button",
        className: "RecentAchievementButton",
        "aria-label": null !== (wT = null === rT || void 0 === rT ? void 0 : rT.title) && void 0 !== wT ? wT : yT("achievements:secretTitle"),
        onClick: dT,
        children: YT
      }) : YT
    }

    function BT(TT) {
      let {
        scope: wT
      } = TT;
      return (0, hT.jsx)(oT.d, {
        scope: wT,
        id: "",
        locked: !1,
        hidden: !0
      })
    }

    function FT(TT) {
      return xT.f.getKnownKeys(TT)
    }

    function RT(TT) {
      let {
        showcase: wT,
        compact: NT = !1,
        showsEmptySlots: dT = !1,
        onPick: rT
      } = TT;
      const GT = FT(wT);
      return (0, hT.jsx)("div", {
        className: yT()("AchievementShowcaseBanner", {
          Compact: NT
        }),
        children: Array.from({
          length: dT ? YT.f : GT.length
        }, ((TT, wT) => {
          const dT = wT < GT.length ? GT[wT] : null,
            YT = null === dT ? null : xT.f.getDefinition(dT),
            oT = (0, hT.jsxs)(hT.Fragment, {
              children: [null !== dT && (0, hT.jsx)(mT, {
                achievementKey: dT,
                unlockedAt: null
              }), !NT && YT && (0, hT.jsx)("span", {
                className: "AchievementShowcaseSlotTitle",
                children: YT.title
              })]
            });
          return rT && null !== dT && YT ? (0, hT.jsx)("button", {
            type: "button",
            className: "AchievementShowcaseSlot Pickable",
            "aria-label": YT.title,
            onClick: () => {
              rT(dT)
            },
            children: oT
          }, dT) : (0, hT.jsx)("div", {
            className: yT()("AchievementShowcaseSlot", {
              Empty: null === YT
            }),
            children: oT
          }, null !== dT && void 0 !== dT ? dT : `empty${wT}`)
        }))
      })
    }
  },
  40031: (TT, wT, NT) => {
    NT.r(wT), NT.d(wT, {
      ProfileCardAchievements: () => mT,
      default: () => hT
    });
    NT(40036);
    var dT = NT(40076),
      yT = NT(1414),
      rT = NT(1763),
      xT = NT(40039),
      YT = NT(40056),
      GT = NT(40071),
      oT = NT(40074),
      VT = NT(1513);

    function hT(TT) {
      let {
        player: wT
      } = TT;
      const NT = (0, GT.f)((0, GT.d)(wT));
      return "loaded" === NT.status && null !== NT.response.achView && (0, oT.r)(NT.response.achView, !1) ? (0, VT.jsx)(mT, {
        view: NT.response.achView
      }) : null
    }

    function mT(TT) {
      var wT;
      let {
        view: NT
      } = TT;
      const {
        t: GT,
        selectedLanguage: oT
      } = (0, yT.G)();
      if (!dT.b && 0 === NT.achShowcase.length) return null;
      const hT = (0, dT.h)(null !== (wT = NT.achXp) && void 0 !== wT ? wT : 0);
      return (0, VT.jsxs)("div", {
        className: "ProfileCardAchievements",
        children: [dT.b && (0, VT.jsxs)("span", {
          className: "ProfileCardAchievementsLevel SmallTextBold",
          title: (0, YT.P)(GT, oT.code, hT),
          style: {
            color: (0, dT.d)(hT.level)
          },
          children: [(0, VT.jsx)(rT.d, {
            name: "trophy"
          }), GT("achievements:accountLevel", {
            level: hT.level.toLocaleString(oT.code)
          })]
        }), (0, VT.jsx)(xT.b, {
          showcase: NT.achShowcase,
          compact: !0
        })]
      })
    }
  },
  40074: (TT, wT, NT) => {
    NT.d(wT, {
      d: () => mT,
      h: () => GT,
      j: () => hT,
      m: () => oT,
      q: () => xT,
      r: () => YT
    });
    var dT = NT(40043),
      yT = NT(4260),
      rT = NT(4253);

    function xT(TT) {
      return TT.achRecent.length > 0 || TT.achSets.some((TT => TT.achUnlocked > 0))
    }

    function YT(TT, wT) {
      var NT;
      return wT || (null !== (NT = TT.achXp) && void 0 !== NT ? NT : 0) > 0 || xT(TT)
    }

    function GT(TT) {
      let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : dT.f;
      const NT = [],
        xT = [];
      let YT = 0;
      for (const dT of TT) {
        const TT = wT.getDefinition(dT);
        TT && (wT.isClaimableIn(dT, []) ? (NT.push(dT), YT += (0, yT.Y)(TT)) : xT.push((0, rT.l)(dT).scope))
      }
      if (0 === NT.length && 0 === xT.length) return null;
      const GT = new Set(xT);
      return {
        keys: NT,
        xp: YT,
        inGames: xT.length,
        inGameScope: 1 === GT.size ? [...GT][0] : null
      }
    }

    function oT(TT) {
      return TT.achSets.filter((TT => TT.achScope !== yT.cb && TT.achUnlocked > 0)).sort(((TT, wT) => wT.achUnlocked - TT.achUnlocked || wT.achUnlocked / wT.achTotal - TT.achUnlocked / TT.achTotal))
    }
    const VT = 4;

    function hT(TT) {
      return TT > VT + 1 ? VT : TT
    }

    function mT(TT) {
      return TT.achRecent.filter((wT => null === wT.achKey || !TT.achShowcase.includes(wT.achKey)))
    }
  },
  37467: (TT, wT, NT) => {
    NT.d(wT, {
      d: () => dT
    });
    const dT = 10
  }
};
Object.freeze(modules);
for (const TT in modules) Object.freeze(modules[TT]);