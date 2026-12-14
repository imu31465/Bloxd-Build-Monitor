export const id = 257;
export const ids = [255, 257];
export const modules = {
  41365: (YY, QY, bY) => {
    bY.r(QY), bY.d(QY, {
      openTeamRace: () => pQ,
      showTeamRaceResult: () => ZQ
    });
    bY(4526), bY(38644), bY(38649);
    var lY = bY(1391),
      HY = bY.n(lY),
      vY = bY(64),
      qY = bY(1517),
      BY = bY(1776),
      VY = bY(37820),
      yY = bY(4044),
      pY = bY(1813),
      ZY = bY(3059),
      fY = bY(1900),
      CY = bY(1914),
      oY = bY(4120),
      FY = bY(4734),
      xY = bY(4846),
      KY = bY(2004),
      eY = bY(4801),
      DY = bY(4904),
      GY = bY(3928),
      AY = bY(38596),
      LY = bY(3067),
      mY = bY(4476),
      PY = bY(1921),
      rY = bY(6843),
      jY = bY(1418);

    function cY(YY, QY) {
      return YY(`teamRace:team_${QY}`)
    }

    function hY(YY) {
      return `TeamRaceTeam-${YY}`
    }

    function wY(YY) {
      let {
        team: QY
      } = YY;
      const {
        t: bY
      } = (0, qY.B)();
      return (0, jY.jsxs)("span", {
        className: HY()("TeamRaceTeamName", hY(QY)),
        children: [(0, jY.jsx)(rY.b, {
          team: QY
        }), " ", cY(bY, QY)]
      })
    }

    function dY(YY) {
      const [QY, bY] = YY.teams, lY = QY.superGems + bY.superGems;
      if (lY <= 0 || QY.superGems === bY.superGems) return [50, 50];
      const HY = QY.superGems > bY.superGems,
        [vY, qY] = HY ? [QY.superGems, bY.superGems] : [bY.superGems, QY.superGems],
        BY = qY > 0 ? Math.min(Math.ceil(100 * vY / lY), 99) : 100;
      return HY ? [BY, 100 - BY] : [100 - BY, BY]
    }

    function gY(YY) {
      let {
        race: QY
      } = YY;
      const {
        t: bY
      } = (0, qY.B)(), [lY, BY] = QY.teams, VY = dY(QY), yY = VY[0], [pY, ZY] = (0, vY.useState)(50);
      return (0, vY.useEffect)((() => {
        const YY = requestAnimationFrame((() => {
          ZY(yY)
        }));
        return () => {
          cancelAnimationFrame(YY)
        }
      }), [yY]), (0, jY.jsxs)("div", {
        className: "TeamRaceVersus",
        children: [(0, jY.jsx)("div", {
          className: "TeamRaceVersusTeams",
          children: QY.teams.map(((YY, lY) => {
            let {
              team: qY
            } = YY;
            return (0, jY.jsxs)(vY.Fragment, {
              children: [1 === lY && (0, jY.jsx)("div", {
                className: "TeamRaceVs",
                children: bY("teamRace:vs")
              }), (0, jY.jsxs)("div", {
                className: HY()("TeamRaceCrest", hY(qY), {
                  TeamRaceCrestOwn: qY === QY.own.team
                }),
                children: [(0, jY.jsx)("div", {
                  className: "TeamRaceCrestEmblem",
                  children: (0, jY.jsx)(rY.b, {
                    team: qY,
                    large: !0
                  })
                }), (0, jY.jsxs)("div", {
                  className: "TeamRaceCrestText",
                  children: [(0, jY.jsx)("span", {
                    className: "TeamRaceTeamName",
                    children: cY(bY, qY)
                  }), (0, jY.jsx)("span", {
                    className: "TeamRaceShare",
                    children: bY("teamRace:share", {
                      share: VY[lY]
                    })
                  })]
                })]
              })]
            }, qY)
          }))
        }), (0, jY.jsxs)("div", {
          className: HY()("TeamRaceTugBar", hY(BY.team)),
          role: "img",
          "aria-label": bY("teamRace:sharesA11y", {
            first: cY(bY, lY.team),
            firstShare: VY[0],
            second: cY(bY, BY.team),
            secondShare: VY[1]
          }),
          children: [(0, jY.jsx)("div", {
            className: HY()("TeamRaceTugFill", hY(lY.team)),
            style: {
              transform: `scaleX(${pY/100})`
            }
          }), (0, jY.jsx)("div", {
            className: "TeamRaceTugEdge",
            style: {
              transform: `translateX(${pY}%)`
            }
          })]
        })]
      })
    }

    function zY(YY) {
      let {
        race: QY
      } = YY;
      const {
        t: bY,
        selectedLanguage: lY
      } = (0, qY.B)();
      if (Date.now() >= QY.endsAtMs) {
        const YY = (0, qY.e)(lY.code, "teamRace:raceOver", QY.fixAtMs, {
          day: "numeric",
          month: "short"
        });
        return (0, jY.jsx)("span", {
          className: "TeamRaceOver SmallTextBold",
          children: bY("teamRace:raceOver", {
            date: YY
          })
        })
      }
      return (0, jY.jsxs)("span", {
        className: "TeamRaceClock",
        children: [(0, jY.jsx)(pY.e, {
          name: "hourglass"
        }), (0, jY.jsx)(mY.g, {
          toTime: QY.endsAtMs,
          short: !0
        })]
      })
    }
    const iY = "nova";

    function uY(YY, QY) {
      return "boots" === QY && null !== YY.restPack ? {
        pack: YY.restPack,
        cut: !1
      } : {
        pack: YY.topPack,
        cut: "boots" === QY
      }
    }

    function OY(YY, QY) {
      return null === uY(YY, QY).pack
    }

    function WY(YY, QY) {
      var bY, lY;
      const {
        pack: HY,
        cut: vY
      } = uY(YY, QY), qY = null !== (bY = null === HY ? null : null === (lY = (0, DY.l)(HY)) || void 0 === lY ? void 0 : lY.cosmetics) && void 0 !== bY ? bY : KY.e[iY].cosmetics;
      return vY ? {
        shoes: qY.shoes
      } : qY
    }

    function tY(YY) {
      var QY;
      let {
        prizes: bY,
        piece: lY,
        className: vY,
        onOpen: BY
      } = YY;
      const {
        t: VY
      } = (0, qY.B)(), {
        pack: yY,
        cut: ZY
      } = uY(bY, lY), fY = null !== (QY = null === yY ? null : (0, eY.b)(yY)) && void 0 !== QY ? QY : (0, LY.j)(iY), CY = HY()("TeamRaceArt", vY, {
        TeamRaceArtFeet: ZY
      }), oY = (0, jY.jsx)("img", {
        src: fY,
        alt: "",
        draggable: !1
      });
      return void 0 === BY ? (0, jY.jsx)("div", {
        className: CY,
        children: oY
      }) : (0, jY.jsxs)("button", {
        type: "button",
        className: HY()(CY, "TeamRaceArtButton"),
        "aria-label": VY("teamRace:seePrize"),
        onClick: BY,
        children: [oY, (0, jY.jsx)(pY.e, {
          className: "TeamRaceArtZoom",
          name: "magnifying-glass-plus"
        })]
      })
    }

    function EY(YY, QY) {
      const {
        topPack: bY,
        restPack: lY
      } = YY;
      return (0, vY.useMemo)((() => ({
        cosmetics: WY({
          topPack: bY,
          restPack: lY
        }, QY),
        emote: null
      })), [bY, lY, QY])
    }

    function UY(YY) {
      let {
        prizes: QY,
        piece: bY,
        name: lY
      } = YY;
      const HY = EY(QY, bY);
      return (0, jY.jsx)("div", {
        className: "TeamRaceArt TeamRaceHeroArt TeamRaceHeroWorn",
        role: "img",
        "aria-label": lY,
        children: (0, jY.jsx)(AY.d, {
          outfit: HY,
          fallback: (0, jY.jsx)(tY, {
            prizes: QY,
            piece: bY,
            className: "TeamRaceHeroWornFallback"
          })
        })
      })
    }

    function NY(YY, QY) {
      return "boots" === QY && (null !== YY.restPack || null === YY.topPack)
    }

    function IY(YY) {
      let {
        prizes: QY,
        piece: bY,
        reveal: lY = !1,
        onOpen: BY,
        name: VY = "",
        children: yY
      } = YY;
      const {
        t: pY
      } = (0, qY.B)(), ZY = (0, vY.useRef)(null);
      return (0, PY.d)(ZY), (0, jY.jsxs)("div", {
        className: HY()("TeamRaceHero", {
          TeamRaceHeroReveal: lY
        }),
        children: [(0, jY.jsx)("div", {
          ref: ZY,
          className: "TeamRaceRays",
          "aria-hidden": !0
        }), lY && (0, jY.jsx)(sY, {}), lY && NY(QY, bY) ? (0, jY.jsx)(UY, {
          prizes: QY,
          piece: bY,
          name: VY
        }) : (0, jY.jsx)(tY, {
          prizes: QY,
          piece: bY,
          className: "TeamRaceHeroArt",
          onOpen: BY
        }), OY(QY, bY) && (0, jY.jsx)("div", {
          className: "TeamRaceArtComing SmallTextBold",
          children: pY("teamRace:artComingSoon")
        }), yY]
      })
    }

    function sY() {
      return (0, jY.jsx)("div", {
        className: "TeamRaceBurst",
        "aria-hidden": !0,
        children: Array.from({
          length: 8
        }, ((YY, QY) => (0, jY.jsx)("span", {
          style: {
            transform: `rotate(${45*QY}deg)`
          }
        }, QY)))
      })
    }

    function nY(YY) {
      let {
        team: QY
      } = YY;
      const {
        t: bY
      } = (0, qY.B)();
      return (0, jY.jsxs)("span", {
        className: HY()("TeamRaceBadge", hY(QY)),
        children: [(0, jY.jsx)(pY.e, {
          name: "award"
        }), bY("teamRace:profileBadge")]
      })
    }

    function MY(YY) {
      return "rest" === YY ? "boots" : "skin"
    }

    function aY(YY, QY, bY) {
      return "boots" === bY ? function(YY, QY) {
        return null === QY ? YY("teamRace:skinBoots") : (0, GY.h)(QY)
      }(YY, QY.restPack) : function(YY, QY) {
        return null === QY ? YY("teamRace:fullSkin") : (0, GY.h)(QY)
      }(YY, QY.topPack)
    }
    const XY = "\0";

    function TY(YY) {
      let {
        labelKey: QY,
        gems: bY,
        options: lY
      } = YY;
      const {
        t: HY
      } = (0, qY.B)(), [vY, BY = ""] = HY(QY, {
        ...lY,
        gems: XY
      }).split(XY).map((YY => YY.replace(/^ | $/g, "\xa0")));
      return (0, jY.jsxs)(jY.Fragment, {
        children: [vY, void 0 === bY ? (0, jY.jsx)(oY.g, {}) : (0, jY.jsx)(oY.c, {
          amount: bY
        }), BY]
      })
    }

    function RY(YY, QY) {
      return null !== QY && QY <= YY.topPlaces ? "top" : null !== QY && QY <= YY.prizePlaces ? "skin" : "rest"
    }

    function SY(YY) {
      let {
        race: QY,
        team: bY,
        openPrize: lY
      } = YY;
      const {
        t: vY
      } = (0, qY.B)(), BY = QY.prizes[bY], VY = cY(vY, bY), yY = null === QY.result && QY.own.team === bY && QY.own.superGems > 0 ? MY(RY(QY, QY.own.place)) : null, ZY = [{
        piece: "skin",
        title: vY("teamRace:topPlayers", {
          places: QY.prizePlaces,
          team: VY
        })
      }, {
        piece: "boots",
        title: vY("teamRace:everyoneElse")
      }];
      return (0, jY.jsxs)("div", {
        className: "TeamRacePrizeShow",
        children: [(0, jY.jsx)(IY, {
          prizes: BY,
          piece: "skin",
          onOpen: () => {
            lY("skin")
          },
          children: (0, jY.jsxs)("div", {
            className: "TeamRaceHeroLabel SmallTextBold",
            children: [(0, jY.jsx)(rY.b, {
              team: bY
            }), " ", vY("teamRace:ifTeamWins", {
              team: VY
            })]
          })
        }), (0, jY.jsx)("div", {
          className: "TeamRaceTiers",
          children: ZY.map((YY => {
            let {
              piece: QY,
              title: bY
            } = YY;
            const qY = aY(vY, BY, QY);
            return (0, jY.jsxs)("button", {
              type: "button",
              className: HY()("TeamRaceTier", `TeamRaceTier-${QY}`, {
                TeamRaceTierOwn: yY === QY
              }),
              "aria-label": `${bY}: ${qY}. ${vY("teamRace:seePrize")}`,
              onClick: () => {
                lY(QY)
              },
              children: [(0, jY.jsx)(tY, {
                prizes: BY,
                piece: QY
              }), (0, jY.jsxs)("div", {
                className: "TeamRaceTierText",
                children: [(0, jY.jsx)("span", {
                  className: "TeamRaceTierRank SmallTextBold",
                  children: bY
                }), (0, jY.jsx)("span", {
                  className: "TeamRaceTierPrize",
                  children: qY
                })]
              }), (0, jY.jsx)(pY.e, {
                className: "TeamRaceTierZoom",
                name: "magnifying-glass-plus"
              }), yY === QY && (0, jY.jsx)("span", {
                className: "TeamRaceTierYou SmallTextBold",
                children: vY("teamRace:you")
              })]
            }, QY)
          }))
        })]
      })
    }

    function JY(YY) {
      let {
        race: QY,
        team: bY,
        piece: lY,
        back: vY
      } = YY;
      const {
        t: BY
      } = (0, qY.B)(), VY = QY.prizes[bY], yY = cY(BY, bY), ZY = EY(VY, lY);
      return (0, jY.jsxs)("div", {
        className: "PremiumCurrencyPurchase TeamRace TeamRacePrizeDetail",
        children: [(0, jY.jsx)("div", {
          className: "PremiumCurrencyPurchaseTitle SmallTextBold",
          children: aY(BY, VY, lY)
        }), (0, jY.jsxs)("div", {
          className: "TeamRacePrizeDetailStage",
          children: [(0, jY.jsx)(AY.d, {
            outfit: ZY
          }), OY(VY, lY) && (0, jY.jsx)("div", {
            className: "TeamRaceArtComing SmallTextBold",
            children: BY("teamRace:artComingSoon")
          })]
        }), null === QY.result && (0, jY.jsxs)("div", {
          className: "TeamRacePrizeDetailWho SmallTextBold",
          children: ["boots" === lY ? BY("teamRace:bootsGoTo", {
            team: yY
          }) : BY("teamRace:skinGoesTo", {
            team: yY,
            places: QY.prizePlaces
          }), "skin" === lY && (0, jY.jsxs)("span", {
            className: HY()("TeamRacePrizeDetailBadge", hY(bY)),
            children: [(0, jY.jsx)(pY.e, {
              className: "TeamRacePrizeDetailBadgeIcon",
              name: "award"
            }), (0, jY.jsxs)("span", {
              className: "TeamRacePrizeDetailBadgeText",
              children: [(0, jY.jsx)("span", {
                className: "TeamRacePrizeDetailBadgeName",
                children: BY("teamRace:profileBadge")
              }), BY("teamRace:badgeGoesTo", {
                team: yY,
                places: QY.topPlaces
              })]
            })]
          })]
        }), (0, jY.jsx)(fY.Y, {
          className: "TeamRaceAction",
          onClick: vY,
          children: BY("teamRace:back")
        })]
      })
    }

    function kY(YY, QY) {
      const [bY, lY] = (0, vY.useState)(null);
      return [null === bY ? null : (0, jY.jsx)(JY, {
        race: YY,
        team: bY.team,
        piece: bY.piece,
        back: () => {
          lY(null)
        }
      }), function(YY) {
        lY({
          team: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : QY,
          piece: YY
        })
      }]
    }

    function YQ(YY) {
      let {
        race: QY
      } = YY;
      const {
        t: bY
      } = (0, qY.B)(), {
        team: lY,
        place: HY,
        prizeCutoff: vY,
        superGems: BY
      } = QY.own, VY = cY(bY, lY);
      if (null !== QY.result) return null;
      if (BY > 0 && "rest" !== RY(QY, HY) || null === vY) return null;
      const yY = Math.max(vY - BY + 1, 1);
      return (0, jY.jsx)("span", {
        className: "TeamRaceStanding",
        children: (0, jY.jsx)(TY, {
          labelKey: "teamRace:gemsToTopPlayers",
          gems: yY,
          options: {
            team: VY,
            places: QY.prizePlaces
          }
        })
      })
    }
    const QQ = -1,
      bQ = ["gold", "silver", "bronze"];

    function lQ(YY) {
      let {
        race: QY,
        team: bY,
        row: lY,
        rowKey: vY,
        open: BY,
        toggle: VY,
        openPrize: yY,
        rowRef: ZY
      } = YY;
      const {
        t: fY
      } = (0, qY.B)(), {
        place: CY,
        superGems: xY,
        isOwn: KY,
        player: eY
      } = lY, DY = RY(QY, CY), GY = null !== CY && CY <= bQ.length ? bQ[CY - 1] : null, AY = null === QY.result, LY = MY(DY), mY = QY.prizes[bY], PY = cY(fY, bY), rY = HY()("SeasonGiftingRow", {
        SeasonGiftingRowOwn: KY,
        SeasonGiftingOwnRow: null === eY
      }), hY = (0, jY.jsxs)(jY.Fragment, {
        children: [(0, jY.jsx)("span", {
          className: HY()("SeasonGiftingRank", {
            TeamRaceMedal: null !== GY
          }, null !== GY && `TeamRaceMedal-${GY}`),
          children: null === CY ? "-" : CY.toLocaleString()
        }), null === eY ? (0, jY.jsx)("span", {
          className: "SeasonGiftingPlayer",
          children: fY("teamRace:you")
        }) : (0, jY.jsx)("div", {
          className: "SeasonGiftingPlayer",
          children: (0, jY.jsx)(FY.f, {
            playerSocialPreview: {
              ...eY,
              location: {
                status: "offline"
              }
            },
            showLocation: !1,
            opensProfileCard: !AY
          })
        }), (0, jY.jsx)(oY.c, {
          className: "SeasonGiftingRowGems SmallTextBold",
          amount: xY
        })]
      });
      return (0, jY.jsxs)("li", {
        ref: ZY,
        className: HY()("TeamRaceRow", {
          TeamRaceRowOpen: BY,
          TeamRaceRowBadgePlace: "top" === DY,
          TeamRaceRowLastBadgePlace: CY === QY.topPlaces
        }),
        children: [AY ? (0, jY.jsx)("button", {
          type: "button",
          className: HY()(rY, "TeamRaceRowButton"),
          "aria-expanded": BY,
          onClick: () => {
            VY(vY)
          },
          children: hY
        }) : (0, jY.jsx)("div", {
          className: rY,
          children: hY
        }), AY && BY && (0, jY.jsxs)("div", {
          className: "TeamRaceRowPrize",
          children: [(0, jY.jsx)(tY, {
            prizes: mY,
            piece: LY,
            onOpen: () => {
              yY(LY, bY)
            }
          }), (0, jY.jsxs)("div", {
            className: "TeamRaceRowPrizeText",
            children: [(0, jY.jsx)("span", {
              className: "TeamRaceRowPrizeName SmallTextBold",
              children: aY(fY, mY, LY)
            }), "top" === DY && (0, jY.jsxs)("span", {
              className: "TeamRaceRowPrizeBadge SmallTextBold",
              children: [(0, jY.jsx)(pY.e, {
                name: "award"
              }), " ", fY("teamRace:profileBadge")]
            }), (0, jY.jsx)("span", {
              className: "TeamRaceRowPrizeWho",
              children: "rest" === DY ? fY("teamRace:bootsGoTo", {
                team: PY
              }) : fY("teamRace:skinGoesTo", {
                team: PY,
                places: "top" === DY ? QY.topPlaces : QY.prizePlaces
              })
            }), "top" === DY && (0, jY.jsx)("span", {
              className: "TeamRaceRowPrizeWho",
              children: fY("teamRace:badgeEitherWay", {
                team: PY,
                places: QY.topPlaces
              })
            })]
          })]
        })]
      })
    }

    function HQ(YY) {
      let {
        race: QY,
        teamState: bY,
        share: lY,
        lists: BY,
        shown: VY,
        openPrize: yY,
        openKey: pY,
        setOpenKey: ZY,
        scrollMemory: fY
      } = YY;
      const {
        t: oY
      } = (0, qY.B)(), {
        team: FY,
        top: xY
      } = bY, KY = YY => {
        ZY(FY, pY === YY ? null : YY)
      }, eY = "loaded" === BY, DY = eY && xY.some((YY => YY.isOwn)), GY = eY && QY.own.team === FY && !DY && QY.own.superGems > 0, AY = (0, vY.useRef)(null), LY = (0, vY.useRef)(null), mY = (0, vY.useRef)(!1);
      return (0, vY.useEffect)((() => {
        const YY = AY.current,
          QY = LY.current;
        if (mY.current || null === YY || 0 === YY.clientHeight) return;
        const bY = fY[FY];
        null !== bY ? (YY.scrollTop = bY, mY.current = !0) : null !== QY && (YY.scrollTop = QY.offsetTop - YY.offsetTop - YY.clientHeight / 2, mY.current = !0)
      }), [DY, VY, eY, fY, FY]), (0, jY.jsxs)("section", {
        className: HY()("SeasonGiftingCard SeasonGiftingLeaderboard TeamRaceList", hY(FY)),
        children: [(0, jY.jsxs)("h2", {
          className: "SeasonGiftingCardTitle",
          children: [(0, jY.jsx)(wY, {
            team: FY
          }), (0, jY.jsx)("span", {
            className: "TeamRaceListShare",
            children: oY("teamRace:share", {
              share: lY
            })
          })]
        }), !eY && (0, jY.jsx)("div", {
          className: "SeasonGiftingStatus",
          children: "error" === BY ? oY("teamRace:leaderboardError") : (0, jY.jsx)(CY.d, {})
        }), eY && 0 === xY.length && !GY && (0, jY.jsx)("p", {
          className: "SeasonGiftingLeaderboardEmpty",
          children: oY("teamRace:noScoreYet")
        }), eY && xY.length > 0 && (0, jY.jsx)("ol", {
          ref: AY,
          className: "SeasonGiftingRows",
          onScroll: YY => {
            fY[FY] = YY.currentTarget.scrollTop
          },
          children: xY.map((YY => (0, jY.jsx)(lQ, {
            race: QY,
            team: FY,
            row: {
              place: YY.place,
              superGems: YY.superGems,
              isOwn: YY.isOwn,
              player: YY.player
            },
            rowKey: YY.place,
            open: pY === YY.place,
            toggle: KY,
            openPrize: yY,
            rowRef: YY.isOwn ? LY : void 0
          }, YY.place)))
        }), GY && (0, jY.jsxs)("div", {
          className: "TeamRaceOwnStanding",
          children: [(0, jY.jsx)("ol", {
            className: "SeasonGiftingRows TeamRaceOwnRows",
            children: (0, jY.jsx)(lQ, {
              race: QY,
              team: FY,
              row: {
                place: QY.own.place,
                superGems: QY.own.superGems,
                isOwn: !0,
                player: null
              },
              rowKey: QQ,
              open: pY === QQ,
              toggle: KY,
              openPrize: yY
            })
          }), (0, jY.jsx)(YQ, {
            race: QY
          })]
        })]
      })
    }

    function vQ(YY) {
      let {
        race: QY,
        lists: bY
      } = YY;
      const {
        t: lY
      } = (0, qY.B)(), [BY, VY] = (0, vY.useState)(QY.own.team), [yY, pY] = kY(QY, QY.own.team), [ZY, fY] = (0, vY.useState)({
        sun: null,
        moon: null
      }), CY = (YY, QY) => {
        fY((bY => ({
          ...bY,
          [YY]: QY
        })))
      }, oY = (0, vY.useRef)({
        sun: null,
        moon: null
      }), FY = dY(QY);
      return null !== yY ? yY : (0, jY.jsxs)("div", {
        className: "PremiumCurrencyPurchase TeamRace TeamRaceLeaderboard",
        children: [(0, jY.jsxs)("div", {
          className: "TeamRaceHead",
          children: [(0, jY.jsx)("div", {
            className: "PremiumCurrencyPurchaseTitle SmallTextBold",
            children: lY("teamRace:leaderboard")
          }), null === QY.result && (0, jY.jsx)(zY, {
            race: QY
          })]
        }), (0, jY.jsx)(xY.e, {
          className: "TeamRaceTabs",
          ariaLabel: lY("teamRace:teamTabs"),
          value: BY,
          onChange: VY,
          options: QY.teams.map(((YY, QY) => {
            let {
              team: bY
            } = YY;
            return {
              value: bY,
              label: (0, jY.jsxs)(jY.Fragment, {
                children: [(0, jY.jsx)(wY, {
                  team: bY
                }), " ", lY("teamRace:share", {
                  share: FY[QY]
                })]
              })
            }
          }))
        }), (0, jY.jsx)("div", {
          className: "SeasonGifting TeamRaceLists",
          children: QY.teams.map(((YY, lY) => (0, jY.jsx)("div", {
            className: HY()("TeamRaceListSlot", {
              TeamRaceListShown: YY.team === BY
            }),
            children: (0, jY.jsx)(HQ, {
              race: QY,
              teamState: YY,
              share: FY[lY],
              lists: bY,
              shown: YY.team === BY,
              openPrize: pY,
              openKey: ZY[YY.team],
              setOpenKey: CY,
              scrollMemory: oY.current
            })
          }, YY.team)))
        })]
      })
    }
    var qQ = bY(6848),
      BQ = bY(6853);

    function VQ(YY) {
      (0, vY.useEffect)((() => {
        YY && VY.soundManager.play("exp_levelup", .6)
      }), [YY])
    }

    function yQ(YY) {
      let QY = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      BY.NotificationProvider.showCustomPopup({
        body: YY,
        middleScreenPopupClassName: HY()("PremiumCurrencyPurchasePopup TeamRacePopup", {
          TeamRacePopupWide: QY
        }),
        unlockPointerKey: "teamRace"
      })
    }

    function pQ(YY, QY) {
      null !== YY.result ? ((0, qQ.g)("result", YY.raceId, QY), ZQ(YY, YY.result, !0)) : (0, qQ.c)("intro", YY.raceId, QY) ? fQ(YY) : ((0, qQ.g)("intro", YY.raceId, QY), yQ((QY => (0, jY.jsx)(oQ, {
        race: YY,
        close: QY
      }))))
    }

    function ZQ(YY, QY) {
      let bY = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      yQ((lY => (0, jY.jsx)(DQ, {
        race: YY,
        result: QY,
        close: lY,
        sting: bY
      })))
    }

    function fQ(YY) {
      yQ((QY => (0, jY.jsx)(KQ, {
        opened: YY,
        close: QY
      })))
    }

    function CQ(YY) {
      let {
        opened: QY
      } = YY;
      const bY = (0, BQ.e)(!0, !0),
        lY = "loaded" === bY.status && bY.race.raceId === QY.raceId;
      return (0, jY.jsx)(vQ, {
        race: lY ? bY.race : QY,
        lists: lY ? "loaded" : "loading" === bY.status ? "loading" : "error"
      })
    }

    function oQ(YY) {
      let {
        race: QY,
        close: bY
      } = YY;
      const {
        t: lY,
        selectedLanguage: vY
      } = (0, qY.B)(), BY = QY.own.team, VY = cY(lY, BY), [yY, pY] = kY(QY, BY);
      if (VQ(!0), null !== yY) return yY;
      const ZY = YY => (0, qY.e)(vY.code, "teamRace:dates", YY, {
        day: "numeric",
        month: "short"
      });
      return (0, jY.jsxs)("div", {
        className: "PremiumCurrencyPurchase TeamRace",
        children: [(0, jY.jsx)("div", {
          className: "TeamRaceKicker SmallTextBold",
          children: lY("teamRace:dates", {
            from: ZY(QY.startsAtMs),
            to: ZY(QY.endsAtMs)
          })
        }), (0, jY.jsxs)("div", {
          className: HY()("TeamRaceReveal", hY(BY)),
          children: [(0, jY.jsxs)("div", {
            className: "TeamRaceRevealEmblem",
            children: [(0, jY.jsx)(sY, {}), (0, jY.jsx)(rY.b, {
              team: BY,
              large: !0
            })]
          }), (0, jY.jsx)("div", {
            className: "PremiumCurrencyPurchaseTitle SmallTextBold TeamRaceOwnTeam",
            children: lY("teamRace:yourTeam", {
              team: VY
            })
          })]
        }), (0, jY.jsx)(gY, {
          race: QY
        }), (0, jY.jsx)("div", {
          className: "TeamRaceLine TeamRaceMostWins SmallTextBold",
          children: (0, jY.jsx)(TY, {
            labelKey: "teamRace:mostWins"
          })
        }), (0, jY.jsx)("div", {
          className: "TeamRaceLine",
          children: lY("teamRace:howItScores", {
            team: VY
          })
        }), (0, jY.jsx)(SY, {
          race: QY,
          team: BY,
          openPrize: pY
        }), (0, jY.jsx)(fY.n, {
          className: "TeamRaceAction",
          onClick: () => {
            bY(), fQ(QY)
          },
          children: lY("teamRace:letsGo")
        })]
      })
    }

    function FQ(YY) {
      let {
        race: QY,
        close: bY,
        from: lY
      } = YY;
      const {
        t: HY
      } = (0, qY.B)();
      return (0, jY.jsxs)(fY.Y, {
        className: "TeamRaceLeaderboardLink",
        analyticsClick: {
          id: "team_race.leaderboard",
          value: lY
        },
        onClick: () => {
          bY(),
            function(YY) {
              yQ((() => (0, jY.jsx)(CQ, {
                opened: YY
              })), !0)
            }(QY)
        },
        children: [(0, jY.jsx)(pY.e, {
          name: "ranking-star"
        }), " ", HY("teamRace:leaderboard")]
      })
    }

    function xQ(YY) {
      let {
        race: QY,
        close: bY
      } = YY;
      const {
        t: lY
      } = (0, qY.B)(), {
        team: vY,
        superGems: BY,
        place: VY
      } = QY.own, yY = cY(lY, vY);
      return (0, jY.jsxs)("div", {
        className: HY()("TeamRaceYou SmallTextBold", hY(vY)),
        children: [(0, jY.jsxs)("span", {
          className: "TeamRaceYouScore",
          children: [(0, jY.jsx)(rY.b, {
            team: vY
          }), 0 === BY && lY("teamRace:yourTeam", {
            team: yY
          }), BY > 0 && (0, jY.jsxs)(jY.Fragment, {
            children: [(0, jY.jsx)(TY, {
              labelKey: "teamRace:yourScore",
              gems: BY
            }), null !== VY && (0, jY.jsx)("span", {
              className: "TeamRacePlace",
              children: lY("teamRace:placeOnTeam", {
                place: VY.toLocaleString(),
                team: yY
              })
            })]
          })]
        }), (0, jY.jsx)(FQ, {
          race: QY,
          close: bY,
          from: "panel"
        }), (0, jY.jsx)(YQ, {
          race: QY
        })]
      })
    }

    function KQ(YY) {
      let {
        opened: QY,
        close: bY
      } = YY;
      const {
        t: lY
      } = (0, qY.B)(), HY = function(YY) {
        const QY = (0, BQ.e)(!0);
        return "loaded" === QY.status && QY.race.raceId === YY.raceId ? QY.race : YY
      }(QY), [vY, BY] = kY(HY, HY.own.team);
      return null !== vY ? vY : (0, jY.jsxs)("div", {
        className: "PremiumCurrencyPurchase TeamRace",
        children: [(0, jY.jsxs)("div", {
          className: "TeamRaceHead",
          children: [(0, jY.jsx)("div", {
            className: "PremiumCurrencyPurchaseTitle SmallTextBold",
            children: lY("teamRace:title")
          }), (0, jY.jsx)(zY, {
            race: HY
          })]
        }), (0, jY.jsx)(gY, {
          race: HY
        }), (0, jY.jsx)("div", {
          className: "TeamRaceLine TeamRaceMostWins SmallTextBold",
          children: (0, jY.jsx)(TY, {
            labelKey: "teamRace:mostWins"
          })
        }), (0, jY.jsx)(xQ, {
          race: HY,
          close: bY
        }), (0, jY.jsx)(SY, {
          race: HY,
          team: HY.own.team,
          openPrize: BY
        }), Date.now() < HY.endsAtMs && (0, jY.jsx)(fY.n, {
          className: "TeamRaceAction",
          analyticsClick: {
            id: "team_race.open_store"
          },
          onClick: () => {
            bY(), (0, ZY.o)({
              mode: "self",
              source: "teamRace"
            })
          },
          children: lY("teamRace:openStore")
        })]
      })
    }

    function eQ(YY) {
      let {
        race: QY,
        result: bY,
        className: lY
      } = YY;
      const {
        t: vY
      } = (0, qY.B)(), {
        team: BY,
        superGems: VY,
        place: yY
      } = QY.own, pY = bY.winningTeam === BY && "top" !== bY.ownPrize && "skin" !== bY.ownPrize && null !== yY && yY <= QY.prizePlaces, ZY = null !== yY && !pY;
      return (0, jY.jsxs)("span", {
        className: HY()("TeamRaceFinalScore", lY, hY(BY)),
        children: [(0, jY.jsx)(TY, {
          labelKey: "teamRace:yourScore",
          gems: VY
        }), ZY && (0, jY.jsx)("span", {
          className: "TeamRacePlace",
          children: vY("teamRace:placeOnTeam", {
            place: yY.toLocaleString(),
            team: cY(vY, BY)
          })
        })]
      })
    }

    function DQ(YY) {
      let {
        race: QY,
        result: bY,
        close: lY,
        sting: vY
      } = YY;
      const {
        t: BY
      } = (0, qY.B)(), {
        winningTeam: VY,
        ownPrize: ZY,
        restPrizeTo: CY
      } = bY, {
        team: oY,
        superGems: FY
      } = QY.own, xY = VY === oY, KY = QY.prizes[oY], eY = cY(BY, oY), DY = MY(null !== ZY && void 0 !== ZY ? ZY : "skin"), GY = aY(BY, KY, DY), AY = null === ZY ? null : "rest" === ZY ? KY.restPack : KY.topPack, [LY, mY] = kY(QY, oY);
      return VQ(vY && null !== ZY), null !== LY ? LY : (0, jY.jsxs)("div", {
        className: HY()("PremiumCurrencyPurchase TeamRace", {
          TeamRaceLost: !xY
        }),
        children: [(0, jY.jsxs)("div", {
          className: HY()("PremiumCurrencyPurchaseTitle SmallTextBold TeamRaceOwnTeam TeamRaceResultTitle", hY(VY)),
          children: [xY && (0, jY.jsxs)(jY.Fragment, {
            children: [(0, jY.jsx)(pY.e, {
              name: "trophy"
            }), " ", BY("teamRace:won", {
              team: eY
            })]
          }), !xY && (0, jY.jsxs)(jY.Fragment, {
            children: [(0, jY.jsx)(rY.b, {
              team: VY
            }), " ", BY("teamRace:otherTeamWon", {
              team: cY(BY, VY)
            })]
          })]
        }), null !== ZY && (0, jY.jsxs)(IY, {
          prizes: KY,
          piece: DY,
          reveal: !0,
          name: GY,
          onOpen: () => {
            mY(DY)
          },
          children: [(0, jY.jsx)("div", {
            className: "TeamRaceHeroLabel SmallTextBold",
            children: BY("teamRace:youGot")
          }), (0, jY.jsx)("div", {
            className: "TeamRaceHeroName",
            children: GY
          }), "top" === ZY && (0, jY.jsx)(nY, {
            team: oY
          }), FY > 0 && (0, jY.jsx)(eQ, {
            className: "TeamRaceHeroScore",
            race: QY,
            result: bY
          })]
        }), (0, jY.jsx)(gY, {
          race: QY
        }), xY && null === ZY && (0, jY.jsx)("div", {
          className: "TeamRaceLine",
          children: BY("spentDuringRace" === CY ? "teamRace:notQualifiedScored" : "teamRace:notQualifiedOpened", {
            team: eY
          })
        }), !xY && (0, jY.jsx)("div", {
          className: "TeamRaceLine",
          children: BY("teamRace:lostThanks", {
            team: eY
          })
        }), !xY && FY > 0 && (0, jY.jsx)(eQ, {
          className: "TeamRaceLine",
          race: QY,
          result: bY
        }), !xY && (0, jY.jsx)("div", {
          className: "TeamRaceLine TeamRaceMuted",
          children: BY("teamRace:lostNoPrize")
        }), !xY && bY.ownBadge && (0, jY.jsxs)("div", {
          className: "TeamRaceLine TeamRaceLostBadge",
          children: [(0, jY.jsx)(nY, {
            team: oY
          }), BY("teamRace:lostBadge", {
            team: eY,
            places: QY.topPlaces
          })]
        }), (0, jY.jsxs)("div", {
          className: "TeamRaceActions",
          children: [(0, jY.jsx)(FQ, {
            race: QY,
            close: lY,
            from: "result"
          }), (0, jY.jsx)(fY.n, {
            className: "TeamRaceAction",
            analyticsClick: null !== AY ? {
              id: "team_race.wear_it",
              value: null !== ZY && void 0 !== ZY ? ZY : void 0
            } : void 0,
            onClick: () => {
              lY(), null !== AY && (0, yY.c)("packGranted")
            },
            children: BY(null !== AY ? "teamRace:wearIt" : "general:ok")
          })]
        })]
      })
    }
  },
  38525: (YY, QY, bY) => {
    bY.d(QY, {
      b: () => vY
    });
    const lY = {
        yaw: .61 * Math.PI,
        pitch: Math.PI / 2.05,
        radius: 30,
        target: [0, 0, 0]
      },
      HY = {
        ...lY,
        radius: 33,
        target: [0, 3.9, 0]
      },
      vY = {
        player: lY,
        store: HY,
        showcase: {
          ...HY,
          target: [0, 1.9, 0]
        }
      }
  },
  37830: (YY, QY, bY) => {
    bY.d(QY, {
      d: () => HY
    });
    var lY = bY(3213);

    function HY(YY) {
      return YY === (0, lY.d)().YM ? (0, lY.d)().pM : YY
    }
  },
  37820: (YY, QY, bY) => {
    bY.r(QY), bY.d(QY, {
      soundManager: () => cY,
      soundVolumes: () => PY
    });
    var lY = bY(12515),
      HY = bY(912),
      vY = bY(7544),
      qY = bY(12510),
      BY = bY(37822),
      VY = bY(37895),
      yY = bY(37830),
      pY = bY(457),
      ZY = bY.n(pY),
      fY = bY(3213),
      CY = bY(37887),
      oY = bY(18),
      FY = bY(16),
      xY = bY(37837),
      KY = bY(37839),
      eY = bY(37846),
      DY = bY(37855),
      GY = bY(37868),
      AY = bY(37873),
      LY = bY(37882);
    const mY = new Set(["note"]),
      PY = {
        gunHeadshot: .96,
        bulletShellBounce: .18,
        firstPersonReload: .24,
        thirdPersonReload: .08,
        gunShot: .4
      };
    const rY = {
      stop: () => rY,
      fade: () => rY,
      rate: () => rY,
      stopsAtOnce: () => !1,
      isAlive: () => !1,
      getDurationMs: () => 0,
      getVolume: () => 0,
      getRelativeVolume: () => 0,
      setRelativeVolume: () => rY,
      setPannerAttr: () => rY,
      setPosition: () => rY,
      setMuffle: () => rY
    };
    class jY {
      constructor(YY, QY) {
        this._howl = void 0, this._volumeMultiplier = void 0, this._loadFailed = !1, this._unloaded = !1, this._volumeMultiplier = new VY.f, this._volumeMultiplier.setMultiplierType("globalVolume", QY), this._howl = (0, BY.countDecodesAs)(new vY.Howl({
          src: [...(0, lY.s)(YY).src],
          pool: 15
        }), "sound"), this._howl.once("loaderror", (() => {
          this._loadFailed = !0
        }))
      }
      play() {
        let YY = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const QY = this._howl.play(qY.c);
        YY && this._howl.loop(!0, QY);
        let bY = 1;
        (0, qY.d)(this._howl, this._volumeMultiplier.getTotalMultipliedVal(), QY);
        const lY = {
          stop: () => {
            var YY;
            return null === (YY = this.liveHowl()) || void 0 === YY || YY.stop(QY), lY
          },
          fade: (YY, bY, HY) => {
            var vY;
            return null === (vY = this.liveHowl()) || void 0 === vY || vY.fade(YY, bY, HY, QY), lY
          },
          rate: YY => {
            var bY;
            return null === (bY = this.liveHowl()) || void 0 === bY || bY.rate(YY, QY), lY
          },
          stopsAtOnce: () => this._howl.playing(QY) && !this._howl._playLock,
          isAlive: () => {
            const YY = this._howl._soundById(QY);
            return !this._loadFailed && !!YY && !YY._ended
          },
          getDurationMs: () => this._howl._soundById(QY) ? 1e3 * this._howl.duration(QY) / this._howl.rate(QY) : 0,
          getVolume: () => bY * this._volumeMultiplier.getTotalMultipliedVal(),
          getRelativeVolume: () => bY,
          setRelativeVolume: YY => {
            if (YY > 1) throw new Error("Volume should be <= 1");
            bY = FY.d.get("soundOnFromAd") ? YY : 0;
            const HY = this.liveHowl();
            return HY && (0, qY.d)(HY, Math.min(1, bY * this._volumeMultiplier.getTotalMultipliedVal()), QY), lY
          },
          setPannerAttr: YY => {
            let {
              coneInnerAngle: bY,
              coneOuterAngle: HY = 360,
              coneOuterGain: vY,
              distanceModel: qY,
              maxDistance: BY,
              panningModel: VY,
              refDistance: yY,
              rolloffFactor: pY
            } = YY;
            return this._setPannerAttr({
              id: QY,
              coneInnerAngle: bY,
              coneOuterAngle: HY,
              coneOuterGain: vY,
              distanceModel: qY,
              maxDistance: BY,
              panningModel: VY,
              refDistance: yY,
              rolloffFactor: pY
            }), lY
          },
          setPosition: YY => {
            var bY;
            return null === (bY = this.liveHowl()) || void 0 === bY || bY.pos(YY[2], YY[1], YY[0], QY), lY
          },
          setMuffle: YY => {
            const bY = this.liveHowl();
            return bY && (0, LY.c)(bY, QY, YY), lY
          }
        };
        return lY
      }
      liveHowl() {
        return this._unloaded ? null : this._howl
      }
      loaded() {
        return "loaded" === this._howl.state()
      }
      unloadOnceIdle() {
        (0, qY.e)(this._howl, (() => {
          this._unloaded = !0
        }))
      }
      setGlobalVolume(YY) {
        this._volumeMultiplier.setMultiplierType("globalVolume", YY), this._howl.volume(YY)
      }
      _setPannerAttr(YY) {
        let {
          id: QY,
          coneInnerAngle: bY = 360,
          coneOuterAngle: lY = 360,
          coneOuterGain: HY = 0,
          distanceModel: vY = "inverse",
          maxDistance: qY = 1e3,
          panningModel: BY = "HRTF",
          refDistance: VY = CY.f,
          rolloffFactor: yY = 1
        } = YY;
        const pY = this.liveHowl();
        if (null === pY) return;
        pY.pannerAttr({
          coneOuterAngle: lY
        }, QY);
        const ZY = {
          coneInnerAngle: bY,
          coneOuterAngle: lY,
          coneOuterGain: HY,
          distanceModel: vY,
          maxDistance: qY,
          panningModel: BY,
          refDistance: VY,
          rolloffFactor: yY
        };
        pY.pannerAttr(ZY, QY)
      }
    }
    const cY = new class {
      constructor() {
        this.stereoSounds = {}, this.spatialSounds = {}, this.spatialVoices = new xY.c, this.idlePreloads = new Set, this.idlePreloadGeneration = 0, oY.n.subscribe("appManagerUpdated|soundVolume", (YY => {
          const QY = Object.values(this.stereoSounds).concat(Object.values(this.spatialSounds));
          for (const bY of QY) bY.setGlobalVolume(YY)
        }))
      }
      play(YY, QY) {
        var bY;
        let vY, qY = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null === (bY = (0, fY.d)()) || void 0 === bY ? void 0 : bY.pM,
          BY = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : CY.c,
          VY = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : CY.f,
          pY = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
        var oY;
        (0, fY.d)() ? vY = !!Array.isArray(qY) || (0, yY.d)(qY) !== (null === (oY = (0, fY.d)()) || void 0 === oY ? void 0 : oY.pM): vY = !1;
        const FY = (0, lY.k)(YY),
          KY = this.loadSound(vY ? this.spatialSounds : this.stereoSounds, YY);
        if (!vY) {
          const YY = KY.play(pY);
          return YY.setRelativeVolume(QY), YY
        }
        const eY = (0, fY.d)(),
          DY = Array.isArray(qY) ? qY : eY.Xw.PD(qY),
          GY = eY.Xw.PD(eY.pM);
        if (!DY || ZY().sqrDist(DY, GY) > BY * BY) return rY;
        let LY;
        if (!pY) {
          if (!this.spatialVoices.admit({
              group: mY.has(FY) ? null : (0, xY.j)(YY),
              loudness: (0, xY.g)(QY, ZY().GV(DY, GY), VY),
              startMs: performance.now(),
              getDurationMs: () => {
                var YY, QY;
                return null !== (YY = null === (QY = LY) || void 0 === QY ? void 0 : QY.getDurationMs()) && void 0 !== YY ? YY : 0
              },
              isAlive: () => {
                var YY, QY;
                return null !== (YY = null === (QY = LY) || void 0 === QY ? void 0 : QY.isAlive()) && void 0 !== YY && YY
              },
              canStop: () => {
                var YY, QY;
                return null !== (YY = null === (QY = LY) || void 0 === QY ? void 0 : QY.stopsAtOnce()) && void 0 !== YY && YY
              },
              stop: () => {
                var YY;
                null === (YY = LY) || void 0 === YY || YY.stop()
              }
            })) return rY
        }
        return LY = KY.play(pY), LY.setRelativeVolume(QY), LY.setPannerAttr({
          refDistance: VY
        }), LY.setPosition([DY[0], DY[1] + HY.f.Mf * HY.f.playerEyeToHeightRatio, DY[2]]), !pY && (0, AY.j)() && (0, AY.g)(FY, YY, DY[0] - GY[0], DY[2] - GY[2]), LY
      }
      preload(YY) {
        const QY = (0, lY.q)(YY) ? [YY] : (0, lY.w)(YY);
        if (0 === QY.length) throw new Error(`Invalid sound name ${YY} (no sound has it or starts with it)`);
        for (const bY of QY) this.loadSound(this.stereoSounds, bY)
      }
      preloadAtIdle(YY) {
        let QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : DY.d;
        const bY = YY.filter((YY => !this.idlePreloads.has(YY)));
        for (const HY of bY) this.idlePreloads.add(HY);
        const lY = this.idlePreloadGeneration;
        (0, eY.e)(bY, {
          ...QY,
          iQ: () => lY !== this.idlePreloadGeneration,
          fetchFile: YY => {
            this.idlePreloads.delete(YY);
            try {
              return this.preload(YY), Promise.resolve()
            } catch (QY) {
              return Promise.reject(QY)
            }
          }
        })
      }
      loadSound(YY, QY) {
        const bY = YY[QY];
        if (bY) return bY;
        const HY = this.makeSound(YY, QY);
        for (const qY of null !== (vY = (0, lY.r)(QY)) && void 0 !== vY ? vY : []) {
          var vY;
          YY[qY] || this.makeSound(YY, qY)
        }
        return HY
      }
      makeSound(YY, QY) {
        (0, DY.e)(QY);
        const bY = new jY(QY, FY.d.get("soundVolume"));
        return YY[QY] = bY, bY
      }
      freeSoundsAfterGame() {
        (0, GY.e)(), this.idlePreloadGeneration++, this.idlePreloads.clear(), this.freeSounds()
      }
      freeSounds() {
        for (const YY of [this.stereoSounds, this.spatialSounds])
          for (const [QY, bY] of Object.entries(YY)) !KY.e.has((0, lY.k)(QY)) && bY.loaded() && (bY.unloadOnceIdle(), delete YY[QY])
      }
    }
  }
};
Object.freeze(modules);
for (const YY in modules) Object.freeze(modules[YY]);