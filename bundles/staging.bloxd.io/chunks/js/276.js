export const id = 276;
export const ids = [274, 276];
export const modules = {
  41684: (ww, Pw, Uw) => {
    Uw.r(Pw), Uw.d(Pw, {
      openTeamRace: () => sP,
      showTeamRaceResult: () => aP
    });
    Uw(4708), Uw(38995), Uw(39004);
    var Fw = Uw(1390),
      Dw = Uw.n(Fw),
      uw = Uw(76),
      jw = Uw(1527),
      pw = Uw(1813),
      ow = Uw(38072),
      Lw = Uw(4214),
      Kw = Uw(1853),
      tw = Uw(3239),
      ew = Uw(1943),
      Qw = (Uw(5205), Uw(2725)),
      hw = Uw(4047),
      Ew = Uw(4881),
      Zw = Uw(2960),
      gw = Uw(2069),
      Ww = Uw(5028),
      nw = Uw(5124),
      sw = Uw(4297),
      aw = Uw(4109),
      Aw = Uw(38953),
      lw = Uw(3248),
      dw = Uw(4665),
      Hw = Uw(1955),
      qw = Uw(7135),
      Mw = Uw(1428);

    function mw(ww, Pw) {
      return ww(`teamRace:team_${Pw}`)
    }

    function fw(ww) {
      return `TeamRaceTeam-${ww}`
    }

    function Bw(ww) {
      let {
        team: Pw
      } = ww;
      const {
        t: Uw
      } = (0, jw.F)();
      return (0, Mw.jsxs)("span", {
        className: Dw()("TeamRaceTeamName", fw(Pw)),
        children: [(0, Mw.jsx)(qw.b, {
          team: Pw
        }), " ", mw(Uw, Pw)]
      })
    }

    function zw(ww) {
      const [Pw, Uw] = ww.teams, Fw = Pw.superGems + Uw.superGems;
      if (Fw <= 0 || Pw.superGems === Uw.superGems) return [50, 50];
      const Dw = Pw.superGems > Uw.superGems,
        [uw, jw] = Dw ? [Pw.superGems, Uw.superGems] : [Uw.superGems, Pw.superGems],
        pw = jw > 0 ? Math.min(Math.ceil(100 * uw / Fw), 99) : 100;
      return Dw ? [pw, 100 - pw] : [100 - pw, pw]
    }

    function Yw(ww) {
      let {
        race: Pw
      } = ww;
      const {
        t: Uw
      } = (0, jw.F)(), [Fw, pw] = Pw.teams, ow = zw(Pw), Lw = ow[0], [Kw, tw] = (0, uw.useState)(50);
      return (0, uw.useEffect)((() => {
        const ww = requestAnimationFrame((() => {
          tw(Lw)
        }));
        return () => {
          cancelAnimationFrame(ww)
        }
      }), [Lw]), (0, Mw.jsxs)("div", {
        className: "TeamRaceVersus",
        children: [(0, Mw.jsx)("div", {
          className: "TeamRaceVersusTeams",
          children: Pw.teams.map(((ww, Fw) => {
            let {
              team: jw
            } = ww;
            return (0, Mw.jsxs)(uw.Fragment, {
              children: [1 === Fw && (0, Mw.jsx)("div", {
                className: "TeamRaceVs",
                children: Uw("teamRace:vs")
              }), (0, Mw.jsxs)("div", {
                className: Dw()("TeamRaceCrest", fw(jw), {
                  TeamRaceCrestOwn: jw === Pw.own.team
                }),
                children: [(0, Mw.jsx)("div", {
                  className: "TeamRaceCrestEmblem",
                  children: (0, Mw.jsx)(qw.b, {
                    team: jw,
                    large: !0
                  })
                }), (0, Mw.jsxs)("div", {
                  className: "TeamRaceCrestText",
                  children: [(0, Mw.jsx)("span", {
                    className: "TeamRaceTeamName",
                    children: mw(Uw, jw)
                  }), (0, Mw.jsx)("span", {
                    className: "TeamRaceShare",
                    children: Uw("teamRace:share", {
                      share: ow[Fw]
                    })
                  })]
                })]
              })]
            }, jw)
          }))
        }), (0, Mw.jsxs)("div", {
          className: Dw()("TeamRaceTugBar", fw(pw.team)),
          role: "img",
          "aria-label": Uw("teamRace:sharesA11y", {
            first: mw(Uw, Fw.team),
            firstShare: ow[0],
            second: mw(Uw, pw.team),
            secondShare: ow[1]
          }),
          children: [(0, Mw.jsx)("div", {
            className: Dw()("TeamRaceTugFill", fw(Fw.team)),
            style: {
              transform: `scaleX(${Kw/100})`
            }
          }), (0, Mw.jsx)("div", {
            className: "TeamRaceTugEdge",
            style: {
              transform: `translateX(${Kw}%)`
            }
          })]
        })]
      })
    }

    function Sw(ww) {
      let {
        race: Pw
      } = ww;
      const {
        t: Uw,
        selectedLanguage: Fw
      } = (0, jw.F)();
      if (Date.now() >= Pw.endsAtMs) {
        const ww = (0, jw.g)(Fw.code, "teamRace:raceOver", Pw.fixAtMs, {
          day: "numeric",
          month: "short"
        });
        return (0, Mw.jsx)("span", {
          className: "TeamRaceOver SmallTextBold",
          children: Uw("teamRace:raceOver", {
            date: ww
          })
        })
      }
      return (0, Mw.jsxs)("span", {
        className: "TeamRaceClock",
        children: [(0, Mw.jsx)(Kw.b, {
          name: "hourglass"
        }), (0, Mw.jsx)(dw.e, {
          toTime: Pw.endsAtMs,
          short: !0
        })]
      })
    }
    const iw = "nova",
      kw = "hands_0";

    function xw(ww) {
      var Pw;
      return null !== (Pw = ww.hyperPack) && void 0 !== Pw ? Pw : null
    }

    function Gw(ww, Pw) {
      return "gloves" === Pw ? {
        pack: xw(ww),
        cut: !1
      } : "boots" === Pw && null !== ww.restPack ? {
        pack: ww.restPack,
        cut: !1
      } : {
        pack: ww.topPack,
        cut: "boots" === Pw
      }
    }

    function vw(ww, Pw) {
      return null === Gw(ww, Pw).pack
    }

    function Cw(ww, Pw) {
      var Uw, Fw;
      if ("gloves" === Pw) {
        var Dw, uw;
        const Pw = xw(ww);
        return null !== (Dw = null === Pw ? null : null === (uw = (0, nw.k)(Pw)) || void 0 === uw ? void 0 : uw.cosmetics) && void 0 !== Dw ? Dw : {
          hands: kw
        }
      }
      const {
        pack: jw,
        cut: pw
      } = Gw(ww, Pw), ow = null !== (Uw = null === jw ? null : null === (Fw = (0, nw.k)(jw)) || void 0 === Fw ? void 0 : Fw.cosmetics) && void 0 !== Uw ? Uw : gw.c[iw].cosmetics;
      return pw ? {
        shoes: ow.shoes
      } : ow
    }

    function yw(ww) {
      var Pw;
      let {
        prizes: Uw,
        piece: Fw,
        className: uw,
        onOpen: pw
      } = ww;
      const {
        t: ow
      } = (0, jw.F)(), {
        pack: Lw,
        cut: tw
      } = Gw(Uw, Fw), ew = "gloves" === Fw ? function(ww) {
        var Pw, Uw;
        const Fw = xw(ww);
        return null !== (Pw = null !== (Uw = null === Fw ? null : (0, Ww.b)(Fw)) && void 0 !== Uw ? Uw : (0, Ww.f)("hands", kw)) && void 0 !== Pw ? Pw : (0, lw.h)(iw)
      }(Uw) : null !== (Pw = null === Lw ? null : (0, Ww.b)(Lw)) && void 0 !== Pw ? Pw : (0, lw.h)(iw), Qw = Dw()("TeamRaceArt", uw, {
        TeamRaceArtFeet: tw
      }), hw = (0, Mw.jsx)("img", {
        src: ew,
        alt: "",
        draggable: !1
      });
      return void 0 === pw ? (0, Mw.jsx)("div", {
        className: Qw,
        children: hw
      }) : (0, Mw.jsxs)("button", {
        type: "button",
        className: Dw()(Qw, "TeamRaceArtButton"),
        "aria-label": ow("teamRace:seePrize"),
        onClick: pw,
        children: [hw, (0, Mw.jsx)(Kw.b, {
          className: "TeamRaceArtZoom",
          name: "magnifying-glass-plus"
        })]
      })
    }

    function Rw(ww, Pw) {
      const {
        topPack: Uw,
        restPack: Fw
      } = ww, Dw = xw(ww);
      return (0, uw.useMemo)((() => ({
        cosmetics: Cw({
          topPack: Uw,
          restPack: Fw,
          hyperPack: Dw
        }, Pw),
        emote: null
      })), [Uw, Fw, Dw, Pw])
    }

    function Ow(ww) {
      let {
        prizes: Pw,
        piece: Uw,
        name: Fw
      } = ww;
      const Dw = Rw(Pw, Uw);
      return (0, Mw.jsx)("div", {
        className: "TeamRaceArt TeamRaceHeroArt TeamRaceHeroWorn",
        role: "img",
        "aria-label": Fw,
        children: (0, Mw.jsx)(Aw.c, {
          outfit: Dw,
          fallback: (0, Mw.jsx)(yw, {
            prizes: Pw,
            piece: Uw,
            className: "TeamRaceHeroWornFallback"
          })
        })
      })
    }

    function Tw(ww, Pw) {
      return "gloves" === Pw || "boots" === Pw && (null !== ww.restPack || null === ww.topPack)
    }

    function Jw(ww) {
      let {
        prizes: Pw,
        piece: Uw,
        reveal: Fw = !1,
        onOpen: pw,
        name: ow = "",
        children: Lw
      } = ww;
      const {
        t: Kw
      } = (0, jw.F)(), tw = (0, uw.useRef)(null);
      return (0, Hw.c)(tw), (0, Mw.jsxs)("div", {
        className: Dw()("TeamRaceHero", {
          TeamRaceHeroReveal: Fw
        }),
        children: [(0, Mw.jsx)("div", {
          ref: tw,
          className: "TeamRaceRays",
          "aria-hidden": !0
        }), Fw && (0, Mw.jsx)(Vw, {}), Fw && Tw(Pw, Uw) ? (0, Mw.jsx)(Ow, {
          prizes: Pw,
          piece: Uw,
          name: ow
        }) : (0, Mw.jsx)(yw, {
          prizes: Pw,
          piece: Uw,
          className: "TeamRaceHeroArt",
          onOpen: pw
        }), vw(Pw, Uw) && (0, Mw.jsx)("div", {
          className: "TeamRaceArtComing SmallTextBold",
          children: Kw("teamRace:artComingSoon")
        }), Lw]
      })
    }

    function Vw() {
      return (0, Mw.jsx)("div", {
        className: "TeamRaceBurst",
        "aria-hidden": !0,
        children: Array.from({
          length: 8
        }, ((ww, Pw) => (0, Mw.jsx)("span", {
          style: {
            transform: `rotate(${45*Pw}deg)`
          }
        }, Pw)))
      })
    }

    function rw(ww) {
      let {
        team: Pw
      } = ww;
      const {
        t: Uw
      } = (0, jw.F)();
      return (0, Mw.jsxs)("span", {
        className: Dw()("TeamRaceBadge", fw(Pw)),
        children: [(0, Mw.jsx)(Kw.b, {
          name: "award"
        }), Uw("teamRace:profileBadge")]
      })
    }

    function Iw(ww) {
      return "rest" === ww ? "boots" : "skin"
    }

    function Xw(ww, Pw, Uw) {
      return "gloves" === Uw ? function(ww, Pw) {
        return null === Pw ? ww("teamRace:skinGloves") : (0, aw.l)(Pw)
      }(ww, xw(Pw)) : "boots" === Uw ? function(ww, Pw) {
        return null === Pw ? ww("teamRace:skinBoots") : (0, aw.l)(Pw)
      }(ww, Pw.restPack) : function(ww, Pw) {
        return null === Pw ? ww("teamRace:fullSkin") : (0, aw.l)(Pw)
      }(ww, Pw.topPack)
    }
    const Nw = "\0";

    function bw(ww) {
      let {
        labelKey: Pw,
        gems: Uw,
        options: Fw
      } = ww;
      const {
        t: Dw
      } = (0, jw.F)(), [uw, pw = ""] = Dw(Pw, {
        ...Fw,
        gems: Nw
      }).split(Nw).map((ww => ww.replace(/^ | $/g, "\xa0")));
      return (0, Mw.jsxs)(Mw.Fragment, {
        children: [uw, void 0 === Uw ? (0, Mw.jsx)(sw.i, {}) : (0, Mw.jsx)(sw.e, {
          amount: Uw
        }), pw]
      })
    }

    function wP(ww, Pw) {
      return null !== Pw && Pw <= ww.topPlaces ? "top" : null !== Pw && Pw <= ww.prizePlaces ? "skin" : "rest"
    }

    function PP(ww) {
      let {
        race: Pw,
        team: Uw,
        openPrize: Fw
      } = ww;
      const {
        t: Dw
      } = (0, jw.F)(), uw = Pw.prizes[Uw], pw = mw(Dw, Uw), ow = null === Pw.result && Pw.own.team === Uw && Pw.own.superGems > 0 ? Iw(wP(Pw, Pw.own.place)) : null, Lw = [{
        piece: "skin",
        title: Dw("teamRace:topPlayers", {
          places: Pw.prizePlaces,
          team: pw
        })
      }, {
        piece: "boots",
        title: Dw("teamRace:everyoneElse")
      }];
      return (0, Mw.jsxs)("div", {
        className: "TeamRacePrizeShow",
        children: [(0, Mw.jsx)(Jw, {
          prizes: uw,
          piece: "skin",
          onOpen: () => {
            Fw("skin")
          },
          children: (0, Mw.jsxs)("div", {
            className: "TeamRaceHeroLabel SmallTextBold",
            children: [(0, Mw.jsx)(qw.b, {
              team: Uw
            }), " ", Dw("teamRace:ifTeamWins", {
              team: pw
            })]
          })
        }), (0, Mw.jsx)("div", {
          className: "TeamRaceTiers",
          children: Lw.map((ww => {
            let {
              piece: Pw,
              title: Uw
            } = ww;
            return (0, Mw.jsx)(UP, {
              prizes: uw,
              piece: Pw,
              title: Uw,
              own: ow === Pw,
              onOpen: Fw
            }, Pw)
          }))
        })]
      })
    }

    function UP(ww) {
      let {
        prizes: Pw,
        piece: Uw,
        title: Fw,
        own: uw = !1,
        className: pw,
        onOpen: ow
      } = ww;
      const {
        t: Lw
      } = (0, jw.F)(), tw = Xw(Lw, Pw, Uw);
      return (0, Mw.jsxs)("button", {
        type: "button",
        className: Dw()("TeamRaceTier", `TeamRaceTier-${Uw}`, pw, {
          TeamRaceTierOwn: uw
        }),
        "aria-label": `${Fw}: ${tw}. ${Lw("teamRace:seePrize")}`,
        onClick: () => {
          ow(Uw)
        },
        children: [(0, Mw.jsx)(yw, {
          prizes: Pw,
          piece: Uw
        }), (0, Mw.jsxs)("div", {
          className: "TeamRaceTierText",
          children: [(0, Mw.jsx)("span", {
            className: "TeamRaceTierRank SmallTextBold",
            children: Fw
          }), (0, Mw.jsx)("span", {
            className: "TeamRaceTierPrize",
            children: tw
          })]
        }), (0, Mw.jsx)(Kw.b, {
          className: "TeamRaceTierZoom",
          name: "magnifying-glass-plus"
        }), uw && (0, Mw.jsx)("span", {
          className: "TeamRaceTierYou SmallTextBold",
          children: Lw("teamRace:you")
        })]
      })
    }

    function FP(ww) {
      var Pw;
      let {
        race: Uw,
        close: Fw
      } = ww;
      (0, Qw.usePurchasesAllowed)(), (0, Ew.h)();
      const Dw = null !== (Pw = Uw.hyperBonus) && void 0 !== Pw ? Pw : null;
      return null === Dw || Date.now() >= Uw.endsAtMs ? null : Dw.subscribed ? (0, Mw.jsx)("div", {
        className: "TeamRaceHyperLine",
        children: (0, Mw.jsx)(bw, {
          labelKey: "teamRace:hyperYours",
          gems: Dw.dailySuperGems
        })
      }) : (0, hw.j)() && (0, Qw.subscriptionsSold)() ? (0, Mw.jsx)(Zw.c, {
        className: "HyperRankOneOff TeamRaceHyperLine",
        analyticsClick: {
          id: "team_race.hyper_rank_subscribe"
        },
        onClick: () => {
          Fw(), (0, hw.s)(void 0, "teamRaceHyperRank")
        },
        children: (0, Mw.jsx)(bw, {
          labelKey: "teamRace:hyperAdds",
          gems: Dw.dailySuperGems
        })
      }) : null
    }

    function DP(ww) {
      let {
        prizes: Pw,
        openPrize: Uw
      } = ww;
      const {
        t: Fw
      } = (0, jw.F)();
      return (0, Mw.jsx)(UP, {
        prizes: Pw,
        piece: "gloves",
        title: Fw("teamRace:hyperPiece"),
        className: "TeamRaceHyperPiece",
        onOpen: Uw
      })
    }
    var uP = Uw(1951),
      jP = Uw(4950),
      pP = Uw(5074);

    function oP(ww) {
      let {
        race: Pw,
        team: Uw,
        piece: Fw,
        back: uw
      } = ww;
      const {
        t: pw
      } = (0, jw.F)(), ow = Pw.prizes[Uw], Lw = mw(pw, Uw), tw = Rw(ow, Fw);
      return (0, Mw.jsxs)("div", {
        className: "PremiumCurrencyPurchase TeamRace TeamRacePrizeDetail",
        children: [(0, Mw.jsx)("div", {
          className: "PremiumCurrencyPurchaseTitle SmallTextBold",
          children: Xw(pw, ow, Fw)
        }), (0, Mw.jsxs)("div", {
          className: "TeamRacePrizeDetailStage",
          children: [(0, Mw.jsx)(Aw.c, {
            outfit: tw
          }), vw(ow, Fw) && (0, Mw.jsx)("div", {
            className: "TeamRaceArtComing SmallTextBold",
            children: pw("teamRace:artComingSoon")
          })]
        }), null === Pw.result && (0, Mw.jsxs)("div", {
          className: "TeamRacePrizeDetailWho SmallTextBold",
          children: ["boots" === Fw && pw("teamRace:bootsGoTo", {
            team: Lw
          }), "skin" === Fw && pw("teamRace:skinGoesTo", {
            team: Lw,
            places: Pw.prizePlaces
          }), "skin" === Fw && (0, Mw.jsxs)("span", {
            className: Dw()("TeamRacePrizeDetailBadge", fw(Uw)),
            children: [(0, Mw.jsx)(Kw.b, {
              className: "TeamRacePrizeDetailBadgeIcon",
              name: "award"
            }), (0, Mw.jsxs)("span", {
              className: "TeamRacePrizeDetailBadgeText",
              children: [(0, Mw.jsx)("span", {
                className: "TeamRacePrizeDetailBadgeName",
                children: pw("teamRace:profileBadge")
              }), pw("teamRace:badgeGoesTo", {
                team: Lw,
                places: Pw.topPlaces
              })]
            })]
          })]
        }), (0, Mw.jsx)(ew.W, {
          className: "TeamRaceAction",
          onClick: uw,
          children: pw("teamRace:back")
        })]
      })
    }

    function LP(ww, Pw) {
      const [Uw, Fw] = (0, uw.useState)(null);
      return [null === Uw ? null : (0, Mw.jsx)(oP, {
        race: ww,
        team: Uw.team,
        piece: Uw.piece,
        back: () => {
          Fw(null)
        }
      }), function(ww) {
        Fw({
          team: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Pw,
          piece: ww
        })
      }]
    }

    function KP(ww) {
      let {
        race: Pw
      } = ww;
      const {
        t: Uw
      } = (0, jw.F)(), {
        team: Fw,
        place: Dw,
        prizeCutoff: uw,
        superGems: pw
      } = Pw.own, ow = mw(Uw, Fw);
      if (null !== Pw.result) return null;
      if (pw > 0 && "rest" !== wP(Pw, Dw) || null === uw) return null;
      const Lw = Math.max(uw - pw + 1, 1);
      return (0, Mw.jsx)("span", {
        className: "TeamRaceStanding",
        children: (0, Mw.jsx)(bw, {
          labelKey: "teamRace:gemsToTopPlayers",
          gems: Lw,
          options: {
            team: ow,
            places: Pw.prizePlaces
          }
        })
      })
    }
    const tP = -1,
      eP = ["gold", "silver", "bronze"];

    function QP(ww) {
      let {
        race: Pw,
        team: Uw,
        row: Fw,
        rowKey: uw,
        open: pw,
        toggle: ow,
        openPrize: Lw,
        rowRef: tw
      } = ww;
      const {
        t: ew
      } = (0, jw.F)(), {
        place: Qw,
        superGems: hw,
        isOwn: Ew,
        player: Zw
      } = Fw, gw = wP(Pw, Qw), Ww = null !== Qw && Qw <= eP.length ? eP[Qw - 1] : null, nw = null === Pw.result, aw = Iw(gw), Aw = Pw.prizes[Uw], lw = mw(ew, Uw), dw = Dw()("SeasonGiftingRow", {
        SeasonGiftingRowOwn: Ew,
        SeasonGiftingOwnRow: null === Zw
      }), Hw = (0, Mw.jsxs)(Mw.Fragment, {
        children: [(0, Mw.jsx)("span", {
          className: Dw()("SeasonGiftingRank", {
            TeamRaceMedal: null !== Ww
          }, null !== Ww && `TeamRaceMedal-${Ww}`),
          children: null === Qw ? "-" : Qw.toLocaleString()
        }), null === Zw ? (0, Mw.jsx)("span", {
          className: "SeasonGiftingPlayer",
          children: ew("teamRace:you")
        }) : (0, Mw.jsx)("div", {
          className: "SeasonGiftingPlayer",
          children: (0, Mw.jsx)(jP.c, {
            playerSocialPreview: {
              ...Zw,
              location: {
                status: "offline"
              }
            },
            showLocation: !1,
            opensProfileCard: !nw
          })
        }), (0, Mw.jsx)(sw.e, {
          className: "SeasonGiftingRowGems SmallTextBold",
          amount: hw
        })]
      });
      return (0, Mw.jsxs)("li", {
        ref: tw,
        className: Dw()("TeamRaceRow", {
          TeamRaceRowOpen: pw,
          TeamRaceRowBadgePlace: "top" === gw,
          TeamRaceRowLastBadgePlace: Qw === Pw.topPlaces
        }),
        children: [nw ? (0, Mw.jsx)("button", {
          type: "button",
          className: Dw()(dw, "TeamRaceRowButton"),
          "aria-expanded": pw,
          onClick: () => {
            ow(uw)
          },
          children: Hw
        }) : (0, Mw.jsx)("div", {
          className: dw,
          children: Hw
        }), nw && pw && (0, Mw.jsxs)("div", {
          className: "TeamRaceRowPrize",
          children: [(0, Mw.jsx)(yw, {
            prizes: Aw,
            piece: aw,
            onOpen: () => {
              Lw(aw, Uw)
            }
          }), (0, Mw.jsxs)("div", {
            className: "TeamRaceRowPrizeText",
            children: [(0, Mw.jsx)("span", {
              className: "TeamRaceRowPrizeName SmallTextBold",
              children: Xw(ew, Aw, aw)
            }), "top" === gw && (0, Mw.jsxs)("span", {
              className: "TeamRaceRowPrizeBadge SmallTextBold",
              children: [(0, Mw.jsx)(Kw.b, {
                name: "award"
              }), " ", ew("teamRace:profileBadge")]
            }), (0, Mw.jsx)("span", {
              className: "TeamRaceRowPrizeWho",
              children: "rest" === gw ? ew("teamRace:bootsGoTo", {
                team: lw
              }) : ew("teamRace:skinGoesTo", {
                team: lw,
                places: "top" === gw ? Pw.topPlaces : Pw.prizePlaces
              })
            }), "top" === gw && (0, Mw.jsx)("span", {
              className: "TeamRaceRowPrizeWho",
              children: ew("teamRace:badgeEitherWay", {
                team: lw,
                places: Pw.topPlaces
              })
            })]
          })]
        })]
      })
    }

    function hP(ww) {
      let {
        race: Pw,
        teamState: Uw,
        share: Fw,
        lists: pw,
        shown: ow,
        openPrize: Lw,
        openKey: Kw,
        setOpenKey: tw,
        scrollMemory: ew
      } = ww;
      const {
        t: Qw
      } = (0, jw.F)(), {
        team: hw,
        top: Ew
      } = Uw, Zw = ww => {
        tw(hw, Kw === ww ? null : ww)
      }, gw = "loaded" === pw, Ww = gw && Ew.some((ww => ww.isOwn)), nw = gw && Pw.own.team === hw && !Ww && Pw.own.superGems > 0, sw = (0, uw.useRef)(null), aw = (0, uw.useRef)(null), Aw = (0, uw.useRef)(!1);
      return (0, uw.useEffect)((() => {
        const ww = sw.current,
          Pw = aw.current;
        if (Aw.current || null === ww || 0 === ww.clientHeight) return;
        const Uw = ew[hw];
        null !== Uw ? (ww.scrollTop = Uw, Aw.current = !0) : null !== Pw && (ww.scrollTop = Pw.offsetTop - ww.offsetTop - ww.clientHeight / 2, Aw.current = !0)
      }), [Ww, ow, gw, ew, hw]), (0, Mw.jsxs)("section", {
        className: Dw()("SeasonGiftingCard SeasonGiftingLeaderboard TeamRaceList", fw(hw)),
        children: [(0, Mw.jsxs)("h2", {
          className: "SeasonGiftingCardTitle",
          children: [(0, Mw.jsx)(Bw, {
            team: hw
          }), (0, Mw.jsx)("span", {
            className: "TeamRaceListShare",
            children: Qw("teamRace:share", {
              share: Fw
            })
          })]
        }), !gw && (0, Mw.jsx)("div", {
          className: "SeasonGiftingStatus",
          children: "error" === pw ? Qw("teamRace:leaderboardError") : (0, Mw.jsx)(uP.d, {})
        }), gw && 0 === Ew.length && !nw && (0, Mw.jsx)("p", {
          className: "SeasonGiftingLeaderboardEmpty",
          children: Qw("teamRace:noScoreYet")
        }), gw && Ew.length > 0 && (0, Mw.jsx)("ol", {
          ref: sw,
          className: "SeasonGiftingRows",
          onScroll: ww => {
            ew[hw] = ww.currentTarget.scrollTop
          },
          children: Ew.map((ww => (0, Mw.jsx)(QP, {
            race: Pw,
            team: hw,
            row: {
              place: ww.place,
              superGems: ww.superGems,
              isOwn: ww.isOwn,
              player: ww.player
            },
            rowKey: ww.place,
            open: Kw === ww.place,
            toggle: Zw,
            openPrize: Lw,
            rowRef: ww.isOwn ? aw : void 0
          }, ww.place)))
        }), nw && (0, Mw.jsxs)("div", {
          className: "TeamRaceOwnStanding",
          children: [(0, Mw.jsx)("ol", {
            className: "SeasonGiftingRows TeamRaceOwnRows",
            children: (0, Mw.jsx)(QP, {
              race: Pw,
              team: hw,
              row: {
                place: Pw.own.place,
                superGems: Pw.own.superGems,
                isOwn: !0,
                player: null
              },
              rowKey: tP,
              open: Kw === tP,
              toggle: Zw,
              openPrize: Lw
            })
          }), (0, Mw.jsx)(KP, {
            race: Pw
          })]
        })]
      })
    }

    function EP(ww) {
      let {
        race: Pw,
        lists: Uw
      } = ww;
      const {
        t: Fw
      } = (0, jw.F)(), [pw, ow] = (0, uw.useState)(Pw.own.team), [Lw, Kw] = LP(Pw, Pw.own.team), [tw, ew] = (0, uw.useState)({
        sun: null,
        moon: null
      }), Qw = (ww, Pw) => {
        ew((Uw => ({
          ...Uw,
          [ww]: Pw
        })))
      }, hw = (0, uw.useRef)({
        sun: null,
        moon: null
      }), Ew = zw(Pw);
      return null !== Lw ? Lw : (0, Mw.jsxs)("div", {
        className: "PremiumCurrencyPurchase TeamRace TeamRaceLeaderboard",
        children: [(0, Mw.jsxs)("div", {
          className: "TeamRaceHead",
          children: [(0, Mw.jsx)("div", {
            className: "PremiumCurrencyPurchaseTitle SmallTextBold",
            children: Fw("teamRace:leaderboard")
          }), null === Pw.result && (0, Mw.jsx)(Sw, {
            race: Pw
          })]
        }), (0, Mw.jsx)(pP.c, {
          className: "TeamRaceTabs",
          ariaLabel: Fw("teamRace:teamTabs"),
          value: pw,
          onChange: ow,
          options: Pw.teams.map(((ww, Pw) => {
            let {
              team: Uw
            } = ww;
            return {
              value: Uw,
              label: (0, Mw.jsxs)(Mw.Fragment, {
                children: [(0, Mw.jsx)(Bw, {
                  team: Uw
                }), " ", Fw("teamRace:share", {
                  share: Ew[Pw]
                })]
              })
            }
          }))
        }), (0, Mw.jsx)("div", {
          className: "SeasonGifting TeamRaceLists",
          children: Pw.teams.map(((ww, Fw) => (0, Mw.jsx)("div", {
            className: Dw()("TeamRaceListSlot", {
              TeamRaceListShown: ww.team === pw
            }),
            children: (0, Mw.jsx)(hP, {
              race: Pw,
              teamState: ww,
              share: Ew[Fw],
              lists: Uw,
              shown: ww.team === pw,
              openPrize: Kw,
              openKey: tw[ww.team],
              setOpenKey: Qw,
              scrollMemory: hw.current
            })
          }, ww.team)))
        })]
      })
    }
    var ZP = Uw(7144),
      gP = Uw(7153);

    function WP(ww) {
      (0, uw.useEffect)((() => {
        ww && ow.soundManager.play("exp_levelup", .6)
      }), [ww])
    }

    function nP(ww) {
      let Pw = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      pw.NotificationProvider.showCustomPopup({
        body: ww,
        middleScreenPopupClassName: Dw()("PremiumCurrencyPurchasePopup TeamRacePopup", {
          TeamRacePopupWide: Pw
        }),
        unlockPointerKey: "teamRace"
      })
    }

    function sP(ww, Pw) {
      null !== ww.result ? ((0, ZP.g)("result", ww.raceId, Pw), aP(ww, ww.result, !0)) : (0, ZP.c)("intro", ww.raceId, Pw) ? AP(ww) : ((0, ZP.g)("intro", ww.raceId, Pw), nP((Pw => (0, Mw.jsx)(dP, {
        race: ww,
        close: Pw
      }))))
    }

    function aP(ww, Pw) {
      let Uw = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      nP((Fw => (0, Mw.jsx)(fP, {
        race: ww,
        result: Pw,
        close: Fw,
        sting: Uw
      })))
    }

    function AP(ww) {
      nP((Pw => (0, Mw.jsx)(MP, {
        opened: ww,
        close: Pw
      })))
    }

    function lP(ww) {
      let {
        opened: Pw
      } = ww;
      const Uw = (0, gP.e)(!0, !0),
        Fw = "loaded" === Uw.status && Uw.race.raceId === Pw.raceId;
      return (0, Mw.jsx)(EP, {
        race: Fw ? Uw.race : Pw,
        lists: Fw ? "loaded" : "loading" === Uw.status ? "loading" : "error"
      })
    }

    function dP(ww) {
      let {
        race: Pw,
        close: Uw
      } = ww;
      const {
        t: Fw,
        selectedLanguage: uw
      } = (0, jw.F)(), pw = Pw.own.team, ow = mw(Fw, pw), [Lw, Kw] = LP(Pw, pw);
      if (WP(!0), null !== Lw) return Lw;
      const tw = ww => (0, jw.g)(uw.code, "teamRace:dates", ww, {
        day: "numeric",
        month: "short"
      });
      return (0, Mw.jsxs)("div", {
        className: "PremiumCurrencyPurchase TeamRace",
        children: [(0, Mw.jsx)("div", {
          className: "TeamRaceKicker SmallTextBold",
          children: Fw("teamRace:dates", {
            from: tw(Pw.startsAtMs),
            to: tw(Pw.endsAtMs)
          })
        }), (0, Mw.jsxs)("div", {
          className: Dw()("TeamRaceReveal", fw(pw)),
          children: [(0, Mw.jsxs)("div", {
            className: "TeamRaceRevealEmblem",
            children: [(0, Mw.jsx)(Vw, {}), (0, Mw.jsx)(qw.b, {
              team: pw,
              large: !0
            })]
          }), (0, Mw.jsx)("div", {
            className: "PremiumCurrencyPurchaseTitle SmallTextBold TeamRaceOwnTeam",
            children: Fw("teamRace:yourTeam", {
              team: ow
            })
          })]
        }), (0, Mw.jsx)(Yw, {
          race: Pw
        }), (0, Mw.jsx)("div", {
          className: "TeamRaceLine TeamRaceMostWins SmallTextBold",
          children: (0, Mw.jsx)(bw, {
            labelKey: "teamRace:mostWins"
          })
        }), (0, Mw.jsx)("div", {
          className: "TeamRaceLine",
          children: Fw("teamRace:howItScores", {
            team: ow
          })
        }), (0, Mw.jsx)(PP, {
          race: Pw,
          team: pw,
          openPrize: Kw
        }), (0, Mw.jsx)(ew.n, {
          className: "TeamRaceAction",
          onClick: () => {
            Uw(), AP(Pw)
          },
          children: Fw("teamRace:letsGo")
        })]
      })
    }

    function HP(ww) {
      let {
        race: Pw,
        close: Uw,
        from: Fw
      } = ww;
      const {
        t: Dw
      } = (0, jw.F)();
      return (0, Mw.jsxs)(ew.W, {
        className: "TeamRaceLeaderboardLink",
        analyticsClick: {
          id: "team_race.leaderboard",
          value: Fw
        },
        onClick: () => {
          Uw(),
            function(ww) {
              nP((() => (0, Mw.jsx)(lP, {
                opened: ww
              })), !0)
            }(Pw)
        },
        children: [(0, Mw.jsx)(Kw.b, {
          name: "ranking-star"
        }), " ", Dw("teamRace:leaderboard")]
      })
    }

    function qP(ww) {
      let {
        race: Pw,
        close: Uw
      } = ww;
      const {
        t: Fw
      } = (0, jw.F)(), {
        team: uw,
        superGems: pw,
        place: ow
      } = Pw.own, Lw = mw(Fw, uw);
      return (0, Mw.jsxs)("div", {
        className: Dw()("TeamRaceYou SmallTextBold", fw(uw)),
        children: [(0, Mw.jsxs)("span", {
          className: "TeamRaceYouScore",
          children: [(0, Mw.jsx)(qw.b, {
            team: uw
          }), 0 === pw && Fw("teamRace:yourTeam", {
            team: Lw
          }), pw > 0 && (0, Mw.jsxs)(Mw.Fragment, {
            children: [(0, Mw.jsx)(bw, {
              labelKey: "teamRace:yourScore",
              gems: pw
            }), null !== ow && (0, Mw.jsx)("span", {
              className: "TeamRacePlace",
              children: Fw("teamRace:placeOnTeam", {
                place: ow.toLocaleString(),
                team: Lw
              })
            })]
          })]
        }), (0, Mw.jsx)(HP, {
          race: Pw,
          close: Uw,
          from: "panel"
        }), (0, Mw.jsx)(KP, {
          race: Pw
        })]
      })
    }

    function MP(ww) {
      let {
        opened: Pw,
        close: Uw
      } = ww;
      const {
        t: Fw
      } = (0, jw.F)(), Dw = function(ww) {
        const Pw = (0, gP.e)(!0);
        return "loaded" === Pw.status && Pw.race.raceId === ww.raceId ? Pw.race : ww
      }(Pw), [uw, pw] = LP(Dw, Dw.own.team);
      return null !== uw ? uw : (0, Mw.jsxs)("div", {
        className: "PremiumCurrencyPurchase TeamRace",
        children: [(0, Mw.jsxs)("div", {
          className: "TeamRaceHead",
          children: [(0, Mw.jsx)("div", {
            className: "PremiumCurrencyPurchaseTitle SmallTextBold",
            children: Fw("teamRace:title")
          }), (0, Mw.jsx)(Sw, {
            race: Dw
          })]
        }), (0, Mw.jsx)(Yw, {
          race: Dw
        }), (0, Mw.jsx)("div", {
          className: "TeamRaceLine TeamRaceMostWins SmallTextBold",
          children: (0, Mw.jsx)(bw, {
            labelKey: "teamRace:mostWins"
          })
        }), (0, Mw.jsx)(qP, {
          race: Dw,
          close: Uw
        }), (0, Mw.jsx)(PP, {
          race: Dw,
          team: Dw.own.team,
          openPrize: pw
        }), Date.now() < Dw.endsAtMs && (0, Mw.jsx)(ew.n, {
          className: "TeamRaceAction",
          analyticsClick: {
            id: "team_race.open_store"
          },
          onClick: () => {
            Uw(), (0, tw.t)({
              mode: "self",
              source: "teamRace"
            })
          },
          children: Fw("teamRace:openStore")
        }), (0, Mw.jsx)(FP, {
          race: Dw,
          close: Uw
        })]
      })
    }

    function mP(ww) {
      let {
        race: Pw,
        result: Uw,
        className: Fw
      } = ww;
      const {
        t: uw
      } = (0, jw.F)(), {
        team: pw,
        superGems: ow,
        place: Lw
      } = Pw.own, Kw = Uw.winningTeam === pw && "top" !== Uw.ownPrize && "skin" !== Uw.ownPrize && null !== Lw && Lw <= Pw.prizePlaces, tw = null !== Lw && !Kw;
      return (0, Mw.jsxs)("span", {
        className: Dw()("TeamRaceFinalScore", Fw, fw(pw)),
        children: [(0, Mw.jsx)(bw, {
          labelKey: "teamRace:yourScore",
          gems: ow
        }), tw && (0, Mw.jsx)("span", {
          className: "TeamRacePlace",
          children: uw("teamRace:placeOnTeam", {
            place: Lw.toLocaleString(),
            team: mw(uw, pw)
          })
        })]
      })
    }

    function fP(ww) {
      let {
        race: Pw,
        result: Uw,
        close: Fw,
        sting: uw
      } = ww;
      const {
        t: pw
      } = (0, jw.F)(), {
        winningTeam: ow,
        ownPrize: tw,
        restPrizeTo: Qw
      } = Uw, {
        team: hw,
        superGems: Ew
      } = Pw.own, Zw = ow === hw, gw = Pw.prizes[hw], Ww = mw(pw, hw), nw = Iw(null !== tw && void 0 !== tw ? tw : "skin"), sw = Xw(pw, gw, nw), aw = null === tw ? null : "rest" === tw ? gw.restPack : gw.topPack, Aw = "rest" === tw && !0 === Uw.ownHyperPiece, [lw, dw] = LP(Pw, hw);
      return WP(uw && null !== tw), null !== lw ? lw : (0, Mw.jsxs)("div", {
        className: Dw()("PremiumCurrencyPurchase TeamRace", {
          TeamRaceLost: !Zw,
          TeamRaceWithHyperPiece: Aw
        }),
        children: [(0, Mw.jsxs)("div", {
          className: Dw()("PremiumCurrencyPurchaseTitle SmallTextBold TeamRaceOwnTeam TeamRaceResultTitle", fw(ow)),
          children: [Zw && (0, Mw.jsxs)(Mw.Fragment, {
            children: [(0, Mw.jsx)(Kw.b, {
              name: "trophy"
            }), " ", pw("teamRace:won", {
              team: Ww
            })]
          }), !Zw && (0, Mw.jsxs)(Mw.Fragment, {
            children: [(0, Mw.jsx)(qw.b, {
              team: ow
            }), " ", pw("teamRace:otherTeamWon", {
              team: mw(pw, ow)
            })]
          })]
        }), null !== tw && (0, Mw.jsxs)(Jw, {
          prizes: gw,
          piece: nw,
          reveal: !0,
          name: sw,
          onOpen: () => {
            dw(nw)
          },
          children: [(0, Mw.jsx)("div", {
            className: "TeamRaceHeroLabel SmallTextBold",
            children: pw("teamRace:youGot")
          }), (0, Mw.jsx)("div", {
            className: "TeamRaceHeroName",
            children: sw
          }), "top" === tw && (0, Mw.jsx)(rw, {
            team: hw
          }), Ew > 0 && (0, Mw.jsx)(mP, {
            className: "TeamRaceHeroScore",
            race: Pw,
            result: Uw
          })]
        }), Aw && (0, Mw.jsx)(DP, {
          prizes: gw,
          openPrize: dw
        }), (0, Mw.jsx)(Yw, {
          race: Pw
        }), Zw && null === tw && (0, Mw.jsx)("div", {
          className: "TeamRaceLine",
          children: pw("spentDuringRace" === Qw ? "teamRace:notQualifiedScored" : "teamRace:notQualifiedOpened", {
            team: Ww
          })
        }), !Zw && (0, Mw.jsx)("div", {
          className: "TeamRaceLine",
          children: pw("teamRace:lostThanks", {
            team: Ww
          })
        }), !Zw && Ew > 0 && (0, Mw.jsx)(mP, {
          className: "TeamRaceLine",
          race: Pw,
          result: Uw
        }), !Zw && (0, Mw.jsx)("div", {
          className: "TeamRaceLine TeamRaceMuted",
          children: pw("teamRace:lostNoPrize")
        }), !Zw && Uw.ownBadge && (0, Mw.jsxs)("div", {
          className: "TeamRaceLine TeamRaceLostBadge",
          children: [(0, Mw.jsx)(rw, {
            team: hw
          }), pw("teamRace:lostBadge", {
            team: Ww,
            places: Pw.topPlaces
          })]
        }), (0, Mw.jsxs)("div", {
          className: "TeamRaceActions",
          children: [(0, Mw.jsx)(HP, {
            race: Pw,
            close: Fw,
            from: "result"
          }), (0, Mw.jsx)(ew.n, {
            className: "TeamRaceAction",
            analyticsClick: null !== aw ? {
              id: "team_race.wear_it",
              value: null !== tw && void 0 !== tw ? tw : void 0
            } : void 0,
            onClick: () => {
              Fw(), null !== aw && (0, Lw.e)("packGranted")
            },
            children: pw(null !== aw ? "teamRace:wearIt" : "general:ok")
          })]
        })]
      })
    }
  },
  38082: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      b: () => Dw
    });
    var Fw = Uw(3381);

    function Dw(ww) {
      return ww === (0, Fw.f)().gC ? (0, Fw.f)().nC : ww
    }
  },
  38072: (ww, Pw, Uw) => {
    Uw.r(Pw), Uw.d(Pw, {
      soundManager: () => Mw,
      soundVolumes: () => dw
    });
    var Fw = Uw(12782),
      Dw = Uw(958),
      uw = Uw(7858),
      jw = Uw(12773),
      pw = Uw(38075),
      ow = Uw(38136),
      Lw = Uw(38082),
      Kw = Uw(478),
      tw = Uw.n(Kw),
      ew = Uw(3381),
      Qw = Uw(38132),
      hw = Uw(25),
      Ew = Uw(18),
      Zw = Uw(38086),
      gw = Uw(38091),
      Ww = Uw(38096),
      nw = Uw(38098),
      sw = Uw(38113),
      aw = Uw(38115),
      Aw = Uw(38123);
    const lw = new Set(["note"]),
      dw = {
        gunHeadshot: .96,
        bulletShellBounce: .18,
        firstPersonReload: .24,
        thirdPersonReload: .08,
        gunShot: .4
      };
    const Hw = {
      stop: () => Hw,
      fade: () => Hw,
      rate: () => Hw,
      stopsAtOnce: () => !1,
      isAlive: () => !1,
      getDurationMs: () => 0,
      getVolume: () => 0,
      getRelativeVolume: () => 0,
      setRelativeVolume: () => Hw,
      setPannerAttr: () => Hw,
      setPosition: () => Hw,
      setMuffle: () => Hw
    };
    class qw {
      constructor(ww, Pw) {
        this._howl = void 0, this._volumeMultiplier = void 0, this._loadFailed = !1, this._unloaded = !1, this._volumeMultiplier = new ow.i, this._volumeMultiplier.setMultiplierType("globalVolume", Pw), this._howl = (0, pw.countDecodesAs)(new uw.Howl({
          src: [...(0, Fw.r)(ww).src],
          pool: 15
        }), "sound"), this._howl.once("loaderror", (() => {
          this._loadFailed = !0
        }))
      }
      play() {
        let ww = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const Pw = this._howl.play(jw.c);
        ww && this._howl.loop(!0, Pw);
        let Uw = 1;
        (0, jw.g)(this._howl, this._volumeMultiplier.getTotalMultipliedVal(), Pw);
        const Fw = {
          stop: () => {
            var ww;
            return null === (ww = this.liveHowl()) || void 0 === ww || ww.stop(Pw), Fw
          },
          fade: (ww, Uw, Dw) => {
            var uw;
            return null === (uw = this.liveHowl()) || void 0 === uw || uw.fade(ww, Uw, Dw, Pw), Fw
          },
          rate: ww => {
            var Uw;
            return null === (Uw = this.liveHowl()) || void 0 === Uw || Uw.rate(ww, Pw), Fw
          },
          stopsAtOnce: () => this._howl.playing(Pw) && !this._howl._playLock,
          isAlive: () => {
            const ww = this._howl._soundById(Pw);
            return !this._loadFailed && !!ww && !ww._ended
          },
          getDurationMs: () => this._howl._soundById(Pw) ? 1e3 * this._howl.duration(Pw) / this._howl.rate(Pw) : 0,
          getVolume: () => Uw * this._volumeMultiplier.getTotalMultipliedVal(),
          getRelativeVolume: () => Uw,
          setRelativeVolume: ww => {
            if (ww > 1) throw new Error("Volume should be <= 1");
            Uw = Ew.d.get("soundOnFromAd") ? ww : 0;
            const Dw = this.liveHowl();
            return Dw && (0, jw.g)(Dw, Math.min(1, Uw * this._volumeMultiplier.getTotalMultipliedVal()), Pw), Fw
          },
          setPannerAttr: ww => {
            let {
              coneInnerAngle: Uw,
              coneOuterAngle: Dw = 360,
              coneOuterGain: uw,
              distanceModel: jw,
              maxDistance: pw,
              panningModel: ow,
              refDistance: Lw,
              rolloffFactor: Kw
            } = ww;
            return this._setPannerAttr({
              id: Pw,
              coneInnerAngle: Uw,
              coneOuterAngle: Dw,
              coneOuterGain: uw,
              distanceModel: jw,
              maxDistance: pw,
              panningModel: ow,
              refDistance: Lw,
              rolloffFactor: Kw
            }), Fw
          },
          setPosition: ww => {
            var Uw;
            return null === (Uw = this.liveHowl()) || void 0 === Uw || Uw.pos(ww[2], ww[1], ww[0], Pw), Fw
          },
          setMuffle: ww => {
            const Uw = this.liveHowl();
            return Uw && (0, Aw.b)(Uw, Pw, ww), Fw
          }
        };
        return Fw
      }
      liveHowl() {
        return this._unloaded ? null : this._howl
      }
      loaded() {
        return "loaded" === this._howl.state()
      }
      unloadOnceIdle() {
        (0, jw.i)(this._howl, (() => {
          this._unloaded = !0
        }))
      }
      setGlobalVolume(ww) {
        this._volumeMultiplier.setMultiplierType("globalVolume", ww), this._howl.volume(ww)
      }
      _setPannerAttr(ww) {
        let {
          id: Pw,
          coneInnerAngle: Uw = 360,
          coneOuterAngle: Fw = 360,
          coneOuterGain: Dw = 0,
          distanceModel: uw = "inverse",
          maxDistance: jw = 1e3,
          panningModel: pw = "HRTF",
          refDistance: ow = Qw.f,
          rolloffFactor: Lw = 1
        } = ww;
        const Kw = this.liveHowl();
        if (null === Kw) return;
        Kw.pannerAttr({
          coneOuterAngle: Fw
        }, Pw);
        const tw = {
          coneInnerAngle: Uw,
          coneOuterAngle: Fw,
          coneOuterGain: Dw,
          distanceModel: uw,
          maxDistance: jw,
          panningModel: pw,
          refDistance: ow,
          rolloffFactor: Lw
        };
        Kw.pannerAttr(tw, Pw)
      }
    }
    const Mw = new class {
      constructor() {
        this.stereoSounds = {}, this.spatialSounds = {}, this.spatialVoices = new Zw.c, this.idlePreloads = new Set, this.idlePreloadGeneration = 0, hw.l.subscribe("appManagerUpdated|soundVolume", (ww => {
          const Pw = Object.values(this.stereoSounds).concat(Object.values(this.spatialSounds));
          for (const Uw of Pw) Uw.setGlobalVolume(ww)
        }))
      }
      play(ww, Pw) {
        var Uw;
        let uw, jw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null === (Uw = (0, ew.f)()) || void 0 === Uw ? void 0 : Uw.nC,
          pw = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Qw.b,
          ow = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Qw.f,
          Kw = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
        var hw;
        (0, ew.f)() ? uw = !!Array.isArray(jw) || (0, Lw.b)(jw) !== (null === (hw = (0, ew.f)()) || void 0 === hw ? void 0 : hw.nC): uw = !1;
        const Ew = (0, Fw.i)(ww),
          gw = this.loadSound(uw ? this.spatialSounds : this.stereoSounds, ww);
        if (!uw) {
          const ww = gw.play(Kw);
          return ww.setRelativeVolume(Pw), ww
        }
        const Ww = (0, ew.f)(),
          nw = Array.isArray(jw) ? jw : Ww.vY.pH(jw),
          sw = Ww.vY.pH(Ww.nC);
        if (!nw || tw().sqrDist(nw, sw) > pw * pw) return Hw;
        let Aw;
        if (!Kw) {
          if (!this.spatialVoices.admit({
              group: lw.has(Ew) ? null : (0, Zw.j)(ww),
              loudness: (0, Zw.g)(Pw, tw().rK(nw, sw), ow),
              startMs: performance.now(),
              getDurationMs: () => {
                var ww, Pw;
                return null !== (ww = null === (Pw = Aw) || void 0 === Pw ? void 0 : Pw.getDurationMs()) && void 0 !== ww ? ww : 0
              },
              isAlive: () => {
                var ww, Pw;
                return null !== (ww = null === (Pw = Aw) || void 0 === Pw ? void 0 : Pw.isAlive()) && void 0 !== ww && ww
              },
              canStop: () => {
                var ww, Pw;
                return null !== (ww = null === (Pw = Aw) || void 0 === Pw ? void 0 : Pw.stopsAtOnce()) && void 0 !== ww && ww
              },
              stop: () => {
                var ww;
                null === (ww = Aw) || void 0 === ww || ww.stop()
              }
            })) return Hw
        }
        return Aw = gw.play(Kw), Aw.setRelativeVolume(Pw), Aw.setPannerAttr({
          refDistance: ow
        }), Aw.setPosition([nw[0], nw[1] + Dw.h.FQ * Dw.h.playerEyeToHeightRatio, nw[2]]), !Kw && (0, aw.h)() && (0, aw.f)(Ew, ww, nw[0] - sw[0], nw[2] - sw[2]), Aw
      }
      preload(ww) {
        const Pw = (0, Fw.l)(ww) ? [ww] : (0, Fw.v)(ww);
        if (0 === Pw.length) throw new Error(`Invalid sound name ${ww} (no sound has it or starts with it)`);
        for (const Uw of Pw) this.loadSound(this.stereoSounds, Uw)
      }
      preloadAtIdle(ww) {
        let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : nw.e;
        const Uw = ww.filter((ww => !this.idlePreloads.has(ww)));
        for (const Dw of Uw) this.idlePreloads.add(Dw);
        const Fw = this.idlePreloadGeneration;
        (0, Ww.d)(Uw, {
          ...Pw,
          bP: () => Fw !== this.idlePreloadGeneration,
          fetchFile: ww => {
            this.idlePreloads.delete(ww);
            try {
              return this.preload(ww), Promise.resolve()
            } catch (Pw) {
              return Promise.reject(Pw)
            }
          }
        })
      }
      loadSound(ww, Pw) {
        const Uw = ww[Pw];
        if (Uw) return Uw;
        const Dw = this.makeSound(ww, Pw);
        for (const jw of null !== (uw = (0, Fw.o)(Pw)) && void 0 !== uw ? uw : []) {
          var uw;
          ww[jw] || this.makeSound(ww, jw)
        }
        return Dw
      }
      makeSound(ww, Pw) {
        (0, nw.g)(Pw);
        const Uw = new qw(Pw, Ew.d.get("soundVolume"));
        return ww[Pw] = Uw, Uw
      }
      freeSoundsAfterGame() {
        (0, sw.e)(), this.idlePreloadGeneration++, this.idlePreloads.clear(), this.freeSounds()
      }
      freeSounds() {
        for (const ww of [this.stereoSounds, this.spatialSounds])
          for (const [Pw, Uw] of Object.entries(ww)) !gw.b.has((0, Fw.i)(Pw)) && Uw.loaded() && (Uw.unloadOnceIdle(), delete ww[Pw])
      }
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);