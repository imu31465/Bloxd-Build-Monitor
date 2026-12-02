export const id = 296;
export const ids = [296];
export const modules = {
  42261: (VV, XV, PV) => {
    PV.d(XV, {
      b: () => pV
    });
    const tV = 1e3;

    function pV(VV, XV) {
      const PV = performance.now() + VV;
      return 0 !== XV && Math.abs(PV - XV) < tV ? XV : PV
    }
  },
  42255: (VV, XV, PV) => {
    PV.d(XV, {
      d: () => fV,
      g: () => IV
    });
    var tV = PV(32),
      pV = PV(1675);
    class fV {
      constructor(VV, XV) {
        this.sliceEvent = VV, this.slices = XV, this.seq = 0
      }
      get(VV) {
        return this.slices[VV]
      }
      set(VV, XV) {
        this.slices[VV] = XV, tV.j.mZ(this.sliceEvent(VV), XV, !0)
      }
      entry(VV) {
        return {
          seq: ++this.seq,
          at: performance.now(),
          wire: VV
        }
      }
    }

    function IV(VV, XV) {
      return (0, pV.e)(VV.sliceEvent(XV), (() => VV.get(XV)))
    }
  },
  42668: (VV, XV, PV) => {
    PV.r(XV), PV.d(XV, {
      default: () => GX
    });
    var tV = PV(70);
    const pV = "shootingLobby",
      fV = {
        Red: "#fc6464",
        Blue: "#4f94f1"
      };
    var IV = PV(3750),
      SV = PV(42490),
      gV = PV(42487),
      jV = PV(42234),
      ZV = PV(1250),
      cV = PV.n(ZV),
      bV = PV(1596),
      kV = PV(39555),
      LV = PV(1338),
      TV = PV(42243),
      wV = PV(42250),
      nV = PV(411);
    const eV = "shootingOverlays:";

    function sV(VV, XV) {
      var PV;
      return "tdm" === XV && lV(VV) ? fV[VV] : null !== (PV = (0, nV.yb)(VV)) && void 0 !== PV ? PV : "#ffffff"
    }

    function YV(VV, XV) {
      return {
        "--team": sV(VV, XV)
      }
    }
    const UV = {
        Red: `${eV}teamRed`,
        Blue: `${eV}teamBlue`
      },
      CV = {
        diamonds: `${eV}mutation_diamonds`,
        explosives: `${eV}mutation_explosives`,
        gungame: `${eV}mutation_gungame`
      };

    function lV(VV) {
      return Object.hasOwn(fV, VV)
    }
    const EV = {
      normal: "streak",
      explosives: "streak",
      diamonds: "diamonds",
      gungame: "kills"
    };

    function OV(VV) {
      return EV[VV]
    }
    var FV = PV(42255),
      KV = PV(1452);
    const rV = ["Red", "Blue"],
      WV = {
        streak: `${eV}scoreIs_streak`,
        diamonds: `${eV}scoreIs_diamonds`,
        kills: `${eV}scoreIs_kills`
      };

    function dV(VV) {
      var XV;
      let {
        store: PV,
        variation: tV
      } = VV;
      const {
        t: pV
      } = (0, LV.F)(), fV = (0, FV.g)(PV, "leaderboard"), IV = (0, FV.g)(PV, "hud"), [, SV = "lobby", , gV = "normal", , , jV = "", , , ZV = null] = null !== (XV = IV.wire) && void 0 !== XV ? XV : [], nV = (0, kV.g)("match" === SV ? IV.endsAt : 0), sV = (0, wV.h)(), YV = "tdm" === tV, lV = "normal" === gV ? null : CV[gV], EV = "Blue" === jV ? [...rV].reverse() : rV, dV = VV => "tdm" !== (null === ZV || void 0 === ZV ? void 0 : ZV[0]) ? 0 : "Red" === VV ? ZV[1] : ZV[2];
      return (0, KV.jsxs)(TV.i, {
        titleId: "shootingBoardTitle",
        title: pV(YV ? `${eV}teamDeathmatch` : `${eV}freeForAll`),
        className: cV()({
          ShootingBoardFfa: !YV
        }),
        meta: (0, KV.jsxs)(KV.Fragment, {
          children: [lV && (0, KV.jsx)("span", {
            children: pV(lV)
          }), "match" === SV && (0, KV.jsxs)("span", {
            children: [(0, KV.jsx)(bV.e, {
              name: "stopwatch"
            }), " ", (0, kV.c)(nV)]
          })]
        }),
        footer: (0, KV.jsxs)(KV.Fragment, {
          children: [(0, KV.jsx)("span", {
            children: pV(WV[OV(gV)])
          }), (0, KV.jsx)("span", {
            children: pV(`${eV}kdLegend`)
          })]
        }),
        children: [YV && EV.map((VV => (0, KV.jsx)(aV, {
          title: pV(UV[VV]),
          team: {
            id: VV,
            score: dV(VV),
            mine: VV === jV
          },
          rows: fV.filter((XV => XV[2] === VV)),
          localId: sV
        }, VV))), !YV && (0, KV.jsx)(aV, {
          title: pV(`${eV}players`),
          team: null,
          rows: fV,
          localId: sV
        })]
      })
    }

    function aV(VV) {
      let {
        title: XV,
        team: PV,
        rows: tV,
        localId: pV
      } = VV;
      const {
        t: fV
      } = (0, LV.F)(), IV = (0, wV.n)(), SV = [{
        key: "name",
        header: (0, KV.jsxs)("span", {
          className: "MatchBoardTeam",
          children: [(0, KV.jsxs)("span", {
            children: [XV, (null === PV || void 0 === PV ? void 0 : PV.mine) && (0, KV.jsxs)("span", {
              className: "MatchBoardYou",
              children: [" \xb7 ", fV(`${eV}you`)]
            })]
          }), PV && (0, KV.jsx)("b", {
            children: PV.score
          })]
        })
      }, {
        key: "kills",
        header: (0, KV.jsx)("abbr", {
          title: fV(`${eV}kills`),
          children: fV(`${eV}killsShort`)
        })
      }, {
        key: "deaths",
        header: (0, KV.jsx)("abbr", {
          title: fV(`${eV}deaths`),
          children: fV(`${eV}deathsShort`)
        })
      }, {
        key: "score",
        header: fV(`${eV}score`)
      }];
      return (0, KV.jsx)(TV.f, {
        columns: SV,
        teamStyle: PV ? YV(PV.id, "tdm") : void 0,
        rows: tV,
        getRowKey: VV => VV[0],
        renderRow: (VV, XV) => {
          const [tV, fV, SV, gV, jV, ZV, bV] = VV, kV = XV + 1;
          return (0, KV.jsx)(TV.b, {
            playerId: tV,
            name: IV(fV),
            mine: tV === pV,
            dead: !bV,
            style: PV ? void 0 : YV(SV, "ffa"),
            lead: !PV && (0, KV.jsx)("span", {
              className: cV()("ShootingBoardPlace", `Place${kV}`),
              children: kV
            }),
            values: [gV, jV, ZV]
          })
        }
      })
    }
    var iV = PV(42261);

    function zV(VV) {
      return `shooting:${VV}`
    }
    class uV extends FV.d {
      constructor() {
        super(zV, {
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
      Oc(VV, XV) {
        switch (VV) {
          case "shootingHud":
            return this.receiveHud(XV), !0;
          case pV: {
            const VV = XV;
            return this.set("lobby", {
              wire: VV,
              startsAt: "lobby" === VV[0] ? (0, iV.b)(VV[2], this.get("lobby").startsAt) : 0
            }), !0
          }
          case "shootingRoundEnd": {
            const VV = XV;
            return this.set("roundEnd", {
              wire: VV,
              lobbyAt: "roundEnd" === VV[0] ? performance.now() + VV[17] : 0
            }), !0
          }
          case "shootingLeaderboard":
            return this.set("leaderboard", XV), !0;
          case "shootingKillfeed":
            return this.set("killfeed", [...this.get("killfeed").slice(-11), this.entry(XV)]), !0;
          case "shootingEvent":
            return this.receiveEvent(XV), !0;
          default:
            return !1
        }
      }
      receiveHud(VV) {
        var XV;
        const PV = this.get("hud"),
          tV = (null === (XV = PV.wire) || void 0 === XV ? void 0 : XV[1]) === VV[1];
        PV.wire && !tV && (this.set("kill", null), this.set("tier", null), this.set("death", null)), this.set("hud", {
          wire: VV,
          endsAt: (0, iV.b)(VV[4], tV ? PV.endsAt : 0),
          spawnProtectionEndsAt: 0 === VV[13] ? 0 : (0, iV.b)(VV[13], PV.spawnProtectionEndsAt)
        })
      }
      receiveEvent(VV) {
        switch (VV[0]) {
          case "kill":
            this.set("kill", this.entry(VV));
            break;
          case "tier":
            this.set("tier", this.entry(VV));
            break;
          case "death":
            this.set("death", this.entry(VV))
        }
      }
    }
    var vV = PV(42264),
      DV = PV(42269),
      BV = PV(42277);

    function QV(VV) {
      var XV;
      let {
        store: PV,
        votes: tV,
        variation: pV
      } = VV;
      const {
        t: fV
      } = (0, LV.F)(), IV = (0, FV.g)(PV, "lobby");
      if ("lobby" !== IV.wire[0]) return null;
      const SV = IV.wire;
      return (0, KV.jsx)(vV.d, {
        status: (0, KV.jsx)(oV, {
          wire: SV,
          startsAt: IV.startsAt,
          variation: pV
        }),
        cards: SV[9].length > 0 && (0, KV.jsx)(BV.c, {
          maps: SV[9],
          myVoteWeight: null !== (XV = SV[10]) && void 0 !== XV ? XV : 1,
          votes: tV,
          imageDir: "shooting",
          mutationLabel: VV => "normal" === VV ? null : fV(CV[VV])
        })
      })
    }
    const oV = (0, tV.memo)((function(VV) {
      let {
        wire: XV,
        startsAt: PV,
        variation: tV
      } = VV;
      const {
        t: pV
      } = (0, LV.F)(), [, fV, , IV, SV, gV, jV, ZV, cV] = XV;
      return (0, KV.jsxs)(DV.j, {
        waiting: "waiting" === fV,
        startsAt: PV,
        children: ["tdm" === tV && (0, KV.jsxs)(KV.Fragment, {
          children: [(0, KV.jsx)(DV.d, {
            label: pV(UV.Blue),
            count: jV,
            cap: ZV,
            mine: "Blue" === cV,
            style: YV("Blue", "tdm")
          }), (0, KV.jsx)(DV.m, {
            onPad: "" !== cV
          }), (0, KV.jsx)(DV.d, {
            label: pV(UV.Red),
            count: gV,
            cap: ZV,
            mine: "Red" === cV,
            style: YV("Red", "tdm")
          })]
        }), "ffa" === tV && (0, KV.jsx)(DV.g, {
          count: IV,
          max: SV
        })]
      })
    }));
    var hV = PV(24),
      qV = PV(1728),
      GV = PV(39435),
      JV = PV(36623),
      NV = PV(2288),
      RV = PV(42282);
    const MV = (0, tV.memo)((function(VV) {
      let {
        wire: XV,
        endsAt: PV,
        leaderboard: pV
      } = VV;
      const {
        t: fV
      } = (0, LV.F)(), {
        isTouchScreen: IV
      } = (0, hV.k)(["isTouchScreen"]), [SV, gV] = (0, tV.useState)(null), [jV, ZV] = (0, tV.useState)(null), cV = (0, JV.n)(jV, SV, IV);
      (0, RV.b)(SV, cV);
      const [, , bV, kV, , TV, wV, nV, eV, sV, YV] = XV, UV = TV > 0 ? fV("cubeWarfareHud:firstTo", {
        target: TV
      }) : fV("cubeWarfareHud:timeLeft");
      return (0, KV.jsxs)("div", {
        ref: gV,
        className: "CubeWarfareScoreBarContainer",
        style: null === cV ? void 0 : {
          top: cV
        },
        children: [(0, KV.jsxs)("div", {
          ref: ZV,
          className: "CubeWarfareScoreBar",
          children: ["tdm" === sV[0] && (0, KV.jsx)(yV, {
            myTeam: wV,
            redScore: sV[1],
            blueScore: sV[2],
            leaderboard: pV,
            target: "diamonds" === kV ? TV : 0,
            clock: (0, KV.jsx)(AV, {
              endsAt: PV,
              label: UV
            })
          }), "ffa" === sV[0] && (0, KV.jsx)(xV, {
            myTeam: wV,
            myScore: eV,
            myRank: sV[1],
            playerCount: sV[2],
            leader: sV[3],
            second: sV[4],
            spectating: nV,
            target: TV,
            clock: (0, KV.jsx)(AV, {
              endsAt: PV,
              label: UV
            })
          })]
        }), null !== YV && (0, KV.jsxs)("div", {
          className: "CubeWarfareScoreLine SmallTextBold",
          children: [(0, KV.jsx)("span", {
            children: fV("cubeWarfareHud:gungameKills", {
              kills: YV[0],
              target: TV
            })
          }), "" !== YV[2] && (0, KV.jsxs)(KV.Fragment, {
            children: [(0, KV.jsx)("span", {
              "aria-hidden": !0,
              children: "\xb7"
            }), (0, KV.jsx)("span", {
              children: fV("cubeWarfareHud:nextWeapon")
            }), (0, KV.jsx)("span", {
              className: "CubeWarfareScoreLineItem",
              children: (0, KV.jsx)(NV.e, {
                itemName: YV[2],
                amount: 0,
                gunTransform: "none"
              })
            })]
          })]
        }), null === YV && "diamonds" === kV && (0, KV.jsxs)("div", {
          className: "CubeWarfareScoreLine SmallTextBold",
          children: [(0, KV.jsx)("span", {
            className: "CubeWarfareScoreLineItem",
            children: (0, KV.jsx)(NV.e, {
              itemName: "Diamond",
              amount: 0
            })
          }), (0, KV.jsx)("span", {
            children: fV("cubeWarfareHud:collectDiamonds")
          })]
        }), null === YV && "diamonds" !== kV && "tdm" === bV && !nV && (0, KV.jsxs)("div", {
          className: "CubeWarfareScoreLine SmallTextBold",
          children: [(0, KV.jsx)("span", {
            children: fV("cubeWarfareHud:yourScore")
          }), (0, KV.jsx)("b", {
            children: eV
          })]
        })]
      })
    }));

    function AV(VV) {
      let {
        endsAt: XV,
        label: PV
      } = VV;
      const tV = (0, kV.g)(XV);
      return (0, KV.jsxs)("div", {
        className: "CubeWarfareClock",
        children: [(0, KV.jsx)("div", {
          className: cV()("CubeWarfareClockTime", {
            Urgent: tV < 60
          }),
          children: (0, kV.c)(tV)
        }), (0, KV.jsx)("div", {
          className: "CubeWarfareClockLabel",
          children: PV
        })]
      })
    }

    function yV(VV) {
      const {
        t: XV
      } = (0, LV.F)(), PV = XV => VV.leaderboard.filter((VV => VV[2] === XV)), tV = {
        team: "Red",
        name: XV(UV.Red),
        score: VV.redScore,
        members: PV("Red")
      }, pV = {
        team: "Blue",
        name: XV(UV.Blue),
        score: VV.blueScore,
        members: PV("Blue")
      }, [fV, IV] = "Blue" === VV.myTeam ? [pV, tV] : [tV, pV], SV = (PV, tV) => (0, KV.jsxs)("div", {
        className: cV()("CubeWarfareSide", tV, `Team-${PV.team}`, {
          Mine: PV.team === VV.myTeam
        }),
        style: YV(PV.team, "tdm"),
        children: [PV.team === VV.myTeam && (0, KV.jsx)("span", {
          className: "CubeWarfareYouTag",
          children: XV("shootingOverlays:you")
        }), (0, KV.jsx)("div", {
          className: "CubeWarfareHeads",
          children: PV.members.map((VV => {
            let [XV, , , , , , PV] = VV;
            return (0, KV.jsx)("span", {
              className: cV()("CubeWarfareHead", {
                Dead: !PV
              }),
              children: (0, KV.jsx)(wV.b, {
                playerId: XV
              })
            }, XV)
          }))
        }), (0, KV.jsxs)("div", {
          className: "CubeWarfareSideText",
          children: [(0, KV.jsx)("div", {
            className: "CubeWarfareSideName",
            children: (0, KV.jsx)("span", {
              className: "CubeWarfareSideLabel",
              children: PV.name
            })
          }), (0, KV.jsx)("div", {
            className: "CubeWarfareSideScore SmallTextBold",
            children: PV.score
          })]
        }), (0, KV.jsx)(HV, {
          score: PV.score,
          target: VV.target
        })]
      });
      return (0, KV.jsxs)(KV.Fragment, {
        children: [SV(fV, "Left"), VV.clock, SV(IV, "Right")]
      })
    }

    function xV(VV) {
      var XV;
      const {
        t: PV
      } = (0, LV.F)(), tV = (0, wV.n)(), pV = null !== (XV = VV.second) && void 0 !== XV ? XV : VV.spectating || VV.playerCount > 1 ? VV.leader : null;
      return (0, KV.jsxs)(KV.Fragment, {
        children: [!VV.spectating && (0, KV.jsxs)("div", {
          className: cV()("CubeWarfareSide", "Left", "Mine", "Ffa"),
          style: {
            "--team": (0, nV.yb)(VV.myTeam)
          },
          children: [(0, KV.jsx)("span", {
            className: "CubeWarfareYouTag",
            children: PV("shootingOverlays:you")
          }), (0, KV.jsxs)("div", {
            className: "CubeWarfareSideText",
            children: [(0, KV.jsx)("div", {
              className: "CubeWarfareSideName",
              children: (0, KV.jsx)("span", {
                className: "CubeWarfareSideLabel",
                children: PV("cubeWarfareHud:rank", {
                  rank: VV.myRank
                })
              })
            }), (0, KV.jsx)("div", {
              className: "CubeWarfareSideScore SmallTextBold",
              children: VV.myScore
            })]
          }), (0, KV.jsx)(HV, {
            score: VV.myScore,
            target: VV.target
          })]
        }), VV.clock, null !== pV && (0, KV.jsxs)("div", {
          className: cV()("CubeWarfareSide", "Right", "Ffa"),
          children: [(0, KV.jsxs)("div", {
            className: "CubeWarfareSideText",
            children: [(0, KV.jsxs)("div", {
              className: "CubeWarfareSideName",
              children: [(0, KV.jsx)("span", {
                className: "CubeWarfareSideLabel",
                children: null !== VV.second ? PV("cubeWarfareHud:second") : PV("cubeWarfareHud:leader")
              }), (0, KV.jsx)("span", {
                className: "CubeWarfareSideWho",
                children: tV(pV[1])
              })]
            }), (0, KV.jsx)("div", {
              className: "CubeWarfareSideScore SmallTextBold",
              children: pV[2]
            })]
          }), (0, KV.jsx)(HV, {
            score: pV[2],
            target: VV.target
          })]
        })]
      })
    }

    function HV(VV) {
      let {
        score: XV,
        target: PV
      } = VV;
      return (0, KV.jsx)("div", {
        className: cV()("CubeWarfareStrip", {
          Progress: PV > 0
        }),
        children: PV > 0 && (0, KV.jsx)("i", {
          style: {
            transform: `scaleX(${Math.min(1,XV/PV)})`
          }
        })
      })
    }
    var mV = PV(39510);
    const VX = (0, tV.memo)((function(VV) {
      let {
        wire: XV
      } = VV;
      const {
        isTouchScreen: PV
      } = (0, hV.k)(["isTouchScreen"]);
      return PV ? (0, KV.jsx)("div", {
        className: "CubeWarfarePerkColumnTouch",
        children: (0, KV.jsx)(XX, {
          wire: XV,
          touch: !0
        })
      }) : (0, KV.jsx)(mV.g, {
        placement: "bottomLeft",
        children: (0, KV.jsx)(XX, {
          wire: XV
        })
      })
    }));

    function XX(VV) {
      let {
        wire: XV,
        touch: PV = !1
      } = VV;
      const {
        t: tV
      } = (0, LV.F)(), pV = XV[11], fV = XV[12], IV = fV.findIndex((VV => {
        let [, XV] = VV;
        return pV < XV
      }));
      return (0, KV.jsxs)("div", {
        className: "CubeWarfarePerkColumn",
        children: [(0, KV.jsxs)("div", {
          className: "CubeWarfarePerkPoints SmallTextBold",
          children: [(0, KV.jsx)(bV.e, {
            name: "crosshairs"
          }), pV]
        }), fV.map(((VV, XV) => {
          let [SV, gV, jV, ZV, kV] = VV;
          const LV = pV >= gV,
            TV = 0 === XV ? 0 : fV[XV - 1][1],
            wV = LV ? 1 : XV === IV ? Math.max(0, (pV - TV) / (gV - TV)) : 0;
          return (0, KV.jsxs)("div", {
            className: cV()("CubeWarfarePerk", {
              Active: kV,
              Reached: LV,
              Next: XV === IV
            }),
            children: [(0, KV.jsxs)("div", {
              className: "CubeWarfarePerkTile",
              children: [!LV && (0, KV.jsx)("div", {
                className: "CubeWarfarePerkFill",
                style: {
                  transform: `scaleY(${wV})`
                }
              }), (0, KV.jsx)(bV.e, {
                name: ZV || "lock"
              })]
            }), (0, KV.jsxs)("div", {
              className: "CubeWarfarePerkText SmallTextBold",
              children: [(0, KV.jsx)("span", {
                className: "CubeWarfarePerkName",
                children: jV || tV("cubeWarfareHud:tier", {
                  tier: SV
                })
              }), (0, KV.jsxs)("small", {
                children: [LV && tV(kV ? "cubeWarfareHud:active" : "cubeWarfareHud:noPerk"), !LV && !PV && tV("cubeWarfareHud:toGo", {
                  count: gV - pV
                }), !LV && PV && (0, KV.jsxs)(KV.Fragment, {
                  children: [(0, KV.jsx)(bV.e, {
                    name: "crosshairs"
                  }), " ", gV]
                })]
              })]
            })]
          }, SV)
        }))]
      })
    }
    var PX = PV(42287);
    const tX = ["", "", "cubeWarfareHud:doubleKill", "cubeWarfareHud:tripleKill", "cubeWarfareHud:quadKill", "cubeWarfareHud:rampage"];

    function pX(VV) {
      let {
        store: XV
      } = VV;
      const PV = gX((0, FV.g)(XV, "kill"), 2500),
        tV = (0, wV.n)();
      return PV ? (0, KV.jsx)(IX, {
        victimName: tV(PV.wire[2]),
        headshot: PV.wire[4],
        killsThisLife: PV.wire[5],
        gold: PV.wire[6]
      }, PV.seq) : null
    }

    function fX(VV) {
      let {
        store: XV
      } = VV;
      const PV = gX((0, FV.g)(XV, "tier"), 3500);
      return PV ? (0, KV.jsx)(SX, {
        tier: PV.wire[1],
        perk: PV.wire[2],
        icon: PV.wire[3]
      }, PV.seq) : null
    }

    function IX(VV) {
      let {
        victimName: XV,
        headshot: PV,
        killsThisLife: tV,
        gold: pV
      } = VV;
      const {
        t: fV
      } = (0, LV.F)(), IV = tX[Math.min(tV, tX.length - 1)];
      return (0, KV.jsxs)("div", {
        className: "CubeWarfareKillPop",
        children: [IV && (0, KV.jsx)("div", {
          className: "CubeWarfareMultiKill SmallTextBold",
          children: fV(IV)
        }), (0, KV.jsxs)("div", {
          className: "CubeWarfareKillLine SmallTextBold",
          children: [(0, KV.jsx)("span", {
            className: "CubeWarfareKillTag",
            children: fV("cubeWarfareHud:eliminated")
          }), (0, KV.jsx)("span", {
            className: "CubeWarfareKillName",
            children: XV
          })]
        }), (0, KV.jsxs)("div", {
          className: "CubeWarfareKillRewards",
          children: [pV > 0 && (0, KV.jsxs)("span", {
            className: "CubeWarfareReward Gold SmallTextBold",
            children: [`+${pV}`, (0, KV.jsx)(bV.e, {
              name: "coins",
              className: "CubeWarfareCoin"
            })]
          }), PV && (0, KV.jsxs)("span", {
            className: "CubeWarfareReward Headshot SmallTextBold",
            children: [(0, KV.jsx)(bV.e, {
              name: "crosshairs"
            }), fV("shootingOverlays:headshot")]
          })]
        })]
      })
    }

    function SX(VV) {
      let {
        tier: XV,
        perk: PV,
        icon: tV
      } = VV;
      const {
        t: pV
      } = (0, LV.F)();
      return (0, KV.jsxs)("div", {
        className: "CubeWarfareTierBanner",
        children: [(0, KV.jsx)("div", {
          className: "CubeWarfareTierIcon",
          children: (0, KV.jsx)(bV.e, {
            name: tV || "crosshairs"
          })
        }), (0, KV.jsxs)("div", {
          children: [(0, KV.jsx)("div", {
            className: "CubeWarfareTierTitle",
            children: pV("cubeWarfareHud:tierReached", {
              tier: XV
            })
          }), (0, KV.jsx)("div", {
            className: "CubeWarfareTierPerk SmallTextBold",
            children: PV ? pV("cubeWarfareHud:perkActive", {
              perk: PV
            }) : pV("cubeWarfareHud:noPerk")
          })]
        })]
      })
    }

    function gX(VV, XV) {
      return (0, PX.b)(VV ? VV.at + XV : 0), VV && performance.now() - VV.at < XV ? VV : null
    }
    var jX = PV(3727);

    function ZX() {
      var VV, XV;
      const PV = null === (VV = (0, jX.k)("currencyAmounts")) || void 0 === VV || null === (XV = VV.gold) || void 0 === XV ? void 0 : XV.amount,
        [pV, fV] = (0, tV.useState)(0),
        IV = (0, tV.useRef)(PV);
      return (0, tV.useEffect)((() => {
        void 0 !== PV && void 0 !== IV.current && PV > IV.current && fV((VV => VV + 1)), IV.current = PV
      }), [PV]), void 0 === PV ? null : (0, KV.jsx)(mV.g, {
        placement: "statBars",
        children: (0, KV.jsxs)("div", {
          className: cV()("CubeWarfareWallet SmallTextBold", {
            Bump: pV > 0
          }),
          children: [(0, KV.jsx)(bV.e, {
            name: "coins",
            className: "CubeWarfareCoin"
          }), PV]
        }, pV)
      })
    }

    function cX(VV) {
      let {
        endsAt: XV
      } = VV;
      return 0 === XV ? null : (0, KV.jsx)(kX, {
        endsAt: XV
      }, XV)
    }

    function bX(VV) {
      let {
        endsAt: XV
      } = VV;
      return (0, PX.b)(XV), XV <= performance.now() ? null : (0, KV.jsx)("div", {
        className: "CubeWarfareProtectionEdge"
      })
    }

    function kX(VV) {
      let {
        endsAt: XV
      } = VV;
      const {
        t: PV
      } = (0, LV.F)(), [pV] = (0, tV.useState)((() => Math.max(0, XV - performance.now())));
      return (0, PX.b)(XV), XV <= performance.now() ? null : (0, KV.jsxs)("div", {
        className: "CubeWarfareProtection",
        children: [(0, KV.jsx)(bV.e, {
          name: "shield-halved",
          className: "CubeWarfareProtectionIcon"
        }), (0, KV.jsxs)("div", {
          className: "CubeWarfareProtectionText SmallTextBold",
          children: [PV("cubeWarfareHud:spawnProtected"), (0, KV.jsx)("small", {
            children: PV("cubeWarfareHud:spawnProtectedHint")
          })]
        }), (0, KV.jsx)("div", {
          className: "CubeWarfareProtectionDrain",
          style: {
            "--cubeWarfareDrainMs": `${pV}ms`
          }
        })]
      })
    }
    var LX = PV(42284),
      TX = PV(2349);
    const wX = VV => {
      var XV;
      const PV = null === (XV = VV.attributes.customAttributes) || void 0 === XV ? void 0 : XV.shotsLeft;
      return "number" === typeof PV && VV.clipSize ? (0, KV.jsx)(nX, {
        item: VV,
        shotsLeft: PV,
        clipSize: VV.clipSize
      }) : null
    };

    function nX(VV) {
      let {
        item: XV,
        shotsLeft: PV,
        clipSize: pV
      } = VV;
      const {
        t: fV
      } = (0, LV.F)(), IV = function(VV, XV, PV) {
        const [pV, fV] = (0, tV.useState)(null), IV = (0, tV.useRef)(VV), SV = (0, tV.useRef)(0);
        return (0, qV.f)("middleScreenBarInitiate", (VV => {
          let {
            duration: PV
          } = VV;
          PV >= 400 && IV.current < XV && fV({
            key: ++SV.current,
            ms: PV
          })
        })), (0, qV.f)("middleScreenBarRemove", (() => {
          fV(null)
        })), (0, tV.useEffect)((() => {
          const XV = VV > IV.current;
          IV.current = VV, XV && fV(null)
        }), [VV]), (0, tV.useEffect)((() => {
          fV(null)
        }), [PV]), (0, tV.useEffect)((() => {
          if (!pV) return;
          const VV = window.setTimeout((() => {
            fV(null)
          }), pV.ms);
          return () => {
            window.clearTimeout(VV)
          }
        }), [pV]), pV
      }(PV, pV, XV.instance), SV = PV <= Math.ceil(.25 * pV);
      return (0, KV.jsx)(mV.g, {
        placement: "statBars",
        children: (0, KV.jsxs)("div", {
          className: cV()("CubeWarfareAmmo", {
            Low: SV,
            Reloading: null !== IV
          }),
          children: [null === IV && (0, KV.jsxs)(KV.Fragment, {
            children: [(0, KV.jsx)("span", {
              className: "CubeWarfareAmmoMag SmallTextBold",
              children: PV
            }), (0, KV.jsx)("span", {
              className: "CubeWarfareAmmoClip SmallTextBold",
              children: `/ ${pV}`
            })]
          }), null !== IV && (0, KV.jsxs)("span", {
            className: "CubeWarfareAmmoReloading SmallTextBold",
            children: [fV("cubeWarfareHud:reloading"), (0, KV.jsx)("i", {
              className: "CubeWarfareAmmoReloadBar",
              style: {
                "--cubeWarfareReloadMs": `${IV.ms}ms`
              }
            }, IV.key)]
          }), (0, KV.jsx)("span", {
            className: "CubeWarfareAmmoGun",
            children: (0, KV.jsx)(NV.e, {
              itemName: XV.name,
              amount: 0,
              gunTransform: "none"
            })
          }), SV && null === IV && (0, KV.jsx)(TX.d, {
            noaAction: "ReloadGun",
            className: "CubeWarfareAmmoKey",
            padHidesKey: !0
          })]
        })
      })
    }

    function eX(VV) {
      let {
        store: XV
      } = VV;
      const PV = (0, FV.g)(XV, "hud"),
        pV = (0, FV.g)(XV, "leaderboard"),
        fV = (0, wV.k)();
      ! function(VV) {
        (0, tV.useEffect)((() => {
          const XV = (0, GV.u)({
              headshot: (XV, PV) => {
                var tV;
                const pV = performance.now(),
                  fV = VV.get("killfeed").findLast((VV => {
                    let {
                      at: tV,
                      wire: fV
                    } = VV;
                    return fV[0] === XV && fV[1] === PV && pV - tV < 3e3
                  }));
                return null !== (tV = null === fV || void 0 === fV ? void 0 : fV.wire[3]) && void 0 !== tV && tV
              },
              streakLabel: VV => `\xd7${VV}`
            }),
            PV = (0, GV.q)(wX);
          return () => {
            XV(), PV()
          }
        }), [VV])
      }(XV);
      const IV = PV.wire;
      if (!IV || "match" !== IV[1] || fV) return null;
      const SV = !IV[7];
      return (0, KV.jsxs)("div", {
        className: "CubeWarfareHud",
        children: [(0, KV.jsx)(MV, {
          wire: IV,
          endsAt: PV.endsAt,
          leaderboard: pV
        }), SV && (0, KV.jsxs)(KV.Fragment, {
          children: [(0, KV.jsx)(VX, {
            wire: IV
          }), (0, KV.jsx)(sX, {
            store: XV,
            protectionEndsAt: PV.spawnProtectionEndsAt
          }), (0, KV.jsx)(ZX, {}), (0, KV.jsx)(bX, {
            endsAt: PV.spawnProtectionEndsAt
          })]
        })]
      })
    }

    function sX(VV) {
      let {
        store: XV,
        protectionEndsAt: PV
      } = VV;
      const {
        isTouchScreen: tV
      } = (0, hV.k)(["isTouchScreen"]), pV = (0, qV.j)("aimingOverlay", "none"), fV = (0, KV.jsx)(cX, {
        endsAt: PV
      }), IV = (0, KV.jsx)(fX, {
        store: XV
      }), SV = (0, KV.jsx)(pX, {
        store: XV
      });
      if (!tV) return (0, KV.jsxs)(LX.e, {
        place: "OverHotbar",
        children: [fV, IV, SV]
      });
      const gV = "sniper" === pV;
      return (0, KV.jsxs)(KV.Fragment, {
        children: [(0, KV.jsxs)(LX.e, {
          place: "AboveCrosshair",
          hidden: gV,
          children: [fV, SV]
        }), (0, KV.jsx)(LX.e, {
          place: "BelowCrosshair",
          hidden: gV,
          children: IV
        })]
      })
    }
    var YX = PV(42294),
      UX = PV(396),
      CX = PV(1736),
      lX = PV(42302),
      EX = PV(42309);

    function OX(VV) {
      var XV;
      let {
        store: PV,
        variation: tV,
        state: pV
      } = VV;
      const {
        t: fV
      } = (0, LV.F)(), IV = (0, FV.g)(PV, "death"), SV = (0, FV.g)(PV, "leaderboard"), gV = (0, wV.n)(), jV = (0, EX.d)(IV, pV.alive), [, ZV, cV, kV, TV, nV, YV, UV, CV] = null !== jV && void 0 !== jV ? jV : [], lV = "player" === ZV && "" !== cV, EV = null === (XV = SV.find((VV => VV[0] === cV))) || void 0 === XV ? void 0 : XV[2];
      return (0, KV.jsxs)("div", {
        className: "ShootingDeathCard MatchDeathCard",
        style: {
          "--team": lV && EV ? sV(EV, tV) : void 0
        },
        children: [(0, KV.jsx)(lX.c, {
          killerId: lV && null !== cV && void 0 !== cV ? cV : null,
          eyebrow: lV && fV(`${eV}killedBy`),
          title: lV ? gV(null !== kV && void 0 !== kV ? kV : "") : fV(FX(ZV)),
          detail: TV && (0, KV.jsxs)(KV.Fragment, {
            children: [(0, KV.jsx)("span", {
              className: "ShootingDeathGun",
              children: (0, KV.jsx)(NV.e, {
                itemName: TV,
                amount: 0,
                gunTransform: "none"
              })
            }), (0, KV.jsx)("span", {
              children: TV
            }), nV && (0, KV.jsxs)("span", {
              className: "ShootingDeathHeadshot",
              children: [(0, KV.jsx)(bV.e, {
                name: "crosshairs"
              }), " ", fV(`${eV}headshot`)]
            })]
          }),
          state: pV
        }), jV && (0, KV.jsxs)("div", {
          className: "ShootingDeathLife",
          children: [(0, KV.jsx)(wV.d, {
            value: String(YV),
            label: fV(`${eV}killsThisLife`)
          }), (0, KV.jsx)(wV.d, {
            icon: (0, KV.jsx)(bV.e, {
              name: "crosshairs"
            }),
            value: String(UV),
            label: fV(`${eV}streakPoints`)
          }), (0, KV.jsx)(wV.d, {
            icon: (0, KV.jsx)(bV.e, {
              name: "coins"
            }),
            value: `+${CV}`,
            label: fV(`${eV}goldEarned`),
            gold: !0
          })]
        }), (0, KV.jsxs)("div", {
          className: "ShootingDeathActions",
          children: [(0, KV.jsx)(CX.d, {
            className: "ShootingDeathLoadout",
            onClick: () => {
              hV.b.set({
                openEverythingMenuName: UX.m.SHOP
              })
            },
            touchPressOn: "pointerup",
            children: (0, KV.jsxs)("span", {
              className: "ShootingDeathLoadoutText",
              children: [fV(`${eV}changeLoadout`), (0, KV.jsx)(TX.d, {
                noaAction: "OpenShop",
                padHidesKey: !0
              })]
            })
          }), (0, KV.jsx)("div", {
            className: "ShootingDeathStatus FullyFancyText",
            children: pV.status
          })]
        })]
      })
    }

    function FX(VV) {
      switch (VV) {
        case "self":
          return `${eV}diedSelf`;
        case "void":
          return `${eV}diedVoid`;
        default:
          return "respawnPage:youDied"
      }
    }
    var KX = PV(2337);
    const rX = [1, 0, 2],
      WX = [`${eV}place1`, `${eV}place2`, `${eV}place3`],
      dX = [`${eV}place1Short`, `${eV}place2Short`, `${eV}place3Short`],
      aX = {
        streak: `${eV}reasonTimeUp_streak`,
        diamonds: `${eV}reasonTimeUp_diamonds`,
        kills: `${eV}reasonTimeUp_kills`
      },
      iX = {
        streak: null,
        diamonds: `${eV}reasonTarget_diamonds`,
        kills: `${eV}reasonTarget_kills`
      };

    function zX(VV) {
      let {
        store: XV
      } = VV;
      const PV = (0, FV.g)(XV, "roundEnd"),
        tV = (0, FV.g)(XV, "hud").wire,
        pV = (0, KX.h)("localPlayerAlive"),
        fV = (0, kV.g)(PV.lobbyAt),
        IV = (0, wV.k)();
      return "roundEnd" !== PV.wire[0] || !tV || !pV || fV <= 0 || IV ? null : (0, KV.jsx)(uX, {
        wire: PV.wire,
        hud: tV,
        lobbyAt: PV.lobbyAt,
        secondsLeft: fV
      }, PV.lobbyAt)
    }
    const uX = (0, tV.memo)((function(VV) {
      let {
        wire: XV,
        hud: PV,
        lobbyAt: pV,
        secondsLeft: fV
      } = VV;
      const {
        t: IV
      } = (0, LV.F)(), [SV] = (0, tV.useState)((() => Math.max(0, pV - performance.now()))), gV = (0, wV.n)(), [, jV, ZV, kV, , TV, nV, sV, CV, lV, , EV, FV, rV, WV, dV, aV, iV] = XV, [, , zV, uV, , vV, DV, BV] = PV, QV = "tdm" === zV, oV = VV => VV === DV ? IV(`${eV}teamYours`, {
        team: IV(UV[VV])
      }) : IV(UV[VV]);
      return (0, KV.jsxs)("div", {
        className: cV()("ShootingResults", "win" === jV ? "Won" : "Lost"),
        style: {
          "--lobbyMs": `${iV}ms`,
          "--lobbyElapsedMs": `${Math.max(0,iV-SV)}ms`
        },
        children: [(0, KV.jsx)(wV.c, {
          children: vX(IV, XV, QV, BV, gV)
        }), (0, KV.jsxs)("div", {
          className: "ShootingResultsScore FullyFancyText",
          children: [QV && (0, KV.jsxs)(KV.Fragment, {
            children: [(0, KV.jsx)("span", {
              className: "ShootingResultsTeam",
              children: oV("Red")
            }), (0, KV.jsx)("b", {
              style: YV("Red", "tdm"),
              children: sV
            }), (0, KV.jsx)("span", {
              className: "ShootingResultsDash",
              children: "\u2013"
            }), (0, KV.jsx)("b", {
              style: YV("Blue", "tdm"),
              children: CV
            }), (0, KV.jsx)("span", {
              className: "ShootingResultsTeam",
              children: oV("Blue")
            })]
          }), !QV && ("win" === jV || "" !== TV) && (0, KV.jsxs)(KV.Fragment, {
            children: [(0, KV.jsx)("span", {
              className: "ShootingResultsTeam",
              children: "win" === jV ? IV(`${eV}youWonWith`) : IV(`${eV}playerWonWith`, {
                name: gV(TV)
              })
            }), (0, KV.jsx)("b", {
              style: YV(kV, "ffa"),
              children: lV
            })]
          })]
        }), (0, KV.jsx)("div", {
          className: "ShootingResultsWhy SmallTextBold",
          children: DX(IV, nV, QV, OV(uV), vV)
        }), EV.length > 0 && (0, KV.jsx)("div", {
          className: "ShootingResultsPodium",
          children: rX.filter((VV => VV < EV.length)).map((VV => (0, KV.jsx)(BX, {
            entry: EV[VV],
            place: VV,
            mvp: EV[VV][0] === FV,
            tdm: QV
          }, VV)))
        }), !BV && (0, KV.jsxs)("div", {
          className: "ShootingResultsYou",
          children: [(0, KV.jsx)(wV.d, {
            value: String(rV),
            label: IV(`${eV}kills`)
          }), (0, KV.jsx)(wV.d, {
            value: String(WV),
            label: IV(`${eV}deaths`)
          }), (0, KV.jsx)(wV.d, {
            icon: (0, KV.jsx)(bV.e, {
              name: "crosshairs"
            }),
            value: String(dV),
            label: IV(`${eV}bestStreak`)
          }), (0, KV.jsx)(wV.d, {
            icon: (0, KV.jsx)(bV.e, {
              name: "coins"
            }),
            value: `+${aV}`,
            label: IV(`${eV}goldEarned`),
            gold: !0
          })]
        }), (0, KV.jsxs)("div", {
          className: "ShootingResultsNext SmallTextBold",
          children: [(0, KV.jsx)("span", {
            children: IV(`${eV}backToLobby`, {
              seconds: String(fV)
            })
          }), (0, KV.jsx)("span", {
            className: "ShootingResultsBar",
            children: (0, KV.jsx)("i", {})
          })]
        })]
      })
    }));

    function vX(VV, XV, PV, tV, pV) {
      const [, fV, IV, SV, , gV] = XV;
      return tV && PV ? VV(`${eV}teamWins`, {
        team: lV(SV) ? VV(UV[SV]) : SV
      }) : tV ? "" === gV ? VV(`${eV}matchOver`) : VV(`${eV}playerWins`, {
        name: pV(gV)
      }) : "win" === fV ? VV(`${eV}victory`) : PV || 0 === IV ? VV(`${eV}defeat`) : IV <= WX.length ? VV(WX[IV - 1]) : VV(`${eV}placeNth`, {
        place: String(IV)
      })
    }

    function DX(VV, XV, PV, tV, pV) {
      switch (XV) {
        case "timeUp":
          return VV(aX[tV]);
        case "target": {
          const XV = iX[tV];
          return XV && pV > 0 ? VV(XV, {
            target: String(pV)
          }) : VV(`${eV}reasonTarget`)
        }
        case "lastTeam":
          return VV(PV ? `${eV}reasonLastTeam` : `${eV}reasonLastPlayer`)
      }
    }

    function BX(VV) {
      let {
        entry: XV,
        place: PV,
        mvp: tV,
        tdm: pV
      } = VV;
      const {
        t: fV
      } = (0, LV.F)(), IV = (0, wV.n)(), [SV, gV, jV, ZV, kV] = XV, TV = (0, wV.h)();
      return (0, KV.jsxs)("div", {
        className: cV()("ShootingPodiumCard", `Place${PV+1}`, {
          Mvp: tV,
          Mine: SV === TV,
          Team: pV
        }),
        style: pV ? YV(jV, "tdm") : void 0,
        children: [tV && (0, KV.jsx)("span", {
          className: "ShootingPodiumCrown",
          children: (0, KV.jsx)(bV.e, {
            name: "crown"
          })
        }), (0, KV.jsx)("div", {
          className: "ShootingPodiumHead",
          children: (0, KV.jsx)(wV.b, {
            playerId: SV
          })
        }), (0, KV.jsxs)("div", {
          className: "ShootingPodiumPlace SmallTextBold",
          children: [fV(dX[PV]), tV && ` \xb7 ${fV(`${eV}mvp`)}`]
        }), (0, KV.jsx)("div", {
          className: "ShootingPodiumName SmallTextBold",
          children: IV(gV)
        }), (0, KV.jsx)("div", {
          className: "ShootingPodiumStats SmallTextBold",
          children: fV(`${eV}podiumStats`, {
            kills: String(ZV),
            score: String(kV)
          })
        })]
      })
    }

    function QX(VV) {
      var XV, PV;
      let {
        store: pV,
        variation: fV
      } = VV;
      const SV = "lobby" !== (null !== (XV = null === (PV = (0, FV.g)(pV, "hud").wire) || void 0 === PV ? void 0 : PV[1]) && void 0 !== XV ? XV : "lobby");
      return (0, YX.e)(SV), (0, tV.useEffect)((() => (0, IV.R)((VV => (0, KV.jsx)(OX, {
        store: pV,
        variation: fV,
        state: VV
      })))), [pV, fV]), (0, KV.jsx)(zX, {
        store: pV
      })
    }

    function oX(VV) {
      return (0, KV.jsxs)(KV.Fragment, {
        children: [(0, KV.jsx)(eX, {
          ...VV
        }), (0, KV.jsx)(QX, {
          ...VV
        }), (0, KV.jsx)(QV, {
          ...VV
        })]
      })
    }
    const hX = "CubeWarfareUi",
      qX = "CubeWarfareFfa",
      GX = function(VV, XV, PV, fV) {
        let {
          localPlayerId: ZV
        } = fV;
        const cV = new uV,
          bV = "tdm" === PV ? "tdm" : "ffa";
        let kV = null,
          LV = null,
          TV = null;
        return {
          onCreate: VV => {
            document.body.classList.add(hX), document.body.classList.toggle(qX, "ffa" === bV), LV = new gV.b(VV, ZV), TV = (0, jV.g)(VV), kV = (0, IV.U)((0, tV.createElement)(tV.Fragment, null, (0, tV.createElement)(SV.d, {
              controller: LV
            }), (0, tV.createElement)(oX, {
              store: cV,
              votes: TV,
              variation: bV
            })), {
              content: (0, tV.createElement)(dV, {
                store: cV,
                variation: bV
              })
            })
          },
          onClose: () => {
            var VV, XV, PV;
            document.body.classList.remove(hX, qX), null === (VV = kV) || void 0 === VV || VV(), kV = null, null === (XV = LV) || void 0 === XV || XV.dispose(), LV = null, null === (PV = TV) || void 0 === PV || PV.dispose(), TV = null
          },
          onAfterRender: (VV, XV) => {
            var PV;
            null === (PV = LV) || void 0 === PV || PV.frame(XV.cameraHeading)
          },
          onReceivedMessageFromServer: (VV, XV) => {
            if (cV.Oc(VV, XV), VV === pV) {
              var PV;
              const VV = cV.get("lobby").wire;
              null === (PV = TV) || void 0 === PV || PV.onCards("lobby" === VV[0] ? VV[9] : [])
            }
          }
        }
      }
  },
  42284: (VV, XV, PV) => {
    PV.d(XV, {
      e: () => SV
    });
    var tV = PV(1250),
      pV = PV.n(tV),
      fV = PV(39510),
      IV = PV(1452);

    function SV(VV) {
      let {
        place: XV,
        hidden: PV = !1,
        children: tV
      } = VV;
      return "OverHotbar" !== XV ? (0, IV.jsx)("div", {
        className: pV()("ClientGameCentreSlot", XV, {
          Hidden: PV
        }),
        children: tV
      }) : (0, IV.jsx)(fV.g, {
        children: (0, IV.jsx)("div", {
          className: "ClientGameOverHotbar",
          children: (0, IV.jsx)("div", {
            className: "ClientGameCentreSlot OverHotbar",
            children: tV
          })
        })
      })
    }
  },
  42490: (VV, XV, PV) => {
    PV.d(XV, {
      d: () => fV
    });
    var tV = PV(70),
      pV = PV(1452);
    const fV = (0, tV.memo)((function(VV) {
      let {
        controller: XV
      } = VV;
      return (0, pV.jsxs)("div", {
        className: "DamageFeedback",
        ref: XV.bindElement,
        children: [(0, pV.jsx)("div", {
          className: "DamageFeedbackLow",
          children: (0, pV.jsx)("div", {
            className: "DamageFeedbackShade"
          })
        }), (0, pV.jsx)("div", {
          className: "DamageFeedbackArcs"
        })]
      })
    }))
  },
  42487: (VV, XV, PV) => {
    PV.d(XV, {
      b: () => SV
    });
    var tV = PV(32);
    const pV = "DamageFeedbackArcsShown",
      fV = .45,
      IV = .2;
    class SV {
      constructor(VV, XV) {
        let {
          arcs: PV = !0,
          edgeGlow: pV = !0,
          lowHealthShade: fV = !0,
          enabled: IV = !0
        } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        this.api = VV, this.localPlayerId = XV, this.root = null, this.lowLayer = null, this.arcLayer = null, this.arcs = [], this.flashes = [], this.lastHealthPool = null, this.lastDrop = {
          frac: 0,
          at: -1 / 0
        }, this.maxHealth = null, this.rp = 1, this.dead = !1, this.enabled = void 0, this.parts = void 0, this.cameraHeading = 0, this.token = void 0, this.readHealth = NaN, this.readShield = NaN, this.readMaxHealth = NaN, this.bindElement = VV => {
          var XV, PV;
          this.clearHits(), this.root = VV, this.lowLayer = null !== (XV = null === VV || void 0 === VV ? void 0 : VV.querySelector(".DamageFeedbackLow")) && void 0 !== XV ? XV : null, this.arcLayer = null !== (PV = null === VV || void 0 === VV ? void 0 : VV.querySelector(".DamageFeedbackArcs")) && void 0 !== PV ? PV : null, this.showRoot(), this.drawLow()
        }, this.parts = {
          arcs: PV,
          edgeGlow: pV,
          lowHealthShade: fV
        }, this.enabled = IV, this.token = tV.j.subscribe("damagedByOtherPlayer", (VV => {
          let {
            direction: XV,
            Fp: PV
          } = VV;
          this.onHurt(XV, PV)
        })), this.syncHealth(), this.showCustomDamage()
      }
      bC(VV) {
        VV !== this.enabled && (this.enabled = VV, this.showCustomDamage(), VV || this.clearHits(), this.showRoot())
      }
      frame(VV) {
        this.syncHealth(), this.cameraHeading = VV;
        for (const XV of this.arcs) this.drawArcAngle(XV)
      }
      dispose() {
        tV.j.unsubscribe(this.token), this.clearHits(), document.body.classList.remove(pV)
      }
      showCustomDamage() {
        document.body.classList.toggle(pV, this.enabled && this.parts.arcs)
      }
      showRoot() {
        this.root && (this.root.style.display = this.enabled ? "" : "none")
      }
      syncHealth() {
        const VV = this.api.getClientOption(this.localPlayerId, "_health"),
          XV = this.api.getClientOption(this.localPlayerId, "_shield"),
          PV = this.api.getClientOption(this.localPlayerId, "_totalMaxHealth");
        if (Object.is(VV, this.readHealth) && Object.is(XV, this.readShield) && Object.is(PV, this.readMaxHealth)) return;
        if (this.readHealth = VV, this.readShield = XV, this.readMaxHealth = PV, null === VV || void 0 === VV || !PV) return this.lastHealthPool = null, this.maxHealth = null, this.rp = 1, this.dead = !1, void this.drawLow();
        const tV = VV + (null !== XV && void 0 !== XV ? XV : 0);
        if (null !== this.lastHealthPool && tV < this.lastHealthPool) {
          const VV = performance.now(),
            XV = (this.lastHealthPool - tV) / PV;
          this.lastDrop = VV - this.lastDrop.at < 300 ? {
            frac: this.lastDrop.frac + XV,
            at: this.lastDrop.at
          } : {
            frac: XV,
            at: VV
          }
        }
        this.dead = VV <= 0, this.dead && this.clearHits(), this.lastHealthPool = tV, this.maxHealth = PV, this.rp = VV > 0 ? VV / PV : 1, this.drawLow()
      }
      onHurt(VV, XV) {
        if (this.syncHealth(), this.dead || !this.enabled) return;
        const PV = Math.min(1, this.takeDamageFrac(XV) / .3);
        null !== VV && this.parts.arcs && this.showArc(VV, PV), this.parts.edgeGlow && this.flashEdge(null === VV ? null : VV - this.cameraHeading, .4 + .6 * PV)
      }
      takeDamageFrac(VV) {
        if (void 0 !== VV && this.maxHealth) return VV / this.maxHealth;
        if (performance.now() - this.lastDrop.at >= 300) return .12;
        const {
          frac: XV
        } = this.lastDrop;
        return this.lastDrop = {
          frac: 0,
          at: -1 / 0
        }, XV
      }
      drawLow() {
        if (!this.lowLayer || !this.parts.lowHealthShade) return;
        const VV = jV((fV - this.rp) / .25),
          XV = jV((IV - this.rp) / .15000000000000002),
          PV = this.rp < fV;
        this.lowLayer.classList.toggle("Active", PV), this.lowLayer.classList.toggle("Critical", this.rp < IV), this.lowLayer.style.opacity = String(PV ? .55 + .3 * VV + .15 * XV : 0)
      }
      showArc(VV, XV) {
        var PV, tV;
        if (!this.arcLayer) return;
        let pV = this.arcs.find((XV => gV(XV.direction, VV) < .6));
        if (!pV) {
          const XV = document.createElement("div");
          XV.className = "DamageFeedbackArc", XV.appendChild(document.createElement("div")).className = "DamageFeedbackArcBand", this.arcLayer.appendChild(XV), pV = {
            element: XV,
            direction: VV,
            drawnAngle: null,
            fade: null,
            pop: null
          }, this.arcs.push(pV)
        }
        pV.direction = VV, this.drawArcAngle(pV);
        const fV = pV.fade ? Number(getComputedStyle(pV.element).opacity) : 0;
        null === (PV = pV.fade) || void 0 === PV || PV.cancel(), null === (tV = pV.pop) || void 0 === tV || tV.cancel(), pV.element.style.opacity = "1";
        const IV = pV.element.animate([{
          opacity: fV
        }, {
          opacity: 1
        }], 144);
        pV.fade = IV, pV.pop = pV.element.animate([{
          scale: 1.1 + (1.16 - 1.1) * XV
        }, {
          scale: 1
        }], {
          duration: 160,
          easing: "cubic-bezier(0.2, 0.7, 0.3, 1)"
        });
        const SV = pV;
        IV.onfinish = () => {
          if (SV.fade !== IV) return;
          const VV = SV.element.animate([{
            opacity: 1
          }, {
            opacity: 0
          }], {
            delay: 936,
            duration: 864,
            easing: "cubic-bezier(0.4, 0, 0.7, 1)",
            fill: "forwards"
          });
          VV.startTime = IV.startTime, SV.fade = VV, VV.onfinish = () => {
            SV.fade === VV && (SV.element.remove(), ZV(this.arcs, SV))
          }
        }
      }
      drawArcAngle(VV) {
        const XV = VV.direction - this.cameraHeading;
        (null === VV.drawnAngle || Math.abs(XV - VV.drawnAngle) > .005) && (VV.drawnAngle = XV, VV.element.style.rotate = `${XV}rad`)
      }
      flashEdge(VV, XV) {
        var PV, tV, pV;
        if (!this.root) return;
        let fV = this.flashes.find((XV => null === XV.angle || null === VV ? XV.angle === VV : gV(XV.angle, VV) < .5));
        if (!fV) {
          const XV = document.createElement("div");
          XV.className = "DamageFeedbackFlash";
          const PV = XV.appendChild(document.createElement("div"));
          PV.className = "DamageFeedbackFlashGlow", this.root.insertBefore(XV, this.arcLayer), fV = {
            element: XV,
            glow: PV,
            angle: VV,
            level: 0,
            animation: null
          }, this.flashes.push(fV)
        }
        const IV = null === (PV = fV.animation) || void 0 === PV || null === (tV = PV.effect) || void 0 === tV ? void 0 : tV.getComputedTiming().progress,
          SV = null === IV || void 0 === IV ? 0 : fV.level * (1 - IV);
        fV.level = Math.min(1, Math.max(XV, SV + .6 * XV)), fV.angle = VV;
        const {
          x: jV,
          y: cV,
          rx: bV,
          ry: kV
        } = function(VV, XV) {
          const PV = window.innerWidth,
            tV = window.innerHeight;
          if (null === VV) return {
            x: PV / 2,
            y: tV / 2,
            rx: 0,
            ry: 0
          };
          const pV = Math.sin(VV),
            fV = -Math.cos(VV),
            IV = PV / 2 / Math.max(1e-6, Math.abs(pV)),
            SV = tV / 2 / Math.max(1e-6, Math.abs(fV)),
            gV = Math.min(IV, SV),
            jV = Math.round(PV / 2 + pV * gV),
            ZV = Math.round(tV / 2 + fV * gV),
            cV = tV / 100 * (.85 + .25 * XV),
            bV = IV <= SV,
            kV = Math.round((bV ? 30 : 74) * cV),
            LV = Math.round((bV ? 58 : 26) * cV);
          return {
            x: jV,
            y: ZV,
            rx: kV,
            ry: LV
          }
        }(VV, fV.level), {
          style: LV
        } = fV.glow;
        fV.glow.classList.toggle("Everywhere", null === VV), LV.setProperty("--glowX", `${jV}px`), LV.setProperty("--glowY", `${cV}px`), LV.setProperty("--glowRx", `${bV}px`), LV.setProperty("--glowRy", `${kV}px`), fV.element.style.transformOrigin = `${jV}px ${cV}px`, null === (pV = fV.animation) || void 0 === pV || pV.cancel();
        const TV = fV.element.animate([{
          opacity: 0,
          scale: .82,
          easing: "cubic-bezier(0.2, 0.8, 0.3, 1)"
        }, {
          opacity: fV.level,
          scale: 1,
          offset: .12,
          easing: "linear"
        }, {
          opacity: .8 * fV.level,
          offset: .38,
          easing: "cubic-bezier(0.4, 0, 0.7, 1)"
        }, {
          opacity: 0,
          scale: .92
        }], {
          duration: 520 + 180 * fV.level
        });
        fV.animation = TV;
        const wV = fV;
        TV.onfinish = () => {
          wV.animation === TV && (wV.element.remove(), ZV(this.flashes, wV))
        }
      }
      clearHits() {
        for (const tV of this.arcs) {
          var VV, XV;
          null === (VV = tV.fade) || void 0 === VV || VV.cancel(), tV.fade = null, null === (XV = tV.pop) || void 0 === XV || XV.cancel(), tV.element.remove()
        }
        this.arcs.length = 0;
        for (const tV of this.flashes) {
          var PV;
          null === (PV = tV.animation) || void 0 === PV || PV.cancel(), tV.element.remove()
        }
        this.flashes.length = 0
      }
    }

    function gV(VV, XV) {
      return Math.abs(Math.atan2(Math.sin(VV - XV), Math.cos(VV - XV)))
    }

    function jV(VV) {
      return Math.max(0, Math.min(1, VV))
    }

    function ZV(VV, XV) {
      const PV = VV.indexOf(XV); - 1 !== PV && VV.splice(PV, 1)
    }
  },
  42264: (VV, XV, PV) => {
    PV.d(XV, {
      d: () => SV
    });
    var tV = PV(39510),
      pV = PV(2337),
      fV = PV(42250),
      IV = PV(1452);

    function SV(VV) {
      let {
        status: XV,
        cards: PV
      } = VV;
      const SV = (0, pV.h)("localPlayerAlive");
      return (0, fV.k)() ? null : (0, IV.jsxs)(IV.Fragment, {
        children: [XV, SV && PV && (0, IV.jsx)(tV.g, {
          children: PV
        })]
      })
    }
  },
  42269: (VV, XV, PV) => {
    PV.d(XV, {
      d: () => TV,
      g: () => nV,
      j: () => kV,
      m: () => wV
    });
    var tV = PV(70),
      pV = PV(1250),
      fV = PV.n(pV),
      IV = PV(1596),
      SV = PV(36623),
      gV = PV(39555),
      jV = PV(24),
      ZV = PV(1338),
      cV = PV(1452);
    const bV = 10;

    function kV(VV) {
      let {
        waiting: XV,
        startsAt: PV,
        children: pV
      } = VV;
      const [fV, IV] = (0, tV.useState)(null), [gV, jV] = (0, tV.useState)(null), ZV = (0, SV.n)(fV, gV);
      return (0, cV.jsx)("div", {
        ref: jV,
        className: "LobbyStatusContainer",
        style: null === ZV ? void 0 : {
          top: ZV
        },
        children: (0, cV.jsxs)("div", {
          ref: IV,
          className: "LobbyStatus",
          children: [(0, cV.jsx)(LV, {
            waiting: XV,
            startsAt: PV
          }), void 0 !== pV && (0, cV.jsx)("div", {
            className: "LobbyStatusRow",
            children: pV
          })]
        })
      })
    }

    function LV(VV) {
      let {
        waiting: XV,
        startsAt: PV
      } = VV;
      const {
        t: tV
      } = (0, ZV.F)(), pV = (0, gV.g)(XV ? 0 : PV);
      return (0, cV.jsxs)("div", {
        className: "LobbyCountdown",
        children: [XV && (0, cV.jsx)("span", {
          className: "LobbyCountdownLabel",
          children: tV("clientGameLobby:waiting")
        }), !XV && (0, cV.jsxs)(cV.Fragment, {
          children: [(0, cV.jsx)("span", {
            className: "LobbyCountdownLabel",
            children: tV("clientGameLobby:startingIn")
          }), (0, cV.jsx)("span", {
            className: fV()("LobbyCountdownTime", {
              Soon: pV < bV
            }),
            children: (0, gV.c)(pV)
          })]
        })]
      })
    }

    function TV(VV) {
      let {
        count: XV,
        cap: PV,
        mine: tV,
        style: pV,
        label: IV,
        className: SV,
        title: gV
      } = VV;
      const {
        t: jV
      } = (0, ZV.F)();
      return (0, cV.jsxs)("span", {
        className: fV()("LobbyPad", SV, {
          Mine: tV,
          Full: XV >= PV
        }),
        style: pV,
        title: gV,
        children: [IV, (0, cV.jsx)("span", {
          className: "LobbyPadCount",
          children: jV("clientGameLobby:teamCount", {
            count: XV,
            cap: PV
          })
        })]
      })
    }

    function wV(VV) {
      let {
        onPad: XV
      } = VV;
      const {
        t: PV
      } = (0, ZV.F)(), {
        isTouchScreen: tV
      } = (0, jV.k)(["isTouchScreen"]);
      return (0, cV.jsx)("span", {
        className: "LobbyTeamHint",
        children: PV(tV ? "clientGameLobby:teamHintTouch" : XV ? "clientGameLobby:teamHintSwitch" : "clientGameLobby:teamHintPick")
      })
    }

    function nV(VV) {
      let {
        count: XV,
        max: PV
      } = VV;
      const {
        t: tV
      } = (0, ZV.F)();
      return (0, cV.jsxs)("span", {
        className: "LobbyPlayers",
        children: [(0, cV.jsx)(IV.e, {
          name: "user-group"
        }), tV("clientGameLobby:players", {
          count: XV,
          max: PV
        })]
      })
    }
  },
  42234: (VV, XV, PV) => {
    PV.d(XV, {
      d: () => IV,
      g: () => gV
    });
    var tV = PV(42238),
      pV = PV(41418),
      fV = PV(32);
    const IV = "clientGame:mapVote";
    class SV {
      constructor(VV, XV) {
        this.mZ = VV, this.api = XV, this.view = {
          hidden: !1,
          pending: null
        }, this.unsent = !1, this.spacingTimer = null, this.cardsKey = "", this.pendingTimer = null, this.vote = VV => {
          this.unsent = !0, this.set({
            ...this.view,
            pending: VV
          }), this.flush()
        }, this.setHidden = VV => {
          this.set({
            ...this.view,
            hidden: VV
          })
        }
      }
      getView() {
        return this.view
      }
      onCards(VV) {
        const XV = VV.map((VV => VV[0])).join("\n");
        if (XV !== this.cardsKey) return this.cardsKey = XV, this.unsent = !1, void this.set({
          hidden: !1,
          pending: null
        });
        const PV = this.view.pending;
        if (null === PV) return;
        const tV = VV.find((VV => VV[0] === PV));
        (!tV || tV[6] && !this.unsent) && (this.unsent = !1, this.set({
          ...this.view,
          pending: null
        }))
      }
      dispose() {
        this.clearPendingTimer(), null !== this.spacingTimer && (clearTimeout(this.spacingTimer), this.spacingTimer = null)
      }
      flush() {
        const VV = this.view.pending;
        this.unsent && null !== VV && null === this.spacingTimer && (this.unsent = !1, this.api.sendMessageToServer(tV.c, {
          lobbyMapKey: VV
        }), this.spacingTimer = setTimeout((() => {
          this.spacingTimer = null, this.flush()
        }), 1e3), this.clearPendingTimer(), this.pendingTimer = setTimeout((() => {
          this.pendingTimer = null, this.unsent || this.view.pending !== VV || this.set({
            ...this.view,
            pending: null
          })
        }), pV.b))
      }
      clearPendingTimer() {
        null !== this.pendingTimer && (clearTimeout(this.pendingTimer), this.pendingTimer = null)
      }
      set(VV) {
        this.view = VV, this.mZ(VV)
      }
    }

    function gV(VV) {
      return new SV((VV => {
        fV.j.mZ(IV, VV, !0)
      }), VV)
    }
  },
  42277: (VV, XV, PV) => {
    PV.d(XV, {
      c: () => aV
    });
    var tV = PV(70),
      pV = PV(1250),
      fV = PV.n(pV),
      IV = PV(42238),
      SV = PV(2416),
      gV = PV(2421),
      jV = PV(1596),
      ZV = PV(2445),
      cV = PV(2448),
      bV = PV(2412),
      kV = PV(1736),
      LV = PV(6345),
      TV = PV(3633),
      wV = PV(2349),
      nV = PV(5858),
      eV = PV(4036),
      sV = PV(1728),
      YV = PV(1458),
      UV = PV(1470),
      CV = PV(24),
      lV = PV(2337),
      EV = PV(1338),
      OV = PV(1759),
      FV = PV(42234),
      KV = PV(1452);
    const rV = "MapVoteStripOpen",
      WV = "mapVoteStrip",
      dV = 8;

    function aV(VV) {
      var XV, PV, pV, SV, LV;
      let {
        maps: TV,
        myVoteWeight: lV,
        votes: dV,
        imageDir: aV,
        mutationLabel: zV,
        className: uV
      } = VV;
      const {
        t: vV
      } = (0, EV.F)(), DV = (0, gV.usePurchasesAllowed)(), BV = lV > 1, QV = !BV && DV && (0, ZV.d)(Date.now()), oV = (0, sV.j)(FV.d, dV.getView()), {
        isTouchScreen: hV,
        openInGameMenuName: qV,
        openEverythingMenuName: GV,
        loadingOverlayVisible: JV
      } = (0, CV.k)(["isTouchScreen", "openInGameMenuName", "openEverythingMenuName", "loadingOverlayVisible"]), NV = null !== qV || null !== GV, RV = (0, eV.c)(), MV = !hV && !oV.hidden && !NV && !RV;
      (0, nV.b)(!0, MV, WV, !0);
      const AV = MV && !JV;
      (0, tV.useEffect)((() => {
        if (!AV) return;
        const VV = VV => {
          var XV;
          if (!VV.isTrusted || "mouse" !== VV.pointerType || VV.target !== (null === (XV = (0, UV.O)().gameRender()) || void 0 === XV ? void 0 : XV.canvas)) return;
          const PV = (0, YV.o)();
          1 === PV.length && PV[0] === WV && (dV.setHidden(!0), (0, YV.p)(WV))
        };
        return window.addEventListener("pointerdown", VV, {
          capture: !0
        }), () => {
          window.removeEventListener("pointerdown", VV, {
            capture: !0
          })
        }
      }), [AV, dV]), (0, tV.useEffect)((() => {
        if (!oV.hidden && !hV) return document.body.classList.add(rV), () => {
          document.body.classList.remove(rV)
        }
      }), [oV.hidden, hV]);
      const yV = null !== (XV = null !== (PV = oV.pending) && void 0 !== PV ? PV : null === (pV = TV.find((VV => VV[6]))) || void 0 === pV ? void 0 : pV[0]) && void 0 !== XV ? XV : null,
        xV = null !== (SV = null === (LV = TV.find((VV => VV[0] === yV))) || void 0 === LV ? void 0 : LV[1]) && void 0 !== SV ? SV : null;
      return JV ? null : oV.hidden ? (0, KV.jsxs)("button", {
        type: "button",
        className: "MapVoteChip",
        "data-over-keys": "",
        ...(0, OV.f)((() => {
          dV.setHidden(!1)
        }), "pointerup"),
        children: [(0, KV.jsx)("span", {
          className: "MapVoteChipLabel",
          children: vV("clientGameLobby:mapVote")
        }), (0, KV.jsx)("span", {
          className: "MapVoteChipVote",
          children: null !== xV && void 0 !== xV ? xV : vV("clientGameLobby:notVoted")
        }), !hV && (0, KV.jsxs)("span", {
          className: "MapVoteChipShop",
          children: [vV("clientGameLobby:voteInShop"), (0, KV.jsx)(wV.d, {
            noaAction: "OpenShop",
            padHidesKey: !0
          })]
        }), (0, KV.jsx)(jV.e, {
          name: "angle-up"
        })]
      }) : (0, KV.jsxs)("div", {
        className: fV()("MapVoteStrip", uV, {
          Touch: hV
        }),
        "data-over-keys": "",
        children: [(0, KV.jsxs)("div", {
          className: "MapVoteHeader",
          children: [(0, KV.jsx)("span", {
            className: "MapVoteTitle",
            children: vV(hV && QV ? "clientGameLobby:mapVote" : "clientGameLobby:voteTitle")
          }), (0, KV.jsx)("span", {
            className: "MapVoteHint",
            children: vV("clientGameLobby:voteHint")
          }), QV && (0, KV.jsxs)(kV.q, {
            className: "MapVoteHyper",
            touchPressOn: "pointerup",
            onClick: () => {
              (0, bV.c)()
            },
            children: [(0, KV.jsx)(cV.c, {}), vV("hyperMapVote:getForVote")]
          }), (0, KV.jsxs)("button", {
            type: "button",
            className: "MapVoteHide",
            ...(0, OV.f)((() => {
              dV.setHidden(!0)
            }), "pointerup"),
            children: [vV("clientGameLobby:hide"), (0, KV.jsx)(jV.e, {
              name: "angle-down"
            })]
          })]
        }), (0, KV.jsx)("div", {
          className: "MapVoteCards",
          style: {
            "--map-cards": TV.length
          },
          children: TV.map(((VV, XV) => (0, KV.jsx)(iV, {
            map: VV,
            chance: (0, IV.e)(TV, XV),
            mine: yV === VV[0],
            doubleVote: BV,
            onVote: dV.vote,
            showHeads: !hV,
            imageDir: aV,
            mutationLabel: zV(VV[3])
          }, VV[0])))
        })]
      })
    }

    function iV(VV) {
      let {
        map: XV,
        chance: PV,
        mine: pV,
        doubleVote: IV,
        onVote: gV,
        showHeads: ZV,
        imageDir: bV,
        mutationLabel: kV
      } = VV;
      const {
        t: TV
      } = (0, EV.F)(), [wV, nV, eV, , sV, , , YV, UV] = XV, [CV, lV] = (0, tV.useState)(!1);
      return (0, KV.jsxs)("button", {
        type: "button",
        className: fV()("MapVoteCard", {
          Mine: pV
        }),
        "aria-pressed": pV,
        ...(0, OV.f)((() => {
          pV || gV(wV)
        }), "pointerup"),
        children: [(0, KV.jsxs)("div", {
          className: "MapVoteCardImage",
          children: [null !== UV && (0, KV.jsx)(LV.d, {
            game: {
              schematicId: UV
            }
          }), null === UV && !CV && (0, KV.jsx)("img", {
            alt: "",
            src: `/textures/games/${bV}/${eV}`,
            onError: () => {
              lV(!0)
            }
          }), sV && (0, KV.jsx)("span", {
            className: "MapVoteCardNew",
            children: TV("clientGameLobby:new")
          }), null !== kV && (0, KV.jsx)("span", {
            className: "MapVoteCardMutation",
            children: kV
          }), !pV && (0, KV.jsx)("span", {
            className: "MapVoteCardVoteLabel",
            children: TV("clientGameLobby:vote")
          }), pV && (0, KV.jsx)("span", {
            className: "MapVoteCardCheck",
            children: (0, KV.jsx)(jV.e, {
              name: "check"
            })
          })]
        }), (0, KV.jsxs)("div", {
          className: "MapVoteCardInfo",
          children: [(0, KV.jsx)("span", {
            className: "MapVoteCardName",
            children: nV
          }), pV && IV && (0, KV.jsxs)("span", {
            className: "MapVoteCardHyper",
            title: TV("clientGameLobby:hyperVote", {
              weight: SV.e
            }),
            children: [(0, KV.jsx)(cV.c, {}), TV("clientGameLobby:hyperVoteMark", {
              weight: SV.e
            })]
          }), (0, KV.jsxs)("span", {
            className: "MapVoteCardVotes",
            children: [YV.length, (0, KV.jsx)(jV.e, {
              name: "user"
            })]
          })]
        }), (0, KV.jsx)("div", {
          className: "MapVoteCardBar",
          children: (0, KV.jsx)("i", {
            style: {
              width: `${PV}%`
            }
          })
        }), (0, KV.jsxs)("div", {
          className: "MapVoteCardFooter",
          children: [ZV && (0, KV.jsx)(zV, {
            voters: YV
          }), (0, KV.jsx)("span", {
            className: "MapVoteCardChance",
            children: TV("clientGameLobby:chance", {
              percent: PV
            })
          })]
        })]
      })
    }

    function zV(VV) {
      let {
        voters: XV
      } = VV;
      const PV = (0, lV.h)("players");
      return (0, KV.jsx)("span", {
        className: "MapVoteCardHeads",
        children: XV.slice(0, dV).map((VV => {
          var XV;
          const tV = null === (XV = PV.byId[VV]) || void 0 === XV ? void 0 : XV.cosmetics;
          return tV && (0, KV.jsx)(TV.b, {
            cosmetics: tV
          }, VV)
        }))
      })
    }
  },
  42243: (VV, XV, PV) => {
    PV.d(XV, {
      i: () => bV,
      b: () => LV,
      f: () => kV
    });
    var tV = PV(1250),
      pV = PV.n(tV),
      fV = PV(1596),
      IV = PV(1736),
      SV = PV(5843),
      gV = PV(6351),
      jV = PV(3750),
      ZV = PV(42250),
      cV = PV(1452);

    function bV(VV) {
      let {
        titleId: XV,
        title: PV,
        meta: tV,
        className: gV,
        children: ZV,
        footer: bV
      } = VV;
      return (0, cV.jsx)(SV.c, {
        close: jV.o,
        togglePointerLock: !1,
        className: "MatchBoardOverlay",
        children: (0, cV.jsxs)("section", {
          className: pV()("MatchBoard", gV),
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": XV,
          children: [(0, cV.jsxs)("header", {
            className: "MatchBoardHeader",
            children: [(0, cV.jsxs)("h2", {
              id: XV,
              className: "SmallTextBold",
              children: [(0, cV.jsx)(fV.e, {
                name: "list"
              }), PV]
            }), (0, cV.jsx)("div", {
              className: "MatchBoardMeta SmallTextBold",
              children: tV
            }), (0, cV.jsx)(IV.g, {
              className: "MatchBoardClose",
              onClick: jV.o
            })]
          }), (0, cV.jsx)("div", {
            className: "MatchBoardColumns",
            children: ZV
          }), bV && (0, cV.jsx)("footer", {
            className: "MatchBoardFooter SmallTextBold",
            children: bV
          })]
        })
      })
    }

    function kV(VV) {
      let {
        columns: XV,
        teamStyle: PV,
        rows: tV,
        getRowKey: fV,
        renderRow: IV,
        className: SV
      } = VV;
      return (0, cV.jsx)("div", {
        className: pV()("MatchBoardColumn", SV),
        style: PV,
        children: (0, cV.jsx)(gV.c, {
          className: pV()("MatchBoardTable", {
            Team: void 0 !== PV
          }),
          columns: XV,
          rows: tV,
          getRowKey: fV,
          renderRow: IV
        })
      })
    }

    function LV(VV) {
      let {
        playerId: XV,
        name: PV,
        mine: tV,
        dead: fV,
        values: IV,
        lead: SV,
        note: gV,
        style: jV
      } = VV;
      return (0, cV.jsxs)("tr", {
        className: pV()({
          Mine: tV,
          Dead: fV
        }),
        style: jV,
        children: [(0, cV.jsx)("td", {
          children: (0, cV.jsxs)("span", {
            className: "MatchBoardName",
            children: [SV, (0, cV.jsx)(ZV.b, {
              playerId: XV
            }), (0, cV.jsx)("span", {
              className: "MatchBoardNameText",
              children: PV
            }), gV && (0, cV.jsx)("small", {
              className: "MatchBoardNote",
              children: gV
            })]
          })
        }), IV.map(((VV, XV) => (0, cV.jsx)("td", {
          children: VV
        }, XV)))]
      })
    }
  },
  42306: (VV, XV, PV) => {
    PV.d(XV, {
      e: () => jV
    });
    var tV = PV(1250),
      pV = PV.n(tV),
      fV = PV(1596),
      IV = PV(1452);
    const SV = 19,
      gV = 2 * Math.PI * SV;

    function jV(VV) {
      let {
        secondsLeft: XV,
        totalSeconds: PV,
        done: tV,
        className: jV
      } = VV;
      const ZV = PV > 0 ? Math.min(1, XV / PV) : 0;
      return (0, IV.jsxs)("div", {
        className: pV()("MatchCountdownRing", jV),
        children: [(0, IV.jsxs)("svg", {
          viewBox: "0 0 44 44",
          children: [(0, IV.jsx)("circle", {
            className: "MatchCountdownRingTrack",
            cx: "22",
            cy: "22",
            r: SV
          }), (0, IV.jsx)("circle", {
            className: "MatchCountdownRingFill",
            cx: "22",
            cy: "22",
            r: SV,
            strokeDasharray: gV,
            strokeDashoffset: gV * (1 - (tV ? 0 : ZV))
          })]
        }), (0, IV.jsxs)("b", {
          className: "FullyFancyText",
          children: [tV && (0, IV.jsx)(fV.e, {
            name: "check"
          }), !tV && XV]
        })]
      })
    }
  },
  42302: (VV, XV, PV) => {
    PV.d(XV, {
      c: () => SV
    });
    var tV = PV(1596),
      pV = PV(42306),
      fV = PV(42250),
      IV = PV(1452);

    function SV(VV) {
      let {
        killerId: XV,
        eyebrow: PV,
        title: SV,
        detail: gV,
        state: jV
      } = VV;
      return (0, IV.jsxs)("div", {
        className: "MatchDeathKiller",
        children: [null !== XV && (0, IV.jsx)("div", {
          className: "MatchDeathHead",
          children: (0, IV.jsx)(fV.b, {
            playerId: XV
          })
        }), null === XV && (0, IV.jsx)("div", {
          className: "MatchDeathHead MatchDeathSkull",
          children: (0, IV.jsx)(tV.e, {
            name: "skull"
          })
        }), (0, IV.jsxs)("div", {
          className: "MatchDeathWho",
          children: [PV && (0, IV.jsx)("div", {
            className: "MatchDeathEyebrow SmallTextBold",
            children: PV
          }), (0, IV.jsx)("div", {
            className: "MatchDeathName FullyFancyText",
            children: SV
          }), gV && (0, IV.jsx)("div", {
            className: "MatchDeathDetail SmallTextBold",
            children: gV
          })]
        }), (0, IV.jsx)(pV.e, {
          secondsLeft: jV.secondsLeft,
          totalSeconds: jV.totalSeconds,
          done: jV.alive || jV.secondsLeft <= 0
        })]
      })
    }
  },
  42250: (VV, XV, PV) => {
    PV.d(XV, {
      b: () => cV,
      c: () => TV,
      d: () => LV,
      h: () => bV,
      k: () => kV,
      n: () => ZV
    });
    var tV = PV(70),
      pV = PV(1250),
      fV = PV.n(pV),
      IV = PV(2337),
      SV = PV(3633),
      gV = PV(1422),
      jV = PV(1452);

    function ZV() {
      const VV = (0, IV.h)("hiddenPlayerNames");
      return (0, tV.useCallback)((XV => "" === XV ? "" : (0, gV.g)(XV, VV)), [VV])
    }

    function cV(VV) {
      var XV;
      let {
        playerId: PV
      } = VV;
      const tV = null === (XV = (0, IV.h)("players").byId[PV]) || void 0 === XV ? void 0 : XV.cosmetics;
      return (0, jV.jsx)(SV.b, {
        cosmetics: null !== tV && void 0 !== tV ? tV : {}
      })
    }

    function bV() {
      return (0, IV.d)("players", (VV => VV.localId))
    }

    function kV() {
      return (0, IV.d)("connectedGame", (VV => VV.replay))
    }

    function LV(VV) {
      let {
        icon: XV,
        value: PV,
        label: tV,
        gold: pV = !1
      } = VV;
      return (0, jV.jsxs)("div", {
        className: "MatchStat",
        children: [(0, jV.jsxs)("b", {
          className: fV()("FullyFancyText", {
            Gold: pV
          }),
          children: [XV, PV]
        }), (0, jV.jsx)("span", {
          className: "SmallTextBold",
          children: tV
        })]
      })
    }

    function TV(VV) {
      let {
        children: XV
      } = VV;
      return (0, jV.jsx)("div", {
        className: "MatchResultsTitle FullyFancyText",
        children: XV
      })
    }
  },
  42294: (VV, XV, PV) => {
    PV.d(XV, {
      e: () => fV
    });
    var tV = PV(70),
      pV = PV(3750);

    function fV(VV) {
      (0, tV.useEffect)((() => {
        if (!VV) return;
        const XV = (0, pV.M)(pV.G);
        return () => {
          XV(), (0, pV.n)()
        }
      }), [VV])
    }
  },
  42309: (VV, XV, PV) => {
    PV.d(XV, {
      d: () => fV
    });
    var tV = PV(70);
    const pV = 3e3;

    function fV(VV, XV) {
      var PV;
      const fV = (0, tV.useRef)(performance.now()),
        IV = (0, tV.useRef)(XV);
      !XV && IV.current && (fV.current = performance.now()), IV.current = XV;
      const SV = (0, tV.useRef)(null);
      return VV && VV.at >= fV.current - pV && (SV.current = {
        diedAt: fV.current,
        wire: VV.wire
      }), (null === (PV = SV.current) || void 0 === PV ? void 0 : PV.diedAt) === fV.current ? SV.current.wire : null
    }
  },
  42282: (VV, XV, PV) => {
    PV.d(XV, {
      b: () => gV
    });
    var tV = PV(70),
      pV = PV(36623),
      fV = PV(2068);
    const IV = "--clientGameKillfeedOffset",
      SV = .3;

    function gV(VV, XV) {
      (0, tV.useLayoutEffect)((() => {
        if (!VV || null === XV) return;
        let PV = null;
        const tV = VV => {
            PV = VV, null === VV ? document.body.style.removeProperty(IV) : document.body.style.setProperty(IV, `${VV}px`)
          },
          gV = () => {
            var XV;
            const IV = document.querySelector(".InGameUi .Killfeed");
            if (!IV) return void tV(null);
            const gV = SV * (0, fV.getRemInPx)(),
              jV = IV.getBoundingClientRect().top - (null !== (XV = PV) && void 0 !== XV ? XV : gV);
            tV(Math.max(Math.ceil(gV), Math.ceil(VV.getBoundingClientRect().bottom + pV.b - jV)))
          },
          jV = new ResizeObserver(gV);
        jV.observe(VV);
        const ZV = document.querySelector(`.InGameUi .${pV.h}`);
        return ZV && jV.observe(ZV), gV(), window.addEventListener("resize", gV), () => {
          jV.disconnect(), window.removeEventListener("resize", gV), tV(null)
        }
      }), [VV, XV])
    }
  },
  42287: (VV, XV, PV) => {
    PV.d(XV, {
      b: () => pV
    });
    var tV = PV(70);

    function pV(VV) {
      const [XV, PV] = (0, tV.useReducer)((VV => VV + 1), 0);
      (0, tV.useEffect)((() => {
        const XV = VV - performance.now();
        if (0 === VV || XV <= 0) return;
        const tV = window.setTimeout(PV, Math.ceil(XV));
        return () => {
          window.clearTimeout(tV)
        }
      }), [VV, XV])
    }
  },
  42238: (VV, XV, PV) => {
    PV.d(XV, {
      c: () => tV,
      e: () => pV
    });
    const tV = "lobbyMapVote";

    function pV(VV, XV) {
      const PV = VV.reduce(((VV, XV) => VV + XV[5]), 0);
      return 0 === PV ? 0 === VV.length ? 0 : Math.round(100 / VV.length) : Math.round(VV[XV][5] / PV * 100)
    }
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);