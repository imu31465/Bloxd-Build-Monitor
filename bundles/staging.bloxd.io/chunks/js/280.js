export const id = 280;
export const ids = [278, 280];
export const modules = {
  41905: (kk, Rk, jk) => {
    jk.r(Rk), jk.d(Rk, {
      openTeamRace: () => dR,
      showTeamRaceResult: () => lR
    });
    jk(4699), jk(39262), jk(39268);
    var rk = jk(1383),
      Yk = jk.n(rk),
      Qk = jk(76),
      wk = jk(1528),
      Tk = jk(1828),
      ck = jk(38685),
      yk = jk(4178),
      Uk = jk(1867),
      Ak = jk(3224),
      Ck = jk(1970),
      Ek = (jk(5193), jk(2691)),
      Gk = jk(4018),
      Lk = jk(4871),
      Dk = jk(2978),
      bk = jk(2082),
      Bk = jk(5e3),
      Ik = jk(5105),
      dk = jk(4277),
      lk = jk(4070),
      Sk = jk(39244),
      qk = jk(3228),
      nk = jk(4641),
      Kk = jk(1990),
      ak = jk(7147),
      pk = jk(1413);

    function zk(kk, Rk) {
      return kk(`teamRace:team_${Rk}`)
    }

    function Fk(kk) {
      return `TeamRaceTeam-${kk}`
    }

    function Hk(kk) {
      let {
        team: Rk
      } = kk;
      const {
        t: jk
      } = (0, wk.D)();
      return (0, pk.jsxs)("span", {
        className: Yk()("TeamRaceTeamName", Fk(Rk)),
        children: [(0, pk.jsx)(ak.d, {
          team: Rk
        }), " ", zk(jk, Rk)]
      })
    }

    function Zk(kk) {
      const [Rk, jk] = kk.teams, rk = Rk.superGems + jk.superGems;
      if (rk <= 0 || Rk.superGems === jk.superGems) return [50, 50];
      const Yk = Rk.superGems > jk.superGems,
        [Qk, wk] = Yk ? [Rk.superGems, jk.superGems] : [jk.superGems, Rk.superGems],
        Tk = wk > 0 ? Math.min(Math.ceil(100 * Qk / rk), 99) : 100;
      return Yk ? [Tk, 100 - Tk] : [100 - Tk, Tk]
    }

    function tk(kk) {
      let {
        race: Rk
      } = kk;
      const {
        t: jk
      } = (0, wk.D)(), [rk, Tk] = Rk.teams, ck = Zk(Rk), yk = ck[0], [Uk, Ak] = (0, Qk.useState)(50);
      return (0, Qk.useEffect)((() => {
        const kk = requestAnimationFrame((() => {
          Ak(yk)
        }));
        return () => {
          cancelAnimationFrame(kk)
        }
      }), [yk]), (0, pk.jsxs)("div", {
        className: "TeamRaceVersus",
        children: [(0, pk.jsx)("div", {
          className: "TeamRaceVersusTeams",
          children: Rk.teams.map(((kk, rk) => {
            let {
              team: wk
            } = kk;
            return (0, pk.jsxs)(Qk.Fragment, {
              children: [1 === rk && (0, pk.jsx)("div", {
                className: "TeamRaceVs",
                children: jk("teamRace:vs")
              }), (0, pk.jsxs)("div", {
                className: Yk()("TeamRaceCrest", Fk(wk), {
                  TeamRaceCrestOwn: wk === Rk.own.team
                }),
                children: [(0, pk.jsx)("div", {
                  className: "TeamRaceCrestEmblem",
                  children: (0, pk.jsx)(ak.d, {
                    team: wk,
                    large: !0
                  })
                }), (0, pk.jsxs)("div", {
                  className: "TeamRaceCrestText",
                  children: [(0, pk.jsx)("span", {
                    className: "TeamRaceTeamName",
                    children: zk(jk, wk)
                  }), (0, pk.jsx)("span", {
                    className: "TeamRaceShare",
                    children: jk("teamRace:share", {
                      share: ck[rk]
                    })
                  })]
                })]
              })]
            }, wk)
          }))
        }), (0, pk.jsxs)("div", {
          className: Yk()("TeamRaceTugBar", Fk(Tk.team)),
          role: "img",
          "aria-label": jk("teamRace:sharesA11y", {
            first: zk(jk, rk.team),
            firstShare: ck[0],
            second: zk(jk, Tk.team),
            secondShare: ck[1]
          }),
          children: [(0, pk.jsx)("div", {
            className: Yk()("TeamRaceTugFill", Fk(rk.team)),
            style: {
              transform: `scaleX(${Uk/100})`
            }
          }), (0, pk.jsx)("div", {
            className: "TeamRaceTugEdge",
            style: {
              transform: `translateX(${Uk}%)`
            }
          })]
        })]
      })
    }

    function Xk(kk) {
      let {
        race: Rk
      } = kk;
      const {
        t: jk,
        selectedLanguage: rk
      } = (0, wk.D)();
      if (Date.now() >= Rk.endsAtMs) {
        const kk = (0, wk.e)(rk.code, "teamRace:raceOver", Rk.fixAtMs, {
          day: "numeric",
          month: "short"
        });
        return (0, pk.jsx)("span", {
          className: "TeamRaceOver SmallTextBold",
          children: jk("teamRace:raceOver", {
            date: kk
          })
        })
      }
      return (0, pk.jsxs)("span", {
        className: "TeamRaceClock",
        children: [(0, pk.jsx)(Uk.e, {
          name: "hourglass"
        }), (0, pk.jsx)(nk.e, {
          toTime: Rk.endsAtMs,
          short: !0
        })]
      })
    }
    const xk = "nova",
      Jk = "hands_0";

    function Nk(kk) {
      var Rk;
      return null !== (Rk = kk.hyperPack) && void 0 !== Rk ? Rk : null
    }

    function vk(kk, Rk) {
      return "gloves" === Rk ? {
        pack: Nk(kk),
        cut: !1
      } : "boots" === Rk && null !== kk.restPack ? {
        pack: kk.restPack,
        cut: !1
      } : {
        pack: kk.topPack,
        cut: "boots" === Rk
      }
    }

    function fk(kk, Rk) {
      return null === vk(kk, Rk).pack
    }

    function ik(kk, Rk) {
      var jk, rk;
      if ("gloves" === Rk) {
        var Yk, Qk;
        const Rk = Nk(kk);
        return null !== (Yk = null === Rk ? null : null === (Qk = (0, Ik.m)(Rk)) || void 0 === Qk ? void 0 : Qk.cosmetics) && void 0 !== Yk ? Yk : {
          hands: Jk
        }
      }
      const {
        pack: wk,
        cut: Tk
      } = vk(kk, Rk), ck = null !== (jk = null === wk ? null : null === (rk = (0, Ik.m)(wk)) || void 0 === rk ? void 0 : rk.cosmetics) && void 0 !== jk ? jk : bk.d[xk].cosmetics;
      return Tk ? {
        shoes: ck.shoes
      } : ck
    }

    function Vk(kk) {
      var Rk;
      let {
        prizes: jk,
        piece: rk,
        className: Qk,
        onOpen: Tk
      } = kk;
      const {
        t: ck
      } = (0, wk.D)(), {
        pack: yk,
        cut: Ak
      } = vk(jk, rk), Ck = "gloves" === rk ? function(kk) {
        var Rk, jk;
        const rk = Nk(kk);
        return null !== (Rk = null !== (jk = null === rk ? null : (0, Bk.c)(rk)) && void 0 !== jk ? jk : (0, Bk.f)("hands", Jk)) && void 0 !== Rk ? Rk : (0, qk.f)(xk)
      }(jk) : null !== (Rk = null === yk ? null : (0, Bk.c)(yk)) && void 0 !== Rk ? Rk : (0, qk.f)(xk), Ek = Yk()("TeamRaceArt", Qk, {
        TeamRaceArtFeet: Ak
      }), Gk = (0, pk.jsx)("img", {
        src: Ck,
        alt: "",
        draggable: !1
      });
      return void 0 === Tk ? (0, pk.jsx)("div", {
        className: Ek,
        children: Gk
      }) : (0, pk.jsxs)("button", {
        type: "button",
        className: Yk()(Ek, "TeamRaceArtButton"),
        "aria-label": ck("teamRace:seePrize"),
        onClick: Tk,
        children: [Gk, (0, pk.jsx)(Uk.e, {
          className: "TeamRaceArtZoom",
          name: "magnifying-glass-plus"
        })]
      })
    }

    function sk(kk, Rk) {
      const {
        topPack: jk,
        restPack: rk
      } = kk, Yk = Nk(kk);
      return (0, Qk.useMemo)((() => ({
        cosmetics: ik({
          topPack: jk,
          restPack: rk,
          hyperPack: Yk
        }, Rk),
        emote: null
      })), [jk, rk, Yk, Rk])
    }

    function uk(kk) {
      let {
        prizes: Rk,
        piece: jk,
        name: rk
      } = kk;
      const Yk = sk(Rk, jk);
      return (0, pk.jsx)("div", {
        className: "TeamRaceArt TeamRaceHeroArt TeamRaceHeroWorn",
        role: "img",
        "aria-label": rk,
        children: (0, pk.jsx)(Sk.d, {
          outfit: Yk,
          fallback: (0, pk.jsx)(Vk, {
            prizes: Rk,
            piece: jk,
            className: "TeamRaceHeroWornFallback"
          })
        })
      })
    }

    function Pk(kk, Rk) {
      return "gloves" === Rk || "boots" === Rk && (null !== kk.restPack || null === kk.topPack)
    }

    function mk(kk) {
      let {
        prizes: Rk,
        piece: jk,
        reveal: rk = !1,
        onOpen: Tk,
        name: ck = "",
        children: yk
      } = kk;
      const {
        t: Uk
      } = (0, wk.D)(), Ak = (0, Qk.useRef)(null);
      return (0, Kk.d)(Ak), (0, pk.jsxs)("div", {
        className: Yk()("TeamRaceHero", {
          TeamRaceHeroReveal: rk
        }),
        children: [(0, pk.jsx)("div", {
          ref: Ak,
          className: "TeamRaceRays",
          "aria-hidden": !0
        }), rk && (0, pk.jsx)(hk, {}), rk && Pk(Rk, jk) ? (0, pk.jsx)(uk, {
          prizes: Rk,
          piece: jk,
          name: ck
        }) : (0, pk.jsx)(Vk, {
          prizes: Rk,
          piece: jk,
          className: "TeamRaceHeroArt",
          onOpen: Tk
        }), fk(Rk, jk) && (0, pk.jsx)("div", {
          className: "TeamRaceArtComing SmallTextBold",
          children: Uk("teamRace:artComingSoon")
        }), yk]
      })
    }

    function hk() {
      return (0, pk.jsx)("div", {
        className: "TeamRaceBurst",
        "aria-hidden": !0,
        children: Array.from({
          length: 8
        }, ((kk, Rk) => (0, pk.jsx)("span", {
          style: {
            transform: `rotate(${45*Rk}deg)`
          }
        }, Rk)))
      })
    }

    function gk(kk) {
      let {
        team: Rk
      } = kk;
      const {
        t: jk
      } = (0, wk.D)();
      return (0, pk.jsxs)("span", {
        className: Yk()("TeamRaceBadge", Fk(Rk)),
        children: [(0, pk.jsx)(Uk.e, {
          name: "award"
        }), jk("teamRace:profileBadge")]
      })
    }

    function ek(kk) {
      return "rest" === kk ? "boots" : "skin"
    }

    function Wk(kk, Rk, jk) {
      return "gloves" === jk ? function(kk, Rk) {
        return null === Rk ? kk("teamRace:skinGloves") : (0, lk.e)(Rk)
      }(kk, Nk(Rk)) : "boots" === jk ? function(kk, Rk) {
        return null === Rk ? kk("teamRace:skinBoots") : (0, lk.e)(Rk)
      }(kk, Rk.restPack) : function(kk, Rk) {
        return null === Rk ? kk("teamRace:fullSkin") : (0, lk.e)(Rk)
      }(kk, Rk.topPack)
    }
    const Ok = "\0";

    function Mk(kk) {
      let {
        labelKey: Rk,
        gems: jk,
        options: rk
      } = kk;
      const {
        t: Yk
      } = (0, wk.D)(), [Qk, Tk = ""] = Yk(Rk, {
        ...rk,
        gems: Ok
      }).split(Ok).map((kk => kk.replace(/^ | $/g, "\xa0")));
      return (0, pk.jsxs)(pk.Fragment, {
        children: [Qk, void 0 === jk ? (0, pk.jsx)(dk.h, {}) : (0, pk.jsx)(dk.g, {
          amount: jk
        }), Tk]
      })
    }

    function kR(kk, Rk) {
      return null !== Rk && Rk <= kk.topPlaces ? "top" : null !== Rk && Rk <= kk.prizePlaces ? "skin" : "rest"
    }

    function RR(kk) {
      let {
        race: Rk,
        team: jk,
        openPrize: rk
      } = kk;
      const {
        t: Yk
      } = (0, wk.D)(), Qk = Rk.prizes[jk], Tk = zk(Yk, jk), ck = null === Rk.result && Rk.own.team === jk && Rk.own.superGems > 0 ? ek(kR(Rk, Rk.own.place)) : null, yk = [{
        piece: "skin",
        title: Yk("teamRace:topPlayers", {
          places: Rk.prizePlaces,
          team: Tk
        })
      }, {
        piece: "boots",
        title: Yk("teamRace:everyoneElse")
      }];
      return (0, pk.jsxs)("div", {
        className: "TeamRacePrizeShow",
        children: [(0, pk.jsx)(mk, {
          prizes: Qk,
          piece: "skin",
          onOpen: () => {
            rk("skin")
          },
          children: (0, pk.jsxs)("div", {
            className: "TeamRaceHeroLabel SmallTextBold",
            children: [(0, pk.jsx)(ak.d, {
              team: jk
            }), " ", Yk("teamRace:ifTeamWins", {
              team: Tk
            })]
          })
        }), (0, pk.jsx)("div", {
          className: "TeamRaceTiers",
          children: yk.map((kk => {
            let {
              piece: Rk,
              title: jk
            } = kk;
            return (0, pk.jsx)(jR, {
              prizes: Qk,
              piece: Rk,
              title: jk,
              own: ck === Rk,
              onOpen: rk
            }, Rk)
          }))
        })]
      })
    }

    function jR(kk) {
      let {
        prizes: Rk,
        piece: jk,
        title: rk,
        own: Qk = !1,
        className: Tk,
        onOpen: ck
      } = kk;
      const {
        t: yk
      } = (0, wk.D)(), Ak = Wk(yk, Rk, jk);
      return (0, pk.jsxs)("button", {
        type: "button",
        className: Yk()("TeamRaceTier", `TeamRaceTier-${jk}`, Tk, {
          TeamRaceTierOwn: Qk
        }),
        "aria-label": `${rk}: ${Ak}. ${yk("teamRace:seePrize")}`,
        onClick: () => {
          ck(jk)
        },
        children: [(0, pk.jsx)(Vk, {
          prizes: Rk,
          piece: jk
        }), (0, pk.jsxs)("div", {
          className: "TeamRaceTierText",
          children: [(0, pk.jsx)("span", {
            className: "TeamRaceTierRank SmallTextBold",
            children: rk
          }), (0, pk.jsx)("span", {
            className: "TeamRaceTierPrize",
            children: Ak
          })]
        }), (0, pk.jsx)(Uk.e, {
          className: "TeamRaceTierZoom",
          name: "magnifying-glass-plus"
        }), Qk && (0, pk.jsx)("span", {
          className: "TeamRaceTierYou SmallTextBold",
          children: yk("teamRace:you")
        })]
      })
    }

    function rR(kk) {
      var Rk;
      let {
        race: jk,
        close: rk
      } = kk;
      (0, Ek.usePurchasesAllowed)(), (0, Lk.i)();
      const Yk = null !== (Rk = jk.hyperBonus) && void 0 !== Rk ? Rk : null;
      return null === Yk || Date.now() >= jk.endsAtMs ? null : Yk.subscribed ? (0, pk.jsx)("div", {
        className: "TeamRaceHyperLine",
        children: (0, pk.jsx)(Mk, {
          labelKey: "teamRace:hyperYours",
          gems: Yk.dailySuperGems
        })
      }) : (0, Gk.i)() && (0, Ek.subscriptionsSold)() ? (0, pk.jsx)(Dk.e, {
        className: "HyperRankOneOff TeamRaceHyperLine",
        analyticsClick: {
          id: "team_race.hyper_rank_subscribe"
        },
        onClick: () => {
          rk(), (0, Gk.s)(void 0, "teamRaceHyperRank")
        },
        children: (0, pk.jsx)(Mk, {
          labelKey: "teamRace:hyperAdds",
          gems: Yk.dailySuperGems
        })
      }) : null
    }

    function YR(kk) {
      let {
        prizes: Rk,
        openPrize: jk
      } = kk;
      const {
        t: rk
      } = (0, wk.D)();
      return (0, pk.jsx)(jR, {
        prizes: Rk,
        piece: "gloves",
        title: rk("teamRace:hyperPiece"),
        className: "TeamRaceHyperPiece",
        onOpen: jk
      })
    }
    var QR = jk(1982),
      wR = jk(4940),
      TR = jk(5055);

    function cR(kk) {
      let {
        race: Rk,
        team: jk,
        piece: rk,
        back: Qk
      } = kk;
      const {
        t: Tk
      } = (0, wk.D)(), ck = Rk.prizes[jk], yk = zk(Tk, jk), Ak = sk(ck, rk);
      return (0, pk.jsxs)("div", {
        className: "PremiumCurrencyPurchase TeamRace TeamRacePrizeDetail",
        children: [(0, pk.jsx)("div", {
          className: "PremiumCurrencyPurchaseTitle SmallTextBold",
          children: Wk(Tk, ck, rk)
        }), (0, pk.jsxs)("div", {
          className: "TeamRacePrizeDetailStage",
          children: [(0, pk.jsx)(Sk.d, {
            outfit: Ak
          }), fk(ck, rk) && (0, pk.jsx)("div", {
            className: "TeamRaceArtComing SmallTextBold",
            children: Tk("teamRace:artComingSoon")
          })]
        }), null === Rk.result && (0, pk.jsxs)("div", {
          className: "TeamRacePrizeDetailWho SmallTextBold",
          children: ["boots" === rk && Tk("teamRace:bootsGoTo", {
            team: yk
          }), "skin" === rk && Tk("teamRace:skinGoesTo", {
            team: yk,
            places: Rk.prizePlaces
          }), "skin" === rk && (0, pk.jsxs)("span", {
            className: Yk()("TeamRacePrizeDetailBadge", Fk(jk)),
            children: [(0, pk.jsx)(Uk.e, {
              className: "TeamRacePrizeDetailBadgeIcon",
              name: "award"
            }), (0, pk.jsxs)("span", {
              className: "TeamRacePrizeDetailBadgeText",
              children: [(0, pk.jsx)("span", {
                className: "TeamRacePrizeDetailBadgeName",
                children: Tk("teamRace:profileBadge")
              }), Tk("teamRace:badgeGoesTo", {
                team: yk,
                places: Rk.topPlaces
              })]
            })]
          })]
        }), (0, pk.jsx)(Ck._, {
          className: "TeamRaceAction",
          onClick: Qk,
          children: Tk("teamRace:back")
        })]
      })
    }

    function yR(kk, Rk) {
      const [jk, rk] = (0, Qk.useState)(null);
      return [null === jk ? null : (0, pk.jsx)(cR, {
        race: kk,
        team: jk.team,
        piece: jk.piece,
        back: () => {
          rk(null)
        }
      }), function(kk) {
        rk({
          team: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Rk,
          piece: kk
        })
      }]
    }

    function UR(kk) {
      let {
        race: Rk
      } = kk;
      const {
        t: jk
      } = (0, wk.D)(), {
        team: rk,
        place: Yk,
        prizeCutoff: Qk,
        superGems: Tk
      } = Rk.own, ck = zk(jk, rk);
      if (null !== Rk.result) return null;
      if (Tk > 0 && "rest" !== kR(Rk, Yk) || null === Qk) return null;
      const yk = Math.max(Qk - Tk + 1, 1);
      return (0, pk.jsx)("span", {
        className: "TeamRaceStanding",
        children: (0, pk.jsx)(Mk, {
          labelKey: "teamRace:gemsToTopPlayers",
          gems: yk,
          options: {
            team: ck,
            places: Rk.prizePlaces
          }
        })
      })
    }
    const AR = -1,
      CR = ["gold", "silver", "bronze"];

    function ER(kk) {
      let {
        race: Rk,
        team: jk,
        row: rk,
        rowKey: Qk,
        open: Tk,
        toggle: ck,
        openPrize: yk,
        rowRef: Ak
      } = kk;
      const {
        t: Ck
      } = (0, wk.D)(), {
        place: Ek,
        superGems: Gk,
        isOwn: Lk,
        player: Dk
      } = rk, bk = kR(Rk, Ek), Bk = null !== Ek && Ek <= CR.length ? CR[Ek - 1] : null, Ik = null === Rk.result, lk = ek(bk), Sk = Rk.prizes[jk], qk = zk(Ck, jk), nk = Yk()("SeasonGiftingRow", {
        SeasonGiftingRowOwn: Lk,
        SeasonGiftingOwnRow: null === Dk
      }), Kk = (0, pk.jsxs)(pk.Fragment, {
        children: [(0, pk.jsx)("span", {
          className: Yk()("SeasonGiftingRank", {
            TeamRaceMedal: null !== Bk
          }, null !== Bk && `TeamRaceMedal-${Bk}`),
          children: null === Ek ? "-" : Ek.toLocaleString()
        }), null === Dk ? (0, pk.jsx)("span", {
          className: "SeasonGiftingPlayer",
          children: Ck("teamRace:you")
        }) : (0, pk.jsx)("div", {
          className: "SeasonGiftingPlayer",
          children: (0, pk.jsx)(wR.e, {
            playerSocialPreview: {
              ...Dk,
              location: {
                status: "offline"
              }
            },
            showLocation: !1,
            opensProfileCard: !Ik
          })
        }), (0, pk.jsx)(dk.g, {
          className: "SeasonGiftingRowGems SmallTextBold",
          amount: Gk
        })]
      });
      return (0, pk.jsxs)("li", {
        ref: Ak,
        className: Yk()("TeamRaceRow", {
          TeamRaceRowOpen: Tk,
          TeamRaceRowBadgePlace: "top" === bk,
          TeamRaceRowLastBadgePlace: Ek === Rk.topPlaces
        }),
        children: [Ik ? (0, pk.jsx)("button", {
          type: "button",
          className: Yk()(nk, "TeamRaceRowButton"),
          "aria-expanded": Tk,
          onClick: () => {
            ck(Qk)
          },
          children: Kk
        }) : (0, pk.jsx)("div", {
          className: nk,
          children: Kk
        }), Ik && Tk && (0, pk.jsxs)("div", {
          className: "TeamRaceRowPrize",
          children: [(0, pk.jsx)(Vk, {
            prizes: Sk,
            piece: lk,
            onOpen: () => {
              yk(lk, jk)
            }
          }), (0, pk.jsxs)("div", {
            className: "TeamRaceRowPrizeText",
            children: [(0, pk.jsx)("span", {
              className: "TeamRaceRowPrizeName SmallTextBold",
              children: Wk(Ck, Sk, lk)
            }), "top" === bk && (0, pk.jsxs)("span", {
              className: "TeamRaceRowPrizeBadge SmallTextBold",
              children: [(0, pk.jsx)(Uk.e, {
                name: "award"
              }), " ", Ck("teamRace:profileBadge")]
            }), (0, pk.jsx)("span", {
              className: "TeamRaceRowPrizeWho",
              children: "rest" === bk ? Ck("teamRace:bootsGoTo", {
                team: qk
              }) : Ck("teamRace:skinGoesTo", {
                team: qk,
                places: "top" === bk ? Rk.topPlaces : Rk.prizePlaces
              })
            }), "top" === bk && (0, pk.jsx)("span", {
              className: "TeamRaceRowPrizeWho",
              children: Ck("teamRace:badgeEitherWay", {
                team: qk,
                places: Rk.topPlaces
              })
            })]
          })]
        })]
      })
    }

    function GR(kk) {
      let {
        race: Rk,
        teamState: jk,
        share: rk,
        lists: Tk,
        shown: ck,
        openPrize: yk,
        openKey: Uk,
        setOpenKey: Ak,
        scrollMemory: Ck
      } = kk;
      const {
        t: Ek
      } = (0, wk.D)(), {
        team: Gk,
        top: Lk
      } = jk, Dk = kk => {
        Ak(Gk, Uk === kk ? null : kk)
      }, bk = "loaded" === Tk, Bk = bk && Lk.some((kk => kk.isOwn)), Ik = bk && Rk.own.team === Gk && !Bk && Rk.own.superGems > 0, dk = (0, Qk.useRef)(null), lk = (0, Qk.useRef)(null), Sk = (0, Qk.useRef)(!1);
      return (0, Qk.useEffect)((() => {
        const kk = dk.current,
          Rk = lk.current;
        if (Sk.current || null === kk || 0 === kk.clientHeight) return;
        const jk = Ck[Gk];
        null !== jk ? (kk.scrollTop = jk, Sk.current = !0) : null !== Rk && (kk.scrollTop = Rk.offsetTop - kk.offsetTop - kk.clientHeight / 2, Sk.current = !0)
      }), [Bk, ck, bk, Ck, Gk]), (0, pk.jsxs)("section", {
        className: Yk()("SeasonGiftingCard SeasonGiftingLeaderboard TeamRaceList", Fk(Gk)),
        children: [(0, pk.jsxs)("h2", {
          className: "SeasonGiftingCardTitle",
          children: [(0, pk.jsx)(Hk, {
            team: Gk
          }), (0, pk.jsx)("span", {
            className: "TeamRaceListShare",
            children: Ek("teamRace:share", {
              share: rk
            })
          })]
        }), !bk && (0, pk.jsx)("div", {
          className: "SeasonGiftingStatus",
          children: "error" === Tk ? Ek("teamRace:leaderboardError") : (0, pk.jsx)(QR.c, {})
        }), bk && 0 === Lk.length && !Ik && (0, pk.jsx)("p", {
          className: "SeasonGiftingLeaderboardEmpty",
          children: Ek("teamRace:noScoreYet")
        }), bk && Lk.length > 0 && (0, pk.jsx)("ol", {
          ref: dk,
          className: "SeasonGiftingRows",
          onScroll: kk => {
            Ck[Gk] = kk.currentTarget.scrollTop
          },
          children: Lk.map((kk => (0, pk.jsx)(ER, {
            race: Rk,
            team: Gk,
            row: {
              place: kk.place,
              superGems: kk.superGems,
              isOwn: kk.isOwn,
              player: kk.player
            },
            rowKey: kk.place,
            open: Uk === kk.place,
            toggle: Dk,
            openPrize: yk,
            rowRef: kk.isOwn ? lk : void 0
          }, kk.place)))
        }), Ik && (0, pk.jsxs)("div", {
          className: "TeamRaceOwnStanding",
          children: [(0, pk.jsx)("ol", {
            className: "SeasonGiftingRows TeamRaceOwnRows",
            children: (0, pk.jsx)(ER, {
              race: Rk,
              team: Gk,
              row: {
                place: Rk.own.place,
                superGems: Rk.own.superGems,
                isOwn: !0,
                player: null
              },
              rowKey: AR,
              open: Uk === AR,
              toggle: Dk,
              openPrize: yk
            })
          }), (0, pk.jsx)(UR, {
            race: Rk
          })]
        })]
      })
    }

    function LR(kk) {
      let {
        race: Rk,
        lists: jk
      } = kk;
      const {
        t: rk
      } = (0, wk.D)(), [Tk, ck] = (0, Qk.useState)(Rk.own.team), [yk, Uk] = yR(Rk, Rk.own.team), [Ak, Ck] = (0, Qk.useState)({
        sun: null,
        moon: null
      }), Ek = (kk, Rk) => {
        Ck((jk => ({
          ...jk,
          [kk]: Rk
        })))
      }, Gk = (0, Qk.useRef)({
        sun: null,
        moon: null
      }), Lk = Zk(Rk);
      return null !== yk ? yk : (0, pk.jsxs)("div", {
        className: "PremiumCurrencyPurchase TeamRace TeamRaceLeaderboard",
        children: [(0, pk.jsxs)("div", {
          className: "TeamRaceHead",
          children: [(0, pk.jsx)("div", {
            className: "PremiumCurrencyPurchaseTitle SmallTextBold",
            children: rk("teamRace:leaderboard")
          }), null === Rk.result && (0, pk.jsx)(Xk, {
            race: Rk
          })]
        }), (0, pk.jsx)(TR.c, {
          className: "TeamRaceTabs",
          ariaLabel: rk("teamRace:teamTabs"),
          value: Tk,
          onChange: ck,
          options: Rk.teams.map(((kk, Rk) => {
            let {
              team: jk
            } = kk;
            return {
              value: jk,
              label: (0, pk.jsxs)(pk.Fragment, {
                children: [(0, pk.jsx)(Hk, {
                  team: jk
                }), " ", rk("teamRace:share", {
                  share: Lk[Rk]
                })]
              })
            }
          }))
        }), (0, pk.jsx)("div", {
          className: "SeasonGifting TeamRaceLists",
          children: Rk.teams.map(((kk, rk) => (0, pk.jsx)("div", {
            className: Yk()("TeamRaceListSlot", {
              TeamRaceListShown: kk.team === Tk
            }),
            children: (0, pk.jsx)(GR, {
              race: Rk,
              teamState: kk,
              share: Lk[rk],
              lists: jk,
              shown: kk.team === Tk,
              openPrize: Uk,
              openKey: Ak[kk.team],
              setOpenKey: Ek,
              scrollMemory: Gk.current
            })
          }, kk.team)))
        })]
      })
    }
    var DR = jk(7155),
      bR = jk(7160);

    function BR(kk) {
      (0, Qk.useEffect)((() => {
        kk && ck.soundManager.play("exp_levelup", .6)
      }), [kk])
    }

    function IR(kk) {
      let Rk = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      Tk.NotificationProvider.showCustomPopup({
        body: kk,
        middleScreenPopupClassName: Yk()("PremiumCurrencyPurchasePopup TeamRacePopup", {
          TeamRacePopupWide: Rk
        }),
        unlockPointerKey: "teamRace"
      })
    }

    function dR(kk, Rk) {
      null !== kk.result ? ((0, DR.e)("result", kk.raceId, Rk), lR(kk, kk.result, !0)) : (0, DR.c)("intro", kk.raceId, Rk) ? SR(kk) : ((0, DR.e)("intro", kk.raceId, Rk), IR((Rk => (0, pk.jsx)(nR, {
        race: kk,
        close: Rk
      }))))
    }

    function lR(kk, Rk) {
      let jk = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      IR((rk => (0, pk.jsx)(FR, {
        race: kk,
        result: Rk,
        close: rk,
        sting: jk
      })))
    }

    function SR(kk) {
      IR((Rk => (0, pk.jsx)(pR, {
        opened: kk,
        close: Rk
      })))
    }

    function qR(kk) {
      let {
        opened: Rk
      } = kk;
      const jk = (0, bR.c)(!0, !0),
        rk = "loaded" === jk.status && jk.race.raceId === Rk.raceId;
      return (0, pk.jsx)(LR, {
        race: rk ? jk.race : Rk,
        lists: rk ? "loaded" : "loading" === jk.status ? "loading" : "error"
      })
    }

    function nR(kk) {
      let {
        race: Rk,
        close: jk
      } = kk;
      const {
        t: rk,
        selectedLanguage: Qk
      } = (0, wk.D)(), Tk = Rk.own.team, ck = zk(rk, Tk), [yk, Uk] = yR(Rk, Tk);
      if (BR(!0), null !== yk) return yk;
      const Ak = kk => (0, wk.e)(Qk.code, "teamRace:dates", kk, {
        day: "numeric",
        month: "short"
      });
      return (0, pk.jsxs)("div", {
        className: "PremiumCurrencyPurchase TeamRace",
        children: [(0, pk.jsx)("div", {
          className: "TeamRaceKicker SmallTextBold",
          children: rk("teamRace:dates", {
            from: Ak(Rk.startsAtMs),
            to: Ak(Rk.endsAtMs)
          })
        }), (0, pk.jsxs)("div", {
          className: Yk()("TeamRaceReveal", Fk(Tk)),
          children: [(0, pk.jsxs)("div", {
            className: "TeamRaceRevealEmblem",
            children: [(0, pk.jsx)(hk, {}), (0, pk.jsx)(ak.d, {
              team: Tk,
              large: !0
            })]
          }), (0, pk.jsx)("div", {
            className: "PremiumCurrencyPurchaseTitle SmallTextBold TeamRaceOwnTeam",
            children: rk("teamRace:yourTeam", {
              team: ck
            })
          })]
        }), (0, pk.jsx)(tk, {
          race: Rk
        }), (0, pk.jsx)("div", {
          className: "TeamRaceLine TeamRaceMostWins SmallTextBold",
          children: (0, pk.jsx)(Mk, {
            labelKey: "teamRace:mostWins"
          })
        }), (0, pk.jsx)("div", {
          className: "TeamRaceLine",
          children: rk("teamRace:howItScores", {
            team: ck
          })
        }), (0, pk.jsx)(RR, {
          race: Rk,
          team: Tk,
          openPrize: Uk
        }), (0, pk.jsx)(Ck.j, {
          className: "TeamRaceAction",
          onClick: () => {
            jk(), SR(Rk)
          },
          children: rk("teamRace:letsGo")
        })]
      })
    }

    function KR(kk) {
      let {
        race: Rk,
        close: jk,
        from: rk
      } = kk;
      const {
        t: Yk
      } = (0, wk.D)();
      return (0, pk.jsxs)(Ck._, {
        className: "TeamRaceLeaderboardLink",
        analyticsClick: {
          id: "team_race.leaderboard",
          value: rk
        },
        onClick: () => {
          jk(),
            function(kk) {
              IR((() => (0, pk.jsx)(qR, {
                opened: kk
              })), !0)
            }(Rk)
        },
        children: [(0, pk.jsx)(Uk.e, {
          name: "ranking-star"
        }), " ", Yk("teamRace:leaderboard")]
      })
    }

    function aR(kk) {
      let {
        race: Rk,
        close: jk
      } = kk;
      const {
        t: rk
      } = (0, wk.D)(), {
        team: Qk,
        superGems: Tk,
        place: ck
      } = Rk.own, yk = zk(rk, Qk);
      return (0, pk.jsxs)("div", {
        className: Yk()("TeamRaceYou SmallTextBold", Fk(Qk)),
        children: [(0, pk.jsxs)("span", {
          className: "TeamRaceYouScore",
          children: [(0, pk.jsx)(ak.d, {
            team: Qk
          }), 0 === Tk && rk("teamRace:yourTeam", {
            team: yk
          }), Tk > 0 && (0, pk.jsxs)(pk.Fragment, {
            children: [(0, pk.jsx)(Mk, {
              labelKey: "teamRace:yourScore",
              gems: Tk
            }), null !== ck && (0, pk.jsx)("span", {
              className: "TeamRacePlace",
              children: rk("teamRace:placeOnTeam", {
                place: ck.toLocaleString(),
                team: yk
              })
            })]
          })]
        }), (0, pk.jsx)(KR, {
          race: Rk,
          close: jk,
          from: "panel"
        }), (0, pk.jsx)(UR, {
          race: Rk
        })]
      })
    }

    function pR(kk) {
      let {
        opened: Rk,
        close: jk
      } = kk;
      const {
        t: rk
      } = (0, wk.D)(), Yk = function(kk) {
        const Rk = (0, bR.c)(!0);
        return "loaded" === Rk.status && Rk.race.raceId === kk.raceId ? Rk.race : kk
      }(Rk), [Qk, Tk] = yR(Yk, Yk.own.team);
      return null !== Qk ? Qk : (0, pk.jsxs)("div", {
        className: "PremiumCurrencyPurchase TeamRace",
        children: [(0, pk.jsxs)("div", {
          className: "TeamRaceHead",
          children: [(0, pk.jsx)("div", {
            className: "PremiumCurrencyPurchaseTitle SmallTextBold",
            children: rk("teamRace:title")
          }), (0, pk.jsx)(Xk, {
            race: Yk
          })]
        }), (0, pk.jsx)(tk, {
          race: Yk
        }), (0, pk.jsx)("div", {
          className: "TeamRaceLine TeamRaceMostWins SmallTextBold",
          children: (0, pk.jsx)(Mk, {
            labelKey: "teamRace:mostWins"
          })
        }), (0, pk.jsx)(aR, {
          race: Yk,
          close: jk
        }), (0, pk.jsx)(RR, {
          race: Yk,
          team: Yk.own.team,
          openPrize: Tk
        }), Date.now() < Yk.endsAtMs && (0, pk.jsx)(Ck.j, {
          className: "TeamRaceAction",
          analyticsClick: {
            id: "team_race.open_store"
          },
          onClick: () => {
            jk(), (0, Ak.u)({
              mode: "self",
              source: "teamRace"
            })
          },
          children: rk("teamRace:openStore")
        }), (0, pk.jsx)(rR, {
          race: Yk,
          close: jk
        })]
      })
    }

    function zR(kk) {
      let {
        race: Rk,
        result: jk,
        className: rk
      } = kk;
      const {
        t: Qk
      } = (0, wk.D)(), {
        team: Tk,
        superGems: ck,
        place: yk
      } = Rk.own, Uk = jk.winningTeam === Tk && "top" !== jk.ownPrize && "skin" !== jk.ownPrize && null !== yk && yk <= Rk.prizePlaces, Ak = null !== yk && !Uk;
      return (0, pk.jsxs)("span", {
        className: Yk()("TeamRaceFinalScore", rk, Fk(Tk)),
        children: [(0, pk.jsx)(Mk, {
          labelKey: "teamRace:yourScore",
          gems: ck
        }), Ak && (0, pk.jsx)("span", {
          className: "TeamRacePlace",
          children: Qk("teamRace:placeOnTeam", {
            place: yk.toLocaleString(),
            team: zk(Qk, Tk)
          })
        })]
      })
    }

    function FR(kk) {
      let {
        race: Rk,
        result: jk,
        close: rk,
        sting: Qk
      } = kk;
      const {
        t: Tk
      } = (0, wk.D)(), {
        winningTeam: ck,
        ownPrize: Ak,
        restPrizeTo: Ek
      } = jk, {
        team: Gk,
        superGems: Lk
      } = Rk.own, Dk = ck === Gk, bk = Rk.prizes[Gk], Bk = zk(Tk, Gk), Ik = ek(null !== Ak && void 0 !== Ak ? Ak : "skin"), dk = Wk(Tk, bk, Ik), lk = null === Ak ? null : "rest" === Ak ? bk.restPack : bk.topPack, Sk = "rest" === Ak && !0 === jk.ownHyperPiece, [qk, nk] = yR(Rk, Gk);
      return BR(Qk && null !== Ak), null !== qk ? qk : (0, pk.jsxs)("div", {
        className: Yk()("PremiumCurrencyPurchase TeamRace", {
          TeamRaceLost: !Dk,
          TeamRaceWithHyperPiece: Sk
        }),
        children: [(0, pk.jsxs)("div", {
          className: Yk()("PremiumCurrencyPurchaseTitle SmallTextBold TeamRaceOwnTeam TeamRaceResultTitle", Fk(ck)),
          children: [Dk && (0, pk.jsxs)(pk.Fragment, {
            children: [(0, pk.jsx)(Uk.e, {
              name: "trophy"
            }), " ", Tk("teamRace:won", {
              team: Bk
            })]
          }), !Dk && (0, pk.jsxs)(pk.Fragment, {
            children: [(0, pk.jsx)(ak.d, {
              team: ck
            }), " ", Tk("teamRace:otherTeamWon", {
              team: zk(Tk, ck)
            })]
          })]
        }), null !== Ak && (0, pk.jsxs)(mk, {
          prizes: bk,
          piece: Ik,
          reveal: !0,
          name: dk,
          onOpen: () => {
            nk(Ik)
          },
          children: [(0, pk.jsx)("div", {
            className: "TeamRaceHeroLabel SmallTextBold",
            children: Tk("teamRace:youGot")
          }), (0, pk.jsx)("div", {
            className: "TeamRaceHeroName",
            children: dk
          }), "top" === Ak && (0, pk.jsx)(gk, {
            team: Gk
          }), Lk > 0 && (0, pk.jsx)(zR, {
            className: "TeamRaceHeroScore",
            race: Rk,
            result: jk
          })]
        }), Sk && (0, pk.jsx)(YR, {
          prizes: bk,
          openPrize: nk
        }), (0, pk.jsx)(tk, {
          race: Rk
        }), Dk && null === Ak && (0, pk.jsx)("div", {
          className: "TeamRaceLine",
          children: Tk("spentDuringRace" === Ek ? "teamRace:notQualifiedScored" : "teamRace:notQualifiedOpened", {
            team: Bk
          })
        }), !Dk && (0, pk.jsx)("div", {
          className: "TeamRaceLine",
          children: Tk("teamRace:lostThanks", {
            team: Bk
          })
        }), !Dk && Lk > 0 && (0, pk.jsx)(zR, {
          className: "TeamRaceLine",
          race: Rk,
          result: jk
        }), !Dk && (0, pk.jsx)("div", {
          className: "TeamRaceLine TeamRaceMuted",
          children: Tk("teamRace:lostNoPrize")
        }), !Dk && jk.ownBadge && (0, pk.jsxs)("div", {
          className: "TeamRaceLine TeamRaceLostBadge",
          children: [(0, pk.jsx)(gk, {
            team: Gk
          }), Tk("teamRace:lostBadge", {
            team: Bk,
            places: Rk.topPlaces
          })]
        }), (0, pk.jsxs)("div", {
          className: "TeamRaceActions",
          children: [(0, pk.jsx)(KR, {
            race: Rk,
            close: rk,
            from: "result"
          }), (0, pk.jsx)(Ck.j, {
            className: "TeamRaceAction",
            analyticsClick: null !== lk ? {
              id: "team_race.wear_it",
              value: null !== Ak && void 0 !== Ak ? Ak : void 0
            } : void 0,
            onClick: () => {
              rk(), null !== lk && (0, yk.d)("packGranted")
            },
            children: Tk(null !== lk ? "teamRace:wearIt" : "general:ok")
          })]
        })]
      })
    }
  },
  38696: (kk, Rk, jk) => {
    jk.d(Rk, {
      e: () => Yk
    });
    var rk = jk(3354);

    function Yk(kk) {
      return kk === (0, rk.g)().kN ? (0, rk.g)().yN : kk
    }
  },
  38685: (kk, Rk, jk) => {
    jk.r(Rk), jk.d(Rk, {
      soundManager: () => zk,
      soundVolumes: () => Kk
    });
    var rk = jk(13244),
      Yk = jk(933),
      Qk = jk(7872),
      wk = jk(13239),
      Tk = jk(38692),
      ck = jk(38761),
      yk = jk(38696),
      Uk = jk(484),
      Ak = jk.n(Uk),
      Ck = jk(3354),
      Ek = jk(38757),
      Gk = jk(29),
      Lk = jk(21),
      Dk = jk(38705),
      bk = jk(38711),
      Bk = jk(38715),
      Ik = jk(38724),
      dk = jk(38730),
      lk = jk(38736),
      Sk = jk(38745),
      qk = jk(38751);
    const nk = new Set(["note"]),
      Kk = {
        gunHeadshot: .96,
        bulletShellBounce: .18,
        firstPersonReload: .24,
        thirdPersonReload: .08,
        gunShot: .4
      };
    const ak = {
      stop: () => ak,
      fade: () => ak,
      rate: () => ak,
      stopsAtOnce: () => !1,
      isAlive: () => !1,
      getDurationMs: () => 0,
      getVolume: () => 0,
      getRelativeVolume: () => 0,
      setRelativeVolume: () => ak,
      setPannerAttr: () => ak,
      setPosition: () => ak,
      setMuffle: () => ak
    };
    class pk {
      constructor(kk, Rk) {
        this._howl = void 0, this._volumeMultiplier = void 0, this._loadFailed = !1, this._unloaded = !1, this._volumeMultiplier = new ck.g, this._volumeMultiplier.setMultiplierType("globalVolume", Rk), this._howl = (0, Tk.countDecodesAs)(new Qk.Howl({
          src: [...(0, rk.u)(kk).src],
          pool: 15
        }), "sound"), this._howl.once("loaderror", (() => {
          this._loadFailed = !0
        }))
      }
      play() {
        let kk = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const Rk = this._howl.play(wk.d);
        kk && this._howl.loop(!0, Rk);
        let jk = 1;
        (0, wk.f)(this._howl, this._volumeMultiplier.getTotalMultipliedVal(), Rk);
        const rk = {
          stop: () => {
            var kk;
            return null === (kk = this.liveHowl()) || void 0 === kk || kk.stop(Rk), rk
          },
          fade: (kk, jk, Yk) => {
            var Qk;
            return null === (Qk = this.liveHowl()) || void 0 === Qk || Qk.fade(kk, jk, Yk, Rk), rk
          },
          rate: kk => {
            var jk;
            return null === (jk = this.liveHowl()) || void 0 === jk || jk.rate(kk, Rk), rk
          },
          stopsAtOnce: () => this._howl.playing(Rk) && !this._howl._playLock,
          isAlive: () => {
            const kk = this._howl._soundById(Rk);
            return !this._loadFailed && !!kk && !kk._ended
          },
          getDurationMs: () => this._howl._soundById(Rk) ? 1e3 * this._howl.duration(Rk) / this._howl.rate(Rk) : 0,
          getVolume: () => jk * this._volumeMultiplier.getTotalMultipliedVal(),
          getRelativeVolume: () => jk,
          setRelativeVolume: kk => {
            if (kk > 1) throw new Error("Volume should be <= 1");
            jk = Lk.c.get("soundOnFromAd") ? kk : 0;
            const Yk = this.liveHowl();
            return Yk && (0, wk.f)(Yk, Math.min(1, jk * this._volumeMultiplier.getTotalMultipliedVal()), Rk), rk
          },
          setPannerAttr: kk => {
            let {
              coneInnerAngle: jk,
              coneOuterAngle: Yk = 360,
              coneOuterGain: Qk,
              distanceModel: wk,
              maxDistance: Tk,
              panningModel: ck,
              refDistance: yk,
              rolloffFactor: Uk
            } = kk;
            return this._setPannerAttr({
              id: Rk,
              coneInnerAngle: jk,
              coneOuterAngle: Yk,
              coneOuterGain: Qk,
              distanceModel: wk,
              maxDistance: Tk,
              panningModel: ck,
              refDistance: yk,
              rolloffFactor: Uk
            }), rk
          },
          setPosition: kk => {
            var jk;
            return null === (jk = this.liveHowl()) || void 0 === jk || jk.pos(kk[2], kk[1], kk[0], Rk), rk
          },
          setMuffle: kk => {
            const jk = this.liveHowl();
            return jk && (0, qk.d)(jk, Rk, kk), rk
          }
        };
        return rk
      }
      liveHowl() {
        return this._unloaded ? null : this._howl
      }
      loaded() {
        return "loaded" === this._howl.state()
      }
      unloadOnceIdle() {
        (0, wk.i)(this._howl, (() => {
          this._unloaded = !0
        }))
      }
      setGlobalVolume(kk) {
        this._volumeMultiplier.setMultiplierType("globalVolume", kk), this._howl.volume(kk)
      }
      _setPannerAttr(kk) {
        let {
          id: Rk,
          coneInnerAngle: jk = 360,
          coneOuterAngle: rk = 360,
          coneOuterGain: Yk = 0,
          distanceModel: Qk = "inverse",
          maxDistance: wk = 1e3,
          panningModel: Tk = "HRTF",
          refDistance: ck = Ek.g,
          rolloffFactor: yk = 1
        } = kk;
        const Uk = this.liveHowl();
        if (null === Uk) return;
        Uk.pannerAttr({
          coneOuterAngle: rk
        }, Rk);
        const Ak = {
          coneInnerAngle: jk,
          coneOuterAngle: rk,
          coneOuterGain: Yk,
          distanceModel: Qk,
          maxDistance: wk,
          panningModel: Tk,
          refDistance: ck,
          rolloffFactor: yk
        };
        Uk.pannerAttr(Ak, Rk)
      }
    }
    const zk = new class {
      constructor() {
        this.stereoSounds = {}, this.spatialSounds = {}, this.spatialVoices = new Dk.b, this.idlePreloads = new Set, this.idlePreloadGeneration = 0, Gk.l.subscribe("appManagerUpdated|soundVolume", (kk => {
          const Rk = Object.values(this.stereoSounds).concat(Object.values(this.spatialSounds));
          for (const jk of Rk) jk.setGlobalVolume(kk)
        }))
      }
      play(kk, Rk) {
        var jk;
        let Qk, wk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null === (jk = (0, Ck.g)()) || void 0 === jk ? void 0 : jk.yN,
          Tk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Ek.d,
          ck = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Ek.g,
          Uk = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
        var Gk;
        (0, Ck.g)() ? Qk = !!Array.isArray(wk) || (0, yk.e)(wk) !== (null === (Gk = (0, Ck.g)()) || void 0 === Gk ? void 0 : Gk.yN): Qk = !1;
        const Lk = (0, rk.l)(kk),
          bk = this.loadSound(Qk ? this.spatialSounds : this.stereoSounds, kk);
        if (!Qk) {
          const kk = bk.play(Uk);
          return kk.setRelativeVolume(Rk), kk
        }
        const Bk = (0, Ck.g)(),
          Ik = Array.isArray(wk) ? wk : Bk.jH.kS(wk),
          dk = Bk.jH.kS(Bk.yN);
        if (!Ik || Ak().sqrDist(Ik, dk) > Tk * Tk) return ak;
        let lk;
        if (!Uk) {
          if (!this.spatialVoices.admit({
              group: nk.has(Lk) ? null : (0, Dk.d)(kk),
              loudness: (0, Dk.c)(Rk, Ak().MT(Ik, dk), ck),
              startMs: performance.now(),
              getDurationMs: () => {
                var kk, Rk;
                return null !== (kk = null === (Rk = lk) || void 0 === Rk ? void 0 : Rk.getDurationMs()) && void 0 !== kk ? kk : 0
              },
              isAlive: () => {
                var kk, Rk;
                return null !== (kk = null === (Rk = lk) || void 0 === Rk ? void 0 : Rk.isAlive()) && void 0 !== kk && kk
              },
              canStop: () => {
                var kk, Rk;
                return null !== (kk = null === (Rk = lk) || void 0 === Rk ? void 0 : Rk.stopsAtOnce()) && void 0 !== kk && kk
              },
              stop: () => {
                var kk;
                null === (kk = lk) || void 0 === kk || kk.stop()
              }
            })) return ak
        }
        return lk = bk.play(Uk), lk.setRelativeVolume(Rk), lk.setPannerAttr({
          refDistance: ck
        }), lk.setPosition([Ik[0], Ik[1] + Yk.e.yE * Yk.e.playerEyeToHeightRatio, Ik[2]]), !Uk && (0, Sk.h)() && (0, Sk.d)(Lk, kk, Ik[0] - dk[0], Ik[2] - dk[2]), lk
      }
      preload(kk) {
        const Rk = (0, rk.p)(kk) ? [kk] : (0, rk.x)(kk);
        if (0 === Rk.length) throw new Error(`Invalid sound name ${kk} (no sound has it or starts with it)`);
        for (const jk of Rk) this.loadSound(this.stereoSounds, jk)
      }
      preloadAtIdle(kk) {
        let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Ik.f;
        const jk = kk.filter((kk => !this.idlePreloads.has(kk)));
        for (const Yk of jk) this.idlePreloads.add(Yk);
        const rk = this.idlePreloadGeneration;
        (0, Bk.e)(jk, {
          ...Rk,
          ij: () => rk !== this.idlePreloadGeneration,
          fetchFile: kk => {
            this.idlePreloads.delete(kk);
            try {
              return this.preload(kk), Promise.resolve()
            } catch (Rk) {
              return Promise.reject(Rk)
            }
          }
        })
      }
      loadSound(kk, Rk) {
        const jk = kk[Rk];
        if (jk) return jk;
        const Yk = this.makeSound(kk, Rk);
        for (const wk of null !== (Qk = (0, rk.r)(Rk)) && void 0 !== Qk ? Qk : []) {
          var Qk;
          kk[wk] || this.makeSound(kk, wk)
        }
        return Yk
      }
      makeSound(kk, Rk) {
        (0, dk.b)(Rk);
        const jk = new pk(Rk, Lk.c.get("soundVolume"));
        return kk[Rk] = jk, jk
      }
      freeSoundsAfterGame() {
        (0, lk.e)(), this.idlePreloadGeneration++, this.idlePreloads.clear(), this.freeSounds()
      }
      freeSounds() {
        for (const kk of [this.stereoSounds, this.spatialSounds])
          for (const [Rk, jk] of Object.entries(kk)) !bk.e.has((0, rk.l)(Rk)) && jk.loaded() && (jk.unloadOnceIdle(), delete kk[Rk])
      }
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);