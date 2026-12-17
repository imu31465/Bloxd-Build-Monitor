export const id = 303;
export const ids = [302, 303];
export const modules = {
  41646: (OO, DO, MO) => {
    MO.d(DO, {
      d: () => xO,
      g: () => zO,
      k: () => PO
    });
    var TO = MO(1348),
      SO = MO.n(TO),
      HO = MO(4406),
      IO = MO(38497),
      uO = MO(41661),
      kO = MO(1489),
      aO = MO(38485),
      QO = MO(41655),
      LO = MO(1386);

    function gO(OO) {
      let {
        achievementKey: DO,
        unlockedAt: MO
      } = OO;
      const {
        t: TO,
        selectedLanguage: SO
      } = (0, kO.E)(), uO = (0, HO.m)(DO), gO = IO.d.getDefinition(DO);
      if (!uO || !gO) return null;
      const zO = null === MO ? gO.title : `${gO.title}\n${TO("achievements:unlockedOn",{date:(0,QO.e)(SO.code,MO)})}`;
      return (0, LO.jsx)("span", {
        className: "UnlockedAchievementIcon",
        title: zO,
        children: (0, LO.jsx)(aO.c, {
          scope: uO.scope,
          id: uO.name,
          locked: !1
        })
      })
    }

    function zO(OO) {
      var DO;
      let {
        unlock: MO,
        onPick: TO
      } = OO;
      const {
        t: SO
      } = (0, kO.E)(), HO = null === MO.achKey ? null : IO.d.getDefinition(MO.achKey);
      if (null !== MO.achKey && !HO) return null;
      const uO = null !== MO.achKey ? (0, LO.jsx)(gO, {
        achievementKey: MO.achKey,
        unlockedAt: MO.achUnlockedAt
      }) : (0, LO.jsx)("span", {
        className: "UnlockedAchievementIcon",
        title: SO("achievements:secretTitle"),
        children: (0, LO.jsx)(EO, {
          scope: MO.achScope
        })
      });
      return TO ? (0, LO.jsx)("button", {
        type: "button",
        className: "RecentAchievementButton",
        "aria-label": null !== (DO = null === HO || void 0 === HO ? void 0 : HO.title) && void 0 !== DO ? DO : SO("achievements:secretTitle"),
        onClick: TO,
        children: uO
      }) : uO
    }

    function EO(OO) {
      let {
        scope: DO
      } = OO;
      return (0, LO.jsx)(aO.c, {
        scope: DO,
        id: "",
        locked: !1,
        hidden: !0
      })
    }

    function PO(OO) {
      return IO.d.getKnownKeys(OO)
    }

    function xO(OO) {
      let {
        showcase: DO,
        compact: MO = !1,
        showsEmptySlots: TO = !1,
        onPick: HO
      } = OO;
      const kO = PO(DO);
      return (0, LO.jsx)("div", {
        className: SO()("AchievementShowcaseBanner", {
          Compact: MO
        }),
        children: Array.from({
          length: TO ? uO.d : kO.length
        }, ((OO, DO) => {
          const TO = DO < kO.length ? kO[DO] : null,
            uO = null === TO ? null : IO.d.getDefinition(TO),
            aO = (0, LO.jsxs)(LO.Fragment, {
              children: [null !== TO && (0, LO.jsx)(gO, {
                achievementKey: TO,
                unlockedAt: null
              }), !MO && uO && (0, LO.jsx)("span", {
                className: "AchievementShowcaseSlotTitle",
                children: uO.title
              })]
            });
          return HO && null !== TO && uO ? (0, LO.jsx)("button", {
            type: "button",
            className: "AchievementShowcaseSlot Pickable",
            "aria-label": uO.title,
            onClick: () => {
              HO(TO)
            },
            children: aO
          }, TO) : (0, LO.jsx)("div", {
            className: SO()("AchievementShowcaseSlot", {
              Empty: null === uO
            }),
            children: aO
          }, null !== TO && void 0 !== TO ? TO : `empty${DO}`)
        }))
      })
    }
  },
  41630: (OO, DO, MO) => {
    MO.r(DO), MO.d(DO, {
      ProfileCardAchievements: () => gO,
      default: () => LO
    });
    MO(41639);
    var TO = MO(41257),
      SO = MO(1489),
      HO = MO(1844),
      IO = MO(41646),
      uO = MO(41655),
      kO = MO(41666),
      aO = MO(41669),
      QO = MO(1386);

    function LO(OO) {
      let {
        player: DO
      } = OO;
      const MO = (0, kO.j)((0, kO.d)(DO));
      return "loaded" === MO.status && null !== MO.response.achView && (0, aO.r)(MO.response.achView, !1) ? (0, QO.jsx)(gO, {
        view: MO.response.achView
      }) : null
    }

    function gO(OO) {
      var DO;
      let {
        view: MO
      } = OO;
      const {
        t: kO,
        selectedLanguage: aO
      } = (0, SO.E)();
      if (!TO.b && 0 === MO.achShowcase.length) return null;
      const LO = (0, TO.k)(null !== (DO = MO.achXp) && void 0 !== DO ? DO : 0);
      return (0, QO.jsxs)("div", {
        className: "ProfileCardAchievements",
        children: [TO.b && (0, QO.jsxs)("span", {
          className: "ProfileCardAchievementsLevel SmallTextBold",
          title: (0, uO.Z)(kO, aO.code, LO),
          style: {
            color: (0, TO.i)(LO.level)
          },
          children: [(0, QO.jsx)(HO.b, {
            name: "trophy"
          }), kO("achievements:accountLevel", {
            level: LO.level.toLocaleString(aO.code)
          })]
        }), (0, QO.jsx)(IO.d, {
          showcase: MO.achShowcase,
          compact: !0
        })]
      })
    }
  },
  41666: (OO, DO, MO) => {
    MO.d(DO, {
      d: () => ZO,
      g: () => PO,
      j: () => KO
    });
    var TO = MO(63),
      SO = MO(2176),
      HO = MO.n(SO),
      IO = MO(662),
      uO = MO(675),
      kO = MO(2386),
      aO = MO(1989),
      QO = MO(2194),
      LO = MO(2186),
      gO = MO(1410);
    const zO = new(HO())({
        ttl: 6e4,
        max: 100
      }),
      EO = new Set;

    function PO() {
      zO.clear();
      for (const OO of EO) OO()
    }

    function xO(OO) {
      var DO, MO, TO;
      return `${null!==(DO=OO.playerUrlId)&&void 0!==DO?DO:""}|${null!==(MO=OO.playerLowerCaseName)&&void 0!==MO?MO:""}|${null!==(TO=OO.achScope)&&void 0!==TO?TO:""}|${!0===OO.achAll}`
    }
    const XO = new Set([420, 435]),
      pO = new WeakSet;
    const wO = 1500;

    function CO(OO, DO) {
      const MO = xO(DO),
        TO = zO.get(MO);
      if ((null === TO || void 0 === TO ? void 0 : TO.userContext) === OO) return TO.response;
      const SO = async function(OO, DO) {
        try {
          return await OO()
        } catch (TO) {
          var MO;
          if (!(TO instanceof IO.b) || 429 !== TO.httpCode) throw TO;
          if (await (0, uO.G)((0, QO.h)(Math.max(wO, null !== (MO = TO.retryAfterMs) && void 0 !== MO ? MO : 0))), !DO()) throw pO.add(TO), TO;
          return OO()
        }
      }((() => aO.d.makeSocialApiRequest("/social/get-player-achievements", OO, DO)), (() => {
        var OO;
        return (null === (OO = zO.get(MO)) || void 0 === OO ? void 0 : OO.response) === SO
      })).then((OO => function(OO) {
        var DO, MO;
        return null === OO.achView ? OO : {
          ...OO,
          achReleasedScopes: null !== (DO = OO.achReleasedScopes) && void 0 !== DO ? DO : [],
          achOwnAll: null !== (MO = OO.achOwnAll) && void 0 !== MO ? MO : null
        }
      }(OO)));
      return zO.set(MO, {
        userContext: OO,
        response: SO
      }), SO.catch((OO => {
        var DO;
        ! function(OO) {
          OO instanceof IO.b && XO.has(OO.httpCode) || OO instanceof Error && pO.has(OO) || (0, kO.reportClientError)("uncaught", OO, `achievements_${(0,LO.g)(OO)}`)
        }(OO), (null === (DO = zO.get(MO)) || void 0 === DO ? void 0 : DO.response) === SO && zO.delete(MO)
      })), SO
    }

    function ZO(OO) {
      return OO.urlId ? {
        playerUrlId: OO.urlId
      } : {
        playerLowerCaseName: OO.name.toLowerCase()
      }
    }

    function KO(OO) {
      const {
        userContext: DO,
        isUserContextUpdating: MO
      } = (0, gO.d)(), SO = null === OO || void 0 === OO ? void 0 : OO.playerUrlId, HO = null === OO || void 0 === OO ? void 0 : OO.playerLowerCaseName, IO = null === OO || void 0 === OO ? void 0 : OO.achScope, uO = null === OO || void 0 === OO ? void 0 : OO.achAll, kO = OO && xO(OO), [aO, QO] = (0, TO.useState)({
        key: null,
        userContext: null,
        state: {
          status: "loading"
        }
      }), [LO, zO] = (0, TO.useState)(0);
      return (0, TO.useEffect)((() => {
        const OO = () => {
          zO((OO => OO + 1))
        };
        return EO.add(OO), () => {
          EO.delete(OO)
        }
      }), []), (0, TO.useEffect)((() => {
        if (null === kO || MO) return;
        let OO = !0;
        return QO((OO => OO.key === kO && OO.userContext === DO && "loaded" === OO.state.status ? OO : {
          key: kO,
          userContext: DO,
          state: {
            status: "loading"
          }
        })), CO(DO, {
          playerUrlId: SO,
          playerLowerCaseName: HO,
          achScope: IO,
          achAll: uO
        }).then((MO => {
          OO && QO({
            key: kO,
            userContext: DO,
            state: {
              status: "loaded",
              response: MO
            }
          })
        })).catch((MO => {
          console.error("Failed to load player achievements", MO), OO && QO({
            key: kO,
            userContext: DO,
            state: {
              status: "failed"
            }
          })
        })), () => {
          OO = !1
        }
      }), [kO, MO, DO, LO]), aO.key === kO ? aO.state : {
        status: "loading"
      }
    }
  },
  41669: (OO, DO, MO) => {
    MO.d(DO, {
      d: () => gO,
      f: () => kO,
      i: () => LO,
      l: () => aO,
      n: () => IO,
      r: () => uO
    });
    var TO = MO(38497),
      SO = MO(4412),
      HO = MO(4406);

    function IO(OO) {
      return OO.achRecent.length > 0 || OO.achSets.some((OO => OO.achUnlocked > 0))
    }

    function uO(OO, DO) {
      var MO;
      return DO || (null !== (MO = OO.achXp) && void 0 !== MO ? MO : 0) > 0 || IO(OO)
    }

    function kO(OO, DO) {
      let MO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : TO.d;
      const IO = [],
        uO = [];
      let kO = 0;
      for (const TO of OO) {
        const OO = MO.getDefinition(TO);
        OO && MO.givesClaimAt(TO, DO) && (MO.isClaimableIn(TO, []) ? (IO.push(TO), kO += (0, SO.Y)(OO)) : uO.push((0, HO.m)(TO).scope))
      }
      if (0 === IO.length && 0 === uO.length) return null;
      const aO = new Set(uO);
      return {
        keys: IO,
        xp: kO,
        inGames: uO.length,
        inGameScope: 1 === aO.size ? [...aO][0] : null
      }
    }

    function aO(OO) {
      return OO.achSets.filter((OO => OO.achScope !== SO.ab && OO.achUnlocked > 0)).sort(((OO, DO) => DO.achUnlocked - OO.achUnlocked || DO.achUnlocked / DO.achTotal - OO.achUnlocked / OO.achTotal))
    }
    const QO = 4;

    function LO(OO) {
      return OO > QO + 1 ? QO : OO
    }

    function gO(OO) {
      return OO.achRecent.filter((DO => null === DO.achKey || !OO.achShowcase.includes(DO.achKey)))
    }
  },
  41257: (OO, DO, MO) => {
    MO.d(DO, {
      b: () => SO,
      f: () => PO,
      i: () => EO,
      k: () => LO
    });
    var TO = MO(39102);
    const SO = !1,
      HO = 12e3,
      IO = 101,
      uO = TO.e,
      kO = (() => {
        const OO = (HO / 1e3) ** (1 / (IO - 2)),
          DO = 1e3 / uO,
          MO = [0, 0];
        for (let TO = 2; TO <= IO; TO++) MO.push(MO[TO - 1] + Math.round(DO * OO ** (TO - 2)) * uO);
        return MO
      })();

    function aO(OO) {
      return OO < IO ? kO[OO + 1] - kO[OO] : HO
    }

    function QO(OO) {
      return OO <= IO ? kO[Math.max(OO, 1)] : kO[IO] + (OO - IO) * HO
    }

    function LO(OO) {
      let DO;
      if (OO >= kO[IO]) DO = IO + Math.floor((OO - kO[IO]) / HO);
      else
        for (DO = 1; kO[DO + 1] <= OO;) DO++;
      return {
        level: DO,
        xpIntoLevel: OO - QO(DO),
        xpForNextLevel: aO(DO)
      }
    }
    const gO = [
        ["plain", 1],
        ["bronze", 10],
        ["silver", 20],
        ["gold", 30],
        ["diamond", 40],
        ["emerald", 60],
        ["amethyst", 80],
        ["ruby", 100]
      ],
      zO = {
        plain: "#959eab",
        bronze: "#e3965a",
        silver: "#aac6ea",
        gold: "#f5d142",
        diamond: "#66e6f5",
        emerald: "#5fe08a",
        amethyst: "#c79bff",
        ruby: "#ff6b81"
      };

    function EO(OO) {
      return zO[function(OO) {
        var DO;
        return (null !== (DO = gO.findLast((DO => {
          let [, MO] = DO;
          return OO >= MO
        }))) && void 0 !== DO ? DO : gO[0])[0]
      }(OO)]
    }
    const PO = "trophy"
  },
  41661: (OO, DO, MO) => {
    MO.d(DO, {
      b: () => kO,
      d: () => uO,
      h: () => gO,
      j: () => aO,
      n: () => zO
    });
    var TO = MO(115),
      SO = MO(4406),
      HO = MO(4412),
      IO = MO(4400);
    const uO = 3,
      kO = 64,
      aO = 20,
      QO = 64,
      LO = 1;
    new Set(["unlocks", "claims", "counters", "modesPlayed", "showcase", "showcaseChosenAt", "creatorGames", "seeds", "companions", "announcedOutOfGame", "schema"]), new Set(["equippedTitle", "levelRewardsClaimed", "playXpRate", "pinned"]);

    function gO() {
      return {
        unlocks: (0, TO.h)(),
        claims: (0, TO.h)(),
        counters: (0, TO.h)(),
        modesPlayed: [],
        showcase: [],
        showcaseChosenAt: 0,
        creatorGames: [],
        seeds: (0, TO.h)(),
        companions: (0, TO.h)(),
        announcedOutOfGame: [],
        schema: LO,
        unknownFields: (0, TO.h)()
      }
    }

    function zO(OO) {
      const DO = new Set(OO.filter((OO => {
          var DO;
          return "string" === typeof OO && (null === (DO = (0, SO.m)(OO)) || void 0 === DO ? void 0 : DO.scope) === HO.ab
        }))),
        MO = IO.e.filter((OO => DO.has(OO)));
      return [...new Set([...MO, ...DO])].slice(0, QO)
    }
  },
  39102: (OO, DO, MO) => {
    MO.d(DO, {
      e: () => TO
    });
    const TO = 10
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);