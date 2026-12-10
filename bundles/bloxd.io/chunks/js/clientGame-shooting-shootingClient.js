export const id = 32;
export const ids = [32];
export const modules = {
  64733: (ff, tf, If) => {
    If.r(tf), If.d(tf, {
      default: () => Mt
    });
    var bf = If(77);
    const ef = "shootingLobby",
      Lf = {
        Red: "#fc6464",
        Blue: "#4f94f1"
      };
    var nf = If(3982),
      Ef = If(64523),
      af = If(64515),
      df = If(64164),
      sf = If(1293),
      Df = If.n(sf),
      zf = If(1686),
      uf = If(40519),
      Xf = If(1379),
      of = If(64178),
      Cf = If(64183),
      wf = If(452);
    const Uf = "shootingOverlays:";

    function Jf(ff, tf) {
      var If;
      return "tdm" === tf && kf(ff) ? Lf[ff] : null !== (If = (0, wf.qb)(ff)) && void 0 !== If ? If : "#ffffff"
    }

    function rf(ff, tf) {
      return {
        "--team": Jf(ff, tf)
      }
    }
    const Tf = {
        Red: `${Uf}teamRed`,
        Blue: `${Uf}teamBlue`
      },
      Of = {
        diamonds: `${Uf}mutation_diamonds`,
        explosives: `${Uf}mutation_explosives`,
        gungame: `${Uf}mutation_gungame`
      };

    function kf(ff) {
      return Object.hasOwn(Lf, ff)
    }
    const Kf = {
      normal: "streak",
      explosives: "streak",
      diamonds: "diamonds",
      gungame: "kills"
    };

    function lf(ff) {
      return Kf[ff]
    }
    var Bf = If(64185),
      Qf = If(1474);
    const Yf = ["Red", "Blue"],
      Af = {
        streak: `${Uf}scoreIs_streak`,
        diamonds: `${Uf}scoreIs_diamonds`,
        kills: `${Uf}scoreIs_kills`
      };

    function Sf(ff) {
      var tf;
      let {
        store: If,
        variation: bf
      } = ff;
      const {
        t: ef
      } = (0, Xf.B)(), Lf = (0, Bf.f)(If, "leaderboard"), nf = (0, Bf.f)(If, "hud"), [, Ef = "lobby", , af = "normal", , , df = "", , , sf = null] = null !== (tf = nf.wire) && void 0 !== tf ? tf : [], wf = (0, uf.f)("match" === Ef ? nf.endsAt : 0), Jf = (0, Cf.m)(), rf = "tdm" === bf, kf = "normal" === af ? null : Of[af], Kf = "Blue" === df ? [...Yf].reverse() : Yf, Sf = ff => "tdm" !== (null === sf || void 0 === sf ? void 0 : sf[0]) ? 0 : "Red" === ff ? sf[1] : sf[2];
      return (0, Qf.jsxs)(of.i, {
        titleId: "shootingBoardTitle",
        title: ef(rf ? `${Uf}teamDeathmatch` : `${Uf}freeForAll`),
        className: Df()({
          ShootingBoardFfa: !rf
        }),
        meta: (0, Qf.jsxs)(Qf.Fragment, {
          children: [kf && (0, Qf.jsx)("span", {
            children: ef(kf)
          }), "match" === Ef && (0, Qf.jsxs)("span", {
            children: [(0, Qf.jsx)(zf.b, {
              name: "stopwatch"
            }), " ", (0, uf.b)(wf)]
          })]
        }),
        footer: (0, Qf.jsxs)(Qf.Fragment, {
          children: [(0, Qf.jsx)("span", {
            children: ef(Af[lf(af)])
          }), (0, Qf.jsx)("span", {
            children: ef(`${Uf}kdLegend`)
          })]
        }),
        children: [rf && Kf.map((ff => (0, Qf.jsx)(Vf, {
          title: ef(Tf[ff]),
          team: {
            id: ff,
            score: Sf(ff),
            mine: ff === df
          },
          rows: Lf.filter((tf => tf[2] === ff)),
          localId: Jf
        }, ff))), !rf && (0, Qf.jsx)(Vf, {
          title: ef(`${Uf}players`),
          team: null,
          rows: Lf,
          localId: Jf
        })]
      })
    }

    function Vf(ff) {
      let {
        title: tf,
        team: If,
        rows: bf,
        localId: ef
      } = ff;
      const {
        t: Lf
      } = (0, Xf.B)(), nf = (0, Cf.t)(), Ef = [{
        key: "name",
        header: (0, Qf.jsxs)("span", {
          className: "MatchBoardTeam",
          children: [(0, Qf.jsxs)("span", {
            children: [tf, (null === If || void 0 === If ? void 0 : If.mine) && (0, Qf.jsxs)("span", {
              className: "MatchBoardYou",
              children: [" \xb7 ", Lf(`${Uf}you`)]
            })]
          }), If && (0, Qf.jsx)("b", {
            children: If.score
          })]
        })
      }, {
        key: "kills",
        header: (0, Qf.jsx)("abbr", {
          title: Lf(`${Uf}kills`),
          children: Lf(`${Uf}killsShort`)
        })
      }, {
        key: "deaths",
        header: (0, Qf.jsx)("abbr", {
          title: Lf(`${Uf}deaths`),
          children: Lf(`${Uf}deathsShort`)
        })
      }, {
        key: "score",
        header: Lf(`${Uf}score`)
      }];
      return (0, Qf.jsx)(of.g, {
        columns: Ef,
        teamStyle: If ? rf(If.id, "tdm") : void 0,
        rows: bf,
        getRowKey: ff => ff[0],
        renderRow: (ff, tf) => {
          const [bf, Lf, Ef, af, df, sf, zf] = ff, uf = tf + 1;
          return (0, Qf.jsx)(of.d, {
            playerId: bf,
            name: nf(Lf),
            mine: bf === ef,
            dead: !zf,
            style: If ? void 0 : rf(Ef, "ffa"),
            lead: !If && (0, Qf.jsx)("span", {
              className: Df()("ShootingBoardPlace", `Place${uf}`),
              children: uf
            }),
            values: [af, df, sf]
          })
        }
      })
    }
    var jf = If(64191);

    function Rf(ff) {
      return `shooting:${ff}`
    }
    class Pf extends Bf.b {
      constructor() {
        super(Rf, {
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
      Fs(ff, tf) {
        switch (ff) {
          case "shootingHud":
            return this.receiveHud(tf), !0;
          case ef: {
            const ff = tf;
            return this.set("lobby", {
              wire: ff,
              startsAt: "lobby" === ff[0] ? (0, jf.c)(ff[2], this.get("lobby").startsAt) : 0
            }), !0
          }
          case "shootingRoundEnd": {
            const ff = tf;
            return this.set("roundEnd", {
              wire: ff,
              lobbyAt: "roundEnd" === ff[0] ? performance.now() + ff[17] : 0
            }), !0
          }
          case "shootingLeaderboard":
            return this.set("leaderboard", tf), !0;
          case "shootingKillfeed":
            return this.set("killfeed", [...this.get("killfeed").slice(-11), this.entry(tf)]), !0;
          case "shootingEvent":
            return this.receiveEvent(tf), !0;
          default:
            return !1
        }
      }
      receiveHud(ff) {
        var tf;
        const If = this.get("hud"),
          bf = (null === (tf = If.wire) || void 0 === tf ? void 0 : tf[1]) === ff[1];
        If.wire && !bf && (this.set("kill", null), this.set("tier", null), this.set("death", null)), this.set("hud", {
          wire: ff,
          endsAt: (0, jf.c)(ff[4], bf ? If.endsAt : 0),
          spawnProtectionEndsAt: 0 === ff[13] ? 0 : (0, jf.c)(ff[13], If.spawnProtectionEndsAt)
        })
      }
      receiveEvent(ff) {
        switch (ff[0]) {
          case "kill":
            this.set("kill", this.entry(ff));
            break;
          case "tier":
            this.set("tier", this.entry(ff));
            break;
          case "death":
            this.set("death", this.entry(ff))
        }
      }
    }
    var yf = If(64197),
      mf = If(64206),
      hf = If(64208);

    function vf(ff) {
      var tf;
      let {
        store: If,
        votes: bf,
        variation: ef
      } = ff;
      const {
        t: Lf
      } = (0, Xf.B)(), nf = (0, Bf.f)(If, "lobby");
      if ("lobby" !== nf.wire[0]) return null;
      const Ef = nf.wire;
      return (0, Qf.jsx)(yf.b, {
        status: (0, Qf.jsx)(Nf, {
          wire: Ef,
          startsAt: nf.startsAt,
          variation: ef
        }),
        cards: Ef[9].length > 0 && (0, Qf.jsx)(hf.c, {
          maps: Ef[9],
          myVoteWeight: null !== (tf = Ef[10]) && void 0 !== tf ? tf : 1,
          mapAdd: Ef[11],
          votes: bf,
          imageDir: "shooting",
          mutationLabel: ff => "normal" === ff ? null : Lf(Of[ff])
        })
      })
    }
    const Nf = (0, bf.memo)((function(ff) {
      let {
        wire: tf,
        startsAt: If,
        variation: bf
      } = ff;
      const {
        t: ef
      } = (0, Xf.B)(), [, Lf, , nf, Ef, af, df, sf, Df] = tf;
      return (0, Qf.jsxs)(mf.l, {
        waiting: "waiting" === Lf,
        startsAt: If,
        children: ["tdm" === bf && (0, Qf.jsxs)(Qf.Fragment, {
          children: [(0, Qf.jsx)(mf.e, {
            label: ef(Tf.Blue),
            count: df,
            cap: sf,
            mine: "Blue" === Df,
            style: rf("Blue", "tdm")
          }), (0, Qf.jsx)(mf.p, {
            onPad: "" !== Df
          }), (0, Qf.jsx)(mf.e, {
            label: ef(Tf.Red),
            count: af,
            cap: sf,
            mine: "Red" === Df,
            style: rf("Red", "tdm")
          })]
        }), "ffa" === bf && (0, Qf.jsx)(mf.i, {
          count: nf,
          max: Ef
        })]
      })
    }));
    var Gf = If(22),
      Zf = If(1761),
      xf = If(40323),
      Mf = If(37571),
      Wf = If(2535),
      qf = If(64214);
    const gf = (0, bf.memo)((function(ff) {
      let {
        wire: tf,
        endsAt: If,
        leaderboard: ef
      } = ff;
      const {
        t: Lf
      } = (0, Xf.B)(), {
        isTouchScreen: nf
      } = (0, Gf.m)(["isTouchScreen"]), [Ef, af] = (0, bf.useState)(null), [df, sf] = (0, bf.useState)(null), {
        top: Df
      } = (0, Mf.G)(df, Ef, nf);
      (0, qf.d)(Ef, Df);
      const [, , zf, uf, , of, Cf, wf, Uf, Jf, rf] = tf, Tf = of > 0 ? Lf("cubeWarfareHud:firstTo", {
        target: of
      }) : Lf("cubeWarfareHud:timeLeft");
      return (0, Qf.jsxs)("div", {
        ref: af,
        className: "CubeWarfareScoreBarContainer",
        style: null === Df ? void 0 : {
          top: Df
        },
        children: [(0, Qf.jsxs)("div", {
          ref: sf,
          className: "CubeWarfareScoreBar",
          children: ["tdm" === Jf[0] && (0, Qf.jsx)(Ff, {
            myTeam: Cf,
            redScore: Jf[1],
            blueScore: Jf[2],
            leaderboard: ef,
            target: "diamonds" === uf ? of : 0,
            clock: (0, Qf.jsx)(pf, {
              endsAt: If,
              label: Tf
            })
          }), "ffa" === Jf[0] && (0, Qf.jsx)(Hf, {
            myTeam: Cf,
            myScore: Uf,
            myRank: Jf[1],
            playerCount: Jf[2],
            leader: Jf[3],
            second: Jf[4],
            spectating: wf,
            target: of,
            clock: (0, Qf.jsx)(pf, {
              endsAt: If,
              label: Tf
            })
          })]
        }), null !== rf && (0, Qf.jsxs)("div", {
          className: "CubeWarfareScoreLine SmallTextBold",
          children: [(0, Qf.jsx)("span", {
            children: Lf("cubeWarfareHud:gungameKills", {
              kills: rf[0],
              target: of
            })
          }), "" !== rf[2] && (0, Qf.jsxs)(Qf.Fragment, {
            children: [(0, Qf.jsx)("span", {
              "aria-hidden": !0,
              children: "\xb7"
            }), (0, Qf.jsx)("span", {
              children: Lf("cubeWarfareHud:nextWeapon")
            }), (0, Qf.jsx)("span", {
              className: "CubeWarfareScoreLineItem",
              children: (0, Qf.jsx)(Wf.c, {
                itemName: rf[2],
                amount: 0,
                gunTransform: "none"
              })
            })]
          })]
        }), null === rf && "diamonds" === uf && (0, Qf.jsxs)("div", {
          className: "CubeWarfareScoreLine SmallTextBold",
          children: [(0, Qf.jsx)("span", {
            className: "CubeWarfareScoreLineItem",
            children: (0, Qf.jsx)(Wf.c, {
              itemName: "Diamond",
              amount: 0
            })
          }), (0, Qf.jsx)("span", {
            children: Lf("cubeWarfareHud:collectDiamonds")
          })]
        }), null === rf && "diamonds" !== uf && "tdm" === zf && !wf && (0, Qf.jsxs)("div", {
          className: "CubeWarfareScoreLine SmallTextBold",
          children: [(0, Qf.jsx)("span", {
            children: Lf("cubeWarfareHud:yourScore")
          }), (0, Qf.jsx)("b", {
            children: Uf
          })]
        })]
      })
    }));

    function pf(ff) {
      let {
        endsAt: tf,
        label: If
      } = ff;
      const bf = (0, uf.f)(tf);
      return (0, Qf.jsxs)("div", {
        className: "CubeWarfareClock",
        children: [(0, Qf.jsx)("div", {
          className: Df()("CubeWarfareClockTime", {
            Urgent: bf < 60
          }),
          children: (0, uf.b)(bf)
        }), (0, Qf.jsx)("div", {
          className: "CubeWarfareClockLabel",
          children: If
        })]
      })
    }

    function Ff(ff) {
      const {
        t: tf
      } = (0, Xf.B)(), If = tf => ff.leaderboard.filter((ff => ff[2] === tf)), bf = {
        team: "Red",
        name: tf(Tf.Red),
        score: ff.redScore,
        members: If("Red")
      }, ef = {
        team: "Blue",
        name: tf(Tf.Blue),
        score: ff.blueScore,
        members: If("Blue")
      }, [Lf, nf] = "Blue" === ff.myTeam ? [ef, bf] : [bf, ef], Ef = (If, bf) => (0, Qf.jsxs)("div", {
        className: Df()("CubeWarfareSide", bf, `Team-${If.team}`, {
          Mine: If.team === ff.myTeam
        }),
        style: rf(If.team, "tdm"),
        children: [If.team === ff.myTeam && (0, Qf.jsx)("span", {
          className: "CubeWarfareYouTag",
          children: tf("shootingOverlays:you")
        }), (0, Qf.jsx)("div", {
          className: "CubeWarfareHeads",
          children: If.members.map((ff => {
            let [tf, , , , , , If] = ff;
            return (0, Qf.jsx)("span", {
              className: Df()("CubeWarfareHead", {
                Dead: !If
              }),
              children: (0, Qf.jsx)(Cf.e, {
                playerId: tf
              })
            }, tf)
          }))
        }), (0, Qf.jsxs)("div", {
          className: "CubeWarfareSideText",
          children: [(0, Qf.jsx)("div", {
            className: "CubeWarfareSideName",
            children: (0, Qf.jsx)("span", {
              className: "CubeWarfareSideLabel",
              children: If.name
            })
          }), (0, Qf.jsx)("div", {
            className: "CubeWarfareSideScore SmallTextBold",
            children: If.score
          })]
        }), (0, Qf.jsx)(ft, {
          score: If.score,
          target: ff.target
        })]
      });
      return (0, Qf.jsxs)(Qf.Fragment, {
        children: [Ef(Lf, "Left"), ff.clock, Ef(nf, "Right")]
      })
    }

    function Hf(ff) {
      var tf;
      const {
        t: If
      } = (0, Xf.B)(), bf = (0, Cf.t)(), ef = null !== (tf = ff.second) && void 0 !== tf ? tf : ff.spectating || ff.playerCount > 1 ? ff.leader : null;
      return (0, Qf.jsxs)(Qf.Fragment, {
        children: [!ff.spectating && (0, Qf.jsxs)("div", {
          className: Df()("CubeWarfareSide", "Left", "Mine", "Ffa"),
          style: {
            "--team": (0, wf.qb)(ff.myTeam)
          },
          children: [(0, Qf.jsx)("span", {
            className: "CubeWarfareYouTag",
            children: If("shootingOverlays:you")
          }), (0, Qf.jsxs)("div", {
            className: "CubeWarfareSideText",
            children: [(0, Qf.jsx)("div", {
              className: "CubeWarfareSideName",
              children: (0, Qf.jsx)("span", {
                className: "CubeWarfareSideLabel",
                children: If("cubeWarfareHud:rank", {
                  rank: ff.myRank
                })
              })
            }), (0, Qf.jsx)("div", {
              className: "CubeWarfareSideScore SmallTextBold",
              children: ff.myScore
            })]
          }), (0, Qf.jsx)(ft, {
            score: ff.myScore,
            target: ff.target
          })]
        }), ff.clock, null !== ef && (0, Qf.jsxs)("div", {
          className: Df()("CubeWarfareSide", "Right", "Ffa"),
          children: [(0, Qf.jsxs)("div", {
            className: "CubeWarfareSideText",
            children: [(0, Qf.jsxs)("div", {
              className: "CubeWarfareSideName",
              children: [(0, Qf.jsx)("span", {
                className: "CubeWarfareSideLabel",
                children: null !== ff.second ? If("cubeWarfareHud:second") : If("cubeWarfareHud:leader")
              }), (0, Qf.jsx)("span", {
                className: "CubeWarfareSideWho",
                children: bf(ef[1])
              })]
            }), (0, Qf.jsx)("div", {
              className: "CubeWarfareSideScore SmallTextBold",
              children: ef[2]
            })]
          }), (0, Qf.jsx)(ft, {
            score: ef[2],
            target: ff.target
          })]
        })]
      })
    }

    function ft(ff) {
      let {
        score: tf,
        target: If
      } = ff;
      return (0, Qf.jsx)("div", {
        className: Df()("CubeWarfareStrip", {
          Progress: If > 0
        }),
        children: If > 0 && (0, Qf.jsx)("i", {
          style: {
            transform: `scaleX(${Math.min(1,tf/If)})`
          }
        })
      })
    }
    var tt = If(40495);
    const It = (0, bf.memo)((function(ff) {
      let {
        wire: tf
      } = ff;
      const {
        isTouchScreen: If
      } = (0, Gf.m)(["isTouchScreen"]);
      return If ? (0, Qf.jsx)("div", {
        className: "CubeWarfarePerkColumnTouch",
        children: (0, Qf.jsx)(bt, {
          wire: tf,
          touch: !0
        })
      }) : (0, Qf.jsx)(tt.i, {
        placement: "bottomLeft",
        children: (0, Qf.jsx)(bt, {
          wire: tf
        })
      })
    }));

    function bt(ff) {
      let {
        wire: tf,
        touch: If = !1
      } = ff;
      const {
        t: bf
      } = (0, Xf.B)(), ef = tf[11], Lf = tf[12], nf = Lf.findIndex((ff => {
        let [, tf] = ff;
        return ef < tf
      }));
      return (0, Qf.jsxs)("div", {
        className: "CubeWarfarePerkColumn",
        children: [(0, Qf.jsxs)("div", {
          className: "CubeWarfarePerkPoints SmallTextBold",
          children: [(0, Qf.jsx)(zf.b, {
            name: "crosshairs"
          }), ef]
        }), Lf.map(((ff, tf) => {
          let [Ef, af, df, sf, uf] = ff;
          const Xf = ef >= af,
            of = 0 === tf ? 0 : Lf[tf - 1][1],
            Cf = Xf ? 1 : tf === nf ? Math.max(0, (ef - of) / (af - of)) : 0;
          return (0, Qf.jsxs)("div", {
            className: Df()("CubeWarfarePerk", {
              Active: uf,
              Reached: Xf,
              Next: tf === nf
            }),
            children: [(0, Qf.jsxs)("div", {
              className: "CubeWarfarePerkTile",
              children: [!Xf && (0, Qf.jsx)("div", {
                className: "CubeWarfarePerkFill",
                style: {
                  transform: `scaleY(${Cf})`
                }
              }), (0, Qf.jsx)(zf.b, {
                name: sf || "lock"
              })]
            }), (0, Qf.jsxs)("div", {
              className: "CubeWarfarePerkText SmallTextBold",
              children: [(0, Qf.jsx)("span", {
                className: "CubeWarfarePerkName",
                children: df || bf("cubeWarfareHud:tier", {
                  tier: Ef
                })
              }), (0, Qf.jsxs)("small", {
                children: [Xf && bf(uf ? "cubeWarfareHud:active" : "cubeWarfareHud:noPerk"), !Xf && !If && bf("cubeWarfareHud:toGo", {
                  count: af - ef
                }), !Xf && If && (0, Qf.jsxs)(Qf.Fragment, {
                  children: [(0, Qf.jsx)(zf.b, {
                    name: "crosshairs"
                  }), " ", af]
                })]
              })]
            })]
          }, Ef)
        }))]
      })
    }
    var et = If(64232);
    const Lt = ["", "", "cubeWarfareHud:doubleKill", "cubeWarfareHud:tripleKill", "cubeWarfareHud:quadKill", "cubeWarfareHud:rampage"];

    function nt(ff) {
      let {
        store: tf
      } = ff;
      const If = st((0, Bf.f)(tf, "kill"), 2500),
        bf = (0, Cf.t)();
      return If ? (0, Qf.jsx)(dt, {
        victimName: bf(If.wire[2]),
        headshot: If.wire[4],
        killsThisLife: If.wire[5],
        gold: If.wire[6]
      }, If.seq) : null
    }

    function Et(ff) {
      let {
        store: tf
      } = ff;
      const If = st((0, Bf.f)(tf, "tier"), 3500);
      return If ? (0, Qf.jsx)(ct, {
        tier: If.wire[1],
        perk: If.wire[2],
        icon: If.wire[3]
      }, If.seq) : null
    }

    function dt(ff) {
      let {
        victimName: tf,
        headshot: If,
        killsThisLife: bf,
        gold: ef
      } = ff;
      const {
        t: Lf
      } = (0, Xf.B)(), nf = Lt[Math.min(bf, Lt.length - 1)];
      return (0, Qf.jsxs)("div", {
        className: "CubeWarfareKillPop",
        children: [nf && (0, Qf.jsx)("div", {
          className: "CubeWarfareMultiKill SmallTextBold",
          children: Lf(nf)
        }), (0, Qf.jsxs)("div", {
          className: "CubeWarfareKillLine SmallTextBold",
          children: [(0, Qf.jsx)("span", {
            className: "CubeWarfareKillTag",
            children: Lf("cubeWarfareHud:eliminated")
          }), (0, Qf.jsx)("span", {
            className: "CubeWarfareKillName",
            children: tf
          })]
        }), (0, Qf.jsxs)("div", {
          className: "CubeWarfareKillRewards",
          children: [ef > 0 && (0, Qf.jsxs)("span", {
            className: "CubeWarfareReward Gold SmallTextBold",
            children: [`+${ef}`, (0, Qf.jsx)(zf.b, {
              name: "coins",
              className: "CubeWarfareCoin"
            })]
          }), If && (0, Qf.jsxs)("span", {
            className: "CubeWarfareReward Headshot SmallTextBold",
            children: [(0, Qf.jsx)(zf.b, {
              name: "crosshairs"
            }), Lf("shootingOverlays:headshot")]
          })]
        })]
      })
    }

    function ct(ff) {
      let {
        tier: tf,
        perk: If,
        icon: bf
      } = ff;
      const {
        t: ef
      } = (0, Xf.B)();
      return (0, Qf.jsxs)("div", {
        className: "CubeWarfareTierBanner",
        children: [(0, Qf.jsx)("div", {
          className: "CubeWarfareTierIcon",
          children: (0, Qf.jsx)(zf.b, {
            name: bf || "crosshairs"
          })
        }), (0, Qf.jsxs)("div", {
          children: [(0, Qf.jsx)("div", {
            className: "CubeWarfareTierTitle",
            children: ef("cubeWarfareHud:tierReached", {
              tier: tf
            })
          }), (0, Qf.jsx)("div", {
            className: "CubeWarfareTierPerk SmallTextBold",
            children: If ? ef("cubeWarfareHud:perkActive", {
              perk: If
            }) : ef("cubeWarfareHud:noPerk")
          })]
        })]
      })
    }

    function st(ff, tf) {
      return (0, et.e)(ff ? ff.at + tf : 0), ff && performance.now() - ff.at < tf ? ff : null
    }
    var Dt = If(3952);

    function zt() {
      var ff, tf;
      const If = null === (ff = (0, Dt.j)("currencyAmounts")) || void 0 === ff || null === (tf = ff.gold) || void 0 === tf ? void 0 : tf.amount,
        [ef, Lf] = (0, bf.useState)(0),
        nf = (0, bf.useRef)(If);
      return (0, bf.useEffect)((() => {
        void 0 !== If && void 0 !== nf.current && If > nf.current && Lf((ff => ff + 1)), nf.current = If
      }), [If]), void 0 === If ? null : (0, Qf.jsx)(tt.i, {
        placement: "statBars",
        children: (0, Qf.jsxs)("div", {
          className: Df()("CubeWarfareWallet SmallTextBold", {
            Bump: ef > 0
          }),
          children: [(0, Qf.jsx)(zf.b, {
            name: "coins",
            className: "CubeWarfareCoin"
          }), If]
        }, ef)
      })
    }

    function ut(ff) {
      let {
        endsAt: tf
      } = ff;
      return 0 === tf ? null : (0, Qf.jsx)(ot, {
        endsAt: tf
      }, tf)
    }

    function Xt(ff) {
      let {
        endsAt: tf
      } = ff;
      return (0, et.e)(tf), tf <= performance.now() ? null : (0, Qf.jsx)("div", {
        className: "CubeWarfareProtectionEdge"
      })
    }

    function ot(ff) {
      let {
        endsAt: tf
      } = ff;
      const {
        t: If
      } = (0, Xf.B)(), [ef] = (0, bf.useState)((() => Math.max(0, tf - performance.now())));
      return (0, et.e)(tf), tf <= performance.now() ? null : (0, Qf.jsxs)("div", {
        className: "CubeWarfareProtection",
        children: [(0, Qf.jsx)(zf.b, {
          name: "shield-halved",
          className: "CubeWarfareProtectionIcon"
        }), (0, Qf.jsxs)("div", {
          className: "CubeWarfareProtectionText SmallTextBold",
          children: [If("cubeWarfareHud:spawnProtected"), (0, Qf.jsx)("small", {
            children: If("cubeWarfareHud:spawnProtectedHint")
          })]
        }), (0, Qf.jsx)("div", {
          className: "CubeWarfareProtectionDrain",
          style: {
            "--cubeWarfareDrainMs": `${ef}ms`
          }
        })]
      })
    }
    var Ct = If(64228),
      wt = If(2375);
    const Ut = ff => {
      var tf;
      const If = null === (tf = ff.attributes.customAttributes) || void 0 === tf ? void 0 : tf.shotsLeft;
      return "number" === typeof If && ff.clipSize ? (0, Qf.jsx)(Jt, {
        item: ff,
        shotsLeft: If,
        clipSize: ff.clipSize
      }) : null
    };

    function Jt(ff) {
      let {
        item: tf,
        shotsLeft: If,
        clipSize: ef
      } = ff;
      const {
        t: Lf
      } = (0, Xf.B)(), nf = function(ff, tf, If) {
        const [ef, Lf] = (0, bf.useState)(null), nf = (0, bf.useRef)(ff), Ef = (0, bf.useRef)(0);
        return (0, Zf.e)("middleScreenBarInitiate", (ff => {
          let {
            duration: If
          } = ff;
          If >= 400 && nf.current < tf && Lf({
            key: ++Ef.current,
            ms: If
          })
        })), (0, Zf.e)("middleScreenBarRemove", (() => {
          Lf(null)
        })), (0, bf.useEffect)((() => {
          const tf = ff > nf.current;
          nf.current = ff, tf && Lf(null)
        }), [ff]), (0, bf.useEffect)((() => {
          Lf(null)
        }), [If]), (0, bf.useEffect)((() => {
          if (!ef) return;
          const ff = window.setTimeout((() => {
            Lf(null)
          }), ef.ms);
          return () => {
            window.clearTimeout(ff)
          }
        }), [ef]), ef
      }(If, ef, tf.instance), Ef = If <= Math.ceil(.25 * ef);
      return (0, Qf.jsx)(tt.i, {
        placement: "statBars",
        children: (0, Qf.jsxs)("div", {
          className: Df()("CubeWarfareAmmo", {
            Low: Ef,
            Reloading: null !== nf
          }),
          children: [null === nf && (0, Qf.jsxs)(Qf.Fragment, {
            children: [(0, Qf.jsx)("span", {
              className: "CubeWarfareAmmoMag SmallTextBold",
              children: If
            }), (0, Qf.jsx)("span", {
              className: "CubeWarfareAmmoClip SmallTextBold",
              children: `/ ${ef}`
            })]
          }), null !== nf && (0, Qf.jsxs)("span", {
            className: "CubeWarfareAmmoReloading SmallTextBold",
            children: [Lf("cubeWarfareHud:reloading"), (0, Qf.jsx)("i", {
              className: "CubeWarfareAmmoReloadBar",
              style: {
                "--cubeWarfareReloadMs": `${nf.ms}ms`
              }
            }, nf.key)]
          }), (0, Qf.jsx)("span", {
            className: "CubeWarfareAmmoGun",
            children: (0, Qf.jsx)(Wf.c, {
              itemName: tf.name,
              amount: 0,
              gunTransform: "none"
            })
          }), Ef && null === nf && (0, Qf.jsx)(wt.b, {
            noaAction: "ReloadGun",
            className: "CubeWarfareAmmoKey",
            padHidesKey: !0
          })]
        })
      })
    }

    function rt(ff) {
      let {
        store: tf
      } = ff;
      const If = (0, Bf.f)(tf, "hud"),
        ef = (0, Bf.f)(tf, "leaderboard"),
        Lf = (0, Cf.p)();
      ! function(ff) {
        (0, bf.useEffect)((() => {
          const tf = (0, xf.t)({
              headshot: (tf, If) => {
                var bf;
                const ef = performance.now(),
                  Lf = ff.get("killfeed").findLast((ff => {
                    let {
                      at: bf,
                      wire: Lf
                    } = ff;
                    return Lf[0] === tf && Lf[1] === If && ef - bf < 3e3
                  }));
                return null !== (bf = null === Lf || void 0 === Lf ? void 0 : Lf.wire[3]) && void 0 !== bf && bf
              },
              streakLabel: ff => `\xd7${ff}`
            }),
            If = (0, xf.r)(Ut);
          return () => {
            tf(), If()
          }
        }), [ff])
      }(tf);
      const nf = If.wire;
      if (!nf || "match" !== nf[1] || Lf) return null;
      const Ef = !nf[7];
      return (0, Qf.jsxs)("div", {
        className: "CubeWarfareHud",
        children: [(0, Qf.jsx)(gf, {
          wire: nf,
          endsAt: If.endsAt,
          leaderboard: ef
        }), Ef && (0, Qf.jsxs)(Qf.Fragment, {
          children: [(0, Qf.jsx)(It, {
            wire: nf
          }), (0, Qf.jsx)(Tt, {
            store: tf,
            protectionEndsAt: If.spawnProtectionEndsAt
          }), (0, Qf.jsx)(zt, {}), (0, Qf.jsx)(Xt, {
            endsAt: If.spawnProtectionEndsAt
          })]
        })]
      })
    }

    function Tt(ff) {
      let {
        store: tf,
        protectionEndsAt: If
      } = ff;
      const {
        isTouchScreen: bf
      } = (0, Gf.m)(["isTouchScreen"]), ef = (0, Zf.f)("aimingOverlay", "none"), Lf = (0, Qf.jsx)(ut, {
        endsAt: If
      }), nf = (0, Qf.jsx)(Et, {
        store: tf
      }), Ef = (0, Qf.jsx)(nt, {
        store: tf
      });
      if (!bf) return (0, Qf.jsxs)(Ct.c, {
        place: "OverHotbar",
        children: [Lf, nf, Ef]
      });
      const af = "sniper" === ef;
      return (0, Qf.jsxs)(Qf.Fragment, {
        children: [(0, Qf.jsxs)(Ct.c, {
          place: "AboveCrosshair",
          hidden: af,
          children: [Lf, Ef]
        }), (0, Qf.jsx)(Ct.c, {
          place: "BelowCrosshair",
          hidden: af,
          children: nf
        })]
      })
    }
    var Ot = If(64248),
      kt = If(440),
      Kt = If(1768),
      lt = If(64254),
      Bt = If(64239);

    function Qt(ff) {
      var tf;
      let {
        store: If,
        variation: bf,
        state: ef
      } = ff;
      const {
        t: Lf
      } = (0, Xf.B)(), nf = (0, Bf.f)(If, "death"), Ef = (0, Bf.f)(If, "leaderboard"), af = (0, Cf.t)(), df = (0, Bt.g)(nf, ef.alive), [, sf, Df, uf, of, wf, rf, Tf, Of] = null !== df && void 0 !== df ? df : [], kf = "player" === sf && "" !== Df, Kf = null === (tf = Ef.find((ff => ff[0] === Df))) || void 0 === tf ? void 0 : tf[2];
      return (0, Qf.jsxs)("div", {
        className: "ShootingDeathCard MatchDeathCard",
        style: {
          "--team": kf && Kf ? Jf(Kf, bf) : void 0
        },
        children: [(0, Qf.jsx)(lt.c, {
          killerId: kf && null !== Df && void 0 !== Df ? Df : null,
          eyebrow: kf && Lf(`${Uf}killedBy`),
          title: kf ? af(null !== uf && void 0 !== uf ? uf : "") : Lf(Yt(sf)),
          detail: of && (0, Qf.jsxs)(Qf.Fragment, {
            children: [(0, Qf.jsx)("span", {
              className: "ShootingDeathGun",
              children: (0, Qf.jsx)(Wf.c, {
                itemName: of,
                amount: 0,
                gunTransform: "none"
              })
            }), (0, Qf.jsx)("span", {
              children: of
            }), wf && (0, Qf.jsxs)("span", {
              className: "ShootingDeathHeadshot",
              children: [(0, Qf.jsx)(zf.b, {
                name: "crosshairs"
              }), " ", Lf(`${Uf}headshot`)]
            })]
          }),
          state: ef
        }), df && (0, Qf.jsxs)("div", {
          className: "ShootingDeathLife",
          children: [(0, Qf.jsx)(Cf.k, {
            value: String(rf),
            label: Lf(`${Uf}killsThisLife`)
          }), (0, Qf.jsx)(Cf.k, {
            icon: (0, Qf.jsx)(zf.b, {
              name: "crosshairs"
            }),
            value: String(Tf),
            label: Lf(`${Uf}streakPoints`)
          }), (0, Qf.jsx)(Cf.k, {
            icon: (0, Qf.jsx)(zf.b, {
              name: "coins"
            }),
            value: `+${Of}`,
            label: Lf(`${Uf}goldEarned`),
            gold: !0
          })]
        }), (0, Qf.jsxs)("div", {
          className: "ShootingDeathActions",
          children: [(0, Qf.jsx)(Kt.i, {
            className: "ShootingDeathLoadout",
            onClick: () => {
              Gf.c.set({
                openEverythingMenuName: kt.r.SHOP
              })
            },
            touchPressOn: "pointerup",
            children: (0, Qf.jsxs)("span", {
              className: "ShootingDeathLoadoutText",
              children: [Lf(`${Uf}changeLoadout`), (0, Qf.jsx)(wt.b, {
                noaAction: "OpenShop",
                padHidesKey: !0
              })]
            })
          }), (0, Qf.jsx)("div", {
            className: "ShootingDeathStatus FullyFancyText",
            children: ef.status
          })]
        })]
      })
    }

    function Yt(ff) {
      switch (ff) {
        case "self":
          return `${Uf}diedSelf`;
        case "void":
          return `${Uf}diedVoid`;
        default:
          return "respawnPage:youDied"
      }
    }
    var At = If(2455);
    const St = [1, 0, 2],
      Vt = [`${Uf}place1`, `${Uf}place2`, `${Uf}place3`],
      jt = [`${Uf}place1Short`, `${Uf}place2Short`, `${Uf}place3Short`],
      Rt = {
        streak: `${Uf}reasonTimeUp_streak`,
        diamonds: `${Uf}reasonTimeUp_diamonds`,
        kills: `${Uf}reasonTimeUp_kills`
      },
      Pt = {
        streak: null,
        diamonds: `${Uf}reasonTarget_diamonds`,
        kills: `${Uf}reasonTarget_kills`
      };

    function yt(ff) {
      let {
        store: tf
      } = ff;
      const If = (0, Bf.f)(tf, "roundEnd"),
        bf = (0, Bf.f)(tf, "hud").wire,
        ef = (0, At.i)("localPlayerAlive"),
        Lf = (0, uf.f)(If.lobbyAt),
        nf = (0, Cf.p)();
      return "roundEnd" !== If.wire[0] || !bf || !ef || Lf <= 0 || nf ? null : (0, Qf.jsx)(mt, {
        wire: If.wire,
        hud: bf,
        lobbyAt: If.lobbyAt,
        secondsLeft: Lf
      }, If.lobbyAt)
    }
    const mt = (0, bf.memo)((function(ff) {
      let {
        wire: tf,
        hud: If,
        lobbyAt: ef,
        secondsLeft: Lf
      } = ff;
      const {
        t: nf
      } = (0, Xf.B)(), [Ef] = (0, bf.useState)((() => Math.max(0, ef - performance.now()))), af = (0, Cf.t)(), [, df, sf, uf, , of, wf, Jf, Of, kf, , Kf, Bf, Yf, Af, Sf, Vf, jf] = tf, [, , Rf, Pf, , yf, mf, hf] = If, vf = "tdm" === Rf, Nf = ff => ff === mf ? nf(`${Uf}teamYours`, {
        team: nf(Tf[ff])
      }) : nf(Tf[ff]);
      return (0, Qf.jsxs)("div", {
        className: Df()("ShootingResults", "win" === df ? "Won" : "Lost"),
        style: {
          "--lobbyMs": `${jf}ms`,
          "--lobbyElapsedMs": `${Math.max(0,jf-Ef)}ms`
        },
        children: [(0, Qf.jsx)(Cf.h, {
          children: ht(nf, tf, vf, hf, af)
        }), (0, Qf.jsxs)("div", {
          className: "ShootingResultsScore FullyFancyText",
          children: [vf && (0, Qf.jsxs)(Qf.Fragment, {
            children: [(0, Qf.jsx)("span", {
              className: "ShootingResultsTeam",
              children: Nf("Red")
            }), (0, Qf.jsx)("b", {
              style: rf("Red", "tdm"),
              children: Jf
            }), (0, Qf.jsx)("span", {
              className: "ShootingResultsDash",
              children: "\u2013"
            }), (0, Qf.jsx)("b", {
              style: rf("Blue", "tdm"),
              children: Of
            }), (0, Qf.jsx)("span", {
              className: "ShootingResultsTeam",
              children: Nf("Blue")
            })]
          }), !vf && ("win" === df || "" !== of) && (0, Qf.jsxs)(Qf.Fragment, {
            children: [(0, Qf.jsx)("span", {
              className: "ShootingResultsTeam",
              children: "win" === df ? nf(`${Uf}youWonWith`) : nf(`${Uf}playerWonWith`, {
                name: af(of)
              })
            }), (0, Qf.jsx)("b", {
              style: rf(uf, "ffa"),
              children: kf
            })]
          })]
        }), (0, Qf.jsx)("div", {
          className: "ShootingResultsWhy SmallTextBold",
          children: vt(nf, wf, vf, lf(Pf), yf)
        }), Kf.length > 0 && (0, Qf.jsx)("div", {
          className: "ShootingResultsPodium",
          children: St.filter((ff => ff < Kf.length)).map((ff => (0, Qf.jsx)(Nt, {
            entry: Kf[ff],
            place: ff,
            mvp: Kf[ff][0] === Bf,
            tdm: vf
          }, ff)))
        }), !hf && (0, Qf.jsxs)("div", {
          className: "ShootingResultsYou",
          children: [(0, Qf.jsx)(Cf.k, {
            value: String(Yf),
            label: nf(`${Uf}kills`)
          }), (0, Qf.jsx)(Cf.k, {
            value: String(Af),
            label: nf(`${Uf}deaths`)
          }), (0, Qf.jsx)(Cf.k, {
            icon: (0, Qf.jsx)(zf.b, {
              name: "crosshairs"
            }),
            value: String(Sf),
            label: nf(`${Uf}bestStreak`)
          }), (0, Qf.jsx)(Cf.k, {
            icon: (0, Qf.jsx)(zf.b, {
              name: "coins"
            }),
            value: `+${Vf}`,
            label: nf(`${Uf}goldEarned`),
            gold: !0
          })]
        }), (0, Qf.jsxs)("div", {
          className: "ShootingResultsNext SmallTextBold",
          children: [(0, Qf.jsx)("span", {
            children: nf(`${Uf}backToLobby`, {
              seconds: String(Lf)
            })
          }), (0, Qf.jsx)("span", {
            className: "ShootingResultsBar",
            children: (0, Qf.jsx)("i", {})
          })]
        })]
      })
    }));

    function ht(ff, tf, If, bf, ef) {
      const [, Lf, nf, Ef, , af] = tf;
      return bf && If ? ff(`${Uf}teamWins`, {
        team: kf(Ef) ? ff(Tf[Ef]) : Ef
      }) : bf ? "" === af ? ff(`${Uf}matchOver`) : ff(`${Uf}playerWins`, {
        name: ef(af)
      }) : "win" === Lf ? ff(`${Uf}victory`) : If || 0 === nf ? ff(`${Uf}defeat`) : nf <= Vt.length ? ff(Vt[nf - 1]) : ff(`${Uf}placeNth`, {
        place: String(nf)
      })
    }

    function vt(ff, tf, If, bf, ef) {
      switch (tf) {
        case "timeUp":
          return ff(Rt[bf]);
        case "target": {
          const tf = Pt[bf];
          return tf && ef > 0 ? ff(tf, {
            target: String(ef)
          }) : ff(`${Uf}reasonTarget`)
        }
        case "lastTeam":
          return ff(If ? `${Uf}reasonLastTeam` : `${Uf}reasonLastPlayer`)
      }
    }

    function Nt(ff) {
      let {
        entry: tf,
        place: If,
        mvp: bf,
        tdm: ef
      } = ff;
      const {
        t: Lf
      } = (0, Xf.B)(), nf = (0, Cf.t)(), [Ef, af, df, sf, uf] = tf, of = (0, Cf.m)();
      return (0, Qf.jsxs)("div", {
        className: Df()("ShootingPodiumCard", `Place${If+1}`, {
          Mvp: bf,
          Mine: Ef === of,
          Team: ef
        }),
        style: ef ? rf(df, "tdm") : void 0,
        children: [bf && (0, Qf.jsx)("span", {
          className: "ShootingPodiumCrown",
          children: (0, Qf.jsx)(zf.b, {
            name: "crown"
          })
        }), (0, Qf.jsx)("div", {
          className: "ShootingPodiumHead",
          children: (0, Qf.jsx)(Cf.e, {
            playerId: Ef
          })
        }), (0, Qf.jsxs)("div", {
          className: "ShootingPodiumPlace SmallTextBold",
          children: [Lf(jt[If]), bf && ` \xb7 ${Lf(`${Uf}mvp`)}`]
        }), (0, Qf.jsx)("div", {
          className: "ShootingPodiumName SmallTextBold",
          children: nf(af)
        }), (0, Qf.jsx)("div", {
          className: "ShootingPodiumStats SmallTextBold",
          children: Lf(`${Uf}podiumStats`, {
            kills: String(sf),
            score: String(uf)
          })
        })]
      })
    }

    function Gt(ff) {
      var tf, If;
      let {
        store: ef,
        variation: Lf
      } = ff;
      const Ef = "lobby" !== (null !== (tf = null === (If = (0, Bf.f)(ef, "hud").wire) || void 0 === If ? void 0 : If[1]) && void 0 !== tf ? tf : "lobby");
      return (0, Ot.d)(Ef), (0, bf.useEffect)((() => (0, nf.P)((ff => (0, Qf.jsx)(Qt, {
        store: ef,
        variation: Lf,
        state: ff
      })))), [ef, Lf]), (0, Qf.jsx)(yt, {
        store: ef
      })
    }

    function Zt(ff) {
      return (0, Qf.jsxs)(Qf.Fragment, {
        children: [(0, Qf.jsx)(rt, {
          ...ff
        }), (0, Qf.jsx)(Gt, {
          ...ff
        }), (0, Qf.jsx)(vf, {
          ...ff
        })]
      })
    }
    const xt = "CubeWarfareUi",
      it = "CubeWarfareFfa",
      Mt = function(ff, tf, If, Lf) {
        let {
          localPlayerId: sf
        } = Lf;
        const Df = new Pf,
          zf = "tdm" === If ? "tdm" : "ffa";
        let uf = null,
          Xf = null,
          of = null;
        return {
          onCreate: ff => {
            document.body.classList.add(xt), document.body.classList.toggle(it, "ffa" === zf), Xf = new af.d(ff, sf), of = (0, df.c)(ff), uf = (0, nf.R)((0, bf.createElement)(bf.Fragment, null, (0, bf.createElement)(Ef.e, {
              controller: Xf
            }), (0, bf.createElement)(Zt, {
              store: Df,
              votes: of,
              variation: zf
            })), {
              content: (0, bf.createElement)(Sf, {
                store: Df,
                variation: zf
              })
            })
          },
          onClose: () => {
            var ff, tf, If;
            document.body.classList.remove(xt, it), null === (ff = uf) || void 0 === ff || ff(), uf = null, null === (tf = Xf) || void 0 === tf || tf.dispose(), Xf = null, null === (If = of) || void 0 === If || If.dispose(), of = null
          },
          onAfterRender: (ff, tf) => {
            var If;
            null === (If = Xf) || void 0 === If || If.frame(tf.cameraHeading)
          },
          onReceivedMessageFromServer: (ff, tf) => {
            if (Df.Fs(ff, tf), ff === ef) {
              var If;
              const ff = Df.get("lobby").wire;
              null === (If = of) || void 0 === If || If.onCards("lobby" === ff[0] ? ff[9] : [])
            }
          }
        }
      }
  }
};
Object.freeze(modules);
for (const ff in modules) Object.freeze(modules[ff]);