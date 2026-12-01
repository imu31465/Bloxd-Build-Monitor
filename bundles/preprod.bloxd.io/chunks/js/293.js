export const id = 293;
export const ids = [293];
export const modules = {
  41695: (FF, jF, pF) => {
    pF.d(jF, {
      c: () => oF
    });
    const HF = 1e3;

    function oF(FF, jF) {
      const pF = performance.now() + FF;
      return 0 !== jF && Math.abs(pF - jF) < HF ? jF : pF
    }
  },
  41691: (FF, jF, pF) => {
    pF.d(jF, {
      e: () => vF,
      i: () => WF
    });
    var HF = pF(23),
      oF = pF(1607);
    class vF {
      constructor(FF, jF) {
        this.sliceEvent = FF, this.slices = jF, this.seq = 0
      }
      get(FF) {
        return this.slices[FF]
      }
      set(FF, jF) {
        this.slices[FF] = jF, HF.l.Hq(this.sliceEvent(FF), jF, !0)
      }
      entry(FF) {
        return {
          seq: ++this.seq,
          at: performance.now(),
          wire: FF
        }
      }
    }

    function WF(FF, jF) {
      return (0, oF.b)(FF.sliceEvent(jF), (() => FF.get(jF)))
    }
  },
  42117: (FF, jF, pF) => {
    pF.r(jF), pF.d(jF, {
      default: () => ej
    });
    var HF = pF(51);
    const oF = "shootingLobby",
      vF = {
        Red: "#fc6464",
        Blue: "#4f94f1"
      };
    var WF = pF(3581),
      tF = pF(41943),
      KF = pF(41939),
      zF = pF(41681),
      CF = pF(1233),
      qF = pF.n(CF),
      gF = pF(1550),
      iF = pF(39019),
      lF = pF(1314),
      sF = pF(41686),
      ZF = pF(41688),
      yF = pF(362);
    const JF = "shootingOverlays:";

    function RF(FF, jF) {
      var pF;
      return "tdm" === jF && OF(FF) ? vF[FF] : null !== (pF = (0, yF.vb)(FF)) && void 0 !== pF ? pF : "#ffffff"
    }

    function DF(FF, jF) {
      return {
        "--team": RF(FF, jF)
      }
    }
    const hF = {
        Red: `${JF}teamRed`,
        Blue: `${JF}teamBlue`
      },
      bF = {
        diamonds: `${JF}mutation_diamonds`,
        explosives: `${JF}mutation_explosives`,
        gungame: `${JF}mutation_gungame`
      };

    function OF(FF) {
      return Object.hasOwn(vF, FF)
    }
    const YF = {
      normal: "streak",
      explosives: "streak",
      diamonds: "diamonds",
      gungame: "kills"
    };

    function XF(FF) {
      return YF[FF]
    }
    var QF = pF(41691),
      mF = pF(1429);
    const IF = ["Red", "Blue"],
      MF = {
        streak: `${JF}scoreIs_streak`,
        diamonds: `${JF}scoreIs_diamonds`,
        kills: `${JF}scoreIs_kills`
      };

    function TF(FF) {
      var jF;
      let {
        store: pF,
        variation: HF
      } = FF;
      const {
        t: oF
      } = (0, lF.C)(), vF = (0, QF.i)(pF, "leaderboard"), WF = (0, QF.i)(pF, "hud"), [, tF = "lobby", , KF = "normal", , , zF = "", , , CF = null] = null !== (jF = WF.wire) && void 0 !== jF ? jF : [], yF = (0, iF.h)("match" === tF ? WF.endsAt : 0), RF = (0, ZF.i)(), DF = "tdm" === HF, OF = "normal" === KF ? null : bF[KF], YF = "Blue" === zF ? [...IF].reverse() : IF, TF = FF => "tdm" !== (null === CF || void 0 === CF ? void 0 : CF[0]) ? 0 : "Red" === FF ? CF[1] : CF[2];
      return (0, mF.jsxs)(sF.j, {
        titleId: "shootingBoardTitle",
        title: oF(DF ? `${JF}teamDeathmatch` : `${JF}freeForAll`),
        className: qF()({
          ShootingBoardFfa: !DF
        }),
        meta: (0, mF.jsxs)(mF.Fragment, {
          children: [OF && (0, mF.jsx)("span", {
            children: oF(OF)
          }), "match" === tF && (0, mF.jsxs)("span", {
            children: [(0, mF.jsx)(gF.e, {
              name: "stopwatch"
            }), " ", (0, iF.c)(yF)]
          })]
        }),
        footer: (0, mF.jsxs)(mF.Fragment, {
          children: [(0, mF.jsx)("span", {
            children: oF(MF[XF(KF)])
          }), (0, mF.jsx)("span", {
            children: oF(`${JF}kdLegend`)
          })]
        }),
        children: [DF && YF.map((FF => (0, mF.jsx)(LF, {
          title: oF(hF[FF]),
          team: {
            id: FF,
            score: TF(FF),
            mine: FF === zF
          },
          rows: vF.filter((jF => jF[2] === FF)),
          localId: RF
        }, FF))), !DF && (0, mF.jsx)(LF, {
          title: oF(`${JF}players`),
          team: null,
          rows: vF,
          localId: RF
        })]
      })
    }

    function LF(FF) {
      let {
        title: jF,
        team: pF,
        rows: HF,
        localId: oF
      } = FF;
      const {
        t: vF
      } = (0, lF.C)(), WF = (0, ZF.l)(), tF = [{
        key: "name",
        header: (0, mF.jsxs)("span", {
          className: "MatchBoardTeam",
          children: [(0, mF.jsxs)("span", {
            children: [jF, (null === pF || void 0 === pF ? void 0 : pF.mine) && (0, mF.jsxs)("span", {
              className: "MatchBoardYou",
              children: [" \xb7 ", vF(`${JF}you`)]
            })]
          }), pF && (0, mF.jsx)("b", {
            children: pF.score
          })]
        })
      }, {
        key: "kills",
        header: (0, mF.jsx)("abbr", {
          title: vF(`${JF}kills`),
          children: vF(`${JF}killsShort`)
        })
      }, {
        key: "deaths",
        header: (0, mF.jsx)("abbr", {
          title: vF(`${JF}deaths`),
          children: vF(`${JF}deathsShort`)
        })
      }, {
        key: "score",
        header: vF(`${JF}score`)
      }];
      return (0, mF.jsx)(sF.g, {
        columns: tF,
        teamStyle: pF ? DF(pF.id, "tdm") : void 0,
        rows: HF,
        getRowKey: FF => FF[0],
        renderRow: (FF, jF) => {
          const [HF, vF, tF, KF, zF, CF, gF] = FF, iF = jF + 1;
          return (0, mF.jsx)(sF.c, {
            playerId: HF,
            name: WF(vF),
            mine: HF === oF,
            dead: !gF,
            style: pF ? void 0 : DF(tF, "ffa"),
            lead: !pF && (0, mF.jsx)("span", {
              className: qF()("ShootingBoardPlace", `Place${iF}`),
              children: iF
            }),
            values: [KF, zF, CF]
          })
        }
      })
    }
    var xF = pF(41695);

    function fF(FF) {
      return `shooting:${FF}`
    }
    class aF extends QF.e {
      constructor() {
        super(fF, {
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
      Qq(FF, jF) {
        switch (FF) {
          case "shootingHud":
            return this.receiveHud(jF), !0;
          case oF: {
            const FF = jF;
            return this.set("lobby", {
              wire: FF,
              startsAt: "lobby" === FF[0] ? (0, xF.c)(FF[2], this.get("lobby").startsAt) : 0
            }), !0
          }
          case "shootingRoundEnd": {
            const FF = jF;
            return this.set("roundEnd", {
              wire: FF,
              lobbyAt: "roundEnd" === FF[0] ? performance.now() + FF[17] : 0
            }), !0
          }
          case "shootingLeaderboard":
            return this.set("leaderboard", jF), !0;
          case "shootingKillfeed":
            return this.set("killfeed", [...this.get("killfeed").slice(-11), this.entry(jF)]), !0;
          case "shootingEvent":
            return this.receiveEvent(jF), !0;
          default:
            return !1
        }
      }
      receiveHud(FF) {
        var jF;
        const pF = this.get("hud"),
          HF = (null === (jF = pF.wire) || void 0 === jF ? void 0 : jF[1]) === FF[1];
        pF.wire && !HF && (this.set("kill", null), this.set("tier", null), this.set("death", null)), this.set("hud", {
          wire: FF,
          endsAt: (0, xF.c)(FF[4], HF ? pF.endsAt : 0),
          spawnProtectionEndsAt: 0 === FF[13] ? 0 : (0, xF.c)(FF[13], pF.spawnProtectionEndsAt)
        })
      }
      receiveEvent(FF) {
        switch (FF[0]) {
          case "kill":
            this.set("kill", this.entry(FF));
            break;
          case "tier":
            this.set("tier", this.entry(FF));
            break;
          case "death":
            this.set("death", this.entry(FF))
        }
      }
    }
    var VF = pF(41703),
      EF = pF(41706),
      dF = pF(41709);

    function nF(FF) {
      var jF;
      let {
        store: pF,
        votes: HF,
        variation: oF
      } = FF;
      const {
        t: vF
      } = (0, lF.C)(), WF = (0, QF.i)(pF, "lobby");
      if ("lobby" !== WF.wire[0]) return null;
      const tF = WF.wire;
      return (0, mF.jsx)(VF.d, {
        status: (0, mF.jsx)(BF, {
          wire: tF,
          startsAt: WF.startsAt,
          variation: oF
        }),
        cards: tF[9].length > 0 && (0, mF.jsx)(dF.b, {
          maps: tF[9],
          myVoteWeight: null !== (jF = tF[10]) && void 0 !== jF ? jF : 1,
          votes: HF,
          imageDir: "shooting",
          mutationLabel: FF => "normal" === FF ? null : vF(bF[FF])
        })
      })
    }
    const BF = (0, HF.memo)((function(FF) {
      let {
        wire: jF,
        startsAt: pF,
        variation: HF
      } = FF;
      const {
        t: oF
      } = (0, lF.C)(), [, vF, , WF, tF, KF, zF, CF, qF] = jF;
      return (0, mF.jsxs)(EF.i, {
        waiting: "waiting" === vF,
        startsAt: pF,
        children: ["tdm" === HF && (0, mF.jsxs)(mF.Fragment, {
          children: [(0, mF.jsx)(EF.d, {
            label: oF(hF.Blue),
            count: zF,
            cap: CF,
            mine: "Blue" === qF,
            style: DF("Blue", "tdm")
          }), (0, mF.jsx)(EF.k, {
            onPad: "" !== qF
          }), (0, mF.jsx)(EF.d, {
            label: oF(hF.Red),
            count: KF,
            cap: CF,
            mine: "Red" === qF,
            style: DF("Red", "tdm")
          })]
        }), "ffa" === HF && (0, mF.jsx)(EF.e, {
          count: WF,
          max: tF
        })]
      })
    }));
    var AF = pF(20),
      UF = pF(1659),
      eF = pF(38909),
      GF = pF(36217),
      SF = pF(2211),
      wF = pF(41712);
    const cF = (0, HF.memo)((function(FF) {
      let {
        wire: jF,
        endsAt: pF,
        leaderboard: oF
      } = FF;
      const {
        t: vF
      } = (0, lF.C)(), {
        isTouchScreen: WF
      } = (0, AF.p)(["isTouchScreen"]), [tF, KF] = (0, HF.useState)(null), [zF, CF] = (0, HF.useState)(null), qF = (0, GF.m)(zF, tF, WF);
      (0, wF.d)(tF, qF);
      const [, , gF, iF, , sF, ZF, yF, JF, RF, DF] = jF, hF = sF > 0 ? vF("cubeWarfareHud:firstTo", {
        target: sF
      }) : vF("cubeWarfareHud:timeLeft");
      return (0, mF.jsxs)("div", {
        ref: KF,
        className: "CubeWarfareScoreBarContainer",
        style: null === qF ? void 0 : {
          top: qF
        },
        children: [(0, mF.jsxs)("div", {
          ref: CF,
          className: "CubeWarfareScoreBar",
          children: ["tdm" === RF[0] && (0, mF.jsx)(rF, {
            myTeam: ZF,
            redScore: RF[1],
            blueScore: RF[2],
            leaderboard: oF,
            target: "diamonds" === iF ? sF : 0,
            clock: (0, mF.jsx)(uF, {
              endsAt: pF,
              label: hF
            })
          }), "ffa" === RF[0] && (0, mF.jsx)(kF, {
            myTeam: ZF,
            myScore: JF,
            myRank: RF[1],
            playerCount: RF[2],
            leader: RF[3],
            second: RF[4],
            spectating: yF,
            target: sF,
            clock: (0, mF.jsx)(uF, {
              endsAt: pF,
              label: hF
            })
          })]
        }), null !== DF && (0, mF.jsxs)("div", {
          className: "CubeWarfareScoreLine SmallTextBold",
          children: [(0, mF.jsx)("span", {
            children: vF("cubeWarfareHud:gungameKills", {
              kills: DF[0],
              target: sF
            })
          }), "" !== DF[2] && (0, mF.jsxs)(mF.Fragment, {
            children: [(0, mF.jsx)("span", {
              "aria-hidden": !0,
              children: "\xb7"
            }), (0, mF.jsx)("span", {
              children: vF("cubeWarfareHud:nextWeapon")
            }), (0, mF.jsx)("span", {
              className: "CubeWarfareScoreLineItem",
              children: (0, mF.jsx)(SF.c, {
                itemName: DF[2],
                amount: 0,
                gunTransform: "none"
              })
            })]
          })]
        }), null === DF && "diamonds" === iF && (0, mF.jsxs)("div", {
          className: "CubeWarfareScoreLine SmallTextBold",
          children: [(0, mF.jsx)("span", {
            className: "CubeWarfareScoreLineItem",
            children: (0, mF.jsx)(SF.c, {
              itemName: "Diamond",
              amount: 0
            })
          }), (0, mF.jsx)("span", {
            children: vF("cubeWarfareHud:collectDiamonds")
          })]
        }), null === DF && "diamonds" !== iF && "tdm" === gF && !yF && (0, mF.jsxs)("div", {
          className: "CubeWarfareScoreLine SmallTextBold",
          children: [(0, mF.jsx)("span", {
            children: vF("cubeWarfareHud:yourScore")
          }), (0, mF.jsx)("b", {
            children: JF
          })]
        })]
      })
    }));

    function uF(FF) {
      let {
        endsAt: jF,
        label: pF
      } = FF;
      const HF = (0, iF.h)(jF);
      return (0, mF.jsxs)("div", {
        className: "CubeWarfareClock",
        children: [(0, mF.jsx)("div", {
          className: qF()("CubeWarfareClockTime", {
            Urgent: HF < 60
          }),
          children: (0, iF.c)(HF)
        }), (0, mF.jsx)("div", {
          className: "CubeWarfareClockLabel",
          children: pF
        })]
      })
    }

    function rF(FF) {
      const {
        t: jF
      } = (0, lF.C)(), pF = jF => FF.leaderboard.filter((FF => FF[2] === jF)), HF = {
        team: "Red",
        name: jF(hF.Red),
        score: FF.redScore,
        members: pF("Red")
      }, oF = {
        team: "Blue",
        name: jF(hF.Blue),
        score: FF.blueScore,
        members: pF("Blue")
      }, [vF, WF] = "Blue" === FF.myTeam ? [oF, HF] : [HF, oF], tF = (pF, HF) => (0, mF.jsxs)("div", {
        className: qF()("CubeWarfareSide", HF, `Team-${pF.team}`, {
          Mine: pF.team === FF.myTeam
        }),
        style: DF(pF.team, "tdm"),
        children: [pF.team === FF.myTeam && (0, mF.jsx)("span", {
          className: "CubeWarfareYouTag",
          children: jF("shootingOverlays:you")
        }), (0, mF.jsx)("div", {
          className: "CubeWarfareHeads",
          children: pF.members.map((FF => {
            let [jF, , , , , , pF] = FF;
            return (0, mF.jsx)("span", {
              className: qF()("CubeWarfareHead", {
                Dead: !pF
              }),
              children: (0, mF.jsx)(ZF.b, {
                playerId: jF
              })
            }, jF)
          }))
        }), (0, mF.jsxs)("div", {
          className: "CubeWarfareSideText",
          children: [(0, mF.jsx)("div", {
            className: "CubeWarfareSideName",
            children: (0, mF.jsx)("span", {
              className: "CubeWarfareSideLabel",
              children: pF.name
            })
          }), (0, mF.jsx)("div", {
            className: "CubeWarfareSideScore SmallTextBold",
            children: pF.score
          })]
        }), (0, mF.jsx)(PF, {
          score: pF.score,
          target: FF.target
        })]
      });
      return (0, mF.jsxs)(mF.Fragment, {
        children: [tF(vF, "Left"), FF.clock, tF(WF, "Right")]
      })
    }

    function kF(FF) {
      var jF;
      const {
        t: pF
      } = (0, lF.C)(), HF = (0, ZF.l)(), oF = null !== (jF = FF.second) && void 0 !== jF ? jF : FF.spectating || FF.playerCount > 1 ? FF.leader : null;
      return (0, mF.jsxs)(mF.Fragment, {
        children: [!FF.spectating && (0, mF.jsxs)("div", {
          className: qF()("CubeWarfareSide", "Left", "Mine", "Ffa"),
          style: {
            "--team": (0, yF.vb)(FF.myTeam)
          },
          children: [(0, mF.jsx)("span", {
            className: "CubeWarfareYouTag",
            children: pF("shootingOverlays:you")
          }), (0, mF.jsxs)("div", {
            className: "CubeWarfareSideText",
            children: [(0, mF.jsx)("div", {
              className: "CubeWarfareSideName",
              children: (0, mF.jsx)("span", {
                className: "CubeWarfareSideLabel",
                children: pF("cubeWarfareHud:rank", {
                  rank: FF.myRank
                })
              })
            }), (0, mF.jsx)("div", {
              className: "CubeWarfareSideScore SmallTextBold",
              children: FF.myScore
            })]
          }), (0, mF.jsx)(PF, {
            score: FF.myScore,
            target: FF.target
          })]
        }), FF.clock, null !== oF && (0, mF.jsxs)("div", {
          className: qF()("CubeWarfareSide", "Right", "Ffa"),
          children: [(0, mF.jsxs)("div", {
            className: "CubeWarfareSideText",
            children: [(0, mF.jsxs)("div", {
              className: "CubeWarfareSideName",
              children: [(0, mF.jsx)("span", {
                className: "CubeWarfareSideLabel",
                children: null !== FF.second ? pF("cubeWarfareHud:second") : pF("cubeWarfareHud:leader")
              }), (0, mF.jsx)("span", {
                className: "CubeWarfareSideWho",
                children: HF(oF[1])
              })]
            }), (0, mF.jsx)("div", {
              className: "CubeWarfareSideScore SmallTextBold",
              children: oF[2]
            })]
          }), (0, mF.jsx)(PF, {
            score: oF[2],
            target: FF.target
          })]
        })]
      })
    }

    function PF(FF) {
      let {
        score: jF,
        target: pF
      } = FF;
      return (0, mF.jsx)("div", {
        className: qF()("CubeWarfareStrip", {
          Progress: pF > 0
        }),
        children: pF > 0 && (0, mF.jsx)("i", {
          style: {
            transform: `scaleX(${Math.min(1,jF/pF)})`
          }
        })
      })
    }
    var NF = pF(38984);
    const Fj = (0, HF.memo)((function(FF) {
      let {
        wire: jF
      } = FF;
      const {
        isTouchScreen: pF
      } = (0, AF.p)(["isTouchScreen"]);
      return pF ? (0, mF.jsx)("div", {
        className: "CubeWarfarePerkColumnTouch",
        children: (0, mF.jsx)(jj, {
          wire: jF,
          touch: !0
        })
      }) : (0, mF.jsx)(NF.h, {
        placement: "bottomLeft",
        children: (0, mF.jsx)(jj, {
          wire: jF
        })
      })
    }));

    function jj(FF) {
      let {
        wire: jF,
        touch: pF = !1
      } = FF;
      const {
        t: HF
      } = (0, lF.C)(), oF = jF[11], vF = jF[12], WF = vF.findIndex((FF => {
        let [, jF] = FF;
        return oF < jF
      }));
      return (0, mF.jsxs)("div", {
        className: "CubeWarfarePerkColumn",
        children: [(0, mF.jsxs)("div", {
          className: "CubeWarfarePerkPoints SmallTextBold",
          children: [(0, mF.jsx)(gF.e, {
            name: "crosshairs"
          }), oF]
        }), vF.map(((FF, jF) => {
          let [tF, KF, zF, CF, iF] = FF;
          const lF = oF >= KF,
            sF = 0 === jF ? 0 : vF[jF - 1][1],
            ZF = lF ? 1 : jF === WF ? Math.max(0, (oF - sF) / (KF - sF)) : 0;
          return (0, mF.jsxs)("div", {
            className: qF()("CubeWarfarePerk", {
              Active: iF,
              Reached: lF,
              Next: jF === WF
            }),
            children: [(0, mF.jsxs)("div", {
              className: "CubeWarfarePerkTile",
              children: [!lF && (0, mF.jsx)("div", {
                className: "CubeWarfarePerkFill",
                style: {
                  transform: `scaleY(${ZF})`
                }
              }), (0, mF.jsx)(gF.e, {
                name: CF || "lock"
              })]
            }), (0, mF.jsxs)("div", {
              className: "CubeWarfarePerkText SmallTextBold",
              children: [(0, mF.jsx)("span", {
                className: "CubeWarfarePerkName",
                children: zF || HF("cubeWarfareHud:tier", {
                  tier: tF
                })
              }), (0, mF.jsxs)("small", {
                children: [lF && HF(iF ? "cubeWarfareHud:active" : "cubeWarfareHud:noPerk"), !lF && !pF && HF("cubeWarfareHud:toGo", {
                  count: KF - oF
                }), !lF && pF && (0, mF.jsxs)(mF.Fragment, {
                  children: [(0, mF.jsx)(gF.e, {
                    name: "crosshairs"
                  }), " ", KF]
                })]
              })]
            })]
          }, tF)
        }))]
      })
    }
    var pj = pF(41718);
    const Hj = ["", "", "cubeWarfareHud:doubleKill", "cubeWarfareHud:tripleKill", "cubeWarfareHud:quadKill", "cubeWarfareHud:rampage"];

    function oj(FF) {
      let {
        store: jF
      } = FF;
      const pF = Kj((0, QF.i)(jF, "kill"), 2500),
        HF = (0, ZF.l)();
      return pF ? (0, mF.jsx)(Wj, {
        victimName: HF(pF.wire[2]),
        headshot: pF.wire[4],
        killsThisLife: pF.wire[5],
        gold: pF.wire[6]
      }, pF.seq) : null
    }

    function vj(FF) {
      let {
        store: jF
      } = FF;
      const pF = Kj((0, QF.i)(jF, "tier"), 3500);
      return pF ? (0, mF.jsx)(tj, {
        tier: pF.wire[1],
        perk: pF.wire[2],
        icon: pF.wire[3]
      }, pF.seq) : null
    }

    function Wj(FF) {
      let {
        victimName: jF,
        headshot: pF,
        killsThisLife: HF,
        gold: oF
      } = FF;
      const {
        t: vF
      } = (0, lF.C)(), WF = Hj[Math.min(HF, Hj.length - 1)];
      return (0, mF.jsxs)("div", {
        className: "CubeWarfareKillPop",
        children: [WF && (0, mF.jsx)("div", {
          className: "CubeWarfareMultiKill SmallTextBold",
          children: vF(WF)
        }), (0, mF.jsxs)("div", {
          className: "CubeWarfareKillLine SmallTextBold",
          children: [(0, mF.jsx)("span", {
            className: "CubeWarfareKillTag",
            children: vF("cubeWarfareHud:eliminated")
          }), (0, mF.jsx)("span", {
            className: "CubeWarfareKillName",
            children: jF
          })]
        }), (0, mF.jsxs)("div", {
          className: "CubeWarfareKillRewards",
          children: [oF > 0 && (0, mF.jsxs)("span", {
            className: "CubeWarfareReward Gold SmallTextBold",
            children: [`+${oF}`, (0, mF.jsx)(gF.e, {
              name: "coins",
              className: "CubeWarfareCoin"
            })]
          }), pF && (0, mF.jsxs)("span", {
            className: "CubeWarfareReward Headshot SmallTextBold",
            children: [(0, mF.jsx)(gF.e, {
              name: "crosshairs"
            }), vF("shootingOverlays:headshot")]
          })]
        })]
      })
    }

    function tj(FF) {
      let {
        tier: jF,
        perk: pF,
        icon: HF
      } = FF;
      const {
        t: oF
      } = (0, lF.C)();
      return (0, mF.jsxs)("div", {
        className: "CubeWarfareTierBanner",
        children: [(0, mF.jsx)("div", {
          className: "CubeWarfareTierIcon",
          children: (0, mF.jsx)(gF.e, {
            name: HF || "crosshairs"
          })
        }), (0, mF.jsxs)("div", {
          children: [(0, mF.jsx)("div", {
            className: "CubeWarfareTierTitle",
            children: oF("cubeWarfareHud:tierReached", {
              tier: jF
            })
          }), (0, mF.jsx)("div", {
            className: "CubeWarfareTierPerk SmallTextBold",
            children: pF ? oF("cubeWarfareHud:perkActive", {
              perk: pF
            }) : oF("cubeWarfareHud:noPerk")
          })]
        })]
      })
    }

    function Kj(FF, jF) {
      return (0, pj.e)(FF ? FF.at + jF : 0), FF && performance.now() - FF.at < jF ? FF : null
    }
    var zj = pF(3549);

    function Cj() {
      var FF, jF;
      const pF = null === (FF = (0, zj.h)("currencyAmounts")) || void 0 === FF || null === (jF = FF.gold) || void 0 === jF ? void 0 : jF.amount,
        [oF, vF] = (0, HF.useState)(0),
        WF = (0, HF.useRef)(pF);
      return (0, HF.useEffect)((() => {
        void 0 !== pF && void 0 !== WF.current && pF > WF.current && vF((FF => FF + 1)), WF.current = pF
      }), [pF]), void 0 === pF ? null : (0, mF.jsx)(NF.h, {
        placement: "statBars",
        children: (0, mF.jsxs)("div", {
          className: qF()("CubeWarfareWallet SmallTextBold", {
            Bump: oF > 0
          }),
          children: [(0, mF.jsx)(gF.e, {
            name: "coins",
            className: "CubeWarfareCoin"
          }), pF]
        }, oF)
      })
    }

    function qj(FF) {
      let {
        endsAt: jF
      } = FF;
      return 0 === jF ? null : (0, mF.jsx)(ij, {
        endsAt: jF
      }, jF)
    }

    function gj(FF) {
      let {
        endsAt: jF
      } = FF;
      return (0, pj.e)(jF), jF <= performance.now() ? null : (0, mF.jsx)("div", {
        className: "CubeWarfareProtectionEdge"
      })
    }

    function ij(FF) {
      let {
        endsAt: jF
      } = FF;
      const {
        t: pF
      } = (0, lF.C)(), [oF] = (0, HF.useState)((() => Math.max(0, jF - performance.now())));
      return (0, pj.e)(jF), jF <= performance.now() ? null : (0, mF.jsxs)("div", {
        className: "CubeWarfareProtection",
        children: [(0, mF.jsx)(gF.e, {
          name: "shield-halved",
          className: "CubeWarfareProtectionIcon"
        }), (0, mF.jsxs)("div", {
          className: "CubeWarfareProtectionText SmallTextBold",
          children: [pF("cubeWarfareHud:spawnProtected"), (0, mF.jsx)("small", {
            children: pF("cubeWarfareHud:spawnProtectedHint")
          })]
        }), (0, mF.jsx)("div", {
          className: "CubeWarfareProtectionDrain",
          style: {
            "--cubeWarfareDrainMs": `${oF}ms`
          }
        })]
      })
    }
    var lj = pF(41714),
      sj = pF(2269);
    const Zj = FF => {
      var jF;
      const pF = null === (jF = FF.attributes.customAttributes) || void 0 === jF ? void 0 : jF.shotsLeft;
      return "number" === typeof pF && FF.clipSize ? (0, mF.jsx)(yj, {
        item: FF,
        shotsLeft: pF,
        clipSize: FF.clipSize
      }) : null
    };

    function yj(FF) {
      let {
        item: jF,
        shotsLeft: pF,
        clipSize: oF
      } = FF;
      const {
        t: vF
      } = (0, lF.C)(), WF = function(FF, jF, pF) {
        const [oF, vF] = (0, HF.useState)(null), WF = (0, HF.useRef)(FF), tF = (0, HF.useRef)(0);
        return (0, UF.h)("middleScreenBarInitiate", (FF => {
          let {
            duration: pF
          } = FF;
          pF >= 400 && WF.current < jF && vF({
            key: ++tF.current,
            ms: pF
          })
        })), (0, UF.h)("middleScreenBarRemove", (() => {
          vF(null)
        })), (0, HF.useEffect)((() => {
          const jF = FF > WF.current;
          WF.current = FF, jF && vF(null)
        }), [FF]), (0, HF.useEffect)((() => {
          vF(null)
        }), [pF]), (0, HF.useEffect)((() => {
          if (!oF) return;
          const FF = window.setTimeout((() => {
            vF(null)
          }), oF.ms);
          return () => {
            window.clearTimeout(FF)
          }
        }), [oF]), oF
      }(pF, oF, jF.instance), tF = pF <= Math.ceil(.25 * oF);
      return (0, mF.jsx)(NF.h, {
        placement: "statBars",
        children: (0, mF.jsxs)("div", {
          className: qF()("CubeWarfareAmmo", {
            Low: tF,
            Reloading: null !== WF
          }),
          children: [null === WF && (0, mF.jsxs)(mF.Fragment, {
            children: [(0, mF.jsx)("span", {
              className: "CubeWarfareAmmoMag SmallTextBold",
              children: pF
            }), (0, mF.jsx)("span", {
              className: "CubeWarfareAmmoClip SmallTextBold",
              children: `/ ${oF}`
            })]
          }), null !== WF && (0, mF.jsxs)("span", {
            className: "CubeWarfareAmmoReloading SmallTextBold",
            children: [vF("cubeWarfareHud:reloading"), (0, mF.jsx)("i", {
              className: "CubeWarfareAmmoReloadBar",
              style: {
                "--cubeWarfareReloadMs": `${WF.ms}ms`
              }
            }, WF.key)]
          }), (0, mF.jsx)("span", {
            className: "CubeWarfareAmmoGun",
            children: (0, mF.jsx)(SF.c, {
              itemName: jF.name,
              amount: 0,
              gunTransform: "none"
            })
          }), tF && null === WF && (0, mF.jsx)(sj.e, {
            noaAction: "ReloadGun",
            className: "CubeWarfareAmmoKey",
            padHidesKey: !0
          })]
        })
      })
    }

    function Jj(FF) {
      let {
        store: jF
      } = FF;
      const pF = (0, QF.i)(jF, "hud"),
        oF = (0, QF.i)(jF, "leaderboard"),
        vF = (0, ZF.j)();
      ! function(FF) {
        (0, HF.useEffect)((() => {
          const jF = (0, eF.s)({
              headshot: (jF, pF) => {
                var HF;
                const oF = performance.now(),
                  vF = FF.get("killfeed").findLast((FF => {
                    let {
                      at: HF,
                      wire: vF
                    } = FF;
                    return vF[0] === jF && vF[1] === pF && oF - HF < 3e3
                  }));
                return null !== (HF = null === vF || void 0 === vF ? void 0 : vF.wire[3]) && void 0 !== HF && HF
              },
              streakLabel: FF => `\xd7${FF}`
            }),
            pF = (0, eF.q)(Zj);
          return () => {
            jF(), pF()
          }
        }), [FF])
      }(jF);
      const WF = pF.wire;
      if (!WF || "match" !== WF[1] || vF) return null;
      const tF = !WF[7];
      return (0, mF.jsxs)("div", {
        className: "CubeWarfareHud",
        children: [(0, mF.jsx)(cF, {
          wire: WF,
          endsAt: pF.endsAt,
          leaderboard: oF
        }), tF && (0, mF.jsxs)(mF.Fragment, {
          children: [(0, mF.jsx)(Fj, {
            wire: WF
          }), (0, mF.jsx)(Rj, {
            store: jF,
            protectionEndsAt: pF.spawnProtectionEndsAt
          }), (0, mF.jsx)(Cj, {}), (0, mF.jsx)(gj, {
            endsAt: pF.spawnProtectionEndsAt
          })]
        })]
      })
    }

    function Rj(FF) {
      let {
        store: jF,
        protectionEndsAt: pF
      } = FF;
      const {
        isTouchScreen: HF
      } = (0, AF.p)(["isTouchScreen"]), oF = (0, UF.j)("aimingOverlay", "none"), vF = (0, mF.jsx)(qj, {
        endsAt: pF
      }), WF = (0, mF.jsx)(vj, {
        store: jF
      }), tF = (0, mF.jsx)(oj, {
        store: jF
      });
      if (!HF) return (0, mF.jsxs)(lj.c, {
        place: "OverHotbar",
        children: [vF, WF, tF]
      });
      const KF = "sniper" === oF;
      return (0, mF.jsxs)(mF.Fragment, {
        children: [(0, mF.jsxs)(lj.c, {
          place: "AboveCrosshair",
          hidden: KF,
          children: [vF, tF]
        }), (0, mF.jsx)(lj.c, {
          place: "BelowCrosshair",
          hidden: KF,
          children: WF
        })]
      })
    }
    var Dj = pF(41726),
      hj = pF(344),
      bj = pF(1665),
      Oj = pF(41728),
      Yj = pF(41746);

    function Xj(FF) {
      var jF;
      let {
        store: pF,
        variation: HF,
        state: oF
      } = FF;
      const {
        t: vF
      } = (0, lF.C)(), WF = (0, QF.i)(pF, "death"), tF = (0, QF.i)(pF, "leaderboard"), KF = (0, ZF.l)(), zF = (0, Yj.d)(WF, oF.alive), [, CF, qF, iF, sF, yF, DF, hF, bF] = null !== zF && void 0 !== zF ? zF : [], OF = "player" === CF && "" !== qF, YF = null === (jF = tF.find((FF => FF[0] === qF))) || void 0 === jF ? void 0 : jF[2];
      return (0, mF.jsxs)("div", {
        className: "ShootingDeathCard MatchDeathCard",
        style: {
          "--team": OF && YF ? RF(YF, HF) : void 0
        },
        children: [(0, mF.jsx)(Oj.d, {
          killerId: OF && null !== qF && void 0 !== qF ? qF : null,
          eyebrow: OF && vF(`${JF}killedBy`),
          title: OF ? KF(null !== iF && void 0 !== iF ? iF : "") : vF(Qj(CF)),
          detail: sF && (0, mF.jsxs)(mF.Fragment, {
            children: [(0, mF.jsx)("span", {
              className: "ShootingDeathGun",
              children: (0, mF.jsx)(SF.c, {
                itemName: sF,
                amount: 0,
                gunTransform: "none"
              })
            }), (0, mF.jsx)("span", {
              children: sF
            }), yF && (0, mF.jsxs)("span", {
              className: "ShootingDeathHeadshot",
              children: [(0, mF.jsx)(gF.e, {
                name: "crosshairs"
              }), " ", vF(`${JF}headshot`)]
            })]
          }),
          state: oF
        }), zF && (0, mF.jsxs)("div", {
          className: "ShootingDeathLife",
          children: [(0, mF.jsx)(ZF.g, {
            value: String(DF),
            label: vF(`${JF}killsThisLife`)
          }), (0, mF.jsx)(ZF.g, {
            icon: (0, mF.jsx)(gF.e, {
              name: "crosshairs"
            }),
            value: String(hF),
            label: vF(`${JF}streakPoints`)
          }), (0, mF.jsx)(ZF.g, {
            icon: (0, mF.jsx)(gF.e, {
              name: "coins"
            }),
            value: `+${bF}`,
            label: vF(`${JF}goldEarned`),
            gold: !0
          })]
        }), (0, mF.jsxs)("div", {
          className: "ShootingDeathActions",
          children: [(0, mF.jsx)(bj.f, {
            className: "ShootingDeathLoadout",
            onClick: () => {
              AF.e.set({
                openEverythingMenuName: hj.q.SHOP
              })
            },
            touchPressOn: "pointerup",
            children: (0, mF.jsxs)("span", {
              className: "ShootingDeathLoadoutText",
              children: [vF(`${JF}changeLoadout`), (0, mF.jsx)(sj.e, {
                noaAction: "OpenShop",
                padHidesKey: !0
              })]
            })
          }), (0, mF.jsx)("div", {
            className: "ShootingDeathStatus FullyFancyText",
            children: oF.status
          })]
        })]
      })
    }

    function Qj(FF) {
      switch (FF) {
        case "self":
          return `${JF}diedSelf`;
        case "void":
          return `${JF}diedVoid`;
        default:
          return "respawnPage:youDied"
      }
    }
    var mj = pF(2259);
    const Ij = [1, 0, 2],
      Mj = [`${JF}place1`, `${JF}place2`, `${JF}place3`],
      Tj = [`${JF}place1Short`, `${JF}place2Short`, `${JF}place3Short`],
      Lj = {
        streak: `${JF}reasonTimeUp_streak`,
        diamonds: `${JF}reasonTimeUp_diamonds`,
        kills: `${JF}reasonTimeUp_kills`
      },
      xj = {
        streak: null,
        diamonds: `${JF}reasonTarget_diamonds`,
        kills: `${JF}reasonTarget_kills`
      };

    function fj(FF) {
      let {
        store: jF
      } = FF;
      const pF = (0, QF.i)(jF, "roundEnd"),
        HF = (0, QF.i)(jF, "hud").wire,
        oF = (0, mj.h)("localPlayerAlive"),
        vF = (0, iF.h)(pF.lobbyAt),
        WF = (0, ZF.j)();
      return "roundEnd" !== pF.wire[0] || !HF || !oF || vF <= 0 || WF ? null : (0, mF.jsx)(aj, {
        wire: pF.wire,
        hud: HF,
        lobbyAt: pF.lobbyAt,
        secondsLeft: vF
      }, pF.lobbyAt)
    }
    const aj = (0, HF.memo)((function(FF) {
      let {
        wire: jF,
        hud: pF,
        lobbyAt: oF,
        secondsLeft: vF
      } = FF;
      const {
        t: WF
      } = (0, lF.C)(), [tF] = (0, HF.useState)((() => Math.max(0, oF - performance.now()))), KF = (0, ZF.l)(), [, zF, CF, iF, , sF, yF, RF, bF, OF, , YF, QF, IF, MF, TF, LF, xF] = jF, [, , fF, aF, , VF, EF, dF] = pF, nF = "tdm" === fF, BF = FF => FF === EF ? WF(`${JF}teamYours`, {
        team: WF(hF[FF])
      }) : WF(hF[FF]);
      return (0, mF.jsxs)("div", {
        className: qF()("ShootingResults", "win" === zF ? "Won" : "Lost"),
        style: {
          "--lobbyMs": `${xF}ms`,
          "--lobbyElapsedMs": `${Math.max(0,xF-tF)}ms`
        },
        children: [(0, mF.jsx)(ZF.f, {
          children: Vj(WF, jF, nF, dF, KF)
        }), (0, mF.jsxs)("div", {
          className: "ShootingResultsScore FullyFancyText",
          children: [nF && (0, mF.jsxs)(mF.Fragment, {
            children: [(0, mF.jsx)("span", {
              className: "ShootingResultsTeam",
              children: BF("Red")
            }), (0, mF.jsx)("b", {
              style: DF("Red", "tdm"),
              children: RF
            }), (0, mF.jsx)("span", {
              className: "ShootingResultsDash",
              children: "\u2013"
            }), (0, mF.jsx)("b", {
              style: DF("Blue", "tdm"),
              children: bF
            }), (0, mF.jsx)("span", {
              className: "ShootingResultsTeam",
              children: BF("Blue")
            })]
          }), !nF && ("win" === zF || "" !== sF) && (0, mF.jsxs)(mF.Fragment, {
            children: [(0, mF.jsx)("span", {
              className: "ShootingResultsTeam",
              children: "win" === zF ? WF(`${JF}youWonWith`) : WF(`${JF}playerWonWith`, {
                name: KF(sF)
              })
            }), (0, mF.jsx)("b", {
              style: DF(iF, "ffa"),
              children: OF
            })]
          })]
        }), (0, mF.jsx)("div", {
          className: "ShootingResultsWhy SmallTextBold",
          children: Ej(WF, yF, nF, XF(aF), VF)
        }), YF.length > 0 && (0, mF.jsx)("div", {
          className: "ShootingResultsPodium",
          children: Ij.filter((FF => FF < YF.length)).map((FF => (0, mF.jsx)(dj, {
            entry: YF[FF],
            place: FF,
            mvp: YF[FF][0] === QF,
            tdm: nF
          }, FF)))
        }), !dF && (0, mF.jsxs)("div", {
          className: "ShootingResultsYou",
          children: [(0, mF.jsx)(ZF.g, {
            value: String(IF),
            label: WF(`${JF}kills`)
          }), (0, mF.jsx)(ZF.g, {
            value: String(MF),
            label: WF(`${JF}deaths`)
          }), (0, mF.jsx)(ZF.g, {
            icon: (0, mF.jsx)(gF.e, {
              name: "crosshairs"
            }),
            value: String(TF),
            label: WF(`${JF}bestStreak`)
          }), (0, mF.jsx)(ZF.g, {
            icon: (0, mF.jsx)(gF.e, {
              name: "coins"
            }),
            value: `+${LF}`,
            label: WF(`${JF}goldEarned`),
            gold: !0
          })]
        }), (0, mF.jsxs)("div", {
          className: "ShootingResultsNext SmallTextBold",
          children: [(0, mF.jsx)("span", {
            children: WF(`${JF}backToLobby`, {
              seconds: String(vF)
            })
          }), (0, mF.jsx)("span", {
            className: "ShootingResultsBar",
            children: (0, mF.jsx)("i", {})
          })]
        })]
      })
    }));

    function Vj(FF, jF, pF, HF, oF) {
      const [, vF, WF, tF, , KF] = jF;
      return HF && pF ? FF(`${JF}teamWins`, {
        team: OF(tF) ? FF(hF[tF]) : tF
      }) : HF ? "" === KF ? FF(`${JF}matchOver`) : FF(`${JF}playerWins`, {
        name: oF(KF)
      }) : "win" === vF ? FF(`${JF}victory`) : pF || 0 === WF ? FF(`${JF}defeat`) : WF <= Mj.length ? FF(Mj[WF - 1]) : FF(`${JF}placeNth`, {
        place: String(WF)
      })
    }

    function Ej(FF, jF, pF, HF, oF) {
      switch (jF) {
        case "timeUp":
          return FF(Lj[HF]);
        case "target": {
          const jF = xj[HF];
          return jF && oF > 0 ? FF(jF, {
            target: String(oF)
          }) : FF(`${JF}reasonTarget`)
        }
        case "lastTeam":
          return FF(pF ? `${JF}reasonLastTeam` : `${JF}reasonLastPlayer`)
      }
    }

    function dj(FF) {
      let {
        entry: jF,
        place: pF,
        mvp: HF,
        tdm: oF
      } = FF;
      const {
        t: vF
      } = (0, lF.C)(), WF = (0, ZF.l)(), [tF, KF, zF, CF, iF] = jF, sF = (0, ZF.i)();
      return (0, mF.jsxs)("div", {
        className: qF()("ShootingPodiumCard", `Place${pF+1}`, {
          Mvp: HF,
          Mine: tF === sF,
          Team: oF
        }),
        style: oF ? DF(zF, "tdm") : void 0,
        children: [HF && (0, mF.jsx)("span", {
          className: "ShootingPodiumCrown",
          children: (0, mF.jsx)(gF.e, {
            name: "crown"
          })
        }), (0, mF.jsx)("div", {
          className: "ShootingPodiumHead",
          children: (0, mF.jsx)(ZF.b, {
            playerId: tF
          })
        }), (0, mF.jsxs)("div", {
          className: "ShootingPodiumPlace SmallTextBold",
          children: [vF(Tj[pF]), HF && ` \xb7 ${vF(`${JF}mvp`)}`]
        }), (0, mF.jsx)("div", {
          className: "ShootingPodiumName SmallTextBold",
          children: WF(KF)
        }), (0, mF.jsx)("div", {
          className: "ShootingPodiumStats SmallTextBold",
          children: vF(`${JF}podiumStats`, {
            kills: String(CF),
            score: String(iF)
          })
        })]
      })
    }

    function nj(FF) {
      var jF, pF;
      let {
        store: oF,
        variation: vF
      } = FF;
      const tF = "lobby" !== (null !== (jF = null === (pF = (0, QF.i)(oF, "hud").wire) || void 0 === pF ? void 0 : pF[1]) && void 0 !== jF ? jF : "lobby");
      return (0, Dj.b)(tF), (0, HF.useEffect)((() => (0, WF.N)((FF => (0, mF.jsx)(Xj, {
        store: oF,
        variation: vF,
        state: FF
      })))), [oF, vF]), (0, mF.jsx)(fj, {
        store: oF
      })
    }

    function Bj(FF) {
      return (0, mF.jsxs)(mF.Fragment, {
        children: [(0, mF.jsx)(Jj, {
          ...FF
        }), (0, mF.jsx)(nj, {
          ...FF
        }), (0, mF.jsx)(nF, {
          ...FF
        })]
      })
    }
    const Aj = "CubeWarfareUi",
      Uj = "CubeWarfareFfa",
      ej = function(FF, jF, pF, vF) {
        let {
          localPlayerId: CF
        } = vF;
        const qF = new aF,
          gF = "tdm" === pF ? "tdm" : "ffa";
        let iF = null,
          lF = null,
          sF = null;
        return {
          onCreate: FF => {
            document.body.classList.add(Aj), document.body.classList.toggle(Uj, "ffa" === gF), lF = new KF.e(FF, CF), sF = (0, zF.d)(FF), iF = (0, WF.P)((0, HF.createElement)(HF.Fragment, null, (0, HF.createElement)(tF.d, {
              controller: lF
            }), (0, HF.createElement)(Bj, {
              store: qF,
              votes: sF,
              variation: gF
            })), {
              content: (0, HF.createElement)(TF, {
                store: qF,
                variation: gF
              })
            })
          },
          onClose: () => {
            var FF, jF, pF;
            document.body.classList.remove(Aj, Uj), null === (FF = iF) || void 0 === FF || FF(), iF = null, null === (jF = lF) || void 0 === jF || jF.dispose(), lF = null, null === (pF = sF) || void 0 === pF || pF.dispose(), sF = null
          },
          onAfterRender: (FF, jF) => {
            var pF;
            null === (pF = lF) || void 0 === pF || pF.frame(jF.cameraHeading)
          },
          onReceivedMessageFromServer: (FF, jF) => {
            if (qF.Qq(FF, jF), FF === oF) {
              var pF;
              const FF = qF.get("lobby").wire;
              null === (pF = sF) || void 0 === pF || pF.onCards("lobby" === FF[0] ? FF[9] : [])
            }
          }
        }
      }
  },
  41714: (FF, jF, pF) => {
    pF.d(jF, {
      c: () => tF
    });
    var HF = pF(1233),
      oF = pF.n(HF),
      vF = pF(38984),
      WF = pF(1429);

    function tF(FF) {
      let {
        place: jF,
        hidden: pF = !1,
        children: HF
      } = FF;
      return "OverHotbar" !== jF ? (0, WF.jsx)("div", {
        className: oF()("ClientGameCentreSlot", jF, {
          Hidden: pF
        }),
        children: HF
      }) : (0, WF.jsx)(vF.h, {
        children: (0, WF.jsx)("div", {
          className: "ClientGameOverHotbar",
          children: (0, WF.jsx)("div", {
            className: "ClientGameCentreSlot OverHotbar",
            children: HF
          })
        })
      })
    }
  },
  41943: (FF, jF, pF) => {
    pF.d(jF, {
      d: () => vF
    });
    var HF = pF(51),
      oF = pF(1429);
    const vF = (0, HF.memo)((function(FF) {
      let {
        controller: jF
      } = FF;
      return (0, oF.jsxs)("div", {
        className: "DamageFeedback",
        ref: jF.bindElement,
        children: [(0, oF.jsx)("div", {
          className: "DamageFeedbackLow",
          children: (0, oF.jsx)("div", {
            className: "DamageFeedbackShade"
          })
        }), (0, oF.jsx)("div", {
          className: "DamageFeedbackArcs"
        })]
      })
    }))
  },
  41939: (FF, jF, pF) => {
    pF.d(jF, {
      e: () => tF
    });
    var HF = pF(23);
    const oF = "DamageFeedbackArcsShown",
      vF = .45,
      WF = .2;
    class tF {
      constructor(FF, jF) {
        let {
          arcs: pF = !0,
          edgeGlow: oF = !0,
          lowHealthShade: vF = !0,
          enabled: WF = !0
        } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        this.api = FF, this.localPlayerId = jF, this.root = null, this.lowLayer = null, this.arcLayer = null, this.arcs = [], this.flashes = [], this.lastHealthPool = null, this.lastDrop = {
          frac: 0,
          at: -1 / 0
        }, this.maxHealth = null, this.fo = 1, this.dead = !1, this.enabled = void 0, this.parts = void 0, this.cameraHeading = 0, this.token = void 0, this.readHealth = NaN, this.readShield = NaN, this.readMaxHealth = NaN, this.bindElement = FF => {
          var jF, pF;
          this.clearHits(), this.root = FF, this.lowLayer = null !== (jF = null === FF || void 0 === FF ? void 0 : FF.querySelector(".DamageFeedbackLow")) && void 0 !== jF ? jF : null, this.arcLayer = null !== (pF = null === FF || void 0 === FF ? void 0 : FF.querySelector(".DamageFeedbackArcs")) && void 0 !== pF ? pF : null, this.showRoot(), this.drawLow()
        }, this.parts = {
          arcs: pF,
          edgeGlow: oF,
          lowHealthShade: vF
        }, this.enabled = WF, this.token = HF.l.subscribe("damagedByOtherPlayer", (FF => {
          let {
            direction: jF,
            Mo: pF
          } = FF;
          this.onHurt(jF, pF)
        })), this.syncHealth(), this.showCustomDamage()
      }
      gR(FF) {
        FF !== this.enabled && (this.enabled = FF, this.showCustomDamage(), FF || this.clearHits(), this.showRoot())
      }
      frame(FF) {
        this.syncHealth(), this.cameraHeading = FF;
        for (const jF of this.arcs) this.drawArcAngle(jF)
      }
      dispose() {
        HF.l.unsubscribe(this.token), this.clearHits(), document.body.classList.remove(oF)
      }
      showCustomDamage() {
        document.body.classList.toggle(oF, this.enabled && this.parts.arcs)
      }
      showRoot() {
        this.root && (this.root.style.display = this.enabled ? "" : "none")
      }
      syncHealth() {
        const FF = this.api.getClientOption(this.localPlayerId, "_health"),
          jF = this.api.getClientOption(this.localPlayerId, "_shield"),
          pF = this.api.getClientOption(this.localPlayerId, "_totalMaxHealth");
        if (Object.is(FF, this.readHealth) && Object.is(jF, this.readShield) && Object.is(pF, this.readMaxHealth)) return;
        if (this.readHealth = FF, this.readShield = jF, this.readMaxHealth = pF, null === FF || void 0 === FF || !pF) return this.lastHealthPool = null, this.maxHealth = null, this.fo = 1, this.dead = !1, void this.drawLow();
        const HF = FF + (null !== jF && void 0 !== jF ? jF : 0);
        if (null !== this.lastHealthPool && HF < this.lastHealthPool) {
          const FF = performance.now(),
            jF = (this.lastHealthPool - HF) / pF;
          this.lastDrop = FF - this.lastDrop.at < 300 ? {
            frac: this.lastDrop.frac + jF,
            at: this.lastDrop.at
          } : {
            frac: jF,
            at: FF
          }
        }
        this.dead = FF <= 0, this.dead && this.clearHits(), this.lastHealthPool = HF, this.maxHealth = pF, this.fo = FF > 0 ? FF / pF : 1, this.drawLow()
      }
      onHurt(FF, jF) {
        if (this.syncHealth(), this.dead || !this.enabled) return;
        const pF = Math.min(1, this.takeDamageFrac(jF) / .3);
        null !== FF && this.parts.arcs && this.showArc(FF, pF), this.parts.edgeGlow && this.flashEdge(null === FF ? null : FF - this.cameraHeading, .4 + .6 * pF)
      }
      takeDamageFrac(FF) {
        if (void 0 !== FF && this.maxHealth) return FF / this.maxHealth;
        if (performance.now() - this.lastDrop.at >= 300) return .12;
        const {
          frac: jF
        } = this.lastDrop;
        return this.lastDrop = {
          frac: 0,
          at: -1 / 0
        }, jF
      }
      drawLow() {
        if (!this.lowLayer || !this.parts.lowHealthShade) return;
        const FF = zF((vF - this.fo) / .25),
          jF = zF((WF - this.fo) / .15000000000000002),
          pF = this.fo < vF;
        this.lowLayer.classList.toggle("Active", pF), this.lowLayer.classList.toggle("Critical", this.fo < WF), this.lowLayer.style.opacity = String(pF ? .55 + .3 * FF + .15 * jF : 0)
      }
      showArc(FF, jF) {
        var pF, HF;
        if (!this.arcLayer) return;
        let oF = this.arcs.find((jF => KF(jF.direction, FF) < .6));
        if (!oF) {
          const jF = document.createElement("div");
          jF.className = "DamageFeedbackArc", jF.appendChild(document.createElement("div")).className = "DamageFeedbackArcBand", this.arcLayer.appendChild(jF), oF = {
            element: jF,
            direction: FF,
            drawnAngle: null,
            fade: null,
            pop: null
          }, this.arcs.push(oF)
        }
        oF.direction = FF, this.drawArcAngle(oF);
        const vF = oF.fade ? Number(getComputedStyle(oF.element).opacity) : 0;
        null === (pF = oF.fade) || void 0 === pF || pF.cancel(), null === (HF = oF.pop) || void 0 === HF || HF.cancel(), oF.element.style.opacity = "1";
        const WF = oF.element.animate([{
          opacity: vF
        }, {
          opacity: 1
        }], 144);
        oF.fade = WF, oF.pop = oF.element.animate([{
          scale: 1.1 + (1.16 - 1.1) * jF
        }, {
          scale: 1
        }], {
          duration: 160,
          easing: "cubic-bezier(0.2, 0.7, 0.3, 1)"
        });
        const tF = oF;
        WF.onfinish = () => {
          if (tF.fade !== WF) return;
          const FF = tF.element.animate([{
            opacity: 1
          }, {
            opacity: 0
          }], {
            delay: 936,
            duration: 864,
            easing: "cubic-bezier(0.4, 0, 0.7, 1)",
            fill: "forwards"
          });
          FF.startTime = WF.startTime, tF.fade = FF, FF.onfinish = () => {
            tF.fade === FF && (tF.element.remove(), CF(this.arcs, tF))
          }
        }
      }
      drawArcAngle(FF) {
        const jF = FF.direction - this.cameraHeading;
        (null === FF.drawnAngle || Math.abs(jF - FF.drawnAngle) > .005) && (FF.drawnAngle = jF, FF.element.style.rotate = `${jF}rad`)
      }
      flashEdge(FF, jF) {
        var pF, HF, oF;
        if (!this.root) return;
        let vF = this.flashes.find((jF => null === jF.angle || null === FF ? jF.angle === FF : KF(jF.angle, FF) < .5));
        if (!vF) {
          const jF = document.createElement("div");
          jF.className = "DamageFeedbackFlash";
          const pF = jF.appendChild(document.createElement("div"));
          pF.className = "DamageFeedbackFlashGlow", this.root.insertBefore(jF, this.arcLayer), vF = {
            element: jF,
            glow: pF,
            angle: FF,
            level: 0,
            animation: null
          }, this.flashes.push(vF)
        }
        const WF = null === (pF = vF.animation) || void 0 === pF || null === (HF = pF.effect) || void 0 === HF ? void 0 : HF.getComputedTiming().progress,
          tF = null === WF || void 0 === WF ? 0 : vF.level * (1 - WF);
        vF.level = Math.min(1, Math.max(jF, tF + .6 * jF)), vF.angle = FF;
        const {
          x: zF,
          y: qF,
          rx: gF,
          ry: iF
        } = function(FF, jF) {
          const pF = window.innerWidth,
            HF = window.innerHeight;
          if (null === FF) return {
            x: pF / 2,
            y: HF / 2,
            rx: 0,
            ry: 0
          };
          const oF = Math.sin(FF),
            vF = -Math.cos(FF),
            WF = pF / 2 / Math.max(1e-6, Math.abs(oF)),
            tF = HF / 2 / Math.max(1e-6, Math.abs(vF)),
            KF = Math.min(WF, tF),
            zF = Math.round(pF / 2 + oF * KF),
            CF = Math.round(HF / 2 + vF * KF),
            qF = HF / 100 * (.85 + .25 * jF),
            gF = WF <= tF,
            iF = Math.round((gF ? 30 : 74) * qF),
            lF = Math.round((gF ? 58 : 26) * qF);
          return {
            x: zF,
            y: CF,
            rx: iF,
            ry: lF
          }
        }(FF, vF.level), {
          style: lF
        } = vF.glow;
        vF.glow.classList.toggle("Everywhere", null === FF), lF.setProperty("--glowX", `${zF}px`), lF.setProperty("--glowY", `${qF}px`), lF.setProperty("--glowRx", `${gF}px`), lF.setProperty("--glowRy", `${iF}px`), vF.element.style.transformOrigin = `${zF}px ${qF}px`, null === (oF = vF.animation) || void 0 === oF || oF.cancel();
        const sF = vF.element.animate([{
          opacity: 0,
          scale: .82,
          easing: "cubic-bezier(0.2, 0.8, 0.3, 1)"
        }, {
          opacity: vF.level,
          scale: 1,
          offset: .12,
          easing: "linear"
        }, {
          opacity: .8 * vF.level,
          offset: .38,
          easing: "cubic-bezier(0.4, 0, 0.7, 1)"
        }, {
          opacity: 0,
          scale: .92
        }], {
          duration: 520 + 180 * vF.level
        });
        vF.animation = sF;
        const ZF = vF;
        sF.onfinish = () => {
          ZF.animation === sF && (ZF.element.remove(), CF(this.flashes, ZF))
        }
      }
      clearHits() {
        for (const HF of this.arcs) {
          var FF, jF;
          null === (FF = HF.fade) || void 0 === FF || FF.cancel(), HF.fade = null, null === (jF = HF.pop) || void 0 === jF || jF.cancel(), HF.element.remove()
        }
        this.arcs.length = 0;
        for (const HF of this.flashes) {
          var pF;
          null === (pF = HF.animation) || void 0 === pF || pF.cancel(), HF.element.remove()
        }
        this.flashes.length = 0
      }
    }

    function KF(FF, jF) {
      return Math.abs(Math.atan2(Math.sin(FF - jF), Math.cos(FF - jF)))
    }

    function zF(FF) {
      return Math.max(0, Math.min(1, FF))
    }

    function CF(FF, jF) {
      const pF = FF.indexOf(jF); - 1 !== pF && FF.splice(pF, 1)
    }
  },
  41703: (FF, jF, pF) => {
    pF.d(jF, {
      d: () => tF
    });
    var HF = pF(38984),
      oF = pF(2259),
      vF = pF(41688),
      WF = pF(1429);

    function tF(FF) {
      let {
        status: jF,
        cards: pF
      } = FF;
      const tF = (0, oF.h)("localPlayerAlive");
      return (0, vF.j)() ? null : (0, WF.jsxs)(WF.Fragment, {
        children: [jF, tF && pF && (0, WF.jsx)(HF.h, {
          children: pF
        })]
      })
    }
  },
  41706: (FF, jF, pF) => {
    pF.d(jF, {
      d: () => sF,
      e: () => yF,
      i: () => iF,
      k: () => ZF
    });
    var HF = pF(51),
      oF = pF(1233),
      vF = pF.n(oF),
      WF = pF(1550),
      tF = pF(36217),
      KF = pF(39019),
      zF = pF(20),
      CF = pF(1314),
      qF = pF(1429);
    const gF = 10;

    function iF(FF) {
      let {
        waiting: jF,
        startsAt: pF,
        children: oF
      } = FF;
      const [vF, WF] = (0, HF.useState)(null), [KF, zF] = (0, HF.useState)(null), CF = (0, tF.m)(vF, KF);
      return (0, qF.jsx)("div", {
        ref: zF,
        className: "LobbyStatusContainer",
        style: null === CF ? void 0 : {
          top: CF
        },
        children: (0, qF.jsxs)("div", {
          ref: WF,
          className: "LobbyStatus",
          children: [(0, qF.jsx)(lF, {
            waiting: jF,
            startsAt: pF
          }), void 0 !== oF && (0, qF.jsx)("div", {
            className: "LobbyStatusRow",
            children: oF
          })]
        })
      })
    }

    function lF(FF) {
      let {
        waiting: jF,
        startsAt: pF
      } = FF;
      const {
        t: HF
      } = (0, CF.C)(), oF = (0, KF.h)(jF ? 0 : pF);
      return (0, qF.jsxs)("div", {
        className: "LobbyCountdown",
        children: [jF && (0, qF.jsx)("span", {
          className: "LobbyCountdownLabel",
          children: HF("clientGameLobby:waiting")
        }), !jF && (0, qF.jsxs)(qF.Fragment, {
          children: [(0, qF.jsx)("span", {
            className: "LobbyCountdownLabel",
            children: HF("clientGameLobby:startingIn")
          }), (0, qF.jsx)("span", {
            className: vF()("LobbyCountdownTime", {
              Soon: oF < gF
            }),
            children: (0, KF.c)(oF)
          })]
        })]
      })
    }

    function sF(FF) {
      let {
        count: jF,
        cap: pF,
        mine: HF,
        style: oF,
        label: WF,
        className: tF,
        title: KF
      } = FF;
      const {
        t: zF
      } = (0, CF.C)();
      return (0, qF.jsxs)("span", {
        className: vF()("LobbyPad", tF, {
          Mine: HF,
          Full: jF >= pF
        }),
        style: oF,
        title: KF,
        children: [WF, (0, qF.jsx)("span", {
          className: "LobbyPadCount",
          children: zF("clientGameLobby:teamCount", {
            count: jF,
            cap: pF
          })
        })]
      })
    }

    function ZF(FF) {
      let {
        onPad: jF
      } = FF;
      const {
        t: pF
      } = (0, CF.C)(), {
        isTouchScreen: HF
      } = (0, zF.p)(["isTouchScreen"]);
      return (0, qF.jsx)("span", {
        className: "LobbyTeamHint",
        children: pF(HF ? "clientGameLobby:teamHintTouch" : jF ? "clientGameLobby:teamHintSwitch" : "clientGameLobby:teamHintPick")
      })
    }

    function yF(FF) {
      let {
        count: jF,
        max: pF
      } = FF;
      const {
        t: HF
      } = (0, CF.C)();
      return (0, qF.jsxs)("span", {
        className: "LobbyPlayers",
        children: [(0, qF.jsx)(WF.e, {
          name: "user-group"
        }), HF("clientGameLobby:players", {
          count: jF,
          max: pF
        })]
      })
    }
  },
  41681: (FF, jF, pF) => {
    pF.d(jF, {
      b: () => WF,
      d: () => KF
    });
    var HF = pF(41684),
      oF = pF(23),
      vF = pF(40921);
    const WF = "clientGame:mapVote";
    class tF {
      constructor(FF, jF) {
        let pF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new vF.e;
        this.Hq = FF, this.sendCommand = jF, this.pacer = pF, this.view = {
          hidden: !1,
          pending: null
        }, this.unsent = !1, this.cardsKey = "", this.pendingTimer = null, this.unsubscribePacer = void 0, this.vote = FF => {
          this.unsent = !0, this.set({
            ...this.view,
            pending: FF
          }), this.flush()
        }, this.setHidden = FF => {
          this.set({
            ...this.view,
            hidden: FF
          })
        }, this.flush = () => {
          const FF = this.view.pending;
          this.unsent && null !== FF && this.pacer.tryStart() && (this.unsent = !1, this.sendCommand(`${HF.d} ${FF}`), this.clearPendingTimer(), this.pendingTimer = setTimeout((() => {
            this.pendingTimer = null, this.unsent || this.view.pending !== FF || this.set({
              ...this.view,
              pending: null
            })
          }), 5e3))
        }, this.unsubscribePacer = pF.subscribe(this.flush)
      }
      getView() {
        return this.view
      }
      onCards(FF) {
        const jF = FF.map((FF => FF[0])).join("\n");
        if (jF !== this.cardsKey) return this.cardsKey = jF, this.unsent = !1, void this.set({
          hidden: !1,
          pending: null
        });
        const pF = this.view.pending;
        if (null === pF) return;
        const HF = FF.find((FF => FF[0] === pF));
        (!HF || HF[6] && !this.unsent) && (this.unsent = !1, this.set({
          ...this.view,
          pending: null
        }))
      }
      dispose() {
        this.unsubscribePacer(), this.pacer.dispose(), this.clearPendingTimer()
      }
      clearPendingTimer() {
        null !== this.pendingTimer && (clearTimeout(this.pendingTimer), this.pendingTimer = null)
      }
      set(FF) {
        this.view = FF, this.Hq(FF)
      }
    }

    function KF(FF) {
      return new tF((FF => {
        oF.l.Hq(WF, FF, !0)
      }), (jF => {
        FF.sendCommand(jF)
      }))
    }
  },
  41709: (FF, jF, pF) => {
    pF.d(jF, {
      b: () => IF
    });
    var HF = pF(51),
      oF = pF(1233),
      vF = pF.n(oF),
      WF = pF(3262),
      tF = pF(41684),
      KF = pF(3143),
      zF = pF(1550),
      CF = pF(3162),
      qF = pF(2301),
      gF = pF(3160),
      iF = pF(1665),
      lF = pF(6171),
      sF = pF(3447),
      ZF = pF(2269),
      yF = pF(5701),
      JF = pF(3848),
      RF = pF(1659),
      DF = pF(20),
      hF = pF(2259),
      bF = pF(1314),
      OF = pF(1688),
      YF = pF(41681),
      XF = pF(1429);
    const QF = "MapVoteStripOpen",
      mF = 8;

    function IF(FF) {
      var jF, pF, oF, lF, sF;
      let {
        maps: hF,
        myVoteWeight: mF,
        votes: IF,
        imageDir: TF,
        mutationLabel: LF,
        className: xF
      } = FF;
      const {
        t: fF
      } = (0, bF.C)(), aF = (0, KF.usePurchasesAllowed)(), VF = mF > 1, EF = !VF && aF && (0, CF.b)(Date.now()), dF = (0, RF.j)(YF.b, IF.getView()), {
        isTouchScreen: nF,
        openInGameMenuName: BF,
        openEverythingMenuName: AF
      } = (0, DF.p)(["isTouchScreen", "openInGameMenuName", "openEverythingMenuName"]), UF = null !== BF || null !== AF, eF = (0, JF.e)();
      (0, yF.b)(!0, !nF && !dF.hidden && !UF && !eF, "mapVoteStrip", !0), (0, HF.useEffect)((() => {
        if (!dF.hidden && !nF) return document.body.classList.add(QF), () => {
          document.body.classList.remove(QF)
        }
      }), [dF.hidden, nF]);
      const GF = null !== (jF = null !== (pF = dF.pending) && void 0 !== pF ? pF : null === (oF = hF.find((FF => FF[6]))) || void 0 === oF ? void 0 : oF[0]) && void 0 !== jF ? jF : null,
        SF = null !== (lF = null === (sF = hF.find((FF => FF[0] === GF))) || void 0 === sF ? void 0 : sF[1]) && void 0 !== lF ? lF : null;
      return dF.hidden ? (0, XF.jsxs)("button", {
        type: "button",
        className: "MapVoteChip",
        "data-over-keys": "",
        ...(0, OF.f)((() => {
          IF.setHidden(!1)
        }), "pointerup"),
        children: [(0, XF.jsx)("span", {
          className: "MapVoteChipLabel",
          children: fF("clientGameLobby:mapVote")
        }), (0, XF.jsx)("span", {
          className: "MapVoteChipVote",
          children: null !== SF && void 0 !== SF ? SF : fF("clientGameLobby:notVoted")
        }), !nF && (0, XF.jsxs)("span", {
          className: "MapVoteChipShop",
          children: [fF("clientGameLobby:voteInShop"), (0, XF.jsx)(ZF.e, {
            noaAction: "OpenShop",
            padHidesKey: !0
          })]
        }), (0, XF.jsx)(zF.e, {
          name: "angle-up"
        })]
      }) : (0, XF.jsxs)("div", {
        className: vF()("MapVoteStrip", xF, {
          Touch: nF
        }),
        "data-over-keys": "",
        children: [(0, XF.jsxs)("div", {
          className: "MapVoteHeader",
          children: [(0, XF.jsx)("span", {
            className: "MapVoteTitle",
            children: fF(nF && EF ? "clientGameLobby:mapVote" : "clientGameLobby:voteTitle")
          }), (0, XF.jsx)("span", {
            className: "MapVoteHint",
            children: fF("clientGameLobby:voteHint")
          }), EF && (0, XF.jsxs)(iF.q, {
            className: "MapVoteHyper",
            touchPressOn: "pointerup",
            onClick: () => {
              (0, gF.o)("mapVotes", "hyperLimit")
            },
            children: [(0, XF.jsx)(qF.e, {}), fF(nF ? "clientGameLobby:hyperUpsellShort" : "clientGameLobby:hyperUpsell", {
              weight: WF.d
            })]
          }), (0, XF.jsxs)("button", {
            type: "button",
            className: "MapVoteHide",
            ...(0, OF.f)((() => {
              IF.setHidden(!0)
            }), "pointerup"),
            children: [fF("clientGameLobby:hide"), (0, XF.jsx)(zF.e, {
              name: "angle-down"
            })]
          })]
        }), (0, XF.jsx)("div", {
          className: "MapVoteCards",
          style: {
            "--map-cards": hF.length
          },
          children: hF.map(((FF, jF) => (0, XF.jsx)(MF, {
            map: FF,
            chance: (0, tF.h)(hF, jF),
            mine: GF === FF[0],
            doubleVote: VF,
            onVote: IF.vote,
            showHeads: !nF,
            imageDir: TF,
            mutationLabel: LF(FF[3])
          }, FF[0])))
        })]
      })
    }

    function MF(FF) {
      let {
        map: jF,
        chance: pF,
        mine: oF,
        doubleVote: tF,
        onVote: KF,
        showHeads: CF,
        imageDir: gF,
        mutationLabel: iF
      } = FF;
      const {
        t: sF
      } = (0, bF.C)(), [ZF, yF, JF, , RF, , , DF, hF] = jF, [YF, QF] = (0, HF.useState)(!1);
      return (0, XF.jsxs)("button", {
        type: "button",
        className: vF()("MapVoteCard", {
          Mine: oF
        }),
        "aria-pressed": oF,
        ...(0, OF.f)((() => {
          oF || KF(ZF)
        }), "pointerup"),
        children: [(0, XF.jsxs)("div", {
          className: "MapVoteCardImage",
          children: [null !== hF && (0, XF.jsx)(lF.c, {
            game: {
              schematicId: hF
            }
          }), null === hF && !YF && (0, XF.jsx)("img", {
            alt: "",
            src: `/textures/games/${gF}/${JF}`,
            onError: () => {
              QF(!0)
            }
          }), RF && (0, XF.jsx)("span", {
            className: "MapVoteCardNew",
            children: sF("clientGameLobby:new")
          }), null !== iF && (0, XF.jsx)("span", {
            className: "MapVoteCardMutation",
            children: iF
          }), oF && (0, XF.jsx)("span", {
            className: "MapVoteCardCheck",
            children: (0, XF.jsx)(zF.e, {
              name: "check"
            })
          })]
        }), (0, XF.jsxs)("div", {
          className: "MapVoteCardInfo",
          children: [(0, XF.jsx)("span", {
            className: "MapVoteCardName",
            children: yF
          }), oF && tF && (0, XF.jsxs)("span", {
            className: "MapVoteCardHyper",
            title: sF("clientGameLobby:hyperVote", {
              weight: WF.d
            }),
            children: [(0, XF.jsx)(qF.e, {}), sF("clientGameLobby:hyperVoteMark", {
              weight: WF.d
            })]
          }), (0, XF.jsxs)("span", {
            className: "MapVoteCardVotes",
            children: [DF.length, (0, XF.jsx)(zF.e, {
              name: "user"
            })]
          })]
        }), (0, XF.jsx)("div", {
          className: "MapVoteCardBar",
          children: (0, XF.jsx)("i", {
            style: {
              width: `${pF}%`
            }
          })
        }), (0, XF.jsxs)("div", {
          className: "MapVoteCardFooter",
          children: [CF && (0, XF.jsx)(TF, {
            voters: DF
          }), (0, XF.jsx)("span", {
            className: "MapVoteCardChance",
            children: sF("clientGameLobby:chance", {
              percent: pF
            })
          })]
        })]
      })
    }

    function TF(FF) {
      let {
        voters: jF
      } = FF;
      const pF = (0, hF.h)("players");
      return (0, XF.jsx)("span", {
        className: "MapVoteCardHeads",
        children: jF.slice(0, mF).map((FF => {
          var jF;
          const HF = null === (jF = pF.byId[FF]) || void 0 === jF ? void 0 : jF.cosmetics;
          return HF && (0, XF.jsx)(sF.d, {
            cosmetics: HF
          }, FF)
        }))
      })
    }
  },
  41686: (FF, jF, pF) => {
    pF.d(jF, {
      j: () => gF,
      c: () => lF,
      g: () => iF
    });
    var HF = pF(1233),
      oF = pF.n(HF),
      vF = pF(1550),
      WF = pF(1665),
      tF = pF(5687),
      KF = pF(6179),
      zF = pF(3581),
      CF = pF(41688),
      qF = pF(1429);

    function gF(FF) {
      let {
        titleId: jF,
        title: pF,
        meta: HF,
        className: KF,
        children: CF,
        footer: gF
      } = FF;
      return (0, qF.jsx)(tF.b, {
        close: zF.n,
        togglePointerLock: !1,
        className: "MatchBoardOverlay",
        children: (0, qF.jsxs)("section", {
          className: oF()("MatchBoard", KF),
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": jF,
          children: [(0, qF.jsxs)("header", {
            className: "MatchBoardHeader",
            children: [(0, qF.jsxs)("h2", {
              id: jF,
              className: "SmallTextBold",
              children: [(0, qF.jsx)(vF.e, {
                name: "list"
              }), pF]
            }), (0, qF.jsx)("div", {
              className: "MatchBoardMeta SmallTextBold",
              children: HF
            }), (0, qF.jsx)(WF.h, {
              className: "MatchBoardClose",
              onClick: zF.n
            })]
          }), (0, qF.jsx)("div", {
            className: "MatchBoardColumns",
            children: CF
          }), gF && (0, qF.jsx)("footer", {
            className: "MatchBoardFooter SmallTextBold",
            children: gF
          })]
        })
      })
    }

    function iF(FF) {
      let {
        columns: jF,
        teamStyle: pF,
        rows: HF,
        getRowKey: vF,
        renderRow: WF,
        className: tF
      } = FF;
      return (0, qF.jsx)("div", {
        className: oF()("MatchBoardColumn", tF),
        style: pF,
        children: (0, qF.jsx)(KF.c, {
          className: oF()("MatchBoardTable", {
            Team: void 0 !== pF
          }),
          columns: jF,
          rows: HF,
          getRowKey: vF,
          renderRow: WF
        })
      })
    }

    function lF(FF) {
      let {
        playerId: jF,
        name: pF,
        mine: HF,
        dead: vF,
        values: WF,
        lead: tF,
        note: KF,
        style: zF
      } = FF;
      return (0, qF.jsxs)("tr", {
        className: oF()({
          Mine: HF,
          Dead: vF
        }),
        style: zF,
        children: [(0, qF.jsx)("td", {
          children: (0, qF.jsxs)("span", {
            className: "MatchBoardName",
            children: [tF, (0, qF.jsx)(CF.b, {
              playerId: jF
            }), (0, qF.jsx)("span", {
              className: "MatchBoardNameText",
              children: pF
            }), KF && (0, qF.jsx)("small", {
              className: "MatchBoardNote",
              children: KF
            })]
          })
        }), WF.map(((FF, jF) => (0, qF.jsx)("td", {
          children: FF
        }, jF)))]
      })
    }
  },
  41737: (FF, jF, pF) => {
    pF.d(jF, {
      c: () => zF
    });
    var HF = pF(1233),
      oF = pF.n(HF),
      vF = pF(1550),
      WF = pF(1429);
    const tF = 19,
      KF = 2 * Math.PI * tF;

    function zF(FF) {
      let {
        secondsLeft: jF,
        totalSeconds: pF,
        done: HF,
        className: zF
      } = FF;
      const CF = pF > 0 ? Math.min(1, jF / pF) : 0;
      return (0, WF.jsxs)("div", {
        className: oF()("MatchCountdownRing", zF),
        children: [(0, WF.jsxs)("svg", {
          viewBox: "0 0 44 44",
          children: [(0, WF.jsx)("circle", {
            className: "MatchCountdownRingTrack",
            cx: "22",
            cy: "22",
            r: tF
          }), (0, WF.jsx)("circle", {
            className: "MatchCountdownRingFill",
            cx: "22",
            cy: "22",
            r: tF,
            strokeDasharray: KF,
            strokeDashoffset: KF * (1 - (HF ? 0 : CF))
          })]
        }), (0, WF.jsxs)("b", {
          className: "FullyFancyText",
          children: [HF && (0, WF.jsx)(vF.e, {
            name: "check"
          }), !HF && jF]
        })]
      })
    }
  },
  41728: (FF, jF, pF) => {
    pF.d(jF, {
      d: () => tF
    });
    var HF = pF(1550),
      oF = pF(41737),
      vF = pF(41688),
      WF = pF(1429);

    function tF(FF) {
      let {
        killerId: jF,
        eyebrow: pF,
        title: tF,
        detail: KF,
        state: zF
      } = FF;
      return (0, WF.jsxs)("div", {
        className: "MatchDeathKiller",
        children: [null !== jF && (0, WF.jsx)("div", {
          className: "MatchDeathHead",
          children: (0, WF.jsx)(vF.b, {
            playerId: jF
          })
        }), null === jF && (0, WF.jsx)("div", {
          className: "MatchDeathHead MatchDeathSkull",
          children: (0, WF.jsx)(HF.e, {
            name: "skull"
          })
        }), (0, WF.jsxs)("div", {
          className: "MatchDeathWho",
          children: [pF && (0, WF.jsx)("div", {
            className: "MatchDeathEyebrow SmallTextBold",
            children: pF
          }), (0, WF.jsx)("div", {
            className: "MatchDeathName FullyFancyText",
            children: tF
          }), KF && (0, WF.jsx)("div", {
            className: "MatchDeathDetail SmallTextBold",
            children: KF
          })]
        }), (0, WF.jsx)(oF.c, {
          secondsLeft: zF.secondsLeft,
          totalSeconds: zF.totalSeconds,
          done: zF.alive || zF.secondsLeft <= 0
        })]
      })
    }
  },
  41688: (FF, jF, pF) => {
    pF.d(jF, {
      b: () => qF,
      f: () => sF,
      g: () => lF,
      i: () => gF,
      j: () => iF,
      l: () => CF
    });
    var HF = pF(51),
      oF = pF(1233),
      vF = pF.n(oF),
      WF = pF(2259),
      tF = pF(3447),
      KF = pF(1396),
      zF = pF(1429);

    function CF() {
      const FF = (0, WF.h)("hiddenPlayerNames");
      return (0, HF.useCallback)((jF => "" === jF ? "" : (0, KF.e)(jF, FF)), [FF])
    }

    function qF(FF) {
      var jF;
      let {
        playerId: pF
      } = FF;
      const HF = null === (jF = (0, WF.h)("players").byId[pF]) || void 0 === jF ? void 0 : jF.cosmetics;
      return (0, zF.jsx)(tF.d, {
        cosmetics: null !== HF && void 0 !== HF ? HF : {}
      })
    }

    function gF() {
      return (0, WF.g)("players", (FF => FF.localId))
    }

    function iF() {
      return (0, WF.g)("connectedGame", (FF => FF.replay))
    }

    function lF(FF) {
      let {
        icon: jF,
        value: pF,
        label: HF,
        gold: oF = !1
      } = FF;
      return (0, zF.jsxs)("div", {
        className: "MatchStat",
        children: [(0, zF.jsxs)("b", {
          className: vF()("FullyFancyText", {
            Gold: oF
          }),
          children: [jF, pF]
        }), (0, zF.jsx)("span", {
          className: "SmallTextBold",
          children: HF
        })]
      })
    }

    function sF(FF) {
      let {
        children: jF
      } = FF;
      return (0, zF.jsx)("div", {
        className: "MatchResultsTitle FullyFancyText",
        children: jF
      })
    }
  },
  41726: (FF, jF, pF) => {
    pF.d(jF, {
      b: () => vF
    });
    var HF = pF(51),
      oF = pF(3581);

    function vF(FF) {
      (0, HF.useEffect)((() => {
        if (!FF) return;
        const jF = (0, oF.G)(oF.E);
        return () => {
          jF(), (0, oF.k)()
        }
      }), [FF])
    }
  },
  41746: (FF, jF, pF) => {
    pF.d(jF, {
      d: () => vF
    });
    var HF = pF(51);
    const oF = 3e3;

    function vF(FF, jF) {
      var pF;
      const vF = (0, HF.useRef)(performance.now()),
        WF = (0, HF.useRef)(jF);
      !jF && WF.current && (vF.current = performance.now()), WF.current = jF;
      const tF = (0, HF.useRef)(null);
      return FF && FF.at >= vF.current - oF && (tF.current = {
        diedAt: vF.current,
        wire: FF.wire
      }), (null === (pF = tF.current) || void 0 === pF ? void 0 : pF.diedAt) === vF.current ? tF.current.wire : null
    }
  },
  41712: (FF, jF, pF) => {
    pF.d(jF, {
      d: () => KF
    });
    var HF = pF(51),
      oF = pF(36217),
      vF = pF(2007);
    const WF = "--clientGameKillfeedOffset",
      tF = .3;

    function KF(FF, jF) {
      (0, HF.useLayoutEffect)((() => {
        if (!FF || null === jF) return;
        let pF = null;
        const HF = FF => {
            pF = FF, null === FF ? document.body.style.removeProperty(WF) : document.body.style.setProperty(WF, `${FF}px`)
          },
          KF = () => {
            var jF;
            const WF = document.querySelector(".InGameUi .Killfeed");
            if (!WF) return void HF(null);
            const KF = tF * (0, vF.getRemInPx)(),
              zF = WF.getBoundingClientRect().top - (null !== (jF = pF) && void 0 !== jF ? jF : KF);
            HF(Math.max(Math.ceil(KF), Math.ceil(FF.getBoundingClientRect().bottom + oF.d - zF)))
          },
          zF = new ResizeObserver(KF);
        zF.observe(FF);
        const CF = document.querySelector(`.InGameUi .${oF.i}`);
        return CF && zF.observe(CF), KF(), window.addEventListener("resize", KF), () => {
          zF.disconnect(), window.removeEventListener("resize", KF), HF(null)
        }
      }), [FF, jF])
    }
  },
  41718: (FF, jF, pF) => {
    pF.d(jF, {
      e: () => oF
    });
    var HF = pF(51);

    function oF(FF) {
      const [, jF] = (0, HF.useReducer)((FF => FF + 1), 0);
      (0, HF.useEffect)((() => {
        const pF = FF - performance.now();
        if (0 === FF || pF <= 0) return;
        const HF = window.setTimeout(jF, pF);
        return () => {
          window.clearTimeout(HF)
        }
      }), [FF])
    }
  },
  41684: (FF, jF, pF) => {
    pF.d(jF, {
      d: () => HF,
      h: () => oF
    });
    const HF = "mapvote";

    function oF(FF, jF) {
      const pF = FF.reduce(((FF, jF) => FF + jF[5]), 0);
      return 0 === pF ? 0 === FF.length ? 0 : Math.round(100 / FF.length) : Math.round(FF[jF][5] / pF * 100)
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);