export const id = 32;
export const ids = [32];
export const modules = {
  7903: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      e: () => ew
    });
    var Fw = Uw(1390),
      Dw = Uw.n(Fw),
      uw = Uw(1853),
      jw = Uw(1951),
      pw = Uw(5190),
      ow = Uw(868),
      Lw = Uw(5130),
      Kw = Uw(6469),
      tw = Uw(1428);

    function ew(ww) {
      let {
        game: Pw
      } = ww;
      const Uw = (0, ow.is99NightsCrazyGamesBundle)() ? "large" : "small",
        Fw = (0, Lw.h)(Pw, Uw),
        ew = (0, pw.h)(Fw),
        Qw = void 0 !== ew.blurhash;
      return (0, tw.jsxs)("div", {
        className: "SchematicImageContainer",
        children: [ew.isLoading && !Qw && (0, tw.jsx)(jw.d, {
          loaderType: "Secondary"
        }), !ew.failed && (null !== ew.src || Qw) && (0, tw.jsx)("div", {
          className: Dw()("SchematicImage", Kw.g, {
            SchematicImageFadeIn: ew.fadeIn && !Qw
          }),
          style: (0, Kw.f)(ew),
          children: (0, tw.jsx)(Kw.e, {
            image: ew
          })
        }), ew.failed && (0, tw.jsx)("div", {
          className: "SchematicImageError",
          children: (0, tw.jsx)(uw.b, {
            name: "face-dizzy"
          })
        })]
      })
    }
  },
  38667: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      d: () => uw
    });
    var Fw = Uw(6987),
      Dw = Uw(6968);

    function uw(ww) {
      let {
        children: Pw,
        showing: Uw,
        globallyUniqueKey: uw,
        alwaysMountChildren: jw = !1,
        doGameplayStartStopOnShow: pw = !0,
        keepsMovement: ow = !1
      } = ww;
      return (0, Dw.d)(!0, Uw, uw, ow), (0, Fw.e)(pw, Uw), Uw || jw ? Pw : null
    }
  },
  66876: (ww, Pw, Uw) => {
    Uw.r(Pw), Uw.d(Pw, {
      default: () => VP
    });
    var Fw = Uw(76);
    const Dw = "shootingLobby",
      uw = {
        Red: "#ee6f6f",
        Blue: "#5899f1"
      };
    var jw = Uw(4349),
      pw = Uw(66627),
      ow = Uw(66624),
      Lw = Uw(66297),
      Kw = Uw(1390),
      tw = Uw.n(Kw),
      ew = Uw(1853),
      Qw = Uw(42019),
      hw = Uw(1527),
      Ew = Uw(66303),
      Zw = Uw(66309),
      gw = Uw(472);
    const Ww = "shootingOverlays:";

    function nw(ww, Pw) {
      var Uw;
      return "tdm" === Pw && lw(ww) ? uw[ww] : null !== (Uw = (0, gw.wb)(ww)) && void 0 !== Uw ? Uw : "#ffffff"
    }

    function sw(ww, Pw) {
      return {
        "--team": nw(ww, Pw)
      }
    }
    const aw = {
        Red: `${Ww}teamRed`,
        Blue: `${Ww}teamBlue`
      },
      Aw = {
        diamonds: `${Ww}mutation_diamonds`,
        explosives: `${Ww}mutation_explosives`,
        gungame: `${Ww}mutation_gungame`
      };

    function lw(ww) {
      return Object.hasOwn(uw, ww)
    }
    const dw = {
      normal: "streak",
      explosives: "streak",
      diamonds: "diamonds",
      gungame: "kills"
    };

    function Hw(ww) {
      return dw[ww]
    }
    var qw = Uw(66311),
      Mw = Uw(1428);
    const mw = ["Red", "Blue"],
      fw = {
        streak: `${Ww}scoreIs_streak`,
        diamonds: `${Ww}scoreIs_diamonds`,
        kills: `${Ww}scoreIs_kills`
      };

    function Bw(ww) {
      var Pw;
      let {
        store: Uw,
        variation: Fw
      } = ww;
      const {
        t: Dw
      } = (0, hw.F)(), uw = (0, qw.f)(Uw, "leaderboard"), jw = (0, qw.f)(Uw, "hud"), [, pw = "lobby", , ow = "normal", , , Lw = "", , , Kw = null] = null !== (Pw = jw.wire) && void 0 !== Pw ? Pw : [], gw = (0, Qw.f)("match" === pw ? jw.endsAt : 0), nw = (0, Zw.l)(), sw = "tdm" === Fw, lw = "normal" === ow ? null : Aw[ow], dw = "Blue" === Lw ? [...mw].reverse() : mw, Bw = ww => "tdm" !== (null === Kw || void 0 === Kw ? void 0 : Kw[0]) ? 0 : "Red" === ww ? Kw[1] : Kw[2];
      return (0, Mw.jsxs)(Ew.l, {
        titleId: "shootingBoardTitle",
        title: Dw(sw ? `${Ww}teamDeathmatch` : `${Ww}freeForAll`),
        className: tw()({
          ShootingBoardFfa: !sw
        }),
        meta: (0, Mw.jsxs)(Mw.Fragment, {
          children: [lw && (0, Mw.jsx)("span", {
            children: Dw(lw)
          }), "match" === pw && (0, Mw.jsxs)("span", {
            children: [(0, Mw.jsx)(ew.b, {
              name: "stopwatch"
            }), " ", (0, Qw.d)(gw)]
          })]
        }),
        footer: (0, Mw.jsxs)(Mw.Fragment, {
          children: [(0, Mw.jsx)("span", {
            children: Dw(fw[Hw(ow)])
          }), (0, Mw.jsx)("span", {
            children: Dw(`${Ww}kdLegend`)
          })]
        }),
        children: [sw && dw.map((ww => (0, Mw.jsx)(zw, {
          title: Dw(aw[ww]),
          team: {
            id: ww,
            score: Bw(ww),
            mine: ww === Lw
          },
          rows: uw.filter((Pw => Pw[2] === ww)),
          localId: nw
        }, ww))), !sw && (0, Mw.jsx)(zw, {
          title: Dw(`${Ww}players`),
          team: null,
          rows: uw,
          localId: nw
        })]
      })
    }

    function zw(ww) {
      let {
        title: Pw,
        team: Uw,
        rows: Fw,
        localId: Dw
      } = ww;
      const {
        t: uw
      } = (0, hw.F)(), jw = (0, Zw.t)(), pw = [{
        key: "name",
        header: (0, Mw.jsxs)("span", {
          className: "MatchBoardTeam",
          children: [(0, Mw.jsxs)("span", {
            children: [Pw, (null === Uw || void 0 === Uw ? void 0 : Uw.mine) && (0, Mw.jsxs)("span", {
              className: "MatchBoardYou",
              children: [" \xb7 ", uw(`${Ww}you`)]
            })]
          }), Uw && (0, Mw.jsx)("b", {
            children: Uw.score
          })]
        })
      }, {
        key: "kills",
        header: (0, Mw.jsx)("abbr", {
          title: uw(`${Ww}kills`),
          children: uw(`${Ww}killsShort`)
        })
      }, {
        key: "deaths",
        header: (0, Mw.jsx)("abbr", {
          title: uw(`${Ww}deaths`),
          children: uw(`${Ww}deathsShort`)
        })
      }, {
        key: "score",
        header: uw(`${Ww}score`)
      }];
      return (0, Mw.jsx)(Ew.i, {
        columns: pw,
        teamStyle: Uw ? sw(Uw.id, "tdm") : void 0,
        rows: Fw,
        getRowKey: ww => ww[0],
        renderRow: (ww, Pw) => {
          const [Fw, uw, pw, ow, Lw, Kw, ew] = ww, Qw = Pw + 1;
          return (0, Mw.jsx)(Ew.e, {
            playerId: Fw,
            name: jw(uw),
            mine: Fw === Dw,
            dead: !ew,
            style: Uw ? void 0 : sw(pw, "ffa"),
            lead: !Uw && (0, Mw.jsx)("span", {
              className: tw()("ShootingBoardPlace", `Place${Qw}`),
              children: Qw
            }),
            values: [ow, Lw, Kw]
          })
        }
      })
    }
    var Yw = Uw(66318);

    function Sw(ww) {
      return `shooting:${ww}`
    }
    class iw extends qw.e {
      constructor() {
        super(Sw, {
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
      Gt(ww, Pw) {
        switch (ww) {
          case "shootingHud":
            return this.receiveHud(Pw), !0;
          case Dw: {
            const ww = Pw;
            return this.set("lobby", {
              wire: ww,
              startsAt: "lobby" === ww[0] ? (0, Yw.c)(ww[2], this.get("lobby").startsAt) : 0
            }), !0
          }
          case "shootingRoundEnd": {
            const ww = Pw;
            return this.set("roundEnd", {
              wire: ww,
              lobbyAt: "roundEnd" === ww[0] ? performance.now() + ww[17] : 0
            }), !0
          }
          case "shootingLeaderboard":
            return this.set("leaderboard", Pw), !0;
          case "shootingKillfeed":
            return this.set("killfeed", [...this.get("killfeed").slice(-11), this.entry(Pw)]), !0;
          case "shootingEvent":
            return this.receiveEvent(Pw), !0;
          default:
            return !1
        }
      }
      receiveHud(ww) {
        var Pw;
        const Uw = this.get("hud"),
          Fw = (null === (Pw = Uw.wire) || void 0 === Pw ? void 0 : Pw[1]) === ww[1];
        Uw.wire && !Fw && (this.set("kill", null), this.set("tier", null), this.set("death", null)), this.set("hud", {
          wire: ww,
          endsAt: (0, Yw.c)(ww[4], Fw ? Uw.endsAt : 0),
          spawnProtectionEndsAt: 0 === ww[13] ? 0 : (0, Yw.c)(ww[13], Uw.spawnProtectionEndsAt)
        })
      }
      receiveEvent(ww) {
        switch (ww[0]) {
          case "kill":
            this.set("kill", this.entry(ww));
            break;
          case "tier":
            this.set("tier", this.entry(ww));
            break;
          case "death":
            this.set("death", this.entry(ww))
        }
      }
    }
    var kw = Uw(66326),
      xw = Uw(66330),
      Gw = Uw(66343);

    function vw(ww) {
      var Pw;
      let {
        store: Uw,
        votes: Fw,
        variation: Dw
      } = ww;
      const {
        t: uw
      } = (0, hw.F)(), jw = (0, qw.f)(Uw, "lobby");
      if ("lobby" !== jw.wire[0]) return null;
      const pw = jw.wire;
      return (0, Mw.jsx)(kw.d, {
        status: (0, Mw.jsx)(Cw, {
          wire: pw,
          startsAt: jw.startsAt,
          variation: Dw
        }),
        cards: pw[9].length > 0 && (0, Mw.jsx)(Gw.d, {
          maps: pw[9],
          myVoteWeight: null !== (Pw = pw[10]) && void 0 !== Pw ? Pw : 1,
          mapAdd: pw[11],
          votes: Fw,
          imageDir: "shooting",
          mutationLabel: ww => "normal" === ww ? null : uw(Aw[ww])
        })
      })
    }
    const Cw = (0, Fw.memo)((function(ww) {
      let {
        wire: Pw,
        startsAt: Uw,
        variation: Fw
      } = ww;
      const {
        t: Dw
      } = (0, hw.F)(), [, uw, , jw, pw, ow, Lw, Kw, tw] = Pw;
      return (0, Mw.jsxs)(xw.g, {
        waiting: "waiting" === uw,
        startsAt: Uw,
        children: ["tdm" === Fw && (0, Mw.jsxs)(Mw.Fragment, {
          children: [(0, Mw.jsx)(xw.c, {
            label: Dw(aw.Blue),
            count: Lw,
            cap: Kw,
            mine: "Blue" === tw,
            style: sw("Blue", "tdm")
          }), (0, Mw.jsx)(xw.h, {
            onPad: "" !== tw
          }), (0, Mw.jsx)(xw.c, {
            label: Dw(aw.Red),
            count: ow,
            cap: Kw,
            mine: "Red" === tw,
            style: sw("Red", "tdm")
          })]
        }), "ffa" === Fw && (0, Mw.jsx)(xw.e, {
          count: jw,
          max: pw
        })]
      })
    }));
    var yw = Uw(18),
      Rw = Uw(1938),
      Ow = Uw(41801),
      Tw = Uw(42038),
      Jw = Uw(2780),
      Vw = Uw(1597),
      rw = Uw(66345);
    const Iw = (0, Fw.memo)((function(ww) {
      let {
        wire: Pw,
        endsAt: Uw,
        leaderboard: Dw
      } = ww;
      const {
        t: uw
      } = (0, hw.F)(), {
        isTouchScreen: jw
      } = (0, yw.p)(["isTouchScreen"]), [pw, ow] = (0, Fw.useState)(null), [Lw, Kw] = (0, Fw.useState)(null), {
        top: tw
      } = (0, Tw.A)(Lw, pw, jw);
      (0, rw.c)(pw, tw);
      const [, , ew, Qw, , Ew, Zw, gw, Ww, nw, sw] = Pw, aw = Ew > 0 ? uw("cubeWarfareHud:firstTo", {
        target: Ew
      }) : uw("cubeWarfareHud:timeLeft");
      return (0, Mw.jsxs)("div", {
        ref: ow,
        className: "CubeWarfareScoreBarContainer",
        style: null === tw ? void 0 : {
          top: tw
        },
        children: [(0, Mw.jsxs)("div", {
          ref: Kw,
          className: "CubeWarfareScoreBar",
          children: ["tdm" === nw[0] && (0, Mw.jsx)(bw, {
            myTeam: Zw,
            redScore: nw[1],
            blueScore: nw[2],
            leaderboard: Dw,
            target: "diamonds" === Qw ? Ew : 0,
            clock: (0, Mw.jsx)(Nw, {
              endsAt: Uw,
              label: aw
            })
          }), "ffa" === nw[0] && (0, Mw.jsx)(wP, {
            myTeam: Zw,
            myScore: Ww,
            myRank: nw[1],
            playerCount: nw[2],
            leader: nw[3],
            second: nw[4],
            spectating: gw,
            target: Ew,
            clock: (0, Mw.jsx)(Nw, {
              endsAt: Uw,
              label: aw
            })
          })]
        }), null !== sw && (0, Mw.jsxs)(Xw, {
          children: [(0, Mw.jsx)("span", {
            children: uw("cubeWarfareHud:gungameKills", {
              kills: sw[0],
              target: Ew
            })
          }), "" !== sw[2] && (0, Mw.jsxs)(Mw.Fragment, {
            children: [(0, Mw.jsx)("span", {
              "aria-hidden": !0,
              children: "\xb7"
            }), (0, Mw.jsx)("span", {
              children: uw("cubeWarfareHud:nextWeapon")
            }), (0, Mw.jsx)("span", {
              className: "CubeWarfareScoreLineItem",
              children: (0, Mw.jsx)(Jw.e, {
                itemName: sw[2],
                amount: 0,
                gunTransform: "none"
              })
            })]
          })]
        }), null === sw && "diamonds" === Qw && (0, Mw.jsxs)(Xw, {
          children: [(0, Mw.jsx)("span", {
            className: "CubeWarfareScoreLineItem",
            children: (0, Mw.jsx)(Jw.e, {
              itemName: "Diamond",
              amount: 0
            })
          }), (0, Mw.jsx)("span", {
            children: uw("cubeWarfareHud:collectDiamonds")
          })]
        }), null === sw && "diamonds" !== Qw && "tdm" === ew && !gw && (0, Mw.jsxs)(Xw, {
          children: [(0, Mw.jsx)("span", {
            children: uw("cubeWarfareHud:yourScore")
          }), (0, Mw.jsx)("b", {
            children: Ww
          })]
        })]
      })
    }));

    function Xw(ww) {
      let {
        children: Pw
      } = ww;
      return (0, Mw.jsx)(Vw.d, {
        level: 3,
        surface: "hud",
        className: "CubeWarfareScoreLine SmallTextBold",
        children: Pw
      })
    }

    function Nw(ww) {
      let {
        endsAt: Pw,
        label: Uw
      } = ww;
      const Fw = (0, Qw.f)(Pw);
      return (0, Mw.jsxs)(Vw.d, {
        level: 3,
        className: "CubeWarfareClock",
        children: [(0, Mw.jsx)("div", {
          className: tw()("CubeWarfareClockTime", {
            Urgent: Fw < 60
          }),
          children: (0, Qw.d)(Fw)
        }), (0, Mw.jsx)("div", {
          className: "CubeWarfareClockLabel",
          children: Uw
        })]
      })
    }

    function bw(ww) {
      const {
        t: Pw
      } = (0, hw.F)(), Uw = Pw => ww.leaderboard.filter((ww => ww[2] === Pw)), Fw = {
        team: "Red",
        name: Pw(aw.Red),
        score: ww.redScore,
        members: Uw("Red")
      }, Dw = {
        team: "Blue",
        name: Pw(aw.Blue),
        score: ww.blueScore,
        members: Uw("Blue")
      }, [uw, jw] = "Blue" === ww.myTeam ? [Dw, Fw] : [Fw, Dw], pw = (Uw, Fw) => (0, Mw.jsxs)(Vw.d, {
        level: 3,
        surface: "hud",
        className: tw()("CubeWarfareSide", Fw, `Team-${Uw.team}`, {
          Mine: Uw.team === ww.myTeam
        }),
        style: sw(Uw.team, "tdm"),
        children: [Uw.team === ww.myTeam && (0, Mw.jsx)("span", {
          className: "CubeWarfareYouTag",
          children: Pw("shootingOverlays:you")
        }), (0, Mw.jsx)("div", {
          className: "CubeWarfareHeads",
          children: Uw.members.map((ww => {
            let [Pw, , , , , , Uw] = ww;
            return (0, Mw.jsx)("span", {
              className: tw()("CubeWarfareHead", {
                Dead: !Uw
              }),
              children: (0, Mw.jsx)(Zw.c, {
                playerId: Pw
              })
            }, Pw)
          }))
        }), (0, Mw.jsxs)("div", {
          className: "CubeWarfareSideText",
          children: [(0, Mw.jsx)("div", {
            className: "CubeWarfareSideName",
            children: (0, Mw.jsx)("span", {
              className: "CubeWarfareSideLabel",
              children: Uw.name
            })
          }), (0, Mw.jsx)("div", {
            className: "CubeWarfareSideScore SmallTextBold",
            children: Uw.score
          })]
        }), (0, Mw.jsx)(PP, {
          score: Uw.score,
          target: ww.target
        })]
      });
      return (0, Mw.jsxs)(Mw.Fragment, {
        children: [pw(uw, "Left"), ww.clock, pw(jw, "Right")]
      })
    }

    function wP(ww) {
      var Pw;
      const {
        t: Uw
      } = (0, hw.F)(), Fw = (0, Zw.t)(), Dw = null !== (Pw = ww.second) && void 0 !== Pw ? Pw : ww.spectating || ww.playerCount > 1 ? ww.leader : null;
      return (0, Mw.jsxs)(Mw.Fragment, {
        children: [!ww.spectating && (0, Mw.jsxs)(Vw.d, {
          level: 3,
          surface: "hud",
          className: tw()("CubeWarfareSide", "Left", "Mine", "Ffa"),
          style: {
            "--team": (0, gw.wb)(ww.myTeam)
          },
          children: [(0, Mw.jsx)("span", {
            className: "CubeWarfareYouTag",
            children: Uw("shootingOverlays:you")
          }), (0, Mw.jsxs)("div", {
            className: "CubeWarfareSideText",
            children: [(0, Mw.jsx)("div", {
              className: "CubeWarfareSideName",
              children: (0, Mw.jsx)("span", {
                className: "CubeWarfareSideLabel",
                children: Uw("cubeWarfareHud:rank", {
                  rank: ww.myRank
                })
              })
            }), (0, Mw.jsx)("div", {
              className: "CubeWarfareSideScore SmallTextBold",
              children: ww.myScore
            })]
          }), (0, Mw.jsx)(PP, {
            score: ww.myScore,
            target: ww.target
          })]
        }), ww.clock, null !== Dw && (0, Mw.jsxs)(Vw.d, {
          level: 3,
          surface: "hud",
          className: tw()("CubeWarfareSide", "Right", "Ffa"),
          children: [(0, Mw.jsxs)("div", {
            className: "CubeWarfareSideText",
            children: [(0, Mw.jsxs)("div", {
              className: "CubeWarfareSideName",
              children: [(0, Mw.jsx)("span", {
                className: "CubeWarfareSideLabel",
                children: null !== ww.second ? Uw("cubeWarfareHud:second") : Uw("cubeWarfareHud:leader")
              }), (0, Mw.jsx)("span", {
                className: "CubeWarfareSideWho",
                children: Fw(Dw[1])
              })]
            }), (0, Mw.jsx)("div", {
              className: "CubeWarfareSideScore SmallTextBold",
              children: Dw[2]
            })]
          }), (0, Mw.jsx)(PP, {
            score: Dw[2],
            target: ww.target
          })]
        })]
      })
    }

    function PP(ww) {
      let {
        score: Pw,
        target: Uw
      } = ww;
      return (0, Mw.jsx)("div", {
        className: tw()("CubeWarfareStrip", {
          Progress: Uw > 0
        }),
        children: Uw > 0 && (0, Mw.jsx)("i", {
          style: {
            transform: `scaleX(${Math.min(1,Pw/Uw)})`
          }
        })
      })
    }
    var UP = Uw(41992);
    const FP = (0, Fw.memo)((function(ww) {
      let {
        wire: Pw
      } = ww;
      const {
        isTouchScreen: Uw
      } = (0, yw.p)(["isTouchScreen"]);
      return Uw ? (0, Mw.jsx)("div", {
        className: "CubeWarfarePerkColumnTouch",
        children: (0, Mw.jsx)(DP, {
          wire: Pw,
          touch: !0
        })
      }) : (0, Mw.jsx)(UP.f, {
        placement: "bottomLeft",
        children: (0, Mw.jsx)(DP, {
          wire: Pw
        })
      })
    }));

    function DP(ww) {
      let {
        wire: Pw,
        touch: Uw = !1
      } = ww;
      const {
        t: Fw
      } = (0, hw.F)(), Dw = Pw[11], uw = Pw[12], jw = uw.findIndex((ww => {
        let [, Pw] = ww;
        return Dw < Pw
      }));
      return (0, Mw.jsxs)("div", {
        className: "CubeWarfarePerkColumn",
        children: [(0, Mw.jsxs)("div", {
          className: "CubeWarfarePerkPoints SmallTextBold",
          children: [(0, Mw.jsx)(ew.b, {
            name: "crosshairs"
          }), Dw]
        }), uw.map(((ww, Pw) => {
          let [pw, ow, Lw, Kw, Qw] = ww;
          const hw = Dw >= ow,
            Ew = 0 === Pw ? 0 : uw[Pw - 1][1],
            Zw = hw ? 1 : Pw === jw ? Math.max(0, (Dw - Ew) / (ow - Ew)) : 0;
          return (0, Mw.jsxs)("div", {
            className: tw()("CubeWarfarePerk", {
              Active: Qw,
              Reached: hw,
              Next: Pw === jw
            }),
            children: [(0, Mw.jsxs)(Vw.d, {
              level: 3,
              surface: "hud",
              className: "CubeWarfarePerkTile",
              children: [!hw && (0, Mw.jsx)("div", {
                className: "CubeWarfarePerkFill",
                style: {
                  transform: `scaleY(${Zw})`
                }
              }), (0, Mw.jsx)(ew.b, {
                name: Kw || "lock"
              })]
            }), (0, Mw.jsxs)("div", {
              className: "CubeWarfarePerkText SmallTextBold",
              children: [(0, Mw.jsx)("span", {
                className: "CubeWarfarePerkName",
                children: Lw || Fw("cubeWarfareHud:tier", {
                  tier: pw
                })
              }), (0, Mw.jsxs)("small", {
                children: [hw && Fw(Qw ? "cubeWarfareHud:active" : "cubeWarfareHud:noPerk"), !hw && !Uw && Fw("cubeWarfareHud:toGo", {
                  count: ow - Dw
                }), !hw && Uw && (0, Mw.jsxs)(Mw.Fragment, {
                  children: [(0, Mw.jsx)(ew.b, {
                    name: "crosshairs"
                  }), " ", ow]
                })]
              })]
            })]
          }, pw)
        }))]
      })
    }
    var uP = Uw(66357);
    const jP = ["", "", "cubeWarfareHud:doubleKill", "cubeWarfareHud:tripleKill", "cubeWarfareHud:quadKill", "cubeWarfareHud:rampage"];

    function pP(ww) {
      let {
        store: Pw
      } = ww;
      const Uw = tP((0, qw.f)(Pw, "kill"), 2500),
        Fw = (0, Zw.t)();
      return Uw ? (0, Mw.jsx)(LP, {
        victimName: Fw(Uw.wire[2]),
        headshot: Uw.wire[4],
        killsThisLife: Uw.wire[5],
        gold: Uw.wire[6]
      }, Uw.seq) : null
    }

    function oP(ww) {
      let {
        store: Pw
      } = ww;
      const Uw = tP((0, qw.f)(Pw, "tier"), 3500);
      return Uw ? (0, Mw.jsx)(KP, {
        tier: Uw.wire[1],
        perk: Uw.wire[2],
        icon: Uw.wire[3]
      }, Uw.seq) : null
    }

    function LP(ww) {
      let {
        victimName: Pw,
        headshot: Uw,
        killsThisLife: Fw,
        gold: Dw
      } = ww;
      const {
        t: uw
      } = (0, hw.F)(), jw = jP[Math.min(Fw, jP.length - 1)];
      return (0, Mw.jsxs)("div", {
        className: "CubeWarfareKillPop",
        children: [jw && (0, Mw.jsx)("div", {
          className: "CubeWarfareMultiKill SmallTextBold",
          children: uw(jw)
        }), (0, Mw.jsxs)(Vw.d, {
          level: 3,
          surface: "hud",
          className: "CubeWarfareKillLine SmallTextBold",
          children: [(0, Mw.jsx)("span", {
            className: "CubeWarfareKillTag",
            children: uw("cubeWarfareHud:eliminated")
          }), (0, Mw.jsx)("span", {
            className: "CubeWarfareKillName",
            children: Pw
          })]
        }), (0, Mw.jsxs)("div", {
          className: "CubeWarfareKillRewards",
          children: [Dw > 0 && (0, Mw.jsxs)(Vw.d, {
            as: "span",
            level: 3,
            surface: "hud",
            className: "CubeWarfareReward Gold SmallTextBold",
            children: [`+${Dw}`, (0, Mw.jsx)(ew.b, {
              name: "coins",
              className: "CubeWarfareCoin"
            })]
          }), Uw && (0, Mw.jsxs)(Vw.d, {
            as: "span",
            level: 3,
            surface: "hud",
            className: "CubeWarfareReward Headshot SmallTextBold",
            children: [(0, Mw.jsx)(ew.b, {
              name: "crosshairs"
            }), uw("shootingOverlays:headshot")]
          })]
        })]
      })
    }

    function KP(ww) {
      let {
        tier: Pw,
        perk: Uw,
        icon: Fw
      } = ww;
      const {
        t: Dw
      } = (0, hw.F)();
      return (0, Mw.jsxs)(Vw.d, {
        level: 3,
        surface: "hud",
        className: "CubeWarfareTierBanner",
        children: [(0, Mw.jsx)(Vw.d, {
          level: 3,
          className: "CubeWarfareTierIcon",
          children: (0, Mw.jsx)(ew.b, {
            name: Fw || "crosshairs"
          })
        }), (0, Mw.jsxs)("div", {
          children: [(0, Mw.jsx)("div", {
            className: "CubeWarfareTierTitle",
            children: Dw("cubeWarfareHud:tierReached", {
              tier: Pw
            })
          }), (0, Mw.jsx)("div", {
            className: "CubeWarfareTierPerk SmallTextBold",
            children: Uw ? Dw("cubeWarfareHud:perkActive", {
              perk: Uw
            }) : Dw("cubeWarfareHud:noPerk")
          })]
        })]
      })
    }

    function tP(ww, Pw) {
      return (0, uP.c)(ww ? ww.at + Pw : 0), ww && performance.now() - ww.at < Pw ? ww : null
    }
    var eP = Uw(4325);

    function QP() {
      var ww, Pw;
      const Uw = null === (ww = (0, eP.n)("currencyAmounts")) || void 0 === ww || null === (Pw = ww.gold) || void 0 === Pw ? void 0 : Pw.amount,
        [Dw, uw] = (0, Fw.useState)(0),
        jw = (0, Fw.useRef)(Uw);
      return (0, Fw.useEffect)((() => {
        void 0 !== Uw && void 0 !== jw.current && Uw > jw.current && uw((ww => ww + 1)), jw.current = Uw
      }), [Uw]), void 0 === Uw ? null : (0, Mw.jsx)(UP.f, {
        placement: "statBars",
        children: (0, Mw.jsxs)(Vw.d, {
          level: 3,
          surface: "hud",
          className: tw()("CubeWarfareWallet SmallTextBold", {
            Bump: Dw > 0
          }),
          children: [(0, Mw.jsx)(ew.b, {
            name: "coins",
            className: "CubeWarfareCoin"
          }), Uw]
        }, Dw)
      })
    }

    function hP(ww) {
      let {
        endsAt: Pw
      } = ww;
      return 0 === Pw ? null : (0, Mw.jsx)(ZP, {
        endsAt: Pw
      }, Pw)
    }

    function EP(ww) {
      let {
        endsAt: Pw
      } = ww;
      return (0, uP.c)(Pw), Pw <= performance.now() ? null : (0, Mw.jsx)("div", {
        className: "CubeWarfareProtectionEdge"
      })
    }

    function ZP(ww) {
      let {
        endsAt: Pw
      } = ww;
      const {
        t: Uw
      } = (0, hw.F)(), [Dw] = (0, Fw.useState)((() => Math.max(0, Pw - performance.now())));
      return (0, uP.c)(Pw), Pw <= performance.now() ? null : (0, Mw.jsxs)(Vw.d, {
        level: 3,
        surface: "hud",
        className: "CubeWarfareProtection",
        children: [(0, Mw.jsx)(ew.b, {
          name: "shield-halved",
          className: "CubeWarfareProtectionIcon"
        }), (0, Mw.jsxs)("div", {
          className: "CubeWarfareProtectionText SmallTextBold",
          children: [Uw("cubeWarfareHud:spawnProtected"), (0, Mw.jsx)("small", {
            children: Uw("cubeWarfareHud:spawnProtectedHint")
          })]
        }), (0, Mw.jsx)("div", {
          className: "CubeWarfareProtectionDrain",
          style: {
            "--cubeWarfareDrainMs": `${Dw}ms`
          }
        })]
      })
    }
    var gP = Uw(66351),
      WP = Uw(2590);
    const nP = ww => {
      var Pw;
      const Uw = null === (Pw = ww.attributes.customAttributes) || void 0 === Pw ? void 0 : Pw.shotsLeft;
      return "number" === typeof Uw && ww.clipSize ? (0, Mw.jsx)(sP, {
        item: ww,
        shotsLeft: Uw,
        clipSize: ww.clipSize
      }) : null
    };

    function sP(ww) {
      let {
        item: Pw,
        shotsLeft: Uw,
        clipSize: Dw
      } = ww;
      const {
        t: uw
      } = (0, hw.F)(), jw = function(ww, Pw, Uw) {
        const [Dw, uw] = (0, Fw.useState)(null), jw = (0, Fw.useRef)(ww), pw = (0, Fw.useRef)(0);
        return (0, Rw.i)("middleScreenBarInitiate", (ww => {
          let {
            duration: Uw
          } = ww;
          Uw >= 400 && jw.current < Pw && uw({
            key: ++pw.current,
            ms: Uw
          })
        })), (0, Rw.i)("middleScreenBarRemove", (() => {
          uw(null)
        })), (0, Fw.useEffect)((() => {
          const Pw = ww > jw.current;
          jw.current = ww, Pw && uw(null)
        }), [ww]), (0, Fw.useEffect)((() => {
          uw(null)
        }), [Uw]), (0, Fw.useEffect)((() => {
          if (!Dw) return;
          const ww = window.setTimeout((() => {
            uw(null)
          }), Dw.ms);
          return () => {
            window.clearTimeout(ww)
          }
        }), [Dw]), Dw
      }(Uw, Dw, Pw.instance), pw = Uw <= Math.ceil(.25 * Dw);
      return (0, Mw.jsx)(UP.f, {
        placement: "statBars",
        children: (0, Mw.jsxs)(Vw.d, {
          level: 3,
          surface: "hud",
          className: tw()("CubeWarfareAmmo", {
            Low: pw,
            Reloading: null !== jw
          }),
          children: [null === jw && (0, Mw.jsxs)(Mw.Fragment, {
            children: [(0, Mw.jsx)("span", {
              className: "CubeWarfareAmmoMag SmallTextBold",
              children: Uw
            }), (0, Mw.jsx)("span", {
              className: "CubeWarfareAmmoClip SmallTextBold",
              children: `/ ${Dw}`
            })]
          }), null !== jw && (0, Mw.jsxs)("span", {
            className: "CubeWarfareAmmoReloading SmallTextBold",
            children: [uw("cubeWarfareHud:reloading"), (0, Mw.jsx)("i", {
              className: "CubeWarfareAmmoReloadBar",
              style: {
                "--cubeWarfareReloadMs": `${jw.ms}ms`
              }
            }, jw.key)]
          }), (0, Mw.jsx)("span", {
            className: "CubeWarfareAmmoGun",
            children: (0, Mw.jsx)(Jw.e, {
              itemName: Pw.name,
              amount: 0,
              gunTransform: "none"
            })
          }), pw && null === jw && (0, Mw.jsx)(WP.e, {
            noaAction: "ReloadGun",
            className: "CubeWarfareAmmoKey",
            padHidesKey: !0
          })]
        })
      })
    }

    function aP(ww) {
      let {
        store: Pw
      } = ww;
      const Uw = (0, qw.f)(Pw, "hud"),
        Dw = (0, qw.f)(Pw, "leaderboard"),
        uw = (0, Zw.p)();
      ! function(ww) {
        (0, Fw.useEffect)((() => {
          const Pw = (0, Ow.o)({
              headshot: (Pw, Uw) => {
                var Fw;
                const Dw = performance.now(),
                  uw = ww.get("killfeed").findLast((ww => {
                    let {
                      at: Fw,
                      wire: uw
                    } = ww;
                    return uw[0] === Pw && uw[1] === Uw && Dw - Fw < 3e3
                  }));
                return null !== (Fw = null === uw || void 0 === uw ? void 0 : uw.wire[3]) && void 0 !== Fw && Fw
              },
              streakLabel: ww => `\xd7${ww}`
            }),
            Uw = (0, Ow.n)(nP);
          return () => {
            Pw(), Uw()
          }
        }), [ww])
      }(Pw);
      const jw = Uw.wire;
      if (!jw || "match" !== jw[1] || uw) return null;
      const pw = !jw[7];
      return (0, Mw.jsxs)("div", {
        className: "CubeWarfareHud",
        children: [(0, Mw.jsx)(Iw, {
          wire: jw,
          endsAt: Uw.endsAt,
          leaderboard: Dw
        }), pw && (0, Mw.jsxs)(Mw.Fragment, {
          children: [(0, Mw.jsx)(FP, {
            wire: jw
          }), (0, Mw.jsx)(AP, {
            store: Pw,
            protectionEndsAt: Uw.spawnProtectionEndsAt
          }), (0, Mw.jsx)(QP, {}), (0, Mw.jsx)(EP, {
            endsAt: Uw.spawnProtectionEndsAt
          })]
        })]
      })
    }

    function AP(ww) {
      let {
        store: Pw,
        protectionEndsAt: Uw
      } = ww;
      const {
        isTouchScreen: Fw
      } = (0, yw.p)(["isTouchScreen"]), Dw = (0, Rw.m)("aimingOverlay", "none"), uw = (0, Mw.jsx)(hP, {
        endsAt: Uw
      }), jw = (0, Mw.jsx)(oP, {
        store: Pw
      }), pw = (0, Mw.jsx)(pP, {
        store: Pw
      });
      if (!Fw) return (0, Mw.jsxs)(gP.d, {
        place: "OverHotbar",
        children: [uw, jw, pw]
      });
      const ow = "sniper" === Dw;
      return (0, Mw.jsxs)(Mw.Fragment, {
        children: [(0, Mw.jsxs)(gP.d, {
          place: "AboveCrosshair",
          hidden: ow,
          children: [uw, pw]
        }), (0, Mw.jsx)(gP.d, {
          place: "BelowCrosshair",
          hidden: ow,
          children: jw
        })]
      })
    }
    var lP = Uw(66369),
      dP = Uw(459),
      HP = Uw(1392),
      qP = Uw(1943),
      MP = Uw(66376),
      mP = Uw(66364);

    function fP(ww) {
      var Pw;
      let {
        store: Uw,
        variation: Fw,
        state: Dw
      } = ww;
      const {
        t: uw
      } = (0, hw.F)(), jw = (0, qw.f)(Uw, "death"), pw = (0, qw.f)(Uw, "leaderboard"), ow = (0, Zw.t)(), Lw = (0, mP.f)(jw, Dw.alive), [, Kw, tw, Qw, Ew, gw, sw, aw, Aw] = null !== Lw && void 0 !== Lw ? Lw : [], lw = "player" === Kw && "" !== tw, dw = null === (Pw = pw.find((ww => ww[0] === tw))) || void 0 === Pw ? void 0 : Pw[2];
      return (0, Mw.jsxs)("div", {
        className: "ShootingDeathCard MatchDeathCard",
        style: {
          "--team": lw && dw ? nw(dw, Fw) : void 0
        },
        children: [(0, Mw.jsx)(MP.b, {
          killerId: lw && null !== tw && void 0 !== tw ? tw : null,
          eyebrow: lw && uw(`${Ww}killedBy`),
          title: lw ? ow(null !== Qw && void 0 !== Qw ? Qw : "") : uw(BP(Kw)),
          detail: Ew && (0, Mw.jsxs)(Mw.Fragment, {
            children: [(0, Mw.jsx)("span", {
              className: "ShootingDeathGun",
              children: (0, Mw.jsx)(Jw.e, {
                itemName: Ew,
                amount: 0,
                gunTransform: "none"
              })
            }), (0, Mw.jsx)("span", {
              children: Ew
            }), gw && (0, Mw.jsxs)("span", {
              className: "ShootingDeathHeadshot",
              children: [(0, Mw.jsx)(ew.b, {
                name: "crosshairs"
              }), " ", uw(`${Ww}headshot`)]
            })]
          }),
          state: Dw
        }), Lw && (0, Mw.jsxs)("div", {
          className: "ShootingDeathLife",
          children: [(0, Mw.jsx)(Zw.i, {
            surface: "card",
            value: String(sw),
            label: uw(`${Ww}killsThisLife`)
          }), (0, Mw.jsx)(Zw.i, {
            surface: "card",
            icon: (0, Mw.jsx)(ew.b, {
              name: "crosshairs"
            }),
            value: String(aw),
            label: uw(`${Ww}streakPoints`)
          }), (0, Mw.jsx)(Zw.i, {
            surface: "card",
            icon: (0, Mw.jsx)(ew.b, {
              name: "coins"
            }),
            value: `+${Aw}`,
            label: uw(`${Ww}goldEarned`),
            gold: !0
          })]
        }), (0, Mw.jsxs)("div", {
          className: "ShootingDeathActions",
          children: [(0, Mw.jsx)(qP.g, {
            className: "ShootingDeathLoadout",
            onClick: () => {
              HP.b.openPage(dP.p.SHOP)
            },
            touchPressOn: "pointerup",
            children: (0, Mw.jsxs)("span", {
              className: "ShootingDeathLoadoutText",
              children: [uw(`${Ww}changeLoadout`), (0, Mw.jsx)(WP.e, {
                noaAction: "OpenShop",
                padHidesKey: !0
              })]
            })
          }), (0, Mw.jsx)("div", {
            className: "ShootingDeathStatus FullyFancyText",
            children: Dw.status
          })]
        })]
      })
    }

    function BP(ww) {
      switch (ww) {
        case "self":
          return `${Ww}diedSelf`;
        case "void":
          return `${Ww}diedVoid`;
        default:
          return "respawnPage:youDied"
      }
    }
    var zP = Uw(2683);
    const YP = [1, 0, 2],
      SP = [`${Ww}place1`, `${Ww}place2`, `${Ww}place3`],
      iP = [`${Ww}place1Short`, `${Ww}place2Short`, `${Ww}place3Short`],
      kP = {
        streak: `${Ww}reasonTimeUp_streak`,
        diamonds: `${Ww}reasonTimeUp_diamonds`,
        kills: `${Ww}reasonTimeUp_kills`
      },
      xP = {
        streak: null,
        diamonds: `${Ww}reasonTarget_diamonds`,
        kills: `${Ww}reasonTarget_kills`
      };

    function GP(ww) {
      let {
        store: Pw
      } = ww;
      const Uw = (0, qw.f)(Pw, "roundEnd"),
        Fw = (0, qw.f)(Pw, "hud").wire,
        Dw = (0, zP.i)("localPlayerAlive"),
        uw = (0, Qw.f)(Uw.lobbyAt),
        jw = (0, Zw.p)();
      return "roundEnd" !== Uw.wire[0] || !Fw || !Dw || uw <= 0 || jw ? null : (0, Mw.jsx)(vP, {
        wire: Uw.wire,
        hud: Fw,
        lobbyAt: Uw.lobbyAt,
        secondsLeft: uw
      }, Uw.lobbyAt)
    }
    const vP = (0, Fw.memo)((function(ww) {
      let {
        wire: Pw,
        hud: Uw,
        lobbyAt: Dw,
        secondsLeft: uw
      } = ww;
      const {
        t: jw
      } = (0, hw.F)(), [pw] = (0, Fw.useState)((() => Math.max(0, Dw - performance.now()))), ow = (0, Zw.t)(), [, Lw, Kw, Qw, , Ew, gw, nw, Aw, lw, , dw, qw, mw, fw, Bw, zw, Yw] = Pw, [, , Sw, iw, , kw, xw, Gw] = Uw, vw = "tdm" === Sw, Cw = ww => ww === xw ? jw(`${Ww}teamYours`, {
        team: jw(aw[ww])
      }) : jw(aw[ww]);
      return (0, Mw.jsxs)("div", {
        className: tw()("ShootingResults", "win" === Lw ? "Won" : "Lost"),
        style: {
          "--lobbyMs": `${Yw}ms`,
          "--lobbyElapsedMs": `${Math.max(0,Yw-pw)}ms`
        },
        children: [(0, Mw.jsx)(Zw.g, {
          children: CP(jw, Pw, vw, Gw, ow)
        }), (0, Mw.jsxs)("div", {
          className: "ShootingResultsScore FullyFancyText",
          children: [vw && (0, Mw.jsxs)(Mw.Fragment, {
            children: [(0, Mw.jsx)("span", {
              className: "ShootingResultsTeam",
              children: Cw("Red")
            }), (0, Mw.jsx)("b", {
              style: sw("Red", "tdm"),
              children: nw
            }), (0, Mw.jsx)("span", {
              className: "ShootingResultsDash",
              children: "\u2013"
            }), (0, Mw.jsx)("b", {
              style: sw("Blue", "tdm"),
              children: Aw
            }), (0, Mw.jsx)("span", {
              className: "ShootingResultsTeam",
              children: Cw("Blue")
            })]
          }), !vw && ("win" === Lw || "" !== Ew) && (0, Mw.jsxs)(Mw.Fragment, {
            children: [(0, Mw.jsx)("span", {
              className: "ShootingResultsTeam",
              children: "win" === Lw ? jw(`${Ww}youWonWith`) : jw(`${Ww}playerWonWith`, {
                name: ow(Ew)
              })
            }), (0, Mw.jsx)("b", {
              style: sw(Qw, "ffa"),
              children: lw
            })]
          })]
        }), (0, Mw.jsx)("div", {
          className: "ShootingResultsWhy SmallTextBold",
          children: yP(jw, gw, vw, Hw(iw), kw)
        }), dw.length > 0 && (0, Mw.jsx)("div", {
          className: "ShootingResultsPodium",
          children: YP.filter((ww => ww < dw.length)).map((ww => (0, Mw.jsx)(RP, {
            entry: dw[ww],
            place: ww,
            mvp: dw[ww][0] === qw,
            tdm: vw
          }, ww)))
        }), !Gw && (0, Mw.jsxs)("div", {
          className: "ShootingResultsYou",
          children: [(0, Mw.jsx)(Zw.i, {
            surface: "hud",
            value: String(mw),
            label: jw(`${Ww}kills`)
          }), (0, Mw.jsx)(Zw.i, {
            surface: "hud",
            value: String(fw),
            label: jw(`${Ww}deaths`)
          }), (0, Mw.jsx)(Zw.i, {
            surface: "hud",
            icon: (0, Mw.jsx)(ew.b, {
              name: "crosshairs"
            }),
            value: String(Bw),
            label: jw(`${Ww}bestStreak`)
          }), (0, Mw.jsx)(Zw.i, {
            surface: "hud",
            icon: (0, Mw.jsx)(ew.b, {
              name: "coins"
            }),
            value: `+${zw}`,
            label: jw(`${Ww}goldEarned`),
            gold: !0
          })]
        }), (0, Mw.jsxs)("div", {
          className: "ShootingResultsNext SmallTextBold",
          children: [(0, Mw.jsx)("span", {
            children: jw(`${Ww}backToLobby`, {
              seconds: String(uw)
            })
          }), (0, Mw.jsx)("span", {
            className: "ShootingResultsBar",
            children: (0, Mw.jsx)("i", {})
          })]
        })]
      })
    }));

    function CP(ww, Pw, Uw, Fw, Dw) {
      const [, uw, jw, pw, , ow] = Pw;
      return Fw && Uw ? ww(`${Ww}teamWins`, {
        team: lw(pw) ? ww(aw[pw]) : pw
      }) : Fw ? "" === ow ? ww(`${Ww}matchOver`) : ww(`${Ww}playerWins`, {
        name: Dw(ow)
      }) : "win" === uw ? ww(`${Ww}victory`) : Uw || 0 === jw ? ww(`${Ww}defeat`) : jw <= SP.length ? ww(SP[jw - 1]) : ww(`${Ww}placeNth`, {
        place: String(jw)
      })
    }

    function yP(ww, Pw, Uw, Fw, Dw) {
      switch (Pw) {
        case "timeUp":
          return ww(kP[Fw]);
        case "target": {
          const Pw = xP[Fw];
          return Pw && Dw > 0 ? ww(Pw, {
            target: String(Dw)
          }) : ww(`${Ww}reasonTarget`)
        }
        case "lastTeam":
          return ww(Uw ? `${Ww}reasonLastTeam` : `${Ww}reasonLastPlayer`)
      }
    }

    function RP(ww) {
      let {
        entry: Pw,
        place: Uw,
        mvp: Fw,
        tdm: Dw
      } = ww;
      const {
        t: uw
      } = (0, hw.F)(), jw = (0, Zw.t)(), [pw, ow, Lw, Kw, Qw] = Pw, Ew = (0, Zw.l)();
      return (0, Mw.jsxs)(Vw.d, {
        level: 3,
        surface: "page",
        className: tw()("ShootingPodiumCard", `Place${Uw+1}`, {
          Mvp: Fw,
          Mine: pw === Ew,
          Team: Dw
        }),
        style: Dw ? sw(Lw, "tdm") : void 0,
        children: [Fw && (0, Mw.jsx)("span", {
          className: "ShootingPodiumCrown",
          children: (0, Mw.jsx)(ew.b, {
            name: "crown"
          })
        }), (0, Mw.jsx)("div", {
          className: "ShootingPodiumHead",
          children: (0, Mw.jsx)(Zw.c, {
            playerId: pw
          })
        }), (0, Mw.jsxs)("div", {
          className: "ShootingPodiumPlace SmallTextBold",
          children: [uw(iP[Uw]), Fw && ` \xb7 ${uw(`${Ww}mvp`)}`]
        }), (0, Mw.jsx)("div", {
          className: "ShootingPodiumName SmallTextBold",
          children: jw(ow)
        }), (0, Mw.jsx)("div", {
          className: "ShootingPodiumStats SmallTextBold",
          children: uw(`${Ww}podiumStats`, {
            kills: String(Kw),
            score: String(Qw)
          })
        })]
      })
    }

    function OP(ww) {
      var Pw, Uw;
      let {
        store: Dw,
        variation: uw
      } = ww;
      const pw = "lobby" !== (null !== (Pw = null === (Uw = (0, qw.f)(Dw, "hud").wire) || void 0 === Uw ? void 0 : Uw[1]) && void 0 !== Pw ? Pw : "lobby");
      return (0, lP.c)(pw), (0, Fw.useEffect)((() => (0, jw.V)((ww => (0, Mw.jsx)(fP, {
        store: Dw,
        variation: uw,
        state: ww
      })))), [Dw, uw]), (0, Mw.jsx)(GP, {
        store: Dw
      })
    }

    function cP(ww) {
      return (0, Mw.jsxs)(Mw.Fragment, {
        children: [(0, Mw.jsx)(aP, {
          ...ww
        }), (0, Mw.jsx)(OP, {
          ...ww
        }), (0, Mw.jsx)(vw, {
          ...ww
        })]
      })
    }
    const TP = "CubeWarfareUi",
      JP = "CubeWarfareFfa",
      VP = function(ww, Pw, Uw, uw) {
        let {
          localPlayerId: Kw
        } = uw;
        const tw = new iw,
          ew = "tdm" === Uw ? "tdm" : "ffa";
        let Qw = null,
          hw = null,
          Ew = null;
        return {
          onCreate: ww => {
            document.body.classList.add(TP), document.body.classList.toggle(JP, "ffa" === ew), hw = new ow.e(ww, Kw), Ew = (0, Lw.h)(ww), Qw = (0, jw.W)((0, Fw.createElement)(Fw.Fragment, null, (0, Fw.createElement)(pw.d, {
              controller: hw
            }), (0, Fw.createElement)(cP, {
              store: tw,
              votes: Ew,
              variation: ew
            })), {
              content: (0, Fw.createElement)(Bw, {
                store: tw,
                variation: ew
              })
            })
          },
          onClose: () => {
            var ww, Pw, Uw;
            document.body.classList.remove(TP, JP), null === (ww = Qw) || void 0 === ww || ww(), Qw = null, null === (Pw = hw) || void 0 === Pw || Pw.dispose(), hw = null, null === (Uw = Ew) || void 0 === Uw || Uw.dispose(), Ew = null
          },
          onAfterRender: (ww, Pw) => {
            var Uw;
            null === (Uw = hw) || void 0 === Uw || Uw.frame(Pw.cameraHeading)
          },
          onReceivedMessageFromServer: (ww, Pw) => {
            if (tw.Gt(ww, Pw), ww === Dw) {
              var Uw;
              const ww = tw.get("lobby").wire;
              null === (Uw = Ew) || void 0 === Uw || Uw.onCards("lobby" === ww[0] ? ww[9] : [])
            }
          }
        }
      }
  },
  66627: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      d: () => uw
    });
    var Fw = Uw(76),
      Dw = Uw(1428);
    const uw = (0, Fw.memo)((function(ww) {
      let {
        controller: Pw
      } = ww;
      return (0, Dw.jsxs)("div", {
        className: "DamageFeedback",
        ref: Pw.bindElement,
        children: [(0, Dw.jsx)("div", {
          className: "DamageFeedbackLow",
          children: (0, Dw.jsx)("div", {
            className: "DamageFeedbackShade"
          })
        }), (0, Dw.jsx)("div", {
          className: "DamageFeedbackArcs"
        })]
      })
    }))
  },
  66624: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      e: () => Lw
    });
    var Fw = Uw(4332),
      Dw = Uw(25);
    const uw = "DamageFeedbackArcsShown",
      jw = "DamageFeedbackLowShown",
      pw = .45,
      ow = .2;
    class Lw {
      constructor(ww, Pw) {
        let {
          arcs: Uw = !0,
          edgeGlow: Fw = !0,
          lowHealthShade: uw = !0,
          enabled: jw = !0
        } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        this.api = ww, this.localPlayerId = Pw, this.root = null, this.lowLayer = null, this.arcLayer = null, this.arcs = [], this.flashes = [], this.lastHealthPool = null, this.lastDrop = {
          frac: 0,
          at: -1 / 0
        }, this.maxHealth = null, this.ku = 1, this.dead = !1, this.enabled = void 0, this.parts = void 0, this.cameraHeading = 0, this.token = void 0, this.readHealth = NaN, this.readShield = NaN, this.readMaxHealth = NaN, this.readWatching = void 0, this.bindElement = ww => {
          var Pw, Uw;
          this.clearHits(), this.root = ww, this.lowLayer = null !== (Pw = null === ww || void 0 === ww ? void 0 : ww.querySelector(".DamageFeedbackLow")) && void 0 !== Pw ? Pw : null, this.arcLayer = null !== (Uw = null === ww || void 0 === ww ? void 0 : ww.querySelector(".DamageFeedbackArcs")) && void 0 !== Uw ? Uw : null, this.showRoot(), this.drawLow()
        }, this.parts = {
          arcs: Uw,
          edgeGlow: Fw,
          lowHealthShade: uw
        }, this.enabled = jw, this.token = Dw.l.subscribe("damagedByOtherPlayer", (ww => {
          let {
            direction: Pw,
            Su: Uw
          } = ww;
          this.onHurt(Pw, Uw)
        })), this.syncHealth(), this.showBodyClasses()
      }
      XM(ww) {
        ww !== this.enabled && (this.enabled = ww, this.showBodyClasses(), ww || this.clearHits(), this.showRoot())
      }
      frame(ww) {
        this.syncHealth(), this.cameraHeading = ww;
        for (const Pw of this.arcs) this.drawArcAngle(Pw)
      }
      dispose() {
        Dw.l.unsubscribe(this.token), this.clearHits(), document.body.classList.remove(uw, jw)
      }
      showBodyClasses() {
        document.body.classList.toggle(uw, this.enabled && this.parts.arcs), document.body.classList.toggle(jw, this.enabled && this.parts.lowHealthShade)
      }
      showRoot() {
        this.root && (this.root.style.display = this.enabled ? "" : "none")
      }
      syncHealth() {
        var ww;
        const Pw = this.api.getClientOption(this.localPlayerId, "_spectatorHud"),
          Uw = null !== (ww = null === Pw || void 0 === Pw ? void 0 : Pw.watchingId) && void 0 !== ww ? ww : null;
        Uw !== this.readWatching && (void 0 !== this.readWatching && (this.readHealth = NaN, this.lastHealthPool = null, this.lastDrop = {
          frac: 0,
          at: -1 / 0
        }, this.clearHits()), this.readWatching = Uw);
        const Dw = (0, Fw.f)(Pw, "_health", this.api.getClientOption(this.localPlayerId, "_health")),
          uw = (0, Fw.f)(Pw, "_shield", this.api.getClientOption(this.localPlayerId, "_shield")),
          jw = (0, Fw.f)(Pw, "_totalMaxHealth", this.api.getClientOption(this.localPlayerId, "_totalMaxHealth"));
        if (Object.is(Dw, this.readHealth) && Object.is(uw, this.readShield) && Object.is(jw, this.readMaxHealth)) return;
        if (this.readHealth = Dw, this.readShield = uw, this.readMaxHealth = jw, null === Dw || void 0 === Dw || !jw) return this.lastHealthPool = null, this.maxHealth = null, this.ku = 1, this.dead = !1, void this.drawLow();
        const pw = Dw + (null !== uw && void 0 !== uw ? uw : 0);
        if (null !== this.lastHealthPool && pw < this.lastHealthPool) {
          const ww = performance.now(),
            Pw = (this.lastHealthPool - pw) / jw;
          this.lastDrop = ww - this.lastDrop.at < 300 ? {
            frac: this.lastDrop.frac + Pw,
            at: this.lastDrop.at
          } : {
            frac: Pw,
            at: ww
          }
        }
        this.dead = Dw <= 0, this.dead && this.clearHits(), this.lastHealthPool = pw, this.maxHealth = jw, this.ku = Dw > 0 ? Dw / jw : 1, this.drawLow()
      }
      onHurt(ww, Pw) {
        if (this.syncHealth(), this.dead || !this.enabled) return;
        const Uw = Math.min(1, this.takeDamageFrac(Pw) / .3);
        null !== ww && this.parts.arcs && this.showArc(ww, Uw), this.parts.edgeGlow && this.flashEdge(null === ww ? null : ww - this.cameraHeading, .4 + .6 * Uw)
      }
      takeDamageFrac(ww) {
        if (void 0 !== ww && this.maxHealth) return ww / this.maxHealth;
        if (performance.now() - this.lastDrop.at >= 300) return .12;
        const {
          frac: Pw
        } = this.lastDrop;
        return this.lastDrop = {
          frac: 0,
          at: -1 / 0
        }, Pw
      }
      drawLow() {
        if (!this.lowLayer || !this.parts.lowHealthShade) return;
        const ww = tw((pw - this.ku) / .25),
          Pw = tw((ow - this.ku) / .15000000000000002),
          Uw = this.ku < pw;
        this.lowLayer.classList.toggle("Active", Uw), this.lowLayer.classList.toggle("Critical", this.ku < ow), this.lowLayer.style.opacity = String(Uw ? .55 + .3 * ww + .15 * Pw : 0)
      }
      showArc(ww, Pw) {
        var Uw, Fw;
        if (!this.arcLayer) return;
        let Dw = this.arcs.find((Pw => Kw(Pw.direction, ww) < .6));
        if (!Dw) {
          const Pw = document.createElement("div");
          Pw.className = "DamageFeedbackArc", Pw.appendChild(document.createElement("div")).className = "DamageFeedbackArcBand", this.arcLayer.appendChild(Pw), Dw = {
            element: Pw,
            direction: ww,
            drawnAngle: null,
            fade: null,
            pop: null
          }, this.arcs.push(Dw)
        }
        Dw.direction = ww, this.drawArcAngle(Dw);
        const uw = Dw.fade ? Number(getComputedStyle(Dw.element).opacity) : 0;
        null === (Uw = Dw.fade) || void 0 === Uw || Uw.cancel(), null === (Fw = Dw.pop) || void 0 === Fw || Fw.cancel(), Dw.element.style.opacity = "1";
        const jw = Dw.element.animate([{
          opacity: uw
        }, {
          opacity: 1
        }], 144);
        Dw.fade = jw, Dw.pop = Dw.element.animate([{
          scale: 1.1 + (1.16 - 1.1) * Pw
        }, {
          scale: 1
        }], {
          duration: 160,
          easing: "cubic-bezier(0.2, 0.7, 0.3, 1)"
        });
        const pw = Dw;
        jw.onfinish = () => {
          if (pw.fade !== jw) return;
          const ww = pw.element.animate([{
            opacity: 1
          }, {
            opacity: 0
          }], {
            delay: 936,
            duration: 864,
            easing: "cubic-bezier(0.4, 0, 0.7, 1)",
            fill: "forwards"
          });
          ww.startTime = jw.startTime, pw.fade = ww, ww.onfinish = () => {
            pw.fade === ww && (pw.element.remove(), ew(this.arcs, pw))
          }
        }
      }
      drawArcAngle(ww) {
        const Pw = ww.direction - this.cameraHeading;
        (null === ww.drawnAngle || Math.abs(Pw - ww.drawnAngle) > .005) && (ww.drawnAngle = Pw, ww.element.style.rotate = `${Pw}rad`)
      }
      flashEdge(ww, Pw) {
        var Uw, Fw, Dw;
        if (!this.root) return;
        let uw = this.flashes.find((Pw => null === Pw.angle || null === ww ? Pw.angle === ww : Kw(Pw.angle, ww) < .5));
        if (!uw) {
          const Pw = document.createElement("div");
          Pw.className = "DamageFeedbackFlash";
          const Uw = Pw.appendChild(document.createElement("div"));
          Uw.className = "DamageFeedbackFlashGlow", this.root.insertBefore(Pw, this.arcLayer), uw = {
            element: Pw,
            glow: Uw,
            angle: ww,
            level: 0,
            animation: null
          }, this.flashes.push(uw)
        }
        const jw = null === (Uw = uw.animation) || void 0 === Uw || null === (Fw = Uw.effect) || void 0 === Fw ? void 0 : Fw.getComputedTiming().progress,
          pw = null === jw || void 0 === jw ? 0 : uw.level * (1 - jw);
        uw.level = Math.min(1, Math.max(Pw, pw + .6 * Pw)), uw.angle = ww;
        const {
          x: ow,
          y: Lw,
          rx: tw,
          ry: Qw
        } = function(ww, Pw) {
          const Uw = window.innerWidth,
            Fw = window.innerHeight;
          if (null === ww) return {
            x: Uw / 2,
            y: Fw / 2,
            rx: 0,
            ry: 0
          };
          const Dw = Math.sin(ww),
            uw = -Math.cos(ww),
            jw = Uw / 2 / Math.max(1e-6, Math.abs(Dw)),
            pw = Fw / 2 / Math.max(1e-6, Math.abs(uw)),
            ow = Math.min(jw, pw),
            Lw = Math.round(Uw / 2 + Dw * ow),
            Kw = Math.round(Fw / 2 + uw * ow),
            tw = Fw / 100 * (.85 + .25 * Pw),
            ew = jw <= pw,
            Qw = Math.round((ew ? 30 : 74) * tw),
            hw = Math.round((ew ? 58 : 26) * tw);
          return {
            x: Lw,
            y: Kw,
            rx: Qw,
            ry: hw
          }
        }(ww, uw.level), {
          style: hw
        } = uw.glow;
        uw.glow.classList.toggle("Everywhere", null === ww), hw.setProperty("--glowX", `${ow}px`), hw.setProperty("--glowY", `${Lw}px`), hw.setProperty("--glowRx", `${tw}px`), hw.setProperty("--glowRy", `${Qw}px`), uw.element.style.transformOrigin = `${ow}px ${Lw}px`, null === (Dw = uw.animation) || void 0 === Dw || Dw.cancel();
        const Ew = uw.element.animate([{
          opacity: 0,
          scale: .82,
          easing: "cubic-bezier(0.2, 0.8, 0.3, 1)"
        }, {
          opacity: uw.level,
          scale: 1,
          offset: .12,
          easing: "linear"
        }, {
          opacity: .8 * uw.level,
          offset: .38,
          easing: "cubic-bezier(0.4, 0, 0.7, 1)"
        }, {
          opacity: 0,
          scale: .92
        }], {
          duration: 520 + 180 * uw.level
        });
        uw.animation = Ew;
        const Zw = uw;
        Ew.onfinish = () => {
          Zw.animation === Ew && (Zw.element.remove(), ew(this.flashes, Zw))
        }
      }
      clearHits() {
        for (const Fw of this.arcs) {
          var ww, Pw;
          null === (ww = Fw.fade) || void 0 === ww || ww.cancel(), Fw.fade = null, null === (Pw = Fw.pop) || void 0 === Pw || Pw.cancel(), Fw.element.remove()
        }
        this.arcs.length = 0;
        for (const Fw of this.flashes) {
          var Uw;
          null === (Uw = Fw.animation) || void 0 === Uw || Uw.cancel(), Fw.element.remove()
        }
        this.flashes.length = 0
      }
    }

    function Kw(ww, Pw) {
      return Math.abs(Math.atan2(Math.sin(ww - Pw), Math.cos(ww - Pw)))
    }

    function tw(ww) {
      return Math.max(0, Math.min(1, ww))
    }

    function ew(ww, Pw) {
      const Uw = ww.indexOf(Pw); - 1 !== Uw && ww.splice(Uw, 1)
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);