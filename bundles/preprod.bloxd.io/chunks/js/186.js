export const id = 186;
export const ids = [186];
export const modules = {
  10886: (kk, ek, Ck) => {
    Ck.r(ek), Ck.d(ek, {
      default: () => rk
    });
    var Xk = Ck(1363),
      Sk = Ck.n(Xk),
      Tk = Ck(7963),
      wk = Ck(62),
      ik = Ck(2092),
      Gk = Ck(2756),
      Vk = Ck(1369),
      Yk = Ck(7969),
      dk = Ck(1510),
      uk = Ck(1917),
      Kk = Ck(2019),
      Qk = Ck(2079),
      Jk = Ck(2007),
      Pk = Ck(7735),
      xk = Ck(8035),
      ck = Ck(1414),
      Ak = Ck(1596),
      yk = Ck(1579),
      Uk = Ck(3075),
      Rk = Ck(10891),
      lk = Ck(2384),
      pk = Ck(1402);
    const nk = {
        played: "friendsFeed:filterPlayed",
        achievements: "friendsFeed:filterAchievements",
        published: "friendsFeed:filterPublished",
        streakMilestone: "friendsFeed:filterStreakMilestone",
        streakLost: "friendsFeed:filterStreakLost"
      },
      fk = Object.keys(nk);

    function Zk(kk) {
      let {
        hidden: ek,
        setHidden: Ck
      } = kk;
      const {
        t: Xk
      } = (0, dk.D)(), [Tk, ik] = (0, wk.useState)(!1), Gk = (0, wk.useRef)(null), Vk = (0, wk.useRef)(null), Yk = (0, wk.useCallback)((() => {
        ik(!1)
      }), []);
      (0, Uk.e)(Gk, Yk), (0, Ak.n)("popup", Vk, Yk, Tk), (0, wk.useEffect)((() => {
        if (!Tk) return;
        const kk = kk => {
          "Escape" === kk.key && (kk.stopPropagation(), Yk())
        };
        return window.addEventListener("keydown", kk, !0), () => {
          window.removeEventListener("keydown", kk, !0)
        }
      }), [Tk, Yk]);
      return (0, pk.jsxs)("div", {
        ref: Gk,
        className: "FriendsFeedFilter",
        onClick: kk => {
          kk.target === kk.currentTarget && ((0, lk.m)(), ik(!Tk))
        },
        children: [(0, pk.jsxs)(Jk.d, {
          className: "FriendsFeedFilterButton",
          ariaExpanded: Tk,
          onClick: () => {
            ik(!Tk)
          },
          children: [Xk("friendsFeed:filter"), (0, pk.jsx)(uk.c, {
            name: Tk ? "caret-up" : "caret-down",
            className: "FriendsFeedFilterCaret"
          })]
        }), Tk && (0, pk.jsx)(yk.e, {
          level: 3,
          surface: "raised",
          ref: Vk,
          className: "FriendsFeedFilterMenu",
          children: fk.map((kk => (0, pk.jsxs)("label", {
            className: "FriendsFeedFilterEntry",
            "data-pad-focusable": !0,
            children: [(0, pk.jsxs)("span", {
              className: Sk()("FriendsFeedFilterTick", !ek.has(kk) && "FriendsFeedFilterTickChecked"),
              children: [(0, pk.jsx)("input", {
                type: "checkbox",
                checked: !ek.has(kk),
                onChange: () => {
                  (kk => {
                    const Xk = new Set(ek);
                    Xk.has(kk) ? Xk.delete(kk) : Xk.add(kk), Ck(Xk)
                  })(kk)
                }
              }), (0, pk.jsx)(uk.c, {
                name: "check",
                className: "FriendsFeedFilterTickMark"
              })]
            }), (0, pk.jsx)("span", {
              className: `FriendsFeedFilterKind FriendsFeedFilterKind-${kk}`,
              children: (0, pk.jsx)(uk.c, {
                name: Rk.f[kk]
              })
            }), (0, pk.jsx)("span", {
              className: "FriendsFeedFilterName",
              children: Xk(nk[kk])
            })]
          }, kk)))
        })]
      })
    }
    var ak = Ck(10905);
    const qk = new Set,
      bk = (0, wk.lazy)((() => (0, ak.d)().then((kk => ({
        default: kk.FriendsFeedList
      })))));

    function rk() {
      const {
        t: kk
      } = (0, dk.D)(), ek = (0, Qk.useNavigatePreserveSearch)(), Ck = (0, ik.x)(), {
        userContext: Xk,
        isUserContextUpdating: Ak
      } = (0, ck.b)(), {
        feed: yk,
        answer: Uk,
        refetch: Rk
      } = (0, ak.g)(Xk, Ak ? null : ak.e), [lk, nk] = (0, wk.useState)(qk);
      (0, wk.useEffect)((() => {
        Gk.gameBridge.send("leaveGame", {
          reloadPath: null
        }), Vk.g.close({
          gameState: "landingPage"
        })
      }), [Ck.key]);
      const fk = (0, xk.f)(),
        bk = (0, xk.j)(fk);
      (0, Pk.c)(bk);
      const rk = "answered" === Uk && (null === yk || 0 === yk.entries.length);
      return (0, wk.useEffect)((() => {
        rk && ek(fk, {
          replace: !0
        })
      }), [rk, ek, fk]), (0, pk.jsxs)("div", {
        className: Sk()("FriendsFeedPage", (0, Tk.o)()),
        children: [(0, pk.jsx)("div", {
          className: "FriendsFeedPageBackground",
          children: (0, pk.jsx)("div", {
            className: "FriendsFeedPageBackgroundTexture",
            style: {
              backgroundImage: `url(${Yk})`
            }
          })
        }), (0, pk.jsx)("div", {
          className: "FriendsFeedPageHeader",
          children: (0, pk.jsx)(Jk.b, {
            onClick: bk,
            children: kk("general:back")
          })
        }), (0, pk.jsxs)("div", {
          className: "FriendsFeedPageBody",
          children: [(0, pk.jsxs)("div", {
            className: "FriendsFeedPageTitleRow",
            children: [(0, pk.jsx)("h1", {
              className: "FriendsFeedPageTitle FullyFancyText",
              children: kk("friendsFeed:title")
            }), yk && yk.entries.length > 0 && (0, pk.jsx)(Zk, {
              hidden: lk,
              setHidden: nk
            })]
          }), "failed" === Uk && (0, pk.jsxs)("div", {
            className: "FriendsFeedPageMessage",
            children: [(0, pk.jsx)(uk.c, {
              name: "face-dizzy"
            }), (0, pk.jsx)("div", {
              children: kk("friendsFeed:loadFailed")
            }), (0, pk.jsx)(Jk.d, {
              onClick: () => {
                Rk()
              },
              children: kk("general:tryAgain")
            })]
          }), "waiting" === Uk && (0, pk.jsx)("div", {
            className: "FriendsFeedPageMessage",
            children: (0, pk.jsx)(Kk.b, {})
          }), yk && yk.entries.length > 0 && (0, pk.jsx)(Mk, {
            feed: yk,
            hiddenKinds: lk
          })]
        })]
      })
    }

    function Mk(kk) {
      let {
        feed: ek,
        hiddenKinds: Ck
      } = kk;
      const {
        t: Xk
      } = (0, dk.D)(), Sk = (0, wk.useMemo)((() => (0, Rk.s)(ek.entries)), [ek]), Tk = (0, wk.useMemo)((() => Sk.filter((kk => !Ck.has(kk.ffKind)))), [Sk, Ck]);
      return 0 === Tk.length ? (0, pk.jsx)("div", {
        className: "FriendsFeedPageFilteredEmpty",
        children: Xk("friendsFeed:filteredEmpty")
      }) : (0, pk.jsx)(wk.Suspense, {
        fallback: (0, pk.jsx)(Kk.b, {}),
        children: (0, pk.jsx)(bk, {
          feed: ek,
          entries: Tk,
          expanded: !0
        })
      })
    }
  },
  10891: (kk, ek, Ck) => {
    Ck.d(ek, {
      b: () => wk,
      f: () => Tk,
      j: () => yk,
      m: () => Gk,
      p: () => ik,
      r: () => Ak,
      s: () => ck,
      w: () => uk
    });
    var Xk = Ck(10900),
      Sk = Ck(156);
    const Tk = {
        published: "hammer",
        achievements: "trophy",
        played: "gamepad",
        streakMilestone: "fire",
        streakLost: "heart-crack"
      },
      wk = 3;

    function ik(kk, ek, Ck, Xk) {
      const Sk = Ck ? kk : kk.slice(0, Xk);
      return {
        listed: Sk,
        more: Math.max(0, ek - Sk.length),
        canOpen: Sk.length < kk.length
      }
    }

    function Gk(kk, ek, Ck, Xk) {
      switch (ek.ffKind) {
        case "published": {
          const kk = Xk.customGamePath({
            schematicId: ek.ffSchematicId,
            urlId: ek.ffGameUrlId,
            name: ek.ffGameName
          });
          return {
            key: "friendsFeed:published",
            values: {},
            game: {
              name: ek.ffGameName,
              path: kk
            }
          }
        }
        case "achievements": {
          const kk = ek.ffKeys.map(Xk.achievementTitle).find((kk => null !== kk));
          if (kk) {
            const Ck = ek.ffCount - 1;
            return Ck > 0 ? {
              key: "friendsFeed:achievementAndMore",
              values: {
                achievement: kk,
                count: Ck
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
          return 1 === ek.ffCount ? {
            key: "friendsFeed:achievementsOne",
            values: {},
            game: null
          } : {
            key: "friendsFeed:achievementsMany",
            values: {
              count: ek.ffCount
            },
            game: null
          }
        }
        case "played": {
          var Sk;
          const Ck = function(kk) {
            const ek = [];
            for (const Ck of kk) {
              const kk = null === Ck.game.path ? ek.find((kk => null === kk.game.path && kk.game.name === Ck.game.name)) : void 0;
              kk ? kk.minutes = null === kk.minutes || null === Ck.minutes ? null : kk.minutes + Ck.minutes : ek.push({
                ...Ck
              })
            }
            return ek.sort(((kk, ek) => {
              var Ck, Xk;
              return (null !== (Ck = ek.minutes) && void 0 !== Ck ? Ck : -1) - (null !== (Xk = kk.minutes) && void 0 !== Xk ? Xk : -1)
            }))
          }((null !== (Sk = ek.ffPlays) && void 0 !== Sk ? Sk : [ek]).map((ek => ({
            game: Vk(kk, ek, Xk),
            minutes: ek.ffMinutes
          }))));
          if (Ck.length >= 2) {
            const kk = Ck.map((kk => {
              let {
                game: ek,
                minutes: Ck
              } = kk;
              return {
                game: ek,
                time: null === Ck ? null : Xk.formatMinutes(Ck)
              }
            }));
            return {
              key: "friendsFeed:playedGames",
              values: {},
              game: null,
              games: kk
            }
          }
          const {
            game: Tk,
            minutes: wk
          } = Ck[0];
          return null === wk ? {
            key: "friendsFeed:played",
            values: {},
            game: Tk
          } : {
            key: "friendsFeed:playedFor",
            values: {
              time: Xk.formatMinutes(wk)
            },
            game: Tk
          }
        }
        case "streakMilestone":
          return {
            key: "friendsFeed:streakMilestone", values: {
              count: ek.ffDays
            }, game: null
          };
        case "streakLost":
          return {
            key: Ck ? "friendsFeed:streakLostYou" : "friendsFeed:streakLost", values: {
              count: ek.ffDays
            }, game: null
          }
      }
    }

    function Vk(kk, ek, Ck) {
      const Xk = ek.ffPlayed;
      var Sk;
      return "ffGame" in Xk ? null !== (Sk = Ck.bloxdGame(Xk.ffGame)) && void 0 !== Sk ? Sk : {
        name: kk("friendsFeed:aGame"),
        path: null
      } : null === Xk.ffGameName || null === Xk.ffSchematicId ? {
        name: kk("friendsFeed:aWorld"),
        path: null
      } : {
        name: Xk.ffGameName,
        path: Ck.customGamePath({
          schematicId: Xk.ffSchematicId,
          urlId: Xk.ffGameUrlId,
          name: Xk.ffGameName
        })
      }
    }
    const Yk = "\0";

    function dk(kk) {
      return kk.split(Yk).map(((kk, ek) => ek % 2 === 1 ? {
        ffSlotName: kk
      } : {
        ffText: kk
      }))
    }

    function uk(kk, ek) {
      return dk(kk(ek.key, {
        ...ek.values,
        player: `${Yk}player${Yk}`,
        game: `${Yk}game${Yk}`,
        games: `${Yk}games${Yk}`,
        more: `${Yk}more${Yk}`
      })).flatMap((Ck => {
        return "ffText" in Ck ? [Ck] : "games" === Ck.ffSlotName ? function(kk, ek) {
          return ek.flatMap(((ek, Ck) => {
            const Xk = 0 === Ck ? [] : [{
              ffText: kk("friendsFeed:listSeparator")
            }];
            if (null === ek.time) return [...Xk, {
              ffGame: ek.game
            }];
            const Sk = dk(kk("friendsFeed:gameFor", {
              game: `${Yk}game${Yk}`,
              time: ek.time
            })).map((kk => "ffText" in kk ? kk : {
              ffGame: ek.game
            }));
            return [...Xk, ...Sk]
          }))
        }(kk, null !== (Xk = ek.games) && void 0 !== Xk ? Xk : []) : [{
          ffSlot: Ck.ffSlotName
        }];
        var Xk
      })).filter((kk => !("ffText" in kk) || "" !== kk.ffText))
    }

    function Kk(kk) {
      const ek = new Date(kk);
      return ek.setHours(0, 0, 0, 0), ek.getTime()
    }

    function Qk(kk) {
      const ek = kk.ffPlayed;
      return "ffGame" in ek || null !== ek.ffSchematicId ? "ffGame" in ek ? `g${ek.ffGame}` : `c${ek.ffSchematicId}` : null
    }

    function Jk(kk) {
      switch (kk.ffKind) {
        case "played":
          return `${kk.ffPlayer}|played|${Kk(kk.ffAt)}`;
        case "achievements":
          return `${kk.ffPlayer}|achievements|${Kk(kk.ffAt)}`;
        default:
          return null
      }
    }

    function Pk(kk, ek) {
      var Ck, Xk;
      return (null !== (Ck = ek.ffMinutes) && void 0 !== Ck ? Ck : -1) - (null !== (Xk = kk.ffMinutes) && void 0 !== Xk ? Xk : -1) || ek.ffAt - kk.ffAt
    }

    function xk(kk, ek) {
      if ("played" === kk.ffKind && "played" === ek.ffKind) {
        const {
          ffPlays: Ck,
          ...Xk
        } = kk, Sk = function(kk, ek) {
          const Ck = Qk(ek),
            Xk = null === Ck ? -1 : kk.findIndex((kk => Qk(kk) === Ck));
          if (-1 === Xk) return [...kk, ek];
          const Sk = kk[Xk],
            Tk = null === Sk.ffMinutes || null === ek.ffMinutes ? null : Sk.ffMinutes + ek.ffMinutes;
          return kk.map(((kk, Ck) => Ck === Xk ? {
            ...Sk,
            ffAt: Math.max(Sk.ffAt, ek.ffAt),
            ffMinutes: Tk
          } : kk))
        }(null !== Ck && void 0 !== Ck ? Ck : [Xk], ek), Tk = Math.max(kk.ffAt, ek.ffAt);
        if (1 === Sk.length) return {
          ...Sk[0],
          ffAt: Tk
        };
        const wk = [...Sk].sort(Pk);
        return {
          ...wk[0],
          ffAt: Tk,
          ffPlays: wk
        }
      }
      if ("achievements" === kk.ffKind && "achievements" === ek.ffKind) {
        const Ck = Array.from(new Set([...kk.ffKeys, ...ek.ffKeys])).slice(0, Xk.e);
        return {
          ...kk,
          ffAt: Math.max(kk.ffAt, ek.ffAt),
          ffKeys: Ck,
          ffCount: kk.ffCount + ek.ffCount
        }
      }
      return kk
    }

    function ck(kk) {
      const ek = [],
        Ck = new Map;
      for (const Xk of function(kk) {
          return kk.map((kk => {
            if ("streakMilestone" !== kk.ffKind && "streakLost" !== kk.ffKind || kk.ffAt % Sk.f !== Sk.f - 1) return kk;
            const ek = new Date(kk.ffAt),
              Ck = new Date(ek.getUTCFullYear(), ek.getUTCMonth(), ek.getUTCDate(), 12).getTime();
            return {
              ...kk,
              ffAt: Math.min(kk.ffAt, Ck)
            }
          })).sort(((kk, ek) => ek.ffAt - kk.ffAt))
        }(kk)) {
        const kk = Jk(Xk),
          Sk = null === kk ? void 0 : Ck.get(kk);
        void 0 === Sk ? (null !== kk && Ck.set(kk, ek.length), ek.push(Xk)) : ek[Sk] = xk(ek[Sk], Xk)
      }
      return ek
    }

    function Ak(kk) {
      const ek = [];
      for (const Ck of kk) {
        const kk = Kk(Ck.ffAt),
          Xk = ek[ek.length - 1];
        (null === Xk || void 0 === Xk ? void 0 : Xk.dayStart) === kk ? Xk.entries.push(Ck) : ek.push({
          dayStart: kk,
          entries: [Ck]
        })
      }
      return ek
    }

    function yk(kk, ek, Ck, Xk) {
      const Sk = Kk(Xk);
      if (Ck >= Sk) return kk("friendsFeed:today");
      const Tk = new Date(Sk);
      return Tk.setDate(Tk.getDate() - 1), Ck >= Tk.getTime() ? kk("friendsFeed:yesterday") : new Date(Ck).toLocaleDateString(ek, {
        weekday: "short",
        month: "short",
        day: "numeric"
      })
    }
  },
  10905: (kk, ek, Ck) => {
    Ck.d(ek, {
      d: () => wk,
      e: () => ik,
      g: () => Vk
    });
    var Xk = Ck(62),
      Sk = Ck(2058),
      Tk = Ck(10908);

    function wk() {
      return Ck.e(187).then((() => Ck(44552)))
    }
    const ik = "own";

    function Gk(kk, ek, Ck) {
      return Sk.c.setFriendsFeedPrivacy(kk, ek, Ck)
    }

    function Vk(kk, ek) {
      var Ck;
      const [Vk, Yk] = (0, Xk.useState)(null), [dk, uk] = (0, Xk.useState)(null), Kk = (0, Xk.useRef)({
        userContext: kk,
        target: ek
      });
      Kk.current = {
        userContext: kk,
        target: ek
      };
      const Qk = (0, Xk.useRef)(0),
        Jk = (0, Xk.useCallback)(((kk, ek) => {
          const Ck = () => Kk.current.userContext === kk && Kk.current.target === ek;
          if (!Ck()) return Promise.resolve(!1);
          const Xk = ++Qk.current;
          return uk(null), Sk.c.getFriendsFeed(kk, ek === ik ? null : ek).then((Sk => {
            if (Xk !== Qk.current || !Ck()) return !1;
            const Tk = null === Sk.ffEntries ? null : {
              entries: Sk.ffEntries,
              players: Sk.ffPlayers,
              isOwn: ek === ik,
              viewerName: kk.getPlayerName(),
              fetchedAt: Date.now()
            };
            return Yk({
              userContext: kk,
              target: ek,
              feed: Tk,
              privacy: Sk.ffPrivacy
            }), uk(null), !0
          }), (Sk => (console.error("Failed to get the friends feed", Sk), Xk === Qk.current && Ck() && uk({
            userContext: kk,
            target: ek
          }), !1)))
        }), []),
        Pk = (0, Xk.useCallback)((() => {
          Qk.current++
        }), []),
        xk = (0, Xk.useCallback)((() => null === ek ? Promise.resolve(!1) : Jk(kk, ek)), [kk, ek, Jk]),
        {
          picks: ck,
          setPick: Ak
        } = (0, Tk.e)(kk, ek, Gk, xk, "Failed to set friends feed privacy");
      (0, Xk.useEffect)((() => {
        if (null !== ek) return wk(), Jk(kk, ek), Pk
      }), [kk, ek, Jk, Pk]);
      const yk = (null === Vk || void 0 === Vk ? void 0 : Vk.target) === ek && Vk.userContext === kk ? Vk : null,
        Uk = (0, Xk.useMemo)((() => null !== yk && void 0 !== yk && yk.privacy ? {
          ...yk.privacy,
          ...ck
        } : null), [yk, ck]);
      let Rk = "waiting";
      return yk ? Rk = "answered" : (null === dk || void 0 === dk ? void 0 : dk.target) === ek && dk.userContext === kk && (Rk = "failed"), {
        feed: null !== (Ck = null === yk || void 0 === yk ? void 0 : yk.feed) && void 0 !== Ck ? Ck : null,
        privacy: Uk,
        answer: Rk,
        setPrivacy: Ak,
        refetch: xk
      }
    }
  },
  10908: (kk, ek, Ck) => {
    Ck.d(ek, {
      e: () => wk
    });
    var Xk = Ck(62),
      Sk = Ck(1874);

    function Tk(kk, ek, Ck) {
      const Xk = {
        ...kk
      };
      return Xk[ek] = Ck, Xk
    }

    function wk(kk, ek, Ck, wk, ik) {
      const [Gk, Vk] = (0, Xk.useState)(null), [Yk, dk] = (0, Xk.useState)(ek);
      Yk !== ek && (dk(ek), Vk(null));
      const uk = (0, Xk.useRef)({}),
        Kk = (0, Xk.useRef)(0),
        Qk = (0, Xk.useRef)(null),
        Jk = (0, Xk.useRef)({}),
        Pk = (0, Xk.useRef)(!0);
      (0, Xk.useEffect)((() => (Pk.current = !0, () => {
        Pk.current = !1
      })), []);
      const xk = (0, Xk.useCallback)(((kk, ek, Ck) => {
          Vk((Xk => {
            const Sk = (null === Xk || void 0 === Xk ? void 0 : Xk.userContext) === kk ? Xk.bySection : {};
            return {
              userContext: kk,
              bySection: Tk(Sk, ek, Ck)
            }
          }))
        }), []),
        ck = (0, Xk.useCallback)(((ek, Xk) => {
          var Gk;
          const Vk = ++Kk.current;
          uk.current[ek] = Vk, xk(kk, ek, Xk);
          const Yk = () => uk.current[ek] === Vk;
          Jk.current[ek] = (null !== (Gk = Jk.current[ek]) && void 0 !== Gk ? Gk : Promise.resolve()).then((() => Ck(kk, ek, Xk))).then((() => {
            var Ck;
            const Sk = (null === (Ck = Qk.current) || void 0 === Ck ? void 0 : Ck.userContext) === kk ? Qk.current.bySection : {};
            Qk.current = {
              userContext: kk,
              bySection: Tk(Sk, ek, Xk)
            }, Yk() && wk(ek)
          }), (Ck => {
            if (console.error(ik, ek, Ck), Yk()) {
              if (Pk.current) {
                xk(kk, ek, (() => {
                  var Ck;
                  return (null === (Ck = Qk.current) || void 0 === Ck ? void 0 : Ck.userContext) === kk ? Qk.current.bySection[ek] : void 0
                })());
                const Xk = null === Ck || void 0 === Ck ? void 0 : Ck.errorMessageForUser;
                Sk.NotificationProvider.showAlertPopup({
                  title: null !== Xk && void 0 !== Xk ? Xk : "general:error",
                  confirmText: "general:ok"
                })
              }
              wk(ek).then((Ck => {
                Ck && Pk.current && Yk() && xk(kk, ek, void 0)
              }))
            }
          }))
        }), [kk, Ck, wk, ik, xk]);
      return {
        picks: (0, Xk.useMemo)((() => {
          const ek = {},
            Ck = (null === Gk || void 0 === Gk ? void 0 : Gk.userContext) === kk ? Gk.bySection : {};
          for (const kk of Object.keys(Ck)) {
            const Xk = Ck[kk];
            void 0 !== Xk && (ek[kk] = Xk)
          }
          return ek
        }), [Gk, kk]),
        setPick: ck
      }
    }
  },
  10900: (kk, ek, Ck) => {
    Ck.d(ek, {
      e: () => Xk,
      f: () => Sk,
      j: () => Tk
    });
    const Xk = 50,
      Sk = ["gameAndTime", "gameOnly", "hidden"],
      Tk = ["shown", "hidden"]
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);