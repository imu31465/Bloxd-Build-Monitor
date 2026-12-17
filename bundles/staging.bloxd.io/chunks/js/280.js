export const id = 280;
export const ids = [278, 280];
export const modules = {
  42120: (UU, jU, eU) => {
    eU.r(jU), eU.d(jU, {
      openTeamRace: () => tj,
      showTeamRaceResult: () => Hj
    });
    eU(4745), eU(39565), eU(39567);
    var nU = eU(1406),
      FU = eU.n(nU),
      OU = eU(70),
      pU = eU(1527),
      KU = eU(1853),
      TU = eU(38931),
      wU = eU(4193),
      qU = eU(1899),
      uU = eU(3319),
      AU = eU(1979),
      lU = (eU(5305), eU(2776)),
      JU = eU(4040),
      WU = eU(4929),
      aU = eU(3039),
      zU = eU(2098),
      fU = eU(5088),
      tU = eU(5228),
      HU = eU(4297),
      DU = eU(4090),
      RU = eU(39542),
      LU = eU(3321),
      SU = eU(4691),
      cU = eU(1988),
      NU = eU(7296),
      XU = eU(1435);

    function oU(UU, jU) {
      return UU(`teamRace:team_${jU}`)
    }

    function EU(UU) {
      return `TeamRaceTeam-${UU}`
    }

    function BU(UU) {
      let {
        team: jU
      } = UU;
      const {
        t: eU
      } = (0, pU.P)();
      return (0, XU.jsxs)("span", {
        className: FU()("TeamRaceTeamName", EU(jU)),
        children: [(0, XU.jsx)(NU.d, {
          team: jU
        }), " ", oU(eU, jU)]
      })
    }

    function ZU(UU) {
      const [jU, eU] = UU.teams, nU = jU.superGems + eU.superGems;
      if (nU <= 0 || jU.superGems === eU.superGems) return [50, 50];
      const FU = jU.superGems > eU.superGems,
        [OU, pU] = FU ? [jU.superGems, eU.superGems] : [eU.superGems, jU.superGems],
        KU = pU > 0 ? Math.min(Math.ceil(100 * OU / nU), 99) : 100;
      return FU ? [KU, 100 - KU] : [100 - KU, KU]
    }

    function rU(UU) {
      let {
        race: jU
      } = UU;
      const {
        t: eU
      } = (0, pU.P)(), [nU, KU] = jU.teams, TU = ZU(jU), wU = TU[0], [qU, uU] = (0, OU.useState)(50);
      return (0, OU.useEffect)((() => {
        const UU = requestAnimationFrame((() => {
          uU(wU)
        }));
        return () => {
          cancelAnimationFrame(UU)
        }
      }), [wU]), (0, XU.jsxs)("div", {
        className: "TeamRaceVersus",
        children: [(0, XU.jsx)("div", {
          className: "TeamRaceVersusTeams",
          children: jU.teams.map(((UU, nU) => {
            let {
              team: pU
            } = UU;
            return (0, XU.jsxs)(OU.Fragment, {
              children: [1 === nU && (0, XU.jsx)("div", {
                className: "TeamRaceVs",
                children: eU("teamRace:vs")
              }), (0, XU.jsxs)("div", {
                className: FU()("TeamRaceCrest", EU(pU), {
                  TeamRaceCrestOwn: pU === jU.own.team
                }),
                children: [(0, XU.jsx)("div", {
                  className: "TeamRaceCrestEmblem",
                  children: (0, XU.jsx)(NU.d, {
                    team: pU,
                    large: !0
                  })
                }), (0, XU.jsxs)("div", {
                  className: "TeamRaceCrestText",
                  children: [(0, XU.jsx)("span", {
                    className: "TeamRaceTeamName",
                    children: oU(eU, pU)
                  }), (0, XU.jsx)("span", {
                    className: "TeamRaceShare",
                    children: eU("teamRace:share", {
                      share: TU[nU]
                    })
                  })]
                })]
              })]
            }, pU)
          }))
        }), (0, XU.jsxs)("div", {
          className: FU()("TeamRaceTugBar", EU(KU.team)),
          role: "img",
          "aria-label": eU("teamRace:sharesA11y", {
            first: oU(eU, nU.team),
            firstShare: TU[0],
            second: oU(eU, KU.team),
            secondShare: TU[1]
          }),
          children: [(0, XU.jsx)("div", {
            className: FU()("TeamRaceTugFill", EU(nU.team)),
            style: {
              transform: `scaleX(${qU/100})`
            }
          }), (0, XU.jsx)("div", {
            className: "TeamRaceTugEdge",
            style: {
              transform: `translateX(${qU}%)`
            }
          })]
        })]
      })
    }

    function YU(UU) {
      let {
        race: jU
      } = UU;
      const {
        t: eU,
        selectedLanguage: nU
      } = (0, pU.P)();
      if (Date.now() >= jU.endsAtMs) {
        const UU = (0, pU.h)(nU.code, "teamRace:raceOver", jU.fixAtMs, {
          day: "numeric",
          month: "short"
        });
        return (0, XU.jsx)("span", {
          className: "TeamRaceOver SmallTextBold",
          children: eU("teamRace:raceOver", {
            date: UU
          })
        })
      }
      return (0, XU.jsxs)("span", {
        className: "TeamRaceClock",
        children: [(0, XU.jsx)(qU.c, {
          name: "hourglass"
        }), (0, XU.jsx)(SU.d, {
          toTime: jU.endsAtMs,
          short: !0
        })]
      })
    }
    const IU = "nova",
      GU = "hands_0";

    function hU(UU) {
      var jU;
      return null !== (jU = UU.hyperPack) && void 0 !== jU ? jU : null
    }

    function VU(UU, jU) {
      return "gloves" === jU ? {
        pack: hU(UU),
        cut: !1
      } : "boots" === jU && null !== UU.restPack ? {
        pack: UU.restPack,
        cut: !1
      } : {
        pack: UU.topPack,
        cut: "boots" === jU
      }
    }

    function yU(UU, jU) {
      return null === VU(UU, jU).pack
    }

    function iU(UU, jU) {
      var eU, nU;
      if ("gloves" === jU) {
        var FU, OU;
        const jU = hU(UU);
        return null !== (FU = null === jU ? null : null === (OU = (0, tU.j)(jU)) || void 0 === OU ? void 0 : OU.cosmetics) && void 0 !== FU ? FU : {
          hands: GU
        }
      }
      const {
        pack: pU,
        cut: KU
      } = VU(UU, jU), TU = null !== (eU = null === pU ? null : null === (nU = (0, tU.j)(pU)) || void 0 === nU ? void 0 : nU.cosmetics) && void 0 !== eU ? eU : zU.e[IU].cosmetics;
      return KU ? {
        shoes: TU.shoes
      } : TU
    }

    function gU(UU) {
      var jU;
      let {
        prizes: eU,
        piece: nU,
        className: OU,
        onOpen: KU
      } = UU;
      const {
        t: TU
      } = (0, pU.P)(), {
        pack: wU,
        cut: uU
      } = VU(eU, nU), AU = "gloves" === nU ? function(UU) {
        var jU, eU;
        const nU = hU(UU);
        return null !== (jU = null !== (eU = null === nU ? null : (0, fU.d)(nU)) && void 0 !== eU ? eU : (0, fU.g)("hands", GU)) && void 0 !== jU ? jU : (0, LU.k)(IU)
      }(eU) : null !== (jU = null === wU ? null : (0, fU.d)(wU)) && void 0 !== jU ? jU : (0, LU.k)(IU), lU = FU()("TeamRaceArt", OU, {
        TeamRaceArtFeet: uU
      }), JU = (0, XU.jsx)("img", {
        src: AU,
        alt: "",
        draggable: !1
      });
      return void 0 === KU ? (0, XU.jsx)("div", {
        className: lU,
        children: JU
      }) : (0, XU.jsxs)("button", {
        type: "button",
        className: FU()(lU, "TeamRaceArtButton"),
        "aria-label": TU("teamRace:seePrize"),
        onClick: KU,
        children: [JU, (0, XU.jsx)(qU.c, {
          className: "TeamRaceArtZoom",
          name: "magnifying-glass-plus"
        })]
      })
    }

    function QU(UU, jU) {
      const {
        topPack: eU,
        restPack: nU
      } = UU, FU = hU(UU);
      return (0, OU.useMemo)((() => ({
        cosmetics: iU({
          topPack: eU,
          restPack: nU,
          hyperPack: FU
        }, jU),
        emote: null
      })), [eU, nU, FU, jU])
    }

    function CU(UU) {
      let {
        prizes: jU,
        piece: eU,
        name: nU
      } = UU;
      const FU = QU(jU, eU);
      return (0, XU.jsx)("div", {
        className: "TeamRaceArt TeamRaceHeroArt TeamRaceHeroWorn",
        role: "img",
        "aria-label": nU,
        children: (0, XU.jsx)(RU.d, {
          outfit: FU,
          fallback: (0, XU.jsx)(gU, {
            prizes: jU,
            piece: eU,
            className: "TeamRaceHeroWornFallback"
          })
        })
      })
    }

    function mU(UU, jU) {
      return "gloves" === jU || "boots" === jU && (null !== UU.restPack || null === UU.topPack)
    }

    function kU(UU) {
      let {
        prizes: jU,
        piece: eU,
        reveal: nU = !1,
        onOpen: KU,
        name: TU = "",
        children: wU
      } = UU;
      const {
        t: qU
      } = (0, pU.P)(), uU = (0, OU.useRef)(null);
      return (0, cU.d)(uU), (0, XU.jsxs)("div", {
        className: FU()("TeamRaceHero", {
          TeamRaceHeroReveal: nU
        }),
        children: [(0, XU.jsx)("div", {
          ref: uU,
          className: "TeamRaceRays",
          "aria-hidden": !0
        }), nU && (0, XU.jsx)(sU, {}), nU && mU(jU, eU) ? (0, XU.jsx)(CU, {
          prizes: jU,
          piece: eU,
          name: TU
        }) : (0, XU.jsx)(gU, {
          prizes: jU,
          piece: eU,
          className: "TeamRaceHeroArt",
          onOpen: KU
        }), yU(jU, eU) && (0, XU.jsx)("div", {
          className: "TeamRaceArtComing SmallTextBold",
          children: qU("teamRace:artComingSoon")
        }), wU]
      })
    }

    function sU() {
      return (0, XU.jsx)("div", {
        className: "TeamRaceBurst",
        "aria-hidden": !0,
        children: Array.from({
          length: 8
        }, ((UU, jU) => (0, XU.jsx)("span", {
          style: {
            transform: `rotate(${45*jU}deg)`
          }
        }, jU)))
      })
    }

    function bU(UU) {
      let {
        team: jU
      } = UU;
      const {
        t: eU
      } = (0, pU.P)();
      return (0, XU.jsxs)("span", {
        className: FU()("TeamRaceBadge", EU(jU)),
        children: [(0, XU.jsx)(qU.c, {
          name: "award"
        }), eU("teamRace:profileBadge")]
      })
    }

    function MU(UU) {
      return "rest" === UU ? "boots" : "skin"
    }

    function xU(UU, jU, eU) {
      return "gloves" === eU ? function(UU, jU) {
        return null === jU ? UU("teamRace:skinGloves") : (0, DU.i)(jU)
      }(UU, hU(jU)) : "boots" === eU ? function(UU, jU) {
        return null === jU ? UU("teamRace:skinBoots") : (0, DU.i)(jU)
      }(UU, jU.restPack) : function(UU, jU) {
        return null === jU ? UU("teamRace:fullSkin") : (0, DU.i)(jU)
      }(UU, jU.topPack)
    }
    const vU = "\0";

    function PU(UU) {
      let {
        labelKey: jU,
        gems: eU,
        options: nU
      } = UU;
      const {
        t: FU
      } = (0, pU.P)(), [OU, KU = ""] = FU(jU, {
        ...nU,
        gems: vU
      }).split(vU).map((UU => UU.replace(/^ | $/g, "\xa0")));
      return (0, XU.jsxs)(XU.Fragment, {
        children: [OU, void 0 === eU ? (0, XU.jsx)(HU.h, {}) : (0, XU.jsx)(HU.f, {
          amount: eU
        }), KU]
      })
    }

    function dU(UU, jU) {
      return null !== jU && jU <= UU.topPlaces ? "top" : null !== jU && jU <= UU.prizePlaces ? "skin" : "rest"
    }

    function Uj(UU) {
      let {
        race: jU,
        team: eU,
        openPrize: nU
      } = UU;
      const {
        t: FU
      } = (0, pU.P)(), OU = jU.prizes[eU], KU = oU(FU, eU), TU = null === jU.result && jU.own.team === eU && jU.own.superGems > 0 ? MU(dU(jU, jU.own.place)) : null, wU = [{
        piece: "skin",
        title: FU("teamRace:topPlayers", {
          places: jU.prizePlaces,
          team: KU
        })
      }, {
        piece: "boots",
        title: FU("teamRace:everyoneElse")
      }];
      return (0, XU.jsxs)("div", {
        className: "TeamRacePrizeShow",
        children: [(0, XU.jsx)(kU, {
          prizes: OU,
          piece: "skin",
          onOpen: () => {
            nU("skin")
          },
          children: (0, XU.jsxs)("div", {
            className: "TeamRaceHeroLabel SmallTextBold",
            children: [(0, XU.jsx)(NU.d, {
              team: eU
            }), " ", FU("teamRace:ifTeamWins", {
              team: KU
            })]
          })
        }), (0, XU.jsx)("div", {
          className: "TeamRaceTiers",
          children: wU.map((UU => {
            let {
              piece: jU,
              title: eU
            } = UU;
            return (0, XU.jsx)(jj, {
              prizes: OU,
              piece: jU,
              title: eU,
              own: TU === jU,
              onOpen: nU
            }, jU)
          }))
        })]
      })
    }

    function jj(UU) {
      let {
        prizes: jU,
        piece: eU,
        title: nU,
        own: OU = !1,
        className: KU,
        onOpen: TU
      } = UU;
      const {
        t: wU
      } = (0, pU.P)(), uU = xU(wU, jU, eU);
      return (0, XU.jsxs)("button", {
        type: "button",
        className: FU()("TeamRaceTier", `TeamRaceTier-${eU}`, KU, {
          TeamRaceTierOwn: OU
        }),
        "aria-label": `${nU}: ${uU}. ${wU("teamRace:seePrize")}`,
        onClick: () => {
          TU(eU)
        },
        children: [(0, XU.jsx)(gU, {
          prizes: jU,
          piece: eU
        }), (0, XU.jsxs)("div", {
          className: "TeamRaceTierText",
          children: [(0, XU.jsx)("span", {
            className: "TeamRaceTierRank SmallTextBold",
            children: nU
          }), (0, XU.jsx)("span", {
            className: "TeamRaceTierPrize",
            children: uU
          })]
        }), (0, XU.jsx)(qU.c, {
          className: "TeamRaceTierZoom",
          name: "magnifying-glass-plus"
        }), OU && (0, XU.jsx)("span", {
          className: "TeamRaceTierYou SmallTextBold",
          children: wU("teamRace:you")
        })]
      })
    }

    function ej(UU) {
      var jU;
      let {
        race: eU,
        close: nU
      } = UU;
      (0, lU.usePurchasesAllowed)(), (0, WU.k)();
      const FU = null !== (jU = eU.hyperBonus) && void 0 !== jU ? jU : null;
      return null === FU || Date.now() >= eU.endsAtMs ? null : FU.subscribed ? (0, XU.jsx)("div", {
        className: "TeamRaceHyperLine",
        children: (0, XU.jsx)(PU, {
          labelKey: "teamRace:hyperYours",
          gems: FU.dailySuperGems
        })
      }) : (0, JU.l)() && (0, lU.subscriptionsSold)() ? (0, XU.jsx)(aU.e, {
        className: "HyperRankOneOff TeamRaceHyperLine",
        analyticsClick: {
          id: "team_race.hyper_rank_subscribe"
        },
        onClick: () => {
          nU(), (0, JU.u)(void 0, "teamRaceHyperRank")
        },
        children: (0, XU.jsx)(PU, {
          labelKey: "teamRace:hyperAdds",
          gems: FU.dailySuperGems
        })
      }) : null
    }

    function nj(UU) {
      let {
        prizes: jU,
        openPrize: eU
      } = UU;
      const {
        t: nU
      } = (0, pU.P)();
      return (0, XU.jsx)(jj, {
        prizes: jU,
        piece: "gloves",
        title: nU("teamRace:hyperPiece"),
        className: "TeamRaceHyperPiece",
        onOpen: eU
      })
    }
    var Fj = eU(1985),
      Oj = eU(5005),
      pj = eU(5158);

    function Kj(UU) {
      let {
        race: jU,
        team: eU,
        piece: nU,
        back: OU
      } = UU;
      const {
        t: KU
      } = (0, pU.P)(), TU = jU.prizes[eU], wU = oU(KU, eU), uU = QU(TU, nU);
      return (0, XU.jsxs)("div", {
        className: "PremiumCurrencyPurchase TeamRace TeamRacePrizeDetail",
        children: [(0, XU.jsx)("div", {
          className: "PremiumCurrencyPurchaseTitle SmallTextBold",
          children: xU(KU, TU, nU)
        }), (0, XU.jsxs)("div", {
          className: "TeamRacePrizeDetailStage",
          children: [(0, XU.jsx)(RU.d, {
            outfit: uU
          }), yU(TU, nU) && (0, XU.jsx)("div", {
            className: "TeamRaceArtComing SmallTextBold",
            children: KU("teamRace:artComingSoon")
          })]
        }), null === jU.result && (0, XU.jsxs)("div", {
          className: "TeamRacePrizeDetailWho SmallTextBold",
          children: ["boots" === nU && KU("teamRace:bootsGoTo", {
            team: wU
          }), "skin" === nU && KU("teamRace:skinGoesTo", {
            team: wU,
            places: jU.prizePlaces
          }), "skin" === nU && (0, XU.jsxs)("span", {
            className: FU()("TeamRacePrizeDetailBadge", EU(eU)),
            children: [(0, XU.jsx)(qU.c, {
              className: "TeamRacePrizeDetailBadgeIcon",
              name: "award"
            }), (0, XU.jsxs)("span", {
              className: "TeamRacePrizeDetailBadgeText",
              children: [(0, XU.jsx)("span", {
                className: "TeamRacePrizeDetailBadgeName",
                children: KU("teamRace:profileBadge")
              }), KU("teamRace:badgeGoesTo", {
                team: wU,
                places: jU.topPlaces
              })]
            })]
          })]
        }), (0, XU.jsx)(AU.Z, {
          className: "TeamRaceAction",
          onClick: OU,
          children: KU("teamRace:back")
        })]
      })
    }

    function Tj(UU, jU) {
      const [eU, nU] = (0, OU.useState)(null);
      return [null === eU ? null : (0, XU.jsx)(Kj, {
        race: UU,
        team: eU.team,
        piece: eU.piece,
        back: () => {
          nU(null)
        }
      }), function(UU) {
        nU({
          team: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : jU,
          piece: UU
        })
      }]
    }

    function wj(UU) {
      let {
        race: jU
      } = UU;
      const {
        t: eU
      } = (0, pU.P)(), {
        team: nU,
        place: FU,
        prizeCutoff: OU,
        superGems: KU
      } = jU.own, TU = oU(eU, nU);
      if (null !== jU.result) return null;
      if (KU > 0 && "rest" !== dU(jU, FU) || null === OU) return null;
      const wU = Math.max(OU - KU + 1, 1);
      return (0, XU.jsx)("span", {
        className: "TeamRaceStanding",
        children: (0, XU.jsx)(PU, {
          labelKey: "teamRace:gemsToTopPlayers",
          gems: wU,
          options: {
            team: TU,
            places: jU.prizePlaces
          }
        })
      })
    }
    const qj = -1,
      uj = ["gold", "silver", "bronze"];

    function Aj(UU) {
      let {
        race: jU,
        team: eU,
        row: nU,
        rowKey: OU,
        open: KU,
        toggle: TU,
        openPrize: wU,
        rowRef: uU
      } = UU;
      const {
        t: AU
      } = (0, pU.P)(), {
        place: lU,
        superGems: JU,
        isOwn: WU,
        player: aU
      } = nU, zU = dU(jU, lU), fU = null !== lU && lU <= uj.length ? uj[lU - 1] : null, tU = null === jU.result, DU = MU(zU), RU = jU.prizes[eU], LU = oU(AU, eU), SU = FU()("SeasonGiftingRow", {
        SeasonGiftingRowOwn: WU,
        SeasonGiftingOwnRow: null === aU
      }), cU = (0, XU.jsxs)(XU.Fragment, {
        children: [(0, XU.jsx)("span", {
          className: FU()("SeasonGiftingRank", {
            TeamRaceMedal: null !== fU
          }, null !== fU && `TeamRaceMedal-${fU}`),
          children: null === lU ? "-" : lU.toLocaleString()
        }), null === aU ? (0, XU.jsx)("span", {
          className: "SeasonGiftingPlayer",
          children: AU("teamRace:you")
        }) : (0, XU.jsx)("div", {
          className: "SeasonGiftingPlayer",
          children: (0, XU.jsx)(Oj.f, {
            playerSocialPreview: {
              ...aU,
              location: {
                status: "offline"
              }
            },
            showLocation: !1,
            opensProfileCard: !tU
          })
        }), (0, XU.jsx)(HU.f, {
          className: "SeasonGiftingRowGems SmallTextBold",
          amount: JU
        })]
      });
      return (0, XU.jsxs)("li", {
        ref: uU,
        className: FU()("TeamRaceRow", {
          TeamRaceRowOpen: KU,
          TeamRaceRowBadgePlace: "top" === zU,
          TeamRaceRowLastBadgePlace: lU === jU.topPlaces
        }),
        children: [tU ? (0, XU.jsx)("button", {
          type: "button",
          className: FU()(SU, "TeamRaceRowButton"),
          "aria-expanded": KU,
          onClick: () => {
            TU(OU)
          },
          children: cU
        }) : (0, XU.jsx)("div", {
          className: SU,
          children: cU
        }), tU && KU && (0, XU.jsxs)("div", {
          className: "TeamRaceRowPrize",
          children: [(0, XU.jsx)(gU, {
            prizes: RU,
            piece: DU,
            onOpen: () => {
              wU(DU, eU)
            }
          }), (0, XU.jsxs)("div", {
            className: "TeamRaceRowPrizeText",
            children: [(0, XU.jsx)("span", {
              className: "TeamRaceRowPrizeName SmallTextBold",
              children: xU(AU, RU, DU)
            }), "top" === zU && (0, XU.jsxs)("span", {
              className: "TeamRaceRowPrizeBadge SmallTextBold",
              children: [(0, XU.jsx)(qU.c, {
                name: "award"
              }), " ", AU("teamRace:profileBadge")]
            }), (0, XU.jsx)("span", {
              className: "TeamRaceRowPrizeWho",
              children: "rest" === zU ? AU("teamRace:bootsGoTo", {
                team: LU
              }) : AU("teamRace:skinGoesTo", {
                team: LU,
                places: "top" === zU ? jU.topPlaces : jU.prizePlaces
              })
            }), "top" === zU && (0, XU.jsx)("span", {
              className: "TeamRaceRowPrizeWho",
              children: AU("teamRace:badgeEitherWay", {
                team: LU,
                places: jU.topPlaces
              })
            })]
          })]
        })]
      })
    }

    function lj(UU) {
      let {
        race: jU,
        teamState: eU,
        share: nU,
        lists: KU,
        shown: TU,
        openPrize: wU,
        openKey: qU,
        setOpenKey: uU,
        scrollMemory: AU
      } = UU;
      const {
        t: lU
      } = (0, pU.P)(), {
        team: JU,
        top: WU
      } = eU, aU = UU => {
        uU(JU, qU === UU ? null : UU)
      }, zU = "loaded" === KU, fU = zU && WU.some((UU => UU.isOwn)), tU = zU && jU.own.team === JU && !fU && jU.own.superGems > 0, HU = (0, OU.useRef)(null), DU = (0, OU.useRef)(null), RU = (0, OU.useRef)(!1);
      return (0, OU.useEffect)((() => {
        const UU = HU.current,
          jU = DU.current;
        if (RU.current || null === UU || 0 === UU.clientHeight) return;
        const eU = AU[JU];
        null !== eU ? (UU.scrollTop = eU, RU.current = !0) : null !== jU && (UU.scrollTop = jU.offsetTop - UU.offsetTop - UU.clientHeight / 2, RU.current = !0)
      }), [fU, TU, zU, AU, JU]), (0, XU.jsxs)("section", {
        className: FU()("SeasonGiftingCard SeasonGiftingLeaderboard TeamRaceList", EU(JU)),
        children: [(0, XU.jsxs)("h2", {
          className: "SeasonGiftingCardTitle",
          children: [(0, XU.jsx)(BU, {
            team: JU
          }), (0, XU.jsx)("span", {
            className: "TeamRaceListShare",
            children: lU("teamRace:share", {
              share: nU
            })
          })]
        }), !zU && (0, XU.jsx)("div", {
          className: "SeasonGiftingStatus",
          children: "error" === KU ? lU("teamRace:leaderboardError") : (0, XU.jsx)(Fj.e, {})
        }), zU && 0 === WU.length && !tU && (0, XU.jsx)("p", {
          className: "SeasonGiftingLeaderboardEmpty",
          children: lU("teamRace:noScoreYet")
        }), zU && WU.length > 0 && (0, XU.jsx)("ol", {
          ref: HU,
          className: "SeasonGiftingRows",
          onScroll: UU => {
            AU[JU] = UU.currentTarget.scrollTop
          },
          children: WU.map((UU => (0, XU.jsx)(Aj, {
            race: jU,
            team: JU,
            row: {
              place: UU.place,
              superGems: UU.superGems,
              isOwn: UU.isOwn,
              player: UU.player
            },
            rowKey: UU.place,
            open: qU === UU.place,
            toggle: aU,
            openPrize: wU,
            rowRef: UU.isOwn ? DU : void 0
          }, UU.place)))
        }), tU && (0, XU.jsxs)("div", {
          className: "TeamRaceOwnStanding",
          children: [(0, XU.jsx)("ol", {
            className: "SeasonGiftingRows TeamRaceOwnRows",
            children: (0, XU.jsx)(Aj, {
              race: jU,
              team: JU,
              row: {
                place: jU.own.place,
                superGems: jU.own.superGems,
                isOwn: !0,
                player: null
              },
              rowKey: qj,
              open: qU === qj,
              toggle: aU,
              openPrize: wU
            })
          }), (0, XU.jsx)(wj, {
            race: jU
          })]
        })]
      })
    }

    function Jj(UU) {
      let {
        race: jU,
        lists: eU
      } = UU;
      const {
        t: nU
      } = (0, pU.P)(), [KU, TU] = (0, OU.useState)(jU.own.team), [wU, qU] = Tj(jU, jU.own.team), [uU, AU] = (0, OU.useState)({
        sun: null,
        moon: null
      }), lU = (UU, jU) => {
        AU((eU => ({
          ...eU,
          [UU]: jU
        })))
      }, JU = (0, OU.useRef)({
        sun: null,
        moon: null
      }), WU = ZU(jU);
      return null !== wU ? wU : (0, XU.jsxs)("div", {
        className: "PremiumCurrencyPurchase TeamRace TeamRaceLeaderboard",
        children: [(0, XU.jsxs)("div", {
          className: "TeamRaceHead",
          children: [(0, XU.jsx)("div", {
            className: "PremiumCurrencyPurchaseTitle SmallTextBold",
            children: nU("teamRace:leaderboard")
          }), null === jU.result && (0, XU.jsx)(YU, {
            race: jU
          })]
        }), (0, XU.jsx)(pj.b, {
          className: "TeamRaceTabs",
          ariaLabel: nU("teamRace:teamTabs"),
          value: KU,
          onChange: TU,
          options: jU.teams.map(((UU, jU) => {
            let {
              team: eU
            } = UU;
            return {
              value: eU,
              label: (0, XU.jsxs)(XU.Fragment, {
                children: [(0, XU.jsx)(BU, {
                  team: eU
                }), " ", nU("teamRace:share", {
                  share: WU[jU]
                })]
              })
            }
          }))
        }), (0, XU.jsx)("div", {
          className: "SeasonGifting TeamRaceLists",
          children: jU.teams.map(((UU, nU) => (0, XU.jsx)("div", {
            className: FU()("TeamRaceListSlot", {
              TeamRaceListShown: UU.team === KU
            }),
            children: (0, XU.jsx)(lj, {
              race: jU,
              teamState: UU,
              share: WU[nU],
              lists: eU,
              shown: UU.team === KU,
              openPrize: qU,
              openKey: uU[UU.team],
              setOpenKey: lU,
              scrollMemory: JU.current
            })
          }, UU.team)))
        })]
      })
    }
    var Wj = eU(7300),
      aj = eU(7307);

    function zj(UU) {
      (0, OU.useEffect)((() => {
        UU && TU.soundManager.play("exp_levelup", .6)
      }), [UU])
    }

    function fj(UU) {
      let jU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      KU.NotificationProvider.showCustomPopup({
        body: UU,
        middleScreenPopupClassName: FU()("PremiumCurrencyPurchasePopup TeamRacePopup", {
          TeamRacePopupWide: jU
        }),
        unlockPointerKey: "teamRace"
      })
    }

    function tj(UU, jU) {
      null !== UU.result ? ((0, Wj.d)("result", UU.raceId, jU), Hj(UU, UU.result, !0)) : (0, Wj.b)("intro", UU.raceId, jU) ? Dj(UU) : ((0, Wj.d)("intro", UU.raceId, jU), fj((jU => (0, XU.jsx)(Lj, {
        race: UU,
        close: jU
      }))))
    }

    function Hj(UU, jU) {
      let eU = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      fj((nU => (0, XU.jsx)(oj, {
        race: UU,
        result: jU,
        close: nU,
        sting: eU
      })))
    }

    function Dj(UU) {
      fj((jU => (0, XU.jsx)(Nj, {
        opened: UU,
        close: jU
      })))
    }

    function Rj(UU) {
      let {
        opened: jU
      } = UU;
      const eU = (0, aj.c)(!0, !0),
        nU = "loaded" === eU.status && eU.race.raceId === jU.raceId;
      return (0, XU.jsx)(Jj, {
        race: nU ? eU.race : jU,
        lists: nU ? "loaded" : "loading" === eU.status ? "loading" : "error"
      })
    }

    function Lj(UU) {
      let {
        race: jU,
        close: eU
      } = UU;
      const {
        t: nU,
        selectedLanguage: OU
      } = (0, pU.P)(), KU = jU.own.team, TU = oU(nU, KU), [wU, qU] = Tj(jU, KU);
      if (zj(!0), null !== wU) return wU;
      const uU = UU => (0, pU.h)(OU.code, "teamRace:dates", UU, {
        day: "numeric",
        month: "short"
      });
      return (0, XU.jsxs)("div", {
        className: "PremiumCurrencyPurchase TeamRace",
        children: [(0, XU.jsx)("div", {
          className: "TeamRaceKicker SmallTextBold",
          children: nU("teamRace:dates", {
            from: uU(jU.startsAtMs),
            to: uU(jU.endsAtMs)
          })
        }), (0, XU.jsxs)("div", {
          className: FU()("TeamRaceReveal", EU(KU)),
          children: [(0, XU.jsxs)("div", {
            className: "TeamRaceRevealEmblem",
            children: [(0, XU.jsx)(sU, {}), (0, XU.jsx)(NU.d, {
              team: KU,
              large: !0
            })]
          }), (0, XU.jsx)("div", {
            className: "PremiumCurrencyPurchaseTitle SmallTextBold TeamRaceOwnTeam",
            children: nU("teamRace:yourTeam", {
              team: TU
            })
          })]
        }), (0, XU.jsx)(rU, {
          race: jU
        }), (0, XU.jsx)("div", {
          className: "TeamRaceLine TeamRaceMostWins SmallTextBold",
          children: (0, XU.jsx)(PU, {
            labelKey: "teamRace:mostWins"
          })
        }), (0, XU.jsx)("div", {
          className: "TeamRaceLine",
          children: nU("teamRace:howItScores", {
            team: TU
          })
        }), (0, XU.jsx)(Uj, {
          race: jU,
          team: KU,
          openPrize: qU
        }), (0, XU.jsx)(AU.o, {
          className: "TeamRaceAction",
          onClick: () => {
            eU(), Dj(jU)
          },
          children: nU("teamRace:letsGo")
        })]
      })
    }

    function Sj(UU) {
      let {
        race: jU,
        close: eU,
        from: nU
      } = UU;
      const {
        t: FU
      } = (0, pU.P)();
      return (0, XU.jsxs)(AU.Z, {
        className: "TeamRaceLeaderboardLink",
        analyticsClick: {
          id: "team_race.leaderboard",
          value: nU
        },
        onClick: () => {
          eU(),
            function(UU) {
              fj((() => (0, XU.jsx)(Rj, {
                opened: UU
              })), !0)
            }(jU)
        },
        children: [(0, XU.jsx)(qU.c, {
          name: "ranking-star"
        }), " ", FU("teamRace:leaderboard")]
      })
    }

    function cj(UU) {
      let {
        race: jU,
        close: eU
      } = UU;
      const {
        t: nU
      } = (0, pU.P)(), {
        team: OU,
        superGems: KU,
        place: TU
      } = jU.own, wU = oU(nU, OU);
      return (0, XU.jsxs)("div", {
        className: FU()("TeamRaceYou SmallTextBold", EU(OU)),
        children: [(0, XU.jsxs)("span", {
          className: "TeamRaceYouScore",
          children: [(0, XU.jsx)(NU.d, {
            team: OU
          }), 0 === KU && nU("teamRace:yourTeam", {
            team: wU
          }), KU > 0 && (0, XU.jsxs)(XU.Fragment, {
            children: [(0, XU.jsx)(PU, {
              labelKey: "teamRace:yourScore",
              gems: KU
            }), null !== TU && (0, XU.jsx)("span", {
              className: "TeamRacePlace",
              children: nU("teamRace:placeOnTeam", {
                place: TU.toLocaleString(),
                team: wU
              })
            })]
          })]
        }), (0, XU.jsx)(Sj, {
          race: jU,
          close: eU,
          from: "panel"
        }), (0, XU.jsx)(wj, {
          race: jU
        })]
      })
    }

    function Nj(UU) {
      let {
        opened: jU,
        close: eU
      } = UU;
      const {
        t: nU
      } = (0, pU.P)(), FU = function(UU) {
        const jU = (0, aj.c)(!0);
        return "loaded" === jU.status && jU.race.raceId === UU.raceId ? jU.race : UU
      }(jU), [OU, KU] = Tj(FU, FU.own.team);
      return null !== OU ? OU : (0, XU.jsxs)("div", {
        className: "PremiumCurrencyPurchase TeamRace",
        children: [(0, XU.jsxs)("div", {
          className: "TeamRaceHead",
          children: [(0, XU.jsx)("div", {
            className: "PremiumCurrencyPurchaseTitle SmallTextBold",
            children: nU("teamRace:title")
          }), (0, XU.jsx)(YU, {
            race: FU
          })]
        }), (0, XU.jsx)(rU, {
          race: FU
        }), (0, XU.jsx)("div", {
          className: "TeamRaceLine TeamRaceMostWins SmallTextBold",
          children: (0, XU.jsx)(PU, {
            labelKey: "teamRace:mostWins"
          })
        }), (0, XU.jsx)(cj, {
          race: FU,
          close: eU
        }), (0, XU.jsx)(Uj, {
          race: FU,
          team: FU.own.team,
          openPrize: KU
        }), Date.now() < FU.endsAtMs && (0, XU.jsx)(AU.o, {
          className: "TeamRaceAction",
          analyticsClick: {
            id: "team_race.open_store"
          },
          onClick: () => {
            eU(), (0, uU.s)({
              mode: "self",
              source: "teamRace"
            })
          },
          children: nU("teamRace:openStore")
        }), (0, XU.jsx)(ej, {
          race: FU,
          close: eU
        })]
      })
    }

    function Xj(UU) {
      let {
        race: jU,
        result: eU,
        className: nU
      } = UU;
      const {
        t: OU
      } = (0, pU.P)(), {
        team: KU,
        superGems: TU,
        place: wU
      } = jU.own, qU = eU.winningTeam === KU && "top" !== eU.ownPrize && "skin" !== eU.ownPrize && null !== wU && wU <= jU.prizePlaces, uU = null !== wU && !qU;
      return (0, XU.jsxs)("span", {
        className: FU()("TeamRaceFinalScore", nU, EU(KU)),
        children: [(0, XU.jsx)(PU, {
          labelKey: "teamRace:yourScore",
          gems: TU
        }), uU && (0, XU.jsx)("span", {
          className: "TeamRacePlace",
          children: OU("teamRace:placeOnTeam", {
            place: wU.toLocaleString(),
            team: oU(OU, KU)
          })
        })]
      })
    }

    function oj(UU) {
      let {
        race: jU,
        result: eU,
        close: nU,
        sting: OU
      } = UU;
      const {
        t: KU
      } = (0, pU.P)(), {
        winningTeam: TU,
        ownPrize: uU,
        restPrizeTo: lU
      } = eU, {
        team: JU,
        superGems: WU
      } = jU.own, aU = TU === JU, zU = jU.prizes[JU], fU = oU(KU, JU), tU = MU(null !== uU && void 0 !== uU ? uU : "skin"), HU = xU(KU, zU, tU), DU = null === uU ? null : "rest" === uU ? zU.restPack : zU.topPack, RU = "rest" === uU && !0 === eU.ownHyperPiece, [LU, SU] = Tj(jU, JU);
      return zj(OU && null !== uU), null !== LU ? LU : (0, XU.jsxs)("div", {
        className: FU()("PremiumCurrencyPurchase TeamRace", {
          TeamRaceLost: !aU,
          TeamRaceWithHyperPiece: RU
        }),
        children: [(0, XU.jsxs)("div", {
          className: FU()("PremiumCurrencyPurchaseTitle SmallTextBold TeamRaceOwnTeam TeamRaceResultTitle", EU(TU)),
          children: [aU && (0, XU.jsxs)(XU.Fragment, {
            children: [(0, XU.jsx)(qU.c, {
              name: "trophy"
            }), " ", KU("teamRace:won", {
              team: fU
            })]
          }), !aU && (0, XU.jsxs)(XU.Fragment, {
            children: [(0, XU.jsx)(NU.d, {
              team: TU
            }), " ", KU("teamRace:otherTeamWon", {
              team: oU(KU, TU)
            })]
          })]
        }), null !== uU && (0, XU.jsxs)(kU, {
          prizes: zU,
          piece: tU,
          reveal: !0,
          name: HU,
          onOpen: () => {
            SU(tU)
          },
          children: [(0, XU.jsx)("div", {
            className: "TeamRaceHeroLabel SmallTextBold",
            children: KU("teamRace:youGot")
          }), (0, XU.jsx)("div", {
            className: "TeamRaceHeroName",
            children: HU
          }), "top" === uU && (0, XU.jsx)(bU, {
            team: JU
          }), WU > 0 && (0, XU.jsx)(Xj, {
            className: "TeamRaceHeroScore",
            race: jU,
            result: eU
          })]
        }), RU && (0, XU.jsx)(nj, {
          prizes: zU,
          openPrize: SU
        }), (0, XU.jsx)(rU, {
          race: jU
        }), aU && null === uU && (0, XU.jsx)("div", {
          className: "TeamRaceLine",
          children: KU("spentDuringRace" === lU ? "teamRace:notQualifiedScored" : "teamRace:notQualifiedOpened", {
            team: fU
          })
        }), !aU && (0, XU.jsx)("div", {
          className: "TeamRaceLine",
          children: KU("teamRace:lostThanks", {
            team: fU
          })
        }), !aU && WU > 0 && (0, XU.jsx)(Xj, {
          className: "TeamRaceLine",
          race: jU,
          result: eU
        }), !aU && (0, XU.jsx)("div", {
          className: "TeamRaceLine TeamRaceMuted",
          children: KU("teamRace:lostNoPrize")
        }), !aU && eU.ownBadge && (0, XU.jsxs)("div", {
          className: "TeamRaceLine TeamRaceLostBadge",
          children: [(0, XU.jsx)(bU, {
            team: JU
          }), KU("teamRace:lostBadge", {
            team: fU,
            places: jU.topPlaces
          })]
        }), (0, XU.jsxs)("div", {
          className: "TeamRaceActions",
          children: [(0, XU.jsx)(Sj, {
            race: jU,
            close: nU,
            from: "result"
          }), (0, XU.jsx)(AU.o, {
            className: "TeamRaceAction",
            analyticsClick: null !== DU ? {
              id: "team_race.wear_it",
              value: null !== uU && void 0 !== uU ? uU : void 0
            } : void 0,
            onClick: () => {
              nU(), null !== DU && (0, wU.c)("packGranted")
            },
            children: KU(null !== DU ? "teamRace:wearIt" : "general:ok")
          })]
        })]
      })
    }
  },
  38943: (UU, jU, eU) => {
    eU.d(jU, {
      b: () => FU
    });
    var nU = eU(3454);

    function FU(UU) {
      return UU === (0, nU.h)().WG ? (0, nU.h)().rG : UU
    }
  },
  38931: (UU, jU, eU) => {
    eU.r(jU), eU.d(jU, {
      soundManager: () => XU,
      soundVolumes: () => SU
    });
    var nU = eU(13544),
      FU = eU(938),
      OU = eU(8051),
      pU = eU(13538),
      KU = eU(38939),
      TU = eU(38993),
      wU = eU(38943),
      qU = eU(486),
      uU = eU.n(qU),
      AU = eU(3454),
      lU = eU(38984),
      JU = eU(22),
      WU = eU(15),
      aU = eU(38947),
      zU = eU(38949),
      fU = eU(38957),
      tU = eU(38959),
      HU = eU(38969),
      DU = eU(38974),
      RU = eU(38980);
    const LU = new Set(["note"]),
      SU = {
        gunHeadshot: .96,
        bulletShellBounce: .18,
        firstPersonReload: .24,
        thirdPersonReload: .08,
        gunShot: .4
      };
    const cU = {
      stop: () => cU,
      fade: () => cU,
      rate: () => cU,
      stopsAtOnce: () => !1,
      isAlive: () => !1,
      getDurationMs: () => 0,
      getVolume: () => 0,
      getRelativeVolume: () => 0,
      setRelativeVolume: () => cU,
      setPannerAttr: () => cU,
      setPosition: () => cU,
      setMuffle: () => cU
    };
    class NU {
      constructor(UU, jU) {
        this._howl = void 0, this._volumeMultiplier = void 0, this._loadFailed = !1, this._unloaded = !1, this._volumeMultiplier = new TU.e, this._volumeMultiplier.setMultiplierType("globalVolume", jU), this._howl = (0, KU.countDecodesAs)(new OU.Howl({
          src: [...(0, nU.r)(UU).src],
          pool: 15
        }), "sound"), this._howl.once("loaderror", (() => {
          this._loadFailed = !0
        }))
      }
      play() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const jU = this._howl.play(pU.b);
        UU && this._howl.loop(!0, jU);
        let eU = 1;
        (0, pU.c)(this._howl, this._volumeMultiplier.getTotalMultipliedVal(), jU);
        const nU = {
          stop: () => {
            var UU;
            return null === (UU = this.liveHowl()) || void 0 === UU || UU.stop(jU), nU
          },
          fade: (UU, eU, FU) => {
            var OU;
            return null === (OU = this.liveHowl()) || void 0 === OU || OU.fade(UU, eU, FU, jU), nU
          },
          rate: UU => {
            var eU;
            return null === (eU = this.liveHowl()) || void 0 === eU || eU.rate(UU, jU), nU
          },
          stopsAtOnce: () => this._howl.playing(jU) && !this._howl._playLock,
          isAlive: () => {
            const UU = this._howl._soundById(jU);
            return !this._loadFailed && !!UU && !UU._ended
          },
          getDurationMs: () => this._howl._soundById(jU) ? 1e3 * this._howl.duration(jU) / this._howl.rate(jU) : 0,
          getVolume: () => eU * this._volumeMultiplier.getTotalMultipliedVal(),
          getRelativeVolume: () => eU,
          setRelativeVolume: UU => {
            if (UU > 1) throw new Error("Volume should be <= 1");
            eU = WU.e.get("soundOnFromAd") ? UU : 0;
            const FU = this.liveHowl();
            return FU && (0, pU.c)(FU, Math.min(1, eU * this._volumeMultiplier.getTotalMultipliedVal()), jU), nU
          },
          setPannerAttr: UU => {
            let {
              coneInnerAngle: eU,
              coneOuterAngle: FU = 360,
              coneOuterGain: OU,
              distanceModel: pU,
              maxDistance: KU,
              panningModel: TU,
              refDistance: wU,
              rolloffFactor: qU
            } = UU;
            return this._setPannerAttr({
              id: jU,
              coneInnerAngle: eU,
              coneOuterAngle: FU,
              coneOuterGain: OU,
              distanceModel: pU,
              maxDistance: KU,
              panningModel: TU,
              refDistance: wU,
              rolloffFactor: qU
            }), nU
          },
          setPosition: UU => {
            var eU;
            return null === (eU = this.liveHowl()) || void 0 === eU || eU.pos(UU[2], UU[1], UU[0], jU), nU
          },
          setMuffle: UU => {
            const eU = this.liveHowl();
            return eU && (0, RU.c)(eU, jU, UU), nU
          }
        };
        return nU
      }
      liveHowl() {
        return this._unloaded ? null : this._howl
      }
      loaded() {
        return "loaded" === this._howl.state()
      }
      unloadOnceIdle() {
        (0, pU.f)(this._howl, (() => {
          this._unloaded = !0
        }))
      }
      setGlobalVolume(UU) {
        this._volumeMultiplier.setMultiplierType("globalVolume", UU), this._howl.volume(UU)
      }
      _setPannerAttr(UU) {
        let {
          id: jU,
          coneInnerAngle: eU = 360,
          coneOuterAngle: nU = 360,
          coneOuterGain: FU = 0,
          distanceModel: OU = "inverse",
          maxDistance: pU = 1e3,
          panningModel: KU = "HRTF",
          refDistance: TU = lU.e,
          rolloffFactor: wU = 1
        } = UU;
        const qU = this.liveHowl();
        if (null === qU) return;
        qU.pannerAttr({
          coneOuterAngle: nU
        }, jU);
        const uU = {
          coneInnerAngle: eU,
          coneOuterAngle: nU,
          coneOuterGain: FU,
          distanceModel: OU,
          maxDistance: pU,
          panningModel: KU,
          refDistance: TU,
          rolloffFactor: wU
        };
        qU.pannerAttr(uU, jU)
      }
    }
    const XU = new class {
      constructor() {
        this.stereoSounds = {}, this.spatialSounds = {}, this.spatialVoices = new aU.d, this.idlePreloads = new Set, this.idlePreloadGeneration = 0, JU.m.subscribe("appManagerUpdated|soundVolume", (UU => {
          const jU = Object.values(this.stereoSounds).concat(Object.values(this.spatialSounds));
          for (const eU of jU) eU.setGlobalVolume(UU)
        }))
      }
      play(UU, jU) {
        var eU;
        let OU, pU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null === (eU = (0, AU.h)()) || void 0 === eU ? void 0 : eU.rG,
          KU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : lU.d,
          TU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : lU.e,
          qU = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
        var JU;
        (0, AU.h)() ? OU = !!Array.isArray(pU) || (0, wU.b)(pU) !== (null === (JU = (0, AU.h)()) || void 0 === JU ? void 0 : JU.rG): OU = !1;
        const WU = (0, nU.j)(UU),
          zU = this.loadSound(OU ? this.spatialSounds : this.stereoSounds, UU);
        if (!OU) {
          const UU = zU.play(qU);
          return UU.setRelativeVolume(jU), UU
        }
        const fU = (0, AU.h)(),
          tU = Array.isArray(pU) ? pU : fU.OE.jR(pU),
          HU = fU.OE.jR(fU.rG);
        if (!tU || uU().sqrDist(tU, HU) > KU * KU) return cU;
        let RU;
        if (!qU) {
          if (!this.spatialVoices.admit({
              group: LU.has(WU) ? null : (0, aU.h)(UU),
              loudness: (0, aU.f)(jU, uU().Xq(tU, HU), TU),
              startMs: performance.now(),
              getDurationMs: () => {
                var UU, jU;
                return null !== (UU = null === (jU = RU) || void 0 === jU ? void 0 : jU.getDurationMs()) && void 0 !== UU ? UU : 0
              },
              isAlive: () => {
                var UU, jU;
                return null !== (UU = null === (jU = RU) || void 0 === jU ? void 0 : jU.isAlive()) && void 0 !== UU && UU
              },
              canStop: () => {
                var UU, jU;
                return null !== (UU = null === (jU = RU) || void 0 === jU ? void 0 : jU.stopsAtOnce()) && void 0 !== UU && UU
              },
              stop: () => {
                var UU;
                null === (UU = RU) || void 0 === UU || UU.stop()
              }
            })) return cU
        }
        return RU = zU.play(qU), RU.setRelativeVolume(jU), RU.setPannerAttr({
          refDistance: TU
        }), RU.setPosition([tU[0], tU[1] + FU.g.Tl * FU.g.playerEyeToHeightRatio, tU[2]]), !qU && (0, DU.m)() && (0, DU.i)(WU, UU, tU[0] - HU[0], tU[2] - HU[2]), RU
      }
      preload(UU) {
        const jU = (0, nU.m)(UU) ? [UU] : (0, nU.t)(UU);
        if (0 === jU.length) throw new Error(`Invalid sound name ${UU} (no sound has it or starts with it)`);
        for (const eU of jU) this.loadSound(this.stereoSounds, eU)
      }
      preloadAtIdle(UU) {
        let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : tU.e;
        const eU = UU.filter((UU => !this.idlePreloads.has(UU)));
        for (const FU of eU) this.idlePreloads.add(FU);
        const nU = this.idlePreloadGeneration;
        (0, fU.b)(eU, {
          ...jU,
          ZU: () => nU !== this.idlePreloadGeneration,
          fetchFile: UU => {
            this.idlePreloads.delete(UU);
            try {
              return this.preload(UU), Promise.resolve()
            } catch (jU) {
              return Promise.reject(jU)
            }
          }
        })
      }
      loadSound(UU, jU) {
        const eU = UU[jU];
        if (eU) return eU;
        const FU = this.makeSound(UU, jU);
        for (const pU of null !== (OU = (0, nU.q)(jU)) && void 0 !== OU ? OU : []) {
          var OU;
          UU[pU] || this.makeSound(UU, pU)
        }
        return FU
      }
      makeSound(UU, jU) {
        (0, tU.i)(jU);
        const eU = new NU(jU, WU.e.get("soundVolume"));
        return UU[jU] = eU, eU
      }
      freeSoundsAfterGame() {
        (0, HU.d)(), this.idlePreloadGeneration++, this.idlePreloads.clear(), this.freeSounds()
      }
      freeSounds() {
        for (const UU of [this.stereoSounds, this.spatialSounds])
          for (const [jU, eU] of Object.entries(UU)) !zU.d.has((0, nU.j)(jU)) && eU.loaded() && (eU.unloadOnceIdle(), delete UU[jU])
      }
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);