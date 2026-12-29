export const id = 187;
export const ids = [187];
export const modules = {
  44552: (kk, ek, Ck) => {
    Ck.r(ek), Ck.d(ek, {
      FeedRowAchievements: () => Zk,
      FriendsFeedList: () => Lk,
      default: () => Mk
    });
    var Xk = Ck(62),
      Sk = Ck(1363),
      Tk = Ck.n(Sk),
      wk = Ck(156),
      ik = Ck(753),
      Gk = Ck(4988),
      Vk = Ck(2106),
      Yk = Ck(1510),
      dk = Ck(5780),
      uk = Ck(1579),
      Kk = Ck(4689),
      Qk = Ck(3129),
      Jk = Ck(2079),
      Pk = Ck(1917),
      xk = Ck(1411),
      ck = Ck(10891),
      Ak = Ck(3272);
    var yk = Ck(8315),
      Uk = Ck(1402);
    const Rk = 5,
      lk = 10,
      pk = (0, Gk.d)() ? () => Promise.all([Ck.e(319), Ck.e(318)]).then((() => Ck(56156))) : null;

    function nk(kk, ek) {
      return "achievements" === kk.ffKind && ek ? kk.ffKeys.filter((kk => null !== ek.getFriendsFeedAchievementTitle(kk))) : []
    }

    function fk(kk) {
      let {
        entry: ek,
        achievements: Ck,
        listed: Xk
      } = kk;
      const Sk = Xk ? void 0 : nk(ek, Ck)[0],
        Tk = void 0 !== Sk && !0 === (null === Ck || void 0 === Ck ? void 0 : Ck.hasFriendsFeedAchievementIcon(Sk)) ? Sk : void 0;
      if (void 0 !== Tk && Ck) return (0, Uk.jsx)("span", {
        className: "PlayerProfileFriendsFeedRowKind PlayerProfileFriendsFeedRowAchievement",
        children: (0, Uk.jsx)(Ck.FriendsFeedAchievementIcon, {
          achievementKey: Tk
        })
      });
      const wk = "played" === ek.ffKind && null !== ek.ffMinutes ? "stopwatch" : ck.f[ek.ffKind];
      return (0, Uk.jsx)("span", {
        className: `PlayerProfileFriendsFeedRowKind PlayerProfileFriendsFeedRowKind-${ek.ffKind}`,
        children: (0, Uk.jsx)(Pk.c, {
          name: wk
        })
      })
    }

    function Zk(kk) {
      let {
        entry: ek,
        achievements: Ck,
        beyondNamed: Sk
      } = kk;
      const {
        t: Tk
      } = (0, Yk.D)(), [wk, ik] = (0, Xk.useState)(!1), Gk = (0, Xk.useRef)(null), Vk = nk(ek, Ck);
      if ((0, Xk.useEffect)((() => {
          var kk;
          wk && (null === (kk = Gk.current) || void 0 === kk || kk.focus())
        }), [wk]), "achievements" !== ek.ffKind || !Ck || 0 === Vk.length) return null;
      if (1 === Vk.length) return (0, Uk.jsx)("div", {
        className: "PlayerProfileFriendsFeedRowAchievementSingle",
        children: Ck.getFriendsFeedAchievementDescription(Vk[0])
      });
      const dk = Sk ? Vk.slice(1) : Vk,
        uk = Vk.length - dk.length,
        Kk = Sk ? 1 / 0 : ck.b,
        {
          listed: Qk,
          more: Jk,
          canOpen: xk
        } = (0, ck.p)(dk, ek.ffCount - uk, wk, Kk);
      return (0, Uk.jsxs)("ul", {
        className: "PlayerProfileFriendsFeedRowAchievements",
        children: [Qk.map(((kk, ek) => {
          const Xk = wk && ek === Kk;
          return (0, Uk.jsxs)("li", {
            ref: Xk ? Gk : void 0,
            tabIndex: Xk ? -1 : void 0,
            className: "PlayerProfileFriendsFeedRowAchievementItem",
            children: [Ck.hasFriendsFeedAchievementIcon(kk) ? (0, Uk.jsx)(Ck.FriendsFeedAchievementIcon, {
              achievementKey: kk
            }) : (0, Uk.jsx)("span", {
              className: "PlayerProfileFriendsFeedRowKind PlayerProfileFriendsFeedRowKind-achievements",
              children: (0, Uk.jsx)(Pk.c, {
                name: ck.f.achievements
              })
            }), (0, Uk.jsxs)("span", {
              className: "PlayerProfileFriendsFeedRowAchievementText",
              children: [(0, Uk.jsx)("span", {
                className: "PlayerProfileFriendsFeedRowAchievementTitle",
                children: Ck.getFriendsFeedAchievementTitle(kk)
              }), (0, Uk.jsx)("span", {
                className: "PlayerProfileFriendsFeedRowAchievementDescription",
                children: Ck.getFriendsFeedAchievementDescription(kk)
              })]
            })]
          }, kk)
        })), Jk > 0 && (0, Uk.jsx)("li", {
          className: "PlayerProfileFriendsFeedRowAchievementMore",
          children: xk ? (0, Uk.jsx)("button", {
            type: "button",
            className: "PlayerProfileFriendsFeedRowAchievementMoreButton",
            onClick: () => {
              ik(!0)
            },
            children: Tk("friendsFeed:andMore", {
              count: Jk
            })
          }) : Tk("friendsFeed:andMore", {
            count: Jk
          })
        })]
      })
    }
    const ak = (0, Xk.memo)((function(kk) {
      let {
        entry: ek,
        player: Ck,
        isYou: Sk,
        names: Tk,
        nowMs: ik,
        achievements: Gk,
        expanded: Vk
      } = kk;
      const {
        t: dk,
        selectedLanguage: uk
      } = (0, Yk.D)(), Kk = nk(ek, Gk).length, Qk = Vk && Kk >= 2, [Jk, Pk] = (0, Xk.useState)(!1), xk = !Qk && Kk >= 2, Ak = (0, ck.m)(dk, ek, Sk, Qk ? function(kk) {
        return {
          ...kk,
          achievementTitle: () => null
        }
      }(Tk) : Tk), yk = "homePage:profileTimeAgo", Rk = "streakMilestone" === ek.ffKind || "streakLost" === ek.ffKind ? null : dk(yk, {
        time: (0, wk.X)((0, Yk.r)(uk.code, yk), ek.ffAt, ik)
      });
      return (0, Uk.jsxs)("li", {
        className: "PlayerProfileFriendsFeedRow",
        children: [(0, Uk.jsx)(qk, {
          player: Ck,
          isYou: Sk
        }), (0, Uk.jsx)(fk, {
          entry: ek,
          achievements: Gk,
          listed: Qk
        }), (0, Uk.jsx)("span", {
          className: "PlayerProfileFriendsFeedRowText",
          children: (0, ck.w)(dk, Ak).map(((kk, ek) => {
            if ("ffText" in kk) return (0, Uk.jsx)("span", {
              children: kk.ffText
            }, ek);
            if ("ffGame" in kk) return (0, Uk.jsx)(rk, {
              game: kk.ffGame
            }, ek);
            if ("more" === kk.ffSlot) {
              const kk = dk("friendsFeed:achievementMore", {
                count: Ak.values.count
              });
              return xk ? (0, Uk.jsx)("button", {
                type: "button",
                className: "PlayerProfileFriendsFeedAchievementMore",
                "aria-expanded": Jk,
                onClick: () => {
                  Pk((kk => !kk))
                },
                children: kk
              }, ek) : (0, Uk.jsx)("span", {
                children: kk
              }, ek)
            }
            return "player" === kk.ffSlot ? (0, Uk.jsx)(bk, {
              player: Ck,
              isYou: Sk
            }, ek) : (0, Uk.jsx)(rk, {
              game: Ak.game
            }, ek)
          }))
        }), null !== Rk && (0, Uk.jsx)("span", {
          className: "PlayerProfileFriendsFeedRowTime",
          children: Rk
        }), (Vk || xk && Jk) && (0, Uk.jsx)(Zk, {
          entry: ek,
          achievements: Gk,
          beyondNamed: !Vk
        })]
      })
    }));

    function qk(kk) {
      var ek;
      let {
        player: Ck,
        isYou: Xk
      } = kk;
      const Sk = (0, Uk.jsx)(Kk.e, {
        cosmetics: null !== (ek = null === Ck || void 0 === Ck ? void 0 : Ck.ffCosmetics) && void 0 !== ek ? ek : {}
      });
      return Xk || !Ck ? (0, Uk.jsx)("span", {
        className: "PlayerProfileFriendsFeedRowHead",
        children: Sk
      }) : (0, Uk.jsx)(Jk.LinkPreserveSearch, {
        className: "PlayerProfileFriendsFeedRowHead",
        to: (0, ik.h)({
          urlId: Ck.ffUrlId,
          name: Ck.ffName
        }),
        tabIndex: -1,
        "aria-hidden": !0,
        children: Sk
      })
    }

    function bk(kk) {
      let {
        player: ek,
        isYou: Ck
      } = kk;
      const {
        t: Xk
      } = (0, Yk.D)();
      return Ck || !ek ? (0, Uk.jsx)("span", {
        className: "PlayerProfileFriendsFeedName",
        children: Ck ? Xk("friendsFeed:you") : "?"
      }) : (0, Uk.jsx)(Jk.LinkPreserveSearch, {
        className: "PlayerProfileFriendsFeedName PlayerProfileFriendsFeedLink",
        to: (0, ik.h)({
          urlId: ek.ffUrlId,
          name: ek.ffName
        }),
        children: ek.ffName
      })
    }

    function rk(kk) {
      let {
        game: ek
      } = kk;
      return ek ? null === ek.path ? (0, Uk.jsx)("span", {
        className: "PlayerProfileFriendsFeedGame",
        children: ek.name
      }) : (0, Uk.jsx)(Jk.LinkPreserveSearch, {
        className: "PlayerProfileFriendsFeedGame PlayerProfileFriendsFeedLink",
        to: ek.path,
        children: ek.name
      }) : null
    }

    function Mk(kk) {
      let {
        feed: ek
      } = kk;
      return 0 === ek.entries.length ? null : (0, Uk.jsx)(jk, {
        feed: ek
      })
    }

    function jk(kk) {
      let {
        feed: ek
      } = kk;
      const {
        t: Ck
      } = (0, Yk.D)(), [Sk, Tk] = (0, Xk.useState)(Rk), wk = (0, Xk.useMemo)((() => (0, ck.s)(ek.entries)), [ek]), ik = Sk >= wk.length;
      return (0, Uk.jsxs)("section", {
        className: "PlayerProfileFriendsFeed",
        children: [(0, Uk.jsx)("h2", {
          className: "PlayerProfileSectionTitle SmallTextBold",
          children: Ck(ek.isOwn ? "friendsFeed:title" : "friendsFeed:friendTitle")
        }), (0, Uk.jsx)(Lk, {
          feed: ek,
          entries: wk.slice(0, ek.isOwn ? Rk : Sk),
          expanded: !1
        }), wk.length > Rk && (ek.isOwn ? (0, Uk.jsx)(Jk.LinkPreserveSearch, {
          className: "PlayerProfileFriendsFeedSeeAll",
          to: yk.b,
          children: Ck("friendsFeed:seeAll")
        }) : (0, Uk.jsx)(Qk.d, {
          className: "PlayerProfileFriendsFeedMore",
          onClick: () => {
            Tk((kk => ik ? Rk : kk + lk))
          },
          children: Ck(ik ? "homePage:seeLess" : "homePage:seeMore")
        }))]
      })
    }

    function Lk(kk) {
      let {
        feed: ek,
        entries: Ck,
        expanded: Sk
      } = kk;
      const {
        t: wk,
        selectedLanguage: ik
      } = (0, Yk.D)(), Gk = function() {
        const [kk, ek] = (0, Xk.useState)(null);
        return (0, Xk.useEffect)((() => {
          let kk = !1;
          return null === pk || void 0 === pk || pk().then((Ck => {
            kk || ek(Ck)
          })).catch((kk => {
            console.error("Failed to load achievement titles", kk)
          })), () => {
            kk = !0
          }
        }), []), kk
      }(), Kk = ek.fetchedAt, Qk = (0, Xk.useMemo)((() => ({
        bloxdGame: kk => function(kk, ek) {
          const Ck = (0, Ak.q)(ek),
            Xk = (0, Ak.c)(kk, Ck);
          return null === Xk ? null : {
            name: Xk,
            path: "classic_worlds" === Ck ? null : (0, Vk.r)(Ck)
          }
        }(wk, kk),
        customGamePath: Vk.l,
        achievementTitle: kk => {
          var ek;
          return null !== (ek = null === Gk || void 0 === Gk ? void 0 : Gk.getFriendsFeedAchievementTitle(kk)) && void 0 !== ek ? ek : null
        },
        formatMinutes: dk.e
      })), [ik.code, Gk]), Jk = ek.viewerName.toLowerCase(), Pk = (0, ck.r)(Ck), yk = (0, Yk.r)(ik.code, "friendsFeed:today"), Rk = (0, xk.s)();
      return (0, Uk.jsx)(uk.e, {
        level: 2,
        surface: "panel",
        className: Tk()("PlayerProfileFriendsFeedList", {
          PlayerProfileFriendsFeedListPortrait: Rk
        }),
        children: Pk.map((kk => (0, Uk.jsxs)("div", {
          className: "PlayerProfileFriendsFeedDay",
          children: [(0, Uk.jsx)("div", {
            className: "PlayerProfileFriendsFeedDayLabel SmallTextLight",
            children: (0, ck.j)(wk, yk, kk.dayStart, Kk)
          }), (0, Uk.jsx)("ul", {
            className: "PlayerProfileFriendsFeedRows",
            children: kk.entries.map(((kk, Ck) => {
              const Xk = ek.players[kk.ffPlayer];
              return (0, Uk.jsx)(ak, {
                entry: kk,
                player: Xk,
                isYou: (null === Xk || void 0 === Xk ? void 0 : Xk.ffName.toLowerCase()) === Jk,
                names: Qk,
                nowMs: Kk,
                achievements: Gk,
                expanded: Sk
              }, `${kk.ffKind}|${kk.ffPlayer}|${kk.ffAt}|${Ck}`)
            }))
          })]
        }, kk.dayStart)))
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
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);