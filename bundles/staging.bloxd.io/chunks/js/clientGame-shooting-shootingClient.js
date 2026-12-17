export const id = 32;
export const ids = [32];
export const modules = {
  8109: (UU, jU, eU) => {
    eU.d(jU, {
      d: () => AU
    });
    var nU = eU(1406),
      FU = eU.n(nU),
      OU = eU(1899),
      pU = eU(1985),
      KU = eU(5281),
      TU = eU(858),
      wU = eU(5236),
      qU = eU(6697),
      uU = eU(1435);

    function AU(UU) {
      let {
        game: jU
      } = UU;
      const eU = (0, TU.is99NightsCrazyGamesBundle)() ? "large" : "small",
        nU = (0, wU.e)(jU, eU),
        AU = (0, KU.i)(nU),
        lU = void 0 !== AU.blurhash;
      return (0, uU.jsxs)("div", {
        className: "SchematicImageContainer",
        children: [AU.isLoading && !lU && (0, uU.jsx)(pU.e, {
          loaderType: "Secondary"
        }), !AU.failed && (null !== AU.src || lU) && (0, uU.jsx)("div", {
          className: FU()("SchematicImage", qU.i, {
            SchematicImageFadeIn: AU.fadeIn && !lU
          }),
          style: (0, qU.f)(AU),
          children: (0, uU.jsx)(qU.c, {
            image: AU
          })
        }), AU.failed && (0, uU.jsx)("div", {
          className: "SchematicImageError",
          children: (0, uU.jsx)(OU.c, {
            name: "face-dizzy"
          })
        })]
      })
    }
  },
  39368: (UU, jU, eU) => {
    eU.d(jU, {
      c: () => OU
    });
    var nU = eU(7148),
      FU = eU(7132);

    function OU(UU) {
      let {
        children: jU,
        showing: eU,
        globallyUniqueKey: OU,
        alwaysMountChildren: pU = !1,
        doGameplayStartStopOnShow: KU = !0,
        keepsMovement: TU = !1
      } = UU;
      return (0, FU.c)(!0, eU, OU, TU), (0, nU.b)(KU, eU), eU || pU ? jU : null
    }
  },
  67091: (UU, jU, eU) => {
    eU.r(jU), eU.d(jU, {
      default: () => sj
    });
    var nU = eU(70);
    const FU = "shootingLobby",
      OU = {
        Red: "#ee6f6f",
        Blue: "#5899f1"
      };
    var pU = eU(4375),
      KU = eU(66817),
      TU = eU(66809),
      wU = eU(66436),
      qU = eU(1406),
      uU = eU.n(qU),
      AU = eU(1899),
      lU = eU(42466),
      JU = eU(1527),
      WU = eU(66445),
      aU = eU(66451),
      zU = eU(474);
    const fU = "shootingOverlays:";

    function tU(UU, jU) {
      var eU;
      return "tdm" === jU && LU(UU) ? OU[UU] : null !== (eU = (0, zU.ob)(UU)) && void 0 !== eU ? eU : "#ffffff"
    }

    function HU(UU, jU) {
      return {
        "--team": tU(UU, jU)
      }
    }
    const DU = {
        Red: `${fU}teamRed`,
        Blue: `${fU}teamBlue`
      },
      RU = {
        diamonds: `${fU}mutation_diamonds`,
        explosives: `${fU}mutation_explosives`,
        gungame: `${fU}mutation_gungame`
      };

    function LU(UU) {
      return Object.hasOwn(OU, UU)
    }
    const SU = {
      normal: "streak",
      explosives: "streak",
      diamonds: "diamonds",
      gungame: "kills"
    };

    function cU(UU) {
      return SU[UU]
    }
    var NU = eU(66457),
      XU = eU(1435);
    const oU = ["Red", "Blue"],
      EU = {
        streak: `${fU}scoreIs_streak`,
        diamonds: `${fU}scoreIs_diamonds`,
        kills: `${fU}scoreIs_kills`
      };

    function BU(UU) {
      var jU;
      let {
        store: eU,
        variation: nU
      } = UU;
      const {
        t: FU
      } = (0, JU.P)(), OU = (0, NU.h)(eU, "leaderboard"), pU = (0, NU.h)(eU, "hud"), [, KU = "lobby", , TU = "normal", , , wU = "", , , qU = null] = null !== (jU = pU.wire) && void 0 !== jU ? jU : [], zU = (0, lU.g)("match" === KU ? pU.endsAt : 0), tU = (0, aU.m)(), HU = "tdm" === nU, LU = "normal" === TU ? null : RU[TU], SU = "Blue" === wU ? [...oU].reverse() : oU, BU = UU => "tdm" !== (null === qU || void 0 === qU ? void 0 : qU[0]) ? 0 : "Red" === UU ? qU[1] : qU[2];
      return (0, XU.jsxs)(WU.g, {
        titleId: "shootingBoardTitle",
        title: FU(HU ? `${fU}teamDeathmatch` : `${fU}freeForAll`),
        className: uU()({
          ShootingBoardFfa: !HU
        }),
        meta: (0, XU.jsxs)(XU.Fragment, {
          children: [LU && (0, XU.jsx)("span", {
            children: FU(LU)
          }), "match" === KU && (0, XU.jsxs)("span", {
            children: [(0, XU.jsx)(AU.c, {
              name: "stopwatch"
            }), " ", (0, lU.b)(zU)]
          })]
        }),
        footer: (0, XU.jsxs)(XU.Fragment, {
          children: [(0, XU.jsx)("span", {
            children: FU(EU[cU(TU)])
          }), (0, XU.jsx)("span", {
            children: FU(`${fU}kdLegend`)
          })]
        }),
        children: [HU && SU.map((UU => (0, XU.jsx)(ZU, {
          title: FU(DU[UU]),
          team: {
            id: UU,
            score: BU(UU),
            mine: UU === wU
          },
          rows: OU.filter((jU => jU[2] === UU)),
          localId: tU
        }, UU))), !HU && (0, XU.jsx)(ZU, {
          title: FU(`${fU}players`),
          team: null,
          rows: OU,
          localId: tU
        })]
      })
    }

    function ZU(UU) {
      let {
        title: jU,
        team: eU,
        rows: nU,
        localId: FU
      } = UU;
      const {
        t: OU
      } = (0, JU.P)(), pU = (0, aU.q)(), KU = [{
        key: "name",
        header: (0, XU.jsxs)("span", {
          className: "MatchBoardTeam",
          children: [(0, XU.jsxs)("span", {
            children: [jU, (null === eU || void 0 === eU ? void 0 : eU.mine) && (0, XU.jsxs)("span", {
              className: "MatchBoardYou",
              children: [" \xb7 ", OU(`${fU}you`)]
            })]
          }), eU && (0, XU.jsx)("b", {
            children: eU.score
          })]
        })
      }, {
        key: "kills",
        header: (0, XU.jsx)("abbr", {
          title: OU(`${fU}kills`),
          children: OU(`${fU}killsShort`)
        })
      }, {
        key: "deaths",
        header: (0, XU.jsx)("abbr", {
          title: OU(`${fU}deaths`),
          children: OU(`${fU}deathsShort`)
        })
      }, {
        key: "score",
        header: OU(`${fU}score`)
      }];
      return (0, XU.jsx)(WU.f, {
        columns: KU,
        teamStyle: eU ? HU(eU.id, "tdm") : void 0,
        rows: nU,
        getRowKey: UU => UU[0],
        renderRow: (UU, jU) => {
          const [nU, OU, KU, TU, wU, qU, AU] = UU, lU = jU + 1;
          return (0, XU.jsx)(WU.e, {
            playerId: nU,
            name: pU(OU),
            mine: nU === FU,
            dead: !AU,
            style: eU ? void 0 : HU(KU, "ffa"),
            lead: !eU && (0, XU.jsx)("span", {
              className: uU()("ShootingBoardPlace", `Place${lU}`),
              children: lU
            }),
            values: [TU, wU, qU]
          })
        }
      })
    }
    var rU = eU(66466);

    function YU(UU) {
      return `shooting:${UU}`
    }
    class IU extends NU.e {
      constructor() {
        super(YU, {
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
      Gu(UU, jU) {
        switch (UU) {
          case "shootingHud":
            return this.receiveHud(jU), !0;
          case FU: {
            const UU = jU;
            return this.set("lobby", {
              wire: UU,
              startsAt: "lobby" === UU[0] ? (0, rU.d)(UU[2], this.get("lobby").startsAt) : 0
            }), !0
          }
          case "shootingRoundEnd": {
            const UU = jU;
            return this.set("roundEnd", {
              wire: UU,
              lobbyAt: "roundEnd" === UU[0] ? performance.now() + UU[17] : 0
            }), !0
          }
          case "shootingLeaderboard":
            return this.set("leaderboard", jU), !0;
          case "shootingKillfeed":
            return this.set("killfeed", [...this.get("killfeed").slice(-11), this.entry(jU)]), !0;
          case "shootingEvent":
            return this.receiveEvent(jU), !0;
          default:
            return !1
        }
      }
      receiveHud(UU) {
        var jU;
        const eU = this.get("hud"),
          nU = (null === (jU = eU.wire) || void 0 === jU ? void 0 : jU[1]) === UU[1];
        eU.wire && !nU && (this.set("kill", null), this.set("tier", null), this.set("death", null)), this.set("hud", {
          wire: UU,
          endsAt: (0, rU.d)(UU[4], nU ? eU.endsAt : 0),
          spawnProtectionEndsAt: 0 === UU[13] ? 0 : (0, rU.d)(UU[13], eU.spawnProtectionEndsAt)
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
    var GU = eU(66474),
      hU = eU(66479),
      VU = eU(66497);

    function yU(UU) {
      var jU;
      let {
        store: eU,
        votes: nU,
        variation: FU
      } = UU;
      const {
        t: OU
      } = (0, JU.P)(), pU = (0, NU.h)(eU, "lobby");
      if ("lobby" !== pU.wire[0]) return null;
      const KU = pU.wire;
      return (0, XU.jsx)(GU.d, {
        status: (0, XU.jsx)(iU, {
          wire: KU,
          startsAt: pU.startsAt,
          variation: FU
        }),
        cards: KU[9].length > 0 && (0, XU.jsx)(VU.c, {
          maps: KU[9],
          myVoteWeight: null !== (jU = KU[10]) && void 0 !== jU ? jU : 1,
          mapAdd: KU[11],
          votes: nU,
          imageDir: "shooting",
          mutationLabel: UU => "normal" === UU ? null : OU(RU[UU])
        })
      })
    }
    const iU = (0, nU.memo)((function(UU) {
      let {
        wire: jU,
        startsAt: eU,
        variation: nU
      } = UU;
      const {
        t: FU
      } = (0, JU.P)(), [, OU, , pU, KU, TU, wU, qU, uU] = jU;
      return (0, XU.jsxs)(hU.h, {
        waiting: "waiting" === OU,
        startsAt: eU,
        children: ["tdm" === nU && (0, XU.jsxs)(XU.Fragment, {
          children: [(0, XU.jsx)(hU.b, {
            label: FU(DU.Blue),
            count: wU,
            cap: qU,
            mine: "Blue" === uU,
            style: HU("Blue", "tdm")
          }), (0, XU.jsx)(hU.i, {
            onPad: "" !== uU
          }), (0, XU.jsx)(hU.b, {
            label: FU(DU.Red),
            count: TU,
            cap: qU,
            mine: "Red" === uU,
            style: HU("Red", "tdm")
          })]
        }), "ffa" === nU && (0, XU.jsx)(hU.f, {
          count: pU,
          max: KU
        })]
      })
    }));
    var gU = eU(15),
      QU = eU(1970),
      CU = eU(42257),
      mU = eU(42487),
      kU = eU(2841),
      sU = eU(1621),
      bU = eU(66505);
    const MU = (0, nU.memo)((function(UU) {
      let {
        wire: jU,
        endsAt: eU,
        leaderboard: FU
      } = UU;
      const {
        t: OU
      } = (0, JU.P)(), {
        isTouchScreen: pU
      } = (0, gU.p)(["isTouchScreen"]), [KU, TU] = (0, nU.useState)(null), [wU, qU] = (0, nU.useState)(null), {
        top: uU
      } = (0, mU.K)(wU, KU, pU);
      (0, bU.b)(KU, uU);
      const [, , AU, lU, , WU, aU, zU, fU, tU, HU] = jU, DU = WU > 0 ? OU("cubeWarfareHud:firstTo", {
        target: WU
      }) : OU("cubeWarfareHud:timeLeft");
      return (0, XU.jsxs)("div", {
        ref: TU,
        className: "CubeWarfareScoreBarContainer",
        style: null === uU ? void 0 : {
          top: uU
        },
        children: [(0, XU.jsxs)("div", {
          ref: qU,
          className: "CubeWarfareScoreBar",
          children: ["tdm" === tU[0] && (0, XU.jsx)(PU, {
            myTeam: aU,
            redScore: tU[1],
            blueScore: tU[2],
            leaderboard: FU,
            target: "diamonds" === lU ? WU : 0,
            clock: (0, XU.jsx)(vU, {
              endsAt: eU,
              label: DU
            })
          }), "ffa" === tU[0] && (0, XU.jsx)(dU, {
            myTeam: aU,
            myScore: fU,
            myRank: tU[1],
            playerCount: tU[2],
            leader: tU[3],
            second: tU[4],
            spectating: zU,
            target: WU,
            clock: (0, XU.jsx)(vU, {
              endsAt: eU,
              label: DU
            })
          })]
        }), null !== HU && (0, XU.jsxs)(xU, {
          children: [(0, XU.jsx)("span", {
            children: OU("cubeWarfareHud:gungameKills", {
              kills: HU[0],
              target: WU
            })
          }), "" !== HU[2] && (0, XU.jsxs)(XU.Fragment, {
            children: [(0, XU.jsx)("span", {
              "aria-hidden": !0,
              children: "\xb7"
            }), (0, XU.jsx)("span", {
              children: OU("cubeWarfareHud:nextWeapon")
            }), (0, XU.jsx)("span", {
              className: "CubeWarfareScoreLineItem",
              children: (0, XU.jsx)(kU.c, {
                itemName: HU[2],
                amount: 0,
                gunTransform: "none"
              })
            })]
          })]
        }), null === HU && "diamonds" === lU && (0, XU.jsxs)(xU, {
          children: [(0, XU.jsx)("span", {
            className: "CubeWarfareScoreLineItem",
            children: (0, XU.jsx)(kU.c, {
              itemName: "Diamond",
              amount: 0
            })
          }), (0, XU.jsx)("span", {
            children: OU("cubeWarfareHud:collectDiamonds")
          })]
        }), null === HU && "diamonds" !== lU && "tdm" === AU && !zU && (0, XU.jsxs)(xU, {
          children: [(0, XU.jsx)("span", {
            children: OU("cubeWarfareHud:yourScore")
          }), (0, XU.jsx)("b", {
            children: fU
          })]
        })]
      })
    }));

    function xU(UU) {
      let {
        children: jU
      } = UU;
      return (0, XU.jsx)(sU.c, {
        level: 3,
        surface: "hud",
        className: "CubeWarfareScoreLine SmallTextBold",
        children: jU
      })
    }

    function vU(UU) {
      let {
        endsAt: jU,
        label: eU
      } = UU;
      const nU = (0, lU.g)(jU);
      return (0, XU.jsxs)(sU.c, {
        level: 3,
        className: "CubeWarfareClock",
        children: [(0, XU.jsx)("div", {
          className: uU()("CubeWarfareClockTime", {
            Urgent: nU < 60
          }),
          children: (0, lU.b)(nU)
        }), (0, XU.jsx)("div", {
          className: "CubeWarfareClockLabel",
          children: eU
        })]
      })
    }

    function PU(UU) {
      const {
        t: jU
      } = (0, JU.P)(), eU = jU => UU.leaderboard.filter((UU => UU[2] === jU)), nU = {
        team: "Red",
        name: jU(DU.Red),
        score: UU.redScore,
        members: eU("Red")
      }, FU = {
        team: "Blue",
        name: jU(DU.Blue),
        score: UU.blueScore,
        members: eU("Blue")
      }, [OU, pU] = "Blue" === UU.myTeam ? [FU, nU] : [nU, FU], KU = (eU, nU) => (0, XU.jsxs)(sU.c, {
        level: 3,
        surface: "hud",
        className: uU()("CubeWarfareSide", nU, `Team-${eU.team}`, {
          Mine: eU.team === UU.myTeam
        }),
        style: HU(eU.team, "tdm"),
        children: [eU.team === UU.myTeam && (0, XU.jsx)("span", {
          className: "CubeWarfareYouTag",
          children: jU("shootingOverlays:you")
        }), (0, XU.jsx)("div", {
          className: "CubeWarfareHeads",
          children: eU.members.map((UU => {
            let [jU, , , , , , eU] = UU;
            return (0, XU.jsx)("span", {
              className: uU()("CubeWarfareHead", {
                Dead: !eU
              }),
              children: (0, XU.jsx)(aU.e, {
                playerId: jU
              })
            }, jU)
          }))
        }), (0, XU.jsxs)("div", {
          className: "CubeWarfareSideText",
          children: [(0, XU.jsx)("div", {
            className: "CubeWarfareSideName",
            children: (0, XU.jsx)("span", {
              className: "CubeWarfareSideLabel",
              children: eU.name
            })
          }), (0, XU.jsx)("div", {
            className: "CubeWarfareSideScore SmallTextBold",
            children: eU.score
          })]
        }), (0, XU.jsx)(Uj, {
          score: eU.score,
          target: UU.target
        })]
      });
      return (0, XU.jsxs)(XU.Fragment, {
        children: [KU(OU, "Left"), UU.clock, KU(pU, "Right")]
      })
    }

    function dU(UU) {
      var jU;
      const {
        t: eU
      } = (0, JU.P)(), nU = (0, aU.q)(), FU = null !== (jU = UU.second) && void 0 !== jU ? jU : UU.spectating || UU.playerCount > 1 ? UU.leader : null;
      return (0, XU.jsxs)(XU.Fragment, {
        children: [!UU.spectating && (0, XU.jsxs)(sU.c, {
          level: 3,
          surface: "hud",
          className: uU()("CubeWarfareSide", "Left", "Mine", "Ffa"),
          style: {
            "--team": (0, zU.ob)(UU.myTeam)
          },
          children: [(0, XU.jsx)("span", {
            className: "CubeWarfareYouTag",
            children: eU("shootingOverlays:you")
          }), (0, XU.jsxs)("div", {
            className: "CubeWarfareSideText",
            children: [(0, XU.jsx)("div", {
              className: "CubeWarfareSideName",
              children: (0, XU.jsx)("span", {
                className: "CubeWarfareSideLabel",
                children: eU("cubeWarfareHud:rank", {
                  rank: UU.myRank
                })
              })
            }), (0, XU.jsx)("div", {
              className: "CubeWarfareSideScore SmallTextBold",
              children: UU.myScore
            })]
          }), (0, XU.jsx)(Uj, {
            score: UU.myScore,
            target: UU.target
          })]
        }), UU.clock, null !== FU && (0, XU.jsxs)(sU.c, {
          level: 3,
          surface: "hud",
          className: uU()("CubeWarfareSide", "Right", "Ffa"),
          children: [(0, XU.jsxs)("div", {
            className: "CubeWarfareSideText",
            children: [(0, XU.jsxs)("div", {
              className: "CubeWarfareSideName",
              children: [(0, XU.jsx)("span", {
                className: "CubeWarfareSideLabel",
                children: null !== UU.second ? eU("cubeWarfareHud:second") : eU("cubeWarfareHud:leader")
              }), (0, XU.jsx)("span", {
                className: "CubeWarfareSideWho",
                children: nU(FU[1])
              })]
            }), (0, XU.jsx)("div", {
              className: "CubeWarfareSideScore SmallTextBold",
              children: FU[2]
            })]
          }), (0, XU.jsx)(Uj, {
            score: FU[2],
            target: UU.target
          })]
        })]
      })
    }

    function Uj(UU) {
      let {
        score: jU,
        target: eU
      } = UU;
      return (0, XU.jsx)("div", {
        className: uU()("CubeWarfareStrip", {
          Progress: eU > 0
        }),
        children: eU > 0 && (0, XU.jsx)("i", {
          style: {
            transform: `scaleX(${Math.min(1,jU/eU)})`
          }
        })
      })
    }
    var jj = eU(42433);
    const ej = (0, nU.memo)((function(UU) {
      let {
        wire: jU
      } = UU;
      const {
        isTouchScreen: eU
      } = (0, gU.p)(["isTouchScreen"]);
      return eU ? (0, XU.jsx)("div", {
        className: "CubeWarfarePerkColumnTouch",
        children: (0, XU.jsx)(nj, {
          wire: jU,
          touch: !0
        })
      }) : (0, XU.jsx)(jj.g, {
        placement: "bottomLeft",
        children: (0, XU.jsx)(nj, {
          wire: jU
        })
      })
    }));

    function nj(UU) {
      let {
        wire: jU,
        touch: eU = !1
      } = UU;
      const {
        t: nU
      } = (0, JU.P)(), FU = jU[11], OU = jU[12], pU = OU.findIndex((UU => {
        let [, jU] = UU;
        return FU < jU
      }));
      return (0, XU.jsxs)("div", {
        className: "CubeWarfarePerkColumn",
        children: [(0, XU.jsxs)("div", {
          className: "CubeWarfarePerkPoints SmallTextBold",
          children: [(0, XU.jsx)(AU.c, {
            name: "crosshairs"
          }), FU]
        }), OU.map(((UU, jU) => {
          let [KU, TU, wU, qU, lU] = UU;
          const JU = FU >= TU,
            WU = 0 === jU ? 0 : OU[jU - 1][1],
            aU = JU ? 1 : jU === pU ? Math.max(0, (FU - WU) / (TU - WU)) : 0;
          return (0, XU.jsxs)("div", {
            className: uU()("CubeWarfarePerk", {
              Active: lU,
              Reached: JU,
              Next: jU === pU
            }),
            children: [(0, XU.jsxs)(sU.c, {
              level: 3,
              surface: "hud",
              className: "CubeWarfarePerkTile",
              children: [!JU && (0, XU.jsx)("div", {
                className: "CubeWarfarePerkFill",
                style: {
                  transform: `scaleY(${aU})`
                }
              }), (0, XU.jsx)(AU.c, {
                name: qU || "lock"
              })]
            }), (0, XU.jsxs)("div", {
              className: "CubeWarfarePerkText SmallTextBold",
              children: [(0, XU.jsx)("span", {
                className: "CubeWarfarePerkName",
                children: wU || nU("cubeWarfareHud:tier", {
                  tier: KU
                })
              }), (0, XU.jsxs)("small", {
                children: [JU && nU(lU ? "cubeWarfareHud:active" : "cubeWarfareHud:noPerk"), !JU && !eU && nU("cubeWarfareHud:toGo", {
                  count: TU - FU
                }), !JU && eU && (0, XU.jsxs)(XU.Fragment, {
                  children: [(0, XU.jsx)(AU.c, {
                    name: "crosshairs"
                  }), " ", TU]
                })]
              })]
            })]
          }, KU)
        }))]
      })
    }
    var Fj = eU(66520);
    const Oj = ["", "", "cubeWarfareHud:doubleKill", "cubeWarfareHud:tripleKill", "cubeWarfareHud:quadKill", "cubeWarfareHud:rampage"];

    function pj(UU) {
      let {
        store: jU
      } = UU;
      const eU = qj((0, NU.h)(jU, "kill"), 2500),
        nU = (0, aU.q)();
      return eU ? (0, XU.jsx)(Tj, {
        victimName: nU(eU.wire[2]),
        headshot: eU.wire[4],
        killsThisLife: eU.wire[5],
        gold: eU.wire[6]
      }, eU.seq) : null
    }

    function Kj(UU) {
      let {
        store: jU
      } = UU;
      const eU = qj((0, NU.h)(jU, "tier"), 3500);
      return eU ? (0, XU.jsx)(wj, {
        tier: eU.wire[1],
        perk: eU.wire[2],
        icon: eU.wire[3]
      }, eU.seq) : null
    }

    function Tj(UU) {
      let {
        victimName: jU,
        headshot: eU,
        killsThisLife: nU,
        gold: FU
      } = UU;
      const {
        t: OU
      } = (0, JU.P)(), pU = Oj[Math.min(nU, Oj.length - 1)];
      return (0, XU.jsxs)("div", {
        className: "CubeWarfareKillPop",
        children: [pU && (0, XU.jsx)("div", {
          className: "CubeWarfareMultiKill SmallTextBold",
          children: OU(pU)
        }), (0, XU.jsxs)(sU.c, {
          level: 3,
          surface: "hud",
          className: "CubeWarfareKillLine SmallTextBold",
          children: [(0, XU.jsx)("span", {
            className: "CubeWarfareKillTag",
            children: OU("cubeWarfareHud:eliminated")
          }), (0, XU.jsx)("span", {
            className: "CubeWarfareKillName",
            children: jU
          })]
        }), (0, XU.jsxs)("div", {
          className: "CubeWarfareKillRewards",
          children: [FU > 0 && (0, XU.jsxs)(sU.c, {
            as: "span",
            level: 3,
            surface: "hud",
            className: "CubeWarfareReward Gold SmallTextBold",
            children: [`+${FU}`, (0, XU.jsx)(AU.c, {
              name: "coins",
              className: "CubeWarfareCoin"
            })]
          }), eU && (0, XU.jsxs)(sU.c, {
            as: "span",
            level: 3,
            surface: "hud",
            className: "CubeWarfareReward Headshot SmallTextBold",
            children: [(0, XU.jsx)(AU.c, {
              name: "crosshairs"
            }), OU("shootingOverlays:headshot")]
          })]
        })]
      })
    }

    function wj(UU) {
      let {
        tier: jU,
        perk: eU,
        icon: nU
      } = UU;
      const {
        t: FU
      } = (0, JU.P)();
      return (0, XU.jsxs)(sU.c, {
        level: 3,
        surface: "hud",
        className: "CubeWarfareTierBanner",
        children: [(0, XU.jsx)(sU.c, {
          level: 3,
          className: "CubeWarfareTierIcon",
          children: (0, XU.jsx)(AU.c, {
            name: nU || "crosshairs"
          })
        }), (0, XU.jsxs)("div", {
          children: [(0, XU.jsx)("div", {
            className: "CubeWarfareTierTitle",
            children: FU("cubeWarfareHud:tierReached", {
              tier: jU
            })
          }), (0, XU.jsx)("div", {
            className: "CubeWarfareTierPerk SmallTextBold",
            children: eU ? FU("cubeWarfareHud:perkActive", {
              perk: eU
            }) : FU("cubeWarfareHud:noPerk")
          })]
        })]
      })
    }

    function qj(UU, jU) {
      return (0, Fj.e)(UU ? UU.at + jU : 0), UU && performance.now() - UU.at < jU ? UU : null
    }
    var uj = eU(4340);

    function Aj() {
      var UU, jU;
      const eU = null === (UU = (0, uj.h)("currencyAmounts")) || void 0 === UU || null === (jU = UU.gold) || void 0 === jU ? void 0 : jU.amount,
        [FU, OU] = (0, nU.useState)(0),
        pU = (0, nU.useRef)(eU);
      return (0, nU.useEffect)((() => {
        void 0 !== eU && void 0 !== pU.current && eU > pU.current && OU((UU => UU + 1)), pU.current = eU
      }), [eU]), void 0 === eU ? null : (0, XU.jsx)(jj.g, {
        placement: "statBars",
        children: (0, XU.jsxs)(sU.c, {
          level: 3,
          surface: "hud",
          className: uU()("CubeWarfareWallet SmallTextBold", {
            Bump: FU > 0
          }),
          children: [(0, XU.jsx)(AU.c, {
            name: "coins",
            className: "CubeWarfareCoin"
          }), eU]
        }, FU)
      })
    }

    function lj(UU) {
      let {
        endsAt: jU
      } = UU;
      return 0 === jU ? null : (0, XU.jsx)(Wj, {
        endsAt: jU
      }, jU)
    }

    function Jj(UU) {
      let {
        endsAt: jU
      } = UU;
      return (0, Fj.e)(jU), jU <= performance.now() ? null : (0, XU.jsx)("div", {
        className: "CubeWarfareProtectionEdge"
      })
    }

    function Wj(UU) {
      let {
        endsAt: jU
      } = UU;
      const {
        t: eU
      } = (0, JU.P)(), [FU] = (0, nU.useState)((() => Math.max(0, jU - performance.now())));
      return (0, Fj.e)(jU), jU <= performance.now() ? null : (0, XU.jsxs)(sU.c, {
        level: 3,
        surface: "hud",
        className: "CubeWarfareProtection",
        children: [(0, XU.jsx)(AU.c, {
          name: "shield-halved",
          className: "CubeWarfareProtectionIcon"
        }), (0, XU.jsxs)("div", {
          className: "CubeWarfareProtectionText SmallTextBold",
          children: [eU("cubeWarfareHud:spawnProtected"), (0, XU.jsx)("small", {
            children: eU("cubeWarfareHud:spawnProtectedHint")
          })]
        }), (0, XU.jsx)("div", {
          className: "CubeWarfareProtectionDrain",
          style: {
            "--cubeWarfareDrainMs": `${FU}ms`
          }
        })]
      })
    }
    var aj = eU(66514),
      zj = eU(2650);
    const fj = UU => {
      var jU;
      const eU = null === (jU = UU.attributes.customAttributes) || void 0 === jU ? void 0 : jU.shotsLeft;
      return "number" === typeof eU && UU.clipSize ? (0, XU.jsx)(tj, {
        item: UU,
        shotsLeft: eU,
        clipSize: UU.clipSize
      }) : null
    };

    function tj(UU) {
      let {
        item: jU,
        shotsLeft: eU,
        clipSize: FU
      } = UU;
      const {
        t: OU
      } = (0, JU.P)(), pU = function(UU, jU, eU) {
        const [FU, OU] = (0, nU.useState)(null), pU = (0, nU.useRef)(UU), KU = (0, nU.useRef)(0);
        return (0, QU.f)("middleScreenBarInitiate", (UU => {
          let {
            duration: eU
          } = UU;
          eU >= 400 && pU.current < jU && OU({
            key: ++KU.current,
            ms: eU
          })
        })), (0, QU.f)("middleScreenBarRemove", (() => {
          OU(null)
        })), (0, nU.useEffect)((() => {
          const jU = UU > pU.current;
          pU.current = UU, jU && OU(null)
        }), [UU]), (0, nU.useEffect)((() => {
          OU(null)
        }), [eU]), (0, nU.useEffect)((() => {
          if (!FU) return;
          const UU = window.setTimeout((() => {
            OU(null)
          }), FU.ms);
          return () => {
            window.clearTimeout(UU)
          }
        }), [FU]), FU
      }(eU, FU, jU.instance), KU = eU <= Math.ceil(.25 * FU);
      return (0, XU.jsx)(jj.g, {
        placement: "statBars",
        children: (0, XU.jsxs)(sU.c, {
          level: 3,
          surface: "hud",
          className: uU()("CubeWarfareAmmo", {
            Low: KU,
            Reloading: null !== pU
          }),
          children: [null === pU && (0, XU.jsxs)(XU.Fragment, {
            children: [(0, XU.jsx)("span", {
              className: "CubeWarfareAmmoMag SmallTextBold",
              children: eU
            }), (0, XU.jsx)("span", {
              className: "CubeWarfareAmmoClip SmallTextBold",
              children: `/ ${FU}`
            })]
          }), null !== pU && (0, XU.jsxs)("span", {
            className: "CubeWarfareAmmoReloading SmallTextBold",
            children: [OU("cubeWarfareHud:reloading"), (0, XU.jsx)("i", {
              className: "CubeWarfareAmmoReloadBar",
              style: {
                "--cubeWarfareReloadMs": `${pU.ms}ms`
              }
            }, pU.key)]
          }), (0, XU.jsx)("span", {
            className: "CubeWarfareAmmoGun",
            children: (0, XU.jsx)(kU.c, {
              itemName: jU.name,
              amount: 0,
              gunTransform: "none"
            })
          }), KU && null === pU && (0, XU.jsx)(zj.d, {
            noaAction: "ReloadGun",
            className: "CubeWarfareAmmoKey",
            padHidesKey: !0
          })]
        })
      })
    }

    function Hj(UU) {
      let {
        store: jU
      } = UU;
      const eU = (0, NU.h)(jU, "hud"),
        FU = (0, NU.h)(jU, "leaderboard"),
        OU = (0, aU.o)();
      ! function(UU) {
        (0, nU.useEffect)((() => {
          const jU = (0, CU.q)({
              headshot: (jU, eU) => {
                var nU;
                const FU = performance.now(),
                  OU = UU.get("killfeed").findLast((UU => {
                    let {
                      at: nU,
                      wire: OU
                    } = UU;
                    return OU[0] === jU && OU[1] === eU && FU - nU < 3e3
                  }));
                return null !== (nU = null === OU || void 0 === OU ? void 0 : OU.wire[3]) && void 0 !== nU && nU
              },
              streakLabel: UU => `\xd7${UU}`
            }),
            eU = (0, CU.o)(fj);
          return () => {
            jU(), eU()
          }
        }), [UU])
      }(jU);
      const pU = eU.wire;
      if (!pU || "match" !== pU[1] || OU) return null;
      const KU = !pU[7];
      return (0, XU.jsxs)("div", {
        className: "CubeWarfareHud",
        children: [(0, XU.jsx)(MU, {
          wire: pU,
          endsAt: eU.endsAt,
          leaderboard: FU
        }), KU && (0, XU.jsxs)(XU.Fragment, {
          children: [(0, XU.jsx)(ej, {
            wire: pU
          }), (0, XU.jsx)(Dj, {
            store: jU,
            protectionEndsAt: eU.spawnProtectionEndsAt
          }), (0, XU.jsx)(Aj, {}), (0, XU.jsx)(Jj, {
            endsAt: eU.spawnProtectionEndsAt
          })]
        })]
      })
    }

    function Dj(UU) {
      let {
        store: jU,
        protectionEndsAt: eU
      } = UU;
      const {
        isTouchScreen: nU
      } = (0, gU.p)(["isTouchScreen"]), FU = (0, QU.i)("aimingOverlay", "none"), OU = (0, XU.jsx)(lj, {
        endsAt: eU
      }), pU = (0, XU.jsx)(Kj, {
        store: jU
      }), KU = (0, XU.jsx)(pj, {
        store: jU
      });
      if (!nU) return (0, XU.jsxs)(aj.e, {
        place: "OverHotbar",
        children: [OU, pU, KU]
      });
      const TU = "sniper" === FU;
      return (0, XU.jsxs)(XU.Fragment, {
        children: [(0, XU.jsxs)(aj.e, {
          place: "AboveCrosshair",
          hidden: TU,
          children: [OU, KU]
        }), (0, XU.jsx)(aj.e, {
          place: "BelowCrosshair",
          hidden: TU,
          children: pU
        })]
      })
    }
    var Rj = eU(66532),
      Lj = eU(460),
      Sj = eU(1414),
      cj = eU(1979),
      Nj = eU(66538),
      Xj = eU(66528);

    function oj(UU) {
      var jU;
      let {
        store: eU,
        variation: nU,
        state: FU
      } = UU;
      const {
        t: OU
      } = (0, JU.P)(), pU = (0, NU.h)(eU, "death"), KU = (0, NU.h)(eU, "leaderboard"), TU = (0, aU.q)(), wU = (0, Xj.h)(pU, FU.alive), [, qU, uU, lU, WU, zU, HU, DU, RU] = null !== wU && void 0 !== wU ? wU : [], LU = "player" === qU && "" !== uU, SU = null === (jU = KU.find((UU => UU[0] === uU))) || void 0 === jU ? void 0 : jU[2];
      return (0, XU.jsxs)("div", {
        className: "ShootingDeathCard MatchDeathCard",
        style: {
          "--team": LU && SU ? tU(SU, nU) : void 0
        },
        children: [(0, XU.jsx)(Nj.d, {
          killerId: LU && null !== uU && void 0 !== uU ? uU : null,
          eyebrow: LU && OU(`${fU}killedBy`),
          title: LU ? TU(null !== lU && void 0 !== lU ? lU : "") : OU(Ej(qU)),
          detail: WU && (0, XU.jsxs)(XU.Fragment, {
            children: [(0, XU.jsx)("span", {
              className: "ShootingDeathGun",
              children: (0, XU.jsx)(kU.c, {
                itemName: WU,
                amount: 0,
                gunTransform: "none"
              })
            }), (0, XU.jsx)("span", {
              children: WU
            }), zU && (0, XU.jsxs)("span", {
              className: "ShootingDeathHeadshot",
              children: [(0, XU.jsx)(AU.c, {
                name: "crosshairs"
              }), " ", OU(`${fU}headshot`)]
            })]
          }),
          state: FU
        }), wU && (0, XU.jsxs)("div", {
          className: "ShootingDeathLife",
          children: [(0, XU.jsx)(aU.l, {
            surface: "card",
            value: String(HU),
            label: OU(`${fU}killsThisLife`)
          }), (0, XU.jsx)(aU.l, {
            surface: "card",
            icon: (0, XU.jsx)(AU.c, {
              name: "crosshairs"
            }),
            value: String(DU),
            label: OU(`${fU}streakPoints`)
          }), (0, XU.jsx)(aU.l, {
            surface: "card",
            icon: (0, XU.jsx)(AU.c, {
              name: "coins"
            }),
            value: `+${RU}`,
            label: OU(`${fU}goldEarned`),
            gold: !0
          })]
        }), (0, XU.jsxs)("div", {
          className: "ShootingDeathActions",
          children: [(0, XU.jsx)(cj.f, {
            className: "ShootingDeathLoadout",
            onClick: () => {
              Sj.d.openPage(Lj.q.SHOP)
            },
            touchPressOn: "pointerup",
            children: (0, XU.jsxs)("span", {
              className: "ShootingDeathLoadoutText",
              children: [OU(`${fU}changeLoadout`), (0, XU.jsx)(zj.d, {
                noaAction: "OpenShop",
                padHidesKey: !0
              })]
            })
          }), (0, XU.jsx)("div", {
            className: "ShootingDeathStatus FullyFancyText",
            children: FU.status
          })]
        })]
      })
    }

    function Ej(UU) {
      switch (UU) {
        case "self":
          return `${fU}diedSelf`;
        case "void":
          return `${fU}diedVoid`;
        default:
          return "respawnPage:youDied"
      }
    }
    var Bj = eU(2742);
    const Zj = [1, 0, 2],
      rj = [`${fU}place1`, `${fU}place2`, `${fU}place3`],
      Yj = [`${fU}place1Short`, `${fU}place2Short`, `${fU}place3Short`],
      Ij = {
        streak: `${fU}reasonTimeUp_streak`,
        diamonds: `${fU}reasonTimeUp_diamonds`,
        kills: `${fU}reasonTimeUp_kills`
      },
      Gj = {
        streak: null,
        diamonds: `${fU}reasonTarget_diamonds`,
        kills: `${fU}reasonTarget_kills`
      };

    function hj(UU) {
      let {
        store: jU
      } = UU;
      const eU = (0, NU.h)(jU, "roundEnd"),
        nU = (0, NU.h)(jU, "hud").wire,
        FU = (0, Bj.j)("localPlayerAlive"),
        OU = (0, lU.g)(eU.lobbyAt),
        pU = (0, aU.o)();
      return "roundEnd" !== eU.wire[0] || !nU || !FU || OU <= 0 || pU ? null : (0, XU.jsx)(Vj, {
        wire: eU.wire,
        hud: nU,
        lobbyAt: eU.lobbyAt,
        secondsLeft: OU
      }, eU.lobbyAt)
    }
    const Vj = (0, nU.memo)((function(UU) {
      let {
        wire: jU,
        hud: eU,
        lobbyAt: FU,
        secondsLeft: OU
      } = UU;
      const {
        t: pU
      } = (0, JU.P)(), [KU] = (0, nU.useState)((() => Math.max(0, FU - performance.now()))), TU = (0, aU.q)(), [, wU, qU, lU, , WU, zU, tU, RU, LU, , SU, NU, oU, EU, BU, ZU, rU] = jU, [, , YU, IU, , GU, hU, VU] = eU, yU = "tdm" === YU, iU = UU => UU === hU ? pU(`${fU}teamYours`, {
        team: pU(DU[UU])
      }) : pU(DU[UU]);
      return (0, XU.jsxs)("div", {
        className: uU()("ShootingResults", "win" === wU ? "Won" : "Lost"),
        style: {
          "--lobbyMs": `${rU}ms`,
          "--lobbyElapsedMs": `${Math.max(0,rU-KU)}ms`
        },
        children: [(0, XU.jsx)(aU.i, {
          children: yj(pU, jU, yU, VU, TU)
        }), (0, XU.jsxs)("div", {
          className: "ShootingResultsScore FullyFancyText",
          children: [yU && (0, XU.jsxs)(XU.Fragment, {
            children: [(0, XU.jsx)("span", {
              className: "ShootingResultsTeam",
              children: iU("Red")
            }), (0, XU.jsx)("b", {
              style: HU("Red", "tdm"),
              children: tU
            }), (0, XU.jsx)("span", {
              className: "ShootingResultsDash",
              children: "\u2013"
            }), (0, XU.jsx)("b", {
              style: HU("Blue", "tdm"),
              children: RU
            }), (0, XU.jsx)("span", {
              className: "ShootingResultsTeam",
              children: iU("Blue")
            })]
          }), !yU && ("win" === wU || "" !== WU) && (0, XU.jsxs)(XU.Fragment, {
            children: [(0, XU.jsx)("span", {
              className: "ShootingResultsTeam",
              children: "win" === wU ? pU(`${fU}youWonWith`) : pU(`${fU}playerWonWith`, {
                name: TU(WU)
              })
            }), (0, XU.jsx)("b", {
              style: HU(lU, "ffa"),
              children: LU
            })]
          })]
        }), (0, XU.jsx)("div", {
          className: "ShootingResultsWhy SmallTextBold",
          children: ij(pU, zU, yU, cU(IU), GU)
        }), SU.length > 0 && (0, XU.jsx)("div", {
          className: "ShootingResultsPodium",
          children: Zj.filter((UU => UU < SU.length)).map((UU => (0, XU.jsx)(gj, {
            entry: SU[UU],
            place: UU,
            mvp: SU[UU][0] === NU,
            tdm: yU
          }, UU)))
        }), !VU && (0, XU.jsxs)("div", {
          className: "ShootingResultsYou",
          children: [(0, XU.jsx)(aU.l, {
            surface: "hud",
            value: String(oU),
            label: pU(`${fU}kills`)
          }), (0, XU.jsx)(aU.l, {
            surface: "hud",
            value: String(EU),
            label: pU(`${fU}deaths`)
          }), (0, XU.jsx)(aU.l, {
            surface: "hud",
            icon: (0, XU.jsx)(AU.c, {
              name: "crosshairs"
            }),
            value: String(BU),
            label: pU(`${fU}bestStreak`)
          }), (0, XU.jsx)(aU.l, {
            surface: "hud",
            icon: (0, XU.jsx)(AU.c, {
              name: "coins"
            }),
            value: `+${ZU}`,
            label: pU(`${fU}goldEarned`),
            gold: !0
          })]
        }), (0, XU.jsxs)("div", {
          className: "ShootingResultsNext SmallTextBold",
          children: [(0, XU.jsx)("span", {
            children: pU(`${fU}backToLobby`, {
              seconds: String(OU)
            })
          }), (0, XU.jsx)("span", {
            className: "ShootingResultsBar",
            children: (0, XU.jsx)("i", {})
          })]
        })]
      })
    }));

    function yj(UU, jU, eU, nU, FU) {
      const [, OU, pU, KU, , TU] = jU;
      return nU && eU ? UU(`${fU}teamWins`, {
        team: LU(KU) ? UU(DU[KU]) : KU
      }) : nU ? "" === TU ? UU(`${fU}matchOver`) : UU(`${fU}playerWins`, {
        name: FU(TU)
      }) : "win" === OU ? UU(`${fU}victory`) : eU || 0 === pU ? UU(`${fU}defeat`) : pU <= rj.length ? UU(rj[pU - 1]) : UU(`${fU}placeNth`, {
        place: String(pU)
      })
    }

    function ij(UU, jU, eU, nU, FU) {
      switch (jU) {
        case "timeUp":
          return UU(Ij[nU]);
        case "target": {
          const jU = Gj[nU];
          return jU && FU > 0 ? UU(jU, {
            target: String(FU)
          }) : UU(`${fU}reasonTarget`)
        }
        case "lastTeam":
          return UU(eU ? `${fU}reasonLastTeam` : `${fU}reasonLastPlayer`)
      }
    }

    function gj(UU) {
      let {
        entry: jU,
        place: eU,
        mvp: nU,
        tdm: FU
      } = UU;
      const {
        t: OU
      } = (0, JU.P)(), pU = (0, aU.q)(), [KU, TU, wU, qU, lU] = jU, WU = (0, aU.m)();
      return (0, XU.jsxs)(sU.c, {
        level: 3,
        surface: "page",
        className: uU()("ShootingPodiumCard", `Place${eU+1}`, {
          Mvp: nU,
          Mine: KU === WU,
          Team: FU
        }),
        style: FU ? HU(wU, "tdm") : void 0,
        children: [nU && (0, XU.jsx)("span", {
          className: "ShootingPodiumCrown",
          children: (0, XU.jsx)(AU.c, {
            name: "crown"
          })
        }), (0, XU.jsx)("div", {
          className: "ShootingPodiumHead",
          children: (0, XU.jsx)(aU.e, {
            playerId: KU
          })
        }), (0, XU.jsxs)("div", {
          className: "ShootingPodiumPlace SmallTextBold",
          children: [OU(Yj[eU]), nU && ` \xb7 ${OU(`${fU}mvp`)}`]
        }), (0, XU.jsx)("div", {
          className: "ShootingPodiumName SmallTextBold",
          children: pU(TU)
        }), (0, XU.jsx)("div", {
          className: "ShootingPodiumStats SmallTextBold",
          children: OU(`${fU}podiumStats`, {
            kills: String(qU),
            score: String(lU)
          })
        })]
      })
    }

    function Qj(UU) {
      var jU, eU;
      let {
        store: FU,
        variation: OU
      } = UU;
      const KU = "lobby" !== (null !== (jU = null === (eU = (0, NU.h)(FU, "hud").wire) || void 0 === eU ? void 0 : eU[1]) && void 0 !== jU ? jU : "lobby");
      return (0, Rj.b)(KU), (0, nU.useEffect)((() => (0, pU.J)((UU => (0, XU.jsx)(oj, {
        store: FU,
        variation: OU,
        state: UU
      })))), [FU, OU]), (0, XU.jsx)(hj, {
        store: FU
      })
    }

    function Cj(UU) {
      return (0, XU.jsxs)(XU.Fragment, {
        children: [(0, XU.jsx)(Hj, {
          ...UU
        }), (0, XU.jsx)(Qj, {
          ...UU
        }), (0, XU.jsx)(yU, {
          ...UU
        })]
      })
    }
    const mj = "CubeWarfareUi",
      kj = "CubeWarfareFfa",
      sj = function(UU, jU, eU, OU) {
        let {
          localPlayerId: qU
        } = OU;
        const uU = new IU,
          AU = "tdm" === eU ? "tdm" : "ffa";
        let lU = null,
          JU = null,
          WU = null;
        return {
          onCreate: UU => {
            document.body.classList.add(mj), document.body.classList.toggle(kj, "ffa" === AU), JU = new TU.c(UU, qU), WU = (0, wU.f)(UU), lU = (0, pU.K)((0, nU.createElement)(nU.Fragment, null, (0, nU.createElement)(KU.d, {
              controller: JU
            }), (0, nU.createElement)(Cj, {
              store: uU,
              votes: WU,
              variation: AU
            })), {
              content: (0, nU.createElement)(BU, {
                store: uU,
                variation: AU
              })
            })
          },
          onClose: () => {
            var UU, jU, eU;
            document.body.classList.remove(mj, kj), null === (UU = lU) || void 0 === UU || UU(), lU = null, null === (jU = JU) || void 0 === jU || jU.dispose(), JU = null, null === (eU = WU) || void 0 === eU || eU.dispose(), WU = null
          },
          onAfterRender: (UU, jU) => {
            var eU;
            null === (eU = JU) || void 0 === eU || eU.frame(jU.cameraHeading)
          },
          onReceivedMessageFromServer: (UU, jU) => {
            if (uU.Gu(UU, jU), UU === FU) {
              var eU;
              const UU = uU.get("lobby").wire;
              null === (eU = WU) || void 0 === eU || eU.onCards("lobby" === UU[0] ? UU[9] : [])
            }
          }
        }
      }
  },
  66817: (UU, jU, eU) => {
    eU.d(jU, {
      d: () => OU
    });
    var nU = eU(70),
      FU = eU(1435);
    const OU = (0, nU.memo)((function(UU) {
      let {
        controller: jU
      } = UU;
      return (0, FU.jsxs)("div", {
        className: "DamageFeedback",
        ref: jU.bindElement,
        children: [(0, FU.jsx)("div", {
          className: "DamageFeedbackLow",
          children: (0, FU.jsx)("div", {
            className: "DamageFeedbackShade"
          })
        }), (0, FU.jsx)("div", {
          className: "DamageFeedbackArcs"
        })]
      })
    }))
  },
  66809: (UU, jU, eU) => {
    eU.d(jU, {
      c: () => wU
    });
    var nU = eU(4354),
      FU = eU(22);
    const OU = "DamageFeedbackArcsShown",
      pU = "DamageFeedbackLowShown",
      KU = .45,
      TU = .2;
    class wU {
      constructor(UU, jU) {
        let {
          arcs: eU = !0,
          edgeGlow: nU = !0,
          lowHealthShade: OU = !0,
          enabled: pU = !0
        } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        this.api = UU, this.localPlayerId = jU, this.root = null, this.lowLayer = null, this.arcLayer = null, this.arcs = [], this.flashes = [], this.lastHealthPool = null, this.lastDrop = {
          frac: 0,
          at: -1 / 0
        }, this.maxHealth = null, this.xe = 1, this.dead = !1, this.enabled = void 0, this.parts = void 0, this.cameraHeading = 0, this.token = void 0, this.readHealth = NaN, this.readShield = NaN, this.readMaxHealth = NaN, this.readWatching = void 0, this.bindElement = UU => {
          var jU, eU;
          this.clearHits(), this.root = UU, this.lowLayer = null !== (jU = null === UU || void 0 === UU ? void 0 : UU.querySelector(".DamageFeedbackLow")) && void 0 !== jU ? jU : null, this.arcLayer = null !== (eU = null === UU || void 0 === UU ? void 0 : UU.querySelector(".DamageFeedbackArcs")) && void 0 !== eU ? eU : null, this.showRoot(), this.drawLow()
        }, this.parts = {
          arcs: eU,
          edgeGlow: nU,
          lowHealthShade: OU
        }, this.enabled = pU, this.token = FU.m.subscribe("damagedByOtherPlayer", (UU => {
          let {
            direction: jU,
            se: eU
          } = UU;
          this.onHurt(jU, eU)
        })), this.syncHealth(), this.showBodyClasses()
      }
      iL(UU) {
        UU !== this.enabled && (this.enabled = UU, this.showBodyClasses(), UU || this.clearHits(), this.showRoot())
      }
      frame(UU) {
        this.syncHealth(), this.cameraHeading = UU;
        for (const jU of this.arcs) this.drawArcAngle(jU)
      }
      dispose() {
        FU.m.unsubscribe(this.token), this.clearHits(), document.body.classList.remove(OU, pU)
      }
      showBodyClasses() {
        document.body.classList.toggle(OU, this.enabled && this.parts.arcs), document.body.classList.toggle(pU, this.enabled && this.parts.lowHealthShade)
      }
      showRoot() {
        this.root && (this.root.style.display = this.enabled ? "" : "none")
      }
      syncHealth() {
        var UU;
        const jU = this.api.getClientOption(this.localPlayerId, "_spectatorHud"),
          eU = null !== (UU = null === jU || void 0 === jU ? void 0 : jU.watchingId) && void 0 !== UU ? UU : null;
        eU !== this.readWatching && (void 0 !== this.readWatching && (this.readHealth = NaN, this.lastHealthPool = null, this.lastDrop = {
          frac: 0,
          at: -1 / 0
        }, this.clearHits()), this.readWatching = eU);
        const FU = (0, nU.g)(jU, "_health", this.api.getClientOption(this.localPlayerId, "_health")),
          OU = (0, nU.g)(jU, "_shield", this.api.getClientOption(this.localPlayerId, "_shield")),
          pU = (0, nU.g)(jU, "_totalMaxHealth", this.api.getClientOption(this.localPlayerId, "_totalMaxHealth"));
        if (Object.is(FU, this.readHealth) && Object.is(OU, this.readShield) && Object.is(pU, this.readMaxHealth)) return;
        if (this.readHealth = FU, this.readShield = OU, this.readMaxHealth = pU, null === FU || void 0 === FU || !pU) return this.lastHealthPool = null, this.maxHealth = null, this.xe = 1, this.dead = !1, void this.drawLow();
        const KU = FU + (null !== OU && void 0 !== OU ? OU : 0);
        if (null !== this.lastHealthPool && KU < this.lastHealthPool) {
          const UU = performance.now(),
            jU = (this.lastHealthPool - KU) / pU;
          this.lastDrop = UU - this.lastDrop.at < 300 ? {
            frac: this.lastDrop.frac + jU,
            at: this.lastDrop.at
          } : {
            frac: jU,
            at: UU
          }
        }
        this.dead = FU <= 0, this.dead && this.clearHits(), this.lastHealthPool = KU, this.maxHealth = pU, this.xe = FU > 0 ? FU / pU : 1, this.drawLow()
      }
      onHurt(UU, jU) {
        if (this.syncHealth(), this.dead || !this.enabled) return;
        const eU = Math.min(1, this.takeDamageFrac(jU) / .3);
        null !== UU && this.parts.arcs && this.showArc(UU, eU), this.parts.edgeGlow && this.flashEdge(null === UU ? null : UU - this.cameraHeading, .4 + .6 * eU)
      }
      takeDamageFrac(UU) {
        if (void 0 !== UU && this.maxHealth) return UU / this.maxHealth;
        if (performance.now() - this.lastDrop.at >= 300) return .12;
        const {
          frac: jU
        } = this.lastDrop;
        return this.lastDrop = {
          frac: 0,
          at: -1 / 0
        }, jU
      }
      drawLow() {
        if (!this.lowLayer || !this.parts.lowHealthShade) return;
        const UU = uU((KU - this.xe) / .25),
          jU = uU((TU - this.xe) / .15000000000000002),
          eU = this.xe < KU;
        this.lowLayer.classList.toggle("Active", eU), this.lowLayer.classList.toggle("Critical", this.xe < TU), this.lowLayer.style.opacity = String(eU ? .55 + .3 * UU + .15 * jU : 0)
      }
      showArc(UU, jU) {
        var eU, nU;
        if (!this.arcLayer) return;
        let FU = this.arcs.find((jU => qU(jU.direction, UU) < .6));
        if (!FU) {
          const jU = document.createElement("div");
          jU.className = "DamageFeedbackArc", jU.appendChild(document.createElement("div")).className = "DamageFeedbackArcBand", this.arcLayer.appendChild(jU), FU = {
            element: jU,
            direction: UU,
            drawnAngle: null,
            fade: null,
            pop: null
          }, this.arcs.push(FU)
        }
        FU.direction = UU, this.drawArcAngle(FU);
        const OU = FU.fade ? Number(getComputedStyle(FU.element).opacity) : 0;
        null === (eU = FU.fade) || void 0 === eU || eU.cancel(), null === (nU = FU.pop) || void 0 === nU || nU.cancel(), FU.element.style.opacity = "1";
        const pU = FU.element.animate([{
          opacity: OU
        }, {
          opacity: 1
        }], 144);
        FU.fade = pU, FU.pop = FU.element.animate([{
          scale: 1.1 + (1.16 - 1.1) * jU
        }, {
          scale: 1
        }], {
          duration: 160,
          easing: "cubic-bezier(0.2, 0.7, 0.3, 1)"
        });
        const KU = FU;
        pU.onfinish = () => {
          if (KU.fade !== pU) return;
          const UU = KU.element.animate([{
            opacity: 1
          }, {
            opacity: 0
          }], {
            delay: 936,
            duration: 864,
            easing: "cubic-bezier(0.4, 0, 0.7, 1)",
            fill: "forwards"
          });
          UU.startTime = pU.startTime, KU.fade = UU, UU.onfinish = () => {
            KU.fade === UU && (KU.element.remove(), AU(this.arcs, KU))
          }
        }
      }
      drawArcAngle(UU) {
        const jU = UU.direction - this.cameraHeading;
        (null === UU.drawnAngle || Math.abs(jU - UU.drawnAngle) > .005) && (UU.drawnAngle = jU, UU.element.style.rotate = `${jU}rad`)
      }
      flashEdge(UU, jU) {
        var eU, nU, FU;
        if (!this.root) return;
        let OU = this.flashes.find((jU => null === jU.angle || null === UU ? jU.angle === UU : qU(jU.angle, UU) < .5));
        if (!OU) {
          const jU = document.createElement("div");
          jU.className = "DamageFeedbackFlash";
          const eU = jU.appendChild(document.createElement("div"));
          eU.className = "DamageFeedbackFlashGlow", this.root.insertBefore(jU, this.arcLayer), OU = {
            element: jU,
            glow: eU,
            angle: UU,
            level: 0,
            animation: null
          }, this.flashes.push(OU)
        }
        const pU = null === (eU = OU.animation) || void 0 === eU || null === (nU = eU.effect) || void 0 === nU ? void 0 : nU.getComputedTiming().progress,
          KU = null === pU || void 0 === pU ? 0 : OU.level * (1 - pU);
        OU.level = Math.min(1, Math.max(jU, KU + .6 * jU)), OU.angle = UU;
        const {
          x: TU,
          y: wU,
          rx: uU,
          ry: lU
        } = function(UU, jU) {
          const eU = window.innerWidth,
            nU = window.innerHeight;
          if (null === UU) return {
            x: eU / 2,
            y: nU / 2,
            rx: 0,
            ry: 0
          };
          const FU = Math.sin(UU),
            OU = -Math.cos(UU),
            pU = eU / 2 / Math.max(1e-6, Math.abs(FU)),
            KU = nU / 2 / Math.max(1e-6, Math.abs(OU)),
            TU = Math.min(pU, KU),
            wU = Math.round(eU / 2 + FU * TU),
            qU = Math.round(nU / 2 + OU * TU),
            uU = nU / 100 * (.85 + .25 * jU),
            AU = pU <= KU,
            lU = Math.round((AU ? 30 : 74) * uU),
            JU = Math.round((AU ? 58 : 26) * uU);
          return {
            x: wU,
            y: qU,
            rx: lU,
            ry: JU
          }
        }(UU, OU.level), {
          style: JU
        } = OU.glow;
        OU.glow.classList.toggle("Everywhere", null === UU), JU.setProperty("--glowX", `${TU}px`), JU.setProperty("--glowY", `${wU}px`), JU.setProperty("--glowRx", `${uU}px`), JU.setProperty("--glowRy", `${lU}px`), OU.element.style.transformOrigin = `${TU}px ${wU}px`, null === (FU = OU.animation) || void 0 === FU || FU.cancel();
        const WU = OU.element.animate([{
          opacity: 0,
          scale: .82,
          easing: "cubic-bezier(0.2, 0.8, 0.3, 1)"
        }, {
          opacity: OU.level,
          scale: 1,
          offset: .12,
          easing: "linear"
        }, {
          opacity: .8 * OU.level,
          offset: .38,
          easing: "cubic-bezier(0.4, 0, 0.7, 1)"
        }, {
          opacity: 0,
          scale: .92
        }], {
          duration: 520 + 180 * OU.level
        });
        OU.animation = WU;
        const aU = OU;
        WU.onfinish = () => {
          aU.animation === WU && (aU.element.remove(), AU(this.flashes, aU))
        }
      }
      clearHits() {
        for (const nU of this.arcs) {
          var UU, jU;
          null === (UU = nU.fade) || void 0 === UU || UU.cancel(), nU.fade = null, null === (jU = nU.pop) || void 0 === jU || jU.cancel(), nU.element.remove()
        }
        this.arcs.length = 0;
        for (const nU of this.flashes) {
          var eU;
          null === (eU = nU.animation) || void 0 === eU || eU.cancel(), nU.element.remove()
        }
        this.flashes.length = 0
      }
    }

    function qU(UU, jU) {
      return Math.abs(Math.atan2(Math.sin(UU - jU), Math.cos(UU - jU)))
    }

    function uU(UU) {
      return Math.max(0, Math.min(1, UU))
    }

    function AU(UU, jU) {
      const eU = UU.indexOf(jU); - 1 !== eU && UU.splice(eU, 1)
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);