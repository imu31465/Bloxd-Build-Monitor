export const id = 280;
export const ids = [278, 280];
export const modules = {
  41733: (OO, DO, MO) => {
    MO.r(DO), MO.d(DO, {
      openTeamRace: () => wD,
      showTeamRaceResult: () => CD
    });
    MO(4616), MO(39140), MO(39148);
    var TO = MO(1348),
      SO = MO.n(TO),
      HO = MO(63),
      IO = MO(1489),
      uO = MO(1804),
      kO = MO(38521),
      aO = MO(4101),
      QO = MO(1844),
      LO = MO(3204),
      gO = MO(1940),
      zO = (MO(5135), MO(2685)),
      EO = MO(3936),
      PO = MO(4780),
      xO = MO(2918),
      XO = MO(2048),
      pO = MO(4925),
      wO = MO(5034),
      CO = MO(4203),
      ZO = MO(3986),
      KO = MO(39106),
      UO = MO(3208),
      sO = MO(4557),
      AO = MO(1955),
      RO = MO(7133),
      jO = MO(1386);

    function eO(OO, DO) {
      return OO(`teamRace:team_${DO}`)
    }

    function yO(OO) {
      return `TeamRaceTeam-${OO}`
    }

    function iO(OO) {
      let {
        team: DO
      } = OO;
      const {
        t: MO
      } = (0, IO.E)();
      return (0, jO.jsxs)("span", {
        className: SO()("TeamRaceTeamName", yO(DO)),
        children: [(0, jO.jsx)(RO.c, {
          team: DO
        }), " ", eO(MO, DO)]
      })
    }

    function YO(OO) {
      const [DO, MO] = OO.teams, TO = DO.superGems + MO.superGems;
      if (TO <= 0 || DO.superGems === MO.superGems) return [50, 50];
      const SO = DO.superGems > MO.superGems,
        [HO, IO] = SO ? [DO.superGems, MO.superGems] : [MO.superGems, DO.superGems],
        uO = IO > 0 ? Math.min(Math.ceil(100 * HO / TO), 99) : 100;
      return SO ? [uO, 100 - uO] : [100 - uO, uO]
    }

    function WO(OO) {
      let {
        race: DO
      } = OO;
      const {
        t: MO
      } = (0, IO.E)(), [TO, uO] = DO.teams, kO = YO(DO), aO = kO[0], [QO, LO] = (0, HO.useState)(50);
      return (0, HO.useEffect)((() => {
        const OO = requestAnimationFrame((() => {
          LO(aO)
        }));
        return () => {
          cancelAnimationFrame(OO)
        }
      }), [aO]), (0, jO.jsxs)("div", {
        className: "TeamRaceVersus",
        children: [(0, jO.jsx)("div", {
          className: "TeamRaceVersusTeams",
          children: DO.teams.map(((OO, TO) => {
            let {
              team: IO
            } = OO;
            return (0, jO.jsxs)(HO.Fragment, {
              children: [1 === TO && (0, jO.jsx)("div", {
                className: "TeamRaceVs",
                children: MO("teamRace:vs")
              }), (0, jO.jsxs)("div", {
                className: SO()("TeamRaceCrest", yO(IO), {
                  TeamRaceCrestOwn: IO === DO.own.team
                }),
                children: [(0, jO.jsx)("div", {
                  className: "TeamRaceCrestEmblem",
                  children: (0, jO.jsx)(RO.c, {
                    team: IO,
                    large: !0
                  })
                }), (0, jO.jsxs)("div", {
                  className: "TeamRaceCrestText",
                  children: [(0, jO.jsx)("span", {
                    className: "TeamRaceTeamName",
                    children: eO(MO, IO)
                  }), (0, jO.jsx)("span", {
                    className: "TeamRaceShare",
                    children: MO("teamRace:share", {
                      share: kO[TO]
                    })
                  })]
                })]
              })]
            }, IO)
          }))
        }), (0, jO.jsxs)("div", {
          className: SO()("TeamRaceTugBar", yO(uO.team)),
          role: "img",
          "aria-label": MO("teamRace:sharesA11y", {
            first: eO(MO, TO.team),
            firstShare: kO[0],
            second: eO(MO, uO.team),
            secondShare: kO[1]
          }),
          children: [(0, jO.jsx)("div", {
            className: SO()("TeamRaceTugFill", yO(TO.team)),
            style: {
              transform: `scaleX(${QO/100})`
            }
          }), (0, jO.jsx)("div", {
            className: "TeamRaceTugEdge",
            style: {
              transform: `translateX(${QO}%)`
            }
          })]
        })]
      })
    }

    function fO(OO) {
      let {
        race: DO
      } = OO;
      const {
        t: MO,
        selectedLanguage: TO
      } = (0, IO.E)();
      if (Date.now() >= DO.endsAtMs) {
        const OO = (0, IO.g)(TO.code, "teamRace:raceOver", DO.fixAtMs, {
          day: "numeric",
          month: "short"
        });
        return (0, jO.jsx)("span", {
          className: "TeamRaceOver SmallTextBold",
          children: MO("teamRace:raceOver", {
            date: OO
          })
        })
      }
      return (0, jO.jsxs)("span", {
        className: "TeamRaceClock",
        children: [(0, jO.jsx)(QO.b, {
          name: "hourglass"
        }), (0, jO.jsx)(sO.f, {
          toTime: DO.endsAtMs,
          short: !0
        })]
      })
    }
    const NO = "nova",
      lO = "hands_0";

    function dO(OO) {
      var DO;
      return null !== (DO = OO.hyperPack) && void 0 !== DO ? DO : null
    }

    function qO(OO, DO) {
      return "gloves" === DO ? {
        pack: dO(OO),
        cut: !1
      } : "boots" === DO && null !== OO.restPack ? {
        pack: OO.restPack,
        cut: !1
      } : {
        pack: OO.topPack,
        cut: "boots" === DO
      }
    }

    function hO(OO, DO) {
      return null === qO(OO, DO).pack
    }

    function rO(OO, DO) {
      var MO, TO;
      if ("gloves" === DO) {
        var SO, HO;
        const DO = dO(OO);
        return null !== (SO = null === DO ? null : null === (HO = (0, wO.k)(DO)) || void 0 === HO ? void 0 : HO.cosmetics) && void 0 !== SO ? SO : {
          hands: lO
        }
      }
      const {
        pack: IO,
        cut: uO
      } = qO(OO, DO), kO = null !== (MO = null === IO ? null : null === (TO = (0, wO.k)(IO)) || void 0 === TO ? void 0 : TO.cosmetics) && void 0 !== MO ? MO : XO.e[NO].cosmetics;
      return uO ? {
        shoes: kO.shoes
      } : kO
    }

    function cO(OO) {
      var DO;
      let {
        prizes: MO,
        piece: TO,
        className: HO,
        onOpen: uO
      } = OO;
      const {
        t: kO
      } = (0, IO.E)(), {
        pack: aO,
        cut: LO
      } = qO(MO, TO), gO = "gloves" === TO ? function(OO) {
        var DO, MO;
        const TO = dO(OO);
        return null !== (DO = null !== (MO = null === TO ? null : (0, pO.d)(TO)) && void 0 !== MO ? MO : (0, pO.e)("hands", lO)) && void 0 !== DO ? DO : (0, UO.h)(NO)
      }(MO) : null !== (DO = null === aO ? null : (0, pO.d)(aO)) && void 0 !== DO ? DO : (0, UO.h)(NO), zO = SO()("TeamRaceArt", HO, {
        TeamRaceArtFeet: LO
      }), EO = (0, jO.jsx)("img", {
        src: gO,
        alt: "",
        draggable: !1
      });
      return void 0 === uO ? (0, jO.jsx)("div", {
        className: zO,
        children: EO
      }) : (0, jO.jsxs)("button", {
        type: "button",
        className: SO()(zO, "TeamRaceArtButton"),
        "aria-label": kO("teamRace:seePrize"),
        onClick: uO,
        children: [EO, (0, jO.jsx)(QO.b, {
          className: "TeamRaceArtZoom",
          name: "magnifying-glass-plus"
        })]
      })
    }

    function JO(OO, DO) {
      const {
        topPack: MO,
        restPack: TO
      } = OO, SO = dO(OO);
      return (0, HO.useMemo)((() => ({
        cosmetics: rO({
          topPack: MO,
          restPack: TO,
          hyperPack: SO
        }, DO),
        emote: null
      })), [MO, TO, SO, DO])
    }

    function BO(OO) {
      let {
        prizes: DO,
        piece: MO,
        name: TO
      } = OO;
      const SO = JO(DO, MO);
      return (0, jO.jsx)("div", {
        className: "TeamRaceArt TeamRaceHeroArt TeamRaceHeroWorn",
        role: "img",
        "aria-label": TO,
        children: (0, jO.jsx)(KO.e, {
          outfit: SO,
          fallback: (0, jO.jsx)(cO, {
            prizes: DO,
            piece: MO,
            className: "TeamRaceHeroWornFallback"
          })
        })
      })
    }

    function mO(OO, DO) {
      return "gloves" === DO || "boots" === DO && (null !== OO.restPack || null === OO.topPack)
    }

    function FO(OO) {
      let {
        prizes: DO,
        piece: MO,
        reveal: TO = !1,
        onOpen: uO,
        name: kO = "",
        children: aO
      } = OO;
      const {
        t: QO
      } = (0, IO.E)(), LO = (0, HO.useRef)(null);
      return (0, AO.b)(LO), (0, jO.jsxs)("div", {
        className: SO()("TeamRaceHero", {
          TeamRaceHeroReveal: TO
        }),
        children: [(0, jO.jsx)("div", {
          ref: LO,
          className: "TeamRaceRays",
          "aria-hidden": !0
        }), TO && (0, jO.jsx)(tO, {}), TO && mO(DO, MO) ? (0, jO.jsx)(BO, {
          prizes: DO,
          piece: MO,
          name: kO
        }) : (0, jO.jsx)(cO, {
          prizes: DO,
          piece: MO,
          className: "TeamRaceHeroArt",
          onOpen: uO
        }), hO(DO, MO) && (0, jO.jsx)("div", {
          className: "TeamRaceArtComing SmallTextBold",
          children: QO("teamRace:artComingSoon")
        }), aO]
      })
    }

    function tO() {
      return (0, jO.jsx)("div", {
        className: "TeamRaceBurst",
        "aria-hidden": !0,
        children: Array.from({
          length: 8
        }, ((OO, DO) => (0, jO.jsx)("span", {
          style: {
            transform: `rotate(${45*DO}deg)`
          }
        }, DO)))
      })
    }

    function oO(OO) {
      let {
        team: DO
      } = OO;
      const {
        t: MO
      } = (0, IO.E)();
      return (0, jO.jsxs)("span", {
        className: SO()("TeamRaceBadge", yO(DO)),
        children: [(0, jO.jsx)(QO.b, {
          name: "award"
        }), MO("teamRace:profileBadge")]
      })
    }

    function vO(OO) {
      return "rest" === OO ? "boots" : "skin"
    }

    function VO(OO, DO, MO) {
      return "gloves" === MO ? function(OO, DO) {
        return null === DO ? OO("teamRace:skinGloves") : (0, ZO.g)(DO)
      }(OO, dO(DO)) : "boots" === MO ? function(OO, DO) {
        return null === DO ? OO("teamRace:skinBoots") : (0, ZO.g)(DO)
      }(OO, DO.restPack) : function(OO, DO) {
        return null === DO ? OO("teamRace:fullSkin") : (0, ZO.g)(DO)
      }(OO, DO.topPack)
    }
    const bO = "\0";

    function GO(OO) {
      let {
        labelKey: DO,
        gems: MO,
        options: TO
      } = OO;
      const {
        t: SO
      } = (0, IO.E)(), [HO, uO = ""] = SO(DO, {
        ...TO,
        gems: bO
      }).split(bO).map((OO => OO.replace(/^ | $/g, "\xa0")));
      return (0, jO.jsxs)(jO.Fragment, {
        children: [HO, void 0 === MO ? (0, jO.jsx)(CO.k, {}) : (0, jO.jsx)(CO.j, {
          amount: MO
        }), uO]
      })
    }

    function nO(OO, DO) {
      return null !== DO && DO <= OO.topPlaces ? "top" : null !== DO && DO <= OO.prizePlaces ? "skin" : "rest"
    }

    function OD(OO) {
      let {
        race: DO,
        team: MO,
        openPrize: TO
      } = OO;
      const {
        t: SO
      } = (0, IO.E)(), HO = DO.prizes[MO], uO = eO(SO, MO), kO = null === DO.result && DO.own.team === MO && DO.own.superGems > 0 ? vO(nO(DO, DO.own.place)) : null, aO = [{
        piece: "skin",
        title: SO("teamRace:topPlayers", {
          places: DO.prizePlaces,
          team: uO
        })
      }, {
        piece: "boots",
        title: SO("teamRace:everyoneElse")
      }];
      return (0, jO.jsxs)("div", {
        className: "TeamRacePrizeShow",
        children: [(0, jO.jsx)(FO, {
          prizes: HO,
          piece: "skin",
          onOpen: () => {
            TO("skin")
          },
          children: (0, jO.jsxs)("div", {
            className: "TeamRaceHeroLabel SmallTextBold",
            children: [(0, jO.jsx)(RO.c, {
              team: MO
            }), " ", SO("teamRace:ifTeamWins", {
              team: uO
            })]
          })
        }), (0, jO.jsx)("div", {
          className: "TeamRaceTiers",
          children: aO.map((OO => {
            let {
              piece: DO,
              title: MO
            } = OO;
            return (0, jO.jsx)(DD, {
              prizes: HO,
              piece: DO,
              title: MO,
              own: kO === DO,
              onOpen: TO
            }, DO)
          }))
        })]
      })
    }

    function DD(OO) {
      let {
        prizes: DO,
        piece: MO,
        title: TO,
        own: HO = !1,
        className: uO,
        onOpen: kO
      } = OO;
      const {
        t: aO
      } = (0, IO.E)(), LO = VO(aO, DO, MO);
      return (0, jO.jsxs)("button", {
        type: "button",
        className: SO()("TeamRaceTier", `TeamRaceTier-${MO}`, uO, {
          TeamRaceTierOwn: HO
        }),
        "aria-label": `${TO}: ${LO}. ${aO("teamRace:seePrize")}`,
        onClick: () => {
          kO(MO)
        },
        children: [(0, jO.jsx)(cO, {
          prizes: DO,
          piece: MO
        }), (0, jO.jsxs)("div", {
          className: "TeamRaceTierText",
          children: [(0, jO.jsx)("span", {
            className: "TeamRaceTierRank SmallTextBold",
            children: TO
          }), (0, jO.jsx)("span", {
            className: "TeamRaceTierPrize",
            children: LO
          })]
        }), (0, jO.jsx)(QO.b, {
          className: "TeamRaceTierZoom",
          name: "magnifying-glass-plus"
        }), HO && (0, jO.jsx)("span", {
          className: "TeamRaceTierYou SmallTextBold",
          children: aO("teamRace:you")
        })]
      })
    }

    function MD(OO) {
      var DO;
      let {
        race: MO,
        close: TO
      } = OO;
      (0, zO.usePurchasesAllowed)(), (0, PO.d)();
      const SO = null !== (DO = MO.hyperBonus) && void 0 !== DO ? DO : null;
      return null === SO || Date.now() >= MO.endsAtMs ? null : SO.subscribed ? (0, jO.jsx)("div", {
        className: "TeamRaceHyperLine",
        children: (0, jO.jsx)(GO, {
          labelKey: "teamRace:hyperYours",
          gems: SO.dailySuperGems
        })
      }) : (0, EO.i)() && (0, zO.subscriptionsSold)() ? (0, jO.jsx)(xO.b, {
        className: "HyperRankOneOff TeamRaceHyperLine",
        analyticsClick: {
          id: "team_race.hyper_rank_subscribe"
        },
        onClick: () => {
          TO(), (0, EO.p)(void 0, "teamRaceHyperRank")
        },
        children: (0, jO.jsx)(GO, {
          labelKey: "teamRace:hyperAdds",
          gems: SO.dailySuperGems
        })
      }) : null
    }

    function TD(OO) {
      let {
        prizes: DO,
        openPrize: MO
      } = OO;
      const {
        t: TO
      } = (0, IO.E)();
      return (0, jO.jsx)(DD, {
        prizes: DO,
        piece: "gloves",
        title: TO("teamRace:hyperPiece"),
        className: "TeamRaceHyperPiece",
        onOpen: MO
      })
    }
    var SD = MO(1951),
      HD = MO(4848),
      ID = MO(4987);

    function uD(OO) {
      let {
        race: DO,
        team: MO,
        piece: TO,
        back: HO
      } = OO;
      const {
        t: uO
      } = (0, IO.E)(), kO = DO.prizes[MO], aO = eO(uO, MO), LO = JO(kO, TO);
      return (0, jO.jsxs)("div", {
        className: "PremiumCurrencyPurchase TeamRace TeamRacePrizeDetail",
        children: [(0, jO.jsx)("div", {
          className: "PremiumCurrencyPurchaseTitle SmallTextBold",
          children: VO(uO, kO, TO)
        }), (0, jO.jsxs)("div", {
          className: "TeamRacePrizeDetailStage",
          children: [(0, jO.jsx)(KO.e, {
            outfit: LO
          }), hO(kO, TO) && (0, jO.jsx)("div", {
            className: "TeamRaceArtComing SmallTextBold",
            children: uO("teamRace:artComingSoon")
          })]
        }), null === DO.result && (0, jO.jsxs)("div", {
          className: "TeamRacePrizeDetailWho SmallTextBold",
          children: ["boots" === TO && uO("teamRace:bootsGoTo", {
            team: aO
          }), "skin" === TO && uO("teamRace:skinGoesTo", {
            team: aO,
            places: DO.prizePlaces
          }), "skin" === TO && (0, jO.jsxs)("span", {
            className: SO()("TeamRacePrizeDetailBadge", yO(MO)),
            children: [(0, jO.jsx)(QO.b, {
              className: "TeamRacePrizeDetailBadgeIcon",
              name: "award"
            }), (0, jO.jsxs)("span", {
              className: "TeamRacePrizeDetailBadgeText",
              children: [(0, jO.jsx)("span", {
                className: "TeamRacePrizeDetailBadgeName",
                children: uO("teamRace:profileBadge")
              }), uO("teamRace:badgeGoesTo", {
                team: aO,
                places: DO.topPlaces
              })]
            })]
          })]
        }), (0, jO.jsx)(gO.X, {
          className: "TeamRaceAction",
          onClick: HO,
          children: uO("teamRace:back")
        })]
      })
    }

    function kD(OO, DO) {
      const [MO, TO] = (0, HO.useState)(null);
      return [null === MO ? null : (0, jO.jsx)(uD, {
        race: OO,
        team: MO.team,
        piece: MO.piece,
        back: () => {
          TO(null)
        }
      }), function(OO) {
        TO({
          team: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : DO,
          piece: OO
        })
      }]
    }

    function aD(OO) {
      let {
        race: DO
      } = OO;
      const {
        t: MO
      } = (0, IO.E)(), {
        team: TO,
        place: SO,
        prizeCutoff: HO,
        superGems: uO
      } = DO.own, kO = eO(MO, TO);
      if (null !== DO.result) return null;
      if (uO > 0 && "rest" !== nO(DO, SO) || null === HO) return null;
      const aO = Math.max(HO - uO + 1, 1);
      return (0, jO.jsx)("span", {
        className: "TeamRaceStanding",
        children: (0, jO.jsx)(GO, {
          labelKey: "teamRace:gemsToTopPlayers",
          gems: aO,
          options: {
            team: kO,
            places: DO.prizePlaces
          }
        })
      })
    }
    const QD = -1,
      LD = ["gold", "silver", "bronze"];

    function gD(OO) {
      let {
        race: DO,
        team: MO,
        row: TO,
        rowKey: HO,
        open: uO,
        toggle: kO,
        openPrize: aO,
        rowRef: LO
      } = OO;
      const {
        t: gO
      } = (0, IO.E)(), {
        place: zO,
        superGems: EO,
        isOwn: PO,
        player: xO
      } = TO, XO = nO(DO, zO), pO = null !== zO && zO <= LD.length ? LD[zO - 1] : null, wO = null === DO.result, ZO = vO(XO), KO = DO.prizes[MO], UO = eO(gO, MO), sO = SO()("SeasonGiftingRow", {
        SeasonGiftingRowOwn: PO,
        SeasonGiftingOwnRow: null === xO
      }), AO = (0, jO.jsxs)(jO.Fragment, {
        children: [(0, jO.jsx)("span", {
          className: SO()("SeasonGiftingRank", {
            TeamRaceMedal: null !== pO
          }, null !== pO && `TeamRaceMedal-${pO}`),
          children: null === zO ? "-" : zO.toLocaleString()
        }), null === xO ? (0, jO.jsx)("span", {
          className: "SeasonGiftingPlayer",
          children: gO("teamRace:you")
        }) : (0, jO.jsx)("div", {
          className: "SeasonGiftingPlayer",
          children: (0, jO.jsx)(HD.h, {
            playerSocialPreview: {
              ...xO,
              location: {
                status: "offline"
              }
            },
            showLocation: !1,
            opensProfileCard: !wO
          })
        }), (0, jO.jsx)(CO.j, {
          className: "SeasonGiftingRowGems SmallTextBold",
          amount: EO
        })]
      });
      return (0, jO.jsxs)("li", {
        ref: LO,
        className: SO()("TeamRaceRow", {
          TeamRaceRowOpen: uO,
          TeamRaceRowBadgePlace: "top" === XO,
          TeamRaceRowLastBadgePlace: zO === DO.topPlaces
        }),
        children: [wO ? (0, jO.jsx)("button", {
          type: "button",
          className: SO()(sO, "TeamRaceRowButton"),
          "aria-expanded": uO,
          onClick: () => {
            kO(HO)
          },
          children: AO
        }) : (0, jO.jsx)("div", {
          className: sO,
          children: AO
        }), wO && uO && (0, jO.jsxs)("div", {
          className: "TeamRaceRowPrize",
          children: [(0, jO.jsx)(cO, {
            prizes: KO,
            piece: ZO,
            onOpen: () => {
              aO(ZO, MO)
            }
          }), (0, jO.jsxs)("div", {
            className: "TeamRaceRowPrizeText",
            children: [(0, jO.jsx)("span", {
              className: "TeamRaceRowPrizeName SmallTextBold",
              children: VO(gO, KO, ZO)
            }), "top" === XO && (0, jO.jsxs)("span", {
              className: "TeamRaceRowPrizeBadge SmallTextBold",
              children: [(0, jO.jsx)(QO.b, {
                name: "award"
              }), " ", gO("teamRace:profileBadge")]
            }), (0, jO.jsx)("span", {
              className: "TeamRaceRowPrizeWho",
              children: "rest" === XO ? gO("teamRace:bootsGoTo", {
                team: UO
              }) : gO("teamRace:skinGoesTo", {
                team: UO,
                places: "top" === XO ? DO.topPlaces : DO.prizePlaces
              })
            }), "top" === XO && (0, jO.jsx)("span", {
              className: "TeamRaceRowPrizeWho",
              children: gO("teamRace:badgeEitherWay", {
                team: UO,
                places: DO.topPlaces
              })
            })]
          })]
        })]
      })
    }

    function zD(OO) {
      let {
        race: DO,
        teamState: MO,
        share: TO,
        lists: uO,
        shown: kO,
        openPrize: aO,
        openKey: QO,
        setOpenKey: LO,
        scrollMemory: gO
      } = OO;
      const {
        t: zO
      } = (0, IO.E)(), {
        team: EO,
        top: PO
      } = MO, xO = OO => {
        LO(EO, QO === OO ? null : OO)
      }, XO = "loaded" === uO, pO = XO && PO.some((OO => OO.isOwn)), wO = XO && DO.own.team === EO && !pO && DO.own.superGems > 0, CO = (0, HO.useRef)(null), ZO = (0, HO.useRef)(null), KO = (0, HO.useRef)(!1);
      return (0, HO.useEffect)((() => {
        const OO = CO.current,
          DO = ZO.current;
        if (KO.current || null === OO || 0 === OO.clientHeight) return;
        const MO = gO[EO];
        null !== MO ? (OO.scrollTop = MO, KO.current = !0) : null !== DO && (OO.scrollTop = DO.offsetTop - OO.offsetTop - OO.clientHeight / 2, KO.current = !0)
      }), [pO, kO, XO, gO, EO]), (0, jO.jsxs)("section", {
        className: SO()("SeasonGiftingCard SeasonGiftingLeaderboard TeamRaceList", yO(EO)),
        children: [(0, jO.jsxs)("h2", {
          className: "SeasonGiftingCardTitle",
          children: [(0, jO.jsx)(iO, {
            team: EO
          }), (0, jO.jsx)("span", {
            className: "TeamRaceListShare",
            children: zO("teamRace:share", {
              share: TO
            })
          })]
        }), !XO && (0, jO.jsx)("div", {
          className: "SeasonGiftingStatus",
          children: "error" === uO ? zO("teamRace:leaderboardError") : (0, jO.jsx)(SD.c, {})
        }), XO && 0 === PO.length && !wO && (0, jO.jsx)("p", {
          className: "SeasonGiftingLeaderboardEmpty",
          children: zO("teamRace:noScoreYet")
        }), XO && PO.length > 0 && (0, jO.jsx)("ol", {
          ref: CO,
          className: "SeasonGiftingRows",
          onScroll: OO => {
            gO[EO] = OO.currentTarget.scrollTop
          },
          children: PO.map((OO => (0, jO.jsx)(gD, {
            race: DO,
            team: EO,
            row: {
              place: OO.place,
              superGems: OO.superGems,
              isOwn: OO.isOwn,
              player: OO.player
            },
            rowKey: OO.place,
            open: QO === OO.place,
            toggle: xO,
            openPrize: aO,
            rowRef: OO.isOwn ? ZO : void 0
          }, OO.place)))
        }), wO && (0, jO.jsxs)("div", {
          className: "TeamRaceOwnStanding",
          children: [(0, jO.jsx)("ol", {
            className: "SeasonGiftingRows TeamRaceOwnRows",
            children: (0, jO.jsx)(gD, {
              race: DO,
              team: EO,
              row: {
                place: DO.own.place,
                superGems: DO.own.superGems,
                isOwn: !0,
                player: null
              },
              rowKey: QD,
              open: QO === QD,
              toggle: xO,
              openPrize: aO
            })
          }), (0, jO.jsx)(aD, {
            race: DO
          })]
        })]
      })
    }

    function ED(OO) {
      let {
        race: DO,
        lists: MO
      } = OO;
      const {
        t: TO
      } = (0, IO.E)(), [uO, kO] = (0, HO.useState)(DO.own.team), [aO, QO] = kD(DO, DO.own.team), [LO, gO] = (0, HO.useState)({
        sun: null,
        moon: null
      }), zO = (OO, DO) => {
        gO((MO => ({
          ...MO,
          [OO]: DO
        })))
      }, EO = (0, HO.useRef)({
        sun: null,
        moon: null
      }), PO = YO(DO);
      return null !== aO ? aO : (0, jO.jsxs)("div", {
        className: "PremiumCurrencyPurchase TeamRace TeamRaceLeaderboard",
        children: [(0, jO.jsxs)("div", {
          className: "TeamRaceHead",
          children: [(0, jO.jsx)("div", {
            className: "PremiumCurrencyPurchaseTitle SmallTextBold",
            children: TO("teamRace:leaderboard")
          }), null === DO.result && (0, jO.jsx)(fO, {
            race: DO
          })]
        }), (0, jO.jsx)(ID.c, {
          className: "TeamRaceTabs",
          ariaLabel: TO("teamRace:teamTabs"),
          value: uO,
          onChange: kO,
          options: DO.teams.map(((OO, DO) => {
            let {
              team: MO
            } = OO;
            return {
              value: MO,
              label: (0, jO.jsxs)(jO.Fragment, {
                children: [(0, jO.jsx)(iO, {
                  team: MO
                }), " ", TO("teamRace:share", {
                  share: PO[DO]
                })]
              })
            }
          }))
        }), (0, jO.jsx)("div", {
          className: "SeasonGifting TeamRaceLists",
          children: DO.teams.map(((OO, TO) => (0, jO.jsx)("div", {
            className: SO()("TeamRaceListSlot", {
              TeamRaceListShown: OO.team === uO
            }),
            children: (0, jO.jsx)(zD, {
              race: DO,
              teamState: OO,
              share: PO[TO],
              lists: MO,
              shown: OO.team === uO,
              openPrize: QO,
              openKey: LO[OO.team],
              setOpenKey: zO,
              scrollMemory: EO.current
            })
          }, OO.team)))
        })]
      })
    }
    var PD = MO(7138),
      xD = MO(7147);

    function XD(OO) {
      (0, HO.useEffect)((() => {
        OO && kO.soundManager.play("exp_levelup", .6)
      }), [OO])
    }

    function pD(OO) {
      let DO = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      uO.NotificationProvider.showCustomPopup({
        body: OO,
        middleScreenPopupClassName: SO()("PremiumCurrencyPurchasePopup TeamRacePopup", {
          TeamRacePopupWide: DO
        }),
        unlockPointerKey: "teamRace"
      })
    }

    function wD(OO, DO) {
      null !== OO.result ? ((0, PD.f)("result", OO.raceId, DO), CD(OO, OO.result, !0)) : (0, PD.e)("intro", OO.raceId, DO) ? ZD(OO) : ((0, PD.f)("intro", OO.raceId, DO), pD((DO => (0, jO.jsx)(UD, {
        race: OO,
        close: DO
      }))))
    }

    function CD(OO, DO) {
      let MO = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      pD((TO => (0, jO.jsx)(eD, {
        race: OO,
        result: DO,
        close: TO,
        sting: MO
      })))
    }

    function ZD(OO) {
      pD((DO => (0, jO.jsx)(RD, {
        opened: OO,
        close: DO
      })))
    }

    function KD(OO) {
      let {
        opened: DO
      } = OO;
      const MO = (0, xD.d)(!0, !0),
        TO = "loaded" === MO.status && MO.race.raceId === DO.raceId;
      return (0, jO.jsx)(ED, {
        race: TO ? MO.race : DO,
        lists: TO ? "loaded" : "loading" === MO.status ? "loading" : "error"
      })
    }

    function UD(OO) {
      let {
        race: DO,
        close: MO
      } = OO;
      const {
        t: TO,
        selectedLanguage: HO
      } = (0, IO.E)(), uO = DO.own.team, kO = eO(TO, uO), [aO, QO] = kD(DO, uO);
      if (XD(!0), null !== aO) return aO;
      const LO = OO => (0, IO.g)(HO.code, "teamRace:dates", OO, {
        day: "numeric",
        month: "short"
      });
      return (0, jO.jsxs)("div", {
        className: "PremiumCurrencyPurchase TeamRace",
        children: [(0, jO.jsx)("div", {
          className: "TeamRaceKicker SmallTextBold",
          children: TO("teamRace:dates", {
            from: LO(DO.startsAtMs),
            to: LO(DO.endsAtMs)
          })
        }), (0, jO.jsxs)("div", {
          className: SO()("TeamRaceReveal", yO(uO)),
          children: [(0, jO.jsxs)("div", {
            className: "TeamRaceRevealEmblem",
            children: [(0, jO.jsx)(tO, {}), (0, jO.jsx)(RO.c, {
              team: uO,
              large: !0
            })]
          }), (0, jO.jsx)("div", {
            className: "PremiumCurrencyPurchaseTitle SmallTextBold TeamRaceOwnTeam",
            children: TO("teamRace:yourTeam", {
              team: kO
            })
          })]
        }), (0, jO.jsx)(WO, {
          race: DO
        }), (0, jO.jsx)("div", {
          className: "TeamRaceLine TeamRaceMostWins SmallTextBold",
          children: (0, jO.jsx)(GO, {
            labelKey: "teamRace:mostWins"
          })
        }), (0, jO.jsx)("div", {
          className: "TeamRaceLine",
          children: TO("teamRace:howItScores", {
            team: kO
          })
        }), (0, jO.jsx)(OD, {
          race: DO,
          team: uO,
          openPrize: QO
        }), (0, jO.jsx)(gO.m, {
          className: "TeamRaceAction",
          onClick: () => {
            MO(), ZD(DO)
          },
          children: TO("teamRace:letsGo")
        })]
      })
    }

    function sD(OO) {
      let {
        race: DO,
        close: MO,
        from: TO
      } = OO;
      const {
        t: SO
      } = (0, IO.E)();
      return (0, jO.jsxs)(gO.X, {
        className: "TeamRaceLeaderboardLink",
        analyticsClick: {
          id: "team_race.leaderboard",
          value: TO
        },
        onClick: () => {
          MO(),
            function(OO) {
              pD((() => (0, jO.jsx)(KD, {
                opened: OO
              })), !0)
            }(DO)
        },
        children: [(0, jO.jsx)(QO.b, {
          name: "ranking-star"
        }), " ", SO("teamRace:leaderboard")]
      })
    }

    function AD(OO) {
      let {
        race: DO,
        close: MO
      } = OO;
      const {
        t: TO
      } = (0, IO.E)(), {
        team: HO,
        superGems: uO,
        place: kO
      } = DO.own, aO = eO(TO, HO);
      return (0, jO.jsxs)("div", {
        className: SO()("TeamRaceYou SmallTextBold", yO(HO)),
        children: [(0, jO.jsxs)("span", {
          className: "TeamRaceYouScore",
          children: [(0, jO.jsx)(RO.c, {
            team: HO
          }), 0 === uO && TO("teamRace:yourTeam", {
            team: aO
          }), uO > 0 && (0, jO.jsxs)(jO.Fragment, {
            children: [(0, jO.jsx)(GO, {
              labelKey: "teamRace:yourScore",
              gems: uO
            }), null !== kO && (0, jO.jsx)("span", {
              className: "TeamRacePlace",
              children: TO("teamRace:placeOnTeam", {
                place: kO.toLocaleString(),
                team: aO
              })
            })]
          })]
        }), (0, jO.jsx)(sD, {
          race: DO,
          close: MO,
          from: "panel"
        }), (0, jO.jsx)(aD, {
          race: DO
        })]
      })
    }

    function RD(OO) {
      let {
        opened: DO,
        close: MO
      } = OO;
      const {
        t: TO
      } = (0, IO.E)(), SO = function(OO) {
        const DO = (0, xD.d)(!0);
        return "loaded" === DO.status && DO.race.raceId === OO.raceId ? DO.race : OO
      }(DO), [HO, uO] = kD(SO, SO.own.team);
      return null !== HO ? HO : (0, jO.jsxs)("div", {
        className: "PremiumCurrencyPurchase TeamRace",
        children: [(0, jO.jsxs)("div", {
          className: "TeamRaceHead",
          children: [(0, jO.jsx)("div", {
            className: "PremiumCurrencyPurchaseTitle SmallTextBold",
            children: TO("teamRace:title")
          }), (0, jO.jsx)(fO, {
            race: SO
          })]
        }), (0, jO.jsx)(WO, {
          race: SO
        }), (0, jO.jsx)("div", {
          className: "TeamRaceLine TeamRaceMostWins SmallTextBold",
          children: (0, jO.jsx)(GO, {
            labelKey: "teamRace:mostWins"
          })
        }), (0, jO.jsx)(AD, {
          race: SO,
          close: MO
        }), (0, jO.jsx)(OD, {
          race: SO,
          team: SO.own.team,
          openPrize: uO
        }), Date.now() < SO.endsAtMs && (0, jO.jsx)(gO.m, {
          className: "TeamRaceAction",
          analyticsClick: {
            id: "team_race.open_store"
          },
          onClick: () => {
            MO(), (0, LO.s)({
              mode: "self",
              source: "teamRace"
            })
          },
          children: TO("teamRace:openStore")
        }), (0, jO.jsx)(MD, {
          race: SO,
          close: MO
        })]
      })
    }

    function jD(OO) {
      let {
        race: DO,
        result: MO,
        className: TO
      } = OO;
      const {
        t: HO
      } = (0, IO.E)(), {
        team: uO,
        superGems: kO,
        place: aO
      } = DO.own, QO = MO.winningTeam === uO && "top" !== MO.ownPrize && "skin" !== MO.ownPrize && null !== aO && aO <= DO.prizePlaces, LO = null !== aO && !QO;
      return (0, jO.jsxs)("span", {
        className: SO()("TeamRaceFinalScore", TO, yO(uO)),
        children: [(0, jO.jsx)(GO, {
          labelKey: "teamRace:yourScore",
          gems: kO
        }), LO && (0, jO.jsx)("span", {
          className: "TeamRacePlace",
          children: HO("teamRace:placeOnTeam", {
            place: aO.toLocaleString(),
            team: eO(HO, uO)
          })
        })]
      })
    }

    function eD(OO) {
      let {
        race: DO,
        result: MO,
        close: TO,
        sting: HO
      } = OO;
      const {
        t: uO
      } = (0, IO.E)(), {
        winningTeam: kO,
        ownPrize: LO,
        restPrizeTo: zO
      } = MO, {
        team: EO,
        superGems: PO
      } = DO.own, xO = kO === EO, XO = DO.prizes[EO], pO = eO(uO, EO), wO = vO(null !== LO && void 0 !== LO ? LO : "skin"), CO = VO(uO, XO, wO), ZO = null === LO ? null : "rest" === LO ? XO.restPack : XO.topPack, KO = "rest" === LO && !0 === MO.ownHyperPiece, [UO, sO] = kD(DO, EO);
      return XD(HO && null !== LO), null !== UO ? UO : (0, jO.jsxs)("div", {
        className: SO()("PremiumCurrencyPurchase TeamRace", {
          TeamRaceLost: !xO,
          TeamRaceWithHyperPiece: KO
        }),
        children: [(0, jO.jsxs)("div", {
          className: SO()("PremiumCurrencyPurchaseTitle SmallTextBold TeamRaceOwnTeam TeamRaceResultTitle", yO(kO)),
          children: [xO && (0, jO.jsxs)(jO.Fragment, {
            children: [(0, jO.jsx)(QO.b, {
              name: "trophy"
            }), " ", uO("teamRace:won", {
              team: pO
            })]
          }), !xO && (0, jO.jsxs)(jO.Fragment, {
            children: [(0, jO.jsx)(RO.c, {
              team: kO
            }), " ", uO("teamRace:otherTeamWon", {
              team: eO(uO, kO)
            })]
          })]
        }), null !== LO && (0, jO.jsxs)(FO, {
          prizes: XO,
          piece: wO,
          reveal: !0,
          name: CO,
          onOpen: () => {
            sO(wO)
          },
          children: [(0, jO.jsx)("div", {
            className: "TeamRaceHeroLabel SmallTextBold",
            children: uO("teamRace:youGot")
          }), (0, jO.jsx)("div", {
            className: "TeamRaceHeroName",
            children: CO
          }), "top" === LO && (0, jO.jsx)(oO, {
            team: EO
          }), PO > 0 && (0, jO.jsx)(jD, {
            className: "TeamRaceHeroScore",
            race: DO,
            result: MO
          })]
        }), KO && (0, jO.jsx)(TD, {
          prizes: XO,
          openPrize: sO
        }), (0, jO.jsx)(WO, {
          race: DO
        }), xO && null === LO && (0, jO.jsx)("div", {
          className: "TeamRaceLine",
          children: uO("spentDuringRace" === zO ? "teamRace:notQualifiedScored" : "teamRace:notQualifiedOpened", {
            team: pO
          })
        }), !xO && (0, jO.jsx)("div", {
          className: "TeamRaceLine",
          children: uO("teamRace:lostThanks", {
            team: pO
          })
        }), !xO && PO > 0 && (0, jO.jsx)(jD, {
          className: "TeamRaceLine",
          race: DO,
          result: MO
        }), !xO && (0, jO.jsx)("div", {
          className: "TeamRaceLine TeamRaceMuted",
          children: uO("teamRace:lostNoPrize")
        }), !xO && MO.ownBadge && (0, jO.jsxs)("div", {
          className: "TeamRaceLine TeamRaceLostBadge",
          children: [(0, jO.jsx)(oO, {
            team: EO
          }), uO("teamRace:lostBadge", {
            team: pO,
            places: DO.topPlaces
          })]
        }), (0, jO.jsxs)("div", {
          className: "TeamRaceActions",
          children: [(0, jO.jsx)(sD, {
            race: DO,
            close: TO,
            from: "result"
          }), (0, jO.jsx)(gO.m, {
            className: "TeamRaceAction",
            analyticsClick: null !== ZO ? {
              id: "team_race.wear_it",
              value: null !== LO && void 0 !== LO ? LO : void 0
            } : void 0,
            onClick: () => {
              TO(), null !== ZO && (0, aO.b)("packGranted")
            },
            children: uO(null !== ZO ? "teamRace:wearIt" : "general:ok")
          })]
        })]
      })
    }
  },
  38531: (OO, DO, MO) => {
    MO.d(DO, {
      e: () => SO
    });
    var TO = MO(3320);

    function SO(OO) {
      return OO === (0, TO.f)().pW ? (0, TO.f)().wW : OO
    }
  },
  38521: (OO, DO, MO) => {
    MO.r(DO), MO.d(DO, {
      soundManager: () => jO,
      soundVolumes: () => sO
    });
    var TO = MO(13260),
      SO = MO(861),
      HO = MO(7799),
      IO = MO(13258),
      uO = MO(38528),
      kO = MO(38587),
      aO = MO(38531),
      QO = MO(398),
      LO = MO.n(QO),
      gO = MO(3320),
      zO = MO(38582),
      EO = MO(18),
      PO = MO(13),
      xO = MO(38538),
      XO = MO(38543),
      pO = MO(38551),
      wO = MO(38559),
      CO = MO(38565),
      ZO = MO(38572),
      KO = MO(38579);
    const UO = new Set(["note"]),
      sO = {
        gunHeadshot: .96,
        bulletShellBounce: .18,
        firstPersonReload: .24,
        thirdPersonReload: .08,
        gunShot: .4
      };
    const AO = {
      stop: () => AO,
      fade: () => AO,
      rate: () => AO,
      stopsAtOnce: () => !1,
      isAlive: () => !1,
      getDurationMs: () => 0,
      getVolume: () => 0,
      getRelativeVolume: () => 0,
      setRelativeVolume: () => AO,
      setPannerAttr: () => AO,
      setPosition: () => AO,
      setMuffle: () => AO
    };
    class RO {
      constructor(OO, DO) {
        this._howl = void 0, this._volumeMultiplier = void 0, this._loadFailed = !1, this._unloaded = !1, this._volumeMultiplier = new kO.f, this._volumeMultiplier.setMultiplierType("globalVolume", DO), this._howl = (0, uO.countDecodesAs)(new HO.Howl({
          src: [...(0, TO.x)(OO).src],
          pool: 15
        }), "sound"), this._howl.once("loaderror", (() => {
          this._loadFailed = !0
        }))
      }
      play() {
        let OO = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const DO = this._howl.play(IO.e);
        OO && this._howl.loop(!0, DO);
        let MO = 1;
        (0, IO.h)(this._howl, this._volumeMultiplier.getTotalMultipliedVal(), DO);
        const TO = {
          stop: () => {
            var OO;
            return null === (OO = this.liveHowl()) || void 0 === OO || OO.stop(DO), TO
          },
          fade: (OO, MO, SO) => {
            var HO;
            return null === (HO = this.liveHowl()) || void 0 === HO || HO.fade(OO, MO, SO, DO), TO
          },
          rate: OO => {
            var MO;
            return null === (MO = this.liveHowl()) || void 0 === MO || MO.rate(OO, DO), TO
          },
          stopsAtOnce: () => this._howl.playing(DO) && !this._howl._playLock,
          isAlive: () => {
            const OO = this._howl._soundById(DO);
            return !this._loadFailed && !!OO && !OO._ended
          },
          getDurationMs: () => this._howl._soundById(DO) ? 1e3 * this._howl.duration(DO) / this._howl.rate(DO) : 0,
          getVolume: () => MO * this._volumeMultiplier.getTotalMultipliedVal(),
          getRelativeVolume: () => MO,
          setRelativeVolume: OO => {
            if (OO > 1) throw new Error("Volume should be <= 1");
            MO = PO.e.get("soundOnFromAd") ? OO : 0;
            const SO = this.liveHowl();
            return SO && (0, IO.h)(SO, Math.min(1, MO * this._volumeMultiplier.getTotalMultipliedVal()), DO), TO
          },
          setPannerAttr: OO => {
            let {
              coneInnerAngle: MO,
              coneOuterAngle: SO = 360,
              coneOuterGain: HO,
              distanceModel: IO,
              maxDistance: uO,
              panningModel: kO,
              refDistance: aO,
              rolloffFactor: QO
            } = OO;
            return this._setPannerAttr({
              id: DO,
              coneInnerAngle: MO,
              coneOuterAngle: SO,
              coneOuterGain: HO,
              distanceModel: IO,
              maxDistance: uO,
              panningModel: kO,
              refDistance: aO,
              rolloffFactor: QO
            }), TO
          },
          setPosition: OO => {
            var MO;
            return null === (MO = this.liveHowl()) || void 0 === MO || MO.pos(OO[2], OO[1], OO[0], DO), TO
          },
          setMuffle: OO => {
            const MO = this.liveHowl();
            return MO && (0, KO.e)(MO, DO, OO), TO
          }
        };
        return TO
      }
      liveHowl() {
        return this._unloaded ? null : this._howl
      }
      loaded() {
        return "loaded" === this._howl.state()
      }
      unloadOnceIdle() {
        (0, IO.k)(this._howl, (() => {
          this._unloaded = !0
        }))
      }
      setGlobalVolume(OO) {
        this._volumeMultiplier.setMultiplierType("globalVolume", OO), this._howl.volume(OO)
      }
      _setPannerAttr(OO) {
        let {
          id: DO,
          coneInnerAngle: MO = 360,
          coneOuterAngle: TO = 360,
          coneOuterGain: SO = 0,
          distanceModel: HO = "inverse",
          maxDistance: IO = 1e3,
          panningModel: uO = "HRTF",
          refDistance: kO = zO.h,
          rolloffFactor: aO = 1
        } = OO;
        const QO = this.liveHowl();
        if (null === QO) return;
        QO.pannerAttr({
          coneOuterAngle: TO
        }, DO);
        const LO = {
          coneInnerAngle: MO,
          coneOuterAngle: TO,
          coneOuterGain: SO,
          distanceModel: HO,
          maxDistance: IO,
          panningModel: uO,
          refDistance: kO,
          rolloffFactor: aO
        };
        QO.pannerAttr(LO, DO)
      }
    }
    const jO = new class {
      constructor() {
        this.stereoSounds = {}, this.spatialSounds = {}, this.spatialVoices = new xO.d, this.idlePreloads = new Set, this.idlePreloadGeneration = 0, EO.k.subscribe("appManagerUpdated|soundVolume", (OO => {
          const DO = Object.values(this.stereoSounds).concat(Object.values(this.spatialSounds));
          for (const MO of DO) MO.setGlobalVolume(OO)
        }))
      }
      play(OO, DO) {
        var MO;
        let HO, IO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null === (MO = (0, gO.f)()) || void 0 === MO ? void 0 : MO.wW,
          uO = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : zO.e,
          kO = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : zO.h,
          QO = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
        var EO;
        (0, gO.f)() ? HO = !!Array.isArray(IO) || (0, aO.e)(IO) !== (null === (EO = (0, gO.f)()) || void 0 === EO ? void 0 : EO.wW): HO = !1;
        const PO = (0, TO.o)(OO),
          XO = this.loadSound(HO ? this.spatialSounds : this.stereoSounds, OO);
        if (!HO) {
          const OO = XO.play(QO);
          return OO.setRelativeVolume(DO), OO
        }
        const pO = (0, gO.f)(),
          wO = Array.isArray(IO) ? IO : pO.pU.gC(IO),
          CO = pO.pU.gC(pO.wW);
        if (!wO || LO().sqrDist(wO, CO) > uO * uO) return AO;
        let KO;
        if (!QO) {
          if (!this.spatialVoices.admit({
              group: UO.has(PO) ? null : (0, xO.j)(OO),
              loudness: (0, xO.g)(DO, LO().KQ(wO, CO), kO),
              startMs: performance.now(),
              getDurationMs: () => {
                var OO, DO;
                return null !== (OO = null === (DO = KO) || void 0 === DO ? void 0 : DO.getDurationMs()) && void 0 !== OO ? OO : 0
              },
              isAlive: () => {
                var OO, DO;
                return null !== (OO = null === (DO = KO) || void 0 === DO ? void 0 : DO.isAlive()) && void 0 !== OO && OO
              },
              canStop: () => {
                var OO, DO;
                return null !== (OO = null === (DO = KO) || void 0 === DO ? void 0 : DO.stopsAtOnce()) && void 0 !== OO && OO
              },
              stop: () => {
                var OO;
                null === (OO = KO) || void 0 === OO || OO.stop()
              }
            })) return AO
        }
        return KO = XO.play(QO), KO.setRelativeVolume(DO), KO.setPannerAttr({
          refDistance: kO
        }), KO.setPosition([wO[0], wO[1] + SO.g.mg * SO.g.playerEyeToHeightRatio, wO[2]]), !QO && (0, ZO.j)() && (0, ZO.f)(PO, OO, wO[0] - CO[0], wO[2] - CO[2]), KO
      }
      preload(OO) {
        const DO = (0, TO.u)(OO) ? [OO] : (0, TO.B)(OO);
        if (0 === DO.length) throw new Error(`Invalid sound name ${OO} (no sound has it or starts with it)`);
        for (const MO of DO) this.loadSound(this.stereoSounds, MO)
      }
      preloadAtIdle(OO) {
        let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : wO.b;
        const MO = OO.filter((OO => !this.idlePreloads.has(OO)));
        for (const SO of MO) this.idlePreloads.add(SO);
        const TO = this.idlePreloadGeneration;
        (0, pO.e)(MO, {
          ...DO,
          WO: () => TO !== this.idlePreloadGeneration,
          fetchFile: OO => {
            this.idlePreloads.delete(OO);
            try {
              return this.preload(OO), Promise.resolve()
            } catch (DO) {
              return Promise.reject(DO)
            }
          }
        })
      }
      loadSound(OO, DO) {
        const MO = OO[DO];
        if (MO) return MO;
        const SO = this.makeSound(OO, DO);
        for (const IO of null !== (HO = (0, TO.v)(DO)) && void 0 !== HO ? HO : []) {
          var HO;
          OO[IO] || this.makeSound(OO, IO)
        }
        return SO
      }
      makeSound(OO, DO) {
        (0, wO.e)(DO);
        const MO = new RO(DO, PO.e.get("soundVolume"));
        return OO[DO] = MO, MO
      }
      freeSoundsAfterGame() {
        (0, CO.b)(), this.idlePreloadGeneration++, this.idlePreloads.clear(), this.freeSounds()
      }
      freeSounds() {
        for (const OO of [this.stereoSounds, this.spatialSounds])
          for (const [DO, MO] of Object.entries(OO)) !XO.c.has((0, TO.o)(DO)) && MO.loaded() && (MO.unloadOnceIdle(), delete OO[DO])
      }
    }
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);