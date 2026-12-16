export const id = 177;
export const ids = [177];
export const modules = {
  9747: (II, JI, iI) => {
    iI.r(JI), iI.d(JI, {
      default: () => hI
    });
    var pI = iI(66),
      rI = iI(2089),
      mI = iI(805),
      EI = iI(2679),
      gI = iI(1429),
      wI = iI(9727),
      MI = iI(1566),
      uI = iI(1908),
      xI = iI(2021),
      kI = iI(2083),
      eI = iI(2008),
      PI = iI(7113),
      DI = iI(1481),
      LI = iI(9754),
      XI = iI(9765),
      HI = iI(1453);
    const qI = (0, pI.lazy)((() => (0, XI.e)().then((II => ({
      default: II.FriendsFeedList
    })))));

    function hI() {
      const {
        t: II
      } = (0, MI.D)(), JI = (0, kI.useNavigatePreserveSearch)(), iI = (0, rI.r)(), {
        userContext: LI,
        isUserContextUpdating: qI
      } = (0, DI.b)(), {
        feed: hI,
        answer: KI,
        refetch: yI
      } = (0, XI.l)(LI, qI ? null : XI.i);
      (0, pI.useEffect)((() => {
        EI.gameBridge.send("leaveGame", {
          reloadPath: null
        }), gI.b.close({
          gameState: "landingPage"
        })
      }), [iI.key]);
      const cI = (0, mI.i)({
          name: LI.getPlayerName()
        }),
        nI = () => {
          const II = (0, kI.getPreviousLocation)();
          qI ? (0, kI.navigateToHomePage)() : null === II || II.startsWith("/play") ? JI(cI) : JI(-1)
        };
      (0, PI.b)(nI);
      const CI = "answered" === KI && (null === hI || 0 === hI.entries.length);
      return (0, pI.useEffect)((() => {
        CI && JI(cI, {
          replace: !0
        })
      }), [CI, JI, cI]), (0, HI.jsxs)("div", {
        className: "FriendsFeedPage",
        children: [(0, HI.jsx)("div", {
          className: "FriendsFeedPageBackground",
          children: (0, HI.jsx)("div", {
            className: "FriendsFeedPageBackgroundTexture",
            style: {
              backgroundImage: `url(${wI})`
            }
          })
        }), (0, HI.jsx)("div", {
          className: "FriendsFeedPageHeader",
          children: (0, HI.jsx)(eI.e, {
            onClick: nI,
            children: II("general:back")
          })
        }), (0, HI.jsxs)("div", {
          className: "FriendsFeedPageBody",
          children: [(0, HI.jsx)("h1", {
            className: "FriendsFeedPageTitle FullyFancyText",
            children: II("friendsFeed:title")
          }), "failed" === KI && (0, HI.jsxs)("div", {
            className: "FriendsFeedPageMessage",
            children: [(0, HI.jsx)(uI.d, {
              name: "face-dizzy"
            }), (0, HI.jsx)("div", {
              children: II("friendsFeed:loadFailed")
            }), (0, HI.jsx)(eI.g, {
              onClick: () => {
                yI()
              },
              children: II("general:tryAgain")
            })]
          }), "waiting" === KI && (0, HI.jsx)("div", {
            className: "FriendsFeedPageMessage",
            children: (0, HI.jsx)(xI.d, {})
          }), hI && hI.entries.length > 0 && (0, HI.jsx)(ZI, {
            feed: hI
          })]
        })]
      })
    }

    function ZI(II) {
      let {
        feed: JI
      } = II;
      const iI = (0, pI.useMemo)((() => (0, LI.k)(JI.entries)), [JI]);
      return (0, HI.jsx)(pI.Suspense, {
        fallback: (0, HI.jsx)(xI.d, {}),
        children: (0, HI.jsx)(qI, {
          feed: JI,
          entries: iI,
          expanded: !0
        })
      })
    }
  },
  9754: (II, JI, iI) => {
    iI.d(JI, {
      b: () => mI,
      d: () => PI,
      h: () => EI,
      i: () => eI,
      k: () => kI,
      l: () => wI
    });
    var pI = iI(9758),
      rI = iI(468);
    const mI = {
      published: "hammer",
      achievements: "trophy",
      played: "gamepad",
      streakMilestone: "fire",
      streakLost: "heart-crack"
    };

    function EI(II, JI, iI, pI) {
      switch (JI.ffKind) {
        case "published": {
          const II = pI.customGamePath({
            schematicId: JI.ffSchematicId,
            urlId: JI.ffGameUrlId,
            name: JI.ffGameName
          });
          return {
            key: "friendsFeed:published",
            values: {},
            game: {
              name: JI.ffGameName,
              path: II
            }
          }
        }
        case "achievements": {
          const II = JI.ffKeys.map(pI.achievementTitle).find((II => null !== II));
          if (II) {
            const iI = JI.ffCount - 1;
            return iI > 0 ? {
              key: "friendsFeed:achievementAndMore",
              values: {
                achievement: II,
                count: iI
              },
              game: null
            } : {
              key: "friendsFeed:achievement",
              values: {
                achievement: II
              },
              game: null
            }
          }
          return 1 === JI.ffCount ? {
            key: "friendsFeed:achievementsOne",
            values: {},
            game: null
          } : {
            key: "friendsFeed:achievementsMany",
            values: {
              count: JI.ffCount
            },
            game: null
          }
        }
        case "played": {
          const iI = JI.ffPlayed;
          let mI;
          var rI;
          if ("ffGame" in iI) mI = null !== (rI = pI.bloxdGame(iI.ffGame)) && void 0 !== rI ? rI : {
            name: II("friendsFeed:aGame"),
            path: null
          };
          else mI = null === iI.ffGameName || null === iI.ffSchematicId ? {
            name: II("friendsFeed:aWorld"),
            path: null
          } : {
            name: iI.ffGameName,
            path: pI.customGamePath({
              schematicId: iI.ffSchematicId,
              urlId: iI.ffGameUrlId,
              name: iI.ffGameName
            })
          };
          return null === JI.ffMinutes ? {
            key: "friendsFeed:played",
            values: {},
            game: mI
          } : {
            key: "friendsFeed:playedFor",
            values: {
              time: pI.formatMinutes(JI.ffMinutes)
            },
            game: mI
          }
        }
        case "streakMilestone":
          return {
            key: "friendsFeed:streakMilestone", values: {
              count: JI.ffDays
            }, game: null
          };
        case "streakLost":
          return {
            key: iI ? "friendsFeed:streakLostYou" : "friendsFeed:streakLost", values: {
              count: JI.ffDays
            }, game: null
          }
      }
    }
    const gI = "\0";

    function wI(II, JI) {
      return II(JI.key, {
        ...JI.values,
        player: `${gI}player${gI}`,
        game: `${gI}game${gI}`,
        more: `${gI}more${gI}`
      }).split(gI).map(((II, JI) => JI % 2 === 1 ? {
        ffSlot: II
      } : {
        ffText: II
      })).filter((II => !("ffText" in II) || "" !== II.ffText))
    }

    function MI(II) {
      const JI = new Date(II);
      return JI.setHours(0, 0, 0, 0), JI.getTime()
    }

    function uI(II) {
      switch (II.ffKind) {
        case "played": {
          const JI = II.ffPlayed;
          if (!("ffGame" in JI) && null === JI.ffSchematicId) return null;
          const iI = "ffGame" in JI ? `g${JI.ffGame}` : `c${JI.ffSchematicId}`;
          return `${II.ffPlayer}|played|${iI}|${MI(II.ffAt)}`
        }
        case "achievements":
          return `${II.ffPlayer}|achievements|${MI(II.ffAt)}`;
        default:
          return null
      }
    }

    function xI(II, JI) {
      if ("played" === II.ffKind && "played" === JI.ffKind) {
        const iI = null === II.ffMinutes || null === JI.ffMinutes ? null : II.ffMinutes + JI.ffMinutes;
        return {
          ...II,
          ffAt: Math.max(II.ffAt, JI.ffAt),
          ffMinutes: iI
        }
      }
      if ("achievements" === II.ffKind && "achievements" === JI.ffKind) {
        const iI = Array.from(new Set([...II.ffKeys, ...JI.ffKeys])).slice(0, pI.d);
        return {
          ...II,
          ffAt: Math.max(II.ffAt, JI.ffAt),
          ffKeys: iI,
          ffCount: II.ffCount + JI.ffCount
        }
      }
      return II
    }

    function kI(II) {
      const JI = [],
        iI = new Map;
      for (const pI of function(II) {
          return II.map((II => {
            if ("streakMilestone" !== II.ffKind && "streakLost" !== II.ffKind || II.ffAt % rI.i !== rI.i - 1) return II;
            const JI = new Date(II.ffAt),
              iI = new Date(JI.getUTCFullYear(), JI.getUTCMonth(), JI.getUTCDate(), 12).getTime();
            return {
              ...II,
              ffAt: Math.min(II.ffAt, iI)
            }
          })).sort(((II, JI) => JI.ffAt - II.ffAt))
        }(II)) {
        const II = uI(pI),
          rI = null === II ? void 0 : iI.get(II);
        void 0 === rI ? (null !== II && iI.set(II, JI.length), JI.push(pI)) : JI[rI] = xI(JI[rI], pI)
      }
      return JI
    }

    function eI(II) {
      const JI = [];
      for (const iI of II) {
        const II = MI(iI.ffAt),
          pI = JI[JI.length - 1];
        (null === pI || void 0 === pI ? void 0 : pI.dayStart) === II ? pI.entries.push(iI) : JI.push({
          dayStart: II,
          entries: [iI]
        })
      }
      return JI
    }

    function PI(II, JI, iI, pI) {
      const rI = MI(pI);
      if (iI >= rI) return II("friendsFeed:today");
      const mI = new Date(rI);
      return mI.setDate(mI.getDate() - 1), iI >= mI.getTime() ? II("friendsFeed:yesterday") : new Date(iI).toLocaleDateString(JI, {
        weekday: "short",
        month: "short",
        day: "numeric"
      })
    }
  },
  9765: (II, JI, iI) => {
    iI.d(JI, {
      e: () => EI,
      i: () => gI,
      l: () => MI
    });
    var pI = iI(66),
      rI = iI(2066),
      mI = iI(9769);

    function EI() {
      return iI.e(178).then((() => iI(44112)))
    }
    const gI = "own";

    function wI(II, JI, iI) {
      return rI.e.setFriendsFeedPrivacy(II, JI, iI)
    }

    function MI(II, JI) {
      var iI;
      const [MI, uI] = (0, pI.useState)(null), [xI, kI] = (0, pI.useState)(null), eI = (0, pI.useRef)({
        userContext: II,
        target: JI
      });
      eI.current = {
        userContext: II,
        target: JI
      };
      const PI = (0, pI.useRef)(0),
        DI = (0, pI.useCallback)(((II, JI) => {
          const iI = () => eI.current.userContext === II && eI.current.target === JI;
          if (!iI()) return Promise.resolve(!1);
          const pI = ++PI.current;
          return kI(null), rI.e.getFriendsFeed(II, JI === gI ? null : JI).then((rI => {
            if (pI !== PI.current || !iI()) return !1;
            const mI = null === rI.ffEntries ? null : {
              entries: rI.ffEntries,
              players: rI.ffPlayers,
              isOwn: JI === gI,
              viewerName: II.getPlayerName(),
              fetchedAt: Date.now()
            };
            return uI({
              userContext: II,
              target: JI,
              feed: mI,
              privacy: rI.ffPrivacy
            }), kI(null), !0
          }), (rI => (console.error("Failed to get the friends feed", rI), pI === PI.current && iI() && kI({
            userContext: II,
            target: JI
          }), !1)))
        }), []),
        LI = (0, pI.useCallback)((() => {
          PI.current++
        }), []),
        XI = (0, pI.useCallback)((() => null === JI ? Promise.resolve(!1) : DI(II, JI)), [II, JI, DI]),
        {
          picks: HI,
          setPick: qI
        } = (0, mI.b)(II, JI, wI, XI, "Failed to set friends feed privacy");
      (0, pI.useEffect)((() => {
        if (null !== JI) return EI(), DI(II, JI), LI
      }), [II, JI, DI, LI]);
      const hI = (null === MI || void 0 === MI ? void 0 : MI.target) === JI && MI.userContext === II ? MI : null,
        ZI = (0, pI.useMemo)((() => null !== hI && void 0 !== hI && hI.privacy ? {
          ...hI.privacy,
          ...HI
        } : null), [hI, HI]);
      let KI = "waiting";
      return hI ? KI = "answered" : (null === xI || void 0 === xI ? void 0 : xI.target) === JI && xI.userContext === II && (KI = "failed"), {
        feed: null !== (iI = null === hI || void 0 === hI ? void 0 : hI.feed) && void 0 !== iI ? iI : null,
        privacy: ZI,
        answer: KI,
        setPrivacy: qI,
        refetch: XI
      }
    }
  },
  9769: (II, JI, iI) => {
    iI.d(JI, {
      b: () => EI
    });
    var pI = iI(66),
      rI = iI(1857);

    function mI(II, JI, iI) {
      const pI = {
        ...II
      };
      return pI[JI] = iI, pI
    }

    function EI(II, JI, iI, EI, gI) {
      const [wI, MI] = (0, pI.useState)(null), [uI, xI] = (0, pI.useState)(JI);
      uI !== JI && (xI(JI), MI(null));
      const kI = (0, pI.useRef)({}),
        eI = (0, pI.useRef)(0),
        PI = (0, pI.useRef)(null),
        DI = (0, pI.useRef)({}),
        LI = (0, pI.useRef)(!0);
      (0, pI.useEffect)((() => (LI.current = !0, () => {
        LI.current = !1
      })), []);
      const XI = (0, pI.useCallback)(((II, JI, iI) => {
          MI((pI => {
            const rI = (null === pI || void 0 === pI ? void 0 : pI.userContext) === II ? pI.bySection : {};
            return {
              userContext: II,
              bySection: mI(rI, JI, iI)
            }
          }))
        }), []),
        HI = (0, pI.useCallback)(((JI, pI) => {
          var wI;
          const MI = ++eI.current;
          kI.current[JI] = MI, XI(II, JI, pI);
          const uI = () => kI.current[JI] === MI;
          DI.current[JI] = (null !== (wI = DI.current[JI]) && void 0 !== wI ? wI : Promise.resolve()).then((() => iI(II, JI, pI))).then((() => {
            var iI;
            const rI = (null === (iI = PI.current) || void 0 === iI ? void 0 : iI.userContext) === II ? PI.current.bySection : {};
            PI.current = {
              userContext: II,
              bySection: mI(rI, JI, pI)
            }, uI() && EI(JI)
          }), (iI => {
            if (console.error(gI, JI, iI), uI()) {
              if (LI.current) {
                XI(II, JI, (() => {
                  var iI;
                  return (null === (iI = PI.current) || void 0 === iI ? void 0 : iI.userContext) === II ? PI.current.bySection[JI] : void 0
                })());
                const pI = null === iI || void 0 === iI ? void 0 : iI.errorMessageForUser;
                rI.NotificationProvider.showAlertPopup({
                  title: null !== pI && void 0 !== pI ? pI : "general:error",
                  confirmText: "general:ok"
                })
              }
              EI(JI).then((iI => {
                iI && LI.current && uI() && XI(II, JI, void 0)
              }))
            }
          }))
        }), [II, iI, EI, gI, XI]);
      return {
        picks: (0, pI.useMemo)((() => {
          const JI = {},
            iI = (null === wI || void 0 === wI ? void 0 : wI.userContext) === II ? wI.bySection : {};
          for (const II of Object.keys(iI)) {
            const pI = iI[II];
            void 0 !== pI && (JI[II] = pI)
          }
          return JI
        }), [wI, II]),
        setPick: HI
      }
    }
  },
  9758: (II, JI, iI) => {
    iI.d(JI, {
      d: () => pI,
      h: () => rI,
      j: () => mI
    });
    const pI = 3,
      rI = ["gameAndTime", "gameOnly", "hidden"],
      mI = ["shown", "hidden"]
  },
  9727: II => {
    II.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAQ0lEQVR4nGOws7P7D8Kmpqb/NTU1wTQymwGbAhANwwzIOmAYxQRkCXNzczBGtgrFBGQFKFZgsxtuAi67YY5HMQGbAgCIxWSBYHJzHAAAAABJRU5ErkJggg=="
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);