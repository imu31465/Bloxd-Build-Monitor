export const id = 257;
export const ids = [255, 257];
export const modules = {
  41174: (pp, op, gp) => {
    gp.r(op), gp.d(op, {
      openTeamRace: () => bo,
      showTeamRaceResult: () => jo
    });
    gp(4576), gp(38502), gp(38507);
    var Zp = gp(1396),
      Tp = gp.n(Zp),
      zp = gp(64),
      Op = gp(1521),
      Dp = gp(1840),
      ap = gp(37630),
      Bp = gp(4130),
      Ip = gp(1875),
      lp = gp(3170),
      bp = gp(1954),
      jp = gp(1962),
      qp = gp(4208),
      Cp = gp(4782),
      ip = gp(4904),
      Up = gp(2073),
      rp = gp(4861),
      dp = gp(4976),
      Vp = gp(4031),
      vp = gp(38462),
      Sp = gp(3176),
      Rp = gp(4537),
      Fp = gp(1966),
      Ap = gp(6803),
      yp = gp(1620);

    function sp(pp, op) {
      return pp(`teamRace:team_${op}`)
    }

    function Jp(pp) {
      return `TeamRaceTeam-${pp}`
    }

    function Lp(pp) {
      let {
        team: op
      } = pp;
      const {
        t: gp
      } = (0, Op.D)();
      return (0, yp.jsxs)("span", {
        className: Tp()("TeamRaceTeamName", Jp(op)),
        children: [(0, yp.jsx)(Ap.d, {
          team: op
        }), " ", sp(gp, op)]
      })
    }

    function kp(pp) {
      const [op, gp] = pp.teams, Zp = op.superGems + gp.superGems;
      if (Zp <= 0 || op.superGems === gp.superGems) return [50, 50];
      const Tp = op.superGems > gp.superGems,
        [zp, Op] = Tp ? [op.superGems, gp.superGems] : [gp.superGems, op.superGems],
        Dp = Op > 0 ? Math.min(Math.ceil(100 * zp / Zp), 99) : 100;
      return Tp ? [Dp, 100 - Dp] : [100 - Dp, Dp]
    }

    function Mp(pp) {
      let {
        race: op
      } = pp;
      const {
        t: gp
      } = (0, Op.D)(), [Zp, Dp] = op.teams, ap = kp(op), Bp = ap[0], [Ip, lp] = (0, zp.useState)(50);
      return (0, zp.useEffect)((() => {
        const pp = requestAnimationFrame((() => {
          lp(Bp)
        }));
        return () => {
          cancelAnimationFrame(pp)
        }
      }), [Bp]), (0, yp.jsxs)("div", {
        className: "TeamRaceVersus",
        children: [(0, yp.jsx)("div", {
          className: "TeamRaceVersusTeams",
          children: op.teams.map(((pp, Zp) => {
            let {
              team: Op
            } = pp;
            return (0, yp.jsxs)(zp.Fragment, {
              children: [1 === Zp && (0, yp.jsx)("div", {
                className: "TeamRaceVs",
                children: gp("teamRace:vs")
              }), (0, yp.jsxs)("div", {
                className: Tp()("TeamRaceCrest", Jp(Op), {
                  TeamRaceCrestOwn: Op === op.own.team
                }),
                children: [(0, yp.jsx)("div", {
                  className: "TeamRaceCrestEmblem",
                  children: (0, yp.jsx)(Ap.d, {
                    team: Op,
                    large: !0
                  })
                }), (0, yp.jsxs)("div", {
                  className: "TeamRaceCrestText",
                  children: [(0, yp.jsx)("span", {
                    className: "TeamRaceTeamName",
                    children: sp(gp, Op)
                  }), (0, yp.jsx)("span", {
                    className: "TeamRaceShare",
                    children: gp("teamRace:share", {
                      share: ap[Zp]
                    })
                  })]
                })]
              })]
            }, Op)
          }))
        }), (0, yp.jsxs)("div", {
          className: Tp()("TeamRaceTugBar", Jp(Dp.team)),
          role: "img",
          "aria-label": gp("teamRace:sharesA11y", {
            first: sp(gp, Zp.team),
            firstShare: ap[0],
            second: sp(gp, Dp.team),
            secondShare: ap[1]
          }),
          children: [(0, yp.jsx)("div", {
            className: Tp()("TeamRaceTugFill", Jp(Zp.team)),
            style: {
              transform: `scaleX(${Ip/100})`
            }
          }), (0, yp.jsx)("div", {
            className: "TeamRaceTugEdge",
            style: {
              transform: `translateX(${Ip}%)`
            }
          })]
        })]
      })
    }

    function np(pp) {
      let {
        race: op
      } = pp;
      const {
        t: gp,
        selectedLanguage: Zp
      } = (0, Op.D)();
      if (Date.now() >= op.endsAtMs) {
        const pp = (0, Op.f)(Zp.code, "teamRace:raceOver", op.fixAtMs, {
          day: "numeric",
          month: "short"
        });
        return (0, yp.jsx)("span", {
          className: "TeamRaceOver SmallTextBold",
          children: gp("teamRace:raceOver", {
            date: pp
          })
        })
      }
      return (0, yp.jsxs)("span", {
        className: "TeamRaceClock",
        children: [(0, yp.jsx)(Ip.e, {
          name: "hourglass"
        }), (0, yp.jsx)(Rp.f, {
          toTime: op.endsAtMs,
          short: !0
        })]
      })
    }
    const Xp = "nova";

    function mp(pp, op) {
      return "boots" === op && null !== pp.restPack ? {
        pack: pp.restPack,
        cut: !1
      } : {
        pack: pp.topPack,
        cut: "boots" === op
      }
    }

    function Wp(pp, op) {
      return null === mp(pp, op).pack
    }

    function cp(pp, op) {
      var gp, Zp;
      const {
        pack: Tp,
        cut: zp
      } = mp(pp, op), Op = null !== (gp = null === Tp ? null : null === (Zp = (0, dp.g)(Tp)) || void 0 === Zp ? void 0 : Zp.cosmetics) && void 0 !== gp ? gp : Up.d[Xp].cosmetics;
      return zp ? {
        shoes: Op.shoes
      } : Op
    }

    function Gp(pp) {
      var op;
      let {
        prizes: gp,
        piece: Zp,
        className: zp,
        onOpen: Dp
      } = pp;
      const {
        t: ap
      } = (0, Op.D)(), {
        pack: Bp,
        cut: lp
      } = mp(gp, Zp), bp = null !== (op = null === Bp ? null : (0, rp.e)(Bp)) && void 0 !== op ? op : (0, Sp.j)(Xp), jp = Tp()("TeamRaceArt", zp, {
        TeamRaceArtFeet: lp
      }), qp = (0, yp.jsx)("img", {
        src: bp,
        alt: "",
        draggable: !1
      });
      return void 0 === Dp ? (0, yp.jsx)("div", {
        className: jp,
        children: qp
      }) : (0, yp.jsxs)("button", {
        type: "button",
        className: Tp()(jp, "TeamRaceArtButton"),
        "aria-label": ap("teamRace:seePrize"),
        onClick: Dp,
        children: [qp, (0, yp.jsx)(Ip.e, {
          className: "TeamRaceArtZoom",
          name: "magnifying-glass-plus"
        })]
      })
    }

    function wp(pp, op) {
      const {
        topPack: gp,
        restPack: Zp
      } = pp;
      return (0, zp.useMemo)((() => ({
        cosmetics: cp({
          topPack: gp,
          restPack: Zp
        }, op),
        emote: null
      })), [gp, Zp, op])
    }

    function Pp(pp) {
      let {
        prizes: op,
        piece: gp,
        name: Zp
      } = pp;
      const Tp = wp(op, gp);
      return (0, yp.jsx)("div", {
        className: "TeamRaceArt TeamRaceHeroArt TeamRaceHeroWorn",
        role: "img",
        "aria-label": Zp,
        children: (0, yp.jsx)(vp.c, {
          outfit: Tp,
          fallback: (0, yp.jsx)(Gp, {
            prizes: op,
            piece: gp,
            className: "TeamRaceHeroWornFallback"
          })
        })
      })
    }

    function Hp(pp, op) {
      return "boots" === op && (null !== pp.restPack || null === pp.topPack)
    }

    function Yp(pp) {
      let {
        prizes: op,
        piece: gp,
        reveal: Zp = !1,
        onOpen: Dp,
        name: ap = "",
        children: Bp
      } = pp;
      const {
        t: Ip
      } = (0, Op.D)(), lp = (0, zp.useRef)(null);
      return (0, Fp.e)(lp), (0, yp.jsxs)("div", {
        className: Tp()("TeamRaceHero", {
          TeamRaceHeroReveal: Zp
        }),
        children: [(0, yp.jsx)("div", {
          ref: lp,
          className: "TeamRaceRays",
          "aria-hidden": !0
        }), Zp && (0, yp.jsx)(xp, {}), Zp && Hp(op, gp) ? (0, yp.jsx)(Pp, {
          prizes: op,
          piece: gp,
          name: ap
        }) : (0, yp.jsx)(Gp, {
          prizes: op,
          piece: gp,
          className: "TeamRaceHeroArt",
          onOpen: Dp
        }), Wp(op, gp) && (0, yp.jsx)("div", {
          className: "TeamRaceArtComing SmallTextBold",
          children: Ip("teamRace:artComingSoon")
        }), Bp]
      })
    }

    function xp() {
      return (0, yp.jsx)("div", {
        className: "TeamRaceBurst",
        "aria-hidden": !0,
        children: Array.from({
          length: 8
        }, ((pp, op) => (0, yp.jsx)("span", {
          style: {
            transform: `rotate(${45*op}deg)`
          }
        }, op)))
      })
    }

    function Qp(pp) {
      let {
        team: op
      } = pp;
      const {
        t: gp
      } = (0, Op.D)();
      return (0, yp.jsxs)("span", {
        className: Tp()("TeamRaceBadge", Jp(op)),
        children: [(0, yp.jsx)(Ip.e, {
          name: "award"
        }), gp("teamRace:profileBadge")]
      })
    }

    function Ep(pp) {
      return "rest" === pp ? "boots" : "skin"
    }

    function hp(pp, op, gp) {
      return "boots" === gp ? function(pp, op) {
        return null === op ? pp("teamRace:skinBoots") : (0, Vp.k)(op)
      }(pp, op.restPack) : function(pp, op) {
        return null === op ? pp("teamRace:fullSkin") : (0, Vp.k)(op)
      }(pp, op.topPack)
    }
    const tp = "\0";

    function ep(pp) {
      let {
        labelKey: op,
        gems: gp,
        options: Zp
      } = pp;
      const {
        t: Tp
      } = (0, Op.D)(), [zp, Dp = ""] = Tp(op, {
        ...Zp,
        gems: tp
      }).split(tp).map((pp => pp.replace(/^ | $/g, "\xa0")));
      return (0, yp.jsxs)(yp.Fragment, {
        children: [zp, void 0 === gp ? (0, yp.jsx)(qp.e, {}) : (0, yp.jsx)(qp.b, {
          amount: gp
        }), Dp]
      })
    }

    function fp(pp, op) {
      return null !== op && op <= pp.topPlaces ? "top" : null !== op && op <= pp.prizePlaces ? "skin" : "rest"
    }

    function Kp(pp) {
      let {
        race: op,
        team: gp,
        openPrize: Zp
      } = pp;
      const {
        t: zp
      } = (0, Op.D)(), Dp = op.prizes[gp], ap = sp(zp, gp), Bp = null === op.result && op.own.team === gp && op.own.superGems > 0 ? Ep(fp(op, op.own.place)) : null, lp = [{
        piece: "skin",
        title: zp("teamRace:topPlayers", {
          places: op.prizePlaces,
          team: ap
        })
      }, {
        piece: "boots",
        title: zp("teamRace:everyoneElse")
      }];
      return (0, yp.jsxs)("div", {
        className: "TeamRacePrizeShow",
        children: [(0, yp.jsx)(Yp, {
          prizes: Dp,
          piece: "skin",
          onOpen: () => {
            Zp("skin")
          },
          children: (0, yp.jsxs)("div", {
            className: "TeamRaceHeroLabel SmallTextBold",
            children: [(0, yp.jsx)(Ap.d, {
              team: gp
            }), " ", zp("teamRace:ifTeamWins", {
              team: ap
            })]
          })
        }), (0, yp.jsx)("div", {
          className: "TeamRaceTiers",
          children: lp.map((pp => {
            let {
              piece: op,
              title: gp
            } = pp;
            const Op = hp(zp, Dp, op);
            return (0, yp.jsxs)("button", {
              type: "button",
              className: Tp()("TeamRaceTier", `TeamRaceTier-${op}`, {
                TeamRaceTierOwn: Bp === op
              }),
              "aria-label": `${gp}: ${Op}. ${zp("teamRace:seePrize")}`,
              onClick: () => {
                Zp(op)
              },
              children: [(0, yp.jsx)(Gp, {
                prizes: Dp,
                piece: op
              }), (0, yp.jsxs)("div", {
                className: "TeamRaceTierText",
                children: [(0, yp.jsx)("span", {
                  className: "TeamRaceTierRank SmallTextBold",
                  children: gp
                }), (0, yp.jsx)("span", {
                  className: "TeamRaceTierPrize",
                  children: Op
                })]
              }), (0, yp.jsx)(Ip.e, {
                className: "TeamRaceTierZoom",
                name: "magnifying-glass-plus"
              }), Bp === op && (0, yp.jsx)("span", {
                className: "TeamRaceTierYou SmallTextBold",
                children: zp("teamRace:you")
              })]
            }, op)
          }))
        })]
      })
    }

    function Np(pp) {
      let {
        race: op,
        team: gp,
        piece: Zp,
        back: zp
      } = pp;
      const {
        t: Dp
      } = (0, Op.D)(), ap = op.prizes[gp], Bp = sp(Dp, gp), lp = wp(ap, Zp);
      return (0, yp.jsxs)("div", {
        className: "PremiumCurrencyPurchase TeamRace TeamRacePrizeDetail",
        children: [(0, yp.jsx)("div", {
          className: "PremiumCurrencyPurchaseTitle SmallTextBold",
          children: hp(Dp, ap, Zp)
        }), (0, yp.jsxs)("div", {
          className: "TeamRacePrizeDetailStage",
          children: [(0, yp.jsx)(vp.c, {
            outfit: lp
          }), Wp(ap, Zp) && (0, yp.jsx)("div", {
            className: "TeamRaceArtComing SmallTextBold",
            children: Dp("teamRace:artComingSoon")
          })]
        }), null === op.result && (0, yp.jsxs)("div", {
          className: "TeamRacePrizeDetailWho SmallTextBold",
          children: ["boots" === Zp ? Dp("teamRace:bootsGoTo", {
            team: Bp
          }) : Dp("teamRace:skinGoesTo", {
            team: Bp,
            places: op.prizePlaces
          }), "skin" === Zp && (0, yp.jsxs)("span", {
            className: Tp()("TeamRacePrizeDetailBadge", Jp(gp)),
            children: [(0, yp.jsx)(Ip.e, {
              className: "TeamRacePrizeDetailBadgeIcon",
              name: "award"
            }), (0, yp.jsxs)("span", {
              className: "TeamRacePrizeDetailBadgeText",
              children: [(0, yp.jsx)("span", {
                className: "TeamRacePrizeDetailBadgeName",
                children: Dp("teamRace:profileBadge")
              }), Dp("teamRace:badgeGoesTo", {
                team: Bp,
                places: op.topPlaces
              })]
            })]
          })]
        }), (0, yp.jsx)(bp.Y, {
          className: "TeamRaceAction",
          onClick: zp,
          children: Dp("teamRace:back")
        })]
      })
    }

    function po(pp, op) {
      const [gp, Zp] = (0, zp.useState)(null);
      return [null === gp ? null : (0, yp.jsx)(Np, {
        race: pp,
        team: gp.team,
        piece: gp.piece,
        back: () => {
          Zp(null)
        }
      }), function(pp) {
        Zp({
          team: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : op,
          piece: pp
        })
      }]
    }

    function oo(pp) {
      let {
        race: op
      } = pp;
      const {
        t: gp
      } = (0, Op.D)(), {
        team: Zp,
        place: Tp,
        prizeCutoff: zp,
        superGems: Dp
      } = op.own, ap = sp(gp, Zp);
      if (null !== op.result) return null;
      if (Dp > 0 && "rest" !== fp(op, Tp) || null === zp) return null;
      const Bp = Math.max(zp - Dp + 1, 1);
      return (0, yp.jsx)("span", {
        className: "TeamRaceStanding",
        children: (0, yp.jsx)(ep, {
          labelKey: "teamRace:gemsToTopPlayers",
          gems: Bp,
          options: {
            team: ap,
            places: op.prizePlaces
          }
        })
      })
    }
    const go = -1,
      Zo = ["gold", "silver", "bronze"];

    function To(pp) {
      let {
        race: op,
        team: gp,
        row: Zp,
        rowKey: zp,
        open: Dp,
        toggle: ap,
        openPrize: Bp,
        rowRef: lp
      } = pp;
      const {
        t: bp
      } = (0, Op.D)(), {
        place: jp,
        superGems: ip,
        isOwn: Up,
        player: rp
      } = Zp, dp = fp(op, jp), Vp = null !== jp && jp <= Zo.length ? Zo[jp - 1] : null, vp = null === op.result, Sp = Ep(dp), Rp = op.prizes[gp], Fp = sp(bp, gp), Ap = Tp()("SeasonGiftingRow", {
        SeasonGiftingRowOwn: Up,
        SeasonGiftingOwnRow: null === rp
      }), Jp = (0, yp.jsxs)(yp.Fragment, {
        children: [(0, yp.jsx)("span", {
          className: Tp()("SeasonGiftingRank", {
            TeamRaceMedal: null !== Vp
          }, null !== Vp && `TeamRaceMedal-${Vp}`),
          children: null === jp ? "-" : jp.toLocaleString()
        }), null === rp ? (0, yp.jsx)("span", {
          className: "SeasonGiftingPlayer",
          children: bp("teamRace:you")
        }) : (0, yp.jsx)("div", {
          className: "SeasonGiftingPlayer",
          children: (0, yp.jsx)(Cp.g, {
            playerSocialPreview: {
              ...rp,
              location: {
                status: "offline"
              }
            },
            showLocation: !1,
            opensProfileCard: !vp
          })
        }), (0, yp.jsx)(qp.b, {
          className: "SeasonGiftingRowGems SmallTextBold",
          amount: ip
        })]
      });
      return (0, yp.jsxs)("li", {
        ref: lp,
        className: Tp()("TeamRaceRow", {
          TeamRaceRowOpen: Dp,
          TeamRaceRowBadgePlace: "top" === dp,
          TeamRaceRowLastBadgePlace: jp === op.topPlaces
        }),
        children: [vp ? (0, yp.jsx)("button", {
          type: "button",
          className: Tp()(Ap, "TeamRaceRowButton"),
          "aria-expanded": Dp,
          onClick: () => {
            ap(zp)
          },
          children: Jp
        }) : (0, yp.jsx)("div", {
          className: Ap,
          children: Jp
        }), vp && Dp && (0, yp.jsxs)("div", {
          className: "TeamRaceRowPrize",
          children: [(0, yp.jsx)(Gp, {
            prizes: Rp,
            piece: Sp,
            onOpen: () => {
              Bp(Sp, gp)
            }
          }), (0, yp.jsxs)("div", {
            className: "TeamRaceRowPrizeText",
            children: [(0, yp.jsx)("span", {
              className: "TeamRaceRowPrizeName SmallTextBold",
              children: hp(bp, Rp, Sp)
            }), "top" === dp && (0, yp.jsxs)("span", {
              className: "TeamRaceRowPrizeBadge SmallTextBold",
              children: [(0, yp.jsx)(Ip.e, {
                name: "award"
              }), " ", bp("teamRace:profileBadge")]
            }), (0, yp.jsx)("span", {
              className: "TeamRaceRowPrizeWho",
              children: "rest" === dp ? bp("teamRace:bootsGoTo", {
                team: Fp
              }) : bp("teamRace:skinGoesTo", {
                team: Fp,
                places: "top" === dp ? op.topPlaces : op.prizePlaces
              })
            }), "top" === dp && (0, yp.jsx)("span", {
              className: "TeamRaceRowPrizeWho",
              children: bp("teamRace:badgeEitherWay", {
                team: Fp,
                places: op.topPlaces
              })
            })]
          })]
        })]
      })
    }

    function zo(pp) {
      let {
        race: op,
        teamState: gp,
        share: Zp,
        lists: Dp,
        shown: ap,
        openPrize: Bp,
        openKey: Ip,
        setOpenKey: lp,
        scrollMemory: bp
      } = pp;
      const {
        t: qp
      } = (0, Op.D)(), {
        team: Cp,
        top: ip
      } = gp, Up = pp => {
        lp(Cp, Ip === pp ? null : pp)
      }, rp = "loaded" === Dp, dp = rp && ip.some((pp => pp.isOwn)), Vp = rp && op.own.team === Cp && !dp && op.own.superGems > 0, vp = (0, zp.useRef)(null), Sp = (0, zp.useRef)(null), Rp = (0, zp.useRef)(!1);
      return (0, zp.useEffect)((() => {
        const pp = vp.current,
          op = Sp.current;
        if (Rp.current || null === pp || 0 === pp.clientHeight) return;
        const gp = bp[Cp];
        null !== gp ? (pp.scrollTop = gp, Rp.current = !0) : null !== op && (pp.scrollTop = op.offsetTop - pp.offsetTop - pp.clientHeight / 2, Rp.current = !0)
      }), [dp, ap, rp, bp, Cp]), (0, yp.jsxs)("section", {
        className: Tp()("SeasonGiftingCard SeasonGiftingLeaderboard TeamRaceList", Jp(Cp)),
        children: [(0, yp.jsxs)("h2", {
          className: "SeasonGiftingCardTitle",
          children: [(0, yp.jsx)(Lp, {
            team: Cp
          }), (0, yp.jsx)("span", {
            className: "TeamRaceListShare",
            children: qp("teamRace:share", {
              share: Zp
            })
          })]
        }), !rp && (0, yp.jsx)("div", {
          className: "SeasonGiftingStatus",
          children: "error" === Dp ? qp("teamRace:leaderboardError") : (0, yp.jsx)(jp.d, {})
        }), rp && 0 === ip.length && !Vp && (0, yp.jsx)("p", {
          className: "SeasonGiftingLeaderboardEmpty",
          children: qp("teamRace:noScoreYet")
        }), rp && ip.length > 0 && (0, yp.jsx)("ol", {
          ref: vp,
          className: "SeasonGiftingRows",
          onScroll: pp => {
            bp[Cp] = pp.currentTarget.scrollTop
          },
          children: ip.map((pp => (0, yp.jsx)(To, {
            race: op,
            team: Cp,
            row: {
              place: pp.place,
              superGems: pp.superGems,
              isOwn: pp.isOwn,
              player: pp.player
            },
            rowKey: pp.place,
            open: Ip === pp.place,
            toggle: Up,
            openPrize: Bp,
            rowRef: pp.isOwn ? Sp : void 0
          }, pp.place)))
        }), Vp && (0, yp.jsxs)("div", {
          className: "TeamRaceOwnStanding",
          children: [(0, yp.jsx)("ol", {
            className: "SeasonGiftingRows TeamRaceOwnRows",
            children: (0, yp.jsx)(To, {
              race: op,
              team: Cp,
              row: {
                place: op.own.place,
                superGems: op.own.superGems,
                isOwn: !0,
                player: null
              },
              rowKey: go,
              open: Ip === go,
              toggle: Up,
              openPrize: Bp
            })
          }), (0, yp.jsx)(oo, {
            race: op
          })]
        })]
      })
    }

    function Oo(pp) {
      let {
        race: op,
        lists: gp
      } = pp;
      const {
        t: Zp
      } = (0, Op.D)(), [Dp, ap] = (0, zp.useState)(op.own.team), [Bp, Ip] = po(op, op.own.team), [lp, bp] = (0, zp.useState)({
        sun: null,
        moon: null
      }), jp = (pp, op) => {
        bp((gp => ({
          ...gp,
          [pp]: op
        })))
      }, qp = (0, zp.useRef)({
        sun: null,
        moon: null
      }), Cp = kp(op);
      return null !== Bp ? Bp : (0, yp.jsxs)("div", {
        className: "PremiumCurrencyPurchase TeamRace TeamRaceLeaderboard",
        children: [(0, yp.jsxs)("div", {
          className: "TeamRaceHead",
          children: [(0, yp.jsx)("div", {
            className: "PremiumCurrencyPurchaseTitle SmallTextBold",
            children: Zp("teamRace:leaderboard")
          }), null === op.result && (0, yp.jsx)(np, {
            race: op
          })]
        }), (0, yp.jsx)(ip.d, {
          className: "TeamRaceTabs",
          ariaLabel: Zp("teamRace:teamTabs"),
          value: Dp,
          onChange: ap,
          options: op.teams.map(((pp, op) => {
            let {
              team: gp
            } = pp;
            return {
              value: gp,
              label: (0, yp.jsxs)(yp.Fragment, {
                children: [(0, yp.jsx)(Lp, {
                  team: gp
                }), " ", Zp("teamRace:share", {
                  share: Cp[op]
                })]
              })
            }
          }))
        }), (0, yp.jsx)("div", {
          className: "SeasonGifting TeamRaceLists",
          children: op.teams.map(((pp, Zp) => (0, yp.jsx)("div", {
            className: Tp()("TeamRaceListSlot", {
              TeamRaceListShown: pp.team === Dp
            }),
            children: (0, yp.jsx)(zo, {
              race: op,
              teamState: pp,
              share: Cp[Zp],
              lists: gp,
              shown: pp.team === Dp,
              openPrize: Ip,
              openKey: lp[pp.team],
              setOpenKey: jp,
              scrollMemory: qp.current
            })
          }, pp.team)))
        })]
      })
    }
    var Do = gp(6808),
      ao = gp(6811);

    function Bo(pp) {
      (0, zp.useEffect)((() => {
        pp && ap.soundManager.play("exp_levelup", .6)
      }), [pp])
    }

    function Io(pp) {
      let op = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      Dp.NotificationProvider.showCustomPopup({
        body: pp,
        middleScreenPopupClassName: Tp()("PremiumCurrencyPurchasePopup TeamRacePopup", {
          TeamRacePopupWide: op
        }),
        unlockPointerKey: "teamRace"
      })
    }

    function bo(pp, op) {
      null !== pp.result ? ((0, Do.f)("result", pp.raceId, op), jo(pp, pp.result, !0)) : (0, Do.e)("intro", pp.raceId, op) ? qo(pp) : ((0, Do.f)("intro", pp.raceId, op), Io((op => (0, yp.jsx)(io, {
        race: pp,
        close: op
      }))))
    }

    function jo(pp, op) {
      let gp = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      Io((Zp => (0, yp.jsx)(So, {
        race: pp,
        result: op,
        close: Zp,
        sting: gp
      })))
    }

    function qo(pp) {
      Io((op => (0, yp.jsx)(Vo, {
        opened: pp,
        close: op
      })))
    }

    function Co(pp) {
      let {
        opened: op
      } = pp;
      const gp = (0, ao.c)(!0, !0),
        Zp = "loaded" === gp.status && gp.race.raceId === op.raceId;
      return (0, yp.jsx)(Oo, {
        race: Zp ? gp.race : op,
        lists: Zp ? "loaded" : "loading" === gp.status ? "loading" : "error"
      })
    }

    function io(pp) {
      let {
        race: op,
        close: gp
      } = pp;
      const {
        t: Zp,
        selectedLanguage: zp
      } = (0, Op.D)(), Dp = op.own.team, ap = sp(Zp, Dp), [Bp, Ip] = po(op, Dp);
      if (Bo(!0), null !== Bp) return Bp;
      const lp = pp => (0, Op.f)(zp.code, "teamRace:dates", pp, {
        day: "numeric",
        month: "short"
      });
      return (0, yp.jsxs)("div", {
        className: "PremiumCurrencyPurchase TeamRace",
        children: [(0, yp.jsx)("div", {
          className: "TeamRaceKicker SmallTextBold",
          children: Zp("teamRace:dates", {
            from: lp(op.startsAtMs),
            to: lp(op.endsAtMs)
          })
        }), (0, yp.jsxs)("div", {
          className: Tp()("TeamRaceReveal", Jp(Dp)),
          children: [(0, yp.jsxs)("div", {
            className: "TeamRaceRevealEmblem",
            children: [(0, yp.jsx)(xp, {}), (0, yp.jsx)(Ap.d, {
              team: Dp,
              large: !0
            })]
          }), (0, yp.jsx)("div", {
            className: "PremiumCurrencyPurchaseTitle SmallTextBold TeamRaceOwnTeam",
            children: Zp("teamRace:yourTeam", {
              team: ap
            })
          })]
        }), (0, yp.jsx)(Mp, {
          race: op
        }), (0, yp.jsx)("div", {
          className: "TeamRaceLine TeamRaceMostWins SmallTextBold",
          children: (0, yp.jsx)(ep, {
            labelKey: "teamRace:mostWins"
          })
        }), (0, yp.jsx)("div", {
          className: "TeamRaceLine",
          children: Zp("teamRace:howItScores", {
            team: ap
          })
        }), (0, yp.jsx)(Kp, {
          race: op,
          team: Dp,
          openPrize: Ip
        }), (0, yp.jsx)(bp.m, {
          className: "TeamRaceAction",
          onClick: () => {
            gp(), qo(op)
          },
          children: Zp("teamRace:letsGo")
        })]
      })
    }

    function Uo(pp) {
      let {
        race: op,
        close: gp,
        from: Zp
      } = pp;
      const {
        t: Tp
      } = (0, Op.D)();
      return (0, yp.jsxs)(bp.Y, {
        className: "TeamRaceLeaderboardLink",
        analyticsClick: {
          id: "team_race.leaderboard",
          value: Zp
        },
        onClick: () => {
          gp(),
            function(pp) {
              Io((() => (0, yp.jsx)(Co, {
                opened: pp
              })), !0)
            }(op)
        },
        children: [(0, yp.jsx)(Ip.e, {
          name: "ranking-star"
        }), " ", Tp("teamRace:leaderboard")]
      })
    }

    function ro(pp) {
      let {
        race: op,
        close: gp
      } = pp;
      const {
        t: Zp
      } = (0, Op.D)(), {
        team: zp,
        superGems: Dp,
        place: ap
      } = op.own, Bp = sp(Zp, zp);
      return (0, yp.jsxs)("div", {
        className: Tp()("TeamRaceYou SmallTextBold", Jp(zp)),
        children: [(0, yp.jsxs)("span", {
          className: "TeamRaceYouScore",
          children: [(0, yp.jsx)(Ap.d, {
            team: zp
          }), 0 === Dp && Zp("teamRace:yourTeam", {
            team: Bp
          }), Dp > 0 && (0, yp.jsxs)(yp.Fragment, {
            children: [(0, yp.jsx)(ep, {
              labelKey: "teamRace:yourScore",
              gems: Dp
            }), null !== ap && (0, yp.jsx)("span", {
              className: "TeamRacePlace",
              children: Zp("teamRace:placeOnTeam", {
                place: ap.toLocaleString(),
                team: Bp
              })
            })]
          })]
        }), (0, yp.jsx)(Uo, {
          race: op,
          close: gp,
          from: "panel"
        }), (0, yp.jsx)(oo, {
          race: op
        })]
      })
    }

    function Vo(pp) {
      let {
        opened: op,
        close: gp
      } = pp;
      const {
        t: Zp
      } = (0, Op.D)(), Tp = function(pp) {
        const op = (0, ao.c)(!0);
        return "loaded" === op.status && op.race.raceId === pp.raceId ? op.race : pp
      }(op), [zp, Dp] = po(Tp, Tp.own.team);
      return null !== zp ? zp : (0, yp.jsxs)("div", {
        className: "PremiumCurrencyPurchase TeamRace",
        children: [(0, yp.jsxs)("div", {
          className: "TeamRaceHead",
          children: [(0, yp.jsx)("div", {
            className: "PremiumCurrencyPurchaseTitle SmallTextBold",
            children: Zp("teamRace:title")
          }), (0, yp.jsx)(np, {
            race: Tp
          })]
        }), (0, yp.jsx)(Mp, {
          race: Tp
        }), (0, yp.jsx)("div", {
          className: "TeamRaceLine TeamRaceMostWins SmallTextBold",
          children: (0, yp.jsx)(ep, {
            labelKey: "teamRace:mostWins"
          })
        }), (0, yp.jsx)(ro, {
          race: Tp,
          close: gp
        }), (0, yp.jsx)(Kp, {
          race: Tp,
          team: Tp.own.team,
          openPrize: Dp
        }), Date.now() < Tp.endsAtMs && (0, yp.jsx)(bp.m, {
          className: "TeamRaceAction",
          analyticsClick: {
            id: "team_race.open_store"
          },
          onClick: () => {
            gp(), (0, lp.l)({
              mode: "self",
              source: "teamRace"
            })
          },
          children: Zp("teamRace:openStore")
        })]
      })
    }

    function vo(pp) {
      let {
        race: op,
        result: gp,
        className: Zp
      } = pp;
      const {
        t: zp
      } = (0, Op.D)(), {
        team: Dp,
        superGems: ap,
        place: Bp
      } = op.own, Ip = gp.winningTeam === Dp && "top" !== gp.ownPrize && "skin" !== gp.ownPrize && null !== Bp && Bp <= op.prizePlaces, lp = null !== Bp && !Ip;
      return (0, yp.jsxs)("span", {
        className: Tp()("TeamRaceFinalScore", Zp, Jp(Dp)),
        children: [(0, yp.jsx)(ep, {
          labelKey: "teamRace:yourScore",
          gems: ap
        }), lp && (0, yp.jsx)("span", {
          className: "TeamRacePlace",
          children: zp("teamRace:placeOnTeam", {
            place: Bp.toLocaleString(),
            team: sp(zp, Dp)
          })
        })]
      })
    }

    function So(pp) {
      let {
        race: op,
        result: gp,
        close: Zp,
        sting: zp
      } = pp;
      const {
        t: Dp
      } = (0, Op.D)(), {
        winningTeam: ap,
        ownPrize: lp,
        restPrizeTo: jp
      } = gp, {
        team: qp,
        superGems: Cp
      } = op.own, ip = ap === qp, Up = op.prizes[qp], rp = sp(Dp, qp), dp = Ep(null !== lp && void 0 !== lp ? lp : "skin"), Vp = hp(Dp, Up, dp), vp = null === lp ? null : "rest" === lp ? Up.restPack : Up.topPack, [Sp, Rp] = po(op, qp);
      return Bo(zp && null !== lp), null !== Sp ? Sp : (0, yp.jsxs)("div", {
        className: Tp()("PremiumCurrencyPurchase TeamRace", {
          TeamRaceLost: !ip
        }),
        children: [(0, yp.jsxs)("div", {
          className: Tp()("PremiumCurrencyPurchaseTitle SmallTextBold TeamRaceOwnTeam TeamRaceResultTitle", Jp(ap)),
          children: [ip && (0, yp.jsxs)(yp.Fragment, {
            children: [(0, yp.jsx)(Ip.e, {
              name: "trophy"
            }), " ", Dp("teamRace:won", {
              team: rp
            })]
          }), !ip && (0, yp.jsxs)(yp.Fragment, {
            children: [(0, yp.jsx)(Ap.d, {
              team: ap
            }), " ", Dp("teamRace:otherTeamWon", {
              team: sp(Dp, ap)
            })]
          })]
        }), null !== lp && (0, yp.jsxs)(Yp, {
          prizes: Up,
          piece: dp,
          reveal: !0,
          name: Vp,
          onOpen: () => {
            Rp(dp)
          },
          children: [(0, yp.jsx)("div", {
            className: "TeamRaceHeroLabel SmallTextBold",
            children: Dp("teamRace:youGot")
          }), (0, yp.jsx)("div", {
            className: "TeamRaceHeroName",
            children: Vp
          }), "top" === lp && (0, yp.jsx)(Qp, {
            team: qp
          }), Cp > 0 && (0, yp.jsx)(vo, {
            className: "TeamRaceHeroScore",
            race: op,
            result: gp
          })]
        }), (0, yp.jsx)(Mp, {
          race: op
        }), ip && null === lp && (0, yp.jsx)("div", {
          className: "TeamRaceLine",
          children: Dp("spentDuringRace" === jp ? "teamRace:notQualifiedScored" : "teamRace:notQualifiedOpened", {
            team: rp
          })
        }), !ip && (0, yp.jsx)("div", {
          className: "TeamRaceLine",
          children: Dp("teamRace:lostThanks", {
            team: rp
          })
        }), !ip && Cp > 0 && (0, yp.jsx)(vo, {
          className: "TeamRaceLine",
          race: op,
          result: gp
        }), !ip && (0, yp.jsx)("div", {
          className: "TeamRaceLine TeamRaceMuted",
          children: Dp("teamRace:lostNoPrize")
        }), !ip && gp.ownBadge && (0, yp.jsxs)("div", {
          className: "TeamRaceLine TeamRaceLostBadge",
          children: [(0, yp.jsx)(Qp, {
            team: qp
          }), Dp("teamRace:lostBadge", {
            team: rp,
            places: op.topPlaces
          })]
        }), (0, yp.jsxs)("div", {
          className: "TeamRaceActions",
          children: [(0, yp.jsx)(Uo, {
            race: op,
            close: Zp,
            from: "result"
          }), (0, yp.jsx)(bp.m, {
            className: "TeamRaceAction",
            analyticsClick: null !== vp ? {
              id: "team_race.wear_it",
              value: null !== lp && void 0 !== lp ? lp : void 0
            } : void 0,
            onClick: () => {
              Zp(), null !== vp && (0, Bp.d)("packGranted")
            },
            children: Dp(null !== vp ? "teamRace:wearIt" : "general:ok")
          })]
        })]
      })
    }
  },
  38399: (pp, op, gp) => {
    gp.d(op, {
      c: () => zp
    });
    const Zp = {
        yaw: .61 * Math.PI,
        pitch: Math.PI / 2.05,
        radius: 30,
        target: [0, 0, 0]
      },
      Tp = {
        ...Zp,
        radius: 33,
        target: [0, 3.9, 0]
      },
      zp = {
        player: Zp,
        store: Tp,
        showcase: {
          ...Tp,
          target: [0, 1.9, 0]
        }
      }
  },
  37643: (pp, op, gp) => {
    gp.d(op, {
      e: () => Tp
    });
    var Zp = gp(3329);

    function Tp(pp) {
      return pp === (0, Zp.g)().iW ? (0, Zp.g)().dW : pp
    }
  },
  37630: (pp, op, gp) => {
    gp.r(op), gp.d(op, {
      soundManager: () => sp,
      soundVolumes: () => Fp
    });
    var Zp = gp(12324),
      Tp = gp(937),
      zp = gp(7501),
      Op = gp(12316),
      Dp = gp(37639),
      ap = gp(37691),
      Bp = gp(37643),
      Ip = gp(455),
      lp = gp.n(Ip),
      bp = gp(3329),
      jp = gp(37686),
      qp = gp(20),
      Cp = gp(18),
      ip = gp(37648),
      Up = gp(37651),
      rp = gp(37653),
      dp = gp(37658),
      Vp = gp(37664),
      vp = gp(37671),
      Sp = gp(37680);
    const Rp = new Set(["note"]),
      Fp = {
        gunHeadshot: .96,
        bulletShellBounce: .18,
        firstPersonReload: .24,
        thirdPersonReload: .08,
        gunShot: .4
      };
    const Ap = {
      stop: () => Ap,
      fade: () => Ap,
      rate: () => Ap,
      stopsAtOnce: () => !1,
      isAlive: () => !1,
      getDurationMs: () => 0,
      getVolume: () => 0,
      getRelativeVolume: () => 0,
      setRelativeVolume: () => Ap,
      setPannerAttr: () => Ap,
      setPosition: () => Ap,
      setMuffle: () => Ap
    };
    class yp {
      constructor(pp, op) {
        this._howl = void 0, this._volumeMultiplier = void 0, this._loadFailed = !1, this._unloaded = !1, this._volumeMultiplier = new ap.f, this._volumeMultiplier.setMultiplierType("globalVolume", op), this._howl = (0, Dp.countDecodesAs)(new zp.Howl({
          src: [...(0, Zp.u)(pp).src],
          pool: 15
        }), "sound"), this._howl.once("loaderror", (() => {
          this._loadFailed = !0
        }))
      }
      play() {
        let pp = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const op = this._howl.play(Op.e);
        pp && this._howl.loop(!0, op);
        let gp = 1;
        (0, Op.h)(this._howl, this._volumeMultiplier.getTotalMultipliedVal(), op);
        const Zp = {
          stop: () => {
            var pp;
            return null === (pp = this.liveHowl()) || void 0 === pp || pp.stop(op), Zp
          },
          fade: (pp, gp, Tp) => {
            var zp;
            return null === (zp = this.liveHowl()) || void 0 === zp || zp.fade(pp, gp, Tp, op), Zp
          },
          rate: pp => {
            var gp;
            return null === (gp = this.liveHowl()) || void 0 === gp || gp.rate(pp, op), Zp
          },
          stopsAtOnce: () => this._howl.playing(op) && !this._howl._playLock,
          isAlive: () => {
            const pp = this._howl._soundById(op);
            return !this._loadFailed && !!pp && !pp._ended
          },
          getDurationMs: () => this._howl._soundById(op) ? 1e3 * this._howl.duration(op) / this._howl.rate(op) : 0,
          getVolume: () => gp * this._volumeMultiplier.getTotalMultipliedVal(),
          getRelativeVolume: () => gp,
          setRelativeVolume: pp => {
            if (pp > 1) throw new Error("Volume should be <= 1");
            gp = Cp.b.get("soundOnFromAd") ? pp : 0;
            const Tp = this.liveHowl();
            return Tp && (0, Op.h)(Tp, Math.min(1, gp * this._volumeMultiplier.getTotalMultipliedVal()), op), Zp
          },
          setPannerAttr: pp => {
            let {
              coneInnerAngle: gp,
              coneOuterAngle: Tp = 360,
              coneOuterGain: zp,
              distanceModel: Op,
              maxDistance: Dp,
              panningModel: ap,
              refDistance: Bp,
              rolloffFactor: Ip
            } = pp;
            return this._setPannerAttr({
              id: op,
              coneInnerAngle: gp,
              coneOuterAngle: Tp,
              coneOuterGain: zp,
              distanceModel: Op,
              maxDistance: Dp,
              panningModel: ap,
              refDistance: Bp,
              rolloffFactor: Ip
            }), Zp
          },
          setPosition: pp => {
            var gp;
            return null === (gp = this.liveHowl()) || void 0 === gp || gp.pos(pp[2], pp[1], pp[0], op), Zp
          },
          setMuffle: pp => {
            const gp = this.liveHowl();
            return gp && (0, Sp.e)(gp, op, pp), Zp
          }
        };
        return Zp
      }
      liveHowl() {
        return this._unloaded ? null : this._howl
      }
      loaded() {
        return "loaded" === this._howl.state()
      }
      unloadOnceIdle() {
        (0, Op.l)(this._howl, (() => {
          this._unloaded = !0
        }))
      }
      setGlobalVolume(pp) {
        this._volumeMultiplier.setMultiplierType("globalVolume", pp), this._howl.volume(pp)
      }
      _setPannerAttr(pp) {
        let {
          id: op,
          coneInnerAngle: gp = 360,
          coneOuterAngle: Zp = 360,
          coneOuterGain: Tp = 0,
          distanceModel: zp = "inverse",
          maxDistance: Op = 1e3,
          panningModel: Dp = "HRTF",
          refDistance: ap = jp.g,
          rolloffFactor: Bp = 1
        } = pp;
        const Ip = this.liveHowl();
        if (null === Ip) return;
        Ip.pannerAttr({
          coneOuterAngle: Zp
        }, op);
        const lp = {
          coneInnerAngle: gp,
          coneOuterAngle: Zp,
          coneOuterGain: Tp,
          distanceModel: zp,
          maxDistance: Op,
          panningModel: Dp,
          refDistance: ap,
          rolloffFactor: Bp
        };
        Ip.pannerAttr(lp, op)
      }
    }
    const sp = new class {
      constructor() {
        this.stereoSounds = {}, this.spatialSounds = {}, this.spatialVoices = new ip.c, this.idlePreloads = new Set, this.idlePreloadGeneration = 0, qp.e.subscribe("appManagerUpdated|soundVolume", (pp => {
          const op = Object.values(this.stereoSounds).concat(Object.values(this.spatialSounds));
          for (const gp of op) gp.setGlobalVolume(pp)
        }))
      }
      play(pp, op) {
        var gp;
        let zp, Op = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null === (gp = (0, bp.g)()) || void 0 === gp ? void 0 : gp.dW,
          Dp = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : jp.e,
          ap = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : jp.g,
          Ip = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
        var qp;
        (0, bp.g)() ? zp = !!Array.isArray(Op) || (0, Bp.e)(Op) !== (null === (qp = (0, bp.g)()) || void 0 === qp ? void 0 : qp.dW): zp = !1;
        const Cp = (0, Zp.j)(pp),
          Up = this.loadSound(zp ? this.spatialSounds : this.stereoSounds, pp);
        if (!zp) {
          const pp = Up.play(Ip);
          return pp.setRelativeVolume(op), pp
        }
        const rp = (0, bp.g)(),
          dp = Array.isArray(Op) ? Op : rp.iJ.kS(Op),
          Vp = rp.iJ.kS(rp.dW);
        if (!dp || lp().sqrDist(dp, Vp) > Dp * Dp) return Ap;
        let Sp;
        if (!Ip) {
          if (!this.spatialVoices.admit({
              group: Rp.has(Cp) ? null : (0, ip.i)(pp),
              loudness: (0, ip.f)(op, lp().Wa(dp, Vp), ap),
              startMs: performance.now(),
              getDurationMs: () => {
                var pp, op;
                return null !== (pp = null === (op = Sp) || void 0 === op ? void 0 : op.getDurationMs()) && void 0 !== pp ? pp : 0
              },
              isAlive: () => {
                var pp, op;
                return null !== (pp = null === (op = Sp) || void 0 === op ? void 0 : op.isAlive()) && void 0 !== pp && pp
              },
              canStop: () => {
                var pp, op;
                return null !== (pp = null === (op = Sp) || void 0 === op ? void 0 : op.stopsAtOnce()) && void 0 !== pp && pp
              },
              stop: () => {
                var pp;
                null === (pp = Sp) || void 0 === pp || pp.stop()
              }
            })) return Ap
        }
        return Sp = Up.play(Ip), Sp.setRelativeVolume(op), Sp.setPannerAttr({
          refDistance: ap
        }), Sp.setPosition([dp[0], dp[1] + Tp.e.Hb * Tp.e.playerEyeToHeightRatio, dp[2]]), !Ip && (0, vp.l)() && (0, vp.i)(Cp, pp, dp[0] - Vp[0], dp[2] - Vp[2]), Sp
      }
      preload(pp) {
        const op = (0, Zp.n)(pp) ? [pp] : (0, Zp.w)(pp);
        if (0 === op.length) throw new Error(`Invalid sound name ${pp} (no sound has it or starts with it)`);
        for (const gp of op) this.loadSound(this.stereoSounds, gp)
      }
      preloadAtIdle(pp) {
        let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : dp.d;
        const gp = pp.filter((pp => !this.idlePreloads.has(pp)));
        for (const Tp of gp) this.idlePreloads.add(Tp);
        const Zp = this.idlePreloadGeneration;
        (0, rp.c)(gp, {
          ...op,
          Qo: () => Zp !== this.idlePreloadGeneration,
          fetchFile: pp => {
            this.idlePreloads.delete(pp);
            try {
              return this.preload(pp), Promise.resolve()
            } catch (op) {
              return Promise.reject(op)
            }
          }
        })
      }
      loadSound(pp, op) {
        const gp = pp[op];
        if (gp) return gp;
        const Tp = this.makeSound(pp, op);
        for (const Op of null !== (zp = (0, Zp.r)(op)) && void 0 !== zp ? zp : []) {
          var zp;
          pp[Op] || this.makeSound(pp, Op)
        }
        return Tp
      }
      makeSound(pp, op) {
        (0, dp.g)(op);
        const gp = new yp(op, Cp.b.get("soundVolume"));
        return pp[op] = gp, gp
      }
      freeSoundsAfterGame() {
        (0, Vp.d)(), this.idlePreloadGeneration++, this.idlePreloads.clear(), this.freeSounds()
      }
      freeSounds() {
        for (const pp of [this.stereoSounds, this.spatialSounds])
          for (const [op, gp] of Object.entries(pp)) !Up.b.has((0, Zp.j)(op)) && gp.loaded() && (gp.unloadOnceIdle(), delete pp[op])
      }
    }
  }
};
Object.freeze(modules);
for (const pp in modules) Object.freeze(modules[pp]);