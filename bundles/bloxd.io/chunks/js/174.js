export const id = 174;
export const ids = [174];
export const modules = {
  13087: (OO, DO, MO) => {
    MO.d(DO, {
      b: () => CO
    });
    var TO = MO(1564),
      SO = MO(1339),
      HO = MO(1348),
      IO = MO.n(HO),
      uO = MO(63),
      kO = MO(1989),
      aO = MO(4925),
      QO = MO(1489),
      LO = MO(3994),
      gO = MO(1951),
      zO = MO(4848),
      EO = MO(4557),
      PO = MO(4987),
      xO = MO(1410),
      XO = MO(1386);
    const pO = 15e3,
      wO = 2500;

    function CO(OO) {
      var DO;
      let {
        eventName: MO,
        inPlace: HO = !1,
        children: CO
      } = OO;
      const {
        t: KO
      } = (0, QO.E)(), UO = SO.e[MO], [sO, AO] = (0, uO.useState)((() => Date.now() >= UO.endsAt.getTime())), [RO, jO] = (0, uO.useState)("overall"), eO = function(OO, DO) {
        const {
          userContext: MO,
          isUserContextUpdating: TO
        } = (0, xO.d)(), SO = `${OO}:${DO}`, [HO, IO] = (0, uO.useState)({
          requestKey: SO,
          leaderboard: {
            status: "loading"
          }
        });
        return (0, uO.useEffect)((() => {
          if (TO) return;
          let HO, uO = !1;
          const aO = async () => {
            if ("visible" === document.visibilityState) try {
              const TO = await kO.d.getGameEventLeaderboard(MO, {
                event: OO,
                scope: DO
              });
              uO || IO({
                requestKey: SO,
                leaderboard: {
                  status: "loaded",
                  leaderboard: TO
                }
              })
            } catch {
              uO || IO((OO => OO.requestKey === SO && "loaded" === OO.leaderboard.status ? OO : {
                requestKey: SO,
                leaderboard: {
                  status: "unavailable"
                }
              }))
            }
            uO || (HO = setTimeout(aO, pO))
          };
          return aO(), () => {
            uO = !0, clearTimeout(HO)
          }
        }), [OO, DO, SO, MO, TO]), HO.requestKey === SO ? HO.leaderboard : {
          status: "loading"
        }
      }(MO, RO), yO = function(OO) {
        const DO = (0, uO.useRef)(null),
          MO = (0, uO.useRef)(0),
          TO = (0, uO.useRef)(),
          [SO, HO] = (0, uO.useState)({});
        return (0, uO.useEffect)((() => {
          const SO = null === OO || void 0 === OO ? void 0 : OO.entries;
          if (!SO) return;
          const IO = new Map(SO.map((OO => [OO.player.name, OO.value]))),
            uO = DO.current;
          if (DO.current = IO, null === uO) return;
          const kO = {};
          for (const [OO, DO] of IO) {
            const TO = uO.get(OO);
            void 0 !== TO && DO > TO && (kO[OO] = {
              amount: DO - TO,
              key: MO.current++
            })
          }
          0 !== Object.keys(kO).length && (HO(kO), clearTimeout(TO.current), TO.current = setTimeout((() => {
            HO({})
          }), wO))
        }), [OO]), (0, uO.useEffect)((() => () => {
          clearTimeout(TO.current)
        }), []), SO
      }("loaded" === eO.status ? eO.leaderboard : null), iO = function(OO) {
        const [DO, MO] = (0, uO.useState)(null), TO = "loaded" === OO.status ? OO.leaderboard.goalProgress : void 0;
        return (0, uO.useEffect)((() => {
          TO && MO(TO)
        }), [TO]), DO
      }(eO), YO = LO.f[`profileEffect_${UO.prizePack}`], WO = YO ? null : (0, aO.d)(UO.prizePack);
      if (sO) return null;
      const fO = "loaded" === eO.status ? eO.leaderboard : null,
        NO = null !== (DO = null === fO || void 0 === fO ? void 0 : fO.entries) && void 0 !== DO ? DO : null,
        lO = null !== fO && void 0 !== fO && fO.own && null !== NO && !NO.some((OO => OO.isOwn)) ? fO.own : null;
      return (0, XO.jsx)("section", {
        className: IO()("GameEventPanel", "AnimFadeIn", {
          GameEventPanelInPlace: HO
        }),
        children: (0, XO.jsxs)(TO.b, {
          level: 3,
          size: "medium",
          className: "GameEventPanelCard",
          children: [(0, XO.jsxs)("div", {
            className: "GameEventPanelInfo",
            children: [(0, XO.jsxs)("div", {
              className: "GameEventPanelStatus",
              children: [(0, XO.jsxs)("span", {
                className: "GameEventPanelLive",
                children: [(0, XO.jsx)("span", {
                  className: "GameEventPanelLiveDot"
                }), KO("gameEvents:live")]
              }), (0, XO.jsxs)("span", {
                className: "GameEventPanelEndsIn",
                children: [KO("gameEvents:endsIn"), (0, XO.jsx)(EO.e, {
                  toTime: UO.endsAt,
                  onReachEndOfCountdown: () => {
                    AO(!0)
                  }
                })]
              })]
            }), (0, XO.jsx)("h2", {
              className: "GameEventPanelTitle",
              children: KO(UO.titleKey)
            }), UO.descriptionKey && (0, XO.jsx)("p", {
              className: "GameEventPanelDescription",
              children: KO(UO.descriptionKey)
            }), (0, XO.jsxs)("div", {
              className: "GameEventPanelPrize",
              children: [(0, XO.jsxs)("div", {
                className: "GameEventPanelPrizeSummary",
                children: [(YO || WO) && (0, XO.jsxs)("div", {
                  className: "GameEventPanelPrizePreview",
                  children: [YO && (0, XO.jsx)(YO, {}), WO && (0, XO.jsx)("img", {
                    className: "GameEventPanelPrizeImage",
                    src: WO,
                    alt: ""
                  })]
                }), (0, XO.jsxs)("div", {
                  className: "GameEventPanelPrizeText",
                  children: [(0, XO.jsx)("div", {
                    className: "GameEventPanelPrizeLabel",
                    children: KO("gameEvents:prize")
                  }), (0, XO.jsx)("div", {
                    className: "GameEventPanelPrizeName",
                    children: KO(UO.prizeNameKey)
                  })]
                })]
              }), (0, XO.jsx)(ZO, {
                event: UO,
                progress: iO
              })]
            })]
          }), (0, XO.jsxs)("div", {
            className: "GameEventPanelLeaderboard",
            children: [(0, XO.jsxs)("div", {
              className: "GameEventPanelLeaderboardHeader",
              children: [(0, XO.jsx)("h3", {
                className: "GameEventPanelLeaderboardTitle",
                children: KO(UO.leaderboard.titleKey)
              }), (0, XO.jsx)(PO.c, {
                ariaLabel: KO("gameEvents:leaderboardScope"),
                options: SO.d.map((OO => ({
                  value: OO,
                  label: KO(`gameEvents:${OO}Scope`)
                }))),
                value: RO,
                onChange: jO
              })]
            }), "loading" === eO.status && (0, XO.jsx)("div", {
              className: "GameEventPanelLeaderboardLoader AnimFadeIn",
              children: (0, XO.jsx)(gO.c, {})
            }), ("unavailable" === eO.status || "loaded" === eO.status && null === NO) && (0, XO.jsx)("div", {
              className: "GameEventPanelLeaderboardMessage",
              children: KO("gameEvents:leaderboardUnavailable")
            }), null !== NO && 0 === NO.length && (0, XO.jsx)("div", {
              className: "GameEventPanelLeaderboardMessage",
              children: KO("friends" === RO ? "gameEvents:friendsLeaderboardEmpty" : "gameEvents:leaderboardEmpty")
            }), null !== NO && NO.length > 0 && (0, XO.jsx)("ol", {
              className: "GameEventPanelRows",
              children: NO.map((OO => {
                const DO = yO[OO.player.name];
                return (0, XO.jsxs)("li", {
                  className: IO()("GameEventPanelRow", {
                    GameEventPanelRowOwn: OO.isOwn,
                    GameEventPanelRowTop: OO.rank <= 3
                  }),
                  children: [(0, XO.jsxs)("span", {
                    className: "GameEventPanelRank",
                    children: ["#", OO.rank]
                  }), (0, XO.jsx)("div", {
                    className: "GameEventPanelPlayer",
                    children: (0, XO.jsx)(zO.h, {
                      playerSocialPreview: {
                        ...OO.player,
                        location: {
                          status: "offline"
                        }
                      },
                      showLocation: !1
                    })
                  }), void 0 !== DO && (0, XO.jsxs)("span", {
                    className: "GameEventPanelGain",
                    children: ["+", DO.amount.toLocaleString()]
                  }, DO.key), (0, XO.jsx)("span", {
                    className: "GameEventPanelScore",
                    children: OO.value.toLocaleString()
                  })]
                }, OO.player.name)
              }))
            }), lO && (0, XO.jsxs)("div", {
              className: "GameEventPanelRow GameEventPanelRowOwn GameEventPanelOwnRow",
              children: [(0, XO.jsxs)("span", {
                className: "GameEventPanelRank",
                children: ["#", lO.rank.toLocaleString()]
              }), (0, XO.jsx)("span", {
                className: "GameEventPanelPlayer",
                children: KO("gameEvents:yourPlace")
              }), (0, XO.jsx)("span", {
                className: "GameEventPanelScore",
                children: lO.value.toLocaleString()
              })]
            })]
          }), CO]
        })
      })
    }

    function ZO(OO) {
      let {
        event: DO,
        progress: MO
      } = OO;
      const {
        t: TO
      } = (0, QO.E)(), SO = null !== MO && DO.prizeGoals.some(((OO, DO) => MO[DO] >= OO.target));
      let HO = 1 === DO.prizeGoals.length ? "gameEvents:goalHeading" : "gameEvents:goalsHeading";
      return SO && (HO = "gameEvents:prizeEarned"), (0, XO.jsxs)("div", {
        className: "GameEventPanelGoals",
        children: [(0, XO.jsx)("div", {
          className: "GameEventPanelGoalsHeading",
          children: TO(HO)
        }), (0, XO.jsx)("div", {
          className: "GameEventPanelGoalRow",
          children: DO.prizeGoals.map(((OO, DO) => {
            const SO = null === MO ? null : Math.min(MO[DO], OO.target);
            return (0, XO.jsxs)(uO.Fragment, {
              children: [DO > 0 && (0, XO.jsx)("div", {
                className: "GameEventPanelGoalsOr",
                children: TO("gameEvents:goalsOr")
              }), (0, XO.jsxs)("div", {
                className: IO()("GameEventPanelGoal", {
                  GameEventPanelGoalDone: SO === OO.target
                }),
                children: [(0, XO.jsx)("span", {
                  className: "GameEventPanelGoalLabel",
                  children: TO(OO.labelKey)
                }), (0, XO.jsxs)("div", {
                  className: "GameEventPanelGoalBar",
                  children: [(0, XO.jsx)("div", {
                    className: "GameEventPanelGoalBarFill",
                    style: {
                      width: (null !== SO && void 0 !== SO ? SO : 0) / OO.target * 100 + "%"
                    }
                  }), null !== SO && (0, XO.jsxs)("span", {
                    className: "GameEventPanelGoalCount",
                    children: [SO.toLocaleString(), " / ", OO.target.toLocaleString()]
                  })]
                })]
              })]
            }, OO.board)
          }))
        })]
      })
    }
  },
  13079: (OO, DO, MO) => {
    MO.r(DO), MO.d(DO, {
      default: () => ND
    });
    var TO = MO(1564),
      SO = MO(383),
      HO = MO(5102),
      IO = MO(5038),
      uO = MO(5121),
      kO = MO(6510),
      aO = MO(1489),
      QO = MO(27),
      LO = MO(2341),
      gO = MO(1812),
      zO = MO(1940),
      EO = MO(1348),
      PO = MO.n(EO),
      xO = MO(2236),
      XO = MO(63),
      pO = MO(80),
      wO = MO(3073),
      CO = MO(107),
      ZO = MO(2116),
      KO = MO(1410),
      UO = MO(6336),
      sO = MO(7008),
      AO = MO(4557),
      RO = MO(2558),
      jO = MO(6488),
      eO = MO(13087),
      yO = MO(4464),
      iO = MO(1386);

    function YO(OO) {
      var DO;
      let {
        leaderboard: MO,
        children: TO
      } = OO;
      const SO = null === (DO = (0, yO.n)()) || void 0 === DO ? void 0 : DO.gameSide;
      return void 0 === SO ? (0, iO.jsx)(iO.Fragment, {
        children: TO
      }) : (0, iO.jsx)(SO, {
        leaderboard: MO,
        children: TO
      })
    }
    var WO = MO(2034),
      fO = MO(2090),
      NO = MO(1326),
      lO = MO(1192),
      dO = MO(6472);

    function qO(OO) {
      let {
        gameNameWithVariation: DO
      } = OO;
      const MO = (0, WO.E)(DO),
        [TO, SO] = (0, XO.useState)(null);
      if ((0, XO.useEffect)((() => {
          if (!MO) return;
          let OO = !0;
          return (0, fO.f)(MO).then((DO => {
            OO && SO(DO)
          })).catch((OO => {
            console.error(`Failed to load the page copy for ${MO.name}`, OO)
          })), () => {
            OO = !1
          }
        }), [MO]), !MO || !TO || TO.name !== MO.name) return null;
      const HO = (0, fO.c)(TO),
        IO = new Set((0, NO.e)((0, lO.k)()).map((OO => (0, WO.w)(OO)))),
        uO = TO.similarGames.filter((OO => IO.has((0, WO.w)(OO))));
      return (0, iO.jsx)("div", {
        className: "GamePageContent",
        children: (0, iO.jsxs)("div", {
          className: "GamePageContentColumns",
          children: [(0, iO.jsxs)("section", {
            className: "GamePageContentSection",
            children: [(0, iO.jsx)("h2", {
              children: HO.whatIs
            }), TO.whatIs.map((OO => (0, iO.jsx)("p", {
              children: OO
            }, OO)))]
          }), (0, iO.jsxs)("section", {
            className: "GamePageContentSection",
            children: [(0, iO.jsx)("h2", {
              children: HO.howToPlay
            }), TO.howToPlay.map((OO => (0, iO.jsx)("p", {
              children: OO
            }, OO)))]
          }), (0, iO.jsxs)("section", {
            className: "GamePageContentSection",
            children: [(0, iO.jsx)("h2", {
              children: HO.features
            }), (0, iO.jsx)("ul", {
              children: TO.features.map((OO => (0, iO.jsx)("li", {
                children: OO
              }, OO)))
            })]
          }), (0, iO.jsxs)("aside", {
            className: "GamePageContentSection",
            children: [(0, iO.jsx)("h2", {
              children: HO.tips
            }), (0, iO.jsx)("ul", {
              children: TO.tips.map((OO => (0, iO.jsx)("li", {
                children: OO
              }, OO)))
            })]
          }), (0, iO.jsxs)("section", {
            className: "GamePageContentSection GamePageContentFaq",
            children: [(0, iO.jsx)("h2", {
              children: HO.faq
            }), TO.faq.map((OO => {
              let {
                question: DO,
                answer: MO
              } = OO;
              return (0, iO.jsxs)("div", {
                className: "GamePageContentFaqItem",
                children: [(0, iO.jsx)("h3", {
                  children: DO
                }), (0, iO.jsx)("p", {
                  children: MO
                })]
              }, DO)
            }))]
          }), uO.length > 0 && (0, iO.jsxs)("nav", {
            className: "GamePageContentSection GamePageContentSimilarGamesSection",
            children: [(0, iO.jsx)("h2", {
              children: HO.similarGames
            }), (0, iO.jsx)("ul", {
              className: "GamePageContentSimilarGames",
              children: uO.map((OO => (0, iO.jsx)("li", {
                children: (0, iO.jsx)(dO.h, {
                  source: {
                    type: "game",
                    gameNameWithVariation: OO
                  },
                  entrySource: "other",
                  gameWidth: "100%",
                  useLongRatio: !0
                })
              }, OO)))
            })]
          })]
        })
      })
    }
    var hO = MO(1951),
      rO = MO(1844),
      cO = MO(96),
      JO = MO(1989),
      BO = MO(1415),
      mO = MO(13092),
      FO = MO(2178),
      tO = MO(2014),
      oO = MO(2005),
      vO = MO(2107),
      VO = MO(1366),
      bO = MO(1804),
      GO = MO(3036),
      nO = MO(4848),
      OD = MO(702),
      DD = MO(685),
      MD = MO(390),
      TD = MO(1309),
      SD = MO(2028),
      HD = MO(1158),
      ID = MO(1155),
      uD = MO(13),
      kD = MO(4432),
      aD = MO(111),
      QD = MO(4418),
      LD = MO(372),
      gD = MO(9494),
      zD = MO(2951),
      ED = MO(1602);

    function PD(OO) {
      let {
        preview: DO,
        isBroken: MO
      } = OO;
      const TO = null === DO ? null : (0, IO.f)(DO, "small"),
        SO = (0, HO.h)(null !== TO && void 0 !== TO ? TO : IO.q);
      return null === DO ? (0, iO.jsx)("div", {
        className: PO()("FeaturedGamesPopupSlotThumbnail FeaturedGamesPopupSlotThumbnailEmpty", {
          FeaturedGamesPopupSlotThumbnailBroken: MO
        }),
        children: (0, iO.jsx)(rO.b, {
          name: MO ? "triangle-exclamation" : "star"
        })
      }) : (0, iO.jsx)("div", {
        className: PO()("FeaturedGamesPopupSlotThumbnail", kO.i),
        style: (0, kO.e)(SO),
        role: "img",
        "aria-label": DO.name,
        children: (0, iO.jsx)(kO.d, {
          image: SO
        })
      })
    }

    function xD(OO) {
      let {
        schematicId: DO,
        gameName: MO
      } = OO;
      const {
        userContext: TO
      } = (0, KO.d)(), HO = (0, zD.b)(), [IO, uO] = (0, XO.useState)(null), [kO, aO] = (0, XO.useState)(null), [QO, LO] = (0, XO.useState)(!1), gO = (0, XO.useCallback)((() => {
        aO(null), JO.d.getFeaturedGames(TO).then((OO => {
          HO.current && uO(OO.slots)
        })).catch((OO => {
          console.error("Failed to get featured games", OO), HO.current && aO("Failed to load featured games")
        }))
      }), [TO, HO]);
      (0, XO.useEffect)((() => {
        gO()
      }), [gO]);
      const EO = (OO, DO) => {
        QO || (LO(!0), JO.d.setFeaturedGame(TO, OO, DO).then((() => {
          HO.current && gO()
        })).catch((OO => {
          console.error("Failed to set featured game", OO), HO.current && aO("Failed to update the featured slot")
        })).finally((() => {
          HO.current && LO(!1)
        })))
      };
      return (0, iO.jsxs)("div", {
        className: "FeaturedGamesPopupBody",
        children: [(0, iO.jsx)(ED.b, {
          role: "heading",
          "aria-level": 1,
          children: "Featured Games"
        }), !IO && !kO && (0, iO.jsx)("div", {
          className: "FeaturedGamesPopupLoader",
          children: (0, iO.jsx)(hO.c, {})
        }), kO && (0, iO.jsx)("div", {
          className: "FeaturedGamesPopupError",
          children: kO
        }), IO && (0, iO.jsxs)(iO.Fragment, {
          children: [(0, iO.jsx)("div", {
            className: "FeaturedGamesPopupSlots",
            children: IO.map((OO => {
              const MO = OO.schematicId === DO,
                TO = null === OO.schematicId,
                {
                  categoryGroup: HO
                } = SO.$[OO.slotId];
              return (0, iO.jsxs)("div", {
                className: "FeaturedGamesPopupSlot",
                children: [(0, iO.jsx)(PD, {
                  preview: OO.preview,
                  isBroken: !TO
                }), (0, iO.jsxs)("div", {
                  className: "FeaturedGamesPopupSlotText",
                  children: [(0, iO.jsxs)("div", {
                    className: "FeaturedGamesPopupSlotLabel",
                    children: [(0, SO.Fb)(HO), " \xb7 position", " ", (0, SO.cb)(OO.slotId, SO.hc) + 1, " of", " ", (0, SO.fc)(HO, SO.hc)]
                  }), TO && (0, iO.jsx)("div", {
                    className: "FeaturedGamesPopupSlotEmpty",
                    children: "Empty"
                  }), !TO && null !== OO.preview && (0, iO.jsx)("div", {
                    className: "FeaturedGamesPopupSlotGame",
                    children: OO.preview.name
                  }), !TO && null === OO.preview && (0, iO.jsxs)("div", {
                    className: "FeaturedGamesPopupSlotMissing",
                    children: [(0, iO.jsx)(rO.b, {
                      name: "triangle-exclamation"
                    }), " Pinned game is no longer published"]
                  })]
                }), (0, iO.jsxs)("div", {
                  className: "FeaturedGamesPopupSlotActions",
                  children: [TO && (0, iO.jsxs)(zO.r, {
                    className: "FeaturedGamesPopupSlotButton",
                    onClick: () => {
                      EO(OO.slotId, DO)
                    },
                    disabled: QO,
                    children: [(0, iO.jsx)(rO.b, {
                      name: "star"
                    }), " Feature here"]
                  }), !TO && !MO && (0, iO.jsxs)(zO.X, {
                    className: "FeaturedGamesPopupSlotButton",
                    onClick: () => {
                      EO(OO.slotId, DO)
                    },
                    disabled: QO,
                    children: [(0, iO.jsx)(rO.b, {
                      name: "star"
                    }), " Replace"]
                  }), !TO && (0, iO.jsxs)(zO.R, {
                    className: "FeaturedGamesPopupSlotButton",
                    onClick: () => {
                      EO(OO.slotId, null)
                    },
                    disabled: QO,
                    children: [(0, iO.jsx)(rO.b, {
                      name: "xmark"
                    }), " Clear"]
                  })]
                })]
              }, OO.slotId)
            }))
          }), (0, iO.jsx)("p", {
            className: "FeaturedGamesPopupHint",
            children: "A game leaves its slot once it ranks higher on its own."
          })]
        })]
      })
    }
    var XD = MO(7296),
      pD = MO(6562),
      wD = MO(7046),
      CD = MO(2136);
    const ZD = 8,
      KD = 12;

    function UD(OO) {
      let {
        customLobbies: DO,
        favouriteLobbies: MO,
        toggleLikeLobby: TO,
        showReport: SO
      } = OO;
      const [HO, IO] = (0, XO.useState)(ZD);
      return (0, XO.useEffect)((() => {
        if (HO >= DO.length) return;
        let OO = !0;
        return (0, CD.d)().then((() => {
          OO && IO(HO + KD)
        })), () => {
          OO = !1
        }
      }), [HO, DO.length]), (0, iO.jsx)(iO.Fragment, {
        children: DO.slice(0, HO).map((OO => (0, iO.jsx)(wD.e, {
          customLobby: OO,
          favouriteLobbies: MO,
          toggleLikeLobby: TO,
          showReport: SO
        }, OO.name)))
      })
    }
    var sD = MO(7050),
      AD = MO(7069),
      RD = MO(7027),
      jD = MO(2139),
      eD = MO(7233),
      yD = MO(3064),
      iD = MO(2153);
    var YD = MO(12886);
    var WD = MO(13100);
    const fD = (0, QD.e)() ? (0, XO.lazy)((() => Promise.all([MO.e(275), MO.e(320), MO.e(273), MO.e(324), MO.e(304)]).then((() => MO(44226))))) : null;

    function ND() {
      const {
        gameNameWithVariation: OO
      } = (0, tO.z)();
      if ((0, XO.useEffect)(jD.t, []), OO && (0, OD.s)(OO)) return (0, iO.jsx)(lD, {
        urlId: OO
      }, OO);
      const DO = OO && (0, DD.m)(OO) ? OO : "firstParty";
      return (0, iO.jsx)(qD, {}, DO)
    }

    function lD(OO) {
      let {
        urlId: DO
      } = OO;
      const {
        t: MO
      } = (0, aO.E)(), {
        userContext: TO,
        isUserContextUpdating: SO
      } = (0, KO.d)(), HO = (0, XO.useMemo)((() => (0, FO.f)(DO)), [DO]);
      (0, XO.useMemo)((() => {
        if (null === HO) return;
        const OO = BO.userContextManager.peekCurrentUserContext();
        (null !== OO ? JO.d.getGame(OO, HO.schematicId) : BO.userContextManager.getCurrentUserContext().then((OO => JO.d.getGame(OO, HO.schematicId)))).catch((OO => {
          null === (0, JO.j)(OO) && console.error(`Failed to get the custom game ${HO.schematicId}`, OO), (0, FO.d)(DO)
        }))
      }), [HO, DO]);
      const [IO, uO] = (0, XO.useState)(null), kO = (0, mO.e)();
      (0, XO.useEffect)((() => {
        if (null !== HO || SO) return;
        let OO = !0;
        return JO.d.getGameByUrlId(TO, DO).then((TO => {
          OO && (TO.takenDown ? dD(MO, TO) : uO({
            urlId: DO,
            game: TO
          }))
        })).catch((TO => {
          const SO = null !== (0, JO.j)(TO);
          SO || console.error(`Failed to find the custom game with urlId ${DO}`, TO), OO && (SO ? dD(MO, null) : (0, oO.navigateToHomePage)())
        })), () => {
          OO = !1
        }
      }), [DO, HO, SO, TO, MO]);
      const QO = null !== HO && void 0 !== HO ? HO : (null === IO || void 0 === IO ? void 0 : IO.urlId) === DO ? IO.game : null;
      return null === QO ? (0, iO.jsx)(hO.c, {}) : kO ? (0, iO.jsx)(qD, {
        gameNameWithVariation: (0, DD.A)(QO.schematicId),
        knownCustomGame: QO
      }, QO.schematicId) : null
    }

    function dD(OO, DO) {
      (0, oO.navigateToHomePage)(), (0, YD.g)(OO, DO)
    }

    function qD(OO) {
      var DO, MO, IO, uO, QO, EO, wO, fO;
      let {
        gameNameWithVariation: NO,
        knownCustomGame: lO = null
      } = OO;
      const {
        t: dO
      } = (0, aO.E)();
      (0, kD.f)();
      const hO = (0, kD.j)(),
        {
          userContext: BO,
          isUserContextUpdating: mO
        } = (0, KO.d)(),
        FO = (0, RD.f)(),
        VO = (0, oO.useNavigatePreserveSearch)(),
        OD = (0, tO.z)(),
        QD = (0, XO.useMemo)((() => NO ? {
          gameNameWithVariation: NO
        } : OD), [NO, OD]),
        zD = (0, HD.n)(QD),
        ED = (0, XO.useMemo)((() => {
          const OO = (0, WD.x)(zD.gameNameWithVariation);
          return OO === zD.gameNameWithVariation ? zD : {
            ...zD,
            gameNameWithVariation: OO
          }
        }), [zD]);
      (0, XO.useEffect)((() => {
        const OO = zD.gameNameWithVariation;
        ED.gameNameWithVariation !== OO && OO !== (0, MD.Xb)(OO) && VO((0, WO.A)(ED.gameNameWithVariation), {
          replace: !0
        })
      }), [ED.gameNameWithVariation, zD.gameNameWithVariation, VO]);
      const PD = (0, yD.m)({
        kind: "play",
        gameNameWithVariation: ED.gameNameWithVariation,
        lobbyName: null
      });
      var CD;
      CD = zD.gameNameWithVariation, (0, XO.useEffect)((() => (iD.b.setViewingGame(CD), () => {
        iD.b.setViewingGame(null)
      })), [CD]);
      const [ZD, KD] = (0, XO.useState)(""), jD = XO.useRef(null), [YD, ND] = (0, XO.useState)(), lD = (0, DD.m)(ED.gameNameWithVariation), qD = (0, XO.useMemo)((() => lD ? null : (0, WD.l)(ED.gameNameWithVariation, hO, dO)), [lD, ED.gameNameWithVariation, hO, dO]), [rD, cD] = (0, XO.useState)(!1), [JD, BD] = (0, XO.useState)(null), [mD, FD] = (0, XO.useState)((() => lO ? (0, WD.h)(lO, dO) : WD.e)), tD = null !== qD && void 0 !== qD ? qD : mD, [oD] = (0, XO.useState)(tD === WD.e), vD = (0, HO.h)(tD.backgroundImage, {
        keepPrevious: !0,
        decode: !0
      }), {
        recentlyPlayedPublicLobbies: VD,
        recentlyPlayedCustomLobbies: bD
      } = (0, XO.useMemo)((() => (0, WD.t)(ED.gameNameWithVariation, FO, tD.showWorldsInsteadOfCustomLobbies, tD.canCreateCustomLobbies)), [ED.gameNameWithVariation, FO, tD.showWorldsInsteadOfCustomLobbies, tD.canCreateCustomLobbies]), [GD, nD] = (0, XO.useState)(!0), [OM, DM] = (0, XO.useState)([]), [MM, TM] = (0, XO.useState)(null), [SM, HM] = (0, XO.useState)("explore"), IM = (0, XO.useRef)(!1), uM = (0, XO.useCallback)((OO => {
        (0, pO.unstable_batchedUpdates)((() => {
          ND(OO), FD((DO => ({
            ...(0, WD.h)(OO, dO),
            isFavourite: DO.isFavourite
          })))
        }))
      }), [dO]);
      (0, XO.useEffect)((() => {
        null === uD.e.get("gameEntrySource") && (0, uD.l)("gameInformationPageDirect")
      }), []);
      const kM = (0, XO.useRef)(null);
      (0, XO.useEffect)((() => {
        const OO = OO => {
            kM.current = OO.target instanceof Element ? OO.target.closest("a, button") : null
          },
          DO = OO => {
            "Tab" === OO.key && (kM.current = null)
          };
        return document.addEventListener("pointerdown", OO, !0), document.addEventListener("keydown", DO, !0), () => {
          document.removeEventListener("pointerdown", OO, !0), document.removeEventListener("keydown", DO, !0)
        }
      }), []), (0, UO.d)("Enter", (OO => {
        const DO = OO.target instanceof Element ? OO.target : null;
        if (OO.defaultPrevented || null !== DO && void 0 !== DO && DO.closest("input, textarea, select")) return;
        const MO = null === DO || void 0 === DO ? void 0 : DO.closest("a, button");
        MO && MO !== kM.current || (OO.preventDefault(), wM())
      })), (0, sO.e)((() => {
        (0, yO.b)() ? (0, oO.navigateBackOr)(oO.navigateToHomePage) : (0, oO.navigateToHomePage)()
      }));
      const aM = VD.length > 0 || bD.length > 0,
        QM = VD[0],
        LM = PD.asksLeader || !tD.useRejoinLastLobbyButton || 0 === VD.length,
        gM = lD && null === tD.ownerSocialPreviewWithoutLocation,
        zM = BO.getPlayerName() === (null === YD || void 0 === YD || null === (DO = YD.owner) || void 0 === DO ? void 0 : DO.name),
        EM = null !== (MO = null === (IO = tD.badges.find((OO => "event" === OO.type))) || void 0 === IO ? void 0 : IO.event) && void 0 !== MO ? MO : null,
        PM = LM ? zO.m : zO.f,
        xM = function(OO, DO, MO, TO) {
          const SO = void 0 === DO || MO ? null : TO("homePage:rejoinLobbyNumber", {
            number: DO
          });
          return OO.length > 0 ? {
            target: OO,
            label: TO("general:join"),
            reserveLabel: SO
          } : {
            target: DO,
            label: null !== SO && void 0 !== SO ? SO : TO("general:join"),
            reserveLabel: null
          }
        }(ZD, QM, !LM, dO),
        XM = (0, iO.jsx)(gO.d, {
          tooltipInner: (0, iO.jsx)("div", {
            children: dO("homePage:quickPlayInfo")
          }),
          hoverOnly: !0,
          children: (0, iO.jsx)(PM, {
            className: "GameInformationButton",
            padDefaultFocus: LM,
            disabled: PD.requested,
            onClick: () => {
              wM()
            },
            children: (0, iO.jsxs)("div", {
              className: "GameInformationButtonInner",
              children: [LM && !PD.requested && (0, iO.jsxs)(iO.Fragment, {
                children: [(0, iO.jsx)(rO.b, {
                  name: "play"
                }), " "]
              }), (0, yD.d)(dO, PD, "homePage:quickPlay")]
            })
          })
        });
      (0, XO.useEffect)((() => {
        if (!lD || mO) return;
        let OO = !0;
        const DO = (0, DD.w)(ED.gameNameWithVariation);
        return JO.d.getGame(BO, DO).then((DO => {
          OO && (DO.takenDown ? BD({
            ownGame: DO
          }) : uM(DO))
        })).catch((DO => {
          const MO = null !== (0, JO.j)(DO);
          MO || console.error("Failed to get Custom Game information", DO), OO && (MO ? BD({
            ownGame: null
          }) : (0, oO.navigateToHomePage)())
        })), JO.d.getFavouriteGames(BO).then((MO => {
          OO && FD((OO => ({
            ...OO,
            isFavourite: MO.includes(DO)
          })))
        })).catch((DO => {
          console.error("Failed to get favourite games", DO), OO && cD(!0)
        })), () => {
          OO = !1
        }
      }), [lD, mO, ED.gameNameWithVariation, uM, BO]), (0, XO.useEffect)((() => {
        null !== JD && dD(dO, JD.ownGame)
      }), [JD, dO]);
      const pM = !lD && null === qD;

      function wM(OO) {
        (0, yD.j)(ED.gameNameWithVariation, null !== OO && void 0 !== OO ? OO : null, "game_page", void 0 !== OO) || function(OO) {
          (0, eD.d)();
          const DO = void 0 === OO ? (0, ID.f)() : null;
          VO(null !== DO && void 0 !== DO ? DO : (0, CO.b)(ED.gameNameWithVariation, OO))
        }(OO)
      }(0, XO.useEffect)((() => {
        pM && (0, oO.navigateToHomePage)()
      }), [pM]), (0, XO.useEffect)((() => {
        if (!1 === tD.canCreateCustomLobbies) return;
        let OO = !0;
        return null !== tD.showWorldsInsteadOfCustomLobbies && !1 === mO && (nD(!0), JO.d.getFavouriteLobbies(BO).then((OO => {
          TM(OO)
        })), JO.d.getOpenCustomLobbies(BO, {
          gameNameWithVariation: tD.showWorldsInsteadOfCustomLobbies ? "classic" : ED.gameNameWithVariation,
          onlyOwnedLobbies: "owned" === SM,
          onlyFavouriteLobbies: "favourite" === SM
        }).then((DO => {
          OO && (0, pO.unstable_batchedUpdates)((() => {
            DM(DO), nD(!1)
          }))
        })).catch((DO => {
          console.error("Failed to get open custom lobbies", DO), OO && nD(!1)
        }))), () => {
          OO = !1
        }
      }), [mO, ED, SM, tD.showWorldsInsteadOfCustomLobbies, tD.canCreateCustomLobbies, BO]);
      const CM = (0, XO.useCallback)((async OO => {
          try {
            if (!MM) return;
            MM.includes(OO) ? (JO.d.unfavouriteLobby(BO, OO), TM(MM.filter((DO => DO !== OO)))) : (JO.d.favouriteLobby(BO, OO).catch((OO => {
              console.error("Failed to favourite lobby", OO)
            })), TM([...MM, OO]))
          } catch (DO) {
            console.error("Failed to like lobby", DO)
          }
        }), [BO, MM]),
        ZM = (null === YD || void 0 === YD ? void 0 : YD.schematicId) === (0, DD.w)(zD.gameNameWithVariation) ? YD : null,
        KM = ZM && (0, WO.F)(zD.gameNameWithVariation, (OO => dO(OO)), ZM);
      (0, vO.d)(ZM && (0, WO.A)(zD.gameNameWithVariation, ZM));
      const UM = cO.featureFlags.canUseCustomLobbies && !0 === tD.canCreateCustomLobbies;
      (0, XO.useEffect)((() => {
        UM && (0, GO.f)()
      }), [UM]);
      const sM = (0, iO.jsx)("div", {
        className: "GameInformationPageContentAnchor",
        children: (0, iO.jsx)(qO, {
          gameNameWithVariation: ED.gameNameWithVariation
        })
      });
      return (0, iO.jsx)(iO.Fragment, {
        children: (0, iO.jsxs)("article", {
          className: PO()("GameInformation", {
            GameInformationFadeIn: oD,
            GameInformationReleaseCountdown: "releaseCountdown" === (null === (uO = tD.countdownInformation) || void 0 === uO ? void 0 : uO.type)
          }),
          children: [KM && (0, iO.jsx)(ZO.c, {
            meta: KM
          }), (0, iO.jsx)(pD.e, {
            inPage: !0
          }), (0, iO.jsxs)("div", {
            className: "GameInformationInner",
            children: [(0, iO.jsxs)("div", {
              className: "GameInformationTop",
              children: [(0, iO.jsxs)("div", {
                className: "GameInformationTopBackgroundContainer",
                children: [(0, iO.jsx)("div", {
                  className: "GameInformationTopBackgroundColor"
                }), (0, iO.jsx)("div", {
                  className: PO()("GameInformationTopBackgroundImage", kO.i),
                  style: (0, kO.e)(vD),
                  children: (0, iO.jsx)(kO.d, {
                    image: vD
                  })
                })]
              }), (0, iO.jsxs)("div", {
                className: "GameInformationTopLeft",
                children: [(0, iO.jsx)(XD.d, {
                  gamePage: !0
                }), (0, iO.jsxs)("div", {
                  className: "GameInformationTopLeftBody",
                  children: [(0, iO.jsxs)("div", {
                    className: "GameInformationHeader",
                    children: [(0, iO.jsxs)("div", {
                      className: PO()("GameInformationHeaderTagList", {
                        GameInformationHeaderTagListPending: gM
                      }),
                      children: [tD.badges.map((OO => (0, iO.jsx)(TO.b, {
                        level: 3,
                        surface: "page",
                        className: `GameInformationHeaderTag AnimFadeInScaleUp ${OO.type}`,
                        children: (0, iO.jsx)(jO.c, {
                          badge: OO
                        })
                      }, OO.type))), lD && (0, iO.jsx)(TO.b, {
                        level: 3,
                        surface: "page",
                        className: "GameInformationHeaderTag playerCrafted AnimFadeInScaleUp",
                        children: (0, iO.jsx)(RO.d, {
                          text: (0, SO.xb)({
                            type: "playerCrafted"
                          })
                        })
                      }), tD.category && (0, iO.jsx)(TO.b, {
                        level: 3,
                        surface: "page",
                        className: "GameInformationHeaderTag CustomGameCategory AnimFadeInScaleUp",
                        children: (0, iO.jsx)(RO.d, {
                          text: [{
                            str: (0, SO.zb)(tD.category).toUpperCase()
                          }]
                        })
                      }), null !== tD.ccu && (0, iO.jsxs)(TO.b, {
                        level: 3,
                        surface: "raised",
                        className: "CustomGameChip CustomGameChipCcu AnimFadeIn",
                        children: [(0, iO.jsx)(rO.b, {
                          name: "user"
                        }), (0, LD.M)(tD.ccu), " online"]
                      }), null !== tD.ownerSocialPreviewWithoutLocation && (0, iO.jsxs)(TO.b, {
                        level: 3,
                        surface: "raised",
                        className: "CustomGameChip CustomGameChipOwner AnimFadeIn",
                        children: [(0, iO.jsx)("span", {
                          children: "Made by"
                        }), (0, iO.jsx)(nO.h, {
                          playerSocialPreview: {
                            ...tD.ownerSocialPreviewWithoutLocation,
                            location: {
                              status: "offline"
                            }
                          },
                          showLocation: !1,
                          linkToProfile: !0
                        })]
                      }), gM && (0, iO.jsxs)(TO.b, {
                        level: 3,
                        surface: "raised",
                        className: "CustomGameChip CustomGameChipOwner",
                        children: [(0, iO.jsx)("span", {
                          children: "Made by"
                        }), (0, iO.jsx)("div", {
                          className: "CustomGameChipOwnerPlaceholder"
                        })]
                      }), null !== tD.favourites && (null !== tD.isFavourite || lD && !rD) && (0, iO.jsx)(zO.y, {
                        onClick: () => {
                          ! function() {
                            if (!0 !== IM.current && (IM.current = !0, null !== tD.isFavourite)) {
                              const OO = (0, DD.w)(ED.gameNameWithVariation);
                              let DO;
                              tD.isFavourite ? (DO = -1, JO.d.unfavouriteGame(BO, OO).catch((OO => {
                                console.error("Failed to get unfavourite game", OO)
                              })).finally((() => {
                                IM.current = !1
                              }))) : (DO = 1, JO.d.favouriteGame(BO, OO).catch((OO => {
                                console.error("Failed to get favourite game", OO)
                              })).finally((() => {
                                IM.current = !1
                              }))), FD((OO => ({
                                ...OO,
                                isFavourite: !OO.isFavourite
                              }))), FD((OO => ({
                                ...OO,
                                favourites: OO.favourites + DO
                              })))
                            }
                          }()
                        },
                        isLiked: null !== (QO = tD.isFavourite) && void 0 !== QO && QO,
                        disabled: null === tD.isFavourite,
                        className: PO()("CustomGameChip AnimFadeIn", {
                          CustomGameChipPending: null === tD.isFavourite
                        })
                      }, null === tD.isFavourite ? "pending" : "known"), lD && !gM && cO.featureFlags.useSocialFeatures && !zM && (0, iO.jsx)(sD.c, {
                        targetType: "customGame",
                        targetId: (0, DD.w)(ED.gameNameWithVariation),
                        className: "CustomGameChip AnimFadeIn"
                      }), (BO.playerHasRank("developer") || BO.playerHasRank("admin") && zM) && (0, iO.jsxs)(zO.m, {
                        className: "CustomGameChip AnimFadeIn",
                        onClick: () => {
                          VO((0, SD.r)((0, TD.i)(ED.gameNameWithVariation, !0)))
                        },
                        children: [(0, iO.jsx)(rO.b, {
                          name: "star-christmas"
                        }), " ", dO("studio:viewInStudio")]
                      }), lD && BO.playerHasRank("developer") && (0, iO.jsxs)(zO.f, {
                        className: "CustomGameChip AnimFadeIn",
                        onClick: () => {
                          (0, gD.d)({
                            schematicId: (0, DD.w)(ED.gameNameWithVariation),
                            canOverride: !0
                          })
                        },
                        children: [(0, iO.jsx)(rO.b, {
                          name: "circle-info"
                        }), " Approval Info"]
                      }), lD && BO.playerHasRank("developer") && (0, iO.jsxs)(zO.f, {
                        className: "CustomGameChip AnimFadeIn",
                        onClick: () => {
                          bO.NotificationProvider.showCustomPopup({
                            body: () => (0, iO.jsx)(xD, {
                              schematicId: (0, DD.w)(ED.gameNameWithVariation),
                              gameName: tD.title
                            }),
                            middleScreenPopupClassName: "FeaturedGamesPopup",
                            onClose: () => {},
                            unlockPointerKey: "featuredGamesPopup"
                          })
                        },
                        children: [(0, iO.jsx)(rO.b, {
                          name: "star"
                        }), " Featured Games"]
                      }), "updateCountdown" === (null === (EO = tD.countdownInformation) || void 0 === EO ? void 0 : EO.type) && (0, iO.jsxs)(TO.b, {
                        level: 3,
                        className: "CustomGameChip GameChipUpdateCountdown AnimFadeIn",
                        children: [(0, iO.jsxs)("div", {
                          className: "GameChipUpdateCountdownTop",
                          children: ["Update in ", (0, iO.jsx)(AO.e, {
                            toTime: tD.countdownInformation.countdownToTime
                          })]
                        }), (0, iO.jsx)("div", {
                          className: "GameChipUpdateCountdownBottom",
                          children: tD.countdownInformation.previewText
                        })]
                      })]
                    }, gM ? "pending" : "shown"), (0, iO.jsxs)("header", {
                      className: "GameInformationTitle",
                      children: [(0, iO.jsx)("div", {
                        className: "GameInformationTitleAndChips",
                        children: (0, iO.jsxs)("h1", {
                          className: "GameInformationTitleText FullyFancyText",
                          children: [tD.title, " ", tD.variationTitle && (null === (wO = aD.c[ED.gameNameWithVariation]) || void 0 === wO ? void 0 : wO.variationThumbnailUseBigRatio) && (0, iO.jsx)("span", {
                            className: "GameInformationTitleVariation",
                            children: tD.variationTitle
                          })]
                        })
                      }), tD.listedVariations && tD.listedVariations.length > 1 && (0, iO.jsx)("div", {
                        className: PO()("GameInformationVariationList", {
                          GameInformationVariationListBig: null === (fO = aD.c[ED.gameNameWithVariation]) || void 0 === fO ? void 0 : fO.variationThumbnailUseBigRatio
                        }),
                        children: tD.listedVariations.map((OO => {
                          var DO, MO;
                          return (0, iO.jsxs)(hD, {
                            variation: OO,
                            isSelected: ED.gameNameWithVariation === OO,
                            children: [null !== hO && (0, iO.jsx)("div", {
                              className: "GameInformationVariationCCU AnimFadeIn",
                              children: (0, iO.jsxs)("div", {
                                className: "GameInformationVariationCCUInner",
                                children: [(0, iO.jsx)(rO.b, {
                                  name: "user"
                                }), " ", (0, LD.M)(null !== (DO = hO[OO]) && void 0 !== DO ? DO : 0)]
                              })
                            }), (0, iO.jsx)("div", {
                              className: "GameInformationVariationTitle SmallTextBold",
                              children: dO(null !== (MO = aD.c[OO].variationTitle) && void 0 !== MO ? MO : aD.c[OO].title)
                            }), (0, iO.jsx)("div", {
                              className: "ThumbnailBadgesContainer",
                              children: (0, LO.filterBadges)(aD.c[OO].badges).map((OO => (0, iO.jsx)("div", {
                                className: "ThumbnailBadgeContainer " + OO.type,
                                children: (0, iO.jsx)("div", {
                                  className: "ThumbnailBadgeMain",
                                  children: (0, iO.jsx)(jO.c, {
                                    badge: OO
                                  })
                                })
                              }, OO.type)))
                            })]
                          }, OO)
                        }))
                      })]
                    }), tD.description && (0, iO.jsx)("p", {
                      className: "GameInformationDescription",
                      children: tD.description
                    })]
                  }), (0, iO.jsxs)("div", {
                    className: "GameInformationButtonRows",
                    children: [(0, iO.jsxs)("div", {
                      className: "GameInformationButtonRow GameInformationButtonRowPrimary",
                      children: [!LM && (0, iO.jsx)(gO.d, {
                        tooltipInner: (0, iO.jsx)("div", {
                          children: dO("homePage:rejoinLobbyNumberInfo")
                        }),
                        hoverOnly: !0,
                        children: (0, iO.jsx)(zO.m, {
                          className: "GameInformationButton",
                          padDefaultFocus: !0,
                          onClick: () => {
                            wM(QM)
                          },
                          children: (0, iO.jsxs)("div", {
                            className: "GameInformationButtonInner",
                            children: [(0, iO.jsx)(rO.b, {
                              name: "play"
                            }), " ", dO("homePage:rejoinLobbyNumber", {
                              number: QM
                            })]
                          })
                        })
                      }), LM && XM]
                    }), (0, iO.jsxs)("div", {
                      className: "GameInformationButtonRow GameInformationButtonRowSecondary",
                      children: [!LM && XM, (0, iO.jsxs)("div", {
                        className: "JoinLobbyContainer",
                        children: [(0, iO.jsx)(rO.b, {
                          name: "magnifying-glass",
                          className: "JoinLobbyInputIcon"
                        }), (0, iO.jsx)(xO.b, {
                          className: "JoinLobbyInput",
                          placeholderText: dO("homePage:lobbyName"),
                          maxLength: LD.L,
                          domRef: jD,
                          onValueChange: OO => {
                            OO = (0, LD.nb)(OO), KD(OO)
                          },
                          onEnter: () => {
                            wM(xM.target)
                          }
                        }), (0, iO.jsx)(zO.f, {
                          className: "JoinLobbyButton",
                          onClick: () => {
                            wM(xM.target)
                          },
                          children: (0, iO.jsxs)("span", {
                            className: "JoinLobbyButtonLabels",
                            children: [(0, iO.jsx)("span", {
                              children: xM.label
                            }), null !== xM.reserveLabel && (0, iO.jsx)("span", {
                              className: "JoinLobbyButtonLabelReserve",
                              "aria-hidden": "true",
                              children: xM.reserveLabel
                            })]
                          })
                        })]
                      })]
                    }), (0, iO.jsxs)("section", {
                      className: PO()("LobbyCollection RecentLobbyCollection", {
                        LobbyCollectionHidden: !aM
                      }),
                      children: [(0, iO.jsx)("div", {
                        className: "LobbyCollectionHeader RecentLobbyCollectionHeader",
                        children: (0, iO.jsxs)("div", {
                          className: "LobbyCollectionTitle",
                          children: [(0, iO.jsx)(rO.b, {
                            name: "clock-rotate-left"
                          }), aM && (0, iO.jsx)("h2", {
                            className: "VisuallyHidden",
                            children: dO("homePage:recentlyPlayedLobbies")
                          })]
                        })
                      }), (0, iO.jsx)(AD.e, {
                        lobbyGroups: [VD, bD],
                        onLobbyClick: OO => {
                          wM(OO)
                        },
                        keyPrefix: ED.gameNameWithVariation
                      })]
                    })]
                  })]
                })]
              }), null !== EM && (0, iO.jsx)(YO, {
                leaderboard: !0,
                children: (0, iO.jsx)(eO.b, {
                  eventName: EM,
                  children: fD && !lD && (0, iO.jsx)(XO.Suspense, {
                    fallback: null,
                    children: (0, iO.jsx)(fD, {
                      gameNameWithVariation: ED.gameNameWithVariation,
                      inEventPanel: !0
                    })
                  })
                })
              }), tD.description && (0, iO.jsx)("p", {
                className: "GameInformationDescription GameInformationDescriptionBelow",
                children: tD.description
              }), fD && null === EM && !lD && (0, iO.jsx)(YO, {
                leaderboard: !1,
                children: (0, iO.jsx)(XO.Suspense, {
                  fallback: null,
                  children: (0, iO.jsx)(fD, {
                    gameNameWithVariation: ED.gameNameWithVariation,
                    inEventPanel: !1
                  })
                })
              })]
            }), UM && (0, iO.jsx)("div", {
              className: "GameInformationBottom",
              children: (0, iO.jsxs)("section", {
                className: "LobbyCollection",
                children: [(0, iO.jsxs)("div", {
                  className: PO()("LobbyCollectionHeader", {
                    SandboxWorldsLobbyCollectionHeader: !0 === tD.showWorldsInsteadOfCustomLobbies
                  }),
                  children: [!0 === tD.showWorldsInsteadOfCustomLobbies && (0, iO.jsxs)("h2", {
                    className: "LobbyCollectionTitle",
                    children: [(0, iO.jsx)(rO.b, {
                      name: "planet-ringed",
                      kit: "duotone"
                    }), (0, iO.jsxs)("div", {
                      className: "LobbyCollectionTitleText",
                      children: [(0, iO.jsx)("div", {
                        className: "LobbyCollectionTitleTextBackground"
                      }), dO("game:worlds")]
                    })]
                  }), !1 === tD.showWorldsInsteadOfCustomLobbies && (0, iO.jsxs)("h2", {
                    className: "LobbyCollectionTitle",
                    children: [(0, iO.jsx)(rO.b, {
                      name: "joystick"
                    }), (0, iO.jsxs)("div", {
                      className: "LobbyCollectionTitleText",
                      children: [(0, iO.jsx)("div", {
                        className: "LobbyCollectionTitleTextBackground"
                      }), dO("homePage:customLobbies")]
                    })]
                  }), (0, iO.jsx)(zO.X, {
                    onClick: () => {
                      HM("explore")
                    },
                    active: "explore" === SM,
                    children: dO("general:explore")
                  }), (0, iO.jsx)(zO.X, {
                    onClick: () => {
                      HM("favourite")
                    },
                    active: "favourite" === SM,
                    children: dO("homePage:favouriteLobbies")
                  }), (0, iO.jsx)(zO.X, {
                    onClick: () => {
                      HM("owned")
                    },
                    active: "owned" === SM,
                    children: dO("homePage:ownedLobbies")
                  })]
                }), (0, iO.jsxs)("div", {
                  className: "CustomLobbyList",
                  children: [(0, iO.jsxs)("div", {
                    className: "CustomLobbyListInner",
                    children: [(0, iO.jsx)(wD.c, {
                      label: "Create",
                      gameNameWithVariation: ED.gameNameWithVariation,
                      onClick: () => {
                        (0, GO.d)(ED.gameNameWithVariation)
                      }
                    }), !0 === GD && (0, iO.jsx)(wD.h, {}), !1 === GD && (0, iO.jsx)(UD, {
                      customLobbies: OM,
                      favouriteLobbies: MM,
                      toggleLikeLobby: CM,
                      showReport: cO.featureFlags.useSocialFeatures && "owned" !== SM
                    })]
                  }), sM]
                })]
              })
            })]
          }), !UM && sM]
        })
      })
    }

    function hD(OO) {
      let {
        variation: DO,
        isSelected: MO,
        children: SO
      } = OO;
      const aO = aD.c[DO],
        LO = (0, IO.l)(DO, (0, IO.m)(aO)),
        gO = (0, HO.h)(LO),
        zO = (0, uO.e)([(0, IO.i)(DO, (0, IO.d)(aO))]);
      return (0, iO.jsxs)(TO.b, {
        as: oO.LinkPreserveSearch,
        level: 3,
        surface: "raised",
        to: (0, WO.A)(DO),
        replace: !0,
        className: PO()("GameInformationVariation", kO.i, {
          SelectedGameInformationVariation: MO
        }),
        onClick: OO => {
          if (!(0, VO.e)(OO)) return;
          const MO = (0, wO.o)(DO);
          QO.g.setItem(MO, DO)
        },
        onMouseEnter: zO.start,
        onMouseLeave: zO.cancel,
        onFocus: zO.start,
        onBlur: zO.cancel,
        style: null !== gO.src ? {
          "--variation-art": `url(${gO.src})`
        } : void 0,
        children: [(0, iO.jsx)(kO.d, {
          image: gO
        }), SO]
      })
    }
  },
  9494: (OO, DO, MO) => {
    MO.d(DO, {
      d: () => wO
    });
    var TO = MO(63),
      SO = MO(1940),
      HO = MO(1989),
      IO = MO(2951),
      uO = MO(1410),
      kO = MO(1951),
      aO = MO(1812),
      QO = MO(1844),
      LO = MO(1348),
      gO = MO.n(LO),
      zO = MO(9492),
      EO = MO(1386);

    function PO(OO) {
      let {
        info: DO,
        className: MO
      } = OO;
      const {
        statusText: TO,
        rowText: SO
      } = (0, zO.d)();
      return (0, EO.jsxs)("div", {
        className: gO()("GameApprovalInfoDetails", MO),
        children: [(0, EO.jsxs)("div", {
          className: gO()("GameApprovalInfoSummary", DO.overallPassed ? "Passed" : "Failed"),
          children: [(0, EO.jsx)(QO.b, {
            name: DO.overallPassed ? "circle-check" : "circle-xmark"
          }), (0, EO.jsx)("span", {
            children: TO(DO.status)
          })]
        }), DO.rows.length > 0 && (0, EO.jsx)("div", {
          className: "GameApprovalInfoRows",
          children: DO.rows.map((OO => {
            const {
              label: DO,
              value: MO
            } = SO(OO);
            return (0, EO.jsxs)("div", {
              className: gO()("GameApprovalInfoRow", OO.passed ? "Passed" : "Failed"),
              children: [(0, EO.jsx)(QO.b, {
                name: OO.passed ? "check" : "xmark"
              }), (0, EO.jsxs)("div", {
                className: "GameApprovalInfoRowText",
                children: [(0, EO.jsx)("div", {
                  className: "GameApprovalInfoRowLabel",
                  children: DO
                }), null !== MO && (0, EO.jsx)("div", {
                  className: "GameApprovalInfoRowValue",
                  children: MO
                })]
              })]
            }, OO.kind)
          }))
        })]
      })
    }
    var xO = MO(1489),
      XO = MO(1804),
      pO = MO(1602);

    function wO(OO) {
      XO.NotificationProvider.showCustomPopup({
        body: () => (0, EO.jsx)(CO, {
          ...OO
        }),
        middleScreenPopupClassName: "ApprovalInfoPopup",
        onClose: () => {},
        unlockPointerKey: "approvalInfoPopup"
      })
    }

    function CO(OO) {
      let {
        schematicId: DO,
        canOverride: MO,
        onApprovalChanged: LO
      } = OO;
      const {
        t: gO
      } = (0, xO.E)(), {
        userContext: zO
      } = (0, uO.d)(), XO = (0, IO.b)(), [wO, CO] = (0, TO.useState)(null), [ZO, KO] = (0, TO.useState)(null), [UO, sO] = (0, TO.useState)(!1), AO = (0, TO.useCallback)((() => {
        KO(null), HO.d.getGameApprovalInfo(zO, DO).then((OO => {
          XO.current && CO(OO)
        })).catch((OO => {
          console.error("Failed to get game approval info", OO), XO.current && KO(gO("studio:approvalLoadFailed"))
        }))
      }), [zO, DO, XO, gO]);
      (0, TO.useEffect)((() => {
        AO()
      }), [AO]);
      const RO = OO => {
        UO || (sO(!0), HO.d.setGameApproval(zO, DO, OO).then((() => {
          null === LO || void 0 === LO || LO(), XO.current && AO()
        })).catch((OO => {
          console.error("Failed to set game approval", OO)
        })).finally((() => {
          XO.current && sO(!1)
        })))
      };
      return (0, EO.jsxs)("div", {
        className: "ApprovalInfoPopupBody",
        children: [(0, EO.jsx)(pO.b, {
          role: "heading",
          "aria-level": 1,
          children: gO("studio:approvalTitle")
        }), !wO && !ZO && (0, EO.jsx)("div", {
          className: "ApprovalInfoPopupLoader",
          children: (0, EO.jsx)(kO.c, {})
        }), ZO && (0, EO.jsx)("div", {
          className: "ApprovalInfoPopupError",
          children: ZO
        }), wO && (0, EO.jsxs)(EO.Fragment, {
          children: [(0, EO.jsx)(PO, {
            info: wO
          }), MO && (0, EO.jsxs)("div", {
            className: "ApprovalInfoPopupActions",
            children: [!0 !== wO.manualOverride && (0, EO.jsx)(aO.d, {
              tooltipInner: (0, EO.jsx)("div", {
                children: gO("studio:approvalApproveTooltip")
              }),
              children: (0, EO.jsxs)(SO.m, {
                className: "ApprovalInfoPopupActionButton",
                onClick: () => {
                  RO(!0)
                },
                disabled: UO,
                children: [(0, EO.jsx)(QO.b, {
                  name: "check"
                }), " ", gO("studio:approvalApprove")]
              })
            }), !1 !== wO.manualOverride && (0, EO.jsx)(aO.d, {
              tooltipInner: (0, EO.jsx)("div", {
                children: gO("studio:approvalDenyTooltip")
              }),
              children: (0, EO.jsxs)(SO.R, {
                className: "ApprovalInfoPopupActionButton",
                onClick: () => {
                  RO(!1)
                },
                disabled: UO,
                children: [(0, EO.jsx)(QO.b, {
                  name: "xmark"
                }), " ", gO("studio:approvalDeny")]
              })
            }), null !== wO.manualOverride && (0, EO.jsx)(aO.d, {
              tooltipInner: (0, EO.jsx)("div", {
                children: gO("studio:approvalClearOverrideTooltip")
              }),
              children: (0, EO.jsxs)(SO.f, {
                className: "ApprovalInfoPopupActionButton",
                onClick: () => {
                  RO(null)
                },
                disabled: UO,
                children: [(0, EO.jsx)(QO.b, {
                  name: "arrows-rotate"
                }), " ", gO("studio:approvalClearOverride")]
              })
            })]
          })]
        })]
      })
    }
  },
  9492: (OO, DO, MO) => {
    MO.d(DO, {
      c: () => uO,
      d: () => IO
    });
    var TO = MO(390),
      SO = MO(1489);
    const HO = {
      manuallyApproved: "studio:approvalStatusManuallyApproved",
      manuallyAndAutoApproved: "studio:approvalStatusManuallyAndAutoApproved",
      manuallyDenied: "studio:approvalStatusManuallyDenied",
      autoApproved: "studio:approvalStatusAutoApproved",
      notApproved: "studio:approvalStatusNotApproved",
      notIndexed: "studio:approvalStatusNotIndexed"
    };

    function IO() {
      const {
        t: OO,
        selectedLanguage: DO
      } = (0, SO.E)();
      return {
        statusText: DO => OO(HO[DO]),
        rowText: MO => {
          const HO = (OO, MO) => (0, TO.ib)((0, SO.q)(DO.code, OO), 0, MO),
            IO = (DO, MO) => null === MO ? DO : OO("studio:approvalWithMinDays", {
              value: DO,
              days: MO
            });
          switch (MO.kind) {
            case "ownerAccountAge": {
              const DO = MO.ownerIsLoggedIn ? "studio:approvalAccountAgeLoggedIn" : "studio:approvalAccountAgeNotLoggedIn";
              return {
                label: OO("studio:approvalAccountAgeLabel"),
                value: IO(OO(DO, {
                  age: HO(DO, MO.accountAgeMs)
                }), MO.minAccountAgeDays)
              }
            }
            case "sinceUnbannedOrUnmuted":
              return {
                label: OO("studio:approvalSinceUnbannedLabel"), value: IO(HO("studio:approvalSinceUnbannedLabel", MO.sinceMs), MO.minDays)
              };
            case "reportHold": {
              const {
                detail: DO
              } = MO;
              if (null === DO) return {
                label: OO("studio:approvalUnderInvestigation"),
                value: null
              };
              const TO = DO.weightedReporters.toFixed(1),
                SO = DO.threshold.toFixed(1),
                IO = OO("studio:approvalReportHoldLabel", {
                  hours: DO.windowHours
                });
              if (null === DO.heldUntil) return {
                label: IO,
                value: OO("studio:approvalReportHoldValue", {
                  weightedReporters: TO,
                  threshold: SO
                })
              };
              const uO = "studio:approvalReportHoldValueHeld";
              return {
                label: IO,
                value: OO(uO, {
                  weightedReporters: TO,
                  threshold: SO,
                  time: HO(uO, DO.heldUntil - Date.now())
                })
              }
            }
          }
        }
      }
    }

    function uO(OO) {
      return null === OO.manualOverride && OO.rows.some((OO => "reportHold" === OO.kind && !OO.passed))
    }
  },
  13092: (OO, DO, MO) => {
    MO.d(DO, {
      e: () => HO
    });
    var TO = MO(63),
      SO = MO(2136);

    function HO() {
      const [OO, DO] = (0, TO.useState)(!1);
      return (0, TO.useLayoutEffect)((() => {
        let OO = !0;
        return (0, SO.d)().then((() => {
          OO && DO(!0)
        })), () => {
          OO = !1
        }
      }), []), OO
    }
  },
  13100: (OO, DO, MO) => {
    MO.d(DO, {
      e: () => PO,
      h: () => XO,
      l: () => xO,
      p: () => wO,
      t: () => pO,
      x: () => CO
    });
    var TO = MO(685),
      SO = MO(372),
      HO = MO(355),
      IO = MO(13104),
      uO = MO(390);
    const kO = {
      skyblock: [IO.b]
    };
    var aO = MO(675),
      QO = MO(111),
      LO = MO(5038),
      gO = MO(27),
      zO = MO(2341),
      EO = MO(3073);
    const PO = {
      listedVariations: null,
      backgroundImage: LO.q,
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

    function xO(OO, DO, MO) {
      var TO, SO;
      const HO = QO.c[OO];
      return (0, aO.B)(HO) ? null : {
        listedVariations: wO(OO),
        backgroundImage: (0, LO.l)(OO, (0, LO.d)(HO)),
        badges: (0, zO.filterBadges)(HO.badges),
        category: HO.type,
        title: MO(HO.title),
        variationTitle: HO.variationTitle ? MO(HO.variationTitle) : null,
        description: MO(HO.description),
        ownerSocialPreviewWithoutLocation: null,
        ccu: null !== DO ? null !== (TO = DO[OO]) && void 0 !== TO ? TO : 0 : null,
        favourites: null,
        isFavourite: null,
        useRejoinLastLobbyButton: HO.useRejoinLastLobbyButton,
        showWorldsInsteadOfCustomLobbies: HO.showWorldsInsteadOfCustomLobbies,
        canCreateCustomLobbies: null === (SO = HO.canCreateCustomLobbies) || void 0 === SO || SO,
        countdownInformation: (0, EO.k)(OO)
      }
    }

    function XO(OO, DO) {
      const MO = QO.g[OO.schematicId];
      return {
        listedVariations: [],
        backgroundImage: (0, LO.f)(OO, "large"),
        badges: [],
        category: OO.gameCategory,
        title: void 0 !== (null === MO || void 0 === MO ? void 0 : MO.title) ? DO(MO.title) : OO.name,
        variationTitle: null,
        description: void 0 !== (null === MO || void 0 === MO ? void 0 : MO.description) ? DO(MO.description) : OO.description,
        ownerSocialPreviewWithoutLocation: "owner" in OO ? OO.owner : null,
        ccu: OO.ccu,
        favourites: OO.favourites,
        isFavourite: null,
        useRejoinLastLobbyButton: "persistWorld" in OO ? OO.persistWorld : null,
        showWorldsInsteadOfCustomLobbies: !1,
        canCreateCustomLobbies: !0,
        countdownInformation: null
      }
    }

    function pO(OO, DO, MO, HO) {
      var IO;
      const uO = OO => {
          const MO = (0, TO.w)(OO),
            SO = DO.find((DO => "custom" === DO.type ? DO.schematicId === MO : DO.gameNameWithVariation === OO));
          return SO ? [...SO.recentLobbies] : []
        },
        kO = (0, zO.getRecentGameNameWithVariationLobbiesKey)(OO),
        aO = null !== (IO = gO.g.getItem(kO)) && void 0 !== IO ? IO : [],
        QO = [...uO(OO), ...aO],
        LO = [];
      for (const TO of QO)(0, SO.H)(TO) && !LO.includes(TO) && LO.push(TO);
      let EO = QO;
      if (MO) {
        const OO = uO("classic_worlds"),
          DO = QO.filter((DO => !OO.includes(DO)));
        EO = [...OO, ...DO]
      }
      const PO = [],
        xO = !1 === HO ? [] : EO;
      for (const TO of xO)(0, SO.H)(TO) || PO.includes(TO) || PO.push(TO);
      return {
        recentlyPlayedPublicLobbies: LO,
        recentlyPlayedCustomLobbies: PO
      }
    }

    function wO(OO) {
      var DO, MO, TO;
      return null !== (DO = null !== (MO = (0, HO.l)() ? function(OO) {
        for (const [DO, MO] of Object.entries(kO)) {
          const TO = [DO, ...MO.map((OO => (0, uO.Ub)(DO, OO)))];
          if (TO.includes(OO)) return TO
        }
        return null
      }(OO) : null) && void 0 !== MO ? MO : null === (TO = QO.c[OO]) || void 0 === TO ? void 0 : TO.listedVariations) && void 0 !== DO ? DO : null
    }

    function CO(OO) {
      var DO, MO;
      const TO = wO(OO);
      if (!TO || 0 === TO.length || TO.includes(OO)) return OO;
      const SO = gO.g.getItem((0, EO.o)(OO));
      return SO && TO.includes(SO) ? SO : null !== (DO = null === (MO = QO.c[OO]) || void 0 === MO ? void 0 : MO.defaultListedVariation) && void 0 !== DO ? DO : TO[0]
    }
  },
  12886: (OO, DO, MO) => {
    MO.d(DO, {
      d: () => xO,
      g: () => XO
    });
    var TO = MO(662),
      SO = MO(861),
      HO = MO(685),
      IO = MO(1309),
      uO = MO(372),
      kO = MO(2601),
      aO = MO(3073),
      QO = MO(1989),
      LO = MO(1804),
      gO = MO(1415),
      zO = MO(12880),
      EO = MO(2005),
      PO = MO(2028);

    function xO(OO, DO) {
      const MO = !0 === DO.debugResult.gameRefused,
        HO = MO || DO.code === TO.l.REQUEST_TO_MATCHMAKING ? (0, zO.l)(DO.message) : null;
      if (null !== HO) return ZO(OO, OO((0, zO.r)(HO)), OO(zO.p[HO])), !0;
      if (MO) return async function(OO) {
        const {
          gameNameWithVariation: DO,
          lobbyName: MO,
          shownLobbyName: TO
        } = kO.gameBridge.latest("connectedGame"), SO = "classic" === DO && (0, uO.C)(MO) ? TO : await (0, aO.i)(OO, DO, MO);
        return "" !== SO ? OO("general:cantJoinGame", {
          game: SO
        }) : OO("general:cantJoinThisGame")
      }(OO).then((MO => {
        ZO(OO, MO, DO.message)
      })), !0;
      const {
        joinFailure: IO
      } = DO.debugResult, QO = "refused" === (null === IO || void 0 === IO ? void 0 : IO.at) ? IO.code : null;
      return QO === SO.d.reviewLobbyEmpty.code ? (ZO(OO, OO("general:cantJoinThisGame"), SO.d.reviewLobbyEmpty.text), !0) : QO === SO.d.schematicNotPublished.code ? (async function(OO, DO) {
        const MO = pO(),
          TO = await CO(MO);
        if (null === TO || TO.gamePublished || !await async function(OO) {
            const DO = await gO.userContextManager.getCurrentUserContext();
            return !DO.playerHasRank("developer") || DO.getPlayerName() === OO.owner.name
          }(TO)) return void ZO(OO, OO("general:cantJoinThisGame"), DO);
        await wO(OO, "rocket-launch", OO("studio:gameNotPublishedTitle", {
          game: TO.name
        }), OO("studio:publishInStudio"), MO)
      }(OO, DO.message), !0) : (QO === SO.d.schematicBanned.code || QO === SO.d.customGameTakenDown.code) && (CO(pO()).then((DO => {
        XO(OO, DO)
      })), !0)
    }

    function XO(OO, DO) {
      !0 !== (null === DO || void 0 === DO ? void 0 : DO.takenDown) ? ZO(OO, OO("general:cantJoinThisGame"), SO.d.customGameTakenDown.text) : wO(OO, "lock", OO("studio:gameTakenDownTitle", {
        game: DO.name
      }), OO("studio:viewInStudio"), DO.schematicId)
    }

    function pO() {
      return (0, HO.w)(kO.gameBridge.latest("connectedGame").gameNameWithVariation)
    }
    async function wO(OO, DO, MO, TO, SO) {
      !0 === await LO.NotificationProvider.showPromptPopup({
        icon: DO,
        title: MO,
        confirmText: TO,
        cancelText: OO("general:cancel")
      }).getResult() && (0, EO.navigatePreserveSearch)((0, PO.r)((0, IO.e)(SO), "manage"))
    }
    async function CO(OO) {
      try {
        return await QO.d.getGame(await gO.userContextManager.getCurrentUserContext(), OO, !0)
      } catch (DO) {
        return (0, QO.f)(DO) || console.error(`Failed to get game ${OO}`, DO), null
      }
    }

    function ZO(OO, DO, MO) {
      LO.NotificationProvider.showPromptPopup({
        icon: "lock",
        title: DO,
        subtitle: MO,
        confirmText: OO("general:ok"),
        cancelText: ""
      })
    }
  },
  12880: (OO, DO, MO) => {
    MO.d(DO, {
      e: () => HO,
      f: () => kO,
      g: () => IO,
      j: () => QO,
      l: () => LO,
      p: () => zO,
      r: () => gO
    });
    var TO = MO(861),
      SO = MO(7078);

    function HO(OO) {
      return IO(OO) === TO.d.gameOrPluginOnPlayerAuthRejected.code
    }

    function IO(OO) {
      return "object" === typeof OO && null !== OO ? OO.code : void 0
    }
    const uO = new Set([TO.d.failedConnectionArgs.code, TO.d.failedConnectionArgs2.code, TO.d.failedConnectionArgs4.code, TO.d.failedConnectionArgs5.code]);

    function kO(OO) {
      return "refused" === (null === OO || void 0 === OO ? void 0 : OO.at) && uO.has(OO.code)
    }
    let aO = 0;

    function QO() {
      return aO++, 1 === aO ? "general:joinNotVerified" : "general:joinNotVerifiedAgain"
    }

    function LO(OO) {
      var DO;
      return null !== (DO = Object.keys(SO.e).find((DO => SO.e[DO] === OO))) && void 0 !== DO ? DO : null
    }

    function gO(OO) {
      return "notWhitelisted" === OO ? "customLobby:cantJoinNotWhitelistedTitle" : "customLobby:cantJoinWorld"
    }
    const zO = {
      private: "customLobby:cantJoinPrivate",
      notWhitelisted: "customLobby:cantJoinNotWhitelisted",
      banned: "customLobby:cantJoinBanned",
      adminLocked: "customLobby:cantJoinAdminLocked"
    }
  },
  13104: (OO, DO, MO) => {
    MO.d(DO, {
      b: () => SO,
      f: () => TO
    });
    const TO = "skyblockSkills",
      SO = "skills_test_gym"
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);