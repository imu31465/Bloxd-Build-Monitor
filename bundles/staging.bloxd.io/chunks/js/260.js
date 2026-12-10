export const id = 260;
export const ids = [259, 260];
export const modules = {
  40213: (NN, nN, eN) => {
    eN.d(nN, {
      e: () => TN,
      i: () => LN,
      k: () => jN
    });
    var tN = eN(1354),
      ON = eN.n(tN),
      VN = eN(4177),
      uN = eN(40229),
      KN = eN(40249),
      HN = eN(1441),
      FN = eN(40221),
      fN = eN(40242),
      rN = eN(1521);

    function dN(NN) {
      let {
        achievementKey: nN,
        unlockedAt: eN
      } = NN;
      const {
        t: tN,
        selectedLanguage: ON
      } = (0, HN.D)(), KN = (0, VN.l)(nN), dN = uN.c.getDefinition(nN);
      if (!KN || !dN) return null;
      const LN = null === eN ? dN.title : `${dN.title}\n${tN("achievements:unlockedOn",{date:(0,fN.d)(ON.code,eN)})}`;
      return (0, rN.jsx)("span", {
        className: "UnlockedAchievementIcon",
        title: LN,
        children: (0, rN.jsx)(FN.d, {
          scope: KN.scope,
          id: KN.name,
          locked: !1
        })
      })
    }

    function LN(NN) {
      var nN;
      let {
        unlock: eN,
        onPick: tN
      } = NN;
      const {
        t: ON
      } = (0, HN.D)(), VN = null === eN.achKey ? null : uN.c.getDefinition(eN.achKey);
      if (null !== eN.achKey && !VN) return null;
      const KN = null !== eN.achKey ? (0, rN.jsx)(dN, {
        achievementKey: eN.achKey,
        unlockedAt: eN.achUnlockedAt
      }) : (0, rN.jsx)("span", {
        className: "UnlockedAchievementIcon",
        title: ON("achievements:secretTitle"),
        children: (0, rN.jsx)(BN, {
          scope: eN.achScope
        })
      });
      return tN ? (0, rN.jsx)("button", {
        type: "button",
        className: "RecentAchievementButton",
        "aria-label": null !== (nN = null === VN || void 0 === VN ? void 0 : VN.title) && void 0 !== nN ? nN : ON("achievements:secretTitle"),
        onClick: tN,
        children: KN
      }) : KN
    }

    function BN(NN) {
      let {
        scope: nN
      } = NN;
      return (0, rN.jsx)(FN.d, {
        scope: nN,
        id: "",
        locked: !1,
        hidden: !0
      })
    }

    function jN(NN) {
      return uN.c.getKnownKeys(NN)
    }

    function TN(NN) {
      let {
        showcase: nN,
        compact: eN = !1,
        showsEmptySlots: tN = !1,
        onPick: VN
      } = NN;
      const HN = jN(nN);
      return (0, rN.jsx)("div", {
        className: ON()("AchievementShowcaseBanner", {
          Compact: eN
        }),
        children: Array.from({
          length: tN ? KN.h : HN.length
        }, ((NN, nN) => {
          const tN = nN < HN.length ? HN[nN] : null,
            KN = null === tN ? null : uN.c.getDefinition(tN),
            FN = (0, rN.jsxs)(rN.Fragment, {
              children: [null !== tN && (0, rN.jsx)(dN, {
                achievementKey: tN,
                unlockedAt: null
              }), !eN && KN && (0, rN.jsx)("span", {
                className: "AchievementShowcaseSlotTitle",
                children: KN.title
              })]
            });
          return VN && null !== tN && KN ? (0, rN.jsx)("button", {
            type: "button",
            className: "AchievementShowcaseSlot Pickable",
            "aria-label": KN.title,
            onClick: () => {
              VN(tN)
            },
            children: FN
          }, tN) : (0, rN.jsx)("div", {
            className: ON()("AchievementShowcaseSlot", {
              Empty: null === KN
            }),
            children: FN
          }, null !== tN && void 0 !== tN ? tN : `empty${nN}`)
        }))
      })
    }
  },
  40204: (NN, nN, eN) => {
    eN.r(nN), eN.d(nN, {
      ProfileCardAchievements: () => dN,
      default: () => rN
    });
    eN(40208);
    var tN = eN(40266),
      ON = eN(1441),
      VN = eN(1709),
      uN = eN(40213),
      KN = eN(40242),
      HN = eN(40255),
      FN = eN(40259),
      fN = eN(1521);

    function rN(NN) {
      let {
        player: nN
      } = NN;
      const eN = (0, HN.l)((0, HN.e)(nN));
      return "loaded" === eN.status && null !== eN.response.achView && (0, FN.p)(eN.response.achView, !1) ? (0, fN.jsx)(dN, {
        view: eN.response.achView
      }) : null
    }

    function dN(NN) {
      var nN;
      let {
        view: eN
      } = NN;
      const {
        t: HN,
        selectedLanguage: FN
      } = (0, ON.D)();
      if (!tN.e && 0 === eN.achShowcase.length) return null;
      const rN = (0, tN.j)(null !== (nN = eN.achXp) && void 0 !== nN ? nN : 0);
      return (0, fN.jsxs)("div", {
        className: "ProfileCardAchievements",
        children: [tN.e && (0, fN.jsxs)("span", {
          className: "ProfileCardAchievementsLevel SmallTextBold",
          title: (0, KN.W)(HN, FN.code, rN),
          style: {
            color: (0, tN.i)(rN.level)
          },
          children: [(0, fN.jsx)(VN.d, {
            name: "trophy"
          }), HN("achievements:accountLevel", {
            level: rN.level.toLocaleString(FN.code)
          })]
        }), (0, fN.jsx)(uN.e, {
          showcase: eN.achShowcase,
          compact: !0
        })]
      })
    }
  },
  40259: (NN, nN, eN) => {
    eN.d(nN, {
      e: () => dN,
      g: () => HN,
      h: () => rN,
      j: () => FN,
      m: () => uN,
      p: () => KN
    });
    var tN = eN(40229),
      ON = eN(4183),
      VN = eN(4177);

    function uN(NN) {
      return NN.achRecent.length > 0 || NN.achSets.some((NN => NN.achUnlocked > 0))
    }

    function KN(NN, nN) {
      var eN;
      return nN || (null !== (eN = NN.achXp) && void 0 !== eN ? eN : 0) > 0 || uN(NN)
    }

    function HN(NN) {
      let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : tN.c;
      const eN = [],
        uN = [];
      let KN = 0;
      for (const tN of NN) {
        const NN = nN.getDefinition(tN);
        NN && (nN.isClaimableIn(tN, []) ? (eN.push(tN), KN += (0, ON.$)(NN)) : uN.push((0, VN.l)(tN).scope))
      }
      if (0 === eN.length && 0 === uN.length) return null;
      const HN = new Set(uN);
      return {
        keys: eN,
        xp: KN,
        inGames: uN.length,
        inGameScope: 1 === HN.size ? [...HN][0] : null
      }
    }

    function FN(NN) {
      return NN.achSets.filter((NN => NN.achScope !== ON.bb && NN.achUnlocked > 0)).sort(((NN, nN) => nN.achUnlocked - NN.achUnlocked || nN.achUnlocked / nN.achTotal - NN.achUnlocked / NN.achTotal))
    }
    const fN = 4;

    function rN(NN) {
      return NN > fN + 1 ? fN : NN
    }

    function dN(NN) {
      return NN.achRecent.filter((nN => null === nN.achKey || !NN.achShowcase.includes(nN.achKey)))
    }
  },
  37522: (NN, nN, eN) => {
    eN.d(nN, {
      d: () => tN
    });
    const tN = 10
  }
};
Object.freeze(modules);
for (const NN in modules) Object.freeze(modules[NN]);