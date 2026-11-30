export const id = 139;
export const ids = [139, 720];
export const modules = {
  38382: (CC, DC, lC) => {
    lC.r(DC), lC.d(DC, {
      default: () => eD
    });
    var oC = lC(368),
      aC = lC(5039),
      PC = lC(5103),
      AC = lC(5081),
      KC = lC(5075),
      LC = lC(1312),
      vC = lC(46),
      bC = lC(2004),
      cC = lC(1621),
      hC = lC(1700),
      kC = lC(1214),
      QC = lC.n(kC),
      rC = lC(1929),
      yC = lC(81),
      iC = lC(100),
      XC = lC(3466),
      RC = lC(1557),
      EC = lC(1863),
      xC = lC(1228),
      nC = lC(4890),
      wC = lC(5609),
      uC = lC(3820),
      jC = lC(2186),
      SC = lC(5035),
      BC = lC(2013),
      sC = lC(1750),
      ZC = lC(3360),
      UC = lC(1572),
      TC = lC(3877),
      dC = lC(4426),
      MC = lC(1431);
    const IC = 15e3,
      eC = 2500;

    function qC(CC) {
      var DC;
      let {
        eventName: lC
      } = CC;
      const {
        t: oC
      } = (0, LC.E)(), aC = BC.d[lC], [PC, AC] = (0, yC.useState)((() => Date.now() >= aC.endsAt.getTime())), [KC, vC] = (0, yC.useState)("overall"), bC = function(CC, DC) {
        const {
          userContext: lC,
          isUserContextUpdating: oC
        } = (0, xC.b)(), aC = `${CC}:${DC}`, [PC, AC] = (0, yC.useState)({
          requestKey: aC,
          leaderboard: {
            status: "loading"
          }
        });
        return (0, yC.useEffect)((() => {
          if (oC) return;
          let PC, KC = !1;
          const LC = async () => {
            if ("visible" === document.visibilityState) try {
              const oC = await sC.e.getGameEventLeaderboard(lC, {
                event: CC,
                scope: DC
              });
              KC || AC({
                requestKey: aC,
                leaderboard: {
                  status: "loaded",
                  leaderboard: oC
                }
              })
            } catch {
              KC || AC((CC => CC.requestKey === aC && "loaded" === CC.leaderboard.status ? CC : {
                requestKey: aC,
                leaderboard: {
                  status: "unavailable"
                }
              }))
            }
            KC || (PC = setTimeout(LC, IC))
          };
          return LC(), () => {
            KC = !0, clearTimeout(PC)
          }
        }), [CC, DC, aC, lC, oC]), PC.requestKey === aC ? PC.leaderboard : {
          status: "loading"
        }
      }(lC, KC), cC = function(CC) {
        const DC = (0, yC.useRef)(null),
          lC = (0, yC.useRef)(0),
          oC = (0, yC.useRef)(),
          [aC, PC] = (0, yC.useState)({});
        return (0, yC.useEffect)((() => {
          const aC = null === CC || void 0 === CC ? void 0 : CC.entries;
          if (!aC) return;
          const AC = new Map(aC.map((CC => [CC.player.name, CC.value]))),
            KC = DC.current;
          if (DC.current = AC, null === KC) return;
          const LC = {};
          for (const [CC, DC] of AC) {
            const oC = KC.get(CC);
            void 0 !== oC && DC > oC && (LC[CC] = {
              amount: DC - oC,
              key: lC.current++
            })
          }
          0 !== Object.keys(LC).length && (PC(LC), clearTimeout(oC.current), oC.current = setTimeout((() => {
            PC({})
          }), eC))
        }), [CC]), (0, yC.useEffect)((() => () => {
          clearTimeout(oC.current)
        }), []), aC
      }("loaded" === bC.status ? bC.leaderboard : null), hC = function(CC) {
        const [DC, lC] = (0, yC.useState)(null), oC = "loaded" === CC.status ? CC.leaderboard.goalProgress : void 0;
        return (0, yC.useEffect)((() => {
          oC && lC(oC)
        }), [oC]), DC
      }(bC), kC = ZC.e[`profileEffect_${aC.prizePack}`];
      if (PC) return null;
      const rC = "loaded" === bC.status ? bC.leaderboard : null,
        iC = null !== (DC = null === rC || void 0 === rC ? void 0 : rC.entries) && void 0 !== DC ? DC : null,
        XC = null !== rC && void 0 !== rC && rC.own && null !== iC && !iC.some((CC => CC.isOwn)) ? rC.own : null;
      return (0, MC.jsx)("section", {
        className: "GameEventPanel AnimFadeIn",
        children: (0, MC.jsxs)("div", {
          className: "GameEventPanelCard",
          children: [(0, MC.jsxs)("div", {
            className: "GameEventPanelInfo",
            children: [(0, MC.jsxs)("div", {
              className: "GameEventPanelStatus",
              children: [(0, MC.jsxs)("span", {
                className: "GameEventPanelLive",
                children: [(0, MC.jsx)("span", {
                  className: "GameEventPanelLiveDot"
                }), oC("gameEvents:live")]
              }), (0, MC.jsxs)("span", {
                className: "GameEventPanelEndsIn",
                children: [oC("gameEvents:endsIn"), (0, MC.jsx)(uC.c, {
                  toTime: aC.endsAt,
                  onReachEndOfCountdown: () => {
                    AC(!0)
                  }
                })]
              })]
            }), (0, MC.jsx)("h2", {
              className: "GameEventPanelTitle",
              children: oC(aC.titleKey)
            }), (0, MC.jsxs)("div", {
              className: "GameEventPanelPrize",
              children: [(0, MC.jsxs)("div", {
                className: "GameEventPanelPrizeSummary",
                children: [kC && (0, MC.jsx)("div", {
                  className: "GameEventPanelPrizePreview",
                  children: (0, MC.jsx)(kC, {})
                }), (0, MC.jsxs)("div", {
                  className: "GameEventPanelPrizeText",
                  children: [(0, MC.jsx)("div", {
                    className: "GameEventPanelPrizeLabel",
                    children: oC("gameEvents:prize")
                  }), (0, MC.jsx)("div", {
                    className: "GameEventPanelPrizeName",
                    children: oC(aC.prizeNameKey)
                  })]
                })]
              }), (0, MC.jsx)(tC, {
                event: aC,
                progress: hC
              })]
            })]
          }), (0, MC.jsxs)("div", {
            className: "GameEventPanelLeaderboard",
            children: [(0, MC.jsxs)("div", {
              className: "GameEventPanelLeaderboardHeader",
              children: [(0, MC.jsx)("h3", {
                className: "GameEventPanelLeaderboardTitle",
                children: oC(aC.leaderboard.titleKey)
              }), (0, MC.jsx)(dC.b, {
                ariaLabel: oC("gameEvents:leaderboardScope"),
                options: BC.b.map((CC => ({
                  value: CC,
                  label: oC(`gameEvents:${CC}Scope`)
                }))),
                value: KC,
                onChange: vC
              })]
            }), "loading" === bC.status && (0, MC.jsx)("div", {
              className: "GameEventPanelLeaderboardLoader AnimFadeIn",
              children: (0, MC.jsx)(UC.e, {})
            }), ("unavailable" === bC.status || "loaded" === bC.status && null === iC) && (0, MC.jsx)("div", {
              className: "GameEventPanelLeaderboardMessage",
              children: oC("gameEvents:leaderboardUnavailable")
            }), null !== iC && 0 === iC.length && (0, MC.jsx)("div", {
              className: "GameEventPanelLeaderboardMessage",
              children: oC("friends" === KC ? "gameEvents:friendsLeaderboardEmpty" : "gameEvents:leaderboardEmpty")
            }), null !== iC && iC.length > 0 && (0, MC.jsx)("ol", {
              className: "GameEventPanelRows",
              children: iC.map((CC => {
                const DC = cC[CC.player.name];
                return (0, MC.jsxs)("li", {
                  className: QC()("GameEventPanelRow", {
                    GameEventPanelRowOwn: CC.isOwn,
                    GameEventPanelRowTop: CC.rank <= 3
                  }),
                  children: [(0, MC.jsxs)("span", {
                    className: "GameEventPanelRank",
                    children: ["#", CC.rank]
                  }), (0, MC.jsx)("div", {
                    className: "GameEventPanelPlayer",
                    children: (0, MC.jsx)(TC.g, {
                      playerSocialPreview: {
                        ...CC.player,
                        location: {
                          status: "offline"
                        }
                      },
                      showLocation: !1
                    })
                  }), void 0 !== DC && (0, MC.jsxs)("span", {
                    className: "GameEventPanelGain",
                    children: ["+", DC.amount.toLocaleString()]
                  }, DC.key), (0, MC.jsx)("span", {
                    className: "GameEventPanelScore",
                    children: CC.value.toLocaleString()
                  })]
                }, CC.player.name)
              }))
            }), XC && (0, MC.jsxs)("div", {
              className: "GameEventPanelRow GameEventPanelRowOwn GameEventPanelOwnRow",
              children: [(0, MC.jsxs)("span", {
                className: "GameEventPanelRank",
                children: ["#", XC.rank.toLocaleString()]
              }), (0, MC.jsx)("span", {
                className: "GameEventPanelPlayer",
                children: oC("gameEvents:yourPlace")
              }), (0, MC.jsx)("span", {
                className: "GameEventPanelScore",
                children: XC.value.toLocaleString()
              })]
            })]
          })]
        })
      })
    }

    function tC(CC) {
      let {
        event: DC,
        progress: lC
      } = CC;
      const {
        t: oC
      } = (0, LC.E)(), aC = null !== lC && DC.prizeGoals.some(((CC, DC) => lC[DC] >= CC.target));
      return (0, MC.jsxs)("div", {
        className: "GameEventPanelGoals",
        children: [(0, MC.jsx)("div", {
          className: "GameEventPanelGoalsHeading",
          children: oC(aC ? "gameEvents:prizeEarned" : "gameEvents:goalsHeading")
        }), (0, MC.jsx)("div", {
          className: "GameEventPanelGoalRow",
          children: DC.prizeGoals.map(((CC, DC) => {
            const aC = null === lC ? null : Math.min(lC[DC], CC.target);
            return (0, MC.jsxs)(yC.Fragment, {
              children: [DC > 0 && (0, MC.jsx)("div", {
                className: "GameEventPanelGoalsOr",
                children: oC("gameEvents:goalsOr")
              }), (0, MC.jsxs)("div", {
                className: QC()("GameEventPanelGoal", {
                  GameEventPanelGoalDone: aC === CC.target
                }),
                children: [(0, MC.jsx)("span", {
                  className: "GameEventPanelGoalLabel",
                  children: oC(CC.labelKey)
                }), (0, MC.jsxs)("div", {
                  className: "GameEventPanelGoalBar",
                  children: [(0, MC.jsx)("div", {
                    className: "GameEventPanelGoalBarFill",
                    style: {
                      width: (null !== aC && void 0 !== aC ? aC : 0) / CC.target * 100 + "%"
                    }
                  }), null !== aC && (0, MC.jsxs)("span", {
                    className: "GameEventPanelGoalCount",
                    children: [aC.toLocaleString(), " / ", CC.target.toLocaleString()]
                  })]
                })]
              })]
            }, CC.board)
          }))
        })]
      })
    }
    var FC = lC(1795),
      JC = lC(1853),
      OC = lC(1205),
      VC = lC(861),
      HC = lC(5018);

    function WC(CC) {
      let {
        gameNameWithVariation: DC
      } = CC;
      const lC = (0, FC.x)(DC),
        [oC, aC] = (0, yC.useState)(null);
      if ((0, yC.useEffect)((() => {
          if (!lC) return;
          let CC = !0;
          return (0, JC.f)(lC).then((DC => {
            CC && aC(DC)
          })).catch((CC => {
            console.error(`Failed to load the page copy for ${lC.name}`, CC)
          })), () => {
            CC = !1
          }
        }), [lC]), !lC || !oC || oC.name !== lC.name) return null;
      const PC = (0, JC.e)(oC),
        AC = new Set((0, OC.c)((0, VC.m)()).map((CC => (0, FC.q)(CC)))),
        KC = oC.similarGames.filter((CC => AC.has((0, FC.q)(CC))));
      return (0, MC.jsx)("div", {
        className: "GamePageContent",
        children: (0, MC.jsxs)("div", {
          className: "GamePageContentColumns",
          children: [(0, MC.jsxs)("section", {
            className: "GamePageContentSection",
            children: [(0, MC.jsx)("h2", {
              children: PC.whatIs
            }), oC.whatIs.map((CC => (0, MC.jsx)("p", {
              children: CC
            }, CC)))]
          }), (0, MC.jsxs)("section", {
            className: "GamePageContentSection",
            children: [(0, MC.jsx)("h2", {
              children: PC.howToPlay
            }), oC.howToPlay.map((CC => (0, MC.jsx)("p", {
              children: CC
            }, CC)))]
          }), (0, MC.jsxs)("section", {
            className: "GamePageContentSection",
            children: [(0, MC.jsx)("h2", {
              children: PC.features
            }), (0, MC.jsx)("ul", {
              children: oC.features.map((CC => (0, MC.jsx)("li", {
                children: CC
              }, CC)))
            })]
          }), (0, MC.jsxs)("aside", {
            className: "GamePageContentSection",
            children: [(0, MC.jsx)("h2", {
              children: PC.tips
            }), (0, MC.jsx)("ul", {
              children: oC.tips.map((CC => (0, MC.jsx)("li", {
                children: CC
              }, CC)))
            })]
          }), (0, MC.jsxs)("section", {
            className: "GamePageContentSection GamePageContentFaq",
            children: [(0, MC.jsx)("h2", {
              children: PC.faq
            }), oC.faq.map((CC => {
              let {
                question: DC,
                answer: lC
              } = CC;
              return (0, MC.jsxs)("div", {
                className: "GamePageContentFaqItem",
                children: [(0, MC.jsx)("h3", {
                  children: DC
                }), (0, MC.jsx)("p", {
                  children: lC
                })]
              }, DC)
            }))]
          }), KC.length > 0 && (0, MC.jsxs)("nav", {
            className: "GamePageContentSection GamePageContentSimilarGamesSection",
            children: [(0, MC.jsx)("h2", {
              children: PC.similarGames
            }), (0, MC.jsx)("ul", {
              className: "GamePageContentSimilarGames",
              children: KC.map((CC => (0, MC.jsx)("li", {
                children: (0, MC.jsx)(HC.i, {
                  source: {
                    type: "game",
                    gameNameWithVariation: CC
                  },
                  entrySource: "other",
                  gameWidth: "100%",
                  useLongRatio: !0
                })
              }, CC)))
            })]
          })]
        })
      })
    }
    var mC = lC(1581),
      fC = lC(125),
      GC = lC(1237),
      gC = lC(35905),
      zC = lC(1895),
      YC = lC(1767),
      NC = lC(1763),
      pC = lC(1859),
      CD = lC(1711),
      DD = lC(1607),
      lD = lC(38388),
      oD = lC(1363),
      aD = lC(1180),
      PD = lC(382),
      AD = lC(1194),
      KD = lC(1790),
      LD = lC(10357),
      vD = lC(22),
      bD = lC(3720),
      cD = lC(907),
      hD = lC(1355),
      kD = lC(7703),
      QD = lC(5021);

    function rD(CC) {
      let {
        preview: DC,
        isBroken: lC
      } = CC;
      const oC = null === DC ? null : (0, PC.h)(DC, "small"),
        AC = (0, aC.h)(null !== oC && void 0 !== oC ? oC : PC.t);
      return null === DC ? (0, MC.jsx)("div", {
        className: QC()("FeaturedGamesPopupSlotThumbnail FeaturedGamesPopupSlotThumbnailEmpty", {
          FeaturedGamesPopupSlotThumbnailBroken: lC
        }),
        children: (0, MC.jsx)(mC.b, {
          name: lC ? "triangle-exclamation" : "star"
        })
      }) : (0, MC.jsx)("div", {
        className: QC()("FeaturedGamesPopupSlotThumbnail", KC.j),
        style: (0, KC.i)(AC),
        role: "img",
        "aria-label": DC.name,
        children: (0, MC.jsx)(KC.e, {
          image: AC
        })
      })
    }

    function yD(CC) {
      let {
        schematicId: DC,
        gameName: lC
      } = CC;
      const {
        userContext: aC
      } = (0, xC.b)(), PC = (0, QD.c)(), [AC, KC] = (0, yC.useState)(null), [LC, vC] = (0, yC.useState)(null), [bC, cC] = (0, yC.useState)(!1), kC = (0, yC.useCallback)((() => {
        vC(null), sC.e.getFeaturedGames(aC).then((CC => {
          PC.current && KC(CC.slots)
        })).catch((CC => {
          console.error("Failed to get featured games", CC), PC.current && vC("Failed to load featured games")
        }))
      }), [aC, PC]);
      (0, yC.useEffect)((() => {
        kC()
      }), [kC]);
      const QC = (CC, DC) => {
        bC || (cC(!0), sC.e.setFeaturedGame(aC, CC, DC).then((() => {
          PC.current && kC()
        })).catch((CC => {
          console.error("Failed to set featured game", CC), PC.current && vC("Failed to update the featured slot")
        })).finally((() => {
          PC.current && cC(!1)
        })))
      };
      return (0, MC.jsxs)("div", {
        className: "FeaturedGamesPopupBody",
        children: [(0, MC.jsx)("h1", {
          className: "FeaturedGamesPopupTitle",
          children: "Featured Games"
        }), !AC && !LC && (0, MC.jsx)("div", {
          className: "FeaturedGamesPopupLoader",
          children: (0, MC.jsx)(UC.e, {})
        }), LC && (0, MC.jsx)("div", {
          className: "FeaturedGamesPopupError",
          children: LC
        }), AC && (0, MC.jsxs)(MC.Fragment, {
          children: [(0, MC.jsx)("div", {
            className: "FeaturedGamesPopupSlots",
            children: AC.map((CC => {
              const lC = CC.schematicId === DC,
                aC = null === CC.schematicId,
                {
                  categoryGroup: PC
                } = oC.N[CC.slotId];
              return (0, MC.jsxs)("div", {
                className: "FeaturedGamesPopupSlot",
                children: [(0, MC.jsx)(rD, {
                  preview: CC.preview,
                  isBroken: !aC
                }), (0, MC.jsxs)("div", {
                  className: "FeaturedGamesPopupSlotText",
                  children: [(0, MC.jsxs)("div", {
                    className: "FeaturedGamesPopupSlotLabel",
                    children: [(0, oC.pb)(PC), " \xb7 position", " ", (0, oC.Q)(CC.slotId, oC.Mb) + 1, " of", " ", (0, oC.Jb)(PC, oC.Mb)]
                  }), aC && (0, MC.jsx)("div", {
                    className: "FeaturedGamesPopupSlotEmpty",
                    children: "Empty"
                  }), !aC && null !== CC.preview && (0, MC.jsx)("div", {
                    className: "FeaturedGamesPopupSlotGame",
                    children: CC.preview.name
                  }), !aC && null === CC.preview && (0, MC.jsxs)("div", {
                    className: "FeaturedGamesPopupSlotMissing",
                    children: [(0, MC.jsx)(mC.b, {
                      name: "triangle-exclamation"
                    }), " Pinned game is no longer published"]
                  })]
                }), (0, MC.jsxs)("div", {
                  className: "FeaturedGamesPopupSlotActions",
                  children: [aC && (0, MC.jsxs)(hC.r, {
                    className: "FeaturedGamesPopupSlotButton",
                    onClick: () => {
                      QC(CC.slotId, DC)
                    },
                    disabled: bC,
                    children: [(0, MC.jsx)(mC.b, {
                      name: "star"
                    }), " Feature here"]
                  }), !aC && !lC && (0, MC.jsxs)(hC.P, {
                    className: "FeaturedGamesPopupSlotButton",
                    onClick: () => {
                      QC(CC.slotId, DC)
                    },
                    disabled: bC,
                    children: [(0, MC.jsx)(mC.b, {
                      name: "star"
                    }), " Replace"]
                  }), !aC && (0, MC.jsxs)(hC.J, {
                    className: "FeaturedGamesPopupSlotButton",
                    onClick: () => {
                      QC(CC.slotId, null)
                    },
                    disabled: bC,
                    children: [(0, MC.jsx)(mC.b, {
                      name: "xmark"
                    }), " Clear"]
                  })]
                })]
              }, CC.slotId)
            }))
          }), (0, MC.jsx)("p", {
            className: "FeaturedGamesPopupHint",
            children: "A game leaves its slot once it ranks higher on its own."
          })]
        })]
      })
    }
    var iD = lC(5780),
      XD = lC(5643),
      RD = lC(4928);
    const ED = 8,
      xD = 12;

    function nD(CC) {
      let {
        customLobbies: DC,
        favouriteLobbies: lC,
        toggleLikeLobby: oC,
        showReport: aC
      } = CC;
      const [PC, AC] = (0, yC.useState)(ED);
      return (0, yC.useEffect)((() => {
        if (PC >= DC.length) return;
        let CC = !0;
        return (0, RD.f)().then((() => {
          CC && AC(PC + xD)
        })), () => {
          CC = !1
        }
      }), [PC, DC.length]), (0, MC.jsx)(MC.Fragment, {
        children: DC.slice(0, PC).map((CC => (0, MC.jsx)(XD.f, {
          customLobby: CC,
          favouriteLobbies: lC,
          toggleLikeLobby: oC,
          showReport: aC
        }, CC.name)))
      })
    }
    var wD = lC(5649),
      uD = lC(5665),
      jD = lC(5627),
      SD = lC(5122),
      BD = lC(5731),
      sD = lC(10327);
    var ZD = lC(242);
    const UD = {
      skyblock: [lC(38422).b]
    };
    var TD = lC(702);
    const dD = {
      listedVariations: null,
      backgroundImage: PC.t,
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

    function MD(CC, DC) {
      const lC = cD.f[CC.schematicId];
      return {
        listedVariations: [],
        backgroundImage: (0, PC.h)(CC, "large"),
        badges: [],
        category: CC.gameCategory,
        title: void 0 !== (null === lC || void 0 === lC ? void 0 : lC.title) ? DC(lC.title) : CC.name,
        variationTitle: null,
        description: void 0 !== (null === lC || void 0 === lC ? void 0 : lC.description) ? DC(lC.description) : CC.description,
        ownerSocialPreviewWithoutLocation: "owner" in CC ? CC.owner : null,
        ccu: CC.ccu,
        favourites: CC.favourites,
        isFavourite: null,
        useRejoinLastLobbyButton: "persistWorld" in CC ? CC.persistWorld : null,
        showWorldsInsteadOfCustomLobbies: !1,
        canCreateCustomLobbies: !0,
        countdownInformation: null
      }
    }

    function ID(CC) {
      var DC, lC, oC;
      return null !== (DC = null !== (lC = (0, ZD.n)() ? function(CC) {
        for (const [DC, lC] of Object.entries(UD)) {
          const oC = [DC, ...lC.map((CC => (0, PD.Xb)(DC, CC)))];
          if (oC.includes(CC)) return oC
        }
        return null
      }(CC) : null) && void 0 !== lC ? lC : null === (oC = cD.d[CC]) || void 0 === oC ? void 0 : oC.listedVariations) && void 0 !== DC ? DC : null
    }

    function eD() {
      const {
        gameNameWithVariation: CC
      } = (0, YC.z)();
      if ((0, yC.useEffect)(SD.o, []), CC && (0, oD.r)(CC)) return (0, MC.jsx)(qD, {
        urlId: CC
      }, CC);
      const DC = CC && (0, aD.l)(CC) ? CC : "firstParty";
      return (0, MC.jsx)(FD, {}, DC)
    }

    function qD(CC) {
      let {
        urlId: DC
      } = CC;
      const {
        t: lC
      } = (0, LC.E)(), {
        userContext: oC,
        isUserContextUpdating: aC
      } = (0, xC.b)(), PC = (0, yC.useMemo)((() => (0, zC.j)(DC)), [DC]);
      (0, yC.useMemo)((() => {
        if (null === PC) return;
        const CC = GC.userContextManager.peekCurrentUserContext();
        (null !== CC ? sC.e.getGame(CC, PC.schematicId) : GC.userContextManager.getCurrentUserContext().then((CC => sC.e.getGame(CC, PC.schematicId)))).catch((CC => {
          null === (0, sC.k)(CC) && console.error(`Failed to get the custom game ${PC.schematicId}`, CC), (0, zC.f)(DC)
        }))
      }), [PC, DC]);
      const [AC, KC] = (0, yC.useState)(null), vC = (0, gC.d)();
      (0, yC.useEffect)((() => {
        if (null !== PC || aC) return;
        let CC = !0;
        return sC.e.getGameByUrlId(oC, DC).then((oC => {
          CC && (oC.takenDown ? tD(lC, oC) : KC({
            urlId: DC,
            game: oC
          }))
        })).catch((oC => {
          const aC = null !== (0, sC.k)(oC);
          aC || console.error(`Failed to find the custom game with urlId ${DC}`, oC), CC && (aC ? tD(lC, null) : (0, NC.navigateToHomePage)())
        })), () => {
          CC = !1
        }
      }), [DC, PC, aC, oC, lC]);
      const bC = null !== PC && void 0 !== PC ? PC : (null === AC || void 0 === AC ? void 0 : AC.urlId) === DC ? AC.game : null;
      return null === bC ? (0, MC.jsx)(UC.e, {}) : vC ? (0, MC.jsx)(FD, {
        gameNameWithVariation: (0, aD.r)(bC.schematicId),
        knownCustomGame: bC
      }, bC.schematicId) : null
    }

    function tD(CC, DC) {
      (0, NC.navigateToHomePage)(), (0, sD.f)(CC, DC)
    }

    function FD(CC) {
      var DC, lC, AC, kC, BC, ZC, UC, dC;
      let {
        gameNameWithVariation: IC,
        knownCustomGame: eC = null
      } = CC;
      const {
        t: tC
      } = (0, LC.E)();
      (0, bD.m)();
      const JC = (0, bD.p)(),
        {
          userContext: OC,
          isUserContextUpdating: VC
        } = (0, xC.b)(),
        HC = (0, jD.g)(),
        GC = (0, NC.useNavigatePreserveSearch)(),
        gC = (0, YC.z)(),
        zC = (0, yC.useMemo)((() => IC ? {
          gameNameWithVariation: IC
        } : gC), [IC, gC]),
        CD = (0, LD.c)(zC),
        oD = (0, yC.useMemo)((() => {
          const CC = function(CC) {
            var DC, lC;
            const oC = ID(CC);
            if (!oC || 0 === oC.length || oC.includes(CC)) return CC;
            const aC = vC.i.getItem((0, XC.l)(CC));
            if (aC && oC.includes(aC)) return aC;
            return null !== (DC = null === (lC = cD.d[CC]) || void 0 === lC ? void 0 : lC.defaultListedVariation) && void 0 !== DC ? DC : oC[0]
          }(CD.gameNameWithVariation);
          return CC === CD.gameNameWithVariation ? CD : {
            ...CD,
            gameNameWithVariation: CC
          }
        }), [CD]);
      (0, yC.useEffect)((() => {
        const CC = CD.gameNameWithVariation;
        oD.gameNameWithVariation !== CC && CC !== (0, PD._b)(CC) && GC((0, FC.t)(oD.gameNameWithVariation), {
          replace: !0
        })
      }), [oD.gameNameWithVariation, CD.gameNameWithVariation, GC]);
      const [QD, rD] = (0, yC.useState)(""), RD = yC.useRef(null), [ED, xD] = (0, yC.useState)(), SD = (0, aD.l)(oD.gameNameWithVariation), sD = (0, yC.useMemo)((() => SD ? null : function(CC, DC, lC) {
        var oC, aC;
        const AC = cD.d[CC];
        return (0, TD.O)(AC) ? null : {
          listedVariations: ID(CC),
          backgroundImage: (0, PC.p)(CC, (0, PC.e)(AC)),
          badges: (0, bC.filterBadges)(AC.badges),
          category: AC.type,
          title: lC(AC.title),
          variationTitle: AC.variationTitle ? lC(AC.variationTitle) : null,
          description: lC(AC.description),
          ownerSocialPreviewWithoutLocation: null,
          ccu: null !== DC ? null !== (oC = DC[CC]) && void 0 !== oC ? oC : 0 : null,
          favourites: null,
          isFavourite: null,
          useRejoinLastLobbyButton: AC.useRejoinLastLobbyButton,
          showWorldsInsteadOfCustomLobbies: AC.showWorldsInsteadOfCustomLobbies,
          canCreateCustomLobbies: null === (aC = AC.canCreateCustomLobbies) || void 0 === aC || aC,
          countdownInformation: (0, XC.h)(CC)
        }
      }(oD.gameNameWithVariation, JC, tC)), [SD, oD.gameNameWithVariation, JC, tC]), [ZD, UD] = (0, yC.useState)(!1), [eD, qD] = (0, yC.useState)(null), [FD, OD] = (0, yC.useState)((() => eC ? MD(eC, tC) : dD)), VD = null !== sD && void 0 !== sD ? sD : FD, [HD] = (0, yC.useState)(VD === dD), WD = (0, aC.h)(VD.backgroundImage, {
        keepPrevious: !0,
        decode: !0
      }), {
        recentlyPlayedPublicLobbies: mD,
        recentlyPlayedCustomLobbies: fD
      } = (0, yC.useMemo)((() => function(CC, DC, lC, oC) {
        var aC;
        const PC = CC => {
            const lC = (0, aD.n)(CC),
              oC = DC.find((DC => "custom" === DC.type ? DC.schematicId === lC : DC.gameNameWithVariation === CC));
            return oC ? [...oC.recentLobbies] : []
          },
          AC = (0, bC.getRecentGameNameWithVariationLobbiesKey)(CC),
          KC = null !== (aC = vC.i.getItem(AC)) && void 0 !== aC ? aC : [],
          LC = [...PC(CC), ...KC],
          cC = [];
        for (const vC of LC)(0, hD.E)(vC) && !cC.includes(vC) && cC.push(vC);
        let hC = LC;
        if (lC) {
          const CC = PC("classic_worlds"),
            DC = LC.filter((DC => !CC.includes(DC)));
          hC = [...CC, ...DC]
        }
        const kC = [],
          QC = !1 === oC ? [] : hC;
        for (const vC of QC)(0, hD.E)(vC) || kC.includes(vC) || kC.push(vC);
        return {
          recentlyPlayedPublicLobbies: cC,
          recentlyPlayedCustomLobbies: kC
        }
      }(oD.gameNameWithVariation, HC, VD.showWorldsInsteadOfCustomLobbies, VD.canCreateCustomLobbies)), [oD.gameNameWithVariation, HC, VD.showWorldsInsteadOfCustomLobbies, VD.canCreateCustomLobbies]), [GD, gD] = (0, yC.useState)(!0), [zD, YD] = (0, yC.useState)([]), [ND, pD] = (0, yC.useState)(null), [Cl, Dl] = (0, yC.useState)("explore"), ll = (0, yC.useRef)(!1), ol = (0, yC.useCallback)((CC => {
        (0, iC.unstable_batchedUpdates)((() => {
          xD(CC), OD((DC => ({
            ...MD(CC, tC),
            isFavourite: DC.isFavourite
          })))
        }))
      }), [tC]);
      (0, yC.useEffect)((() => {
        null === vD.e.get("gameEntrySource") && (0, vD.k)("gameInformationPageDirect")
      }), []);
      const al = (0, yC.useRef)(null);
      (0, yC.useEffect)((() => {
        const CC = CC => {
            al.current = CC.target instanceof Element ? CC.target.closest("a, button") : null
          },
          DC = CC => {
            "Tab" === CC.key && (al.current = null)
          };
        return document.addEventListener("pointerdown", CC, !0), document.addEventListener("keydown", DC, !0), () => {
          document.removeEventListener("pointerdown", CC, !0), document.removeEventListener("keydown", DC, !0)
        }
      }), []), (0, nC.e)("Enter", (CC => {
        const DC = CC.target instanceof Element ? CC.target : null;
        if (CC.defaultPrevented || null !== DC && void 0 !== DC && DC.closest("input, textarea, select")) return;
        const lC = null === DC || void 0 === DC ? void 0 : DC.closest("a, button");
        lC && lC !== al.current || (CC.preventDefault(), rl())
      })), (0, wC.e)(NC.navigateToHomePage);
      const Pl = mD.length > 0 || fD.length > 0,
        Al = mD[0],
        Kl = !VD.useRejoinLastLobbyButton || 0 === mD.length,
        Ll = SD && null === VD.ownerSocialPreviewWithoutLocation,
        vl = OC.getPlayerName() === (null === ED || void 0 === ED || null === (DC = ED.owner) || void 0 === DC ? void 0 : DC.name),
        bl = null !== (lC = null === (AC = VD.badges.find((CC => "event" === CC.type))) || void 0 === AC ? void 0 : AC.event) && void 0 !== lC ? lC : null,
        cl = Kl ? hC.k : hC.f,
        hl = function(CC, DC, lC, oC) {
          const aC = void 0 === DC || lC ? null : oC("homePage:rejoinLobbyNumber", {
            number: DC
          });
          return CC.length > 0 ? {
            target: CC,
            label: oC("general:join"),
            reserveLabel: aC
          } : {
            target: DC,
            label: null !== aC && void 0 !== aC ? aC : oC("general:join"),
            reserveLabel: null
          }
        }(QD, Al, !Kl, tC),
        kl = (0, MC.jsx)(cC.f, {
          tooltipInner: (0, MC.jsx)("div", {
            children: tC("homePage:quickPlayInfo")
          }),
          hoverOnly: !0,
          children: (0, MC.jsx)(cl, {
            className: "GameInformationButton",
            padDefaultFocus: Kl,
            showPress: !0,
            onClick: () => {
              rl()
            },
            children: (0, MC.jsxs)("div", {
              className: "GameInformationButtonInner",
              children: [Kl && (0, MC.jsxs)(MC.Fragment, {
                children: [(0, MC.jsx)(mC.b, {
                  name: "play"
                }), " "]
              }), tC("homePage:quickPlay")]
            })
          })
        });
      (0, yC.useEffect)((() => {
        if (!SD || VC) return;
        let CC = !0;
        const DC = (0, aD.n)(oD.gameNameWithVariation);
        return sC.e.getGame(OC, DC).then((DC => {
          CC && (DC.takenDown ? qD({
            ownGame: DC
          }) : ol(DC))
        })).catch((DC => {
          const lC = null !== (0, sC.k)(DC);
          lC || console.error("Failed to get Custom Game information", DC), CC && (lC ? qD({
            ownGame: null
          }) : (0, NC.navigateToHomePage)())
        })), sC.e.getFavouriteGames(OC).then((lC => {
          CC && OD((CC => ({
            ...CC,
            isFavourite: lC.includes(DC)
          })))
        })).catch((DC => {
          console.error("Failed to get favourite games", DC), CC && UD(!0)
        })), () => {
          CC = !1
        }
      }), [SD, VC, oD.gameNameWithVariation, ol, OC]), (0, yC.useEffect)((() => {
        null !== eD && tD(tC, eD.ownGame)
      }), [eD, tC]);
      const Ql = !SD && null === sD;

      function rl(CC) {
        (0, BD.g)(), GC((0, RC.e)(oD.gameNameWithVariation, CC))
      }(0, yC.useEffect)((() => {
        Ql && (0, NC.navigateToHomePage)()
      }), [Ql]), (0, yC.useEffect)((() => {
        if (!1 === VD.canCreateCustomLobbies) return;
        let CC = !0;
        return null !== VD.showWorldsInsteadOfCustomLobbies && !1 === VC && (gD(!0), sC.e.getFavouriteLobbies(OC).then((CC => {
          pD(CC)
        })), sC.e.getOpenCustomLobbies(OC, {
          gameNameWithVariation: VD.showWorldsInsteadOfCustomLobbies ? "classic" : oD.gameNameWithVariation,
          onlyOwnedLobbies: "owned" === Cl,
          onlyFavouriteLobbies: "favourite" === Cl
        }).then((DC => {
          CC && (0, iC.unstable_batchedUpdates)((() => {
            YD(DC), gD(!1)
          }))
        })).catch((DC => {
          console.error("Failed to get open custom lobbies", DC), CC && gD(!1)
        }))), () => {
          CC = !1
        }
      }), [VC, oD, Cl, VD.showWorldsInsteadOfCustomLobbies, VD.canCreateCustomLobbies, OC]);
      const yl = (0, yC.useCallback)((async CC => {
          try {
            if (!ND) return;
            ND.includes(CC) ? (sC.e.unfavouriteLobby(OC, CC), pD(ND.filter((DC => DC !== CC)))) : (sC.e.favouriteLobby(OC, CC).catch((CC => {
              console.error("Failed to favourite lobby", CC)
            })), pD([...ND, CC]))
          } catch (DC) {
            console.error("Failed to like lobby", DC)
          }
        }), [OC, ND]),
        il = (null === ED || void 0 === ED ? void 0 : ED.schematicId) === (0, aD.n)(CD.gameNameWithVariation) ? ED : null,
        Xl = il && (0, FC.z)(CD.gameNameWithVariation, (CC => tC(CC)), il);
      (0, pC.f)(il && (0, FC.t)(CD.gameNameWithVariation, il));
      const Rl = fC.featureFlags.canUseCustomLobbies && !0 === VD.canCreateCustomLobbies,
        El = (0, MC.jsx)("div", {
          className: "GameInformationPageContentAnchor",
          children: (0, MC.jsx)(WC, {
            gameNameWithVariation: oD.gameNameWithVariation
          })
        });
      return (0, MC.jsx)(MC.Fragment, {
        children: (0, MC.jsxs)("article", {
          className: QC()("GameInformation", {
            GameInformationFadeIn: HD,
            GameInformationReleaseCountdown: "releaseCountdown" === (null === (kC = VD.countdownInformation) || void 0 === kC ? void 0 : kC.type)
          }),
          children: [Xl && (0, MC.jsx)(EC.c, {
            meta: Xl
          }), (0, MC.jsxs)("div", {
            className: "GameInformationInner",
            children: [(0, MC.jsxs)("div", {
              className: "GameInformationTop",
              children: [(0, MC.jsxs)("div", {
                className: "GameInformationTopBackgroundContainer",
                children: [(0, MC.jsx)("div", {
                  className: "GameInformationTopBackgroundColor"
                }), (0, MC.jsx)("div", {
                  className: QC()("GameInformationTopBackgroundImage", KC.j),
                  style: (0, KC.i)(WD),
                  children: (0, MC.jsx)(KC.e, {
                    image: WD
                  })
                })]
              }), (0, MC.jsxs)("div", {
                className: "GameInformationTopLeft",
                children: [(0, MC.jsx)(iD.c, {}), (0, MC.jsxs)("div", {
                  className: "GameInformationTopLeftBody",
                  children: [(0, MC.jsxs)("div", {
                    className: "GameInformationHeader",
                    children: [(0, MC.jsxs)("div", {
                      className: QC()("GameInformationHeaderTagList", {
                        GameInformationHeaderTagListPending: Ll
                      }),
                      children: [VD.badges.map((CC => (0, MC.jsx)("div", {
                        className: `GameInformationHeaderTag AnimFadeInScaleUp ${CC.type}`,
                        children: (0, MC.jsx)(SC.d, {
                          badge: CC
                        })
                      }, CC.type))), SD && (0, MC.jsx)("div", {
                        className: "GameInformationHeaderTag playerCrafted AnimFadeInScaleUp",
                        children: (0, MC.jsx)(jC.b, {
                          text: (0, oC.gb)({
                            type: "playerCrafted"
                          })
                        })
                      }), VD.category && (0, MC.jsx)("div", {
                        className: "GameInformationHeaderTag CustomGameCategory AnimFadeInScaleUp",
                        children: (0, MC.jsx)(jC.b, {
                          text: [{
                            str: (0, oC.kb)(VD.category).toUpperCase()
                          }]
                        })
                      }), null !== VD.ccu && (0, MC.jsxs)("div", {
                        className: "CustomGameChip CustomGameChipCcu AnimFadeIn",
                        children: [(0, MC.jsx)(mC.b, {
                          name: "user"
                        }), (0, hD.I)(VD.ccu), " online"]
                      }), null !== VD.ownerSocialPreviewWithoutLocation && (0, MC.jsxs)("div", {
                        className: "CustomGameChip CustomGameChipOwner AnimFadeIn",
                        children: [(0, MC.jsx)("span", {
                          children: "Made by"
                        }), (0, MC.jsx)(TC.g, {
                          playerSocialPreview: {
                            ...VD.ownerSocialPreviewWithoutLocation,
                            location: {
                              status: "offline"
                            }
                          },
                          showLocation: !1,
                          linkToProfile: !0
                        })]
                      }), Ll && (0, MC.jsxs)("div", {
                        className: "CustomGameChip CustomGameChipOwner",
                        children: [(0, MC.jsx)("span", {
                          children: "Made by"
                        }), (0, MC.jsx)("div", {
                          className: "CustomGameChipOwnerPlaceholder"
                        })]
                      }), null !== VD.favourites && (null !== VD.isFavourite || SD && !ZD) && (0, MC.jsx)(hC.t, {
                        onClick: () => {
                          ! function() {
                            if (!0 !== ll.current && (ll.current = !0, null !== VD.isFavourite)) {
                              const CC = (0, aD.n)(oD.gameNameWithVariation);
                              let DC;
                              VD.isFavourite ? (DC = -1, sC.e.unfavouriteGame(OC, CC).catch((CC => {
                                console.error("Failed to get unfavourite game", CC)
                              })).finally((() => {
                                ll.current = !1
                              }))) : (DC = 1, sC.e.favouriteGame(OC, CC).catch((CC => {
                                console.error("Failed to get favourite game", CC)
                              })).finally((() => {
                                ll.current = !1
                              }))), OD((CC => ({
                                ...CC,
                                isFavourite: !CC.isFavourite
                              }))), OD((CC => ({
                                ...CC,
                                favourites: CC.favourites + DC
                              })))
                            }
                          }()
                        },
                        isLiked: null !== (BC = VD.isFavourite) && void 0 !== BC && BC,
                        disabled: null === VD.isFavourite,
                        className: QC()("CustomGameChip AnimFadeIn", {
                          CustomGameChipPending: null === VD.isFavourite
                        })
                      }, null === VD.isFavourite ? "pending" : "known"), SD && !Ll && fC.featureFlags.useSocialFeatures && !vl && (0, MC.jsx)(wD.b, {
                        targetType: "customGame",
                        targetId: (0, aD.n)(oD.gameNameWithVariation),
                        className: "CustomGameChip AnimFadeIn"
                      }), (OC.playerHasRank("developer") || OC.playerHasRank("admin") && vl) && (0, MC.jsxs)(hC.k, {
                        className: "CustomGameChip AnimFadeIn",
                        onClick: () => {
                          GC((0, KD.r)((0, AD.f)(oD.gameNameWithVariation, !0)))
                        },
                        children: [(0, MC.jsx)(mC.b, {
                          name: "star-christmas"
                        }), " ", tC("studio:viewInStudio")]
                      }), SD && OC.playerHasRank("developer") && (0, MC.jsxs)(hC.f, {
                        className: "CustomGameChip AnimFadeIn",
                        onClick: () => {
                          (0, kD.b)({
                            schematicId: (0, aD.n)(oD.gameNameWithVariation),
                            canOverride: !0
                          })
                        },
                        children: [(0, MC.jsx)(mC.b, {
                          name: "circle-info"
                        }), " Approval Info"]
                      }), SD && OC.playerHasRank("developer") && (0, MC.jsxs)(hC.f, {
                        className: "CustomGameChip AnimFadeIn",
                        onClick: () => {
                          DD.NotificationProvider.showCustomPopup({
                            body: () => (0, MC.jsx)(yD, {
                              schematicId: (0, aD.n)(oD.gameNameWithVariation),
                              gameName: VD.title
                            }),
                            middleScreenPopupClassName: "FeaturedGamesPopup",
                            onClose: () => {},
                            unlockPointerKey: "featuredGamesPopup"
                          })
                        },
                        children: [(0, MC.jsx)(mC.b, {
                          name: "star"
                        }), " Featured Games"]
                      }), "updateCountdown" === (null === (ZC = VD.countdownInformation) || void 0 === ZC ? void 0 : ZC.type) && (0, MC.jsxs)("div", {
                        className: "CustomGameChip GameChipUpdateCountdown AnimFadeIn",
                        children: [(0, MC.jsxs)("div", {
                          className: "GameChipUpdateCountdownTop",
                          children: ["Update in ", (0, MC.jsx)(uC.c, {
                            toTime: VD.countdownInformation.countdownToTime
                          })]
                        }), (0, MC.jsx)("div", {
                          className: "GameChipUpdateCountdownBottom",
                          children: VD.countdownInformation.previewText
                        })]
                      })]
                    }, Ll ? "pending" : "shown"), (0, MC.jsxs)("header", {
                      className: "GameInformationTitle",
                      children: [(0, MC.jsx)("div", {
                        className: "GameInformationTitleAndChips",
                        children: (0, MC.jsxs)("h1", {
                          className: "GameInformationTitleText FullyFancyText",
                          children: [VD.title, " ", VD.variationTitle && (null === (UC = cD.d[oD.gameNameWithVariation]) || void 0 === UC ? void 0 : UC.variationThumbnailUseBigRatio) && (0, MC.jsx)("span", {
                            className: "GameInformationTitleVariation",
                            children: VD.variationTitle
                          })]
                        })
                      }), VD.listedVariations && VD.listedVariations.length > 1 && (0, MC.jsx)("div", {
                        className: QC()("GameInformationVariationList", {
                          GameInformationVariationListBig: null === (dC = cD.d[oD.gameNameWithVariation]) || void 0 === dC ? void 0 : dC.variationThumbnailUseBigRatio
                        }),
                        children: VD.listedVariations.map((CC => {
                          var DC, lC;
                          return (0, MC.jsxs)(JD, {
                            variation: CC,
                            isSelected: oD.gameNameWithVariation === CC,
                            children: [null !== JC && (0, MC.jsx)("div", {
                              className: "GameInformationVariationCCU AnimFadeIn",
                              children: (0, MC.jsxs)("div", {
                                className: "GameInformationVariationCCUInner",
                                children: [(0, MC.jsx)(mC.b, {
                                  name: "user"
                                }), " ", (0, hD.I)(null !== (DC = JC[CC]) && void 0 !== DC ? DC : 0)]
                              })
                            }), (0, MC.jsx)("div", {
                              className: "GameInformationVariationTitle SmallTextBold",
                              children: tC(null !== (lC = cD.d[CC].variationTitle) && void 0 !== lC ? lC : cD.d[CC].title)
                            }), (0, MC.jsx)("div", {
                              className: "ThumbnailBadgesContainer",
                              children: (0, bC.filterBadges)(cD.d[CC].badges).map((CC => (0, MC.jsx)("div", {
                                className: "ThumbnailBadgeContainer " + CC.type,
                                children: (0, MC.jsx)("div", {
                                  className: "ThumbnailBadgeMain",
                                  children: (0, MC.jsx)(SC.d, {
                                    badge: CC
                                  })
                                })
                              }, CC.type)))
                            })]
                          }, CC)
                        }))
                      })]
                    }), VD.description && (0, MC.jsx)("p", {
                      className: "GameInformationDescription",
                      children: VD.description
                    })]
                  }), (0, MC.jsxs)("div", {
                    className: "GameInformationButtonRows",
                    children: [(0, MC.jsxs)("div", {
                      className: "GameInformationButtonRow GameInformationButtonRowPrimary",
                      children: [!Kl && (0, MC.jsx)(cC.f, {
                        tooltipInner: (0, MC.jsx)("div", {
                          children: tC("homePage:rejoinLobbyNumberInfo")
                        }),
                        hoverOnly: !0,
                        children: (0, MC.jsx)(hC.k, {
                          className: "GameInformationButton",
                          padDefaultFocus: !0,
                          showPress: !0,
                          onClick: () => {
                            rl(Al)
                          },
                          children: (0, MC.jsxs)("div", {
                            className: "GameInformationButtonInner",
                            children: [(0, MC.jsx)(mC.b, {
                              name: "play"
                            }), " ", tC("homePage:rejoinLobbyNumber", {
                              number: Al
                            })]
                          })
                        })
                      }), Kl && kl]
                    }), (0, MC.jsxs)("div", {
                      className: "GameInformationButtonRow GameInformationButtonRowSecondary",
                      children: [!Kl && kl, (0, MC.jsxs)("div", {
                        className: "JoinLobbyContainer",
                        children: [(0, MC.jsx)(mC.b, {
                          name: "magnifying-glass",
                          className: "JoinLobbyInputIcon"
                        }), (0, MC.jsx)(rC.c, {
                          className: "JoinLobbyInput",
                          placeholderText: tC("homePage:lobbyName"),
                          maxLength: hD.F,
                          domRef: RD,
                          onValueChange: CC => {
                            CC = (0, hD.lb)(CC), rD(CC)
                          },
                          onEnter: () => {
                            rl(hl.target)
                          }
                        }), (0, MC.jsx)(hC.f, {
                          className: "JoinLobbyButton",
                          showPress: !0,
                          onClick: () => {
                            rl(hl.target)
                          },
                          children: (0, MC.jsxs)("span", {
                            className: "JoinLobbyButtonLabels",
                            children: [(0, MC.jsx)("span", {
                              children: hl.label
                            }), null !== hl.reserveLabel && (0, MC.jsx)("span", {
                              className: "JoinLobbyButtonLabelReserve",
                              "aria-hidden": "true",
                              children: hl.reserveLabel
                            })]
                          })
                        })]
                      })]
                    }), (0, MC.jsxs)("section", {
                      className: QC()("LobbyCollection RecentLobbyCollection", {
                        LobbyCollectionHidden: !Pl
                      }),
                      children: [(0, MC.jsx)("div", {
                        className: "LobbyCollectionHeader RecentLobbyCollectionHeader",
                        children: (0, MC.jsxs)("div", {
                          className: "LobbyCollectionTitle",
                          children: [(0, MC.jsx)(mC.b, {
                            name: "clock-rotate-left"
                          }), Pl && (0, MC.jsx)("h2", {
                            className: "VisuallyHidden",
                            children: tC("homePage:recentlyPlayedLobbies")
                          })]
                        })
                      }), (0, MC.jsx)(uD.d, {
                        lobbyGroups: [mD, fD],
                        onLobbyClick: CC => {
                          rl(CC)
                        },
                        keyPrefix: oD.gameNameWithVariation
                      })]
                    })]
                  })]
                })]
              }), null !== bl && (0, MC.jsx)(qC, {
                eventName: bl
              })]
            }), Rl && (0, MC.jsx)("div", {
              className: "GameInformationBottom",
              children: (0, MC.jsxs)("section", {
                className: "LobbyCollection",
                children: [(0, MC.jsxs)("div", {
                  className: QC()("LobbyCollectionHeader", {
                    SandboxWorldsLobbyCollectionHeader: !0 === VD.showWorldsInsteadOfCustomLobbies
                  }),
                  children: [!0 === VD.showWorldsInsteadOfCustomLobbies && (0, MC.jsxs)("h2", {
                    className: "LobbyCollectionTitle",
                    children: [(0, MC.jsx)(mC.b, {
                      name: "planet-ringed",
                      kit: "duotone"
                    }), (0, MC.jsxs)("div", {
                      className: "LobbyCollectionTitleText",
                      children: [(0, MC.jsx)("div", {
                        className: "LobbyCollectionTitleTextBackground"
                      }), tC("game:worlds")]
                    })]
                  }), !1 === VD.showWorldsInsteadOfCustomLobbies && (0, MC.jsxs)("h2", {
                    className: "LobbyCollectionTitle",
                    children: [(0, MC.jsx)(mC.b, {
                      name: "joystick"
                    }), (0, MC.jsxs)("div", {
                      className: "LobbyCollectionTitleText",
                      children: [(0, MC.jsx)("div", {
                        className: "LobbyCollectionTitleTextBackground"
                      }), tC("homePage:customLobbies")]
                    })]
                  }), (0, MC.jsx)(hC.P, {
                    onClick: () => {
                      Dl("explore")
                    },
                    active: "explore" === Cl,
                    children: tC("general:explore")
                  }), (0, MC.jsx)(hC.P, {
                    onClick: () => {
                      Dl("favourite")
                    },
                    active: "favourite" === Cl,
                    children: tC("homePage:favouriteLobbies")
                  }), (0, MC.jsx)(hC.P, {
                    onClick: () => {
                      Dl("owned")
                    },
                    active: "owned" === Cl,
                    children: tC("homePage:ownedLobbies")
                  })]
                }), (0, MC.jsxs)("div", {
                  className: "CustomLobbyList",
                  children: [(0, MC.jsxs)("div", {
                    className: "CustomLobbyListInner",
                    children: [(0, MC.jsx)(XD.e, {
                      label: "Create",
                      onClick: () => {
                        DD.NotificationProvider.showCustomPopup({
                          body: CC => (0, MC.jsx)(lD.CreateCustomLobby, {
                            gameNameWithVariation: oD.gameNameWithVariation,
                            close: CC
                          }),
                          middleScreenPopupClassName: "CreateCustomLobbyPopup"
                        })
                      }
                    }), !0 === GD && (0, MC.jsx)(XD.i, {}), !1 === GD && (0, MC.jsx)(nD, {
                      customLobbies: zD,
                      favouriteLobbies: ND,
                      toggleLikeLobby: yl,
                      showReport: fC.featureFlags.useSocialFeatures && "owned" !== Cl
                    })]
                  }), El]
                })]
              })
            })]
          }), !Rl && El]
        })
      })
    }

    function JD(CC) {
      let {
        variation: DC,
        isSelected: lC,
        children: oC
      } = CC;
      const LC = cD.d[DC],
        bC = (0, PC.p)(DC, (0, PC.s)(LC)),
        cC = (0, aC.h)(bC),
        hC = (0, AC.g)([(0, PC.l)(DC, (0, PC.e)(LC))]);
      return (0, MC.jsxs)(NC.LinkPreserveSearch, {
        to: (0, FC.t)(DC),
        replace: !0,
        className: QC()("GameInformationVariation", KC.j, {
          SelectedGameInformationVariation: lC
        }),
        onClick: CC => {
          if (!(0, CD.b)(CC)) return;
          const lC = (0, XC.l)(DC);
          vC.i.setItem(lC, DC)
        },
        onMouseEnter: hC.start,
        onMouseLeave: hC.cancel,
        onFocus: hC.start,
        onBlur: hC.cancel,
        style: (0, KC.i)(cC),
        children: [(0, MC.jsx)(KC.e, {
          image: cC
        }), oC]
      })
    }
  },
  7703: (CC, DC, lC) => {
    lC.d(DC, {
      b: () => XC
    });
    var oC = lC(81),
      aC = lC(1700),
      PC = lC(1750),
      AC = lC(5021),
      KC = lC(1228),
      LC = lC(1572),
      vC = lC(1621),
      bC = lC(1581),
      cC = lC(1214),
      hC = lC.n(cC),
      kC = lC(7697),
      QC = lC(1431);

    function rC(CC) {
      let {
        info: DC,
        className: lC
      } = CC;
      const {
        statusText: oC,
        rowText: aC
      } = (0, kC.g)();
      return (0, QC.jsxs)("div", {
        className: hC()("GameApprovalInfoDetails", lC),
        children: [(0, QC.jsxs)("div", {
          className: hC()("GameApprovalInfoSummary", DC.overallPassed ? "Passed" : "Failed"),
          children: [(0, QC.jsx)(bC.b, {
            name: DC.overallPassed ? "circle-check" : "circle-xmark"
          }), (0, QC.jsx)("span", {
            children: oC(DC.status)
          })]
        }), DC.rows.length > 0 && (0, QC.jsx)("div", {
          className: "GameApprovalInfoRows",
          children: DC.rows.map((CC => {
            const {
              label: DC,
              value: lC
            } = aC(CC);
            return (0, QC.jsxs)("div", {
              className: hC()("GameApprovalInfoRow", CC.passed ? "Passed" : "Failed"),
              children: [(0, QC.jsx)(bC.b, {
                name: CC.passed ? "check" : "xmark"
              }), (0, QC.jsxs)("div", {
                className: "GameApprovalInfoRowText",
                children: [(0, QC.jsx)("div", {
                  className: "GameApprovalInfoRowLabel",
                  children: DC
                }), null !== lC && (0, QC.jsx)("div", {
                  className: "GameApprovalInfoRowValue",
                  children: lC
                })]
              })]
            }, CC.kind)
          }))
        })]
      })
    }
    var yC = lC(1312),
      iC = lC(1607);

    function XC(CC) {
      iC.NotificationProvider.showCustomPopup({
        body: () => (0, QC.jsx)(RC, {
          ...CC
        }),
        middleScreenPopupClassName: "ApprovalInfoPopup",
        onClose: () => {},
        unlockPointerKey: "approvalInfoPopup"
      })
    }

    function RC(CC) {
      let {
        schematicId: DC,
        canOverride: lC,
        onApprovalChanged: cC
      } = CC;
      const {
        t: hC
      } = (0, yC.E)(), {
        userContext: kC
      } = (0, KC.b)(), iC = (0, AC.c)(), [XC, RC] = (0, oC.useState)(null), [EC, xC] = (0, oC.useState)(null), [nC, wC] = (0, oC.useState)(!1), uC = (0, oC.useCallback)((() => {
        xC(null), PC.e.getGameApprovalInfo(kC, DC).then((CC => {
          iC.current && RC(CC)
        })).catch((CC => {
          console.error("Failed to get game approval info", CC), iC.current && xC(hC("studio:approvalLoadFailed"))
        }))
      }), [kC, DC, iC, hC]);
      (0, oC.useEffect)((() => {
        uC()
      }), [uC]);
      const jC = CC => {
        nC || (wC(!0), PC.e.setGameApproval(kC, DC, CC).then((() => {
          null === cC || void 0 === cC || cC(), iC.current && uC()
        })).catch((CC => {
          console.error("Failed to set game approval", CC)
        })).finally((() => {
          iC.current && wC(!1)
        })))
      };
      return (0, QC.jsxs)("div", {
        className: "ApprovalInfoPopupBody",
        children: [(0, QC.jsx)("h1", {
          className: "ApprovalInfoPopupTitle",
          children: hC("studio:approvalTitle")
        }), !XC && !EC && (0, QC.jsx)("div", {
          className: "ApprovalInfoPopupLoader",
          children: (0, QC.jsx)(LC.e, {})
        }), EC && (0, QC.jsx)("div", {
          className: "ApprovalInfoPopupError",
          children: EC
        }), XC && (0, QC.jsxs)(QC.Fragment, {
          children: [(0, QC.jsx)(rC, {
            info: XC
          }), lC && (0, QC.jsxs)("div", {
            className: "ApprovalInfoPopupActions",
            children: [!0 !== XC.manualOverride && (0, QC.jsx)(vC.f, {
              tooltipInner: (0, QC.jsx)("div", {
                children: hC("studio:approvalApproveTooltip")
              }),
              children: (0, QC.jsxs)(aC.k, {
                className: "ApprovalInfoPopupActionButton",
                onClick: () => {
                  jC(!0)
                },
                disabled: nC,
                children: [(0, QC.jsx)(bC.b, {
                  name: "check"
                }), " ", hC("studio:approvalApprove")]
              })
            }), !1 !== XC.manualOverride && (0, QC.jsx)(vC.f, {
              tooltipInner: (0, QC.jsx)("div", {
                children: hC("studio:approvalDenyTooltip")
              }),
              children: (0, QC.jsxs)(aC.J, {
                className: "ApprovalInfoPopupActionButton",
                onClick: () => {
                  jC(!1)
                },
                disabled: nC,
                children: [(0, QC.jsx)(bC.b, {
                  name: "xmark"
                }), " ", hC("studio:approvalDeny")]
              })
            }), null !== XC.manualOverride && (0, QC.jsx)(vC.f, {
              tooltipInner: (0, QC.jsx)("div", {
                children: hC("studio:approvalClearOverrideTooltip")
              }),
              children: (0, QC.jsxs)(aC.f, {
                className: "ApprovalInfoPopupActionButton",
                onClick: () => {
                  jC(null)
                },
                disabled: nC,
                children: [(0, QC.jsx)(bC.b, {
                  name: "arrows-rotate"
                }), " ", hC("studio:approvalClearOverride")]
              })
            })]
          })]
        })]
      })
    }
  },
  7697: (CC, DC, lC) => {
    lC.d(DC, {
      c: () => KC,
      g: () => AC
    });
    var oC = lC(382),
      aC = lC(1312);
    const PC = {
      manuallyApproved: "studio:approvalStatusManuallyApproved",
      manuallyAndAutoApproved: "studio:approvalStatusManuallyAndAutoApproved",
      manuallyDenied: "studio:approvalStatusManuallyDenied",
      autoApproved: "studio:approvalStatusAutoApproved",
      notApproved: "studio:approvalStatusNotApproved",
      notIndexed: "studio:approvalStatusNotIndexed"
    };

    function AC() {
      const {
        t: CC,
        selectedLanguage: DC
      } = (0, aC.E)();
      return {
        statusText: DC => CC(PC[DC]),
        rowText: lC => {
          const PC = (CC, lC) => (0, oC._)((0, aC.o)(DC.code, CC), 0, lC),
            AC = (DC, lC) => null === lC ? DC : CC("studio:approvalWithMinDays", {
              value: DC,
              days: lC
            });
          switch (lC.kind) {
            case "ownerAccountAge": {
              const DC = lC.ownerIsLoggedIn ? "studio:approvalAccountAgeLoggedIn" : "studio:approvalAccountAgeNotLoggedIn";
              return {
                label: CC("studio:approvalAccountAgeLabel"),
                value: AC(CC(DC, {
                  age: PC(DC, lC.accountAgeMs)
                }), lC.minAccountAgeDays)
              }
            }
            case "sinceUnbannedOrUnmuted":
              return {
                label: CC("studio:approvalSinceUnbannedLabel"), value: AC(PC("studio:approvalSinceUnbannedLabel", lC.sinceMs), lC.minDays)
              };
            case "reportHold": {
              const {
                detail: DC
              } = lC;
              if (null === DC) return {
                label: CC("studio:approvalUnderInvestigation"),
                value: null
              };
              const oC = DC.weightedReporters.toFixed(1),
                aC = DC.threshold.toFixed(1),
                AC = CC("studio:approvalReportHoldLabel", {
                  hours: DC.windowHours
                });
              if (null === DC.heldUntil) return {
                label: AC,
                value: CC("studio:approvalReportHoldValue", {
                  weightedReporters: oC,
                  threshold: aC
                })
              };
              const KC = "studio:approvalReportHoldValueHeld";
              return {
                label: AC,
                value: CC(KC, {
                  weightedReporters: oC,
                  threshold: aC,
                  time: PC(KC, DC.heldUntil - Date.now())
                })
              }
            }
          }
        }
      }
    }

    function KC(CC) {
      return null === CC.manualOverride && CC.rows.some((CC => "reportHold" === CC.kind && !CC.passed))
    }
  },
  35905: (CC, DC, lC) => {
    lC.d(DC, {
      d: () => PC
    });
    var oC = lC(81),
      aC = lC(4928);

    function PC() {
      const [CC, DC] = (0, oC.useState)(!1);
      return (0, oC.useLayoutEffect)((() => {
        let CC = !0;
        return (0, aC.f)().then((() => {
          CC && DC(!0)
        })), () => {
          CC = !1
        }
      }), []), CC
    }
  },
  10327: (CC, DC, lC) => {
    lC.d(DC, {
      d: () => yC,
      f: () => iC
    });
    var oC = lC(191),
      aC = lC(226),
      PC = lC(1180),
      AC = lC(1194),
      KC = lC(1355),
      LC = lC(2215),
      vC = lC(3466),
      bC = lC(1750),
      cC = lC(1607),
      hC = lC(1237),
      kC = lC(10335),
      QC = lC(1763),
      rC = lC(1790);

    function yC(CC, DC) {
      const lC = !0 === DC.debugResult.gameRefused,
        PC = lC || DC.code === oC.k.REQUEST_TO_MATCHMAKING ? (0, kC.h)(DC.message) : null;
      if (null !== PC) return xC(CC, CC((0, kC.p)(PC)), CC(kC.l[PC])), !0;
      if (lC) return async function(CC) {
        const {
          gameNameWithVariation: DC,
          lobbyName: lC,
          shownLobbyName: oC
        } = LC.gameBridge.latest("connectedGame"), aC = "classic" === DC && (0, KC.z)(lC) ? oC : await (0, vC.f)(CC, DC, lC);
        return "" !== aC ? CC("general:cantJoinGame", {
          game: aC
        }) : CC("general:cantJoinThisGame")
      }(CC).then((lC => {
        xC(CC, lC, DC.message)
      })), !0;
      const {
        joinFailure: AC
      } = DC.debugResult, bC = "refused" === (null === AC || void 0 === AC ? void 0 : AC.at) ? AC.code : null;
      return bC === aC.b.schematicNotPublished.code ? (async function(CC, DC) {
        const lC = XC(),
          oC = await EC(lC);
        if (null === oC || oC.gamePublished) return void xC(CC, CC("general:cantJoinThisGame"), DC);
        await RC(CC, "rocket-launch", CC("studio:gameNotPublishedTitle", {
          game: oC.name
        }), CC("studio:publishInStudio"), lC)
      }(CC, DC.message), !0) : (bC === aC.b.schematicBanned.code || bC === aC.b.customGameTakenDown.code) && (EC(XC()).then((DC => {
        iC(CC, DC)
      })), !0)
    }

    function iC(CC, DC) {
      !0 !== (null === DC || void 0 === DC ? void 0 : DC.takenDown) ? xC(CC, CC("general:cantJoinThisGame"), aC.b.customGameTakenDown.text) : RC(CC, "lock", CC("studio:gameTakenDownTitle", {
        game: DC.name
      }), CC("studio:viewInStudio"), DC.schematicId)
    }

    function XC() {
      return (0, PC.n)(LC.gameBridge.latest("connectedGame").gameNameWithVariation)
    }
    async function RC(CC, DC, lC, oC, aC) {
      !0 === await cC.NotificationProvider.showPromptPopup({
        icon: DC,
        title: lC,
        confirmText: oC,
        cancelText: CC("general:cancel")
      }).getResult() && (0, QC.navigatePreserveSearch)((0, rC.r)((0, AC.d)(aC), "manage"))
    }
    async function EC(CC) {
      try {
        return await bC.e.getGame(await hC.userContextManager.getCurrentUserContext(), CC, !0)
      } catch (DC) {
        return (0, bC.i)(DC) || console.error(`Failed to get game ${CC}`, DC), null
      }
    }

    function xC(CC, DC, lC) {
      cC.NotificationProvider.showPromptPopup({
        icon: "lock",
        title: DC,
        subtitle: lC,
        confirmText: CC("general:ok"),
        cancelText: ""
      })
    }
  },
  10357: (CC, DC, lC) => {
    lC.d(DC, {
      c: () => AC
    });
    var oC = lC(1557),
      aC = lC(1355),
      PC = lC(702);

    function AC(CC) {
      return CC = function(CC, DC) {
        var lC;
        const oC = new URLSearchParams(DC),
          aC = oC.get("lobby"),
          PC = oC.get("vm"),
          AC = null !== (lC = aC) && void 0 !== lC ? lC : CC.lobbyName,
          KC = null !== PC && void 0 !== PC ? PC : CC.directJoinVmUrl;
        if (AC === CC.lobbyName && KC === CC.directJoinVmUrl) return CC;
        return {
          ...CC,
          lobbyName: AC,
          directJoinVmUrl: KC
        }
      }(CC, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ""), CC = function(CC) {
        if ((0, PC.O)(CC.directJoinVmUrl)) return CC;
        const DC = (0, aC.T)(CC.directJoinVmUrl);
        null === DC && (CC.directJoinVmUrl = void 0);
        return CC
      }(CC = function(CC) {
        if ((0, PC.O)(CC.gameNameWithVariation)) return CC;
        return CC.gameNameWithVariation = (0, oC.m)(CC.gameNameWithVariation), CC
      }(CC))
    }
  },
  10335: (CC, DC, lC) => {
    lC.d(DC, {
      c: () => PC,
      g: () => AC,
      h: () => KC,
      l: () => vC,
      p: () => LC
    });
    var oC = lC(226),
      aC = lC(5671);

    function PC(CC) {
      return AC(CC) === oC.b.gameOrPluginOnPlayerAuthRejected.code
    }

    function AC(CC) {
      return "object" === typeof CC && null !== CC ? CC.code : void 0
    }

    function KC(CC) {
      var DC;
      return null !== (DC = Object.keys(aC.b).find((DC => aC.b[DC] === CC))) && void 0 !== DC ? DC : null
    }

    function LC(CC) {
      return "notWhitelisted" === CC ? "customLobby:cantJoinNotWhitelistedTitle" : "customLobby:cantJoinWorld"
    }
    const vC = {
      private: "customLobby:cantJoinPrivate",
      notWhitelisted: "customLobby:cantJoinNotWhitelisted",
      banned: "customLobby:cantJoinBanned",
      adminLocked: "customLobby:cantJoinAdminLocked"
    }
  },
  38422: (CC, DC, lC) => {
    lC.d(DC, {
      b: () => aC,
      f: () => oC
    });
    const oC = "skyblockSkills",
      aC = "skills_test_gym"
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);