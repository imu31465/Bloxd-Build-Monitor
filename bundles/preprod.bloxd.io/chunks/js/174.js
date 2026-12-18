export const id = 174;
export const ids = [174];
export const modules = {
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
  },
  13186: (ee, Pe, Ne) => {
    Ne.r(Pe), Ne.d(Pe, {
      default: () => wP
    });
    var Me = Ne(1623),
      qe = Ne(449),
      ye = Ne(5186),
      Ye = Ne(5119),
      te = Ne(5202),
      le = Ne(6578),
      se = Ne(1535),
      Qe = Ne(37),
      xe = Ne(2398),
      Re = Ne(1847),
      Le = Ne(1974),
      me = Ne(1373),
      he = Ne.n(me),
      ue = Ne(2327),
      He = Ne(64),
      Xe = Ne(80),
      de = Ne(3123),
      Ve = Ne(120),
      Fe = Ne(2162),
      Se = Ne(1458),
      Ze = Ne(6169),
      je = Ne(7061),
      Ke = Ne(4609),
      ze = Ne(2610),
      We = Ne(6549),
      ke = Ne(13193),
      De = Ne(4525),
      Je = Ne(1411);

    function ve(ee) {
      var Pe;
      let {
        leaderboard: Ne,
        children: Me
      } = ee;
      const qe = null === (Pe = (0, De.p)()) || void 0 === Pe ? void 0 : Pe.gameSide;
      return void 0 === qe ? (0, Je.jsx)(Je.Fragment, {
        children: Me
      }) : (0, Je.jsx)(qe, {
        leaderboard: Ne,
        children: Me
      })
    }
    var pe = Ne(2066),
      Ae = Ne(2135),
      ne = Ne(1354),
      Ue = Ne(2187),
      we = Ne(1247),
      Ee = Ne(6541);

    function Te(ee) {
      let {
        gameNameWithVariation: Pe
      } = ee;
      const Ne = (0, pe.D)(Pe),
        [Me, qe] = (0, He.useState)(null);
      if ((0, He.useEffect)((() => {
          if (!Ne) return;
          let ee = !0;
          return Promise.all([(0, Ae.l)(Ne), (0, Ue.f)()]).then((Pe => {
            let [Ne] = Pe;
            ee && qe(Ne)
          })).catch((ee => {
            console.error(`Failed to load the page copy for ${Ne.name}`, ee)
          })), () => {
            ee = !1
          }
        }), [Ne]), !Ne || !Me || Me.name !== Ne.name) return null;
      const ye = (0, Ae.i)(Me),
        Ye = new Set((0, ne.b)((0, we.k)()).map((ee => (0, pe.x)(ee)))),
        te = Me.similarGames.filter((ee => Ye.has((0, pe.x)(ee))));
      return (0, Je.jsx)("div", {
        className: "GamePageContent",
        children: (0, Je.jsxs)("div", {
          className: "GamePageContentColumns",
          children: [(0, Je.jsxs)("section", {
            className: "GamePageContentSection",
            children: [(0, Je.jsx)("h2", {
              children: ye.whatIs
            }), Me.whatIs.map((ee => (0, Je.jsx)("p", {
              children: ee
            }, ee)))]
          }), (0, Je.jsxs)("section", {
            className: "GamePageContentSection",
            children: [(0, Je.jsx)("h2", {
              children: ye.howToPlay
            }), Me.howToPlay.map((ee => (0, Je.jsx)("p", {
              children: ee
            }, ee)))]
          }), (0, Je.jsxs)("section", {
            className: "GamePageContentSection",
            children: [(0, Je.jsx)("h2", {
              children: ye.features
            }), (0, Je.jsx)("ul", {
              children: Me.features.map((ee => (0, Je.jsx)("li", {
                children: ee
              }, ee)))
            })]
          }), (0, Je.jsxs)("aside", {
            className: "GamePageContentSection",
            children: [(0, Je.jsx)("h2", {
              children: ye.tips
            }), (0, Je.jsx)("ul", {
              children: Me.tips.map((ee => (0, Je.jsx)("li", {
                children: ee
              }, ee)))
            })]
          }), (0, Je.jsxs)("section", {
            className: "GamePageContentSection GamePageContentFaq",
            children: [(0, Je.jsx)("h2", {
              children: ye.faq
            }), Me.faq.map((ee => {
              let {
                question: Pe,
                answer: Ne
              } = ee;
              return (0, Je.jsxs)("div", {
                className: "GamePageContentFaqItem",
                children: [(0, Je.jsx)("h3", {
                  children: Pe
                }), (0, Je.jsx)("p", {
                  children: Ne
                })]
              }, Pe)
            }))]
          }), te.length > 0 && (0, Je.jsxs)("nav", {
            className: "GamePageContentSection GamePageContentSimilarGamesSection",
            children: [(0, Je.jsx)("h2", {
              children: ye.similarGames
            }), (0, Je.jsx)("ul", {
              className: "GamePageContentSimilarGames",
              children: te.map((ee => (0, Je.jsx)("li", {
                children: (0, Je.jsx)(Ee.h, {
                  source: {
                    type: "game",
                    gameNameWithVariation: ee
                  },
                  entrySource: "other",
                  gameWidth: "100%",
                  useLongRatio: !0
                })
              }, ee)))
            })]
          })]
        })
      })
    }
    var oe = Ne(1982),
      ge = Ne(1874),
      Ge = Ne(99),
      re = Ne(2006),
      Be = Ne(1464),
      Ce = Ne(7266),
      fe = Ne(2270),
      Ie = Ne(2034),
      ie = Ne(2028),
      Oe = Ne(2156),
      ce = Ne(1387),
      ae = Ne(1834),
      be = Ne(3101),
      eP = Ne(4928),
      PP = Ne(783),
      NP = Ne(767),
      MP = Ne(459),
      qP = Ne(1341),
      yP = Ne(2058),
      YP = Ne(1210),
      tP = Ne(1202),
      lP = Ne(23),
      sP = Ne(4488),
      QP = Ne(1332),
      xP = Ne(124),
      RP = Ne(4464),
      LP = Ne(437),
      mP = Ne(9626),
      hP = Ne(3036),
      uP = Ne(1658);

    function HP(ee) {
      let {
        preview: Pe,
        isBroken: Ne
      } = ee;
      const Me = null === Pe ? null : (0, Ye.g)(Pe, "small"),
        qe = (0, ye.f)(null !== Me && void 0 !== Me ? Me : Ye.r);
      return null === Pe ? (0, Je.jsx)("div", {
        className: he()("FeaturedGamesPopupSlotThumbnail FeaturedGamesPopupSlotThumbnailEmpty", {
          FeaturedGamesPopupSlotThumbnailBroken: Ne
        }),
        children: (0, Je.jsx)(ge.b, {
          name: Ne ? "triangle-exclamation" : "star"
        })
      }) : (0, Je.jsx)("div", {
        className: he()("FeaturedGamesPopupSlotThumbnail", le.e),
        style: (0, le.c)(qe),
        role: "img",
        "aria-label": Pe.name,
        children: (0, Je.jsx)(le.b, {
          image: qe
        })
      })
    }

    function XP(ee) {
      let {
        schematicId: Pe,
        gameName: Ne
      } = ee;
      const {
        userContext: Me
      } = (0, Se.d)(), ye = (0, hP.d)(), [Ye, te] = (0, He.useState)(null), [le, se] = (0, He.useState)(null), [Qe, xe] = (0, He.useState)(!1), Re = (0, He.useCallback)((() => {
        se(null), re.c.getFeaturedGames(Me).then((ee => {
          ye.current && te(ee.slots)
        })).catch((ee => {
          console.error("Failed to get featured games", ee), ye.current && se("Failed to load featured games")
        }))
      }), [Me, ye]);
      (0, He.useEffect)((() => {
        Re()
      }), [Re]);
      const me = (ee, Pe) => {
        Qe || (xe(!0), re.c.setFeaturedGame(Me, ee, Pe).then((() => {
          ye.current && Re()
        })).catch((ee => {
          console.error("Failed to set featured game", ee), ye.current && se("Failed to update the featured slot")
        })).finally((() => {
          ye.current && xe(!1)
        })))
      };
      return (0, Je.jsxs)("div", {
        className: "FeaturedGamesPopupBody",
        children: [(0, Je.jsx)(uP.b, {
          role: "heading",
          "aria-level": 1,
          children: "Featured Games"
        }), !Ye && !le && (0, Je.jsx)("div", {
          className: "FeaturedGamesPopupLoader",
          children: (0, Je.jsx)(oe.b, {})
        }), le && (0, Je.jsx)("div", {
          className: "FeaturedGamesPopupError",
          children: le
        }), Ye && (0, Je.jsxs)(Je.Fragment, {
          children: [(0, Je.jsx)("div", {
            className: "FeaturedGamesPopupSlots",
            children: Ye.map((ee => {
              const Ne = ee.schematicId === Pe,
                Me = null === ee.schematicId,
                {
                  categoryGroup: ye
                } = qe.J[ee.slotId];
              return (0, Je.jsxs)("div", {
                className: "FeaturedGamesPopupSlot",
                children: [(0, Je.jsx)(HP, {
                  preview: ee.preview,
                  isBroken: !Me
                }), (0, Je.jsxs)("div", {
                  className: "FeaturedGamesPopupSlotText",
                  children: [(0, Je.jsxs)("div", {
                    className: "FeaturedGamesPopupSlotLabel",
                    children: [(0, qe.lb)(ye), " \xb7 position", " ", (0, qe.K)(ee.slotId, qe.Kb) + 1, " of", " ", (0, qe.Hb)(ye, qe.Kb)]
                  }), Me && (0, Je.jsx)("div", {
                    className: "FeaturedGamesPopupSlotEmpty",
                    children: "Empty"
                  }), !Me && null !== ee.preview && (0, Je.jsx)("div", {
                    className: "FeaturedGamesPopupSlotGame",
                    children: ee.preview.name
                  }), !Me && null === ee.preview && (0, Je.jsxs)("div", {
                    className: "FeaturedGamesPopupSlotMissing",
                    children: [(0, Je.jsx)(ge.b, {
                      name: "triangle-exclamation"
                    }), " Pinned game is no longer published"]
                  })]
                }), (0, Je.jsxs)("div", {
                  className: "FeaturedGamesPopupSlotActions",
                  children: [Me && (0, Je.jsxs)(Le.r, {
                    className: "FeaturedGamesPopupSlotButton",
                    onClick: () => {
                      me(ee.slotId, Pe)
                    },
                    disabled: Qe,
                    children: [(0, Je.jsx)(ge.b, {
                      name: "star"
                    }), " Feature here"]
                  }), !Me && !Ne && (0, Je.jsxs)(Le.Z, {
                    className: "FeaturedGamesPopupSlotButton",
                    onClick: () => {
                      me(ee.slotId, Pe)
                    },
                    disabled: Qe,
                    children: [(0, Je.jsx)(ge.b, {
                      name: "star"
                    }), " Replace"]
                  }), !Me && (0, Je.jsxs)(Le.R, {
                    className: "FeaturedGamesPopupSlotButton",
                    onClick: () => {
                      me(ee.slotId, null)
                    },
                    disabled: Qe,
                    children: [(0, Je.jsx)(ge.b, {
                      name: "xmark"
                    }), " Clear"]
                  })]
                })]
              }, ee.slotId)
            }))
          }), (0, Je.jsx)("p", {
            className: "FeaturedGamesPopupHint",
            children: "A game leaves its slot once it ranks higher on its own."
          })]
        })]
      })
    }
    var dP = Ne(7374),
      VP = Ne(6622),
      FP = Ne(7099);
    const SP = 8,
      ZP = 12;

    function jP(ee) {
      let {
        customLobbies: Pe,
        favouriteLobbies: Ne,
        toggleLikeLobby: Me,
        showReport: qe
      } = ee;
      const [ye, Ye] = (0, He.useState)(SP);
      return (0, He.useEffect)((() => {
        if (ye >= Pe.length) return;
        let ee = !0;
        return (0, Ue.f)().then((() => {
          ee && Ye(ye + ZP)
        })), () => {
          ee = !1
        }
      }), [ye, Pe.length]), (0, Je.jsx)(Je.Fragment, {
        children: Pe.slice(0, ye).map((ee => (0, Je.jsx)(FP.e, {
          customLobby: ee,
          favouriteLobbies: Ne,
          toggleLikeLobby: Me,
          showReport: qe
        }, ee.name)))
      })
    }
    var KP = Ne(7106),
      zP = Ne(7131),
      WP = Ne(7081),
      kP = Ne(2192),
      DP = Ne(7310),
      JP = Ne(3120),
      vP = Ne(1318),
      pP = Ne(2212);
    var AP = Ne(12983);
    var nP = Ne(13201);
    const UP = (0, RP.c)() ? (0, He.lazy)((() => Promise.all([Ne.e(275), Ne.e(320), Ne.e(273), Ne.e(324), Ne.e(305)]).then((() => Ne(44112))))) : null;

    function wP() {
      const {
        gameNameWithVariation: ee
      } = (0, Ie.C)();
      if ((0, He.useEffect)(kP.s, []), ee && (0, PP.r)(ee)) return (0, Je.jsx)(EP, {
        urlId: ee
      }, ee);
      const Pe = ee && (0, NP.h)(ee) ? ee : "firstParty";
      return (0, Je.jsx)(oP, {}, Pe)
    }

    function EP(ee) {
      let {
        urlId: Pe
      } = ee;
      const {
        t: Ne
      } = (0, se.D)(), {
        userContext: Me,
        isUserContextUpdating: qe
      } = (0, Se.d)(), ye = (0, He.useMemo)((() => (0, fe.i)(Pe)), [Pe]);
      (0, He.useMemo)((() => {
        if (null === ye) return;
        const ee = Be.userContextManager.peekCurrentUserContext();
        (null !== ee ? re.c.getGame(ee, ye.schematicId) : Be.userContextManager.getCurrentUserContext().then((ee => re.c.getGame(ee, ye.schematicId)))).catch((ee => {
          null === (0, re.i)(ee) && console.error(`Failed to get the custom game ${ye.schematicId}`, ee), (0, fe.e)(Pe)
        }))
      }), [ye, Pe]);
      const [Ye, te] = (0, He.useState)(null), le = (0, Ce.b)();
      (0, He.useEffect)((() => {
        if (null !== ye || qe) return;
        let ee = !0;
        return re.c.getGameByUrlId(Me, Pe).then((Me => {
          ee && (Me.takenDown ? TP(Ne, Me) : te({
            urlId: Pe,
            game: Me
          }))
        })).catch((Me => {
          const qe = null !== (0, re.i)(Me);
          qe || console.error(`Failed to find the custom game with urlId ${Pe}`, Me), ee && (qe ? TP(Ne, null) : (0, ie.navigateToHomePage)())
        })), () => {
          ee = !1
        }
      }), [Pe, ye, qe, Me, Ne]);
      const Qe = null !== ye && void 0 !== ye ? ye : (null === Ye || void 0 === Ye ? void 0 : Ye.urlId) === Pe ? Ye.game : null;
      return null === Qe ? (0, Je.jsx)(oe.b, {}) : le ? (0, Je.jsx)(oP, {
        gameNameWithVariation: (0, NP.y)(Qe.schematicId),
        knownCustomGame: Qe
      }, Qe.schematicId) : null
    }

    function TP(ee, Pe) {
      (0, ie.navigateToHomePage)(), (0, AP.f)(ee, Pe)
    }

    function oP(ee) {
      var Pe, Ne, Ye, te, Qe, me, de, Ae;
      let {
        gameNameWithVariation: ne,
        knownCustomGame: Ue = null
      } = ee;
      const {
        t: we
      } = (0, se.D)();
      (0, sP.j)();
      const Ee = (0, sP.m)(),
        {
          userContext: oe,
          isUserContextUpdating: Be
        } = (0, Se.d)(),
        Ce = (0, WP.g)(),
        fe = (0, ie.useNavigatePreserveSearch)(),
        ce = (0, Ie.C)(),
        PP = (0, He.useMemo)((() => ne ? {
          gameNameWithVariation: ne
        } : ce), [ne, ce]),
        RP = (0, YP.k)(PP),
        hP = (0, He.useMemo)((() => {
          const ee = (0, nP.q)(RP.gameNameWithVariation);
          return ee === RP.gameNameWithVariation ? RP : {
            ...RP,
            gameNameWithVariation: ee
          }
        }), [RP]);
      (0, He.useEffect)((() => {
        const ee = RP.gameNameWithVariation;
        hP.gameNameWithVariation !== ee && ee !== (0, MP.Qb)(ee) && fe((0, pe.y)(hP.gameNameWithVariation), {
          replace: !0
        })
      }), [hP.gameNameWithVariation, RP.gameNameWithVariation, fe]);
      const uP = (0, JP.o)({
        kind: "play",
        gameNameWithVariation: hP.gameNameWithVariation,
        lobbyName: null
      });
      var HP;
      HP = RP.gameNameWithVariation, (0, He.useEffect)((() => {
        if (!vP.d.has(HP)) return pP.d.setViewingGame(HP), () => {
          pP.d.setViewingGame(null)
        }
      }), [HP]);
      const [SP, ZP] = (0, He.useState)(""), kP = He.useRef(null), [AP, wP] = (0, He.useState)(), EP = (0, NP.h)(hP.gameNameWithVariation), oP = (0, He.useMemo)((() => EP ? null : (0, nP.h)(hP.gameNameWithVariation, Ee, we)), [EP, hP.gameNameWithVariation, Ee, we]), [GP, rP] = (0, He.useState)(!1), [BP, CP] = (0, He.useState)(null), [fP, IP] = (0, He.useState)((() => Ue ? (0, nP.f)(Ue, we) : nP.d)), iP = null !== oP && void 0 !== oP ? oP : fP, [OP] = (0, He.useState)(iP === nP.d), cP = (0, ye.f)(iP.backgroundImage, {
        keepPrevious: !0,
        decode: !0
      }), {
        recentlyPlayedPublicLobbies: aP,
        recentlyPlayedCustomLobbies: bP
      } = (0, He.useMemo)((() => (0, nP.n)(hP.gameNameWithVariation, Ce, iP.showWorldsInsteadOfCustomLobbies, iP.canCreateCustomLobbies)), [hP.gameNameWithVariation, Ce, iP.showWorldsInsteadOfCustomLobbies, iP.canCreateCustomLobbies]), [eN, PN] = (0, He.useState)(!0), [NN, MN] = (0, He.useState)([]), [qN, yN] = (0, He.useState)(null), [YN, tN] = (0, He.useState)("explore"), lN = (0, He.useRef)(!1), sN = (0, He.useCallback)((ee => {
        (0, Xe.unstable_batchedUpdates)((() => {
          wP(ee), IP((Pe => ({
            ...(0, nP.f)(ee, we),
            isFavourite: Pe.isFavourite
          })))
        }))
      }), [we]);
      (0, He.useEffect)((() => {
        null === lP.d.get("gameEntrySource") && (0, lP.l)("gameInformationPageDirect")
      }), []);
      const QN = (0, He.useRef)(null);
      (0, He.useEffect)((() => {
        const ee = ee => {
            QN.current = ee.target instanceof Element ? ee.target.closest("a, button") : null
          },
          Pe = ee => {
            "Tab" === ee.key && (QN.current = null)
          };
        return document.addEventListener("pointerdown", ee, !0), document.addEventListener("keydown", Pe, !0), () => {
          document.removeEventListener("pointerdown", ee, !0), document.removeEventListener("keydown", Pe, !0)
        }
      }), []), (0, Ze.d)("Enter", (ee => {
        const Pe = ee.target instanceof Element ? ee.target : null;
        if (ee.defaultPrevented || null !== Pe && void 0 !== Pe && Pe.closest("input, textarea, select")) return;
        const Ne = null === Pe || void 0 === Pe ? void 0 : Pe.closest("a, button");
        Ne && Ne !== QN.current || (ee.preventDefault(), SN())
      })), (0, je.c)((() => {
        (0, De.c)() ? (0, ie.navigateBackOr)(ie.navigateToHomePage) : (0, ie.navigateToHomePage)()
      }));
      const xN = aP.length > 0 || bP.length > 0,
        RN = aP[0],
        LN = uP.asksLeader || !iP.useRejoinLastLobbyButton || 0 === aP.length,
        mN = EP && null === iP.ownerSocialPreviewWithoutLocation,
        hN = oe.getPlayerName() === (null === AP || void 0 === AP || null === (Pe = AP.owner) || void 0 === Pe ? void 0 : Pe.name),
        uN = oe.playerHasRank("developer") || oe.playerHasRank("admin") && hN ? (0, qP.e)(hP.gameNameWithVariation, !0) : null,
        HN = null !== (Ne = null === (Ye = iP.badges.find((ee => "event" === ee.type))) || void 0 === Ye ? void 0 : Ye.event) && void 0 !== Ne ? Ne : null,
        XN = LN ? Le.m : Le.e,
        dN = function(ee, Pe, Ne, Me) {
          const qe = void 0 === Pe || Ne ? null : Me("homePage:rejoinLobbyNumber", {
            number: Pe
          });
          return ee.length > 0 ? {
            target: ee,
            label: Me("general:join"),
            reserveLabel: qe
          } : {
            target: Pe,
            label: null !== qe && void 0 !== qe ? qe : Me("general:join"),
            reserveLabel: null
          }
        }(SP, RN, !LN, we),
        VN = (0, Je.jsx)(Re.i, {
          tooltipInner: (0, Je.jsx)("div", {
            children: we("homePage:quickPlayInfo")
          }),
          hoverOnly: !0,
          children: (0, Je.jsx)(XN, {
            className: "GameInformationButton",
            padDefaultFocus: LN,
            disabled: uP.requested,
            onClick: () => {
              SN()
            },
            children: (0, Je.jsxs)("div", {
              className: "GameInformationButtonInner",
              children: [LN && !uP.requested && (0, Je.jsxs)(Je.Fragment, {
                children: [(0, Je.jsx)(ge.b, {
                  name: "play"
                }), " "]
              }), (0, JP.b)(we, uP, "homePage:quickPlay")]
            })
          })
        });
      (0, He.useEffect)((() => {
        if (!EP || Be) return;
        let ee = !0;
        const Pe = (0, NP.w)(hP.gameNameWithVariation);
        return re.c.getGame(oe, Pe).then((Pe => {
          ee && (Pe.takenDown ? CP({
            ownGame: Pe
          }) : sN(Pe))
        })).catch((Pe => {
          const Ne = null !== (0, re.i)(Pe);
          Ne || console.error("Failed to get Custom Game information", Pe), ee && (Ne ? CP({
            ownGame: null
          }) : (0, ie.navigateToHomePage)())
        })), re.c.getFavouriteGames(oe).then((Ne => {
          ee && IP((ee => ({
            ...ee,
            isFavourite: Ne.includes(Pe)
          })))
        })).catch((Pe => {
          console.error("Failed to get favourite games", Pe), ee && rP(!0)
        })), () => {
          ee = !1
        }
      }), [EP, Be, hP.gameNameWithVariation, sN, oe]), (0, He.useEffect)((() => {
        null !== BP && TP(we, BP.ownGame)
      }), [BP, we]);
      const FN = !EP && null === oP;

      function SN(ee) {
        (0, JP.l)(hP.gameNameWithVariation, null !== ee && void 0 !== ee ? ee : null, "game_page", void 0 !== ee) || function(ee) {
          (0, DP.g)();
          const Pe = void 0 === ee ? (0, tP.l)() : null;
          fe(null !== Pe && void 0 !== Pe ? Pe : (0, Ve.c)(hP.gameNameWithVariation, ee))
        }(ee)
      }(0, He.useEffect)((() => {
        FN && (0, ie.navigateToHomePage)()
      }), [FN]), (0, He.useEffect)((() => {
        if (!1 === iP.canCreateCustomLobbies) return;
        let ee = !0;
        return null !== iP.showWorldsInsteadOfCustomLobbies && !1 === Be && (PN(!0), re.c.getFavouriteLobbies(oe).then((ee => {
          yN(ee)
        })), re.c.getOpenCustomLobbies(oe, {
          gameNameWithVariation: iP.showWorldsInsteadOfCustomLobbies ? "classic" : hP.gameNameWithVariation,
          onlyOwnedLobbies: "owned" === YN,
          onlyFavouriteLobbies: "favourite" === YN
        }).then((Pe => {
          ee && (0, Xe.unstable_batchedUpdates)((() => {
            MN(Pe), PN(!1)
          }))
        })).catch((Pe => {
          console.error("Failed to get open custom lobbies", Pe), ee && PN(!1)
        }))), () => {
          ee = !1
        }
      }), [Be, hP, YN, iP.showWorldsInsteadOfCustomLobbies, iP.canCreateCustomLobbies, oe]);
      const ZN = (0, He.useCallback)((async ee => {
          try {
            if (!qN) return;
            qN.includes(ee) ? (re.c.unfavouriteLobby(oe, ee), yN(qN.filter((Pe => Pe !== ee)))) : (re.c.favouriteLobby(oe, ee).catch((ee => {
              console.error("Failed to favourite lobby", ee)
            })), yN([...qN, ee]))
          } catch (Pe) {
            console.error("Failed to like lobby", Pe)
          }
        }), [oe, qN]),
        jN = (null === AP || void 0 === AP ? void 0 : AP.schematicId) === (0, NP.w)(RP.gameNameWithVariation) ? AP : null,
        KN = jN && (0, pe.H)(RP.gameNameWithVariation, (ee => we(ee)), jN);
      (0, Oe.h)(jN && (0, pe.y)(RP.gameNameWithVariation, jN));
      const zN = Ge.featureFlags.canUseCustomLobbies && !0 === iP.canCreateCustomLobbies;
      (0, He.useEffect)((() => {
        zN && (0, be.l)()
      }), [zN]);
      const WN = (0, Je.jsx)("div", {
        className: "GameInformationPageContentAnchor",
        children: (0, Je.jsx)(Te, {
          gameNameWithVariation: hP.gameNameWithVariation
        })
      });
      return (0, Je.jsx)(Je.Fragment, {
        children: (0, Je.jsxs)("article", {
          className: he()("GameInformation", {
            GameInformationFadeIn: OP,
            GameInformationReleaseCountdown: "releaseCountdown" === (null === (te = iP.countdownInformation) || void 0 === te ? void 0 : te.type)
          }),
          children: [KN && (0, Je.jsx)(Fe.b, {
            meta: KN
          }), (0, Je.jsx)(VP.c, {
            inPage: !0
          }), (0, Je.jsxs)("div", {
            className: "GameInformationInner",
            children: [(0, Je.jsxs)("div", {
              className: "GameInformationTop",
              children: [(0, Je.jsxs)("div", {
                className: "GameInformationTopBackgroundContainer",
                children: [(0, Je.jsx)("div", {
                  className: "GameInformationTopBackgroundColor"
                }), (0, Je.jsx)("div", {
                  className: he()("GameInformationTopBackgroundImage", le.e),
                  style: (0, le.c)(cP),
                  children: (0, Je.jsx)(le.b, {
                    image: cP
                  })
                })]
              }), (0, Je.jsxs)("div", {
                className: "GameInformationTopLeft",
                children: [(0, Je.jsx)(dP.b, {
                  gamePage: !0
                }), (0, Je.jsxs)("div", {
                  className: "GameInformationTopLeftBody",
                  children: [(0, Je.jsxs)("div", {
                    className: "GameInformationHeader",
                    children: [(0, Je.jsxs)("div", {
                      className: he()("GameInformationHeaderTagList", {
                        GameInformationHeaderTagListPending: mN
                      }),
                      children: [iP.badges.map((ee => (0, Je.jsx)(Me.e, {
                        level: 3,
                        surface: "page",
                        className: `GameInformationHeaderTag AnimFadeInScaleUp ${ee.type}`,
                        children: (0, Je.jsx)(We.d, {
                          badge: ee
                        })
                      }, ee.type))), EP && (0, Je.jsx)(Me.e, {
                        level: 3,
                        surface: "page",
                        className: "GameInformationHeaderTag playerCrafted AnimFadeInScaleUp",
                        children: (0, Je.jsx)(ze.b, {
                          text: (0, qe.cb)({
                            type: "playerCrafted"
                          })
                        })
                      }), iP.category && (0, Je.jsx)(Me.e, {
                        level: 3,
                        surface: "page",
                        className: "GameInformationHeaderTag CustomGameCategory AnimFadeInScaleUp",
                        children: (0, Je.jsx)(ze.b, {
                          text: [{
                            str: (0, qe.gb)(iP.category).toUpperCase()
                          }]
                        })
                      }), null !== iP.ccu && (0, Je.jsxs)(Me.e, {
                        level: 3,
                        surface: "raised",
                        className: "CustomGameChip CustomGameChipCcu AnimFadeIn",
                        children: [(0, Je.jsx)(ge.b, {
                          name: "user"
                        }), (0, LP.I)(iP.ccu), " online"]
                      }), null !== iP.ownerSocialPreviewWithoutLocation && (0, Je.jsxs)(Me.e, {
                        level: 3,
                        surface: "raised",
                        className: "CustomGameChip CustomGameChipOwner AnimFadeIn",
                        children: [(0, Je.jsx)("span", {
                          children: "Made by"
                        }), (0, Je.jsx)(eP.f, {
                          playerSocialPreview: {
                            ...iP.ownerSocialPreviewWithoutLocation,
                            location: {
                              status: "offline"
                            }
                          },
                          showLocation: !1,
                          linkToProfile: !0
                        })]
                      }), mN && (0, Je.jsxs)(Me.e, {
                        level: 3,
                        surface: "raised",
                        className: "CustomGameChip CustomGameChipOwner",
                        children: [(0, Je.jsx)("span", {
                          children: "Made by"
                        }), (0, Je.jsx)("div", {
                          className: "CustomGameChipOwnerPlaceholder"
                        })]
                      }), null !== iP.favourites && (null !== iP.isFavourite || EP && !GP) && (0, Je.jsx)(Le.x, {
                        onClick: () => {
                          ! function() {
                            if (!0 !== lN.current && (lN.current = !0, null !== iP.isFavourite)) {
                              const ee = (0, NP.w)(hP.gameNameWithVariation);
                              let Pe;
                              iP.isFavourite ? (Pe = -1, re.c.unfavouriteGame(oe, ee).catch((ee => {
                                console.error("Failed to get unfavourite game", ee)
                              })).finally((() => {
                                lN.current = !1
                              }))) : (Pe = 1, re.c.favouriteGame(oe, ee).catch((ee => {
                                console.error("Failed to get favourite game", ee)
                              })).finally((() => {
                                lN.current = !1
                              }))), IP((ee => ({
                                ...ee,
                                isFavourite: !ee.isFavourite
                              }))), IP((ee => ({
                                ...ee,
                                favourites: ee.favourites + Pe
                              })))
                            }
                          }()
                        },
                        isLiked: null !== (Qe = iP.isFavourite) && void 0 !== Qe && Qe,
                        disabled: null === iP.isFavourite,
                        className: he()("CustomGameChip AnimFadeIn", {
                          CustomGameChipPending: null === iP.isFavourite
                        })
                      }, null === iP.isFavourite ? "pending" : "known"), EP && !mN && Ge.featureFlags.useSocialFeatures && !hN && (0, Je.jsx)(KP.e, {
                        targetType: "customGame",
                        targetId: (0, NP.w)(hP.gameNameWithVariation),
                        className: "CustomGameChip AnimFadeIn"
                      }), uN && (EP || (0, QP.f)(uN)) && (0, Je.jsxs)(Le.m, {
                        className: "CustomGameChip AnimFadeIn",
                        onClick: () => {
                          fe((0, yP.s)(uN))
                        },
                        children: [(0, Je.jsx)(ge.b, {
                          name: "star-christmas"
                        }), " ", we("studio:viewInStudio")]
                      }), EP && oe.playerHasRank("developer") && (0, Je.jsxs)(Le.e, {
                        className: "CustomGameChip AnimFadeIn",
                        onClick: () => {
                          (0, mP.d)({
                            schematicId: (0, NP.w)(hP.gameNameWithVariation),
                            canOverride: !0
                          })
                        },
                        children: [(0, Je.jsx)(ge.b, {
                          name: "circle-info"
                        }), " Approval Info"]
                      }), EP && oe.playerHasRank("developer") && (0, Je.jsxs)(Le.e, {
                        className: "CustomGameChip AnimFadeIn",
                        onClick: () => {
                          ae.NotificationProvider.showCustomPopup({
                            body: () => (0, Je.jsx)(XP, {
                              schematicId: (0, NP.w)(hP.gameNameWithVariation),
                              gameName: iP.title
                            }),
                            middleScreenPopupClassName: "FeaturedGamesPopup",
                            onClose: () => {},
                            unlockPointerKey: "featuredGamesPopup"
                          })
                        },
                        children: [(0, Je.jsx)(ge.b, {
                          name: "star"
                        }), " Featured Games"]
                      }), "updateCountdown" === (null === (me = iP.countdownInformation) || void 0 === me ? void 0 : me.type) && (0, Je.jsxs)(Me.e, {
                        level: 3,
                        className: "CustomGameChip GameChipUpdateCountdown AnimFadeIn",
                        children: [(0, Je.jsxs)("div", {
                          className: "GameChipUpdateCountdownTop",
                          children: ["Update in ", (0, Je.jsx)(Ke.b, {
                            toTime: iP.countdownInformation.countdownToTime
                          })]
                        }), (0, Je.jsx)("div", {
                          className: "GameChipUpdateCountdownBottom",
                          children: iP.countdownInformation.previewText
                        })]
                      })]
                    }, mN ? "pending" : "shown"), (0, Je.jsxs)("header", {
                      className: "GameInformationTitle",
                      children: [(0, Je.jsx)("div", {
                        className: "GameInformationTitleAndChips",
                        children: (0, Je.jsxs)("h1", {
                          className: "GameInformationTitleText FullyFancyText",
                          children: [iP.title, " ", iP.variationTitle && (null === (de = xP.d[hP.gameNameWithVariation]) || void 0 === de ? void 0 : de.variationThumbnailUseBigRatio) && (0, Je.jsx)("span", {
                            className: "GameInformationTitleVariation",
                            children: iP.variationTitle
                          })]
                        })
                      }), iP.listedVariations && iP.listedVariations.length > 1 && (0, Je.jsx)("div", {
                        className: he()("GameInformationVariationList", {
                          GameInformationVariationListBig: null === (Ae = xP.d[hP.gameNameWithVariation]) || void 0 === Ae ? void 0 : Ae.variationThumbnailUseBigRatio
                        }),
                        children: iP.listedVariations.map((ee => {
                          var Pe, Ne;
                          return (0, Je.jsxs)(gP, {
                            variation: ee,
                            isSelected: hP.gameNameWithVariation === ee,
                            children: [null !== Ee && (0, Je.jsx)("div", {
                              className: "GameInformationVariationCCU AnimFadeIn",
                              children: (0, Je.jsxs)("div", {
                                className: "GameInformationVariationCCUInner",
                                children: [(0, Je.jsx)(ge.b, {
                                  name: "user"
                                }), " ", (0, LP.I)(null !== (Pe = Ee[ee]) && void 0 !== Pe ? Pe : 0)]
                              })
                            }), (0, Je.jsx)("div", {
                              className: "GameInformationVariationTitle SmallTextBold",
                              children: we(null !== (Ne = xP.d[ee].variationTitle) && void 0 !== Ne ? Ne : xP.d[ee].title)
                            }), (0, Je.jsx)("div", {
                              className: "ThumbnailBadgesContainer",
                              children: (0, xe.filterBadges)(xP.d[ee].badges).map((ee => (0, Je.jsx)("div", {
                                className: "ThumbnailBadgeContainer " + ee.type,
                                children: (0, Je.jsx)("div", {
                                  className: "ThumbnailBadgeMain",
                                  children: (0, Je.jsx)(We.d, {
                                    badge: ee
                                  })
                                })
                              }, ee.type)))
                            })]
                          }, ee)
                        }))
                      })]
                    }), iP.description && (0, Je.jsx)("p", {
                      className: "GameInformationDescription",
                      children: iP.description
                    })]
                  }), (0, Je.jsxs)("div", {
                    className: "GameInformationButtonRows",
                    children: [(0, Je.jsxs)("div", {
                      className: "GameInformationButtonRow GameInformationButtonRowPrimary",
                      children: [!LN && (0, Je.jsx)(Re.i, {
                        tooltipInner: (0, Je.jsx)("div", {
                          children: we("homePage:rejoinLobbyNumberInfo")
                        }),
                        hoverOnly: !0,
                        children: (0, Je.jsx)(Le.m, {
                          className: "GameInformationButton",
                          padDefaultFocus: !0,
                          onClick: () => {
                            SN(RN)
                          },
                          children: (0, Je.jsxs)("div", {
                            className: "GameInformationButtonInner",
                            children: [(0, Je.jsx)(ge.b, {
                              name: "play"
                            }), " ", we("homePage:rejoinLobbyNumber", {
                              number: RN
                            })]
                          })
                        })
                      }), LN && VN]
                    }), (0, Je.jsxs)("div", {
                      className: "GameInformationButtonRow GameInformationButtonRowSecondary",
                      children: [!LN && VN, (0, Je.jsxs)("div", {
                        className: "JoinLobbyContainer",
                        children: [(0, Je.jsx)(ge.b, {
                          name: "magnifying-glass",
                          className: "JoinLobbyInputIcon"
                        }), (0, Je.jsx)(ue.b, {
                          className: "JoinLobbyInput",
                          placeholderText: we("homePage:lobbyName"),
                          maxLength: LP.G,
                          domRef: kP,
                          onValueChange: ee => {
                            ee = (0, LP.fb)(ee), ZP(ee)
                          },
                          onEnter: () => {
                            SN(dN.target)
                          }
                        }), (0, Je.jsx)(Le.e, {
                          className: "JoinLobbyButton",
                          onClick: () => {
                            SN(dN.target)
                          },
                          children: (0, Je.jsxs)("span", {
                            className: "JoinLobbyButtonLabels",
                            children: [(0, Je.jsx)("span", {
                              children: dN.label
                            }), null !== dN.reserveLabel && (0, Je.jsx)("span", {
                              className: "JoinLobbyButtonLabelReserve",
                              "aria-hidden": "true",
                              children: dN.reserveLabel
                            })]
                          })
                        })]
                      })]
                    }), (0, Je.jsxs)("section", {
                      className: he()("LobbyCollection RecentLobbyCollection", {
                        LobbyCollectionHidden: !xN
                      }),
                      children: [(0, Je.jsx)("div", {
                        className: "LobbyCollectionHeader RecentLobbyCollectionHeader",
                        children: (0, Je.jsxs)("div", {
                          className: "LobbyCollectionTitle",
                          children: [(0, Je.jsx)(ge.b, {
                            name: "clock-rotate-left"
                          }), xN && (0, Je.jsx)("h2", {
                            className: "VisuallyHidden",
                            children: we("homePage:recentlyPlayedLobbies")
                          })]
                        })
                      }), (0, Je.jsx)(zP.e, {
                        lobbyGroups: [aP, bP],
                        onLobbyClick: ee => {
                          SN(ee)
                        },
                        keyPrefix: hP.gameNameWithVariation
                      })]
                    })]
                  })]
                })]
              }), null !== HN && (0, Je.jsx)(ve, {
                leaderboard: !0,
                children: (0, Je.jsx)(ke.d, {
                  eventName: HN,
                  children: UP && !EP && (0, Je.jsx)(He.Suspense, {
                    fallback: null,
                    children: (0, Je.jsx)(UP, {
                      gameNameWithVariation: hP.gameNameWithVariation,
                      inEventPanel: !0
                    })
                  })
                })
              }), iP.description && (0, Je.jsx)("p", {
                className: "GameInformationDescription GameInformationDescriptionBelow",
                children: iP.description
              }), UP && null === HN && !EP && (0, Je.jsx)(ve, {
                leaderboard: !1,
                children: (0, Je.jsx)(He.Suspense, {
                  fallback: null,
                  children: (0, Je.jsx)(UP, {
                    gameNameWithVariation: hP.gameNameWithVariation,
                    inEventPanel: !1
                  })
                })
              })]
            }), zN && (0, Je.jsx)("div", {
              className: "GameInformationBottom",
              children: (0, Je.jsxs)("section", {
                className: "LobbyCollection",
                children: [(0, Je.jsxs)("div", {
                  className: he()("LobbyCollectionHeader", {
                    SandboxWorldsLobbyCollectionHeader: !0 === iP.showWorldsInsteadOfCustomLobbies
                  }),
                  children: [!0 === iP.showWorldsInsteadOfCustomLobbies && (0, Je.jsxs)("h2", {
                    className: "LobbyCollectionTitle",
                    children: [(0, Je.jsx)(ge.b, {
                      name: "planet-ringed",
                      kit: "duotone"
                    }), (0, Je.jsxs)("div", {
                      className: "LobbyCollectionTitleText",
                      children: [(0, Je.jsx)("div", {
                        className: "LobbyCollectionTitleTextBackground"
                      }), we("game:worlds")]
                    })]
                  }), !1 === iP.showWorldsInsteadOfCustomLobbies && (0, Je.jsxs)("h2", {
                    className: "LobbyCollectionTitle",
                    children: [(0, Je.jsx)(ge.b, {
                      name: "joystick"
                    }), (0, Je.jsxs)("div", {
                      className: "LobbyCollectionTitleText",
                      children: [(0, Je.jsx)("div", {
                        className: "LobbyCollectionTitleTextBackground"
                      }), we("homePage:customLobbies")]
                    })]
                  }), (0, Je.jsx)(Le.Z, {
                    onClick: () => {
                      tN("explore")
                    },
                    active: "explore" === YN,
                    children: we("general:explore")
                  }), (0, Je.jsx)(Le.Z, {
                    onClick: () => {
                      tN("favourite")
                    },
                    active: "favourite" === YN,
                    children: we("homePage:favouriteLobbies")
                  }), (0, Je.jsx)(Le.Z, {
                    onClick: () => {
                      tN("owned")
                    },
                    active: "owned" === YN,
                    children: we("homePage:ownedLobbies")
                  })]
                }), (0, Je.jsxs)("div", {
                  className: "CustomLobbyList",
                  children: [(0, Je.jsxs)("div", {
                    className: "CustomLobbyListInner",
                    children: [(0, Je.jsx)(FP.d, {
                      label: "Create",
                      gameNameWithVariation: hP.gameNameWithVariation,
                      onClick: () => {
                        (0, be.h)(hP.gameNameWithVariation)
                      }
                    }), !0 === eN && (0, Je.jsx)(FP.i, {}), !1 === eN && (0, Je.jsx)(jP, {
                      customLobbies: NN,
                      favouriteLobbies: qN,
                      toggleLikeLobby: ZN,
                      showReport: Ge.featureFlags.useSocialFeatures && "owned" !== YN
                    })]
                  }), WN]
                })]
              })
            })]
          }), !zN && WN]
        })
      })
    }

    function gP(ee) {
      let {
        variation: Pe,
        isSelected: Ne,
        children: qe
      } = ee;
      const se = xP.d[Pe],
        xe = (0, Ye.l)(Pe, (0, Ye.p)(se)),
        Re = (0, ye.f)(xe),
        Le = (0, te.g)([(0, Ye.h)(Pe, (0, Ye.c)(se))]);
      return (0, Je.jsxs)(Me.e, {
        as: ie.LinkPreserveSearch,
        level: 3,
        surface: "raised",
        to: (0, pe.y)(Pe),
        replace: !0,
        className: he()("GameInformationVariation", le.e, {
          SelectedGameInformationVariation: Ne
        }),
        onClick: ee => {
          if (!(0, ce.d)(ee)) return;
          const Ne = (0, de.l)(Pe);
          Qe.k.setItem(Ne, Pe)
        },
        onMouseEnter: Le.start,
        onMouseLeave: Le.cancel,
        onFocus: Le.start,
        onBlur: Le.cancel,
        style: null !== Re.src ? {
          "--variation-art": `url(${Re.src})`
        } : void 0,
        children: [(0, Je.jsx)(le.b, {
          image: Re
        }), qe]
      })
    }
  },
  9626: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      d: () => de
    });
    var Me = Ne(64),
      qe = Ne(1974),
      ye = Ne(2006),
      Ye = Ne(3036),
      te = Ne(1458),
      le = Ne(1982),
      se = Ne(1847),
      Qe = Ne(1874),
      xe = Ne(1373),
      Re = Ne.n(xe),
      Le = Ne(9619),
      me = Ne(1411);

    function he(ee) {
      let {
        info: Pe,
        className: Ne
      } = ee;
      const {
        statusText: Me,
        rowText: qe
      } = (0, Le.g)();
      return (0, me.jsxs)("div", {
        className: Re()("GameApprovalInfoDetails", Ne),
        children: [(0, me.jsxs)("div", {
          className: Re()("GameApprovalInfoSummary", Pe.overallPassed ? "Passed" : "Failed"),
          children: [(0, me.jsx)(Qe.b, {
            name: Pe.overallPassed ? "circle-check" : "circle-xmark"
          }), (0, me.jsx)("span", {
            children: Me(Pe.status)
          })]
        }), Pe.rows.length > 0 && (0, me.jsx)("div", {
          className: "GameApprovalInfoRows",
          children: Pe.rows.map((ee => {
            const {
              label: Pe,
              value: Ne
            } = qe(ee);
            return (0, me.jsxs)("div", {
              className: Re()("GameApprovalInfoRow", ee.passed ? "Passed" : "Failed"),
              children: [(0, me.jsx)(Qe.b, {
                name: ee.passed ? "check" : "xmark"
              }), (0, me.jsxs)("div", {
                className: "GameApprovalInfoRowText",
                children: [(0, me.jsx)("div", {
                  className: "GameApprovalInfoRowLabel",
                  children: Pe
                }), null !== Ne && (0, me.jsx)("div", {
                  className: "GameApprovalInfoRowValue",
                  children: Ne
                })]
              })]
            }, ee.kind)
          }))
        })]
      })
    }
    var ue = Ne(1535),
      He = Ne(1834),
      Xe = Ne(1658);

    function de(ee) {
      He.NotificationProvider.showCustomPopup({
        body: () => (0, me.jsx)(Ve, {
          ...ee
        }),
        middleScreenPopupClassName: "ApprovalInfoPopup",
        onClose: () => {},
        unlockPointerKey: "approvalInfoPopup"
      })
    }

    function Ve(ee) {
      let {
        schematicId: Pe,
        canOverride: Ne,
        onApprovalChanged: xe
      } = ee;
      const {
        t: Re
      } = (0, ue.D)(), {
        userContext: Le
      } = (0, te.d)(), He = (0, Ye.d)(), [de, Ve] = (0, Me.useState)(null), [Fe, Se] = (0, Me.useState)(null), [Ze, je] = (0, Me.useState)(!1), Ke = (0, Me.useCallback)((() => {
        Se(null), ye.c.getGameApprovalInfo(Le, Pe).then((ee => {
          He.current && Ve(ee)
        })).catch((ee => {
          console.error("Failed to get game approval info", ee), He.current && Se(Re("studio:approvalLoadFailed"))
        }))
      }), [Le, Pe, He, Re]);
      (0, Me.useEffect)((() => {
        Ke()
      }), [Ke]);
      const ze = ee => {
        Ze || (je(!0), ye.c.setGameApproval(Le, Pe, ee).then((() => {
          null === xe || void 0 === xe || xe(), He.current && Ke()
        })).catch((ee => {
          console.error("Failed to set game approval", ee)
        })).finally((() => {
          He.current && je(!1)
        })))
      };
      return (0, me.jsxs)("div", {
        className: "ApprovalInfoPopupBody",
        children: [(0, me.jsx)(Xe.b, {
          role: "heading",
          "aria-level": 1,
          children: Re("studio:approvalTitle")
        }), !de && !Fe && (0, me.jsx)("div", {
          className: "ApprovalInfoPopupLoader",
          children: (0, me.jsx)(le.b, {})
        }), Fe && (0, me.jsx)("div", {
          className: "ApprovalInfoPopupError",
          children: Fe
        }), de && (0, me.jsxs)(me.Fragment, {
          children: [(0, me.jsx)(he, {
            info: de
          }), Ne && (0, me.jsxs)("div", {
            className: "ApprovalInfoPopupActions",
            children: [!0 !== de.manualOverride && (0, me.jsx)(se.i, {
              tooltipInner: (0, me.jsx)("div", {
                children: Re("studio:approvalApproveTooltip")
              }),
              children: (0, me.jsxs)(qe.m, {
                className: "ApprovalInfoPopupActionButton",
                onClick: () => {
                  ze(!0)
                },
                disabled: Ze,
                children: [(0, me.jsx)(Qe.b, {
                  name: "check"
                }), " ", Re("studio:approvalApprove")]
              })
            }), !1 !== de.manualOverride && (0, me.jsx)(se.i, {
              tooltipInner: (0, me.jsx)("div", {
                children: Re("studio:approvalDenyTooltip")
              }),
              children: (0, me.jsxs)(qe.R, {
                className: "ApprovalInfoPopupActionButton",
                onClick: () => {
                  ze(!1)
                },
                disabled: Ze,
                children: [(0, me.jsx)(Qe.b, {
                  name: "xmark"
                }), " ", Re("studio:approvalDeny")]
              })
            }), null !== de.manualOverride && (0, me.jsx)(se.i, {
              tooltipInner: (0, me.jsx)("div", {
                children: Re("studio:approvalClearOverrideTooltip")
              }),
              children: (0, me.jsxs)(qe.e, {
                className: "ApprovalInfoPopupActionButton",
                onClick: () => {
                  ze(null)
                },
                disabled: Ze,
                children: [(0, me.jsx)(Qe.b, {
                  name: "arrows-rotate"
                }), " ", Re("studio:approvalClearOverride")]
              })
            })]
          })]
        })]
      })
    }
  },
  9619: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      e: () => te,
      g: () => Ye
    });
    var Me = Ne(459),
      qe = Ne(1535);
    const ye = {
      manuallyApproved: "studio:approvalStatusManuallyApproved",
      manuallyAndAutoApproved: "studio:approvalStatusManuallyAndAutoApproved",
      manuallyDenied: "studio:approvalStatusManuallyDenied",
      autoApproved: "studio:approvalStatusAutoApproved",
      notApproved: "studio:approvalStatusNotApproved",
      notIndexed: "studio:approvalStatusNotIndexed"
    };

    function Ye() {
      const {
        t: ee,
        selectedLanguage: Pe
      } = (0, qe.D)();
      return {
        statusText: Pe => ee(ye[Pe]),
        rowText: Ne => {
          const ye = (ee, Ne) => (0, Me.db)((0, qe.s)(Pe.code, ee), 0, Ne),
            Ye = (Pe, Ne) => null === Ne ? Pe : ee("studio:approvalWithMinDays", {
              value: Pe,
              days: Ne
            });
          switch (Ne.kind) {
            case "ownerAccountAge": {
              const Pe = Ne.ownerIsLoggedIn ? "studio:approvalAccountAgeLoggedIn" : "studio:approvalAccountAgeNotLoggedIn";
              return {
                label: ee("studio:approvalAccountAgeLabel"),
                value: Ye(ee(Pe, {
                  age: ye(Pe, Ne.accountAgeMs)
                }), Ne.minAccountAgeDays)
              }
            }
            case "sinceUnbannedOrUnmuted":
              return {
                label: ee("studio:approvalSinceUnbannedLabel"), value: Ye(ye("studio:approvalSinceUnbannedLabel", Ne.sinceMs), Ne.minDays)
              };
            case "reportHold": {
              const {
                detail: Pe
              } = Ne;
              if (null === Pe) return {
                label: ee("studio:approvalUnderInvestigation"),
                value: null
              };
              const Me = Pe.weightedReporters.toFixed(1),
                qe = Pe.threshold.toFixed(1),
                Ye = ee("studio:approvalReportHoldLabel", {
                  hours: Pe.windowHours
                });
              if (null === Pe.heldUntil) return {
                label: Ye,
                value: ee("studio:approvalReportHoldValue", {
                  weightedReporters: Me,
                  threshold: qe
                })
              };
              const te = "studio:approvalReportHoldValueHeld";
              return {
                label: Ye,
                value: ee(te, {
                  weightedReporters: Me,
                  threshold: qe,
                  time: ye(te, Pe.heldUntil - Date.now())
                })
              }
            }
          }
        }
      }
    }

    function te(ee) {
      return null === ee.manualOverride && ee.rows.some((ee => "reportHold" === ee.kind && !ee.passed))
    }
  },
  13201: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      d: () => he,
      f: () => He,
      h: () => ue,
      l: () => de,
      n: () => Xe,
      q: () => Ve
    });
    var Me = Ne(767),
      qe = Ne(437),
      ye = Ne(127),
      Ye = Ne(13210),
      te = Ne(459);
    const le = {
      skyblock: [Ye.e]
    };
    var se = Ne(755),
      Qe = Ne(124),
      xe = Ne(5119),
      Re = Ne(37),
      Le = Ne(2398),
      me = Ne(3123);
    const he = {
      listedVariations: null,
      backgroundImage: xe.r,
      badges: [],
      category: null,
      title: null,
      variationTitle: null,
      description: null,
      ownerSocialPreviewWithoutLocation: null,
      ccu: null,
      favourites: null,
      isFavourite: null,
      useRejoinLastLobbyButton: null,
      showWorldsInsteadOfCustomLobbies: null,
      canCreateCustomLobbies: null,
      countdownInformation: null
    };

    function ue(ee, Pe, Ne) {
      var Me, qe;
      const ye = Qe.d[ee];
      return (0, se.B)(ye) ? null : {
        listedVariations: de(ee),
        backgroundImage: (0, xe.l)(ee, (0, xe.c)(ye)),
        badges: (0, Le.filterBadges)(ye.badges),
        category: ye.type,
        title: Ne(ye.title),
        variationTitle: ye.variationTitle ? Ne(ye.variationTitle) : null,
        description: Ne(ye.description),
        ownerSocialPreviewWithoutLocation: null,
        ccu: null !== Pe ? null !== (Me = Pe[ee]) && void 0 !== Me ? Me : 0 : null,
        favourites: null,
        isFavourite: null,
        useRejoinLastLobbyButton: ye.useRejoinLastLobbyButton,
        showWorldsInsteadOfCustomLobbies: ye.showWorldsInsteadOfCustomLobbies,
        canCreateCustomLobbies: null === (qe = ye.canCreateCustomLobbies) || void 0 === qe || qe,
        countdownInformation: (0, me.h)(ee)
      }
    }

    function He(ee, Pe) {
      const Ne = Qe.i[ee.schematicId];
      return {
        listedVariations: [],
        backgroundImage: (0, xe.g)(ee, "large"),
        badges: [],
        category: ee.gameCategory,
        title: void 0 !== (null === Ne || void 0 === Ne ? void 0 : Ne.title) ? Pe(Ne.title) : ee.name,
        variationTitle: null,
        description: void 0 !== (null === Ne || void 0 === Ne ? void 0 : Ne.description) ? Pe(Ne.description) : ee.description,
        ownerSocialPreviewWithoutLocation: "owner" in ee ? ee.owner : null,
        ccu: ee.ccu,
        favourites: ee.favourites,
        isFavourite: null,
        useRejoinLastLobbyButton: "persistWorld" in ee ? ee.persistWorld : null,
        showWorldsInsteadOfCustomLobbies: !1,
        canCreateCustomLobbies: !0,
        countdownInformation: null
      }
    }

    function Xe(ee, Pe, Ne, ye) {
      var Ye;
      const te = ee => {
          const Ne = (0, Me.w)(ee),
            qe = Pe.find((Pe => "custom" === Pe.type ? Pe.schematicId === Ne : Pe.gameNameWithVariation === ee));
          return qe ? [...qe.recentLobbies] : []
        },
        le = (0, Le.getRecentGameNameWithVariationLobbiesKey)(ee),
        se = null !== (Ye = Re.k.getItem(le)) && void 0 !== Ye ? Ye : [],
        Qe = [...te(ee), ...se],
        xe = [];
      for (const Me of Qe)(0, qe.z)(Me) && !xe.includes(Me) && xe.push(Me);
      let me = Qe;
      if (Ne) {
        const ee = te("classic_worlds"),
          Pe = Qe.filter((Pe => !ee.includes(Pe)));
        me = [...ee, ...Pe]
      }
      const he = [],
        ue = !1 === ye ? [] : me;
      for (const Me of ue)(0, qe.z)(Me) || he.includes(Me) || he.push(Me);
      return {
        recentlyPlayedPublicLobbies: xe,
        recentlyPlayedCustomLobbies: he
      }
    }

    function de(ee) {
      var Pe, Ne, Me;
      return null !== (Pe = null !== (Ne = (0, ye.j)() ? function(ee) {
        for (const [Pe, Ne] of Object.entries(le)) {
          const Me = [Pe, ...Ne.map((ee => (0, te.Nb)(Pe, ee)))];
          if (Me.includes(ee)) return Me
        }
        return null
      }(ee) : null) && void 0 !== Ne ? Ne : null === (Me = Qe.d[ee]) || void 0 === Me ? void 0 : Me.listedVariations) && void 0 !== Pe ? Pe : null
    }

    function Ve(ee) {
      var Pe, Ne;
      const Me = de(ee);
      if (!Me || 0 === Me.length || Me.includes(ee)) return ee;
      const qe = Re.k.getItem((0, me.l)(ee));
      return qe && Me.includes(qe) ? qe : null !== (Pe = null === (Ne = Qe.d[ee]) || void 0 === Ne ? void 0 : Ne.defaultListedVariation) && void 0 !== Pe ? Pe : Me[0]
    }
  },
  12983: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      c: () => ue,
      f: () => He
    });
    var Me = Ne(742),
      qe = Ne(923),
      ye = Ne(767),
      Ye = Ne(1341),
      te = Ne(437),
      le = Ne(2640),
      se = Ne(3123),
      Qe = Ne(2006),
      xe = Ne(1834),
      Re = Ne(1464),
      Le = Ne(12978),
      me = Ne(2028),
      he = Ne(2058);

    function ue(ee, Pe) {
      const Ne = !0 === Pe.debugResult.gameRefused,
        ye = Ne || Pe.code === Me.m.REQUEST_TO_MATCHMAKING ? (0, Le.h)(Pe.message) : null;
      if (null !== ye) return Fe(ee, ee((0, Le.j)(ye)), ee(Le.i[ye])), !0;
      if (Ne) return async function(ee) {
        const {
          gameNameWithVariation: Pe,
          lobbyName: Ne,
          shownLobbyName: Me
        } = le.gameBridge.latest("connectedGame"), qe = "classic" === Pe && (0, te.t)(Ne) ? Me : await (0, se.g)(ee, Pe, Ne);
        return "" !== qe ? ee("general:cantJoinGame", {
          game: qe
        }) : ee("general:cantJoinThisGame")
      }(ee).then((Ne => {
        Fe(ee, Ne, Pe.message)
      })), !0;
      const {
        joinFailure: Ye
      } = Pe.debugResult, Qe = "refused" === (null === Ye || void 0 === Ye ? void 0 : Ye.at) ? Ye.code : null;
      return Qe === qe.c.reviewLobbyEmpty.code ? (Fe(ee, ee("general:cantJoinThisGame"), qe.c.reviewLobbyEmpty.text), !0) : Qe === qe.c.schematicNotPublished.code ? (async function(ee, Pe) {
        const Ne = Xe(),
          Me = await Ve(Ne);
        if (null === Me || Me.gamePublished || !await async function(ee) {
            const Pe = await Re.userContextManager.getCurrentUserContext();
            return !Pe.playerHasRank("developer") || Pe.getPlayerName() === ee.owner.name
          }(Me)) return void Fe(ee, ee("general:cantJoinThisGame"), Pe);
        await de(ee, "rocket-launch", ee("studio:gameNotPublishedTitle", {
          game: Me.name
        }), ee("studio:publishInStudio"), Ne)
      }(ee, Pe.message), !0) : (Qe === qe.c.schematicBanned.code || Qe === qe.c.customGameTakenDown.code) && (Ve(Xe()).then((Pe => {
        He(ee, Pe)
      })), !0)
    }

    function He(ee, Pe) {
      !0 !== (null === Pe || void 0 === Pe ? void 0 : Pe.takenDown) ? Fe(ee, ee("general:cantJoinThisGame"), qe.c.customGameTakenDown.text) : de(ee, "lock", ee("studio:gameTakenDownTitle", {
        game: Pe.name
      }), ee("studio:viewInStudio"), Pe.schematicId)
    }

    function Xe() {
      return (0, ye.w)(le.gameBridge.latest("connectedGame").gameNameWithVariation)
    }
    async function de(ee, Pe, Ne, Me, qe) {
      !0 === await xe.NotificationProvider.showPromptPopup({
        icon: Pe,
        title: Ne,
        confirmText: Me,
        cancelText: ee("general:cancel")
      }).getResult() && (0, me.navigatePreserveSearch)((0, he.s)((0, Ye.b)(qe), "manage"))
    }
    async function Ve(ee) {
      try {
        return await Qe.c.getGame(await Re.userContextManager.getCurrentUserContext(), ee, !0)
      } catch (Pe) {
        return (0, Qe.e)(Pe) || console.error(`Failed to get game ${ee}`, Pe), null
      }
    }

    function Fe(ee, Pe, Ne) {
      xe.NotificationProvider.showPromptPopup({
        icon: "lock",
        title: Pe,
        subtitle: Ne,
        confirmText: ee("general:ok"),
        cancelText: ""
      })
    }
  },
  12978: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      b: () => ye,
      c: () => le,
      d: () => Ye,
      g: () => Qe,
      h: () => xe,
      i: () => Le,
      j: () => Re
    });
    var Me = Ne(923),
      qe = Ne(7145);

    function ye(ee) {
      return Ye(ee) === Me.c.gameOrPluginOnPlayerAuthRejected.code
    }

    function Ye(ee) {
      return "object" === typeof ee && null !== ee ? ee.code : void 0
    }
    const te = new Set([Me.c.failedConnectionArgs.code, Me.c.failedConnectionArgs2.code, Me.c.failedConnectionArgs4.code, Me.c.failedConnectionArgs5.code]);

    function le(ee) {
      return "refused" === (null === ee || void 0 === ee ? void 0 : ee.at) && te.has(ee.code)
    }
    let se = 0;

    function Qe() {
      return se++, 1 === se ? "general:joinNotVerified" : "general:joinNotVerifiedAgain"
    }

    function xe(ee) {
      var Pe;
      return null !== (Pe = Object.keys(qe.c).find((Pe => qe.c[Pe] === ee))) && void 0 !== Pe ? Pe : null
    }

    function Re(ee) {
      return "notWhitelisted" === ee ? "customLobby:cantJoinNotWhitelistedTitle" : "customLobby:cantJoinWorld"
    }
    const Le = {
      private: "customLobby:cantJoinPrivate",
      notWhitelisted: "customLobby:cantJoinNotWhitelisted",
      banned: "customLobby:cantJoinBanned",
      adminLocked: "customLobby:cantJoinAdminLocked"
    }
  },
  13210: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      e: () => qe,
      h: () => Me
    });
    const Me = "skyblockSkills",
      qe = "skills_test_gym"
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);