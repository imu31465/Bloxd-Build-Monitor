export const id = 149;
export const ids = [149, 758];
export const modules = {
  39862: (PP, JP, RP) => {
    RP.r(JP), RP.d(JP, {
      default: () => qJ
    });
    var AP = RP(445),
      fP = RP(4639),
      sP = RP(4610),
      SP = RP(4658),
      GP = RP(5716),
      lP = RP(1442),
      wP = RP(36),
      IP = RP(2160),
      gP = RP(1673),
      jP = RP(1784),
      vP = RP(1337),
      yP = RP.n(vP),
      zP = RP(2078),
      pP = RP(71),
      xP = RP(93),
      LP = RP(3812),
      HP = RP(134),
      ZP = RP(1968),
      nP = RP(1357),
      DP = RP(5576),
      TP = RP(6210),
      hP = RP(4194),
      aP = RP(2359),
      YP = RP(5692),
      iP = RP(2174),
      WP = RP(1843),
      mP = RP(4468),
      OP = RP(3670),
      rP = RP(1797),
      XP = RP(4418),
      oP = RP(4538),
      NP = RP(1536);
    const cP = 15e3,
      FP = 2500;

    function kP(PP) {
      var JP;
      let {
        eventName: RP,
        children: AP
      } = PP;
      const {
        t: fP
      } = (0, lP.A)(), sP = iP.i[RP], [SP, GP] = (0, pP.useState)((() => Date.now() >= sP.endsAt.getTime())), [wP, IP] = (0, pP.useState)("overall"), gP = function(PP, JP) {
        const {
          userContext: RP,
          isUserContextUpdating: AP
        } = (0, nP.e)(), fP = `${PP}:${JP}`, [sP, SP] = (0, pP.useState)({
          requestKey: fP,
          leaderboard: {
            status: "loading"
          }
        });
        return (0, pP.useEffect)((() => {
          if (AP) return;
          let sP, GP = !1;
          const lP = async () => {
            if ("visible" === document.visibilityState) try {
              const AP = await WP.e.getGameEventLeaderboard(RP, {
                event: PP,
                scope: JP
              });
              GP || SP({
                requestKey: fP,
                leaderboard: {
                  status: "loaded",
                  leaderboard: AP
                }
              })
            } catch {
              GP || SP((PP => PP.requestKey === fP && "loaded" === PP.leaderboard.status ? PP : {
                requestKey: fP,
                leaderboard: {
                  status: "unavailable"
                }
              }))
            }
            GP || (sP = setTimeout(lP, cP))
          };
          return lP(), () => {
            GP = !0, clearTimeout(sP)
          }
        }), [PP, JP, fP, RP, AP]), sP.requestKey === fP ? sP.leaderboard : {
          status: "loading"
        }
      }(RP, wP), jP = function(PP) {
        const JP = (0, pP.useRef)(null),
          RP = (0, pP.useRef)(0),
          AP = (0, pP.useRef)(),
          [fP, sP] = (0, pP.useState)({});
        return (0, pP.useEffect)((() => {
          const fP = null === PP || void 0 === PP ? void 0 : PP.entries;
          if (!fP) return;
          const SP = new Map(fP.map((PP => [PP.player.name, PP.value]))),
            GP = JP.current;
          if (JP.current = SP, null === GP) return;
          const lP = {};
          for (const [PP, JP] of SP) {
            const AP = GP.get(PP);
            void 0 !== AP && JP > AP && (lP[PP] = {
              amount: JP - AP,
              key: RP.current++
            })
          }
          0 !== Object.keys(lP).length && (sP(lP), clearTimeout(AP.current), AP.current = setTimeout((() => {
            sP({})
          }), FP))
        }), [PP]), (0, pP.useEffect)((() => () => {
          clearTimeout(AP.current)
        }), []), fP
      }("loaded" === gP.status ? gP.leaderboard : null), vP = function(PP) {
        const [JP, RP] = (0, pP.useState)(null), AP = "loaded" === PP.status ? PP.leaderboard.goalProgress : void 0;
        return (0, pP.useEffect)((() => {
          AP && RP(AP)
        }), [AP]), JP
      }(gP), zP = OP.f[`profileEffect_${sP.prizePack}`], xP = zP ? null : (0, mP.d)(sP.prizePack);
      if (SP) return null;
      const LP = "loaded" === gP.status ? gP.leaderboard : null,
        HP = null !== (JP = null === LP || void 0 === LP ? void 0 : LP.entries) && void 0 !== JP ? JP : null,
        ZP = null !== LP && void 0 !== LP && LP.own && null !== HP && !HP.some((PP => PP.isOwn)) ? LP.own : null;
      return (0, NP.jsx)("section", {
        className: "GameEventPanel AnimFadeIn",
        children: (0, NP.jsxs)("div", {
          className: "GameEventPanelCard",
          children: [(0, NP.jsxs)("div", {
            className: "GameEventPanelInfo",
            children: [(0, NP.jsxs)("div", {
              className: "GameEventPanelStatus",
              children: [(0, NP.jsxs)("span", {
                className: "GameEventPanelLive",
                children: [(0, NP.jsx)("span", {
                  className: "GameEventPanelLiveDot"
                }), fP("gameEvents:live")]
              }), (0, NP.jsxs)("span", {
                className: "GameEventPanelEndsIn",
                children: [fP("gameEvents:endsIn"), (0, NP.jsx)(hP.c, {
                  toTime: sP.endsAt,
                  onReachEndOfCountdown: () => {
                    GP(!0)
                  }
                })]
              })]
            }), (0, NP.jsx)("h2", {
              className: "GameEventPanelTitle",
              children: fP(sP.titleKey)
            }), (0, NP.jsxs)("div", {
              className: "GameEventPanelPrize",
              children: [(0, NP.jsxs)("div", {
                className: "GameEventPanelPrizeSummary",
                children: [(zP || xP) && (0, NP.jsxs)("div", {
                  className: "GameEventPanelPrizePreview",
                  children: [zP && (0, NP.jsx)(zP, {}), xP && (0, NP.jsx)("img", {
                    className: "GameEventPanelPrizeImage",
                    src: xP,
                    alt: ""
                  })]
                }), (0, NP.jsxs)("div", {
                  className: "GameEventPanelPrizeText",
                  children: [(0, NP.jsx)("div", {
                    className: "GameEventPanelPrizeLabel",
                    children: fP("gameEvents:prize")
                  }), (0, NP.jsx)("div", {
                    className: "GameEventPanelPrizeName",
                    children: fP(sP.prizeNameKey)
                  })]
                })]
              }), (0, NP.jsx)(qP, {
                event: sP,
                progress: vP
              })]
            })]
          }), (0, NP.jsxs)("div", {
            className: "GameEventPanelLeaderboard",
            children: [(0, NP.jsxs)("div", {
              className: "GameEventPanelLeaderboardHeader",
              children: [(0, NP.jsx)("h3", {
                className: "GameEventPanelLeaderboardTitle",
                children: fP(sP.leaderboard.titleKey)
              }), (0, NP.jsx)(oP.b, {
                ariaLabel: fP("gameEvents:leaderboardScope"),
                options: iP.e.map((PP => ({
                  value: PP,
                  label: fP(`gameEvents:${PP}Scope`)
                }))),
                value: wP,
                onChange: IP
              })]
            }), "loading" === gP.status && (0, NP.jsx)("div", {
              className: "GameEventPanelLeaderboardLoader AnimFadeIn",
              children: (0, NP.jsx)(rP.b, {})
            }), ("unavailable" === gP.status || "loaded" === gP.status && null === HP) && (0, NP.jsx)("div", {
              className: "GameEventPanelLeaderboardMessage",
              children: fP("gameEvents:leaderboardUnavailable")
            }), null !== HP && 0 === HP.length && (0, NP.jsx)("div", {
              className: "GameEventPanelLeaderboardMessage",
              children: fP("friends" === wP ? "gameEvents:friendsLeaderboardEmpty" : "gameEvents:leaderboardEmpty")
            }), null !== HP && HP.length > 0 && (0, NP.jsx)("ol", {
              className: "GameEventPanelRows",
              children: HP.map((PP => {
                const JP = jP[PP.player.name];
                return (0, NP.jsxs)("li", {
                  className: yP()("GameEventPanelRow", {
                    GameEventPanelRowOwn: PP.isOwn,
                    GameEventPanelRowTop: PP.rank <= 3
                  }),
                  children: [(0, NP.jsxs)("span", {
                    className: "GameEventPanelRank",
                    children: ["#", PP.rank]
                  }), (0, NP.jsx)("div", {
                    className: "GameEventPanelPlayer",
                    children: (0, NP.jsx)(XP.f, {
                      playerSocialPreview: {
                        ...PP.player,
                        location: {
                          status: "offline"
                        }
                      },
                      showLocation: !1
                    })
                  }), void 0 !== JP && (0, NP.jsxs)("span", {
                    className: "GameEventPanelGain",
                    children: ["+", JP.amount.toLocaleString()]
                  }, JP.key), (0, NP.jsx)("span", {
                    className: "GameEventPanelScore",
                    children: PP.value.toLocaleString()
                  })]
                }, PP.player.name)
              }))
            }), ZP && (0, NP.jsxs)("div", {
              className: "GameEventPanelRow GameEventPanelRowOwn GameEventPanelOwnRow",
              children: [(0, NP.jsxs)("span", {
                className: "GameEventPanelRank",
                children: ["#", ZP.rank.toLocaleString()]
              }), (0, NP.jsx)("span", {
                className: "GameEventPanelPlayer",
                children: fP("gameEvents:yourPlace")
              }), (0, NP.jsx)("span", {
                className: "GameEventPanelScore",
                children: ZP.value.toLocaleString()
              })]
            })]
          }), AP]
        })
      })
    }

    function qP(PP) {
      let {
        event: JP,
        progress: RP
      } = PP;
      const {
        t: AP
      } = (0, lP.A)(), fP = null !== RP && JP.prizeGoals.some(((PP, JP) => RP[JP] >= PP.target));
      let sP = 1 === JP.prizeGoals.length ? "gameEvents:goalHeading" : "gameEvents:goalsHeading";
      return fP && (sP = "gameEvents:prizeEarned"), (0, NP.jsxs)("div", {
        className: "GameEventPanelGoals",
        children: [(0, NP.jsx)("div", {
          className: "GameEventPanelGoalsHeading",
          children: AP(sP)
        }), (0, NP.jsx)("div", {
          className: "GameEventPanelGoalRow",
          children: JP.prizeGoals.map(((PP, JP) => {
            const fP = null === RP ? null : Math.min(RP[JP], PP.target);
            return (0, NP.jsxs)(pP.Fragment, {
              children: [JP > 0 && (0, NP.jsx)("div", {
                className: "GameEventPanelGoalsOr",
                children: AP("gameEvents:goalsOr")
              }), (0, NP.jsxs)("div", {
                className: yP()("GameEventPanelGoal", {
                  GameEventPanelGoalDone: fP === PP.target
                }),
                children: [(0, NP.jsx)("span", {
                  className: "GameEventPanelGoalLabel",
                  children: AP(PP.labelKey)
                }), (0, NP.jsxs)("div", {
                  className: "GameEventPanelGoalBar",
                  children: [(0, NP.jsx)("div", {
                    className: "GameEventPanelGoalBarFill",
                    style: {
                      width: (null !== fP && void 0 !== fP ? fP : 0) / PP.target * 100 + "%"
                    }
                  }), null !== fP && (0, NP.jsxs)("span", {
                    className: "GameEventPanelGoalCount",
                    children: [fP.toLocaleString(), " / ", PP.target.toLocaleString()]
                  })]
                })]
              })]
            }, PP.board)
          }))
        })]
      })
    }
    var eP = RP(1895),
      dP = RP(1956),
      KP = RP(1330),
      BP = RP(1249),
      QP = RP(5686);

    function CP(PP) {
      let {
        gameNameWithVariation: JP
      } = PP;
      const RP = (0, eP.G)(JP),
        [AP, fP] = (0, pP.useState)(null);
      if ((0, pP.useEffect)((() => {
          if (!RP) return;
          let PP = !0;
          return (0, dP.g)(RP).then((JP => {
            PP && fP(JP)
          })).catch((PP => {
            console.error(`Failed to load the page copy for ${RP.name}`, PP)
          })), () => {
            PP = !1
          }
        }), [RP]), !RP || !AP || AP.name !== RP.name) return null;
      const sP = (0, dP.f)(AP),
        SP = new Set((0, KP.d)((0, BP.p)()).map((PP => (0, eP.x)(PP)))),
        GP = AP.similarGames.filter((PP => SP.has((0, eP.x)(PP))));
      return (0, NP.jsx)("div", {
        className: "GamePageContent",
        children: (0, NP.jsxs)("div", {
          className: "GamePageContentColumns",
          children: [(0, NP.jsxs)("section", {
            className: "GamePageContentSection",
            children: [(0, NP.jsx)("h2", {
              children: sP.whatIs
            }), AP.whatIs.map((PP => (0, NP.jsx)("p", {
              children: PP
            }, PP)))]
          }), (0, NP.jsxs)("section", {
            className: "GamePageContentSection",
            children: [(0, NP.jsx)("h2", {
              children: sP.howToPlay
            }), AP.howToPlay.map((PP => (0, NP.jsx)("p", {
              children: PP
            }, PP)))]
          }), (0, NP.jsxs)("section", {
            className: "GamePageContentSection",
            children: [(0, NP.jsx)("h2", {
              children: sP.features
            }), (0, NP.jsx)("ul", {
              children: AP.features.map((PP => (0, NP.jsx)("li", {
                children: PP
              }, PP)))
            })]
          }), (0, NP.jsxs)("aside", {
            className: "GamePageContentSection",
            children: [(0, NP.jsx)("h2", {
              children: sP.tips
            }), (0, NP.jsx)("ul", {
              children: AP.tips.map((PP => (0, NP.jsx)("li", {
                children: PP
              }, PP)))
            })]
          }), (0, NP.jsxs)("section", {
            className: "GamePageContentSection GamePageContentFaq",
            children: [(0, NP.jsx)("h2", {
              children: sP.faq
            }), AP.faq.map((PP => {
              let {
                question: JP,
                answer: RP
              } = PP;
              return (0, NP.jsxs)("div", {
                className: "GamePageContentFaqItem",
                children: [(0, NP.jsx)("h3", {
                  children: JP
                }), (0, NP.jsx)("p", {
                  children: RP
                })]
              }, JP)
            }))]
          }), GP.length > 0 && (0, NP.jsxs)("nav", {
            className: "GamePageContentSection GamePageContentSimilarGamesSection",
            children: [(0, NP.jsx)("h2", {
              children: sP.similarGames
            }), (0, NP.jsx)("ul", {
              className: "GamePageContentSimilarGames",
              children: GP.map((PP => (0, NP.jsx)("li", {
                children: (0, NP.jsx)(QP.e, {
                  source: {
                    type: "game",
                    gameNameWithVariation: PP
                  },
                  entrySource: "other",
                  gameWidth: "100%",
                  useLongRatio: !0
                })
              }, PP)))
            })]
          })]
        })
      })
    }
    var MP = RP(1706),
      UP = RP(115),
      tP = RP(1364),
      bP = RP(37194),
      VP = RP(2025),
      EP = RP(1871),
      uP = RP(1857),
      PJ = RP(1965),
      JJ = RP(1809),
      RJ = RP(1658),
      AJ = RP(39870),
      fJ = RP(792),
      sJ = RP(779),
      SJ = RP(457),
      GJ = RP(1316),
      lJ = RP(1890),
      wJ = RP(4233),
      IJ = RP(16),
      gJ = RP(4088),
      jJ = RP(143),
      vJ = RP(4070),
      yJ = RP(433),
      zJ = RP(8567),
      pJ = RP(2753);

    function xJ(PP) {
      let {
        preview: JP,
        isBroken: RP
      } = PP;
      const AP = null === JP ? null : (0, sP.d)(JP, "small"),
        SP = (0, fP.f)(null !== AP && void 0 !== AP ? AP : sP.o);
      return null === JP ? (0, NP.jsx)("div", {
        className: yP()("FeaturedGamesPopupSlotThumbnail FeaturedGamesPopupSlotThumbnailEmpty", {
          FeaturedGamesPopupSlotThumbnailBroken: RP
        }),
        children: (0, NP.jsx)(MP.b, {
          name: RP ? "triangle-exclamation" : "star"
        })
      }) : (0, NP.jsx)("div", {
        className: yP()("FeaturedGamesPopupSlotThumbnail", GP.j),
        style: (0, GP.f)(SP),
        role: "img",
        "aria-label": JP.name,
        children: (0, NP.jsx)(GP.e, {
          image: SP
        })
      })
    }

    function LJ(PP) {
      let {
        schematicId: JP,
        gameName: RP
      } = PP;
      const {
        userContext: fP
      } = (0, nP.e)(), sP = (0, pJ.d)(), [SP, GP] = (0, pP.useState)(null), [lP, wP] = (0, pP.useState)(null), [IP, gP] = (0, pP.useState)(!1), vP = (0, pP.useCallback)((() => {
        wP(null), WP.e.getFeaturedGames(fP).then((PP => {
          sP.current && GP(PP.slots)
        })).catch((PP => {
          console.error("Failed to get featured games", PP), sP.current && wP("Failed to load featured games")
        }))
      }), [fP, sP]);
      (0, pP.useEffect)((() => {
        vP()
      }), [vP]);
      const yP = (PP, JP) => {
        IP || (gP(!0), WP.e.setFeaturedGame(fP, PP, JP).then((() => {
          sP.current && vP()
        })).catch((PP => {
          console.error("Failed to set featured game", PP), sP.current && wP("Failed to update the featured slot")
        })).finally((() => {
          sP.current && gP(!1)
        })))
      };
      return (0, NP.jsxs)("div", {
        className: "FeaturedGamesPopupBody",
        children: [(0, NP.jsx)("h1", {
          className: "FeaturedGamesPopupTitle",
          children: "Featured Games"
        }), !SP && !lP && (0, NP.jsx)("div", {
          className: "FeaturedGamesPopupLoader",
          children: (0, NP.jsx)(rP.b, {})
        }), lP && (0, NP.jsx)("div", {
          className: "FeaturedGamesPopupError",
          children: lP
        }), SP && (0, NP.jsxs)(NP.Fragment, {
          children: [(0, NP.jsx)("div", {
            className: "FeaturedGamesPopupSlots",
            children: SP.map((PP => {
              const RP = PP.schematicId === JP,
                fP = null === PP.schematicId,
                {
                  categoryGroup: sP
                } = AP.V[PP.slotId];
              return (0, NP.jsxs)("div", {
                className: "FeaturedGamesPopupSlot",
                children: [(0, NP.jsx)(xJ, {
                  preview: PP.preview,
                  isBroken: !fP
                }), (0, NP.jsxs)("div", {
                  className: "FeaturedGamesPopupSlotText",
                  children: [(0, NP.jsxs)("div", {
                    className: "FeaturedGamesPopupSlotLabel",
                    children: [(0, AP.wb)(sP), " \xb7 position", " ", (0, AP.X)(PP.slotId, AP.Wb) + 1, " of", " ", (0, AP.Ub)(sP, AP.Wb)]
                  }), fP && (0, NP.jsx)("div", {
                    className: "FeaturedGamesPopupSlotEmpty",
                    children: "Empty"
                  }), !fP && null !== PP.preview && (0, NP.jsx)("div", {
                    className: "FeaturedGamesPopupSlotGame",
                    children: PP.preview.name
                  }), !fP && null === PP.preview && (0, NP.jsxs)("div", {
                    className: "FeaturedGamesPopupSlotMissing",
                    children: [(0, NP.jsx)(MP.b, {
                      name: "triangle-exclamation"
                    }), " Pinned game is no longer published"]
                  })]
                }), (0, NP.jsxs)("div", {
                  className: "FeaturedGamesPopupSlotActions",
                  children: [fP && (0, NP.jsxs)(jP.m, {
                    className: "FeaturedGamesPopupSlotButton",
                    onClick: () => {
                      yP(PP.slotId, JP)
                    },
                    disabled: IP,
                    children: [(0, NP.jsx)(MP.b, {
                      name: "star"
                    }), " Feature here"]
                  }), !fP && !RP && (0, NP.jsxs)(jP.O, {
                    className: "FeaturedGamesPopupSlotButton",
                    onClick: () => {
                      yP(PP.slotId, JP)
                    },
                    disabled: IP,
                    children: [(0, NP.jsx)(MP.b, {
                      name: "star"
                    }), " Replace"]
                  }), !fP && (0, NP.jsxs)(jP.J, {
                    className: "FeaturedGamesPopupSlotButton",
                    onClick: () => {
                      yP(PP.slotId, null)
                    },
                    disabled: IP,
                    children: [(0, NP.jsx)(MP.b, {
                      name: "xmark"
                    }), " Clear"]
                  })]
                })]
              }, PP.slotId)
            }))
          }), (0, NP.jsx)("p", {
            className: "FeaturedGamesPopupHint",
            children: "A game leaves its slot once it ranks higher on its own."
          })]
        })]
      })
    }
    var HJ = RP(6404),
      ZJ = RP(6235),
      nJ = RP(5610);
    const DJ = 8,
      TJ = 12;

    function hJ(PP) {
      let {
        customLobbies: JP,
        favouriteLobbies: RP,
        toggleLikeLobby: AP,
        showReport: fP
      } = PP;
      const [sP, SP] = (0, pP.useState)(DJ);
      return (0, pP.useEffect)((() => {
        if (sP >= JP.length) return;
        let PP = !0;
        return (0, nJ.g)().then((() => {
          PP && SP(sP + TJ)
        })), () => {
          PP = !1
        }
      }), [sP, JP.length]), (0, NP.jsx)(NP.Fragment, {
        children: JP.slice(0, sP).map((PP => (0, NP.jsx)(ZJ.c, {
          customLobby: PP,
          favouriteLobbies: RP,
          toggleLikeLobby: AP,
          showReport: fP
        }, PP.name)))
      })
    }
    var aJ = RP(6242),
      YJ = RP(6259),
      iJ = RP(6222),
      WJ = RP(5751),
      mJ = RP(6356),
      OJ = RP(11308);
    var rJ = RP(416);
    const XJ = {
      skyblock: [RP(39891).b]
    };
    var oJ = RP(766);
    const NJ = {
      listedVariations: null,
      backgroundImage: sP.o,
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

    function cJ(PP, JP) {
      const RP = jJ.i[PP.schematicId];
      return {
        listedVariations: [],
        backgroundImage: (0, sP.d)(PP, "large"),
        badges: [],
        category: PP.gameCategory,
        title: void 0 !== (null === RP || void 0 === RP ? void 0 : RP.title) ? JP(RP.title) : PP.name,
        variationTitle: null,
        description: void 0 !== (null === RP || void 0 === RP ? void 0 : RP.description) ? JP(RP.description) : PP.description,
        ownerSocialPreviewWithoutLocation: "owner" in PP ? PP.owner : null,
        ccu: PP.ccu,
        favourites: PP.favourites,
        isFavourite: null,
        useRejoinLastLobbyButton: "persistWorld" in PP ? PP.persistWorld : null,
        showWorldsInsteadOfCustomLobbies: !1,
        canCreateCustomLobbies: !0,
        countdownInformation: null
      }
    }

    function FJ(PP) {
      var JP, RP, AP;
      return null !== (JP = null !== (RP = (0, rJ.k)() ? function(PP) {
        for (const [JP, RP] of Object.entries(XJ)) {
          const AP = [JP, ...RP.map((PP => (0, SJ.dc)(JP, PP)))];
          if (AP.includes(PP)) return AP
        }
        return null
      }(PP) : null) && void 0 !== RP ? RP : null === (AP = jJ.e[PP]) || void 0 === AP ? void 0 : AP.listedVariations) && void 0 !== JP ? JP : null
    }
    const kJ = (0, vJ.d)() ? (0, pP.lazy)((() => Promise.all([RP.e(284), RP.e(346), RP.e(283), RP.e(291), RP.e(257)]).then((() => RP(55252))))) : null;

    function qJ() {
      const {
        gameNameWithVariation: PP
      } = (0, EP.A)();
      if ((0, pP.useEffect)(WJ.r, []), PP && (0, fJ.o)(PP)) return (0, NP.jsx)(eJ, {
        urlId: PP
      }, PP);
      const JP = PP && (0, sJ.o)(PP) ? PP : "firstParty";
      return (0, NP.jsx)(KJ, {}, JP)
    }

    function eJ(PP) {
      let {
        urlId: JP
      } = PP;
      const {
        t: RP
      } = (0, lP.A)(), {
        userContext: AP,
        isUserContextUpdating: fP
      } = (0, nP.e)(), sP = (0, pP.useMemo)((() => (0, VP.h)(JP)), [JP]);
      (0, pP.useMemo)((() => {
        if (null === sP) return;
        const PP = tP.userContextManager.peekCurrentUserContext();
        (null !== PP ? WP.e.getGame(PP, sP.schematicId) : tP.userContextManager.getCurrentUserContext().then((PP => WP.e.getGame(PP, sP.schematicId)))).catch((PP => {
          null === (0, WP.i)(PP) && console.error(`Failed to get the custom game ${sP.schematicId}`, PP), (0, VP.g)(JP)
        }))
      }), [sP, JP]);
      const [SP, GP] = (0, pP.useState)(null), wP = (0, bP.b)();
      (0, pP.useEffect)((() => {
        if (null !== sP || fP) return;
        let PP = !0;
        return WP.e.getGameByUrlId(AP, JP).then((AP => {
          PP && (AP.takenDown ? dJ(RP, AP) : GP({
            urlId: JP,
            game: AP
          }))
        })).catch((AP => {
          const fP = null !== (0, WP.i)(AP);
          fP || console.error(`Failed to find the custom game with urlId ${JP}`, AP), PP && (fP ? dJ(RP, null) : (0, uP.navigateToHomePage)())
        })), () => {
          PP = !1
        }
      }), [JP, sP, fP, AP, RP]);
      const IP = null !== sP && void 0 !== sP ? sP : (null === SP || void 0 === SP ? void 0 : SP.urlId) === JP ? SP.game : null;
      return null === IP ? (0, NP.jsx)(rP.b, {}) : wP ? (0, NP.jsx)(KJ, {
        gameNameWithVariation: (0, sJ.z)(IP.schematicId),
        knownCustomGame: IP
      }, IP.schematicId) : null
    }

    function dJ(PP, JP) {
      (0, uP.navigateToHomePage)(), (0, OJ.g)(PP, JP)
    }

    function KJ(PP) {
      var JP, RP, SP, vP, iP, mP, OP, rP;
      let {
        gameNameWithVariation: oP,
        knownCustomGame: cP = null
      } = PP;
      const {
        t: FP
      } = (0, lP.A)();
      (0, gJ.h)();
      const qP = (0, gJ.l)(),
        {
          userContext: dP,
          isUserContextUpdating: KP
        } = (0, nP.e)(),
        BP = (0, iJ.g)(),
        QP = (0, uP.useNavigatePreserveSearch)(),
        tP = (0, EP.A)(),
        bP = (0, pP.useMemo)((() => oP ? {
          gameNameWithVariation: oP
        } : tP), [oP, tP]),
        VP = (0, wJ.k)(bP),
        JJ = (0, pP.useMemo)((() => {
          const PP = function(PP) {
            var JP, RP;
            const AP = FJ(PP);
            if (!AP || 0 === AP.length || AP.includes(PP)) return PP;
            const fP = wP.h.getItem((0, LP.k)(PP));
            if (fP && AP.includes(fP)) return fP;
            return null !== (JP = null === (RP = jJ.e[PP]) || void 0 === RP ? void 0 : RP.defaultListedVariation) && void 0 !== JP ? JP : AP[0]
          }(VP.gameNameWithVariation);
          return PP === VP.gameNameWithVariation ? VP : {
            ...VP,
            gameNameWithVariation: PP
          }
        }), [VP]);
      (0, pP.useEffect)((() => {
        const PP = VP.gameNameWithVariation;
        JJ.gameNameWithVariation !== PP && PP !== (0, SJ.ec)(PP) && QP((0, eP.B)(JJ.gameNameWithVariation), {
          replace: !0
        })
      }), [JJ.gameNameWithVariation, VP.gameNameWithVariation, QP]);
      const [fJ, vJ] = (0, pP.useState)(""), pJ = pP.useRef(null), [xJ, nJ] = (0, pP.useState)(), DJ = (0, sJ.o)(JJ.gameNameWithVariation), TJ = (0, pP.useMemo)((() => DJ ? null : function(PP, JP, RP) {
        var AP, fP;
        const SP = jJ.e[PP];
        return (0, oJ.J)(SP) ? null : {
          listedVariations: FJ(PP),
          backgroundImage: (0, sP.h)(PP, (0, sP.b)(SP)),
          badges: (0, IP.filterBadges)(SP.badges),
          category: SP.type,
          title: RP(SP.title),
          variationTitle: SP.variationTitle ? RP(SP.variationTitle) : null,
          description: RP(SP.description),
          ownerSocialPreviewWithoutLocation: null,
          ccu: null !== JP ? null !== (AP = JP[PP]) && void 0 !== AP ? AP : 0 : null,
          favourites: null,
          isFavourite: null,
          useRejoinLastLobbyButton: SP.useRejoinLastLobbyButton,
          showWorldsInsteadOfCustomLobbies: SP.showWorldsInsteadOfCustomLobbies,
          canCreateCustomLobbies: null === (fP = SP.canCreateCustomLobbies) || void 0 === fP || fP,
          countdownInformation: (0, LP.h)(PP)
        }
      }(JJ.gameNameWithVariation, qP, FP)), [DJ, JJ.gameNameWithVariation, qP, FP]), [WJ, OJ] = (0, pP.useState)(!1), [rJ, XJ] = (0, pP.useState)(null), [qJ, eJ] = (0, pP.useState)((() => cP ? cJ(cP, FP) : NJ)), KJ = null !== TJ && void 0 !== TJ ? TJ : qJ, [QJ] = (0, pP.useState)(KJ === NJ), CJ = (0, fP.f)(KJ.backgroundImage, {
        keepPrevious: !0,
        decode: !0
      }), {
        recentlyPlayedPublicLobbies: MJ,
        recentlyPlayedCustomLobbies: UJ
      } = (0, pP.useMemo)((() => function(PP, JP, RP, AP) {
        var fP;
        const sP = PP => {
            const RP = (0, sJ.u)(PP),
              AP = JP.find((JP => "custom" === JP.type ? JP.schematicId === RP : JP.gameNameWithVariation === PP));
            return AP ? [...AP.recentLobbies] : []
          },
          SP = (0, IP.getRecentGameNameWithVariationLobbiesKey)(PP),
          GP = null !== (fP = wP.h.getItem(SP)) && void 0 !== fP ? fP : [],
          lP = [...sP(PP), ...GP],
          gP = [];
        for (const wP of lP)(0, yJ.O)(wP) && !gP.includes(wP) && gP.push(wP);
        let jP = lP;
        if (RP) {
          const PP = sP("classic_worlds"),
            JP = lP.filter((JP => !PP.includes(JP)));
          jP = [...PP, ...JP]
        }
        const vP = [],
          yP = !1 === AP ? [] : jP;
        for (const wP of yP)(0, yJ.O)(wP) || vP.includes(wP) || vP.push(wP);
        return {
          recentlyPlayedPublicLobbies: gP,
          recentlyPlayedCustomLobbies: vP
        }
      }(JJ.gameNameWithVariation, BP, KJ.showWorldsInsteadOfCustomLobbies, KJ.canCreateCustomLobbies)), [JJ.gameNameWithVariation, BP, KJ.showWorldsInsteadOfCustomLobbies, KJ.canCreateCustomLobbies]), [tJ, bJ] = (0, pP.useState)(!0), [VJ, EJ] = (0, pP.useState)([]), [uJ, PR] = (0, pP.useState)(null), [JR, RR] = (0, pP.useState)("explore"), AR = (0, pP.useRef)(!1), fR = (0, pP.useCallback)((PP => {
        (0, xP.unstable_batchedUpdates)((() => {
          nJ(PP), eJ((JP => ({
            ...cJ(PP, FP),
            isFavourite: JP.isFavourite
          })))
        }))
      }), [FP]);
      (0, pP.useEffect)((() => {
        null === IJ.e.get("gameEntrySource") && (0, IJ.m)("gameInformationPageDirect")
      }), []);
      const sR = (0, pP.useRef)(null);
      (0, pP.useEffect)((() => {
        const PP = PP => {
            sR.current = PP.target instanceof Element ? PP.target.closest("a, button") : null
          },
          JP = PP => {
            "Tab" === PP.key && (sR.current = null)
          };
        return document.addEventListener("pointerdown", PP, !0), document.addEventListener("keydown", JP, !0), () => {
          document.removeEventListener("pointerdown", PP, !0), document.removeEventListener("keydown", JP, !0)
        }
      }), []), (0, DP.e)("Enter", (PP => {
        const JP = PP.target instanceof Element ? PP.target : null;
        if (PP.defaultPrevented || null !== JP && void 0 !== JP && JP.closest("input, textarea, select")) return;
        const RP = null === JP || void 0 === JP ? void 0 : JP.closest("a, button");
        RP && RP !== sR.current || (PP.preventDefault(), pR())
      })), (0, TP.e)(uP.navigateToHomePage);
      const SR = MJ.length > 0 || UJ.length > 0,
        GR = MJ[0],
        lR = !KJ.useRejoinLastLobbyButton || 0 === MJ.length,
        wR = DJ && null === KJ.ownerSocialPreviewWithoutLocation,
        IR = dP.getPlayerName() === (null === xJ || void 0 === xJ || null === (JP = xJ.owner) || void 0 === JP ? void 0 : JP.name),
        gR = null !== (RP = null === (SP = KJ.badges.find((PP => "event" === PP.type))) || void 0 === SP ? void 0 : SP.event) && void 0 !== RP ? RP : null,
        jR = lR ? jP.j : jP.c,
        vR = function(PP, JP, RP, AP) {
          const fP = void 0 === JP || RP ? null : AP("homePage:rejoinLobbyNumber", {
            number: JP
          });
          return PP.length > 0 ? {
            target: PP,
            label: AP("general:join"),
            reserveLabel: fP
          } : {
            target: JP,
            label: null !== fP && void 0 !== fP ? fP : AP("general:join"),
            reserveLabel: null
          }
        }(fJ, GR, !lR, FP),
        yR = (0, NP.jsx)(gP.g, {
          tooltipInner: (0, NP.jsx)("div", {
            children: FP("homePage:quickPlayInfo")
          }),
          hoverOnly: !0,
          children: (0, NP.jsx)(jR, {
            className: "GameInformationButton",
            padDefaultFocus: lR,
            showPress: !0,
            onClick: () => {
              pR()
            },
            children: (0, NP.jsxs)("div", {
              className: "GameInformationButtonInner",
              children: [lR && (0, NP.jsxs)(NP.Fragment, {
                children: [(0, NP.jsx)(MP.b, {
                  name: "play"
                }), " "]
              }), FP("homePage:quickPlay")]
            })
          })
        });
      (0, pP.useEffect)((() => {
        if (!DJ || KP) return;
        let PP = !0;
        const JP = (0, sJ.u)(JJ.gameNameWithVariation);
        return WP.e.getGame(dP, JP).then((JP => {
          PP && (JP.takenDown ? XJ({
            ownGame: JP
          }) : fR(JP))
        })).catch((JP => {
          const RP = null !== (0, WP.i)(JP);
          RP || console.error("Failed to get Custom Game information", JP), PP && (RP ? XJ({
            ownGame: null
          }) : (0, uP.navigateToHomePage)())
        })), WP.e.getFavouriteGames(dP).then((RP => {
          PP && eJ((PP => ({
            ...PP,
            isFavourite: RP.includes(JP)
          })))
        })).catch((JP => {
          console.error("Failed to get favourite games", JP), PP && OJ(!0)
        })), () => {
          PP = !1
        }
      }), [DJ, KP, JJ.gameNameWithVariation, fR, dP]), (0, pP.useEffect)((() => {
        null !== rJ && dJ(FP, rJ.ownGame)
      }), [rJ, FP]);
      const zR = !DJ && null === TJ;

      function pR(PP) {
        (0, mJ.f)(), QP((0, HP.d)(JJ.gameNameWithVariation, PP))
      }(0, pP.useEffect)((() => {
        zR && (0, uP.navigateToHomePage)()
      }), [zR]), (0, pP.useEffect)((() => {
        if (!1 === KJ.canCreateCustomLobbies) return;
        let PP = !0;
        return null !== KJ.showWorldsInsteadOfCustomLobbies && !1 === KP && (bJ(!0), WP.e.getFavouriteLobbies(dP).then((PP => {
          PR(PP)
        })), WP.e.getOpenCustomLobbies(dP, {
          gameNameWithVariation: KJ.showWorldsInsteadOfCustomLobbies ? "classic" : JJ.gameNameWithVariation,
          onlyOwnedLobbies: "owned" === JR,
          onlyFavouriteLobbies: "favourite" === JR
        }).then((JP => {
          PP && (0, xP.unstable_batchedUpdates)((() => {
            EJ(JP), bJ(!1)
          }))
        })).catch((JP => {
          console.error("Failed to get open custom lobbies", JP), PP && bJ(!1)
        }))), () => {
          PP = !1
        }
      }), [KP, JJ, JR, KJ.showWorldsInsteadOfCustomLobbies, KJ.canCreateCustomLobbies, dP]);
      const xR = (0, pP.useCallback)((async PP => {
          try {
            if (!uJ) return;
            uJ.includes(PP) ? (WP.e.unfavouriteLobby(dP, PP), PR(uJ.filter((JP => JP !== PP)))) : (WP.e.favouriteLobby(dP, PP).catch((PP => {
              console.error("Failed to favourite lobby", PP)
            })), PR([...uJ, PP]))
          } catch (JP) {
            console.error("Failed to like lobby", JP)
          }
        }), [dP, uJ]),
        LR = (null === xJ || void 0 === xJ ? void 0 : xJ.schematicId) === (0, sJ.u)(VP.gameNameWithVariation) ? xJ : null,
        HR = LR && (0, eP.I)(VP.gameNameWithVariation, (PP => FP(PP)), LR);
      (0, PJ.f)(LR && (0, eP.B)(VP.gameNameWithVariation, LR));
      const ZR = UP.featureFlags.canUseCustomLobbies && !0 === KJ.canCreateCustomLobbies,
        nR = (0, NP.jsx)("div", {
          className: "GameInformationPageContentAnchor",
          children: (0, NP.jsx)(CP, {
            gameNameWithVariation: JJ.gameNameWithVariation
          })
        });
      return (0, NP.jsx)(NP.Fragment, {
        children: (0, NP.jsxs)("article", {
          className: yP()("GameInformation", {
            GameInformationFadeIn: QJ,
            GameInformationReleaseCountdown: "releaseCountdown" === (null === (vP = KJ.countdownInformation) || void 0 === vP ? void 0 : vP.type)
          }),
          children: [HR && (0, NP.jsx)(ZP.b, {
            meta: HR
          }), (0, NP.jsxs)("div", {
            className: "GameInformationInner",
            children: [(0, NP.jsxs)("div", {
              className: "GameInformationTop",
              children: [(0, NP.jsxs)("div", {
                className: "GameInformationTopBackgroundContainer",
                children: [(0, NP.jsx)("div", {
                  className: "GameInformationTopBackgroundColor"
                }), (0, NP.jsx)("div", {
                  className: yP()("GameInformationTopBackgroundImage", GP.j),
                  style: (0, GP.f)(CJ),
                  children: (0, NP.jsx)(GP.e, {
                    image: CJ
                  })
                })]
              }), (0, NP.jsxs)("div", {
                className: "GameInformationTopLeft",
                children: [(0, NP.jsx)(HJ.d, {}), (0, NP.jsxs)("div", {
                  className: "GameInformationTopLeftBody",
                  children: [(0, NP.jsxs)("div", {
                    className: "GameInformationHeader",
                    children: [(0, NP.jsxs)("div", {
                      className: yP()("GameInformationHeaderTagList", {
                        GameInformationHeaderTagListPending: wR
                      }),
                      children: [KJ.badges.map((PP => (0, NP.jsx)("div", {
                        className: `GameInformationHeaderTag AnimFadeInScaleUp ${PP.type}`,
                        children: (0, NP.jsx)(YP.c, {
                          badge: PP
                        })
                      }, PP.type))), DJ && (0, NP.jsx)("div", {
                        className: "GameInformationHeaderTag playerCrafted AnimFadeInScaleUp",
                        children: (0, NP.jsx)(aP.d, {
                          text: (0, AP.mb)({
                            type: "playerCrafted"
                          })
                        })
                      }), KJ.category && (0, NP.jsx)("div", {
                        className: "GameInformationHeaderTag CustomGameCategory AnimFadeInScaleUp",
                        children: (0, NP.jsx)(aP.d, {
                          text: [{
                            str: (0, AP.qb)(KJ.category).toUpperCase()
                          }]
                        })
                      }), null !== KJ.ccu && (0, NP.jsxs)("div", {
                        className: "CustomGameChip CustomGameChipCcu AnimFadeIn",
                        children: [(0, NP.jsx)(MP.b, {
                          name: "user"
                        }), (0, yJ.X)(KJ.ccu), " online"]
                      }), null !== KJ.ownerSocialPreviewWithoutLocation && (0, NP.jsxs)("div", {
                        className: "CustomGameChip CustomGameChipOwner AnimFadeIn",
                        children: [(0, NP.jsx)("span", {
                          children: "Made by"
                        }), (0, NP.jsx)(XP.f, {
                          playerSocialPreview: {
                            ...KJ.ownerSocialPreviewWithoutLocation,
                            location: {
                              status: "offline"
                            }
                          },
                          showLocation: !1,
                          linkToProfile: !0
                        })]
                      }), wR && (0, NP.jsxs)("div", {
                        className: "CustomGameChip CustomGameChipOwner",
                        children: [(0, NP.jsx)("span", {
                          children: "Made by"
                        }), (0, NP.jsx)("div", {
                          className: "CustomGameChipOwnerPlaceholder"
                        })]
                      }), null !== KJ.favourites && (null !== KJ.isFavourite || DJ && !WJ) && (0, NP.jsx)(jP.u, {
                        onClick: () => {
                          ! function() {
                            if (!0 !== AR.current && (AR.current = !0, null !== KJ.isFavourite)) {
                              const PP = (0, sJ.u)(JJ.gameNameWithVariation);
                              let JP;
                              KJ.isFavourite ? (JP = -1, WP.e.unfavouriteGame(dP, PP).catch((PP => {
                                console.error("Failed to get unfavourite game", PP)
                              })).finally((() => {
                                AR.current = !1
                              }))) : (JP = 1, WP.e.favouriteGame(dP, PP).catch((PP => {
                                console.error("Failed to get favourite game", PP)
                              })).finally((() => {
                                AR.current = !1
                              }))), eJ((PP => ({
                                ...PP,
                                isFavourite: !PP.isFavourite
                              }))), eJ((PP => ({
                                ...PP,
                                favourites: PP.favourites + JP
                              })))
                            }
                          }()
                        },
                        isLiked: null !== (iP = KJ.isFavourite) && void 0 !== iP && iP,
                        disabled: null === KJ.isFavourite,
                        className: yP()("CustomGameChip AnimFadeIn", {
                          CustomGameChipPending: null === KJ.isFavourite
                        })
                      }, null === KJ.isFavourite ? "pending" : "known"), DJ && !wR && UP.featureFlags.useSocialFeatures && !IR && (0, NP.jsx)(aJ.e, {
                        targetType: "customGame",
                        targetId: (0, sJ.u)(JJ.gameNameWithVariation),
                        className: "CustomGameChip AnimFadeIn"
                      }), (dP.playerHasRank("developer") || dP.playerHasRank("admin") && IR) && (0, NP.jsxs)(jP.j, {
                        className: "CustomGameChip AnimFadeIn",
                        onClick: () => {
                          QP((0, lJ.v)((0, GJ.f)(JJ.gameNameWithVariation, !0)))
                        },
                        children: [(0, NP.jsx)(MP.b, {
                          name: "star-christmas"
                        }), " ", FP("studio:viewInStudio")]
                      }), DJ && dP.playerHasRank("developer") && (0, NP.jsxs)(jP.c, {
                        className: "CustomGameChip AnimFadeIn",
                        onClick: () => {
                          (0, zJ.d)({
                            schematicId: (0, sJ.u)(JJ.gameNameWithVariation),
                            canOverride: !0
                          })
                        },
                        children: [(0, NP.jsx)(MP.b, {
                          name: "circle-info"
                        }), " Approval Info"]
                      }), DJ && dP.playerHasRank("developer") && (0, NP.jsxs)(jP.c, {
                        className: "CustomGameChip AnimFadeIn",
                        onClick: () => {
                          RJ.NotificationProvider.showCustomPopup({
                            body: () => (0, NP.jsx)(LJ, {
                              schematicId: (0, sJ.u)(JJ.gameNameWithVariation),
                              gameName: KJ.title
                            }),
                            middleScreenPopupClassName: "FeaturedGamesPopup",
                            onClose: () => {},
                            unlockPointerKey: "featuredGamesPopup"
                          })
                        },
                        children: [(0, NP.jsx)(MP.b, {
                          name: "star"
                        }), " Featured Games"]
                      }), "updateCountdown" === (null === (mP = KJ.countdownInformation) || void 0 === mP ? void 0 : mP.type) && (0, NP.jsxs)("div", {
                        className: "CustomGameChip GameChipUpdateCountdown AnimFadeIn",
                        children: [(0, NP.jsxs)("div", {
                          className: "GameChipUpdateCountdownTop",
                          children: ["Update in ", (0, NP.jsx)(hP.c, {
                            toTime: KJ.countdownInformation.countdownToTime
                          })]
                        }), (0, NP.jsx)("div", {
                          className: "GameChipUpdateCountdownBottom",
                          children: KJ.countdownInformation.previewText
                        })]
                      })]
                    }, wR ? "pending" : "shown"), (0, NP.jsxs)("header", {
                      className: "GameInformationTitle",
                      children: [(0, NP.jsx)("div", {
                        className: "GameInformationTitleAndChips",
                        children: (0, NP.jsxs)("h1", {
                          className: "GameInformationTitleText FullyFancyText",
                          children: [KJ.title, " ", KJ.variationTitle && (null === (OP = jJ.e[JJ.gameNameWithVariation]) || void 0 === OP ? void 0 : OP.variationThumbnailUseBigRatio) && (0, NP.jsx)("span", {
                            className: "GameInformationTitleVariation",
                            children: KJ.variationTitle
                          })]
                        })
                      }), KJ.listedVariations && KJ.listedVariations.length > 1 && (0, NP.jsx)("div", {
                        className: yP()("GameInformationVariationList", {
                          GameInformationVariationListBig: null === (rP = jJ.e[JJ.gameNameWithVariation]) || void 0 === rP ? void 0 : rP.variationThumbnailUseBigRatio
                        }),
                        children: KJ.listedVariations.map((PP => {
                          var JP, RP;
                          return (0, NP.jsxs)(BJ, {
                            variation: PP,
                            isSelected: JJ.gameNameWithVariation === PP,
                            children: [null !== qP && (0, NP.jsx)("div", {
                              className: "GameInformationVariationCCU AnimFadeIn",
                              children: (0, NP.jsxs)("div", {
                                className: "GameInformationVariationCCUInner",
                                children: [(0, NP.jsx)(MP.b, {
                                  name: "user"
                                }), " ", (0, yJ.X)(null !== (JP = qP[PP]) && void 0 !== JP ? JP : 0)]
                              })
                            }), (0, NP.jsx)("div", {
                              className: "GameInformationVariationTitle SmallTextBold",
                              children: FP(null !== (RP = jJ.e[PP].variationTitle) && void 0 !== RP ? RP : jJ.e[PP].title)
                            }), (0, NP.jsx)("div", {
                              className: "ThumbnailBadgesContainer",
                              children: (0, IP.filterBadges)(jJ.e[PP].badges).map((PP => (0, NP.jsx)("div", {
                                className: "ThumbnailBadgeContainer " + PP.type,
                                children: (0, NP.jsx)("div", {
                                  className: "ThumbnailBadgeMain",
                                  children: (0, NP.jsx)(YP.c, {
                                    badge: PP
                                  })
                                })
                              }, PP.type)))
                            })]
                          }, PP)
                        }))
                      })]
                    }), KJ.description && (0, NP.jsx)("p", {
                      className: "GameInformationDescription",
                      children: KJ.description
                    })]
                  }), (0, NP.jsxs)("div", {
                    className: "GameInformationButtonRows",
                    children: [(0, NP.jsxs)("div", {
                      className: "GameInformationButtonRow GameInformationButtonRowPrimary",
                      children: [!lR && (0, NP.jsx)(gP.g, {
                        tooltipInner: (0, NP.jsx)("div", {
                          children: FP("homePage:rejoinLobbyNumberInfo")
                        }),
                        hoverOnly: !0,
                        children: (0, NP.jsx)(jP.j, {
                          className: "GameInformationButton",
                          padDefaultFocus: !0,
                          showPress: !0,
                          onClick: () => {
                            pR(GR)
                          },
                          children: (0, NP.jsxs)("div", {
                            className: "GameInformationButtonInner",
                            children: [(0, NP.jsx)(MP.b, {
                              name: "play"
                            }), " ", FP("homePage:rejoinLobbyNumber", {
                              number: GR
                            })]
                          })
                        })
                      }), lR && yR]
                    }), (0, NP.jsxs)("div", {
                      className: "GameInformationButtonRow GameInformationButtonRowSecondary",
                      children: [!lR && yR, (0, NP.jsxs)("div", {
                        className: "JoinLobbyContainer",
                        children: [(0, NP.jsx)(MP.b, {
                          name: "magnifying-glass",
                          className: "JoinLobbyInputIcon"
                        }), (0, NP.jsx)(zP.b, {
                          className: "JoinLobbyInput",
                          placeholderText: FP("homePage:lobbyName"),
                          maxLength: yJ.V,
                          domRef: pJ,
                          onValueChange: PP => {
                            PP = (0, yJ.Ab)(PP), vJ(PP)
                          },
                          onEnter: () => {
                            pR(vR.target)
                          }
                        }), (0, NP.jsx)(jP.c, {
                          className: "JoinLobbyButton",
                          showPress: !0,
                          onClick: () => {
                            pR(vR.target)
                          },
                          children: (0, NP.jsxs)("span", {
                            className: "JoinLobbyButtonLabels",
                            children: [(0, NP.jsx)("span", {
                              children: vR.label
                            }), null !== vR.reserveLabel && (0, NP.jsx)("span", {
                              className: "JoinLobbyButtonLabelReserve",
                              "aria-hidden": "true",
                              children: vR.reserveLabel
                            })]
                          })
                        })]
                      })]
                    }), (0, NP.jsxs)("section", {
                      className: yP()("LobbyCollection RecentLobbyCollection", {
                        LobbyCollectionHidden: !SR
                      }),
                      children: [(0, NP.jsx)("div", {
                        className: "LobbyCollectionHeader RecentLobbyCollectionHeader",
                        children: (0, NP.jsxs)("div", {
                          className: "LobbyCollectionTitle",
                          children: [(0, NP.jsx)(MP.b, {
                            name: "clock-rotate-left"
                          }), SR && (0, NP.jsx)("h2", {
                            className: "VisuallyHidden",
                            children: FP("homePage:recentlyPlayedLobbies")
                          })]
                        })
                      }), (0, NP.jsx)(YJ.c, {
                        lobbyGroups: [MJ, UJ],
                        onLobbyClick: PP => {
                          pR(PP)
                        },
                        keyPrefix: JJ.gameNameWithVariation
                      })]
                    })]
                  })]
                })]
              }), null !== gR && (0, NP.jsx)(kP, {
                eventName: gR,
                children: kJ && !DJ && (0, NP.jsx)(pP.Suspense, {
                  fallback: null,
                  children: (0, NP.jsx)(kJ, {
                    gameNameWithVariation: JJ.gameNameWithVariation,
                    inEventPanel: !0
                  })
                })
              }), KJ.description && (0, NP.jsx)("p", {
                className: "GameInformationDescription GameInformationDescriptionBelow",
                children: KJ.description
              }), kJ && null === gR && !DJ && (0, NP.jsx)(pP.Suspense, {
                fallback: null,
                children: (0, NP.jsx)(kJ, {
                  gameNameWithVariation: JJ.gameNameWithVariation,
                  inEventPanel: !1
                })
              })]
            }), ZR && (0, NP.jsx)("div", {
              className: "GameInformationBottom",
              children: (0, NP.jsxs)("section", {
                className: "LobbyCollection",
                children: [(0, NP.jsxs)("div", {
                  className: yP()("LobbyCollectionHeader", {
                    SandboxWorldsLobbyCollectionHeader: !0 === KJ.showWorldsInsteadOfCustomLobbies
                  }),
                  children: [!0 === KJ.showWorldsInsteadOfCustomLobbies && (0, NP.jsxs)("h2", {
                    className: "LobbyCollectionTitle",
                    children: [(0, NP.jsx)(MP.b, {
                      name: "planet-ringed",
                      kit: "duotone"
                    }), (0, NP.jsxs)("div", {
                      className: "LobbyCollectionTitleText",
                      children: [(0, NP.jsx)("div", {
                        className: "LobbyCollectionTitleTextBackground"
                      }), FP("game:worlds")]
                    })]
                  }), !1 === KJ.showWorldsInsteadOfCustomLobbies && (0, NP.jsxs)("h2", {
                    className: "LobbyCollectionTitle",
                    children: [(0, NP.jsx)(MP.b, {
                      name: "joystick"
                    }), (0, NP.jsxs)("div", {
                      className: "LobbyCollectionTitleText",
                      children: [(0, NP.jsx)("div", {
                        className: "LobbyCollectionTitleTextBackground"
                      }), FP("homePage:customLobbies")]
                    })]
                  }), (0, NP.jsx)(jP.O, {
                    onClick: () => {
                      RR("explore")
                    },
                    active: "explore" === JR,
                    children: FP("general:explore")
                  }), (0, NP.jsx)(jP.O, {
                    onClick: () => {
                      RR("favourite")
                    },
                    active: "favourite" === JR,
                    children: FP("homePage:favouriteLobbies")
                  }), (0, NP.jsx)(jP.O, {
                    onClick: () => {
                      RR("owned")
                    },
                    active: "owned" === JR,
                    children: FP("homePage:ownedLobbies")
                  })]
                }), (0, NP.jsxs)("div", {
                  className: "CustomLobbyList",
                  children: [(0, NP.jsxs)("div", {
                    className: "CustomLobbyListInner",
                    children: [(0, NP.jsx)(ZJ.b, {
                      label: "Create",
                      onClick: () => {
                        RJ.NotificationProvider.showCustomPopup({
                          body: PP => (0, NP.jsx)(AJ.CreateCustomLobby, {
                            gameNameWithVariation: JJ.gameNameWithVariation,
                            close: PP
                          }),
                          middleScreenPopupClassName: "CreateCustomLobbyPopup"
                        })
                      }
                    }), !0 === tJ && (0, NP.jsx)(ZJ.f, {}), !1 === tJ && (0, NP.jsx)(hJ, {
                      customLobbies: VJ,
                      favouriteLobbies: uJ,
                      toggleLikeLobby: xR,
                      showReport: UP.featureFlags.useSocialFeatures && "owned" !== JR
                    })]
                  }), nR]
                })]
              })
            })]
          }), !ZR && nR]
        })
      })
    }

    function BJ(PP) {
      let {
        variation: JP,
        isSelected: RP,
        children: AP
      } = PP;
      const lP = jJ.e[JP],
        IP = (0, sP.h)(JP, (0, sP.k)(lP)),
        gP = (0, fP.f)(IP),
        jP = (0, SP.d)([(0, sP.g)(JP, (0, sP.b)(lP))]);
      return (0, NP.jsxs)(uP.LinkPreserveSearch, {
        to: (0, eP.B)(JP),
        replace: !0,
        className: yP()("GameInformationVariation", GP.j, {
          SelectedGameInformationVariation: RP
        }),
        onClick: PP => {
          if (!(0, JJ.b)(PP)) return;
          const RP = (0, LP.k)(JP);
          wP.h.setItem(RP, JP)
        },
        onMouseEnter: jP.start,
        onMouseLeave: jP.cancel,
        onFocus: jP.start,
        onBlur: jP.cancel,
        style: (0, GP.f)(gP),
        children: [(0, NP.jsx)(GP.e, {
          image: gP
        }), AP]
      })
    }
  },
  8567: (PP, JP, RP) => {
    RP.d(JP, {
      d: () => LP
    });
    var AP = RP(71),
      fP = RP(1784),
      sP = RP(1843),
      SP = RP(2753),
      GP = RP(1357),
      lP = RP(1797),
      wP = RP(1673),
      IP = RP(1706),
      gP = RP(1337),
      jP = RP.n(gP),
      vP = RP(8562),
      yP = RP(1536);

    function zP(PP) {
      let {
        info: JP,
        className: RP
      } = PP;
      const {
        statusText: AP,
        rowText: fP
      } = (0, vP.d)();
      return (0, yP.jsxs)("div", {
        className: jP()("GameApprovalInfoDetails", RP),
        children: [(0, yP.jsxs)("div", {
          className: jP()("GameApprovalInfoSummary", JP.overallPassed ? "Passed" : "Failed"),
          children: [(0, yP.jsx)(IP.b, {
            name: JP.overallPassed ? "circle-check" : "circle-xmark"
          }), (0, yP.jsx)("span", {
            children: AP(JP.status)
          })]
        }), JP.rows.length > 0 && (0, yP.jsx)("div", {
          className: "GameApprovalInfoRows",
          children: JP.rows.map((PP => {
            const {
              label: JP,
              value: RP
            } = fP(PP);
            return (0, yP.jsxs)("div", {
              className: jP()("GameApprovalInfoRow", PP.passed ? "Passed" : "Failed"),
              children: [(0, yP.jsx)(IP.b, {
                name: PP.passed ? "check" : "xmark"
              }), (0, yP.jsxs)("div", {
                className: "GameApprovalInfoRowText",
                children: [(0, yP.jsx)("div", {
                  className: "GameApprovalInfoRowLabel",
                  children: JP
                }), null !== RP && (0, yP.jsx)("div", {
                  className: "GameApprovalInfoRowValue",
                  children: RP
                })]
              })]
            }, PP.kind)
          }))
        })]
      })
    }
    var pP = RP(1442),
      xP = RP(1658);

    function LP(PP) {
      xP.NotificationProvider.showCustomPopup({
        body: () => (0, yP.jsx)(HP, {
          ...PP
        }),
        middleScreenPopupClassName: "ApprovalInfoPopup",
        onClose: () => {},
        unlockPointerKey: "approvalInfoPopup"
      })
    }

    function HP(PP) {
      let {
        schematicId: JP,
        canOverride: RP,
        onApprovalChanged: gP
      } = PP;
      const {
        t: jP
      } = (0, pP.A)(), {
        userContext: vP
      } = (0, GP.e)(), xP = (0, SP.d)(), [LP, HP] = (0, AP.useState)(null), [ZP, nP] = (0, AP.useState)(null), [DP, TP] = (0, AP.useState)(!1), hP = (0, AP.useCallback)((() => {
        nP(null), sP.e.getGameApprovalInfo(vP, JP).then((PP => {
          xP.current && HP(PP)
        })).catch((PP => {
          console.error("Failed to get game approval info", PP), xP.current && nP(jP("studio:approvalLoadFailed"))
        }))
      }), [vP, JP, xP, jP]);
      (0, AP.useEffect)((() => {
        hP()
      }), [hP]);
      const aP = PP => {
        DP || (TP(!0), sP.e.setGameApproval(vP, JP, PP).then((() => {
          null === gP || void 0 === gP || gP(), xP.current && hP()
        })).catch((PP => {
          console.error("Failed to set game approval", PP)
        })).finally((() => {
          xP.current && TP(!1)
        })))
      };
      return (0, yP.jsxs)("div", {
        className: "ApprovalInfoPopupBody",
        children: [(0, yP.jsx)("h1", {
          className: "ApprovalInfoPopupTitle",
          children: jP("studio:approvalTitle")
        }), !LP && !ZP && (0, yP.jsx)("div", {
          className: "ApprovalInfoPopupLoader",
          children: (0, yP.jsx)(lP.b, {})
        }), ZP && (0, yP.jsx)("div", {
          className: "ApprovalInfoPopupError",
          children: ZP
        }), LP && (0, yP.jsxs)(yP.Fragment, {
          children: [(0, yP.jsx)(zP, {
            info: LP
          }), RP && (0, yP.jsxs)("div", {
            className: "ApprovalInfoPopupActions",
            children: [!0 !== LP.manualOverride && (0, yP.jsx)(wP.g, {
              tooltipInner: (0, yP.jsx)("div", {
                children: jP("studio:approvalApproveTooltip")
              }),
              children: (0, yP.jsxs)(fP.j, {
                className: "ApprovalInfoPopupActionButton",
                onClick: () => {
                  aP(!0)
                },
                disabled: DP,
                children: [(0, yP.jsx)(IP.b, {
                  name: "check"
                }), " ", jP("studio:approvalApprove")]
              })
            }), !1 !== LP.manualOverride && (0, yP.jsx)(wP.g, {
              tooltipInner: (0, yP.jsx)("div", {
                children: jP("studio:approvalDenyTooltip")
              }),
              children: (0, yP.jsxs)(fP.J, {
                className: "ApprovalInfoPopupActionButton",
                onClick: () => {
                  aP(!1)
                },
                disabled: DP,
                children: [(0, yP.jsx)(IP.b, {
                  name: "xmark"
                }), " ", jP("studio:approvalDeny")]
              })
            }), null !== LP.manualOverride && (0, yP.jsx)(wP.g, {
              tooltipInner: (0, yP.jsx)("div", {
                children: jP("studio:approvalClearOverrideTooltip")
              }),
              children: (0, yP.jsxs)(fP.c, {
                className: "ApprovalInfoPopupActionButton",
                onClick: () => {
                  aP(null)
                },
                disabled: DP,
                children: [(0, yP.jsx)(IP.b, {
                  name: "arrows-rotate"
                }), " ", jP("studio:approvalClearOverride")]
              })
            })]
          })]
        })]
      })
    }
  },
  8562: (PP, JP, RP) => {
    RP.d(JP, {
      b: () => GP,
      d: () => SP
    });
    var AP = RP(457),
      fP = RP(1442);
    const sP = {
      manuallyApproved: "studio:approvalStatusManuallyApproved",
      manuallyAndAutoApproved: "studio:approvalStatusManuallyAndAutoApproved",
      manuallyDenied: "studio:approvalStatusManuallyDenied",
      autoApproved: "studio:approvalStatusAutoApproved",
      notApproved: "studio:approvalStatusNotApproved",
      notIndexed: "studio:approvalStatusNotIndexed"
    };

    function SP() {
      const {
        t: PP,
        selectedLanguage: JP
      } = (0, fP.A)();
      return {
        statusText: JP => PP(sP[JP]),
        rowText: RP => {
          const sP = (PP, RP) => (0, AP.kb)((0, fP.o)(JP.code, PP), 0, RP),
            SP = (JP, RP) => null === RP ? JP : PP("studio:approvalWithMinDays", {
              value: JP,
              days: RP
            });
          switch (RP.kind) {
            case "ownerAccountAge": {
              const JP = RP.ownerIsLoggedIn ? "studio:approvalAccountAgeLoggedIn" : "studio:approvalAccountAgeNotLoggedIn";
              return {
                label: PP("studio:approvalAccountAgeLabel"),
                value: SP(PP(JP, {
                  age: sP(JP, RP.accountAgeMs)
                }), RP.minAccountAgeDays)
              }
            }
            case "sinceUnbannedOrUnmuted":
              return {
                label: PP("studio:approvalSinceUnbannedLabel"), value: SP(sP("studio:approvalSinceUnbannedLabel", RP.sinceMs), RP.minDays)
              };
            case "reportHold": {
              const {
                detail: JP
              } = RP;
              if (null === JP) return {
                label: PP("studio:approvalUnderInvestigation"),
                value: null
              };
              const AP = JP.weightedReporters.toFixed(1),
                fP = JP.threshold.toFixed(1),
                SP = PP("studio:approvalReportHoldLabel", {
                  hours: JP.windowHours
                });
              if (null === JP.heldUntil) return {
                label: SP,
                value: PP("studio:approvalReportHoldValue", {
                  weightedReporters: AP,
                  threshold: fP
                })
              };
              const GP = "studio:approvalReportHoldValueHeld";
              return {
                label: SP,
                value: PP(GP, {
                  weightedReporters: AP,
                  threshold: fP,
                  time: sP(GP, JP.heldUntil - Date.now())
                })
              }
            }
          }
        }
      }
    }

    function GP(PP) {
      return null === PP.manualOverride && PP.rows.some((PP => "reportHold" === PP.kind && !PP.passed))
    }
  },
  37194: (PP, JP, RP) => {
    RP.d(JP, {
      b: () => sP
    });
    var AP = RP(71),
      fP = RP(5610);

    function sP() {
      const [PP, JP] = (0, AP.useState)(!1);
      return (0, AP.useLayoutEffect)((() => {
        let PP = !0;
        return (0, fP.g)().then((() => {
          PP && JP(!0)
        })), () => {
          PP = !1
        }
      }), []), PP
    }
  },
  11308: (PP, JP, RP) => {
    RP.d(JP, {
      e: () => pP,
      g: () => xP
    });
    var AP = RP(756),
      fP = RP(898),
      sP = RP(779),
      SP = RP(1316),
      GP = RP(433),
      lP = RP(2404),
      wP = RP(3812),
      IP = RP(1843),
      gP = RP(1658),
      jP = RP(1364),
      vP = RP(11304),
      yP = RP(1857),
      zP = RP(1890);

    function pP(PP, JP) {
      const RP = !0 === JP.debugResult.gameRefused,
        sP = RP || JP.code === AP.p.REQUEST_TO_MATCHMAKING ? (0, vP.l)(JP.message) : null;
      if (null !== sP) return nP(PP, PP((0, vP.q)(sP)), PP(vP.n[sP])), !0;
      if (RP) return async function(PP) {
        const {
          gameNameWithVariation: JP,
          lobbyName: RP,
          shownLobbyName: AP
        } = lP.gameBridge.latest("connectedGame"), fP = "classic" === JP && (0, GP.K)(RP) ? AP : await (0, wP.e)(PP, JP, RP);
        return "" !== fP ? PP("general:cantJoinGame", {
          game: fP
        }) : PP("general:cantJoinThisGame")
      }(PP).then((RP => {
        nP(PP, RP, JP.message)
      })), !0;
      const {
        joinFailure: SP
      } = JP.debugResult, IP = "refused" === (null === SP || void 0 === SP ? void 0 : SP.at) ? SP.code : null;
      return IP === fP.b.reviewLobbyEmpty.code ? (nP(PP, PP("general:cantJoinThisGame"), fP.b.reviewLobbyEmpty.text), !0) : IP === fP.b.schematicNotPublished.code ? (async function(PP, JP) {
        const RP = LP(),
          AP = await ZP(RP);
        if (null === AP || AP.gamePublished || !await async function(PP) {
            const JP = await jP.userContextManager.getCurrentUserContext();
            return !JP.playerHasRank("developer") || JP.getPlayerName() === PP.owner.name
          }(AP)) return void nP(PP, PP("general:cantJoinThisGame"), JP);
        await HP(PP, "rocket-launch", PP("studio:gameNotPublishedTitle", {
          game: AP.name
        }), PP("studio:publishInStudio"), RP)
      }(PP, JP.message), !0) : (IP === fP.b.schematicBanned.code || IP === fP.b.customGameTakenDown.code) && (ZP(LP()).then((JP => {
        xP(PP, JP)
      })), !0)
    }

    function xP(PP, JP) {
      !0 !== (null === JP || void 0 === JP ? void 0 : JP.takenDown) ? nP(PP, PP("general:cantJoinThisGame"), fP.b.customGameTakenDown.text) : HP(PP, "lock", PP("studio:gameTakenDownTitle", {
        game: JP.name
      }), PP("studio:viewInStudio"), JP.schematicId)
    }

    function LP() {
      return (0, sP.u)(lP.gameBridge.latest("connectedGame").gameNameWithVariation)
    }
    async function HP(PP, JP, RP, AP, fP) {
      !0 === await gP.NotificationProvider.showPromptPopup({
        icon: JP,
        title: RP,
        confirmText: AP,
        cancelText: PP("general:cancel")
      }).getResult() && (0, yP.navigatePreserveSearch)((0, zP.v)((0, SP.c)(fP), "manage"))
    }
    async function ZP(PP) {
      try {
        return await IP.e.getGame(await jP.userContextManager.getCurrentUserContext(), PP, !0)
      } catch (JP) {
        return (0, IP.f)(JP) || console.error(`Failed to get game ${PP}`, JP), null
      }
    }

    function nP(PP, JP, RP) {
      gP.NotificationProvider.showPromptPopup({
        icon: "lock",
        title: JP,
        subtitle: RP,
        confirmText: PP("general:ok"),
        cancelText: ""
      })
    }
  },
  11304: (PP, JP, RP) => {
    RP.d(JP, {
      b: () => sP,
      e: () => lP,
      g: () => SP,
      k: () => IP,
      l: () => gP,
      n: () => vP,
      q: () => jP
    });
    var AP = RP(898),
      fP = RP(6269);

    function sP(PP) {
      return SP(PP) === AP.b.gameOrPluginOnPlayerAuthRejected.code
    }

    function SP(PP) {
      return "object" === typeof PP && null !== PP ? PP.code : void 0
    }
    const GP = new Set([AP.b.failedConnectionArgs.code, AP.b.failedConnectionArgs2.code, AP.b.failedConnectionArgs4.code, AP.b.failedConnectionArgs5.code]);

    function lP(PP) {
      return "refused" === (null === PP || void 0 === PP ? void 0 : PP.at) && GP.has(PP.code)
    }
    let wP = 0;

    function IP() {
      return wP++, 1 === wP ? "general:joinNotVerified" : "general:joinNotVerifiedAgain"
    }

    function gP(PP) {
      var JP;
      return null !== (JP = Object.keys(fP.d).find((JP => fP.d[JP] === PP))) && void 0 !== JP ? JP : null
    }

    function jP(PP) {
      return "notWhitelisted" === PP ? "customLobby:cantJoinNotWhitelistedTitle" : "customLobby:cantJoinWorld"
    }
    const vP = {
      private: "customLobby:cantJoinPrivate",
      notWhitelisted: "customLobby:cantJoinNotWhitelisted",
      banned: "customLobby:cantJoinBanned",
      adminLocked: "customLobby:cantJoinAdminLocked"
    }
  },
  39891: (PP, JP, RP) => {
    RP.d(JP, {
      b: () => fP,
      d: () => AP
    });
    const AP = "skyblockSkills",
      fP = "skills_test_gym"
  }
};
Object.freeze(modules);
for (const PP in modules) Object.freeze(modules[PP]);