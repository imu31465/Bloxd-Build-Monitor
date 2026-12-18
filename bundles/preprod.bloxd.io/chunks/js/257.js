export const id = 257;
export const ids = [257];
export const modules = {
  13218: (ee, Pe, Ne) => {
    Ne.r(Pe), Ne.d(Pe, {
      default: () => We
    });
    var Me = Ne(1373),
      qe = Ne.n(Me),
      ye = Ne(64),
      Ye = Ne(2034),
      te = Ne(1363),
      le = Ne(124),
      se = Ne(1535),
      Qe = Ne(2670),
      xe = Ne(6617),
      Re = Ne(2028),
      Le = Ne(6599),
      me = Ne(1874),
      he = Ne(6541),
      ue = Ne(1411);
    const He = 2;

    function Xe(ee) {
      return "firstPartyGame" === ee.type ? {
        type: "game",
        gameNameWithVariation: ee.gameNameWithVariation
      } : {
        type: "preview",
        preview: ee.preview
      }
    }

    function de(ee) {
      let {
        game: Pe,
        showPlaceholder: Ne
      } = ee;
      return null !== Pe ? (0, ue.jsx)(he.h, {
        source: Xe(Pe),
        gameWidth: "100%",
        useLongRatio: !0,
        entrySource: "customGamePlace"
      }) : Ne ? (0, ue.jsx)(he.d, {
        gameWidth: "100%",
        useLongRatio: !0
      }) : null
    }

    function Ve(ee) {
      var Pe;
      let {
        category: Ne,
        title: Me,
        tintColour: qe,
        layout: ye,
        gameCount: Ye,
        games: te,
        landscape: le = !1
      } = ee;
      const se = null !== (Pe = null === te || void 0 === te ? void 0 : te.slice(0, Ye)) && void 0 !== Pe ? Pe : [],
        Qe = {
          "--custom-game-place-tint": qe
        },
        xe = ye.bigTiles ? "calc(var(--custom-game-place-tile-width) * 2 + var(--custom-game-place-inner-gap))" : "var(--custom-game-place-tile-width)",
        Le = ye.bigTiles ? 1 : He;
      return (0, ue.jsxs)("div", {
        className: "CustomGamePlacePanel AnimFadeIn",
        style: Qe,
        children: [(0, ue.jsx)("h2", {
          className: "CustomGamePlacePanelHeading",
          children: (0, ue.jsxs)(Re.LinkPreserveSearch, {
            to: `/custom-games/${encodeURIComponent(Ne)}`,
            className: "CustomGamePlacePanelTitle SmallTextBold",
            children: [(0, ue.jsx)("span", {
              children: Me
            }), (0, ue.jsx)(me.b, {
              name: "arrow-up"
            })]
          })
        }), (0, ue.jsx)("div", {
          className: "CustomGamePlacePanelGames",
          style: {
            gridTemplateColumns: `repeat(${le?ye.columnCount:Le}, ${le?xe:"minmax(0, 1fr)"})`,
            rowGap: le && ye.bigTiles ? "calc(var(--custom-game-place-inner-gap) * 5 / 3)" : void 0
          },
          children: Array.from({
            length: Ye
          }, ((ee, Pe) => {
            var Ne;
            return (0, ue.jsx)(de, {
              game: null !== (Ne = se[Pe]) && void 0 !== Ne ? Ne : null,
              showPlaceholder: !te
            }, Pe)
          }))
        })]
      })
    }
    const Fe = {
      parkourPlace: ee => (0, ue.jsxs)("div", {
        className: "CustomGamePlaceMosaic CustomGamePlaceMosaicLandscape AnimFadeIn",
        children: [(0, ue.jsxs)("div", {
          className: "CustomGamePlaceUpper",
          children: [(0, ue.jsxs)("div", {
            className: "CustomGamePlaceMain",
            children: [(0, ue.jsxs)("div", {
              className: "CustomGamePlaceRow",
              children: [ee(0), ee(2)]
            }), ee(1)]
          }), ee(4)]
        }), (0, ue.jsxs)("div", {
          className: "CustomGamePlaceRow",
          children: [ee(3), ee(5)]
        })]
      }),
      holidayPlace: ee => (0, ue.jsx)("div", {
        className: "CustomGamePlaceMosaic CustomGamePlaceMosaicLandscape HolidayPlaceMosaic AnimFadeIn",
        children: (0, ue.jsxs)("div", {
          className: "CustomGamePlaceRow",
          children: [ee(0), ee(1)]
        })
      })
    };

    function Se(ee) {
      let {
        place: Pe,
        categories: Ne
      } = ee;
      return Fe[Pe]((ee => {
        const Pe = Ne[ee];
        return (0, ue.jsx)(Ve, {
          ...Pe,
          landscape: !0
        }, Pe.id)
      }))
    }
    const Ze = {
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
    var je = Ne(1449),
      Ke = Ne(13193);
    const ze = !1;

    function We() {
      var ee;
      const {
        t: Pe
      } = (0, se.D)(), Ne = (0, Ye.C)(), Me = (0, je.q)(), me = (0, Le.c)({
        refresh: !0
      }), he = function(ee) {
        const [Pe, Ne] = (0, ye.useState)((() => Date.now())), Me = (0, te.t)(ee) ? (0, te.i)(ee, Pe) : null;
        return (0, ye.useEffect)((() => {
          if (null === Me) return;
          const ee = setTimeout((() => {
            Ne(Date.now())
          }), Math.min(Me, Qe.e));
          return () => {
            clearTimeout(ee)
          }
        }), [Me]), ze && (0, te.t)(ee) ? (0, te.p)(ee, Pe) : null
      }(Ne.customGamePlace), He = Ne.customGamePlace;
      if (!(0, te.t)(He)) return (0, ue.jsx)(Re.NavigatePreserveSearch, {
        to: "/"
      });
      const Xe = le.d[He],
        de = te.b[He],
        Fe = null !== (ee = null === me || void 0 === me ? void 0 : me[He]) && void 0 !== ee ? ee : null,
        We = Ze[He],
        ke = de.map(((ee, Ne) => {
          var Me;
          return {
            id: ee.id,
            category: ee.category,
            title: Pe(ee.displayTranslationKey),
            tintColour: ee.tintColour,
            layout: We[Ne],
            gameCount: ee.maxGames,
            games: null !== (Me = null === Fe || void 0 === Fe ? void 0 : Fe[ee.id]) && void 0 !== Me ? Me : null
          }
        }));
      return (0, ue.jsxs)("div", {
        className: qe()("CustomGamePlaceContainer", "AnimFadeIn", {
          HolidayPlace: "holidayPlace" === He
        }),
        children: [(0, ue.jsx)("div", {
          className: "BackgroundImage",
          style: {
            backgroundImage: `url(/textures/games/${He}/${Xe.largePicture}.png)`
          }
        }), (0, ue.jsx)("h1", {
          className: "VisuallyHidden",
          children: Pe(Xe.title)
        }), (0, ue.jsx)("div", {
          className: "CustomGamePlaceHeaderContainer",
          children: (0, ue.jsx)(xe.b, {
            onClick: () => (0, Re.navigatePreserveSearch)("/"),
            children: Pe("homePage:backToGames")
          })
        }), !Me && (0, ue.jsx)(Se, {
          place: He,
          categories: ke
        }), Me && (0, ue.jsx)("div", {
          className: qe()("CustomGamePlaceMosaic", "CustomGamePlaceMosaicPortrait"),
          children: ke.map((ee => (0, ue.jsx)(Ve, {
            ...ee
          }, ee.id)))
        }), null !== he && (0, ue.jsx)(Ke.d, {
          eventName: he,
          inPlace: !0
        })]
      })
    }
  },
  13193: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      d: () => Ve
    });
    var Me = Ne(1623),
      qe = Ne(1368),
      ye = Ne(1373),
      Ye = Ne.n(ye),
      te = Ne(64),
      le = Ne(2006),
      se = Ne(4996),
      Qe = Ne(1535),
      xe = Ne(4045),
      Re = Ne(1982),
      Le = Ne(4928),
      me = Ne(4609),
      he = Ne(5060),
      ue = Ne(1458),
      He = Ne(1411);
    const Xe = 15e3,
      de = 2500;

    function Ve(ee) {
      var Pe;
      let {
        eventName: Ne,
        inPlace: ye = !1,
        children: Ve
      } = ee;
      const {
        t: Se
      } = (0, Qe.D)(), Ze = qe.g[Ne], [je, Ke] = (0, te.useState)((() => Date.now() >= Ze.endsAt.getTime())), [ze, We] = (0, te.useState)("overall"), ke = function(ee, Pe) {
        const {
          userContext: Ne,
          isUserContextUpdating: Me
        } = (0, ue.d)(), qe = `${ee}:${Pe}`, [ye, Ye] = (0, te.useState)({
          requestKey: qe,
          leaderboard: {
            status: "loading"
          }
        });
        return (0, te.useEffect)((() => {
          if (Me) return;
          let ye, te = !1;
          const se = async () => {
            if ("visible" === document.visibilityState) try {
              const Me = await le.c.getGameEventLeaderboard(Ne, {
                event: ee,
                scope: Pe
              });
              te || Ye({
                requestKey: qe,
                leaderboard: {
                  status: "loaded",
                  leaderboard: Me
                }
              })
            } catch {
              te || Ye((ee => ee.requestKey === qe && "loaded" === ee.leaderboard.status ? ee : {
                requestKey: qe,
                leaderboard: {
                  status: "unavailable"
                }
              }))
            }
            te || (ye = setTimeout(se, Xe))
          };
          return se(), () => {
            te = !0, clearTimeout(ye)
          }
        }), [ee, Pe, qe, Ne, Me]), ye.requestKey === qe ? ye.leaderboard : {
          status: "loading"
        }
      }(Ne, ze), De = function(ee) {
        const Pe = (0, te.useRef)(null),
          Ne = (0, te.useRef)(0),
          Me = (0, te.useRef)(),
          [qe, ye] = (0, te.useState)({});
        return (0, te.useEffect)((() => {
          const qe = null === ee || void 0 === ee ? void 0 : ee.entries;
          if (!qe) return;
          const Ye = new Map(qe.map((ee => [ee.player.name, ee.value]))),
            te = Pe.current;
          if (Pe.current = Ye, null === te) return;
          const le = {};
          for (const [ee, Pe] of Ye) {
            const Me = te.get(ee);
            void 0 !== Me && Pe > Me && (le[ee] = {
              amount: Pe - Me,
              key: Ne.current++
            })
          }
          0 !== Object.keys(le).length && (ye(le), clearTimeout(Me.current), Me.current = setTimeout((() => {
            ye({})
          }), de))
        }), [ee]), (0, te.useEffect)((() => () => {
          clearTimeout(Me.current)
        }), []), qe
      }("loaded" === ke.status ? ke.leaderboard : null), Je = function(ee) {
        const [Pe, Ne] = (0, te.useState)(null), Me = "loaded" === ee.status ? ee.leaderboard.goalProgress : void 0;
        return (0, te.useEffect)((() => {
          Me && Ne(Me)
        }), [Me]), Pe
      }(ke), ve = xe.e[`profileEffect_${Ze.prizePack}`], pe = ve ? null : (0, se.c)(Ze.prizePack);
      if (je) return null;
      const Ae = "loaded" === ke.status ? ke.leaderboard : null,
        ne = null !== (Pe = null === Ae || void 0 === Ae ? void 0 : Ae.entries) && void 0 !== Pe ? Pe : null,
        Ue = null !== Ae && void 0 !== Ae && Ae.own && null !== ne && !ne.some((ee => ee.isOwn)) ? Ae.own : null;
      return (0, He.jsx)("section", {
        className: Ye()("GameEventPanel", "AnimFadeIn", {
          GameEventPanelInPlace: ye
        }),
        children: (0, He.jsxs)(Me.e, {
          level: 3,
          size: "medium",
          className: "GameEventPanelCard",
          children: [(0, He.jsxs)("div", {
            className: "GameEventPanelInfo",
            children: [(0, He.jsxs)("div", {
              className: "GameEventPanelStatus",
              children: [(0, He.jsxs)("span", {
                className: "GameEventPanelLive",
                children: [(0, He.jsx)("span", {
                  className: "GameEventPanelLiveDot"
                }), Se("gameEvents:live")]
              }), (0, He.jsxs)("span", {
                className: "GameEventPanelEndsIn",
                children: [Se("gameEvents:endsIn"), (0, He.jsx)(me.b, {
                  toTime: Ze.endsAt,
                  onReachEndOfCountdown: () => {
                    Ke(!0)
                  }
                })]
              })]
            }), (0, He.jsx)("h2", {
              className: "GameEventPanelTitle",
              children: Se(Ze.titleKey)
            }), Ze.descriptionKey && (0, He.jsx)("p", {
              className: "GameEventPanelDescription",
              children: Se(Ze.descriptionKey)
            }), (0, He.jsxs)("div", {
              className: "GameEventPanelPrize",
              children: [(0, He.jsxs)("div", {
                className: "GameEventPanelPrizeSummary",
                children: [(ve || pe) && (0, He.jsxs)("div", {
                  className: "GameEventPanelPrizePreview",
                  children: [ve && (0, He.jsx)(ve, {}), pe && (0, He.jsx)("img", {
                    className: "GameEventPanelPrizeImage",
                    src: pe,
                    alt: ""
                  })]
                }), (0, He.jsxs)("div", {
                  className: "GameEventPanelPrizeText",
                  children: [(0, He.jsx)("div", {
                    className: "GameEventPanelPrizeLabel",
                    children: Se("gameEvents:prize")
                  }), (0, He.jsx)("div", {
                    className: "GameEventPanelPrizeName",
                    children: Se(Ze.prizeNameKey)
                  })]
                })]
              }), (0, He.jsx)(Fe, {
                event: Ze,
                progress: Je
              })]
            })]
          }), (0, He.jsxs)("div", {
            className: "GameEventPanelLeaderboard",
            children: [(0, He.jsxs)("div", {
              className: "GameEventPanelLeaderboardHeader",
              children: [(0, He.jsx)("h3", {
                className: "GameEventPanelLeaderboardTitle",
                children: Se(Ze.leaderboard.titleKey)
              }), (0, He.jsx)(he.d, {
                ariaLabel: Se("gameEvents:leaderboardScope"),
                options: qe.e.map((ee => ({
                  value: ee,
                  label: Se(`gameEvents:${ee}Scope`)
                }))),
                value: ze,
                onChange: We
              })]
            }), "loading" === ke.status && (0, He.jsx)("div", {
              className: "GameEventPanelLeaderboardLoader AnimFadeIn",
              children: (0, He.jsx)(Re.b, {})
            }), ("unavailable" === ke.status || "loaded" === ke.status && null === ne) && (0, He.jsx)("div", {
              className: "GameEventPanelLeaderboardMessage",
              children: Se("gameEvents:leaderboardUnavailable")
            }), null !== ne && 0 === ne.length && (0, He.jsx)("div", {
              className: "GameEventPanelLeaderboardMessage",
              children: Se("friends" === ze ? "gameEvents:friendsLeaderboardEmpty" : "gameEvents:leaderboardEmpty")
            }), null !== ne && ne.length > 0 && (0, He.jsx)("ol", {
              className: "GameEventPanelRows",
              children: ne.map((ee => {
                const Pe = De[ee.player.name];
                return (0, He.jsxs)("li", {
                  className: Ye()("GameEventPanelRow", {
                    GameEventPanelRowOwn: ee.isOwn,
                    GameEventPanelRowTop: ee.rank <= 3
                  }),
                  children: [(0, He.jsxs)("span", {
                    className: "GameEventPanelRank",
                    children: ["#", ee.rank]
                  }), (0, He.jsx)("div", {
                    className: "GameEventPanelPlayer",
                    children: (0, He.jsx)(Le.f, {
                      playerSocialPreview: {
                        ...ee.player,
                        location: {
                          status: "offline"
                        }
                      },
                      showLocation: !1
                    })
                  }), void 0 !== Pe && (0, He.jsxs)("span", {
                    className: "GameEventPanelGain",
                    children: ["+", Pe.amount.toLocaleString()]
                  }, Pe.key), (0, He.jsx)("span", {
                    className: "GameEventPanelScore",
                    children: ee.value.toLocaleString()
                  })]
                }, ee.player.name)
              }))
            }), Ue && (0, He.jsxs)("div", {
              className: "GameEventPanelRow GameEventPanelRowOwn GameEventPanelOwnRow",
              children: [(0, He.jsxs)("span", {
                className: "GameEventPanelRank",
                children: ["#", Ue.rank.toLocaleString()]
              }), (0, He.jsx)("span", {
                className: "GameEventPanelPlayer",
                children: Se("gameEvents:yourPlace")
              }), (0, He.jsx)("span", {
                className: "GameEventPanelScore",
                children: Ue.value.toLocaleString()
              })]
            })]
          }), Ve]
        })
      })
    }

    function Fe(ee) {
      let {
        event: Pe,
        progress: Ne
      } = ee;
      const {
        t: Me
      } = (0, Qe.D)(), qe = null !== Ne && Pe.prizeGoals.some(((ee, Pe) => Ne[Pe] >= ee.target));
      let ye = 1 === Pe.prizeGoals.length ? "gameEvents:goalHeading" : "gameEvents:goalsHeading";
      return qe && (ye = "gameEvents:prizeEarned"), (0, He.jsxs)("div", {
        className: "GameEventPanelGoals",
        children: [(0, He.jsx)("div", {
          className: "GameEventPanelGoalsHeading",
          children: Me(ye)
        }), (0, He.jsx)("div", {
          className: "GameEventPanelGoalRow",
          children: Pe.prizeGoals.map(((ee, Pe) => {
            const qe = null === Ne ? null : Math.min(Ne[Pe], ee.target);
            return (0, He.jsxs)(te.Fragment, {
              children: [Pe > 0 && (0, He.jsx)("div", {
                className: "GameEventPanelGoalsOr",
                children: Me("gameEvents:goalsOr")
              }), (0, He.jsxs)("div", {
                className: Ye()("GameEventPanelGoal", {
                  GameEventPanelGoalDone: qe === ee.target
                }),
                children: [(0, He.jsx)("span", {
                  className: "GameEventPanelGoalLabel",
                  children: Me(ee.labelKey)
                }), (0, He.jsxs)("div", {
                  className: "GameEventPanelGoalBar",
                  children: [(0, He.jsx)("div", {
                    className: "GameEventPanelGoalBarFill",
                    style: {
                      width: (null !== qe && void 0 !== qe ? qe : 0) / ee.target * 100 + "%"
                    }
                  }), null !== qe && (0, He.jsxs)("span", {
                    className: "GameEventPanelGoalCount",
                    children: [qe.toLocaleString(), " / ", ee.target.toLocaleString()]
                  })]
                })]
              })]
            }, ee.board)
          }))
        })]
      })
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);