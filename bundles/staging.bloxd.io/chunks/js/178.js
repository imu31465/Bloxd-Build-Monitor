export const id = 178;
export const ids = [178];
export const modules = {
  44112: (II, JI, iI) => {
    iI.r(JI), iI.d(JI, {
      FriendsFeedList: () => jI,
      default: () => WI
    });
    var pI = iI(66),
      rI = iI(1427),
      mI = iI.n(rI),
      EI = iI(468),
      gI = iI(805),
      wI = iI(4581),
      MI = iI(2114),
      uI = iI(1566),
      xI = iI(5220),
      kI = iI(1639),
      eI = iI(4325),
      PI = iI(2987),
      DI = iI(2083),
      LI = iI(1908),
      XI = iI(1477),
      HI = iI(9754),
      qI = iI(3153);
    var hI = iI(7647),
      ZI = iI(1453);
    const KI = 5,
      yI = 10,
      cI = (0, wI.c)() ? () => Promise.all([iI.e(271), iI.e(270)]).then((() => iI(57131))) : null;

    function nI(II, JI) {
      return "achievements" === II.ffKind && JI ? II.ffKeys.filter((II => null !== JI.getFriendsFeedAchievementTitle(II))) : []
    }

    function CI(II) {
      let {
        entry: JI,
        achievements: iI,
        listed: pI
      } = II;
      const rI = pI ? void 0 : nI(JI, iI)[0],
        mI = void 0 !== rI && !0 === (null === iI || void 0 === iI ? void 0 : iI.hasFriendsFeedAchievementIcon(rI)) ? rI : void 0;
      if (void 0 !== mI && iI) return (0, ZI.jsx)("span", {
        className: "PlayerProfileFriendsFeedRowKind PlayerProfileFriendsFeedRowAchievement",
        children: (0, ZI.jsx)(iI.FriendsFeedAchievementIcon, {
          achievementKey: mI
        })
      });
      const EI = "played" === JI.ffKind && null !== JI.ffMinutes ? "stopwatch" : HI.b[JI.ffKind];
      return (0, ZI.jsx)("span", {
        className: `PlayerProfileFriendsFeedRowKind PlayerProfileFriendsFeedRowKind-${JI.ffKind}`,
        children: (0, ZI.jsx)(LI.d, {
          name: EI
        })
      })
    }

    function FI(II) {
      let {
        entry: JI,
        achievements: iI,
        beyondNamed: pI
      } = II;
      const {
        t: rI
      } = (0, uI.D)(), mI = nI(JI, iI);
      if ("achievements" !== JI.ffKind || !iI || 0 === mI.length) return null;
      if (1 === mI.length) return (0, ZI.jsx)("div", {
        className: "PlayerProfileFriendsFeedRowAchievementSingle",
        children: iI.getFriendsFeedAchievementDescription(mI[0])
      });
      const EI = pI ? mI.slice(1) : mI,
        gI = JI.ffCount - mI.length;
      return (0, ZI.jsxs)("ul", {
        className: "PlayerProfileFriendsFeedRowAchievements",
        children: [EI.map((II => (0, ZI.jsxs)("li", {
          className: "PlayerProfileFriendsFeedRowAchievementItem",
          children: [iI.hasFriendsFeedAchievementIcon(II) ? (0, ZI.jsx)(iI.FriendsFeedAchievementIcon, {
            achievementKey: II
          }) : (0, ZI.jsx)("span", {
            className: "PlayerProfileFriendsFeedRowKind PlayerProfileFriendsFeedRowKind-achievements",
            children: (0, ZI.jsx)(LI.d, {
              name: HI.b.achievements
            })
          }), (0, ZI.jsxs)("span", {
            className: "PlayerProfileFriendsFeedRowAchievementText",
            children: [(0, ZI.jsx)("span", {
              className: "PlayerProfileFriendsFeedRowAchievementTitle",
              children: iI.getFriendsFeedAchievementTitle(II)
            }), (0, ZI.jsx)("span", {
              className: "PlayerProfileFriendsFeedRowAchievementDescription",
              children: iI.getFriendsFeedAchievementDescription(II)
            })]
          })]
        }, II))), gI > 0 && (0, ZI.jsx)("li", {
          className: "PlayerProfileFriendsFeedRowAchievementMore",
          children: rI("friendsFeed:andMore", {
            count: gI
          })
        })]
      })
    }
    const NI = (0, pI.memo)((function(II) {
      let {
        entry: JI,
        player: iI,
        isYou: rI,
        names: mI,
        nowMs: gI,
        achievements: wI,
        expanded: MI
      } = II;
      const {
        t: xI,
        selectedLanguage: kI
      } = (0, uI.D)(), eI = nI(JI, wI).length, PI = MI && eI >= 2, [DI, LI] = (0, pI.useState)(!1), XI = !PI && eI >= 2, qI = (0, HI.h)(xI, JI, rI, PI ? function(II) {
        return {
          ...II,
          achievementTitle: () => null
        }
      }(mI) : mI), hI = "homePage:profileTimeAgo", KI = "streakMilestone" === JI.ffKind || "streakLost" === JI.ffKind ? null : xI(hI, {
        time: (0, EI.hb)((0, uI.m)(kI.code, hI), JI.ffAt, gI)
      });
      return (0, ZI.jsxs)("li", {
        className: "PlayerProfileFriendsFeedRow",
        children: [(0, ZI.jsx)(AI, {
          player: iI,
          isYou: rI
        }), (0, ZI.jsx)(CI, {
          entry: JI,
          achievements: wI,
          listed: PI
        }), (0, ZI.jsx)("span", {
          className: "PlayerProfileFriendsFeedRowText",
          children: (0, HI.l)(xI, qI).map(((II, JI) => {
            if ("ffText" in II) return (0, ZI.jsx)("span", {
              children: II.ffText
            }, JI);
            if ("more" === II.ffSlot) {
              const II = xI("friendsFeed:achievementMore", {
                count: qI.values.count
              });
              return XI ? (0, ZI.jsx)("button", {
                type: "button",
                className: "PlayerProfileFriendsFeedAchievementMore",
                "aria-expanded": DI,
                onClick: () => {
                  LI((II => !II))
                },
                children: II
              }, JI) : (0, ZI.jsx)("span", {
                children: II
              }, JI)
            }
            return "player" === II.ffSlot ? (0, ZI.jsx)(VI, {
              player: iI,
              isYou: rI
            }, JI) : (0, ZI.jsx)(bI, {
              game: qI.game
            }, JI)
          }))
        }), null !== KI && (0, ZI.jsx)("span", {
          className: "PlayerProfileFriendsFeedRowTime",
          children: KI
        }), (MI || XI && DI) && (0, ZI.jsx)(FI, {
          entry: JI,
          achievements: wI,
          beyondNamed: !MI
        })]
      })
    }));

    function AI(II) {
      var JI;
      let {
        player: iI,
        isYou: pI
      } = II;
      const rI = (0, ZI.jsx)(eI.b, {
        cosmetics: null !== (JI = null === iI || void 0 === iI ? void 0 : iI.ffCosmetics) && void 0 !== JI ? JI : {}
      });
      return pI || !iI ? (0, ZI.jsx)("span", {
        className: "PlayerProfileFriendsFeedRowHead",
        children: rI
      }) : (0, ZI.jsx)(DI.LinkPreserveSearch, {
        className: "PlayerProfileFriendsFeedRowHead",
        to: (0, gI.i)({
          urlId: iI.ffUrlId,
          name: iI.ffName
        }),
        tabIndex: -1,
        "aria-hidden": !0,
        children: rI
      })
    }

    function VI(II) {
      let {
        player: JI,
        isYou: iI
      } = II;
      const {
        t: pI
      } = (0, uI.D)();
      return iI || !JI ? (0, ZI.jsx)("span", {
        className: "PlayerProfileFriendsFeedName",
        children: iI ? pI("friendsFeed:you") : "?"
      }) : (0, ZI.jsx)(DI.LinkPreserveSearch, {
        className: "PlayerProfileFriendsFeedName PlayerProfileFriendsFeedLink",
        to: (0, gI.i)({
          urlId: JI.ffUrlId,
          name: JI.ffName
        }),
        children: JI.ffName
      })
    }

    function bI(II) {
      let {
        game: JI
      } = II;
      return JI ? null === JI.path ? (0, ZI.jsx)("span", {
        className: "PlayerProfileFriendsFeedGame",
        children: JI.name
      }) : (0, ZI.jsx)(DI.LinkPreserveSearch, {
        className: "PlayerProfileFriendsFeedGame PlayerProfileFriendsFeedLink",
        to: JI.path,
        children: JI.name
      }) : null
    }

    function WI(II) {
      let {
        feed: JI
      } = II;
      return 0 === JI.entries.length ? null : (0, ZI.jsx)(GI, {
        feed: JI
      })
    }

    function GI(II) {
      let {
        feed: JI
      } = II;
      const {
        t: iI
      } = (0, uI.D)(), [rI, mI] = (0, pI.useState)(KI), EI = (0, pI.useMemo)((() => (0, HI.k)(JI.entries)), [JI]), gI = rI >= EI.length;
      return (0, ZI.jsxs)("section", {
        className: "PlayerProfileFriendsFeed",
        children: [(0, ZI.jsx)("h2", {
          className: "PlayerProfileSectionTitle SmallTextBold",
          children: iI(JI.isOwn ? "friendsFeed:title" : "friendsFeed:friendTitle")
        }), (0, ZI.jsx)(jI, {
          feed: JI,
          entries: EI.slice(0, JI.isOwn ? KI : rI),
          expanded: !1
        }), EI.length > KI && (JI.isOwn ? (0, ZI.jsx)(DI.LinkPreserveSearch, {
          className: "PlayerProfileFriendsFeedSeeAll",
          to: hI.e,
          children: iI("friendsFeed:seeAll")
        }) : (0, ZI.jsx)(PI.c, {
          className: "PlayerProfileFriendsFeedMore",
          onClick: () => {
            mI((II => gI ? KI : II + yI))
          },
          children: iI(gI ? "homePage:seeLess" : "homePage:seeMore")
        }))]
      })
    }

    function jI(II) {
      let {
        feed: JI,
        entries: iI,
        expanded: rI
      } = II;
      const {
        t: EI,
        selectedLanguage: gI
      } = (0, uI.D)(), wI = function() {
        const [II, JI] = (0, pI.useState)(null);
        return (0, pI.useEffect)((() => {
          let II = !1;
          return null === cI || void 0 === cI || cI().then((iI => {
            II || JI(iI)
          })).catch((II => {
            console.error("Failed to load achievement titles", II)
          })), () => {
            II = !0
          }
        }), []), II
      }(), eI = JI.fetchedAt, PI = (0, pI.useMemo)((() => ({
        bloxdGame: II => function(II, JI) {
          const iI = (0, qI.o)(JI),
            pI = (0, qI.e)(II, iI);
          return null === pI ? null : {
            name: pI,
            path: "classic_worlds" === iI ? null : (0, MI.t)(iI)
          }
        }(EI, II),
        customGamePath: MI.k,
        achievementTitle: II => {
          var JI;
          return null !== (JI = null === wI || void 0 === wI ? void 0 : wI.getFriendsFeedAchievementTitle(II)) && void 0 !== JI ? JI : null
        },
        formatMinutes: xI.d
      })), [gI.code, wI]), DI = JI.viewerName.toLowerCase(), LI = (0, HI.i)(iI), hI = (0, uI.m)(gI.code, "friendsFeed:today"), KI = (0, XI.w)();
      return (0, ZI.jsx)(kI.d, {
        level: 2,
        surface: "panel",
        className: mI()("PlayerProfileFriendsFeedList", {
          PlayerProfileFriendsFeedListPortrait: KI
        }),
        children: LI.map((II => (0, ZI.jsxs)("div", {
          className: "PlayerProfileFriendsFeedDay",
          children: [(0, ZI.jsx)("div", {
            className: "PlayerProfileFriendsFeedDayLabel SmallTextLight",
            children: (0, HI.d)(EI, hI, II.dayStart, eI)
          }), (0, ZI.jsx)("ul", {
            className: "PlayerProfileFriendsFeedRows",
            children: II.entries.map(((II, iI) => {
              const pI = JI.players[II.ffPlayer];
              return (0, ZI.jsx)(NI, {
                entry: II,
                player: pI,
                isYou: (null === pI || void 0 === pI ? void 0 : pI.ffName.toLowerCase()) === DI,
                names: PI,
                nowMs: eI,
                achievements: wI,
                expanded: rI
              }, `${II.ffKind}|${II.ffPlayer}|${II.ffAt}|${iI}`)
            }))
          })]
        }, II.dayStart)))
      })
    }
  },
  9754: (II, JI, iI) => {
    iI.d(JI, {
      b: () => mI,
      d: () => PI,
      h: () => EI,
      i: () => eI,
      k: () => kI,
      l: () => wI
    });
    var pI = iI(9758),
      rI = iI(468);
    const mI = {
      published: "hammer",
      achievements: "trophy",
      played: "gamepad",
      streakMilestone: "fire",
      streakLost: "heart-crack"
    };

    function EI(II, JI, iI, pI) {
      switch (JI.ffKind) {
        case "published": {
          const II = pI.customGamePath({
            schematicId: JI.ffSchematicId,
            urlId: JI.ffGameUrlId,
            name: JI.ffGameName
          });
          return {
            key: "friendsFeed:published",
            values: {},
            game: {
              name: JI.ffGameName,
              path: II
            }
          }
        }
        case "achievements": {
          const II = JI.ffKeys.map(pI.achievementTitle).find((II => null !== II));
          if (II) {
            const iI = JI.ffCount - 1;
            return iI > 0 ? {
              key: "friendsFeed:achievementAndMore",
              values: {
                achievement: II,
                count: iI
              },
              game: null
            } : {
              key: "friendsFeed:achievement",
              values: {
                achievement: II
              },
              game: null
            }
          }
          return 1 === JI.ffCount ? {
            key: "friendsFeed:achievementsOne",
            values: {},
            game: null
          } : {
            key: "friendsFeed:achievementsMany",
            values: {
              count: JI.ffCount
            },
            game: null
          }
        }
        case "played": {
          const iI = JI.ffPlayed;
          let mI;
          var rI;
          if ("ffGame" in iI) mI = null !== (rI = pI.bloxdGame(iI.ffGame)) && void 0 !== rI ? rI : {
            name: II("friendsFeed:aGame"),
            path: null
          };
          else mI = null === iI.ffGameName || null === iI.ffSchematicId ? {
            name: II("friendsFeed:aWorld"),
            path: null
          } : {
            name: iI.ffGameName,
            path: pI.customGamePath({
              schematicId: iI.ffSchematicId,
              urlId: iI.ffGameUrlId,
              name: iI.ffGameName
            })
          };
          return null === JI.ffMinutes ? {
            key: "friendsFeed:played",
            values: {},
            game: mI
          } : {
            key: "friendsFeed:playedFor",
            values: {
              time: pI.formatMinutes(JI.ffMinutes)
            },
            game: mI
          }
        }
        case "streakMilestone":
          return {
            key: "friendsFeed:streakMilestone", values: {
              count: JI.ffDays
            }, game: null
          };
        case "streakLost":
          return {
            key: iI ? "friendsFeed:streakLostYou" : "friendsFeed:streakLost", values: {
              count: JI.ffDays
            }, game: null
          }
      }
    }
    const gI = "\0";

    function wI(II, JI) {
      return II(JI.key, {
        ...JI.values,
        player: `${gI}player${gI}`,
        game: `${gI}game${gI}`,
        more: `${gI}more${gI}`
      }).split(gI).map(((II, JI) => JI % 2 === 1 ? {
        ffSlot: II
      } : {
        ffText: II
      })).filter((II => !("ffText" in II) || "" !== II.ffText))
    }

    function MI(II) {
      const JI = new Date(II);
      return JI.setHours(0, 0, 0, 0), JI.getTime()
    }

    function uI(II) {
      switch (II.ffKind) {
        case "played": {
          const JI = II.ffPlayed;
          if (!("ffGame" in JI) && null === JI.ffSchematicId) return null;
          const iI = "ffGame" in JI ? `g${JI.ffGame}` : `c${JI.ffSchematicId}`;
          return `${II.ffPlayer}|played|${iI}|${MI(II.ffAt)}`
        }
        case "achievements":
          return `${II.ffPlayer}|achievements|${MI(II.ffAt)}`;
        default:
          return null
      }
    }

    function xI(II, JI) {
      if ("played" === II.ffKind && "played" === JI.ffKind) {
        const iI = null === II.ffMinutes || null === JI.ffMinutes ? null : II.ffMinutes + JI.ffMinutes;
        return {
          ...II,
          ffAt: Math.max(II.ffAt, JI.ffAt),
          ffMinutes: iI
        }
      }
      if ("achievements" === II.ffKind && "achievements" === JI.ffKind) {
        const iI = Array.from(new Set([...II.ffKeys, ...JI.ffKeys])).slice(0, pI.d);
        return {
          ...II,
          ffAt: Math.max(II.ffAt, JI.ffAt),
          ffKeys: iI,
          ffCount: II.ffCount + JI.ffCount
        }
      }
      return II
    }

    function kI(II) {
      const JI = [],
        iI = new Map;
      for (const pI of function(II) {
          return II.map((II => {
            if ("streakMilestone" !== II.ffKind && "streakLost" !== II.ffKind || II.ffAt % rI.i !== rI.i - 1) return II;
            const JI = new Date(II.ffAt),
              iI = new Date(JI.getUTCFullYear(), JI.getUTCMonth(), JI.getUTCDate(), 12).getTime();
            return {
              ...II,
              ffAt: Math.min(II.ffAt, iI)
            }
          })).sort(((II, JI) => JI.ffAt - II.ffAt))
        }(II)) {
        const II = uI(pI),
          rI = null === II ? void 0 : iI.get(II);
        void 0 === rI ? (null !== II && iI.set(II, JI.length), JI.push(pI)) : JI[rI] = xI(JI[rI], pI)
      }
      return JI
    }

    function eI(II) {
      const JI = [];
      for (const iI of II) {
        const II = MI(iI.ffAt),
          pI = JI[JI.length - 1];
        (null === pI || void 0 === pI ? void 0 : pI.dayStart) === II ? pI.entries.push(iI) : JI.push({
          dayStart: II,
          entries: [iI]
        })
      }
      return JI
    }

    function PI(II, JI, iI, pI) {
      const rI = MI(pI);
      if (iI >= rI) return II("friendsFeed:today");
      const mI = new Date(rI);
      return mI.setDate(mI.getDate() - 1), iI >= mI.getTime() ? II("friendsFeed:yesterday") : new Date(iI).toLocaleDateString(JI, {
        weekday: "short",
        month: "short",
        day: "numeric"
      })
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);