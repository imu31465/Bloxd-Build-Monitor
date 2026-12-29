export const id = 284;
export const ids = [282, 284];
export const modules = {
  42847: (kk, ek, Ck) => {
    Ck.r(ek), Ck.d(ek, {
      openTeamRace: () => Ze,
      showTeamRaceResult: () => ae
    });
    Ck(5295), Ck(40309), Ck(40316);
    var Xk = Ck(1363),
      Sk = Ck.n(Xk),
      Tk = Ck(62),
      wk = Ck(1510),
      ik = Ck(1874),
      Gk = Ck(5771),
      Vk = Ck(39836),
      Yk = Ck(39810),
      dk = Ck(5171),
      uk = Ck(4600),
      Kk = Ck(1917),
      Qk = Ck(3398),
      Jk = Ck(2007),
      Pk = Ck(1618),
      xk = Ck(1414),
      ck = Ck(5091),
      Ak = Ck(5093),
      yk = Ck(5236),
      Uk = Ck(1402);

    function Rk(kk) {
      return (0, ck.B)() >= kk.endsAtMs
    }

    function lk(kk) {
      let {
        race: ek
      } = kk;
      const {
        t: Ck,
        selectedLanguage: Xk
      } = (0, wk.D)();
      if ((0, Ak.l)(!0), Rk(ek)) {
        const kk = (0, wk.g)(Xk.code, "teamRace:raceOver", ek.fixAtMs, {
          day: "numeric",
          month: "short"
        });
        return (0, Uk.jsx)("span", {
          className: "TeamRaceOver SmallTextBold",
          children: Ck("teamRace:raceOver", {
            date: kk
          })
        })
      }
      return (0, Uk.jsxs)("span", {
        className: "TeamRaceClock",
        children: [(0, Uk.jsx)(Kk.c, {
          name: "hourglass"
        }), (0, Uk.jsx)(yk.h, {
          toTime: ek.endsAtMs,
          short: !0,
          now: ck.B
        })]
      })
    }
    Ck(5841);
    var pk = Ck(2856),
      nk = Ck(4208),
      fk = Ck(5508),
      Zk = Ck(3129),
      ak = Ck(2116),
      qk = Ck(4723),
      bk = Ck(5607),
      rk = Ck(4702),
      Mk = Ck(4274),
      jk = Ck(40288),
      Lk = Ck(3402),
      zk = Ck(2027),
      hk = Ck(7841);

    function Dk(kk, ek) {
      return kk(`teamRace:team_${ek}`)
    }

    function Ek(kk) {
      return `TeamRaceTeam-${kk}`
    }

    function sk(kk) {
      let {
        team: ek
      } = kk;
      const {
        t: Ck
      } = (0, wk.D)();
      return (0, Uk.jsxs)("span", {
        className: Sk()("TeamRaceTeamName", Ek(ek)),
        children: [(0, Uk.jsx)(hk.d, {
          team: ek
        }), " ", Dk(Ck, ek)]
      })
    }

    function Ik(kk) {
      const [ek, Ck] = kk.teams, Xk = ek.superGems + Ck.superGems;
      if (Xk <= 0 || ek.superGems === Ck.superGems) return [50, 50];
      const Sk = ek.superGems > Ck.superGems,
        [Tk, wk] = Sk ? [ek.superGems, Ck.superGems] : [Ck.superGems, ek.superGems],
        ik = wk > 0 ? Math.min(Math.ceil(100 * Tk / Xk), 99) : 100;
      return Sk ? [ik, 100 - ik] : [100 - ik, ik]
    }

    function tk(kk) {
      let {
        race: ek
      } = kk;
      const {
        t: Ck
      } = (0, wk.D)(), [Xk, ik] = ek.teams, Gk = Ik(ek), Vk = Gk[0], [Yk, dk] = (0, Tk.useState)(50);
      return (0, Tk.useEffect)((() => {
        const kk = requestAnimationFrame((() => {
          dk(Vk)
        }));
        return () => {
          cancelAnimationFrame(kk)
        }
      }), [Vk]), (0, Uk.jsxs)("div", {
        className: "TeamRaceVersus",
        children: [(0, Uk.jsx)("div", {
          className: "TeamRaceVersusTeams",
          children: ek.teams.map(((kk, Xk) => {
            let {
              team: wk
            } = kk;
            return (0, Uk.jsxs)(Tk.Fragment, {
              children: [1 === Xk && (0, Uk.jsx)("div", {
                className: "TeamRaceVs",
                children: Ck("teamRace:vs")
              }), (0, Uk.jsxs)("div", {
                className: Sk()("TeamRaceCrest", Ek(wk), {
                  TeamRaceCrestOwn: wk === ek.own.team
                }),
                children: [(0, Uk.jsx)("div", {
                  className: "TeamRaceCrestEmblem",
                  children: (0, Uk.jsx)(hk.d, {
                    team: wk,
                    large: !0
                  })
                }), (0, Uk.jsxs)("div", {
                  className: "TeamRaceCrestText",
                  children: [(0, Uk.jsx)("span", {
                    className: "TeamRaceTeamName",
                    children: Dk(Ck, wk)
                  }), (0, Uk.jsx)("span", {
                    className: "TeamRaceShare",
                    children: Ck("teamRace:share", {
                      share: Gk[Xk]
                    })
                  })]
                })]
              })]
            }, wk)
          }))
        }), (0, Uk.jsxs)("div", {
          className: Sk()("TeamRaceTugBar", Ek(ik.team)),
          role: "img",
          "aria-label": Ck("teamRace:sharesA11y", {
            first: Dk(Ck, Xk.team),
            firstShare: Gk[0],
            second: Dk(Ck, ik.team),
            secondShare: Gk[1]
          }),
          children: [(0, Uk.jsx)("div", {
            className: Sk()("TeamRaceTugFill", Ek(Xk.team)),
            style: {
              transform: `scaleX(${Yk/100})`
            }
          }), (0, Uk.jsx)("div", {
            className: "TeamRaceTugEdge",
            style: {
              transform: `translateX(${Yk}%)`
            }
          })]
        })]
      })
    }
    const Wk = "nova",
      Hk = "hands_0";

    function vk(kk) {
      var ek;
      return null !== (ek = kk.hyperPack) && void 0 !== ek ? ek : null
    }

    function mk(kk, ek) {
      return "gloves" === ek ? {
        pack: vk(kk),
        cut: !1
      } : "boots" === ek && null !== kk.restPack ? {
        pack: kk.restPack,
        cut: !1
      } : {
        pack: kk.topPack,
        cut: "boots" === ek
      }
    }

    function Ok(kk, ek) {
      return null === mk(kk, ek).pack
    }

    function gk(kk, ek) {
      var Ck, Xk;
      if ("gloves" === ek) {
        var Sk, Tk;
        const ek = vk(kk);
        return null !== (Sk = null === ek ? null : null === (Tk = (0, Gk.h)(ek)) || void 0 === Tk ? void 0 : Tk.cosmetics) && void 0 !== Sk ? Sk : {
          hands: Hk
        }
      }
      const {
        pack: wk,
        cut: ik
      } = mk(kk, ek), Vk = null !== (Ck = null === wk ? null : null === (Xk = (0, Gk.h)(wk)) || void 0 === Xk ? void 0 : Xk.cosmetics) && void 0 !== Ck ? Ck : ak.b[Wk].cosmetics;
      return ik ? {
        shoes: Vk.shoes
      } : Vk
    }

    function Nk(kk) {
      var ek;
      let {
        prizes: Ck,
        piece: Xk,
        className: Tk,
        onOpen: ik
      } = kk;
      const {
        t: Gk
      } = (0, wk.D)(), {
        pack: Vk,
        cut: Yk
      } = mk(Ck, Xk), dk = "gloves" === Xk ? function(kk) {
        var ek, Ck;
        const Xk = vk(kk);
        return null !== (ek = null !== (Ck = null === Xk ? null : (0, bk.d)(Xk)) && void 0 !== Ck ? Ck : (0, bk.h)("hands", Hk)) && void 0 !== ek ? ek : (0, Lk.h)(Wk)
      }(Ck) : null !== (ek = null === Vk ? null : (0, bk.d)(Vk)) && void 0 !== ek ? ek : (0, Lk.h)(Wk), uk = Sk()("TeamRaceArt", Tk, {
        TeamRaceArtFeet: Yk
      }), Qk = (0, Uk.jsx)("img", {
        src: dk,
        alt: "",
        draggable: !1
      });
      return void 0 === ik ? (0, Uk.jsx)("div", {
        className: uk,
        children: Qk
      }) : (0, Uk.jsxs)("button", {
        type: "button",
        className: Sk()(uk, "TeamRaceArtButton"),
        "aria-label": Gk("teamRace:seePrize"),
        onClick: ik,
        children: [Qk, (0, Uk.jsx)(Kk.c, {
          className: "TeamRaceArtZoom",
          name: "magnifying-glass-plus"
        })]
      })
    }

    function Bk(kk, ek) {
      const {
        topPack: Ck,
        restPack: Xk
      } = kk, Sk = vk(kk);
      return (0, Tk.useMemo)((() => ({
        cosmetics: gk({
          topPack: Ck,
          restPack: Xk,
          hyperPack: Sk
        }, ek),
        emote: null
      })), [Ck, Xk, Sk, ek])
    }

    function Fk(kk) {
      let {
        prizes: ek,
        piece: Ck,
        name: Xk
      } = kk;
      const Sk = Bk(ek, Ck);
      return (0, Uk.jsx)("div", {
        className: "TeamRaceArt TeamRaceHeroArt TeamRaceHeroWorn",
        role: "img",
        "aria-label": Xk,
        children: (0, Uk.jsx)(jk.d, {
          outfit: Sk,
          fallback: (0, Uk.jsx)(Nk, {
            prizes: ek,
            piece: Ck,
            className: "TeamRaceHeroWornFallback"
          })
        })
      })
    }

    function ke(kk, ek) {
      return "gloves" === ek || "boots" === ek && (null !== kk.restPack || null === kk.topPack)
    }

    function ee(kk) {
      let {
        prizes: ek,
        piece: Ck,
        reveal: Xk = !1,
        onOpen: ik,
        name: Gk = "",
        children: Vk
      } = kk;
      const {
        t: Yk
      } = (0, wk.D)(), dk = (0, Tk.useRef)(null);
      return (0, zk.c)(dk), (0, Uk.jsxs)("div", {
        className: Sk()("TeamRaceHero", {
          TeamRaceHeroReveal: Xk
        }),
        children: [(0, Uk.jsx)("div", {
          ref: dk,
          className: "TeamRaceRays",
          "aria-hidden": !0
        }), Xk && (0, Uk.jsx)(Ce, {}), Xk && ke(ek, Ck) ? (0, Uk.jsx)(Fk, {
          prizes: ek,
          piece: Ck,
          name: Gk
        }) : (0, Uk.jsx)(Nk, {
          prizes: ek,
          piece: Ck,
          className: "TeamRaceHeroArt",
          onOpen: ik
        }), Ok(ek, Ck) && (0, Uk.jsx)("div", {
          className: "TeamRaceArtComing SmallTextBold",
          children: Yk("teamRace:artComingSoon")
        }), void 0 !== Vk && (0, Uk.jsx)("div", {
          className: "TeamRaceHeroText",
          children: Vk
        })]
      })
    }

    function Ce() {
      return (0, Uk.jsx)("div", {
        className: "TeamRaceBurst",
        "aria-hidden": !0,
        children: Array.from({
          length: 8
        }, ((kk, ek) => (0, Uk.jsx)("span", {
          style: {
            transform: `rotate(${45*ek}deg)`
          }
        }, ek)))
      })
    }

    function Xe(kk) {
      let {
        team: ek
      } = kk;
      const {
        t: Ck
      } = (0, wk.D)();
      return (0, Uk.jsxs)("span", {
        className: Sk()("TeamRaceBadge", Ek(ek)),
        children: [(0, Uk.jsx)(Kk.c, {
          name: "award"
        }), Ck("teamRace:profileBadge")]
      })
    }

    function Se(kk, ek) {
      return "rest" !== kk && (0, qk.j)(ek) ? "skin" : "boots"
    }

    function oe(kk, ek, Ck) {
      return "gloves" === Ck ? function(kk, ek) {
        return null === ek ? kk("teamRace:skinGloves") : (0, Mk.j)(ek)
      }(kk, vk(ek)) : "boots" === Ck ? function(kk, ek) {
        return null === ek ? kk("teamRace:skinBoots") : (0, Mk.j)(ek)
      }(kk, ek.restPack) : function(kk, ek) {
        return null === ek ? kk("teamRace:fullSkin") : (0, Mk.j)(ek)
      }(kk, ek.topPack)
    }
    const Te = "\0";

    function we(kk) {
      let {
        labelKey: ek,
        gems: Ck,
        options: Xk
      } = kk;
      const {
        t: Sk
      } = (0, wk.D)(), [Tk, ik = ""] = Sk(ek, {
        ...Xk,
        gems: Te
      }).split(Te).map((kk => kk.replace(/^ | $/g, "\xa0")));
      return (0, Uk.jsxs)(Uk.Fragment, {
        children: [Tk, void 0 === Ck ? (0, Uk.jsx)(rk.f, {}) : (0, Uk.jsx)(rk.e, {
          amount: Ck
        }), ik]
      })
    }

    function ie(kk, ek) {
      return null !== ek && ek <= kk.topPlaces ? "top" : null !== ek && ek <= kk.prizePlaces ? "skin" : "rest"
    }

    function Ge(kk) {
      var ek, Ck;
      let {
        race: Xk,
        team: Sk,
        openPrize: Tk
      } = kk;
      const {
        t: ik
      } = (0, wk.D)(), Gk = Xk.prizes[Sk], Vk = Dk(ik, Sk), Yk = null === Xk.result && Xk.own.team === Sk && Xk.own.superGems > 0 ? Se(ie(Xk, Xk.own.place), Gk) : null, dk = (0, qk.j)(Gk), uk = dk ? [{
        piece: "skin",
        title: ik("teamRace:topPlayers", {
          places: Xk.prizePlaces
        })
      }, {
        piece: "boots",
        title: ik("teamRace:everyoneElse", {
          places: Xk.prizePlaces
        })
      }] : [{
        piece: "boots",
        title: ik("teamRace:everyoneOnTeam", {
          places: Xk.prizePlaces
        })
      }];
      return null !== (null !== (ek = Xk.hyperBonus) && void 0 !== ek ? ek : null) && null !== (null !== (Ck = Gk.hyperPack) && void 0 !== Ck ? Ck : null) && uk.push({
        piece: "gloves",
        title: dk ? ik("teamRace:hyperRest") : ik("teamRace:hyperRestNoSkin", {
          places: Xk.prizePlaces
        })
      }), (0, Uk.jsxs)("div", {
        className: "TeamRacePrizeShow",
        children: [(0, Uk.jsx)(ee, {
          prizes: Gk,
          piece: dk ? "skin" : "boots",
          onOpen: () => {
            Tk(dk ? "skin" : "boots")
          },
          children: (0, Uk.jsxs)("div", {
            className: "TeamRaceHeroLabel SmallTextBold",
            children: [(0, Uk.jsx)(hk.d, {
              team: Sk
            }), " ", ik("teamRace:ifTeamWins", {
              team: Vk
            })]
          })
        }), (0, Uk.jsx)("div", {
          className: "TeamRaceTiers",
          children: uk.map((kk => {
            let {
              piece: ek,
              title: Ck
            } = kk;
            return (0, Uk.jsx)(Ve, {
              prizes: Gk,
              piece: ek,
              title: Ck,
              own: Yk === ek,
              onOpen: Tk
            }, ek)
          }))
        })]
      })
    }

    function Ve(kk) {
      let {
        prizes: ek,
        piece: Ck,
        title: Xk,
        own: Tk = !1,
        className: ik,
        onOpen: Gk
      } = kk;
      const {
        t: Vk
      } = (0, wk.D)(), Yk = oe(Vk, ek, Ck);
      return (0, Uk.jsxs)("button", {
        type: "button",
        className: Sk()("TeamRaceTier", `TeamRaceTier-${Ck}`, ik, {
          TeamRaceTierOwn: Tk
        }),
        "aria-label": `${Xk}: ${Yk}. ${Vk("teamRace:seePrize")}`,
        onClick: () => {
          Gk(Ck)
        },
        children: [(0, Uk.jsx)(Nk, {
          prizes: ek,
          piece: Ck
        }), (0, Uk.jsxs)("div", {
          className: "TeamRaceTierText",
          children: [(0, Uk.jsx)("span", {
            className: "TeamRaceTierRank SmallTextBold",
            children: Xk
          }), (0, Uk.jsx)("span", {
            className: "TeamRaceTierPrize",
            children: Yk
          })]
        }), (0, Uk.jsx)(Kk.c, {
          className: "TeamRaceTierZoom",
          name: "magnifying-glass-plus"
        }), Tk && (0, Uk.jsx)("span", {
          className: "TeamRaceTierYou SmallTextBold",
          children: Vk("teamRace:you")
        })]
      })
    }

    function Ye(kk) {
      var ek;
      let {
        race: Ck,
        close: Xk
      } = kk;
      (0, pk.usePurchasesAllowed)(), (0, fk.g)();
      const Sk = null !== (ek = Ck.hyperBonus) && void 0 !== ek ? ek : null;
      return null === Sk || Rk(Ck) ? null : Sk.subscribed ? (0, Uk.jsx)("div", {
        className: "TeamRaceHyperLine",
        children: (0, Uk.jsx)(we, {
          labelKey: "teamRace:hyperYours",
          gems: Sk.dailySuperGems
        })
      }) : (0, nk.h)() && (0, pk.subscriptionsSold)() ? (0, Uk.jsx)(Zk.d, {
        className: "HyperRankOneOff TeamRaceHyperLine",
        analyticsClick: {
          id: "team_race.hyper_rank_subscribe"
        },
        onClick: () => {
          Xk(), (0, nk.n)(void 0, "teamRaceHyperRank")
        },
        children: (0, Uk.jsx)(we, {
          labelKey: "teamRace:hyperAdds",
          gems: Sk.dailySuperGems
        })
      }) : null
    }

    function de(kk) {
      let {
        prizes: ek,
        openPrize: Ck
      } = kk;
      const {
        t: Xk
      } = (0, wk.D)();
      return (0, Uk.jsx)(Ve, {
        prizes: ek,
        piece: "gloves",
        title: Xk("teamRace:hyperPiece"),
        className: "TeamRaceHyperPiece",
        onOpen: Ck
      })
    }
    var ue = Ck(2019),
      Ke = Ck(5535),
      Qe = Ck(5670);

    function Je(kk) {
      let {
        race: ek,
        team: Ck,
        piece: Xk,
        back: Tk
      } = kk;
      const {
        t: ik
      } = (0, wk.D)(), Gk = ek.prizes[Ck], Vk = Dk(ik, Ck), Yk = Bk(Gk, Xk), dk = (0, qk.j)(Gk), uk = Xk === (dk ? "skin" : "boots");
      return (0, Uk.jsxs)("div", {
        className: "PremiumCurrencyPurchase TeamRace TeamRacePrizeDetail",
        children: [(0, Uk.jsx)(Pk.c, {
          children: oe(ik, Gk, Xk)
        }), (0, Uk.jsxs)("div", {
          className: "TeamRacePrizeDetailStage",
          children: [(0, Uk.jsx)(jk.d, {
            outfit: Yk
          }), Ok(Gk, Xk) && (0, Uk.jsx)("div", {
            className: "TeamRaceArtComing SmallTextBold",
            children: ik("teamRace:artComingSoon")
          })]
        }), null === ek.result && (0, Uk.jsxs)("div", {
          className: "TeamRacePrizeDetailWho SmallTextBold",
          children: ["boots" === Xk && ik(dk ? "teamRace:bootsGoTo" : "teamRace:bootsGoToAll", {
            team: Vk
          }), "boots" === Xk && (0, Uk.jsx)("span", {
            children: ik("teamRace:bootsLosingTop", {
              team: Vk,
              places: ek.prizePlaces
            })
          }), "skin" === Xk && ik("teamRace:skinGoesTo", {
            team: Vk,
            places: ek.prizePlaces
          }), "gloves" === Xk && ik("teamRace:glovesGoTo", {
            team: Vk,
            places: ek.prizePlaces
          }), uk && (0, Uk.jsxs)("span", {
            className: Sk()("TeamRacePrizeDetailBadge", Ek(Ck)),
            children: [(0, Uk.jsx)(Kk.c, {
              className: "TeamRacePrizeDetailBadgeIcon",
              name: "award"
            }), (0, Uk.jsxs)("span", {
              className: "TeamRacePrizeDetailBadgeText",
              children: [(0, Uk.jsx)("span", {
                className: "TeamRacePrizeDetailBadgeName",
                children: ik("teamRace:profileBadge")
              }), ik("teamRace:badgeGoesTo", {
                team: Vk,
                places: ek.topPlaces
              })]
            })]
          })]
        }), (0, Uk.jsx)(Jk._, {
          className: "TeamRaceAction",
          onClick: Tk,
          children: ik("teamRace:back")
        })]
      })
    }

    function Pe(kk, ek) {
      const [Ck, Xk] = (0, Tk.useState)(null);
      return [null === Ck ? null : (0, Uk.jsx)(Je, {
        race: kk,
        team: Ck.team,
        piece: Ck.piece,
        back: () => {
          Xk(null)
        }
      }), function(kk) {
        Xk({
          team: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ek,
          piece: kk
        })
      }]
    }

    function xe(kk) {
      let {
        race: ek
      } = kk;
      const {
        t: Ck
      } = (0, wk.D)(), {
        team: Xk,
        place: Sk,
        prizeCutoff: Tk,
        superGems: ik
      } = ek.own, Gk = Dk(Ck, Xk);
      if (null !== ek.result) return null;
      if (ik > 0 && "rest" !== ie(ek, Sk) || null === Tk) return null;
      const Vk = Math.max(Tk - ik + 1, 1);
      return (0, Uk.jsx)("span", {
        className: "TeamRaceStanding",
        children: (0, Uk.jsx)(we, {
          labelKey: "teamRace:gemsToTopPlayers",
          gems: Vk,
          options: {
            team: Gk,
            places: ek.prizePlaces
          }
        })
      })
    }
    const ce = -1,
      Ae = ["gold", "silver", "bronze"];

    function ye(kk) {
      let {
        race: ek,
        team: Ck,
        row: Xk,
        rowKey: Tk,
        open: ik,
        toggle: Gk,
        openPrize: Vk,
        rowRef: Yk
      } = kk;
      const {
        t: dk
      } = (0, wk.D)(), {
        place: uk,
        superGems: Qk,
        isOwn: Jk,
        player: Pk
      } = Xk, xk = ie(ek, uk), ck = null !== uk && uk <= Ae.length ? Ae[uk - 1] : null, Ak = null === ek.result, yk = ek.prizes[Ck], Rk = Se(xk, yk), lk = Dk(dk, Ck), pk = Sk()("SeasonGiftingRow", {
        SeasonGiftingRowOwn: Jk,
        SeasonGiftingOwnRow: null === Pk
      }), nk = (0, Uk.jsxs)(Uk.Fragment, {
        children: [(0, Uk.jsx)("span", {
          className: Sk()("SeasonGiftingRank", {
            TeamRaceMedal: null !== ck
          }, null !== ck && `TeamRaceMedal-${ck}`),
          children: null === uk ? "-" : uk.toLocaleString()
        }), null === Pk ? (0, Uk.jsx)("span", {
          className: "SeasonGiftingPlayer",
          children: dk("teamRace:you")
        }) : (0, Uk.jsx)("div", {
          className: "SeasonGiftingPlayer",
          children: (0, Uk.jsx)(Ke.g, {
            playerSocialPreview: {
              ...Pk,
              location: {
                status: "offline"
              }
            },
            showLocation: !1,
            opensProfileCard: !Ak
          })
        }), (0, Uk.jsx)(rk.e, {
          className: "SeasonGiftingRowGems SmallTextBold",
          amount: Qk
        })]
      });
      return (0, Uk.jsxs)("li", {
        ref: Yk,
        className: Sk()("TeamRaceRow", {
          TeamRaceRowOpen: ik,
          TeamRaceRowBadgePlace: "top" === xk,
          TeamRaceRowLastBadgePlace: uk === ek.topPlaces
        }),
        children: [Ak ? (0, Uk.jsx)("button", {
          type: "button",
          className: Sk()(pk, "TeamRaceRowButton"),
          "aria-expanded": ik,
          onClick: () => {
            Gk(Tk)
          },
          children: nk
        }) : (0, Uk.jsx)("div", {
          className: pk,
          children: nk
        }), Ak && ik && (0, Uk.jsxs)("div", {
          className: "TeamRaceRowPrize",
          children: [(0, Uk.jsx)(Nk, {
            prizes: yk,
            piece: Rk,
            onOpen: () => {
              Vk(Rk, Ck)
            }
          }), (0, Uk.jsxs)("div", {
            className: "TeamRaceRowPrizeText",
            children: [(0, Uk.jsx)("span", {
              className: "TeamRaceRowPrizeName SmallTextBold",
              children: oe(dk, yk, Rk)
            }), "top" === xk && (0, Uk.jsxs)("span", {
              className: "TeamRaceRowPrizeBadge SmallTextBold",
              children: [(0, Uk.jsx)(Kk.c, {
                name: "award"
              }), " ", dk("teamRace:profileBadge")]
            }), (0, Uk.jsxs)("span", {
              className: "TeamRaceRowPrizeWho",
              children: ["rest" === xk && dk("teamRace:bootsGoTo", {
                team: lk
              }), "rest" !== xk && "skin" === Rk && dk("teamRace:skinGoesTo", {
                team: lk,
                places: ek.prizePlaces
              }), "rest" !== xk && "boots" === Rk && dk("teamRace:bootsEitherWay", {
                team: lk,
                places: ek.prizePlaces
              })]
            }), "rest" !== xk && "skin" === Rk && (0, Uk.jsx)("span", {
              className: "TeamRaceRowPrizeWho",
              children: dk("teamRace:bootsInsteadIfLoses", {
                team: lk,
                places: ek.prizePlaces,
                prize: oe(dk, yk, "boots")
              })
            }), "top" === xk && (0, Uk.jsx)("span", {
              className: "TeamRaceRowPrizeWho",
              children: dk("teamRace:badgeEitherWay", {
                team: lk,
                places: ek.topPlaces
              })
            })]
          })]
        })]
      })
    }

    function Ue(kk) {
      let {
        race: ek,
        teamState: Ck,
        share: Xk,
        lists: ik,
        shown: Gk,
        openPrize: Vk,
        openKey: Yk,
        setOpenKey: dk,
        scrollMemory: uk
      } = kk;
      const {
        t: Kk
      } = (0, wk.D)(), {
        team: Qk,
        top: Jk
      } = Ck, Pk = kk => {
        dk(Qk, Yk === kk ? null : kk)
      }, xk = "loaded" === ik, ck = xk && Jk.some((kk => kk.isOwn)), Ak = xk && ek.own.team === Qk && !ck && ek.own.superGems > 0, yk = (0, Tk.useRef)(null), Rk = (0, Tk.useRef)(null), lk = (0, Tk.useRef)(!1);
      return (0, Tk.useEffect)((() => {
        const kk = yk.current,
          ek = Rk.current;
        if (lk.current || null === kk || 0 === kk.clientHeight) return;
        const Ck = uk[Qk];
        null !== Ck ? (kk.scrollTop = Ck, lk.current = !0) : null !== ek && (kk.scrollTop = ek.offsetTop - kk.offsetTop - kk.clientHeight / 2, lk.current = !0)
      }), [ck, Gk, xk, uk, Qk]), (0, Uk.jsxs)("section", {
        className: Sk()("SeasonGiftingCard SeasonGiftingLeaderboard TeamRaceList", Ek(Qk)),
        children: [(0, Uk.jsxs)("h2", {
          className: "SeasonGiftingCardTitle",
          children: [(0, Uk.jsx)(sk, {
            team: Qk
          }), (0, Uk.jsx)("span", {
            className: "TeamRaceListShare",
            children: Kk("teamRace:share", {
              share: Xk
            })
          })]
        }), !xk && (0, Uk.jsx)("div", {
          className: "SeasonGiftingStatus",
          children: "error" === ik ? Kk("teamRace:leaderboardError") : (0, Uk.jsx)(ue.b, {})
        }), xk && 0 === Jk.length && !Ak && (0, Uk.jsx)("p", {
          className: "SeasonGiftingLeaderboardEmpty",
          children: Kk("teamRace:noScoreYet")
        }), xk && Jk.length > 0 && (0, Uk.jsx)("ol", {
          ref: yk,
          className: "SeasonGiftingRows",
          onScroll: kk => {
            uk[Qk] = kk.currentTarget.scrollTop
          },
          children: Jk.map((kk => (0, Uk.jsx)(ye, {
            race: ek,
            team: Qk,
            row: {
              place: kk.place,
              superGems: kk.superGems,
              isOwn: kk.isOwn,
              player: kk.player
            },
            rowKey: kk.place,
            open: Yk === kk.place,
            toggle: Pk,
            openPrize: Vk,
            rowRef: kk.isOwn ? Rk : void 0
          }, kk.place)))
        }), Ak && (0, Uk.jsxs)("div", {
          className: "TeamRaceOwnStanding",
          children: [(0, Uk.jsx)("ol", {
            className: "SeasonGiftingRows TeamRaceOwnRows",
            children: (0, Uk.jsx)(ye, {
              race: ek,
              team: Qk,
              row: {
                place: ek.own.place,
                superGems: ek.own.superGems,
                isOwn: !0,
                player: null
              },
              rowKey: ce,
              open: Yk === ce,
              toggle: Pk,
              openPrize: Vk
            })
          }), (0, Uk.jsx)(xe, {
            race: ek
          })]
        })]
      })
    }

    function Re(kk) {
      let {
        race: ek,
        lists: Ck
      } = kk;
      const {
        t: Xk
      } = (0, wk.D)(), [ik, Gk] = (0, Tk.useState)(ek.own.team), [Vk, Yk] = Pe(ek, ek.own.team), [dk, uk] = (0, Tk.useState)({
        sun: null,
        moon: null
      }), Kk = (kk, ek) => {
        uk((Ck => ({
          ...Ck,
          [kk]: ek
        })))
      }, Qk = (0, Tk.useRef)({
        sun: null,
        moon: null
      }), Jk = Ik(ek);
      return null !== Vk ? Vk : (0, Uk.jsxs)("div", {
        className: "PremiumCurrencyPurchase TeamRace TeamRaceLeaderboard",
        children: [(0, Uk.jsxs)(Pk.c, {
          className: "TeamRaceHead",
          children: [(0, Uk.jsx)("span", {
            children: Xk("teamRace:leaderboard")
          }), null === ek.result && (0, Uk.jsx)(lk, {
            race: ek
          })]
        }), (0, Uk.jsx)(Qe.e, {
          className: "TeamRaceTabs",
          ariaLabel: Xk("teamRace:teamTabs"),
          value: ik,
          onChange: Gk,
          options: ek.teams.map(((kk, ek) => {
            let {
              team: Ck
            } = kk;
            return {
              value: Ck,
              label: (0, Uk.jsxs)(Uk.Fragment, {
                children: [(0, Uk.jsx)(sk, {
                  team: Ck
                }), " ", Xk("teamRace:share", {
                  share: Jk[ek]
                })]
              })
            }
          }))
        }), (0, Uk.jsx)("div", {
          className: "SeasonGifting TeamRaceLists",
          children: ek.teams.map(((kk, Xk) => (0, Uk.jsx)("div", {
            className: Sk()("TeamRaceListSlot", {
              TeamRaceListShown: kk.team === ik
            }),
            children: (0, Uk.jsx)(Ue, {
              race: ek,
              teamState: kk,
              share: Jk[Xk],
              lists: Ck,
              shown: kk.team === ik,
              openPrize: Yk,
              openKey: dk[kk.team],
              setOpenKey: Kk,
              scrollMemory: Qk.current
            })
          }, kk.team)))
        })]
      })
    }
    var le = Ck(7846),
      pe = Ck(7852);

    function ne(kk) {
      (0, Tk.useEffect)((() => {
        kk && Vk.soundManager.play("exp_levelup", .6)
      }), [kk])
    }

    function fe(kk) {
      let ek = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      ik.NotificationProvider.showCustomPopup({
        body: kk,
        middleScreenPopupClassName: Sk()("PremiumCurrencyPurchasePopup TeamRacePopup", {
          TeamRacePopupWide: ek
        }),
        unlockPointerKey: "teamRace"
      })
    }

    function Ze(kk, ek) {
      null !== kk.result ? ((0, le.f)("result", kk.raceId, ek), ae(kk, kk.result, !0)) : (0, le.c)("intro", kk.raceId, ek) ? qe(kk) : ((0, le.f)("intro", kk.raceId, ek), fe((ek => (0, Uk.jsx)(re, {
        race: kk,
        close: ek
      }))))
    }

    function ae(kk, ek) {
      let Ck = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      fe((Xk => (0, Uk.jsx)(he, {
        race: kk,
        result: ek,
        close: Xk,
        sting: Ck
      })))
    }

    function qe(kk) {
      fe((ek => (0, Uk.jsx)(Le, {
        opened: kk,
        close: ek
      })))
    }

    function be(kk) {
      let {
        opened: ek
      } = kk;
      const Ck = (0, pe.c)(!0, !0),
        Xk = "loaded" === Ck.status && Ck.race.raceId === ek.raceId;
      return (0, Uk.jsx)(Re, {
        race: Xk ? Ck.race : ek,
        lists: Xk ? "loaded" : "loading" === Ck.status ? "loading" : "error"
      })
    }

    function re(kk) {
      let {
        race: ek,
        close: Ck
      } = kk;
      const {
        t: Xk,
        selectedLanguage: Tk
      } = (0, wk.D)(), ik = ek.own.team, Gk = Dk(Xk, ik), [Vk, Yk] = Pe(ek, ik);
      if (ne(!0), null !== Vk) return Vk;
      const dk = kk => (0, wk.g)(Tk.code, "teamRace:dates", kk, {
        day: "numeric",
        month: "short"
      });
      return (0, Uk.jsxs)("div", {
        className: "PremiumCurrencyPurchase TeamRace",
        children: [(0, Uk.jsxs)(Pk.c, {
          children: [(0, Uk.jsx)("div", {
            className: "TeamRaceKicker",
            children: Xk("teamRace:dates", {
              from: dk(ek.startsAtMs),
              to: dk(ek.endsAtMs)
            })
          }), (0, Uk.jsxs)("div", {
            className: Sk()("TeamRaceReveal", Ek(ik)),
            children: [(0, Uk.jsxs)("div", {
              className: "TeamRaceRevealEmblem",
              children: [(0, Uk.jsx)(Ce, {}), (0, Uk.jsx)(hk.d, {
                team: ik,
                large: !0
              })]
            }), (0, Uk.jsx)("div", {
              className: "TeamRaceRevealTitle TeamRaceOwnTeam",
              children: Xk("teamRace:yourTeam", {
                team: Gk
              })
            })]
          })]
        }), (0, Uk.jsx)(tk, {
          race: ek
        }), (0, Uk.jsx)("div", {
          className: "TeamRaceLine TeamRaceMostWins SmallTextBold",
          children: (0, Uk.jsx)(we, {
            labelKey: "teamRace:mostWins"
          })
        }), (0, Uk.jsx)("div", {
          className: "TeamRaceLine",
          children: Xk("teamRace:howItScores", {
            team: Gk
          })
        }), (0, Uk.jsx)(Ge, {
          race: ek,
          team: ik,
          openPrize: Yk
        }), (0, Uk.jsx)("div", {
          className: "TeamRaceActions",
          children: (0, Uk.jsx)(Jk.i, {
            className: "TeamRaceAction",
            onClick: () => {
              Ck(), qe(ek)
            },
            children: Xk("teamRace:letsGo")
          })
        })]
      })
    }

    function Me(kk) {
      let {
        race: ek,
        close: Ck,
        from: Xk
      } = kk;
      const {
        t: Sk
      } = (0, wk.D)();
      return (0, Uk.jsxs)(Jk._, {
        className: "TeamRaceLeaderboardLink",
        analyticsClick: {
          id: "team_race.leaderboard",
          value: Xk
        },
        onClick: () => {
          Ck(),
            function(kk) {
              fe((() => (0, Uk.jsx)(be, {
                opened: kk
              })), !0)
            }(ek)
        },
        children: [(0, Uk.jsx)(Kk.c, {
          name: "ranking-star"
        }), " ", Sk("teamRace:leaderboard")]
      })
    }

    function je(kk) {
      let {
        race: ek,
        close: Ck
      } = kk;
      const {
        t: Xk
      } = (0, wk.D)(), {
        team: Tk,
        superGems: ik,
        place: Gk
      } = ek.own, Vk = Dk(Xk, Tk);
      return (0, Uk.jsxs)("div", {
        className: Sk()("TeamRaceYou SmallTextBold", Ek(Tk)),
        children: [(0, Uk.jsxs)("span", {
          className: "TeamRaceYouScore",
          children: [(0, Uk.jsx)(hk.d, {
            team: Tk
          }), 0 === ik && Xk("teamRace:yourTeam", {
            team: Vk
          }), ik > 0 && (0, Uk.jsxs)(Uk.Fragment, {
            children: [(0, Uk.jsx)(we, {
              labelKey: "teamRace:yourScore",
              gems: ik
            }), null !== Gk && (0, Uk.jsx)("span", {
              className: "TeamRacePlace",
              children: Xk("teamRace:placeOnTeam", {
                place: Gk.toLocaleString(),
                team: Vk
              })
            })]
          })]
        }), (0, Uk.jsx)(Me, {
          race: ek,
          close: Ck,
          from: "panel"
        }), (0, Uk.jsx)(xe, {
          race: ek
        })]
      })
    }

    function Le(kk) {
      let {
        opened: ek,
        close: Ck
      } = kk;
      const {
        t: Xk
      } = (0, wk.D)(), Sk = function(kk) {
        const ek = (0, pe.c)(!0);
        return "loaded" === ek.status && ek.race.raceId === kk.raceId ? ek.race : kk
      }(ek), [Tk, ik] = Pe(Sk, Sk.own.team);
      return null !== Tk ? Tk : (0, Uk.jsxs)("div", {
        className: "PremiumCurrencyPurchase TeamRace",
        children: [(0, Uk.jsxs)(Pk.c, {
          className: "TeamRaceHead",
          children: [(0, Uk.jsx)("span", {
            children: Xk("teamRace:title")
          }), (0, Uk.jsx)(lk, {
            race: Sk
          })]
        }), (0, Uk.jsx)(tk, {
          race: Sk
        }), (0, Uk.jsx)("div", {
          className: "TeamRaceLine TeamRaceMostWins SmallTextBold",
          children: (0, Uk.jsx)(we, {
            labelKey: "teamRace:mostWins"
          })
        }), (0, Uk.jsx)(je, {
          race: Sk,
          close: Ck
        }), (0, Uk.jsx)(Ge, {
          race: Sk,
          team: Sk.own.team,
          openPrize: ik
        }), !Rk(Sk) && (0, Uk.jsx)("div", {
          className: "TeamRaceActions",
          children: (0, Uk.jsx)(Jk.i, {
            className: "TeamRaceAction",
            analyticsClick: {
              id: "team_race.open_store"
            },
            onClick: () => {
              Ck(), (0, Qk.t)({
                mode: "self",
                source: "teamRace"
              })
            },
            children: Xk("teamRace:openStore")
          })
        }), (0, Uk.jsx)(Ye, {
          race: Sk,
          close: Ck
        })]
      })
    }

    function ze(kk) {
      let {
        race: ek,
        result: Ck,
        className: Xk
      } = kk;
      const {
        t: Tk
      } = (0, wk.D)(), {
        team: ik,
        superGems: Gk,
        place: Vk
      } = ek.own, Yk = !(Ck.winningTeam === ik ? "top" === Ck.ownPrize || "skin" === Ck.ownPrize : "rest" === Ck.ownPrize) && null !== Vk && Vk <= ek.prizePlaces, dk = null !== Vk && !Yk;
      return (0, Uk.jsxs)("span", {
        className: Sk()("TeamRaceFinalScore", Xk, Ek(ik)),
        children: [(0, Uk.jsx)(we, {
          labelKey: "teamRace:yourScore",
          gems: Gk
        }), dk && (0, Uk.jsx)("span", {
          className: "TeamRacePlace",
          children: Tk("teamRace:placeOnTeam", {
            place: Vk.toLocaleString(),
            team: Dk(Tk, ik)
          })
        })]
      })
    }

    function he(kk) {
      let {
        race: ek,
        result: Ck,
        close: Xk,
        sting: Tk
      } = kk;
      const {
        t: ik
      } = (0, wk.D)(), {
        winningTeam: Vk,
        ownPrize: Qk,
        restPrizeTo: ck
      } = Ck, {
        team: Ak,
        superGems: yk
      } = ek.own, Rk = Vk === Ak, lk = ek.prizes[Ak], pk = Dk(ik, Ak), nk = Se(null !== Qk && void 0 !== Qk ? Qk : "skin", lk), fk = oe(ik, lk, nk), Zk = null === Qk ? null : "boots" === nk ? lk.restPack : lk.topPack, ak = Rk && "rest" === Qk && !0 === Ck.ownHyperPiece, {
        userContext: qk
      } = (0, xk.b)(), [bk, rk] = Pe(ek, Ak);
      return ne(Tk && null !== Qk), null !== bk ? bk : (0, Uk.jsxs)("div", {
        className: Sk()("PremiumCurrencyPurchase TeamRace", {
          TeamRaceLost: !Rk
        }),
        children: [(0, Uk.jsx)(Pk.c, {
          children: (0, Uk.jsxs)("div", {
            className: Sk()("TeamRaceOwnTeam TeamRaceResultTitle", Ek(Vk)),
            children: [Rk && (0, Uk.jsxs)(Uk.Fragment, {
              children: [(0, Uk.jsx)(Kk.c, {
                name: "trophy"
              }), " ", ik("teamRace:won", {
                team: pk
              })]
            }), !Rk && (0, Uk.jsxs)(Uk.Fragment, {
              children: [(0, Uk.jsx)(hk.d, {
                team: Vk
              }), " ", ik("teamRace:otherTeamWon", {
                team: Dk(ik, Vk)
              })]
            })]
          })
        }), null !== Qk && (0, Uk.jsxs)(ee, {
          prizes: lk,
          piece: nk,
          reveal: !0,
          name: fk,
          onOpen: () => {
            rk(nk)
          },
          children: [(0, Uk.jsx)("div", {
            className: "TeamRaceHeroLabel SmallTextBold",
            children: ik("teamRace:youGot")
          }), (0, Uk.jsx)("div", {
            className: "TeamRaceHeroName",
            children: fk
          }), "top" === Qk && (0, Uk.jsx)(Xe, {
            team: Ak
          }), yk > 0 && (0, Uk.jsx)(ze, {
            className: "TeamRaceHeroScore",
            race: ek,
            result: Ck
          })]
        }), ak && (0, Uk.jsx)(de, {
          prizes: lk,
          openPrize: rk
        }), (0, Uk.jsx)(tk, {
          race: ek
        }), Rk && null === Qk && (0, Uk.jsx)("div", {
          className: "TeamRaceLine",
          children: ik("spentDuringRace" === ck ? "teamRace:notQualifiedScored" : "teamRace:notQualifiedOpened", {
            team: pk
          })
        }), !Rk && (0, Uk.jsx)("div", {
          className: "TeamRaceLine",
          children: ik("teamRace:lostThanks", {
            team: pk
          })
        }), !Rk && null === Qk && yk > 0 && (0, Uk.jsx)(ze, {
          className: "TeamRaceLine",
          race: ek,
          result: Ck
        }), !Rk && null === Qk && (0, Uk.jsx)("div", {
          className: "TeamRaceLine TeamRaceMuted",
          children: ik("teamRace:lostNoPrize")
        }), !Rk && Ck.ownBadge && (0, Uk.jsxs)("div", {
          className: "TeamRaceLine TeamRaceLostBadge",
          children: [(0, Uk.jsx)(Xe, {
            team: Ak
          }), ik("teamRace:lostBadge", {
            team: pk,
            places: ek.topPlaces
          })]
        }), (0, Uk.jsxs)("div", {
          className: "TeamRaceActions",
          children: [(0, Uk.jsx)(Me, {
            race: ek,
            close: Xk,
            from: "result"
          }), (0, Uk.jsx)(Jk.i, {
            className: "TeamRaceAction",
            analyticsClick: null !== Zk ? {
              id: "team_race.wear_it",
              value: null !== Qk && void 0 !== Qk ? Qk : void 0
            } : void 0,
            onClick: () => {
              var kk;
              (Xk(), null !== Zk) && (! function(kk, ek) {
                for (const Tk of ek) null !== Tk && kk.addOwnedCosmeticPack(Tk);
                const Ck = kk.getOwnedCosmeticPacks(),
                  Xk = Object.assign({}, ...ek.map((kk => {
                    var ek, Ck;
                    return null !== (ek = null === kk ? null : null === (Ck = (0, Gk.h)(kk)) || void 0 === Ck ? void 0 : Ck.cosmetics) && void 0 !== ek ? ek : {}
                  }))),
                  Sk = (0, dk.A)(kk, Xk, Ck);
                Sk.length > 0 && (0, Yk.c)(kk, Sk)
              }(qk, [Zk, ak && null !== (kk = lk.hyperPack) && void 0 !== kk ? kk : null]), (0, uk.b)("packGranted"))
            },
            children: ik(null !== Zk ? "teamRace:wearIt" : "general:ok")
          })]
        })]
      })
    }
  },
  39836: (kk, ek, Ck) => {
    Ck.r(ek), Ck.d(ek, {
      soundManager: () => xk,
      soundVolumes: () => Jk
    });
    var Xk = Ck(14288),
      Sk = Ck(8679),
      Tk = Ck(14273),
      wk = Ck(39839),
      ik = Ck(39850),
      Gk = Ck(26),
      Vk = Ck(21),
      Yk = Ck(39841),
      dk = Ck(14296),
      uk = Ck(14299),
      Kk = Ck(14282),
      Qk = Ck(39844);
    const Jk = {
      gunHeadshot: .96,
      bulletShellBounce: .18,
      firstPersonReload: .24,
      thirdPersonReload: .08,
      gunShot: .4
    };
    class Pk {
      constructor(kk, ek) {
        this._howl = void 0, this._volumeMultiplier = void 0, this._unloaded = !1, this._volumeMultiplier = new ik.h, this._volumeMultiplier.setMultiplierType("globalVolume", ek), this._howl = (0, wk.countDecodesAs)(new Sk.Howl({
          src: [...(0, Xk.q)(kk).src],
          pool: 15
        }), "sound")
      }
      play() {
        const kk = this._howl.play(Tk.b);
        (0, Tk.f)(this._howl, this._volumeMultiplier.getTotalMultipliedVal(), kk);
        const ek = {
          stop: () => {
            var Ck;
            return null === (Ck = this.liveHowl()) || void 0 === Ck || Ck.stop(kk), ek
          },
          fade: (Ck, Xk, Sk) => {
            var Tk;
            return null === (Tk = this.liveHowl()) || void 0 === Tk || Tk.fade(Ck, Xk, Sk, kk), ek
          },
          rate: Ck => {
            var Xk;
            return null === (Xk = this.liveHowl()) || void 0 === Xk || Xk.rate(Ck, kk), ek
          },
          setRelativeVolume: Ck => {
            if (Ck > 1) throw new Error("Volume should be <= 1");
            const Xk = Vk.b.get("soundOnFromAd") ? Ck : 0,
              Sk = this.liveHowl();
            return Sk && (0, Tk.f)(Sk, Math.min(1, Xk * this._volumeMultiplier.getTotalMultipliedVal()), kk), ek
          }
        };
        return ek
      }
      liveHowl() {
        return this._unloaded ? null : this._howl
      }
      loaded() {
        return "loaded" === this._howl.state()
      }
      unloadOnceIdle() {
        (0, Tk.i)(this._howl, (() => {
          this._unloaded = !0
        }))
      }
      setGlobalVolume(kk) {
        this._volumeMultiplier.setMultiplierType("globalVolume", kk), this._howl.volume(kk)
      }
    }
    const xk = new class {
      constructor() {
        this.stereoSounds = {}, this.idlePreloads = new Set, this.idlePreloadGeneration = 0, Gk.k.subscribe("appManagerUpdated|soundVolume", (kk => {
          for (const ek of Object.values(this.stereoSounds)) ek.setGlobalVolume(kk)
        }))
      }
      play(kk, ek) {
        const Ck = this.loadSound(this.stereoSounds, kk).play();
        return Ck.setRelativeVolume(ek), Ck
      }
      preload(kk) {
        const ek = (0, Xk.m)(kk) ? [kk] : (0, Xk.r)(kk);
        if (0 === ek.length) throw new Error(`Invalid sound name ${kk} (no sound has it or starts with it)`);
        for (const Ck of ek) this.loadSound(this.stereoSounds, Ck)
      }
      preloadAtIdle(kk) {
        let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : uk.h;
        const Ck = kk.filter((kk => !this.idlePreloads.has(kk)));
        for (const Sk of Ck) this.idlePreloads.add(Sk);
        const Xk = this.idlePreloadGeneration;
        (0, dk.c)(Ck, {
          ...ek,
          ik: () => Xk !== this.idlePreloadGeneration,
          fetchFile: kk => {
            this.idlePreloads.delete(kk);
            try {
              return this.preload(kk), Promise.resolve()
            } catch (ek) {
              return Promise.reject(ek)
            }
          }
        })
      }
      loadSound(kk, ek) {
        const Ck = kk[ek];
        if (Ck) return Ck;
        const Sk = this.makeSound(kk, ek);
        for (const wk of null !== (Tk = (0, Xk.n)(ek)) && void 0 !== Tk ? Tk : []) {
          var Tk;
          kk[wk] || this.makeSound(kk, wk)
        }
        return Sk
      }
      makeSound(kk, ek) {
        (0, Kk.h)(ek);
        const Ck = new Pk(ek, Vk.b.get("soundVolume"));
        return kk[ek] = Ck, Ck
      }
      freeSoundsAfterGame() {
        (0, Qk.d)(), this.idlePreloadGeneration++, this.idlePreloads.clear(), this.freeSounds()
      }
      freeSounds() {
        for (const [kk, ek] of Object.entries(this.stereoSounds)) !Yk.c.has((0, Xk.g)(kk)) && ek.loaded() && (ek.unloadOnceIdle(), delete this.stereoSounds[kk])
      }
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);