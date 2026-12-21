export const id = 185;
export const ids = [185];
export const modules = {
  9998: (kk, Rk, jk) => {
    jk.r(Rk), jk.d(Rk, {
      default: () => dk
    });
    var rk = jk(76),
      Yk = jk(2044),
      Qk = jk(787),
      wk = jk(2604),
      Tk = jk(1386),
      ck = jk(9901),
      yk = jk(1528),
      Uk = jk(1867),
      Ak = jk(1982),
      Ck = jk(2034),
      Ek = jk(1970),
      Gk = jk(7022),
      Lk = jk(1454),
      Dk = jk(10007),
      bk = jk(10017),
      Bk = jk(1413);
    const Ik = (0, rk.lazy)((() => (0, bk.c)().then((kk => ({
      default: kk.FriendsFeedList
    })))));

    function dk() {
      const {
        t: kk
      } = (0, yk.D)(), Rk = (0, Ck.useNavigatePreserveSearch)(), jk = (0, Yk.v)(), {
        userContext: Dk,
        isUserContextUpdating: Ik
      } = (0, Lk.d)(), {
        feed: dk,
        answer: Sk,
        refetch: qk
      } = (0, bk.j)(Dk, Ik ? null : bk.f);
      (0, rk.useEffect)((() => {
        wk.gameBridge.send("leaveGame", {
          reloadPath: null
        }), Tk.g.close({
          gameState: "landingPage"
        })
      }), [jk.key]);
      const nk = (0, Qk.m)({
          name: Dk.getPlayerName()
        }),
        Kk = () => {
          const kk = (0, Ck.getPreviousLocation)();
          Ik ? (0, Ck.navigateToHomePage)() : null === kk || kk.startsWith("/play") ? Rk(nk) : Rk(-1)
        };
      (0, Gk.e)(Kk);
      const ak = "answered" === Sk && (null === dk || 0 === dk.entries.length);
      return (0, rk.useEffect)((() => {
        ak && Rk(nk, {
          replace: !0
        })
      }), [ak, Rk, nk]), (0, Bk.jsxs)("div", {
        className: "FriendsFeedPage",
        children: [(0, Bk.jsx)("div", {
          className: "FriendsFeedPageBackground",
          children: (0, Bk.jsx)("div", {
            className: "FriendsFeedPageBackgroundTexture",
            style: {
              backgroundImage: `url(${ck})`
            }
          })
        }), (0, Bk.jsx)("div", {
          className: "FriendsFeedPageHeader",
          children: (0, Bk.jsx)(Ek.c, {
            onClick: Kk,
            children: kk("general:back")
          })
        }), (0, Bk.jsxs)("div", {
          className: "FriendsFeedPageBody",
          children: [(0, Bk.jsx)("h1", {
            className: "FriendsFeedPageTitle FullyFancyText",
            children: kk("friendsFeed:title")
          }), "failed" === Sk && (0, Bk.jsxs)("div", {
            className: "FriendsFeedPageMessage",
            children: [(0, Bk.jsx)(Uk.e, {
              name: "face-dizzy"
            }), (0, Bk.jsx)("div", {
              children: kk("friendsFeed:loadFailed")
            }), (0, Bk.jsx)(Ek.d, {
              onClick: () => {
                qk()
              },
              children: kk("general:tryAgain")
            })]
          }), "waiting" === Sk && (0, Bk.jsx)("div", {
            className: "FriendsFeedPageMessage",
            children: (0, Bk.jsx)(Ak.c, {})
          }), dk && dk.entries.length > 0 && (0, Bk.jsx)(lk, {
            feed: dk
          })]
        })]
      })
    }

    function lk(kk) {
      let {
        feed: Rk
      } = kk;
      const jk = (0, rk.useMemo)((() => (0, Dk.o)(Rk.entries)), [Rk]);
      return (0, Bk.jsx)(rk.Suspense, {
        fallback: (0, Bk.jsx)(Ak.c, {}),
        children: (0, Bk.jsx)(Ik, {
          feed: Rk,
          entries: jk,
          expanded: !0
        })
      })
    }
  },
  10007: (kk, Rk, jk) => {
    jk.d(Rk, {
      b: () => Qk,
      f: () => Gk,
      g: () => wk,
      k: () => Ek,
      o: () => Ck,
      q: () => ck
    });
    var rk = jk(10013),
      Yk = jk(472);
    const Qk = {
      published: "hammer",
      achievements: "trophy",
      played: "gamepad",
      streakMilestone: "fire",
      streakLost: "heart-crack"
    };

    function wk(kk, Rk, jk, rk) {
      switch (Rk.ffKind) {
        case "published": {
          const kk = rk.customGamePath({
            schematicId: Rk.ffSchematicId,
            urlId: Rk.ffGameUrlId,
            name: Rk.ffGameName
          });
          return {
            key: "friendsFeed:published",
            values: {},
            game: {
              name: Rk.ffGameName,
              path: kk
            }
          }
        }
        case "achievements": {
          const kk = Rk.ffKeys.map(rk.achievementTitle).find((kk => null !== kk));
          if (kk) {
            const jk = Rk.ffCount - 1;
            return jk > 0 ? {
              key: "friendsFeed:achievementAndMore",
              values: {
                achievement: kk,
                count: jk
              },
              game: null
            } : {
              key: "friendsFeed:achievement",
              values: {
                achievement: kk
              },
              game: null
            }
          }
          return 1 === Rk.ffCount ? {
            key: "friendsFeed:achievementsOne",
            values: {},
            game: null
          } : {
            key: "friendsFeed:achievementsMany",
            values: {
              count: Rk.ffCount
            },
            game: null
          }
        }
        case "played": {
          const jk = Rk.ffPlayed;
          let Qk;
          var Yk;
          if ("ffGame" in jk) Qk = null !== (Yk = rk.bloxdGame(jk.ffGame)) && void 0 !== Yk ? Yk : {
            name: kk("friendsFeed:aGame"),
            path: null
          };
          else Qk = null === jk.ffGameName || null === jk.ffSchematicId ? {
            name: kk("friendsFeed:aWorld"),
            path: null
          } : {
            name: jk.ffGameName,
            path: rk.customGamePath({
              schematicId: jk.ffSchematicId,
              urlId: jk.ffGameUrlId,
              name: jk.ffGameName
            })
          };
          return null === Rk.ffMinutes ? {
            key: "friendsFeed:played",
            values: {},
            game: Qk
          } : {
            key: "friendsFeed:playedFor",
            values: {
              time: rk.formatMinutes(Rk.ffMinutes)
            },
            game: Qk
          }
        }
        case "streakMilestone":
          return {
            key: "friendsFeed:streakMilestone", values: {
              count: Rk.ffDays
            }, game: null
          };
        case "streakLost":
          return {
            key: jk ? "friendsFeed:streakLostYou" : "friendsFeed:streakLost", values: {
              count: Rk.ffDays
            }, game: null
          }
      }
    }
    const Tk = "\0";

    function ck(kk, Rk) {
      return kk(Rk.key, {
        ...Rk.values,
        player: `${Tk}player${Tk}`,
        game: `${Tk}game${Tk}`,
        more: `${Tk}more${Tk}`
      }).split(Tk).map(((kk, Rk) => Rk % 2 === 1 ? {
        ffSlot: kk
      } : {
        ffText: kk
      })).filter((kk => !("ffText" in kk) || "" !== kk.ffText))
    }

    function yk(kk) {
      const Rk = new Date(kk);
      return Rk.setHours(0, 0, 0, 0), Rk.getTime()
    }

    function Uk(kk) {
      switch (kk.ffKind) {
        case "played": {
          const Rk = kk.ffPlayed;
          if (!("ffGame" in Rk) && null === Rk.ffSchematicId) return null;
          const jk = "ffGame" in Rk ? `g${Rk.ffGame}` : `c${Rk.ffSchematicId}`;
          return `${kk.ffPlayer}|played|${jk}|${yk(kk.ffAt)}`
        }
        case "achievements":
          return `${kk.ffPlayer}|achievements|${yk(kk.ffAt)}`;
        default:
          return null
      }
    }

    function Ak(kk, Rk) {
      if ("played" === kk.ffKind && "played" === Rk.ffKind) {
        const jk = null === kk.ffMinutes || null === Rk.ffMinutes ? null : kk.ffMinutes + Rk.ffMinutes;
        return {
          ...kk,
          ffAt: Math.max(kk.ffAt, Rk.ffAt),
          ffMinutes: jk
        }
      }
      if ("achievements" === kk.ffKind && "achievements" === Rk.ffKind) {
        const jk = Array.from(new Set([...kk.ffKeys, ...Rk.ffKeys])).slice(0, rk.b);
        return {
          ...kk,
          ffAt: Math.max(kk.ffAt, Rk.ffAt),
          ffKeys: jk,
          ffCount: kk.ffCount + Rk.ffCount
        }
      }
      return kk
    }

    function Ck(kk) {
      const Rk = [],
        jk = new Map;
      for (const rk of function(kk) {
          return kk.map((kk => {
            if ("streakMilestone" !== kk.ffKind && "streakLost" !== kk.ffKind || kk.ffAt % Yk.m !== Yk.m - 1) return kk;
            const Rk = new Date(kk.ffAt),
              jk = new Date(Rk.getUTCFullYear(), Rk.getUTCMonth(), Rk.getUTCDate(), 12).getTime();
            return {
              ...kk,
              ffAt: Math.min(kk.ffAt, jk)
            }
          })).sort(((kk, Rk) => Rk.ffAt - kk.ffAt))
        }(kk)) {
        const kk = Uk(rk),
          Yk = null === kk ? void 0 : jk.get(kk);
        void 0 === Yk ? (null !== kk && jk.set(kk, Rk.length), Rk.push(rk)) : Rk[Yk] = Ak(Rk[Yk], rk)
      }
      return Rk
    }

    function Ek(kk) {
      const Rk = [];
      for (const jk of kk) {
        const kk = yk(jk.ffAt),
          rk = Rk[Rk.length - 1];
        (null === rk || void 0 === rk ? void 0 : rk.dayStart) === kk ? rk.entries.push(jk) : Rk.push({
          dayStart: kk,
          entries: [jk]
        })
      }
      return Rk
    }

    function Gk(kk, Rk, jk, rk) {
      const Yk = yk(rk);
      if (jk >= Yk) return kk("friendsFeed:today");
      const Qk = new Date(Yk);
      return Qk.setDate(Qk.getDate() - 1), jk >= Qk.getTime() ? kk("friendsFeed:yesterday") : new Date(jk).toLocaleDateString(Rk, {
        weekday: "short",
        month: "short",
        day: "numeric"
      })
    }
  },
  10017: (kk, Rk, jk) => {
    jk.d(Rk, {
      c: () => wk,
      f: () => Tk,
      j: () => yk
    });
    var rk = jk(76),
      Yk = jk(2015),
      Qk = jk(10023);

    function wk() {
      return jk.e(188).then((() => jk(43796)))
    }
    const Tk = "own";

    function ck(kk, Rk, jk) {
      return Yk.d.setFriendsFeedPrivacy(kk, Rk, jk)
    }

    function yk(kk, Rk) {
      var jk;
      const [yk, Uk] = (0, rk.useState)(null), [Ak, Ck] = (0, rk.useState)(null), Ek = (0, rk.useRef)({
        userContext: kk,
        target: Rk
      });
      Ek.current = {
        userContext: kk,
        target: Rk
      };
      const Gk = (0, rk.useRef)(0),
        Lk = (0, rk.useCallback)(((kk, Rk) => {
          const jk = () => Ek.current.userContext === kk && Ek.current.target === Rk;
          if (!jk()) return Promise.resolve(!1);
          const rk = ++Gk.current;
          return Ck(null), Yk.d.getFriendsFeed(kk, Rk === Tk ? null : Rk).then((Yk => {
            if (rk !== Gk.current || !jk()) return !1;
            const Qk = null === Yk.ffEntries ? null : {
              entries: Yk.ffEntries,
              players: Yk.ffPlayers,
              isOwn: Rk === Tk,
              viewerName: kk.getPlayerName(),
              fetchedAt: Date.now()
            };
            return Uk({
              userContext: kk,
              target: Rk,
              feed: Qk,
              privacy: Yk.ffPrivacy
            }), Ck(null), !0
          }), (Yk => (console.error("Failed to get the friends feed", Yk), rk === Gk.current && jk() && Ck({
            userContext: kk,
            target: Rk
          }), !1)))
        }), []),
        Dk = (0, rk.useCallback)((() => {
          Gk.current++
        }), []),
        bk = (0, rk.useCallback)((() => null === Rk ? Promise.resolve(!1) : Lk(kk, Rk)), [kk, Rk, Lk]),
        {
          picks: Bk,
          setPick: Ik
        } = (0, Qk.b)(kk, Rk, ck, bk, "Failed to set friends feed privacy");
      (0, rk.useEffect)((() => {
        if (null !== Rk) return wk(), Lk(kk, Rk), Dk
      }), [kk, Rk, Lk, Dk]);
      const dk = (null === yk || void 0 === yk ? void 0 : yk.target) === Rk && yk.userContext === kk ? yk : null,
        lk = (0, rk.useMemo)((() => null !== dk && void 0 !== dk && dk.privacy ? {
          ...dk.privacy,
          ...Bk
        } : null), [dk, Bk]);
      let Sk = "waiting";
      return dk ? Sk = "answered" : (null === Ak || void 0 === Ak ? void 0 : Ak.target) === Rk && Ak.userContext === kk && (Sk = "failed"), {
        feed: null !== (jk = null === dk || void 0 === dk ? void 0 : dk.feed) && void 0 !== jk ? jk : null,
        privacy: lk,
        answer: Sk,
        setPrivacy: Ik,
        refetch: bk
      }
    }
  },
  10023: (kk, Rk, jk) => {
    jk.d(Rk, {
      b: () => wk
    });
    var rk = jk(76),
      Yk = jk(1828);

    function Qk(kk, Rk, jk) {
      const rk = {
        ...kk
      };
      return rk[Rk] = jk, rk
    }

    function wk(kk, Rk, jk, wk, Tk) {
      const [ck, yk] = (0, rk.useState)(null), [Uk, Ak] = (0, rk.useState)(Rk);
      Uk !== Rk && (Ak(Rk), yk(null));
      const Ck = (0, rk.useRef)({}),
        Ek = (0, rk.useRef)(0),
        Gk = (0, rk.useRef)(null),
        Lk = (0, rk.useRef)({}),
        Dk = (0, rk.useRef)(!0);
      (0, rk.useEffect)((() => (Dk.current = !0, () => {
        Dk.current = !1
      })), []);
      const bk = (0, rk.useCallback)(((kk, Rk, jk) => {
          yk((rk => {
            const Yk = (null === rk || void 0 === rk ? void 0 : rk.userContext) === kk ? rk.bySection : {};
            return {
              userContext: kk,
              bySection: Qk(Yk, Rk, jk)
            }
          }))
        }), []),
        Bk = (0, rk.useCallback)(((Rk, rk) => {
          var ck;
          const yk = ++Ek.current;
          Ck.current[Rk] = yk, bk(kk, Rk, rk);
          const Uk = () => Ck.current[Rk] === yk;
          Lk.current[Rk] = (null !== (ck = Lk.current[Rk]) && void 0 !== ck ? ck : Promise.resolve()).then((() => jk(kk, Rk, rk))).then((() => {
            var jk;
            const Yk = (null === (jk = Gk.current) || void 0 === jk ? void 0 : jk.userContext) === kk ? Gk.current.bySection : {};
            Gk.current = {
              userContext: kk,
              bySection: Qk(Yk, Rk, rk)
            }, Uk() && wk(Rk)
          }), (jk => {
            if (console.error(Tk, Rk, jk), Uk()) {
              if (Dk.current) {
                bk(kk, Rk, (() => {
                  var jk;
                  return (null === (jk = Gk.current) || void 0 === jk ? void 0 : jk.userContext) === kk ? Gk.current.bySection[Rk] : void 0
                })());
                const rk = null === jk || void 0 === jk ? void 0 : jk.errorMessageForUser;
                Yk.NotificationProvider.showAlertPopup({
                  title: null !== rk && void 0 !== rk ? rk : "general:error",
                  confirmText: "general:ok"
                })
              }
              wk(Rk).then((jk => {
                jk && Dk.current && Uk() && bk(kk, Rk, void 0)
              }))
            }
          }))
        }), [kk, jk, wk, Tk, bk]);
      return {
        picks: (0, rk.useMemo)((() => {
          const Rk = {},
            jk = (null === ck || void 0 === ck ? void 0 : ck.userContext) === kk ? ck.bySection : {};
          for (const kk of Object.keys(jk)) {
            const rk = jk[kk];
            void 0 !== rk && (Rk[kk] = rk)
          }
          return Rk
        }), [ck, kk]),
        setPick: Bk
      }
    }
  },
  10013: (kk, Rk, jk) => {
    jk.d(Rk, {
      b: () => rk,
      f: () => Yk,
      h: () => Qk
    });
    const rk = 3,
      Yk = ["gameAndTime", "gameOnly", "hidden"],
      Qk = ["shown", "hidden"]
  },
  9901: kk => {
    kk.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAQ0lEQVR4nGOws7P7D8Kmpqb/NTU1wTQymwGbAhANwwzIOmAYxQRkCXNzczBGtgrFBGQFKFZgsxtuAi67YY5HMQGbAgCIxWSBYHJzHAAAAABJRU5ErkJggg=="
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);