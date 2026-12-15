export const id = 301;
export const ids = [301];
export const modules = {
  40915: (OO, yO, EO) => {
    EO.r(yO), EO.d(yO, {
      default: () => JO
    });
    var kO = EO(1230),
      LO = EO.n(kO),
      zO = EO(58),
      nO = EO(1836),
      dO = EO(1226),
      BO = EO(111),
      HO = EO(1358),
      QO = EO(2456),
      hO = EO(1768),
      VO = EO(1829),
      tO = EO(6109),
      gO = EO(1674),
      wO = EO(6040),
      bO = EO(1265);
    const DO = 2;

    function UO(OO) {
      return "firstPartyGame" === OO.type ? {
        type: "game",
        gameNameWithVariation: OO.gameNameWithVariation
      } : {
        type: "preview",
        preview: OO.preview
      }
    }

    function RO(OO) {
      let {
        game: yO,
        showPlaceholder: EO
      } = OO;
      return null !== yO ? (0, bO.jsx)(wO.d, {
        source: UO(yO),
        gameWidth: "100%",
        useLongRatio: !0,
        entrySource: "customGamePlace"
      }) : EO ? (0, bO.jsx)(wO.c, {
        gameWidth: "100%",
        useLongRatio: !0
      }) : null
    }

    function KO(OO) {
      var yO;
      let {
        category: EO,
        title: kO,
        tintColour: LO,
        layout: zO,
        gameCount: nO,
        games: dO,
        landscape: BO = !1
      } = OO;
      const HO = null !== (yO = null === dO || void 0 === dO ? void 0 : dO.slice(0, nO)) && void 0 !== yO ? yO : [],
        QO = {
          "--custom-game-place-tint": LO
        },
        hO = zO.bigTiles ? "calc(var(--custom-game-place-tile-width) * 2 + var(--custom-game-place-inner-gap))" : "var(--custom-game-place-tile-width)",
        tO = zO.bigTiles ? 1 : DO;
      return (0, bO.jsxs)("div", {
        className: "CustomGamePlacePanel AnimFadeIn",
        style: QO,
        children: [(0, bO.jsx)("h2", {
          className: "CustomGamePlacePanelHeading",
          children: (0, bO.jsxs)(VO.LinkPreserveSearch, {
            to: `/custom-games/${encodeURIComponent(EO)}`,
            className: "CustomGamePlacePanelTitle SmallTextBold",
            children: [(0, bO.jsx)("span", {
              children: kO
            }), (0, bO.jsx)(gO.c, {
              name: "arrow-up"
            })]
          })
        }), (0, bO.jsx)("div", {
          className: "CustomGamePlacePanelGames",
          style: {
            gridTemplateColumns: `repeat(${BO?zO.columnCount:tO}, ${BO?hO:"minmax(0, 1fr)"})`,
            rowGap: BO && zO.bigTiles ? "calc(var(--custom-game-place-inner-gap) * 5 / 3)" : void 0
          },
          children: Array.from({
            length: nO
          }, ((OO, yO) => {
            var EO;
            return (0, bO.jsx)(RO, {
              game: null !== (EO = HO[yO]) && void 0 !== EO ? EO : null,
              showPlaceholder: !dO
            }, yO)
          }))
        })]
      })
    }
    const cO = {
      parkourPlace: OO => (0, bO.jsxs)("div", {
        className: "CustomGamePlaceMosaic CustomGamePlaceMosaicLandscape AnimFadeIn",
        children: [(0, bO.jsxs)("div", {
          className: "CustomGamePlaceUpper",
          children: [(0, bO.jsxs)("div", {
            className: "CustomGamePlaceMain",
            children: [(0, bO.jsxs)("div", {
              className: "CustomGamePlaceRow",
              children: [OO(0), OO(2)]
            }), OO(1)]
          }), OO(4)]
        }), (0, bO.jsxs)("div", {
          className: "CustomGamePlaceRow",
          children: [OO(3), OO(5)]
        })]
      }),
      holidayPlace: OO => (0, bO.jsx)("div", {
        className: "CustomGamePlaceMosaic CustomGamePlaceMosaicLandscape HolidayPlaceMosaic AnimFadeIn",
        children: (0, bO.jsxs)("div", {
          className: "CustomGamePlaceRow",
          children: [OO(0), OO(1)]
        })
      })
    };

    function FO(OO) {
      let {
        place: yO,
        categories: EO
      } = OO;
      return cO[yO]((OO => {
        const yO = EO[OO];
        return (0, bO.jsx)(KO, {
          ...yO,
          landscape: !0
        }, yO.id)
      }))
    }
    const fO = {
      parkourPlace: [{
        columnCount: 2
      }, {
        columnCount: 6
      }, {
        columnCount: 4
      }, {
        columnCount: 3
      }, {
        columnCount: 1
      }, {
        columnCount: 4
      }],
      holidayPlace: [{
        columnCount: 1,
        bigTiles: !0
      }, {
        columnCount: 5
      }]
    };
    var GO = EO(1280),
      ZO = EO(40901);
    const vO = !1;

    function JO() {
      var OO;
      const {
        t: yO
      } = (0, HO.B)(), EO = (0, nO.z)(), kO = (0, GO.m)(), gO = (0, tO.e)({
        refresh: !0
      }), wO = function(OO) {
        const [yO, EO] = (0, zO.useState)((() => Date.now())), kO = (0, dO.t)(OO) ? (0, dO.g)(OO, yO) : null;
        return (0, zO.useEffect)((() => {
          if (null === kO) return;
          const OO = setTimeout((() => {
            EO(Date.now())
          }), Math.min(kO, QO.e));
          return () => {
            clearTimeout(OO)
          }
        }), [kO]), vO && (0, dO.t)(OO) ? (0, dO.p)(OO, yO) : null
      }(EO.customGamePlace), DO = EO.customGamePlace;
      if (!(0, dO.t)(DO)) return (0, bO.jsx)(VO.NavigatePreserveSearch, {
        to: "/"
      });
      const UO = BO.b[DO],
        RO = dO.c[DO],
        cO = null !== (OO = null === gO || void 0 === gO ? void 0 : gO[DO]) && void 0 !== OO ? OO : null,
        JO = fO[DO],
        pO = RO.map(((OO, EO) => {
          var kO;
          return {
            id: OO.id,
            category: OO.category,
            title: yO(OO.displayTranslationKey),
            tintColour: OO.tintColour,
            layout: JO[EO],
            gameCount: OO.maxGames,
            games: null !== (kO = null === cO || void 0 === cO ? void 0 : cO[OO.id]) && void 0 !== kO ? kO : null
          }
        }));
      return (0, bO.jsxs)("div", {
        className: LO()("CustomGamePlaceContainer", "AnimFadeIn", {
          HolidayPlace: "holidayPlace" === DO
        }),
        children: [(0, bO.jsx)("div", {
          className: "BackgroundImage",
          style: {
            backgroundImage: `url(/textures/games/${DO}/${UO.largePicture}.png)`
          }
        }), (0, bO.jsx)("h1", {
          className: "VisuallyHidden",
          children: yO(UO.title)
        }), (0, bO.jsx)("div", {
          className: "CustomGamePlaceHeaderContainer",
          children: (0, bO.jsx)(hO.c, {
            onClick: () => (0, VO.navigatePreserveSearch)("/"),
            children: yO("homePage:backToGames")
          })
        }), !kO && (0, bO.jsx)(FO, {
          place: DO,
          categories: pO
        }), kO && (0, bO.jsx)("div", {
          className: LO()("CustomGamePlaceMosaic", "CustomGamePlaceMosaicPortrait"),
          children: pO.map((OO => (0, bO.jsx)(KO, {
            ...OO
          }, OO.id)))
        }), null !== wO && (0, bO.jsx)(ZO.e, {
          eventName: wO,
          inPlace: !0
        })]
      })
    }
  },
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
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);