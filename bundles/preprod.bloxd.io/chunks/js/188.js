export const id = 188;
export const ids = [188];
export const modules = {
  43718: (OO, DO, MO) => {
    MO.r(DO), MO.d(DO, {
      FriendsFeedList: () => NO,
      default: () => WO
    });
    var TO = MO(63),
      SO = MO(1348),
      HO = MO.n(SO),
      IO = MO(390),
      uO = MO(702),
      kO = MO(4418),
      aO = MO(2034),
      QO = MO(1489),
      LO = MO(5036),
      gO = MO(1564),
      zO = MO(4189),
      EO = MO(2918),
      PO = MO(2005),
      xO = MO(1844),
      XO = MO(1407),
      pO = MO(9942),
      wO = MO(3073);
    var CO = MO(7533),
      ZO = MO(1386);
    const KO = 5,
      UO = 10,
      sO = (0, kO.e)() ? () => Promise.all([MO.e(275), MO.e(274)]).then((() => MO(56480))) : null;

    function AO(OO, DO) {
      return "achievements" === OO.ffKind && DO ? OO.ffKeys.filter((OO => null !== DO.getFriendsFeedAchievementTitle(OO))) : []
    }

    function RO(OO) {
      let {
        entry: DO,
        achievements: MO,
        listed: TO
      } = OO;
      const SO = TO ? void 0 : AO(DO, MO)[0],
        HO = void 0 !== SO && !0 === (null === MO || void 0 === MO ? void 0 : MO.hasFriendsFeedAchievementIcon(SO)) ? SO : void 0;
      if (void 0 !== HO && MO) return (0, ZO.jsx)("span", {
        className: "PlayerProfileFriendsFeedRowKind PlayerProfileFriendsFeedRowAchievement",
        children: (0, ZO.jsx)(MO.FriendsFeedAchievementIcon, {
          achievementKey: HO
        })
      });
      const IO = "played" === DO.ffKind && null !== DO.ffMinutes ? "stopwatch" : pO.b[DO.ffKind];
      return (0, ZO.jsx)("span", {
        className: `PlayerProfileFriendsFeedRowKind PlayerProfileFriendsFeedRowKind-${DO.ffKind}`,
        children: (0, ZO.jsx)(xO.b, {
          name: IO
        })
      })
    }

    function jO(OO) {
      let {
        entry: DO,
        achievements: MO,
        beyondNamed: TO
      } = OO;
      const {
        t: SO
      } = (0, QO.E)(), HO = AO(DO, MO);
      if ("achievements" !== DO.ffKind || !MO || 0 === HO.length) return null;
      if (1 === HO.length) return (0, ZO.jsx)("div", {
        className: "PlayerProfileFriendsFeedRowAchievementSingle",
        children: MO.getFriendsFeedAchievementDescription(HO[0])
      });
      const IO = TO ? HO.slice(1) : HO,
        uO = DO.ffCount - HO.length;
      return (0, ZO.jsxs)("ul", {
        className: "PlayerProfileFriendsFeedRowAchievements",
        children: [IO.map((OO => (0, ZO.jsxs)("li", {
          className: "PlayerProfileFriendsFeedRowAchievementItem",
          children: [MO.hasFriendsFeedAchievementIcon(OO) ? (0, ZO.jsx)(MO.FriendsFeedAchievementIcon, {
            achievementKey: OO
          }) : (0, ZO.jsx)("span", {
            className: "PlayerProfileFriendsFeedRowKind PlayerProfileFriendsFeedRowKind-achievements",
            children: (0, ZO.jsx)(xO.b, {
              name: pO.b.achievements
            })
          }), (0, ZO.jsxs)("span", {
            className: "PlayerProfileFriendsFeedRowAchievementText",
            children: [(0, ZO.jsx)("span", {
              className: "PlayerProfileFriendsFeedRowAchievementTitle",
              children: MO.getFriendsFeedAchievementTitle(OO)
            }), (0, ZO.jsx)("span", {
              className: "PlayerProfileFriendsFeedRowAchievementDescription",
              children: MO.getFriendsFeedAchievementDescription(OO)
            })]
          })]
        }, OO))), uO > 0 && (0, ZO.jsx)("li", {
          className: "PlayerProfileFriendsFeedRowAchievementMore",
          children: SO("friendsFeed:andMore", {
            count: uO
          })
        })]
      })
    }
    const eO = (0, TO.memo)((function(OO) {
      let {
        entry: DO,
        player: MO,
        isYou: SO,
        names: HO,
        nowMs: uO,
        achievements: kO,
        expanded: aO
      } = OO;
      const {
        t: LO,
        selectedLanguage: gO
      } = (0, QO.E)(), zO = AO(DO, kO).length, EO = aO && zO >= 2, [PO, xO] = (0, TO.useState)(!1), XO = !EO && zO >= 2, wO = (0, pO.g)(LO, DO, SO, EO ? function(OO) {
        return {
          ...OO,
          achievementTitle: () => null
        }
      }(HO) : HO), CO = "homePage:profileTimeAgo", KO = "streakMilestone" === DO.ffKind || "streakLost" === DO.ffKind ? null : LO(CO, {
        time: (0, IO.ib)((0, QO.q)(gO.code, CO), DO.ffAt, uO)
      });
      return (0, ZO.jsxs)("li", {
        className: "PlayerProfileFriendsFeedRow",
        children: [(0, ZO.jsx)(yO, {
          player: MO,
          isYou: SO
        }), (0, ZO.jsx)(RO, {
          entry: DO,
          achievements: kO,
          listed: EO
        }), (0, ZO.jsx)("span", {
          className: "PlayerProfileFriendsFeedRowText",
          children: (0, pO.l)(LO, wO).map(((OO, DO) => {
            if ("ffText" in OO) return (0, ZO.jsx)("span", {
              children: OO.ffText
            }, DO);
            if ("more" === OO.ffSlot) {
              const OO = LO("friendsFeed:achievementMore", {
                count: wO.values.count
              });
              return XO ? (0, ZO.jsx)("button", {
                type: "button",
                className: "PlayerProfileFriendsFeedAchievementMore",
                "aria-expanded": PO,
                onClick: () => {
                  xO((OO => !OO))
                },
                children: OO
              }, DO) : (0, ZO.jsx)("span", {
                children: OO
              }, DO)
            }
            return "player" === OO.ffSlot ? (0, ZO.jsx)(iO, {
              player: MO,
              isYou: SO
            }, DO) : (0, ZO.jsx)(YO, {
              game: wO.game
            }, DO)
          }))
        }), null !== KO && (0, ZO.jsx)("span", {
          className: "PlayerProfileFriendsFeedRowTime",
          children: KO
        }), (aO || XO && PO) && (0, ZO.jsx)(jO, {
          entry: DO,
          achievements: kO,
          beyondNamed: !aO
        })]
      })
    }));

    function yO(OO) {
      var DO;
      let {
        player: MO,
        isYou: TO
      } = OO;
      const SO = (0, ZO.jsx)(zO.e, {
        cosmetics: null !== (DO = null === MO || void 0 === MO ? void 0 : MO.ffCosmetics) && void 0 !== DO ? DO : {}
      });
      return TO || !MO ? (0, ZO.jsx)("span", {
        className: "PlayerProfileFriendsFeedRowHead",
        children: SO
      }) : (0, ZO.jsx)(PO.LinkPreserveSearch, {
        className: "PlayerProfileFriendsFeedRowHead",
        to: (0, uO.l)({
          urlId: MO.ffUrlId,
          name: MO.ffName
        }),
        tabIndex: -1,
        "aria-hidden": !0,
        children: SO
      })
    }

    function iO(OO) {
      let {
        player: DO,
        isYou: MO
      } = OO;
      const {
        t: TO
      } = (0, QO.E)();
      return MO || !DO ? (0, ZO.jsx)("span", {
        className: "PlayerProfileFriendsFeedName",
        children: MO ? TO("friendsFeed:you") : "?"
      }) : (0, ZO.jsx)(PO.LinkPreserveSearch, {
        className: "PlayerProfileFriendsFeedName PlayerProfileFriendsFeedLink",
        to: (0, uO.l)({
          urlId: DO.ffUrlId,
          name: DO.ffName
        }),
        children: DO.ffName
      })
    }

    function YO(OO) {
      let {
        game: DO
      } = OO;
      return DO ? null === DO.path ? (0, ZO.jsx)("span", {
        className: "PlayerProfileFriendsFeedGame",
        children: DO.name
      }) : (0, ZO.jsx)(PO.LinkPreserveSearch, {
        className: "PlayerProfileFriendsFeedGame PlayerProfileFriendsFeedLink",
        to: DO.path,
        children: DO.name
      }) : null
    }

    function WO(OO) {
      let {
        feed: DO
      } = OO;
      return 0 === DO.entries.length ? null : (0, ZO.jsx)(fO, {
        feed: DO
      })
    }

    function fO(OO) {
      let {
        feed: DO
      } = OO;
      const {
        t: MO
      } = (0, QO.E)(), [SO, HO] = (0, TO.useState)(KO), IO = (0, TO.useMemo)((() => (0, pO.k)(DO.entries)), [DO]), uO = SO >= IO.length;
      return (0, ZO.jsxs)("section", {
        className: "PlayerProfileFriendsFeed",
        children: [(0, ZO.jsx)("h2", {
          className: "PlayerProfileSectionTitle SmallTextBold",
          children: MO(DO.isOwn ? "friendsFeed:title" : "friendsFeed:friendTitle")
        }), (0, ZO.jsx)(NO, {
          feed: DO,
          entries: IO.slice(0, DO.isOwn ? KO : SO),
          expanded: !1
        }), IO.length > KO && (DO.isOwn ? (0, ZO.jsx)(PO.LinkPreserveSearch, {
          className: "PlayerProfileFriendsFeedSeeAll",
          to: CO.c,
          children: MO("friendsFeed:seeAll")
        }) : (0, ZO.jsx)(EO.b, {
          className: "PlayerProfileFriendsFeedMore",
          onClick: () => {
            HO((OO => uO ? KO : OO + UO))
          },
          children: MO(uO ? "homePage:seeLess" : "homePage:seeMore")
        }))]
      })
    }

    function NO(OO) {
      let {
        feed: DO,
        entries: MO,
        expanded: SO
      } = OO;
      const {
        t: IO,
        selectedLanguage: uO
      } = (0, QO.E)(), kO = function() {
        const [OO, DO] = (0, TO.useState)(null);
        return (0, TO.useEffect)((() => {
          let OO = !1;
          return null === sO || void 0 === sO || sO().then((MO => {
            OO || DO(MO)
          })).catch((OO => {
            console.error("Failed to load achievement titles", OO)
          })), () => {
            OO = !0
          }
        }), []), OO
      }(), zO = DO.fetchedAt, EO = (0, TO.useMemo)((() => ({
        bloxdGame: OO => function(OO, DO) {
          const MO = (0, wO.q)(DO),
            TO = (0, wO.e)(OO, MO);
          return null === TO ? null : {
            name: TO,
            path: "classic_worlds" === MO ? null : (0, aO.A)(MO)
          }
        }(IO, OO),
        customGamePath: aO.l,
        achievementTitle: OO => {
          var DO;
          return null !== (DO = null === kO || void 0 === kO ? void 0 : kO.getFriendsFeedAchievementTitle(OO)) && void 0 !== DO ? DO : null
        },
        formatMinutes: LO.c
      })), [uO.code, kO]), PO = DO.viewerName.toLowerCase(), xO = (0, pO.i)(MO), CO = (0, QO.q)(uO.code, "friendsFeed:today"), KO = (0, XO.z)();
      return (0, ZO.jsx)(gO.b, {
        level: 2,
        surface: "panel",
        className: HO()("PlayerProfileFriendsFeedList", {
          PlayerProfileFriendsFeedListPortrait: KO
        }),
        children: xO.map((OO => (0, ZO.jsxs)("div", {
          className: "PlayerProfileFriendsFeedDay",
          children: [(0, ZO.jsx)("div", {
            className: "PlayerProfileFriendsFeedDayLabel SmallTextLight",
            children: (0, pO.f)(IO, CO, OO.dayStart, zO)
          }), (0, ZO.jsx)("ul", {
            className: "PlayerProfileFriendsFeedRows",
            children: OO.entries.map(((OO, MO) => {
              const TO = DO.players[OO.ffPlayer];
              return (0, ZO.jsx)(eO, {
                entry: OO,
                player: TO,
                isYou: (null === TO || void 0 === TO ? void 0 : TO.ffName.toLowerCase()) === PO,
                names: EO,
                nowMs: zO,
                achievements: kO,
                expanded: SO
              }, `${OO.ffKind}|${OO.ffPlayer}|${OO.ffAt}|${MO}`)
            }))
          })]
        }, OO.dayStart)))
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
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);