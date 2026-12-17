export const id = 185;
export const ids = [185];
export const modules = {
  10299: (UU, jU, eU) => {
    eU.r(jU), eU.d(jU, {
      default: () => HU
    });
    var nU = eU(70),
      FU = eU(2051),
      OU = eU(803),
      pU = eU(2690),
      KU = eU(1414),
      TU = eU(10197),
      wU = eU(1527),
      qU = eU(1899),
      uU = eU(1985),
      AU = eU(2037),
      lU = eU(1979),
      JU = eU(7170),
      WU = eU(1468),
      aU = eU(10304),
      zU = eU(10311),
      fU = eU(1435);
    const tU = (0, nU.lazy)((() => (0, zU.c)().then((UU => ({
      default: UU.FriendsFeedList
    })))));

    function HU() {
      const {
        t: UU
      } = (0, wU.P)(), jU = (0, AU.useNavigatePreserveSearch)(), eU = (0, FU.u)(), {
        userContext: aU,
        isUserContextUpdating: tU
      } = (0, WU.b)(), {
        feed: HU,
        answer: RU,
        refetch: LU
      } = (0, zU.i)(aU, tU ? null : zU.f);
      (0, nU.useEffect)((() => {
        pU.gameBridge.send("leaveGame", {
          reloadPath: null
        }), KU.d.close({
          gameState: "landingPage"
        })
      }), [eU.key]);
      const SU = (0, OU.d)({
          name: aU.getPlayerName()
        }),
        cU = () => {
          const UU = (0, AU.getPreviousLocation)();
          tU ? (0, AU.navigateToHomePage)() : null === UU || UU.startsWith("/play") ? jU(SU) : jU(-1)
        };
      (0, JU.c)(cU);
      const NU = "answered" === RU && (null === HU || 0 === HU.entries.length);
      return (0, nU.useEffect)((() => {
        NU && jU(SU, {
          replace: !0
        })
      }), [NU, jU, SU]), (0, fU.jsxs)("div", {
        className: "FriendsFeedPage",
        children: [(0, fU.jsx)("div", {
          className: "FriendsFeedPageBackground",
          children: (0, fU.jsx)("div", {
            className: "FriendsFeedPageBackgroundTexture",
            style: {
              backgroundImage: `url(${TU})`
            }
          })
        }), (0, fU.jsx)("div", {
          className: "FriendsFeedPageHeader",
          children: (0, fU.jsx)(lU.c, {
            onClick: cU,
            children: UU("general:back")
          })
        }), (0, fU.jsxs)("div", {
          className: "FriendsFeedPageBody",
          children: [(0, fU.jsx)("h1", {
            className: "FriendsFeedPageTitle FullyFancyText",
            children: UU("friendsFeed:title")
          }), "failed" === RU && (0, fU.jsxs)("div", {
            className: "FriendsFeedPageMessage",
            children: [(0, fU.jsx)(qU.c, {
              name: "face-dizzy"
            }), (0, fU.jsx)("div", {
              children: UU("friendsFeed:loadFailed")
            }), (0, fU.jsx)(lU.f, {
              onClick: () => {
                LU()
              },
              children: UU("general:tryAgain")
            })]
          }), "waiting" === RU && (0, fU.jsx)("div", {
            className: "FriendsFeedPageMessage",
            children: (0, fU.jsx)(uU.e, {})
          }), HU && HU.entries.length > 0 && (0, fU.jsx)(DU, {
            feed: HU
          })]
        })]
      })
    }

    function DU(UU) {
      let {
        feed: jU
      } = UU;
      const eU = (0, nU.useMemo)((() => (0, aU.n)(jU.entries)), [jU]);
      return (0, fU.jsx)(nU.Suspense, {
        fallback: (0, fU.jsx)(uU.e, {}),
        children: (0, fU.jsx)(tU, {
          feed: jU,
          entries: eU,
          expanded: !0
        })
      })
    }
  },
  10304: (UU, jU, eU) => {
    eU.d(jU, {
      e: () => OU,
      h: () => JU,
      j: () => pU,
      l: () => lU,
      n: () => AU,
      o: () => TU
    });
    var nU = eU(10308),
      FU = eU(474);
    const OU = {
      published: "hammer",
      achievements: "trophy",
      played: "gamepad",
      streakMilestone: "fire",
      streakLost: "heart-crack"
    };

    function pU(UU, jU, eU, nU) {
      switch (jU.ffKind) {
        case "published": {
          const UU = nU.customGamePath({
            schematicId: jU.ffSchematicId,
            urlId: jU.ffGameUrlId,
            name: jU.ffGameName
          });
          return {
            key: "friendsFeed:published",
            values: {},
            game: {
              name: jU.ffGameName,
              path: UU
            }
          }
        }
        case "achievements": {
          const UU = jU.ffKeys.map(nU.achievementTitle).find((UU => null !== UU));
          if (UU) {
            const eU = jU.ffCount - 1;
            return eU > 0 ? {
              key: "friendsFeed:achievementAndMore",
              values: {
                achievement: UU,
                count: eU
              },
              game: null
            } : {
              key: "friendsFeed:achievement",
              values: {
                achievement: UU
              },
              game: null
            }
          }
          return 1 === jU.ffCount ? {
            key: "friendsFeed:achievementsOne",
            values: {},
            game: null
          } : {
            key: "friendsFeed:achievementsMany",
            values: {
              count: jU.ffCount
            },
            game: null
          }
        }
        case "played": {
          const eU = jU.ffPlayed;
          let OU;
          var FU;
          if ("ffGame" in eU) OU = null !== (FU = nU.bloxdGame(eU.ffGame)) && void 0 !== FU ? FU : {
            name: UU("friendsFeed:aGame"),
            path: null
          };
          else OU = null === eU.ffGameName || null === eU.ffSchematicId ? {
            name: UU("friendsFeed:aWorld"),
            path: null
          } : {
            name: eU.ffGameName,
            path: nU.customGamePath({
              schematicId: eU.ffSchematicId,
              urlId: eU.ffGameUrlId,
              name: eU.ffGameName
            })
          };
          return null === jU.ffMinutes ? {
            key: "friendsFeed:played",
            values: {},
            game: OU
          } : {
            key: "friendsFeed:playedFor",
            values: {
              time: nU.formatMinutes(jU.ffMinutes)
            },
            game: OU
          }
        }
        case "streakMilestone":
          return {
            key: "friendsFeed:streakMilestone", values: {
              count: jU.ffDays
            }, game: null
          };
        case "streakLost":
          return {
            key: eU ? "friendsFeed:streakLostYou" : "friendsFeed:streakLost", values: {
              count: jU.ffDays
            }, game: null
          }
      }
    }
    const KU = "\0";

    function TU(UU, jU) {
      return UU(jU.key, {
        ...jU.values,
        player: `${KU}player${KU}`,
        game: `${KU}game${KU}`,
        more: `${KU}more${KU}`
      }).split(KU).map(((UU, jU) => jU % 2 === 1 ? {
        ffSlot: UU
      } : {
        ffText: UU
      })).filter((UU => !("ffText" in UU) || "" !== UU.ffText))
    }

    function wU(UU) {
      const jU = new Date(UU);
      return jU.setHours(0, 0, 0, 0), jU.getTime()
    }

    function qU(UU) {
      switch (UU.ffKind) {
        case "played": {
          const jU = UU.ffPlayed;
          if (!("ffGame" in jU) && null === jU.ffSchematicId) return null;
          const eU = "ffGame" in jU ? `g${jU.ffGame}` : `c${jU.ffSchematicId}`;
          return `${UU.ffPlayer}|played|${eU}|${wU(UU.ffAt)}`
        }
        case "achievements":
          return `${UU.ffPlayer}|achievements|${wU(UU.ffAt)}`;
        default:
          return null
      }
    }

    function uU(UU, jU) {
      if ("played" === UU.ffKind && "played" === jU.ffKind) {
        const eU = null === UU.ffMinutes || null === jU.ffMinutes ? null : UU.ffMinutes + jU.ffMinutes;
        return {
          ...UU,
          ffAt: Math.max(UU.ffAt, jU.ffAt),
          ffMinutes: eU
        }
      }
      if ("achievements" === UU.ffKind && "achievements" === jU.ffKind) {
        const eU = Array.from(new Set([...UU.ffKeys, ...jU.ffKeys])).slice(0, nU.c);
        return {
          ...UU,
          ffAt: Math.max(UU.ffAt, jU.ffAt),
          ffKeys: eU,
          ffCount: UU.ffCount + jU.ffCount
        }
      }
      return UU
    }

    function AU(UU) {
      const jU = [],
        eU = new Map;
      for (const nU of function(UU) {
          return UU.map((UU => {
            if ("streakMilestone" !== UU.ffKind && "streakLost" !== UU.ffKind || UU.ffAt % FU.i !== FU.i - 1) return UU;
            const jU = new Date(UU.ffAt),
              eU = new Date(jU.getUTCFullYear(), jU.getUTCMonth(), jU.getUTCDate(), 12).getTime();
            return {
              ...UU,
              ffAt: Math.min(UU.ffAt, eU)
            }
          })).sort(((UU, jU) => jU.ffAt - UU.ffAt))
        }(UU)) {
        const UU = qU(nU),
          FU = null === UU ? void 0 : eU.get(UU);
        void 0 === FU ? (null !== UU && eU.set(UU, jU.length), jU.push(nU)) : jU[FU] = uU(jU[FU], nU)
      }
      return jU
    }

    function lU(UU) {
      const jU = [];
      for (const eU of UU) {
        const UU = wU(eU.ffAt),
          nU = jU[jU.length - 1];
        (null === nU || void 0 === nU ? void 0 : nU.dayStart) === UU ? nU.entries.push(eU) : jU.push({
          dayStart: UU,
          entries: [eU]
        })
      }
      return jU
    }

    function JU(UU, jU, eU, nU) {
      const FU = wU(nU);
      if (eU >= FU) return UU("friendsFeed:today");
      const OU = new Date(FU);
      return OU.setDate(OU.getDate() - 1), eU >= OU.getTime() ? UU("friendsFeed:yesterday") : new Date(eU).toLocaleDateString(jU, {
        weekday: "short",
        month: "short",
        day: "numeric"
      })
    }
  },
  10311: (UU, jU, eU) => {
    eU.d(jU, {
      c: () => pU,
      f: () => KU,
      i: () => wU
    });
    var nU = eU(70),
      FU = eU(2020),
      OU = eU(10318);

    function pU() {
      return eU.e(188).then((() => eU(44073)))
    }
    const KU = "own";

    function TU(UU, jU, eU) {
      return FU.e.setFriendsFeedPrivacy(UU, jU, eU)
    }

    function wU(UU, jU) {
      var eU;
      const [wU, qU] = (0, nU.useState)(null), [uU, AU] = (0, nU.useState)(null), lU = (0, nU.useRef)({
        userContext: UU,
        target: jU
      });
      lU.current = {
        userContext: UU,
        target: jU
      };
      const JU = (0, nU.useRef)(0),
        WU = (0, nU.useCallback)(((UU, jU) => {
          const eU = () => lU.current.userContext === UU && lU.current.target === jU;
          if (!eU()) return Promise.resolve(!1);
          const nU = ++JU.current;
          return AU(null), FU.e.getFriendsFeed(UU, jU === KU ? null : jU).then((FU => {
            if (nU !== JU.current || !eU()) return !1;
            const OU = null === FU.ffEntries ? null : {
              entries: FU.ffEntries,
              players: FU.ffPlayers,
              isOwn: jU === KU,
              viewerName: UU.getPlayerName(),
              fetchedAt: Date.now()
            };
            return qU({
              userContext: UU,
              target: jU,
              feed: OU,
              privacy: FU.ffPrivacy
            }), AU(null), !0
          }), (FU => (console.error("Failed to get the friends feed", FU), nU === JU.current && eU() && AU({
            userContext: UU,
            target: jU
          }), !1)))
        }), []),
        aU = (0, nU.useCallback)((() => {
          JU.current++
        }), []),
        zU = (0, nU.useCallback)((() => null === jU ? Promise.resolve(!1) : WU(UU, jU)), [UU, jU, WU]),
        {
          picks: fU,
          setPick: tU
        } = (0, OU.d)(UU, jU, TU, zU, "Failed to set friends feed privacy");
      (0, nU.useEffect)((() => {
        if (null !== jU) return pU(), WU(UU, jU), aU
      }), [UU, jU, WU, aU]);
      const HU = (null === wU || void 0 === wU ? void 0 : wU.target) === jU && wU.userContext === UU ? wU : null,
        DU = (0, nU.useMemo)((() => null !== HU && void 0 !== HU && HU.privacy ? {
          ...HU.privacy,
          ...fU
        } : null), [HU, fU]);
      let RU = "waiting";
      return HU ? RU = "answered" : (null === uU || void 0 === uU ? void 0 : uU.target) === jU && uU.userContext === UU && (RU = "failed"), {
        feed: null !== (eU = null === HU || void 0 === HU ? void 0 : HU.feed) && void 0 !== eU ? eU : null,
        privacy: DU,
        answer: RU,
        setPrivacy: tU,
        refetch: zU
      }
    }
  },
  10318: (UU, jU, eU) => {
    eU.d(jU, {
      d: () => pU
    });
    var nU = eU(70),
      FU = eU(1853);

    function OU(UU, jU, eU) {
      const nU = {
        ...UU
      };
      return nU[jU] = eU, nU
    }

    function pU(UU, jU, eU, pU, KU) {
      const [TU, wU] = (0, nU.useState)(null), [qU, uU] = (0, nU.useState)(jU);
      qU !== jU && (uU(jU), wU(null));
      const AU = (0, nU.useRef)({}),
        lU = (0, nU.useRef)(0),
        JU = (0, nU.useRef)(null),
        WU = (0, nU.useRef)({}),
        aU = (0, nU.useRef)(!0);
      (0, nU.useEffect)((() => (aU.current = !0, () => {
        aU.current = !1
      })), []);
      const zU = (0, nU.useCallback)(((UU, jU, eU) => {
          wU((nU => {
            const FU = (null === nU || void 0 === nU ? void 0 : nU.userContext) === UU ? nU.bySection : {};
            return {
              userContext: UU,
              bySection: OU(FU, jU, eU)
            }
          }))
        }), []),
        fU = (0, nU.useCallback)(((jU, nU) => {
          var TU;
          const wU = ++lU.current;
          AU.current[jU] = wU, zU(UU, jU, nU);
          const qU = () => AU.current[jU] === wU;
          WU.current[jU] = (null !== (TU = WU.current[jU]) && void 0 !== TU ? TU : Promise.resolve()).then((() => eU(UU, jU, nU))).then((() => {
            var eU;
            const FU = (null === (eU = JU.current) || void 0 === eU ? void 0 : eU.userContext) === UU ? JU.current.bySection : {};
            JU.current = {
              userContext: UU,
              bySection: OU(FU, jU, nU)
            }, qU() && pU(jU)
          }), (eU => {
            if (console.error(KU, jU, eU), qU()) {
              if (aU.current) {
                zU(UU, jU, (() => {
                  var eU;
                  return (null === (eU = JU.current) || void 0 === eU ? void 0 : eU.userContext) === UU ? JU.current.bySection[jU] : void 0
                })());
                const nU = null === eU || void 0 === eU ? void 0 : eU.errorMessageForUser;
                FU.NotificationProvider.showAlertPopup({
                  title: null !== nU && void 0 !== nU ? nU : "general:error",
                  confirmText: "general:ok"
                })
              }
              pU(jU).then((eU => {
                eU && aU.current && qU() && zU(UU, jU, void 0)
              }))
            }
          }))
        }), [UU, eU, pU, KU, zU]);
      return {
        picks: (0, nU.useMemo)((() => {
          const jU = {},
            eU = (null === TU || void 0 === TU ? void 0 : TU.userContext) === UU ? TU.bySection : {};
          for (const UU of Object.keys(eU)) {
            const nU = eU[UU];
            void 0 !== nU && (jU[UU] = nU)
          }
          return jU
        }), [TU, UU]),
        setPick: fU
      }
    }
  },
  10308: (UU, jU, eU) => {
    eU.d(jU, {
      c: () => nU,
      e: () => FU,
      h: () => OU
    });
    const nU = 3,
      FU = ["gameAndTime", "gameOnly", "hidden"],
      OU = ["shown", "hidden"]
  },
  10197: UU => {
    UU.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAQ0lEQVR4nGOws7P7D8Kmpqb/NTU1wTQymwGbAhANwwzIOmAYxQRkCXNzczBGtgrFBGQFKFZgsxtuAi67YY5HMQGbAgCIxWSBYHJzHAAAAABJRU5ErkJggg=="
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);