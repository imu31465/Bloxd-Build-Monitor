export const id = 32;
export const ids = [32];
export const modules = {
  7568: (YY, QY, bY) => {
    bY.d(QY, {
      c: () => fY
    });
    var lY = bY(1391),
      HY = bY.n(lY),
      vY = bY(1813),
      qY = bY(1914),
      BY = bY(4969),
      VY = bY(802),
      yY = bY(4918),
      pY = bY(6216),
      ZY = bY(1418);

    function fY(YY) {
      let {
        game: QY
      } = YY;
      const bY = (0, VY.is99NightsCrazyGamesBundle)() ? "large" : "small",
        lY = (0, yY.f)(QY, bY),
        fY = (0, BY.e)(lY),
        CY = void 0 !== fY.blurhash;
      return (0, ZY.jsxs)("div", {
        className: "SchematicImageContainer",
        children: [fY.isLoading && !CY && (0, ZY.jsx)(qY.d, {
          loaderType: "Secondary"
        }), !fY.failed && (null !== fY.src || CY) && (0, ZY.jsx)("div", {
          className: HY()("SchematicImage", pY.j, {
            SchematicImageFadeIn: fY.fadeIn && !CY
          }),
          style: (0, pY.h)(fY),
          children: (0, ZY.jsx)(pY.d, {
            image: fY
          })
        }), fY.failed && (0, ZY.jsx)("div", {
          className: "SchematicImageError",
          children: (0, ZY.jsx)(vY.e, {
            name: "face-dizzy"
          })
        })]
      })
    }
  },
  66213: (YY, QY, bY) => {
    bY.r(QY), bY.d(QY, {
      default: () => MQ
    });
    var lY = bY(64);
    const HY = "shootingLobby",
      vY = {
        Red: "#ee6f6f",
        Blue: "#5899f1"
      };
    var qY = bY(4196),
      BY = bY(65971),
      VY = bY(65966),
      yY = bY(65626),
      pY = bY(1391),
      ZY = bY.n(pY),
      fY = bY(1813),
      CY = bY(41727),
      oY = bY(1517),
      FY = bY(65636),
      xY = bY(65643),
      KY = bY(446);
    const eY = "shootingOverlays:";

    function DY(YY, QY) {
      var bY;
      return "tdm" === QY && mY(YY) ? vY[YY] : null !== (bY = (0, KY.qb)(YY)) && void 0 !== bY ? bY : "#ffffff"
    }

    function GY(YY, QY) {
      return {
        "--team": DY(YY, QY)
      }
    }
    const AY = {
        Red: `${eY}teamRed`,
        Blue: `${eY}teamBlue`
      },
      LY = {
        diamonds: `${eY}mutation_diamonds`,
        explosives: `${eY}mutation_explosives`,
        gungame: `${eY}mutation_gungame`
      };

    function mY(YY) {
      return Object.hasOwn(vY, YY)
    }
    const PY = {
      normal: "streak",
      explosives: "streak",
      diamonds: "diamonds",
      gungame: "kills"
    };

    function rY(YY) {
      return PY[YY]
    }
    var jY = bY(65646),
      cY = bY(1418);
    const hY = ["Red", "Blue"],
      wY = {
        streak: `${eY}scoreIs_streak`,
        diamonds: `${eY}scoreIs_diamonds`,
        kills: `${eY}scoreIs_kills`
      };

    function dY(YY) {
      var QY;
      let {
        store: bY,
        variation: lY
      } = YY;
      const {
        t: HY
      } = (0, oY.B)(), vY = (0, jY.f)(bY, "leaderboard"), qY = (0, jY.f)(bY, "hud"), [, BY = "lobby", , VY = "normal", , , yY = "", , , pY = null] = null !== (QY = qY.wire) && void 0 !== QY ? QY : [], KY = (0, CY.f)("match" === BY ? qY.endsAt : 0), DY = (0, xY.k)(), GY = "tdm" === lY, mY = "normal" === VY ? null : LY[VY], PY = "Blue" === yY ? [...hY].reverse() : hY, dY = YY => "tdm" !== (null === pY || void 0 === pY ? void 0 : pY[0]) ? 0 : "Red" === YY ? pY[1] : pY[2];
      return (0, cY.jsxs)(FY.j, {
        titleId: "shootingBoardTitle",
        title: HY(GY ? `${eY}teamDeathmatch` : `${eY}freeForAll`),
        className: ZY()({
          ShootingBoardFfa: !GY
        }),
        meta: (0, cY.jsxs)(cY.Fragment, {
          children: [mY && (0, cY.jsx)("span", {
            children: HY(mY)
          }), "match" === BY && (0, cY.jsxs)("span", {
            children: [(0, cY.jsx)(fY.e, {
              name: "stopwatch"
            }), " ", (0, CY.c)(KY)]
          })]
        }),
        footer: (0, cY.jsxs)(cY.Fragment, {
          children: [(0, cY.jsx)("span", {
            children: HY(wY[rY(VY)])
          }), (0, cY.jsx)("span", {
            children: HY(`${eY}kdLegend`)
          })]
        }),
        children: [GY && PY.map((YY => (0, cY.jsx)(gY, {
          title: HY(AY[YY]),
          team: {
            id: YY,
            score: dY(YY),
            mine: YY === yY
          },
          rows: vY.filter((QY => QY[2] === YY)),
          localId: DY
        }, YY))), !GY && (0, cY.jsx)(gY, {
          title: HY(`${eY}players`),
          team: null,
          rows: vY,
          localId: DY
        })]
      })
    }

    function gY(YY) {
      let {
        title: QY,
        team: bY,
        rows: lY,
        localId: HY
      } = YY;
      const {
        t: vY
      } = (0, oY.B)(), qY = (0, xY.m)(), BY = [{
        key: "name",
        header: (0, cY.jsxs)("span", {
          className: "MatchBoardTeam",
          children: [(0, cY.jsxs)("span", {
            children: [QY, (null === bY || void 0 === bY ? void 0 : bY.mine) && (0, cY.jsxs)("span", {
              className: "MatchBoardYou",
              children: [" \xb7 ", vY(`${eY}you`)]
            })]
          }), bY && (0, cY.jsx)("b", {
            children: bY.score
          })]
        })
      }, {
        key: "kills",
        header: (0, cY.jsx)("abbr", {
          title: vY(`${eY}kills`),
          children: vY(`${eY}killsShort`)
        })
      }, {
        key: "deaths",
        header: (0, cY.jsx)("abbr", {
          title: vY(`${eY}deaths`),
          children: vY(`${eY}deathsShort`)
        })
      }, {
        key: "score",
        header: vY(`${eY}score`)
      }];
      return (0, cY.jsx)(FY.g, {
        columns: BY,
        teamStyle: bY ? GY(bY.id, "tdm") : void 0,
        rows: lY,
        getRowKey: YY => YY[0],
        renderRow: (YY, QY) => {
          const [lY, vY, BY, VY, yY, pY, fY] = YY, CY = QY + 1;
          return (0, cY.jsx)(FY.e, {
            playerId: lY,
            name: qY(vY),
            mine: lY === HY,
            dead: !fY,
            style: bY ? void 0 : GY(BY, "ffa"),
            lead: !bY && (0, cY.jsx)("span", {
              className: ZY()("ShootingBoardPlace", `Place${CY}`),
              children: CY
            }),
            values: [VY, yY, pY]
          })
        }
      })
    }
    var zY = bY(65649);

    function iY(YY) {
      return `shooting:${YY}`
    }
    class uY extends jY.b {
      constructor() {
        super(iY, {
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
      eZ(YY, QY) {
        switch (YY) {
          case "shootingHud":
            return this.receiveHud(QY), !0;
          case HY: {
            const YY = QY;
            return this.set("lobby", {
              wire: YY,
              startsAt: "lobby" === YY[0] ? (0, zY.e)(YY[2], this.get("lobby").startsAt) : 0
            }), !0
          }
          case "shootingRoundEnd": {
            const YY = QY;
            return this.set("roundEnd", {
              wire: YY,
              lobbyAt: "roundEnd" === YY[0] ? performance.now() + YY[17] : 0
            }), !0
          }
          case "shootingLeaderboard":
            return this.set("leaderboard", QY), !0;
          case "shootingKillfeed":
            return this.set("killfeed", [...this.get("killfeed").slice(-11), this.entry(QY)]), !0;
          case "shootingEvent":
            return this.receiveEvent(QY), !0;
          default:
            return !1
        }
      }
      receiveHud(YY) {
        var QY;
        const bY = this.get("hud"),
          lY = (null === (QY = bY.wire) || void 0 === QY ? void 0 : QY[1]) === YY[1];
        bY.wire && !lY && (this.set("kill", null), this.set("tier", null), this.set("death", null)), this.set("hud", {
          wire: YY,
          endsAt: (0, zY.e)(YY[4], lY ? bY.endsAt : 0),
          spawnProtectionEndsAt: 0 === YY[13] ? 0 : (0, zY.e)(YY[13], bY.spawnProtectionEndsAt)
        })
      }
      receiveEvent(YY) {
        switch (YY[0]) {
          case "kill":
            this.set("kill", this.entry(YY));
            break;
          case "tier":
            this.set("tier", this.entry(YY));
            break;
          case "death":
            this.set("death", this.entry(YY))
        }
      }
    }
    var OY = bY(65651),
      WY = bY(65658),
      tY = bY(65664);

    function EY(YY) {
      var QY;
      let {
        store: bY,
        votes: lY,
        variation: HY
      } = YY;
      const {
        t: vY
      } = (0, oY.B)(), qY = (0, jY.f)(bY, "lobby");
      if ("lobby" !== qY.wire[0]) return null;
      const BY = qY.wire;
      return (0, cY.jsx)(OY.b, {
        status: (0, cY.jsx)(UY, {
          wire: BY,
          startsAt: qY.startsAt,
          variation: HY
        }),
        cards: BY[9].length > 0 && (0, cY.jsx)(tY.d, {
          maps: BY[9],
          myVoteWeight: null !== (QY = BY[10]) && void 0 !== QY ? QY : 1,
          mapAdd: BY[11],
          votes: lY,
          imageDir: "shooting",
          mutationLabel: YY => "normal" === YY ? null : vY(LY[YY])
        })
      })
    }
    const UY = (0, lY.memo)((function(YY) {
      let {
        wire: QY,
        startsAt: bY,
        variation: lY
      } = YY;
      const {
        t: HY
      } = (0, oY.B)(), [, vY, , qY, BY, VY, yY, pY, ZY] = QY;
      return (0, cY.jsxs)(WY.k, {
        waiting: "waiting" === vY,
        startsAt: bY,
        children: ["tdm" === lY && (0, cY.jsxs)(cY.Fragment, {
          children: [(0, cY.jsx)(WY.e, {
            label: HY(AY.Blue),
            count: yY,
            cap: pY,
            mine: "Blue" === ZY,
            style: GY("Blue", "tdm")
          }), (0, cY.jsx)(WY.o, {
            onPad: "" !== ZY
          }), (0, cY.jsx)(WY.e, {
            label: HY(AY.Red),
            count: VY,
            cap: pY,
            mine: "Red" === ZY,
            style: GY("Red", "tdm")
          })]
        }), "ffa" === lY && (0, cY.jsx)(WY.h, {
          count: qY,
          max: BY
        })]
      })
    }));
    var NY = bY(16),
      IY = bY(1897),
      sY = bY(41519),
      nY = bY(38720),
      MY = bY(2676),
      aY = bY(65670);
    const XY = (0, lY.memo)((function(YY) {
      let {
        wire: QY,
        endsAt: bY,
        leaderboard: HY
      } = YY;
      const {
        t: vY
      } = (0, oY.B)(), {
        isTouchScreen: qY
      } = (0, NY.o)(["isTouchScreen"]), [BY, VY] = (0, lY.useState)(null), [yY, pY] = (0, lY.useState)(null), {
        top: ZY
      } = (0, nY.N)(yY, BY, qY);
      (0, aY.d)(BY, ZY);
      const [, , fY, CY, , FY, xY, KY, eY, DY, GY] = QY, AY = FY > 0 ? vY("cubeWarfareHud:firstTo", {
        target: FY
      }) : vY("cubeWarfareHud:timeLeft");
      return (0, cY.jsxs)("div", {
        ref: VY,
        className: "CubeWarfareScoreBarContainer",
        style: null === ZY ? void 0 : {
          top: ZY
        },
        children: [(0, cY.jsxs)("div", {
          ref: pY,
          className: "CubeWarfareScoreBar",
          children: ["tdm" === DY[0] && (0, cY.jsx)(RY, {
            myTeam: xY,
            redScore: DY[1],
            blueScore: DY[2],
            leaderboard: HY,
            target: "diamonds" === CY ? FY : 0,
            clock: (0, cY.jsx)(TY, {
              endsAt: bY,
              label: AY
            })
          }), "ffa" === DY[0] && (0, cY.jsx)(SY, {
            myTeam: xY,
            myScore: eY,
            myRank: DY[1],
            playerCount: DY[2],
            leader: DY[3],
            second: DY[4],
            spectating: KY,
            target: FY,
            clock: (0, cY.jsx)(TY, {
              endsAt: bY,
              label: AY
            })
          })]
        }), null !== GY && (0, cY.jsxs)("div", {
          className: "CubeWarfareScoreLine SmallTextBold",
          children: [(0, cY.jsx)("span", {
            children: vY("cubeWarfareHud:gungameKills", {
              kills: GY[0],
              target: FY
            })
          }), "" !== GY[2] && (0, cY.jsxs)(cY.Fragment, {
            children: [(0, cY.jsx)("span", {
              "aria-hidden": !0,
              children: "\xb7"
            }), (0, cY.jsx)("span", {
              children: vY("cubeWarfareHud:nextWeapon")
            }), (0, cY.jsx)("span", {
              className: "CubeWarfareScoreLineItem",
              children: (0, cY.jsx)(MY.d, {
                itemName: GY[2],
                amount: 0,
                gunTransform: "none"
              })
            })]
          })]
        }), null === GY && "diamonds" === CY && (0, cY.jsxs)("div", {
          className: "CubeWarfareScoreLine SmallTextBold",
          children: [(0, cY.jsx)("span", {
            className: "CubeWarfareScoreLineItem",
            children: (0, cY.jsx)(MY.d, {
              itemName: "Diamond",
              amount: 0
            })
          }), (0, cY.jsx)("span", {
            children: vY("cubeWarfareHud:collectDiamonds")
          })]
        }), null === GY && "diamonds" !== CY && "tdm" === fY && !KY && (0, cY.jsxs)("div", {
          className: "CubeWarfareScoreLine SmallTextBold",
          children: [(0, cY.jsx)("span", {
            children: vY("cubeWarfareHud:yourScore")
          }), (0, cY.jsx)("b", {
            children: eY
          })]
        })]
      })
    }));

    function TY(YY) {
      let {
        endsAt: QY,
        label: bY
      } = YY;
      const lY = (0, CY.f)(QY);
      return (0, cY.jsxs)("div", {
        className: "CubeWarfareClock",
        children: [(0, cY.jsx)("div", {
          className: ZY()("CubeWarfareClockTime", {
            Urgent: lY < 60
          }),
          children: (0, CY.c)(lY)
        }), (0, cY.jsx)("div", {
          className: "CubeWarfareClockLabel",
          children: bY
        })]
      })
    }

    function RY(YY) {
      const {
        t: QY
      } = (0, oY.B)(), bY = QY => YY.leaderboard.filter((YY => YY[2] === QY)), lY = {
        team: "Red",
        name: QY(AY.Red),
        score: YY.redScore,
        members: bY("Red")
      }, HY = {
        team: "Blue",
        name: QY(AY.Blue),
        score: YY.blueScore,
        members: bY("Blue")
      }, [vY, qY] = "Blue" === YY.myTeam ? [HY, lY] : [lY, HY], BY = (bY, lY) => (0, cY.jsxs)("div", {
        className: ZY()("CubeWarfareSide", lY, `Team-${bY.team}`, {
          Mine: bY.team === YY.myTeam
        }),
        style: GY(bY.team, "tdm"),
        children: [bY.team === YY.myTeam && (0, cY.jsx)("span", {
          className: "CubeWarfareYouTag",
          children: QY("shootingOverlays:you")
        }), (0, cY.jsx)("div", {
          className: "CubeWarfareHeads",
          children: bY.members.map((YY => {
            let [QY, , , , , , bY] = YY;
            return (0, cY.jsx)("span", {
              className: ZY()("CubeWarfareHead", {
                Dead: !bY
              }),
              children: (0, cY.jsx)(xY.d, {
                playerId: QY
              })
            }, QY)
          }))
        }), (0, cY.jsxs)("div", {
          className: "CubeWarfareSideText",
          children: [(0, cY.jsx)("div", {
            className: "CubeWarfareSideName",
            children: (0, cY.jsx)("span", {
              className: "CubeWarfareSideLabel",
              children: bY.name
            })
          }), (0, cY.jsx)("div", {
            className: "CubeWarfareSideScore SmallTextBold",
            children: bY.score
          })]
        }), (0, cY.jsx)(JY, {
          score: bY.score,
          target: YY.target
        })]
      });
      return (0, cY.jsxs)(cY.Fragment, {
        children: [BY(vY, "Left"), YY.clock, BY(qY, "Right")]
      })
    }

    function SY(YY) {
      var QY;
      const {
        t: bY
      } = (0, oY.B)(), lY = (0, xY.m)(), HY = null !== (QY = YY.second) && void 0 !== QY ? QY : YY.spectating || YY.playerCount > 1 ? YY.leader : null;
      return (0, cY.jsxs)(cY.Fragment, {
        children: [!YY.spectating && (0, cY.jsxs)("div", {
          className: ZY()("CubeWarfareSide", "Left", "Mine", "Ffa"),
          style: {
            "--team": (0, KY.qb)(YY.myTeam)
          },
          children: [(0, cY.jsx)("span", {
            className: "CubeWarfareYouTag",
            children: bY("shootingOverlays:you")
          }), (0, cY.jsxs)("div", {
            className: "CubeWarfareSideText",
            children: [(0, cY.jsx)("div", {
              className: "CubeWarfareSideName",
              children: (0, cY.jsx)("span", {
                className: "CubeWarfareSideLabel",
                children: bY("cubeWarfareHud:rank", {
                  rank: YY.myRank
                })
              })
            }), (0, cY.jsx)("div", {
              className: "CubeWarfareSideScore SmallTextBold",
              children: YY.myScore
            })]
          }), (0, cY.jsx)(JY, {
            score: YY.myScore,
            target: YY.target
          })]
        }), YY.clock, null !== HY && (0, cY.jsxs)("div", {
          className: ZY()("CubeWarfareSide", "Right", "Ffa"),
          children: [(0, cY.jsxs)("div", {
            className: "CubeWarfareSideText",
            children: [(0, cY.jsxs)("div", {
              className: "CubeWarfareSideName",
              children: [(0, cY.jsx)("span", {
                className: "CubeWarfareSideLabel",
                children: null !== YY.second ? bY("cubeWarfareHud:second") : bY("cubeWarfareHud:leader")
              }), (0, cY.jsx)("span", {
                className: "CubeWarfareSideWho",
                children: lY(HY[1])
              })]
            }), (0, cY.jsx)("div", {
              className: "CubeWarfareSideScore SmallTextBold",
              children: HY[2]
            })]
          }), (0, cY.jsx)(JY, {
            score: HY[2],
            target: YY.target
          })]
        })]
      })
    }

    function JY(YY) {
      let {
        score: QY,
        target: bY
      } = YY;
      return (0, cY.jsx)("div", {
        className: ZY()("CubeWarfareStrip", {
          Progress: bY > 0
        }),
        children: bY > 0 && (0, cY.jsx)("i", {
          style: {
            transform: `scaleX(${Math.min(1,QY/bY)})`
          }
        })
      })
    }
    var kY = bY(41701),
      YQ = bY(1587);
    const QQ = (0, lY.memo)((function(YY) {
      let {
        wire: QY
      } = YY;
      const {
        isTouchScreen: bY
      } = (0, NY.o)(["isTouchScreen"]);
      return bY ? (0, cY.jsx)("div", {
        className: "CubeWarfarePerkColumnTouch",
        children: (0, cY.jsx)(bQ, {
          wire: QY,
          touch: !0
        })
      }) : (0, cY.jsx)(kY.g, {
        placement: "bottomLeft",
        children: (0, cY.jsx)(bQ, {
          wire: QY
        })
      })
    }));

    function bQ(YY) {
      let {
        wire: QY,
        touch: bY = !1
      } = YY;
      const {
        t: lY
      } = (0, oY.B)(), HY = QY[11], vY = QY[12], qY = vY.findIndex((YY => {
        let [, QY] = YY;
        return HY < QY
      }));
      return (0, cY.jsxs)("div", {
        className: "CubeWarfarePerkColumn",
        children: [(0, cY.jsxs)("div", {
          className: "CubeWarfarePerkPoints SmallTextBold",
          children: [(0, cY.jsx)(fY.e, {
            name: "crosshairs"
          }), HY]
        }), vY.map(((YY, QY) => {
          let [BY, VY, yY, pY, CY] = YY;
          const oY = HY >= VY,
            FY = 0 === QY ? 0 : vY[QY - 1][1],
            xY = oY ? 1 : QY === qY ? Math.max(0, (HY - FY) / (VY - FY)) : 0;
          return (0, cY.jsxs)("div", {
            className: ZY()("CubeWarfarePerk", {
              Active: CY,
              Reached: oY,
              Next: QY === qY
            }),
            children: [(0, cY.jsxs)(YQ.c, {
              level: 3,
              surface: "hud",
              className: "CubeWarfarePerkTile",
              children: [!oY && (0, cY.jsx)("div", {
                className: "CubeWarfarePerkFill",
                style: {
                  transform: `scaleY(${xY})`
                }
              }), (0, cY.jsx)(fY.e, {
                name: pY || "lock"
              })]
            }), (0, cY.jsxs)("div", {
              className: "CubeWarfarePerkText SmallTextBold",
              children: [(0, cY.jsx)("span", {
                className: "CubeWarfarePerkName",
                children: yY || lY("cubeWarfareHud:tier", {
                  tier: BY
                })
              }), (0, cY.jsxs)("small", {
                children: [oY && lY(CY ? "cubeWarfareHud:active" : "cubeWarfareHud:noPerk"), !oY && !bY && lY("cubeWarfareHud:toGo", {
                  count: VY - HY
                }), !oY && bY && (0, cY.jsxs)(cY.Fragment, {
                  children: [(0, cY.jsx)(fY.e, {
                    name: "crosshairs"
                  }), " ", VY]
                })]
              })]
            })]
          }, BY)
        }))]
      })
    }
    var lQ = bY(65685);
    const HQ = ["", "", "cubeWarfareHud:doubleKill", "cubeWarfareHud:tripleKill", "cubeWarfareHud:quadKill", "cubeWarfareHud:rampage"];

    function vQ(YY) {
      let {
        store: QY
      } = YY;
      const bY = yQ((0, jY.f)(QY, "kill"), 2500),
        lY = (0, xY.m)();
      return bY ? (0, cY.jsx)(BQ, {
        victimName: lY(bY.wire[2]),
        headshot: bY.wire[4],
        killsThisLife: bY.wire[5],
        gold: bY.wire[6]
      }, bY.seq) : null
    }

    function qQ(YY) {
      let {
        store: QY
      } = YY;
      const bY = yQ((0, jY.f)(QY, "tier"), 3500);
      return bY ? (0, cY.jsx)(VQ, {
        tier: bY.wire[1],
        perk: bY.wire[2],
        icon: bY.wire[3]
      }, bY.seq) : null
    }

    function BQ(YY) {
      let {
        victimName: QY,
        headshot: bY,
        killsThisLife: lY,
        gold: HY
      } = YY;
      const {
        t: vY
      } = (0, oY.B)(), qY = HQ[Math.min(lY, HQ.length - 1)];
      return (0, cY.jsxs)("div", {
        className: "CubeWarfareKillPop",
        children: [qY && (0, cY.jsx)("div", {
          className: "CubeWarfareMultiKill SmallTextBold",
          children: vY(qY)
        }), (0, cY.jsxs)(YQ.c, {
          level: 3,
          surface: "hud",
          className: "CubeWarfareKillLine SmallTextBold",
          children: [(0, cY.jsx)("span", {
            className: "CubeWarfareKillTag",
            children: vY("cubeWarfareHud:eliminated")
          }), (0, cY.jsx)("span", {
            className: "CubeWarfareKillName",
            children: QY
          })]
        }), (0, cY.jsxs)("div", {
          className: "CubeWarfareKillRewards",
          children: [HY > 0 && (0, cY.jsxs)("span", {
            className: "CubeWarfareReward Gold SmallTextBold",
            children: [`+${HY}`, (0, cY.jsx)(fY.e, {
              name: "coins",
              className: "CubeWarfareCoin"
            })]
          }), bY && (0, cY.jsxs)("span", {
            className: "CubeWarfareReward Headshot SmallTextBold",
            children: [(0, cY.jsx)(fY.e, {
              name: "crosshairs"
            }), vY("shootingOverlays:headshot")]
          })]
        })]
      })
    }

    function VQ(YY) {
      let {
        tier: QY,
        perk: bY,
        icon: lY
      } = YY;
      const {
        t: HY
      } = (0, oY.B)();
      return (0, cY.jsxs)(YQ.c, {
        level: 3,
        surface: "hud",
        className: "CubeWarfareTierBanner",
        children: [(0, cY.jsx)(YQ.c, {
          level: 2,
          className: "CubeWarfareTierIcon",
          children: (0, cY.jsx)(fY.e, {
            name: lY || "crosshairs"
          })
        }), (0, cY.jsxs)("div", {
          children: [(0, cY.jsx)("div", {
            className: "CubeWarfareTierTitle",
            children: HY("cubeWarfareHud:tierReached", {
              tier: QY
            })
          }), (0, cY.jsx)("div", {
            className: "CubeWarfareTierPerk SmallTextBold",
            children: bY ? HY("cubeWarfareHud:perkActive", {
              perk: bY
            }) : HY("cubeWarfareHud:noPerk")
          })]
        })]
      })
    }

    function yQ(YY, QY) {
      return (0, lQ.c)(YY ? YY.at + QY : 0), YY && performance.now() - YY.at < QY ? YY : null
    }
    var pQ = bY(4158);

    function ZQ() {
      var YY, QY;
      const bY = null === (YY = (0, pQ.k)("currencyAmounts")) || void 0 === YY || null === (QY = YY.gold) || void 0 === QY ? void 0 : QY.amount,
        [HY, vY] = (0, lY.useState)(0),
        qY = (0, lY.useRef)(bY);
      return (0, lY.useEffect)((() => {
        void 0 !== bY && void 0 !== qY.current && bY > qY.current && vY((YY => YY + 1)), qY.current = bY
      }), [bY]), void 0 === bY ? null : (0, cY.jsx)(kY.g, {
        placement: "statBars",
        children: (0, cY.jsxs)(YQ.c, {
          level: 3,
          surface: "hud",
          className: ZY()("CubeWarfareWallet SmallTextBold", {
            Bump: HY > 0
          }),
          children: [(0, cY.jsx)(fY.e, {
            name: "coins",
            className: "CubeWarfareCoin"
          }), bY]
        }, HY)
      })
    }

    function fQ(YY) {
      let {
        endsAt: QY
      } = YY;
      return 0 === QY ? null : (0, cY.jsx)(oQ, {
        endsAt: QY
      }, QY)
    }

    function CQ(YY) {
      let {
        endsAt: QY
      } = YY;
      return (0, lQ.c)(QY), QY <= performance.now() ? null : (0, cY.jsx)("div", {
        className: "CubeWarfareProtectionEdge"
      })
    }

    function oQ(YY) {
      let {
        endsAt: QY
      } = YY;
      const {
        t: bY
      } = (0, oY.B)(), [HY] = (0, lY.useState)((() => Math.max(0, QY - performance.now())));
      return (0, lQ.c)(QY), QY <= performance.now() ? null : (0, cY.jsxs)(YQ.c, {
        level: 3,
        surface: "hud",
        className: "CubeWarfareProtection",
        children: [(0, cY.jsx)(fY.e, {
          name: "shield-halved",
          className: "CubeWarfareProtectionIcon"
        }), (0, cY.jsxs)("div", {
          className: "CubeWarfareProtectionText SmallTextBold",
          children: [bY("cubeWarfareHud:spawnProtected"), (0, cY.jsx)("small", {
            children: bY("cubeWarfareHud:spawnProtectedHint")
          })]
        }), (0, cY.jsx)("div", {
          className: "CubeWarfareProtectionDrain",
          style: {
            "--cubeWarfareDrainMs": `${HY}ms`
          }
        })]
      })
    }
    var FQ = bY(65680),
      xQ = bY(2506);
    const KQ = YY => {
      var QY;
      const bY = null === (QY = YY.attributes.customAttributes) || void 0 === QY ? void 0 : QY.shotsLeft;
      return "number" === typeof bY && YY.clipSize ? (0, cY.jsx)(eQ, {
        item: YY,
        shotsLeft: bY,
        clipSize: YY.clipSize
      }) : null
    };

    function eQ(YY) {
      let {
        item: QY,
        shotsLeft: bY,
        clipSize: HY
      } = YY;
      const {
        t: vY
      } = (0, oY.B)(), qY = function(YY, QY, bY) {
        const [HY, vY] = (0, lY.useState)(null), qY = (0, lY.useRef)(YY), BY = (0, lY.useRef)(0);
        return (0, IY.e)("middleScreenBarInitiate", (YY => {
          let {
            duration: bY
          } = YY;
          bY >= 400 && qY.current < QY && vY({
            key: ++BY.current,
            ms: bY
          })
        })), (0, IY.e)("middleScreenBarRemove", (() => {
          vY(null)
        })), (0, lY.useEffect)((() => {
          const QY = YY > qY.current;
          qY.current = YY, QY && vY(null)
        }), [YY]), (0, lY.useEffect)((() => {
          vY(null)
        }), [bY]), (0, lY.useEffect)((() => {
          if (!HY) return;
          const YY = window.setTimeout((() => {
            vY(null)
          }), HY.ms);
          return () => {
            window.clearTimeout(YY)
          }
        }), [HY]), HY
      }(bY, HY, QY.instance), BY = bY <= Math.ceil(.25 * HY);
      return (0, cY.jsx)(kY.g, {
        placement: "statBars",
        children: (0, cY.jsxs)(YQ.c, {
          level: 3,
          surface: "hud",
          className: ZY()("CubeWarfareAmmo", {
            Low: BY,
            Reloading: null !== qY
          }),
          children: [null === qY && (0, cY.jsxs)(cY.Fragment, {
            children: [(0, cY.jsx)("span", {
              className: "CubeWarfareAmmoMag SmallTextBold",
              children: bY
            }), (0, cY.jsx)("span", {
              className: "CubeWarfareAmmoClip SmallTextBold",
              children: `/ ${HY}`
            })]
          }), null !== qY && (0, cY.jsxs)("span", {
            className: "CubeWarfareAmmoReloading SmallTextBold",
            children: [vY("cubeWarfareHud:reloading"), (0, cY.jsx)("i", {
              className: "CubeWarfareAmmoReloadBar",
              style: {
                "--cubeWarfareReloadMs": `${qY.ms}ms`
              }
            }, qY.key)]
          }), (0, cY.jsx)("span", {
            className: "CubeWarfareAmmoGun",
            children: (0, cY.jsx)(MY.d, {
              itemName: QY.name,
              amount: 0,
              gunTransform: "none"
            })
          }), BY && null === qY && (0, cY.jsx)(xQ.b, {
            noaAction: "ReloadGun",
            className: "CubeWarfareAmmoKey",
            padHidesKey: !0
          })]
        })
      })
    }

    function DQ(YY) {
      let {
        store: QY
      } = YY;
      const bY = (0, jY.f)(QY, "hud"),
        HY = (0, jY.f)(QY, "leaderboard"),
        vY = (0, xY.l)();
      ! function(YY) {
        (0, lY.useEffect)((() => {
          const QY = (0, sY.s)({
              headshot: (QY, bY) => {
                var lY;
                const HY = performance.now(),
                  vY = YY.get("killfeed").findLast((YY => {
                    let {
                      at: lY,
                      wire: vY
                    } = YY;
                    return vY[0] === QY && vY[1] === bY && HY - lY < 3e3
                  }));
                return null !== (lY = null === vY || void 0 === vY ? void 0 : vY.wire[3]) && void 0 !== lY && lY
              },
              streakLabel: YY => `\xd7${YY}`
            }),
            bY = (0, sY.p)(KQ);
          return () => {
            QY(), bY()
          }
        }), [YY])
      }(QY);
      const qY = bY.wire;
      if (!qY || "match" !== qY[1] || vY) return null;
      const BY = !qY[7];
      return (0, cY.jsxs)("div", {
        className: "CubeWarfareHud",
        children: [(0, cY.jsx)(XY, {
          wire: qY,
          endsAt: bY.endsAt,
          leaderboard: HY
        }), BY && (0, cY.jsxs)(cY.Fragment, {
          children: [(0, cY.jsx)(QQ, {
            wire: qY
          }), (0, cY.jsx)(GQ, {
            store: QY,
            protectionEndsAt: bY.spawnProtectionEndsAt
          }), (0, cY.jsx)(ZQ, {}), (0, cY.jsx)(CQ, {
            endsAt: bY.spawnProtectionEndsAt
          })]
        })]
      })
    }

    function GQ(YY) {
      let {
        store: QY,
        protectionEndsAt: bY
      } = YY;
      const {
        isTouchScreen: lY
      } = (0, NY.o)(["isTouchScreen"]), HY = (0, IY.f)("aimingOverlay", "none"), vY = (0, cY.jsx)(fQ, {
        endsAt: bY
      }), qY = (0, cY.jsx)(qQ, {
        store: QY
      }), BY = (0, cY.jsx)(vQ, {
        store: QY
      });
      if (!lY) return (0, cY.jsxs)(FQ.c, {
        place: "OverHotbar",
        children: [vY, qY, BY]
      });
      const VY = "sniper" === HY;
      return (0, cY.jsxs)(cY.Fragment, {
        children: [(0, cY.jsxs)(FQ.c, {
          place: "AboveCrosshair",
          hidden: VY,
          children: [vY, BY]
        }), (0, cY.jsx)(FQ.c, {
          place: "BelowCrosshair",
          hidden: VY,
          children: qY
        })]
      })
    }
    var AQ = bY(65698),
      LQ = bY(438),
      mQ = bY(1393),
      PQ = bY(1900),
      rQ = bY(65704),
      jQ = bY(65694);

    function cQ(YY) {
      var QY;
      let {
        store: bY,
        variation: lY,
        state: HY
      } = YY;
      const {
        t: vY
      } = (0, oY.B)(), qY = (0, jY.f)(bY, "death"), BY = (0, jY.f)(bY, "leaderboard"), VY = (0, xY.m)(), yY = (0, jQ.g)(qY, HY.alive), [, pY, ZY, CY, FY, KY, GY, AY, LY] = null !== yY && void 0 !== yY ? yY : [], mY = "player" === pY && "" !== ZY, PY = null === (QY = BY.find((YY => YY[0] === ZY))) || void 0 === QY ? void 0 : QY[2];
      return (0, cY.jsxs)("div", {
        className: "ShootingDeathCard MatchDeathCard",
        style: {
          "--team": mY && PY ? DY(PY, lY) : void 0
        },
        children: [(0, cY.jsx)(rQ.d, {
          killerId: mY && null !== ZY && void 0 !== ZY ? ZY : null,
          eyebrow: mY && vY(`${eY}killedBy`),
          title: mY ? VY(null !== CY && void 0 !== CY ? CY : "") : vY(hQ(pY)),
          detail: FY && (0, cY.jsxs)(cY.Fragment, {
            children: [(0, cY.jsx)("span", {
              className: "ShootingDeathGun",
              children: (0, cY.jsx)(MY.d, {
                itemName: FY,
                amount: 0,
                gunTransform: "none"
              })
            }), (0, cY.jsx)("span", {
              children: FY
            }), KY && (0, cY.jsxs)("span", {
              className: "ShootingDeathHeadshot",
              children: [(0, cY.jsx)(fY.e, {
                name: "crosshairs"
              }), " ", vY(`${eY}headshot`)]
            })]
          }),
          state: HY
        }), yY && (0, cY.jsxs)("div", {
          className: "ShootingDeathLife",
          children: [(0, cY.jsx)(xY.h, {
            surface: "card",
            value: String(GY),
            label: vY(`${eY}killsThisLife`)
          }), (0, cY.jsx)(xY.h, {
            surface: "card",
            icon: (0, cY.jsx)(fY.e, {
              name: "crosshairs"
            }),
            value: String(AY),
            label: vY(`${eY}streakPoints`)
          }), (0, cY.jsx)(xY.h, {
            surface: "card",
            icon: (0, cY.jsx)(fY.e, {
              name: "coins"
            }),
            value: `+${LY}`,
            label: vY(`${eY}goldEarned`),
            gold: !0
          })]
        }), (0, cY.jsxs)("div", {
          className: "ShootingDeathActions",
          children: [(0, cY.jsx)(PQ.e, {
            className: "ShootingDeathLoadout",
            onClick: () => {
              mQ.c.openPage(LQ.n.SHOP)
            },
            touchPressOn: "pointerup",
            children: (0, cY.jsxs)("span", {
              className: "ShootingDeathLoadoutText",
              children: [vY(`${eY}changeLoadout`), (0, cY.jsx)(xQ.b, {
                noaAction: "OpenShop",
                padHidesKey: !0
              })]
            })
          }), (0, cY.jsx)("div", {
            className: "ShootingDeathStatus FullyFancyText",
            children: HY.status
          })]
        })]
      })
    }

    function hQ(YY) {
      switch (YY) {
        case "self":
          return `${eY}diedSelf`;
        case "void":
          return `${eY}diedVoid`;
        default:
          return "respawnPage:youDied"
      }
    }
    var wQ = bY(2596);
    const dQ = [1, 0, 2],
      gQ = [`${eY}place1`, `${eY}place2`, `${eY}place3`],
      zQ = [`${eY}place1Short`, `${eY}place2Short`, `${eY}place3Short`],
      iQ = {
        streak: `${eY}reasonTimeUp_streak`,
        diamonds: `${eY}reasonTimeUp_diamonds`,
        kills: `${eY}reasonTimeUp_kills`
      },
      uQ = {
        streak: null,
        diamonds: `${eY}reasonTarget_diamonds`,
        kills: `${eY}reasonTarget_kills`
      };

    function OQ(YY) {
      let {
        store: QY
      } = YY;
      const bY = (0, jY.f)(QY, "roundEnd"),
        lY = (0, jY.f)(QY, "hud").wire,
        HY = (0, wQ.k)("localPlayerAlive"),
        vY = (0, CY.f)(bY.lobbyAt),
        qY = (0, xY.l)();
      return "roundEnd" !== bY.wire[0] || !lY || !HY || vY <= 0 || qY ? null : (0, cY.jsx)(WQ, {
        wire: bY.wire,
        hud: lY,
        lobbyAt: bY.lobbyAt,
        secondsLeft: vY
      }, bY.lobbyAt)
    }
    const WQ = (0, lY.memo)((function(YY) {
      let {
        wire: QY,
        hud: bY,
        lobbyAt: HY,
        secondsLeft: vY
      } = YY;
      const {
        t: qY
      } = (0, oY.B)(), [BY] = (0, lY.useState)((() => Math.max(0, HY - performance.now()))), VY = (0, xY.m)(), [, yY, pY, CY, , FY, KY, DY, LY, mY, , PY, jY, hY, wY, dY, gY, zY] = QY, [, , iY, uY, , OY, WY, tY] = bY, EY = "tdm" === iY, UY = YY => YY === WY ? qY(`${eY}teamYours`, {
        team: qY(AY[YY])
      }) : qY(AY[YY]);
      return (0, cY.jsxs)("div", {
        className: ZY()("ShootingResults", "win" === yY ? "Won" : "Lost"),
        style: {
          "--lobbyMs": `${zY}ms`,
          "--lobbyElapsedMs": `${Math.max(0,zY-BY)}ms`
        },
        children: [(0, cY.jsx)(xY.g, {
          children: tQ(qY, QY, EY, tY, VY)
        }), (0, cY.jsxs)("div", {
          className: "ShootingResultsScore FullyFancyText",
          children: [EY && (0, cY.jsxs)(cY.Fragment, {
            children: [(0, cY.jsx)("span", {
              className: "ShootingResultsTeam",
              children: UY("Red")
            }), (0, cY.jsx)("b", {
              style: GY("Red", "tdm"),
              children: DY
            }), (0, cY.jsx)("span", {
              className: "ShootingResultsDash",
              children: "\u2013"
            }), (0, cY.jsx)("b", {
              style: GY("Blue", "tdm"),
              children: LY
            }), (0, cY.jsx)("span", {
              className: "ShootingResultsTeam",
              children: UY("Blue")
            })]
          }), !EY && ("win" === yY || "" !== FY) && (0, cY.jsxs)(cY.Fragment, {
            children: [(0, cY.jsx)("span", {
              className: "ShootingResultsTeam",
              children: "win" === yY ? qY(`${eY}youWonWith`) : qY(`${eY}playerWonWith`, {
                name: VY(FY)
              })
            }), (0, cY.jsx)("b", {
              style: GY(CY, "ffa"),
              children: mY
            })]
          })]
        }), (0, cY.jsx)("div", {
          className: "ShootingResultsWhy SmallTextBold",
          children: EQ(qY, KY, EY, rY(uY), OY)
        }), PY.length > 0 && (0, cY.jsx)("div", {
          className: "ShootingResultsPodium",
          children: dQ.filter((YY => YY < PY.length)).map((YY => (0, cY.jsx)(UQ, {
            entry: PY[YY],
            place: YY,
            mvp: PY[YY][0] === jY,
            tdm: EY
          }, YY)))
        }), !tY && (0, cY.jsxs)("div", {
          className: "ShootingResultsYou",
          children: [(0, cY.jsx)(xY.h, {
            surface: "hud",
            value: String(hY),
            label: qY(`${eY}kills`)
          }), (0, cY.jsx)(xY.h, {
            surface: "hud",
            value: String(wY),
            label: qY(`${eY}deaths`)
          }), (0, cY.jsx)(xY.h, {
            surface: "hud",
            icon: (0, cY.jsx)(fY.e, {
              name: "crosshairs"
            }),
            value: String(dY),
            label: qY(`${eY}bestStreak`)
          }), (0, cY.jsx)(xY.h, {
            surface: "hud",
            icon: (0, cY.jsx)(fY.e, {
              name: "coins"
            }),
            value: `+${gY}`,
            label: qY(`${eY}goldEarned`),
            gold: !0
          })]
        }), (0, cY.jsxs)("div", {
          className: "ShootingResultsNext SmallTextBold",
          children: [(0, cY.jsx)("span", {
            children: qY(`${eY}backToLobby`, {
              seconds: String(vY)
            })
          }), (0, cY.jsx)("span", {
            className: "ShootingResultsBar",
            children: (0, cY.jsx)("i", {})
          })]
        })]
      })
    }));

    function tQ(YY, QY, bY, lY, HY) {
      const [, vY, qY, BY, , VY] = QY;
      return lY && bY ? YY(`${eY}teamWins`, {
        team: mY(BY) ? YY(AY[BY]) : BY
      }) : lY ? "" === VY ? YY(`${eY}matchOver`) : YY(`${eY}playerWins`, {
        name: HY(VY)
      }) : "win" === vY ? YY(`${eY}victory`) : bY || 0 === qY ? YY(`${eY}defeat`) : qY <= gQ.length ? YY(gQ[qY - 1]) : YY(`${eY}placeNth`, {
        place: String(qY)
      })
    }

    function EQ(YY, QY, bY, lY, HY) {
      switch (QY) {
        case "timeUp":
          return YY(iQ[lY]);
        case "target": {
          const QY = uQ[lY];
          return QY && HY > 0 ? YY(QY, {
            target: String(HY)
          }) : YY(`${eY}reasonTarget`)
        }
        case "lastTeam":
          return YY(bY ? `${eY}reasonLastTeam` : `${eY}reasonLastPlayer`)
      }
    }

    function UQ(YY) {
      let {
        entry: QY,
        place: bY,
        mvp: lY,
        tdm: HY
      } = YY;
      const {
        t: vY
      } = (0, oY.B)(), qY = (0, xY.m)(), [BY, VY, yY, pY, CY] = QY, FY = (0, xY.k)();
      return (0, cY.jsxs)(YQ.c, {
        level: 3,
        surface: "page",
        className: ZY()("ShootingPodiumCard", `Place${bY+1}`, {
          Mvp: lY,
          Mine: BY === FY,
          Team: HY
        }),
        style: HY ? GY(yY, "tdm") : void 0,
        children: [lY && (0, cY.jsx)("span", {
          className: "ShootingPodiumCrown",
          children: (0, cY.jsx)(fY.e, {
            name: "crown"
          })
        }), (0, cY.jsx)("div", {
          className: "ShootingPodiumHead",
          children: (0, cY.jsx)(xY.d, {
            playerId: BY
          })
        }), (0, cY.jsxs)("div", {
          className: "ShootingPodiumPlace SmallTextBold",
          children: [vY(zQ[bY]), lY && ` \xb7 ${vY(`${eY}mvp`)}`]
        }), (0, cY.jsx)("div", {
          className: "ShootingPodiumName SmallTextBold",
          children: qY(VY)
        }), (0, cY.jsx)("div", {
          className: "ShootingPodiumStats SmallTextBold",
          children: vY(`${eY}podiumStats`, {
            kills: String(pY),
            score: String(CY)
          })
        })]
      })
    }

    function NQ(YY) {
      var QY, bY;
      let {
        store: HY,
        variation: vY
      } = YY;
      const BY = "lobby" !== (null !== (QY = null === (bY = (0, jY.f)(HY, "hud").wire) || void 0 === bY ? void 0 : bY[1]) && void 0 !== QY ? QY : "lobby");
      return (0, AQ.b)(BY), (0, lY.useEffect)((() => (0, qY.T)((YY => (0, cY.jsx)(cQ, {
        store: HY,
        variation: vY,
        state: YY
      })))), [HY, vY]), (0, cY.jsx)(OQ, {
        store: HY
      })
    }

    function IQ(YY) {
      return (0, cY.jsxs)(cY.Fragment, {
        children: [(0, cY.jsx)(DQ, {
          ...YY
        }), (0, cY.jsx)(NQ, {
          ...YY
        }), (0, cY.jsx)(EY, {
          ...YY
        })]
      })
    }
    const sQ = "CubeWarfareUi",
      nQ = "CubeWarfareFfa",
      MQ = function(YY, QY, bY, vY) {
        let {
          localPlayerId: pY
        } = vY;
        const ZY = new uY,
          fY = "tdm" === bY ? "tdm" : "ffa";
        let CY = null,
          oY = null,
          FY = null;
        return {
          onCreate: YY => {
            document.body.classList.add(sQ), document.body.classList.toggle(nQ, "ffa" === fY), oY = new VY.b(YY, pY), FY = (0, yY.f)(YY), CY = (0, qY.X)((0, lY.createElement)(lY.Fragment, null, (0, lY.createElement)(BY.c, {
              controller: oY
            }), (0, lY.createElement)(IQ, {
              store: ZY,
              votes: FY,
              variation: fY
            })), {
              content: (0, lY.createElement)(dY, {
                store: ZY,
                variation: fY
              })
            })
          },
          onClose: () => {
            var YY, QY, bY;
            document.body.classList.remove(sQ, nQ), null === (YY = CY) || void 0 === YY || YY(), CY = null, null === (QY = oY) || void 0 === QY || QY.dispose(), oY = null, null === (bY = FY) || void 0 === bY || bY.dispose(), FY = null
          },
          onAfterRender: (YY, QY) => {
            var bY;
            null === (bY = oY) || void 0 === bY || bY.frame(QY.cameraHeading)
          },
          onReceivedMessageFromServer: (YY, QY) => {
            if (ZY.eZ(YY, QY), YY === HY) {
              var bY;
              const YY = ZY.get("lobby").wire;
              null === (bY = FY) || void 0 === bY || bY.onCards("lobby" === YY[0] ? YY[9] : [])
            }
          }
        }
      }
  }
};
Object.freeze(modules);
for (const YY in modules) Object.freeze(modules[YY]);