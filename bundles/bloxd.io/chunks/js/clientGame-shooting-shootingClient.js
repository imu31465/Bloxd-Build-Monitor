export const id = 32;
export const ids = [32];
export const modules = {
  7537: (pp, op, gp) => {
    gp.d(op, {
      e: () => bp
    });
    var Zp = gp(1396),
      Tp = gp.n(Zp),
      zp = gp(1875),
      Op = gp(1962),
      Dp = gp(5043),
      ap = gp(848),
      Bp = gp(4986),
      Ip = gp(6288),
      lp = gp(1620);

    function bp(pp) {
      let {
        game: op
      } = pp;
      const gp = (0, ap.is99NightsCrazyGamesBundle)() ? "large" : "small",
        Zp = (0, Bp.f)(op, gp),
        bp = (0, Dp.c)(Zp),
        jp = void 0 !== bp.blurhash;
      return (0, lp.jsxs)("div", {
        className: "SchematicImageContainer",
        children: [bp.isLoading && !jp && (0, lp.jsx)(Op.d, {
          loaderType: "Secondary"
        }), !bp.failed && (null !== bp.src || jp) && (0, lp.jsx)("div", {
          className: Tp()("SchematicImage", Ip.j, {
            SchematicImageFadeIn: bp.fadeIn && !jp
          }),
          style: (0, Ip.f)(bp),
          children: (0, lp.jsx)(Ip.c, {
            image: bp
          })
        }), bp.failed && (0, lp.jsx)("div", {
          className: "SchematicImageError",
          children: (0, lp.jsx)(zp.e, {
            name: "face-dizzy"
          })
        })]
      })
    }
  },
  65919: (pp, op, gp) => {
    gp.r(op), gp.d(op, {
      default: () => to
    });
    var Zp = gp(64);
    const Tp = "shootingLobby",
      zp = {
        Red: "#ee6f6f",
        Blue: "#5899f1"
      };
    var Op = gp(4273),
      Dp = gp(65661),
      ap = gp(65659),
      Bp = gp(65341),
      Ip = gp(1396),
      lp = gp.n(Ip),
      bp = gp(1875),
      jp = gp(41516),
      qp = gp(1521),
      Cp = gp(65349),
      ip = gp(65353),
      Up = gp(441);
    const rp = "shootingOverlays:";

    function dp(pp, op) {
      var gp;
      return "tdm" === op && Rp(pp) ? zp[pp] : null !== (gp = (0, Up.pb)(pp)) && void 0 !== gp ? gp : "#ffffff"
    }

    function Vp(pp, op) {
      return {
        "--team": dp(pp, op)
      }
    }
    const vp = {
        Red: `${rp}teamRed`,
        Blue: `${rp}teamBlue`
      },
      Sp = {
        diamonds: `${rp}mutation_diamonds`,
        explosives: `${rp}mutation_explosives`,
        gungame: `${rp}mutation_gungame`
      };

    function Rp(pp) {
      return Object.hasOwn(zp, pp)
    }
    const Fp = {
      normal: "streak",
      explosives: "streak",
      diamonds: "diamonds",
      gungame: "kills"
    };

    function Ap(pp) {
      return Fp[pp]
    }
    var yp = gp(65362),
      sp = gp(1620);
    const Jp = ["Red", "Blue"],
      Lp = {
        streak: `${rp}scoreIs_streak`,
        diamonds: `${rp}scoreIs_diamonds`,
        kills: `${rp}scoreIs_kills`
      };

    function kp(pp) {
      var op;
      let {
        store: gp,
        variation: Zp
      } = pp;
      const {
        t: Tp
      } = (0, qp.D)(), zp = (0, yp.e)(gp, "leaderboard"), Op = (0, yp.e)(gp, "hud"), [, Dp = "lobby", , ap = "normal", , , Bp = "", , , Ip = null] = null !== (op = Op.wire) && void 0 !== op ? op : [], Up = (0, jp.i)("match" === Dp ? Op.endsAt : 0), dp = (0, ip.j)(), Vp = "tdm" === Zp, Rp = "normal" === ap ? null : Sp[ap], Fp = "Blue" === Bp ? [...Jp].reverse() : Jp, kp = pp => "tdm" !== (null === Ip || void 0 === Ip ? void 0 : Ip[0]) ? 0 : "Red" === pp ? Ip[1] : Ip[2];
      return (0, sp.jsxs)(Cp.j, {
        titleId: "shootingBoardTitle",
        title: Tp(Vp ? `${rp}teamDeathmatch` : `${rp}freeForAll`),
        className: lp()({
          ShootingBoardFfa: !Vp
        }),
        meta: (0, sp.jsxs)(sp.Fragment, {
          children: [Rp && (0, sp.jsx)("span", {
            children: Tp(Rp)
          }), "match" === Dp && (0, sp.jsxs)("span", {
            children: [(0, sp.jsx)(bp.e, {
              name: "stopwatch"
            }), " ", (0, jp.d)(Up)]
          })]
        }),
        footer: (0, sp.jsxs)(sp.Fragment, {
          children: [(0, sp.jsx)("span", {
            children: Tp(Lp[Ap(ap)])
          }), (0, sp.jsx)("span", {
            children: Tp(`${rp}kdLegend`)
          })]
        }),
        children: [Vp && Fp.map((pp => (0, sp.jsx)(Mp, {
          title: Tp(vp[pp]),
          team: {
            id: pp,
            score: kp(pp),
            mine: pp === Bp
          },
          rows: zp.filter((op => op[2] === pp)),
          localId: dp
        }, pp))), !Vp && (0, sp.jsx)(Mp, {
          title: Tp(`${rp}players`),
          team: null,
          rows: zp,
          localId: dp
        })]
      })
    }

    function Mp(pp) {
      let {
        title: op,
        team: gp,
        rows: Zp,
        localId: Tp
      } = pp;
      const {
        t: zp
      } = (0, qp.D)(), Op = (0, ip.n)(), Dp = [{
        key: "name",
        header: (0, sp.jsxs)("span", {
          className: "MatchBoardTeam",
          children: [(0, sp.jsxs)("span", {
            children: [op, (null === gp || void 0 === gp ? void 0 : gp.mine) && (0, sp.jsxs)("span", {
              className: "MatchBoardYou",
              children: [" \xb7 ", zp(`${rp}you`)]
            })]
          }), gp && (0, sp.jsx)("b", {
            children: gp.score
          })]
        })
      }, {
        key: "kills",
        header: (0, sp.jsx)("abbr", {
          title: zp(`${rp}kills`),
          children: zp(`${rp}killsShort`)
        })
      }, {
        key: "deaths",
        header: (0, sp.jsx)("abbr", {
          title: zp(`${rp}deaths`),
          children: zp(`${rp}deathsShort`)
        })
      }, {
        key: "score",
        header: zp(`${rp}score`)
      }];
      return (0, sp.jsx)(Cp.h, {
        columns: Dp,
        teamStyle: gp ? Vp(gp.id, "tdm") : void 0,
        rows: Zp,
        getRowKey: pp => pp[0],
        renderRow: (pp, op) => {
          const [Zp, zp, Dp, ap, Bp, Ip, bp] = pp, jp = op + 1;
          return (0, sp.jsx)(Cp.e, {
            playerId: Zp,
            name: Op(zp),
            mine: Zp === Tp,
            dead: !bp,
            style: gp ? void 0 : Vp(Dp, "ffa"),
            lead: !gp && (0, sp.jsx)("span", {
              className: lp()("ShootingBoardPlace", `Place${jp}`),
              children: jp
            }),
            values: [ap, Bp, Ip]
          })
        }
      })
    }
    var np = gp(65367);

    function Xp(pp) {
      return `shooting:${pp}`
    }
    class mp extends yp.d {
      constructor() {
        super(Xp, {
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
      yl(pp, op) {
        switch (pp) {
          case "shootingHud":
            return this.receiveHud(op), !0;
          case Tp: {
            const pp = op;
            return this.set("lobby", {
              wire: pp,
              startsAt: "lobby" === pp[0] ? (0, np.c)(pp[2], this.get("lobby").startsAt) : 0
            }), !0
          }
          case "shootingRoundEnd": {
            const pp = op;
            return this.set("roundEnd", {
              wire: pp,
              lobbyAt: "roundEnd" === pp[0] ? performance.now() + pp[17] : 0
            }), !0
          }
          case "shootingLeaderboard":
            return this.set("leaderboard", op), !0;
          case "shootingKillfeed":
            return this.set("killfeed", [...this.get("killfeed").slice(-11), this.entry(op)]), !0;
          case "shootingEvent":
            return this.receiveEvent(op), !0;
          default:
            return !1
        }
      }
      receiveHud(pp) {
        var op;
        const gp = this.get("hud"),
          Zp = (null === (op = gp.wire) || void 0 === op ? void 0 : op[1]) === pp[1];
        gp.wire && !Zp && (this.set("kill", null), this.set("tier", null), this.set("death", null)), this.set("hud", {
          wire: pp,
          endsAt: (0, np.c)(pp[4], Zp ? gp.endsAt : 0),
          spawnProtectionEndsAt: 0 === pp[13] ? 0 : (0, np.c)(pp[13], gp.spawnProtectionEndsAt)
        })
      }
      receiveEvent(pp) {
        switch (pp[0]) {
          case "kill":
            this.set("kill", this.entry(pp));
            break;
          case "tier":
            this.set("tier", this.entry(pp));
            break;
          case "death":
            this.set("death", this.entry(pp))
        }
      }
    }
    var Wp = gp(65375),
      cp = gp(65379),
      Gp = gp(65383);

    function wp(pp) {
      var op;
      let {
        store: gp,
        votes: Zp,
        variation: Tp
      } = pp;
      const {
        t: zp
      } = (0, qp.D)(), Op = (0, yp.e)(gp, "lobby");
      if ("lobby" !== Op.wire[0]) return null;
      const Dp = Op.wire;
      return (0, sp.jsx)(Wp.c, {
        status: (0, sp.jsx)(Pp, {
          wire: Dp,
          startsAt: Op.startsAt,
          variation: Tp
        }),
        cards: Dp[9].length > 0 && (0, sp.jsx)(Gp.c, {
          maps: Dp[9],
          myVoteWeight: null !== (op = Dp[10]) && void 0 !== op ? op : 1,
          mapAdd: Dp[11],
          votes: Zp,
          imageDir: "shooting",
          mutationLabel: pp => "normal" === pp ? null : zp(Sp[pp])
        })
      })
    }
    const Pp = (0, Zp.memo)((function(pp) {
      let {
        wire: op,
        startsAt: gp,
        variation: Zp
      } = pp;
      const {
        t: Tp
      } = (0, qp.D)(), [, zp, , Op, Dp, ap, Bp, Ip, lp] = op;
      return (0, sp.jsxs)(cp.i, {
        waiting: "waiting" === zp,
        startsAt: gp,
        children: ["tdm" === Zp && (0, sp.jsxs)(sp.Fragment, {
          children: [(0, sp.jsx)(cp.d, {
            label: Tp(vp.Blue),
            count: Bp,
            cap: Ip,
            mine: "Blue" === lp,
            style: Vp("Blue", "tdm")
          }), (0, sp.jsx)(cp.k, {
            onPad: "" !== lp
          }), (0, sp.jsx)(cp.d, {
            label: Tp(vp.Red),
            count: ap,
            cap: Ip,
            mine: "Red" === lp,
            style: Vp("Red", "tdm")
          })]
        }), "ffa" === Zp && (0, sp.jsx)(cp.g, {
          count: Op,
          max: Dp
        })]
      })
    }));
    var Hp = gp(18),
      Yp = gp(1946),
      xp = gp(41290),
      Qp = gp(38592),
      Ep = gp(2759),
      hp = gp(65385);
    const tp = (0, Zp.memo)((function(pp) {
      let {
        wire: op,
        endsAt: gp,
        leaderboard: Tp
      } = pp;
      const {
        t: zp
      } = (0, qp.D)(), {
        isTouchScreen: Op
      } = (0, Hp.m)(["isTouchScreen"]), [Dp, ap] = (0, Zp.useState)(null), [Bp, Ip] = (0, Zp.useState)(null), {
        top: lp
      } = (0, Qp.I)(Bp, Dp, Op);
      (0, hp.d)(Dp, lp);
      const [, , bp, jp, , Cp, ip, Up, rp, dp, Vp] = op, vp = Cp > 0 ? zp("cubeWarfareHud:firstTo", {
        target: Cp
      }) : zp("cubeWarfareHud:timeLeft");
      return (0, sp.jsxs)("div", {
        ref: ap,
        className: "CubeWarfareScoreBarContainer",
        style: null === lp ? void 0 : {
          top: lp
        },
        children: [(0, sp.jsxs)("div", {
          ref: Ip,
          className: "CubeWarfareScoreBar",
          children: ["tdm" === dp[0] && (0, sp.jsx)(fp, {
            myTeam: ip,
            redScore: dp[1],
            blueScore: dp[2],
            leaderboard: Tp,
            target: "diamonds" === jp ? Cp : 0,
            clock: (0, sp.jsx)(ep, {
              endsAt: gp,
              label: vp
            })
          }), "ffa" === dp[0] && (0, sp.jsx)(Kp, {
            myTeam: ip,
            myScore: rp,
            myRank: dp[1],
            playerCount: dp[2],
            leader: dp[3],
            second: dp[4],
            spectating: Up,
            target: Cp,
            clock: (0, sp.jsx)(ep, {
              endsAt: gp,
              label: vp
            })
          })]
        }), null !== Vp && (0, sp.jsxs)("div", {
          className: "CubeWarfareScoreLine SmallTextBold",
          children: [(0, sp.jsx)("span", {
            children: zp("cubeWarfareHud:gungameKills", {
              kills: Vp[0],
              target: Cp
            })
          }), "" !== Vp[2] && (0, sp.jsxs)(sp.Fragment, {
            children: [(0, sp.jsx)("span", {
              "aria-hidden": !0,
              children: "\xb7"
            }), (0, sp.jsx)("span", {
              children: zp("cubeWarfareHud:nextWeapon")
            }), (0, sp.jsx)("span", {
              className: "CubeWarfareScoreLineItem",
              children: (0, sp.jsx)(Ep.b, {
                itemName: Vp[2],
                amount: 0,
                gunTransform: "none"
              })
            })]
          })]
        }), null === Vp && "diamonds" === jp && (0, sp.jsxs)("div", {
          className: "CubeWarfareScoreLine SmallTextBold",
          children: [(0, sp.jsx)("span", {
            className: "CubeWarfareScoreLineItem",
            children: (0, sp.jsx)(Ep.b, {
              itemName: "Diamond",
              amount: 0
            })
          }), (0, sp.jsx)("span", {
            children: zp("cubeWarfareHud:collectDiamonds")
          })]
        }), null === Vp && "diamonds" !== jp && "tdm" === bp && !Up && (0, sp.jsxs)("div", {
          className: "CubeWarfareScoreLine SmallTextBold",
          children: [(0, sp.jsx)("span", {
            children: zp("cubeWarfareHud:yourScore")
          }), (0, sp.jsx)("b", {
            children: rp
          })]
        })]
      })
    }));

    function ep(pp) {
      let {
        endsAt: op,
        label: gp
      } = pp;
      const Zp = (0, jp.i)(op);
      return (0, sp.jsxs)("div", {
        className: "CubeWarfareClock",
        children: [(0, sp.jsx)("div", {
          className: lp()("CubeWarfareClockTime", {
            Urgent: Zp < 60
          }),
          children: (0, jp.d)(Zp)
        }), (0, sp.jsx)("div", {
          className: "CubeWarfareClockLabel",
          children: gp
        })]
      })
    }

    function fp(pp) {
      const {
        t: op
      } = (0, qp.D)(), gp = op => pp.leaderboard.filter((pp => pp[2] === op)), Zp = {
        team: "Red",
        name: op(vp.Red),
        score: pp.redScore,
        members: gp("Red")
      }, Tp = {
        team: "Blue",
        name: op(vp.Blue),
        score: pp.blueScore,
        members: gp("Blue")
      }, [zp, Op] = "Blue" === pp.myTeam ? [Tp, Zp] : [Zp, Tp], Dp = (gp, Zp) => (0, sp.jsxs)("div", {
        className: lp()("CubeWarfareSide", Zp, `Team-${gp.team}`, {
          Mine: gp.team === pp.myTeam
        }),
        style: Vp(gp.team, "tdm"),
        children: [gp.team === pp.myTeam && (0, sp.jsx)("span", {
          className: "CubeWarfareYouTag",
          children: op("shootingOverlays:you")
        }), (0, sp.jsx)("div", {
          className: "CubeWarfareHeads",
          children: gp.members.map((pp => {
            let [op, , , , , , gp] = pp;
            return (0, sp.jsx)("span", {
              className: lp()("CubeWarfareHead", {
                Dead: !gp
              }),
              children: (0, sp.jsx)(ip.c, {
                playerId: op
              })
            }, op)
          }))
        }), (0, sp.jsxs)("div", {
          className: "CubeWarfareSideText",
          children: [(0, sp.jsx)("div", {
            className: "CubeWarfareSideName",
            children: (0, sp.jsx)("span", {
              className: "CubeWarfareSideLabel",
              children: gp.name
            })
          }), (0, sp.jsx)("div", {
            className: "CubeWarfareSideScore SmallTextBold",
            children: gp.score
          })]
        }), (0, sp.jsx)(Np, {
          score: gp.score,
          target: pp.target
        })]
      });
      return (0, sp.jsxs)(sp.Fragment, {
        children: [Dp(zp, "Left"), pp.clock, Dp(Op, "Right")]
      })
    }

    function Kp(pp) {
      var op;
      const {
        t: gp
      } = (0, qp.D)(), Zp = (0, ip.n)(), Tp = null !== (op = pp.second) && void 0 !== op ? op : pp.spectating || pp.playerCount > 1 ? pp.leader : null;
      return (0, sp.jsxs)(sp.Fragment, {
        children: [!pp.spectating && (0, sp.jsxs)("div", {
          className: lp()("CubeWarfareSide", "Left", "Mine", "Ffa"),
          style: {
            "--team": (0, Up.pb)(pp.myTeam)
          },
          children: [(0, sp.jsx)("span", {
            className: "CubeWarfareYouTag",
            children: gp("shootingOverlays:you")
          }), (0, sp.jsxs)("div", {
            className: "CubeWarfareSideText",
            children: [(0, sp.jsx)("div", {
              className: "CubeWarfareSideName",
              children: (0, sp.jsx)("span", {
                className: "CubeWarfareSideLabel",
                children: gp("cubeWarfareHud:rank", {
                  rank: pp.myRank
                })
              })
            }), (0, sp.jsx)("div", {
              className: "CubeWarfareSideScore SmallTextBold",
              children: pp.myScore
            })]
          }), (0, sp.jsx)(Np, {
            score: pp.myScore,
            target: pp.target
          })]
        }), pp.clock, null !== Tp && (0, sp.jsxs)("div", {
          className: lp()("CubeWarfareSide", "Right", "Ffa"),
          children: [(0, sp.jsxs)("div", {
            className: "CubeWarfareSideText",
            children: [(0, sp.jsxs)("div", {
              className: "CubeWarfareSideName",
              children: [(0, sp.jsx)("span", {
                className: "CubeWarfareSideLabel",
                children: null !== pp.second ? gp("cubeWarfareHud:second") : gp("cubeWarfareHud:leader")
              }), (0, sp.jsx)("span", {
                className: "CubeWarfareSideWho",
                children: Zp(Tp[1])
              })]
            }), (0, sp.jsx)("div", {
              className: "CubeWarfareSideScore SmallTextBold",
              children: Tp[2]
            })]
          }), (0, sp.jsx)(Np, {
            score: Tp[2],
            target: pp.target
          })]
        })]
      })
    }

    function Np(pp) {
      let {
        score: op,
        target: gp
      } = pp;
      return (0, sp.jsx)("div", {
        className: lp()("CubeWarfareStrip", {
          Progress: gp > 0
        }),
        children: gp > 0 && (0, sp.jsx)("i", {
          style: {
            transform: `scaleX(${Math.min(1,op/gp)})`
          }
        })
      })
    }
    var po = gp(41491),
      oo = gp(1607);
    const go = (0, Zp.memo)((function(pp) {
      let {
        wire: op
      } = pp;
      const {
        isTouchScreen: gp
      } = (0, Hp.m)(["isTouchScreen"]);
      return gp ? (0, sp.jsx)("div", {
        className: "CubeWarfarePerkColumnTouch",
        children: (0, sp.jsx)(Zo, {
          wire: op,
          touch: !0
        })
      }) : (0, sp.jsx)(po.f, {
        placement: "bottomLeft",
        children: (0, sp.jsx)(Zo, {
          wire: op
        })
      })
    }));

    function Zo(pp) {
      let {
        wire: op,
        touch: gp = !1
      } = pp;
      const {
        t: Zp
      } = (0, qp.D)(), Tp = op[11], zp = op[12], Op = zp.findIndex((pp => {
        let [, op] = pp;
        return Tp < op
      }));
      return (0, sp.jsxs)("div", {
        className: "CubeWarfarePerkColumn",
        children: [(0, sp.jsxs)("div", {
          className: "CubeWarfarePerkPoints SmallTextBold",
          children: [(0, sp.jsx)(bp.e, {
            name: "crosshairs"
          }), Tp]
        }), zp.map(((pp, op) => {
          let [Dp, ap, Bp, Ip, jp] = pp;
          const qp = Tp >= ap,
            Cp = 0 === op ? 0 : zp[op - 1][1],
            ip = qp ? 1 : op === Op ? Math.max(0, (Tp - Cp) / (ap - Cp)) : 0;
          return (0, sp.jsxs)("div", {
            className: lp()("CubeWarfarePerk", {
              Active: jp,
              Reached: qp,
              Next: op === Op
            }),
            children: [(0, sp.jsxs)(oo.b, {
              level: 3,
              surface: "hud",
              className: "CubeWarfarePerkTile",
              children: [!qp && (0, sp.jsx)("div", {
                className: "CubeWarfarePerkFill",
                style: {
                  transform: `scaleY(${ip})`
                }
              }), (0, sp.jsx)(bp.e, {
                name: Ip || "lock"
              })]
            }), (0, sp.jsxs)("div", {
              className: "CubeWarfarePerkText SmallTextBold",
              children: [(0, sp.jsx)("span", {
                className: "CubeWarfarePerkName",
                children: Bp || Zp("cubeWarfareHud:tier", {
                  tier: Dp
                })
              }), (0, sp.jsxs)("small", {
                children: [qp && Zp(jp ? "cubeWarfareHud:active" : "cubeWarfareHud:noPerk"), !qp && !gp && Zp("cubeWarfareHud:toGo", {
                  count: ap - Tp
                }), !qp && gp && (0, sp.jsxs)(sp.Fragment, {
                  children: [(0, sp.jsx)(bp.e, {
                    name: "crosshairs"
                  }), " ", ap]
                })]
              })]
            })]
          }, Dp)
        }))]
      })
    }
    var To = gp(65402);
    const zo = ["", "", "cubeWarfareHud:doubleKill", "cubeWarfareHud:tripleKill", "cubeWarfareHud:quadKill", "cubeWarfareHud:rampage"];

    function Oo(pp) {
      let {
        store: op
      } = pp;
      const gp = Io((0, yp.e)(op, "kill"), 2500),
        Zp = (0, ip.n)();
      return gp ? (0, sp.jsx)(ao, {
        victimName: Zp(gp.wire[2]),
        headshot: gp.wire[4],
        killsThisLife: gp.wire[5],
        gold: gp.wire[6]
      }, gp.seq) : null
    }

    function Do(pp) {
      let {
        store: op
      } = pp;
      const gp = Io((0, yp.e)(op, "tier"), 3500);
      return gp ? (0, sp.jsx)(Bo, {
        tier: gp.wire[1],
        perk: gp.wire[2],
        icon: gp.wire[3]
      }, gp.seq) : null
    }

    function ao(pp) {
      let {
        victimName: op,
        headshot: gp,
        killsThisLife: Zp,
        gold: Tp
      } = pp;
      const {
        t: zp
      } = (0, qp.D)(), Op = zo[Math.min(Zp, zo.length - 1)];
      return (0, sp.jsxs)("div", {
        className: "CubeWarfareKillPop",
        children: [Op && (0, sp.jsx)("div", {
          className: "CubeWarfareMultiKill SmallTextBold",
          children: zp(Op)
        }), (0, sp.jsxs)(oo.b, {
          level: 3,
          surface: "hud",
          className: "CubeWarfareKillLine SmallTextBold",
          children: [(0, sp.jsx)("span", {
            className: "CubeWarfareKillTag",
            children: zp("cubeWarfareHud:eliminated")
          }), (0, sp.jsx)("span", {
            className: "CubeWarfareKillName",
            children: op
          })]
        }), (0, sp.jsxs)("div", {
          className: "CubeWarfareKillRewards",
          children: [Tp > 0 && (0, sp.jsxs)("span", {
            className: "CubeWarfareReward Gold SmallTextBold",
            children: [`+${Tp}`, (0, sp.jsx)(bp.e, {
              name: "coins",
              className: "CubeWarfareCoin"
            })]
          }), gp && (0, sp.jsxs)("span", {
            className: "CubeWarfareReward Headshot SmallTextBold",
            children: [(0, sp.jsx)(bp.e, {
              name: "crosshairs"
            }), zp("shootingOverlays:headshot")]
          })]
        })]
      })
    }

    function Bo(pp) {
      let {
        tier: op,
        perk: gp,
        icon: Zp
      } = pp;
      const {
        t: Tp
      } = (0, qp.D)();
      return (0, sp.jsxs)(oo.b, {
        level: 3,
        surface: "hud",
        className: "CubeWarfareTierBanner",
        children: [(0, sp.jsx)(oo.b, {
          level: 2,
          className: "CubeWarfareTierIcon",
          children: (0, sp.jsx)(bp.e, {
            name: Zp || "crosshairs"
          })
        }), (0, sp.jsxs)("div", {
          children: [(0, sp.jsx)("div", {
            className: "CubeWarfareTierTitle",
            children: Tp("cubeWarfareHud:tierReached", {
              tier: op
            })
          }), (0, sp.jsx)("div", {
            className: "CubeWarfareTierPerk SmallTextBold",
            children: gp ? Tp("cubeWarfareHud:perkActive", {
              perk: gp
            }) : Tp("cubeWarfareHud:noPerk")
          })]
        })]
      })
    }

    function Io(pp, op) {
      return (0, To.e)(pp ? pp.at + op : 0), pp && performance.now() - pp.at < op ? pp : null
    }
    var bo = gp(4239);

    function jo() {
      var pp, op;
      const gp = null === (pp = (0, bo.h)("currencyAmounts")) || void 0 === pp || null === (op = pp.gold) || void 0 === op ? void 0 : op.amount,
        [Tp, zp] = (0, Zp.useState)(0),
        Op = (0, Zp.useRef)(gp);
      return (0, Zp.useEffect)((() => {
        void 0 !== gp && void 0 !== Op.current && gp > Op.current && zp((pp => pp + 1)), Op.current = gp
      }), [gp]), void 0 === gp ? null : (0, sp.jsx)(po.f, {
        placement: "statBars",
        children: (0, sp.jsxs)(oo.b, {
          level: 3,
          surface: "hud",
          className: lp()("CubeWarfareWallet SmallTextBold", {
            Bump: Tp > 0
          }),
          children: [(0, sp.jsx)(bp.e, {
            name: "coins",
            className: "CubeWarfareCoin"
          }), gp]
        }, Tp)
      })
    }

    function qo(pp) {
      let {
        endsAt: op
      } = pp;
      return 0 === op ? null : (0, sp.jsx)(io, {
        endsAt: op
      }, op)
    }

    function Co(pp) {
      let {
        endsAt: op
      } = pp;
      return (0, To.e)(op), op <= performance.now() ? null : (0, sp.jsx)("div", {
        className: "CubeWarfareProtectionEdge"
      })
    }

    function io(pp) {
      let {
        endsAt: op
      } = pp;
      const {
        t: gp
      } = (0, qp.D)(), [Tp] = (0, Zp.useState)((() => Math.max(0, op - performance.now())));
      return (0, To.e)(op), op <= performance.now() ? null : (0, sp.jsxs)(oo.b, {
        level: 3,
        surface: "hud",
        className: "CubeWarfareProtection",
        children: [(0, sp.jsx)(bp.e, {
          name: "shield-halved",
          className: "CubeWarfareProtectionIcon"
        }), (0, sp.jsxs)("div", {
          className: "CubeWarfareProtectionText SmallTextBold",
          children: [gp("cubeWarfareHud:spawnProtected"), (0, sp.jsx)("small", {
            children: gp("cubeWarfareHud:spawnProtectedHint")
          })]
        }), (0, sp.jsx)("div", {
          className: "CubeWarfareProtectionDrain",
          style: {
            "--cubeWarfareDrainMs": `${Tp}ms`
          }
        })]
      })
    }
    var Uo = gp(65396),
      ro = gp(2561);
    const Vo = pp => {
      var op;
      const gp = null === (op = pp.attributes.customAttributes) || void 0 === op ? void 0 : op.shotsLeft;
      return "number" === typeof gp && pp.clipSize ? (0, sp.jsx)(vo, {
        item: pp,
        shotsLeft: gp,
        clipSize: pp.clipSize
      }) : null
    };

    function vo(pp) {
      let {
        item: op,
        shotsLeft: gp,
        clipSize: Tp
      } = pp;
      const {
        t: zp
      } = (0, qp.D)(), Op = function(pp, op, gp) {
        const [Tp, zp] = (0, Zp.useState)(null), Op = (0, Zp.useRef)(pp), Dp = (0, Zp.useRef)(0);
        return (0, Yp.f)("middleScreenBarInitiate", (pp => {
          let {
            duration: gp
          } = pp;
          gp >= 400 && Op.current < op && zp({
            key: ++Dp.current,
            ms: gp
          })
        })), (0, Yp.f)("middleScreenBarRemove", (() => {
          zp(null)
        })), (0, Zp.useEffect)((() => {
          const op = pp > Op.current;
          Op.current = pp, op && zp(null)
        }), [pp]), (0, Zp.useEffect)((() => {
          zp(null)
        }), [gp]), (0, Zp.useEffect)((() => {
          if (!Tp) return;
          const pp = window.setTimeout((() => {
            zp(null)
          }), Tp.ms);
          return () => {
            window.clearTimeout(pp)
          }
        }), [Tp]), Tp
      }(gp, Tp, op.instance), Dp = gp <= Math.ceil(.25 * Tp);
      return (0, sp.jsx)(po.f, {
        placement: "statBars",
        children: (0, sp.jsxs)(oo.b, {
          level: 3,
          surface: "hud",
          className: lp()("CubeWarfareAmmo", {
            Low: Dp,
            Reloading: null !== Op
          }),
          children: [null === Op && (0, sp.jsxs)(sp.Fragment, {
            children: [(0, sp.jsx)("span", {
              className: "CubeWarfareAmmoMag SmallTextBold",
              children: gp
            }), (0, sp.jsx)("span", {
              className: "CubeWarfareAmmoClip SmallTextBold",
              children: `/ ${Tp}`
            })]
          }), null !== Op && (0, sp.jsxs)("span", {
            className: "CubeWarfareAmmoReloading SmallTextBold",
            children: [zp("cubeWarfareHud:reloading"), (0, sp.jsx)("i", {
              className: "CubeWarfareAmmoReloadBar",
              style: {
                "--cubeWarfareReloadMs": `${Op.ms}ms`
              }
            }, Op.key)]
          }), (0, sp.jsx)("span", {
            className: "CubeWarfareAmmoGun",
            children: (0, sp.jsx)(Ep.b, {
              itemName: op.name,
              amount: 0,
              gunTransform: "none"
            })
          }), Dp && null === Op && (0, sp.jsx)(ro.c, {
            noaAction: "ReloadGun",
            className: "CubeWarfareAmmoKey",
            padHidesKey: !0
          })]
        })
      })
    }

    function So(pp) {
      let {
        store: op
      } = pp;
      const gp = (0, yp.e)(op, "hud"),
        Tp = (0, yp.e)(op, "leaderboard"),
        zp = (0, ip.l)();
      ! function(pp) {
        (0, Zp.useEffect)((() => {
          const op = (0, xp.r)({
              headshot: (op, gp) => {
                var Zp;
                const Tp = performance.now(),
                  zp = pp.get("killfeed").findLast((pp => {
                    let {
                      at: Zp,
                      wire: zp
                    } = pp;
                    return zp[0] === op && zp[1] === gp && Tp - Zp < 3e3
                  }));
                return null !== (Zp = null === zp || void 0 === zp ? void 0 : zp.wire[3]) && void 0 !== Zp && Zp
              },
              streakLabel: pp => `\xd7${pp}`
            }),
            gp = (0, xp.p)(Vo);
          return () => {
            op(), gp()
          }
        }), [pp])
      }(op);
      const Op = gp.wire;
      if (!Op || "match" !== Op[1] || zp) return null;
      const Dp = !Op[7];
      return (0, sp.jsxs)("div", {
        className: "CubeWarfareHud",
        children: [(0, sp.jsx)(tp, {
          wire: Op,
          endsAt: gp.endsAt,
          leaderboard: Tp
        }), Dp && (0, sp.jsxs)(sp.Fragment, {
          children: [(0, sp.jsx)(go, {
            wire: Op
          }), (0, sp.jsx)(Ro, {
            store: op,
            protectionEndsAt: gp.spawnProtectionEndsAt
          }), (0, sp.jsx)(jo, {}), (0, sp.jsx)(Co, {
            endsAt: gp.spawnProtectionEndsAt
          })]
        })]
      })
    }

    function Ro(pp) {
      let {
        store: op,
        protectionEndsAt: gp
      } = pp;
      const {
        isTouchScreen: Zp
      } = (0, Hp.m)(["isTouchScreen"]), Tp = (0, Yp.h)("aimingOverlay", "none"), zp = (0, sp.jsx)(qo, {
        endsAt: gp
      }), Op = (0, sp.jsx)(Do, {
        store: op
      }), Dp = (0, sp.jsx)(Oo, {
        store: op
      });
      if (!Zp) return (0, sp.jsxs)(Uo.d, {
        place: "OverHotbar",
        children: [zp, Op, Dp]
      });
      const ap = "sniper" === Tp;
      return (0, sp.jsxs)(sp.Fragment, {
        children: [(0, sp.jsxs)(Uo.d, {
          place: "AboveCrosshair",
          hidden: ap,
          children: [zp, Dp]
        }), (0, sp.jsx)(Uo.d, {
          place: "BelowCrosshair",
          hidden: ap,
          children: Op
        })]
      })
    }
    var Fo = gp(65417),
      Ao = gp(432),
      yo = gp(1401),
      so = gp(1954),
      Jo = gp(65422),
      Lo = gp(65410);

    function ko(pp) {
      var op;
      let {
        store: gp,
        variation: Zp,
        state: Tp
      } = pp;
      const {
        t: zp
      } = (0, qp.D)(), Op = (0, yp.e)(gp, "death"), Dp = (0, yp.e)(gp, "leaderboard"), ap = (0, ip.n)(), Bp = (0, Lo.d)(Op, Tp.alive), [, Ip, lp, jp, Cp, Up, Vp, vp, Sp] = null !== Bp && void 0 !== Bp ? Bp : [], Rp = "player" === Ip && "" !== lp, Fp = null === (op = Dp.find((pp => pp[0] === lp))) || void 0 === op ? void 0 : op[2];
      return (0, sp.jsxs)("div", {
        className: "ShootingDeathCard MatchDeathCard",
        style: {
          "--team": Rp && Fp ? dp(Fp, Zp) : void 0
        },
        children: [(0, sp.jsx)(Jo.c, {
          killerId: Rp && null !== lp && void 0 !== lp ? lp : null,
          eyebrow: Rp && zp(`${rp}killedBy`),
          title: Rp ? ap(null !== jp && void 0 !== jp ? jp : "") : zp(Mo(Ip)),
          detail: Cp && (0, sp.jsxs)(sp.Fragment, {
            children: [(0, sp.jsx)("span", {
              className: "ShootingDeathGun",
              children: (0, sp.jsx)(Ep.b, {
                itemName: Cp,
                amount: 0,
                gunTransform: "none"
              })
            }), (0, sp.jsx)("span", {
              children: Cp
            }), Up && (0, sp.jsxs)("span", {
              className: "ShootingDeathHeadshot",
              children: [(0, sp.jsx)(bp.e, {
                name: "crosshairs"
              }), " ", zp(`${rp}headshot`)]
            })]
          }),
          state: Tp
        }), Bp && (0, sp.jsxs)("div", {
          className: "ShootingDeathLife",
          children: [(0, sp.jsx)(ip.g, {
            surface: "card",
            value: String(Vp),
            label: zp(`${rp}killsThisLife`)
          }), (0, sp.jsx)(ip.g, {
            surface: "card",
            icon: (0, sp.jsx)(bp.e, {
              name: "crosshairs"
            }),
            value: String(vp),
            label: zp(`${rp}streakPoints`)
          }), (0, sp.jsx)(ip.g, {
            surface: "card",
            icon: (0, sp.jsx)(bp.e, {
              name: "coins"
            }),
            value: `+${Sp}`,
            label: zp(`${rp}goldEarned`),
            gold: !0
          })]
        }), (0, sp.jsxs)("div", {
          className: "ShootingDeathActions",
          children: [(0, sp.jsx)(so.d, {
            className: "ShootingDeathLoadout",
            onClick: () => {
              yo.b.openPage(Ao.t.SHOP)
            },
            touchPressOn: "pointerup",
            children: (0, sp.jsxs)("span", {
              className: "ShootingDeathLoadoutText",
              children: [zp(`${rp}changeLoadout`), (0, sp.jsx)(ro.c, {
                noaAction: "OpenShop",
                padHidesKey: !0
              })]
            })
          }), (0, sp.jsx)("div", {
            className: "ShootingDeathStatus FullyFancyText",
            children: Tp.status
          })]
        })]
      })
    }

    function Mo(pp) {
      switch (pp) {
        case "self":
          return `${rp}diedSelf`;
        case "void":
          return `${rp}diedVoid`;
        default:
          return "respawnPage:youDied"
      }
    }
    var no = gp(2670);
    const Xo = [1, 0, 2],
      mo = [`${rp}place1`, `${rp}place2`, `${rp}place3`],
      Wo = [`${rp}place1Short`, `${rp}place2Short`, `${rp}place3Short`],
      co = {
        streak: `${rp}reasonTimeUp_streak`,
        diamonds: `${rp}reasonTimeUp_diamonds`,
        kills: `${rp}reasonTimeUp_kills`
      },
      Go = {
        streak: null,
        diamonds: `${rp}reasonTarget_diamonds`,
        kills: `${rp}reasonTarget_kills`
      };

    function wo(pp) {
      let {
        store: op
      } = pp;
      const gp = (0, yp.e)(op, "roundEnd"),
        Zp = (0, yp.e)(op, "hud").wire,
        Tp = (0, no.i)("localPlayerAlive"),
        zp = (0, jp.i)(gp.lobbyAt),
        Op = (0, ip.l)();
      return "roundEnd" !== gp.wire[0] || !Zp || !Tp || zp <= 0 || Op ? null : (0, sp.jsx)(Po, {
        wire: gp.wire,
        hud: Zp,
        lobbyAt: gp.lobbyAt,
        secondsLeft: zp
      }, gp.lobbyAt)
    }
    const Po = (0, Zp.memo)((function(pp) {
      let {
        wire: op,
        hud: gp,
        lobbyAt: Tp,
        secondsLeft: zp
      } = pp;
      const {
        t: Op
      } = (0, qp.D)(), [Dp] = (0, Zp.useState)((() => Math.max(0, Tp - performance.now()))), ap = (0, ip.n)(), [, Bp, Ip, jp, , Cp, Up, dp, Sp, Rp, , Fp, yp, Jp, Lp, kp, Mp, np] = op, [, , Xp, mp, , Wp, cp, Gp] = gp, wp = "tdm" === Xp, Pp = pp => pp === cp ? Op(`${rp}teamYours`, {
        team: Op(vp[pp])
      }) : Op(vp[pp]);
      return (0, sp.jsxs)("div", {
        className: lp()("ShootingResults", "win" === Bp ? "Won" : "Lost"),
        style: {
          "--lobbyMs": `${np}ms`,
          "--lobbyElapsedMs": `${Math.max(0,np-Dp)}ms`
        },
        children: [(0, sp.jsx)(ip.e, {
          children: Ho(Op, op, wp, Gp, ap)
        }), (0, sp.jsxs)("div", {
          className: "ShootingResultsScore FullyFancyText",
          children: [wp && (0, sp.jsxs)(sp.Fragment, {
            children: [(0, sp.jsx)("span", {
              className: "ShootingResultsTeam",
              children: Pp("Red")
            }), (0, sp.jsx)("b", {
              style: Vp("Red", "tdm"),
              children: dp
            }), (0, sp.jsx)("span", {
              className: "ShootingResultsDash",
              children: "\u2013"
            }), (0, sp.jsx)("b", {
              style: Vp("Blue", "tdm"),
              children: Sp
            }), (0, sp.jsx)("span", {
              className: "ShootingResultsTeam",
              children: Pp("Blue")
            })]
          }), !wp && ("win" === Bp || "" !== Cp) && (0, sp.jsxs)(sp.Fragment, {
            children: [(0, sp.jsx)("span", {
              className: "ShootingResultsTeam",
              children: "win" === Bp ? Op(`${rp}youWonWith`) : Op(`${rp}playerWonWith`, {
                name: ap(Cp)
              })
            }), (0, sp.jsx)("b", {
              style: Vp(jp, "ffa"),
              children: Rp
            })]
          })]
        }), (0, sp.jsx)("div", {
          className: "ShootingResultsWhy SmallTextBold",
          children: uo(Op, Up, wp, Ap(mp), Wp)
        }), Fp.length > 0 && (0, sp.jsx)("div", {
          className: "ShootingResultsPodium",
          children: Xo.filter((pp => pp < Fp.length)).map((pp => (0, sp.jsx)(Yo, {
            entry: Fp[pp],
            place: pp,
            mvp: Fp[pp][0] === yp,
            tdm: wp
          }, pp)))
        }), !Gp && (0, sp.jsxs)("div", {
          className: "ShootingResultsYou",
          children: [(0, sp.jsx)(ip.g, {
            surface: "hud",
            value: String(Jp),
            label: Op(`${rp}kills`)
          }), (0, sp.jsx)(ip.g, {
            surface: "hud",
            value: String(Lp),
            label: Op(`${rp}deaths`)
          }), (0, sp.jsx)(ip.g, {
            surface: "hud",
            icon: (0, sp.jsx)(bp.e, {
              name: "crosshairs"
            }),
            value: String(kp),
            label: Op(`${rp}bestStreak`)
          }), (0, sp.jsx)(ip.g, {
            surface: "hud",
            icon: (0, sp.jsx)(bp.e, {
              name: "coins"
            }),
            value: `+${Mp}`,
            label: Op(`${rp}goldEarned`),
            gold: !0
          })]
        }), (0, sp.jsxs)("div", {
          className: "ShootingResultsNext SmallTextBold",
          children: [(0, sp.jsx)("span", {
            children: Op(`${rp}backToLobby`, {
              seconds: String(zp)
            })
          }), (0, sp.jsx)("span", {
            className: "ShootingResultsBar",
            children: (0, sp.jsx)("i", {})
          })]
        })]
      })
    }));

    function Ho(pp, op, gp, Zp, Tp) {
      const [, zp, Op, Dp, , ap] = op;
      return Zp && gp ? pp(`${rp}teamWins`, {
        team: Rp(Dp) ? pp(vp[Dp]) : Dp
      }) : Zp ? "" === ap ? pp(`${rp}matchOver`) : pp(`${rp}playerWins`, {
        name: Tp(ap)
      }) : "win" === zp ? pp(`${rp}victory`) : gp || 0 === Op ? pp(`${rp}defeat`) : Op <= mo.length ? pp(mo[Op - 1]) : pp(`${rp}placeNth`, {
        place: String(Op)
      })
    }

    function uo(pp, op, gp, Zp, Tp) {
      switch (op) {
        case "timeUp":
          return pp(co[Zp]);
        case "target": {
          const op = Go[Zp];
          return op && Tp > 0 ? pp(op, {
            target: String(Tp)
          }) : pp(`${rp}reasonTarget`)
        }
        case "lastTeam":
          return pp(gp ? `${rp}reasonLastTeam` : `${rp}reasonLastPlayer`)
      }
    }

    function Yo(pp) {
      let {
        entry: op,
        place: gp,
        mvp: Zp,
        tdm: Tp
      } = pp;
      const {
        t: zp
      } = (0, qp.D)(), Op = (0, ip.n)(), [Dp, ap, Bp, Ip, jp] = op, Cp = (0, ip.j)();
      return (0, sp.jsxs)(oo.b, {
        level: 3,
        surface: "page",
        className: lp()("ShootingPodiumCard", `Place${gp+1}`, {
          Mvp: Zp,
          Mine: Dp === Cp,
          Team: Tp
        }),
        style: Tp ? Vp(Bp, "tdm") : void 0,
        children: [Zp && (0, sp.jsx)("span", {
          className: "ShootingPodiumCrown",
          children: (0, sp.jsx)(bp.e, {
            name: "crown"
          })
        }), (0, sp.jsx)("div", {
          className: "ShootingPodiumHead",
          children: (0, sp.jsx)(ip.c, {
            playerId: Dp
          })
        }), (0, sp.jsxs)("div", {
          className: "ShootingPodiumPlace SmallTextBold",
          children: [zp(Wo[gp]), Zp && ` \xb7 ${zp(`${rp}mvp`)}`]
        }), (0, sp.jsx)("div", {
          className: "ShootingPodiumName SmallTextBold",
          children: Op(ap)
        }), (0, sp.jsx)("div", {
          className: "ShootingPodiumStats SmallTextBold",
          children: zp(`${rp}podiumStats`, {
            kills: String(Ip),
            score: String(jp)
          })
        })]
      })
    }

    function xo(pp) {
      var op, gp;
      let {
        store: Tp,
        variation: zp
      } = pp;
      const Dp = "lobby" !== (null !== (op = null === (gp = (0, yp.e)(Tp, "hud").wire) || void 0 === gp ? void 0 : gp[1]) && void 0 !== op ? op : "lobby");
      return (0, Fo.e)(Dp), (0, Zp.useEffect)((() => (0, Op.O)((pp => (0, sp.jsx)(ko, {
        store: Tp,
        variation: zp,
        state: pp
      })))), [Tp, zp]), (0, sp.jsx)(wo, {
        store: Tp
      })
    }

    function Qo(pp) {
      return (0, sp.jsxs)(sp.Fragment, {
        children: [(0, sp.jsx)(So, {
          ...pp
        }), (0, sp.jsx)(xo, {
          ...pp
        }), (0, sp.jsx)(wp, {
          ...pp
        })]
      })
    }
    const Eo = "CubeWarfareUi",
      ho = "CubeWarfareFfa",
      to = function(pp, op, gp, zp) {
        let {
          localPlayerId: Ip
        } = zp;
        const lp = new mp,
          bp = "tdm" === gp ? "tdm" : "ffa";
        let jp = null,
          qp = null,
          Cp = null;
        return {
          onCreate: pp => {
            document.body.classList.add(Eo), document.body.classList.toggle(ho, "ffa" === bp), qp = new ap.c(pp, Ip), Cp = (0, Bp.d)(pp), jp = (0, Op.Q)((0, Zp.createElement)(Zp.Fragment, null, (0, Zp.createElement)(Dp.c, {
              controller: qp
            }), (0, Zp.createElement)(Qo, {
              store: lp,
              votes: Cp,
              variation: bp
            })), {
              content: (0, Zp.createElement)(kp, {
                store: lp,
                variation: bp
              })
            })
          },
          onClose: () => {
            var pp, op, gp;
            document.body.classList.remove(Eo, ho), null === (pp = jp) || void 0 === pp || pp(), jp = null, null === (op = qp) || void 0 === op || op.dispose(), qp = null, null === (gp = Cp) || void 0 === gp || gp.dispose(), Cp = null
          },
          onAfterRender: (pp, op) => {
            var gp;
            null === (gp = qp) || void 0 === gp || gp.frame(op.cameraHeading)
          },
          onReceivedMessageFromServer: (pp, op) => {
            if (lp.yl(pp, op), pp === Tp) {
              var gp;
              const pp = lp.get("lobby").wire;
              null === (gp = Cp) || void 0 === gp || gp.onCards("lobby" === pp[0] ? pp[9] : [])
            }
          }
        }
      }
  }
};
Object.freeze(modules);
for (const pp in modules) Object.freeze(modules[pp]);