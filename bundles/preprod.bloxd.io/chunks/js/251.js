export const id = 251;
export const ids = [250, 251];
export const modules = {
  39525: (UU, uU, FU) => {
    FU.d(uU, {
      b: () => eU,
      d: () => KU,
      f: () => LU
    });
    var tU = FU(1331),
      aU = FU.n(tU),
      gU = FU(39566),
      pU = FU(39564),
      nU = FU(39582),
      NU = FU(1424),
      dU = FU(39533),
      AU = FU(39573),
      oU = FU(1548);

    function WU(UU) {
      let {
        achievementKey: uU,
        unlockedAt: FU
      } = UU;
      const {
        t: tU,
        selectedLanguage: aU
      } = (0, NU.C)(), nU = (0, gU.i)(uU), WU = pU.h.getDefinition(uU);
      if (!nU || !WU) return null;
      const KU = null === FU ? WU.title : `${WU.title}\n${tU("achievements:unlockedOn",{date:(0,AU.e)(aU.code,FU)})}`;
      return (0, oU.jsx)("span", {
        className: "UnlockedAchievementIcon",
        title: KU,
        children: (0, oU.jsx)(dU.c, {
          scope: nU.scope,
          id: nU.name,
          locked: !1
        })
      })
    }

    function KU(UU) {
      let {
        unlock: uU
      } = UU;
      const {
        t: FU
      } = (0, NU.C)();
      return null !== uU.achKey ? (0, oU.jsx)(WU, {
        achievementKey: uU.achKey,
        unlockedAt: uU.achUnlockedAt
      }) : (0, oU.jsx)("span", {
        className: "UnlockedAchievementIcon",
        title: FU("achievements:secretTitle"),
        children: (0, oU.jsx)(xU, {
          scope: uU.achScope
        })
      })
    }

    function xU(UU) {
      let {
        scope: uU
      } = UU;
      return (0, oU.jsx)(dU.c, {
        scope: uU,
        id: "",
        locked: !1,
        hidden: !0
      })
    }

    function LU(UU) {
      return pU.h.getKnownKeys(UU)
    }

    function eU(UU) {
      let {
        showcase: uU,
        compact: FU = !1,
        showsEmptySlots: tU = !1
      } = UU;
      const gU = LU(uU);
      return (0, oU.jsx)("div", {
        className: aU()("AchievementShowcaseBanner", {
          Compact: FU
        }),
        children: Array.from({
          length: tU ? nU.e : gU.length
        }, ((UU, uU) => {
          const tU = uU < gU.length ? gU[uU] : null,
            nU = null === tU ? null : pU.h.getDefinition(tU);
          return (0, oU.jsxs)("div", {
            className: aU()("AchievementShowcaseSlot", {
              Empty: null === nU
            }),
            children: [null !== tU && (0, oU.jsx)(WU, {
              achievementKey: tU,
              unlockedAt: null
            }), !FU && nU && (0, oU.jsx)("span", {
              className: "AchievementShowcaseSlotTitle",
              children: nU.title
            })]
          }, null !== tU && void 0 !== tU ? tU : `empty${uU}`)
        }))
      })
    }
  },
  39508: (UU, uU, FU) => {
    FU.r(uU), FU.d(uU, {
      ProfileCardAchievements: () => WU,
      default: () => oU
    });
    FU(39516);
    var tU = FU(39610),
      aU = FU(1424),
      gU = FU(1712),
      pU = FU(39525),
      nU = FU(39573),
      NU = FU(39595),
      dU = FU(39601),
      AU = FU(1548);

    function oU(UU) {
      let {
        player: uU
      } = UU;
      const FU = (0, NU.h)((0, NU.e)(uU));
      return "loaded" === FU.status && null !== FU.response.achView && (0, dU.p)(FU.response.achView, !1) ? (0, AU.jsx)(WU, {
        view: FU.response.achView
      }) : null
    }

    function WU(UU) {
      var uU;
      let {
        view: FU
      } = UU;
      const {
        t: NU,
        selectedLanguage: dU
      } = (0, aU.C)();
      if (!tU.b && 0 === FU.achShowcase.length) return null;
      const oU = (0, tU.e)(null !== (uU = FU.achXp) && void 0 !== uU ? uU : 0);
      return (0, AU.jsxs)("div", {
        className: "ProfileCardAchievements",
        children: [tU.b && (0, AU.jsxs)("span", {
          className: "ProfileCardAchievementsLevel SmallTextBold",
          title: (0, nU.G)(NU, dU.code, oU),
          style: {
            color: (0, tU.c)(oU.level)
          },
          children: [(0, AU.jsx)(gU.c, {
            name: "trophy"
          }), NU("achievements:accountLevel", {
            level: oU.level.toLocaleString(dU.code)
          })]
        }), (0, AU.jsx)(pU.b, {
          showcase: FU.achShowcase,
          compact: !0
        })]
      })
    }
  },
  39595: (UU, uU, FU) => {
    FU.d(uU, {
      e: () => bU,
      f: () => KU,
      h: () => qU
    });
    var tU = FU(55),
      aU = FU(2013),
      gU = FU.n(aU),
      pU = FU(177),
      nU = FU(2204),
      NU = FU(1849),
      dU = FU(2030),
      AU = FU(1342);
    const oU = new(gU())({
        ttl: 6e4,
        max: 100
      }),
      WU = new Set;

    function KU() {
      oU.clear();
      for (const UU of WU) UU()
    }

    function xU(UU) {
      var uU, FU, tU;
      return `${null!==(uU=UU.playerUrlId)&&void 0!==uU?uU:""}|${null!==(FU=UU.playerLowerCaseName)&&void 0!==FU?FU:""}|${null!==(tU=UU.achScope)&&void 0!==tU?tU:""}|${!0===UU.achAll}`
    }
    const LU = new Set([420, 435]);

    function eU(UU, uU) {
      const FU = xU(uU),
        tU = oU.get(FU);
      if ((null === tU || void 0 === tU ? void 0 : tU.userContext) === UU) return tU.response;
      const aU = NU.e.makeSocialApiRequest("/social/get-player-achievements", UU, uU).then((UU => function(UU) {
        var uU, FU;
        return null === UU.achView ? UU : {
          ...UU,
          achReleasedScopes: null !== (uU = UU.achReleasedScopes) && void 0 !== uU ? uU : [],
          achOwnAll: null !== (FU = UU.achOwnAll) && void 0 !== FU ? FU : null
        }
      }(UU)));
      return oU.set(FU, {
        userContext: UU,
        response: aU
      }), aU.catch((UU => {
        var uU;
        ! function(UU) {
          UU instanceof pU.c && LU.has(UU.httpCode) || (0, nU.reportClientError)("uncaught", UU, `achievements_${(0,dU.i)(UU)}`)
        }(UU), (null === (uU = oU.get(FU)) || void 0 === uU ? void 0 : uU.response) === aU && oU.delete(FU)
      })), aU
    }

    function bU(UU) {
      return UU.urlId ? {
        playerUrlId: UU.urlId
      } : {
        playerLowerCaseName: UU.name.toLowerCase()
      }
    }

    function qU(UU) {
      const {
        userContext: uU,
        isUserContextUpdating: FU
      } = (0, AU.b)(), aU = null === UU || void 0 === UU ? void 0 : UU.playerUrlId, gU = null === UU || void 0 === UU ? void 0 : UU.playerLowerCaseName, pU = null === UU || void 0 === UU ? void 0 : UU.achScope, nU = null === UU || void 0 === UU ? void 0 : UU.achAll, NU = UU && xU(UU), [dU, oU] = (0, tU.useState)({
        key: null,
        userContext: null,
        state: {
          status: "loading"
        }
      }), [KU, LU] = (0, tU.useState)(0);
      return (0, tU.useEffect)((() => {
        const UU = () => {
          LU((UU => UU + 1))
        };
        return WU.add(UU), () => {
          WU.delete(UU)
        }
      }), []), (0, tU.useEffect)((() => {
        if (null === NU || FU) return;
        let UU = !0;
        return oU((UU => UU.key === NU && UU.userContext === uU && "loaded" === UU.state.status ? UU : {
          key: NU,
          userContext: uU,
          state: {
            status: "loading"
          }
        })), eU(uU, {
          playerUrlId: aU,
          playerLowerCaseName: gU,
          achScope: pU,
          achAll: nU
        }).then((FU => {
          UU && oU({
            key: NU,
            userContext: uU,
            state: {
              status: "loaded",
              response: FU
            }
          })
        })).catch((FU => {
          console.error("Failed to load player achievements", FU), UU && oU({
            key: NU,
            userContext: uU,
            state: {
              status: "failed"
            }
          })
        })), () => {
          UU = !1
        }
      }), [NU, FU, uU, KU]), dU.key === NU ? dU.state : {
        status: "loading"
      }
    }
  },
  39601: (UU, uU, FU) => {
    FU.d(uU, {
      d: () => WU,
      e: () => NU,
      g: () => oU,
      k: () => dU,
      m: () => pU,
      p: () => nU
    });
    var tU = FU(39564),
      aU = FU(39540),
      gU = FU(39566);

    function pU(UU) {
      return UU.achRecent.length > 0 || UU.achSets.some((UU => UU.achUnlocked > 0))
    }

    function nU(UU, uU) {
      var FU;
      return uU || (null !== (FU = UU.achXp) && void 0 !== FU ? FU : 0) > 0 || pU(UU)
    }

    function NU(UU) {
      let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : tU.h;
      const FU = [],
        pU = [];
      let nU = 0;
      for (const tU of UU) {
        const UU = uU.getDefinition(tU);
        UU && (uU.isClaimableIn(tU, []) ? (FU.push(tU), nU += (0, aU.U)(UU)) : pU.push((0, gU.i)(tU).scope))
      }
      if (0 === FU.length && 0 === pU.length) return null;
      const NU = new Set(pU);
      return {
        keys: FU,
        xp: nU,
        inGames: pU.length,
        inGameScope: 1 === NU.size ? [...NU][0] : null
      }
    }

    function dU(UU) {
      return UU.achSets.filter((UU => UU.achScope !== aU.ab && UU.achUnlocked > 0)).sort(((UU, uU) => uU.achUnlocked - UU.achUnlocked || uU.achUnlocked / uU.achTotal - UU.achUnlocked / UU.achTotal))
    }
    const AU = 4;

    function oU(UU) {
      return UU > AU + 1 ? AU : UU
    }

    function WU(UU) {
      return UU.achRecent.filter((uU => null === uU.achKey || !UU.achShowcase.includes(uU.achKey)))
    }
  },
  36838: (UU, uU, FU) => {
    FU.d(uU, {
      c: () => tU
    });
    const tU = 10
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);