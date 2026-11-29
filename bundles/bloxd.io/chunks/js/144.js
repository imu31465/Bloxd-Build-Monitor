export const id = 144;
export const ids = [144, 715];
export const modules = {
  37760: (XX, RX, CX) => {
    CX.r(RX), CX.d(RX, {
      default: () => kR
    });
    var fX = CX(381),
      aX = CX(4750),
      nX = CX(4782),
      AX = CX(4780),
      oX = CX(4775),
      iX = CX(1275),
      LX = CX(34),
      cX = CX(1926),
      dX = CX(1517),
      hX = CX(1590),
      PX = CX(1189),
      GX = CX.n(PX),
      NX = CX(1860),
      eX = CX(58),
      bX = CX(82),
      QX = CX(3371),
      TX = CX(1466),
      uX = CX(1781),
      jX = CX(1213),
      SX = CX(4646),
      zX = CX(5248),
      WX = CX(3681),
      ZX = CX(2113),
      JX = CX(4745),
      pX = CX(1933),
      BX = CX(1649),
      VX = CX(3093),
      MX = CX(1479),
      UX = CX(3702),
      FX = CX(4226),
      xX = CX(1373);
    const yX = 15e3,
      kX = 2500;

    function mX(XX) {
      var RX;
      let {
        eventName: CX
      } = XX;
      const {
        t: fX
      } = (0, iX.E)(), aX = pX.h[CX], [nX, AX] = (0, eX.useState)((() => Date.now() >= aX.endsAt.getTime())), [oX, LX] = (0, eX.useState)("overall"), cX = function(XX, RX) {
        const {
          userContext: CX,
          isUserContextUpdating: fX
        } = (0, jX.e)(), aX = `${XX}:${RX}`, [nX, AX] = (0, eX.useState)({
          requestKey: aX,
          leaderboard: {
            status: "loading"
          }
        });
        return (0, eX.useEffect)((() => {
          if (fX) return;
          let nX, oX = !1;
          const iX = async () => {
            if ("visible" === document.visibilityState) try {
              const fX = await BX.b.getGameEventLeaderboard(CX, {
                event: XX,
                scope: RX
              });
              oX || AX({
                requestKey: aX,
                leaderboard: {
                  status: "loaded",
                  leaderboard: fX
                }
              })
            } catch {
              oX || AX((XX => XX.requestKey === aX && "loaded" === XX.leaderboard.status ? XX : {
                requestKey: aX,
                leaderboard: {
                  status: "unavailable"
                }
              }))
            }
            oX || (nX = setTimeout(iX, yX))
          };
          return iX(), () => {
            oX = !0, clearTimeout(nX)
          }
        }), [XX, RX, aX, CX, fX]), nX.requestKey === aX ? nX.leaderboard : {
          status: "loading"
        }
      }(CX, oX), dX = function(XX) {
        const RX = (0, eX.useRef)(null),
          CX = (0, eX.useRef)(0),
          fX = (0, eX.useRef)(),
          [aX, nX] = (0, eX.useState)({});
        return (0, eX.useEffect)((() => {
          const aX = null === XX || void 0 === XX ? void 0 : XX.entries;
          if (!aX) return;
          const AX = new Map(aX.map((XX => [XX.player.name, XX.value]))),
            oX = RX.current;
          if (RX.current = AX, null === oX) return;
          const iX = {};
          for (const [XX, RX] of AX) {
            const fX = oX.get(XX);
            void 0 !== fX && RX > fX && (iX[XX] = {
              amount: RX - fX,
              key: CX.current++
            })
          }
          0 !== Object.keys(iX).length && (nX(iX), clearTimeout(fX.current), fX.current = setTimeout((() => {
            nX({})
          }), kX))
        }), [XX]), (0, eX.useEffect)((() => () => {
          clearTimeout(fX.current)
        }), []), aX
      }("loaded" === cX.status ? cX.leaderboard : null), hX = function(XX) {
        const [RX, CX] = (0, eX.useState)(null), fX = "loaded" === XX.status ? XX.leaderboard.goalProgress : void 0;
        return (0, eX.useEffect)((() => {
          fX && CX(fX)
        }), [fX]), RX
      }(cX), PX = VX.e[`profileEffect_${aX.prizePack}`];
      if (nX) return null;
      const NX = "loaded" === cX.status ? cX.leaderboard : null,
        bX = null !== (RX = null === NX || void 0 === NX ? void 0 : NX.entries) && void 0 !== RX ? RX : null,
        QX = null !== NX && void 0 !== NX && NX.own && null !== bX && !bX.some((XX => XX.isOwn)) ? NX.own : null;
      return (0, xX.jsx)("section", {
        className: "GameEventPanel AnimFadeIn",
        children: (0, xX.jsxs)("div", {
          className: "GameEventPanelCard",
          children: [(0, xX.jsxs)("div", {
            className: "GameEventPanelInfo",
            children: [(0, xX.jsxs)("div", {
              className: "GameEventPanelStatus",
              children: [(0, xX.jsxs)("span", {
                className: "GameEventPanelLive",
                children: [(0, xX.jsx)("span", {
                  className: "GameEventPanelLiveDot"
                }), fX("gameEvents:live")]
              }), (0, xX.jsxs)("span", {
                className: "GameEventPanelEndsIn",
                children: [fX("gameEvents:endsIn"), (0, xX.jsx)(WX.c, {
                  toTime: aX.endsAt,
                  onReachEndOfCountdown: () => {
                    AX(!0)
                  }
                })]
              })]
            }), (0, xX.jsx)("h2", {
              className: "GameEventPanelTitle",
              children: fX(aX.titleKey)
            }), (0, xX.jsxs)("div", {
              className: "GameEventPanelPrize",
              children: [(0, xX.jsxs)("div", {
                className: "GameEventPanelPrizeSummary",
                children: [PX && (0, xX.jsx)("div", {
                  className: "GameEventPanelPrizePreview",
                  children: (0, xX.jsx)(PX, {})
                }), (0, xX.jsxs)("div", {
                  className: "GameEventPanelPrizeText",
                  children: [(0, xX.jsx)("div", {
                    className: "GameEventPanelPrizeLabel",
                    children: fX("gameEvents:prize")
                  }), (0, xX.jsx)("div", {
                    className: "GameEventPanelPrizeName",
                    children: fX(aX.prizeNameKey)
                  })]
                })]
              }), (0, xX.jsx)(vX, {
                event: aX,
                progress: hX
              })]
            })]
          }), (0, xX.jsxs)("div", {
            className: "GameEventPanelLeaderboard",
            children: [(0, xX.jsxs)("div", {
              className: "GameEventPanelLeaderboardHeader",
              children: [(0, xX.jsx)("h3", {
                className: "GameEventPanelLeaderboardTitle",
                children: fX(aX.leaderboard.titleKey)
              }), (0, xX.jsx)(FX.c, {
                ariaLabel: fX("gameEvents:leaderboardScope"),
                options: pX.e.map((XX => ({
                  value: XX,
                  label: fX(`gameEvents:${XX}Scope`)
                }))),
                value: oX,
                onChange: LX
              })]
            }), "loading" === cX.status && (0, xX.jsx)("div", {
              className: "GameEventPanelLeaderboardLoader AnimFadeIn",
              children: (0, xX.jsx)(MX.c, {})
            }), ("unavailable" === cX.status || "loaded" === cX.status && null === bX) && (0, xX.jsx)("div", {
              className: "GameEventPanelLeaderboardMessage",
              children: fX("gameEvents:leaderboardUnavailable")
            }), null !== bX && 0 === bX.length && (0, xX.jsx)("div", {
              className: "GameEventPanelLeaderboardMessage",
              children: fX("friends" === oX ? "gameEvents:friendsLeaderboardEmpty" : "gameEvents:leaderboardEmpty")
            }), null !== bX && bX.length > 0 && (0, xX.jsx)("ol", {
              className: "GameEventPanelRows",
              children: bX.map((XX => {
                const RX = dX[XX.player.name];
                return (0, xX.jsxs)("li", {
                  className: GX()("GameEventPanelRow", {
                    GameEventPanelRowOwn: XX.isOwn,
                    GameEventPanelRowTop: XX.rank <= 3
                  }),
                  children: [(0, xX.jsxs)("span", {
                    className: "GameEventPanelRank",
                    children: ["#", XX.rank]
                  }), (0, xX.jsx)("div", {
                    className: "GameEventPanelPlayer",
                    children: (0, xX.jsx)(UX.h, {
                      playerSocialPreview: {
                        ...XX.player,
                        location: {
                          status: "offline"
                        }
                      },
                      showLocation: !1
                    })
                  }), void 0 !== RX && (0, xX.jsxs)("span", {
                    className: "GameEventPanelGain",
                    children: ["+", RX.amount.toLocaleString()]
                  }, RX.key), (0, xX.jsx)("span", {
                    className: "GameEventPanelScore",
                    children: XX.value.toLocaleString()
                  })]
                }, XX.player.name)
              }))
            }), QX && (0, xX.jsxs)("div", {
              className: "GameEventPanelRow GameEventPanelRowOwn GameEventPanelOwnRow",
              children: [(0, xX.jsxs)("span", {
                className: "GameEventPanelRank",
                children: ["#", QX.rank.toLocaleString()]
              }), (0, xX.jsx)("span", {
                className: "GameEventPanelPlayer",
                children: fX("gameEvents:yourPlace")
              }), (0, xX.jsx)("span", {
                className: "GameEventPanelScore",
                children: QX.value.toLocaleString()
              })]
            })]
          })]
        })
      })
    }

    function vX(XX) {
      let {
        event: RX,
        progress: CX
      } = XX;
      const {
        t: fX
      } = (0, iX.E)(), aX = null !== CX && RX.prizeGoals.some(((XX, RX) => CX[RX] >= XX.target));
      return (0, xX.jsxs)("div", {
        className: "GameEventPanelGoals",
        children: [(0, xX.jsx)("div", {
          className: "GameEventPanelGoalsHeading",
          children: fX(aX ? "gameEvents:prizeEarned" : "gameEvents:goalsHeading")
        }), (0, xX.jsx)("div", {
          className: "GameEventPanelGoalRow",
          children: RX.prizeGoals.map(((XX, RX) => {
            const aX = null === CX ? null : Math.min(CX[RX], XX.target);
            return (0, xX.jsxs)(eX.Fragment, {
              children: [RX > 0 && (0, xX.jsx)("div", {
                className: "GameEventPanelGoalsOr",
                children: fX("gameEvents:goalsOr")
              }), (0, xX.jsxs)("div", {
                className: GX()("GameEventPanelGoal", {
                  GameEventPanelGoalDone: aX === XX.target
                }),
                children: [(0, xX.jsx)("span", {
                  className: "GameEventPanelGoalLabel",
                  children: fX(XX.labelKey)
                }), (0, xX.jsxs)("div", {
                  className: "GameEventPanelGoalBar",
                  children: [(0, xX.jsx)("div", {
                    className: "GameEventPanelGoalBarFill",
                    style: {
                      width: (null !== aX && void 0 !== aX ? aX : 0) / XX.target * 100 + "%"
                    }
                  }), null !== aX && (0, xX.jsxs)("span", {
                    className: "GameEventPanelGoalCount",
                    children: [aX.toLocaleString(), " / ", XX.target.toLocaleString()]
                  })]
                })]
              })]
            }, XX.board)
          }))
        })]
      })
    }
    var KX = CX(1699),
      qX = CX(1762),
      lX = CX(1174),
      YX = CX(831),
      DX = CX(4726);

    function IX(XX) {
      let {
        gameNameWithVariation: RX
      } = XX;
      const CX = (0, KX.H)(RX),
        [fX, aX] = (0, eX.useState)(null);
      if ((0, eX.useEffect)((() => {
          if (!CX) return;
          let XX = !0;
          return (0, qX.h)(CX).then((RX => {
            XX && aX(RX)
          })).catch((XX => {
            console.error(`Failed to load the page copy for ${CX.name}`, XX)
          })), () => {
            XX = !1
          }
        }), [CX]), !CX || !fX || fX.name !== CX.name) return null;
      const nX = (0, qX.g)(fX),
        AX = new Set((0, lX.b)((0, YX.l)()).map((XX => (0, KX.y)(XX)))),
        oX = fX.similarGames.filter((XX => AX.has((0, KX.y)(XX))));
      return (0, xX.jsx)("div", {
        className: "GamePageContent",
        children: (0, xX.jsxs)("div", {
          className: "GamePageContentColumns",
          children: [(0, xX.jsxs)("section", {
            className: "GamePageContentSection",
            children: [(0, xX.jsx)("h2", {
              children: nX.whatIs
            }), fX.whatIs.map((XX => (0, xX.jsx)("p", {
              children: XX
            }, XX)))]
          }), (0, xX.jsxs)("section", {
            className: "GamePageContentSection",
            children: [(0, xX.jsx)("h2", {
              children: nX.howToPlay
            }), fX.howToPlay.map((XX => (0, xX.jsx)("p", {
              children: XX
            }, XX)))]
          }), (0, xX.jsxs)("section", {
            className: "GamePageContentSection",
            children: [(0, xX.jsx)("h2", {
              children: nX.features
            }), (0, xX.jsx)("ul", {
              children: fX.features.map((XX => (0, xX.jsx)("li", {
                children: XX
              }, XX)))
            })]
          }), (0, xX.jsxs)("aside", {
            className: "GamePageContentSection",
            children: [(0, xX.jsx)("h2", {
              children: nX.tips
            }), (0, xX.jsx)("ul", {
              children: fX.tips.map((XX => (0, xX.jsx)("li", {
                children: XX
              }, XX)))
            })]
          }), (0, xX.jsxs)("section", {
            className: "GamePageContentSection GamePageContentFaq",
            children: [(0, xX.jsx)("h2", {
              children: nX.faq
            }), fX.faq.map((XX => {
              let {
                question: RX,
                answer: CX
              } = XX;
              return (0, xX.jsxs)("div", {
                className: "GamePageContentFaqItem",
                children: [(0, xX.jsx)("h3", {
                  children: RX
                }), (0, xX.jsx)("p", {
                  children: CX
                })]
              }, RX)
            }))]
          }), oX.length > 0 && (0, xX.jsxs)("nav", {
            className: "GamePageContentSection GamePageContentSimilarGamesSection",
            children: [(0, xX.jsx)("h2", {
              children: nX.similarGames
            }), (0, xX.jsx)("ul", {
              className: "GamePageContentSimilarGames",
              children: oX.map((XX => (0, xX.jsx)("li", {
                children: (0, xX.jsx)(DX.f, {
                  source: {
                    type: "game",
                    gameNameWithVariation: XX
                  },
                  entrySource: "other",
                  gameWidth: "100%",
                  useLongRatio: !0
                })
              }, XX)))
            })]
          })]
        })
      })
    }
    var wX = CX(1482),
      HX = CX(104),
      sX = CX(1216),
      OX = CX(35550),
      gX = CX(1820),
      EX = CX(1676),
      tX = CX(1665),
      rX = CX(1775),
      XR = CX(1598),
      RR = CX(1503),
      CR = CX(37762),
      fR = CX(1323),
      aR = CX(1157),
      nR = CX(395),
      AR = CX(1168),
      oR = CX(1693),
      iR = CX(10160),
      LR = CX(23),
      cR = CX(3598),
      dR = CX(879),
      hR = CX(1314),
      PR = CX(7437),
      GR = CX(4731);

    function NR(XX) {
      let {
        preview: RX,
        isBroken: CX
      } = XX;
      const fX = null === RX ? null : (0, nX.f)(RX, "small"),
        AX = (0, aX.f)(null !== fX && void 0 !== fX ? fX : nX.q);
      return null === RX ? (0, xX.jsx)("div", {
        className: GX()("FeaturedGamesPopupSlotThumbnail FeaturedGamesPopupSlotThumbnailEmpty", {
          FeaturedGamesPopupSlotThumbnailBroken: CX
        }),
        children: (0, xX.jsx)(wX.c, {
          name: CX ? "triangle-exclamation" : "star"
        })
      }) : (0, xX.jsx)("div", {
        className: GX()("FeaturedGamesPopupSlotThumbnail", oX.j),
        style: (0, oX.h)(AX),
        role: "img",
        "aria-label": RX.name,
        children: (0, xX.jsx)(oX.e, {
          image: AX
        })
      })
    }

    function eR(XX) {
      let {
        schematicId: RX,
        gameName: CX
      } = XX;
      const {
        userContext: aX
      } = (0, jX.e)(), nX = (0, GR.b)(), [AX, oX] = (0, eX.useState)(null), [iX, LX] = (0, eX.useState)(null), [cX, dX] = (0, eX.useState)(!1), PX = (0, eX.useCallback)((() => {
        LX(null), BX.b.getFeaturedGames(aX).then((XX => {
          nX.current && oX(XX.slots)
        })).catch((XX => {
          console.error("Failed to get featured games", XX), nX.current && LX("Failed to load featured games")
        }))
      }), [aX, nX]);
      (0, eX.useEffect)((() => {
        PX()
      }), [PX]);
      const GX = (XX, RX) => {
        cX || (dX(!0), BX.b.setFeaturedGame(aX, XX, RX).then((() => {
          nX.current && PX()
        })).catch((XX => {
          console.error("Failed to set featured game", XX), nX.current && LX("Failed to update the featured slot")
        })).finally((() => {
          nX.current && dX(!1)
        })))
      };
      return (0, xX.jsxs)("div", {
        className: "FeaturedGamesPopupBody",
        children: [(0, xX.jsx)("h1", {
          className: "FeaturedGamesPopupTitle",
          children: "Featured Games"
        }), !AX && !iX && (0, xX.jsx)("div", {
          className: "FeaturedGamesPopupLoader",
          children: (0, xX.jsx)(MX.c, {})
        }), iX && (0, xX.jsx)("div", {
          className: "FeaturedGamesPopupError",
          children: iX
        }), AX && (0, xX.jsxs)(xX.Fragment, {
          children: [(0, xX.jsx)("div", {
            className: "FeaturedGamesPopupSlots",
            children: AX.map((XX => {
              const CX = XX.schematicId === RX,
                aX = null === XX.schematicId,
                {
                  categoryGroup: nX
                } = fX.K[XX.slotId];
              return (0, xX.jsxs)("div", {
                className: "FeaturedGamesPopupSlot",
                children: [(0, xX.jsx)(NR, {
                  preview: XX.preview,
                  isBroken: !aX
                }), (0, xX.jsxs)("div", {
                  className: "FeaturedGamesPopupSlotText",
                  children: [(0, xX.jsxs)("div", {
                    className: "FeaturedGamesPopupSlotLabel",
                    children: [(0, fX.pb)(nX), " \xb7 position", " ", (0, fX.M)(XX.slotId, fX.Ub) + 1, " of", " ", (0, fX.Qb)(nX, fX.Ub)]
                  }), aX && (0, xX.jsx)("div", {
                    className: "FeaturedGamesPopupSlotEmpty",
                    children: "Empty"
                  }), !aX && null !== XX.preview && (0, xX.jsx)("div", {
                    className: "FeaturedGamesPopupSlotGame",
                    children: XX.preview.name
                  }), !aX && null === XX.preview && (0, xX.jsxs)("div", {
                    className: "FeaturedGamesPopupSlotMissing",
                    children: [(0, xX.jsx)(wX.c, {
                      name: "triangle-exclamation"
                    }), " Pinned game is no longer published"]
                  })]
                }), (0, xX.jsxs)("div", {
                  className: "FeaturedGamesPopupSlotActions",
                  children: [aX && (0, xX.jsxs)(hX.r, {
                    className: "FeaturedGamesPopupSlotButton",
                    onClick: () => {
                      GX(XX.slotId, RX)
                    },
                    disabled: cX,
                    children: [(0, xX.jsx)(wX.c, {
                      name: "star"
                    }), " Feature here"]
                  }), !aX && !CX && (0, xX.jsxs)(hX.R, {
                    className: "FeaturedGamesPopupSlotButton",
                    onClick: () => {
                      GX(XX.slotId, RX)
                    },
                    disabled: cX,
                    children: [(0, xX.jsx)(wX.c, {
                      name: "star"
                    }), " Replace"]
                  }), !aX && (0, xX.jsxs)(hX.I, {
                    className: "FeaturedGamesPopupSlotButton",
                    onClick: () => {
                      GX(XX.slotId, null)
                    },
                    disabled: cX,
                    children: [(0, xX.jsx)(wX.c, {
                      name: "xmark"
                    }), " Clear"]
                  })]
                })]
              }, XX.slotId)
            }))
          }), (0, xX.jsx)("p", {
            className: "FeaturedGamesPopupHint",
            children: "A game leaves its slot once it ranks higher on its own."
          })]
        })]
      })
    }
    var bR = CX(5408),
      QR = CX(5285),
      TR = CX(4674);
    const uR = 8,
      jR = 12;

    function SR(XX) {
      let {
        customLobbies: RX,
        favouriteLobbies: CX,
        toggleLikeLobby: fX,
        showReport: aX
      } = XX;
      const [nX, AX] = (0, eX.useState)(uR);
      return (0, eX.useEffect)((() => {
        if (nX >= RX.length) return;
        let XX = !0;
        return (0, TR.d)().then((() => {
          XX && AX(nX + jR)
        })), () => {
          XX = !1
        }
      }), [nX, RX.length]), (0, xX.jsx)(xX.Fragment, {
        children: RX.slice(0, nX).map((XX => (0, xX.jsx)(QR.f, {
          customLobby: XX,
          favouriteLobbies: CX,
          toggleLikeLobby: fX,
          showReport: aX
        }, XX.name)))
      })
    }
    var zR = CX(5290),
      WR = CX(5306),
      ZR = CX(5260),
      JR = CX(4806),
      pR = CX(5367),
      BR = CX(10142),
      VR = CX(225);
    const MR = {
      skyblock: [CX(37787).b]
    };
    var UR = CX(685);
    const FR = {
      listedVariations: null,
      backgroundImage: nX.q,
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

    function xR(XX, RX) {
      const CX = dR.g[XX.schematicId];
      return {
        listedVariations: [],
        backgroundImage: (0, nX.f)(XX, "large"),
        badges: [],
        category: XX.gameCategory,
        title: void 0 !== (null === CX || void 0 === CX ? void 0 : CX.title) ? RX(CX.title) : XX.name,
        variationTitle: null,
        description: void 0 !== (null === CX || void 0 === CX ? void 0 : CX.description) ? RX(CX.description) : XX.description,
        ownerSocialPreviewWithoutLocation: "owner" in XX ? XX.owner : null,
        ccu: XX.ccu,
        favourites: XX.favourites,
        isFavourite: null,
        useRejoinLastLobbyButton: "persistWorld" in XX ? XX.persistWorld : null,
        showWorldsInsteadOfCustomLobbies: !1,
        canCreateCustomLobbies: !0,
        countdownInformation: null
      }
    }

    function yR(XX) {
      var RX, CX, fX;
      return null !== (RX = null !== (CX = (0, VR.n)() ? function(XX) {
        for (const [RX, CX] of Object.entries(MR)) {
          const fX = [RX, ...CX.map((XX => (0, nR.ic)(RX, XX)))];
          if (fX.includes(XX)) return fX
        }
        return null
      }(XX) : null) && void 0 !== CX ? CX : null === (fX = dR.c[XX]) || void 0 === fX ? void 0 : fX.listedVariations) && void 0 !== RX ? RX : null
    }

    function kR() {
      const {
        gameNameWithVariation: XX
      } = (0, EX.x)();
      if ((0, eX.useEffect)(JR.p, []), XX && (0, fR.v)(XX)) return (0, xX.jsx)(mR, {
        urlId: XX
      }, XX);
      const RX = XX && (0, aR.j)(XX) ? XX : "firstParty";
      return (0, xX.jsx)(KR, {}, RX)
    }

    function mR(XX) {
      let {
        urlId: RX
      } = XX;
      const {
        t: CX
      } = (0, iX.E)(), {
        userContext: fX,
        isUserContextUpdating: aX
      } = (0, jX.e)(), nX = (0, eX.useMemo)((() => (0, gX.i)(RX)), [RX]);
      (0, eX.useMemo)((() => {
        if (null === nX) return;
        const XX = sX.userContextManager.peekCurrentUserContext();
        (null !== XX ? BX.b.getGame(XX, nX.schematicId) : sX.userContextManager.getCurrentUserContext().then((XX => BX.b.getGame(XX, nX.schematicId)))).catch((XX => {
          null === (0, BX.d)(XX) && console.error(`Failed to get the custom game ${nX.schematicId}`, XX), (0, gX.f)(RX)
        }))
      }), [nX, RX]);
      const [AX, oX] = (0, eX.useState)(null), LX = (0, OX.b)();
      (0, eX.useEffect)((() => {
        if (null !== nX || aX) return;
        let XX = !0;
        return BX.b.getGameByUrlId(fX, RX).then((fX => {
          XX && (fX.takenDown ? vR(CX, fX) : oX({
            urlId: RX,
            game: fX
          }))
        })).catch((fX => {
          const aX = null !== (0, BX.d)(fX);
          aX || console.error(`Failed to find the custom game with urlId ${RX}`, fX), XX && (aX ? vR(CX, null) : (0, tX.navigateToHomePage)())
        })), () => {
          XX = !1
        }
      }), [RX, nX, aX, fX, CX]);
      const cX = null !== nX && void 0 !== nX ? nX : (null === AX || void 0 === AX ? void 0 : AX.urlId) === RX ? AX.game : null;
      return null === cX ? (0, xX.jsx)(MX.c, {}) : LX ? (0, xX.jsx)(KR, {
        gameNameWithVariation: (0, aR.u)(cX.schematicId),
        knownCustomGame: cX
      }, cX.schematicId) : null
    }

    function vR(XX, RX) {
      (0, tX.navigateToHomePage)(), (0, BR.d)(XX, RX)
    }

    function KR(XX) {
      var RX, CX, AX, PX, pX, VX, MX, FX;
      let {
        gameNameWithVariation: yX,
        knownCustomGame: kX = null
      } = XX;
      const {
        t: vX
      } = (0, iX.E)();
      (0, cR.k)();
      const qX = (0, cR.m)(),
        {
          userContext: lX,
          isUserContextUpdating: YX
        } = (0, jX.e)(),
        DX = (0, ZR.i)(),
        sX = (0, tX.useNavigatePreserveSearch)(),
        OX = (0, EX.x)(),
        gX = (0, eX.useMemo)((() => yX ? {
          gameNameWithVariation: yX
        } : OX), [yX, OX]),
        XR = (0, iR.d)(gX),
        fR = (0, eX.useMemo)((() => {
          const XX = function(XX) {
            var RX, CX;
            const fX = yR(XX);
            if (!fX || 0 === fX.length || fX.includes(XX)) return XX;
            const aX = LX.k.getItem((0, QX.h)(XX));
            if (aX && fX.includes(aX)) return aX;
            return null !== (RX = null === (CX = dR.c[XX]) || void 0 === CX ? void 0 : CX.defaultListedVariation) && void 0 !== RX ? RX : fX[0]
          }(XR.gameNameWithVariation);
          return XX === XR.gameNameWithVariation ? XR : {
            ...XR,
            gameNameWithVariation: XX
          }
        }), [XR]);
      (0, eX.useEffect)((() => {
        const XX = XR.gameNameWithVariation;
        fR.gameNameWithVariation !== XX && XX !== (0, nR.jc)(XX) && sX((0, KX.B)(fR.gameNameWithVariation), {
          replace: !0
        })
      }), [fR.gameNameWithVariation, XR.gameNameWithVariation, sX]);
      const [GR, NR] = (0, eX.useState)(""), TR = eX.useRef(null), [uR, jR] = (0, eX.useState)(), JR = (0, aR.j)(fR.gameNameWithVariation), BR = (0, eX.useMemo)((() => JR ? null : function(XX, RX, CX) {
        var fX, aX;
        const AX = dR.c[XX];
        return (0, UR.E)(AX) ? null : {
          listedVariations: yR(XX),
          backgroundImage: (0, nX.l)(XX, (0, nX.b)(AX)),
          badges: (0, cX.filterBadges)(AX.badges),
          category: AX.type,
          title: CX(AX.title),
          variationTitle: AX.variationTitle ? CX(AX.variationTitle) : null,
          description: CX(AX.description),
          ownerSocialPreviewWithoutLocation: null,
          ccu: null !== RX ? null !== (fX = RX[XX]) && void 0 !== fX ? fX : 0 : null,
          favourites: null,
          isFavourite: null,
          useRejoinLastLobbyButton: AX.useRejoinLastLobbyButton,
          showWorldsInsteadOfCustomLobbies: AX.showWorldsInsteadOfCustomLobbies,
          canCreateCustomLobbies: null === (aX = AX.canCreateCustomLobbies) || void 0 === aX || aX,
          countdownInformation: (0, QX.g)(XX)
        }
      }(fR.gameNameWithVariation, qX, vX)), [JR, fR.gameNameWithVariation, qX, vX]), [VR, MR] = (0, eX.useState)(!1), [kR, mR] = (0, eX.useState)(null), [KR, lR] = (0, eX.useState)((() => kX ? xR(kX, vX) : FR)), YR = null !== BR && void 0 !== BR ? BR : KR, [DR] = (0, eX.useState)(YR === FR), IR = (0, aX.f)(YR.backgroundImage, {
        keepPrevious: !0,
        decode: !0
      }), {
        recentlyPlayedPublicLobbies: wR,
        recentlyPlayedCustomLobbies: HR
      } = (0, eX.useMemo)((() => function(XX, RX, CX, fX) {
        var aX;
        const nX = XX => {
            const CX = (0, aR.o)(XX),
              fX = RX.find((RX => "custom" === RX.type ? RX.schematicId === CX : RX.gameNameWithVariation === XX));
            return fX ? [...fX.recentLobbies] : []
          },
          AX = (0, cX.getRecentGameNameWithVariationLobbiesKey)(XX),
          oX = null !== (aX = LX.k.getItem(AX)) && void 0 !== aX ? aX : [],
          iX = [...nX(XX), ...oX],
          dX = [];
        for (const LX of iX)(0, hR.E)(LX) && !dX.includes(LX) && dX.push(LX);
        let hX = iX;
        if (CX) {
          const XX = nX("classic_worlds"),
            RX = iX.filter((RX => !XX.includes(RX)));
          hX = [...XX, ...RX]
        }
        const PX = [],
          GX = !1 === fX ? [] : hX;
        for (const LX of GX)(0, hR.E)(LX) || PX.includes(LX) || PX.push(LX);
        return {
          recentlyPlayedPublicLobbies: dX,
          recentlyPlayedCustomLobbies: PX
        }
      }(fR.gameNameWithVariation, DX, YR.showWorldsInsteadOfCustomLobbies, YR.canCreateCustomLobbies)), [fR.gameNameWithVariation, DX, YR.showWorldsInsteadOfCustomLobbies, YR.canCreateCustomLobbies]), [sR, OR] = (0, eX.useState)(!0), [gR, ER] = (0, eX.useState)([]), [tR, rR] = (0, eX.useState)(null), [XC, RC] = (0, eX.useState)("explore"), CC = (0, eX.useRef)(!1), fC = (0, eX.useCallback)((XX => {
        (0, bX.unstable_batchedUpdates)((() => {
          jR(XX), lR((RX => ({
            ...xR(XX, vX),
            isFavourite: RX.isFavourite
          })))
        }))
      }), [vX]);
      (0, eX.useEffect)((() => {
        null === LR.d.get("gameEntrySource") && (0, LR.k)("gameInformationPageDirect")
      }), []);
      const aC = (0, eX.useRef)(null);
      (0, eX.useEffect)((() => {
        const XX = XX => {
            aC.current = XX.target instanceof Element ? XX.target.closest("a, button") : null
          },
          RX = XX => {
            "Tab" === XX.key && (aC.current = null)
          };
        return document.addEventListener("pointerdown", XX, !0), document.addEventListener("keydown", RX, !0), () => {
          document.removeEventListener("pointerdown", XX, !0), document.removeEventListener("keydown", RX, !0)
        }
      }), []), (0, SX.e)("Enter", (XX => {
        const RX = XX.target instanceof Element ? XX.target : null;
        if (XX.defaultPrevented || null !== RX && void 0 !== RX && RX.closest("input, textarea, select")) return;
        const CX = null === RX || void 0 === RX ? void 0 : RX.closest("a, button");
        CX && CX !== aC.current || (XX.preventDefault(), PC())
      })), (0, zX.b)(tX.navigateToHomePage);
      const nC = wR.length > 0 || HR.length > 0,
        AC = !YR.useRejoinLastLobbyButton || 0 === wR.length,
        oC = JR && null === YR.ownerSocialPreviewWithoutLocation,
        iC = lX.getPlayerName() === (null === uR || void 0 === uR || null === (RX = uR.owner) || void 0 === RX ? void 0 : RX.name),
        LC = null !== (CX = null === (AX = YR.badges.find((XX => "event" === XX.type))) || void 0 === AX ? void 0 : AX.event) && void 0 !== CX ? CX : null,
        cC = AC ? hX.n : hX.d,
        dC = (0, xX.jsx)(dX.e, {
          tooltipInner: (0, xX.jsx)("div", {
            children: vX("homePage:quickPlayInfo")
          }),
          hoverOnly: !0,
          children: (0, xX.jsx)(cC, {
            className: "GameInformationButton",
            padDefaultFocus: AC,
            showPress: !0,
            onClick: () => {
              PC()
            },
            children: (0, xX.jsxs)("div", {
              className: "GameInformationButtonInner",
              children: [AC && (0, xX.jsxs)(xX.Fragment, {
                children: [(0, xX.jsx)(wX.c, {
                  name: "play"
                }), " "]
              }), vX("homePage:quickPlay")]
            })
          })
        });
      (0, eX.useEffect)((() => {
        if (!JR || YX) return;
        let XX = !0;
        const RX = (0, aR.o)(fR.gameNameWithVariation);
        return BX.b.getGame(lX, RX).then((RX => {
          XX && (RX.takenDown ? mR({
            ownGame: RX
          }) : fC(RX))
        })).catch((RX => {
          const CX = null !== (0, BX.d)(RX);
          CX || console.error("Failed to get Custom Game information", RX), XX && (CX ? mR({
            ownGame: null
          }) : (0, tX.navigateToHomePage)())
        })), BX.b.getFavouriteGames(lX).then((CX => {
          XX && lR((XX => ({
            ...XX,
            isFavourite: CX.includes(RX)
          })))
        })).catch((RX => {
          console.error("Failed to get favourite games", RX), XX && MR(!0)
        })), () => {
          XX = !1
        }
      }), [JR, YX, fR.gameNameWithVariation, fC, lX]), (0, eX.useEffect)((() => {
        null !== kR && vR(vX, kR.ownGame)
      }), [kR, vX]);
      const hC = !JR && null === BR;

      function PC(XX) {
        (0, pR.e)(), sX((0, TX.b)(fR.gameNameWithVariation, XX))
      }(0, eX.useEffect)((() => {
        hC && (0, tX.navigateToHomePage)()
      }), [hC]), (0, eX.useEffect)((() => {
        if (!1 === YR.canCreateCustomLobbies) return;
        let XX = !0;
        return null !== YR.showWorldsInsteadOfCustomLobbies && !1 === YX && (OR(!0), BX.b.getFavouriteLobbies(lX).then((XX => {
          rR(XX)
        })), BX.b.getOpenCustomLobbies(lX, {
          gameNameWithVariation: YR.showWorldsInsteadOfCustomLobbies ? "classic" : fR.gameNameWithVariation,
          onlyOwnedLobbies: "owned" === XC,
          onlyFavouriteLobbies: "favourite" === XC
        }).then((RX => {
          XX && (0, bX.unstable_batchedUpdates)((() => {
            ER(RX), OR(!1)
          }))
        })).catch((RX => {
          console.error("Failed to get open custom lobbies", RX), XX && OR(!1)
        }))), () => {
          XX = !1
        }
      }), [YX, fR, XC, YR.showWorldsInsteadOfCustomLobbies, YR.canCreateCustomLobbies, lX]);
      const GC = (0, eX.useCallback)((async XX => {
          try {
            if (!tR) return;
            tR.includes(XX) ? (BX.b.unfavouriteLobby(lX, XX), rR(tR.filter((RX => RX !== XX)))) : (BX.b.favouriteLobby(lX, XX).catch((XX => {
              console.error("Failed to favourite lobby", XX)
            })), rR([...tR, XX]))
          } catch (RX) {
            console.error("Failed to like lobby", RX)
          }
        }), [lX, tR]),
        NC = (null === uR || void 0 === uR ? void 0 : uR.schematicId) === (0, aR.o)(XR.gameNameWithVariation) ? uR : null,
        eC = NC && (0, KX.L)(XR.gameNameWithVariation, (XX => vX(XX)), NC);
      (0, rX.h)(NC && (0, KX.B)(XR.gameNameWithVariation, NC));
      const bC = HX.featureFlags.canUseCustomLobbies && !0 === YR.canCreateCustomLobbies,
        QC = (0, xX.jsx)("div", {
          className: "GameInformationPageContentAnchor",
          children: (0, xX.jsx)(IX, {
            gameNameWithVariation: fR.gameNameWithVariation
          })
        });
      return (0, xX.jsx)(xX.Fragment, {
        children: (0, xX.jsxs)("article", {
          className: GX()("GameInformation", {
            GameInformationFadeIn: DR,
            GameInformationReleaseCountdown: "releaseCountdown" === (null === (PX = YR.countdownInformation) || void 0 === PX ? void 0 : PX.type)
          }),
          children: [eC && (0, xX.jsx)(uX.d, {
            meta: eC
          }), (0, xX.jsxs)("div", {
            className: "GameInformationInner",
            children: [(0, xX.jsxs)("div", {
              className: "GameInformationTop",
              children: [(0, xX.jsxs)("div", {
                className: "GameInformationTopBackgroundContainer",
                children: [(0, xX.jsx)("div", {
                  className: "GameInformationTopBackgroundColor"
                }), (0, xX.jsx)("div", {
                  className: GX()("GameInformationTopBackgroundImage", oX.j),
                  style: (0, oX.h)(IR),
                  children: (0, xX.jsx)(oX.e, {
                    image: IR
                  })
                })]
              }), (0, xX.jsxs)("div", {
                className: "GameInformationTopLeft",
                children: [(0, xX.jsx)(bR.c, {}), (0, xX.jsxs)("div", {
                  className: "GameInformationTopLeftBody",
                  children: [(0, xX.jsxs)("div", {
                    className: "GameInformationHeader",
                    children: [(0, xX.jsxs)("div", {
                      className: GX()("GameInformationHeaderTagList", {
                        GameInformationHeaderTagListPending: oC
                      }),
                      children: [YR.badges.map((XX => (0, xX.jsx)("div", {
                        className: `GameInformationHeaderTag AnimFadeInScaleUp ${XX.type}`,
                        children: (0, xX.jsx)(JX.b, {
                          badge: XX
                        })
                      }, XX.type))), JR && (0, xX.jsx)("div", {
                        className: "GameInformationHeaderTag playerCrafted AnimFadeInScaleUp",
                        children: (0, xX.jsx)(ZX.e, {
                          text: (0, fX.fb)({
                            type: "playerCrafted"
                          })
                        })
                      }), YR.category && (0, xX.jsx)("div", {
                        className: "GameInformationHeaderTag CustomGameCategory AnimFadeInScaleUp",
                        children: (0, xX.jsx)(ZX.e, {
                          text: [{
                            str: (0, fX.ib)(YR.category).toUpperCase()
                          }]
                        })
                      }), null !== YR.ccu && (0, xX.jsxs)("div", {
                        className: "CustomGameChip CustomGameChipCcu AnimFadeIn",
                        children: [(0, xX.jsx)(wX.c, {
                          name: "user"
                        }), (0, hR.H)(YR.ccu), " online"]
                      }), null !== YR.ownerSocialPreviewWithoutLocation && (0, xX.jsxs)("div", {
                        className: "CustomGameChip CustomGameChipOwner AnimFadeIn",
                        children: [(0, xX.jsx)("span", {
                          children: "Made by"
                        }), (0, xX.jsx)(UX.h, {
                          playerSocialPreview: {
                            ...YR.ownerSocialPreviewWithoutLocation,
                            location: {
                              status: "offline"
                            }
                          },
                          showLocation: !1,
                          linkToProfile: !0
                        })]
                      }), oC && (0, xX.jsxs)("div", {
                        className: "CustomGameChip CustomGameChipOwner",
                        children: [(0, xX.jsx)("span", {
                          children: "Made by"
                        }), (0, xX.jsx)("div", {
                          className: "CustomGameChipOwnerPlaceholder"
                        })]
                      }), null !== YR.favourites && (null !== YR.isFavourite || JR && !VR) && (0, xX.jsx)(hX.u, {
                        onClick: () => {
                          ! function() {
                            if (!0 !== CC.current && (CC.current = !0, null !== YR.isFavourite)) {
                              const XX = (0, aR.o)(fR.gameNameWithVariation);
                              let RX;
                              YR.isFavourite ? (RX = -1, BX.b.unfavouriteGame(lX, XX).catch((XX => {
                                console.error("Failed to get unfavourite game", XX)
                              })).finally((() => {
                                CC.current = !1
                              }))) : (RX = 1, BX.b.favouriteGame(lX, XX).catch((XX => {
                                console.error("Failed to get favourite game", XX)
                              })).finally((() => {
                                CC.current = !1
                              }))), lR((XX => ({
                                ...XX,
                                isFavourite: !XX.isFavourite
                              }))), lR((XX => ({
                                ...XX,
                                favourites: XX.favourites + RX
                              })))
                            }
                          }()
                        },
                        isLiked: null !== (pX = YR.isFavourite) && void 0 !== pX && pX,
                        disabled: null === YR.isFavourite,
                        className: GX()("CustomGameChip AnimFadeIn", {
                          CustomGameChipPending: null === YR.isFavourite
                        })
                      }, null === YR.isFavourite ? "pending" : "known"), JR && !oC && HX.featureFlags.useSocialFeatures && !iC && (0, xX.jsx)(zR.c, {
                        targetType: "customGame",
                        targetId: (0, aR.o)(fR.gameNameWithVariation),
                        className: "CustomGameChip AnimFadeIn"
                      }), (lX.playerHasRank("developer") || lX.playerHasRank("admin") && iC) && (0, xX.jsxs)(hX.n, {
                        className: "CustomGameChip AnimFadeIn",
                        onClick: () => {
                          sX((0, oR.u)((0, AR.c)(fR.gameNameWithVariation, !0)))
                        },
                        children: [(0, xX.jsx)(wX.c, {
                          name: "star-christmas"
                        }), " ", vX("studio:viewInStudio")]
                      }), JR && lX.playerHasRank("developer") && (0, xX.jsxs)(hX.d, {
                        className: "CustomGameChip AnimFadeIn",
                        onClick: () => {
                          (0, PR.d)({
                            schematicId: (0, aR.o)(fR.gameNameWithVariation),
                            canOverride: !0
                          })
                        },
                        children: [(0, xX.jsx)(wX.c, {
                          name: "circle-info"
                        }), " Approval Info"]
                      }), JR && lX.playerHasRank("developer") && (0, xX.jsxs)(hX.d, {
                        className: "CustomGameChip AnimFadeIn",
                        onClick: () => {
                          RR.NotificationProvider.showCustomPopup({
                            body: () => (0, xX.jsx)(eR, {
                              schematicId: (0, aR.o)(fR.gameNameWithVariation),
                              gameName: YR.title
                            }),
                            middleScreenPopupClassName: "FeaturedGamesPopup",
                            onClose: () => {},
                            unlockPointerKey: "featuredGamesPopup"
                          })
                        },
                        children: [(0, xX.jsx)(wX.c, {
                          name: "star"
                        }), " Featured Games"]
                      }), "updateCountdown" === (null === (VX = YR.countdownInformation) || void 0 === VX ? void 0 : VX.type) && (0, xX.jsxs)("div", {
                        className: "CustomGameChip GameChipUpdateCountdown AnimFadeIn",
                        children: [(0, xX.jsxs)("div", {
                          className: "GameChipUpdateCountdownTop",
                          children: ["Update in ", (0, xX.jsx)(WX.c, {
                            toTime: YR.countdownInformation.countdownToTime
                          })]
                        }), (0, xX.jsx)("div", {
                          className: "GameChipUpdateCountdownBottom",
                          children: YR.countdownInformation.previewText
                        })]
                      })]
                    }, oC ? "pending" : "shown"), (0, xX.jsxs)("header", {
                      className: "GameInformationTitle",
                      children: [(0, xX.jsx)("div", {
                        className: "GameInformationTitleAndChips",
                        children: (0, xX.jsxs)("h1", {
                          className: "GameInformationTitleText FullyFancyText",
                          children: [YR.title, " ", YR.variationTitle && (null === (MX = dR.c[fR.gameNameWithVariation]) || void 0 === MX ? void 0 : MX.variationThumbnailUseBigRatio) && (0, xX.jsx)("span", {
                            className: "GameInformationTitleVariation",
                            children: YR.variationTitle
                          })]
                        })
                      }), YR.listedVariations && YR.listedVariations.length > 1 && (0, xX.jsx)("div", {
                        className: GX()("GameInformationVariationList", {
                          GameInformationVariationListBig: null === (FX = dR.c[fR.gameNameWithVariation]) || void 0 === FX ? void 0 : FX.variationThumbnailUseBigRatio
                        }),
                        children: YR.listedVariations.map((XX => {
                          var RX, CX;
                          return (0, xX.jsxs)(qR, {
                            variation: XX,
                            isSelected: fR.gameNameWithVariation === XX,
                            children: [null !== qX && (0, xX.jsx)("div", {
                              className: "GameInformationVariationCCU AnimFadeIn",
                              children: (0, xX.jsxs)("div", {
                                className: "GameInformationVariationCCUInner",
                                children: [(0, xX.jsx)(wX.c, {
                                  name: "user"
                                }), " ", (0, hR.H)(null !== (RX = qX[XX]) && void 0 !== RX ? RX : 0)]
                              })
                            }), (0, xX.jsx)("div", {
                              className: "GameInformationVariationTitle SmallTextBold",
                              children: vX(null !== (CX = dR.c[XX].variationTitle) && void 0 !== CX ? CX : dR.c[XX].title)
                            }), (0, xX.jsx)("div", {
                              className: "ThumbnailBadgesContainer",
                              children: (0, cX.filterBadges)(dR.c[XX].badges).map((XX => (0, xX.jsx)("div", {
                                className: "ThumbnailBadgeContainer " + XX.type,
                                children: (0, xX.jsx)("div", {
                                  className: "ThumbnailBadgeMain",
                                  children: (0, xX.jsx)(JX.b, {
                                    badge: XX
                                  })
                                })
                              }, XX.type)))
                            })]
                          }, XX)
                        }))
                      })]
                    }), YR.description && (0, xX.jsx)("p", {
                      className: "GameInformationDescription",
                      children: YR.description
                    })]
                  }), (0, xX.jsxs)("div", {
                    className: "GameInformationButtonRows",
                    children: [(0, xX.jsxs)("div", {
                      className: "GameInformationButtonRow GameInformationButtonRowPrimary",
                      children: [!AC && (0, xX.jsx)(dX.e, {
                        tooltipInner: (0, xX.jsx)("div", {
                          children: vX("homePage:rejoinLobbyNumberInfo")
                        }),
                        hoverOnly: !0,
                        children: (0, xX.jsx)(hX.n, {
                          className: "GameInformationButton",
                          padDefaultFocus: !0,
                          showPress: !0,
                          onClick: () => {
                            PC(wR[0])
                          },
                          children: (0, xX.jsxs)("div", {
                            className: "GameInformationButtonInner",
                            children: [(0, xX.jsx)(wX.c, {
                              name: "play"
                            }), " ", vX("homePage:rejoinLobbyNumber", {
                              number: wR[0]
                            })]
                          })
                        })
                      }), AC && dC]
                    }), (0, xX.jsxs)("div", {
                      className: "GameInformationButtonRow GameInformationButtonRowSecondary",
                      children: [!AC && dC, (0, xX.jsxs)("div", {
                        className: "JoinLobbyContainer",
                        children: [(0, xX.jsx)(wX.c, {
                          name: "magnifying-glass",
                          className: "JoinLobbyInputIcon"
                        }), (0, xX.jsx)(NX.c, {
                          className: "JoinLobbyInput",
                          placeholderText: vX("homePage:lobbyName"),
                          maxLength: hR.G,
                          domRef: TR,
                          onValueChange: XX => {
                            XX = (0, hR.lb)(XX), NR(XX)
                          },
                          onEnter: () => {
                            0 === GR.length ? PC(wR[0]) : PC(GR)
                          }
                        }), (0, xX.jsx)(hX.d, {
                          className: "JoinLobbyButton",
                          showPress: !0,
                          onClick: () => {
                            0 === GR.length ? PC(wR[0]) : PC(GR)
                          },
                          children: vX("general:join")
                        })]
                      })]
                    }), (0, xX.jsxs)("section", {
                      className: GX()("LobbyCollection RecentLobbyCollection", {
                        LobbyCollectionHidden: !nC
                      }),
                      children: [(0, xX.jsx)("div", {
                        className: "LobbyCollectionHeader RecentLobbyCollectionHeader",
                        children: (0, xX.jsxs)("div", {
                          className: "LobbyCollectionTitle",
                          children: [(0, xX.jsx)(wX.c, {
                            name: "clock-rotate-left"
                          }), nC && (0, xX.jsx)("h2", {
                            className: "VisuallyHidden",
                            children: vX("homePage:recentlyPlayedLobbies")
                          })]
                        })
                      }), (0, xX.jsx)(WR.e, {
                        lobbyGroups: [wR, HR],
                        onLobbyClick: XX => {
                          PC(XX)
                        },
                        keyPrefix: fR.gameNameWithVariation
                      })]
                    })]
                  })]
                })]
              }), null !== LC && (0, xX.jsx)(mX, {
                eventName: LC
              })]
            }), bC && (0, xX.jsx)("div", {
              className: "GameInformationBottom",
              children: (0, xX.jsxs)("section", {
                className: "LobbyCollection",
                children: [(0, xX.jsxs)("div", {
                  className: GX()("LobbyCollectionHeader", {
                    SandboxWorldsLobbyCollectionHeader: !0 === YR.showWorldsInsteadOfCustomLobbies
                  }),
                  children: [!0 === YR.showWorldsInsteadOfCustomLobbies && (0, xX.jsxs)("h2", {
                    className: "LobbyCollectionTitle",
                    children: [(0, xX.jsx)(wX.c, {
                      name: "planet-ringed",
                      kit: "duotone"
                    }), (0, xX.jsxs)("div", {
                      className: "LobbyCollectionTitleText",
                      children: [(0, xX.jsx)("div", {
                        className: "LobbyCollectionTitleTextBackground"
                      }), vX("game:worlds")]
                    })]
                  }), !1 === YR.showWorldsInsteadOfCustomLobbies && (0, xX.jsxs)("h2", {
                    className: "LobbyCollectionTitle",
                    children: [(0, xX.jsx)(wX.c, {
                      name: "joystick"
                    }), (0, xX.jsxs)("div", {
                      className: "LobbyCollectionTitleText",
                      children: [(0, xX.jsx)("div", {
                        className: "LobbyCollectionTitleTextBackground"
                      }), vX("homePage:customLobbies")]
                    })]
                  }), (0, xX.jsx)(hX.R, {
                    onClick: () => {
                      RC("explore")
                    },
                    active: "explore" === XC,
                    children: vX("general:explore")
                  }), (0, xX.jsx)(hX.R, {
                    onClick: () => {
                      RC("favourite")
                    },
                    active: "favourite" === XC,
                    children: vX("homePage:favouriteLobbies")
                  }), (0, xX.jsx)(hX.R, {
                    onClick: () => {
                      RC("owned")
                    },
                    active: "owned" === XC,
                    children: vX("homePage:ownedLobbies")
                  })]
                }), (0, xX.jsxs)("div", {
                  className: "CustomLobbyList",
                  children: [(0, xX.jsxs)("div", {
                    className: "CustomLobbyListInner",
                    children: [(0, xX.jsx)(QR.c, {
                      label: "Create",
                      onClick: () => {
                        RR.NotificationProvider.showCustomPopup({
                          body: XX => (0, xX.jsx)(CR.CreateCustomLobby, {
                            gameNameWithVariation: fR.gameNameWithVariation,
                            close: XX
                          }),
                          middleScreenPopupClassName: "CreateCustomLobbyPopup"
                        })
                      }
                    }), !0 === sR && (0, xX.jsx)(QR.h, {}), !1 === sR && (0, xX.jsx)(SR, {
                      customLobbies: gR,
                      favouriteLobbies: tR,
                      toggleLikeLobby: GC,
                      showReport: HX.featureFlags.useSocialFeatures && "owned" !== XC
                    })]
                  }), QC]
                })]
              })
            })]
          }), !bC && QC]
        })
      })
    }

    function qR(XX) {
      let {
        variation: RX,
        isSelected: CX,
        children: fX
      } = XX;
      const iX = dR.c[RX],
        cX = (0, nX.l)(RX, (0, nX.m)(iX)),
        dX = (0, aX.f)(cX),
        hX = (0, AX.g)([(0, nX.h)(RX, (0, nX.b)(iX))]);
      return (0, xX.jsxs)(tX.LinkPreserveSearch, {
        to: (0, KX.B)(RX),
        replace: !0,
        className: GX()("GameInformationVariation", oX.j, {
          SelectedGameInformationVariation: CX
        }),
        onClick: XX => {
          if (!(0, XR.c)(XX)) return;
          const CX = (0, QX.h)(RX);
          LX.k.setItem(CX, RX)
        },
        onMouseEnter: hX.start,
        onMouseLeave: hX.cancel,
        onFocus: hX.start,
        onBlur: hX.cancel,
        style: (0, oX.h)(dX),
        children: [(0, xX.jsx)(oX.e, {
          image: dX
        }), fX]
      })
    }
  },
  7437: (XX, RX, CX) => {
    CX.d(RX, {
      d: () => QX
    });
    var fX = CX(58),
      aX = CX(1590),
      nX = CX(1649),
      AX = CX(4731),
      oX = CX(1213),
      iX = CX(1479),
      LX = CX(1517),
      cX = CX(1482),
      dX = CX(1189),
      hX = CX.n(dX),
      PX = CX(7428),
      GX = CX(1373);

    function NX(XX) {
      let {
        info: RX,
        className: CX
      } = XX;
      const {
        statusText: fX,
        rowText: aX
      } = (0, PX.f)();
      return (0, GX.jsxs)("div", {
        className: hX()("GameApprovalInfoDetails", CX),
        children: [(0, GX.jsxs)("div", {
          className: hX()("GameApprovalInfoSummary", RX.overallPassed ? "Passed" : "Failed"),
          children: [(0, GX.jsx)(cX.c, {
            name: RX.overallPassed ? "circle-check" : "circle-xmark"
          }), (0, GX.jsx)("span", {
            children: fX(RX.status)
          })]
        }), RX.rows.length > 0 && (0, GX.jsx)("div", {
          className: "GameApprovalInfoRows",
          children: RX.rows.map((XX => {
            const {
              label: RX,
              value: CX
            } = aX(XX);
            return (0, GX.jsxs)("div", {
              className: hX()("GameApprovalInfoRow", XX.passed ? "Passed" : "Failed"),
              children: [(0, GX.jsx)(cX.c, {
                name: XX.passed ? "check" : "xmark"
              }), (0, GX.jsxs)("div", {
                className: "GameApprovalInfoRowText",
                children: [(0, GX.jsx)("div", {
                  className: "GameApprovalInfoRowLabel",
                  children: RX
                }), null !== CX && (0, GX.jsx)("div", {
                  className: "GameApprovalInfoRowValue",
                  children: CX
                })]
              })]
            }, XX.kind)
          }))
        })]
      })
    }
    var eX = CX(1275),
      bX = CX(1503);

    function QX(XX) {
      bX.NotificationProvider.showCustomPopup({
        body: () => (0, GX.jsx)(TX, {
          ...XX
        }),
        middleScreenPopupClassName: "ApprovalInfoPopup",
        onClose: () => {},
        unlockPointerKey: "approvalInfoPopup"
      })
    }

    function TX(XX) {
      let {
        schematicId: RX,
        canOverride: CX,
        onApprovalChanged: dX
      } = XX;
      const {
        t: hX
      } = (0, eX.E)(), {
        userContext: PX
      } = (0, oX.e)(), bX = (0, AX.b)(), [QX, TX] = (0, fX.useState)(null), [uX, jX] = (0, fX.useState)(null), [SX, zX] = (0, fX.useState)(!1), WX = (0, fX.useCallback)((() => {
        jX(null), nX.b.getGameApprovalInfo(PX, RX).then((XX => {
          bX.current && TX(XX)
        })).catch((XX => {
          console.error("Failed to get game approval info", XX), bX.current && jX(hX("studio:approvalLoadFailed"))
        }))
      }), [PX, RX, bX, hX]);
      (0, fX.useEffect)((() => {
        WX()
      }), [WX]);
      const ZX = XX => {
        SX || (zX(!0), nX.b.setGameApproval(PX, RX, XX).then((() => {
          null === dX || void 0 === dX || dX(), bX.current && WX()
        })).catch((XX => {
          console.error("Failed to set game approval", XX)
        })).finally((() => {
          bX.current && zX(!1)
        })))
      };
      return (0, GX.jsxs)("div", {
        className: "ApprovalInfoPopupBody",
        children: [(0, GX.jsx)("h1", {
          className: "ApprovalInfoPopupTitle",
          children: hX("studio:approvalTitle")
        }), !QX && !uX && (0, GX.jsx)("div", {
          className: "ApprovalInfoPopupLoader",
          children: (0, GX.jsx)(iX.c, {})
        }), uX && (0, GX.jsx)("div", {
          className: "ApprovalInfoPopupError",
          children: uX
        }), QX && (0, GX.jsxs)(GX.Fragment, {
          children: [(0, GX.jsx)(NX, {
            info: QX
          }), CX && (0, GX.jsxs)("div", {
            className: "ApprovalInfoPopupActions",
            children: [!0 !== QX.manualOverride && (0, GX.jsx)(LX.e, {
              tooltipInner: (0, GX.jsx)("div", {
                children: hX("studio:approvalApproveTooltip")
              }),
              children: (0, GX.jsxs)(aX.n, {
                className: "ApprovalInfoPopupActionButton",
                onClick: () => {
                  ZX(!0)
                },
                disabled: SX,
                children: [(0, GX.jsx)(cX.c, {
                  name: "check"
                }), " ", hX("studio:approvalApprove")]
              })
            }), !1 !== QX.manualOverride && (0, GX.jsx)(LX.e, {
              tooltipInner: (0, GX.jsx)("div", {
                children: hX("studio:approvalDenyTooltip")
              }),
              children: (0, GX.jsxs)(aX.I, {
                className: "ApprovalInfoPopupActionButton",
                onClick: () => {
                  ZX(!1)
                },
                disabled: SX,
                children: [(0, GX.jsx)(cX.c, {
                  name: "xmark"
                }), " ", hX("studio:approvalDeny")]
              })
            }), null !== QX.manualOverride && (0, GX.jsx)(LX.e, {
              tooltipInner: (0, GX.jsx)("div", {
                children: hX("studio:approvalClearOverrideTooltip")
              }),
              children: (0, GX.jsxs)(aX.d, {
                className: "ApprovalInfoPopupActionButton",
                onClick: () => {
                  ZX(null)
                },
                disabled: SX,
                children: [(0, GX.jsx)(cX.c, {
                  name: "arrows-rotate"
                }), " ", hX("studio:approvalClearOverride")]
              })
            })]
          })]
        })]
      })
    }
  },
  7428: (XX, RX, CX) => {
    CX.d(RX, {
      c: () => oX,
      f: () => AX
    });
    var fX = CX(395),
      aX = CX(1275);
    const nX = {
      manuallyApproved: "studio:approvalStatusManuallyApproved",
      manuallyAndAutoApproved: "studio:approvalStatusManuallyAndAutoApproved",
      manuallyDenied: "studio:approvalStatusManuallyDenied",
      autoApproved: "studio:approvalStatusAutoApproved",
      notApproved: "studio:approvalStatusNotApproved",
      notIndexed: "studio:approvalStatusNotIndexed"
    };

    function AX() {
      const {
        t: XX,
        selectedLanguage: RX
      } = (0, aX.E)();
      return {
        statusText: RX => XX(nX[RX]),
        rowText: CX => {
          const nX = (XX, CX) => (0, fX.qb)((0, aX.p)(RX.code, XX), 0, CX),
            AX = (RX, CX) => null === CX ? RX : XX("studio:approvalWithMinDays", {
              value: RX,
              days: CX
            });
          switch (CX.kind) {
            case "ownerAccountAge": {
              const RX = CX.ownerIsLoggedIn ? "studio:approvalAccountAgeLoggedIn" : "studio:approvalAccountAgeNotLoggedIn";
              return {
                label: XX("studio:approvalAccountAgeLabel"),
                value: AX(XX(RX, {
                  age: nX(RX, CX.accountAgeMs)
                }), CX.minAccountAgeDays)
              }
            }
            case "sinceUnbannedOrUnmuted":
              return {
                label: XX("studio:approvalSinceUnbannedLabel"), value: AX(nX("studio:approvalSinceUnbannedLabel", CX.sinceMs), CX.minDays)
              };
            case "reportHold": {
              const {
                detail: RX
              } = CX;
              if (null === RX) return {
                label: XX("studio:approvalUnderInvestigation"),
                value: null
              };
              const fX = RX.weightedReporters.toFixed(1),
                aX = RX.threshold.toFixed(1),
                AX = XX("studio:approvalReportHoldLabel", {
                  hours: RX.windowHours
                });
              if (null === RX.heldUntil) return {
                label: AX,
                value: XX("studio:approvalReportHoldValue", {
                  weightedReporters: fX,
                  threshold: aX
                })
              };
              const oX = "studio:approvalReportHoldValueHeld";
              return {
                label: AX,
                value: XX(oX, {
                  weightedReporters: fX,
                  threshold: aX,
                  time: nX(oX, RX.heldUntil - Date.now())
                })
              }
            }
          }
        }
      }
    }

    function oX(XX) {
      return null === XX.manualOverride && XX.rows.some((XX => "reportHold" === XX.kind && !XX.passed))
    }
  },
  35550: (XX, RX, CX) => {
    CX.d(RX, {
      b: () => nX
    });
    var fX = CX(58),
      aX = CX(4674);

    function nX() {
      const [XX, RX] = (0, fX.useState)(!1);
      return (0, fX.useLayoutEffect)((() => {
        let XX = !0;
        return (0, aX.d)().then((() => {
          XX && RX(!0)
        })), () => {
          XX = !1
        }
      }), []), XX
    }
  },
  10142: (XX, RX, CX) => {
    CX.d(RX, {
      b: () => eX,
      d: () => bX
    });
    var fX = CX(177),
      aX = CX(210),
      nX = CX(1157),
      AX = CX(1168),
      oX = CX(1314),
      iX = CX(2140),
      LX = CX(3371),
      cX = CX(1649),
      dX = CX(1503),
      hX = CX(1216),
      PX = CX(10144),
      GX = CX(1665),
      NX = CX(1693);

    function eX(XX, RX) {
      const CX = !0 === RX.debugResult.gameRefused,
        nX = CX || RX.code === fX.l.REQUEST_TO_MATCHMAKING ? (0, PX.g)(RX.message) : null;
      if (null !== nX) return jX(XX, XX((0, PX.m)(nX)), XX(PX.k[nX])), !0;
      if (CX) return async function(XX) {
        const {
          gameNameWithVariation: RX,
          lobbyName: CX,
          shownLobbyName: fX
        } = iX.gameBridge.latest("connectedGame"), aX = "classic" === RX && (0, oX.A)(CX) ? fX : await (0, LX.f)(XX, RX, CX);
        return "" !== aX ? XX("general:cantJoinGame", {
          game: aX
        }) : XX("general:cantJoinThisGame")
      }(XX).then((CX => {
        jX(XX, CX, RX.message)
      })), !0;
      const {
        joinFailure: AX
      } = RX.debugResult, cX = "refused" === (null === AX || void 0 === AX ? void 0 : AX.at) ? AX.code : null;
      return cX === aX.c.schematicNotPublished.code ? (async function(XX, RX) {
        const CX = QX(),
          fX = await uX(CX);
        if (null === fX || fX.gamePublished) return void jX(XX, XX("general:cantJoinThisGame"), RX);
        await TX(XX, "rocket-launch", XX("studio:gameNotPublishedTitle", {
          game: fX.name
        }), XX("studio:publishInStudio"), CX)
      }(XX, RX.message), !0) : (cX === aX.c.schematicBanned.code || cX === aX.c.customGameTakenDown.code) && (uX(QX()).then((RX => {
        bX(XX, RX)
      })), !0)
    }

    function bX(XX, RX) {
      !0 !== (null === RX || void 0 === RX ? void 0 : RX.takenDown) ? jX(XX, XX("general:cantJoinThisGame"), aX.c.customGameTakenDown.text) : TX(XX, "lock", XX("studio:gameTakenDownTitle", {
        game: RX.name
      }), XX("studio:viewInStudio"), RX.schematicId)
    }

    function QX() {
      return (0, nX.o)(iX.gameBridge.latest("connectedGame").gameNameWithVariation)
    }
    async function TX(XX, RX, CX, fX, aX) {
      !0 === await dX.NotificationProvider.showPromptPopup({
        icon: RX,
        title: CX,
        confirmText: fX,
        cancelText: XX("general:cancel")
      }).getResult() && (0, GX.navigatePreserveSearch)((0, NX.u)((0, AX.b)(aX), "manage"))
    }
    async function uX(XX) {
      try {
        return await cX.b.getGame(await hX.userContextManager.getCurrentUserContext(), XX, !0)
      } catch (RX) {
        return (0, cX.c)(RX) || console.error(`Failed to get game ${XX}`, RX), null
      }
    }

    function jX(XX, RX, CX) {
      dX.NotificationProvider.showPromptPopup({
        icon: "lock",
        title: RX,
        subtitle: CX,
        confirmText: XX("general:ok"),
        cancelText: ""
      })
    }
  },
  10160: (XX, RX, CX) => {
    CX.d(RX, {
      d: () => AX
    });
    var fX = CX(1466),
      aX = CX(1314),
      nX = CX(685);

    function AX(XX) {
      return XX = function(XX, RX) {
        var CX;
        const fX = new URLSearchParams(RX),
          aX = fX.get("lobby"),
          nX = fX.get("vm"),
          AX = null !== (CX = aX) && void 0 !== CX ? CX : XX.lobbyName,
          oX = null !== nX && void 0 !== nX ? nX : XX.directJoinVmUrl;
        if (AX === XX.lobbyName && oX === XX.directJoinVmUrl) return XX;
        return {
          ...XX,
          lobbyName: AX,
          directJoinVmUrl: oX
        }
      }(XX, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ""), XX = function(XX) {
        if ((0, nX.E)(XX.directJoinVmUrl)) return XX;
        const RX = (0, aX.R)(XX.directJoinVmUrl);
        null === RX && (XX.directJoinVmUrl = void 0);
        return XX
      }(XX = function(XX) {
        if ((0, nX.E)(XX.gameNameWithVariation)) return XX;
        return XX.gameNameWithVariation = (0, fX.h)(XX.gameNameWithVariation), XX
      }(XX))
    }
  },
  10144: (XX, RX, CX) => {
    CX.d(RX, {
      c: () => nX,
      f: () => AX,
      g: () => oX,
      k: () => LX,
      m: () => iX
    });
    var fX = CX(210),
      aX = CX(5316);

    function nX(XX) {
      return AX(XX) === fX.c.gameOrPluginOnPlayerAuthRejected.code
    }

    function AX(XX) {
      return "object" === typeof XX && null !== XX ? XX.code : void 0
    }

    function oX(XX) {
      var RX;
      return null !== (RX = Object.keys(aX.b).find((RX => aX.b[RX] === XX))) && void 0 !== RX ? RX : null
    }

    function iX(XX) {
      return "notWhitelisted" === XX ? "customLobby:cantJoinNotWhitelistedTitle" : "customLobby:cantJoinWorld"
    }
    const LX = {
      private: "customLobby:cantJoinPrivate",
      notWhitelisted: "customLobby:cantJoinNotWhitelisted",
      banned: "customLobby:cantJoinBanned",
      adminLocked: "customLobby:cantJoinAdminLocked"
    }
  },
  37787: (XX, RX, CX) => {
    CX.d(RX, {
      b: () => aX,
      f: () => fX
    });
    const fX = "skyblockSkills",
      aX = "skills_test_gym"
  }
};
Object.freeze(modules);
for (const XX in modules) Object.freeze(modules[XX]);