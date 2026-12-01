export const id = 293;
export const ids = [293];
export const modules = {
  41887: (ee, Me, Pe) => {
    Pe.d(Me, {
      e: () => fe
    });
    const Be = 1e3;

    function fe(ee, Me) {
      const Pe = performance.now() + ee;
      return 0 !== Me && Math.abs(Pe - Me) < Be ? Me : Pe
    }
  },
  41883: (ee, Me, Pe) => {
    Pe.d(Me, {
      b: () => Ee,
      c: () => Ne
    });
    var Be = Pe(26),
      fe = Pe(1650);
    class Ee {
      constructor(ee, Me) {
        this.sliceEvent = ee, this.slices = Me, this.seq = 0
      }
      get(ee) {
        return this.slices[ee]
      }
      set(ee, Me) {
        this.slices[ee] = Me, Be.i.cU(this.sliceEvent(ee), Me, !0)
      }
      entry(ee) {
        return {
          seq: ++this.seq,
          at: performance.now(),
          wire: ee
        }
      }
    }

    function Ne(ee, Me) {
      return (0, fe.b)(ee.sliceEvent(Me), (() => ee.get(Me)))
    }
  },
  42306: (ee, Me, Pe) => {
    Pe.r(Me), Pe.d(Me, {
      default: () => xM
    });
    var Be = Pe(59);
    const fe = "shootingLobby",
      Ee = {
        Red: "#fc6464",
        Blue: "#4f94f1"
      };
    var Ne = Pe(3547),
      Qe = Pe(42123),
      Fe = Pe(42117),
      ge = Pe(41857),
      Ue = Pe(1251),
      Ke = Pe.n(Ue),
      ke = Pe(1585),
      ie = Pe(39165),
      de = Pe(1355),
      me = Pe(41871),
      Oe = Pe(41879),
      Re = Pe(349);
    const ue = "shootingOverlays:";

    function Ze(ee, Me) {
      var Pe;
      return "tdm" === Me && De(ee) ? Ee[ee] : null !== (Pe = (0, Re.ob)(ee)) && void 0 !== Pe ? Pe : "#ffffff"
    }

    function Se(ee, Me) {
      return {
        "--team": Ze(ee, Me)
      }
    }
    const re = {
        Red: `${ue}teamRed`,
        Blue: `${ue}teamBlue`
      },
      Ie = {
        diamonds: `${ue}mutation_diamonds`,
        explosives: `${ue}mutation_explosives`,
        gungame: `${ue}mutation_gungame`
      };

    function De(ee) {
      return Object.hasOwn(Ee, ee)
    }
    const be = {
      normal: "streak",
      explosives: "streak",
      diamonds: "diamonds",
      gungame: "kills"
    };

    function ve(ee) {
      return be[ee]
    }
    var ne = Pe(41883),
      Ae = Pe(1456);
    const ae = ["Red", "Blue"],
      oe = {
        streak: `${ue}scoreIs_streak`,
        diamonds: `${ue}scoreIs_diamonds`,
        kills: `${ue}scoreIs_kills`
      };

    function we(ee) {
      var Me;
      let {
        store: Pe,
        variation: Be
      } = ee;
      const {
        t: fe
      } = (0, de.A)(), Ee = (0, ne.c)(Pe, "leaderboard"), Ne = (0, ne.c)(Pe, "hud"), [, Qe = "lobby", , Fe = "normal", , , ge = "", , , Ue = null] = null !== (Me = Ne.wire) && void 0 !== Me ? Me : [], Re = (0, ie.g)("match" === Qe ? Ne.endsAt : 0), Ze = (0, Oe.n)(), Se = "tdm" === Be, De = "normal" === Fe ? null : Ie[Fe], be = "Blue" === ge ? [...ae].reverse() : ae, we = ee => "tdm" !== (null === Ue || void 0 === Ue ? void 0 : Ue[0]) ? 0 : "Red" === ee ? Ue[1] : Ue[2];
      return (0, Ae.jsxs)(me.j, {
        titleId: "shootingBoardTitle",
        title: fe(Se ? `${ue}teamDeathmatch` : `${ue}freeForAll`),
        className: Ke()({
          ShootingBoardFfa: !Se
        }),
        meta: (0, Ae.jsxs)(Ae.Fragment, {
          children: [De && (0, Ae.jsx)("span", {
            children: fe(De)
          }), "match" === Qe && (0, Ae.jsxs)("span", {
            children: [(0, Ae.jsx)(ke.c, {
              name: "stopwatch"
            }), " ", (0, ie.c)(Re)]
          })]
        }),
        footer: (0, Ae.jsxs)(Ae.Fragment, {
          children: [(0, Ae.jsx)("span", {
            children: fe(oe[ve(Fe)])
          }), (0, Ae.jsx)("span", {
            children: fe(`${ue}kdLegend`)
          })]
        }),
        children: [Se && be.map((ee => (0, Ae.jsx)(Je, {
          title: fe(re[ee]),
          team: {
            id: ee,
            score: we(ee),
            mine: ee === ge
          },
          rows: Ee.filter((Me => Me[2] === ee)),
          localId: Ze
        }, ee))), !Se && (0, Ae.jsx)(Je, {
          title: fe(`${ue}players`),
          team: null,
          rows: Ee,
          localId: Ze
        })]
      })
    }

    function Je(ee) {
      let {
        title: Me,
        team: Pe,
        rows: Be,
        localId: fe
      } = ee;
      const {
        t: Ee
      } = (0, de.A)(), Ne = (0, Oe.s)(), Qe = [{
        key: "name",
        header: (0, Ae.jsxs)("span", {
          className: "MatchBoardTeam",
          children: [(0, Ae.jsxs)("span", {
            children: [Me, (null === Pe || void 0 === Pe ? void 0 : Pe.mine) && (0, Ae.jsxs)("span", {
              className: "MatchBoardYou",
              children: [" \xb7 ", Ee(`${ue}you`)]
            })]
          }), Pe && (0, Ae.jsx)("b", {
            children: Pe.score
          })]
        })
      }, {
        key: "kills",
        header: (0, Ae.jsx)("abbr", {
          title: Ee(`${ue}kills`),
          children: Ee(`${ue}killsShort`)
        })
      }, {
        key: "deaths",
        header: (0, Ae.jsx)("abbr", {
          title: Ee(`${ue}deaths`),
          children: Ee(`${ue}deathsShort`)
        })
      }, {
        key: "score",
        header: Ee(`${ue}score`)
      }];
      return (0, Ae.jsx)(me.g, {
        columns: Qe,
        teamStyle: Pe ? Se(Pe.id, "tdm") : void 0,
        rows: Be,
        getRowKey: ee => ee[0],
        renderRow: (ee, Me) => {
          const [Be, Ee, Qe, Fe, ge, Ue, ke] = ee, ie = Me + 1;
          return (0, Ae.jsx)(me.e, {
            playerId: Be,
            name: Ne(Ee),
            mine: Be === fe,
            dead: !ke,
            style: Pe ? void 0 : Se(Qe, "ffa"),
            lead: !Pe && (0, Ae.jsx)("span", {
              className: Ke()("ShootingBoardPlace", `Place${ie}`),
              children: ie
            }),
            values: [Fe, ge, Ue]
          })
        }
      })
    }
    var Xe = Pe(41887);

    function le(ee) {
      return `shooting:${ee}`
    }
    class Ge extends ne.b {
      constructor() {
        super(le, {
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
      ZK(ee, Me) {
        switch (ee) {
          case "shootingHud":
            return this.receiveHud(Me), !0;
          case fe: {
            const ee = Me;
            return this.set("lobby", {
              wire: ee,
              startsAt: "lobby" === ee[0] ? (0, Xe.e)(ee[2], this.get("lobby").startsAt) : 0
            }), !0
          }
          case "shootingRoundEnd": {
            const ee = Me;
            return this.set("roundEnd", {
              wire: ee,
              lobbyAt: "roundEnd" === ee[0] ? performance.now() + ee[17] : 0
            }), !0
          }
          case "shootingLeaderboard":
            return this.set("leaderboard", Me), !0;
          case "shootingKillfeed":
            return this.set("killfeed", [...this.get("killfeed").slice(-11), this.entry(Me)]), !0;
          case "shootingEvent":
            return this.receiveEvent(Me), !0;
          default:
            return !1
        }
      }
      receiveHud(ee) {
        var Me;
        const Pe = this.get("hud"),
          Be = (null === (Me = Pe.wire) || void 0 === Me ? void 0 : Me[1]) === ee[1];
        Pe.wire && !Be && (this.set("kill", null), this.set("tier", null), this.set("death", null)), this.set("hud", {
          wire: ee,
          endsAt: (0, Xe.e)(ee[4], Be ? Pe.endsAt : 0),
          spawnProtectionEndsAt: 0 === ee[13] ? 0 : (0, Xe.e)(ee[13], Pe.spawnProtectionEndsAt)
        })
      }
      receiveEvent(ee) {
        switch (ee[0]) {
          case "kill":
            this.set("kill", this.entry(ee));
            break;
          case "tier":
            this.set("tier", this.entry(ee));
            break;
          case "death":
            this.set("death", this.entry(ee))
        }
      }
    }
    var Ve = Pe(41892),
      ye = Pe(41895),
      Le = Pe(41904);

    function Ce(ee) {
      var Me;
      let {
        store: Pe,
        votes: Be,
        variation: fe
      } = ee;
      const {
        t: Ee
      } = (0, de.A)(), Ne = (0, ne.c)(Pe, "lobby");
      if ("lobby" !== Ne.wire[0]) return null;
      const Qe = Ne.wire;
      return (0, Ae.jsx)(Ve.c, {
        status: (0, Ae.jsx)(We, {
          wire: Qe,
          startsAt: Ne.startsAt,
          variation: fe
        }),
        cards: Qe[9].length > 0 && (0, Ae.jsx)(Le.b, {
          maps: Qe[9],
          myVoteWeight: null !== (Me = Qe[10]) && void 0 !== Me ? Me : 1,
          votes: Be,
          imageDir: "shooting",
          mutationLabel: ee => "normal" === ee ? null : Ee(Ie[ee])
        })
      })
    }
    const We = (0, Be.memo)((function(ee) {
      let {
        wire: Me,
        startsAt: Pe,
        variation: Be
      } = ee;
      const {
        t: fe
      } = (0, de.A)(), [, Ee, , Ne, Qe, Fe, ge, Ue, Ke] = Me;
      return (0, Ae.jsxs)(ye.l, {
        waiting: "waiting" === Ee,
        startsAt: Pe,
        children: ["tdm" === Be && (0, Ae.jsxs)(Ae.Fragment, {
          children: [(0, Ae.jsx)(ye.e, {
            label: fe(re.Blue),
            count: ge,
            cap: Ue,
            mine: "Blue" === Ke,
            style: Se("Blue", "tdm")
          }), (0, Ae.jsx)(ye.m, {
            onPad: "" !== Ke
          }), (0, Ae.jsx)(ye.e, {
            label: fe(re.Red),
            count: Fe,
            cap: Ue,
            mine: "Red" === Ke,
            style: Se("Red", "tdm")
          })]
        }), "ffa" === Be && (0, Ae.jsx)(ye.i, {
          count: Ne,
          max: Qe
        })]
      })
    }));
    var Ye = Pe(24),
      Te = Pe(1697),
      xe = Pe(39061),
      He = Pe(36302),
      qe = Pe(2261),
      ze = Pe(41906);
    const pe = (0, Be.memo)((function(ee) {
      let {
        wire: Me,
        endsAt: Pe,
        leaderboard: fe
      } = ee;
      const {
        t: Ee
      } = (0, de.A)(), {
        isTouchScreen: Ne
      } = (0, Ye.o)(["isTouchScreen"]), [Qe, Fe] = (0, Be.useState)(null), [ge, Ue] = (0, Be.useState)(null), Ke = (0, He.p)(ge, Qe, Ne);
      (0, ze.c)(Qe, Ke);
      const [, , ke, ie, , me, Oe, Re, ue, Ze, Se] = Me, re = me > 0 ? Ee("cubeWarfareHud:firstTo", {
        target: me
      }) : Ee("cubeWarfareHud:timeLeft");
      return (0, Ae.jsxs)("div", {
        ref: Fe,
        className: "CubeWarfareScoreBarContainer",
        style: null === Ke ? void 0 : {
          top: Ke
        },
        children: [(0, Ae.jsxs)("div", {
          ref: Ue,
          className: "CubeWarfareScoreBar",
          children: ["tdm" === Ze[0] && (0, Ae.jsx)(je, {
            myTeam: Oe,
            redScore: Ze[1],
            blueScore: Ze[2],
            leaderboard: fe,
            target: "diamonds" === ie ? me : 0,
            clock: (0, Ae.jsx)(ce, {
              endsAt: Pe,
              label: re
            })
          }), "ffa" === Ze[0] && (0, Ae.jsx)(se, {
            myTeam: Oe,
            myScore: ue,
            myRank: Ze[1],
            playerCount: Ze[2],
            leader: Ze[3],
            second: Ze[4],
            spectating: Re,
            target: me,
            clock: (0, Ae.jsx)(ce, {
              endsAt: Pe,
              label: re
            })
          })]
        }), null !== Se && (0, Ae.jsxs)("div", {
          className: "CubeWarfareScoreLine SmallTextBold",
          children: [(0, Ae.jsx)("span", {
            children: Ee("cubeWarfareHud:gungameKills", {
              kills: Se[0],
              target: me
            })
          }), "" !== Se[2] && (0, Ae.jsxs)(Ae.Fragment, {
            children: [(0, Ae.jsx)("span", {
              "aria-hidden": !0,
              children: "\xb7"
            }), (0, Ae.jsx)("span", {
              children: Ee("cubeWarfareHud:nextWeapon")
            }), (0, Ae.jsx)("span", {
              className: "CubeWarfareScoreLineItem",
              children: (0, Ae.jsx)(qe.d, {
                itemName: Se[2],
                amount: 0,
                gunTransform: "none"
              })
            })]
          })]
        }), null === Se && "diamonds" === ie && (0, Ae.jsxs)("div", {
          className: "CubeWarfareScoreLine SmallTextBold",
          children: [(0, Ae.jsx)("span", {
            className: "CubeWarfareScoreLineItem",
            children: (0, Ae.jsx)(qe.d, {
              itemName: "Diamond",
              amount: 0
            })
          }), (0, Ae.jsx)("span", {
            children: Ee("cubeWarfareHud:collectDiamonds")
          })]
        }), null === Se && "diamonds" !== ie && "tdm" === ke && !Re && (0, Ae.jsxs)("div", {
          className: "CubeWarfareScoreLine SmallTextBold",
          children: [(0, Ae.jsx)("span", {
            children: Ee("cubeWarfareHud:yourScore")
          }), (0, Ae.jsx)("b", {
            children: ue
          })]
        })]
      })
    }));

    function ce(ee) {
      let {
        endsAt: Me,
        label: Pe
      } = ee;
      const Be = (0, ie.g)(Me);
      return (0, Ae.jsxs)("div", {
        className: "CubeWarfareClock",
        children: [(0, Ae.jsx)("div", {
          className: Ke()("CubeWarfareClockTime", {
            Urgent: Be < 60
          }),
          children: (0, ie.c)(Be)
        }), (0, Ae.jsx)("div", {
          className: "CubeWarfareClockLabel",
          children: Pe
        })]
      })
    }

    function je(ee) {
      const {
        t: Me
      } = (0, de.A)(), Pe = Me => ee.leaderboard.filter((ee => ee[2] === Me)), Be = {
        team: "Red",
        name: Me(re.Red),
        score: ee.redScore,
        members: Pe("Red")
      }, fe = {
        team: "Blue",
        name: Me(re.Blue),
        score: ee.blueScore,
        members: Pe("Blue")
      }, [Ee, Ne] = "Blue" === ee.myTeam ? [fe, Be] : [Be, fe], Qe = (Pe, Be) => (0, Ae.jsxs)("div", {
        className: Ke()("CubeWarfareSide", Be, `Team-${Pe.team}`, {
          Mine: Pe.team === ee.myTeam
        }),
        style: Se(Pe.team, "tdm"),
        children: [Pe.team === ee.myTeam && (0, Ae.jsx)("span", {
          className: "CubeWarfareYouTag",
          children: Me("shootingOverlays:you")
        }), (0, Ae.jsx)("div", {
          className: "CubeWarfareHeads",
          children: Pe.members.map((ee => {
            let [Me, , , , , , Pe] = ee;
            return (0, Ae.jsx)("span", {
              className: Ke()("CubeWarfareHead", {
                Dead: !Pe
              }),
              children: (0, Ae.jsx)(Oe.e, {
                playerId: Me
              })
            }, Me)
          }))
        }), (0, Ae.jsxs)("div", {
          className: "CubeWarfareSideText",
          children: [(0, Ae.jsx)("div", {
            className: "CubeWarfareSideName",
            children: (0, Ae.jsx)("span", {
              className: "CubeWarfareSideLabel",
              children: Pe.name
            })
          }), (0, Ae.jsx)("div", {
            className: "CubeWarfareSideScore SmallTextBold",
            children: Pe.score
          })]
        }), (0, Ae.jsx)(he, {
          score: Pe.score,
          target: ee.target
        })]
      });
      return (0, Ae.jsxs)(Ae.Fragment, {
        children: [Qe(Ee, "Left"), ee.clock, Qe(Ne, "Right")]
      })
    }

    function se(ee) {
      var Me;
      const {
        t: Pe
      } = (0, de.A)(), Be = (0, Oe.s)(), fe = null !== (Me = ee.second) && void 0 !== Me ? Me : ee.spectating || ee.playerCount > 1 ? ee.leader : null;
      return (0, Ae.jsxs)(Ae.Fragment, {
        children: [!ee.spectating && (0, Ae.jsxs)("div", {
          className: Ke()("CubeWarfareSide", "Left", "Mine", "Ffa"),
          style: {
            "--team": (0, Re.ob)(ee.myTeam)
          },
          children: [(0, Ae.jsx)("span", {
            className: "CubeWarfareYouTag",
            children: Pe("shootingOverlays:you")
          }), (0, Ae.jsxs)("div", {
            className: "CubeWarfareSideText",
            children: [(0, Ae.jsx)("div", {
              className: "CubeWarfareSideName",
              children: (0, Ae.jsx)("span", {
                className: "CubeWarfareSideLabel",
                children: Pe("cubeWarfareHud:rank", {
                  rank: ee.myRank
                })
              })
            }), (0, Ae.jsx)("div", {
              className: "CubeWarfareSideScore SmallTextBold",
              children: ee.myScore
            })]
          }), (0, Ae.jsx)(he, {
            score: ee.myScore,
            target: ee.target
          })]
        }), ee.clock, null !== fe && (0, Ae.jsxs)("div", {
          className: Ke()("CubeWarfareSide", "Right", "Ffa"),
          children: [(0, Ae.jsxs)("div", {
            className: "CubeWarfareSideText",
            children: [(0, Ae.jsxs)("div", {
              className: "CubeWarfareSideName",
              children: [(0, Ae.jsx)("span", {
                className: "CubeWarfareSideLabel",
                children: null !== ee.second ? Pe("cubeWarfareHud:second") : Pe("cubeWarfareHud:leader")
              }), (0, Ae.jsx)("span", {
                className: "CubeWarfareSideWho",
                children: Be(fe[1])
              })]
            }), (0, Ae.jsx)("div", {
              className: "CubeWarfareSideScore SmallTextBold",
              children: fe[2]
            })]
          }), (0, Ae.jsx)(he, {
            score: fe[2],
            target: ee.target
          })]
        })]
      })
    }

    function he(ee) {
      let {
        score: Me,
        target: Pe
      } = ee;
      return (0, Ae.jsx)("div", {
        className: Ke()("CubeWarfareStrip", {
          Progress: Pe > 0
        }),
        children: Pe > 0 && (0, Ae.jsx)("i", {
          style: {
            transform: `scaleX(${Math.min(1,Me/Pe)})`
          }
        })
      })
    }
    var te = Pe(39134);
    const eM = (0, Be.memo)((function(ee) {
      let {
        wire: Me
      } = ee;
      const {
        isTouchScreen: Pe
      } = (0, Ye.o)(["isTouchScreen"]);
      return Pe ? (0, Ae.jsx)("div", {
        className: "CubeWarfarePerkColumnTouch",
        children: (0, Ae.jsx)(MM, {
          wire: Me,
          touch: !0
        })
      }) : (0, Ae.jsx)(te.i, {
        placement: "bottomLeft",
        children: (0, Ae.jsx)(MM, {
          wire: Me
        })
      })
    }));

    function MM(ee) {
      let {
        wire: Me,
        touch: Pe = !1
      } = ee;
      const {
        t: Be
      } = (0, de.A)(), fe = Me[11], Ee = Me[12], Ne = Ee.findIndex((ee => {
        let [, Me] = ee;
        return fe < Me
      }));
      return (0, Ae.jsxs)("div", {
        className: "CubeWarfarePerkColumn",
        children: [(0, Ae.jsxs)("div", {
          className: "CubeWarfarePerkPoints SmallTextBold",
          children: [(0, Ae.jsx)(ke.c, {
            name: "crosshairs"
          }), fe]
        }), Ee.map(((ee, Me) => {
          let [Qe, Fe, ge, Ue, ie] = ee;
          const de = fe >= Fe,
            me = 0 === Me ? 0 : Ee[Me - 1][1],
            Oe = de ? 1 : Me === Ne ? Math.max(0, (fe - me) / (Fe - me)) : 0;
          return (0, Ae.jsxs)("div", {
            className: Ke()("CubeWarfarePerk", {
              Active: ie,
              Reached: de,
              Next: Me === Ne
            }),
            children: [(0, Ae.jsxs)("div", {
              className: "CubeWarfarePerkTile",
              children: [!de && (0, Ae.jsx)("div", {
                className: "CubeWarfarePerkFill",
                style: {
                  transform: `scaleY(${Oe})`
                }
              }), (0, Ae.jsx)(ke.c, {
                name: Ue || "lock"
              })]
            }), (0, Ae.jsxs)("div", {
              className: "CubeWarfarePerkText SmallTextBold",
              children: [(0, Ae.jsx)("span", {
                className: "CubeWarfarePerkName",
                children: ge || Be("cubeWarfareHud:tier", {
                  tier: Qe
                })
              }), (0, Ae.jsxs)("small", {
                children: [de && Be(ie ? "cubeWarfareHud:active" : "cubeWarfareHud:noPerk"), !de && !Pe && Be("cubeWarfareHud:toGo", {
                  count: Fe - fe
                }), !de && Pe && (0, Ae.jsxs)(Ae.Fragment, {
                  children: [(0, Ae.jsx)(ke.c, {
                    name: "crosshairs"
                  }), " ", Fe]
                })]
              })]
            })]
          }, Qe)
        }))]
      })
    }
    var PM = Pe(41922);
    const BM = ["", "", "cubeWarfareHud:doubleKill", "cubeWarfareHud:tripleKill", "cubeWarfareHud:quadKill", "cubeWarfareHud:rampage"];

    function fM(ee) {
      let {
        store: Me
      } = ee;
      const Pe = FM((0, ne.c)(Me, "kill"), 2500),
        Be = (0, Oe.s)();
      return Pe ? (0, Ae.jsx)(NM, {
        victimName: Be(Pe.wire[2]),
        headshot: Pe.wire[4],
        killsThisLife: Pe.wire[5],
        gold: Pe.wire[6]
      }, Pe.seq) : null
    }

    function EM(ee) {
      let {
        store: Me
      } = ee;
      const Pe = FM((0, ne.c)(Me, "tier"), 3500);
      return Pe ? (0, Ae.jsx)(QM, {
        tier: Pe.wire[1],
        perk: Pe.wire[2],
        icon: Pe.wire[3]
      }, Pe.seq) : null
    }

    function NM(ee) {
      let {
        victimName: Me,
        headshot: Pe,
        killsThisLife: Be,
        gold: fe
      } = ee;
      const {
        t: Ee
      } = (0, de.A)(), Ne = BM[Math.min(Be, BM.length - 1)];
      return (0, Ae.jsxs)("div", {
        className: "CubeWarfareKillPop",
        children: [Ne && (0, Ae.jsx)("div", {
          className: "CubeWarfareMultiKill SmallTextBold",
          children: Ee(Ne)
        }), (0, Ae.jsxs)("div", {
          className: "CubeWarfareKillLine SmallTextBold",
          children: [(0, Ae.jsx)("span", {
            className: "CubeWarfareKillTag",
            children: Ee("cubeWarfareHud:eliminated")
          }), (0, Ae.jsx)("span", {
            className: "CubeWarfareKillName",
            children: Me
          })]
        }), (0, Ae.jsxs)("div", {
          className: "CubeWarfareKillRewards",
          children: [fe > 0 && (0, Ae.jsxs)("span", {
            className: "CubeWarfareReward Gold SmallTextBold",
            children: [`+${fe}`, (0, Ae.jsx)(ke.c, {
              name: "coins",
              className: "CubeWarfareCoin"
            })]
          }), Pe && (0, Ae.jsxs)("span", {
            className: "CubeWarfareReward Headshot SmallTextBold",
            children: [(0, Ae.jsx)(ke.c, {
              name: "crosshairs"
            }), Ee("shootingOverlays:headshot")]
          })]
        })]
      })
    }

    function QM(ee) {
      let {
        tier: Me,
        perk: Pe,
        icon: Be
      } = ee;
      const {
        t: fe
      } = (0, de.A)();
      return (0, Ae.jsxs)("div", {
        className: "CubeWarfareTierBanner",
        children: [(0, Ae.jsx)("div", {
          className: "CubeWarfareTierIcon",
          children: (0, Ae.jsx)(ke.c, {
            name: Be || "crosshairs"
          })
        }), (0, Ae.jsxs)("div", {
          children: [(0, Ae.jsx)("div", {
            className: "CubeWarfareTierTitle",
            children: fe("cubeWarfareHud:tierReached", {
              tier: Me
            })
          }), (0, Ae.jsx)("div", {
            className: "CubeWarfareTierPerk SmallTextBold",
            children: Pe ? fe("cubeWarfareHud:perkActive", {
              perk: Pe
            }) : fe("cubeWarfareHud:noPerk")
          })]
        })]
      })
    }

    function FM(ee, Me) {
      return (0, PM.e)(ee ? ee.at + Me : 0), ee && performance.now() - ee.at < Me ? ee : null
    }
    var gM = Pe(3529);

    function UM() {
      var ee, Me;
      const Pe = null === (ee = (0, gM.k)("currencyAmounts")) || void 0 === ee || null === (Me = ee.gold) || void 0 === Me ? void 0 : Me.amount,
        [fe, Ee] = (0, Be.useState)(0),
        Ne = (0, Be.useRef)(Pe);
      return (0, Be.useEffect)((() => {
        void 0 !== Pe && void 0 !== Ne.current && Pe > Ne.current && Ee((ee => ee + 1)), Ne.current = Pe
      }), [Pe]), void 0 === Pe ? null : (0, Ae.jsx)(te.i, {
        placement: "statBars",
        children: (0, Ae.jsxs)("div", {
          className: Ke()("CubeWarfareWallet SmallTextBold", {
            Bump: fe > 0
          }),
          children: [(0, Ae.jsx)(ke.c, {
            name: "coins",
            className: "CubeWarfareCoin"
          }), Pe]
        }, fe)
      })
    }

    function KM(ee) {
      let {
        endsAt: Me
      } = ee;
      return 0 === Me ? null : (0, Ae.jsx)(iM, {
        endsAt: Me
      }, Me)
    }

    function kM(ee) {
      let {
        endsAt: Me
      } = ee;
      return (0, PM.e)(Me), Me <= performance.now() ? null : (0, Ae.jsx)("div", {
        className: "CubeWarfareProtectionEdge"
      })
    }

    function iM(ee) {
      let {
        endsAt: Me
      } = ee;
      const {
        t: Pe
      } = (0, de.A)(), [fe] = (0, Be.useState)((() => Math.max(0, Me - performance.now())));
      return (0, PM.e)(Me), Me <= performance.now() ? null : (0, Ae.jsxs)("div", {
        className: "CubeWarfareProtection",
        children: [(0, Ae.jsx)(ke.c, {
          name: "shield-halved",
          className: "CubeWarfareProtectionIcon"
        }), (0, Ae.jsxs)("div", {
          className: "CubeWarfareProtectionText SmallTextBold",
          children: [Pe("cubeWarfareHud:spawnProtected"), (0, Ae.jsx)("small", {
            children: Pe("cubeWarfareHud:spawnProtectedHint")
          })]
        }), (0, Ae.jsx)("div", {
          className: "CubeWarfareProtectionDrain",
          style: {
            "--cubeWarfareDrainMs": `${fe}ms`
          }
        })]
      })
    }
    var dM = Pe(41915),
      mM = Pe(2317);
    const OM = ee => {
      var Me;
      const Pe = null === (Me = ee.attributes.customAttributes) || void 0 === Me ? void 0 : Me.shotsLeft;
      return "number" === typeof Pe && ee.clipSize ? (0, Ae.jsx)(RM, {
        item: ee,
        shotsLeft: Pe,
        clipSize: ee.clipSize
      }) : null
    };

    function RM(ee) {
      let {
        item: Me,
        shotsLeft: Pe,
        clipSize: fe
      } = ee;
      const {
        t: Ee
      } = (0, de.A)(), Ne = function(ee, Me, Pe) {
        const [fe, Ee] = (0, Be.useState)(null), Ne = (0, Be.useRef)(ee), Qe = (0, Be.useRef)(0);
        return (0, Te.h)("middleScreenBarInitiate", (ee => {
          let {
            duration: Pe
          } = ee;
          Pe >= 400 && Ne.current < Me && Ee({
            key: ++Qe.current,
            ms: Pe
          })
        })), (0, Te.h)("middleScreenBarRemove", (() => {
          Ee(null)
        })), (0, Be.useEffect)((() => {
          const Me = ee > Ne.current;
          Ne.current = ee, Me && Ee(null)
        }), [ee]), (0, Be.useEffect)((() => {
          Ee(null)
        }), [Pe]), (0, Be.useEffect)((() => {
          if (!fe) return;
          const ee = window.setTimeout((() => {
            Ee(null)
          }), fe.ms);
          return () => {
            window.clearTimeout(ee)
          }
        }), [fe]), fe
      }(Pe, fe, Me.instance), Qe = Pe <= Math.ceil(.25 * fe);
      return (0, Ae.jsx)(te.i, {
        placement: "statBars",
        children: (0, Ae.jsxs)("div", {
          className: Ke()("CubeWarfareAmmo", {
            Low: Qe,
            Reloading: null !== Ne
          }),
          children: [null === Ne && (0, Ae.jsxs)(Ae.Fragment, {
            children: [(0, Ae.jsx)("span", {
              className: "CubeWarfareAmmoMag SmallTextBold",
              children: Pe
            }), (0, Ae.jsx)("span", {
              className: "CubeWarfareAmmoClip SmallTextBold",
              children: `/ ${fe}`
            })]
          }), null !== Ne && (0, Ae.jsxs)("span", {
            className: "CubeWarfareAmmoReloading SmallTextBold",
            children: [Ee("cubeWarfareHud:reloading"), (0, Ae.jsx)("i", {
              className: "CubeWarfareAmmoReloadBar",
              style: {
                "--cubeWarfareReloadMs": `${Ne.ms}ms`
              }
            }, Ne.key)]
          }), (0, Ae.jsx)("span", {
            className: "CubeWarfareAmmoGun",
            children: (0, Ae.jsx)(qe.d, {
              itemName: Me.name,
              amount: 0,
              gunTransform: "none"
            })
          }), Qe && null === Ne && (0, Ae.jsx)(mM.e, {
            noaAction: "ReloadGun",
            className: "CubeWarfareAmmoKey",
            padHidesKey: !0
          })]
        })
      })
    }

    function uM(ee) {
      let {
        store: Me
      } = ee;
      const Pe = (0, ne.c)(Me, "hud"),
        fe = (0, ne.c)(Me, "leaderboard"),
        Ee = (0, Oe.o)();
      ! function(ee) {
        (0, Be.useEffect)((() => {
          const Me = (0, xe.s)({
              headshot: (Me, Pe) => {
                var Be;
                const fe = performance.now(),
                  Ee = ee.get("killfeed").findLast((ee => {
                    let {
                      at: Be,
                      wire: Ee
                    } = ee;
                    return Ee[0] === Me && Ee[1] === Pe && fe - Be < 3e3
                  }));
                return null !== (Be = null === Ee || void 0 === Ee ? void 0 : Ee.wire[3]) && void 0 !== Be && Be
              },
              streakLabel: ee => `\xd7${ee}`
            }),
            Pe = (0, xe.r)(OM);
          return () => {
            Me(), Pe()
          }
        }), [ee])
      }(Me);
      const Ne = Pe.wire;
      if (!Ne || "match" !== Ne[1] || Ee) return null;
      const Qe = !Ne[7];
      return (0, Ae.jsxs)("div", {
        className: "CubeWarfareHud",
        children: [(0, Ae.jsx)(pe, {
          wire: Ne,
          endsAt: Pe.endsAt,
          leaderboard: fe
        }), Qe && (0, Ae.jsxs)(Ae.Fragment, {
          children: [(0, Ae.jsx)(eM, {
            wire: Ne
          }), (0, Ae.jsx)(ZM, {
            store: Me,
            protectionEndsAt: Pe.spawnProtectionEndsAt
          }), (0, Ae.jsx)(UM, {}), (0, Ae.jsx)(kM, {
            endsAt: Pe.spawnProtectionEndsAt
          })]
        })]
      })
    }

    function ZM(ee) {
      let {
        store: Me,
        protectionEndsAt: Pe
      } = ee;
      const {
        isTouchScreen: Be
      } = (0, Ye.o)(["isTouchScreen"]), fe = (0, Te.i)("aimingOverlay", "none"), Ee = (0, Ae.jsx)(KM, {
        endsAt: Pe
      }), Ne = (0, Ae.jsx)(EM, {
        store: Me
      }), Qe = (0, Ae.jsx)(fM, {
        store: Me
      });
      if (!Be) return (0, Ae.jsxs)(dM.b, {
        place: "OverHotbar",
        children: [Ee, Ne, Qe]
      });
      const Fe = "sniper" === fe;
      return (0, Ae.jsxs)(Ae.Fragment, {
        children: [(0, Ae.jsxs)(dM.b, {
          place: "AboveCrosshair",
          hidden: Fe,
          children: [Ee, Qe]
        }), (0, Ae.jsx)(dM.b, {
          place: "BelowCrosshair",
          hidden: Fe,
          children: Ne
        })]
      })
    }
    var SM = Pe(41930),
      rM = Pe(340),
      IM = Pe(1702),
      DM = Pe(41933),
      bM = Pe(41941);

    function vM(ee) {
      var Me;
      let {
        store: Pe,
        variation: Be,
        state: fe
      } = ee;
      const {
        t: Ee
      } = (0, de.A)(), Ne = (0, ne.c)(Pe, "death"), Qe = (0, ne.c)(Pe, "leaderboard"), Fe = (0, Oe.s)(), ge = (0, bM.b)(Ne, fe.alive), [, Ue, Ke, ie, me, Re, Se, re, Ie] = null !== ge && void 0 !== ge ? ge : [], De = "player" === Ue && "" !== Ke, be = null === (Me = Qe.find((ee => ee[0] === Ke))) || void 0 === Me ? void 0 : Me[2];
      return (0, Ae.jsxs)("div", {
        className: "ShootingDeathCard MatchDeathCard",
        style: {
          "--team": De && be ? Ze(be, Be) : void 0
        },
        children: [(0, Ae.jsx)(DM.c, {
          killerId: De && null !== Ke && void 0 !== Ke ? Ke : null,
          eyebrow: De && Ee(`${ue}killedBy`),
          title: De ? Fe(null !== ie && void 0 !== ie ? ie : "") : Ee(nM(Ue)),
          detail: me && (0, Ae.jsxs)(Ae.Fragment, {
            children: [(0, Ae.jsx)("span", {
              className: "ShootingDeathGun",
              children: (0, Ae.jsx)(qe.d, {
                itemName: me,
                amount: 0,
                gunTransform: "none"
              })
            }), (0, Ae.jsx)("span", {
              children: me
            }), Re && (0, Ae.jsxs)("span", {
              className: "ShootingDeathHeadshot",
              children: [(0, Ae.jsx)(ke.c, {
                name: "crosshairs"
              }), " ", Ee(`${ue}headshot`)]
            })]
          }),
          state: fe
        }), ge && (0, Ae.jsxs)("div", {
          className: "ShootingDeathLife",
          children: [(0, Ae.jsx)(Oe.j, {
            value: String(Se),
            label: Ee(`${ue}killsThisLife`)
          }), (0, Ae.jsx)(Oe.j, {
            icon: (0, Ae.jsx)(ke.c, {
              name: "crosshairs"
            }),
            value: String(re),
            label: Ee(`${ue}streakPoints`)
          }), (0, Ae.jsx)(Oe.j, {
            icon: (0, Ae.jsx)(ke.c, {
              name: "coins"
            }),
            value: `+${Ie}`,
            label: Ee(`${ue}goldEarned`),
            gold: !0
          })]
        }), (0, Ae.jsxs)("div", {
          className: "ShootingDeathActions",
          children: [(0, Ae.jsx)(IM.h, {
            className: "ShootingDeathLoadout",
            onClick: () => {
              Ye.d.set({
                openEverythingMenuName: rM.r.SHOP
              })
            },
            touchPressOn: "pointerup",
            children: (0, Ae.jsxs)("span", {
              className: "ShootingDeathLoadoutText",
              children: [Ee(`${ue}changeLoadout`), (0, Ae.jsx)(mM.e, {
                noaAction: "OpenShop",
                padHidesKey: !0
              })]
            })
          }), (0, Ae.jsx)("div", {
            className: "ShootingDeathStatus FullyFancyText",
            children: fe.status
          })]
        })]
      })
    }

    function nM(ee) {
      switch (ee) {
        case "self":
          return `${ue}diedSelf`;
        case "void":
          return `${ue}diedVoid`;
        default:
          return "respawnPage:youDied"
      }
    }
    var AM = Pe(2306);
    const aM = [1, 0, 2],
      oM = [`${ue}place1`, `${ue}place2`, `${ue}place3`],
      wM = [`${ue}place1Short`, `${ue}place2Short`, `${ue}place3Short`],
      JM = {
        streak: `${ue}reasonTimeUp_streak`,
        diamonds: `${ue}reasonTimeUp_diamonds`,
        kills: `${ue}reasonTimeUp_kills`
      },
      XM = {
        streak: null,
        diamonds: `${ue}reasonTarget_diamonds`,
        kills: `${ue}reasonTarget_kills`
      };

    function lM(ee) {
      let {
        store: Me
      } = ee;
      const Pe = (0, ne.c)(Me, "roundEnd"),
        Be = (0, ne.c)(Me, "hud").wire,
        fe = (0, AM.h)("localPlayerAlive"),
        Ee = (0, ie.g)(Pe.lobbyAt),
        Ne = (0, Oe.o)();
      return "roundEnd" !== Pe.wire[0] || !Be || !fe || Ee <= 0 || Ne ? null : (0, Ae.jsx)(GM, {
        wire: Pe.wire,
        hud: Be,
        lobbyAt: Pe.lobbyAt,
        secondsLeft: Ee
      }, Pe.lobbyAt)
    }
    const GM = (0, Be.memo)((function(ee) {
      let {
        wire: Me,
        hud: Pe,
        lobbyAt: fe,
        secondsLeft: Ee
      } = ee;
      const {
        t: Ne
      } = (0, de.A)(), [Qe] = (0, Be.useState)((() => Math.max(0, fe - performance.now()))), Fe = (0, Oe.s)(), [, ge, Ue, ie, , me, Re, Ze, Ie, De, , be, ne, ae, oe, we, Je, Xe] = Me, [, , le, Ge, , Ve, ye, Le] = Pe, Ce = "tdm" === le, We = ee => ee === ye ? Ne(`${ue}teamYours`, {
        team: Ne(re[ee])
      }) : Ne(re[ee]);
      return (0, Ae.jsxs)("div", {
        className: Ke()("ShootingResults", "win" === ge ? "Won" : "Lost"),
        style: {
          "--lobbyMs": `${Xe}ms`,
          "--lobbyElapsedMs": `${Math.max(0,Xe-Qe)}ms`
        },
        children: [(0, Ae.jsx)(Oe.f, {
          children: VM(Ne, Me, Ce, Le, Fe)
        }), (0, Ae.jsxs)("div", {
          className: "ShootingResultsScore FullyFancyText",
          children: [Ce && (0, Ae.jsxs)(Ae.Fragment, {
            children: [(0, Ae.jsx)("span", {
              className: "ShootingResultsTeam",
              children: We("Red")
            }), (0, Ae.jsx)("b", {
              style: Se("Red", "tdm"),
              children: Ze
            }), (0, Ae.jsx)("span", {
              className: "ShootingResultsDash",
              children: "\u2013"
            }), (0, Ae.jsx)("b", {
              style: Se("Blue", "tdm"),
              children: Ie
            }), (0, Ae.jsx)("span", {
              className: "ShootingResultsTeam",
              children: We("Blue")
            })]
          }), !Ce && ("win" === ge || "" !== me) && (0, Ae.jsxs)(Ae.Fragment, {
            children: [(0, Ae.jsx)("span", {
              className: "ShootingResultsTeam",
              children: "win" === ge ? Ne(`${ue}youWonWith`) : Ne(`${ue}playerWonWith`, {
                name: Fe(me)
              })
            }), (0, Ae.jsx)("b", {
              style: Se(ie, "ffa"),
              children: De
            })]
          })]
        }), (0, Ae.jsx)("div", {
          className: "ShootingResultsWhy SmallTextBold",
          children: yM(Ne, Re, Ce, ve(Ge), Ve)
        }), be.length > 0 && (0, Ae.jsx)("div", {
          className: "ShootingResultsPodium",
          children: aM.filter((ee => ee < be.length)).map((ee => (0, Ae.jsx)(LM, {
            entry: be[ee],
            place: ee,
            mvp: be[ee][0] === ne,
            tdm: Ce
          }, ee)))
        }), !Le && (0, Ae.jsxs)("div", {
          className: "ShootingResultsYou",
          children: [(0, Ae.jsx)(Oe.j, {
            value: String(ae),
            label: Ne(`${ue}kills`)
          }), (0, Ae.jsx)(Oe.j, {
            value: String(oe),
            label: Ne(`${ue}deaths`)
          }), (0, Ae.jsx)(Oe.j, {
            icon: (0, Ae.jsx)(ke.c, {
              name: "crosshairs"
            }),
            value: String(we),
            label: Ne(`${ue}bestStreak`)
          }), (0, Ae.jsx)(Oe.j, {
            icon: (0, Ae.jsx)(ke.c, {
              name: "coins"
            }),
            value: `+${Je}`,
            label: Ne(`${ue}goldEarned`),
            gold: !0
          })]
        }), (0, Ae.jsxs)("div", {
          className: "ShootingResultsNext SmallTextBold",
          children: [(0, Ae.jsx)("span", {
            children: Ne(`${ue}backToLobby`, {
              seconds: String(Ee)
            })
          }), (0, Ae.jsx)("span", {
            className: "ShootingResultsBar",
            children: (0, Ae.jsx)("i", {})
          })]
        })]
      })
    }));

    function VM(ee, Me, Pe, Be, fe) {
      const [, Ee, Ne, Qe, , Fe] = Me;
      return Be && Pe ? ee(`${ue}teamWins`, {
        team: De(Qe) ? ee(re[Qe]) : Qe
      }) : Be ? "" === Fe ? ee(`${ue}matchOver`) : ee(`${ue}playerWins`, {
        name: fe(Fe)
      }) : "win" === Ee ? ee(`${ue}victory`) : Pe || 0 === Ne ? ee(`${ue}defeat`) : Ne <= oM.length ? ee(oM[Ne - 1]) : ee(`${ue}placeNth`, {
        place: String(Ne)
      })
    }

    function yM(ee, Me, Pe, Be, fe) {
      switch (Me) {
        case "timeUp":
          return ee(JM[Be]);
        case "target": {
          const Me = XM[Be];
          return Me && fe > 0 ? ee(Me, {
            target: String(fe)
          }) : ee(`${ue}reasonTarget`)
        }
        case "lastTeam":
          return ee(Pe ? `${ue}reasonLastTeam` : `${ue}reasonLastPlayer`)
      }
    }

    function LM(ee) {
      let {
        entry: Me,
        place: Pe,
        mvp: Be,
        tdm: fe
      } = ee;
      const {
        t: Ee
      } = (0, de.A)(), Ne = (0, Oe.s)(), [Qe, Fe, ge, Ue, ie] = Me, me = (0, Oe.n)();
      return (0, Ae.jsxs)("div", {
        className: Ke()("ShootingPodiumCard", `Place${Pe+1}`, {
          Mvp: Be,
          Mine: Qe === me,
          Team: fe
        }),
        style: fe ? Se(ge, "tdm") : void 0,
        children: [Be && (0, Ae.jsx)("span", {
          className: "ShootingPodiumCrown",
          children: (0, Ae.jsx)(ke.c, {
            name: "crown"
          })
        }), (0, Ae.jsx)("div", {
          className: "ShootingPodiumHead",
          children: (0, Ae.jsx)(Oe.e, {
            playerId: Qe
          })
        }), (0, Ae.jsxs)("div", {
          className: "ShootingPodiumPlace SmallTextBold",
          children: [Ee(wM[Pe]), Be && ` \xb7 ${Ee(`${ue}mvp`)}`]
        }), (0, Ae.jsx)("div", {
          className: "ShootingPodiumName SmallTextBold",
          children: Ne(Fe)
        }), (0, Ae.jsx)("div", {
          className: "ShootingPodiumStats SmallTextBold",
          children: Ee(`${ue}podiumStats`, {
            kills: String(Ue),
            score: String(ie)
          })
        })]
      })
    }

    function CM(ee) {
      var Me, Pe;
      let {
        store: fe,
        variation: Ee
      } = ee;
      const Qe = "lobby" !== (null !== (Me = null === (Pe = (0, ne.c)(fe, "hud").wire) || void 0 === Pe ? void 0 : Pe[1]) && void 0 !== Me ? Me : "lobby");
      return (0, SM.d)(Qe), (0, Be.useEffect)((() => (0, Ne.R)((ee => (0, Ae.jsx)(vM, {
        store: fe,
        variation: Ee,
        state: ee
      })))), [fe, Ee]), (0, Ae.jsx)(lM, {
        store: fe
      })
    }

    function WM(ee) {
      return (0, Ae.jsxs)(Ae.Fragment, {
        children: [(0, Ae.jsx)(uM, {
          ...ee
        }), (0, Ae.jsx)(CM, {
          ...ee
        }), (0, Ae.jsx)(Ce, {
          ...ee
        })]
      })
    }
    const YM = "CubeWarfareUi",
      TM = "CubeWarfareFfa",
      xM = function(ee, Me, Pe, Ee) {
        let {
          localPlayerId: Ue
        } = Ee;
        const Ke = new Ge,
          ke = "tdm" === Pe ? "tdm" : "ffa";
        let ie = null,
          de = null,
          me = null;
        return {
          onCreate: ee => {
            document.body.classList.add(YM), document.body.classList.toggle(TM, "ffa" === ke), de = new Fe.b(ee, Ue), me = (0, ge.d)(ee), ie = (0, Ne.S)((0, Be.createElement)(Be.Fragment, null, (0, Be.createElement)(Qe.b, {
              controller: de
            }), (0, Be.createElement)(WM, {
              store: Ke,
              votes: me,
              variation: ke
            })), {
              content: (0, Be.createElement)(we, {
                store: Ke,
                variation: ke
              })
            })
          },
          onClose: () => {
            var ee, Me, Pe;
            document.body.classList.remove(YM, TM), null === (ee = ie) || void 0 === ee || ee(), ie = null, null === (Me = de) || void 0 === Me || Me.dispose(), de = null, null === (Pe = me) || void 0 === Pe || Pe.dispose(), me = null
          },
          onAfterRender: (ee, Me) => {
            var Pe;
            null === (Pe = de) || void 0 === Pe || Pe.frame(Me.cameraHeading)
          },
          onReceivedMessageFromServer: (ee, Me) => {
            if (Ke.ZK(ee, Me), ee === fe) {
              var Pe;
              const ee = Ke.get("lobby").wire;
              null === (Pe = me) || void 0 === Pe || Pe.onCards("lobby" === ee[0] ? ee[9] : [])
            }
          }
        }
      }
  },
  41915: (ee, Me, Pe) => {
    Pe.d(Me, {
      b: () => Qe
    });
    var Be = Pe(1251),
      fe = Pe.n(Be),
      Ee = Pe(39134),
      Ne = Pe(1456);

    function Qe(ee) {
      let {
        place: Me,
        hidden: Pe = !1,
        children: Be
      } = ee;
      return "OverHotbar" !== Me ? (0, Ne.jsx)("div", {
        className: fe()("ClientGameCentreSlot", Me, {
          Hidden: Pe
        }),
        children: Be
      }) : (0, Ne.jsx)(Ee.i, {
        children: (0, Ne.jsx)("div", {
          className: "ClientGameOverHotbar",
          children: (0, Ne.jsx)("div", {
            className: "ClientGameCentreSlot OverHotbar",
            children: Be
          })
        })
      })
    }
  },
  42123: (ee, Me, Pe) => {
    Pe.d(Me, {
      b: () => Ee
    });
    var Be = Pe(59),
      fe = Pe(1456);
    const Ee = (0, Be.memo)((function(ee) {
      let {
        controller: Me
      } = ee;
      return (0, fe.jsxs)("div", {
        className: "DamageFeedback",
        ref: Me.bindElement,
        children: [(0, fe.jsx)("div", {
          className: "DamageFeedbackLow",
          children: (0, fe.jsx)("div", {
            className: "DamageFeedbackShade"
          })
        }), (0, fe.jsx)("div", {
          className: "DamageFeedbackArcs"
        })]
      })
    }))
  },
  42117: (ee, Me, Pe) => {
    Pe.d(Me, {
      b: () => Qe
    });
    var Be = Pe(26);
    const fe = "DamageFeedbackArcsShown",
      Ee = .45,
      Ne = .2;
    class Qe {
      constructor(ee, Me) {
        let {
          arcs: Pe = !0,
          edgeGlow: fe = !0,
          lowHealthShade: Ee = !0,
          enabled: Ne = !0
        } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        this.api = ee, this.localPlayerId = Me, this.root = null, this.lowLayer = null, this.arcLayer = null, this.arcs = [], this.flashes = [], this.lastHealthPool = null, this.lastDrop = {
          frac: 0,
          at: -1 / 0
        }, this.maxHealth = null, this.Xf = 1, this.dead = !1, this.enabled = void 0, this.parts = void 0, this.cameraHeading = 0, this.token = void 0, this.readHealth = NaN, this.readShield = NaN, this.readMaxHealth = NaN, this.bindElement = ee => {
          var Me, Pe;
          this.clearHits(), this.root = ee, this.lowLayer = null !== (Me = null === ee || void 0 === ee ? void 0 : ee.querySelector(".DamageFeedbackLow")) && void 0 !== Me ? Me : null, this.arcLayer = null !== (Pe = null === ee || void 0 === ee ? void 0 : ee.querySelector(".DamageFeedbackArcs")) && void 0 !== Pe ? Pe : null, this.showRoot(), this.drawLow()
        }, this.parts = {
          arcs: Pe,
          edgeGlow: fe,
          lowHealthShade: Ee
        }, this.enabled = Ne, this.token = Be.i.subscribe("damagedByOtherPlayer", (ee => {
          let {
            direction: Me,
            wf: Pe
          } = ee;
          this.onHurt(Me, Pe)
        })), this.syncHealth(), this.showCustomDamage()
      }
      qD(ee) {
        ee !== this.enabled && (this.enabled = ee, this.showCustomDamage(), ee || this.clearHits(), this.showRoot())
      }
      frame(ee) {
        this.syncHealth(), this.cameraHeading = ee;
        for (const Me of this.arcs) this.drawArcAngle(Me)
      }
      dispose() {
        Be.i.unsubscribe(this.token), this.clearHits(), document.body.classList.remove(fe)
      }
      showCustomDamage() {
        document.body.classList.toggle(fe, this.enabled && this.parts.arcs)
      }
      showRoot() {
        this.root && (this.root.style.display = this.enabled ? "" : "none")
      }
      syncHealth() {
        const ee = this.api.getClientOption(this.localPlayerId, "_health"),
          Me = this.api.getClientOption(this.localPlayerId, "_shield"),
          Pe = this.api.getClientOption(this.localPlayerId, "_totalMaxHealth");
        if (Object.is(ee, this.readHealth) && Object.is(Me, this.readShield) && Object.is(Pe, this.readMaxHealth)) return;
        if (this.readHealth = ee, this.readShield = Me, this.readMaxHealth = Pe, null === ee || void 0 === ee || !Pe) return this.lastHealthPool = null, this.maxHealth = null, this.Xf = 1, this.dead = !1, void this.drawLow();
        const Be = ee + (null !== Me && void 0 !== Me ? Me : 0);
        if (null !== this.lastHealthPool && Be < this.lastHealthPool) {
          const ee = performance.now(),
            Me = (this.lastHealthPool - Be) / Pe;
          this.lastDrop = ee - this.lastDrop.at < 300 ? {
            frac: this.lastDrop.frac + Me,
            at: this.lastDrop.at
          } : {
            frac: Me,
            at: ee
          }
        }
        this.dead = ee <= 0, this.dead && this.clearHits(), this.lastHealthPool = Be, this.maxHealth = Pe, this.Xf = ee > 0 ? ee / Pe : 1, this.drawLow()
      }
      onHurt(ee, Me) {
        if (this.syncHealth(), this.dead || !this.enabled) return;
        const Pe = Math.min(1, this.takeDamageFrac(Me) / .3);
        null !== ee && this.parts.arcs && this.showArc(ee, Pe), this.parts.edgeGlow && this.flashEdge(null === ee ? null : ee - this.cameraHeading, .4 + .6 * Pe)
      }
      takeDamageFrac(ee) {
        if (void 0 !== ee && this.maxHealth) return ee / this.maxHealth;
        if (performance.now() - this.lastDrop.at >= 300) return .12;
        const {
          frac: Me
        } = this.lastDrop;
        return this.lastDrop = {
          frac: 0,
          at: -1 / 0
        }, Me
      }
      drawLow() {
        if (!this.lowLayer || !this.parts.lowHealthShade) return;
        const ee = ge((Ee - this.Xf) / .25),
          Me = ge((Ne - this.Xf) / .15000000000000002),
          Pe = this.Xf < Ee;
        this.lowLayer.classList.toggle("Active", Pe), this.lowLayer.classList.toggle("Critical", this.Xf < Ne), this.lowLayer.style.opacity = String(Pe ? .55 + .3 * ee + .15 * Me : 0)
      }
      showArc(ee, Me) {
        var Pe, Be;
        if (!this.arcLayer) return;
        let fe = this.arcs.find((Me => Fe(Me.direction, ee) < .6));
        if (!fe) {
          const Me = document.createElement("div");
          Me.className = "DamageFeedbackArc", Me.appendChild(document.createElement("div")).className = "DamageFeedbackArcBand", this.arcLayer.appendChild(Me), fe = {
            element: Me,
            direction: ee,
            drawnAngle: null,
            fade: null,
            pop: null
          }, this.arcs.push(fe)
        }
        fe.direction = ee, this.drawArcAngle(fe);
        const Ee = fe.fade ? Number(getComputedStyle(fe.element).opacity) : 0;
        null === (Pe = fe.fade) || void 0 === Pe || Pe.cancel(), null === (Be = fe.pop) || void 0 === Be || Be.cancel(), fe.element.style.opacity = "1";
        const Ne = fe.element.animate([{
          opacity: Ee
        }, {
          opacity: 1
        }], 144);
        fe.fade = Ne, fe.pop = fe.element.animate([{
          scale: 1.1 + (1.16 - 1.1) * Me
        }, {
          scale: 1
        }], {
          duration: 160,
          easing: "cubic-bezier(0.2, 0.7, 0.3, 1)"
        });
        const Qe = fe;
        Ne.onfinish = () => {
          if (Qe.fade !== Ne) return;
          const ee = Qe.element.animate([{
            opacity: 1
          }, {
            opacity: 0
          }], {
            delay: 936,
            duration: 864,
            easing: "cubic-bezier(0.4, 0, 0.7, 1)",
            fill: "forwards"
          });
          ee.startTime = Ne.startTime, Qe.fade = ee, ee.onfinish = () => {
            Qe.fade === ee && (Qe.element.remove(), Ue(this.arcs, Qe))
          }
        }
      }
      drawArcAngle(ee) {
        const Me = ee.direction - this.cameraHeading;
        (null === ee.drawnAngle || Math.abs(Me - ee.drawnAngle) > .005) && (ee.drawnAngle = Me, ee.element.style.rotate = `${Me}rad`)
      }
      flashEdge(ee, Me) {
        var Pe, Be, fe;
        if (!this.root) return;
        let Ee = this.flashes.find((Me => null === Me.angle || null === ee ? Me.angle === ee : Fe(Me.angle, ee) < .5));
        if (!Ee) {
          const Me = document.createElement("div");
          Me.className = "DamageFeedbackFlash";
          const Pe = Me.appendChild(document.createElement("div"));
          Pe.className = "DamageFeedbackFlashGlow", this.root.insertBefore(Me, this.arcLayer), Ee = {
            element: Me,
            glow: Pe,
            angle: ee,
            level: 0,
            animation: null
          }, this.flashes.push(Ee)
        }
        const Ne = null === (Pe = Ee.animation) || void 0 === Pe || null === (Be = Pe.effect) || void 0 === Be ? void 0 : Be.getComputedTiming().progress,
          Qe = null === Ne || void 0 === Ne ? 0 : Ee.level * (1 - Ne);
        Ee.level = Math.min(1, Math.max(Me, Qe + .6 * Me)), Ee.angle = ee;
        const {
          x: ge,
          y: Ke,
          rx: ke,
          ry: ie
        } = function(ee, Me) {
          const Pe = window.innerWidth,
            Be = window.innerHeight;
          if (null === ee) return {
            x: Pe / 2,
            y: Be / 2,
            rx: 0,
            ry: 0
          };
          const fe = Math.sin(ee),
            Ee = -Math.cos(ee),
            Ne = Pe / 2 / Math.max(1e-6, Math.abs(fe)),
            Qe = Be / 2 / Math.max(1e-6, Math.abs(Ee)),
            Fe = Math.min(Ne, Qe),
            ge = Math.round(Pe / 2 + fe * Fe),
            Ue = Math.round(Be / 2 + Ee * Fe),
            Ke = Be / 100 * (.85 + .25 * Me),
            ke = Ne <= Qe,
            ie = Math.round((ke ? 30 : 74) * Ke),
            de = Math.round((ke ? 58 : 26) * Ke);
          return {
            x: ge,
            y: Ue,
            rx: ie,
            ry: de
          }
        }(ee, Ee.level), {
          style: de
        } = Ee.glow;
        Ee.glow.classList.toggle("Everywhere", null === ee), de.setProperty("--glowX", `${ge}px`), de.setProperty("--glowY", `${Ke}px`), de.setProperty("--glowRx", `${ke}px`), de.setProperty("--glowRy", `${ie}px`), Ee.element.style.transformOrigin = `${ge}px ${Ke}px`, null === (fe = Ee.animation) || void 0 === fe || fe.cancel();
        const me = Ee.element.animate([{
          opacity: 0,
          scale: .82,
          easing: "cubic-bezier(0.2, 0.8, 0.3, 1)"
        }, {
          opacity: Ee.level,
          scale: 1,
          offset: .12,
          easing: "linear"
        }, {
          opacity: .8 * Ee.level,
          offset: .38,
          easing: "cubic-bezier(0.4, 0, 0.7, 1)"
        }, {
          opacity: 0,
          scale: .92
        }], {
          duration: 520 + 180 * Ee.level
        });
        Ee.animation = me;
        const Oe = Ee;
        me.onfinish = () => {
          Oe.animation === me && (Oe.element.remove(), Ue(this.flashes, Oe))
        }
      }
      clearHits() {
        for (const Be of this.arcs) {
          var ee, Me;
          null === (ee = Be.fade) || void 0 === ee || ee.cancel(), Be.fade = null, null === (Me = Be.pop) || void 0 === Me || Me.cancel(), Be.element.remove()
        }
        this.arcs.length = 0;
        for (const Be of this.flashes) {
          var Pe;
          null === (Pe = Be.animation) || void 0 === Pe || Pe.cancel(), Be.element.remove()
        }
        this.flashes.length = 0
      }
    }

    function Fe(ee, Me) {
      return Math.abs(Math.atan2(Math.sin(ee - Me), Math.cos(ee - Me)))
    }

    function ge(ee) {
      return Math.max(0, Math.min(1, ee))
    }

    function Ue(ee, Me) {
      const Pe = ee.indexOf(Me); - 1 !== Pe && ee.splice(Pe, 1)
    }
  },
  41892: (ee, Me, Pe) => {
    Pe.d(Me, {
      c: () => Qe
    });
    var Be = Pe(39134),
      fe = Pe(2306),
      Ee = Pe(41879),
      Ne = Pe(1456);

    function Qe(ee) {
      let {
        status: Me,
        cards: Pe
      } = ee;
      const Qe = (0, fe.h)("localPlayerAlive");
      return (0, Ee.o)() ? null : (0, Ne.jsxs)(Ne.Fragment, {
        children: [Me, Qe && Pe && (0, Ne.jsx)(Be.i, {
          children: Pe
        })]
      })
    }
  },
  41895: (ee, Me, Pe) => {
    Pe.d(Me, {
      e: () => me,
      i: () => Re,
      l: () => ie,
      m: () => Oe
    });
    var Be = Pe(59),
      fe = Pe(1251),
      Ee = Pe.n(fe),
      Ne = Pe(1585),
      Qe = Pe(36302),
      Fe = Pe(39165),
      ge = Pe(24),
      Ue = Pe(1355),
      Ke = Pe(1456);
    const ke = 10;

    function ie(ee) {
      let {
        waiting: Me,
        startsAt: Pe,
        children: fe
      } = ee;
      const [Ee, Ne] = (0, Be.useState)(null), [Fe, ge] = (0, Be.useState)(null), Ue = (0, Qe.p)(Ee, Fe);
      return (0, Ke.jsx)("div", {
        ref: ge,
        className: "LobbyStatusContainer",
        style: null === Ue ? void 0 : {
          top: Ue
        },
        children: (0, Ke.jsxs)("div", {
          ref: Ne,
          className: "LobbyStatus",
          children: [(0, Ke.jsx)(de, {
            waiting: Me,
            startsAt: Pe
          }), void 0 !== fe && (0, Ke.jsx)("div", {
            className: "LobbyStatusRow",
            children: fe
          })]
        })
      })
    }

    function de(ee) {
      let {
        waiting: Me,
        startsAt: Pe
      } = ee;
      const {
        t: Be
      } = (0, Ue.A)(), fe = (0, Fe.g)(Me ? 0 : Pe);
      return (0, Ke.jsxs)("div", {
        className: "LobbyCountdown",
        children: [Me && (0, Ke.jsx)("span", {
          className: "LobbyCountdownLabel",
          children: Be("clientGameLobby:waiting")
        }), !Me && (0, Ke.jsxs)(Ke.Fragment, {
          children: [(0, Ke.jsx)("span", {
            className: "LobbyCountdownLabel",
            children: Be("clientGameLobby:startingIn")
          }), (0, Ke.jsx)("span", {
            className: Ee()("LobbyCountdownTime", {
              Soon: fe < ke
            }),
            children: (0, Fe.c)(fe)
          })]
        })]
      })
    }

    function me(ee) {
      let {
        count: Me,
        cap: Pe,
        mine: Be,
        style: fe,
        label: Ne,
        className: Qe,
        title: Fe
      } = ee;
      const {
        t: ge
      } = (0, Ue.A)();
      return (0, Ke.jsxs)("span", {
        className: Ee()("LobbyPad", Qe, {
          Mine: Be,
          Full: Me >= Pe
        }),
        style: fe,
        title: Fe,
        children: [Ne, (0, Ke.jsx)("span", {
          className: "LobbyPadCount",
          children: ge("clientGameLobby:teamCount", {
            count: Me,
            cap: Pe
          })
        })]
      })
    }

    function Oe(ee) {
      let {
        onPad: Me
      } = ee;
      const {
        t: Pe
      } = (0, Ue.A)(), {
        isTouchScreen: Be
      } = (0, ge.o)(["isTouchScreen"]);
      return (0, Ke.jsx)("span", {
        className: "LobbyTeamHint",
        children: Pe(Be ? "clientGameLobby:teamHintTouch" : Me ? "clientGameLobby:teamHintSwitch" : "clientGameLobby:teamHintPick")
      })
    }

    function Re(ee) {
      let {
        count: Me,
        max: Pe
      } = ee;
      const {
        t: Be
      } = (0, Ue.A)();
      return (0, Ke.jsxs)("span", {
        className: "LobbyPlayers",
        children: [(0, Ke.jsx)(Ne.c, {
          name: "user-group"
        }), Be("clientGameLobby:players", {
          count: Me,
          max: Pe
        })]
      })
    }
  },
  41857: (ee, Me, Pe) => {
    Pe.d(Me, {
      b: () => Ne,
      d: () => Fe
    });
    var Be = Pe(41863),
      fe = Pe(26),
      Ee = Pe(41147);
    const Ne = "clientGame:mapVote";
    class Qe {
      constructor(ee, Me) {
        let Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new Ee.d;
        this.cU = ee, this.sendCommand = Me, this.pacer = Pe, this.view = {
          hidden: !1,
          pending: null
        }, this.unsent = !1, this.cardsKey = "", this.pendingTimer = null, this.unsubscribePacer = void 0, this.vote = ee => {
          this.unsent = !0, this.set({
            ...this.view,
            pending: ee
          }), this.flush()
        }, this.setHidden = ee => {
          this.set({
            ...this.view,
            hidden: ee
          })
        }, this.flush = () => {
          const ee = this.view.pending;
          this.unsent && null !== ee && this.pacer.tryStart() && (this.unsent = !1, this.sendCommand(`${Be.e} ${ee}`), this.clearPendingTimer(), this.pendingTimer = setTimeout((() => {
            this.pendingTimer = null, this.unsent || this.view.pending !== ee || this.set({
              ...this.view,
              pending: null
            })
          }), 5e3))
        }, this.unsubscribePacer = Pe.subscribe(this.flush)
      }
      getView() {
        return this.view
      }
      onCards(ee) {
        const Me = ee.map((ee => ee[0])).join("\n");
        if (Me !== this.cardsKey) return this.cardsKey = Me, this.unsent = !1, void this.set({
          hidden: !1,
          pending: null
        });
        const Pe = this.view.pending;
        if (null === Pe) return;
        const Be = ee.find((ee => ee[0] === Pe));
        (!Be || Be[6] && !this.unsent) && (this.unsent = !1, this.set({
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
      set(ee) {
        this.view = ee, this.cU(ee)
      }
    }

    function Fe(ee) {
      return new Qe((ee => {
        fe.i.cU(Ne, ee, !0)
      }), (Me => {
        ee.sendCommand(Me)
      }))
    }
  },
  41904: (ee, Me, Pe) => {
    Pe.d(Me, {
      b: () => ae
    });
    var Be = Pe(59),
      fe = Pe(1251),
      Ee = Pe.n(fe),
      Ne = Pe(3276),
      Qe = Pe(41863),
      Fe = Pe(3168),
      ge = Pe(1585),
      Ue = Pe(3191),
      Ke = Pe(2381),
      ke = Pe(3186),
      ie = Pe(1702),
      de = Pe(6053),
      me = Pe(3448),
      Oe = Pe(2317),
      Re = Pe(5533),
      ue = Pe(3817),
      Ze = Pe(1697),
      Se = Pe(24),
      re = Pe(2306),
      Ie = Pe(1355),
      De = Pe(1727),
      be = Pe(41857),
      ve = Pe(1456);
    const ne = "MapVoteStripOpen",
      Ae = 8;

    function ae(ee) {
      var Me, Pe, fe, de, me;
      let {
        maps: re,
        myVoteWeight: Ae,
        votes: ae,
        imageDir: we,
        mutationLabel: Je,
        className: Xe
      } = ee;
      const {
        t: le
      } = (0, Ie.A)(), Ge = (0, Fe.usePurchasesAllowed)(), Ve = Ae > 1, ye = !Ve && Ge && (0, Ue.b)(Date.now()), Le = (0, Ze.i)(be.b, ae.getView()), {
        isTouchScreen: Ce,
        openInGameMenuName: We,
        openEverythingMenuName: Ye
      } = (0, Se.o)(["isTouchScreen", "openInGameMenuName", "openEverythingMenuName"]), Te = null !== We || null !== Ye, xe = (0, ue.e)();
      (0, Re.b)(!0, !Ce && !Le.hidden && !Te && !xe, "mapVoteStrip", !0), (0, Be.useEffect)((() => {
        if (!Le.hidden && !Ce) return document.body.classList.add(ne), () => {
          document.body.classList.remove(ne)
        }
      }), [Le.hidden, Ce]);
      const He = null !== (Me = null !== (Pe = Le.pending) && void 0 !== Pe ? Pe : null === (fe = re.find((ee => ee[6]))) || void 0 === fe ? void 0 : fe[0]) && void 0 !== Me ? Me : null,
        qe = null !== (de = null === (me = re.find((ee => ee[0] === He))) || void 0 === me ? void 0 : me[1]) && void 0 !== de ? de : null;
      return Le.hidden ? (0, ve.jsxs)("button", {
        type: "button",
        className: "MapVoteChip",
        "data-over-keys": "",
        ...(0, De.d)((() => {
          ae.setHidden(!1)
        }), "pointerup"),
        children: [(0, ve.jsx)("span", {
          className: "MapVoteChipLabel",
          children: le("clientGameLobby:mapVote")
        }), (0, ve.jsx)("span", {
          className: "MapVoteChipVote",
          children: null !== qe && void 0 !== qe ? qe : le("clientGameLobby:notVoted")
        }), !Ce && (0, ve.jsxs)("span", {
          className: "MapVoteChipShop",
          children: [le("clientGameLobby:voteInShop"), (0, ve.jsx)(Oe.e, {
            noaAction: "OpenShop",
            padHidesKey: !0
          })]
        }), (0, ve.jsx)(ge.c, {
          name: "angle-up"
        })]
      }) : (0, ve.jsxs)("div", {
        className: Ee()("MapVoteStrip", Xe, {
          Touch: Ce
        }),
        "data-over-keys": "",
        children: [(0, ve.jsxs)("div", {
          className: "MapVoteHeader",
          children: [(0, ve.jsx)("span", {
            className: "MapVoteTitle",
            children: le(Ce && ye ? "clientGameLobby:mapVote" : "clientGameLobby:voteTitle")
          }), (0, ve.jsx)("span", {
            className: "MapVoteHint",
            children: le("clientGameLobby:voteHint")
          }), ye && (0, ve.jsxs)(ie.y, {
            className: "MapVoteHyper",
            touchPressOn: "pointerup",
            onClick: () => {
              (0, ke.q)("mapVotes", "hyperLimit")
            },
            children: [(0, ve.jsx)(Ke.c, {}), le(Ce ? "clientGameLobby:hyperUpsellShort" : "clientGameLobby:hyperUpsell", {
              weight: Ne.c
            })]
          }), (0, ve.jsxs)("button", {
            type: "button",
            className: "MapVoteHide",
            ...(0, De.d)((() => {
              ae.setHidden(!0)
            }), "pointerup"),
            children: [le("clientGameLobby:hide"), (0, ve.jsx)(ge.c, {
              name: "angle-down"
            })]
          })]
        }), (0, ve.jsx)("div", {
          className: "MapVoteCards",
          style: {
            "--map-cards": re.length
          },
          children: re.map(((ee, Me) => (0, ve.jsx)(oe, {
            map: ee,
            chance: (0, Qe.g)(re, Me),
            mine: He === ee[0],
            doubleVote: Ve,
            onVote: ae.vote,
            showHeads: !Ce,
            imageDir: we,
            mutationLabel: Je(ee[3])
          }, ee[0])))
        })]
      })
    }

    function oe(ee) {
      let {
        map: Me,
        chance: Pe,
        mine: fe,
        doubleVote: Qe,
        onVote: Fe,
        showHeads: Ue,
        imageDir: ke,
        mutationLabel: ie
      } = ee;
      const {
        t: me
      } = (0, Ie.A)(), [Oe, Re, ue, , Ze, , , Se, re] = Me, [be, ne] = (0, Be.useState)(!1);
      return (0, ve.jsxs)("button", {
        type: "button",
        className: Ee()("MapVoteCard", {
          Mine: fe
        }),
        "aria-pressed": fe,
        ...(0, De.d)((() => {
          fe || Fe(Oe)
        }), "pointerup"),
        children: [(0, ve.jsxs)("div", {
          className: "MapVoteCardImage",
          children: [null !== re && (0, ve.jsx)(de.b, {
            game: {
              schematicId: re
            }
          }), null === re && !be && (0, ve.jsx)("img", {
            alt: "",
            src: `/textures/games/${ke}/${ue}`,
            onError: () => {
              ne(!0)
            }
          }), Ze && (0, ve.jsx)("span", {
            className: "MapVoteCardNew",
            children: me("clientGameLobby:new")
          }), null !== ie && (0, ve.jsx)("span", {
            className: "MapVoteCardMutation",
            children: ie
          }), fe && (0, ve.jsx)("span", {
            className: "MapVoteCardCheck",
            children: (0, ve.jsx)(ge.c, {
              name: "check"
            })
          })]
        }), (0, ve.jsxs)("div", {
          className: "MapVoteCardInfo",
          children: [(0, ve.jsx)("span", {
            className: "MapVoteCardName",
            children: Re
          }), fe && Qe && (0, ve.jsxs)("span", {
            className: "MapVoteCardHyper",
            title: me("clientGameLobby:hyperVote", {
              weight: Ne.c
            }),
            children: [(0, ve.jsx)(Ke.c, {}), me("clientGameLobby:hyperVoteMark", {
              weight: Ne.c
            })]
          }), (0, ve.jsxs)("span", {
            className: "MapVoteCardVotes",
            children: [Se.length, (0, ve.jsx)(ge.c, {
              name: "user"
            })]
          })]
        }), (0, ve.jsx)("div", {
          className: "MapVoteCardBar",
          children: (0, ve.jsx)("i", {
            style: {
              width: `${Pe}%`
            }
          })
        }), (0, ve.jsxs)("div", {
          className: "MapVoteCardFooter",
          children: [Ue && (0, ve.jsx)(we, {
            voters: Se
          }), (0, ve.jsx)("span", {
            className: "MapVoteCardChance",
            children: me("clientGameLobby:chance", {
              percent: Pe
            })
          })]
        })]
      })
    }

    function we(ee) {
      let {
        voters: Me
      } = ee;
      const Pe = (0, re.h)("players");
      return (0, ve.jsx)("span", {
        className: "MapVoteCardHeads",
        children: Me.slice(0, Ae).map((ee => {
          var Me;
          const Be = null === (Me = Pe.byId[ee]) || void 0 === Me ? void 0 : Me.cosmetics;
          return Be && (0, ve.jsx)(me.c, {
            cosmetics: Be
          }, ee)
        }))
      })
    }
  },
  41871: (ee, Me, Pe) => {
    Pe.d(Me, {
      j: () => ke,
      e: () => de,
      g: () => ie
    });
    var Be = Pe(1251),
      fe = Pe.n(Be),
      Ee = Pe(1585),
      Ne = Pe(1702),
      Qe = Pe(5522),
      Fe = Pe(6061),
      ge = Pe(3547),
      Ue = Pe(41879),
      Ke = Pe(1456);

    function ke(ee) {
      let {
        titleId: Me,
        title: Pe,
        meta: Be,
        className: Fe,
        children: Ue,
        footer: ke
      } = ee;
      return (0, Ke.jsx)(Qe.c, {
        close: ge.r,
        togglePointerLock: !1,
        className: "MatchBoardOverlay",
        children: (0, Ke.jsxs)("section", {
          className: fe()("MatchBoard", Fe),
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": Me,
          children: [(0, Ke.jsxs)("header", {
            className: "MatchBoardHeader",
            children: [(0, Ke.jsxs)("h2", {
              id: Me,
              className: "SmallTextBold",
              children: [(0, Ke.jsx)(Ee.c, {
                name: "list"
              }), Pe]
            }), (0, Ke.jsx)("div", {
              className: "MatchBoardMeta SmallTextBold",
              children: Be
            }), (0, Ke.jsx)(Ne.n, {
              className: "MatchBoardClose",
              onClick: ge.r
            })]
          }), (0, Ke.jsx)("div", {
            className: "MatchBoardColumns",
            children: Ue
          }), ke && (0, Ke.jsx)("footer", {
            className: "MatchBoardFooter SmallTextBold",
            children: ke
          })]
        })
      })
    }

    function ie(ee) {
      let {
        columns: Me,
        teamStyle: Pe,
        rows: Be,
        getRowKey: Ee,
        renderRow: Ne,
        className: Qe
      } = ee;
      return (0, Ke.jsx)("div", {
        className: fe()("MatchBoardColumn", Qe),
        style: Pe,
        children: (0, Ke.jsx)(Fe.c, {
          className: fe()("MatchBoardTable", {
            Team: void 0 !== Pe
          }),
          columns: Me,
          rows: Be,
          getRowKey: Ee,
          renderRow: Ne
        })
      })
    }

    function de(ee) {
      let {
        playerId: Me,
        name: Pe,
        mine: Be,
        dead: Ee,
        values: Ne,
        lead: Qe,
        note: Fe,
        style: ge
      } = ee;
      return (0, Ke.jsxs)("tr", {
        className: fe()({
          Mine: Be,
          Dead: Ee
        }),
        style: ge,
        children: [(0, Ke.jsx)("td", {
          children: (0, Ke.jsxs)("span", {
            className: "MatchBoardName",
            children: [Qe, (0, Ke.jsx)(Ue.e, {
              playerId: Me
            }), (0, Ke.jsx)("span", {
              className: "MatchBoardNameText",
              children: Pe
            }), Fe && (0, Ke.jsx)("small", {
              className: "MatchBoardNote",
              children: Fe
            })]
          })
        }), Ne.map(((ee, Me) => (0, Ke.jsx)("td", {
          children: ee
        }, Me)))]
      })
    }
  },
  41936: (ee, Me, Pe) => {
    Pe.d(Me, {
      c: () => ge
    });
    var Be = Pe(1251),
      fe = Pe.n(Be),
      Ee = Pe(1585),
      Ne = Pe(1456);
    const Qe = 19,
      Fe = 2 * Math.PI * Qe;

    function ge(ee) {
      let {
        secondsLeft: Me,
        totalSeconds: Pe,
        done: Be,
        className: ge
      } = ee;
      const Ue = Pe > 0 ? Math.min(1, Me / Pe) : 0;
      return (0, Ne.jsxs)("div", {
        className: fe()("MatchCountdownRing", ge),
        children: [(0, Ne.jsxs)("svg", {
          viewBox: "0 0 44 44",
          children: [(0, Ne.jsx)("circle", {
            className: "MatchCountdownRingTrack",
            cx: "22",
            cy: "22",
            r: Qe
          }), (0, Ne.jsx)("circle", {
            className: "MatchCountdownRingFill",
            cx: "22",
            cy: "22",
            r: Qe,
            strokeDasharray: Fe,
            strokeDashoffset: Fe * (1 - (Be ? 0 : Ue))
          })]
        }), (0, Ne.jsxs)("b", {
          className: "FullyFancyText",
          children: [Be && (0, Ne.jsx)(Ee.c, {
            name: "check"
          }), !Be && Me]
        })]
      })
    }
  },
  41933: (ee, Me, Pe) => {
    Pe.d(Me, {
      c: () => Qe
    });
    var Be = Pe(1585),
      fe = Pe(41936),
      Ee = Pe(41879),
      Ne = Pe(1456);

    function Qe(ee) {
      let {
        killerId: Me,
        eyebrow: Pe,
        title: Qe,
        detail: Fe,
        state: ge
      } = ee;
      return (0, Ne.jsxs)("div", {
        className: "MatchDeathKiller",
        children: [null !== Me && (0, Ne.jsx)("div", {
          className: "MatchDeathHead",
          children: (0, Ne.jsx)(Ee.e, {
            playerId: Me
          })
        }), null === Me && (0, Ne.jsx)("div", {
          className: "MatchDeathHead MatchDeathSkull",
          children: (0, Ne.jsx)(Be.c, {
            name: "skull"
          })
        }), (0, Ne.jsxs)("div", {
          className: "MatchDeathWho",
          children: [Pe && (0, Ne.jsx)("div", {
            className: "MatchDeathEyebrow SmallTextBold",
            children: Pe
          }), (0, Ne.jsx)("div", {
            className: "MatchDeathName FullyFancyText",
            children: Qe
          }), Fe && (0, Ne.jsx)("div", {
            className: "MatchDeathDetail SmallTextBold",
            children: Fe
          })]
        }), (0, Ne.jsx)(fe.c, {
          secondsLeft: ge.secondsLeft,
          totalSeconds: ge.totalSeconds,
          done: ge.alive || ge.secondsLeft <= 0
        })]
      })
    }
  },
  41879: (ee, Me, Pe) => {
    Pe.d(Me, {
      e: () => Ke,
      f: () => me,
      j: () => de,
      n: () => ke,
      o: () => ie,
      s: () => Ue
    });
    var Be = Pe(59),
      fe = Pe(1251),
      Ee = Pe.n(fe),
      Ne = Pe(2306),
      Qe = Pe(3448),
      Fe = Pe(1426),
      ge = Pe(1456);

    function Ue() {
      const ee = (0, Ne.h)("hiddenPlayerNames");
      return (0, Be.useCallback)((Me => "" === Me ? "" : (0, Fe.g)(Me, ee)), [ee])
    }

    function Ke(ee) {
      var Me;
      let {
        playerId: Pe
      } = ee;
      const Be = null === (Me = (0, Ne.h)("players").byId[Pe]) || void 0 === Me ? void 0 : Me.cosmetics;
      return (0, ge.jsx)(Qe.c, {
        cosmetics: null !== Be && void 0 !== Be ? Be : {}
      })
    }

    function ke() {
      return (0, Ne.e)("players", (ee => ee.localId))
    }

    function ie() {
      return (0, Ne.e)("connectedGame", (ee => ee.replay))
    }

    function de(ee) {
      let {
        icon: Me,
        value: Pe,
        label: Be,
        gold: fe = !1
      } = ee;
      return (0, ge.jsxs)("div", {
        className: "MatchStat",
        children: [(0, ge.jsxs)("b", {
          className: Ee()("FullyFancyText", {
            Gold: fe
          }),
          children: [Me, Pe]
        }), (0, ge.jsx)("span", {
          className: "SmallTextBold",
          children: Be
        })]
      })
    }

    function me(ee) {
      let {
        children: Me
      } = ee;
      return (0, ge.jsx)("div", {
        className: "MatchResultsTitle FullyFancyText",
        children: Me
      })
    }
  },
  41930: (ee, Me, Pe) => {
    Pe.d(Me, {
      d: () => Ee
    });
    var Be = Pe(59),
      fe = Pe(3547);

    function Ee(ee) {
      (0, Be.useEffect)((() => {
        if (!ee) return;
        const Me = (0, fe.L)(fe.I);
        return () => {
          Me(), (0, fe.n)()
        }
      }), [ee])
    }
  },
  41941: (ee, Me, Pe) => {
    Pe.d(Me, {
      b: () => Ee
    });
    var Be = Pe(59);
    const fe = 3e3;

    function Ee(ee, Me) {
      var Pe;
      const Ee = (0, Be.useRef)(performance.now()),
        Ne = (0, Be.useRef)(Me);
      !Me && Ne.current && (Ee.current = performance.now()), Ne.current = Me;
      const Qe = (0, Be.useRef)(null);
      return ee && ee.at >= Ee.current - fe && (Qe.current = {
        diedAt: Ee.current,
        wire: ee.wire
      }), (null === (Pe = Qe.current) || void 0 === Pe ? void 0 : Pe.diedAt) === Ee.current ? Qe.current.wire : null
    }
  },
  41906: (ee, Me, Pe) => {
    Pe.d(Me, {
      c: () => Fe
    });
    var Be = Pe(59),
      fe = Pe(36302),
      Ee = Pe(2034);
    const Ne = "--clientGameKillfeedOffset",
      Qe = .3;

    function Fe(ee, Me) {
      (0, Be.useLayoutEffect)((() => {
        if (!ee || null === Me) return;
        let Pe = null;
        const Be = ee => {
            Pe = ee, null === ee ? document.body.style.removeProperty(Ne) : document.body.style.setProperty(Ne, `${ee}px`)
          },
          Fe = () => {
            var Me;
            const Ne = document.querySelector(".InGameUi .Killfeed");
            if (!Ne) return void Be(null);
            const Fe = Qe * (0, Ee.getRemInPx)(),
              ge = Ne.getBoundingClientRect().top - (null !== (Me = Pe) && void 0 !== Me ? Me : Fe);
            Be(Math.max(Math.ceil(Fe), Math.ceil(ee.getBoundingClientRect().bottom + fe.e - ge)))
          },
          ge = new ResizeObserver(Fe);
        ge.observe(ee);
        const Ue = document.querySelector(`.InGameUi .${fe.k}`);
        return Ue && ge.observe(Ue), Fe(), window.addEventListener("resize", Fe), () => {
          ge.disconnect(), window.removeEventListener("resize", Fe), Be(null)
        }
      }), [ee, Me])
    }
  },
  41922: (ee, Me, Pe) => {
    Pe.d(Me, {
      e: () => fe
    });
    var Be = Pe(59);

    function fe(ee) {
      const [, Me] = (0, Be.useReducer)((ee => ee + 1), 0);
      (0, Be.useEffect)((() => {
        const Pe = ee - performance.now();
        if (0 === ee || Pe <= 0) return;
        const Be = window.setTimeout(Me, Pe);
        return () => {
          window.clearTimeout(Be)
        }
      }), [ee])
    }
  },
  41863: (ee, Me, Pe) => {
    Pe.d(Me, {
      e: () => Be,
      g: () => fe
    });
    const Be = "mapvote";

    function fe(ee, Me) {
      const Pe = ee.reduce(((ee, Me) => ee + Me[5]), 0);
      return 0 === Pe ? 0 === ee.length ? 0 : Math.round(100 / ee.length) : Math.round(ee[Me][5] / Pe * 100)
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);