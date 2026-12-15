export const id = 294;
export const ids = [293, 294];
export const modules = {
  41665: (DD, JD, FD) => {
    FD.d(JD, {
      e: () => rD,
      i: () => eD,
      l: () => hD
    });
    var kD = FD(1319),
      sD = FD.n(kD),
      UD = FD(4316),
      xD = FD(12639),
      dD = FD(41676),
      uD = FD(1447),
      pD = FD(12636),
      zD = FD(41669),
      jD = FD(1349);

    function tD(DD) {
      let {
        achievementKey: JD,
        unlockedAt: FD
      } = DD;
      const {
        t: kD,
        selectedLanguage: sD
      } = (0, uD.I)(), dD = (0, UD.j)(JD), tD = xD.f.getDefinition(JD);
      if (!dD || !tD) return null;
      const eD = null === FD ? tD.title : `${tD.title}\n${kD("achievements:unlockedOn",{date:(0,zD.c)(sD.code,FD)})}`;
      return (0, jD.jsx)("span", {
        className: "UnlockedAchievementIcon",
        title: eD,
        children: (0, jD.jsx)(pD.d, {
          scope: dD.scope,
          id: dD.name,
          locked: !1
        })
      })
    }

    function eD(DD) {
      var JD;
      let {
        unlock: FD,
        onPick: kD
      } = DD;
      const {
        t: sD
      } = (0, uD.I)(), UD = null === FD.achKey ? null : xD.f.getDefinition(FD.achKey);
      if (null !== FD.achKey && !UD) return null;
      const dD = null !== FD.achKey ? (0, jD.jsx)(tD, {
        achievementKey: FD.achKey,
        unlockedAt: FD.achUnlockedAt
      }) : (0, jD.jsx)("span", {
        className: "UnlockedAchievementIcon",
        title: sD("achievements:secretTitle"),
        children: (0, jD.jsx)(yD, {
          scope: FD.achScope
        })
      });
      return kD ? (0, jD.jsx)("button", {
        type: "button",
        className: "RecentAchievementButton",
        "aria-label": null !== (JD = null === UD || void 0 === UD ? void 0 : UD.title) && void 0 !== JD ? JD : sD("achievements:secretTitle"),
        onClick: kD,
        children: dD
      }) : dD
    }

    function yD(DD) {
      let {
        scope: JD
      } = DD;
      return (0, jD.jsx)(pD.d, {
        scope: JD,
        id: "",
        locked: !1,
        hidden: !0
      })
    }

    function hD(DD) {
      return xD.f.getKnownKeys(DD)
    }

    function rD(DD) {
      let {
        showcase: JD,
        compact: FD = !1,
        showsEmptySlots: kD = !1,
        onPick: UD
      } = DD;
      const uD = hD(JD);
      return (0, jD.jsx)("div", {
        className: sD()("AchievementShowcaseBanner", {
          Compact: FD
        }),
        children: Array.from({
          length: kD ? dD.h : uD.length
        }, ((DD, JD) => {
          const kD = JD < uD.length ? uD[JD] : null,
            dD = null === kD ? null : xD.f.getDefinition(kD),
            pD = (0, jD.jsxs)(jD.Fragment, {
              children: [null !== kD && (0, jD.jsx)(tD, {
                achievementKey: kD,
                unlockedAt: null
              }), !FD && dD && (0, jD.jsx)("span", {
                className: "AchievementShowcaseSlotTitle",
                children: dD.title
              })]
            });
          return UD && null !== kD && dD ? (0, jD.jsx)("button", {
            type: "button",
            className: "AchievementShowcaseSlot Pickable",
            "aria-label": dD.title,
            onClick: () => {
              UD(kD)
            },
            children: pD
          }, kD) : (0, jD.jsx)("div", {
            className: sD()("AchievementShowcaseSlot", {
              Empty: null === dD
            }),
            children: pD
          }, null !== kD && void 0 !== kD ? kD : `empty${JD}`)
        }))
      })
    }
  },
  41654: (DD, JD, FD) => {
    FD.r(JD), FD.d(JD, {
      ProfileCardAchievements: () => tD,
      default: () => jD
    });
    FD(41656);
    var kD = FD(41696),
      sD = FD(1447),
      UD = FD(1788),
      xD = FD(41665),
      dD = FD(41669),
      uD = FD(41681),
      pD = FD(41687),
      zD = FD(1349);

    function jD(DD) {
      let {
        player: JD
      } = DD;
      const FD = (0, uD.i)((0, uD.d)(JD));
      return "loaded" === FD.status && null !== FD.response.achView && (0, pD.n)(FD.response.achView, !1) ? (0, zD.jsx)(tD, {
        view: FD.response.achView
      }) : null
    }

    function tD(DD) {
      var JD;
      let {
        view: FD
      } = DD;
      const {
        t: uD,
        selectedLanguage: pD
      } = (0, sD.I)();
      if (!kD.c && 0 === FD.achShowcase.length) return null;
      const jD = (0, kD.j)(null !== (JD = FD.achXp) && void 0 !== JD ? JD : 0);
      return (0, zD.jsxs)("div", {
        className: "ProfileCardAchievements",
        children: [kD.c && (0, zD.jsxs)("span", {
          className: "ProfileCardAchievementsLevel SmallTextBold",
          title: (0, dD.W)(uD, pD.code, jD),
          style: {
            color: (0, kD.f)(jD.level)
          },
          children: [(0, zD.jsx)(UD.e, {
            name: "trophy"
          }), uD("achievements:accountLevel", {
            level: jD.level.toLocaleString(pD.code)
          })]
        }), (0, zD.jsx)(xD.e, {
          showcase: FD.achShowcase,
          compact: !0
        })]
      })
    }
  },
  41687: (DD, JD, FD) => {
    FD.d(JD, {
      d: () => tD,
      e: () => uD,
      g: () => jD,
      j: () => pD,
      m: () => xD,
      n: () => dD
    });
    var kD = FD(12639),
      sD = FD(4323),
      UD = FD(4316);

    function xD(DD) {
      return DD.achRecent.length > 0 || DD.achSets.some((DD => DD.achUnlocked > 0))
    }

    function dD(DD, JD) {
      var FD;
      return JD || (null !== (FD = DD.achXp) && void 0 !== FD ? FD : 0) > 0 || xD(DD)
    }

    function uD(DD) {
      let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : kD.f;
      const FD = [],
        xD = [];
      let dD = 0;
      for (const kD of DD) {
        const DD = JD.getDefinition(kD);
        DD && (JD.isClaimableIn(kD, []) ? (FD.push(kD), dD += (0, sD.Q)(DD)) : xD.push((0, UD.j)(kD).scope))
      }
      if (0 === FD.length && 0 === xD.length) return null;
      const uD = new Set(xD);
      return {
        keys: FD,
        xp: dD,
        inGames: xD.length,
        inGameScope: 1 === uD.size ? [...uD][0] : null
      }
    }

    function pD(DD) {
      return DD.achSets.filter((DD => DD.achScope !== sD.W && DD.achUnlocked > 0)).sort(((DD, JD) => JD.achUnlocked - DD.achUnlocked || JD.achUnlocked / JD.achTotal - DD.achUnlocked / DD.achTotal))
    }
    const zD = 4;

    function jD(DD) {
      return DD > zD + 1 ? zD : DD
    }

    function tD(DD) {
      return DD.achRecent.filter((JD => null === JD.achKey || !DD.achShowcase.includes(JD.achKey)))
    }
  },
  41696: (DD, JD, FD) => {
    FD.d(JD, {
      c: () => sD,
      f: () => yD,
      j: () => jD
    });
    var kD = FD(38950);
    const sD = !1,
      UD = 12e3,
      xD = 101,
      dD = kD.e,
      uD = (() => {
        const DD = (UD / 1e3) ** (1 / (xD - 2)),
          JD = 1e3 / dD,
          FD = [0, 0];
        for (let kD = 2; kD <= xD; kD++) FD.push(FD[kD - 1] + Math.round(JD * DD ** (kD - 2)) * dD);
        return FD
      })();

    function pD(DD) {
      return DD < xD ? uD[DD + 1] - uD[DD] : UD
    }

    function zD(DD) {
      return DD <= xD ? uD[Math.max(DD, 1)] : uD[xD] + (DD - xD) * UD
    }

    function jD(DD) {
      let JD;
      if (DD >= uD[xD]) JD = xD + Math.floor((DD - uD[xD]) / UD);
      else
        for (JD = 1; uD[JD + 1] <= DD;) JD++;
      return {
        level: JD,
        xpIntoLevel: DD - zD(JD),
        xpForNextLevel: pD(JD)
      }
    }
    const tD = [
        ["plain", 1],
        ["bronze", 10],
        ["silver", 20],
        ["gold", 30],
        ["diamond", 40],
        ["emerald", 60],
        ["amethyst", 80],
        ["ruby", 100]
      ],
      eD = {
        plain: "#959eab",
        bronze: "#e3965a",
        silver: "#aac6ea",
        gold: "#f5d142",
        diamond: "#66e6f5",
        emerald: "#5fe08a",
        amethyst: "#c79bff",
        ruby: "#ff6b81"
      };

    function yD(DD) {
      return eD[function(DD) {
        var JD;
        return (null !== (JD = tD.findLast((JD => {
          let [, FD] = JD;
          return DD >= FD
        }))) && void 0 !== JD ? JD : tD[0])[0]
      }(DD)]
    }
  },
  41676: (DD, JD, FD) => {
    FD.d(JD, {
      d: () => uD,
      h: () => dD,
      i: () => tD,
      m: () => pD,
      o: () => eD
    });
    var kD = FD(132),
      sD = FD(4316),
      UD = FD(4323),
      xD = FD(4307);
    const dD = 3,
      uD = 64,
      pD = 20,
      zD = 64,
      jD = 1;
    new Set(["unlocks", "claims", "counters", "modesPlayed", "showcase", "showcaseChosenAt", "creatorGames", "seeds", "companions", "announcedOutOfGame", "schema"]), new Set(["equippedTitle", "levelRewardsClaimed", "playXpRate", "pinned"]);

    function tD() {
      return {
        unlocks: (0, kD.e)(),
        claims: (0, kD.e)(),
        counters: (0, kD.e)(),
        modesPlayed: [],
        showcase: [],
        showcaseChosenAt: 0,
        creatorGames: [],
        seeds: (0, kD.e)(),
        companions: (0, kD.e)(),
        announcedOutOfGame: [],
        schema: jD,
        unknownFields: (0, kD.e)()
      }
    }

    function eD(DD) {
      const JD = new Set(DD.filter((DD => {
          var JD;
          return "string" === typeof DD && (null === (JD = (0, sD.j)(DD)) || void 0 === JD ? void 0 : JD.scope) === UD.W
        }))),
        FD = xD.g.filter((DD => JD.has(DD)));
      return [...new Set([...FD, ...JD])].slice(0, zD)
    }
  },
  38950: (DD, JD, FD) => {
    FD.d(JD, {
      e: () => kD
    });
    const kD = 10
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);