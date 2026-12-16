export const id = 320;
export const ids = [320];
export const modules = {
  41590: (ww, Pw, Uw) => {
    Uw.r(Pw), Uw.d(Pw, {
      default: () => Mw
    });
    var Fw = Uw(1390),
      Dw = Uw.n(Fw),
      uw = Uw(76),
      jw = Uw(2030),
      pw = Uw(1374),
      ow = Uw(157),
      Lw = Uw(1527),
      Kw = Uw(2652),
      tw = Uw(6524),
      ew = Uw(2014),
      Qw = Uw(6491),
      hw = Uw(1853),
      Ew = Uw(6436),
      Zw = Uw(1428);
    const gw = 2;

    function Ww(ww) {
      return "firstPartyGame" === ww.type ? {
        type: "game",
        gameNameWithVariation: ww.gameNameWithVariation
      } : {
        type: "preview",
        preview: ww.preview
      }
    }

    function nw(ww) {
      let {
        game: Pw,
        showPlaceholder: Uw
      } = ww;
      return null !== Pw ? (0, Zw.jsx)(Ew.h, {
        source: Ww(Pw),
        gameWidth: "100%",
        useLongRatio: !0,
        entrySource: "customGamePlace"
      }) : Uw ? (0, Zw.jsx)(Ew.e, {
        gameWidth: "100%",
        useLongRatio: !0
      }) : null
    }

    function sw(ww) {
      var Pw;
      let {
        category: Uw,
        title: Fw,
        tintColour: Dw,
        layout: uw,
        gameCount: jw,
        games: pw,
        landscape: ow = !1
      } = ww;
      const Lw = null !== (Pw = null === pw || void 0 === pw ? void 0 : pw.slice(0, jw)) && void 0 !== Pw ? Pw : [],
        Kw = {
          "--custom-game-place-tint": Dw
        },
        tw = uw.bigTiles ? "calc(var(--custom-game-place-tile-width) * 2 + var(--custom-game-place-inner-gap))" : "var(--custom-game-place-tile-width)",
        Qw = uw.bigTiles ? 1 : gw;
      return (0, Zw.jsxs)("div", {
        className: "CustomGamePlacePanel AnimFadeIn",
        style: Kw,
        children: [(0, Zw.jsx)("h2", {
          className: "CustomGamePlacePanelHeading",
          children: (0, Zw.jsxs)(ew.LinkPreserveSearch, {
            to: `/custom-games/${encodeURIComponent(Uw)}`,
            className: "CustomGamePlacePanelTitle SmallTextBold",
            children: [(0, Zw.jsx)("span", {
              children: Fw
            }), (0, Zw.jsx)(hw.b, {
              name: "arrow-up"
            })]
          })
        }), (0, Zw.jsx)("div", {
          className: "CustomGamePlacePanelGames",
          style: {
            gridTemplateColumns: `repeat(${ow?uw.columnCount:Qw}, ${ow?tw:"minmax(0, 1fr)"})`,
            rowGap: ow && uw.bigTiles ? "calc(var(--custom-game-place-inner-gap) * 5 / 3)" : void 0
          },
          children: Array.from({
            length: jw
          }, ((ww, Pw) => {
            var Uw;
            return (0, Zw.jsx)(nw, {
              game: null !== (Uw = Lw[Pw]) && void 0 !== Uw ? Uw : null,
              showPlaceholder: !pw
            }, Pw)
          }))
        })]
      })
    }
    const aw = {
      parkourPlace: ww => (0, Zw.jsxs)("div", {
        className: "CustomGamePlaceMosaic CustomGamePlaceMosaicLandscape AnimFadeIn",
        children: [(0, Zw.jsxs)("div", {
          className: "CustomGamePlaceUpper",
          children: [(0, Zw.jsxs)("div", {
            className: "CustomGamePlaceMain",
            children: [(0, Zw.jsxs)("div", {
              className: "CustomGamePlaceRow",
              children: [ww(0), ww(2)]
            }), ww(1)]
          }), ww(4)]
        }), (0, Zw.jsxs)("div", {
          className: "CustomGamePlaceRow",
          children: [ww(3), ww(5)]
        })]
      }),
      holidayPlace: ww => (0, Zw.jsx)("div", {
        className: "CustomGamePlaceMosaic CustomGamePlaceMosaicLandscape HolidayPlaceMosaic AnimFadeIn",
        children: (0, Zw.jsxs)("div", {
          className: "CustomGamePlaceRow",
          children: [ww(0), ww(1)]
        })
      })
    };

    function Aw(ww) {
      let {
        place: Pw,
        categories: Uw
      } = ww;
      return aw[Pw]((ww => {
        const Pw = Uw[ww];
        return (0, Zw.jsx)(sw, {
          ...Pw,
          landscape: !0
        }, Pw.id)
      }))
    }
    const lw = {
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
    var dw = Uw(1448),
      Hw = Uw(41584);
    const qw = !1;

    function Mw() {
      var ww;
      const {
        t: Pw
      } = (0, Lw.F)(), Uw = (0, jw.A)(), Fw = (0, dw.w)(), hw = (0, Qw.b)({
        refresh: !0
      }), Ew = function(ww) {
        const [Pw, Uw] = (0, uw.useState)((() => Date.now())), Fw = (0, pw.p)(ww) ? (0, pw.i)(ww, Pw) : null;
        return (0, uw.useEffect)((() => {
          if (null === Fw) return;
          const ww = setTimeout((() => {
            Uw(Date.now())
          }), Math.min(Fw, Kw.d));
          return () => {
            clearTimeout(ww)
          }
        }), [Fw]), qw && (0, pw.p)(ww) ? (0, pw.n)(ww, Pw) : null
      }(Uw.customGamePlace), gw = Uw.customGamePlace;
      if (!(0, pw.p)(gw)) return (0, Zw.jsx)(ew.NavigatePreserveSearch, {
        to: "/"
      });
      const Ww = ow.b[gw],
        nw = pw.d[gw],
        aw = null !== (ww = null === hw || void 0 === hw ? void 0 : hw[gw]) && void 0 !== ww ? ww : null,
        Mw = lw[gw],
        mw = nw.map(((ww, Uw) => {
          var Fw;
          return {
            id: ww.id,
            category: ww.category,
            title: Pw(ww.displayTranslationKey),
            tintColour: ww.tintColour,
            layout: Mw[Uw],
            gameCount: ww.maxGames,
            games: null !== (Fw = null === aw || void 0 === aw ? void 0 : aw[ww.id]) && void 0 !== Fw ? Fw : null
          }
        }));
      return (0, Zw.jsxs)("div", {
        className: Dw()("CustomGamePlaceContainer", "AnimFadeIn", {
          HolidayPlace: "holidayPlace" === gw
        }),
        children: [(0, Zw.jsx)("div", {
          className: "BackgroundImage",
          style: {
            backgroundImage: `url(/textures/games/${gw}/${Ww.largePicture}.png)`
          }
        }), (0, Zw.jsx)("h1", {
          className: "VisuallyHidden",
          children: Pw(Ww.title)
        }), (0, Zw.jsx)("div", {
          className: "CustomGamePlaceHeaderContainer",
          children: (0, Zw.jsx)(tw.b, {
            onClick: () => (0, ew.navigatePreserveSearch)("/"),
            children: Pw("homePage:backToGames")
          })
        }), !Fw && (0, Zw.jsx)(Aw, {
          place: gw,
          categories: mw
        }), Fw && (0, Zw.jsx)("div", {
          className: Dw()("CustomGamePlaceMosaic", "CustomGamePlaceMosaicPortrait"),
          children: mw.map((ww => (0, Zw.jsx)(sw, {
            ...ww
          }, ww.id)))
        }), null !== Ew && (0, Zw.jsx)(Hw.e, {
          eventName: Ew,
          inPlace: !0
        })]
      })
    }
  },
  41584: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      e: () => sw
    });
    var Fw = Uw(1597),
      Dw = Uw(1383),
      uw = Uw(1390),
      jw = Uw.n(uw),
      pw = Uw(76),
      ow = Uw(1998),
      Lw = Uw(5028),
      Kw = Uw(1527),
      tw = Uw(4118),
      ew = Uw(1951),
      Qw = Uw(4950),
      hw = Uw(4665),
      Ew = Uw(5074),
      Zw = Uw(1455),
      gw = Uw(1428);
    const Ww = 15e3,
      nw = 2500;

    function sw(ww) {
      var Pw;
      let {
        eventName: Uw,
        inPlace: uw = !1,
        children: sw
      } = ww;
      const {
        t: Aw
      } = (0, Kw.F)(), lw = Dw.g[Uw], [dw, Hw] = (0, pw.useState)((() => Date.now() >= lw.endsAt.getTime())), [qw, Mw] = (0, pw.useState)("overall"), mw = function(ww, Pw) {
        const {
          userContext: Uw,
          isUserContextUpdating: Fw
        } = (0, Zw.b)(), Dw = `${ww}:${Pw}`, [uw, jw] = (0, pw.useState)({
          requestKey: Dw,
          leaderboard: {
            status: "loading"
          }
        });
        return (0, pw.useEffect)((() => {
          if (Fw) return;
          let uw, pw = !1;
          const Lw = async () => {
            if ("visible" === document.visibilityState) try {
              const Fw = await ow.e.getGameEventLeaderboard(Uw, {
                event: ww,
                scope: Pw
              });
              pw || jw({
                requestKey: Dw,
                leaderboard: {
                  status: "loaded",
                  leaderboard: Fw
                }
              })
            } catch {
              pw || jw((ww => ww.requestKey === Dw && "loaded" === ww.leaderboard.status ? ww : {
                requestKey: Dw,
                leaderboard: {
                  status: "unavailable"
                }
              }))
            }
            pw || (uw = setTimeout(Lw, Ww))
          };
          return Lw(), () => {
            pw = !0, clearTimeout(uw)
          }
        }), [ww, Pw, Dw, Uw, Fw]), uw.requestKey === Dw ? uw.leaderboard : {
          status: "loading"
        }
      }(Uw, qw), fw = function(ww) {
        const Pw = (0, pw.useRef)(null),
          Uw = (0, pw.useRef)(0),
          Fw = (0, pw.useRef)(),
          [Dw, uw] = (0, pw.useState)({});
        return (0, pw.useEffect)((() => {
          const Dw = null === ww || void 0 === ww ? void 0 : ww.entries;
          if (!Dw) return;
          const jw = new Map(Dw.map((ww => [ww.player.name, ww.value]))),
            pw = Pw.current;
          if (Pw.current = jw, null === pw) return;
          const ow = {};
          for (const [ww, Pw] of jw) {
            const Fw = pw.get(ww);
            void 0 !== Fw && Pw > Fw && (ow[ww] = {
              amount: Pw - Fw,
              key: Uw.current++
            })
          }
          0 !== Object.keys(ow).length && (uw(ow), clearTimeout(Fw.current), Fw.current = setTimeout((() => {
            uw({})
          }), nw))
        }), [ww]), (0, pw.useEffect)((() => () => {
          clearTimeout(Fw.current)
        }), []), Dw
      }("loaded" === mw.status ? mw.leaderboard : null), Bw = function(ww) {
        const [Pw, Uw] = (0, pw.useState)(null), Fw = "loaded" === ww.status ? ww.leaderboard.goalProgress : void 0;
        return (0, pw.useEffect)((() => {
          Fw && Uw(Fw)
        }), [Fw]), Pw
      }(mw), zw = tw.i[`profileEffect_${lw.prizePack}`], Yw = zw ? null : (0, Lw.b)(lw.prizePack);
      if (dw) return null;
      const Sw = "loaded" === mw.status ? mw.leaderboard : null,
        iw = null !== (Pw = null === Sw || void 0 === Sw ? void 0 : Sw.entries) && void 0 !== Pw ? Pw : null,
        kw = null !== Sw && void 0 !== Sw && Sw.own && null !== iw && !iw.some((ww => ww.isOwn)) ? Sw.own : null;
      return (0, gw.jsx)("section", {
        className: jw()("GameEventPanel", "AnimFadeIn", {
          GameEventPanelInPlace: uw
        }),
        children: (0, gw.jsxs)(Fw.d, {
          level: 3,
          size: "medium",
          className: "GameEventPanelCard",
          children: [(0, gw.jsxs)("div", {
            className: "GameEventPanelInfo",
            children: [(0, gw.jsxs)("div", {
              className: "GameEventPanelStatus",
              children: [(0, gw.jsxs)("span", {
                className: "GameEventPanelLive",
                children: [(0, gw.jsx)("span", {
                  className: "GameEventPanelLiveDot"
                }), Aw("gameEvents:live")]
              }), (0, gw.jsxs)("span", {
                className: "GameEventPanelEndsIn",
                children: [Aw("gameEvents:endsIn"), (0, gw.jsx)(hw.c, {
                  toTime: lw.endsAt,
                  onReachEndOfCountdown: () => {
                    Hw(!0)
                  }
                })]
              })]
            }), (0, gw.jsx)("h2", {
              className: "GameEventPanelTitle",
              children: Aw(lw.titleKey)
            }), lw.descriptionKey && (0, gw.jsx)("p", {
              className: "GameEventPanelDescription",
              children: Aw(lw.descriptionKey)
            }), (0, gw.jsxs)("div", {
              className: "GameEventPanelPrize",
              children: [(0, gw.jsxs)("div", {
                className: "GameEventPanelPrizeSummary",
                children: [(zw || Yw) && (0, gw.jsxs)("div", {
                  className: "GameEventPanelPrizePreview",
                  children: [zw && (0, gw.jsx)(zw, {}), Yw && (0, gw.jsx)("img", {
                    className: "GameEventPanelPrizeImage",
                    src: Yw,
                    alt: ""
                  })]
                }), (0, gw.jsxs)("div", {
                  className: "GameEventPanelPrizeText",
                  children: [(0, gw.jsx)("div", {
                    className: "GameEventPanelPrizeLabel",
                    children: Aw("gameEvents:prize")
                  }), (0, gw.jsx)("div", {
                    className: "GameEventPanelPrizeName",
                    children: Aw(lw.prizeNameKey)
                  })]
                })]
              }), (0, gw.jsx)(aw, {
                event: lw,
                progress: Bw
              })]
            })]
          }), (0, gw.jsxs)("div", {
            className: "GameEventPanelLeaderboard",
            children: [(0, gw.jsxs)("div", {
              className: "GameEventPanelLeaderboardHeader",
              children: [(0, gw.jsx)("h3", {
                className: "GameEventPanelLeaderboardTitle",
                children: Aw(lw.leaderboard.titleKey)
              }), (0, gw.jsx)(Ew.c, {
                ariaLabel: Aw("gameEvents:leaderboardScope"),
                options: Dw.e.map((ww => ({
                  value: ww,
                  label: Aw(`gameEvents:${ww}Scope`)
                }))),
                value: qw,
                onChange: Mw
              })]
            }), "loading" === mw.status && (0, gw.jsx)("div", {
              className: "GameEventPanelLeaderboardLoader AnimFadeIn",
              children: (0, gw.jsx)(ew.d, {})
            }), ("unavailable" === mw.status || "loaded" === mw.status && null === iw) && (0, gw.jsx)("div", {
              className: "GameEventPanelLeaderboardMessage",
              children: Aw("gameEvents:leaderboardUnavailable")
            }), null !== iw && 0 === iw.length && (0, gw.jsx)("div", {
              className: "GameEventPanelLeaderboardMessage",
              children: Aw("friends" === qw ? "gameEvents:friendsLeaderboardEmpty" : "gameEvents:leaderboardEmpty")
            }), null !== iw && iw.length > 0 && (0, gw.jsx)("ol", {
              className: "GameEventPanelRows",
              children: iw.map((ww => {
                const Pw = fw[ww.player.name];
                return (0, gw.jsxs)("li", {
                  className: jw()("GameEventPanelRow", {
                    GameEventPanelRowOwn: ww.isOwn,
                    GameEventPanelRowTop: ww.rank <= 3
                  }),
                  children: [(0, gw.jsxs)("span", {
                    className: "GameEventPanelRank",
                    children: ["#", ww.rank]
                  }), (0, gw.jsx)("div", {
                    className: "GameEventPanelPlayer",
                    children: (0, gw.jsx)(Qw.c, {
                      playerSocialPreview: {
                        ...ww.player,
                        location: {
                          status: "offline"
                        }
                      },
                      showLocation: !1
                    })
                  }), void 0 !== Pw && (0, gw.jsxs)("span", {
                    className: "GameEventPanelGain",
                    children: ["+", Pw.amount.toLocaleString()]
                  }, Pw.key), (0, gw.jsx)("span", {
                    className: "GameEventPanelScore",
                    children: ww.value.toLocaleString()
                  })]
                }, ww.player.name)
              }))
            }), kw && (0, gw.jsxs)("div", {
              className: "GameEventPanelRow GameEventPanelRowOwn GameEventPanelOwnRow",
              children: [(0, gw.jsxs)("span", {
                className: "GameEventPanelRank",
                children: ["#", kw.rank.toLocaleString()]
              }), (0, gw.jsx)("span", {
                className: "GameEventPanelPlayer",
                children: Aw("gameEvents:yourPlace")
              }), (0, gw.jsx)("span", {
                className: "GameEventPanelScore",
                children: kw.value.toLocaleString()
              })]
            })]
          }), sw]
        })
      })
    }

    function aw(ww) {
      let {
        event: Pw,
        progress: Uw
      } = ww;
      const {
        t: Fw
      } = (0, Kw.F)(), Dw = null !== Uw && Pw.prizeGoals.some(((ww, Pw) => Uw[Pw] >= ww.target));
      let uw = 1 === Pw.prizeGoals.length ? "gameEvents:goalHeading" : "gameEvents:goalsHeading";
      return Dw && (uw = "gameEvents:prizeEarned"), (0, gw.jsxs)("div", {
        className: "GameEventPanelGoals",
        children: [(0, gw.jsx)("div", {
          className: "GameEventPanelGoalsHeading",
          children: Fw(uw)
        }), (0, gw.jsx)("div", {
          className: "GameEventPanelGoalRow",
          children: Pw.prizeGoals.map(((ww, Pw) => {
            const Dw = null === Uw ? null : Math.min(Uw[Pw], ww.target);
            return (0, gw.jsxs)(pw.Fragment, {
              children: [Pw > 0 && (0, gw.jsx)("div", {
                className: "GameEventPanelGoalsOr",
                children: Fw("gameEvents:goalsOr")
              }), (0, gw.jsxs)("div", {
                className: jw()("GameEventPanelGoal", {
                  GameEventPanelGoalDone: Dw === ww.target
                }),
                children: [(0, gw.jsx)("span", {
                  className: "GameEventPanelGoalLabel",
                  children: Fw(ww.labelKey)
                }), (0, gw.jsxs)("div", {
                  className: "GameEventPanelGoalBar",
                  children: [(0, gw.jsx)("div", {
                    className: "GameEventPanelGoalBarFill",
                    style: {
                      width: (null !== Dw && void 0 !== Dw ? Dw : 0) / ww.target * 100 + "%"
                    }
                  }), null !== Dw && (0, gw.jsxs)("span", {
                    className: "GameEventPanelGoalCount",
                    children: [Dw.toLocaleString(), " / ", ww.target.toLocaleString()]
                  })]
                })]
              })]
            }, ww.board)
          }))
        })]
      })
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);