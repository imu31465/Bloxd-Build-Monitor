export const id = 294;
export const ids = [294];
export const modules = {
  40022: (TT, wT, NT) => {
    NT.r(wT), NT.d(wT, {
      default: () => bT
    });
    var dT = NT(1318),
      yT = NT.n(dT),
      rT = NT(78),
      xT = NT(1901),
      YT = NT(1307),
      GT = NT(143),
      oT = NT(1414),
      VT = NT(2514),
      hT = NT(1828),
      mT = NT(1891),
      WT = NT(6092),
      BT = NT(1763),
      FT = NT(6038),
      RT = NT(1513);
    const ST = 2;

    function AT(TT) {
      return "firstPartyGame" === TT.type ? {
        type: "game",
        gameNameWithVariation: TT.gameNameWithVariation
      } : {
        type: "preview",
        preview: TT.preview
      }
    }

    function DT(TT) {
      let {
        game: wT,
        showPlaceholder: NT
      } = TT;
      return null !== wT ? (0, RT.jsx)(FT.g, {
        source: AT(wT),
        gameWidth: "100%",
        useLongRatio: !0,
        entrySource: "customGamePlace"
      }) : NT ? (0, RT.jsx)(FT.c, {
        gameWidth: "100%",
        useLongRatio: !0
      }) : null
    }

    function MT(TT) {
      var wT;
      let {
        category: NT,
        title: dT,
        tintColour: yT,
        layout: rT,
        gameCount: xT,
        games: YT,
        landscape: GT = !1
      } = TT;
      const oT = null !== (wT = null === YT || void 0 === YT ? void 0 : YT.slice(0, xT)) && void 0 !== wT ? wT : [],
        VT = {
          "--custom-game-place-tint": yT
        },
        hT = rT.bigTiles ? "calc(var(--custom-game-place-tile-width) * 2 + var(--custom-game-place-inner-gap))" : "var(--custom-game-place-tile-width)",
        WT = rT.bigTiles ? 1 : ST;
      return (0, RT.jsxs)("div", {
        className: "CustomGamePlacePanel AnimFadeIn",
        style: VT,
        children: [(0, RT.jsx)("h2", {
          className: "CustomGamePlacePanelHeading",
          children: (0, RT.jsxs)(mT.LinkPreserveSearch, {
            to: `/custom-games/${encodeURIComponent(NT)}`,
            className: "CustomGamePlacePanelTitle SmallTextBold",
            children: [(0, RT.jsx)("span", {
              children: dT
            }), (0, RT.jsx)(BT.d, {
              name: "arrow-up"
            })]
          })
        }), (0, RT.jsx)("div", {
          className: "CustomGamePlacePanelGames",
          style: {
            gridTemplateColumns: `repeat(${GT?rT.columnCount:WT}, ${GT?hT:"minmax(0, 1fr)"})`,
            rowGap: GT && rT.bigTiles ? "calc(var(--custom-game-place-inner-gap) * 5 / 3)" : void 0
          },
          children: Array.from({
            length: xT
          }, ((TT, wT) => {
            var NT;
            return (0, RT.jsx)(DT, {
              game: null !== (NT = oT[wT]) && void 0 !== NT ? NT : null,
              showPlaceholder: !YT
            }, wT)
          }))
        })]
      })
    }
    const uT = {
      parkourPlace: TT => (0, RT.jsxs)("div", {
        className: "CustomGamePlaceMosaic CustomGamePlaceMosaicLandscape AnimFadeIn",
        children: [(0, RT.jsxs)("div", {
          className: "CustomGamePlaceUpper",
          children: [(0, RT.jsxs)("div", {
            className: "CustomGamePlaceMain",
            children: [(0, RT.jsxs)("div", {
              className: "CustomGamePlaceRow",
              children: [TT(0), TT(2)]
            }), TT(1)]
          }), TT(4)]
        }), (0, RT.jsxs)("div", {
          className: "CustomGamePlaceRow",
          children: [TT(3), TT(5)]
        })]
      }),
      holidayPlace: TT => (0, RT.jsx)("div", {
        className: "CustomGamePlaceMosaic CustomGamePlaceMosaicLandscape HolidayPlaceMosaic AnimFadeIn",
        children: (0, RT.jsxs)("div", {
          className: "CustomGamePlaceRow",
          children: [TT(0), TT(1)]
        })
      })
    };

    function fT(TT) {
      let {
        place: wT,
        categories: NT
      } = TT;
      return uT[wT]((TT => {
        const wT = NT[TT];
        return (0, RT.jsx)(MT, {
          ...wT,
          landscape: !0
        }, wT.id)
      }))
    }
    const kT = {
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
    var XT = NT(1332),
      UT = NT(40013);
    const lT = !1;

    function bT() {
      var TT;
      const {
        t: wT
      } = (0, oT.G)(), NT = (0, xT.F)(), dT = (0, XT.l)(), BT = (0, WT.e)({
        refresh: !0
      }), FT = function(TT) {
        const [wT, NT] = (0, rT.useState)((() => Date.now())), dT = (0, YT.o)(TT) ? (0, YT.h)(TT, wT) : null;
        return (0, rT.useEffect)((() => {
          if (null === dT) return;
          const TT = setTimeout((() => {
            NT(Date.now())
          }), Math.min(dT, VT.b));
          return () => {
            clearTimeout(TT)
          }
        }), [dT]), lT && (0, YT.o)(TT) ? (0, YT.n)(TT, wT) : null
      }(NT.customGamePlace), ST = NT.customGamePlace;
      if (!(0, YT.o)(ST)) return (0, RT.jsx)(mT.NavigatePreserveSearch, {
        to: "/"
      });
      const AT = GT.c[ST],
        DT = YT.e[ST],
        uT = null !== (TT = null === BT || void 0 === BT ? void 0 : BT[ST]) && void 0 !== TT ? TT : null,
        bT = kT[ST],
        gT = DT.map(((TT, NT) => {
          var dT;
          return {
            id: TT.id,
            category: TT.category,
            title: wT(TT.displayTranslationKey),
            tintColour: TT.tintColour,
            layout: bT[NT],
            gameCount: TT.maxGames,
            games: null !== (dT = null === uT || void 0 === uT ? void 0 : uT[TT.id]) && void 0 !== dT ? dT : null
          }
        }));
      return (0, RT.jsxs)("div", {
        className: yT()("CustomGamePlaceContainer", "AnimFadeIn", {
          HolidayPlace: "holidayPlace" === ST
        }),
        children: [(0, RT.jsx)("div", {
          className: "BackgroundImage",
          style: {
            backgroundImage: `url(/textures/games/${ST}/${AT.largePicture}.png)`
          }
        }), (0, RT.jsx)("h1", {
          className: "VisuallyHidden",
          children: wT(AT.title)
        }), (0, RT.jsx)("div", {
          className: "CustomGamePlaceHeaderContainer",
          children: (0, RT.jsx)(hT.e, {
            onClick: () => (0, mT.navigatePreserveSearch)("/"),
            children: wT("homePage:backToGames")
          })
        }), !dT && (0, RT.jsx)(fT, {
          place: ST,
          categories: gT
        }), dT && (0, RT.jsx)("div", {
          className: yT()("CustomGamePlaceMosaic", "CustomGamePlaceMosaicPortrait"),
          children: gT.map((TT => (0, RT.jsx)(MT, {
            ...TT
          }, TT.id)))
        }), null !== FT && (0, RT.jsx)(UT.e, {
          eventName: FT,
          inPlace: !0
        })]
      })
    }
  },
  40013: (TT, wT, NT) => {
    NT.d(wT, {
      e: () => MT
    });
    var dT = NT(1501),
      yT = NT(1311),
      rT = NT(1318),
      xT = NT.n(rT),
      YT = NT(78),
      GT = NT(1876),
      oT = NT(4709),
      VT = NT(1414),
      hT = NT(3873),
      mT = NT(1842),
      WT = NT(4643),
      BT = NT(4381),
      FT = NT(4767),
      RT = NT(1337),
      ST = NT(1513);
    const AT = 15e3,
      DT = 2500;

    function MT(TT) {
      var wT;
      let {
        eventName: NT,
        inPlace: rT = !1,
        children: MT
      } = TT;
      const {
        t: fT
      } = (0, VT.G)(), kT = yT.g[NT], [XT, UT] = (0, YT.useState)((() => Date.now() >= kT.endsAt.getTime())), [lT, bT] = (0, YT.useState)("overall"), gT = function(TT, wT) {
        const {
          userContext: NT,
          isUserContextUpdating: dT
        } = (0, RT.b)(), yT = `${TT}:${wT}`, [rT, xT] = (0, YT.useState)({
          requestKey: yT,
          leaderboard: {
            status: "loading"
          }
        });
        return (0, YT.useEffect)((() => {
          if (dT) return;
          let rT, YT = !1;
          const oT = async () => {
            if ("visible" === document.visibilityState) try {
              const dT = await GT.e.getGameEventLeaderboard(NT, {
                event: TT,
                scope: wT
              });
              YT || xT({
                requestKey: yT,
                leaderboard: {
                  status: "loaded",
                  leaderboard: dT
                }
              })
            } catch {
              YT || xT((TT => TT.requestKey === yT && "loaded" === TT.leaderboard.status ? TT : {
                requestKey: yT,
                leaderboard: {
                  status: "unavailable"
                }
              }))
            }
            YT || (rT = setTimeout(oT, AT))
          };
          return oT(), () => {
            YT = !0, clearTimeout(rT)
          }
        }), [TT, wT, yT, NT, dT]), rT.requestKey === yT ? rT.leaderboard : {
          status: "loading"
        }
      }(NT, lT), eT = function(TT) {
        const wT = (0, YT.useRef)(null),
          NT = (0, YT.useRef)(0),
          dT = (0, YT.useRef)(),
          [yT, rT] = (0, YT.useState)({});
        return (0, YT.useEffect)((() => {
          const yT = null === TT || void 0 === TT ? void 0 : TT.entries;
          if (!yT) return;
          const xT = new Map(yT.map((TT => [TT.player.name, TT.value]))),
            YT = wT.current;
          if (wT.current = xT, null === YT) return;
          const GT = {};
          for (const [TT, wT] of xT) {
            const dT = YT.get(TT);
            void 0 !== dT && wT > dT && (GT[TT] = {
              amount: wT - dT,
              key: NT.current++
            })
          }
          0 !== Object.keys(GT).length && (rT(GT), clearTimeout(dT.current), dT.current = setTimeout((() => {
            rT({})
          }), DT))
        }), [TT]), (0, YT.useEffect)((() => () => {
          clearTimeout(dT.current)
        }), []), yT
      }("loaded" === gT.status ? gT.leaderboard : null), LT = function(TT) {
        const [wT, NT] = (0, YT.useState)(null), dT = "loaded" === TT.status ? TT.leaderboard.goalProgress : void 0;
        return (0, YT.useEffect)((() => {
          dT && NT(dT)
        }), [dT]), wT
      }(gT), ET = hT.e[`profileEffect_${kT.prizePack}`], iT = ET ? null : (0, oT.d)(kT.prizePack);
      if (XT) return null;
      const cT = "loaded" === gT.status ? gT.leaderboard : null,
        KT = null !== (wT = null === cT || void 0 === cT ? void 0 : cT.entries) && void 0 !== wT ? wT : null,
        jT = null !== cT && void 0 !== cT && cT.own && null !== KT && !KT.some((TT => TT.isOwn)) ? cT.own : null;
      return (0, ST.jsx)("section", {
        className: xT()("GameEventPanel", "AnimFadeIn", {
          GameEventPanelInPlace: rT
        }),
        children: (0, ST.jsxs)(dT.d, {
          level: 3,
          size: "medium",
          className: "GameEventPanelCard",
          children: [(0, ST.jsxs)("div", {
            className: "GameEventPanelInfo",
            children: [(0, ST.jsxs)("div", {
              className: "GameEventPanelStatus",
              children: [(0, ST.jsxs)("span", {
                className: "GameEventPanelLive",
                children: [(0, ST.jsx)("span", {
                  className: "GameEventPanelLiveDot"
                }), fT("gameEvents:live")]
              }), (0, ST.jsxs)("span", {
                className: "GameEventPanelEndsIn",
                children: [fT("gameEvents:endsIn"), (0, ST.jsx)(BT.c, {
                  toTime: kT.endsAt,
                  onReachEndOfCountdown: () => {
                    UT(!0)
                  }
                })]
              })]
            }), (0, ST.jsx)("h2", {
              className: "GameEventPanelTitle",
              children: fT(kT.titleKey)
            }), kT.descriptionKey && (0, ST.jsx)("p", {
              className: "GameEventPanelDescription",
              children: fT(kT.descriptionKey)
            }), (0, ST.jsxs)("div", {
              className: "GameEventPanelPrize",
              children: [(0, ST.jsxs)("div", {
                className: "GameEventPanelPrizeSummary",
                children: [(ET || iT) && (0, ST.jsxs)("div", {
                  className: "GameEventPanelPrizePreview",
                  children: [ET && (0, ST.jsx)(ET, {}), iT && (0, ST.jsx)("img", {
                    className: "GameEventPanelPrizeImage",
                    src: iT,
                    alt: ""
                  })]
                }), (0, ST.jsxs)("div", {
                  className: "GameEventPanelPrizeText",
                  children: [(0, ST.jsx)("div", {
                    className: "GameEventPanelPrizeLabel",
                    children: fT("gameEvents:prize")
                  }), (0, ST.jsx)("div", {
                    className: "GameEventPanelPrizeName",
                    children: fT(kT.prizeNameKey)
                  })]
                })]
              }), (0, ST.jsx)(uT, {
                event: kT,
                progress: LT
              })]
            })]
          }), (0, ST.jsxs)("div", {
            className: "GameEventPanelLeaderboard",
            children: [(0, ST.jsxs)("div", {
              className: "GameEventPanelLeaderboardHeader",
              children: [(0, ST.jsx)("h3", {
                className: "GameEventPanelLeaderboardTitle",
                children: fT(kT.leaderboard.titleKey)
              }), (0, ST.jsx)(FT.e, {
                ariaLabel: fT("gameEvents:leaderboardScope"),
                options: yT.d.map((TT => ({
                  value: TT,
                  label: fT(`gameEvents:${TT}Scope`)
                }))),
                value: lT,
                onChange: bT
              })]
            }), "loading" === gT.status && (0, ST.jsx)("div", {
              className: "GameEventPanelLeaderboardLoader AnimFadeIn",
              children: (0, ST.jsx)(mT.b, {})
            }), ("unavailable" === gT.status || "loaded" === gT.status && null === KT) && (0, ST.jsx)("div", {
              className: "GameEventPanelLeaderboardMessage",
              children: fT("gameEvents:leaderboardUnavailable")
            }), null !== KT && 0 === KT.length && (0, ST.jsx)("div", {
              className: "GameEventPanelLeaderboardMessage",
              children: fT("friends" === lT ? "gameEvents:friendsLeaderboardEmpty" : "gameEvents:leaderboardEmpty")
            }), null !== KT && KT.length > 0 && (0, ST.jsx)("ol", {
              className: "GameEventPanelRows",
              children: KT.map((TT => {
                const wT = eT[TT.player.name];
                return (0, ST.jsxs)("li", {
                  className: xT()("GameEventPanelRow", {
                    GameEventPanelRowOwn: TT.isOwn,
                    GameEventPanelRowTop: TT.rank <= 3
                  }),
                  children: [(0, ST.jsxs)("span", {
                    className: "GameEventPanelRank",
                    children: ["#", TT.rank]
                  }), (0, ST.jsx)("div", {
                    className: "GameEventPanelPlayer",
                    children: (0, ST.jsx)(WT.i, {
                      playerSocialPreview: {
                        ...TT.player,
                        location: {
                          status: "offline"
                        }
                      },
                      showLocation: !1
                    })
                  }), void 0 !== wT && (0, ST.jsxs)("span", {
                    className: "GameEventPanelGain",
                    children: ["+", wT.amount.toLocaleString()]
                  }, wT.key), (0, ST.jsx)("span", {
                    className: "GameEventPanelScore",
                    children: TT.value.toLocaleString()
                  })]
                }, TT.player.name)
              }))
            }), jT && (0, ST.jsxs)("div", {
              className: "GameEventPanelRow GameEventPanelRowOwn GameEventPanelOwnRow",
              children: [(0, ST.jsxs)("span", {
                className: "GameEventPanelRank",
                children: ["#", jT.rank.toLocaleString()]
              }), (0, ST.jsx)("span", {
                className: "GameEventPanelPlayer",
                children: fT("gameEvents:yourPlace")
              }), (0, ST.jsx)("span", {
                className: "GameEventPanelScore",
                children: jT.value.toLocaleString()
              })]
            })]
          }), MT]
        })
      })
    }

    function uT(TT) {
      let {
        event: wT,
        progress: NT
      } = TT;
      const {
        t: dT
      } = (0, VT.G)(), yT = null !== NT && wT.prizeGoals.some(((TT, wT) => NT[wT] >= TT.target));
      let rT = 1 === wT.prizeGoals.length ? "gameEvents:goalHeading" : "gameEvents:goalsHeading";
      return yT && (rT = "gameEvents:prizeEarned"), (0, ST.jsxs)("div", {
        className: "GameEventPanelGoals",
        children: [(0, ST.jsx)("div", {
          className: "GameEventPanelGoalsHeading",
          children: dT(rT)
        }), (0, ST.jsx)("div", {
          className: "GameEventPanelGoalRow",
          children: wT.prizeGoals.map(((TT, wT) => {
            const yT = null === NT ? null : Math.min(NT[wT], TT.target);
            return (0, ST.jsxs)(YT.Fragment, {
              children: [wT > 0 && (0, ST.jsx)("div", {
                className: "GameEventPanelGoalsOr",
                children: dT("gameEvents:goalsOr")
              }), (0, ST.jsxs)("div", {
                className: xT()("GameEventPanelGoal", {
                  GameEventPanelGoalDone: yT === TT.target
                }),
                children: [(0, ST.jsx)("span", {
                  className: "GameEventPanelGoalLabel",
                  children: dT(TT.labelKey)
                }), (0, ST.jsxs)("div", {
                  className: "GameEventPanelGoalBar",
                  children: [(0, ST.jsx)("div", {
                    className: "GameEventPanelGoalBarFill",
                    style: {
                      width: (null !== yT && void 0 !== yT ? yT : 0) / TT.target * 100 + "%"
                    }
                  }), null !== yT && (0, ST.jsxs)("span", {
                    className: "GameEventPanelGoalCount",
                    children: [yT.toLocaleString(), " / ", TT.target.toLocaleString()]
                  })]
                })]
              })]
            }, TT.board)
          }))
        })]
      })
    }
  }
};
Object.freeze(modules);
for (const TT in modules) Object.freeze(modules[TT]);