export const id = 314;
export const ids = [314];
export const modules = {
  41648: (DD, JD, FD) => {
    FD.r(JD), FD.d(JD, {
      default: () => ZD
    });
    var kD = FD(1319),
      sD = FD.n(kD),
      UD = FD(66),
      xD = FD(1952),
      dD = FD(1311),
      uD = FD(128),
      pD = FD(1447),
      zD = FD(2736),
      jD = FD(6352),
      tD = FD(1942),
      eD = FD(6334),
      yD = FD(1788),
      hD = FD(6275),
      rD = FD(1349);
    const GD = 2;

    function BD(DD) {
      return "firstPartyGame" === DD.type ? {
        type: "game",
        gameNameWithVariation: DD.gameNameWithVariation
      } : {
        type: "preview",
        preview: DD.preview
      }
    }

    function LD(DD) {
      let {
        game: JD,
        showPlaceholder: FD
      } = DD;
      return null !== JD ? (0, rD.jsx)(hD.h, {
        source: BD(JD),
        gameWidth: "100%",
        useLongRatio: !0,
        entrySource: "customGamePlace"
      }) : FD ? (0, rD.jsx)(hD.e, {
        gameWidth: "100%",
        useLongRatio: !0
      }) : null
    }

    function SD(DD) {
      var JD;
      let {
        category: FD,
        title: kD,
        tintColour: sD,
        layout: UD,
        gameCount: xD,
        games: dD,
        landscape: uD = !1
      } = DD;
      const pD = null !== (JD = null === dD || void 0 === dD ? void 0 : dD.slice(0, xD)) && void 0 !== JD ? JD : [],
        zD = {
          "--custom-game-place-tint": sD
        },
        jD = UD.bigTiles ? "calc(var(--custom-game-place-tile-width) * 2 + var(--custom-game-place-inner-gap))" : "var(--custom-game-place-tile-width)",
        eD = UD.bigTiles ? 1 : GD;
      return (0, rD.jsxs)("div", {
        className: "CustomGamePlacePanel AnimFadeIn",
        style: zD,
        children: [(0, rD.jsx)("h2", {
          className: "CustomGamePlacePanelHeading",
          children: (0, rD.jsxs)(tD.LinkPreserveSearch, {
            to: `/custom-games/${encodeURIComponent(FD)}`,
            className: "CustomGamePlacePanelTitle SmallTextBold",
            children: [(0, rD.jsx)("span", {
              children: kD
            }), (0, rD.jsx)(yD.e, {
              name: "arrow-up"
            })]
          })
        }), (0, rD.jsx)("div", {
          className: "CustomGamePlacePanelGames",
          style: {
            gridTemplateColumns: `repeat(${uD?UD.columnCount:eD}, ${uD?jD:"minmax(0, 1fr)"})`,
            rowGap: uD && UD.bigTiles ? "calc(var(--custom-game-place-inner-gap) * 5 / 3)" : void 0
          },
          children: Array.from({
            length: xD
          }, ((DD, JD) => {
            var FD;
            return (0, rD.jsx)(LD, {
              game: null !== (FD = pD[JD]) && void 0 !== FD ? FD : null,
              showPlaceholder: !dD
            }, JD)
          }))
        })]
      })
    }
    const fD = {
      parkourPlace: DD => (0, rD.jsxs)("div", {
        className: "CustomGamePlaceMosaic CustomGamePlaceMosaicLandscape AnimFadeIn",
        children: [(0, rD.jsxs)("div", {
          className: "CustomGamePlaceUpper",
          children: [(0, rD.jsxs)("div", {
            className: "CustomGamePlaceMain",
            children: [(0, rD.jsxs)("div", {
              className: "CustomGamePlaceRow",
              children: [DD(0), DD(2)]
            }), DD(1)]
          }), DD(4)]
        }), (0, rD.jsxs)("div", {
          className: "CustomGamePlaceRow",
          children: [DD(3), DD(5)]
        })]
      }),
      holidayPlace: DD => (0, rD.jsx)("div", {
        className: "CustomGamePlaceMosaic CustomGamePlaceMosaicLandscape HolidayPlaceMosaic AnimFadeIn",
        children: (0, rD.jsxs)("div", {
          className: "CustomGamePlaceRow",
          children: [DD(0), DD(1)]
        })
      })
    };

    function nD(DD) {
      let {
        place: JD,
        categories: FD
      } = DD;
      return fD[JD]((DD => {
        const JD = FD[DD];
        return (0, rD.jsx)(SD, {
          ...JD,
          landscape: !0
        }, JD.id)
      }))
    }
    const qD = {
      parkourPlace: [{
        columnCount: 2
      }, {
        columnCount: 6
      }, {
        columnCount: 4
      }, {
        columnCount: 3
      }, {
        columnCount: 1
      }, {
        columnCount: 4
      }],
      holidayPlace: [{
        columnCount: 1,
        bigTiles: !0
      }, {
        columnCount: 5
      }]
    };
    var ID = FD(1377),
      cD = FD(41642);
    const CD = !1;

    function ZD() {
      var DD;
      const {
        t: JD
      } = (0, pD.I)(), FD = (0, xD.u)(), kD = (0, ID.m)(), yD = (0, eD.d)({
        refresh: !0
      }), hD = function(DD) {
        const [JD, FD] = (0, UD.useState)((() => Date.now())), kD = (0, dD.x)(DD) ? (0, dD.l)(DD, JD) : null;
        return (0, UD.useEffect)((() => {
          if (null === kD) return;
          const DD = setTimeout((() => {
            FD(Date.now())
          }), Math.min(kD, zD.c));
          return () => {
            clearTimeout(DD)
          }
        }), [kD]), CD && (0, dD.x)(DD) ? (0, dD.u)(DD, JD) : null
      }(FD.customGamePlace), GD = FD.customGamePlace;
      if (!(0, dD.x)(GD)) return (0, rD.jsx)(tD.NavigatePreserveSearch, {
        to: "/"
      });
      const BD = uD.b[GD],
        LD = dD.d[GD],
        fD = null !== (DD = null === yD || void 0 === yD ? void 0 : yD[GD]) && void 0 !== DD ? DD : null,
        ZD = qD[GD],
        VD = LD.map(((DD, FD) => {
          var kD;
          return {
            id: DD.id,
            category: DD.category,
            title: JD(DD.displayTranslationKey),
            tintColour: DD.tintColour,
            layout: ZD[FD],
            gameCount: DD.maxGames,
            games: null !== (kD = null === fD || void 0 === fD ? void 0 : fD[DD.id]) && void 0 !== kD ? kD : null
          }
        }));
      return (0, rD.jsxs)("div", {
        className: sD()("CustomGamePlaceContainer", "AnimFadeIn", {
          HolidayPlace: "holidayPlace" === GD
        }),
        children: [(0, rD.jsx)("div", {
          className: "BackgroundImage",
          style: {
            backgroundImage: `url(/textures/games/${GD}/${BD.largePicture}.png)`
          }
        }), (0, rD.jsx)("h1", {
          className: "VisuallyHidden",
          children: JD(BD.title)
        }), (0, rD.jsx)("div", {
          className: "CustomGamePlaceHeaderContainer",
          children: (0, rD.jsx)(jD.d, {
            onClick: () => (0, tD.navigatePreserveSearch)("/"),
            children: JD("homePage:backToGames")
          })
        }), !kD && (0, rD.jsx)(nD, {
          place: GD,
          categories: VD
        }), kD && (0, rD.jsx)("div", {
          className: sD()("CustomGamePlaceMosaic", "CustomGamePlaceMosaicPortrait"),
          children: VD.map((DD => (0, rD.jsx)(SD, {
            ...DD
          }, DD.id)))
        }), null !== hD && (0, rD.jsx)(cD.e, {
          eventName: hD,
          inPlace: !0
        })]
      })
    }
  },
  41642: (DD, JD, FD) => {
    FD.d(JD, {
      e: () => SD
    });
    var kD = FD(1530),
      sD = FD(1313),
      UD = FD(1319),
      xD = FD.n(UD),
      dD = FD(66),
      uD = FD(1927),
      pD = FD(4801),
      zD = FD(1447),
      jD = FD(3945),
      tD = FD(1875),
      eD = FD(4724),
      yD = FD(4467),
      hD = FD(4850),
      rD = FD(1385),
      GD = FD(1349);
    const BD = 15e3,
      LD = 2500;

    function SD(DD) {
      var JD;
      let {
        eventName: FD,
        inPlace: UD = !1,
        children: SD
      } = DD;
      const {
        t: nD
      } = (0, zD.I)(), qD = sD.c[FD], [ID, cD] = (0, dD.useState)((() => Date.now() >= qD.endsAt.getTime())), [CD, ZD] = (0, dD.useState)("overall"), VD = function(DD, JD) {
        const {
          userContext: FD,
          isUserContextUpdating: kD
        } = (0, rD.b)(), sD = `${DD}:${JD}`, [UD, xD] = (0, dD.useState)({
          requestKey: sD,
          leaderboard: {
            status: "loading"
          }
        });
        return (0, dD.useEffect)((() => {
          if (kD) return;
          let UD, dD = !1;
          const pD = async () => {
            if ("visible" === document.visibilityState) try {
              const kD = await uD.b.getGameEventLeaderboard(FD, {
                event: DD,
                scope: JD
              });
              dD || xD({
                requestKey: sD,
                leaderboard: {
                  status: "loaded",
                  leaderboard: kD
                }
              })
            } catch {
              dD || xD((DD => DD.requestKey === sD && "loaded" === DD.leaderboard.status ? DD : {
                requestKey: sD,
                leaderboard: {
                  status: "unavailable"
                }
              }))
            }
            dD || (UD = setTimeout(pD, BD))
          };
          return pD(), () => {
            dD = !0, clearTimeout(UD)
          }
        }), [DD, JD, sD, FD, kD]), UD.requestKey === sD ? UD.leaderboard : {
          status: "loading"
        }
      }(FD, CD), bD = function(DD) {
        const JD = (0, dD.useRef)(null),
          FD = (0, dD.useRef)(0),
          kD = (0, dD.useRef)(),
          [sD, UD] = (0, dD.useState)({});
        return (0, dD.useEffect)((() => {
          const sD = null === DD || void 0 === DD ? void 0 : DD.entries;
          if (!sD) return;
          const xD = new Map(sD.map((DD => [DD.player.name, DD.value]))),
            dD = JD.current;
          if (JD.current = xD, null === dD) return;
          const uD = {};
          for (const [DD, JD] of xD) {
            const kD = dD.get(DD);
            void 0 !== kD && JD > kD && (uD[DD] = {
              amount: JD - kD,
              key: FD.current++
            })
          }
          0 !== Object.keys(uD).length && (UD(uD), clearTimeout(kD.current), kD.current = setTimeout((() => {
            UD({})
          }), LD))
        }), [DD]), (0, dD.useEffect)((() => () => {
          clearTimeout(kD.current)
        }), []), sD
      }("loaded" === VD.status ? VD.leaderboard : null), TD = function(DD) {
        const [JD, FD] = (0, dD.useState)(null), kD = "loaded" === DD.status ? DD.leaderboard.goalProgress : void 0;
        return (0, dD.useEffect)((() => {
          kD && FD(kD)
        }), [kD]), JD
      }(VD), iD = jD.h[`profileEffect_${qD.prizePack}`], mD = iD ? null : (0, pD.e)(qD.prizePack);
      if (ID) return null;
      const KD = "loaded" === VD.status ? VD.leaderboard : null,
        ED = null !== (JD = null === KD || void 0 === KD ? void 0 : KD.entries) && void 0 !== JD ? JD : null,
        YD = null !== KD && void 0 !== KD && KD.own && null !== ED && !ED.some((DD => DD.isOwn)) ? KD.own : null;
      return (0, GD.jsx)("section", {
        className: xD()("GameEventPanel", "AnimFadeIn", {
          GameEventPanelInPlace: UD
        }),
        children: (0, GD.jsxs)(kD.e, {
          level: 3,
          size: "medium",
          className: "GameEventPanelCard",
          children: [(0, GD.jsxs)("div", {
            className: "GameEventPanelInfo",
            children: [(0, GD.jsxs)("div", {
              className: "GameEventPanelStatus",
              children: [(0, GD.jsxs)("span", {
                className: "GameEventPanelLive",
                children: [(0, GD.jsx)("span", {
                  className: "GameEventPanelLiveDot"
                }), nD("gameEvents:live")]
              }), (0, GD.jsxs)("span", {
                className: "GameEventPanelEndsIn",
                children: [nD("gameEvents:endsIn"), (0, GD.jsx)(yD.d, {
                  toTime: qD.endsAt,
                  onReachEndOfCountdown: () => {
                    cD(!0)
                  }
                })]
              })]
            }), (0, GD.jsx)("h2", {
              className: "GameEventPanelTitle",
              children: nD(qD.titleKey)
            }), qD.descriptionKey && (0, GD.jsx)("p", {
              className: "GameEventPanelDescription",
              children: nD(qD.descriptionKey)
            }), (0, GD.jsxs)("div", {
              className: "GameEventPanelPrize",
              children: [(0, GD.jsxs)("div", {
                className: "GameEventPanelPrizeSummary",
                children: [(iD || mD) && (0, GD.jsxs)("div", {
                  className: "GameEventPanelPrizePreview",
                  children: [iD && (0, GD.jsx)(iD, {}), mD && (0, GD.jsx)("img", {
                    className: "GameEventPanelPrizeImage",
                    src: mD,
                    alt: ""
                  })]
                }), (0, GD.jsxs)("div", {
                  className: "GameEventPanelPrizeText",
                  children: [(0, GD.jsx)("div", {
                    className: "GameEventPanelPrizeLabel",
                    children: nD("gameEvents:prize")
                  }), (0, GD.jsx)("div", {
                    className: "GameEventPanelPrizeName",
                    children: nD(qD.prizeNameKey)
                  })]
                })]
              }), (0, GD.jsx)(fD, {
                event: qD,
                progress: TD
              })]
            })]
          }), (0, GD.jsxs)("div", {
            className: "GameEventPanelLeaderboard",
            children: [(0, GD.jsxs)("div", {
              className: "GameEventPanelLeaderboardHeader",
              children: [(0, GD.jsx)("h3", {
                className: "GameEventPanelLeaderboardTitle",
                children: nD(qD.leaderboard.titleKey)
              }), (0, GD.jsx)(hD.c, {
                ariaLabel: nD("gameEvents:leaderboardScope"),
                options: sD.b.map((DD => ({
                  value: DD,
                  label: nD(`gameEvents:${DD}Scope`)
                }))),
                value: CD,
                onChange: ZD
              })]
            }), "loading" === VD.status && (0, GD.jsx)("div", {
              className: "GameEventPanelLeaderboardLoader AnimFadeIn",
              children: (0, GD.jsx)(tD.c, {})
            }), ("unavailable" === VD.status || "loaded" === VD.status && null === ED) && (0, GD.jsx)("div", {
              className: "GameEventPanelLeaderboardMessage",
              children: nD("gameEvents:leaderboardUnavailable")
            }), null !== ED && 0 === ED.length && (0, GD.jsx)("div", {
              className: "GameEventPanelLeaderboardMessage",
              children: nD("friends" === CD ? "gameEvents:friendsLeaderboardEmpty" : "gameEvents:leaderboardEmpty")
            }), null !== ED && ED.length > 0 && (0, GD.jsx)("ol", {
              className: "GameEventPanelRows",
              children: ED.map((DD => {
                const JD = bD[DD.player.name];
                return (0, GD.jsxs)("li", {
                  className: xD()("GameEventPanelRow", {
                    GameEventPanelRowOwn: DD.isOwn,
                    GameEventPanelRowTop: DD.rank <= 3
                  }),
                  children: [(0, GD.jsxs)("span", {
                    className: "GameEventPanelRank",
                    children: ["#", DD.rank]
                  }), (0, GD.jsx)("div", {
                    className: "GameEventPanelPlayer",
                    children: (0, GD.jsx)(eD.d, {
                      playerSocialPreview: {
                        ...DD.player,
                        location: {
                          status: "offline"
                        }
                      },
                      showLocation: !1
                    })
                  }), void 0 !== JD && (0, GD.jsxs)("span", {
                    className: "GameEventPanelGain",
                    children: ["+", JD.amount.toLocaleString()]
                  }, JD.key), (0, GD.jsx)("span", {
                    className: "GameEventPanelScore",
                    children: DD.value.toLocaleString()
                  })]
                }, DD.player.name)
              }))
            }), YD && (0, GD.jsxs)("div", {
              className: "GameEventPanelRow GameEventPanelRowOwn GameEventPanelOwnRow",
              children: [(0, GD.jsxs)("span", {
                className: "GameEventPanelRank",
                children: ["#", YD.rank.toLocaleString()]
              }), (0, GD.jsx)("span", {
                className: "GameEventPanelPlayer",
                children: nD("gameEvents:yourPlace")
              }), (0, GD.jsx)("span", {
                className: "GameEventPanelScore",
                children: YD.value.toLocaleString()
              })]
            })]
          }), SD]
        })
      })
    }

    function fD(DD) {
      let {
        event: JD,
        progress: FD
      } = DD;
      const {
        t: kD
      } = (0, zD.I)(), sD = null !== FD && JD.prizeGoals.some(((DD, JD) => FD[JD] >= DD.target));
      let UD = 1 === JD.prizeGoals.length ? "gameEvents:goalHeading" : "gameEvents:goalsHeading";
      return sD && (UD = "gameEvents:prizeEarned"), (0, GD.jsxs)("div", {
        className: "GameEventPanelGoals",
        children: [(0, GD.jsx)("div", {
          className: "GameEventPanelGoalsHeading",
          children: kD(UD)
        }), (0, GD.jsx)("div", {
          className: "GameEventPanelGoalRow",
          children: JD.prizeGoals.map(((DD, JD) => {
            const sD = null === FD ? null : Math.min(FD[JD], DD.target);
            return (0, GD.jsxs)(dD.Fragment, {
              children: [JD > 0 && (0, GD.jsx)("div", {
                className: "GameEventPanelGoalsOr",
                children: kD("gameEvents:goalsOr")
              }), (0, GD.jsxs)("div", {
                className: xD()("GameEventPanelGoal", {
                  GameEventPanelGoalDone: sD === DD.target
                }),
                children: [(0, GD.jsx)("span", {
                  className: "GameEventPanelGoalLabel",
                  children: kD(DD.labelKey)
                }), (0, GD.jsxs)("div", {
                  className: "GameEventPanelGoalBar",
                  children: [(0, GD.jsx)("div", {
                    className: "GameEventPanelGoalBarFill",
                    style: {
                      width: (null !== sD && void 0 !== sD ? sD : 0) / DD.target * 100 + "%"
                    }
                  }), null !== sD && (0, GD.jsxs)("span", {
                    className: "GameEventPanelGoalCount",
                    children: [sD.toLocaleString(), " / ", DD.target.toLocaleString()]
                  })]
                })]
              })]
            }, DD.board)
          }))
        })]
      })
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);