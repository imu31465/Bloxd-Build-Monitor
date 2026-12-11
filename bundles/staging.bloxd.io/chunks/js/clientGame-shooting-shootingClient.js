export const id = 32;
export const ids = [32];
export const modules = {
  64737: (xx, Ex, Hx) => {
    Hx.r(Ex), Hx.d(Ex, {
      default: () => mE
    });
    var Kx = Hx(76);
    const rx = "shootingLobby",
      vx = {
        Red: "#ee6f6f",
        Blue: "#5899f1"
      };
    var Bx = Hx(4058),
      ox = Hx(64497),
      fx = Hx(64495),
      cx = Hx(64180),
      Tx = Hx(1311),
      px = Hx.n(Tx),
      hx = Hx(1700),
      Px = Hx(40722),
      Zx = Hx(1391),
      jx = Hx(64195),
      Yx = Hx(64200),
      Sx = Hx(468);
    const dx = "shootingOverlays:";

    function Gx(xx, Ex) {
      var Hx;
      return "tdm" === Ex && tx(xx) ? vx[xx] : null !== (Hx = (0, Sx.ob)(xx)) && void 0 !== Hx ? Hx : "#ffffff"
    }

    function ux(xx, Ex) {
      return {
        "--team": Gx(xx, Ex)
      }
    }
    const ax = {
        Red: `${dx}teamRed`,
        Blue: `${dx}teamBlue`
      },
      Rx = {
        diamonds: `${dx}mutation_diamonds`,
        explosives: `${dx}mutation_explosives`,
        gungame: `${dx}mutation_gungame`
      };

    function tx(xx) {
      return Object.hasOwn(vx, xx)
    }
    const Ax = {
      normal: "streak",
      explosives: "streak",
      diamonds: "diamonds",
      gungame: "kills"
    };

    function bx(xx) {
      return Ax[xx]
    }
    var Qx = Hx(64202),
      nx = Hx(1482);
    const wx = ["Red", "Blue"],
      Dx = {
        streak: `${dx}scoreIs_streak`,
        diamonds: `${dx}scoreIs_diamonds`,
        kills: `${dx}scoreIs_kills`
      };

    function Fx(xx) {
      var Ex;
      let {
        store: Hx,
        variation: Kx
      } = xx;
      const {
        t: rx
      } = (0, Zx.J)(), vx = (0, Qx.g)(Hx, "leaderboard"), Bx = (0, Qx.g)(Hx, "hud"), [, ox = "lobby", , fx = "normal", , , cx = "", , , Tx = null] = null !== (Ex = Bx.wire) && void 0 !== Ex ? Ex : [], Sx = (0, Px.i)("match" === ox ? Bx.endsAt : 0), Gx = (0, Yx.i)(), ux = "tdm" === Kx, tx = "normal" === fx ? null : Rx[fx], Ax = "Blue" === cx ? [...wx].reverse() : wx, Fx = xx => "tdm" !== (null === Tx || void 0 === Tx ? void 0 : Tx[0]) ? 0 : "Red" === xx ? Tx[1] : Tx[2];
      return (0, nx.jsxs)(jx.j, {
        titleId: "shootingBoardTitle",
        title: rx(ux ? `${dx}teamDeathmatch` : `${dx}freeForAll`),
        className: px()({
          ShootingBoardFfa: !ux
        }),
        meta: (0, nx.jsxs)(nx.Fragment, {
          children: [tx && (0, nx.jsx)("span", {
            children: rx(tx)
          }), "match" === ox && (0, nx.jsxs)("span", {
            children: [(0, nx.jsx)(hx.c, {
              name: "stopwatch"
            }), " ", (0, Px.d)(Sx)]
          })]
        }),
        footer: (0, nx.jsxs)(nx.Fragment, {
          children: [(0, nx.jsx)("span", {
            children: rx(Dx[bx(fx)])
          }), (0, nx.jsx)("span", {
            children: rx(`${dx}kdLegend`)
          })]
        }),
        children: [ux && Ax.map((xx => (0, nx.jsx)(Xx, {
          title: rx(ax[xx]),
          team: {
            id: xx,
            score: Fx(xx),
            mine: xx === cx
          },
          rows: vx.filter((Ex => Ex[2] === xx)),
          localId: Gx
        }, xx))), !ux && (0, nx.jsx)(Xx, {
          title: rx(`${dx}players`),
          team: null,
          rows: vx,
          localId: Gx
        })]
      })
    }

    function Xx(xx) {
      let {
        title: Ex,
        team: Hx,
        rows: Kx,
        localId: rx
      } = xx;
      const {
        t: vx
      } = (0, Zx.J)(), Bx = (0, Yx.l)(), ox = [{
        key: "name",
        header: (0, nx.jsxs)("span", {
          className: "MatchBoardTeam",
          children: [(0, nx.jsxs)("span", {
            children: [Ex, (null === Hx || void 0 === Hx ? void 0 : Hx.mine) && (0, nx.jsxs)("span", {
              className: "MatchBoardYou",
              children: [" \xb7 ", vx(`${dx}you`)]
            })]
          }), Hx && (0, nx.jsx)("b", {
            children: Hx.score
          })]
        })
      }, {
        key: "kills",
        header: (0, nx.jsx)("abbr", {
          title: vx(`${dx}kills`),
          children: vx(`${dx}killsShort`)
        })
      }, {
        key: "deaths",
        header: (0, nx.jsx)("abbr", {
          title: vx(`${dx}deaths`),
          children: vx(`${dx}deathsShort`)
        })
      }, {
        key: "score",
        header: vx(`${dx}score`)
      }];
      return (0, nx.jsx)(jx.f, {
        columns: ox,
        teamStyle: Hx ? ux(Hx.id, "tdm") : void 0,
        rows: Kx,
        getRowKey: xx => xx[0],
        renderRow: (xx, Ex) => {
          const [Kx, vx, ox, fx, cx, Tx, hx] = xx, Px = Ex + 1;
          return (0, nx.jsx)(jx.e, {
            playerId: Kx,
            name: Bx(vx),
            mine: Kx === rx,
            dead: !hx,
            style: Hx ? void 0 : ux(ox, "ffa"),
            lead: !Hx && (0, nx.jsx)("span", {
              className: px()("ShootingBoardPlace", `Place${Px}`),
              children: Px
            }),
            values: [fx, cx, Tx]
          })
        }
      })
    }
    var qx = Hx(64211);

    function gx(xx) {
      return `shooting:${xx}`
    }
    class Vx extends Qx.c {
      constructor() {
        super(gx, {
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
      Lp(xx, Ex) {
        switch (xx) {
          case "shootingHud":
            return this.receiveHud(Ex), !0;
          case rx: {
            const xx = Ex;
            return this.set("lobby", {
              wire: xx,
              startsAt: "lobby" === xx[0] ? (0, qx.b)(xx[2], this.get("lobby").startsAt) : 0
            }), !0
          }
          case "shootingRoundEnd": {
            const xx = Ex;
            return this.set("roundEnd", {
              wire: xx,
              lobbyAt: "roundEnd" === xx[0] ? performance.now() + xx[17] : 0
            }), !0
          }
          case "shootingLeaderboard":
            return this.set("leaderboard", Ex), !0;
          case "shootingKillfeed":
            return this.set("killfeed", [...this.get("killfeed").slice(-11), this.entry(Ex)]), !0;
          case "shootingEvent":
            return this.receiveEvent(Ex), !0;
          default:
            return !1
        }
      }
      receiveHud(xx) {
        var Ex;
        const Hx = this.get("hud"),
          Kx = (null === (Ex = Hx.wire) || void 0 === Ex ? void 0 : Ex[1]) === xx[1];
        Hx.wire && !Kx && (this.set("kill", null), this.set("tier", null), this.set("death", null)), this.set("hud", {
          wire: xx,
          endsAt: (0, qx.b)(xx[4], Kx ? Hx.endsAt : 0),
          spawnProtectionEndsAt: 0 === xx[13] ? 0 : (0, qx.b)(xx[13], Hx.spawnProtectionEndsAt)
        })
      }
      receiveEvent(xx) {
        switch (xx[0]) {
          case "kill":
            this.set("kill", this.entry(xx));
            break;
          case "tier":
            this.set("tier", this.entry(xx));
            break;
          case "death":
            this.set("death", this.entry(xx))
        }
      }
    }
    var Ix = Hx(64214),
      lx = Hx(64216),
      yx = Hx(64218);

    function Ux(xx) {
      var Ex;
      let {
        store: Hx,
        votes: Kx,
        variation: rx
      } = xx;
      const {
        t: vx
      } = (0, Zx.J)(), Bx = (0, Qx.g)(Hx, "lobby");
      if ("lobby" !== Bx.wire[0]) return null;
      const ox = Bx.wire;
      return (0, nx.jsx)(Ix.c, {
        status: (0, nx.jsx)(kx, {
          wire: ox,
          startsAt: Bx.startsAt,
          variation: rx
        }),
        cards: ox[9].length > 0 && (0, nx.jsx)(yx.e, {
          maps: ox[9],
          myVoteWeight: null !== (Ex = ox[10]) && void 0 !== Ex ? Ex : 1,
          mapAdd: ox[11],
          votes: Kx,
          imageDir: "shooting",
          mutationLabel: xx => "normal" === xx ? null : vx(Rx[xx])
        })
      })
    }
    const kx = (0, Kx.memo)((function(xx) {
      let {
        wire: Ex,
        startsAt: Hx,
        variation: Kx
      } = xx;
      const {
        t: rx
      } = (0, Zx.J)(), [, vx, , Bx, ox, fx, cx, Tx, px] = Ex;
      return (0, nx.jsxs)(lx.l, {
        waiting: "waiting" === vx,
        startsAt: Hx,
        children: ["tdm" === Kx && (0, nx.jsxs)(nx.Fragment, {
          children: [(0, nx.jsx)(lx.d, {
            label: rx(ax.Blue),
            count: cx,
            cap: Tx,
            mine: "Blue" === px,
            style: ux("Blue", "tdm")
          }), (0, nx.jsx)(lx.p, {
            onPad: "" !== px
          }), (0, nx.jsx)(lx.d, {
            label: rx(ax.Red),
            count: fx,
            cap: Tx,
            mine: "Red" === px,
            style: ux("Red", "tdm")
          })]
        }), "ffa" === Kx && (0, nx.jsx)(lx.h, {
          count: Bx,
          max: ox
        })]
      })
    }));
    var Mx = Hx(25),
      Jx = Hx(1766),
      ex = Hx(40505),
      mx = Hx(37679),
      Lx = Hx(2557),
      Ox = Hx(64224);
    const Wx = (0, Kx.memo)((function(xx) {
      let {
        wire: Ex,
        endsAt: Hx,
        leaderboard: rx
      } = xx;
      const {
        t: vx
      } = (0, Zx.J)(), {
        isTouchScreen: Bx
      } = (0, Mx.j)(["isTouchScreen"]), [ox, fx] = (0, Kx.useState)(null), [cx, Tx] = (0, Kx.useState)(null), {
        top: px
      } = (0, mx.B)(cx, ox, Bx);
      (0, Ox.b)(ox, px);
      const [, , hx, Px, , jx, Yx, Sx, dx, Gx, ux] = Ex, ax = jx > 0 ? vx("cubeWarfareHud:firstTo", {
        target: jx
      }) : vx("cubeWarfareHud:timeLeft");
      return (0, nx.jsxs)("div", {
        ref: fx,
        className: "CubeWarfareScoreBarContainer",
        style: null === px ? void 0 : {
          top: px
        },
        children: [(0, nx.jsxs)("div", {
          ref: Tx,
          className: "CubeWarfareScoreBar",
          children: ["tdm" === Gx[0] && (0, nx.jsx)(zx, {
            myTeam: Yx,
            redScore: Gx[1],
            blueScore: Gx[2],
            leaderboard: rx,
            target: "diamonds" === Px ? jx : 0,
            clock: (0, nx.jsx)(ix, {
              endsAt: Hx,
              label: ax
            })
          }), "ffa" === Gx[0] && (0, nx.jsx)(Nx, {
            myTeam: Yx,
            myScore: dx,
            myRank: Gx[1],
            playerCount: Gx[2],
            leader: Gx[3],
            second: Gx[4],
            spectating: Sx,
            target: jx,
            clock: (0, nx.jsx)(ix, {
              endsAt: Hx,
              label: ax
            })
          })]
        }), null !== ux && (0, nx.jsxs)("div", {
          className: "CubeWarfareScoreLine SmallTextBold",
          children: [(0, nx.jsx)("span", {
            children: vx("cubeWarfareHud:gungameKills", {
              kills: ux[0],
              target: jx
            })
          }), "" !== ux[2] && (0, nx.jsxs)(nx.Fragment, {
            children: [(0, nx.jsx)("span", {
              "aria-hidden": !0,
              children: "\xb7"
            }), (0, nx.jsx)("span", {
              children: vx("cubeWarfareHud:nextWeapon")
            }), (0, nx.jsx)("span", {
              className: "CubeWarfareScoreLineItem",
              children: (0, nx.jsx)(Lx.e, {
                itemName: ux[2],
                amount: 0,
                gunTransform: "none"
              })
            })]
          })]
        }), null === ux && "diamonds" === Px && (0, nx.jsxs)("div", {
          className: "CubeWarfareScoreLine SmallTextBold",
          children: [(0, nx.jsx)("span", {
            className: "CubeWarfareScoreLineItem",
            children: (0, nx.jsx)(Lx.e, {
              itemName: "Diamond",
              amount: 0
            })
          }), (0, nx.jsx)("span", {
            children: vx("cubeWarfareHud:collectDiamonds")
          })]
        }), null === ux && "diamonds" !== Px && "tdm" === hx && !Sx && (0, nx.jsxs)("div", {
          className: "CubeWarfareScoreLine SmallTextBold",
          children: [(0, nx.jsx)("span", {
            children: vx("cubeWarfareHud:yourScore")
          }), (0, nx.jsx)("b", {
            children: dx
          })]
        })]
      })
    }));

    function ix(xx) {
      let {
        endsAt: Ex,
        label: Hx
      } = xx;
      const Kx = (0, Px.i)(Ex);
      return (0, nx.jsxs)("div", {
        className: "CubeWarfareClock",
        children: [(0, nx.jsx)("div", {
          className: px()("CubeWarfareClockTime", {
            Urgent: Kx < 60
          }),
          children: (0, Px.d)(Kx)
        }), (0, nx.jsx)("div", {
          className: "CubeWarfareClockLabel",
          children: Hx
        })]
      })
    }

    function zx(xx) {
      const {
        t: Ex
      } = (0, Zx.J)(), Hx = Ex => xx.leaderboard.filter((xx => xx[2] === Ex)), Kx = {
        team: "Red",
        name: Ex(ax.Red),
        score: xx.redScore,
        members: Hx("Red")
      }, rx = {
        team: "Blue",
        name: Ex(ax.Blue),
        score: xx.blueScore,
        members: Hx("Blue")
      }, [vx, Bx] = "Blue" === xx.myTeam ? [rx, Kx] : [Kx, rx], ox = (Hx, Kx) => (0, nx.jsxs)("div", {
        className: px()("CubeWarfareSide", Kx, `Team-${Hx.team}`, {
          Mine: Hx.team === xx.myTeam
        }),
        style: ux(Hx.team, "tdm"),
        children: [Hx.team === xx.myTeam && (0, nx.jsx)("span", {
          className: "CubeWarfareYouTag",
          children: Ex("shootingOverlays:you")
        }), (0, nx.jsx)("div", {
          className: "CubeWarfareHeads",
          children: Hx.members.map((xx => {
            let [Ex, , , , , , Hx] = xx;
            return (0, nx.jsx)("span", {
              className: px()("CubeWarfareHead", {
                Dead: !Hx
              }),
              children: (0, nx.jsx)(Yx.c, {
                playerId: Ex
              })
            }, Ex)
          }))
        }), (0, nx.jsxs)("div", {
          className: "CubeWarfareSideText",
          children: [(0, nx.jsx)("div", {
            className: "CubeWarfareSideName",
            children: (0, nx.jsx)("span", {
              className: "CubeWarfareSideLabel",
              children: Hx.name
            })
          }), (0, nx.jsx)("div", {
            className: "CubeWarfareSideScore SmallTextBold",
            children: Hx.score
          })]
        }), (0, nx.jsx)(Cx, {
          score: Hx.score,
          target: xx.target
        })]
      });
      return (0, nx.jsxs)(nx.Fragment, {
        children: [ox(vx, "Left"), xx.clock, ox(Bx, "Right")]
      })
    }

    function Nx(xx) {
      var Ex;
      const {
        t: Hx
      } = (0, Zx.J)(), Kx = (0, Yx.l)(), rx = null !== (Ex = xx.second) && void 0 !== Ex ? Ex : xx.spectating || xx.playerCount > 1 ? xx.leader : null;
      return (0, nx.jsxs)(nx.Fragment, {
        children: [!xx.spectating && (0, nx.jsxs)("div", {
          className: px()("CubeWarfareSide", "Left", "Mine", "Ffa"),
          style: {
            "--team": (0, Sx.ob)(xx.myTeam)
          },
          children: [(0, nx.jsx)("span", {
            className: "CubeWarfareYouTag",
            children: Hx("shootingOverlays:you")
          }), (0, nx.jsxs)("div", {
            className: "CubeWarfareSideText",
            children: [(0, nx.jsx)("div", {
              className: "CubeWarfareSideName",
              children: (0, nx.jsx)("span", {
                className: "CubeWarfareSideLabel",
                children: Hx("cubeWarfareHud:rank", {
                  rank: xx.myRank
                })
              })
            }), (0, nx.jsx)("div", {
              className: "CubeWarfareSideScore SmallTextBold",
              children: xx.myScore
            })]
          }), (0, nx.jsx)(Cx, {
            score: xx.myScore,
            target: xx.target
          })]
        }), xx.clock, null !== rx && (0, nx.jsxs)("div", {
          className: px()("CubeWarfareSide", "Right", "Ffa"),
          children: [(0, nx.jsxs)("div", {
            className: "CubeWarfareSideText",
            children: [(0, nx.jsxs)("div", {
              className: "CubeWarfareSideName",
              children: [(0, nx.jsx)("span", {
                className: "CubeWarfareSideLabel",
                children: null !== xx.second ? Hx("cubeWarfareHud:second") : Hx("cubeWarfareHud:leader")
              }), (0, nx.jsx)("span", {
                className: "CubeWarfareSideWho",
                children: Kx(rx[1])
              })]
            }), (0, nx.jsx)("div", {
              className: "CubeWarfareSideScore SmallTextBold",
              children: rx[2]
            })]
          }), (0, nx.jsx)(Cx, {
            score: rx[2],
            target: xx.target
          })]
        })]
      })
    }

    function Cx(xx) {
      let {
        score: Ex,
        target: Hx
      } = xx;
      return (0, nx.jsx)("div", {
        className: px()("CubeWarfareStrip", {
          Progress: Hx > 0
        }),
        children: Hx > 0 && (0, nx.jsx)("i", {
          style: {
            transform: `scaleX(${Math.min(1,Ex/Hx)})`
          }
        })
      })
    }
    var sx = Hx(40687),
      xE = Hx(1475);
    const EE = (0, Kx.memo)((function(xx) {
      let {
        wire: Ex
      } = xx;
      const {
        isTouchScreen: Hx
      } = (0, Mx.j)(["isTouchScreen"]);
      return Hx ? (0, nx.jsx)("div", {
        className: "CubeWarfarePerkColumnTouch",
        children: (0, nx.jsx)(HE, {
          wire: Ex,
          touch: !0
        })
      }) : (0, nx.jsx)(sx.g, {
        placement: "bottomLeft",
        children: (0, nx.jsx)(HE, {
          wire: Ex
        })
      })
    }));

    function HE(xx) {
      let {
        wire: Ex,
        touch: Hx = !1
      } = xx;
      const {
        t: Kx
      } = (0, Zx.J)(), rx = Ex[11], vx = Ex[12], Bx = vx.findIndex((xx => {
        let [, Ex] = xx;
        return rx < Ex
      }));
      return (0, nx.jsxs)("div", {
        className: "CubeWarfarePerkColumn",
        children: [(0, nx.jsxs)("div", {
          className: "CubeWarfarePerkPoints SmallTextBold",
          children: [(0, nx.jsx)(hx.c, {
            name: "crosshairs"
          }), rx]
        }), vx.map(((xx, Ex) => {
          let [ox, fx, cx, Tx, Px] = xx;
          const Zx = rx >= fx,
            jx = 0 === Ex ? 0 : vx[Ex - 1][1],
            Yx = Zx ? 1 : Ex === Bx ? Math.max(0, (rx - jx) / (fx - jx)) : 0;
          return (0, nx.jsxs)("div", {
            className: px()("CubeWarfarePerk", {
              Active: Px,
              Reached: Zx,
              Next: Ex === Bx
            }),
            children: [(0, nx.jsxs)(xE.b, {
              level: 3,
              surface: "hud",
              className: "CubeWarfarePerkTile",
              children: [!Zx && (0, nx.jsx)("div", {
                className: "CubeWarfarePerkFill",
                style: {
                  transform: `scaleY(${Yx})`
                }
              }), (0, nx.jsx)(hx.c, {
                name: Tx || "lock"
              })]
            }), (0, nx.jsxs)("div", {
              className: "CubeWarfarePerkText SmallTextBold",
              children: [(0, nx.jsx)("span", {
                className: "CubeWarfarePerkName",
                children: cx || Kx("cubeWarfareHud:tier", {
                  tier: ox
                })
              }), (0, nx.jsxs)("small", {
                children: [Zx && Kx(Px ? "cubeWarfareHud:active" : "cubeWarfareHud:noPerk"), !Zx && !Hx && Kx("cubeWarfareHud:toGo", {
                  count: fx - rx
                }), !Zx && Hx && (0, nx.jsxs)(nx.Fragment, {
                  children: [(0, nx.jsx)(hx.c, {
                    name: "crosshairs"
                  }), " ", fx]
                })]
              })]
            })]
          }, ox)
        }))]
      })
    }
    var KE = Hx(64236);
    const rE = ["", "", "cubeWarfareHud:doubleKill", "cubeWarfareHud:tripleKill", "cubeWarfareHud:quadKill", "cubeWarfareHud:rampage"];

    function vE(xx) {
      let {
        store: Ex
      } = xx;
      const Hx = cE((0, Qx.g)(Ex, "kill"), 2500),
        Kx = (0, Yx.l)();
      return Hx ? (0, nx.jsx)(oE, {
        victimName: Kx(Hx.wire[2]),
        headshot: Hx.wire[4],
        killsThisLife: Hx.wire[5],
        gold: Hx.wire[6]
      }, Hx.seq) : null
    }

    function BE(xx) {
      let {
        store: Ex
      } = xx;
      const Hx = cE((0, Qx.g)(Ex, "tier"), 3500);
      return Hx ? (0, nx.jsx)(fE, {
        tier: Hx.wire[1],
        perk: Hx.wire[2],
        icon: Hx.wire[3]
      }, Hx.seq) : null
    }

    function oE(xx) {
      let {
        victimName: Ex,
        headshot: Hx,
        killsThisLife: Kx,
        gold: rx
      } = xx;
      const {
        t: vx
      } = (0, Zx.J)(), Bx = rE[Math.min(Kx, rE.length - 1)];
      return (0, nx.jsxs)("div", {
        className: "CubeWarfareKillPop",
        children: [Bx && (0, nx.jsx)("div", {
          className: "CubeWarfareMultiKill SmallTextBold",
          children: vx(Bx)
        }), (0, nx.jsxs)(xE.b, {
          level: 3,
          surface: "hud",
          className: "CubeWarfareKillLine SmallTextBold",
          children: [(0, nx.jsx)("span", {
            className: "CubeWarfareKillTag",
            children: vx("cubeWarfareHud:eliminated")
          }), (0, nx.jsx)("span", {
            className: "CubeWarfareKillName",
            children: Ex
          })]
        }), (0, nx.jsxs)("div", {
          className: "CubeWarfareKillRewards",
          children: [rx > 0 && (0, nx.jsxs)("span", {
            className: "CubeWarfareReward Gold SmallTextBold",
            children: [`+${rx}`, (0, nx.jsx)(hx.c, {
              name: "coins",
              className: "CubeWarfareCoin"
            })]
          }), Hx && (0, nx.jsxs)("span", {
            className: "CubeWarfareReward Headshot SmallTextBold",
            children: [(0, nx.jsx)(hx.c, {
              name: "crosshairs"
            }), vx("shootingOverlays:headshot")]
          })]
        })]
      })
    }

    function fE(xx) {
      let {
        tier: Ex,
        perk: Hx,
        icon: Kx
      } = xx;
      const {
        t: rx
      } = (0, Zx.J)();
      return (0, nx.jsxs)(xE.b, {
        level: 3,
        surface: "hud",
        className: "CubeWarfareTierBanner",
        children: [(0, nx.jsx)(xE.b, {
          level: 2,
          className: "CubeWarfareTierIcon",
          children: (0, nx.jsx)(hx.c, {
            name: Kx || "crosshairs"
          })
        }), (0, nx.jsxs)("div", {
          children: [(0, nx.jsx)("div", {
            className: "CubeWarfareTierTitle",
            children: rx("cubeWarfareHud:tierReached", {
              tier: Ex
            })
          }), (0, nx.jsx)("div", {
            className: "CubeWarfareTierPerk SmallTextBold",
            children: Hx ? rx("cubeWarfareHud:perkActive", {
              perk: Hx
            }) : rx("cubeWarfareHud:noPerk")
          })]
        })]
      })
    }

    function cE(xx, Ex) {
      return (0, KE.b)(xx ? xx.at + Ex : 0), xx && performance.now() - xx.at < Ex ? xx : null
    }
    var TE = Hx(4028);

    function pE() {
      var xx, Ex;
      const Hx = null === (xx = (0, TE.l)("currencyAmounts")) || void 0 === xx || null === (Ex = xx.gold) || void 0 === Ex ? void 0 : Ex.amount,
        [rx, vx] = (0, Kx.useState)(0),
        Bx = (0, Kx.useRef)(Hx);
      return (0, Kx.useEffect)((() => {
        void 0 !== Hx && void 0 !== Bx.current && Hx > Bx.current && vx((xx => xx + 1)), Bx.current = Hx
      }), [Hx]), void 0 === Hx ? null : (0, nx.jsx)(sx.g, {
        placement: "statBars",
        children: (0, nx.jsxs)(xE.b, {
          level: 3,
          surface: "hud",
          className: px()("CubeWarfareWallet SmallTextBold", {
            Bump: rx > 0
          }),
          children: [(0, nx.jsx)(hx.c, {
            name: "coins",
            className: "CubeWarfareCoin"
          }), Hx]
        }, rx)
      })
    }

    function hE(xx) {
      let {
        endsAt: Ex
      } = xx;
      return 0 === Ex ? null : (0, nx.jsx)(ZE, {
        endsAt: Ex
      }, Ex)
    }

    function PE(xx) {
      let {
        endsAt: Ex
      } = xx;
      return (0, KE.b)(Ex), Ex <= performance.now() ? null : (0, nx.jsx)("div", {
        className: "CubeWarfareProtectionEdge"
      })
    }

    function ZE(xx) {
      let {
        endsAt: Ex
      } = xx;
      const {
        t: Hx
      } = (0, Zx.J)(), [rx] = (0, Kx.useState)((() => Math.max(0, Ex - performance.now())));
      return (0, KE.b)(Ex), Ex <= performance.now() ? null : (0, nx.jsxs)(xE.b, {
        level: 3,
        surface: "hud",
        className: "CubeWarfareProtection",
        children: [(0, nx.jsx)(hx.c, {
          name: "shield-halved",
          className: "CubeWarfareProtectionIcon"
        }), (0, nx.jsxs)("div", {
          className: "CubeWarfareProtectionText SmallTextBold",
          children: [Hx("cubeWarfareHud:spawnProtected"), (0, nx.jsx)("small", {
            children: Hx("cubeWarfareHud:spawnProtectedHint")
          })]
        }), (0, nx.jsx)("div", {
          className: "CubeWarfareProtectionDrain",
          style: {
            "--cubeWarfareDrainMs": `${rx}ms`
          }
        })]
      })
    }
    var jE = Hx(64231),
      YE = Hx(2398);
    const SE = xx => {
      var Ex;
      const Hx = null === (Ex = xx.attributes.customAttributes) || void 0 === Ex ? void 0 : Ex.shotsLeft;
      return "number" === typeof Hx && xx.clipSize ? (0, nx.jsx)(dE, {
        item: xx,
        shotsLeft: Hx,
        clipSize: xx.clipSize
      }) : null
    };

    function dE(xx) {
      let {
        item: Ex,
        shotsLeft: Hx,
        clipSize: rx
      } = xx;
      const {
        t: vx
      } = (0, Zx.J)(), Bx = function(xx, Ex, Hx) {
        const [rx, vx] = (0, Kx.useState)(null), Bx = (0, Kx.useRef)(xx), ox = (0, Kx.useRef)(0);
        return (0, Jx.g)("middleScreenBarInitiate", (xx => {
          let {
            duration: Hx
          } = xx;
          Hx >= 400 && Bx.current < Ex && vx({
            key: ++ox.current,
            ms: Hx
          })
        })), (0, Jx.g)("middleScreenBarRemove", (() => {
          vx(null)
        })), (0, Kx.useEffect)((() => {
          const Ex = xx > Bx.current;
          Bx.current = xx, Ex && vx(null)
        }), [xx]), (0, Kx.useEffect)((() => {
          vx(null)
        }), [Hx]), (0, Kx.useEffect)((() => {
          if (!rx) return;
          const xx = window.setTimeout((() => {
            vx(null)
          }), rx.ms);
          return () => {
            window.clearTimeout(xx)
          }
        }), [rx]), rx
      }(Hx, rx, Ex.instance), ox = Hx <= Math.ceil(.25 * rx);
      return (0, nx.jsx)(sx.g, {
        placement: "statBars",
        children: (0, nx.jsxs)(xE.b, {
          level: 3,
          surface: "hud",
          className: px()("CubeWarfareAmmo", {
            Low: ox,
            Reloading: null !== Bx
          }),
          children: [null === Bx && (0, nx.jsxs)(nx.Fragment, {
            children: [(0, nx.jsx)("span", {
              className: "CubeWarfareAmmoMag SmallTextBold",
              children: Hx
            }), (0, nx.jsx)("span", {
              className: "CubeWarfareAmmoClip SmallTextBold",
              children: `/ ${rx}`
            })]
          }), null !== Bx && (0, nx.jsxs)("span", {
            className: "CubeWarfareAmmoReloading SmallTextBold",
            children: [vx("cubeWarfareHud:reloading"), (0, nx.jsx)("i", {
              className: "CubeWarfareAmmoReloadBar",
              style: {
                "--cubeWarfareReloadMs": `${Bx.ms}ms`
              }
            }, Bx.key)]
          }), (0, nx.jsx)("span", {
            className: "CubeWarfareAmmoGun",
            children: (0, nx.jsx)(Lx.e, {
              itemName: Ex.name,
              amount: 0,
              gunTransform: "none"
            })
          }), ox && null === Bx && (0, nx.jsx)(YE.c, {
            noaAction: "ReloadGun",
            className: "CubeWarfareAmmoKey",
            padHidesKey: !0
          })]
        })
      })
    }

    function GE(xx) {
      let {
        store: Ex
      } = xx;
      const Hx = (0, Qx.g)(Ex, "hud"),
        rx = (0, Qx.g)(Ex, "leaderboard"),
        vx = (0, Yx.j)();
      ! function(xx) {
        (0, Kx.useEffect)((() => {
          const Ex = (0, ex.r)({
              headshot: (Ex, Hx) => {
                var Kx;
                const rx = performance.now(),
                  vx = xx.get("killfeed").findLast((xx => {
                    let {
                      at: Kx,
                      wire: vx
                    } = xx;
                    return vx[0] === Ex && vx[1] === Hx && rx - Kx < 3e3
                  }));
                return null !== (Kx = null === vx || void 0 === vx ? void 0 : vx.wire[3]) && void 0 !== Kx && Kx
              },
              streakLabel: xx => `\xd7${xx}`
            }),
            Hx = (0, ex.o)(SE);
          return () => {
            Ex(), Hx()
          }
        }), [xx])
      }(Ex);
      const Bx = Hx.wire;
      if (!Bx || "match" !== Bx[1] || vx) return null;
      const ox = !Bx[7];
      return (0, nx.jsxs)("div", {
        className: "CubeWarfareHud",
        children: [(0, nx.jsx)(Wx, {
          wire: Bx,
          endsAt: Hx.endsAt,
          leaderboard: rx
        }), ox && (0, nx.jsxs)(nx.Fragment, {
          children: [(0, nx.jsx)(EE, {
            wire: Bx
          }), (0, nx.jsx)(uE, {
            store: Ex,
            protectionEndsAt: Hx.spawnProtectionEndsAt
          }), (0, nx.jsx)(pE, {}), (0, nx.jsx)(PE, {
            endsAt: Hx.spawnProtectionEndsAt
          })]
        })]
      })
    }

    function uE(xx) {
      let {
        store: Ex,
        protectionEndsAt: Hx
      } = xx;
      const {
        isTouchScreen: Kx
      } = (0, Mx.j)(["isTouchScreen"]), rx = (0, Jx.j)("aimingOverlay", "none"), vx = (0, nx.jsx)(hE, {
        endsAt: Hx
      }), Bx = (0, nx.jsx)(BE, {
        store: Ex
      }), ox = (0, nx.jsx)(vE, {
        store: Ex
      });
      if (!Kx) return (0, nx.jsxs)(jE.d, {
        place: "OverHotbar",
        children: [vx, Bx, ox]
      });
      const fx = "sniper" === rx;
      return (0, nx.jsxs)(nx.Fragment, {
        children: [(0, nx.jsxs)(jE.d, {
          place: "AboveCrosshair",
          hidden: fx,
          children: [vx, ox]
        }), (0, nx.jsx)(jE.d, {
          place: "BelowCrosshair",
          hidden: fx,
          children: Bx
        })]
      })
    }
    var aE = Hx(64247),
      RE = Hx(452),
      tE = Hx(1772),
      AE = Hx(64251),
      bE = Hx(64243);

    function QE(xx) {
      var Ex;
      let {
        store: Hx,
        variation: Kx,
        state: rx
      } = xx;
      const {
        t: vx
      } = (0, Zx.J)(), Bx = (0, Qx.g)(Hx, "death"), ox = (0, Qx.g)(Hx, "leaderboard"), fx = (0, Yx.l)(), cx = (0, bE.f)(Bx, rx.alive), [, Tx, px, Px, jx, Sx, ux, ax, Rx] = null !== cx && void 0 !== cx ? cx : [], tx = "player" === Tx && "" !== px, Ax = null === (Ex = ox.find((xx => xx[0] === px))) || void 0 === Ex ? void 0 : Ex[2];
      return (0, nx.jsxs)("div", {
        className: "ShootingDeathCard MatchDeathCard",
        style: {
          "--team": tx && Ax ? Gx(Ax, Kx) : void 0
        },
        children: [(0, nx.jsx)(AE.b, {
          killerId: tx && null !== px && void 0 !== px ? px : null,
          eyebrow: tx && vx(`${dx}killedBy`),
          title: tx ? fx(null !== Px && void 0 !== Px ? Px : "") : vx(nE(Tx)),
          detail: jx && (0, nx.jsxs)(nx.Fragment, {
            children: [(0, nx.jsx)("span", {
              className: "ShootingDeathGun",
              children: (0, nx.jsx)(Lx.e, {
                itemName: jx,
                amount: 0,
                gunTransform: "none"
              })
            }), (0, nx.jsx)("span", {
              children: jx
            }), Sx && (0, nx.jsxs)("span", {
              className: "ShootingDeathHeadshot",
              children: [(0, nx.jsx)(hx.c, {
                name: "crosshairs"
              }), " ", vx(`${dx}headshot`)]
            })]
          }),
          state: rx
        }), cx && (0, nx.jsxs)("div", {
          className: "ShootingDeathLife",
          children: [(0, nx.jsx)(Yx.h, {
            surface: "card",
            value: String(ux),
            label: vx(`${dx}killsThisLife`)
          }), (0, nx.jsx)(Yx.h, {
            surface: "card",
            icon: (0, nx.jsx)(hx.c, {
              name: "crosshairs"
            }),
            value: String(ax),
            label: vx(`${dx}streakPoints`)
          }), (0, nx.jsx)(Yx.h, {
            surface: "card",
            icon: (0, nx.jsx)(hx.c, {
              name: "coins"
            }),
            value: `+${Rx}`,
            label: vx(`${dx}goldEarned`),
            gold: !0
          })]
        }), (0, nx.jsxs)("div", {
          className: "ShootingDeathActions",
          children: [(0, nx.jsx)(tE.f, {
            className: "ShootingDeathLoadout",
            onClick: () => {
              Mx.d.set({
                openEverythingMenuName: RE.l.SHOP
              })
            },
            touchPressOn: "pointerup",
            children: (0, nx.jsxs)("span", {
              className: "ShootingDeathLoadoutText",
              children: [vx(`${dx}changeLoadout`), (0, nx.jsx)(YE.c, {
                noaAction: "OpenShop",
                padHidesKey: !0
              })]
            })
          }), (0, nx.jsx)("div", {
            className: "ShootingDeathStatus FullyFancyText",
            children: rx.status
          })]
        })]
      })
    }

    function nE(xx) {
      switch (xx) {
        case "self":
          return `${dx}diedSelf`;
        case "void":
          return `${dx}diedVoid`;
        default:
          return "respawnPage:youDied"
      }
    }
    var wE = Hx(2487);
    const DE = [1, 0, 2],
      FE = [`${dx}place1`, `${dx}place2`, `${dx}place3`],
      XE = [`${dx}place1Short`, `${dx}place2Short`, `${dx}place3Short`],
      qE = {
        streak: `${dx}reasonTimeUp_streak`,
        diamonds: `${dx}reasonTimeUp_diamonds`,
        kills: `${dx}reasonTimeUp_kills`
      },
      gE = {
        streak: null,
        diamonds: `${dx}reasonTarget_diamonds`,
        kills: `${dx}reasonTarget_kills`
      };

    function VE(xx) {
      let {
        store: Ex
      } = xx;
      const Hx = (0, Qx.g)(Ex, "roundEnd"),
        Kx = (0, Qx.g)(Ex, "hud").wire,
        rx = (0, wE.m)("localPlayerAlive"),
        vx = (0, Px.i)(Hx.lobbyAt),
        Bx = (0, Yx.j)();
      return "roundEnd" !== Hx.wire[0] || !Kx || !rx || vx <= 0 || Bx ? null : (0, nx.jsx)(IE, {
        wire: Hx.wire,
        hud: Kx,
        lobbyAt: Hx.lobbyAt,
        secondsLeft: vx
      }, Hx.lobbyAt)
    }
    const IE = (0, Kx.memo)((function(xx) {
      let {
        wire: Ex,
        hud: Hx,
        lobbyAt: rx,
        secondsLeft: vx
      } = xx;
      const {
        t: Bx
      } = (0, Zx.J)(), [ox] = (0, Kx.useState)((() => Math.max(0, rx - performance.now()))), fx = (0, Yx.l)(), [, cx, Tx, Px, , jx, Sx, Gx, Rx, tx, , Ax, Qx, wx, Dx, Fx, Xx, qx] = Ex, [, , gx, Vx, , Ix, lx, yx] = Hx, Ux = "tdm" === gx, kx = xx => xx === lx ? Bx(`${dx}teamYours`, {
        team: Bx(ax[xx])
      }) : Bx(ax[xx]);
      return (0, nx.jsxs)("div", {
        className: px()("ShootingResults", "win" === cx ? "Won" : "Lost"),
        style: {
          "--lobbyMs": `${qx}ms`,
          "--lobbyElapsedMs": `${Math.max(0,qx-ox)}ms`
        },
        children: [(0, nx.jsx)(Yx.f, {
          children: lE(Bx, Ex, Ux, yx, fx)
        }), (0, nx.jsxs)("div", {
          className: "ShootingResultsScore FullyFancyText",
          children: [Ux && (0, nx.jsxs)(nx.Fragment, {
            children: [(0, nx.jsx)("span", {
              className: "ShootingResultsTeam",
              children: kx("Red")
            }), (0, nx.jsx)("b", {
              style: ux("Red", "tdm"),
              children: Gx
            }), (0, nx.jsx)("span", {
              className: "ShootingResultsDash",
              children: "\u2013"
            }), (0, nx.jsx)("b", {
              style: ux("Blue", "tdm"),
              children: Rx
            }), (0, nx.jsx)("span", {
              className: "ShootingResultsTeam",
              children: kx("Blue")
            })]
          }), !Ux && ("win" === cx || "" !== jx) && (0, nx.jsxs)(nx.Fragment, {
            children: [(0, nx.jsx)("span", {
              className: "ShootingResultsTeam",
              children: "win" === cx ? Bx(`${dx}youWonWith`) : Bx(`${dx}playerWonWith`, {
                name: fx(jx)
              })
            }), (0, nx.jsx)("b", {
              style: ux(Px, "ffa"),
              children: tx
            })]
          })]
        }), (0, nx.jsx)("div", {
          className: "ShootingResultsWhy SmallTextBold",
          children: yE(Bx, Sx, Ux, bx(Vx), Ix)
        }), Ax.length > 0 && (0, nx.jsx)("div", {
          className: "ShootingResultsPodium",
          children: DE.filter((xx => xx < Ax.length)).map((xx => (0, nx.jsx)(UE, {
            entry: Ax[xx],
            place: xx,
            mvp: Ax[xx][0] === Qx,
            tdm: Ux
          }, xx)))
        }), !yx && (0, nx.jsxs)("div", {
          className: "ShootingResultsYou",
          children: [(0, nx.jsx)(Yx.h, {
            surface: "hud",
            value: String(wx),
            label: Bx(`${dx}kills`)
          }), (0, nx.jsx)(Yx.h, {
            surface: "hud",
            value: String(Dx),
            label: Bx(`${dx}deaths`)
          }), (0, nx.jsx)(Yx.h, {
            surface: "hud",
            icon: (0, nx.jsx)(hx.c, {
              name: "crosshairs"
            }),
            value: String(Fx),
            label: Bx(`${dx}bestStreak`)
          }), (0, nx.jsx)(Yx.h, {
            surface: "hud",
            icon: (0, nx.jsx)(hx.c, {
              name: "coins"
            }),
            value: `+${Xx}`,
            label: Bx(`${dx}goldEarned`),
            gold: !0
          })]
        }), (0, nx.jsxs)("div", {
          className: "ShootingResultsNext SmallTextBold",
          children: [(0, nx.jsx)("span", {
            children: Bx(`${dx}backToLobby`, {
              seconds: String(vx)
            })
          }), (0, nx.jsx)("span", {
            className: "ShootingResultsBar",
            children: (0, nx.jsx)("i", {})
          })]
        })]
      })
    }));

    function lE(xx, Ex, Hx, Kx, rx) {
      const [, vx, Bx, ox, , fx] = Ex;
      return Kx && Hx ? xx(`${dx}teamWins`, {
        team: tx(ox) ? xx(ax[ox]) : ox
      }) : Kx ? "" === fx ? xx(`${dx}matchOver`) : xx(`${dx}playerWins`, {
        name: rx(fx)
      }) : "win" === vx ? xx(`${dx}victory`) : Hx || 0 === Bx ? xx(`${dx}defeat`) : Bx <= FE.length ? xx(FE[Bx - 1]) : xx(`${dx}placeNth`, {
        place: String(Bx)
      })
    }

    function yE(xx, Ex, Hx, Kx, rx) {
      switch (Ex) {
        case "timeUp":
          return xx(qE[Kx]);
        case "target": {
          const Ex = gE[Kx];
          return Ex && rx > 0 ? xx(Ex, {
            target: String(rx)
          }) : xx(`${dx}reasonTarget`)
        }
        case "lastTeam":
          return xx(Hx ? `${dx}reasonLastTeam` : `${dx}reasonLastPlayer`)
      }
    }

    function UE(xx) {
      let {
        entry: Ex,
        place: Hx,
        mvp: Kx,
        tdm: rx
      } = xx;
      const {
        t: vx
      } = (0, Zx.J)(), Bx = (0, Yx.l)(), [ox, fx, cx, Tx, Px] = Ex, jx = (0, Yx.i)();
      return (0, nx.jsxs)(xE.b, {
        level: 3,
        surface: "page",
        className: px()("ShootingPodiumCard", `Place${Hx+1}`, {
          Mvp: Kx,
          Mine: ox === jx,
          Team: rx
        }),
        style: rx ? ux(cx, "tdm") : void 0,
        children: [Kx && (0, nx.jsx)("span", {
          className: "ShootingPodiumCrown",
          children: (0, nx.jsx)(hx.c, {
            name: "crown"
          })
        }), (0, nx.jsx)("div", {
          className: "ShootingPodiumHead",
          children: (0, nx.jsx)(Yx.c, {
            playerId: ox
          })
        }), (0, nx.jsxs)("div", {
          className: "ShootingPodiumPlace SmallTextBold",
          children: [vx(XE[Hx]), Kx && ` \xb7 ${vx(`${dx}mvp`)}`]
        }), (0, nx.jsx)("div", {
          className: "ShootingPodiumName SmallTextBold",
          children: Bx(fx)
        }), (0, nx.jsx)("div", {
          className: "ShootingPodiumStats SmallTextBold",
          children: vx(`${dx}podiumStats`, {
            kills: String(Tx),
            score: String(Px)
          })
        })]
      })
    }

    function kE(xx) {
      var Ex, Hx;
      let {
        store: rx,
        variation: vx
      } = xx;
      const ox = "lobby" !== (null !== (Ex = null === (Hx = (0, Qx.g)(rx, "hud").wire) || void 0 === Hx ? void 0 : Hx[1]) && void 0 !== Ex ? Ex : "lobby");
      return (0, aE.c)(ox), (0, Kx.useEffect)((() => (0, Bx.M)((xx => (0, nx.jsx)(QE, {
        store: rx,
        variation: vx,
        state: xx
      })))), [rx, vx]), (0, nx.jsx)(VE, {
        store: rx
      })
    }

    function ME(xx) {
      return (0, nx.jsxs)(nx.Fragment, {
        children: [(0, nx.jsx)(GE, {
          ...xx
        }), (0, nx.jsx)(kE, {
          ...xx
        }), (0, nx.jsx)(Ux, {
          ...xx
        })]
      })
    }
    const JE = "CubeWarfareUi",
      eE = "CubeWarfareFfa",
      mE = function(xx, Ex, Hx, vx) {
        let {
          localPlayerId: Tx
        } = vx;
        const px = new Vx,
          hx = "tdm" === Hx ? "tdm" : "ffa";
        let Px = null,
          Zx = null,
          jx = null;
        return {
          onCreate: xx => {
            document.body.classList.add(JE), document.body.classList.toggle(eE, "ffa" === hx), Zx = new fx.e(xx, Tx), jx = (0, cx.g)(xx), Px = (0, Bx.O)((0, Kx.createElement)(Kx.Fragment, null, (0, Kx.createElement)(ox.b, {
              controller: Zx
            }), (0, Kx.createElement)(ME, {
              store: px,
              votes: jx,
              variation: hx
            })), {
              content: (0, Kx.createElement)(Fx, {
                store: px,
                variation: hx
              })
            })
          },
          onClose: () => {
            var xx, Ex, Hx;
            document.body.classList.remove(JE, eE), null === (xx = Px) || void 0 === xx || xx(), Px = null, null === (Ex = Zx) || void 0 === Ex || Ex.dispose(), Zx = null, null === (Hx = jx) || void 0 === Hx || Hx.dispose(), jx = null
          },
          onAfterRender: (xx, Ex) => {
            var Hx;
            null === (Hx = Zx) || void 0 === Hx || Hx.frame(Ex.cameraHeading)
          },
          onReceivedMessageFromServer: (xx, Ex) => {
            if (px.Lp(xx, Ex), xx === rx) {
              var Hx;
              const xx = px.get("lobby").wire;
              null === (Hx = jx) || void 0 === Hx || Hx.onCards("lobby" === xx[0] ? xx[9] : [])
            }
          }
        }
      }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);