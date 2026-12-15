export const id = 257;
export const ids = [255, 257];
export const modules = {
  41057: (OO, yO, EO) => {
    EO.r(yO), EO.d(yO, {
      openTeamRace: () => Qy,
      showTeamRaceResult: () => hy
    });
    EO(4420), EO(38353), EO(38356);
    var kO = EO(1230),
      LO = EO.n(kO),
      zO = EO(58),
      nO = EO(1358),
      dO = EO(1631),
      BO = EO(37505),
      HO = EO(3966),
      QO = EO(1674),
      hO = EO(2992),
      VO = EO(1768),
      tO = EO(1772),
      gO = EO(4038),
      wO = EO(4626),
      bO = EO(4740),
      DO = EO(1877),
      UO = EO(4684),
      RO = EO(4794),
      KO = EO(3871),
      cO = EO(38304),
      FO = EO(2998),
      fO = EO(4358),
      GO = EO(1777),
      ZO = EO(6652),
      vO = EO(1265);

    function JO(OO, yO) {
      return OO(`teamRace:team_${yO}`)
    }

    function pO(OO) {
      return `TeamRaceTeam-${OO}`
    }

    function mO(OO) {
      let {
        team: yO
      } = OO;
      const {
        t: EO
      } = (0, nO.B)();
      return (0, vO.jsxs)("span", {
        className: LO()("TeamRaceTeamName", pO(yO)),
        children: [(0, vO.jsx)(ZO.e, {
          team: yO
        }), " ", JO(EO, yO)]
      })
    }

    function jO(OO) {
      const [yO, EO] = OO.teams, kO = yO.superGems + EO.superGems;
      if (kO <= 0 || yO.superGems === EO.superGems) return [50, 50];
      const LO = yO.superGems > EO.superGems,
        [zO, nO] = LO ? [yO.superGems, EO.superGems] : [EO.superGems, yO.superGems],
        dO = nO > 0 ? Math.min(Math.ceil(100 * zO / kO), 99) : 100;
      return LO ? [dO, 100 - dO] : [100 - dO, dO]
    }

    function sO(OO) {
      let {
        race: yO
      } = OO;
      const {
        t: EO
      } = (0, nO.B)(), [kO, dO] = yO.teams, BO = jO(yO), HO = BO[0], [QO, hO] = (0, zO.useState)(50);
      return (0, zO.useEffect)((() => {
        const OO = requestAnimationFrame((() => {
          hO(HO)
        }));
        return () => {
          cancelAnimationFrame(OO)
        }
      }), [HO]), (0, vO.jsxs)("div", {
        className: "TeamRaceVersus",
        children: [(0, vO.jsx)("div", {
          className: "TeamRaceVersusTeams",
          children: yO.teams.map(((OO, kO) => {
            let {
              team: nO
            } = OO;
            return (0, vO.jsxs)(zO.Fragment, {
              children: [1 === kO && (0, vO.jsx)("div", {
                className: "TeamRaceVs",
                children: EO("teamRace:vs")
              }), (0, vO.jsxs)("div", {
                className: LO()("TeamRaceCrest", pO(nO), {
                  TeamRaceCrestOwn: nO === yO.own.team
                }),
                children: [(0, vO.jsx)("div", {
                  className: "TeamRaceCrestEmblem",
                  children: (0, vO.jsx)(ZO.e, {
                    team: nO,
                    large: !0
                  })
                }), (0, vO.jsxs)("div", {
                  className: "TeamRaceCrestText",
                  children: [(0, vO.jsx)("span", {
                    className: "TeamRaceTeamName",
                    children: JO(EO, nO)
                  }), (0, vO.jsx)("span", {
                    className: "TeamRaceShare",
                    children: EO("teamRace:share", {
                      share: BO[kO]
                    })
                  })]
                })]
              })]
            }, nO)
          }))
        }), (0, vO.jsxs)("div", {
          className: LO()("TeamRaceTugBar", pO(dO.team)),
          role: "img",
          "aria-label": EO("teamRace:sharesA11y", {
            first: JO(EO, kO.team),
            firstShare: BO[0],
            second: JO(EO, dO.team),
            secondShare: BO[1]
          }),
          children: [(0, vO.jsx)("div", {
            className: LO()("TeamRaceTugFill", pO(kO.team)),
            style: {
              transform: `scaleX(${QO/100})`
            }
          }), (0, vO.jsx)("div", {
            className: "TeamRaceTugEdge",
            style: {
              transform: `translateX(${QO}%)`
            }
          })]
        })]
      })
    }

    function oO(OO) {
      let {
        race: yO
      } = OO;
      const {
        t: EO,
        selectedLanguage: kO
      } = (0, nO.B)();
      if (Date.now() >= yO.endsAtMs) {
        const OO = (0, nO.h)(kO.code, "teamRace:raceOver", yO.fixAtMs, {
          day: "numeric",
          month: "short"
        });
        return (0, vO.jsx)("span", {
          className: "TeamRaceOver SmallTextBold",
          children: EO("teamRace:raceOver", {
            date: OO
          })
        })
      }
      return (0, vO.jsxs)("span", {
        className: "TeamRaceClock",
        children: [(0, vO.jsx)(QO.c, {
          name: "hourglass"
        }), (0, vO.jsx)(fO.i, {
          toTime: yO.endsAtMs,
          short: !0
        })]
      })
    }
    const iO = "nova";

    function lO(OO, yO) {
      return "boots" === yO && null !== OO.restPack ? {
        pack: OO.restPack,
        cut: !1
      } : {
        pack: OO.topPack,
        cut: "boots" === yO
      }
    }

    function TO(OO, yO) {
      return null === lO(OO, yO).pack
    }

    function uO(OO, yO) {
      var EO, kO;
      const {
        pack: LO,
        cut: zO
      } = lO(OO, yO), nO = null !== (EO = null === LO ? null : null === (kO = (0, RO.k)(LO)) || void 0 === kO ? void 0 : kO.cosmetics) && void 0 !== EO ? EO : DO.b[iO].cosmetics;
      return zO ? {
        shoes: nO.shoes
      } : nO
    }

    function qO(OO) {
      var yO;
      let {
        prizes: EO,
        piece: kO,
        className: zO,
        onOpen: dO
      } = OO;
      const {
        t: BO
      } = (0, nO.B)(), {
        pack: HO,
        cut: hO
      } = lO(EO, kO), VO = null !== (yO = null === HO ? null : (0, UO.c)(HO)) && void 0 !== yO ? yO : (0, FO.j)(iO), tO = LO()("TeamRaceArt", zO, {
        TeamRaceArtFeet: hO
      }), gO = (0, vO.jsx)("img", {
        src: VO,
        alt: "",
        draggable: !1
      });
      return void 0 === dO ? (0, vO.jsx)("div", {
        className: tO,
        children: gO
      }) : (0, vO.jsxs)("button", {
        type: "button",
        className: LO()(tO, "TeamRaceArtButton"),
        "aria-label": BO("teamRace:seePrize"),
        onClick: dO,
        children: [gO, (0, vO.jsx)(QO.c, {
          className: "TeamRaceArtZoom",
          name: "magnifying-glass-plus"
        })]
      })
    }

    function xO(OO, yO) {
      const {
        topPack: EO,
        restPack: kO
      } = OO;
      return (0, zO.useMemo)((() => ({
        cosmetics: uO({
          topPack: EO,
          restPack: kO
        }, yO),
        emote: null
      })), [EO, kO, yO])
    }

    function NO(OO) {
      let {
        prizes: yO,
        piece: EO,
        name: kO
      } = OO;
      const LO = xO(yO, EO);
      return (0, vO.jsx)("div", {
        className: "TeamRaceArt TeamRaceHeroArt TeamRaceHeroWorn",
        role: "img",
        "aria-label": kO,
        children: (0, vO.jsx)(cO.c, {
          outfit: LO,
          fallback: (0, vO.jsx)(qO, {
            prizes: yO,
            piece: EO,
            className: "TeamRaceHeroWornFallback"
          })
        })
      })
    }

    function IO(OO, yO) {
      return "boots" === yO && (null !== OO.restPack || null === OO.topPack)
    }

    function YO(OO) {
      let {
        prizes: yO,
        piece: EO,
        reveal: kO = !1,
        onOpen: dO,
        name: BO = "",
        children: HO
      } = OO;
      const {
        t: QO
      } = (0, nO.B)(), hO = (0, zO.useRef)(null);
      return (0, GO.b)(hO), (0, vO.jsxs)("div", {
        className: LO()("TeamRaceHero", {
          TeamRaceHeroReveal: kO
        }),
        children: [(0, vO.jsx)("div", {
          ref: hO,
          className: "TeamRaceRays",
          "aria-hidden": !0
        }), kO && (0, vO.jsx)(XO, {}), kO && IO(yO, EO) ? (0, vO.jsx)(NO, {
          prizes: yO,
          piece: EO,
          name: BO
        }) : (0, vO.jsx)(qO, {
          prizes: yO,
          piece: EO,
          className: "TeamRaceHeroArt",
          onOpen: dO
        }), TO(yO, EO) && (0, vO.jsx)("div", {
          className: "TeamRaceArtComing SmallTextBold",
          children: QO("teamRace:artComingSoon")
        }), HO]
      })
    }

    function XO() {
      return (0, vO.jsx)("div", {
        className: "TeamRaceBurst",
        "aria-hidden": !0,
        children: Array.from({
          length: 8
        }, ((OO, yO) => (0, vO.jsx)("span", {
          style: {
            transform: `rotate(${45*yO}deg)`
          }
        }, yO)))
      })
    }

    function aO(OO) {
      let {
        team: yO
      } = OO;
      const {
        t: EO
      } = (0, nO.B)();
      return (0, vO.jsxs)("span", {
        className: LO()("TeamRaceBadge", pO(yO)),
        children: [(0, vO.jsx)(QO.c, {
          name: "award"
        }), EO("teamRace:profileBadge")]
      })
    }

    function CO(OO) {
      return "rest" === OO ? "boots" : "skin"
    }

    function PO(OO, yO, EO) {
      return "boots" === EO ? function(OO, yO) {
        return null === yO ? OO("teamRace:skinBoots") : (0, KO.f)(yO)
      }(OO, yO.restPack) : function(OO, yO) {
        return null === yO ? OO("teamRace:fullSkin") : (0, KO.f)(yO)
      }(OO, yO.topPack)
    }
    const rO = "\0";

    function WO(OO) {
      let {
        labelKey: yO,
        gems: EO,
        options: kO
      } = OO;
      const {
        t: LO
      } = (0, nO.B)(), [zO, dO = ""] = LO(yO, {
        ...kO,
        gems: rO
      }).split(rO).map((OO => OO.replace(/^ | $/g, "\xa0")));
      return (0, vO.jsxs)(vO.Fragment, {
        children: [zO, void 0 === EO ? (0, vO.jsx)(gO.d, {}) : (0, vO.jsx)(gO.b, {
          amount: EO
        }), dO]
      })
    }

    function AO(OO, yO) {
      return null !== yO && yO <= OO.topPlaces ? "top" : null !== yO && yO <= OO.prizePlaces ? "skin" : "rest"
    }

    function eO(OO) {
      let {
        race: yO,
        team: EO,
        openPrize: kO
      } = OO;
      const {
        t: zO
      } = (0, nO.B)(), dO = yO.prizes[EO], BO = JO(zO, EO), HO = null === yO.result && yO.own.team === EO && yO.own.superGems > 0 ? CO(AO(yO, yO.own.place)) : null, hO = [{
        piece: "skin",
        title: zO("teamRace:topPlayers", {
          places: yO.prizePlaces,
          team: BO
        })
      }, {
        piece: "boots",
        title: zO("teamRace:everyoneElse")
      }];
      return (0, vO.jsxs)("div", {
        className: "TeamRacePrizeShow",
        children: [(0, vO.jsx)(YO, {
          prizes: dO,
          piece: "skin",
          onOpen: () => {
            kO("skin")
          },
          children: (0, vO.jsxs)("div", {
            className: "TeamRaceHeroLabel SmallTextBold",
            children: [(0, vO.jsx)(ZO.e, {
              team: EO
            }), " ", zO("teamRace:ifTeamWins", {
              team: BO
            })]
          })
        }), (0, vO.jsx)("div", {
          className: "TeamRaceTiers",
          children: hO.map((OO => {
            let {
              piece: yO,
              title: EO
            } = OO;
            const nO = PO(zO, dO, yO);
            return (0, vO.jsxs)("button", {
              type: "button",
              className: LO()("TeamRaceTier", `TeamRaceTier-${yO}`, {
                TeamRaceTierOwn: HO === yO
              }),
              "aria-label": `${EO}: ${nO}. ${zO("teamRace:seePrize")}`,
              onClick: () => {
                kO(yO)
              },
              children: [(0, vO.jsx)(qO, {
                prizes: dO,
                piece: yO
              }), (0, vO.jsxs)("div", {
                className: "TeamRaceTierText",
                children: [(0, vO.jsx)("span", {
                  className: "TeamRaceTierRank SmallTextBold",
                  children: EO
                }), (0, vO.jsx)("span", {
                  className: "TeamRaceTierPrize",
                  children: nO
                })]
              }), (0, vO.jsx)(QO.c, {
                className: "TeamRaceTierZoom",
                name: "magnifying-glass-plus"
              }), HO === yO && (0, vO.jsx)("span", {
                className: "TeamRaceTierYou SmallTextBold",
                children: zO("teamRace:you")
              })]
            }, yO)
          }))
        })]
      })
    }

    function SO(OO) {
      let {
        race: yO,
        team: EO,
        piece: kO,
        back: zO
      } = OO;
      const {
        t: dO
      } = (0, nO.B)(), BO = yO.prizes[EO], HO = JO(dO, EO), hO = xO(BO, kO);
      return (0, vO.jsxs)("div", {
        className: "PremiumCurrencyPurchase TeamRace TeamRacePrizeDetail",
        children: [(0, vO.jsx)("div", {
          className: "PremiumCurrencyPurchaseTitle SmallTextBold",
          children: PO(dO, BO, kO)
        }), (0, vO.jsxs)("div", {
          className: "TeamRacePrizeDetailStage",
          children: [(0, vO.jsx)(cO.c, {
            outfit: hO
          }), TO(BO, kO) && (0, vO.jsx)("div", {
            className: "TeamRaceArtComing SmallTextBold",
            children: dO("teamRace:artComingSoon")
          })]
        }), null === yO.result && (0, vO.jsxs)("div", {
          className: "TeamRacePrizeDetailWho SmallTextBold",
          children: ["boots" === kO ? dO("teamRace:bootsGoTo", {
            team: HO
          }) : dO("teamRace:skinGoesTo", {
            team: HO,
            places: yO.prizePlaces
          }), "skin" === kO && (0, vO.jsxs)("span", {
            className: LO()("TeamRacePrizeDetailBadge", pO(EO)),
            children: [(0, vO.jsx)(QO.c, {
              className: "TeamRacePrizeDetailBadgeIcon",
              name: "award"
            }), (0, vO.jsxs)("span", {
              className: "TeamRacePrizeDetailBadgeText",
              children: [(0, vO.jsx)("span", {
                className: "TeamRacePrizeDetailBadgeName",
                children: dO("teamRace:profileBadge")
              }), dO("teamRace:badgeGoesTo", {
                team: HO,
                places: yO.topPlaces
              })]
            })]
          })]
        }), (0, vO.jsx)(VO.X, {
          className: "TeamRaceAction",
          onClick: zO,
          children: dO("teamRace:back")
        })]
      })
    }

    function MO(OO, yO) {
      const [EO, kO] = (0, zO.useState)(null);
      return [null === EO ? null : (0, vO.jsx)(SO, {
        race: OO,
        team: EO.team,
        piece: EO.piece,
        back: () => {
          kO(null)
        }
      }), function(OO) {
        kO({
          team: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : yO,
          piece: OO
        })
      }]
    }

    function Oy(OO) {
      let {
        race: yO
      } = OO;
      const {
        t: EO
      } = (0, nO.B)(), {
        team: kO,
        place: LO,
        prizeCutoff: zO,
        superGems: dO
      } = yO.own, BO = JO(EO, kO);
      if (null !== yO.result) return null;
      if (dO > 0 && "rest" !== AO(yO, LO) || null === zO) return null;
      const HO = Math.max(zO - dO + 1, 1);
      return (0, vO.jsx)("span", {
        className: "TeamRaceStanding",
        children: (0, vO.jsx)(WO, {
          labelKey: "teamRace:gemsToTopPlayers",
          gems: HO,
          options: {
            team: BO,
            places: yO.prizePlaces
          }
        })
      })
    }
    const yy = -1,
      Ey = ["gold", "silver", "bronze"];

    function ky(OO) {
      let {
        race: yO,
        team: EO,
        row: kO,
        rowKey: zO,
        open: dO,
        toggle: BO,
        openPrize: HO,
        rowRef: hO
      } = OO;
      const {
        t: VO
      } = (0, nO.B)(), {
        place: tO,
        superGems: bO,
        isOwn: DO,
        player: UO
      } = kO, RO = AO(yO, tO), KO = null !== tO && tO <= Ey.length ? Ey[tO - 1] : null, cO = null === yO.result, FO = CO(RO), fO = yO.prizes[EO], GO = JO(VO, EO), ZO = LO()("SeasonGiftingRow", {
        SeasonGiftingRowOwn: DO,
        SeasonGiftingOwnRow: null === UO
      }), pO = (0, vO.jsxs)(vO.Fragment, {
        children: [(0, vO.jsx)("span", {
          className: LO()("SeasonGiftingRank", {
            TeamRaceMedal: null !== KO
          }, null !== KO && `TeamRaceMedal-${KO}`),
          children: null === tO ? "-" : tO.toLocaleString()
        }), null === UO ? (0, vO.jsx)("span", {
          className: "SeasonGiftingPlayer",
          children: VO("teamRace:you")
        }) : (0, vO.jsx)("div", {
          className: "SeasonGiftingPlayer",
          children: (0, vO.jsx)(wO.d, {
            playerSocialPreview: {
              ...UO,
              location: {
                status: "offline"
              }
            },
            showLocation: !1,
            opensProfileCard: !cO
          })
        }), (0, vO.jsx)(gO.b, {
          className: "SeasonGiftingRowGems SmallTextBold",
          amount: bO
        })]
      });
      return (0, vO.jsxs)("li", {
        ref: hO,
        className: LO()("TeamRaceRow", {
          TeamRaceRowOpen: dO,
          TeamRaceRowBadgePlace: "top" === RO,
          TeamRaceRowLastBadgePlace: tO === yO.topPlaces
        }),
        children: [cO ? (0, vO.jsx)("button", {
          type: "button",
          className: LO()(ZO, "TeamRaceRowButton"),
          "aria-expanded": dO,
          onClick: () => {
            BO(zO)
          },
          children: pO
        }) : (0, vO.jsx)("div", {
          className: ZO,
          children: pO
        }), cO && dO && (0, vO.jsxs)("div", {
          className: "TeamRaceRowPrize",
          children: [(0, vO.jsx)(qO, {
            prizes: fO,
            piece: FO,
            onOpen: () => {
              HO(FO, EO)
            }
          }), (0, vO.jsxs)("div", {
            className: "TeamRaceRowPrizeText",
            children: [(0, vO.jsx)("span", {
              className: "TeamRaceRowPrizeName SmallTextBold",
              children: PO(VO, fO, FO)
            }), "top" === RO && (0, vO.jsxs)("span", {
              className: "TeamRaceRowPrizeBadge SmallTextBold",
              children: [(0, vO.jsx)(QO.c, {
                name: "award"
              }), " ", VO("teamRace:profileBadge")]
            }), (0, vO.jsx)("span", {
              className: "TeamRaceRowPrizeWho",
              children: "rest" === RO ? VO("teamRace:bootsGoTo", {
                team: GO
              }) : VO("teamRace:skinGoesTo", {
                team: GO,
                places: "top" === RO ? yO.topPlaces : yO.prizePlaces
              })
            }), "top" === RO && (0, vO.jsx)("span", {
              className: "TeamRaceRowPrizeWho",
              children: VO("teamRace:badgeEitherWay", {
                team: GO,
                places: yO.topPlaces
              })
            })]
          })]
        })]
      })
    }

    function Ly(OO) {
      let {
        race: yO,
        teamState: EO,
        share: kO,
        lists: dO,
        shown: BO,
        openPrize: HO,
        openKey: QO,
        setOpenKey: hO,
        scrollMemory: VO
      } = OO;
      const {
        t: gO
      } = (0, nO.B)(), {
        team: wO,
        top: bO
      } = EO, DO = OO => {
        hO(wO, QO === OO ? null : OO)
      }, UO = "loaded" === dO, RO = UO && bO.some((OO => OO.isOwn)), KO = UO && yO.own.team === wO && !RO && yO.own.superGems > 0, cO = (0, zO.useRef)(null), FO = (0, zO.useRef)(null), fO = (0, zO.useRef)(!1);
      return (0, zO.useEffect)((() => {
        const OO = cO.current,
          yO = FO.current;
        if (fO.current || null === OO || 0 === OO.clientHeight) return;
        const EO = VO[wO];
        null !== EO ? (OO.scrollTop = EO, fO.current = !0) : null !== yO && (OO.scrollTop = yO.offsetTop - OO.offsetTop - OO.clientHeight / 2, fO.current = !0)
      }), [RO, BO, UO, VO, wO]), (0, vO.jsxs)("section", {
        className: LO()("SeasonGiftingCard SeasonGiftingLeaderboard TeamRaceList", pO(wO)),
        children: [(0, vO.jsxs)("h2", {
          className: "SeasonGiftingCardTitle",
          children: [(0, vO.jsx)(mO, {
            team: wO
          }), (0, vO.jsx)("span", {
            className: "TeamRaceListShare",
            children: gO("teamRace:share", {
              share: kO
            })
          })]
        }), !UO && (0, vO.jsx)("div", {
          className: "SeasonGiftingStatus",
          children: "error" === dO ? gO("teamRace:leaderboardError") : (0, vO.jsx)(tO.d, {})
        }), UO && 0 === bO.length && !KO && (0, vO.jsx)("p", {
          className: "SeasonGiftingLeaderboardEmpty",
          children: gO("teamRace:noScoreYet")
        }), UO && bO.length > 0 && (0, vO.jsx)("ol", {
          ref: cO,
          className: "SeasonGiftingRows",
          onScroll: OO => {
            VO[wO] = OO.currentTarget.scrollTop
          },
          children: bO.map((OO => (0, vO.jsx)(ky, {
            race: yO,
            team: wO,
            row: {
              place: OO.place,
              superGems: OO.superGems,
              isOwn: OO.isOwn,
              player: OO.player
            },
            rowKey: OO.place,
            open: QO === OO.place,
            toggle: DO,
            openPrize: HO,
            rowRef: OO.isOwn ? FO : void 0
          }, OO.place)))
        }), KO && (0, vO.jsxs)("div", {
          className: "TeamRaceOwnStanding",
          children: [(0, vO.jsx)("ol", {
            className: "SeasonGiftingRows TeamRaceOwnRows",
            children: (0, vO.jsx)(ky, {
              race: yO,
              team: wO,
              row: {
                place: yO.own.place,
                superGems: yO.own.superGems,
                isOwn: !0,
                player: null
              },
              rowKey: yy,
              open: QO === yy,
              toggle: DO,
              openPrize: HO
            })
          }), (0, vO.jsx)(Oy, {
            race: yO
          })]
        })]
      })
    }

    function zy(OO) {
      let {
        race: yO,
        lists: EO
      } = OO;
      const {
        t: kO
      } = (0, nO.B)(), [dO, BO] = (0, zO.useState)(yO.own.team), [HO, QO] = MO(yO, yO.own.team), [hO, VO] = (0, zO.useState)({
        sun: null,
        moon: null
      }), tO = (OO, yO) => {
        VO((EO => ({
          ...EO,
          [OO]: yO
        })))
      }, gO = (0, zO.useRef)({
        sun: null,
        moon: null
      }), wO = jO(yO);
      return null !== HO ? HO : (0, vO.jsxs)("div", {
        className: "PremiumCurrencyPurchase TeamRace TeamRaceLeaderboard",
        children: [(0, vO.jsxs)("div", {
          className: "TeamRaceHead",
          children: [(0, vO.jsx)("div", {
            className: "PremiumCurrencyPurchaseTitle SmallTextBold",
            children: kO("teamRace:leaderboard")
          }), null === yO.result && (0, vO.jsx)(oO, {
            race: yO
          })]
        }), (0, vO.jsx)(bO.c, {
          className: "TeamRaceTabs",
          ariaLabel: kO("teamRace:teamTabs"),
          value: dO,
          onChange: BO,
          options: yO.teams.map(((OO, yO) => {
            let {
              team: EO
            } = OO;
            return {
              value: EO,
              label: (0, vO.jsxs)(vO.Fragment, {
                children: [(0, vO.jsx)(mO, {
                  team: EO
                }), " ", kO("teamRace:share", {
                  share: wO[yO]
                })]
              })
            }
          }))
        }), (0, vO.jsx)("div", {
          className: "SeasonGifting TeamRaceLists",
          children: yO.teams.map(((OO, kO) => (0, vO.jsx)("div", {
            className: LO()("TeamRaceListSlot", {
              TeamRaceListShown: OO.team === dO
            }),
            children: (0, vO.jsx)(Ly, {
              race: yO,
              teamState: OO,
              share: wO[kO],
              lists: EO,
              shown: OO.team === dO,
              openPrize: QO,
              openKey: hO[OO.team],
              setOpenKey: tO,
              scrollMemory: gO.current
            })
          }, OO.team)))
        })]
      })
    }
    var ny = EO(6657),
      dy = EO(6659);

    function By(OO) {
      (0, zO.useEffect)((() => {
        OO && BO.soundManager.play("exp_levelup", .6)
      }), [OO])
    }

    function Hy(OO) {
      let yO = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      dO.NotificationProvider.showCustomPopup({
        body: OO,
        middleScreenPopupClassName: LO()("PremiumCurrencyPurchasePopup TeamRacePopup", {
          TeamRacePopupWide: yO
        }),
        unlockPointerKey: "teamRace"
      })
    }

    function Qy(OO, yO) {
      null !== OO.result ? ((0, ny.g)("result", OO.raceId, yO), hy(OO, OO.result, !0)) : (0, ny.e)("intro", OO.raceId, yO) ? Vy(OO) : ((0, ny.g)("intro", OO.raceId, yO), Hy((yO => (0, vO.jsx)(gy, {
        race: OO,
        close: yO
      }))))
    }

    function hy(OO, yO) {
      let EO = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      Hy((kO => (0, vO.jsx)(Ry, {
        race: OO,
        result: yO,
        close: kO,
        sting: EO
      })))
    }

    function Vy(OO) {
      Hy((yO => (0, vO.jsx)(Dy, {
        opened: OO,
        close: yO
      })))
    }

    function ty(OO) {
      let {
        opened: yO
      } = OO;
      const EO = (0, dy.e)(!0, !0),
        kO = "loaded" === EO.status && EO.race.raceId === yO.raceId;
      return (0, vO.jsx)(zy, {
        race: kO ? EO.race : yO,
        lists: kO ? "loaded" : "loading" === EO.status ? "loading" : "error"
      })
    }

    function gy(OO) {
      let {
        race: yO,
        close: EO
      } = OO;
      const {
        t: kO,
        selectedLanguage: zO
      } = (0, nO.B)(), dO = yO.own.team, BO = JO(kO, dO), [HO, QO] = MO(yO, dO);
      if (By(!0), null !== HO) return HO;
      const hO = OO => (0, nO.h)(zO.code, "teamRace:dates", OO, {
        day: "numeric",
        month: "short"
      });
      return (0, vO.jsxs)("div", {
        className: "PremiumCurrencyPurchase TeamRace",
        children: [(0, vO.jsx)("div", {
          className: "TeamRaceKicker SmallTextBold",
          children: kO("teamRace:dates", {
            from: hO(yO.startsAtMs),
            to: hO(yO.endsAtMs)
          })
        }), (0, vO.jsxs)("div", {
          className: LO()("TeamRaceReveal", pO(dO)),
          children: [(0, vO.jsxs)("div", {
            className: "TeamRaceRevealEmblem",
            children: [(0, vO.jsx)(XO, {}), (0, vO.jsx)(ZO.e, {
              team: dO,
              large: !0
            })]
          }), (0, vO.jsx)("div", {
            className: "PremiumCurrencyPurchaseTitle SmallTextBold TeamRaceOwnTeam",
            children: kO("teamRace:yourTeam", {
              team: BO
            })
          })]
        }), (0, vO.jsx)(sO, {
          race: yO
        }), (0, vO.jsx)("div", {
          className: "TeamRaceLine TeamRaceMostWins SmallTextBold",
          children: (0, vO.jsx)(WO, {
            labelKey: "teamRace:mostWins"
          })
        }), (0, vO.jsx)("div", {
          className: "TeamRaceLine",
          children: kO("teamRace:howItScores", {
            team: BO
          })
        }), (0, vO.jsx)(eO, {
          race: yO,
          team: dO,
          openPrize: QO
        }), (0, vO.jsx)(VO.j, {
          className: "TeamRaceAction",
          onClick: () => {
            EO(), Vy(yO)
          },
          children: kO("teamRace:letsGo")
        })]
      })
    }

    function wy(OO) {
      let {
        race: yO,
        close: EO,
        from: kO
      } = OO;
      const {
        t: LO
      } = (0, nO.B)();
      return (0, vO.jsxs)(VO.X, {
        className: "TeamRaceLeaderboardLink",
        analyticsClick: {
          id: "team_race.leaderboard",
          value: kO
        },
        onClick: () => {
          EO(),
            function(OO) {
              Hy((() => (0, vO.jsx)(ty, {
                opened: OO
              })), !0)
            }(yO)
        },
        children: [(0, vO.jsx)(QO.c, {
          name: "ranking-star"
        }), " ", LO("teamRace:leaderboard")]
      })
    }

    function by(OO) {
      let {
        race: yO,
        close: EO
      } = OO;
      const {
        t: kO
      } = (0, nO.B)(), {
        team: zO,
        superGems: dO,
        place: BO
      } = yO.own, HO = JO(kO, zO);
      return (0, vO.jsxs)("div", {
        className: LO()("TeamRaceYou SmallTextBold", pO(zO)),
        children: [(0, vO.jsxs)("span", {
          className: "TeamRaceYouScore",
          children: [(0, vO.jsx)(ZO.e, {
            team: zO
          }), 0 === dO && kO("teamRace:yourTeam", {
            team: HO
          }), dO > 0 && (0, vO.jsxs)(vO.Fragment, {
            children: [(0, vO.jsx)(WO, {
              labelKey: "teamRace:yourScore",
              gems: dO
            }), null !== BO && (0, vO.jsx)("span", {
              className: "TeamRacePlace",
              children: kO("teamRace:placeOnTeam", {
                place: BO.toLocaleString(),
                team: HO
              })
            })]
          })]
        }), (0, vO.jsx)(wy, {
          race: yO,
          close: EO,
          from: "panel"
        }), (0, vO.jsx)(Oy, {
          race: yO
        })]
      })
    }

    function Dy(OO) {
      let {
        opened: yO,
        close: EO
      } = OO;
      const {
        t: kO
      } = (0, nO.B)(), LO = function(OO) {
        const yO = (0, dy.e)(!0);
        return "loaded" === yO.status && yO.race.raceId === OO.raceId ? yO.race : OO
      }(yO), [zO, dO] = MO(LO, LO.own.team);
      return null !== zO ? zO : (0, vO.jsxs)("div", {
        className: "PremiumCurrencyPurchase TeamRace",
        children: [(0, vO.jsxs)("div", {
          className: "TeamRaceHead",
          children: [(0, vO.jsx)("div", {
            className: "PremiumCurrencyPurchaseTitle SmallTextBold",
            children: kO("teamRace:title")
          }), (0, vO.jsx)(oO, {
            race: LO
          })]
        }), (0, vO.jsx)(sO, {
          race: LO
        }), (0, vO.jsx)("div", {
          className: "TeamRaceLine TeamRaceMostWins SmallTextBold",
          children: (0, vO.jsx)(WO, {
            labelKey: "teamRace:mostWins"
          })
        }), (0, vO.jsx)(by, {
          race: LO,
          close: EO
        }), (0, vO.jsx)(eO, {
          race: LO,
          team: LO.own.team,
          openPrize: dO
        }), Date.now() < LO.endsAtMs && (0, vO.jsx)(VO.j, {
          className: "TeamRaceAction",
          analyticsClick: {
            id: "team_race.open_store"
          },
          onClick: () => {
            EO(), (0, hO.r)({
              mode: "self",
              source: "teamRace"
            })
          },
          children: kO("teamRace:openStore")
        })]
      })
    }

    function Uy(OO) {
      let {
        race: yO,
        result: EO,
        className: kO
      } = OO;
      const {
        t: zO
      } = (0, nO.B)(), {
        team: dO,
        superGems: BO,
        place: HO
      } = yO.own, QO = EO.winningTeam === dO && "top" !== EO.ownPrize && "skin" !== EO.ownPrize && null !== HO && HO <= yO.prizePlaces, hO = null !== HO && !QO;
      return (0, vO.jsxs)("span", {
        className: LO()("TeamRaceFinalScore", kO, pO(dO)),
        children: [(0, vO.jsx)(WO, {
          labelKey: "teamRace:yourScore",
          gems: BO
        }), hO && (0, vO.jsx)("span", {
          className: "TeamRacePlace",
          children: zO("teamRace:placeOnTeam", {
            place: HO.toLocaleString(),
            team: JO(zO, dO)
          })
        })]
      })
    }

    function Ry(OO) {
      let {
        race: yO,
        result: EO,
        close: kO,
        sting: zO
      } = OO;
      const {
        t: dO
      } = (0, nO.B)(), {
        winningTeam: BO,
        ownPrize: hO,
        restPrizeTo: tO
      } = EO, {
        team: gO,
        superGems: wO
      } = yO.own, bO = BO === gO, DO = yO.prizes[gO], UO = JO(dO, gO), RO = CO(null !== hO && void 0 !== hO ? hO : "skin"), KO = PO(dO, DO, RO), cO = null === hO ? null : "rest" === hO ? DO.restPack : DO.topPack, [FO, fO] = MO(yO, gO);
      return By(zO && null !== hO), null !== FO ? FO : (0, vO.jsxs)("div", {
        className: LO()("PremiumCurrencyPurchase TeamRace", {
          TeamRaceLost: !bO
        }),
        children: [(0, vO.jsxs)("div", {
          className: LO()("PremiumCurrencyPurchaseTitle SmallTextBold TeamRaceOwnTeam TeamRaceResultTitle", pO(BO)),
          children: [bO && (0, vO.jsxs)(vO.Fragment, {
            children: [(0, vO.jsx)(QO.c, {
              name: "trophy"
            }), " ", dO("teamRace:won", {
              team: UO
            })]
          }), !bO && (0, vO.jsxs)(vO.Fragment, {
            children: [(0, vO.jsx)(ZO.e, {
              team: BO
            }), " ", dO("teamRace:otherTeamWon", {
              team: JO(dO, BO)
            })]
          })]
        }), null !== hO && (0, vO.jsxs)(YO, {
          prizes: DO,
          piece: RO,
          reveal: !0,
          name: KO,
          onOpen: () => {
            fO(RO)
          },
          children: [(0, vO.jsx)("div", {
            className: "TeamRaceHeroLabel SmallTextBold",
            children: dO("teamRace:youGot")
          }), (0, vO.jsx)("div", {
            className: "TeamRaceHeroName",
            children: KO
          }), "top" === hO && (0, vO.jsx)(aO, {
            team: gO
          }), wO > 0 && (0, vO.jsx)(Uy, {
            className: "TeamRaceHeroScore",
            race: yO,
            result: EO
          })]
        }), (0, vO.jsx)(sO, {
          race: yO
        }), bO && null === hO && (0, vO.jsx)("div", {
          className: "TeamRaceLine",
          children: dO("spentDuringRace" === tO ? "teamRace:notQualifiedScored" : "teamRace:notQualifiedOpened", {
            team: UO
          })
        }), !bO && (0, vO.jsx)("div", {
          className: "TeamRaceLine",
          children: dO("teamRace:lostThanks", {
            team: UO
          })
        }), !bO && wO > 0 && (0, vO.jsx)(Uy, {
          className: "TeamRaceLine",
          race: yO,
          result: EO
        }), !bO && (0, vO.jsx)("div", {
          className: "TeamRaceLine TeamRaceMuted",
          children: dO("teamRace:lostNoPrize")
        }), !bO && EO.ownBadge && (0, vO.jsxs)("div", {
          className: "TeamRaceLine TeamRaceLostBadge",
          children: [(0, vO.jsx)(aO, {
            team: gO
          }), dO("teamRace:lostBadge", {
            team: UO,
            places: yO.topPlaces
          })]
        }), (0, vO.jsxs)("div", {
          className: "TeamRaceActions",
          children: [(0, vO.jsx)(wy, {
            race: yO,
            close: kO,
            from: "result"
          }), (0, vO.jsx)(VO.j, {
            className: "TeamRaceAction",
            analyticsClick: null !== cO ? {
              id: "team_race.wear_it",
              value: null !== hO && void 0 !== hO ? hO : void 0
            } : void 0,
            onClick: () => {
              kO(), null !== cO && (0, HO.c)("packGranted")
            },
            children: dO(null !== cO ? "teamRace:wearIt" : "general:ok")
          })]
        })]
      })
    }
  },
  38235: (OO, yO, EO) => {
    EO.d(yO, {
      d: () => zO
    });
    const kO = {
        yaw: .61 * Math.PI,
        pitch: Math.PI / 2.05,
        radius: 30,
        target: [0, 0, 0]
      },
      LO = {
        ...kO,
        radius: 33,
        target: [0, 3.9, 0]
      },
      zO = {
        player: kO,
        store: LO,
        showcase: {
          ...LO,
          target: [0, 1.9, 0]
        }
      }
  },
  37513: (OO, yO, EO) => {
    EO.d(yO, {
      d: () => LO
    });
    var kO = EO(3154);

    function LO(OO) {
      return OO === (0, kO.h)().vx ? (0, kO.h)().Nx : OO
    }
  },
  37505: (OO, yO, EO) => {
    EO.r(yO), EO.d(yO, {
      soundManager: () => JO,
      soundVolumes: () => GO
    });
    var kO = EO(12277),
      LO = EO(809),
      zO = EO(7338),
      nO = EO(12273),
      dO = EO(37510),
      BO = EO(37571),
      HO = EO(37513),
      QO = EO(412),
      hO = EO.n(QO),
      VO = EO(3154),
      tO = EO(37566),
      gO = EO(24),
      wO = EO(21),
      bO = EO(37517),
      DO = EO(37520),
      UO = EO(37528),
      RO = EO(37535),
      KO = EO(37546),
      cO = EO(37552),
      FO = EO(37559);
    const fO = new Set(["note"]),
      GO = {
        gunHeadshot: .96,
        bulletShellBounce: .18,
        firstPersonReload: .24,
        thirdPersonReload: .08,
        gunShot: .4
      };
    const ZO = {
      stop: () => ZO,
      fade: () => ZO,
      rate: () => ZO,
      stopsAtOnce: () => !1,
      isAlive: () => !1,
      getDurationMs: () => 0,
      getVolume: () => 0,
      getRelativeVolume: () => 0,
      setRelativeVolume: () => ZO,
      setPannerAttr: () => ZO,
      setPosition: () => ZO,
      setMuffle: () => ZO
    };
    class vO {
      constructor(OO, yO) {
        this._howl = void 0, this._volumeMultiplier = void 0, this._loadFailed = !1, this._unloaded = !1, this._volumeMultiplier = new BO.i, this._volumeMultiplier.setMultiplierType("globalVolume", yO), this._howl = (0, dO.countDecodesAs)(new zO.Howl({
          src: [...(0, kO.x)(OO).src],
          pool: 15
        }), "sound"), this._howl.once("loaderror", (() => {
          this._loadFailed = !0
        }))
      }
      play() {
        let OO = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const yO = this._howl.play(nO.e);
        OO && this._howl.loop(!0, yO);
        let EO = 1;
        (0, nO.g)(this._howl, this._volumeMultiplier.getTotalMultipliedVal(), yO);
        const kO = {
          stop: () => {
            var OO;
            return null === (OO = this.liveHowl()) || void 0 === OO || OO.stop(yO), kO
          },
          fade: (OO, EO, LO) => {
            var zO;
            return null === (zO = this.liveHowl()) || void 0 === zO || zO.fade(OO, EO, LO, yO), kO
          },
          rate: OO => {
            var EO;
            return null === (EO = this.liveHowl()) || void 0 === EO || EO.rate(OO, yO), kO
          },
          stopsAtOnce: () => this._howl.playing(yO) && !this._howl._playLock,
          isAlive: () => {
            const OO = this._howl._soundById(yO);
            return !this._loadFailed && !!OO && !OO._ended
          },
          getDurationMs: () => this._howl._soundById(yO) ? 1e3 * this._howl.duration(yO) / this._howl.rate(yO) : 0,
          getVolume: () => EO * this._volumeMultiplier.getTotalMultipliedVal(),
          getRelativeVolume: () => EO,
          setRelativeVolume: OO => {
            if (OO > 1) throw new Error("Volume should be <= 1");
            EO = wO.e.get("soundOnFromAd") ? OO : 0;
            const LO = this.liveHowl();
            return LO && (0, nO.g)(LO, Math.min(1, EO * this._volumeMultiplier.getTotalMultipliedVal()), yO), kO
          },
          setPannerAttr: OO => {
            let {
              coneInnerAngle: EO,
              coneOuterAngle: LO = 360,
              coneOuterGain: zO,
              distanceModel: nO,
              maxDistance: dO,
              panningModel: BO,
              refDistance: HO,
              rolloffFactor: QO
            } = OO;
            return this._setPannerAttr({
              id: yO,
              coneInnerAngle: EO,
              coneOuterAngle: LO,
              coneOuterGain: zO,
              distanceModel: nO,
              maxDistance: dO,
              panningModel: BO,
              refDistance: HO,
              rolloffFactor: QO
            }), kO
          },
          setPosition: OO => {
            var EO;
            return null === (EO = this.liveHowl()) || void 0 === EO || EO.pos(OO[2], OO[1], OO[0], yO), kO
          },
          setMuffle: OO => {
            const EO = this.liveHowl();
            return EO && (0, FO.b)(EO, yO, OO), kO
          }
        };
        return kO
      }
      liveHowl() {
        return this._unloaded ? null : this._howl
      }
      loaded() {
        return "loaded" === this._howl.state()
      }
      unloadOnceIdle() {
        (0, nO.i)(this._howl, (() => {
          this._unloaded = !0
        }))
      }
      setGlobalVolume(OO) {
        this._volumeMultiplier.setMultiplierType("globalVolume", OO), this._howl.volume(OO)
      }
      _setPannerAttr(OO) {
        let {
          id: yO,
          coneInnerAngle: EO = 360,
          coneOuterAngle: kO = 360,
          coneOuterGain: LO = 0,
          distanceModel: zO = "inverse",
          maxDistance: nO = 1e3,
          panningModel: dO = "HRTF",
          refDistance: BO = tO.e,
          rolloffFactor: HO = 1
        } = OO;
        const QO = this.liveHowl();
        if (null === QO) return;
        QO.pannerAttr({
          coneOuterAngle: kO
        }, yO);
        const hO = {
          coneInnerAngle: EO,
          coneOuterAngle: kO,
          coneOuterGain: LO,
          distanceModel: zO,
          maxDistance: nO,
          panningModel: dO,
          refDistance: BO,
          rolloffFactor: HO
        };
        QO.pannerAttr(hO, yO)
      }
    }
    const JO = new class {
      constructor() {
        this.stereoSounds = {}, this.spatialSounds = {}, this.spatialVoices = new bO.e, this.idlePreloads = new Set, this.idlePreloadGeneration = 0, gO.l.subscribe("appManagerUpdated|soundVolume", (OO => {
          const yO = Object.values(this.stereoSounds).concat(Object.values(this.spatialSounds));
          for (const EO of yO) EO.setGlobalVolume(OO)
        }))
      }
      play(OO, yO) {
        var EO;
        let zO, nO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null === (EO = (0, VO.h)()) || void 0 === EO ? void 0 : EO.Nx,
          dO = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : tO.b,
          BO = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : tO.e,
          QO = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
        var gO;
        (0, VO.h)() ? zO = !!Array.isArray(nO) || (0, HO.d)(nO) !== (null === (gO = (0, VO.h)()) || void 0 === gO ? void 0 : gO.Nx): zO = !1;
        const wO = (0, kO.n)(OO),
          DO = this.loadSound(zO ? this.spatialSounds : this.stereoSounds, OO);
        if (!zO) {
          const OO = DO.play(QO);
          return OO.setRelativeVolume(yO), OO
        }
        const UO = (0, VO.h)(),
          RO = Array.isArray(nO) ? nO : UO.WG.oR(nO),
          KO = UO.WG.oR(UO.Nx);
        if (!RO || hO().sqrDist(RO, KO) > dO * dO) return ZO;
        let FO;
        if (!QO) {
          if (!this.spatialVoices.admit({
              group: fO.has(wO) ? null : (0, bO.i)(OO),
              loudness: (0, bO.f)(yO, hO().qB(RO, KO), BO),
              startMs: performance.now(),
              getDurationMs: () => {
                var OO, yO;
                return null !== (OO = null === (yO = FO) || void 0 === yO ? void 0 : yO.getDurationMs()) && void 0 !== OO ? OO : 0
              },
              isAlive: () => {
                var OO, yO;
                return null !== (OO = null === (yO = FO) || void 0 === yO ? void 0 : yO.isAlive()) && void 0 !== OO && OO
              },
              canStop: () => {
                var OO, yO;
                return null !== (OO = null === (yO = FO) || void 0 === yO ? void 0 : yO.stopsAtOnce()) && void 0 !== OO && OO
              },
              stop: () => {
                var OO;
                null === (OO = FO) || void 0 === OO || OO.stop()
              }
            })) return ZO
        }
        return FO = DO.play(QO), FO.setRelativeVolume(yO), FO.setPannerAttr({
          refDistance: BO
        }), FO.setPosition([RO[0], RO[1] + LO.i.Ot * LO.i.playerEyeToHeightRatio, RO[2]]), !QO && (0, cO.g)() && (0, cO.e)(wO, OO, RO[0] - KO[0], RO[2] - KO[2]), FO
      }
      preload(OO) {
        const yO = (0, kO.r)(OO) ? [OO] : (0, kO.y)(OO);
        if (0 === yO.length) throw new Error(`Invalid sound name ${OO} (no sound has it or starts with it)`);
        for (const EO of yO) this.loadSound(this.stereoSounds, EO)
      }
      preloadAtIdle(OO) {
        let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : RO.c;
        const EO = OO.filter((OO => !this.idlePreloads.has(OO)));
        for (const LO of EO) this.idlePreloads.add(LO);
        const kO = this.idlePreloadGeneration;
        (0, UO.d)(EO, {
          ...yO,
          xy: () => kO !== this.idlePreloadGeneration,
          fetchFile: OO => {
            this.idlePreloads.delete(OO);
            try {
              return this.preload(OO), Promise.resolve()
            } catch (yO) {
              return Promise.reject(yO)
            }
          }
        })
      }
      loadSound(OO, yO) {
        const EO = OO[yO];
        if (EO) return EO;
        const LO = this.makeSound(OO, yO);
        for (const nO of null !== (zO = (0, kO.t)(yO)) && void 0 !== zO ? zO : []) {
          var zO;
          OO[nO] || this.makeSound(OO, nO)
        }
        return LO
      }
      makeSound(OO, yO) {
        (0, RO.g)(yO);
        const EO = new vO(yO, wO.e.get("soundVolume"));
        return OO[yO] = EO, EO
      }
      freeSoundsAfterGame() {
        (0, KO.c)(), this.idlePreloadGeneration++, this.idlePreloads.clear(), this.freeSounds()
      }
      freeSounds() {
        for (const OO of [this.stereoSounds, this.spatialSounds])
          for (const [yO, EO] of Object.entries(OO)) !DO.b.has((0, kO.n)(yO)) && EO.loaded() && (EO.unloadOnceIdle(), delete OO[yO])
      }
    }
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);