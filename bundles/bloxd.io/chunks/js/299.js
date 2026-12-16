export const id = 299;
export const ids = [298, 299];
export const modules = {
  42069: (II, JI, iI) => {
    iI.d(JI, {
      e: () => LI,
      g: () => eI,
      j: () => DI
    });
    var pI = iI(1427),
      rI = iI.n(pI),
      mI = iI(4566),
      EI = iI(38357),
      gI = iI(42073),
      wI = iI(1566),
      MI = iI(38350),
      uI = iI(42071),
      xI = iI(1453);

    function kI(II) {
      let {
        achievementKey: JI,
        unlockedAt: iI
      } = II;
      const {
        t: pI,
        selectedLanguage: rI
      } = (0, wI.D)(), gI = (0, mI.j)(JI), kI = EI.d.getDefinition(JI);
      if (!gI || !kI) return null;
      const eI = null === iI ? kI.title : `${kI.title}\n${pI("achievements:unlockedOn",{date:(0,uI.b)(rI.code,iI)})}`;
      return (0, xI.jsx)("span", {
        className: "UnlockedAchievementIcon",
        title: eI,
        children: (0, xI.jsx)(MI.b, {
          scope: gI.scope,
          id: gI.name,
          locked: !1
        })
      })
    }

    function eI(II) {
      var JI;
      let {
        unlock: iI,
        onPick: pI
      } = II;
      const {
        t: rI
      } = (0, wI.D)(), mI = null === iI.achKey ? null : EI.d.getDefinition(iI.achKey);
      if (null !== iI.achKey && !mI) return null;
      const gI = null !== iI.achKey ? (0, xI.jsx)(kI, {
        achievementKey: iI.achKey,
        unlockedAt: iI.achUnlockedAt
      }) : (0, xI.jsx)("span", {
        className: "UnlockedAchievementIcon",
        title: rI("achievements:secretTitle"),
        children: (0, xI.jsx)(PI, {
          scope: iI.achScope
        })
      });
      return pI ? (0, xI.jsx)("button", {
        type: "button",
        className: "RecentAchievementButton",
        "aria-label": null !== (JI = null === mI || void 0 === mI ? void 0 : mI.title) && void 0 !== JI ? JI : rI("achievements:secretTitle"),
        onClick: pI,
        children: gI
      }) : gI
    }

    function PI(II) {
      let {
        scope: JI
      } = II;
      return (0, xI.jsx)(MI.b, {
        scope: JI,
        id: "",
        locked: !1,
        hidden: !0
      })
    }

    function DI(II) {
      return EI.d.getKnownKeys(II)
    }

    function LI(II) {
      let {
        showcase: JI,
        compact: iI = !1,
        showsEmptySlots: pI = !1,
        onPick: mI
      } = II;
      const wI = DI(JI);
      return (0, xI.jsx)("div", {
        className: rI()("AchievementShowcaseBanner", {
          Compact: iI
        }),
        children: Array.from({
          length: pI ? gI.e : wI.length
        }, ((II, JI) => {
          const pI = JI < wI.length ? wI[JI] : null,
            gI = null === pI ? null : EI.d.getDefinition(pI),
            MI = (0, xI.jsxs)(xI.Fragment, {
              children: [null !== pI && (0, xI.jsx)(kI, {
                achievementKey: pI,
                unlockedAt: null
              }), !iI && gI && (0, xI.jsx)("span", {
                className: "AchievementShowcaseSlotTitle",
                children: gI.title
              })]
            });
          return mI && null !== pI && gI ? (0, xI.jsx)("button", {
            type: "button",
            className: "AchievementShowcaseSlot Pickable",
            "aria-label": gI.title,
            onClick: () => {
              mI(pI)
            },
            children: MI
          }, pI) : (0, xI.jsx)("div", {
            className: rI()("AchievementShowcaseSlot", {
              Empty: null === gI
            }),
            children: MI
          }, null !== pI && void 0 !== pI ? pI : `empty${JI}`)
        }))
      })
    }
  },
  42057: (II, JI, iI) => {
    iI.r(JI), iI.d(JI, {
      ProfileCardAchievements: () => kI,
      default: () => xI
    });
    iI(42060);
    var pI = iI(41661),
      rI = iI(1566),
      mI = iI(1908),
      EI = iI(42069),
      gI = iI(42071),
      wI = iI(42082),
      MI = iI(42089),
      uI = iI(1453);

    function xI(II) {
      let {
        player: JI
      } = II;
      const iI = (0, wI.g)((0, wI.e)(JI));
      return "loaded" === iI.status && null !== iI.response.achView && (0, MI.o)(iI.response.achView, !1) ? (0, uI.jsx)(kI, {
        view: iI.response.achView
      }) : null
    }

    function kI(II) {
      var JI;
      let {
        view: iI
      } = II;
      const {
        t: wI,
        selectedLanguage: MI
      } = (0, rI.D)();
      if (!pI.b && 0 === iI.achShowcase.length) return null;
      const xI = (0, pI.g)(null !== (JI = iI.achXp) && void 0 !== JI ? JI : 0);
      return (0, uI.jsxs)("div", {
        className: "ProfileCardAchievements",
        children: [pI.b && (0, uI.jsxs)("span", {
          className: "ProfileCardAchievementsLevel SmallTextBold",
          title: (0, gI.R)(wI, MI.code, xI),
          style: {
            color: (0, pI.d)(xI.level)
          },
          children: [(0, uI.jsx)(mI.d, {
            name: "trophy"
          }), wI("achievements:accountLevel", {
            level: xI.level.toLocaleString(MI.code)
          })]
        }), (0, uI.jsx)(EI.e, {
          showcase: iI.achShowcase,
          compact: !0
        })]
      })
    }
  },
  42082: (II, JI, iI) => {
    iI.d(JI, {
      e: () => ZI,
      f: () => DI,
      g: () => KI
    });
    var pI = iI(66),
      rI = iI(2285),
      mI = iI.n(rI),
      EI = iI(765),
      gI = iI(784),
      wI = iI(2462),
      MI = iI(2066),
      uI = iI(2308),
      xI = iI(2300),
      kI = iI(1481);
    const eI = new(mI())({
        ttl: 6e4,
        max: 100
      }),
      PI = new Set;

    function DI() {
      eI.clear();
      for (const II of PI) II()
    }

    function LI(II) {
      var JI, iI, pI;
      return `${null!==(JI=II.playerUrlId)&&void 0!==JI?JI:""}|${null!==(iI=II.playerLowerCaseName)&&void 0!==iI?iI:""}|${null!==(pI=II.achScope)&&void 0!==pI?pI:""}|${!0===II.achAll}`
    }
    const XI = new Set([420, 435]),
      HI = new WeakSet;
    const qI = 1500;

    function hI(II, JI) {
      const iI = LI(JI),
        pI = eI.get(iI);
      if ((null === pI || void 0 === pI ? void 0 : pI.userContext) === II) return pI.response;
      const rI = async function(II, JI) {
        try {
          return await II()
        } catch (pI) {
          var iI;
          if (!(pI instanceof EI.b) || 429 !== pI.httpCode) throw pI;
          if (await (0, gI.L)((0, uI.h)(Math.max(qI, null !== (iI = pI.retryAfterMs) && void 0 !== iI ? iI : 0))), !JI()) throw HI.add(pI), pI;
          return II()
        }
      }((() => MI.e.makeSocialApiRequest("/social/get-player-achievements", II, JI)), (() => {
        var II;
        return (null === (II = eI.get(iI)) || void 0 === II ? void 0 : II.response) === rI
      })).then((II => function(II) {
        var JI, iI;
        return null === II.achView ? II : {
          ...II,
          achReleasedScopes: null !== (JI = II.achReleasedScopes) && void 0 !== JI ? JI : [],
          achOwnAll: null !== (iI = II.achOwnAll) && void 0 !== iI ? iI : null
        }
      }(II)));
      return eI.set(iI, {
        userContext: II,
        response: rI
      }), rI.catch((II => {
        var JI;
        ! function(II) {
          II instanceof EI.b && XI.has(II.httpCode) || II instanceof Error && HI.has(II) || (0, wI.reportClientError)("uncaught", II, `achievements_${(0,xI.j)(II)}`)
        }(II), (null === (JI = eI.get(iI)) || void 0 === JI ? void 0 : JI.response) === rI && eI.delete(iI)
      })), rI
    }

    function ZI(II) {
      return II.urlId ? {
        playerUrlId: II.urlId
      } : {
        playerLowerCaseName: II.name.toLowerCase()
      }
    }

    function KI(II) {
      const {
        userContext: JI,
        isUserContextUpdating: iI
      } = (0, kI.b)(), rI = null === II || void 0 === II ? void 0 : II.playerUrlId, mI = null === II || void 0 === II ? void 0 : II.playerLowerCaseName, EI = null === II || void 0 === II ? void 0 : II.achScope, gI = null === II || void 0 === II ? void 0 : II.achAll, wI = II && LI(II), [MI, uI] = (0, pI.useState)({
        key: null,
        userContext: null,
        state: {
          status: "loading"
        }
      }), [xI, eI] = (0, pI.useState)(0);
      return (0, pI.useEffect)((() => {
        const II = () => {
          eI((II => II + 1))
        };
        return PI.add(II), () => {
          PI.delete(II)
        }
      }), []), (0, pI.useEffect)((() => {
        if (null === wI || iI) return;
        let II = !0;
        return uI((II => II.key === wI && II.userContext === JI && "loaded" === II.state.status ? II : {
          key: wI,
          userContext: JI,
          state: {
            status: "loading"
          }
        })), hI(JI, {
          playerUrlId: rI,
          playerLowerCaseName: mI,
          achScope: EI,
          achAll: gI
        }).then((iI => {
          II && uI({
            key: wI,
            userContext: JI,
            state: {
              status: "loaded",
              response: iI
            }
          })
        })).catch((iI => {
          console.error("Failed to load player achievements", iI), II && uI({
            key: wI,
            userContext: JI,
            state: {
              status: "failed"
            }
          })
        })), () => {
          II = !1
        }
      }), [wI, iI, JI, xI]), MI.key === wI ? MI.state : {
        status: "loading"
      }
    }
  },
  42089: (II, JI, iI) => {
    iI.d(JI, {
      c: () => kI,
      f: () => wI,
      i: () => xI,
      k: () => MI,
      l: () => EI,
      o: () => gI
    });
    var pI = iI(38357),
      rI = iI(4572),
      mI = iI(4566);

    function EI(II) {
      return II.achRecent.length > 0 || II.achSets.some((II => II.achUnlocked > 0))
    }

    function gI(II, JI) {
      var iI;
      return JI || (null !== (iI = II.achXp) && void 0 !== iI ? iI : 0) > 0 || EI(II)
    }

    function wI(II, JI) {
      let iI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : pI.d;
      const EI = [],
        gI = [];
      let wI = 0;
      for (const pI of II) {
        const II = iI.getDefinition(pI);
        II && iI.givesClaimAt(pI, JI) && (iI.isClaimableIn(pI, []) ? (EI.push(pI), wI += (0, rI.ib)(II)) : gI.push((0, mI.j)(pI).scope))
      }
      if (0 === EI.length && 0 === gI.length) return null;
      const MI = new Set(gI);
      return {
        keys: EI,
        xp: wI,
        inGames: gI.length,
        inGameScope: 1 === MI.size ? [...MI][0] : null
      }
    }

    function MI(II) {
      return II.achSets.filter((II => II.achScope !== rI.mb && II.achUnlocked > 0)).sort(((II, JI) => JI.achUnlocked - II.achUnlocked || JI.achUnlocked / JI.achTotal - II.achUnlocked / II.achTotal))
    }
    const uI = 4;

    function xI(II) {
      return II > uI + 1 ? uI : II
    }

    function kI(II) {
      return II.achRecent.filter((JI => null === JI.achKey || !II.achShowcase.includes(JI.achKey)))
    }
  },
  41661: (II, JI, iI) => {
    iI.d(JI, {
      b: () => rI,
      c: () => DI,
      d: () => PI,
      g: () => xI
    });
    var pI = iI(39331);
    const rI = !1,
      mI = 12e3,
      EI = 101,
      gI = pI.d,
      wI = (() => {
        const II = (mI / 1e3) ** (1 / (EI - 2)),
          JI = 1e3 / gI,
          iI = [0, 0];
        for (let pI = 2; pI <= EI; pI++) iI.push(iI[pI - 1] + Math.round(JI * II ** (pI - 2)) * gI);
        return iI
      })();

    function MI(II) {
      return II < EI ? wI[II + 1] - wI[II] : mI
    }

    function uI(II) {
      return II <= EI ? wI[Math.max(II, 1)] : wI[EI] + (II - EI) * mI
    }

    function xI(II) {
      let JI;
      if (II >= wI[EI]) JI = EI + Math.floor((II - wI[EI]) / mI);
      else
        for (JI = 1; wI[JI + 1] <= II;) JI++;
      return {
        level: JI,
        xpIntoLevel: II - uI(JI),
        xpForNextLevel: MI(JI)
      }
    }
    const kI = [
        ["plain", 1],
        ["bronze", 10],
        ["silver", 20],
        ["gold", 30],
        ["diamond", 40],
        ["emerald", 60],
        ["amethyst", 80],
        ["ruby", 100]
      ],
      eI = {
        plain: "#959eab",
        bronze: "#e3965a",
        silver: "#aac6ea",
        gold: "#f5d142",
        diamond: "#66e6f5",
        emerald: "#5fe08a",
        amethyst: "#c79bff",
        ruby: "#ff6b81"
      };

    function PI(II) {
      return eI[function(II) {
        var JI;
        return (null !== (JI = kI.findLast((JI => {
          let [, iI] = JI;
          return II >= iI
        }))) && void 0 !== JI ? JI : kI[0])[0]
      }(II)]
    }
    const DI = "trophy"
  },
  42073: (II, JI, iI) => {
    iI.d(JI, {
      c: () => wI,
      e: () => gI,
      f: () => kI,
      h: () => MI,
      k: () => eI
    });
    var pI = iI(139),
      rI = iI(4566),
      mI = iI(4572),
      EI = iI(4557);
    const gI = 3,
      wI = 64,
      MI = 20,
      uI = 64,
      xI = 1;
    new Set(["unlocks", "claims", "counters", "modesPlayed", "showcase", "showcaseChosenAt", "creatorGames", "seeds", "companions", "announcedOutOfGame", "schema"]), new Set(["equippedTitle", "levelRewardsClaimed", "playXpRate", "pinned"]);

    function kI() {
      return {
        unlocks: (0, pI.j)(),
        claims: (0, pI.j)(),
        counters: (0, pI.j)(),
        modesPlayed: [],
        showcase: [],
        showcaseChosenAt: 0,
        creatorGames: [],
        seeds: (0, pI.j)(),
        companions: (0, pI.j)(),
        announcedOutOfGame: [],
        schema: xI,
        unknownFields: (0, pI.j)()
      }
    }

    function eI(II) {
      const JI = new Set(II.filter((II => {
          var JI;
          return "string" === typeof II && (null === (JI = (0, rI.j)(II)) || void 0 === JI ? void 0 : JI.scope) === mI.mb
        }))),
        iI = EI.d.filter((II => JI.has(II)));
      return [...new Set([...iI, ...JI])].slice(0, uI)
    }
  },
  39331: (II, JI, iI) => {
    iI.d(JI, {
      d: () => pI
    });
    const pI = 10
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);