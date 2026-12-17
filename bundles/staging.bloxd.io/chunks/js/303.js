export const id = 303;
export const ids = [302, 303];
export const modules = {
  42039: (UU, jU, eU) => {
    eU.d(jU, {
      d: () => aU,
      h: () => lU,
      k: () => WU
    });
    var nU = eU(1406),
      FU = eU.n(nU),
      OU = eU(4534),
      pU = eU(38894),
      KU = eU(42054),
      TU = eU(1527),
      wU = eU(38888),
      qU = eU(42045),
      uU = eU(1435);

    function AU(UU) {
      let {
        achievementKey: jU,
        unlockedAt: eU
      } = UU;
      const {
        t: nU,
        selectedLanguage: FU
      } = (0, TU.P)(), KU = (0, OU.h)(jU), AU = pU.h.getDefinition(jU);
      if (!KU || !AU) return null;
      const lU = null === eU ? AU.title : `${AU.title}\n${nU("achievements:unlockedOn",{date:(0,qU.b)(FU.code,eU)})}`;
      return (0, uU.jsx)("span", {
        className: "UnlockedAchievementIcon",
        title: lU,
        children: (0, uU.jsx)(wU.c, {
          scope: KU.scope,
          id: KU.name,
          locked: !1
        })
      })
    }

    function lU(UU) {
      var jU;
      let {
        unlock: eU,
        onPick: nU
      } = UU;
      const {
        t: FU
      } = (0, TU.P)(), OU = null === eU.achKey ? null : pU.h.getDefinition(eU.achKey);
      if (null !== eU.achKey && !OU) return null;
      const KU = null !== eU.achKey ? (0, uU.jsx)(AU, {
        achievementKey: eU.achKey,
        unlockedAt: eU.achUnlockedAt
      }) : (0, uU.jsx)("span", {
        className: "UnlockedAchievementIcon",
        title: FU("achievements:secretTitle"),
        children: (0, uU.jsx)(JU, {
          scope: eU.achScope
        })
      });
      return nU ? (0, uU.jsx)("button", {
        type: "button",
        className: "RecentAchievementButton",
        "aria-label": null !== (jU = null === OU || void 0 === OU ? void 0 : OU.title) && void 0 !== jU ? jU : FU("achievements:secretTitle"),
        onClick: nU,
        children: KU
      }) : KU
    }

    function JU(UU) {
      let {
        scope: jU
      } = UU;
      return (0, uU.jsx)(wU.c, {
        scope: jU,
        id: "",
        locked: !1,
        hidden: !0
      })
    }

    function WU(UU) {
      return pU.h.getKnownKeys(UU)
    }

    function aU(UU) {
      let {
        showcase: jU,
        compact: eU = !1,
        showsEmptySlots: nU = !1,
        onPick: OU
      } = UU;
      const TU = WU(jU);
      return (0, uU.jsx)("div", {
        className: FU()("AchievementShowcaseBanner", {
          Compact: eU
        }),
        children: Array.from({
          length: nU ? KU.f : TU.length
        }, ((UU, jU) => {
          const nU = jU < TU.length ? TU[jU] : null,
            KU = null === nU ? null : pU.h.getDefinition(nU),
            wU = (0, uU.jsxs)(uU.Fragment, {
              children: [null !== nU && (0, uU.jsx)(AU, {
                achievementKey: nU,
                unlockedAt: null
              }), !eU && KU && (0, uU.jsx)("span", {
                className: "AchievementShowcaseSlotTitle",
                children: KU.title
              })]
            });
          return OU && null !== nU && KU ? (0, uU.jsx)("button", {
            type: "button",
            className: "AchievementShowcaseSlot Pickable",
            "aria-label": KU.title,
            onClick: () => {
              OU(nU)
            },
            children: wU
          }, nU) : (0, uU.jsx)("div", {
            className: FU()("AchievementShowcaseSlot", {
              Empty: null === KU
            }),
            children: wU
          }, null !== nU && void 0 !== nU ? nU : `empty${jU}`)
        }))
      })
    }
  },
  42028: (UU, jU, eU) => {
    eU.r(jU), eU.d(jU, {
      ProfileCardAchievements: () => AU,
      default: () => uU
    });
    eU(42035);
    var nU = eU(41697),
      FU = eU(1527),
      OU = eU(1899),
      pU = eU(42039),
      KU = eU(42045),
      TU = eU(42059),
      wU = eU(42063),
      qU = eU(1435);

    function uU(UU) {
      let {
        player: jU
      } = UU;
      const eU = (0, TU.g)((0, TU.c)(jU));
      return "loaded" === eU.status && null !== eU.response.achView && (0, wU.r)(eU.response.achView, !1) ? (0, qU.jsx)(AU, {
        view: eU.response.achView
      }) : null
    }

    function AU(UU) {
      var jU;
      let {
        view: eU
      } = UU;
      const {
        t: TU,
        selectedLanguage: wU
      } = (0, FU.P)();
      if (!nU.c && 0 === eU.achShowcase.length) return null;
      const uU = (0, nU.j)(null !== (jU = eU.achXp) && void 0 !== jU ? jU : 0);
      return (0, qU.jsxs)("div", {
        className: "ProfileCardAchievements",
        children: [nU.c && (0, qU.jsxs)("span", {
          className: "ProfileCardAchievementsLevel SmallTextBold",
          title: (0, KU.Q)(TU, wU.code, uU),
          style: {
            color: (0, nU.i)(uU.level)
          },
          children: [(0, qU.jsx)(OU.c, {
            name: "trophy"
          }), TU("achievements:accountLevel", {
            level: uU.level.toLocaleString(wU.code)
          })]
        }), (0, qU.jsx)(pU.d, {
          showcase: eU.achShowcase,
          compact: !0
        })]
      })
    }
  },
  42059: (UU, jU, eU) => {
    eU.d(jU, {
      c: () => DU,
      e: () => WU,
      g: () => RU
    });
    var nU = eU(70),
      FU = eU(2276),
      OU = eU.n(FU),
      pU = eU(769),
      KU = eU(783),
      TU = eU(2471),
      wU = eU(2020),
      qU = eU(2298),
      uU = eU(2293),
      AU = eU(1468);
    const lU = new(OU())({
        ttl: 6e4,
        max: 100
      }),
      JU = new Set;

    function WU() {
      lU.clear();
      for (const UU of JU) UU()
    }

    function aU(UU) {
      var jU, eU, nU;
      return `${null!==(jU=UU.playerUrlId)&&void 0!==jU?jU:""}|${null!==(eU=UU.playerLowerCaseName)&&void 0!==eU?eU:""}|${null!==(nU=UU.achScope)&&void 0!==nU?nU:""}|${!0===UU.achAll}`
    }
    const zU = new Set([420, 435]),
      fU = new WeakSet;
    const tU = 1500;

    function HU(UU, jU) {
      const eU = aU(jU),
        nU = lU.get(eU);
      if ((null === nU || void 0 === nU ? void 0 : nU.userContext) === UU) return nU.response;
      const FU = async function(UU, jU) {
        try {
          return await UU()
        } catch (nU) {
          var eU;
          if (!(nU instanceof pU.e) || 429 !== nU.httpCode) throw nU;
          if (await (0, KU.L)((0, qU.h)(Math.max(tU, null !== (eU = nU.retryAfterMs) && void 0 !== eU ? eU : 0))), !jU()) throw fU.add(nU), nU;
          return UU()
        }
      }((() => wU.e.makeSocialApiRequest("/social/get-player-achievements", UU, jU)), (() => {
        var UU;
        return (null === (UU = lU.get(eU)) || void 0 === UU ? void 0 : UU.response) === FU
      })).then((UU => function(UU) {
        var jU, eU;
        return null === UU.achView ? UU : {
          ...UU,
          achReleasedScopes: null !== (jU = UU.achReleasedScopes) && void 0 !== jU ? jU : [],
          achOwnAll: null !== (eU = UU.achOwnAll) && void 0 !== eU ? eU : null
        }
      }(UU)));
      return lU.set(eU, {
        userContext: UU,
        response: FU
      }), FU.catch((UU => {
        var jU;
        ! function(UU) {
          UU instanceof pU.e && zU.has(UU.httpCode) || UU instanceof Error && fU.has(UU) || (0, TU.reportClientError)("uncaught", UU, `achievements_${(0,uU.h)(UU)}`)
        }(UU), (null === (jU = lU.get(eU)) || void 0 === jU ? void 0 : jU.response) === FU && lU.delete(eU)
      })), FU
    }

    function DU(UU) {
      return UU.urlId ? {
        playerUrlId: UU.urlId
      } : {
        playerLowerCaseName: UU.name.toLowerCase()
      }
    }

    function RU(UU) {
      const {
        userContext: jU,
        isUserContextUpdating: eU
      } = (0, AU.b)(), FU = null === UU || void 0 === UU ? void 0 : UU.playerUrlId, OU = null === UU || void 0 === UU ? void 0 : UU.playerLowerCaseName, pU = null === UU || void 0 === UU ? void 0 : UU.achScope, KU = null === UU || void 0 === UU ? void 0 : UU.achAll, TU = UU && aU(UU), [wU, qU] = (0, nU.useState)({
        key: null,
        userContext: null,
        state: {
          status: "loading"
        }
      }), [uU, lU] = (0, nU.useState)(0);
      return (0, nU.useEffect)((() => {
        const UU = () => {
          lU((UU => UU + 1))
        };
        return JU.add(UU), () => {
          JU.delete(UU)
        }
      }), []), (0, nU.useEffect)((() => {
        if (null === TU || eU) return;
        let UU = !0;
        return qU((UU => UU.key === TU && UU.userContext === jU && "loaded" === UU.state.status ? UU : {
          key: TU,
          userContext: jU,
          state: {
            status: "loading"
          }
        })), HU(jU, {
          playerUrlId: FU,
          playerLowerCaseName: OU,
          achScope: pU,
          achAll: KU
        }).then((eU => {
          UU && qU({
            key: TU,
            userContext: jU,
            state: {
              status: "loaded",
              response: eU
            }
          })
        })).catch((eU => {
          console.error("Failed to load player achievements", eU), UU && qU({
            key: TU,
            userContext: jU,
            state: {
              status: "failed"
            }
          })
        })), () => {
          UU = !1
        }
      }), [TU, eU, jU, uU]), wU.key === TU ? wU.state : {
        status: "loading"
      }
    }
  },
  42063: (UU, jU, eU) => {
    eU.d(jU, {
      c: () => AU,
      f: () => TU,
      j: () => uU,
      k: () => wU,
      o: () => pU,
      r: () => KU
    });
    var nU = eU(38894),
      FU = eU(4538),
      OU = eU(4534);

    function pU(UU) {
      return UU.achRecent.length > 0 || UU.achSets.some((UU => UU.achUnlocked > 0))
    }

    function KU(UU, jU) {
      var eU;
      return jU || (null !== (eU = UU.achXp) && void 0 !== eU ? eU : 0) > 0 || pU(UU)
    }

    function TU(UU, jU) {
      let eU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : nU.h;
      const pU = [],
        KU = [];
      let TU = 0;
      for (const nU of UU) {
        const UU = eU.getDefinition(nU);
        UU && eU.givesClaimAt(nU, jU) && (eU.isClaimableIn(nU, []) ? (pU.push(nU), TU += (0, FU.gb)(UU)) : KU.push((0, OU.h)(nU).scope))
      }
      if (0 === pU.length && 0 === KU.length) return null;
      const wU = new Set(KU);
      return {
        keys: pU,
        xp: TU,
        inGames: KU.length,
        inGameScope: 1 === wU.size ? [...wU][0] : null
      }
    }

    function wU(UU) {
      return UU.achSets.filter((UU => UU.achScope !== FU.nb && UU.achUnlocked > 0)).sort(((UU, jU) => jU.achUnlocked - UU.achUnlocked || jU.achUnlocked / jU.achTotal - UU.achUnlocked / UU.achTotal))
    }
    const qU = 4;

    function uU(UU) {
      return UU > qU + 1 ? qU : UU
    }

    function AU(UU) {
      return UU.achRecent.filter((jU => null === jU.achKey || !UU.achShowcase.includes(jU.achKey)))
    }
  },
  41697: (UU, jU, eU) => {
    eU.d(jU, {
      c: () => FU,
      e: () => WU,
      i: () => JU,
      j: () => uU
    });
    var nU = eU(39538);
    const FU = !1,
      OU = 12e3,
      pU = 101,
      KU = nU.d,
      TU = (() => {
        const UU = (OU / 1e3) ** (1 / (pU - 2)),
          jU = 1e3 / KU,
          eU = [0, 0];
        for (let nU = 2; nU <= pU; nU++) eU.push(eU[nU - 1] + Math.round(jU * UU ** (nU - 2)) * KU);
        return eU
      })();

    function wU(UU) {
      return UU < pU ? TU[UU + 1] - TU[UU] : OU
    }

    function qU(UU) {
      return UU <= pU ? TU[Math.max(UU, 1)] : TU[pU] + (UU - pU) * OU
    }

    function uU(UU) {
      let jU;
      if (UU >= TU[pU]) jU = pU + Math.floor((UU - TU[pU]) / OU);
      else
        for (jU = 1; TU[jU + 1] <= UU;) jU++;
      return {
        level: jU,
        xpIntoLevel: UU - qU(jU),
        xpForNextLevel: wU(jU)
      }
    }
    const AU = [
        ["plain", 1],
        ["bronze", 10],
        ["silver", 20],
        ["gold", 30],
        ["diamond", 40],
        ["emerald", 60],
        ["amethyst", 80],
        ["ruby", 100]
      ],
      lU = {
        plain: "#959eab",
        bronze: "#e3965a",
        silver: "#aac6ea",
        gold: "#f5d142",
        diamond: "#66e6f5",
        emerald: "#5fe08a",
        amethyst: "#c79bff",
        ruby: "#ff6b81"
      };

    function JU(UU) {
      return lU[function(UU) {
        var jU;
        return (null !== (jU = AU.findLast((jU => {
          let [, eU] = jU;
          return UU >= eU
        }))) && void 0 !== jU ? jU : AU[0])[0]
      }(UU)]
    }
    const WU = "trophy"
  },
  42054: (UU, jU, eU) => {
    eU.d(jU, {
      c: () => TU,
      f: () => KU,
      j: () => AU,
      l: () => wU,
      n: () => lU
    });
    var nU = eU(144),
      FU = eU(4534),
      OU = eU(4538),
      pU = eU(4526);
    const KU = 3,
      TU = 64,
      wU = 20,
      qU = 64,
      uU = 1;
    new Set(["unlocks", "claims", "counters", "modesPlayed", "showcase", "showcaseChosenAt", "creatorGames", "seeds", "companions", "announcedOutOfGame", "schema"]), new Set(["equippedTitle", "levelRewardsClaimed", "playXpRate", "pinned"]);

    function AU() {
      return {
        unlocks: (0, nU.h)(),
        claims: (0, nU.h)(),
        counters: (0, nU.h)(),
        modesPlayed: [],
        showcase: [],
        showcaseChosenAt: 0,
        creatorGames: [],
        seeds: (0, nU.h)(),
        companions: (0, nU.h)(),
        announcedOutOfGame: [],
        schema: uU,
        unknownFields: (0, nU.h)()
      }
    }

    function lU(UU) {
      const jU = new Set(UU.filter((UU => {
          var jU;
          return "string" === typeof UU && (null === (jU = (0, FU.h)(UU)) || void 0 === jU ? void 0 : jU.scope) === OU.nb
        }))),
        eU = pU.g.filter((UU => jU.has(UU)));
      return [...new Set([...eU, ...jU])].slice(0, qU)
    }
  },
  39538: (UU, jU, eU) => {
    eU.d(jU, {
      d: () => nU
    });
    const nU = 10
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);