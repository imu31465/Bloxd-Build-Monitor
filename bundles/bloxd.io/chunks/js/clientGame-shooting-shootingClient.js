export const id = 32;
export const ids = [32];
export const modules = {
  64549: (rr, Wr, or) => {
    or.r(Wr), or.d(Wr, {
      default: () => qW
    });
    var mr = or(68);
    const xr = "shootingLobby",
      Vr = {
        Red: "#fc6464",
        Blue: "#4f94f1"
      };
    var Zr = or(3976),
      dr = or(64293),
      Rr = or(64287),
      gr = or(63940),
      Xr = or(1247),
      nr = or.n(Xr),
      Sr = or(1644),
      Er = or(40518),
      Br = or(1329),
      Nr = or(63952),
      Ur = or(63960),
      zr = or(423);
    const Dr = "shootingOverlays:";

    function pr(rr, Wr) {
      var or;
      return "tdm" === Wr && Qr(rr) ? Vr[rr] : null !== (or = (0, zr.wb)(rr)) && void 0 !== or ? or : "#ffffff"
    }

    function Kr(rr, Wr) {
      return {
        "--team": pr(rr, Wr)
      }
    }
    const Lr = {
        Red: `${Dr}teamRed`,
        Blue: `${Dr}teamBlue`
      },
      lr = {
        diamonds: `${Dr}mutation_diamonds`,
        explosives: `${Dr}mutation_explosives`,
        gungame: `${Dr}mutation_gungame`
      };

    function Qr(rr) {
      return Object.hasOwn(Vr, rr)
    }
    const Fr = {
      normal: "streak",
      explosives: "streak",
      diamonds: "diamonds",
      gungame: "kills"
    };

    function ar(rr) {
      return Fr[rr]
    }
    var Cr = or(63969),
      Ar = or(1425);
    const fr = ["Red", "Blue"],
      wr = {
        streak: `${Dr}scoreIs_streak`,
        diamonds: `${Dr}scoreIs_diamonds`,
        kills: `${Dr}scoreIs_kills`
      };

    function Or(rr) {
      var Wr;
      let {
        store: or,
        variation: mr
      } = rr;
      const {
        t: xr
      } = (0, Br.v)(), Vr = (0, Cr.h)(or, "leaderboard"), Zr = (0, Cr.h)(or, "hud"), [, dr = "lobby", , Rr = "normal", , , gr = "", , , Xr = null] = null !== (Wr = Zr.wire) && void 0 !== Wr ? Wr : [], zr = (0, Er.i)("match" === dr ? Zr.endsAt : 0), pr = (0, Ur.k)(), Kr = "tdm" === mr, Qr = "normal" === Rr ? null : lr[Rr], Fr = "Blue" === gr ? [...fr].reverse() : fr, Or = rr => "tdm" !== (null === Xr || void 0 === Xr ? void 0 : Xr[0]) ? 0 : "Red" === rr ? Xr[1] : Xr[2];
      return (0, Ar.jsxs)(Nr.f, {
        titleId: "shootingBoardTitle",
        title: xr(Kr ? `${Dr}teamDeathmatch` : `${Dr}freeForAll`),
        className: nr()({
          ShootingBoardFfa: !Kr
        }),
        meta: (0, Ar.jsxs)(Ar.Fragment, {
          children: [Qr && (0, Ar.jsx)("span", {
            children: xr(Qr)
          }), "match" === dr && (0, Ar.jsxs)("span", {
            children: [(0, Ar.jsx)(Sr.e, {
              name: "stopwatch"
            }), " ", (0, Er.d)(zr)]
          })]
        }),
        footer: (0, Ar.jsxs)(Ar.Fragment, {
          children: [(0, Ar.jsx)("span", {
            children: xr(wr[ar(Rr)])
          }), (0, Ar.jsx)("span", {
            children: xr(`${Dr}kdLegend`)
          })]
        }),
        children: [Kr && Fr.map((rr => (0, Ar.jsx)(kr, {
          title: xr(Lr[rr]),
          team: {
            id: rr,
            score: Or(rr),
            mine: rr === gr
          },
          rows: Vr.filter((Wr => Wr[2] === rr)),
          localId: pr
        }, rr))), !Kr && (0, Ar.jsx)(kr, {
          title: xr(`${Dr}players`),
          team: null,
          rows: Vr,
          localId: pr
        })]
      })
    }

    function kr(rr) {
      let {
        title: Wr,
        team: or,
        rows: mr,
        localId: xr
      } = rr;
      const {
        t: Vr
      } = (0, Br.v)(), Zr = (0, Ur.p)(), dr = [{
        key: "name",
        header: (0, Ar.jsxs)("span", {
          className: "MatchBoardTeam",
          children: [(0, Ar.jsxs)("span", {
            children: [Wr, (null === or || void 0 === or ? void 0 : or.mine) && (0, Ar.jsxs)("span", {
              className: "MatchBoardYou",
              children: [" \xb7 ", Vr(`${Dr}you`)]
            })]
          }), or && (0, Ar.jsx)("b", {
            children: or.score
          })]
        })
      }, {
        key: "kills",
        header: (0, Ar.jsx)("abbr", {
          title: Vr(`${Dr}kills`),
          children: Vr(`${Dr}killsShort`)
        })
      }, {
        key: "deaths",
        header: (0, Ar.jsx)("abbr", {
          title: Vr(`${Dr}deaths`),
          children: Vr(`${Dr}deathsShort`)
        })
      }, {
        key: "score",
        header: Vr(`${Dr}score`)
      }];
      return (0, Ar.jsx)(Nr.e, {
        columns: dr,
        teamStyle: or ? Kr(or.id, "tdm") : void 0,
        rows: mr,
        getRowKey: rr => rr[0],
        renderRow: (rr, Wr) => {
          const [mr, Vr, dr, Rr, gr, Xr, Sr] = rr, Er = Wr + 1;
          return (0, Ar.jsx)(Nr.d, {
            playerId: mr,
            name: Zr(Vr),
            mine: mr === xr,
            dead: !Sr,
            style: or ? void 0 : Kr(dr, "ffa"),
            lead: !or && (0, Ar.jsx)("span", {
              className: nr()("ShootingBoardPlace", `Place${Er}`),
              children: Er
            }),
            values: [Rr, gr, Xr]
          })
        }
      })
    }
    var hr = or(63976);

    function cr(rr) {
      return `shooting:${rr}`
    }
    class br extends Cr.e {
      constructor() {
        super(cr, {
          hud: {
            wire: null,
            endsAt: 0,
            spawnProtectionEndsAt: 0
          },
          lobby: {
            wire: ["none"],
            startsAt: 0
          },
          roundEnd: {
            wire: ["none"],
            lobbyAt: 0
          },
          leaderboard: [],
          killfeed: [],
          kill: null,
          tier: null,
          death: null
        })
      }
      Tn(rr, Wr) {
        switch (rr) {
          case "shootingHud":
            return this.receiveHud(Wr), !0;
          case xr: {
            const rr = Wr;
            return this.set("lobby", {
              wire: rr,
              startsAt: "lobby" === rr[0] ? (0, hr.d)(rr[2], this.get("lobby").startsAt) : 0
            }), !0
          }
          case "shootingRoundEnd": {
            const rr = Wr;
            return this.set("roundEnd", {
              wire: rr,
              lobbyAt: "roundEnd" === rr[0] ? performance.now() + rr[17] : 0
            }), !0
          }
          case "shootingLeaderboard":
            return this.set("leaderboard", Wr), !0;
          case "shootingKillfeed":
            return this.set("killfeed", [...this.get("killfeed").slice(-11), this.entry(Wr)]), !0;
          case "shootingEvent":
            return this.receiveEvent(Wr), !0;
          default:
            return !1
        }
      }
      receiveHud(rr) {
        var Wr;
        const or = this.get("hud"),
          mr = (null === (Wr = or.wire) || void 0 === Wr ? void 0 : Wr[1]) === rr[1];
        or.wire && !mr && (this.set("kill", null), this.set("tier", null), this.set("death", null)), this.set("hud", {
          wire: rr,
          endsAt: (0, hr.d)(rr[4], mr ? or.endsAt : 0),
          spawnProtectionEndsAt: 0 === rr[13] ? 0 : (0, hr.d)(rr[13], or.spawnProtectionEndsAt)
        })
      }
      receiveEvent(rr) {
        switch (rr[0]) {
          case "kill":
            this.set("kill", this.entry(rr));
            break;
          case "tier":
            this.set("tier", this.entry(rr));
            break;
          case "death":
            this.set("death", this.entry(rr))
        }
      }
    }
    var Gr = or(63983),
      tr = or(63986),
      er = or(63993);

    function Ir(rr) {
      var Wr;
      let {
        store: or,
        votes: mr,
        variation: xr
      } = rr;
      const {
        t: Vr
      } = (0, Br.v)(), Zr = (0, Cr.h)(or, "lobby");
      if ("lobby" !== Zr.wire[0]) return null;
      const dr = Zr.wire;
      return (0, Ar.jsx)(Gr.c, {
        status: (0, Ar.jsx)(vr, {
          wire: dr,
          startsAt: Zr.startsAt,
          variation: xr
        }),
        cards: dr[9].length > 0 && (0, Ar.jsx)(er.d, {
          maps: dr[9],
          myVoteWeight: null !== (Wr = dr[10]) && void 0 !== Wr ? Wr : 1,
          mapAdd: dr[11],
          votes: mr,
          imageDir: "shooting",
          mutationLabel: rr => "normal" === rr ? null : Vr(lr[rr])
        })
      })
    }
    const vr = (0, mr.memo)((function(rr) {
      let {
        wire: Wr,
        startsAt: or,
        variation: mr
      } = rr;
      const {
        t: xr
      } = (0, Br.v)(), [, Vr, , Zr, dr, Rr, gr, Xr, nr] = Wr;
      return (0, Ar.jsxs)(tr.g, {
        waiting: "waiting" === Vr,
        startsAt: or,
        children: ["tdm" === mr && (0, Ar.jsxs)(Ar.Fragment, {
          children: [(0, Ar.jsx)(tr.d, {
            label: xr(Lr.Blue),
            count: gr,
            cap: Xr,
            mine: "Blue" === nr,
            style: Kr("Blue", "tdm")
          }), (0, Ar.jsx)(tr.j, {
            onPad: "" !== nr
          }), (0, Ar.jsx)(tr.d, {
            label: xr(Lr.Red),
            count: Rr,
            cap: Xr,
            mine: "Red" === nr,
            style: Kr("Red", "tdm")
          })]
        }), "ffa" === mr && (0, Ar.jsx)(tr.f, {
          count: Zr,
          max: dr
        })]
      })
    }));
    var Mr = or(20),
      Jr = or(1725),
      qr = or(40308),
      Hr = or(37595),
      ur = or(2439),
      Tr = or(64002);
    const Yr = (0, mr.memo)((function(rr) {
      let {
        wire: Wr,
        endsAt: or,
        leaderboard: xr
      } = rr;
      const {
        t: Vr
      } = (0, Br.v)(), {
        isTouchScreen: Zr
      } = (0, Mr.s)(["isTouchScreen"]), [dr, Rr] = (0, mr.useState)(null), [gr, Xr] = (0, mr.useState)(null), {
        top: nr
      } = (0, Hr.G)(gr, dr, Zr);
      (0, Tr.b)(dr, nr);
      const [, , Sr, Er, , Nr, Ur, zr, Dr, pr, Kr] = Wr, Lr = Nr > 0 ? Vr("cubeWarfareHud:firstTo", {
        target: Nr
      }) : Vr("cubeWarfareHud:timeLeft");
      return (0, Ar.jsxs)("div", {
        ref: Rr,
        className: "CubeWarfareScoreBarContainer",
        style: null === nr ? void 0 : {
          top: nr
        },
        children: [(0, Ar.jsxs)("div", {
          ref: Xr,
          className: "CubeWarfareScoreBar",
          children: ["tdm" === pr[0] && (0, Ar.jsx)(yr, {
            myTeam: Ur,
            redScore: pr[1],
            blueScore: pr[2],
            leaderboard: xr,
            target: "diamonds" === Er ? Nr : 0,
            clock: (0, Ar.jsx)(sr, {
              endsAt: or,
              label: Lr
            })
          }), "ffa" === pr[0] && (0, Ar.jsx)(ir, {
            myTeam: Ur,
            myScore: Dr,
            myRank: pr[1],
            playerCount: pr[2],
            leader: pr[3],
            second: pr[4],
            spectating: zr,
            target: Nr,
            clock: (0, Ar.jsx)(sr, {
              endsAt: or,
              label: Lr
            })
          })]
        }), null !== Kr && (0, Ar.jsxs)("div", {
          className: "CubeWarfareScoreLine SmallTextBold",
          children: [(0, Ar.jsx)("span", {
            children: Vr("cubeWarfareHud:gungameKills", {
              kills: Kr[0],
              target: Nr
            })
          }), "" !== Kr[2] && (0, Ar.jsxs)(Ar.Fragment, {
            children: [(0, Ar.jsx)("span", {
              "aria-hidden": !0,
              children: "\xb7"
            }), (0, Ar.jsx)("span", {
              children: Vr("cubeWarfareHud:nextWeapon")
            }), (0, Ar.jsx)("span", {
              className: "CubeWarfareScoreLineItem",
              children: (0, Ar.jsx)(ur.b, {
                itemName: Kr[2],
                amount: 0,
                gunTransform: "none"
              })
            })]
          })]
        }), null === Kr && "diamonds" === Er && (0, Ar.jsxs)("div", {
          className: "CubeWarfareScoreLine SmallTextBold",
          children: [(0, Ar.jsx)("span", {
            className: "CubeWarfareScoreLineItem",
            children: (0, Ar.jsx)(ur.b, {
              itemName: "Diamond",
              amount: 0
            })
          }), (0, Ar.jsx)("span", {
            children: Vr("cubeWarfareHud:collectDiamonds")
          })]
        }), null === Kr && "diamonds" !== Er && "tdm" === Sr && !zr && (0, Ar.jsxs)("div", {
          className: "CubeWarfareScoreLine SmallTextBold",
          children: [(0, Ar.jsx)("span", {
            children: Vr("cubeWarfareHud:yourScore")
          }), (0, Ar.jsx)("b", {
            children: Dr
          })]
        })]
      })
    }));

    function sr(rr) {
      let {
        endsAt: Wr,
        label: or
      } = rr;
      const mr = (0, Er.i)(Wr);
      return (0, Ar.jsxs)("div", {
        className: "CubeWarfareClock",
        children: [(0, Ar.jsx)("div", {
          className: nr()("CubeWarfareClockTime", {
            Urgent: mr < 60
          }),
          children: (0, Er.d)(mr)
        }), (0, Ar.jsx)("div", {
          className: "CubeWarfareClockLabel",
          children: or
        })]
      })
    }

    function yr(rr) {
      const {
        t: Wr
      } = (0, Br.v)(), or = Wr => rr.leaderboard.filter((rr => rr[2] === Wr)), mr = {
        team: "Red",
        name: Wr(Lr.Red),
        score: rr.redScore,
        members: or("Red")
      }, xr = {
        team: "Blue",
        name: Wr(Lr.Blue),
        score: rr.blueScore,
        members: or("Blue")
      }, [Vr, Zr] = "Blue" === rr.myTeam ? [xr, mr] : [mr, xr], dr = (or, mr) => (0, Ar.jsxs)("div", {
        className: nr()("CubeWarfareSide", mr, `Team-${or.team}`, {
          Mine: or.team === rr.myTeam
        }),
        style: Kr(or.team, "tdm"),
        children: [or.team === rr.myTeam && (0, Ar.jsx)("span", {
          className: "CubeWarfareYouTag",
          children: Wr("shootingOverlays:you")
        }), (0, Ar.jsx)("div", {
          className: "CubeWarfareHeads",
          children: or.members.map((rr => {
            let [Wr, , , , , , or] = rr;
            return (0, Ar.jsx)("span", {
              className: nr()("CubeWarfareHead", {
                Dead: !or
              }),
              children: (0, Ar.jsx)(Ur.e, {
                playerId: Wr
              })
            }, Wr)
          }))
        }), (0, Ar.jsxs)("div", {
          className: "CubeWarfareSideText",
          children: [(0, Ar.jsx)("div", {
            className: "CubeWarfareSideName",
            children: (0, Ar.jsx)("span", {
              className: "CubeWarfareSideLabel",
              children: or.name
            })
          }), (0, Ar.jsx)("div", {
            className: "CubeWarfareSideScore SmallTextBold",
            children: or.score
          })]
        }), (0, Ar.jsx)(Pr, {
          score: or.score,
          target: rr.target
        })]
      });
      return (0, Ar.jsxs)(Ar.Fragment, {
        children: [dr(Vr, "Left"), rr.clock, dr(Zr, "Right")]
      })
    }

    function ir(rr) {
      var Wr;
      const {
        t: or
      } = (0, Br.v)(), mr = (0, Ur.p)(), xr = null !== (Wr = rr.second) && void 0 !== Wr ? Wr : rr.spectating || rr.playerCount > 1 ? rr.leader : null;
      return (0, Ar.jsxs)(Ar.Fragment, {
        children: [!rr.spectating && (0, Ar.jsxs)("div", {
          className: nr()("CubeWarfareSide", "Left", "Mine", "Ffa"),
          style: {
            "--team": (0, zr.wb)(rr.myTeam)
          },
          children: [(0, Ar.jsx)("span", {
            className: "CubeWarfareYouTag",
            children: or("shootingOverlays:you")
          }), (0, Ar.jsxs)("div", {
            className: "CubeWarfareSideText",
            children: [(0, Ar.jsx)("div", {
              className: "CubeWarfareSideName",
              children: (0, Ar.jsx)("span", {
                className: "CubeWarfareSideLabel",
                children: or("cubeWarfareHud:rank", {
                  rank: rr.myRank
                })
              })
            }), (0, Ar.jsx)("div", {
              className: "CubeWarfareSideScore SmallTextBold",
              children: rr.myScore
            })]
          }), (0, Ar.jsx)(Pr, {
            score: rr.myScore,
            target: rr.target
          })]
        }), rr.clock, null !== xr && (0, Ar.jsxs)("div", {
          className: nr()("CubeWarfareSide", "Right", "Ffa"),
          children: [(0, Ar.jsxs)("div", {
            className: "CubeWarfareSideText",
            children: [(0, Ar.jsxs)("div", {
              className: "CubeWarfareSideName",
              children: [(0, Ar.jsx)("span", {
                className: "CubeWarfareSideLabel",
                children: null !== rr.second ? or("cubeWarfareHud:second") : or("cubeWarfareHud:leader")
              }), (0, Ar.jsx)("span", {
                className: "CubeWarfareSideWho",
                children: mr(xr[1])
              })]
            }), (0, Ar.jsx)("div", {
              className: "CubeWarfareSideScore SmallTextBold",
              children: xr[2]
            })]
          }), (0, Ar.jsx)(Pr, {
            score: xr[2],
            target: rr.target
          })]
        })]
      })
    }

    function Pr(rr) {
      let {
        score: Wr,
        target: or
      } = rr;
      return (0, Ar.jsx)("div", {
        className: nr()("CubeWarfareStrip", {
          Progress: or > 0
        }),
        children: or > 0 && (0, Ar.jsx)("i", {
          style: {
            transform: `scaleX(${Math.min(1,Wr/or)})`
          }
        })
      })
    }
    var jr = or(40486);
    const rW = (0, mr.memo)((function(rr) {
      let {
        wire: Wr
      } = rr;
      const {
        isTouchScreen: or
      } = (0, Mr.s)(["isTouchScreen"]);
      return or ? (0, Ar.jsx)("div", {
        className: "CubeWarfarePerkColumnTouch",
        children: (0, Ar.jsx)(WW, {
          wire: Wr,
          touch: !0
        })
      }) : (0, Ar.jsx)(jr.d, {
        placement: "bottomLeft",
        children: (0, Ar.jsx)(WW, {
          wire: Wr
        })
      })
    }));

    function WW(rr) {
      let {
        wire: Wr,
        touch: or = !1
      } = rr;
      const {
        t: mr
      } = (0, Br.v)(), xr = Wr[11], Vr = Wr[12], Zr = Vr.findIndex((rr => {
        let [, Wr] = rr;
        return xr < Wr
      }));
      return (0, Ar.jsxs)("div", {
        className: "CubeWarfarePerkColumn",
        children: [(0, Ar.jsxs)("div", {
          className: "CubeWarfarePerkPoints SmallTextBold",
          children: [(0, Ar.jsx)(Sr.e, {
            name: "crosshairs"
          }), xr]
        }), Vr.map(((rr, Wr) => {
          let [dr, Rr, gr, Xr, Er] = rr;
          const Br = xr >= Rr,
            Nr = 0 === Wr ? 0 : Vr[Wr - 1][1],
            Ur = Br ? 1 : Wr === Zr ? Math.max(0, (xr - Nr) / (Rr - Nr)) : 0;
          return (0, Ar.jsxs)("div", {
            className: nr()("CubeWarfarePerk", {
              Active: Er,
              Reached: Br,
              Next: Wr === Zr
            }),
            children: [(0, Ar.jsxs)("div", {
              className: "CubeWarfarePerkTile",
              children: [!Br && (0, Ar.jsx)("div", {
                className: "CubeWarfarePerkFill",
                style: {
                  transform: `scaleY(${Ur})`
                }
              }), (0, Ar.jsx)(Sr.e, {
                name: Xr || "lock"
              })]
            }), (0, Ar.jsxs)("div", {
              className: "CubeWarfarePerkText SmallTextBold",
              children: [(0, Ar.jsx)("span", {
                className: "CubeWarfarePerkName",
                children: gr || mr("cubeWarfareHud:tier", {
                  tier: dr
                })
              }), (0, Ar.jsxs)("small", {
                children: [Br && mr(Er ? "cubeWarfareHud:active" : "cubeWarfareHud:noPerk"), !Br && !or && mr("cubeWarfareHud:toGo", {
                  count: Rr - xr
                }), !Br && or && (0, Ar.jsxs)(Ar.Fragment, {
                  children: [(0, Ar.jsx)(Sr.e, {
                    name: "crosshairs"
                  }), " ", Rr]
                })]
              })]
            })]
          }, dr)
        }))]
      })
    }
    var oW = or(64018);
    const mW = ["", "", "cubeWarfareHud:doubleKill", "cubeWarfareHud:tripleKill", "cubeWarfareHud:quadKill", "cubeWarfareHud:rampage"];

    function xW(rr) {
      let {
        store: Wr
      } = rr;
      const or = RW((0, Cr.h)(Wr, "kill"), 2500),
        mr = (0, Ur.p)();
      return or ? (0, Ar.jsx)(ZW, {
        victimName: mr(or.wire[2]),
        headshot: or.wire[4],
        killsThisLife: or.wire[5],
        gold: or.wire[6]
      }, or.seq) : null
    }

    function VW(rr) {
      let {
        store: Wr
      } = rr;
      const or = RW((0, Cr.h)(Wr, "tier"), 3500);
      return or ? (0, Ar.jsx)(dW, {
        tier: or.wire[1],
        perk: or.wire[2],
        icon: or.wire[3]
      }, or.seq) : null
    }

    function ZW(rr) {
      let {
        victimName: Wr,
        headshot: or,
        killsThisLife: mr,
        gold: xr
      } = rr;
      const {
        t: Vr
      } = (0, Br.v)(), Zr = mW[Math.min(mr, mW.length - 1)];
      return (0, Ar.jsxs)("div", {
        className: "CubeWarfareKillPop",
        children: [Zr && (0, Ar.jsx)("div", {
          className: "CubeWarfareMultiKill SmallTextBold",
          children: Vr(Zr)
        }), (0, Ar.jsxs)("div", {
          className: "CubeWarfareKillLine SmallTextBold",
          children: [(0, Ar.jsx)("span", {
            className: "CubeWarfareKillTag",
            children: Vr("cubeWarfareHud:eliminated")
          }), (0, Ar.jsx)("span", {
            className: "CubeWarfareKillName",
            children: Wr
          })]
        }), (0, Ar.jsxs)("div", {
          className: "CubeWarfareKillRewards",
          children: [xr > 0 && (0, Ar.jsxs)("span", {
            className: "CubeWarfareReward Gold SmallTextBold",
            children: [`+${xr}`, (0, Ar.jsx)(Sr.e, {
              name: "coins",
              className: "CubeWarfareCoin"
            })]
          }), or && (0, Ar.jsxs)("span", {
            className: "CubeWarfareReward Headshot SmallTextBold",
            children: [(0, Ar.jsx)(Sr.e, {
              name: "crosshairs"
            }), Vr("shootingOverlays:headshot")]
          })]
        })]
      })
    }

    function dW(rr) {
      let {
        tier: Wr,
        perk: or,
        icon: mr
      } = rr;
      const {
        t: xr
      } = (0, Br.v)();
      return (0, Ar.jsxs)("div", {
        className: "CubeWarfareTierBanner",
        children: [(0, Ar.jsx)("div", {
          className: "CubeWarfareTierIcon",
          children: (0, Ar.jsx)(Sr.e, {
            name: mr || "crosshairs"
          })
        }), (0, Ar.jsxs)("div", {
          children: [(0, Ar.jsx)("div", {
            className: "CubeWarfareTierTitle",
            children: xr("cubeWarfareHud:tierReached", {
              tier: Wr
            })
          }), (0, Ar.jsx)("div", {
            className: "CubeWarfareTierPerk SmallTextBold",
            children: or ? xr("cubeWarfareHud:perkActive", {
              perk: or
            }) : xr("cubeWarfareHud:noPerk")
          })]
        })]
      })
    }

    function RW(rr, Wr) {
      return (0, oW.e)(rr ? rr.at + Wr : 0), rr && performance.now() - rr.at < Wr ? rr : null
    }
    var gW = or(3951);

    function XW() {
      var rr, Wr;
      const or = null === (rr = (0, gW.n)("currencyAmounts")) || void 0 === rr || null === (Wr = rr.gold) || void 0 === Wr ? void 0 : Wr.amount,
        [xr, Vr] = (0, mr.useState)(0),
        Zr = (0, mr.useRef)(or);
      return (0, mr.useEffect)((() => {
        void 0 !== or && void 0 !== Zr.current && or > Zr.current && Vr((rr => rr + 1)), Zr.current = or
      }), [or]), void 0 === or ? null : (0, Ar.jsx)(jr.d, {
        placement: "statBars",
        children: (0, Ar.jsxs)("div", {
          className: nr()("CubeWarfareWallet SmallTextBold", {
            Bump: xr > 0
          }),
          children: [(0, Ar.jsx)(Sr.e, {
            name: "coins",
            className: "CubeWarfareCoin"
          }), or]
        }, xr)
      })
    }

    function nW(rr) {
      let {
        endsAt: Wr
      } = rr;
      return 0 === Wr ? null : (0, Ar.jsx)(EW, {
        endsAt: Wr
      }, Wr)
    }

    function SW(rr) {
      let {
        endsAt: Wr
      } = rr;
      return (0, oW.e)(Wr), Wr <= performance.now() ? null : (0, Ar.jsx)("div", {
        className: "CubeWarfareProtectionEdge"
      })
    }

    function EW(rr) {
      let {
        endsAt: Wr
      } = rr;
      const {
        t: or
      } = (0, Br.v)(), [xr] = (0, mr.useState)((() => Math.max(0, Wr - performance.now())));
      return (0, oW.e)(Wr), Wr <= performance.now() ? null : (0, Ar.jsxs)("div", {
        className: "CubeWarfareProtection",
        children: [(0, Ar.jsx)(Sr.e, {
          name: "shield-halved",
          className: "CubeWarfareProtectionIcon"
        }), (0, Ar.jsxs)("div", {
          className: "CubeWarfareProtectionText SmallTextBold",
          children: [or("cubeWarfareHud:spawnProtected"), (0, Ar.jsx)("small", {
            children: or("cubeWarfareHud:spawnProtectedHint")
          })]
        }), (0, Ar.jsx)("div", {
          className: "CubeWarfareProtectionDrain",
          style: {
            "--cubeWarfareDrainMs": `${xr}ms`
          }
        })]
      })
    }
    var BW = or(64015),
      NW = or(2289);
    const UW = rr => {
      var Wr;
      const or = null === (Wr = rr.attributes.customAttributes) || void 0 === Wr ? void 0 : Wr.shotsLeft;
      return "number" === typeof or && rr.clipSize ? (0, Ar.jsx)(zW, {
        item: rr,
        shotsLeft: or,
        clipSize: rr.clipSize
      }) : null
    };

    function zW(rr) {
      let {
        item: Wr,
        shotsLeft: or,
        clipSize: xr
      } = rr;
      const {
        t: Vr
      } = (0, Br.v)(), Zr = function(rr, Wr, or) {
        const [xr, Vr] = (0, mr.useState)(null), Zr = (0, mr.useRef)(rr), dr = (0, mr.useRef)(0);
        return (0, Jr.e)("middleScreenBarInitiate", (rr => {
          let {
            duration: or
          } = rr;
          or >= 400 && Zr.current < Wr && Vr({
            key: ++dr.current,
            ms: or
          })
        })), (0, Jr.e)("middleScreenBarRemove", (() => {
          Vr(null)
        })), (0, mr.useEffect)((() => {
          const Wr = rr > Zr.current;
          Zr.current = rr, Wr && Vr(null)
        }), [rr]), (0, mr.useEffect)((() => {
          Vr(null)
        }), [or]), (0, mr.useEffect)((() => {
          if (!xr) return;
          const rr = window.setTimeout((() => {
            Vr(null)
          }), xr.ms);
          return () => {
            window.clearTimeout(rr)
          }
        }), [xr]), xr
      }(or, xr, Wr.instance), dr = or <= Math.ceil(.25 * xr);
      return (0, Ar.jsx)(jr.d, {
        placement: "statBars",
        children: (0, Ar.jsxs)("div", {
          className: nr()("CubeWarfareAmmo", {
            Low: dr,
            Reloading: null !== Zr
          }),
          children: [null === Zr && (0, Ar.jsxs)(Ar.Fragment, {
            children: [(0, Ar.jsx)("span", {
              className: "CubeWarfareAmmoMag SmallTextBold",
              children: or
            }), (0, Ar.jsx)("span", {
              className: "CubeWarfareAmmoClip SmallTextBold",
              children: `/ ${xr}`
            })]
          }), null !== Zr && (0, Ar.jsxs)("span", {
            className: "CubeWarfareAmmoReloading SmallTextBold",
            children: [Vr("cubeWarfareHud:reloading"), (0, Ar.jsx)("i", {
              className: "CubeWarfareAmmoReloadBar",
              style: {
                "--cubeWarfareReloadMs": `${Zr.ms}ms`
              }
            }, Zr.key)]
          }), (0, Ar.jsx)("span", {
            className: "CubeWarfareAmmoGun",
            children: (0, Ar.jsx)(ur.b, {
              itemName: Wr.name,
              amount: 0,
              gunTransform: "none"
            })
          }), dr && null === Zr && (0, Ar.jsx)(NW.e, {
            noaAction: "ReloadGun",
            className: "CubeWarfareAmmoKey",
            padHidesKey: !0
          })]
        })
      })
    }

    function DW(rr) {
      let {
        store: Wr
      } = rr;
      const or = (0, Cr.h)(Wr, "hud"),
        xr = (0, Cr.h)(Wr, "leaderboard"),
        Vr = (0, Ur.o)();
      ! function(rr) {
        (0, mr.useEffect)((() => {
          const Wr = (0, qr.w)({
              headshot: (Wr, or) => {
                var mr;
                const xr = performance.now(),
                  Vr = rr.get("killfeed").findLast((rr => {
                    let {
                      at: mr,
                      wire: Vr
                    } = rr;
                    return Vr[0] === Wr && Vr[1] === or && xr - mr < 3e3
                  }));
                return null !== (mr = null === Vr || void 0 === Vr ? void 0 : Vr.wire[3]) && void 0 !== mr && mr
              },
              streakLabel: rr => `\xd7${rr}`
            }),
            or = (0, qr.s)(UW);
          return () => {
            Wr(), or()
          }
        }), [rr])
      }(Wr);
      const Zr = or.wire;
      if (!Zr || "match" !== Zr[1] || Vr) return null;
      const dr = !Zr[7];
      return (0, Ar.jsxs)("div", {
        className: "CubeWarfareHud",
        children: [(0, Ar.jsx)(Yr, {
          wire: Zr,
          endsAt: or.endsAt,
          leaderboard: xr
        }), dr && (0, Ar.jsxs)(Ar.Fragment, {
          children: [(0, Ar.jsx)(rW, {
            wire: Zr
          }), (0, Ar.jsx)(pW, {
            store: Wr,
            protectionEndsAt: or.spawnProtectionEndsAt
          }), (0, Ar.jsx)(XW, {}), (0, Ar.jsx)(SW, {
            endsAt: or.spawnProtectionEndsAt
          })]
        })]
      })
    }

    function pW(rr) {
      let {
        store: Wr,
        protectionEndsAt: or
      } = rr;
      const {
        isTouchScreen: mr
      } = (0, Mr.s)(["isTouchScreen"]), xr = (0, Jr.i)("aimingOverlay", "none"), Vr = (0, Ar.jsx)(nW, {
        endsAt: or
      }), Zr = (0, Ar.jsx)(VW, {
        store: Wr
      }), dr = (0, Ar.jsx)(xW, {
        store: Wr
      });
      if (!mr) return (0, Ar.jsxs)(BW.d, {
        place: "OverHotbar",
        children: [Vr, Zr, dr]
      });
      const Rr = "sniper" === xr;
      return (0, Ar.jsxs)(Ar.Fragment, {
        children: [(0, Ar.jsxs)(BW.d, {
          place: "AboveCrosshair",
          hidden: Rr,
          children: [Vr, dr]
        }), (0, Ar.jsx)(BW.d, {
          place: "BelowCrosshair",
          hidden: Rr,
          children: Zr
        })]
      })
    }
    var KW = or(64033),
      LW = or(412),
      lW = or(1733),
      QW = or(64040),
      FW = or(64027);

    function aW(rr) {
      var Wr;
      let {
        store: or,
        variation: mr,
        state: xr
      } = rr;
      const {
        t: Vr
      } = (0, Br.v)(), Zr = (0, Cr.h)(or, "death"), dr = (0, Cr.h)(or, "leaderboard"), Rr = (0, Ur.p)(), gr = (0, FW.g)(Zr, xr.alive), [, Xr, nr, Er, Nr, zr, Kr, Lr, lr] = null !== gr && void 0 !== gr ? gr : [], Qr = "player" === Xr && "" !== nr, Fr = null === (Wr = dr.find((rr => rr[0] === nr))) || void 0 === Wr ? void 0 : Wr[2];
      return (0, Ar.jsxs)("div", {
        className: "ShootingDeathCard MatchDeathCard",
        style: {
          "--team": Qr && Fr ? pr(Fr, mr) : void 0
        },
        children: [(0, Ar.jsx)(QW.c, {
          killerId: Qr && null !== nr && void 0 !== nr ? nr : null,
          eyebrow: Qr && Vr(`${Dr}killedBy`),
          title: Qr ? Rr(null !== Er && void 0 !== Er ? Er : "") : Vr(CW(Xr)),
          detail: Nr && (0, Ar.jsxs)(Ar.Fragment, {
            children: [(0, Ar.jsx)("span", {
              className: "ShootingDeathGun",
              children: (0, Ar.jsx)(ur.b, {
                itemName: Nr,
                amount: 0,
                gunTransform: "none"
              })
            }), (0, Ar.jsx)("span", {
              children: Nr
            }), zr && (0, Ar.jsxs)("span", {
              className: "ShootingDeathHeadshot",
              children: [(0, Ar.jsx)(Sr.e, {
                name: "crosshairs"
              }), " ", Vr(`${Dr}headshot`)]
            })]
          }),
          state: xr
        }), gr && (0, Ar.jsxs)("div", {
          className: "ShootingDeathLife",
          children: [(0, Ar.jsx)(Ur.j, {
            value: String(Kr),
            label: Vr(`${Dr}killsThisLife`)
          }), (0, Ar.jsx)(Ur.j, {
            icon: (0, Ar.jsx)(Sr.e, {
              name: "crosshairs"
            }),
            value: String(Lr),
            label: Vr(`${Dr}streakPoints`)
          }), (0, Ar.jsx)(Ur.j, {
            icon: (0, Ar.jsx)(Sr.e, {
              name: "coins"
            }),
            value: `+${lr}`,
            label: Vr(`${Dr}goldEarned`),
            gold: !0
          })]
        }), (0, Ar.jsxs)("div", {
          className: "ShootingDeathActions",
          children: [(0, Ar.jsx)(lW.e, {
            className: "ShootingDeathLoadout",
            onClick: () => {
              Mr.d.set({
                openEverythingMenuName: LW.o.SHOP
              })
            },
            touchPressOn: "pointerup",
            children: (0, Ar.jsxs)("span", {
              className: "ShootingDeathLoadoutText",
              children: [Vr(`${Dr}changeLoadout`), (0, Ar.jsx)(NW.e, {
                noaAction: "OpenShop",
                padHidesKey: !0
              })]
            })
          }), (0, Ar.jsx)("div", {
            className: "ShootingDeathStatus FullyFancyText",
            children: xr.status
          })]
        })]
      })
    }

    function CW(rr) {
      switch (rr) {
        case "self":
          return `${Dr}diedSelf`;
        case "void":
          return `${Dr}diedVoid`;
        default:
          return "respawnPage:youDied"
      }
    }
    var AW = or(2376);
    const fW = [1, 0, 2],
      wW = [`${Dr}place1`, `${Dr}place2`, `${Dr}place3`],
      OW = [`${Dr}place1Short`, `${Dr}place2Short`, `${Dr}place3Short`],
      kW = {
        streak: `${Dr}reasonTimeUp_streak`,
        diamonds: `${Dr}reasonTimeUp_diamonds`,
        kills: `${Dr}reasonTimeUp_kills`
      },
      hW = {
        streak: null,
        diamonds: `${Dr}reasonTarget_diamonds`,
        kills: `${Dr}reasonTarget_kills`
      };

    function cW(rr) {
      let {
        store: Wr
      } = rr;
      const or = (0, Cr.h)(Wr, "roundEnd"),
        mr = (0, Cr.h)(Wr, "hud").wire,
        xr = (0, AW.j)("localPlayerAlive"),
        Vr = (0, Er.i)(or.lobbyAt),
        Zr = (0, Ur.o)();
      return "roundEnd" !== or.wire[0] || !mr || !xr || Vr <= 0 || Zr ? null : (0, Ar.jsx)(bW, {
        wire: or.wire,
        hud: mr,
        lobbyAt: or.lobbyAt,
        secondsLeft: Vr
      }, or.lobbyAt)
    }
    const bW = (0, mr.memo)((function(rr) {
      let {
        wire: Wr,
        hud: or,
        lobbyAt: xr,
        secondsLeft: Vr
      } = rr;
      const {
        t: Zr
      } = (0, Br.v)(), [dr] = (0, mr.useState)((() => Math.max(0, xr - performance.now()))), Rr = (0, Ur.p)(), [, gr, Xr, Er, , Nr, zr, pr, lr, Qr, , Fr, Cr, fr, wr, Or, kr, hr] = Wr, [, , cr, br, , Gr, tr, er] = or, Ir = "tdm" === cr, vr = rr => rr === tr ? Zr(`${Dr}teamYours`, {
        team: Zr(Lr[rr])
      }) : Zr(Lr[rr]);
      return (0, Ar.jsxs)("div", {
        className: nr()("ShootingResults", "win" === gr ? "Won" : "Lost"),
        style: {
          "--lobbyMs": `${hr}ms`,
          "--lobbyElapsedMs": `${Math.max(0,hr-dr)}ms`
        },
        children: [(0, Ar.jsx)(Ur.h, {
          children: GW(Zr, Wr, Ir, er, Rr)
        }), (0, Ar.jsxs)("div", {
          className: "ShootingResultsScore FullyFancyText",
          children: [Ir && (0, Ar.jsxs)(Ar.Fragment, {
            children: [(0, Ar.jsx)("span", {
              className: "ShootingResultsTeam",
              children: vr("Red")
            }), (0, Ar.jsx)("b", {
              style: Kr("Red", "tdm"),
              children: pr
            }), (0, Ar.jsx)("span", {
              className: "ShootingResultsDash",
              children: "\u2013"
            }), (0, Ar.jsx)("b", {
              style: Kr("Blue", "tdm"),
              children: lr
            }), (0, Ar.jsx)("span", {
              className: "ShootingResultsTeam",
              children: vr("Blue")
            })]
          }), !Ir && ("win" === gr || "" !== Nr) && (0, Ar.jsxs)(Ar.Fragment, {
            children: [(0, Ar.jsx)("span", {
              className: "ShootingResultsTeam",
              children: "win" === gr ? Zr(`${Dr}youWonWith`) : Zr(`${Dr}playerWonWith`, {
                name: Rr(Nr)
              })
            }), (0, Ar.jsx)("b", {
              style: Kr(Er, "ffa"),
              children: Qr
            })]
          })]
        }), (0, Ar.jsx)("div", {
          className: "ShootingResultsWhy SmallTextBold",
          children: tW(Zr, zr, Ir, ar(br), Gr)
        }), Fr.length > 0 && (0, Ar.jsx)("div", {
          className: "ShootingResultsPodium",
          children: fW.filter((rr => rr < Fr.length)).map((rr => (0, Ar.jsx)(eW, {
            entry: Fr[rr],
            place: rr,
            mvp: Fr[rr][0] === Cr,
            tdm: Ir
          }, rr)))
        }), !er && (0, Ar.jsxs)("div", {
          className: "ShootingResultsYou",
          children: [(0, Ar.jsx)(Ur.j, {
            value: String(fr),
            label: Zr(`${Dr}kills`)
          }), (0, Ar.jsx)(Ur.j, {
            value: String(wr),
            label: Zr(`${Dr}deaths`)
          }), (0, Ar.jsx)(Ur.j, {
            icon: (0, Ar.jsx)(Sr.e, {
              name: "crosshairs"
            }),
            value: String(Or),
            label: Zr(`${Dr}bestStreak`)
          }), (0, Ar.jsx)(Ur.j, {
            icon: (0, Ar.jsx)(Sr.e, {
              name: "coins"
            }),
            value: `+${kr}`,
            label: Zr(`${Dr}goldEarned`),
            gold: !0
          })]
        }), (0, Ar.jsxs)("div", {
          className: "ShootingResultsNext SmallTextBold",
          children: [(0, Ar.jsx)("span", {
            children: Zr(`${Dr}backToLobby`, {
              seconds: String(Vr)
            })
          }), (0, Ar.jsx)("span", {
            className: "ShootingResultsBar",
            children: (0, Ar.jsx)("i", {})
          })]
        })]
      })
    }));

    function GW(rr, Wr, or, mr, xr) {
      const [, Vr, Zr, dr, , Rr] = Wr;
      return mr && or ? rr(`${Dr}teamWins`, {
        team: Qr(dr) ? rr(Lr[dr]) : dr
      }) : mr ? "" === Rr ? rr(`${Dr}matchOver`) : rr(`${Dr}playerWins`, {
        name: xr(Rr)
      }) : "win" === Vr ? rr(`${Dr}victory`) : or || 0 === Zr ? rr(`${Dr}defeat`) : Zr <= wW.length ? rr(wW[Zr - 1]) : rr(`${Dr}placeNth`, {
        place: String(Zr)
      })
    }

    function tW(rr, Wr, or, mr, xr) {
      switch (Wr) {
        case "timeUp":
          return rr(kW[mr]);
        case "target": {
          const Wr = hW[mr];
          return Wr && xr > 0 ? rr(Wr, {
            target: String(xr)
          }) : rr(`${Dr}reasonTarget`)
        }
        case "lastTeam":
          return rr(or ? `${Dr}reasonLastTeam` : `${Dr}reasonLastPlayer`)
      }
    }

    function eW(rr) {
      let {
        entry: Wr,
        place: or,
        mvp: mr,
        tdm: xr
      } = rr;
      const {
        t: Vr
      } = (0, Br.v)(), Zr = (0, Ur.p)(), [dr, Rr, gr, Xr, Er] = Wr, Nr = (0, Ur.k)();
      return (0, Ar.jsxs)("div", {
        className: nr()("ShootingPodiumCard", `Place${or+1}`, {
          Mvp: mr,
          Mine: dr === Nr,
          Team: xr
        }),
        style: xr ? Kr(gr, "tdm") : void 0,
        children: [mr && (0, Ar.jsx)("span", {
          className: "ShootingPodiumCrown",
          children: (0, Ar.jsx)(Sr.e, {
            name: "crown"
          })
        }), (0, Ar.jsx)("div", {
          className: "ShootingPodiumHead",
          children: (0, Ar.jsx)(Ur.e, {
            playerId: dr
          })
        }), (0, Ar.jsxs)("div", {
          className: "ShootingPodiumPlace SmallTextBold",
          children: [Vr(OW[or]), mr && ` \xb7 ${Vr(`${Dr}mvp`)}`]
        }), (0, Ar.jsx)("div", {
          className: "ShootingPodiumName SmallTextBold",
          children: Zr(Rr)
        }), (0, Ar.jsx)("div", {
          className: "ShootingPodiumStats SmallTextBold",
          children: Vr(`${Dr}podiumStats`, {
            kills: String(Xr),
            score: String(Er)
          })
        })]
      })
    }

    function IW(rr) {
      var Wr, or;
      let {
        store: xr,
        variation: Vr
      } = rr;
      const dr = "lobby" !== (null !== (Wr = null === (or = (0, Cr.h)(xr, "hud").wire) || void 0 === or ? void 0 : or[1]) && void 0 !== Wr ? Wr : "lobby");
      return (0, KW.d)(dr), (0, mr.useEffect)((() => (0, Zr.O)((rr => (0, Ar.jsx)(aW, {
        store: xr,
        variation: Vr,
        state: rr
      })))), [xr, Vr]), (0, Ar.jsx)(cW, {
        store: xr
      })
    }

    function vW(rr) {
      return (0, Ar.jsxs)(Ar.Fragment, {
        children: [(0, Ar.jsx)(DW, {
          ...rr
        }), (0, Ar.jsx)(IW, {
          ...rr
        }), (0, Ar.jsx)(Ir, {
          ...rr
        })]
      })
    }
    const MW = "CubeWarfareUi",
      JW = "CubeWarfareFfa",
      qW = function(rr, Wr, or, Vr) {
        let {
          localPlayerId: Xr
        } = Vr;
        const nr = new br,
          Sr = "tdm" === or ? "tdm" : "ffa";
        let Er = null,
          Br = null,
          Nr = null;
        return {
          onCreate: rr => {
            document.body.classList.add(MW), document.body.classList.toggle(JW, "ffa" === Sr), Br = new Rr.d(rr, Xr), Nr = (0, gr.e)(rr), Er = (0, Zr.P)((0, mr.createElement)(mr.Fragment, null, (0, mr.createElement)(dr.e, {
              controller: Br
            }), (0, mr.createElement)(vW, {
              store: nr,
              votes: Nr,
              variation: Sr
            })), {
              content: (0, mr.createElement)(Or, {
                store: nr,
                variation: Sr
              })
            })
          },
          onClose: () => {
            var rr, Wr, or;
            document.body.classList.remove(MW, JW), null === (rr = Er) || void 0 === rr || rr(), Er = null, null === (Wr = Br) || void 0 === Wr || Wr.dispose(), Br = null, null === (or = Nr) || void 0 === or || or.dispose(), Nr = null
          },
          onAfterRender: (rr, Wr) => {
            var or;
            null === (or = Br) || void 0 === or || or.frame(Wr.cameraHeading)
          },
          onReceivedMessageFromServer: (rr, Wr) => {
            if (nr.Tn(rr, Wr), rr === xr) {
              var or;
              const rr = nr.get("lobby").wire;
              null === (or = Nr) || void 0 === or || or.onCards("lobby" === rr[0] ? rr[9] : [])
            }
          }
        }
      }
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);