export const id = 251;
export const ids = [249, 251];
export const modules = {
  40147: (TT, wT, NT) => {
    NT.r(wT), NT.d(wT, {
      openTeamRace: () => Vw,
      showTeamRaceResult: () => hw
    });
    NT(4440), NT(37498), NT(37504);
    var dT = NT(1318),
      yT = NT.n(dT),
      rT = NT(78),
      xT = NT(1414),
      YT = NT(1720),
      GT = NT(37034),
      oT = NT(3966),
      VT = NT(1763),
      hT = NT(3040),
      mT = NT(1828),
      WT = NT(1842),
      BT = NT(4044),
      FT = NT(4643),
      RT = NT(4767),
      ST = NT(1944),
      AT = NT(4709),
      DT = NT(4814),
      MT = NT(3867),
      uT = NT(37470),
      fT = NT(3049),
      kT = NT(4381),
      XT = NT(1844),
      UT = NT(6646),
      lT = NT(1513);

    function bT(TT, wT) {
      return TT(`teamRace:team_${wT}`)
    }

    function gT(TT) {
      return `TeamRaceTeam-${TT}`
    }

    function eT(TT) {
      let {
        team: wT
      } = TT;
      const {
        t: NT
      } = (0, xT.G)();
      return (0, lT.jsxs)("span", {
        className: yT()("TeamRaceTeamName", gT(wT)),
        children: [(0, lT.jsx)(UT.c, {
          team: wT
        }), " ", bT(NT, wT)]
      })
    }

    function LT(TT) {
      const [wT, NT] = TT.teams, dT = wT.superGems + NT.superGems;
      if (dT <= 0 || wT.superGems === NT.superGems) return [50, 50];
      const yT = wT.superGems > NT.superGems,
        [rT, xT] = yT ? [wT.superGems, NT.superGems] : [NT.superGems, wT.superGems],
        YT = xT > 0 ? Math.min(Math.ceil(100 * rT / dT), 99) : 100;
      return yT ? [YT, 100 - YT] : [100 - YT, YT]
    }

    function ET(TT) {
      let {
        race: wT
      } = TT;
      const {
        t: NT
      } = (0, xT.G)(), [dT, YT] = wT.teams, GT = LT(wT), oT = GT[0], [VT, hT] = (0, rT.useState)(50);
      return (0, rT.useEffect)((() => {
        const TT = requestAnimationFrame((() => {
          hT(oT)
        }));
        return () => {
          cancelAnimationFrame(TT)
        }
      }), [oT]), (0, lT.jsxs)("div", {
        className: "TeamRaceVersus",
        children: [(0, lT.jsx)("div", {
          className: "TeamRaceVersusTeams",
          children: wT.teams.map(((TT, dT) => {
            let {
              team: xT
            } = TT;
            return (0, lT.jsxs)(rT.Fragment, {
              children: [1 === dT && (0, lT.jsx)("div", {
                className: "TeamRaceVs",
                children: NT("teamRace:vs")
              }), (0, lT.jsxs)("div", {
                className: yT()("TeamRaceCrest", gT(xT), {
                  TeamRaceCrestOwn: xT === wT.own.team
                }),
                children: [(0, lT.jsx)("div", {
                  className: "TeamRaceCrestEmblem",
                  children: (0, lT.jsx)(UT.c, {
                    team: xT,
                    large: !0
                  })
                }), (0, lT.jsxs)("div", {
                  className: "TeamRaceCrestText",
                  children: [(0, lT.jsx)("span", {
                    className: "TeamRaceTeamName",
                    children: bT(NT, xT)
                  }), (0, lT.jsx)("span", {
                    className: "TeamRaceShare",
                    children: NT("teamRace:share", {
                      share: GT[dT]
                    })
                  })]
                })]
              })]
            }, xT)
          }))
        }), (0, lT.jsxs)("div", {
          className: yT()("TeamRaceTugBar", gT(YT.team)),
          role: "img",
          "aria-label": NT("teamRace:sharesA11y", {
            first: bT(NT, dT.team),
            firstShare: GT[0],
            second: bT(NT, YT.team),
            secondShare: GT[1]
          }),
          children: [(0, lT.jsx)("div", {
            className: yT()("TeamRaceTugFill", gT(dT.team)),
            style: {
              transform: `scaleX(${VT/100})`
            }
          }), (0, lT.jsx)("div", {
            className: "TeamRaceTugEdge",
            style: {
              transform: `translateX(${VT}%)`
            }
          })]
        })]
      })
    }

    function iT(TT) {
      let {
        race: wT
      } = TT;
      const {
        t: NT,
        selectedLanguage: dT
      } = (0, xT.G)();
      if (Date.now() >= wT.endsAtMs) {
        const TT = (0, xT.f)(dT.code, "teamRace:raceOver", wT.fixAtMs, {
          day: "numeric",
          month: "short"
        });
        return (0, lT.jsx)("span", {
          className: "TeamRaceOver SmallTextBold",
          children: NT("teamRace:raceOver", {
            date: TT
          })
        })
      }
      return (0, lT.jsxs)("span", {
        className: "TeamRaceClock",
        children: [(0, lT.jsx)(VT.d, {
          name: "hourglass"
        }), (0, lT.jsx)(kT.d, {
          toTime: wT.endsAtMs,
          short: !0
        })]
      })
    }
    const cT = "nova";

    function KT(TT, wT) {
      return "boots" === wT && null !== TT.restPack ? {
        pack: TT.restPack,
        cut: !1
      } : {
        pack: TT.topPack,
        cut: "boots" === wT
      }
    }

    function jT(TT, wT) {
      return null === KT(TT, wT).pack
    }

    function PT(TT, wT) {
      var NT, dT;
      const {
        pack: yT,
        cut: rT
      } = KT(TT, wT), xT = null !== (NT = null === yT ? null : null === (dT = (0, DT.k)(yT)) || void 0 === dT ? void 0 : dT.cosmetics) && void 0 !== NT ? NT : ST.c[cT].cosmetics;
      return rT ? {
        shoes: xT.shoes
      } : xT
    }

    function qT(TT) {
      var wT;
      let {
        prizes: NT,
        piece: dT,
        className: rT,
        onOpen: YT
      } = TT;
      const {
        t: GT
      } = (0, xT.G)(), {
        pack: oT,
        cut: hT
      } = KT(NT, dT), mT = null !== (wT = null === oT ? null : (0, AT.d)(oT)) && void 0 !== wT ? wT : (0, fT.i)(cT), WT = yT()("TeamRaceArt", rT, {
        TeamRaceArtFeet: hT
      }), BT = (0, lT.jsx)("img", {
        src: mT,
        alt: "",
        draggable: !1
      });
      return void 0 === YT ? (0, lT.jsx)("div", {
        className: WT,
        children: BT
      }) : (0, lT.jsxs)("button", {
        type: "button",
        className: yT()(WT, "TeamRaceArtButton"),
        "aria-label": GT("teamRace:seePrize"),
        onClick: YT,
        children: [BT, (0, lT.jsx)(VT.d, {
          className: "TeamRaceArtZoom",
          name: "magnifying-glass-plus"
        })]
      })
    }

    function zT(TT, wT) {
      const {
        topPack: NT,
        restPack: dT
      } = TT;
      return (0, rT.useMemo)((() => ({
        cosmetics: PT({
          topPack: NT,
          restPack: dT
        }, wT),
        emote: null
      })), [NT, dT, wT])
    }

    function sT(TT) {
      let {
        prizes: wT,
        piece: NT,
        name: dT
      } = TT;
      const yT = zT(wT, NT);
      return (0, lT.jsx)("div", {
        className: "TeamRaceArt TeamRaceHeroArt TeamRaceHeroWorn",
        role: "img",
        "aria-label": dT,
        children: (0, lT.jsx)(uT.c, {
          outfit: yT,
          fallback: (0, lT.jsx)(qT, {
            prizes: wT,
            piece: NT,
            className: "TeamRaceHeroWornFallback"
          })
        })
      })
    }

    function aT(TT, wT) {
      return "boots" === wT && (null !== TT.restPack || null === TT.topPack)
    }

    function pT(TT) {
      let {
        prizes: wT,
        piece: NT,
        reveal: dT = !1,
        onOpen: YT,
        name: GT = "",
        children: oT
      } = TT;
      const {
        t: VT
      } = (0, xT.G)(), hT = (0, rT.useRef)(null);
      return (0, XT.e)(hT), (0, lT.jsxs)("div", {
        className: yT()("TeamRaceHero", {
          TeamRaceHeroReveal: dT
        }),
        children: [(0, lT.jsx)("div", {
          ref: hT,
          className: "TeamRaceRays",
          "aria-hidden": !0
        }), dT && (0, lT.jsx)(nT, {}), dT && aT(wT, NT) ? (0, lT.jsx)(sT, {
          prizes: wT,
          piece: NT,
          name: GT
        }) : (0, lT.jsx)(qT, {
          prizes: wT,
          piece: NT,
          className: "TeamRaceHeroArt",
          onOpen: YT
        }), jT(wT, NT) && (0, lT.jsx)("div", {
          className: "TeamRaceArtComing SmallTextBold",
          children: VT("teamRace:artComingSoon")
        }), oT]
      })
    }

    function nT() {
      return (0, lT.jsx)("div", {
        className: "TeamRaceBurst",
        "aria-hidden": !0,
        children: Array.from({
          length: 8
        }, ((TT, wT) => (0, lT.jsx)("span", {
          style: {
            transform: `rotate(${45*wT}deg)`
          }
        }, wT)))
      })
    }

    function vT(TT) {
      let {
        team: wT
      } = TT;
      const {
        t: NT
      } = (0, xT.G)();
      return (0, lT.jsxs)("span", {
        className: yT()("TeamRaceBadge", gT(wT)),
        children: [(0, lT.jsx)(VT.d, {
          name: "award"
        }), NT("teamRace:profileBadge")]
      })
    }

    function JT(TT) {
      return "rest" === TT ? "boots" : "skin"
    }

    function OT(TT, wT, NT) {
      return "boots" === NT ? function(TT, wT) {
        return null === wT ? TT("teamRace:skinBoots") : (0, MT.e)(wT)
      }(TT, wT.restPack) : function(TT, wT) {
        return null === wT ? TT("teamRace:fullSkin") : (0, MT.e)(wT)
      }(TT, wT.topPack)
    }
    const CT = "\0";

    function ZT(TT) {
      let {
        labelKey: wT,
        gems: NT,
        options: dT
      } = TT;
      const {
        t: yT
      } = (0, xT.G)(), [rT, YT = ""] = yT(wT, {
        ...dT,
        gems: CT
      }).split(CT).map((TT => TT.replace(/^ | $/g, "\xa0")));
      return (0, lT.jsxs)(lT.Fragment, {
        children: [rT, void 0 === NT ? (0, lT.jsx)(BT.e, {}) : (0, lT.jsx)(BT.d, {
          amount: NT
        }), YT]
      })
    }

    function IT(TT, wT) {
      return null !== wT && wT <= TT.topPlaces ? "top" : null !== wT && wT <= TT.prizePlaces ? "skin" : "rest"
    }

    function tT(TT) {
      let {
        race: wT,
        team: NT,
        openPrize: dT
      } = TT;
      const {
        t: rT
      } = (0, xT.G)(), YT = wT.prizes[NT], GT = bT(rT, NT), oT = null === wT.result && wT.own.team === NT && wT.own.superGems > 0 ? JT(IT(wT, wT.own.place)) : null, hT = [{
        piece: "skin",
        title: rT("teamRace:topPlayers", {
          places: wT.prizePlaces,
          team: GT
        })
      }, {
        piece: "boots",
        title: rT("teamRace:everyoneElse")
      }];
      return (0, lT.jsxs)("div", {
        className: "TeamRacePrizeShow",
        children: [(0, lT.jsx)(pT, {
          prizes: YT,
          piece: "skin",
          onOpen: () => {
            dT("skin")
          },
          children: (0, lT.jsxs)("div", {
            className: "TeamRaceHeroLabel SmallTextBold",
            children: [(0, lT.jsx)(UT.c, {
              team: NT
            }), " ", rT("teamRace:ifTeamWins", {
              team: GT
            })]
          })
        }), (0, lT.jsx)("div", {
          className: "TeamRaceTiers",
          children: hT.map((TT => {
            let {
              piece: wT,
              title: NT
            } = TT;
            const xT = OT(rT, YT, wT);
            return (0, lT.jsxs)("button", {
              type: "button",
              className: yT()("TeamRaceTier", `TeamRaceTier-${wT}`, {
                TeamRaceTierOwn: oT === wT
              }),
              "aria-label": `${NT}: ${xT}. ${rT("teamRace:seePrize")}`,
              onClick: () => {
                dT(wT)
              },
              children: [(0, lT.jsx)(qT, {
                prizes: YT,
                piece: wT
              }), (0, lT.jsxs)("div", {
                className: "TeamRaceTierText",
                children: [(0, lT.jsx)("span", {
                  className: "TeamRaceTierRank SmallTextBold",
                  children: NT
                }), (0, lT.jsx)("span", {
                  className: "TeamRaceTierPrize",
                  children: xT
                })]
              }), (0, lT.jsx)(VT.d, {
                className: "TeamRaceTierZoom",
                name: "magnifying-glass-plus"
              }), oT === wT && (0, lT.jsx)("span", {
                className: "TeamRaceTierYou SmallTextBold",
                children: rT("teamRace:you")
              })]
            }, wT)
          }))
        })]
      })
    }

    function QT(TT) {
      let {
        race: wT,
        team: NT,
        piece: dT,
        back: rT
      } = TT;
      const {
        t: YT
      } = (0, xT.G)(), GT = wT.prizes[NT], oT = bT(YT, NT), hT = zT(GT, dT);
      return (0, lT.jsxs)("div", {
        className: "PremiumCurrencyPurchase TeamRace TeamRacePrizeDetail",
        children: [(0, lT.jsx)("div", {
          className: "PremiumCurrencyPurchaseTitle SmallTextBold",
          children: OT(YT, GT, dT)
        }), (0, lT.jsxs)("div", {
          className: "TeamRacePrizeDetailStage",
          children: [(0, lT.jsx)(uT.c, {
            outfit: hT
          }), jT(GT, dT) && (0, lT.jsx)("div", {
            className: "TeamRaceArtComing SmallTextBold",
            children: YT("teamRace:artComingSoon")
          })]
        }), null === wT.result && (0, lT.jsxs)("div", {
          className: "TeamRacePrizeDetailWho SmallTextBold",
          children: ["boots" === dT ? YT("teamRace:bootsGoTo", {
            team: oT
          }) : YT("teamRace:skinGoesTo", {
            team: oT,
            places: wT.prizePlaces
          }), "skin" === dT && (0, lT.jsxs)("span", {
            className: yT()("TeamRacePrizeDetailBadge", gT(NT)),
            children: [(0, lT.jsx)(VT.d, {
              className: "TeamRacePrizeDetailBadgeIcon",
              name: "award"
            }), (0, lT.jsxs)("span", {
              className: "TeamRacePrizeDetailBadgeText",
              children: [(0, lT.jsx)("span", {
                className: "TeamRacePrizeDetailBadgeName",
                children: YT("teamRace:profileBadge")
              }), YT("teamRace:badgeGoesTo", {
                team: oT,
                places: wT.topPlaces
              })]
            })]
          })]
        }), (0, lT.jsx)(mT.W, {
          className: "TeamRaceAction",
          onClick: rT,
          children: YT("teamRace:back")
        })]
      })
    }

    function HT(TT, wT) {
      const [NT, dT] = (0, rT.useState)(null);
      return [null === NT ? null : (0, lT.jsx)(QT, {
        race: TT,
        team: NT.team,
        piece: NT.piece,
        back: () => {
          dT(null)
        }
      }), function(TT) {
        dT({
          team: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : wT,
          piece: TT
        })
      }]
    }

    function Tw(TT) {
      let {
        race: wT
      } = TT;
      const {
        t: NT
      } = (0, xT.G)(), {
        team: dT,
        place: yT,
        prizeCutoff: rT,
        superGems: YT
      } = wT.own, GT = bT(NT, dT);
      if (null !== wT.result) return null;
      if (YT > 0 && "rest" !== IT(wT, yT) || null === rT) return null;
      const oT = Math.max(rT - YT + 1, 1);
      return (0, lT.jsx)("span", {
        className: "TeamRaceStanding",
        children: (0, lT.jsx)(ZT, {
          labelKey: "teamRace:gemsToTopPlayers",
          gems: oT,
          options: {
            team: GT,
            places: wT.prizePlaces
          }
        })
      })
    }
    const ww = -1,
      Nw = ["gold", "silver", "bronze"];

    function dw(TT) {
      let {
        race: wT,
        team: NT,
        row: dT,
        rowKey: rT,
        open: YT,
        toggle: GT,
        openPrize: oT,
        rowRef: hT
      } = TT;
      const {
        t: mT
      } = (0, xT.G)(), {
        place: WT,
        superGems: RT,
        isOwn: ST,
        player: AT
      } = dT, DT = IT(wT, WT), MT = null !== WT && WT <= Nw.length ? Nw[WT - 1] : null, uT = null === wT.result, fT = JT(DT), kT = wT.prizes[NT], XT = bT(mT, NT), UT = yT()("SeasonGiftingRow", {
        SeasonGiftingRowOwn: ST,
        SeasonGiftingOwnRow: null === AT
      }), gT = (0, lT.jsxs)(lT.Fragment, {
        children: [(0, lT.jsx)("span", {
          className: yT()("SeasonGiftingRank", {
            TeamRaceMedal: null !== MT
          }, null !== MT && `TeamRaceMedal-${MT}`),
          children: null === WT ? "-" : WT.toLocaleString()
        }), null === AT ? (0, lT.jsx)("span", {
          className: "SeasonGiftingPlayer",
          children: mT("teamRace:you")
        }) : (0, lT.jsx)("div", {
          className: "SeasonGiftingPlayer",
          children: (0, lT.jsx)(FT.i, {
            playerSocialPreview: {
              ...AT,
              location: {
                status: "offline"
              }
            },
            showLocation: !1,
            opensProfileCard: !uT
          })
        }), (0, lT.jsx)(BT.d, {
          className: "SeasonGiftingRowGems SmallTextBold",
          amount: RT
        })]
      });
      return (0, lT.jsxs)("li", {
        ref: hT,
        className: yT()("TeamRaceRow", {
          TeamRaceRowOpen: YT,
          TeamRaceRowBadgePlace: "top" === DT,
          TeamRaceRowLastBadgePlace: WT === wT.topPlaces
        }),
        children: [uT ? (0, lT.jsx)("button", {
          type: "button",
          className: yT()(UT, "TeamRaceRowButton"),
          "aria-expanded": YT,
          onClick: () => {
            GT(rT)
          },
          children: gT
        }) : (0, lT.jsx)("div", {
          className: UT,
          children: gT
        }), uT && YT && (0, lT.jsxs)("div", {
          className: "TeamRaceRowPrize",
          children: [(0, lT.jsx)(qT, {
            prizes: kT,
            piece: fT,
            onOpen: () => {
              oT(fT, NT)
            }
          }), (0, lT.jsxs)("div", {
            className: "TeamRaceRowPrizeText",
            children: [(0, lT.jsx)("span", {
              className: "TeamRaceRowPrizeName SmallTextBold",
              children: OT(mT, kT, fT)
            }), "top" === DT && (0, lT.jsxs)("span", {
              className: "TeamRaceRowPrizeBadge SmallTextBold",
              children: [(0, lT.jsx)(VT.d, {
                name: "award"
              }), " ", mT("teamRace:profileBadge")]
            }), (0, lT.jsx)("span", {
              className: "TeamRaceRowPrizeWho",
              children: "rest" === DT ? mT("teamRace:bootsGoTo", {
                team: XT
              }) : mT("teamRace:skinGoesTo", {
                team: XT,
                places: "top" === DT ? wT.topPlaces : wT.prizePlaces
              })
            }), "top" === DT && (0, lT.jsx)("span", {
              className: "TeamRaceRowPrizeWho",
              children: mT("teamRace:badgeEitherWay", {
                team: XT,
                places: wT.topPlaces
              })
            })]
          })]
        })]
      })
    }

    function yw(TT) {
      let {
        race: wT,
        teamState: NT,
        share: dT,
        lists: YT,
        shown: GT,
        openPrize: oT,
        openKey: VT,
        setOpenKey: hT,
        scrollMemory: mT
      } = TT;
      const {
        t: BT
      } = (0, xT.G)(), {
        team: FT,
        top: RT
      } = NT, ST = TT => {
        hT(FT, VT === TT ? null : TT)
      }, AT = "loaded" === YT, DT = AT && RT.some((TT => TT.isOwn)), MT = AT && wT.own.team === FT && !DT && wT.own.superGems > 0, uT = (0, rT.useRef)(null), fT = (0, rT.useRef)(null), kT = (0, rT.useRef)(!1);
      return (0, rT.useEffect)((() => {
        const TT = uT.current,
          wT = fT.current;
        if (kT.current || null === TT || 0 === TT.clientHeight) return;
        const NT = mT[FT];
        null !== NT ? (TT.scrollTop = NT, kT.current = !0) : null !== wT && (TT.scrollTop = wT.offsetTop - TT.offsetTop - TT.clientHeight / 2, kT.current = !0)
      }), [DT, GT, AT, mT, FT]), (0, lT.jsxs)("section", {
        className: yT()("SeasonGiftingCard SeasonGiftingLeaderboard TeamRaceList", gT(FT)),
        children: [(0, lT.jsxs)("h2", {
          className: "SeasonGiftingCardTitle",
          children: [(0, lT.jsx)(eT, {
            team: FT
          }), (0, lT.jsx)("span", {
            className: "TeamRaceListShare",
            children: BT("teamRace:share", {
              share: dT
            })
          })]
        }), !AT && (0, lT.jsx)("div", {
          className: "SeasonGiftingStatus",
          children: "error" === YT ? BT("teamRace:leaderboardError") : (0, lT.jsx)(WT.b, {})
        }), AT && 0 === RT.length && !MT && (0, lT.jsx)("p", {
          className: "SeasonGiftingLeaderboardEmpty",
          children: BT("teamRace:noScoreYet")
        }), AT && RT.length > 0 && (0, lT.jsx)("ol", {
          ref: uT,
          className: "SeasonGiftingRows",
          onScroll: TT => {
            mT[FT] = TT.currentTarget.scrollTop
          },
          children: RT.map((TT => (0, lT.jsx)(dw, {
            race: wT,
            team: FT,
            row: {
              place: TT.place,
              superGems: TT.superGems,
              isOwn: TT.isOwn,
              player: TT.player
            },
            rowKey: TT.place,
            open: VT === TT.place,
            toggle: ST,
            openPrize: oT,
            rowRef: TT.isOwn ? fT : void 0
          }, TT.place)))
        }), MT && (0, lT.jsxs)("div", {
          className: "TeamRaceOwnStanding",
          children: [(0, lT.jsx)("ol", {
            className: "SeasonGiftingRows TeamRaceOwnRows",
            children: (0, lT.jsx)(dw, {
              race: wT,
              team: FT,
              row: {
                place: wT.own.place,
                superGems: wT.own.superGems,
                isOwn: !0,
                player: null
              },
              rowKey: ww,
              open: VT === ww,
              toggle: ST,
              openPrize: oT
            })
          }), (0, lT.jsx)(Tw, {
            race: wT
          })]
        })]
      })
    }

    function rw(TT) {
      let {
        race: wT,
        lists: NT
      } = TT;
      const {
        t: dT
      } = (0, xT.G)(), [YT, GT] = (0, rT.useState)(wT.own.team), [oT, VT] = HT(wT, wT.own.team), [hT, mT] = (0, rT.useState)({
        sun: null,
        moon: null
      }), WT = (TT, wT) => {
        mT((NT => ({
          ...NT,
          [TT]: wT
        })))
      }, BT = (0, rT.useRef)({
        sun: null,
        moon: null
      }), FT = LT(wT);
      return null !== oT ? oT : (0, lT.jsxs)("div", {
        className: "PremiumCurrencyPurchase TeamRace TeamRaceLeaderboard",
        children: [(0, lT.jsxs)("div", {
          className: "TeamRaceHead",
          children: [(0, lT.jsx)("div", {
            className: "PremiumCurrencyPurchaseTitle SmallTextBold",
            children: dT("teamRace:leaderboard")
          }), null === wT.result && (0, lT.jsx)(iT, {
            race: wT
          })]
        }), (0, lT.jsx)(RT.e, {
          className: "TeamRaceTabs",
          ariaLabel: dT("teamRace:teamTabs"),
          value: YT,
          onChange: GT,
          options: wT.teams.map(((TT, wT) => {
            let {
              team: NT
            } = TT;
            return {
              value: NT,
              label: (0, lT.jsxs)(lT.Fragment, {
                children: [(0, lT.jsx)(eT, {
                  team: NT
                }), " ", dT("teamRace:share", {
                  share: FT[wT]
                })]
              })
            }
          }))
        }), (0, lT.jsx)("div", {
          className: "SeasonGifting TeamRaceLists",
          children: wT.teams.map(((TT, dT) => (0, lT.jsx)("div", {
            className: yT()("TeamRaceListSlot", {
              TeamRaceListShown: TT.team === YT
            }),
            children: (0, lT.jsx)(yw, {
              race: wT,
              teamState: TT,
              share: FT[dT],
              lists: NT,
              shown: TT.team === YT,
              openPrize: VT,
              openKey: hT[TT.team],
              setOpenKey: WT,
              scrollMemory: BT.current
            })
          }, TT.team)))
        })]
      })
    }
    var xw = NT(6649),
      Yw = NT(6658);

    function Gw(TT) {
      (0, rT.useEffect)((() => {
        TT && GT.soundManager.play("exp_levelup", .6)
      }), [TT])
    }

    function ow(TT) {
      let wT = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      YT.NotificationProvider.showCustomPopup({
        body: TT,
        middleScreenPopupClassName: yT()("PremiumCurrencyPurchasePopup TeamRacePopup", {
          TeamRacePopupWide: wT
        }),
        unlockPointerKey: "teamRace"
      })
    }

    function Vw(TT, wT) {
      null !== TT.result ? ((0, xw.g)("result", TT.raceId, wT), hw(TT, TT.result, !0)) : (0, xw.d)("intro", TT.raceId, wT) ? mw(TT) : ((0, xw.g)("intro", TT.raceId, wT), ow((wT => (0, lT.jsx)(Bw, {
        race: TT,
        close: wT
      }))))
    }

    function hw(TT, wT) {
      let NT = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      ow((dT => (0, lT.jsx)(Dw, {
        race: TT,
        result: wT,
        close: dT,
        sting: NT
      })))
    }

    function mw(TT) {
      ow((wT => (0, lT.jsx)(Sw, {
        opened: TT,
        close: wT
      })))
    }

    function Ww(TT) {
      let {
        opened: wT
      } = TT;
      const NT = (0, Yw.e)(!0, !0),
        dT = "loaded" === NT.status && NT.race.raceId === wT.raceId;
      return (0, lT.jsx)(rw, {
        race: dT ? NT.race : wT,
        lists: dT ? "loaded" : "loading" === NT.status ? "loading" : "error"
      })
    }

    function Bw(TT) {
      let {
        race: wT,
        close: NT
      } = TT;
      const {
        t: dT,
        selectedLanguage: rT
      } = (0, xT.G)(), YT = wT.own.team, GT = bT(dT, YT), [oT, VT] = HT(wT, YT);
      if (Gw(!0), null !== oT) return oT;
      const hT = TT => (0, xT.f)(rT.code, "teamRace:dates", TT, {
        day: "numeric",
        month: "short"
      });
      return (0, lT.jsxs)("div", {
        className: "PremiumCurrencyPurchase TeamRace",
        children: [(0, lT.jsx)("div", {
          className: "TeamRaceKicker SmallTextBold",
          children: dT("teamRace:dates", {
            from: hT(wT.startsAtMs),
            to: hT(wT.endsAtMs)
          })
        }), (0, lT.jsxs)("div", {
          className: yT()("TeamRaceReveal", gT(YT)),
          children: [(0, lT.jsxs)("div", {
            className: "TeamRaceRevealEmblem",
            children: [(0, lT.jsx)(nT, {}), (0, lT.jsx)(UT.c, {
              team: YT,
              large: !0
            })]
          }), (0, lT.jsx)("div", {
            className: "PremiumCurrencyPurchaseTitle SmallTextBold TeamRaceOwnTeam",
            children: dT("teamRace:yourTeam", {
              team: GT
            })
          })]
        }), (0, lT.jsx)(ET, {
          race: wT
        }), (0, lT.jsx)("div", {
          className: "TeamRaceLine TeamRaceMostWins SmallTextBold",
          children: (0, lT.jsx)(ZT, {
            labelKey: "teamRace:mostWins"
          })
        }), (0, lT.jsx)("div", {
          className: "TeamRaceLine",
          children: dT("teamRace:howItScores", {
            team: GT
          })
        }), (0, lT.jsx)(tT, {
          race: wT,
          team: YT,
          openPrize: VT
        }), (0, lT.jsx)(mT.m, {
          className: "TeamRaceAction",
          onClick: () => {
            NT(), mw(wT)
          },
          children: dT("teamRace:letsGo")
        })]
      })
    }

    function Fw(TT) {
      let {
        race: wT,
        close: NT,
        from: dT
      } = TT;
      const {
        t: yT
      } = (0, xT.G)();
      return (0, lT.jsxs)(mT.W, {
        className: "TeamRaceLeaderboardLink",
        analyticsClick: {
          id: "team_race.leaderboard",
          value: dT
        },
        onClick: () => {
          NT(),
            function(TT) {
              ow((() => (0, lT.jsx)(Ww, {
                opened: TT
              })), !0)
            }(wT)
        },
        children: [(0, lT.jsx)(VT.d, {
          name: "ranking-star"
        }), " ", yT("teamRace:leaderboard")]
      })
    }

    function Rw(TT) {
      let {
        race: wT,
        close: NT
      } = TT;
      const {
        t: dT
      } = (0, xT.G)(), {
        team: rT,
        superGems: YT,
        place: GT
      } = wT.own, oT = bT(dT, rT);
      return (0, lT.jsxs)("div", {
        className: yT()("TeamRaceYou SmallTextBold", gT(rT)),
        children: [(0, lT.jsxs)("span", {
          className: "TeamRaceYouScore",
          children: [(0, lT.jsx)(UT.c, {
            team: rT
          }), 0 === YT && dT("teamRace:yourTeam", {
            team: oT
          }), YT > 0 && (0, lT.jsxs)(lT.Fragment, {
            children: [(0, lT.jsx)(ZT, {
              labelKey: "teamRace:yourScore",
              gems: YT
            }), null !== GT && (0, lT.jsx)("span", {
              className: "TeamRacePlace",
              children: dT("teamRace:placeOnTeam", {
                place: GT.toLocaleString(),
                team: oT
              })
            })]
          })]
        }), (0, lT.jsx)(Fw, {
          race: wT,
          close: NT,
          from: "panel"
        }), (0, lT.jsx)(Tw, {
          race: wT
        })]
      })
    }

    function Sw(TT) {
      let {
        opened: wT,
        close: NT
      } = TT;
      const {
        t: dT
      } = (0, xT.G)(), yT = function(TT) {
        const wT = (0, Yw.e)(!0);
        return "loaded" === wT.status && wT.race.raceId === TT.raceId ? wT.race : TT
      }(wT), [rT, YT] = HT(yT, yT.own.team);
      return null !== rT ? rT : (0, lT.jsxs)("div", {
        className: "PremiumCurrencyPurchase TeamRace",
        children: [(0, lT.jsxs)("div", {
          className: "TeamRaceHead",
          children: [(0, lT.jsx)("div", {
            className: "PremiumCurrencyPurchaseTitle SmallTextBold",
            children: dT("teamRace:title")
          }), (0, lT.jsx)(iT, {
            race: yT
          })]
        }), (0, lT.jsx)(ET, {
          race: yT
        }), (0, lT.jsx)("div", {
          className: "TeamRaceLine TeamRaceMostWins SmallTextBold",
          children: (0, lT.jsx)(ZT, {
            labelKey: "teamRace:mostWins"
          })
        }), (0, lT.jsx)(Rw, {
          race: yT,
          close: NT
        }), (0, lT.jsx)(tT, {
          race: yT,
          team: yT.own.team,
          openPrize: YT
        }), Date.now() < yT.endsAtMs && (0, lT.jsx)(mT.m, {
          className: "TeamRaceAction",
          analyticsClick: {
            id: "team_race.open_store"
          },
          onClick: () => {
            NT(), (0, hT.j)({
              mode: "self",
              source: "teamRace"
            })
          },
          children: dT("teamRace:openStore")
        })]
      })
    }

    function Aw(TT) {
      let {
        race: wT,
        result: NT,
        className: dT
      } = TT;
      const {
        t: rT
      } = (0, xT.G)(), {
        team: YT,
        superGems: GT,
        place: oT
      } = wT.own, VT = NT.winningTeam === YT && "top" !== NT.ownPrize && "skin" !== NT.ownPrize && null !== oT && oT <= wT.prizePlaces, hT = null !== oT && !VT;
      return (0, lT.jsxs)("span", {
        className: yT()("TeamRaceFinalScore", dT, gT(YT)),
        children: [(0, lT.jsx)(ZT, {
          labelKey: "teamRace:yourScore",
          gems: GT
        }), hT && (0, lT.jsx)("span", {
          className: "TeamRacePlace",
          children: rT("teamRace:placeOnTeam", {
            place: oT.toLocaleString(),
            team: bT(rT, YT)
          })
        })]
      })
    }

    function Dw(TT) {
      let {
        race: wT,
        result: NT,
        close: dT,
        sting: rT
      } = TT;
      const {
        t: YT
      } = (0, xT.G)(), {
        winningTeam: GT,
        ownPrize: hT,
        restPrizeTo: WT
      } = NT, {
        team: BT,
        superGems: FT
      } = wT.own, RT = GT === BT, ST = wT.prizes[BT], AT = bT(YT, BT), DT = JT(null !== hT && void 0 !== hT ? hT : "skin"), MT = OT(YT, ST, DT), uT = null === hT ? null : "rest" === hT ? ST.restPack : ST.topPack, [fT, kT] = HT(wT, BT);
      return Gw(rT && null !== hT), null !== fT ? fT : (0, lT.jsxs)("div", {
        className: yT()("PremiumCurrencyPurchase TeamRace", {
          TeamRaceLost: !RT
        }),
        children: [(0, lT.jsxs)("div", {
          className: yT()("PremiumCurrencyPurchaseTitle SmallTextBold TeamRaceOwnTeam TeamRaceResultTitle", gT(GT)),
          children: [RT && (0, lT.jsxs)(lT.Fragment, {
            children: [(0, lT.jsx)(VT.d, {
              name: "trophy"
            }), " ", YT("teamRace:won", {
              team: AT
            })]
          }), !RT && (0, lT.jsxs)(lT.Fragment, {
            children: [(0, lT.jsx)(UT.c, {
              team: GT
            }), " ", YT("teamRace:otherTeamWon", {
              team: bT(YT, GT)
            })]
          })]
        }), null !== hT && (0, lT.jsxs)(pT, {
          prizes: ST,
          piece: DT,
          reveal: !0,
          name: MT,
          onOpen: () => {
            kT(DT)
          },
          children: [(0, lT.jsx)("div", {
            className: "TeamRaceHeroLabel SmallTextBold",
            children: YT("teamRace:youGot")
          }), (0, lT.jsx)("div", {
            className: "TeamRaceHeroName",
            children: MT
          }), "top" === hT && (0, lT.jsx)(vT, {
            team: BT
          }), FT > 0 && (0, lT.jsx)(Aw, {
            className: "TeamRaceHeroScore",
            race: wT,
            result: NT
          })]
        }), (0, lT.jsx)(ET, {
          race: wT
        }), RT && null === hT && (0, lT.jsx)("div", {
          className: "TeamRaceLine",
          children: YT("spentDuringRace" === WT ? "teamRace:notQualifiedScored" : "teamRace:notQualifiedOpened", {
            team: AT
          })
        }), !RT && (0, lT.jsx)("div", {
          className: "TeamRaceLine",
          children: YT("teamRace:lostThanks", {
            team: AT
          })
        }), !RT && FT > 0 && (0, lT.jsx)(Aw, {
          className: "TeamRaceLine",
          race: wT,
          result: NT
        }), !RT && (0, lT.jsx)("div", {
          className: "TeamRaceLine TeamRaceMuted",
          children: YT("teamRace:lostNoPrize")
        }), !RT && NT.ownBadge && (0, lT.jsxs)("div", {
          className: "TeamRaceLine TeamRaceLostBadge",
          children: [(0, lT.jsx)(vT, {
            team: BT
          }), YT("teamRace:lostBadge", {
            team: AT,
            places: wT.topPlaces
          })]
        }), (0, lT.jsxs)("div", {
          className: "TeamRaceActions",
          children: [(0, lT.jsx)(Fw, {
            race: wT,
            close: dT,
            from: "result"
          }), (0, lT.jsx)(mT.m, {
            className: "TeamRaceAction",
            analyticsClick: null !== uT ? {
              id: "team_race.wear_it",
              value: null !== hT && void 0 !== hT ? hT : void 0
            } : void 0,
            onClick: () => {
              dT(), null !== uT && (0, oT.c)("packGranted")
            },
            children: YT(null !== uT ? "teamRace:wearIt" : "general:ok")
          })]
        })]
      })
    }
  },
  37431: (TT, wT, NT) => {
    NT.d(wT, {
      c: () => rT
    });
    const dT = {
        yaw: .61 * Math.PI,
        pitch: Math.PI / 2.05,
        radius: 30,
        target: [0, 0, 0]
      },
      yT = {
        ...dT,
        radius: 33,
        target: [0, 3.9, 0]
      },
      rT = {
        player: dT,
        store: yT,
        showcase: {
          ...yT,
          target: [0, 1.9, 0]
        }
      }
  },
  37048: (TT, wT, NT) => {
    NT.d(wT, {
      b: () => yT
    });
    var dT = NT(3200);

    function yT(TT) {
      return TT === (0, dT.e)().ZC ? (0, dT.e)().wZ : TT
    }
  },
  37034: (TT, wT, NT) => {
    NT.r(wT), NT.d(wT, {
      soundManager: () => bT,
      soundVolumes: () => XT
    });
    var dT = NT(12045),
      yT = NT(884),
      rT = NT(7311),
      xT = NT(12043),
      YT = NT(37039),
      GT = NT(37087),
      oT = NT(37048),
      VT = NT(443),
      hT = NT.n(VT),
      mT = NT(3200),
      WT = NT(37079),
      BT = NT(32),
      FT = NT(26),
      RT = NT(37052),
      ST = NT(37054),
      AT = NT(37056),
      DT = NT(37058),
      MT = NT(37073),
      uT = NT(37075),
      fT = NT(37077);
    const kT = new Set(["note"]),
      XT = {
        gunHeadshot: .96,
        bulletShellBounce: .18,
        firstPersonReload: .24,
        thirdPersonReload: .08,
        gunShot: .4
      };
    const UT = {
      stop: () => UT,
      fade: () => UT,
      rate: () => UT,
      stopsAtOnce: () => !1,
      isAlive: () => !1,
      getDurationMs: () => 0,
      getVolume: () => 0,
      getRelativeVolume: () => 0,
      setRelativeVolume: () => UT,
      setPannerAttr: () => UT,
      setPosition: () => UT,
      setMuffle: () => UT
    };
    class lT {
      constructor(TT, wT) {
        this._howl = void 0, this._volumeMultiplier = void 0, this._loadFailed = !1, this._unloaded = !1, this._volumeMultiplier = new GT.h, this._volumeMultiplier.setMultiplierType("globalVolume", wT), this._howl = (0, YT.countDecodesAs)(new rT.Howl({
          src: [...(0, dT.q)(TT).src],
          pool: 15
        }), "sound"), this._howl.once("loaderror", (() => {
          this._loadFailed = !0
        }))
      }
      play() {
        let TT = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const wT = this._howl.play(xT.b);
        TT && this._howl.loop(!0, wT);
        let NT = 1;
        (0, xT.f)(this._howl, this._volumeMultiplier.getTotalMultipliedVal(), wT);
        const dT = {
          stop: () => {
            var TT;
            return null === (TT = this.liveHowl()) || void 0 === TT || TT.stop(wT), dT
          },
          fade: (TT, NT, yT) => {
            var rT;
            return null === (rT = this.liveHowl()) || void 0 === rT || rT.fade(TT, NT, yT, wT), dT
          },
          rate: TT => {
            var NT;
            return null === (NT = this.liveHowl()) || void 0 === NT || NT.rate(TT, wT), dT
          },
          stopsAtOnce: () => this._howl.playing(wT) && !this._howl._playLock,
          isAlive: () => {
            const TT = this._howl._soundById(wT);
            return !this._loadFailed && !!TT && !TT._ended
          },
          getDurationMs: () => this._howl._soundById(wT) ? 1e3 * this._howl.duration(wT) / this._howl.rate(wT) : 0,
          getVolume: () => NT * this._volumeMultiplier.getTotalMultipliedVal(),
          getRelativeVolume: () => NT,
          setRelativeVolume: TT => {
            if (TT > 1) throw new Error("Volume should be <= 1");
            NT = FT.b.get("soundOnFromAd") ? TT : 0;
            const yT = this.liveHowl();
            return yT && (0, xT.f)(yT, Math.min(1, NT * this._volumeMultiplier.getTotalMultipliedVal()), wT), dT
          },
          setPannerAttr: TT => {
            let {
              coneInnerAngle: NT,
              coneOuterAngle: yT = 360,
              coneOuterGain: rT,
              distanceModel: xT,
              maxDistance: YT,
              panningModel: GT,
              refDistance: oT,
              rolloffFactor: VT
            } = TT;
            return this._setPannerAttr({
              id: wT,
              coneInnerAngle: NT,
              coneOuterAngle: yT,
              coneOuterGain: rT,
              distanceModel: xT,
              maxDistance: YT,
              panningModel: GT,
              refDistance: oT,
              rolloffFactor: VT
            }), dT
          },
          setPosition: TT => {
            var NT;
            return null === (NT = this.liveHowl()) || void 0 === NT || NT.pos(TT[2], TT[1], TT[0], wT), dT
          },
          setMuffle: TT => {
            const NT = this.liveHowl();
            return NT && (0, fT.d)(NT, wT, TT), dT
          }
        };
        return dT
      }
      liveHowl() {
        return this._unloaded ? null : this._howl
      }
      loaded() {
        return "loaded" === this._howl.state()
      }
      unloadOnceIdle() {
        (0, xT.h)(this._howl, (() => {
          this._unloaded = !0
        }))
      }
      setGlobalVolume(TT) {
        this._volumeMultiplier.setMultiplierType("globalVolume", TT), this._howl.volume(TT)
      }
      _setPannerAttr(TT) {
        let {
          id: wT,
          coneInnerAngle: NT = 360,
          coneOuterAngle: dT = 360,
          coneOuterGain: yT = 0,
          distanceModel: rT = "inverse",
          maxDistance: xT = 1e3,
          panningModel: YT = "HRTF",
          refDistance: GT = WT.d,
          rolloffFactor: oT = 1
        } = TT;
        const VT = this.liveHowl();
        if (null === VT) return;
        VT.pannerAttr({
          coneOuterAngle: dT
        }, wT);
        const hT = {
          coneInnerAngle: NT,
          coneOuterAngle: dT,
          coneOuterGain: yT,
          distanceModel: rT,
          maxDistance: xT,
          panningModel: YT,
          refDistance: GT,
          rolloffFactor: oT
        };
        VT.pannerAttr(hT, wT)
      }
    }
    const bT = new class {
      constructor() {
        this.stereoSounds = {}, this.spatialSounds = {}, this.spatialVoices = new RT.e, this.idlePreloads = new Set, this.idlePreloadGeneration = 0, BT.h.subscribe("appManagerUpdated|soundVolume", (TT => {
          const wT = Object.values(this.stereoSounds).concat(Object.values(this.spatialSounds));
          for (const NT of wT) NT.setGlobalVolume(TT)
        }))
      }
      play(TT, wT) {
        var NT;
        let rT, xT = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null === (NT = (0, mT.e)()) || void 0 === NT ? void 0 : NT.wZ,
          YT = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : WT.c,
          GT = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : WT.d,
          VT = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
        var BT;
        (0, mT.e)() ? rT = !!Array.isArray(xT) || (0, oT.b)(xT) !== (null === (BT = (0, mT.e)()) || void 0 === BT ? void 0 : BT.wZ): rT = !1;
        const FT = (0, dT.k)(TT),
          ST = this.loadSound(rT ? this.spatialSounds : this.stereoSounds, TT);
        if (!rT) {
          const TT = ST.play(VT);
          return TT.setRelativeVolume(wT), TT
        }
        const AT = (0, mT.e)(),
          DT = Array.isArray(xT) ? xT : AT.lK.XM(xT),
          MT = AT.lK.XM(AT.wZ);
        if (!DT || hT().sqrDist(DT, MT) > YT * YT) return UT;
        let fT;
        if (!VT) {
          if (!this.spatialVoices.admit({
              group: kT.has(FT) ? null : (0, RT.m)(TT),
              loudness: (0, RT.i)(wT, hT().gx(DT, MT), GT),
              startMs: performance.now(),
              getDurationMs: () => {
                var TT, wT;
                return null !== (TT = null === (wT = fT) || void 0 === wT ? void 0 : wT.getDurationMs()) && void 0 !== TT ? TT : 0
              },
              isAlive: () => {
                var TT, wT;
                return null !== (TT = null === (wT = fT) || void 0 === wT ? void 0 : wT.isAlive()) && void 0 !== TT && TT
              },
              canStop: () => {
                var TT, wT;
                return null !== (TT = null === (wT = fT) || void 0 === wT ? void 0 : wT.stopsAtOnce()) && void 0 !== TT && TT
              },
              stop: () => {
                var TT;
                null === (TT = fT) || void 0 === TT || TT.stop()
              }
            })) return UT
        }
        return fT = ST.play(VT), fT.setRelativeVolume(wT), fT.setPannerAttr({
          refDistance: GT
        }), fT.setPosition([DT[0], DT[1] + yT.e.FW * yT.e.playerEyeToHeightRatio, DT[2]]), !VT && (0, uT.i)() && (0, uT.f)(FT, TT, DT[0] - MT[0], DT[2] - MT[2]), fT
      }
      preload(TT) {
        const wT = (0, dT.n)(TT) ? [TT] : (0, dT.r)(TT);
        if (0 === wT.length) throw new Error(`Invalid sound name ${TT} (no sound has it or starts with it)`);
        for (const NT of wT) this.loadSound(this.stereoSounds, NT)
      }
      preloadAtIdle(TT) {
        let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : DT.c;
        const NT = TT.filter((TT => !this.idlePreloads.has(TT)));
        for (const yT of NT) this.idlePreloads.add(yT);
        const dT = this.idlePreloadGeneration;
        (0, AT.b)(NT, {
          ...wT,
          Vd: () => dT !== this.idlePreloadGeneration,
          fetchFile: TT => {
            this.idlePreloads.delete(TT);
            try {
              return this.preload(TT), Promise.resolve()
            } catch (wT) {
              return Promise.reject(wT)
            }
          }
        })
      }
      loadSound(TT, wT) {
        const NT = TT[wT];
        if (NT) return NT;
        const yT = this.makeSound(TT, wT);
        for (const xT of null !== (rT = (0, dT.o)(wT)) && void 0 !== rT ? rT : []) {
          var rT;
          TT[xT] || this.makeSound(TT, xT)
        }
        return yT
      }
      makeSound(TT, wT) {
        (0, DT.f)(wT);
        const NT = new lT(wT, FT.b.get("soundVolume"));
        return TT[wT] = NT, NT
      }
      freeSoundsAfterGame() {
        (0, MT.c)(), this.idlePreloadGeneration++, this.idlePreloads.clear(), this.freeSounds()
      }
      freeSounds() {
        for (const TT of [this.stereoSounds, this.spatialSounds])
          for (const [wT, NT] of Object.entries(TT)) !ST.b.has((0, dT.k)(wT)) && NT.loaded() && (NT.unloadOnceIdle(), delete TT[wT])
      }
    }
  }
};
Object.freeze(modules);
for (const TT in modules) Object.freeze(modules[TT]);