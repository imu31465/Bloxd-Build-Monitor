export const id = 306;
export const ids = [306];
export const modules = {
  42283: (UU, oU, yU) => {
    yU.d(oU, {
      b: () => RU
    });
    const qU = 1e3;

    function RU(UU, oU) {
      const yU = performance.now() + UU;
      return 0 !== oU && Math.abs(yU - oU) < qU ? oU : yU
    }
  },
  42275: (UU, oU, yU) => {
    yU.d(oU, {
      b: () => DU,
      e: () => VU
    });
    var qU = yU(28),
      RU = yU(1747);
    class DU {
      constructor(UU, oU) {
        this.sliceEvent = UU, this.slices = oU, this.seq = 0
      }
      get(UU) {
        return this.slices[UU]
      }
      set(UU, oU) {
        this.slices[UU] = oU, qU.m.MT(this.sliceEvent(UU), oU, !0)
      }
      entry(UU) {
        return {
          seq: ++this.seq,
          at: performance.now(),
          wire: UU
        }
      }
    }

    function VU(UU, oU) {
      return (0, RU.d)(UU.sliceEvent(oU), (() => UU.get(oU)))
    }
  },
  42717: (UU, oU, yU) => {
    yU.r(oU), yU.d(oU, {
      default: () => So
    });
    var qU = yU(68);
    const RU = "shootingLobby",
      DU = {
        Red: "#fc6464",
        Blue: "#4f94f1"
      };
    var VU = yU(3796),
      kU = yU(42549),
      MU = yU(42543),
      ZU = yU(42258),
      nU = yU(1350),
      TU = yU.n(nU),
      hU = yU(1721),
      PU = yU(39579),
      pU = yU(1440),
      mU = yU(42269),
      CU = yU(42272),
      wU = yU(411);
    const KU = "shootingOverlays:";

    function FU(UU, oU) {
      var yU;
      return "tdm" === oU && rU(UU) ? DU[UU] : null !== (yU = (0, wU.Jb)(UU)) && void 0 !== yU ? yU : "#ffffff"
    }

    function eU(UU, oU) {
      return {
        "--team": FU(UU, oU)
      }
    }
    const lU = {
        Red: `${KU}teamRed`,
        Blue: `${KU}teamBlue`
      },
      sU = {
        diamonds: `${KU}mutation_diamonds`,
        explosives: `${KU}mutation_explosives`,
        gungame: `${KU}mutation_gungame`
      };

    function rU(UU) {
      return Object.hasOwn(DU, UU)
    }
    const aU = {
      normal: "streak",
      explosives: "streak",
      diamonds: "diamonds",
      gungame: "kills"
    };

    function OU(UU) {
      return aU[UU]
    }
    var JU = yU(42275),
      GU = yU(1548);
    const YU = ["Red", "Blue"],
      QU = {
        streak: `${KU}scoreIs_streak`,
        diamonds: `${KU}scoreIs_diamonds`,
        kills: `${KU}scoreIs_kills`
      };

    function AU(UU) {
      var oU;
      let {
        store: yU,
        variation: qU
      } = UU;
      const {
        t: RU
      } = (0, pU.J)(), DU = (0, JU.e)(yU, "leaderboard"), VU = (0, JU.e)(yU, "hud"), [, kU = "lobby", , MU = "normal", , , ZU = "", , , nU = null] = null !== (oU = VU.wire) && void 0 !== oU ? oU : [], wU = (0, PU.m)("match" === kU ? VU.endsAt : 0), FU = (0, CU.j)(), eU = "tdm" === qU, rU = "normal" === MU ? null : sU[MU], aU = "Blue" === ZU ? [...YU].reverse() : YU, AU = UU => "tdm" !== (null === nU || void 0 === nU ? void 0 : nU[0]) ? 0 : "Red" === UU ? nU[1] : nU[2];
      return (0, GU.jsxs)(mU.j, {
        titleId: "shootingBoardTitle",
        title: RU(eU ? `${KU}teamDeathmatch` : `${KU}freeForAll`),
        className: TU()({
          ShootingBoardFfa: !eU
        }),
        meta: (0, GU.jsxs)(GU.Fragment, {
          children: [rU && (0, GU.jsx)("span", {
            children: RU(rU)
          }), "match" === kU && (0, GU.jsxs)("span", {
            children: [(0, GU.jsx)(hU.c, {
              name: "stopwatch"
            }), " ", (0, PU.e)(wU)]
          })]
        }),
        footer: (0, GU.jsxs)(GU.Fragment, {
          children: [(0, GU.jsx)("span", {
            children: RU(QU[OU(MU)])
          }), (0, GU.jsx)("span", {
            children: RU(`${KU}kdLegend`)
          })]
        }),
        children: [eU && aU.map((UU => (0, GU.jsx)(HU, {
          title: RU(lU[UU]),
          team: {
            id: UU,
            score: AU(UU),
            mine: UU === ZU
          },
          rows: DU.filter((oU => oU[2] === UU)),
          localId: FU
        }, UU))), !eU && (0, GU.jsx)(HU, {
          title: RU(`${KU}players`),
          team: null,
          rows: DU,
          localId: FU
        })]
      })
    }

    function HU(UU) {
      let {
        title: oU,
        team: yU,
        rows: qU,
        localId: RU
      } = UU;
      const {
        t: DU
      } = (0, pU.J)(), VU = (0, CU.p)(), kU = [{
        key: "name",
        header: (0, GU.jsxs)("span", {
          className: "MatchBoardTeam",
          children: [(0, GU.jsxs)("span", {
            children: [oU, (null === yU || void 0 === yU ? void 0 : yU.mine) && (0, GU.jsxs)("span", {
              className: "MatchBoardYou",
              children: [" \xb7 ", DU(`${KU}you`)]
            })]
          }), yU && (0, GU.jsx)("b", {
            children: yU.score
          })]
        })
      }, {
        key: "kills",
        header: (0, GU.jsx)("abbr", {
          title: DU(`${KU}kills`),
          children: DU(`${KU}killsShort`)
        })
      }, {
        key: "deaths",
        header: (0, GU.jsx)("abbr", {
          title: DU(`${KU}deaths`),
          children: DU(`${KU}deathsShort`)
        })
      }, {
        key: "score",
        header: DU(`${KU}score`)
      }];
      return (0, GU.jsx)(mU.f, {
        columns: kU,
        teamStyle: yU ? eU(yU.id, "tdm") : void 0,
        rows: qU,
        getRowKey: UU => UU[0],
        renderRow: (UU, oU) => {
          const [qU, DU, kU, MU, ZU, nU, hU] = UU, PU = oU + 1;
          return (0, GU.jsx)(mU.d, {
            playerId: qU,
            name: VU(DU),
            mine: qU === RU,
            dead: !hU,
            style: yU ? void 0 : eU(kU, "ffa"),
            lead: !yU && (0, GU.jsx)("span", {
              className: TU()("ShootingBoardPlace", `Place${PU}`),
              children: PU
            }),
            values: [MU, ZU, nU]
          })
        }
      })
    }
    var bU = yU(42283);

    function xU(UU) {
      return `shooting:${UU}`
    }
    class NU extends JU.b {
      constructor() {
        super(xU, {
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
      HT(UU, oU) {
        switch (UU) {
          case "shootingHud":
            return this.receiveHud(oU), !0;
          case RU: {
            const UU = oU;
            return this.set("lobby", {
              wire: UU,
              startsAt: "lobby" === UU[0] ? (0, bU.b)(UU[2], this.get("lobby").startsAt) : 0
            }), !0
          }
          case "shootingRoundEnd": {
            const UU = oU;
            return this.set("roundEnd", {
              wire: UU,
              lobbyAt: "roundEnd" === UU[0] ? performance.now() + UU[17] : 0
            }), !0
          }
          case "shootingLeaderboard":
            return this.set("leaderboard", oU), !0;
          case "shootingKillfeed":
            return this.set("killfeed", [...this.get("killfeed").slice(-11), this.entry(oU)]), !0;
          case "shootingEvent":
            return this.receiveEvent(oU), !0;
          default:
            return !1
        }
      }
      receiveHud(UU) {
        var oU;
        const yU = this.get("hud"),
          qU = (null === (oU = yU.wire) || void 0 === oU ? void 0 : oU[1]) === UU[1];
        yU.wire && !qU && (this.set("kill", null), this.set("tier", null), this.set("death", null)), this.set("hud", {
          wire: UU,
          endsAt: (0, bU.b)(UU[4], qU ? yU.endsAt : 0),
          spawnProtectionEndsAt: 0 === UU[13] ? 0 : (0, bU.b)(UU[13], yU.spawnProtectionEndsAt)
        })
      }
      receiveEvent(UU) {
        switch (UU[0]) {
          case "kill":
            this.set("kill", this.entry(UU));
            break;
          case "tier":
            this.set("tier", this.entry(UU));
            break;
          case "death":
            this.set("death", this.entry(UU))
        }
      }
    }
    var zU = yU(42287),
      vU = yU(42290),
      tU = yU(42298);

    function gU(UU) {
      var oU;
      let {
        store: yU,
        votes: qU,
        variation: RU
      } = UU;
      const {
        t: DU
      } = (0, pU.J)(), VU = (0, JU.e)(yU, "lobby");
      if ("lobby" !== VU.wire[0]) return null;
      const kU = VU.wire;
      return (0, GU.jsx)(zU.e, {
        status: (0, GU.jsx)(LU, {
          wire: kU,
          startsAt: VU.startsAt,
          variation: RU
        }),
        cards: kU[9].length > 0 && (0, GU.jsx)(tU.d, {
          maps: kU[9],
          myVoteWeight: null !== (oU = kU[10]) && void 0 !== oU ? oU : 1,
          votes: qU,
          imageDir: "shooting",
          mutationLabel: UU => "normal" === UU ? null : DU(sU[UU])
        })
      })
    }
    const LU = (0, qU.memo)((function(UU) {
      let {
        wire: oU,
        startsAt: yU,
        variation: qU
      } = UU;
      const {
        t: RU
      } = (0, pU.J)(), [, DU, , VU, kU, MU, ZU, nU, TU] = oU;
      return (0, GU.jsxs)(vU.h, {
        waiting: "waiting" === DU,
        startsAt: yU,
        children: ["tdm" === qU && (0, GU.jsxs)(GU.Fragment, {
          children: [(0, GU.jsx)(vU.b, {
            label: RU(lU.Blue),
            count: ZU,
            cap: nU,
            mine: "Blue" === TU,
            style: eU("Blue", "tdm")
          }), (0, GU.jsx)(vU.j, {
            onPad: "" !== TU
          }), (0, GU.jsx)(vU.b, {
            label: RU(lU.Red),
            count: MU,
            cap: nU,
            mine: "Red" === TU,
            style: eU("Red", "tdm")
          })]
        }), "ffa" === qU && (0, GU.jsx)(vU.f, {
          count: VU,
          max: kU
        })]
      })
    }));
    var IU = yU(21),
      BU = yU(1793),
      jU = yU(39455),
      SU = yU(36608),
      dU = yU(2325),
      uU = yU(42303);
    const XU = (0, qU.memo)((function(UU) {
      let {
        wire: oU,
        endsAt: yU,
        leaderboard: RU
      } = UU;
      const {
        t: DU
      } = (0, pU.J)(), {
        isTouchScreen: VU
      } = (0, IU.q)(["isTouchScreen"]), [kU, MU] = (0, qU.useState)(null), [ZU, nU] = (0, qU.useState)(null), TU = (0, SU.n)(ZU, kU, VU);
      (0, uU.c)(kU, TU);
      const [, , hU, PU, , mU, CU, wU, KU, FU, eU] = oU, lU = mU > 0 ? DU("cubeWarfareHud:firstTo", {
        target: mU
      }) : DU("cubeWarfareHud:timeLeft");
      return (0, GU.jsxs)("div", {
        ref: MU,
        className: "CubeWarfareScoreBarContainer",
        style: null === TU ? void 0 : {
          top: TU
        },
        children: [(0, GU.jsxs)("div", {
          ref: nU,
          className: "CubeWarfareScoreBar",
          children: ["tdm" === FU[0] && (0, GU.jsx)(WU, {
            myTeam: CU,
            redScore: FU[1],
            blueScore: FU[2],
            leaderboard: RU,
            target: "diamonds" === PU ? mU : 0,
            clock: (0, GU.jsx)(EU, {
              endsAt: yU,
              label: lU
            })
          }), "ffa" === FU[0] && (0, GU.jsx)(cU, {
            myTeam: CU,
            myScore: KU,
            myRank: FU[1],
            playerCount: FU[2],
            leader: FU[3],
            second: FU[4],
            spectating: wU,
            target: mU,
            clock: (0, GU.jsx)(EU, {
              endsAt: yU,
              label: lU
            })
          })]
        }), null !== eU && (0, GU.jsxs)("div", {
          className: "CubeWarfareScoreLine SmallTextBold",
          children: [(0, GU.jsx)("span", {
            children: DU("cubeWarfareHud:gungameKills", {
              kills: eU[0],
              target: mU
            })
          }), "" !== eU[2] && (0, GU.jsxs)(GU.Fragment, {
            children: [(0, GU.jsx)("span", {
              "aria-hidden": !0,
              children: "\xb7"
            }), (0, GU.jsx)("span", {
              children: DU("cubeWarfareHud:nextWeapon")
            }), (0, GU.jsx)("span", {
              className: "CubeWarfareScoreLineItem",
              children: (0, GU.jsx)(dU.d, {
                itemName: eU[2],
                amount: 0,
                gunTransform: "none"
              })
            })]
          })]
        }), null === eU && "diamonds" === PU && (0, GU.jsxs)("div", {
          className: "CubeWarfareScoreLine SmallTextBold",
          children: [(0, GU.jsx)("span", {
            className: "CubeWarfareScoreLineItem",
            children: (0, GU.jsx)(dU.d, {
              itemName: "Diamond",
              amount: 0
            })
          }), (0, GU.jsx)("span", {
            children: DU("cubeWarfareHud:collectDiamonds")
          })]
        }), null === eU && "diamonds" !== PU && "tdm" === hU && !wU && (0, GU.jsxs)("div", {
          className: "CubeWarfareScoreLine SmallTextBold",
          children: [(0, GU.jsx)("span", {
            children: DU("cubeWarfareHud:yourScore")
          }), (0, GU.jsx)("b", {
            children: KU
          })]
        })]
      })
    }));

    function EU(UU) {
      let {
        endsAt: oU,
        label: yU
      } = UU;
      const qU = (0, PU.m)(oU);
      return (0, GU.jsxs)("div", {
        className: "CubeWarfareClock",
        children: [(0, GU.jsx)("div", {
          className: TU()("CubeWarfareClockTime", {
            Urgent: qU < 60
          }),
          children: (0, PU.e)(qU)
        }), (0, GU.jsx)("div", {
          className: "CubeWarfareClockLabel",
          children: yU
        })]
      })
    }

    function WU(UU) {
      const {
        t: oU
      } = (0, pU.J)(), yU = oU => UU.leaderboard.filter((UU => UU[2] === oU)), qU = {
        team: "Red",
        name: oU(lU.Red),
        score: UU.redScore,
        members: yU("Red")
      }, RU = {
        team: "Blue",
        name: oU(lU.Blue),
        score: UU.blueScore,
        members: yU("Blue")
      }, [DU, VU] = "Blue" === UU.myTeam ? [RU, qU] : [qU, RU], kU = (yU, qU) => (0, GU.jsxs)("div", {
        className: TU()("CubeWarfareSide", qU, `Team-${yU.team}`, {
          Mine: yU.team === UU.myTeam
        }),
        style: eU(yU.team, "tdm"),
        children: [yU.team === UU.myTeam && (0, GU.jsx)("span", {
          className: "CubeWarfareYouTag",
          children: oU("shootingOverlays:you")
        }), (0, GU.jsx)("div", {
          className: "CubeWarfareHeads",
          children: yU.members.map((UU => {
            let [oU, , , , , , yU] = UU;
            return (0, GU.jsx)("span", {
              className: TU()("CubeWarfareHead", {
                Dead: !yU
              }),
              children: (0, GU.jsx)(CU.b, {
                playerId: oU
              })
            }, oU)
          }))
        }), (0, GU.jsxs)("div", {
          className: "CubeWarfareSideText",
          children: [(0, GU.jsx)("div", {
            className: "CubeWarfareSideName",
            children: (0, GU.jsx)("span", {
              className: "CubeWarfareSideLabel",
              children: yU.name
            })
          }), (0, GU.jsx)("div", {
            className: "CubeWarfareSideScore SmallTextBold",
            children: yU.score
          })]
        }), (0, GU.jsx)(iU, {
          score: yU.score,
          target: UU.target
        })]
      });
      return (0, GU.jsxs)(GU.Fragment, {
        children: [kU(DU, "Left"), UU.clock, kU(VU, "Right")]
      })
    }

    function cU(UU) {
      var oU;
      const {
        t: yU
      } = (0, pU.J)(), qU = (0, CU.p)(), RU = null !== (oU = UU.second) && void 0 !== oU ? oU : UU.spectating || UU.playerCount > 1 ? UU.leader : null;
      return (0, GU.jsxs)(GU.Fragment, {
        children: [!UU.spectating && (0, GU.jsxs)("div", {
          className: TU()("CubeWarfareSide", "Left", "Mine", "Ffa"),
          style: {
            "--team": (0, wU.Jb)(UU.myTeam)
          },
          children: [(0, GU.jsx)("span", {
            className: "CubeWarfareYouTag",
            children: yU("shootingOverlays:you")
          }), (0, GU.jsxs)("div", {
            className: "CubeWarfareSideText",
            children: [(0, GU.jsx)("div", {
              className: "CubeWarfareSideName",
              children: (0, GU.jsx)("span", {
                className: "CubeWarfareSideLabel",
                children: yU("cubeWarfareHud:rank", {
                  rank: UU.myRank
                })
              })
            }), (0, GU.jsx)("div", {
              className: "CubeWarfareSideScore SmallTextBold",
              children: UU.myScore
            })]
          }), (0, GU.jsx)(iU, {
            score: UU.myScore,
            target: UU.target
          })]
        }), UU.clock, null !== RU && (0, GU.jsxs)("div", {
          className: TU()("CubeWarfareSide", "Right", "Ffa"),
          children: [(0, GU.jsxs)("div", {
            className: "CubeWarfareSideText",
            children: [(0, GU.jsxs)("div", {
              className: "CubeWarfareSideName",
              children: [(0, GU.jsx)("span", {
                className: "CubeWarfareSideLabel",
                children: null !== UU.second ? yU("cubeWarfareHud:second") : yU("cubeWarfareHud:leader")
              }), (0, GU.jsx)("span", {
                className: "CubeWarfareSideWho",
                children: qU(RU[1])
              })]
            }), (0, GU.jsx)("div", {
              className: "CubeWarfareSideScore SmallTextBold",
              children: RU[2]
            })]
          }), (0, GU.jsx)(iU, {
            score: RU[2],
            target: UU.target
          })]
        })]
      })
    }

    function iU(UU) {
      let {
        score: oU,
        target: yU
      } = UU;
      return (0, GU.jsx)("div", {
        className: TU()("CubeWarfareStrip", {
          Progress: yU > 0
        }),
        children: yU > 0 && (0, GU.jsx)("i", {
          style: {
            transform: `scaleX(${Math.min(1,oU/yU)})`
          }
        })
      })
    }
    var fU = yU(39550);
    const Uo = (0, qU.memo)((function(UU) {
      let {
        wire: oU
      } = UU;
      const {
        isTouchScreen: yU
      } = (0, IU.q)(["isTouchScreen"]);
      return yU ? (0, GU.jsx)("div", {
        className: "CubeWarfarePerkColumnTouch",
        children: (0, GU.jsx)(oo, {
          wire: oU,
          touch: !0
        })
      }) : (0, GU.jsx)(fU.d, {
        placement: "bottomLeft",
        children: (0, GU.jsx)(oo, {
          wire: oU
        })
      })
    }));

    function oo(UU) {
      let {
        wire: oU,
        touch: yU = !1
      } = UU;
      const {
        t: qU
      } = (0, pU.J)(), RU = oU[11], DU = oU[12], VU = DU.findIndex((UU => {
        let [, oU] = UU;
        return RU < oU
      }));
      return (0, GU.jsxs)("div", {
        className: "CubeWarfarePerkColumn",
        children: [(0, GU.jsxs)("div", {
          className: "CubeWarfarePerkPoints SmallTextBold",
          children: [(0, GU.jsx)(hU.c, {
            name: "crosshairs"
          }), RU]
        }), DU.map(((UU, oU) => {
          let [kU, MU, ZU, nU, PU] = UU;
          const pU = RU >= MU,
            mU = 0 === oU ? 0 : DU[oU - 1][1],
            CU = pU ? 1 : oU === VU ? Math.max(0, (RU - mU) / (MU - mU)) : 0;
          return (0, GU.jsxs)("div", {
            className: TU()("CubeWarfarePerk", {
              Active: PU,
              Reached: pU,
              Next: oU === VU
            }),
            children: [(0, GU.jsxs)("div", {
              className: "CubeWarfarePerkTile",
              children: [!pU && (0, GU.jsx)("div", {
                className: "CubeWarfarePerkFill",
                style: {
                  transform: `scaleY(${CU})`
                }
              }), (0, GU.jsx)(hU.c, {
                name: nU || "lock"
              })]
            }), (0, GU.jsxs)("div", {
              className: "CubeWarfarePerkText SmallTextBold",
              children: [(0, GU.jsx)("span", {
                className: "CubeWarfarePerkName",
                children: ZU || qU("cubeWarfareHud:tier", {
                  tier: kU
                })
              }), (0, GU.jsxs)("small", {
                children: [pU && qU(PU ? "cubeWarfareHud:active" : "cubeWarfareHud:noPerk"), !pU && !yU && qU("cubeWarfareHud:toGo", {
                  count: MU - RU
                }), !pU && yU && (0, GU.jsxs)(GU.Fragment, {
                  children: [(0, GU.jsx)(hU.c, {
                    name: "crosshairs"
                  }), " ", MU]
                })]
              })]
            })]
          }, kU)
        }))]
      })
    }
    var yo = yU(42313);
    const qo = ["", "", "cubeWarfareHud:doubleKill", "cubeWarfareHud:tripleKill", "cubeWarfareHud:quadKill", "cubeWarfareHud:rampage"];

    function Ro(UU) {
      let {
        store: oU
      } = UU;
      const yU = Mo((0, JU.e)(oU, "kill"), 2500),
        qU = (0, CU.p)();
      return yU ? (0, GU.jsx)(Vo, {
        victimName: qU(yU.wire[2]),
        headshot: yU.wire[4],
        killsThisLife: yU.wire[5],
        gold: yU.wire[6]
      }, yU.seq) : null
    }

    function Do(UU) {
      let {
        store: oU
      } = UU;
      const yU = Mo((0, JU.e)(oU, "tier"), 3500);
      return yU ? (0, GU.jsx)(ko, {
        tier: yU.wire[1],
        perk: yU.wire[2],
        icon: yU.wire[3]
      }, yU.seq) : null
    }

    function Vo(UU) {
      let {
        victimName: oU,
        headshot: yU,
        killsThisLife: qU,
        gold: RU
      } = UU;
      const {
        t: DU
      } = (0, pU.J)(), VU = qo[Math.min(qU, qo.length - 1)];
      return (0, GU.jsxs)("div", {
        className: "CubeWarfareKillPop",
        children: [VU && (0, GU.jsx)("div", {
          className: "CubeWarfareMultiKill SmallTextBold",
          children: DU(VU)
        }), (0, GU.jsxs)("div", {
          className: "CubeWarfareKillLine SmallTextBold",
          children: [(0, GU.jsx)("span", {
            className: "CubeWarfareKillTag",
            children: DU("cubeWarfareHud:eliminated")
          }), (0, GU.jsx)("span", {
            className: "CubeWarfareKillName",
            children: oU
          })]
        }), (0, GU.jsxs)("div", {
          className: "CubeWarfareKillRewards",
          children: [RU > 0 && (0, GU.jsxs)("span", {
            className: "CubeWarfareReward Gold SmallTextBold",
            children: [`+${RU}`, (0, GU.jsx)(hU.c, {
              name: "coins",
              className: "CubeWarfareCoin"
            })]
          }), yU && (0, GU.jsxs)("span", {
            className: "CubeWarfareReward Headshot SmallTextBold",
            children: [(0, GU.jsx)(hU.c, {
              name: "crosshairs"
            }), DU("shootingOverlays:headshot")]
          })]
        })]
      })
    }

    function ko(UU) {
      let {
        tier: oU,
        perk: yU,
        icon: qU
      } = UU;
      const {
        t: RU
      } = (0, pU.J)();
      return (0, GU.jsxs)("div", {
        className: "CubeWarfareTierBanner",
        children: [(0, GU.jsx)("div", {
          className: "CubeWarfareTierIcon",
          children: (0, GU.jsx)(hU.c, {
            name: qU || "crosshairs"
          })
        }), (0, GU.jsxs)("div", {
          children: [(0, GU.jsx)("div", {
            className: "CubeWarfareTierTitle",
            children: RU("cubeWarfareHud:tierReached", {
              tier: oU
            })
          }), (0, GU.jsx)("div", {
            className: "CubeWarfareTierPerk SmallTextBold",
            children: yU ? RU("cubeWarfareHud:perkActive", {
              perk: yU
            }) : RU("cubeWarfareHud:noPerk")
          })]
        })]
      })
    }

    function Mo(UU, oU) {
      return (0, yo.c)(UU ? UU.at + oU : 0), UU && performance.now() - UU.at < oU ? UU : null
    }
    var Zo = yU(3761);

    function no() {
      var UU, oU;
      const yU = null === (UU = (0, Zo.g)("currencyAmounts")) || void 0 === UU || null === (oU = UU.gold) || void 0 === oU ? void 0 : oU.amount,
        [RU, DU] = (0, qU.useState)(0),
        VU = (0, qU.useRef)(yU);
      return (0, qU.useEffect)((() => {
        void 0 !== yU && void 0 !== VU.current && yU > VU.current && DU((UU => UU + 1)), VU.current = yU
      }), [yU]), void 0 === yU ? null : (0, GU.jsx)(fU.d, {
        placement: "statBars",
        children: (0, GU.jsxs)("div", {
          className: TU()("CubeWarfareWallet SmallTextBold", {
            Bump: RU > 0
          }),
          children: [(0, GU.jsx)(hU.c, {
            name: "coins",
            className: "CubeWarfareCoin"
          }), yU]
        }, RU)
      })
    }

    function To(UU) {
      let {
        endsAt: oU
      } = UU;
      return 0 === oU ? null : (0, GU.jsx)(Po, {
        endsAt: oU
      }, oU)
    }

    function ho(UU) {
      let {
        endsAt: oU
      } = UU;
      return (0, yo.c)(oU), oU <= performance.now() ? null : (0, GU.jsx)("div", {
        className: "CubeWarfareProtectionEdge"
      })
    }

    function Po(UU) {
      let {
        endsAt: oU
      } = UU;
      const {
        t: yU
      } = (0, pU.J)(), [RU] = (0, qU.useState)((() => Math.max(0, oU - performance.now())));
      return (0, yo.c)(oU), oU <= performance.now() ? null : (0, GU.jsxs)("div", {
        className: "CubeWarfareProtection",
        children: [(0, GU.jsx)(hU.c, {
          name: "shield-halved",
          className: "CubeWarfareProtectionIcon"
        }), (0, GU.jsxs)("div", {
          className: "CubeWarfareProtectionText SmallTextBold",
          children: [yU("cubeWarfareHud:spawnProtected"), (0, GU.jsx)("small", {
            children: yU("cubeWarfareHud:spawnProtectedHint")
          })]
        }), (0, GU.jsx)("div", {
          className: "CubeWarfareProtectionDrain",
          style: {
            "--cubeWarfareDrainMs": `${RU}ms`
          }
        })]
      })
    }
    var po = yU(42305),
      mo = yU(2390);
    const Co = UU => {
      var oU;
      const yU = null === (oU = UU.attributes.customAttributes) || void 0 === oU ? void 0 : oU.shotsLeft;
      return "number" === typeof yU && UU.clipSize ? (0, GU.jsx)(wo, {
        item: UU,
        shotsLeft: yU,
        clipSize: UU.clipSize
      }) : null
    };

    function wo(UU) {
      let {
        item: oU,
        shotsLeft: yU,
        clipSize: RU
      } = UU;
      const {
        t: DU
      } = (0, pU.J)(), VU = function(UU, oU, yU) {
        const [RU, DU] = (0, qU.useState)(null), VU = (0, qU.useRef)(UU), kU = (0, qU.useRef)(0);
        return (0, BU.i)("middleScreenBarInitiate", (UU => {
          let {
            duration: yU
          } = UU;
          yU >= 400 && VU.current < oU && DU({
            key: ++kU.current,
            ms: yU
          })
        })), (0, BU.i)("middleScreenBarRemove", (() => {
          DU(null)
        })), (0, qU.useEffect)((() => {
          const oU = UU > VU.current;
          VU.current = UU, oU && DU(null)
        }), [UU]), (0, qU.useEffect)((() => {
          DU(null)
        }), [yU]), (0, qU.useEffect)((() => {
          if (!RU) return;
          const UU = window.setTimeout((() => {
            DU(null)
          }), RU.ms);
          return () => {
            window.clearTimeout(UU)
          }
        }), [RU]), RU
      }(yU, RU, oU.instance), kU = yU <= Math.ceil(.25 * RU);
      return (0, GU.jsx)(fU.d, {
        placement: "statBars",
        children: (0, GU.jsxs)("div", {
          className: TU()("CubeWarfareAmmo", {
            Low: kU,
            Reloading: null !== VU
          }),
          children: [null === VU && (0, GU.jsxs)(GU.Fragment, {
            children: [(0, GU.jsx)("span", {
              className: "CubeWarfareAmmoMag SmallTextBold",
              children: yU
            }), (0, GU.jsx)("span", {
              className: "CubeWarfareAmmoClip SmallTextBold",
              children: `/ ${RU}`
            })]
          }), null !== VU && (0, GU.jsxs)("span", {
            className: "CubeWarfareAmmoReloading SmallTextBold",
            children: [DU("cubeWarfareHud:reloading"), (0, GU.jsx)("i", {
              className: "CubeWarfareAmmoReloadBar",
              style: {
                "--cubeWarfareReloadMs": `${VU.ms}ms`
              }
            }, VU.key)]
          }), (0, GU.jsx)("span", {
            className: "CubeWarfareAmmoGun",
            children: (0, GU.jsx)(dU.d, {
              itemName: oU.name,
              amount: 0,
              gunTransform: "none"
            })
          }), kU && null === VU && (0, GU.jsx)(mo.d, {
            noaAction: "ReloadGun",
            className: "CubeWarfareAmmoKey",
            padHidesKey: !0
          })]
        })
      })
    }

    function Ko(UU) {
      let {
        store: oU
      } = UU;
      const yU = (0, JU.e)(oU, "hud"),
        RU = (0, JU.e)(oU, "leaderboard"),
        DU = (0, CU.l)();
      ! function(UU) {
        (0, qU.useEffect)((() => {
          const oU = (0, jU.s)({
              headshot: (oU, yU) => {
                var qU;
                const RU = performance.now(),
                  DU = UU.get("killfeed").findLast((UU => {
                    let {
                      at: qU,
                      wire: DU
                    } = UU;
                    return DU[0] === oU && DU[1] === yU && RU - qU < 3e3
                  }));
                return null !== (qU = null === DU || void 0 === DU ? void 0 : DU.wire[3]) && void 0 !== qU && qU
              },
              streakLabel: UU => `\xd7${UU}`
            }),
            yU = (0, jU.o)(Co);
          return () => {
            oU(), yU()
          }
        }), [UU])
      }(oU);
      const VU = yU.wire;
      if (!VU || "match" !== VU[1] || DU) return null;
      const kU = !VU[7];
      return (0, GU.jsxs)("div", {
        className: "CubeWarfareHud",
        children: [(0, GU.jsx)(XU, {
          wire: VU,
          endsAt: yU.endsAt,
          leaderboard: RU
        }), kU && (0, GU.jsxs)(GU.Fragment, {
          children: [(0, GU.jsx)(Uo, {
            wire: VU
          }), (0, GU.jsx)(Fo, {
            store: oU,
            protectionEndsAt: yU.spawnProtectionEndsAt
          }), (0, GU.jsx)(no, {}), (0, GU.jsx)(ho, {
            endsAt: yU.spawnProtectionEndsAt
          })]
        })]
      })
    }

    function Fo(UU) {
      let {
        store: oU,
        protectionEndsAt: yU
      } = UU;
      const {
        isTouchScreen: qU
      } = (0, IU.q)(["isTouchScreen"]), RU = (0, BU.l)("aimingOverlay", "none"), DU = (0, GU.jsx)(To, {
        endsAt: yU
      }), VU = (0, GU.jsx)(Do, {
        store: oU
      }), kU = (0, GU.jsx)(Ro, {
        store: oU
      });
      if (!qU) return (0, GU.jsxs)(po.e, {
        place: "OverHotbar",
        children: [DU, VU, kU]
      });
      const MU = "sniper" === RU;
      return (0, GU.jsxs)(GU.Fragment, {
        children: [(0, GU.jsxs)(po.e, {
          place: "AboveCrosshair",
          hidden: MU,
          children: [DU, kU]
        }), (0, GU.jsx)(po.e, {
          place: "BelowCrosshair",
          hidden: MU,
          children: VU
        })]
      })
    }
    var eo = yU(42319),
      so = yU(390),
      ro = yU(1799),
      ao = yU(42324),
      Oo = yU(42335);

    function Jo(UU) {
      var oU;
      let {
        store: yU,
        variation: qU,
        state: RU
      } = UU;
      const {
        t: DU
      } = (0, pU.J)(), VU = (0, JU.e)(yU, "death"), kU = (0, JU.e)(yU, "leaderboard"), MU = (0, CU.p)(), ZU = (0, Oo.e)(VU, RU.alive), [, nU, TU, PU, mU, wU, eU, lU, sU] = null !== ZU && void 0 !== ZU ? ZU : [], rU = "player" === nU && "" !== TU, aU = null === (oU = kU.find((UU => UU[0] === TU))) || void 0 === oU ? void 0 : oU[2];
      return (0, GU.jsxs)("div", {
        className: "ShootingDeathCard MatchDeathCard",
        style: {
          "--team": rU && aU ? FU(aU, qU) : void 0
        },
        children: [(0, GU.jsx)(ao.e, {
          killerId: rU && null !== TU && void 0 !== TU ? TU : null,
          eyebrow: rU && DU(`${KU}killedBy`),
          title: rU ? MU(null !== PU && void 0 !== PU ? PU : "") : DU(Go(nU)),
          detail: mU && (0, GU.jsxs)(GU.Fragment, {
            children: [(0, GU.jsx)("span", {
              className: "ShootingDeathGun",
              children: (0, GU.jsx)(dU.d, {
                itemName: mU,
                amount: 0,
                gunTransform: "none"
              })
            }), (0, GU.jsx)("span", {
              children: mU
            }), wU && (0, GU.jsxs)("span", {
              className: "ShootingDeathHeadshot",
              children: [(0, GU.jsx)(hU.c, {
                name: "crosshairs"
              }), " ", DU(`${KU}headshot`)]
            })]
          }),
          state: RU
        }), ZU && (0, GU.jsxs)("div", {
          className: "ShootingDeathLife",
          children: [(0, GU.jsx)(CU.f, {
            value: String(eU),
            label: DU(`${KU}killsThisLife`)
          }), (0, GU.jsx)(CU.f, {
            icon: (0, GU.jsx)(hU.c, {
              name: "crosshairs"
            }),
            value: String(lU),
            label: DU(`${KU}streakPoints`)
          }), (0, GU.jsx)(CU.f, {
            icon: (0, GU.jsx)(hU.c, {
              name: "coins"
            }),
            value: `+${sU}`,
            label: DU(`${KU}goldEarned`),
            gold: !0
          })]
        }), (0, GU.jsxs)("div", {
          className: "ShootingDeathActions",
          children: [(0, GU.jsx)(ro.e, {
            className: "ShootingDeathLoadout",
            onClick: () => {
              IU.e.set({
                openEverythingMenuName: so.p.SHOP
              })
            },
            touchPressOn: "pointerup",
            children: (0, GU.jsxs)("span", {
              className: "ShootingDeathLoadoutText",
              children: [DU(`${KU}changeLoadout`), (0, GU.jsx)(mo.d, {
                noaAction: "OpenShop",
                padHidesKey: !0
              })]
            })
          }), (0, GU.jsx)("div", {
            className: "ShootingDeathStatus FullyFancyText",
            children: RU.status
          })]
        })]
      })
    }

    function Go(UU) {
      switch (UU) {
        case "self":
          return `${KU}diedSelf`;
        case "void":
          return `${KU}diedVoid`;
        default:
          return "respawnPage:youDied"
      }
    }
    var Yo = yU(2385);
    const Qo = [1, 0, 2],
      Ao = [`${KU}place1`, `${KU}place2`, `${KU}place3`],
      Ho = [`${KU}place1Short`, `${KU}place2Short`, `${KU}place3Short`],
      bo = {
        streak: `${KU}reasonTimeUp_streak`,
        diamonds: `${KU}reasonTimeUp_diamonds`,
        kills: `${KU}reasonTimeUp_kills`
      },
      xo = {
        streak: null,
        diamonds: `${KU}reasonTarget_diamonds`,
        kills: `${KU}reasonTarget_kills`
      };

    function No(UU) {
      let {
        store: oU
      } = UU;
      const yU = (0, JU.e)(oU, "roundEnd"),
        qU = (0, JU.e)(oU, "hud").wire,
        RU = (0, Yo.i)("localPlayerAlive"),
        DU = (0, PU.m)(yU.lobbyAt),
        VU = (0, CU.l)();
      return "roundEnd" !== yU.wire[0] || !qU || !RU || DU <= 0 || VU ? null : (0, GU.jsx)(zo, {
        wire: yU.wire,
        hud: qU,
        lobbyAt: yU.lobbyAt,
        secondsLeft: DU
      }, yU.lobbyAt)
    }
    const zo = (0, qU.memo)((function(UU) {
      let {
        wire: oU,
        hud: yU,
        lobbyAt: RU,
        secondsLeft: DU
      } = UU;
      const {
        t: VU
      } = (0, pU.J)(), [kU] = (0, qU.useState)((() => Math.max(0, RU - performance.now()))), MU = (0, CU.p)(), [, ZU, nU, PU, , mU, wU, FU, sU, rU, , aU, JU, YU, QU, AU, HU, bU] = oU, [, , xU, NU, , zU, vU, tU] = yU, gU = "tdm" === xU, LU = UU => UU === vU ? VU(`${KU}teamYours`, {
        team: VU(lU[UU])
      }) : VU(lU[UU]);
      return (0, GU.jsxs)("div", {
        className: TU()("ShootingResults", "win" === ZU ? "Won" : "Lost"),
        style: {
          "--lobbyMs": `${bU}ms`,
          "--lobbyElapsedMs": `${Math.max(0,bU-kU)}ms`
        },
        children: [(0, GU.jsx)(CU.e, {
          children: vo(VU, oU, gU, tU, MU)
        }), (0, GU.jsxs)("div", {
          className: "ShootingResultsScore FullyFancyText",
          children: [gU && (0, GU.jsxs)(GU.Fragment, {
            children: [(0, GU.jsx)("span", {
              className: "ShootingResultsTeam",
              children: LU("Red")
            }), (0, GU.jsx)("b", {
              style: eU("Red", "tdm"),
              children: FU
            }), (0, GU.jsx)("span", {
              className: "ShootingResultsDash",
              children: "\u2013"
            }), (0, GU.jsx)("b", {
              style: eU("Blue", "tdm"),
              children: sU
            }), (0, GU.jsx)("span", {
              className: "ShootingResultsTeam",
              children: LU("Blue")
            })]
          }), !gU && ("win" === ZU || "" !== mU) && (0, GU.jsxs)(GU.Fragment, {
            children: [(0, GU.jsx)("span", {
              className: "ShootingResultsTeam",
              children: "win" === ZU ? VU(`${KU}youWonWith`) : VU(`${KU}playerWonWith`, {
                name: MU(mU)
              })
            }), (0, GU.jsx)("b", {
              style: eU(PU, "ffa"),
              children: rU
            })]
          })]
        }), (0, GU.jsx)("div", {
          className: "ShootingResultsWhy SmallTextBold",
          children: to(VU, wU, gU, OU(NU), zU)
        }), aU.length > 0 && (0, GU.jsx)("div", {
          className: "ShootingResultsPodium",
          children: Qo.filter((UU => UU < aU.length)).map((UU => (0, GU.jsx)(go, {
            entry: aU[UU],
            place: UU,
            mvp: aU[UU][0] === JU,
            tdm: gU
          }, UU)))
        }), !tU && (0, GU.jsxs)("div", {
          className: "ShootingResultsYou",
          children: [(0, GU.jsx)(CU.f, {
            value: String(YU),
            label: VU(`${KU}kills`)
          }), (0, GU.jsx)(CU.f, {
            value: String(QU),
            label: VU(`${KU}deaths`)
          }), (0, GU.jsx)(CU.f, {
            icon: (0, GU.jsx)(hU.c, {
              name: "crosshairs"
            }),
            value: String(AU),
            label: VU(`${KU}bestStreak`)
          }), (0, GU.jsx)(CU.f, {
            icon: (0, GU.jsx)(hU.c, {
              name: "coins"
            }),
            value: `+${HU}`,
            label: VU(`${KU}goldEarned`),
            gold: !0
          })]
        }), (0, GU.jsxs)("div", {
          className: "ShootingResultsNext SmallTextBold",
          children: [(0, GU.jsx)("span", {
            children: VU(`${KU}backToLobby`, {
              seconds: String(DU)
            })
          }), (0, GU.jsx)("span", {
            className: "ShootingResultsBar",
            children: (0, GU.jsx)("i", {})
          })]
        })]
      })
    }));

    function vo(UU, oU, yU, qU, RU) {
      const [, DU, VU, kU, , MU] = oU;
      return qU && yU ? UU(`${KU}teamWins`, {
        team: rU(kU) ? UU(lU[kU]) : kU
      }) : qU ? "" === MU ? UU(`${KU}matchOver`) : UU(`${KU}playerWins`, {
        name: RU(MU)
      }) : "win" === DU ? UU(`${KU}victory`) : yU || 0 === VU ? UU(`${KU}defeat`) : VU <= Ao.length ? UU(Ao[VU - 1]) : UU(`${KU}placeNth`, {
        place: String(VU)
      })
    }

    function to(UU, oU, yU, qU, RU) {
      switch (oU) {
        case "timeUp":
          return UU(bo[qU]);
        case "target": {
          const oU = xo[qU];
          return oU && RU > 0 ? UU(oU, {
            target: String(RU)
          }) : UU(`${KU}reasonTarget`)
        }
        case "lastTeam":
          return UU(yU ? `${KU}reasonLastTeam` : `${KU}reasonLastPlayer`)
      }
    }

    function go(UU) {
      let {
        entry: oU,
        place: yU,
        mvp: qU,
        tdm: RU
      } = UU;
      const {
        t: DU
      } = (0, pU.J)(), VU = (0, CU.p)(), [kU, MU, ZU, nU, PU] = oU, mU = (0, CU.j)();
      return (0, GU.jsxs)("div", {
        className: TU()("ShootingPodiumCard", `Place${yU+1}`, {
          Mvp: qU,
          Mine: kU === mU,
          Team: RU
        }),
        style: RU ? eU(ZU, "tdm") : void 0,
        children: [qU && (0, GU.jsx)("span", {
          className: "ShootingPodiumCrown",
          children: (0, GU.jsx)(hU.c, {
            name: "crown"
          })
        }), (0, GU.jsx)("div", {
          className: "ShootingPodiumHead",
          children: (0, GU.jsx)(CU.b, {
            playerId: kU
          })
        }), (0, GU.jsxs)("div", {
          className: "ShootingPodiumPlace SmallTextBold",
          children: [DU(Ho[yU]), qU && ` \xb7 ${DU(`${KU}mvp`)}`]
        }), (0, GU.jsx)("div", {
          className: "ShootingPodiumName SmallTextBold",
          children: VU(MU)
        }), (0, GU.jsx)("div", {
          className: "ShootingPodiumStats SmallTextBold",
          children: DU(`${KU}podiumStats`, {
            kills: String(nU),
            score: String(PU)
          })
        })]
      })
    }

    function Lo(UU) {
      var oU, yU;
      let {
        store: RU,
        variation: DU
      } = UU;
      const kU = "lobby" !== (null !== (oU = null === (yU = (0, JU.e)(RU, "hud").wire) || void 0 === yU ? void 0 : yU[1]) && void 0 !== oU ? oU : "lobby");
      return (0, eo.d)(kU), (0, qU.useEffect)((() => (0, VU.R)((UU => (0, GU.jsx)(Jo, {
        store: RU,
        variation: DU,
        state: UU
      })))), [RU, DU]), (0, GU.jsx)(No, {
        store: RU
      })
    }

    function Io(UU) {
      return (0, GU.jsxs)(GU.Fragment, {
        children: [(0, GU.jsx)(Ko, {
          ...UU
        }), (0, GU.jsx)(Lo, {
          ...UU
        }), (0, GU.jsx)(gU, {
          ...UU
        })]
      })
    }
    const Bo = "CubeWarfareUi",
      jo = "CubeWarfareFfa",
      So = function(UU, oU, yU, DU) {
        let {
          localPlayerId: nU
        } = DU;
        const TU = new NU,
          hU = "tdm" === yU ? "tdm" : "ffa";
        let PU = null,
          pU = null,
          mU = null;
        return {
          onCreate: UU => {
            document.body.classList.add(Bo), document.body.classList.toggle(jo, "ffa" === hU), pU = new MU.c(UU, nU), mU = (0, ZU.h)(UU), PU = (0, VU.T)((0, qU.createElement)(qU.Fragment, null, (0, qU.createElement)(kU.d, {
              controller: pU
            }), (0, qU.createElement)(Io, {
              store: TU,
              votes: mU,
              variation: hU
            })), {
              content: (0, qU.createElement)(AU, {
                store: TU,
                variation: hU
              })
            })
          },
          onClose: () => {
            var UU, oU, yU;
            document.body.classList.remove(Bo, jo), null === (UU = PU) || void 0 === UU || UU(), PU = null, null === (oU = pU) || void 0 === oU || oU.dispose(), pU = null, null === (yU = mU) || void 0 === yU || yU.dispose(), mU = null
          },
          onAfterRender: (UU, oU) => {
            var yU;
            null === (yU = pU) || void 0 === yU || yU.frame(oU.cameraHeading)
          },
          onReceivedMessageFromServer: (UU, oU) => {
            if (TU.HT(UU, oU), UU === RU) {
              var yU;
              const UU = TU.get("lobby").wire;
              null === (yU = mU) || void 0 === yU || yU.onCards("lobby" === UU[0] ? UU[9] : [])
            }
          }
        }
      }
  },
  42305: (UU, oU, yU) => {
    yU.d(oU, {
      e: () => kU
    });
    var qU = yU(1350),
      RU = yU.n(qU),
      DU = yU(39550),
      VU = yU(1548);

    function kU(UU) {
      let {
        place: oU,
        hidden: yU = !1,
        children: qU
      } = UU;
      return "OverHotbar" !== oU ? (0, VU.jsx)("div", {
        className: RU()("ClientGameCentreSlot", oU, {
          Hidden: yU
        }),
        children: qU
      }) : (0, VU.jsx)(DU.d, {
        children: (0, VU.jsx)("div", {
          className: "ClientGameOverHotbar",
          children: (0, VU.jsx)("div", {
            className: "ClientGameCentreSlot OverHotbar",
            children: qU
          })
        })
      })
    }
  },
  42549: (UU, oU, yU) => {
    yU.d(oU, {
      d: () => DU
    });
    var qU = yU(68),
      RU = yU(1548);
    const DU = (0, qU.memo)((function(UU) {
      let {
        controller: oU
      } = UU;
      return (0, RU.jsxs)("div", {
        className: "DamageFeedback",
        ref: oU.bindElement,
        children: [(0, RU.jsx)("div", {
          className: "DamageFeedbackLow",
          children: (0, RU.jsx)("div", {
            className: "DamageFeedbackShade"
          })
        }), (0, RU.jsx)("div", {
          className: "DamageFeedbackArcs"
        })]
      })
    }))
  },
  42543: (UU, oU, yU) => {
    yU.d(oU, {
      c: () => kU
    });
    var qU = yU(28);
    const RU = "DamageFeedbackArcsShown",
      DU = .45,
      VU = .2;
    class kU {
      constructor(UU, oU) {
        let {
          arcs: yU = !0,
          edgeGlow: RU = !0,
          lowHealthShade: DU = !0,
          enabled: VU = !0
        } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        this.api = UU, this.localPlayerId = oU, this.root = null, this.lowLayer = null, this.arcLayer = null, this.arcs = [], this.flashes = [], this.lastHealthPool = null, this.lastDrop = {
          frac: 0,
          at: -1 / 0
        }, this.maxHealth = null, this.Jq = 1, this.dead = !1, this.enabled = void 0, this.parts = void 0, this.cameraHeading = 0, this.token = void 0, this.readHealth = NaN, this.readShield = NaN, this.readMaxHealth = NaN, this.bindElement = UU => {
          var oU, yU;
          this.clearHits(), this.root = UU, this.lowLayer = null !== (oU = null === UU || void 0 === UU ? void 0 : UU.querySelector(".DamageFeedbackLow")) && void 0 !== oU ? oU : null, this.arcLayer = null !== (yU = null === UU || void 0 === UU ? void 0 : UU.querySelector(".DamageFeedbackArcs")) && void 0 !== yU ? yU : null, this.showRoot(), this.drawLow()
        }, this.parts = {
          arcs: yU,
          edgeGlow: RU,
          lowHealthShade: DU
        }, this.enabled = VU, this.token = qU.m.subscribe("damagedByOtherPlayer", (UU => {
          let {
            direction: oU,
            aq: yU
          } = UU;
          this.onHurt(oU, yU)
        })), this.syncHealth(), this.showCustomDamage()
      }
      KJ(UU) {
        UU !== this.enabled && (this.enabled = UU, this.showCustomDamage(), UU || this.clearHits(), this.showRoot())
      }
      frame(UU) {
        this.syncHealth(), this.cameraHeading = UU;
        for (const oU of this.arcs) this.drawArcAngle(oU)
      }
      dispose() {
        qU.m.unsubscribe(this.token), this.clearHits(), document.body.classList.remove(RU)
      }
      showCustomDamage() {
        document.body.classList.toggle(RU, this.enabled && this.parts.arcs)
      }
      showRoot() {
        this.root && (this.root.style.display = this.enabled ? "" : "none")
      }
      syncHealth() {
        const UU = this.api.getClientOption(this.localPlayerId, "_health"),
          oU = this.api.getClientOption(this.localPlayerId, "_shield"),
          yU = this.api.getClientOption(this.localPlayerId, "_totalMaxHealth");
        if (Object.is(UU, this.readHealth) && Object.is(oU, this.readShield) && Object.is(yU, this.readMaxHealth)) return;
        if (this.readHealth = UU, this.readShield = oU, this.readMaxHealth = yU, null === UU || void 0 === UU || !yU) return this.lastHealthPool = null, this.maxHealth = null, this.Jq = 1, this.dead = !1, void this.drawLow();
        const qU = UU + (null !== oU && void 0 !== oU ? oU : 0);
        if (null !== this.lastHealthPool && qU < this.lastHealthPool) {
          const UU = performance.now(),
            oU = (this.lastHealthPool - qU) / yU;
          this.lastDrop = UU - this.lastDrop.at < 300 ? {
            frac: this.lastDrop.frac + oU,
            at: this.lastDrop.at
          } : {
            frac: oU,
            at: UU
          }
        }
        this.dead = UU <= 0, this.dead && this.clearHits(), this.lastHealthPool = qU, this.maxHealth = yU, this.Jq = UU > 0 ? UU / yU : 1, this.drawLow()
      }
      onHurt(UU, oU) {
        if (this.syncHealth(), this.dead || !this.enabled) return;
        const yU = Math.min(1, this.takeDamageFrac(oU) / .3);
        null !== UU && this.parts.arcs && this.showArc(UU, yU), this.parts.edgeGlow && this.flashEdge(null === UU ? null : UU - this.cameraHeading, .4 + .6 * yU)
      }
      takeDamageFrac(UU) {
        if (void 0 !== UU && this.maxHealth) return UU / this.maxHealth;
        if (performance.now() - this.lastDrop.at >= 300) return .12;
        const {
          frac: oU
        } = this.lastDrop;
        return this.lastDrop = {
          frac: 0,
          at: -1 / 0
        }, oU
      }
      drawLow() {
        if (!this.lowLayer || !this.parts.lowHealthShade) return;
        const UU = ZU((DU - this.Jq) / .25),
          oU = ZU((VU - this.Jq) / .15000000000000002),
          yU = this.Jq < DU;
        this.lowLayer.classList.toggle("Active", yU), this.lowLayer.classList.toggle("Critical", this.Jq < VU), this.lowLayer.style.opacity = String(yU ? .55 + .3 * UU + .15 * oU : 0)
      }
      showArc(UU, oU) {
        var yU, qU;
        if (!this.arcLayer) return;
        let RU = this.arcs.find((oU => MU(oU.direction, UU) < .6));
        if (!RU) {
          const oU = document.createElement("div");
          oU.className = "DamageFeedbackArc", oU.appendChild(document.createElement("div")).className = "DamageFeedbackArcBand", this.arcLayer.appendChild(oU), RU = {
            element: oU,
            direction: UU,
            drawnAngle: null,
            fade: null,
            pop: null
          }, this.arcs.push(RU)
        }
        RU.direction = UU, this.drawArcAngle(RU);
        const DU = RU.fade ? Number(getComputedStyle(RU.element).opacity) : 0;
        null === (yU = RU.fade) || void 0 === yU || yU.cancel(), null === (qU = RU.pop) || void 0 === qU || qU.cancel(), RU.element.style.opacity = "1";
        const VU = RU.element.animate([{
          opacity: DU
        }, {
          opacity: 1
        }], 144);
        RU.fade = VU, RU.pop = RU.element.animate([{
          scale: 1.1 + (1.16 - 1.1) * oU
        }, {
          scale: 1
        }], {
          duration: 160,
          easing: "cubic-bezier(0.2, 0.7, 0.3, 1)"
        });
        const kU = RU;
        VU.onfinish = () => {
          if (kU.fade !== VU) return;
          const UU = kU.element.animate([{
            opacity: 1
          }, {
            opacity: 0
          }], {
            delay: 936,
            duration: 864,
            easing: "cubic-bezier(0.4, 0, 0.7, 1)",
            fill: "forwards"
          });
          UU.startTime = VU.startTime, kU.fade = UU, UU.onfinish = () => {
            kU.fade === UU && (kU.element.remove(), nU(this.arcs, kU))
          }
        }
      }
      drawArcAngle(UU) {
        const oU = UU.direction - this.cameraHeading;
        (null === UU.drawnAngle || Math.abs(oU - UU.drawnAngle) > .005) && (UU.drawnAngle = oU, UU.element.style.rotate = `${oU}rad`)
      }
      flashEdge(UU, oU) {
        var yU, qU, RU;
        if (!this.root) return;
        let DU = this.flashes.find((oU => null === oU.angle || null === UU ? oU.angle === UU : MU(oU.angle, UU) < .5));
        if (!DU) {
          const oU = document.createElement("div");
          oU.className = "DamageFeedbackFlash";
          const yU = oU.appendChild(document.createElement("div"));
          yU.className = "DamageFeedbackFlashGlow", this.root.insertBefore(oU, this.arcLayer), DU = {
            element: oU,
            glow: yU,
            angle: UU,
            level: 0,
            animation: null
          }, this.flashes.push(DU)
        }
        const VU = null === (yU = DU.animation) || void 0 === yU || null === (qU = yU.effect) || void 0 === qU ? void 0 : qU.getComputedTiming().progress,
          kU = null === VU || void 0 === VU ? 0 : DU.level * (1 - VU);
        DU.level = Math.min(1, Math.max(oU, kU + .6 * oU)), DU.angle = UU;
        const {
          x: ZU,
          y: TU,
          rx: hU,
          ry: PU
        } = function(UU, oU) {
          const yU = window.innerWidth,
            qU = window.innerHeight;
          if (null === UU) return {
            x: yU / 2,
            y: qU / 2,
            rx: 0,
            ry: 0
          };
          const RU = Math.sin(UU),
            DU = -Math.cos(UU),
            VU = yU / 2 / Math.max(1e-6, Math.abs(RU)),
            kU = qU / 2 / Math.max(1e-6, Math.abs(DU)),
            MU = Math.min(VU, kU),
            ZU = Math.round(yU / 2 + RU * MU),
            nU = Math.round(qU / 2 + DU * MU),
            TU = qU / 100 * (.85 + .25 * oU),
            hU = VU <= kU,
            PU = Math.round((hU ? 30 : 74) * TU),
            pU = Math.round((hU ? 58 : 26) * TU);
          return {
            x: ZU,
            y: nU,
            rx: PU,
            ry: pU
          }
        }(UU, DU.level), {
          style: pU
        } = DU.glow;
        DU.glow.classList.toggle("Everywhere", null === UU), pU.setProperty("--glowX", `${ZU}px`), pU.setProperty("--glowY", `${TU}px`), pU.setProperty("--glowRx", `${hU}px`), pU.setProperty("--glowRy", `${PU}px`), DU.element.style.transformOrigin = `${ZU}px ${TU}px`, null === (RU = DU.animation) || void 0 === RU || RU.cancel();
        const mU = DU.element.animate([{
          opacity: 0,
          scale: .82,
          easing: "cubic-bezier(0.2, 0.8, 0.3, 1)"
        }, {
          opacity: DU.level,
          scale: 1,
          offset: .12,
          easing: "linear"
        }, {
          opacity: .8 * DU.level,
          offset: .38,
          easing: "cubic-bezier(0.4, 0, 0.7, 1)"
        }, {
          opacity: 0,
          scale: .92
        }], {
          duration: 520 + 180 * DU.level
        });
        DU.animation = mU;
        const CU = DU;
        mU.onfinish = () => {
          CU.animation === mU && (CU.element.remove(), nU(this.flashes, CU))
        }
      }
      clearHits() {
        for (const qU of this.arcs) {
          var UU, oU;
          null === (UU = qU.fade) || void 0 === UU || UU.cancel(), qU.fade = null, null === (oU = qU.pop) || void 0 === oU || oU.cancel(), qU.element.remove()
        }
        this.arcs.length = 0;
        for (const qU of this.flashes) {
          var yU;
          null === (yU = qU.animation) || void 0 === yU || yU.cancel(), qU.element.remove()
        }
        this.flashes.length = 0
      }
    }

    function MU(UU, oU) {
      return Math.abs(Math.atan2(Math.sin(UU - oU), Math.cos(UU - oU)))
    }

    function ZU(UU) {
      return Math.max(0, Math.min(1, UU))
    }

    function nU(UU, oU) {
      const yU = UU.indexOf(oU); - 1 !== yU && UU.splice(yU, 1)
    }
  },
  42287: (UU, oU, yU) => {
    yU.d(oU, {
      e: () => kU
    });
    var qU = yU(39550),
      RU = yU(2385),
      DU = yU(42272),
      VU = yU(1548);

    function kU(UU) {
      let {
        status: oU,
        cards: yU
      } = UU;
      const kU = (0, RU.i)("localPlayerAlive");
      return (0, DU.l)() ? null : (0, VU.jsxs)(VU.Fragment, {
        children: [oU, kU && yU && (0, VU.jsx)(qU.d, {
          children: yU
        })]
      })
    }
  },
  42290: (UU, oU, yU) => {
    yU.d(oU, {
      b: () => mU,
      f: () => wU,
      h: () => PU,
      j: () => CU
    });
    var qU = yU(68),
      RU = yU(1350),
      DU = yU.n(RU),
      VU = yU(1721),
      kU = yU(36608),
      MU = yU(39579),
      ZU = yU(21),
      nU = yU(1440),
      TU = yU(1548);
    const hU = 10;

    function PU(UU) {
      let {
        waiting: oU,
        startsAt: yU,
        children: RU
      } = UU;
      const [DU, VU] = (0, qU.useState)(null), [MU, ZU] = (0, qU.useState)(null), nU = (0, kU.n)(DU, MU);
      return (0, TU.jsx)("div", {
        ref: ZU,
        className: "LobbyStatusContainer",
        style: null === nU ? void 0 : {
          top: nU
        },
        children: (0, TU.jsxs)("div", {
          ref: VU,
          className: "LobbyStatus",
          children: [(0, TU.jsx)(pU, {
            waiting: oU,
            startsAt: yU
          }), void 0 !== RU && (0, TU.jsx)("div", {
            className: "LobbyStatusRow",
            children: RU
          })]
        })
      })
    }

    function pU(UU) {
      let {
        waiting: oU,
        startsAt: yU
      } = UU;
      const {
        t: qU
      } = (0, nU.J)(), RU = (0, MU.m)(oU ? 0 : yU);
      return (0, TU.jsxs)("div", {
        className: "LobbyCountdown",
        children: [oU && (0, TU.jsx)("span", {
          className: "LobbyCountdownLabel",
          children: qU("clientGameLobby:waiting")
        }), !oU && (0, TU.jsxs)(TU.Fragment, {
          children: [(0, TU.jsx)("span", {
            className: "LobbyCountdownLabel",
            children: qU("clientGameLobby:startingIn")
          }), (0, TU.jsx)("span", {
            className: DU()("LobbyCountdownTime", {
              Soon: RU < hU
            }),
            children: (0, MU.e)(RU)
          })]
        })]
      })
    }

    function mU(UU) {
      let {
        count: oU,
        cap: yU,
        mine: qU,
        style: RU,
        label: VU,
        className: kU,
        title: MU
      } = UU;
      const {
        t: ZU
      } = (0, nU.J)();
      return (0, TU.jsxs)("span", {
        className: DU()("LobbyPad", kU, {
          Mine: qU,
          Full: oU >= yU
        }),
        style: RU,
        title: MU,
        children: [VU, (0, TU.jsx)("span", {
          className: "LobbyPadCount",
          children: ZU("clientGameLobby:teamCount", {
            count: oU,
            cap: yU
          })
        })]
      })
    }

    function CU(UU) {
      let {
        onPad: oU
      } = UU;
      const {
        t: yU
      } = (0, nU.J)(), {
        isTouchScreen: qU
      } = (0, ZU.q)(["isTouchScreen"]);
      return (0, TU.jsx)("span", {
        className: "LobbyTeamHint",
        children: yU(qU ? "clientGameLobby:teamHintTouch" : oU ? "clientGameLobby:teamHintSwitch" : "clientGameLobby:teamHintPick")
      })
    }

    function wU(UU) {
      let {
        count: oU,
        max: yU
      } = UU;
      const {
        t: qU
      } = (0, nU.J)();
      return (0, TU.jsxs)("span", {
        className: "LobbyPlayers",
        children: [(0, TU.jsx)(VU.c, {
          name: "user-group"
        }), qU("clientGameLobby:players", {
          count: oU,
          max: yU
        })]
      })
    }
  },
  42258: (UU, oU, yU) => {
    yU.d(oU, {
      d: () => VU,
      h: () => MU
    });
    var qU = yU(42265),
      RU = yU(41408),
      DU = yU(28);
    const VU = "clientGame:mapVote";
    class kU {
      constructor(UU, oU) {
        this.MT = UU, this.api = oU, this.view = {
          hidden: !1,
          pending: null
        }, this.unsent = !1, this.spacingTimer = null, this.cardsKey = "", this.pendingTimer = null, this.vote = UU => {
          this.unsent = !0, this.set({
            ...this.view,
            pending: UU
          }), this.flush()
        }, this.setHidden = UU => {
          this.set({
            ...this.view,
            hidden: UU
          })
        }
      }
      getView() {
        return this.view
      }
      onCards(UU) {
        const oU = UU.map((UU => UU[0])).join("\n");
        if (oU !== this.cardsKey) return this.cardsKey = oU, this.unsent = !1, void this.set({
          hidden: !1,
          pending: null
        });
        const yU = this.view.pending;
        if (null === yU) return;
        const qU = UU.find((UU => UU[0] === yU));
        (!qU || qU[6] && !this.unsent) && (this.unsent = !1, this.set({
          ...this.view,
          pending: null
        }))
      }
      dispose() {
        this.clearPendingTimer(), null !== this.spacingTimer && (clearTimeout(this.spacingTimer), this.spacingTimer = null)
      }
      flush() {
        const UU = this.view.pending;
        this.unsent && null !== UU && null === this.spacingTimer && (this.unsent = !1, this.api.sendMessageToServer(qU.b, {
          lobbyMapKey: UU
        }), this.spacingTimer = setTimeout((() => {
          this.spacingTimer = null, this.flush()
        }), 1e3), this.clearPendingTimer(), this.pendingTimer = setTimeout((() => {
          this.pendingTimer = null, this.unsent || this.view.pending !== UU || this.set({
            ...this.view,
            pending: null
          })
        }), RU.b))
      }
      clearPendingTimer() {
        null !== this.pendingTimer && (clearTimeout(this.pendingTimer), this.pendingTimer = null)
      }
      set(UU) {
        this.view = UU, this.MT(UU)
      }
    }

    function MU(UU) {
      return new kU((UU => {
        DU.m.MT(VU, UU, !0)
      }), UU)
    }
  },
  42298: (UU, oU, yU) => {
    yU.d(oU, {
      d: () => HU
    });
    var qU = yU(68),
      RU = yU(1350),
      DU = yU.n(RU),
      VU = yU(42265),
      kU = yU(2456),
      MU = yU(2466),
      ZU = yU(1721),
      nU = yU(2501),
      TU = yU(2510),
      hU = yU(2451),
      PU = yU(1799),
      pU = yU(6381),
      mU = yU(3673),
      CU = yU(2390),
      wU = yU(5910),
      KU = yU(4084),
      FU = yU(1793),
      eU = yU(1560),
      lU = yU(1569),
      sU = yU(21),
      rU = yU(2385),
      aU = yU(1440),
      OU = yU(1831),
      JU = yU(42258),
      GU = yU(1548);
    const YU = "MapVoteStripOpen",
      QU = "mapVoteStrip",
      AU = 8;

    function HU(UU) {
      var oU, yU, RU, kU, pU;
      let {
        maps: mU,
        myVoteWeight: rU,
        votes: AU,
        imageDir: HU,
        mutationLabel: xU,
        className: NU
      } = UU;
      const {
        t: zU
      } = (0, aU.J)(), vU = (0, MU.usePurchasesAllowed)(), tU = rU > 1, gU = !tU && vU && (0, nU.e)(Date.now()), LU = (0, FU.l)(JU.d, AU.getView()), {
        isTouchScreen: IU,
        openInGameMenuName: BU,
        openEverythingMenuName: jU,
        loadingOverlayVisible: SU
      } = (0, sU.q)(["isTouchScreen", "openInGameMenuName", "openEverythingMenuName", "loadingOverlayVisible"]), dU = null !== BU || null !== jU, uU = (0, KU.b)(), XU = !IU && !LU.hidden && !dU && !uU;
      (0, wU.e)(!0, XU, QU, !0);
      const EU = XU && !SU;
      (0, qU.useEffect)((() => {
        if (!EU) return;
        const UU = UU => {
          var oU;
          if (!UU.isTrusted || "mouse" !== UU.pointerType || UU.target !== (null === (oU = (0, lU.X)().gameRender()) || void 0 === oU ? void 0 : oU.canvas)) return;
          const yU = (0, eU.n)();
          1 === yU.length && yU[0] === QU && (AU.setHidden(!0), (0, eU.o)(QU))
        };
        return window.addEventListener("pointerdown", UU, {
          capture: !0
        }), () => {
          window.removeEventListener("pointerdown", UU, {
            capture: !0
          })
        }
      }), [EU, AU]), (0, qU.useEffect)((() => {
        if (!LU.hidden && !IU) return document.body.classList.add(YU), () => {
          document.body.classList.remove(YU)
        }
      }), [LU.hidden, IU]);
      const WU = null !== (oU = null !== (yU = LU.pending) && void 0 !== yU ? yU : null === (RU = mU.find((UU => UU[6]))) || void 0 === RU ? void 0 : RU[0]) && void 0 !== oU ? oU : null,
        cU = null !== (kU = null === (pU = mU.find((UU => UU[0] === WU))) || void 0 === pU ? void 0 : pU[1]) && void 0 !== kU ? kU : null;
      return SU ? null : LU.hidden ? (0, GU.jsxs)("button", {
        type: "button",
        className: "MapVoteChip",
        "data-over-keys": "",
        ...(0, OU.e)((() => {
          AU.setHidden(!1)
        }), "pointerup"),
        children: [(0, GU.jsx)("span", {
          className: "MapVoteChipLabel",
          children: zU("clientGameLobby:mapVote")
        }), (0, GU.jsx)("span", {
          className: "MapVoteChipVote",
          children: null !== cU && void 0 !== cU ? cU : zU("clientGameLobby:notVoted")
        }), !IU && (0, GU.jsxs)("span", {
          className: "MapVoteChipShop",
          children: [zU("clientGameLobby:voteInShop"), (0, GU.jsx)(CU.d, {
            noaAction: "OpenShop",
            padHidesKey: !0
          })]
        }), (0, GU.jsx)(ZU.c, {
          name: "angle-up"
        })]
      }) : (0, GU.jsxs)("div", {
        className: DU()("MapVoteStrip", NU, {
          Touch: IU
        }),
        "data-over-keys": "",
        children: [(0, GU.jsxs)("div", {
          className: "MapVoteHeader",
          children: [(0, GU.jsx)("span", {
            className: "MapVoteTitle",
            children: zU(IU && gU ? "clientGameLobby:mapVote" : "clientGameLobby:voteTitle")
          }), (0, GU.jsx)("span", {
            className: "MapVoteHint",
            children: zU("clientGameLobby:voteHint")
          }), gU && (0, GU.jsxs)(PU.s, {
            className: "MapVoteHyper",
            touchPressOn: "pointerup",
            onClick: () => {
              (0, hU.b)()
            },
            children: [(0, GU.jsx)(TU.c, {}), zU("hyperMapVote:getForVote")]
          }), (0, GU.jsxs)("button", {
            type: "button",
            className: "MapVoteHide",
            ...(0, OU.e)((() => {
              AU.setHidden(!0)
            }), "pointerup"),
            children: [zU("clientGameLobby:hide"), (0, GU.jsx)(ZU.c, {
              name: "angle-down"
            })]
          })]
        }), (0, GU.jsx)("div", {
          className: "MapVoteCards",
          style: {
            "--map-cards": mU.length
          },
          children: mU.map(((UU, oU) => (0, GU.jsx)(bU, {
            map: UU,
            chance: (0, VU.f)(mU, oU),
            mine: WU === UU[0],
            doubleVote: tU,
            onVote: AU.vote,
            showHeads: !IU,
            imageDir: HU,
            mutationLabel: xU(UU[3])
          }, UU[0])))
        })]
      })
    }

    function bU(UU) {
      let {
        map: oU,
        chance: yU,
        mine: RU,
        doubleVote: VU,
        onVote: MU,
        showHeads: nU,
        imageDir: hU,
        mutationLabel: PU
      } = UU;
      const {
        t: mU
      } = (0, aU.J)(), [CU, wU, KU, , FU, , , eU, lU] = oU, [sU, rU] = (0, qU.useState)(!1);
      return (0, GU.jsxs)("button", {
        type: "button",
        className: DU()("MapVoteCard", {
          Mine: RU
        }),
        "aria-pressed": RU,
        ...(0, OU.e)((() => {
          RU || MU(CU)
        }), "pointerup"),
        children: [(0, GU.jsxs)("div", {
          className: "MapVoteCardImage",
          children: [null !== lU && (0, GU.jsx)(pU.d, {
            game: {
              schematicId: lU
            }
          }), null === lU && !sU && (0, GU.jsx)("img", {
            alt: "",
            src: `/textures/games/${hU}/${KU}`,
            onError: () => {
              rU(!0)
            }
          }), FU && (0, GU.jsx)("span", {
            className: "MapVoteCardNew",
            children: mU("clientGameLobby:new")
          }), null !== PU && (0, GU.jsx)("span", {
            className: "MapVoteCardMutation",
            children: PU
          }), !RU && (0, GU.jsx)("span", {
            className: "MapVoteCardVoteLabel",
            children: mU("clientGameLobby:vote")
          }), RU && (0, GU.jsx)("span", {
            className: "MapVoteCardCheck",
            children: (0, GU.jsx)(ZU.c, {
              name: "check"
            })
          })]
        }), (0, GU.jsxs)("div", {
          className: "MapVoteCardInfo",
          children: [(0, GU.jsx)("span", {
            className: "MapVoteCardName",
            children: wU
          }), RU && VU && (0, GU.jsxs)("span", {
            className: "MapVoteCardHyper",
            title: mU("clientGameLobby:hyperVote", {
              weight: kU.b
            }),
            children: [(0, GU.jsx)(TU.c, {}), mU("clientGameLobby:hyperVoteMark", {
              weight: kU.b
            })]
          }), (0, GU.jsxs)("span", {
            className: "MapVoteCardVotes",
            children: [eU.length, (0, GU.jsx)(ZU.c, {
              name: "user"
            })]
          })]
        }), (0, GU.jsx)("div", {
          className: "MapVoteCardBar",
          children: (0, GU.jsx)("i", {
            style: {
              width: `${yU}%`
            }
          })
        }), (0, GU.jsxs)("div", {
          className: "MapVoteCardFooter",
          children: [nU && (0, GU.jsx)(xU, {
            voters: eU
          }), (0, GU.jsx)("span", {
            className: "MapVoteCardChance",
            children: mU("clientGameLobby:chance", {
              percent: yU
            })
          })]
        })]
      })
    }

    function xU(UU) {
      let {
        voters: oU
      } = UU;
      const yU = (0, rU.i)("players");
      return (0, GU.jsx)("span", {
        className: "MapVoteCardHeads",
        children: oU.slice(0, AU).map((UU => {
          var oU;
          const qU = null === (oU = yU.byId[UU]) || void 0 === oU ? void 0 : oU.cosmetics;
          return qU && (0, GU.jsx)(mU.b, {
            cosmetics: qU
          }, UU)
        }))
      })
    }
  },
  42269: (UU, oU, yU) => {
    yU.d(oU, {
      j: () => hU,
      d: () => pU,
      f: () => PU
    });
    var qU = yU(1350),
      RU = yU.n(qU),
      DU = yU(1721),
      VU = yU(1799),
      kU = yU(5897),
      MU = yU(6385),
      ZU = yU(3796),
      nU = yU(42272),
      TU = yU(1548);

    function hU(UU) {
      let {
        titleId: oU,
        title: yU,
        meta: qU,
        className: MU,
        children: nU,
        footer: hU
      } = UU;
      return (0, TU.jsx)(kU.e, {
        close: ZU.r,
        togglePointerLock: !1,
        className: "MatchBoardOverlay",
        children: (0, TU.jsxs)("section", {
          className: RU()("MatchBoard", MU),
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": oU,
          children: [(0, TU.jsxs)("header", {
            className: "MatchBoardHeader",
            children: [(0, TU.jsxs)("h2", {
              id: oU,
              className: "SmallTextBold",
              children: [(0, TU.jsx)(DU.c, {
                name: "list"
              }), yU]
            }), (0, TU.jsx)("div", {
              className: "MatchBoardMeta SmallTextBold",
              children: qU
            }), (0, TU.jsx)(VU.i, {
              className: "MatchBoardClose",
              onClick: ZU.r
            })]
          }), (0, TU.jsx)("div", {
            className: "MatchBoardColumns",
            children: nU
          }), hU && (0, TU.jsx)("footer", {
            className: "MatchBoardFooter SmallTextBold",
            children: hU
          })]
        })
      })
    }

    function PU(UU) {
      let {
        columns: oU,
        teamStyle: yU,
        rows: qU,
        getRowKey: DU,
        renderRow: VU,
        className: kU
      } = UU;
      return (0, TU.jsx)("div", {
        className: RU()("MatchBoardColumn", kU),
        style: yU,
        children: (0, TU.jsx)(MU.e, {
          className: RU()("MatchBoardTable", {
            Team: void 0 !== yU
          }),
          columns: oU,
          rows: qU,
          getRowKey: DU,
          renderRow: VU
        })
      })
    }

    function pU(UU) {
      let {
        playerId: oU,
        name: yU,
        mine: qU,
        dead: DU,
        values: VU,
        lead: kU,
        note: MU,
        style: ZU
      } = UU;
      return (0, TU.jsxs)("tr", {
        className: RU()({
          Mine: qU,
          Dead: DU
        }),
        style: ZU,
        children: [(0, TU.jsx)("td", {
          children: (0, TU.jsxs)("span", {
            className: "MatchBoardName",
            children: [kU, (0, TU.jsx)(nU.b, {
              playerId: oU
            }), (0, TU.jsx)("span", {
              className: "MatchBoardNameText",
              children: yU
            }), MU && (0, TU.jsx)("small", {
              className: "MatchBoardNote",
              children: MU
            })]
          })
        }), VU.map(((UU, oU) => (0, TU.jsx)("td", {
          children: UU
        }, oU)))]
      })
    }
  },
  42333: (UU, oU, yU) => {
    yU.d(oU, {
      c: () => ZU
    });
    var qU = yU(1350),
      RU = yU.n(qU),
      DU = yU(1721),
      VU = yU(1548);
    const kU = 19,
      MU = 2 * Math.PI * kU;

    function ZU(UU) {
      let {
        secondsLeft: oU,
        totalSeconds: yU,
        done: qU,
        className: ZU
      } = UU;
      const nU = yU > 0 ? Math.min(1, oU / yU) : 0;
      return (0, VU.jsxs)("div", {
        className: RU()("MatchCountdownRing", ZU),
        children: [(0, VU.jsxs)("svg", {
          viewBox: "0 0 44 44",
          children: [(0, VU.jsx)("circle", {
            className: "MatchCountdownRingTrack",
            cx: "22",
            cy: "22",
            r: kU
          }), (0, VU.jsx)("circle", {
            className: "MatchCountdownRingFill",
            cx: "22",
            cy: "22",
            r: kU,
            strokeDasharray: MU,
            strokeDashoffset: MU * (1 - (qU ? 0 : nU))
          })]
        }), (0, VU.jsxs)("b", {
          className: "FullyFancyText",
          children: [qU && (0, VU.jsx)(DU.c, {
            name: "check"
          }), !qU && oU]
        })]
      })
    }
  },
  42324: (UU, oU, yU) => {
    yU.d(oU, {
      e: () => kU
    });
    var qU = yU(1721),
      RU = yU(42333),
      DU = yU(42272),
      VU = yU(1548);

    function kU(UU) {
      let {
        killerId: oU,
        eyebrow: yU,
        title: kU,
        detail: MU,
        state: ZU
      } = UU;
      return (0, VU.jsxs)("div", {
        className: "MatchDeathKiller",
        children: [null !== oU && (0, VU.jsx)("div", {
          className: "MatchDeathHead",
          children: (0, VU.jsx)(DU.b, {
            playerId: oU
          })
        }), null === oU && (0, VU.jsx)("div", {
          className: "MatchDeathHead MatchDeathSkull",
          children: (0, VU.jsx)(qU.c, {
            name: "skull"
          })
        }), (0, VU.jsxs)("div", {
          className: "MatchDeathWho",
          children: [yU && (0, VU.jsx)("div", {
            className: "MatchDeathEyebrow SmallTextBold",
            children: yU
          }), (0, VU.jsx)("div", {
            className: "MatchDeathName FullyFancyText",
            children: kU
          }), MU && (0, VU.jsx)("div", {
            className: "MatchDeathDetail SmallTextBold",
            children: MU
          })]
        }), (0, VU.jsx)(RU.c, {
          secondsLeft: ZU.secondsLeft,
          totalSeconds: ZU.totalSeconds,
          done: ZU.alive || ZU.secondsLeft <= 0
        })]
      })
    }
  },
  42272: (UU, oU, yU) => {
    yU.d(oU, {
      b: () => TU,
      e: () => mU,
      f: () => pU,
      j: () => hU,
      l: () => PU,
      p: () => nU
    });
    var qU = yU(68),
      RU = yU(1350),
      DU = yU.n(RU),
      VU = yU(2385),
      kU = yU(3673),
      MU = yU(1517),
      ZU = yU(1548);

    function nU() {
      const UU = (0, VU.i)("hiddenPlayerNames");
      return (0, qU.useCallback)((oU => "" === oU ? "" : (0, MU.h)(oU, UU)), [UU])
    }

    function TU(UU) {
      var oU;
      let {
        playerId: yU
      } = UU;
      const qU = null === (oU = (0, VU.i)("players").byId[yU]) || void 0 === oU ? void 0 : oU.cosmetics;
      return (0, ZU.jsx)(kU.b, {
        cosmetics: null !== qU && void 0 !== qU ? qU : {}
      })
    }

    function hU() {
      return (0, VU.g)("players", (UU => UU.localId))
    }

    function PU() {
      return (0, VU.g)("connectedGame", (UU => UU.replay))
    }

    function pU(UU) {
      let {
        icon: oU,
        value: yU,
        label: qU,
        gold: RU = !1
      } = UU;
      return (0, ZU.jsxs)("div", {
        className: "MatchStat",
        children: [(0, ZU.jsxs)("b", {
          className: DU()("FullyFancyText", {
            Gold: RU
          }),
          children: [oU, yU]
        }), (0, ZU.jsx)("span", {
          className: "SmallTextBold",
          children: qU
        })]
      })
    }

    function mU(UU) {
      let {
        children: oU
      } = UU;
      return (0, ZU.jsx)("div", {
        className: "MatchResultsTitle FullyFancyText",
        children: oU
      })
    }
  },
  42319: (UU, oU, yU) => {
    yU.d(oU, {
      d: () => DU
    });
    var qU = yU(68),
      RU = yU(3796);

    function DU(UU) {
      (0, qU.useEffect)((() => {
        if (!UU) return;
        const oU = (0, RU.J)(RU.E);
        return () => {
          oU(), (0, RU.n)()
        }
      }), [UU])
    }
  },
  42335: (UU, oU, yU) => {
    yU.d(oU, {
      e: () => DU
    });
    var qU = yU(68);
    const RU = 3e3;

    function DU(UU, oU) {
      var yU;
      const DU = (0, qU.useRef)(performance.now()),
        VU = (0, qU.useRef)(oU);
      !oU && VU.current && (DU.current = performance.now()), VU.current = oU;
      const kU = (0, qU.useRef)(null);
      return UU && UU.at >= DU.current - RU && (kU.current = {
        diedAt: DU.current,
        wire: UU.wire
      }), (null === (yU = kU.current) || void 0 === yU ? void 0 : yU.diedAt) === DU.current ? kU.current.wire : null
    }
  },
  42303: (UU, oU, yU) => {
    yU.d(oU, {
      c: () => MU
    });
    var qU = yU(68),
      RU = yU(36608),
      DU = yU(2105);
    const VU = "--clientGameKillfeedOffset",
      kU = .3;

    function MU(UU, oU) {
      (0, qU.useLayoutEffect)((() => {
        if (!UU || null === oU) return;
        let yU = null;
        const qU = UU => {
            yU = UU, null === UU ? document.body.style.removeProperty(VU) : document.body.style.setProperty(VU, `${UU}px`)
          },
          MU = () => {
            var oU;
            const VU = document.querySelector(".InGameUi .Killfeed");
            if (!VU) return void qU(null);
            const MU = kU * (0, DU.getRemInPx)(),
              ZU = VU.getBoundingClientRect().top - (null !== (oU = yU) && void 0 !== oU ? oU : MU);
            qU(Math.max(Math.ceil(MU), Math.ceil(UU.getBoundingClientRect().bottom + RU.d - ZU)))
          },
          ZU = new ResizeObserver(MU);
        ZU.observe(UU);
        const nU = document.querySelector(`.InGameUi .${RU.h}`);
        return nU && ZU.observe(nU), MU(), window.addEventListener("resize", MU), () => {
          ZU.disconnect(), window.removeEventListener("resize", MU), qU(null)
        }
      }), [UU, oU])
    }
  },
  42313: (UU, oU, yU) => {
    yU.d(oU, {
      c: () => RU
    });
    var qU = yU(68);

    function RU(UU) {
      const [oU, yU] = (0, qU.useReducer)((UU => UU + 1), 0);
      (0, qU.useEffect)((() => {
        const oU = UU - performance.now();
        if (0 === UU || oU <= 0) return;
        const qU = window.setTimeout(yU, Math.ceil(oU));
        return () => {
          window.clearTimeout(qU)
        }
      }), [UU, oU])
    }
  },
  42265: (UU, oU, yU) => {
    yU.d(oU, {
      b: () => qU,
      f: () => RU
    });
    const qU = "lobbyMapVote";

    function RU(UU, oU) {
      const yU = UU.reduce(((UU, oU) => UU + oU[5]), 0);
      return 0 === yU ? 0 === UU.length ? 0 : Math.round(100 / UU.length) : Math.round(UU[oU][5] / yU * 100)
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);