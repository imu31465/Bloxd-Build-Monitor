export const id = 32;
export const ids = [32];
export const modules = {
  7660: (DD, JD, FD) => {
    FD.d(JD, {
      b: () => tD
    });
    var kD = FD(1319),
      sD = FD.n(kD),
      UD = FD(1788),
      xD = FD(1875),
      dD = FD(4987),
      uD = FD(791),
      pD = FD(4928),
      zD = FD(6306),
      jD = FD(1349);

    function tD(DD) {
      let {
        game: JD
      } = DD;
      const FD = (0, uD.is99NightsCrazyGamesBundle)() ? "large" : "small",
        kD = (0, pD.f)(JD, FD),
        tD = (0, dD.e)(kD),
        eD = void 0 !== tD.blurhash;
      return (0, jD.jsxs)("div", {
        className: "SchematicImageContainer",
        children: [tD.isLoading && !eD && (0, jD.jsx)(xD.c, {
          loaderType: "Secondary"
        }), !tD.failed && (null !== tD.src || eD) && (0, jD.jsx)("div", {
          className: sD()("SchematicImage", zD.i, {
            SchematicImageFadeIn: tD.fadeIn && !eD
          }),
          style: (0, zD.h)(tD),
          children: (0, jD.jsx)(zD.e, {
            image: tD
          })
        }), tD.failed && (0, jD.jsx)("div", {
          className: "SchematicImageError",
          children: (0, jD.jsx)(UD.e, {
            name: "face-dizzy"
          })
        })]
      })
    }
  },
  66935: (DD, JD, FD) => {
    FD.r(JD), FD.d(JD, {
      default: () => lJ
    });
    var kD = FD(66);
    const sD = "shootingLobby",
      UD = {
        Red: "#ee6f6f",
        Blue: "#5899f1"
      };
    var xD = FD(4181),
      dD = FD(66672),
      uD = FD(66664),
      pD = FD(66323),
      zD = FD(1319),
      jD = FD.n(zD),
      tD = FD(1788),
      eD = FD(42142),
      yD = FD(1447),
      hD = FD(66332),
      rD = FD(66335),
      GD = FD(424);
    const BD = "shootingOverlays:";

    function LD(DD, JD) {
      var FD;
      return "tdm" === JD && qD(DD) ? UD[DD] : null !== (FD = (0, GD.yb)(DD)) && void 0 !== FD ? FD : "#ffffff"
    }

    function SD(DD, JD) {
      return {
        "--team": LD(DD, JD)
      }
    }
    const fD = {
        Red: `${BD}teamRed`,
        Blue: `${BD}teamBlue`
      },
      nD = {
        diamonds: `${BD}mutation_diamonds`,
        explosives: `${BD}mutation_explosives`,
        gungame: `${BD}mutation_gungame`
      };

    function qD(DD) {
      return Object.hasOwn(UD, DD)
    }
    const ID = {
      normal: "streak",
      explosives: "streak",
      diamonds: "diamonds",
      gungame: "kills"
    };

    function cD(DD) {
      return ID[DD]
    }
    var CD = FD(66337),
      ZD = FD(1349);
    const VD = ["Red", "Blue"],
      bD = {
        streak: `${BD}scoreIs_streak`,
        diamonds: `${BD}scoreIs_diamonds`,
        kills: `${BD}scoreIs_kills`
      };

    function TD(DD) {
      var JD;
      let {
        store: FD,
        variation: kD
      } = DD;
      const {
        t: sD
      } = (0, yD.I)(), UD = (0, CD.f)(FD, "leaderboard"), xD = (0, CD.f)(FD, "hud"), [, dD = "lobby", , uD = "normal", , , pD = "", , , zD = null] = null !== (JD = xD.wire) && void 0 !== JD ? JD : [], GD = (0, eD.f)("match" === dD ? xD.endsAt : 0), LD = (0, rD.i)(), SD = "tdm" === kD, qD = "normal" === uD ? null : nD[uD], ID = "Blue" === pD ? [...VD].reverse() : VD, TD = DD => "tdm" !== (null === zD || void 0 === zD ? void 0 : zD[0]) ? 0 : "Red" === DD ? zD[1] : zD[2];
      return (0, ZD.jsxs)(hD.j, {
        titleId: "shootingBoardTitle",
        title: sD(SD ? `${BD}teamDeathmatch` : `${BD}freeForAll`),
        className: jD()({
          ShootingBoardFfa: !SD
        }),
        meta: (0, ZD.jsxs)(ZD.Fragment, {
          children: [qD && (0, ZD.jsx)("span", {
            children: sD(qD)
          }), "match" === dD && (0, ZD.jsxs)("span", {
            children: [(0, ZD.jsx)(tD.e, {
              name: "stopwatch"
            }), " ", (0, eD.b)(GD)]
          })]
        }),
        footer: (0, ZD.jsxs)(ZD.Fragment, {
          children: [(0, ZD.jsx)("span", {
            children: sD(bD[cD(uD)])
          }), (0, ZD.jsx)("span", {
            children: sD(`${BD}kdLegend`)
          })]
        }),
        children: [SD && ID.map((DD => (0, ZD.jsx)(iD, {
          title: sD(fD[DD]),
          team: {
            id: DD,
            score: TD(DD),
            mine: DD === pD
          },
          rows: UD.filter((JD => JD[2] === DD)),
          localId: LD
        }, DD))), !SD && (0, ZD.jsx)(iD, {
          title: sD(`${BD}players`),
          team: null,
          rows: UD,
          localId: LD
        })]
      })
    }

    function iD(DD) {
      let {
        title: JD,
        team: FD,
        rows: kD,
        localId: sD
      } = DD;
      const {
        t: UD
      } = (0, yD.I)(), xD = (0, rD.n)(), dD = [{
        key: "name",
        header: (0, ZD.jsxs)("span", {
          className: "MatchBoardTeam",
          children: [(0, ZD.jsxs)("span", {
            children: [JD, (null === FD || void 0 === FD ? void 0 : FD.mine) && (0, ZD.jsxs)("span", {
              className: "MatchBoardYou",
              children: [" \xb7 ", UD(`${BD}you`)]
            })]
          }), FD && (0, ZD.jsx)("b", {
            children: FD.score
          })]
        })
      }, {
        key: "kills",
        header: (0, ZD.jsx)("abbr", {
          title: UD(`${BD}kills`),
          children: UD(`${BD}killsShort`)
        })
      }, {
        key: "deaths",
        header: (0, ZD.jsx)("abbr", {
          title: UD(`${BD}deaths`),
          children: UD(`${BD}deathsShort`)
        })
      }, {
        key: "score",
        header: UD(`${BD}score`)
      }];
      return (0, ZD.jsx)(hD.f, {
        columns: dD,
        teamStyle: FD ? SD(FD.id, "tdm") : void 0,
        rows: kD,
        getRowKey: DD => DD[0],
        renderRow: (DD, JD) => {
          const [kD, UD, dD, uD, pD, zD, tD] = DD, eD = JD + 1;
          return (0, ZD.jsx)(hD.e, {
            playerId: kD,
            name: xD(UD),
            mine: kD === sD,
            dead: !tD,
            style: FD ? void 0 : SD(dD, "ffa"),
            lead: !FD && (0, ZD.jsx)("span", {
              className: jD()("ShootingBoardPlace", `Place${eD}`),
              children: eD
            }),
            values: [uD, pD, zD]
          })
        }
      })
    }
    var mD = FD(66339);

    function KD(DD) {
      return `shooting:${DD}`
    }
    class ED extends CD.e {
      constructor() {
        super(KD, {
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
      mj(DD, JD) {
        switch (DD) {
          case "shootingHud":
            return this.receiveHud(JD), !0;
          case sD: {
            const DD = JD;
            return this.set("lobby", {
              wire: DD,
              startsAt: "lobby" === DD[0] ? (0, mD.c)(DD[2], this.get("lobby").startsAt) : 0
            }), !0
          }
          case "shootingRoundEnd": {
            const DD = JD;
            return this.set("roundEnd", {
              wire: DD,
              lobbyAt: "roundEnd" === DD[0] ? performance.now() + DD[17] : 0
            }), !0
          }
          case "shootingLeaderboard":
            return this.set("leaderboard", JD), !0;
          case "shootingKillfeed":
            return this.set("killfeed", [...this.get("killfeed").slice(-11), this.entry(JD)]), !0;
          case "shootingEvent":
            return this.receiveEvent(JD), !0;
          default:
            return !1
        }
      }
      receiveHud(DD) {
        var JD;
        const FD = this.get("hud"),
          kD = (null === (JD = FD.wire) || void 0 === JD ? void 0 : JD[1]) === DD[1];
        FD.wire && !kD && (this.set("kill", null), this.set("tier", null), this.set("death", null)), this.set("hud", {
          wire: DD,
          endsAt: (0, mD.c)(DD[4], kD ? FD.endsAt : 0),
          spawnProtectionEndsAt: 0 === DD[13] ? 0 : (0, mD.c)(DD[13], FD.spawnProtectionEndsAt)
        })
      }
      receiveEvent(DD) {
        switch (DD[0]) {
          case "kill":
            this.set("kill", this.entry(DD));
            break;
          case "tier":
            this.set("tier", this.entry(DD));
            break;
          case "death":
            this.set("death", this.entry(DD))
        }
      }
    }
    var YD = FD(66346),
      MD = FD(66351),
      ND = FD(66367);

    function aD(DD) {
      var JD;
      let {
        store: FD,
        votes: kD,
        variation: sD
      } = DD;
      const {
        t: UD
      } = (0, yD.I)(), xD = (0, CD.f)(FD, "lobby");
      if ("lobby" !== xD.wire[0]) return null;
      const dD = xD.wire;
      return (0, ZD.jsx)(YD.b, {
        status: (0, ZD.jsx)(RD, {
          wire: dD,
          startsAt: xD.startsAt,
          variation: sD
        }),
        cards: dD[9].length > 0 && (0, ZD.jsx)(ND.e, {
          maps: dD[9],
          myVoteWeight: null !== (JD = dD[10]) && void 0 !== JD ? JD : 1,
          mapAdd: dD[11],
          votes: kD,
          imageDir: "shooting",
          mutationLabel: DD => "normal" === DD ? null : UD(nD[DD])
        })
      })
    }
    const RD = (0, kD.memo)((function(DD) {
      let {
        wire: JD,
        startsAt: FD,
        variation: kD
      } = DD;
      const {
        t: sD
      } = (0, yD.I)(), [, UD, , xD, dD, uD, pD, zD, jD] = JD;
      return (0, ZD.jsxs)(MD.h, {
        waiting: "waiting" === UD,
        startsAt: FD,
        children: ["tdm" === kD && (0, ZD.jsxs)(ZD.Fragment, {
          children: [(0, ZD.jsx)(MD.b, {
            label: sD(fD.Blue),
            count: pD,
            cap: zD,
            mine: "Blue" === jD,
            style: SD("Blue", "tdm")
          }), (0, ZD.jsx)(MD.j, {
            onPad: "" !== jD
          }), (0, ZD.jsx)(MD.b, {
            label: sD(fD.Red),
            count: uD,
            cap: zD,
            mine: "Red" === jD,
            style: SD("Red", "tdm")
          })]
        }), "ffa" === kD && (0, ZD.jsx)(MD.e, {
          count: xD,
          max: dD
        })]
      })
    }));
    var HD = FD(18),
      oD = FD(1855),
      gD = FD(41912),
      vD = FD(39071),
      PD = FD(2822),
      lD = FD(1530),
      OD = FD(66375);
    const QD = (0, kD.memo)((function(DD) {
      let {
        wire: JD,
        endsAt: FD,
        leaderboard: sD
      } = DD;
      const {
        t: UD
      } = (0, yD.I)(), {
        isTouchScreen: xD
      } = (0, HD.p)(["isTouchScreen"]), [dD, uD] = (0, kD.useState)(null), [pD, zD] = (0, kD.useState)(null), {
        top: jD
      } = (0, vD.G)(pD, dD, xD);
      (0, OD.b)(dD, jD);
      const [, , tD, eD, , hD, rD, GD, BD, LD, SD] = JD, fD = hD > 0 ? UD("cubeWarfareHud:firstTo", {
        target: hD
      }) : UD("cubeWarfareHud:timeLeft");
      return (0, ZD.jsxs)("div", {
        ref: uD,
        className: "CubeWarfareScoreBarContainer",
        style: null === jD ? void 0 : {
          top: jD
        },
        children: [(0, ZD.jsxs)("div", {
          ref: zD,
          className: "CubeWarfareScoreBar",
          children: ["tdm" === LD[0] && (0, ZD.jsx)(WD, {
            myTeam: rD,
            redScore: LD[1],
            blueScore: LD[2],
            leaderboard: sD,
            target: "diamonds" === eD ? hD : 0,
            clock: (0, ZD.jsx)(wD, {
              endsAt: FD,
              label: fD
            })
          }), "ffa" === LD[0] && (0, ZD.jsx)(AD, {
            myTeam: rD,
            myScore: BD,
            myRank: LD[1],
            playerCount: LD[2],
            leader: LD[3],
            second: LD[4],
            spectating: GD,
            target: hD,
            clock: (0, ZD.jsx)(wD, {
              endsAt: FD,
              label: fD
            })
          })]
        }), null !== SD && (0, ZD.jsxs)(XD, {
          children: [(0, ZD.jsx)("span", {
            children: UD("cubeWarfareHud:gungameKills", {
              kills: SD[0],
              target: hD
            })
          }), "" !== SD[2] && (0, ZD.jsxs)(ZD.Fragment, {
            children: [(0, ZD.jsx)("span", {
              "aria-hidden": !0,
              children: "\xb7"
            }), (0, ZD.jsx)("span", {
              children: UD("cubeWarfareHud:nextWeapon")
            }), (0, ZD.jsx)("span", {
              className: "CubeWarfareScoreLineItem",
              children: (0, ZD.jsx)(PD.c, {
                itemName: SD[2],
                amount: 0,
                gunTransform: "none"
              })
            })]
          })]
        }), null === SD && "diamonds" === eD && (0, ZD.jsxs)(XD, {
          children: [(0, ZD.jsx)("span", {
            className: "CubeWarfareScoreLineItem",
            children: (0, ZD.jsx)(PD.c, {
              itemName: "Diamond",
              amount: 0
            })
          }), (0, ZD.jsx)("span", {
            children: UD("cubeWarfareHud:collectDiamonds")
          })]
        }), null === SD && "diamonds" !== eD && "tdm" === tD && !GD && (0, ZD.jsxs)(XD, {
          children: [(0, ZD.jsx)("span", {
            children: UD("cubeWarfareHud:yourScore")
          }), (0, ZD.jsx)("b", {
            children: BD
          })]
        })]
      })
    }));

    function XD(DD) {
      let {
        children: JD
      } = DD;
      return (0, ZD.jsx)(lD.e, {
        level: 3,
        surface: "hud",
        className: "CubeWarfareScoreLine SmallTextBold",
        children: JD
      })
    }

    function wD(DD) {
      let {
        endsAt: JD,
        label: FD
      } = DD;
      const kD = (0, eD.f)(JD);
      return (0, ZD.jsxs)(lD.e, {
        level: 3,
        className: "CubeWarfareClock",
        children: [(0, ZD.jsx)("div", {
          className: jD()("CubeWarfareClockTime", {
            Urgent: kD < 60
          }),
          children: (0, eD.b)(kD)
        }), (0, ZD.jsx)("div", {
          className: "CubeWarfareClockLabel",
          children: FD
        })]
      })
    }

    function WD(DD) {
      const {
        t: JD
      } = (0, yD.I)(), FD = JD => DD.leaderboard.filter((DD => DD[2] === JD)), kD = {
        team: "Red",
        name: JD(fD.Red),
        score: DD.redScore,
        members: FD("Red")
      }, sD = {
        team: "Blue",
        name: JD(fD.Blue),
        score: DD.blueScore,
        members: FD("Blue")
      }, [UD, xD] = "Blue" === DD.myTeam ? [sD, kD] : [kD, sD], dD = (FD, kD) => (0, ZD.jsxs)(lD.e, {
        level: 3,
        surface: "hud",
        className: jD()("CubeWarfareSide", kD, `Team-${FD.team}`, {
          Mine: FD.team === DD.myTeam
        }),
        style: SD(FD.team, "tdm"),
        children: [FD.team === DD.myTeam && (0, ZD.jsx)("span", {
          className: "CubeWarfareYouTag",
          children: JD("shootingOverlays:you")
        }), (0, ZD.jsx)("div", {
          className: "CubeWarfareHeads",
          children: FD.members.map((DD => {
            let [JD, , , , , , FD] = DD;
            return (0, ZD.jsx)("span", {
              className: jD()("CubeWarfareHead", {
                Dead: !FD
              }),
              children: (0, ZD.jsx)(rD.c, {
                playerId: JD
              })
            }, JD)
          }))
        }), (0, ZD.jsxs)("div", {
          className: "CubeWarfareSideText",
          children: [(0, ZD.jsx)("div", {
            className: "CubeWarfareSideName",
            children: (0, ZD.jsx)("span", {
              className: "CubeWarfareSideLabel",
              children: FD.name
            })
          }), (0, ZD.jsx)("div", {
            className: "CubeWarfareSideScore SmallTextBold",
            children: FD.score
          })]
        }), (0, ZD.jsx)(DJ, {
          score: FD.score,
          target: DD.target
        })]
      });
      return (0, ZD.jsxs)(ZD.Fragment, {
        children: [dD(UD, "Left"), DD.clock, dD(xD, "Right")]
      })
    }

    function AD(DD) {
      var JD;
      const {
        t: FD
      } = (0, yD.I)(), kD = (0, rD.n)(), sD = null !== (JD = DD.second) && void 0 !== JD ? JD : DD.spectating || DD.playerCount > 1 ? DD.leader : null;
      return (0, ZD.jsxs)(ZD.Fragment, {
        children: [!DD.spectating && (0, ZD.jsxs)(lD.e, {
          level: 3,
          surface: "hud",
          className: jD()("CubeWarfareSide", "Left", "Mine", "Ffa"),
          style: {
            "--team": (0, GD.yb)(DD.myTeam)
          },
          children: [(0, ZD.jsx)("span", {
            className: "CubeWarfareYouTag",
            children: FD("shootingOverlays:you")
          }), (0, ZD.jsxs)("div", {
            className: "CubeWarfareSideText",
            children: [(0, ZD.jsx)("div", {
              className: "CubeWarfareSideName",
              children: (0, ZD.jsx)("span", {
                className: "CubeWarfareSideLabel",
                children: FD("cubeWarfareHud:rank", {
                  rank: DD.myRank
                })
              })
            }), (0, ZD.jsx)("div", {
              className: "CubeWarfareSideScore SmallTextBold",
              children: DD.myScore
            })]
          }), (0, ZD.jsx)(DJ, {
            score: DD.myScore,
            target: DD.target
          })]
        }), DD.clock, null !== sD && (0, ZD.jsxs)(lD.e, {
          level: 3,
          surface: "hud",
          className: jD()("CubeWarfareSide", "Right", "Ffa"),
          children: [(0, ZD.jsxs)("div", {
            className: "CubeWarfareSideText",
            children: [(0, ZD.jsxs)("div", {
              className: "CubeWarfareSideName",
              children: [(0, ZD.jsx)("span", {
                className: "CubeWarfareSideLabel",
                children: null !== DD.second ? FD("cubeWarfareHud:second") : FD("cubeWarfareHud:leader")
              }), (0, ZD.jsx)("span", {
                className: "CubeWarfareSideWho",
                children: kD(sD[1])
              })]
            }), (0, ZD.jsx)("div", {
              className: "CubeWarfareSideScore SmallTextBold",
              children: sD[2]
            })]
          }), (0, ZD.jsx)(DJ, {
            score: sD[2],
            target: DD.target
          })]
        })]
      })
    }

    function DJ(DD) {
      let {
        score: JD,
        target: FD
      } = DD;
      return (0, ZD.jsx)("div", {
        className: jD()("CubeWarfareStrip", {
          Progress: FD > 0
        }),
        children: FD > 0 && (0, ZD.jsx)("i", {
          style: {
            transform: `scaleX(${Math.min(1,JD/FD)})`
          }
        })
      })
    }
    var JJ = FD(42121);
    const FJ = (0, kD.memo)((function(DD) {
      let {
        wire: JD
      } = DD;
      const {
        isTouchScreen: FD
      } = (0, HD.p)(["isTouchScreen"]);
      return FD ? (0, ZD.jsx)("div", {
        className: "CubeWarfarePerkColumnTouch",
        children: (0, ZD.jsx)(kJ, {
          wire: JD,
          touch: !0
        })
      }) : (0, ZD.jsx)(JJ.c, {
        placement: "bottomLeft",
        children: (0, ZD.jsx)(kJ, {
          wire: JD
        })
      })
    }));

    function kJ(DD) {
      let {
        wire: JD,
        touch: FD = !1
      } = DD;
      const {
        t: kD
      } = (0, yD.I)(), sD = JD[11], UD = JD[12], xD = UD.findIndex((DD => {
        let [, JD] = DD;
        return sD < JD
      }));
      return (0, ZD.jsxs)("div", {
        className: "CubeWarfarePerkColumn",
        children: [(0, ZD.jsxs)("div", {
          className: "CubeWarfarePerkPoints SmallTextBold",
          children: [(0, ZD.jsx)(tD.e, {
            name: "crosshairs"
          }), sD]
        }), UD.map(((DD, JD) => {
          let [dD, uD, pD, zD, eD] = DD;
          const yD = sD >= uD,
            hD = 0 === JD ? 0 : UD[JD - 1][1],
            rD = yD ? 1 : JD === xD ? Math.max(0, (sD - hD) / (uD - hD)) : 0;
          return (0, ZD.jsxs)("div", {
            className: jD()("CubeWarfarePerk", {
              Active: eD,
              Reached: yD,
              Next: JD === xD
            }),
            children: [(0, ZD.jsxs)(lD.e, {
              level: 3,
              surface: "hud",
              className: "CubeWarfarePerkTile",
              children: [!yD && (0, ZD.jsx)("div", {
                className: "CubeWarfarePerkFill",
                style: {
                  transform: `scaleY(${rD})`
                }
              }), (0, ZD.jsx)(tD.e, {
                name: zD || "lock"
              })]
            }), (0, ZD.jsxs)("div", {
              className: "CubeWarfarePerkText SmallTextBold",
              children: [(0, ZD.jsx)("span", {
                className: "CubeWarfarePerkName",
                children: pD || kD("cubeWarfareHud:tier", {
                  tier: dD
                })
              }), (0, ZD.jsxs)("small", {
                children: [yD && kD(eD ? "cubeWarfareHud:active" : "cubeWarfareHud:noPerk"), !yD && !FD && kD("cubeWarfareHud:toGo", {
                  count: uD - sD
                }), !yD && FD && (0, ZD.jsxs)(ZD.Fragment, {
                  children: [(0, ZD.jsx)(tD.e, {
                    name: "crosshairs"
                  }), " ", uD]
                })]
              })]
            })]
          }, dD)
        }))]
      })
    }
    var sJ = FD(66389);
    const UJ = ["", "", "cubeWarfareHud:doubleKill", "cubeWarfareHud:tripleKill", "cubeWarfareHud:quadKill", "cubeWarfareHud:rampage"];

    function xJ(DD) {
      let {
        store: JD
      } = DD;
      const FD = zJ((0, CD.f)(JD, "kill"), 2500),
        kD = (0, rD.n)();
      return FD ? (0, ZD.jsx)(uJ, {
        victimName: kD(FD.wire[2]),
        headshot: FD.wire[4],
        killsThisLife: FD.wire[5],
        gold: FD.wire[6]
      }, FD.seq) : null
    }

    function dJ(DD) {
      let {
        store: JD
      } = DD;
      const FD = zJ((0, CD.f)(JD, "tier"), 3500);
      return FD ? (0, ZD.jsx)(pJ, {
        tier: FD.wire[1],
        perk: FD.wire[2],
        icon: FD.wire[3]
      }, FD.seq) : null
    }

    function uJ(DD) {
      let {
        victimName: JD,
        headshot: FD,
        killsThisLife: kD,
        gold: sD
      } = DD;
      const {
        t: UD
      } = (0, yD.I)(), xD = UJ[Math.min(kD, UJ.length - 1)];
      return (0, ZD.jsxs)("div", {
        className: "CubeWarfareKillPop",
        children: [xD && (0, ZD.jsx)("div", {
          className: "CubeWarfareMultiKill SmallTextBold",
          children: UD(xD)
        }), (0, ZD.jsxs)(lD.e, {
          level: 3,
          surface: "hud",
          className: "CubeWarfareKillLine SmallTextBold",
          children: [(0, ZD.jsx)("span", {
            className: "CubeWarfareKillTag",
            children: UD("cubeWarfareHud:eliminated")
          }), (0, ZD.jsx)("span", {
            className: "CubeWarfareKillName",
            children: JD
          })]
        }), (0, ZD.jsxs)("div", {
          className: "CubeWarfareKillRewards",
          children: [sD > 0 && (0, ZD.jsxs)(lD.e, {
            as: "span",
            level: 3,
            surface: "hud",
            className: "CubeWarfareReward Gold SmallTextBold",
            children: [`+${sD}`, (0, ZD.jsx)(tD.e, {
              name: "coins",
              className: "CubeWarfareCoin"
            })]
          }), FD && (0, ZD.jsxs)(lD.e, {
            as: "span",
            level: 3,
            surface: "hud",
            className: "CubeWarfareReward Headshot SmallTextBold",
            children: [(0, ZD.jsx)(tD.e, {
              name: "crosshairs"
            }), UD("shootingOverlays:headshot")]
          })]
        })]
      })
    }

    function pJ(DD) {
      let {
        tier: JD,
        perk: FD,
        icon: kD
      } = DD;
      const {
        t: sD
      } = (0, yD.I)();
      return (0, ZD.jsxs)(lD.e, {
        level: 3,
        surface: "hud",
        className: "CubeWarfareTierBanner",
        children: [(0, ZD.jsx)(lD.e, {
          level: 3,
          className: "CubeWarfareTierIcon",
          children: (0, ZD.jsx)(tD.e, {
            name: kD || "crosshairs"
          })
        }), (0, ZD.jsxs)("div", {
          children: [(0, ZD.jsx)("div", {
            className: "CubeWarfareTierTitle",
            children: sD("cubeWarfareHud:tierReached", {
              tier: JD
            })
          }), (0, ZD.jsx)("div", {
            className: "CubeWarfareTierPerk SmallTextBold",
            children: FD ? sD("cubeWarfareHud:perkActive", {
              perk: FD
            }) : sD("cubeWarfareHud:noPerk")
          })]
        })]
      })
    }

    function zJ(DD, JD) {
      return (0, sJ.d)(DD ? DD.at + JD : 0), DD && performance.now() - DD.at < JD ? DD : null
    }
    var jJ = FD(4150);

    function tJ() {
      var DD, JD;
      const FD = null === (DD = (0, jJ.n)("currencyAmounts")) || void 0 === DD || null === (JD = DD.gold) || void 0 === JD ? void 0 : JD.amount,
        [sD, UD] = (0, kD.useState)(0),
        xD = (0, kD.useRef)(FD);
      return (0, kD.useEffect)((() => {
        void 0 !== FD && void 0 !== xD.current && FD > xD.current && UD((DD => DD + 1)), xD.current = FD
      }), [FD]), void 0 === FD ? null : (0, ZD.jsx)(JJ.c, {
        placement: "statBars",
        children: (0, ZD.jsxs)(lD.e, {
          level: 3,
          surface: "hud",
          className: jD()("CubeWarfareWallet SmallTextBold", {
            Bump: sD > 0
          }),
          children: [(0, ZD.jsx)(tD.e, {
            name: "coins",
            className: "CubeWarfareCoin"
          }), FD]
        }, sD)
      })
    }

    function eJ(DD) {
      let {
        endsAt: JD
      } = DD;
      return 0 === JD ? null : (0, ZD.jsx)(hJ, {
        endsAt: JD
      }, JD)
    }

    function yJ(DD) {
      let {
        endsAt: JD
      } = DD;
      return (0, sJ.d)(JD), JD <= performance.now() ? null : (0, ZD.jsx)("div", {
        className: "CubeWarfareProtectionEdge"
      })
    }

    function hJ(DD) {
      let {
        endsAt: JD
      } = DD;
      const {
        t: FD
      } = (0, yD.I)(), [sD] = (0, kD.useState)((() => Math.max(0, JD - performance.now())));
      return (0, sJ.d)(JD), JD <= performance.now() ? null : (0, ZD.jsxs)(lD.e, {
        level: 3,
        surface: "hud",
        className: "CubeWarfareProtection",
        children: [(0, ZD.jsx)(tD.e, {
          name: "shield-halved",
          className: "CubeWarfareProtectionIcon"
        }), (0, ZD.jsxs)("div", {
          className: "CubeWarfareProtectionText SmallTextBold",
          children: [FD("cubeWarfareHud:spawnProtected"), (0, ZD.jsx)("small", {
            children: FD("cubeWarfareHud:spawnProtectedHint")
          })]
        }), (0, ZD.jsx)("div", {
          className: "CubeWarfareProtectionDrain",
          style: {
            "--cubeWarfareDrainMs": `${sD}ms`
          }
        })]
      })
    }
    var rJ = FD(66382),
      GJ = FD(2679);
    const BJ = DD => {
      var JD;
      const FD = null === (JD = DD.attributes.customAttributes) || void 0 === JD ? void 0 : JD.shotsLeft;
      return "number" === typeof FD && DD.clipSize ? (0, ZD.jsx)(LJ, {
        item: DD,
        shotsLeft: FD,
        clipSize: DD.clipSize
      }) : null
    };

    function LJ(DD) {
      let {
        item: JD,
        shotsLeft: FD,
        clipSize: sD
      } = DD;
      const {
        t: UD
      } = (0, yD.I)(), xD = function(DD, JD, FD) {
        const [sD, UD] = (0, kD.useState)(null), xD = (0, kD.useRef)(DD), dD = (0, kD.useRef)(0);
        return (0, oD.f)("middleScreenBarInitiate", (DD => {
          let {
            duration: FD
          } = DD;
          FD >= 400 && xD.current < JD && UD({
            key: ++dD.current,
            ms: FD
          })
        })), (0, oD.f)("middleScreenBarRemove", (() => {
          UD(null)
        })), (0, kD.useEffect)((() => {
          const JD = DD > xD.current;
          xD.current = DD, JD && UD(null)
        }), [DD]), (0, kD.useEffect)((() => {
          UD(null)
        }), [FD]), (0, kD.useEffect)((() => {
          if (!sD) return;
          const DD = window.setTimeout((() => {
            UD(null)
          }), sD.ms);
          return () => {
            window.clearTimeout(DD)
          }
        }), [sD]), sD
      }(FD, sD, JD.instance), dD = FD <= Math.ceil(.25 * sD);
      return (0, ZD.jsx)(JJ.c, {
        placement: "statBars",
        children: (0, ZD.jsxs)(lD.e, {
          level: 3,
          surface: "hud",
          className: jD()("CubeWarfareAmmo", {
            Low: dD,
            Reloading: null !== xD
          }),
          children: [null === xD && (0, ZD.jsxs)(ZD.Fragment, {
            children: [(0, ZD.jsx)("span", {
              className: "CubeWarfareAmmoMag SmallTextBold",
              children: FD
            }), (0, ZD.jsx)("span", {
              className: "CubeWarfareAmmoClip SmallTextBold",
              children: `/ ${sD}`
            })]
          }), null !== xD && (0, ZD.jsxs)("span", {
            className: "CubeWarfareAmmoReloading SmallTextBold",
            children: [UD("cubeWarfareHud:reloading"), (0, ZD.jsx)("i", {
              className: "CubeWarfareAmmoReloadBar",
              style: {
                "--cubeWarfareReloadMs": `${xD.ms}ms`
              }
            }, xD.key)]
          }), (0, ZD.jsx)("span", {
            className: "CubeWarfareAmmoGun",
            children: (0, ZD.jsx)(PD.c, {
              itemName: JD.name,
              amount: 0,
              gunTransform: "none"
            })
          }), dD && null === xD && (0, ZD.jsx)(GJ.c, {
            noaAction: "ReloadGun",
            className: "CubeWarfareAmmoKey",
            padHidesKey: !0
          })]
        })
      })
    }

    function SJ(DD) {
      let {
        store: JD
      } = DD;
      const FD = (0, CD.f)(JD, "hud"),
        sD = (0, CD.f)(JD, "leaderboard"),
        UD = (0, rD.k)();
      ! function(DD) {
        (0, kD.useEffect)((() => {
          const JD = (0, gD.s)({
              headshot: (JD, FD) => {
                var kD;
                const sD = performance.now(),
                  UD = DD.get("killfeed").findLast((DD => {
                    let {
                      at: kD,
                      wire: UD
                    } = DD;
                    return UD[0] === JD && UD[1] === FD && sD - kD < 3e3
                  }));
                return null !== (kD = null === UD || void 0 === UD ? void 0 : UD.wire[3]) && void 0 !== kD && kD
              },
              streakLabel: DD => `\xd7${DD}`
            }),
            FD = (0, gD.q)(BJ);
          return () => {
            JD(), FD()
          }
        }), [DD])
      }(JD);
      const xD = FD.wire;
      if (!xD || "match" !== xD[1] || UD) return null;
      const dD = !xD[7];
      return (0, ZD.jsxs)("div", {
        className: "CubeWarfareHud",
        children: [(0, ZD.jsx)(QD, {
          wire: xD,
          endsAt: FD.endsAt,
          leaderboard: sD
        }), dD && (0, ZD.jsxs)(ZD.Fragment, {
          children: [(0, ZD.jsx)(FJ, {
            wire: xD
          }), (0, ZD.jsx)(fJ, {
            store: JD,
            protectionEndsAt: FD.spawnProtectionEndsAt
          }), (0, ZD.jsx)(tJ, {}), (0, ZD.jsx)(yJ, {
            endsAt: FD.spawnProtectionEndsAt
          })]
        })]
      })
    }

    function fJ(DD) {
      let {
        store: JD,
        protectionEndsAt: FD
      } = DD;
      const {
        isTouchScreen: kD
      } = (0, HD.p)(["isTouchScreen"]), sD = (0, oD.i)("aimingOverlay", "none"), UD = (0, ZD.jsx)(eJ, {
        endsAt: FD
      }), xD = (0, ZD.jsx)(dJ, {
        store: JD
      }), dD = (0, ZD.jsx)(xJ, {
        store: JD
      });
      if (!kD) return (0, ZD.jsxs)(rJ.c, {
        place: "OverHotbar",
        children: [UD, xD, dD]
      });
      const uD = "sniper" === sD;
      return (0, ZD.jsxs)(ZD.Fragment, {
        children: [(0, ZD.jsxs)(rJ.c, {
          place: "AboveCrosshair",
          hidden: uD,
          children: [UD, dD]
        }), (0, ZD.jsx)(rJ.c, {
          place: "BelowCrosshair",
          hidden: uD,
          children: xD
        })]
      })
    }
    var nJ = FD(66395),
      qJ = FD(414),
      IJ = FD(1324),
      cJ = FD(1862),
      CJ = FD(66403),
      ZJ = FD(66392);

    function VJ(DD) {
      var JD;
      let {
        store: FD,
        variation: kD,
        state: sD
      } = DD;
      const {
        t: UD
      } = (0, yD.I)(), xD = (0, CD.f)(FD, "death"), dD = (0, CD.f)(FD, "leaderboard"), uD = (0, rD.n)(), pD = (0, ZJ.d)(xD, sD.alive), [, zD, jD, eD, hD, GD, SD, fD, nD] = null !== pD && void 0 !== pD ? pD : [], qD = "player" === zD && "" !== jD, ID = null === (JD = dD.find((DD => DD[0] === jD))) || void 0 === JD ? void 0 : JD[2];
      return (0, ZD.jsxs)("div", {
        className: "ShootingDeathCard MatchDeathCard",
        style: {
          "--team": qD && ID ? LD(ID, kD) : void 0
        },
        children: [(0, ZD.jsx)(CJ.b, {
          killerId: qD && null !== jD && void 0 !== jD ? jD : null,
          eyebrow: qD && UD(`${BD}killedBy`),
          title: qD ? uD(null !== eD && void 0 !== eD ? eD : "") : UD(bJ(zD)),
          detail: hD && (0, ZD.jsxs)(ZD.Fragment, {
            children: [(0, ZD.jsx)("span", {
              className: "ShootingDeathGun",
              children: (0, ZD.jsx)(PD.c, {
                itemName: hD,
                amount: 0,
                gunTransform: "none"
              })
            }), (0, ZD.jsx)("span", {
              children: hD
            }), GD && (0, ZD.jsxs)("span", {
              className: "ShootingDeathHeadshot",
              children: [(0, ZD.jsx)(tD.e, {
                name: "crosshairs"
              }), " ", UD(`${BD}headshot`)]
            })]
          }),
          state: sD
        }), pD && (0, ZD.jsxs)("div", {
          className: "ShootingDeathLife",
          children: [(0, ZD.jsx)(rD.h, {
            surface: "card",
            value: String(SD),
            label: UD(`${BD}killsThisLife`)
          }), (0, ZD.jsx)(rD.h, {
            surface: "card",
            icon: (0, ZD.jsx)(tD.e, {
              name: "crosshairs"
            }),
            value: String(fD),
            label: UD(`${BD}streakPoints`)
          }), (0, ZD.jsx)(rD.h, {
            surface: "card",
            icon: (0, ZD.jsx)(tD.e, {
              name: "coins"
            }),
            value: `+${nD}`,
            label: UD(`${BD}goldEarned`),
            gold: !0
          })]
        }), (0, ZD.jsxs)("div", {
          className: "ShootingDeathActions",
          children: [(0, ZD.jsx)(cJ.h, {
            className: "ShootingDeathLoadout",
            onClick: () => {
              IJ.d.openPage(qJ.n.SHOP)
            },
            touchPressOn: "pointerup",
            children: (0, ZD.jsxs)("span", {
              className: "ShootingDeathLoadoutText",
              children: [UD(`${BD}changeLoadout`), (0, ZD.jsx)(GJ.c, {
                noaAction: "OpenShop",
                padHidesKey: !0
              })]
            })
          }), (0, ZD.jsx)("div", {
            className: "ShootingDeathStatus FullyFancyText",
            children: sD.status
          })]
        })]
      })
    }

    function bJ(DD) {
      switch (DD) {
        case "self":
          return `${BD}diedSelf`;
        case "void":
          return `${BD}diedVoid`;
        default:
          return "respawnPage:youDied"
      }
    }
    var TJ = FD(2772);
    const iJ = [1, 0, 2],
      mJ = [`${BD}place1`, `${BD}place2`, `${BD}place3`],
      KJ = [`${BD}place1Short`, `${BD}place2Short`, `${BD}place3Short`],
      EJ = {
        streak: `${BD}reasonTimeUp_streak`,
        diamonds: `${BD}reasonTimeUp_diamonds`,
        kills: `${BD}reasonTimeUp_kills`
      },
      YJ = {
        streak: null,
        diamonds: `${BD}reasonTarget_diamonds`,
        kills: `${BD}reasonTarget_kills`
      };

    function MJ(DD) {
      let {
        store: JD
      } = DD;
      const FD = (0, CD.f)(JD, "roundEnd"),
        kD = (0, CD.f)(JD, "hud").wire,
        sD = (0, TJ.l)("localPlayerAlive"),
        UD = (0, eD.f)(FD.lobbyAt),
        xD = (0, rD.k)();
      return "roundEnd" !== FD.wire[0] || !kD || !sD || UD <= 0 || xD ? null : (0, ZD.jsx)(NJ, {
        wire: FD.wire,
        hud: kD,
        lobbyAt: FD.lobbyAt,
        secondsLeft: UD
      }, FD.lobbyAt)
    }
    const NJ = (0, kD.memo)((function(DD) {
      let {
        wire: JD,
        hud: FD,
        lobbyAt: sD,
        secondsLeft: UD
      } = DD;
      const {
        t: xD
      } = (0, yD.I)(), [dD] = (0, kD.useState)((() => Math.max(0, sD - performance.now()))), uD = (0, rD.n)(), [, pD, zD, eD, , hD, GD, LD, nD, qD, , ID, CD, VD, bD, TD, iD, mD] = JD, [, , KD, ED, , YD, MD, ND] = FD, aD = "tdm" === KD, RD = DD => DD === MD ? xD(`${BD}teamYours`, {
        team: xD(fD[DD])
      }) : xD(fD[DD]);
      return (0, ZD.jsxs)("div", {
        className: jD()("ShootingResults", "win" === pD ? "Won" : "Lost"),
        style: {
          "--lobbyMs": `${mD}ms`,
          "--lobbyElapsedMs": `${Math.max(0,mD-dD)}ms`
        },
        children: [(0, ZD.jsx)(rD.d, {
          children: aJ(xD, JD, aD, ND, uD)
        }), (0, ZD.jsxs)("div", {
          className: "ShootingResultsScore FullyFancyText",
          children: [aD && (0, ZD.jsxs)(ZD.Fragment, {
            children: [(0, ZD.jsx)("span", {
              className: "ShootingResultsTeam",
              children: RD("Red")
            }), (0, ZD.jsx)("b", {
              style: SD("Red", "tdm"),
              children: LD
            }), (0, ZD.jsx)("span", {
              className: "ShootingResultsDash",
              children: "\u2013"
            }), (0, ZD.jsx)("b", {
              style: SD("Blue", "tdm"),
              children: nD
            }), (0, ZD.jsx)("span", {
              className: "ShootingResultsTeam",
              children: RD("Blue")
            })]
          }), !aD && ("win" === pD || "" !== hD) && (0, ZD.jsxs)(ZD.Fragment, {
            children: [(0, ZD.jsx)("span", {
              className: "ShootingResultsTeam",
              children: "win" === pD ? xD(`${BD}youWonWith`) : xD(`${BD}playerWonWith`, {
                name: uD(hD)
              })
            }), (0, ZD.jsx)("b", {
              style: SD(eD, "ffa"),
              children: qD
            })]
          })]
        }), (0, ZD.jsx)("div", {
          className: "ShootingResultsWhy SmallTextBold",
          children: RJ(xD, GD, aD, cD(ED), YD)
        }), ID.length > 0 && (0, ZD.jsx)("div", {
          className: "ShootingResultsPodium",
          children: iJ.filter((DD => DD < ID.length)).map((DD => (0, ZD.jsx)(HJ, {
            entry: ID[DD],
            place: DD,
            mvp: ID[DD][0] === CD,
            tdm: aD
          }, DD)))
        }), !ND && (0, ZD.jsxs)("div", {
          className: "ShootingResultsYou",
          children: [(0, ZD.jsx)(rD.h, {
            surface: "hud",
            value: String(VD),
            label: xD(`${BD}kills`)
          }), (0, ZD.jsx)(rD.h, {
            surface: "hud",
            value: String(bD),
            label: xD(`${BD}deaths`)
          }), (0, ZD.jsx)(rD.h, {
            surface: "hud",
            icon: (0, ZD.jsx)(tD.e, {
              name: "crosshairs"
            }),
            value: String(TD),
            label: xD(`${BD}bestStreak`)
          }), (0, ZD.jsx)(rD.h, {
            surface: "hud",
            icon: (0, ZD.jsx)(tD.e, {
              name: "coins"
            }),
            value: `+${iD}`,
            label: xD(`${BD}goldEarned`),
            gold: !0
          })]
        }), (0, ZD.jsxs)("div", {
          className: "ShootingResultsNext SmallTextBold",
          children: [(0, ZD.jsx)("span", {
            children: xD(`${BD}backToLobby`, {
              seconds: String(UD)
            })
          }), (0, ZD.jsx)("span", {
            className: "ShootingResultsBar",
            children: (0, ZD.jsx)("i", {})
          })]
        })]
      })
    }));

    function aJ(DD, JD, FD, kD, sD) {
      const [, UD, xD, dD, , uD] = JD;
      return kD && FD ? DD(`${BD}teamWins`, {
        team: qD(dD) ? DD(fD[dD]) : dD
      }) : kD ? "" === uD ? DD(`${BD}matchOver`) : DD(`${BD}playerWins`, {
        name: sD(uD)
      }) : "win" === UD ? DD(`${BD}victory`) : FD || 0 === xD ? DD(`${BD}defeat`) : xD <= mJ.length ? DD(mJ[xD - 1]) : DD(`${BD}placeNth`, {
        place: String(xD)
      })
    }

    function RJ(DD, JD, FD, kD, sD) {
      switch (JD) {
        case "timeUp":
          return DD(EJ[kD]);
        case "target": {
          const JD = YJ[kD];
          return JD && sD > 0 ? DD(JD, {
            target: String(sD)
          }) : DD(`${BD}reasonTarget`)
        }
        case "lastTeam":
          return DD(FD ? `${BD}reasonLastTeam` : `${BD}reasonLastPlayer`)
      }
    }

    function HJ(DD) {
      let {
        entry: JD,
        place: FD,
        mvp: kD,
        tdm: sD
      } = DD;
      const {
        t: UD
      } = (0, yD.I)(), xD = (0, rD.n)(), [dD, uD, pD, zD, eD] = JD, hD = (0, rD.i)();
      return (0, ZD.jsxs)(lD.e, {
        level: 3,
        surface: "page",
        className: jD()("ShootingPodiumCard", `Place${FD+1}`, {
          Mvp: kD,
          Mine: dD === hD,
          Team: sD
        }),
        style: sD ? SD(pD, "tdm") : void 0,
        children: [kD && (0, ZD.jsx)("span", {
          className: "ShootingPodiumCrown",
          children: (0, ZD.jsx)(tD.e, {
            name: "crown"
          })
        }), (0, ZD.jsx)("div", {
          className: "ShootingPodiumHead",
          children: (0, ZD.jsx)(rD.c, {
            playerId: dD
          })
        }), (0, ZD.jsxs)("div", {
          className: "ShootingPodiumPlace SmallTextBold",
          children: [UD(KJ[FD]), kD && ` \xb7 ${UD(`${BD}mvp`)}`]
        }), (0, ZD.jsx)("div", {
          className: "ShootingPodiumName SmallTextBold",
          children: xD(uD)
        }), (0, ZD.jsx)("div", {
          className: "ShootingPodiumStats SmallTextBold",
          children: UD(`${BD}podiumStats`, {
            kills: String(zD),
            score: String(eD)
          })
        })]
      })
    }

    function oJ(DD) {
      var JD, FD;
      let {
        store: sD,
        variation: UD
      } = DD;
      const dD = "lobby" !== (null !== (JD = null === (FD = (0, CD.f)(sD, "hud").wire) || void 0 === FD ? void 0 : FD[1]) && void 0 !== JD ? JD : "lobby");
      return (0, nJ.e)(dD), (0, kD.useEffect)((() => (0, xD.L)((DD => (0, ZD.jsx)(VJ, {
        store: sD,
        variation: UD,
        state: DD
      })))), [sD, UD]), (0, ZD.jsx)(MJ, {
        store: sD
      })
    }

    function gJ(DD) {
      return (0, ZD.jsxs)(ZD.Fragment, {
        children: [(0, ZD.jsx)(SJ, {
          ...DD
        }), (0, ZD.jsx)(oJ, {
          ...DD
        }), (0, ZD.jsx)(aD, {
          ...DD
        })]
      })
    }
    const vJ = "CubeWarfareUi",
      PJ = "CubeWarfareFfa",
      lJ = function(DD, JD, FD, UD) {
        let {
          localPlayerId: zD
        } = UD;
        const jD = new ED,
          tD = "tdm" === FD ? "tdm" : "ffa";
        let eD = null,
          yD = null,
          hD = null;
        return {
          onCreate: DD => {
            document.body.classList.add(vJ), document.body.classList.toggle(PJ, "ffa" === tD), yD = new uD.d(DD, zD), hD = (0, pD.f)(DD), eD = (0, xD.M)((0, kD.createElement)(kD.Fragment, null, (0, kD.createElement)(dD.e, {
              controller: yD
            }), (0, kD.createElement)(gJ, {
              store: jD,
              votes: hD,
              variation: tD
            })), {
              content: (0, kD.createElement)(TD, {
                store: jD,
                variation: tD
              })
            })
          },
          onClose: () => {
            var DD, JD, FD;
            document.body.classList.remove(vJ, PJ), null === (DD = eD) || void 0 === DD || DD(), eD = null, null === (JD = yD) || void 0 === JD || JD.dispose(), yD = null, null === (FD = hD) || void 0 === FD || FD.dispose(), hD = null
          },
          onAfterRender: (DD, JD) => {
            var FD;
            null === (FD = yD) || void 0 === FD || FD.frame(JD.cameraHeading)
          },
          onReceivedMessageFromServer: (DD, JD) => {
            if (jD.mj(DD, JD), DD === sD) {
              var FD;
              const DD = jD.get("lobby").wire;
              null === (FD = hD) || void 0 === FD || FD.onCards("lobby" === DD[0] ? DD[9] : [])
            }
          }
        }
      }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);