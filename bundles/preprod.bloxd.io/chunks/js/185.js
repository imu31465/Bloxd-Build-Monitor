export const id = 185;
export const ids = [185];
export const modules = {
  9940: (OO, DO, MO) => {
    MO.r(DO), MO.d(DO, {
      default: () => CO
    });
    var TO = MO(63),
      SO = MO(2014),
      HO = MO(702),
      IO = MO(2601),
      uO = MO(1357),
      kO = MO(9827),
      aO = MO(1489),
      QO = MO(1844),
      LO = MO(1951),
      gO = MO(2005),
      zO = MO(1940),
      EO = MO(7008),
      PO = MO(1410),
      xO = MO(9942),
      XO = MO(9954),
      pO = MO(1386);
    const wO = (0, TO.lazy)((() => (0, XO.b)().then((OO => ({
      default: OO.FriendsFeedList
    })))));

    function CO() {
      const {
        t: OO
      } = (0, aO.E)(), DO = (0, gO.useNavigatePreserveSearch)(), MO = (0, SO.s)(), {
        userContext: xO,
        isUserContextUpdating: wO
      } = (0, PO.d)(), {
        feed: CO,
        answer: KO,
        refetch: UO
      } = (0, XO.g)(xO, wO ? null : XO.f);
      (0, TO.useEffect)((() => {
        IO.gameBridge.send("leaveGame", {
          reloadPath: null
        }), uO.i.close({
          gameState: "landingPage"
        })
      }), [MO.key]);
      const sO = (0, HO.l)({
          name: xO.getPlayerName()
        }),
        AO = () => {
          const OO = (0, gO.getPreviousLocation)();
          wO ? (0, gO.navigateToHomePage)() : null === OO || OO.startsWith("/play") ? DO(sO) : DO(-1)
        };
      (0, EO.e)(AO);
      const RO = "answered" === KO && (null === CO || 0 === CO.entries.length);
      return (0, TO.useEffect)((() => {
        RO && DO(sO, {
          replace: !0
        })
      }), [RO, DO, sO]), (0, pO.jsxs)("div", {
        className: "FriendsFeedPage",
        children: [(0, pO.jsx)("div", {
          className: "FriendsFeedPageBackground",
          children: (0, pO.jsx)("div", {
            className: "FriendsFeedPageBackgroundTexture",
            style: {
              backgroundImage: `url(${kO})`
            }
          })
        }), (0, pO.jsx)("div", {
          className: "FriendsFeedPageHeader",
          children: (0, pO.jsx)(zO.b, {
            onClick: AO,
            children: OO("general:back")
          })
        }), (0, pO.jsxs)("div", {
          className: "FriendsFeedPageBody",
          children: [(0, pO.jsx)("h1", {
            className: "FriendsFeedPageTitle FullyFancyText",
            children: OO("friendsFeed:title")
          }), "failed" === KO && (0, pO.jsxs)("div", {
            className: "FriendsFeedPageMessage",
            children: [(0, pO.jsx)(QO.b, {
              name: "face-dizzy"
            }), (0, pO.jsx)("div", {
              children: OO("friendsFeed:loadFailed")
            }), (0, pO.jsx)(zO.f, {
              onClick: () => {
                UO()
              },
              children: OO("general:tryAgain")
            })]
          }), "waiting" === KO && (0, pO.jsx)("div", {
            className: "FriendsFeedPageMessage",
            children: (0, pO.jsx)(LO.c, {})
          }), CO && CO.entries.length > 0 && (0, pO.jsx)(ZO, {
            feed: CO
          })]
        })]
      })
    }

    function ZO(OO) {
      let {
        feed: DO
      } = OO;
      const MO = (0, TO.useMemo)((() => (0, xO.k)(DO.entries)), [DO]);
      return (0, pO.jsx)(TO.Suspense, {
        fallback: (0, pO.jsx)(LO.c, {}),
        children: (0, pO.jsx)(wO, {
          feed: DO,
          entries: MO,
          expanded: !0
        })
      })
    }
  },
  9942: (OO, DO, MO) => {
    MO.d(DO, {
      b: () => HO,
      f: () => EO,
      g: () => IO,
      i: () => zO,
      k: () => gO,
      l: () => kO
    });
    var TO = MO(9951),
      SO = MO(390);
    const HO = {
      published: "hammer",
      achievements: "trophy",
      played: "gamepad",
      streakMilestone: "fire",
      streakLost: "heart-crack"
    };

    function IO(OO, DO, MO, TO) {
      switch (DO.ffKind) {
        case "published": {
          const OO = TO.customGamePath({
            schematicId: DO.ffSchematicId,
            urlId: DO.ffGameUrlId,
            name: DO.ffGameName
          });
          return {
            key: "friendsFeed:published",
            values: {},
            game: {
              name: DO.ffGameName,
              path: OO
            }
          }
        }
        case "achievements": {
          const OO = DO.ffKeys.map(TO.achievementTitle).find((OO => null !== OO));
          if (OO) {
            const MO = DO.ffCount - 1;
            return MO > 0 ? {
              key: "friendsFeed:achievementAndMore",
              values: {
                achievement: OO,
                count: MO
              },
              game: null
            } : {
              key: "friendsFeed:achievement",
              values: {
                achievement: OO
              },
              game: null
            }
          }
          return 1 === DO.ffCount ? {
            key: "friendsFeed:achievementsOne",
            values: {},
            game: null
          } : {
            key: "friendsFeed:achievementsMany",
            values: {
              count: DO.ffCount
            },
            game: null
          }
        }
        case "played": {
          const MO = DO.ffPlayed;
          let HO;
          var SO;
          if ("ffGame" in MO) HO = null !== (SO = TO.bloxdGame(MO.ffGame)) && void 0 !== SO ? SO : {
            name: OO("friendsFeed:aGame"),
            path: null
          };
          else HO = null === MO.ffGameName || null === MO.ffSchematicId ? {
            name: OO("friendsFeed:aWorld"),
            path: null
          } : {
            name: MO.ffGameName,
            path: TO.customGamePath({
              schematicId: MO.ffSchematicId,
              urlId: MO.ffGameUrlId,
              name: MO.ffGameName
            })
          };
          return null === DO.ffMinutes ? {
            key: "friendsFeed:played",
            values: {},
            game: HO
          } : {
            key: "friendsFeed:playedFor",
            values: {
              time: TO.formatMinutes(DO.ffMinutes)
            },
            game: HO
          }
        }
        case "streakMilestone":
          return {
            key: "friendsFeed:streakMilestone", values: {
              count: DO.ffDays
            }, game: null
          };
        case "streakLost":
          return {
            key: MO ? "friendsFeed:streakLostYou" : "friendsFeed:streakLost", values: {
              count: DO.ffDays
            }, game: null
          }
      }
    }
    const uO = "\0";

    function kO(OO, DO) {
      return OO(DO.key, {
        ...DO.values,
        player: `${uO}player${uO}`,
        game: `${uO}game${uO}`,
        more: `${uO}more${uO}`
      }).split(uO).map(((OO, DO) => DO % 2 === 1 ? {
        ffSlot: OO
      } : {
        ffText: OO
      })).filter((OO => !("ffText" in OO) || "" !== OO.ffText))
    }

    function aO(OO) {
      const DO = new Date(OO);
      return DO.setHours(0, 0, 0, 0), DO.getTime()
    }

    function QO(OO) {
      switch (OO.ffKind) {
        case "played": {
          const DO = OO.ffPlayed;
          if (!("ffGame" in DO) && null === DO.ffSchematicId) return null;
          const MO = "ffGame" in DO ? `g${DO.ffGame}` : `c${DO.ffSchematicId}`;
          return `${OO.ffPlayer}|played|${MO}|${aO(OO.ffAt)}`
        }
        case "achievements":
          return `${OO.ffPlayer}|achievements|${aO(OO.ffAt)}`;
        default:
          return null
      }
    }

    function LO(OO, DO) {
      if ("played" === OO.ffKind && "played" === DO.ffKind) {
        const MO = null === OO.ffMinutes || null === DO.ffMinutes ? null : OO.ffMinutes + DO.ffMinutes;
        return {
          ...OO,
          ffAt: Math.max(OO.ffAt, DO.ffAt),
          ffMinutes: MO
        }
      }
      if ("achievements" === OO.ffKind && "achievements" === DO.ffKind) {
        const MO = Array.from(new Set([...OO.ffKeys, ...DO.ffKeys])).slice(0, TO.c);
        return {
          ...OO,
          ffAt: Math.max(OO.ffAt, DO.ffAt),
          ffKeys: MO,
          ffCount: OO.ffCount + DO.ffCount
        }
      }
      return OO
    }

    function gO(OO) {
      const DO = [],
        MO = new Map;
      for (const TO of function(OO) {
          return OO.map((OO => {
            if ("streakMilestone" !== OO.ffKind && "streakLost" !== OO.ffKind || OO.ffAt % SO.l !== SO.l - 1) return OO;
            const DO = new Date(OO.ffAt),
              MO = new Date(DO.getUTCFullYear(), DO.getUTCMonth(), DO.getUTCDate(), 12).getTime();
            return {
              ...OO,
              ffAt: Math.min(OO.ffAt, MO)
            }
          })).sort(((OO, DO) => DO.ffAt - OO.ffAt))
        }(OO)) {
        const OO = QO(TO),
          SO = null === OO ? void 0 : MO.get(OO);
        void 0 === SO ? (null !== OO && MO.set(OO, DO.length), DO.push(TO)) : DO[SO] = LO(DO[SO], TO)
      }
      return DO
    }

    function zO(OO) {
      const DO = [];
      for (const MO of OO) {
        const OO = aO(MO.ffAt),
          TO = DO[DO.length - 1];
        (null === TO || void 0 === TO ? void 0 : TO.dayStart) === OO ? TO.entries.push(MO) : DO.push({
          dayStart: OO,
          entries: [MO]
        })
      }
      return DO
    }

    function EO(OO, DO, MO, TO) {
      const SO = aO(TO);
      if (MO >= SO) return OO("friendsFeed:today");
      const HO = new Date(SO);
      return HO.setDate(HO.getDate() - 1), MO >= HO.getTime() ? OO("friendsFeed:yesterday") : new Date(MO).toLocaleDateString(DO, {
        weekday: "short",
        month: "short",
        day: "numeric"
      })
    }
  },
  9954: (OO, DO, MO) => {
    MO.d(DO, {
      b: () => IO,
      f: () => uO,
      g: () => aO
    });
    var TO = MO(63),
      SO = MO(1989),
      HO = MO(9960);

    function IO() {
      return MO.e(188).then((() => MO(43718)))
    }
    const uO = "own";

    function kO(OO, DO, MO) {
      return SO.d.setFriendsFeedPrivacy(OO, DO, MO)
    }

    function aO(OO, DO) {
      var MO;
      const [aO, QO] = (0, TO.useState)(null), [LO, gO] = (0, TO.useState)(null), zO = (0, TO.useRef)({
        userContext: OO,
        target: DO
      });
      zO.current = {
        userContext: OO,
        target: DO
      };
      const EO = (0, TO.useRef)(0),
        PO = (0, TO.useCallback)(((OO, DO) => {
          const MO = () => zO.current.userContext === OO && zO.current.target === DO;
          if (!MO()) return Promise.resolve(!1);
          const TO = ++EO.current;
          return gO(null), SO.d.getFriendsFeed(OO, DO === uO ? null : DO).then((SO => {
            if (TO !== EO.current || !MO()) return !1;
            const HO = null === SO.ffEntries ? null : {
              entries: SO.ffEntries,
              players: SO.ffPlayers,
              isOwn: DO === uO,
              viewerName: OO.getPlayerName(),
              fetchedAt: Date.now()
            };
            return QO({
              userContext: OO,
              target: DO,
              feed: HO,
              privacy: SO.ffPrivacy
            }), gO(null), !0
          }), (SO => (console.error("Failed to get the friends feed", SO), TO === EO.current && MO() && gO({
            userContext: OO,
            target: DO
          }), !1)))
        }), []),
        xO = (0, TO.useCallback)((() => {
          EO.current++
        }), []),
        XO = (0, TO.useCallback)((() => null === DO ? Promise.resolve(!1) : PO(OO, DO)), [OO, DO, PO]),
        {
          picks: pO,
          setPick: wO
        } = (0, HO.e)(OO, DO, kO, XO, "Failed to set friends feed privacy");
      (0, TO.useEffect)((() => {
        if (null !== DO) return IO(), PO(OO, DO), xO
      }), [OO, DO, PO, xO]);
      const CO = (null === aO || void 0 === aO ? void 0 : aO.target) === DO && aO.userContext === OO ? aO : null,
        ZO = (0, TO.useMemo)((() => null !== CO && void 0 !== CO && CO.privacy ? {
          ...CO.privacy,
          ...pO
        } : null), [CO, pO]);
      let KO = "waiting";
      return CO ? KO = "answered" : (null === LO || void 0 === LO ? void 0 : LO.target) === DO && LO.userContext === OO && (KO = "failed"), {
        feed: null !== (MO = null === CO || void 0 === CO ? void 0 : CO.feed) && void 0 !== MO ? MO : null,
        privacy: ZO,
        answer: KO,
        setPrivacy: wO,
        refetch: XO
      }
    }
  },
  9960: (OO, DO, MO) => {
    MO.d(DO, {
      e: () => IO
    });
    var TO = MO(63),
      SO = MO(1804);

    function HO(OO, DO, MO) {
      const TO = {
        ...OO
      };
      return TO[DO] = MO, TO
    }

    function IO(OO, DO, MO, IO, uO) {
      const [kO, aO] = (0, TO.useState)(null), [QO, LO] = (0, TO.useState)(DO);
      QO !== DO && (LO(DO), aO(null));
      const gO = (0, TO.useRef)({}),
        zO = (0, TO.useRef)(0),
        EO = (0, TO.useRef)(null),
        PO = (0, TO.useRef)({}),
        xO = (0, TO.useRef)(!0);
      (0, TO.useEffect)((() => (xO.current = !0, () => {
        xO.current = !1
      })), []);
      const XO = (0, TO.useCallback)(((OO, DO, MO) => {
          aO((TO => {
            const SO = (null === TO || void 0 === TO ? void 0 : TO.userContext) === OO ? TO.bySection : {};
            return {
              userContext: OO,
              bySection: HO(SO, DO, MO)
            }
          }))
        }), []),
        pO = (0, TO.useCallback)(((DO, TO) => {
          var kO;
          const aO = ++zO.current;
          gO.current[DO] = aO, XO(OO, DO, TO);
          const QO = () => gO.current[DO] === aO;
          PO.current[DO] = (null !== (kO = PO.current[DO]) && void 0 !== kO ? kO : Promise.resolve()).then((() => MO(OO, DO, TO))).then((() => {
            var MO;
            const SO = (null === (MO = EO.current) || void 0 === MO ? void 0 : MO.userContext) === OO ? EO.current.bySection : {};
            EO.current = {
              userContext: OO,
              bySection: HO(SO, DO, TO)
            }, QO() && IO(DO)
          }), (MO => {
            if (console.error(uO, DO, MO), QO()) {
              if (xO.current) {
                XO(OO, DO, (() => {
                  var MO;
                  return (null === (MO = EO.current) || void 0 === MO ? void 0 : MO.userContext) === OO ? EO.current.bySection[DO] : void 0
                })());
                const TO = null === MO || void 0 === MO ? void 0 : MO.errorMessageForUser;
                SO.NotificationProvider.showAlertPopup({
                  title: null !== TO && void 0 !== TO ? TO : "general:error",
                  confirmText: "general:ok"
                })
              }
              IO(DO).then((MO => {
                MO && xO.current && QO() && XO(OO, DO, void 0)
              }))
            }
          }))
        }), [OO, MO, IO, uO, XO]);
      return {
        picks: (0, TO.useMemo)((() => {
          const DO = {},
            MO = (null === kO || void 0 === kO ? void 0 : kO.userContext) === OO ? kO.bySection : {};
          for (const OO of Object.keys(MO)) {
            const TO = MO[OO];
            void 0 !== TO && (DO[OO] = TO)
          }
          return DO
        }), [kO, OO]),
        setPick: pO
      }
    }
  },
  9951: (OO, DO, MO) => {
    MO.d(DO, {
      c: () => TO,
      g: () => SO,
      h: () => HO
    });
    const TO = 3,
      SO = ["gameAndTime", "gameOnly", "hidden"],
      HO = ["shown", "hidden"]
  },
  9827: OO => {
    OO.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAQ0lEQVR4nGOws7P7D8Kmpqb/NTU1wTQymwGbAhANwwzIOmAYxQRkCXNzczBGtgrFBGQFKFZgsxtuAi67YY5HMQGbAgCIxWSBYHJzHAAAAABJRU5ErkJggg=="
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);