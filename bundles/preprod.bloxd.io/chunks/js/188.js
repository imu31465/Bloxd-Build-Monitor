export const id = 188;
export const ids = [188];
export const modules = {
  43600: (ee, Pe, Ne) => {
    Ne.r(Pe), Ne.d(Pe, {
      FriendsFeedList: () => ne,
      default: () => pe
    });
    var Me = Ne(64),
      qe = Ne(1373),
      ye = Ne.n(qe),
      Ye = Ne(459),
      te = Ne(783),
      le = Ne(4464),
      se = Ne(2066),
      Qe = Ne(1535),
      xe = Ne(5113),
      Re = Ne(1623),
      Le = Ne(4205),
      me = Ne(3005),
      he = Ne(2028),
      ue = Ne(1874),
      He = Ne(1449),
      Xe = Ne(10115),
      de = Ne(3123);
    var Ve = Ne(7622),
      Fe = Ne(1411);
    const Se = 5,
      Ze = 10,
      je = (0, le.c)() ? () => Promise.all([Ne.e(275), Ne.e(274)]).then((() => Ne(56007))) : null;

    function Ke(ee, Pe) {
      return "achievements" === ee.ffKind && Pe ? ee.ffKeys.filter((ee => null !== Pe.getFriendsFeedAchievementTitle(ee))) : []
    }

    function ze(ee) {
      let {
        entry: Pe,
        achievements: Ne,
        listed: Me
      } = ee;
      const qe = Me ? void 0 : Ke(Pe, Ne)[0],
        ye = void 0 !== qe && !0 === (null === Ne || void 0 === Ne ? void 0 : Ne.hasFriendsFeedAchievementIcon(qe)) ? qe : void 0;
      if (void 0 !== ye && Ne) return (0, Fe.jsx)("span", {
        className: "PlayerProfileFriendsFeedRowKind PlayerProfileFriendsFeedRowAchievement",
        children: (0, Fe.jsx)(Ne.FriendsFeedAchievementIcon, {
          achievementKey: ye
        })
      });
      const Ye = "played" === Pe.ffKind && null !== Pe.ffMinutes ? "stopwatch" : Xe.e[Pe.ffKind];
      return (0, Fe.jsx)("span", {
        className: `PlayerProfileFriendsFeedRowKind PlayerProfileFriendsFeedRowKind-${Pe.ffKind}`,
        children: (0, Fe.jsx)(ue.b, {
          name: Ye
        })
      })
    }

    function We(ee) {
      let {
        entry: Pe,
        achievements: Ne,
        beyondNamed: Me
      } = ee;
      const {
        t: qe
      } = (0, Qe.D)(), ye = Ke(Pe, Ne);
      if ("achievements" !== Pe.ffKind || !Ne || 0 === ye.length) return null;
      if (1 === ye.length) return (0, Fe.jsx)("div", {
        className: "PlayerProfileFriendsFeedRowAchievementSingle",
        children: Ne.getFriendsFeedAchievementDescription(ye[0])
      });
      const Ye = Me ? ye.slice(1) : ye,
        te = Pe.ffCount - ye.length;
      return (0, Fe.jsxs)("ul", {
        className: "PlayerProfileFriendsFeedRowAchievements",
        children: [Ye.map((ee => (0, Fe.jsxs)("li", {
          className: "PlayerProfileFriendsFeedRowAchievementItem",
          children: [Ne.hasFriendsFeedAchievementIcon(ee) ? (0, Fe.jsx)(Ne.FriendsFeedAchievementIcon, {
            achievementKey: ee
          }) : (0, Fe.jsx)("span", {
            className: "PlayerProfileFriendsFeedRowKind PlayerProfileFriendsFeedRowKind-achievements",
            children: (0, Fe.jsx)(ue.b, {
              name: Xe.e.achievements
            })
          }), (0, Fe.jsxs)("span", {
            className: "PlayerProfileFriendsFeedRowAchievementText",
            children: [(0, Fe.jsx)("span", {
              className: "PlayerProfileFriendsFeedRowAchievementTitle",
              children: Ne.getFriendsFeedAchievementTitle(ee)
            }), (0, Fe.jsx)("span", {
              className: "PlayerProfileFriendsFeedRowAchievementDescription",
              children: Ne.getFriendsFeedAchievementDescription(ee)
            })]
          })]
        }, ee))), te > 0 && (0, Fe.jsx)("li", {
          className: "PlayerProfileFriendsFeedRowAchievementMore",
          children: qe("friendsFeed:andMore", {
            count: te
          })
        })]
      })
    }
    const ke = (0, Me.memo)((function(ee) {
      let {
        entry: Pe,
        player: Ne,
        isYou: qe,
        names: ye,
        nowMs: te,
        achievements: le,
        expanded: se
      } = ee;
      const {
        t: xe,
        selectedLanguage: Re
      } = (0, Qe.D)(), Le = Ke(Pe, le).length, me = se && Le >= 2, [he, ue] = (0, Me.useState)(!1), He = !me && Le >= 2, de = (0, Xe.h)(xe, Pe, qe, me ? function(ee) {
        return {
          ...ee,
          achievementTitle: () => null
        }
      }(ye) : ye), Ve = "homePage:profileTimeAgo", Se = "streakMilestone" === Pe.ffKind || "streakLost" === Pe.ffKind ? null : xe(Ve, {
        time: (0, Ye.db)((0, Qe.s)(Re.code, Ve), Pe.ffAt, te)
      });
      return (0, Fe.jsxs)("li", {
        className: "PlayerProfileFriendsFeedRow",
        children: [(0, Fe.jsx)(De, {
          player: Ne,
          isYou: qe
        }), (0, Fe.jsx)(ze, {
          entry: Pe,
          achievements: le,
          listed: me
        }), (0, Fe.jsx)("span", {
          className: "PlayerProfileFriendsFeedRowText",
          children: (0, Xe.m)(xe, de).map(((ee, Pe) => {
            if ("ffText" in ee) return (0, Fe.jsx)("span", {
              children: ee.ffText
            }, Pe);
            if ("more" === ee.ffSlot) {
              const ee = xe("friendsFeed:achievementMore", {
                count: de.values.count
              });
              return He ? (0, Fe.jsx)("button", {
                type: "button",
                className: "PlayerProfileFriendsFeedAchievementMore",
                "aria-expanded": he,
                onClick: () => {
                  ue((ee => !ee))
                },
                children: ee
              }, Pe) : (0, Fe.jsx)("span", {
                children: ee
              }, Pe)
            }
            return "player" === ee.ffSlot ? (0, Fe.jsx)(Je, {
              player: Ne,
              isYou: qe
            }, Pe) : (0, Fe.jsx)(ve, {
              game: de.game
            }, Pe)
          }))
        }), null !== Se && (0, Fe.jsx)("span", {
          className: "PlayerProfileFriendsFeedRowTime",
          children: Se
        }), (se || He && he) && (0, Fe.jsx)(We, {
          entry: Pe,
          achievements: le,
          beyondNamed: !se
        })]
      })
    }));

    function De(ee) {
      var Pe;
      let {
        player: Ne,
        isYou: Me
      } = ee;
      const qe = (0, Fe.jsx)(Le.e, {
        cosmetics: null !== (Pe = null === Ne || void 0 === Ne ? void 0 : Ne.ffCosmetics) && void 0 !== Pe ? Pe : {}
      });
      return Me || !Ne ? (0, Fe.jsx)("span", {
        className: "PlayerProfileFriendsFeedRowHead",
        children: qe
      }) : (0, Fe.jsx)(he.LinkPreserveSearch, {
        className: "PlayerProfileFriendsFeedRowHead",
        to: (0, te.j)({
          urlId: Ne.ffUrlId,
          name: Ne.ffName
        }),
        tabIndex: -1,
        "aria-hidden": !0,
        children: qe
      })
    }

    function Je(ee) {
      let {
        player: Pe,
        isYou: Ne
      } = ee;
      const {
        t: Me
      } = (0, Qe.D)();
      return Ne || !Pe ? (0, Fe.jsx)("span", {
        className: "PlayerProfileFriendsFeedName",
        children: Ne ? Me("friendsFeed:you") : "?"
      }) : (0, Fe.jsx)(he.LinkPreserveSearch, {
        className: "PlayerProfileFriendsFeedName PlayerProfileFriendsFeedLink",
        to: (0, te.j)({
          urlId: Pe.ffUrlId,
          name: Pe.ffName
        }),
        children: Pe.ffName
      })
    }

    function ve(ee) {
      let {
        game: Pe
      } = ee;
      return Pe ? null === Pe.path ? (0, Fe.jsx)("span", {
        className: "PlayerProfileFriendsFeedGame",
        children: Pe.name
      }) : (0, Fe.jsx)(he.LinkPreserveSearch, {
        className: "PlayerProfileFriendsFeedGame PlayerProfileFriendsFeedLink",
        to: Pe.path,
        children: Pe.name
      }) : null
    }

    function pe(ee) {
      let {
        feed: Pe
      } = ee;
      return 0 === Pe.entries.length ? null : (0, Fe.jsx)(Ae, {
        feed: Pe
      })
    }

    function Ae(ee) {
      let {
        feed: Pe
      } = ee;
      const {
        t: Ne
      } = (0, Qe.D)(), [qe, ye] = (0, Me.useState)(Se), Ye = (0, Me.useMemo)((() => (0, Xe.k)(Pe.entries)), [Pe]), te = qe >= Ye.length;
      return (0, Fe.jsxs)("section", {
        className: "PlayerProfileFriendsFeed",
        children: [(0, Fe.jsx)("h2", {
          className: "PlayerProfileSectionTitle SmallTextBold",
          children: Ne(Pe.isOwn ? "friendsFeed:title" : "friendsFeed:friendTitle")
        }), (0, Fe.jsx)(ne, {
          feed: Pe,
          entries: Ye.slice(0, Pe.isOwn ? Se : qe),
          expanded: !1
        }), Ye.length > Se && (Pe.isOwn ? (0, Fe.jsx)(he.LinkPreserveSearch, {
          className: "PlayerProfileFriendsFeedSeeAll",
          to: Ve.b,
          children: Ne("friendsFeed:seeAll")
        }) : (0, Fe.jsx)(me.d, {
          className: "PlayerProfileFriendsFeedMore",
          onClick: () => {
            ye((ee => te ? Se : ee + Ze))
          },
          children: Ne(te ? "homePage:seeLess" : "homePage:seeMore")
        }))]
      })
    }

    function ne(ee) {
      let {
        feed: Pe,
        entries: Ne,
        expanded: qe
      } = ee;
      const {
        t: Ye,
        selectedLanguage: te
      } = (0, Qe.D)(), le = function() {
        const [ee, Pe] = (0, Me.useState)(null);
        return (0, Me.useEffect)((() => {
          let ee = !1;
          return null === je || void 0 === je || je().then((Ne => {
            ee || Pe(Ne)
          })).catch((ee => {
            console.error("Failed to load achievement titles", ee)
          })), () => {
            ee = !0
          }
        }), []), ee
      }(), Le = Pe.fetchedAt, me = (0, Me.useMemo)((() => ({
        bloxdGame: ee => function(ee, Pe) {
          const Ne = (0, de.p)(Pe),
            Me = (0, de.b)(ee, Ne);
          return null === Me ? null : {
            name: Me,
            path: "classic_worlds" === Ne ? null : (0, se.y)(Ne)
          }
        }(Ye, ee),
        customGamePath: se.m,
        achievementTitle: ee => {
          var Pe;
          return null !== (Pe = null === le || void 0 === le ? void 0 : le.getFriendsFeedAchievementTitle(ee)) && void 0 !== Pe ? Pe : null
        },
        formatMinutes: xe.d
      })), [te.code, le]), he = Pe.viewerName.toLowerCase(), ue = (0, Xe.j)(Ne), Ve = (0, Qe.s)(te.code, "friendsFeed:today"), Se = (0, He.q)();
      return (0, Fe.jsx)(Re.e, {
        level: 2,
        surface: "panel",
        className: ye()("PlayerProfileFriendsFeedList", {
          PlayerProfileFriendsFeedListPortrait: Se
        }),
        children: ue.map((ee => (0, Fe.jsxs)("div", {
          className: "PlayerProfileFriendsFeedDay",
          children: [(0, Fe.jsx)("div", {
            className: "PlayerProfileFriendsFeedDayLabel SmallTextLight",
            children: (0, Xe.f)(Ye, Ve, ee.dayStart, Le)
          }), (0, Fe.jsx)("ul", {
            className: "PlayerProfileFriendsFeedRows",
            children: ee.entries.map(((ee, Ne) => {
              const Me = Pe.players[ee.ffPlayer];
              return (0, Fe.jsx)(ke, {
                entry: ee,
                player: Me,
                isYou: (null === Me || void 0 === Me ? void 0 : Me.ffName.toLowerCase()) === he,
                names: me,
                nowMs: Le,
                achievements: le,
                expanded: qe
              }, `${ee.ffKind}|${ee.ffPlayer}|${ee.ffAt}|${Ne}`)
            }))
          })]
        }, ee.dayStart)))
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
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);