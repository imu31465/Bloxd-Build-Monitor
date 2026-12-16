export const id = 177;
export const ids = [177];
export const modules = {
  9519: (ww, Pw, Uw) => {
    Uw.r(Pw), Uw.d(Pw, {
      default: () => sw
    });
    var Fw = Uw(76),
      Dw = Uw(2030),
      uw = Uw(821),
      jw = Uw(2629),
      pw = Uw(1392),
      ow = Uw(9498),
      Lw = Uw(1527),
      Kw = Uw(1853),
      tw = Uw(1951),
      ew = Uw(2014),
      Qw = Uw(1943),
      hw = Uw(7016),
      Ew = Uw(1455),
      Zw = Uw(9522),
      gw = Uw(9538),
      Ww = Uw(1428);
    const nw = (0, Fw.lazy)((() => (0, gw.d)().then((ww => ({
      default: ww.FriendsFeedList
    })))));

    function sw() {
      const {
        t: ww
      } = (0, Lw.F)(), Pw = (0, ew.useNavigatePreserveSearch)(), Uw = (0, Dw.t)(), {
        userContext: Zw,
        isUserContextUpdating: nw
      } = (0, Ew.b)(), {
        feed: sw,
        answer: Aw,
        refetch: lw
      } = (0, gw.g)(Zw, nw ? null : gw.f);
      (0, Fw.useEffect)((() => {
        jw.gameBridge.send("leaveGame", {
          reloadPath: null
        }), pw.b.close({
          gameState: "landingPage"
        })
      }), [Uw.key]);
      const dw = (0, uw.j)({
          name: Zw.getPlayerName()
        }),
        Hw = () => {
          const ww = (0, ew.getPreviousLocation)();
          nw ? (0, ew.navigateToHomePage)() : null === ww || ww.startsWith("/play") ? Pw(dw) : Pw(-1)
        };
      (0, hw.e)(Hw);
      const qw = "answered" === Aw && (null === sw || 0 === sw.entries.length);
      return (0, Fw.useEffect)((() => {
        qw && Pw(dw, {
          replace: !0
        })
      }), [qw, Pw, dw]), (0, Ww.jsxs)("div", {
        className: "FriendsFeedPage",
        children: [(0, Ww.jsx)("div", {
          className: "FriendsFeedPageBackground",
          children: (0, Ww.jsx)("div", {
            className: "FriendsFeedPageBackgroundTexture",
            style: {
              backgroundImage: `url(${ow})`
            }
          })
        }), (0, Ww.jsx)("div", {
          className: "FriendsFeedPageHeader",
          children: (0, Ww.jsx)(Qw.e, {
            onClick: Hw,
            children: ww("general:back")
          })
        }), (0, Ww.jsxs)("div", {
          className: "FriendsFeedPageBody",
          children: [(0, Ww.jsx)("h1", {
            className: "FriendsFeedPageTitle FullyFancyText",
            children: ww("friendsFeed:title")
          }), "failed" === Aw && (0, Ww.jsxs)("div", {
            className: "FriendsFeedPageMessage",
            children: [(0, Ww.jsx)(Kw.b, {
              name: "face-dizzy"
            }), (0, Ww.jsx)("div", {
              children: ww("friendsFeed:loadFailed")
            }), (0, Ww.jsx)(Qw.g, {
              onClick: () => {
                lw()
              },
              children: ww("general:tryAgain")
            })]
          }), "waiting" === Aw && (0, Ww.jsx)("div", {
            className: "FriendsFeedPageMessage",
            children: (0, Ww.jsx)(tw.d, {})
          }), sw && sw.entries.length > 0 && (0, Ww.jsx)(aw, {
            feed: sw
          })]
        })]
      })
    }

    function aw(ww) {
      let {
        feed: Pw
      } = ww;
      const Uw = (0, Fw.useMemo)((() => (0, Zw.o)(Pw.entries)), [Pw]);
      return (0, Ww.jsx)(Fw.Suspense, {
        fallback: (0, Ww.jsx)(tw.d, {}),
        children: (0, Ww.jsx)(nw, {
          feed: Pw,
          entries: Uw,
          expanded: !0
        })
      })
    }
  },
  9522: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      d: () => uw,
      g: () => hw,
      j: () => jw,
      k: () => Qw,
      o: () => ew,
      s: () => ow
    });
    var Fw = Uw(9530),
      Dw = Uw(472);
    const uw = {
      published: "hammer",
      achievements: "trophy",
      played: "gamepad",
      streakMilestone: "fire",
      streakLost: "heart-crack"
    };

    function jw(ww, Pw, Uw, Fw) {
      switch (Pw.ffKind) {
        case "published": {
          const ww = Fw.customGamePath({
            schematicId: Pw.ffSchematicId,
            urlId: Pw.ffGameUrlId,
            name: Pw.ffGameName
          });
          return {
            key: "friendsFeed:published",
            values: {},
            game: {
              name: Pw.ffGameName,
              path: ww
            }
          }
        }
        case "achievements": {
          const ww = Pw.ffKeys.map(Fw.achievementTitle).find((ww => null !== ww));
          if (ww) {
            const Uw = Pw.ffCount - 1;
            return Uw > 0 ? {
              key: "friendsFeed:achievementAndMore",
              values: {
                achievement: ww,
                count: Uw
              },
              game: null
            } : {
              key: "friendsFeed:achievement",
              values: {
                achievement: ww
              },
              game: null
            }
          }
          return 1 === Pw.ffCount ? {
            key: "friendsFeed:achievementsOne",
            values: {},
            game: null
          } : {
            key: "friendsFeed:achievementsMany",
            values: {
              count: Pw.ffCount
            },
            game: null
          }
        }
        case "played": {
          const Uw = Pw.ffPlayed;
          let uw;
          var Dw;
          if ("ffGame" in Uw) uw = null !== (Dw = Fw.bloxdGame(Uw.ffGame)) && void 0 !== Dw ? Dw : {
            name: ww("friendsFeed:aGame"),
            path: null
          };
          else uw = null === Uw.ffGameName || null === Uw.ffSchematicId ? {
            name: ww("friendsFeed:aWorld"),
            path: null
          } : {
            name: Uw.ffGameName,
            path: Fw.customGamePath({
              schematicId: Uw.ffSchematicId,
              urlId: Uw.ffGameUrlId,
              name: Uw.ffGameName
            })
          };
          return null === Pw.ffMinutes ? {
            key: "friendsFeed:played",
            values: {},
            game: uw
          } : {
            key: "friendsFeed:playedFor",
            values: {
              time: Fw.formatMinutes(Pw.ffMinutes)
            },
            game: uw
          }
        }
        case "streakMilestone":
          return {
            key: "friendsFeed:streakMilestone", values: {
              count: Pw.ffDays
            }, game: null
          };
        case "streakLost":
          return {
            key: Uw ? "friendsFeed:streakLostYou" : "friendsFeed:streakLost", values: {
              count: Pw.ffDays
            }, game: null
          }
      }
    }
    const pw = "\0";

    function ow(ww, Pw) {
      return ww(Pw.key, {
        ...Pw.values,
        player: `${pw}player${pw}`,
        game: `${pw}game${pw}`,
        more: `${pw}more${pw}`
      }).split(pw).map(((ww, Pw) => Pw % 2 === 1 ? {
        ffSlot: ww
      } : {
        ffText: ww
      })).filter((ww => !("ffText" in ww) || "" !== ww.ffText))
    }

    function Lw(ww) {
      const Pw = new Date(ww);
      return Pw.setHours(0, 0, 0, 0), Pw.getTime()
    }

    function Kw(ww) {
      switch (ww.ffKind) {
        case "played": {
          const Pw = ww.ffPlayed;
          if (!("ffGame" in Pw) && null === Pw.ffSchematicId) return null;
          const Uw = "ffGame" in Pw ? `g${Pw.ffGame}` : `c${Pw.ffSchematicId}`;
          return `${ww.ffPlayer}|played|${Uw}|${Lw(ww.ffAt)}`
        }
        case "achievements":
          return `${ww.ffPlayer}|achievements|${Lw(ww.ffAt)}`;
        default:
          return null
      }
    }

    function tw(ww, Pw) {
      if ("played" === ww.ffKind && "played" === Pw.ffKind) {
        const Uw = null === ww.ffMinutes || null === Pw.ffMinutes ? null : ww.ffMinutes + Pw.ffMinutes;
        return {
          ...ww,
          ffAt: Math.max(ww.ffAt, Pw.ffAt),
          ffMinutes: Uw
        }
      }
      if ("achievements" === ww.ffKind && "achievements" === Pw.ffKind) {
        const Uw = Array.from(new Set([...ww.ffKeys, ...Pw.ffKeys])).slice(0, Fw.e);
        return {
          ...ww,
          ffAt: Math.max(ww.ffAt, Pw.ffAt),
          ffKeys: Uw,
          ffCount: ww.ffCount + Pw.ffCount
        }
      }
      return ww
    }

    function ew(ww) {
      const Pw = [],
        Uw = new Map;
      for (const Fw of function(ww) {
          return ww.map((ww => {
            if ("streakMilestone" !== ww.ffKind && "streakLost" !== ww.ffKind || ww.ffAt % Dw.f !== Dw.f - 1) return ww;
            const Pw = new Date(ww.ffAt),
              Uw = new Date(Pw.getUTCFullYear(), Pw.getUTCMonth(), Pw.getUTCDate(), 12).getTime();
            return {
              ...ww,
              ffAt: Math.min(ww.ffAt, Uw)
            }
          })).sort(((ww, Pw) => Pw.ffAt - ww.ffAt))
        }(ww)) {
        const ww = Kw(Fw),
          Dw = null === ww ? void 0 : Uw.get(ww);
        void 0 === Dw ? (null !== ww && Uw.set(ww, Pw.length), Pw.push(Fw)) : Pw[Dw] = tw(Pw[Dw], Fw)
      }
      return Pw
    }

    function Qw(ww) {
      const Pw = [];
      for (const Uw of ww) {
        const ww = Lw(Uw.ffAt),
          Fw = Pw[Pw.length - 1];
        (null === Fw || void 0 === Fw ? void 0 : Fw.dayStart) === ww ? Fw.entries.push(Uw) : Pw.push({
          dayStart: ww,
          entries: [Uw]
        })
      }
      return Pw
    }

    function hw(ww, Pw, Uw, Fw) {
      const Dw = Lw(Fw);
      if (Uw >= Dw) return ww("friendsFeed:today");
      const uw = new Date(Dw);
      return uw.setDate(uw.getDate() - 1), Uw >= uw.getTime() ? ww("friendsFeed:yesterday") : new Date(Uw).toLocaleDateString(Pw, {
        weekday: "short",
        month: "short",
        day: "numeric"
      })
    }
  },
  9538: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      d: () => jw,
      f: () => pw,
      g: () => Lw
    });
    var Fw = Uw(76),
      Dw = Uw(1998),
      uw = Uw(9545);

    function jw() {
      return Uw.e(178).then((() => Uw(43605)))
    }
    const pw = "own";

    function ow(ww, Pw, Uw) {
      return Dw.e.setFriendsFeedPrivacy(ww, Pw, Uw)
    }

    function Lw(ww, Pw) {
      var Uw;
      const [Lw, Kw] = (0, Fw.useState)(null), [tw, ew] = (0, Fw.useState)(null), Qw = (0, Fw.useRef)({
        userContext: ww,
        target: Pw
      });
      Qw.current = {
        userContext: ww,
        target: Pw
      };
      const hw = (0, Fw.useRef)(0),
        Ew = (0, Fw.useCallback)(((ww, Pw) => {
          const Uw = () => Qw.current.userContext === ww && Qw.current.target === Pw;
          if (!Uw()) return Promise.resolve(!1);
          const Fw = ++hw.current;
          return ew(null), Dw.e.getFriendsFeed(ww, Pw === pw ? null : Pw).then((Dw => {
            if (Fw !== hw.current || !Uw()) return !1;
            const uw = null === Dw.ffEntries ? null : {
              entries: Dw.ffEntries,
              players: Dw.ffPlayers,
              isOwn: Pw === pw,
              viewerName: ww.getPlayerName(),
              fetchedAt: Date.now()
            };
            return Kw({
              userContext: ww,
              target: Pw,
              feed: uw,
              privacy: Dw.ffPrivacy
            }), ew(null), !0
          }), (Dw => (console.error("Failed to get the friends feed", Dw), Fw === hw.current && Uw() && ew({
            userContext: ww,
            target: Pw
          }), !1)))
        }), []),
        Zw = (0, Fw.useCallback)((() => {
          hw.current++
        }), []),
        gw = (0, Fw.useCallback)((() => null === Pw ? Promise.resolve(!1) : Ew(ww, Pw)), [ww, Pw, Ew]),
        {
          picks: Ww,
          setPick: nw
        } = (0, uw.e)(ww, Pw, ow, gw, "Failed to set friends feed privacy");
      (0, Fw.useEffect)((() => {
        if (null !== Pw) return jw(), Ew(ww, Pw), Zw
      }), [ww, Pw, Ew, Zw]);
      const sw = (null === Lw || void 0 === Lw ? void 0 : Lw.target) === Pw && Lw.userContext === ww ? Lw : null,
        aw = (0, Fw.useMemo)((() => null !== sw && void 0 !== sw && sw.privacy ? {
          ...sw.privacy,
          ...Ww
        } : null), [sw, Ww]);
      let Aw = "waiting";
      return sw ? Aw = "answered" : (null === tw || void 0 === tw ? void 0 : tw.target) === Pw && tw.userContext === ww && (Aw = "failed"), {
        feed: null !== (Uw = null === sw || void 0 === sw ? void 0 : sw.feed) && void 0 !== Uw ? Uw : null,
        privacy: aw,
        answer: Aw,
        setPrivacy: nw,
        refetch: gw
      }
    }
  },
  9545: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      e: () => jw
    });
    var Fw = Uw(76),
      Dw = Uw(1813);

    function uw(ww, Pw, Uw) {
      const Fw = {
        ...ww
      };
      return Fw[Pw] = Uw, Fw
    }

    function jw(ww, Pw, Uw, jw, pw) {
      const [ow, Lw] = (0, Fw.useState)(null), [Kw, tw] = (0, Fw.useState)(Pw);
      Kw !== Pw && (tw(Pw), Lw(null));
      const ew = (0, Fw.useRef)({}),
        Qw = (0, Fw.useRef)(0),
        hw = (0, Fw.useRef)(null),
        Ew = (0, Fw.useRef)({}),
        Zw = (0, Fw.useRef)(!0);
      (0, Fw.useEffect)((() => (Zw.current = !0, () => {
        Zw.current = !1
      })), []);
      const gw = (0, Fw.useCallback)(((ww, Pw, Uw) => {
          Lw((Fw => {
            const Dw = (null === Fw || void 0 === Fw ? void 0 : Fw.userContext) === ww ? Fw.bySection : {};
            return {
              userContext: ww,
              bySection: uw(Dw, Pw, Uw)
            }
          }))
        }), []),
        Ww = (0, Fw.useCallback)(((Pw, Fw) => {
          var ow;
          const Lw = ++Qw.current;
          ew.current[Pw] = Lw, gw(ww, Pw, Fw);
          const Kw = () => ew.current[Pw] === Lw;
          Ew.current[Pw] = (null !== (ow = Ew.current[Pw]) && void 0 !== ow ? ow : Promise.resolve()).then((() => Uw(ww, Pw, Fw))).then((() => {
            var Uw;
            const Dw = (null === (Uw = hw.current) || void 0 === Uw ? void 0 : Uw.userContext) === ww ? hw.current.bySection : {};
            hw.current = {
              userContext: ww,
              bySection: uw(Dw, Pw, Fw)
            }, Kw() && jw(Pw)
          }), (Uw => {
            if (console.error(pw, Pw, Uw), Kw()) {
              if (Zw.current) {
                gw(ww, Pw, (() => {
                  var Uw;
                  return (null === (Uw = hw.current) || void 0 === Uw ? void 0 : Uw.userContext) === ww ? hw.current.bySection[Pw] : void 0
                })());
                const Fw = null === Uw || void 0 === Uw ? void 0 : Uw.errorMessageForUser;
                Dw.NotificationProvider.showAlertPopup({
                  title: null !== Fw && void 0 !== Fw ? Fw : "general:error",
                  confirmText: "general:ok"
                })
              }
              jw(Pw).then((Uw => {
                Uw && Zw.current && Kw() && gw(ww, Pw, void 0)
              }))
            }
          }))
        }), [ww, Uw, jw, pw, gw]);
      return {
        picks: (0, Fw.useMemo)((() => {
          const Pw = {},
            Uw = (null === ow || void 0 === ow ? void 0 : ow.userContext) === ww ? ow.bySection : {};
          for (const ww of Object.keys(Uw)) {
            const Fw = Uw[ww];
            void 0 !== Fw && (Pw[ww] = Fw)
          }
          return Pw
        }), [ow, ww]),
        setPick: Ww
      }
    }
  },
  9530: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      e: () => Fw,
      h: () => Dw,
      k: () => uw
    });
    const Fw = 3,
      Dw = ["gameAndTime", "gameOnly", "hidden"],
      uw = ["shown", "hidden"]
  },
  9498: ww => {
    ww.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAQ0lEQVR4nGOws7P7D8Kmpqb/NTU1wTQymwGbAhANwwzIOmAYxQRkCXNzczBGtgrFBGQFKFZgsxtuAi67YY5HMQGbAgCIxWSBYHJzHAAAAABJRU5ErkJggg=="
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);