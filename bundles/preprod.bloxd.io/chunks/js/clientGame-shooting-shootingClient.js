export const id = 32;
export const ids = [32];
export const modules = {
  64755: (TT, wT, NT) => {
    NT.r(wT), NT.d(wT, {
      default: () => Jw
    });
    var dT = NT(78);
    const yT = "shootingLobby",
      rT = {
        Red: "#ee6f6f",
        Blue: "#5899f1"
      };
    var xT = NT(4103),
      YT = NT(64483),
      GT = NT(64475),
      oT = NT(64140),
      VT = NT(1318),
      hT = NT.n(VT),
      mT = NT(1763),
      WT = NT(40498),
      BT = NT(1414),
      FT = NT(64148),
      RT = NT(64150),
      ST = NT(433);
    const AT = "shootingOverlays:";

    function DT(TT, wT) {
      var NT;
      return "tdm" === wT && kT(TT) ? rT[TT] : null !== (NT = (0, ST.Ab)(TT)) && void 0 !== NT ? NT : "#ffffff"
    }

    function MT(TT, wT) {
      return {
        "--team": DT(TT, wT)
      }
    }
    const uT = {
        Red: `${AT}teamRed`,
        Blue: `${AT}teamBlue`
      },
      fT = {
        diamonds: `${AT}mutation_diamonds`,
        explosives: `${AT}mutation_explosives`,
        gungame: `${AT}mutation_gungame`
      };

    function kT(TT) {
      return Object.hasOwn(rT, TT)
    }
    const XT = {
      normal: "streak",
      explosives: "streak",
      diamonds: "diamonds",
      gungame: "kills"
    };

    function UT(TT) {
      return XT[TT]
    }
    var lT = NT(64154),
      bT = NT(1513);
    const gT = ["Red", "Blue"],
      eT = {
        streak: `${AT}scoreIs_streak`,
        diamonds: `${AT}scoreIs_diamonds`,
        kills: `${AT}scoreIs_kills`
      };

    function LT(TT) {
      var wT;
      let {
        store: NT,
        variation: dT
      } = TT;
      const {
        t: yT
      } = (0, BT.G)(), rT = (0, lT.d)(NT, "leaderboard"), xT = (0, lT.d)(NT, "hud"), [, YT = "lobby", , GT = "normal", , , oT = "", , , VT = null] = null !== (wT = xT.wire) && void 0 !== wT ? wT : [], ST = (0, WT.i)("match" === YT ? xT.endsAt : 0), DT = (0, RT.g)(), MT = "tdm" === dT, kT = "normal" === GT ? null : fT[GT], XT = "Blue" === oT ? [...gT].reverse() : gT, LT = TT => "tdm" !== (null === VT || void 0 === VT ? void 0 : VT[0]) ? 0 : "Red" === TT ? VT[1] : VT[2];
      return (0, bT.jsxs)(FT.g, {
        titleId: "shootingBoardTitle",
        title: yT(MT ? `${AT}teamDeathmatch` : `${AT}freeForAll`),
        className: hT()({
          ShootingBoardFfa: !MT
        }),
        meta: (0, bT.jsxs)(bT.Fragment, {
          children: [kT && (0, bT.jsx)("span", {
            children: yT(kT)
          }), "match" === YT && (0, bT.jsxs)("span", {
            children: [(0, bT.jsx)(mT.d, {
              name: "stopwatch"
            }), " ", (0, WT.b)(ST)]
          })]
        }),
        footer: (0, bT.jsxs)(bT.Fragment, {
          children: [(0, bT.jsx)("span", {
            children: yT(eT[UT(GT)])
          }), (0, bT.jsx)("span", {
            children: yT(`${AT}kdLegend`)
          })]
        }),
        children: [MT && XT.map((TT => (0, bT.jsx)(ET, {
          title: yT(uT[TT]),
          team: {
            id: TT,
            score: LT(TT),
            mine: TT === oT
          },
          rows: rT.filter((wT => wT[2] === TT)),
          localId: DT
        }, TT))), !MT && (0, bT.jsx)(ET, {
          title: yT(`${AT}players`),
          team: null,
          rows: rT,
          localId: DT
        })]
      })
    }

    function ET(TT) {
      let {
        title: wT,
        team: NT,
        rows: dT,
        localId: yT
      } = TT;
      const {
        t: rT
      } = (0, BT.G)(), xT = (0, RT.l)(), YT = [{
        key: "name",
        header: (0, bT.jsxs)("span", {
          className: "MatchBoardTeam",
          children: [(0, bT.jsxs)("span", {
            children: [wT, (null === NT || void 0 === NT ? void 0 : NT.mine) && (0, bT.jsxs)("span", {
              className: "MatchBoardYou",
              children: [" \xb7 ", rT(`${AT}you`)]
            })]
          }), NT && (0, bT.jsx)("b", {
            children: NT.score
          })]
        })
      }, {
        key: "kills",
        header: (0, bT.jsx)("abbr", {
          title: rT(`${AT}kills`),
          children: rT(`${AT}killsShort`)
        })
      }, {
        key: "deaths",
        header: (0, bT.jsx)("abbr", {
          title: rT(`${AT}deaths`),
          children: rT(`${AT}deathsShort`)
        })
      }, {
        key: "score",
        header: rT(`${AT}score`)
      }];
      return (0, bT.jsx)(FT.e, {
        columns: YT,
        teamStyle: NT ? MT(NT.id, "tdm") : void 0,
        rows: dT,
        getRowKey: TT => TT[0],
        renderRow: (TT, wT) => {
          const [dT, rT, YT, GT, oT, VT, mT] = TT, WT = wT + 1;
          return (0, bT.jsx)(FT.d, {
            playerId: dT,
            name: xT(rT),
            mine: dT === yT,
            dead: !mT,
            style: NT ? void 0 : MT(YT, "ffa"),
            lead: !NT && (0, bT.jsx)("span", {
              className: hT()("ShootingBoardPlace", `Place${WT}`),
              children: WT
            }),
            values: [GT, oT, VT]
          })
        }
      })
    }
    var iT = NT(64163);

    function cT(TT) {
      return `shooting:${TT}`
    }
    class KT extends lT.c {
      constructor() {
        super(cT, {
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
      Qh(TT, wT) {
        switch (TT) {
          case "shootingHud":
            return this.receiveHud(wT), !0;
          case yT: {
            const TT = wT;
            return this.set("lobby", {
              wire: TT,
              startsAt: "lobby" === TT[0] ? (0, iT.c)(TT[2], this.get("lobby").startsAt) : 0
            }), !0
          }
          case "shootingRoundEnd": {
            const TT = wT;
            return this.set("roundEnd", {
              wire: TT,
              lobbyAt: "roundEnd" === TT[0] ? performance.now() + TT[17] : 0
            }), !0
          }
          case "shootingLeaderboard":
            return this.set("leaderboard", wT), !0;
          case "shootingKillfeed":
            return this.set("killfeed", [...this.get("killfeed").slice(-11), this.entry(wT)]), !0;
          case "shootingEvent":
            return this.receiveEvent(wT), !0;
          default:
            return !1
        }
      }
      receiveHud(TT) {
        var wT;
        const NT = this.get("hud"),
          dT = (null === (wT = NT.wire) || void 0 === wT ? void 0 : wT[1]) === TT[1];
        NT.wire && !dT && (this.set("kill", null), this.set("tier", null), this.set("death", null)), this.set("hud", {
          wire: TT,
          endsAt: (0, iT.c)(TT[4], dT ? NT.endsAt : 0),
          spawnProtectionEndsAt: 0 === TT[13] ? 0 : (0, iT.c)(TT[13], NT.spawnProtectionEndsAt)
        })
      }
      receiveEvent(TT) {
        switch (TT[0]) {
          case "kill":
            this.set("kill", this.entry(TT));
            break;
          case "tier":
            this.set("tier", this.entry(TT));
            break;
          case "death":
            this.set("death", this.entry(TT))
        }
      }
    }
    var jT = NT(64172),
      PT = NT(64177),
      qT = NT(64185);

    function zT(TT) {
      var wT;
      let {
        store: NT,
        votes: dT,
        variation: yT
      } = TT;
      const {
        t: rT
      } = (0, BT.G)(), xT = (0, lT.d)(NT, "lobby");
      if ("lobby" !== xT.wire[0]) return null;
      const YT = xT.wire;
      return (0, bT.jsx)(jT.b, {
        status: (0, bT.jsx)(sT, {
          wire: YT,
          startsAt: xT.startsAt,
          variation: yT
        }),
        cards: YT[9].length > 0 && (0, bT.jsx)(qT.e, {
          maps: YT[9],
          myVoteWeight: null !== (wT = YT[10]) && void 0 !== wT ? wT : 1,
          mapAdd: YT[11],
          votes: dT,
          imageDir: "shooting",
          mutationLabel: TT => "normal" === TT ? null : rT(fT[TT])
        })
      })
    }
    const sT = (0, dT.memo)((function(TT) {
      let {
        wire: wT,
        startsAt: NT,
        variation: dT
      } = TT;
      const {
        t: yT
      } = (0, BT.G)(), [, rT, , xT, YT, GT, oT, VT, hT] = wT;
      return (0, bT.jsxs)(PT.g, {
        waiting: "waiting" === rT,
        startsAt: NT,
        children: ["tdm" === dT && (0, bT.jsxs)(bT.Fragment, {
          children: [(0, bT.jsx)(PT.d, {
            label: yT(uT.Blue),
            count: oT,
            cap: VT,
            mine: "Blue" === hT,
            style: MT("Blue", "tdm")
          }), (0, bT.jsx)(PT.h, {
            onPad: "" !== hT
          }), (0, bT.jsx)(PT.d, {
            label: yT(uT.Red),
            count: GT,
            cap: VT,
            mine: "Red" === hT,
            style: MT("Red", "tdm")
          })]
        }), "ffa" === dT && (0, bT.jsx)(PT.e, {
          count: xT,
          max: YT
        })]
      })
    }));
    var aT = NT(26),
      pT = NT(1826),
      nT = NT(40270),
      vT = NT(37589),
      JT = NT(2628),
      OT = NT(64193);
    const CT = (0, dT.memo)((function(TT) {
      let {
        wire: wT,
        endsAt: NT,
        leaderboard: yT
      } = TT;
      const {
        t: rT
      } = (0, BT.G)(), {
        isTouchScreen: xT
      } = (0, aT.i)(["isTouchScreen"]), [YT, GT] = (0, dT.useState)(null), [oT, VT] = (0, dT.useState)(null), {
        top: hT
      } = (0, vT.F)(oT, YT, xT);
      (0, OT.e)(YT, hT);
      const [, , mT, WT, , FT, RT, ST, AT, DT, MT] = wT, uT = FT > 0 ? rT("cubeWarfareHud:firstTo", {
        target: FT
      }) : rT("cubeWarfareHud:timeLeft");
      return (0, bT.jsxs)("div", {
        ref: GT,
        className: "CubeWarfareScoreBarContainer",
        style: null === hT ? void 0 : {
          top: hT
        },
        children: [(0, bT.jsxs)("div", {
          ref: VT,
          className: "CubeWarfareScoreBar",
          children: ["tdm" === DT[0] && (0, bT.jsx)(IT, {
            myTeam: RT,
            redScore: DT[1],
            blueScore: DT[2],
            leaderboard: yT,
            target: "diamonds" === WT ? FT : 0,
            clock: (0, bT.jsx)(ZT, {
              endsAt: NT,
              label: uT
            })
          }), "ffa" === DT[0] && (0, bT.jsx)(tT, {
            myTeam: RT,
            myScore: AT,
            myRank: DT[1],
            playerCount: DT[2],
            leader: DT[3],
            second: DT[4],
            spectating: ST,
            target: FT,
            clock: (0, bT.jsx)(ZT, {
              endsAt: NT,
              label: uT
            })
          })]
        }), null !== MT && (0, bT.jsxs)("div", {
          className: "CubeWarfareScoreLine SmallTextBold",
          children: [(0, bT.jsx)("span", {
            children: rT("cubeWarfareHud:gungameKills", {
              kills: MT[0],
              target: FT
            })
          }), "" !== MT[2] && (0, bT.jsxs)(bT.Fragment, {
            children: [(0, bT.jsx)("span", {
              "aria-hidden": !0,
              children: "\xb7"
            }), (0, bT.jsx)("span", {
              children: rT("cubeWarfareHud:nextWeapon")
            }), (0, bT.jsx)("span", {
              className: "CubeWarfareScoreLineItem",
              children: (0, bT.jsx)(JT.b, {
                itemName: MT[2],
                amount: 0,
                gunTransform: "none"
              })
            })]
          })]
        }), null === MT && "diamonds" === WT && (0, bT.jsxs)("div", {
          className: "CubeWarfareScoreLine SmallTextBold",
          children: [(0, bT.jsx)("span", {
            className: "CubeWarfareScoreLineItem",
            children: (0, bT.jsx)(JT.b, {
              itemName: "Diamond",
              amount: 0
            })
          }), (0, bT.jsx)("span", {
            children: rT("cubeWarfareHud:collectDiamonds")
          })]
        }), null === MT && "diamonds" !== WT && "tdm" === mT && !ST && (0, bT.jsxs)("div", {
          className: "CubeWarfareScoreLine SmallTextBold",
          children: [(0, bT.jsx)("span", {
            children: rT("cubeWarfareHud:yourScore")
          }), (0, bT.jsx)("b", {
            children: AT
          })]
        })]
      })
    }));

    function ZT(TT) {
      let {
        endsAt: wT,
        label: NT
      } = TT;
      const dT = (0, WT.i)(wT);
      return (0, bT.jsxs)("div", {
        className: "CubeWarfareClock",
        children: [(0, bT.jsx)("div", {
          className: hT()("CubeWarfareClockTime", {
            Urgent: dT < 60
          }),
          children: (0, WT.b)(dT)
        }), (0, bT.jsx)("div", {
          className: "CubeWarfareClockLabel",
          children: NT
        })]
      })
    }

    function IT(TT) {
      const {
        t: wT
      } = (0, BT.G)(), NT = wT => TT.leaderboard.filter((TT => TT[2] === wT)), dT = {
        team: "Red",
        name: wT(uT.Red),
        score: TT.redScore,
        members: NT("Red")
      }, yT = {
        team: "Blue",
        name: wT(uT.Blue),
        score: TT.blueScore,
        members: NT("Blue")
      }, [rT, xT] = "Blue" === TT.myTeam ? [yT, dT] : [dT, yT], YT = (NT, dT) => (0, bT.jsxs)("div", {
        className: hT()("CubeWarfareSide", dT, `Team-${NT.team}`, {
          Mine: NT.team === TT.myTeam
        }),
        style: MT(NT.team, "tdm"),
        children: [NT.team === TT.myTeam && (0, bT.jsx)("span", {
          className: "CubeWarfareYouTag",
          children: wT("shootingOverlays:you")
        }), (0, bT.jsx)("div", {
          className: "CubeWarfareHeads",
          children: NT.members.map((TT => {
            let [wT, , , , , , NT] = TT;
            return (0, bT.jsx)("span", {
              className: hT()("CubeWarfareHead", {
                Dead: !NT
              }),
              children: (0, bT.jsx)(RT.b, {
                playerId: wT
              })
            }, wT)
          }))
        }), (0, bT.jsxs)("div", {
          className: "CubeWarfareSideText",
          children: [(0, bT.jsx)("div", {
            className: "CubeWarfareSideName",
            children: (0, bT.jsx)("span", {
              className: "CubeWarfareSideLabel",
              children: NT.name
            })
          }), (0, bT.jsx)("div", {
            className: "CubeWarfareSideScore SmallTextBold",
            children: NT.score
          })]
        }), (0, bT.jsx)(QT, {
          score: NT.score,
          target: TT.target
        })]
      });
      return (0, bT.jsxs)(bT.Fragment, {
        children: [YT(rT, "Left"), TT.clock, YT(xT, "Right")]
      })
    }

    function tT(TT) {
      var wT;
      const {
        t: NT
      } = (0, BT.G)(), dT = (0, RT.l)(), yT = null !== (wT = TT.second) && void 0 !== wT ? wT : TT.spectating || TT.playerCount > 1 ? TT.leader : null;
      return (0, bT.jsxs)(bT.Fragment, {
        children: [!TT.spectating && (0, bT.jsxs)("div", {
          className: hT()("CubeWarfareSide", "Left", "Mine", "Ffa"),
          style: {
            "--team": (0, ST.Ab)(TT.myTeam)
          },
          children: [(0, bT.jsx)("span", {
            className: "CubeWarfareYouTag",
            children: NT("shootingOverlays:you")
          }), (0, bT.jsxs)("div", {
            className: "CubeWarfareSideText",
            children: [(0, bT.jsx)("div", {
              className: "CubeWarfareSideName",
              children: (0, bT.jsx)("span", {
                className: "CubeWarfareSideLabel",
                children: NT("cubeWarfareHud:rank", {
                  rank: TT.myRank
                })
              })
            }), (0, bT.jsx)("div", {
              className: "CubeWarfareSideScore SmallTextBold",
              children: TT.myScore
            })]
          }), (0, bT.jsx)(QT, {
            score: TT.myScore,
            target: TT.target
          })]
        }), TT.clock, null !== yT && (0, bT.jsxs)("div", {
          className: hT()("CubeWarfareSide", "Right", "Ffa"),
          children: [(0, bT.jsxs)("div", {
            className: "CubeWarfareSideText",
            children: [(0, bT.jsxs)("div", {
              className: "CubeWarfareSideName",
              children: [(0, bT.jsx)("span", {
                className: "CubeWarfareSideLabel",
                children: null !== TT.second ? NT("cubeWarfareHud:second") : NT("cubeWarfareHud:leader")
              }), (0, bT.jsx)("span", {
                className: "CubeWarfareSideWho",
                children: dT(yT[1])
              })]
            }), (0, bT.jsx)("div", {
              className: "CubeWarfareSideScore SmallTextBold",
              children: yT[2]
            })]
          }), (0, bT.jsx)(QT, {
            score: yT[2],
            target: TT.target
          })]
        })]
      })
    }

    function QT(TT) {
      let {
        score: wT,
        target: NT
      } = TT;
      return (0, bT.jsx)("div", {
        className: hT()("CubeWarfareStrip", {
          Progress: NT > 0
        }),
        children: NT > 0 && (0, bT.jsx)("i", {
          style: {
            transform: `scaleX(${Math.min(1,wT/NT)})`
          }
        })
      })
    }
    var HT = NT(40474),
      Tw = NT(1501);
    const ww = (0, dT.memo)((function(TT) {
      let {
        wire: wT
      } = TT;
      const {
        isTouchScreen: NT
      } = (0, aT.i)(["isTouchScreen"]);
      return NT ? (0, bT.jsx)("div", {
        className: "CubeWarfarePerkColumnTouch",
        children: (0, bT.jsx)(Nw, {
          wire: wT,
          touch: !0
        })
      }) : (0, bT.jsx)(HT.g, {
        placement: "bottomLeft",
        children: (0, bT.jsx)(Nw, {
          wire: wT
        })
      })
    }));

    function Nw(TT) {
      let {
        wire: wT,
        touch: NT = !1
      } = TT;
      const {
        t: dT
      } = (0, BT.G)(), yT = wT[11], rT = wT[12], xT = rT.findIndex((TT => {
        let [, wT] = TT;
        return yT < wT
      }));
      return (0, bT.jsxs)("div", {
        className: "CubeWarfarePerkColumn",
        children: [(0, bT.jsxs)("div", {
          className: "CubeWarfarePerkPoints SmallTextBold",
          children: [(0, bT.jsx)(mT.d, {
            name: "crosshairs"
          }), yT]
        }), rT.map(((TT, wT) => {
          let [YT, GT, oT, VT, WT] = TT;
          const BT = yT >= GT,
            FT = 0 === wT ? 0 : rT[wT - 1][1],
            RT = BT ? 1 : wT === xT ? Math.max(0, (yT - FT) / (GT - FT)) : 0;
          return (0, bT.jsxs)("div", {
            className: hT()("CubeWarfarePerk", {
              Active: WT,
              Reached: BT,
              Next: wT === xT
            }),
            children: [(0, bT.jsxs)(Tw.d, {
              level: 3,
              surface: "hud",
              className: "CubeWarfarePerkTile",
              children: [!BT && (0, bT.jsx)("div", {
                className: "CubeWarfarePerkFill",
                style: {
                  transform: `scaleY(${RT})`
                }
              }), (0, bT.jsx)(mT.d, {
                name: VT || "lock"
              })]
            }), (0, bT.jsxs)("div", {
              className: "CubeWarfarePerkText SmallTextBold",
              children: [(0, bT.jsx)("span", {
                className: "CubeWarfarePerkName",
                children: oT || dT("cubeWarfareHud:tier", {
                  tier: YT
                })
              }), (0, bT.jsxs)("small", {
                children: [BT && dT(WT ? "cubeWarfareHud:active" : "cubeWarfareHud:noPerk"), !BT && !NT && dT("cubeWarfareHud:toGo", {
                  count: GT - yT
                }), !BT && NT && (0, bT.jsxs)(bT.Fragment, {
                  children: [(0, bT.jsx)(mT.d, {
                    name: "crosshairs"
                  }), " ", GT]
                })]
              })]
            })]
          }, YT)
        }))]
      })
    }
    var dw = NT(64207);
    const yw = ["", "", "cubeWarfareHud:doubleKill", "cubeWarfareHud:tripleKill", "cubeWarfareHud:quadKill", "cubeWarfareHud:rampage"];

    function rw(TT) {
      let {
        store: wT
      } = TT;
      const NT = ow((0, lT.d)(wT, "kill"), 2500),
        dT = (0, RT.l)();
      return NT ? (0, bT.jsx)(Yw, {
        victimName: dT(NT.wire[2]),
        headshot: NT.wire[4],
        killsThisLife: NT.wire[5],
        gold: NT.wire[6]
      }, NT.seq) : null
    }

    function xw(TT) {
      let {
        store: wT
      } = TT;
      const NT = ow((0, lT.d)(wT, "tier"), 3500);
      return NT ? (0, bT.jsx)(Gw, {
        tier: NT.wire[1],
        perk: NT.wire[2],
        icon: NT.wire[3]
      }, NT.seq) : null
    }

    function Yw(TT) {
      let {
        victimName: wT,
        headshot: NT,
        killsThisLife: dT,
        gold: yT
      } = TT;
      const {
        t: rT
      } = (0, BT.G)(), xT = yw[Math.min(dT, yw.length - 1)];
      return (0, bT.jsxs)("div", {
        className: "CubeWarfareKillPop",
        children: [xT && (0, bT.jsx)("div", {
          className: "CubeWarfareMultiKill SmallTextBold",
          children: rT(xT)
        }), (0, bT.jsxs)(Tw.d, {
          level: 3,
          surface: "hud",
          className: "CubeWarfareKillLine SmallTextBold",
          children: [(0, bT.jsx)("span", {
            className: "CubeWarfareKillTag",
            children: rT("cubeWarfareHud:eliminated")
          }), (0, bT.jsx)("span", {
            className: "CubeWarfareKillName",
            children: wT
          })]
        }), (0, bT.jsxs)("div", {
          className: "CubeWarfareKillRewards",
          children: [yT > 0 && (0, bT.jsxs)("span", {
            className: "CubeWarfareReward Gold SmallTextBold",
            children: [`+${yT}`, (0, bT.jsx)(mT.d, {
              name: "coins",
              className: "CubeWarfareCoin"
            })]
          }), NT && (0, bT.jsxs)("span", {
            className: "CubeWarfareReward Headshot SmallTextBold",
            children: [(0, bT.jsx)(mT.d, {
              name: "crosshairs"
            }), rT("shootingOverlays:headshot")]
          })]
        })]
      })
    }

    function Gw(TT) {
      let {
        tier: wT,
        perk: NT,
        icon: dT
      } = TT;
      const {
        t: yT
      } = (0, BT.G)();
      return (0, bT.jsxs)(Tw.d, {
        level: 3,
        surface: "hud",
        className: "CubeWarfareTierBanner",
        children: [(0, bT.jsx)(Tw.d, {
          level: 2,
          className: "CubeWarfareTierIcon",
          children: (0, bT.jsx)(mT.d, {
            name: dT || "crosshairs"
          })
        }), (0, bT.jsxs)("div", {
          children: [(0, bT.jsx)("div", {
            className: "CubeWarfareTierTitle",
            children: yT("cubeWarfareHud:tierReached", {
              tier: wT
            })
          }), (0, bT.jsx)("div", {
            className: "CubeWarfareTierPerk SmallTextBold",
            children: NT ? yT("cubeWarfareHud:perkActive", {
              perk: NT
            }) : yT("cubeWarfareHud:noPerk")
          })]
        })]
      })
    }

    function ow(TT, wT) {
      return (0, dw.b)(TT ? TT.at + wT : 0), TT && performance.now() - TT.at < wT ? TT : null
    }
    var Vw = NT(4081);

    function hw() {
      var TT, wT;
      const NT = null === (TT = (0, Vw.l)("currencyAmounts")) || void 0 === TT || null === (wT = TT.gold) || void 0 === wT ? void 0 : wT.amount,
        [yT, rT] = (0, dT.useState)(0),
        xT = (0, dT.useRef)(NT);
      return (0, dT.useEffect)((() => {
        void 0 !== NT && void 0 !== xT.current && NT > xT.current && rT((TT => TT + 1)), xT.current = NT
      }), [NT]), void 0 === NT ? null : (0, bT.jsx)(HT.g, {
        placement: "statBars",
        children: (0, bT.jsxs)(Tw.d, {
          level: 3,
          surface: "hud",
          className: hT()("CubeWarfareWallet SmallTextBold", {
            Bump: yT > 0
          }),
          children: [(0, bT.jsx)(mT.d, {
            name: "coins",
            className: "CubeWarfareCoin"
          }), NT]
        }, yT)
      })
    }

    function mw(TT) {
      let {
        endsAt: wT
      } = TT;
      return 0 === wT ? null : (0, bT.jsx)(Bw, {
        endsAt: wT
      }, wT)
    }

    function Ww(TT) {
      let {
        endsAt: wT
      } = TT;
      return (0, dw.b)(wT), wT <= performance.now() ? null : (0, bT.jsx)("div", {
        className: "CubeWarfareProtectionEdge"
      })
    }

    function Bw(TT) {
      let {
        endsAt: wT
      } = TT;
      const {
        t: NT
      } = (0, BT.G)(), [yT] = (0, dT.useState)((() => Math.max(0, wT - performance.now())));
      return (0, dw.b)(wT), wT <= performance.now() ? null : (0, bT.jsxs)(Tw.d, {
        level: 3,
        surface: "hud",
        className: "CubeWarfareProtection",
        children: [(0, bT.jsx)(mT.d, {
          name: "shield-halved",
          className: "CubeWarfareProtectionIcon"
        }), (0, bT.jsxs)("div", {
          className: "CubeWarfareProtectionText SmallTextBold",
          children: [NT("cubeWarfareHud:spawnProtected"), (0, bT.jsx)("small", {
            children: NT("cubeWarfareHud:spawnProtectedHint")
          })]
        }), (0, bT.jsx)("div", {
          className: "CubeWarfareProtectionDrain",
          style: {
            "--cubeWarfareDrainMs": `${yT}ms`
          }
        })]
      })
    }
    var Fw = NT(64202),
      Rw = NT(2454);
    const Sw = TT => {
      var wT;
      const NT = null === (wT = TT.attributes.customAttributes) || void 0 === wT ? void 0 : wT.shotsLeft;
      return "number" === typeof NT && TT.clipSize ? (0, bT.jsx)(Aw, {
        item: TT,
        shotsLeft: NT,
        clipSize: TT.clipSize
      }) : null
    };

    function Aw(TT) {
      let {
        item: wT,
        shotsLeft: NT,
        clipSize: yT
      } = TT;
      const {
        t: rT
      } = (0, BT.G)(), xT = function(TT, wT, NT) {
        const [yT, rT] = (0, dT.useState)(null), xT = (0, dT.useRef)(TT), YT = (0, dT.useRef)(0);
        return (0, pT.i)("middleScreenBarInitiate", (TT => {
          let {
            duration: NT
          } = TT;
          NT >= 400 && xT.current < wT && rT({
            key: ++YT.current,
            ms: NT
          })
        })), (0, pT.i)("middleScreenBarRemove", (() => {
          rT(null)
        })), (0, dT.useEffect)((() => {
          const wT = TT > xT.current;
          xT.current = TT, wT && rT(null)
        }), [TT]), (0, dT.useEffect)((() => {
          rT(null)
        }), [NT]), (0, dT.useEffect)((() => {
          if (!yT) return;
          const TT = window.setTimeout((() => {
            rT(null)
          }), yT.ms);
          return () => {
            window.clearTimeout(TT)
          }
        }), [yT]), yT
      }(NT, yT, wT.instance), YT = NT <= Math.ceil(.25 * yT);
      return (0, bT.jsx)(HT.g, {
        placement: "statBars",
        children: (0, bT.jsxs)(Tw.d, {
          level: 3,
          surface: "hud",
          className: hT()("CubeWarfareAmmo", {
            Low: YT,
            Reloading: null !== xT
          }),
          children: [null === xT && (0, bT.jsxs)(bT.Fragment, {
            children: [(0, bT.jsx)("span", {
              className: "CubeWarfareAmmoMag SmallTextBold",
              children: NT
            }), (0, bT.jsx)("span", {
              className: "CubeWarfareAmmoClip SmallTextBold",
              children: `/ ${yT}`
            })]
          }), null !== xT && (0, bT.jsxs)("span", {
            className: "CubeWarfareAmmoReloading SmallTextBold",
            children: [rT("cubeWarfareHud:reloading"), (0, bT.jsx)("i", {
              className: "CubeWarfareAmmoReloadBar",
              style: {
                "--cubeWarfareReloadMs": `${xT.ms}ms`
              }
            }, xT.key)]
          }), (0, bT.jsx)("span", {
            className: "CubeWarfareAmmoGun",
            children: (0, bT.jsx)(JT.b, {
              itemName: wT.name,
              amount: 0,
              gunTransform: "none"
            })
          }), YT && null === xT && (0, bT.jsx)(Rw.b, {
            noaAction: "ReloadGun",
            className: "CubeWarfareAmmoKey",
            padHidesKey: !0
          })]
        })
      })
    }

    function Dw(TT) {
      let {
        store: wT
      } = TT;
      const NT = (0, lT.d)(wT, "hud"),
        yT = (0, lT.d)(wT, "leaderboard"),
        rT = (0, RT.j)();
      ! function(TT) {
        (0, dT.useEffect)((() => {
          const wT = (0, nT.s)({
              headshot: (wT, NT) => {
                var dT;
                const yT = performance.now(),
                  rT = TT.get("killfeed").findLast((TT => {
                    let {
                      at: dT,
                      wire: rT
                    } = TT;
                    return rT[0] === wT && rT[1] === NT && yT - dT < 3e3
                  }));
                return null !== (dT = null === rT || void 0 === rT ? void 0 : rT.wire[3]) && void 0 !== dT && dT
              },
              streakLabel: TT => `\xd7${TT}`
            }),
            NT = (0, nT.p)(Sw);
          return () => {
            wT(), NT()
          }
        }), [TT])
      }(wT);
      const xT = NT.wire;
      if (!xT || "match" !== xT[1] || rT) return null;
      const YT = !xT[7];
      return (0, bT.jsxs)("div", {
        className: "CubeWarfareHud",
        children: [(0, bT.jsx)(CT, {
          wire: xT,
          endsAt: NT.endsAt,
          leaderboard: yT
        }), YT && (0, bT.jsxs)(bT.Fragment, {
          children: [(0, bT.jsx)(ww, {
            wire: xT
          }), (0, bT.jsx)(Mw, {
            store: wT,
            protectionEndsAt: NT.spawnProtectionEndsAt
          }), (0, bT.jsx)(hw, {}), (0, bT.jsx)(Ww, {
            endsAt: NT.spawnProtectionEndsAt
          })]
        })]
      })
    }

    function Mw(TT) {
      let {
        store: wT,
        protectionEndsAt: NT
      } = TT;
      const {
        isTouchScreen: dT
      } = (0, aT.i)(["isTouchScreen"]), yT = (0, pT.j)("aimingOverlay", "none"), rT = (0, bT.jsx)(mw, {
        endsAt: NT
      }), xT = (0, bT.jsx)(xw, {
        store: wT
      }), YT = (0, bT.jsx)(rw, {
        store: wT
      });
      if (!dT) return (0, bT.jsxs)(Fw.b, {
        place: "OverHotbar",
        children: [rT, xT, YT]
      });
      const GT = "sniper" === yT;
      return (0, bT.jsxs)(bT.Fragment, {
        children: [(0, bT.jsxs)(Fw.b, {
          place: "AboveCrosshair",
          hidden: GT,
          children: [rT, YT]
        }), (0, bT.jsx)(Fw.b, {
          place: "BelowCrosshair",
          hidden: GT,
          children: xT
        })]
      })
    }
    var uw = NT(64216),
      fw = NT(425),
      kw = NT(1828),
      Xw = NT(64224),
      Uw = NT(64211);

    function lw(TT) {
      var wT;
      let {
        store: NT,
        variation: dT,
        state: yT
      } = TT;
      const {
        t: rT
      } = (0, BT.G)(), xT = (0, lT.d)(NT, "death"), YT = (0, lT.d)(NT, "leaderboard"), GT = (0, RT.l)(), oT = (0, Uw.f)(xT, yT.alive), [, VT, hT, WT, FT, ST, MT, uT, fT] = null !== oT && void 0 !== oT ? oT : [], kT = "player" === VT && "" !== hT, XT = null === (wT = YT.find((TT => TT[0] === hT))) || void 0 === wT ? void 0 : wT[2];
      return (0, bT.jsxs)("div", {
        className: "ShootingDeathCard MatchDeathCard",
        style: {
          "--team": kT && XT ? DT(XT, dT) : void 0
        },
        children: [(0, bT.jsx)(Xw.b, {
          killerId: kT && null !== hT && void 0 !== hT ? hT : null,
          eyebrow: kT && rT(`${AT}killedBy`),
          title: kT ? GT(null !== WT && void 0 !== WT ? WT : "") : rT(bw(VT)),
          detail: FT && (0, bT.jsxs)(bT.Fragment, {
            children: [(0, bT.jsx)("span", {
              className: "ShootingDeathGun",
              children: (0, bT.jsx)(JT.b, {
                itemName: FT,
                amount: 0,
                gunTransform: "none"
              })
            }), (0, bT.jsx)("span", {
              children: FT
            }), ST && (0, bT.jsxs)("span", {
              className: "ShootingDeathHeadshot",
              children: [(0, bT.jsx)(mT.d, {
                name: "crosshairs"
              }), " ", rT(`${AT}headshot`)]
            })]
          }),
          state: yT
        }), oT && (0, bT.jsxs)("div", {
          className: "ShootingDeathLife",
          children: [(0, bT.jsx)(RT.e, {
            surface: "card",
            value: String(MT),
            label: rT(`${AT}killsThisLife`)
          }), (0, bT.jsx)(RT.e, {
            surface: "card",
            icon: (0, bT.jsx)(mT.d, {
              name: "crosshairs"
            }),
            value: String(uT),
            label: rT(`${AT}streakPoints`)
          }), (0, bT.jsx)(RT.e, {
            surface: "card",
            icon: (0, bT.jsx)(mT.d, {
              name: "coins"
            }),
            value: `+${fT}`,
            label: rT(`${AT}goldEarned`),
            gold: !0
          })]
        }), (0, bT.jsxs)("div", {
          className: "ShootingDeathActions",
          children: [(0, bT.jsx)(kw.f, {
            className: "ShootingDeathLoadout",
            onClick: () => {
              aT.b.set({
                openEverythingMenuName: fw.i.SHOP
              })
            },
            touchPressOn: "pointerup",
            children: (0, bT.jsxs)("span", {
              className: "ShootingDeathLoadoutText",
              children: [rT(`${AT}changeLoadout`), (0, bT.jsx)(Rw.b, {
                noaAction: "OpenShop",
                padHidesKey: !0
              })]
            })
          }), (0, bT.jsx)("div", {
            className: "ShootingDeathStatus FullyFancyText",
            children: yT.status
          })]
        })]
      })
    }

    function bw(TT) {
      switch (TT) {
        case "self":
          return `${AT}diedSelf`;
        case "void":
          return `${AT}diedVoid`;
        default:
          return "respawnPage:youDied"
      }
    }
    var gw = NT(2541);
    const ew = [1, 0, 2],
      Lw = [`${AT}place1`, `${AT}place2`, `${AT}place3`],
      Ew = [`${AT}place1Short`, `${AT}place2Short`, `${AT}place3Short`],
      iw = {
        streak: `${AT}reasonTimeUp_streak`,
        diamonds: `${AT}reasonTimeUp_diamonds`,
        kills: `${AT}reasonTimeUp_kills`
      },
      Kw = {
        streak: null,
        diamonds: `${AT}reasonTarget_diamonds`,
        kills: `${AT}reasonTarget_kills`
      };

    function jw(TT) {
      let {
        store: wT
      } = TT;
      const NT = (0, lT.d)(wT, "roundEnd"),
        dT = (0, lT.d)(wT, "hud").wire,
        yT = (0, gw.m)("localPlayerAlive"),
        rT = (0, WT.i)(NT.lobbyAt),
        xT = (0, RT.j)();
      return "roundEnd" !== NT.wire[0] || !dT || !yT || rT <= 0 || xT ? null : (0, bT.jsx)(Pw, {
        wire: NT.wire,
        hud: dT,
        lobbyAt: NT.lobbyAt,
        secondsLeft: rT
      }, NT.lobbyAt)
    }
    const Pw = (0, dT.memo)((function(TT) {
      let {
        wire: wT,
        hud: NT,
        lobbyAt: yT,
        secondsLeft: rT
      } = TT;
      const {
        t: xT
      } = (0, BT.G)(), [YT] = (0, dT.useState)((() => Math.max(0, yT - performance.now()))), GT = (0, RT.l)(), [, oT, VT, WT, , FT, ST, DT, fT, kT, , XT, lT, gT, eT, LT, ET, iT] = wT, [, , cT, KT, , jT, PT, qT] = NT, zT = "tdm" === cT, sT = TT => TT === PT ? xT(`${AT}teamYours`, {
        team: xT(uT[TT])
      }) : xT(uT[TT]);
      return (0, bT.jsxs)("div", {
        className: hT()("ShootingResults", "win" === oT ? "Won" : "Lost"),
        style: {
          "--lobbyMs": `${iT}ms`,
          "--lobbyElapsedMs": `${Math.max(0,iT-YT)}ms`
        },
        children: [(0, bT.jsx)(RT.c, {
          children: qw(xT, wT, zT, qT, GT)
        }), (0, bT.jsxs)("div", {
          className: "ShootingResultsScore FullyFancyText",
          children: [zT && (0, bT.jsxs)(bT.Fragment, {
            children: [(0, bT.jsx)("span", {
              className: "ShootingResultsTeam",
              children: sT("Red")
            }), (0, bT.jsx)("b", {
              style: MT("Red", "tdm"),
              children: DT
            }), (0, bT.jsx)("span", {
              className: "ShootingResultsDash",
              children: "\u2013"
            }), (0, bT.jsx)("b", {
              style: MT("Blue", "tdm"),
              children: fT
            }), (0, bT.jsx)("span", {
              className: "ShootingResultsTeam",
              children: sT("Blue")
            })]
          }), !zT && ("win" === oT || "" !== FT) && (0, bT.jsxs)(bT.Fragment, {
            children: [(0, bT.jsx)("span", {
              className: "ShootingResultsTeam",
              children: "win" === oT ? xT(`${AT}youWonWith`) : xT(`${AT}playerWonWith`, {
                name: GT(FT)
              })
            }), (0, bT.jsx)("b", {
              style: MT(WT, "ffa"),
              children: kT
            })]
          })]
        }), (0, bT.jsx)("div", {
          className: "ShootingResultsWhy SmallTextBold",
          children: zw(xT, ST, zT, UT(KT), jT)
        }), XT.length > 0 && (0, bT.jsx)("div", {
          className: "ShootingResultsPodium",
          children: ew.filter((TT => TT < XT.length)).map((TT => (0, bT.jsx)(sw, {
            entry: XT[TT],
            place: TT,
            mvp: XT[TT][0] === lT,
            tdm: zT
          }, TT)))
        }), !qT && (0, bT.jsxs)("div", {
          className: "ShootingResultsYou",
          children: [(0, bT.jsx)(RT.e, {
            surface: "hud",
            value: String(gT),
            label: xT(`${AT}kills`)
          }), (0, bT.jsx)(RT.e, {
            surface: "hud",
            value: String(eT),
            label: xT(`${AT}deaths`)
          }), (0, bT.jsx)(RT.e, {
            surface: "hud",
            icon: (0, bT.jsx)(mT.d, {
              name: "crosshairs"
            }),
            value: String(LT),
            label: xT(`${AT}bestStreak`)
          }), (0, bT.jsx)(RT.e, {
            surface: "hud",
            icon: (0, bT.jsx)(mT.d, {
              name: "coins"
            }),
            value: `+${ET}`,
            label: xT(`${AT}goldEarned`),
            gold: !0
          })]
        }), (0, bT.jsxs)("div", {
          className: "ShootingResultsNext SmallTextBold",
          children: [(0, bT.jsx)("span", {
            children: xT(`${AT}backToLobby`, {
              seconds: String(rT)
            })
          }), (0, bT.jsx)("span", {
            className: "ShootingResultsBar",
            children: (0, bT.jsx)("i", {})
          })]
        })]
      })
    }));

    function qw(TT, wT, NT, dT, yT) {
      const [, rT, xT, YT, , GT] = wT;
      return dT && NT ? TT(`${AT}teamWins`, {
        team: kT(YT) ? TT(uT[YT]) : YT
      }) : dT ? "" === GT ? TT(`${AT}matchOver`) : TT(`${AT}playerWins`, {
        name: yT(GT)
      }) : "win" === rT ? TT(`${AT}victory`) : NT || 0 === xT ? TT(`${AT}defeat`) : xT <= Lw.length ? TT(Lw[xT - 1]) : TT(`${AT}placeNth`, {
        place: String(xT)
      })
    }

    function zw(TT, wT, NT, dT, yT) {
      switch (wT) {
        case "timeUp":
          return TT(iw[dT]);
        case "target": {
          const wT = Kw[dT];
          return wT && yT > 0 ? TT(wT, {
            target: String(yT)
          }) : TT(`${AT}reasonTarget`)
        }
        case "lastTeam":
          return TT(NT ? `${AT}reasonLastTeam` : `${AT}reasonLastPlayer`)
      }
    }

    function sw(TT) {
      let {
        entry: wT,
        place: NT,
        mvp: dT,
        tdm: yT
      } = TT;
      const {
        t: rT
      } = (0, BT.G)(), xT = (0, RT.l)(), [YT, GT, oT, VT, WT] = wT, FT = (0, RT.g)();
      return (0, bT.jsxs)(Tw.d, {
        level: 3,
        surface: "page",
        className: hT()("ShootingPodiumCard", `Place${NT+1}`, {
          Mvp: dT,
          Mine: YT === FT,
          Team: yT
        }),
        style: yT ? MT(oT, "tdm") : void 0,
        children: [dT && (0, bT.jsx)("span", {
          className: "ShootingPodiumCrown",
          children: (0, bT.jsx)(mT.d, {
            name: "crown"
          })
        }), (0, bT.jsx)("div", {
          className: "ShootingPodiumHead",
          children: (0, bT.jsx)(RT.b, {
            playerId: YT
          })
        }), (0, bT.jsxs)("div", {
          className: "ShootingPodiumPlace SmallTextBold",
          children: [rT(Ew[NT]), dT && ` \xb7 ${rT(`${AT}mvp`)}`]
        }), (0, bT.jsx)("div", {
          className: "ShootingPodiumName SmallTextBold",
          children: xT(GT)
        }), (0, bT.jsx)("div", {
          className: "ShootingPodiumStats SmallTextBold",
          children: rT(`${AT}podiumStats`, {
            kills: String(VT),
            score: String(WT)
          })
        })]
      })
    }

    function aw(TT) {
      var wT, NT;
      let {
        store: yT,
        variation: rT
      } = TT;
      const YT = "lobby" !== (null !== (wT = null === (NT = (0, lT.d)(yT, "hud").wire) || void 0 === NT ? void 0 : NT[1]) && void 0 !== wT ? wT : "lobby");
      return (0, uw.c)(YT), (0, dT.useEffect)((() => (0, xT.T)((TT => (0, bT.jsx)(lw, {
        store: yT,
        variation: rT,
        state: TT
      })))), [yT, rT]), (0, bT.jsx)(jw, {
        store: yT
      })
    }

    function pw(TT) {
      return (0, bT.jsxs)(bT.Fragment, {
        children: [(0, bT.jsx)(Dw, {
          ...TT
        }), (0, bT.jsx)(aw, {
          ...TT
        }), (0, bT.jsx)(zT, {
          ...TT
        })]
      })
    }
    const nw = "CubeWarfareUi",
      vw = "CubeWarfareFfa",
      Jw = function(TT, wT, NT, rT) {
        let {
          localPlayerId: VT
        } = rT;
        const hT = new KT,
          mT = "tdm" === NT ? "tdm" : "ffa";
        let WT = null,
          BT = null,
          FT = null;
        return {
          onCreate: TT => {
            document.body.classList.add(nw), document.body.classList.toggle(vw, "ffa" === mT), BT = new GT.b(TT, VT), FT = (0, oT.h)(TT), WT = (0, xT.W)((0, dT.createElement)(dT.Fragment, null, (0, dT.createElement)(YT.d, {
              controller: BT
            }), (0, dT.createElement)(pw, {
              store: hT,
              votes: FT,
              variation: mT
            })), {
              content: (0, dT.createElement)(LT, {
                store: hT,
                variation: mT
              })
            })
          },
          onClose: () => {
            var TT, wT, NT;
            document.body.classList.remove(nw, vw), null === (TT = WT) || void 0 === TT || TT(), WT = null, null === (wT = BT) || void 0 === wT || wT.dispose(), BT = null, null === (NT = FT) || void 0 === NT || NT.dispose(), FT = null
          },
          onAfterRender: (TT, wT) => {
            var NT;
            null === (NT = BT) || void 0 === NT || NT.frame(wT.cameraHeading)
          },
          onReceivedMessageFromServer: (TT, wT) => {
            if (hT.Qh(TT, wT), TT === yT) {
              var NT;
              const TT = hT.get("lobby").wire;
              null === (NT = FT) || void 0 === NT || NT.onCards("lobby" === TT[0] ? TT[9] : [])
            }
          }
        }
      }
  }
};
Object.freeze(modules);
for (const TT in modules) Object.freeze(modules[TT]);