export const id = 188;
export const ids = [188];
export const modules = {
  44073: (UU, jU, eU) => {
    eU.r(jU), eU.d(jU, {
      FriendsFeedList: () => IU,
      default: () => rU
    });
    var nU = eU(70),
      FU = eU(1406),
      OU = eU.n(FU),
      pU = eU(474),
      KU = eU(803),
      TU = eU(4542),
      wU = eU(2076),
      qU = eU(1527),
      uU = eU(5232),
      AU = eU(1621),
      lU = eU(4290),
      JU = eU(3039),
      WU = eU(2037),
      aU = eU(1899),
      zU = eU(1466),
      fU = eU(10304),
      tU = eU(3185);
    var HU = eU(7745),
      DU = eU(1435);
    const RU = 5,
      LU = 10,
      SU = (0, TU.d)() ? () => Promise.all([eU.e(275), eU.e(274)]).then((() => eU(56697))) : null;

    function cU(UU, jU) {
      return "achievements" === UU.ffKind && jU ? UU.ffKeys.filter((UU => null !== jU.getFriendsFeedAchievementTitle(UU))) : []
    }

    function NU(UU) {
      let {
        entry: jU,
        achievements: eU,
        listed: nU
      } = UU;
      const FU = nU ? void 0 : cU(jU, eU)[0],
        OU = void 0 !== FU && !0 === (null === eU || void 0 === eU ? void 0 : eU.hasFriendsFeedAchievementIcon(FU)) ? FU : void 0;
      if (void 0 !== OU && eU) return (0, DU.jsx)("span", {
        className: "PlayerProfileFriendsFeedRowKind PlayerProfileFriendsFeedRowAchievement",
        children: (0, DU.jsx)(eU.FriendsFeedAchievementIcon, {
          achievementKey: OU
        })
      });
      const pU = "played" === jU.ffKind && null !== jU.ffMinutes ? "stopwatch" : fU.e[jU.ffKind];
      return (0, DU.jsx)("span", {
        className: `PlayerProfileFriendsFeedRowKind PlayerProfileFriendsFeedRowKind-${jU.ffKind}`,
        children: (0, DU.jsx)(aU.c, {
          name: pU
        })
      })
    }

    function XU(UU) {
      let {
        entry: jU,
        achievements: eU,
        beyondNamed: nU
      } = UU;
      const {
        t: FU
      } = (0, qU.P)(), OU = cU(jU, eU);
      if ("achievements" !== jU.ffKind || !eU || 0 === OU.length) return null;
      if (1 === OU.length) return (0, DU.jsx)("div", {
        className: "PlayerProfileFriendsFeedRowAchievementSingle",
        children: eU.getFriendsFeedAchievementDescription(OU[0])
      });
      const pU = nU ? OU.slice(1) : OU,
        KU = jU.ffCount - OU.length;
      return (0, DU.jsxs)("ul", {
        className: "PlayerProfileFriendsFeedRowAchievements",
        children: [pU.map((UU => (0, DU.jsxs)("li", {
          className: "PlayerProfileFriendsFeedRowAchievementItem",
          children: [eU.hasFriendsFeedAchievementIcon(UU) ? (0, DU.jsx)(eU.FriendsFeedAchievementIcon, {
            achievementKey: UU
          }) : (0, DU.jsx)("span", {
            className: "PlayerProfileFriendsFeedRowKind PlayerProfileFriendsFeedRowKind-achievements",
            children: (0, DU.jsx)(aU.c, {
              name: fU.e.achievements
            })
          }), (0, DU.jsxs)("span", {
            className: "PlayerProfileFriendsFeedRowAchievementText",
            children: [(0, DU.jsx)("span", {
              className: "PlayerProfileFriendsFeedRowAchievementTitle",
              children: eU.getFriendsFeedAchievementTitle(UU)
            }), (0, DU.jsx)("span", {
              className: "PlayerProfileFriendsFeedRowAchievementDescription",
              children: eU.getFriendsFeedAchievementDescription(UU)
            })]
          })]
        }, UU))), KU > 0 && (0, DU.jsx)("li", {
          className: "PlayerProfileFriendsFeedRowAchievementMore",
          children: FU("friendsFeed:andMore", {
            count: KU
          })
        })]
      })
    }
    const oU = (0, nU.memo)((function(UU) {
      let {
        entry: jU,
        player: eU,
        isYou: FU,
        names: OU,
        nowMs: KU,
        achievements: TU,
        expanded: wU
      } = UU;
      const {
        t: uU,
        selectedLanguage: AU
      } = (0, qU.P)(), lU = cU(jU, TU).length, JU = wU && lU >= 2, [WU, aU] = (0, nU.useState)(!1), zU = !JU && lU >= 2, tU = (0, fU.j)(uU, jU, FU, JU ? function(UU) {
        return {
          ...UU,
          achievementTitle: () => null
        }
      }(OU) : OU), HU = "homePage:profileTimeAgo", RU = "streakMilestone" === jU.ffKind || "streakLost" === jU.ffKind ? null : uU(HU, {
        time: (0, pU.$)((0, qU.t)(AU.code, HU), jU.ffAt, KU)
      });
      return (0, DU.jsxs)("li", {
        className: "PlayerProfileFriendsFeedRow",
        children: [(0, DU.jsx)(EU, {
          player: eU,
          isYou: FU
        }), (0, DU.jsx)(NU, {
          entry: jU,
          achievements: TU,
          listed: JU
        }), (0, DU.jsx)("span", {
          className: "PlayerProfileFriendsFeedRowText",
          children: (0, fU.o)(uU, tU).map(((UU, jU) => {
            if ("ffText" in UU) return (0, DU.jsx)("span", {
              children: UU.ffText
            }, jU);
            if ("more" === UU.ffSlot) {
              const UU = uU("friendsFeed:achievementMore", {
                count: tU.values.count
              });
              return zU ? (0, DU.jsx)("button", {
                type: "button",
                className: "PlayerProfileFriendsFeedAchievementMore",
                "aria-expanded": WU,
                onClick: () => {
                  aU((UU => !UU))
                },
                children: UU
              }, jU) : (0, DU.jsx)("span", {
                children: UU
              }, jU)
            }
            return "player" === UU.ffSlot ? (0, DU.jsx)(BU, {
              player: eU,
              isYou: FU
            }, jU) : (0, DU.jsx)(ZU, {
              game: tU.game
            }, jU)
          }))
        }), null !== RU && (0, DU.jsx)("span", {
          className: "PlayerProfileFriendsFeedRowTime",
          children: RU
        }), (wU || zU && WU) && (0, DU.jsx)(XU, {
          entry: jU,
          achievements: TU,
          beyondNamed: !wU
        })]
      })
    }));

    function EU(UU) {
      var jU;
      let {
        player: eU,
        isYou: nU
      } = UU;
      const FU = (0, DU.jsx)(lU.b, {
        cosmetics: null !== (jU = null === eU || void 0 === eU ? void 0 : eU.ffCosmetics) && void 0 !== jU ? jU : {}
      });
      return nU || !eU ? (0, DU.jsx)("span", {
        className: "PlayerProfileFriendsFeedRowHead",
        children: FU
      }) : (0, DU.jsx)(WU.LinkPreserveSearch, {
        className: "PlayerProfileFriendsFeedRowHead",
        to: (0, KU.d)({
          urlId: eU.ffUrlId,
          name: eU.ffName
        }),
        tabIndex: -1,
        "aria-hidden": !0,
        children: FU
      })
    }

    function BU(UU) {
      let {
        player: jU,
        isYou: eU
      } = UU;
      const {
        t: nU
      } = (0, qU.P)();
      return eU || !jU ? (0, DU.jsx)("span", {
        className: "PlayerProfileFriendsFeedName",
        children: eU ? nU("friendsFeed:you") : "?"
      }) : (0, DU.jsx)(WU.LinkPreserveSearch, {
        className: "PlayerProfileFriendsFeedName PlayerProfileFriendsFeedLink",
        to: (0, KU.d)({
          urlId: jU.ffUrlId,
          name: jU.ffName
        }),
        children: jU.ffName
      })
    }

    function ZU(UU) {
      let {
        game: jU
      } = UU;
      return jU ? null === jU.path ? (0, DU.jsx)("span", {
        className: "PlayerProfileFriendsFeedGame",
        children: jU.name
      }) : (0, DU.jsx)(WU.LinkPreserveSearch, {
        className: "PlayerProfileFriendsFeedGame PlayerProfileFriendsFeedLink",
        to: jU.path,
        children: jU.name
      }) : null
    }

    function rU(UU) {
      let {
        feed: jU
      } = UU;
      return 0 === jU.entries.length ? null : (0, DU.jsx)(YU, {
        feed: jU
      })
    }

    function YU(UU) {
      let {
        feed: jU
      } = UU;
      const {
        t: eU
      } = (0, qU.P)(), [FU, OU] = (0, nU.useState)(RU), pU = (0, nU.useMemo)((() => (0, fU.n)(jU.entries)), [jU]), KU = FU >= pU.length;
      return (0, DU.jsxs)("section", {
        className: "PlayerProfileFriendsFeed",
        children: [(0, DU.jsx)("h2", {
          className: "PlayerProfileSectionTitle SmallTextBold",
          children: eU(jU.isOwn ? "friendsFeed:title" : "friendsFeed:friendTitle")
        }), (0, DU.jsx)(IU, {
          feed: jU,
          entries: pU.slice(0, jU.isOwn ? RU : FU),
          expanded: !1
        }), pU.length > RU && (jU.isOwn ? (0, DU.jsx)(WU.LinkPreserveSearch, {
          className: "PlayerProfileFriendsFeedSeeAll",
          to: HU.c,
          children: eU("friendsFeed:seeAll")
        }) : (0, DU.jsx)(JU.e, {
          className: "PlayerProfileFriendsFeedMore",
          onClick: () => {
            OU((UU => KU ? RU : UU + LU))
          },
          children: eU(KU ? "homePage:seeLess" : "homePage:seeMore")
        }))]
      })
    }

    function IU(UU) {
      let {
        feed: jU,
        entries: eU,
        expanded: FU
      } = UU;
      const {
        t: pU,
        selectedLanguage: KU
      } = (0, qU.P)(), TU = function() {
        const [UU, jU] = (0, nU.useState)(null);
        return (0, nU.useEffect)((() => {
          let UU = !1;
          return null === SU || void 0 === SU || SU().then((eU => {
            UU || jU(eU)
          })).catch((UU => {
            console.error("Failed to load achievement titles", UU)
          })), () => {
            UU = !0
          }
        }), []), UU
      }(), lU = jU.fetchedAt, JU = (0, nU.useMemo)((() => ({
        bloxdGame: UU => function(UU, jU) {
          const eU = (0, tU.p)(jU),
            nU = (0, tU.b)(UU, eU);
          return null === nU ? null : {
            name: nU,
            path: "classic_worlds" === eU ? null : (0, wU.y)(eU)
          }
        }(pU, UU),
        customGamePath: wU.i,
        achievementTitle: UU => {
          var jU;
          return null !== (jU = null === TU || void 0 === TU ? void 0 : TU.getFriendsFeedAchievementTitle(UU)) && void 0 !== jU ? jU : null
        },
        formatMinutes: uU.c
      })), [KU.code, TU]), WU = jU.viewerName.toLowerCase(), aU = (0, fU.l)(eU), HU = (0, qU.t)(KU.code, "friendsFeed:today"), RU = (0, zU.t)();
      return (0, DU.jsx)(AU.c, {
        level: 2,
        surface: "panel",
        className: OU()("PlayerProfileFriendsFeedList", {
          PlayerProfileFriendsFeedListPortrait: RU
        }),
        children: aU.map((UU => (0, DU.jsxs)("div", {
          className: "PlayerProfileFriendsFeedDay",
          children: [(0, DU.jsx)("div", {
            className: "PlayerProfileFriendsFeedDayLabel SmallTextLight",
            children: (0, fU.h)(pU, HU, UU.dayStart, lU)
          }), (0, DU.jsx)("ul", {
            className: "PlayerProfileFriendsFeedRows",
            children: UU.entries.map(((UU, eU) => {
              const nU = jU.players[UU.ffPlayer];
              return (0, DU.jsx)(oU, {
                entry: UU,
                player: nU,
                isYou: (null === nU || void 0 === nU ? void 0 : nU.ffName.toLowerCase()) === WU,
                names: JU,
                nowMs: lU,
                achievements: TU,
                expanded: FU
              }, `${UU.ffKind}|${UU.ffPlayer}|${UU.ffAt}|${eU}`)
            }))
          })]
        }, UU.dayStart)))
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
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);