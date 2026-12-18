export const id = 280;
export const ids = [278, 280];
export const modules = {
  41695: (ee, Pe, Ne) => {
    Ne.r(Pe), Ne.d(Pe, {
      openTeamRace: () => dP,
      showTeamRaceResult: () => VP
    });
    Ne(4672), Ne(39082), Ne(39089);
    var Me = Ne(1373),
      qe = Ne.n(Me),
      ye = Ne(64),
      Ye = Ne(1535),
      te = Ne(1834),
      le = Ne(38478),
      se = Ne(4123),
      Qe = Ne(1874),
      xe = Ne(3235),
      Re = Ne(1974),
      Le = (Ne(5214), Ne(2742)),
      me = Ne(3988),
      he = Ne(4857),
      ue = Ne(3005),
      He = Ne(2080),
      Xe = Ne(4996),
      de = Ne(5111),
      Ve = Ne(4217),
      Fe = Ne(4036),
      Se = Ne(39058),
      Ze = Ne(3237),
      je = Ne(4609),
      Ke = Ne(1986),
      ze = Ne(7197),
      We = Ne(1411);

    function ke(ee, Pe) {
      return ee(`teamRace:team_${Pe}`)
    }

    function De(ee) {
      return `TeamRaceTeam-${ee}`
    }

    function Je(ee) {
      let {
        team: Pe
      } = ee;
      const {
        t: Ne
      } = (0, Ye.D)();
      return (0, We.jsxs)("span", {
        className: qe()("TeamRaceTeamName", De(Pe)),
        children: [(0, We.jsx)(ze.e, {
          team: Pe
        }), " ", ke(Ne, Pe)]
      })
    }

    function ve(ee) {
      const [Pe, Ne] = ee.teams, Me = Pe.superGems + Ne.superGems;
      if (Me <= 0 || Pe.superGems === Ne.superGems) return [50, 50];
      const qe = Pe.superGems > Ne.superGems,
        [ye, Ye] = qe ? [Pe.superGems, Ne.superGems] : [Ne.superGems, Pe.superGems],
        te = Ye > 0 ? Math.min(Math.ceil(100 * ye / Me), 99) : 100;
      return qe ? [te, 100 - te] : [100 - te, te]
    }

    function pe(ee) {
      let {
        race: Pe
      } = ee;
      const {
        t: Ne
      } = (0, Ye.D)(), [Me, te] = Pe.teams, le = ve(Pe), se = le[0], [Qe, xe] = (0, ye.useState)(50);
      return (0, ye.useEffect)((() => {
        const ee = requestAnimationFrame((() => {
          xe(se)
        }));
        return () => {
          cancelAnimationFrame(ee)
        }
      }), [se]), (0, We.jsxs)("div", {
        className: "TeamRaceVersus",
        children: [(0, We.jsx)("div", {
          className: "TeamRaceVersusTeams",
          children: Pe.teams.map(((ee, Me) => {
            let {
              team: Ye
            } = ee;
            return (0, We.jsxs)(ye.Fragment, {
              children: [1 === Me && (0, We.jsx)("div", {
                className: "TeamRaceVs",
                children: Ne("teamRace:vs")
              }), (0, We.jsxs)("div", {
                className: qe()("TeamRaceCrest", De(Ye), {
                  TeamRaceCrestOwn: Ye === Pe.own.team
                }),
                children: [(0, We.jsx)("div", {
                  className: "TeamRaceCrestEmblem",
                  children: (0, We.jsx)(ze.e, {
                    team: Ye,
                    large: !0
                  })
                }), (0, We.jsxs)("div", {
                  className: "TeamRaceCrestText",
                  children: [(0, We.jsx)("span", {
                    className: "TeamRaceTeamName",
                    children: ke(Ne, Ye)
                  }), (0, We.jsx)("span", {
                    className: "TeamRaceShare",
                    children: Ne("teamRace:share", {
                      share: le[Me]
                    })
                  })]
                })]
              })]
            }, Ye)
          }))
        }), (0, We.jsxs)("div", {
          className: qe()("TeamRaceTugBar", De(te.team)),
          role: "img",
          "aria-label": Ne("teamRace:sharesA11y", {
            first: ke(Ne, Me.team),
            firstShare: le[0],
            second: ke(Ne, te.team),
            secondShare: le[1]
          }),
          children: [(0, We.jsx)("div", {
            className: qe()("TeamRaceTugFill", De(Me.team)),
            style: {
              transform: `scaleX(${Qe/100})`
            }
          }), (0, We.jsx)("div", {
            className: "TeamRaceTugEdge",
            style: {
              transform: `translateX(${Qe}%)`
            }
          })]
        })]
      })
    }

    function Ae(ee) {
      let {
        race: Pe
      } = ee;
      const {
        t: Ne,
        selectedLanguage: Me
      } = (0, Ye.D)();
      if (Date.now() >= Pe.endsAtMs) {
        const ee = (0, Ye.g)(Me.code, "teamRace:raceOver", Pe.fixAtMs, {
          day: "numeric",
          month: "short"
        });
        return (0, We.jsx)("span", {
          className: "TeamRaceOver SmallTextBold",
          children: Ne("teamRace:raceOver", {
            date: ee
          })
        })
      }
      return (0, We.jsxs)("span", {
        className: "TeamRaceClock",
        children: [(0, We.jsx)(Qe.b, {
          name: "hourglass"
        }), (0, We.jsx)(je.e, {
          toTime: Pe.endsAtMs,
          short: !0
        })]
      })
    }
    const ne = "nova",
      Ue = "hands_0";

    function we(ee) {
      var Pe;
      return null !== (Pe = ee.hyperPack) && void 0 !== Pe ? Pe : null
    }

    function Ee(ee, Pe) {
      return "gloves" === Pe ? {
        pack: we(ee),
        cut: !1
      } : "boots" === Pe && null !== ee.restPack ? {
        pack: ee.restPack,
        cut: !1
      } : {
        pack: ee.topPack,
        cut: "boots" === Pe
      }
    }

    function Te(ee, Pe) {
      return null === Ee(ee, Pe).pack
    }

    function oe(ee, Pe) {
      var Ne, Me;
      if ("gloves" === Pe) {
        var qe, ye;
        const Pe = we(ee);
        return null !== (qe = null === Pe ? null : null === (ye = (0, de.l)(Pe)) || void 0 === ye ? void 0 : ye.cosmetics) && void 0 !== qe ? qe : {
          hands: Ue
        }
      }
      const {
        pack: Ye,
        cut: te
      } = Ee(ee, Pe), le = null !== (Ne = null === Ye ? null : null === (Me = (0, de.l)(Ye)) || void 0 === Me ? void 0 : Me.cosmetics) && void 0 !== Ne ? Ne : He.e[ne].cosmetics;
      return te ? {
        shoes: le.shoes
      } : le
    }

    function ge(ee) {
      var Pe;
      let {
        prizes: Ne,
        piece: Me,
        className: ye,
        onOpen: te
      } = ee;
      const {
        t: le
      } = (0, Ye.D)(), {
        pack: se,
        cut: xe
      } = Ee(Ne, Me), Re = "gloves" === Me ? function(ee) {
        var Pe, Ne;
        const Me = we(ee);
        return null !== (Pe = null !== (Ne = null === Me ? null : (0, Xe.c)(Me)) && void 0 !== Ne ? Ne : (0, Xe.g)("hands", Ue)) && void 0 !== Pe ? Pe : (0, Ze.h)(ne)
      }(Ne) : null !== (Pe = null === se ? null : (0, Xe.c)(se)) && void 0 !== Pe ? Pe : (0, Ze.h)(ne), Le = qe()("TeamRaceArt", ye, {
        TeamRaceArtFeet: xe
      }), me = (0, We.jsx)("img", {
        src: Re,
        alt: "",
        draggable: !1
      });
      return void 0 === te ? (0, We.jsx)("div", {
        className: Le,
        children: me
      }) : (0, We.jsxs)("button", {
        type: "button",
        className: qe()(Le, "TeamRaceArtButton"),
        "aria-label": le("teamRace:seePrize"),
        onClick: te,
        children: [me, (0, We.jsx)(Qe.b, {
          className: "TeamRaceArtZoom",
          name: "magnifying-glass-plus"
        })]
      })
    }

    function Ge(ee, Pe) {
      const {
        topPack: Ne,
        restPack: Me
      } = ee, qe = we(ee);
      return (0, ye.useMemo)((() => ({
        cosmetics: oe({
          topPack: Ne,
          restPack: Me,
          hyperPack: qe
        }, Pe),
        emote: null
      })), [Ne, Me, qe, Pe])
    }

    function re(ee) {
      let {
        prizes: Pe,
        piece: Ne,
        name: Me
      } = ee;
      const qe = Ge(Pe, Ne);
      return (0, We.jsx)("div", {
        className: "TeamRaceArt TeamRaceHeroArt TeamRaceHeroWorn",
        role: "img",
        "aria-label": Me,
        children: (0, We.jsx)(Se.c, {
          outfit: qe,
          fallback: (0, We.jsx)(ge, {
            prizes: Pe,
            piece: Ne,
            className: "TeamRaceHeroWornFallback"
          })
        })
      })
    }

    function Be(ee, Pe) {
      return "gloves" === Pe || "boots" === Pe && (null !== ee.restPack || null === ee.topPack)
    }

    function Ce(ee) {
      let {
        prizes: Pe,
        piece: Ne,
        reveal: Me = !1,
        onOpen: te,
        name: le = "",
        children: se
      } = ee;
      const {
        t: Qe
      } = (0, Ye.D)(), xe = (0, ye.useRef)(null);
      return (0, Ke.e)(xe), (0, We.jsxs)("div", {
        className: qe()("TeamRaceHero", {
          TeamRaceHeroReveal: Me
        }),
        children: [(0, We.jsx)("div", {
          ref: xe,
          className: "TeamRaceRays",
          "aria-hidden": !0
        }), Me && (0, We.jsx)(fe, {}), Me && Be(Pe, Ne) ? (0, We.jsx)(re, {
          prizes: Pe,
          piece: Ne,
          name: le
        }) : (0, We.jsx)(ge, {
          prizes: Pe,
          piece: Ne,
          className: "TeamRaceHeroArt",
          onOpen: te
        }), Te(Pe, Ne) && (0, We.jsx)("div", {
          className: "TeamRaceArtComing SmallTextBold",
          children: Qe("teamRace:artComingSoon")
        }), se]
      })
    }

    function fe() {
      return (0, We.jsx)("div", {
        className: "TeamRaceBurst",
        "aria-hidden": !0,
        children: Array.from({
          length: 8
        }, ((ee, Pe) => (0, We.jsx)("span", {
          style: {
            transform: `rotate(${45*Pe}deg)`
          }
        }, Pe)))
      })
    }

    function Ie(ee) {
      let {
        team: Pe
      } = ee;
      const {
        t: Ne
      } = (0, Ye.D)();
      return (0, We.jsxs)("span", {
        className: qe()("TeamRaceBadge", De(Pe)),
        children: [(0, We.jsx)(Qe.b, {
          name: "award"
        }), Ne("teamRace:profileBadge")]
      })
    }

    function ie(ee) {
      return "rest" === ee ? "boots" : "skin"
    }

    function Oe(ee, Pe, Ne) {
      return "gloves" === Ne ? function(ee, Pe) {
        return null === Pe ? ee("teamRace:skinGloves") : (0, Fe.j)(Pe)
      }(ee, we(Pe)) : "boots" === Ne ? function(ee, Pe) {
        return null === Pe ? ee("teamRace:skinBoots") : (0, Fe.j)(Pe)
      }(ee, Pe.restPack) : function(ee, Pe) {
        return null === Pe ? ee("teamRace:fullSkin") : (0, Fe.j)(Pe)
      }(ee, Pe.topPack)
    }
    const ce = "\0";

    function ae(ee) {
      let {
        labelKey: Pe,
        gems: Ne,
        options: Me
      } = ee;
      const {
        t: qe
      } = (0, Ye.D)(), [ye, te = ""] = qe(Pe, {
        ...Me,
        gems: ce
      }).split(ce).map((ee => ee.replace(/^ | $/g, "\xa0")));
      return (0, We.jsxs)(We.Fragment, {
        children: [ye, void 0 === Ne ? (0, We.jsx)(Ve.h, {}) : (0, We.jsx)(Ve.d, {
          amount: Ne
        }), te]
      })
    }

    function be(ee, Pe) {
      return null !== Pe && Pe <= ee.topPlaces ? "top" : null !== Pe && Pe <= ee.prizePlaces ? "skin" : "rest"
    }

    function eP(ee) {
      let {
        race: Pe,
        team: Ne,
        openPrize: Me
      } = ee;
      const {
        t: qe
      } = (0, Ye.D)(), ye = Pe.prizes[Ne], te = ke(qe, Ne), le = null === Pe.result && Pe.own.team === Ne && Pe.own.superGems > 0 ? ie(be(Pe, Pe.own.place)) : null, se = [{
        piece: "skin",
        title: qe("teamRace:topPlayers", {
          places: Pe.prizePlaces,
          team: te
        })
      }, {
        piece: "boots",
        title: qe("teamRace:everyoneElse")
      }];
      return (0, We.jsxs)("div", {
        className: "TeamRacePrizeShow",
        children: [(0, We.jsx)(Ce, {
          prizes: ye,
          piece: "skin",
          onOpen: () => {
            Me("skin")
          },
          children: (0, We.jsxs)("div", {
            className: "TeamRaceHeroLabel SmallTextBold",
            children: [(0, We.jsx)(ze.e, {
              team: Ne
            }), " ", qe("teamRace:ifTeamWins", {
              team: te
            })]
          })
        }), (0, We.jsx)("div", {
          className: "TeamRaceTiers",
          children: se.map((ee => {
            let {
              piece: Pe,
              title: Ne
            } = ee;
            return (0, We.jsx)(PP, {
              prizes: ye,
              piece: Pe,
              title: Ne,
              own: le === Pe,
              onOpen: Me
            }, Pe)
          }))
        })]
      })
    }

    function PP(ee) {
      let {
        prizes: Pe,
        piece: Ne,
        title: Me,
        own: ye = !1,
        className: te,
        onOpen: le
      } = ee;
      const {
        t: se
      } = (0, Ye.D)(), xe = Oe(se, Pe, Ne);
      return (0, We.jsxs)("button", {
        type: "button",
        className: qe()("TeamRaceTier", `TeamRaceTier-${Ne}`, te, {
          TeamRaceTierOwn: ye
        }),
        "aria-label": `${Me}: ${xe}. ${se("teamRace:seePrize")}`,
        onClick: () => {
          le(Ne)
        },
        children: [(0, We.jsx)(ge, {
          prizes: Pe,
          piece: Ne
        }), (0, We.jsxs)("div", {
          className: "TeamRaceTierText",
          children: [(0, We.jsx)("span", {
            className: "TeamRaceTierRank SmallTextBold",
            children: Me
          }), (0, We.jsx)("span", {
            className: "TeamRaceTierPrize",
            children: xe
          })]
        }), (0, We.jsx)(Qe.b, {
          className: "TeamRaceTierZoom",
          name: "magnifying-glass-plus"
        }), ye && (0, We.jsx)("span", {
          className: "TeamRaceTierYou SmallTextBold",
          children: se("teamRace:you")
        })]
      })
    }

    function NP(ee) {
      var Pe;
      let {
        race: Ne,
        close: Me
      } = ee;
      (0, Le.usePurchasesAllowed)(), (0, he.h)();
      const qe = null !== (Pe = Ne.hyperBonus) && void 0 !== Pe ? Pe : null;
      return null === qe || Date.now() >= Ne.endsAtMs ? null : qe.subscribed ? (0, We.jsx)("div", {
        className: "TeamRaceHyperLine",
        children: (0, We.jsx)(ae, {
          labelKey: "teamRace:hyperYours",
          gems: qe.dailySuperGems
        })
      }) : (0, me.j)() && (0, Le.subscriptionsSold)() ? (0, We.jsx)(ue.d, {
        className: "HyperRankOneOff TeamRaceHyperLine",
        analyticsClick: {
          id: "team_race.hyper_rank_subscribe"
        },
        onClick: () => {
          Me(), (0, me.q)(void 0, "teamRaceHyperRank")
        },
        children: (0, We.jsx)(ae, {
          labelKey: "teamRace:hyperAdds",
          gems: qe.dailySuperGems
        })
      }) : null
    }

    function MP(ee) {
      let {
        prizes: Pe,
        openPrize: Ne
      } = ee;
      const {
        t: Me
      } = (0, Ye.D)();
      return (0, We.jsx)(PP, {
        prizes: Pe,
        piece: "gloves",
        title: Me("teamRace:hyperPiece"),
        className: "TeamRaceHyperPiece",
        onOpen: Ne
      })
    }
    var qP = Ne(1982),
      yP = Ne(4928),
      YP = Ne(5060);

    function tP(ee) {
      let {
        race: Pe,
        team: Ne,
        piece: Me,
        back: ye
      } = ee;
      const {
        t: te
      } = (0, Ye.D)(), le = Pe.prizes[Ne], se = ke(te, Ne), xe = Ge(le, Me);
      return (0, We.jsxs)("div", {
        className: "PremiumCurrencyPurchase TeamRace TeamRacePrizeDetail",
        children: [(0, We.jsx)("div", {
          className: "PremiumCurrencyPurchaseTitle SmallTextBold",
          children: Oe(te, le, Me)
        }), (0, We.jsxs)("div", {
          className: "TeamRacePrizeDetailStage",
          children: [(0, We.jsx)(Se.c, {
            outfit: xe
          }), Te(le, Me) && (0, We.jsx)("div", {
            className: "TeamRaceArtComing SmallTextBold",
            children: te("teamRace:artComingSoon")
          })]
        }), null === Pe.result && (0, We.jsxs)("div", {
          className: "TeamRacePrizeDetailWho SmallTextBold",
          children: ["boots" === Me && te("teamRace:bootsGoTo", {
            team: se
          }), "skin" === Me && te("teamRace:skinGoesTo", {
            team: se,
            places: Pe.prizePlaces
          }), "skin" === Me && (0, We.jsxs)("span", {
            className: qe()("TeamRacePrizeDetailBadge", De(Ne)),
            children: [(0, We.jsx)(Qe.b, {
              className: "TeamRacePrizeDetailBadgeIcon",
              name: "award"
            }), (0, We.jsxs)("span", {
              className: "TeamRacePrizeDetailBadgeText",
              children: [(0, We.jsx)("span", {
                className: "TeamRacePrizeDetailBadgeName",
                children: te("teamRace:profileBadge")
              }), te("teamRace:badgeGoesTo", {
                team: se,
                places: Pe.topPlaces
              })]
            })]
          })]
        }), (0, We.jsx)(Re.Z, {
          className: "TeamRaceAction",
          onClick: ye,
          children: te("teamRace:back")
        })]
      })
    }

    function lP(ee, Pe) {
      const [Ne, Me] = (0, ye.useState)(null);
      return [null === Ne ? null : (0, We.jsx)(tP, {
        race: ee,
        team: Ne.team,
        piece: Ne.piece,
        back: () => {
          Me(null)
        }
      }), function(ee) {
        Me({
          team: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Pe,
          piece: ee
        })
      }]
    }

    function sP(ee) {
      let {
        race: Pe
      } = ee;
      const {
        t: Ne
      } = (0, Ye.D)(), {
        team: Me,
        place: qe,
        prizeCutoff: ye,
        superGems: te
      } = Pe.own, le = ke(Ne, Me);
      if (null !== Pe.result) return null;
      if (te > 0 && "rest" !== be(Pe, qe) || null === ye) return null;
      const se = Math.max(ye - te + 1, 1);
      return (0, We.jsx)("span", {
        className: "TeamRaceStanding",
        children: (0, We.jsx)(ae, {
          labelKey: "teamRace:gemsToTopPlayers",
          gems: se,
          options: {
            team: le,
            places: Pe.prizePlaces
          }
        })
      })
    }
    const QP = -1,
      xP = ["gold", "silver", "bronze"];

    function RP(ee) {
      let {
        race: Pe,
        team: Ne,
        row: Me,
        rowKey: ye,
        open: te,
        toggle: le,
        openPrize: se,
        rowRef: xe
      } = ee;
      const {
        t: Re
      } = (0, Ye.D)(), {
        place: Le,
        superGems: me,
        isOwn: he,
        player: ue
      } = Me, He = be(Pe, Le), Xe = null !== Le && Le <= xP.length ? xP[Le - 1] : null, de = null === Pe.result, Fe = ie(He), Se = Pe.prizes[Ne], Ze = ke(Re, Ne), je = qe()("SeasonGiftingRow", {
        SeasonGiftingRowOwn: he,
        SeasonGiftingOwnRow: null === ue
      }), Ke = (0, We.jsxs)(We.Fragment, {
        children: [(0, We.jsx)("span", {
          className: qe()("SeasonGiftingRank", {
            TeamRaceMedal: null !== Xe
          }, null !== Xe && `TeamRaceMedal-${Xe}`),
          children: null === Le ? "-" : Le.toLocaleString()
        }), null === ue ? (0, We.jsx)("span", {
          className: "SeasonGiftingPlayer",
          children: Re("teamRace:you")
        }) : (0, We.jsx)("div", {
          className: "SeasonGiftingPlayer",
          children: (0, We.jsx)(yP.f, {
            playerSocialPreview: {
              ...ue,
              location: {
                status: "offline"
              }
            },
            showLocation: !1,
            opensProfileCard: !de
          })
        }), (0, We.jsx)(Ve.d, {
          className: "SeasonGiftingRowGems SmallTextBold",
          amount: me
        })]
      });
      return (0, We.jsxs)("li", {
        ref: xe,
        className: qe()("TeamRaceRow", {
          TeamRaceRowOpen: te,
          TeamRaceRowBadgePlace: "top" === He,
          TeamRaceRowLastBadgePlace: Le === Pe.topPlaces
        }),
        children: [de ? (0, We.jsx)("button", {
          type: "button",
          className: qe()(je, "TeamRaceRowButton"),
          "aria-expanded": te,
          onClick: () => {
            le(ye)
          },
          children: Ke
        }) : (0, We.jsx)("div", {
          className: je,
          children: Ke
        }), de && te && (0, We.jsxs)("div", {
          className: "TeamRaceRowPrize",
          children: [(0, We.jsx)(ge, {
            prizes: Se,
            piece: Fe,
            onOpen: () => {
              se(Fe, Ne)
            }
          }), (0, We.jsxs)("div", {
            className: "TeamRaceRowPrizeText",
            children: [(0, We.jsx)("span", {
              className: "TeamRaceRowPrizeName SmallTextBold",
              children: Oe(Re, Se, Fe)
            }), "top" === He && (0, We.jsxs)("span", {
              className: "TeamRaceRowPrizeBadge SmallTextBold",
              children: [(0, We.jsx)(Qe.b, {
                name: "award"
              }), " ", Re("teamRace:profileBadge")]
            }), (0, We.jsx)("span", {
              className: "TeamRaceRowPrizeWho",
              children: "rest" === He ? Re("teamRace:bootsGoTo", {
                team: Ze
              }) : Re("teamRace:skinGoesTo", {
                team: Ze,
                places: "top" === He ? Pe.topPlaces : Pe.prizePlaces
              })
            }), "top" === He && (0, We.jsx)("span", {
              className: "TeamRaceRowPrizeWho",
              children: Re("teamRace:badgeEitherWay", {
                team: Ze,
                places: Pe.topPlaces
              })
            })]
          })]
        })]
      })
    }

    function LP(ee) {
      let {
        race: Pe,
        teamState: Ne,
        share: Me,
        lists: te,
        shown: le,
        openPrize: se,
        openKey: Qe,
        setOpenKey: xe,
        scrollMemory: Re
      } = ee;
      const {
        t: Le
      } = (0, Ye.D)(), {
        team: me,
        top: he
      } = Ne, ue = ee => {
        xe(me, Qe === ee ? null : ee)
      }, He = "loaded" === te, Xe = He && he.some((ee => ee.isOwn)), de = He && Pe.own.team === me && !Xe && Pe.own.superGems > 0, Ve = (0, ye.useRef)(null), Fe = (0, ye.useRef)(null), Se = (0, ye.useRef)(!1);
      return (0, ye.useEffect)((() => {
        const ee = Ve.current,
          Pe = Fe.current;
        if (Se.current || null === ee || 0 === ee.clientHeight) return;
        const Ne = Re[me];
        null !== Ne ? (ee.scrollTop = Ne, Se.current = !0) : null !== Pe && (ee.scrollTop = Pe.offsetTop - ee.offsetTop - ee.clientHeight / 2, Se.current = !0)
      }), [Xe, le, He, Re, me]), (0, We.jsxs)("section", {
        className: qe()("SeasonGiftingCard SeasonGiftingLeaderboard TeamRaceList", De(me)),
        children: [(0, We.jsxs)("h2", {
          className: "SeasonGiftingCardTitle",
          children: [(0, We.jsx)(Je, {
            team: me
          }), (0, We.jsx)("span", {
            className: "TeamRaceListShare",
            children: Le("teamRace:share", {
              share: Me
            })
          })]
        }), !He && (0, We.jsx)("div", {
          className: "SeasonGiftingStatus",
          children: "error" === te ? Le("teamRace:leaderboardError") : (0, We.jsx)(qP.b, {})
        }), He && 0 === he.length && !de && (0, We.jsx)("p", {
          className: "SeasonGiftingLeaderboardEmpty",
          children: Le("teamRace:noScoreYet")
        }), He && he.length > 0 && (0, We.jsx)("ol", {
          ref: Ve,
          className: "SeasonGiftingRows",
          onScroll: ee => {
            Re[me] = ee.currentTarget.scrollTop
          },
          children: he.map((ee => (0, We.jsx)(RP, {
            race: Pe,
            team: me,
            row: {
              place: ee.place,
              superGems: ee.superGems,
              isOwn: ee.isOwn,
              player: ee.player
            },
            rowKey: ee.place,
            open: Qe === ee.place,
            toggle: ue,
            openPrize: se,
            rowRef: ee.isOwn ? Fe : void 0
          }, ee.place)))
        }), de && (0, We.jsxs)("div", {
          className: "TeamRaceOwnStanding",
          children: [(0, We.jsx)("ol", {
            className: "SeasonGiftingRows TeamRaceOwnRows",
            children: (0, We.jsx)(RP, {
              race: Pe,
              team: me,
              row: {
                place: Pe.own.place,
                superGems: Pe.own.superGems,
                isOwn: !0,
                player: null
              },
              rowKey: QP,
              open: Qe === QP,
              toggle: ue,
              openPrize: se
            })
          }), (0, We.jsx)(sP, {
            race: Pe
          })]
        })]
      })
    }

    function mP(ee) {
      let {
        race: Pe,
        lists: Ne
      } = ee;
      const {
        t: Me
      } = (0, Ye.D)(), [te, le] = (0, ye.useState)(Pe.own.team), [se, Qe] = lP(Pe, Pe.own.team), [xe, Re] = (0, ye.useState)({
        sun: null,
        moon: null
      }), Le = (ee, Pe) => {
        Re((Ne => ({
          ...Ne,
          [ee]: Pe
        })))
      }, me = (0, ye.useRef)({
        sun: null,
        moon: null
      }), he = ve(Pe);
      return null !== se ? se : (0, We.jsxs)("div", {
        className: "PremiumCurrencyPurchase TeamRace TeamRaceLeaderboard",
        children: [(0, We.jsxs)("div", {
          className: "TeamRaceHead",
          children: [(0, We.jsx)("div", {
            className: "PremiumCurrencyPurchaseTitle SmallTextBold",
            children: Me("teamRace:leaderboard")
          }), null === Pe.result && (0, We.jsx)(Ae, {
            race: Pe
          })]
        }), (0, We.jsx)(YP.d, {
          className: "TeamRaceTabs",
          ariaLabel: Me("teamRace:teamTabs"),
          value: te,
          onChange: le,
          options: Pe.teams.map(((ee, Pe) => {
            let {
              team: Ne
            } = ee;
            return {
              value: Ne,
              label: (0, We.jsxs)(We.Fragment, {
                children: [(0, We.jsx)(Je, {
                  team: Ne
                }), " ", Me("teamRace:share", {
                  share: he[Pe]
                })]
              })
            }
          }))
        }), (0, We.jsx)("div", {
          className: "SeasonGifting TeamRaceLists",
          children: Pe.teams.map(((ee, Me) => (0, We.jsx)("div", {
            className: qe()("TeamRaceListSlot", {
              TeamRaceListShown: ee.team === te
            }),
            children: (0, We.jsx)(LP, {
              race: Pe,
              teamState: ee,
              share: he[Me],
              lists: Ne,
              shown: ee.team === te,
              openPrize: Qe,
              openKey: xe[ee.team],
              setOpenKey: Le,
              scrollMemory: me.current
            })
          }, ee.team)))
        })]
      })
    }
    var hP = Ne(7199),
      uP = Ne(7203);

    function HP(ee) {
      (0, ye.useEffect)((() => {
        ee && le.soundManager.play("exp_levelup", .6)
      }), [ee])
    }

    function XP(ee) {
      let Pe = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      te.NotificationProvider.showCustomPopup({
        body: ee,
        middleScreenPopupClassName: qe()("PremiumCurrencyPurchasePopup TeamRacePopup", {
          TeamRacePopupWide: Pe
        }),
        unlockPointerKey: "teamRace"
      })
    }

    function dP(ee, Pe) {
      null !== ee.result ? ((0, hP.i)("result", ee.raceId, Pe), VP(ee, ee.result, !0)) : (0, hP.e)("intro", ee.raceId, Pe) ? FP(ee) : ((0, hP.i)("intro", ee.raceId, Pe), XP((Pe => (0, We.jsx)(ZP, {
        race: ee,
        close: Pe
      }))))
    }

    function VP(ee, Pe) {
      let Ne = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      XP((Me => (0, We.jsx)(kP, {
        race: ee,
        result: Pe,
        close: Me,
        sting: Ne
      })))
    }

    function FP(ee) {
      XP((Pe => (0, We.jsx)(zP, {
        opened: ee,
        close: Pe
      })))
    }

    function SP(ee) {
      let {
        opened: Pe
      } = ee;
      const Ne = (0, uP.d)(!0, !0),
        Me = "loaded" === Ne.status && Ne.race.raceId === Pe.raceId;
      return (0, We.jsx)(mP, {
        race: Me ? Ne.race : Pe,
        lists: Me ? "loaded" : "loading" === Ne.status ? "loading" : "error"
      })
    }

    function ZP(ee) {
      let {
        race: Pe,
        close: Ne
      } = ee;
      const {
        t: Me,
        selectedLanguage: ye
      } = (0, Ye.D)(), te = Pe.own.team, le = ke(Me, te), [se, Qe] = lP(Pe, te);
      if (HP(!0), null !== se) return se;
      const xe = ee => (0, Ye.g)(ye.code, "teamRace:dates", ee, {
        day: "numeric",
        month: "short"
      });
      return (0, We.jsxs)("div", {
        className: "PremiumCurrencyPurchase TeamRace",
        children: [(0, We.jsx)("div", {
          className: "TeamRaceKicker SmallTextBold",
          children: Me("teamRace:dates", {
            from: xe(Pe.startsAtMs),
            to: xe(Pe.endsAtMs)
          })
        }), (0, We.jsxs)("div", {
          className: qe()("TeamRaceReveal", De(te)),
          children: [(0, We.jsxs)("div", {
            className: "TeamRaceRevealEmblem",
            children: [(0, We.jsx)(fe, {}), (0, We.jsx)(ze.e, {
              team: te,
              large: !0
            })]
          }), (0, We.jsx)("div", {
            className: "PremiumCurrencyPurchaseTitle SmallTextBold TeamRaceOwnTeam",
            children: Me("teamRace:yourTeam", {
              team: le
            })
          })]
        }), (0, We.jsx)(pe, {
          race: Pe
        }), (0, We.jsx)("div", {
          className: "TeamRaceLine TeamRaceMostWins SmallTextBold",
          children: (0, We.jsx)(ae, {
            labelKey: "teamRace:mostWins"
          })
        }), (0, We.jsx)("div", {
          className: "TeamRaceLine",
          children: Me("teamRace:howItScores", {
            team: le
          })
        }), (0, We.jsx)(eP, {
          race: Pe,
          team: te,
          openPrize: Qe
        }), (0, We.jsx)(Re.m, {
          className: "TeamRaceAction",
          onClick: () => {
            Ne(), FP(Pe)
          },
          children: Me("teamRace:letsGo")
        })]
      })
    }

    function jP(ee) {
      let {
        race: Pe,
        close: Ne,
        from: Me
      } = ee;
      const {
        t: qe
      } = (0, Ye.D)();
      return (0, We.jsxs)(Re.Z, {
        className: "TeamRaceLeaderboardLink",
        analyticsClick: {
          id: "team_race.leaderboard",
          value: Me
        },
        onClick: () => {
          Ne(),
            function(ee) {
              XP((() => (0, We.jsx)(SP, {
                opened: ee
              })), !0)
            }(Pe)
        },
        children: [(0, We.jsx)(Qe.b, {
          name: "ranking-star"
        }), " ", qe("teamRace:leaderboard")]
      })
    }

    function KP(ee) {
      let {
        race: Pe,
        close: Ne
      } = ee;
      const {
        t: Me
      } = (0, Ye.D)(), {
        team: ye,
        superGems: te,
        place: le
      } = Pe.own, se = ke(Me, ye);
      return (0, We.jsxs)("div", {
        className: qe()("TeamRaceYou SmallTextBold", De(ye)),
        children: [(0, We.jsxs)("span", {
          className: "TeamRaceYouScore",
          children: [(0, We.jsx)(ze.e, {
            team: ye
          }), 0 === te && Me("teamRace:yourTeam", {
            team: se
          }), te > 0 && (0, We.jsxs)(We.Fragment, {
            children: [(0, We.jsx)(ae, {
              labelKey: "teamRace:yourScore",
              gems: te
            }), null !== le && (0, We.jsx)("span", {
              className: "TeamRacePlace",
              children: Me("teamRace:placeOnTeam", {
                place: le.toLocaleString(),
                team: se
              })
            })]
          })]
        }), (0, We.jsx)(jP, {
          race: Pe,
          close: Ne,
          from: "panel"
        }), (0, We.jsx)(sP, {
          race: Pe
        })]
      })
    }

    function zP(ee) {
      let {
        opened: Pe,
        close: Ne
      } = ee;
      const {
        t: Me
      } = (0, Ye.D)(), qe = function(ee) {
        const Pe = (0, uP.d)(!0);
        return "loaded" === Pe.status && Pe.race.raceId === ee.raceId ? Pe.race : ee
      }(Pe), [ye, te] = lP(qe, qe.own.team);
      return null !== ye ? ye : (0, We.jsxs)("div", {
        className: "PremiumCurrencyPurchase TeamRace",
        children: [(0, We.jsxs)("div", {
          className: "TeamRaceHead",
          children: [(0, We.jsx)("div", {
            className: "PremiumCurrencyPurchaseTitle SmallTextBold",
            children: Me("teamRace:title")
          }), (0, We.jsx)(Ae, {
            race: qe
          })]
        }), (0, We.jsx)(pe, {
          race: qe
        }), (0, We.jsx)("div", {
          className: "TeamRaceLine TeamRaceMostWins SmallTextBold",
          children: (0, We.jsx)(ae, {
            labelKey: "teamRace:mostWins"
          })
        }), (0, We.jsx)(KP, {
          race: qe,
          close: Ne
        }), (0, We.jsx)(eP, {
          race: qe,
          team: qe.own.team,
          openPrize: te
        }), Date.now() < qe.endsAtMs && (0, We.jsx)(Re.m, {
          className: "TeamRaceAction",
          analyticsClick: {
            id: "team_race.open_store"
          },
          onClick: () => {
            Ne(), (0, xe.o)({
              mode: "self",
              source: "teamRace"
            })
          },
          children: Me("teamRace:openStore")
        }), (0, We.jsx)(NP, {
          race: qe,
          close: Ne
        })]
      })
    }

    function WP(ee) {
      let {
        race: Pe,
        result: Ne,
        className: Me
      } = ee;
      const {
        t: ye
      } = (0, Ye.D)(), {
        team: te,
        superGems: le,
        place: se
      } = Pe.own, Qe = Ne.winningTeam === te && "top" !== Ne.ownPrize && "skin" !== Ne.ownPrize && null !== se && se <= Pe.prizePlaces, xe = null !== se && !Qe;
      return (0, We.jsxs)("span", {
        className: qe()("TeamRaceFinalScore", Me, De(te)),
        children: [(0, We.jsx)(ae, {
          labelKey: "teamRace:yourScore",
          gems: le
        }), xe && (0, We.jsx)("span", {
          className: "TeamRacePlace",
          children: ye("teamRace:placeOnTeam", {
            place: se.toLocaleString(),
            team: ke(ye, te)
          })
        })]
      })
    }

    function kP(ee) {
      let {
        race: Pe,
        result: Ne,
        close: Me,
        sting: ye
      } = ee;
      const {
        t: te
      } = (0, Ye.D)(), {
        winningTeam: le,
        ownPrize: xe,
        restPrizeTo: Le
      } = Ne, {
        team: me,
        superGems: he
      } = Pe.own, ue = le === me, He = Pe.prizes[me], Xe = ke(te, me), de = ie(null !== xe && void 0 !== xe ? xe : "skin"), Ve = Oe(te, He, de), Fe = null === xe ? null : "rest" === xe ? He.restPack : He.topPack, Se = "rest" === xe && !0 === Ne.ownHyperPiece, [Ze, je] = lP(Pe, me);
      return HP(ye && null !== xe), null !== Ze ? Ze : (0, We.jsxs)("div", {
        className: qe()("PremiumCurrencyPurchase TeamRace", {
          TeamRaceLost: !ue,
          TeamRaceWithHyperPiece: Se
        }),
        children: [(0, We.jsxs)("div", {
          className: qe()("PremiumCurrencyPurchaseTitle SmallTextBold TeamRaceOwnTeam TeamRaceResultTitle", De(le)),
          children: [ue && (0, We.jsxs)(We.Fragment, {
            children: [(0, We.jsx)(Qe.b, {
              name: "trophy"
            }), " ", te("teamRace:won", {
              team: Xe
            })]
          }), !ue && (0, We.jsxs)(We.Fragment, {
            children: [(0, We.jsx)(ze.e, {
              team: le
            }), " ", te("teamRace:otherTeamWon", {
              team: ke(te, le)
            })]
          })]
        }), null !== xe && (0, We.jsxs)(Ce, {
          prizes: He,
          piece: de,
          reveal: !0,
          name: Ve,
          onOpen: () => {
            je(de)
          },
          children: [(0, We.jsx)("div", {
            className: "TeamRaceHeroLabel SmallTextBold",
            children: te("teamRace:youGot")
          }), (0, We.jsx)("div", {
            className: "TeamRaceHeroName",
            children: Ve
          }), "top" === xe && (0, We.jsx)(Ie, {
            team: me
          }), he > 0 && (0, We.jsx)(WP, {
            className: "TeamRaceHeroScore",
            race: Pe,
            result: Ne
          })]
        }), Se && (0, We.jsx)(MP, {
          prizes: He,
          openPrize: je
        }), (0, We.jsx)(pe, {
          race: Pe
        }), ue && null === xe && (0, We.jsx)("div", {
          className: "TeamRaceLine",
          children: te("spentDuringRace" === Le ? "teamRace:notQualifiedScored" : "teamRace:notQualifiedOpened", {
            team: Xe
          })
        }), !ue && (0, We.jsx)("div", {
          className: "TeamRaceLine",
          children: te("teamRace:lostThanks", {
            team: Xe
          })
        }), !ue && he > 0 && (0, We.jsx)(WP, {
          className: "TeamRaceLine",
          race: Pe,
          result: Ne
        }), !ue && (0, We.jsx)("div", {
          className: "TeamRaceLine TeamRaceMuted",
          children: te("teamRace:lostNoPrize")
        }), !ue && Ne.ownBadge && (0, We.jsxs)("div", {
          className: "TeamRaceLine TeamRaceLostBadge",
          children: [(0, We.jsx)(Ie, {
            team: me
          }), te("teamRace:lostBadge", {
            team: Xe,
            places: Pe.topPlaces
          })]
        }), (0, We.jsxs)("div", {
          className: "TeamRaceActions",
          children: [(0, We.jsx)(jP, {
            race: Pe,
            close: Me,
            from: "result"
          }), (0, We.jsx)(Re.m, {
            className: "TeamRaceAction",
            analyticsClick: null !== Fe ? {
              id: "team_race.wear_it",
              value: null !== xe && void 0 !== xe ? xe : void 0
            } : void 0,
            onClick: () => {
              Me(), null !== Fe && (0, se.c)("packGranted")
            },
            children: te(null !== Fe ? "teamRace:wearIt" : "general:ok")
          })]
        })]
      })
    }
  },
  38488: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      d: () => qe
    });
    var Me = Ne(3377);

    function qe(ee) {
      return ee === (0, Me.g)().Cp ? (0, Me.g)().Ip : ee
    }
  },
  38478: (ee, Pe, Ne) => {
    Ne.r(Pe), Ne.d(Pe, {
      soundManager: () => ke,
      soundVolumes: () => Ke
    });
    var Me = Ne(13351),
      qe = Ne(923),
      ye = Ne(7918),
      Ye = Ne(13347),
      te = Ne(38486),
      le = Ne(38541),
      se = Ne(38488),
      Qe = Ne(468),
      xe = Ne.n(Qe),
      Re = Ne(3377),
      Le = Ne(38536),
      me = Ne(29),
      he = Ne(23),
      ue = Ne(38493),
      He = Ne(38495),
      Xe = Ne(38500),
      de = Ne(38505),
      Ve = Ne(38507),
      Fe = Ne(38517),
      Se = Ne(38526),
      Ze = Ne(38529);
    const je = new Set(["note"]),
      Ke = {
        gunHeadshot: .96,
        bulletShellBounce: .18,
        firstPersonReload: .24,
        thirdPersonReload: .08,
        gunShot: .4
      };
    const ze = {
      stop: () => ze,
      fade: () => ze,
      rate: () => ze,
      stopsAtOnce: () => !1,
      isAlive: () => !1,
      getDurationMs: () => 0,
      getVolume: () => 0,
      getRelativeVolume: () => 0,
      setRelativeVolume: () => ze,
      setPannerAttr: () => ze,
      setPosition: () => ze,
      setMuffle: () => ze
    };
    class We {
      constructor(ee, Pe) {
        this._howl = void 0, this._volumeMultiplier = void 0, this._loadFailed = !1, this._unloaded = !1, this._volumeMultiplier = new le.g, this._volumeMultiplier.setMultiplierType("globalVolume", Pe), this._howl = (0, te.countDecodesAs)(new ye.Howl({
          src: [...(0, Me.q)(ee).src],
          pool: 15
        }), "sound"), this._howl.once("loaderror", (() => {
          this._loadFailed = !0
        }))
      }
      play() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const Pe = this._howl.play(Ye.d);
        ee && this._howl.loop(!0, Pe);
        let Ne = 1;
        (0, Ye.f)(this._howl, this._volumeMultiplier.getTotalMultipliedVal(), Pe);
        const Me = {
          stop: () => {
            var ee;
            return null === (ee = this.liveHowl()) || void 0 === ee || ee.stop(Pe), Me
          },
          fade: (ee, Ne, qe) => {
            var ye;
            return null === (ye = this.liveHowl()) || void 0 === ye || ye.fade(ee, Ne, qe, Pe), Me
          },
          rate: ee => {
            var Ne;
            return null === (Ne = this.liveHowl()) || void 0 === Ne || Ne.rate(ee, Pe), Me
          },
          stopsAtOnce: () => this._howl.playing(Pe) && !this._howl._playLock,
          isAlive: () => {
            const ee = this._howl._soundById(Pe);
            return !this._loadFailed && !!ee && !ee._ended
          },
          getDurationMs: () => this._howl._soundById(Pe) ? 1e3 * this._howl.duration(Pe) / this._howl.rate(Pe) : 0,
          getVolume: () => Ne * this._volumeMultiplier.getTotalMultipliedVal(),
          getRelativeVolume: () => Ne,
          setRelativeVolume: ee => {
            if (ee > 1) throw new Error("Volume should be <= 1");
            Ne = he.d.get("soundOnFromAd") ? ee : 0;
            const qe = this.liveHowl();
            return qe && (0, Ye.f)(qe, Math.min(1, Ne * this._volumeMultiplier.getTotalMultipliedVal()), Pe), Me
          },
          setPannerAttr: ee => {
            let {
              coneInnerAngle: Ne,
              coneOuterAngle: qe = 360,
              coneOuterGain: ye,
              distanceModel: Ye,
              maxDistance: te,
              panningModel: le,
              refDistance: se,
              rolloffFactor: Qe
            } = ee;
            return this._setPannerAttr({
              id: Pe,
              coneInnerAngle: Ne,
              coneOuterAngle: qe,
              coneOuterGain: ye,
              distanceModel: Ye,
              maxDistance: te,
              panningModel: le,
              refDistance: se,
              rolloffFactor: Qe
            }), Me
          },
          setPosition: ee => {
            var Ne;
            return null === (Ne = this.liveHowl()) || void 0 === Ne || Ne.pos(ee[2], ee[1], ee[0], Pe), Me
          },
          setMuffle: ee => {
            const Ne = this.liveHowl();
            return Ne && (0, Ze.c)(Ne, Pe, ee), Me
          }
        };
        return Me
      }
      liveHowl() {
        return this._unloaded ? null : this._howl
      }
      loaded() {
        return "loaded" === this._howl.state()
      }
      unloadOnceIdle() {
        (0, Ye.i)(this._howl, (() => {
          this._unloaded = !0
        }))
      }
      setGlobalVolume(ee) {
        this._volumeMultiplier.setMultiplierType("globalVolume", ee), this._howl.volume(ee)
      }
      _setPannerAttr(ee) {
        let {
          id: Pe,
          coneInnerAngle: Ne = 360,
          coneOuterAngle: Me = 360,
          coneOuterGain: qe = 0,
          distanceModel: ye = "inverse",
          maxDistance: Ye = 1e3,
          panningModel: te = "HRTF",
          refDistance: le = Le.f,
          rolloffFactor: se = 1
        } = ee;
        const Qe = this.liveHowl();
        if (null === Qe) return;
        Qe.pannerAttr({
          coneOuterAngle: Me
        }, Pe);
        const xe = {
          coneInnerAngle: Ne,
          coneOuterAngle: Me,
          coneOuterGain: qe,
          distanceModel: ye,
          maxDistance: Ye,
          panningModel: te,
          refDistance: le,
          rolloffFactor: se
        };
        Qe.pannerAttr(xe, Pe)
      }
    }
    const ke = new class {
      constructor() {
        this.stereoSounds = {}, this.spatialSounds = {}, this.spatialVoices = new ue.e, this.idlePreloads = new Set, this.idlePreloadGeneration = 0, me.l.subscribe("appManagerUpdated|soundVolume", (ee => {
          const Pe = Object.values(this.stereoSounds).concat(Object.values(this.spatialSounds));
          for (const Ne of Pe) Ne.setGlobalVolume(ee)
        }))
      }
      play(ee, Pe) {
        var Ne;
        let ye, Ye = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null === (Ne = (0, Re.g)()) || void 0 === Ne ? void 0 : Ne.Ip,
          te = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Le.d,
          le = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Le.f,
          Qe = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
        var me;
        (0, Re.g)() ? ye = !!Array.isArray(Ye) || (0, se.d)(Ye) !== (null === (me = (0, Re.g)()) || void 0 === me ? void 0 : me.Ip): ye = !1;
        const he = (0, Me.i)(ee),
          He = this.loadSound(ye ? this.spatialSounds : this.stereoSounds, ee);
        if (!ye) {
          const ee = He.play(Qe);
          return ee.setRelativeVolume(Pe), ee
        }
        const Xe = (0, Re.g)(),
          de = Array.isArray(Ye) ? Ye : Xe.pW.oV(Ye),
          Ve = Xe.pW.oV(Xe.Ip);
        if (!de || xe().sqrDist(de, Ve) > te * te) return ze;
        let Fe;
        if (!Qe) {
          if (!this.spatialVoices.admit({
              group: je.has(he) ? null : (0, ue.j)(ee),
              loudness: (0, ue.h)(Pe, xe().sl(de, Ve), le),
              startMs: performance.now(),
              getDurationMs: () => {
                var ee, Pe;
                return null !== (ee = null === (Pe = Fe) || void 0 === Pe ? void 0 : Pe.getDurationMs()) && void 0 !== ee ? ee : 0
              },
              isAlive: () => {
                var ee, Pe;
                return null !== (ee = null === (Pe = Fe) || void 0 === Pe ? void 0 : Pe.isAlive()) && void 0 !== ee && ee
              },
              canStop: () => {
                var ee, Pe;
                return null !== (ee = null === (Pe = Fe) || void 0 === Pe ? void 0 : Pe.stopsAtOnce()) && void 0 !== ee && ee
              },
              stop: () => {
                var ee;
                null === (ee = Fe) || void 0 === ee || ee.stop()
              }
            })) return ze
        }
        return Fe = He.play(Qe), Fe.setRelativeVolume(Pe), Fe.setPannerAttr({
          refDistance: le
        }), Fe.setPosition([de[0], de[1] + qe.d.jL * qe.d.playerEyeToHeightRatio, de[2]]), !Qe && (0, Se.f)() && (0, Se.e)(he, ee, de[0] - Ve[0], de[2] - Ve[2]), Fe
      }
      preload(ee) {
        const Pe = (0, Me.k)(ee) ? [ee] : (0, Me.s)(ee);
        if (0 === Pe.length) throw new Error(`Invalid sound name ${ee} (no sound has it or starts with it)`);
        for (const Ne of Pe) this.loadSound(this.stereoSounds, Ne)
      }
      preloadAtIdle(ee) {
        let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : de.f;
        const Ne = ee.filter((ee => !this.idlePreloads.has(ee)));
        for (const qe of Ne) this.idlePreloads.add(qe);
        const Me = this.idlePreloadGeneration;
        (0, Xe.b)(Ne, {
          ...Pe,
          fN: () => Me !== this.idlePreloadGeneration,
          fetchFile: ee => {
            this.idlePreloads.delete(ee);
            try {
              return this.preload(ee), Promise.resolve()
            } catch (Pe) {
              return Promise.reject(Pe)
            }
          }
        })
      }
      loadSound(ee, Pe) {
        const Ne = ee[Pe];
        if (Ne) return Ne;
        const qe = this.makeSound(ee, Pe);
        for (const Ye of null !== (ye = (0, Me.n)(Pe)) && void 0 !== ye ? ye : []) {
          var ye;
          ee[Ye] || this.makeSound(ee, Ye)
        }
        return qe
      }
      makeSound(ee, Pe) {
        (0, Ve.b)(Pe);
        const Ne = new We(Pe, he.d.get("soundVolume"));
        return ee[Pe] = Ne, Ne
      }
      freeSoundsAfterGame() {
        (0, Fe.d)(), this.idlePreloadGeneration++, this.idlePreloads.clear(), this.freeSounds()
      }
      freeSounds() {
        for (const ee of [this.stereoSounds, this.spatialSounds])
          for (const [Pe, Ne] of Object.entries(ee)) !He.b.has((0, Me.i)(Pe)) && Ne.loaded() && (Ne.unloadOnceIdle(), delete ee[Pe])
      }
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);