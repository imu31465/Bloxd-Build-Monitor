export const id = 185;
export const ids = [185];
export const modules = {
  10110: (ee, Pe, Ne) => {
    Ne.r(Pe), Ne.d(Pe, {
      default: () => Ve
    });
    var Me = Ne(64),
      qe = Ne(2034),
      ye = Ne(783),
      Ye = Ne(2640),
      te = Ne(1381),
      le = Ne(9998),
      se = Ne(1535),
      Qe = Ne(1874),
      xe = Ne(1982),
      Re = Ne(2028),
      Le = Ne(1974),
      me = Ne(7061),
      he = Ne(1458),
      ue = Ne(10115),
      He = Ne(10129),
      Xe = Ne(1411);
    const de = (0, Me.lazy)((() => (0, He.b)().then((ee => ({
      default: ee.FriendsFeedList
    })))));

    function Ve() {
      const {
        t: ee
      } = (0, se.D)(), Pe = (0, Re.useNavigatePreserveSearch)(), Ne = (0, qe.s)(), {
        userContext: ue,
        isUserContextUpdating: de
      } = (0, he.d)(), {
        feed: Ve,
        answer: Se,
        refetch: Ze
      } = (0, He.j)(ue, de ? null : He.f);
      (0, Me.useEffect)((() => {
        Ye.gameBridge.send("leaveGame", {
          reloadPath: null
        }), te.h.close({
          gameState: "landingPage"
        })
      }), [Ne.key]);
      const je = (0, ye.j)({
          name: ue.getPlayerName()
        }),
        Ke = () => {
          const ee = (0, Re.getPreviousLocation)();
          de ? (0, Re.navigateToHomePage)() : null === ee || ee.startsWith("/play") ? Pe(je) : Pe(-1)
        };
      (0, me.c)(Ke);
      const ze = "answered" === Se && (null === Ve || 0 === Ve.entries.length);
      return (0, Me.useEffect)((() => {
        ze && Pe(je, {
          replace: !0
        })
      }), [ze, Pe, je]), (0, Xe.jsxs)("div", {
        className: "FriendsFeedPage",
        children: [(0, Xe.jsx)("div", {
          className: "FriendsFeedPageBackground",
          children: (0, Xe.jsx)("div", {
            className: "FriendsFeedPageBackgroundTexture",
            style: {
              backgroundImage: `url(${le})`
            }
          })
        }), (0, Xe.jsx)("div", {
          className: "FriendsFeedPageHeader",
          children: (0, Xe.jsx)(Le.d, {
            onClick: Ke,
            children: ee("general:back")
          })
        }), (0, Xe.jsxs)("div", {
          className: "FriendsFeedPageBody",
          children: [(0, Xe.jsx)("h1", {
            className: "FriendsFeedPageTitle FullyFancyText",
            children: ee("friendsFeed:title")
          }), "failed" === Se && (0, Xe.jsxs)("div", {
            className: "FriendsFeedPageMessage",
            children: [(0, Xe.jsx)(Qe.b, {
              name: "face-dizzy"
            }), (0, Xe.jsx)("div", {
              children: ee("friendsFeed:loadFailed")
            }), (0, Xe.jsx)(Le.e, {
              onClick: () => {
                Ze()
              },
              children: ee("general:tryAgain")
            })]
          }), "waiting" === Se && (0, Xe.jsx)("div", {
            className: "FriendsFeedPageMessage",
            children: (0, Xe.jsx)(xe.b, {})
          }), Ve && Ve.entries.length > 0 && (0, Xe.jsx)(Fe, {
            feed: Ve
          })]
        })]
      })
    }

    function Fe(ee) {
      let {
        feed: Pe
      } = ee;
      const Ne = (0, Me.useMemo)((() => (0, ue.k)(Pe.entries)), [Pe]);
      return (0, Xe.jsx)(Me.Suspense, {
        fallback: (0, Xe.jsx)(xe.b, {}),
        children: (0, Xe.jsx)(de, {
          feed: Pe,
          entries: Ne,
          expanded: !0
        })
      })
    }
  },
  10115: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      e: () => ye,
      f: () => me,
      h: () => Ye,
      j: () => Le,
      k: () => Re,
      m: () => le
    });
    var Me = Ne(10120),
      qe = Ne(459);
    const ye = {
      published: "hammer",
      achievements: "trophy",
      played: "gamepad",
      streakMilestone: "fire",
      streakLost: "heart-crack"
    };

    function Ye(ee, Pe, Ne, Me) {
      switch (Pe.ffKind) {
        case "published": {
          const ee = Me.customGamePath({
            schematicId: Pe.ffSchematicId,
            urlId: Pe.ffGameUrlId,
            name: Pe.ffGameName
          });
          return {
            key: "friendsFeed:published",
            values: {},
            game: {
              name: Pe.ffGameName,
              path: ee
            }
          }
        }
        case "achievements": {
          const ee = Pe.ffKeys.map(Me.achievementTitle).find((ee => null !== ee));
          if (ee) {
            const Ne = Pe.ffCount - 1;
            return Ne > 0 ? {
              key: "friendsFeed:achievementAndMore",
              values: {
                achievement: ee,
                count: Ne
              },
              game: null
            } : {
              key: "friendsFeed:achievement",
              values: {
                achievement: ee
              },
              game: null
            }
          }
          return 1 === Pe.ffCount ? {
            key: "friendsFeed:achievementsOne",
            values: {},
            game: null
          } : {
            key: "friendsFeed:achievementsMany",
            values: {
              count: Pe.ffCount
            },
            game: null
          }
        }
        case "played": {
          const Ne = Pe.ffPlayed;
          let ye;
          var qe;
          if ("ffGame" in Ne) ye = null !== (qe = Me.bloxdGame(Ne.ffGame)) && void 0 !== qe ? qe : {
            name: ee("friendsFeed:aGame"),
            path: null
          };
          else ye = null === Ne.ffGameName || null === Ne.ffSchematicId ? {
            name: ee("friendsFeed:aWorld"),
            path: null
          } : {
            name: Ne.ffGameName,
            path: Me.customGamePath({
              schematicId: Ne.ffSchematicId,
              urlId: Ne.ffGameUrlId,
              name: Ne.ffGameName
            })
          };
          return null === Pe.ffMinutes ? {
            key: "friendsFeed:played",
            values: {},
            game: ye
          } : {
            key: "friendsFeed:playedFor",
            values: {
              time: Me.formatMinutes(Pe.ffMinutes)
            },
            game: ye
          }
        }
        case "streakMilestone":
          return {
            key: "friendsFeed:streakMilestone", values: {
              count: Pe.ffDays
            }, game: null
          };
        case "streakLost":
          return {
            key: Ne ? "friendsFeed:streakLostYou" : "friendsFeed:streakLost", values: {
              count: Pe.ffDays
            }, game: null
          }
      }
    }
    const te = "\0";

    function le(ee, Pe) {
      return ee(Pe.key, {
        ...Pe.values,
        player: `${te}player${te}`,
        game: `${te}game${te}`,
        more: `${te}more${te}`
      }).split(te).map(((ee, Pe) => Pe % 2 === 1 ? {
        ffSlot: ee
      } : {
        ffText: ee
      })).filter((ee => !("ffText" in ee) || "" !== ee.ffText))
    }

    function se(ee) {
      const Pe = new Date(ee);
      return Pe.setHours(0, 0, 0, 0), Pe.getTime()
    }

    function Qe(ee) {
      switch (ee.ffKind) {
        case "played": {
          const Pe = ee.ffPlayed;
          if (!("ffGame" in Pe) && null === Pe.ffSchematicId) return null;
          const Ne = "ffGame" in Pe ? `g${Pe.ffGame}` : `c${Pe.ffSchematicId}`;
          return `${ee.ffPlayer}|played|${Ne}|${se(ee.ffAt)}`
        }
        case "achievements":
          return `${ee.ffPlayer}|achievements|${se(ee.ffAt)}`;
        default:
          return null
      }
    }

    function xe(ee, Pe) {
      if ("played" === ee.ffKind && "played" === Pe.ffKind) {
        const Ne = null === ee.ffMinutes || null === Pe.ffMinutes ? null : ee.ffMinutes + Pe.ffMinutes;
        return {
          ...ee,
          ffAt: Math.max(ee.ffAt, Pe.ffAt),
          ffMinutes: Ne
        }
      }
      if ("achievements" === ee.ffKind && "achievements" === Pe.ffKind) {
        const Ne = Array.from(new Set([...ee.ffKeys, ...Pe.ffKeys])).slice(0, Me.e);
        return {
          ...ee,
          ffAt: Math.max(ee.ffAt, Pe.ffAt),
          ffKeys: Ne,
          ffCount: ee.ffCount + Pe.ffCount
        }
      }
      return ee
    }

    function Re(ee) {
      const Pe = [],
        Ne = new Map;
      for (const Me of function(ee) {
          return ee.map((ee => {
            if ("streakMilestone" !== ee.ffKind && "streakLost" !== ee.ffKind || ee.ffAt % qe.i !== qe.i - 1) return ee;
            const Pe = new Date(ee.ffAt),
              Ne = new Date(Pe.getUTCFullYear(), Pe.getUTCMonth(), Pe.getUTCDate(), 12).getTime();
            return {
              ...ee,
              ffAt: Math.min(ee.ffAt, Ne)
            }
          })).sort(((ee, Pe) => Pe.ffAt - ee.ffAt))
        }(ee)) {
        const ee = Qe(Me),
          qe = null === ee ? void 0 : Ne.get(ee);
        void 0 === qe ? (null !== ee && Ne.set(ee, Pe.length), Pe.push(Me)) : Pe[qe] = xe(Pe[qe], Me)
      }
      return Pe
    }

    function Le(ee) {
      const Pe = [];
      for (const Ne of ee) {
        const ee = se(Ne.ffAt),
          Me = Pe[Pe.length - 1];
        (null === Me || void 0 === Me ? void 0 : Me.dayStart) === ee ? Me.entries.push(Ne) : Pe.push({
          dayStart: ee,
          entries: [Ne]
        })
      }
      return Pe
    }

    function me(ee, Pe, Ne, Me) {
      const qe = se(Me);
      if (Ne >= qe) return ee("friendsFeed:today");
      const ye = new Date(qe);
      return ye.setDate(ye.getDate() - 1), Ne >= ye.getTime() ? ee("friendsFeed:yesterday") : new Date(Ne).toLocaleDateString(Pe, {
        weekday: "short",
        month: "short",
        day: "numeric"
      })
    }
  },
  10129: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      b: () => Ye,
      f: () => te,
      j: () => se
    });
    var Me = Ne(64),
      qe = Ne(2006),
      ye = Ne(10131);

    function Ye() {
      return Ne.e(188).then((() => Ne(43600)))
    }
    const te = "own";

    function le(ee, Pe, Ne) {
      return qe.c.setFriendsFeedPrivacy(ee, Pe, Ne)
    }

    function se(ee, Pe) {
      var Ne;
      const [se, Qe] = (0, Me.useState)(null), [xe, Re] = (0, Me.useState)(null), Le = (0, Me.useRef)({
        userContext: ee,
        target: Pe
      });
      Le.current = {
        userContext: ee,
        target: Pe
      };
      const me = (0, Me.useRef)(0),
        he = (0, Me.useCallback)(((ee, Pe) => {
          const Ne = () => Le.current.userContext === ee && Le.current.target === Pe;
          if (!Ne()) return Promise.resolve(!1);
          const Me = ++me.current;
          return Re(null), qe.c.getFriendsFeed(ee, Pe === te ? null : Pe).then((qe => {
            if (Me !== me.current || !Ne()) return !1;
            const ye = null === qe.ffEntries ? null : {
              entries: qe.ffEntries,
              players: qe.ffPlayers,
              isOwn: Pe === te,
              viewerName: ee.getPlayerName(),
              fetchedAt: Date.now()
            };
            return Qe({
              userContext: ee,
              target: Pe,
              feed: ye,
              privacy: qe.ffPrivacy
            }), Re(null), !0
          }), (qe => (console.error("Failed to get the friends feed", qe), Me === me.current && Ne() && Re({
            userContext: ee,
            target: Pe
          }), !1)))
        }), []),
        ue = (0, Me.useCallback)((() => {
          me.current++
        }), []),
        He = (0, Me.useCallback)((() => null === Pe ? Promise.resolve(!1) : he(ee, Pe)), [ee, Pe, he]),
        {
          picks: Xe,
          setPick: de
        } = (0, ye.e)(ee, Pe, le, He, "Failed to set friends feed privacy");
      (0, Me.useEffect)((() => {
        if (null !== Pe) return Ye(), he(ee, Pe), ue
      }), [ee, Pe, he, ue]);
      const Ve = (null === se || void 0 === se ? void 0 : se.target) === Pe && se.userContext === ee ? se : null,
        Fe = (0, Me.useMemo)((() => null !== Ve && void 0 !== Ve && Ve.privacy ? {
          ...Ve.privacy,
          ...Xe
        } : null), [Ve, Xe]);
      let Se = "waiting";
      return Ve ? Se = "answered" : (null === xe || void 0 === xe ? void 0 : xe.target) === Pe && xe.userContext === ee && (Se = "failed"), {
        feed: null !== (Ne = null === Ve || void 0 === Ve ? void 0 : Ve.feed) && void 0 !== Ne ? Ne : null,
        privacy: Fe,
        answer: Se,
        setPrivacy: de,
        refetch: He
      }
    }
  },
  10131: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      e: () => Ye
    });
    var Me = Ne(64),
      qe = Ne(1834);

    function ye(ee, Pe, Ne) {
      const Me = {
        ...ee
      };
      return Me[Pe] = Ne, Me
    }

    function Ye(ee, Pe, Ne, Ye, te) {
      const [le, se] = (0, Me.useState)(null), [Qe, xe] = (0, Me.useState)(Pe);
      Qe !== Pe && (xe(Pe), se(null));
      const Re = (0, Me.useRef)({}),
        Le = (0, Me.useRef)(0),
        me = (0, Me.useRef)(null),
        he = (0, Me.useRef)({}),
        ue = (0, Me.useRef)(!0);
      (0, Me.useEffect)((() => (ue.current = !0, () => {
        ue.current = !1
      })), []);
      const He = (0, Me.useCallback)(((ee, Pe, Ne) => {
          se((Me => {
            const qe = (null === Me || void 0 === Me ? void 0 : Me.userContext) === ee ? Me.bySection : {};
            return {
              userContext: ee,
              bySection: ye(qe, Pe, Ne)
            }
          }))
        }), []),
        Xe = (0, Me.useCallback)(((Pe, Me) => {
          var le;
          const se = ++Le.current;
          Re.current[Pe] = se, He(ee, Pe, Me);
          const Qe = () => Re.current[Pe] === se;
          he.current[Pe] = (null !== (le = he.current[Pe]) && void 0 !== le ? le : Promise.resolve()).then((() => Ne(ee, Pe, Me))).then((() => {
            var Ne;
            const qe = (null === (Ne = me.current) || void 0 === Ne ? void 0 : Ne.userContext) === ee ? me.current.bySection : {};
            me.current = {
              userContext: ee,
              bySection: ye(qe, Pe, Me)
            }, Qe() && Ye(Pe)
          }), (Ne => {
            if (console.error(te, Pe, Ne), Qe()) {
              if (ue.current) {
                He(ee, Pe, (() => {
                  var Ne;
                  return (null === (Ne = me.current) || void 0 === Ne ? void 0 : Ne.userContext) === ee ? me.current.bySection[Pe] : void 0
                })());
                const Me = null === Ne || void 0 === Ne ? void 0 : Ne.errorMessageForUser;
                qe.NotificationProvider.showAlertPopup({
                  title: null !== Me && void 0 !== Me ? Me : "general:error",
                  confirmText: "general:ok"
                })
              }
              Ye(Pe).then((Ne => {
                Ne && ue.current && Qe() && He(ee, Pe, void 0)
              }))
            }
          }))
        }), [ee, Ne, Ye, te, He]);
      return {
        picks: (0, Me.useMemo)((() => {
          const Pe = {},
            Ne = (null === le || void 0 === le ? void 0 : le.userContext) === ee ? le.bySection : {};
          for (const ee of Object.keys(Ne)) {
            const Me = Ne[ee];
            void 0 !== Me && (Pe[ee] = Me)
          }
          return Pe
        }), [le, ee]),
        setPick: Xe
      }
    }
  },
  10120: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      e: () => Me,
      h: () => qe,
      l: () => ye
    });
    const Me = 3,
      qe = ["gameAndTime", "gameOnly", "hidden"],
      ye = ["shown", "hidden"]
  },
  9998: ee => {
    ee.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAQ0lEQVR4nGOws7P7D8Kmpqb/NTU1wTQymwGbAhANwwzIOmAYxQRkCXNzczBGtgrFBGQFKFZgsxtuAi67YY5HMQGbAgCIxWSBYHJzHAAAAABJRU5ErkJggg=="
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);