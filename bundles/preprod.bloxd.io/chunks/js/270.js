export const id = 270;
export const ids = [268, 270];
export const modules = {
  41756: (DD, JD, FD) => {
    FD.r(JD), FD.d(JD, {
      openTeamRace: () => LJ,
      showTeamRaceResult: () => SJ
    });
    FD(4503), FD(38993), FD(39001);
    var kD = FD(1319),
      sD = FD.n(kD),
      UD = FD(66),
      xD = FD(1447),
      dD = FD(1748),
      uD = FD(38034),
      pD = FD(4054),
      zD = FD(1788),
      jD = FD(2342),
      tD = FD(1862),
      eD = (FD(5007), FD(2227)),
      yD = FD(3881),
      hD = FD(4664),
      rD = FD(2983),
      GD = FD(1984),
      BD = FD(4801),
      LD = FD(4915),
      SD = FD(2449),
      fD = FD(3940),
      nD = FD(38955),
      qD = FD(2349),
      ID = FD(4467),
      cD = FD(1884),
      CD = FD(6877),
      ZD = FD(1349);

    function VD(DD, JD) {
      return DD(`teamRace:team_${JD}`)
    }

    function bD(DD) {
      return `TeamRaceTeam-${DD}`
    }

    function TD(DD) {
      let {
        team: JD
      } = DD;
      const {
        t: FD
      } = (0, xD.I)();
      return (0, ZD.jsxs)("span", {
        className: sD()("TeamRaceTeamName", bD(JD)),
        children: [(0, ZD.jsx)(CD.b, {
          team: JD
        }), " ", VD(FD, JD)]
      })
    }

    function iD(DD) {
      const [JD, FD] = DD.teams, kD = JD.superGems + FD.superGems;
      if (kD <= 0 || JD.superGems === FD.superGems) return [50, 50];
      const sD = JD.superGems > FD.superGems,
        [UD, xD] = sD ? [JD.superGems, FD.superGems] : [FD.superGems, JD.superGems],
        dD = xD > 0 ? Math.min(Math.ceil(100 * UD / kD), 99) : 100;
      return sD ? [dD, 100 - dD] : [100 - dD, dD]
    }

    function mD(DD) {
      let {
        race: JD
      } = DD;
      const {
        t: FD
      } = (0, xD.I)(), [kD, dD] = JD.teams, uD = iD(JD), pD = uD[0], [zD, jD] = (0, UD.useState)(50);
      return (0, UD.useEffect)((() => {
        const DD = requestAnimationFrame((() => {
          jD(pD)
        }));
        return () => {
          cancelAnimationFrame(DD)
        }
      }), [pD]), (0, ZD.jsxs)("div", {
        className: "TeamRaceVersus",
        children: [(0, ZD.jsx)("div", {
          className: "TeamRaceVersusTeams",
          children: JD.teams.map(((DD, kD) => {
            let {
              team: xD
            } = DD;
            return (0, ZD.jsxs)(UD.Fragment, {
              children: [1 === kD && (0, ZD.jsx)("div", {
                className: "TeamRaceVs",
                children: FD("teamRace:vs")
              }), (0, ZD.jsxs)("div", {
                className: sD()("TeamRaceCrest", bD(xD), {
                  TeamRaceCrestOwn: xD === JD.own.team
                }),
                children: [(0, ZD.jsx)("div", {
                  className: "TeamRaceCrestEmblem",
                  children: (0, ZD.jsx)(CD.b, {
                    team: xD,
                    large: !0
                  })
                }), (0, ZD.jsxs)("div", {
                  className: "TeamRaceCrestText",
                  children: [(0, ZD.jsx)("span", {
                    className: "TeamRaceTeamName",
                    children: VD(FD, xD)
                  }), (0, ZD.jsx)("span", {
                    className: "TeamRaceShare",
                    children: FD("teamRace:share", {
                      share: uD[kD]
                    })
                  })]
                })]
              })]
            }, xD)
          }))
        }), (0, ZD.jsxs)("div", {
          className: sD()("TeamRaceTugBar", bD(dD.team)),
          role: "img",
          "aria-label": FD("teamRace:sharesA11y", {
            first: VD(FD, kD.team),
            firstShare: uD[0],
            second: VD(FD, dD.team),
            secondShare: uD[1]
          }),
          children: [(0, ZD.jsx)("div", {
            className: sD()("TeamRaceTugFill", bD(kD.team)),
            style: {
              transform: `scaleX(${zD/100})`
            }
          }), (0, ZD.jsx)("div", {
            className: "TeamRaceTugEdge",
            style: {
              transform: `translateX(${zD}%)`
            }
          })]
        })]
      })
    }

    function KD(DD) {
      let {
        race: JD
      } = DD;
      const {
        t: FD,
        selectedLanguage: kD
      } = (0, xD.I)();
      if (Date.now() >= JD.endsAtMs) {
        const DD = (0, xD.i)(kD.code, "teamRace:raceOver", JD.fixAtMs, {
          day: "numeric",
          month: "short"
        });
        return (0, ZD.jsx)("span", {
          className: "TeamRaceOver SmallTextBold",
          children: FD("teamRace:raceOver", {
            date: DD
          })
        })
      }
      return (0, ZD.jsxs)("span", {
        className: "TeamRaceClock",
        children: [(0, ZD.jsx)(zD.e, {
          name: "hourglass"
        }), (0, ZD.jsx)(ID.e, {
          toTime: JD.endsAtMs,
          short: !0
        })]
      })
    }
    const ED = "nova",
      YD = "hands_0";

    function MD(DD) {
      var JD;
      return null !== (JD = DD.hyperPack) && void 0 !== JD ? JD : null
    }

    function ND(DD, JD) {
      return "gloves" === JD ? {
        pack: MD(DD),
        cut: !1
      } : "boots" === JD && null !== DD.restPack ? {
        pack: DD.restPack,
        cut: !1
      } : {
        pack: DD.topPack,
        cut: "boots" === JD
      }
    }

    function aD(DD, JD) {
      return null === ND(DD, JD).pack
    }

    function RD(DD, JD) {
      var FD, kD;
      if ("gloves" === JD) {
        var sD, UD;
        const JD = MD(DD);
        return null !== (sD = null === JD ? null : null === (UD = (0, LD.i)(JD)) || void 0 === UD ? void 0 : UD.cosmetics) && void 0 !== sD ? sD : {
          hands: YD
        }
      }
      const {
        pack: xD,
        cut: dD
      } = ND(DD, JD), uD = null !== (FD = null === xD ? null : null === (kD = (0, LD.i)(xD)) || void 0 === kD ? void 0 : kD.cosmetics) && void 0 !== FD ? FD : GD.d[ED].cosmetics;
      return dD ? {
        shoes: uD.shoes
      } : uD
    }

    function HD(DD) {
      var JD;
      let {
        prizes: FD,
        piece: kD,
        className: UD,
        onOpen: dD
      } = DD;
      const {
        t: uD
      } = (0, xD.I)(), {
        pack: pD,
        cut: jD
      } = ND(FD, kD), tD = "gloves" === kD ? function(DD) {
        var JD, FD;
        const kD = MD(DD);
        return null !== (JD = null !== (FD = null === kD ? null : (0, BD.e)(kD)) && void 0 !== FD ? FD : (0, BD.g)("hands", YD)) && void 0 !== JD ? JD : (0, qD.l)(ED)
      }(FD) : null !== (JD = null === pD ? null : (0, BD.e)(pD)) && void 0 !== JD ? JD : (0, qD.l)(ED), eD = sD()("TeamRaceArt", UD, {
        TeamRaceArtFeet: jD
      }), yD = (0, ZD.jsx)("img", {
        src: tD,
        alt: "",
        draggable: !1
      });
      return void 0 === dD ? (0, ZD.jsx)("div", {
        className: eD,
        children: yD
      }) : (0, ZD.jsxs)("button", {
        type: "button",
        className: sD()(eD, "TeamRaceArtButton"),
        "aria-label": uD("teamRace:seePrize"),
        onClick: dD,
        children: [yD, (0, ZD.jsx)(zD.e, {
          className: "TeamRaceArtZoom",
          name: "magnifying-glass-plus"
        })]
      })
    }

    function oD(DD, JD) {
      const {
        topPack: FD,
        restPack: kD
      } = DD, sD = MD(DD);
      return (0, UD.useMemo)((() => ({
        cosmetics: RD({
          topPack: FD,
          restPack: kD,
          hyperPack: sD
        }, JD),
        emote: null
      })), [FD, kD, sD, JD])
    }

    function gD(DD) {
      let {
        prizes: JD,
        piece: FD,
        name: kD
      } = DD;
      const sD = oD(JD, FD);
      return (0, ZD.jsx)("div", {
        className: "TeamRaceArt TeamRaceHeroArt TeamRaceHeroWorn",
        role: "img",
        "aria-label": kD,
        children: (0, ZD.jsx)(nD.e, {
          outfit: sD,
          fallback: (0, ZD.jsx)(HD, {
            prizes: JD,
            piece: FD,
            className: "TeamRaceHeroWornFallback"
          })
        })
      })
    }

    function vD(DD, JD) {
      return "gloves" === JD || "boots" === JD && (null !== DD.restPack || null === DD.topPack)
    }

    function PD(DD) {
      let {
        prizes: JD,
        piece: FD,
        reveal: kD = !1,
        onOpen: dD,
        name: uD = "",
        children: pD
      } = DD;
      const {
        t: zD
      } = (0, xD.I)(), jD = (0, UD.useRef)(null);
      return (0, cD.b)(jD), (0, ZD.jsxs)("div", {
        className: sD()("TeamRaceHero", {
          TeamRaceHeroReveal: kD
        }),
        children: [(0, ZD.jsx)("div", {
          ref: jD,
          className: "TeamRaceRays",
          "aria-hidden": !0
        }), kD && (0, ZD.jsx)(lD, {}), kD && vD(JD, FD) ? (0, ZD.jsx)(gD, {
          prizes: JD,
          piece: FD,
          name: uD
        }) : (0, ZD.jsx)(HD, {
          prizes: JD,
          piece: FD,
          className: "TeamRaceHeroArt",
          onOpen: dD
        }), aD(JD, FD) && (0, ZD.jsx)("div", {
          className: "TeamRaceArtComing SmallTextBold",
          children: zD("teamRace:artComingSoon")
        }), pD]
      })
    }

    function lD() {
      return (0, ZD.jsx)("div", {
        className: "TeamRaceBurst",
        "aria-hidden": !0,
        children: Array.from({
          length: 8
        }, ((DD, JD) => (0, ZD.jsx)("span", {
          style: {
            transform: `rotate(${45*JD}deg)`
          }
        }, JD)))
      })
    }

    function OD(DD) {
      let {
        team: JD
      } = DD;
      const {
        t: FD
      } = (0, xD.I)();
      return (0, ZD.jsxs)("span", {
        className: sD()("TeamRaceBadge", bD(JD)),
        children: [(0, ZD.jsx)(zD.e, {
          name: "award"
        }), FD("teamRace:profileBadge")]
      })
    }

    function QD(DD) {
      return "rest" === DD ? "boots" : "skin"
    }

    function XD(DD, JD, FD) {
      return "gloves" === FD ? function(DD, JD) {
        return null === JD ? DD("teamRace:skinGloves") : (0, fD.j)(JD)
      }(DD, MD(JD)) : "boots" === FD ? function(DD, JD) {
        return null === JD ? DD("teamRace:skinBoots") : (0, fD.j)(JD)
      }(DD, JD.restPack) : function(DD, JD) {
        return null === JD ? DD("teamRace:fullSkin") : (0, fD.j)(JD)
      }(DD, JD.topPack)
    }
    const wD = "\0";

    function WD(DD) {
      let {
        labelKey: JD,
        gems: FD,
        options: kD
      } = DD;
      const {
        t: sD
      } = (0, xD.I)(), [UD, dD = ""] = sD(JD, {
        ...kD,
        gems: wD
      }).split(wD).map((DD => DD.replace(/^ | $/g, "\xa0")));
      return (0, ZD.jsxs)(ZD.Fragment, {
        children: [UD, void 0 === FD ? (0, ZD.jsx)(SD.f, {}) : (0, ZD.jsx)(SD.d, {
          amount: FD
        }), dD]
      })
    }

    function AD(DD, JD) {
      return null !== JD && JD <= DD.topPlaces ? "top" : null !== JD && JD <= DD.prizePlaces ? "skin" : "rest"
    }

    function DJ(DD) {
      let {
        race: JD,
        team: FD,
        openPrize: kD
      } = DD;
      const {
        t: sD
      } = (0, xD.I)(), UD = JD.prizes[FD], dD = VD(sD, FD), uD = null === JD.result && JD.own.team === FD && JD.own.superGems > 0 ? QD(AD(JD, JD.own.place)) : null, pD = [{
        piece: "skin",
        title: sD("teamRace:topPlayers", {
          places: JD.prizePlaces,
          team: dD
        })
      }, {
        piece: "boots",
        title: sD("teamRace:everyoneElse")
      }];
      return (0, ZD.jsxs)("div", {
        className: "TeamRacePrizeShow",
        children: [(0, ZD.jsx)(PD, {
          prizes: UD,
          piece: "skin",
          onOpen: () => {
            kD("skin")
          },
          children: (0, ZD.jsxs)("div", {
            className: "TeamRaceHeroLabel SmallTextBold",
            children: [(0, ZD.jsx)(CD.b, {
              team: FD
            }), " ", sD("teamRace:ifTeamWins", {
              team: dD
            })]
          })
        }), (0, ZD.jsx)("div", {
          className: "TeamRaceTiers",
          children: pD.map((DD => {
            let {
              piece: JD,
              title: FD
            } = DD;
            return (0, ZD.jsx)(JJ, {
              prizes: UD,
              piece: JD,
              title: FD,
              own: uD === JD,
              onOpen: kD
            }, JD)
          }))
        })]
      })
    }

    function JJ(DD) {
      let {
        prizes: JD,
        piece: FD,
        title: kD,
        own: UD = !1,
        className: dD,
        onOpen: uD
      } = DD;
      const {
        t: pD
      } = (0, xD.I)(), jD = XD(pD, JD, FD);
      return (0, ZD.jsxs)("button", {
        type: "button",
        className: sD()("TeamRaceTier", `TeamRaceTier-${FD}`, dD, {
          TeamRaceTierOwn: UD
        }),
        "aria-label": `${kD}: ${jD}. ${pD("teamRace:seePrize")}`,
        onClick: () => {
          uD(FD)
        },
        children: [(0, ZD.jsx)(HD, {
          prizes: JD,
          piece: FD
        }), (0, ZD.jsxs)("div", {
          className: "TeamRaceTierText",
          children: [(0, ZD.jsx)("span", {
            className: "TeamRaceTierRank SmallTextBold",
            children: kD
          }), (0, ZD.jsx)("span", {
            className: "TeamRaceTierPrize",
            children: jD
          })]
        }), (0, ZD.jsx)(zD.e, {
          className: "TeamRaceTierZoom",
          name: "magnifying-glass-plus"
        }), UD && (0, ZD.jsx)("span", {
          className: "TeamRaceTierYou SmallTextBold",
          children: pD("teamRace:you")
        })]
      })
    }

    function FJ(DD) {
      var JD;
      let {
        race: FD,
        close: kD
      } = DD;
      (0, eD.usePurchasesAllowed)(), (0, hD.k)();
      const sD = null !== (JD = FD.hyperBonus) && void 0 !== JD ? JD : null;
      return null === sD || Date.now() >= FD.endsAtMs ? null : sD.subscribed ? (0, ZD.jsx)("div", {
        className: "TeamRaceHyperLine",
        children: (0, ZD.jsx)(WD, {
          labelKey: "teamRace:hyperYours",
          gems: sD.dailySuperGems
        })
      }) : (0, yD.o)() && (0, eD.subscriptionsSold)() ? (0, ZD.jsx)(rD.c, {
        className: "HyperRankOneOff TeamRaceHyperLine",
        analyticsClick: {
          id: "team_race.hyper_rank_subscribe"
        },
        onClick: () => {
          kD(), (0, yD.x)(void 0, "teamRaceHyperRank")
        },
        children: (0, ZD.jsx)(WD, {
          labelKey: "teamRace:hyperAdds",
          gems: sD.dailySuperGems
        })
      }) : null
    }

    function kJ(DD) {
      let {
        prizes: JD,
        openPrize: FD
      } = DD;
      const {
        t: kD
      } = (0, xD.I)();
      return (0, ZD.jsx)(JJ, {
        prizes: JD,
        piece: "gloves",
        title: kD("teamRace:hyperPiece"),
        className: "TeamRaceHyperPiece",
        onOpen: FD
      })
    }
    var sJ = FD(1875),
      UJ = FD(4724),
      xJ = FD(4850);

    function dJ(DD) {
      let {
        race: JD,
        team: FD,
        piece: kD,
        back: UD
      } = DD;
      const {
        t: dD
      } = (0, xD.I)(), uD = JD.prizes[FD], pD = VD(dD, FD), jD = oD(uD, kD);
      return (0, ZD.jsxs)("div", {
        className: "PremiumCurrencyPurchase TeamRace TeamRacePrizeDetail",
        children: [(0, ZD.jsx)("div", {
          className: "PremiumCurrencyPurchaseTitle SmallTextBold",
          children: XD(dD, uD, kD)
        }), (0, ZD.jsxs)("div", {
          className: "TeamRacePrizeDetailStage",
          children: [(0, ZD.jsx)(nD.e, {
            outfit: jD
          }), aD(uD, kD) && (0, ZD.jsx)("div", {
            className: "TeamRaceArtComing SmallTextBold",
            children: dD("teamRace:artComingSoon")
          })]
        }), null === JD.result && (0, ZD.jsxs)("div", {
          className: "TeamRacePrizeDetailWho SmallTextBold",
          children: ["boots" === kD && dD("teamRace:bootsGoTo", {
            team: pD
          }), "skin" === kD && dD("teamRace:skinGoesTo", {
            team: pD,
            places: JD.prizePlaces
          }), "skin" === kD && (0, ZD.jsxs)("span", {
            className: sD()("TeamRacePrizeDetailBadge", bD(FD)),
            children: [(0, ZD.jsx)(zD.e, {
              className: "TeamRacePrizeDetailBadgeIcon",
              name: "award"
            }), (0, ZD.jsxs)("span", {
              className: "TeamRacePrizeDetailBadgeText",
              children: [(0, ZD.jsx)("span", {
                className: "TeamRacePrizeDetailBadgeName",
                children: dD("teamRace:profileBadge")
              }), dD("teamRace:badgeGoesTo", {
                team: pD,
                places: JD.topPlaces
              })]
            })]
          })]
        }), (0, ZD.jsx)(tD.X, {
          className: "TeamRaceAction",
          onClick: UD,
          children: dD("teamRace:back")
        })]
      })
    }

    function uJ(DD, JD) {
      const [FD, kD] = (0, UD.useState)(null);
      return [null === FD ? null : (0, ZD.jsx)(dJ, {
        race: DD,
        team: FD.team,
        piece: FD.piece,
        back: () => {
          kD(null)
        }
      }), function(DD) {
        kD({
          team: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : JD,
          piece: DD
        })
      }]
    }

    function pJ(DD) {
      let {
        race: JD
      } = DD;
      const {
        t: FD
      } = (0, xD.I)(), {
        team: kD,
        place: sD,
        prizeCutoff: UD,
        superGems: dD
      } = JD.own, uD = VD(FD, kD);
      if (null !== JD.result) return null;
      if (dD > 0 && "rest" !== AD(JD, sD) || null === UD) return null;
      const pD = Math.max(UD - dD + 1, 1);
      return (0, ZD.jsx)("span", {
        className: "TeamRaceStanding",
        children: (0, ZD.jsx)(WD, {
          labelKey: "teamRace:gemsToTopPlayers",
          gems: pD,
          options: {
            team: uD,
            places: JD.prizePlaces
          }
        })
      })
    }
    const zJ = -1,
      jJ = ["gold", "silver", "bronze"];

    function tJ(DD) {
      let {
        race: JD,
        team: FD,
        row: kD,
        rowKey: UD,
        open: dD,
        toggle: uD,
        openPrize: pD,
        rowRef: jD
      } = DD;
      const {
        t: tD
      } = (0, xD.I)(), {
        place: eD,
        superGems: yD,
        isOwn: hD,
        player: rD
      } = kD, GD = AD(JD, eD), BD = null !== eD && eD <= jJ.length ? jJ[eD - 1] : null, LD = null === JD.result, fD = QD(GD), nD = JD.prizes[FD], qD = VD(tD, FD), ID = sD()("SeasonGiftingRow", {
        SeasonGiftingRowOwn: hD,
        SeasonGiftingOwnRow: null === rD
      }), cD = (0, ZD.jsxs)(ZD.Fragment, {
        children: [(0, ZD.jsx)("span", {
          className: sD()("SeasonGiftingRank", {
            TeamRaceMedal: null !== BD
          }, null !== BD && `TeamRaceMedal-${BD}`),
          children: null === eD ? "-" : eD.toLocaleString()
        }), null === rD ? (0, ZD.jsx)("span", {
          className: "SeasonGiftingPlayer",
          children: tD("teamRace:you")
        }) : (0, ZD.jsx)("div", {
          className: "SeasonGiftingPlayer",
          children: (0, ZD.jsx)(UJ.d, {
            playerSocialPreview: {
              ...rD,
              location: {
                status: "offline"
              }
            },
            showLocation: !1,
            opensProfileCard: !LD
          })
        }), (0, ZD.jsx)(SD.d, {
          className: "SeasonGiftingRowGems SmallTextBold",
          amount: yD
        })]
      });
      return (0, ZD.jsxs)("li", {
        ref: jD,
        className: sD()("TeamRaceRow", {
          TeamRaceRowOpen: dD,
          TeamRaceRowBadgePlace: "top" === GD,
          TeamRaceRowLastBadgePlace: eD === JD.topPlaces
        }),
        children: [LD ? (0, ZD.jsx)("button", {
          type: "button",
          className: sD()(ID, "TeamRaceRowButton"),
          "aria-expanded": dD,
          onClick: () => {
            uD(UD)
          },
          children: cD
        }) : (0, ZD.jsx)("div", {
          className: ID,
          children: cD
        }), LD && dD && (0, ZD.jsxs)("div", {
          className: "TeamRaceRowPrize",
          children: [(0, ZD.jsx)(HD, {
            prizes: nD,
            piece: fD,
            onOpen: () => {
              pD(fD, FD)
            }
          }), (0, ZD.jsxs)("div", {
            className: "TeamRaceRowPrizeText",
            children: [(0, ZD.jsx)("span", {
              className: "TeamRaceRowPrizeName SmallTextBold",
              children: XD(tD, nD, fD)
            }), "top" === GD && (0, ZD.jsxs)("span", {
              className: "TeamRaceRowPrizeBadge SmallTextBold",
              children: [(0, ZD.jsx)(zD.e, {
                name: "award"
              }), " ", tD("teamRace:profileBadge")]
            }), (0, ZD.jsx)("span", {
              className: "TeamRaceRowPrizeWho",
              children: "rest" === GD ? tD("teamRace:bootsGoTo", {
                team: qD
              }) : tD("teamRace:skinGoesTo", {
                team: qD,
                places: "top" === GD ? JD.topPlaces : JD.prizePlaces
              })
            }), "top" === GD && (0, ZD.jsx)("span", {
              className: "TeamRaceRowPrizeWho",
              children: tD("teamRace:badgeEitherWay", {
                team: qD,
                places: JD.topPlaces
              })
            })]
          })]
        })]
      })
    }

    function eJ(DD) {
      let {
        race: JD,
        teamState: FD,
        share: kD,
        lists: dD,
        shown: uD,
        openPrize: pD,
        openKey: zD,
        setOpenKey: jD,
        scrollMemory: tD
      } = DD;
      const {
        t: eD
      } = (0, xD.I)(), {
        team: yD,
        top: hD
      } = FD, rD = DD => {
        jD(yD, zD === DD ? null : DD)
      }, GD = "loaded" === dD, BD = GD && hD.some((DD => DD.isOwn)), LD = GD && JD.own.team === yD && !BD && JD.own.superGems > 0, SD = (0, UD.useRef)(null), fD = (0, UD.useRef)(null), nD = (0, UD.useRef)(!1);
      return (0, UD.useEffect)((() => {
        const DD = SD.current,
          JD = fD.current;
        if (nD.current || null === DD || 0 === DD.clientHeight) return;
        const FD = tD[yD];
        null !== FD ? (DD.scrollTop = FD, nD.current = !0) : null !== JD && (DD.scrollTop = JD.offsetTop - DD.offsetTop - DD.clientHeight / 2, nD.current = !0)
      }), [BD, uD, GD, tD, yD]), (0, ZD.jsxs)("section", {
        className: sD()("SeasonGiftingCard SeasonGiftingLeaderboard TeamRaceList", bD(yD)),
        children: [(0, ZD.jsxs)("h2", {
          className: "SeasonGiftingCardTitle",
          children: [(0, ZD.jsx)(TD, {
            team: yD
          }), (0, ZD.jsx)("span", {
            className: "TeamRaceListShare",
            children: eD("teamRace:share", {
              share: kD
            })
          })]
        }), !GD && (0, ZD.jsx)("div", {
          className: "SeasonGiftingStatus",
          children: "error" === dD ? eD("teamRace:leaderboardError") : (0, ZD.jsx)(sJ.c, {})
        }), GD && 0 === hD.length && !LD && (0, ZD.jsx)("p", {
          className: "SeasonGiftingLeaderboardEmpty",
          children: eD("teamRace:noScoreYet")
        }), GD && hD.length > 0 && (0, ZD.jsx)("ol", {
          ref: SD,
          className: "SeasonGiftingRows",
          onScroll: DD => {
            tD[yD] = DD.currentTarget.scrollTop
          },
          children: hD.map((DD => (0, ZD.jsx)(tJ, {
            race: JD,
            team: yD,
            row: {
              place: DD.place,
              superGems: DD.superGems,
              isOwn: DD.isOwn,
              player: DD.player
            },
            rowKey: DD.place,
            open: zD === DD.place,
            toggle: rD,
            openPrize: pD,
            rowRef: DD.isOwn ? fD : void 0
          }, DD.place)))
        }), LD && (0, ZD.jsxs)("div", {
          className: "TeamRaceOwnStanding",
          children: [(0, ZD.jsx)("ol", {
            className: "SeasonGiftingRows TeamRaceOwnRows",
            children: (0, ZD.jsx)(tJ, {
              race: JD,
              team: yD,
              row: {
                place: JD.own.place,
                superGems: JD.own.superGems,
                isOwn: !0,
                player: null
              },
              rowKey: zJ,
              open: zD === zJ,
              toggle: rD,
              openPrize: pD
            })
          }), (0, ZD.jsx)(pJ, {
            race: JD
          })]
        })]
      })
    }

    function yJ(DD) {
      let {
        race: JD,
        lists: FD
      } = DD;
      const {
        t: kD
      } = (0, xD.I)(), [dD, uD] = (0, UD.useState)(JD.own.team), [pD, zD] = uJ(JD, JD.own.team), [jD, tD] = (0, UD.useState)({
        sun: null,
        moon: null
      }), eD = (DD, JD) => {
        tD((FD => ({
          ...FD,
          [DD]: JD
        })))
      }, yD = (0, UD.useRef)({
        sun: null,
        moon: null
      }), hD = iD(JD);
      return null !== pD ? pD : (0, ZD.jsxs)("div", {
        className: "PremiumCurrencyPurchase TeamRace TeamRaceLeaderboard",
        children: [(0, ZD.jsxs)("div", {
          className: "TeamRaceHead",
          children: [(0, ZD.jsx)("div", {
            className: "PremiumCurrencyPurchaseTitle SmallTextBold",
            children: kD("teamRace:leaderboard")
          }), null === JD.result && (0, ZD.jsx)(KD, {
            race: JD
          })]
        }), (0, ZD.jsx)(xJ.c, {
          className: "TeamRaceTabs",
          ariaLabel: kD("teamRace:teamTabs"),
          value: dD,
          onChange: uD,
          options: JD.teams.map(((DD, JD) => {
            let {
              team: FD
            } = DD;
            return {
              value: FD,
              label: (0, ZD.jsxs)(ZD.Fragment, {
                children: [(0, ZD.jsx)(TD, {
                  team: FD
                }), " ", kD("teamRace:share", {
                  share: hD[JD]
                })]
              })
            }
          }))
        }), (0, ZD.jsx)("div", {
          className: "SeasonGifting TeamRaceLists",
          children: JD.teams.map(((DD, kD) => (0, ZD.jsx)("div", {
            className: sD()("TeamRaceListSlot", {
              TeamRaceListShown: DD.team === dD
            }),
            children: (0, ZD.jsx)(eJ, {
              race: JD,
              teamState: DD,
              share: hD[kD],
              lists: FD,
              shown: DD.team === dD,
              openPrize: zD,
              openKey: jD[DD.team],
              setOpenKey: eD,
              scrollMemory: yD.current
            })
          }, DD.team)))
        })]
      })
    }
    var hJ = FD(6882),
      rJ = FD(6887);

    function GJ(DD) {
      (0, UD.useEffect)((() => {
        DD && uD.soundManager.play("exp_levelup", .6)
      }), [DD])
    }

    function BJ(DD) {
      let JD = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      dD.NotificationProvider.showCustomPopup({
        body: DD,
        middleScreenPopupClassName: sD()("PremiumCurrencyPurchasePopup TeamRacePopup", {
          TeamRacePopupWide: JD
        }),
        unlockPointerKey: "teamRace"
      })
    }

    function LJ(DD, JD) {
      null !== DD.result ? ((0, hJ.i)("result", DD.raceId, JD), SJ(DD, DD.result, !0)) : (0, hJ.e)("intro", DD.raceId, JD) ? fJ(DD) : ((0, hJ.i)("intro", DD.raceId, JD), BJ((JD => (0, ZD.jsx)(qJ, {
        race: DD,
        close: JD
      }))))
    }

    function SJ(DD, JD) {
      let FD = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      BJ((kD => (0, ZD.jsx)(VJ, {
        race: DD,
        result: JD,
        close: kD,
        sting: FD
      })))
    }

    function fJ(DD) {
      BJ((JD => (0, ZD.jsx)(CJ, {
        opened: DD,
        close: JD
      })))
    }

    function nJ(DD) {
      let {
        opened: JD
      } = DD;
      const FD = (0, rJ.e)(!0, !0),
        kD = "loaded" === FD.status && FD.race.raceId === JD.raceId;
      return (0, ZD.jsx)(yJ, {
        race: kD ? FD.race : JD,
        lists: kD ? "loaded" : "loading" === FD.status ? "loading" : "error"
      })
    }

    function qJ(DD) {
      let {
        race: JD,
        close: FD
      } = DD;
      const {
        t: kD,
        selectedLanguage: UD
      } = (0, xD.I)(), dD = JD.own.team, uD = VD(kD, dD), [pD, zD] = uJ(JD, dD);
      if (GJ(!0), null !== pD) return pD;
      const jD = DD => (0, xD.i)(UD.code, "teamRace:dates", DD, {
        day: "numeric",
        month: "short"
      });
      return (0, ZD.jsxs)("div", {
        className: "PremiumCurrencyPurchase TeamRace",
        children: [(0, ZD.jsx)("div", {
          className: "TeamRaceKicker SmallTextBold",
          children: kD("teamRace:dates", {
            from: jD(JD.startsAtMs),
            to: jD(JD.endsAtMs)
          })
        }), (0, ZD.jsxs)("div", {
          className: sD()("TeamRaceReveal", bD(dD)),
          children: [(0, ZD.jsxs)("div", {
            className: "TeamRaceRevealEmblem",
            children: [(0, ZD.jsx)(lD, {}), (0, ZD.jsx)(CD.b, {
              team: dD,
              large: !0
            })]
          }), (0, ZD.jsx)("div", {
            className: "PremiumCurrencyPurchaseTitle SmallTextBold TeamRaceOwnTeam",
            children: kD("teamRace:yourTeam", {
              team: uD
            })
          })]
        }), (0, ZD.jsx)(mD, {
          race: JD
        }), (0, ZD.jsx)("div", {
          className: "TeamRaceLine TeamRaceMostWins SmallTextBold",
          children: (0, ZD.jsx)(WD, {
            labelKey: "teamRace:mostWins"
          })
        }), (0, ZD.jsx)("div", {
          className: "TeamRaceLine",
          children: kD("teamRace:howItScores", {
            team: uD
          })
        }), (0, ZD.jsx)(DJ, {
          race: JD,
          team: dD,
          openPrize: zD
        }), (0, ZD.jsx)(tD.q, {
          className: "TeamRaceAction",
          onClick: () => {
            FD(), fJ(JD)
          },
          children: kD("teamRace:letsGo")
        })]
      })
    }

    function IJ(DD) {
      let {
        race: JD,
        close: FD,
        from: kD
      } = DD;
      const {
        t: sD
      } = (0, xD.I)();
      return (0, ZD.jsxs)(tD.X, {
        className: "TeamRaceLeaderboardLink",
        analyticsClick: {
          id: "team_race.leaderboard",
          value: kD
        },
        onClick: () => {
          FD(),
            function(DD) {
              BJ((() => (0, ZD.jsx)(nJ, {
                opened: DD
              })), !0)
            }(JD)
        },
        children: [(0, ZD.jsx)(zD.e, {
          name: "ranking-star"
        }), " ", sD("teamRace:leaderboard")]
      })
    }

    function cJ(DD) {
      let {
        race: JD,
        close: FD
      } = DD;
      const {
        t: kD
      } = (0, xD.I)(), {
        team: UD,
        superGems: dD,
        place: uD
      } = JD.own, pD = VD(kD, UD);
      return (0, ZD.jsxs)("div", {
        className: sD()("TeamRaceYou SmallTextBold", bD(UD)),
        children: [(0, ZD.jsxs)("span", {
          className: "TeamRaceYouScore",
          children: [(0, ZD.jsx)(CD.b, {
            team: UD
          }), 0 === dD && kD("teamRace:yourTeam", {
            team: pD
          }), dD > 0 && (0, ZD.jsxs)(ZD.Fragment, {
            children: [(0, ZD.jsx)(WD, {
              labelKey: "teamRace:yourScore",
              gems: dD
            }), null !== uD && (0, ZD.jsx)("span", {
              className: "TeamRacePlace",
              children: kD("teamRace:placeOnTeam", {
                place: uD.toLocaleString(),
                team: pD
              })
            })]
          })]
        }), (0, ZD.jsx)(IJ, {
          race: JD,
          close: FD,
          from: "panel"
        }), (0, ZD.jsx)(pJ, {
          race: JD
        })]
      })
    }

    function CJ(DD) {
      let {
        opened: JD,
        close: FD
      } = DD;
      const {
        t: kD
      } = (0, xD.I)(), sD = function(DD) {
        const JD = (0, rJ.e)(!0);
        return "loaded" === JD.status && JD.race.raceId === DD.raceId ? JD.race : DD
      }(JD), [UD, dD] = uJ(sD, sD.own.team);
      return null !== UD ? UD : (0, ZD.jsxs)("div", {
        className: "PremiumCurrencyPurchase TeamRace",
        children: [(0, ZD.jsxs)("div", {
          className: "TeamRaceHead",
          children: [(0, ZD.jsx)("div", {
            className: "PremiumCurrencyPurchaseTitle SmallTextBold",
            children: kD("teamRace:title")
          }), (0, ZD.jsx)(KD, {
            race: sD
          })]
        }), (0, ZD.jsx)(mD, {
          race: sD
        }), (0, ZD.jsx)("div", {
          className: "TeamRaceLine TeamRaceMostWins SmallTextBold",
          children: (0, ZD.jsx)(WD, {
            labelKey: "teamRace:mostWins"
          })
        }), (0, ZD.jsx)(cJ, {
          race: sD,
          close: FD
        }), (0, ZD.jsx)(DJ, {
          race: sD,
          team: sD.own.team,
          openPrize: dD
        }), Date.now() < sD.endsAtMs && (0, ZD.jsx)(tD.q, {
          className: "TeamRaceAction",
          analyticsClick: {
            id: "team_race.open_store"
          },
          onClick: () => {
            FD(), (0, jD.m)({
              mode: "self",
              source: "teamRace"
            })
          },
          children: kD("teamRace:openStore")
        }), (0, ZD.jsx)(FJ, {
          race: sD,
          close: FD
        })]
      })
    }

    function ZJ(DD) {
      let {
        race: JD,
        result: FD,
        className: kD
      } = DD;
      const {
        t: UD
      } = (0, xD.I)(), {
        team: dD,
        superGems: uD,
        place: pD
      } = JD.own, zD = FD.winningTeam === dD && "top" !== FD.ownPrize && "skin" !== FD.ownPrize && null !== pD && pD <= JD.prizePlaces, jD = null !== pD && !zD;
      return (0, ZD.jsxs)("span", {
        className: sD()("TeamRaceFinalScore", kD, bD(dD)),
        children: [(0, ZD.jsx)(WD, {
          labelKey: "teamRace:yourScore",
          gems: uD
        }), jD && (0, ZD.jsx)("span", {
          className: "TeamRacePlace",
          children: UD("teamRace:placeOnTeam", {
            place: pD.toLocaleString(),
            team: VD(UD, dD)
          })
        })]
      })
    }

    function VJ(DD) {
      let {
        race: JD,
        result: FD,
        close: kD,
        sting: UD
      } = DD;
      const {
        t: dD
      } = (0, xD.I)(), {
        winningTeam: uD,
        ownPrize: jD,
        restPrizeTo: eD
      } = FD, {
        team: yD,
        superGems: hD
      } = JD.own, rD = uD === yD, GD = JD.prizes[yD], BD = VD(dD, yD), LD = QD(null !== jD && void 0 !== jD ? jD : "skin"), SD = XD(dD, GD, LD), fD = null === jD ? null : "rest" === jD ? GD.restPack : GD.topPack, nD = "rest" === jD && !0 === FD.ownHyperPiece, [qD, ID] = uJ(JD, yD);
      return GJ(UD && null !== jD), null !== qD ? qD : (0, ZD.jsxs)("div", {
        className: sD()("PremiumCurrencyPurchase TeamRace", {
          TeamRaceLost: !rD,
          TeamRaceWithHyperPiece: nD
        }),
        children: [(0, ZD.jsxs)("div", {
          className: sD()("PremiumCurrencyPurchaseTitle SmallTextBold TeamRaceOwnTeam TeamRaceResultTitle", bD(uD)),
          children: [rD && (0, ZD.jsxs)(ZD.Fragment, {
            children: [(0, ZD.jsx)(zD.e, {
              name: "trophy"
            }), " ", dD("teamRace:won", {
              team: BD
            })]
          }), !rD && (0, ZD.jsxs)(ZD.Fragment, {
            children: [(0, ZD.jsx)(CD.b, {
              team: uD
            }), " ", dD("teamRace:otherTeamWon", {
              team: VD(dD, uD)
            })]
          })]
        }), null !== jD && (0, ZD.jsxs)(PD, {
          prizes: GD,
          piece: LD,
          reveal: !0,
          name: SD,
          onOpen: () => {
            ID(LD)
          },
          children: [(0, ZD.jsx)("div", {
            className: "TeamRaceHeroLabel SmallTextBold",
            children: dD("teamRace:youGot")
          }), (0, ZD.jsx)("div", {
            className: "TeamRaceHeroName",
            children: SD
          }), "top" === jD && (0, ZD.jsx)(OD, {
            team: yD
          }), hD > 0 && (0, ZD.jsx)(ZJ, {
            className: "TeamRaceHeroScore",
            race: JD,
            result: FD
          })]
        }), nD && (0, ZD.jsx)(kJ, {
          prizes: GD,
          openPrize: ID
        }), (0, ZD.jsx)(mD, {
          race: JD
        }), rD && null === jD && (0, ZD.jsx)("div", {
          className: "TeamRaceLine",
          children: dD("spentDuringRace" === eD ? "teamRace:notQualifiedScored" : "teamRace:notQualifiedOpened", {
            team: BD
          })
        }), !rD && (0, ZD.jsx)("div", {
          className: "TeamRaceLine",
          children: dD("teamRace:lostThanks", {
            team: BD
          })
        }), !rD && hD > 0 && (0, ZD.jsx)(ZJ, {
          className: "TeamRaceLine",
          race: JD,
          result: FD
        }), !rD && (0, ZD.jsx)("div", {
          className: "TeamRaceLine TeamRaceMuted",
          children: dD("teamRace:lostNoPrize")
        }), !rD && FD.ownBadge && (0, ZD.jsxs)("div", {
          className: "TeamRaceLine TeamRaceLostBadge",
          children: [(0, ZD.jsx)(OD, {
            team: yD
          }), dD("teamRace:lostBadge", {
            team: BD,
            places: JD.topPlaces
          })]
        }), (0, ZD.jsxs)("div", {
          className: "TeamRaceActions",
          children: [(0, ZD.jsx)(IJ, {
            race: JD,
            close: kD,
            from: "result"
          }), (0, ZD.jsx)(tD.q, {
            className: "TeamRaceAction",
            analyticsClick: null !== fD ? {
              id: "team_race.wear_it",
              value: null !== jD && void 0 !== jD ? jD : void 0
            } : void 0,
            onClick: () => {
              kD(), null !== fD && (0, pD.b)("packGranted")
            },
            children: dD(null !== fD ? "teamRace:wearIt" : "general:ok")
          })]
        })]
      })
    }
  },
  38043: (DD, JD, FD) => {
    FD.d(JD, {
      b: () => sD
    });
    var kD = FD(3278);

    function sD(DD) {
      return DD === (0, kD.e)().XE ? (0, kD.e)().pY : DD
    }
  },
  38034: (DD, JD, FD) => {
    FD.r(JD), FD.d(JD, {
      soundManager: () => ZD,
      soundVolumes: () => ID
    });
    var kD = FD(12619),
      sD = FD(870),
      UD = FD(7616),
      xD = FD(12612),
      dD = FD(38040),
      uD = FD(38095),
      pD = FD(38043),
      zD = FD(439),
      jD = FD.n(zD),
      tD = FD(3278),
      eD = FD(38087),
      yD = FD(22),
      hD = FD(18),
      rD = FD(38047),
      GD = FD(38054),
      BD = FD(38059),
      LD = FD(38062),
      SD = FD(38075),
      fD = FD(38077),
      nD = FD(38084);
    const qD = new Set(["note"]),
      ID = {
        gunHeadshot: .96,
        bulletShellBounce: .18,
        firstPersonReload: .24,
        thirdPersonReload: .08,
        gunShot: .4
      };
    const cD = {
      stop: () => cD,
      fade: () => cD,
      rate: () => cD,
      stopsAtOnce: () => !1,
      isAlive: () => !1,
      getDurationMs: () => 0,
      getVolume: () => 0,
      getRelativeVolume: () => 0,
      setRelativeVolume: () => cD,
      setPannerAttr: () => cD,
      setPosition: () => cD,
      setMuffle: () => cD
    };
    class CD {
      constructor(DD, JD) {
        this._howl = void 0, this._volumeMultiplier = void 0, this._loadFailed = !1, this._unloaded = !1, this._volumeMultiplier = new uD.f, this._volumeMultiplier.setMultiplierType("globalVolume", JD), this._howl = (0, dD.countDecodesAs)(new UD.Howl({
          src: [...(0, kD.z)(DD).src],
          pool: 15
        }), "sound"), this._howl.once("loaderror", (() => {
          this._loadFailed = !0
        }))
      }
      play() {
        let DD = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const JD = this._howl.play(xD.c);
        DD && this._howl.loop(!0, JD);
        let FD = 1;
        (0, xD.e)(this._howl, this._volumeMultiplier.getTotalMultipliedVal(), JD);
        const kD = {
          stop: () => {
            var DD;
            return null === (DD = this.liveHowl()) || void 0 === DD || DD.stop(JD), kD
          },
          fade: (DD, FD, sD) => {
            var UD;
            return null === (UD = this.liveHowl()) || void 0 === UD || UD.fade(DD, FD, sD, JD), kD
          },
          rate: DD => {
            var FD;
            return null === (FD = this.liveHowl()) || void 0 === FD || FD.rate(DD, JD), kD
          },
          stopsAtOnce: () => this._howl.playing(JD) && !this._howl._playLock,
          isAlive: () => {
            const DD = this._howl._soundById(JD);
            return !this._loadFailed && !!DD && !DD._ended
          },
          getDurationMs: () => this._howl._soundById(JD) ? 1e3 * this._howl.duration(JD) / this._howl.rate(JD) : 0,
          getVolume: () => FD * this._volumeMultiplier.getTotalMultipliedVal(),
          getRelativeVolume: () => FD,
          setRelativeVolume: DD => {
            if (DD > 1) throw new Error("Volume should be <= 1");
            FD = hD.e.get("soundOnFromAd") ? DD : 0;
            const sD = this.liveHowl();
            return sD && (0, xD.e)(sD, Math.min(1, FD * this._volumeMultiplier.getTotalMultipliedVal()), JD), kD
          },
          setPannerAttr: DD => {
            let {
              coneInnerAngle: FD,
              coneOuterAngle: sD = 360,
              coneOuterGain: UD,
              distanceModel: xD,
              maxDistance: dD,
              panningModel: uD,
              refDistance: pD,
              rolloffFactor: zD
            } = DD;
            return this._setPannerAttr({
              id: JD,
              coneInnerAngle: FD,
              coneOuterAngle: sD,
              coneOuterGain: UD,
              distanceModel: xD,
              maxDistance: dD,
              panningModel: uD,
              refDistance: pD,
              rolloffFactor: zD
            }), kD
          },
          setPosition: DD => {
            var FD;
            return null === (FD = this.liveHowl()) || void 0 === FD || FD.pos(DD[2], DD[1], DD[0], JD), kD
          },
          setMuffle: DD => {
            const FD = this.liveHowl();
            return FD && (0, nD.d)(FD, JD, DD), kD
          }
        };
        return kD
      }
      liveHowl() {
        return this._unloaded ? null : this._howl
      }
      loaded() {
        return "loaded" === this._howl.state()
      }
      unloadOnceIdle() {
        (0, xD.i)(this._howl, (() => {
          this._unloaded = !0
        }))
      }
      setGlobalVolume(DD) {
        this._volumeMultiplier.setMultiplierType("globalVolume", DD), this._howl.volume(DD)
      }
      _setPannerAttr(DD) {
        let {
          id: JD,
          coneInnerAngle: FD = 360,
          coneOuterAngle: kD = 360,
          coneOuterGain: sD = 0,
          distanceModel: UD = "inverse",
          maxDistance: xD = 1e3,
          panningModel: dD = "HRTF",
          refDistance: uD = eD.e,
          rolloffFactor: pD = 1
        } = DD;
        const zD = this.liveHowl();
        if (null === zD) return;
        zD.pannerAttr({
          coneOuterAngle: kD
        }, JD);
        const jD = {
          coneInnerAngle: FD,
          coneOuterAngle: kD,
          coneOuterGain: sD,
          distanceModel: UD,
          maxDistance: xD,
          panningModel: dD,
          refDistance: uD,
          rolloffFactor: pD
        };
        zD.pannerAttr(jD, JD)
      }
    }
    const ZD = new class {
      constructor() {
        this.stereoSounds = {}, this.spatialSounds = {}, this.spatialVoices = new rD.e, this.idlePreloads = new Set, this.idlePreloadGeneration = 0, yD.h.subscribe("appManagerUpdated|soundVolume", (DD => {
          const JD = Object.values(this.stereoSounds).concat(Object.values(this.spatialSounds));
          for (const FD of JD) FD.setGlobalVolume(DD)
        }))
      }
      play(DD, JD) {
        var FD;
        let UD, xD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null === (FD = (0, tD.e)()) || void 0 === FD ? void 0 : FD.pY,
          dD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : eD.c,
          uD = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : eD.e,
          zD = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
        var yD;
        (0, tD.e)() ? UD = !!Array.isArray(xD) || (0, pD.b)(xD) !== (null === (yD = (0, tD.e)()) || void 0 === yD ? void 0 : yD.pY): UD = !1;
        const hD = (0, kD.o)(DD),
          GD = this.loadSound(UD ? this.spatialSounds : this.stereoSounds, DD);
        if (!UD) {
          const DD = GD.play(zD);
          return DD.setRelativeVolume(JD), DD
        }
        const BD = (0, tD.e)(),
          LD = Array.isArray(xD) ? xD : BD.wZ.PB(xD),
          SD = BD.wZ.PB(BD.pY);
        if (!LD || jD().sqrDist(LD, SD) > dD * dD) return cD;
        let nD;
        if (!zD) {
          if (!this.spatialVoices.admit({
              group: qD.has(hD) ? null : (0, rD.j)(DD),
              loudness: (0, rD.g)(JD, jD().Dp(LD, SD), uD),
              startMs: performance.now(),
              getDurationMs: () => {
                var DD, JD;
                return null !== (DD = null === (JD = nD) || void 0 === JD ? void 0 : JD.getDurationMs()) && void 0 !== DD ? DD : 0
              },
              isAlive: () => {
                var DD, JD;
                return null !== (DD = null === (JD = nD) || void 0 === JD ? void 0 : JD.isAlive()) && void 0 !== DD && DD
              },
              canStop: () => {
                var DD, JD;
                return null !== (DD = null === (JD = nD) || void 0 === JD ? void 0 : JD.stopsAtOnce()) && void 0 !== DD && DD
              },
              stop: () => {
                var DD;
                null === (DD = nD) || void 0 === DD || DD.stop()
              }
            })) return cD
        }
        return nD = GD.play(zD), nD.setRelativeVolume(JD), nD.setPannerAttr({
          refDistance: uD
        }), nD.setPosition([LD[0], LD[1] + sD.g.ke * sD.g.playerEyeToHeightRatio, LD[2]]), !zD && (0, fD.k)() && (0, fD.h)(hD, DD, LD[0] - SD[0], LD[2] - SD[2]), nD
      }
      preload(DD) {
        const JD = (0, kD.v)(DD) ? [DD] : (0, kD.A)(DD);
        if (0 === JD.length) throw new Error(`Invalid sound name ${DD} (no sound has it or starts with it)`);
        for (const FD of JD) this.loadSound(this.stereoSounds, FD)
      }
      preloadAtIdle(DD) {
        let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : LD.d;
        const FD = DD.filter((DD => !this.idlePreloads.has(DD)));
        for (const sD of FD) this.idlePreloads.add(sD);
        const kD = this.idlePreloadGeneration;
        (0, BD.b)(FD, {
          ...JD,
          yD: () => kD !== this.idlePreloadGeneration,
          fetchFile: DD => {
            this.idlePreloads.delete(DD);
            try {
              return this.preload(DD), Promise.resolve()
            } catch (JD) {
              return Promise.reject(JD)
            }
          }
        })
      }
      loadSound(DD, JD) {
        const FD = DD[JD];
        if (FD) return FD;
        const sD = this.makeSound(DD, JD);
        for (const xD of null !== (UD = (0, kD.y)(JD)) && void 0 !== UD ? UD : []) {
          var UD;
          DD[xD] || this.makeSound(DD, xD)
        }
        return sD
      }
      makeSound(DD, JD) {
        (0, LD.g)(JD);
        const FD = new CD(JD, hD.e.get("soundVolume"));
        return DD[JD] = FD, FD
      }
      freeSoundsAfterGame() {
        (0, SD.c)(), this.idlePreloadGeneration++, this.idlePreloads.clear(), this.freeSounds()
      }
      freeSounds() {
        for (const DD of [this.stereoSounds, this.spatialSounds])
          for (const [JD, FD] of Object.entries(DD)) !GD.c.has((0, kD.o)(JD)) && FD.loaded() && (FD.unloadOnceIdle(), delete DD[JD])
      }
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);