export const id = 143;
export const ids = [143, 749];
export const modules = {
  39308: (II, RI, sI) => {
    sI.r(RI), sI.d(RI, {
      default: () => DR
    });
    var WI = sI(406),
      QI = sI(5471),
      TI = sI(4409),
      eI = sI(5501),
      gI = sI(5499),
      MI = sI(1468),
      OI = sI(43),
      lI = sI(2200),
      AI = sI(1714),
      cI = sI(1829),
      zI = sI(1368),
      JI = sI.n(zI),
      qI = sI(2129),
      XI = sI(73),
      wI = sI(95),
      EI = sI(3737),
      kI = sI(1697),
      bI = sI(2050),
      xI = sI(1388),
      SI = sI(5352),
      HI = sI(6045),
      pI = sI(4102),
      vI = sI(2405),
      KI = sI(5463),
      rI = sI(2210),
      dI = sI(1895),
      jI = sI(4395),
      nI = sI(3586),
      ZI = sI(1845),
      LI = sI(4161),
      CI = sI(4885),
      FI = sI(1575);
    const iI = 15e3,
      mI = 2500;

    function VI(II) {
      var RI;
      let {
        eventName: sI,
        children: WI
      } = II;
      const {
        t: QI
      } = (0, MI.H)(), TI = rI.g[sI], [eI, gI] = (0, XI.useState)((() => Date.now() >= TI.endsAt.getTime())), [OI, lI] = (0, XI.useState)("overall"), AI = function(II, RI) {
        const {
          userContext: sI,
          isUserContextUpdating: WI
        } = (0, xI.b)(), QI = `${II}:${RI}`, [TI, eI] = (0, XI.useState)({
          requestKey: QI,
          leaderboard: {
            status: "loading"
          }
        });
        return (0, XI.useEffect)((() => {
          if (WI) return;
          let TI, gI = !1;
          const MI = async () => {
            if ("visible" === document.visibilityState) try {
              const WI = await dI.c.getGameEventLeaderboard(sI, {
                event: II,
                scope: RI
              });
              gI || eI({
                requestKey: QI,
                leaderboard: {
                  status: "loaded",
                  leaderboard: WI
                }
              })
            } catch {
              gI || eI((II => II.requestKey === QI && "loaded" === II.leaderboard.status ? II : {
                requestKey: QI,
                leaderboard: {
                  status: "unavailable"
                }
              }))
            }
            gI || (TI = setTimeout(MI, iI))
          };
          return MI(), () => {
            gI = !0, clearTimeout(TI)
          }
        }), [II, RI, QI, sI, WI]), TI.requestKey === QI ? TI.leaderboard : {
          status: "loading"
        }
      }(sI, OI), cI = function(II) {
        const RI = (0, XI.useRef)(null),
          sI = (0, XI.useRef)(0),
          WI = (0, XI.useRef)(),
          [QI, TI] = (0, XI.useState)({});
        return (0, XI.useEffect)((() => {
          const QI = null === II || void 0 === II ? void 0 : II.entries;
          if (!QI) return;
          const eI = new Map(QI.map((II => [II.player.name, II.value]))),
            gI = RI.current;
          if (RI.current = eI, null === gI) return;
          const MI = {};
          for (const [II, RI] of eI) {
            const WI = gI.get(II);
            void 0 !== WI && RI > WI && (MI[II] = {
              amount: RI - WI,
              key: sI.current++
            })
          }
          0 !== Object.keys(MI).length && (TI(MI), clearTimeout(WI.current), WI.current = setTimeout((() => {
            TI({})
          }), mI))
        }), [II]), (0, XI.useEffect)((() => () => {
          clearTimeout(WI.current)
        }), []), QI
      }("loaded" === AI.status ? AI.leaderboard : null), zI = function(II) {
        const [RI, sI] = (0, XI.useState)(null), WI = "loaded" === II.status ? II.leaderboard.goalProgress : void 0;
        return (0, XI.useEffect)((() => {
          WI && sI(WI)
        }), [WI]), RI
      }(AI), qI = nI.d[`profileEffect_${TI.prizePack}`], wI = qI ? null : (0, jI.c)(TI.prizePack);
      if (eI) return null;
      const EI = "loaded" === AI.status ? AI.leaderboard : null,
        kI = null !== (RI = null === EI || void 0 === EI ? void 0 : EI.entries) && void 0 !== RI ? RI : null,
        bI = null !== EI && void 0 !== EI && EI.own && null !== kI && !kI.some((II => II.isOwn)) ? EI.own : null;
      return (0, FI.jsx)("section", {
        className: "GameEventPanel AnimFadeIn",
        children: (0, FI.jsxs)("div", {
          className: "GameEventPanelCard",
          children: [(0, FI.jsxs)("div", {
            className: "GameEventPanelInfo",
            children: [(0, FI.jsxs)("div", {
              className: "GameEventPanelStatus",
              children: [(0, FI.jsxs)("span", {
                className: "GameEventPanelLive",
                children: [(0, FI.jsx)("span", {
                  className: "GameEventPanelLiveDot"
                }), QI("gameEvents:live")]
              }), (0, FI.jsxs)("span", {
                className: "GameEventPanelEndsIn",
                children: [QI("gameEvents:endsIn"), (0, FI.jsx)(pI.e, {
                  toTime: TI.endsAt,
                  onReachEndOfCountdown: () => {
                    gI(!0)
                  }
                })]
              })]
            }), (0, FI.jsx)("h2", {
              className: "GameEventPanelTitle",
              children: QI(TI.titleKey)
            }), (0, FI.jsxs)("div", {
              className: "GameEventPanelPrize",
              children: [(0, FI.jsxs)("div", {
                className: "GameEventPanelPrizeSummary",
                children: [(qI || wI) && (0, FI.jsxs)("div", {
                  className: "GameEventPanelPrizePreview",
                  children: [qI && (0, FI.jsx)(qI, {}), wI && (0, FI.jsx)("img", {
                    className: "GameEventPanelPrizeImage",
                    src: wI,
                    alt: ""
                  })]
                }), (0, FI.jsxs)("div", {
                  className: "GameEventPanelPrizeText",
                  children: [(0, FI.jsx)("div", {
                    className: "GameEventPanelPrizeLabel",
                    children: QI("gameEvents:prize")
                  }), (0, FI.jsx)("div", {
                    className: "GameEventPanelPrizeName",
                    children: QI(TI.prizeNameKey)
                  })]
                })]
              }), (0, FI.jsx)(DI, {
                event: TI,
                progress: zI
              })]
            })]
          }), (0, FI.jsxs)("div", {
            className: "GameEventPanelLeaderboard",
            children: [(0, FI.jsxs)("div", {
              className: "GameEventPanelLeaderboardHeader",
              children: [(0, FI.jsx)("h3", {
                className: "GameEventPanelLeaderboardTitle",
                children: QI(TI.leaderboard.titleKey)
              }), (0, FI.jsx)(CI.c, {
                ariaLabel: QI("gameEvents:leaderboardScope"),
                options: rI.d.map((II => ({
                  value: II,
                  label: QI(`gameEvents:${II}Scope`)
                }))),
                value: OI,
                onChange: lI
              })]
            }), "loading" === AI.status && (0, FI.jsx)("div", {
              className: "GameEventPanelLeaderboardLoader AnimFadeIn",
              children: (0, FI.jsx)(ZI.b, {})
            }), ("unavailable" === AI.status || "loaded" === AI.status && null === kI) && (0, FI.jsx)("div", {
              className: "GameEventPanelLeaderboardMessage",
              children: QI("gameEvents:leaderboardUnavailable")
            }), null !== kI && 0 === kI.length && (0, FI.jsx)("div", {
              className: "GameEventPanelLeaderboardMessage",
              children: QI("friends" === OI ? "gameEvents:friendsLeaderboardEmpty" : "gameEvents:leaderboardEmpty")
            }), null !== kI && kI.length > 0 && (0, FI.jsx)("ol", {
              className: "GameEventPanelRows",
              children: kI.map((II => {
                const RI = cI[II.player.name];
                return (0, FI.jsxs)("li", {
                  className: JI()("GameEventPanelRow", {
                    GameEventPanelRowOwn: II.isOwn,
                    GameEventPanelRowTop: II.rank <= 3
                  }),
                  children: [(0, FI.jsxs)("span", {
                    className: "GameEventPanelRank",
                    children: ["#", II.rank]
                  }), (0, FI.jsx)("div", {
                    className: "GameEventPanelPlayer",
                    children: (0, FI.jsx)(LI.e, {
                      playerSocialPreview: {
                        ...II.player,
                        location: {
                          status: "offline"
                        }
                      },
                      showLocation: !1
                    })
                  }), void 0 !== RI && (0, FI.jsxs)("span", {
                    className: "GameEventPanelGain",
                    children: ["+", RI.amount.toLocaleString()]
                  }, RI.key), (0, FI.jsx)("span", {
                    className: "GameEventPanelScore",
                    children: II.value.toLocaleString()
                  })]
                }, II.player.name)
              }))
            }), bI && (0, FI.jsxs)("div", {
              className: "GameEventPanelRow GameEventPanelRowOwn GameEventPanelOwnRow",
              children: [(0, FI.jsxs)("span", {
                className: "GameEventPanelRank",
                children: ["#", bI.rank.toLocaleString()]
              }), (0, FI.jsx)("span", {
                className: "GameEventPanelPlayer",
                children: QI("gameEvents:yourPlace")
              }), (0, FI.jsx)("span", {
                className: "GameEventPanelScore",
                children: bI.value.toLocaleString()
              })]
            })]
          }), WI]
        })
      })
    }

    function DI(II) {
      let {
        event: RI,
        progress: sI
      } = II;
      const {
        t: WI
      } = (0, MI.H)(), QI = null !== sI && RI.prizeGoals.some(((II, RI) => sI[RI] >= II.target));
      let TI = 1 === RI.prizeGoals.length ? "gameEvents:goalHeading" : "gameEvents:goalsHeading";
      return QI && (TI = "gameEvents:prizeEarned"), (0, FI.jsxs)("div", {
        className: "GameEventPanelGoals",
        children: [(0, FI.jsx)("div", {
          className: "GameEventPanelGoalsHeading",
          children: WI(TI)
        }), (0, FI.jsx)("div", {
          className: "GameEventPanelGoalRow",
          children: RI.prizeGoals.map(((II, RI) => {
            const QI = null === sI ? null : Math.min(sI[RI], II.target);
            return (0, FI.jsxs)(XI.Fragment, {
              children: [RI > 0 && (0, FI.jsx)("div", {
                className: "GameEventPanelGoalsOr",
                children: WI("gameEvents:goalsOr")
              }), (0, FI.jsxs)("div", {
                className: JI()("GameEventPanelGoal", {
                  GameEventPanelGoalDone: QI === II.target
                }),
                children: [(0, FI.jsx)("span", {
                  className: "GameEventPanelGoalLabel",
                  children: WI(II.labelKey)
                }), (0, FI.jsxs)("div", {
                  className: "GameEventPanelGoalBar",
                  children: [(0, FI.jsx)("div", {
                    className: "GameEventPanelGoalBarFill",
                    style: {
                      width: (null !== QI && void 0 !== QI ? QI : 0) / II.target * 100 + "%"
                    }
                  }), null !== QI && (0, FI.jsxs)("span", {
                    className: "GameEventPanelGoalCount",
                    children: [QI.toLocaleString(), " / ", II.target.toLocaleString()]
                  })]
                })]
              })]
            }, II.board)
          }))
        })]
      })
    }
    var BI = sI(1956),
      tI = sI(2036),
      fI = sI(1352),
      YI = sI(963),
      UI = sI(5459);

    function GI(II) {
      let {
        gameNameWithVariation: RI
      } = II;
      const sI = (0, BI.B)(RI),
        [WI, QI] = (0, XI.useState)(null);
      if ((0, XI.useEffect)((() => {
          if (!sI) return;
          let II = !0;
          return (0, tI.i)(sI).then((RI => {
            II && QI(RI)
          })).catch((II => {
            console.error(`Failed to load the page copy for ${sI.name}`, II)
          })), () => {
            II = !1
          }
        }), [sI]), !sI || !WI || WI.name !== sI.name) return null;
      const TI = (0, tI.g)(WI),
        eI = new Set((0, fI.b)((0, YI.l)()).map((II => (0, BI.t)(II)))),
        gI = WI.similarGames.filter((II => eI.has((0, BI.t)(II))));
      return (0, FI.jsx)("div", {
        className: "GamePageContent",
        children: (0, FI.jsxs)("div", {
          className: "GamePageContentColumns",
          children: [(0, FI.jsxs)("section", {
            className: "GamePageContentSection",
            children: [(0, FI.jsx)("h2", {
              children: TI.whatIs
            }), WI.whatIs.map((II => (0, FI.jsx)("p", {
              children: II
            }, II)))]
          }), (0, FI.jsxs)("section", {
            className: "GamePageContentSection",
            children: [(0, FI.jsx)("h2", {
              children: TI.howToPlay
            }), WI.howToPlay.map((II => (0, FI.jsx)("p", {
              children: II
            }, II)))]
          }), (0, FI.jsxs)("section", {
            className: "GamePageContentSection",
            children: [(0, FI.jsx)("h2", {
              children: TI.features
            }), (0, FI.jsx)("ul", {
              children: WI.features.map((II => (0, FI.jsx)("li", {
                children: II
              }, II)))
            })]
          }), (0, FI.jsxs)("aside", {
            className: "GamePageContentSection",
            children: [(0, FI.jsx)("h2", {
              children: TI.tips
            }), (0, FI.jsx)("ul", {
              children: WI.tips.map((II => (0, FI.jsx)("li", {
                children: II
              }, II)))
            })]
          }), (0, FI.jsxs)("section", {
            className: "GamePageContentSection GamePageContentFaq",
            children: [(0, FI.jsx)("h2", {
              children: TI.faq
            }), WI.faq.map((II => {
              let {
                question: RI,
                answer: sI
              } = II;
              return (0, FI.jsxs)("div", {
                className: "GamePageContentFaqItem",
                children: [(0, FI.jsx)("h3", {
                  children: RI
                }), (0, FI.jsx)("p", {
                  children: sI
                })]
              }, RI)
            }))]
          }), gI.length > 0 && (0, FI.jsxs)("nav", {
            className: "GamePageContentSection GamePageContentSimilarGamesSection",
            children: [(0, FI.jsx)("h2", {
              children: TI.similarGames
            }), (0, FI.jsx)("ul", {
              className: "GamePageContentSimilarGames",
              children: gI.map((II => (0, FI.jsx)("li", {
                children: (0, FI.jsx)(UI.i, {
                  source: {
                    type: "game",
                    gameNameWithVariation: II
                  },
                  entrySource: "other",
                  gameWidth: "100%",
                  useLongRatio: !0
                })
              }, II)))
            })]
          })]
        })
      })
    }
    var uI = sI(1747),
      NI = sI(117),
      aI = sI(1394),
      oI = sI(36677),
      PI = sI(2083),
      yI = sI(1934),
      hI = sI(1918),
      IR = sI(2044),
      RR = sI(1851),
      sR = sI(1703),
      WR = sI(39310),
      QR = sI(1509),
      TR = sI(1326),
      eR = sI(421),
      gR = sI(1339),
      MR = sI(1954),
      OR = sI(10983),
      lR = sI(30),
      AR = sI(4008),
      cR = sI(1012),
      zR = sI(3999),
      JR = sI(1498),
      qR = sI(8253),
      XR = sI(2763);

    function wR(II) {
      let {
        preview: RI,
        isBroken: sI
      } = II;
      const WI = null === RI ? null : (0, TI.h)(RI, "small"),
        eI = (0, QI.f)(null !== WI && void 0 !== WI ? WI : TI.t);
      return null === RI ? (0, FI.jsx)("div", {
        className: JI()("FeaturedGamesPopupSlotThumbnail FeaturedGamesPopupSlotThumbnailEmpty", {
          FeaturedGamesPopupSlotThumbnailBroken: sI
        }),
        children: (0, FI.jsx)(uI.b, {
          name: sI ? "triangle-exclamation" : "star"
        })
      }) : (0, FI.jsx)("div", {
        className: JI()("FeaturedGamesPopupSlotThumbnail", gI.f),
        style: (0, gI.e)(eI),
        role: "img",
        "aria-label": RI.name,
        children: (0, FI.jsx)(gI.d, {
          image: eI
        })
      })
    }

    function ER(II) {
      let {
        schematicId: RI,
        gameName: sI
      } = II;
      const {
        userContext: QI
      } = (0, xI.b)(), TI = (0, XR.b)(), [eI, gI] = (0, XI.useState)(null), [MI, OI] = (0, XI.useState)(null), [lI, AI] = (0, XI.useState)(!1), zI = (0, XI.useCallback)((() => {
        OI(null), dI.c.getFeaturedGames(QI).then((II => {
          TI.current && gI(II.slots)
        })).catch((II => {
          console.error("Failed to get featured games", II), TI.current && OI("Failed to load featured games")
        }))
      }), [QI, TI]);
      (0, XI.useEffect)((() => {
        zI()
      }), [zI]);
      const JI = (II, RI) => {
        lI || (AI(!0), dI.c.setFeaturedGame(QI, II, RI).then((() => {
          TI.current && zI()
        })).catch((II => {
          console.error("Failed to set featured game", II), TI.current && OI("Failed to update the featured slot")
        })).finally((() => {
          TI.current && AI(!1)
        })))
      };
      return (0, FI.jsxs)("div", {
        className: "FeaturedGamesPopupBody",
        children: [(0, FI.jsx)("h1", {
          className: "FeaturedGamesPopupTitle",
          children: "Featured Games"
        }), !eI && !MI && (0, FI.jsx)("div", {
          className: "FeaturedGamesPopupLoader",
          children: (0, FI.jsx)(ZI.b, {})
        }), MI && (0, FI.jsx)("div", {
          className: "FeaturedGamesPopupError",
          children: MI
        }), eI && (0, FI.jsxs)(FI.Fragment, {
          children: [(0, FI.jsx)("div", {
            className: "FeaturedGamesPopupSlots",
            children: eI.map((II => {
              const sI = II.schematicId === RI,
                QI = null === II.schematicId,
                {
                  categoryGroup: TI
                } = WI.Y[II.slotId];
              return (0, FI.jsxs)("div", {
                className: "FeaturedGamesPopupSlot",
                children: [(0, FI.jsx)(wR, {
                  preview: II.preview,
                  isBroken: !QI
                }), (0, FI.jsxs)("div", {
                  className: "FeaturedGamesPopupSlotText",
                  children: [(0, FI.jsxs)("div", {
                    className: "FeaturedGamesPopupSlotLabel",
                    children: [(0, WI.yb)(TI), " \xb7 position", " ", (0, WI.Z)(II.slotId, WI.bc) + 1, " of", " ", (0, WI.$b)(TI, WI.bc)]
                  }), QI && (0, FI.jsx)("div", {
                    className: "FeaturedGamesPopupSlotEmpty",
                    children: "Empty"
                  }), !QI && null !== II.preview && (0, FI.jsx)("div", {
                    className: "FeaturedGamesPopupSlotGame",
                    children: II.preview.name
                  }), !QI && null === II.preview && (0, FI.jsxs)("div", {
                    className: "FeaturedGamesPopupSlotMissing",
                    children: [(0, FI.jsx)(uI.b, {
                      name: "triangle-exclamation"
                    }), " Pinned game is no longer published"]
                  })]
                }), (0, FI.jsxs)("div", {
                  className: "FeaturedGamesPopupSlotActions",
                  children: [QI && (0, FI.jsxs)(cI.w, {
                    className: "FeaturedGamesPopupSlotButton",
                    onClick: () => {
                      JI(II.slotId, RI)
                    },
                    disabled: lI,
                    children: [(0, FI.jsx)(uI.b, {
                      name: "star"
                    }), " Feature here"]
                  }), !QI && !sI && (0, FI.jsxs)(cI.V, {
                    className: "FeaturedGamesPopupSlotButton",
                    onClick: () => {
                      JI(II.slotId, RI)
                    },
                    disabled: lI,
                    children: [(0, FI.jsx)(uI.b, {
                      name: "star"
                    }), " Replace"]
                  }), !QI && (0, FI.jsxs)(cI.R, {
                    className: "FeaturedGamesPopupSlotButton",
                    onClick: () => {
                      JI(II.slotId, null)
                    },
                    disabled: lI,
                    children: [(0, FI.jsx)(uI.b, {
                      name: "xmark"
                    }), " Clear"]
                  })]
                })]
              }, II.slotId)
            }))
          }), (0, FI.jsx)("p", {
            className: "FeaturedGamesPopupHint",
            children: "A game leaves its slot once it ranks higher on its own."
          })]
        })]
      })
    }
    var kR = sI(6245),
      bR = sI(6086),
      xR = sI(5379);
    const SR = 8,
      HR = 12;

    function pR(II) {
      let {
        customLobbies: RI,
        favouriteLobbies: sI,
        toggleLikeLobby: WI,
        showReport: QI
      } = II;
      const [TI, eI] = (0, XI.useState)(SR);
      return (0, XI.useEffect)((() => {
        if (TI >= RI.length) return;
        let II = !0;
        return (0, xR.d)().then((() => {
          II && eI(TI + HR)
        })), () => {
          II = !1
        }
      }), [TI, RI.length]), (0, FI.jsx)(FI.Fragment, {
        children: RI.slice(0, TI).map((II => (0, FI.jsx)(bR.f, {
          customLobby: II,
          favouriteLobbies: sI,
          toggleLikeLobby: WI,
          showReport: QI
        }, II.name)))
      })
    }
    var vR = sI(6095),
      KR = sI(6115),
      rR = sI(6064),
      dR = sI(5547),
      jR = sI(6195),
      nR = sI(10952);
    var ZR = sI(259);
    const LR = {
      skyblock: [sI(39339).b]
    };
    var CR = sI(744);
    const FR = {
      listedVariations: null,
      backgroundImage: TI.t,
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

    function iR(II, RI) {
      const sI = cR.c[II.schematicId];
      return {
        listedVariations: [],
        backgroundImage: (0, TI.h)(II, "large"),
        badges: [],
        category: II.gameCategory,
        title: void 0 !== (null === sI || void 0 === sI ? void 0 : sI.title) ? RI(sI.title) : II.name,
        variationTitle: null,
        description: void 0 !== (null === sI || void 0 === sI ? void 0 : sI.description) ? RI(sI.description) : II.description,
        ownerSocialPreviewWithoutLocation: "owner" in II ? II.owner : null,
        ccu: II.ccu,
        favourites: II.favourites,
        isFavourite: null,
        useRejoinLastLobbyButton: "persistWorld" in II ? II.persistWorld : null,
        showWorldsInsteadOfCustomLobbies: !1,
        canCreateCustomLobbies: !0,
        countdownInformation: null
      }
    }

    function mR(II) {
      var RI, sI, WI;
      return null !== (RI = null !== (sI = (0, ZR.n)() ? function(II) {
        for (const [RI, sI] of Object.entries(LR)) {
          const WI = [RI, ...sI.map((II => (0, eR.fc)(RI, II)))];
          if (WI.includes(II)) return WI
        }
        return null
      }(II) : null) && void 0 !== sI ? sI : null === (WI = cR.b[II]) || void 0 === WI ? void 0 : WI.listedVariations) && void 0 !== RI ? RI : null
    }
    const VR = (0, zR.d)() ? (0, XI.lazy)((() => Promise.all([sI.e(277), sI.e(337), sI.e(276), sI.e(279), sI.e(253)]).then((() => sI(54018))))) : null;

    function DR() {
      const {
        gameNameWithVariation: II
      } = (0, yI.E)();
      if ((0, XI.useEffect)(dR.q, []), II && (0, QR.w)(II)) return (0, FI.jsx)(BR, {
        urlId: II
      }, II);
      const RI = II && (0, TR.k)(II) ? II : "firstParty";
      return (0, FI.jsx)(fR, {}, RI)
    }

    function BR(II) {
      let {
        urlId: RI
      } = II;
      const {
        t: sI
      } = (0, MI.H)(), {
        userContext: WI,
        isUserContextUpdating: QI
      } = (0, xI.b)(), TI = (0, XI.useMemo)((() => (0, PI.j)(RI)), [RI]);
      (0, XI.useMemo)((() => {
        if (null === TI) return;
        const II = aI.userContextManager.peekCurrentUserContext();
        (null !== II ? dI.c.getGame(II, TI.schematicId) : aI.userContextManager.getCurrentUserContext().then((II => dI.c.getGame(II, TI.schematicId)))).catch((II => {
          null === (0, dI.e)(II) && console.error(`Failed to get the custom game ${TI.schematicId}`, II), (0, PI.g)(RI)
        }))
      }), [TI, RI]);
      const [eI, gI] = (0, XI.useState)(null), OI = (0, oI.b)();
      (0, XI.useEffect)((() => {
        if (null !== TI || QI) return;
        let II = !0;
        return dI.c.getGameByUrlId(WI, RI).then((WI => {
          II && (WI.takenDown ? tR(sI, WI) : gI({
            urlId: RI,
            game: WI
          }))
        })).catch((WI => {
          const QI = null !== (0, dI.e)(WI);
          QI || console.error(`Failed to find the custom game with urlId ${RI}`, WI), II && (QI ? tR(sI, null) : (0, hI.navigateToHomePage)())
        })), () => {
          II = !1
        }
      }), [RI, TI, QI, WI, sI]);
      const lI = null !== TI && void 0 !== TI ? TI : (null === eI || void 0 === eI ? void 0 : eI.urlId) === RI ? eI.game : null;
      return null === lI ? (0, FI.jsx)(ZI.b, {}) : OI ? (0, FI.jsx)(fR, {
        gameNameWithVariation: (0, TR.w)(lI.schematicId),
        knownCustomGame: lI
      }, lI.schematicId) : null
    }

    function tR(II, RI) {
      (0, hI.navigateToHomePage)(), (0, nR.i)(II, RI)
    }

    function fR(II) {
      var RI, sI, eI, zI, rI, jI, nI, ZI;
      let {
        gameNameWithVariation: CI,
        knownCustomGame: iI = null
      } = II;
      const {
        t: mI
      } = (0, MI.H)();
      (0, AR.i)();
      const DI = (0, AR.m)(),
        {
          userContext: tI,
          isUserContextUpdating: fI
        } = (0, xI.b)(),
        YI = (0, rR.d)(),
        UI = (0, hI.useNavigatePreserveSearch)(),
        aI = (0, yI.E)(),
        oI = (0, XI.useMemo)((() => CI ? {
          gameNameWithVariation: CI
        } : aI), [CI, aI]),
        PI = (0, OR.c)(oI),
        RR = (0, XI.useMemo)((() => {
          const II = function(II) {
            var RI, sI;
            const WI = mR(II);
            if (!WI || 0 === WI.length || WI.includes(II)) return II;
            const QI = OI.j.getItem((0, EI.i)(II));
            if (QI && WI.includes(QI)) return QI;
            return null !== (RI = null === (sI = cR.b[II]) || void 0 === sI ? void 0 : sI.defaultListedVariation) && void 0 !== RI ? RI : WI[0]
          }(PI.gameNameWithVariation);
          return II === PI.gameNameWithVariation ? PI : {
            ...PI,
            gameNameWithVariation: II
          }
        }), [PI]);
      (0, XI.useEffect)((() => {
        const II = PI.gameNameWithVariation;
        RR.gameNameWithVariation !== II && II !== (0, eR.gc)(II) && UI((0, BI.w)(RR.gameNameWithVariation), {
          replace: !0
        })
      }), [RR.gameNameWithVariation, PI.gameNameWithVariation, UI]);
      const [QR, zR] = (0, XI.useState)(""), XR = XI.useRef(null), [wR, xR] = (0, XI.useState)(), SR = (0, TR.k)(RR.gameNameWithVariation), HR = (0, XI.useMemo)((() => SR ? null : function(II, RI, sI) {
        var WI, QI;
        const eI = cR.b[II];
        return (0, CR.L)(eI) ? null : {
          listedVariations: mR(II),
          backgroundImage: (0, TI.n)(II, (0, TI.e)(eI)),
          badges: (0, lI.filterBadges)(eI.badges),
          category: eI.type,
          title: sI(eI.title),
          variationTitle: eI.variationTitle ? sI(eI.variationTitle) : null,
          description: sI(eI.description),
          ownerSocialPreviewWithoutLocation: null,
          ccu: null !== RI ? null !== (WI = RI[II]) && void 0 !== WI ? WI : 0 : null,
          favourites: null,
          isFavourite: null,
          useRejoinLastLobbyButton: eI.useRejoinLastLobbyButton,
          showWorldsInsteadOfCustomLobbies: eI.showWorldsInsteadOfCustomLobbies,
          canCreateCustomLobbies: null === (QI = eI.canCreateCustomLobbies) || void 0 === QI || QI,
          countdownInformation: (0, EI.e)(II)
        }
      }(RR.gameNameWithVariation, DI, mI)), [SR, RR.gameNameWithVariation, DI, mI]), [dR, nR] = (0, XI.useState)(!1), [ZR, LR] = (0, XI.useState)(null), [DR, BR] = (0, XI.useState)((() => iI ? iR(iI, mI) : FR)), fR = null !== HR && void 0 !== HR ? HR : DR, [UR] = (0, XI.useState)(fR === FR), GR = (0, QI.f)(fR.backgroundImage, {
        keepPrevious: !0,
        decode: !0
      }), {
        recentlyPlayedPublicLobbies: uR,
        recentlyPlayedCustomLobbies: NR
      } = (0, XI.useMemo)((() => function(II, RI, sI, WI) {
        var QI;
        const TI = II => {
            const sI = (0, TR.o)(II),
              WI = RI.find((RI => "custom" === RI.type ? RI.schematicId === sI : RI.gameNameWithVariation === II));
            return WI ? [...WI.recentLobbies] : []
          },
          eI = (0, lI.getRecentGameNameWithVariationLobbiesKey)(II),
          gI = null !== (QI = OI.j.getItem(eI)) && void 0 !== QI ? QI : [],
          MI = [...TI(II), ...gI],
          AI = [];
        for (const OI of MI)(0, JR.L)(OI) && !AI.includes(OI) && AI.push(OI);
        let cI = MI;
        if (sI) {
          const II = TI("classic_worlds"),
            RI = MI.filter((RI => !II.includes(RI)));
          cI = [...II, ...RI]
        }
        const zI = [],
          JI = !1 === WI ? [] : cI;
        for (const OI of JI)(0, JR.L)(OI) || zI.includes(OI) || zI.push(OI);
        return {
          recentlyPlayedPublicLobbies: AI,
          recentlyPlayedCustomLobbies: zI
        }
      }(RR.gameNameWithVariation, YI, fR.showWorldsInsteadOfCustomLobbies, fR.canCreateCustomLobbies)), [RR.gameNameWithVariation, YI, fR.showWorldsInsteadOfCustomLobbies, fR.canCreateCustomLobbies]), [aR, oR] = (0, XI.useState)(!0), [PR, yR] = (0, XI.useState)([]), [hR, Is] = (0, XI.useState)(null), [Rs, ss] = (0, XI.useState)("explore"), Ws = (0, XI.useRef)(!1), Qs = (0, XI.useCallback)((II => {
        (0, wI.unstable_batchedUpdates)((() => {
          xR(II), BR((RI => ({
            ...iR(II, mI),
            isFavourite: RI.isFavourite
          })))
        }))
      }), [mI]);
      (0, XI.useEffect)((() => {
        null === lR.b.get("gameEntrySource") && (0, lR.j)("gameInformationPageDirect")
      }), []);
      const Ts = (0, XI.useRef)(null);
      (0, XI.useEffect)((() => {
        const II = II => {
            Ts.current = II.target instanceof Element ? II.target.closest("a, button") : null
          },
          RI = II => {
            "Tab" === II.key && (Ts.current = null)
          };
        return document.addEventListener("pointerdown", II, !0), document.addEventListener("keydown", RI, !0), () => {
          document.removeEventListener("pointerdown", II, !0), document.removeEventListener("keydown", RI, !0)
        }
      }), []), (0, SI.c)("Enter", (II => {
        const RI = II.target instanceof Element ? II.target : null;
        if (II.defaultPrevented || null !== RI && void 0 !== RI && RI.closest("input, textarea, select")) return;
        const sI = null === RI || void 0 === RI ? void 0 : RI.closest("a, button");
        sI && sI !== Ts.current || (II.preventDefault(), ws())
      })), (0, HI.b)(hI.navigateToHomePage);
      const es = uR.length > 0 || NR.length > 0,
        gs = uR[0],
        Ms = !fR.useRejoinLastLobbyButton || 0 === uR.length,
        Os = SR && null === fR.ownerSocialPreviewWithoutLocation,
        ls = tI.getPlayerName() === (null === wR || void 0 === wR || null === (RI = wR.owner) || void 0 === RI ? void 0 : RI.name),
        As = null !== (sI = null === (eI = fR.badges.find((II => "event" === II.type))) || void 0 === eI ? void 0 : eI.event) && void 0 !== sI ? sI : null,
        cs = Ms ? cI.s : cI.g,
        zs = function(II, RI, sI, WI) {
          const QI = void 0 === RI || sI ? null : WI("homePage:rejoinLobbyNumber", {
            number: RI
          });
          return II.length > 0 ? {
            target: II,
            label: WI("general:join"),
            reserveLabel: QI
          } : {
            target: RI,
            label: null !== QI && void 0 !== QI ? QI : WI("general:join"),
            reserveLabel: null
          }
        }(QR, gs, !Ms, mI),
        qs = (0, FI.jsx)(AI.g, {
          tooltipInner: (0, FI.jsx)("div", {
            children: mI("homePage:quickPlayInfo")
          }),
          hoverOnly: !0,
          children: (0, FI.jsx)(cs, {
            className: "GameInformationButton",
            padDefaultFocus: Ms,
            showPress: !0,
            onClick: () => {
              ws()
            },
            children: (0, FI.jsxs)("div", {
              className: "GameInformationButtonInner",
              children: [Ms && (0, FI.jsxs)(FI.Fragment, {
                children: [(0, FI.jsx)(uI.b, {
                  name: "play"
                }), " "]
              }), mI("homePage:quickPlay")]
            })
          })
        });
      (0, XI.useEffect)((() => {
        if (!SR || fI) return;
        let II = !0;
        const RI = (0, TR.o)(RR.gameNameWithVariation);
        return dI.c.getGame(tI, RI).then((RI => {
          II && (RI.takenDown ? LR({
            ownGame: RI
          }) : Qs(RI))
        })).catch((RI => {
          const sI = null !== (0, dI.e)(RI);
          sI || console.error("Failed to get Custom Game information", RI), II && (sI ? LR({
            ownGame: null
          }) : (0, hI.navigateToHomePage)())
        })), dI.c.getFavouriteGames(tI).then((sI => {
          II && BR((II => ({
            ...II,
            isFavourite: sI.includes(RI)
          })))
        })).catch((RI => {
          console.error("Failed to get favourite games", RI), II && nR(!0)
        })), () => {
          II = !1
        }
      }), [SR, fI, RR.gameNameWithVariation, Qs, tI]), (0, XI.useEffect)((() => {
        null !== ZR && tR(mI, ZR.ownGame)
      }), [ZR, mI]);
      const Xs = !SR && null === HR;

      function ws(II) {
        (0, jR.f)(), UI((0, kI.c)(RR.gameNameWithVariation, II))
      }(0, XI.useEffect)((() => {
        Xs && (0, hI.navigateToHomePage)()
      }), [Xs]), (0, XI.useEffect)((() => {
        if (!1 === fR.canCreateCustomLobbies) return;
        let II = !0;
        return null !== fR.showWorldsInsteadOfCustomLobbies && !1 === fI && (oR(!0), dI.c.getFavouriteLobbies(tI).then((II => {
          Is(II)
        })), dI.c.getOpenCustomLobbies(tI, {
          gameNameWithVariation: fR.showWorldsInsteadOfCustomLobbies ? "classic" : RR.gameNameWithVariation,
          onlyOwnedLobbies: "owned" === Rs,
          onlyFavouriteLobbies: "favourite" === Rs
        }).then((RI => {
          II && (0, wI.unstable_batchedUpdates)((() => {
            yR(RI), oR(!1)
          }))
        })).catch((RI => {
          console.error("Failed to get open custom lobbies", RI), II && oR(!1)
        }))), () => {
          II = !1
        }
      }), [fI, RR, Rs, fR.showWorldsInsteadOfCustomLobbies, fR.canCreateCustomLobbies, tI]);
      const Es = (0, XI.useCallback)((async II => {
          try {
            if (!hR) return;
            hR.includes(II) ? (dI.c.unfavouriteLobby(tI, II), Is(hR.filter((RI => RI !== II)))) : (dI.c.favouriteLobby(tI, II).catch((II => {
              console.error("Failed to favourite lobby", II)
            })), Is([...hR, II]))
          } catch (RI) {
            console.error("Failed to like lobby", RI)
          }
        }), [tI, hR]),
        ks = (null === wR || void 0 === wR ? void 0 : wR.schematicId) === (0, TR.o)(PI.gameNameWithVariation) ? wR : null,
        bs = ks && (0, BI.F)(PI.gameNameWithVariation, (II => mI(II)), ks);
      (0, IR.d)(ks && (0, BI.w)(PI.gameNameWithVariation, ks));
      const xs = NI.featureFlags.canUseCustomLobbies && !0 === fR.canCreateCustomLobbies,
        Ss = (0, FI.jsx)("div", {
          className: "GameInformationPageContentAnchor",
          children: (0, FI.jsx)(GI, {
            gameNameWithVariation: RR.gameNameWithVariation
          })
        });
      return (0, FI.jsx)(FI.Fragment, {
        children: (0, FI.jsxs)("article", {
          className: JI()("GameInformation", {
            GameInformationFadeIn: UR,
            GameInformationReleaseCountdown: "releaseCountdown" === (null === (zI = fR.countdownInformation) || void 0 === zI ? void 0 : zI.type)
          }),
          children: [bs && (0, FI.jsx)(bI.b, {
            meta: bs
          }), (0, FI.jsxs)("div", {
            className: "GameInformationInner",
            children: [(0, FI.jsxs)("div", {
              className: "GameInformationTop",
              children: [(0, FI.jsxs)("div", {
                className: "GameInformationTopBackgroundContainer",
                children: [(0, FI.jsx)("div", {
                  className: "GameInformationTopBackgroundColor"
                }), (0, FI.jsx)("div", {
                  className: JI()("GameInformationTopBackgroundImage", gI.f),
                  style: (0, gI.e)(GR),
                  children: (0, FI.jsx)(gI.d, {
                    image: GR
                  })
                })]
              }), (0, FI.jsxs)("div", {
                className: "GameInformationTopLeft",
                children: [(0, FI.jsx)(kR.d, {}), (0, FI.jsxs)("div", {
                  className: "GameInformationTopLeftBody",
                  children: [(0, FI.jsxs)("div", {
                    className: "GameInformationHeader",
                    children: [(0, FI.jsxs)("div", {
                      className: JI()("GameInformationHeaderTagList", {
                        GameInformationHeaderTagListPending: Os
                      }),
                      children: [fR.badges.map((II => (0, FI.jsx)("div", {
                        className: `GameInformationHeaderTag AnimFadeInScaleUp ${II.type}`,
                        children: (0, FI.jsx)(KI.e, {
                          badge: II
                        })
                      }, II.type))), SR && (0, FI.jsx)("div", {
                        className: "GameInformationHeaderTag playerCrafted AnimFadeInScaleUp",
                        children: (0, FI.jsx)(vI.c, {
                          text: (0, WI.rb)({
                            type: "playerCrafted"
                          })
                        })
                      }), fR.category && (0, FI.jsx)("div", {
                        className: "GameInformationHeaderTag CustomGameCategory AnimFadeInScaleUp",
                        children: (0, FI.jsx)(vI.c, {
                          text: [{
                            str: (0, WI.tb)(fR.category).toUpperCase()
                          }]
                        })
                      }), null !== fR.ccu && (0, FI.jsxs)("div", {
                        className: "CustomGameChip CustomGameChipCcu AnimFadeIn",
                        children: [(0, FI.jsx)(uI.b, {
                          name: "user"
                        }), (0, JR.Q)(fR.ccu), " online"]
                      }), null !== fR.ownerSocialPreviewWithoutLocation && (0, FI.jsxs)("div", {
                        className: "CustomGameChip CustomGameChipOwner AnimFadeIn",
                        children: [(0, FI.jsx)("span", {
                          children: "Made by"
                        }), (0, FI.jsx)(LI.e, {
                          playerSocialPreview: {
                            ...fR.ownerSocialPreviewWithoutLocation,
                            location: {
                              status: "offline"
                            }
                          },
                          showLocation: !1,
                          linkToProfile: !0
                        })]
                      }), Os && (0, FI.jsxs)("div", {
                        className: "CustomGameChip CustomGameChipOwner",
                        children: [(0, FI.jsx)("span", {
                          children: "Made by"
                        }), (0, FI.jsx)("div", {
                          className: "CustomGameChipOwnerPlaceholder"
                        })]
                      }), null !== fR.favourites && (null !== fR.isFavourite || SR && !dR) && (0, FI.jsx)(cI.C, {
                        onClick: () => {
                          ! function() {
                            if (!0 !== Ws.current && (Ws.current = !0, null !== fR.isFavourite)) {
                              const II = (0, TR.o)(RR.gameNameWithVariation);
                              let RI;
                              fR.isFavourite ? (RI = -1, dI.c.unfavouriteGame(tI, II).catch((II => {
                                console.error("Failed to get unfavourite game", II)
                              })).finally((() => {
                                Ws.current = !1
                              }))) : (RI = 1, dI.c.favouriteGame(tI, II).catch((II => {
                                console.error("Failed to get favourite game", II)
                              })).finally((() => {
                                Ws.current = !1
                              }))), BR((II => ({
                                ...II,
                                isFavourite: !II.isFavourite
                              }))), BR((II => ({
                                ...II,
                                favourites: II.favourites + RI
                              })))
                            }
                          }()
                        },
                        isLiked: null !== (rI = fR.isFavourite) && void 0 !== rI && rI,
                        disabled: null === fR.isFavourite,
                        className: JI()("CustomGameChip AnimFadeIn", {
                          CustomGameChipPending: null === fR.isFavourite
                        })
                      }, null === fR.isFavourite ? "pending" : "known"), SR && !Os && NI.featureFlags.useSocialFeatures && !ls && (0, FI.jsx)(vR.c, {
                        targetType: "customGame",
                        targetId: (0, TR.o)(RR.gameNameWithVariation),
                        className: "CustomGameChip AnimFadeIn"
                      }), (tI.playerHasRank("developer") || tI.playerHasRank("admin") && ls) && (0, FI.jsxs)(cI.s, {
                        className: "CustomGameChip AnimFadeIn",
                        onClick: () => {
                          UI((0, MR.t)((0, gR.f)(RR.gameNameWithVariation, !0)))
                        },
                        children: [(0, FI.jsx)(uI.b, {
                          name: "star-christmas"
                        }), " ", mI("studio:viewInStudio")]
                      }), SR && tI.playerHasRank("developer") && (0, FI.jsxs)(cI.g, {
                        className: "CustomGameChip AnimFadeIn",
                        onClick: () => {
                          (0, qR.b)({
                            schematicId: (0, TR.o)(RR.gameNameWithVariation),
                            canOverride: !0
                          })
                        },
                        children: [(0, FI.jsx)(uI.b, {
                          name: "circle-info"
                        }), " Approval Info"]
                      }), SR && tI.playerHasRank("developer") && (0, FI.jsxs)(cI.g, {
                        className: "CustomGameChip AnimFadeIn",
                        onClick: () => {
                          sR.NotificationProvider.showCustomPopup({
                            body: () => (0, FI.jsx)(ER, {
                              schematicId: (0, TR.o)(RR.gameNameWithVariation),
                              gameName: fR.title
                            }),
                            middleScreenPopupClassName: "FeaturedGamesPopup",
                            onClose: () => {},
                            unlockPointerKey: "featuredGamesPopup"
                          })
                        },
                        children: [(0, FI.jsx)(uI.b, {
                          name: "star"
                        }), " Featured Games"]
                      }), "updateCountdown" === (null === (jI = fR.countdownInformation) || void 0 === jI ? void 0 : jI.type) && (0, FI.jsxs)("div", {
                        className: "CustomGameChip GameChipUpdateCountdown AnimFadeIn",
                        children: [(0, FI.jsxs)("div", {
                          className: "GameChipUpdateCountdownTop",
                          children: ["Update in ", (0, FI.jsx)(pI.e, {
                            toTime: fR.countdownInformation.countdownToTime
                          })]
                        }), (0, FI.jsx)("div", {
                          className: "GameChipUpdateCountdownBottom",
                          children: fR.countdownInformation.previewText
                        })]
                      })]
                    }, Os ? "pending" : "shown"), (0, FI.jsxs)("header", {
                      className: "GameInformationTitle",
                      children: [(0, FI.jsx)("div", {
                        className: "GameInformationTitleAndChips",
                        children: (0, FI.jsxs)("h1", {
                          className: "GameInformationTitleText FullyFancyText",
                          children: [fR.title, " ", fR.variationTitle && (null === (nI = cR.b[RR.gameNameWithVariation]) || void 0 === nI ? void 0 : nI.variationThumbnailUseBigRatio) && (0, FI.jsx)("span", {
                            className: "GameInformationTitleVariation",
                            children: fR.variationTitle
                          })]
                        })
                      }), fR.listedVariations && fR.listedVariations.length > 1 && (0, FI.jsx)("div", {
                        className: JI()("GameInformationVariationList", {
                          GameInformationVariationListBig: null === (ZI = cR.b[RR.gameNameWithVariation]) || void 0 === ZI ? void 0 : ZI.variationThumbnailUseBigRatio
                        }),
                        children: fR.listedVariations.map((II => {
                          var RI, sI;
                          return (0, FI.jsxs)(YR, {
                            variation: II,
                            isSelected: RR.gameNameWithVariation === II,
                            children: [null !== DI && (0, FI.jsx)("div", {
                              className: "GameInformationVariationCCU AnimFadeIn",
                              children: (0, FI.jsxs)("div", {
                                className: "GameInformationVariationCCUInner",
                                children: [(0, FI.jsx)(uI.b, {
                                  name: "user"
                                }), " ", (0, JR.Q)(null !== (RI = DI[II]) && void 0 !== RI ? RI : 0)]
                              })
                            }), (0, FI.jsx)("div", {
                              className: "GameInformationVariationTitle SmallTextBold",
                              children: mI(null !== (sI = cR.b[II].variationTitle) && void 0 !== sI ? sI : cR.b[II].title)
                            }), (0, FI.jsx)("div", {
                              className: "ThumbnailBadgesContainer",
                              children: (0, lI.filterBadges)(cR.b[II].badges).map((II => (0, FI.jsx)("div", {
                                className: "ThumbnailBadgeContainer " + II.type,
                                children: (0, FI.jsx)("div", {
                                  className: "ThumbnailBadgeMain",
                                  children: (0, FI.jsx)(KI.e, {
                                    badge: II
                                  })
                                })
                              }, II.type)))
                            })]
                          }, II)
                        }))
                      })]
                    }), fR.description && (0, FI.jsx)("p", {
                      className: "GameInformationDescription",
                      children: fR.description
                    })]
                  }), (0, FI.jsxs)("div", {
                    className: "GameInformationButtonRows",
                    children: [(0, FI.jsxs)("div", {
                      className: "GameInformationButtonRow GameInformationButtonRowPrimary",
                      children: [!Ms && (0, FI.jsx)(AI.g, {
                        tooltipInner: (0, FI.jsx)("div", {
                          children: mI("homePage:rejoinLobbyNumberInfo")
                        }),
                        hoverOnly: !0,
                        children: (0, FI.jsx)(cI.s, {
                          className: "GameInformationButton",
                          padDefaultFocus: !0,
                          showPress: !0,
                          onClick: () => {
                            ws(gs)
                          },
                          children: (0, FI.jsxs)("div", {
                            className: "GameInformationButtonInner",
                            children: [(0, FI.jsx)(uI.b, {
                              name: "play"
                            }), " ", mI("homePage:rejoinLobbyNumber", {
                              number: gs
                            })]
                          })
                        })
                      }), Ms && qs]
                    }), (0, FI.jsxs)("div", {
                      className: "GameInformationButtonRow GameInformationButtonRowSecondary",
                      children: [!Ms && qs, (0, FI.jsxs)("div", {
                        className: "JoinLobbyContainer",
                        children: [(0, FI.jsx)(uI.b, {
                          name: "magnifying-glass",
                          className: "JoinLobbyInputIcon"
                        }), (0, FI.jsx)(qI.d, {
                          className: "JoinLobbyInput",
                          placeholderText: mI("homePage:lobbyName"),
                          maxLength: JR.M,
                          domRef: XR,
                          onValueChange: II => {
                            II = (0, JR.rb)(II), zR(II)
                          },
                          onEnter: () => {
                            ws(zs.target)
                          }
                        }), (0, FI.jsx)(cI.g, {
                          className: "JoinLobbyButton",
                          showPress: !0,
                          onClick: () => {
                            ws(zs.target)
                          },
                          children: (0, FI.jsxs)("span", {
                            className: "JoinLobbyButtonLabels",
                            children: [(0, FI.jsx)("span", {
                              children: zs.label
                            }), null !== zs.reserveLabel && (0, FI.jsx)("span", {
                              className: "JoinLobbyButtonLabelReserve",
                              "aria-hidden": "true",
                              children: zs.reserveLabel
                            })]
                          })
                        })]
                      })]
                    }), (0, FI.jsxs)("section", {
                      className: JI()("LobbyCollection RecentLobbyCollection", {
                        LobbyCollectionHidden: !es
                      }),
                      children: [(0, FI.jsx)("div", {
                        className: "LobbyCollectionHeader RecentLobbyCollectionHeader",
                        children: (0, FI.jsxs)("div", {
                          className: "LobbyCollectionTitle",
                          children: [(0, FI.jsx)(uI.b, {
                            name: "clock-rotate-left"
                          }), es && (0, FI.jsx)("h2", {
                            className: "VisuallyHidden",
                            children: mI("homePage:recentlyPlayedLobbies")
                          })]
                        })
                      }), (0, FI.jsx)(KR.d, {
                        lobbyGroups: [uR, NR],
                        onLobbyClick: II => {
                          ws(II)
                        },
                        keyPrefix: RR.gameNameWithVariation
                      })]
                    })]
                  })]
                })]
              }), fR.description && (0, FI.jsx)("p", {
                className: "GameInformationDescription GameInformationDescriptionBelow",
                children: fR.description
              }), null !== As && (0, FI.jsx)(VI, {
                eventName: As,
                children: VR && !SR && (0, FI.jsx)(XI.Suspense, {
                  fallback: null,
                  children: (0, FI.jsx)(VR, {
                    gameNameWithVariation: RR.gameNameWithVariation,
                    inEventPanel: !0
                  })
                })
              }), VR && null === As && !SR && (0, FI.jsx)(XI.Suspense, {
                fallback: null,
                children: (0, FI.jsx)(VR, {
                  gameNameWithVariation: RR.gameNameWithVariation,
                  inEventPanel: !1
                })
              })]
            }), xs && (0, FI.jsx)("div", {
              className: "GameInformationBottom",
              children: (0, FI.jsxs)("section", {
                className: "LobbyCollection",
                children: [(0, FI.jsxs)("div", {
                  className: JI()("LobbyCollectionHeader", {
                    SandboxWorldsLobbyCollectionHeader: !0 === fR.showWorldsInsteadOfCustomLobbies
                  }),
                  children: [!0 === fR.showWorldsInsteadOfCustomLobbies && (0, FI.jsxs)("h2", {
                    className: "LobbyCollectionTitle",
                    children: [(0, FI.jsx)(uI.b, {
                      name: "planet-ringed",
                      kit: "duotone"
                    }), (0, FI.jsxs)("div", {
                      className: "LobbyCollectionTitleText",
                      children: [(0, FI.jsx)("div", {
                        className: "LobbyCollectionTitleTextBackground"
                      }), mI("game:worlds")]
                    })]
                  }), !1 === fR.showWorldsInsteadOfCustomLobbies && (0, FI.jsxs)("h2", {
                    className: "LobbyCollectionTitle",
                    children: [(0, FI.jsx)(uI.b, {
                      name: "joystick"
                    }), (0, FI.jsxs)("div", {
                      className: "LobbyCollectionTitleText",
                      children: [(0, FI.jsx)("div", {
                        className: "LobbyCollectionTitleTextBackground"
                      }), mI("homePage:customLobbies")]
                    })]
                  }), (0, FI.jsx)(cI.V, {
                    onClick: () => {
                      ss("explore")
                    },
                    active: "explore" === Rs,
                    children: mI("general:explore")
                  }), (0, FI.jsx)(cI.V, {
                    onClick: () => {
                      ss("favourite")
                    },
                    active: "favourite" === Rs,
                    children: mI("homePage:favouriteLobbies")
                  }), (0, FI.jsx)(cI.V, {
                    onClick: () => {
                      ss("owned")
                    },
                    active: "owned" === Rs,
                    children: mI("homePage:ownedLobbies")
                  })]
                }), (0, FI.jsxs)("div", {
                  className: "CustomLobbyList",
                  children: [(0, FI.jsxs)("div", {
                    className: "CustomLobbyListInner",
                    children: [(0, FI.jsx)(bR.c, {
                      label: "Create",
                      onClick: () => {
                        sR.NotificationProvider.showCustomPopup({
                          body: II => (0, FI.jsx)(WR.CreateCustomLobby, {
                            gameNameWithVariation: RR.gameNameWithVariation,
                            close: II
                          }),
                          middleScreenPopupClassName: "CreateCustomLobbyPopup"
                        })
                      }
                    }), !0 === aR && (0, FI.jsx)(bR.j, {}), !1 === aR && (0, FI.jsx)(pR, {
                      customLobbies: PR,
                      favouriteLobbies: hR,
                      toggleLikeLobby: Es,
                      showReport: NI.featureFlags.useSocialFeatures && "owned" !== Rs
                    })]
                  }), Ss]
                })]
              })
            })]
          }), !xs && Ss]
        })
      })
    }

    function YR(II) {
      let {
        variation: RI,
        isSelected: sI,
        children: WI
      } = II;
      const MI = cR.b[RI],
        lI = (0, TI.n)(RI, (0, TI.p)(MI)),
        AI = (0, QI.f)(lI),
        cI = (0, eI.g)([(0, TI.j)(RI, (0, TI.e)(MI))]);
      return (0, FI.jsxs)(hI.LinkPreserveSearch, {
        to: (0, BI.w)(RI),
        replace: !0,
        className: JI()("GameInformationVariation", gI.f, {
          SelectedGameInformationVariation: sI
        }),
        onClick: II => {
          if (!(0, RR.d)(II)) return;
          const sI = (0, EI.i)(RI);
          OI.j.setItem(sI, RI)
        },
        onMouseEnter: cI.start,
        onMouseLeave: cI.cancel,
        onFocus: cI.start,
        onBlur: cI.cancel,
        style: (0, gI.e)(AI),
        children: [(0, FI.jsx)(gI.d, {
          image: AI
        }), WI]
      })
    }
  },
  8253: (II, RI, sI) => {
    sI.d(RI, {
      b: () => EI
    });
    var WI = sI(73),
      QI = sI(1829),
      TI = sI(1895),
      eI = sI(2763),
      gI = sI(1388),
      MI = sI(1845),
      OI = sI(1714),
      lI = sI(1747),
      AI = sI(1368),
      cI = sI.n(AI),
      zI = sI(8244),
      JI = sI(1575);

    function qI(II) {
      let {
        info: RI,
        className: sI
      } = II;
      const {
        statusText: WI,
        rowText: QI
      } = (0, zI.h)();
      return (0, JI.jsxs)("div", {
        className: cI()("GameApprovalInfoDetails", sI),
        children: [(0, JI.jsxs)("div", {
          className: cI()("GameApprovalInfoSummary", RI.overallPassed ? "Passed" : "Failed"),
          children: [(0, JI.jsx)(lI.b, {
            name: RI.overallPassed ? "circle-check" : "circle-xmark"
          }), (0, JI.jsx)("span", {
            children: WI(RI.status)
          })]
        }), RI.rows.length > 0 && (0, JI.jsx)("div", {
          className: "GameApprovalInfoRows",
          children: RI.rows.map((II => {
            const {
              label: RI,
              value: sI
            } = QI(II);
            return (0, JI.jsxs)("div", {
              className: cI()("GameApprovalInfoRow", II.passed ? "Passed" : "Failed"),
              children: [(0, JI.jsx)(lI.b, {
                name: II.passed ? "check" : "xmark"
              }), (0, JI.jsxs)("div", {
                className: "GameApprovalInfoRowText",
                children: [(0, JI.jsx)("div", {
                  className: "GameApprovalInfoRowLabel",
                  children: RI
                }), null !== sI && (0, JI.jsx)("div", {
                  className: "GameApprovalInfoRowValue",
                  children: sI
                })]
              })]
            }, II.kind)
          }))
        })]
      })
    }
    var XI = sI(1468),
      wI = sI(1703);

    function EI(II) {
      wI.NotificationProvider.showCustomPopup({
        body: () => (0, JI.jsx)(kI, {
          ...II
        }),
        middleScreenPopupClassName: "ApprovalInfoPopup",
        onClose: () => {},
        unlockPointerKey: "approvalInfoPopup"
      })
    }

    function kI(II) {
      let {
        schematicId: RI,
        canOverride: sI,
        onApprovalChanged: AI
      } = II;
      const {
        t: cI
      } = (0, XI.H)(), {
        userContext: zI
      } = (0, gI.b)(), wI = (0, eI.b)(), [EI, kI] = (0, WI.useState)(null), [bI, xI] = (0, WI.useState)(null), [SI, HI] = (0, WI.useState)(!1), pI = (0, WI.useCallback)((() => {
        xI(null), TI.c.getGameApprovalInfo(zI, RI).then((II => {
          wI.current && kI(II)
        })).catch((II => {
          console.error("Failed to get game approval info", II), wI.current && xI(cI("studio:approvalLoadFailed"))
        }))
      }), [zI, RI, wI, cI]);
      (0, WI.useEffect)((() => {
        pI()
      }), [pI]);
      const vI = II => {
        SI || (HI(!0), TI.c.setGameApproval(zI, RI, II).then((() => {
          null === AI || void 0 === AI || AI(), wI.current && pI()
        })).catch((II => {
          console.error("Failed to set game approval", II)
        })).finally((() => {
          wI.current && HI(!1)
        })))
      };
      return (0, JI.jsxs)("div", {
        className: "ApprovalInfoPopupBody",
        children: [(0, JI.jsx)("h1", {
          className: "ApprovalInfoPopupTitle",
          children: cI("studio:approvalTitle")
        }), !EI && !bI && (0, JI.jsx)("div", {
          className: "ApprovalInfoPopupLoader",
          children: (0, JI.jsx)(MI.b, {})
        }), bI && (0, JI.jsx)("div", {
          className: "ApprovalInfoPopupError",
          children: bI
        }), EI && (0, JI.jsxs)(JI.Fragment, {
          children: [(0, JI.jsx)(qI, {
            info: EI
          }), sI && (0, JI.jsxs)("div", {
            className: "ApprovalInfoPopupActions",
            children: [!0 !== EI.manualOverride && (0, JI.jsx)(OI.g, {
              tooltipInner: (0, JI.jsx)("div", {
                children: cI("studio:approvalApproveTooltip")
              }),
              children: (0, JI.jsxs)(QI.s, {
                className: "ApprovalInfoPopupActionButton",
                onClick: () => {
                  vI(!0)
                },
                disabled: SI,
                children: [(0, JI.jsx)(lI.b, {
                  name: "check"
                }), " ", cI("studio:approvalApprove")]
              })
            }), !1 !== EI.manualOverride && (0, JI.jsx)(OI.g, {
              tooltipInner: (0, JI.jsx)("div", {
                children: cI("studio:approvalDenyTooltip")
              }),
              children: (0, JI.jsxs)(QI.R, {
                className: "ApprovalInfoPopupActionButton",
                onClick: () => {
                  vI(!1)
                },
                disabled: SI,
                children: [(0, JI.jsx)(lI.b, {
                  name: "xmark"
                }), " ", cI("studio:approvalDeny")]
              })
            }), null !== EI.manualOverride && (0, JI.jsx)(OI.g, {
              tooltipInner: (0, JI.jsx)("div", {
                children: cI("studio:approvalClearOverrideTooltip")
              }),
              children: (0, JI.jsxs)(QI.g, {
                className: "ApprovalInfoPopupActionButton",
                onClick: () => {
                  vI(null)
                },
                disabled: SI,
                children: [(0, JI.jsx)(lI.b, {
                  name: "arrows-rotate"
                }), " ", cI("studio:approvalClearOverride")]
              })
            })]
          })]
        })]
      })
    }
  },
  8244: (II, RI, sI) => {
    sI.d(RI, {
      e: () => gI,
      h: () => eI
    });
    var WI = sI(421),
      QI = sI(1468);
    const TI = {
      manuallyApproved: "studio:approvalStatusManuallyApproved",
      manuallyAndAutoApproved: "studio:approvalStatusManuallyAndAutoApproved",
      manuallyDenied: "studio:approvalStatusManuallyDenied",
      autoApproved: "studio:approvalStatusAutoApproved",
      notApproved: "studio:approvalStatusNotApproved",
      notIndexed: "studio:approvalStatusNotIndexed"
    };

    function eI() {
      const {
        t: II,
        selectedLanguage: RI
      } = (0, QI.H)();
      return {
        statusText: RI => II(TI[RI]),
        rowText: sI => {
          const TI = (II, sI) => (0, WI.kb)((0, QI.q)(RI.code, II), 0, sI),
            eI = (RI, sI) => null === sI ? RI : II("studio:approvalWithMinDays", {
              value: RI,
              days: sI
            });
          switch (sI.kind) {
            case "ownerAccountAge": {
              const RI = sI.ownerIsLoggedIn ? "studio:approvalAccountAgeLoggedIn" : "studio:approvalAccountAgeNotLoggedIn";
              return {
                label: II("studio:approvalAccountAgeLabel"),
                value: eI(II(RI, {
                  age: TI(RI, sI.accountAgeMs)
                }), sI.minAccountAgeDays)
              }
            }
            case "sinceUnbannedOrUnmuted":
              return {
                label: II("studio:approvalSinceUnbannedLabel"), value: eI(TI("studio:approvalSinceUnbannedLabel", sI.sinceMs), sI.minDays)
              };
            case "reportHold": {
              const {
                detail: RI
              } = sI;
              if (null === RI) return {
                label: II("studio:approvalUnderInvestigation"),
                value: null
              };
              const WI = RI.weightedReporters.toFixed(1),
                QI = RI.threshold.toFixed(1),
                eI = II("studio:approvalReportHoldLabel", {
                  hours: RI.windowHours
                });
              if (null === RI.heldUntil) return {
                label: eI,
                value: II("studio:approvalReportHoldValue", {
                  weightedReporters: WI,
                  threshold: QI
                })
              };
              const gI = "studio:approvalReportHoldValueHeld";
              return {
                label: eI,
                value: II(gI, {
                  weightedReporters: WI,
                  threshold: QI,
                  time: TI(gI, RI.heldUntil - Date.now())
                })
              }
            }
          }
        }
      }
    }

    function gI(II) {
      return null === II.manualOverride && II.rows.some((II => "reportHold" === II.kind && !II.passed))
    }
  },
  36677: (II, RI, sI) => {
    sI.d(RI, {
      b: () => TI
    });
    var WI = sI(73),
      QI = sI(5379);

    function TI() {
      const [II, RI] = (0, WI.useState)(!1);
      return (0, WI.useLayoutEffect)((() => {
        let II = !0;
        return (0, QI.d)().then((() => {
          II && RI(!0)
        })), () => {
          II = !1
        }
      }), []), II
    }
  },
  10952: (II, RI, sI) => {
    sI.d(RI, {
      e: () => XI,
      i: () => wI
    });
    var WI = sI(197),
      QI = sI(237),
      TI = sI(1326),
      eI = sI(1339),
      gI = sI(1498),
      MI = sI(2452),
      OI = sI(3737),
      lI = sI(1895),
      AI = sI(1703),
      cI = sI(1394),
      zI = sI(10959),
      JI = sI(1918),
      qI = sI(1954);

    function XI(II, RI) {
      const sI = !0 === RI.debugResult.gameRefused,
        TI = sI || RI.code === WI.k.REQUEST_TO_MATCHMAKING ? (0, zI.j)(RI.message) : null;
      if (null !== TI) return xI(II, II((0, zI.l)(TI)), II(zI.k[TI])), !0;
      if (sI) return async function(II) {
        const {
          gameNameWithVariation: RI,
          lobbyName: sI,
          shownLobbyName: WI
        } = MI.gameBridge.latest("connectedGame"), QI = "classic" === RI && (0, gI.F)(sI) ? WI : await (0, OI.d)(II, RI, sI);
        return "" !== QI ? II("general:cantJoinGame", {
          game: QI
        }) : II("general:cantJoinThisGame")
      }(II).then((sI => {
        xI(II, sI, RI.message)
      })), !0;
      const {
        joinFailure: eI
      } = RI.debugResult, lI = "refused" === (null === eI || void 0 === eI ? void 0 : eI.at) ? eI.code : null;
      return lI === QI.e.schematicNotPublished.code ? (async function(II, RI) {
        const sI = EI(),
          WI = await bI(sI);
        if (null === WI || WI.gamePublished || !await async function(II) {
            const RI = await cI.userContextManager.getCurrentUserContext();
            return !RI.playerHasRank("developer") || RI.getPlayerName() === II.owner.name
          }(WI)) return void xI(II, II("general:cantJoinThisGame"), RI);
        await kI(II, "rocket-launch", II("studio:gameNotPublishedTitle", {
          game: WI.name
        }), II("studio:publishInStudio"), sI)
      }(II, RI.message), !0) : (lI === QI.e.schematicBanned.code || lI === QI.e.customGameTakenDown.code) && (bI(EI()).then((RI => {
        wI(II, RI)
      })), !0)
    }

    function wI(II, RI) {
      !0 !== (null === RI || void 0 === RI ? void 0 : RI.takenDown) ? xI(II, II("general:cantJoinThisGame"), QI.e.customGameTakenDown.text) : kI(II, "lock", II("studio:gameTakenDownTitle", {
        game: RI.name
      }), II("studio:viewInStudio"), RI.schematicId)
    }

    function EI() {
      return (0, TI.o)(MI.gameBridge.latest("connectedGame").gameNameWithVariation)
    }
    async function kI(II, RI, sI, WI, QI) {
      !0 === await AI.NotificationProvider.showPromptPopup({
        icon: RI,
        title: sI,
        confirmText: WI,
        cancelText: II("general:cancel")
      }).getResult() && (0, JI.navigatePreserveSearch)((0, qI.t)((0, eI.d)(QI), "manage"))
    }
    async function bI(II) {
      try {
        return await lI.c.getGame(await cI.userContextManager.getCurrentUserContext(), II, !0)
      } catch (RI) {
        return (0, lI.d)(RI) || console.error(`Failed to get game ${II}`, RI), null
      }
    }

    function xI(II, RI, sI) {
      AI.NotificationProvider.showPromptPopup({
        icon: "lock",
        title: RI,
        subtitle: sI,
        confirmText: II("general:ok"),
        cancelText: ""
      })
    }
  },
  10983: (II, RI, sI) => {
    sI.d(RI, {
      c: () => eI
    });
    var WI = sI(1697),
      QI = sI(1498),
      TI = sI(744);

    function eI(II) {
      return II = function(II, RI) {
        var sI;
        const WI = new URLSearchParams(RI),
          QI = WI.get("lobby"),
          TI = WI.get("vm"),
          eI = null !== (sI = QI) && void 0 !== sI ? sI : II.lobbyName,
          gI = null !== TI && void 0 !== TI ? TI : II.directJoinVmUrl;
        if (eI === II.lobbyName && gI === II.directJoinVmUrl) return II;
        return {
          ...II,
          lobbyName: eI,
          directJoinVmUrl: gI
        }
      }(II, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ""), II = function(II) {
        if ((0, TI.L)(II.directJoinVmUrl)) return II;
        const RI = (0, QI.Y)(II.directJoinVmUrl);
        null === RI && (II.directJoinVmUrl = void 0);
        return II
      }(II = function(II) {
        if ((0, TI.L)(II.gameNameWithVariation)) return II;
        return II.gameNameWithVariation = (0, WI.k)(II.gameNameWithVariation), II
      }(II))
    }
  },
  10959: (II, RI, sI) => {
    sI.d(RI, {
      d: () => TI,
      g: () => eI,
      j: () => gI,
      k: () => OI,
      l: () => MI
    });
    var WI = sI(237),
      QI = sI(6128);

    function TI(II) {
      return eI(II) === WI.e.gameOrPluginOnPlayerAuthRejected.code
    }

    function eI(II) {
      return "object" === typeof II && null !== II ? II.code : void 0
    }

    function gI(II) {
      var RI;
      return null !== (RI = Object.keys(QI.b).find((RI => QI.b[RI] === II))) && void 0 !== RI ? RI : null
    }

    function MI(II) {
      return "notWhitelisted" === II ? "customLobby:cantJoinNotWhitelistedTitle" : "customLobby:cantJoinWorld"
    }
    const OI = {
      private: "customLobby:cantJoinPrivate",
      notWhitelisted: "customLobby:cantJoinNotWhitelisted",
      banned: "customLobby:cantJoinBanned",
      adminLocked: "customLobby:cantJoinAdminLocked"
    }
  },
  39339: (II, RI, sI) => {
    sI.d(RI, {
      b: () => QI,
      c: () => WI
    });
    const WI = "skyblockSkills",
      QI = "skills_test_gym"
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);