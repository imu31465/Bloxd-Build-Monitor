export const id = 320;
export const ids = [320];
export const modules = {
  42049: (II, JI, iI) => {
    iI.r(JI), iI.d(JI, {
      default: () => FI
    });
    var pI = iI(1427),
      rI = iI.n(pI),
      mI = iI(66),
      EI = iI(2089),
      gI = iI(1417),
      wI = iI(134),
      MI = iI(1566),
      uI = iI(2704),
      xI = iI(6638),
      kI = iI(2083),
      eI = iI(6615),
      PI = iI(1908),
      DI = iI(6557),
      LI = iI(1453);
    const XI = 2;

    function HI(II) {
      return "firstPartyGame" === II.type ? {
        type: "game",
        gameNameWithVariation: II.gameNameWithVariation
      } : {
        type: "preview",
        preview: II.preview
      }
    }

    function qI(II) {
      let {
        game: JI,
        showPlaceholder: iI
      } = II;
      return null !== JI ? (0, LI.jsx)(DI.f, {
        source: HI(JI),
        gameWidth: "100%",
        useLongRatio: !0,
        entrySource: "customGamePlace"
      }) : iI ? (0, LI.jsx)(DI.d, {
        gameWidth: "100%",
        useLongRatio: !0
      }) : null
    }

    function hI(II) {
      var JI;
      let {
        category: iI,
        title: pI,
        tintColour: rI,
        layout: mI,
        gameCount: EI,
        games: gI,
        landscape: wI = !1
      } = II;
      const MI = null !== (JI = null === gI || void 0 === gI ? void 0 : gI.slice(0, EI)) && void 0 !== JI ? JI : [],
        uI = {
          "--custom-game-place-tint": rI
        },
        xI = mI.bigTiles ? "calc(var(--custom-game-place-tile-width) * 2 + var(--custom-game-place-inner-gap))" : "var(--custom-game-place-tile-width)",
        eI = mI.bigTiles ? 1 : XI;
      return (0, LI.jsxs)("div", {
        className: "CustomGamePlacePanel AnimFadeIn",
        style: uI,
        children: [(0, LI.jsx)("h2", {
          className: "CustomGamePlacePanelHeading",
          children: (0, LI.jsxs)(kI.LinkPreserveSearch, {
            to: `/custom-games/${encodeURIComponent(iI)}`,
            className: "CustomGamePlacePanelTitle SmallTextBold",
            children: [(0, LI.jsx)("span", {
              children: pI
            }), (0, LI.jsx)(PI.d, {
              name: "arrow-up"
            })]
          })
        }), (0, LI.jsx)("div", {
          className: "CustomGamePlacePanelGames",
          style: {
            gridTemplateColumns: `repeat(${wI?mI.columnCount:eI}, ${wI?xI:"minmax(0, 1fr)"})`,
            rowGap: wI && mI.bigTiles ? "calc(var(--custom-game-place-inner-gap) * 5 / 3)" : void 0
          },
          children: Array.from({
            length: EI
          }, ((II, JI) => {
            var iI;
            return (0, LI.jsx)(qI, {
              game: null !== (iI = MI[JI]) && void 0 !== iI ? iI : null,
              showPlaceholder: !gI
            }, JI)
          }))
        })]
      })
    }
    const ZI = {
      parkourPlace: II => (0, LI.jsxs)("div", {
        className: "CustomGamePlaceMosaic CustomGamePlaceMosaicLandscape AnimFadeIn",
        children: [(0, LI.jsxs)("div", {
          className: "CustomGamePlaceUpper",
          children: [(0, LI.jsxs)("div", {
            className: "CustomGamePlaceMain",
            children: [(0, LI.jsxs)("div", {
              className: "CustomGamePlaceRow",
              children: [II(0), II(2)]
            }), II(1)]
          }), II(4)]
        }), (0, LI.jsxs)("div", {
          className: "CustomGamePlaceRow",
          children: [II(3), II(5)]
        })]
      }),
      holidayPlace: II => (0, LI.jsx)("div", {
        className: "CustomGamePlaceMosaic CustomGamePlaceMosaicLandscape HolidayPlaceMosaic AnimFadeIn",
        children: (0, LI.jsxs)("div", {
          className: "CustomGamePlaceRow",
          children: [II(0), II(1)]
        })
      })
    };

    function KI(II) {
      let {
        place: JI,
        categories: iI
      } = II;
      return ZI[JI]((II => {
        const JI = iI[II];
        return (0, LI.jsx)(hI, {
          ...JI,
          landscape: !0
        }, JI.id)
      }))
    }
    const yI = {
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
    var cI = iI(1477),
      nI = iI(42045);
    const CI = !1;

    function FI() {
      var II;
      const {
        t: JI
      } = (0, MI.D)(), iI = (0, EI.A)(), pI = (0, cI.w)(), PI = (0, eI.e)({
        refresh: !0
      }), DI = function(II) {
        const [JI, iI] = (0, mI.useState)((() => Date.now())), pI = (0, gI.p)(II) ? (0, gI.f)(II, JI) : null;
        return (0, mI.useEffect)((() => {
          if (null === pI) return;
          const II = setTimeout((() => {
            iI(Date.now())
          }), Math.min(pI, uI.c));
          return () => {
            clearTimeout(II)
          }
        }), [pI]), CI && (0, gI.p)(II) ? (0, gI.m)(II, JI) : null
      }(iI.customGamePlace), XI = iI.customGamePlace;
      if (!(0, gI.p)(XI)) return (0, LI.jsx)(kI.NavigatePreserveSearch, {
        to: "/"
      });
      const HI = wI.d[XI],
        qI = gI.b[XI],
        ZI = null !== (II = null === PI || void 0 === PI ? void 0 : PI[XI]) && void 0 !== II ? II : null,
        FI = yI[XI],
        NI = qI.map(((II, iI) => {
          var pI;
          return {
            id: II.id,
            category: II.category,
            title: JI(II.displayTranslationKey),
            tintColour: II.tintColour,
            layout: FI[iI],
            gameCount: II.maxGames,
            games: null !== (pI = null === ZI || void 0 === ZI ? void 0 : ZI[II.id]) && void 0 !== pI ? pI : null
          }
        }));
      return (0, LI.jsxs)("div", {
        className: rI()("CustomGamePlaceContainer", "AnimFadeIn", {
          HolidayPlace: "holidayPlace" === XI
        }),
        children: [(0, LI.jsx)("div", {
          className: "BackgroundImage",
          style: {
            backgroundImage: `url(/textures/games/${XI}/${HI.largePicture}.png)`
          }
        }), (0, LI.jsx)("h1", {
          className: "VisuallyHidden",
          children: JI(HI.title)
        }), (0, LI.jsx)("div", {
          className: "CustomGamePlaceHeaderContainer",
          children: (0, LI.jsx)(xI.d, {
            onClick: () => (0, kI.navigatePreserveSearch)("/"),
            children: JI("homePage:backToGames")
          })
        }), !pI && (0, LI.jsx)(KI, {
          place: XI,
          categories: NI
        }), pI && (0, LI.jsx)("div", {
          className: rI()("CustomGamePlaceMosaic", "CustomGamePlaceMosaicPortrait"),
          children: NI.map((II => (0, LI.jsx)(hI, {
            ...II
          }, II.id)))
        }), null !== DI && (0, LI.jsx)(nI.c, {
          eventName: DI,
          inPlace: !0
        })]
      })
    }
  },
  42045: (II, JI, iI) => {
    iI.d(JI, {
      c: () => hI
    });
    var pI = iI(1639),
      rI = iI(1422),
      mI = iI(1427),
      EI = iI.n(mI),
      gI = iI(66),
      wI = iI(2066),
      MI = iI(5093),
      uI = iI(1566),
      xI = iI(4122),
      kI = iI(2021),
      eI = iI(5030),
      PI = iI(4742),
      DI = iI(5158),
      LI = iI(1481),
      XI = iI(1453);
    const HI = 15e3,
      qI = 2500;

    function hI(II) {
      var JI;
      let {
        eventName: iI,
        inPlace: mI = !1,
        children: hI
      } = II;
      const {
        t: KI
      } = (0, uI.D)(), yI = rI.f[iI], [cI, nI] = (0, gI.useState)((() => Date.now() >= yI.endsAt.getTime())), [CI, FI] = (0, gI.useState)("overall"), NI = function(II, JI) {
        const {
          userContext: iI,
          isUserContextUpdating: pI
        } = (0, LI.b)(), rI = `${II}:${JI}`, [mI, EI] = (0, gI.useState)({
          requestKey: rI,
          leaderboard: {
            status: "loading"
          }
        });
        return (0, gI.useEffect)((() => {
          if (pI) return;
          let mI, gI = !1;
          const MI = async () => {
            if ("visible" === document.visibilityState) try {
              const pI = await wI.e.getGameEventLeaderboard(iI, {
                event: II,
                scope: JI
              });
              gI || EI({
                requestKey: rI,
                leaderboard: {
                  status: "loaded",
                  leaderboard: pI
                }
              })
            } catch {
              gI || EI((II => II.requestKey === rI && "loaded" === II.leaderboard.status ? II : {
                requestKey: rI,
                leaderboard: {
                  status: "unavailable"
                }
              }))
            }
            gI || (mI = setTimeout(MI, HI))
          };
          return MI(), () => {
            gI = !0, clearTimeout(mI)
          }
        }), [II, JI, rI, iI, pI]), mI.requestKey === rI ? mI.leaderboard : {
          status: "loading"
        }
      }(iI, CI), AI = function(II) {
        const JI = (0, gI.useRef)(null),
          iI = (0, gI.useRef)(0),
          pI = (0, gI.useRef)(),
          [rI, mI] = (0, gI.useState)({});
        return (0, gI.useEffect)((() => {
          const rI = null === II || void 0 === II ? void 0 : II.entries;
          if (!rI) return;
          const EI = new Map(rI.map((II => [II.player.name, II.value]))),
            gI = JI.current;
          if (JI.current = EI, null === gI) return;
          const wI = {};
          for (const [II, JI] of EI) {
            const pI = gI.get(II);
            void 0 !== pI && JI > pI && (wI[II] = {
              amount: JI - pI,
              key: iI.current++
            })
          }
          0 !== Object.keys(wI).length && (mI(wI), clearTimeout(pI.current), pI.current = setTimeout((() => {
            mI({})
          }), qI))
        }), [II]), (0, gI.useEffect)((() => () => {
          clearTimeout(pI.current)
        }), []), rI
      }("loaded" === NI.status ? NI.leaderboard : null), VI = function(II) {
        const [JI, iI] = (0, gI.useState)(null), pI = "loaded" === II.status ? II.leaderboard.goalProgress : void 0;
        return (0, gI.useEffect)((() => {
          pI && iI(pI)
        }), [pI]), JI
      }(NI), bI = xI.g[`profileEffect_${yI.prizePack}`], WI = bI ? null : (0, MI.e)(yI.prizePack);
      if (cI) return null;
      const GI = "loaded" === NI.status ? NI.leaderboard : null,
        jI = null !== (JI = null === GI || void 0 === GI ? void 0 : GI.entries) && void 0 !== JI ? JI : null,
        oI = null !== GI && void 0 !== GI && GI.own && null !== jI && !jI.some((II => II.isOwn)) ? GI.own : null;
      return (0, XI.jsx)("section", {
        className: EI()("GameEventPanel", "AnimFadeIn", {
          GameEventPanelInPlace: mI
        }),
        children: (0, XI.jsxs)(pI.d, {
          level: 3,
          size: "medium",
          className: "GameEventPanelCard",
          children: [(0, XI.jsxs)("div", {
            className: "GameEventPanelInfo",
            children: [(0, XI.jsxs)("div", {
              className: "GameEventPanelStatus",
              children: [(0, XI.jsxs)("span", {
                className: "GameEventPanelLive",
                children: [(0, XI.jsx)("span", {
                  className: "GameEventPanelLiveDot"
                }), KI("gameEvents:live")]
              }), (0, XI.jsxs)("span", {
                className: "GameEventPanelEndsIn",
                children: [KI("gameEvents:endsIn"), (0, XI.jsx)(PI.e, {
                  toTime: yI.endsAt,
                  onReachEndOfCountdown: () => {
                    nI(!0)
                  }
                })]
              })]
            }), (0, XI.jsx)("h2", {
              className: "GameEventPanelTitle",
              children: KI(yI.titleKey)
            }), yI.descriptionKey && (0, XI.jsx)("p", {
              className: "GameEventPanelDescription",
              children: KI(yI.descriptionKey)
            }), (0, XI.jsxs)("div", {
              className: "GameEventPanelPrize",
              children: [(0, XI.jsxs)("div", {
                className: "GameEventPanelPrizeSummary",
                children: [(bI || WI) && (0, XI.jsxs)("div", {
                  className: "GameEventPanelPrizePreview",
                  children: [bI && (0, XI.jsx)(bI, {}), WI && (0, XI.jsx)("img", {
                    className: "GameEventPanelPrizeImage",
                    src: WI,
                    alt: ""
                  })]
                }), (0, XI.jsxs)("div", {
                  className: "GameEventPanelPrizeText",
                  children: [(0, XI.jsx)("div", {
                    className: "GameEventPanelPrizeLabel",
                    children: KI("gameEvents:prize")
                  }), (0, XI.jsx)("div", {
                    className: "GameEventPanelPrizeName",
                    children: KI(yI.prizeNameKey)
                  })]
                })]
              }), (0, XI.jsx)(ZI, {
                event: yI,
                progress: VI
              })]
            })]
          }), (0, XI.jsxs)("div", {
            className: "GameEventPanelLeaderboard",
            children: [(0, XI.jsxs)("div", {
              className: "GameEventPanelLeaderboardHeader",
              children: [(0, XI.jsx)("h3", {
                className: "GameEventPanelLeaderboardTitle",
                children: KI(yI.leaderboard.titleKey)
              }), (0, XI.jsx)(DI.c, {
                ariaLabel: KI("gameEvents:leaderboardScope"),
                options: rI.e.map((II => ({
                  value: II,
                  label: KI(`gameEvents:${II}Scope`)
                }))),
                value: CI,
                onChange: FI
              })]
            }), "loading" === NI.status && (0, XI.jsx)("div", {
              className: "GameEventPanelLeaderboardLoader AnimFadeIn",
              children: (0, XI.jsx)(kI.d, {})
            }), ("unavailable" === NI.status || "loaded" === NI.status && null === jI) && (0, XI.jsx)("div", {
              className: "GameEventPanelLeaderboardMessage",
              children: KI("gameEvents:leaderboardUnavailable")
            }), null !== jI && 0 === jI.length && (0, XI.jsx)("div", {
              className: "GameEventPanelLeaderboardMessage",
              children: KI("friends" === CI ? "gameEvents:friendsLeaderboardEmpty" : "gameEvents:leaderboardEmpty")
            }), null !== jI && jI.length > 0 && (0, XI.jsx)("ol", {
              className: "GameEventPanelRows",
              children: jI.map((II => {
                const JI = AI[II.player.name];
                return (0, XI.jsxs)("li", {
                  className: EI()("GameEventPanelRow", {
                    GameEventPanelRowOwn: II.isOwn,
                    GameEventPanelRowTop: II.rank <= 3
                  }),
                  children: [(0, XI.jsxs)("span", {
                    className: "GameEventPanelRank",
                    children: ["#", II.rank]
                  }), (0, XI.jsx)("div", {
                    className: "GameEventPanelPlayer",
                    children: (0, XI.jsx)(eI.e, {
                      playerSocialPreview: {
                        ...II.player,
                        location: {
                          status: "offline"
                        }
                      },
                      showLocation: !1
                    })
                  }), void 0 !== JI && (0, XI.jsxs)("span", {
                    className: "GameEventPanelGain",
                    children: ["+", JI.amount.toLocaleString()]
                  }, JI.key), (0, XI.jsx)("span", {
                    className: "GameEventPanelScore",
                    children: II.value.toLocaleString()
                  })]
                }, II.player.name)
              }))
            }), oI && (0, XI.jsxs)("div", {
              className: "GameEventPanelRow GameEventPanelRowOwn GameEventPanelOwnRow",
              children: [(0, XI.jsxs)("span", {
                className: "GameEventPanelRank",
                children: ["#", oI.rank.toLocaleString()]
              }), (0, XI.jsx)("span", {
                className: "GameEventPanelPlayer",
                children: KI("gameEvents:yourPlace")
              }), (0, XI.jsx)("span", {
                className: "GameEventPanelScore",
                children: oI.value.toLocaleString()
              })]
            })]
          }), hI]
        })
      })
    }

    function ZI(II) {
      let {
        event: JI,
        progress: iI
      } = II;
      const {
        t: pI
      } = (0, uI.D)(), rI = null !== iI && JI.prizeGoals.some(((II, JI) => iI[JI] >= II.target));
      let mI = 1 === JI.prizeGoals.length ? "gameEvents:goalHeading" : "gameEvents:goalsHeading";
      return rI && (mI = "gameEvents:prizeEarned"), (0, XI.jsxs)("div", {
        className: "GameEventPanelGoals",
        children: [(0, XI.jsx)("div", {
          className: "GameEventPanelGoalsHeading",
          children: pI(mI)
        }), (0, XI.jsx)("div", {
          className: "GameEventPanelGoalRow",
          children: JI.prizeGoals.map(((II, JI) => {
            const rI = null === iI ? null : Math.min(iI[JI], II.target);
            return (0, XI.jsxs)(gI.Fragment, {
              children: [JI > 0 && (0, XI.jsx)("div", {
                className: "GameEventPanelGoalsOr",
                children: pI("gameEvents:goalsOr")
              }), (0, XI.jsxs)("div", {
                className: EI()("GameEventPanelGoal", {
                  GameEventPanelGoalDone: rI === II.target
                }),
                children: [(0, XI.jsx)("span", {
                  className: "GameEventPanelGoalLabel",
                  children: pI(II.labelKey)
                }), (0, XI.jsxs)("div", {
                  className: "GameEventPanelGoalBar",
                  children: [(0, XI.jsx)("div", {
                    className: "GameEventPanelGoalBarFill",
                    style: {
                      width: (null !== rI && void 0 !== rI ? rI : 0) / II.target * 100 + "%"
                    }
                  }), null !== rI && (0, XI.jsxs)("span", {
                    className: "GameEventPanelGoalCount",
                    children: [rI.toLocaleString(), " / ", II.target.toLocaleString()]
                  })]
                })]
              })]
            }, II.board)
          }))
        })]
      })
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);