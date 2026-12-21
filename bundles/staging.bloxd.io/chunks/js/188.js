export const id = 188;
export const ids = [188];
export const modules = {
  43796: (kk, Rk, jk) => {
    jk.r(Rk), jk.d(Rk, {
      FriendsFeedList: () => xk,
      default: () => tk
    });
    var rk = jk(76),
      Yk = jk(1383),
      Qk = jk.n(Yk),
      wk = jk(472),
      Tk = jk(787),
      ck = jk(4494),
      yk = jk(2069),
      Uk = jk(1528),
      Ak = jk(5110),
      Ck = jk(1606),
      Ek = jk(4260),
      Gk = jk(2978),
      Lk = jk(2034),
      Dk = jk(1867),
      bk = jk(1445),
      Bk = jk(10007),
      Ik = jk(3109);
    var dk = jk(7595),
      lk = jk(1413);
    const Sk = 5,
      qk = 10,
      nk = (0, ck.b)() ? () => Promise.all([jk.e(275), jk.e(274)]).then((() => jk(56284))) : null;

    function Kk(kk, Rk) {
      return "achievements" === kk.ffKind && Rk ? kk.ffKeys.filter((kk => null !== Rk.getFriendsFeedAchievementTitle(kk))) : []
    }

    function ak(kk) {
      let {
        entry: Rk,
        achievements: jk,
        listed: rk
      } = kk;
      const Yk = rk ? void 0 : Kk(Rk, jk)[0],
        Qk = void 0 !== Yk && !0 === (null === jk || void 0 === jk ? void 0 : jk.hasFriendsFeedAchievementIcon(Yk)) ? Yk : void 0;
      if (void 0 !== Qk && jk) return (0, lk.jsx)("span", {
        className: "PlayerProfileFriendsFeedRowKind PlayerProfileFriendsFeedRowAchievement",
        children: (0, lk.jsx)(jk.FriendsFeedAchievementIcon, {
          achievementKey: Qk
        })
      });
      const wk = "played" === Rk.ffKind && null !== Rk.ffMinutes ? "stopwatch" : Bk.b[Rk.ffKind];
      return (0, lk.jsx)("span", {
        className: `PlayerProfileFriendsFeedRowKind PlayerProfileFriendsFeedRowKind-${Rk.ffKind}`,
        children: (0, lk.jsx)(Dk.e, {
          name: wk
        })
      })
    }

    function pk(kk) {
      let {
        entry: Rk,
        achievements: jk,
        beyondNamed: rk
      } = kk;
      const {
        t: Yk
      } = (0, Uk.D)(), Qk = Kk(Rk, jk);
      if ("achievements" !== Rk.ffKind || !jk || 0 === Qk.length) return null;
      if (1 === Qk.length) return (0, lk.jsx)("div", {
        className: "PlayerProfileFriendsFeedRowAchievementSingle",
        children: jk.getFriendsFeedAchievementDescription(Qk[0])
      });
      const wk = rk ? Qk.slice(1) : Qk,
        Tk = Rk.ffCount - Qk.length;
      return (0, lk.jsxs)("ul", {
        className: "PlayerProfileFriendsFeedRowAchievements",
        children: [wk.map((kk => (0, lk.jsxs)("li", {
          className: "PlayerProfileFriendsFeedRowAchievementItem",
          children: [jk.hasFriendsFeedAchievementIcon(kk) ? (0, lk.jsx)(jk.FriendsFeedAchievementIcon, {
            achievementKey: kk
          }) : (0, lk.jsx)("span", {
            className: "PlayerProfileFriendsFeedRowKind PlayerProfileFriendsFeedRowKind-achievements",
            children: (0, lk.jsx)(Dk.e, {
              name: Bk.b.achievements
            })
          }), (0, lk.jsxs)("span", {
            className: "PlayerProfileFriendsFeedRowAchievementText",
            children: [(0, lk.jsx)("span", {
              className: "PlayerProfileFriendsFeedRowAchievementTitle",
              children: jk.getFriendsFeedAchievementTitle(kk)
            }), (0, lk.jsx)("span", {
              className: "PlayerProfileFriendsFeedRowAchievementDescription",
              children: jk.getFriendsFeedAchievementDescription(kk)
            })]
          })]
        }, kk))), Tk > 0 && (0, lk.jsx)("li", {
          className: "PlayerProfileFriendsFeedRowAchievementMore",
          children: Yk("friendsFeed:andMore", {
            count: Tk
          })
        })]
      })
    }
    const zk = (0, rk.memo)((function(kk) {
      let {
        entry: Rk,
        player: jk,
        isYou: Yk,
        names: Qk,
        nowMs: Tk,
        achievements: ck,
        expanded: yk
      } = kk;
      const {
        t: Ak,
        selectedLanguage: Ck
      } = (0, Uk.D)(), Ek = Kk(Rk, ck).length, Gk = yk && Ek >= 2, [Lk, Dk] = (0, rk.useState)(!1), bk = !Gk && Ek >= 2, Ik = (0, Bk.g)(Ak, Rk, Yk, Gk ? function(kk) {
        return {
          ...kk,
          achievementTitle: () => null
        }
      }(Qk) : Qk), dk = "homePage:profileTimeAgo", Sk = "streakMilestone" === Rk.ffKind || "streakLost" === Rk.ffKind ? null : Ak(dk, {
        time: (0, wk.ab)((0, Uk.n)(Ck.code, dk), Rk.ffAt, Tk)
      });
      return (0, lk.jsxs)("li", {
        className: "PlayerProfileFriendsFeedRow",
        children: [(0, lk.jsx)(Fk, {
          player: jk,
          isYou: Yk
        }), (0, lk.jsx)(ak, {
          entry: Rk,
          achievements: ck,
          listed: Gk
        }), (0, lk.jsx)("span", {
          className: "PlayerProfileFriendsFeedRowText",
          children: (0, Bk.q)(Ak, Ik).map(((kk, Rk) => {
            if ("ffText" in kk) return (0, lk.jsx)("span", {
              children: kk.ffText
            }, Rk);
            if ("more" === kk.ffSlot) {
              const kk = Ak("friendsFeed:achievementMore", {
                count: Ik.values.count
              });
              return bk ? (0, lk.jsx)("button", {
                type: "button",
                className: "PlayerProfileFriendsFeedAchievementMore",
                "aria-expanded": Lk,
                onClick: () => {
                  Dk((kk => !kk))
                },
                children: kk
              }, Rk) : (0, lk.jsx)("span", {
                children: kk
              }, Rk)
            }
            return "player" === kk.ffSlot ? (0, lk.jsx)(Hk, {
              player: jk,
              isYou: Yk
            }, Rk) : (0, lk.jsx)(Zk, {
              game: Ik.game
            }, Rk)
          }))
        }), null !== Sk && (0, lk.jsx)("span", {
          className: "PlayerProfileFriendsFeedRowTime",
          children: Sk
        }), (yk || bk && Lk) && (0, lk.jsx)(pk, {
          entry: Rk,
          achievements: ck,
          beyondNamed: !yk
        })]
      })
    }));

    function Fk(kk) {
      var Rk;
      let {
        player: jk,
        isYou: rk
      } = kk;
      const Yk = (0, lk.jsx)(Ek.d, {
        cosmetics: null !== (Rk = null === jk || void 0 === jk ? void 0 : jk.ffCosmetics) && void 0 !== Rk ? Rk : {}
      });
      return rk || !jk ? (0, lk.jsx)("span", {
        className: "PlayerProfileFriendsFeedRowHead",
        children: Yk
      }) : (0, lk.jsx)(Lk.LinkPreserveSearch, {
        className: "PlayerProfileFriendsFeedRowHead",
        to: (0, Tk.m)({
          urlId: jk.ffUrlId,
          name: jk.ffName
        }),
        tabIndex: -1,
        "aria-hidden": !0,
        children: Yk
      })
    }

    function Hk(kk) {
      let {
        player: Rk,
        isYou: jk
      } = kk;
      const {
        t: rk
      } = (0, Uk.D)();
      return jk || !Rk ? (0, lk.jsx)("span", {
        className: "PlayerProfileFriendsFeedName",
        children: jk ? rk("friendsFeed:you") : "?"
      }) : (0, lk.jsx)(Lk.LinkPreserveSearch, {
        className: "PlayerProfileFriendsFeedName PlayerProfileFriendsFeedLink",
        to: (0, Tk.m)({
          urlId: Rk.ffUrlId,
          name: Rk.ffName
        }),
        children: Rk.ffName
      })
    }

    function Zk(kk) {
      let {
        game: Rk
      } = kk;
      return Rk ? null === Rk.path ? (0, lk.jsx)("span", {
        className: "PlayerProfileFriendsFeedGame",
        children: Rk.name
      }) : (0, lk.jsx)(Lk.LinkPreserveSearch, {
        className: "PlayerProfileFriendsFeedGame PlayerProfileFriendsFeedLink",
        to: Rk.path,
        children: Rk.name
      }) : null
    }

    function tk(kk) {
      let {
        feed: Rk
      } = kk;
      return 0 === Rk.entries.length ? null : (0, lk.jsx)(Xk, {
        feed: Rk
      })
    }

    function Xk(kk) {
      let {
        feed: Rk
      } = kk;
      const {
        t: jk
      } = (0, Uk.D)(), [Yk, Qk] = (0, rk.useState)(Sk), wk = (0, rk.useMemo)((() => (0, Bk.o)(Rk.entries)), [Rk]), Tk = Yk >= wk.length;
      return (0, lk.jsxs)("section", {
        className: "PlayerProfileFriendsFeed",
        children: [(0, lk.jsx)("h2", {
          className: "PlayerProfileSectionTitle SmallTextBold",
          children: jk(Rk.isOwn ? "friendsFeed:title" : "friendsFeed:friendTitle")
        }), (0, lk.jsx)(xk, {
          feed: Rk,
          entries: wk.slice(0, Rk.isOwn ? Sk : Yk),
          expanded: !1
        }), wk.length > Sk && (Rk.isOwn ? (0, lk.jsx)(Lk.LinkPreserveSearch, {
          className: "PlayerProfileFriendsFeedSeeAll",
          to: dk.e,
          children: jk("friendsFeed:seeAll")
        }) : (0, lk.jsx)(Gk.e, {
          className: "PlayerProfileFriendsFeedMore",
          onClick: () => {
            Qk((kk => Tk ? Sk : kk + qk))
          },
          children: jk(Tk ? "homePage:seeLess" : "homePage:seeMore")
        }))]
      })
    }

    function xk(kk) {
      let {
        feed: Rk,
        entries: jk,
        expanded: Yk
      } = kk;
      const {
        t: wk,
        selectedLanguage: Tk
      } = (0, Uk.D)(), ck = function() {
        const [kk, Rk] = (0, rk.useState)(null);
        return (0, rk.useEffect)((() => {
          let kk = !1;
          return null === nk || void 0 === nk || nk().then((jk => {
            kk || Rk(jk)
          })).catch((kk => {
            console.error("Failed to load achievement titles", kk)
          })), () => {
            kk = !0
          }
        }), []), kk
      }(), Ek = Rk.fetchedAt, Gk = (0, rk.useMemo)((() => ({
        bloxdGame: kk => function(kk, Rk) {
          const jk = (0, Ik.q)(Rk),
            rk = (0, Ik.d)(kk, jk);
          return null === rk ? null : {
            name: rk,
            path: "classic_worlds" === jk ? null : (0, yk.z)(jk)
          }
        }(wk, kk),
        customGamePath: yk.h,
        achievementTitle: kk => {
          var Rk;
          return null !== (Rk = null === ck || void 0 === ck ? void 0 : ck.getFriendsFeedAchievementTitle(kk)) && void 0 !== Rk ? Rk : null
        },
        formatMinutes: Ak.b
      })), [Tk.code, ck]), Lk = Rk.viewerName.toLowerCase(), Dk = (0, Bk.k)(jk), dk = (0, Uk.n)(Tk.code, "friendsFeed:today"), Sk = (0, bk.u)();
      return (0, lk.jsx)(Ck.b, {
        level: 2,
        surface: "panel",
        className: Qk()("PlayerProfileFriendsFeedList", {
          PlayerProfileFriendsFeedListPortrait: Sk
        }),
        children: Dk.map((kk => (0, lk.jsxs)("div", {
          className: "PlayerProfileFriendsFeedDay",
          children: [(0, lk.jsx)("div", {
            className: "PlayerProfileFriendsFeedDayLabel SmallTextLight",
            children: (0, Bk.f)(wk, dk, kk.dayStart, Ek)
          }), (0, lk.jsx)("ul", {
            className: "PlayerProfileFriendsFeedRows",
            children: kk.entries.map(((kk, jk) => {
              const rk = Rk.players[kk.ffPlayer];
              return (0, lk.jsx)(zk, {
                entry: kk,
                player: rk,
                isYou: (null === rk || void 0 === rk ? void 0 : rk.ffName.toLowerCase()) === Lk,
                names: Gk,
                nowMs: Ek,
                achievements: ck,
                expanded: Yk
              }, `${kk.ffKind}|${kk.ffPlayer}|${kk.ffAt}|${jk}`)
            }))
          })]
        }, kk.dayStart)))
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
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);