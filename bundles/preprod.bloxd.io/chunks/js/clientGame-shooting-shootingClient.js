export const id = 32;
export const ids = [32];
export const modules = {
  7848: (OO, DO, MO) => {
    MO.d(DO, {
      e: () => gO
    });
    var TO = MO(1348),
      SO = MO.n(TO),
      HO = MO(1844),
      IO = MO(1951),
      uO = MO(5102),
      kO = MO(761),
      aO = MO(5038),
      QO = MO(6510),
      LO = MO(1386);

    function gO(OO) {
      let {
        game: DO
      } = OO;
      const MO = (0, kO.is99NightsCrazyGamesBundle)() ? "large" : "small",
        TO = (0, aO.f)(DO, MO),
        gO = (0, uO.h)(TO),
        zO = void 0 !== gO.blurhash;
      return (0, LO.jsxs)("div", {
        className: "SchematicImageContainer",
        children: [gO.isLoading && !zO && (0, LO.jsx)(IO.c, {
          loaderType: "Secondary"
        }), !gO.failed && (null !== gO.src || zO) && (0, LO.jsx)("div", {
          className: SO()("SchematicImage", QO.i, {
            SchematicImageFadeIn: gO.fadeIn && !zO
          }),
          style: (0, QO.e)(gO),
          children: (0, LO.jsx)(QO.d, {
            image: gO
          })
        }), gO.failed && (0, LO.jsx)("div", {
          className: "SchematicImageError",
          children: (0, LO.jsx)(HO.b, {
            name: "face-dizzy"
          })
        })]
      })
    }
  },
  38945: (OO, DO, MO) => {
    MO.d(DO, {
      b: () => HO
    });
    var TO = MO(6977),
      SO = MO(6963);

    function HO(OO) {
      let {
        children: DO,
        showing: MO,
        globallyUniqueKey: HO,
        alwaysMountChildren: IO = !1,
        doGameplayStartStopOnShow: uO = !0,
        keepsMovement: kO = !1
      } = OO;
      return (0, SO.e)(!0, MO, HO, kO), (0, TO.d)(uO, MO), MO || IO ? DO : null
    }
  },
  67075: (OO, DO, MO) => {
    MO.r(DO), MO.d(DO, {
      default: () => tD
    });
    var TO = MO(63);
    const SO = "shootingLobby",
      HO = {
        Red: "#ee6f6f",
        Blue: "#5899f1"
      };
    var IO = MO(4260),
      uO = MO(66819),
      kO = MO(66817),
      aO = MO(66484),
      QO = MO(1348),
      LO = MO.n(QO),
      gO = MO(1844),
      zO = MO(42081),
      EO = MO(1489),
      PO = MO(66500),
      xO = MO(66509),
      XO = MO(390);
    const pO = "shootingOverlays:";

    function wO(OO, DO) {
      var MO;
      return "tdm" === DO && UO(OO) ? HO[OO] : null !== (MO = (0, XO.wb)(OO)) && void 0 !== MO ? MO : "#ffffff"
    }

    function CO(OO, DO) {
      return {
        "--team": wO(OO, DO)
      }
    }
    const ZO = {
        Red: `${pO}teamRed`,
        Blue: `${pO}teamBlue`
      },
      KO = {
        diamonds: `${pO}mutation_diamonds`,
        explosives: `${pO}mutation_explosives`,
        gungame: `${pO}mutation_gungame`
      };

    function UO(OO) {
      return Object.hasOwn(HO, OO)
    }
    const sO = {
      normal: "streak",
      explosives: "streak",
      diamonds: "diamonds",
      gungame: "kills"
    };

    function AO(OO) {
      return sO[OO]
    }
    var RO = MO(66511),
      jO = MO(1386);
    const eO = ["Red", "Blue"],
      yO = {
        streak: `${pO}scoreIs_streak`,
        diamonds: `${pO}scoreIs_diamonds`,
        kills: `${pO}scoreIs_kills`
      };

    function iO(OO) {
      var DO;
      let {
        store: MO,
        variation: TO
      } = OO;
      const {
        t: SO
      } = (0, EO.E)(), HO = (0, RO.e)(MO, "leaderboard"), IO = (0, RO.e)(MO, "hud"), [, uO = "lobby", , kO = "normal", , , aO = "", , , QO = null] = null !== (DO = IO.wire) && void 0 !== DO ? DO : [], XO = (0, zO.i)("match" === uO ? IO.endsAt : 0), wO = (0, xO.i)(), CO = "tdm" === TO, UO = "normal" === kO ? null : KO[kO], sO = "Blue" === aO ? [...eO].reverse() : eO, iO = OO => "tdm" !== (null === QO || void 0 === QO ? void 0 : QO[0]) ? 0 : "Red" === OO ? QO[1] : QO[2];
      return (0, jO.jsxs)(PO.j, {
        titleId: "shootingBoardTitle",
        title: SO(CO ? `${pO}teamDeathmatch` : `${pO}freeForAll`),
        className: LO()({
          ShootingBoardFfa: !CO
        }),
        meta: (0, jO.jsxs)(jO.Fragment, {
          children: [UO && (0, jO.jsx)("span", {
            children: SO(UO)
          }), "match" === uO && (0, jO.jsxs)("span", {
            children: [(0, jO.jsx)(gO.b, {
              name: "stopwatch"
            }), " ", (0, zO.d)(XO)]
          })]
        }),
        footer: (0, jO.jsxs)(jO.Fragment, {
          children: [(0, jO.jsx)("span", {
            children: SO(yO[AO(kO)])
          }), (0, jO.jsx)("span", {
            children: SO(`${pO}kdLegend`)
          })]
        }),
        children: [CO && sO.map((OO => (0, jO.jsx)(YO, {
          title: SO(ZO[OO]),
          team: {
            id: OO,
            score: iO(OO),
            mine: OO === aO
          },
          rows: HO.filter((DO => DO[2] === OO)),
          localId: wO
        }, OO))), !CO && (0, jO.jsx)(YO, {
          title: SO(`${pO}players`),
          team: null,
          rows: HO,
          localId: wO
        })]
      })
    }

    function YO(OO) {
      let {
        title: DO,
        team: MO,
        rows: TO,
        localId: SO
      } = OO;
      const {
        t: HO
      } = (0, EO.E)(), IO = (0, xO.n)(), uO = [{
        key: "name",
        header: (0, jO.jsxs)("span", {
          className: "MatchBoardTeam",
          children: [(0, jO.jsxs)("span", {
            children: [DO, (null === MO || void 0 === MO ? void 0 : MO.mine) && (0, jO.jsxs)("span", {
              className: "MatchBoardYou",
              children: [" \xb7 ", HO(`${pO}you`)]
            })]
          }), MO && (0, jO.jsx)("b", {
            children: MO.score
          })]
        })
      }, {
        key: "kills",
        header: (0, jO.jsx)("abbr", {
          title: HO(`${pO}kills`),
          children: HO(`${pO}killsShort`)
        })
      }, {
        key: "deaths",
        header: (0, jO.jsx)("abbr", {
          title: HO(`${pO}deaths`),
          children: HO(`${pO}deathsShort`)
        })
      }, {
        key: "score",
        header: HO(`${pO}score`)
      }];
      return (0, jO.jsx)(PO.g, {
        columns: uO,
        teamStyle: MO ? CO(MO.id, "tdm") : void 0,
        rows: TO,
        getRowKey: OO => OO[0],
        renderRow: (OO, DO) => {
          const [TO, HO, uO, kO, aO, QO, gO] = OO, zO = DO + 1;
          return (0, jO.jsx)(PO.e, {
            playerId: TO,
            name: IO(HO),
            mine: TO === SO,
            dead: !gO,
            style: MO ? void 0 : CO(uO, "ffa"),
            lead: !MO && (0, jO.jsx)("span", {
              className: LO()("ShootingBoardPlace", `Place${zO}`),
              children: zO
            }),
            values: [kO, aO, QO]
          })
        }
      })
    }
    var WO = MO(66515);

    function fO(OO) {
      return `shooting:${OO}`
    }
    class NO extends RO.b {
      constructor() {
        super(fO, {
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
      iL(OO, DO) {
        switch (OO) {
          case "shootingHud":
            return this.receiveHud(DO), !0;
          case SO: {
            const OO = DO;
            return this.set("lobby", {
              wire: OO,
              startsAt: "lobby" === OO[0] ? (0, WO.e)(OO[2], this.get("lobby").startsAt) : 0
            }), !0
          }
          case "shootingRoundEnd": {
            const OO = DO;
            return this.set("roundEnd", {
              wire: OO,
              lobbyAt: "roundEnd" === OO[0] ? performance.now() + OO[17] : 0
            }), !0
          }
          case "shootingLeaderboard":
            return this.set("leaderboard", DO), !0;
          case "shootingKillfeed":
            return this.set("killfeed", [...this.get("killfeed").slice(-11), this.entry(DO)]), !0;
          case "shootingEvent":
            return this.receiveEvent(DO), !0;
          default:
            return !1
        }
      }
      receiveHud(OO) {
        var DO;
        const MO = this.get("hud"),
          TO = (null === (DO = MO.wire) || void 0 === DO ? void 0 : DO[1]) === OO[1];
        MO.wire && !TO && (this.set("kill", null), this.set("tier", null), this.set("death", null)), this.set("hud", {
          wire: OO,
          endsAt: (0, WO.e)(OO[4], TO ? MO.endsAt : 0),
          spawnProtectionEndsAt: 0 === OO[13] ? 0 : (0, WO.e)(OO[13], MO.spawnProtectionEndsAt)
        })
      }
      receiveEvent(OO) {
        switch (OO[0]) {
          case "kill":
            this.set("kill", this.entry(OO));
            break;
          case "tier":
            this.set("tier", this.entry(OO));
            break;
          case "death":
            this.set("death", this.entry(OO))
        }
      }
    }
    var lO = MO(66522),
      dO = MO(66525),
      qO = MO(66554);

    function hO(OO) {
      var DO;
      let {
        store: MO,
        votes: TO,
        variation: SO
      } = OO;
      const {
        t: HO
      } = (0, EO.E)(), IO = (0, RO.e)(MO, "lobby");
      if ("lobby" !== IO.wire[0]) return null;
      const uO = IO.wire;
      return (0, jO.jsx)(lO.e, {
        status: (0, jO.jsx)(rO, {
          wire: uO,
          startsAt: IO.startsAt,
          variation: SO
        }),
        cards: uO[9].length > 0 && (0, jO.jsx)(qO.c, {
          maps: uO[9],
          myVoteWeight: null !== (DO = uO[10]) && void 0 !== DO ? DO : 1,
          mapAdd: uO[11],
          votes: TO,
          imageDir: "shooting",
          mutationLabel: OO => "normal" === OO ? null : HO(KO[OO])
        })
      })
    }
    const rO = (0, TO.memo)((function(OO) {
      let {
        wire: DO,
        startsAt: MO,
        variation: TO
      } = OO;
      const {
        t: SO
      } = (0, EO.E)(), [, HO, , IO, uO, kO, aO, QO, LO] = DO;
      return (0, jO.jsxs)(dO.g, {
        waiting: "waiting" === HO,
        startsAt: MO,
        children: ["tdm" === TO && (0, jO.jsxs)(jO.Fragment, {
          children: [(0, jO.jsx)(dO.c, {
            label: SO(ZO.Blue),
            count: aO,
            cap: QO,
            mine: "Blue" === LO,
            style: CO("Blue", "tdm")
          }), (0, jO.jsx)(dO.i, {
            onPad: "" !== LO
          }), (0, jO.jsx)(dO.c, {
            label: SO(ZO.Red),
            count: kO,
            cap: QO,
            mine: "Red" === LO,
            style: CO("Red", "tdm")
          })]
        }), "ffa" === TO && (0, jO.jsx)(dO.e, {
          count: IO,
          max: uO
        })]
      })
    }));
    var cO = MO(13),
      JO = MO(1926),
      BO = MO(41864),
      mO = MO(42099),
      FO = MO(2743),
      tO = MO(1564),
      oO = MO(66558);
    const vO = (0, TO.memo)((function(OO) {
      let {
        wire: DO,
        endsAt: MO,
        leaderboard: SO
      } = OO;
      const {
        t: HO
      } = (0, EO.E)(), {
        isTouchScreen: IO
      } = (0, cO.n)(["isTouchScreen"]), [uO, kO] = (0, TO.useState)(null), [aO, QO] = (0, TO.useState)(null), {
        top: LO
      } = (0, mO.C)(aO, uO, IO);
      (0, oO.b)(uO, LO);
      const [, , gO, zO, , PO, xO, XO, pO, wO, CO] = DO, ZO = PO > 0 ? HO("cubeWarfareHud:firstTo", {
        target: PO
      }) : HO("cubeWarfareHud:timeLeft");
      return (0, jO.jsxs)("div", {
        ref: kO,
        className: "CubeWarfareScoreBarContainer",
        style: null === LO ? void 0 : {
          top: LO
        },
        children: [(0, jO.jsxs)("div", {
          ref: QO,
          className: "CubeWarfareScoreBar",
          children: ["tdm" === wO[0] && (0, jO.jsx)(GO, {
            myTeam: xO,
            redScore: wO[1],
            blueScore: wO[2],
            leaderboard: SO,
            target: "diamonds" === zO ? PO : 0,
            clock: (0, jO.jsx)(bO, {
              endsAt: MO,
              label: ZO
            })
          }), "ffa" === wO[0] && (0, jO.jsx)(nO, {
            myTeam: xO,
            myScore: pO,
            myRank: wO[1],
            playerCount: wO[2],
            leader: wO[3],
            second: wO[4],
            spectating: XO,
            target: PO,
            clock: (0, jO.jsx)(bO, {
              endsAt: MO,
              label: ZO
            })
          })]
        }), null !== CO && (0, jO.jsxs)(VO, {
          children: [(0, jO.jsx)("span", {
            children: HO("cubeWarfareHud:gungameKills", {
              kills: CO[0],
              target: PO
            })
          }), "" !== CO[2] && (0, jO.jsxs)(jO.Fragment, {
            children: [(0, jO.jsx)("span", {
              "aria-hidden": !0,
              children: "\xb7"
            }), (0, jO.jsx)("span", {
              children: HO("cubeWarfareHud:nextWeapon")
            }), (0, jO.jsx)("span", {
              className: "CubeWarfareScoreLineItem",
              children: (0, jO.jsx)(FO.e, {
                itemName: CO[2],
                amount: 0,
                gunTransform: "none"
              })
            })]
          })]
        }), null === CO && "diamonds" === zO && (0, jO.jsxs)(VO, {
          children: [(0, jO.jsx)("span", {
            className: "CubeWarfareScoreLineItem",
            children: (0, jO.jsx)(FO.e, {
              itemName: "Diamond",
              amount: 0
            })
          }), (0, jO.jsx)("span", {
            children: HO("cubeWarfareHud:collectDiamonds")
          })]
        }), null === CO && "diamonds" !== zO && "tdm" === gO && !XO && (0, jO.jsxs)(VO, {
          children: [(0, jO.jsx)("span", {
            children: HO("cubeWarfareHud:yourScore")
          }), (0, jO.jsx)("b", {
            children: pO
          })]
        })]
      })
    }));

    function VO(OO) {
      let {
        children: DO
      } = OO;
      return (0, jO.jsx)(tO.b, {
        level: 3,
        surface: "hud",
        className: "CubeWarfareScoreLine SmallTextBold",
        children: DO
      })
    }

    function bO(OO) {
      let {
        endsAt: DO,
        label: MO
      } = OO;
      const TO = (0, zO.i)(DO);
      return (0, jO.jsxs)(tO.b, {
        level: 3,
        className: "CubeWarfareClock",
        children: [(0, jO.jsx)("div", {
          className: LO()("CubeWarfareClockTime", {
            Urgent: TO < 60
          }),
          children: (0, zO.d)(TO)
        }), (0, jO.jsx)("div", {
          className: "CubeWarfareClockLabel",
          children: MO
        })]
      })
    }

    function GO(OO) {
      const {
        t: DO
      } = (0, EO.E)(), MO = DO => OO.leaderboard.filter((OO => OO[2] === DO)), TO = {
        team: "Red",
        name: DO(ZO.Red),
        score: OO.redScore,
        members: MO("Red")
      }, SO = {
        team: "Blue",
        name: DO(ZO.Blue),
        score: OO.blueScore,
        members: MO("Blue")
      }, [HO, IO] = "Blue" === OO.myTeam ? [SO, TO] : [TO, SO], uO = (MO, TO) => (0, jO.jsxs)(tO.b, {
        level: 3,
        surface: "hud",
        className: LO()("CubeWarfareSide", TO, `Team-${MO.team}`, {
          Mine: MO.team === OO.myTeam
        }),
        style: CO(MO.team, "tdm"),
        children: [MO.team === OO.myTeam && (0, jO.jsx)("span", {
          className: "CubeWarfareYouTag",
          children: DO("shootingOverlays:you")
        }), (0, jO.jsx)("div", {
          className: "CubeWarfareHeads",
          children: MO.members.map((OO => {
            let [DO, , , , , , MO] = OO;
            return (0, jO.jsx)("span", {
              className: LO()("CubeWarfareHead", {
                Dead: !MO
              }),
              children: (0, jO.jsx)(xO.e, {
                playerId: DO
              })
            }, DO)
          }))
        }), (0, jO.jsxs)("div", {
          className: "CubeWarfareSideText",
          children: [(0, jO.jsx)("div", {
            className: "CubeWarfareSideName",
            children: (0, jO.jsx)("span", {
              className: "CubeWarfareSideLabel",
              children: MO.name
            })
          }), (0, jO.jsx)("div", {
            className: "CubeWarfareSideScore SmallTextBold",
            children: MO.score
          })]
        }), (0, jO.jsx)(OD, {
          score: MO.score,
          target: OO.target
        })]
      });
      return (0, jO.jsxs)(jO.Fragment, {
        children: [uO(HO, "Left"), OO.clock, uO(IO, "Right")]
      })
    }

    function nO(OO) {
      var DO;
      const {
        t: MO
      } = (0, EO.E)(), TO = (0, xO.n)(), SO = null !== (DO = OO.second) && void 0 !== DO ? DO : OO.spectating || OO.playerCount > 1 ? OO.leader : null;
      return (0, jO.jsxs)(jO.Fragment, {
        children: [!OO.spectating && (0, jO.jsxs)(tO.b, {
          level: 3,
          surface: "hud",
          className: LO()("CubeWarfareSide", "Left", "Mine", "Ffa"),
          style: {
            "--team": (0, XO.wb)(OO.myTeam)
          },
          children: [(0, jO.jsx)("span", {
            className: "CubeWarfareYouTag",
            children: MO("shootingOverlays:you")
          }), (0, jO.jsxs)("div", {
            className: "CubeWarfareSideText",
            children: [(0, jO.jsx)("div", {
              className: "CubeWarfareSideName",
              children: (0, jO.jsx)("span", {
                className: "CubeWarfareSideLabel",
                children: MO("cubeWarfareHud:rank", {
                  rank: OO.myRank
                })
              })
            }), (0, jO.jsx)("div", {
              className: "CubeWarfareSideScore SmallTextBold",
              children: OO.myScore
            })]
          }), (0, jO.jsx)(OD, {
            score: OO.myScore,
            target: OO.target
          })]
        }), OO.clock, null !== SO && (0, jO.jsxs)(tO.b, {
          level: 3,
          surface: "hud",
          className: LO()("CubeWarfareSide", "Right", "Ffa"),
          children: [(0, jO.jsxs)("div", {
            className: "CubeWarfareSideText",
            children: [(0, jO.jsxs)("div", {
              className: "CubeWarfareSideName",
              children: [(0, jO.jsx)("span", {
                className: "CubeWarfareSideLabel",
                children: null !== OO.second ? MO("cubeWarfareHud:second") : MO("cubeWarfareHud:leader")
              }), (0, jO.jsx)("span", {
                className: "CubeWarfareSideWho",
                children: TO(SO[1])
              })]
            }), (0, jO.jsx)("div", {
              className: "CubeWarfareSideScore SmallTextBold",
              children: SO[2]
            })]
          }), (0, jO.jsx)(OD, {
            score: SO[2],
            target: OO.target
          })]
        })]
      })
    }

    function OD(OO) {
      let {
        score: DO,
        target: MO
      } = OO;
      return (0, jO.jsx)("div", {
        className: LO()("CubeWarfareStrip", {
          Progress: MO > 0
        }),
        children: MO > 0 && (0, jO.jsx)("i", {
          style: {
            transform: `scaleX(${Math.min(1,DO/MO)})`
          }
        })
      })
    }
    var DD = MO(42057);
    const MD = (0, TO.memo)((function(OO) {
      let {
        wire: DO
      } = OO;
      const {
        isTouchScreen: MO
      } = (0, cO.n)(["isTouchScreen"]);
      return MO ? (0, jO.jsx)("div", {
        className: "CubeWarfarePerkColumnTouch",
        children: (0, jO.jsx)(TD, {
          wire: DO,
          touch: !0
        })
      }) : (0, jO.jsx)(DD.h, {
        placement: "bottomLeft",
        children: (0, jO.jsx)(TD, {
          wire: DO
        })
      })
    }));

    function TD(OO) {
      let {
        wire: DO,
        touch: MO = !1
      } = OO;
      const {
        t: TO
      } = (0, EO.E)(), SO = DO[11], HO = DO[12], IO = HO.findIndex((OO => {
        let [, DO] = OO;
        return SO < DO
      }));
      return (0, jO.jsxs)("div", {
        className: "CubeWarfarePerkColumn",
        children: [(0, jO.jsxs)("div", {
          className: "CubeWarfarePerkPoints SmallTextBold",
          children: [(0, jO.jsx)(gO.b, {
            name: "crosshairs"
          }), SO]
        }), HO.map(((OO, DO) => {
          let [uO, kO, aO, QO, zO] = OO;
          const EO = SO >= kO,
            PO = 0 === DO ? 0 : HO[DO - 1][1],
            xO = EO ? 1 : DO === IO ? Math.max(0, (SO - PO) / (kO - PO)) : 0;
          return (0, jO.jsxs)("div", {
            className: LO()("CubeWarfarePerk", {
              Active: zO,
              Reached: EO,
              Next: DO === IO
            }),
            children: [(0, jO.jsxs)(tO.b, {
              level: 3,
              surface: "hud",
              className: "CubeWarfarePerkTile",
              children: [!EO && (0, jO.jsx)("div", {
                className: "CubeWarfarePerkFill",
                style: {
                  transform: `scaleY(${xO})`
                }
              }), (0, jO.jsx)(gO.b, {
                name: QO || "lock"
              })]
            }), (0, jO.jsxs)("div", {
              className: "CubeWarfarePerkText SmallTextBold",
              children: [(0, jO.jsx)("span", {
                className: "CubeWarfarePerkName",
                children: aO || TO("cubeWarfareHud:tier", {
                  tier: uO
                })
              }), (0, jO.jsxs)("small", {
                children: [EO && TO(zO ? "cubeWarfareHud:active" : "cubeWarfareHud:noPerk"), !EO && !MO && TO("cubeWarfareHud:toGo", {
                  count: kO - SO
                }), !EO && MO && (0, jO.jsxs)(jO.Fragment, {
                  children: [(0, jO.jsx)(gO.b, {
                    name: "crosshairs"
                  }), " ", kO]
                })]
              })]
            })]
          }, uO)
        }))]
      })
    }
    var SD = MO(66568);
    const HD = ["", "", "cubeWarfareHud:doubleKill", "cubeWarfareHud:tripleKill", "cubeWarfareHud:quadKill", "cubeWarfareHud:rampage"];

    function ID(OO) {
      let {
        store: DO
      } = OO;
      const MO = QD((0, RO.e)(DO, "kill"), 2500),
        TO = (0, xO.n)();
      return MO ? (0, jO.jsx)(kD, {
        victimName: TO(MO.wire[2]),
        headshot: MO.wire[4],
        killsThisLife: MO.wire[5],
        gold: MO.wire[6]
      }, MO.seq) : null
    }

    function uD(OO) {
      let {
        store: DO
      } = OO;
      const MO = QD((0, RO.e)(DO, "tier"), 3500);
      return MO ? (0, jO.jsx)(aD, {
        tier: MO.wire[1],
        perk: MO.wire[2],
        icon: MO.wire[3]
      }, MO.seq) : null
    }

    function kD(OO) {
      let {
        victimName: DO,
        headshot: MO,
        killsThisLife: TO,
        gold: SO
      } = OO;
      const {
        t: HO
      } = (0, EO.E)(), IO = HD[Math.min(TO, HD.length - 1)];
      return (0, jO.jsxs)("div", {
        className: "CubeWarfareKillPop",
        children: [IO && (0, jO.jsx)("div", {
          className: "CubeWarfareMultiKill SmallTextBold",
          children: HO(IO)
        }), (0, jO.jsxs)(tO.b, {
          level: 3,
          surface: "hud",
          className: "CubeWarfareKillLine SmallTextBold",
          children: [(0, jO.jsx)("span", {
            className: "CubeWarfareKillTag",
            children: HO("cubeWarfareHud:eliminated")
          }), (0, jO.jsx)("span", {
            className: "CubeWarfareKillName",
            children: DO
          })]
        }), (0, jO.jsxs)("div", {
          className: "CubeWarfareKillRewards",
          children: [SO > 0 && (0, jO.jsxs)(tO.b, {
            as: "span",
            level: 3,
            surface: "hud",
            className: "CubeWarfareReward Gold SmallTextBold",
            children: [`+${SO}`, (0, jO.jsx)(gO.b, {
              name: "coins",
              className: "CubeWarfareCoin"
            })]
          }), MO && (0, jO.jsxs)(tO.b, {
            as: "span",
            level: 3,
            surface: "hud",
            className: "CubeWarfareReward Headshot SmallTextBold",
            children: [(0, jO.jsx)(gO.b, {
              name: "crosshairs"
            }), HO("shootingOverlays:headshot")]
          })]
        })]
      })
    }

    function aD(OO) {
      let {
        tier: DO,
        perk: MO,
        icon: TO
      } = OO;
      const {
        t: SO
      } = (0, EO.E)();
      return (0, jO.jsxs)(tO.b, {
        level: 3,
        surface: "hud",
        className: "CubeWarfareTierBanner",
        children: [(0, jO.jsx)(tO.b, {
          level: 3,
          className: "CubeWarfareTierIcon",
          children: (0, jO.jsx)(gO.b, {
            name: TO || "crosshairs"
          })
        }), (0, jO.jsxs)("div", {
          children: [(0, jO.jsx)("div", {
            className: "CubeWarfareTierTitle",
            children: SO("cubeWarfareHud:tierReached", {
              tier: DO
            })
          }), (0, jO.jsx)("div", {
            className: "CubeWarfareTierPerk SmallTextBold",
            children: MO ? SO("cubeWarfareHud:perkActive", {
              perk: MO
            }) : SO("cubeWarfareHud:noPerk")
          })]
        })]
      })
    }

    function QD(OO, DO) {
      return (0, SD.b)(OO ? OO.at + DO : 0), OO && performance.now() - OO.at < DO ? OO : null
    }
    var LD = MO(4238);

    function gD() {
      var OO, DO;
      const MO = null === (OO = (0, LD.i)("currencyAmounts")) || void 0 === OO || null === (DO = OO.gold) || void 0 === DO ? void 0 : DO.amount,
        [SO, HO] = (0, TO.useState)(0),
        IO = (0, TO.useRef)(MO);
      return (0, TO.useEffect)((() => {
        void 0 !== MO && void 0 !== IO.current && MO > IO.current && HO((OO => OO + 1)), IO.current = MO
      }), [MO]), void 0 === MO ? null : (0, jO.jsx)(DD.h, {
        placement: "statBars",
        children: (0, jO.jsxs)(tO.b, {
          level: 3,
          surface: "hud",
          className: LO()("CubeWarfareWallet SmallTextBold", {
            Bump: SO > 0
          }),
          children: [(0, jO.jsx)(gO.b, {
            name: "coins",
            className: "CubeWarfareCoin"
          }), MO]
        }, SO)
      })
    }

    function zD(OO) {
      let {
        endsAt: DO
      } = OO;
      return 0 === DO ? null : (0, jO.jsx)(PD, {
        endsAt: DO
      }, DO)
    }

    function ED(OO) {
      let {
        endsAt: DO
      } = OO;
      return (0, SD.b)(DO), DO <= performance.now() ? null : (0, jO.jsx)("div", {
        className: "CubeWarfareProtectionEdge"
      })
    }

    function PD(OO) {
      let {
        endsAt: DO
      } = OO;
      const {
        t: MO
      } = (0, EO.E)(), [SO] = (0, TO.useState)((() => Math.max(0, DO - performance.now())));
      return (0, SD.b)(DO), DO <= performance.now() ? null : (0, jO.jsxs)(tO.b, {
        level: 3,
        surface: "hud",
        className: "CubeWarfareProtection",
        children: [(0, jO.jsx)(gO.b, {
          name: "shield-halved",
          className: "CubeWarfareProtectionIcon"
        }), (0, jO.jsxs)("div", {
          className: "CubeWarfareProtectionText SmallTextBold",
          children: [MO("cubeWarfareHud:spawnProtected"), (0, jO.jsx)("small", {
            children: MO("cubeWarfareHud:spawnProtectedHint")
          })]
        }), (0, jO.jsx)("div", {
          className: "CubeWarfareProtectionDrain",
          style: {
            "--cubeWarfareDrainMs": `${SO}ms`
          }
        })]
      })
    }
    var xD = MO(66562),
      XD = MO(2564);
    const pD = OO => {
      var DO;
      const MO = null === (DO = OO.attributes.customAttributes) || void 0 === DO ? void 0 : DO.shotsLeft;
      return "number" === typeof MO && OO.clipSize ? (0, jO.jsx)(wD, {
        item: OO,
        shotsLeft: MO,
        clipSize: OO.clipSize
      }) : null
    };

    function wD(OO) {
      let {
        item: DO,
        shotsLeft: MO,
        clipSize: SO
      } = OO;
      const {
        t: HO
      } = (0, EO.E)(), IO = function(OO, DO, MO) {
        const [SO, HO] = (0, TO.useState)(null), IO = (0, TO.useRef)(OO), uO = (0, TO.useRef)(0);
        return (0, JO.f)("middleScreenBarInitiate", (OO => {
          let {
            duration: MO
          } = OO;
          MO >= 400 && IO.current < DO && HO({
            key: ++uO.current,
            ms: MO
          })
        })), (0, JO.f)("middleScreenBarRemove", (() => {
          HO(null)
        })), (0, TO.useEffect)((() => {
          const DO = OO > IO.current;
          IO.current = OO, DO && HO(null)
        }), [OO]), (0, TO.useEffect)((() => {
          HO(null)
        }), [MO]), (0, TO.useEffect)((() => {
          if (!SO) return;
          const OO = window.setTimeout((() => {
            HO(null)
          }), SO.ms);
          return () => {
            window.clearTimeout(OO)
          }
        }), [SO]), SO
      }(MO, SO, DO.instance), uO = MO <= Math.ceil(.25 * SO);
      return (0, jO.jsx)(DD.h, {
        placement: "statBars",
        children: (0, jO.jsxs)(tO.b, {
          level: 3,
          surface: "hud",
          className: LO()("CubeWarfareAmmo", {
            Low: uO,
            Reloading: null !== IO
          }),
          children: [null === IO && (0, jO.jsxs)(jO.Fragment, {
            children: [(0, jO.jsx)("span", {
              className: "CubeWarfareAmmoMag SmallTextBold",
              children: MO
            }), (0, jO.jsx)("span", {
              className: "CubeWarfareAmmoClip SmallTextBold",
              children: `/ ${SO}`
            })]
          }), null !== IO && (0, jO.jsxs)("span", {
            className: "CubeWarfareAmmoReloading SmallTextBold",
            children: [HO("cubeWarfareHud:reloading"), (0, jO.jsx)("i", {
              className: "CubeWarfareAmmoReloadBar",
              style: {
                "--cubeWarfareReloadMs": `${IO.ms}ms`
              }
            }, IO.key)]
          }), (0, jO.jsx)("span", {
            className: "CubeWarfareAmmoGun",
            children: (0, jO.jsx)(FO.e, {
              itemName: DO.name,
              amount: 0,
              gunTransform: "none"
            })
          }), uO && null === IO && (0, jO.jsx)(XD.c, {
            noaAction: "ReloadGun",
            className: "CubeWarfareAmmoKey",
            padHidesKey: !0
          })]
        })
      })
    }

    function CD(OO) {
      let {
        store: DO
      } = OO;
      const MO = (0, RO.e)(DO, "hud"),
        SO = (0, RO.e)(DO, "leaderboard"),
        HO = (0, xO.l)();
      ! function(OO) {
        (0, TO.useEffect)((() => {
          const DO = (0, BO.t)({
              headshot: (DO, MO) => {
                var TO;
                const SO = performance.now(),
                  HO = OO.get("killfeed").findLast((OO => {
                    let {
                      at: TO,
                      wire: HO
                    } = OO;
                    return HO[0] === DO && HO[1] === MO && SO - TO < 3e3
                  }));
                return null !== (TO = null === HO || void 0 === HO ? void 0 : HO.wire[3]) && void 0 !== TO && TO
              },
              streakLabel: OO => `\xd7${OO}`
            }),
            MO = (0, BO.r)(pD);
          return () => {
            DO(), MO()
          }
        }), [OO])
      }(DO);
      const IO = MO.wire;
      if (!IO || "match" !== IO[1] || HO) return null;
      const uO = !IO[7];
      return (0, jO.jsxs)("div", {
        className: "CubeWarfareHud",
        children: [(0, jO.jsx)(vO, {
          wire: IO,
          endsAt: MO.endsAt,
          leaderboard: SO
        }), uO && (0, jO.jsxs)(jO.Fragment, {
          children: [(0, jO.jsx)(MD, {
            wire: IO
          }), (0, jO.jsx)(ZD, {
            store: DO,
            protectionEndsAt: MO.spawnProtectionEndsAt
          }), (0, jO.jsx)(gD, {}), (0, jO.jsx)(ED, {
            endsAt: MO.spawnProtectionEndsAt
          })]
        })]
      })
    }

    function ZD(OO) {
      let {
        store: DO,
        protectionEndsAt: MO
      } = OO;
      const {
        isTouchScreen: TO
      } = (0, cO.n)(["isTouchScreen"]), SO = (0, JO.g)("aimingOverlay", "none"), HO = (0, jO.jsx)(zD, {
        endsAt: MO
      }), IO = (0, jO.jsx)(uD, {
        store: DO
      }), uO = (0, jO.jsx)(ID, {
        store: DO
      });
      if (!TO) return (0, jO.jsxs)(xD.e, {
        place: "OverHotbar",
        children: [HO, IO, uO]
      });
      const kO = "sniper" === SO;
      return (0, jO.jsxs)(jO.Fragment, {
        children: [(0, jO.jsxs)(xD.e, {
          place: "AboveCrosshair",
          hidden: kO,
          children: [HO, uO]
        }), (0, jO.jsx)(xD.e, {
          place: "BelowCrosshair",
          hidden: kO,
          children: IO
        })]
      })
    }
    var KD = MO(66572),
      UD = MO(383),
      sD = MO(1357),
      AD = MO(1940),
      RD = MO(66580),
      jD = MO(66570);

    function eD(OO) {
      var DO;
      let {
        store: MO,
        variation: TO,
        state: SO
      } = OO;
      const {
        t: HO
      } = (0, EO.E)(), IO = (0, RO.e)(MO, "death"), uO = (0, RO.e)(MO, "leaderboard"), kO = (0, xO.n)(), aO = (0, jD.f)(IO, SO.alive), [, QO, LO, zO, PO, XO, CO, ZO, KO] = null !== aO && void 0 !== aO ? aO : [], UO = "player" === QO && "" !== LO, sO = null === (DO = uO.find((OO => OO[0] === LO))) || void 0 === DO ? void 0 : DO[2];
      return (0, jO.jsxs)("div", {
        className: "ShootingDeathCard MatchDeathCard",
        style: {
          "--team": UO && sO ? wO(sO, TO) : void 0
        },
        children: [(0, jO.jsx)(RD.c, {
          killerId: UO && null !== LO && void 0 !== LO ? LO : null,
          eyebrow: UO && HO(`${pO}killedBy`),
          title: UO ? kO(null !== zO && void 0 !== zO ? zO : "") : HO(yD(QO)),
          detail: PO && (0, jO.jsxs)(jO.Fragment, {
            children: [(0, jO.jsx)("span", {
              className: "ShootingDeathGun",
              children: (0, jO.jsx)(FO.e, {
                itemName: PO,
                amount: 0,
                gunTransform: "none"
              })
            }), (0, jO.jsx)("span", {
              children: PO
            }), XO && (0, jO.jsxs)("span", {
              className: "ShootingDeathHeadshot",
              children: [(0, jO.jsx)(gO.b, {
                name: "crosshairs"
              }), " ", HO(`${pO}headshot`)]
            })]
          }),
          state: SO
        }), aO && (0, jO.jsxs)("div", {
          className: "ShootingDeathLife",
          children: [(0, jO.jsx)(xO.h, {
            surface: "card",
            value: String(CO),
            label: HO(`${pO}killsThisLife`)
          }), (0, jO.jsx)(xO.h, {
            surface: "card",
            icon: (0, jO.jsx)(gO.b, {
              name: "crosshairs"
            }),
            value: String(ZO),
            label: HO(`${pO}streakPoints`)
          }), (0, jO.jsx)(xO.h, {
            surface: "card",
            icon: (0, jO.jsx)(gO.b, {
              name: "coins"
            }),
            value: `+${KO}`,
            label: HO(`${pO}goldEarned`),
            gold: !0
          })]
        }), (0, jO.jsxs)("div", {
          className: "ShootingDeathActions",
          children: [(0, jO.jsx)(AD.f, {
            className: "ShootingDeathLoadout",
            onClick: () => {
              sD.i.openPage(UD.s.SHOP)
            },
            touchPressOn: "pointerup",
            children: (0, jO.jsxs)("span", {
              className: "ShootingDeathLoadoutText",
              children: [HO(`${pO}changeLoadout`), (0, jO.jsx)(XD.c, {
                noaAction: "OpenShop",
                padHidesKey: !0
              })]
            })
          }), (0, jO.jsx)("div", {
            className: "ShootingDeathStatus FullyFancyText",
            children: SO.status
          })]
        })]
      })
    }

    function yD(OO) {
      switch (OO) {
        case "self":
          return `${pO}diedSelf`;
        case "void":
          return `${pO}diedVoid`;
        default:
          return "respawnPage:youDied"
      }
    }
    var iD = MO(2654);
    const YD = [1, 0, 2],
      WD = [`${pO}place1`, `${pO}place2`, `${pO}place3`],
      fD = [`${pO}place1Short`, `${pO}place2Short`, `${pO}place3Short`],
      ND = {
        streak: `${pO}reasonTimeUp_streak`,
        diamonds: `${pO}reasonTimeUp_diamonds`,
        kills: `${pO}reasonTimeUp_kills`
      },
      lD = {
        streak: null,
        diamonds: `${pO}reasonTarget_diamonds`,
        kills: `${pO}reasonTarget_kills`
      };

    function dD(OO) {
      let {
        store: DO
      } = OO;
      const MO = (0, RO.e)(DO, "roundEnd"),
        TO = (0, RO.e)(DO, "hud").wire,
        SO = (0, iD.i)("localPlayerAlive"),
        HO = (0, zO.i)(MO.lobbyAt),
        IO = (0, xO.l)();
      return "roundEnd" !== MO.wire[0] || !TO || !SO || HO <= 0 || IO ? null : (0, jO.jsx)(qD, {
        wire: MO.wire,
        hud: TO,
        lobbyAt: MO.lobbyAt,
        secondsLeft: HO
      }, MO.lobbyAt)
    }
    const qD = (0, TO.memo)((function(OO) {
      let {
        wire: DO,
        hud: MO,
        lobbyAt: SO,
        secondsLeft: HO
      } = OO;
      const {
        t: IO
      } = (0, EO.E)(), [uO] = (0, TO.useState)((() => Math.max(0, SO - performance.now()))), kO = (0, xO.n)(), [, aO, QO, zO, , PO, XO, wO, KO, UO, , sO, RO, eO, yO, iO, YO, WO] = DO, [, , fO, NO, , lO, dO, qO] = MO, hO = "tdm" === fO, rO = OO => OO === dO ? IO(`${pO}teamYours`, {
        team: IO(ZO[OO])
      }) : IO(ZO[OO]);
      return (0, jO.jsxs)("div", {
        className: LO()("ShootingResults", "win" === aO ? "Won" : "Lost"),
        style: {
          "--lobbyMs": `${WO}ms`,
          "--lobbyElapsedMs": `${Math.max(0,WO-uO)}ms`
        },
        children: [(0, jO.jsx)(xO.g, {
          children: hD(IO, DO, hO, qO, kO)
        }), (0, jO.jsxs)("div", {
          className: "ShootingResultsScore FullyFancyText",
          children: [hO && (0, jO.jsxs)(jO.Fragment, {
            children: [(0, jO.jsx)("span", {
              className: "ShootingResultsTeam",
              children: rO("Red")
            }), (0, jO.jsx)("b", {
              style: CO("Red", "tdm"),
              children: wO
            }), (0, jO.jsx)("span", {
              className: "ShootingResultsDash",
              children: "\u2013"
            }), (0, jO.jsx)("b", {
              style: CO("Blue", "tdm"),
              children: KO
            }), (0, jO.jsx)("span", {
              className: "ShootingResultsTeam",
              children: rO("Blue")
            })]
          }), !hO && ("win" === aO || "" !== PO) && (0, jO.jsxs)(jO.Fragment, {
            children: [(0, jO.jsx)("span", {
              className: "ShootingResultsTeam",
              children: "win" === aO ? IO(`${pO}youWonWith`) : IO(`${pO}playerWonWith`, {
                name: kO(PO)
              })
            }), (0, jO.jsx)("b", {
              style: CO(zO, "ffa"),
              children: UO
            })]
          })]
        }), (0, jO.jsx)("div", {
          className: "ShootingResultsWhy SmallTextBold",
          children: rD(IO, XO, hO, AO(NO), lO)
        }), sO.length > 0 && (0, jO.jsx)("div", {
          className: "ShootingResultsPodium",
          children: YD.filter((OO => OO < sO.length)).map((OO => (0, jO.jsx)(cD, {
            entry: sO[OO],
            place: OO,
            mvp: sO[OO][0] === RO,
            tdm: hO
          }, OO)))
        }), !qO && (0, jO.jsxs)("div", {
          className: "ShootingResultsYou",
          children: [(0, jO.jsx)(xO.h, {
            surface: "hud",
            value: String(eO),
            label: IO(`${pO}kills`)
          }), (0, jO.jsx)(xO.h, {
            surface: "hud",
            value: String(yO),
            label: IO(`${pO}deaths`)
          }), (0, jO.jsx)(xO.h, {
            surface: "hud",
            icon: (0, jO.jsx)(gO.b, {
              name: "crosshairs"
            }),
            value: String(iO),
            label: IO(`${pO}bestStreak`)
          }), (0, jO.jsx)(xO.h, {
            surface: "hud",
            icon: (0, jO.jsx)(gO.b, {
              name: "coins"
            }),
            value: `+${YO}`,
            label: IO(`${pO}goldEarned`),
            gold: !0
          })]
        }), (0, jO.jsxs)("div", {
          className: "ShootingResultsNext SmallTextBold",
          children: [(0, jO.jsx)("span", {
            children: IO(`${pO}backToLobby`, {
              seconds: String(HO)
            })
          }), (0, jO.jsx)("span", {
            className: "ShootingResultsBar",
            children: (0, jO.jsx)("i", {})
          })]
        })]
      })
    }));

    function hD(OO, DO, MO, TO, SO) {
      const [, HO, IO, uO, , kO] = DO;
      return TO && MO ? OO(`${pO}teamWins`, {
        team: UO(uO) ? OO(ZO[uO]) : uO
      }) : TO ? "" === kO ? OO(`${pO}matchOver`) : OO(`${pO}playerWins`, {
        name: SO(kO)
      }) : "win" === HO ? OO(`${pO}victory`) : MO || 0 === IO ? OO(`${pO}defeat`) : IO <= WD.length ? OO(WD[IO - 1]) : OO(`${pO}placeNth`, {
        place: String(IO)
      })
    }

    function rD(OO, DO, MO, TO, SO) {
      switch (DO) {
        case "timeUp":
          return OO(ND[TO]);
        case "target": {
          const DO = lD[TO];
          return DO && SO > 0 ? OO(DO, {
            target: String(SO)
          }) : OO(`${pO}reasonTarget`)
        }
        case "lastTeam":
          return OO(MO ? `${pO}reasonLastTeam` : `${pO}reasonLastPlayer`)
      }
    }

    function cD(OO) {
      let {
        entry: DO,
        place: MO,
        mvp: TO,
        tdm: SO
      } = OO;
      const {
        t: HO
      } = (0, EO.E)(), IO = (0, xO.n)(), [uO, kO, aO, QO, zO] = DO, PO = (0, xO.i)();
      return (0, jO.jsxs)(tO.b, {
        level: 3,
        surface: "page",
        className: LO()("ShootingPodiumCard", `Place${MO+1}`, {
          Mvp: TO,
          Mine: uO === PO,
          Team: SO
        }),
        style: SO ? CO(aO, "tdm") : void 0,
        children: [TO && (0, jO.jsx)("span", {
          className: "ShootingPodiumCrown",
          children: (0, jO.jsx)(gO.b, {
            name: "crown"
          })
        }), (0, jO.jsx)("div", {
          className: "ShootingPodiumHead",
          children: (0, jO.jsx)(xO.e, {
            playerId: uO
          })
        }), (0, jO.jsxs)("div", {
          className: "ShootingPodiumPlace SmallTextBold",
          children: [HO(fD[MO]), TO && ` \xb7 ${HO(`${pO}mvp`)}`]
        }), (0, jO.jsx)("div", {
          className: "ShootingPodiumName SmallTextBold",
          children: IO(kO)
        }), (0, jO.jsx)("div", {
          className: "ShootingPodiumStats SmallTextBold",
          children: HO(`${pO}podiumStats`, {
            kills: String(QO),
            score: String(zO)
          })
        })]
      })
    }

    function JD(OO) {
      var DO, MO;
      let {
        store: SO,
        variation: HO
      } = OO;
      const uO = "lobby" !== (null !== (DO = null === (MO = (0, RO.e)(SO, "hud").wire) || void 0 === MO ? void 0 : MO[1]) && void 0 !== DO ? DO : "lobby");
      return (0, KD.e)(uO), (0, TO.useEffect)((() => (0, IO.N)((OO => (0, jO.jsx)(eD, {
        store: SO,
        variation: HO,
        state: OO
      })))), [SO, HO]), (0, jO.jsx)(dD, {
        store: SO
      })
    }

    function BD(OO) {
      return (0, jO.jsxs)(jO.Fragment, {
        children: [(0, jO.jsx)(CD, {
          ...OO
        }), (0, jO.jsx)(JD, {
          ...OO
        }), (0, jO.jsx)(hO, {
          ...OO
        })]
      })
    }
    const mD = "CubeWarfareUi",
      FD = "CubeWarfareFfa",
      tD = function(OO, DO, MO, HO) {
        let {
          localPlayerId: QO
        } = HO;
        const LO = new NO,
          gO = "tdm" === MO ? "tdm" : "ffa";
        let zO = null,
          EO = null,
          PO = null;
        return {
          onCreate: OO => {
            document.body.classList.add(mD), document.body.classList.toggle(FD, "ffa" === gO), EO = new kO.b(OO, QO), PO = (0, aO.c)(OO), zO = (0, IO.P)((0, TO.createElement)(TO.Fragment, null, (0, TO.createElement)(uO.e, {
              controller: EO
            }), (0, TO.createElement)(BD, {
              store: LO,
              votes: PO,
              variation: gO
            })), {
              content: (0, TO.createElement)(iO, {
                store: LO,
                variation: gO
              })
            })
          },
          onClose: () => {
            var OO, DO, MO;
            document.body.classList.remove(mD, FD), null === (OO = zO) || void 0 === OO || OO(), zO = null, null === (DO = EO) || void 0 === DO || DO.dispose(), EO = null, null === (MO = PO) || void 0 === MO || MO.dispose(), PO = null
          },
          onAfterRender: (OO, DO) => {
            var MO;
            null === (MO = EO) || void 0 === MO || MO.frame(DO.cameraHeading)
          },
          onReceivedMessageFromServer: (OO, DO) => {
            if (LO.iL(OO, DO), OO === SO) {
              var MO;
              const OO = LO.get("lobby").wire;
              null === (MO = PO) || void 0 === MO || MO.onCards("lobby" === OO[0] ? OO[9] : [])
            }
          }
        }
      }
  },
  66819: (OO, DO, MO) => {
    MO.d(DO, {
      e: () => HO
    });
    var TO = MO(63),
      SO = MO(1386);
    const HO = (0, TO.memo)((function(OO) {
      let {
        controller: DO
      } = OO;
      return (0, SO.jsxs)("div", {
        className: "DamageFeedback",
        ref: DO.bindElement,
        children: [(0, SO.jsx)("div", {
          className: "DamageFeedbackLow",
          children: (0, SO.jsx)("div", {
            className: "DamageFeedbackShade"
          })
        }), (0, SO.jsx)("div", {
          className: "DamageFeedbackArcs"
        })]
      })
    }))
  },
  66817: (OO, DO, MO) => {
    MO.d(DO, {
      b: () => aO
    });
    var TO = MO(4245),
      SO = MO(18);
    const HO = "DamageFeedbackArcsShown",
      IO = "DamageFeedbackLowShown",
      uO = .45,
      kO = .2;
    class aO {
      constructor(OO, DO) {
        let {
          arcs: MO = !0,
          edgeGlow: TO = !0,
          lowHealthShade: HO = !0,
          enabled: IO = !0
        } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        this.api = OO, this.localPlayerId = DO, this.root = null, this.lowLayer = null, this.arcLayer = null, this.arcs = [], this.flashes = [], this.lastHealthPool = null, this.lastDrop = {
          frac: 0,
          at: -1 / 0
        }, this.maxHealth = null, this.vM = 1, this.dead = !1, this.enabled = void 0, this.parts = void 0, this.cameraHeading = 0, this.token = void 0, this.readHealth = NaN, this.readShield = NaN, this.readMaxHealth = NaN, this.readWatching = void 0, this.bindElement = OO => {
          var DO, MO;
          this.clearHits(), this.root = OO, this.lowLayer = null !== (DO = null === OO || void 0 === OO ? void 0 : OO.querySelector(".DamageFeedbackLow")) && void 0 !== DO ? DO : null, this.arcLayer = null !== (MO = null === OO || void 0 === OO ? void 0 : OO.querySelector(".DamageFeedbackArcs")) && void 0 !== MO ? MO : null, this.showRoot(), this.drawLow()
        }, this.parts = {
          arcs: MO,
          edgeGlow: TO,
          lowHealthShade: HO
        }, this.enabled = IO, this.token = SO.k.subscribe("damagedByOtherPlayer", (OO => {
          let {
            direction: DO,
            tM: MO
          } = OO;
          this.onHurt(DO, MO)
        })), this.syncHealth(), this.showBodyClasses()
      }
      eZ(OO) {
        OO !== this.enabled && (this.enabled = OO, this.showBodyClasses(), OO || this.clearHits(), this.showRoot())
      }
      frame(OO) {
        this.syncHealth(), this.cameraHeading = OO;
        for (const DO of this.arcs) this.drawArcAngle(DO)
      }
      dispose() {
        SO.k.unsubscribe(this.token), this.clearHits(), document.body.classList.remove(HO, IO)
      }
      showBodyClasses() {
        document.body.classList.toggle(HO, this.enabled && this.parts.arcs), document.body.classList.toggle(IO, this.enabled && this.parts.lowHealthShade)
      }
      showRoot() {
        this.root && (this.root.style.display = this.enabled ? "" : "none")
      }
      syncHealth() {
        var OO;
        const DO = this.api.getClientOption(this.localPlayerId, "_spectatorHud"),
          MO = null !== (OO = null === DO || void 0 === DO ? void 0 : DO.watchingId) && void 0 !== OO ? OO : null;
        MO !== this.readWatching && (void 0 !== this.readWatching && (this.readHealth = NaN, this.lastHealthPool = null, this.lastDrop = {
          frac: 0,
          at: -1 / 0
        }, this.clearHits()), this.readWatching = MO);
        const SO = (0, TO.c)(DO, "_health", this.api.getClientOption(this.localPlayerId, "_health")),
          HO = (0, TO.c)(DO, "_shield", this.api.getClientOption(this.localPlayerId, "_shield")),
          IO = (0, TO.c)(DO, "_totalMaxHealth", this.api.getClientOption(this.localPlayerId, "_totalMaxHealth"));
        if (Object.is(SO, this.readHealth) && Object.is(HO, this.readShield) && Object.is(IO, this.readMaxHealth)) return;
        if (this.readHealth = SO, this.readShield = HO, this.readMaxHealth = IO, null === SO || void 0 === SO || !IO) return this.lastHealthPool = null, this.maxHealth = null, this.vM = 1, this.dead = !1, void this.drawLow();
        const uO = SO + (null !== HO && void 0 !== HO ? HO : 0);
        if (null !== this.lastHealthPool && uO < this.lastHealthPool) {
          const OO = performance.now(),
            DO = (this.lastHealthPool - uO) / IO;
          this.lastDrop = OO - this.lastDrop.at < 300 ? {
            frac: this.lastDrop.frac + DO,
            at: this.lastDrop.at
          } : {
            frac: DO,
            at: OO
          }
        }
        this.dead = SO <= 0, this.dead && this.clearHits(), this.lastHealthPool = uO, this.maxHealth = IO, this.vM = SO > 0 ? SO / IO : 1, this.drawLow()
      }
      onHurt(OO, DO) {
        if (this.syncHealth(), this.dead || !this.enabled) return;
        const MO = Math.min(1, this.takeDamageFrac(DO) / .3);
        null !== OO && this.parts.arcs && this.showArc(OO, MO), this.parts.edgeGlow && this.flashEdge(null === OO ? null : OO - this.cameraHeading, .4 + .6 * MO)
      }
      takeDamageFrac(OO) {
        if (void 0 !== OO && this.maxHealth) return OO / this.maxHealth;
        if (performance.now() - this.lastDrop.at >= 300) return .12;
        const {
          frac: DO
        } = this.lastDrop;
        return this.lastDrop = {
          frac: 0,
          at: -1 / 0
        }, DO
      }
      drawLow() {
        if (!this.lowLayer || !this.parts.lowHealthShade) return;
        const OO = LO((uO - this.vM) / .25),
          DO = LO((kO - this.vM) / .15000000000000002),
          MO = this.vM < uO;
        this.lowLayer.classList.toggle("Active", MO), this.lowLayer.classList.toggle("Critical", this.vM < kO), this.lowLayer.style.opacity = String(MO ? .55 + .3 * OO + .15 * DO : 0)
      }
      showArc(OO, DO) {
        var MO, TO;
        if (!this.arcLayer) return;
        let SO = this.arcs.find((DO => QO(DO.direction, OO) < .6));
        if (!SO) {
          const DO = document.createElement("div");
          DO.className = "DamageFeedbackArc", DO.appendChild(document.createElement("div")).className = "DamageFeedbackArcBand", this.arcLayer.appendChild(DO), SO = {
            element: DO,
            direction: OO,
            drawnAngle: null,
            fade: null,
            pop: null
          }, this.arcs.push(SO)
        }
        SO.direction = OO, this.drawArcAngle(SO);
        const HO = SO.fade ? Number(getComputedStyle(SO.element).opacity) : 0;
        null === (MO = SO.fade) || void 0 === MO || MO.cancel(), null === (TO = SO.pop) || void 0 === TO || TO.cancel(), SO.element.style.opacity = "1";
        const IO = SO.element.animate([{
          opacity: HO
        }, {
          opacity: 1
        }], 144);
        SO.fade = IO, SO.pop = SO.element.animate([{
          scale: 1.1 + (1.16 - 1.1) * DO
        }, {
          scale: 1
        }], {
          duration: 160,
          easing: "cubic-bezier(0.2, 0.7, 0.3, 1)"
        });
        const uO = SO;
        IO.onfinish = () => {
          if (uO.fade !== IO) return;
          const OO = uO.element.animate([{
            opacity: 1
          }, {
            opacity: 0
          }], {
            delay: 936,
            duration: 864,
            easing: "cubic-bezier(0.4, 0, 0.7, 1)",
            fill: "forwards"
          });
          OO.startTime = IO.startTime, uO.fade = OO, OO.onfinish = () => {
            uO.fade === OO && (uO.element.remove(), gO(this.arcs, uO))
          }
        }
      }
      drawArcAngle(OO) {
        const DO = OO.direction - this.cameraHeading;
        (null === OO.drawnAngle || Math.abs(DO - OO.drawnAngle) > .005) && (OO.drawnAngle = DO, OO.element.style.rotate = `${DO}rad`)
      }
      flashEdge(OO, DO) {
        var MO, TO, SO;
        if (!this.root) return;
        let HO = this.flashes.find((DO => null === DO.angle || null === OO ? DO.angle === OO : QO(DO.angle, OO) < .5));
        if (!HO) {
          const DO = document.createElement("div");
          DO.className = "DamageFeedbackFlash";
          const MO = DO.appendChild(document.createElement("div"));
          MO.className = "DamageFeedbackFlashGlow", this.root.insertBefore(DO, this.arcLayer), HO = {
            element: DO,
            glow: MO,
            angle: OO,
            level: 0,
            animation: null
          }, this.flashes.push(HO)
        }
        const IO = null === (MO = HO.animation) || void 0 === MO || null === (TO = MO.effect) || void 0 === TO ? void 0 : TO.getComputedTiming().progress,
          uO = null === IO || void 0 === IO ? 0 : HO.level * (1 - IO);
        HO.level = Math.min(1, Math.max(DO, uO + .6 * DO)), HO.angle = OO;
        const {
          x: kO,
          y: aO,
          rx: LO,
          ry: zO
        } = function(OO, DO) {
          const MO = window.innerWidth,
            TO = window.innerHeight;
          if (null === OO) return {
            x: MO / 2,
            y: TO / 2,
            rx: 0,
            ry: 0
          };
          const SO = Math.sin(OO),
            HO = -Math.cos(OO),
            IO = MO / 2 / Math.max(1e-6, Math.abs(SO)),
            uO = TO / 2 / Math.max(1e-6, Math.abs(HO)),
            kO = Math.min(IO, uO),
            aO = Math.round(MO / 2 + SO * kO),
            QO = Math.round(TO / 2 + HO * kO),
            LO = TO / 100 * (.85 + .25 * DO),
            gO = IO <= uO,
            zO = Math.round((gO ? 30 : 74) * LO),
            EO = Math.round((gO ? 58 : 26) * LO);
          return {
            x: aO,
            y: QO,
            rx: zO,
            ry: EO
          }
        }(OO, HO.level), {
          style: EO
        } = HO.glow;
        HO.glow.classList.toggle("Everywhere", null === OO), EO.setProperty("--glowX", `${kO}px`), EO.setProperty("--glowY", `${aO}px`), EO.setProperty("--glowRx", `${LO}px`), EO.setProperty("--glowRy", `${zO}px`), HO.element.style.transformOrigin = `${kO}px ${aO}px`, null === (SO = HO.animation) || void 0 === SO || SO.cancel();
        const PO = HO.element.animate([{
          opacity: 0,
          scale: .82,
          easing: "cubic-bezier(0.2, 0.8, 0.3, 1)"
        }, {
          opacity: HO.level,
          scale: 1,
          offset: .12,
          easing: "linear"
        }, {
          opacity: .8 * HO.level,
          offset: .38,
          easing: "cubic-bezier(0.4, 0, 0.7, 1)"
        }, {
          opacity: 0,
          scale: .92
        }], {
          duration: 520 + 180 * HO.level
        });
        HO.animation = PO;
        const xO = HO;
        PO.onfinish = () => {
          xO.animation === PO && (xO.element.remove(), gO(this.flashes, xO))
        }
      }
      clearHits() {
        for (const TO of this.arcs) {
          var OO, DO;
          null === (OO = TO.fade) || void 0 === OO || OO.cancel(), TO.fade = null, null === (DO = TO.pop) || void 0 === DO || DO.cancel(), TO.element.remove()
        }
        this.arcs.length = 0;
        for (const TO of this.flashes) {
          var MO;
          null === (MO = TO.animation) || void 0 === MO || MO.cancel(), TO.element.remove()
        }
        this.flashes.length = 0
      }
    }

    function QO(OO, DO) {
      return Math.abs(Math.atan2(Math.sin(OO - DO), Math.cos(OO - DO)))
    }

    function LO(OO) {
      return Math.max(0, Math.min(1, OO))
    }

    function gO(OO, DO) {
      const MO = OO.indexOf(DO); - 1 !== MO && OO.splice(MO, 1)
    }
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);