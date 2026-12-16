export const id = 32;
export const ids = [32];
export const modules = {
  7969: (II, JI, iI) => {
    iI.d(JI, {
      d: () => kI
    });
    var pI = iI(1427),
      rI = iI.n(pI),
      mI = iI(1908),
      EI = iI(2021),
      gI = iI(5288),
      wI = iI(870),
      MI = iI(5222),
      uI = iI(6590),
      xI = iI(1453);

    function kI(II) {
      let {
        game: JI
      } = II;
      const iI = (0, wI.is99NightsCrazyGamesBundle)() ? "large" : "small",
        pI = (0, MI.e)(JI, iI),
        kI = (0, gI.c)(pI),
        eI = void 0 !== kI.blurhash;
      return (0, xI.jsxs)("div", {
        className: "SchematicImageContainer",
        children: [kI.isLoading && !eI && (0, xI.jsx)(EI.d, {
          loaderType: "Secondary"
        }), !kI.failed && (null !== kI.src || eI) && (0, xI.jsx)("div", {
          className: rI()("SchematicImage", uI.g, {
            SchematicImageFadeIn: kI.fadeIn && !eI
          }),
          style: (0, uI.e)(kI),
          children: (0, xI.jsx)(uI.d, {
            image: kI
          })
        }), kI.failed && (0, xI.jsx)("div", {
          className: "SchematicImageError",
          children: (0, xI.jsx)(mI.d, {
            name: "face-dizzy"
          })
        })]
      })
    }
  },
  39038: (II, JI, iI) => {
    iI.d(JI, {
      e: () => mI
    });
    var pI = iI(7082),
      rI = iI(7064);

    function mI(II) {
      let {
        children: JI,
        showing: iI,
        globallyUniqueKey: mI,
        alwaysMountChildren: EI = !1,
        doGameplayStartStopOnShow: gI = !0,
        keepsMovement: wI = !1
      } = II;
      return (0, rI.e)(!0, iI, mI, wI), (0, pI.b)(gI, iI), iI || EI ? JI : null
    }
  },
  67402: (II, JI, iI) => {
    iI.r(JI), iI.d(JI, {
      default: () => RJ
    });
    var pI = iI(66);
    const rI = "shootingLobby",
      mI = {
        Red: "#ee6f6f",
        Blue: "#5899f1"
      };
    var EI = iI(4411),
      gI = iI(67139),
      wI = iI(67137),
      MI = iI(66808),
      uI = iI(1427),
      xI = iI.n(uI),
      kI = iI(1908),
      eI = iI(42480),
      PI = iI(1566),
      DI = iI(66815),
      LI = iI(66818),
      XI = iI(468);
    const HI = "shootingOverlays:";

    function qI(II, JI) {
      var iI;
      return "tdm" === JI && yI(II) ? mI[II] : null !== (iI = (0, XI.yb)(II)) && void 0 !== iI ? iI : "#ffffff"
    }

    function hI(II, JI) {
      return {
        "--team": qI(II, JI)
      }
    }
    const ZI = {
        Red: `${HI}teamRed`,
        Blue: `${HI}teamBlue`
      },
      KI = {
        diamonds: `${HI}mutation_diamonds`,
        explosives: `${HI}mutation_explosives`,
        gungame: `${HI}mutation_gungame`
      };

    function yI(II) {
      return Object.hasOwn(mI, II)
    }
    const cI = {
      normal: "streak",
      explosives: "streak",
      diamonds: "diamonds",
      gungame: "kills"
    };

    function nI(II) {
      return cI[II]
    }
    var CI = iI(66823),
      FI = iI(1453);
    const NI = ["Red", "Blue"],
      AI = {
        streak: `${HI}scoreIs_streak`,
        diamonds: `${HI}scoreIs_diamonds`,
        kills: `${HI}scoreIs_kills`
      };

    function VI(II) {
      var JI;
      let {
        store: iI,
        variation: pI
      } = II;
      const {
        t: rI
      } = (0, PI.D)(), mI = (0, CI.h)(iI, "leaderboard"), EI = (0, CI.h)(iI, "hud"), [, gI = "lobby", , wI = "normal", , , MI = "", , , uI = null] = null !== (JI = EI.wire) && void 0 !== JI ? JI : [], XI = (0, eI.i)("match" === gI ? EI.endsAt : 0), qI = (0, LI.h)(), hI = "tdm" === pI, yI = "normal" === wI ? null : KI[wI], cI = "Blue" === MI ? [...NI].reverse() : NI, VI = II => "tdm" !== (null === uI || void 0 === uI ? void 0 : uI[0]) ? 0 : "Red" === II ? uI[1] : uI[2];
      return (0, FI.jsxs)(DI.g, {
        titleId: "shootingBoardTitle",
        title: rI(hI ? `${HI}teamDeathmatch` : `${HI}freeForAll`),
        className: xI()({
          ShootingBoardFfa: !hI
        }),
        meta: (0, FI.jsxs)(FI.Fragment, {
          children: [yI && (0, FI.jsx)("span", {
            children: rI(yI)
          }), "match" === gI && (0, FI.jsxs)("span", {
            children: [(0, FI.jsx)(kI.d, {
              name: "stopwatch"
            }), " ", (0, eI.d)(XI)]
          })]
        }),
        footer: (0, FI.jsxs)(FI.Fragment, {
          children: [(0, FI.jsx)("span", {
            children: rI(AI[nI(wI)])
          }), (0, FI.jsx)("span", {
            children: rI(`${HI}kdLegend`)
          })]
        }),
        children: [hI && cI.map((II => (0, FI.jsx)(bI, {
          title: rI(ZI[II]),
          team: {
            id: II,
            score: VI(II),
            mine: II === MI
          },
          rows: mI.filter((JI => JI[2] === II)),
          localId: qI
        }, II))), !hI && (0, FI.jsx)(bI, {
          title: rI(`${HI}players`),
          team: null,
          rows: mI,
          localId: qI
        })]
      })
    }

    function bI(II) {
      let {
        title: JI,
        team: iI,
        rows: pI,
        localId: rI
      } = II;
      const {
        t: mI
      } = (0, PI.D)(), EI = (0, LI.j)(), gI = [{
        key: "name",
        header: (0, FI.jsxs)("span", {
          className: "MatchBoardTeam",
          children: [(0, FI.jsxs)("span", {
            children: [JI, (null === iI || void 0 === iI ? void 0 : iI.mine) && (0, FI.jsxs)("span", {
              className: "MatchBoardYou",
              children: [" \xb7 ", mI(`${HI}you`)]
            })]
          }), iI && (0, FI.jsx)("b", {
            children: iI.score
          })]
        })
      }, {
        key: "kills",
        header: (0, FI.jsx)("abbr", {
          title: mI(`${HI}kills`),
          children: mI(`${HI}killsShort`)
        })
      }, {
        key: "deaths",
        header: (0, FI.jsx)("abbr", {
          title: mI(`${HI}deaths`),
          children: mI(`${HI}deathsShort`)
        })
      }, {
        key: "score",
        header: mI(`${HI}score`)
      }];
      return (0, FI.jsx)(DI.f, {
        columns: gI,
        teamStyle: iI ? hI(iI.id, "tdm") : void 0,
        rows: pI,
        getRowKey: II => II[0],
        renderRow: (II, JI) => {
          const [pI, mI, gI, wI, MI, uI, kI] = II, eI = JI + 1;
          return (0, FI.jsx)(DI.c, {
            playerId: pI,
            name: EI(mI),
            mine: pI === rI,
            dead: !kI,
            style: iI ? void 0 : hI(gI, "ffa"),
            lead: !iI && (0, FI.jsx)("span", {
              className: xI()("ShootingBoardPlace", `Place${eI}`),
              children: eI
            }),
            values: [wI, MI, uI]
          })
        }
      })
    }
    var WI = iI(66827);

    function GI(II) {
      return `shooting:${II}`
    }
    class jI extends CI.d {
      constructor() {
        super(GI, {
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
      jx(II, JI) {
        switch (II) {
          case "shootingHud":
            return this.receiveHud(JI), !0;
          case rI: {
            const II = JI;
            return this.set("lobby", {
              wire: II,
              startsAt: "lobby" === II[0] ? (0, WI.b)(II[2], this.get("lobby").startsAt) : 0
            }), !0
          }
          case "shootingRoundEnd": {
            const II = JI;
            return this.set("roundEnd", {
              wire: II,
              lobbyAt: "roundEnd" === II[0] ? performance.now() + II[17] : 0
            }), !0
          }
          case "shootingLeaderboard":
            return this.set("leaderboard", JI), !0;
          case "shootingKillfeed":
            return this.set("killfeed", [...this.get("killfeed").slice(-11), this.entry(JI)]), !0;
          case "shootingEvent":
            return this.receiveEvent(JI), !0;
          default:
            return !1
        }
      }
      receiveHud(II) {
        var JI;
        const iI = this.get("hud"),
          pI = (null === (JI = iI.wire) || void 0 === JI ? void 0 : JI[1]) === II[1];
        iI.wire && !pI && (this.set("kill", null), this.set("tier", null), this.set("death", null)), this.set("hud", {
          wire: II,
          endsAt: (0, WI.b)(II[4], pI ? iI.endsAt : 0),
          spawnProtectionEndsAt: 0 === II[13] ? 0 : (0, WI.b)(II[13], iI.spawnProtectionEndsAt)
        })
      }
      receiveEvent(II) {
        switch (II[0]) {
          case "kill":
            this.set("kill", this.entry(II));
            break;
          case "tier":
            this.set("tier", this.entry(II));
            break;
          case "death":
            this.set("death", this.entry(II))
        }
      }
    }
    var oI = iI(66832),
      fI = iI(66838),
      sI = iI(66852);

    function tI(II) {
      var JI;
      let {
        store: iI,
        votes: pI,
        variation: rI
      } = II;
      const {
        t: mI
      } = (0, PI.D)(), EI = (0, CI.h)(iI, "lobby");
      if ("lobby" !== EI.wire[0]) return null;
      const gI = EI.wire;
      return (0, FI.jsx)(oI.e, {
        status: (0, FI.jsx)(SI, {
          wire: gI,
          startsAt: EI.startsAt,
          variation: rI
        }),
        cards: gI[9].length > 0 && (0, FI.jsx)(sI.b, {
          maps: gI[9],
          myVoteWeight: null !== (JI = gI[10]) && void 0 !== JI ? JI : 1,
          mapAdd: gI[11],
          votes: pI,
          imageDir: "shooting",
          mutationLabel: II => "normal" === II ? null : mI(KI[II])
        })
      })
    }
    const SI = (0, pI.memo)((function(II) {
      let {
        wire: JI,
        startsAt: iI,
        variation: pI
      } = II;
      const {
        t: rI
      } = (0, PI.D)(), [, mI, , EI, gI, wI, MI, uI, xI] = JI;
      return (0, FI.jsxs)(fI.j, {
        waiting: "waiting" === mI,
        startsAt: iI,
        children: ["tdm" === pI && (0, FI.jsxs)(FI.Fragment, {
          children: [(0, FI.jsx)(fI.e, {
            label: rI(ZI.Blue),
            count: MI,
            cap: uI,
            mine: "Blue" === xI,
            style: hI("Blue", "tdm")
          }), (0, FI.jsx)(fI.k, {
            onPad: "" !== xI
          }), (0, FI.jsx)(fI.e, {
            label: rI(ZI.Red),
            count: wI,
            cap: uI,
            mine: "Red" === xI,
            style: hI("Red", "tdm")
          })]
        }), "ffa" === pI && (0, FI.jsx)(fI.g, {
          count: EI,
          max: gI
        })]
      })
    }));
    var TI = iI(12),
      dI = iI(2002),
      aI = iI(42262),
      OI = iI(42503),
      YI = iI(2821),
      RI = iI(1639),
      QI = iI(66854);
    const UI = (0, pI.memo)((function(II) {
      let {
        wire: JI,
        endsAt: iI,
        leaderboard: rI
      } = II;
      const {
        t: mI
      } = (0, PI.D)(), {
        isTouchScreen: EI
      } = (0, TI.o)(["isTouchScreen"]), [gI, wI] = (0, pI.useState)(null), [MI, uI] = (0, pI.useState)(null), {
        top: xI
      } = (0, OI.E)(MI, gI, EI);
      (0, QI.d)(gI, xI);
      const [, , kI, eI, , DI, LI, XI, HI, qI, hI] = JI, ZI = DI > 0 ? mI("cubeWarfareHud:firstTo", {
        target: DI
      }) : mI("cubeWarfareHud:timeLeft");
      return (0, FI.jsxs)("div", {
        ref: wI,
        className: "CubeWarfareScoreBarContainer",
        style: null === xI ? void 0 : {
          top: xI
        },
        children: [(0, FI.jsxs)("div", {
          ref: uI,
          className: "CubeWarfareScoreBar",
          children: ["tdm" === qI[0] && (0, FI.jsx)(zI, {
            myTeam: LI,
            redScore: qI[1],
            blueScore: qI[2],
            leaderboard: rI,
            target: "diamonds" === eI ? DI : 0,
            clock: (0, FI.jsx)(vI, {
              endsAt: iI,
              label: ZI
            })
          }), "ffa" === qI[0] && (0, FI.jsx)(BI, {
            myTeam: LI,
            myScore: HI,
            myRank: qI[1],
            playerCount: qI[2],
            leader: qI[3],
            second: qI[4],
            spectating: XI,
            target: DI,
            clock: (0, FI.jsx)(vI, {
              endsAt: iI,
              label: ZI
            })
          })]
        }), null !== hI && (0, FI.jsxs)(lI, {
          children: [(0, FI.jsx)("span", {
            children: mI("cubeWarfareHud:gungameKills", {
              kills: hI[0],
              target: DI
            })
          }), "" !== hI[2] && (0, FI.jsxs)(FI.Fragment, {
            children: [(0, FI.jsx)("span", {
              "aria-hidden": !0,
              children: "\xb7"
            }), (0, FI.jsx)("span", {
              children: mI("cubeWarfareHud:nextWeapon")
            }), (0, FI.jsx)("span", {
              className: "CubeWarfareScoreLineItem",
              children: (0, FI.jsx)(YI.e, {
                itemName: hI[2],
                amount: 0,
                gunTransform: "none"
              })
            })]
          })]
        }), null === hI && "diamonds" === eI && (0, FI.jsxs)(lI, {
          children: [(0, FI.jsx)("span", {
            className: "CubeWarfareScoreLineItem",
            children: (0, FI.jsx)(YI.e, {
              itemName: "Diamond",
              amount: 0
            })
          }), (0, FI.jsx)("span", {
            children: mI("cubeWarfareHud:collectDiamonds")
          })]
        }), null === hI && "diamonds" !== eI && "tdm" === kI && !XI && (0, FI.jsxs)(lI, {
          children: [(0, FI.jsx)("span", {
            children: mI("cubeWarfareHud:yourScore")
          }), (0, FI.jsx)("b", {
            children: HI
          })]
        })]
      })
    }));

    function lI(II) {
      let {
        children: JI
      } = II;
      return (0, FI.jsx)(RI.d, {
        level: 3,
        surface: "hud",
        className: "CubeWarfareScoreLine SmallTextBold",
        children: JI
      })
    }

    function vI(II) {
      let {
        endsAt: JI,
        label: iI
      } = II;
      const pI = (0, eI.i)(JI);
      return (0, FI.jsxs)(RI.d, {
        level: 3,
        className: "CubeWarfareClock",
        children: [(0, FI.jsx)("div", {
          className: xI()("CubeWarfareClockTime", {
            Urgent: pI < 60
          }),
          children: (0, eI.d)(pI)
        }), (0, FI.jsx)("div", {
          className: "CubeWarfareClockLabel",
          children: iI
        })]
      })
    }

    function zI(II) {
      const {
        t: JI
      } = (0, PI.D)(), iI = JI => II.leaderboard.filter((II => II[2] === JI)), pI = {
        team: "Red",
        name: JI(ZI.Red),
        score: II.redScore,
        members: iI("Red")
      }, rI = {
        team: "Blue",
        name: JI(ZI.Blue),
        score: II.blueScore,
        members: iI("Blue")
      }, [mI, EI] = "Blue" === II.myTeam ? [rI, pI] : [pI, rI], gI = (iI, pI) => (0, FI.jsxs)(RI.d, {
        level: 3,
        surface: "hud",
        className: xI()("CubeWarfareSide", pI, `Team-${iI.team}`, {
          Mine: iI.team === II.myTeam
        }),
        style: hI(iI.team, "tdm"),
        children: [iI.team === II.myTeam && (0, FI.jsx)("span", {
          className: "CubeWarfareYouTag",
          children: JI("shootingOverlays:you")
        }), (0, FI.jsx)("div", {
          className: "CubeWarfareHeads",
          children: iI.members.map((II => {
            let [JI, , , , , , iI] = II;
            return (0, FI.jsx)("span", {
              className: xI()("CubeWarfareHead", {
                Dead: !iI
              }),
              children: (0, FI.jsx)(LI.b, {
                playerId: JI
              })
            }, JI)
          }))
        }), (0, FI.jsxs)("div", {
          className: "CubeWarfareSideText",
          children: [(0, FI.jsx)("div", {
            className: "CubeWarfareSideName",
            children: (0, FI.jsx)("span", {
              className: "CubeWarfareSideLabel",
              children: iI.name
            })
          }), (0, FI.jsx)("div", {
            className: "CubeWarfareSideScore SmallTextBold",
            children: iI.score
          })]
        }), (0, FI.jsx)(IJ, {
          score: iI.score,
          target: II.target
        })]
      });
      return (0, FI.jsxs)(FI.Fragment, {
        children: [gI(mI, "Left"), II.clock, gI(EI, "Right")]
      })
    }

    function BI(II) {
      var JI;
      const {
        t: iI
      } = (0, PI.D)(), pI = (0, LI.j)(), rI = null !== (JI = II.second) && void 0 !== JI ? JI : II.spectating || II.playerCount > 1 ? II.leader : null;
      return (0, FI.jsxs)(FI.Fragment, {
        children: [!II.spectating && (0, FI.jsxs)(RI.d, {
          level: 3,
          surface: "hud",
          className: xI()("CubeWarfareSide", "Left", "Mine", "Ffa"),
          style: {
            "--team": (0, XI.yb)(II.myTeam)
          },
          children: [(0, FI.jsx)("span", {
            className: "CubeWarfareYouTag",
            children: iI("shootingOverlays:you")
          }), (0, FI.jsxs)("div", {
            className: "CubeWarfareSideText",
            children: [(0, FI.jsx)("div", {
              className: "CubeWarfareSideName",
              children: (0, FI.jsx)("span", {
                className: "CubeWarfareSideLabel",
                children: iI("cubeWarfareHud:rank", {
                  rank: II.myRank
                })
              })
            }), (0, FI.jsx)("div", {
              className: "CubeWarfareSideScore SmallTextBold",
              children: II.myScore
            })]
          }), (0, FI.jsx)(IJ, {
            score: II.myScore,
            target: II.target
          })]
        }), II.clock, null !== rI && (0, FI.jsxs)(RI.d, {
          level: 3,
          surface: "hud",
          className: xI()("CubeWarfareSide", "Right", "Ffa"),
          children: [(0, FI.jsxs)("div", {
            className: "CubeWarfareSideText",
            children: [(0, FI.jsxs)("div", {
              className: "CubeWarfareSideName",
              children: [(0, FI.jsx)("span", {
                className: "CubeWarfareSideLabel",
                children: null !== II.second ? iI("cubeWarfareHud:second") : iI("cubeWarfareHud:leader")
              }), (0, FI.jsx)("span", {
                className: "CubeWarfareSideWho",
                children: pI(rI[1])
              })]
            }), (0, FI.jsx)("div", {
              className: "CubeWarfareSideScore SmallTextBold",
              children: rI[2]
            })]
          }), (0, FI.jsx)(IJ, {
            score: rI[2],
            target: II.target
          })]
        })]
      })
    }

    function IJ(II) {
      let {
        score: JI,
        target: iI
      } = II;
      return (0, FI.jsx)("div", {
        className: xI()("CubeWarfareStrip", {
          Progress: iI > 0
        }),
        children: iI > 0 && (0, FI.jsx)("i", {
          style: {
            transform: `scaleX(${Math.min(1,JI/iI)})`
          }
        })
      })
    }
    var JJ = iI(42458);
    const iJ = (0, pI.memo)((function(II) {
      let {
        wire: JI
      } = II;
      const {
        isTouchScreen: iI
      } = (0, TI.o)(["isTouchScreen"]);
      return iI ? (0, FI.jsx)("div", {
        className: "CubeWarfarePerkColumnTouch",
        children: (0, FI.jsx)(pJ, {
          wire: JI,
          touch: !0
        })
      }) : (0, FI.jsx)(JJ.f, {
        placement: "bottomLeft",
        children: (0, FI.jsx)(pJ, {
          wire: JI
        })
      })
    }));

    function pJ(II) {
      let {
        wire: JI,
        touch: iI = !1
      } = II;
      const {
        t: pI
      } = (0, PI.D)(), rI = JI[11], mI = JI[12], EI = mI.findIndex((II => {
        let [, JI] = II;
        return rI < JI
      }));
      return (0, FI.jsxs)("div", {
        className: "CubeWarfarePerkColumn",
        children: [(0, FI.jsxs)("div", {
          className: "CubeWarfarePerkPoints SmallTextBold",
          children: [(0, FI.jsx)(kI.d, {
            name: "crosshairs"
          }), rI]
        }), mI.map(((II, JI) => {
          let [gI, wI, MI, uI, eI] = II;
          const PI = rI >= wI,
            DI = 0 === JI ? 0 : mI[JI - 1][1],
            LI = PI ? 1 : JI === EI ? Math.max(0, (rI - DI) / (wI - DI)) : 0;
          return (0, FI.jsxs)("div", {
            className: xI()("CubeWarfarePerk", {
              Active: eI,
              Reached: PI,
              Next: JI === EI
            }),
            children: [(0, FI.jsxs)(RI.d, {
              level: 3,
              surface: "hud",
              className: "CubeWarfarePerkTile",
              children: [!PI && (0, FI.jsx)("div", {
                className: "CubeWarfarePerkFill",
                style: {
                  transform: `scaleY(${LI})`
                }
              }), (0, FI.jsx)(kI.d, {
                name: uI || "lock"
              })]
            }), (0, FI.jsxs)("div", {
              className: "CubeWarfarePerkText SmallTextBold",
              children: [(0, FI.jsx)("span", {
                className: "CubeWarfarePerkName",
                children: MI || pI("cubeWarfareHud:tier", {
                  tier: gI
                })
              }), (0, FI.jsxs)("small", {
                children: [PI && pI(eI ? "cubeWarfareHud:active" : "cubeWarfareHud:noPerk"), !PI && !iI && pI("cubeWarfareHud:toGo", {
                  count: wI - rI
                }), !PI && iI && (0, FI.jsxs)(FI.Fragment, {
                  children: [(0, FI.jsx)(kI.d, {
                    name: "crosshairs"
                  }), " ", wI]
                })]
              })]
            })]
          }, gI)
        }))]
      })
    }
    var rJ = iI(66865);
    const mJ = ["", "", "cubeWarfareHud:doubleKill", "cubeWarfareHud:tripleKill", "cubeWarfareHud:quadKill", "cubeWarfareHud:rampage"];

    function EJ(II) {
      let {
        store: JI
      } = II;
      const iI = uJ((0, CI.h)(JI, "kill"), 2500),
        pI = (0, LI.j)();
      return iI ? (0, FI.jsx)(wJ, {
        victimName: pI(iI.wire[2]),
        headshot: iI.wire[4],
        killsThisLife: iI.wire[5],
        gold: iI.wire[6]
      }, iI.seq) : null
    }

    function gJ(II) {
      let {
        store: JI
      } = II;
      const iI = uJ((0, CI.h)(JI, "tier"), 3500);
      return iI ? (0, FI.jsx)(MJ, {
        tier: iI.wire[1],
        perk: iI.wire[2],
        icon: iI.wire[3]
      }, iI.seq) : null
    }

    function wJ(II) {
      let {
        victimName: JI,
        headshot: iI,
        killsThisLife: pI,
        gold: rI
      } = II;
      const {
        t: mI
      } = (0, PI.D)(), EI = mJ[Math.min(pI, mJ.length - 1)];
      return (0, FI.jsxs)("div", {
        className: "CubeWarfareKillPop",
        children: [EI && (0, FI.jsx)("div", {
          className: "CubeWarfareMultiKill SmallTextBold",
          children: mI(EI)
        }), (0, FI.jsxs)(RI.d, {
          level: 3,
          surface: "hud",
          className: "CubeWarfareKillLine SmallTextBold",
          children: [(0, FI.jsx)("span", {
            className: "CubeWarfareKillTag",
            children: mI("cubeWarfareHud:eliminated")
          }), (0, FI.jsx)("span", {
            className: "CubeWarfareKillName",
            children: JI
          })]
        }), (0, FI.jsxs)("div", {
          className: "CubeWarfareKillRewards",
          children: [rI > 0 && (0, FI.jsxs)(RI.d, {
            as: "span",
            level: 3,
            surface: "hud",
            className: "CubeWarfareReward Gold SmallTextBold",
            children: [`+${rI}`, (0, FI.jsx)(kI.d, {
              name: "coins",
              className: "CubeWarfareCoin"
            })]
          }), iI && (0, FI.jsxs)(RI.d, {
            as: "span",
            level: 3,
            surface: "hud",
            className: "CubeWarfareReward Headshot SmallTextBold",
            children: [(0, FI.jsx)(kI.d, {
              name: "crosshairs"
            }), mI("shootingOverlays:headshot")]
          })]
        })]
      })
    }

    function MJ(II) {
      let {
        tier: JI,
        perk: iI,
        icon: pI
      } = II;
      const {
        t: rI
      } = (0, PI.D)();
      return (0, FI.jsxs)(RI.d, {
        level: 3,
        surface: "hud",
        className: "CubeWarfareTierBanner",
        children: [(0, FI.jsx)(RI.d, {
          level: 3,
          className: "CubeWarfareTierIcon",
          children: (0, FI.jsx)(kI.d, {
            name: pI || "crosshairs"
          })
        }), (0, FI.jsxs)("div", {
          children: [(0, FI.jsx)("div", {
            className: "CubeWarfareTierTitle",
            children: rI("cubeWarfareHud:tierReached", {
              tier: JI
            })
          }), (0, FI.jsx)("div", {
            className: "CubeWarfareTierPerk SmallTextBold",
            children: iI ? rI("cubeWarfareHud:perkActive", {
              perk: iI
            }) : rI("cubeWarfareHud:noPerk")
          })]
        })]
      })
    }

    function uJ(II, JI) {
      return (0, rJ.c)(II ? II.at + JI : 0), II && performance.now() - II.at < JI ? II : null
    }
    var xJ = iI(4376);

    function kJ() {
      var II, JI;
      const iI = null === (II = (0, xJ.m)("currencyAmounts")) || void 0 === II || null === (JI = II.gold) || void 0 === JI ? void 0 : JI.amount,
        [rI, mI] = (0, pI.useState)(0),
        EI = (0, pI.useRef)(iI);
      return (0, pI.useEffect)((() => {
        void 0 !== iI && void 0 !== EI.current && iI > EI.current && mI((II => II + 1)), EI.current = iI
      }), [iI]), void 0 === iI ? null : (0, FI.jsx)(JJ.f, {
        placement: "statBars",
        children: (0, FI.jsxs)(RI.d, {
          level: 3,
          surface: "hud",
          className: xI()("CubeWarfareWallet SmallTextBold", {
            Bump: rI > 0
          }),
          children: [(0, FI.jsx)(kI.d, {
            name: "coins",
            className: "CubeWarfareCoin"
          }), iI]
        }, rI)
      })
    }

    function eJ(II) {
      let {
        endsAt: JI
      } = II;
      return 0 === JI ? null : (0, FI.jsx)(DJ, {
        endsAt: JI
      }, JI)
    }

    function PJ(II) {
      let {
        endsAt: JI
      } = II;
      return (0, rJ.c)(JI), JI <= performance.now() ? null : (0, FI.jsx)("div", {
        className: "CubeWarfareProtectionEdge"
      })
    }

    function DJ(II) {
      let {
        endsAt: JI
      } = II;
      const {
        t: iI
      } = (0, PI.D)(), [rI] = (0, pI.useState)((() => Math.max(0, JI - performance.now())));
      return (0, rJ.c)(JI), JI <= performance.now() ? null : (0, FI.jsxs)(RI.d, {
        level: 3,
        surface: "hud",
        className: "CubeWarfareProtection",
        children: [(0, FI.jsx)(kI.d, {
          name: "shield-halved",
          className: "CubeWarfareProtectionIcon"
        }), (0, FI.jsxs)("div", {
          className: "CubeWarfareProtectionText SmallTextBold",
          children: [iI("cubeWarfareHud:spawnProtected"), (0, FI.jsx)("small", {
            children: iI("cubeWarfareHud:spawnProtectedHint")
          })]
        }), (0, FI.jsx)("div", {
          className: "CubeWarfareProtectionDrain",
          style: {
            "--cubeWarfareDrainMs": `${rI}ms`
          }
        })]
      })
    }
    var LJ = iI(66856),
      XJ = iI(2648);
    const HJ = II => {
      var JI;
      const iI = null === (JI = II.attributes.customAttributes) || void 0 === JI ? void 0 : JI.shotsLeft;
      return "number" === typeof iI && II.clipSize ? (0, FI.jsx)(qJ, {
        item: II,
        shotsLeft: iI,
        clipSize: II.clipSize
      }) : null
    };

    function qJ(II) {
      let {
        item: JI,
        shotsLeft: iI,
        clipSize: rI
      } = II;
      const {
        t: mI
      } = (0, PI.D)(), EI = function(II, JI, iI) {
        const [rI, mI] = (0, pI.useState)(null), EI = (0, pI.useRef)(II), gI = (0, pI.useRef)(0);
        return (0, dI.d)("middleScreenBarInitiate", (II => {
          let {
            duration: iI
          } = II;
          iI >= 400 && EI.current < JI && mI({
            key: ++gI.current,
            ms: iI
          })
        })), (0, dI.d)("middleScreenBarRemove", (() => {
          mI(null)
        })), (0, pI.useEffect)((() => {
          const JI = II > EI.current;
          EI.current = II, JI && mI(null)
        }), [II]), (0, pI.useEffect)((() => {
          mI(null)
        }), [iI]), (0, pI.useEffect)((() => {
          if (!rI) return;
          const II = window.setTimeout((() => {
            mI(null)
          }), rI.ms);
          return () => {
            window.clearTimeout(II)
          }
        }), [rI]), rI
      }(iI, rI, JI.instance), gI = iI <= Math.ceil(.25 * rI);
      return (0, FI.jsx)(JJ.f, {
        placement: "statBars",
        children: (0, FI.jsxs)(RI.d, {
          level: 3,
          surface: "hud",
          className: xI()("CubeWarfareAmmo", {
            Low: gI,
            Reloading: null !== EI
          }),
          children: [null === EI && (0, FI.jsxs)(FI.Fragment, {
            children: [(0, FI.jsx)("span", {
              className: "CubeWarfareAmmoMag SmallTextBold",
              children: iI
            }), (0, FI.jsx)("span", {
              className: "CubeWarfareAmmoClip SmallTextBold",
              children: `/ ${rI}`
            })]
          }), null !== EI && (0, FI.jsxs)("span", {
            className: "CubeWarfareAmmoReloading SmallTextBold",
            children: [mI("cubeWarfareHud:reloading"), (0, FI.jsx)("i", {
              className: "CubeWarfareAmmoReloadBar",
              style: {
                "--cubeWarfareReloadMs": `${EI.ms}ms`
              }
            }, EI.key)]
          }), (0, FI.jsx)("span", {
            className: "CubeWarfareAmmoGun",
            children: (0, FI.jsx)(YI.e, {
              itemName: JI.name,
              amount: 0,
              gunTransform: "none"
            })
          }), gI && null === EI && (0, FI.jsx)(XJ.d, {
            noaAction: "ReloadGun",
            className: "CubeWarfareAmmoKey",
            padHidesKey: !0
          })]
        })
      })
    }

    function hJ(II) {
      let {
        store: JI
      } = II;
      const iI = (0, CI.h)(JI, "hud"),
        rI = (0, CI.h)(JI, "leaderboard"),
        mI = (0, LI.i)();
      ! function(II) {
        (0, pI.useEffect)((() => {
          const JI = (0, aI.s)({
              headshot: (JI, iI) => {
                var pI;
                const rI = performance.now(),
                  mI = II.get("killfeed").findLast((II => {
                    let {
                      at: pI,
                      wire: mI
                    } = II;
                    return mI[0] === JI && mI[1] === iI && rI - pI < 3e3
                  }));
                return null !== (pI = null === mI || void 0 === mI ? void 0 : mI.wire[3]) && void 0 !== pI && pI
              },
              streakLabel: II => `\xd7${II}`
            }),
            iI = (0, aI.p)(HJ);
          return () => {
            JI(), iI()
          }
        }), [II])
      }(JI);
      const EI = iI.wire;
      if (!EI || "match" !== EI[1] || mI) return null;
      const gI = !EI[7];
      return (0, FI.jsxs)("div", {
        className: "CubeWarfareHud",
        children: [(0, FI.jsx)(UI, {
          wire: EI,
          endsAt: iI.endsAt,
          leaderboard: rI
        }), gI && (0, FI.jsxs)(FI.Fragment, {
          children: [(0, FI.jsx)(iJ, {
            wire: EI
          }), (0, FI.jsx)(ZJ, {
            store: JI,
            protectionEndsAt: iI.spawnProtectionEndsAt
          }), (0, FI.jsx)(kJ, {}), (0, FI.jsx)(PJ, {
            endsAt: iI.spawnProtectionEndsAt
          })]
        })]
      })
    }

    function ZJ(II) {
      let {
        store: JI,
        protectionEndsAt: iI
      } = II;
      const {
        isTouchScreen: pI
      } = (0, TI.o)(["isTouchScreen"]), rI = (0, dI.h)("aimingOverlay", "none"), mI = (0, FI.jsx)(eJ, {
        endsAt: iI
      }), EI = (0, FI.jsx)(gJ, {
        store: JI
      }), gI = (0, FI.jsx)(EJ, {
        store: JI
      });
      if (!pI) return (0, FI.jsxs)(LJ.e, {
        place: "OverHotbar",
        children: [mI, EI, gI]
      });
      const wI = "sniper" === rI;
      return (0, FI.jsxs)(FI.Fragment, {
        children: [(0, FI.jsxs)(LJ.e, {
          place: "AboveCrosshair",
          hidden: wI,
          children: [mI, gI]
        }), (0, FI.jsx)(LJ.e, {
          place: "BelowCrosshair",
          hidden: wI,
          children: EI
        })]
      })
    }
    var KJ = iI(66872),
      yJ = iI(453),
      cJ = iI(1429),
      nJ = iI(2008),
      CJ = iI(66880),
      FJ = iI(66868);

    function NJ(II) {
      var JI;
      let {
        store: iI,
        variation: pI,
        state: rI
      } = II;
      const {
        t: mI
      } = (0, PI.D)(), EI = (0, CI.h)(iI, "death"), gI = (0, CI.h)(iI, "leaderboard"), wI = (0, LI.j)(), MI = (0, FJ.i)(EI, rI.alive), [, uI, xI, eI, DI, XI, hI, ZI, KI] = null !== MI && void 0 !== MI ? MI : [], yI = "player" === uI && "" !== xI, cI = null === (JI = gI.find((II => II[0] === xI))) || void 0 === JI ? void 0 : JI[2];
      return (0, FI.jsxs)("div", {
        className: "ShootingDeathCard MatchDeathCard",
        style: {
          "--team": yI && cI ? qI(cI, pI) : void 0
        },
        children: [(0, FI.jsx)(CJ.d, {
          killerId: yI && null !== xI && void 0 !== xI ? xI : null,
          eyebrow: yI && mI(`${HI}killedBy`),
          title: yI ? wI(null !== eI && void 0 !== eI ? eI : "") : mI(AJ(uI)),
          detail: DI && (0, FI.jsxs)(FI.Fragment, {
            children: [(0, FI.jsx)("span", {
              className: "ShootingDeathGun",
              children: (0, FI.jsx)(YI.e, {
                itemName: DI,
                amount: 0,
                gunTransform: "none"
              })
            }), (0, FI.jsx)("span", {
              children: DI
            }), XI && (0, FI.jsxs)("span", {
              className: "ShootingDeathHeadshot",
              children: [(0, FI.jsx)(kI.d, {
                name: "crosshairs"
              }), " ", mI(`${HI}headshot`)]
            })]
          }),
          state: rI
        }), MI && (0, FI.jsxs)("div", {
          className: "ShootingDeathLife",
          children: [(0, FI.jsx)(LI.f, {
            surface: "card",
            value: String(hI),
            label: mI(`${HI}killsThisLife`)
          }), (0, FI.jsx)(LI.f, {
            surface: "card",
            icon: (0, FI.jsx)(kI.d, {
              name: "crosshairs"
            }),
            value: String(ZI),
            label: mI(`${HI}streakPoints`)
          }), (0, FI.jsx)(LI.f, {
            surface: "card",
            icon: (0, FI.jsx)(kI.d, {
              name: "coins"
            }),
            value: `+${KI}`,
            label: mI(`${HI}goldEarned`),
            gold: !0
          })]
        }), (0, FI.jsxs)("div", {
          className: "ShootingDeathActions",
          children: [(0, FI.jsx)(nJ.g, {
            className: "ShootingDeathLoadout",
            onClick: () => {
              cJ.b.openPage(yJ.r.SHOP)
            },
            touchPressOn: "pointerup",
            children: (0, FI.jsxs)("span", {
              className: "ShootingDeathLoadoutText",
              children: [mI(`${HI}changeLoadout`), (0, FI.jsx)(XJ.d, {
                noaAction: "OpenShop",
                padHidesKey: !0
              })]
            })
          }), (0, FI.jsx)("div", {
            className: "ShootingDeathStatus FullyFancyText",
            children: rI.status
          })]
        })]
      })
    }

    function AJ(II) {
      switch (II) {
        case "self":
          return `${HI}diedSelf`;
        case "void":
          return `${HI}diedVoid`;
        default:
          return "respawnPage:youDied"
      }
    }
    var VJ = iI(2734);
    const bJ = [1, 0, 2],
      WJ = [`${HI}place1`, `${HI}place2`, `${HI}place3`],
      GJ = [`${HI}place1Short`, `${HI}place2Short`, `${HI}place3Short`],
      jJ = {
        streak: `${HI}reasonTimeUp_streak`,
        diamonds: `${HI}reasonTimeUp_diamonds`,
        kills: `${HI}reasonTimeUp_kills`
      },
      oJ = {
        streak: null,
        diamonds: `${HI}reasonTarget_diamonds`,
        kills: `${HI}reasonTarget_kills`
      };

    function fJ(II) {
      let {
        store: JI
      } = II;
      const iI = (0, CI.h)(JI, "roundEnd"),
        pI = (0, CI.h)(JI, "hud").wire,
        rI = (0, VJ.n)("localPlayerAlive"),
        mI = (0, eI.i)(iI.lobbyAt),
        EI = (0, LI.i)();
      return "roundEnd" !== iI.wire[0] || !pI || !rI || mI <= 0 || EI ? null : (0, FI.jsx)(sJ, {
        wire: iI.wire,
        hud: pI,
        lobbyAt: iI.lobbyAt,
        secondsLeft: mI
      }, iI.lobbyAt)
    }
    const sJ = (0, pI.memo)((function(II) {
      let {
        wire: JI,
        hud: iI,
        lobbyAt: rI,
        secondsLeft: mI
      } = II;
      const {
        t: EI
      } = (0, PI.D)(), [gI] = (0, pI.useState)((() => Math.max(0, rI - performance.now()))), wI = (0, LI.j)(), [, MI, uI, eI, , DI, XI, qI, KI, yI, , cI, CI, NI, AI, VI, bI, WI] = JI, [, , GI, jI, , oI, fI, sI] = iI, tI = "tdm" === GI, SI = II => II === fI ? EI(`${HI}teamYours`, {
        team: EI(ZI[II])
      }) : EI(ZI[II]);
      return (0, FI.jsxs)("div", {
        className: xI()("ShootingResults", "win" === MI ? "Won" : "Lost"),
        style: {
          "--lobbyMs": `${WI}ms`,
          "--lobbyElapsedMs": `${Math.max(0,WI-gI)}ms`
        },
        children: [(0, FI.jsx)(LI.d, {
          children: tJ(EI, JI, tI, sI, wI)
        }), (0, FI.jsxs)("div", {
          className: "ShootingResultsScore FullyFancyText",
          children: [tI && (0, FI.jsxs)(FI.Fragment, {
            children: [(0, FI.jsx)("span", {
              className: "ShootingResultsTeam",
              children: SI("Red")
            }), (0, FI.jsx)("b", {
              style: hI("Red", "tdm"),
              children: qI
            }), (0, FI.jsx)("span", {
              className: "ShootingResultsDash",
              children: "\u2013"
            }), (0, FI.jsx)("b", {
              style: hI("Blue", "tdm"),
              children: KI
            }), (0, FI.jsx)("span", {
              className: "ShootingResultsTeam",
              children: SI("Blue")
            })]
          }), !tI && ("win" === MI || "" !== DI) && (0, FI.jsxs)(FI.Fragment, {
            children: [(0, FI.jsx)("span", {
              className: "ShootingResultsTeam",
              children: "win" === MI ? EI(`${HI}youWonWith`) : EI(`${HI}playerWonWith`, {
                name: wI(DI)
              })
            }), (0, FI.jsx)("b", {
              style: hI(eI, "ffa"),
              children: yI
            })]
          })]
        }), (0, FI.jsx)("div", {
          className: "ShootingResultsWhy SmallTextBold",
          children: SJ(EI, XI, tI, nI(jI), oI)
        }), cI.length > 0 && (0, FI.jsx)("div", {
          className: "ShootingResultsPodium",
          children: bJ.filter((II => II < cI.length)).map((II => (0, FI.jsx)(TJ, {
            entry: cI[II],
            place: II,
            mvp: cI[II][0] === CI,
            tdm: tI
          }, II)))
        }), !sI && (0, FI.jsxs)("div", {
          className: "ShootingResultsYou",
          children: [(0, FI.jsx)(LI.f, {
            surface: "hud",
            value: String(NI),
            label: EI(`${HI}kills`)
          }), (0, FI.jsx)(LI.f, {
            surface: "hud",
            value: String(AI),
            label: EI(`${HI}deaths`)
          }), (0, FI.jsx)(LI.f, {
            surface: "hud",
            icon: (0, FI.jsx)(kI.d, {
              name: "crosshairs"
            }),
            value: String(VI),
            label: EI(`${HI}bestStreak`)
          }), (0, FI.jsx)(LI.f, {
            surface: "hud",
            icon: (0, FI.jsx)(kI.d, {
              name: "coins"
            }),
            value: `+${bI}`,
            label: EI(`${HI}goldEarned`),
            gold: !0
          })]
        }), (0, FI.jsxs)("div", {
          className: "ShootingResultsNext SmallTextBold",
          children: [(0, FI.jsx)("span", {
            children: EI(`${HI}backToLobby`, {
              seconds: String(mI)
            })
          }), (0, FI.jsx)("span", {
            className: "ShootingResultsBar",
            children: (0, FI.jsx)("i", {})
          })]
        })]
      })
    }));

    function tJ(II, JI, iI, pI, rI) {
      const [, mI, EI, gI, , wI] = JI;
      return pI && iI ? II(`${HI}teamWins`, {
        team: yI(gI) ? II(ZI[gI]) : gI
      }) : pI ? "" === wI ? II(`${HI}matchOver`) : II(`${HI}playerWins`, {
        name: rI(wI)
      }) : "win" === mI ? II(`${HI}victory`) : iI || 0 === EI ? II(`${HI}defeat`) : EI <= WJ.length ? II(WJ[EI - 1]) : II(`${HI}placeNth`, {
        place: String(EI)
      })
    }

    function SJ(II, JI, iI, pI, rI) {
      switch (JI) {
        case "timeUp":
          return II(jJ[pI]);
        case "target": {
          const JI = oJ[pI];
          return JI && rI > 0 ? II(JI, {
            target: String(rI)
          }) : II(`${HI}reasonTarget`)
        }
        case "lastTeam":
          return II(iI ? `${HI}reasonLastTeam` : `${HI}reasonLastPlayer`)
      }
    }

    function TJ(II) {
      let {
        entry: JI,
        place: iI,
        mvp: pI,
        tdm: rI
      } = II;
      const {
        t: mI
      } = (0, PI.D)(), EI = (0, LI.j)(), [gI, wI, MI, uI, eI] = JI, DI = (0, LI.h)();
      return (0, FI.jsxs)(RI.d, {
        level: 3,
        surface: "page",
        className: xI()("ShootingPodiumCard", `Place${iI+1}`, {
          Mvp: pI,
          Mine: gI === DI,
          Team: rI
        }),
        style: rI ? hI(MI, "tdm") : void 0,
        children: [pI && (0, FI.jsx)("span", {
          className: "ShootingPodiumCrown",
          children: (0, FI.jsx)(kI.d, {
            name: "crown"
          })
        }), (0, FI.jsx)("div", {
          className: "ShootingPodiumHead",
          children: (0, FI.jsx)(LI.b, {
            playerId: gI
          })
        }), (0, FI.jsxs)("div", {
          className: "ShootingPodiumPlace SmallTextBold",
          children: [mI(GJ[iI]), pI && ` \xb7 ${mI(`${HI}mvp`)}`]
        }), (0, FI.jsx)("div", {
          className: "ShootingPodiumName SmallTextBold",
          children: EI(wI)
        }), (0, FI.jsx)("div", {
          className: "ShootingPodiumStats SmallTextBold",
          children: mI(`${HI}podiumStats`, {
            kills: String(uI),
            score: String(eI)
          })
        })]
      })
    }

    function dJ(II) {
      var JI, iI;
      let {
        store: rI,
        variation: mI
      } = II;
      const gI = "lobby" !== (null !== (JI = null === (iI = (0, CI.h)(rI, "hud").wire) || void 0 === iI ? void 0 : iI[1]) && void 0 !== JI ? JI : "lobby");
      return (0, KJ.e)(gI), (0, pI.useEffect)((() => (0, EI.P)((II => (0, FI.jsx)(NJ, {
        store: rI,
        variation: mI,
        state: II
      })))), [rI, mI]), (0, FI.jsx)(fJ, {
        store: rI
      })
    }

    function aJ(II) {
      return (0, FI.jsxs)(FI.Fragment, {
        children: [(0, FI.jsx)(hJ, {
          ...II
        }), (0, FI.jsx)(dJ, {
          ...II
        }), (0, FI.jsx)(tI, {
          ...II
        })]
      })
    }
    const OJ = "CubeWarfareUi",
      YJ = "CubeWarfareFfa",
      RJ = function(II, JI, iI, mI) {
        let {
          localPlayerId: uI
        } = mI;
        const xI = new jI,
          kI = "tdm" === iI ? "tdm" : "ffa";
        let eI = null,
          PI = null,
          DI = null;
        return {
          onCreate: II => {
            document.body.classList.add(OJ), document.body.classList.toggle(YJ, "ffa" === kI), PI = new wI.c(II, uI), DI = (0, MI.g)(II), eI = (0, EI.S)((0, pI.createElement)(pI.Fragment, null, (0, pI.createElement)(gI.e, {
              controller: PI
            }), (0, pI.createElement)(aJ, {
              store: xI,
              votes: DI,
              variation: kI
            })), {
              content: (0, pI.createElement)(VI, {
                store: xI,
                variation: kI
              })
            })
          },
          onClose: () => {
            var II, JI, iI;
            document.body.classList.remove(OJ, YJ), null === (II = eI) || void 0 === II || II(), eI = null, null === (JI = PI) || void 0 === JI || JI.dispose(), PI = null, null === (iI = DI) || void 0 === iI || iI.dispose(), DI = null
          },
          onAfterRender: (II, JI) => {
            var iI;
            null === (iI = PI) || void 0 === iI || iI.frame(JI.cameraHeading)
          },
          onReceivedMessageFromServer: (II, JI) => {
            if (xI.jx(II, JI), II === rI) {
              var iI;
              const II = xI.get("lobby").wire;
              null === (iI = DI) || void 0 === iI || iI.onCards("lobby" === II[0] ? II[9] : [])
            }
          }
        }
      }
  },
  67139: (II, JI, iI) => {
    iI.d(JI, {
      e: () => mI
    });
    var pI = iI(66),
      rI = iI(1453);
    const mI = (0, pI.memo)((function(II) {
      let {
        controller: JI
      } = II;
      return (0, rI.jsxs)("div", {
        className: "DamageFeedback",
        ref: JI.bindElement,
        children: [(0, rI.jsx)("div", {
          className: "DamageFeedbackLow",
          children: (0, rI.jsx)("div", {
            className: "DamageFeedbackShade"
          })
        }), (0, rI.jsx)("div", {
          className: "DamageFeedbackArcs"
        })]
      })
    }))
  },
  67137: (II, JI, iI) => {
    iI.d(JI, {
      c: () => MI
    });
    var pI = iI(4389),
      rI = iI(19);
    const mI = "DamageFeedbackArcsShown",
      EI = "DamageFeedbackLowShown",
      gI = .45,
      wI = .2;
    class MI {
      constructor(II, JI) {
        let {
          arcs: iI = !0,
          edgeGlow: pI = !0,
          lowHealthShade: mI = !0,
          enabled: EI = !0
        } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        this.api = II, this.localPlayerId = JI, this.root = null, this.lowLayer = null, this.arcLayer = null, this.arcs = [], this.flashes = [], this.lastHealthPool = null, this.lastDrop = {
          frac: 0,
          at: -1 / 0
        }, this.maxHealth = null, this.am = 1, this.dead = !1, this.enabled = void 0, this.parts = void 0, this.cameraHeading = 0, this.token = void 0, this.readHealth = NaN, this.readShield = NaN, this.readMaxHealth = NaN, this.readWatching = void 0, this.bindElement = II => {
          var JI, iI;
          this.clearHits(), this.root = II, this.lowLayer = null !== (JI = null === II || void 0 === II ? void 0 : II.querySelector(".DamageFeedbackLow")) && void 0 !== JI ? JI : null, this.arcLayer = null !== (iI = null === II || void 0 === II ? void 0 : II.querySelector(".DamageFeedbackArcs")) && void 0 !== iI ? iI : null, this.showRoot(), this.drawLow()
        }, this.parts = {
          arcs: iI,
          edgeGlow: pI,
          lowHealthShade: mI
        }, this.enabled = EI, this.token = rI.p.subscribe("damagedByOtherPlayer", (II => {
          let {
            direction: JI,
            Tm: iI
          } = II;
          this.onHurt(JI, iI)
        })), this.syncHealth(), this.showBodyClasses()
      }
      Iy(II) {
        II !== this.enabled && (this.enabled = II, this.showBodyClasses(), II || this.clearHits(), this.showRoot())
      }
      frame(II) {
        this.syncHealth(), this.cameraHeading = II;
        for (const JI of this.arcs) this.drawArcAngle(JI)
      }
      dispose() {
        rI.p.unsubscribe(this.token), this.clearHits(), document.body.classList.remove(mI, EI)
      }
      showBodyClasses() {
        document.body.classList.toggle(mI, this.enabled && this.parts.arcs), document.body.classList.toggle(EI, this.enabled && this.parts.lowHealthShade)
      }
      showRoot() {
        this.root && (this.root.style.display = this.enabled ? "" : "none")
      }
      syncHealth() {
        var II;
        const JI = this.api.getClientOption(this.localPlayerId, "_spectatorHud"),
          iI = null !== (II = null === JI || void 0 === JI ? void 0 : JI.watchingId) && void 0 !== II ? II : null;
        iI !== this.readWatching && (void 0 !== this.readWatching && (this.readHealth = NaN, this.lastHealthPool = null, this.lastDrop = {
          frac: 0,
          at: -1 / 0
        }, this.clearHits()), this.readWatching = iI);
        const rI = (0, pI.e)(JI, "_health", this.api.getClientOption(this.localPlayerId, "_health")),
          mI = (0, pI.e)(JI, "_shield", this.api.getClientOption(this.localPlayerId, "_shield")),
          EI = (0, pI.e)(JI, "_totalMaxHealth", this.api.getClientOption(this.localPlayerId, "_totalMaxHealth"));
        if (Object.is(rI, this.readHealth) && Object.is(mI, this.readShield) && Object.is(EI, this.readMaxHealth)) return;
        if (this.readHealth = rI, this.readShield = mI, this.readMaxHealth = EI, null === rI || void 0 === rI || !EI) return this.lastHealthPool = null, this.maxHealth = null, this.am = 1, this.dead = !1, void this.drawLow();
        const gI = rI + (null !== mI && void 0 !== mI ? mI : 0);
        if (null !== this.lastHealthPool && gI < this.lastHealthPool) {
          const II = performance.now(),
            JI = (this.lastHealthPool - gI) / EI;
          this.lastDrop = II - this.lastDrop.at < 300 ? {
            frac: this.lastDrop.frac + JI,
            at: this.lastDrop.at
          } : {
            frac: JI,
            at: II
          }
        }
        this.dead = rI <= 0, this.dead && this.clearHits(), this.lastHealthPool = gI, this.maxHealth = EI, this.am = rI > 0 ? rI / EI : 1, this.drawLow()
      }
      onHurt(II, JI) {
        if (this.syncHealth(), this.dead || !this.enabled) return;
        const iI = Math.min(1, this.takeDamageFrac(JI) / .3);
        null !== II && this.parts.arcs && this.showArc(II, iI), this.parts.edgeGlow && this.flashEdge(null === II ? null : II - this.cameraHeading, .4 + .6 * iI)
      }
      takeDamageFrac(II) {
        if (void 0 !== II && this.maxHealth) return II / this.maxHealth;
        if (performance.now() - this.lastDrop.at >= 300) return .12;
        const {
          frac: JI
        } = this.lastDrop;
        return this.lastDrop = {
          frac: 0,
          at: -1 / 0
        }, JI
      }
      drawLow() {
        if (!this.lowLayer || !this.parts.lowHealthShade) return;
        const II = xI((gI - this.am) / .25),
          JI = xI((wI - this.am) / .15000000000000002),
          iI = this.am < gI;
        this.lowLayer.classList.toggle("Active", iI), this.lowLayer.classList.toggle("Critical", this.am < wI), this.lowLayer.style.opacity = String(iI ? .55 + .3 * II + .15 * JI : 0)
      }
      showArc(II, JI) {
        var iI, pI;
        if (!this.arcLayer) return;
        let rI = this.arcs.find((JI => uI(JI.direction, II) < .6));
        if (!rI) {
          const JI = document.createElement("div");
          JI.className = "DamageFeedbackArc", JI.appendChild(document.createElement("div")).className = "DamageFeedbackArcBand", this.arcLayer.appendChild(JI), rI = {
            element: JI,
            direction: II,
            drawnAngle: null,
            fade: null,
            pop: null
          }, this.arcs.push(rI)
        }
        rI.direction = II, this.drawArcAngle(rI);
        const mI = rI.fade ? Number(getComputedStyle(rI.element).opacity) : 0;
        null === (iI = rI.fade) || void 0 === iI || iI.cancel(), null === (pI = rI.pop) || void 0 === pI || pI.cancel(), rI.element.style.opacity = "1";
        const EI = rI.element.animate([{
          opacity: mI
        }, {
          opacity: 1
        }], 144);
        rI.fade = EI, rI.pop = rI.element.animate([{
          scale: 1.1 + (1.16 - 1.1) * JI
        }, {
          scale: 1
        }], {
          duration: 160,
          easing: "cubic-bezier(0.2, 0.7, 0.3, 1)"
        });
        const gI = rI;
        EI.onfinish = () => {
          if (gI.fade !== EI) return;
          const II = gI.element.animate([{
            opacity: 1
          }, {
            opacity: 0
          }], {
            delay: 936,
            duration: 864,
            easing: "cubic-bezier(0.4, 0, 0.7, 1)",
            fill: "forwards"
          });
          II.startTime = EI.startTime, gI.fade = II, II.onfinish = () => {
            gI.fade === II && (gI.element.remove(), kI(this.arcs, gI))
          }
        }
      }
      drawArcAngle(II) {
        const JI = II.direction - this.cameraHeading;
        (null === II.drawnAngle || Math.abs(JI - II.drawnAngle) > .005) && (II.drawnAngle = JI, II.element.style.rotate = `${JI}rad`)
      }
      flashEdge(II, JI) {
        var iI, pI, rI;
        if (!this.root) return;
        let mI = this.flashes.find((JI => null === JI.angle || null === II ? JI.angle === II : uI(JI.angle, II) < .5));
        if (!mI) {
          const JI = document.createElement("div");
          JI.className = "DamageFeedbackFlash";
          const iI = JI.appendChild(document.createElement("div"));
          iI.className = "DamageFeedbackFlashGlow", this.root.insertBefore(JI, this.arcLayer), mI = {
            element: JI,
            glow: iI,
            angle: II,
            level: 0,
            animation: null
          }, this.flashes.push(mI)
        }
        const EI = null === (iI = mI.animation) || void 0 === iI || null === (pI = iI.effect) || void 0 === pI ? void 0 : pI.getComputedTiming().progress,
          gI = null === EI || void 0 === EI ? 0 : mI.level * (1 - EI);
        mI.level = Math.min(1, Math.max(JI, gI + .6 * JI)), mI.angle = II;
        const {
          x: wI,
          y: MI,
          rx: xI,
          ry: eI
        } = function(II, JI) {
          const iI = window.innerWidth,
            pI = window.innerHeight;
          if (null === II) return {
            x: iI / 2,
            y: pI / 2,
            rx: 0,
            ry: 0
          };
          const rI = Math.sin(II),
            mI = -Math.cos(II),
            EI = iI / 2 / Math.max(1e-6, Math.abs(rI)),
            gI = pI / 2 / Math.max(1e-6, Math.abs(mI)),
            wI = Math.min(EI, gI),
            MI = Math.round(iI / 2 + rI * wI),
            uI = Math.round(pI / 2 + mI * wI),
            xI = pI / 100 * (.85 + .25 * JI),
            kI = EI <= gI,
            eI = Math.round((kI ? 30 : 74) * xI),
            PI = Math.round((kI ? 58 : 26) * xI);
          return {
            x: MI,
            y: uI,
            rx: eI,
            ry: PI
          }
        }(II, mI.level), {
          style: PI
        } = mI.glow;
        mI.glow.classList.toggle("Everywhere", null === II), PI.setProperty("--glowX", `${wI}px`), PI.setProperty("--glowY", `${MI}px`), PI.setProperty("--glowRx", `${xI}px`), PI.setProperty("--glowRy", `${eI}px`), mI.element.style.transformOrigin = `${wI}px ${MI}px`, null === (rI = mI.animation) || void 0 === rI || rI.cancel();
        const DI = mI.element.animate([{
          opacity: 0,
          scale: .82,
          easing: "cubic-bezier(0.2, 0.8, 0.3, 1)"
        }, {
          opacity: mI.level,
          scale: 1,
          offset: .12,
          easing: "linear"
        }, {
          opacity: .8 * mI.level,
          offset: .38,
          easing: "cubic-bezier(0.4, 0, 0.7, 1)"
        }, {
          opacity: 0,
          scale: .92
        }], {
          duration: 520 + 180 * mI.level
        });
        mI.animation = DI;
        const LI = mI;
        DI.onfinish = () => {
          LI.animation === DI && (LI.element.remove(), kI(this.flashes, LI))
        }
      }
      clearHits() {
        for (const pI of this.arcs) {
          var II, JI;
          null === (II = pI.fade) || void 0 === II || II.cancel(), pI.fade = null, null === (JI = pI.pop) || void 0 === JI || JI.cancel(), pI.element.remove()
        }
        this.arcs.length = 0;
        for (const pI of this.flashes) {
          var iI;
          null === (iI = pI.animation) || void 0 === iI || iI.cancel(), pI.element.remove()
        }
        this.flashes.length = 0
      }
    }

    function uI(II, JI) {
      return Math.abs(Math.atan2(Math.sin(II - JI), Math.cos(II - JI)))
    }

    function xI(II) {
      return Math.max(0, Math.min(1, II))
    }

    function kI(II, JI) {
      const iI = II.indexOf(JI); - 1 !== iI && II.splice(iI, 1)
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);