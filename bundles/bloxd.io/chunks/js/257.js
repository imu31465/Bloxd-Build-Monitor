export const id = 257;
export const ids = [257];
export const modules = {
  13408: (UU, jU, eU) => {
    eU.r(jU), eU.d(jU, {
      default: () => XU
    });
    var nU = eU(1406),
      FU = eU.n(nU),
      OU = eU(70),
      pU = eU(2051),
      KU = eU(1401),
      TU = eU(136),
      wU = eU(1527),
      qU = eU(2711),
      uU = eU(6735),
      AU = eU(2037),
      lU = eU(6717),
      JU = eU(1899),
      WU = eU(6668),
      aU = eU(1435);
    const zU = 2;

    function fU(UU) {
      return "firstPartyGame" === UU.type ? {
        type: "game",
        gameNameWithVariation: UU.gameNameWithVariation
      } : {
        type: "preview",
        preview: UU.preview
      }
    }

    function tU(UU) {
      let {
        game: jU,
        showPlaceholder: eU
      } = UU;
      return null !== jU ? (0, aU.jsx)(WU.e, {
        source: fU(jU),
        gameWidth: "100%",
        useLongRatio: !0,
        entrySource: "customGamePlace"
      }) : eU ? (0, aU.jsx)(WU.d, {
        gameWidth: "100%",
        useLongRatio: !0
      }) : null
    }

    function HU(UU) {
      var jU;
      let {
        category: eU,
        title: nU,
        tintColour: FU,
        layout: OU,
        gameCount: pU,
        games: KU,
        landscape: TU = !1
      } = UU;
      const wU = null !== (jU = null === KU || void 0 === KU ? void 0 : KU.slice(0, pU)) && void 0 !== jU ? jU : [],
        qU = {
          "--custom-game-place-tint": FU
        },
        uU = OU.bigTiles ? "calc(var(--custom-game-place-tile-width) * 2 + var(--custom-game-place-inner-gap))" : "var(--custom-game-place-tile-width)",
        lU = OU.bigTiles ? 1 : zU;
      return (0, aU.jsxs)("div", {
        className: "CustomGamePlacePanel AnimFadeIn",
        style: qU,
        children: [(0, aU.jsx)("h2", {
          className: "CustomGamePlacePanelHeading",
          children: (0, aU.jsxs)(AU.LinkPreserveSearch, {
            to: `/custom-games/${encodeURIComponent(eU)}`,
            className: "CustomGamePlacePanelTitle SmallTextBold",
            children: [(0, aU.jsx)("span", {
              children: nU
            }), (0, aU.jsx)(JU.c, {
              name: "arrow-up"
            })]
          })
        }), (0, aU.jsx)("div", {
          className: "CustomGamePlacePanelGames",
          style: {
            gridTemplateColumns: `repeat(${TU?OU.columnCount:lU}, ${TU?uU:"minmax(0, 1fr)"})`,
            rowGap: TU && OU.bigTiles ? "calc(var(--custom-game-place-inner-gap) * 5 / 3)" : void 0
          },
          children: Array.from({
            length: pU
          }, ((UU, jU) => {
            var eU;
            return (0, aU.jsx)(tU, {
              game: null !== (eU = wU[jU]) && void 0 !== eU ? eU : null,
              showPlaceholder: !KU
            }, jU)
          }))
        })]
      })
    }
    const DU = {
      parkourPlace: UU => (0, aU.jsxs)("div", {
        className: "CustomGamePlaceMosaic CustomGamePlaceMosaicLandscape AnimFadeIn",
        children: [(0, aU.jsxs)("div", {
          className: "CustomGamePlaceUpper",
          children: [(0, aU.jsxs)("div", {
            className: "CustomGamePlaceMain",
            children: [(0, aU.jsxs)("div", {
              className: "CustomGamePlaceRow",
              children: [UU(0), UU(2)]
            }), UU(1)]
          }), UU(4)]
        }), (0, aU.jsxs)("div", {
          className: "CustomGamePlaceRow",
          children: [UU(3), UU(5)]
        })]
      }),
      holidayPlace: UU => (0, aU.jsx)("div", {
        className: "CustomGamePlaceMosaic CustomGamePlaceMosaicLandscape HolidayPlaceMosaic AnimFadeIn",
        children: (0, aU.jsxs)("div", {
          className: "CustomGamePlaceRow",
          children: [UU(0), UU(1)]
        })
      })
    };

    function RU(UU) {
      let {
        place: jU,
        categories: eU
      } = UU;
      return DU[jU]((UU => {
        const jU = eU[UU];
        return (0, aU.jsx)(HU, {
          ...jU,
          landscape: !0
        }, jU.id)
      }))
    }
    const LU = {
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
    var SU = eU(1466),
      cU = eU(13379);
    const NU = !1;

    function XU() {
      var UU;
      const {
        t: jU
      } = (0, wU.P)(), eU = (0, pU.A)(), nU = (0, SU.t)(), JU = (0, lU.c)({
        refresh: !0
      }), WU = function(UU) {
        const [jU, eU] = (0, OU.useState)((() => Date.now())), nU = (0, KU.u)(UU) ? (0, KU.k)(UU, jU) : null;
        return (0, OU.useEffect)((() => {
          if (null === nU) return;
          const UU = setTimeout((() => {
            eU(Date.now())
          }), Math.min(nU, qU.e));
          return () => {
            clearTimeout(UU)
          }
        }), [nU]), NU && (0, KU.u)(UU) ? (0, KU.s)(UU, jU) : null
      }(eU.customGamePlace), zU = eU.customGamePlace;
      if (!(0, KU.u)(zU)) return (0, aU.jsx)(AU.NavigatePreserveSearch, {
        to: "/"
      });
      const fU = TU.b[zU],
        tU = KU.c[zU],
        DU = null !== (UU = null === JU || void 0 === JU ? void 0 : JU[zU]) && void 0 !== UU ? UU : null,
        XU = LU[zU],
        oU = tU.map(((UU, eU) => {
          var nU;
          return {
            id: UU.id,
            category: UU.category,
            title: jU(UU.displayTranslationKey),
            tintColour: UU.tintColour,
            layout: XU[eU],
            gameCount: UU.maxGames,
            games: null !== (nU = null === DU || void 0 === DU ? void 0 : DU[UU.id]) && void 0 !== nU ? nU : null
          }
        }));
      return (0, aU.jsxs)("div", {
        className: FU()("CustomGamePlaceContainer", "AnimFadeIn", {
          HolidayPlace: "holidayPlace" === zU
        }),
        children: [(0, aU.jsx)("div", {
          className: "BackgroundImage",
          style: {
            backgroundImage: `url(/textures/games/${zU}/${fU.largePicture}.png)`
          }
        }), (0, aU.jsx)("h1", {
          className: "VisuallyHidden",
          children: jU(fU.title)
        }), (0, aU.jsx)("div", {
          className: "CustomGamePlaceHeaderContainer",
          children: (0, aU.jsx)(uU.d, {
            onClick: () => (0, AU.navigatePreserveSearch)("/"),
            children: jU("homePage:backToGames")
          })
        }), !nU && (0, aU.jsx)(RU, {
          place: zU,
          categories: oU
        }), nU && (0, aU.jsx)("div", {
          className: FU()("CustomGamePlaceMosaic", "CustomGamePlaceMosaicPortrait"),
          children: oU.map((UU => (0, aU.jsx)(HU, {
            ...UU
          }, UU.id)))
        }), null !== WU && (0, aU.jsx)(cU.d, {
          eventName: WU,
          inPlace: !0
        })]
      })
    }
  },
  13379: (UU, jU, eU) => {
    eU.d(jU, {
      d: () => HU
    });
    var nU = eU(1621),
      FU = eU(1403),
      OU = eU(1406),
      pU = eU.n(OU),
      KU = eU(70),
      TU = eU(2020),
      wU = eU(5088),
      qU = eU(1527),
      uU = eU(4093),
      AU = eU(1985),
      lU = eU(5005),
      JU = eU(4691),
      WU = eU(5158),
      aU = eU(1468),
      zU = eU(1435);
    const fU = 15e3,
      tU = 2500;

    function HU(UU) {
      var jU;
      let {
        eventName: eU,
        inPlace: OU = !1,
        children: HU
      } = UU;
      const {
        t: RU
      } = (0, qU.P)(), LU = FU.g[eU], [SU, cU] = (0, KU.useState)((() => Date.now() >= LU.endsAt.getTime())), [NU, XU] = (0, KU.useState)("overall"), oU = function(UU, jU) {
        const {
          userContext: eU,
          isUserContextUpdating: nU
        } = (0, aU.b)(), FU = `${UU}:${jU}`, [OU, pU] = (0, KU.useState)({
          requestKey: FU,
          leaderboard: {
            status: "loading"
          }
        });
        return (0, KU.useEffect)((() => {
          if (nU) return;
          let OU, KU = !1;
          const wU = async () => {
            if ("visible" === document.visibilityState) try {
              const nU = await TU.e.getGameEventLeaderboard(eU, {
                event: UU,
                scope: jU
              });
              KU || pU({
                requestKey: FU,
                leaderboard: {
                  status: "loaded",
                  leaderboard: nU
                }
              })
            } catch {
              KU || pU((UU => UU.requestKey === FU && "loaded" === UU.leaderboard.status ? UU : {
                requestKey: FU,
                leaderboard: {
                  status: "unavailable"
                }
              }))
            }
            KU || (OU = setTimeout(wU, fU))
          };
          return wU(), () => {
            KU = !0, clearTimeout(OU)
          }
        }), [UU, jU, FU, eU, nU]), OU.requestKey === FU ? OU.leaderboard : {
          status: "loading"
        }
      }(eU, NU), EU = function(UU) {
        const jU = (0, KU.useRef)(null),
          eU = (0, KU.useRef)(0),
          nU = (0, KU.useRef)(),
          [FU, OU] = (0, KU.useState)({});
        return (0, KU.useEffect)((() => {
          const FU = null === UU || void 0 === UU ? void 0 : UU.entries;
          if (!FU) return;
          const pU = new Map(FU.map((UU => [UU.player.name, UU.value]))),
            KU = jU.current;
          if (jU.current = pU, null === KU) return;
          const TU = {};
          for (const [UU, jU] of pU) {
            const nU = KU.get(UU);
            void 0 !== nU && jU > nU && (TU[UU] = {
              amount: jU - nU,
              key: eU.current++
            })
          }
          0 !== Object.keys(TU).length && (OU(TU), clearTimeout(nU.current), nU.current = setTimeout((() => {
            OU({})
          }), tU))
        }), [UU]), (0, KU.useEffect)((() => () => {
          clearTimeout(nU.current)
        }), []), FU
      }("loaded" === oU.status ? oU.leaderboard : null), BU = function(UU) {
        const [jU, eU] = (0, KU.useState)(null), nU = "loaded" === UU.status ? UU.leaderboard.goalProgress : void 0;
        return (0, KU.useEffect)((() => {
          nU && eU(nU)
        }), [nU]), jU
      }(oU), ZU = uU.f[`profileEffect_${LU.prizePack}`], rU = ZU ? null : (0, wU.d)(LU.prizePack);
      if (SU) return null;
      const YU = "loaded" === oU.status ? oU.leaderboard : null,
        IU = null !== (jU = null === YU || void 0 === YU ? void 0 : YU.entries) && void 0 !== jU ? jU : null,
        GU = null !== YU && void 0 !== YU && YU.own && null !== IU && !IU.some((UU => UU.isOwn)) ? YU.own : null;
      return (0, zU.jsx)("section", {
        className: pU()("GameEventPanel", "AnimFadeIn", {
          GameEventPanelInPlace: OU
        }),
        children: (0, zU.jsxs)(nU.c, {
          level: 3,
          size: "medium",
          className: "GameEventPanelCard",
          children: [(0, zU.jsxs)("div", {
            className: "GameEventPanelInfo",
            children: [(0, zU.jsxs)("div", {
              className: "GameEventPanelStatus",
              children: [(0, zU.jsxs)("span", {
                className: "GameEventPanelLive",
                children: [(0, zU.jsx)("span", {
                  className: "GameEventPanelLiveDot"
                }), RU("gameEvents:live")]
              }), (0, zU.jsxs)("span", {
                className: "GameEventPanelEndsIn",
                children: [RU("gameEvents:endsIn"), (0, zU.jsx)(JU.c, {
                  toTime: LU.endsAt,
                  onReachEndOfCountdown: () => {
                    cU(!0)
                  }
                })]
              })]
            }), (0, zU.jsx)("h2", {
              className: "GameEventPanelTitle",
              children: RU(LU.titleKey)
            }), LU.descriptionKey && (0, zU.jsx)("p", {
              className: "GameEventPanelDescription",
              children: RU(LU.descriptionKey)
            }), (0, zU.jsxs)("div", {
              className: "GameEventPanelPrize",
              children: [(0, zU.jsxs)("div", {
                className: "GameEventPanelPrizeSummary",
                children: [(ZU || rU) && (0, zU.jsxs)("div", {
                  className: "GameEventPanelPrizePreview",
                  children: [ZU && (0, zU.jsx)(ZU, {}), rU && (0, zU.jsx)("img", {
                    className: "GameEventPanelPrizeImage",
                    src: rU,
                    alt: ""
                  })]
                }), (0, zU.jsxs)("div", {
                  className: "GameEventPanelPrizeText",
                  children: [(0, zU.jsx)("div", {
                    className: "GameEventPanelPrizeLabel",
                    children: RU("gameEvents:prize")
                  }), (0, zU.jsx)("div", {
                    className: "GameEventPanelPrizeName",
                    children: RU(LU.prizeNameKey)
                  })]
                })]
              }), (0, zU.jsx)(DU, {
                event: LU,
                progress: BU
              })]
            })]
          }), (0, zU.jsxs)("div", {
            className: "GameEventPanelLeaderboard",
            children: [(0, zU.jsxs)("div", {
              className: "GameEventPanelLeaderboardHeader",
              children: [(0, zU.jsx)("h3", {
                className: "GameEventPanelLeaderboardTitle",
                children: RU(LU.leaderboard.titleKey)
              }), (0, zU.jsx)(WU.b, {
                ariaLabel: RU("gameEvents:leaderboardScope"),
                options: FU.e.map((UU => ({
                  value: UU,
                  label: RU(`gameEvents:${UU}Scope`)
                }))),
                value: NU,
                onChange: XU
              })]
            }), "loading" === oU.status && (0, zU.jsx)("div", {
              className: "GameEventPanelLeaderboardLoader AnimFadeIn",
              children: (0, zU.jsx)(AU.e, {})
            }), ("unavailable" === oU.status || "loaded" === oU.status && null === IU) && (0, zU.jsx)("div", {
              className: "GameEventPanelLeaderboardMessage",
              children: RU("gameEvents:leaderboardUnavailable")
            }), null !== IU && 0 === IU.length && (0, zU.jsx)("div", {
              className: "GameEventPanelLeaderboardMessage",
              children: RU("friends" === NU ? "gameEvents:friendsLeaderboardEmpty" : "gameEvents:leaderboardEmpty")
            }), null !== IU && IU.length > 0 && (0, zU.jsx)("ol", {
              className: "GameEventPanelRows",
              children: IU.map((UU => {
                const jU = EU[UU.player.name];
                return (0, zU.jsxs)("li", {
                  className: pU()("GameEventPanelRow", {
                    GameEventPanelRowOwn: UU.isOwn,
                    GameEventPanelRowTop: UU.rank <= 3
                  }),
                  children: [(0, zU.jsxs)("span", {
                    className: "GameEventPanelRank",
                    children: ["#", UU.rank]
                  }), (0, zU.jsx)("div", {
                    className: "GameEventPanelPlayer",
                    children: (0, zU.jsx)(lU.f, {
                      playerSocialPreview: {
                        ...UU.player,
                        location: {
                          status: "offline"
                        }
                      },
                      showLocation: !1
                    })
                  }), void 0 !== jU && (0, zU.jsxs)("span", {
                    className: "GameEventPanelGain",
                    children: ["+", jU.amount.toLocaleString()]
                  }, jU.key), (0, zU.jsx)("span", {
                    className: "GameEventPanelScore",
                    children: UU.value.toLocaleString()
                  })]
                }, UU.player.name)
              }))
            }), GU && (0, zU.jsxs)("div", {
              className: "GameEventPanelRow GameEventPanelRowOwn GameEventPanelOwnRow",
              children: [(0, zU.jsxs)("span", {
                className: "GameEventPanelRank",
                children: ["#", GU.rank.toLocaleString()]
              }), (0, zU.jsx)("span", {
                className: "GameEventPanelPlayer",
                children: RU("gameEvents:yourPlace")
              }), (0, zU.jsx)("span", {
                className: "GameEventPanelScore",
                children: GU.value.toLocaleString()
              })]
            })]
          }), HU]
        })
      })
    }

    function DU(UU) {
      let {
        event: jU,
        progress: eU
      } = UU;
      const {
        t: nU
      } = (0, qU.P)(), FU = null !== eU && jU.prizeGoals.some(((UU, jU) => eU[jU] >= UU.target));
      let OU = 1 === jU.prizeGoals.length ? "gameEvents:goalHeading" : "gameEvents:goalsHeading";
      return FU && (OU = "gameEvents:prizeEarned"), (0, zU.jsxs)("div", {
        className: "GameEventPanelGoals",
        children: [(0, zU.jsx)("div", {
          className: "GameEventPanelGoalsHeading",
          children: nU(OU)
        }), (0, zU.jsx)("div", {
          className: "GameEventPanelGoalRow",
          children: jU.prizeGoals.map(((UU, jU) => {
            const FU = null === eU ? null : Math.min(eU[jU], UU.target);
            return (0, zU.jsxs)(KU.Fragment, {
              children: [jU > 0 && (0, zU.jsx)("div", {
                className: "GameEventPanelGoalsOr",
                children: nU("gameEvents:goalsOr")
              }), (0, zU.jsxs)("div", {
                className: pU()("GameEventPanelGoal", {
                  GameEventPanelGoalDone: FU === UU.target
                }),
                children: [(0, zU.jsx)("span", {
                  className: "GameEventPanelGoalLabel",
                  children: nU(UU.labelKey)
                }), (0, zU.jsxs)("div", {
                  className: "GameEventPanelGoalBar",
                  children: [(0, zU.jsx)("div", {
                    className: "GameEventPanelGoalBarFill",
                    style: {
                      width: (null !== FU && void 0 !== FU ? FU : 0) / UU.target * 100 + "%"
                    }
                  }), null !== FU && (0, zU.jsxs)("span", {
                    className: "GameEventPanelGoalCount",
                    children: [FU.toLocaleString(), " / ", UU.target.toLocaleString()]
                  })]
                })]
              })]
            }, UU.board)
          }))
        })]
      })
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);