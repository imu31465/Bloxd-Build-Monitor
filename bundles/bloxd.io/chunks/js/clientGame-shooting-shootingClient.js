export const id = 32;
export const ids = [32];
export const modules = {
  7920: (kk, Rk, jk) => {
    jk.d(Rk, {
      b: () => Ck
    });
    var rk = jk(1383),
      Yk = jk.n(rk),
      Qk = jk(1867),
      wk = jk(1982),
      Tk = jk(5161),
      ck = jk(835),
      yk = jk(5114),
      Uk = jk(6556),
      Ak = jk(1413);

    function Ck(kk) {
      let {
        game: Rk
      } = kk;
      const jk = (0, ck.is99NightsCrazyGamesBundle)() ? "large" : "small",
        rk = (0, yk.g)(Rk, jk),
        Ck = (0, Tk.f)(rk),
        Ek = void 0 !== Ck.blurhash;
      return (0, Ak.jsxs)("div", {
        className: "SchematicImageContainer",
        children: [Ck.isLoading && !Ek && (0, Ak.jsx)(wk.c, {
          loaderType: "Secondary"
        }), !Ck.failed && (null !== Ck.src || Ek) && (0, Ak.jsx)("div", {
          className: Yk()("SchematicImage", Uk.g, {
            SchematicImageFadeIn: Ck.fadeIn && !Ek
          }),
          style: (0, Uk.f)(Ck),
          children: (0, Ak.jsx)(Uk.b, {
            image: Ck
          })
        }), Ck.failed && (0, Ak.jsx)("div", {
          className: "SchematicImageError",
          children: (0, Ak.jsx)(Qk.e, {
            name: "face-dizzy"
          })
        })]
      })
    }
  },
  39079: (kk, Rk, jk) => {
    jk.d(Rk, {
      b: () => Qk
    });
    var rk = jk(6990),
      Yk = jk(6978);

    function Qk(kk) {
      let {
        children: Rk,
        showing: jk,
        globallyUniqueKey: Qk,
        alwaysMountChildren: wk = !1,
        doGameplayStartStopOnShow: Tk = !0,
        keepsMovement: ck = !1
      } = kk;
      return (0, Yk.d)(!0, jk, Qk, ck), (0, rk.e)(Tk, jk), jk || wk ? Rk : null
    }
  },
  66780: (kk, Rk, jk) => {
    jk.r(Rk), jk.d(Rk, {
      default: () => hR
    });
    var rk = jk(76);
    const Yk = "shootingLobby",
      Qk = {
        Red: "#ee6f6f",
        Blue: "#5899f1"
      };
    var wk = jk(4343),
      Tk = jk(66549),
      ck = jk(66540),
      yk = jk(66217),
      Uk = jk(1383),
      Ak = jk.n(Uk),
      Ck = jk(1867),
      Ek = jk(42260),
      Gk = jk(1528),
      Lk = jk(66226),
      Dk = jk(66234),
      bk = jk(472);
    const Bk = "shootingOverlays:";

    function Ik(kk, Rk) {
      var jk;
      return "tdm" === Rk && qk(kk) ? Qk[kk] : null !== (jk = (0, bk.tb)(kk)) && void 0 !== jk ? jk : "#ffffff"
    }

    function dk(kk, Rk) {
      return {
        "--team": Ik(kk, Rk)
      }
    }
    const lk = {
        Red: `${Bk}teamRed`,
        Blue: `${Bk}teamBlue`
      },
      Sk = {
        diamonds: `${Bk}mutation_diamonds`,
        explosives: `${Bk}mutation_explosives`,
        gungame: `${Bk}mutation_gungame`
      };

    function qk(kk) {
      return Object.hasOwn(Qk, kk)
    }
    const nk = {
      normal: "streak",
      explosives: "streak",
      diamonds: "diamonds",
      gungame: "kills"
    };

    function Kk(kk) {
      return nk[kk]
    }
    var ak = jk(66241),
      pk = jk(1413);
    const zk = ["Red", "Blue"],
      Fk = {
        streak: `${Bk}scoreIs_streak`,
        diamonds: `${Bk}scoreIs_diamonds`,
        kills: `${Bk}scoreIs_kills`
      };

    function Hk(kk) {
      var Rk;
      let {
        store: jk,
        variation: rk
      } = kk;
      const {
        t: Yk
      } = (0, Gk.D)(), Qk = (0, ak.g)(jk, "leaderboard"), wk = (0, ak.g)(jk, "hud"), [, Tk = "lobby", , ck = "normal", , , yk = "", , , Uk = null] = null !== (Rk = wk.wire) && void 0 !== Rk ? Rk : [], bk = (0, Ek.h)("match" === Tk ? wk.endsAt : 0), Ik = (0, Dk.l)(), dk = "tdm" === rk, qk = "normal" === ck ? null : Sk[ck], nk = "Blue" === yk ? [...zk].reverse() : zk, Hk = kk => "tdm" !== (null === Uk || void 0 === Uk ? void 0 : Uk[0]) ? 0 : "Red" === kk ? Uk[1] : Uk[2];
      return (0, pk.jsxs)(Lk.h, {
        titleId: "shootingBoardTitle",
        title: Yk(dk ? `${Bk}teamDeathmatch` : `${Bk}freeForAll`),
        className: Ak()({
          ShootingBoardFfa: !dk
        }),
        meta: (0, pk.jsxs)(pk.Fragment, {
          children: [qk && (0, pk.jsx)("span", {
            children: Yk(qk)
          }), "match" === Tk && (0, pk.jsxs)("span", {
            children: [(0, pk.jsx)(Ck.e, {
              name: "stopwatch"
            }), " ", (0, Ek.c)(bk)]
          })]
        }),
        footer: (0, pk.jsxs)(pk.Fragment, {
          children: [(0, pk.jsx)("span", {
            children: Yk(Fk[Kk(ck)])
          }), (0, pk.jsx)("span", {
            children: Yk(`${Bk}kdLegend`)
          })]
        }),
        children: [dk && nk.map((kk => (0, pk.jsx)(Zk, {
          title: Yk(lk[kk]),
          team: {
            id: kk,
            score: Hk(kk),
            mine: kk === yk
          },
          rows: Qk.filter((Rk => Rk[2] === kk)),
          localId: Ik
        }, kk))), !dk && (0, pk.jsx)(Zk, {
          title: Yk(`${Bk}players`),
          team: null,
          rows: Qk,
          localId: Ik
        })]
      })
    }

    function Zk(kk) {
      let {
        title: Rk,
        team: jk,
        rows: rk,
        localId: Yk
      } = kk;
      const {
        t: Qk
      } = (0, Gk.D)(), wk = (0, Dk.r)(), Tk = [{
        key: "name",
        header: (0, pk.jsxs)("span", {
          className: "MatchBoardTeam",
          children: [(0, pk.jsxs)("span", {
            children: [Rk, (null === jk || void 0 === jk ? void 0 : jk.mine) && (0, pk.jsxs)("span", {
              className: "MatchBoardYou",
              children: [" \xb7 ", Qk(`${Bk}you`)]
            })]
          }), jk && (0, pk.jsx)("b", {
            children: jk.score
          })]
        })
      }, {
        key: "kills",
        header: (0, pk.jsx)("abbr", {
          title: Qk(`${Bk}kills`),
          children: Qk(`${Bk}killsShort`)
        })
      }, {
        key: "deaths",
        header: (0, pk.jsx)("abbr", {
          title: Qk(`${Bk}deaths`),
          children: Qk(`${Bk}deathsShort`)
        })
      }, {
        key: "score",
        header: Qk(`${Bk}score`)
      }];
      return (0, pk.jsx)(Lk.e, {
        columns: Tk,
        teamStyle: jk ? dk(jk.id, "tdm") : void 0,
        rows: rk,
        getRowKey: kk => kk[0],
        renderRow: (kk, Rk) => {
          const [rk, Qk, Tk, ck, yk, Uk, Ck] = kk, Ek = Rk + 1;
          return (0, pk.jsx)(Lk.d, {
            playerId: rk,
            name: wk(Qk),
            mine: rk === Yk,
            dead: !Ck,
            style: jk ? void 0 : dk(Tk, "ffa"),
            lead: !jk && (0, pk.jsx)("span", {
              className: Ak()("ShootingBoardPlace", `Place${Ek}`),
              children: Ek
            }),
            values: [ck, yk, Uk]
          })
        }
      })
    }
    var tk = jk(66244);

    function Xk(kk) {
      return `shooting:${kk}`
    }
    class xk extends ak.e {
      constructor() {
        super(Xk, {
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
      xA(kk, Rk) {
        switch (kk) {
          case "shootingHud":
            return this.receiveHud(Rk), !0;
          case Yk: {
            const kk = Rk;
            return this.set("lobby", {
              wire: kk,
              startsAt: "lobby" === kk[0] ? (0, tk.c)(kk[2], this.get("lobby").startsAt) : 0
            }), !0
          }
          case "shootingRoundEnd": {
            const kk = Rk;
            return this.set("roundEnd", {
              wire: kk,
              lobbyAt: "roundEnd" === kk[0] ? performance.now() + kk[17] : 0
            }), !0
          }
          case "shootingLeaderboard":
            return this.set("leaderboard", Rk), !0;
          case "shootingKillfeed":
            return this.set("killfeed", [...this.get("killfeed").slice(-11), this.entry(Rk)]), !0;
          case "shootingEvent":
            return this.receiveEvent(Rk), !0;
          default:
            return !1
        }
      }
      receiveHud(kk) {
        var Rk;
        const jk = this.get("hud"),
          rk = (null === (Rk = jk.wire) || void 0 === Rk ? void 0 : Rk[1]) === kk[1];
        jk.wire && !rk && (this.set("kill", null), this.set("tier", null), this.set("death", null)), this.set("hud", {
          wire: kk,
          endsAt: (0, tk.c)(kk[4], rk ? jk.endsAt : 0),
          spawnProtectionEndsAt: 0 === kk[13] ? 0 : (0, tk.c)(kk[13], jk.spawnProtectionEndsAt)
        })
      }
      receiveEvent(kk) {
        switch (kk[0]) {
          case "kill":
            this.set("kill", this.entry(kk));
            break;
          case "tier":
            this.set("tier", this.entry(kk));
            break;
          case "death":
            this.set("death", this.entry(kk))
        }
      }
    }
    var Jk = jk(66248),
      Nk = jk(66257),
      vk = jk(66280);

    function fk(kk) {
      var Rk;
      let {
        store: jk,
        votes: rk,
        variation: Yk
      } = kk;
      const {
        t: Qk
      } = (0, Gk.D)(), wk = (0, ak.g)(jk, "lobby");
      if ("lobby" !== wk.wire[0]) return null;
      const Tk = wk.wire;
      return (0, pk.jsx)(Jk.e, {
        status: (0, pk.jsx)(ik, {
          wire: Tk,
          startsAt: wk.startsAt,
          variation: Yk
        }),
        cards: Tk[9].length > 0 && (0, pk.jsx)(vk.e, {
          maps: Tk[9],
          myVoteWeight: null !== (Rk = Tk[10]) && void 0 !== Rk ? Rk : 1,
          mapAdd: Tk[11],
          votes: rk,
          imageDir: "shooting",
          mutationLabel: kk => "normal" === kk ? null : Qk(Sk[kk])
        })
      })
    }
    const ik = (0, rk.memo)((function(kk) {
      let {
        wire: Rk,
        startsAt: jk,
        variation: rk
      } = kk;
      const {
        t: Yk
      } = (0, Gk.D)(), [, Qk, , wk, Tk, ck, yk, Uk, Ak] = Rk;
      return (0, pk.jsxs)(Nk.i, {
        waiting: "waiting" === Qk,
        startsAt: jk,
        children: ["tdm" === rk && (0, pk.jsxs)(pk.Fragment, {
          children: [(0, pk.jsx)(Nk.b, {
            label: Yk(lk.Blue),
            count: yk,
            cap: Uk,
            mine: "Blue" === Ak,
            style: dk("Blue", "tdm")
          }), (0, pk.jsx)(Nk.j, {
            onPad: "" !== Ak
          }), (0, pk.jsx)(Nk.b, {
            label: Yk(lk.Red),
            count: ck,
            cap: Uk,
            mine: "Red" === Ak,
            style: dk("Red", "tdm")
          })]
        }), "ffa" === rk && (0, pk.jsx)(Nk.e, {
          count: wk,
          max: Tk
        })]
      })
    }));
    var Vk = jk(21),
      sk = jk(1963),
      uk = jk(42042),
      Pk = jk(42278),
      mk = jk(2757),
      hk = jk(1606),
      gk = jk(66282);
    const ek = (0, rk.memo)((function(kk) {
      let {
        wire: Rk,
        endsAt: jk,
        leaderboard: Yk
      } = kk;
      const {
        t: Qk
      } = (0, Gk.D)(), {
        isTouchScreen: wk
      } = (0, Vk.p)(["isTouchScreen"]), [Tk, ck] = (0, rk.useState)(null), [yk, Uk] = (0, rk.useState)(null), {
        top: Ak
      } = (0, Pk.y)(yk, Tk, wk);
      (0, gk.b)(Tk, Ak);
      const [, , Ck, Ek, , Lk, Dk, bk, Bk, Ik, dk] = Rk, lk = Lk > 0 ? Qk("cubeWarfareHud:firstTo", {
        target: Lk
      }) : Qk("cubeWarfareHud:timeLeft");
      return (0, pk.jsxs)("div", {
        ref: ck,
        className: "CubeWarfareScoreBarContainer",
        style: null === Ak ? void 0 : {
          top: Ak
        },
        children: [(0, pk.jsxs)("div", {
          ref: Uk,
          className: "CubeWarfareScoreBar",
          children: ["tdm" === Ik[0] && (0, pk.jsx)(Mk, {
            myTeam: Dk,
            redScore: Ik[1],
            blueScore: Ik[2],
            leaderboard: Yk,
            target: "diamonds" === Ek ? Lk : 0,
            clock: (0, pk.jsx)(Ok, {
              endsAt: jk,
              label: lk
            })
          }), "ffa" === Ik[0] && (0, pk.jsx)(kR, {
            myTeam: Dk,
            myScore: Bk,
            myRank: Ik[1],
            playerCount: Ik[2],
            leader: Ik[3],
            second: Ik[4],
            spectating: bk,
            target: Lk,
            clock: (0, pk.jsx)(Ok, {
              endsAt: jk,
              label: lk
            })
          })]
        }), null !== dk && (0, pk.jsxs)(Wk, {
          children: [(0, pk.jsx)("span", {
            children: Qk("cubeWarfareHud:gungameKills", {
              kills: dk[0],
              target: Lk
            })
          }), "" !== dk[2] && (0, pk.jsxs)(pk.Fragment, {
            children: [(0, pk.jsx)("span", {
              "aria-hidden": !0,
              children: "\xb7"
            }), (0, pk.jsx)("span", {
              children: Qk("cubeWarfareHud:nextWeapon")
            }), (0, pk.jsx)("span", {
              className: "CubeWarfareScoreLineItem",
              children: (0, pk.jsx)(mk.c, {
                itemName: dk[2],
                amount: 0,
                gunTransform: "none"
              })
            })]
          })]
        }), null === dk && "diamonds" === Ek && (0, pk.jsxs)(Wk, {
          children: [(0, pk.jsx)("span", {
            className: "CubeWarfareScoreLineItem",
            children: (0, pk.jsx)(mk.c, {
              itemName: "Diamond",
              amount: 0
            })
          }), (0, pk.jsx)("span", {
            children: Qk("cubeWarfareHud:collectDiamonds")
          })]
        }), null === dk && "diamonds" !== Ek && "tdm" === Ck && !bk && (0, pk.jsxs)(Wk, {
          children: [(0, pk.jsx)("span", {
            children: Qk("cubeWarfareHud:yourScore")
          }), (0, pk.jsx)("b", {
            children: Bk
          })]
        })]
      })
    }));

    function Wk(kk) {
      let {
        children: Rk
      } = kk;
      return (0, pk.jsx)(hk.b, {
        level: 3,
        surface: "hud",
        className: "CubeWarfareScoreLine SmallTextBold",
        children: Rk
      })
    }

    function Ok(kk) {
      let {
        endsAt: Rk,
        label: jk
      } = kk;
      const rk = (0, Ek.h)(Rk);
      return (0, pk.jsxs)(hk.b, {
        level: 3,
        className: "CubeWarfareClock",
        children: [(0, pk.jsx)("div", {
          className: Ak()("CubeWarfareClockTime", {
            Urgent: rk < 60
          }),
          children: (0, Ek.c)(rk)
        }), (0, pk.jsx)("div", {
          className: "CubeWarfareClockLabel",
          children: jk
        })]
      })
    }

    function Mk(kk) {
      const {
        t: Rk
      } = (0, Gk.D)(), jk = Rk => kk.leaderboard.filter((kk => kk[2] === Rk)), rk = {
        team: "Red",
        name: Rk(lk.Red),
        score: kk.redScore,
        members: jk("Red")
      }, Yk = {
        team: "Blue",
        name: Rk(lk.Blue),
        score: kk.blueScore,
        members: jk("Blue")
      }, [Qk, wk] = "Blue" === kk.myTeam ? [Yk, rk] : [rk, Yk], Tk = (jk, rk) => (0, pk.jsxs)(hk.b, {
        level: 3,
        surface: "hud",
        className: Ak()("CubeWarfareSide", rk, `Team-${jk.team}`, {
          Mine: jk.team === kk.myTeam
        }),
        style: dk(jk.team, "tdm"),
        children: [jk.team === kk.myTeam && (0, pk.jsx)("span", {
          className: "CubeWarfareYouTag",
          children: Rk("shootingOverlays:you")
        }), (0, pk.jsx)("div", {
          className: "CubeWarfareHeads",
          children: jk.members.map((kk => {
            let [Rk, , , , , , jk] = kk;
            return (0, pk.jsx)("span", {
              className: Ak()("CubeWarfareHead", {
                Dead: !jk
              }),
              children: (0, pk.jsx)(Dk.d, {
                playerId: Rk
              })
            }, Rk)
          }))
        }), (0, pk.jsxs)("div", {
          className: "CubeWarfareSideText",
          children: [(0, pk.jsx)("div", {
            className: "CubeWarfareSideName",
            children: (0, pk.jsx)("span", {
              className: "CubeWarfareSideLabel",
              children: jk.name
            })
          }), (0, pk.jsx)("div", {
            className: "CubeWarfareSideScore SmallTextBold",
            children: jk.score
          })]
        }), (0, pk.jsx)(RR, {
          score: jk.score,
          target: kk.target
        })]
      });
      return (0, pk.jsxs)(pk.Fragment, {
        children: [Tk(Qk, "Left"), kk.clock, Tk(wk, "Right")]
      })
    }

    function kR(kk) {
      var Rk;
      const {
        t: jk
      } = (0, Gk.D)(), rk = (0, Dk.r)(), Yk = null !== (Rk = kk.second) && void 0 !== Rk ? Rk : kk.spectating || kk.playerCount > 1 ? kk.leader : null;
      return (0, pk.jsxs)(pk.Fragment, {
        children: [!kk.spectating && (0, pk.jsxs)(hk.b, {
          level: 3,
          surface: "hud",
          className: Ak()("CubeWarfareSide", "Left", "Mine", "Ffa"),
          style: {
            "--team": (0, bk.tb)(kk.myTeam)
          },
          children: [(0, pk.jsx)("span", {
            className: "CubeWarfareYouTag",
            children: jk("shootingOverlays:you")
          }), (0, pk.jsxs)("div", {
            className: "CubeWarfareSideText",
            children: [(0, pk.jsx)("div", {
              className: "CubeWarfareSideName",
              children: (0, pk.jsx)("span", {
                className: "CubeWarfareSideLabel",
                children: jk("cubeWarfareHud:rank", {
                  rank: kk.myRank
                })
              })
            }), (0, pk.jsx)("div", {
              className: "CubeWarfareSideScore SmallTextBold",
              children: kk.myScore
            })]
          }), (0, pk.jsx)(RR, {
            score: kk.myScore,
            target: kk.target
          })]
        }), kk.clock, null !== Yk && (0, pk.jsxs)(hk.b, {
          level: 3,
          surface: "hud",
          className: Ak()("CubeWarfareSide", "Right", "Ffa"),
          children: [(0, pk.jsxs)("div", {
            className: "CubeWarfareSideText",
            children: [(0, pk.jsxs)("div", {
              className: "CubeWarfareSideName",
              children: [(0, pk.jsx)("span", {
                className: "CubeWarfareSideLabel",
                children: null !== kk.second ? jk("cubeWarfareHud:second") : jk("cubeWarfareHud:leader")
              }), (0, pk.jsx)("span", {
                className: "CubeWarfareSideWho",
                children: rk(Yk[1])
              })]
            }), (0, pk.jsx)("div", {
              className: "CubeWarfareSideScore SmallTextBold",
              children: Yk[2]
            })]
          }), (0, pk.jsx)(RR, {
            score: Yk[2],
            target: kk.target
          })]
        })]
      })
    }

    function RR(kk) {
      let {
        score: Rk,
        target: jk
      } = kk;
      return (0, pk.jsx)("div", {
        className: Ak()("CubeWarfareStrip", {
          Progress: jk > 0
        }),
        children: jk > 0 && (0, pk.jsx)("i", {
          style: {
            transform: `scaleX(${Math.min(1,Rk/jk)})`
          }
        })
      })
    }
    var jR = jk(42236);
    const rR = (0, rk.memo)((function(kk) {
      let {
        wire: Rk
      } = kk;
      const {
        isTouchScreen: jk
      } = (0, Vk.p)(["isTouchScreen"]);
      return jk ? (0, pk.jsx)("div", {
        className: "CubeWarfarePerkColumnTouch",
        children: (0, pk.jsx)(YR, {
          wire: Rk,
          touch: !0
        })
      }) : (0, pk.jsx)(jR.f, {
        placement: "bottomLeft",
        children: (0, pk.jsx)(YR, {
          wire: Rk
        })
      })
    }));

    function YR(kk) {
      let {
        wire: Rk,
        touch: jk = !1
      } = kk;
      const {
        t: rk
      } = (0, Gk.D)(), Yk = Rk[11], Qk = Rk[12], wk = Qk.findIndex((kk => {
        let [, Rk] = kk;
        return Yk < Rk
      }));
      return (0, pk.jsxs)("div", {
        className: "CubeWarfarePerkColumn",
        children: [(0, pk.jsxs)("div", {
          className: "CubeWarfarePerkPoints SmallTextBold",
          children: [(0, pk.jsx)(Ck.e, {
            name: "crosshairs"
          }), Yk]
        }), Qk.map(((kk, Rk) => {
          let [Tk, ck, yk, Uk, Ek] = kk;
          const Gk = Yk >= ck,
            Lk = 0 === Rk ? 0 : Qk[Rk - 1][1],
            Dk = Gk ? 1 : Rk === wk ? Math.max(0, (Yk - Lk) / (ck - Lk)) : 0;
          return (0, pk.jsxs)("div", {
            className: Ak()("CubeWarfarePerk", {
              Active: Ek,
              Reached: Gk,
              Next: Rk === wk
            }),
            children: [(0, pk.jsxs)(hk.b, {
              level: 3,
              surface: "hud",
              className: "CubeWarfarePerkTile",
              children: [!Gk && (0, pk.jsx)("div", {
                className: "CubeWarfarePerkFill",
                style: {
                  transform: `scaleY(${Dk})`
                }
              }), (0, pk.jsx)(Ck.e, {
                name: Uk || "lock"
              })]
            }), (0, pk.jsxs)("div", {
              className: "CubeWarfarePerkText SmallTextBold",
              children: [(0, pk.jsx)("span", {
                className: "CubeWarfarePerkName",
                children: yk || rk("cubeWarfareHud:tier", {
                  tier: Tk
                })
              }), (0, pk.jsxs)("small", {
                children: [Gk && rk(Ek ? "cubeWarfareHud:active" : "cubeWarfareHud:noPerk"), !Gk && !jk && rk("cubeWarfareHud:toGo", {
                  count: ck - Yk
                }), !Gk && jk && (0, pk.jsxs)(pk.Fragment, {
                  children: [(0, pk.jsx)(Ck.e, {
                    name: "crosshairs"
                  }), " ", ck]
                })]
              })]
            })]
          }, Tk)
        }))]
      })
    }
    var QR = jk(66294);
    const wR = ["", "", "cubeWarfareHud:doubleKill", "cubeWarfareHud:tripleKill", "cubeWarfareHud:quadKill", "cubeWarfareHud:rampage"];

    function TR(kk) {
      let {
        store: Rk
      } = kk;
      const jk = AR((0, ak.g)(Rk, "kill"), 2500),
        rk = (0, Dk.r)();
      return jk ? (0, pk.jsx)(yR, {
        victimName: rk(jk.wire[2]),
        headshot: jk.wire[4],
        killsThisLife: jk.wire[5],
        gold: jk.wire[6]
      }, jk.seq) : null
    }

    function cR(kk) {
      let {
        store: Rk
      } = kk;
      const jk = AR((0, ak.g)(Rk, "tier"), 3500);
      return jk ? (0, pk.jsx)(UR, {
        tier: jk.wire[1],
        perk: jk.wire[2],
        icon: jk.wire[3]
      }, jk.seq) : null
    }

    function yR(kk) {
      let {
        victimName: Rk,
        headshot: jk,
        killsThisLife: rk,
        gold: Yk
      } = kk;
      const {
        t: Qk
      } = (0, Gk.D)(), wk = wR[Math.min(rk, wR.length - 1)];
      return (0, pk.jsxs)("div", {
        className: "CubeWarfareKillPop",
        children: [wk && (0, pk.jsx)("div", {
          className: "CubeWarfareMultiKill SmallTextBold",
          children: Qk(wk)
        }), (0, pk.jsxs)(hk.b, {
          level: 3,
          surface: "hud",
          className: "CubeWarfareKillLine SmallTextBold",
          children: [(0, pk.jsx)("span", {
            className: "CubeWarfareKillTag",
            children: Qk("cubeWarfareHud:eliminated")
          }), (0, pk.jsx)("span", {
            className: "CubeWarfareKillName",
            children: Rk
          })]
        }), (0, pk.jsxs)("div", {
          className: "CubeWarfareKillRewards",
          children: [Yk > 0 && (0, pk.jsxs)(hk.b, {
            as: "span",
            level: 3,
            surface: "hud",
            className: "CubeWarfareReward Gold SmallTextBold",
            children: [`+${Yk}`, (0, pk.jsx)(Ck.e, {
              name: "coins",
              className: "CubeWarfareCoin"
            })]
          }), jk && (0, pk.jsxs)(hk.b, {
            as: "span",
            level: 3,
            surface: "hud",
            className: "CubeWarfareReward Headshot SmallTextBold",
            children: [(0, pk.jsx)(Ck.e, {
              name: "crosshairs"
            }), Qk("shootingOverlays:headshot")]
          })]
        })]
      })
    }

    function UR(kk) {
      let {
        tier: Rk,
        perk: jk,
        icon: rk
      } = kk;
      const {
        t: Yk
      } = (0, Gk.D)();
      return (0, pk.jsxs)(hk.b, {
        level: 3,
        surface: "hud",
        className: "CubeWarfareTierBanner",
        children: [(0, pk.jsx)(hk.b, {
          level: 3,
          className: "CubeWarfareTierIcon",
          children: (0, pk.jsx)(Ck.e, {
            name: rk || "crosshairs"
          })
        }), (0, pk.jsxs)("div", {
          children: [(0, pk.jsx)("div", {
            className: "CubeWarfareTierTitle",
            children: Yk("cubeWarfareHud:tierReached", {
              tier: Rk
            })
          }), (0, pk.jsx)("div", {
            className: "CubeWarfareTierPerk SmallTextBold",
            children: jk ? Yk("cubeWarfareHud:perkActive", {
              perk: jk
            }) : Yk("cubeWarfareHud:noPerk")
          })]
        })]
      })
    }

    function AR(kk, Rk) {
      return (0, QR.e)(kk ? kk.at + Rk : 0), kk && performance.now() - kk.at < Rk ? kk : null
    }
    var CR = jk(4311);

    function ER() {
      var kk, Rk;
      const jk = null === (kk = (0, CR.i)("currencyAmounts")) || void 0 === kk || null === (Rk = kk.gold) || void 0 === Rk ? void 0 : Rk.amount,
        [Yk, Qk] = (0, rk.useState)(0),
        wk = (0, rk.useRef)(jk);
      return (0, rk.useEffect)((() => {
        void 0 !== jk && void 0 !== wk.current && jk > wk.current && Qk((kk => kk + 1)), wk.current = jk
      }), [jk]), void 0 === jk ? null : (0, pk.jsx)(jR.f, {
        placement: "statBars",
        children: (0, pk.jsxs)(hk.b, {
          level: 3,
          surface: "hud",
          className: Ak()("CubeWarfareWallet SmallTextBold", {
            Bump: Yk > 0
          }),
          children: [(0, pk.jsx)(Ck.e, {
            name: "coins",
            className: "CubeWarfareCoin"
          }), jk]
        }, Yk)
      })
    }

    function GR(kk) {
      let {
        endsAt: Rk
      } = kk;
      return 0 === Rk ? null : (0, pk.jsx)(DR, {
        endsAt: Rk
      }, Rk)
    }

    function LR(kk) {
      let {
        endsAt: Rk
      } = kk;
      return (0, QR.e)(Rk), Rk <= performance.now() ? null : (0, pk.jsx)("div", {
        className: "CubeWarfareProtectionEdge"
      })
    }

    function DR(kk) {
      let {
        endsAt: Rk
      } = kk;
      const {
        t: jk
      } = (0, Gk.D)(), [Yk] = (0, rk.useState)((() => Math.max(0, Rk - performance.now())));
      return (0, QR.e)(Rk), Rk <= performance.now() ? null : (0, pk.jsxs)(hk.b, {
        level: 3,
        surface: "hud",
        className: "CubeWarfareProtection",
        children: [(0, pk.jsx)(Ck.e, {
          name: "shield-halved",
          className: "CubeWarfareProtectionIcon"
        }), (0, pk.jsxs)("div", {
          className: "CubeWarfareProtectionText SmallTextBold",
          children: [jk("cubeWarfareHud:spawnProtected"), (0, pk.jsx)("small", {
            children: jk("cubeWarfareHud:spawnProtectedHint")
          })]
        }), (0, pk.jsx)("div", {
          className: "CubeWarfareProtectionDrain",
          style: {
            "--cubeWarfareDrainMs": `${Yk}ms`
          }
        })]
      })
    }
    var bR = jk(66286),
      BR = jk(2575);
    const IR = kk => {
      var Rk;
      const jk = null === (Rk = kk.attributes.customAttributes) || void 0 === Rk ? void 0 : Rk.shotsLeft;
      return "number" === typeof jk && kk.clipSize ? (0, pk.jsx)(dR, {
        item: kk,
        shotsLeft: jk,
        clipSize: kk.clipSize
      }) : null
    };

    function dR(kk) {
      let {
        item: Rk,
        shotsLeft: jk,
        clipSize: Yk
      } = kk;
      const {
        t: Qk
      } = (0, Gk.D)(), wk = function(kk, Rk, jk) {
        const [Yk, Qk] = (0, rk.useState)(null), wk = (0, rk.useRef)(kk), Tk = (0, rk.useRef)(0);
        return (0, sk.e)("middleScreenBarInitiate", (kk => {
          let {
            duration: jk
          } = kk;
          jk >= 400 && wk.current < Rk && Qk({
            key: ++Tk.current,
            ms: jk
          })
        })), (0, sk.e)("middleScreenBarRemove", (() => {
          Qk(null)
        })), (0, rk.useEffect)((() => {
          const Rk = kk > wk.current;
          wk.current = kk, Rk && Qk(null)
        }), [kk]), (0, rk.useEffect)((() => {
          Qk(null)
        }), [jk]), (0, rk.useEffect)((() => {
          if (!Yk) return;
          const kk = window.setTimeout((() => {
            Qk(null)
          }), Yk.ms);
          return () => {
            window.clearTimeout(kk)
          }
        }), [Yk]), Yk
      }(jk, Yk, Rk.instance), Tk = jk <= Math.ceil(.25 * Yk);
      return (0, pk.jsx)(jR.f, {
        placement: "statBars",
        children: (0, pk.jsxs)(hk.b, {
          level: 3,
          surface: "hud",
          className: Ak()("CubeWarfareAmmo", {
            Low: Tk,
            Reloading: null !== wk
          }),
          children: [null === wk && (0, pk.jsxs)(pk.Fragment, {
            children: [(0, pk.jsx)("span", {
              className: "CubeWarfareAmmoMag SmallTextBold",
              children: jk
            }), (0, pk.jsx)("span", {
              className: "CubeWarfareAmmoClip SmallTextBold",
              children: `/ ${Yk}`
            })]
          }), null !== wk && (0, pk.jsxs)("span", {
            className: "CubeWarfareAmmoReloading SmallTextBold",
            children: [Qk("cubeWarfareHud:reloading"), (0, pk.jsx)("i", {
              className: "CubeWarfareAmmoReloadBar",
              style: {
                "--cubeWarfareReloadMs": `${wk.ms}ms`
              }
            }, wk.key)]
          }), (0, pk.jsx)("span", {
            className: "CubeWarfareAmmoGun",
            children: (0, pk.jsx)(mk.c, {
              itemName: Rk.name,
              amount: 0,
              gunTransform: "none"
            })
          }), Tk && null === wk && (0, pk.jsx)(BR.e, {
            noaAction: "ReloadGun",
            className: "CubeWarfareAmmoKey",
            padHidesKey: !0
          })]
        })
      })
    }

    function lR(kk) {
      let {
        store: Rk
      } = kk;
      const jk = (0, ak.g)(Rk, "hud"),
        Yk = (0, ak.g)(Rk, "leaderboard"),
        Qk = (0, Dk.n)();
      ! function(kk) {
        (0, rk.useEffect)((() => {
          const Rk = (0, uk.u)({
              headshot: (Rk, jk) => {
                var rk;
                const Yk = performance.now(),
                  Qk = kk.get("killfeed").findLast((kk => {
                    let {
                      at: rk,
                      wire: Qk
                    } = kk;
                    return Qk[0] === Rk && Qk[1] === jk && Yk - rk < 3e3
                  }));
                return null !== (rk = null === Qk || void 0 === Qk ? void 0 : Qk.wire[3]) && void 0 !== rk && rk
              },
              streakLabel: kk => `\xd7${kk}`
            }),
            jk = (0, uk.r)(IR);
          return () => {
            Rk(), jk()
          }
        }), [kk])
      }(Rk);
      const wk = jk.wire;
      if (!wk || "match" !== wk[1] || Qk) return null;
      const Tk = !wk[7];
      return (0, pk.jsxs)("div", {
        className: "CubeWarfareHud",
        children: [(0, pk.jsx)(ek, {
          wire: wk,
          endsAt: jk.endsAt,
          leaderboard: Yk
        }), Tk && (0, pk.jsxs)(pk.Fragment, {
          children: [(0, pk.jsx)(rR, {
            wire: wk
          }), (0, pk.jsx)(SR, {
            store: Rk,
            protectionEndsAt: jk.spawnProtectionEndsAt
          }), (0, pk.jsx)(ER, {}), (0, pk.jsx)(LR, {
            endsAt: jk.spawnProtectionEndsAt
          })]
        })]
      })
    }

    function SR(kk) {
      let {
        store: Rk,
        protectionEndsAt: jk
      } = kk;
      const {
        isTouchScreen: rk
      } = (0, Vk.p)(["isTouchScreen"]), Yk = (0, sk.h)("aimingOverlay", "none"), Qk = (0, pk.jsx)(GR, {
        endsAt: jk
      }), wk = (0, pk.jsx)(cR, {
        store: Rk
      }), Tk = (0, pk.jsx)(TR, {
        store: Rk
      });
      if (!rk) return (0, pk.jsxs)(bR.e, {
        place: "OverHotbar",
        children: [Qk, wk, Tk]
      });
      const ck = "sniper" === Yk;
      return (0, pk.jsxs)(pk.Fragment, {
        children: [(0, pk.jsxs)(bR.e, {
          place: "AboveCrosshair",
          hidden: ck,
          children: [Qk, Tk]
        }), (0, pk.jsx)(bR.e, {
          place: "BelowCrosshair",
          hidden: ck,
          children: wk
        })]
      })
    }
    var qR = jk(66302),
      nR = jk(460),
      KR = jk(1386),
      aR = jk(1970),
      pR = jk(66311),
      zR = jk(66299);

    function FR(kk) {
      var Rk;
      let {
        store: jk,
        variation: rk,
        state: Yk
      } = kk;
      const {
        t: Qk
      } = (0, Gk.D)(), wk = (0, ak.g)(jk, "death"), Tk = (0, ak.g)(jk, "leaderboard"), ck = (0, Dk.r)(), yk = (0, zR.h)(wk, Yk.alive), [, Uk, Ak, Ek, Lk, bk, dk, lk, Sk] = null !== yk && void 0 !== yk ? yk : [], qk = "player" === Uk && "" !== Ak, nk = null === (Rk = Tk.find((kk => kk[0] === Ak))) || void 0 === Rk ? void 0 : Rk[2];
      return (0, pk.jsxs)("div", {
        className: "ShootingDeathCard MatchDeathCard",
        style: {
          "--team": qk && nk ? Ik(nk, rk) : void 0
        },
        children: [(0, pk.jsx)(pR.e, {
          killerId: qk && null !== Ak && void 0 !== Ak ? Ak : null,
          eyebrow: qk && Qk(`${Bk}killedBy`),
          title: qk ? ck(null !== Ek && void 0 !== Ek ? Ek : "") : Qk(HR(Uk)),
          detail: Lk && (0, pk.jsxs)(pk.Fragment, {
            children: [(0, pk.jsx)("span", {
              className: "ShootingDeathGun",
              children: (0, pk.jsx)(mk.c, {
                itemName: Lk,
                amount: 0,
                gunTransform: "none"
              })
            }), (0, pk.jsx)("span", {
              children: Lk
            }), bk && (0, pk.jsxs)("span", {
              className: "ShootingDeathHeadshot",
              children: [(0, pk.jsx)(Ck.e, {
                name: "crosshairs"
              }), " ", Qk(`${Bk}headshot`)]
            })]
          }),
          state: Yk
        }), yk && (0, pk.jsxs)("div", {
          className: "ShootingDeathLife",
          children: [(0, pk.jsx)(Dk.k, {
            surface: "card",
            value: String(dk),
            label: Qk(`${Bk}killsThisLife`)
          }), (0, pk.jsx)(Dk.k, {
            surface: "card",
            icon: (0, pk.jsx)(Ck.e, {
              name: "crosshairs"
            }),
            value: String(lk),
            label: Qk(`${Bk}streakPoints`)
          }), (0, pk.jsx)(Dk.k, {
            surface: "card",
            icon: (0, pk.jsx)(Ck.e, {
              name: "coins"
            }),
            value: `+${Sk}`,
            label: Qk(`${Bk}goldEarned`),
            gold: !0
          })]
        }), (0, pk.jsxs)("div", {
          className: "ShootingDeathActions",
          children: [(0, pk.jsx)(aR.d, {
            className: "ShootingDeathLoadout",
            onClick: () => {
              KR.g.openPage(nR.r.SHOP)
            },
            touchPressOn: "pointerup",
            children: (0, pk.jsxs)("span", {
              className: "ShootingDeathLoadoutText",
              children: [Qk(`${Bk}changeLoadout`), (0, pk.jsx)(BR.e, {
                noaAction: "OpenShop",
                padHidesKey: !0
              })]
            })
          }), (0, pk.jsx)("div", {
            className: "ShootingDeathStatus FullyFancyText",
            children: Yk.status
          })]
        })]
      })
    }

    function HR(kk) {
      switch (kk) {
        case "self":
          return `${Bk}diedSelf`;
        case "void":
          return `${Bk}diedVoid`;
        default:
          return "respawnPage:youDied"
      }
    }
    var ZR = jk(2663);
    const oR = [1, 0, 2],
      tR = [`${Bk}place1`, `${Bk}place2`, `${Bk}place3`],
      XR = [`${Bk}place1Short`, `${Bk}place2Short`, `${Bk}place3Short`],
      xR = {
        streak: `${Bk}reasonTimeUp_streak`,
        diamonds: `${Bk}reasonTimeUp_diamonds`,
        kills: `${Bk}reasonTimeUp_kills`
      },
      JR = {
        streak: null,
        diamonds: `${Bk}reasonTarget_diamonds`,
        kills: `${Bk}reasonTarget_kills`
      };

    function NR(kk) {
      let {
        store: Rk
      } = kk;
      const jk = (0, ak.g)(Rk, "roundEnd"),
        rk = (0, ak.g)(Rk, "hud").wire,
        Yk = (0, ZR.i)("localPlayerAlive"),
        Qk = (0, Ek.h)(jk.lobbyAt),
        wk = (0, Dk.n)();
      return "roundEnd" !== jk.wire[0] || !rk || !Yk || Qk <= 0 || wk ? null : (0, pk.jsx)(vR, {
        wire: jk.wire,
        hud: rk,
        lobbyAt: jk.lobbyAt,
        secondsLeft: Qk
      }, jk.lobbyAt)
    }
    const vR = (0, rk.memo)((function(kk) {
      let {
        wire: Rk,
        hud: jk,
        lobbyAt: Yk,
        secondsLeft: Qk
      } = kk;
      const {
        t: wk
      } = (0, Gk.D)(), [Tk] = (0, rk.useState)((() => Math.max(0, Yk - performance.now()))), ck = (0, Dk.r)(), [, yk, Uk, Ek, , Lk, bk, Ik, Sk, qk, , nk, ak, zk, Fk, Hk, Zk, tk] = Rk, [, , Xk, xk, , Jk, Nk, vk] = jk, fk = "tdm" === Xk, ik = kk => kk === Nk ? wk(`${Bk}teamYours`, {
        team: wk(lk[kk])
      }) : wk(lk[kk]);
      return (0, pk.jsxs)("div", {
        className: Ak()("ShootingResults", "win" === yk ? "Won" : "Lost"),
        style: {
          "--lobbyMs": `${tk}ms`,
          "--lobbyElapsedMs": `${Math.max(0,tk-Tk)}ms`
        },
        children: [(0, pk.jsx)(Dk.h, {
          children: fR(wk, Rk, fk, vk, ck)
        }), (0, pk.jsxs)("div", {
          className: "ShootingResultsScore FullyFancyText",
          children: [fk && (0, pk.jsxs)(pk.Fragment, {
            children: [(0, pk.jsx)("span", {
              className: "ShootingResultsTeam",
              children: ik("Red")
            }), (0, pk.jsx)("b", {
              style: dk("Red", "tdm"),
              children: Ik
            }), (0, pk.jsx)("span", {
              className: "ShootingResultsDash",
              children: "\u2013"
            }), (0, pk.jsx)("b", {
              style: dk("Blue", "tdm"),
              children: Sk
            }), (0, pk.jsx)("span", {
              className: "ShootingResultsTeam",
              children: ik("Blue")
            })]
          }), !fk && ("win" === yk || "" !== Lk) && (0, pk.jsxs)(pk.Fragment, {
            children: [(0, pk.jsx)("span", {
              className: "ShootingResultsTeam",
              children: "win" === yk ? wk(`${Bk}youWonWith`) : wk(`${Bk}playerWonWith`, {
                name: ck(Lk)
              })
            }), (0, pk.jsx)("b", {
              style: dk(Ek, "ffa"),
              children: qk
            })]
          })]
        }), (0, pk.jsx)("div", {
          className: "ShootingResultsWhy SmallTextBold",
          children: iR(wk, bk, fk, Kk(xk), Jk)
        }), nk.length > 0 && (0, pk.jsx)("div", {
          className: "ShootingResultsPodium",
          children: oR.filter((kk => kk < nk.length)).map((kk => (0, pk.jsx)(VR, {
            entry: nk[kk],
            place: kk,
            mvp: nk[kk][0] === ak,
            tdm: fk
          }, kk)))
        }), !vk && (0, pk.jsxs)("div", {
          className: "ShootingResultsYou",
          children: [(0, pk.jsx)(Dk.k, {
            surface: "hud",
            value: String(zk),
            label: wk(`${Bk}kills`)
          }), (0, pk.jsx)(Dk.k, {
            surface: "hud",
            value: String(Fk),
            label: wk(`${Bk}deaths`)
          }), (0, pk.jsx)(Dk.k, {
            surface: "hud",
            icon: (0, pk.jsx)(Ck.e, {
              name: "crosshairs"
            }),
            value: String(Hk),
            label: wk(`${Bk}bestStreak`)
          }), (0, pk.jsx)(Dk.k, {
            surface: "hud",
            icon: (0, pk.jsx)(Ck.e, {
              name: "coins"
            }),
            value: `+${Zk}`,
            label: wk(`${Bk}goldEarned`),
            gold: !0
          })]
        }), (0, pk.jsxs)("div", {
          className: "ShootingResultsNext SmallTextBold",
          children: [(0, pk.jsx)("span", {
            children: wk(`${Bk}backToLobby`, {
              seconds: String(Qk)
            })
          }), (0, pk.jsx)("span", {
            className: "ShootingResultsBar",
            children: (0, pk.jsx)("i", {})
          })]
        })]
      })
    }));

    function fR(kk, Rk, jk, rk, Yk) {
      const [, Qk, wk, Tk, , ck] = Rk;
      return rk && jk ? kk(`${Bk}teamWins`, {
        team: qk(Tk) ? kk(lk[Tk]) : Tk
      }) : rk ? "" === ck ? kk(`${Bk}matchOver`) : kk(`${Bk}playerWins`, {
        name: Yk(ck)
      }) : "win" === Qk ? kk(`${Bk}victory`) : jk || 0 === wk ? kk(`${Bk}defeat`) : wk <= tR.length ? kk(tR[wk - 1]) : kk(`${Bk}placeNth`, {
        place: String(wk)
      })
    }

    function iR(kk, Rk, jk, rk, Yk) {
      switch (Rk) {
        case "timeUp":
          return kk(xR[rk]);
        case "target": {
          const Rk = JR[rk];
          return Rk && Yk > 0 ? kk(Rk, {
            target: String(Yk)
          }) : kk(`${Bk}reasonTarget`)
        }
        case "lastTeam":
          return kk(jk ? `${Bk}reasonLastTeam` : `${Bk}reasonLastPlayer`)
      }
    }

    function VR(kk) {
      let {
        entry: Rk,
        place: jk,
        mvp: rk,
        tdm: Yk
      } = kk;
      const {
        t: Qk
      } = (0, Gk.D)(), wk = (0, Dk.r)(), [Tk, ck, yk, Uk, Ek] = Rk, Lk = (0, Dk.l)();
      return (0, pk.jsxs)(hk.b, {
        level: 3,
        surface: "page",
        className: Ak()("ShootingPodiumCard", `Place${jk+1}`, {
          Mvp: rk,
          Mine: Tk === Lk,
          Team: Yk
        }),
        style: Yk ? dk(yk, "tdm") : void 0,
        children: [rk && (0, pk.jsx)("span", {
          className: "ShootingPodiumCrown",
          children: (0, pk.jsx)(Ck.e, {
            name: "crown"
          })
        }), (0, pk.jsx)("div", {
          className: "ShootingPodiumHead",
          children: (0, pk.jsx)(Dk.d, {
            playerId: Tk
          })
        }), (0, pk.jsxs)("div", {
          className: "ShootingPodiumPlace SmallTextBold",
          children: [Qk(XR[jk]), rk && ` \xb7 ${Qk(`${Bk}mvp`)}`]
        }), (0, pk.jsx)("div", {
          className: "ShootingPodiumName SmallTextBold",
          children: wk(ck)
        }), (0, pk.jsx)("div", {
          className: "ShootingPodiumStats SmallTextBold",
          children: Qk(`${Bk}podiumStats`, {
            kills: String(Uk),
            score: String(Ek)
          })
        })]
      })
    }

    function sR(kk) {
      var Rk, jk;
      let {
        store: Yk,
        variation: Qk
      } = kk;
      const Tk = "lobby" !== (null !== (Rk = null === (jk = (0, ak.g)(Yk, "hud").wire) || void 0 === jk ? void 0 : jk[1]) && void 0 !== Rk ? Rk : "lobby");
      return (0, qR.c)(Tk), (0, rk.useEffect)((() => (0, wk.S)((kk => (0, pk.jsx)(FR, {
        store: Yk,
        variation: Qk,
        state: kk
      })))), [Yk, Qk]), (0, pk.jsx)(NR, {
        store: Yk
      })
    }

    function uR(kk) {
      return (0, pk.jsxs)(pk.Fragment, {
        children: [(0, pk.jsx)(lR, {
          ...kk
        }), (0, pk.jsx)(sR, {
          ...kk
        }), (0, pk.jsx)(fk, {
          ...kk
        })]
      })
    }
    const PR = "CubeWarfareUi",
      mR = "CubeWarfareFfa",
      hR = function(kk, Rk, jk, Qk) {
        let {
          localPlayerId: Uk
        } = Qk;
        const Ak = new xk,
          Ck = "tdm" === jk ? "tdm" : "ffa";
        let Ek = null,
          Gk = null,
          Lk = null;
        return {
          onCreate: kk => {
            document.body.classList.add(PR), document.body.classList.toggle(mR, "ffa" === Ck), Gk = new ck.d(kk, Uk), Lk = (0, yk.f)(kk), Ek = (0, wk.V)((0, rk.createElement)(rk.Fragment, null, (0, rk.createElement)(Tk.b, {
              controller: Gk
            }), (0, rk.createElement)(uR, {
              store: Ak,
              votes: Lk,
              variation: Ck
            })), {
              content: (0, rk.createElement)(Hk, {
                store: Ak,
                variation: Ck
              })
            })
          },
          onClose: () => {
            var kk, Rk, jk;
            document.body.classList.remove(PR, mR), null === (kk = Ek) || void 0 === kk || kk(), Ek = null, null === (Rk = Gk) || void 0 === Rk || Rk.dispose(), Gk = null, null === (jk = Lk) || void 0 === jk || jk.dispose(), Lk = null
          },
          onAfterRender: (kk, Rk) => {
            var jk;
            null === (jk = Gk) || void 0 === jk || jk.frame(Rk.cameraHeading)
          },
          onReceivedMessageFromServer: (kk, Rk) => {
            if (Ak.xA(kk, Rk), kk === Yk) {
              var jk;
              const kk = Ak.get("lobby").wire;
              null === (jk = Lk) || void 0 === jk || jk.onCards("lobby" === kk[0] ? kk[9] : [])
            }
          }
        }
      }
  },
  66549: (kk, Rk, jk) => {
    jk.d(Rk, {
      b: () => Qk
    });
    var rk = jk(76),
      Yk = jk(1413);
    const Qk = (0, rk.memo)((function(kk) {
      let {
        controller: Rk
      } = kk;
      return (0, Yk.jsxs)("div", {
        className: "DamageFeedback",
        ref: Rk.bindElement,
        children: [(0, Yk.jsx)("div", {
          className: "DamageFeedbackLow",
          children: (0, Yk.jsx)("div", {
            className: "DamageFeedbackShade"
          })
        }), (0, Yk.jsx)("div", {
          className: "DamageFeedbackArcs"
        })]
      })
    }))
  },
  66540: (kk, Rk, jk) => {
    jk.d(Rk, {
      d: () => yk
    });
    var rk = jk(4323),
      Yk = jk(29);
    const Qk = "DamageFeedbackArcsShown",
      wk = "DamageFeedbackLowShown",
      Tk = .45,
      ck = .2;
    class yk {
      constructor(kk, Rk) {
        let {
          arcs: jk = !0,
          edgeGlow: rk = !0,
          lowHealthShade: Qk = !0,
          enabled: wk = !0
        } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        this.api = kk, this.localPlayerId = Rk, this.root = null, this.lowLayer = null, this.arcLayer = null, this.arcs = [], this.flashes = [], this.lastHealthPool = null, this.lastDrop = {
          frac: 0,
          at: -1 / 0
        }, this.maxHealth = null, this.Mr = 1, this.dead = !1, this.enabled = void 0, this.parts = void 0, this.cameraHeading = 0, this.token = void 0, this.readHealth = NaN, this.readShield = NaN, this.readMaxHealth = NaN, this.readWatching = void 0, this.bindElement = kk => {
          var Rk, jk;
          this.clearHits(), this.root = kk, this.lowLayer = null !== (Rk = null === kk || void 0 === kk ? void 0 : kk.querySelector(".DamageFeedbackLow")) && void 0 !== Rk ? Rk : null, this.arcLayer = null !== (jk = null === kk || void 0 === kk ? void 0 : kk.querySelector(".DamageFeedbackArcs")) && void 0 !== jk ? jk : null, this.showRoot(), this.drawLow()
        }, this.parts = {
          arcs: jk,
          edgeGlow: rk,
          lowHealthShade: Qk
        }, this.enabled = wk, this.token = Yk.l.subscribe("damagedByOtherPlayer", (kk => {
          let {
            direction: Rk,
            er: jk
          } = kk;
          this.onHurt(Rk, jk)
        })), this.syncHealth(), this.showBodyClasses()
      }
      zK(kk) {
        kk !== this.enabled && (this.enabled = kk, this.showBodyClasses(), kk || this.clearHits(), this.showRoot())
      }
      frame(kk) {
        this.syncHealth(), this.cameraHeading = kk;
        for (const Rk of this.arcs) this.drawArcAngle(Rk)
      }
      dispose() {
        Yk.l.unsubscribe(this.token), this.clearHits(), document.body.classList.remove(Qk, wk)
      }
      showBodyClasses() {
        document.body.classList.toggle(Qk, this.enabled && this.parts.arcs), document.body.classList.toggle(wk, this.enabled && this.parts.lowHealthShade)
      }
      showRoot() {
        this.root && (this.root.style.display = this.enabled ? "" : "none")
      }
      syncHealth() {
        var kk;
        const Rk = this.api.getClientOption(this.localPlayerId, "_spectatorHud"),
          jk = null !== (kk = null === Rk || void 0 === Rk ? void 0 : Rk.watchingId) && void 0 !== kk ? kk : null;
        jk !== this.readWatching && (void 0 !== this.readWatching && (this.readHealth = NaN, this.lastHealthPool = null, this.lastDrop = {
          frac: 0,
          at: -1 / 0
        }, this.clearHits()), this.readWatching = jk);
        const Yk = (0, rk.f)(Rk, "_health", this.api.getClientOption(this.localPlayerId, "_health")),
          Qk = (0, rk.f)(Rk, "_shield", this.api.getClientOption(this.localPlayerId, "_shield")),
          wk = (0, rk.f)(Rk, "_totalMaxHealth", this.api.getClientOption(this.localPlayerId, "_totalMaxHealth"));
        if (Object.is(Yk, this.readHealth) && Object.is(Qk, this.readShield) && Object.is(wk, this.readMaxHealth)) return;
        if (this.readHealth = Yk, this.readShield = Qk, this.readMaxHealth = wk, null === Yk || void 0 === Yk || !wk) return this.lastHealthPool = null, this.maxHealth = null, this.Mr = 1, this.dead = !1, void this.drawLow();
        const Tk = Yk + (null !== Qk && void 0 !== Qk ? Qk : 0);
        if (null !== this.lastHealthPool && Tk < this.lastHealthPool) {
          const kk = performance.now(),
            Rk = (this.lastHealthPool - Tk) / wk;
          this.lastDrop = kk - this.lastDrop.at < 300 ? {
            frac: this.lastDrop.frac + Rk,
            at: this.lastDrop.at
          } : {
            frac: Rk,
            at: kk
          }
        }
        this.dead = Yk <= 0, this.dead && this.clearHits(), this.lastHealthPool = Tk, this.maxHealth = wk, this.Mr = Yk > 0 ? Yk / wk : 1, this.drawLow()
      }
      onHurt(kk, Rk) {
        if (this.syncHealth(), this.dead || !this.enabled) return;
        const jk = Math.min(1, this.takeDamageFrac(Rk) / .3);
        null !== kk && this.parts.arcs && this.showArc(kk, jk), this.parts.edgeGlow && this.flashEdge(null === kk ? null : kk - this.cameraHeading, .4 + .6 * jk)
      }
      takeDamageFrac(kk) {
        if (void 0 !== kk && this.maxHealth) return kk / this.maxHealth;
        if (performance.now() - this.lastDrop.at >= 300) return .12;
        const {
          frac: Rk
        } = this.lastDrop;
        return this.lastDrop = {
          frac: 0,
          at: -1 / 0
        }, Rk
      }
      drawLow() {
        if (!this.lowLayer || !this.parts.lowHealthShade) return;
        const kk = Ak((Tk - this.Mr) / .25),
          Rk = Ak((ck - this.Mr) / .15000000000000002),
          jk = this.Mr < Tk;
        this.lowLayer.classList.toggle("Active", jk), this.lowLayer.classList.toggle("Critical", this.Mr < ck), this.lowLayer.style.opacity = String(jk ? .55 + .3 * kk + .15 * Rk : 0)
      }
      showArc(kk, Rk) {
        var jk, rk;
        if (!this.arcLayer) return;
        let Yk = this.arcs.find((Rk => Uk(Rk.direction, kk) < .6));
        if (!Yk) {
          const Rk = document.createElement("div");
          Rk.className = "DamageFeedbackArc", Rk.appendChild(document.createElement("div")).className = "DamageFeedbackArcBand", this.arcLayer.appendChild(Rk), Yk = {
            element: Rk,
            direction: kk,
            drawnAngle: null,
            fade: null,
            pop: null
          }, this.arcs.push(Yk)
        }
        Yk.direction = kk, this.drawArcAngle(Yk);
        const Qk = Yk.fade ? Number(getComputedStyle(Yk.element).opacity) : 0;
        null === (jk = Yk.fade) || void 0 === jk || jk.cancel(), null === (rk = Yk.pop) || void 0 === rk || rk.cancel(), Yk.element.style.opacity = "1";
        const wk = Yk.element.animate([{
          opacity: Qk
        }, {
          opacity: 1
        }], 144);
        Yk.fade = wk, Yk.pop = Yk.element.animate([{
          scale: 1.1 + (1.16 - 1.1) * Rk
        }, {
          scale: 1
        }], {
          duration: 160,
          easing: "cubic-bezier(0.2, 0.7, 0.3, 1)"
        });
        const Tk = Yk;
        wk.onfinish = () => {
          if (Tk.fade !== wk) return;
          const kk = Tk.element.animate([{
            opacity: 1
          }, {
            opacity: 0
          }], {
            delay: 936,
            duration: 864,
            easing: "cubic-bezier(0.4, 0, 0.7, 1)",
            fill: "forwards"
          });
          kk.startTime = wk.startTime, Tk.fade = kk, kk.onfinish = () => {
            Tk.fade === kk && (Tk.element.remove(), Ck(this.arcs, Tk))
          }
        }
      }
      drawArcAngle(kk) {
        const Rk = kk.direction - this.cameraHeading;
        (null === kk.drawnAngle || Math.abs(Rk - kk.drawnAngle) > .005) && (kk.drawnAngle = Rk, kk.element.style.rotate = `${Rk}rad`)
      }
      flashEdge(kk, Rk) {
        var jk, rk, Yk;
        if (!this.root) return;
        let Qk = this.flashes.find((Rk => null === Rk.angle || null === kk ? Rk.angle === kk : Uk(Rk.angle, kk) < .5));
        if (!Qk) {
          const Rk = document.createElement("div");
          Rk.className = "DamageFeedbackFlash";
          const jk = Rk.appendChild(document.createElement("div"));
          jk.className = "DamageFeedbackFlashGlow", this.root.insertBefore(Rk, this.arcLayer), Qk = {
            element: Rk,
            glow: jk,
            angle: kk,
            level: 0,
            animation: null
          }, this.flashes.push(Qk)
        }
        const wk = null === (jk = Qk.animation) || void 0 === jk || null === (rk = jk.effect) || void 0 === rk ? void 0 : rk.getComputedTiming().progress,
          Tk = null === wk || void 0 === wk ? 0 : Qk.level * (1 - wk);
        Qk.level = Math.min(1, Math.max(Rk, Tk + .6 * Rk)), Qk.angle = kk;
        const {
          x: ck,
          y: yk,
          rx: Ak,
          ry: Ek
        } = function(kk, Rk) {
          const jk = window.innerWidth,
            rk = window.innerHeight;
          if (null === kk) return {
            x: jk / 2,
            y: rk / 2,
            rx: 0,
            ry: 0
          };
          const Yk = Math.sin(kk),
            Qk = -Math.cos(kk),
            wk = jk / 2 / Math.max(1e-6, Math.abs(Yk)),
            Tk = rk / 2 / Math.max(1e-6, Math.abs(Qk)),
            ck = Math.min(wk, Tk),
            yk = Math.round(jk / 2 + Yk * ck),
            Uk = Math.round(rk / 2 + Qk * ck),
            Ak = rk / 100 * (.85 + .25 * Rk),
            Ck = wk <= Tk,
            Ek = Math.round((Ck ? 30 : 74) * Ak),
            Gk = Math.round((Ck ? 58 : 26) * Ak);
          return {
            x: yk,
            y: Uk,
            rx: Ek,
            ry: Gk
          }
        }(kk, Qk.level), {
          style: Gk
        } = Qk.glow;
        Qk.glow.classList.toggle("Everywhere", null === kk), Gk.setProperty("--glowX", `${ck}px`), Gk.setProperty("--glowY", `${yk}px`), Gk.setProperty("--glowRx", `${Ak}px`), Gk.setProperty("--glowRy", `${Ek}px`), Qk.element.style.transformOrigin = `${ck}px ${yk}px`, null === (Yk = Qk.animation) || void 0 === Yk || Yk.cancel();
        const Lk = Qk.element.animate([{
          opacity: 0,
          scale: .82,
          easing: "cubic-bezier(0.2, 0.8, 0.3, 1)"
        }, {
          opacity: Qk.level,
          scale: 1,
          offset: .12,
          easing: "linear"
        }, {
          opacity: .8 * Qk.level,
          offset: .38,
          easing: "cubic-bezier(0.4, 0, 0.7, 1)"
        }, {
          opacity: 0,
          scale: .92
        }], {
          duration: 520 + 180 * Qk.level
        });
        Qk.animation = Lk;
        const Dk = Qk;
        Lk.onfinish = () => {
          Dk.animation === Lk && (Dk.element.remove(), Ck(this.flashes, Dk))
        }
      }
      clearHits() {
        for (const rk of this.arcs) {
          var kk, Rk;
          null === (kk = rk.fade) || void 0 === kk || kk.cancel(), rk.fade = null, null === (Rk = rk.pop) || void 0 === Rk || Rk.cancel(), rk.element.remove()
        }
        this.arcs.length = 0;
        for (const rk of this.flashes) {
          var jk;
          null === (jk = rk.animation) || void 0 === jk || jk.cancel(), rk.element.remove()
        }
        this.flashes.length = 0
      }
    }

    function Uk(kk, Rk) {
      return Math.abs(Math.atan2(Math.sin(kk - Rk), Math.cos(kk - Rk)))
    }

    function Ak(kk) {
      return Math.max(0, Math.min(1, kk))
    }

    function Ck(kk, Rk) {
      const jk = kk.indexOf(Rk); - 1 !== jk && kk.splice(jk, 1)
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);