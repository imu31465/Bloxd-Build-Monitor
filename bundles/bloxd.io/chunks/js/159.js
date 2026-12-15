export const id = 159;
export const ids = [159];
export const modules = {
  40901: (OO, yO, EO) => {
    EO.d(yO, {
      e: () => KO
    });
    var kO = EO(1431),
      LO = EO(1228),
      zO = EO(1230),
      nO = EO.n(zO),
      dO = EO(58),
      BO = EO(1812),
      HO = EO(4684),
      QO = EO(1358),
      hO = EO(3875),
      VO = EO(1772),
      tO = EO(4626),
      gO = EO(4358),
      wO = EO(4740),
      bO = EO(1284),
      DO = EO(1265);
    const UO = 15e3,
      RO = 2500;

    function KO(OO) {
      var yO;
      let {
        eventName: EO,
        inPlace: zO = !1,
        children: KO
      } = OO;
      const {
        t: FO
      } = (0, QO.B)(), fO = LO.g[EO], [GO, ZO] = (0, dO.useState)((() => Date.now() >= fO.endsAt.getTime())), [vO, JO] = (0, dO.useState)("overall"), pO = function(OO, yO) {
        const {
          userContext: EO,
          isUserContextUpdating: kO
        } = (0, bO.d)(), LO = `${OO}:${yO}`, [zO, nO] = (0, dO.useState)({
          requestKey: LO,
          leaderboard: {
            status: "loading"
          }
        });
        return (0, dO.useEffect)((() => {
          if (kO) return;
          let zO, dO = !1;
          const HO = async () => {
            if ("visible" === document.visibilityState) try {
              const kO = await BO.d.getGameEventLeaderboard(EO, {
                event: OO,
                scope: yO
              });
              dO || nO({
                requestKey: LO,
                leaderboard: {
                  status: "loaded",
                  leaderboard: kO
                }
              })
            } catch {
              dO || nO((OO => OO.requestKey === LO && "loaded" === OO.leaderboard.status ? OO : {
                requestKey: LO,
                leaderboard: {
                  status: "unavailable"
                }
              }))
            }
            dO || (zO = setTimeout(HO, UO))
          };
          return HO(), () => {
            dO = !0, clearTimeout(zO)
          }
        }), [OO, yO, LO, EO, kO]), zO.requestKey === LO ? zO.leaderboard : {
          status: "loading"
        }
      }(EO, vO), mO = function(OO) {
        const yO = (0, dO.useRef)(null),
          EO = (0, dO.useRef)(0),
          kO = (0, dO.useRef)(),
          [LO, zO] = (0, dO.useState)({});
        return (0, dO.useEffect)((() => {
          const LO = null === OO || void 0 === OO ? void 0 : OO.entries;
          if (!LO) return;
          const nO = new Map(LO.map((OO => [OO.player.name, OO.value]))),
            dO = yO.current;
          if (yO.current = nO, null === dO) return;
          const BO = {};
          for (const [OO, yO] of nO) {
            const kO = dO.get(OO);
            void 0 !== kO && yO > kO && (BO[OO] = {
              amount: yO - kO,
              key: EO.current++
            })
          }
          0 !== Object.keys(BO).length && (zO(BO), clearTimeout(kO.current), kO.current = setTimeout((() => {
            zO({})
          }), RO))
        }), [OO]), (0, dO.useEffect)((() => () => {
          clearTimeout(kO.current)
        }), []), LO
      }("loaded" === pO.status ? pO.leaderboard : null), jO = function(OO) {
        const [yO, EO] = (0, dO.useState)(null), kO = "loaded" === OO.status ? OO.leaderboard.goalProgress : void 0;
        return (0, dO.useEffect)((() => {
          kO && EO(kO)
        }), [kO]), yO
      }(pO), sO = hO.c[`profileEffect_${fO.prizePack}`], oO = sO ? null : (0, HO.c)(fO.prizePack);
      if (GO) return null;
      const iO = "loaded" === pO.status ? pO.leaderboard : null,
        lO = null !== (yO = null === iO || void 0 === iO ? void 0 : iO.entries) && void 0 !== yO ? yO : null,
        TO = null !== iO && void 0 !== iO && iO.own && null !== lO && !lO.some((OO => OO.isOwn)) ? iO.own : null;
      return (0, DO.jsx)("section", {
        className: nO()("GameEventPanel", "AnimFadeIn", {
          GameEventPanelInPlace: zO
        }),
        children: (0, DO.jsxs)(kO.b, {
          level: 3,
          size: "medium",
          className: "GameEventPanelCard",
          children: [(0, DO.jsxs)("div", {
            className: "GameEventPanelInfo",
            children: [(0, DO.jsxs)("div", {
              className: "GameEventPanelStatus",
              children: [(0, DO.jsxs)("span", {
                className: "GameEventPanelLive",
                children: [(0, DO.jsx)("span", {
                  className: "GameEventPanelLiveDot"
                }), FO("gameEvents:live")]
              }), (0, DO.jsxs)("span", {
                className: "GameEventPanelEndsIn",
                children: [FO("gameEvents:endsIn"), (0, DO.jsx)(gO.e, {
                  toTime: fO.endsAt,
                  onReachEndOfCountdown: () => {
                    ZO(!0)
                  }
                })]
              })]
            }), (0, DO.jsx)("h2", {
              className: "GameEventPanelTitle",
              children: FO(fO.titleKey)
            }), fO.descriptionKey && (0, DO.jsx)("p", {
              className: "GameEventPanelDescription",
              children: FO(fO.descriptionKey)
            }), (0, DO.jsxs)("div", {
              className: "GameEventPanelPrize",
              children: [(0, DO.jsxs)("div", {
                className: "GameEventPanelPrizeSummary",
                children: [(sO || oO) && (0, DO.jsxs)("div", {
                  className: "GameEventPanelPrizePreview",
                  children: [sO && (0, DO.jsx)(sO, {}), oO && (0, DO.jsx)("img", {
                    className: "GameEventPanelPrizeImage",
                    src: oO,
                    alt: ""
                  })]
                }), (0, DO.jsxs)("div", {
                  className: "GameEventPanelPrizeText",
                  children: [(0, DO.jsx)("div", {
                    className: "GameEventPanelPrizeLabel",
                    children: FO("gameEvents:prize")
                  }), (0, DO.jsx)("div", {
                    className: "GameEventPanelPrizeName",
                    children: FO(fO.prizeNameKey)
                  })]
                })]
              }), (0, DO.jsx)(cO, {
                event: fO,
                progress: jO
              })]
            })]
          }), (0, DO.jsxs)("div", {
            className: "GameEventPanelLeaderboard",
            children: [(0, DO.jsxs)("div", {
              className: "GameEventPanelLeaderboardHeader",
              children: [(0, DO.jsx)("h3", {
                className: "GameEventPanelLeaderboardTitle",
                children: FO(fO.leaderboard.titleKey)
              }), (0, DO.jsx)(wO.c, {
                ariaLabel: FO("gameEvents:leaderboardScope"),
                options: LO.d.map((OO => ({
                  value: OO,
                  label: FO(`gameEvents:${OO}Scope`)
                }))),
                value: vO,
                onChange: JO
              })]
            }), "loading" === pO.status && (0, DO.jsx)("div", {
              className: "GameEventPanelLeaderboardLoader AnimFadeIn",
              children: (0, DO.jsx)(VO.d, {})
            }), ("unavailable" === pO.status || "loaded" === pO.status && null === lO) && (0, DO.jsx)("div", {
              className: "GameEventPanelLeaderboardMessage",
              children: FO("gameEvents:leaderboardUnavailable")
            }), null !== lO && 0 === lO.length && (0, DO.jsx)("div", {
              className: "GameEventPanelLeaderboardMessage",
              children: FO("friends" === vO ? "gameEvents:friendsLeaderboardEmpty" : "gameEvents:leaderboardEmpty")
            }), null !== lO && lO.length > 0 && (0, DO.jsx)("ol", {
              className: "GameEventPanelRows",
              children: lO.map((OO => {
                const yO = mO[OO.player.name];
                return (0, DO.jsxs)("li", {
                  className: nO()("GameEventPanelRow", {
                    GameEventPanelRowOwn: OO.isOwn,
                    GameEventPanelRowTop: OO.rank <= 3
                  }),
                  children: [(0, DO.jsxs)("span", {
                    className: "GameEventPanelRank",
                    children: ["#", OO.rank]
                  }), (0, DO.jsx)("div", {
                    className: "GameEventPanelPlayer",
                    children: (0, DO.jsx)(tO.d, {
                      playerSocialPreview: {
                        ...OO.player,
                        location: {
                          status: "offline"
                        }
                      },
                      showLocation: !1
                    })
                  }), void 0 !== yO && (0, DO.jsxs)("span", {
                    className: "GameEventPanelGain",
                    children: ["+", yO.amount.toLocaleString()]
                  }, yO.key), (0, DO.jsx)("span", {
                    className: "GameEventPanelScore",
                    children: OO.value.toLocaleString()
                  })]
                }, OO.player.name)
              }))
            }), TO && (0, DO.jsxs)("div", {
              className: "GameEventPanelRow GameEventPanelRowOwn GameEventPanelOwnRow",
              children: [(0, DO.jsxs)("span", {
                className: "GameEventPanelRank",
                children: ["#", TO.rank.toLocaleString()]
              }), (0, DO.jsx)("span", {
                className: "GameEventPanelPlayer",
                children: FO("gameEvents:yourPlace")
              }), (0, DO.jsx)("span", {
                className: "GameEventPanelScore",
                children: TO.value.toLocaleString()
              })]
            })]
          }), KO]
        })
      })
    }

    function cO(OO) {
      let {
        event: yO,
        progress: EO
      } = OO;
      const {
        t: kO
      } = (0, QO.B)(), LO = null !== EO && yO.prizeGoals.some(((OO, yO) => EO[yO] >= OO.target));
      let zO = 1 === yO.prizeGoals.length ? "gameEvents:goalHeading" : "gameEvents:goalsHeading";
      return LO && (zO = "gameEvents:prizeEarned"), (0, DO.jsxs)("div", {
        className: "GameEventPanelGoals",
        children: [(0, DO.jsx)("div", {
          className: "GameEventPanelGoalsHeading",
          children: kO(zO)
        }), (0, DO.jsx)("div", {
          className: "GameEventPanelGoalRow",
          children: yO.prizeGoals.map(((OO, yO) => {
            const LO = null === EO ? null : Math.min(EO[yO], OO.target);
            return (0, DO.jsxs)(dO.Fragment, {
              children: [yO > 0 && (0, DO.jsx)("div", {
                className: "GameEventPanelGoalsOr",
                children: kO("gameEvents:goalsOr")
              }), (0, DO.jsxs)("div", {
                className: nO()("GameEventPanelGoal", {
                  GameEventPanelGoalDone: LO === OO.target
                }),
                children: [(0, DO.jsx)("span", {
                  className: "GameEventPanelGoalLabel",
                  children: kO(OO.labelKey)
                }), (0, DO.jsxs)("div", {
                  className: "GameEventPanelGoalBar",
                  children: [(0, DO.jsx)("div", {
                    className: "GameEventPanelGoalBarFill",
                    style: {
                      width: (null !== LO && void 0 !== LO ? LO : 0) / OO.target * 100 + "%"
                    }
                  }), null !== LO && (0, DO.jsxs)("span", {
                    className: "GameEventPanelGoalCount",
                    children: [LO.toLocaleString(), " / ", OO.target.toLocaleString()]
                  })]
                })]
              })]
            }, OO.board)
          }))
        })]
      })
    }
  },
  40899: (OO, yO, EO) => {
    EO.r(yO), EO.d(yO, {
      default: () => uy
    });
    var kO = EO(1431),
      LO = EO(399),
      zO = EO(4856),
      nO = EO(4804),
      dO = EO(4876),
      BO = EO(6079),
      HO = EO(1358),
      QO = EO(32),
      hO = EO(2158),
      VO = EO(1643),
      tO = EO(1768),
      gO = EO(1230),
      wO = EO.n(gO),
      bO = EO(2086),
      DO = EO(58),
      UO = EO(74),
      RO = EO(2871),
      KO = EO(109),
      cO = EO(1940),
      FO = EO(1284),
      fO = EO(5913),
      GO = EO(6534),
      ZO = EO(4358),
      vO = EO(2391),
      JO = EO(6049),
      pO = EO(40901),
      mO = EO(1857),
      jO = EO(1922),
      sO = EO(1221),
      oO = EO(1151),
      iO = EO(6040),
      lO = EO(1265);

    function TO(OO) {
      let {
        gameNameWithVariation: yO
      } = OO;
      const EO = (0, mO.D)(yO),
        [kO, LO] = (0, DO.useState)(null);
      if ((0, DO.useEffect)((() => {
          if (!EO) return;
          let OO = !0;
          return (0, jO.j)(EO).then((yO => {
            OO && LO(yO)
          })).catch((OO => {
            console.error(`Failed to load the page copy for ${EO.name}`, OO)
          })), () => {
            OO = !1
          }
        }), [EO]), !EO || !kO || kO.name !== EO.name) return null;
      const zO = (0, jO.g)(kO),
        nO = new Set((0, sO.b)((0, oO.n)()).map((OO => (0, mO.t)(OO)))),
        dO = kO.similarGames.filter((OO => nO.has((0, mO.t)(OO))));
      return (0, lO.jsx)("div", {
        className: "GamePageContent",
        children: (0, lO.jsxs)("div", {
          className: "GamePageContentColumns",
          children: [(0, lO.jsxs)("section", {
            className: "GamePageContentSection",
            children: [(0, lO.jsx)("h2", {
              children: zO.whatIs
            }), kO.whatIs.map((OO => (0, lO.jsx)("p", {
              children: OO
            }, OO)))]
          }), (0, lO.jsxs)("section", {
            className: "GamePageContentSection",
            children: [(0, lO.jsx)("h2", {
              children: zO.howToPlay
            }), kO.howToPlay.map((OO => (0, lO.jsx)("p", {
              children: OO
            }, OO)))]
          }), (0, lO.jsxs)("section", {
            className: "GamePageContentSection",
            children: [(0, lO.jsx)("h2", {
              children: zO.features
            }), (0, lO.jsx)("ul", {
              children: kO.features.map((OO => (0, lO.jsx)("li", {
                children: OO
              }, OO)))
            })]
          }), (0, lO.jsxs)("aside", {
            className: "GamePageContentSection",
            children: [(0, lO.jsx)("h2", {
              children: zO.tips
            }), (0, lO.jsx)("ul", {
              children: kO.tips.map((OO => (0, lO.jsx)("li", {
                children: OO
              }, OO)))
            })]
          }), (0, lO.jsxs)("section", {
            className: "GamePageContentSection GamePageContentFaq",
            children: [(0, lO.jsx)("h2", {
              children: zO.faq
            }), kO.faq.map((OO => {
              let {
                question: yO,
                answer: EO
              } = OO;
              return (0, lO.jsxs)("div", {
                className: "GamePageContentFaqItem",
                children: [(0, lO.jsx)("h3", {
                  children: yO
                }), (0, lO.jsx)("p", {
                  children: EO
                })]
              }, yO)
            }))]
          }), dO.length > 0 && (0, lO.jsxs)("nav", {
            className: "GamePageContentSection GamePageContentSimilarGamesSection",
            children: [(0, lO.jsx)("h2", {
              children: zO.similarGames
            }), (0, lO.jsx)("ul", {
              className: "GamePageContentSimilarGames",
              children: dO.map((OO => (0, lO.jsx)("li", {
                children: (0, lO.jsx)(iO.d, {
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
    var uO = EO(1772),
      qO = EO(1674),
      xO = EO(92),
      NO = EO(1812),
      IO = EO(1286),
      YO = EO(38243),
      XO = EO(2026),
      aO = EO(1836),
      CO = EO(1829),
      PO = EO(1937),
      rO = EO(1779),
      WO = EO(1631),
      AO = EO(2839),
      eO = EO(4626),
      SO = EO(704),
      MO = EO(699),
      Oy = EO(404),
      yy = EO(1213),
      Ey = EO(1850),
      ky = EO(1123),
      Ly = EO(1120),
      zy = EO(21),
      ny = EO(4248),
      dy = EO(111),
      By = EO(4234),
      Hy = EO(393),
      Qy = EO(8996),
      hy = EO(2762),
      Vy = EO(1461);

    function ty(OO) {
      let {
        preview: yO,
        isBroken: EO
      } = OO;
      const kO = null === yO ? null : (0, nO.g)(yO, "small"),
        LO = (0, zO.f)(null !== kO && void 0 !== kO ? kO : nO.q);
      return null === yO ? (0, lO.jsx)("div", {
        className: wO()("FeaturedGamesPopupSlotThumbnail FeaturedGamesPopupSlotThumbnailEmpty", {
          FeaturedGamesPopupSlotThumbnailBroken: EO
        }),
        children: (0, lO.jsx)(qO.c, {
          name: EO ? "triangle-exclamation" : "star"
        })
      }) : (0, lO.jsx)("div", {
        className: wO()("FeaturedGamesPopupSlotThumbnail", BO.h),
        style: (0, BO.e)(LO),
        role: "img",
        "aria-label": yO.name,
        children: (0, lO.jsx)(BO.b, {
          image: LO
        })
      })
    }

    function gy(OO) {
      let {
        schematicId: yO,
        gameName: EO
      } = OO;
      const {
        userContext: kO
      } = (0, FO.d)(), zO = (0, hy.e)(), [nO, dO] = (0, DO.useState)(null), [BO, HO] = (0, DO.useState)(null), [QO, hO] = (0, DO.useState)(!1), VO = (0, DO.useCallback)((() => {
        HO(null), NO.d.getFeaturedGames(kO).then((OO => {
          zO.current && dO(OO.slots)
        })).catch((OO => {
          console.error("Failed to get featured games", OO), zO.current && HO("Failed to load featured games")
        }))
      }), [kO, zO]);
      (0, DO.useEffect)((() => {
        VO()
      }), [VO]);
      const gO = (OO, yO) => {
        QO || (hO(!0), NO.d.setFeaturedGame(kO, OO, yO).then((() => {
          zO.current && VO()
        })).catch((OO => {
          console.error("Failed to set featured game", OO), zO.current && HO("Failed to update the featured slot")
        })).finally((() => {
          zO.current && hO(!1)
        })))
      };
      return (0, lO.jsxs)("div", {
        className: "FeaturedGamesPopupBody",
        children: [(0, lO.jsx)(Vy.c, {
          role: "heading",
          "aria-level": 1,
          children: "Featured Games"
        }), !nO && !BO && (0, lO.jsx)("div", {
          className: "FeaturedGamesPopupLoader",
          children: (0, lO.jsx)(uO.d, {})
        }), BO && (0, lO.jsx)("div", {
          className: "FeaturedGamesPopupError",
          children: BO
        }), nO && (0, lO.jsxs)(lO.Fragment, {
          children: [(0, lO.jsx)("div", {
            className: "FeaturedGamesPopupSlots",
            children: nO.map((OO => {
              const EO = OO.schematicId === yO,
                kO = null === OO.schematicId,
                {
                  categoryGroup: zO
                } = LO.I[OO.slotId];
              return (0, lO.jsxs)("div", {
                className: "FeaturedGamesPopupSlot",
                children: [(0, lO.jsx)(ty, {
                  preview: OO.preview,
                  isBroken: !kO
                }), (0, lO.jsxs)("div", {
                  className: "FeaturedGamesPopupSlotText",
                  children: [(0, lO.jsxs)("div", {
                    className: "FeaturedGamesPopupSlotLabel",
                    children: [(0, LO.fb)(zO), " \xb7 position", " ", (0, LO.M)(OO.slotId, LO.xb) + 1, " of", " ", (0, LO.vb)(zO, LO.xb)]
                  }), kO && (0, lO.jsx)("div", {
                    className: "FeaturedGamesPopupSlotEmpty",
                    children: "Empty"
                  }), !kO && null !== OO.preview && (0, lO.jsx)("div", {
                    className: "FeaturedGamesPopupSlotGame",
                    children: OO.preview.name
                  }), !kO && null === OO.preview && (0, lO.jsxs)("div", {
                    className: "FeaturedGamesPopupSlotMissing",
                    children: [(0, lO.jsx)(qO.c, {
                      name: "triangle-exclamation"
                    }), " Pinned game is no longer published"]
                  })]
                }), (0, lO.jsxs)("div", {
                  className: "FeaturedGamesPopupSlotActions",
                  children: [kO && (0, lO.jsxs)(tO.o, {
                    className: "FeaturedGamesPopupSlotButton",
                    onClick: () => {
                      gO(OO.slotId, yO)
                    },
                    disabled: QO,
                    children: [(0, lO.jsx)(qO.c, {
                      name: "star"
                    }), " Feature here"]
                  }), !kO && !EO && (0, lO.jsxs)(tO.X, {
                    className: "FeaturedGamesPopupSlotButton",
                    onClick: () => {
                      gO(OO.slotId, yO)
                    },
                    disabled: QO,
                    children: [(0, lO.jsx)(qO.c, {
                      name: "star"
                    }), " Replace"]
                  }), !kO && (0, lO.jsxs)(tO.N, {
                    className: "FeaturedGamesPopupSlotButton",
                    onClick: () => {
                      gO(OO.slotId, null)
                    },
                    disabled: QO,
                    children: [(0, lO.jsx)(qO.c, {
                      name: "xmark"
                    }), " Clear"]
                  })]
                })]
              }, OO.slotId)
            }))
          }), (0, lO.jsx)("p", {
            className: "FeaturedGamesPopupHint",
            children: "A game leaves its slot once it ranks higher on its own."
          })]
        })]
      })
    }
    var wy = EO(6800),
      by = EO(6566),
      Dy = EO(5947);
    const Uy = 8,
      Ry = 12;

    function Ky(OO) {
      let {
        customLobbies: yO,
        favouriteLobbies: EO,
        toggleLikeLobby: kO,
        showReport: LO
      } = OO;
      const [zO, nO] = (0, DO.useState)(Uy);
      return (0, DO.useEffect)((() => {
        if (zO >= yO.length) return;
        let OO = !0;
        return (0, Dy.c)().then((() => {
          OO && nO(zO + Ry)
        })), () => {
          OO = !1
        }
      }), [zO, yO.length]), (0, lO.jsx)(lO.Fragment, {
        children: yO.slice(0, zO).map((OO => (0, lO.jsx)(by.f, {
          customLobby: OO,
          favouriteLobbies: EO,
          toggleLikeLobby: kO,
          showReport: LO
        }, OO.name)))
      })
    }
    var cy = EO(6571),
      Fy = EO(6580),
      fy = EO(6550),
      Gy = EO(6114),
      Zy = EO(6738),
      vy = EO(2868),
      Jy = EO(1973);
    var py = EO(11924);
    var my = EO(373);
    const jy = {
      skyblock: [EO(40909).d]
    };
    var sy = EO(692);
    const oy = {
      listedVariations: null,
      backgroundImage: nO.q,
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

    function iy(OO, yO) {
      const EO = dy.i[OO.schematicId];
      return {
        listedVariations: [],
        backgroundImage: (0, nO.g)(OO, "large"),
        badges: [],
        category: OO.gameCategory,
        title: void 0 !== (null === EO || void 0 === EO ? void 0 : EO.title) ? yO(EO.title) : OO.name,
        variationTitle: null,
        description: void 0 !== (null === EO || void 0 === EO ? void 0 : EO.description) ? yO(EO.description) : OO.description,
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

    function ly(OO) {
      var yO, EO, kO;
      return null !== (yO = null !== (EO = (0, my.j)() ? function(OO) {
        for (const [yO, EO] of Object.entries(jy)) {
          const kO = [yO, ...EO.map((OO => (0, Oy.Bb)(yO, OO)))];
          if (kO.includes(OO)) return kO
        }
        return null
      }(OO) : null) && void 0 !== EO ? EO : null === (kO = dy.b[OO]) || void 0 === kO ? void 0 : kO.listedVariations) && void 0 !== yO ? yO : null
    }
    const Ty = (0, By.b)() ? (0, DO.lazy)((() => Promise.all([EO.e(303), EO.e(334), EO.e(302), EO.e(314), EO.e(282)]).then((() => EO(54022))))) : null;

    function uy() {
      const {
        gameNameWithVariation: OO
      } = (0, aO.z)();
      if ((0, DO.useEffect)(Gy.m, []), OO && (0, SO.s)(OO)) return (0, lO.jsx)(qy, {
        urlId: OO
      }, OO);
      const yO = OO && (0, MO.k)(OO) ? OO : "firstParty";
      return (0, lO.jsx)(Ny, {}, yO)
    }

    function qy(OO) {
      let {
        urlId: yO
      } = OO;
      const {
        t: EO
      } = (0, HO.B)(), {
        userContext: kO,
        isUserContextUpdating: LO
      } = (0, FO.d)(), zO = (0, DO.useMemo)((() => (0, XO.g)(yO)), [yO]);
      (0, DO.useMemo)((() => {
        if (null === zO) return;
        const OO = IO.userContextManager.peekCurrentUserContext();
        (null !== OO ? NO.d.getGame(OO, zO.schematicId) : IO.userContextManager.getCurrentUserContext().then((OO => NO.d.getGame(OO, zO.schematicId)))).catch((OO => {
          null === (0, NO.h)(OO) && console.error(`Failed to get the custom game ${zO.schematicId}`, OO), (0, XO.f)(yO)
        }))
      }), [zO, yO]);
      const [nO, dO] = (0, DO.useState)(null), BO = (0, YO.c)();
      (0, DO.useEffect)((() => {
        if (null !== zO || LO) return;
        let OO = !0;
        return NO.d.getGameByUrlId(kO, yO).then((kO => {
          OO && (kO.takenDown ? xy(EO, kO) : dO({
            urlId: yO,
            game: kO
          }))
        })).catch((kO => {
          const LO = null !== (0, NO.h)(kO);
          LO || console.error(`Failed to find the custom game with urlId ${yO}`, kO), OO && (LO ? xy(EO, null) : (0, CO.navigateToHomePage)())
        })), () => {
          OO = !1
        }
      }), [yO, zO, LO, kO, EO]);
      const QO = null !== zO && void 0 !== zO ? zO : (null === nO || void 0 === nO ? void 0 : nO.urlId) === yO ? nO.game : null;
      return null === QO ? (0, lO.jsx)(uO.d, {}) : BO ? (0, lO.jsx)(Ny, {
        gameNameWithVariation: (0, MO.t)(QO.schematicId),
        knownCustomGame: QO
      }, QO.schematicId) : null
    }

    function xy(OO, yO) {
      (0, CO.navigateToHomePage)(), (0, py.g)(OO, yO)
    }

    function Ny(OO) {
      var yO, EO, dO, gO, jO, sO, oO, iO;
      let {
        gameNameWithVariation: uO,
        knownCustomGame: IO = null
      } = OO;
      const {
        t: YO
      } = (0, HO.B)();
      (0, ny.j)();
      const XO = (0, ny.o)(),
        {
          userContext: rO,
          isUserContextUpdating: SO
        } = (0, FO.d)(),
        By = (0, fy.g)(),
        hy = (0, CO.useNavigatePreserveSearch)(),
        Vy = (0, aO.z)(),
        ty = (0, DO.useMemo)((() => uO ? {
          gameNameWithVariation: uO
        } : Vy), [uO, Vy]),
        Dy = (0, ky.r)(ty),
        Uy = (0, DO.useMemo)((() => {
          const OO = function(OO) {
            var yO, EO;
            const kO = ly(OO);
            if (!kO || 0 === kO.length || kO.includes(OO)) return OO;
            const LO = QO.i.getItem((0, RO.k)(OO));
            if (LO && kO.includes(LO)) return LO;
            return null !== (yO = null === (EO = dy.b[OO]) || void 0 === EO ? void 0 : EO.defaultListedVariation) && void 0 !== yO ? yO : kO[0]
          }(Dy.gameNameWithVariation);
          return OO === Dy.gameNameWithVariation ? Dy : {
            ...Dy,
            gameNameWithVariation: OO
          }
        }), [Dy]);
      (0, DO.useEffect)((() => {
        const OO = Dy.gameNameWithVariation;
        Uy.gameNameWithVariation !== OO && OO !== (0, Oy.Cb)(OO) && hy((0, mO.w)(Uy.gameNameWithVariation), {
          replace: !0
        })
      }), [Uy.gameNameWithVariation, Dy.gameNameWithVariation, hy]);
      const Ry = (0, vy.r)({
        kind: "play",
        gameNameWithVariation: Uy.gameNameWithVariation,
        lobbyName: null
      });
      var Gy;
      Gy = Dy.gameNameWithVariation, (0, DO.useEffect)((() => (Jy.e.setViewingGame(Gy), () => {
        Jy.e.setViewingGame(null)
      })), [Gy]);
      const [py, my] = (0, DO.useState)(""), jy = DO.useRef(null), [uy, qy] = (0, DO.useState)(), Ny = (0, MO.k)(Uy.gameNameWithVariation), Yy = (0, DO.useMemo)((() => Ny ? null : function(OO, yO, EO) {
        var kO, LO;
        const zO = dy.b[OO];
        return (0, sy.C)(zO) ? null : {
          listedVariations: ly(OO),
          backgroundImage: (0, nO.l)(OO, (0, nO.d)(zO)),
          badges: (0, hO.filterBadges)(zO.badges),
          category: zO.type,
          title: EO(zO.title),
          variationTitle: zO.variationTitle ? EO(zO.variationTitle) : null,
          description: EO(zO.description),
          ownerSocialPreviewWithoutLocation: null,
          ccu: null !== yO ? null !== (kO = yO[OO]) && void 0 !== kO ? kO : 0 : null,
          favourites: null,
          isFavourite: null,
          useRejoinLastLobbyButton: zO.useRejoinLastLobbyButton,
          showWorldsInsteadOfCustomLobbies: zO.showWorldsInsteadOfCustomLobbies,
          canCreateCustomLobbies: null === (LO = zO.canCreateCustomLobbies) || void 0 === LO || LO,
          countdownInformation: (0, RO.g)(OO)
        }
      }(Uy.gameNameWithVariation, XO, YO)), [Ny, Uy.gameNameWithVariation, XO, YO]), [Xy, ay] = (0, DO.useState)(!1), [Cy, Py] = (0, DO.useState)(null), [ry, Wy] = (0, DO.useState)((() => IO ? iy(IO, YO) : oy)), Ay = null !== Yy && void 0 !== Yy ? Yy : ry, [ey] = (0, DO.useState)(Ay === oy), Sy = (0, zO.f)(Ay.backgroundImage, {
        keepPrevious: !0,
        decode: !0
      }), {
        recentlyPlayedPublicLobbies: My,
        recentlyPlayedCustomLobbies: OE
      } = (0, DO.useMemo)((() => function(OO, yO, EO, kO) {
        var LO;
        const zO = OO => {
            const EO = (0, MO.r)(OO),
              kO = yO.find((yO => "custom" === yO.type ? yO.schematicId === EO : yO.gameNameWithVariation === OO));
            return kO ? [...kO.recentLobbies] : []
          },
          nO = (0, hO.getRecentGameNameWithVariationLobbiesKey)(OO),
          dO = null !== (LO = QO.i.getItem(nO)) && void 0 !== LO ? LO : [],
          BO = [...zO(OO), ...dO],
          HO = [];
        for (const QO of BO)(0, Hy.E)(QO) && !HO.includes(QO) && HO.push(QO);
        let VO = BO;
        if (EO) {
          const OO = zO("classic_worlds"),
            yO = BO.filter((yO => !OO.includes(yO)));
          VO = [...OO, ...yO]
        }
        const tO = [],
          gO = !1 === kO ? [] : VO;
        for (const QO of gO)(0, Hy.E)(QO) || tO.includes(QO) || tO.push(QO);
        return {
          recentlyPlayedPublicLobbies: HO,
          recentlyPlayedCustomLobbies: tO
        }
      }(Uy.gameNameWithVariation, By, Ay.showWorldsInsteadOfCustomLobbies, Ay.canCreateCustomLobbies)), [Uy.gameNameWithVariation, By, Ay.showWorldsInsteadOfCustomLobbies, Ay.canCreateCustomLobbies]), [yE, EE] = (0, DO.useState)(!0), [kE, LE] = (0, DO.useState)([]), [zE, nE] = (0, DO.useState)(null), [dE, BE] = (0, DO.useState)("explore"), HE = (0, DO.useRef)(!1), QE = (0, DO.useCallback)((OO => {
        (0, UO.unstable_batchedUpdates)((() => {
          qy(OO), Wy((yO => ({
            ...iy(OO, YO),
            isFavourite: yO.isFavourite
          })))
        }))
      }), [YO]);
      (0, DO.useEffect)((() => {
        null === zy.e.get("gameEntrySource") && (0, zy.n)("gameInformationPageDirect")
      }), []);
      const hE = (0, DO.useRef)(null);
      (0, DO.useEffect)((() => {
        const OO = OO => {
            hE.current = OO.target instanceof Element ? OO.target.closest("a, button") : null
          },
          yO = OO => {
            "Tab" === OO.key && (hE.current = null)
          };
        return document.addEventListener("pointerdown", OO, !0), document.addEventListener("keydown", yO, !0), () => {
          document.removeEventListener("pointerdown", OO, !0), document.removeEventListener("keydown", yO, !0)
        }
      }), []), (0, fO.d)("Enter", (OO => {
        const yO = OO.target instanceof Element ? OO.target : null;
        if (OO.defaultPrevented || null !== yO && void 0 !== yO && yO.closest("input, textarea, select")) return;
        const EO = null === yO || void 0 === yO ? void 0 : yO.closest("a, button");
        EO && EO !== hE.current || (OO.preventDefault(), FE())
      })), (0, GO.b)(CO.navigateToHomePage);
      const VE = My.length > 0 || OE.length > 0,
        tE = My[0],
        gE = Ry.asksLeader || !Ay.useRejoinLastLobbyButton || 0 === My.length,
        wE = Ny && null === Ay.ownerSocialPreviewWithoutLocation,
        bE = rO.getPlayerName() === (null === uy || void 0 === uy || null === (yO = uy.owner) || void 0 === yO ? void 0 : yO.name),
        DE = null !== (EO = null === (dO = Ay.badges.find((OO => "event" === OO.type))) || void 0 === dO ? void 0 : dO.event) && void 0 !== EO ? EO : null,
        UE = gE ? tO.j : tO.d,
        RE = function(OO, yO, EO, kO) {
          const LO = void 0 === yO || EO ? null : kO("homePage:rejoinLobbyNumber", {
            number: yO
          });
          return OO.length > 0 ? {
            target: OO,
            label: kO("general:join"),
            reserveLabel: LO
          } : {
            target: yO,
            label: null !== LO && void 0 !== LO ? LO : kO("general:join"),
            reserveLabel: null
          }
        }(py, tE, !gE, YO),
        KE = (0, lO.jsx)(VO.g, {
          tooltipInner: (0, lO.jsx)("div", {
            children: YO("homePage:quickPlayInfo")
          }),
          hoverOnly: !0,
          children: (0, lO.jsx)(UE, {
            className: "GameInformationButton",
            padDefaultFocus: gE,
            disabled: Ry.requested,
            onClick: () => {
              FE()
            },
            children: (0, lO.jsxs)("div", {
              className: "GameInformationButtonInner",
              children: [gE && !Ry.requested && (0, lO.jsxs)(lO.Fragment, {
                children: [(0, lO.jsx)(qO.c, {
                  name: "play"
                }), " "]
              }), (0, vy.e)(YO, Ry, "homePage:quickPlay")]
            })
          })
        });
      (0, DO.useEffect)((() => {
        if (!Ny || SO) return;
        let OO = !0;
        const yO = (0, MO.r)(Uy.gameNameWithVariation);
        return NO.d.getGame(rO, yO).then((yO => {
          OO && (yO.takenDown ? Py({
            ownGame: yO
          }) : QE(yO))
        })).catch((yO => {
          const EO = null !== (0, NO.h)(yO);
          EO || console.error("Failed to get Custom Game information", yO), OO && (EO ? Py({
            ownGame: null
          }) : (0, CO.navigateToHomePage)())
        })), NO.d.getFavouriteGames(rO).then((EO => {
          OO && Wy((OO => ({
            ...OO,
            isFavourite: EO.includes(yO)
          })))
        })).catch((yO => {
          console.error("Failed to get favourite games", yO), OO && ay(!0)
        })), () => {
          OO = !1
        }
      }), [Ny, SO, Uy.gameNameWithVariation, QE, rO]), (0, DO.useEffect)((() => {
        null !== Cy && xy(YO, Cy.ownGame)
      }), [Cy, YO]);
      const cE = !Ny && null === Yy;

      function FE(OO) {
        (0, vy.o)(Uy.gameNameWithVariation, null !== OO && void 0 !== OO ? OO : null, "game_page", void 0 !== OO) || function(OO) {
          (0, Zy.g)();
          const yO = void 0 === OO ? (0, Ly.g)() : null;
          hy(null !== yO && void 0 !== yO ? yO : (0, KO.b)(Uy.gameNameWithVariation, OO))
        }(OO)
      }(0, DO.useEffect)((() => {
        cE && (0, CO.navigateToHomePage)()
      }), [cE]), (0, DO.useEffect)((() => {
        if (!1 === Ay.canCreateCustomLobbies) return;
        let OO = !0;
        return null !== Ay.showWorldsInsteadOfCustomLobbies && !1 === SO && (EE(!0), NO.d.getFavouriteLobbies(rO).then((OO => {
          nE(OO)
        })), NO.d.getOpenCustomLobbies(rO, {
          gameNameWithVariation: Ay.showWorldsInsteadOfCustomLobbies ? "classic" : Uy.gameNameWithVariation,
          onlyOwnedLobbies: "owned" === dE,
          onlyFavouriteLobbies: "favourite" === dE
        }).then((yO => {
          OO && (0, UO.unstable_batchedUpdates)((() => {
            LE(yO), EE(!1)
          }))
        })).catch((yO => {
          console.error("Failed to get open custom lobbies", yO), OO && EE(!1)
        }))), () => {
          OO = !1
        }
      }), [SO, Uy, dE, Ay.showWorldsInsteadOfCustomLobbies, Ay.canCreateCustomLobbies, rO]);
      const fE = (0, DO.useCallback)((async OO => {
          try {
            if (!zE) return;
            zE.includes(OO) ? (NO.d.unfavouriteLobby(rO, OO), nE(zE.filter((yO => yO !== OO)))) : (NO.d.favouriteLobby(rO, OO).catch((OO => {
              console.error("Failed to favourite lobby", OO)
            })), nE([...zE, OO]))
          } catch (yO) {
            console.error("Failed to like lobby", yO)
          }
        }), [rO, zE]),
        GE = (null === uy || void 0 === uy ? void 0 : uy.schematicId) === (0, MO.r)(Dy.gameNameWithVariation) ? uy : null,
        ZE = GE && (0, mO.F)(Dy.gameNameWithVariation, (OO => YO(OO)), GE);
      (0, PO.e)(GE && (0, mO.w)(Dy.gameNameWithVariation, GE));
      const vE = xO.featureFlags.canUseCustomLobbies && !0 === Ay.canCreateCustomLobbies;
      (0, DO.useEffect)((() => {
        vE && (0, AO.d)()
      }), [vE]);
      const JE = (0, lO.jsx)("div", {
        className: "GameInformationPageContentAnchor",
        children: (0, lO.jsx)(TO, {
          gameNameWithVariation: Uy.gameNameWithVariation
        })
      });
      return (0, lO.jsx)(lO.Fragment, {
        children: (0, lO.jsxs)("article", {
          className: wO()("GameInformation", {
            GameInformationFadeIn: ey,
            GameInformationReleaseCountdown: "releaseCountdown" === (null === (gO = Ay.countdownInformation) || void 0 === gO ? void 0 : gO.type)
          }),
          children: [ZE && (0, lO.jsx)(cO.d, {
            meta: ZE
          }), (0, lO.jsxs)("div", {
            className: "GameInformationInner",
            children: [(0, lO.jsxs)("div", {
              className: "GameInformationTop",
              children: [(0, lO.jsxs)("div", {
                className: "GameInformationTopBackgroundContainer",
                children: [(0, lO.jsx)("div", {
                  className: "GameInformationTopBackgroundColor"
                }), (0, lO.jsx)("div", {
                  className: wO()("GameInformationTopBackgroundImage", BO.h),
                  style: (0, BO.e)(Sy),
                  children: (0, lO.jsx)(BO.b, {
                    image: Sy
                  })
                })]
              }), (0, lO.jsxs)("div", {
                className: "GameInformationTopLeft",
                children: [(0, lO.jsx)(wy.d, {}), (0, lO.jsxs)("div", {
                  className: "GameInformationTopLeftBody",
                  children: [(0, lO.jsxs)("div", {
                    className: "GameInformationHeader",
                    children: [(0, lO.jsxs)("div", {
                      className: wO()("GameInformationHeaderTagList", {
                        GameInformationHeaderTagListPending: wE
                      }),
                      children: [Ay.badges.map((OO => (0, lO.jsx)(kO.b, {
                        level: 3,
                        surface: "page",
                        className: `GameInformationHeaderTag AnimFadeInScaleUp ${OO.type}`,
                        children: (0, lO.jsx)(JO.e, {
                          badge: OO
                        })
                      }, OO.type))), Ny && (0, lO.jsx)(kO.b, {
                        level: 3,
                        surface: "page",
                        className: "GameInformationHeaderTag playerCrafted AnimFadeInScaleUp",
                        children: (0, lO.jsx)(vO.b, {
                          text: (0, LO.$)({
                            type: "playerCrafted"
                          })
                        })
                      }), Ay.category && (0, lO.jsx)(kO.b, {
                        level: 3,
                        surface: "page",
                        className: "GameInformationHeaderTag CustomGameCategory AnimFadeInScaleUp",
                        children: (0, lO.jsx)(vO.b, {
                          text: [{
                            str: (0, LO.cb)(Ay.category).toUpperCase()
                          }]
                        })
                      }), null !== Ay.ccu && (0, lO.jsxs)(kO.b, {
                        level: 3,
                        surface: "raised",
                        className: "CustomGameChip CustomGameChipCcu AnimFadeIn",
                        children: [(0, lO.jsx)(qO.c, {
                          name: "user"
                        }), (0, Hy.K)(Ay.ccu), " online"]
                      }), null !== Ay.ownerSocialPreviewWithoutLocation && (0, lO.jsxs)(kO.b, {
                        level: 3,
                        surface: "raised",
                        className: "CustomGameChip CustomGameChipOwner AnimFadeIn",
                        children: [(0, lO.jsx)("span", {
                          children: "Made by"
                        }), (0, lO.jsx)(eO.d, {
                          playerSocialPreview: {
                            ...Ay.ownerSocialPreviewWithoutLocation,
                            location: {
                              status: "offline"
                            }
                          },
                          showLocation: !1,
                          linkToProfile: !0
                        })]
                      }), wE && (0, lO.jsxs)(kO.b, {
                        level: 3,
                        surface: "raised",
                        className: "CustomGameChip CustomGameChipOwner",
                        children: [(0, lO.jsx)("span", {
                          children: "Made by"
                        }), (0, lO.jsx)("div", {
                          className: "CustomGameChipOwnerPlaceholder"
                        })]
                      }), null !== Ay.favourites && (null !== Ay.isFavourite || Ny && !Xy) && (0, lO.jsx)(tO.u, {
                        onClick: () => {
                          ! function() {
                            if (!0 !== HE.current && (HE.current = !0, null !== Ay.isFavourite)) {
                              const OO = (0, MO.r)(Uy.gameNameWithVariation);
                              let yO;
                              Ay.isFavourite ? (yO = -1, NO.d.unfavouriteGame(rO, OO).catch((OO => {
                                console.error("Failed to get unfavourite game", OO)
                              })).finally((() => {
                                HE.current = !1
                              }))) : (yO = 1, NO.d.favouriteGame(rO, OO).catch((OO => {
                                console.error("Failed to get favourite game", OO)
                              })).finally((() => {
                                HE.current = !1
                              }))), Wy((OO => ({
                                ...OO,
                                isFavourite: !OO.isFavourite
                              }))), Wy((OO => ({
                                ...OO,
                                favourites: OO.favourites + yO
                              })))
                            }
                          }()
                        },
                        isLiked: null !== (jO = Ay.isFavourite) && void 0 !== jO && jO,
                        disabled: null === Ay.isFavourite,
                        className: wO()("CustomGameChip AnimFadeIn", {
                          CustomGameChipPending: null === Ay.isFavourite
                        })
                      }, null === Ay.isFavourite ? "pending" : "known"), Ny && !wE && xO.featureFlags.useSocialFeatures && !bE && (0, lO.jsx)(cy.d, {
                        targetType: "customGame",
                        targetId: (0, MO.r)(Uy.gameNameWithVariation),
                        className: "CustomGameChip AnimFadeIn"
                      }), (rO.playerHasRank("developer") || rO.playerHasRank("admin") && bE) && (0, lO.jsxs)(tO.j, {
                        className: "CustomGameChip AnimFadeIn",
                        onClick: () => {
                          hy((0, Ey.r)((0, yy.f)(Uy.gameNameWithVariation, !0)))
                        },
                        children: [(0, lO.jsx)(qO.c, {
                          name: "star-christmas"
                        }), " ", YO("studio:viewInStudio")]
                      }), Ny && rO.playerHasRank("developer") && (0, lO.jsxs)(tO.d, {
                        className: "CustomGameChip AnimFadeIn",
                        onClick: () => {
                          (0, Qy.c)({
                            schematicId: (0, MO.r)(Uy.gameNameWithVariation),
                            canOverride: !0
                          })
                        },
                        children: [(0, lO.jsx)(qO.c, {
                          name: "circle-info"
                        }), " Approval Info"]
                      }), Ny && rO.playerHasRank("developer") && (0, lO.jsxs)(tO.d, {
                        className: "CustomGameChip AnimFadeIn",
                        onClick: () => {
                          WO.NotificationProvider.showCustomPopup({
                            body: () => (0, lO.jsx)(gy, {
                              schematicId: (0, MO.r)(Uy.gameNameWithVariation),
                              gameName: Ay.title
                            }),
                            middleScreenPopupClassName: "FeaturedGamesPopup",
                            onClose: () => {},
                            unlockPointerKey: "featuredGamesPopup"
                          })
                        },
                        children: [(0, lO.jsx)(qO.c, {
                          name: "star"
                        }), " Featured Games"]
                      }), "updateCountdown" === (null === (sO = Ay.countdownInformation) || void 0 === sO ? void 0 : sO.type) && (0, lO.jsxs)(kO.b, {
                        level: 3,
                        className: "CustomGameChip GameChipUpdateCountdown AnimFadeIn",
                        children: [(0, lO.jsxs)("div", {
                          className: "GameChipUpdateCountdownTop",
                          children: ["Update in ", (0, lO.jsx)(ZO.e, {
                            toTime: Ay.countdownInformation.countdownToTime
                          })]
                        }), (0, lO.jsx)("div", {
                          className: "GameChipUpdateCountdownBottom",
                          children: Ay.countdownInformation.previewText
                        })]
                      })]
                    }, wE ? "pending" : "shown"), (0, lO.jsxs)("header", {
                      className: "GameInformationTitle",
                      children: [(0, lO.jsx)("div", {
                        className: "GameInformationTitleAndChips",
                        children: (0, lO.jsxs)("h1", {
                          className: "GameInformationTitleText FullyFancyText",
                          children: [Ay.title, " ", Ay.variationTitle && (null === (oO = dy.b[Uy.gameNameWithVariation]) || void 0 === oO ? void 0 : oO.variationThumbnailUseBigRatio) && (0, lO.jsx)("span", {
                            className: "GameInformationTitleVariation",
                            children: Ay.variationTitle
                          })]
                        })
                      }), Ay.listedVariations && Ay.listedVariations.length > 1 && (0, lO.jsx)("div", {
                        className: wO()("GameInformationVariationList", {
                          GameInformationVariationListBig: null === (iO = dy.b[Uy.gameNameWithVariation]) || void 0 === iO ? void 0 : iO.variationThumbnailUseBigRatio
                        }),
                        children: Ay.listedVariations.map((OO => {
                          var yO, EO;
                          return (0, lO.jsxs)(Iy, {
                            variation: OO,
                            isSelected: Uy.gameNameWithVariation === OO,
                            children: [null !== XO && (0, lO.jsx)("div", {
                              className: "GameInformationVariationCCU AnimFadeIn",
                              children: (0, lO.jsxs)("div", {
                                className: "GameInformationVariationCCUInner",
                                children: [(0, lO.jsx)(qO.c, {
                                  name: "user"
                                }), " ", (0, Hy.K)(null !== (yO = XO[OO]) && void 0 !== yO ? yO : 0)]
                              })
                            }), (0, lO.jsx)("div", {
                              className: "GameInformationVariationTitle SmallTextBold",
                              children: YO(null !== (EO = dy.b[OO].variationTitle) && void 0 !== EO ? EO : dy.b[OO].title)
                            }), (0, lO.jsx)("div", {
                              className: "ThumbnailBadgesContainer",
                              children: (0, hO.filterBadges)(dy.b[OO].badges).map((OO => (0, lO.jsx)("div", {
                                className: "ThumbnailBadgeContainer " + OO.type,
                                children: (0, lO.jsx)("div", {
                                  className: "ThumbnailBadgeMain",
                                  children: (0, lO.jsx)(JO.e, {
                                    badge: OO
                                  })
                                })
                              }, OO.type)))
                            })]
                          }, OO)
                        }))
                      })]
                    }), Ay.description && (0, lO.jsx)("p", {
                      className: "GameInformationDescription",
                      children: Ay.description
                    })]
                  }), (0, lO.jsxs)("div", {
                    className: "GameInformationButtonRows",
                    children: [(0, lO.jsxs)("div", {
                      className: "GameInformationButtonRow GameInformationButtonRowPrimary",
                      children: [!gE && (0, lO.jsx)(VO.g, {
                        tooltipInner: (0, lO.jsx)("div", {
                          children: YO("homePage:rejoinLobbyNumberInfo")
                        }),
                        hoverOnly: !0,
                        children: (0, lO.jsx)(tO.j, {
                          className: "GameInformationButton",
                          padDefaultFocus: !0,
                          onClick: () => {
                            FE(tE)
                          },
                          children: (0, lO.jsxs)("div", {
                            className: "GameInformationButtonInner",
                            children: [(0, lO.jsx)(qO.c, {
                              name: "play"
                            }), " ", YO("homePage:rejoinLobbyNumber", {
                              number: tE
                            })]
                          })
                        })
                      }), gE && KE]
                    }), (0, lO.jsxs)("div", {
                      className: "GameInformationButtonRow GameInformationButtonRowSecondary",
                      children: [!gE && KE, (0, lO.jsxs)("div", {
                        className: "JoinLobbyContainer",
                        children: [(0, lO.jsx)(qO.c, {
                          name: "magnifying-glass",
                          className: "JoinLobbyInputIcon"
                        }), (0, lO.jsx)(bO.d, {
                          className: "JoinLobbyInput",
                          placeholderText: YO("homePage:lobbyName"),
                          maxLength: Hy.J,
                          domRef: jy,
                          onValueChange: OO => {
                            OO = (0, Hy.ib)(OO), my(OO)
                          },
                          onEnter: () => {
                            FE(RE.target)
                          }
                        }), (0, lO.jsx)(tO.d, {
                          className: "JoinLobbyButton",
                          onClick: () => {
                            FE(RE.target)
                          },
                          children: (0, lO.jsxs)("span", {
                            className: "JoinLobbyButtonLabels",
                            children: [(0, lO.jsx)("span", {
                              children: RE.label
                            }), null !== RE.reserveLabel && (0, lO.jsx)("span", {
                              className: "JoinLobbyButtonLabelReserve",
                              "aria-hidden": "true",
                              children: RE.reserveLabel
                            })]
                          })
                        })]
                      })]
                    }), (0, lO.jsxs)("section", {
                      className: wO()("LobbyCollection RecentLobbyCollection", {
                        LobbyCollectionHidden: !VE
                      }),
                      children: [(0, lO.jsx)("div", {
                        className: "LobbyCollectionHeader RecentLobbyCollectionHeader",
                        children: (0, lO.jsxs)("div", {
                          className: "LobbyCollectionTitle",
                          children: [(0, lO.jsx)(qO.c, {
                            name: "clock-rotate-left"
                          }), VE && (0, lO.jsx)("h2", {
                            className: "VisuallyHidden",
                            children: YO("homePage:recentlyPlayedLobbies")
                          })]
                        })
                      }), (0, lO.jsx)(Fy.b, {
                        lobbyGroups: [My, OE],
                        onLobbyClick: OO => {
                          FE(OO)
                        },
                        keyPrefix: Uy.gameNameWithVariation
                      })]
                    })]
                  })]
                })]
              }), null !== DE && (0, lO.jsx)(pO.e, {
                eventName: DE,
                children: Ty && !Ny && (0, lO.jsx)(DO.Suspense, {
                  fallback: null,
                  children: (0, lO.jsx)(Ty, {
                    gameNameWithVariation: Uy.gameNameWithVariation,
                    inEventPanel: !0
                  })
                })
              }), Ay.description && (0, lO.jsx)("p", {
                className: "GameInformationDescription GameInformationDescriptionBelow",
                children: Ay.description
              }), Ty && null === DE && !Ny && (0, lO.jsx)(DO.Suspense, {
                fallback: null,
                children: (0, lO.jsx)(Ty, {
                  gameNameWithVariation: Uy.gameNameWithVariation,
                  inEventPanel: !1
                })
              })]
            }), vE && (0, lO.jsx)("div", {
              className: "GameInformationBottom",
              children: (0, lO.jsxs)("section", {
                className: "LobbyCollection",
                children: [(0, lO.jsxs)("div", {
                  className: wO()("LobbyCollectionHeader", {
                    SandboxWorldsLobbyCollectionHeader: !0 === Ay.showWorldsInsteadOfCustomLobbies
                  }),
                  children: [!0 === Ay.showWorldsInsteadOfCustomLobbies && (0, lO.jsxs)("h2", {
                    className: "LobbyCollectionTitle",
                    children: [(0, lO.jsx)(qO.c, {
                      name: "planet-ringed",
                      kit: "duotone"
                    }), (0, lO.jsxs)("div", {
                      className: "LobbyCollectionTitleText",
                      children: [(0, lO.jsx)("div", {
                        className: "LobbyCollectionTitleTextBackground"
                      }), YO("game:worlds")]
                    })]
                  }), !1 === Ay.showWorldsInsteadOfCustomLobbies && (0, lO.jsxs)("h2", {
                    className: "LobbyCollectionTitle",
                    children: [(0, lO.jsx)(qO.c, {
                      name: "joystick"
                    }), (0, lO.jsxs)("div", {
                      className: "LobbyCollectionTitleText",
                      children: [(0, lO.jsx)("div", {
                        className: "LobbyCollectionTitleTextBackground"
                      }), YO("homePage:customLobbies")]
                    })]
                  }), (0, lO.jsx)(tO.X, {
                    onClick: () => {
                      BE("explore")
                    },
                    active: "explore" === dE,
                    children: YO("general:explore")
                  }), (0, lO.jsx)(tO.X, {
                    onClick: () => {
                      BE("favourite")
                    },
                    active: "favourite" === dE,
                    children: YO("homePage:favouriteLobbies")
                  }), (0, lO.jsx)(tO.X, {
                    onClick: () => {
                      BE("owned")
                    },
                    active: "owned" === dE,
                    children: YO("homePage:ownedLobbies")
                  })]
                }), (0, lO.jsxs)("div", {
                  className: "CustomLobbyList",
                  children: [(0, lO.jsxs)("div", {
                    className: "CustomLobbyListInner",
                    children: [(0, lO.jsx)(by.d, {
                      label: "Create",
                      gameNameWithVariation: Uy.gameNameWithVariation,
                      onClick: () => {
                        (0, AO.c)(Uy.gameNameWithVariation)
                      }
                    }), !0 === yE && (0, lO.jsx)(by.g, {}), !1 === yE && (0, lO.jsx)(Ky, {
                      customLobbies: kE,
                      favouriteLobbies: zE,
                      toggleLikeLobby: fE,
                      showReport: xO.featureFlags.useSocialFeatures && "owned" !== dE
                    })]
                  }), JE]
                })]
              })
            })]
          }), !vE && JE]
        })
      })
    }

    function Iy(OO) {
      let {
        variation: yO,
        isSelected: EO,
        children: LO
      } = OO;
      const HO = dy.b[yO],
        hO = (0, nO.l)(yO, (0, nO.m)(HO)),
        VO = (0, zO.f)(hO),
        tO = (0, dO.f)([(0, nO.j)(yO, (0, nO.d)(HO))]);
      return (0, lO.jsxs)(kO.b, {
        as: CO.LinkPreserveSearch,
        level: 3,
        surface: "raised",
        to: (0, mO.w)(yO),
        replace: !0,
        className: wO()("GameInformationVariation", BO.h, {
          SelectedGameInformationVariation: EO
        }),
        onClick: OO => {
          if (!(0, rO.e)(OO)) return;
          const EO = (0, RO.k)(yO);
          QO.i.setItem(EO, yO)
        },
        onMouseEnter: tO.start,
        onMouseLeave: tO.cancel,
        onFocus: tO.start,
        onBlur: tO.cancel,
        style: null !== VO.src ? {
          "--variation-art": `url(${VO.src})`
        } : void 0,
        children: [(0, lO.jsx)(BO.b, {
          image: VO
        }), LO]
      })
    }
  },
  8996: (OO, yO, EO) => {
    EO.d(yO, {
      c: () => RO
    });
    var kO = EO(58),
      LO = EO(1768),
      zO = EO(1812),
      nO = EO(2762),
      dO = EO(1284),
      BO = EO(1772),
      HO = EO(1643),
      QO = EO(1674),
      hO = EO(1230),
      VO = EO.n(hO),
      tO = EO(8989),
      gO = EO(1265);

    function wO(OO) {
      let {
        info: yO,
        className: EO
      } = OO;
      const {
        statusText: kO,
        rowText: LO
      } = (0, tO.g)();
      return (0, gO.jsxs)("div", {
        className: VO()("GameApprovalInfoDetails", EO),
        children: [(0, gO.jsxs)("div", {
          className: VO()("GameApprovalInfoSummary", yO.overallPassed ? "Passed" : "Failed"),
          children: [(0, gO.jsx)(QO.c, {
            name: yO.overallPassed ? "circle-check" : "circle-xmark"
          }), (0, gO.jsx)("span", {
            children: kO(yO.status)
          })]
        }), yO.rows.length > 0 && (0, gO.jsx)("div", {
          className: "GameApprovalInfoRows",
          children: yO.rows.map((OO => {
            const {
              label: yO,
              value: EO
            } = LO(OO);
            return (0, gO.jsxs)("div", {
              className: VO()("GameApprovalInfoRow", OO.passed ? "Passed" : "Failed"),
              children: [(0, gO.jsx)(QO.c, {
                name: OO.passed ? "check" : "xmark"
              }), (0, gO.jsxs)("div", {
                className: "GameApprovalInfoRowText",
                children: [(0, gO.jsx)("div", {
                  className: "GameApprovalInfoRowLabel",
                  children: yO
                }), null !== EO && (0, gO.jsx)("div", {
                  className: "GameApprovalInfoRowValue",
                  children: EO
                })]
              })]
            }, OO.kind)
          }))
        })]
      })
    }
    var bO = EO(1358),
      DO = EO(1631),
      UO = EO(1461);

    function RO(OO) {
      DO.NotificationProvider.showCustomPopup({
        body: () => (0, gO.jsx)(KO, {
          ...OO
        }),
        middleScreenPopupClassName: "ApprovalInfoPopup",
        onClose: () => {},
        unlockPointerKey: "approvalInfoPopup"
      })
    }

    function KO(OO) {
      let {
        schematicId: yO,
        canOverride: EO,
        onApprovalChanged: hO
      } = OO;
      const {
        t: VO
      } = (0, bO.B)(), {
        userContext: tO
      } = (0, dO.d)(), DO = (0, nO.e)(), [RO, KO] = (0, kO.useState)(null), [cO, FO] = (0, kO.useState)(null), [fO, GO] = (0, kO.useState)(!1), ZO = (0, kO.useCallback)((() => {
        FO(null), zO.d.getGameApprovalInfo(tO, yO).then((OO => {
          DO.current && KO(OO)
        })).catch((OO => {
          console.error("Failed to get game approval info", OO), DO.current && FO(VO("studio:approvalLoadFailed"))
        }))
      }), [tO, yO, DO, VO]);
      (0, kO.useEffect)((() => {
        ZO()
      }), [ZO]);
      const vO = OO => {
        fO || (GO(!0), zO.d.setGameApproval(tO, yO, OO).then((() => {
          null === hO || void 0 === hO || hO(), DO.current && ZO()
        })).catch((OO => {
          console.error("Failed to set game approval", OO)
        })).finally((() => {
          DO.current && GO(!1)
        })))
      };
      return (0, gO.jsxs)("div", {
        className: "ApprovalInfoPopupBody",
        children: [(0, gO.jsx)(UO.c, {
          role: "heading",
          "aria-level": 1,
          children: VO("studio:approvalTitle")
        }), !RO && !cO && (0, gO.jsx)("div", {
          className: "ApprovalInfoPopupLoader",
          children: (0, gO.jsx)(BO.d, {})
        }), cO && (0, gO.jsx)("div", {
          className: "ApprovalInfoPopupError",
          children: cO
        }), RO && (0, gO.jsxs)(gO.Fragment, {
          children: [(0, gO.jsx)(wO, {
            info: RO
          }), EO && (0, gO.jsxs)("div", {
            className: "ApprovalInfoPopupActions",
            children: [!0 !== RO.manualOverride && (0, gO.jsx)(HO.g, {
              tooltipInner: (0, gO.jsx)("div", {
                children: VO("studio:approvalApproveTooltip")
              }),
              children: (0, gO.jsxs)(LO.j, {
                className: "ApprovalInfoPopupActionButton",
                onClick: () => {
                  vO(!0)
                },
                disabled: fO,
                children: [(0, gO.jsx)(QO.c, {
                  name: "check"
                }), " ", VO("studio:approvalApprove")]
              })
            }), !1 !== RO.manualOverride && (0, gO.jsx)(HO.g, {
              tooltipInner: (0, gO.jsx)("div", {
                children: VO("studio:approvalDenyTooltip")
              }),
              children: (0, gO.jsxs)(LO.N, {
                className: "ApprovalInfoPopupActionButton",
                onClick: () => {
                  vO(!1)
                },
                disabled: fO,
                children: [(0, gO.jsx)(QO.c, {
                  name: "xmark"
                }), " ", VO("studio:approvalDeny")]
              })
            }), null !== RO.manualOverride && (0, gO.jsx)(HO.g, {
              tooltipInner: (0, gO.jsx)("div", {
                children: VO("studio:approvalClearOverrideTooltip")
              }),
              children: (0, gO.jsxs)(LO.d, {
                className: "ApprovalInfoPopupActionButton",
                onClick: () => {
                  vO(null)
                },
                disabled: fO,
                children: [(0, gO.jsx)(QO.c, {
                  name: "arrows-rotate"
                }), " ", VO("studio:approvalClearOverride")]
              })
            })]
          })]
        })]
      })
    }
  },
  8989: (OO, yO, EO) => {
    EO.d(yO, {
      e: () => dO,
      g: () => nO
    });
    var kO = EO(404),
      LO = EO(1358);
    const zO = {
      manuallyApproved: "studio:approvalStatusManuallyApproved",
      manuallyAndAutoApproved: "studio:approvalStatusManuallyAndAutoApproved",
      manuallyDenied: "studio:approvalStatusManuallyDenied",
      autoApproved: "studio:approvalStatusAutoApproved",
      notApproved: "studio:approvalStatusNotApproved",
      notIndexed: "studio:approvalStatusNotIndexed"
    };

    function nO() {
      const {
        t: OO,
        selectedLanguage: yO
      } = (0, LO.B)();
      return {
        statusText: yO => OO(zO[yO]),
        rowText: EO => {
          const zO = (OO, EO) => (0, kO.W)((0, LO.q)(yO.code, OO), 0, EO),
            nO = (yO, EO) => null === EO ? yO : OO("studio:approvalWithMinDays", {
              value: yO,
              days: EO
            });
          switch (EO.kind) {
            case "ownerAccountAge": {
              const yO = EO.ownerIsLoggedIn ? "studio:approvalAccountAgeLoggedIn" : "studio:approvalAccountAgeNotLoggedIn";
              return {
                label: OO("studio:approvalAccountAgeLabel"),
                value: nO(OO(yO, {
                  age: zO(yO, EO.accountAgeMs)
                }), EO.minAccountAgeDays)
              }
            }
            case "sinceUnbannedOrUnmuted":
              return {
                label: OO("studio:approvalSinceUnbannedLabel"), value: nO(zO("studio:approvalSinceUnbannedLabel", EO.sinceMs), EO.minDays)
              };
            case "reportHold": {
              const {
                detail: yO
              } = EO;
              if (null === yO) return {
                label: OO("studio:approvalUnderInvestigation"),
                value: null
              };
              const kO = yO.weightedReporters.toFixed(1),
                LO = yO.threshold.toFixed(1),
                nO = OO("studio:approvalReportHoldLabel", {
                  hours: yO.windowHours
                });
              if (null === yO.heldUntil) return {
                label: nO,
                value: OO("studio:approvalReportHoldValue", {
                  weightedReporters: kO,
                  threshold: LO
                })
              };
              const dO = "studio:approvalReportHoldValueHeld";
              return {
                label: nO,
                value: OO(dO, {
                  weightedReporters: kO,
                  threshold: LO,
                  time: zO(dO, yO.heldUntil - Date.now())
                })
              }
            }
          }
        }
      }
    }

    function dO(OO) {
      return null === OO.manualOverride && OO.rows.some((OO => "reportHold" === OO.kind && !OO.passed))
    }
  },
  38243: (OO, yO, EO) => {
    EO.d(yO, {
      c: () => zO
    });
    var kO = EO(58),
      LO = EO(5947);

    function zO() {
      const [OO, yO] = (0, kO.useState)(!1);
      return (0, kO.useLayoutEffect)((() => {
        let OO = !0;
        return (0, LO.c)().then((() => {
          OO && yO(!0)
        })), () => {
          OO = !1
        }
      }), []), OO
    }
  },
  11924: (OO, yO, EO) => {
    EO.d(yO, {
      c: () => bO,
      g: () => DO
    });
    var kO = EO(685),
      LO = EO(809),
      zO = EO(699),
      nO = EO(1213),
      dO = EO(393),
      BO = EO(2436),
      HO = EO(2871),
      QO = EO(1812),
      hO = EO(1631),
      VO = EO(1286),
      tO = EO(11919),
      gO = EO(1829),
      wO = EO(1850);

    function bO(OO, yO) {
      const EO = !0 === yO.debugResult.gameRefused,
        zO = EO || yO.code === kO.n.REQUEST_TO_MATCHMAKING ? (0, tO.l)(yO.message) : null;
      if (null !== zO) return cO(OO, OO((0, tO.r)(zO)), OO(tO.n[zO])), !0;
      if (EO) return async function(OO) {
        const {
          gameNameWithVariation: yO,
          lobbyName: EO,
          shownLobbyName: kO
        } = BO.gameBridge.latest("connectedGame"), LO = "classic" === yO && (0, dO.z)(EO) ? kO : await (0, HO.e)(OO, yO, EO);
        return "" !== LO ? OO("general:cantJoinGame", {
          game: LO
        }) : OO("general:cantJoinThisGame")
      }(OO).then((EO => {
        cO(OO, EO, yO.message)
      })), !0;
      const {
        joinFailure: nO
      } = yO.debugResult, QO = "refused" === (null === nO || void 0 === nO ? void 0 : nO.at) ? nO.code : null;
      return QO === LO.e.reviewLobbyEmpty.code ? (cO(OO, OO("general:cantJoinThisGame"), LO.e.reviewLobbyEmpty.text), !0) : QO === LO.e.schematicNotPublished.code ? (async function(OO, yO) {
        const EO = UO(),
          kO = await KO(EO);
        if (null === kO || kO.gamePublished || !await async function(OO) {
            const yO = await VO.userContextManager.getCurrentUserContext();
            return !yO.playerHasRank("developer") || yO.getPlayerName() === OO.owner.name
          }(kO)) return void cO(OO, OO("general:cantJoinThisGame"), yO);
        await RO(OO, "rocket-launch", OO("studio:gameNotPublishedTitle", {
          game: kO.name
        }), OO("studio:publishInStudio"), EO)
      }(OO, yO.message), !0) : (QO === LO.e.schematicBanned.code || QO === LO.e.customGameTakenDown.code) && (KO(UO()).then((yO => {
        DO(OO, yO)
      })), !0)
    }

    function DO(OO, yO) {
      !0 !== (null === yO || void 0 === yO ? void 0 : yO.takenDown) ? cO(OO, OO("general:cantJoinThisGame"), LO.e.customGameTakenDown.text) : RO(OO, "lock", OO("studio:gameTakenDownTitle", {
        game: yO.name
      }), OO("studio:viewInStudio"), yO.schematicId)
    }

    function UO() {
      return (0, zO.r)(BO.gameBridge.latest("connectedGame").gameNameWithVariation)
    }
    async function RO(OO, yO, EO, kO, LO) {
      !0 === await hO.NotificationProvider.showPromptPopup({
        icon: yO,
        title: EO,
        confirmText: kO,
        cancelText: OO("general:cancel")
      }).getResult() && (0, gO.navigatePreserveSearch)((0, wO.r)((0, nO.d)(LO), "manage"))
    }
    async function KO(OO) {
      try {
        return await QO.d.getGame(await VO.userContextManager.getCurrentUserContext(), OO, !0)
      } catch (yO) {
        return (0, QO.g)(yO) || console.error(`Failed to get game ${OO}`, yO), null
      }
    }

    function cO(OO, yO, EO) {
      hO.NotificationProvider.showPromptPopup({
        icon: "lock",
        title: yO,
        subtitle: EO,
        confirmText: OO("general:ok"),
        cancelText: ""
      })
    }
  },
  11919: (OO, yO, EO) => {
    EO.d(yO, {
      b: () => zO,
      d: () => BO,
      f: () => nO,
      h: () => QO,
      l: () => hO,
      n: () => tO,
      r: () => VO
    });
    var kO = EO(809),
      LO = EO(6594);

    function zO(OO) {
      return nO(OO) === kO.e.gameOrPluginOnPlayerAuthRejected.code
    }

    function nO(OO) {
      return "object" === typeof OO && null !== OO ? OO.code : void 0
    }
    const dO = new Set([kO.e.failedConnectionArgs.code, kO.e.failedConnectionArgs2.code, kO.e.failedConnectionArgs4.code, kO.e.failedConnectionArgs5.code]);

    function BO(OO) {
      return "refused" === (null === OO || void 0 === OO ? void 0 : OO.at) && dO.has(OO.code)
    }
    let HO = 0;

    function QO() {
      return HO++, 1 === HO ? "general:joinNotVerified" : "general:joinNotVerifiedAgain"
    }

    function hO(OO) {
      var yO;
      return null !== (yO = Object.keys(LO.d).find((yO => LO.d[yO] === OO))) && void 0 !== yO ? yO : null
    }

    function VO(OO) {
      return "notWhitelisted" === OO ? "customLobby:cantJoinNotWhitelistedTitle" : "customLobby:cantJoinWorld"
    }
    const tO = {
      private: "customLobby:cantJoinPrivate",
      notWhitelisted: "customLobby:cantJoinNotWhitelisted",
      banned: "customLobby:cantJoinBanned",
      adminLocked: "customLobby:cantJoinAdminLocked"
    }
  },
  40909: (OO, yO, EO) => {
    EO.d(yO, {
      d: () => LO,
      g: () => kO
    });
    const kO = "skyblockSkills",
      LO = "skills_test_gym"
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);