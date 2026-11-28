export const id = 144;
export const ids = [144, 715];
export const modules = {
  37799: (JJ, ZJ, cJ) => {
    cJ.r(ZJ), cJ.d(ZJ, {
      default: () => MZ
    });
    var eJ = cJ(365),
      sJ = cJ(4847),
      nJ = cJ(4875),
      WJ = cJ(4871),
      PJ = cJ(4869),
      xJ = cJ(1201),
      FJ = cJ(31),
      iJ = cJ(1880),
      hJ = cJ(1440),
      SJ = cJ(1536),
      RJ = cJ(1116),
      CJ = cJ.n(RJ),
      tJ = cJ(1803),
      gJ = cJ(45),
      pJ = cJ(56),
      qJ = cJ(3376),
      jJ = cJ(1389),
      IJ = cJ(1725),
      wJ = cJ(1138),
      LJ = cJ(4740),
      AJ = cJ(5369),
      bJ = cJ(3732),
      EJ = cJ(2046),
      HJ = cJ(4838),
      aJ = cJ(1887),
      vJ = cJ(1591),
      zJ = cJ(3105),
      QJ = cJ(1400),
      VJ = cJ(3768),
      GJ = cJ(4317),
      kJ = cJ(1317);
    const dJ = 15e3,
      MJ = 2500;

    function YJ(JJ) {
      var ZJ;
      let {
        eventName: cJ
      } = JJ;
      const {
        t: eJ
      } = (0, xJ.y)(), sJ = aJ.i[cJ], [nJ, WJ] = (0, gJ.useState)((() => Date.now() >= sJ.endsAt.getTime())), [PJ, FJ] = (0, gJ.useState)("overall"), iJ = function(JJ, ZJ) {
        const {
          userContext: cJ,
          isUserContextUpdating: eJ
        } = (0, wJ.b)(), sJ = `${JJ}:${ZJ}`, [nJ, WJ] = (0, gJ.useState)({
          requestKey: sJ,
          leaderboard: {
            status: "loading"
          }
        });
        return (0, gJ.useEffect)((() => {
          if (eJ) return;
          let nJ, PJ = !1;
          const xJ = async () => {
            if ("visible" === document.visibilityState) try {
              const eJ = await vJ.b.getGameEventLeaderboard(cJ, {
                event: JJ,
                scope: ZJ
              });
              PJ || WJ({
                requestKey: sJ,
                leaderboard: {
                  status: "loaded",
                  leaderboard: eJ
                }
              })
            } catch {
              PJ || WJ((JJ => JJ.requestKey === sJ && "loaded" === JJ.leaderboard.status ? JJ : {
                requestKey: sJ,
                leaderboard: {
                  status: "unavailable"
                }
              }))
            }
            PJ || (nJ = setTimeout(xJ, dJ))
          };
          return xJ(), () => {
            PJ = !0, clearTimeout(nJ)
          }
        }), [JJ, ZJ, sJ, cJ, eJ]), nJ.requestKey === sJ ? nJ.leaderboard : {
          status: "loading"
        }
      }(cJ, PJ), hJ = function(JJ) {
        const ZJ = (0, gJ.useRef)(null),
          cJ = (0, gJ.useRef)(0),
          eJ = (0, gJ.useRef)(),
          [sJ, nJ] = (0, gJ.useState)({});
        return (0, gJ.useEffect)((() => {
          const sJ = null === JJ || void 0 === JJ ? void 0 : JJ.entries;
          if (!sJ) return;
          const WJ = new Map(sJ.map((JJ => [JJ.player.name, JJ.value]))),
            PJ = ZJ.current;
          if (ZJ.current = WJ, null === PJ) return;
          const xJ = {};
          for (const [JJ, ZJ] of WJ) {
            const eJ = PJ.get(JJ);
            void 0 !== eJ && ZJ > eJ && (xJ[JJ] = {
              amount: ZJ - eJ,
              key: cJ.current++
            })
          }
          0 !== Object.keys(xJ).length && (nJ(xJ), clearTimeout(eJ.current), eJ.current = setTimeout((() => {
            nJ({})
          }), MJ))
        }), [JJ]), (0, gJ.useEffect)((() => () => {
          clearTimeout(eJ.current)
        }), []), sJ
      }("loaded" === iJ.status ? iJ.leaderboard : null), SJ = function(JJ) {
        const [ZJ, cJ] = (0, gJ.useState)(null), eJ = "loaded" === JJ.status ? JJ.leaderboard.goalProgress : void 0;
        return (0, gJ.useEffect)((() => {
          eJ && cJ(eJ)
        }), [eJ]), ZJ
      }(iJ), RJ = zJ.g[`profileEffect_${sJ.prizePack}`];
      if (nJ) return null;
      const tJ = "loaded" === iJ.status ? iJ.leaderboard : null,
        pJ = null !== (ZJ = null === tJ || void 0 === tJ ? void 0 : tJ.entries) && void 0 !== ZJ ? ZJ : null,
        qJ = null !== tJ && void 0 !== tJ && tJ.own && null !== pJ && !pJ.some((JJ => JJ.isOwn)) ? tJ.own : null;
      return (0, kJ.jsx)("section", {
        className: "GameEventPanel AnimFadeIn",
        children: (0, kJ.jsxs)("div", {
          className: "GameEventPanelCard",
          children: [(0, kJ.jsxs)("div", {
            className: "GameEventPanelInfo",
            children: [(0, kJ.jsxs)("div", {
              className: "GameEventPanelStatus",
              children: [(0, kJ.jsxs)("span", {
                className: "GameEventPanelLive",
                children: [(0, kJ.jsx)("span", {
                  className: "GameEventPanelLiveDot"
                }), eJ("gameEvents:live")]
              }), (0, kJ.jsxs)("span", {
                className: "GameEventPanelEndsIn",
                children: [eJ("gameEvents:endsIn"), (0, kJ.jsx)(bJ.b, {
                  toTime: sJ.endsAt,
                  onReachEndOfCountdown: () => {
                    WJ(!0)
                  }
                })]
              })]
            }), (0, kJ.jsx)("h2", {
              className: "GameEventPanelTitle",
              children: eJ(sJ.titleKey)
            }), (0, kJ.jsxs)("div", {
              className: "GameEventPanelPrize",
              children: [(0, kJ.jsxs)("div", {
                className: "GameEventPanelPrizeSummary",
                children: [RJ && (0, kJ.jsx)("div", {
                  className: "GameEventPanelPrizePreview",
                  children: (0, kJ.jsx)(RJ, {})
                }), (0, kJ.jsxs)("div", {
                  className: "GameEventPanelPrizeText",
                  children: [(0, kJ.jsx)("div", {
                    className: "GameEventPanelPrizeLabel",
                    children: eJ("gameEvents:prize")
                  }), (0, kJ.jsx)("div", {
                    className: "GameEventPanelPrizeName",
                    children: eJ(sJ.prizeNameKey)
                  })]
                })]
              }), (0, kJ.jsx)(uJ, {
                event: sJ,
                progress: SJ
              })]
            })]
          }), (0, kJ.jsxs)("div", {
            className: "GameEventPanelLeaderboard",
            children: [(0, kJ.jsxs)("div", {
              className: "GameEventPanelLeaderboardHeader",
              children: [(0, kJ.jsx)("h3", {
                className: "GameEventPanelLeaderboardTitle",
                children: eJ(sJ.leaderboard.titleKey)
              }), (0, kJ.jsx)(GJ.c, {
                ariaLabel: eJ("gameEvents:leaderboardScope"),
                options: aJ.e.map((JJ => ({
                  value: JJ,
                  label: eJ(`gameEvents:${JJ}Scope`)
                }))),
                value: PJ,
                onChange: FJ
              })]
            }), "loading" === iJ.status && (0, kJ.jsx)("div", {
              className: "GameEventPanelLeaderboardLoader AnimFadeIn",
              children: (0, kJ.jsx)(QJ.d, {})
            }), ("unavailable" === iJ.status || "loaded" === iJ.status && null === pJ) && (0, kJ.jsx)("div", {
              className: "GameEventPanelLeaderboardMessage",
              children: eJ("gameEvents:leaderboardUnavailable")
            }), null !== pJ && 0 === pJ.length && (0, kJ.jsx)("div", {
              className: "GameEventPanelLeaderboardMessage",
              children: eJ("friends" === PJ ? "gameEvents:friendsLeaderboardEmpty" : "gameEvents:leaderboardEmpty")
            }), null !== pJ && pJ.length > 0 && (0, kJ.jsx)("ol", {
              className: "GameEventPanelRows",
              children: pJ.map((JJ => {
                const ZJ = hJ[JJ.player.name];
                return (0, kJ.jsxs)("li", {
                  className: CJ()("GameEventPanelRow", {
                    GameEventPanelRowOwn: JJ.isOwn,
                    GameEventPanelRowTop: JJ.rank <= 3
                  }),
                  children: [(0, kJ.jsxs)("span", {
                    className: "GameEventPanelRank",
                    children: ["#", JJ.rank]
                  }), (0, kJ.jsx)("div", {
                    className: "GameEventPanelPlayer",
                    children: (0, kJ.jsx)(VJ.f, {
                      playerSocialPreview: {
                        ...JJ.player,
                        location: {
                          status: "offline"
                        }
                      },
                      showLocation: !1
                    })
                  }), void 0 !== ZJ && (0, kJ.jsxs)("span", {
                    className: "GameEventPanelGain",
                    children: ["+", ZJ.amount.toLocaleString()]
                  }, ZJ.key), (0, kJ.jsx)("span", {
                    className: "GameEventPanelScore",
                    children: JJ.value.toLocaleString()
                  })]
                }, JJ.player.name)
              }))
            }), qJ && (0, kJ.jsxs)("div", {
              className: "GameEventPanelRow GameEventPanelRowOwn GameEventPanelOwnRow",
              children: [(0, kJ.jsxs)("span", {
                className: "GameEventPanelRank",
                children: ["#", qJ.rank.toLocaleString()]
              }), (0, kJ.jsx)("span", {
                className: "GameEventPanelPlayer",
                children: eJ("gameEvents:yourPlace")
              }), (0, kJ.jsx)("span", {
                className: "GameEventPanelScore",
                children: qJ.value.toLocaleString()
              })]
            })]
          })]
        })
      })
    }

    function uJ(JJ) {
      let {
        event: ZJ,
        progress: cJ
      } = JJ;
      const {
        t: eJ
      } = (0, xJ.y)(), sJ = null !== cJ && ZJ.prizeGoals.some(((JJ, ZJ) => cJ[ZJ] >= JJ.target));
      return (0, kJ.jsxs)("div", {
        className: "GameEventPanelGoals",
        children: [(0, kJ.jsx)("div", {
          className: "GameEventPanelGoalsHeading",
          children: eJ(sJ ? "gameEvents:prizeEarned" : "gameEvents:goalsHeading")
        }), (0, kJ.jsx)("div", {
          className: "GameEventPanelGoalRow",
          children: ZJ.prizeGoals.map(((JJ, ZJ) => {
            const sJ = null === cJ ? null : Math.min(cJ[ZJ], JJ.target);
            return (0, kJ.jsxs)(gJ.Fragment, {
              children: [ZJ > 0 && (0, kJ.jsx)("div", {
                className: "GameEventPanelGoalsOr",
                children: eJ("gameEvents:goalsOr")
              }), (0, kJ.jsxs)("div", {
                className: CJ()("GameEventPanelGoal", {
                  GameEventPanelGoalDone: sJ === JJ.target
                }),
                children: [(0, kJ.jsx)("span", {
                  className: "GameEventPanelGoalLabel",
                  children: eJ(JJ.labelKey)
                }), (0, kJ.jsxs)("div", {
                  className: "GameEventPanelGoalBar",
                  children: [(0, kJ.jsx)("div", {
                    className: "GameEventPanelGoalBarFill",
                    style: {
                      width: (null !== sJ && void 0 !== sJ ? sJ : 0) / JJ.target * 100 + "%"
                    }
                  }), null !== sJ && (0, kJ.jsxs)("span", {
                    className: "GameEventPanelGoalCount",
                    children: [sJ.toLocaleString(), " / ", JJ.target.toLocaleString()]
                  })]
                })]
              })]
            }, JJ.board)
          }))
        })]
      })
    }
    var OJ = cJ(1646),
      KJ = cJ(1706),
      lJ = cJ(1102),
      NJ = cJ(782),
      yJ = cJ(4820);

    function DJ(JJ) {
      let {
        gameNameWithVariation: ZJ
      } = JJ;
      const cJ = (0, OJ.A)(ZJ),
        [eJ, sJ] = (0, gJ.useState)(null);
      if ((0, gJ.useEffect)((() => {
          if (!cJ) return;
          let JJ = !0;
          return (0, KJ.k)(cJ).then((ZJ => {
            JJ && sJ(ZJ)
          })).catch((JJ => {
            console.error(`Failed to load the page copy for ${cJ.name}`, JJ)
          })), () => {
            JJ = !1
          }
        }), [cJ]), !cJ || !eJ || eJ.name !== cJ.name) return null;
      const nJ = (0, KJ.i)(eJ),
        WJ = new Set((0, lJ.d)((0, NJ.i)()).map((JJ => (0, OJ.s)(JJ)))),
        PJ = eJ.similarGames.filter((JJ => WJ.has((0, OJ.s)(JJ))));
      return (0, kJ.jsx)("div", {
        className: "GamePageContent",
        children: (0, kJ.jsxs)("div", {
          className: "GamePageContentColumns",
          children: [(0, kJ.jsxs)("section", {
            className: "GamePageContentSection",
            children: [(0, kJ.jsx)("h2", {
              children: nJ.whatIs
            }), eJ.whatIs.map((JJ => (0, kJ.jsx)("p", {
              children: JJ
            }, JJ)))]
          }), (0, kJ.jsxs)("section", {
            className: "GamePageContentSection",
            children: [(0, kJ.jsx)("h2", {
              children: nJ.howToPlay
            }), eJ.howToPlay.map((JJ => (0, kJ.jsx)("p", {
              children: JJ
            }, JJ)))]
          }), (0, kJ.jsxs)("section", {
            className: "GamePageContentSection",
            children: [(0, kJ.jsx)("h2", {
              children: nJ.features
            }), (0, kJ.jsx)("ul", {
              children: eJ.features.map((JJ => (0, kJ.jsx)("li", {
                children: JJ
              }, JJ)))
            })]
          }), (0, kJ.jsxs)("aside", {
            className: "GamePageContentSection",
            children: [(0, kJ.jsx)("h2", {
              children: nJ.tips
            }), (0, kJ.jsx)("ul", {
              children: eJ.tips.map((JJ => (0, kJ.jsx)("li", {
                children: JJ
              }, JJ)))
            })]
          }), (0, kJ.jsxs)("section", {
            className: "GamePageContentSection GamePageContentFaq",
            children: [(0, kJ.jsx)("h2", {
              children: nJ.faq
            }), eJ.faq.map((JJ => {
              let {
                question: ZJ,
                answer: cJ
              } = JJ;
              return (0, kJ.jsxs)("div", {
                className: "GamePageContentFaqItem",
                children: [(0, kJ.jsx)("h3", {
                  children: ZJ
                }), (0, kJ.jsx)("p", {
                  children: cJ
                })]
              }, ZJ)
            }))]
          }), PJ.length > 0 && (0, kJ.jsxs)("nav", {
            className: "GamePageContentSection GamePageContentSimilarGamesSection",
            children: [(0, kJ.jsx)("h2", {
              children: nJ.similarGames
            }), (0, kJ.jsx)("ul", {
              className: "GamePageContentSimilarGames",
              children: PJ.map((JJ => (0, kJ.jsx)("li", {
                children: (0, kJ.jsx)(yJ.h, {
                  source: {
                    type: "game",
                    gameNameWithVariation: JJ
                  },
                  entrySource: "other",
                  gameWidth: "100%",
                  useLongRatio: !0
                })
              }, JJ)))
            })]
          })]
        })
      })
    }
    var BJ = cJ(1409),
      rJ = cJ(80),
      mJ = cJ(1140),
      fJ = cJ(35522),
      XJ = cJ(1771),
      UJ = cJ(1623),
      TJ = cJ(1610),
      oJ = cJ(1722),
      JZ = cJ(1552),
      ZZ = cJ(1427),
      cZ = cJ(37807),
      eZ = cJ(1259),
      sZ = cJ(1084),
      nZ = cJ(378),
      WZ = cJ(1091),
      PZ = cJ(1637),
      xZ = cJ(10269),
      FZ = cJ(16),
      iZ = cJ(3637),
      hZ = cJ(829),
      SZ = cJ(1247),
      RZ = cJ(7567),
      CZ = cJ(4824);

    function tZ(JJ) {
      let {
        preview: ZJ,
        isBroken: cJ
      } = JJ;
      const eJ = null === ZJ ? null : (0, nJ.c)(ZJ, "small"),
        WJ = (0, sJ.d)(null !== eJ && void 0 !== eJ ? eJ : nJ.j);
      return null === ZJ ? (0, kJ.jsx)("div", {
        className: CJ()("FeaturedGamesPopupSlotThumbnail FeaturedGamesPopupSlotThumbnailEmpty", {
          FeaturedGamesPopupSlotThumbnailBroken: cJ
        }),
        children: (0, kJ.jsx)(BJ.e, {
          name: cJ ? "triangle-exclamation" : "star"
        })
      }) : (0, kJ.jsx)("div", {
        className: CJ()("FeaturedGamesPopupSlotThumbnail", PJ.d),
        style: (0, PJ.c)(WJ),
        role: "img",
        "aria-label": ZJ.name,
        children: (0, kJ.jsx)(PJ.b, {
          image: WJ
        })
      })
    }

    function gZ(JJ) {
      let {
        schematicId: ZJ,
        gameName: cJ
      } = JJ;
      const {
        userContext: sJ
      } = (0, wJ.b)(), nJ = (0, CZ.b)(), [WJ, PJ] = (0, gJ.useState)(null), [xJ, FJ] = (0, gJ.useState)(null), [iJ, hJ] = (0, gJ.useState)(!1), RJ = (0, gJ.useCallback)((() => {
        FJ(null), vJ.b.getFeaturedGames(sJ).then((JJ => {
          nJ.current && PJ(JJ.slots)
        })).catch((JJ => {
          console.error("Failed to get featured games", JJ), nJ.current && FJ("Failed to load featured games")
        }))
      }), [sJ, nJ]);
      (0, gJ.useEffect)((() => {
        RJ()
      }), [RJ]);
      const CJ = (JJ, ZJ) => {
        iJ || (hJ(!0), vJ.b.setFeaturedGame(sJ, JJ, ZJ).then((() => {
          nJ.current && RJ()
        })).catch((JJ => {
          console.error("Failed to set featured game", JJ), nJ.current && FJ("Failed to update the featured slot")
        })).finally((() => {
          nJ.current && hJ(!1)
        })))
      };
      return (0, kJ.jsxs)("div", {
        className: "FeaturedGamesPopupBody",
        children: [(0, kJ.jsx)("h1", {
          className: "FeaturedGamesPopupTitle",
          children: "Featured Games"
        }), !WJ && !xJ && (0, kJ.jsx)("div", {
          className: "FeaturedGamesPopupLoader",
          children: (0, kJ.jsx)(QJ.d, {})
        }), xJ && (0, kJ.jsx)("div", {
          className: "FeaturedGamesPopupError",
          children: xJ
        }), WJ && (0, kJ.jsxs)(kJ.Fragment, {
          children: [(0, kJ.jsx)("div", {
            className: "FeaturedGamesPopupSlots",
            children: WJ.map((JJ => {
              const cJ = JJ.schematicId === ZJ,
                sJ = null === JJ.schematicId,
                {
                  categoryGroup: nJ
                } = eJ.L[JJ.slotId];
              return (0, kJ.jsxs)("div", {
                className: "FeaturedGamesPopupSlot",
                children: [(0, kJ.jsx)(tZ, {
                  preview: JJ.preview,
                  isBroken: !sJ
                }), (0, kJ.jsxs)("div", {
                  className: "FeaturedGamesPopupSlotText",
                  children: [(0, kJ.jsxs)("div", {
                    className: "FeaturedGamesPopupSlotLabel",
                    children: [(0, eJ.nb)(nJ), " \xb7 position", " ", (0, eJ.P)(JJ.slotId, eJ.Ob) + 1, " of", " ", (0, eJ.Lb)(nJ, eJ.Ob)]
                  }), sJ && (0, kJ.jsx)("div", {
                    className: "FeaturedGamesPopupSlotEmpty",
                    children: "Empty"
                  }), !sJ && null !== JJ.preview && (0, kJ.jsx)("div", {
                    className: "FeaturedGamesPopupSlotGame",
                    children: JJ.preview.name
                  }), !sJ && null === JJ.preview && (0, kJ.jsxs)("div", {
                    className: "FeaturedGamesPopupSlotMissing",
                    children: [(0, kJ.jsx)(BJ.e, {
                      name: "triangle-exclamation"
                    }), " Pinned game is no longer published"]
                  })]
                }), (0, kJ.jsxs)("div", {
                  className: "FeaturedGamesPopupSlotActions",
                  children: [sJ && (0, kJ.jsxs)(SJ.u, {
                    className: "FeaturedGamesPopupSlotButton",
                    onClick: () => {
                      CJ(JJ.slotId, ZJ)
                    },
                    disabled: iJ,
                    children: [(0, kJ.jsx)(BJ.e, {
                      name: "star"
                    }), " Feature here"]
                  }), !sJ && !cJ && (0, kJ.jsxs)(SJ.X, {
                    className: "FeaturedGamesPopupSlotButton",
                    onClick: () => {
                      CJ(JJ.slotId, ZJ)
                    },
                    disabled: iJ,
                    children: [(0, kJ.jsx)(BJ.e, {
                      name: "star"
                    }), " Replace"]
                  }), !sJ && (0, kJ.jsxs)(SJ.Q, {
                    className: "FeaturedGamesPopupSlotButton",
                    onClick: () => {
                      CJ(JJ.slotId, null)
                    },
                    disabled: iJ,
                    children: [(0, kJ.jsx)(BJ.e, {
                      name: "xmark"
                    }), " Clear"]
                  })]
                })]
              }, JJ.slotId)
            }))
          }), (0, kJ.jsx)("p", {
            className: "FeaturedGamesPopupHint",
            children: "A game leaves its slot once it ranks higher on its own."
          })]
        })]
      })
    }
    var pZ = cJ(5538),
      qZ = cJ(5406),
      jZ = cJ(4764);
    const IZ = 8,
      wZ = 12;

    function LZ(JJ) {
      let {
        customLobbies: ZJ,
        favouriteLobbies: cJ,
        toggleLikeLobby: eJ,
        showReport: sJ
      } = JJ;
      const [nJ, WJ] = (0, gJ.useState)(IZ);
      return (0, gJ.useEffect)((() => {
        if (nJ >= ZJ.length) return;
        let JJ = !0;
        return (0, jZ.f)().then((() => {
          JJ && WJ(nJ + wZ)
        })), () => {
          JJ = !1
        }
      }), [nJ, ZJ.length]), (0, kJ.jsx)(kJ.Fragment, {
        children: ZJ.slice(0, nJ).map((JJ => (0, kJ.jsx)(qZ.c, {
          customLobby: JJ,
          favouriteLobbies: cJ,
          toggleLikeLobby: eJ,
          showReport: sJ
        }, JJ.name)))
      })
    }
    var AZ = cJ(5409),
      bZ = cJ(5427),
      EZ = cJ(5385),
      HZ = cJ(4895),
      aZ = cJ(5487),
      vZ = cJ(10243),
      zZ = cJ(211);
    const QZ = {
      skyblock: [cJ(37838).c]
    };
    var VZ = cJ(640);
    const GZ = {
      listedVariations: null,
      backgroundImage: nJ.j,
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

    function kZ(JJ, ZJ) {
      const cJ = hZ.g[JJ.schematicId];
      return {
        listedVariations: [],
        backgroundImage: (0, nJ.c)(JJ, "large"),
        badges: [],
        category: JJ.gameCategory,
        title: void 0 !== (null === cJ || void 0 === cJ ? void 0 : cJ.title) ? ZJ(cJ.title) : JJ.name,
        variationTitle: null,
        description: void 0 !== (null === cJ || void 0 === cJ ? void 0 : cJ.description) ? ZJ(cJ.description) : JJ.description,
        ownerSocialPreviewWithoutLocation: "owner" in JJ ? JJ.owner : null,
        ccu: JJ.ccu,
        favourites: JJ.favourites,
        isFavourite: null,
        useRejoinLastLobbyButton: "persistWorld" in JJ ? JJ.persistWorld : null,
        showWorldsInsteadOfCustomLobbies: !1,
        canCreateCustomLobbies: !0,
        countdownInformation: null
      }
    }

    function dZ(JJ) {
      var ZJ, cJ, eJ;
      return null !== (ZJ = null !== (cJ = (0, zZ.n)() ? function(JJ) {
        for (const [ZJ, cJ] of Object.entries(QZ)) {
          const eJ = [ZJ, ...cJ.map((JJ => (0, nZ.$b)(ZJ, JJ)))];
          if (eJ.includes(JJ)) return eJ
        }
        return null
      }(JJ) : null) && void 0 !== cJ ? cJ : null === (eJ = hZ.d[JJ]) || void 0 === eJ ? void 0 : eJ.listedVariations) && void 0 !== ZJ ? ZJ : null
    }

    function MZ() {
      const {
        gameNameWithVariation: JJ
      } = (0, UJ.y)();
      if ((0, gJ.useEffect)(HZ.q, []), JJ && (0, eZ.r)(JJ)) return (0, kJ.jsx)(YZ, {
        urlId: JJ
      }, JJ);
      const ZJ = JJ && (0, sZ.k)(JJ) ? JJ : "firstParty";
      return (0, kJ.jsx)(OZ, {}, ZJ)
    }

    function YZ(JJ) {
      let {
        urlId: ZJ
      } = JJ;
      const {
        t: cJ
      } = (0, xJ.y)(), {
        userContext: eJ,
        isUserContextUpdating: sJ
      } = (0, wJ.b)(), nJ = (0, gJ.useMemo)((() => (0, XJ.h)(ZJ)), [ZJ]);
      (0, gJ.useMemo)((() => {
        if (null === nJ) return;
        const JJ = mJ.userContextManager.peekCurrentUserContext();
        (null !== JJ ? vJ.b.getGame(JJ, nJ.schematicId) : mJ.userContextManager.getCurrentUserContext().then((JJ => vJ.b.getGame(JJ, nJ.schematicId)))).catch((JJ => {
          null === (0, vJ.j)(JJ) && console.error(`Failed to get the custom game ${nJ.schematicId}`, JJ), (0, XJ.g)(ZJ)
        }))
      }), [nJ, ZJ]);
      const [WJ, PJ] = (0, gJ.useState)(null), FJ = (0, fJ.c)();
      (0, gJ.useEffect)((() => {
        if (null !== nJ || sJ) return;
        let JJ = !0;
        return vJ.b.getGameByUrlId(eJ, ZJ).then((eJ => {
          JJ && (eJ.takenDown ? uZ(cJ, eJ) : PJ({
            urlId: ZJ,
            game: eJ
          }))
        })).catch((eJ => {
          const sJ = null !== (0, vJ.j)(eJ);
          sJ || console.error(`Failed to find the custom game with urlId ${ZJ}`, eJ), JJ && (sJ ? uZ(cJ, null) : (0, TJ.navigateToHomePage)())
        })), () => {
          JJ = !1
        }
      }), [ZJ, nJ, sJ, eJ, cJ]);
      const iJ = null !== nJ && void 0 !== nJ ? nJ : (null === WJ || void 0 === WJ ? void 0 : WJ.urlId) === ZJ ? WJ.game : null;
      return null === iJ ? (0, kJ.jsx)(QJ.d, {}) : FJ ? (0, kJ.jsx)(OZ, {
        gameNameWithVariation: (0, sZ.u)(iJ.schematicId),
        knownCustomGame: iJ
      }, iJ.schematicId) : null
    }

    function uZ(JJ, ZJ) {
      (0, TJ.navigateToHomePage)(), (0, vZ.f)(JJ, ZJ)
    }

    function OZ(JJ) {
      var ZJ, cJ, WJ, RJ, aJ, zJ, QJ, GJ;
      let {
        gameNameWithVariation: dJ,
        knownCustomGame: MJ = null
      } = JJ;
      const {
        t: uJ
      } = (0, xJ.y)();
      (0, iZ.i)();
      const KJ = (0, iZ.p)(),
        {
          userContext: lJ,
          isUserContextUpdating: NJ
        } = (0, wJ.b)(),
        yJ = (0, EZ.g)(),
        mJ = (0, TJ.useNavigatePreserveSearch)(),
        fJ = (0, UJ.y)(),
        XJ = (0, gJ.useMemo)((() => dJ ? {
          gameNameWithVariation: dJ
        } : fJ), [dJ, fJ]),
        JZ = (0, xZ.d)(XJ),
        eZ = (0, gJ.useMemo)((() => {
          const JJ = function(JJ) {
            var ZJ, cJ;
            const eJ = dZ(JJ);
            if (!eJ || 0 === eJ.length || eJ.includes(JJ)) return JJ;
            const sJ = FJ.k.getItem((0, qJ.m)(JJ));
            if (sJ && eJ.includes(sJ)) return sJ;
            return null !== (ZJ = null === (cJ = hZ.d[JJ]) || void 0 === cJ ? void 0 : cJ.defaultListedVariation) && void 0 !== ZJ ? ZJ : eJ[0]
          }(JZ.gameNameWithVariation);
          return JJ === JZ.gameNameWithVariation ? JZ : {
            ...JZ,
            gameNameWithVariation: JJ
          }
        }), [JZ]);
      (0, gJ.useEffect)((() => {
        const JJ = JZ.gameNameWithVariation;
        eZ.gameNameWithVariation !== JJ && JJ !== (0, nZ.cc)(JJ) && mJ((0, OJ.v)(eZ.gameNameWithVariation), {
          replace: !0
        })
      }), [eZ.gameNameWithVariation, JZ.gameNameWithVariation, mJ]);
      const [CZ, tZ] = (0, gJ.useState)(""), jZ = gJ.useRef(null), [IZ, wZ] = (0, gJ.useState)(), HZ = (0, sZ.k)(eZ.gameNameWithVariation), vZ = (0, gJ.useMemo)((() => HZ ? null : function(JJ, ZJ, cJ) {
        var eJ, sJ;
        const WJ = hZ.d[JJ];
        return (0, VZ.G)(WJ) ? null : {
          listedVariations: dZ(JJ),
          backgroundImage: (0, nJ.g)(JJ, (0, nJ.b)(WJ)),
          badges: (0, iJ.filterBadges)(WJ.badges),
          category: WJ.type,
          title: cJ(WJ.title),
          variationTitle: WJ.variationTitle ? cJ(WJ.variationTitle) : null,
          description: cJ(WJ.description),
          ownerSocialPreviewWithoutLocation: null,
          ccu: null !== ZJ ? null !== (eJ = ZJ[JJ]) && void 0 !== eJ ? eJ : 0 : null,
          favourites: null,
          isFavourite: null,
          useRejoinLastLobbyButton: WJ.useRejoinLastLobbyButton,
          showWorldsInsteadOfCustomLobbies: WJ.showWorldsInsteadOfCustomLobbies,
          canCreateCustomLobbies: null === (sJ = WJ.canCreateCustomLobbies) || void 0 === sJ || sJ,
          countdownInformation: (0, qJ.j)(JJ)
        }
      }(eZ.gameNameWithVariation, KJ, uJ)), [HZ, eZ.gameNameWithVariation, KJ, uJ]), [zZ, QZ] = (0, gJ.useState)(!1), [MZ, YZ] = (0, gJ.useState)(null), [OZ, lZ] = (0, gJ.useState)((() => MJ ? kZ(MJ, uJ) : GZ)), NZ = null !== vZ && void 0 !== vZ ? vZ : OZ, [yZ] = (0, gJ.useState)(NZ === GZ), DZ = (0, sJ.d)(NZ.backgroundImage, {
        keepPrevious: !0,
        decode: !0
      }), {
        recentlyPlayedPublicLobbies: BZ,
        recentlyPlayedCustomLobbies: rZ
      } = (0, gJ.useMemo)((() => function(JJ, ZJ, cJ, eJ) {
        var sJ;
        const nJ = JJ => {
            const cJ = (0, sZ.q)(JJ),
              eJ = ZJ.find((ZJ => "custom" === ZJ.type ? ZJ.schematicId === cJ : ZJ.gameNameWithVariation === JJ));
            return eJ ? [...eJ.recentLobbies] : []
          },
          WJ = (0, iJ.getRecentGameNameWithVariationLobbiesKey)(JJ),
          PJ = null !== (sJ = FJ.k.getItem(WJ)) && void 0 !== sJ ? sJ : [],
          xJ = [...nJ(JJ), ...PJ],
          hJ = [];
        for (const FJ of xJ)(0, SZ.G)(FJ) && !hJ.includes(FJ) && hJ.push(FJ);
        let SJ = xJ;
        if (cJ) {
          const JJ = nJ("classic_worlds"),
            ZJ = xJ.filter((ZJ => !JJ.includes(ZJ)));
          SJ = [...JJ, ...ZJ]
        }
        const RJ = [],
          CJ = !1 === eJ ? [] : SJ;
        for (const FJ of CJ)(0, SZ.G)(FJ) || RJ.includes(FJ) || RJ.push(FJ);
        return {
          recentlyPlayedPublicLobbies: hJ,
          recentlyPlayedCustomLobbies: RJ
        }
      }(eZ.gameNameWithVariation, yJ, NZ.showWorldsInsteadOfCustomLobbies, NZ.canCreateCustomLobbies)), [eZ.gameNameWithVariation, yJ, NZ.showWorldsInsteadOfCustomLobbies, NZ.canCreateCustomLobbies]), [mZ, fZ] = (0, gJ.useState)(!0), [XZ, UZ] = (0, gJ.useState)([]), [TZ, oZ] = (0, gJ.useState)(null), [Jc, Zc] = (0, gJ.useState)("explore"), cc = (0, gJ.useRef)(!1), ec = (0, gJ.useCallback)((JJ => {
        (0, pJ.unstable_batchedUpdates)((() => {
          wZ(JJ), lZ((ZJ => ({
            ...kZ(JJ, uJ),
            isFavourite: ZJ.isFavourite
          })))
        }))
      }), [uJ]);
      (0, gJ.useEffect)((() => {
        null === FZ.d.get("gameEntrySource") && (0, FZ.m)("gameInformationPageDirect")
      }), []);
      const sc = (0, gJ.useRef)(null);
      (0, gJ.useEffect)((() => {
        const JJ = JJ => {
            sc.current = JJ.target instanceof Element ? JJ.target.closest("a, button") : null
          },
          ZJ = JJ => {
            "Tab" === JJ.key && (sc.current = null)
          };
        return document.addEventListener("pointerdown", JJ, !0), document.addEventListener("keydown", ZJ, !0), () => {
          document.removeEventListener("pointerdown", JJ, !0), document.removeEventListener("keydown", ZJ, !0)
        }
      }), []), (0, LJ.c)("Enter", (JJ => {
        const ZJ = JJ.target instanceof Element ? JJ.target : null;
        if (JJ.defaultPrevented || null !== ZJ && void 0 !== ZJ && ZJ.closest("input, textarea, select")) return;
        const cJ = null === ZJ || void 0 === ZJ ? void 0 : ZJ.closest("a, button");
        cJ && cJ !== sc.current || (JJ.preventDefault(), Rc())
      })), (0, AJ.c)(TJ.navigateToHomePage);
      const nc = BZ.length > 0 || rZ.length > 0,
        Wc = !NZ.useRejoinLastLobbyButton || 0 === BZ.length,
        Pc = HZ && null === NZ.ownerSocialPreviewWithoutLocation,
        xc = lJ.getPlayerName() === (null === IZ || void 0 === IZ || null === (ZJ = IZ.owner) || void 0 === ZJ ? void 0 : ZJ.name),
        Fc = null !== (cJ = null === (WJ = NZ.badges.find((JJ => "event" === JJ.type))) || void 0 === WJ ? void 0 : WJ.event) && void 0 !== cJ ? cJ : null,
        ic = Wc ? SJ.o : SJ.e,
        hc = (0, kJ.jsx)(hJ.e, {
          tooltipInner: (0, kJ.jsx)("div", {
            children: uJ("homePage:quickPlayInfo")
          }),
          hoverOnly: !0,
          children: (0, kJ.jsx)(ic, {
            className: "GameInformationButton",
            padDefaultFocus: Wc,
            showPress: !0,
            onClick: () => {
              Rc()
            },
            children: (0, kJ.jsxs)("div", {
              className: "GameInformationButtonInner",
              children: [Wc && (0, kJ.jsxs)(kJ.Fragment, {
                children: [(0, kJ.jsx)(BJ.e, {
                  name: "play"
                }), " "]
              }), uJ("homePage:quickPlay")]
            })
          })
        });
      (0, gJ.useEffect)((() => {
        if (!HZ || NJ) return;
        let JJ = !0;
        const ZJ = (0, sZ.q)(eZ.gameNameWithVariation);
        return vJ.b.getGame(lJ, ZJ).then((ZJ => {
          JJ && (ZJ.takenDown ? YZ({
            ownGame: ZJ
          }) : ec(ZJ))
        })).catch((ZJ => {
          const cJ = null !== (0, vJ.j)(ZJ);
          cJ || console.error("Failed to get Custom Game information", ZJ), JJ && (cJ ? YZ({
            ownGame: null
          }) : (0, TJ.navigateToHomePage)())
        })), vJ.b.getFavouriteGames(lJ).then((cJ => {
          JJ && lZ((JJ => ({
            ...JJ,
            isFavourite: cJ.includes(ZJ)
          })))
        })).catch((ZJ => {
          console.error("Failed to get favourite games", ZJ), JJ && QZ(!0)
        })), () => {
          JJ = !1
        }
      }), [HZ, NJ, eZ.gameNameWithVariation, ec, lJ]), (0, gJ.useEffect)((() => {
        null !== MZ && uZ(uJ, MZ.ownGame)
      }), [MZ, uJ]);
      const Sc = !HZ && null === vZ;

      function Rc(JJ) {
        (0, aZ.f)(), mJ((0, jJ.c)(eZ.gameNameWithVariation, JJ))
      }(0, gJ.useEffect)((() => {
        Sc && (0, TJ.navigateToHomePage)()
      }), [Sc]), (0, gJ.useEffect)((() => {
        if (!1 === NZ.canCreateCustomLobbies) return;
        let JJ = !0;
        return null !== NZ.showWorldsInsteadOfCustomLobbies && !1 === NJ && (fZ(!0), vJ.b.getFavouriteLobbies(lJ).then((JJ => {
          oZ(JJ)
        })), vJ.b.getOpenCustomLobbies(lJ, {
          gameNameWithVariation: NZ.showWorldsInsteadOfCustomLobbies ? "classic" : eZ.gameNameWithVariation,
          onlyOwnedLobbies: "owned" === Jc,
          onlyFavouriteLobbies: "favourite" === Jc
        }).then((ZJ => {
          JJ && (0, pJ.unstable_batchedUpdates)((() => {
            UZ(ZJ), fZ(!1)
          }))
        })).catch((ZJ => {
          console.error("Failed to get open custom lobbies", ZJ), JJ && fZ(!1)
        }))), () => {
          JJ = !1
        }
      }), [NJ, eZ, Jc, NZ.showWorldsInsteadOfCustomLobbies, NZ.canCreateCustomLobbies, lJ]);
      const Cc = (0, gJ.useCallback)((async JJ => {
          try {
            if (!TZ) return;
            TZ.includes(JJ) ? (vJ.b.unfavouriteLobby(lJ, JJ), oZ(TZ.filter((ZJ => ZJ !== JJ)))) : (vJ.b.favouriteLobby(lJ, JJ).catch((JJ => {
              console.error("Failed to favourite lobby", JJ)
            })), oZ([...TZ, JJ]))
          } catch (ZJ) {
            console.error("Failed to like lobby", ZJ)
          }
        }), [lJ, TZ]),
        tc = (null === IZ || void 0 === IZ ? void 0 : IZ.schematicId) === (0, sZ.q)(JZ.gameNameWithVariation) ? IZ : null,
        gc = tc && (0, OJ.D)(JZ.gameNameWithVariation, (JJ => uJ(JJ)), tc);
      (0, oJ.e)(tc && (0, OJ.v)(JZ.gameNameWithVariation, tc));
      const pc = rJ.featureFlags.canUseCustomLobbies && !0 === NZ.canCreateCustomLobbies,
        qc = (0, kJ.jsx)("div", {
          className: "GameInformationPageContentAnchor",
          children: (0, kJ.jsx)(DJ, {
            gameNameWithVariation: eZ.gameNameWithVariation
          })
        });
      return (0, kJ.jsx)(kJ.Fragment, {
        children: (0, kJ.jsxs)("article", {
          className: CJ()("GameInformation", {
            GameInformationFadeIn: yZ,
            GameInformationReleaseCountdown: "releaseCountdown" === (null === (RJ = NZ.countdownInformation) || void 0 === RJ ? void 0 : RJ.type)
          }),
          children: [gc && (0, kJ.jsx)(IJ.d, {
            meta: gc
          }), (0, kJ.jsxs)("div", {
            className: "GameInformationInner",
            children: [(0, kJ.jsxs)("div", {
              className: "GameInformationTop",
              children: [(0, kJ.jsxs)("div", {
                className: "GameInformationTopBackgroundContainer",
                children: [(0, kJ.jsx)("div", {
                  className: "GameInformationTopBackgroundColor"
                }), (0, kJ.jsx)("div", {
                  className: CJ()("GameInformationTopBackgroundImage", PJ.d),
                  style: (0, PJ.c)(DZ),
                  children: (0, kJ.jsx)(PJ.b, {
                    image: DZ
                  })
                })]
              }), (0, kJ.jsxs)("div", {
                className: "GameInformationTopLeft",
                children: [(0, kJ.jsx)(pZ.e, {}), (0, kJ.jsxs)("div", {
                  className: "GameInformationTopLeftBody",
                  children: [(0, kJ.jsxs)("div", {
                    className: "GameInformationHeader",
                    children: [(0, kJ.jsxs)("div", {
                      className: CJ()("GameInformationHeaderTagList", {
                        GameInformationHeaderTagListPending: Pc
                      }),
                      children: [NZ.badges.map((JJ => (0, kJ.jsx)("div", {
                        className: `GameInformationHeaderTag AnimFadeInScaleUp ${JJ.type}`,
                        children: (0, kJ.jsx)(HJ.b, {
                          badge: JJ
                        })
                      }, JJ.type))), HZ && (0, kJ.jsx)("div", {
                        className: "GameInformationHeaderTag playerCrafted AnimFadeInScaleUp",
                        children: (0, kJ.jsx)(EJ.b, {
                          text: (0, eJ.db)({
                            type: "playerCrafted"
                          })
                        })
                      }), NZ.category && (0, kJ.jsx)("div", {
                        className: "GameInformationHeaderTag CustomGameCategory AnimFadeInScaleUp",
                        children: (0, kJ.jsx)(EJ.b, {
                          text: [{
                            str: (0, eJ.gb)(NZ.category).toUpperCase()
                          }]
                        })
                      }), null !== NZ.ccu && (0, kJ.jsxs)("div", {
                        className: "CustomGameChip CustomGameChipCcu AnimFadeIn",
                        children: [(0, kJ.jsx)(BJ.e, {
                          name: "user"
                        }), (0, SZ.N)(NZ.ccu), " online"]
                      }), null !== NZ.ownerSocialPreviewWithoutLocation && (0, kJ.jsxs)("div", {
                        className: "CustomGameChip CustomGameChipOwner AnimFadeIn",
                        children: [(0, kJ.jsx)("span", {
                          children: "Made by"
                        }), (0, kJ.jsx)(VJ.f, {
                          playerSocialPreview: {
                            ...NZ.ownerSocialPreviewWithoutLocation,
                            location: {
                              status: "offline"
                            }
                          },
                          showLocation: !1,
                          linkToProfile: !0
                        })]
                      }), Pc && (0, kJ.jsxs)("div", {
                        className: "CustomGameChip CustomGameChipOwner",
                        children: [(0, kJ.jsx)("span", {
                          children: "Made by"
                        }), (0, kJ.jsx)("div", {
                          className: "CustomGameChipOwnerPlaceholder"
                        })]
                      }), null !== NZ.favourites && (null !== NZ.isFavourite || HZ && !zZ) && (0, kJ.jsx)(SJ.z, {
                        onClick: () => {
                          ! function() {
                            if (!0 !== cc.current && (cc.current = !0, null !== NZ.isFavourite)) {
                              const JJ = (0, sZ.q)(eZ.gameNameWithVariation);
                              let ZJ;
                              NZ.isFavourite ? (ZJ = -1, vJ.b.unfavouriteGame(lJ, JJ).catch((JJ => {
                                console.error("Failed to get unfavourite game", JJ)
                              })).finally((() => {
                                cc.current = !1
                              }))) : (ZJ = 1, vJ.b.favouriteGame(lJ, JJ).catch((JJ => {
                                console.error("Failed to get favourite game", JJ)
                              })).finally((() => {
                                cc.current = !1
                              }))), lZ((JJ => ({
                                ...JJ,
                                isFavourite: !JJ.isFavourite
                              }))), lZ((JJ => ({
                                ...JJ,
                                favourites: JJ.favourites + ZJ
                              })))
                            }
                          }()
                        },
                        isLiked: null !== (aJ = NZ.isFavourite) && void 0 !== aJ && aJ,
                        disabled: null === NZ.isFavourite,
                        className: CJ()("CustomGameChip AnimFadeIn", {
                          CustomGameChipPending: null === NZ.isFavourite
                        })
                      }, null === NZ.isFavourite ? "pending" : "known"), HZ && !Pc && rJ.featureFlags.useSocialFeatures && !xc && (0, kJ.jsx)(AZ.d, {
                        targetType: "customGame",
                        targetId: (0, sZ.q)(eZ.gameNameWithVariation),
                        className: "CustomGameChip AnimFadeIn"
                      }), (lJ.playerHasRank("developer") || lJ.playerHasRank("admin") && xc) && (0, kJ.jsxs)(SJ.o, {
                        className: "CustomGameChip AnimFadeIn",
                        onClick: () => {
                          mJ((0, PZ.q)((0, WZ.g)(eZ.gameNameWithVariation, !0)))
                        },
                        children: [(0, kJ.jsx)(BJ.e, {
                          name: "star-christmas"
                        }), " ", uJ("studio:viewInStudio")]
                      }), HZ && lJ.playerHasRank("developer") && (0, kJ.jsxs)(SJ.e, {
                        className: "CustomGameChip AnimFadeIn",
                        onClick: () => {
                          (0, RZ.b)({
                            schematicId: (0, sZ.q)(eZ.gameNameWithVariation),
                            canOverride: !0
                          })
                        },
                        children: [(0, kJ.jsx)(BJ.e, {
                          name: "circle-info"
                        }), " Approval Info"]
                      }), HZ && lJ.playerHasRank("developer") && (0, kJ.jsxs)(SJ.e, {
                        className: "CustomGameChip AnimFadeIn",
                        onClick: () => {
                          ZZ.NotificationProvider.showCustomPopup({
                            body: () => (0, kJ.jsx)(gZ, {
                              schematicId: (0, sZ.q)(eZ.gameNameWithVariation),
                              gameName: NZ.title
                            }),
                            middleScreenPopupClassName: "FeaturedGamesPopup",
                            onClose: () => {},
                            unlockPointerKey: "featuredGamesPopup"
                          })
                        },
                        children: [(0, kJ.jsx)(BJ.e, {
                          name: "star"
                        }), " Featured Games"]
                      }), "updateCountdown" === (null === (zJ = NZ.countdownInformation) || void 0 === zJ ? void 0 : zJ.type) && (0, kJ.jsxs)("div", {
                        className: "CustomGameChip GameChipUpdateCountdown AnimFadeIn",
                        children: [(0, kJ.jsxs)("div", {
                          className: "GameChipUpdateCountdownTop",
                          children: ["Update in ", (0, kJ.jsx)(bJ.b, {
                            toTime: NZ.countdownInformation.countdownToTime
                          })]
                        }), (0, kJ.jsx)("div", {
                          className: "GameChipUpdateCountdownBottom",
                          children: NZ.countdownInformation.previewText
                        })]
                      })]
                    }, Pc ? "pending" : "shown"), (0, kJ.jsxs)("header", {
                      className: "GameInformationTitle",
                      children: [(0, kJ.jsx)("div", {
                        className: "GameInformationTitleAndChips",
                        children: (0, kJ.jsxs)("h1", {
                          className: "GameInformationTitleText FullyFancyText",
                          children: [NZ.title, " ", NZ.variationTitle && (null === (QJ = hZ.d[eZ.gameNameWithVariation]) || void 0 === QJ ? void 0 : QJ.variationThumbnailUseBigRatio) && (0, kJ.jsx)("span", {
                            className: "GameInformationTitleVariation",
                            children: NZ.variationTitle
                          })]
                        })
                      }), NZ.listedVariations && NZ.listedVariations.length > 1 && (0, kJ.jsx)("div", {
                        className: CJ()("GameInformationVariationList", {
                          GameInformationVariationListBig: null === (GJ = hZ.d[eZ.gameNameWithVariation]) || void 0 === GJ ? void 0 : GJ.variationThumbnailUseBigRatio
                        }),
                        children: NZ.listedVariations.map((JJ => {
                          var ZJ, cJ;
                          return (0, kJ.jsxs)(KZ, {
                            variation: JJ,
                            isSelected: eZ.gameNameWithVariation === JJ,
                            children: [null !== KJ && (0, kJ.jsx)("div", {
                              className: "GameInformationVariationCCU AnimFadeIn",
                              children: (0, kJ.jsxs)("div", {
                                className: "GameInformationVariationCCUInner",
                                children: [(0, kJ.jsx)(BJ.e, {
                                  name: "user"
                                }), " ", (0, SZ.N)(null !== (ZJ = KJ[JJ]) && void 0 !== ZJ ? ZJ : 0)]
                              })
                            }), (0, kJ.jsx)("div", {
                              className: "GameInformationVariationTitle SmallTextBold",
                              children: uJ(null !== (cJ = hZ.d[JJ].variationTitle) && void 0 !== cJ ? cJ : hZ.d[JJ].title)
                            }), (0, kJ.jsx)("div", {
                              className: "ThumbnailBadgesContainer",
                              children: (0, iJ.filterBadges)(hZ.d[JJ].badges).map((JJ => (0, kJ.jsx)("div", {
                                className: "ThumbnailBadgeContainer " + JJ.type,
                                children: (0, kJ.jsx)("div", {
                                  className: "ThumbnailBadgeMain",
                                  children: (0, kJ.jsx)(HJ.b, {
                                    badge: JJ
                                  })
                                })
                              }, JJ.type)))
                            })]
                          }, JJ)
                        }))
                      })]
                    }), NZ.description && (0, kJ.jsx)("p", {
                      className: "GameInformationDescription",
                      children: NZ.description
                    })]
                  }), (0, kJ.jsxs)("div", {
                    className: "GameInformationButtonRows",
                    children: [(0, kJ.jsxs)("div", {
                      className: "GameInformationButtonRow GameInformationButtonRowPrimary",
                      children: [!Wc && (0, kJ.jsx)(hJ.e, {
                        tooltipInner: (0, kJ.jsx)("div", {
                          children: uJ("homePage:rejoinLobbyNumberInfo")
                        }),
                        hoverOnly: !0,
                        children: (0, kJ.jsx)(SJ.o, {
                          className: "GameInformationButton",
                          padDefaultFocus: !0,
                          showPress: !0,
                          onClick: () => {
                            Rc(BZ[0])
                          },
                          children: (0, kJ.jsxs)("div", {
                            className: "GameInformationButtonInner",
                            children: [(0, kJ.jsx)(BJ.e, {
                              name: "play"
                            }), " ", uJ("homePage:rejoinLobbyNumber", {
                              number: BZ[0]
                            })]
                          })
                        })
                      }), Wc && hc]
                    }), (0, kJ.jsxs)("div", {
                      className: "GameInformationButtonRow GameInformationButtonRowSecondary",
                      children: [!Wc && hc, (0, kJ.jsxs)("div", {
                        className: "JoinLobbyContainer",
                        children: [(0, kJ.jsx)(BJ.e, {
                          name: "magnifying-glass",
                          className: "JoinLobbyInputIcon"
                        }), (0, kJ.jsx)(tJ.d, {
                          className: "JoinLobbyInput",
                          placeholderText: uJ("homePage:lobbyName"),
                          maxLength: SZ.K,
                          domRef: jZ,
                          onValueChange: JJ => {
                            JJ = (0, SZ.mb)(JJ), tZ(JJ)
                          },
                          onEnter: () => {
                            0 === CZ.length ? Rc(BZ[0]) : Rc(CZ)
                          }
                        }), (0, kJ.jsx)(SJ.e, {
                          className: "JoinLobbyButton",
                          showPress: !0,
                          onClick: () => {
                            0 === CZ.length ? Rc(BZ[0]) : Rc(CZ)
                          },
                          children: uJ("general:join")
                        })]
                      })]
                    }), (0, kJ.jsxs)("section", {
                      className: CJ()("LobbyCollection RecentLobbyCollection", {
                        LobbyCollectionHidden: !nc
                      }),
                      children: [(0, kJ.jsx)("div", {
                        className: "LobbyCollectionHeader RecentLobbyCollectionHeader",
                        children: (0, kJ.jsxs)("div", {
                          className: "LobbyCollectionTitle",
                          children: [(0, kJ.jsx)(BJ.e, {
                            name: "clock-rotate-left"
                          }), nc && (0, kJ.jsx)("h2", {
                            className: "VisuallyHidden",
                            children: uJ("homePage:recentlyPlayedLobbies")
                          })]
                        })
                      }), (0, kJ.jsx)(bZ.d, {
                        lobbyGroups: [BZ, rZ],
                        onLobbyClick: JJ => {
                          Rc(JJ)
                        },
                        keyPrefix: eZ.gameNameWithVariation
                      })]
                    })]
                  })]
                })]
              }), null !== Fc && (0, kJ.jsx)(YJ, {
                eventName: Fc
              })]
            }), pc && (0, kJ.jsx)("div", {
              className: "GameInformationBottom",
              children: (0, kJ.jsxs)("section", {
                className: "LobbyCollection",
                children: [(0, kJ.jsxs)("div", {
                  className: CJ()("LobbyCollectionHeader", {
                    SandboxWorldsLobbyCollectionHeader: !0 === NZ.showWorldsInsteadOfCustomLobbies
                  }),
                  children: [!0 === NZ.showWorldsInsteadOfCustomLobbies && (0, kJ.jsxs)("h2", {
                    className: "LobbyCollectionTitle",
                    children: [(0, kJ.jsx)(BJ.e, {
                      name: "planet-ringed",
                      kit: "duotone"
                    }), (0, kJ.jsxs)("div", {
                      className: "LobbyCollectionTitleText",
                      children: [(0, kJ.jsx)("div", {
                        className: "LobbyCollectionTitleTextBackground"
                      }), uJ("game:worlds")]
                    })]
                  }), !1 === NZ.showWorldsInsteadOfCustomLobbies && (0, kJ.jsxs)("h2", {
                    className: "LobbyCollectionTitle",
                    children: [(0, kJ.jsx)(BJ.e, {
                      name: "joystick"
                    }), (0, kJ.jsxs)("div", {
                      className: "LobbyCollectionTitleText",
                      children: [(0, kJ.jsx)("div", {
                        className: "LobbyCollectionTitleTextBackground"
                      }), uJ("homePage:customLobbies")]
                    })]
                  }), (0, kJ.jsx)(SJ.X, {
                    onClick: () => {
                      Zc("explore")
                    },
                    active: "explore" === Jc,
                    children: uJ("general:explore")
                  }), (0, kJ.jsx)(SJ.X, {
                    onClick: () => {
                      Zc("favourite")
                    },
                    active: "favourite" === Jc,
                    children: uJ("homePage:favouriteLobbies")
                  }), (0, kJ.jsx)(SJ.X, {
                    onClick: () => {
                      Zc("owned")
                    },
                    active: "owned" === Jc,
                    children: uJ("homePage:ownedLobbies")
                  })]
                }), (0, kJ.jsxs)("div", {
                  className: "CustomLobbyList",
                  children: [(0, kJ.jsxs)("div", {
                    className: "CustomLobbyListInner",
                    children: [(0, kJ.jsx)(qZ.b, {
                      label: "Create",
                      onClick: () => {
                        ZZ.NotificationProvider.showCustomPopup({
                          body: JJ => (0, kJ.jsx)(cZ.CreateCustomLobby, {
                            gameNameWithVariation: eZ.gameNameWithVariation,
                            close: JJ
                          }),
                          middleScreenPopupClassName: "CreateCustomLobbyPopup"
                        })
                      }
                    }), !0 === mZ && (0, kJ.jsx)(qZ.g, {}), !1 === mZ && (0, kJ.jsx)(LZ, {
                      customLobbies: XZ,
                      favouriteLobbies: TZ,
                      toggleLikeLobby: Cc,
                      showReport: rJ.featureFlags.useSocialFeatures && "owned" !== Jc
                    })]
                  }), qc]
                })]
              })
            })]
          }), !pc && qc]
        })
      })
    }

    function KZ(JJ) {
      let {
        variation: ZJ,
        isSelected: cJ,
        children: eJ
      } = JJ;
      const xJ = hZ.d[ZJ],
        iJ = (0, nJ.g)(ZJ, (0, nJ.h)(xJ)),
        hJ = (0, sJ.d)(iJ),
        SJ = (0, WJ.f)([(0, nJ.d)(ZJ, (0, nJ.b)(xJ))]);
      return (0, kJ.jsxs)(TJ.LinkPreserveSearch, {
        to: (0, OJ.v)(ZJ),
        replace: !0,
        className: CJ()("GameInformationVariation", PJ.d, {
          SelectedGameInformationVariation: cJ
        }),
        onClick: JJ => {
          if (!(0, JZ.c)(JJ)) return;
          const cJ = (0, qJ.m)(ZJ);
          FJ.k.setItem(cJ, ZJ)
        },
        onMouseEnter: SJ.start,
        onMouseLeave: SJ.cancel,
        onFocus: SJ.start,
        onBlur: SJ.cancel,
        style: (0, PJ.c)(hJ),
        children: [(0, kJ.jsx)(PJ.b, {
          image: hJ
        }), eJ]
      })
    }
  },
  7567: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      b: () => qJ
    });
    var eJ = cJ(45),
      sJ = cJ(1536),
      nJ = cJ(1591),
      WJ = cJ(4824),
      PJ = cJ(1138),
      xJ = cJ(1400),
      FJ = cJ(1440),
      iJ = cJ(1409),
      hJ = cJ(1116),
      SJ = cJ.n(hJ),
      RJ = cJ(7562),
      CJ = cJ(1317);

    function tJ(JJ) {
      let {
        info: ZJ,
        className: cJ
      } = JJ;
      const {
        statusText: eJ,
        rowText: sJ
      } = (0, RJ.d)();
      return (0, CJ.jsxs)("div", {
        className: SJ()("GameApprovalInfoDetails", cJ),
        children: [(0, CJ.jsxs)("div", {
          className: SJ()("GameApprovalInfoSummary", ZJ.overallPassed ? "Passed" : "Failed"),
          children: [(0, CJ.jsx)(iJ.e, {
            name: ZJ.overallPassed ? "circle-check" : "circle-xmark"
          }), (0, CJ.jsx)("span", {
            children: eJ(ZJ.status)
          })]
        }), ZJ.rows.length > 0 && (0, CJ.jsx)("div", {
          className: "GameApprovalInfoRows",
          children: ZJ.rows.map((JJ => {
            const {
              label: ZJ,
              value: cJ
            } = sJ(JJ);
            return (0, CJ.jsxs)("div", {
              className: SJ()("GameApprovalInfoRow", JJ.passed ? "Passed" : "Failed"),
              children: [(0, CJ.jsx)(iJ.e, {
                name: JJ.passed ? "check" : "xmark"
              }), (0, CJ.jsxs)("div", {
                className: "GameApprovalInfoRowText",
                children: [(0, CJ.jsx)("div", {
                  className: "GameApprovalInfoRowLabel",
                  children: ZJ
                }), null !== cJ && (0, CJ.jsx)("div", {
                  className: "GameApprovalInfoRowValue",
                  children: cJ
                })]
              })]
            }, JJ.kind)
          }))
        })]
      })
    }
    var gJ = cJ(1201),
      pJ = cJ(1427);

    function qJ(JJ) {
      pJ.NotificationProvider.showCustomPopup({
        body: () => (0, CJ.jsx)(jJ, {
          ...JJ
        }),
        middleScreenPopupClassName: "ApprovalInfoPopup",
        onClose: () => {},
        unlockPointerKey: "approvalInfoPopup"
      })
    }

    function jJ(JJ) {
      let {
        schematicId: ZJ,
        canOverride: cJ,
        onApprovalChanged: hJ
      } = JJ;
      const {
        t: SJ
      } = (0, gJ.y)(), {
        userContext: RJ
      } = (0, PJ.b)(), pJ = (0, WJ.b)(), [qJ, jJ] = (0, eJ.useState)(null), [IJ, wJ] = (0, eJ.useState)(null), [LJ, AJ] = (0, eJ.useState)(!1), bJ = (0, eJ.useCallback)((() => {
        wJ(null), nJ.b.getGameApprovalInfo(RJ, ZJ).then((JJ => {
          pJ.current && jJ(JJ)
        })).catch((JJ => {
          console.error("Failed to get game approval info", JJ), pJ.current && wJ(SJ("studio:approvalLoadFailed"))
        }))
      }), [RJ, ZJ, pJ, SJ]);
      (0, eJ.useEffect)((() => {
        bJ()
      }), [bJ]);
      const EJ = JJ => {
        LJ || (AJ(!0), nJ.b.setGameApproval(RJ, ZJ, JJ).then((() => {
          null === hJ || void 0 === hJ || hJ(), pJ.current && bJ()
        })).catch((JJ => {
          console.error("Failed to set game approval", JJ)
        })).finally((() => {
          pJ.current && AJ(!1)
        })))
      };
      return (0, CJ.jsxs)("div", {
        className: "ApprovalInfoPopupBody",
        children: [(0, CJ.jsx)("h1", {
          className: "ApprovalInfoPopupTitle",
          children: SJ("studio:approvalTitle")
        }), !qJ && !IJ && (0, CJ.jsx)("div", {
          className: "ApprovalInfoPopupLoader",
          children: (0, CJ.jsx)(xJ.d, {})
        }), IJ && (0, CJ.jsx)("div", {
          className: "ApprovalInfoPopupError",
          children: IJ
        }), qJ && (0, CJ.jsxs)(CJ.Fragment, {
          children: [(0, CJ.jsx)(tJ, {
            info: qJ
          }), cJ && (0, CJ.jsxs)("div", {
            className: "ApprovalInfoPopupActions",
            children: [!0 !== qJ.manualOverride && (0, CJ.jsx)(FJ.e, {
              tooltipInner: (0, CJ.jsx)("div", {
                children: SJ("studio:approvalApproveTooltip")
              }),
              children: (0, CJ.jsxs)(sJ.o, {
                className: "ApprovalInfoPopupActionButton",
                onClick: () => {
                  EJ(!0)
                },
                disabled: LJ,
                children: [(0, CJ.jsx)(iJ.e, {
                  name: "check"
                }), " ", SJ("studio:approvalApprove")]
              })
            }), !1 !== qJ.manualOverride && (0, CJ.jsx)(FJ.e, {
              tooltipInner: (0, CJ.jsx)("div", {
                children: SJ("studio:approvalDenyTooltip")
              }),
              children: (0, CJ.jsxs)(sJ.Q, {
                className: "ApprovalInfoPopupActionButton",
                onClick: () => {
                  EJ(!1)
                },
                disabled: LJ,
                children: [(0, CJ.jsx)(iJ.e, {
                  name: "xmark"
                }), " ", SJ("studio:approvalDeny")]
              })
            }), null !== qJ.manualOverride && (0, CJ.jsx)(FJ.e, {
              tooltipInner: (0, CJ.jsx)("div", {
                children: SJ("studio:approvalClearOverrideTooltip")
              }),
              children: (0, CJ.jsxs)(sJ.e, {
                className: "ApprovalInfoPopupActionButton",
                onClick: () => {
                  EJ(null)
                },
                disabled: LJ,
                children: [(0, CJ.jsx)(iJ.e, {
                  name: "arrows-rotate"
                }), " ", SJ("studio:approvalClearOverride")]
              })
            })]
          })]
        })]
      })
    }
  },
  7562: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      b: () => PJ,
      d: () => WJ
    });
    var eJ = cJ(378),
      sJ = cJ(1201);
    const nJ = {
      manuallyApproved: "studio:approvalStatusManuallyApproved",
      manuallyAndAutoApproved: "studio:approvalStatusManuallyAndAutoApproved",
      manuallyDenied: "studio:approvalStatusManuallyDenied",
      autoApproved: "studio:approvalStatusAutoApproved",
      notApproved: "studio:approvalStatusNotApproved",
      notIndexed: "studio:approvalStatusNotIndexed"
    };

    function WJ() {
      const {
        t: JJ,
        selectedLanguage: ZJ
      } = (0, sJ.y)();
      return {
        statusText: ZJ => JJ(nJ[ZJ]),
        rowText: cJ => {
          const nJ = (JJ, cJ) => (0, eJ.fb)((0, sJ.l)(ZJ.code, JJ), 0, cJ),
            WJ = (ZJ, cJ) => null === cJ ? ZJ : JJ("studio:approvalWithMinDays", {
              value: ZJ,
              days: cJ
            });
          switch (cJ.kind) {
            case "ownerAccountAge": {
              const ZJ = cJ.ownerIsLoggedIn ? "studio:approvalAccountAgeLoggedIn" : "studio:approvalAccountAgeNotLoggedIn";
              return {
                label: JJ("studio:approvalAccountAgeLabel"),
                value: WJ(JJ(ZJ, {
                  age: nJ(ZJ, cJ.accountAgeMs)
                }), cJ.minAccountAgeDays)
              }
            }
            case "sinceUnbannedOrUnmuted":
              return {
                label: JJ("studio:approvalSinceUnbannedLabel"), value: WJ(nJ("studio:approvalSinceUnbannedLabel", cJ.sinceMs), cJ.minDays)
              };
            case "reportHold": {
              const {
                detail: ZJ
              } = cJ;
              if (null === ZJ) return {
                label: JJ("studio:approvalUnderInvestigation"),
                value: null
              };
              const eJ = ZJ.weightedReporters.toFixed(1),
                sJ = ZJ.threshold.toFixed(1),
                WJ = JJ("studio:approvalReportHoldLabel", {
                  hours: ZJ.windowHours
                });
              if (null === ZJ.heldUntil) return {
                label: WJ,
                value: JJ("studio:approvalReportHoldValue", {
                  weightedReporters: eJ,
                  threshold: sJ
                })
              };
              const PJ = "studio:approvalReportHoldValueHeld";
              return {
                label: WJ,
                value: JJ(PJ, {
                  weightedReporters: eJ,
                  threshold: sJ,
                  time: nJ(PJ, ZJ.heldUntil - Date.now())
                })
              }
            }
          }
        }
      }
    }

    function PJ(JJ) {
      return null === JJ.manualOverride && JJ.rows.some((JJ => "reportHold" === JJ.kind && !JJ.passed))
    }
  },
  35522: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      c: () => nJ
    });
    var eJ = cJ(45),
      sJ = cJ(4764);

    function nJ() {
      const [JJ, ZJ] = (0, eJ.useState)(!1);
      return (0, eJ.useLayoutEffect)((() => {
        let JJ = !0;
        return (0, sJ.f)().then((() => {
          JJ && ZJ(!0)
        })), () => {
          JJ = !1
        }
      }), []), JJ
    }
  },
  10243: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      c: () => gJ,
      f: () => pJ
    });
    var eJ = cJ(150),
      sJ = cJ(186),
      nJ = cJ(1084),
      WJ = cJ(1091),
      PJ = cJ(1247),
      xJ = cJ(2085),
      FJ = cJ(3376),
      iJ = cJ(1591),
      hJ = cJ(1427),
      SJ = cJ(1140),
      RJ = cJ(10250),
      CJ = cJ(1610),
      tJ = cJ(1637);

    function gJ(JJ, ZJ) {
      const cJ = !0 === ZJ.debugResult.gameRefused,
        nJ = cJ || ZJ.code === eJ.j.REQUEST_TO_MATCHMAKING ? (0, RJ.f)(ZJ.message) : null;
      if (null !== nJ) return wJ(JJ, JJ((0, RJ.k)(nJ)), JJ(RJ.h[nJ])), !0;
      if (cJ) return async function(JJ) {
        const {
          gameNameWithVariation: ZJ,
          lobbyName: cJ,
          shownLobbyName: eJ
        } = xJ.gameBridge.latest("connectedGame"), sJ = "classic" === ZJ && (0, PJ.C)(cJ) ? eJ : await (0, FJ.i)(JJ, ZJ, cJ);
        return "" !== sJ ? JJ("general:cantJoinGame", {
          game: sJ
        }) : JJ("general:cantJoinThisGame")
      }(JJ).then((cJ => {
        wJ(JJ, cJ, ZJ.message)
      })), !0;
      const {
        joinFailure: WJ
      } = ZJ.debugResult, iJ = "refused" === (null === WJ || void 0 === WJ ? void 0 : WJ.at) ? WJ.code : null;
      return iJ === sJ.e.schematicNotPublished.code ? (async function(JJ, ZJ) {
        const cJ = qJ(),
          eJ = await IJ(cJ);
        if (null === eJ || eJ.gamePublished) return void wJ(JJ, JJ("general:cantJoinThisGame"), ZJ);
        await jJ(JJ, "rocket-launch", JJ("studio:gameNotPublishedTitle", {
          game: eJ.name
        }), JJ("studio:publishInStudio"), cJ)
      }(JJ, ZJ.message), !0) : (iJ === sJ.e.schematicBanned.code || iJ === sJ.e.customGameTakenDown.code) && (IJ(qJ()).then((ZJ => {
        pJ(JJ, ZJ)
      })), !0)
    }

    function pJ(JJ, ZJ) {
      !0 !== (null === ZJ || void 0 === ZJ ? void 0 : ZJ.takenDown) ? wJ(JJ, JJ("general:cantJoinThisGame"), sJ.e.customGameTakenDown.text) : jJ(JJ, "lock", JJ("studio:gameTakenDownTitle", {
        game: ZJ.name
      }), JJ("studio:viewInStudio"), ZJ.schematicId)
    }

    function qJ() {
      return (0, nJ.q)(xJ.gameBridge.latest("connectedGame").gameNameWithVariation)
    }
    async function jJ(JJ, ZJ, cJ, eJ, sJ) {
      !0 === await hJ.NotificationProvider.showPromptPopup({
        icon: ZJ,
        title: cJ,
        confirmText: eJ,
        cancelText: JJ("general:cancel")
      }).getResult() && (0, CJ.navigatePreserveSearch)((0, tJ.q)((0, WJ.d)(sJ), "manage"))
    }
    async function IJ(JJ) {
      try {
        return await iJ.b.getGame(await SJ.userContextManager.getCurrentUserContext(), JJ, !0)
      } catch (ZJ) {
        return (0, iJ.f)(ZJ) || console.error(`Failed to get game ${JJ}`, ZJ), null
      }
    }

    function wJ(JJ, ZJ, cJ) {
      hJ.NotificationProvider.showPromptPopup({
        icon: "lock",
        title: ZJ,
        subtitle: cJ,
        confirmText: JJ("general:ok"),
        cancelText: ""
      })
    }
  },
  10269: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      d: () => WJ
    });
    var eJ = cJ(1389),
      sJ = cJ(1247),
      nJ = cJ(640);

    function WJ(JJ) {
      return JJ = function(JJ, ZJ) {
        var cJ;
        const eJ = new URLSearchParams(ZJ),
          sJ = eJ.get("lobby"),
          nJ = eJ.get("vm"),
          WJ = null !== (cJ = sJ) && void 0 !== cJ ? cJ : JJ.lobbyName,
          PJ = null !== nJ && void 0 !== nJ ? nJ : JJ.directJoinVmUrl;
        if (WJ === JJ.lobbyName && PJ === JJ.directJoinVmUrl) return JJ;
        return {
          ...JJ,
          lobbyName: WJ,
          directJoinVmUrl: PJ
        }
      }(JJ, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ""), JJ = function(JJ) {
        if ((0, nJ.G)(JJ.directJoinVmUrl)) return JJ;
        const ZJ = (0, sJ.V)(JJ.directJoinVmUrl);
        null === ZJ && (JJ.directJoinVmUrl = void 0);
        return JJ
      }(JJ = function(JJ) {
        if ((0, nJ.G)(JJ.gameNameWithVariation)) return JJ;
        return JJ.gameNameWithVariation = (0, eJ.j)(JJ.gameNameWithVariation), JJ
      }(JJ))
    }
  },
  10250: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      b: () => nJ,
      c: () => WJ,
      f: () => PJ,
      h: () => FJ,
      k: () => xJ
    });
    var eJ = cJ(186),
      sJ = cJ(5438);

    function nJ(JJ) {
      return WJ(JJ) === eJ.e.gameOrPluginOnPlayerAuthRejected.code
    }

    function WJ(JJ) {
      return "object" === typeof JJ && null !== JJ ? JJ.code : void 0
    }

    function PJ(JJ) {
      var ZJ;
      return null !== (ZJ = Object.keys(sJ.e).find((ZJ => sJ.e[ZJ] === JJ))) && void 0 !== ZJ ? ZJ : null
    }

    function xJ(JJ) {
      return "notWhitelisted" === JJ ? "customLobby:cantJoinNotWhitelistedTitle" : "customLobby:cantJoinWorld"
    }
    const FJ = {
      private: "customLobby:cantJoinPrivate",
      notWhitelisted: "customLobby:cantJoinNotWhitelisted",
      banned: "customLobby:cantJoinBanned",
      adminLocked: "customLobby:cantJoinAdminLocked"
    }
  },
  37838: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      c: () => sJ,
      f: () => eJ
    });
    const eJ = "skyblockSkills",
      sJ = "skills_test_gym"
  }
};
Object.freeze(modules);
for (const JJ in modules) Object.freeze(modules[JJ]);