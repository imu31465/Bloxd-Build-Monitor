export const id = 251;
export const ids = [250, 251];
export const modules = {
  39356: (II, RI, sI) => {
    sI.d(RI, {
      b: () => XI,
      d: () => zI,
      f: () => qI
    });
    var WI = sI(1368),
      QI = sI.n(WI),
      TI = sI(39371),
      eI = sI(39369),
      gI = sI(39382),
      MI = sI(1468),
      OI = sI(39358),
      lI = sI(39373),
      AI = sI(1575);

    function cI(II) {
      let {
        achievementKey: RI,
        unlockedAt: sI
      } = II;
      const {
        t: WI,
        selectedLanguage: QI
      } = (0, MI.H)(), gI = (0, TI.m)(RI), cI = eI.i.getDefinition(RI);
      if (!gI || !cI) return null;
      const zI = null === sI ? cI.title : `${cI.title}\n${WI("achievements:unlockedOn",{date:(0,lI.b)(QI.code,sI)})}`;
      return (0, AI.jsx)("span", {
        className: "UnlockedAchievementIcon",
        title: zI,
        children: (0, AI.jsx)(OI.c, {
          scope: gI.scope,
          id: gI.name,
          locked: !1
        })
      })
    }

    function zI(II) {
      let {
        unlock: RI
      } = II;
      const {
        t: sI
      } = (0, MI.H)();
      return null !== RI.achKey ? (0, AI.jsx)(cI, {
        achievementKey: RI.achKey,
        unlockedAt: RI.achUnlockedAt
      }) : (0, AI.jsx)("span", {
        className: "UnlockedAchievementIcon",
        title: sI("achievements:secretTitle"),
        children: (0, AI.jsx)(JI, {
          scope: RI.achScope
        })
      })
    }

    function JI(II) {
      let {
        scope: RI
      } = II;
      return (0, AI.jsx)(OI.c, {
        scope: RI,
        id: "",
        locked: !1,
        hidden: !0
      })
    }

    function qI(II) {
      return eI.i.getKnownKeys(II)
    }

    function XI(II) {
      let {
        showcase: RI,
        compact: sI = !1,
        showsEmptySlots: WI = !1
      } = II;
      const TI = qI(RI);
      return (0, AI.jsx)("div", {
        className: QI()("AchievementShowcaseBanner", {
          Compact: sI
        }),
        children: Array.from({
          length: WI ? gI.e : TI.length
        }, ((II, RI) => {
          const WI = RI < TI.length ? TI[RI] : null,
            gI = null === WI ? null : eI.i.getDefinition(WI);
          return (0, AI.jsxs)("div", {
            className: QI()("AchievementShowcaseSlot", {
              Empty: null === gI
            }),
            children: [null !== WI && (0, AI.jsx)(cI, {
              achievementKey: WI,
              unlockedAt: null
            }), !sI && gI && (0, AI.jsx)("span", {
              className: "AchievementShowcaseSlotTitle",
              children: gI.title
            })]
          }, null !== WI && void 0 !== WI ? WI : `empty${RI}`)
        }))
      })
    }
  },
  39345: (II, RI, sI) => {
    sI.r(RI), sI.d(RI, {
      ProfileCardAchievements: () => cI,
      default: () => AI
    });
    sI(39347);
    var WI = sI(39407),
      QI = sI(1468),
      TI = sI(1747),
      eI = sI(39356),
      gI = sI(39373),
      MI = sI(39398),
      OI = sI(39401),
      lI = sI(1575);

    function AI(II) {
      let {
        player: RI
      } = II;
      const sI = (0, MI.f)((0, MI.b)(RI));
      return "loaded" === sI.status && null !== sI.response.achView && (0, OI.n)(sI.response.achView, !1) ? (0, lI.jsx)(cI, {
        view: sI.response.achView
      }) : null
    }

    function cI(II) {
      var RI;
      let {
        view: sI
      } = II;
      const {
        t: MI,
        selectedLanguage: OI
      } = (0, QI.H)();
      if (!WI.d && 0 === sI.achShowcase.length) return null;
      const AI = (0, WI.k)(null !== (RI = sI.achXp) && void 0 !== RI ? RI : 0);
      return (0, lI.jsxs)("div", {
        className: "ProfileCardAchievements",
        children: [WI.d && (0, lI.jsxs)("span", {
          className: "ProfileCardAchievementsLevel SmallTextBold",
          title: (0, gI.M)(MI, OI.code, AI),
          style: {
            color: (0, WI.h)(AI.level)
          },
          children: [(0, lI.jsx)(TI.b, {
            name: "trophy"
          }), MI("achievements:accountLevel", {
            level: AI.level.toLocaleString(OI.code)
          })]
        }), (0, lI.jsx)(eI.b, {
          showcase: sI.achShowcase,
          compact: !0
        })]
      })
    }
  },
  39398: (II, RI, sI) => {
    sI.d(RI, {
      b: () => wI,
      c: () => zI,
      f: () => EI
    });
    var WI = sI(73),
      QI = sI(2077),
      TI = sI.n(QI),
      eI = sI(197),
      gI = sI(2254),
      MI = sI(1895),
      OI = sI(2089),
      lI = sI(1388);
    const AI = new(TI())({
        ttl: 6e4,
        max: 100
      }),
      cI = new Set;

    function zI() {
      AI.clear();
      for (const II of cI) II()
    }

    function JI(II) {
      var RI, sI, WI;
      return `${null!==(RI=II.playerUrlId)&&void 0!==RI?RI:""}|${null!==(sI=II.playerLowerCaseName)&&void 0!==sI?sI:""}|${null!==(WI=II.achScope)&&void 0!==WI?WI:""}|${!0===II.achAll}`
    }
    const qI = new Set([420, 435]);

    function XI(II, RI) {
      const sI = JI(RI),
        WI = AI.get(sI);
      if ((null === WI || void 0 === WI ? void 0 : WI.userContext) === II) return WI.response;
      const QI = MI.c.makeSocialApiRequest("/social/get-player-achievements", II, RI).then((II => function(II) {
        var RI, sI;
        return null === II.achView ? II : {
          ...II,
          achReleasedScopes: null !== (RI = II.achReleasedScopes) && void 0 !== RI ? RI : [],
          achOwnAll: null !== (sI = II.achOwnAll) && void 0 !== sI ? sI : null
        }
      }(II)));
      return AI.set(sI, {
        userContext: II,
        response: QI
      }), QI.catch((II => {
        var RI;
        ! function(II) {
          II instanceof eI.c && qI.has(II.httpCode) || (0, gI.reportClientError)("uncaught", II, `achievements_${(0,OI.f)(II)}`)
        }(II), (null === (RI = AI.get(sI)) || void 0 === RI ? void 0 : RI.response) === QI && AI.delete(sI)
      })), QI
    }

    function wI(II) {
      return II.urlId ? {
        playerUrlId: II.urlId
      } : {
        playerLowerCaseName: II.name.toLowerCase()
      }
    }

    function EI(II) {
      const {
        userContext: RI,
        isUserContextUpdating: sI
      } = (0, lI.b)(), QI = null === II || void 0 === II ? void 0 : II.playerUrlId, TI = null === II || void 0 === II ? void 0 : II.playerLowerCaseName, eI = null === II || void 0 === II ? void 0 : II.achScope, gI = null === II || void 0 === II ? void 0 : II.achAll, MI = II && JI(II), [OI, AI] = (0, WI.useState)({
        key: null,
        userContext: null,
        state: {
          status: "loading"
        }
      }), [zI, qI] = (0, WI.useState)(0);
      return (0, WI.useEffect)((() => {
        const II = () => {
          qI((II => II + 1))
        };
        return cI.add(II), () => {
          cI.delete(II)
        }
      }), []), (0, WI.useEffect)((() => {
        if (null === MI || sI) return;
        let II = !0;
        return AI((II => II.key === MI && II.userContext === RI && "loaded" === II.state.status ? II : {
          key: MI,
          userContext: RI,
          state: {
            status: "loading"
          }
        })), XI(RI, {
          playerUrlId: QI,
          playerLowerCaseName: TI,
          achScope: eI,
          achAll: gI
        }).then((sI => {
          II && AI({
            key: MI,
            userContext: RI,
            state: {
              status: "loaded",
              response: sI
            }
          })
        })).catch((sI => {
          console.error("Failed to load player achievements", sI), II && AI({
            key: MI,
            userContext: RI,
            state: {
              status: "failed"
            }
          })
        })), () => {
          II = !1
        }
      }), [MI, sI, RI, zI]), OI.key === MI ? OI.state : {
        status: "loading"
      }
    }
  },
  39401: (II, RI, sI) => {
    sI.d(RI, {
      b: () => cI,
      d: () => MI,
      f: () => AI,
      g: () => OI,
      j: () => eI,
      n: () => gI
    });
    var WI = sI(39369),
      QI = sI(39360),
      TI = sI(39371);

    function eI(II) {
      return II.achRecent.length > 0 || II.achSets.some((II => II.achUnlocked > 0))
    }

    function gI(II, RI) {
      var sI;
      return RI || (null !== (sI = II.achXp) && void 0 !== sI ? sI : 0) > 0 || eI(II)
    }

    function MI(II) {
      let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : WI.i;
      const sI = [],
        eI = [];
      let gI = 0;
      for (const WI of II) {
        const II = RI.getDefinition(WI);
        II && (RI.isClaimableIn(WI, []) ? (sI.push(WI), gI += (0, QI.Z)(II)) : eI.push((0, TI.m)(WI).scope))
      }
      if (0 === sI.length && 0 === eI.length) return null;
      const MI = new Set(eI);
      return {
        keys: sI,
        xp: gI,
        inGames: eI.length,
        inGameScope: 1 === MI.size ? [...MI][0] : null
      }
    }

    function OI(II) {
      return II.achSets.filter((II => II.achScope !== QI.ab && II.achUnlocked > 0)).sort(((II, RI) => RI.achUnlocked - II.achUnlocked || RI.achUnlocked / RI.achTotal - II.achUnlocked / II.achTotal))
    }
    const lI = 4;

    function AI(II) {
      return II > lI + 1 ? lI : II
    }

    function cI(II) {
      return II.achRecent.filter((RI => null === RI.achKey || !II.achShowcase.includes(RI.achKey)))
    }
  },
  36703: (II, RI, sI) => {
    sI.d(RI, {
      c: () => WI
    });
    const WI = 10
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);