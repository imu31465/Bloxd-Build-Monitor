export const id = 294;
export const ids = [294];
export const modules = {
  41681: (rr, Lr, tr) => {
    tr.d(Lr, {
      c: () => sr
    });
    const pr = 1e3;

    function sr(rr, Lr) {
      const tr = performance.now() + rr;
      return 0 !== Lr && Math.abs(tr - Lr) < pr ? Lr : tr
    }
  },
  41675: (rr, Lr, tr) => {
    tr.d(Lr, {
      e: () => Kr,
      i: () => Cr
    });
    var pr = tr(33),
      sr = tr(1627);
    class Kr {
      constructor(rr, Lr) {
        this.sliceEvent = rr, this.slices = Lr, this.seq = 0
      }
      get(rr) {
        return this.slices[rr]
      }
      set(rr, Lr) {
        this.slices[rr] = Lr, pr.l.qN(this.sliceEvent(rr), Lr, !0)
      }
      entry(rr) {
        return {
          seq: ++this.seq,
          at: performance.now(),
          wire: rr
        }
      }
    }

    function Cr(rr, Lr) {
      return (0, sr.c)(rr.sliceEvent(Lr), (() => rr.get(Lr)))
    }
  },
  42115: (rr, Lr, tr) => {
    tr.r(Lr), tr.d(Lr, {
      default: () => IL
    });
    var pr = tr(72);
    const sr = "shootingLobby",
      Kr = {
        Red: "#fc6464",
        Blue: "#4f94f1"
      };
    var Cr = tr(3672),
      br = tr(41940),
      kr = tr(41937),
      Sr = tr(41648),
      Rr = tr(1218),
      Nr = tr.n(Rr),
      yr = tr(1554),
      qr = tr(38865),
      Br = tr(1317),
      ar = tr(41662),
      er = tr(41671),
      Zr = tr(388);
    const vr = "shootingOverlays:";

    function wr(rr, Lr) {
      var tr;
      return "tdm" === Lr && cr(rr) ? Kr[rr] : null !== (tr = (0, Zr.Eb)(rr)) && void 0 !== tr ? tr : "#ffffff"
    }

    function xr(rr, Lr) {
      return {
        "--team": wr(rr, Lr)
      }
    }
    const jr = {
        Red: `${vr}teamRed`,
        Blue: `${vr}teamBlue`
      },
      gr = {
        diamonds: `${vr}mutation_diamonds`,
        explosives: `${vr}mutation_explosives`,
        gungame: `${vr}mutation_gungame`
      };

    function cr(rr) {
      return Object.hasOwn(Kr, rr)
    }
    const lr = {
      normal: "streak",
      explosives: "streak",
      diamonds: "diamonds",
      gungame: "kills"
    };

    function fr(rr) {
      return lr[rr]
    }
    var ur = tr(41675),
      Hr = tr(1423);
    const Er = ["Red", "Blue"],
      Yr = {
        streak: `${vr}scoreIs_streak`,
        diamonds: `${vr}scoreIs_diamonds`,
        kills: `${vr}scoreIs_kills`
      };

    function Fr(rr) {
      var Lr;
      let {
        store: tr,
        variation: pr
      } = rr;
      const {
        t: sr
      } = (0, Br.z)(), Kr = (0, ur.i)(tr, "leaderboard"), Cr = (0, ur.i)(tr, "hud"), [, br = "lobby", , kr = "normal", , , Sr = "", , , Rr = null] = null !== (Lr = Cr.wire) && void 0 !== Lr ? Lr : [], Zr = (0, qr.h)("match" === br ? Cr.endsAt : 0), wr = (0, er.h)(), xr = "tdm" === pr, cr = "normal" === kr ? null : gr[kr], lr = "Blue" === Sr ? [...Er].reverse() : Er, Fr = rr => "tdm" !== (null === Rr || void 0 === Rr ? void 0 : Rr[0]) ? 0 : "Red" === rr ? Rr[1] : Rr[2];
      return (0, Hr.jsxs)(ar.i, {
        titleId: "shootingBoardTitle",
        title: sr(xr ? `${vr}teamDeathmatch` : `${vr}freeForAll`),
        className: Nr()({
          ShootingBoardFfa: !xr
        }),
        meta: (0, Hr.jsxs)(Hr.Fragment, {
          children: [cr && (0, Hr.jsx)("span", {
            children: sr(cr)
          }), "match" === br && (0, Hr.jsxs)("span", {
            children: [(0, Hr.jsx)(yr.d, {
              name: "stopwatch"
            }), " ", (0, qr.b)(Zr)]
          })]
        }),
        footer: (0, Hr.jsxs)(Hr.Fragment, {
          children: [(0, Hr.jsx)("span", {
            children: sr(Yr[fr(kr)])
          }), (0, Hr.jsx)("span", {
            children: sr(`${vr}kdLegend`)
          })]
        }),
        children: [xr && lr.map((rr => (0, Hr.jsx)(ir, {
          title: sr(jr[rr]),
          team: {
            id: rr,
            score: Fr(rr),
            mine: rr === Sr
          },
          rows: Kr.filter((Lr => Lr[2] === rr)),
          localId: wr
        }, rr))), !xr && (0, Hr.jsx)(ir, {
          title: sr(`${vr}players`),
          team: null,
          rows: Kr,
          localId: wr
        })]
      })
    }

    function ir(rr) {
      let {
        title: Lr,
        team: tr,
        rows: pr,
        localId: sr
      } = rr;
      const {
        t: Kr
      } = (0, Br.z)(), Cr = (0, er.k)(), br = [{
        key: "name",
        header: (0, Hr.jsxs)("span", {
          className: "MatchBoardTeam",
          children: [(0, Hr.jsxs)("span", {
            children: [Lr, (null === tr || void 0 === tr ? void 0 : tr.mine) && (0, Hr.jsxs)("span", {
              className: "MatchBoardYou",
              children: [" \xb7 ", Kr(`${vr}you`)]
            })]
          }), tr && (0, Hr.jsx)("b", {
            children: tr.score
          })]
        })
      }, {
        key: "kills",
        header: (0, Hr.jsx)("abbr", {
          title: Kr(`${vr}kills`),
          children: Kr(`${vr}killsShort`)
        })
      }, {
        key: "deaths",
        header: (0, Hr.jsx)("abbr", {
          title: Kr(`${vr}deaths`),
          children: Kr(`${vr}deathsShort`)
        })
      }, {
        key: "score",
        header: Kr(`${vr}score`)
      }];
      return (0, Hr.jsx)(ar.e, {
        columns: br,
        teamStyle: tr ? xr(tr.id, "tdm") : void 0,
        rows: pr,
        getRowKey: rr => rr[0],
        renderRow: (rr, Lr) => {
          const [pr, Kr, br, kr, Sr, Rr, yr] = rr, qr = Lr + 1;
          return (0, Hr.jsx)(ar.c, {
            playerId: pr,
            name: Cr(Kr),
            mine: pr === sr,
            dead: !yr,
            style: tr ? void 0 : xr(br, "ffa"),
            lead: !tr && (0, Hr.jsx)("span", {
              className: Nr()("ShootingBoardPlace", `Place${qr}`),
              children: qr
            }),
            values: [kr, Sr, Rr]
          })
        }
      })
    }
    var nr = tr(41681);

    function Dr(rr) {
      return `shooting:${rr}`
    }
    class Tr extends ur.e {
      constructor() {
        super(Dr, {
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
      WN(rr, Lr) {
        switch (rr) {
          case "shootingHud":
            return this.receiveHud(Lr), !0;
          case sr: {
            const rr = Lr;
            return this.set("lobby", {
              wire: rr,
              startsAt: "lobby" === rr[0] ? (0, nr.c)(rr[2], this.get("lobby").startsAt) : 0
            }), !0
          }
          case "shootingRoundEnd": {
            const rr = Lr;
            return this.set("roundEnd", {
              wire: rr,
              lobbyAt: "roundEnd" === rr[0] ? performance.now() + rr[17] : 0
            }), !0
          }
          case "shootingLeaderboard":
            return this.set("leaderboard", Lr), !0;
          case "shootingKillfeed":
            return this.set("killfeed", [...this.get("killfeed").slice(-11), this.entry(Lr)]), !0;
          case "shootingEvent":
            return this.receiveEvent(Lr), !0;
          default:
            return !1
        }
      }
      receiveHud(rr) {
        var Lr;
        const tr = this.get("hud"),
          pr = (null === (Lr = tr.wire) || void 0 === Lr ? void 0 : Lr[1]) === rr[1];
        tr.wire && !pr && (this.set("kill", null), this.set("tier", null), this.set("death", null)), this.set("hud", {
          wire: rr,
          endsAt: (0, nr.c)(rr[4], pr ? tr.endsAt : 0),
          spawnProtectionEndsAt: 0 === rr[13] ? 0 : (0, nr.c)(rr[13], tr.spawnProtectionEndsAt)
        })
      }
      receiveEvent(rr) {
        switch (rr[0]) {
          case "kill":
            this.set("kill", this.entry(rr));
            break;
          case "tier":
            this.set("tier", this.entry(rr));
            break;
          case "death":
            this.set("death", this.entry(rr))
        }
      }
    }
    var Jr = tr(41688),
      Wr = tr(41696),
      Pr = tr(41704);

    function or(rr) {
      var Lr;
      let {
        store: tr,
        votes: pr,
        variation: sr
      } = rr;
      const {
        t: Kr
      } = (0, Br.z)(), Cr = (0, ur.i)(tr, "lobby");
      if ("lobby" !== Cr.wire[0]) return null;
      const br = Cr.wire;
      return (0, Hr.jsx)(Jr.b, {
        status: (0, Hr.jsx)(Or, {
          wire: br,
          startsAt: Cr.startsAt,
          variation: sr
        }),
        cards: br[9].length > 0 && (0, Hr.jsx)(Pr.d, {
          maps: br[9],
          myVoteWeight: null !== (Lr = br[10]) && void 0 !== Lr ? Lr : 1,
          votes: pr,
          imageDir: "shooting",
          mutationLabel: rr => "normal" === rr ? null : Kr(gr[rr])
        })
      })
    }
    const Or = (0, pr.memo)((function(rr) {
      let {
        wire: Lr,
        startsAt: tr,
        variation: pr
      } = rr;
      const {
        t: sr
      } = (0, Br.z)(), [, Kr, , Cr, br, kr, Sr, Rr, Nr] = Lr;
      return (0, Hr.jsxs)(Wr.j, {
        waiting: "waiting" === Kr,
        startsAt: tr,
        children: ["tdm" === pr && (0, Hr.jsxs)(Hr.Fragment, {
          children: [(0, Hr.jsx)(Wr.e, {
            label: sr(jr.Blue),
            count: Sr,
            cap: Rr,
            mine: "Blue" === Nr,
            style: xr("Blue", "tdm")
          }), (0, Hr.jsx)(Wr.n, {
            onPad: "" !== Nr
          }), (0, Hr.jsx)(Wr.e, {
            label: sr(jr.Red),
            count: kr,
            cap: Rr,
            mine: "Red" === Nr,
            style: xr("Red", "tdm")
          })]
        }), "ffa" === pr && (0, Hr.jsx)(Wr.i, {
          count: Cr,
          max: br
        })]
      })
    }));
    var Ar = tr(26),
      dr = tr(1669),
      Ir = tr(38753),
      Xr = tr(36100),
      Mr = tr(2227),
      hr = tr(41712);
    const mr = (0, pr.memo)((function(rr) {
      let {
        wire: Lr,
        endsAt: tr,
        leaderboard: sr
      } = rr;
      const {
        t: Kr
      } = (0, Br.z)(), {
        isTouchScreen: Cr
      } = (0, Ar.q)(["isTouchScreen"]), [br, kr] = (0, pr.useState)(null), [Sr, Rr] = (0, pr.useState)(null), Nr = (0, Xr.o)(Sr, br, Cr);
      (0, hr.e)(br, Nr);
      const [, , yr, qr, , ar, er, Zr, vr, wr, xr] = Lr, jr = ar > 0 ? Kr("cubeWarfareHud:firstTo", {
        target: ar
      }) : Kr("cubeWarfareHud:timeLeft");
      return (0, Hr.jsxs)("div", {
        ref: kr,
        className: "CubeWarfareScoreBarContainer",
        style: null === Nr ? void 0 : {
          top: Nr
        },
        children: [(0, Hr.jsxs)("div", {
          ref: Rr,
          className: "CubeWarfareScoreBar",
          children: ["tdm" === wr[0] && (0, Hr.jsx)(Qr, {
            myTeam: er,
            redScore: wr[1],
            blueScore: wr[2],
            leaderboard: sr,
            target: "diamonds" === qr ? ar : 0,
            clock: (0, Hr.jsx)(Gr, {
              endsAt: tr,
              label: jr
            })
          }), "ffa" === wr[0] && (0, Hr.jsx)(Vr, {
            myTeam: er,
            myScore: vr,
            myRank: wr[1],
            playerCount: wr[2],
            leader: wr[3],
            second: wr[4],
            spectating: Zr,
            target: ar,
            clock: (0, Hr.jsx)(Gr, {
              endsAt: tr,
              label: jr
            })
          })]
        }), null !== xr && (0, Hr.jsxs)("div", {
          className: "CubeWarfareScoreLine SmallTextBold",
          children: [(0, Hr.jsx)("span", {
            children: Kr("cubeWarfareHud:gungameKills", {
              kills: xr[0],
              target: ar
            })
          }), "" !== xr[2] && (0, Hr.jsxs)(Hr.Fragment, {
            children: [(0, Hr.jsx)("span", {
              "aria-hidden": !0,
              children: "\xb7"
            }), (0, Hr.jsx)("span", {
              children: Kr("cubeWarfareHud:nextWeapon")
            }), (0, Hr.jsx)("span", {
              className: "CubeWarfareScoreLineItem",
              children: (0, Hr.jsx)(Mr.b, {
                itemName: xr[2],
                amount: 0,
                gunTransform: "none"
              })
            })]
          })]
        }), null === xr && "diamonds" === qr && (0, Hr.jsxs)("div", {
          className: "CubeWarfareScoreLine SmallTextBold",
          children: [(0, Hr.jsx)("span", {
            className: "CubeWarfareScoreLineItem",
            children: (0, Hr.jsx)(Mr.b, {
              itemName: "Diamond",
              amount: 0
            })
          }), (0, Hr.jsx)("span", {
            children: Kr("cubeWarfareHud:collectDiamonds")
          })]
        }), null === xr && "diamonds" !== qr && "tdm" === yr && !Zr && (0, Hr.jsxs)("div", {
          className: "CubeWarfareScoreLine SmallTextBold",
          children: [(0, Hr.jsx)("span", {
            children: Kr("cubeWarfareHud:yourScore")
          }), (0, Hr.jsx)("b", {
            children: vr
          })]
        })]
      })
    }));

    function Gr(rr) {
      let {
        endsAt: Lr,
        label: tr
      } = rr;
      const pr = (0, qr.h)(Lr);
      return (0, Hr.jsxs)("div", {
        className: "CubeWarfareClock",
        children: [(0, Hr.jsx)("div", {
          className: Nr()("CubeWarfareClockTime", {
            Urgent: pr < 60
          }),
          children: (0, qr.b)(pr)
        }), (0, Hr.jsx)("div", {
          className: "CubeWarfareClockLabel",
          children: tr
        })]
      })
    }

    function Qr(rr) {
      const {
        t: Lr
      } = (0, Br.z)(), tr = Lr => rr.leaderboard.filter((rr => rr[2] === Lr)), pr = {
        team: "Red",
        name: Lr(jr.Red),
        score: rr.redScore,
        members: tr("Red")
      }, sr = {
        team: "Blue",
        name: Lr(jr.Blue),
        score: rr.blueScore,
        members: tr("Blue")
      }, [Kr, Cr] = "Blue" === rr.myTeam ? [sr, pr] : [pr, sr], br = (tr, pr) => (0, Hr.jsxs)("div", {
        className: Nr()("CubeWarfareSide", pr, `Team-${tr.team}`, {
          Mine: tr.team === rr.myTeam
        }),
        style: xr(tr.team, "tdm"),
        children: [tr.team === rr.myTeam && (0, Hr.jsx)("span", {
          className: "CubeWarfareYouTag",
          children: Lr("shootingOverlays:you")
        }), (0, Hr.jsx)("div", {
          className: "CubeWarfareHeads",
          children: tr.members.map((rr => {
            let [Lr, , , , , , tr] = rr;
            return (0, Hr.jsx)("span", {
              className: Nr()("CubeWarfareHead", {
                Dead: !tr
              }),
              children: (0, Hr.jsx)(er.b, {
                playerId: Lr
              })
            }, Lr)
          }))
        }), (0, Hr.jsxs)("div", {
          className: "CubeWarfareSideText",
          children: [(0, Hr.jsx)("div", {
            className: "CubeWarfareSideName",
            children: (0, Hr.jsx)("span", {
              className: "CubeWarfareSideLabel",
              children: tr.name
            })
          }), (0, Hr.jsx)("div", {
            className: "CubeWarfareSideScore SmallTextBold",
            children: tr.score
          })]
        }), (0, Hr.jsx)(zr, {
          score: tr.score,
          target: rr.target
        })]
      });
      return (0, Hr.jsxs)(Hr.Fragment, {
        children: [br(Kr, "Left"), rr.clock, br(Cr, "Right")]
      })
    }

    function Vr(rr) {
      var Lr;
      const {
        t: tr
      } = (0, Br.z)(), pr = (0, er.k)(), sr = null !== (Lr = rr.second) && void 0 !== Lr ? Lr : rr.spectating || rr.playerCount > 1 ? rr.leader : null;
      return (0, Hr.jsxs)(Hr.Fragment, {
        children: [!rr.spectating && (0, Hr.jsxs)("div", {
          className: Nr()("CubeWarfareSide", "Left", "Mine", "Ffa"),
          style: {
            "--team": (0, Zr.Eb)(rr.myTeam)
          },
          children: [(0, Hr.jsx)("span", {
            className: "CubeWarfareYouTag",
            children: tr("shootingOverlays:you")
          }), (0, Hr.jsxs)("div", {
            className: "CubeWarfareSideText",
            children: [(0, Hr.jsx)("div", {
              className: "CubeWarfareSideName",
              children: (0, Hr.jsx)("span", {
                className: "CubeWarfareSideLabel",
                children: tr("cubeWarfareHud:rank", {
                  rank: rr.myRank
                })
              })
            }), (0, Hr.jsx)("div", {
              className: "CubeWarfareSideScore SmallTextBold",
              children: rr.myScore
            })]
          }), (0, Hr.jsx)(zr, {
            score: rr.myScore,
            target: rr.target
          })]
        }), rr.clock, null !== sr && (0, Hr.jsxs)("div", {
          className: Nr()("CubeWarfareSide", "Right", "Ffa"),
          children: [(0, Hr.jsxs)("div", {
            className: "CubeWarfareSideText",
            children: [(0, Hr.jsxs)("div", {
              className: "CubeWarfareSideName",
              children: [(0, Hr.jsx)("span", {
                className: "CubeWarfareSideLabel",
                children: null !== rr.second ? tr("cubeWarfareHud:second") : tr("cubeWarfareHud:leader")
              }), (0, Hr.jsx)("span", {
                className: "CubeWarfareSideWho",
                children: pr(sr[1])
              })]
            }), (0, Hr.jsx)("div", {
              className: "CubeWarfareSideScore SmallTextBold",
              children: sr[2]
            })]
          }), (0, Hr.jsx)(zr, {
            score: sr[2],
            target: rr.target
          })]
        })]
      })
    }

    function zr(rr) {
      let {
        score: Lr,
        target: tr
      } = rr;
      return (0, Hr.jsx)("div", {
        className: Nr()("CubeWarfareStrip", {
          Progress: tr > 0
        }),
        children: tr > 0 && (0, Hr.jsx)("i", {
          style: {
            transform: `scaleX(${Math.min(1,Lr/tr)})`
          }
        })
      })
    }
    var Ur = tr(38839);
    const rL = (0, pr.memo)((function(rr) {
      let {
        wire: Lr
      } = rr;
      const {
        isTouchScreen: tr
      } = (0, Ar.q)(["isTouchScreen"]);
      return tr ? (0, Hr.jsx)("div", {
        className: "CubeWarfarePerkColumnTouch",
        children: (0, Hr.jsx)(LL, {
          wire: Lr,
          touch: !0
        })
      }) : (0, Hr.jsx)(Ur.g, {
        placement: "bottomLeft",
        children: (0, Hr.jsx)(LL, {
          wire: Lr
        })
      })
    }));

    function LL(rr) {
      let {
        wire: Lr,
        touch: tr = !1
      } = rr;
      const {
        t: pr
      } = (0, Br.z)(), sr = Lr[11], Kr = Lr[12], Cr = Kr.findIndex((rr => {
        let [, Lr] = rr;
        return sr < Lr
      }));
      return (0, Hr.jsxs)("div", {
        className: "CubeWarfarePerkColumn",
        children: [(0, Hr.jsxs)("div", {
          className: "CubeWarfarePerkPoints SmallTextBold",
          children: [(0, Hr.jsx)(yr.d, {
            name: "crosshairs"
          }), sr]
        }), Kr.map(((rr, Lr) => {
          let [br, kr, Sr, Rr, qr] = rr;
          const Br = sr >= kr,
            ar = 0 === Lr ? 0 : Kr[Lr - 1][1],
            er = Br ? 1 : Lr === Cr ? Math.max(0, (sr - ar) / (kr - ar)) : 0;
          return (0, Hr.jsxs)("div", {
            className: Nr()("CubeWarfarePerk", {
              Active: qr,
              Reached: Br,
              Next: Lr === Cr
            }),
            children: [(0, Hr.jsxs)("div", {
              className: "CubeWarfarePerkTile",
              children: [!Br && (0, Hr.jsx)("div", {
                className: "CubeWarfarePerkFill",
                style: {
                  transform: `scaleY(${er})`
                }
              }), (0, Hr.jsx)(yr.d, {
                name: Rr || "lock"
              })]
            }), (0, Hr.jsxs)("div", {
              className: "CubeWarfarePerkText SmallTextBold",
              children: [(0, Hr.jsx)("span", {
                className: "CubeWarfarePerkName",
                children: Sr || pr("cubeWarfareHud:tier", {
                  tier: br
                })
              }), (0, Hr.jsxs)("small", {
                children: [Br && pr(qr ? "cubeWarfareHud:active" : "cubeWarfareHud:noPerk"), !Br && !tr && pr("cubeWarfareHud:toGo", {
                  count: kr - sr
                }), !Br && tr && (0, Hr.jsxs)(Hr.Fragment, {
                  children: [(0, Hr.jsx)(yr.d, {
                    name: "crosshairs"
                  }), " ", kr]
                })]
              })]
            })]
          }, br)
        }))]
      })
    }
    var tL = tr(41728);
    const pL = ["", "", "cubeWarfareHud:doubleKill", "cubeWarfareHud:tripleKill", "cubeWarfareHud:quadKill", "cubeWarfareHud:rampage"];

    function sL(rr) {
      let {
        store: Lr
      } = rr;
      const tr = kL((0, ur.i)(Lr, "kill"), 2500),
        pr = (0, er.k)();
      return tr ? (0, Hr.jsx)(CL, {
        victimName: pr(tr.wire[2]),
        headshot: tr.wire[4],
        killsThisLife: tr.wire[5],
        gold: tr.wire[6]
      }, tr.seq) : null
    }

    function KL(rr) {
      let {
        store: Lr
      } = rr;
      const tr = kL((0, ur.i)(Lr, "tier"), 3500);
      return tr ? (0, Hr.jsx)(bL, {
        tier: tr.wire[1],
        perk: tr.wire[2],
        icon: tr.wire[3]
      }, tr.seq) : null
    }

    function CL(rr) {
      let {
        victimName: Lr,
        headshot: tr,
        killsThisLife: pr,
        gold: sr
      } = rr;
      const {
        t: Kr
      } = (0, Br.z)(), Cr = pL[Math.min(pr, pL.length - 1)];
      return (0, Hr.jsxs)("div", {
        className: "CubeWarfareKillPop",
        children: [Cr && (0, Hr.jsx)("div", {
          className: "CubeWarfareMultiKill SmallTextBold",
          children: Kr(Cr)
        }), (0, Hr.jsxs)("div", {
          className: "CubeWarfareKillLine SmallTextBold",
          children: [(0, Hr.jsx)("span", {
            className: "CubeWarfareKillTag",
            children: Kr("cubeWarfareHud:eliminated")
          }), (0, Hr.jsx)("span", {
            className: "CubeWarfareKillName",
            children: Lr
          })]
        }), (0, Hr.jsxs)("div", {
          className: "CubeWarfareKillRewards",
          children: [sr > 0 && (0, Hr.jsxs)("span", {
            className: "CubeWarfareReward Gold SmallTextBold",
            children: [`+${sr}`, (0, Hr.jsx)(yr.d, {
              name: "coins",
              className: "CubeWarfareCoin"
            })]
          }), tr && (0, Hr.jsxs)("span", {
            className: "CubeWarfareReward Headshot SmallTextBold",
            children: [(0, Hr.jsx)(yr.d, {
              name: "crosshairs"
            }), Kr("shootingOverlays:headshot")]
          })]
        })]
      })
    }

    function bL(rr) {
      let {
        tier: Lr,
        perk: tr,
        icon: pr
      } = rr;
      const {
        t: sr
      } = (0, Br.z)();
      return (0, Hr.jsxs)("div", {
        className: "CubeWarfareTierBanner",
        children: [(0, Hr.jsx)("div", {
          className: "CubeWarfareTierIcon",
          children: (0, Hr.jsx)(yr.d, {
            name: pr || "crosshairs"
          })
        }), (0, Hr.jsxs)("div", {
          children: [(0, Hr.jsx)("div", {
            className: "CubeWarfareTierTitle",
            children: sr("cubeWarfareHud:tierReached", {
              tier: Lr
            })
          }), (0, Hr.jsx)("div", {
            className: "CubeWarfareTierPerk SmallTextBold",
            children: tr ? sr("cubeWarfareHud:perkActive", {
              perk: tr
            }) : sr("cubeWarfareHud:noPerk")
          })]
        })]
      })
    }

    function kL(rr, Lr) {
      return (0, tL.b)(rr ? rr.at + Lr : 0), rr && performance.now() - rr.at < Lr ? rr : null
    }
    var SL = tr(3644);

    function RL() {
      var rr, Lr;
      const tr = null === (rr = (0, SL.g)("currencyAmounts")) || void 0 === rr || null === (Lr = rr.gold) || void 0 === Lr ? void 0 : Lr.amount,
        [sr, Kr] = (0, pr.useState)(0),
        Cr = (0, pr.useRef)(tr);
      return (0, pr.useEffect)((() => {
        void 0 !== tr && void 0 !== Cr.current && tr > Cr.current && Kr((rr => rr + 1)), Cr.current = tr
      }), [tr]), void 0 === tr ? null : (0, Hr.jsx)(Ur.g, {
        placement: "statBars",
        children: (0, Hr.jsxs)("div", {
          className: Nr()("CubeWarfareWallet SmallTextBold", {
            Bump: sr > 0
          }),
          children: [(0, Hr.jsx)(yr.d, {
            name: "coins",
            className: "CubeWarfareCoin"
          }), tr]
        }, sr)
      })
    }

    function NL(rr) {
      let {
        endsAt: Lr
      } = rr;
      return 0 === Lr ? null : (0, Hr.jsx)(qL, {
        endsAt: Lr
      }, Lr)
    }

    function yL(rr) {
      let {
        endsAt: Lr
      } = rr;
      return (0, tL.b)(Lr), Lr <= performance.now() ? null : (0, Hr.jsx)("div", {
        className: "CubeWarfareProtectionEdge"
      })
    }

    function qL(rr) {
      let {
        endsAt: Lr
      } = rr;
      const {
        t: tr
      } = (0, Br.z)(), [sr] = (0, pr.useState)((() => Math.max(0, Lr - performance.now())));
      return (0, tL.b)(Lr), Lr <= performance.now() ? null : (0, Hr.jsxs)("div", {
        className: "CubeWarfareProtection",
        children: [(0, Hr.jsx)(yr.d, {
          name: "shield-halved",
          className: "CubeWarfareProtectionIcon"
        }), (0, Hr.jsxs)("div", {
          className: "CubeWarfareProtectionText SmallTextBold",
          children: [tr("cubeWarfareHud:spawnProtected"), (0, Hr.jsx)("small", {
            children: tr("cubeWarfareHud:spawnProtectedHint")
          })]
        }), (0, Hr.jsx)("div", {
          className: "CubeWarfareProtectionDrain",
          style: {
            "--cubeWarfareDrainMs": `${sr}ms`
          }
        })]
      })
    }
    var BL = tr(41719),
      aL = tr(2299);
    const eL = rr => {
      var Lr;
      const tr = null === (Lr = rr.attributes.customAttributes) || void 0 === Lr ? void 0 : Lr.shotsLeft;
      return "number" === typeof tr && rr.clipSize ? (0, Hr.jsx)(ZL, {
        item: rr,
        shotsLeft: tr,
        clipSize: rr.clipSize
      }) : null
    };

    function ZL(rr) {
      let {
        item: Lr,
        shotsLeft: tr,
        clipSize: sr
      } = rr;
      const {
        t: Kr
      } = (0, Br.z)(), Cr = function(rr, Lr, tr) {
        const [sr, Kr] = (0, pr.useState)(null), Cr = (0, pr.useRef)(rr), br = (0, pr.useRef)(0);
        return (0, dr.d)("middleScreenBarInitiate", (rr => {
          let {
            duration: tr
          } = rr;
          tr >= 400 && Cr.current < Lr && Kr({
            key: ++br.current,
            ms: tr
          })
        })), (0, dr.d)("middleScreenBarRemove", (() => {
          Kr(null)
        })), (0, pr.useEffect)((() => {
          const Lr = rr > Cr.current;
          Cr.current = rr, Lr && Kr(null)
        }), [rr]), (0, pr.useEffect)((() => {
          Kr(null)
        }), [tr]), (0, pr.useEffect)((() => {
          if (!sr) return;
          const rr = window.setTimeout((() => {
            Kr(null)
          }), sr.ms);
          return () => {
            window.clearTimeout(rr)
          }
        }), [sr]), sr
      }(tr, sr, Lr.instance), br = tr <= Math.ceil(.25 * sr);
      return (0, Hr.jsx)(Ur.g, {
        placement: "statBars",
        children: (0, Hr.jsxs)("div", {
          className: Nr()("CubeWarfareAmmo", {
            Low: br,
            Reloading: null !== Cr
          }),
          children: [null === Cr && (0, Hr.jsxs)(Hr.Fragment, {
            children: [(0, Hr.jsx)("span", {
              className: "CubeWarfareAmmoMag SmallTextBold",
              children: tr
            }), (0, Hr.jsx)("span", {
              className: "CubeWarfareAmmoClip SmallTextBold",
              children: `/ ${sr}`
            })]
          }), null !== Cr && (0, Hr.jsxs)("span", {
            className: "CubeWarfareAmmoReloading SmallTextBold",
            children: [Kr("cubeWarfareHud:reloading"), (0, Hr.jsx)("i", {
              className: "CubeWarfareAmmoReloadBar",
              style: {
                "--cubeWarfareReloadMs": `${Cr.ms}ms`
              }
            }, Cr.key)]
          }), (0, Hr.jsx)("span", {
            className: "CubeWarfareAmmoGun",
            children: (0, Hr.jsx)(Mr.b, {
              itemName: Lr.name,
              amount: 0,
              gunTransform: "none"
            })
          }), br && null === Cr && (0, Hr.jsx)(aL.d, {
            noaAction: "ReloadGun",
            className: "CubeWarfareAmmoKey",
            padHidesKey: !0
          })]
        })
      })
    }

    function vL(rr) {
      let {
        store: Lr
      } = rr;
      const tr = (0, ur.i)(Lr, "hud"),
        sr = (0, ur.i)(Lr, "leaderboard"),
        Kr = (0, er.j)();
      ! function(rr) {
        (0, pr.useEffect)((() => {
          const Lr = (0, Ir.q)({
              headshot: (Lr, tr) => {
                var pr;
                const sr = performance.now(),
                  Kr = rr.get("killfeed").findLast((rr => {
                    let {
                      at: pr,
                      wire: Kr
                    } = rr;
                    return Kr[0] === Lr && Kr[1] === tr && sr - pr < 3e3
                  }));
                return null !== (pr = null === Kr || void 0 === Kr ? void 0 : Kr.wire[3]) && void 0 !== pr && pr
              },
              streakLabel: rr => `\xd7${rr}`
            }),
            tr = (0, Ir.n)(eL);
          return () => {
            Lr(), tr()
          }
        }), [rr])
      }(Lr);
      const Cr = tr.wire;
      if (!Cr || "match" !== Cr[1] || Kr) return null;
      const br = !Cr[7];
      return (0, Hr.jsxs)("div", {
        className: "CubeWarfareHud",
        children: [(0, Hr.jsx)(mr, {
          wire: Cr,
          endsAt: tr.endsAt,
          leaderboard: sr
        }), br && (0, Hr.jsxs)(Hr.Fragment, {
          children: [(0, Hr.jsx)(rL, {
            wire: Cr
          }), (0, Hr.jsx)(wL, {
            store: Lr,
            protectionEndsAt: tr.spawnProtectionEndsAt
          }), (0, Hr.jsx)(RL, {}), (0, Hr.jsx)(yL, {
            endsAt: tr.spawnProtectionEndsAt
          })]
        })]
      })
    }

    function wL(rr) {
      let {
        store: Lr,
        protectionEndsAt: tr
      } = rr;
      const {
        isTouchScreen: pr
      } = (0, Ar.q)(["isTouchScreen"]), sr = (0, dr.g)("aimingOverlay", "none"), Kr = (0, Hr.jsx)(NL, {
        endsAt: tr
      }), Cr = (0, Hr.jsx)(KL, {
        store: Lr
      }), br = (0, Hr.jsx)(sL, {
        store: Lr
      });
      if (!pr) return (0, Hr.jsxs)(BL.d, {
        place: "OverHotbar",
        children: [Kr, Cr, br]
      });
      const kr = "sniper" === sr;
      return (0, Hr.jsxs)(Hr.Fragment, {
        children: [(0, Hr.jsxs)(BL.d, {
          place: "AboveCrosshair",
          hidden: kr,
          children: [Kr, br]
        }), (0, Hr.jsx)(BL.d, {
          place: "BelowCrosshair",
          hidden: kr,
          children: Cr
        })]
      })
    }
    var xL = tr(41733),
      jL = tr(375),
      gL = tr(1678),
      cL = tr(41739),
      lL = tr(41748);

    function fL(rr) {
      var Lr;
      let {
        store: tr,
        variation: pr,
        state: sr
      } = rr;
      const {
        t: Kr
      } = (0, Br.z)(), Cr = (0, ur.i)(tr, "death"), br = (0, ur.i)(tr, "leaderboard"), kr = (0, er.k)(), Sr = (0, lL.b)(Cr, sr.alive), [, Rr, Nr, qr, ar, Zr, xr, jr, gr] = null !== Sr && void 0 !== Sr ? Sr : [], cr = "player" === Rr && "" !== Nr, lr = null === (Lr = br.find((rr => rr[0] === Nr))) || void 0 === Lr ? void 0 : Lr[2];
      return (0, Hr.jsxs)("div", {
        className: "ShootingDeathCard MatchDeathCard",
        style: {
          "--team": cr && lr ? wr(lr, pr) : void 0
        },
        children: [(0, Hr.jsx)(cL.b, {
          killerId: cr && null !== Nr && void 0 !== Nr ? Nr : null,
          eyebrow: cr && Kr(`${vr}killedBy`),
          title: cr ? kr(null !== qr && void 0 !== qr ? qr : "") : Kr(uL(Rr)),
          detail: ar && (0, Hr.jsxs)(Hr.Fragment, {
            children: [(0, Hr.jsx)("span", {
              className: "ShootingDeathGun",
              children: (0, Hr.jsx)(Mr.b, {
                itemName: ar,
                amount: 0,
                gunTransform: "none"
              })
            }), (0, Hr.jsx)("span", {
              children: ar
            }), Zr && (0, Hr.jsxs)("span", {
              className: "ShootingDeathHeadshot",
              children: [(0, Hr.jsx)(yr.d, {
                name: "crosshairs"
              }), " ", Kr(`${vr}headshot`)]
            })]
          }),
          state: sr
        }), Sr && (0, Hr.jsxs)("div", {
          className: "ShootingDeathLife",
          children: [(0, Hr.jsx)(er.d, {
            value: String(xr),
            label: Kr(`${vr}killsThisLife`)
          }), (0, Hr.jsx)(er.d, {
            icon: (0, Hr.jsx)(yr.d, {
              name: "crosshairs"
            }),
            value: String(jr),
            label: Kr(`${vr}streakPoints`)
          }), (0, Hr.jsx)(er.d, {
            icon: (0, Hr.jsx)(yr.d, {
              name: "coins"
            }),
            value: `+${gr}`,
            label: Kr(`${vr}goldEarned`),
            gold: !0
          })]
        }), (0, Hr.jsxs)("div", {
          className: "ShootingDeathActions",
          children: [(0, Hr.jsx)(gL.d, {
            className: "ShootingDeathLoadout",
            onClick: () => {
              Ar.d.set({
                openEverythingMenuName: jL.o.SHOP
              })
            },
            touchPressOn: "pointerup",
            children: (0, Hr.jsxs)("span", {
              className: "ShootingDeathLoadoutText",
              children: [Kr(`${vr}changeLoadout`), (0, Hr.jsx)(aL.d, {
                noaAction: "OpenShop",
                padHidesKey: !0
              })]
            })
          }), (0, Hr.jsx)("div", {
            className: "ShootingDeathStatus FullyFancyText",
            children: sr.status
          })]
        })]
      })
    }

    function uL(rr) {
      switch (rr) {
        case "self":
          return `${vr}diedSelf`;
        case "void":
          return `${vr}diedVoid`;
        default:
          return "respawnPage:youDied"
      }
    }
    var HL = tr(2282);
    const EL = [1, 0, 2],
      YL = [`${vr}place1`, `${vr}place2`, `${vr}place3`],
      FL = [`${vr}place1Short`, `${vr}place2Short`, `${vr}place3Short`],
      iL = {
        streak: `${vr}reasonTimeUp_streak`,
        diamonds: `${vr}reasonTimeUp_diamonds`,
        kills: `${vr}reasonTimeUp_kills`
      },
      nL = {
        streak: null,
        diamonds: `${vr}reasonTarget_diamonds`,
        kills: `${vr}reasonTarget_kills`
      };

    function DL(rr) {
      let {
        store: Lr
      } = rr;
      const tr = (0, ur.i)(Lr, "roundEnd"),
        pr = (0, ur.i)(Lr, "hud").wire,
        sr = (0, HL.i)("localPlayerAlive"),
        Kr = (0, qr.h)(tr.lobbyAt),
        Cr = (0, er.j)();
      return "roundEnd" !== tr.wire[0] || !pr || !sr || Kr <= 0 || Cr ? null : (0, Hr.jsx)(TL, {
        wire: tr.wire,
        hud: pr,
        lobbyAt: tr.lobbyAt,
        secondsLeft: Kr
      }, tr.lobbyAt)
    }
    const TL = (0, pr.memo)((function(rr) {
      let {
        wire: Lr,
        hud: tr,
        lobbyAt: sr,
        secondsLeft: Kr
      } = rr;
      const {
        t: Cr
      } = (0, Br.z)(), [br] = (0, pr.useState)((() => Math.max(0, sr - performance.now()))), kr = (0, er.k)(), [, Sr, Rr, qr, , ar, Zr, wr, gr, cr, , lr, ur, Er, Yr, Fr, ir, nr] = Lr, [, , Dr, Tr, , Jr, Wr, Pr] = tr, or = "tdm" === Dr, Or = rr => rr === Wr ? Cr(`${vr}teamYours`, {
        team: Cr(jr[rr])
      }) : Cr(jr[rr]);
      return (0, Hr.jsxs)("div", {
        className: Nr()("ShootingResults", "win" === Sr ? "Won" : "Lost"),
        style: {
          "--lobbyMs": `${nr}ms`,
          "--lobbyElapsedMs": `${Math.max(0,nr-br)}ms`
        },
        children: [(0, Hr.jsx)(er.c, {
          children: JL(Cr, Lr, or, Pr, kr)
        }), (0, Hr.jsxs)("div", {
          className: "ShootingResultsScore FullyFancyText",
          children: [or && (0, Hr.jsxs)(Hr.Fragment, {
            children: [(0, Hr.jsx)("span", {
              className: "ShootingResultsTeam",
              children: Or("Red")
            }), (0, Hr.jsx)("b", {
              style: xr("Red", "tdm"),
              children: wr
            }), (0, Hr.jsx)("span", {
              className: "ShootingResultsDash",
              children: "\u2013"
            }), (0, Hr.jsx)("b", {
              style: xr("Blue", "tdm"),
              children: gr
            }), (0, Hr.jsx)("span", {
              className: "ShootingResultsTeam",
              children: Or("Blue")
            })]
          }), !or && ("win" === Sr || "" !== ar) && (0, Hr.jsxs)(Hr.Fragment, {
            children: [(0, Hr.jsx)("span", {
              className: "ShootingResultsTeam",
              children: "win" === Sr ? Cr(`${vr}youWonWith`) : Cr(`${vr}playerWonWith`, {
                name: kr(ar)
              })
            }), (0, Hr.jsx)("b", {
              style: xr(qr, "ffa"),
              children: cr
            })]
          })]
        }), (0, Hr.jsx)("div", {
          className: "ShootingResultsWhy SmallTextBold",
          children: WL(Cr, Zr, or, fr(Tr), Jr)
        }), lr.length > 0 && (0, Hr.jsx)("div", {
          className: "ShootingResultsPodium",
          children: EL.filter((rr => rr < lr.length)).map((rr => (0, Hr.jsx)(PL, {
            entry: lr[rr],
            place: rr,
            mvp: lr[rr][0] === ur,
            tdm: or
          }, rr)))
        }), !Pr && (0, Hr.jsxs)("div", {
          className: "ShootingResultsYou",
          children: [(0, Hr.jsx)(er.d, {
            value: String(Er),
            label: Cr(`${vr}kills`)
          }), (0, Hr.jsx)(er.d, {
            value: String(Yr),
            label: Cr(`${vr}deaths`)
          }), (0, Hr.jsx)(er.d, {
            icon: (0, Hr.jsx)(yr.d, {
              name: "crosshairs"
            }),
            value: String(Fr),
            label: Cr(`${vr}bestStreak`)
          }), (0, Hr.jsx)(er.d, {
            icon: (0, Hr.jsx)(yr.d, {
              name: "coins"
            }),
            value: `+${ir}`,
            label: Cr(`${vr}goldEarned`),
            gold: !0
          })]
        }), (0, Hr.jsxs)("div", {
          className: "ShootingResultsNext SmallTextBold",
          children: [(0, Hr.jsx)("span", {
            children: Cr(`${vr}backToLobby`, {
              seconds: String(Kr)
            })
          }), (0, Hr.jsx)("span", {
            className: "ShootingResultsBar",
            children: (0, Hr.jsx)("i", {})
          })]
        })]
      })
    }));

    function JL(rr, Lr, tr, pr, sr) {
      const [, Kr, Cr, br, , kr] = Lr;
      return pr && tr ? rr(`${vr}teamWins`, {
        team: cr(br) ? rr(jr[br]) : br
      }) : pr ? "" === kr ? rr(`${vr}matchOver`) : rr(`${vr}playerWins`, {
        name: sr(kr)
      }) : "win" === Kr ? rr(`${vr}victory`) : tr || 0 === Cr ? rr(`${vr}defeat`) : Cr <= YL.length ? rr(YL[Cr - 1]) : rr(`${vr}placeNth`, {
        place: String(Cr)
      })
    }

    function WL(rr, Lr, tr, pr, sr) {
      switch (Lr) {
        case "timeUp":
          return rr(iL[pr]);
        case "target": {
          const Lr = nL[pr];
          return Lr && sr > 0 ? rr(Lr, {
            target: String(sr)
          }) : rr(`${vr}reasonTarget`)
        }
        case "lastTeam":
          return rr(tr ? `${vr}reasonLastTeam` : `${vr}reasonLastPlayer`)
      }
    }

    function PL(rr) {
      let {
        entry: Lr,
        place: tr,
        mvp: pr,
        tdm: sr
      } = rr;
      const {
        t: Kr
      } = (0, Br.z)(), Cr = (0, er.k)(), [br, kr, Sr, Rr, qr] = Lr, ar = (0, er.h)();
      return (0, Hr.jsxs)("div", {
        className: Nr()("ShootingPodiumCard", `Place${tr+1}`, {
          Mvp: pr,
          Mine: br === ar,
          Team: sr
        }),
        style: sr ? xr(Sr, "tdm") : void 0,
        children: [pr && (0, Hr.jsx)("span", {
          className: "ShootingPodiumCrown",
          children: (0, Hr.jsx)(yr.d, {
            name: "crown"
          })
        }), (0, Hr.jsx)("div", {
          className: "ShootingPodiumHead",
          children: (0, Hr.jsx)(er.b, {
            playerId: br
          })
        }), (0, Hr.jsxs)("div", {
          className: "ShootingPodiumPlace SmallTextBold",
          children: [Kr(FL[tr]), pr && ` \xb7 ${Kr(`${vr}mvp`)}`]
        }), (0, Hr.jsx)("div", {
          className: "ShootingPodiumName SmallTextBold",
          children: Cr(kr)
        }), (0, Hr.jsx)("div", {
          className: "ShootingPodiumStats SmallTextBold",
          children: Kr(`${vr}podiumStats`, {
            kills: String(Rr),
            score: String(qr)
          })
        })]
      })
    }

    function oL(rr) {
      var Lr, tr;
      let {
        store: sr,
        variation: Kr
      } = rr;
      const br = "lobby" !== (null !== (Lr = null === (tr = (0, ur.i)(sr, "hud").wire) || void 0 === tr ? void 0 : tr[1]) && void 0 !== Lr ? Lr : "lobby");
      return (0, xL.d)(br), (0, pr.useEffect)((() => (0, Cr.N)((rr => (0, Hr.jsx)(fL, {
        store: sr,
        variation: Kr,
        state: rr
      })))), [sr, Kr]), (0, Hr.jsx)(DL, {
        store: sr
      })
    }

    function OL(rr) {
      return (0, Hr.jsxs)(Hr.Fragment, {
        children: [(0, Hr.jsx)(vL, {
          ...rr
        }), (0, Hr.jsx)(oL, {
          ...rr
        }), (0, Hr.jsx)(or, {
          ...rr
        })]
      })
    }
    const AL = "CubeWarfareUi",
      dL = "CubeWarfareFfa",
      IL = function(rr, Lr, tr, Kr) {
        let {
          localPlayerId: Rr
        } = Kr;
        const Nr = new Tr,
          yr = "tdm" === tr ? "tdm" : "ffa";
        let qr = null,
          Br = null,
          ar = null;
        return {
          onCreate: rr => {
            document.body.classList.add(AL), document.body.classList.toggle(dL, "ffa" === yr), Br = new kr.d(rr, Rr), ar = (0, Sr.h)(rr), qr = (0, Cr.P)((0, pr.createElement)(pr.Fragment, null, (0, pr.createElement)(br.b, {
              controller: Br
            }), (0, pr.createElement)(OL, {
              store: Nr,
              votes: ar,
              variation: yr
            })), {
              content: (0, pr.createElement)(Fr, {
                store: Nr,
                variation: yr
              })
            })
          },
          onClose: () => {
            var rr, Lr, tr;
            document.body.classList.remove(AL, dL), null === (rr = qr) || void 0 === rr || rr(), qr = null, null === (Lr = Br) || void 0 === Lr || Lr.dispose(), Br = null, null === (tr = ar) || void 0 === tr || tr.dispose(), ar = null
          },
          onAfterRender: (rr, Lr) => {
            var tr;
            null === (tr = Br) || void 0 === tr || tr.frame(Lr.cameraHeading)
          },
          onReceivedMessageFromServer: (rr, Lr) => {
            if (Nr.WN(rr, Lr), rr === sr) {
              var tr;
              const rr = Nr.get("lobby").wire;
              null === (tr = ar) || void 0 === tr || tr.onCards("lobby" === rr[0] ? rr[9] : [])
            }
          }
        }
      }
  },
  41719: (rr, Lr, tr) => {
    tr.d(Lr, {
      d: () => br
    });
    var pr = tr(1218),
      sr = tr.n(pr),
      Kr = tr(38839),
      Cr = tr(1423);

    function br(rr) {
      let {
        place: Lr,
        hidden: tr = !1,
        children: pr
      } = rr;
      return "OverHotbar" !== Lr ? (0, Cr.jsx)("div", {
        className: sr()("ClientGameCentreSlot", Lr, {
          Hidden: tr
        }),
        children: pr
      }) : (0, Cr.jsx)(Kr.g, {
        children: (0, Cr.jsx)("div", {
          className: "ClientGameOverHotbar",
          children: (0, Cr.jsx)("div", {
            className: "ClientGameCentreSlot OverHotbar",
            children: pr
          })
        })
      })
    }
  },
  41940: (rr, Lr, tr) => {
    tr.d(Lr, {
      b: () => Kr
    });
    var pr = tr(72),
      sr = tr(1423);
    const Kr = (0, pr.memo)((function(rr) {
      let {
        controller: Lr
      } = rr;
      return (0, sr.jsxs)("div", {
        className: "DamageFeedback",
        ref: Lr.bindElement,
        children: [(0, sr.jsx)("div", {
          className: "DamageFeedbackLow",
          children: (0, sr.jsx)("div", {
            className: "DamageFeedbackShade"
          })
        }), (0, sr.jsx)("div", {
          className: "DamageFeedbackArcs"
        })]
      })
    }))
  },
  41937: (rr, Lr, tr) => {
    tr.d(Lr, {
      d: () => br
    });
    var pr = tr(33);
    const sr = "DamageFeedbackArcsShown",
      Kr = .45,
      Cr = .2;
    class br {
      constructor(rr, Lr) {
        let {
          arcs: tr = !0,
          edgeGlow: sr = !0,
          lowHealthShade: Kr = !0,
          enabled: Cr = !0
        } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        this.api = rr, this.localPlayerId = Lr, this.root = null, this.lowLayer = null, this.arcLayer = null, this.arcs = [], this.flashes = [], this.lastHealthPool = null, this.lastDrop = {
          frac: 0,
          at: -1 / 0
        }, this.maxHealth = null, this.Xs = 1, this.dead = !1, this.enabled = void 0, this.parts = void 0, this.cameraHeading = 0, this.token = void 0, this.readHealth = NaN, this.readShield = NaN, this.readMaxHealth = NaN, this.bindElement = rr => {
          var Lr, tr;
          this.clearHits(), this.root = rr, this.lowLayer = null !== (Lr = null === rr || void 0 === rr ? void 0 : rr.querySelector(".DamageFeedbackLow")) && void 0 !== Lr ? Lr : null, this.arcLayer = null !== (tr = null === rr || void 0 === rr ? void 0 : rr.querySelector(".DamageFeedbackArcs")) && void 0 !== tr ? tr : null, this.showRoot(), this.drawLow()
        }, this.parts = {
          arcs: tr,
          edgeGlow: sr,
          lowHealthShade: Kr
        }, this.enabled = Cr, this.token = pr.l.subscribe("damagedByOtherPlayer", (rr => {
          let {
            direction: Lr,
            ds: tr
          } = rr;
          this.onHurt(Lr, tr)
        })), this.syncHealth(), this.showCustomDamage()
      }
      UH(rr) {
        rr !== this.enabled && (this.enabled = rr, this.showCustomDamage(), rr || this.clearHits(), this.showRoot())
      }
      frame(rr) {
        this.syncHealth(), this.cameraHeading = rr;
        for (const Lr of this.arcs) this.drawArcAngle(Lr)
      }
      dispose() {
        pr.l.unsubscribe(this.token), this.clearHits(), document.body.classList.remove(sr)
      }
      showCustomDamage() {
        document.body.classList.toggle(sr, this.enabled && this.parts.arcs)
      }
      showRoot() {
        this.root && (this.root.style.display = this.enabled ? "" : "none")
      }
      syncHealth() {
        const rr = this.api.getClientOption(this.localPlayerId, "_health"),
          Lr = this.api.getClientOption(this.localPlayerId, "_shield"),
          tr = this.api.getClientOption(this.localPlayerId, "_totalMaxHealth");
        if (Object.is(rr, this.readHealth) && Object.is(Lr, this.readShield) && Object.is(tr, this.readMaxHealth)) return;
        if (this.readHealth = rr, this.readShield = Lr, this.readMaxHealth = tr, null === rr || void 0 === rr || !tr) return this.lastHealthPool = null, this.maxHealth = null, this.Xs = 1, this.dead = !1, void this.drawLow();
        const pr = rr + (null !== Lr && void 0 !== Lr ? Lr : 0);
        if (null !== this.lastHealthPool && pr < this.lastHealthPool) {
          const rr = performance.now(),
            Lr = (this.lastHealthPool - pr) / tr;
          this.lastDrop = rr - this.lastDrop.at < 300 ? {
            frac: this.lastDrop.frac + Lr,
            at: this.lastDrop.at
          } : {
            frac: Lr,
            at: rr
          }
        }
        this.dead = rr <= 0, this.dead && this.clearHits(), this.lastHealthPool = pr, this.maxHealth = tr, this.Xs = rr > 0 ? rr / tr : 1, this.drawLow()
      }
      onHurt(rr, Lr) {
        if (this.syncHealth(), this.dead || !this.enabled) return;
        const tr = Math.min(1, this.takeDamageFrac(Lr) / .3);
        null !== rr && this.parts.arcs && this.showArc(rr, tr), this.parts.edgeGlow && this.flashEdge(null === rr ? null : rr - this.cameraHeading, .4 + .6 * tr)
      }
      takeDamageFrac(rr) {
        if (void 0 !== rr && this.maxHealth) return rr / this.maxHealth;
        if (performance.now() - this.lastDrop.at >= 300) return .12;
        const {
          frac: Lr
        } = this.lastDrop;
        return this.lastDrop = {
          frac: 0,
          at: -1 / 0
        }, Lr
      }
      drawLow() {
        if (!this.lowLayer || !this.parts.lowHealthShade) return;
        const rr = Sr((Kr - this.Xs) / .25),
          Lr = Sr((Cr - this.Xs) / .15000000000000002),
          tr = this.Xs < Kr;
        this.lowLayer.classList.toggle("Active", tr), this.lowLayer.classList.toggle("Critical", this.Xs < Cr), this.lowLayer.style.opacity = String(tr ? .55 + .3 * rr + .15 * Lr : 0)
      }
      showArc(rr, Lr) {
        var tr, pr;
        if (!this.arcLayer) return;
        let sr = this.arcs.find((Lr => kr(Lr.direction, rr) < .6));
        if (!sr) {
          const Lr = document.createElement("div");
          Lr.className = "DamageFeedbackArc", Lr.appendChild(document.createElement("div")).className = "DamageFeedbackArcBand", this.arcLayer.appendChild(Lr), sr = {
            element: Lr,
            direction: rr,
            drawnAngle: null,
            fade: null,
            pop: null
          }, this.arcs.push(sr)
        }
        sr.direction = rr, this.drawArcAngle(sr);
        const Kr = sr.fade ? Number(getComputedStyle(sr.element).opacity) : 0;
        null === (tr = sr.fade) || void 0 === tr || tr.cancel(), null === (pr = sr.pop) || void 0 === pr || pr.cancel(), sr.element.style.opacity = "1";
        const Cr = sr.element.animate([{
          opacity: Kr
        }, {
          opacity: 1
        }], 144);
        sr.fade = Cr, sr.pop = sr.element.animate([{
          scale: 1.1 + (1.16 - 1.1) * Lr
        }, {
          scale: 1
        }], {
          duration: 160,
          easing: "cubic-bezier(0.2, 0.7, 0.3, 1)"
        });
        const br = sr;
        Cr.onfinish = () => {
          if (br.fade !== Cr) return;
          const rr = br.element.animate([{
            opacity: 1
          }, {
            opacity: 0
          }], {
            delay: 936,
            duration: 864,
            easing: "cubic-bezier(0.4, 0, 0.7, 1)",
            fill: "forwards"
          });
          rr.startTime = Cr.startTime, br.fade = rr, rr.onfinish = () => {
            br.fade === rr && (br.element.remove(), Rr(this.arcs, br))
          }
        }
      }
      drawArcAngle(rr) {
        const Lr = rr.direction - this.cameraHeading;
        (null === rr.drawnAngle || Math.abs(Lr - rr.drawnAngle) > .005) && (rr.drawnAngle = Lr, rr.element.style.rotate = `${Lr}rad`)
      }
      flashEdge(rr, Lr) {
        var tr, pr, sr;
        if (!this.root) return;
        let Kr = this.flashes.find((Lr => null === Lr.angle || null === rr ? Lr.angle === rr : kr(Lr.angle, rr) < .5));
        if (!Kr) {
          const Lr = document.createElement("div");
          Lr.className = "DamageFeedbackFlash";
          const tr = Lr.appendChild(document.createElement("div"));
          tr.className = "DamageFeedbackFlashGlow", this.root.insertBefore(Lr, this.arcLayer), Kr = {
            element: Lr,
            glow: tr,
            angle: rr,
            level: 0,
            animation: null
          }, this.flashes.push(Kr)
        }
        const Cr = null === (tr = Kr.animation) || void 0 === tr || null === (pr = tr.effect) || void 0 === pr ? void 0 : pr.getComputedTiming().progress,
          br = null === Cr || void 0 === Cr ? 0 : Kr.level * (1 - Cr);
        Kr.level = Math.min(1, Math.max(Lr, br + .6 * Lr)), Kr.angle = rr;
        const {
          x: Sr,
          y: Nr,
          rx: yr,
          ry: qr
        } = function(rr, Lr) {
          const tr = window.innerWidth,
            pr = window.innerHeight;
          if (null === rr) return {
            x: tr / 2,
            y: pr / 2,
            rx: 0,
            ry: 0
          };
          const sr = Math.sin(rr),
            Kr = -Math.cos(rr),
            Cr = tr / 2 / Math.max(1e-6, Math.abs(sr)),
            br = pr / 2 / Math.max(1e-6, Math.abs(Kr)),
            kr = Math.min(Cr, br),
            Sr = Math.round(tr / 2 + sr * kr),
            Rr = Math.round(pr / 2 + Kr * kr),
            Nr = pr / 100 * (.85 + .25 * Lr),
            yr = Cr <= br,
            qr = Math.round((yr ? 30 : 74) * Nr),
            Br = Math.round((yr ? 58 : 26) * Nr);
          return {
            x: Sr,
            y: Rr,
            rx: qr,
            ry: Br
          }
        }(rr, Kr.level), {
          style: Br
        } = Kr.glow;
        Kr.glow.classList.toggle("Everywhere", null === rr), Br.setProperty("--glowX", `${Sr}px`), Br.setProperty("--glowY", `${Nr}px`), Br.setProperty("--glowRx", `${yr}px`), Br.setProperty("--glowRy", `${qr}px`), Kr.element.style.transformOrigin = `${Sr}px ${Nr}px`, null === (sr = Kr.animation) || void 0 === sr || sr.cancel();
        const ar = Kr.element.animate([{
          opacity: 0,
          scale: .82,
          easing: "cubic-bezier(0.2, 0.8, 0.3, 1)"
        }, {
          opacity: Kr.level,
          scale: 1,
          offset: .12,
          easing: "linear"
        }, {
          opacity: .8 * Kr.level,
          offset: .38,
          easing: "cubic-bezier(0.4, 0, 0.7, 1)"
        }, {
          opacity: 0,
          scale: .92
        }], {
          duration: 520 + 180 * Kr.level
        });
        Kr.animation = ar;
        const er = Kr;
        ar.onfinish = () => {
          er.animation === ar && (er.element.remove(), Rr(this.flashes, er))
        }
      }
      clearHits() {
        for (const pr of this.arcs) {
          var rr, Lr;
          null === (rr = pr.fade) || void 0 === rr || rr.cancel(), pr.fade = null, null === (Lr = pr.pop) || void 0 === Lr || Lr.cancel(), pr.element.remove()
        }
        this.arcs.length = 0;
        for (const pr of this.flashes) {
          var tr;
          null === (tr = pr.animation) || void 0 === tr || tr.cancel(), pr.element.remove()
        }
        this.flashes.length = 0
      }
    }

    function kr(rr, Lr) {
      return Math.abs(Math.atan2(Math.sin(rr - Lr), Math.cos(rr - Lr)))
    }

    function Sr(rr) {
      return Math.max(0, Math.min(1, rr))
    }

    function Rr(rr, Lr) {
      const tr = rr.indexOf(Lr); - 1 !== tr && rr.splice(tr, 1)
    }
  },
  41688: (rr, Lr, tr) => {
    tr.d(Lr, {
      b: () => br
    });
    var pr = tr(38839),
      sr = tr(2282),
      Kr = tr(41671),
      Cr = tr(1423);

    function br(rr) {
      let {
        status: Lr,
        cards: tr
      } = rr;
      const br = (0, sr.i)("localPlayerAlive");
      return (0, Kr.j)() ? null : (0, Cr.jsxs)(Cr.Fragment, {
        children: [Lr, br && tr && (0, Cr.jsx)(pr.g, {
          children: tr
        })]
      })
    }
  },
  41696: (rr, Lr, tr) => {
    tr.d(Lr, {
      e: () => ar,
      i: () => Zr,
      j: () => qr,
      n: () => er
    });
    var pr = tr(72),
      sr = tr(1218),
      Kr = tr.n(sr),
      Cr = tr(1554),
      br = tr(36100),
      kr = tr(38865),
      Sr = tr(26),
      Rr = tr(1317),
      Nr = tr(1423);
    const yr = 10;

    function qr(rr) {
      let {
        waiting: Lr,
        startsAt: tr,
        children: sr
      } = rr;
      const [Kr, Cr] = (0, pr.useState)(null), [kr, Sr] = (0, pr.useState)(null), Rr = (0, br.o)(Kr, kr);
      return (0, Nr.jsx)("div", {
        ref: Sr,
        className: "LobbyStatusContainer",
        style: null === Rr ? void 0 : {
          top: Rr
        },
        children: (0, Nr.jsxs)("div", {
          ref: Cr,
          className: "LobbyStatus",
          children: [(0, Nr.jsx)(Br, {
            waiting: Lr,
            startsAt: tr
          }), void 0 !== sr && (0, Nr.jsx)("div", {
            className: "LobbyStatusRow",
            children: sr
          })]
        })
      })
    }

    function Br(rr) {
      let {
        waiting: Lr,
        startsAt: tr
      } = rr;
      const {
        t: pr
      } = (0, Rr.z)(), sr = (0, kr.h)(Lr ? 0 : tr);
      return (0, Nr.jsxs)("div", {
        className: "LobbyCountdown",
        children: [Lr && (0, Nr.jsx)("span", {
          className: "LobbyCountdownLabel",
          children: pr("clientGameLobby:waiting")
        }), !Lr && (0, Nr.jsxs)(Nr.Fragment, {
          children: [(0, Nr.jsx)("span", {
            className: "LobbyCountdownLabel",
            children: pr("clientGameLobby:startingIn")
          }), (0, Nr.jsx)("span", {
            className: Kr()("LobbyCountdownTime", {
              Soon: sr < yr
            }),
            children: (0, kr.b)(sr)
          })]
        })]
      })
    }

    function ar(rr) {
      let {
        count: Lr,
        cap: tr,
        mine: pr,
        style: sr,
        label: Cr,
        className: br,
        title: kr
      } = rr;
      const {
        t: Sr
      } = (0, Rr.z)();
      return (0, Nr.jsxs)("span", {
        className: Kr()("LobbyPad", br, {
          Mine: pr,
          Full: Lr >= tr
        }),
        style: sr,
        title: kr,
        children: [Cr, (0, Nr.jsx)("span", {
          className: "LobbyPadCount",
          children: Sr("clientGameLobby:teamCount", {
            count: Lr,
            cap: tr
          })
        })]
      })
    }

    function er(rr) {
      let {
        onPad: Lr
      } = rr;
      const {
        t: tr
      } = (0, Rr.z)(), {
        isTouchScreen: pr
      } = (0, Sr.q)(["isTouchScreen"]);
      return (0, Nr.jsx)("span", {
        className: "LobbyTeamHint",
        children: tr(pr ? "clientGameLobby:teamHintTouch" : Lr ? "clientGameLobby:teamHintSwitch" : "clientGameLobby:teamHintPick")
      })
    }

    function Zr(rr) {
      let {
        count: Lr,
        max: tr
      } = rr;
      const {
        t: pr
      } = (0, Rr.z)();
      return (0, Nr.jsxs)("span", {
        className: "LobbyPlayers",
        children: [(0, Nr.jsx)(Cr.d, {
          name: "user-group"
        }), pr("clientGameLobby:players", {
          count: Lr,
          max: tr
        })]
      })
    }
  },
  41648: (rr, Lr, tr) => {
    tr.d(Lr, {
      d: () => Cr,
      h: () => kr
    });
    var pr = tr(41657),
      sr = tr(33),
      Kr = tr(40872);
    const Cr = "clientGame:mapVote";
    class br {
      constructor(rr, Lr) {
        let tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new Kr.c;
        this.qN = rr, this.sendCommand = Lr, this.pacer = tr, this.view = {
          hidden: !1,
          pending: null
        }, this.unsent = !1, this.cardsKey = "", this.pendingTimer = null, this.unsubscribePacer = void 0, this.vote = rr => {
          this.unsent = !0, this.set({
            ...this.view,
            pending: rr
          }), this.flush()
        }, this.setHidden = rr => {
          this.set({
            ...this.view,
            hidden: rr
          })
        }, this.flush = () => {
          const rr = this.view.pending;
          this.unsent && null !== rr && this.pacer.tryStart() && (this.unsent = !1, this.sendCommand(`${pr.c} ${rr}`), this.clearPendingTimer(), this.pendingTimer = setTimeout((() => {
            this.pendingTimer = null, this.unsent || this.view.pending !== rr || this.set({
              ...this.view,
              pending: null
            })
          }), 5e3))
        }, this.unsubscribePacer = tr.subscribe(this.flush)
      }
      getView() {
        return this.view
      }
      onCards(rr) {
        const Lr = rr.map((rr => rr[0])).join("\n");
        if (Lr !== this.cardsKey) return this.cardsKey = Lr, this.unsent = !1, void this.set({
          hidden: !1,
          pending: null
        });
        const tr = this.view.pending;
        if (null === tr) return;
        const pr = rr.find((rr => rr[0] === tr));
        (!pr || pr[6] && !this.unsent) && (this.unsent = !1, this.set({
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
      set(rr) {
        this.view = rr, this.qN(rr)
      }
    }

    function kr(rr) {
      return new br((rr => {
        sr.l.qN(Cr, rr, !0)
      }), (Lr => {
        rr.sendCommand(Lr)
      }))
    }
  },
  41704: (rr, Lr, tr) => {
    tr.d(Lr, {
      d: () => Er
    });
    var pr = tr(72),
      sr = tr(1218),
      Kr = tr.n(sr),
      Cr = tr(3336),
      br = tr(41657),
      kr = tr(3215),
      Sr = tr(1554),
      Rr = tr(3230),
      Nr = tr(2369),
      yr = tr(3227),
      qr = tr(1678),
      Br = tr(6169),
      ar = tr(3534),
      er = tr(2299),
      Zr = tr(5684),
      vr = tr(3939),
      wr = tr(1669),
      xr = tr(26),
      jr = tr(2282),
      gr = tr(1317),
      cr = tr(1696),
      lr = tr(41648),
      fr = tr(1423);
    const ur = "MapVoteStripOpen",
      Hr = 8;

    function Er(rr) {
      var Lr, tr, sr, Br, ar;
      let {
        maps: jr,
        myVoteWeight: Hr,
        votes: Er,
        imageDir: Fr,
        mutationLabel: ir,
        className: nr
      } = rr;
      const {
        t: Dr
      } = (0, gr.z)(), Tr = (0, kr.usePurchasesAllowed)(), Jr = Hr > 1, Wr = !Jr && Tr && (0, Rr.c)(Date.now()), Pr = (0, wr.g)(lr.d, Er.getView()), {
        isTouchScreen: or,
        openInGameMenuName: Or,
        openEverythingMenuName: Ar
      } = (0, xr.q)(["isTouchScreen", "openInGameMenuName", "openEverythingMenuName"]), dr = null !== Or || null !== Ar, Ir = (0, vr.d)();
      (0, Zr.d)(!0, !or && !Pr.hidden && !dr && !Ir, "mapVoteStrip", !0), (0, pr.useEffect)((() => {
        if (!Pr.hidden && !or) return document.body.classList.add(ur), () => {
          document.body.classList.remove(ur)
        }
      }), [Pr.hidden, or]);
      const Xr = null !== (Lr = null !== (tr = Pr.pending) && void 0 !== tr ? tr : null === (sr = jr.find((rr => rr[6]))) || void 0 === sr ? void 0 : sr[0]) && void 0 !== Lr ? Lr : null,
        Mr = null !== (Br = null === (ar = jr.find((rr => rr[0] === Xr))) || void 0 === ar ? void 0 : ar[1]) && void 0 !== Br ? Br : null;
      return Pr.hidden ? (0, fr.jsxs)("button", {
        type: "button",
        className: "MapVoteChip",
        "data-over-keys": "",
        ...(0, cr.e)((() => {
          Er.setHidden(!1)
        }), "pointerup"),
        children: [(0, fr.jsx)("span", {
          className: "MapVoteChipLabel",
          children: Dr("clientGameLobby:mapVote")
        }), (0, fr.jsx)("span", {
          className: "MapVoteChipVote",
          children: null !== Mr && void 0 !== Mr ? Mr : Dr("clientGameLobby:notVoted")
        }), !or && (0, fr.jsxs)("span", {
          className: "MapVoteChipShop",
          children: [Dr("clientGameLobby:voteInShop"), (0, fr.jsx)(er.d, {
            noaAction: "OpenShop",
            padHidesKey: !0
          })]
        }), (0, fr.jsx)(Sr.d, {
          name: "angle-up"
        })]
      }) : (0, fr.jsxs)("div", {
        className: Kr()("MapVoteStrip", nr, {
          Touch: or
        }),
        "data-over-keys": "",
        children: [(0, fr.jsxs)("div", {
          className: "MapVoteHeader",
          children: [(0, fr.jsx)("span", {
            className: "MapVoteTitle",
            children: Dr(or && Wr ? "clientGameLobby:mapVote" : "clientGameLobby:voteTitle")
          }), (0, fr.jsx)("span", {
            className: "MapVoteHint",
            children: Dr("clientGameLobby:voteHint")
          }), Wr && (0, fr.jsxs)(qr.r, {
            className: "MapVoteHyper",
            touchPressOn: "pointerup",
            onClick: () => {
              (0, yr.w)("mapVotes", "hyperLimit")
            },
            children: [(0, fr.jsx)(Nr.c, {}), Dr(or ? "clientGameLobby:hyperUpsellShort" : "clientGameLobby:hyperUpsell", {
              weight: Cr.c
            })]
          }), (0, fr.jsxs)("button", {
            type: "button",
            className: "MapVoteHide",
            ...(0, cr.e)((() => {
              Er.setHidden(!0)
            }), "pointerup"),
            children: [Dr("clientGameLobby:hide"), (0, fr.jsx)(Sr.d, {
              name: "angle-down"
            })]
          })]
        }), (0, fr.jsx)("div", {
          className: "MapVoteCards",
          style: {
            "--map-cards": jr.length
          },
          children: jr.map(((rr, Lr) => (0, fr.jsx)(Yr, {
            map: rr,
            chance: (0, br.f)(jr, Lr),
            mine: Xr === rr[0],
            doubleVote: Jr,
            onVote: Er.vote,
            showHeads: !or,
            imageDir: Fr,
            mutationLabel: ir(rr[3])
          }, rr[0])))
        })]
      })
    }

    function Yr(rr) {
      let {
        map: Lr,
        chance: tr,
        mine: sr,
        doubleVote: br,
        onVote: kr,
        showHeads: Rr,
        imageDir: yr,
        mutationLabel: qr
      } = rr;
      const {
        t: ar
      } = (0, gr.z)(), [er, Zr, vr, , wr, , , xr, jr] = Lr, [lr, ur] = (0, pr.useState)(!1);
      return (0, fr.jsxs)("button", {
        type: "button",
        className: Kr()("MapVoteCard", {
          Mine: sr
        }),
        "aria-pressed": sr,
        ...(0, cr.e)((() => {
          sr || kr(er)
        }), "pointerup"),
        children: [(0, fr.jsxs)("div", {
          className: "MapVoteCardImage",
          children: [null !== jr && (0, fr.jsx)(Br.b, {
            game: {
              schematicId: jr
            }
          }), null === jr && !lr && (0, fr.jsx)("img", {
            alt: "",
            src: `/textures/games/${yr}/${vr}`,
            onError: () => {
              ur(!0)
            }
          }), wr && (0, fr.jsx)("span", {
            className: "MapVoteCardNew",
            children: ar("clientGameLobby:new")
          }), null !== qr && (0, fr.jsx)("span", {
            className: "MapVoteCardMutation",
            children: qr
          }), sr && (0, fr.jsx)("span", {
            className: "MapVoteCardCheck",
            children: (0, fr.jsx)(Sr.d, {
              name: "check"
            })
          })]
        }), (0, fr.jsxs)("div", {
          className: "MapVoteCardInfo",
          children: [(0, fr.jsx)("span", {
            className: "MapVoteCardName",
            children: Zr
          }), sr && br && (0, fr.jsxs)("span", {
            className: "MapVoteCardHyper",
            title: ar("clientGameLobby:hyperVote", {
              weight: Cr.c
            }),
            children: [(0, fr.jsx)(Nr.c, {}), ar("clientGameLobby:hyperVoteMark", {
              weight: Cr.c
            })]
          }), (0, fr.jsxs)("span", {
            className: "MapVoteCardVotes",
            children: [xr.length, (0, fr.jsx)(Sr.d, {
              name: "user"
            })]
          })]
        }), (0, fr.jsx)("div", {
          className: "MapVoteCardBar",
          children: (0, fr.jsx)("i", {
            style: {
              width: `${tr}%`
            }
          })
        }), (0, fr.jsxs)("div", {
          className: "MapVoteCardFooter",
          children: [Rr && (0, fr.jsx)(Fr, {
            voters: xr
          }), (0, fr.jsx)("span", {
            className: "MapVoteCardChance",
            children: ar("clientGameLobby:chance", {
              percent: tr
            })
          })]
        })]
      })
    }

    function Fr(rr) {
      let {
        voters: Lr
      } = rr;
      const tr = (0, jr.i)("players");
      return (0, fr.jsx)("span", {
        className: "MapVoteCardHeads",
        children: Lr.slice(0, Hr).map((rr => {
          var Lr;
          const pr = null === (Lr = tr.byId[rr]) || void 0 === Lr ? void 0 : Lr.cosmetics;
          return pr && (0, fr.jsx)(ar.d, {
            cosmetics: pr
          }, rr)
        }))
      })
    }
  },
  41662: (rr, Lr, tr) => {
    tr.d(Lr, {
      i: () => yr,
      c: () => Br,
      e: () => qr
    });
    var pr = tr(1218),
      sr = tr.n(pr),
      Kr = tr(1554),
      Cr = tr(1678),
      br = tr(5671),
      kr = tr(6175),
      Sr = tr(3672),
      Rr = tr(41671),
      Nr = tr(1423);

    function yr(rr) {
      let {
        titleId: Lr,
        title: tr,
        meta: pr,
        className: kr,
        children: Rr,
        footer: yr
      } = rr;
      return (0, Nr.jsx)(br.d, {
        close: Sr.l,
        togglePointerLock: !1,
        className: "MatchBoardOverlay",
        children: (0, Nr.jsxs)("section", {
          className: sr()("MatchBoard", kr),
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": Lr,
          children: [(0, Nr.jsxs)("header", {
            className: "MatchBoardHeader",
            children: [(0, Nr.jsxs)("h2", {
              id: Lr,
              className: "SmallTextBold",
              children: [(0, Nr.jsx)(Kr.d, {
                name: "list"
              }), tr]
            }), (0, Nr.jsx)("div", {
              className: "MatchBoardMeta SmallTextBold",
              children: pr
            }), (0, Nr.jsx)(Cr.i, {
              className: "MatchBoardClose",
              onClick: Sr.l
            })]
          }), (0, Nr.jsx)("div", {
            className: "MatchBoardColumns",
            children: Rr
          }), yr && (0, Nr.jsx)("footer", {
            className: "MatchBoardFooter SmallTextBold",
            children: yr
          })]
        })
      })
    }

    function qr(rr) {
      let {
        columns: Lr,
        teamStyle: tr,
        rows: pr,
        getRowKey: Kr,
        renderRow: Cr,
        className: br
      } = rr;
      return (0, Nr.jsx)("div", {
        className: sr()("MatchBoardColumn", br),
        style: tr,
        children: (0, Nr.jsx)(kr.b, {
          className: sr()("MatchBoardTable", {
            Team: void 0 !== tr
          }),
          columns: Lr,
          rows: pr,
          getRowKey: Kr,
          renderRow: Cr
        })
      })
    }

    function Br(rr) {
      let {
        playerId: Lr,
        name: tr,
        mine: pr,
        dead: Kr,
        values: Cr,
        lead: br,
        note: kr,
        style: Sr
      } = rr;
      return (0, Nr.jsxs)("tr", {
        className: sr()({
          Mine: pr,
          Dead: Kr
        }),
        style: Sr,
        children: [(0, Nr.jsx)("td", {
          children: (0, Nr.jsxs)("span", {
            className: "MatchBoardName",
            children: [br, (0, Nr.jsx)(Rr.b, {
              playerId: Lr
            }), (0, Nr.jsx)("span", {
              className: "MatchBoardNameText",
              children: tr
            }), kr && (0, Nr.jsx)("small", {
              className: "MatchBoardNote",
              children: kr
            })]
          })
        }), Cr.map(((rr, Lr) => (0, Nr.jsx)("td", {
          children: rr
        }, Lr)))]
      })
    }
  },
  41743: (rr, Lr, tr) => {
    tr.d(Lr, {
      e: () => Sr
    });
    var pr = tr(1218),
      sr = tr.n(pr),
      Kr = tr(1554),
      Cr = tr(1423);
    const br = 19,
      kr = 2 * Math.PI * br;

    function Sr(rr) {
      let {
        secondsLeft: Lr,
        totalSeconds: tr,
        done: pr,
        className: Sr
      } = rr;
      const Rr = tr > 0 ? Math.min(1, Lr / tr) : 0;
      return (0, Cr.jsxs)("div", {
        className: sr()("MatchCountdownRing", Sr),
        children: [(0, Cr.jsxs)("svg", {
          viewBox: "0 0 44 44",
          children: [(0, Cr.jsx)("circle", {
            className: "MatchCountdownRingTrack",
            cx: "22",
            cy: "22",
            r: br
          }), (0, Cr.jsx)("circle", {
            className: "MatchCountdownRingFill",
            cx: "22",
            cy: "22",
            r: br,
            strokeDasharray: kr,
            strokeDashoffset: kr * (1 - (pr ? 0 : Rr))
          })]
        }), (0, Cr.jsxs)("b", {
          className: "FullyFancyText",
          children: [pr && (0, Cr.jsx)(Kr.d, {
            name: "check"
          }), !pr && Lr]
        })]
      })
    }
  },
  41739: (rr, Lr, tr) => {
    tr.d(Lr, {
      b: () => br
    });
    var pr = tr(1554),
      sr = tr(41743),
      Kr = tr(41671),
      Cr = tr(1423);

    function br(rr) {
      let {
        killerId: Lr,
        eyebrow: tr,
        title: br,
        detail: kr,
        state: Sr
      } = rr;
      return (0, Cr.jsxs)("div", {
        className: "MatchDeathKiller",
        children: [null !== Lr && (0, Cr.jsx)("div", {
          className: "MatchDeathHead",
          children: (0, Cr.jsx)(Kr.b, {
            playerId: Lr
          })
        }), null === Lr && (0, Cr.jsx)("div", {
          className: "MatchDeathHead MatchDeathSkull",
          children: (0, Cr.jsx)(pr.d, {
            name: "skull"
          })
        }), (0, Cr.jsxs)("div", {
          className: "MatchDeathWho",
          children: [tr && (0, Cr.jsx)("div", {
            className: "MatchDeathEyebrow SmallTextBold",
            children: tr
          }), (0, Cr.jsx)("div", {
            className: "MatchDeathName FullyFancyText",
            children: br
          }), kr && (0, Cr.jsx)("div", {
            className: "MatchDeathDetail SmallTextBold",
            children: kr
          })]
        }), (0, Cr.jsx)(sr.e, {
          secondsLeft: Sr.secondsLeft,
          totalSeconds: Sr.totalSeconds,
          done: Sr.alive || Sr.secondsLeft <= 0
        })]
      })
    }
  },
  41671: (rr, Lr, tr) => {
    tr.d(Lr, {
      b: () => Nr,
      c: () => ar,
      d: () => Br,
      h: () => yr,
      j: () => qr,
      k: () => Rr
    });
    var pr = tr(72),
      sr = tr(1218),
      Kr = tr.n(sr),
      Cr = tr(2282),
      br = tr(3534),
      kr = tr(1399),
      Sr = tr(1423);

    function Rr() {
      const rr = (0, Cr.i)("hiddenPlayerNames");
      return (0, pr.useCallback)((Lr => "" === Lr ? "" : (0, kr.e)(Lr, rr)), [rr])
    }

    function Nr(rr) {
      var Lr;
      let {
        playerId: tr
      } = rr;
      const pr = null === (Lr = (0, Cr.i)("players").byId[tr]) || void 0 === Lr ? void 0 : Lr.cosmetics;
      return (0, Sr.jsx)(br.d, {
        cosmetics: null !== pr && void 0 !== pr ? pr : {}
      })
    }

    function yr() {
      return (0, Cr.g)("players", (rr => rr.localId))
    }

    function qr() {
      return (0, Cr.g)("connectedGame", (rr => rr.replay))
    }

    function Br(rr) {
      let {
        icon: Lr,
        value: tr,
        label: pr,
        gold: sr = !1
      } = rr;
      return (0, Sr.jsxs)("div", {
        className: "MatchStat",
        children: [(0, Sr.jsxs)("b", {
          className: Kr()("FullyFancyText", {
            Gold: sr
          }),
          children: [Lr, tr]
        }), (0, Sr.jsx)("span", {
          className: "SmallTextBold",
          children: pr
        })]
      })
    }

    function ar(rr) {
      let {
        children: Lr
      } = rr;
      return (0, Sr.jsx)("div", {
        className: "MatchResultsTitle FullyFancyText",
        children: Lr
      })
    }
  },
  41733: (rr, Lr, tr) => {
    tr.d(Lr, {
      d: () => Kr
    });
    var pr = tr(72),
      sr = tr(3672);

    function Kr(rr) {
      (0, pr.useEffect)((() => {
        if (!rr) return;
        const Lr = (0, sr.H)(sr.C);
        return () => {
          Lr(), (0, sr.i)()
        }
      }), [rr])
    }
  },
  41748: (rr, Lr, tr) => {
    tr.d(Lr, {
      b: () => Kr
    });
    var pr = tr(72);
    const sr = 3e3;

    function Kr(rr, Lr) {
      var tr;
      const Kr = (0, pr.useRef)(performance.now()),
        Cr = (0, pr.useRef)(Lr);
      !Lr && Cr.current && (Kr.current = performance.now()), Cr.current = Lr;
      const br = (0, pr.useRef)(null);
      return rr && rr.at >= Kr.current - sr && (br.current = {
        diedAt: Kr.current,
        wire: rr.wire
      }), (null === (tr = br.current) || void 0 === tr ? void 0 : tr.diedAt) === Kr.current ? br.current.wire : null
    }
  },
  41712: (rr, Lr, tr) => {
    tr.d(Lr, {
      e: () => kr
    });
    var pr = tr(72),
      sr = tr(36100),
      Kr = tr(1995);
    const Cr = "--clientGameKillfeedOffset",
      br = .3;

    function kr(rr, Lr) {
      (0, pr.useLayoutEffect)((() => {
        if (!rr || null === Lr) return;
        let tr = null;
        const pr = rr => {
            tr = rr, null === rr ? document.body.style.removeProperty(Cr) : document.body.style.setProperty(Cr, `${rr}px`)
          },
          kr = () => {
            var Lr;
            const Cr = document.querySelector(".InGameUi .Killfeed");
            if (!Cr) return void pr(null);
            const kr = br * (0, Kr.getRemInPx)(),
              Sr = Cr.getBoundingClientRect().top - (null !== (Lr = tr) && void 0 !== Lr ? Lr : kr);
            pr(Math.max(Math.ceil(kr), Math.ceil(rr.getBoundingClientRect().bottom + sr.e - Sr)))
          },
          Sr = new ResizeObserver(kr);
        Sr.observe(rr);
        const Rr = document.querySelector(`.InGameUi .${sr.i}`);
        return Rr && Sr.observe(Rr), kr(), window.addEventListener("resize", kr), () => {
          Sr.disconnect(), window.removeEventListener("resize", kr), pr(null)
        }
      }), [rr, Lr])
    }
  },
  41728: (rr, Lr, tr) => {
    tr.d(Lr, {
      b: () => sr
    });
    var pr = tr(72);

    function sr(rr) {
      const [, Lr] = (0, pr.useReducer)((rr => rr + 1), 0);
      (0, pr.useEffect)((() => {
        const tr = rr - performance.now();
        if (0 === rr || tr <= 0) return;
        const pr = window.setTimeout(Lr, tr);
        return () => {
          window.clearTimeout(pr)
        }
      }), [rr])
    }
  },
  41657: (rr, Lr, tr) => {
    tr.d(Lr, {
      c: () => pr,
      f: () => sr
    });
    const pr = "mapvote";

    function sr(rr, Lr) {
      const tr = rr.reduce(((rr, Lr) => rr + Lr[5]), 0);
      return 0 === tr ? 0 === rr.length ? 0 : Math.round(100 / rr.length) : Math.round(rr[Lr][5] / tr * 100)
    }
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);