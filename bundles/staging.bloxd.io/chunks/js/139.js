export const id = 139;
export const ids = [139, 730];
export const modules = {
  38783: (ee, Me, Pe) => {
    Pe.r(Me), Pe.d(Me, {
      default: () => VM
    });
    var Be = Pe(340),
      fe = Pe(4969),
      Ee = Pe(5024),
      Ne = Pe(5009),
      Qe = Pe(5001),
      Fe = Pe(1355),
      ge = Pe(36),
      Ue = Pe(2034),
      Ke = Pe(1617),
      ke = Pe(1702),
      ie = Pe(1251),
      de = Pe.n(ie),
      me = Pe(1951),
      Oe = Pe(59),
      Re = Pe(80),
      ue = Pe(3443),
      Ze = Pe(1564),
      Se = Pe(1875),
      re = Pe(1272),
      Ie = Pe(4860),
      De = Pe(5539),
      be = Pe(3775),
      ve = Pe(2242),
      ne = Pe(4965),
      Ae = Pe(2043),
      ae = Pe(1754),
      oe = Pe(3311),
      we = Pe(1576),
      Je = Pe(3820),
      Xe = Pe(4410),
      le = Pe(1456);
    const Ge = 15e3,
      Ve = 2500;

    function ye(ee) {
      var Me;
      let {
        eventName: Pe,
        children: Be
      } = ee;
      const {
        t: fe
      } = (0, Fe.A)(), Ee = Ae.h[Pe], [Ne, Qe] = (0, Oe.useState)((() => Date.now() >= Ee.endsAt.getTime())), [ge, Ue] = (0, Oe.useState)("overall"), Ke = function(ee, Me) {
        const {
          userContext: Pe,
          isUserContextUpdating: Be
        } = (0, re.c)(), fe = `${ee}:${Me}`, [Ee, Ne] = (0, Oe.useState)({
          requestKey: fe,
          leaderboard: {
            status: "loading"
          }
        });
        return (0, Oe.useEffect)((() => {
          if (Be) return;
          let Ee, Qe = !1;
          const Fe = async () => {
            if ("visible" === document.visibilityState) try {
              const Be = await ae.e.getGameEventLeaderboard(Pe, {
                event: ee,
                scope: Me
              });
              Qe || Ne({
                requestKey: fe,
                leaderboard: {
                  status: "loaded",
                  leaderboard: Be
                }
              })
            } catch {
              Qe || Ne((ee => ee.requestKey === fe && "loaded" === ee.leaderboard.status ? ee : {
                requestKey: fe,
                leaderboard: {
                  status: "unavailable"
                }
              }))
            }
            Qe || (Ee = setTimeout(Fe, Ge))
          };
          return Fe(), () => {
            Qe = !0, clearTimeout(Ee)
          }
        }), [ee, Me, fe, Pe, Be]), Ee.requestKey === fe ? Ee.leaderboard : {
          status: "loading"
        }
      }(Pe, ge), ke = function(ee) {
        const Me = (0, Oe.useRef)(null),
          Pe = (0, Oe.useRef)(0),
          Be = (0, Oe.useRef)(),
          [fe, Ee] = (0, Oe.useState)({});
        return (0, Oe.useEffect)((() => {
          const fe = null === ee || void 0 === ee ? void 0 : ee.entries;
          if (!fe) return;
          const Ne = new Map(fe.map((ee => [ee.player.name, ee.value]))),
            Qe = Me.current;
          if (Me.current = Ne, null === Qe) return;
          const Fe = {};
          for (const [ee, Me] of Ne) {
            const Be = Qe.get(ee);
            void 0 !== Be && Me > Be && (Fe[ee] = {
              amount: Me - Be,
              key: Pe.current++
            })
          }
          0 !== Object.keys(Fe).length && (Ee(Fe), clearTimeout(Be.current), Be.current = setTimeout((() => {
            Ee({})
          }), Ve))
        }), [ee]), (0, Oe.useEffect)((() => () => {
          clearTimeout(Be.current)
        }), []), fe
      }("loaded" === Ke.status ? Ke.leaderboard : null), ie = function(ee) {
        const [Me, Pe] = (0, Oe.useState)(null), Be = "loaded" === ee.status ? ee.leaderboard.goalProgress : void 0;
        return (0, Oe.useEffect)((() => {
          Be && Pe(Be)
        }), [Be]), Me
      }(Ke), me = oe.f[`profileEffect_${Ee.prizePack}`];
      if (Ne) return null;
      const Re = "loaded" === Ke.status ? Ke.leaderboard : null,
        ue = null !== (Me = null === Re || void 0 === Re ? void 0 : Re.entries) && void 0 !== Me ? Me : null,
        Ze = null !== Re && void 0 !== Re && Re.own && null !== ue && !ue.some((ee => ee.isOwn)) ? Re.own : null;
      return (0, le.jsx)("section", {
        className: "GameEventPanel AnimFadeIn",
        children: (0, le.jsxs)("div", {
          className: "GameEventPanelCard",
          children: [(0, le.jsxs)("div", {
            className: "GameEventPanelInfo",
            children: [(0, le.jsxs)("div", {
              className: "GameEventPanelStatus",
              children: [(0, le.jsxs)("span", {
                className: "GameEventPanelLive",
                children: [(0, le.jsx)("span", {
                  className: "GameEventPanelLiveDot"
                }), fe("gameEvents:live")]
              }), (0, le.jsxs)("span", {
                className: "GameEventPanelEndsIn",
                children: [fe("gameEvents:endsIn"), (0, le.jsx)(be.d, {
                  toTime: Ee.endsAt,
                  onReachEndOfCountdown: () => {
                    Qe(!0)
                  }
                })]
              })]
            }), (0, le.jsx)("h2", {
              className: "GameEventPanelTitle",
              children: fe(Ee.titleKey)
            }), (0, le.jsxs)("div", {
              className: "GameEventPanelPrize",
              children: [(0, le.jsxs)("div", {
                className: "GameEventPanelPrizeSummary",
                children: [me && (0, le.jsx)("div", {
                  className: "GameEventPanelPrizePreview",
                  children: (0, le.jsx)(me, {})
                }), (0, le.jsxs)("div", {
                  className: "GameEventPanelPrizeText",
                  children: [(0, le.jsx)("div", {
                    className: "GameEventPanelPrizeLabel",
                    children: fe("gameEvents:prize")
                  }), (0, le.jsx)("div", {
                    className: "GameEventPanelPrizeName",
                    children: fe(Ee.prizeNameKey)
                  })]
                })]
              }), (0, le.jsx)(Le, {
                event: Ee,
                progress: ie
              })]
            })]
          }), (0, le.jsxs)("div", {
            className: "GameEventPanelLeaderboard",
            children: [(0, le.jsxs)("div", {
              className: "GameEventPanelLeaderboardHeader",
              children: [(0, le.jsx)("h3", {
                className: "GameEventPanelLeaderboardTitle",
                children: fe(Ee.leaderboard.titleKey)
              }), (0, le.jsx)(Xe.d, {
                ariaLabel: fe("gameEvents:leaderboardScope"),
                options: Ae.d.map((ee => ({
                  value: ee,
                  label: fe(`gameEvents:${ee}Scope`)
                }))),
                value: ge,
                onChange: Ue
              })]
            }), "loading" === Ke.status && (0, le.jsx)("div", {
              className: "GameEventPanelLeaderboardLoader AnimFadeIn",
              children: (0, le.jsx)(we.d, {})
            }), ("unavailable" === Ke.status || "loaded" === Ke.status && null === ue) && (0, le.jsx)("div", {
              className: "GameEventPanelLeaderboardMessage",
              children: fe("gameEvents:leaderboardUnavailable")
            }), null !== ue && 0 === ue.length && (0, le.jsx)("div", {
              className: "GameEventPanelLeaderboardMessage",
              children: fe("friends" === ge ? "gameEvents:friendsLeaderboardEmpty" : "gameEvents:leaderboardEmpty")
            }), null !== ue && ue.length > 0 && (0, le.jsx)("ol", {
              className: "GameEventPanelRows",
              children: ue.map((ee => {
                const Me = ke[ee.player.name];
                return (0, le.jsxs)("li", {
                  className: de()("GameEventPanelRow", {
                    GameEventPanelRowOwn: ee.isOwn,
                    GameEventPanelRowTop: ee.rank <= 3
                  }),
                  children: [(0, le.jsxs)("span", {
                    className: "GameEventPanelRank",
                    children: ["#", ee.rank]
                  }), (0, le.jsx)("div", {
                    className: "GameEventPanelPlayer",
                    children: (0, le.jsx)(Je.f, {
                      playerSocialPreview: {
                        ...ee.player,
                        location: {
                          status: "offline"
                        }
                      },
                      showLocation: !1
                    })
                  }), void 0 !== Me && (0, le.jsxs)("span", {
                    className: "GameEventPanelGain",
                    children: ["+", Me.amount.toLocaleString()]
                  }, Me.key), (0, le.jsx)("span", {
                    className: "GameEventPanelScore",
                    children: ee.value.toLocaleString()
                  })]
                }, ee.player.name)
              }))
            }), Ze && (0, le.jsxs)("div", {
              className: "GameEventPanelRow GameEventPanelRowOwn GameEventPanelOwnRow",
              children: [(0, le.jsxs)("span", {
                className: "GameEventPanelRank",
                children: ["#", Ze.rank.toLocaleString()]
              }), (0, le.jsx)("span", {
                className: "GameEventPanelPlayer",
                children: fe("gameEvents:yourPlace")
              }), (0, le.jsx)("span", {
                className: "GameEventPanelScore",
                children: Ze.value.toLocaleString()
              })]
            })]
          }), Be]
        })
      })
    }

    function Le(ee) {
      let {
        event: Me,
        progress: Pe
      } = ee;
      const {
        t: Be
      } = (0, Fe.A)(), fe = null !== Pe && Me.prizeGoals.some(((ee, Me) => Pe[Me] >= ee.target));
      return (0, le.jsxs)("div", {
        className: "GameEventPanelGoals",
        children: [(0, le.jsx)("div", {
          className: "GameEventPanelGoalsHeading",
          children: Be(fe ? "gameEvents:prizeEarned" : "gameEvents:goalsHeading")
        }), (0, le.jsx)("div", {
          className: "GameEventPanelGoalRow",
          children: Me.prizeGoals.map(((ee, Me) => {
            const fe = null === Pe ? null : Math.min(Pe[Me], ee.target);
            return (0, le.jsxs)(Oe.Fragment, {
              children: [Me > 0 && (0, le.jsx)("div", {
                className: "GameEventPanelGoalsOr",
                children: Be("gameEvents:goalsOr")
              }), (0, le.jsxs)("div", {
                className: de()("GameEventPanelGoal", {
                  GameEventPanelGoalDone: fe === ee.target
                }),
                children: [(0, le.jsx)("span", {
                  className: "GameEventPanelGoalLabel",
                  children: Be(ee.labelKey)
                }), (0, le.jsxs)("div", {
                  className: "GameEventPanelGoalBar",
                  children: [(0, le.jsx)("div", {
                    className: "GameEventPanelGoalBarFill",
                    style: {
                      width: (null !== fe && void 0 !== fe ? fe : 0) / ee.target * 100 + "%"
                    }
                  }), null !== fe && (0, le.jsxs)("span", {
                    className: "GameEventPanelGoalCount",
                    children: [fe.toLocaleString(), " / ", ee.target.toLocaleString()]
                  })]
                })]
              })]
            }, ee.board)
          }))
        })]
      })
    }
    var Ce = Pe(1802),
      We = Pe(1860),
      Ye = Pe(1235),
      Te = Pe(879),
      xe = Pe(4952);

    function He(ee) {
      let {
        gameNameWithVariation: Me
      } = ee;
      const Pe = (0, Ce.C)(Me),
        [Be, fe] = (0, Oe.useState)(null);
      if ((0, Oe.useEffect)((() => {
          if (!Pe) return;
          let ee = !0;
          return (0, We.j)(Pe).then((Me => {
            ee && fe(Me)
          })).catch((ee => {
            console.error(`Failed to load the page copy for ${Pe.name}`, ee)
          })), () => {
            ee = !1
          }
        }), [Pe]), !Pe || !Be || Be.name !== Pe.name) return null;
      const Ee = (0, We.g)(Be),
        Ne = new Set((0, Ye.e)((0, Te.h)()).map((ee => (0, Ce.v)(ee)))),
        Qe = Be.similarGames.filter((ee => Ne.has((0, Ce.v)(ee))));
      return (0, le.jsx)("div", {
        className: "GamePageContent",
        children: (0, le.jsxs)("div", {
          className: "GamePageContentColumns",
          children: [(0, le.jsxs)("section", {
            className: "GamePageContentSection",
            children: [(0, le.jsx)("h2", {
              children: Ee.whatIs
            }), Be.whatIs.map((ee => (0, le.jsx)("p", {
              children: ee
            }, ee)))]
          }), (0, le.jsxs)("section", {
            className: "GamePageContentSection",
            children: [(0, le.jsx)("h2", {
              children: Ee.howToPlay
            }), Be.howToPlay.map((ee => (0, le.jsx)("p", {
              children: ee
            }, ee)))]
          }), (0, le.jsxs)("section", {
            className: "GamePageContentSection",
            children: [(0, le.jsx)("h2", {
              children: Ee.features
            }), (0, le.jsx)("ul", {
              children: Be.features.map((ee => (0, le.jsx)("li", {
                children: ee
              }, ee)))
            })]
          }), (0, le.jsxs)("aside", {
            className: "GamePageContentSection",
            children: [(0, le.jsx)("h2", {
              children: Ee.tips
            }), (0, le.jsx)("ul", {
              children: Be.tips.map((ee => (0, le.jsx)("li", {
                children: ee
              }, ee)))
            })]
          }), (0, le.jsxs)("section", {
            className: "GamePageContentSection GamePageContentFaq",
            children: [(0, le.jsx)("h2", {
              children: Ee.faq
            }), Be.faq.map((ee => {
              let {
                question: Me,
                answer: Pe
              } = ee;
              return (0, le.jsxs)("div", {
                className: "GamePageContentFaqItem",
                children: [(0, le.jsx)("h3", {
                  children: Me
                }), (0, le.jsx)("p", {
                  children: Pe
                })]
              }, Me)
            }))]
          }), Qe.length > 0 && (0, le.jsxs)("nav", {
            className: "GamePageContentSection GamePageContentSimilarGamesSection",
            children: [(0, le.jsx)("h2", {
              children: Ee.similarGames
            }), (0, le.jsx)("ul", {
              className: "GamePageContentSimilarGames",
              children: Qe.map((ee => (0, le.jsx)("li", {
                children: (0, le.jsx)(xe.h, {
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
    var qe = Pe(1585),
      ze = Pe(105),
      pe = Pe(1276),
      ce = Pe(36210),
      je = Pe(1918),
      se = Pe(1780),
      he = Pe(1769),
      te = Pe(1866),
      eM = Pe(1712),
      MM = Pe(1605),
      PM = Pe(38785),
      BM = Pe(1405),
      fM = Pe(1211),
      EM = Pe(349),
      NM = Pe(1223),
      QM = Pe(1799),
      FM = Pe(10431),
      gM = Pe(24),
      UM = Pe(3688),
      KM = Pe(928),
      kM = Pe(1394),
      iM = Pe(7680),
      dM = Pe(4956);

    function mM(ee) {
      let {
        preview: Me,
        isBroken: Pe
      } = ee;
      const Be = null === Me ? null : (0, Ee.g)(Me, "small"),
        Ne = (0, fe.f)(null !== Be && void 0 !== Be ? Be : Ee.t);
      return null === Me ? (0, le.jsx)("div", {
        className: de()("FeaturedGamesPopupSlotThumbnail FeaturedGamesPopupSlotThumbnailEmpty", {
          FeaturedGamesPopupSlotThumbnailBroken: Pe
        }),
        children: (0, le.jsx)(qe.c, {
          name: Pe ? "triangle-exclamation" : "star"
        })
      }) : (0, le.jsx)("div", {
        className: de()("FeaturedGamesPopupSlotThumbnail", Qe.h),
        style: (0, Qe.f)(Ne),
        role: "img",
        "aria-label": Me.name,
        children: (0, le.jsx)(Qe.d, {
          image: Ne
        })
      })
    }

    function OM(ee) {
      let {
        schematicId: Me,
        gameName: Pe
      } = ee;
      const {
        userContext: fe
      } = (0, re.c)(), Ee = (0, dM.b)(), [Ne, Qe] = (0, Oe.useState)(null), [Fe, ge] = (0, Oe.useState)(null), [Ue, Ke] = (0, Oe.useState)(!1), ie = (0, Oe.useCallback)((() => {
        ge(null), ae.e.getFeaturedGames(fe).then((ee => {
          Ee.current && Qe(ee.slots)
        })).catch((ee => {
          console.error("Failed to get featured games", ee), Ee.current && ge("Failed to load featured games")
        }))
      }), [fe, Ee]);
      (0, Oe.useEffect)((() => {
        ie()
      }), [ie]);
      const de = (ee, Me) => {
        Ue || (Ke(!0), ae.e.setFeaturedGame(fe, ee, Me).then((() => {
          Ee.current && ie()
        })).catch((ee => {
          console.error("Failed to set featured game", ee), Ee.current && ge("Failed to update the featured slot")
        })).finally((() => {
          Ee.current && Ke(!1)
        })))
      };
      return (0, le.jsxs)("div", {
        className: "FeaturedGamesPopupBody",
        children: [(0, le.jsx)("h1", {
          className: "FeaturedGamesPopupTitle",
          children: "Featured Games"
        }), !Ne && !Fe && (0, le.jsx)("div", {
          className: "FeaturedGamesPopupLoader",
          children: (0, le.jsx)(we.d, {})
        }), Fe && (0, le.jsx)("div", {
          className: "FeaturedGamesPopupError",
          children: Fe
        }), Ne && (0, le.jsxs)(le.Fragment, {
          children: [(0, le.jsx)("div", {
            className: "FeaturedGamesPopupSlots",
            children: Ne.map((ee => {
              const Pe = ee.schematicId === Me,
                fe = null === ee.schematicId,
                {
                  categoryGroup: Ee
                } = Be.T[ee.slotId];
              return (0, le.jsxs)("div", {
                className: "FeaturedGamesPopupSlot",
                children: [(0, le.jsx)(mM, {
                  preview: ee.preview,
                  isBroken: !fe
                }), (0, le.jsxs)("div", {
                  className: "FeaturedGamesPopupSlotText",
                  children: [(0, le.jsxs)("div", {
                    className: "FeaturedGamesPopupSlotLabel",
                    children: [(0, Be.Bb)(Ee), " \xb7 position", " ", (0, Be.U)(ee.slotId, Be.ac) + 1, " of", " ", (0, Be.Zb)(Ee, Be.ac)]
                  }), fe && (0, le.jsx)("div", {
                    className: "FeaturedGamesPopupSlotEmpty",
                    children: "Empty"
                  }), !fe && null !== ee.preview && (0, le.jsx)("div", {
                    className: "FeaturedGamesPopupSlotGame",
                    children: ee.preview.name
                  }), !fe && null === ee.preview && (0, le.jsxs)("div", {
                    className: "FeaturedGamesPopupSlotMissing",
                    children: [(0, le.jsx)(qe.c, {
                      name: "triangle-exclamation"
                    }), " Pinned game is no longer published"]
                  })]
                }), (0, le.jsxs)("div", {
                  className: "FeaturedGamesPopupSlotActions",
                  children: [fe && (0, le.jsxs)(ke.v, {
                    className: "FeaturedGamesPopupSlotButton",
                    onClick: () => {
                      de(ee.slotId, Me)
                    },
                    disabled: Ue,
                    children: [(0, le.jsx)(qe.c, {
                      name: "star"
                    }), " Feature here"]
                  }), !fe && !Pe && (0, le.jsxs)(ke.S, {
                    className: "FeaturedGamesPopupSlotButton",
                    onClick: () => {
                      de(ee.slotId, Me)
                    },
                    disabled: Ue,
                    children: [(0, le.jsx)(qe.c, {
                      name: "star"
                    }), " Replace"]
                  }), !fe && (0, le.jsxs)(ke.K, {
                    className: "FeaturedGamesPopupSlotButton",
                    onClick: () => {
                      de(ee.slotId, null)
                    },
                    disabled: Ue,
                    children: [(0, le.jsx)(qe.c, {
                      name: "xmark"
                    }), " Clear"]
                  })]
                })]
              }, ee.slotId)
            }))
          }), (0, le.jsx)("p", {
            className: "FeaturedGamesPopupHint",
            children: "A game leaves its slot once it ranks higher on its own."
          })]
        })]
      })
    }
    var RM = Pe(5751),
      uM = Pe(5568),
      ZM = Pe(4887);
    const SM = 8,
      rM = 12;

    function IM(ee) {
      let {
        customLobbies: Me,
        favouriteLobbies: Pe,
        toggleLikeLobby: Be,
        showReport: fe
      } = ee;
      const [Ee, Ne] = (0, Oe.useState)(SM);
      return (0, Oe.useEffect)((() => {
        if (Ee >= Me.length) return;
        let ee = !0;
        return (0, ZM.e)().then((() => {
          ee && Ne(Ee + rM)
        })), () => {
          ee = !1
        }
      }), [Ee, Me.length]), (0, le.jsx)(le.Fragment, {
        children: Me.slice(0, Ee).map((ee => (0, le.jsx)(uM.g, {
          customLobby: ee,
          favouriteLobbies: Pe,
          toggleLikeLobby: Be,
          showReport: fe
        }, ee.name)))
      })
    }
    var DM = Pe(5574),
      bM = Pe(5593),
      vM = Pe(5550),
      nM = Pe(5046),
      AM = Pe(5685),
      aM = Pe(10396);
    var oM = Pe(230);
    const wM = {
      skyblock: [Pe(38809).e]
    };
    var JM = Pe(666);
    const XM = {
      listedVariations: null,
      backgroundImage: Ee.t,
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

    function lM(ee, Me) {
      const Pe = KM.g[ee.schematicId];
      return {
        listedVariations: [],
        backgroundImage: (0, Ee.g)(ee, "large"),
        badges: [],
        category: ee.gameCategory,
        title: void 0 !== (null === Pe || void 0 === Pe ? void 0 : Pe.title) ? Me(Pe.title) : ee.name,
        variationTitle: null,
        description: void 0 !== (null === Pe || void 0 === Pe ? void 0 : Pe.description) ? Me(Pe.description) : ee.description,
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

    function GM(ee) {
      var Me, Pe, Be;
      return null !== (Me = null !== (Pe = (0, oM.i)() ? function(ee) {
        for (const [Me, Pe] of Object.entries(wM)) {
          const Be = [Me, ...Pe.map((ee => (0, EM.Pb)(Me, ee)))];
          if (Be.includes(ee)) return Be
        }
        return null
      }(ee) : null) && void 0 !== Pe ? Pe : null === (Be = KM.d[ee]) || void 0 === Be ? void 0 : Be.listedVariations) && void 0 !== Me ? Me : null
    }

    function VM() {
      const {
        gameNameWithVariation: ee
      } = (0, se.A)();
      if ((0, Oe.useEffect)(nM.o, []), ee && (0, BM.q)(ee)) return (0, le.jsx)(yM, {
        urlId: ee
      }, ee);
      const Me = ee && (0, fM.m)(ee) ? ee : "firstParty";
      return (0, le.jsx)(CM, {}, Me)
    }

    function yM(ee) {
      let {
        urlId: Me
      } = ee;
      const {
        t: Pe
      } = (0, Fe.A)(), {
        userContext: Be,
        isUserContextUpdating: fe
      } = (0, re.c)(), Ee = (0, Oe.useMemo)((() => (0, je.h)(Me)), [Me]);
      (0, Oe.useMemo)((() => {
        if (null === Ee) return;
        const ee = pe.userContextManager.peekCurrentUserContext();
        (null !== ee ? ae.e.getGame(ee, Ee.schematicId) : pe.userContextManager.getCurrentUserContext().then((ee => ae.e.getGame(ee, Ee.schematicId)))).catch((ee => {
          null === (0, ae.h)(ee) && console.error(`Failed to get the custom game ${Ee.schematicId}`, ee), (0, je.g)(Me)
        }))
      }), [Ee, Me]);
      const [Ne, Qe] = (0, Oe.useState)(null), ge = (0, ce.b)();
      (0, Oe.useEffect)((() => {
        if (null !== Ee || fe) return;
        let ee = !0;
        return ae.e.getGameByUrlId(Be, Me).then((Be => {
          ee && (Be.takenDown ? LM(Pe, Be) : Qe({
            urlId: Me,
            game: Be
          }))
        })).catch((Be => {
          const fe = null !== (0, ae.h)(Be);
          fe || console.error(`Failed to find the custom game with urlId ${Me}`, Be), ee && (fe ? LM(Pe, null) : (0, he.navigateToHomePage)())
        })), () => {
          ee = !1
        }
      }), [Me, Ee, fe, Be, Pe]);
      const Ue = null !== Ee && void 0 !== Ee ? Ee : (null === Ne || void 0 === Ne ? void 0 : Ne.urlId) === Me ? Ne.game : null;
      return null === Ue ? (0, le.jsx)(we.d, {}) : ge ? (0, le.jsx)(CM, {
        gameNameWithVariation: (0, fM.x)(Ue.schematicId),
        knownCustomGame: Ue
      }, Ue.schematicId) : null
    }

    function LM(ee, Me) {
      (0, he.navigateToHomePage)(), (0, aM.f)(ee, Me)
    }

    function CM(ee) {
      var Me, Pe, Ne, ie, Ae, oe, we, Xe;
      let {
        gameNameWithVariation: Ge,
        knownCustomGame: Ve = null
      } = ee;
      const {
        t: Le
      } = (0, Fe.A)();
      (0, UM.i)();
      const We = (0, UM.n)(),
        {
          userContext: Ye,
          isUserContextUpdating: Te
        } = (0, re.c)(),
        xe = (0, vM.d)(),
        pe = (0, he.useNavigatePreserveSearch)(),
        ce = (0, se.A)(),
        je = (0, Oe.useMemo)((() => Ge ? {
          gameNameWithVariation: Ge
        } : ce), [Ge, ce]),
        eM = (0, FM.e)(je),
        BM = (0, Oe.useMemo)((() => {
          const ee = function(ee) {
            var Me, Pe;
            const Be = GM(ee);
            if (!Be || 0 === Be.length || Be.includes(ee)) return ee;
            const fe = ge.k.getItem((0, ue.i)(ee));
            if (fe && Be.includes(fe)) return fe;
            return null !== (Me = null === (Pe = KM.d[ee]) || void 0 === Pe ? void 0 : Pe.defaultListedVariation) && void 0 !== Me ? Me : Be[0]
          }(eM.gameNameWithVariation);
          return ee === eM.gameNameWithVariation ? eM : {
            ...eM,
            gameNameWithVariation: ee
          }
        }), [eM]);
      (0, Oe.useEffect)((() => {
        const ee = eM.gameNameWithVariation;
        BM.gameNameWithVariation !== ee && ee !== (0, EM.Sb)(ee) && pe((0, Ce.x)(BM.gameNameWithVariation), {
          replace: !0
        })
      }), [BM.gameNameWithVariation, eM.gameNameWithVariation, pe]);
      const [dM, mM] = (0, Oe.useState)(""), ZM = Oe.useRef(null), [SM, rM] = (0, Oe.useState)(), nM = (0, fM.m)(BM.gameNameWithVariation), aM = (0, Oe.useMemo)((() => nM ? null : function(ee, Me, Pe) {
        var Be, fe;
        const Ne = KM.d[ee];
        return (0, JM.M)(Ne) ? null : {
          listedVariations: GM(ee),
          backgroundImage: (0, Ee.m)(ee, (0, Ee.d)(Ne)),
          badges: (0, Ue.filterBadges)(Ne.badges),
          category: Ne.type,
          title: Pe(Ne.title),
          variationTitle: Ne.variationTitle ? Pe(Ne.variationTitle) : null,
          description: Pe(Ne.description),
          ownerSocialPreviewWithoutLocation: null,
          ccu: null !== Me ? null !== (Be = Me[ee]) && void 0 !== Be ? Be : 0 : null,
          favourites: null,
          isFavourite: null,
          useRejoinLastLobbyButton: Ne.useRejoinLastLobbyButton,
          showWorldsInsteadOfCustomLobbies: Ne.showWorldsInsteadOfCustomLobbies,
          canCreateCustomLobbies: null === (fe = Ne.canCreateCustomLobbies) || void 0 === fe || fe,
          countdownInformation: (0, ue.e)(ee)
        }
      }(BM.gameNameWithVariation, We, Le)), [nM, BM.gameNameWithVariation, We, Le]), [oM, wM] = (0, Oe.useState)(!1), [VM, yM] = (0, Oe.useState)(null), [CM, YM] = (0, Oe.useState)((() => Ve ? lM(Ve, Le) : XM)), TM = null !== aM && void 0 !== aM ? aM : CM, [xM] = (0, Oe.useState)(TM === XM), HM = (0, fe.f)(TM.backgroundImage, {
        keepPrevious: !0,
        decode: !0
      }), {
        recentlyPlayedPublicLobbies: qM,
        recentlyPlayedCustomLobbies: zM
      } = (0, Oe.useMemo)((() => function(ee, Me, Pe, Be) {
        var fe;
        const Ee = ee => {
            const Pe = (0, fM.s)(ee),
              Be = Me.find((Me => "custom" === Me.type ? Me.schematicId === Pe : Me.gameNameWithVariation === ee));
            return Be ? [...Be.recentLobbies] : []
          },
          Ne = (0, Ue.getRecentGameNameWithVariationLobbiesKey)(ee),
          Qe = null !== (fe = ge.k.getItem(Ne)) && void 0 !== fe ? fe : [],
          Fe = [...Ee(ee), ...Qe],
          Ke = [];
        for (const ge of Fe)(0, kM.C)(ge) && !Ke.includes(ge) && Ke.push(ge);
        let ke = Fe;
        if (Pe) {
          const ee = Ee("classic_worlds"),
            Me = Fe.filter((Me => !ee.includes(Me)));
          ke = [...ee, ...Me]
        }
        const ie = [],
          de = !1 === Be ? [] : ke;
        for (const ge of de)(0, kM.C)(ge) || ie.includes(ge) || ie.push(ge);
        return {
          recentlyPlayedPublicLobbies: Ke,
          recentlyPlayedCustomLobbies: ie
        }
      }(BM.gameNameWithVariation, xe, TM.showWorldsInsteadOfCustomLobbies, TM.canCreateCustomLobbies)), [BM.gameNameWithVariation, xe, TM.showWorldsInsteadOfCustomLobbies, TM.canCreateCustomLobbies]), [pM, cM] = (0, Oe.useState)(!0), [jM, sM] = (0, Oe.useState)([]), [hM, tM] = (0, Oe.useState)(null), [eP, MP] = (0, Oe.useState)("explore"), PP = (0, Oe.useRef)(!1), BP = (0, Oe.useCallback)((ee => {
        (0, Re.unstable_batchedUpdates)((() => {
          rM(ee), YM((Me => ({
            ...lM(ee, Le),
            isFavourite: Me.isFavourite
          })))
        }))
      }), [Le]);
      (0, Oe.useEffect)((() => {
        null === gM.d.get("gameEntrySource") && (0, gM.k)("gameInformationPageDirect")
      }), []);
      const fP = (0, Oe.useRef)(null);
      (0, Oe.useEffect)((() => {
        const ee = ee => {
            fP.current = ee.target instanceof Element ? ee.target.closest("a, button") : null
          },
          Me = ee => {
            "Tab" === ee.key && (fP.current = null)
          };
        return document.addEventListener("pointerdown", ee, !0), document.addEventListener("keydown", Me, !0), () => {
          document.removeEventListener("pointerdown", ee, !0), document.removeEventListener("keydown", Me, !0)
        }
      }), []), (0, Ie.e)("Enter", (ee => {
        const Me = ee.target instanceof Element ? ee.target : null;
        if (ee.defaultPrevented || null !== Me && void 0 !== Me && Me.closest("input, textarea, select")) return;
        const Pe = null === Me || void 0 === Me ? void 0 : Me.closest("a, button");
        Pe && Pe !== fP.current || (ee.preventDefault(), mP())
      })), (0, De.d)(he.navigateToHomePage);
      const EP = qM.length > 0 || zM.length > 0,
        NP = qM[0],
        QP = !TM.useRejoinLastLobbyButton || 0 === qM.length,
        FP = nM && null === TM.ownerSocialPreviewWithoutLocation,
        gP = Ye.getPlayerName() === (null === SM || void 0 === SM || null === (Me = SM.owner) || void 0 === Me ? void 0 : Me.name),
        UP = null !== (Pe = null === (Ne = TM.badges.find((ee => "event" === ee.type))) || void 0 === Ne ? void 0 : Ne.event) && void 0 !== Pe ? Pe : null,
        KP = QP ? ke.o : ke.h,
        kP = function(ee, Me, Pe, Be) {
          const fe = void 0 === Me || Pe ? null : Be("homePage:rejoinLobbyNumber", {
            number: Me
          });
          return ee.length > 0 ? {
            target: ee,
            label: Be("general:join"),
            reserveLabel: fe
          } : {
            target: Me,
            label: null !== fe && void 0 !== fe ? fe : Be("general:join"),
            reserveLabel: null
          }
        }(dM, NP, !QP, Le),
        iP = (0, le.jsx)(Ke.g, {
          tooltipInner: (0, le.jsx)("div", {
            children: Le("homePage:quickPlayInfo")
          }),
          hoverOnly: !0,
          children: (0, le.jsx)(KP, {
            className: "GameInformationButton",
            padDefaultFocus: QP,
            showPress: !0,
            onClick: () => {
              mP()
            },
            children: (0, le.jsxs)("div", {
              className: "GameInformationButtonInner",
              children: [QP && (0, le.jsxs)(le.Fragment, {
                children: [(0, le.jsx)(qe.c, {
                  name: "play"
                }), " "]
              }), Le("homePage:quickPlay")]
            })
          })
        });
      (0, Oe.useEffect)((() => {
        if (!nM || Te) return;
        let ee = !0;
        const Me = (0, fM.s)(BM.gameNameWithVariation);
        return ae.e.getGame(Ye, Me).then((Me => {
          ee && (Me.takenDown ? yM({
            ownGame: Me
          }) : BP(Me))
        })).catch((Me => {
          const Pe = null !== (0, ae.h)(Me);
          Pe || console.error("Failed to get Custom Game information", Me), ee && (Pe ? yM({
            ownGame: null
          }) : (0, he.navigateToHomePage)())
        })), ae.e.getFavouriteGames(Ye).then((Pe => {
          ee && YM((ee => ({
            ...ee,
            isFavourite: Pe.includes(Me)
          })))
        })).catch((Me => {
          console.error("Failed to get favourite games", Me), ee && wM(!0)
        })), () => {
          ee = !1
        }
      }), [nM, Te, BM.gameNameWithVariation, BP, Ye]), (0, Oe.useEffect)((() => {
        null !== VM && LM(Le, VM.ownGame)
      }), [VM, Le]);
      const dP = !nM && null === aM;

      function mP(ee) {
        (0, AM.f)(), pe((0, Ze.e)(BM.gameNameWithVariation, ee))
      }(0, Oe.useEffect)((() => {
        dP && (0, he.navigateToHomePage)()
      }), [dP]), (0, Oe.useEffect)((() => {
        if (!1 === TM.canCreateCustomLobbies) return;
        let ee = !0;
        return null !== TM.showWorldsInsteadOfCustomLobbies && !1 === Te && (cM(!0), ae.e.getFavouriteLobbies(Ye).then((ee => {
          tM(ee)
        })), ae.e.getOpenCustomLobbies(Ye, {
          gameNameWithVariation: TM.showWorldsInsteadOfCustomLobbies ? "classic" : BM.gameNameWithVariation,
          onlyOwnedLobbies: "owned" === eP,
          onlyFavouriteLobbies: "favourite" === eP
        }).then((Me => {
          ee && (0, Re.unstable_batchedUpdates)((() => {
            sM(Me), cM(!1)
          }))
        })).catch((Me => {
          console.error("Failed to get open custom lobbies", Me), ee && cM(!1)
        }))), () => {
          ee = !1
        }
      }), [Te, BM, eP, TM.showWorldsInsteadOfCustomLobbies, TM.canCreateCustomLobbies, Ye]);
      const OP = (0, Oe.useCallback)((async ee => {
          try {
            if (!hM) return;
            hM.includes(ee) ? (ae.e.unfavouriteLobby(Ye, ee), tM(hM.filter((Me => Me !== ee)))) : (ae.e.favouriteLobby(Ye, ee).catch((ee => {
              console.error("Failed to favourite lobby", ee)
            })), tM([...hM, ee]))
          } catch (Me) {
            console.error("Failed to like lobby", Me)
          }
        }), [Ye, hM]),
        RP = (null === SM || void 0 === SM ? void 0 : SM.schematicId) === (0, fM.s)(eM.gameNameWithVariation) ? SM : null,
        uP = RP && (0, Ce.E)(eM.gameNameWithVariation, (ee => Le(ee)), RP);
      (0, te.e)(RP && (0, Ce.x)(eM.gameNameWithVariation, RP));
      const ZP = ze.featureFlags.canUseCustomLobbies && !0 === TM.canCreateCustomLobbies,
        SP = (0, le.jsx)("div", {
          className: "GameInformationPageContentAnchor",
          children: (0, le.jsx)(He, {
            gameNameWithVariation: BM.gameNameWithVariation
          })
        });
      return (0, le.jsx)(le.Fragment, {
        children: (0, le.jsxs)("article", {
          className: de()("GameInformation", {
            GameInformationFadeIn: xM,
            GameInformationReleaseCountdown: "releaseCountdown" === (null === (ie = TM.countdownInformation) || void 0 === ie ? void 0 : ie.type)
          }),
          children: [uP && (0, le.jsx)(Se.d, {
            meta: uP
          }), (0, le.jsxs)("div", {
            className: "GameInformationInner",
            children: [(0, le.jsxs)("div", {
              className: "GameInformationTop",
              children: [(0, le.jsxs)("div", {
                className: "GameInformationTopBackgroundContainer",
                children: [(0, le.jsx)("div", {
                  className: "GameInformationTopBackgroundColor"
                }), (0, le.jsx)("div", {
                  className: de()("GameInformationTopBackgroundImage", Qe.h),
                  style: (0, Qe.f)(HM),
                  children: (0, le.jsx)(Qe.d, {
                    image: HM
                  })
                })]
              }), (0, le.jsxs)("div", {
                className: "GameInformationTopLeft",
                children: [(0, le.jsx)(RM.b, {}), (0, le.jsxs)("div", {
                  className: "GameInformationTopLeftBody",
                  children: [(0, le.jsxs)("div", {
                    className: "GameInformationHeader",
                    children: [(0, le.jsxs)("div", {
                      className: de()("GameInformationHeaderTagList", {
                        GameInformationHeaderTagListPending: FP
                      }),
                      children: [TM.badges.map((ee => (0, le.jsx)("div", {
                        className: `GameInformationHeaderTag AnimFadeInScaleUp ${ee.type}`,
                        children: (0, le.jsx)(ne.b, {
                          badge: ee
                        })
                      }, ee.type))), nM && (0, le.jsx)("div", {
                        className: "GameInformationHeaderTag playerCrafted AnimFadeInScaleUp",
                        children: (0, le.jsx)(ve.e, {
                          text: (0, Be.qb)({
                            type: "playerCrafted"
                          })
                        })
                      }), TM.category && (0, le.jsx)("div", {
                        className: "GameInformationHeaderTag CustomGameCategory AnimFadeInScaleUp",
                        children: (0, le.jsx)(ve.e, {
                          text: [{
                            str: (0, Be.ub)(TM.category).toUpperCase()
                          }]
                        })
                      }), null !== TM.ccu && (0, le.jsxs)("div", {
                        className: "CustomGameChip CustomGameChipCcu AnimFadeIn",
                        children: [(0, le.jsx)(qe.c, {
                          name: "user"
                        }), (0, kM.F)(TM.ccu), " online"]
                      }), null !== TM.ownerSocialPreviewWithoutLocation && (0, le.jsxs)("div", {
                        className: "CustomGameChip CustomGameChipOwner AnimFadeIn",
                        children: [(0, le.jsx)("span", {
                          children: "Made by"
                        }), (0, le.jsx)(Je.f, {
                          playerSocialPreview: {
                            ...TM.ownerSocialPreviewWithoutLocation,
                            location: {
                              status: "offline"
                            }
                          },
                          showLocation: !1,
                          linkToProfile: !0
                        })]
                      }), FP && (0, le.jsxs)("div", {
                        className: "CustomGameChip CustomGameChipOwner",
                        children: [(0, le.jsx)("span", {
                          children: "Made by"
                        }), (0, le.jsx)("div", {
                          className: "CustomGameChipOwnerPlaceholder"
                        })]
                      }), null !== TM.favourites && (null !== TM.isFavourite || nM && !oM) && (0, le.jsx)(ke.B, {
                        onClick: () => {
                          ! function() {
                            if (!0 !== PP.current && (PP.current = !0, null !== TM.isFavourite)) {
                              const ee = (0, fM.s)(BM.gameNameWithVariation);
                              let Me;
                              TM.isFavourite ? (Me = -1, ae.e.unfavouriteGame(Ye, ee).catch((ee => {
                                console.error("Failed to get unfavourite game", ee)
                              })).finally((() => {
                                PP.current = !1
                              }))) : (Me = 1, ae.e.favouriteGame(Ye, ee).catch((ee => {
                                console.error("Failed to get favourite game", ee)
                              })).finally((() => {
                                PP.current = !1
                              }))), YM((ee => ({
                                ...ee,
                                isFavourite: !ee.isFavourite
                              }))), YM((ee => ({
                                ...ee,
                                favourites: ee.favourites + Me
                              })))
                            }
                          }()
                        },
                        isLiked: null !== (Ae = TM.isFavourite) && void 0 !== Ae && Ae,
                        disabled: null === TM.isFavourite,
                        className: de()("CustomGameChip AnimFadeIn", {
                          CustomGameChipPending: null === TM.isFavourite
                        })
                      }, null === TM.isFavourite ? "pending" : "known"), nM && !FP && ze.featureFlags.useSocialFeatures && !gP && (0, le.jsx)(DM.b, {
                        targetType: "customGame",
                        targetId: (0, fM.s)(BM.gameNameWithVariation),
                        className: "CustomGameChip AnimFadeIn"
                      }), (Ye.playerHasRank("developer") || Ye.playerHasRank("admin") && gP) && (0, le.jsxs)(ke.o, {
                        className: "CustomGameChip AnimFadeIn",
                        onClick: () => {
                          pe((0, QM.x)((0, NM.g)(BM.gameNameWithVariation, !0)))
                        },
                        children: [(0, le.jsx)(qe.c, {
                          name: "star-christmas"
                        }), " ", Le("studio:viewInStudio")]
                      }), nM && Ye.playerHasRank("developer") && (0, le.jsxs)(ke.h, {
                        className: "CustomGameChip AnimFadeIn",
                        onClick: () => {
                          (0, iM.e)({
                            schematicId: (0, fM.s)(BM.gameNameWithVariation),
                            canOverride: !0
                          })
                        },
                        children: [(0, le.jsx)(qe.c, {
                          name: "circle-info"
                        }), " Approval Info"]
                      }), nM && Ye.playerHasRank("developer") && (0, le.jsxs)(ke.h, {
                        className: "CustomGameChip AnimFadeIn",
                        onClick: () => {
                          MM.NotificationProvider.showCustomPopup({
                            body: () => (0, le.jsx)(OM, {
                              schematicId: (0, fM.s)(BM.gameNameWithVariation),
                              gameName: TM.title
                            }),
                            middleScreenPopupClassName: "FeaturedGamesPopup",
                            onClose: () => {},
                            unlockPointerKey: "featuredGamesPopup"
                          })
                        },
                        children: [(0, le.jsx)(qe.c, {
                          name: "star"
                        }), " Featured Games"]
                      }), "updateCountdown" === (null === (oe = TM.countdownInformation) || void 0 === oe ? void 0 : oe.type) && (0, le.jsxs)("div", {
                        className: "CustomGameChip GameChipUpdateCountdown AnimFadeIn",
                        children: [(0, le.jsxs)("div", {
                          className: "GameChipUpdateCountdownTop",
                          children: ["Update in ", (0, le.jsx)(be.d, {
                            toTime: TM.countdownInformation.countdownToTime
                          })]
                        }), (0, le.jsx)("div", {
                          className: "GameChipUpdateCountdownBottom",
                          children: TM.countdownInformation.previewText
                        })]
                      })]
                    }, FP ? "pending" : "shown"), (0, le.jsxs)("header", {
                      className: "GameInformationTitle",
                      children: [(0, le.jsx)("div", {
                        className: "GameInformationTitleAndChips",
                        children: (0, le.jsxs)("h1", {
                          className: "GameInformationTitleText FullyFancyText",
                          children: [TM.title, " ", TM.variationTitle && (null === (we = KM.d[BM.gameNameWithVariation]) || void 0 === we ? void 0 : we.variationThumbnailUseBigRatio) && (0, le.jsx)("span", {
                            className: "GameInformationTitleVariation",
                            children: TM.variationTitle
                          })]
                        })
                      }), TM.listedVariations && TM.listedVariations.length > 1 && (0, le.jsx)("div", {
                        className: de()("GameInformationVariationList", {
                          GameInformationVariationListBig: null === (Xe = KM.d[BM.gameNameWithVariation]) || void 0 === Xe ? void 0 : Xe.variationThumbnailUseBigRatio
                        }),
                        children: TM.listedVariations.map((ee => {
                          var Me, Pe;
                          return (0, le.jsxs)(WM, {
                            variation: ee,
                            isSelected: BM.gameNameWithVariation === ee,
                            children: [null !== We && (0, le.jsx)("div", {
                              className: "GameInformationVariationCCU AnimFadeIn",
                              children: (0, le.jsxs)("div", {
                                className: "GameInformationVariationCCUInner",
                                children: [(0, le.jsx)(qe.c, {
                                  name: "user"
                                }), " ", (0, kM.F)(null !== (Me = We[ee]) && void 0 !== Me ? Me : 0)]
                              })
                            }), (0, le.jsx)("div", {
                              className: "GameInformationVariationTitle SmallTextBold",
                              children: Le(null !== (Pe = KM.d[ee].variationTitle) && void 0 !== Pe ? Pe : KM.d[ee].title)
                            }), (0, le.jsx)("div", {
                              className: "ThumbnailBadgesContainer",
                              children: (0, Ue.filterBadges)(KM.d[ee].badges).map((ee => (0, le.jsx)("div", {
                                className: "ThumbnailBadgeContainer " + ee.type,
                                children: (0, le.jsx)("div", {
                                  className: "ThumbnailBadgeMain",
                                  children: (0, le.jsx)(ne.b, {
                                    badge: ee
                                  })
                                })
                              }, ee.type)))
                            })]
                          }, ee)
                        }))
                      })]
                    }), TM.description && (0, le.jsx)("p", {
                      className: "GameInformationDescription",
                      children: TM.description
                    })]
                  }), (0, le.jsxs)("div", {
                    className: "GameInformationButtonRows",
                    children: [(0, le.jsxs)("div", {
                      className: "GameInformationButtonRow GameInformationButtonRowPrimary",
                      children: [!QP && (0, le.jsx)(Ke.g, {
                        tooltipInner: (0, le.jsx)("div", {
                          children: Le("homePage:rejoinLobbyNumberInfo")
                        }),
                        hoverOnly: !0,
                        children: (0, le.jsx)(ke.o, {
                          className: "GameInformationButton",
                          padDefaultFocus: !0,
                          showPress: !0,
                          onClick: () => {
                            mP(NP)
                          },
                          children: (0, le.jsxs)("div", {
                            className: "GameInformationButtonInner",
                            children: [(0, le.jsx)(qe.c, {
                              name: "play"
                            }), " ", Le("homePage:rejoinLobbyNumber", {
                              number: NP
                            })]
                          })
                        })
                      }), QP && iP]
                    }), (0, le.jsxs)("div", {
                      className: "GameInformationButtonRow GameInformationButtonRowSecondary",
                      children: [!QP && iP, (0, le.jsxs)("div", {
                        className: "JoinLobbyContainer",
                        children: [(0, le.jsx)(qe.c, {
                          name: "magnifying-glass",
                          className: "JoinLobbyInputIcon"
                        }), (0, le.jsx)(me.d, {
                          className: "JoinLobbyInput",
                          placeholderText: Le("homePage:lobbyName"),
                          maxLength: kM.E,
                          domRef: ZM,
                          onValueChange: ee => {
                            ee = (0, kM.nb)(ee), mM(ee)
                          },
                          onEnter: () => {
                            mP(kP.target)
                          }
                        }), (0, le.jsx)(ke.h, {
                          className: "JoinLobbyButton",
                          showPress: !0,
                          onClick: () => {
                            mP(kP.target)
                          },
                          children: (0, le.jsxs)("span", {
                            className: "JoinLobbyButtonLabels",
                            children: [(0, le.jsx)("span", {
                              children: kP.label
                            }), null !== kP.reserveLabel && (0, le.jsx)("span", {
                              className: "JoinLobbyButtonLabelReserve",
                              "aria-hidden": "true",
                              children: kP.reserveLabel
                            })]
                          })
                        })]
                      })]
                    }), (0, le.jsxs)("section", {
                      className: de()("LobbyCollection RecentLobbyCollection", {
                        LobbyCollectionHidden: !EP
                      }),
                      children: [(0, le.jsx)("div", {
                        className: "LobbyCollectionHeader RecentLobbyCollectionHeader",
                        children: (0, le.jsxs)("div", {
                          className: "LobbyCollectionTitle",
                          children: [(0, le.jsx)(qe.c, {
                            name: "clock-rotate-left"
                          }), EP && (0, le.jsx)("h2", {
                            className: "VisuallyHidden",
                            children: Le("homePage:recentlyPlayedLobbies")
                          })]
                        })
                      }), (0, le.jsx)(bM.e, {
                        lobbyGroups: [qM, zM],
                        onLobbyClick: ee => {
                          mP(ee)
                        },
                        keyPrefix: BM.gameNameWithVariation
                      })]
                    })]
                  })]
                })]
              }), null !== UP && (0, le.jsx)(ye, {
                eventName: UP,
                children: !1
              }), !1]
            }), ZP && (0, le.jsx)("div", {
              className: "GameInformationBottom",
              children: (0, le.jsxs)("section", {
                className: "LobbyCollection",
                children: [(0, le.jsxs)("div", {
                  className: de()("LobbyCollectionHeader", {
                    SandboxWorldsLobbyCollectionHeader: !0 === TM.showWorldsInsteadOfCustomLobbies
                  }),
                  children: [!0 === TM.showWorldsInsteadOfCustomLobbies && (0, le.jsxs)("h2", {
                    className: "LobbyCollectionTitle",
                    children: [(0, le.jsx)(qe.c, {
                      name: "planet-ringed",
                      kit: "duotone"
                    }), (0, le.jsxs)("div", {
                      className: "LobbyCollectionTitleText",
                      children: [(0, le.jsx)("div", {
                        className: "LobbyCollectionTitleTextBackground"
                      }), Le("game:worlds")]
                    })]
                  }), !1 === TM.showWorldsInsteadOfCustomLobbies && (0, le.jsxs)("h2", {
                    className: "LobbyCollectionTitle",
                    children: [(0, le.jsx)(qe.c, {
                      name: "joystick"
                    }), (0, le.jsxs)("div", {
                      className: "LobbyCollectionTitleText",
                      children: [(0, le.jsx)("div", {
                        className: "LobbyCollectionTitleTextBackground"
                      }), Le("homePage:customLobbies")]
                    })]
                  }), (0, le.jsx)(ke.S, {
                    onClick: () => {
                      MP("explore")
                    },
                    active: "explore" === eP,
                    children: Le("general:explore")
                  }), (0, le.jsx)(ke.S, {
                    onClick: () => {
                      MP("favourite")
                    },
                    active: "favourite" === eP,
                    children: Le("homePage:favouriteLobbies")
                  }), (0, le.jsx)(ke.S, {
                    onClick: () => {
                      MP("owned")
                    },
                    active: "owned" === eP,
                    children: Le("homePage:ownedLobbies")
                  })]
                }), (0, le.jsxs)("div", {
                  className: "CustomLobbyList",
                  children: [(0, le.jsxs)("div", {
                    className: "CustomLobbyListInner",
                    children: [(0, le.jsx)(uM.c, {
                      label: "Create",
                      onClick: () => {
                        MM.NotificationProvider.showCustomPopup({
                          body: ee => (0, le.jsx)(PM.CreateCustomLobby, {
                            gameNameWithVariation: BM.gameNameWithVariation,
                            close: ee
                          }),
                          middleScreenPopupClassName: "CreateCustomLobbyPopup"
                        })
                      }
                    }), !0 === pM && (0, le.jsx)(uM.j, {}), !1 === pM && (0, le.jsx)(IM, {
                      customLobbies: jM,
                      favouriteLobbies: hM,
                      toggleLikeLobby: OP,
                      showReport: ze.featureFlags.useSocialFeatures && "owned" !== eP
                    })]
                  }), SP]
                })]
              })
            })]
          }), !ZP && SP]
        })
      })
    }

    function WM(ee) {
      let {
        variation: Me,
        isSelected: Pe,
        children: Be
      } = ee;
      const Fe = KM.d[Me],
        Ue = (0, Ee.m)(Me, (0, Ee.p)(Fe)),
        Ke = (0, fe.f)(Ue),
        ke = (0, Ne.g)([(0, Ee.j)(Me, (0, Ee.d)(Fe))]);
      return (0, le.jsxs)(he.LinkPreserveSearch, {
        to: (0, Ce.x)(Me),
        replace: !0,
        className: de()("GameInformationVariation", Qe.h, {
          SelectedGameInformationVariation: Pe
        }),
        onClick: ee => {
          if (!(0, eM.d)(ee)) return;
          const Pe = (0, ue.i)(Me);
          ge.k.setItem(Pe, Me)
        },
        onMouseEnter: ke.start,
        onMouseLeave: ke.cancel,
        onFocus: ke.start,
        onBlur: ke.cancel,
        style: (0, Qe.f)(Ke),
        children: [(0, le.jsx)(Qe.d, {
          image: Ke
        }), Be]
      })
    }
  },
  7680: (ee, Me, Pe) => {
    Pe.d(Me, {
      e: () => ue
    });
    var Be = Pe(59),
      fe = Pe(1702),
      Ee = Pe(1754),
      Ne = Pe(4956),
      Qe = Pe(1272),
      Fe = Pe(1576),
      ge = Pe(1617),
      Ue = Pe(1585),
      Ke = Pe(1251),
      ke = Pe.n(Ke),
      ie = Pe(7674),
      de = Pe(1456);

    function me(ee) {
      let {
        info: Me,
        className: Pe
      } = ee;
      const {
        statusText: Be,
        rowText: fe
      } = (0, ie.g)();
      return (0, de.jsxs)("div", {
        className: ke()("GameApprovalInfoDetails", Pe),
        children: [(0, de.jsxs)("div", {
          className: ke()("GameApprovalInfoSummary", Me.overallPassed ? "Passed" : "Failed"),
          children: [(0, de.jsx)(Ue.c, {
            name: Me.overallPassed ? "circle-check" : "circle-xmark"
          }), (0, de.jsx)("span", {
            children: Be(Me.status)
          })]
        }), Me.rows.length > 0 && (0, de.jsx)("div", {
          className: "GameApprovalInfoRows",
          children: Me.rows.map((ee => {
            const {
              label: Me,
              value: Pe
            } = fe(ee);
            return (0, de.jsxs)("div", {
              className: ke()("GameApprovalInfoRow", ee.passed ? "Passed" : "Failed"),
              children: [(0, de.jsx)(Ue.c, {
                name: ee.passed ? "check" : "xmark"
              }), (0, de.jsxs)("div", {
                className: "GameApprovalInfoRowText",
                children: [(0, de.jsx)("div", {
                  className: "GameApprovalInfoRowLabel",
                  children: Me
                }), null !== Pe && (0, de.jsx)("div", {
                  className: "GameApprovalInfoRowValue",
                  children: Pe
                })]
              })]
            }, ee.kind)
          }))
        })]
      })
    }
    var Oe = Pe(1355),
      Re = Pe(1605);

    function ue(ee) {
      Re.NotificationProvider.showCustomPopup({
        body: () => (0, de.jsx)(Ze, {
          ...ee
        }),
        middleScreenPopupClassName: "ApprovalInfoPopup",
        onClose: () => {},
        unlockPointerKey: "approvalInfoPopup"
      })
    }

    function Ze(ee) {
      let {
        schematicId: Me,
        canOverride: Pe,
        onApprovalChanged: Ke
      } = ee;
      const {
        t: ke
      } = (0, Oe.A)(), {
        userContext: ie
      } = (0, Qe.c)(), Re = (0, Ne.b)(), [ue, Ze] = (0, Be.useState)(null), [Se, re] = (0, Be.useState)(null), [Ie, De] = (0, Be.useState)(!1), be = (0, Be.useCallback)((() => {
        re(null), Ee.e.getGameApprovalInfo(ie, Me).then((ee => {
          Re.current && Ze(ee)
        })).catch((ee => {
          console.error("Failed to get game approval info", ee), Re.current && re(ke("studio:approvalLoadFailed"))
        }))
      }), [ie, Me, Re, ke]);
      (0, Be.useEffect)((() => {
        be()
      }), [be]);
      const ve = ee => {
        Ie || (De(!0), Ee.e.setGameApproval(ie, Me, ee).then((() => {
          null === Ke || void 0 === Ke || Ke(), Re.current && be()
        })).catch((ee => {
          console.error("Failed to set game approval", ee)
        })).finally((() => {
          Re.current && De(!1)
        })))
      };
      return (0, de.jsxs)("div", {
        className: "ApprovalInfoPopupBody",
        children: [(0, de.jsx)("h1", {
          className: "ApprovalInfoPopupTitle",
          children: ke("studio:approvalTitle")
        }), !ue && !Se && (0, de.jsx)("div", {
          className: "ApprovalInfoPopupLoader",
          children: (0, de.jsx)(Fe.d, {})
        }), Se && (0, de.jsx)("div", {
          className: "ApprovalInfoPopupError",
          children: Se
        }), ue && (0, de.jsxs)(de.Fragment, {
          children: [(0, de.jsx)(me, {
            info: ue
          }), Pe && (0, de.jsxs)("div", {
            className: "ApprovalInfoPopupActions",
            children: [!0 !== ue.manualOverride && (0, de.jsx)(ge.g, {
              tooltipInner: (0, de.jsx)("div", {
                children: ke("studio:approvalApproveTooltip")
              }),
              children: (0, de.jsxs)(fe.o, {
                className: "ApprovalInfoPopupActionButton",
                onClick: () => {
                  ve(!0)
                },
                disabled: Ie,
                children: [(0, de.jsx)(Ue.c, {
                  name: "check"
                }), " ", ke("studio:approvalApprove")]
              })
            }), !1 !== ue.manualOverride && (0, de.jsx)(ge.g, {
              tooltipInner: (0, de.jsx)("div", {
                children: ke("studio:approvalDenyTooltip")
              }),
              children: (0, de.jsxs)(fe.K, {
                className: "ApprovalInfoPopupActionButton",
                onClick: () => {
                  ve(!1)
                },
                disabled: Ie,
                children: [(0, de.jsx)(Ue.c, {
                  name: "xmark"
                }), " ", ke("studio:approvalDeny")]
              })
            }), null !== ue.manualOverride && (0, de.jsx)(ge.g, {
              tooltipInner: (0, de.jsx)("div", {
                children: ke("studio:approvalClearOverrideTooltip")
              }),
              children: (0, de.jsxs)(fe.h, {
                className: "ApprovalInfoPopupActionButton",
                onClick: () => {
                  ve(null)
                },
                disabled: Ie,
                children: [(0, de.jsx)(Ue.c, {
                  name: "arrows-rotate"
                }), " ", ke("studio:approvalClearOverride")]
              })
            })]
          })]
        })]
      })
    }
  },
  7674: (ee, Me, Pe) => {
    Pe.d(Me, {
      e: () => Qe,
      g: () => Ne
    });
    var Be = Pe(349),
      fe = Pe(1355);
    const Ee = {
      manuallyApproved: "studio:approvalStatusManuallyApproved",
      manuallyAndAutoApproved: "studio:approvalStatusManuallyAndAutoApproved",
      manuallyDenied: "studio:approvalStatusManuallyDenied",
      autoApproved: "studio:approvalStatusAutoApproved",
      notApproved: "studio:approvalStatusNotApproved",
      notIndexed: "studio:approvalStatusNotIndexed"
    };

    function Ne() {
      const {
        t: ee,
        selectedLanguage: Me
      } = (0, fe.A)();
      return {
        statusText: Me => ee(Ee[Me]),
        rowText: Pe => {
          const Ee = (ee, Pe) => (0, Be.bb)((0, fe.j)(Me.code, ee), 0, Pe),
            Ne = (Me, Pe) => null === Pe ? Me : ee("studio:approvalWithMinDays", {
              value: Me,
              days: Pe
            });
          switch (Pe.kind) {
            case "ownerAccountAge": {
              const Me = Pe.ownerIsLoggedIn ? "studio:approvalAccountAgeLoggedIn" : "studio:approvalAccountAgeNotLoggedIn";
              return {
                label: ee("studio:approvalAccountAgeLabel"),
                value: Ne(ee(Me, {
                  age: Ee(Me, Pe.accountAgeMs)
                }), Pe.minAccountAgeDays)
              }
            }
            case "sinceUnbannedOrUnmuted":
              return {
                label: ee("studio:approvalSinceUnbannedLabel"), value: Ne(Ee("studio:approvalSinceUnbannedLabel", Pe.sinceMs), Pe.minDays)
              };
            case "reportHold": {
              const {
                detail: Me
              } = Pe;
              if (null === Me) return {
                label: ee("studio:approvalUnderInvestigation"),
                value: null
              };
              const Be = Me.weightedReporters.toFixed(1),
                fe = Me.threshold.toFixed(1),
                Ne = ee("studio:approvalReportHoldLabel", {
                  hours: Me.windowHours
                });
              if (null === Me.heldUntil) return {
                label: Ne,
                value: ee("studio:approvalReportHoldValue", {
                  weightedReporters: Be,
                  threshold: fe
                })
              };
              const Qe = "studio:approvalReportHoldValueHeld";
              return {
                label: Ne,
                value: ee(Qe, {
                  weightedReporters: Be,
                  threshold: fe,
                  time: Ee(Qe, Me.heldUntil - Date.now())
                })
              }
            }
          }
        }
      }
    }

    function Qe(ee) {
      return null === ee.manualOverride && ee.rows.some((ee => "reportHold" === ee.kind && !ee.passed))
    }
  },
  36210: (ee, Me, Pe) => {
    Pe.d(Me, {
      b: () => Ee
    });
    var Be = Pe(59),
      fe = Pe(4887);

    function Ee() {
      const [ee, Me] = (0, Be.useState)(!1);
      return (0, Be.useLayoutEffect)((() => {
        let ee = !0;
        return (0, fe.e)().then((() => {
          ee && Me(!0)
        })), () => {
          ee = !1
        }
      }), []), ee
    }
  },
  10396: (ee, Me, Pe) => {
    Pe.d(Me, {
      e: () => Oe,
      f: () => Re
    });
    var Be = Pe(177),
      fe = Pe(219),
      Ee = Pe(1211),
      Ne = Pe(1223),
      Qe = Pe(1394),
      Fe = Pe(2269),
      ge = Pe(3443),
      Ue = Pe(1754),
      Ke = Pe(1605),
      ke = Pe(1276),
      ie = Pe(10404),
      de = Pe(1769),
      me = Pe(1799);

    function Oe(ee, Me) {
      const Pe = !0 === Me.debugResult.gameRefused,
        Ee = Pe || Me.code === Be.m.REQUEST_TO_MATCHMAKING ? (0, ie.j)(Me.message) : null;
      if (null !== Ee) return re(ee, ee((0, ie.p)(Ee)), ee(ie.m[Ee])), !0;
      if (Pe) return async function(ee) {
        const {
          gameNameWithVariation: Me,
          lobbyName: Pe,
          shownLobbyName: Be
        } = Fe.gameBridge.latest("connectedGame"), fe = "classic" === Me && (0, Qe.A)(Pe) ? Be : await (0, ge.c)(ee, Me, Pe);
        return "" !== fe ? ee("general:cantJoinGame", {
          game: fe
        }) : ee("general:cantJoinThisGame")
      }(ee).then((Pe => {
        re(ee, Pe, Me.message)
      })), !0;
      const {
        joinFailure: Ne
      } = Me.debugResult, Ue = "refused" === (null === Ne || void 0 === Ne ? void 0 : Ne.at) ? Ne.code : null;
      return Ue === fe.c.schematicNotPublished.code ? (async function(ee, Me) {
        const Pe = ue(),
          Be = await Se(Pe);
        if (null === Be || Be.gamePublished) return void re(ee, ee("general:cantJoinThisGame"), Me);
        await Ze(ee, "rocket-launch", ee("studio:gameNotPublishedTitle", {
          game: Be.name
        }), ee("studio:publishInStudio"), Pe)
      }(ee, Me.message), !0) : (Ue === fe.c.schematicBanned.code || Ue === fe.c.customGameTakenDown.code) && (Se(ue()).then((Me => {
        Re(ee, Me)
      })), !0)
    }

    function Re(ee, Me) {
      !0 !== (null === Me || void 0 === Me ? void 0 : Me.takenDown) ? re(ee, ee("general:cantJoinThisGame"), fe.c.customGameTakenDown.text) : Ze(ee, "lock", ee("studio:gameTakenDownTitle", {
        game: Me.name
      }), ee("studio:viewInStudio"), Me.schematicId)
    }

    function ue() {
      return (0, Ee.s)(Fe.gameBridge.latest("connectedGame").gameNameWithVariation)
    }
    async function Ze(ee, Me, Pe, Be, fe) {
      !0 === await Ke.NotificationProvider.showPromptPopup({
        icon: Me,
        title: Pe,
        confirmText: Be,
        cancelText: ee("general:cancel")
      }).getResult() && (0, de.navigatePreserveSearch)((0, me.x)((0, Ne.d)(fe), "manage"))
    }
    async function Se(ee) {
      try {
        return await Ue.e.getGame(await ke.userContextManager.getCurrentUserContext(), ee, !0)
      } catch (Me) {
        return (0, Ue.g)(Me) || console.error(`Failed to get game ${ee}`, Me), null
      }
    }

    function re(ee, Me, Pe) {
      Ke.NotificationProvider.showPromptPopup({
        icon: "lock",
        title: Me,
        subtitle: Pe,
        confirmText: ee("general:ok"),
        cancelText: ""
      })
    }
  },
  10431: (ee, Me, Pe) => {
    Pe.d(Me, {
      e: () => Ne
    });
    var Be = Pe(1564),
      fe = Pe(1394),
      Ee = Pe(666);

    function Ne(ee) {
      return ee = function(ee, Me) {
        var Pe;
        const Be = new URLSearchParams(Me),
          fe = Be.get("lobby"),
          Ee = Be.get("vm"),
          Ne = null !== (Pe = fe) && void 0 !== Pe ? Pe : ee.lobbyName,
          Qe = null !== Ee && void 0 !== Ee ? Ee : ee.directJoinVmUrl;
        if (Ne === ee.lobbyName && Qe === ee.directJoinVmUrl) return ee;
        return {
          ...ee,
          lobbyName: Ne,
          directJoinVmUrl: Qe
        }
      }(ee, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ""), ee = function(ee) {
        if ((0, Ee.M)(ee.directJoinVmUrl)) return ee;
        const Me = (0, fe.Q)(ee.directJoinVmUrl);
        null === Me && (ee.directJoinVmUrl = void 0);
        return ee
      }(ee = function(ee) {
        if ((0, Ee.M)(ee.gameNameWithVariation)) return ee;
        return ee.gameNameWithVariation = (0, Be.k)(ee.gameNameWithVariation), ee
      }(ee))
    }
  },
  10404: (ee, Me, Pe) => {
    Pe.d(Me, {
      c: () => Ee,
      g: () => Ne,
      j: () => Qe,
      m: () => ge,
      p: () => Fe
    });
    var Be = Pe(219),
      fe = Pe(5607);

    function Ee(ee) {
      return Ne(ee) === Be.c.gameOrPluginOnPlayerAuthRejected.code
    }

    function Ne(ee) {
      return "object" === typeof ee && null !== ee ? ee.code : void 0
    }

    function Qe(ee) {
      var Me;
      return null !== (Me = Object.keys(fe.d).find((Me => fe.d[Me] === ee))) && void 0 !== Me ? Me : null
    }

    function Fe(ee) {
      return "notWhitelisted" === ee ? "customLobby:cantJoinNotWhitelistedTitle" : "customLobby:cantJoinWorld"
    }
    const ge = {
      private: "customLobby:cantJoinPrivate",
      notWhitelisted: "customLobby:cantJoinNotWhitelisted",
      banned: "customLobby:cantJoinBanned",
      adminLocked: "customLobby:cantJoinAdminLocked"
    }
  },
  38809: (ee, Me, Pe) => {
    Pe.d(Me, {
      e: () => fe,
      f: () => Be
    });
    const Be = "skyblockSkills",
      fe = "skills_test_gym"
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);