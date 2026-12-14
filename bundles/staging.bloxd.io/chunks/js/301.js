export const id = 301;
export const ids = [301];
export const modules = {
  41240: (YY, QY, bY) => {
    bY.r(QY), bY.d(QY, {
      default: () => cY
    });
    var lY = bY(1391),
      HY = bY.n(lY),
      vY = bY(64),
      qY = bY(1976),
      BY = bY(1379),
      VY = bY(131),
      yY = bY(1517),
      pY = bY(2566),
      ZY = bY(1900),
      fY = bY(1968),
      CY = bY(6248),
      oY = bY(1813),
      FY = bY(6173),
      xY = bY(1418);
    const KY = 2;

    function eY(YY) {
      return "firstPartyGame" === YY.type ? {
        type: "game",
        gameNameWithVariation: YY.gameNameWithVariation
      } : {
        type: "preview",
        preview: YY.preview
      }
    }

    function DY(YY) {
      let {
        game: QY,
        showPlaceholder: bY
      } = YY;
      return null !== QY ? (0, xY.jsx)(FY.f, {
        source: eY(QY),
        gameWidth: "100%",
        useLongRatio: !0,
        entrySource: "customGamePlace"
      }) : bY ? (0, xY.jsx)(FY.e, {
        gameWidth: "100%",
        useLongRatio: !0
      }) : null
    }

    function GY(YY) {
      var QY;
      let {
        category: bY,
        title: lY,
        tintColour: HY,
        layout: vY,
        gameCount: qY,
        games: BY,
        landscape: VY = !1
      } = YY;
      const yY = null !== (QY = null === BY || void 0 === BY ? void 0 : BY.slice(0, qY)) && void 0 !== QY ? QY : [],
        pY = {
          "--custom-game-place-tint": HY
        },
        ZY = vY.bigTiles ? "calc(var(--custom-game-place-tile-width) * 2 + var(--custom-game-place-inner-gap))" : "var(--custom-game-place-tile-width)",
        CY = vY.bigTiles ? 1 : KY;
      return (0, xY.jsxs)("div", {
        className: "CustomGamePlacePanel AnimFadeIn",
        style: pY,
        children: [(0, xY.jsx)("h2", {
          className: "CustomGamePlacePanelHeading",
          children: (0, xY.jsxs)(fY.LinkPreserveSearch, {
            to: `/custom-games/${encodeURIComponent(bY)}`,
            className: "CustomGamePlacePanelTitle SmallTextBold",
            children: [(0, xY.jsx)("span", {
              children: lY
            }), (0, xY.jsx)(oY.e, {
              name: "arrow-up"
            })]
          })
        }), (0, xY.jsx)("div", {
          className: "CustomGamePlacePanelGames",
          style: {
            gridTemplateColumns: `repeat(${VY?vY.columnCount:CY}, ${VY?ZY:"minmax(0, 1fr)"})`,
            rowGap: VY && vY.bigTiles ? "calc(var(--custom-game-place-inner-gap) * 5 / 3)" : void 0
          },
          children: Array.from({
            length: qY
          }, ((YY, QY) => {
            var bY;
            return (0, xY.jsx)(DY, {
              game: null !== (bY = yY[QY]) && void 0 !== bY ? bY : null,
              showPlaceholder: !BY
            }, QY)
          }))
        })]
      })
    }
    const AY = {
      parkourPlace: YY => (0, xY.jsxs)("div", {
        className: "CustomGamePlaceMosaic CustomGamePlaceMosaicLandscape AnimFadeIn",
        children: [(0, xY.jsxs)("div", {
          className: "CustomGamePlaceUpper",
          children: [(0, xY.jsxs)("div", {
            className: "CustomGamePlaceMain",
            children: [(0, xY.jsxs)("div", {
              className: "CustomGamePlaceRow",
              children: [YY(0), YY(2)]
            }), YY(1)]
          }), YY(4)]
        }), (0, xY.jsxs)("div", {
          className: "CustomGamePlaceRow",
          children: [YY(3), YY(5)]
        })]
      }),
      holidayPlace: YY => (0, xY.jsx)("div", {
        className: "CustomGamePlaceMosaic CustomGamePlaceMosaicLandscape HolidayPlaceMosaic AnimFadeIn",
        children: (0, xY.jsxs)("div", {
          className: "CustomGamePlaceRow",
          children: [YY(0), YY(1)]
        })
      })
    };

    function LY(YY) {
      let {
        place: QY,
        categories: bY
      } = YY;
      return AY[QY]((YY => {
        const QY = bY[YY];
        return (0, xY.jsx)(GY, {
          ...QY,
          landscape: !0
        }, QY.id)
      }))
    }
    const mY = {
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
    var PY = bY(1436),
      rY = bY(41228);
    const jY = !1;

    function cY() {
      var YY;
      const {
        t: QY
      } = (0, yY.B)(), bY = (0, qY.B)(), lY = (0, PY.t)(), oY = (0, CY.c)({
        refresh: !0
      }), FY = function(YY) {
        const [QY, bY] = (0, vY.useState)((() => Date.now())), lY = (0, BY.p)(YY) ? (0, BY.j)(YY, QY) : null;
        return (0, vY.useEffect)((() => {
          if (null === lY) return;
          const YY = setTimeout((() => {
            bY(Date.now())
          }), Math.min(lY, pY.b));
          return () => {
            clearTimeout(YY)
          }
        }), [lY]), jY && (0, BY.p)(YY) ? (0, BY.o)(YY, QY) : null
      }(bY.customGamePlace), KY = bY.customGamePlace;
      if (!(0, BY.p)(KY)) return (0, xY.jsx)(fY.NavigatePreserveSearch, {
        to: "/"
      });
      const eY = VY.d[KY],
        DY = BY.d[KY],
        AY = null !== (YY = null === oY || void 0 === oY ? void 0 : oY[KY]) && void 0 !== YY ? YY : null,
        cY = mY[KY],
        hY = DY.map(((YY, bY) => {
          var lY;
          return {
            id: YY.id,
            category: YY.category,
            title: QY(YY.displayTranslationKey),
            tintColour: YY.tintColour,
            layout: cY[bY],
            gameCount: YY.maxGames,
            games: null !== (lY = null === AY || void 0 === AY ? void 0 : AY[YY.id]) && void 0 !== lY ? lY : null
          }
        }));
      return (0, xY.jsxs)("div", {
        className: HY()("CustomGamePlaceContainer", "AnimFadeIn", {
          HolidayPlace: "holidayPlace" === KY
        }),
        children: [(0, xY.jsx)("div", {
          className: "BackgroundImage",
          style: {
            backgroundImage: `url(/textures/games/${KY}/${eY.largePicture}.png)`
          }
        }), (0, xY.jsx)("h1", {
          className: "VisuallyHidden",
          children: QY(eY.title)
        }), (0, xY.jsx)("div", {
          className: "CustomGamePlaceHeaderContainer",
          children: (0, xY.jsx)(ZY.c, {
            onClick: () => (0, fY.navigatePreserveSearch)("/"),
            children: QY("homePage:backToGames")
          })
        }), !lY && (0, xY.jsx)(LY, {
          place: KY,
          categories: hY
        }), lY && (0, xY.jsx)("div", {
          className: HY()("CustomGamePlaceMosaic", "CustomGamePlaceMosaicPortrait"),
          children: hY.map((YY => (0, xY.jsx)(GY, {
            ...YY
          }, YY.id)))
        }), null !== FY && (0, xY.jsx)(rY.c, {
          eventName: FY,
          inPlace: !0
        })]
      })
    }
  },
  41228: (YY, QY, bY) => {
    bY.d(QY, {
      c: () => GY
    });
    var lY = bY(1587),
      HY = bY(1388),
      vY = bY(1391),
      qY = bY.n(vY),
      BY = bY(64),
      VY = bY(1956),
      yY = bY(4801),
      pY = bY(1517),
      ZY = bY(3937),
      fY = bY(1914),
      CY = bY(4734),
      oY = bY(4476),
      FY = bY(4846),
      xY = bY(1440),
      KY = bY(1418);
    const eY = 15e3,
      DY = 2500;

    function GY(YY) {
      var QY;
      let {
        eventName: bY,
        inPlace: vY = !1,
        children: GY
      } = YY;
      const {
        t: LY
      } = (0, pY.B)(), mY = HY.e[bY], [PY, rY] = (0, BY.useState)((() => Date.now() >= mY.endsAt.getTime())), [jY, cY] = (0, BY.useState)("overall"), hY = function(YY, QY) {
        const {
          userContext: bY,
          isUserContextUpdating: lY
        } = (0, xY.c)(), HY = `${YY}:${QY}`, [vY, qY] = (0, BY.useState)({
          requestKey: HY,
          leaderboard: {
            status: "loading"
          }
        });
        return (0, BY.useEffect)((() => {
          if (lY) return;
          let vY, BY = !1;
          const yY = async () => {
            if ("visible" === document.visibilityState) try {
              const lY = await VY.c.getGameEventLeaderboard(bY, {
                event: YY,
                scope: QY
              });
              BY || qY({
                requestKey: HY,
                leaderboard: {
                  status: "loaded",
                  leaderboard: lY
                }
              })
            } catch {
              BY || qY((YY => YY.requestKey === HY && "loaded" === YY.leaderboard.status ? YY : {
                requestKey: HY,
                leaderboard: {
                  status: "unavailable"
                }
              }))
            }
            BY || (vY = setTimeout(yY, eY))
          };
          return yY(), () => {
            BY = !0, clearTimeout(vY)
          }
        }), [YY, QY, HY, bY, lY]), vY.requestKey === HY ? vY.leaderboard : {
          status: "loading"
        }
      }(bY, jY), wY = function(YY) {
        const QY = (0, BY.useRef)(null),
          bY = (0, BY.useRef)(0),
          lY = (0, BY.useRef)(),
          [HY, vY] = (0, BY.useState)({});
        return (0, BY.useEffect)((() => {
          const HY = null === YY || void 0 === YY ? void 0 : YY.entries;
          if (!HY) return;
          const qY = new Map(HY.map((YY => [YY.player.name, YY.value]))),
            BY = QY.current;
          if (QY.current = qY, null === BY) return;
          const VY = {};
          for (const [YY, QY] of qY) {
            const lY = BY.get(YY);
            void 0 !== lY && QY > lY && (VY[YY] = {
              amount: QY - lY,
              key: bY.current++
            })
          }
          0 !== Object.keys(VY).length && (vY(VY), clearTimeout(lY.current), lY.current = setTimeout((() => {
            vY({})
          }), DY))
        }), [YY]), (0, BY.useEffect)((() => () => {
          clearTimeout(lY.current)
        }), []), HY
      }("loaded" === hY.status ? hY.leaderboard : null), dY = function(YY) {
        const [QY, bY] = (0, BY.useState)(null), lY = "loaded" === YY.status ? YY.leaderboard.goalProgress : void 0;
        return (0, BY.useEffect)((() => {
          lY && bY(lY)
        }), [lY]), QY
      }(hY), gY = ZY.f[`profileEffect_${mY.prizePack}`], zY = gY ? null : (0, yY.b)(mY.prizePack);
      if (PY) return null;
      const iY = "loaded" === hY.status ? hY.leaderboard : null,
        uY = null !== (QY = null === iY || void 0 === iY ? void 0 : iY.entries) && void 0 !== QY ? QY : null,
        OY = null !== iY && void 0 !== iY && iY.own && null !== uY && !uY.some((YY => YY.isOwn)) ? iY.own : null;
      return (0, KY.jsx)("section", {
        className: qY()("GameEventPanel", "AnimFadeIn", {
          GameEventPanelInPlace: vY
        }),
        children: (0, KY.jsxs)(lY.c, {
          level: 3,
          size: "medium",
          className: "GameEventPanelCard",
          children: [(0, KY.jsxs)("div", {
            className: "GameEventPanelInfo",
            children: [(0, KY.jsxs)("div", {
              className: "GameEventPanelStatus",
              children: [(0, KY.jsxs)("span", {
                className: "GameEventPanelLive",
                children: [(0, KY.jsx)("span", {
                  className: "GameEventPanelLiveDot"
                }), LY("gameEvents:live")]
              }), (0, KY.jsxs)("span", {
                className: "GameEventPanelEndsIn",
                children: [LY("gameEvents:endsIn"), (0, KY.jsx)(oY.c, {
                  toTime: mY.endsAt,
                  onReachEndOfCountdown: () => {
                    rY(!0)
                  }
                })]
              })]
            }), (0, KY.jsx)("h2", {
              className: "GameEventPanelTitle",
              children: LY(mY.titleKey)
            }), mY.descriptionKey && (0, KY.jsx)("p", {
              className: "GameEventPanelDescription",
              children: LY(mY.descriptionKey)
            }), (0, KY.jsxs)("div", {
              className: "GameEventPanelPrize",
              children: [(0, KY.jsxs)("div", {
                className: "GameEventPanelPrizeSummary",
                children: [(gY || zY) && (0, KY.jsxs)("div", {
                  className: "GameEventPanelPrizePreview",
                  children: [gY && (0, KY.jsx)(gY, {}), zY && (0, KY.jsx)("img", {
                    className: "GameEventPanelPrizeImage",
                    src: zY,
                    alt: ""
                  })]
                }), (0, KY.jsxs)("div", {
                  className: "GameEventPanelPrizeText",
                  children: [(0, KY.jsx)("div", {
                    className: "GameEventPanelPrizeLabel",
                    children: LY("gameEvents:prize")
                  }), (0, KY.jsx)("div", {
                    className: "GameEventPanelPrizeName",
                    children: LY(mY.prizeNameKey)
                  })]
                })]
              }), (0, KY.jsx)(AY, {
                event: mY,
                progress: dY
              })]
            })]
          }), (0, KY.jsxs)("div", {
            className: "GameEventPanelLeaderboard",
            children: [(0, KY.jsxs)("div", {
              className: "GameEventPanelLeaderboardHeader",
              children: [(0, KY.jsx)("h3", {
                className: "GameEventPanelLeaderboardTitle",
                children: LY(mY.leaderboard.titleKey)
              }), (0, KY.jsx)(FY.e, {
                ariaLabel: LY("gameEvents:leaderboardScope"),
                options: HY.d.map((YY => ({
                  value: YY,
                  label: LY(`gameEvents:${YY}Scope`)
                }))),
                value: jY,
                onChange: cY
              })]
            }), "loading" === hY.status && (0, KY.jsx)("div", {
              className: "GameEventPanelLeaderboardLoader AnimFadeIn",
              children: (0, KY.jsx)(fY.d, {})
            }), ("unavailable" === hY.status || "loaded" === hY.status && null === uY) && (0, KY.jsx)("div", {
              className: "GameEventPanelLeaderboardMessage",
              children: LY("gameEvents:leaderboardUnavailable")
            }), null !== uY && 0 === uY.length && (0, KY.jsx)("div", {
              className: "GameEventPanelLeaderboardMessage",
              children: LY("friends" === jY ? "gameEvents:friendsLeaderboardEmpty" : "gameEvents:leaderboardEmpty")
            }), null !== uY && uY.length > 0 && (0, KY.jsx)("ol", {
              className: "GameEventPanelRows",
              children: uY.map((YY => {
                const QY = wY[YY.player.name];
                return (0, KY.jsxs)("li", {
                  className: qY()("GameEventPanelRow", {
                    GameEventPanelRowOwn: YY.isOwn,
                    GameEventPanelRowTop: YY.rank <= 3
                  }),
                  children: [(0, KY.jsxs)("span", {
                    className: "GameEventPanelRank",
                    children: ["#", YY.rank]
                  }), (0, KY.jsx)("div", {
                    className: "GameEventPanelPlayer",
                    children: (0, KY.jsx)(CY.f, {
                      playerSocialPreview: {
                        ...YY.player,
                        location: {
                          status: "offline"
                        }
                      },
                      showLocation: !1
                    })
                  }), void 0 !== QY && (0, KY.jsxs)("span", {
                    className: "GameEventPanelGain",
                    children: ["+", QY.amount.toLocaleString()]
                  }, QY.key), (0, KY.jsx)("span", {
                    className: "GameEventPanelScore",
                    children: YY.value.toLocaleString()
                  })]
                }, YY.player.name)
              }))
            }), OY && (0, KY.jsxs)("div", {
              className: "GameEventPanelRow GameEventPanelRowOwn GameEventPanelOwnRow",
              children: [(0, KY.jsxs)("span", {
                className: "GameEventPanelRank",
                children: ["#", OY.rank.toLocaleString()]
              }), (0, KY.jsx)("span", {
                className: "GameEventPanelPlayer",
                children: LY("gameEvents:yourPlace")
              }), (0, KY.jsx)("span", {
                className: "GameEventPanelScore",
                children: OY.value.toLocaleString()
              })]
            })]
          }), GY]
        })
      })
    }

    function AY(YY) {
      let {
        event: QY,
        progress: bY
      } = YY;
      const {
        t: lY
      } = (0, pY.B)(), HY = null !== bY && QY.prizeGoals.some(((YY, QY) => bY[QY] >= YY.target));
      let vY = 1 === QY.prizeGoals.length ? "gameEvents:goalHeading" : "gameEvents:goalsHeading";
      return HY && (vY = "gameEvents:prizeEarned"), (0, KY.jsxs)("div", {
        className: "GameEventPanelGoals",
        children: [(0, KY.jsx)("div", {
          className: "GameEventPanelGoalsHeading",
          children: lY(vY)
        }), (0, KY.jsx)("div", {
          className: "GameEventPanelGoalRow",
          children: QY.prizeGoals.map(((YY, QY) => {
            const HY = null === bY ? null : Math.min(bY[QY], YY.target);
            return (0, KY.jsxs)(BY.Fragment, {
              children: [QY > 0 && (0, KY.jsx)("div", {
                className: "GameEventPanelGoalsOr",
                children: lY("gameEvents:goalsOr")
              }), (0, KY.jsxs)("div", {
                className: qY()("GameEventPanelGoal", {
                  GameEventPanelGoalDone: HY === YY.target
                }),
                children: [(0, KY.jsx)("span", {
                  className: "GameEventPanelGoalLabel",
                  children: lY(YY.labelKey)
                }), (0, KY.jsxs)("div", {
                  className: "GameEventPanelGoalBar",
                  children: [(0, KY.jsx)("div", {
                    className: "GameEventPanelGoalBarFill",
                    style: {
                      width: (null !== HY && void 0 !== HY ? HY : 0) / YY.target * 100 + "%"
                    }
                  }), null !== HY && (0, KY.jsxs)("span", {
                    className: "GameEventPanelGoalCount",
                    children: [HY.toLocaleString(), " / ", YY.target.toLocaleString()]
                  })]
                })]
              })]
            }, YY.board)
          }))
        })]
      })
    }
  }
};
Object.freeze(modules);
for (const YY in modules) Object.freeze(modules[YY]);