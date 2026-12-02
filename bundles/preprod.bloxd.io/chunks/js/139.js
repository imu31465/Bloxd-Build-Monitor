export const id = 139;
export const ids = [139, 731];
export const modules = {
  39129: (VV, XV, PV) => {
    PV.r(XV), PV.d(XV, {
      default: () => vX
    });
    var tV = PV(396),
      pV = PV(5337),
      fV = PV(4300),
      IV = PV(5365),
      SV = PV(5357),
      gV = PV(1338),
      jV = PV(42),
      ZV = PV(2068),
      cV = PV(1646),
      bV = PV(1736),
      kV = PV(1250),
      LV = PV.n(kV),
      TV = PV(1982),
      wV = PV(70),
      nV = PV(87),
      eV = PV(3631),
      sV = PV(1579),
      YV = PV(1925),
      UV = PV(1270),
      CV = PV(5222),
      lV = PV(5874),
      EV = PV(3972),
      OV = PV(2271),
      FV = PV(5332),
      KV = PV(2079),
      rV = PV(1786),
      WV = PV(3484),
      dV = PV(1593),
      aV = PV(4042),
      iV = PV(4786),
      zV = PV(1452);
    const uV = 15e3,
      vV = 2500;

    function DV(VV) {
      var XV;
      let {
        eventName: PV,
        children: tV
      } = VV;
      const {
        t: pV
      } = (0, gV.F)(), fV = KV.h[PV], [IV, SV] = (0, wV.useState)((() => Date.now() >= fV.endsAt.getTime())), [jV, ZV] = (0, wV.useState)("overall"), cV = function(VV, XV) {
        const {
          userContext: PV,
          isUserContextUpdating: tV
        } = (0, UV.d)(), pV = `${VV}:${XV}`, [fV, IV] = (0, wV.useState)({
          requestKey: pV,
          leaderboard: {
            status: "loading"
          }
        });
        return (0, wV.useEffect)((() => {
          if (tV) return;
          let fV, SV = !1;
          const gV = async () => {
            if ("visible" === document.visibilityState) try {
              const tV = await rV.e.getGameEventLeaderboard(PV, {
                event: VV,
                scope: XV
              });
              SV || IV({
                requestKey: pV,
                leaderboard: {
                  status: "loaded",
                  leaderboard: tV
                }
              })
            } catch {
              SV || IV((VV => VV.requestKey === pV && "loaded" === VV.leaderboard.status ? VV : {
                requestKey: pV,
                leaderboard: {
                  status: "unavailable"
                }
              }))
            }
            SV || (fV = setTimeout(gV, uV))
          };
          return gV(), () => {
            SV = !0, clearTimeout(fV)
          }
        }), [VV, XV, pV, PV, tV]), fV.requestKey === pV ? fV.leaderboard : {
          status: "loading"
        }
      }(PV, jV), bV = function(VV) {
        const XV = (0, wV.useRef)(null),
          PV = (0, wV.useRef)(0),
          tV = (0, wV.useRef)(),
          [pV, fV] = (0, wV.useState)({});
        return (0, wV.useEffect)((() => {
          const pV = null === VV || void 0 === VV ? void 0 : VV.entries;
          if (!pV) return;
          const IV = new Map(pV.map((VV => [VV.player.name, VV.value]))),
            SV = XV.current;
          if (XV.current = IV, null === SV) return;
          const gV = {};
          for (const [VV, XV] of IV) {
            const tV = SV.get(VV);
            void 0 !== tV && XV > tV && (gV[VV] = {
              amount: XV - tV,
              key: PV.current++
            })
          }
          0 !== Object.keys(gV).length && (fV(gV), clearTimeout(tV.current), tV.current = setTimeout((() => {
            fV({})
          }), vV))
        }), [VV]), (0, wV.useEffect)((() => () => {
          clearTimeout(tV.current)
        }), []), pV
      }("loaded" === cV.status ? cV.leaderboard : null), kV = function(VV) {
        const [XV, PV] = (0, wV.useState)(null), tV = "loaded" === VV.status ? VV.leaderboard.goalProgress : void 0;
        return (0, wV.useEffect)((() => {
          tV && PV(tV)
        }), [tV]), XV
      }(cV), TV = WV.d[`profileEffect_${fV.prizePack}`];
      if (IV) return null;
      const nV = "loaded" === cV.status ? cV.leaderboard : null,
        eV = null !== (XV = null === nV || void 0 === nV ? void 0 : nV.entries) && void 0 !== XV ? XV : null,
        sV = null !== nV && void 0 !== nV && nV.own && null !== eV && !eV.some((VV => VV.isOwn)) ? nV.own : null;
      return (0, zV.jsx)("section", {
        className: "GameEventPanel AnimFadeIn",
        children: (0, zV.jsxs)("div", {
          className: "GameEventPanelCard",
          children: [(0, zV.jsxs)("div", {
            className: "GameEventPanelInfo",
            children: [(0, zV.jsxs)("div", {
              className: "GameEventPanelStatus",
              children: [(0, zV.jsxs)("span", {
                className: "GameEventPanelLive",
                children: [(0, zV.jsx)("span", {
                  className: "GameEventPanelLiveDot"
                }), pV("gameEvents:live")]
              }), (0, zV.jsxs)("span", {
                className: "GameEventPanelEndsIn",
                children: [pV("gameEvents:endsIn"), (0, zV.jsx)(EV.c, {
                  toTime: fV.endsAt,
                  onReachEndOfCountdown: () => {
                    SV(!0)
                  }
                })]
              })]
            }), (0, zV.jsx)("h2", {
              className: "GameEventPanelTitle",
              children: pV(fV.titleKey)
            }), (0, zV.jsxs)("div", {
              className: "GameEventPanelPrize",
              children: [(0, zV.jsxs)("div", {
                className: "GameEventPanelPrizeSummary",
                children: [TV && (0, zV.jsx)("div", {
                  className: "GameEventPanelPrizePreview",
                  children: (0, zV.jsx)(TV, {})
                }), (0, zV.jsxs)("div", {
                  className: "GameEventPanelPrizeText",
                  children: [(0, zV.jsx)("div", {
                    className: "GameEventPanelPrizeLabel",
                    children: pV("gameEvents:prize")
                  }), (0, zV.jsx)("div", {
                    className: "GameEventPanelPrizeName",
                    children: pV(fV.prizeNameKey)
                  })]
                })]
              }), (0, zV.jsx)(BV, {
                event: fV,
                progress: kV
              })]
            })]
          }), (0, zV.jsxs)("div", {
            className: "GameEventPanelLeaderboard",
            children: [(0, zV.jsxs)("div", {
              className: "GameEventPanelLeaderboardHeader",
              children: [(0, zV.jsx)("h3", {
                className: "GameEventPanelLeaderboardTitle",
                children: pV(fV.leaderboard.titleKey)
              }), (0, zV.jsx)(iV.d, {
                ariaLabel: pV("gameEvents:leaderboardScope"),
                options: KV.d.map((VV => ({
                  value: VV,
                  label: pV(`gameEvents:${VV}Scope`)
                }))),
                value: jV,
                onChange: ZV
              })]
            }), "loading" === cV.status && (0, zV.jsx)("div", {
              className: "GameEventPanelLeaderboardLoader AnimFadeIn",
              children: (0, zV.jsx)(dV.d, {})
            }), ("unavailable" === cV.status || "loaded" === cV.status && null === eV) && (0, zV.jsx)("div", {
              className: "GameEventPanelLeaderboardMessage",
              children: pV("gameEvents:leaderboardUnavailable")
            }), null !== eV && 0 === eV.length && (0, zV.jsx)("div", {
              className: "GameEventPanelLeaderboardMessage",
              children: pV("friends" === jV ? "gameEvents:friendsLeaderboardEmpty" : "gameEvents:leaderboardEmpty")
            }), null !== eV && eV.length > 0 && (0, zV.jsx)("ol", {
              className: "GameEventPanelRows",
              children: eV.map((VV => {
                const XV = bV[VV.player.name];
                return (0, zV.jsxs)("li", {
                  className: LV()("GameEventPanelRow", {
                    GameEventPanelRowOwn: VV.isOwn,
                    GameEventPanelRowTop: VV.rank <= 3
                  }),
                  children: [(0, zV.jsxs)("span", {
                    className: "GameEventPanelRank",
                    children: ["#", VV.rank]
                  }), (0, zV.jsx)("div", {
                    className: "GameEventPanelPlayer",
                    children: (0, zV.jsx)(aV.g, {
                      playerSocialPreview: {
                        ...VV.player,
                        location: {
                          status: "offline"
                        }
                      },
                      showLocation: !1
                    })
                  }), void 0 !== XV && (0, zV.jsxs)("span", {
                    className: "GameEventPanelGain",
                    children: ["+", XV.amount.toLocaleString()]
                  }, XV.key), (0, zV.jsx)("span", {
                    className: "GameEventPanelScore",
                    children: VV.value.toLocaleString()
                  })]
                }, VV.player.name)
              }))
            }), sV && (0, zV.jsxs)("div", {
              className: "GameEventPanelRow GameEventPanelRowOwn GameEventPanelOwnRow",
              children: [(0, zV.jsxs)("span", {
                className: "GameEventPanelRank",
                children: ["#", sV.rank.toLocaleString()]
              }), (0, zV.jsx)("span", {
                className: "GameEventPanelPlayer",
                children: pV("gameEvents:yourPlace")
              }), (0, zV.jsx)("span", {
                className: "GameEventPanelScore",
                children: sV.value.toLocaleString()
              })]
            })]
          }), tV]
        })
      })
    }

    function BV(VV) {
      let {
        event: XV,
        progress: PV
      } = VV;
      const {
        t: tV
      } = (0, gV.F)(), pV = null !== PV && XV.prizeGoals.some(((VV, XV) => PV[XV] >= VV.target));
      return (0, zV.jsxs)("div", {
        className: "GameEventPanelGoals",
        children: [(0, zV.jsx)("div", {
          className: "GameEventPanelGoalsHeading",
          children: tV(pV ? "gameEvents:prizeEarned" : "gameEvents:goalsHeading")
        }), (0, zV.jsx)("div", {
          className: "GameEventPanelGoalRow",
          children: XV.prizeGoals.map(((VV, XV) => {
            const pV = null === PV ? null : Math.min(PV[XV], VV.target);
            return (0, zV.jsxs)(wV.Fragment, {
              children: [XV > 0 && (0, zV.jsx)("div", {
                className: "GameEventPanelGoalsOr",
                children: tV("gameEvents:goalsOr")
              }), (0, zV.jsxs)("div", {
                className: LV()("GameEventPanelGoal", {
                  GameEventPanelGoalDone: pV === VV.target
                }),
                children: [(0, zV.jsx)("span", {
                  className: "GameEventPanelGoalLabel",
                  children: tV(VV.labelKey)
                }), (0, zV.jsxs)("div", {
                  className: "GameEventPanelGoalBar",
                  children: [(0, zV.jsx)("div", {
                    className: "GameEventPanelGoalBarFill",
                    style: {
                      width: (null !== pV && void 0 !== pV ? pV : 0) / VV.target * 100 + "%"
                    }
                  }), null !== pV && (0, zV.jsxs)("span", {
                    className: "GameEventPanelGoalCount",
                    children: [pV.toLocaleString(), " / ", VV.target.toLocaleString()]
                  })]
                })]
              })]
            }, VV.board)
          }))
        })]
      })
    }
    var QV = PV(1829),
      oV = PV(1913),
      hV = PV(1245),
      qV = PV(909),
      GV = PV(5320);

    function JV(VV) {
      let {
        gameNameWithVariation: XV
      } = VV;
      const PV = (0, QV.J)(XV),
        [tV, pV] = (0, wV.useState)(null);
      if ((0, wV.useEffect)((() => {
          if (!PV) return;
          let VV = !0;
          return (0, oV.e)(PV).then((XV => {
            VV && pV(XV)
          })).catch((VV => {
            console.error(`Failed to load the page copy for ${PV.name}`, VV)
          })), () => {
            VV = !1
          }
        }), [PV]), !PV || !tV || tV.name !== PV.name) return null;
      const fV = (0, oV.d)(tV),
        IV = new Set((0, hV.b)((0, qV.k)()).map((VV => (0, QV.x)(VV)))),
        SV = tV.similarGames.filter((VV => IV.has((0, QV.x)(VV))));
      return (0, zV.jsx)("div", {
        className: "GamePageContent",
        children: (0, zV.jsxs)("div", {
          className: "GamePageContentColumns",
          children: [(0, zV.jsxs)("section", {
            className: "GamePageContentSection",
            children: [(0, zV.jsx)("h2", {
              children: fV.whatIs
            }), tV.whatIs.map((VV => (0, zV.jsx)("p", {
              children: VV
            }, VV)))]
          }), (0, zV.jsxs)("section", {
            className: "GamePageContentSection",
            children: [(0, zV.jsx)("h2", {
              children: fV.howToPlay
            }), tV.howToPlay.map((VV => (0, zV.jsx)("p", {
              children: VV
            }, VV)))]
          }), (0, zV.jsxs)("section", {
            className: "GamePageContentSection",
            children: [(0, zV.jsx)("h2", {
              children: fV.features
            }), (0, zV.jsx)("ul", {
              children: tV.features.map((VV => (0, zV.jsx)("li", {
                children: VV
              }, VV)))
            })]
          }), (0, zV.jsxs)("aside", {
            className: "GamePageContentSection",
            children: [(0, zV.jsx)("h2", {
              children: fV.tips
            }), (0, zV.jsx)("ul", {
              children: tV.tips.map((VV => (0, zV.jsx)("li", {
                children: VV
              }, VV)))
            })]
          }), (0, zV.jsxs)("section", {
            className: "GamePageContentSection GamePageContentFaq",
            children: [(0, zV.jsx)("h2", {
              children: fV.faq
            }), tV.faq.map((VV => {
              let {
                question: XV,
                answer: PV
              } = VV;
              return (0, zV.jsxs)("div", {
                className: "GamePageContentFaqItem",
                children: [(0, zV.jsx)("h3", {
                  children: XV
                }), (0, zV.jsx)("p", {
                  children: PV
                })]
              }, XV)
            }))]
          }), SV.length > 0 && (0, zV.jsxs)("nav", {
            className: "GamePageContentSection GamePageContentSimilarGamesSection",
            children: [(0, zV.jsx)("h2", {
              children: fV.similarGames
            }), (0, zV.jsx)("ul", {
              className: "GamePageContentSimilarGames",
              children: SV.map((VV => (0, zV.jsx)("li", {
                children: (0, zV.jsx)(GV.e, {
                  source: {
                    type: "game",
                    gameNameWithVariation: VV
                  },
                  entrySource: "other",
                  gameWidth: "100%",
                  useLongRatio: !0
                })
              }, VV)))
            })]
          })]
        })
      })
    }
    var NV = PV(1596),
      RV = PV(112),
      MV = PV(1272),
      AV = PV(36501),
      yV = PV(1959),
      xV = PV(1807),
      HV = PV(1799),
      mV = PV(1922),
      VX = PV(1743),
      XX = PV(1634),
      PX = PV(39133),
      tX = PV(1391),
      pX = PV(1232),
      fX = PV(411),
      IX = PV(1239),
      SX = PV(1826),
      gX = PV(10733),
      jX = PV(24),
      ZX = PV(3900),
      cX = PV(961),
      bX = PV(1379),
      kX = PV(7978),
      LX = PV(2609);

    function TX(VV) {
      let {
        preview: XV,
        isBroken: PV
      } = VV;
      const tV = null === XV ? null : (0, fV.f)(XV, "small"),
        IV = (0, pV.d)(null !== tV && void 0 !== tV ? tV : fV.p);
      return null === XV ? (0, zV.jsx)("div", {
        className: LV()("FeaturedGamesPopupSlotThumbnail FeaturedGamesPopupSlotThumbnailEmpty", {
          FeaturedGamesPopupSlotThumbnailBroken: PV
        }),
        children: (0, zV.jsx)(NV.e, {
          name: PV ? "triangle-exclamation" : "star"
        })
      }) : (0, zV.jsx)("div", {
        className: LV()("FeaturedGamesPopupSlotThumbnail", SV.j),
        style: (0, SV.f)(IV),
        role: "img",
        "aria-label": XV.name,
        children: (0, zV.jsx)(SV.e, {
          image: IV
        })
      })
    }

    function wX(VV) {
      let {
        schematicId: XV,
        gameName: PV
      } = VV;
      const {
        userContext: pV
      } = (0, UV.d)(), fV = (0, LX.b)(), [IV, SV] = (0, wV.useState)(null), [gV, jV] = (0, wV.useState)(null), [ZV, cV] = (0, wV.useState)(!1), kV = (0, wV.useCallback)((() => {
        jV(null), rV.e.getFeaturedGames(pV).then((VV => {
          fV.current && SV(VV.slots)
        })).catch((VV => {
          console.error("Failed to get featured games", VV), fV.current && jV("Failed to load featured games")
        }))
      }), [pV, fV]);
      (0, wV.useEffect)((() => {
        kV()
      }), [kV]);
      const LV = (VV, XV) => {
        ZV || (cV(!0), rV.e.setFeaturedGame(pV, VV, XV).then((() => {
          fV.current && kV()
        })).catch((VV => {
          console.error("Failed to set featured game", VV), fV.current && jV("Failed to update the featured slot")
        })).finally((() => {
          fV.current && cV(!1)
        })))
      };
      return (0, zV.jsxs)("div", {
        className: "FeaturedGamesPopupBody",
        children: [(0, zV.jsx)("h1", {
          className: "FeaturedGamesPopupTitle",
          children: "Featured Games"
        }), !IV && !gV && (0, zV.jsx)("div", {
          className: "FeaturedGamesPopupLoader",
          children: (0, zV.jsx)(dV.d, {})
        }), gV && (0, zV.jsx)("div", {
          className: "FeaturedGamesPopupError",
          children: gV
        }), IV && (0, zV.jsxs)(zV.Fragment, {
          children: [(0, zV.jsx)("div", {
            className: "FeaturedGamesPopupSlots",
            children: IV.map((VV => {
              const PV = VV.schematicId === XV,
                pV = null === VV.schematicId,
                {
                  categoryGroup: fV
                } = tV.K[VV.slotId];
              return (0, zV.jsxs)("div", {
                className: "FeaturedGamesPopupSlot",
                children: [(0, zV.jsx)(TX, {
                  preview: VV.preview,
                  isBroken: !pV
                }), (0, zV.jsxs)("div", {
                  className: "FeaturedGamesPopupSlotText",
                  children: [(0, zV.jsxs)("div", {
                    className: "FeaturedGamesPopupSlotLabel",
                    children: [(0, tV.hb)(fV), " \xb7 position", " ", (0, tV.L)(VV.slotId, tV.Lb) + 1, " of", " ", (0, tV.Jb)(fV, tV.Lb)]
                  }), pV && (0, zV.jsx)("div", {
                    className: "FeaturedGamesPopupSlotEmpty",
                    children: "Empty"
                  }), !pV && null !== VV.preview && (0, zV.jsx)("div", {
                    className: "FeaturedGamesPopupSlotGame",
                    children: VV.preview.name
                  }), !pV && null === VV.preview && (0, zV.jsxs)("div", {
                    className: "FeaturedGamesPopupSlotMissing",
                    children: [(0, zV.jsx)(NV.e, {
                      name: "triangle-exclamation"
                    }), " Pinned game is no longer published"]
                  })]
                }), (0, zV.jsxs)("div", {
                  className: "FeaturedGamesPopupSlotActions",
                  children: [pV && (0, zV.jsxs)(bV.o, {
                    className: "FeaturedGamesPopupSlotButton",
                    onClick: () => {
                      LV(VV.slotId, XV)
                    },
                    disabled: ZV,
                    children: [(0, zV.jsx)(NV.e, {
                      name: "star"
                    }), " Feature here"]
                  }), !pV && !PV && (0, zV.jsxs)(bV.N, {
                    className: "FeaturedGamesPopupSlotButton",
                    onClick: () => {
                      LV(VV.slotId, XV)
                    },
                    disabled: ZV,
                    children: [(0, zV.jsx)(NV.e, {
                      name: "star"
                    }), " Replace"]
                  }), !pV && (0, zV.jsxs)(bV.I, {
                    className: "FeaturedGamesPopupSlotButton",
                    onClick: () => {
                      LV(VV.slotId, null)
                    },
                    disabled: ZV,
                    children: [(0, zV.jsx)(NV.e, {
                      name: "xmark"
                    }), " Clear"]
                  })]
                })]
              }, VV.slotId)
            }))
          }), (0, zV.jsx)("p", {
            className: "FeaturedGamesPopupHint",
            children: "A game leaves its slot once it ranks higher on its own."
          })]
        })]
      })
    }
    var nX = PV(6059),
      eX = PV(5908),
      sX = PV(5249);
    const YX = 8,
      UX = 12;

    function CX(VV) {
      let {
        customLobbies: XV,
        favouriteLobbies: PV,
        toggleLikeLobby: tV,
        showReport: pV
      } = VV;
      const [fV, IV] = (0, wV.useState)(YX);
      return (0, wV.useEffect)((() => {
        if (fV >= XV.length) return;
        let VV = !0;
        return (0, sX.d)().then((() => {
          VV && IV(fV + UX)
        })), () => {
          VV = !1
        }
      }), [fV, XV.length]), (0, zV.jsx)(zV.Fragment, {
        children: XV.slice(0, fV).map((VV => (0, zV.jsx)(eX.d, {
          customLobby: VV,
          favouriteLobbies: PV,
          toggleLikeLobby: tV,
          showReport: pV
        }, VV.name)))
      })
    }
    var lX = PV(5915),
      EX = PV(5931),
      OX = PV(5888),
      FX = PV(5411),
      KX = PV(6015),
      rX = PV(10694);
    var WX = PV(236);
    const dX = {
      skyblock: [PV(39164).e]
    };
    var aX = PV(674);
    const iX = {
      listedVariations: null,
      backgroundImage: fV.p,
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

    function zX(VV, XV) {
      const PV = cX.f[VV.schematicId];
      return {
        listedVariations: [],
        backgroundImage: (0, fV.f)(VV, "large"),
        badges: [],
        category: VV.gameCategory,
        title: void 0 !== (null === PV || void 0 === PV ? void 0 : PV.title) ? XV(PV.title) : VV.name,
        variationTitle: null,
        description: void 0 !== (null === PV || void 0 === PV ? void 0 : PV.description) ? XV(PV.description) : VV.description,
        ownerSocialPreviewWithoutLocation: "owner" in VV ? VV.owner : null,
        ccu: VV.ccu,
        favourites: VV.favourites,
        isFavourite: null,
        useRejoinLastLobbyButton: "persistWorld" in VV ? VV.persistWorld : null,
        showWorldsInsteadOfCustomLobbies: !1,
        canCreateCustomLobbies: !0,
        countdownInformation: null
      }
    }

    function uX(VV) {
      var XV, PV, tV;
      return null !== (XV = null !== (PV = (0, WX.j)() ? function(VV) {
        for (const [XV, PV] of Object.entries(dX)) {
          const tV = [XV, ...PV.map((VV => (0, fX.Zb)(XV, VV)))];
          if (tV.includes(VV)) return tV
        }
        return null
      }(VV) : null) && void 0 !== PV ? PV : null === (tV = cX.d[VV]) || void 0 === tV ? void 0 : tV.listedVariations) && void 0 !== XV ? XV : null
    }

    function vX() {
      const {
        gameNameWithVariation: VV
      } = (0, xV.x)();
      if ((0, wV.useEffect)(FX.n, []), VV && (0, tX.v)(VV)) return (0, zV.jsx)(DX, {
        urlId: VV
      }, VV);
      const XV = VV && (0, pX.k)(VV) ? VV : "firstParty";
      return (0, zV.jsx)(QX, {}, XV)
    }

    function DX(VV) {
      let {
        urlId: XV
      } = VV;
      const {
        t: PV
      } = (0, gV.F)(), {
        userContext: tV,
        isUserContextUpdating: pV
      } = (0, UV.d)(), fV = (0, wV.useMemo)((() => (0, yV.i)(XV)), [XV]);
      (0, wV.useMemo)((() => {
        if (null === fV) return;
        const VV = MV.userContextManager.peekCurrentUserContext();
        (null !== VV ? rV.e.getGame(VV, fV.schematicId) : MV.userContextManager.getCurrentUserContext().then((VV => rV.e.getGame(VV, fV.schematicId)))).catch((VV => {
          null === (0, rV.h)(VV) && console.error(`Failed to get the custom game ${fV.schematicId}`, VV), (0, yV.e)(XV)
        }))
      }), [fV, XV]);
      const [IV, SV] = (0, wV.useState)(null), jV = (0, AV.b)();
      (0, wV.useEffect)((() => {
        if (null !== fV || pV) return;
        let VV = !0;
        return rV.e.getGameByUrlId(tV, XV).then((tV => {
          VV && (tV.takenDown ? BX(PV, tV) : SV({
            urlId: XV,
            game: tV
          }))
        })).catch((tV => {
          const pV = null !== (0, rV.h)(tV);
          pV || console.error(`Failed to find the custom game with urlId ${XV}`, tV), VV && (pV ? BX(PV, null) : (0, HV.navigateToHomePage)())
        })), () => {
          VV = !1
        }
      }), [XV, fV, pV, tV, PV]);
      const ZV = null !== fV && void 0 !== fV ? fV : (null === IV || void 0 === IV ? void 0 : IV.urlId) === XV ? IV.game : null;
      return null === ZV ? (0, zV.jsx)(dV.d, {}) : jV ? (0, zV.jsx)(QX, {
        gameNameWithVariation: (0, pX.t)(ZV.schematicId),
        knownCustomGame: ZV
      }, ZV.schematicId) : null
    }

    function BX(VV, XV) {
      (0, HV.navigateToHomePage)(), (0, rX.d)(VV, XV)
    }

    function QX(VV) {
      var XV, PV, IV, kV, KV, WV, dV, iV;
      let {
        gameNameWithVariation: uV,
        knownCustomGame: vV = null
      } = VV;
      const {
        t: BV
      } = (0, gV.F)();
      (0, ZX.m)();
      const oV = (0, ZX.r)(),
        {
          userContext: hV,
          isUserContextUpdating: qV
        } = (0, UV.d)(),
        GV = (0, OX.e)(),
        MV = (0, HV.useNavigatePreserveSearch)(),
        AV = (0, xV.x)(),
        yV = (0, wV.useMemo)((() => uV ? {
          gameNameWithVariation: uV
        } : AV), [uV, AV]),
        VX = (0, gX.e)(yV),
        tX = (0, wV.useMemo)((() => {
          const VV = function(VV) {
            var XV, PV;
            const tV = uX(VV);
            if (!tV || 0 === tV.length || tV.includes(VV)) return VV;
            const pV = jV.l.getItem((0, eV.i)(VV));
            if (pV && tV.includes(pV)) return pV;
            return null !== (XV = null === (PV = cX.d[VV]) || void 0 === PV ? void 0 : PV.defaultListedVariation) && void 0 !== XV ? XV : tV[0]
          }(VX.gameNameWithVariation);
          return VV === VX.gameNameWithVariation ? VX : {
            ...VX,
            gameNameWithVariation: VV
          }
        }), [VX]);
      (0, wV.useEffect)((() => {
        const VV = VX.gameNameWithVariation;
        tX.gameNameWithVariation !== VV && VV !== (0, fX.bc)(VV) && MV((0, QV.B)(tX.gameNameWithVariation), {
          replace: !0
        })
      }), [tX.gameNameWithVariation, VX.gameNameWithVariation, MV]);
      const [LX, TX] = (0, wV.useState)(""), sX = wV.useRef(null), [YX, UX] = (0, wV.useState)(), FX = (0, pX.k)(tX.gameNameWithVariation), rX = (0, wV.useMemo)((() => FX ? null : function(VV, XV, PV) {
        var tV, pV;
        const IV = cX.d[VV];
        return (0, aX.K)(IV) ? null : {
          listedVariations: uX(VV),
          backgroundImage: (0, fV.i)(VV, (0, fV.e)(IV)),
          badges: (0, ZV.filterBadges)(IV.badges),
          category: IV.type,
          title: PV(IV.title),
          variationTitle: IV.variationTitle ? PV(IV.variationTitle) : null,
          description: PV(IV.description),
          ownerSocialPreviewWithoutLocation: null,
          ccu: null !== XV ? null !== (tV = XV[VV]) && void 0 !== tV ? tV : 0 : null,
          favourites: null,
          isFavourite: null,
          useRejoinLastLobbyButton: IV.useRejoinLastLobbyButton,
          showWorldsInsteadOfCustomLobbies: IV.showWorldsInsteadOfCustomLobbies,
          canCreateCustomLobbies: null === (pV = IV.canCreateCustomLobbies) || void 0 === pV || pV,
          countdownInformation: (0, eV.h)(VV)
        }
      }(tX.gameNameWithVariation, oV, BV)), [FX, tX.gameNameWithVariation, oV, BV]), [WX, dX] = (0, wV.useState)(!1), [vX, DX] = (0, wV.useState)(null), [QX, hX] = (0, wV.useState)((() => vV ? zX(vV, BV) : iX)), qX = null !== rX && void 0 !== rX ? rX : QX, [GX] = (0, wV.useState)(qX === iX), JX = (0, pV.d)(qX.backgroundImage, {
        keepPrevious: !0,
        decode: !0
      }), {
        recentlyPlayedPublicLobbies: NX,
        recentlyPlayedCustomLobbies: RX
      } = (0, wV.useMemo)((() => function(VV, XV, PV, tV) {
        var pV;
        const fV = VV => {
            const PV = (0, pX.p)(VV),
              tV = XV.find((XV => "custom" === XV.type ? XV.schematicId === PV : XV.gameNameWithVariation === VV));
            return tV ? [...tV.recentLobbies] : []
          },
          IV = (0, ZV.getRecentGameNameWithVariationLobbiesKey)(VV),
          SV = null !== (pV = jV.l.getItem(IV)) && void 0 !== pV ? pV : [],
          gV = [...fV(VV), ...SV],
          cV = [];
        for (const jV of gV)(0, bX.G)(jV) && !cV.includes(jV) && cV.push(jV);
        let bV = gV;
        if (PV) {
          const VV = fV("classic_worlds"),
            XV = gV.filter((XV => !VV.includes(XV)));
          bV = [...VV, ...XV]
        }
        const kV = [],
          LV = !1 === tV ? [] : bV;
        for (const jV of LV)(0, bX.G)(jV) || kV.includes(jV) || kV.push(jV);
        return {
          recentlyPlayedPublicLobbies: cV,
          recentlyPlayedCustomLobbies: kV
        }
      }(tX.gameNameWithVariation, GV, qX.showWorldsInsteadOfCustomLobbies, qX.canCreateCustomLobbies)), [tX.gameNameWithVariation, GV, qX.showWorldsInsteadOfCustomLobbies, qX.canCreateCustomLobbies]), [MX, AX] = (0, wV.useState)(!0), [yX, xX] = (0, wV.useState)([]), [HX, mX] = (0, wV.useState)(null), [VP, XP] = (0, wV.useState)("explore"), PP = (0, wV.useRef)(!1), tP = (0, wV.useCallback)((VV => {
        (0, nV.unstable_batchedUpdates)((() => {
          UX(VV), hX((XV => ({
            ...zX(VV, BV),
            isFavourite: XV.isFavourite
          })))
        }))
      }), [BV]);
      (0, wV.useEffect)((() => {
        null === jX.b.get("gameEntrySource") && (0, jX.j)("gameInformationPageDirect")
      }), []);
      const pP = (0, wV.useRef)(null);
      (0, wV.useEffect)((() => {
        const VV = VV => {
            pP.current = VV.target instanceof Element ? VV.target.closest("a, button") : null
          },
          XV = VV => {
            "Tab" === VV.key && (pP.current = null)
          };
        return document.addEventListener("pointerdown", VV, !0), document.addEventListener("keydown", XV, !0), () => {
          document.removeEventListener("pointerdown", VV, !0), document.removeEventListener("keydown", XV, !0)
        }
      }), []), (0, CV.d)("Enter", (VV => {
        const XV = VV.target instanceof Element ? VV.target : null;
        if (VV.defaultPrevented || null !== XV && void 0 !== XV && XV.closest("input, textarea, select")) return;
        const PV = null === XV || void 0 === XV ? void 0 : XV.closest("a, button");
        PV && PV !== pP.current || (VV.preventDefault(), TP())
      })), (0, lV.b)(HV.navigateToHomePage);
      const fP = NX.length > 0 || RX.length > 0,
        IP = NX[0],
        SP = !qX.useRejoinLastLobbyButton || 0 === NX.length,
        gP = FX && null === qX.ownerSocialPreviewWithoutLocation,
        jP = hV.getPlayerName() === (null === YX || void 0 === YX || null === (XV = YX.owner) || void 0 === XV ? void 0 : XV.name),
        ZP = null !== (PV = null === (IV = qX.badges.find((VV => "event" === VV.type))) || void 0 === IV ? void 0 : IV.event) && void 0 !== PV ? PV : null,
        cP = SP ? bV.k : bV.d,
        bP = function(VV, XV, PV, tV) {
          const pV = void 0 === XV || PV ? null : tV("homePage:rejoinLobbyNumber", {
            number: XV
          });
          return VV.length > 0 ? {
            target: VV,
            label: tV("general:join"),
            reserveLabel: pV
          } : {
            target: XV,
            label: null !== pV && void 0 !== pV ? pV : tV("general:join"),
            reserveLabel: null
          }
        }(LX, IP, !SP, BV),
        kP = (0, zV.jsx)(cV.h, {
          tooltipInner: (0, zV.jsx)("div", {
            children: BV("homePage:quickPlayInfo")
          }),
          hoverOnly: !0,
          children: (0, zV.jsx)(cP, {
            className: "GameInformationButton",
            padDefaultFocus: SP,
            showPress: !0,
            onClick: () => {
              TP()
            },
            children: (0, zV.jsxs)("div", {
              className: "GameInformationButtonInner",
              children: [SP && (0, zV.jsxs)(zV.Fragment, {
                children: [(0, zV.jsx)(NV.e, {
                  name: "play"
                }), " "]
              }), BV("homePage:quickPlay")]
            })
          })
        });
      (0, wV.useEffect)((() => {
        if (!FX || qV) return;
        let VV = !0;
        const XV = (0, pX.p)(tX.gameNameWithVariation);
        return rV.e.getGame(hV, XV).then((XV => {
          VV && (XV.takenDown ? DX({
            ownGame: XV
          }) : tP(XV))
        })).catch((XV => {
          const PV = null !== (0, rV.h)(XV);
          PV || console.error("Failed to get Custom Game information", XV), VV && (PV ? DX({
            ownGame: null
          }) : (0, HV.navigateToHomePage)())
        })), rV.e.getFavouriteGames(hV).then((PV => {
          VV && hX((VV => ({
            ...VV,
            isFavourite: PV.includes(XV)
          })))
        })).catch((XV => {
          console.error("Failed to get favourite games", XV), VV && dX(!0)
        })), () => {
          VV = !1
        }
      }), [FX, qV, tX.gameNameWithVariation, tP, hV]), (0, wV.useEffect)((() => {
        null !== vX && BX(BV, vX.ownGame)
      }), [vX, BV]);
      const LP = !FX && null === rX;

      function TP(VV) {
        (0, KX.f)(), MV((0, sV.b)(tX.gameNameWithVariation, VV))
      }(0, wV.useEffect)((() => {
        LP && (0, HV.navigateToHomePage)()
      }), [LP]), (0, wV.useEffect)((() => {
        if (!1 === qX.canCreateCustomLobbies) return;
        let VV = !0;
        return null !== qX.showWorldsInsteadOfCustomLobbies && !1 === qV && (AX(!0), rV.e.getFavouriteLobbies(hV).then((VV => {
          mX(VV)
        })), rV.e.getOpenCustomLobbies(hV, {
          gameNameWithVariation: qX.showWorldsInsteadOfCustomLobbies ? "classic" : tX.gameNameWithVariation,
          onlyOwnedLobbies: "owned" === VP,
          onlyFavouriteLobbies: "favourite" === VP
        }).then((XV => {
          VV && (0, nV.unstable_batchedUpdates)((() => {
            xX(XV), AX(!1)
          }))
        })).catch((XV => {
          console.error("Failed to get open custom lobbies", XV), VV && AX(!1)
        }))), () => {
          VV = !1
        }
      }), [qV, tX, VP, qX.showWorldsInsteadOfCustomLobbies, qX.canCreateCustomLobbies, hV]);
      const wP = (0, wV.useCallback)((async VV => {
          try {
            if (!HX) return;
            HX.includes(VV) ? (rV.e.unfavouriteLobby(hV, VV), mX(HX.filter((XV => XV !== VV)))) : (rV.e.favouriteLobby(hV, VV).catch((VV => {
              console.error("Failed to favourite lobby", VV)
            })), mX([...HX, VV]))
          } catch (XV) {
            console.error("Failed to like lobby", XV)
          }
        }), [hV, HX]),
        nP = (null === YX || void 0 === YX ? void 0 : YX.schematicId) === (0, pX.p)(VX.gameNameWithVariation) ? YX : null,
        eP = nP && (0, QV.L)(VX.gameNameWithVariation, (VV => BV(VV)), nP);
      (0, mV.d)(nP && (0, QV.B)(VX.gameNameWithVariation, nP));
      const sP = RV.featureFlags.canUseCustomLobbies && !0 === qX.canCreateCustomLobbies,
        YP = (0, zV.jsx)("div", {
          className: "GameInformationPageContentAnchor",
          children: (0, zV.jsx)(JV, {
            gameNameWithVariation: tX.gameNameWithVariation
          })
        });
      return (0, zV.jsx)(zV.Fragment, {
        children: (0, zV.jsxs)("article", {
          className: LV()("GameInformation", {
            GameInformationFadeIn: GX,
            GameInformationReleaseCountdown: "releaseCountdown" === (null === (kV = qX.countdownInformation) || void 0 === kV ? void 0 : kV.type)
          }),
          children: [eP && (0, zV.jsx)(YV.c, {
            meta: eP
          }), (0, zV.jsxs)("div", {
            className: "GameInformationInner",
            children: [(0, zV.jsxs)("div", {
              className: "GameInformationTop",
              children: [(0, zV.jsxs)("div", {
                className: "GameInformationTopBackgroundContainer",
                children: [(0, zV.jsx)("div", {
                  className: "GameInformationTopBackgroundColor"
                }), (0, zV.jsx)("div", {
                  className: LV()("GameInformationTopBackgroundImage", SV.j),
                  style: (0, SV.f)(JX),
                  children: (0, zV.jsx)(SV.e, {
                    image: JX
                  })
                })]
              }), (0, zV.jsxs)("div", {
                className: "GameInformationTopLeft",
                children: [(0, zV.jsx)(nX.c, {}), (0, zV.jsxs)("div", {
                  className: "GameInformationTopLeftBody",
                  children: [(0, zV.jsxs)("div", {
                    className: "GameInformationHeader",
                    children: [(0, zV.jsxs)("div", {
                      className: LV()("GameInformationHeaderTagList", {
                        GameInformationHeaderTagListPending: gP
                      }),
                      children: [qX.badges.map((VV => (0, zV.jsx)("div", {
                        className: `GameInformationHeaderTag AnimFadeInScaleUp ${VV.type}`,
                        children: (0, zV.jsx)(FV.d, {
                          badge: VV
                        })
                      }, VV.type))), FX && (0, zV.jsx)("div", {
                        className: "GameInformationHeaderTag playerCrafted AnimFadeInScaleUp",
                        children: (0, zV.jsx)(OV.b, {
                          text: (0, tV.bb)({
                            type: "playerCrafted"
                          })
                        })
                      }), qX.category && (0, zV.jsx)("div", {
                        className: "GameInformationHeaderTag CustomGameCategory AnimFadeInScaleUp",
                        children: (0, zV.jsx)(OV.b, {
                          text: [{
                            str: (0, tV.eb)(qX.category).toUpperCase()
                          }]
                        })
                      }), null !== qX.ccu && (0, zV.jsxs)("div", {
                        className: "CustomGameChip CustomGameChipCcu AnimFadeIn",
                        children: [(0, zV.jsx)(NV.e, {
                          name: "user"
                        }), (0, bX.N)(qX.ccu), " online"]
                      }), null !== qX.ownerSocialPreviewWithoutLocation && (0, zV.jsxs)("div", {
                        className: "CustomGameChip CustomGameChipOwner AnimFadeIn",
                        children: [(0, zV.jsx)("span", {
                          children: "Made by"
                        }), (0, zV.jsx)(aV.g, {
                          playerSocialPreview: {
                            ...qX.ownerSocialPreviewWithoutLocation,
                            location: {
                              status: "offline"
                            }
                          },
                          showLocation: !1,
                          linkToProfile: !0
                        })]
                      }), gP && (0, zV.jsxs)("div", {
                        className: "CustomGameChip CustomGameChipOwner",
                        children: [(0, zV.jsx)("span", {
                          children: "Made by"
                        }), (0, zV.jsx)("div", {
                          className: "CustomGameChipOwnerPlaceholder"
                        })]
                      }), null !== qX.favourites && (null !== qX.isFavourite || FX && !WX) && (0, zV.jsx)(bV.v, {
                        onClick: () => {
                          ! function() {
                            if (!0 !== PP.current && (PP.current = !0, null !== qX.isFavourite)) {
                              const VV = (0, pX.p)(tX.gameNameWithVariation);
                              let XV;
                              qX.isFavourite ? (XV = -1, rV.e.unfavouriteGame(hV, VV).catch((VV => {
                                console.error("Failed to get unfavourite game", VV)
                              })).finally((() => {
                                PP.current = !1
                              }))) : (XV = 1, rV.e.favouriteGame(hV, VV).catch((VV => {
                                console.error("Failed to get favourite game", VV)
                              })).finally((() => {
                                PP.current = !1
                              }))), hX((VV => ({
                                ...VV,
                                isFavourite: !VV.isFavourite
                              }))), hX((VV => ({
                                ...VV,
                                favourites: VV.favourites + XV
                              })))
                            }
                          }()
                        },
                        isLiked: null !== (KV = qX.isFavourite) && void 0 !== KV && KV,
                        disabled: null === qX.isFavourite,
                        className: LV()("CustomGameChip AnimFadeIn", {
                          CustomGameChipPending: null === qX.isFavourite
                        })
                      }, null === qX.isFavourite ? "pending" : "known"), FX && !gP && RV.featureFlags.useSocialFeatures && !jP && (0, zV.jsx)(lX.b, {
                        targetType: "customGame",
                        targetId: (0, pX.p)(tX.gameNameWithVariation),
                        className: "CustomGameChip AnimFadeIn"
                      }), (hV.playerHasRank("developer") || hV.playerHasRank("admin") && jP) && (0, zV.jsxs)(bV.k, {
                        className: "CustomGameChip AnimFadeIn",
                        onClick: () => {
                          MV((0, SX.v)((0, IX.d)(tX.gameNameWithVariation, !0)))
                        },
                        children: [(0, zV.jsx)(NV.e, {
                          name: "star-christmas"
                        }), " ", BV("studio:viewInStudio")]
                      }), FX && hV.playerHasRank("developer") && (0, zV.jsxs)(bV.d, {
                        className: "CustomGameChip AnimFadeIn",
                        onClick: () => {
                          (0, kX.d)({
                            schematicId: (0, pX.p)(tX.gameNameWithVariation),
                            canOverride: !0
                          })
                        },
                        children: [(0, zV.jsx)(NV.e, {
                          name: "circle-info"
                        }), " Approval Info"]
                      }), FX && hV.playerHasRank("developer") && (0, zV.jsxs)(bV.d, {
                        className: "CustomGameChip AnimFadeIn",
                        onClick: () => {
                          XX.NotificationProvider.showCustomPopup({
                            body: () => (0, zV.jsx)(wX, {
                              schematicId: (0, pX.p)(tX.gameNameWithVariation),
                              gameName: qX.title
                            }),
                            middleScreenPopupClassName: "FeaturedGamesPopup",
                            onClose: () => {},
                            unlockPointerKey: "featuredGamesPopup"
                          })
                        },
                        children: [(0, zV.jsx)(NV.e, {
                          name: "star"
                        }), " Featured Games"]
                      }), "updateCountdown" === (null === (WV = qX.countdownInformation) || void 0 === WV ? void 0 : WV.type) && (0, zV.jsxs)("div", {
                        className: "CustomGameChip GameChipUpdateCountdown AnimFadeIn",
                        children: [(0, zV.jsxs)("div", {
                          className: "GameChipUpdateCountdownTop",
                          children: ["Update in ", (0, zV.jsx)(EV.c, {
                            toTime: qX.countdownInformation.countdownToTime
                          })]
                        }), (0, zV.jsx)("div", {
                          className: "GameChipUpdateCountdownBottom",
                          children: qX.countdownInformation.previewText
                        })]
                      })]
                    }, gP ? "pending" : "shown"), (0, zV.jsxs)("header", {
                      className: "GameInformationTitle",
                      children: [(0, zV.jsx)("div", {
                        className: "GameInformationTitleAndChips",
                        children: (0, zV.jsxs)("h1", {
                          className: "GameInformationTitleText FullyFancyText",
                          children: [qX.title, " ", qX.variationTitle && (null === (dV = cX.d[tX.gameNameWithVariation]) || void 0 === dV ? void 0 : dV.variationThumbnailUseBigRatio) && (0, zV.jsx)("span", {
                            className: "GameInformationTitleVariation",
                            children: qX.variationTitle
                          })]
                        })
                      }), qX.listedVariations && qX.listedVariations.length > 1 && (0, zV.jsx)("div", {
                        className: LV()("GameInformationVariationList", {
                          GameInformationVariationListBig: null === (iV = cX.d[tX.gameNameWithVariation]) || void 0 === iV ? void 0 : iV.variationThumbnailUseBigRatio
                        }),
                        children: qX.listedVariations.map((VV => {
                          var XV, PV;
                          return (0, zV.jsxs)(oX, {
                            variation: VV,
                            isSelected: tX.gameNameWithVariation === VV,
                            children: [null !== oV && (0, zV.jsx)("div", {
                              className: "GameInformationVariationCCU AnimFadeIn",
                              children: (0, zV.jsxs)("div", {
                                className: "GameInformationVariationCCUInner",
                                children: [(0, zV.jsx)(NV.e, {
                                  name: "user"
                                }), " ", (0, bX.N)(null !== (XV = oV[VV]) && void 0 !== XV ? XV : 0)]
                              })
                            }), (0, zV.jsx)("div", {
                              className: "GameInformationVariationTitle SmallTextBold",
                              children: BV(null !== (PV = cX.d[VV].variationTitle) && void 0 !== PV ? PV : cX.d[VV].title)
                            }), (0, zV.jsx)("div", {
                              className: "ThumbnailBadgesContainer",
                              children: (0, ZV.filterBadges)(cX.d[VV].badges).map((VV => (0, zV.jsx)("div", {
                                className: "ThumbnailBadgeContainer " + VV.type,
                                children: (0, zV.jsx)("div", {
                                  className: "ThumbnailBadgeMain",
                                  children: (0, zV.jsx)(FV.d, {
                                    badge: VV
                                  })
                                })
                              }, VV.type)))
                            })]
                          }, VV)
                        }))
                      })]
                    }), qX.description && (0, zV.jsx)("p", {
                      className: "GameInformationDescription",
                      children: qX.description
                    })]
                  }), (0, zV.jsxs)("div", {
                    className: "GameInformationButtonRows",
                    children: [(0, zV.jsxs)("div", {
                      className: "GameInformationButtonRow GameInformationButtonRowPrimary",
                      children: [!SP && (0, zV.jsx)(cV.h, {
                        tooltipInner: (0, zV.jsx)("div", {
                          children: BV("homePage:rejoinLobbyNumberInfo")
                        }),
                        hoverOnly: !0,
                        children: (0, zV.jsx)(bV.k, {
                          className: "GameInformationButton",
                          padDefaultFocus: !0,
                          showPress: !0,
                          onClick: () => {
                            TP(IP)
                          },
                          children: (0, zV.jsxs)("div", {
                            className: "GameInformationButtonInner",
                            children: [(0, zV.jsx)(NV.e, {
                              name: "play"
                            }), " ", BV("homePage:rejoinLobbyNumber", {
                              number: IP
                            })]
                          })
                        })
                      }), SP && kP]
                    }), (0, zV.jsxs)("div", {
                      className: "GameInformationButtonRow GameInformationButtonRowSecondary",
                      children: [!SP && kP, (0, zV.jsxs)("div", {
                        className: "JoinLobbyContainer",
                        children: [(0, zV.jsx)(NV.e, {
                          name: "magnifying-glass",
                          className: "JoinLobbyInputIcon"
                        }), (0, zV.jsx)(TV.c, {
                          className: "JoinLobbyInput",
                          placeholderText: BV("homePage:lobbyName"),
                          maxLength: bX.J,
                          domRef: sX,
                          onValueChange: VV => {
                            VV = (0, bX.lb)(VV), TX(VV)
                          },
                          onEnter: () => {
                            TP(bP.target)
                          }
                        }), (0, zV.jsx)(bV.d, {
                          className: "JoinLobbyButton",
                          showPress: !0,
                          onClick: () => {
                            TP(bP.target)
                          },
                          children: (0, zV.jsxs)("span", {
                            className: "JoinLobbyButtonLabels",
                            children: [(0, zV.jsx)("span", {
                              children: bP.label
                            }), null !== bP.reserveLabel && (0, zV.jsx)("span", {
                              className: "JoinLobbyButtonLabelReserve",
                              "aria-hidden": "true",
                              children: bP.reserveLabel
                            })]
                          })
                        })]
                      })]
                    }), (0, zV.jsxs)("section", {
                      className: LV()("LobbyCollection RecentLobbyCollection", {
                        LobbyCollectionHidden: !fP
                      }),
                      children: [(0, zV.jsx)("div", {
                        className: "LobbyCollectionHeader RecentLobbyCollectionHeader",
                        children: (0, zV.jsxs)("div", {
                          className: "LobbyCollectionTitle",
                          children: [(0, zV.jsx)(NV.e, {
                            name: "clock-rotate-left"
                          }), fP && (0, zV.jsx)("h2", {
                            className: "VisuallyHidden",
                            children: BV("homePage:recentlyPlayedLobbies")
                          })]
                        })
                      }), (0, zV.jsx)(EX.c, {
                        lobbyGroups: [NX, RX],
                        onLobbyClick: VV => {
                          TP(VV)
                        },
                        keyPrefix: tX.gameNameWithVariation
                      })]
                    })]
                  })]
                })]
              }), qX.description && (0, zV.jsx)("p", {
                className: "GameInformationDescription GameInformationDescriptionBelow",
                children: qX.description
              }), null !== ZP && (0, zV.jsx)(DV, {
                eventName: ZP,
                children: !1
              }), !1]
            }), sP && (0, zV.jsx)("div", {
              className: "GameInformationBottom",
              children: (0, zV.jsxs)("section", {
                className: "LobbyCollection",
                children: [(0, zV.jsxs)("div", {
                  className: LV()("LobbyCollectionHeader", {
                    SandboxWorldsLobbyCollectionHeader: !0 === qX.showWorldsInsteadOfCustomLobbies
                  }),
                  children: [!0 === qX.showWorldsInsteadOfCustomLobbies && (0, zV.jsxs)("h2", {
                    className: "LobbyCollectionTitle",
                    children: [(0, zV.jsx)(NV.e, {
                      name: "planet-ringed",
                      kit: "duotone"
                    }), (0, zV.jsxs)("div", {
                      className: "LobbyCollectionTitleText",
                      children: [(0, zV.jsx)("div", {
                        className: "LobbyCollectionTitleTextBackground"
                      }), BV("game:worlds")]
                    })]
                  }), !1 === qX.showWorldsInsteadOfCustomLobbies && (0, zV.jsxs)("h2", {
                    className: "LobbyCollectionTitle",
                    children: [(0, zV.jsx)(NV.e, {
                      name: "joystick"
                    }), (0, zV.jsxs)("div", {
                      className: "LobbyCollectionTitleText",
                      children: [(0, zV.jsx)("div", {
                        className: "LobbyCollectionTitleTextBackground"
                      }), BV("homePage:customLobbies")]
                    })]
                  }), (0, zV.jsx)(bV.N, {
                    onClick: () => {
                      XP("explore")
                    },
                    active: "explore" === VP,
                    children: BV("general:explore")
                  }), (0, zV.jsx)(bV.N, {
                    onClick: () => {
                      XP("favourite")
                    },
                    active: "favourite" === VP,
                    children: BV("homePage:favouriteLobbies")
                  }), (0, zV.jsx)(bV.N, {
                    onClick: () => {
                      XP("owned")
                    },
                    active: "owned" === VP,
                    children: BV("homePage:ownedLobbies")
                  })]
                }), (0, zV.jsxs)("div", {
                  className: "CustomLobbyList",
                  children: [(0, zV.jsxs)("div", {
                    className: "CustomLobbyListInner",
                    children: [(0, zV.jsx)(eX.b, {
                      label: "Create",
                      onClick: () => {
                        XX.NotificationProvider.showCustomPopup({
                          body: VV => (0, zV.jsx)(PX.CreateCustomLobby, {
                            gameNameWithVariation: tX.gameNameWithVariation,
                            close: VV
                          }),
                          middleScreenPopupClassName: "CreateCustomLobbyPopup"
                        })
                      }
                    }), !0 === MX && (0, zV.jsx)(eX.h, {}), !1 === MX && (0, zV.jsx)(CX, {
                      customLobbies: yX,
                      favouriteLobbies: HX,
                      toggleLikeLobby: wP,
                      showReport: RV.featureFlags.useSocialFeatures && "owned" !== VP
                    })]
                  }), YP]
                })]
              })
            })]
          }), !sP && YP]
        })
      })
    }

    function oX(VV) {
      let {
        variation: XV,
        isSelected: PV,
        children: tV
      } = VV;
      const gV = cX.d[XV],
        ZV = (0, fV.i)(XV, (0, fV.m)(gV)),
        cV = (0, pV.d)(ZV),
        bV = (0, IV.f)([(0, fV.h)(XV, (0, fV.e)(gV))]);
      return (0, zV.jsxs)(HV.LinkPreserveSearch, {
        to: (0, QV.B)(XV),
        replace: !0,
        className: LV()("GameInformationVariation", SV.j, {
          SelectedGameInformationVariation: PV
        }),
        onClick: VV => {
          if (!(0, VX.d)(VV)) return;
          const PV = (0, eV.i)(XV);
          jV.l.setItem(PV, XV)
        },
        onMouseEnter: bV.start,
        onMouseLeave: bV.cancel,
        onFocus: bV.start,
        onBlur: bV.cancel,
        style: (0, SV.f)(cV),
        children: [(0, zV.jsx)(SV.e, {
          image: cV
        }), tV]
      })
    }
  },
  7978: (VV, XV, PV) => {
    PV.d(XV, {
      d: () => eV
    });
    var tV = PV(70),
      pV = PV(1736),
      fV = PV(1786),
      IV = PV(2609),
      SV = PV(1270),
      gV = PV(1593),
      jV = PV(1646),
      ZV = PV(1596),
      cV = PV(1250),
      bV = PV.n(cV),
      kV = PV(7972),
      LV = PV(1452);

    function TV(VV) {
      let {
        info: XV,
        className: PV
      } = VV;
      const {
        statusText: tV,
        rowText: pV
      } = (0, kV.i)();
      return (0, LV.jsxs)("div", {
        className: bV()("GameApprovalInfoDetails", PV),
        children: [(0, LV.jsxs)("div", {
          className: bV()("GameApprovalInfoSummary", XV.overallPassed ? "Passed" : "Failed"),
          children: [(0, LV.jsx)(ZV.e, {
            name: XV.overallPassed ? "circle-check" : "circle-xmark"
          }), (0, LV.jsx)("span", {
            children: tV(XV.status)
          })]
        }), XV.rows.length > 0 && (0, LV.jsx)("div", {
          className: "GameApprovalInfoRows",
          children: XV.rows.map((VV => {
            const {
              label: XV,
              value: PV
            } = pV(VV);
            return (0, LV.jsxs)("div", {
              className: bV()("GameApprovalInfoRow", VV.passed ? "Passed" : "Failed"),
              children: [(0, LV.jsx)(ZV.e, {
                name: VV.passed ? "check" : "xmark"
              }), (0, LV.jsxs)("div", {
                className: "GameApprovalInfoRowText",
                children: [(0, LV.jsx)("div", {
                  className: "GameApprovalInfoRowLabel",
                  children: XV
                }), null !== PV && (0, LV.jsx)("div", {
                  className: "GameApprovalInfoRowValue",
                  children: PV
                })]
              })]
            }, VV.kind)
          }))
        })]
      })
    }
    var wV = PV(1338),
      nV = PV(1634);

    function eV(VV) {
      nV.NotificationProvider.showCustomPopup({
        body: () => (0, LV.jsx)(sV, {
          ...VV
        }),
        middleScreenPopupClassName: "ApprovalInfoPopup",
        onClose: () => {},
        unlockPointerKey: "approvalInfoPopup"
      })
    }

    function sV(VV) {
      let {
        schematicId: XV,
        canOverride: PV,
        onApprovalChanged: cV
      } = VV;
      const {
        t: bV
      } = (0, wV.F)(), {
        userContext: kV
      } = (0, SV.d)(), nV = (0, IV.b)(), [eV, sV] = (0, tV.useState)(null), [YV, UV] = (0, tV.useState)(null), [CV, lV] = (0, tV.useState)(!1), EV = (0, tV.useCallback)((() => {
        UV(null), fV.e.getGameApprovalInfo(kV, XV).then((VV => {
          nV.current && sV(VV)
        })).catch((VV => {
          console.error("Failed to get game approval info", VV), nV.current && UV(bV("studio:approvalLoadFailed"))
        }))
      }), [kV, XV, nV, bV]);
      (0, tV.useEffect)((() => {
        EV()
      }), [EV]);
      const OV = VV => {
        CV || (lV(!0), fV.e.setGameApproval(kV, XV, VV).then((() => {
          null === cV || void 0 === cV || cV(), nV.current && EV()
        })).catch((VV => {
          console.error("Failed to set game approval", VV)
        })).finally((() => {
          nV.current && lV(!1)
        })))
      };
      return (0, LV.jsxs)("div", {
        className: "ApprovalInfoPopupBody",
        children: [(0, LV.jsx)("h1", {
          className: "ApprovalInfoPopupTitle",
          children: bV("studio:approvalTitle")
        }), !eV && !YV && (0, LV.jsx)("div", {
          className: "ApprovalInfoPopupLoader",
          children: (0, LV.jsx)(gV.d, {})
        }), YV && (0, LV.jsx)("div", {
          className: "ApprovalInfoPopupError",
          children: YV
        }), eV && (0, LV.jsxs)(LV.Fragment, {
          children: [(0, LV.jsx)(TV, {
            info: eV
          }), PV && (0, LV.jsxs)("div", {
            className: "ApprovalInfoPopupActions",
            children: [!0 !== eV.manualOverride && (0, LV.jsx)(jV.h, {
              tooltipInner: (0, LV.jsx)("div", {
                children: bV("studio:approvalApproveTooltip")
              }),
              children: (0, LV.jsxs)(pV.k, {
                className: "ApprovalInfoPopupActionButton",
                onClick: () => {
                  OV(!0)
                },
                disabled: CV,
                children: [(0, LV.jsx)(ZV.e, {
                  name: "check"
                }), " ", bV("studio:approvalApprove")]
              })
            }), !1 !== eV.manualOverride && (0, LV.jsx)(jV.h, {
              tooltipInner: (0, LV.jsx)("div", {
                children: bV("studio:approvalDenyTooltip")
              }),
              children: (0, LV.jsxs)(pV.I, {
                className: "ApprovalInfoPopupActionButton",
                onClick: () => {
                  OV(!1)
                },
                disabled: CV,
                children: [(0, LV.jsx)(ZV.e, {
                  name: "xmark"
                }), " ", bV("studio:approvalDeny")]
              })
            }), null !== eV.manualOverride && (0, LV.jsx)(jV.h, {
              tooltipInner: (0, LV.jsx)("div", {
                children: bV("studio:approvalClearOverrideTooltip")
              }),
              children: (0, LV.jsxs)(pV.d, {
                className: "ApprovalInfoPopupActionButton",
                onClick: () => {
                  OV(null)
                },
                disabled: CV,
                children: [(0, LV.jsx)(ZV.e, {
                  name: "arrows-rotate"
                }), " ", bV("studio:approvalClearOverride")]
              })
            })]
          })]
        })]
      })
    }
  },
  7972: (VV, XV, PV) => {
    PV.d(XV, {
      e: () => SV,
      i: () => IV
    });
    var tV = PV(411),
      pV = PV(1338);
    const fV = {
      manuallyApproved: "studio:approvalStatusManuallyApproved",
      manuallyAndAutoApproved: "studio:approvalStatusManuallyAndAutoApproved",
      manuallyDenied: "studio:approvalStatusManuallyDenied",
      autoApproved: "studio:approvalStatusAutoApproved",
      notApproved: "studio:approvalStatusNotApproved",
      notIndexed: "studio:approvalStatusNotIndexed"
    };

    function IV() {
      const {
        t: VV,
        selectedLanguage: XV
      } = (0, pV.F)();
      return {
        statusText: XV => VV(fV[XV]),
        rowText: PV => {
          const fV = (VV, PV) => (0, tV.kb)((0, pV.u)(XV.code, VV), 0, PV),
            IV = (XV, PV) => null === PV ? XV : VV("studio:approvalWithMinDays", {
              value: XV,
              days: PV
            });
          switch (PV.kind) {
            case "ownerAccountAge": {
              const XV = PV.ownerIsLoggedIn ? "studio:approvalAccountAgeLoggedIn" : "studio:approvalAccountAgeNotLoggedIn";
              return {
                label: VV("studio:approvalAccountAgeLabel"),
                value: IV(VV(XV, {
                  age: fV(XV, PV.accountAgeMs)
                }), PV.minAccountAgeDays)
              }
            }
            case "sinceUnbannedOrUnmuted":
              return {
                label: VV("studio:approvalSinceUnbannedLabel"), value: IV(fV("studio:approvalSinceUnbannedLabel", PV.sinceMs), PV.minDays)
              };
            case "reportHold": {
              const {
                detail: XV
              } = PV;
              if (null === XV) return {
                label: VV("studio:approvalUnderInvestigation"),
                value: null
              };
              const tV = XV.weightedReporters.toFixed(1),
                pV = XV.threshold.toFixed(1),
                IV = VV("studio:approvalReportHoldLabel", {
                  hours: XV.windowHours
                });
              if (null === XV.heldUntil) return {
                label: IV,
                value: VV("studio:approvalReportHoldValue", {
                  weightedReporters: tV,
                  threshold: pV
                })
              };
              const SV = "studio:approvalReportHoldValueHeld";
              return {
                label: IV,
                value: VV(SV, {
                  weightedReporters: tV,
                  threshold: pV,
                  time: fV(SV, XV.heldUntil - Date.now())
                })
              }
            }
          }
        }
      }
    }

    function SV(VV) {
      return null === VV.manualOverride && VV.rows.some((VV => "reportHold" === VV.kind && !VV.passed))
    }
  },
  36501: (VV, XV, PV) => {
    PV.d(XV, {
      b: () => fV
    });
    var tV = PV(70),
      pV = PV(5249);

    function fV() {
      const [VV, XV] = (0, tV.useState)(!1);
      return (0, tV.useLayoutEffect)((() => {
        let VV = !0;
        return (0, pV.d)().then((() => {
          VV && XV(!0)
        })), () => {
          VV = !1
        }
      }), []), VV
    }
  },
  10694: (VV, XV, PV) => {
    PV.d(XV, {
      b: () => wV,
      d: () => nV
    });
    var tV = PV(185),
      pV = PV(219),
      fV = PV(1232),
      IV = PV(1239),
      SV = PV(1379),
      gV = PV(2298),
      jV = PV(3631),
      ZV = PV(1786),
      cV = PV(1634),
      bV = PV(1272),
      kV = PV(10700),
      LV = PV(1799),
      TV = PV(1826);

    function wV(VV, XV) {
      const PV = !0 === XV.debugResult.gameRefused,
        fV = PV || XV.code === tV.m.REQUEST_TO_MATCHMAKING ? (0, kV.f)(XV.message) : null;
      if (null !== fV) return UV(VV, VV((0, kV.k)(fV)), VV(kV.h[fV])), !0;
      if (PV) return async function(VV) {
        const {
          gameNameWithVariation: XV,
          lobbyName: PV,
          shownLobbyName: tV
        } = gV.gameBridge.latest("connectedGame"), pV = "classic" === XV && (0, SV.A)(PV) ? tV : await (0, jV.e)(VV, XV, PV);
        return "" !== pV ? VV("general:cantJoinGame", {
          game: pV
        }) : VV("general:cantJoinThisGame")
      }(VV).then((PV => {
        UV(VV, PV, XV.message)
      })), !0;
      const {
        joinFailure: IV
      } = XV.debugResult, ZV = "refused" === (null === IV || void 0 === IV ? void 0 : IV.at) ? IV.code : null;
      return ZV === pV.b.schematicNotPublished.code ? (async function(VV, XV) {
        const PV = eV(),
          tV = await YV(PV);
        if (null === tV || tV.gamePublished) return void UV(VV, VV("general:cantJoinThisGame"), XV);
        await sV(VV, "rocket-launch", VV("studio:gameNotPublishedTitle", {
          game: tV.name
        }), VV("studio:publishInStudio"), PV)
      }(VV, XV.message), !0) : (ZV === pV.b.schematicBanned.code || ZV === pV.b.customGameTakenDown.code) && (YV(eV()).then((XV => {
        nV(VV, XV)
      })), !0)
    }

    function nV(VV, XV) {
      !0 !== (null === XV || void 0 === XV ? void 0 : XV.takenDown) ? UV(VV, VV("general:cantJoinThisGame"), pV.b.customGameTakenDown.text) : sV(VV, "lock", VV("studio:gameTakenDownTitle", {
        game: XV.name
      }), VV("studio:viewInStudio"), XV.schematicId)
    }

    function eV() {
      return (0, fV.p)(gV.gameBridge.latest("connectedGame").gameNameWithVariation)
    }
    async function sV(VV, XV, PV, tV, pV) {
      !0 === await cV.NotificationProvider.showPromptPopup({
        icon: XV,
        title: PV,
        confirmText: tV,
        cancelText: VV("general:cancel")
      }).getResult() && (0, LV.navigatePreserveSearch)((0, TV.v)((0, IV.b)(pV), "manage"))
    }
    async function YV(VV) {
      try {
        return await ZV.e.getGame(await bV.userContextManager.getCurrentUserContext(), VV, !0)
      } catch (XV) {
        return (0, ZV.g)(XV) || console.error(`Failed to get game ${VV}`, XV), null
      }
    }

    function UV(VV, XV, PV) {
      cV.NotificationProvider.showPromptPopup({
        icon: "lock",
        title: XV,
        subtitle: PV,
        confirmText: VV("general:ok"),
        cancelText: ""
      })
    }
  },
  10733: (VV, XV, PV) => {
    PV.d(XV, {
      e: () => IV
    });
    var tV = PV(1579),
      pV = PV(1379),
      fV = PV(674);

    function IV(VV) {
      return VV = function(VV, XV) {
        var PV;
        const tV = new URLSearchParams(XV),
          pV = tV.get("lobby"),
          fV = tV.get("vm"),
          IV = null !== (PV = pV) && void 0 !== PV ? PV : VV.lobbyName,
          SV = null !== fV && void 0 !== fV ? fV : VV.directJoinVmUrl;
        if (IV === VV.lobbyName && SV === VV.directJoinVmUrl) return VV;
        return {
          ...VV,
          lobbyName: IV,
          directJoinVmUrl: SV
        }
      }(VV, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ""), VV = function(VV) {
        if ((0, fV.K)(VV.directJoinVmUrl)) return VV;
        const XV = (0, pV.W)(VV.directJoinVmUrl);
        null === XV && (VV.directJoinVmUrl = void 0);
        return VV
      }(VV = function(VV) {
        if ((0, fV.K)(VV.gameNameWithVariation)) return VV;
        return VV.gameNameWithVariation = (0, tV.j)(VV.gameNameWithVariation), VV
      }(VV))
    }
  },
  10700: (VV, XV, PV) => {
    PV.d(XV, {
      c: () => fV,
      e: () => IV,
      f: () => SV,
      h: () => jV,
      k: () => gV
    });
    var tV = PV(219),
      pV = PV(5944);

    function fV(VV) {
      return IV(VV) === tV.b.gameOrPluginOnPlayerAuthRejected.code
    }

    function IV(VV) {
      return "object" === typeof VV && null !== VV ? VV.code : void 0
    }

    function SV(VV) {
      var XV;
      return null !== (XV = Object.keys(pV.b).find((XV => pV.b[XV] === VV))) && void 0 !== XV ? XV : null
    }

    function gV(VV) {
      return "notWhitelisted" === VV ? "customLobby:cantJoinNotWhitelistedTitle" : "customLobby:cantJoinWorld"
    }
    const jV = {
      private: "customLobby:cantJoinPrivate",
      notWhitelisted: "customLobby:cantJoinNotWhitelisted",
      banned: "customLobby:cantJoinBanned",
      adminLocked: "customLobby:cantJoinAdminLocked"
    }
  },
  39164: (VV, XV, PV) => {
    PV.d(XV, {
      e: () => pV,
      i: () => tV
    });
    const tV = "skyblockSkills",
      pV = "skills_test_gym"
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);