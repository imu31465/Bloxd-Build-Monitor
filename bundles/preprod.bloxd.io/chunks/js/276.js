export const id = 276;
export const ids = [274, 276];
export const modules = {
  42136: (II, JI, iI) => {
    iI.r(JI), iI.d(JI, {
      openTeamRace: () => qJ,
      showTeamRaceResult: () => hJ
    });
    iI(4806), iI(39393), iI(39401);
    var pI = iI(1427),
      rI = iI.n(pI),
      mI = iI(66),
      EI = iI(1566),
      gI = iI(1857),
      wI = iI(38398),
      MI = iI(4232),
      uI = iI(1908),
      xI = iI(3274),
      kI = iI(2008),
      eI = (iI(5314), iI(2771)),
      PI = iI(4063),
      DI = iI(4961),
      LI = iI(2987),
      XI = iI(2129),
      HI = iI(5093),
      qI = iI(5218),
      hI = iI(4334),
      ZI = iI(4115),
      KI = iI(39336),
      yI = iI(3281),
      cI = iI(4742),
      nI = iI(2028),
      CI = iI(7217),
      FI = iI(1453);

    function NI(II, JI) {
      return II(`teamRace:team_${JI}`)
    }

    function AI(II) {
      return `TeamRaceTeam-${II}`
    }

    function VI(II) {
      let {
        team: JI
      } = II;
      const {
        t: iI
      } = (0, EI.D)();
      return (0, FI.jsxs)("span", {
        className: rI()("TeamRaceTeamName", AI(JI)),
        children: [(0, FI.jsx)(CI.b, {
          team: JI
        }), " ", NI(iI, JI)]
      })
    }

    function bI(II) {
      const [JI, iI] = II.teams, pI = JI.superGems + iI.superGems;
      if (pI <= 0 || JI.superGems === iI.superGems) return [50, 50];
      const rI = JI.superGems > iI.superGems,
        [mI, EI] = rI ? [JI.superGems, iI.superGems] : [iI.superGems, JI.superGems],
        gI = EI > 0 ? Math.min(Math.ceil(100 * mI / pI), 99) : 100;
      return rI ? [gI, 100 - gI] : [100 - gI, gI]
    }

    function WI(II) {
      let {
        race: JI
      } = II;
      const {
        t: iI
      } = (0, EI.D)(), [pI, gI] = JI.teams, wI = bI(JI), MI = wI[0], [uI, xI] = (0, mI.useState)(50);
      return (0, mI.useEffect)((() => {
        const II = requestAnimationFrame((() => {
          xI(MI)
        }));
        return () => {
          cancelAnimationFrame(II)
        }
      }), [MI]), (0, FI.jsxs)("div", {
        className: "TeamRaceVersus",
        children: [(0, FI.jsx)("div", {
          className: "TeamRaceVersusTeams",
          children: JI.teams.map(((II, pI) => {
            let {
              team: EI
            } = II;
            return (0, FI.jsxs)(mI.Fragment, {
              children: [1 === pI && (0, FI.jsx)("div", {
                className: "TeamRaceVs",
                children: iI("teamRace:vs")
              }), (0, FI.jsxs)("div", {
                className: rI()("TeamRaceCrest", AI(EI), {
                  TeamRaceCrestOwn: EI === JI.own.team
                }),
                children: [(0, FI.jsx)("div", {
                  className: "TeamRaceCrestEmblem",
                  children: (0, FI.jsx)(CI.b, {
                    team: EI,
                    large: !0
                  })
                }), (0, FI.jsxs)("div", {
                  className: "TeamRaceCrestText",
                  children: [(0, FI.jsx)("span", {
                    className: "TeamRaceTeamName",
                    children: NI(iI, EI)
                  }), (0, FI.jsx)("span", {
                    className: "TeamRaceShare",
                    children: iI("teamRace:share", {
                      share: wI[pI]
                    })
                  })]
                })]
              })]
            }, EI)
          }))
        }), (0, FI.jsxs)("div", {
          className: rI()("TeamRaceTugBar", AI(gI.team)),
          role: "img",
          "aria-label": iI("teamRace:sharesA11y", {
            first: NI(iI, pI.team),
            firstShare: wI[0],
            second: NI(iI, gI.team),
            secondShare: wI[1]
          }),
          children: [(0, FI.jsx)("div", {
            className: rI()("TeamRaceTugFill", AI(pI.team)),
            style: {
              transform: `scaleX(${uI/100})`
            }
          }), (0, FI.jsx)("div", {
            className: "TeamRaceTugEdge",
            style: {
              transform: `translateX(${uI}%)`
            }
          })]
        })]
      })
    }

    function GI(II) {
      let {
        race: JI
      } = II;
      const {
        t: iI,
        selectedLanguage: pI
      } = (0, EI.D)();
      if (Date.now() >= JI.endsAtMs) {
        const II = (0, EI.e)(pI.code, "teamRace:raceOver", JI.fixAtMs, {
          day: "numeric",
          month: "short"
        });
        return (0, FI.jsx)("span", {
          className: "TeamRaceOver SmallTextBold",
          children: iI("teamRace:raceOver", {
            date: II
          })
        })
      }
      return (0, FI.jsxs)("span", {
        className: "TeamRaceClock",
        children: [(0, FI.jsx)(uI.d, {
          name: "hourglass"
        }), (0, FI.jsx)(cI.i, {
          toTime: JI.endsAtMs,
          short: !0
        })]
      })
    }
    const jI = "nova",
      oI = "hands_0";

    function fI(II) {
      var JI;
      return null !== (JI = II.hyperPack) && void 0 !== JI ? JI : null
    }

    function sI(II, JI) {
      return "gloves" === JI ? {
        pack: fI(II),
        cut: !1
      } : "boots" === JI && null !== II.restPack ? {
        pack: II.restPack,
        cut: !1
      } : {
        pack: II.topPack,
        cut: "boots" === JI
      }
    }

    function tI(II, JI) {
      return null === sI(II, JI).pack
    }

    function SI(II, JI) {
      var iI, pI;
      if ("gloves" === JI) {
        var rI, mI;
        const JI = fI(II);
        return null !== (rI = null === JI ? null : null === (mI = (0, qI.m)(JI)) || void 0 === mI ? void 0 : mI.cosmetics) && void 0 !== rI ? rI : {
          hands: oI
        }
      }
      const {
        pack: EI,
        cut: gI
      } = sI(II, JI), wI = null !== (iI = null === EI ? null : null === (pI = (0, qI.m)(EI)) || void 0 === pI ? void 0 : pI.cosmetics) && void 0 !== iI ? iI : XI.d[jI].cosmetics;
      return gI ? {
        shoes: wI.shoes
      } : wI
    }

    function TI(II) {
      var JI;
      let {
        prizes: iI,
        piece: pI,
        className: mI,
        onOpen: gI
      } = II;
      const {
        t: wI
      } = (0, EI.D)(), {
        pack: MI,
        cut: xI
      } = sI(iI, pI), kI = "gloves" === pI ? function(II) {
        var JI, iI;
        const pI = fI(II);
        return null !== (JI = null !== (iI = null === pI ? null : (0, HI.e)(pI)) && void 0 !== iI ? iI : (0, HI.g)("hands", oI)) && void 0 !== JI ? JI : (0, yI.h)(jI)
      }(iI) : null !== (JI = null === MI ? null : (0, HI.e)(MI)) && void 0 !== JI ? JI : (0, yI.h)(jI), eI = rI()("TeamRaceArt", mI, {
        TeamRaceArtFeet: xI
      }), PI = (0, FI.jsx)("img", {
        src: kI,
        alt: "",
        draggable: !1
      });
      return void 0 === gI ? (0, FI.jsx)("div", {
        className: eI,
        children: PI
      }) : (0, FI.jsxs)("button", {
        type: "button",
        className: rI()(eI, "TeamRaceArtButton"),
        "aria-label": wI("teamRace:seePrize"),
        onClick: gI,
        children: [PI, (0, FI.jsx)(uI.d, {
          className: "TeamRaceArtZoom",
          name: "magnifying-glass-plus"
        })]
      })
    }

    function dI(II, JI) {
      const {
        topPack: iI,
        restPack: pI
      } = II, rI = fI(II);
      return (0, mI.useMemo)((() => ({
        cosmetics: SI({
          topPack: iI,
          restPack: pI,
          hyperPack: rI
        }, JI),
        emote: null
      })), [iI, pI, rI, JI])
    }

    function aI(II) {
      let {
        prizes: JI,
        piece: iI,
        name: pI
      } = II;
      const rI = dI(JI, iI);
      return (0, FI.jsx)("div", {
        className: "TeamRaceArt TeamRaceHeroArt TeamRaceHeroWorn",
        role: "img",
        "aria-label": pI,
        children: (0, FI.jsx)(KI.d, {
          outfit: rI,
          fallback: (0, FI.jsx)(TI, {
            prizes: JI,
            piece: iI,
            className: "TeamRaceHeroWornFallback"
          })
        })
      })
    }

    function OI(II, JI) {
      return "gloves" === JI || "boots" === JI && (null !== II.restPack || null === II.topPack)
    }

    function YI(II) {
      let {
        prizes: JI,
        piece: iI,
        reveal: pI = !1,
        onOpen: gI,
        name: wI = "",
        children: MI
      } = II;
      const {
        t: uI
      } = (0, EI.D)(), xI = (0, mI.useRef)(null);
      return (0, nI.d)(xI), (0, FI.jsxs)("div", {
        className: rI()("TeamRaceHero", {
          TeamRaceHeroReveal: pI
        }),
        children: [(0, FI.jsx)("div", {
          ref: xI,
          className: "TeamRaceRays",
          "aria-hidden": !0
        }), pI && (0, FI.jsx)(RI, {}), pI && OI(JI, iI) ? (0, FI.jsx)(aI, {
          prizes: JI,
          piece: iI,
          name: wI
        }) : (0, FI.jsx)(TI, {
          prizes: JI,
          piece: iI,
          className: "TeamRaceHeroArt",
          onOpen: gI
        }), tI(JI, iI) && (0, FI.jsx)("div", {
          className: "TeamRaceArtComing SmallTextBold",
          children: uI("teamRace:artComingSoon")
        }), MI]
      })
    }

    function RI() {
      return (0, FI.jsx)("div", {
        className: "TeamRaceBurst",
        "aria-hidden": !0,
        children: Array.from({
          length: 8
        }, ((II, JI) => (0, FI.jsx)("span", {
          style: {
            transform: `rotate(${45*JI}deg)`
          }
        }, JI)))
      })
    }

    function QI(II) {
      let {
        team: JI
      } = II;
      const {
        t: iI
      } = (0, EI.D)();
      return (0, FI.jsxs)("span", {
        className: rI()("TeamRaceBadge", AI(JI)),
        children: [(0, FI.jsx)(uI.d, {
          name: "award"
        }), iI("teamRace:profileBadge")]
      })
    }

    function UI(II) {
      return "rest" === II ? "boots" : "skin"
    }

    function lI(II, JI, iI) {
      return "gloves" === iI ? function(II, JI) {
        return null === JI ? II("teamRace:skinGloves") : (0, ZI.h)(JI)
      }(II, fI(JI)) : "boots" === iI ? function(II, JI) {
        return null === JI ? II("teamRace:skinBoots") : (0, ZI.h)(JI)
      }(II, JI.restPack) : function(II, JI) {
        return null === JI ? II("teamRace:fullSkin") : (0, ZI.h)(JI)
      }(II, JI.topPack)
    }
    const vI = "\0";

    function zI(II) {
      let {
        labelKey: JI,
        gems: iI,
        options: pI
      } = II;
      const {
        t: rI
      } = (0, EI.D)(), [mI, gI = ""] = rI(JI, {
        ...pI,
        gems: vI
      }).split(vI).map((II => II.replace(/^ | $/g, "\xa0")));
      return (0, FI.jsxs)(FI.Fragment, {
        children: [mI, void 0 === iI ? (0, FI.jsx)(hI.f, {}) : (0, FI.jsx)(hI.b, {
          amount: iI
        }), gI]
      })
    }

    function BI(II, JI) {
      return null !== JI && JI <= II.topPlaces ? "top" : null !== JI && JI <= II.prizePlaces ? "skin" : "rest"
    }

    function IJ(II) {
      let {
        race: JI,
        team: iI,
        openPrize: pI
      } = II;
      const {
        t: rI
      } = (0, EI.D)(), mI = JI.prizes[iI], gI = NI(rI, iI), wI = null === JI.result && JI.own.team === iI && JI.own.superGems > 0 ? UI(BI(JI, JI.own.place)) : null, MI = [{
        piece: "skin",
        title: rI("teamRace:topPlayers", {
          places: JI.prizePlaces,
          team: gI
        })
      }, {
        piece: "boots",
        title: rI("teamRace:everyoneElse")
      }];
      return (0, FI.jsxs)("div", {
        className: "TeamRacePrizeShow",
        children: [(0, FI.jsx)(YI, {
          prizes: mI,
          piece: "skin",
          onOpen: () => {
            pI("skin")
          },
          children: (0, FI.jsxs)("div", {
            className: "TeamRaceHeroLabel SmallTextBold",
            children: [(0, FI.jsx)(CI.b, {
              team: iI
            }), " ", rI("teamRace:ifTeamWins", {
              team: gI
            })]
          })
        }), (0, FI.jsx)("div", {
          className: "TeamRaceTiers",
          children: MI.map((II => {
            let {
              piece: JI,
              title: iI
            } = II;
            return (0, FI.jsx)(JJ, {
              prizes: mI,
              piece: JI,
              title: iI,
              own: wI === JI,
              onOpen: pI
            }, JI)
          }))
        })]
      })
    }

    function JJ(II) {
      let {
        prizes: JI,
        piece: iI,
        title: pI,
        own: mI = !1,
        className: gI,
        onOpen: wI
      } = II;
      const {
        t: MI
      } = (0, EI.D)(), xI = lI(MI, JI, iI);
      return (0, FI.jsxs)("button", {
        type: "button",
        className: rI()("TeamRaceTier", `TeamRaceTier-${iI}`, gI, {
          TeamRaceTierOwn: mI
        }),
        "aria-label": `${pI}: ${xI}. ${MI("teamRace:seePrize")}`,
        onClick: () => {
          wI(iI)
        },
        children: [(0, FI.jsx)(TI, {
          prizes: JI,
          piece: iI
        }), (0, FI.jsxs)("div", {
          className: "TeamRaceTierText",
          children: [(0, FI.jsx)("span", {
            className: "TeamRaceTierRank SmallTextBold",
            children: pI
          }), (0, FI.jsx)("span", {
            className: "TeamRaceTierPrize",
            children: xI
          })]
        }), (0, FI.jsx)(uI.d, {
          className: "TeamRaceTierZoom",
          name: "magnifying-glass-plus"
        }), mI && (0, FI.jsx)("span", {
          className: "TeamRaceTierYou SmallTextBold",
          children: MI("teamRace:you")
        })]
      })
    }

    function iJ(II) {
      var JI;
      let {
        race: iI,
        close: pI
      } = II;
      (0, eI.usePurchasesAllowed)(), (0, DI.j)();
      const rI = null !== (JI = iI.hyperBonus) && void 0 !== JI ? JI : null;
      return null === rI || Date.now() >= iI.endsAtMs ? null : rI.subscribed ? (0, FI.jsx)("div", {
        className: "TeamRaceHyperLine",
        children: (0, FI.jsx)(zI, {
          labelKey: "teamRace:hyperYours",
          gems: rI.dailySuperGems
        })
      }) : (0, PI.j)() && (0, eI.subscriptionsSold)() ? (0, FI.jsx)(LI.c, {
        className: "HyperRankOneOff TeamRaceHyperLine",
        analyticsClick: {
          id: "team_race.hyper_rank_subscribe"
        },
        onClick: () => {
          pI(), (0, PI.p)(void 0, "teamRaceHyperRank")
        },
        children: (0, FI.jsx)(zI, {
          labelKey: "teamRace:hyperAdds",
          gems: rI.dailySuperGems
        })
      }) : null
    }

    function pJ(II) {
      let {
        prizes: JI,
        openPrize: iI
      } = II;
      const {
        t: pI
      } = (0, EI.D)();
      return (0, FI.jsx)(JJ, {
        prizes: JI,
        piece: "gloves",
        title: pI("teamRace:hyperPiece"),
        className: "TeamRaceHyperPiece",
        onOpen: iI
      })
    }
    var rJ = iI(2021),
      mJ = iI(5030),
      EJ = iI(5158);

    function gJ(II) {
      let {
        race: JI,
        team: iI,
        piece: pI,
        back: mI
      } = II;
      const {
        t: gI
      } = (0, EI.D)(), wI = JI.prizes[iI], MI = NI(gI, iI), xI = dI(wI, pI);
      return (0, FI.jsxs)("div", {
        className: "PremiumCurrencyPurchase TeamRace TeamRacePrizeDetail",
        children: [(0, FI.jsx)("div", {
          className: "PremiumCurrencyPurchaseTitle SmallTextBold",
          children: lI(gI, wI, pI)
        }), (0, FI.jsxs)("div", {
          className: "TeamRacePrizeDetailStage",
          children: [(0, FI.jsx)(KI.d, {
            outfit: xI
          }), tI(wI, pI) && (0, FI.jsx)("div", {
            className: "TeamRaceArtComing SmallTextBold",
            children: gI("teamRace:artComingSoon")
          })]
        }), null === JI.result && (0, FI.jsxs)("div", {
          className: "TeamRacePrizeDetailWho SmallTextBold",
          children: ["boots" === pI && gI("teamRace:bootsGoTo", {
            team: MI
          }), "skin" === pI && gI("teamRace:skinGoesTo", {
            team: MI,
            places: JI.prizePlaces
          }), "skin" === pI && (0, FI.jsxs)("span", {
            className: rI()("TeamRacePrizeDetailBadge", AI(iI)),
            children: [(0, FI.jsx)(uI.d, {
              className: "TeamRacePrizeDetailBadgeIcon",
              name: "award"
            }), (0, FI.jsxs)("span", {
              className: "TeamRacePrizeDetailBadgeText",
              children: [(0, FI.jsx)("span", {
                className: "TeamRacePrizeDetailBadgeName",
                children: gI("teamRace:profileBadge")
              }), gI("teamRace:badgeGoesTo", {
                team: MI,
                places: JI.topPlaces
              })]
            })]
          })]
        }), (0, FI.jsx)(kI.V, {
          className: "TeamRaceAction",
          onClick: mI,
          children: gI("teamRace:back")
        })]
      })
    }

    function wJ(II, JI) {
      const [iI, pI] = (0, mI.useState)(null);
      return [null === iI ? null : (0, FI.jsx)(gJ, {
        race: II,
        team: iI.team,
        piece: iI.piece,
        back: () => {
          pI(null)
        }
      }), function(II) {
        pI({
          team: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : JI,
          piece: II
        })
      }]
    }

    function MJ(II) {
      let {
        race: JI
      } = II;
      const {
        t: iI
      } = (0, EI.D)(), {
        team: pI,
        place: rI,
        prizeCutoff: mI,
        superGems: gI
      } = JI.own, wI = NI(iI, pI);
      if (null !== JI.result) return null;
      if (gI > 0 && "rest" !== BI(JI, rI) || null === mI) return null;
      const MI = Math.max(mI - gI + 1, 1);
      return (0, FI.jsx)("span", {
        className: "TeamRaceStanding",
        children: (0, FI.jsx)(zI, {
          labelKey: "teamRace:gemsToTopPlayers",
          gems: MI,
          options: {
            team: wI,
            places: JI.prizePlaces
          }
        })
      })
    }
    const uJ = -1,
      xJ = ["gold", "silver", "bronze"];

    function kJ(II) {
      let {
        race: JI,
        team: iI,
        row: pI,
        rowKey: mI,
        open: gI,
        toggle: wI,
        openPrize: MI,
        rowRef: xI
      } = II;
      const {
        t: kI
      } = (0, EI.D)(), {
        place: eI,
        superGems: PI,
        isOwn: DI,
        player: LI
      } = pI, XI = BI(JI, eI), HI = null !== eI && eI <= xJ.length ? xJ[eI - 1] : null, qI = null === JI.result, ZI = UI(XI), KI = JI.prizes[iI], yI = NI(kI, iI), cI = rI()("SeasonGiftingRow", {
        SeasonGiftingRowOwn: DI,
        SeasonGiftingOwnRow: null === LI
      }), nI = (0, FI.jsxs)(FI.Fragment, {
        children: [(0, FI.jsx)("span", {
          className: rI()("SeasonGiftingRank", {
            TeamRaceMedal: null !== HI
          }, null !== HI && `TeamRaceMedal-${HI}`),
          children: null === eI ? "-" : eI.toLocaleString()
        }), null === LI ? (0, FI.jsx)("span", {
          className: "SeasonGiftingPlayer",
          children: kI("teamRace:you")
        }) : (0, FI.jsx)("div", {
          className: "SeasonGiftingPlayer",
          children: (0, FI.jsx)(mJ.e, {
            playerSocialPreview: {
              ...LI,
              location: {
                status: "offline"
              }
            },
            showLocation: !1,
            opensProfileCard: !qI
          })
        }), (0, FI.jsx)(hI.b, {
          className: "SeasonGiftingRowGems SmallTextBold",
          amount: PI
        })]
      });
      return (0, FI.jsxs)("li", {
        ref: xI,
        className: rI()("TeamRaceRow", {
          TeamRaceRowOpen: gI,
          TeamRaceRowBadgePlace: "top" === XI,
          TeamRaceRowLastBadgePlace: eI === JI.topPlaces
        }),
        children: [qI ? (0, FI.jsx)("button", {
          type: "button",
          className: rI()(cI, "TeamRaceRowButton"),
          "aria-expanded": gI,
          onClick: () => {
            wI(mI)
          },
          children: nI
        }) : (0, FI.jsx)("div", {
          className: cI,
          children: nI
        }), qI && gI && (0, FI.jsxs)("div", {
          className: "TeamRaceRowPrize",
          children: [(0, FI.jsx)(TI, {
            prizes: KI,
            piece: ZI,
            onOpen: () => {
              MI(ZI, iI)
            }
          }), (0, FI.jsxs)("div", {
            className: "TeamRaceRowPrizeText",
            children: [(0, FI.jsx)("span", {
              className: "TeamRaceRowPrizeName SmallTextBold",
              children: lI(kI, KI, ZI)
            }), "top" === XI && (0, FI.jsxs)("span", {
              className: "TeamRaceRowPrizeBadge SmallTextBold",
              children: [(0, FI.jsx)(uI.d, {
                name: "award"
              }), " ", kI("teamRace:profileBadge")]
            }), (0, FI.jsx)("span", {
              className: "TeamRaceRowPrizeWho",
              children: "rest" === XI ? kI("teamRace:bootsGoTo", {
                team: yI
              }) : kI("teamRace:skinGoesTo", {
                team: yI,
                places: "top" === XI ? JI.topPlaces : JI.prizePlaces
              })
            }), "top" === XI && (0, FI.jsx)("span", {
              className: "TeamRaceRowPrizeWho",
              children: kI("teamRace:badgeEitherWay", {
                team: yI,
                places: JI.topPlaces
              })
            })]
          })]
        })]
      })
    }

    function eJ(II) {
      let {
        race: JI,
        teamState: iI,
        share: pI,
        lists: gI,
        shown: wI,
        openPrize: MI,
        openKey: uI,
        setOpenKey: xI,
        scrollMemory: kI
      } = II;
      const {
        t: eI
      } = (0, EI.D)(), {
        team: PI,
        top: DI
      } = iI, LI = II => {
        xI(PI, uI === II ? null : II)
      }, XI = "loaded" === gI, HI = XI && DI.some((II => II.isOwn)), qI = XI && JI.own.team === PI && !HI && JI.own.superGems > 0, hI = (0, mI.useRef)(null), ZI = (0, mI.useRef)(null), KI = (0, mI.useRef)(!1);
      return (0, mI.useEffect)((() => {
        const II = hI.current,
          JI = ZI.current;
        if (KI.current || null === II || 0 === II.clientHeight) return;
        const iI = kI[PI];
        null !== iI ? (II.scrollTop = iI, KI.current = !0) : null !== JI && (II.scrollTop = JI.offsetTop - II.offsetTop - II.clientHeight / 2, KI.current = !0)
      }), [HI, wI, XI, kI, PI]), (0, FI.jsxs)("section", {
        className: rI()("SeasonGiftingCard SeasonGiftingLeaderboard TeamRaceList", AI(PI)),
        children: [(0, FI.jsxs)("h2", {
          className: "SeasonGiftingCardTitle",
          children: [(0, FI.jsx)(VI, {
            team: PI
          }), (0, FI.jsx)("span", {
            className: "TeamRaceListShare",
            children: eI("teamRace:share", {
              share: pI
            })
          })]
        }), !XI && (0, FI.jsx)("div", {
          className: "SeasonGiftingStatus",
          children: "error" === gI ? eI("teamRace:leaderboardError") : (0, FI.jsx)(rJ.d, {})
        }), XI && 0 === DI.length && !qI && (0, FI.jsx)("p", {
          className: "SeasonGiftingLeaderboardEmpty",
          children: eI("teamRace:noScoreYet")
        }), XI && DI.length > 0 && (0, FI.jsx)("ol", {
          ref: hI,
          className: "SeasonGiftingRows",
          onScroll: II => {
            kI[PI] = II.currentTarget.scrollTop
          },
          children: DI.map((II => (0, FI.jsx)(kJ, {
            race: JI,
            team: PI,
            row: {
              place: II.place,
              superGems: II.superGems,
              isOwn: II.isOwn,
              player: II.player
            },
            rowKey: II.place,
            open: uI === II.place,
            toggle: LI,
            openPrize: MI,
            rowRef: II.isOwn ? ZI : void 0
          }, II.place)))
        }), qI && (0, FI.jsxs)("div", {
          className: "TeamRaceOwnStanding",
          children: [(0, FI.jsx)("ol", {
            className: "SeasonGiftingRows TeamRaceOwnRows",
            children: (0, FI.jsx)(kJ, {
              race: JI,
              team: PI,
              row: {
                place: JI.own.place,
                superGems: JI.own.superGems,
                isOwn: !0,
                player: null
              },
              rowKey: uJ,
              open: uI === uJ,
              toggle: LI,
              openPrize: MI
            })
          }), (0, FI.jsx)(MJ, {
            race: JI
          })]
        })]
      })
    }

    function PJ(II) {
      let {
        race: JI,
        lists: iI
      } = II;
      const {
        t: pI
      } = (0, EI.D)(), [gI, wI] = (0, mI.useState)(JI.own.team), [MI, uI] = wJ(JI, JI.own.team), [xI, kI] = (0, mI.useState)({
        sun: null,
        moon: null
      }), eI = (II, JI) => {
        kI((iI => ({
          ...iI,
          [II]: JI
        })))
      }, PI = (0, mI.useRef)({
        sun: null,
        moon: null
      }), DI = bI(JI);
      return null !== MI ? MI : (0, FI.jsxs)("div", {
        className: "PremiumCurrencyPurchase TeamRace TeamRaceLeaderboard",
        children: [(0, FI.jsxs)("div", {
          className: "TeamRaceHead",
          children: [(0, FI.jsx)("div", {
            className: "PremiumCurrencyPurchaseTitle SmallTextBold",
            children: pI("teamRace:leaderboard")
          }), null === JI.result && (0, FI.jsx)(GI, {
            race: JI
          })]
        }), (0, FI.jsx)(EJ.c, {
          className: "TeamRaceTabs",
          ariaLabel: pI("teamRace:teamTabs"),
          value: gI,
          onChange: wI,
          options: JI.teams.map(((II, JI) => {
            let {
              team: iI
            } = II;
            return {
              value: iI,
              label: (0, FI.jsxs)(FI.Fragment, {
                children: [(0, FI.jsx)(VI, {
                  team: iI
                }), " ", pI("teamRace:share", {
                  share: DI[JI]
                })]
              })
            }
          }))
        }), (0, FI.jsx)("div", {
          className: "SeasonGifting TeamRaceLists",
          children: JI.teams.map(((II, pI) => (0, FI.jsx)("div", {
            className: rI()("TeamRaceListSlot", {
              TeamRaceListShown: II.team === gI
            }),
            children: (0, FI.jsx)(eJ, {
              race: JI,
              teamState: II,
              share: DI[pI],
              lists: iI,
              shown: II.team === gI,
              openPrize: uI,
              openKey: xI[II.team],
              setOpenKey: eI,
              scrollMemory: PI.current
            })
          }, II.team)))
        })]
      })
    }
    var DJ = iI(7221),
      LJ = iI(7228);

    function XJ(II) {
      (0, mI.useEffect)((() => {
        II && wI.soundManager.play("exp_levelup", .6)
      }), [II])
    }

    function HJ(II) {
      let JI = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      gI.NotificationProvider.showCustomPopup({
        body: II,
        middleScreenPopupClassName: rI()("PremiumCurrencyPurchasePopup TeamRacePopup", {
          TeamRacePopupWide: JI
        }),
        unlockPointerKey: "teamRace"
      })
    }

    function qJ(II, JI) {
      null !== II.result ? ((0, DJ.e)("result", II.raceId, JI), hJ(II, II.result, !0)) : (0, DJ.b)("intro", II.raceId, JI) ? ZJ(II) : ((0, DJ.e)("intro", II.raceId, JI), HJ((JI => (0, FI.jsx)(yJ, {
        race: II,
        close: JI
      }))))
    }

    function hJ(II, JI) {
      let iI = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      HJ((pI => (0, FI.jsx)(NJ, {
        race: II,
        result: JI,
        close: pI,
        sting: iI
      })))
    }

    function ZJ(II) {
      HJ((JI => (0, FI.jsx)(CJ, {
        opened: II,
        close: JI
      })))
    }

    function KJ(II) {
      let {
        opened: JI
      } = II;
      const iI = (0, LJ.d)(!0, !0),
        pI = "loaded" === iI.status && iI.race.raceId === JI.raceId;
      return (0, FI.jsx)(PJ, {
        race: pI ? iI.race : JI,
        lists: pI ? "loaded" : "loading" === iI.status ? "loading" : "error"
      })
    }

    function yJ(II) {
      let {
        race: JI,
        close: iI
      } = II;
      const {
        t: pI,
        selectedLanguage: mI
      } = (0, EI.D)(), gI = JI.own.team, wI = NI(pI, gI), [MI, uI] = wJ(JI, gI);
      if (XJ(!0), null !== MI) return MI;
      const xI = II => (0, EI.e)(mI.code, "teamRace:dates", II, {
        day: "numeric",
        month: "short"
      });
      return (0, FI.jsxs)("div", {
        className: "PremiumCurrencyPurchase TeamRace",
        children: [(0, FI.jsx)("div", {
          className: "TeamRaceKicker SmallTextBold",
          children: pI("teamRace:dates", {
            from: xI(JI.startsAtMs),
            to: xI(JI.endsAtMs)
          })
        }), (0, FI.jsxs)("div", {
          className: rI()("TeamRaceReveal", AI(gI)),
          children: [(0, FI.jsxs)("div", {
            className: "TeamRaceRevealEmblem",
            children: [(0, FI.jsx)(RI, {}), (0, FI.jsx)(CI.b, {
              team: gI,
              large: !0
            })]
          }), (0, FI.jsx)("div", {
            className: "PremiumCurrencyPurchaseTitle SmallTextBold TeamRaceOwnTeam",
            children: pI("teamRace:yourTeam", {
              team: wI
            })
          })]
        }), (0, FI.jsx)(WI, {
          race: JI
        }), (0, FI.jsx)("div", {
          className: "TeamRaceLine TeamRaceMostWins SmallTextBold",
          children: (0, FI.jsx)(zI, {
            labelKey: "teamRace:mostWins"
          })
        }), (0, FI.jsx)("div", {
          className: "TeamRaceLine",
          children: pI("teamRace:howItScores", {
            team: wI
          })
        }), (0, FI.jsx)(IJ, {
          race: JI,
          team: gI,
          openPrize: uI
        }), (0, FI.jsx)(kI.p, {
          className: "TeamRaceAction",
          onClick: () => {
            iI(), ZJ(JI)
          },
          children: pI("teamRace:letsGo")
        })]
      })
    }

    function cJ(II) {
      let {
        race: JI,
        close: iI,
        from: pI
      } = II;
      const {
        t: rI
      } = (0, EI.D)();
      return (0, FI.jsxs)(kI.V, {
        className: "TeamRaceLeaderboardLink",
        analyticsClick: {
          id: "team_race.leaderboard",
          value: pI
        },
        onClick: () => {
          iI(),
            function(II) {
              HJ((() => (0, FI.jsx)(KJ, {
                opened: II
              })), !0)
            }(JI)
        },
        children: [(0, FI.jsx)(uI.d, {
          name: "ranking-star"
        }), " ", rI("teamRace:leaderboard")]
      })
    }

    function nJ(II) {
      let {
        race: JI,
        close: iI
      } = II;
      const {
        t: pI
      } = (0, EI.D)(), {
        team: mI,
        superGems: gI,
        place: wI
      } = JI.own, MI = NI(pI, mI);
      return (0, FI.jsxs)("div", {
        className: rI()("TeamRaceYou SmallTextBold", AI(mI)),
        children: [(0, FI.jsxs)("span", {
          className: "TeamRaceYouScore",
          children: [(0, FI.jsx)(CI.b, {
            team: mI
          }), 0 === gI && pI("teamRace:yourTeam", {
            team: MI
          }), gI > 0 && (0, FI.jsxs)(FI.Fragment, {
            children: [(0, FI.jsx)(zI, {
              labelKey: "teamRace:yourScore",
              gems: gI
            }), null !== wI && (0, FI.jsx)("span", {
              className: "TeamRacePlace",
              children: pI("teamRace:placeOnTeam", {
                place: wI.toLocaleString(),
                team: MI
              })
            })]
          })]
        }), (0, FI.jsx)(cJ, {
          race: JI,
          close: iI,
          from: "panel"
        }), (0, FI.jsx)(MJ, {
          race: JI
        })]
      })
    }

    function CJ(II) {
      let {
        opened: JI,
        close: iI
      } = II;
      const {
        t: pI
      } = (0, EI.D)(), rI = function(II) {
        const JI = (0, LJ.d)(!0);
        return "loaded" === JI.status && JI.race.raceId === II.raceId ? JI.race : II
      }(JI), [mI, gI] = wJ(rI, rI.own.team);
      return null !== mI ? mI : (0, FI.jsxs)("div", {
        className: "PremiumCurrencyPurchase TeamRace",
        children: [(0, FI.jsxs)("div", {
          className: "TeamRaceHead",
          children: [(0, FI.jsx)("div", {
            className: "PremiumCurrencyPurchaseTitle SmallTextBold",
            children: pI("teamRace:title")
          }), (0, FI.jsx)(GI, {
            race: rI
          })]
        }), (0, FI.jsx)(WI, {
          race: rI
        }), (0, FI.jsx)("div", {
          className: "TeamRaceLine TeamRaceMostWins SmallTextBold",
          children: (0, FI.jsx)(zI, {
            labelKey: "teamRace:mostWins"
          })
        }), (0, FI.jsx)(nJ, {
          race: rI,
          close: iI
        }), (0, FI.jsx)(IJ, {
          race: rI,
          team: rI.own.team,
          openPrize: gI
        }), Date.now() < rI.endsAtMs && (0, FI.jsx)(kI.p, {
          className: "TeamRaceAction",
          analyticsClick: {
            id: "team_race.open_store"
          },
          onClick: () => {
            iI(), (0, xI.j)({
              mode: "self",
              source: "teamRace"
            })
          },
          children: pI("teamRace:openStore")
        }), (0, FI.jsx)(iJ, {
          race: rI,
          close: iI
        })]
      })
    }

    function FJ(II) {
      let {
        race: JI,
        result: iI,
        className: pI
      } = II;
      const {
        t: mI
      } = (0, EI.D)(), {
        team: gI,
        superGems: wI,
        place: MI
      } = JI.own, uI = iI.winningTeam === gI && "top" !== iI.ownPrize && "skin" !== iI.ownPrize && null !== MI && MI <= JI.prizePlaces, xI = null !== MI && !uI;
      return (0, FI.jsxs)("span", {
        className: rI()("TeamRaceFinalScore", pI, AI(gI)),
        children: [(0, FI.jsx)(zI, {
          labelKey: "teamRace:yourScore",
          gems: wI
        }), xI && (0, FI.jsx)("span", {
          className: "TeamRacePlace",
          children: mI("teamRace:placeOnTeam", {
            place: MI.toLocaleString(),
            team: NI(mI, gI)
          })
        })]
      })
    }

    function NJ(II) {
      let {
        race: JI,
        result: iI,
        close: pI,
        sting: mI
      } = II;
      const {
        t: gI
      } = (0, EI.D)(), {
        winningTeam: wI,
        ownPrize: xI,
        restPrizeTo: eI
      } = iI, {
        team: PI,
        superGems: DI
      } = JI.own, LI = wI === PI, XI = JI.prizes[PI], HI = NI(gI, PI), qI = UI(null !== xI && void 0 !== xI ? xI : "skin"), hI = lI(gI, XI, qI), ZI = null === xI ? null : "rest" === xI ? XI.restPack : XI.topPack, KI = "rest" === xI && !0 === iI.ownHyperPiece, [yI, cI] = wJ(JI, PI);
      return XJ(mI && null !== xI), null !== yI ? yI : (0, FI.jsxs)("div", {
        className: rI()("PremiumCurrencyPurchase TeamRace", {
          TeamRaceLost: !LI,
          TeamRaceWithHyperPiece: KI
        }),
        children: [(0, FI.jsxs)("div", {
          className: rI()("PremiumCurrencyPurchaseTitle SmallTextBold TeamRaceOwnTeam TeamRaceResultTitle", AI(wI)),
          children: [LI && (0, FI.jsxs)(FI.Fragment, {
            children: [(0, FI.jsx)(uI.d, {
              name: "trophy"
            }), " ", gI("teamRace:won", {
              team: HI
            })]
          }), !LI && (0, FI.jsxs)(FI.Fragment, {
            children: [(0, FI.jsx)(CI.b, {
              team: wI
            }), " ", gI("teamRace:otherTeamWon", {
              team: NI(gI, wI)
            })]
          })]
        }), null !== xI && (0, FI.jsxs)(YI, {
          prizes: XI,
          piece: qI,
          reveal: !0,
          name: hI,
          onOpen: () => {
            cI(qI)
          },
          children: [(0, FI.jsx)("div", {
            className: "TeamRaceHeroLabel SmallTextBold",
            children: gI("teamRace:youGot")
          }), (0, FI.jsx)("div", {
            className: "TeamRaceHeroName",
            children: hI
          }), "top" === xI && (0, FI.jsx)(QI, {
            team: PI
          }), DI > 0 && (0, FI.jsx)(FJ, {
            className: "TeamRaceHeroScore",
            race: JI,
            result: iI
          })]
        }), KI && (0, FI.jsx)(pJ, {
          prizes: XI,
          openPrize: cI
        }), (0, FI.jsx)(WI, {
          race: JI
        }), LI && null === xI && (0, FI.jsx)("div", {
          className: "TeamRaceLine",
          children: gI("spentDuringRace" === eI ? "teamRace:notQualifiedScored" : "teamRace:notQualifiedOpened", {
            team: HI
          })
        }), !LI && (0, FI.jsx)("div", {
          className: "TeamRaceLine",
          children: gI("teamRace:lostThanks", {
            team: HI
          })
        }), !LI && DI > 0 && (0, FI.jsx)(FJ, {
          className: "TeamRaceLine",
          race: JI,
          result: iI
        }), !LI && (0, FI.jsx)("div", {
          className: "TeamRaceLine TeamRaceMuted",
          children: gI("teamRace:lostNoPrize")
        }), !LI && iI.ownBadge && (0, FI.jsxs)("div", {
          className: "TeamRaceLine TeamRaceLostBadge",
          children: [(0, FI.jsx)(QI, {
            team: PI
          }), gI("teamRace:lostBadge", {
            team: HI,
            places: JI.topPlaces
          })]
        }), (0, FI.jsxs)("div", {
          className: "TeamRaceActions",
          children: [(0, FI.jsx)(cJ, {
            race: JI,
            close: pI,
            from: "result"
          }), (0, FI.jsx)(kI.p, {
            className: "TeamRaceAction",
            analyticsClick: null !== ZI ? {
              id: "team_race.wear_it",
              value: null !== xI && void 0 !== xI ? xI : void 0
            } : void 0,
            onClick: () => {
              pI(), null !== ZI && (0, MI.b)("packGranted")
            },
            children: gI(null !== ZI ? "teamRace:wearIt" : "general:ok")
          })]
        })]
      })
    }
  },
  38404: (II, JI, iI) => {
    iI.d(JI, {
      c: () => rI
    });
    var pI = iI(3445);

    function rI(II) {
      return II === (0, pI.h)().pG ? (0, pI.h)().rG : II
    }
  },
  38398: (II, JI, iI) => {
    iI.r(JI), iI.d(JI, {
      soundManager: () => FI,
      soundVolumes: () => cI
    });
    var pI = iI(12961),
      rI = iI(955),
      mI = iI(7927),
      EI = iI(12952),
      gI = iI(38402),
      wI = iI(38469),
      MI = iI(38404),
      uI = iI(485),
      xI = iI.n(uI),
      kI = iI(3445),
      eI = iI(38461),
      PI = iI(19),
      DI = iI(12),
      LI = iI(38413),
      XI = iI(38419),
      HI = iI(38428),
      qI = iI(38432),
      hI = iI(38443),
      ZI = iI(38449),
      KI = iI(38453);
    const yI = new Set(["note"]),
      cI = {
        gunHeadshot: .96,
        bulletShellBounce: .18,
        firstPersonReload: .24,
        thirdPersonReload: .08,
        gunShot: .4
      };
    const nI = {
      stop: () => nI,
      fade: () => nI,
      rate: () => nI,
      stopsAtOnce: () => !1,
      isAlive: () => !1,
      getDurationMs: () => 0,
      getVolume: () => 0,
      getRelativeVolume: () => 0,
      setRelativeVolume: () => nI,
      setPannerAttr: () => nI,
      setPosition: () => nI,
      setMuffle: () => nI
    };
    class CI {
      constructor(II, JI) {
        this._howl = void 0, this._volumeMultiplier = void 0, this._loadFailed = !1, this._unloaded = !1, this._volumeMultiplier = new wI.g, this._volumeMultiplier.setMultiplierType("globalVolume", JI), this._howl = (0, gI.countDecodesAs)(new mI.Howl({
          src: [...(0, pI.w)(II).src],
          pool: 15
        }), "sound"), this._howl.once("loaderror", (() => {
          this._loadFailed = !0
        }))
      }
      play() {
        let II = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const JI = this._howl.play(EI.c);
        II && this._howl.loop(!0, JI);
        let iI = 1;
        (0, EI.g)(this._howl, this._volumeMultiplier.getTotalMultipliedVal(), JI);
        const pI = {
          stop: () => {
            var II;
            return null === (II = this.liveHowl()) || void 0 === II || II.stop(JI), pI
          },
          fade: (II, iI, rI) => {
            var mI;
            return null === (mI = this.liveHowl()) || void 0 === mI || mI.fade(II, iI, rI, JI), pI
          },
          rate: II => {
            var iI;
            return null === (iI = this.liveHowl()) || void 0 === iI || iI.rate(II, JI), pI
          },
          stopsAtOnce: () => this._howl.playing(JI) && !this._howl._playLock,
          isAlive: () => {
            const II = this._howl._soundById(JI);
            return !this._loadFailed && !!II && !II._ended
          },
          getDurationMs: () => this._howl._soundById(JI) ? 1e3 * this._howl.duration(JI) / this._howl.rate(JI) : 0,
          getVolume: () => iI * this._volumeMultiplier.getTotalMultipliedVal(),
          getRelativeVolume: () => iI,
          setRelativeVolume: II => {
            if (II > 1) throw new Error("Volume should be <= 1");
            iI = DI.d.get("soundOnFromAd") ? II : 0;
            const rI = this.liveHowl();
            return rI && (0, EI.g)(rI, Math.min(1, iI * this._volumeMultiplier.getTotalMultipliedVal()), JI), pI
          },
          setPannerAttr: II => {
            let {
              coneInnerAngle: iI,
              coneOuterAngle: rI = 360,
              coneOuterGain: mI,
              distanceModel: EI,
              maxDistance: gI,
              panningModel: wI,
              refDistance: MI,
              rolloffFactor: uI
            } = II;
            return this._setPannerAttr({
              id: JI,
              coneInnerAngle: iI,
              coneOuterAngle: rI,
              coneOuterGain: mI,
              distanceModel: EI,
              maxDistance: gI,
              panningModel: wI,
              refDistance: MI,
              rolloffFactor: uI
            }), pI
          },
          setPosition: II => {
            var iI;
            return null === (iI = this.liveHowl()) || void 0 === iI || iI.pos(II[2], II[1], II[0], JI), pI
          },
          setMuffle: II => {
            const iI = this.liveHowl();
            return iI && (0, KI.b)(iI, JI, II), pI
          }
        };
        return pI
      }
      liveHowl() {
        return this._unloaded ? null : this._howl
      }
      loaded() {
        return "loaded" === this._howl.state()
      }
      unloadOnceIdle() {
        (0, EI.h)(this._howl, (() => {
          this._unloaded = !0
        }))
      }
      setGlobalVolume(II) {
        this._volumeMultiplier.setMultiplierType("globalVolume", II), this._howl.volume(II)
      }
      _setPannerAttr(II) {
        let {
          id: JI,
          coneInnerAngle: iI = 360,
          coneOuterAngle: pI = 360,
          coneOuterGain: rI = 0,
          distanceModel: mI = "inverse",
          maxDistance: EI = 1e3,
          panningModel: gI = "HRTF",
          refDistance: wI = eI.h,
          rolloffFactor: MI = 1
        } = II;
        const uI = this.liveHowl();
        if (null === uI) return;
        uI.pannerAttr({
          coneOuterAngle: pI
        }, JI);
        const xI = {
          coneInnerAngle: iI,
          coneOuterAngle: pI,
          coneOuterGain: rI,
          distanceModel: mI,
          maxDistance: EI,
          panningModel: gI,
          refDistance: wI,
          rolloffFactor: MI
        };
        uI.pannerAttr(xI, JI)
      }
    }
    const FI = new class {
      constructor() {
        this.stereoSounds = {}, this.spatialSounds = {}, this.spatialVoices = new LI.e, this.idlePreloads = new Set, this.idlePreloadGeneration = 0, PI.p.subscribe("appManagerUpdated|soundVolume", (II => {
          const JI = Object.values(this.stereoSounds).concat(Object.values(this.spatialSounds));
          for (const iI of JI) iI.setGlobalVolume(II)
        }))
      }
      play(II, JI) {
        var iI;
        let mI, EI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null === (iI = (0, kI.h)()) || void 0 === iI ? void 0 : iI.rG,
          gI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : eI.e,
          wI = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : eI.h,
          uI = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
        var PI;
        (0, kI.h)() ? mI = !!Array.isArray(EI) || (0, MI.c)(EI) !== (null === (PI = (0, kI.h)()) || void 0 === PI ? void 0 : PI.rG): mI = !1;
        const DI = (0, pI.l)(II),
          XI = this.loadSound(mI ? this.spatialSounds : this.stereoSounds, II);
        if (!mI) {
          const II = XI.play(uI);
          return II.setRelativeVolume(JI), II
        }
        const HI = (0, kI.h)(),
          qI = Array.isArray(EI) ? EI : HI.nC.wZ(EI),
          hI = HI.nC.wZ(HI.rG);
        if (!qI || xI().sqrDist(qI, hI) > gI * gI) return nI;
        let KI;
        if (!uI) {
          if (!this.spatialVoices.admit({
              group: yI.has(DI) ? null : (0, LI.l)(II),
              loudness: (0, LI.h)(JI, xI().Ru(qI, hI), wI),
              startMs: performance.now(),
              getDurationMs: () => {
                var II, JI;
                return null !== (II = null === (JI = KI) || void 0 === JI ? void 0 : JI.getDurationMs()) && void 0 !== II ? II : 0
              },
              isAlive: () => {
                var II, JI;
                return null !== (II = null === (JI = KI) || void 0 === JI ? void 0 : JI.isAlive()) && void 0 !== II && II
              },
              canStop: () => {
                var II, JI;
                return null !== (II = null === (JI = KI) || void 0 === JI ? void 0 : JI.stopsAtOnce()) && void 0 !== II && II
              },
              stop: () => {
                var II;
                null === (II = KI) || void 0 === II || II.stop()
              }
            })) return nI
        }
        return KI = XI.play(uI), KI.setRelativeVolume(JI), KI.setPannerAttr({
          refDistance: wI
        }), KI.setPosition([qI[0], qI[1] + rI.g.ue * rI.g.playerEyeToHeightRatio, qI[2]]), !uI && (0, ZI.g)() && (0, ZI.e)(DI, II, qI[0] - hI[0], qI[2] - hI[2]), KI
      }
      preload(II) {
        const JI = (0, pI.q)(II) ? [II] : (0, pI.z)(II);
        if (0 === JI.length) throw new Error(`Invalid sound name ${II} (no sound has it or starts with it)`);
        for (const iI of JI) this.loadSound(this.stereoSounds, iI)
      }
      preloadAtIdle(II) {
        let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : qI.c;
        const iI = II.filter((II => !this.idlePreloads.has(II)));
        for (const rI of iI) this.idlePreloads.add(rI);
        const pI = this.idlePreloadGeneration;
        (0, HI.e)(iI, {
          ...JI,
          lJ: () => pI !== this.idlePreloadGeneration,
          fetchFile: II => {
            this.idlePreloads.delete(II);
            try {
              return this.preload(II), Promise.resolve()
            } catch (JI) {
              return Promise.reject(JI)
            }
          }
        })
      }
      loadSound(II, JI) {
        const iI = II[JI];
        if (iI) return iI;
        const rI = this.makeSound(II, JI);
        for (const EI of null !== (mI = (0, pI.u)(JI)) && void 0 !== mI ? mI : []) {
          var mI;
          II[EI] || this.makeSound(II, EI)
        }
        return rI
      }
      makeSound(II, JI) {
        (0, qI.f)(JI);
        const iI = new CI(JI, DI.d.get("soundVolume"));
        return II[JI] = iI, iI
      }
      freeSoundsAfterGame() {
        (0, hI.d)(), this.idlePreloadGeneration++, this.idlePreloads.clear(), this.freeSounds()
      }
      freeSounds() {
        for (const II of [this.stereoSounds, this.spatialSounds])
          for (const [JI, iI] of Object.entries(II)) !XI.b.has((0, pI.l)(JI)) && iI.loaded() && (iI.unloadOnceIdle(), delete II[JI])
      }
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);