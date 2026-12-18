export const id = 32;
export const ids = [32];
export const modules = {
  7976: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      d: () => Re
    });
    var Me = Ne(1373),
      qe = Ne.n(Me),
      ye = Ne(1874),
      Ye = Ne(1982),
      te = Ne(5186),
      le = Ne(846),
      se = Ne(5119),
      Qe = Ne(6578),
      xe = Ne(1411);

    function Re(ee) {
      let {
        game: Pe
      } = ee;
      const Ne = (0, le.is99NightsCrazyGamesBundle)() ? "large" : "small",
        Me = (0, se.g)(Pe, Ne),
        Re = (0, te.f)(Me),
        Le = void 0 !== Re.blurhash;
      return (0, xe.jsxs)("div", {
        className: "SchematicImageContainer",
        children: [Re.isLoading && !Le && (0, xe.jsx)(Ye.b, {
          loaderType: "Secondary"
        }), !Re.failed && (null !== Re.src || Le) && (0, xe.jsx)("div", {
          className: qe()("SchematicImage", Qe.e, {
            SchematicImageFadeIn: Re.fadeIn && !Le
          }),
          style: (0, Qe.c)(Re),
          children: (0, xe.jsx)(Qe.b, {
            image: Re
          })
        }), Re.failed && (0, xe.jsx)("div", {
          className: "SchematicImageError",
          children: (0, xe.jsx)(ye.b, {
            name: "face-dizzy"
          })
        })]
      })
    }
  },
  38885: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      d: () => ye
    });
    var Me = Ne(7038),
      qe = Ne(7020);

    function ye(ee) {
      let {
        children: Pe,
        showing: Ne,
        globallyUniqueKey: ye,
        alwaysMountChildren: Ye = !1,
        doGameplayStartStopOnShow: te = !0,
        keepsMovement: le = !1
      } = ee;
      return (0, qe.e)(!0, Ne, ye, le), (0, Me.d)(te, Ne), Ne || Ye ? Pe : null
    }
  },
  66492: (ee, Pe, Ne) => {
    Ne.r(Pe), Ne.d(Pe, {
      default: () => fP
    });
    var Me = Ne(64);
    const qe = "shootingLobby",
      ye = {
        Red: "#ee6f6f",
        Blue: "#5899f1"
      };
    var Ye = Ne(4286),
      te = Ne(66246),
      le = Ne(66241),
      se = Ne(65899),
      Qe = Ne(1373),
      xe = Ne.n(Qe),
      Re = Ne(1874),
      Le = Ne(42015),
      me = Ne(1535),
      he = Ne(65905),
      ue = Ne(65913),
      He = Ne(459);
    const Xe = "shootingOverlays:";

    function de(ee, Pe) {
      var Ne;
      return "tdm" === Pe && Ze(ee) ? ye[ee] : null !== (Ne = (0, He.ob)(ee)) && void 0 !== Ne ? Ne : "#ffffff"
    }

    function Ve(ee, Pe) {
      return {
        "--team": de(ee, Pe)
      }
    }
    const Fe = {
        Red: `${Xe}teamRed`,
        Blue: `${Xe}teamBlue`
      },
      Se = {
        diamonds: `${Xe}mutation_diamonds`,
        explosives: `${Xe}mutation_explosives`,
        gungame: `${Xe}mutation_gungame`
      };

    function Ze(ee) {
      return Object.hasOwn(ye, ee)
    }
    const je = {
      normal: "streak",
      explosives: "streak",
      diamonds: "diamonds",
      gungame: "kills"
    };

    function Ke(ee) {
      return je[ee]
    }
    var ze = Ne(65917),
      We = Ne(1411);
    const ke = ["Red", "Blue"],
      De = {
        streak: `${Xe}scoreIs_streak`,
        diamonds: `${Xe}scoreIs_diamonds`,
        kills: `${Xe}scoreIs_kills`
      };

    function Je(ee) {
      var Pe;
      let {
        store: Ne,
        variation: Me
      } = ee;
      const {
        t: qe
      } = (0, me.D)(), ye = (0, ze.f)(Ne, "leaderboard"), Ye = (0, ze.f)(Ne, "hud"), [, te = "lobby", , le = "normal", , , se = "", , , Qe = null] = null !== (Pe = Ye.wire) && void 0 !== Pe ? Pe : [], He = (0, Le.j)("match" === te ? Ye.endsAt : 0), de = (0, ue.g)(), Ve = "tdm" === Me, Ze = "normal" === le ? null : Se[le], je = "Blue" === se ? [...ke].reverse() : ke, Je = ee => "tdm" !== (null === Qe || void 0 === Qe ? void 0 : Qe[0]) ? 0 : "Red" === ee ? Qe[1] : Qe[2];
      return (0, We.jsxs)(he.h, {
        titleId: "shootingBoardTitle",
        title: qe(Ve ? `${Xe}teamDeathmatch` : `${Xe}freeForAll`),
        className: xe()({
          ShootingBoardFfa: !Ve
        }),
        meta: (0, We.jsxs)(We.Fragment, {
          children: [Ze && (0, We.jsx)("span", {
            children: qe(Ze)
          }), "match" === te && (0, We.jsxs)("span", {
            children: [(0, We.jsx)(Re.b, {
              name: "stopwatch"
            }), " ", (0, Le.d)(He)]
          })]
        }),
        footer: (0, We.jsxs)(We.Fragment, {
          children: [(0, We.jsx)("span", {
            children: qe(De[Ke(le)])
          }), (0, We.jsx)("span", {
            children: qe(`${Xe}kdLegend`)
          })]
        }),
        children: [Ve && je.map((ee => (0, We.jsx)(ve, {
          title: qe(Fe[ee]),
          team: {
            id: ee,
            score: Je(ee),
            mine: ee === se
          },
          rows: ye.filter((Pe => Pe[2] === ee)),
          localId: de
        }, ee))), !Ve && (0, We.jsx)(ve, {
          title: qe(`${Xe}players`),
          team: null,
          rows: ye,
          localId: de
        })]
      })
    }

    function ve(ee) {
      let {
        title: Pe,
        team: Ne,
        rows: Me,
        localId: qe
      } = ee;
      const {
        t: ye
      } = (0, me.D)(), Ye = (0, ue.l)(), te = [{
        key: "name",
        header: (0, We.jsxs)("span", {
          className: "MatchBoardTeam",
          children: [(0, We.jsxs)("span", {
            children: [Pe, (null === Ne || void 0 === Ne ? void 0 : Ne.mine) && (0, We.jsxs)("span", {
              className: "MatchBoardYou",
              children: [" \xb7 ", ye(`${Xe}you`)]
            })]
          }), Ne && (0, We.jsx)("b", {
            children: Ne.score
          })]
        })
      }, {
        key: "kills",
        header: (0, We.jsx)("abbr", {
          title: ye(`${Xe}kills`),
          children: ye(`${Xe}killsShort`)
        })
      }, {
        key: "deaths",
        header: (0, We.jsx)("abbr", {
          title: ye(`${Xe}deaths`),
          children: ye(`${Xe}deathsShort`)
        })
      }, {
        key: "score",
        header: ye(`${Xe}score`)
      }];
      return (0, We.jsx)(he.e, {
        columns: te,
        teamStyle: Ne ? Ve(Ne.id, "tdm") : void 0,
        rows: Me,
        getRowKey: ee => ee[0],
        renderRow: (ee, Pe) => {
          const [Me, ye, te, le, se, Qe, Re] = ee, Le = Pe + 1;
          return (0, We.jsx)(he.c, {
            playerId: Me,
            name: Ye(ye),
            mine: Me === qe,
            dead: !Re,
            style: Ne ? void 0 : Ve(te, "ffa"),
            lead: !Ne && (0, We.jsx)("span", {
              className: xe()("ShootingBoardPlace", `Place${Le}`),
              children: Le
            }),
            values: [le, se, Qe]
          })
        }
      })
    }
    var pe = Ne(65923);

    function Ae(ee) {
      return `shooting:${ee}`
    }
    class ne extends ze.c {
      constructor() {
        super(Ae, {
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
      qR(ee, Pe) {
        switch (ee) {
          case "shootingHud":
            return this.receiveHud(Pe), !0;
          case qe: {
            const ee = Pe;
            return this.set("lobby", {
              wire: ee,
              startsAt: "lobby" === ee[0] ? (0, pe.b)(ee[2], this.get("lobby").startsAt) : 0
            }), !0
          }
          case "shootingRoundEnd": {
            const ee = Pe;
            return this.set("roundEnd", {
              wire: ee,
              lobbyAt: "roundEnd" === ee[0] ? performance.now() + ee[17] : 0
            }), !0
          }
          case "shootingLeaderboard":
            return this.set("leaderboard", Pe), !0;
          case "shootingKillfeed":
            return this.set("killfeed", [...this.get("killfeed").slice(-11), this.entry(Pe)]), !0;
          case "shootingEvent":
            return this.receiveEvent(Pe), !0;
          default:
            return !1
        }
      }
      receiveHud(ee) {
        var Pe;
        const Ne = this.get("hud"),
          Me = (null === (Pe = Ne.wire) || void 0 === Pe ? void 0 : Pe[1]) === ee[1];
        Ne.wire && !Me && (this.set("kill", null), this.set("tier", null), this.set("death", null)), this.set("hud", {
          wire: ee,
          endsAt: (0, pe.b)(ee[4], Me ? Ne.endsAt : 0),
          spawnProtectionEndsAt: 0 === ee[13] ? 0 : (0, pe.b)(ee[13], Ne.spawnProtectionEndsAt)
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
    var Ue = Ne(65928),
      we = Ne(65935),
      Ee = Ne(65956);

    function Te(ee) {
      var Pe;
      let {
        store: Ne,
        votes: Me,
        variation: qe
      } = ee;
      const {
        t: ye
      } = (0, me.D)(), Ye = (0, ze.f)(Ne, "lobby");
      if ("lobby" !== Ye.wire[0]) return null;
      const te = Ye.wire;
      return (0, We.jsx)(Ue.b, {
        status: (0, We.jsx)(oe, {
          wire: te,
          startsAt: Ye.startsAt,
          variation: qe
        }),
        cards: te[9].length > 0 && (0, We.jsx)(Ee.d, {
          maps: te[9],
          myVoteWeight: null !== (Pe = te[10]) && void 0 !== Pe ? Pe : 1,
          mapAdd: te[11],
          votes: Me,
          imageDir: "shooting",
          mutationLabel: ee => "normal" === ee ? null : ye(Se[ee])
        })
      })
    }
    const oe = (0, Me.memo)((function(ee) {
      let {
        wire: Pe,
        startsAt: Ne,
        variation: Me
      } = ee;
      const {
        t: qe
      } = (0, me.D)(), [, ye, , Ye, te, le, se, Qe, xe] = Pe;
      return (0, We.jsxs)(we.k, {
        waiting: "waiting" === ye,
        startsAt: Ne,
        children: ["tdm" === Me && (0, We.jsxs)(We.Fragment, {
          children: [(0, We.jsx)(we.d, {
            label: qe(Fe.Blue),
            count: se,
            cap: Qe,
            mine: "Blue" === xe,
            style: Ve("Blue", "tdm")
          }), (0, We.jsx)(we.m, {
            onPad: "" !== xe
          }), (0, We.jsx)(we.d, {
            label: qe(Fe.Red),
            count: le,
            cap: Qe,
            mine: "Red" === xe,
            style: Ve("Red", "tdm")
          })]
        }), "ffa" === Me && (0, We.jsx)(we.g, {
          count: Ye,
          max: te
        })]
      })
    }));
    var ge = Ne(23),
      Ge = Ne(1966),
      re = Ne(41820),
      Be = Ne(42034),
      Ce = Ne(2814),
      fe = Ne(1623),
      Ie = Ne(65964);
    const ie = (0, Me.memo)((function(ee) {
      let {
        wire: Pe,
        endsAt: Ne,
        leaderboard: qe
      } = ee;
      const {
        t: ye
      } = (0, me.D)(), {
        isTouchScreen: Ye
      } = (0, ge.m)(["isTouchScreen"]), [te, le] = (0, Me.useState)(null), [se, Qe] = (0, Me.useState)(null), {
        top: xe
      } = (0, Be.E)(se, te, Ye);
      (0, Ie.c)(te, xe);
      const [, , Re, Le, , he, ue, He, Xe, de, Ve] = Pe, Fe = he > 0 ? ye("cubeWarfareHud:firstTo", {
        target: he
      }) : ye("cubeWarfareHud:timeLeft");
      return (0, We.jsxs)("div", {
        ref: le,
        className: "CubeWarfareScoreBarContainer",
        style: null === xe ? void 0 : {
          top: xe
        },
        children: [(0, We.jsxs)("div", {
          ref: Qe,
          className: "CubeWarfareScoreBar",
          children: ["tdm" === de[0] && (0, We.jsx)(ae, {
            myTeam: ue,
            redScore: de[1],
            blueScore: de[2],
            leaderboard: qe,
            target: "diamonds" === Le ? he : 0,
            clock: (0, We.jsx)(ce, {
              endsAt: Ne,
              label: Fe
            })
          }), "ffa" === de[0] && (0, We.jsx)(be, {
            myTeam: ue,
            myScore: Xe,
            myRank: de[1],
            playerCount: de[2],
            leader: de[3],
            second: de[4],
            spectating: He,
            target: he,
            clock: (0, We.jsx)(ce, {
              endsAt: Ne,
              label: Fe
            })
          })]
        }), null !== Ve && (0, We.jsxs)(Oe, {
          children: [(0, We.jsx)("span", {
            children: ye("cubeWarfareHud:gungameKills", {
              kills: Ve[0],
              target: he
            })
          }), "" !== Ve[2] && (0, We.jsxs)(We.Fragment, {
            children: [(0, We.jsx)("span", {
              "aria-hidden": !0,
              children: "\xb7"
            }), (0, We.jsx)("span", {
              children: ye("cubeWarfareHud:nextWeapon")
            }), (0, We.jsx)("span", {
              className: "CubeWarfareScoreLineItem",
              children: (0, We.jsx)(Ce.c, {
                itemName: Ve[2],
                amount: 0,
                gunTransform: "none"
              })
            })]
          })]
        }), null === Ve && "diamonds" === Le && (0, We.jsxs)(Oe, {
          children: [(0, We.jsx)("span", {
            className: "CubeWarfareScoreLineItem",
            children: (0, We.jsx)(Ce.c, {
              itemName: "Diamond",
              amount: 0
            })
          }), (0, We.jsx)("span", {
            children: ye("cubeWarfareHud:collectDiamonds")
          })]
        }), null === Ve && "diamonds" !== Le && "tdm" === Re && !He && (0, We.jsxs)(Oe, {
          children: [(0, We.jsx)("span", {
            children: ye("cubeWarfareHud:yourScore")
          }), (0, We.jsx)("b", {
            children: Xe
          })]
        })]
      })
    }));

    function Oe(ee) {
      let {
        children: Pe
      } = ee;
      return (0, We.jsx)(fe.e, {
        level: 3,
        surface: "hud",
        className: "CubeWarfareScoreLine SmallTextBold",
        children: Pe
      })
    }

    function ce(ee) {
      let {
        endsAt: Pe,
        label: Ne
      } = ee;
      const Me = (0, Le.j)(Pe);
      return (0, We.jsxs)(fe.e, {
        level: 3,
        className: "CubeWarfareClock",
        children: [(0, We.jsx)("div", {
          className: xe()("CubeWarfareClockTime", {
            Urgent: Me < 60
          }),
          children: (0, Le.d)(Me)
        }), (0, We.jsx)("div", {
          className: "CubeWarfareClockLabel",
          children: Ne
        })]
      })
    }

    function ae(ee) {
      const {
        t: Pe
      } = (0, me.D)(), Ne = Pe => ee.leaderboard.filter((ee => ee[2] === Pe)), Me = {
        team: "Red",
        name: Pe(Fe.Red),
        score: ee.redScore,
        members: Ne("Red")
      }, qe = {
        team: "Blue",
        name: Pe(Fe.Blue),
        score: ee.blueScore,
        members: Ne("Blue")
      }, [ye, Ye] = "Blue" === ee.myTeam ? [qe, Me] : [Me, qe], te = (Ne, Me) => (0, We.jsxs)(fe.e, {
        level: 3,
        surface: "hud",
        className: xe()("CubeWarfareSide", Me, `Team-${Ne.team}`, {
          Mine: Ne.team === ee.myTeam
        }),
        style: Ve(Ne.team, "tdm"),
        children: [Ne.team === ee.myTeam && (0, We.jsx)("span", {
          className: "CubeWarfareYouTag",
          children: Pe("shootingOverlays:you")
        }), (0, We.jsx)("div", {
          className: "CubeWarfareHeads",
          children: Ne.members.map((ee => {
            let [Pe, , , , , , Ne] = ee;
            return (0, We.jsx)("span", {
              className: xe()("CubeWarfareHead", {
                Dead: !Ne
              }),
              children: (0, We.jsx)(ue.b, {
                playerId: Pe
              })
            }, Pe)
          }))
        }), (0, We.jsxs)("div", {
          className: "CubeWarfareSideText",
          children: [(0, We.jsx)("div", {
            className: "CubeWarfareSideName",
            children: (0, We.jsx)("span", {
              className: "CubeWarfareSideLabel",
              children: Ne.name
            })
          }), (0, We.jsx)("div", {
            className: "CubeWarfareSideScore SmallTextBold",
            children: Ne.score
          })]
        }), (0, We.jsx)(eP, {
          score: Ne.score,
          target: ee.target
        })]
      });
      return (0, We.jsxs)(We.Fragment, {
        children: [te(ye, "Left"), ee.clock, te(Ye, "Right")]
      })
    }

    function be(ee) {
      var Pe;
      const {
        t: Ne
      } = (0, me.D)(), Me = (0, ue.l)(), qe = null !== (Pe = ee.second) && void 0 !== Pe ? Pe : ee.spectating || ee.playerCount > 1 ? ee.leader : null;
      return (0, We.jsxs)(We.Fragment, {
        children: [!ee.spectating && (0, We.jsxs)(fe.e, {
          level: 3,
          surface: "hud",
          className: xe()("CubeWarfareSide", "Left", "Mine", "Ffa"),
          style: {
            "--team": (0, He.ob)(ee.myTeam)
          },
          children: [(0, We.jsx)("span", {
            className: "CubeWarfareYouTag",
            children: Ne("shootingOverlays:you")
          }), (0, We.jsxs)("div", {
            className: "CubeWarfareSideText",
            children: [(0, We.jsx)("div", {
              className: "CubeWarfareSideName",
              children: (0, We.jsx)("span", {
                className: "CubeWarfareSideLabel",
                children: Ne("cubeWarfareHud:rank", {
                  rank: ee.myRank
                })
              })
            }), (0, We.jsx)("div", {
              className: "CubeWarfareSideScore SmallTextBold",
              children: ee.myScore
            })]
          }), (0, We.jsx)(eP, {
            score: ee.myScore,
            target: ee.target
          })]
        }), ee.clock, null !== qe && (0, We.jsxs)(fe.e, {
          level: 3,
          surface: "hud",
          className: xe()("CubeWarfareSide", "Right", "Ffa"),
          children: [(0, We.jsxs)("div", {
            className: "CubeWarfareSideText",
            children: [(0, We.jsxs)("div", {
              className: "CubeWarfareSideName",
              children: [(0, We.jsx)("span", {
                className: "CubeWarfareSideLabel",
                children: null !== ee.second ? Ne("cubeWarfareHud:second") : Ne("cubeWarfareHud:leader")
              }), (0, We.jsx)("span", {
                className: "CubeWarfareSideWho",
                children: Me(qe[1])
              })]
            }), (0, We.jsx)("div", {
              className: "CubeWarfareSideScore SmallTextBold",
              children: qe[2]
            })]
          }), (0, We.jsx)(eP, {
            score: qe[2],
            target: ee.target
          })]
        })]
      })
    }

    function eP(ee) {
      let {
        score: Pe,
        target: Ne
      } = ee;
      return (0, We.jsx)("div", {
        className: xe()("CubeWarfareStrip", {
          Progress: Ne > 0
        }),
        children: Ne > 0 && (0, We.jsx)("i", {
          style: {
            transform: `scaleX(${Math.min(1,Pe/Ne)})`
          }
        })
      })
    }
    var PP = Ne(41984);
    const NP = (0, Me.memo)((function(ee) {
      let {
        wire: Pe
      } = ee;
      const {
        isTouchScreen: Ne
      } = (0, ge.m)(["isTouchScreen"]);
      return Ne ? (0, We.jsx)("div", {
        className: "CubeWarfarePerkColumnTouch",
        children: (0, We.jsx)(MP, {
          wire: Pe,
          touch: !0
        })
      }) : (0, We.jsx)(PP.f, {
        placement: "bottomLeft",
        children: (0, We.jsx)(MP, {
          wire: Pe
        })
      })
    }));

    function MP(ee) {
      let {
        wire: Pe,
        touch: Ne = !1
      } = ee;
      const {
        t: Me
      } = (0, me.D)(), qe = Pe[11], ye = Pe[12], Ye = ye.findIndex((ee => {
        let [, Pe] = ee;
        return qe < Pe
      }));
      return (0, We.jsxs)("div", {
        className: "CubeWarfarePerkColumn",
        children: [(0, We.jsxs)("div", {
          className: "CubeWarfarePerkPoints SmallTextBold",
          children: [(0, We.jsx)(Re.b, {
            name: "crosshairs"
          }), qe]
        }), ye.map(((ee, Pe) => {
          let [te, le, se, Qe, Le] = ee;
          const me = qe >= le,
            he = 0 === Pe ? 0 : ye[Pe - 1][1],
            ue = me ? 1 : Pe === Ye ? Math.max(0, (qe - he) / (le - he)) : 0;
          return (0, We.jsxs)("div", {
            className: xe()("CubeWarfarePerk", {
              Active: Le,
              Reached: me,
              Next: Pe === Ye
            }),
            children: [(0, We.jsxs)(fe.e, {
              level: 3,
              surface: "hud",
              className: "CubeWarfarePerkTile",
              children: [!me && (0, We.jsx)("div", {
                className: "CubeWarfarePerkFill",
                style: {
                  transform: `scaleY(${ue})`
                }
              }), (0, We.jsx)(Re.b, {
                name: Qe || "lock"
              })]
            }), (0, We.jsxs)("div", {
              className: "CubeWarfarePerkText SmallTextBold",
              children: [(0, We.jsx)("span", {
                className: "CubeWarfarePerkName",
                children: se || Me("cubeWarfareHud:tier", {
                  tier: te
                })
              }), (0, We.jsxs)("small", {
                children: [me && Me(Le ? "cubeWarfareHud:active" : "cubeWarfareHud:noPerk"), !me && !Ne && Me("cubeWarfareHud:toGo", {
                  count: le - qe
                }), !me && Ne && (0, We.jsxs)(We.Fragment, {
                  children: [(0, We.jsx)(Re.b, {
                    name: "crosshairs"
                  }), " ", le]
                })]
              })]
            })]
          }, te)
        }))]
      })
    }
    var qP = Ne(65973);
    const yP = ["", "", "cubeWarfareHud:doubleKill", "cubeWarfareHud:tripleKill", "cubeWarfareHud:quadKill", "cubeWarfareHud:rampage"];

    function YP(ee) {
      let {
        store: Pe
      } = ee;
      const Ne = QP((0, ze.f)(Pe, "kill"), 2500),
        Me = (0, ue.l)();
      return Ne ? (0, We.jsx)(lP, {
        victimName: Me(Ne.wire[2]),
        headshot: Ne.wire[4],
        killsThisLife: Ne.wire[5],
        gold: Ne.wire[6]
      }, Ne.seq) : null
    }

    function tP(ee) {
      let {
        store: Pe
      } = ee;
      const Ne = QP((0, ze.f)(Pe, "tier"), 3500);
      return Ne ? (0, We.jsx)(sP, {
        tier: Ne.wire[1],
        perk: Ne.wire[2],
        icon: Ne.wire[3]
      }, Ne.seq) : null
    }

    function lP(ee) {
      let {
        victimName: Pe,
        headshot: Ne,
        killsThisLife: Me,
        gold: qe
      } = ee;
      const {
        t: ye
      } = (0, me.D)(), Ye = yP[Math.min(Me, yP.length - 1)];
      return (0, We.jsxs)("div", {
        className: "CubeWarfareKillPop",
        children: [Ye && (0, We.jsx)("div", {
          className: "CubeWarfareMultiKill SmallTextBold",
          children: ye(Ye)
        }), (0, We.jsxs)(fe.e, {
          level: 3,
          surface: "hud",
          className: "CubeWarfareKillLine SmallTextBold",
          children: [(0, We.jsx)("span", {
            className: "CubeWarfareKillTag",
            children: ye("cubeWarfareHud:eliminated")
          }), (0, We.jsx)("span", {
            className: "CubeWarfareKillName",
            children: Pe
          })]
        }), (0, We.jsxs)("div", {
          className: "CubeWarfareKillRewards",
          children: [qe > 0 && (0, We.jsxs)(fe.e, {
            as: "span",
            level: 3,
            surface: "hud",
            className: "CubeWarfareReward Gold SmallTextBold",
            children: [`+${qe}`, (0, We.jsx)(Re.b, {
              name: "coins",
              className: "CubeWarfareCoin"
            })]
          }), Ne && (0, We.jsxs)(fe.e, {
            as: "span",
            level: 3,
            surface: "hud",
            className: "CubeWarfareReward Headshot SmallTextBold",
            children: [(0, We.jsx)(Re.b, {
              name: "crosshairs"
            }), ye("shootingOverlays:headshot")]
          })]
        })]
      })
    }

    function sP(ee) {
      let {
        tier: Pe,
        perk: Ne,
        icon: Me
      } = ee;
      const {
        t: qe
      } = (0, me.D)();
      return (0, We.jsxs)(fe.e, {
        level: 3,
        surface: "hud",
        className: "CubeWarfareTierBanner",
        children: [(0, We.jsx)(fe.e, {
          level: 3,
          className: "CubeWarfareTierIcon",
          children: (0, We.jsx)(Re.b, {
            name: Me || "crosshairs"
          })
        }), (0, We.jsxs)("div", {
          children: [(0, We.jsx)("div", {
            className: "CubeWarfareTierTitle",
            children: qe("cubeWarfareHud:tierReached", {
              tier: Pe
            })
          }), (0, We.jsx)("div", {
            className: "CubeWarfareTierPerk SmallTextBold",
            children: Ne ? qe("cubeWarfareHud:perkActive", {
              perk: Ne
            }) : qe("cubeWarfareHud:noPerk")
          })]
        })]
      })
    }

    function QP(ee, Pe) {
      return (0, qP.c)(ee ? ee.at + Pe : 0), ee && performance.now() - ee.at < Pe ? ee : null
    }
    var xP = Ne(4262);

    function RP() {
      var ee, Pe;
      const Ne = null === (ee = (0, xP.j)("currencyAmounts")) || void 0 === ee || null === (Pe = ee.gold) || void 0 === Pe ? void 0 : Pe.amount,
        [qe, ye] = (0, Me.useState)(0),
        Ye = (0, Me.useRef)(Ne);
      return (0, Me.useEffect)((() => {
        void 0 !== Ne && void 0 !== Ye.current && Ne > Ye.current && ye((ee => ee + 1)), Ye.current = Ne
      }), [Ne]), void 0 === Ne ? null : (0, We.jsx)(PP.f, {
        placement: "statBars",
        children: (0, We.jsxs)(fe.e, {
          level: 3,
          surface: "hud",
          className: xe()("CubeWarfareWallet SmallTextBold", {
            Bump: qe > 0
          }),
          children: [(0, We.jsx)(Re.b, {
            name: "coins",
            className: "CubeWarfareCoin"
          }), Ne]
        }, qe)
      })
    }

    function LP(ee) {
      let {
        endsAt: Pe
      } = ee;
      return 0 === Pe ? null : (0, We.jsx)(hP, {
        endsAt: Pe
      }, Pe)
    }

    function mP(ee) {
      let {
        endsAt: Pe
      } = ee;
      return (0, qP.c)(Pe), Pe <= performance.now() ? null : (0, We.jsx)("div", {
        className: "CubeWarfareProtectionEdge"
      })
    }

    function hP(ee) {
      let {
        endsAt: Pe
      } = ee;
      const {
        t: Ne
      } = (0, me.D)(), [qe] = (0, Me.useState)((() => Math.max(0, Pe - performance.now())));
      return (0, qP.c)(Pe), Pe <= performance.now() ? null : (0, We.jsxs)(fe.e, {
        level: 3,
        surface: "hud",
        className: "CubeWarfareProtection",
        children: [(0, We.jsx)(Re.b, {
          name: "shield-halved",
          className: "CubeWarfareProtectionIcon"
        }), (0, We.jsxs)("div", {
          className: "CubeWarfareProtectionText SmallTextBold",
          children: [Ne("cubeWarfareHud:spawnProtected"), (0, We.jsx)("small", {
            children: Ne("cubeWarfareHud:spawnProtectedHint")
          })]
        }), (0, We.jsx)("div", {
          className: "CubeWarfareProtectionDrain",
          style: {
            "--cubeWarfareDrainMs": `${qe}ms`
          }
        })]
      })
    }
    var uP = Ne(65967),
      HP = Ne(2614);
    const XP = ee => {
      var Pe;
      const Ne = null === (Pe = ee.attributes.customAttributes) || void 0 === Pe ? void 0 : Pe.shotsLeft;
      return "number" === typeof Ne && ee.clipSize ? (0, We.jsx)(dP, {
        item: ee,
        shotsLeft: Ne,
        clipSize: ee.clipSize
      }) : null
    };

    function dP(ee) {
      let {
        item: Pe,
        shotsLeft: Ne,
        clipSize: qe
      } = ee;
      const {
        t: ye
      } = (0, me.D)(), Ye = function(ee, Pe, Ne) {
        const [qe, ye] = (0, Me.useState)(null), Ye = (0, Me.useRef)(ee), te = (0, Me.useRef)(0);
        return (0, Ge.i)("middleScreenBarInitiate", (ee => {
          let {
            duration: Ne
          } = ee;
          Ne >= 400 && Ye.current < Pe && ye({
            key: ++te.current,
            ms: Ne
          })
        })), (0, Ge.i)("middleScreenBarRemove", (() => {
          ye(null)
        })), (0, Me.useEffect)((() => {
          const Pe = ee > Ye.current;
          Ye.current = ee, Pe && ye(null)
        }), [ee]), (0, Me.useEffect)((() => {
          ye(null)
        }), [Ne]), (0, Me.useEffect)((() => {
          if (!qe) return;
          const ee = window.setTimeout((() => {
            ye(null)
          }), qe.ms);
          return () => {
            window.clearTimeout(ee)
          }
        }), [qe]), qe
      }(Ne, qe, Pe.instance), te = Ne <= Math.ceil(.25 * qe);
      return (0, We.jsx)(PP.f, {
        placement: "statBars",
        children: (0, We.jsxs)(fe.e, {
          level: 3,
          surface: "hud",
          className: xe()("CubeWarfareAmmo", {
            Low: te,
            Reloading: null !== Ye
          }),
          children: [null === Ye && (0, We.jsxs)(We.Fragment, {
            children: [(0, We.jsx)("span", {
              className: "CubeWarfareAmmoMag SmallTextBold",
              children: Ne
            }), (0, We.jsx)("span", {
              className: "CubeWarfareAmmoClip SmallTextBold",
              children: `/ ${qe}`
            })]
          }), null !== Ye && (0, We.jsxs)("span", {
            className: "CubeWarfareAmmoReloading SmallTextBold",
            children: [ye("cubeWarfareHud:reloading"), (0, We.jsx)("i", {
              className: "CubeWarfareAmmoReloadBar",
              style: {
                "--cubeWarfareReloadMs": `${Ye.ms}ms`
              }
            }, Ye.key)]
          }), (0, We.jsx)("span", {
            className: "CubeWarfareAmmoGun",
            children: (0, We.jsx)(Ce.c, {
              itemName: Pe.name,
              amount: 0,
              gunTransform: "none"
            })
          }), te && null === Ye && (0, We.jsx)(HP.e, {
            noaAction: "ReloadGun",
            className: "CubeWarfareAmmoKey",
            padHidesKey: !0
          })]
        })
      })
    }

    function VP(ee) {
      let {
        store: Pe
      } = ee;
      const Ne = (0, ze.f)(Pe, "hud"),
        qe = (0, ze.f)(Pe, "leaderboard"),
        ye = (0, ue.j)();
      ! function(ee) {
        (0, Me.useEffect)((() => {
          const Pe = (0, re.w)({
              headshot: (Pe, Ne) => {
                var Me;
                const qe = performance.now(),
                  ye = ee.get("killfeed").findLast((ee => {
                    let {
                      at: Me,
                      wire: ye
                    } = ee;
                    return ye[0] === Pe && ye[1] === Ne && qe - Me < 3e3
                  }));
                return null !== (Me = null === ye || void 0 === ye ? void 0 : ye.wire[3]) && void 0 !== Me && Me
              },
              streakLabel: ee => `\xd7${ee}`
            }),
            Ne = (0, re.t)(XP);
          return () => {
            Pe(), Ne()
          }
        }), [ee])
      }(Pe);
      const Ye = Ne.wire;
      if (!Ye || "match" !== Ye[1] || ye) return null;
      const te = !Ye[7];
      return (0, We.jsxs)("div", {
        className: "CubeWarfareHud",
        children: [(0, We.jsx)(ie, {
          wire: Ye,
          endsAt: Ne.endsAt,
          leaderboard: qe
        }), te && (0, We.jsxs)(We.Fragment, {
          children: [(0, We.jsx)(NP, {
            wire: Ye
          }), (0, We.jsx)(FP, {
            store: Pe,
            protectionEndsAt: Ne.spawnProtectionEndsAt
          }), (0, We.jsx)(RP, {}), (0, We.jsx)(mP, {
            endsAt: Ne.spawnProtectionEndsAt
          })]
        })]
      })
    }

    function FP(ee) {
      let {
        store: Pe,
        protectionEndsAt: Ne
      } = ee;
      const {
        isTouchScreen: Me
      } = (0, ge.m)(["isTouchScreen"]), qe = (0, Ge.k)("aimingOverlay", "none"), ye = (0, We.jsx)(LP, {
        endsAt: Ne
      }), Ye = (0, We.jsx)(tP, {
        store: Pe
      }), te = (0, We.jsx)(YP, {
        store: Pe
      });
      if (!Me) return (0, We.jsxs)(uP.d, {
        place: "OverHotbar",
        children: [ye, Ye, te]
      });
      const le = "sniper" === qe;
      return (0, We.jsxs)(We.Fragment, {
        children: [(0, We.jsxs)(uP.d, {
          place: "AboveCrosshair",
          hidden: le,
          children: [ye, te]
        }), (0, We.jsx)(uP.d, {
          place: "BelowCrosshair",
          hidden: le,
          children: Ye
        })]
      })
    }
    var SP = Ne(65988),
      ZP = Ne(449),
      jP = Ne(1381),
      KP = Ne(1974),
      zP = Ne(65993),
      WP = Ne(65979);

    function kP(ee) {
      var Pe;
      let {
        store: Ne,
        variation: Me,
        state: qe
      } = ee;
      const {
        t: ye
      } = (0, me.D)(), Ye = (0, ze.f)(Ne, "death"), te = (0, ze.f)(Ne, "leaderboard"), le = (0, ue.l)(), se = (0, WP.f)(Ye, qe.alive), [, Qe, xe, Le, he, He, Ve, Fe, Se] = null !== se && void 0 !== se ? se : [], Ze = "player" === Qe && "" !== xe, je = null === (Pe = te.find((ee => ee[0] === xe))) || void 0 === Pe ? void 0 : Pe[2];
      return (0, We.jsxs)("div", {
        className: "ShootingDeathCard MatchDeathCard",
        style: {
          "--team": Ze && je ? de(je, Me) : void 0
        },
        children: [(0, We.jsx)(zP.e, {
          killerId: Ze && null !== xe && void 0 !== xe ? xe : null,
          eyebrow: Ze && ye(`${Xe}killedBy`),
          title: Ze ? le(null !== Le && void 0 !== Le ? Le : "") : ye(DP(Qe)),
          detail: he && (0, We.jsxs)(We.Fragment, {
            children: [(0, We.jsx)("span", {
              className: "ShootingDeathGun",
              children: (0, We.jsx)(Ce.c, {
                itemName: he,
                amount: 0,
                gunTransform: "none"
              })
            }), (0, We.jsx)("span", {
              children: he
            }), He && (0, We.jsxs)("span", {
              className: "ShootingDeathHeadshot",
              children: [(0, We.jsx)(Re.b, {
                name: "crosshairs"
              }), " ", ye(`${Xe}headshot`)]
            })]
          }),
          state: qe
        }), se && (0, We.jsxs)("div", {
          className: "ShootingDeathLife",
          children: [(0, We.jsx)(ue.e, {
            surface: "card",
            value: String(Ve),
            label: ye(`${Xe}killsThisLife`)
          }), (0, We.jsx)(ue.e, {
            surface: "card",
            icon: (0, We.jsx)(Re.b, {
              name: "crosshairs"
            }),
            value: String(Fe),
            label: ye(`${Xe}streakPoints`)
          }), (0, We.jsx)(ue.e, {
            surface: "card",
            icon: (0, We.jsx)(Re.b, {
              name: "coins"
            }),
            value: `+${Se}`,
            label: ye(`${Xe}goldEarned`),
            gold: !0
          })]
        }), (0, We.jsxs)("div", {
          className: "ShootingDeathActions",
          children: [(0, We.jsx)(KP.e, {
            className: "ShootingDeathLoadout",
            onClick: () => {
              jP.h.openPage(ZP.k.SHOP)
            },
            touchPressOn: "pointerup",
            children: (0, We.jsxs)("span", {
              className: "ShootingDeathLoadoutText",
              children: [ye(`${Xe}changeLoadout`), (0, We.jsx)(HP.e, {
                noaAction: "OpenShop",
                padHidesKey: !0
              })]
            })
          }), (0, We.jsx)("div", {
            className: "ShootingDeathStatus FullyFancyText",
            children: qe.status
          })]
        })]
      })
    }

    function DP(ee) {
      switch (ee) {
        case "self":
          return `${Xe}diedSelf`;
        case "void":
          return `${Xe}diedVoid`;
        default:
          return "respawnPage:youDied"
      }
    }
    var JP = Ne(2705);
    const vP = [1, 0, 2],
      pP = [`${Xe}place1`, `${Xe}place2`, `${Xe}place3`],
      AP = [`${Xe}place1Short`, `${Xe}place2Short`, `${Xe}place3Short`],
      nP = {
        streak: `${Xe}reasonTimeUp_streak`,
        diamonds: `${Xe}reasonTimeUp_diamonds`,
        kills: `${Xe}reasonTimeUp_kills`
      },
      UP = {
        streak: null,
        diamonds: `${Xe}reasonTarget_diamonds`,
        kills: `${Xe}reasonTarget_kills`
      };

    function wP(ee) {
      let {
        store: Pe
      } = ee;
      const Ne = (0, ze.f)(Pe, "roundEnd"),
        Me = (0, ze.f)(Pe, "hud").wire,
        qe = (0, JP.m)("localPlayerAlive"),
        ye = (0, Le.j)(Ne.lobbyAt),
        Ye = (0, ue.j)();
      return "roundEnd" !== Ne.wire[0] || !Me || !qe || ye <= 0 || Ye ? null : (0, We.jsx)(EP, {
        wire: Ne.wire,
        hud: Me,
        lobbyAt: Ne.lobbyAt,
        secondsLeft: ye
      }, Ne.lobbyAt)
    }
    const EP = (0, Me.memo)((function(ee) {
      let {
        wire: Pe,
        hud: Ne,
        lobbyAt: qe,
        secondsLeft: ye
      } = ee;
      const {
        t: Ye
      } = (0, me.D)(), [te] = (0, Me.useState)((() => Math.max(0, qe - performance.now()))), le = (0, ue.l)(), [, se, Qe, Le, , he, He, de, Se, Ze, , je, ze, ke, De, Je, ve, pe] = Pe, [, , Ae, ne, , Ue, we, Ee] = Ne, Te = "tdm" === Ae, oe = ee => ee === we ? Ye(`${Xe}teamYours`, {
        team: Ye(Fe[ee])
      }) : Ye(Fe[ee]);
      return (0, We.jsxs)("div", {
        className: xe()("ShootingResults", "win" === se ? "Won" : "Lost"),
        style: {
          "--lobbyMs": `${pe}ms`,
          "--lobbyElapsedMs": `${Math.max(0,pe-te)}ms`
        },
        children: [(0, We.jsx)(ue.d, {
          children: TP(Ye, Pe, Te, Ee, le)
        }), (0, We.jsxs)("div", {
          className: "ShootingResultsScore FullyFancyText",
          children: [Te && (0, We.jsxs)(We.Fragment, {
            children: [(0, We.jsx)("span", {
              className: "ShootingResultsTeam",
              children: oe("Red")
            }), (0, We.jsx)("b", {
              style: Ve("Red", "tdm"),
              children: de
            }), (0, We.jsx)("span", {
              className: "ShootingResultsDash",
              children: "\u2013"
            }), (0, We.jsx)("b", {
              style: Ve("Blue", "tdm"),
              children: Se
            }), (0, We.jsx)("span", {
              className: "ShootingResultsTeam",
              children: oe("Blue")
            })]
          }), !Te && ("win" === se || "" !== he) && (0, We.jsxs)(We.Fragment, {
            children: [(0, We.jsx)("span", {
              className: "ShootingResultsTeam",
              children: "win" === se ? Ye(`${Xe}youWonWith`) : Ye(`${Xe}playerWonWith`, {
                name: le(he)
              })
            }), (0, We.jsx)("b", {
              style: Ve(Le, "ffa"),
              children: Ze
            })]
          })]
        }), (0, We.jsx)("div", {
          className: "ShootingResultsWhy SmallTextBold",
          children: oP(Ye, He, Te, Ke(ne), Ue)
        }), je.length > 0 && (0, We.jsx)("div", {
          className: "ShootingResultsPodium",
          children: vP.filter((ee => ee < je.length)).map((ee => (0, We.jsx)(gP, {
            entry: je[ee],
            place: ee,
            mvp: je[ee][0] === ze,
            tdm: Te
          }, ee)))
        }), !Ee && (0, We.jsxs)("div", {
          className: "ShootingResultsYou",
          children: [(0, We.jsx)(ue.e, {
            surface: "hud",
            value: String(ke),
            label: Ye(`${Xe}kills`)
          }), (0, We.jsx)(ue.e, {
            surface: "hud",
            value: String(De),
            label: Ye(`${Xe}deaths`)
          }), (0, We.jsx)(ue.e, {
            surface: "hud",
            icon: (0, We.jsx)(Re.b, {
              name: "crosshairs"
            }),
            value: String(Je),
            label: Ye(`${Xe}bestStreak`)
          }), (0, We.jsx)(ue.e, {
            surface: "hud",
            icon: (0, We.jsx)(Re.b, {
              name: "coins"
            }),
            value: `+${ve}`,
            label: Ye(`${Xe}goldEarned`),
            gold: !0
          })]
        }), (0, We.jsxs)("div", {
          className: "ShootingResultsNext SmallTextBold",
          children: [(0, We.jsx)("span", {
            children: Ye(`${Xe}backToLobby`, {
              seconds: String(ye)
            })
          }), (0, We.jsx)("span", {
            className: "ShootingResultsBar",
            children: (0, We.jsx)("i", {})
          })]
        })]
      })
    }));

    function TP(ee, Pe, Ne, Me, qe) {
      const [, ye, Ye, te, , le] = Pe;
      return Me && Ne ? ee(`${Xe}teamWins`, {
        team: Ze(te) ? ee(Fe[te]) : te
      }) : Me ? "" === le ? ee(`${Xe}matchOver`) : ee(`${Xe}playerWins`, {
        name: qe(le)
      }) : "win" === ye ? ee(`${Xe}victory`) : Ne || 0 === Ye ? ee(`${Xe}defeat`) : Ye <= pP.length ? ee(pP[Ye - 1]) : ee(`${Xe}placeNth`, {
        place: String(Ye)
      })
    }

    function oP(ee, Pe, Ne, Me, qe) {
      switch (Pe) {
        case "timeUp":
          return ee(nP[Me]);
        case "target": {
          const Pe = UP[Me];
          return Pe && qe > 0 ? ee(Pe, {
            target: String(qe)
          }) : ee(`${Xe}reasonTarget`)
        }
        case "lastTeam":
          return ee(Ne ? `${Xe}reasonLastTeam` : `${Xe}reasonLastPlayer`)
      }
    }

    function gP(ee) {
      let {
        entry: Pe,
        place: Ne,
        mvp: Me,
        tdm: qe
      } = ee;
      const {
        t: ye
      } = (0, me.D)(), Ye = (0, ue.l)(), [te, le, se, Qe, Le] = Pe, he = (0, ue.g)();
      return (0, We.jsxs)(fe.e, {
        level: 3,
        surface: "page",
        className: xe()("ShootingPodiumCard", `Place${Ne+1}`, {
          Mvp: Me,
          Mine: te === he,
          Team: qe
        }),
        style: qe ? Ve(se, "tdm") : void 0,
        children: [Me && (0, We.jsx)("span", {
          className: "ShootingPodiumCrown",
          children: (0, We.jsx)(Re.b, {
            name: "crown"
          })
        }), (0, We.jsx)("div", {
          className: "ShootingPodiumHead",
          children: (0, We.jsx)(ue.b, {
            playerId: te
          })
        }), (0, We.jsxs)("div", {
          className: "ShootingPodiumPlace SmallTextBold",
          children: [ye(AP[Ne]), Me && ` \xb7 ${ye(`${Xe}mvp`)}`]
        }), (0, We.jsx)("div", {
          className: "ShootingPodiumName SmallTextBold",
          children: Ye(le)
        }), (0, We.jsx)("div", {
          className: "ShootingPodiumStats SmallTextBold",
          children: ye(`${Xe}podiumStats`, {
            kills: String(Qe),
            score: String(Le)
          })
        })]
      })
    }

    function GP(ee) {
      var Pe, Ne;
      let {
        store: qe,
        variation: ye
      } = ee;
      const te = "lobby" !== (null !== (Pe = null === (Ne = (0, ze.f)(qe, "hud").wire) || void 0 === Ne ? void 0 : Ne[1]) && void 0 !== Pe ? Pe : "lobby");
      return (0, SP.b)(te), (0, Me.useEffect)((() => (0, Ye.O)((ee => (0, We.jsx)(kP, {
        store: qe,
        variation: ye,
        state: ee
      })))), [qe, ye]), (0, We.jsx)(wP, {
        store: qe
      })
    }

    function rP(ee) {
      return (0, We.jsxs)(We.Fragment, {
        children: [(0, We.jsx)(VP, {
          ...ee
        }), (0, We.jsx)(GP, {
          ...ee
        }), (0, We.jsx)(Te, {
          ...ee
        })]
      })
    }
    const BP = "CubeWarfareUi",
      CP = "CubeWarfareFfa",
      fP = function(ee, Pe, Ne, ye) {
        let {
          localPlayerId: Qe
        } = ye;
        const xe = new ne,
          Re = "tdm" === Ne ? "tdm" : "ffa";
        let Le = null,
          me = null,
          he = null;
        return {
          onCreate: ee => {
            document.body.classList.add(BP), document.body.classList.toggle(CP, "ffa" === Re), me = new le.b(ee, Qe), he = (0, se.f)(ee), Le = (0, Ye.P)((0, Me.createElement)(Me.Fragment, null, (0, Me.createElement)(te.d, {
              controller: me
            }), (0, Me.createElement)(rP, {
              store: xe,
              votes: he,
              variation: Re
            })), {
              content: (0, Me.createElement)(Je, {
                store: xe,
                variation: Re
              })
            })
          },
          onClose: () => {
            var ee, Pe, Ne;
            document.body.classList.remove(BP, CP), null === (ee = Le) || void 0 === ee || ee(), Le = null, null === (Pe = me) || void 0 === Pe || Pe.dispose(), me = null, null === (Ne = he) || void 0 === Ne || Ne.dispose(), he = null
          },
          onAfterRender: (ee, Pe) => {
            var Ne;
            null === (Ne = me) || void 0 === Ne || Ne.frame(Pe.cameraHeading)
          },
          onReceivedMessageFromServer: (ee, Pe) => {
            if (xe.qR(ee, Pe), ee === qe) {
              var Ne;
              const ee = xe.get("lobby").wire;
              null === (Ne = he) || void 0 === Ne || Ne.onCards("lobby" === ee[0] ? ee[9] : [])
            }
          }
        }
      }
  },
  66246: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      d: () => ye
    });
    var Me = Ne(64),
      qe = Ne(1411);
    const ye = (0, Me.memo)((function(ee) {
      let {
        controller: Pe
      } = ee;
      return (0, qe.jsxs)("div", {
        className: "DamageFeedback",
        ref: Pe.bindElement,
        children: [(0, qe.jsx)("div", {
          className: "DamageFeedbackLow",
          children: (0, qe.jsx)("div", {
            className: "DamageFeedbackShade"
          })
        }), (0, qe.jsx)("div", {
          className: "DamageFeedbackArcs"
        })]
      })
    }))
  },
  66241: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      b: () => se
    });
    var Me = Ne(4272),
      qe = Ne(29);
    const ye = "DamageFeedbackArcsShown",
      Ye = "DamageFeedbackLowShown",
      te = .45,
      le = .2;
    class se {
      constructor(ee, Pe) {
        let {
          arcs: Ne = !0,
          edgeGlow: Me = !0,
          lowHealthShade: ye = !0,
          enabled: Ye = !0
        } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        this.api = ee, this.localPlayerId = Pe, this.root = null, this.lowLayer = null, this.arcLayer = null, this.arcs = [], this.flashes = [], this.lastHealthPool = null, this.lastDrop = {
          frac: 0,
          at: -1 / 0
        }, this.maxHealth = null, this.Pq = 1, this.dead = !1, this.enabled = void 0, this.parts = void 0, this.cameraHeading = 0, this.token = void 0, this.readHealth = NaN, this.readShield = NaN, this.readMaxHealth = NaN, this.readWatching = void 0, this.bindElement = ee => {
          var Pe, Ne;
          this.clearHits(), this.root = ee, this.lowLayer = null !== (Pe = null === ee || void 0 === ee ? void 0 : ee.querySelector(".DamageFeedbackLow")) && void 0 !== Pe ? Pe : null, this.arcLayer = null !== (Ne = null === ee || void 0 === ee ? void 0 : ee.querySelector(".DamageFeedbackArcs")) && void 0 !== Ne ? Ne : null, this.showRoot(), this.drawLow()
        }, this.parts = {
          arcs: Ne,
          edgeGlow: Me,
          lowHealthShade: ye
        }, this.enabled = Ye, this.token = qe.l.subscribe("damagedByOtherPlayer", (ee => {
          let {
            direction: Pe,
            bM: Ne
          } = ee;
          this.onHurt(Pe, Ne)
        })), this.syncHealth(), this.showBodyClasses()
      }
      bZ(ee) {
        ee !== this.enabled && (this.enabled = ee, this.showBodyClasses(), ee || this.clearHits(), this.showRoot())
      }
      frame(ee) {
        this.syncHealth(), this.cameraHeading = ee;
        for (const Pe of this.arcs) this.drawArcAngle(Pe)
      }
      dispose() {
        qe.l.unsubscribe(this.token), this.clearHits(), document.body.classList.remove(ye, Ye)
      }
      showBodyClasses() {
        document.body.classList.toggle(ye, this.enabled && this.parts.arcs), document.body.classList.toggle(Ye, this.enabled && this.parts.lowHealthShade)
      }
      showRoot() {
        this.root && (this.root.style.display = this.enabled ? "" : "none")
      }
      syncHealth() {
        var ee;
        const Pe = this.api.getClientOption(this.localPlayerId, "_spectatorHud"),
          Ne = null !== (ee = null === Pe || void 0 === Pe ? void 0 : Pe.watchingId) && void 0 !== ee ? ee : null;
        Ne !== this.readWatching && (void 0 !== this.readWatching && (this.readHealth = NaN, this.lastHealthPool = null, this.lastDrop = {
          frac: 0,
          at: -1 / 0
        }, this.clearHits()), this.readWatching = Ne);
        const qe = (0, Me.f)(Pe, "_health", this.api.getClientOption(this.localPlayerId, "_health")),
          ye = (0, Me.f)(Pe, "_shield", this.api.getClientOption(this.localPlayerId, "_shield")),
          Ye = (0, Me.f)(Pe, "_totalMaxHealth", this.api.getClientOption(this.localPlayerId, "_totalMaxHealth"));
        if (Object.is(qe, this.readHealth) && Object.is(ye, this.readShield) && Object.is(Ye, this.readMaxHealth)) return;
        if (this.readHealth = qe, this.readShield = ye, this.readMaxHealth = Ye, null === qe || void 0 === qe || !Ye) return this.lastHealthPool = null, this.maxHealth = null, this.Pq = 1, this.dead = !1, void this.drawLow();
        const te = qe + (null !== ye && void 0 !== ye ? ye : 0);
        if (null !== this.lastHealthPool && te < this.lastHealthPool) {
          const ee = performance.now(),
            Pe = (this.lastHealthPool - te) / Ye;
          this.lastDrop = ee - this.lastDrop.at < 300 ? {
            frac: this.lastDrop.frac + Pe,
            at: this.lastDrop.at
          } : {
            frac: Pe,
            at: ee
          }
        }
        this.dead = qe <= 0, this.dead && this.clearHits(), this.lastHealthPool = te, this.maxHealth = Ye, this.Pq = qe > 0 ? qe / Ye : 1, this.drawLow()
      }
      onHurt(ee, Pe) {
        if (this.syncHealth(), this.dead || !this.enabled) return;
        const Ne = Math.min(1, this.takeDamageFrac(Pe) / .3);
        null !== ee && this.parts.arcs && this.showArc(ee, Ne), this.parts.edgeGlow && this.flashEdge(null === ee ? null : ee - this.cameraHeading, .4 + .6 * Ne)
      }
      takeDamageFrac(ee) {
        if (void 0 !== ee && this.maxHealth) return ee / this.maxHealth;
        if (performance.now() - this.lastDrop.at >= 300) return .12;
        const {
          frac: Pe
        } = this.lastDrop;
        return this.lastDrop = {
          frac: 0,
          at: -1 / 0
        }, Pe
      }
      drawLow() {
        if (!this.lowLayer || !this.parts.lowHealthShade) return;
        const ee = xe((te - this.Pq) / .25),
          Pe = xe((le - this.Pq) / .15000000000000002),
          Ne = this.Pq < te;
        this.lowLayer.classList.toggle("Active", Ne), this.lowLayer.classList.toggle("Critical", this.Pq < le), this.lowLayer.style.opacity = String(Ne ? .55 + .3 * ee + .15 * Pe : 0)
      }
      showArc(ee, Pe) {
        var Ne, Me;
        if (!this.arcLayer) return;
        let qe = this.arcs.find((Pe => Qe(Pe.direction, ee) < .6));
        if (!qe) {
          const Pe = document.createElement("div");
          Pe.className = "DamageFeedbackArc", Pe.appendChild(document.createElement("div")).className = "DamageFeedbackArcBand", this.arcLayer.appendChild(Pe), qe = {
            element: Pe,
            direction: ee,
            drawnAngle: null,
            fade: null,
            pop: null
          }, this.arcs.push(qe)
        }
        qe.direction = ee, this.drawArcAngle(qe);
        const ye = qe.fade ? Number(getComputedStyle(qe.element).opacity) : 0;
        null === (Ne = qe.fade) || void 0 === Ne || Ne.cancel(), null === (Me = qe.pop) || void 0 === Me || Me.cancel(), qe.element.style.opacity = "1";
        const Ye = qe.element.animate([{
          opacity: ye
        }, {
          opacity: 1
        }], 144);
        qe.fade = Ye, qe.pop = qe.element.animate([{
          scale: 1.1 + (1.16 - 1.1) * Pe
        }, {
          scale: 1
        }], {
          duration: 160,
          easing: "cubic-bezier(0.2, 0.7, 0.3, 1)"
        });
        const te = qe;
        Ye.onfinish = () => {
          if (te.fade !== Ye) return;
          const ee = te.element.animate([{
            opacity: 1
          }, {
            opacity: 0
          }], {
            delay: 936,
            duration: 864,
            easing: "cubic-bezier(0.4, 0, 0.7, 1)",
            fill: "forwards"
          });
          ee.startTime = Ye.startTime, te.fade = ee, ee.onfinish = () => {
            te.fade === ee && (te.element.remove(), Re(this.arcs, te))
          }
        }
      }
      drawArcAngle(ee) {
        const Pe = ee.direction - this.cameraHeading;
        (null === ee.drawnAngle || Math.abs(Pe - ee.drawnAngle) > .005) && (ee.drawnAngle = Pe, ee.element.style.rotate = `${Pe}rad`)
      }
      flashEdge(ee, Pe) {
        var Ne, Me, qe;
        if (!this.root) return;
        let ye = this.flashes.find((Pe => null === Pe.angle || null === ee ? Pe.angle === ee : Qe(Pe.angle, ee) < .5));
        if (!ye) {
          const Pe = document.createElement("div");
          Pe.className = "DamageFeedbackFlash";
          const Ne = Pe.appendChild(document.createElement("div"));
          Ne.className = "DamageFeedbackFlashGlow", this.root.insertBefore(Pe, this.arcLayer), ye = {
            element: Pe,
            glow: Ne,
            angle: ee,
            level: 0,
            animation: null
          }, this.flashes.push(ye)
        }
        const Ye = null === (Ne = ye.animation) || void 0 === Ne || null === (Me = Ne.effect) || void 0 === Me ? void 0 : Me.getComputedTiming().progress,
          te = null === Ye || void 0 === Ye ? 0 : ye.level * (1 - Ye);
        ye.level = Math.min(1, Math.max(Pe, te + .6 * Pe)), ye.angle = ee;
        const {
          x: le,
          y: se,
          rx: xe,
          ry: Le
        } = function(ee, Pe) {
          const Ne = window.innerWidth,
            Me = window.innerHeight;
          if (null === ee) return {
            x: Ne / 2,
            y: Me / 2,
            rx: 0,
            ry: 0
          };
          const qe = Math.sin(ee),
            ye = -Math.cos(ee),
            Ye = Ne / 2 / Math.max(1e-6, Math.abs(qe)),
            te = Me / 2 / Math.max(1e-6, Math.abs(ye)),
            le = Math.min(Ye, te),
            se = Math.round(Ne / 2 + qe * le),
            Qe = Math.round(Me / 2 + ye * le),
            xe = Me / 100 * (.85 + .25 * Pe),
            Re = Ye <= te,
            Le = Math.round((Re ? 30 : 74) * xe),
            me = Math.round((Re ? 58 : 26) * xe);
          return {
            x: se,
            y: Qe,
            rx: Le,
            ry: me
          }
        }(ee, ye.level), {
          style: me
        } = ye.glow;
        ye.glow.classList.toggle("Everywhere", null === ee), me.setProperty("--glowX", `${le}px`), me.setProperty("--glowY", `${se}px`), me.setProperty("--glowRx", `${xe}px`), me.setProperty("--glowRy", `${Le}px`), ye.element.style.transformOrigin = `${le}px ${se}px`, null === (qe = ye.animation) || void 0 === qe || qe.cancel();
        const he = ye.element.animate([{
          opacity: 0,
          scale: .82,
          easing: "cubic-bezier(0.2, 0.8, 0.3, 1)"
        }, {
          opacity: ye.level,
          scale: 1,
          offset: .12,
          easing: "linear"
        }, {
          opacity: .8 * ye.level,
          offset: .38,
          easing: "cubic-bezier(0.4, 0, 0.7, 1)"
        }, {
          opacity: 0,
          scale: .92
        }], {
          duration: 520 + 180 * ye.level
        });
        ye.animation = he;
        const ue = ye;
        he.onfinish = () => {
          ue.animation === he && (ue.element.remove(), Re(this.flashes, ue))
        }
      }
      clearHits() {
        for (const Me of this.arcs) {
          var ee, Pe;
          null === (ee = Me.fade) || void 0 === ee || ee.cancel(), Me.fade = null, null === (Pe = Me.pop) || void 0 === Pe || Pe.cancel(), Me.element.remove()
        }
        this.arcs.length = 0;
        for (const Me of this.flashes) {
          var Ne;
          null === (Ne = Me.animation) || void 0 === Ne || Ne.cancel(), Me.element.remove()
        }
        this.flashes.length = 0
      }
    }

    function Qe(ee, Pe) {
      return Math.abs(Math.atan2(Math.sin(ee - Pe), Math.cos(ee - Pe)))
    }

    function xe(ee) {
      return Math.max(0, Math.min(1, ee))
    }

    function Re(ee, Pe) {
      const Ne = ee.indexOf(Pe); - 1 !== Ne && ee.splice(Ne, 1)
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);