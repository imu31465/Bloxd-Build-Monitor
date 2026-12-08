export const id = 255;
export const ids = [254, 255];
export const modules = {
  39909: (PP, JP, RP) => {
    RP.d(JP, {
      e: () => pP,
      g: () => vP,
      h: () => zP
    });
    var AP = RP(1337),
      fP = RP.n(AP),
      sP = RP(4063),
      SP = RP(39921),
      GP = RP(39937),
      lP = RP(1442),
      wP = RP(39917),
      IP = RP(39930),
      gP = RP(1536);

    function jP(PP) {
      let {
        achievementKey: JP,
        unlockedAt: RP
      } = PP;
      const {
        t: AP,
        selectedLanguage: fP
      } = (0, lP.A)(), GP = (0, sP.i)(JP), jP = SP.g.getDefinition(JP);
      if (!GP || !jP) return null;
      const vP = null === RP ? jP.title : `${jP.title}\n${AP("achievements:unlockedOn",{date:(0,IP.c)(fP.code,RP)})}`;
      return (0, gP.jsx)("span", {
        className: "UnlockedAchievementIcon",
        title: vP,
        children: (0, gP.jsx)(wP.b, {
          scope: GP.scope,
          id: GP.name,
          locked: !1
        })
      })
    }

    function vP(PP) {
      var JP;
      let {
        unlock: RP,
        onPick: AP
      } = PP;
      const {
        t: fP
      } = (0, lP.A)(), sP = null === RP.achKey ? null : SP.g.getDefinition(RP.achKey);
      if (null !== RP.achKey && !sP) return null;
      const GP = null !== RP.achKey ? (0, gP.jsx)(jP, {
        achievementKey: RP.achKey,
        unlockedAt: RP.achUnlockedAt
      }) : (0, gP.jsx)("span", {
        className: "UnlockedAchievementIcon",
        title: fP("achievements:secretTitle"),
        children: (0, gP.jsx)(yP, {
          scope: RP.achScope
        })
      });
      return AP ? (0, gP.jsx)("button", {
        type: "button",
        className: "RecentAchievementButton",
        "aria-label": null !== (JP = null === sP || void 0 === sP ? void 0 : sP.title) && void 0 !== JP ? JP : fP("achievements:secretTitle"),
        onClick: AP,
        children: GP
      }) : GP
    }

    function yP(PP) {
      let {
        scope: JP
      } = PP;
      return (0, gP.jsx)(wP.b, {
        scope: JP,
        id: "",
        locked: !1,
        hidden: !0
      })
    }

    function zP(PP) {
      return SP.g.getKnownKeys(PP)
    }

    function pP(PP) {
      let {
        showcase: JP,
        compact: RP = !1,
        showsEmptySlots: AP = !1,
        onPick: sP
      } = PP;
      const lP = zP(JP);
      return (0, gP.jsx)("div", {
        className: fP()("AchievementShowcaseBanner", {
          Compact: RP
        }),
        children: Array.from({
          length: AP ? GP.d : lP.length
        }, ((PP, JP) => {
          const AP = JP < lP.length ? lP[JP] : null,
            GP = null === AP ? null : SP.g.getDefinition(AP),
            wP = (0, gP.jsxs)(gP.Fragment, {
              children: [null !== AP && (0, gP.jsx)(jP, {
                achievementKey: AP,
                unlockedAt: null
              }), !RP && GP && (0, gP.jsx)("span", {
                className: "AchievementShowcaseSlotTitle",
                children: GP.title
              })]
            });
          return sP && null !== AP && GP ? (0, gP.jsx)("button", {
            type: "button",
            className: "AchievementShowcaseSlot Pickable",
            "aria-label": GP.title,
            onClick: () => {
              sP(AP)
            },
            children: wP
          }, AP) : (0, gP.jsx)("div", {
            className: fP()("AchievementShowcaseSlot", {
              Empty: null === GP
            }),
            children: wP
          }, null !== AP && void 0 !== AP ? AP : `empty${JP}`)
        }))
      })
    }
  },
  39903: (PP, JP, RP) => {
    RP.r(JP), RP.d(JP, {
      ProfileCardAchievements: () => jP,
      default: () => gP
    });
    RP(39906);
    var AP = RP(39953),
      fP = RP(1442),
      sP = RP(1706),
      SP = RP(39909),
      GP = RP(39930),
      lP = RP(39941),
      wP = RP(39945),
      IP = RP(1536);

    function gP(PP) {
      let {
        player: JP
      } = PP;
      const RP = (0, lP.f)((0, lP.b)(JP));
      return "loaded" === RP.status && null !== RP.response.achView && (0, wP.l)(RP.response.achView, !1) ? (0, IP.jsx)(jP, {
        view: RP.response.achView
      }) : null
    }

    function jP(PP) {
      var JP;
      let {
        view: RP
      } = PP;
      const {
        t: lP,
        selectedLanguage: wP
      } = (0, fP.A)();
      if (!AP.d && 0 === RP.achShowcase.length) return null;
      const gP = (0, AP.l)(null !== (JP = RP.achXp) && void 0 !== JP ? JP : 0);
      return (0, IP.jsxs)("div", {
        className: "ProfileCardAchievements",
        children: [AP.d && (0, IP.jsxs)("span", {
          className: "ProfileCardAchievementsLevel SmallTextBold",
          title: (0, GP.Q)(lP, wP.code, gP),
          style: {
            color: (0, AP.h)(gP.level)
          },
          children: [(0, IP.jsx)(sP.b, {
            name: "trophy"
          }), lP("achievements:accountLevel", {
            level: gP.level.toLocaleString(wP.code)
          })]
        }), (0, IP.jsx)(SP.e, {
          showcase: RP.achShowcase,
          compact: !0
        })]
      })
    }
  },
  39945: (PP, JP, RP) => {
    RP.d(JP, {
      c: () => jP,
      e: () => lP,
      f: () => gP,
      h: () => wP,
      k: () => SP,
      l: () => GP
    });
    var AP = RP(39921),
      fP = RP(4067),
      sP = RP(4063);

    function SP(PP) {
      return PP.achRecent.length > 0 || PP.achSets.some((PP => PP.achUnlocked > 0))
    }

    function GP(PP, JP) {
      var RP;
      return JP || (null !== (RP = PP.achXp) && void 0 !== RP ? RP : 0) > 0 || SP(PP)
    }

    function lP(PP) {
      let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : AP.g;
      const RP = [],
        SP = [];
      let GP = 0;
      for (const AP of PP) {
        const PP = JP.getDefinition(AP);
        PP && (JP.isClaimableIn(AP, []) ? (RP.push(AP), GP += (0, fP.hb)(PP)) : SP.push((0, sP.i)(AP).scope))
      }
      if (0 === RP.length && 0 === SP.length) return null;
      const lP = new Set(SP);
      return {
        keys: RP,
        xp: GP,
        inGames: SP.length,
        inGameScope: 1 === lP.size ? [...lP][0] : null
      }
    }

    function wP(PP) {
      return PP.achSets.filter((PP => PP.achScope !== fP.nb && PP.achUnlocked > 0)).sort(((PP, JP) => JP.achUnlocked - PP.achUnlocked || JP.achUnlocked / JP.achTotal - PP.achUnlocked / PP.achTotal))
    }
    const IP = 4;

    function gP(PP) {
      return PP > IP + 1 ? IP : PP
    }

    function jP(PP) {
      return PP.achRecent.filter((JP => null === JP.achKey || !PP.achShowcase.includes(JP.achKey)))
    }
  },
  37218: (PP, JP, RP) => {
    RP.d(JP, {
      e: () => AP
    });
    const AP = 10
  }
};
Object.freeze(modules);
for (const PP in modules) Object.freeze(modules[PP]);