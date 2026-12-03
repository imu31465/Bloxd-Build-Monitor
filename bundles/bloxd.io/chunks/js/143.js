export const id = 143;
export const ids = [143, 749];
export const modules = {
  39458: (UU, uU, FU) => {
    FU.r(uU), FU.d(uU, {
      default: () => Bu
    });
    var tU = FU(371),
      aU = FU(5548),
      gU = FU(4473),
      pU = FU(5580),
      nU = FU(5575),
      NU = FU(1424),
      dU = FU(34),
      AU = FU(2155),
      oU = FU(1679),
      WU = FU(1796),
      KU = FU(1331),
      xU = FU.n(KU),
      LU = FU(2075),
      eU = FU(55),
      bU = FU(76),
      qU = FU(3755),
      CU = FU(1663),
      vU = FU(1972),
      iU = FU(1342),
      sU = FU(5415),
      GU = FU(6064),
      PU = FU(4134),
      hU = FU(2363),
      EU = FU(5544),
      yU = FU(2166),
      cU = FU(1849),
      zU = FU(4461),
      JU = FU(3595),
      SU = FU(1811),
      ZU = FU(4206),
      jU = FU(4961),
      QU = FU(1548);
    const rU = 15e3,
      IU = 2500;

    function kU(UU) {
      var uU;
      let {
        eventName: FU,
        children: tU
      } = UU;
      const {
        t: aU
      } = (0, NU.C)(), gU = yU.h[FU], [pU, nU] = (0, eU.useState)((() => Date.now() >= gU.endsAt.getTime())), [dU, AU] = (0, eU.useState)("overall"), oU = function(UU, uU) {
        const {
          userContext: FU,
          isUserContextUpdating: tU
        } = (0, iU.b)(), aU = `${UU}:${uU}`, [gU, pU] = (0, eU.useState)({
          requestKey: aU,
          leaderboard: {
            status: "loading"
          }
        });
        return (0, eU.useEffect)((() => {
          if (tU) return;
          let gU, nU = !1;
          const NU = async () => {
            if ("visible" === document.visibilityState) try {
              const tU = await cU.e.getGameEventLeaderboard(FU, {
                event: UU,
                scope: uU
              });
              nU || pU({
                requestKey: aU,
                leaderboard: {
                  status: "loaded",
                  leaderboard: tU
                }
              })
            } catch {
              nU || pU((UU => UU.requestKey === aU && "loaded" === UU.leaderboard.status ? UU : {
                requestKey: aU,
                leaderboard: {
                  status: "unavailable"
                }
              }))
            }
            nU || (gU = setTimeout(NU, rU))
          };
          return NU(), () => {
            nU = !0, clearTimeout(gU)
          }
        }), [UU, uU, aU, FU, tU]), gU.requestKey === aU ? gU.leaderboard : {
          status: "loading"
        }
      }(FU, dU), WU = function(UU) {
        const uU = (0, eU.useRef)(null),
          FU = (0, eU.useRef)(0),
          tU = (0, eU.useRef)(),
          [aU, gU] = (0, eU.useState)({});
        return (0, eU.useEffect)((() => {
          const aU = null === UU || void 0 === UU ? void 0 : UU.entries;
          if (!aU) return;
          const pU = new Map(aU.map((UU => [UU.player.name, UU.value]))),
            nU = uU.current;
          if (uU.current = pU, null === nU) return;
          const NU = {};
          for (const [UU, uU] of pU) {
            const tU = nU.get(UU);
            void 0 !== tU && uU > tU && (NU[UU] = {
              amount: uU - tU,
              key: FU.current++
            })
          }
          0 !== Object.keys(NU).length && (gU(NU), clearTimeout(tU.current), tU.current = setTimeout((() => {
            gU({})
          }), IU))
        }), [UU]), (0, eU.useEffect)((() => () => {
          clearTimeout(tU.current)
        }), []), aU
      }("loaded" === oU.status ? oU.leaderboard : null), KU = function(UU) {
        const [uU, FU] = (0, eU.useState)(null), tU = "loaded" === UU.status ? UU.leaderboard.goalProgress : void 0;
        return (0, eU.useEffect)((() => {
          tU && FU(tU)
        }), [tU]), uU
      }(oU), LU = JU.d[`profileEffect_${gU.prizePack}`], bU = LU ? null : (0, zU.b)(gU.prizePack);
      if (pU) return null;
      const qU = "loaded" === oU.status ? oU.leaderboard : null,
        CU = null !== (uU = null === qU || void 0 === qU ? void 0 : qU.entries) && void 0 !== uU ? uU : null,
        vU = null !== qU && void 0 !== qU && qU.own && null !== CU && !CU.some((UU => UU.isOwn)) ? qU.own : null;
      return (0, QU.jsx)("section", {
        className: "GameEventPanel AnimFadeIn",
        children: (0, QU.jsxs)("div", {
          className: "GameEventPanelCard",
          children: [(0, QU.jsxs)("div", {
            className: "GameEventPanelInfo",
            children: [(0, QU.jsxs)("div", {
              className: "GameEventPanelStatus",
              children: [(0, QU.jsxs)("span", {
                className: "GameEventPanelLive",
                children: [(0, QU.jsx)("span", {
                  className: "GameEventPanelLiveDot"
                }), aU("gameEvents:live")]
              }), (0, QU.jsxs)("span", {
                className: "GameEventPanelEndsIn",
                children: [aU("gameEvents:endsIn"), (0, QU.jsx)(PU.c, {
                  toTime: gU.endsAt,
                  onReachEndOfCountdown: () => {
                    nU(!0)
                  }
                })]
              })]
            }), (0, QU.jsx)("h2", {
              className: "GameEventPanelTitle",
              children: aU(gU.titleKey)
            }), (0, QU.jsxs)("div", {
              className: "GameEventPanelPrize",
              children: [(0, QU.jsxs)("div", {
                className: "GameEventPanelPrizeSummary",
                children: [(LU || bU) && (0, QU.jsxs)("div", {
                  className: "GameEventPanelPrizePreview",
                  children: [LU && (0, QU.jsx)(LU, {}), bU && (0, QU.jsx)("img", {
                    className: "GameEventPanelPrizeImage",
                    src: bU,
                    alt: ""
                  })]
                }), (0, QU.jsxs)("div", {
                  className: "GameEventPanelPrizeText",
                  children: [(0, QU.jsx)("div", {
                    className: "GameEventPanelPrizeLabel",
                    children: aU("gameEvents:prize")
                  }), (0, QU.jsx)("div", {
                    className: "GameEventPanelPrizeName",
                    children: aU(gU.prizeNameKey)
                  })]
                })]
              }), (0, QU.jsx)(BU, {
                event: gU,
                progress: KU
              })]
            })]
          }), (0, QU.jsxs)("div", {
            className: "GameEventPanelLeaderboard",
            children: [(0, QU.jsxs)("div", {
              className: "GameEventPanelLeaderboardHeader",
              children: [(0, QU.jsx)("h3", {
                className: "GameEventPanelLeaderboardTitle",
                children: aU(gU.leaderboard.titleKey)
              }), (0, QU.jsx)(jU.b, {
                ariaLabel: aU("gameEvents:leaderboardScope"),
                options: yU.e.map((UU => ({
                  value: UU,
                  label: aU(`gameEvents:${UU}Scope`)
                }))),
                value: dU,
                onChange: AU
              })]
            }), "loading" === oU.status && (0, QU.jsx)("div", {
              className: "GameEventPanelLeaderboardLoader AnimFadeIn",
              children: (0, QU.jsx)(SU.d, {})
            }), ("unavailable" === oU.status || "loaded" === oU.status && null === CU) && (0, QU.jsx)("div", {
              className: "GameEventPanelLeaderboardMessage",
              children: aU("gameEvents:leaderboardUnavailable")
            }), null !== CU && 0 === CU.length && (0, QU.jsx)("div", {
              className: "GameEventPanelLeaderboardMessage",
              children: aU("friends" === dU ? "gameEvents:friendsLeaderboardEmpty" : "gameEvents:leaderboardEmpty")
            }), null !== CU && CU.length > 0 && (0, QU.jsx)("ol", {
              className: "GameEventPanelRows",
              children: CU.map((UU => {
                const uU = WU[UU.player.name];
                return (0, QU.jsxs)("li", {
                  className: xU()("GameEventPanelRow", {
                    GameEventPanelRowOwn: UU.isOwn,
                    GameEventPanelRowTop: UU.rank <= 3
                  }),
                  children: [(0, QU.jsxs)("span", {
                    className: "GameEventPanelRank",
                    children: ["#", UU.rank]
                  }), (0, QU.jsx)("div", {
                    className: "GameEventPanelPlayer",
                    children: (0, QU.jsx)(ZU.d, {
                      playerSocialPreview: {
                        ...UU.player,
                        location: {
                          status: "offline"
                        }
                      },
                      showLocation: !1
                    })
                  }), void 0 !== uU && (0, QU.jsxs)("span", {
                    className: "GameEventPanelGain",
                    children: ["+", uU.amount.toLocaleString()]
                  }, uU.key), (0, QU.jsx)("span", {
                    className: "GameEventPanelScore",
                    children: UU.value.toLocaleString()
                  })]
                }, UU.player.name)
              }))
            }), vU && (0, QU.jsxs)("div", {
              className: "GameEventPanelRow GameEventPanelRowOwn GameEventPanelOwnRow",
              children: [(0, QU.jsxs)("span", {
                className: "GameEventPanelRank",
                children: ["#", vU.rank.toLocaleString()]
              }), (0, QU.jsx)("span", {
                className: "GameEventPanelPlayer",
                children: aU("gameEvents:yourPlace")
              }), (0, QU.jsx)("span", {
                className: "GameEventPanelScore",
                children: vU.value.toLocaleString()
              })]
            })]
          }), tU]
        })
      })
    }

    function BU(UU) {
      let {
        event: uU,
        progress: FU
      } = UU;
      const {
        t: tU
      } = (0, NU.C)(), aU = null !== FU && uU.prizeGoals.some(((UU, uU) => FU[uU] >= UU.target));
      let gU = 1 === uU.prizeGoals.length ? "gameEvents:goalHeading" : "gameEvents:goalsHeading";
      return aU && (gU = "gameEvents:prizeEarned"), (0, QU.jsxs)("div", {
        className: "GameEventPanelGoals",
        children: [(0, QU.jsx)("div", {
          className: "GameEventPanelGoalsHeading",
          children: tU(gU)
        }), (0, QU.jsx)("div", {
          className: "GameEventPanelGoalRow",
          children: uU.prizeGoals.map(((UU, uU) => {
            const aU = null === FU ? null : Math.min(FU[uU], UU.target);
            return (0, QU.jsxs)(eU.Fragment, {
              children: [uU > 0 && (0, QU.jsx)("div", {
                className: "GameEventPanelGoalsOr",
                children: tU("gameEvents:goalsOr")
              }), (0, QU.jsxs)("div", {
                className: xU()("GameEventPanelGoal", {
                  GameEventPanelGoalDone: aU === UU.target
                }),
                children: [(0, QU.jsx)("span", {
                  className: "GameEventPanelGoalLabel",
                  children: tU(UU.labelKey)
                }), (0, QU.jsxs)("div", {
                  className: "GameEventPanelGoalBar",
                  children: [(0, QU.jsx)("div", {
                    className: "GameEventPanelGoalBarFill",
                    style: {
                      width: (null !== aU && void 0 !== aU ? aU : 0) / UU.target * 100 + "%"
                    }
                  }), null !== aU && (0, QU.jsxs)("span", {
                    className: "GameEventPanelGoalCount",
                    children: [aU.toLocaleString(), " / ", UU.target.toLocaleString()]
                  })]
                })]
              })]
            }, UU.board)
          }))
        })]
      })
    }
    var MU = FU(1889),
      XU = FU(1954),
      RU = FU(1321),
      fU = FU(940),
      lU = FU(5537);

    function OU(UU) {
      let {
        gameNameWithVariation: uU
      } = UU;
      const FU = (0, MU.G)(uU),
        [tU, aU] = (0, eU.useState)(null);
      if ((0, eU.useEffect)((() => {
          if (!FU) return;
          let UU = !0;
          return (0, XU.g)(FU).then((uU => {
            UU && aU(uU)
          })).catch((UU => {
            console.error(`Failed to load the page copy for ${FU.name}`, UU)
          })), () => {
            UU = !1
          }
        }), [FU]), !FU || !tU || tU.name !== FU.name) return null;
      const gU = (0, XU.e)(tU),
        pU = new Set((0, RU.e)((0, fU.o)()).map((UU => (0, MU.y)(UU)))),
        nU = tU.similarGames.filter((UU => pU.has((0, MU.y)(UU))));
      return (0, QU.jsx)("div", {
        className: "GamePageContent",
        children: (0, QU.jsxs)("div", {
          className: "GamePageContentColumns",
          children: [(0, QU.jsxs)("section", {
            className: "GamePageContentSection",
            children: [(0, QU.jsx)("h2", {
              children: gU.whatIs
            }), tU.whatIs.map((UU => (0, QU.jsx)("p", {
              children: UU
            }, UU)))]
          }), (0, QU.jsxs)("section", {
            className: "GamePageContentSection",
            children: [(0, QU.jsx)("h2", {
              children: gU.howToPlay
            }), tU.howToPlay.map((UU => (0, QU.jsx)("p", {
              children: UU
            }, UU)))]
          }), (0, QU.jsxs)("section", {
            className: "GamePageContentSection",
            children: [(0, QU.jsx)("h2", {
              children: gU.features
            }), (0, QU.jsx)("ul", {
              children: tU.features.map((UU => (0, QU.jsx)("li", {
                children: UU
              }, UU)))
            })]
          }), (0, QU.jsxs)("aside", {
            className: "GamePageContentSection",
            children: [(0, QU.jsx)("h2", {
              children: gU.tips
            }), (0, QU.jsx)("ul", {
              children: tU.tips.map((UU => (0, QU.jsx)("li", {
                children: UU
              }, UU)))
            })]
          }), (0, QU.jsxs)("section", {
            className: "GamePageContentSection GamePageContentFaq",
            children: [(0, QU.jsx)("h2", {
              children: gU.faq
            }), tU.faq.map((UU => {
              let {
                question: uU,
                answer: FU
              } = UU;
              return (0, QU.jsxs)("div", {
                className: "GamePageContentFaqItem",
                children: [(0, QU.jsx)("h3", {
                  children: uU
                }), (0, QU.jsx)("p", {
                  children: FU
                })]
              }, uU)
            }))]
          }), nU.length > 0 && (0, QU.jsxs)("nav", {
            className: "GamePageContentSection GamePageContentSimilarGamesSection",
            children: [(0, QU.jsx)("h2", {
              children: gU.similarGames
            }), (0, QU.jsx)("ul", {
              className: "GamePageContentSimilarGames",
              children: nU.map((UU => (0, QU.jsx)("li", {
                children: (0, QU.jsx)(lU.f, {
                  source: {
                    type: "game",
                    gameNameWithVariation: UU
                  },
                  entrySource: "other",
                  gameWidth: "100%",
                  useLongRatio: !0
                })
              }, UU)))
            })]
          })]
        })
      })
    }
    var TU = FU(1712),
      HU = FU(101),
      mU = FU(1345),
      wU = FU(36816),
      YU = FU(2021),
      VU = FU(1872),
      DU = FU(1862),
      Uu = FU(1968),
      uu = FU(1823),
      Fu = FU(1667),
      tu = FU(39460),
      au = FU(1482),
      gu = FU(1299),
      pu = FU(384),
      nu = FU(1314),
      Nu = FU(1887),
      du = FU(10980),
      Au = FU(22),
      ou = FU(4047),
      Wu = FU(990),
      Ku = FU(4036),
      xu = FU(1471),
      Lu = FU(8179),
      eu = FU(2734);

    function bu(UU) {
      let {
        preview: uU,
        isBroken: FU
      } = UU;
      const tU = null === uU ? null : (0, gU.f)(uU, "small"),
        pU = (0, aU.g)(null !== tU && void 0 !== tU ? tU : gU.q);
      return null === uU ? (0, QU.jsx)("div", {
        className: xU()("FeaturedGamesPopupSlotThumbnail FeaturedGamesPopupSlotThumbnailEmpty", {
          FeaturedGamesPopupSlotThumbnailBroken: FU
        }),
        children: (0, QU.jsx)(TU.c, {
          name: FU ? "triangle-exclamation" : "star"
        })
      }) : (0, QU.jsx)("div", {
        className: xU()("FeaturedGamesPopupSlotThumbnail", nU.f),
        style: (0, nU.d)(pU),
        role: "img",
        "aria-label": uU.name,
        children: (0, QU.jsx)(nU.c, {
          image: pU
        })
      })
    }

    function qu(UU) {
      let {
        schematicId: uU,
        gameName: FU
      } = UU;
      const {
        userContext: aU
      } = (0, iU.b)(), gU = (0, eu.c)(), [pU, nU] = (0, eU.useState)(null), [NU, dU] = (0, eU.useState)(null), [AU, oU] = (0, eU.useState)(!1), KU = (0, eU.useCallback)((() => {
        dU(null), cU.e.getFeaturedGames(aU).then((UU => {
          gU.current && nU(UU.slots)
        })).catch((UU => {
          console.error("Failed to get featured games", UU), gU.current && dU("Failed to load featured games")
        }))
      }), [aU, gU]);
      (0, eU.useEffect)((() => {
        KU()
      }), [KU]);
      const xU = (UU, uU) => {
        AU || (oU(!0), cU.e.setFeaturedGame(aU, UU, uU).then((() => {
          gU.current && KU()
        })).catch((UU => {
          console.error("Failed to set featured game", UU), gU.current && dU("Failed to update the featured slot")
        })).finally((() => {
          gU.current && oU(!1)
        })))
      };
      return (0, QU.jsxs)("div", {
        className: "FeaturedGamesPopupBody",
        children: [(0, QU.jsx)("h1", {
          className: "FeaturedGamesPopupTitle",
          children: "Featured Games"
        }), !pU && !NU && (0, QU.jsx)("div", {
          className: "FeaturedGamesPopupLoader",
          children: (0, QU.jsx)(SU.d, {})
        }), NU && (0, QU.jsx)("div", {
          className: "FeaturedGamesPopupError",
          children: NU
        }), pU && (0, QU.jsxs)(QU.Fragment, {
          children: [(0, QU.jsx)("div", {
            className: "FeaturedGamesPopupSlots",
            children: pU.map((UU => {
              const FU = UU.schematicId === uU,
                aU = null === UU.schematicId,
                {
                  categoryGroup: gU
                } = tU.X[UU.slotId];
              return (0, QU.jsxs)("div", {
                className: "FeaturedGamesPopupSlot",
                children: [(0, QU.jsx)(bu, {
                  preview: UU.preview,
                  isBroken: !aU
                }), (0, QU.jsxs)("div", {
                  className: "FeaturedGamesPopupSlotText",
                  children: [(0, QU.jsxs)("div", {
                    className: "FeaturedGamesPopupSlotLabel",
                    children: [(0, tU.yb)(gU), " \xb7 position", " ", (0, tU.$)(UU.slotId, tU.Wb) + 1, " of", " ", (0, tU.Vb)(gU, tU.Wb)]
                  }), aU && (0, QU.jsx)("div", {
                    className: "FeaturedGamesPopupSlotEmpty",
                    children: "Empty"
                  }), !aU && null !== UU.preview && (0, QU.jsx)("div", {
                    className: "FeaturedGamesPopupSlotGame",
                    children: UU.preview.name
                  }), !aU && null === UU.preview && (0, QU.jsxs)("div", {
                    className: "FeaturedGamesPopupSlotMissing",
                    children: [(0, QU.jsx)(TU.c, {
                      name: "triangle-exclamation"
                    }), " Pinned game is no longer published"]
                  })]
                }), (0, QU.jsxs)("div", {
                  className: "FeaturedGamesPopupSlotActions",
                  children: [aU && (0, QU.jsxs)(WU.w, {
                    className: "FeaturedGamesPopupSlotButton",
                    onClick: () => {
                      xU(UU.slotId, uU)
                    },
                    disabled: AU,
                    children: [(0, QU.jsx)(TU.c, {
                      name: "star"
                    }), " Feature here"]
                  }), !aU && !FU && (0, QU.jsxs)(WU.bb, {
                    className: "FeaturedGamesPopupSlotButton",
                    onClick: () => {
                      xU(UU.slotId, uU)
                    },
                    disabled: AU,
                    children: [(0, QU.jsx)(TU.c, {
                      name: "star"
                    }), " Replace"]
                  }), !aU && (0, QU.jsxs)(WU.W, {
                    className: "FeaturedGamesPopupSlotButton",
                    onClick: () => {
                      xU(UU.slotId, null)
                    },
                    disabled: AU,
                    children: [(0, QU.jsx)(TU.c, {
                      name: "xmark"
                    }), " Clear"]
                  })]
                })]
              }, UU.slotId)
            }))
          }), (0, QU.jsx)("p", {
            className: "FeaturedGamesPopupHint",
            children: "A game leaves its slot once it ranks higher on its own."
          })]
        })]
      })
    }
    var Cu = FU(6256),
      vu = FU(6108),
      iu = FU(5441);
    const su = 8,
      Gu = 12;

    function Pu(UU) {
      let {
        customLobbies: uU,
        favouriteLobbies: FU,
        toggleLikeLobby: tU,
        showReport: aU
      } = UU;
      const [gU, pU] = (0, eU.useState)(su);
      return (0, eU.useEffect)((() => {
        if (gU >= uU.length) return;
        let UU = !0;
        return (0, iu.d)().then((() => {
          UU && pU(gU + Gu)
        })), () => {
          UU = !1
        }
      }), [gU, uU.length]), (0, QU.jsx)(QU.Fragment, {
        children: uU.slice(0, gU).map((UU => (0, QU.jsx)(vu.d, {
          customLobby: UU,
          favouriteLobbies: FU,
          toggleLikeLobby: tU,
          showReport: aU
        }, UU.name)))
      })
    }
    var hu = FU(6110),
      Eu = FU(6122),
      yu = FU(6089),
      cu = FU(5610),
      zu = FU(6205),
      Ju = FU(10947);
    var Su = FU(234);
    const Zu = {
      skyblock: [FU(39495).d]
    };
    var ju = FU(721);
    const Qu = {
      listedVariations: null,
      backgroundImage: gU.q,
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

    function ru(UU, uU) {
      const FU = Wu.f[UU.schematicId];
      return {
        listedVariations: [],
        backgroundImage: (0, gU.f)(UU, "large"),
        badges: [],
        category: UU.gameCategory,
        title: void 0 !== (null === FU || void 0 === FU ? void 0 : FU.title) ? uU(FU.title) : UU.name,
        variationTitle: null,
        description: void 0 !== (null === FU || void 0 === FU ? void 0 : FU.description) ? uU(FU.description) : UU.description,
        ownerSocialPreviewWithoutLocation: "owner" in UU ? UU.owner : null,
        ccu: UU.ccu,
        favourites: UU.favourites,
        isFavourite: null,
        useRejoinLastLobbyButton: "persistWorld" in UU ? UU.persistWorld : null,
        showWorldsInsteadOfCustomLobbies: !1,
        canCreateCustomLobbies: !0,
        countdownInformation: null
      }
    }

    function Iu(UU) {
      var uU, FU, tU;
      return null !== (uU = null !== (FU = (0, Su.j)() ? function(UU) {
        for (const [uU, FU] of Object.entries(Zu)) {
          const tU = [uU, ...FU.map((UU => (0, pu.Xb)(uU, UU)))];
          if (tU.includes(UU)) return tU
        }
        return null
      }(UU) : null) && void 0 !== FU ? FU : null === (tU = Wu.c[UU]) || void 0 === tU ? void 0 : tU.listedVariations) && void 0 !== uU ? uU : null
    }
    const ku = (0, Ku.d)() ? (0, eU.lazy)((() => Promise.all([FU.e(277), FU.e(337), FU.e(276), FU.e(279), FU.e(253)]).then((() => FU(54271))))) : null;

    function Bu() {
      const {
        gameNameWithVariation: UU
      } = (0, VU.D)();
      if ((0, eU.useEffect)(cu.o, []), UU && (0, au.t)(UU)) return (0, QU.jsx)(Mu, {
        urlId: UU
      }, UU);
      const uU = UU && (0, gu.g)(UU) ? UU : "firstParty";
      return (0, QU.jsx)(Ru, {}, uU)
    }

    function Mu(UU) {
      let {
        urlId: uU
      } = UU;
      const {
        t: FU
      } = (0, NU.C)(), {
        userContext: tU,
        isUserContextUpdating: aU
      } = (0, iU.b)(), gU = (0, eU.useMemo)((() => (0, YU.f)(uU)), [uU]);
      (0, eU.useMemo)((() => {
        if (null === gU) return;
        const UU = mU.userContextManager.peekCurrentUserContext();
        (null !== UU ? cU.e.getGame(UU, gU.schematicId) : mU.userContextManager.getCurrentUserContext().then((UU => cU.e.getGame(UU, gU.schematicId)))).catch((UU => {
          null === (0, cU.j)(UU) && console.error(`Failed to get the custom game ${gU.schematicId}`, UU), (0, YU.e)(uU)
        }))
      }), [gU, uU]);
      const [pU, nU] = (0, eU.useState)(null), dU = (0, wU.e)();
      (0, eU.useEffect)((() => {
        if (null !== gU || aU) return;
        let UU = !0;
        return cU.e.getGameByUrlId(tU, uU).then((tU => {
          UU && (tU.takenDown ? Xu(FU, tU) : nU({
            urlId: uU,
            game: tU
          }))
        })).catch((tU => {
          const aU = null !== (0, cU.j)(tU);
          aU || console.error(`Failed to find the custom game with urlId ${uU}`, tU), UU && (aU ? Xu(FU, null) : (0, DU.navigateToHomePage)())
        })), () => {
          UU = !1
        }
      }), [uU, gU, aU, tU, FU]);
      const AU = null !== gU && void 0 !== gU ? gU : (null === pU || void 0 === pU ? void 0 : pU.urlId) === uU ? pU.game : null;
      return null === AU ? (0, QU.jsx)(SU.d, {}) : dU ? (0, QU.jsx)(Ru, {
        gameNameWithVariation: (0, gu.t)(AU.schematicId),
        knownCustomGame: AU
      }, AU.schematicId) : null
    }

    function Xu(UU, uU) {
      (0, DU.navigateToHomePage)(), (0, Ju.g)(UU, uU)
    }

    function Ru(UU) {
      var uU, FU, pU, KU, yU, zU, JU, SU;
      let {
        gameNameWithVariation: jU,
        knownCustomGame: rU = null
      } = UU;
      const {
        t: IU
      } = (0, NU.C)();
      (0, ou.l)();
      const BU = (0, ou.p)(),
        {
          userContext: XU,
          isUserContextUpdating: RU
        } = (0, iU.b)(),
        fU = (0, yu.g)(),
        lU = (0, DU.useNavigatePreserveSearch)(),
        mU = (0, VU.D)(),
        wU = (0, eU.useMemo)((() => jU ? {
          gameNameWithVariation: jU
        } : mU), [jU, mU]),
        YU = (0, du.c)(wU),
        uu = (0, eU.useMemo)((() => {
          const UU = function(UU) {
            var uU, FU;
            const tU = Iu(UU);
            if (!tU || 0 === tU.length || tU.includes(UU)) return UU;
            const aU = dU.g.getItem((0, qU.m)(UU));
            if (aU && tU.includes(aU)) return aU;
            return null !== (uU = null === (FU = Wu.c[UU]) || void 0 === FU ? void 0 : FU.defaultListedVariation) && void 0 !== uU ? uU : tU[0]
          }(YU.gameNameWithVariation);
          return UU === YU.gameNameWithVariation ? YU : {
            ...YU,
            gameNameWithVariation: UU
          }
        }), [YU]);
      (0, eU.useEffect)((() => {
        const UU = YU.gameNameWithVariation;
        uu.gameNameWithVariation !== UU && UU !== (0, pu.Yb)(UU) && lU((0, MU.A)(uu.gameNameWithVariation), {
          replace: !0
        })
      }), [uu.gameNameWithVariation, YU.gameNameWithVariation, lU]);
      const [au, Ku] = (0, eU.useState)(""), eu = eU.useRef(null), [bu, iu] = (0, eU.useState)(), su = (0, gu.g)(uu.gameNameWithVariation), Gu = (0, eU.useMemo)((() => su ? null : function(UU, uU, FU) {
        var tU, aU;
        const pU = Wu.c[UU];
        return (0, ju.Q)(pU) ? null : {
          listedVariations: Iu(UU),
          backgroundImage: (0, gU.l)(UU, (0, gU.c)(pU)),
          badges: (0, AU.filterBadges)(pU.badges),
          category: pU.type,
          title: FU(pU.title),
          variationTitle: pU.variationTitle ? FU(pU.variationTitle) : null,
          description: FU(pU.description),
          ownerSocialPreviewWithoutLocation: null,
          ccu: null !== uU ? null !== (tU = uU[UU]) && void 0 !== tU ? tU : 0 : null,
          favourites: null,
          isFavourite: null,
          useRejoinLastLobbyButton: pU.useRejoinLastLobbyButton,
          showWorldsInsteadOfCustomLobbies: pU.showWorldsInsteadOfCustomLobbies,
          canCreateCustomLobbies: null === (aU = pU.canCreateCustomLobbies) || void 0 === aU || aU,
          countdownInformation: (0, qU.j)(UU)
        }
      }(uu.gameNameWithVariation, BU, IU)), [su, uu.gameNameWithVariation, BU, IU]), [cu, Ju] = (0, eU.useState)(!1), [Su, Zu] = (0, eU.useState)(null), [Bu, Mu] = (0, eU.useState)((() => rU ? ru(rU, IU) : Qu)), Ru = null !== Gu && void 0 !== Gu ? Gu : Bu, [lu] = (0, eU.useState)(Ru === Qu), Ou = (0, aU.g)(Ru.backgroundImage, {
        keepPrevious: !0,
        decode: !0
      }), {
        recentlyPlayedPublicLobbies: Tu,
        recentlyPlayedCustomLobbies: Hu
      } = (0, eU.useMemo)((() => function(UU, uU, FU, tU) {
        var aU;
        const gU = UU => {
            const FU = (0, gu.o)(UU),
              tU = uU.find((uU => "custom" === uU.type ? uU.schematicId === FU : uU.gameNameWithVariation === UU));
            return tU ? [...tU.recentLobbies] : []
          },
          pU = (0, AU.getRecentGameNameWithVariationLobbiesKey)(UU),
          nU = null !== (aU = dU.g.getItem(pU)) && void 0 !== aU ? aU : [],
          NU = [...gU(UU), ...nU],
          oU = [];
        for (const dU of NU)(0, xu.I)(dU) && !oU.includes(dU) && oU.push(dU);
        let WU = NU;
        if (FU) {
          const UU = gU("classic_worlds"),
            uU = NU.filter((uU => !UU.includes(uU)));
          WU = [...UU, ...uU]
        }
        const KU = [],
          xU = !1 === tU ? [] : WU;
        for (const dU of xU)(0, xu.I)(dU) || KU.includes(dU) || KU.push(dU);
        return {
          recentlyPlayedPublicLobbies: oU,
          recentlyPlayedCustomLobbies: KU
        }
      }(uu.gameNameWithVariation, fU, Ru.showWorldsInsteadOfCustomLobbies, Ru.canCreateCustomLobbies)), [uu.gameNameWithVariation, fU, Ru.showWorldsInsteadOfCustomLobbies, Ru.canCreateCustomLobbies]), [mu, wu] = (0, eU.useState)(!0), [Yu, Vu] = (0, eU.useState)([]), [Du, UF] = (0, eU.useState)(null), [uF, FF] = (0, eU.useState)("explore"), tF = (0, eU.useRef)(!1), aF = (0, eU.useCallback)((UU => {
        (0, bU.unstable_batchedUpdates)((() => {
          iu(UU), Mu((uU => ({
            ...ru(UU, IU),
            isFavourite: uU.isFavourite
          })))
        }))
      }), [IU]);
      (0, eU.useEffect)((() => {
        null === Au.d.get("gameEntrySource") && (0, Au.k)("gameInformationPageDirect")
      }), []);
      const gF = (0, eU.useRef)(null);
      (0, eU.useEffect)((() => {
        const UU = UU => {
            gF.current = UU.target instanceof Element ? UU.target.closest("a, button") : null
          },
          uU = UU => {
            "Tab" === UU.key && (gF.current = null)
          };
        return document.addEventListener("pointerdown", UU, !0), document.addEventListener("keydown", uU, !0), () => {
          document.removeEventListener("pointerdown", UU, !0), document.removeEventListener("keydown", uU, !0)
        }
      }), []), (0, sU.b)("Enter", (UU => {
        const uU = UU.target instanceof Element ? UU.target : null;
        if (UU.defaultPrevented || null !== uU && void 0 !== uU && uU.closest("input, textarea, select")) return;
        const FU = null === uU || void 0 === uU ? void 0 : uU.closest("a, button");
        FU && FU !== gF.current || (UU.preventDefault(), eF())
      })), (0, GU.e)(DU.navigateToHomePage);
      const pF = Tu.length > 0 || Hu.length > 0,
        nF = Tu[0],
        NF = !Ru.useRejoinLastLobbyButton || 0 === Tu.length,
        dF = su && null === Ru.ownerSocialPreviewWithoutLocation,
        AF = XU.getPlayerName() === (null === bu || void 0 === bu || null === (uU = bu.owner) || void 0 === uU ? void 0 : uU.name),
        oF = null !== (FU = null === (pU = Ru.badges.find((UU => "event" === UU.type))) || void 0 === pU ? void 0 : pU.event) && void 0 !== FU ? FU : null,
        WF = NF ? WU.r : WU.f,
        KF = function(UU, uU, FU, tU) {
          const aU = void 0 === uU || FU ? null : tU("homePage:rejoinLobbyNumber", {
            number: uU
          });
          return UU.length > 0 ? {
            target: UU,
            label: tU("general:join"),
            reserveLabel: aU
          } : {
            target: uU,
            label: null !== aU && void 0 !== aU ? aU : tU("general:join"),
            reserveLabel: null
          }
        }(au, nF, !NF, IU),
        xF = (0, QU.jsx)(oU.e, {
          tooltipInner: (0, QU.jsx)("div", {
            children: IU("homePage:quickPlayInfo")
          }),
          hoverOnly: !0,
          children: (0, QU.jsx)(WF, {
            className: "GameInformationButton",
            padDefaultFocus: NF,
            showPress: !0,
            onClick: () => {
              eF()
            },
            children: (0, QU.jsxs)("div", {
              className: "GameInformationButtonInner",
              children: [NF && (0, QU.jsxs)(QU.Fragment, {
                children: [(0, QU.jsx)(TU.c, {
                  name: "play"
                }), " "]
              }), IU("homePage:quickPlay")]
            })
          })
        });
      (0, eU.useEffect)((() => {
        if (!su || RU) return;
        let UU = !0;
        const uU = (0, gu.o)(uu.gameNameWithVariation);
        return cU.e.getGame(XU, uU).then((uU => {
          UU && (uU.takenDown ? Zu({
            ownGame: uU
          }) : aF(uU))
        })).catch((uU => {
          const FU = null !== (0, cU.j)(uU);
          FU || console.error("Failed to get Custom Game information", uU), UU && (FU ? Zu({
            ownGame: null
          }) : (0, DU.navigateToHomePage)())
        })), cU.e.getFavouriteGames(XU).then((FU => {
          UU && Mu((UU => ({
            ...UU,
            isFavourite: FU.includes(uU)
          })))
        })).catch((uU => {
          console.error("Failed to get favourite games", uU), UU && Ju(!0)
        })), () => {
          UU = !1
        }
      }), [su, RU, uu.gameNameWithVariation, aF, XU]), (0, eU.useEffect)((() => {
        null !== Su && Xu(IU, Su.ownGame)
      }), [Su, IU]);
      const LF = !su && null === Gu;

      function eF(UU) {
        (0, zu.g)(), lU((0, CU.c)(uu.gameNameWithVariation, UU))
      }(0, eU.useEffect)((() => {
        LF && (0, DU.navigateToHomePage)()
      }), [LF]), (0, eU.useEffect)((() => {
        if (!1 === Ru.canCreateCustomLobbies) return;
        let UU = !0;
        return null !== Ru.showWorldsInsteadOfCustomLobbies && !1 === RU && (wu(!0), cU.e.getFavouriteLobbies(XU).then((UU => {
          UF(UU)
        })), cU.e.getOpenCustomLobbies(XU, {
          gameNameWithVariation: Ru.showWorldsInsteadOfCustomLobbies ? "classic" : uu.gameNameWithVariation,
          onlyOwnedLobbies: "owned" === uF,
          onlyFavouriteLobbies: "favourite" === uF
        }).then((uU => {
          UU && (0, bU.unstable_batchedUpdates)((() => {
            Vu(uU), wu(!1)
          }))
        })).catch((uU => {
          console.error("Failed to get open custom lobbies", uU), UU && wu(!1)
        }))), () => {
          UU = !1
        }
      }), [RU, uu, uF, Ru.showWorldsInsteadOfCustomLobbies, Ru.canCreateCustomLobbies, XU]);
      const bF = (0, eU.useCallback)((async UU => {
          try {
            if (!Du) return;
            Du.includes(UU) ? (cU.e.unfavouriteLobby(XU, UU), UF(Du.filter((uU => uU !== UU)))) : (cU.e.favouriteLobby(XU, UU).catch((UU => {
              console.error("Failed to favourite lobby", UU)
            })), UF([...Du, UU]))
          } catch (uU) {
            console.error("Failed to like lobby", uU)
          }
        }), [XU, Du]),
        qF = (null === bu || void 0 === bu ? void 0 : bu.schematicId) === (0, gu.o)(YU.gameNameWithVariation) ? bu : null,
        CF = qF && (0, MU.J)(YU.gameNameWithVariation, (UU => IU(UU)), qF);
      (0, Uu.f)(qF && (0, MU.A)(YU.gameNameWithVariation, qF));
      const vF = HU.featureFlags.canUseCustomLobbies && !0 === Ru.canCreateCustomLobbies,
        iF = (0, QU.jsx)("div", {
          className: "GameInformationPageContentAnchor",
          children: (0, QU.jsx)(OU, {
            gameNameWithVariation: uu.gameNameWithVariation
          })
        });
      return (0, QU.jsx)(QU.Fragment, {
        children: (0, QU.jsxs)("article", {
          className: xU()("GameInformation", {
            GameInformationFadeIn: lu,
            GameInformationReleaseCountdown: "releaseCountdown" === (null === (KU = Ru.countdownInformation) || void 0 === KU ? void 0 : KU.type)
          }),
          children: [CF && (0, QU.jsx)(vU.c, {
            meta: CF
          }), (0, QU.jsxs)("div", {
            className: "GameInformationInner",
            children: [(0, QU.jsxs)("div", {
              className: "GameInformationTop",
              children: [(0, QU.jsxs)("div", {
                className: "GameInformationTopBackgroundContainer",
                children: [(0, QU.jsx)("div", {
                  className: "GameInformationTopBackgroundColor"
                }), (0, QU.jsx)("div", {
                  className: xU()("GameInformationTopBackgroundImage", nU.f),
                  style: (0, nU.d)(Ou),
                  children: (0, QU.jsx)(nU.c, {
                    image: Ou
                  })
                })]
              }), (0, QU.jsxs)("div", {
                className: "GameInformationTopLeft",
                children: [(0, QU.jsx)(Cu.b, {}), (0, QU.jsxs)("div", {
                  className: "GameInformationTopLeftBody",
                  children: [(0, QU.jsxs)("div", {
                    className: "GameInformationHeader",
                    children: [(0, QU.jsxs)("div", {
                      className: xU()("GameInformationHeaderTagList", {
                        GameInformationHeaderTagListPending: dF
                      }),
                      children: [Ru.badges.map((UU => (0, QU.jsx)("div", {
                        className: `GameInformationHeaderTag AnimFadeInScaleUp ${UU.type}`,
                        children: (0, QU.jsx)(EU.b, {
                          badge: UU
                        })
                      }, UU.type))), su && (0, QU.jsx)("div", {
                        className: "GameInformationHeaderTag playerCrafted AnimFadeInScaleUp",
                        children: (0, QU.jsx)(hU.c, {
                          text: (0, tU.qb)({
                            type: "playerCrafted"
                          })
                        })
                      }), Ru.category && (0, QU.jsx)("div", {
                        className: "GameInformationHeaderTag CustomGameCategory AnimFadeInScaleUp",
                        children: (0, QU.jsx)(hU.c, {
                          text: [{
                            str: (0, tU.ub)(Ru.category).toUpperCase()
                          }]
                        })
                      }), null !== Ru.ccu && (0, QU.jsxs)("div", {
                        className: "CustomGameChip CustomGameChipCcu AnimFadeIn",
                        children: [(0, QU.jsx)(TU.c, {
                          name: "user"
                        }), (0, xu.P)(Ru.ccu), " online"]
                      }), null !== Ru.ownerSocialPreviewWithoutLocation && (0, QU.jsxs)("div", {
                        className: "CustomGameChip CustomGameChipOwner AnimFadeIn",
                        children: [(0, QU.jsx)("span", {
                          children: "Made by"
                        }), (0, QU.jsx)(ZU.d, {
                          playerSocialPreview: {
                            ...Ru.ownerSocialPreviewWithoutLocation,
                            location: {
                              status: "offline"
                            }
                          },
                          showLocation: !1,
                          linkToProfile: !0
                        })]
                      }), dF && (0, QU.jsxs)("div", {
                        className: "CustomGameChip CustomGameChipOwner",
                        children: [(0, QU.jsx)("span", {
                          children: "Made by"
                        }), (0, QU.jsx)("div", {
                          className: "CustomGameChipOwnerPlaceholder"
                        })]
                      }), null !== Ru.favourites && (null !== Ru.isFavourite || su && !cu) && (0, QU.jsx)(WU.F, {
                        onClick: () => {
                          ! function() {
                            if (!0 !== tF.current && (tF.current = !0, null !== Ru.isFavourite)) {
                              const UU = (0, gu.o)(uu.gameNameWithVariation);
                              let uU;
                              Ru.isFavourite ? (uU = -1, cU.e.unfavouriteGame(XU, UU).catch((UU => {
                                console.error("Failed to get unfavourite game", UU)
                              })).finally((() => {
                                tF.current = !1
                              }))) : (uU = 1, cU.e.favouriteGame(XU, UU).catch((UU => {
                                console.error("Failed to get favourite game", UU)
                              })).finally((() => {
                                tF.current = !1
                              }))), Mu((UU => ({
                                ...UU,
                                isFavourite: !UU.isFavourite
                              }))), Mu((UU => ({
                                ...UU,
                                favourites: UU.favourites + uU
                              })))
                            }
                          }()
                        },
                        isLiked: null !== (yU = Ru.isFavourite) && void 0 !== yU && yU,
                        disabled: null === Ru.isFavourite,
                        className: xU()("CustomGameChip AnimFadeIn", {
                          CustomGameChipPending: null === Ru.isFavourite
                        })
                      }, null === Ru.isFavourite ? "pending" : "known"), su && !dF && HU.featureFlags.useSocialFeatures && !AF && (0, QU.jsx)(hu.b, {
                        targetType: "customGame",
                        targetId: (0, gu.o)(uu.gameNameWithVariation),
                        className: "CustomGameChip AnimFadeIn"
                      }), (XU.playerHasRank("developer") || XU.playerHasRank("admin") && AF) && (0, QU.jsxs)(WU.r, {
                        className: "CustomGameChip AnimFadeIn",
                        onClick: () => {
                          lU((0, Nu.s)((0, nu.f)(uu.gameNameWithVariation, !0)))
                        },
                        children: [(0, QU.jsx)(TU.c, {
                          name: "star-christmas"
                        }), " ", IU("studio:viewInStudio")]
                      }), su && XU.playerHasRank("developer") && (0, QU.jsxs)(WU.f, {
                        className: "CustomGameChip AnimFadeIn",
                        onClick: () => {
                          (0, Lu.b)({
                            schematicId: (0, gu.o)(uu.gameNameWithVariation),
                            canOverride: !0
                          })
                        },
                        children: [(0, QU.jsx)(TU.c, {
                          name: "circle-info"
                        }), " Approval Info"]
                      }), su && XU.playerHasRank("developer") && (0, QU.jsxs)(WU.f, {
                        className: "CustomGameChip AnimFadeIn",
                        onClick: () => {
                          Fu.NotificationProvider.showCustomPopup({
                            body: () => (0, QU.jsx)(qu, {
                              schematicId: (0, gu.o)(uu.gameNameWithVariation),
                              gameName: Ru.title
                            }),
                            middleScreenPopupClassName: "FeaturedGamesPopup",
                            onClose: () => {},
                            unlockPointerKey: "featuredGamesPopup"
                          })
                        },
                        children: [(0, QU.jsx)(TU.c, {
                          name: "star"
                        }), " Featured Games"]
                      }), "updateCountdown" === (null === (zU = Ru.countdownInformation) || void 0 === zU ? void 0 : zU.type) && (0, QU.jsxs)("div", {
                        className: "CustomGameChip GameChipUpdateCountdown AnimFadeIn",
                        children: [(0, QU.jsxs)("div", {
                          className: "GameChipUpdateCountdownTop",
                          children: ["Update in ", (0, QU.jsx)(PU.c, {
                            toTime: Ru.countdownInformation.countdownToTime
                          })]
                        }), (0, QU.jsx)("div", {
                          className: "GameChipUpdateCountdownBottom",
                          children: Ru.countdownInformation.previewText
                        })]
                      })]
                    }, dF ? "pending" : "shown"), (0, QU.jsxs)("header", {
                      className: "GameInformationTitle",
                      children: [(0, QU.jsx)("div", {
                        className: "GameInformationTitleAndChips",
                        children: (0, QU.jsxs)("h1", {
                          className: "GameInformationTitleText FullyFancyText",
                          children: [Ru.title, " ", Ru.variationTitle && (null === (JU = Wu.c[uu.gameNameWithVariation]) || void 0 === JU ? void 0 : JU.variationThumbnailUseBigRatio) && (0, QU.jsx)("span", {
                            className: "GameInformationTitleVariation",
                            children: Ru.variationTitle
                          })]
                        })
                      }), Ru.listedVariations && Ru.listedVariations.length > 1 && (0, QU.jsx)("div", {
                        className: xU()("GameInformationVariationList", {
                          GameInformationVariationListBig: null === (SU = Wu.c[uu.gameNameWithVariation]) || void 0 === SU ? void 0 : SU.variationThumbnailUseBigRatio
                        }),
                        children: Ru.listedVariations.map((UU => {
                          var uU, FU;
                          return (0, QU.jsxs)(fu, {
                            variation: UU,
                            isSelected: uu.gameNameWithVariation === UU,
                            children: [null !== BU && (0, QU.jsx)("div", {
                              className: "GameInformationVariationCCU AnimFadeIn",
                              children: (0, QU.jsxs)("div", {
                                className: "GameInformationVariationCCUInner",
                                children: [(0, QU.jsx)(TU.c, {
                                  name: "user"
                                }), " ", (0, xu.P)(null !== (uU = BU[UU]) && void 0 !== uU ? uU : 0)]
                              })
                            }), (0, QU.jsx)("div", {
                              className: "GameInformationVariationTitle SmallTextBold",
                              children: IU(null !== (FU = Wu.c[UU].variationTitle) && void 0 !== FU ? FU : Wu.c[UU].title)
                            }), (0, QU.jsx)("div", {
                              className: "ThumbnailBadgesContainer",
                              children: (0, AU.filterBadges)(Wu.c[UU].badges).map((UU => (0, QU.jsx)("div", {
                                className: "ThumbnailBadgeContainer " + UU.type,
                                children: (0, QU.jsx)("div", {
                                  className: "ThumbnailBadgeMain",
                                  children: (0, QU.jsx)(EU.b, {
                                    badge: UU
                                  })
                                })
                              }, UU.type)))
                            })]
                          }, UU)
                        }))
                      })]
                    }), Ru.description && (0, QU.jsx)("p", {
                      className: "GameInformationDescription",
                      children: Ru.description
                    })]
                  }), (0, QU.jsxs)("div", {
                    className: "GameInformationButtonRows",
                    children: [(0, QU.jsxs)("div", {
                      className: "GameInformationButtonRow GameInformationButtonRowPrimary",
                      children: [!NF && (0, QU.jsx)(oU.e, {
                        tooltipInner: (0, QU.jsx)("div", {
                          children: IU("homePage:rejoinLobbyNumberInfo")
                        }),
                        hoverOnly: !0,
                        children: (0, QU.jsx)(WU.r, {
                          className: "GameInformationButton",
                          padDefaultFocus: !0,
                          showPress: !0,
                          onClick: () => {
                            eF(nF)
                          },
                          children: (0, QU.jsxs)("div", {
                            className: "GameInformationButtonInner",
                            children: [(0, QU.jsx)(TU.c, {
                              name: "play"
                            }), " ", IU("homePage:rejoinLobbyNumber", {
                              number: nF
                            })]
                          })
                        })
                      }), NF && xF]
                    }), (0, QU.jsxs)("div", {
                      className: "GameInformationButtonRow GameInformationButtonRowSecondary",
                      children: [!NF && xF, (0, QU.jsxs)("div", {
                        className: "JoinLobbyContainer",
                        children: [(0, QU.jsx)(TU.c, {
                          name: "magnifying-glass",
                          className: "JoinLobbyInputIcon"
                        }), (0, QU.jsx)(LU.c, {
                          className: "JoinLobbyInput",
                          placeholderText: IU("homePage:lobbyName"),
                          maxLength: xu.M,
                          domRef: eu,
                          onValueChange: UU => {
                            UU = (0, xu.xb)(UU), Ku(UU)
                          },
                          onEnter: () => {
                            eF(KF.target)
                          }
                        }), (0, QU.jsx)(WU.f, {
                          className: "JoinLobbyButton",
                          showPress: !0,
                          onClick: () => {
                            eF(KF.target)
                          },
                          children: (0, QU.jsxs)("span", {
                            className: "JoinLobbyButtonLabels",
                            children: [(0, QU.jsx)("span", {
                              children: KF.label
                            }), null !== KF.reserveLabel && (0, QU.jsx)("span", {
                              className: "JoinLobbyButtonLabelReserve",
                              "aria-hidden": "true",
                              children: KF.reserveLabel
                            })]
                          })
                        })]
                      })]
                    }), (0, QU.jsxs)("section", {
                      className: xU()("LobbyCollection RecentLobbyCollection", {
                        LobbyCollectionHidden: !pF
                      }),
                      children: [(0, QU.jsx)("div", {
                        className: "LobbyCollectionHeader RecentLobbyCollectionHeader",
                        children: (0, QU.jsxs)("div", {
                          className: "LobbyCollectionTitle",
                          children: [(0, QU.jsx)(TU.c, {
                            name: "clock-rotate-left"
                          }), pF && (0, QU.jsx)("h2", {
                            className: "VisuallyHidden",
                            children: IU("homePage:recentlyPlayedLobbies")
                          })]
                        })
                      }), (0, QU.jsx)(Eu.d, {
                        lobbyGroups: [Tu, Hu],
                        onLobbyClick: UU => {
                          eF(UU)
                        },
                        keyPrefix: uu.gameNameWithVariation
                      })]
                    })]
                  })]
                })]
              }), Ru.description && (0, QU.jsx)("p", {
                className: "GameInformationDescription GameInformationDescriptionBelow",
                children: Ru.description
              }), null !== oF && (0, QU.jsx)(kU, {
                eventName: oF,
                children: ku && !su && (0, QU.jsx)(eU.Suspense, {
                  fallback: null,
                  children: (0, QU.jsx)(ku, {
                    gameNameWithVariation: uu.gameNameWithVariation,
                    inEventPanel: !0
                  })
                })
              }), ku && null === oF && !su && (0, QU.jsx)(eU.Suspense, {
                fallback: null,
                children: (0, QU.jsx)(ku, {
                  gameNameWithVariation: uu.gameNameWithVariation,
                  inEventPanel: !1
                })
              })]
            }), vF && (0, QU.jsx)("div", {
              className: "GameInformationBottom",
              children: (0, QU.jsxs)("section", {
                className: "LobbyCollection",
                children: [(0, QU.jsxs)("div", {
                  className: xU()("LobbyCollectionHeader", {
                    SandboxWorldsLobbyCollectionHeader: !0 === Ru.showWorldsInsteadOfCustomLobbies
                  }),
                  children: [!0 === Ru.showWorldsInsteadOfCustomLobbies && (0, QU.jsxs)("h2", {
                    className: "LobbyCollectionTitle",
                    children: [(0, QU.jsx)(TU.c, {
                      name: "planet-ringed",
                      kit: "duotone"
                    }), (0, QU.jsxs)("div", {
                      className: "LobbyCollectionTitleText",
                      children: [(0, QU.jsx)("div", {
                        className: "LobbyCollectionTitleTextBackground"
                      }), IU("game:worlds")]
                    })]
                  }), !1 === Ru.showWorldsInsteadOfCustomLobbies && (0, QU.jsxs)("h2", {
                    className: "LobbyCollectionTitle",
                    children: [(0, QU.jsx)(TU.c, {
                      name: "joystick"
                    }), (0, QU.jsxs)("div", {
                      className: "LobbyCollectionTitleText",
                      children: [(0, QU.jsx)("div", {
                        className: "LobbyCollectionTitleTextBackground"
                      }), IU("homePage:customLobbies")]
                    })]
                  }), (0, QU.jsx)(WU.bb, {
                    onClick: () => {
                      FF("explore")
                    },
                    active: "explore" === uF,
                    children: IU("general:explore")
                  }), (0, QU.jsx)(WU.bb, {
                    onClick: () => {
                      FF("favourite")
                    },
                    active: "favourite" === uF,
                    children: IU("homePage:favouriteLobbies")
                  }), (0, QU.jsx)(WU.bb, {
                    onClick: () => {
                      FF("owned")
                    },
                    active: "owned" === uF,
                    children: IU("homePage:ownedLobbies")
                  })]
                }), (0, QU.jsxs)("div", {
                  className: "CustomLobbyList",
                  children: [(0, QU.jsxs)("div", {
                    className: "CustomLobbyListInner",
                    children: [(0, QU.jsx)(vu.b, {
                      label: "Create",
                      onClick: () => {
                        Fu.NotificationProvider.showCustomPopup({
                          body: UU => (0, QU.jsx)(tu.CreateCustomLobby, {
                            gameNameWithVariation: uu.gameNameWithVariation,
                            close: UU
                          }),
                          middleScreenPopupClassName: "CreateCustomLobbyPopup"
                        })
                      }
                    }), !0 === mu && (0, QU.jsx)(vu.f, {}), !1 === mu && (0, QU.jsx)(Pu, {
                      customLobbies: Yu,
                      favouriteLobbies: Du,
                      toggleLikeLobby: bF,
                      showReport: HU.featureFlags.useSocialFeatures && "owned" !== uF
                    })]
                  }), iF]
                })]
              })
            })]
          }), !vF && iF]
        })
      })
    }

    function fu(UU) {
      let {
        variation: uU,
        isSelected: FU,
        children: tU
      } = UU;
      const NU = Wu.c[uU],
        AU = (0, gU.l)(uU, (0, gU.p)(NU)),
        oU = (0, aU.g)(AU),
        WU = (0, pU.f)([(0, gU.j)(uU, (0, gU.c)(NU))]);
      return (0, QU.jsxs)(DU.LinkPreserveSearch, {
        to: (0, MU.A)(uU),
        replace: !0,
        className: xU()("GameInformationVariation", nU.f, {
          SelectedGameInformationVariation: FU
        }),
        onClick: UU => {
          if (!(0, uu.e)(UU)) return;
          const FU = (0, qU.m)(uU);
          dU.g.setItem(FU, uU)
        },
        onMouseEnter: WU.start,
        onMouseLeave: WU.cancel,
        onFocus: WU.start,
        onBlur: WU.cancel,
        style: (0, nU.d)(oU),
        children: [(0, QU.jsx)(nU.c, {
          image: oU
        }), tU]
      })
    }
  },
  8179: (UU, uU, FU) => {
    FU.d(uU, {
      b: () => qU
    });
    var tU = FU(55),
      aU = FU(1796),
      gU = FU(1849),
      pU = FU(2734),
      nU = FU(1342),
      NU = FU(1811),
      dU = FU(1679),
      AU = FU(1712),
      oU = FU(1331),
      WU = FU.n(oU),
      KU = FU(8176),
      xU = FU(1548);

    function LU(UU) {
      let {
        info: uU,
        className: FU
      } = UU;
      const {
        statusText: tU,
        rowText: aU
      } = (0, KU.e)();
      return (0, xU.jsxs)("div", {
        className: WU()("GameApprovalInfoDetails", FU),
        children: [(0, xU.jsxs)("div", {
          className: WU()("GameApprovalInfoSummary", uU.overallPassed ? "Passed" : "Failed"),
          children: [(0, xU.jsx)(AU.c, {
            name: uU.overallPassed ? "circle-check" : "circle-xmark"
          }), (0, xU.jsx)("span", {
            children: tU(uU.status)
          })]
        }), uU.rows.length > 0 && (0, xU.jsx)("div", {
          className: "GameApprovalInfoRows",
          children: uU.rows.map((UU => {
            const {
              label: uU,
              value: FU
            } = aU(UU);
            return (0, xU.jsxs)("div", {
              className: WU()("GameApprovalInfoRow", UU.passed ? "Passed" : "Failed"),
              children: [(0, xU.jsx)(AU.c, {
                name: UU.passed ? "check" : "xmark"
              }), (0, xU.jsxs)("div", {
                className: "GameApprovalInfoRowText",
                children: [(0, xU.jsx)("div", {
                  className: "GameApprovalInfoRowLabel",
                  children: uU
                }), null !== FU && (0, xU.jsx)("div", {
                  className: "GameApprovalInfoRowValue",
                  children: FU
                })]
              })]
            }, UU.kind)
          }))
        })]
      })
    }
    var eU = FU(1424),
      bU = FU(1667);

    function qU(UU) {
      bU.NotificationProvider.showCustomPopup({
        body: () => (0, xU.jsx)(CU, {
          ...UU
        }),
        middleScreenPopupClassName: "ApprovalInfoPopup",
        onClose: () => {},
        unlockPointerKey: "approvalInfoPopup"
      })
    }

    function CU(UU) {
      let {
        schematicId: uU,
        canOverride: FU,
        onApprovalChanged: oU
      } = UU;
      const {
        t: WU
      } = (0, eU.C)(), {
        userContext: KU
      } = (0, nU.b)(), bU = (0, pU.c)(), [qU, CU] = (0, tU.useState)(null), [vU, iU] = (0, tU.useState)(null), [sU, GU] = (0, tU.useState)(!1), PU = (0, tU.useCallback)((() => {
        iU(null), gU.e.getGameApprovalInfo(KU, uU).then((UU => {
          bU.current && CU(UU)
        })).catch((UU => {
          console.error("Failed to get game approval info", UU), bU.current && iU(WU("studio:approvalLoadFailed"))
        }))
      }), [KU, uU, bU, WU]);
      (0, tU.useEffect)((() => {
        PU()
      }), [PU]);
      const hU = UU => {
        sU || (GU(!0), gU.e.setGameApproval(KU, uU, UU).then((() => {
          null === oU || void 0 === oU || oU(), bU.current && PU()
        })).catch((UU => {
          console.error("Failed to set game approval", UU)
        })).finally((() => {
          bU.current && GU(!1)
        })))
      };
      return (0, xU.jsxs)("div", {
        className: "ApprovalInfoPopupBody",
        children: [(0, xU.jsx)("h1", {
          className: "ApprovalInfoPopupTitle",
          children: WU("studio:approvalTitle")
        }), !qU && !vU && (0, xU.jsx)("div", {
          className: "ApprovalInfoPopupLoader",
          children: (0, xU.jsx)(NU.d, {})
        }), vU && (0, xU.jsx)("div", {
          className: "ApprovalInfoPopupError",
          children: vU
        }), qU && (0, xU.jsxs)(xU.Fragment, {
          children: [(0, xU.jsx)(LU, {
            info: qU
          }), FU && (0, xU.jsxs)("div", {
            className: "ApprovalInfoPopupActions",
            children: [!0 !== qU.manualOverride && (0, xU.jsx)(dU.e, {
              tooltipInner: (0, xU.jsx)("div", {
                children: WU("studio:approvalApproveTooltip")
              }),
              children: (0, xU.jsxs)(aU.r, {
                className: "ApprovalInfoPopupActionButton",
                onClick: () => {
                  hU(!0)
                },
                disabled: sU,
                children: [(0, xU.jsx)(AU.c, {
                  name: "check"
                }), " ", WU("studio:approvalApprove")]
              })
            }), !1 !== qU.manualOverride && (0, xU.jsx)(dU.e, {
              tooltipInner: (0, xU.jsx)("div", {
                children: WU("studio:approvalDenyTooltip")
              }),
              children: (0, xU.jsxs)(aU.W, {
                className: "ApprovalInfoPopupActionButton",
                onClick: () => {
                  hU(!1)
                },
                disabled: sU,
                children: [(0, xU.jsx)(AU.c, {
                  name: "xmark"
                }), " ", WU("studio:approvalDeny")]
              })
            }), null !== qU.manualOverride && (0, xU.jsx)(dU.e, {
              tooltipInner: (0, xU.jsx)("div", {
                children: WU("studio:approvalClearOverrideTooltip")
              }),
              children: (0, xU.jsxs)(aU.f, {
                className: "ApprovalInfoPopupActionButton",
                onClick: () => {
                  hU(null)
                },
                disabled: sU,
                children: [(0, xU.jsx)(AU.c, {
                  name: "arrows-rotate"
                }), " ", WU("studio:approvalClearOverride")]
              })
            })]
          })]
        })]
      })
    }
  },
  8176: (UU, uU, FU) => {
    FU.d(uU, {
      b: () => nU,
      e: () => pU
    });
    var tU = FU(384),
      aU = FU(1424);
    const gU = {
      manuallyApproved: "studio:approvalStatusManuallyApproved",
      manuallyAndAutoApproved: "studio:approvalStatusManuallyAndAutoApproved",
      manuallyDenied: "studio:approvalStatusManuallyDenied",
      autoApproved: "studio:approvalStatusAutoApproved",
      notApproved: "studio:approvalStatusNotApproved",
      notIndexed: "studio:approvalStatusNotIndexed"
    };

    function pU() {
      const {
        t: UU,
        selectedLanguage: uU
      } = (0, aU.C)();
      return {
        statusText: uU => UU(gU[uU]),
        rowText: FU => {
          const gU = (UU, FU) => (0, tU.cb)((0, aU.o)(uU.code, UU), 0, FU),
            pU = (uU, FU) => null === FU ? uU : UU("studio:approvalWithMinDays", {
              value: uU,
              days: FU
            });
          switch (FU.kind) {
            case "ownerAccountAge": {
              const uU = FU.ownerIsLoggedIn ? "studio:approvalAccountAgeLoggedIn" : "studio:approvalAccountAgeNotLoggedIn";
              return {
                label: UU("studio:approvalAccountAgeLabel"),
                value: pU(UU(uU, {
                  age: gU(uU, FU.accountAgeMs)
                }), FU.minAccountAgeDays)
              }
            }
            case "sinceUnbannedOrUnmuted":
              return {
                label: UU("studio:approvalSinceUnbannedLabel"), value: pU(gU("studio:approvalSinceUnbannedLabel", FU.sinceMs), FU.minDays)
              };
            case "reportHold": {
              const {
                detail: uU
              } = FU;
              if (null === uU) return {
                label: UU("studio:approvalUnderInvestigation"),
                value: null
              };
              const tU = uU.weightedReporters.toFixed(1),
                aU = uU.threshold.toFixed(1),
                pU = UU("studio:approvalReportHoldLabel", {
                  hours: uU.windowHours
                });
              if (null === uU.heldUntil) return {
                label: pU,
                value: UU("studio:approvalReportHoldValue", {
                  weightedReporters: tU,
                  threshold: aU
                })
              };
              const nU = "studio:approvalReportHoldValueHeld";
              return {
                label: pU,
                value: UU(nU, {
                  weightedReporters: tU,
                  threshold: aU,
                  time: gU(nU, uU.heldUntil - Date.now())
                })
              }
            }
          }
        }
      }
    }

    function nU(UU) {
      return null === UU.manualOverride && UU.rows.some((UU => "reportHold" === UU.kind && !UU.passed))
    }
  },
  36816: (UU, uU, FU) => {
    FU.d(uU, {
      e: () => gU
    });
    var tU = FU(55),
      aU = FU(5441);

    function gU() {
      const [UU, uU] = (0, tU.useState)(!1);
      return (0, tU.useLayoutEffect)((() => {
        let UU = !0;
        return (0, aU.d)().then((() => {
          UU && uU(!0)
        })), () => {
          UU = !1
        }
      }), []), UU
    }
  },
  10947: (UU, uU, FU) => {
    FU.d(uU, {
      c: () => eU,
      g: () => bU
    });
    var tU = FU(177),
      aU = FU(221),
      gU = FU(1299),
      pU = FU(1314),
      nU = FU(1471),
      NU = FU(2400),
      dU = FU(3755),
      AU = FU(1849),
      oU = FU(1667),
      WU = FU(1345),
      KU = FU(10951),
      xU = FU(1862),
      LU = FU(1887);

    function eU(UU, uU) {
      const FU = !0 === uU.debugResult.gameRefused,
        gU = FU || uU.code === tU.i.REQUEST_TO_MATCHMAKING ? (0, KU.i)(uU.message) : null;
      if (null !== gU) return iU(UU, UU((0, KU.n)(gU)), UU(KU.j[gU])), !0;
      if (FU) return async function(UU) {
        const {
          gameNameWithVariation: uU,
          lobbyName: FU,
          shownLobbyName: tU
        } = NU.gameBridge.latest("connectedGame"), aU = "classic" === uU && (0, nU.A)(FU) ? tU : await (0, dU.h)(UU, uU, FU);
        return "" !== aU ? UU("general:cantJoinGame", {
          game: aU
        }) : UU("general:cantJoinThisGame")
      }(UU).then((FU => {
        iU(UU, FU, uU.message)
      })), !0;
      const {
        joinFailure: pU
      } = uU.debugResult, AU = "refused" === (null === pU || void 0 === pU ? void 0 : pU.at) ? pU.code : null;
      return AU === aU.d.schematicNotPublished.code ? (async function(UU, uU) {
        const FU = qU(),
          tU = await vU(FU);
        if (null === tU || tU.gamePublished || !await async function(UU) {
            const uU = await WU.userContextManager.getCurrentUserContext();
            return !uU.playerHasRank("developer") || uU.getPlayerName() === UU.owner.name
          }(tU)) return void iU(UU, UU("general:cantJoinThisGame"), uU);
        await CU(UU, "rocket-launch", UU("studio:gameNotPublishedTitle", {
          game: tU.name
        }), UU("studio:publishInStudio"), FU)
      }(UU, uU.message), !0) : (AU === aU.d.schematicBanned.code || AU === aU.d.customGameTakenDown.code) && (vU(qU()).then((uU => {
        bU(UU, uU)
      })), !0)
    }

    function bU(UU, uU) {
      !0 !== (null === uU || void 0 === uU ? void 0 : uU.takenDown) ? iU(UU, UU("general:cantJoinThisGame"), aU.d.customGameTakenDown.text) : CU(UU, "lock", UU("studio:gameTakenDownTitle", {
        game: uU.name
      }), UU("studio:viewInStudio"), uU.schematicId)
    }

    function qU() {
      return (0, gU.o)(NU.gameBridge.latest("connectedGame").gameNameWithVariation)
    }
    async function CU(UU, uU, FU, tU, aU) {
      !0 === await oU.NotificationProvider.showPromptPopup({
        icon: uU,
        title: FU,
        confirmText: tU,
        cancelText: UU("general:cancel")
      }).getResult() && (0, xU.navigatePreserveSearch)((0, LU.s)((0, pU.b)(aU), "manage"))
    }
    async function vU(UU) {
      try {
        return await AU.e.getGame(await WU.userContextManager.getCurrentUserContext(), UU, !0)
      } catch (uU) {
        return (0, AU.g)(uU) || console.error(`Failed to get game ${UU}`, uU), null
      }
    }

    function iU(UU, uU, FU) {
      oU.NotificationProvider.showPromptPopup({
        icon: "lock",
        title: uU,
        subtitle: FU,
        confirmText: UU("general:ok"),
        cancelText: ""
      })
    }
  },
  10980: (UU, uU, FU) => {
    FU.d(uU, {
      c: () => pU
    });
    var tU = FU(1663),
      aU = FU(1471),
      gU = FU(721);

    function pU(UU) {
      return UU = function(UU, uU) {
        var FU;
        const tU = new URLSearchParams(uU),
          aU = tU.get("lobby"),
          gU = tU.get("vm"),
          pU = null !== (FU = aU) && void 0 !== FU ? FU : UU.lobbyName,
          nU = null !== gU && void 0 !== gU ? gU : UU.directJoinVmUrl;
        if (pU === UU.lobbyName && nU === UU.directJoinVmUrl) return UU;
        return {
          ...UU,
          lobbyName: pU,
          directJoinVmUrl: nU
        }
      }(UU, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ""), UU = function(UU) {
        if ((0, gU.Q)(UU.directJoinVmUrl)) return UU;
        const uU = (0, aU.bb)(UU.directJoinVmUrl);
        null === uU && (UU.directJoinVmUrl = void 0);
        return UU
      }(UU = function(UU) {
        if ((0, gU.Q)(UU.gameNameWithVariation)) return UU;
        return UU.gameNameWithVariation = (0, tU.k)(UU.gameNameWithVariation), UU
      }(UU))
    }
  },
  10951: (UU, uU, FU) => {
    FU.d(uU, {
      c: () => gU,
      g: () => pU,
      i: () => nU,
      j: () => dU,
      n: () => NU
    });
    var tU = FU(221),
      aU = FU(6136);

    function gU(UU) {
      return pU(UU) === tU.d.gameOrPluginOnPlayerAuthRejected.code
    }

    function pU(UU) {
      return "object" === typeof UU && null !== UU ? UU.code : void 0
    }

    function nU(UU) {
      var uU;
      return null !== (uU = Object.keys(aU.e).find((uU => aU.e[uU] === UU))) && void 0 !== uU ? uU : null
    }

    function NU(UU) {
      return "notWhitelisted" === UU ? "customLobby:cantJoinNotWhitelistedTitle" : "customLobby:cantJoinWorld"
    }
    const dU = {
      private: "customLobby:cantJoinPrivate",
      notWhitelisted: "customLobby:cantJoinNotWhitelisted",
      banned: "customLobby:cantJoinBanned",
      adminLocked: "customLobby:cantJoinAdminLocked"
    }
  },
  39495: (UU, uU, FU) => {
    FU.d(uU, {
      d: () => aU,
      e: () => tU
    });
    const tU = "skyblockSkills",
      aU = "skills_test_gym"
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);