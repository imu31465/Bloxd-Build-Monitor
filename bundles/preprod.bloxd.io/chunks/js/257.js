export const id = 257;
export const ids = [257];
export const modules = {
  13110: (OO, DO, MO) => {
    MO.r(DO), MO.d(DO, {
      default: () => jO
    });
    var TO = MO(1348),
      SO = MO.n(TO),
      HO = MO(63),
      IO = MO(2014),
      uO = MO(1333),
      kO = MO(111),
      aO = MO(1489),
      QO = MO(2622),
      LO = MO(6557),
      gO = MO(2005),
      zO = MO(6537),
      EO = MO(1844),
      PO = MO(6472),
      xO = MO(1386);
    const XO = 2;

    function pO(OO) {
      return "firstPartyGame" === OO.type ? {
        type: "game",
        gameNameWithVariation: OO.gameNameWithVariation
      } : {
        type: "preview",
        preview: OO.preview
      }
    }

    function wO(OO) {
      let {
        game: DO,
        showPlaceholder: MO
      } = OO;
      return null !== DO ? (0, xO.jsx)(PO.h, {
        source: pO(DO),
        gameWidth: "100%",
        useLongRatio: !0,
        entrySource: "customGamePlace"
      }) : MO ? (0, xO.jsx)(PO.d, {
        gameWidth: "100%",
        useLongRatio: !0
      }) : null
    }

    function CO(OO) {
      var DO;
      let {
        category: MO,
        title: TO,
        tintColour: SO,
        layout: HO,
        gameCount: IO,
        games: uO,
        landscape: kO = !1
      } = OO;
      const aO = null !== (DO = null === uO || void 0 === uO ? void 0 : uO.slice(0, IO)) && void 0 !== DO ? DO : [],
        QO = {
          "--custom-game-place-tint": SO
        },
        LO = HO.bigTiles ? "calc(var(--custom-game-place-tile-width) * 2 + var(--custom-game-place-inner-gap))" : "var(--custom-game-place-tile-width)",
        zO = HO.bigTiles ? 1 : XO;
      return (0, xO.jsxs)("div", {
        className: "CustomGamePlacePanel AnimFadeIn",
        style: QO,
        children: [(0, xO.jsx)("h2", {
          className: "CustomGamePlacePanelHeading",
          children: (0, xO.jsxs)(gO.LinkPreserveSearch, {
            to: `/custom-games/${encodeURIComponent(MO)}`,
            className: "CustomGamePlacePanelTitle SmallTextBold",
            children: [(0, xO.jsx)("span", {
              children: TO
            }), (0, xO.jsx)(EO.b, {
              name: "arrow-up"
            })]
          })
        }), (0, xO.jsx)("div", {
          className: "CustomGamePlacePanelGames",
          style: {
            gridTemplateColumns: `repeat(${kO?HO.columnCount:zO}, ${kO?LO:"minmax(0, 1fr)"})`,
            rowGap: kO && HO.bigTiles ? "calc(var(--custom-game-place-inner-gap) * 5 / 3)" : void 0
          },
          children: Array.from({
            length: IO
          }, ((OO, DO) => {
            var MO;
            return (0, xO.jsx)(wO, {
              game: null !== (MO = aO[DO]) && void 0 !== MO ? MO : null,
              showPlaceholder: !uO
            }, DO)
          }))
        })]
      })
    }
    const ZO = {
      parkourPlace: OO => (0, xO.jsxs)("div", {
        className: "CustomGamePlaceMosaic CustomGamePlaceMosaicLandscape AnimFadeIn",
        children: [(0, xO.jsxs)("div", {
          className: "CustomGamePlaceUpper",
          children: [(0, xO.jsxs)("div", {
            className: "CustomGamePlaceMain",
            children: [(0, xO.jsxs)("div", {
              className: "CustomGamePlaceRow",
              children: [OO(0), OO(2)]
            }), OO(1)]
          }), OO(4)]
        }), (0, xO.jsxs)("div", {
          className: "CustomGamePlaceRow",
          children: [OO(3), OO(5)]
        })]
      }),
      holidayPlace: OO => (0, xO.jsx)("div", {
        className: "CustomGamePlaceMosaic CustomGamePlaceMosaicLandscape HolidayPlaceMosaic AnimFadeIn",
        children: (0, xO.jsxs)("div", {
          className: "CustomGamePlaceRow",
          children: [OO(0), OO(1)]
        })
      })
    };

    function KO(OO) {
      let {
        place: DO,
        categories: MO
      } = OO;
      return ZO[DO]((OO => {
        const DO = MO[OO];
        return (0, xO.jsx)(CO, {
          ...DO,
          landscape: !0
        }, DO.id)
      }))
    }
    const UO = {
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
    var sO = MO(1407),
      AO = MO(13087);
    const RO = !1;

    function jO() {
      var OO;
      const {
        t: DO
      } = (0, aO.E)(), MO = (0, IO.z)(), TO = (0, sO.z)(), EO = (0, zO.d)({
        refresh: !0
      }), PO = function(OO) {
        const [DO, MO] = (0, HO.useState)((() => Date.now())), TO = (0, uO.v)(OO) ? (0, uO.k)(OO, DO) : null;
        return (0, HO.useEffect)((() => {
          if (null === TO) return;
          const OO = setTimeout((() => {
            MO(Date.now())
          }), Math.min(TO, QO.e));
          return () => {
            clearTimeout(OO)
          }
        }), [TO]), RO && (0, uO.v)(OO) ? (0, uO.t)(OO, DO) : null
      }(MO.customGamePlace), XO = MO.customGamePlace;
      if (!(0, uO.v)(XO)) return (0, xO.jsx)(gO.NavigatePreserveSearch, {
        to: "/"
      });
      const pO = kO.c[XO],
        wO = uO.d[XO],
        ZO = null !== (OO = null === EO || void 0 === EO ? void 0 : EO[XO]) && void 0 !== OO ? OO : null,
        jO = UO[XO],
        eO = wO.map(((OO, MO) => {
          var TO;
          return {
            id: OO.id,
            category: OO.category,
            title: DO(OO.displayTranslationKey),
            tintColour: OO.tintColour,
            layout: jO[MO],
            gameCount: OO.maxGames,
            games: null !== (TO = null === ZO || void 0 === ZO ? void 0 : ZO[OO.id]) && void 0 !== TO ? TO : null
          }
        }));
      return (0, xO.jsxs)("div", {
        className: SO()("CustomGamePlaceContainer", "AnimFadeIn", {
          HolidayPlace: "holidayPlace" === XO
        }),
        children: [(0, xO.jsx)("div", {
          className: "BackgroundImage",
          style: {
            backgroundImage: `url(/textures/games/${XO}/${pO.largePicture}.png)`
          }
        }), (0, xO.jsx)("h1", {
          className: "VisuallyHidden",
          children: DO(pO.title)
        }), (0, xO.jsx)("div", {
          className: "CustomGamePlaceHeaderContainer",
          children: (0, xO.jsx)(LO.d, {
            onClick: () => (0, gO.navigatePreserveSearch)("/"),
            children: DO("homePage:backToGames")
          })
        }), !TO && (0, xO.jsx)(KO, {
          place: XO,
          categories: eO
        }), TO && (0, xO.jsx)("div", {
          className: SO()("CustomGamePlaceMosaic", "CustomGamePlaceMosaicPortrait"),
          children: eO.map((OO => (0, xO.jsx)(CO, {
            ...OO
          }, OO.id)))
        }), null !== PO && (0, xO.jsx)(AO.b, {
          eventName: PO,
          inPlace: !0
        })]
      })
    }
  },
  13087: (OO, DO, MO) => {
    MO.d(DO, {
      b: () => CO
    });
    var TO = MO(1564),
      SO = MO(1339),
      HO = MO(1348),
      IO = MO.n(HO),
      uO = MO(63),
      kO = MO(1989),
      aO = MO(4925),
      QO = MO(1489),
      LO = MO(3994),
      gO = MO(1951),
      zO = MO(4848),
      EO = MO(4557),
      PO = MO(4987),
      xO = MO(1410),
      XO = MO(1386);
    const pO = 15e3,
      wO = 2500;

    function CO(OO) {
      var DO;
      let {
        eventName: MO,
        inPlace: HO = !1,
        children: CO
      } = OO;
      const {
        t: KO
      } = (0, QO.E)(), UO = SO.e[MO], [sO, AO] = (0, uO.useState)((() => Date.now() >= UO.endsAt.getTime())), [RO, jO] = (0, uO.useState)("overall"), eO = function(OO, DO) {
        const {
          userContext: MO,
          isUserContextUpdating: TO
        } = (0, xO.d)(), SO = `${OO}:${DO}`, [HO, IO] = (0, uO.useState)({
          requestKey: SO,
          leaderboard: {
            status: "loading"
          }
        });
        return (0, uO.useEffect)((() => {
          if (TO) return;
          let HO, uO = !1;
          const aO = async () => {
            if ("visible" === document.visibilityState) try {
              const TO = await kO.d.getGameEventLeaderboard(MO, {
                event: OO,
                scope: DO
              });
              uO || IO({
                requestKey: SO,
                leaderboard: {
                  status: "loaded",
                  leaderboard: TO
                }
              })
            } catch {
              uO || IO((OO => OO.requestKey === SO && "loaded" === OO.leaderboard.status ? OO : {
                requestKey: SO,
                leaderboard: {
                  status: "unavailable"
                }
              }))
            }
            uO || (HO = setTimeout(aO, pO))
          };
          return aO(), () => {
            uO = !0, clearTimeout(HO)
          }
        }), [OO, DO, SO, MO, TO]), HO.requestKey === SO ? HO.leaderboard : {
          status: "loading"
        }
      }(MO, RO), yO = function(OO) {
        const DO = (0, uO.useRef)(null),
          MO = (0, uO.useRef)(0),
          TO = (0, uO.useRef)(),
          [SO, HO] = (0, uO.useState)({});
        return (0, uO.useEffect)((() => {
          const SO = null === OO || void 0 === OO ? void 0 : OO.entries;
          if (!SO) return;
          const IO = new Map(SO.map((OO => [OO.player.name, OO.value]))),
            uO = DO.current;
          if (DO.current = IO, null === uO) return;
          const kO = {};
          for (const [OO, DO] of IO) {
            const TO = uO.get(OO);
            void 0 !== TO && DO > TO && (kO[OO] = {
              amount: DO - TO,
              key: MO.current++
            })
          }
          0 !== Object.keys(kO).length && (HO(kO), clearTimeout(TO.current), TO.current = setTimeout((() => {
            HO({})
          }), wO))
        }), [OO]), (0, uO.useEffect)((() => () => {
          clearTimeout(TO.current)
        }), []), SO
      }("loaded" === eO.status ? eO.leaderboard : null), iO = function(OO) {
        const [DO, MO] = (0, uO.useState)(null), TO = "loaded" === OO.status ? OO.leaderboard.goalProgress : void 0;
        return (0, uO.useEffect)((() => {
          TO && MO(TO)
        }), [TO]), DO
      }(eO), YO = LO.f[`profileEffect_${UO.prizePack}`], WO = YO ? null : (0, aO.d)(UO.prizePack);
      if (sO) return null;
      const fO = "loaded" === eO.status ? eO.leaderboard : null,
        NO = null !== (DO = null === fO || void 0 === fO ? void 0 : fO.entries) && void 0 !== DO ? DO : null,
        lO = null !== fO && void 0 !== fO && fO.own && null !== NO && !NO.some((OO => OO.isOwn)) ? fO.own : null;
      return (0, XO.jsx)("section", {
        className: IO()("GameEventPanel", "AnimFadeIn", {
          GameEventPanelInPlace: HO
        }),
        children: (0, XO.jsxs)(TO.b, {
          level: 3,
          size: "medium",
          className: "GameEventPanelCard",
          children: [(0, XO.jsxs)("div", {
            className: "GameEventPanelInfo",
            children: [(0, XO.jsxs)("div", {
              className: "GameEventPanelStatus",
              children: [(0, XO.jsxs)("span", {
                className: "GameEventPanelLive",
                children: [(0, XO.jsx)("span", {
                  className: "GameEventPanelLiveDot"
                }), KO("gameEvents:live")]
              }), (0, XO.jsxs)("span", {
                className: "GameEventPanelEndsIn",
                children: [KO("gameEvents:endsIn"), (0, XO.jsx)(EO.e, {
                  toTime: UO.endsAt,
                  onReachEndOfCountdown: () => {
                    AO(!0)
                  }
                })]
              })]
            }), (0, XO.jsx)("h2", {
              className: "GameEventPanelTitle",
              children: KO(UO.titleKey)
            }), UO.descriptionKey && (0, XO.jsx)("p", {
              className: "GameEventPanelDescription",
              children: KO(UO.descriptionKey)
            }), (0, XO.jsxs)("div", {
              className: "GameEventPanelPrize",
              children: [(0, XO.jsxs)("div", {
                className: "GameEventPanelPrizeSummary",
                children: [(YO || WO) && (0, XO.jsxs)("div", {
                  className: "GameEventPanelPrizePreview",
                  children: [YO && (0, XO.jsx)(YO, {}), WO && (0, XO.jsx)("img", {
                    className: "GameEventPanelPrizeImage",
                    src: WO,
                    alt: ""
                  })]
                }), (0, XO.jsxs)("div", {
                  className: "GameEventPanelPrizeText",
                  children: [(0, XO.jsx)("div", {
                    className: "GameEventPanelPrizeLabel",
                    children: KO("gameEvents:prize")
                  }), (0, XO.jsx)("div", {
                    className: "GameEventPanelPrizeName",
                    children: KO(UO.prizeNameKey)
                  })]
                })]
              }), (0, XO.jsx)(ZO, {
                event: UO,
                progress: iO
              })]
            })]
          }), (0, XO.jsxs)("div", {
            className: "GameEventPanelLeaderboard",
            children: [(0, XO.jsxs)("div", {
              className: "GameEventPanelLeaderboardHeader",
              children: [(0, XO.jsx)("h3", {
                className: "GameEventPanelLeaderboardTitle",
                children: KO(UO.leaderboard.titleKey)
              }), (0, XO.jsx)(PO.c, {
                ariaLabel: KO("gameEvents:leaderboardScope"),
                options: SO.d.map((OO => ({
                  value: OO,
                  label: KO(`gameEvents:${OO}Scope`)
                }))),
                value: RO,
                onChange: jO
              })]
            }), "loading" === eO.status && (0, XO.jsx)("div", {
              className: "GameEventPanelLeaderboardLoader AnimFadeIn",
              children: (0, XO.jsx)(gO.c, {})
            }), ("unavailable" === eO.status || "loaded" === eO.status && null === NO) && (0, XO.jsx)("div", {
              className: "GameEventPanelLeaderboardMessage",
              children: KO("gameEvents:leaderboardUnavailable")
            }), null !== NO && 0 === NO.length && (0, XO.jsx)("div", {
              className: "GameEventPanelLeaderboardMessage",
              children: KO("friends" === RO ? "gameEvents:friendsLeaderboardEmpty" : "gameEvents:leaderboardEmpty")
            }), null !== NO && NO.length > 0 && (0, XO.jsx)("ol", {
              className: "GameEventPanelRows",
              children: NO.map((OO => {
                const DO = yO[OO.player.name];
                return (0, XO.jsxs)("li", {
                  className: IO()("GameEventPanelRow", {
                    GameEventPanelRowOwn: OO.isOwn,
                    GameEventPanelRowTop: OO.rank <= 3
                  }),
                  children: [(0, XO.jsxs)("span", {
                    className: "GameEventPanelRank",
                    children: ["#", OO.rank]
                  }), (0, XO.jsx)("div", {
                    className: "GameEventPanelPlayer",
                    children: (0, XO.jsx)(zO.h, {
                      playerSocialPreview: {
                        ...OO.player,
                        location: {
                          status: "offline"
                        }
                      },
                      showLocation: !1
                    })
                  }), void 0 !== DO && (0, XO.jsxs)("span", {
                    className: "GameEventPanelGain",
                    children: ["+", DO.amount.toLocaleString()]
                  }, DO.key), (0, XO.jsx)("span", {
                    className: "GameEventPanelScore",
                    children: OO.value.toLocaleString()
                  })]
                }, OO.player.name)
              }))
            }), lO && (0, XO.jsxs)("div", {
              className: "GameEventPanelRow GameEventPanelRowOwn GameEventPanelOwnRow",
              children: [(0, XO.jsxs)("span", {
                className: "GameEventPanelRank",
                children: ["#", lO.rank.toLocaleString()]
              }), (0, XO.jsx)("span", {
                className: "GameEventPanelPlayer",
                children: KO("gameEvents:yourPlace")
              }), (0, XO.jsx)("span", {
                className: "GameEventPanelScore",
                children: lO.value.toLocaleString()
              })]
            })]
          }), CO]
        })
      })
    }

    function ZO(OO) {
      let {
        event: DO,
        progress: MO
      } = OO;
      const {
        t: TO
      } = (0, QO.E)(), SO = null !== MO && DO.prizeGoals.some(((OO, DO) => MO[DO] >= OO.target));
      let HO = 1 === DO.prizeGoals.length ? "gameEvents:goalHeading" : "gameEvents:goalsHeading";
      return SO && (HO = "gameEvents:prizeEarned"), (0, XO.jsxs)("div", {
        className: "GameEventPanelGoals",
        children: [(0, XO.jsx)("div", {
          className: "GameEventPanelGoalsHeading",
          children: TO(HO)
        }), (0, XO.jsx)("div", {
          className: "GameEventPanelGoalRow",
          children: DO.prizeGoals.map(((OO, DO) => {
            const SO = null === MO ? null : Math.min(MO[DO], OO.target);
            return (0, XO.jsxs)(uO.Fragment, {
              children: [DO > 0 && (0, XO.jsx)("div", {
                className: "GameEventPanelGoalsOr",
                children: TO("gameEvents:goalsOr")
              }), (0, XO.jsxs)("div", {
                className: IO()("GameEventPanelGoal", {
                  GameEventPanelGoalDone: SO === OO.target
                }),
                children: [(0, XO.jsx)("span", {
                  className: "GameEventPanelGoalLabel",
                  children: TO(OO.labelKey)
                }), (0, XO.jsxs)("div", {
                  className: "GameEventPanelGoalBar",
                  children: [(0, XO.jsx)("div", {
                    className: "GameEventPanelGoalBarFill",
                    style: {
                      width: (null !== SO && void 0 !== SO ? SO : 0) / OO.target * 100 + "%"
                    }
                  }), null !== SO && (0, XO.jsxs)("span", {
                    className: "GameEventPanelGoalCount",
                    children: [SO.toLocaleString(), " / ", OO.target.toLocaleString()]
                  })]
                })]
              })]
            }, OO.board)
          }))
        })]
      })
    }
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);