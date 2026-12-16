export const id = 178;
export const ids = [178];
export const modules = {
  43605: (ww, Pw, Uw) => {
    Uw.r(Pw), Uw.d(Pw, {
      FriendsFeedList: () => iw,
      default: () => Yw
    });
    var Fw = Uw(76),
      Dw = Uw(1390),
      uw = Uw.n(Dw),
      jw = Uw(472),
      pw = Uw(821),
      ow = Uw(4508),
      Lw = Uw(2050),
      Kw = Uw(1527),
      tw = Uw(5127),
      ew = Uw(1597),
      Qw = Uw(4290),
      hw = Uw(2960),
      Ew = Uw(2014),
      Zw = Uw(1853),
      gw = Uw(1448),
      Ww = Uw(9522),
      nw = Uw(3111);
    var sw = Uw(7565),
      aw = Uw(1428);
    const Aw = 5,
      lw = 10,
      dw = (0, ow.b)() ? () => Promise.all([Uw.e(271), Uw.e(270)]).then((() => Uw(56380))) : null;

    function Hw(ww, Pw) {
      return "achievements" === ww.ffKind && Pw ? ww.ffKeys.filter((ww => null !== Pw.getFriendsFeedAchievementTitle(ww))) : []
    }

    function qw(ww) {
      let {
        entry: Pw,
        achievements: Uw,
        listed: Fw
      } = ww;
      const Dw = Fw ? void 0 : Hw(Pw, Uw)[0],
        uw = void 0 !== Dw && !0 === (null === Uw || void 0 === Uw ? void 0 : Uw.hasFriendsFeedAchievementIcon(Dw)) ? Dw : void 0;
      if (void 0 !== uw && Uw) return (0, aw.jsx)("span", {
        className: "PlayerProfileFriendsFeedRowKind PlayerProfileFriendsFeedRowAchievement",
        children: (0, aw.jsx)(Uw.FriendsFeedAchievementIcon, {
          achievementKey: uw
        })
      });
      const jw = "played" === Pw.ffKind && null !== Pw.ffMinutes ? "stopwatch" : Ww.d[Pw.ffKind];
      return (0, aw.jsx)("span", {
        className: `PlayerProfileFriendsFeedRowKind PlayerProfileFriendsFeedRowKind-${Pw.ffKind}`,
        children: (0, aw.jsx)(Zw.b, {
          name: jw
        })
      })
    }

    function Mw(ww) {
      let {
        entry: Pw,
        achievements: Uw,
        beyondNamed: Fw
      } = ww;
      const {
        t: Dw
      } = (0, Kw.F)(), uw = Hw(Pw, Uw);
      if ("achievements" !== Pw.ffKind || !Uw || 0 === uw.length) return null;
      if (1 === uw.length) return (0, aw.jsx)("div", {
        className: "PlayerProfileFriendsFeedRowAchievementSingle",
        children: Uw.getFriendsFeedAchievementDescription(uw[0])
      });
      const jw = Fw ? uw.slice(1) : uw,
        pw = Pw.ffCount - uw.length;
      return (0, aw.jsxs)("ul", {
        className: "PlayerProfileFriendsFeedRowAchievements",
        children: [jw.map((ww => (0, aw.jsxs)("li", {
          className: "PlayerProfileFriendsFeedRowAchievementItem",
          children: [Uw.hasFriendsFeedAchievementIcon(ww) ? (0, aw.jsx)(Uw.FriendsFeedAchievementIcon, {
            achievementKey: ww
          }) : (0, aw.jsx)("span", {
            className: "PlayerProfileFriendsFeedRowKind PlayerProfileFriendsFeedRowKind-achievements",
            children: (0, aw.jsx)(Zw.b, {
              name: Ww.d.achievements
            })
          }), (0, aw.jsxs)("span", {
            className: "PlayerProfileFriendsFeedRowAchievementText",
            children: [(0, aw.jsx)("span", {
              className: "PlayerProfileFriendsFeedRowAchievementTitle",
              children: Uw.getFriendsFeedAchievementTitle(ww)
            }), (0, aw.jsx)("span", {
              className: "PlayerProfileFriendsFeedRowAchievementDescription",
              children: Uw.getFriendsFeedAchievementDescription(ww)
            })]
          })]
        }, ww))), pw > 0 && (0, aw.jsx)("li", {
          className: "PlayerProfileFriendsFeedRowAchievementMore",
          children: Dw("friendsFeed:andMore", {
            count: pw
          })
        })]
      })
    }
    const mw = (0, Fw.memo)((function(ww) {
      let {
        entry: Pw,
        player: Uw,
        isYou: Dw,
        names: uw,
        nowMs: pw,
        achievements: ow,
        expanded: Lw
      } = ww;
      const {
        t: tw,
        selectedLanguage: ew
      } = (0, Kw.F)(), Qw = Hw(Pw, ow).length, hw = Lw && Qw >= 2, [Ew, Zw] = (0, Fw.useState)(!1), gw = !hw && Qw >= 2, nw = (0, Ww.j)(tw, Pw, Dw, hw ? function(ww) {
        return {
          ...ww,
          achievementTitle: () => null
        }
      }(uw) : uw), sw = "homePage:profileTimeAgo", Aw = "streakMilestone" === Pw.ffKind || "streakLost" === Pw.ffKind ? null : tw(sw, {
        time: (0, jw.fb)((0, Kw.r)(ew.code, sw), Pw.ffAt, pw)
      });
      return (0, aw.jsxs)("li", {
        className: "PlayerProfileFriendsFeedRow",
        children: [(0, aw.jsx)(fw, {
          player: Uw,
          isYou: Dw
        }), (0, aw.jsx)(qw, {
          entry: Pw,
          achievements: ow,
          listed: hw
        }), (0, aw.jsx)("span", {
          className: "PlayerProfileFriendsFeedRowText",
          children: (0, Ww.s)(tw, nw).map(((ww, Pw) => {
            if ("ffText" in ww) return (0, aw.jsx)("span", {
              children: ww.ffText
            }, Pw);
            if ("more" === ww.ffSlot) {
              const ww = tw("friendsFeed:achievementMore", {
                count: nw.values.count
              });
              return gw ? (0, aw.jsx)("button", {
                type: "button",
                className: "PlayerProfileFriendsFeedAchievementMore",
                "aria-expanded": Ew,
                onClick: () => {
                  Zw((ww => !ww))
                },
                children: ww
              }, Pw) : (0, aw.jsx)("span", {
                children: ww
              }, Pw)
            }
            return "player" === ww.ffSlot ? (0, aw.jsx)(Bw, {
              player: Uw,
              isYou: Dw
            }, Pw) : (0, aw.jsx)(zw, {
              game: nw.game
            }, Pw)
          }))
        }), null !== Aw && (0, aw.jsx)("span", {
          className: "PlayerProfileFriendsFeedRowTime",
          children: Aw
        }), (Lw || gw && Ew) && (0, aw.jsx)(Mw, {
          entry: Pw,
          achievements: ow,
          beyondNamed: !Lw
        })]
      })
    }));

    function fw(ww) {
      var Pw;
      let {
        player: Uw,
        isYou: Fw
      } = ww;
      const Dw = (0, aw.jsx)(Qw.d, {
        cosmetics: null !== (Pw = null === Uw || void 0 === Uw ? void 0 : Uw.ffCosmetics) && void 0 !== Pw ? Pw : {}
      });
      return Fw || !Uw ? (0, aw.jsx)("span", {
        className: "PlayerProfileFriendsFeedRowHead",
        children: Dw
      }) : (0, aw.jsx)(Ew.LinkPreserveSearch, {
        className: "PlayerProfileFriendsFeedRowHead",
        to: (0, pw.j)({
          urlId: Uw.ffUrlId,
          name: Uw.ffName
        }),
        tabIndex: -1,
        "aria-hidden": !0,
        children: Dw
      })
    }

    function Bw(ww) {
      let {
        player: Pw,
        isYou: Uw
      } = ww;
      const {
        t: Fw
      } = (0, Kw.F)();
      return Uw || !Pw ? (0, aw.jsx)("span", {
        className: "PlayerProfileFriendsFeedName",
        children: Uw ? Fw("friendsFeed:you") : "?"
      }) : (0, aw.jsx)(Ew.LinkPreserveSearch, {
        className: "PlayerProfileFriendsFeedName PlayerProfileFriendsFeedLink",
        to: (0, pw.j)({
          urlId: Pw.ffUrlId,
          name: Pw.ffName
        }),
        children: Pw.ffName
      })
    }

    function zw(ww) {
      let {
        game: Pw
      } = ww;
      return Pw ? null === Pw.path ? (0, aw.jsx)("span", {
        className: "PlayerProfileFriendsFeedGame",
        children: Pw.name
      }) : (0, aw.jsx)(Ew.LinkPreserveSearch, {
        className: "PlayerProfileFriendsFeedGame PlayerProfileFriendsFeedLink",
        to: Pw.path,
        children: Pw.name
      }) : null
    }

    function Yw(ww) {
      let {
        feed: Pw
      } = ww;
      return 0 === Pw.entries.length ? null : (0, aw.jsx)(Sw, {
        feed: Pw
      })
    }

    function Sw(ww) {
      let {
        feed: Pw
      } = ww;
      const {
        t: Uw
      } = (0, Kw.F)(), [Dw, uw] = (0, Fw.useState)(Aw), jw = (0, Fw.useMemo)((() => (0, Ww.o)(Pw.entries)), [Pw]), pw = Dw >= jw.length;
      return (0, aw.jsxs)("section", {
        className: "PlayerProfileFriendsFeed",
        children: [(0, aw.jsx)("h2", {
          className: "PlayerProfileSectionTitle SmallTextBold",
          children: Uw(Pw.isOwn ? "friendsFeed:title" : "friendsFeed:friendTitle")
        }), (0, aw.jsx)(iw, {
          feed: Pw,
          entries: jw.slice(0, Pw.isOwn ? Aw : Dw),
          expanded: !1
        }), jw.length > Aw && (Pw.isOwn ? (0, aw.jsx)(Ew.LinkPreserveSearch, {
          className: "PlayerProfileFriendsFeedSeeAll",
          to: sw.e,
          children: Uw("friendsFeed:seeAll")
        }) : (0, aw.jsx)(hw.c, {
          className: "PlayerProfileFriendsFeedMore",
          onClick: () => {
            uw((ww => pw ? Aw : ww + lw))
          },
          children: Uw(pw ? "homePage:seeLess" : "homePage:seeMore")
        }))]
      })
    }

    function iw(ww) {
      let {
        feed: Pw,
        entries: Uw,
        expanded: Dw
      } = ww;
      const {
        t: jw,
        selectedLanguage: pw
      } = (0, Kw.F)(), ow = function() {
        const [ww, Pw] = (0, Fw.useState)(null);
        return (0, Fw.useEffect)((() => {
          let ww = !1;
          return null === dw || void 0 === dw || dw().then((Uw => {
            ww || Pw(Uw)
          })).catch((ww => {
            console.error("Failed to load achievement titles", ww)
          })), () => {
            ww = !0
          }
        }), []), ww
      }(), Qw = Pw.fetchedAt, hw = (0, Fw.useMemo)((() => ({
        bloxdGame: ww => function(ww, Pw) {
          const Uw = (0, nw.t)(Pw),
            Fw = (0, nw.e)(ww, Uw);
          return null === Fw ? null : {
            name: Fw,
            path: "classic_worlds" === Uw ? null : (0, Lw.t)(Uw)
          }
        }(jw, ww),
        customGamePath: Lw.j,
        achievementTitle: ww => {
          var Pw;
          return null !== (Pw = null === ow || void 0 === ow ? void 0 : ow.getFriendsFeedAchievementTitle(ww)) && void 0 !== Pw ? Pw : null
        },
        formatMinutes: tw.b
      })), [pw.code, ow]), Ew = Pw.viewerName.toLowerCase(), Zw = (0, Ww.k)(Uw), sw = (0, Kw.r)(pw.code, "friendsFeed:today"), Aw = (0, gw.w)();
      return (0, aw.jsx)(ew.d, {
        level: 2,
        surface: "panel",
        className: uw()("PlayerProfileFriendsFeedList", {
          PlayerProfileFriendsFeedListPortrait: Aw
        }),
        children: Zw.map((ww => (0, aw.jsxs)("div", {
          className: "PlayerProfileFriendsFeedDay",
          children: [(0, aw.jsx)("div", {
            className: "PlayerProfileFriendsFeedDayLabel SmallTextLight",
            children: (0, Ww.g)(jw, sw, ww.dayStart, Qw)
          }), (0, aw.jsx)("ul", {
            className: "PlayerProfileFriendsFeedRows",
            children: ww.entries.map(((ww, Uw) => {
              const Fw = Pw.players[ww.ffPlayer];
              return (0, aw.jsx)(mw, {
                entry: ww,
                player: Fw,
                isYou: (null === Fw || void 0 === Fw ? void 0 : Fw.ffName.toLowerCase()) === Ew,
                names: hw,
                nowMs: Qw,
                achievements: ow,
                expanded: Dw
              }, `${ww.ffKind}|${ww.ffPlayer}|${ww.ffAt}|${Uw}`)
            }))
          })]
        }, ww.dayStart)))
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
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);