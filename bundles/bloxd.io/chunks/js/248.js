export const id = 248;
export const ids = [247, 248];
export const modules = {
  39100: (UU, oU, yU) => {
    yU.d(oU, {
      c: () => CU,
      e: () => PU,
      g: () => mU
    });
    var qU = yU(1350),
      RU = yU.n(qU),
      DU = yU(39140),
      VU = yU(39131),
      kU = yU(39156),
      MU = yU(1440),
      ZU = yU(39105),
      nU = yU(39149),
      TU = yU(1548);

    function hU(UU) {
      let {
        achievementKey: oU,
        unlockedAt: yU
      } = UU;
      const {
        t: qU,
        selectedLanguage: RU
      } = (0, MU.J)(), kU = (0, DU.k)(oU), hU = VU.g.getDefinition(oU);
      if (!kU || !hU) return null;
      const PU = null === yU ? hU.title : `${hU.title}\n${qU("achievements:unlockedOn",{date:(0,nU.d)(RU.code,yU)})}`;
      return (0, TU.jsx)("span", {
        className: "UnlockedAchievementIcon",
        title: PU,
        children: (0, TU.jsx)(ZU.b, {
          scope: kU.scope,
          id: kU.name,
          locked: !1
        })
      })
    }

    function PU(UU) {
      let {
        unlock: oU
      } = UU;
      const {
        t: yU
      } = (0, MU.J)();
      return null !== oU.achKey ? (0, TU.jsx)(hU, {
        achievementKey: oU.achKey,
        unlockedAt: oU.achUnlockedAt
      }) : (0, TU.jsx)("span", {
        className: "UnlockedAchievementIcon",
        title: yU("achievements:secretTitle"),
        children: (0, TU.jsx)(pU, {
          scope: oU.achScope
        })
      })
    }

    function pU(UU) {
      let {
        scope: oU
      } = UU;
      return (0, TU.jsx)(ZU.b, {
        scope: oU,
        id: "",
        locked: !1,
        hidden: !0
      })
    }

    function mU(UU) {
      return VU.g.getKnownKeys(UU)
    }

    function CU(UU) {
      let {
        showcase: oU,
        compact: yU = !1,
        showsEmptySlots: qU = !1
      } = UU;
      const DU = mU(oU);
      return (0, TU.jsx)("div", {
        className: RU()("AchievementShowcaseBanner", {
          Compact: yU
        }),
        children: Array.from({
          length: qU ? kU.e : DU.length
        }, ((UU, oU) => {
          const qU = oU < DU.length ? DU[oU] : null,
            kU = null === qU ? null : VU.g.getDefinition(qU);
          return (0, TU.jsxs)("div", {
            className: RU()("AchievementShowcaseSlot", {
              Empty: null === kU
            }),
            children: [null !== qU && (0, TU.jsx)(hU, {
              achievementKey: qU,
              unlockedAt: null
            }), !yU && kU && (0, TU.jsx)("span", {
              className: "AchievementShowcaseSlotTitle",
              children: kU.title
            })]
          }, null !== qU && void 0 !== qU ? qU : `empty${oU}`)
        }))
      })
    }
  },
  39089: (UU, oU, yU) => {
    yU.r(oU), yU.d(oU, {
      ProfileCardAchievements: () => hU,
      default: () => TU
    });
    yU(39094);
    var qU = yU(39184),
      RU = yU(1440),
      DU = yU(1721),
      VU = yU(39100),
      kU = yU(39149),
      MU = yU(39166),
      ZU = yU(39175),
      nU = yU(1548);

    function TU(UU) {
      let {
        player: oU
      } = UU;
      const yU = (0, MU.g)((0, MU.c)(oU));
      return "loaded" === yU.status && null !== yU.response.achView && (0, ZU.q)(yU.response.achView, !1) ? (0, nU.jsx)(hU, {
        view: yU.response.achView
      }) : null
    }

    function hU(UU) {
      var oU;
      let {
        view: yU
      } = UU;
      const {
        t: MU,
        selectedLanguage: ZU
      } = (0, RU.J)();
      if (!qU.e && 0 === yU.achShowcase.length) return null;
      const TU = (0, qU.i)(null !== (oU = yU.achXp) && void 0 !== oU ? oU : 0);
      return (0, nU.jsxs)("div", {
        className: "ProfileCardAchievements",
        children: [qU.e && (0, nU.jsxs)("span", {
          className: "ProfileCardAchievementsLevel SmallTextBold",
          title: (0, kU.J)(MU, ZU.code, TU),
          style: {
            color: (0, qU.g)(TU.level)
          },
          children: [(0, nU.jsx)(DU.c, {
            name: "trophy"
          }), MU("achievements:accountLevel", {
            level: TU.level.toLocaleString(ZU.code)
          })]
        }), (0, nU.jsx)(VU.c, {
          showcase: yU.achShowcase,
          compact: !0
        })]
      })
    }
  },
  39166: (UU, oU, yU) => {
    yU.d(oU, {
      c: () => hU,
      f: () => nU,
      g: () => PU
    });
    var qU = yU(68),
      RU = yU(1989),
      DU = yU.n(RU),
      VU = yU(1860),
      kU = yU(1369);
    const MU = new(DU())({
        ttl: 6e4,
        max: 100
      }),
      ZU = new Set;

    function nU() {
      MU.clear();
      for (const UU of ZU) UU()
    }

    function TU(UU) {
      var oU, yU, qU;
      return `${null!==(oU=UU.playerUrlId)&&void 0!==oU?oU:""}|${null!==(yU=UU.playerLowerCaseName)&&void 0!==yU?yU:""}|${null!==(qU=UU.achScope)&&void 0!==qU?qU:""}|${!0===UU.achAll}`
    }

    function hU(UU) {
      return UU.urlId ? {
        playerUrlId: UU.urlId
      } : {
        playerLowerCaseName: UU.name.toLowerCase()
      }
    }

    function PU(UU) {
      const {
        userContext: oU,
        isUserContextUpdating: yU
      } = (0, kU.c)(), RU = null === UU || void 0 === UU ? void 0 : UU.playerUrlId, DU = null === UU || void 0 === UU ? void 0 : UU.playerLowerCaseName, nU = null === UU || void 0 === UU ? void 0 : UU.achScope, hU = null === UU || void 0 === UU ? void 0 : UU.achAll, PU = UU && TU(UU), [pU, mU] = (0, qU.useState)({
        key: null,
        userContext: null,
        state: {
          status: "loading"
        }
      }), [CU, wU] = (0, qU.useState)(0);
      return (0, qU.useEffect)((() => {
        const UU = () => {
          wU((UU => UU + 1))
        };
        return ZU.add(UU), () => {
          ZU.delete(UU)
        }
      }), []), (0, qU.useEffect)((() => {
        if (null === PU || yU) return;
        let UU = !0;
        return mU((UU => UU.key === PU && UU.userContext === oU && "loaded" === UU.state.status ? UU : {
            key: PU,
            userContext: oU,
            state: {
              status: "loading"
            }
          })),
          function(UU, oU) {
            const yU = TU(oU),
              qU = MU.get(yU);
            if ((null === qU || void 0 === qU ? void 0 : qU.userContext) === UU) return qU.response;
            const RU = VU.b.makeSocialApiRequest("/social/get-player-achievements", UU, oU).then((UU => function(UU) {
              var oU;
              return null === UU.achView ? UU : {
                ...UU,
                achReleasedScopes: null !== (oU = UU.achReleasedScopes) && void 0 !== oU ? oU : []
              }
            }(UU)));
            return MU.set(yU, {
              userContext: UU,
              response: RU
            }), RU.catch((() => {
              var UU;
              (null === (UU = MU.get(yU)) || void 0 === UU ? void 0 : UU.response) === RU && MU.delete(yU)
            })), RU
          }(oU, {
            playerUrlId: RU,
            playerLowerCaseName: DU,
            achScope: nU,
            achAll: hU
          }).then((yU => {
            UU && mU({
              key: PU,
              userContext: oU,
              state: {
                status: "loaded",
                response: yU
              }
            })
          })).catch((yU => {
            console.error("Failed to load player achievements", yU), UU && mU({
              key: PU,
              userContext: oU,
              state: {
                status: "failed"
              }
            })
          })), () => {
            UU = !1
          }
      }), [PU, yU, oU, CU]), pU.key === PU ? pU.state : {
        status: "loading"
      }
    }
  },
  39175: (UU, oU, yU) => {
    yU.d(oU, {
      d: () => hU,
      h: () => MU,
      l: () => TU,
      m: () => ZU,
      n: () => VU,
      q: () => kU
    });
    var qU = yU(39131),
      RU = yU(39110),
      DU = yU(39140);

    function VU(UU) {
      return UU.achRecent.length > 0 || UU.achSets.some((UU => UU.achUnlocked > 0))
    }

    function kU(UU, oU) {
      var yU;
      return oU || (null !== (yU = UU.achXp) && void 0 !== yU ? yU : 0) > 0 || VU(UU)
    }

    function MU(UU) {
      let oU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : qU.g;
      const yU = [],
        VU = [];
      let kU = 0;
      for (const qU of UU) {
        const UU = oU.getDefinition(qU);
        UU && (oU.isClaimableIn(qU, []) ? (yU.push(qU), kU += (0, RU.Z)(UU)) : VU.push((0, DU.k)(qU).scope))
      }
      if (0 === yU.length && 0 === VU.length) return null;
      const MU = new Set(VU);
      return {
        keys: yU,
        xp: kU,
        inGames: VU.length,
        inGameScope: 1 === MU.size ? [...MU][0] : null
      }
    }

    function ZU(UU) {
      return UU.achSets.filter((UU => UU.achScope !== RU.cb && UU.achUnlocked > 0)).sort(((UU, oU) => oU.achUnlocked - UU.achUnlocked || oU.achUnlocked / oU.achTotal - UU.achUnlocked / UU.achTotal))
    }
    const nU = 4;

    function TU(UU) {
      return UU > nU + 1 ? nU : UU
    }

    function hU(UU) {
      return UU.achRecent.filter((oU => null === oU.achKey || !UU.achShowcase.includes(oU.achKey)))
    }
  },
  36526: (UU, oU, yU) => {
    yU.d(oU, {
      d: () => qU
    });
    const qU = 10
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);