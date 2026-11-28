export const id = 282;
export const ids = [282];
export const modules = {
  40962: (tt, jt, bt) => {
    bt.d(jt, {
      d: () => qt
    });
    const dt = 1e3;

    function qt(tt, jt) {
      const bt = performance.now() + tt;
      return 0 !== jt && Math.abs(bt - jt) < dt ? jt : bt
    }
  },
  41126: (tt, jt, bt) => {
    bt.r(jt), bt.d(jt, {
      default: () => ab
    });
    var dt = bt(44);
    const qt = "shootingLobby",
      Kt = {
        Red: "#fc6464",
        Blue: "#4f94f1"
      };

    function Wt(tt, jt) {
      const bt = tt.reduce(((tt, jt) => tt + jt[5]), 0);
      return 0 === bt ? 0 === tt.length ? 0 : Math.round(100 / tt.length) : Math.round(tt[jt][5] / bt * 100)
    }
    var Dt = bt(19),
      Qt = bt(3398),
      Ct = bt(40959),
      Jt = bt(40950),
      Vt = bt(1116),
      pt = bt.n(Vt),
      It = bt(2098),
      Tt = bt(1434),
      nt = bt(1545),
      ot = bt(5285),
      rt = bt(5699),
      it = bt(38140),
      Rt = bt(1204),
      zt = bt(348),
      lt = bt(3256),
      Bt = bt(1290),
      Yt = bt(1317);
    const Nt = "shootingOverlays:";

    function vt(tt, jt) {
      var bt;
      return "tdm" === jt && Ht(tt) ? Kt[tt] : null !== (bt = (0, zt.sb)(tt)) && void 0 !== bt ? bt : "#ffffff"
    }

    function Ot(tt, jt) {
      return {
        "--team": vt(tt, jt)
      }
    }
    const St = {
        Red: `${Nt}teamRed`,
        Blue: `${Nt}teamBlue`
      },
      Mt = {
        diamonds: `${Nt}mutation_diamonds`,
        explosives: `${Nt}mutation_explosives`,
        gungame: `${Nt}mutation_gungame`
      };

    function Ht(tt) {
      return Object.hasOwn(Kt, tt)
    }
    const ct = {
      normal: "streak",
      explosives: "streak",
      diamonds: "diamonds",
      gungame: "kills"
    };

    function st(tt) {
      return ct[tt]
    }

    function mt() {
      const tt = (0, It.g)("hiddenPlayerNames");
      return (0, dt.useCallback)((jt => "" === jt ? "" : (0, Bt.g)(jt, tt)), [tt])
    }

    function et(tt) {
      var jt;
      let {
        playerId: bt
      } = tt;
      const dt = null === (jt = (0, It.g)("players").byId[bt]) || void 0 === jt ? void 0 : jt.cosmetics;
      return (0, Yt.jsx)(lt.c, {
        cosmetics: null !== dt && void 0 !== dt ? dt : {}
      })
    }

    function Ut(tt) {
      let {
        icon: jt,
        value: bt,
        label: dt,
        gold: qt = !1
      } = tt;
      return (0, Yt.jsxs)("div", {
        className: "ShootingStat",
        children: [(0, Yt.jsxs)("b", {
          className: pt()("FullyFancyText", {
            Gold: qt
          }),
          children: [jt && (0, Yt.jsx)(Tt.d, {
            name: jt
          }), bt]
        }), (0, Yt.jsx)("span", {
          className: "SmallTextBold",
          children: dt
        })]
      })
    }
    var Gt = bt(1499),
      xt = bt(40962);

    function ht(tt) {
      return `shooting:${tt}`
    }
    class Zt {
      constructor() {
        this.slices = {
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
        }, this.seq = 0
      }
      get(tt) {
        return this.slices[tt]
      }
      RJ(tt, jt) {
        switch (tt) {
          case "shootingHud":
            return this.receiveHud(jt), !0;
          case qt: {
            const tt = jt;
            return this.set("lobby", {
              wire: tt,
              startsAt: "lobby" === tt[0] ? (0, xt.d)(tt[2], this.slices.lobby.startsAt) : 0
            }), !0
          }
          case "shootingRoundEnd": {
            const tt = jt;
            return this.set("roundEnd", {
              wire: tt,
              lobbyAt: "roundEnd" === tt[0] ? performance.now() + tt[17] : 0
            }), !0
          }
          case "shootingLeaderboard":
            return this.set("leaderboard", jt), !0;
          case "shootingKillfeed": {
            const tt = {
              seq: ++this.seq,
              at: performance.now(),
              wire: jt
            };
            return this.set("killfeed", [...this.slices.killfeed.slice(-11), tt]), !0
          }
          case "shootingEvent":
            return this.receiveEvent(jt), !0;
          default:
            return !1
        }
      }
      receiveHud(tt) {
        var jt;
        const bt = this.slices.hud,
          dt = (null === (jt = bt.wire) || void 0 === jt ? void 0 : jt[1]) === tt[1];
        bt.wire && !dt && (this.set("kill", null), this.set("tier", null), this.set("death", null)), this.set("hud", {
          wire: tt,
          endsAt: (0, xt.d)(tt[4], dt ? bt.endsAt : 0),
          spawnProtectionEndsAt: 0 === tt[13] ? 0 : (0, xt.d)(tt[13], bt.spawnProtectionEndsAt)
        })
      }
      receiveEvent(tt) {
        const jt = {
          seq: ++this.seq,
          at: performance.now()
        };
        switch (tt[0]) {
          case "kill":
            this.set("kill", {
              ...jt,
              wire: tt
            });
            break;
          case "tier":
            this.set("tier", {
              ...jt,
              wire: tt
            });
            break;
          case "death":
            this.set("death", {
              ...jt,
              wire: tt
            })
        }
      }
      set(tt, jt) {
        this.slices[tt] = jt, Dt.k.kC(ht(tt), jt, !0)
      }
    }

    function Pt(tt, jt) {
      return (0, Gt.b)(ht(jt), (() => tt.get(jt)))
    }
    const ut = ["Red", "Blue"],
      gt = {
        streak: `${Nt}scoreIs_streak`,
        diamonds: `${Nt}scoreIs_diamonds`,
        kills: `${Nt}scoreIs_kills`
      };

    function Xt(tt) {
      var jt;
      let {
        store: bt,
        variation: dt
      } = tt;
      const {
        t: qt
      } = (0, Rt.J)(), Kt = Pt(bt, "leaderboard"), Wt = Pt(bt, "hud"), [, Dt = "lobby", , Ct = "normal", , , Jt = "", , , Vt = null] = null !== (jt = Wt.wire) && void 0 !== jt ? jt : [], rt = (0, it.h)("match" === Dt ? Wt.endsAt : 0), zt = (0, It.g)("players").localId, lt = "tdm" === dt, Bt = "normal" === Ct ? null : Mt[Ct], vt = "Blue" === Jt ? [...ut].reverse() : ut, Ot = tt => "tdm" !== (null === Vt || void 0 === Vt ? void 0 : Vt[0]) ? 0 : "Red" === tt ? Vt[1] : Vt[2];
      return (0, Yt.jsx)(ot.b, {
        close: Qt.o,
        togglePointerLock: !1,
        className: "ShootingBoardOverlay",
        children: (0, Yt.jsxs)("section", {
          className: pt()("ShootingBoard", {
            ShootingBoardFfa: !lt
          }),
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "shootingBoardTitle",
          children: [(0, Yt.jsxs)("header", {
            className: "ShootingBoardHeader",
            children: [(0, Yt.jsxs)("h2", {
              id: "shootingBoardTitle",
              className: "SmallTextBold",
              children: [(0, Yt.jsx)(Tt.d, {
                name: "list"
              }), qt(lt ? `${Nt}teamDeathmatch` : `${Nt}freeForAll`)]
            }), (0, Yt.jsxs)("div", {
              className: "ShootingBoardMeta SmallTextBold",
              children: [Bt && (0, Yt.jsx)("span", {
                children: qt(Bt)
              }), "match" === Dt && (0, Yt.jsxs)("span", {
                children: [(0, Yt.jsx)(Tt.d, {
                  name: "stopwatch"
                }), " ", (0, it.d)(rt)]
              })]
            }), (0, Yt.jsx)(nt.n, {
              className: "ShootingBoardClose",
              onClick: Qt.o
            })]
          }), (0, Yt.jsxs)("div", {
            className: "ShootingBoardColumns",
            children: [lt && vt.map((tt => (0, Yt.jsx)(Et, {
              title: qt(St[tt]),
              team: {
                id: tt,
                score: Ot(tt),
                mine: tt === Jt
              },
              rows: Kt.filter((jt => jt[2] === tt)),
              localId: zt
            }, tt))), !lt && (0, Yt.jsx)(Et, {
              title: qt(`${Nt}players`),
              team: null,
              rows: Kt,
              localId: zt
            })]
          }), (0, Yt.jsxs)("footer", {
            className: "ShootingBoardFooter SmallTextBold",
            children: [(0, Yt.jsx)("span", {
              children: qt(gt[st(Ct)])
            }), (0, Yt.jsx)("span", {
              children: qt(`${Nt}kdLegend`)
            })]
          })]
        })
      })
    }

    function Et(tt) {
      let {
        title: jt,
        team: bt,
        rows: dt,
        localId: qt
      } = tt;
      const {
        t: Kt
      } = (0, Rt.J)(), Wt = mt(), Dt = [{
        key: "name",
        header: (0, Yt.jsxs)("span", {
          className: "ShootingBoardTeam",
          children: [(0, Yt.jsxs)("span", {
            children: [jt, (null === bt || void 0 === bt ? void 0 : bt.mine) && (0, Yt.jsxs)("span", {
              className: "ShootingBoardYou",
              children: [" \xb7 ", Kt(`${Nt}you`)]
            })]
          }), bt && (0, Yt.jsx)("b", {
            children: bt.score
          })]
        })
      }, {
        key: "kills",
        header: (0, Yt.jsx)("abbr", {
          title: Kt(`${Nt}kills`),
          children: Kt(`${Nt}killsShort`)
        })
      }, {
        key: "deaths",
        header: (0, Yt.jsx)("abbr", {
          title: Kt(`${Nt}deaths`),
          children: Kt(`${Nt}deathsShort`)
        })
      }, {
        key: "score",
        header: Kt(`${Nt}score`)
      }];
      return (0, Yt.jsx)("div", {
        className: "ShootingBoardColumn",
        style: bt ? Ot(bt.id, "tdm") : void 0,
        children: (0, Yt.jsx)(rt.d, {
          className: pt()("ShootingBoardTable", {
            Team: bt
          }),
          columns: Dt,
          rows: dt,
          getRowKey: tt => tt[0],
          renderRow: (tt, jt) => {
            const [dt, Kt, Dt, Qt, Ct, Jt, Vt] = tt, It = jt + 1;
            return (0, Yt.jsxs)("tr", {
              className: pt()({
                Mine: dt === qt,
                Dead: !Vt
              }),
              style: bt ? void 0 : Ot(Dt, "ffa"),
              children: [(0, Yt.jsx)("td", {
                children: (0, Yt.jsxs)("span", {
                  className: "ShootingBoardName",
                  children: [!bt && (0, Yt.jsx)("span", {
                    className: pt()("ShootingBoardPlace", `Place${It}`),
                    children: It
                  }), (0, Yt.jsx)(et, {
                    playerId: dt
                  }), (0, Yt.jsx)("span", {
                    className: "ShootingBoardNameText",
                    children: Wt(Kt)
                  })]
                })
              }), (0, Yt.jsx)("td", {
                children: Qt
              }), (0, Yt.jsx)("td", {
                children: Ct
              }), (0, Yt.jsx)("td", {
                className: "ShootingBoardScore",
                children: Jt
              })]
            })
          }
        })
      })
    }
    var Ft = bt(38134),
      yt = bt(38187),
      Lt = bt(16),
      kt = bt(5697),
      ft = bt(2110),
      wt = bt(5289),
      At = bt(3666),
      tj = bt(1539),
      jj = bt(1563),
      bj = bt(40043);
    const dj = "shooting:vote";
    class qj {
      constructor(tt, jt) {
        let bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new bj.d;
        this.kC = tt, this.sendCommand = jt, this.pacer = bt, this.view = {
          hidden: !1,
          pending: null
        }, this.unsent = !1, this.cardsKey = "", this.pendingTimer = null, this.unsubscribePacer = void 0, this.vote = tt => {
          this.unsent = !0, this.set({
            ...this.view,
            pending: tt
          }), this.flush()
        }, this.setHidden = tt => {
          this.set({
            ...this.view,
            hidden: tt
          })
        }, this.flush = () => {
          const tt = this.view.pending;
          this.unsent && null !== tt && this.pacer.tryStart() && (this.unsent = !1, this.sendCommand(`mapvote ${tt}`), this.clearPendingTimer(), this.pendingTimer = setTimeout((() => {
            this.pendingTimer = null, this.unsent || this.view.pending !== tt || this.set({
              ...this.view,
              pending: null
            })
          }), 5e3))
        }, this.unsubscribePacer = bt.subscribe(this.flush)
      }
      getView() {
        return this.view
      }
      onLobby(tt) {
        const jt = "lobby" === tt[0] ? tt[9] : [],
          bt = jt.map((tt => tt[0])).join("\n");
        if (bt !== this.cardsKey) return this.cardsKey = bt, this.unsent = !1, void this.set({
          hidden: !1,
          pending: null
        });
        const dt = this.view.pending;
        if (null === dt) return;
        const qt = jt.find((tt => tt[0] === dt));
        (!qt || qt[6] && !this.unsent) && (this.unsent = !1, this.set({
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
      set(tt) {
        this.view = tt, this.kC(tt)
      }
    }
    const Kj = "ShootingVoteStripOpen";

    function Wj(tt) {
      var jt, bt, qt, Kt, Dt;
      let {
        maps: Qt,
        votes: Ct
      } = tt;
      const {
        t: Jt
      } = (0, Rt.J)(), Vt = (0, tj.j)(dj, Ct.getView()), {
        isTouchScreen: It,
        openInGameMenuName: nt,
        openEverythingMenuName: ot
      } = (0, Lt.m)(["isTouchScreen", "openInGameMenuName", "openEverythingMenuName"]), rt = null !== nt || null !== ot, it = (0, At.e)();
      (0, wt.c)(!0, !It && !Vt.hidden && !rt && !it, "shootingVoteStrip", !0), (0, dt.useEffect)((() => {
        if (!Vt.hidden && !It) return document.body.classList.add(Kj), () => {
          document.body.classList.remove(Kj)
        }
      }), [Vt.hidden, It]);
      const zt = null !== (jt = null !== (bt = Vt.pending) && void 0 !== bt ? bt : null === (qt = Qt.find((tt => tt[6]))) || void 0 === qt ? void 0 : qt[0]) && void 0 !== jt ? jt : null,
        lt = null !== (Kt = null === (Dt = Qt.find((tt => tt[0] === zt))) || void 0 === Dt ? void 0 : Dt[1]) && void 0 !== Kt ? Kt : null;
      return Vt.hidden ? (0, Yt.jsxs)("button", {
        type: "button",
        className: "ShootingVoteChip",
        "data-over-keys": "",
        ...(0, jj.e)((() => {
          Ct.setHidden(!1)
        }), "pointerup"),
        children: [(0, Yt.jsx)("span", {
          className: "ShootingVoteChipLabel",
          children: Jt("shootingLobby:mapVote")
        }), (0, Yt.jsx)("span", {
          className: "ShootingVoteChipVote",
          children: null !== lt && void 0 !== lt ? lt : Jt("shootingLobby:notVoted")
        }), !It && (0, Yt.jsxs)("span", {
          className: "ShootingVoteChipShop",
          children: [Jt("shootingLobby:voteInShop"), (0, Yt.jsx)(ft.c, {
            noaAction: "OpenShop",
            padHidesKey: !0
          })]
        }), (0, Yt.jsx)(Tt.d, {
          name: "angle-up"
        })]
      }) : (0, Yt.jsxs)("div", {
        className: pt()("ShootingVoteStrip", {
          Touch: It
        }),
        "data-over-keys": "",
        children: [(0, Yt.jsxs)("div", {
          className: "ShootingVoteHeader",
          children: [(0, Yt.jsx)("span", {
            className: "ShootingVoteTitle",
            children: Jt("shootingLobby:voteTitle")
          }), (0, Yt.jsx)("span", {
            className: "ShootingVoteHint",
            children: Jt("shootingLobby:voteHint")
          }), (0, Yt.jsxs)("button", {
            type: "button",
            className: "ShootingVoteHide",
            ...(0, jj.e)((() => {
              Ct.setHidden(!0)
            }), "pointerup"),
            children: [Jt("shootingLobby:hide"), (0, Yt.jsx)(Tt.d, {
              name: "angle-down"
            })]
          })]
        }), (0, Yt.jsx)("div", {
          className: "ShootingVoteCards",
          children: Qt.map(((tt, jt) => (0, Yt.jsx)(Dj, {
            map: tt,
            chance: Wt(Qt, jt),
            mine: zt === tt[0],
            onVote: Ct.vote,
            showHeads: !It
          }, tt[0])))
        })]
      })
    }

    function Dj(tt) {
      let {
        map: jt,
        chance: bt,
        mine: qt,
        onVote: Kt,
        showHeads: Wt
      } = tt;
      const {
        t: Dt
      } = (0, Rt.J)(), [Qt, Ct, Jt, Vt, It, nt, , ot, rt] = jt, [it, zt] = (0, dt.useState)(!1);
      return (0, Yt.jsxs)("button", {
        type: "button",
        className: pt()("ShootingMapCard", {
          Mine: qt
        }),
        "aria-pressed": qt,
        ...(0, jj.e)((() => {
          qt || Kt(Qt)
        }), "pointerup"),
        children: [(0, Yt.jsxs)("div", {
          className: "ShootingMapCardImage",
          children: [null !== rt && (0, Yt.jsx)(kt.d, {
            game: {
              schematicId: rt
            }
          }), null === rt && !it && (0, Yt.jsx)("img", {
            alt: "",
            src: `/textures/games/shooting/${Jt}`,
            onError: () => {
              zt(!0)
            }
          }), It && (0, Yt.jsx)("span", {
            className: "ShootingMapCardNew",
            children: Dt("shootingLobby:new")
          }), "normal" !== Vt && (0, Yt.jsx)("span", {
            className: "ShootingMapCardMutation",
            children: Dt(Mt[Vt])
          }), qt && (0, Yt.jsx)("span", {
            className: "ShootingMapCardCheck",
            children: (0, Yt.jsx)(Tt.d, {
              name: "check"
            })
          })]
        }), (0, Yt.jsxs)("div", {
          className: "ShootingMapCardInfo",
          children: [(0, Yt.jsx)("span", {
            className: "ShootingMapCardName",
            children: Ct
          }), (0, Yt.jsxs)("span", {
            className: "ShootingMapCardVotes",
            children: [nt, (0, Yt.jsx)(Tt.d, {
              name: "user"
            })]
          })]
        }), (0, Yt.jsx)("div", {
          className: "ShootingMapCardBar",
          children: (0, Yt.jsx)("i", {
            style: {
              width: `${bt}%`
            }
          })
        }), (0, Yt.jsxs)("div", {
          className: "ShootingMapCardFooter",
          children: [Wt && (0, Yt.jsx)(aj, {
            voters: ot
          }), (0, Yt.jsx)("span", {
            className: "ShootingMapCardChance",
            children: Dt("shootingLobby:chance", {
              percent: bt
            })
          })]
        })]
      })
    }

    function aj(tt) {
      let {
        voters: jt
      } = tt;
      const bt = (0, It.g)("players");
      return (0, Yt.jsx)("span", {
        className: "ShootingMapCardHeads",
        children: jt.slice(0, 8).map((tt => {
          var jt;
          return (null === (jt = bt.byId[tt]) || void 0 === jt ? void 0 : jt.cosmetics) && (0, Yt.jsx)(et, {
            playerId: tt
          }, tt)
        }))
      })
    }

    function Qj(tt) {
      let {
        store: jt,
        votes: bt,
        variation: dt
      } = tt;
      const qt = Pt(jt, "lobby"),
        Kt = (0, It.g)("localPlayerAlive"),
        Wt = (0, It.f)("connectedGame", (tt => tt.replay));
      if ("lobby" !== qt.wire[0] || Wt) return null;
      const Dt = qt.wire;
      return (0, Yt.jsxs)(Yt.Fragment, {
        children: [(0, Yt.jsx)(Cj, {
          wire: Dt,
          startsAt: qt.startsAt,
          variation: dt
        }), Kt && Dt[9].length > 0 && (0, Yt.jsx)(Ft.f, {
          children: (0, Yt.jsx)(Wj, {
            maps: Dt[9],
            votes: bt
          })
        })]
      })
    }
    const Cj = (0, dt.memo)((function(tt) {
      let {
        wire: jt,
        startsAt: bt,
        variation: qt
      } = tt;
      const {
        t: Kt
      } = (0, Rt.J)(), [Wt, Dt] = (0, dt.useState)(null), [Qt, Ct] = (0, dt.useState)(null), Jt = (0, yt.m)(Wt, Qt), [, Vt, , pt, It, nt, ot, rt, it] = jt, {
        isTouchScreen: zt
      } = (0, Lt.m)(["isTouchScreen"]);
      return (0, Yt.jsx)("div", {
        ref: Ct,
        className: "ShootingLobbyStatusContainer",
        style: null === Jt ? void 0 : {
          top: Jt
        },
        children: (0, Yt.jsxs)("div", {
          ref: Dt,
          className: "ShootingLobbyStatus",
          children: [(0, Yt.jsx)(Jj, {
            waiting: "waiting" === Vt,
            startsAt: bt
          }), "tdm" === qt && (0, Yt.jsxs)("div", {
            className: "ShootingLobbyTeams",
            children: [(0, Yt.jsx)(Vj, {
              team: "Blue",
              count: ot,
              cap: rt,
              mine: "Blue" === it
            }), (0, Yt.jsx)("span", {
              className: "ShootingLobbyTeamHint",
              children: Kt(zt ? "shootingLobby:teamHintTouch" : "" === it ? "shootingLobby:teamHintPick" : "shootingLobby:teamHintSwitch")
            }), (0, Yt.jsx)(Vj, {
              team: "Red",
              count: nt,
              cap: rt,
              mine: "Red" === it
            })]
          }), "ffa" === qt && (0, Yt.jsx)("div", {
            className: "ShootingLobbyTeams",
            children: (0, Yt.jsxs)("span", {
              className: "ShootingLobbyPlayers",
              children: [(0, Yt.jsx)(Tt.d, {
                name: "user-group"
              }), Kt("shootingLobby:players", {
                count: pt,
                max: It
              })]
            })
          })]
        })
      })
    }));

    function Jj(tt) {
      let {
        waiting: jt,
        startsAt: bt
      } = tt;
      const {
        t: dt
      } = (0, Rt.J)(), qt = (0, it.h)(jt ? 0 : bt);
      return (0, Yt.jsxs)("div", {
        className: "ShootingLobbyCountdown",
        children: [jt && (0, Yt.jsx)("span", {
          className: "ShootingLobbyCountdownLabel",
          children: dt("shootingLobby:waiting")
        }), !jt && (0, Yt.jsxs)(Yt.Fragment, {
          children: [(0, Yt.jsx)("span", {
            className: "ShootingLobbyCountdownLabel",
            children: dt("shootingLobby:startingIn")
          }), (0, Yt.jsx)("span", {
            className: pt()("ShootingLobbyCountdownTime", {
              Soon: qt < 10
            }),
            children: (0, it.d)(qt)
          })]
        })]
      })
    }

    function Vj(tt) {
      let {
        team: jt,
        count: bt,
        cap: dt,
        mine: qt
      } = tt;
      const {
        t: Kt
      } = (0, Rt.J)();
      return (0, Yt.jsxs)("span", {
        className: pt()("ShootingLobbyTeam", {
          Mine: qt,
          Full: bt >= dt
        }),
        style: Ot(jt, "tdm"),
        children: [Kt(St[jt]), (0, Yt.jsx)("span", {
          className: "ShootingLobbyTeamCount",
          children: Kt("shootingLobby:teamCount", {
            count: bt,
            cap: dt
          })
        })]
      })
    }
    var pj = bt(38049),
      Ij = bt(1880),
      Tj = bt(2051);
    const nj = "--cubeWarfareKillfeedOffset",
      oj = (0, dt.memo)((function(tt) {
        let {
          wire: jt,
          endsAt: bt,
          leaderboard: qt
        } = tt;
        const {
          t: Kt
        } = (0, Rt.J)(), {
          isTouchScreen: Wt
        } = (0, Lt.m)(["isTouchScreen"]), [Dt, Qt] = (0, dt.useState)(null), [Ct, Jt] = (0, dt.useState)(null), Vt = (0, yt.m)(Ct, Dt, Wt);
        ! function(tt, jt) {
          (0, dt.useLayoutEffect)((() => {
            if (!tt || null === jt) return;
            let bt = null;
            const dt = tt => {
                bt = tt, null === tt ? document.body.style.removeProperty(nj) : document.body.style.setProperty(nj, `${tt}px`)
              },
              qt = () => {
                var jt;
                const qt = document.querySelector(".InGameUi .Killfeed");
                if (!qt) return void dt(null);
                const Kt = .3 * (0, Ij.getRemInPx)(),
                  Wt = qt.getBoundingClientRect().top - (null !== (jt = bt) && void 0 !== jt ? jt : Kt);
                dt(Math.max(Math.ceil(Kt), Math.ceil(tt.getBoundingClientRect().bottom + yt.c - Wt)))
              },
              Kt = new ResizeObserver(qt);
            Kt.observe(tt);
            const Wt = document.querySelector(`.InGameUi .${yt.h}`);
            return Wt && Kt.observe(Wt), qt(), window.addEventListener("resize", qt), () => {
              Kt.disconnect(), window.removeEventListener("resize", qt), dt(null)
            }
          }), [tt, jt])
        }(Dt, Vt);
        const [, , pt, It, , Tt, nt, ot, rt, it, zt] = jt, lt = Tt > 0 ? Kt("cubeWarfareHud:firstTo", {
          target: Tt
        }) : Kt("cubeWarfareHud:timeLeft");
        return (0, Yt.jsxs)("div", {
          ref: Qt,
          className: "CubeWarfareScoreBarContainer",
          style: null === Vt ? void 0 : {
            top: Vt
          },
          children: [(0, Yt.jsxs)("div", {
            ref: Jt,
            className: "CubeWarfareScoreBar",
            children: ["tdm" === it[0] && (0, Yt.jsx)(ij, {
              myTeam: nt,
              redScore: it[1],
              blueScore: it[2],
              leaderboard: qt,
              target: "diamonds" === It ? Tt : 0,
              clock: (0, Yt.jsx)(rj, {
                endsAt: bt,
                label: lt
              })
            }), "ffa" === it[0] && (0, Yt.jsx)(Rj, {
              myTeam: nt,
              myScore: rt,
              myRank: it[1],
              playerCount: it[2],
              leader: it[3],
              second: it[4],
              spectating: ot,
              target: Tt,
              clock: (0, Yt.jsx)(rj, {
                endsAt: bt,
                label: lt
              })
            })]
          }), null !== zt && (0, Yt.jsxs)("div", {
            className: "CubeWarfareScoreLine SmallTextBold",
            children: [(0, Yt.jsx)("span", {
              children: Kt("cubeWarfareHud:gungameKills", {
                kills: zt[0],
                target: Tt
              })
            }), "" !== zt[2] && (0, Yt.jsxs)(Yt.Fragment, {
              children: [(0, Yt.jsx)("span", {
                "aria-hidden": !0,
                children: "\xb7"
              }), (0, Yt.jsx)("span", {
                children: Kt("cubeWarfareHud:nextWeapon")
              }), (0, Yt.jsx)("span", {
                className: "CubeWarfareScoreLineItem",
                children: (0, Yt.jsx)(Tj.d, {
                  itemName: zt[2],
                  amount: 0,
                  gunTransform: "none"
                })
              })]
            })]
          }), null === zt && "diamonds" === It && (0, Yt.jsxs)("div", {
            className: "CubeWarfareScoreLine SmallTextBold",
            children: [(0, Yt.jsx)("span", {
              className: "CubeWarfareScoreLineItem",
              children: (0, Yt.jsx)(Tj.d, {
                itemName: "Diamond",
                amount: 0
              })
            }), (0, Yt.jsx)("span", {
              children: Kt("cubeWarfareHud:collectDiamonds")
            })]
          }), null === zt && "diamonds" !== It && "tdm" === pt && !ot && (0, Yt.jsxs)("div", {
            className: "CubeWarfareScoreLine SmallTextBold",
            children: [(0, Yt.jsx)("span", {
              children: Kt("cubeWarfareHud:yourScore")
            }), (0, Yt.jsx)("b", {
              children: rt
            })]
          })]
        })
      }));

    function rj(tt) {
      let {
        endsAt: jt,
        label: bt
      } = tt;
      const dt = (0, it.h)(jt);
      return (0, Yt.jsxs)("div", {
        className: "CubeWarfareClock",
        children: [(0, Yt.jsx)("div", {
          className: pt()("CubeWarfareClockTime", {
            Urgent: dt < 60
          }),
          children: (0, it.d)(dt)
        }), (0, Yt.jsx)("div", {
          className: "CubeWarfareClockLabel",
          children: bt
        })]
      })
    }

    function ij(tt) {
      const {
        t: jt
      } = (0, Rt.J)(), bt = jt => tt.leaderboard.filter((tt => tt[2] === jt)), dt = {
        team: "Red",
        name: jt(St.Red),
        score: tt.redScore,
        members: bt("Red")
      }, qt = {
        team: "Blue",
        name: jt(St.Blue),
        score: tt.blueScore,
        members: bt("Blue")
      }, [Kt, Wt] = "Blue" === tt.myTeam ? [qt, dt] : [dt, qt], Dt = (bt, dt) => (0, Yt.jsxs)("div", {
        className: pt()("CubeWarfareSide", dt, `Team-${bt.team}`, {
          Mine: bt.team === tt.myTeam
        }),
        style: Ot(bt.team, "tdm"),
        children: [bt.team === tt.myTeam && (0, Yt.jsx)("span", {
          className: "CubeWarfareYouTag",
          children: jt("shootingOverlays:you")
        }), (0, Yt.jsx)("div", {
          className: "CubeWarfareHeads",
          children: bt.members.map((tt => {
            let [jt, , , , , , bt] = tt;
            return (0, Yt.jsx)("span", {
              className: pt()("CubeWarfareHead", {
                Dead: !bt
              }),
              children: (0, Yt.jsx)(et, {
                playerId: jt
              })
            }, jt)
          }))
        }), (0, Yt.jsxs)("div", {
          className: "CubeWarfareSideText",
          children: [(0, Yt.jsx)("div", {
            className: "CubeWarfareSideName",
            children: (0, Yt.jsx)("span", {
              className: "CubeWarfareSideLabel",
              children: bt.name
            })
          }), (0, Yt.jsx)("div", {
            className: "CubeWarfareSideScore SmallTextBold",
            children: bt.score
          })]
        }), (0, Yt.jsx)(zj, {
          score: bt.score,
          target: tt.target
        })]
      });
      return (0, Yt.jsxs)(Yt.Fragment, {
        children: [Dt(Kt, "Left"), tt.clock, Dt(Wt, "Right")]
      })
    }

    function Rj(tt) {
      var jt;
      const {
        t: bt
      } = (0, Rt.J)(), dt = mt(), qt = null !== (jt = tt.second) && void 0 !== jt ? jt : tt.spectating || tt.playerCount > 1 ? tt.leader : null;
      return (0, Yt.jsxs)(Yt.Fragment, {
        children: [!tt.spectating && (0, Yt.jsxs)("div", {
          className: pt()("CubeWarfareSide", "Left", "Mine", "Ffa"),
          style: {
            "--team": (0, zt.sb)(tt.myTeam)
          },
          children: [(0, Yt.jsx)("span", {
            className: "CubeWarfareYouTag",
            children: bt("shootingOverlays:you")
          }), (0, Yt.jsxs)("div", {
            className: "CubeWarfareSideText",
            children: [(0, Yt.jsx)("div", {
              className: "CubeWarfareSideName",
              children: (0, Yt.jsx)("span", {
                className: "CubeWarfareSideLabel",
                children: bt("cubeWarfareHud:rank", {
                  rank: tt.myRank
                })
              })
            }), (0, Yt.jsx)("div", {
              className: "CubeWarfareSideScore SmallTextBold",
              children: tt.myScore
            })]
          }), (0, Yt.jsx)(zj, {
            score: tt.myScore,
            target: tt.target
          })]
        }), tt.clock, null !== qt && (0, Yt.jsxs)("div", {
          className: pt()("CubeWarfareSide", "Right", "Ffa"),
          children: [(0, Yt.jsxs)("div", {
            className: "CubeWarfareSideText",
            children: [(0, Yt.jsxs)("div", {
              className: "CubeWarfareSideName",
              children: [(0, Yt.jsx)("span", {
                className: "CubeWarfareSideLabel",
                children: null !== tt.second ? bt("cubeWarfareHud:second") : bt("cubeWarfareHud:leader")
              }), (0, Yt.jsx)("span", {
                className: "CubeWarfareSideWho",
                children: dt(qt[1])
              })]
            }), (0, Yt.jsx)("div", {
              className: "CubeWarfareSideScore SmallTextBold",
              children: qt[2]
            })]
          }), (0, Yt.jsx)(zj, {
            score: qt[2],
            target: tt.target
          })]
        })]
      })
    }

    function zj(tt) {
      let {
        score: jt,
        target: bt
      } = tt;
      return (0, Yt.jsx)("div", {
        className: pt()("CubeWarfareStrip", {
          Progress: bt > 0
        }),
        children: bt > 0 && (0, Yt.jsx)("i", {
          style: {
            transform: `scaleX(${Math.min(1,jt/bt)})`
          }
        })
      })
    }
    const lj = (0, dt.memo)((function(tt) {
      let {
        wire: jt
      } = tt;
      const {
        isTouchScreen: bt
      } = (0, Lt.m)(["isTouchScreen"]);
      return bt ? (0, Yt.jsx)("div", {
        className: "CubeWarfarePerkColumnTouch",
        children: (0, Yt.jsx)(Bj, {
          wire: jt,
          touch: !0
        })
      }) : (0, Yt.jsx)(Ft.f, {
        placement: "bottomLeft",
        children: (0, Yt.jsx)(Bj, {
          wire: jt
        })
      })
    }));

    function Bj(tt) {
      let {
        wire: jt,
        touch: bt = !1
      } = tt;
      const {
        t: dt
      } = (0, Rt.J)(), qt = jt[11], Kt = jt[12], Wt = Kt.findIndex((tt => {
        let [, jt] = tt;
        return qt < jt
      }));
      return (0, Yt.jsxs)("div", {
        className: "CubeWarfarePerkColumn",
        children: [(0, Yt.jsxs)("div", {
          className: "CubeWarfarePerkPoints SmallTextBold",
          children: [(0, Yt.jsx)(Tt.d, {
            name: "crosshairs"
          }), qt]
        }), Kt.map(((tt, jt) => {
          let [Dt, Qt, Ct, Jt, Vt] = tt;
          const It = qt >= Qt,
            nt = 0 === jt ? 0 : Kt[jt - 1][1],
            ot = It ? 1 : jt === Wt ? Math.max(0, (qt - nt) / (Qt - nt)) : 0;
          return (0, Yt.jsxs)("div", {
            className: pt()("CubeWarfarePerk", {
              Active: Vt,
              Reached: It,
              Next: jt === Wt
            }),
            children: [(0, Yt.jsxs)("div", {
              className: "CubeWarfarePerkTile",
              children: [!It && (0, Yt.jsx)("div", {
                className: "CubeWarfarePerkFill",
                style: {
                  transform: `scaleY(${ot})`
                }
              }), (0, Yt.jsx)(Tt.d, {
                name: Jt || "lock"
              })]
            }), (0, Yt.jsxs)("div", {
              className: "CubeWarfarePerkText SmallTextBold",
              children: [(0, Yt.jsx)("span", {
                className: "CubeWarfarePerkName",
                children: Ct || dt("cubeWarfareHud:tier", {
                  tier: Dt
                })
              }), (0, Yt.jsxs)("small", {
                children: [It && dt(Vt ? "cubeWarfareHud:active" : "cubeWarfareHud:noPerk"), !It && !bt && dt("cubeWarfareHud:toGo", {
                  count: Qt - qt
                }), !It && bt && (0, Yt.jsxs)(Yt.Fragment, {
                  children: [(0, Yt.jsx)(Tt.d, {
                    name: "crosshairs"
                  }), " ", Qt]
                })]
              })]
            })]
          }, Dt)
        }))]
      })
    }

    function Yj(tt) {
      const [, jt] = (0, dt.useReducer)((tt => tt + 1), 0);
      (0, dt.useEffect)((() => {
        const bt = tt - performance.now();
        if (0 === tt || bt <= 0) return;
        const dt = window.setTimeout(jt, bt);
        return () => {
          window.clearTimeout(dt)
        }
      }), [tt])
    }
    const Nj = ["", "", "cubeWarfareHud:doubleKill", "cubeWarfareHud:tripleKill", "cubeWarfareHud:quadKill", "cubeWarfareHud:rampage"];

    function vj(tt) {
      let {
        store: jt
      } = tt;
      const bt = Hj(Pt(jt, "kill"), 2500),
        dt = mt();
      return bt ? (0, Yt.jsx)(Sj, {
        victimName: dt(bt.wire[2]),
        headshot: bt.wire[4],
        killsThisLife: bt.wire[5],
        gold: bt.wire[6]
      }, bt.seq) : null
    }

    function Oj(tt) {
      let {
        store: jt
      } = tt;
      const bt = Hj(Pt(jt, "tier"), 3500);
      return bt ? (0, Yt.jsx)(Mj, {
        tier: bt.wire[1],
        perk: bt.wire[2],
        icon: bt.wire[3]
      }, bt.seq) : null
    }

    function Sj(tt) {
      let {
        victimName: jt,
        headshot: bt,
        killsThisLife: dt,
        gold: qt
      } = tt;
      const {
        t: Kt
      } = (0, Rt.J)(), Wt = Nj[Math.min(dt, Nj.length - 1)];
      return (0, Yt.jsxs)("div", {
        className: "CubeWarfareKillPop",
        children: [Wt && (0, Yt.jsx)("div", {
          className: "CubeWarfareMultiKill SmallTextBold",
          children: Kt(Wt)
        }), (0, Yt.jsxs)("div", {
          className: "CubeWarfareKillLine SmallTextBold",
          children: [(0, Yt.jsx)("span", {
            className: "CubeWarfareKillTag",
            children: Kt("cubeWarfareHud:eliminated")
          }), (0, Yt.jsx)("span", {
            className: "CubeWarfareKillName",
            children: jt
          })]
        }), (0, Yt.jsxs)("div", {
          className: "CubeWarfareKillRewards",
          children: [qt > 0 && (0, Yt.jsxs)("span", {
            className: "CubeWarfareReward Gold SmallTextBold",
            children: [`+${qt}`, (0, Yt.jsx)(Tt.d, {
              name: "coins",
              className: "CubeWarfareCoin"
            })]
          }), bt && (0, Yt.jsxs)("span", {
            className: "CubeWarfareReward Headshot SmallTextBold",
            children: [(0, Yt.jsx)(Tt.d, {
              name: "crosshairs"
            }), Kt("shootingOverlays:headshot")]
          })]
        })]
      })
    }

    function Mj(tt) {
      let {
        tier: jt,
        perk: bt,
        icon: dt
      } = tt;
      const {
        t: qt
      } = (0, Rt.J)();
      return (0, Yt.jsxs)("div", {
        className: "CubeWarfareTierBanner",
        children: [(0, Yt.jsx)("div", {
          className: "CubeWarfareTierIcon",
          children: (0, Yt.jsx)(Tt.d, {
            name: dt || "crosshairs"
          })
        }), (0, Yt.jsxs)("div", {
          children: [(0, Yt.jsx)("div", {
            className: "CubeWarfareTierTitle",
            children: qt("cubeWarfareHud:tierReached", {
              tier: jt
            })
          }), (0, Yt.jsx)("div", {
            className: "CubeWarfareTierPerk SmallTextBold",
            children: bt ? qt("cubeWarfareHud:perkActive", {
              perk: bt
            }) : qt("cubeWarfareHud:noPerk")
          })]
        })]
      })
    }

    function Hj(tt, jt) {
      return Yj(tt ? tt.at + jt : 0), tt && performance.now() - tt.at < jt ? tt : null
    }
    var cj = bt(3364);

    function sj() {
      var tt, jt;
      const bt = null === (tt = (0, cj.h)("currencyAmounts")) || void 0 === tt || null === (jt = tt.gold) || void 0 === jt ? void 0 : jt.amount,
        [qt, Kt] = (0, dt.useState)(0),
        Wt = (0, dt.useRef)(bt);
      return (0, dt.useEffect)((() => {
        void 0 !== bt && void 0 !== Wt.current && bt > Wt.current && Kt((tt => tt + 1)), Wt.current = bt
      }), [bt]), void 0 === bt ? null : (0, Yt.jsx)(Ft.f, {
        placement: "statBars",
        children: (0, Yt.jsxs)("div", {
          className: pt()("CubeWarfareWallet SmallTextBold", {
            Bump: qt > 0
          }),
          children: [(0, Yt.jsx)(Tt.d, {
            name: "coins",
            className: "CubeWarfareCoin"
          }), bt]
        }, qt)
      })
    }

    function mj(tt) {
      let {
        endsAt: jt
      } = tt;
      return 0 === jt ? null : (0, Yt.jsx)(Uj, {
        endsAt: jt
      }, jt)
    }

    function ej(tt) {
      let {
        endsAt: jt
      } = tt;
      return Yj(jt), jt <= performance.now() ? null : (0, Yt.jsx)("div", {
        className: "CubeWarfareProtectionEdge"
      })
    }

    function Uj(tt) {
      let {
        endsAt: jt
      } = tt;
      const {
        t: bt
      } = (0, Rt.J)(), [qt] = (0, dt.useState)((() => Math.max(0, jt - performance.now())));
      return Yj(jt), jt <= performance.now() ? null : (0, Yt.jsxs)("div", {
        className: "CubeWarfareProtection",
        children: [(0, Yt.jsx)(Tt.d, {
          name: "shield-halved",
          className: "CubeWarfareProtectionIcon"
        }), (0, Yt.jsxs)("div", {
          className: "CubeWarfareProtectionText SmallTextBold",
          children: [bt("cubeWarfareHud:spawnProtected"), (0, Yt.jsx)("small", {
            children: bt("cubeWarfareHud:spawnProtectedHint")
          })]
        }), (0, Yt.jsx)("div", {
          className: "CubeWarfareProtectionDrain",
          style: {
            "--cubeWarfareDrainMs": `${qt}ms`
          }
        })]
      })
    }

    function Gj(tt) {
      let {
        place: jt,
        hidden: bt = !1,
        children: dt
      } = tt;
      return "OverHotbar" !== jt ? (0, Yt.jsx)("div", {
        className: pt()("CubeWarfareCentreSlot", jt, {
          Hidden: bt
        }),
        children: dt
      }) : (0, Yt.jsx)(Ft.f, {
        children: (0, Yt.jsx)("div", {
          className: "CubeWarfareOverHotbar",
          children: (0, Yt.jsx)("div", {
            className: "CubeWarfareCentreSlot OverHotbar",
            children: dt
          })
        })
      })
    }
    const xj = tt => {
      var jt;
      const bt = null === (jt = tt.attributes.customAttributes) || void 0 === jt ? void 0 : jt.shotsLeft;
      return "number" === typeof bt && tt.clipSize ? (0, Yt.jsx)(hj, {
        item: tt,
        shotsLeft: bt,
        clipSize: tt.clipSize
      }) : null
    };

    function hj(tt) {
      let {
        item: jt,
        shotsLeft: bt,
        clipSize: qt
      } = tt;
      const {
        t: Kt
      } = (0, Rt.J)(), Wt = function(tt, jt, bt) {
        const [qt, Kt] = (0, dt.useState)(null), Wt = (0, dt.useRef)(tt), Dt = (0, dt.useRef)(0);
        return (0, tj.g)("middleScreenBarInitiate", (tt => {
          let {
            duration: bt
          } = tt;
          bt >= 400 && Wt.current < jt && Kt({
            key: ++Dt.current,
            ms: bt
          })
        })), (0, tj.g)("middleScreenBarRemove", (() => {
          Kt(null)
        })), (0, dt.useEffect)((() => {
          const jt = tt > Wt.current;
          Wt.current = tt, jt && Kt(null)
        }), [tt]), (0, dt.useEffect)((() => {
          Kt(null)
        }), [bt]), (0, dt.useEffect)((() => {
          if (!qt) return;
          const tt = window.setTimeout((() => {
            Kt(null)
          }), qt.ms);
          return () => {
            window.clearTimeout(tt)
          }
        }), [qt]), qt
      }(bt, qt, jt.instance), Dt = bt <= Math.ceil(.25 * qt);
      return (0, Yt.jsx)(Ft.f, {
        placement: "statBars",
        children: (0, Yt.jsxs)("div", {
          className: pt()("CubeWarfareAmmo", {
            Low: Dt,
            Reloading: null !== Wt
          }),
          children: [null === Wt && (0, Yt.jsxs)(Yt.Fragment, {
            children: [(0, Yt.jsx)("span", {
              className: "CubeWarfareAmmoMag SmallTextBold",
              children: bt
            }), (0, Yt.jsx)("span", {
              className: "CubeWarfareAmmoClip SmallTextBold",
              children: `/ ${qt}`
            })]
          }), null !== Wt && (0, Yt.jsxs)("span", {
            className: "CubeWarfareAmmoReloading SmallTextBold",
            children: [Kt("cubeWarfareHud:reloading"), (0, Yt.jsx)("i", {
              className: "CubeWarfareAmmoReloadBar",
              style: {
                "--cubeWarfareReloadMs": `${Wt.ms}ms`
              }
            }, Wt.key)]
          }), (0, Yt.jsx)("span", {
            className: "CubeWarfareAmmoGun",
            children: (0, Yt.jsx)(Tj.d, {
              itemName: jt.name,
              amount: 0,
              gunTransform: "none"
            })
          }), Dt && null === Wt && (0, Yt.jsx)(ft.c, {
            noaAction: "ReloadGun",
            className: "CubeWarfareAmmoKey",
            padHidesKey: !0
          })]
        })
      })
    }

    function Zj(tt) {
      let {
        store: jt
      } = tt;
      const bt = Pt(jt, "hud"),
        qt = Pt(jt, "leaderboard"),
        Kt = (0, It.f)("connectedGame", (tt => tt.replay));
      ! function(tt) {
        (0, dt.useEffect)((() => {
          const jt = (0, pj.o)({
              headshot: (jt, bt) => {
                var dt;
                const qt = performance.now(),
                  Kt = tt.get("killfeed").findLast((tt => {
                    let {
                      at: dt,
                      wire: Kt
                    } = tt;
                    return Kt[0] === jt && Kt[1] === bt && qt - dt < 3e3
                  }));
                return null !== (dt = null === Kt || void 0 === Kt ? void 0 : Kt.wire[3]) && void 0 !== dt && dt
              },
              streakLabel: tt => `\xd7${tt}`
            }),
            bt = (0, pj.l)(xj);
          return () => {
            jt(), bt()
          }
        }), [tt])
      }(jt);
      const Wt = bt.wire;
      if (!Wt || "match" !== Wt[1] || Kt) return null;
      const Dt = !Wt[7];
      return (0, Yt.jsxs)("div", {
        className: "CubeWarfareHud",
        children: [(0, Yt.jsx)(oj, {
          wire: Wt,
          endsAt: bt.endsAt,
          leaderboard: qt
        }), Dt && (0, Yt.jsxs)(Yt.Fragment, {
          children: [(0, Yt.jsx)(lj, {
            wire: Wt
          }), (0, Yt.jsx)(Pj, {
            store: jt,
            protectionEndsAt: bt.spawnProtectionEndsAt
          }), (0, Yt.jsx)(sj, {}), (0, Yt.jsx)(ej, {
            endsAt: bt.spawnProtectionEndsAt
          })]
        })]
      })
    }

    function Pj(tt) {
      let {
        store: jt,
        protectionEndsAt: bt
      } = tt;
      const {
        isTouchScreen: dt
      } = (0, Lt.m)(["isTouchScreen"]), qt = (0, tj.j)("aimingOverlay", "none"), Kt = (0, Yt.jsx)(mj, {
        endsAt: bt
      }), Wt = (0, Yt.jsx)(Oj, {
        store: jt
      }), Dt = (0, Yt.jsx)(vj, {
        store: jt
      });
      if (!dt) return (0, Yt.jsxs)(Gj, {
        place: "OverHotbar",
        children: [Kt, Wt, Dt]
      });
      const Qt = "sniper" === qt;
      return (0, Yt.jsxs)(Yt.Fragment, {
        children: [(0, Yt.jsxs)(Gj, {
          place: "AboveCrosshair",
          hidden: Qt,
          children: [Kt, Dt]
        }), (0, Yt.jsx)(Gj, {
          place: "BelowCrosshair",
          hidden: Qt,
          children: Wt
        })]
      })
    }
    var uj = bt(331);
    const gj = 2 * Math.PI * 19;

    function Xj(tt) {
      var jt, bt;
      let {
        store: qt,
        variation: Kt,
        state: Wt
      } = tt;
      const {
        t: Dt
      } = (0, Rt.J)(), Qt = Pt(qt, "death"), Ct = Pt(qt, "leaderboard"), Jt = mt(), Vt = (0, dt.useRef)(performance.now()), pt = (0, dt.useRef)(Wt.alive);
      !Wt.alive && pt.current && (Vt.current = performance.now()), pt.current = Wt.alive;
      const It = (0, dt.useRef)(null);
      Qt && Qt.at >= Vt.current - 3e3 && (It.current = {
        diedAt: Vt.current,
        wire: Qt.wire
      });
      const ot = (null === (jt = It.current) || void 0 === jt ? void 0 : jt.diedAt) === Vt.current ? It.current.wire : null,
        [, rt, it, zt, lt, Bt, Ot, St, Mt] = null !== ot && void 0 !== ot ? ot : [],
        Ht = "player" === rt && "" !== it,
        ct = null === (bt = Ct.find((tt => tt[0] === it))) || void 0 === bt ? void 0 : bt[2];
      return (0, Yt.jsxs)("div", {
        className: "ShootingDeathCard",
        style: {
          "--killer": Ht && ct ? vt(ct, Kt) : void 0
        },
        children: [(0, Yt.jsxs)("div", {
          className: "ShootingDeathKiller",
          children: [Ht && (0, Yt.jsx)("div", {
            className: "ShootingDeathHead",
            children: (0, Yt.jsx)(et, {
              playerId: it
            })
          }), !Ht && (0, Yt.jsx)("div", {
            className: "ShootingDeathHead ShootingDeathSkull",
            children: (0, Yt.jsx)(Tt.d, {
              name: "skull"
            })
          }), (0, Yt.jsxs)("div", {
            className: "ShootingDeathWho",
            children: [Ht && (0, Yt.jsxs)(Yt.Fragment, {
              children: [(0, Yt.jsx)("div", {
                className: "ShootingDeathEyebrow SmallTextBold",
                children: Dt(`${Nt}killedBy`)
              }), (0, Yt.jsx)("div", {
                className: "ShootingDeathName FullyFancyText",
                children: Jt(null !== zt && void 0 !== zt ? zt : "")
              })]
            }), !Ht && (0, Yt.jsx)("div", {
              className: "ShootingDeathName FullyFancyText",
              children: Dt(Ej(rt))
            }), lt && (0, Yt.jsxs)("div", {
              className: "ShootingDeathWeapon SmallTextBold",
              children: [(0, Yt.jsx)("span", {
                className: "ShootingDeathGun",
                children: (0, Yt.jsx)(Tj.d, {
                  itemName: lt,
                  amount: 0,
                  gunTransform: "none"
                })
              }), (0, Yt.jsx)("span", {
                children: lt
              }), Bt && (0, Yt.jsxs)("span", {
                className: "ShootingDeathHeadshot",
                children: [(0, Yt.jsx)(Tt.d, {
                  name: "crosshairs"
                }), " ", Dt(`${Nt}headshot`)]
              })]
            })]
          }), (0, Yt.jsx)(Fj, {
            secondsLeft: Wt.secondsLeft,
            totalSeconds: Wt.totalSeconds,
            alive: Wt.alive
          })]
        }), ot && (0, Yt.jsxs)("div", {
          className: "ShootingDeathLife",
          children: [(0, Yt.jsx)(Ut, {
            value: String(Ot),
            label: Dt(`${Nt}killsThisLife`)
          }), (0, Yt.jsx)(Ut, {
            icon: "crosshairs",
            value: String(St),
            label: Dt(`${Nt}streakPoints`)
          }), (0, Yt.jsx)(Ut, {
            icon: "coins",
            value: `+${Mt}`,
            label: Dt(`${Nt}goldEarned`),
            gold: !0
          })]
        }), (0, Yt.jsxs)("div", {
          className: "ShootingDeathActions",
          children: [(0, Yt.jsx)(nt.f, {
            className: "ShootingDeathLoadout",
            onClick: () => {
              Lt.e.set({
                openEverythingMenuName: uj.t.SHOP
              })
            },
            touchPressOn: "pointerup",
            children: (0, Yt.jsxs)("span", {
              className: "ShootingDeathLoadoutText",
              children: [Dt(`${Nt}changeLoadout`), (0, Yt.jsx)(ft.c, {
                noaAction: "OpenShop",
                padHidesKey: !0
              })]
            })
          }), (0, Yt.jsx)("div", {
            className: "ShootingDeathStatus FullyFancyText",
            children: Wt.status
          })]
        })]
      })
    }

    function Ej(tt) {
      switch (tt) {
        case "self":
          return `${Nt}diedSelf`;
        case "void":
          return `${Nt}diedVoid`;
        default:
          return "respawnPage:youDied"
      }
    }

    function Fj(tt) {
      let {
        secondsLeft: jt,
        totalSeconds: bt,
        alive: dt
      } = tt;
      const qt = dt || jt <= 0,
        Kt = bt > 0 ? Math.min(1, jt / bt) : 0;
      return (0, Yt.jsxs)("div", {
        className: "ShootingDeathRing",
        children: [(0, Yt.jsxs)("svg", {
          viewBox: "0 0 44 44",
          children: [(0, Yt.jsx)("circle", {
            className: "ShootingDeathRingTrack",
            cx: "22",
            cy: "22",
            r: 19
          }), (0, Yt.jsx)("circle", {
            className: "ShootingDeathRingFill",
            cx: "22",
            cy: "22",
            r: 19,
            strokeDasharray: gj,
            strokeDashoffset: gj * (1 - (qt ? 0 : Kt))
          })]
        }), (0, Yt.jsxs)("b", {
          className: "FullyFancyText",
          children: [qt && (0, Yt.jsx)(Tt.d, {
            name: "check"
          }), !qt && jt]
        })]
      })
    }
    const yj = [1, 0, 2],
      Lj = [`${Nt}place1`, `${Nt}place2`, `${Nt}place3`],
      kj = [`${Nt}place1Short`, `${Nt}place2Short`, `${Nt}place3Short`],
      fj = {
        streak: `${Nt}reasonTimeUp_streak`,
        diamonds: `${Nt}reasonTimeUp_diamonds`,
        kills: `${Nt}reasonTimeUp_kills`
      },
      wj = {
        streak: null,
        diamonds: `${Nt}reasonTarget_diamonds`,
        kills: `${Nt}reasonTarget_kills`
      };

    function Aj(tt) {
      let {
        store: jt
      } = tt;
      const bt = Pt(jt, "roundEnd"),
        dt = Pt(jt, "hud").wire,
        qt = (0, It.g)("localPlayerAlive"),
        Kt = (0, it.h)(bt.lobbyAt),
        Wt = (0, It.f)("connectedGame", (tt => tt.replay));
      return "roundEnd" !== bt.wire[0] || !dt || !qt || Kt <= 0 || Wt ? null : (0, Yt.jsx)(tb, {
        wire: bt.wire,
        hud: dt,
        lobbyAt: bt.lobbyAt,
        secondsLeft: Kt
      }, bt.lobbyAt)
    }
    const tb = (0, dt.memo)((function(tt) {
      let {
        wire: jt,
        hud: bt,
        lobbyAt: qt,
        secondsLeft: Kt
      } = tt;
      const {
        t: Wt
      } = (0, Rt.J)(), [Dt] = (0, dt.useState)((() => Math.max(0, qt - performance.now()))), Qt = mt(), [, Ct, Jt, Vt, , It, Tt, nt, ot, rt, , it, zt, lt, Bt, vt, Mt, Ht] = jt, [, , ct, et, , Gt, xt, ht] = bt, Zt = "tdm" === ct, Pt = tt => tt === xt ? Wt(`${Nt}teamYours`, {
        team: Wt(St[tt])
      }) : Wt(St[tt]);
      return (0, Yt.jsxs)("div", {
        className: pt()("ShootingResults", "win" === Ct ? "Won" : "Lost"),
        style: {
          "--lobbyMs": `${Ht}ms`,
          "--lobbyElapsedMs": `${Math.max(0,Ht-Dt)}ms`
        },
        children: [(0, Yt.jsx)("div", {
          className: "ShootingResultsTitle FullyFancyText",
          children: jb(Wt, jt, Zt, ht, Qt)
        }), (0, Yt.jsxs)("div", {
          className: "ShootingResultsScore FullyFancyText",
          children: [Zt && (0, Yt.jsxs)(Yt.Fragment, {
            children: [(0, Yt.jsx)("span", {
              className: "ShootingResultsTeam",
              children: Pt("Red")
            }), (0, Yt.jsx)("b", {
              style: Ot("Red", "tdm"),
              children: nt
            }), (0, Yt.jsx)("span", {
              className: "ShootingResultsDash",
              children: "\u2013"
            }), (0, Yt.jsx)("b", {
              style: Ot("Blue", "tdm"),
              children: ot
            }), (0, Yt.jsx)("span", {
              className: "ShootingResultsTeam",
              children: Pt("Blue")
            })]
          }), !Zt && ("win" === Ct || "" !== It) && (0, Yt.jsxs)(Yt.Fragment, {
            children: [(0, Yt.jsx)("span", {
              className: "ShootingResultsTeam",
              children: "win" === Ct ? Wt(`${Nt}youWonWith`) : Wt(`${Nt}playerWonWith`, {
                name: Qt(It)
              })
            }), (0, Yt.jsx)("b", {
              style: Ot(Vt, "ffa"),
              children: rt
            })]
          })]
        }), (0, Yt.jsx)("div", {
          className: "ShootingResultsWhy SmallTextBold",
          children: bb(Wt, Tt, Zt, st(et), Gt)
        }), it.length > 0 && (0, Yt.jsx)("div", {
          className: "ShootingResultsPodium",
          children: yj.filter((tt => tt < it.length)).map((tt => (0, Yt.jsx)(db, {
            entry: it[tt],
            place: tt,
            mvp: it[tt][0] === zt,
            tdm: Zt
          }, tt)))
        }), !ht && (0, Yt.jsxs)("div", {
          className: "ShootingResultsYou",
          children: [(0, Yt.jsx)(Ut, {
            value: String(lt),
            label: Wt(`${Nt}kills`)
          }), (0, Yt.jsx)(Ut, {
            value: String(Bt),
            label: Wt(`${Nt}deaths`)
          }), (0, Yt.jsx)(Ut, {
            icon: "crosshairs",
            value: String(vt),
            label: Wt(`${Nt}bestStreak`)
          }), (0, Yt.jsx)(Ut, {
            icon: "coins",
            value: `+${Mt}`,
            label: Wt(`${Nt}goldEarned`),
            gold: !0
          })]
        }), (0, Yt.jsxs)("div", {
          className: "ShootingResultsNext SmallTextBold",
          children: [(0, Yt.jsx)("span", {
            children: Wt(`${Nt}backToLobby`, {
              seconds: String(Kt)
            })
          }), (0, Yt.jsx)("span", {
            className: "ShootingResultsBar",
            children: (0, Yt.jsx)("i", {})
          })]
        })]
      })
    }));

    function jb(tt, jt, bt, dt, qt) {
      const [, Kt, Wt, Dt, , Qt] = jt;
      return dt && bt ? tt(`${Nt}teamWins`, {
        team: Ht(Dt) ? tt(St[Dt]) : Dt
      }) : dt ? "" === Qt ? tt(`${Nt}matchOver`) : tt(`${Nt}playerWins`, {
        name: qt(Qt)
      }) : "win" === Kt ? tt(`${Nt}victory`) : bt || 0 === Wt ? tt(`${Nt}defeat`) : Wt <= Lj.length ? tt(Lj[Wt - 1]) : tt(`${Nt}placeNth`, {
        place: String(Wt)
      })
    }

    function bb(tt, jt, bt, dt, qt) {
      switch (jt) {
        case "timeUp":
          return tt(fj[dt]);
        case "target": {
          const jt = wj[dt];
          return jt && qt > 0 ? tt(jt, {
            target: String(qt)
          }) : tt(`${Nt}reasonTarget`)
        }
        case "lastTeam":
          return tt(bt ? `${Nt}reasonLastTeam` : `${Nt}reasonLastPlayer`)
      }
    }

    function db(tt) {
      let {
        entry: jt,
        place: bt,
        mvp: dt,
        tdm: qt
      } = tt;
      const {
        t: Kt
      } = (0, Rt.J)(), Wt = mt(), [Dt, Qt, Ct, Jt, Vt] = jt, nt = (0, It.g)("players").localId;
      return (0, Yt.jsxs)("div", {
        className: pt()("ShootingPodiumCard", `Place${bt+1}`, {
          Mvp: dt,
          Mine: Dt === nt,
          Team: qt
        }),
        style: qt ? Ot(Ct, "tdm") : void 0,
        children: [dt && (0, Yt.jsx)("span", {
          className: "ShootingPodiumCrown",
          children: (0, Yt.jsx)(Tt.d, {
            name: "crown"
          })
        }), (0, Yt.jsx)("div", {
          className: "ShootingPodiumHead",
          children: (0, Yt.jsx)(et, {
            playerId: Dt
          })
        }), (0, Yt.jsxs)("div", {
          className: "ShootingPodiumPlace SmallTextBold",
          children: [Kt(kj[bt]), dt && ` \xb7 ${Kt(`${Nt}mvp`)}`]
        }), (0, Yt.jsx)("div", {
          className: "ShootingPodiumName SmallTextBold",
          children: Wt(Qt)
        }), (0, Yt.jsx)("div", {
          className: "ShootingPodiumStats SmallTextBold",
          children: Kt(`${Nt}podiumStats`, {
            kills: String(Jt),
            score: String(Vt)
          })
        })]
      })
    }

    function qb(tt) {
      var jt, bt;
      let {
        store: qt,
        variation: Kt
      } = tt;
      const Wt = "lobby" !== (null !== (jt = null === (bt = Pt(qt, "hud").wire) || void 0 === bt ? void 0 : bt[1]) && void 0 !== jt ? jt : "lobby");
      return (0, dt.useEffect)((() => {
        if (!Wt) return;
        const tt = (0, Qt.B)(Qt.A);
        return () => {
          tt(), (0, Qt.l)()
        }
      }), [Wt]), (0, dt.useEffect)((() => (0, Qt.I)((tt => (0, Yt.jsx)(Xj, {
        store: qt,
        variation: Kt,
        state: tt
      })))), [qt, Kt]), (0, Yt.jsx)(Aj, {
        store: qt
      })
    }

    function Kb(tt) {
      return (0, Yt.jsxs)(Yt.Fragment, {
        children: [(0, Yt.jsx)(Zj, {
          ...tt
        }), (0, Yt.jsx)(qb, {
          ...tt
        }), (0, Yt.jsx)(Qj, {
          ...tt
        })]
      })
    }
    const Wb = "CubeWarfareUi",
      Db = "CubeWarfareFfa",
      ab = function(tt, jt, bt, Kt) {
        let {
          localPlayerId: Wt
        } = Kt;
        const Vt = new Zt,
          pt = "tdm" === bt ? "tdm" : "ffa";
        let It = null,
          Tt = null,
          nt = null;
        return {
          onCreate: tt => {
            document.body.classList.add(Wb), document.body.classList.toggle(Db, "ffa" === pt), Tt = new Jt.e(tt, Wt), nt = new qj((tt => {
              Dt.k.kC(dj, tt, !0)
            }), (jt => {
              tt.sendCommand(jt)
            })), It = (0, Qt.K)((0, dt.createElement)(dt.Fragment, null, (0, dt.createElement)(Ct.c, {
              controller: Tt
            }), (0, dt.createElement)(Kb, {
              store: Vt,
              votes: nt,
              variation: pt
            })), {
              content: (0, dt.createElement)(Xt, {
                store: Vt,
                variation: pt
              })
            })
          },
          onClose: () => {
            var tt, jt, bt;
            document.body.classList.remove(Wb, Db), null === (tt = It) || void 0 === tt || tt(), It = null, null === (jt = Tt) || void 0 === jt || jt.dispose(), Tt = null, null === (bt = nt) || void 0 === bt || bt.dispose(), nt = null
          },
          onAfterRender: (tt, jt) => {
            var bt;
            null === (bt = Tt) || void 0 === bt || bt.frame(jt.cameraHeading)
          },
          onReceivedMessageFromServer: (tt, jt) => {
            var bt;
            (Vt.RJ(tt, jt), tt === qt) && (null === (bt = nt) || void 0 === bt || bt.onLobby(Vt.get("lobby").wire))
          }
        }
      }
  },
  40959: (tt, jt, bt) => {
    bt.d(jt, {
      c: () => Kt
    });
    var dt = bt(44),
      qt = bt(1317);
    const Kt = (0, dt.memo)((function(tt) {
      let {
        controller: jt
      } = tt;
      return (0, qt.jsxs)("div", {
        className: "DamageFeedback",
        ref: jt.bindElement,
        children: [(0, qt.jsx)("div", {
          className: "DamageFeedbackLow",
          children: (0, qt.jsx)("div", {
            className: "DamageFeedbackShade"
          })
        }), (0, qt.jsx)("div", {
          className: "DamageFeedbackArcs"
        })]
      })
    }))
  },
  40950: (tt, jt, bt) => {
    bt.d(jt, {
      e: () => Dt
    });
    var dt = bt(19);
    const qt = "DamageFeedbackArcsShown",
      Kt = .45,
      Wt = .2;
    class Dt {
      constructor(tt, jt) {
        let {
          arcs: bt = !0,
          edgeGlow: qt = !0,
          lowHealthShade: Kt = !0,
          enabled: Wt = !0
        } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        this.api = tt, this.localPlayerId = jt, this.root = null, this.lowLayer = null, this.arcLayer = null, this.arcs = [], this.flashes = [], this.lastHealthPool = null, this.lastDrop = {
          frac: 0,
          at: -1 / 0
        }, this.maxHealth = null, this.Zq = 1, this.dead = !1, this.enabled = void 0, this.parts = void 0, this.cameraHeading = 0, this.token = void 0, this.readHealth = NaN, this.readShield = NaN, this.readMaxHealth = NaN, this.bindElement = tt => {
          var jt, bt;
          this.clearHits(), this.root = tt, this.lowLayer = null !== (jt = null === tt || void 0 === tt ? void 0 : tt.querySelector(".DamageFeedbackLow")) && void 0 !== jt ? jt : null, this.arcLayer = null !== (bt = null === tt || void 0 === tt ? void 0 : tt.querySelector(".DamageFeedbackArcs")) && void 0 !== bt ? bt : null, this.showRoot(), this.drawLow()
        }, this.parts = {
          arcs: bt,
          edgeGlow: qt,
          lowHealthShade: Kt
        }, this.enabled = Wt, this.token = dt.k.subscribe("damagedByOtherPlayer", (tt => {
          let {
            direction: jt,
            xq: bt
          } = tt;
          this.onHurt(jt, bt)
        })), this.syncHealth(), this.showCustomDamage()
      }
      TY(tt) {
        tt !== this.enabled && (this.enabled = tt, this.showCustomDamage(), tt || this.clearHits(), this.showRoot())
      }
      frame(tt) {
        this.syncHealth(), this.cameraHeading = tt;
        for (const jt of this.arcs) this.drawArcAngle(jt)
      }
      dispose() {
        dt.k.unsubscribe(this.token), this.clearHits(), document.body.classList.remove(qt)
      }
      showCustomDamage() {
        document.body.classList.toggle(qt, this.enabled && this.parts.arcs)
      }
      showRoot() {
        this.root && (this.root.style.display = this.enabled ? "" : "none")
      }
      syncHealth() {
        const tt = this.api.getClientOption(this.localPlayerId, "_health"),
          jt = this.api.getClientOption(this.localPlayerId, "_shield"),
          bt = this.api.getClientOption(this.localPlayerId, "_totalMaxHealth");
        if (Object.is(tt, this.readHealth) && Object.is(jt, this.readShield) && Object.is(bt, this.readMaxHealth)) return;
        if (this.readHealth = tt, this.readShield = jt, this.readMaxHealth = bt, null === tt || void 0 === tt || !bt) return this.lastHealthPool = null, this.maxHealth = null, this.Zq = 1, this.dead = !1, void this.drawLow();
        const dt = tt + (null !== jt && void 0 !== jt ? jt : 0);
        if (null !== this.lastHealthPool && dt < this.lastHealthPool) {
          const tt = performance.now(),
            jt = (this.lastHealthPool - dt) / bt;
          this.lastDrop = tt - this.lastDrop.at < 300 ? {
            frac: this.lastDrop.frac + jt,
            at: this.lastDrop.at
          } : {
            frac: jt,
            at: tt
          }
        }
        this.dead = tt <= 0, this.dead && this.clearHits(), this.lastHealthPool = dt, this.maxHealth = bt, this.Zq = tt > 0 ? tt / bt : 1, this.drawLow()
      }
      onHurt(tt, jt) {
        if (this.syncHealth(), this.dead || !this.enabled) return;
        const bt = Math.min(1, this.takeDamageFrac(jt) / .3);
        null !== tt && this.parts.arcs && this.showArc(tt, bt), this.parts.edgeGlow && this.flashEdge(null === tt ? null : tt - this.cameraHeading, .4 + .6 * bt)
      }
      takeDamageFrac(tt) {
        if (void 0 !== tt && this.maxHealth) return tt / this.maxHealth;
        if (performance.now() - this.lastDrop.at >= 300) return .12;
        const {
          frac: jt
        } = this.lastDrop;
        return this.lastDrop = {
          frac: 0,
          at: -1 / 0
        }, jt
      }
      drawLow() {
        if (!this.lowLayer || !this.parts.lowHealthShade) return;
        const tt = Ct((Kt - this.Zq) / .25),
          jt = Ct((Wt - this.Zq) / .15000000000000002),
          bt = this.Zq < Kt;
        this.lowLayer.classList.toggle("Active", bt), this.lowLayer.classList.toggle("Critical", this.Zq < Wt), this.lowLayer.style.opacity = String(bt ? .55 + .3 * tt + .15 * jt : 0)
      }
      showArc(tt, jt) {
        var bt, dt;
        if (!this.arcLayer) return;
        let qt = this.arcs.find((jt => Qt(jt.direction, tt) < .6));
        if (!qt) {
          const jt = document.createElement("div");
          jt.className = "DamageFeedbackArc", jt.appendChild(document.createElement("div")).className = "DamageFeedbackArcBand", this.arcLayer.appendChild(jt), qt = {
            element: jt,
            direction: tt,
            drawnAngle: null,
            fade: null,
            pop: null
          }, this.arcs.push(qt)
        }
        qt.direction = tt, this.drawArcAngle(qt);
        const Kt = qt.fade ? Number(getComputedStyle(qt.element).opacity) : 0;
        null === (bt = qt.fade) || void 0 === bt || bt.cancel(), null === (dt = qt.pop) || void 0 === dt || dt.cancel(), qt.element.style.opacity = "1";
        const Wt = qt.element.animate([{
          opacity: Kt
        }, {
          opacity: 1
        }], 144);
        qt.fade = Wt, qt.pop = qt.element.animate([{
          scale: 1.1 + (1.16 - 1.1) * jt
        }, {
          scale: 1
        }], {
          duration: 160,
          easing: "cubic-bezier(0.2, 0.7, 0.3, 1)"
        });
        const Dt = qt;
        Wt.onfinish = () => {
          if (Dt.fade !== Wt) return;
          const tt = Dt.element.animate([{
            opacity: 1
          }, {
            opacity: 0
          }], {
            delay: 936,
            duration: 864,
            easing: "cubic-bezier(0.4, 0, 0.7, 1)",
            fill: "forwards"
          });
          tt.startTime = Wt.startTime, Dt.fade = tt, tt.onfinish = () => {
            Dt.fade === tt && (Dt.element.remove(), Jt(this.arcs, Dt))
          }
        }
      }
      drawArcAngle(tt) {
        const jt = tt.direction - this.cameraHeading;
        (null === tt.drawnAngle || Math.abs(jt - tt.drawnAngle) > .005) && (tt.drawnAngle = jt, tt.element.style.rotate = `${jt}rad`)
      }
      flashEdge(tt, jt) {
        var bt, dt, qt;
        if (!this.root) return;
        let Kt = this.flashes.find((jt => null === jt.angle || null === tt ? jt.angle === tt : Qt(jt.angle, tt) < .5));
        if (!Kt) {
          const jt = document.createElement("div");
          jt.className = "DamageFeedbackFlash";
          const bt = jt.appendChild(document.createElement("div"));
          bt.className = "DamageFeedbackFlashGlow", this.root.insertBefore(jt, this.arcLayer), Kt = {
            element: jt,
            glow: bt,
            angle: tt,
            level: 0,
            animation: null
          }, this.flashes.push(Kt)
        }
        const Wt = null === (bt = Kt.animation) || void 0 === bt || null === (dt = bt.effect) || void 0 === dt ? void 0 : dt.getComputedTiming().progress,
          Dt = null === Wt || void 0 === Wt ? 0 : Kt.level * (1 - Wt);
        Kt.level = Math.min(1, Math.max(jt, Dt + .6 * jt)), Kt.angle = tt;
        const {
          x: Ct,
          y: Vt,
          rx: pt,
          ry: It
        } = function(tt, jt) {
          const bt = window.innerWidth,
            dt = window.innerHeight;
          if (null === tt) return {
            x: bt / 2,
            y: dt / 2,
            rx: 0,
            ry: 0
          };
          const qt = Math.sin(tt),
            Kt = -Math.cos(tt),
            Wt = bt / 2 / Math.max(1e-6, Math.abs(qt)),
            Dt = dt / 2 / Math.max(1e-6, Math.abs(Kt)),
            Qt = Math.min(Wt, Dt),
            Ct = Math.round(bt / 2 + qt * Qt),
            Jt = Math.round(dt / 2 + Kt * Qt),
            Vt = dt / 100 * (.85 + .25 * jt),
            pt = Wt <= Dt,
            It = Math.round((pt ? 30 : 74) * Vt),
            Tt = Math.round((pt ? 58 : 26) * Vt);
          return {
            x: Ct,
            y: Jt,
            rx: It,
            ry: Tt
          }
        }(tt, Kt.level), {
          style: Tt
        } = Kt.glow;
        Kt.glow.classList.toggle("Everywhere", null === tt), Tt.setProperty("--glowX", `${Ct}px`), Tt.setProperty("--glowY", `${Vt}px`), Tt.setProperty("--glowRx", `${pt}px`), Tt.setProperty("--glowRy", `${It}px`), Kt.element.style.transformOrigin = `${Ct}px ${Vt}px`, null === (qt = Kt.animation) || void 0 === qt || qt.cancel();
        const nt = Kt.element.animate([{
          opacity: 0,
          scale: .82,
          easing: "cubic-bezier(0.2, 0.8, 0.3, 1)"
        }, {
          opacity: Kt.level,
          scale: 1,
          offset: .12,
          easing: "linear"
        }, {
          opacity: .8 * Kt.level,
          offset: .38,
          easing: "cubic-bezier(0.4, 0, 0.7, 1)"
        }, {
          opacity: 0,
          scale: .92
        }], {
          duration: 520 + 180 * Kt.level
        });
        Kt.animation = nt;
        const ot = Kt;
        nt.onfinish = () => {
          ot.animation === nt && (ot.element.remove(), Jt(this.flashes, ot))
        }
      }
      clearHits() {
        for (const dt of this.arcs) {
          var tt, jt;
          null === (tt = dt.fade) || void 0 === tt || tt.cancel(), dt.fade = null, null === (jt = dt.pop) || void 0 === jt || jt.cancel(), dt.element.remove()
        }
        this.arcs.length = 0;
        for (const dt of this.flashes) {
          var bt;
          null === (bt = dt.animation) || void 0 === bt || bt.cancel(), dt.element.remove()
        }
        this.flashes.length = 0
      }
    }

    function Qt(tt, jt) {
      return Math.abs(Math.atan2(Math.sin(tt - jt), Math.cos(tt - jt)))
    }

    function Ct(tt) {
      return Math.max(0, Math.min(1, tt))
    }

    function Jt(tt, jt) {
      const bt = tt.indexOf(jt); - 1 !== bt && tt.splice(bt, 1)
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);