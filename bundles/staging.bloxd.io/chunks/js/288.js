export const id = 288;
export const ids = [288];
export const modules = {
  41504: (ss, Qs, fs) => {
    fs.d(Qs, {
      d: () => ws
    });
    const Ts = 1e3;

    function ws(ss, Qs) {
      const fs = performance.now() + ss;
      return 0 !== Qs && Math.abs(fs - Qs) < Ts ? Qs : fs
    }
  },
  41693: (ss, Qs, fs) => {
    fs.r(Qs), fs.d(Qs, {
      default: () => Of
    });
    var Ts = fs(53);
    const ws = "shootingLobby",
      Ds = {
        Red: "#fc6464",
        Blue: "#4f94f1"
      };

    function Ks(ss, Qs) {
      const fs = ss.reduce(((ss, Qs) => ss + Qs[5]), 0);
      return 0 === fs ? 0 === ss.length ? 0 : Math.round(100 / ss.length) : Math.round(ss[Qs][5] / fs * 100)
    }
    var ls = fs(28),
      Fs = fs(3551),
      vs = fs(41496),
      Us = fs(41493),
      Hs = fs(1165),
      as = fs.n(Hs),
      Bs = fs(2192),
      Os = fs(1500),
      As = fs(1602),
      Ms = fs(5582),
      ys = fs(6052),
      es = fs(38694),
      ns = fs(1260),
      Ns = fs(351),
      cs = fs(3405),
      Gs = fs(1335),
      Cs = fs(1357);
    const ks = "shootingOverlays:";

    function hs(ss, Qs) {
      var fs;
      return "tdm" === Qs && ts(ss) ? Ds[ss] : null !== (fs = (0, Ns.Cb)(ss)) && void 0 !== fs ? fs : "#ffffff"
    }

    function Zs(ss, Qs) {
      return {
        "--team": hs(ss, Qs)
      }
    }
    const Ls = {
        Red: `${ks}teamRed`,
        Blue: `${ks}teamBlue`
      },
      ds = {
        diamonds: `${ks}mutation_diamonds`,
        explosives: `${ks}mutation_explosives`,
        gungame: `${ks}mutation_gungame`
      };

    function ts(ss) {
      return Object.hasOwn(Ds, ss)
    }
    const rs = {
      normal: "streak",
      explosives: "streak",
      diamonds: "diamonds",
      gungame: "kills"
    };

    function us(ss) {
      return rs[ss]
    }

    function Is() {
      const ss = (0, Bs.f)("hiddenPlayerNames");
      return (0, Ts.useCallback)((Qs => "" === Qs ? "" : (0, Gs.g)(Qs, ss)), [ss])
    }

    function ps(ss) {
      var Qs;
      let {
        playerId: fs
      } = ss;
      const Ts = null === (Qs = (0, Bs.f)("players").byId[fs]) || void 0 === Qs ? void 0 : Qs.cosmetics;
      return (0, Cs.jsx)(cs.c, {
        cosmetics: null !== Ts && void 0 !== Ts ? Ts : {}
      })
    }

    function xs(ss) {
      let {
        icon: Qs,
        value: fs,
        label: Ts,
        gold: ws = !1
      } = ss;
      return (0, Cs.jsxs)("div", {
        className: "ShootingStat",
        children: [(0, Cs.jsxs)("b", {
          className: as()("FullyFancyText", {
            Gold: ws
          }),
          children: [Qs && (0, Cs.jsx)(Os.e, {
            name: Qs
          }), fs]
        }), (0, Cs.jsx)("span", {
          className: "SmallTextBold",
          children: Ts
        })]
      })
    }
    var qs = fs(1548),
      ms = fs(41504);

    function is(ss) {
      return `shooting:${ss}`
    }
    class Vs {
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
      get(ss) {
        return this.slices[ss]
      }
      GH(ss, Qs) {
        switch (ss) {
          case "shootingHud":
            return this.receiveHud(Qs), !0;
          case ws: {
            const ss = Qs;
            return this.set("lobby", {
              wire: ss,
              startsAt: "lobby" === ss[0] ? (0, ms.d)(ss[2], this.slices.lobby.startsAt) : 0
            }), !0
          }
          case "shootingRoundEnd": {
            const ss = Qs;
            return this.set("roundEnd", {
              wire: ss,
              lobbyAt: "roundEnd" === ss[0] ? performance.now() + ss[17] : 0
            }), !0
          }
          case "shootingLeaderboard":
            return this.set("leaderboard", Qs), !0;
          case "shootingKillfeed": {
            const ss = {
              seq: ++this.seq,
              at: performance.now(),
              wire: Qs
            };
            return this.set("killfeed", [...this.slices.killfeed.slice(-11), ss]), !0
          }
          case "shootingEvent":
            return this.receiveEvent(Qs), !0;
          default:
            return !1
        }
      }
      receiveHud(ss) {
        var Qs;
        const fs = this.slices.hud,
          Ts = (null === (Qs = fs.wire) || void 0 === Qs ? void 0 : Qs[1]) === ss[1];
        fs.wire && !Ts && (this.set("kill", null), this.set("tier", null), this.set("death", null)), this.set("hud", {
          wire: ss,
          endsAt: (0, ms.d)(ss[4], Ts ? fs.endsAt : 0),
          spawnProtectionEndsAt: 0 === ss[13] ? 0 : (0, ms.d)(ss[13], fs.spawnProtectionEndsAt)
        })
      }
      receiveEvent(ss) {
        const Qs = {
          seq: ++this.seq,
          at: performance.now()
        };
        switch (ss[0]) {
          case "kill":
            this.set("kill", {
              ...Qs,
              wire: ss
            });
            break;
          case "tier":
            this.set("tier", {
              ...Qs,
              wire: ss
            });
            break;
          case "death":
            this.set("death", {
              ...Qs,
              wire: ss
            })
        }
      }
      set(ss, Qs) {
        this.slices[ss] = Qs, ls.k.oU(is(ss), Qs, !0)
      }
    }

    function Es(ss, Qs) {
      return (0, qs.b)(is(Qs), (() => ss.get(Qs)))
    }
    const zs = ["Red", "Blue"],
      Ys = {
        streak: `${ks}scoreIs_streak`,
        diamonds: `${ks}scoreIs_diamonds`,
        kills: `${ks}scoreIs_kills`
      };

    function gs(ss) {
      var Qs;
      let {
        store: fs,
        variation: Ts
      } = ss;
      const {
        t: ws
      } = (0, ns.D)(), Ds = Es(fs, "leaderboard"), Ks = Es(fs, "hud"), [, ls = "lobby", , vs = "normal", , , Us = "", , , Hs = null] = null !== (Qs = Ks.wire) && void 0 !== Qs ? Qs : [], ys = (0, es.i)("match" === ls ? Ks.endsAt : 0), Ns = (0, Bs.f)("players").localId, cs = "tdm" === Ts, Gs = "normal" === vs ? null : ds[vs], hs = "Blue" === Us ? [...zs].reverse() : zs, Zs = ss => "tdm" !== (null === Hs || void 0 === Hs ? void 0 : Hs[0]) ? 0 : "Red" === ss ? Hs[1] : Hs[2];
      return (0, Cs.jsx)(Ms.d, {
        close: Fs.o,
        togglePointerLock: !1,
        className: "ShootingBoardOverlay",
        children: (0, Cs.jsxs)("section", {
          className: as()("ShootingBoard", {
            ShootingBoardFfa: !cs
          }),
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "shootingBoardTitle",
          children: [(0, Cs.jsxs)("header", {
            className: "ShootingBoardHeader",
            children: [(0, Cs.jsxs)("h2", {
              id: "shootingBoardTitle",
              className: "SmallTextBold",
              children: [(0, Cs.jsx)(Os.e, {
                name: "list"
              }), ws(cs ? `${ks}teamDeathmatch` : `${ks}freeForAll`)]
            }), (0, Cs.jsxs)("div", {
              className: "ShootingBoardMeta SmallTextBold",
              children: [Gs && (0, Cs.jsx)("span", {
                children: ws(Gs)
              }), "match" === ls && (0, Cs.jsxs)("span", {
                children: [(0, Cs.jsx)(Os.e, {
                  name: "stopwatch"
                }), " ", (0, es.c)(ys)]
              })]
            }), (0, Cs.jsx)(As.l, {
              className: "ShootingBoardClose",
              onClick: Fs.o
            })]
          }), (0, Cs.jsxs)("div", {
            className: "ShootingBoardColumns",
            children: [cs && hs.map((ss => (0, Cs.jsx)(bs, {
              title: ws(Ls[ss]),
              team: {
                id: ss,
                score: Zs(ss),
                mine: ss === Us
              },
              rows: Ds.filter((Qs => Qs[2] === ss)),
              localId: Ns
            }, ss))), !cs && (0, Cs.jsx)(bs, {
              title: ws(`${ks}players`),
              team: null,
              rows: Ds,
              localId: Ns
            })]
          }), (0, Cs.jsxs)("footer", {
            className: "ShootingBoardFooter SmallTextBold",
            children: [(0, Cs.jsx)("span", {
              children: ws(Ys[us(vs)])
            }), (0, Cs.jsx)("span", {
              children: ws(`${ks}kdLegend`)
            })]
          })]
        })
      })
    }

    function bs(ss) {
      let {
        title: Qs,
        team: fs,
        rows: Ts,
        localId: ws
      } = ss;
      const {
        t: Ds
      } = (0, ns.D)(), Ks = Is(), ls = [{
        key: "name",
        header: (0, Cs.jsxs)("span", {
          className: "ShootingBoardTeam",
          children: [(0, Cs.jsxs)("span", {
            children: [Qs, (null === fs || void 0 === fs ? void 0 : fs.mine) && (0, Cs.jsxs)("span", {
              className: "ShootingBoardYou",
              children: [" \xb7 ", Ds(`${ks}you`)]
            })]
          }), fs && (0, Cs.jsx)("b", {
            children: fs.score
          })]
        })
      }, {
        key: "kills",
        header: (0, Cs.jsx)("abbr", {
          title: Ds(`${ks}kills`),
          children: Ds(`${ks}killsShort`)
        })
      }, {
        key: "deaths",
        header: (0, Cs.jsx)("abbr", {
          title: Ds(`${ks}deaths`),
          children: Ds(`${ks}deathsShort`)
        })
      }, {
        key: "score",
        header: Ds(`${ks}score`)
      }];
      return (0, Cs.jsx)("div", {
        className: "ShootingBoardColumn",
        style: fs ? Zs(fs.id, "tdm") : void 0,
        children: (0, Cs.jsx)(ys.c, {
          className: as()("ShootingBoardTable", {
            Team: fs
          }),
          columns: ls,
          rows: Ts,
          getRowKey: ss => ss[0],
          renderRow: (ss, Qs) => {
            const [Ts, Ds, ls, Fs, vs, Us, Hs] = ss, Bs = Qs + 1;
            return (0, Cs.jsxs)("tr", {
              className: as()({
                Mine: Ts === ws,
                Dead: !Hs
              }),
              style: fs ? void 0 : Zs(ls, "ffa"),
              children: [(0, Cs.jsx)("td", {
                children: (0, Cs.jsxs)("span", {
                  className: "ShootingBoardName",
                  children: [!fs && (0, Cs.jsx)("span", {
                    className: as()("ShootingBoardPlace", `Place${Bs}`),
                    children: Bs
                  }), (0, Cs.jsx)(ps, {
                    playerId: Ts
                  }), (0, Cs.jsx)("span", {
                    className: "ShootingBoardNameText",
                    children: Ks(Ds)
                  })]
                })
              }), (0, Cs.jsx)("td", {
                children: Fs
              }), (0, Cs.jsx)("td", {
                children: vs
              }), (0, Cs.jsx)("td", {
                className: "ShootingBoardScore",
                children: Us
              })]
            })
          }
        })
      })
    }
    var Ws = fs(38680),
      Xs = fs(35856),
      Rs = fs(20),
      Ps = fs(3240),
      os = fs(3089),
      Ss = fs(3193),
      sQ = fs(3108),
      QQ = fs(3206),
      fQ = fs(6043),
      TQ = fs(2201),
      wQ = fs(5591),
      DQ = fs(3811),
      KQ = fs(1600),
      lQ = fs(1628),
      FQ = fs(40593);
    const vQ = "shooting:vote";
    class UQ {
      constructor(ss, Qs) {
        let fs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new FQ.b;
        this.oU = ss, this.sendCommand = Qs, this.pacer = fs, this.view = {
          hidden: !1,
          pending: null
        }, this.unsent = !1, this.cardsKey = "", this.pendingTimer = null, this.unsubscribePacer = void 0, this.vote = ss => {
          this.unsent = !0, this.set({
            ...this.view,
            pending: ss
          }), this.flush()
        }, this.setHidden = ss => {
          this.set({
            ...this.view,
            hidden: ss
          })
        }, this.flush = () => {
          const ss = this.view.pending;
          this.unsent && null !== ss && this.pacer.tryStart() && (this.unsent = !1, this.sendCommand(`mapvote ${ss}`), this.clearPendingTimer(), this.pendingTimer = setTimeout((() => {
            this.pendingTimer = null, this.unsent || this.view.pending !== ss || this.set({
              ...this.view,
              pending: null
            })
          }), 5e3))
        }, this.unsubscribePacer = fs.subscribe(this.flush)
      }
      getView() {
        return this.view
      }
      onLobby(ss) {
        const Qs = "lobby" === ss[0] ? ss[9] : [],
          fs = Qs.map((ss => ss[0])).join("\n");
        if (fs !== this.cardsKey) return this.cardsKey = fs, this.unsent = !1, void this.set({
          hidden: !1,
          pending: null
        });
        const Ts = this.view.pending;
        if (null === Ts) return;
        const ws = Qs.find((ss => ss[0] === Ts));
        (!ws || ws[6] && !this.unsent) && (this.unsent = !1, this.set({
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
      set(ss) {
        this.view = ss, this.oU(ss)
      }
    }
    const HQ = "ShootingVoteStripOpen";

    function aQ(ss) {
      var Qs, fs, ws, Ds, ls;
      let {
        maps: Fs,
        myVoteWeight: vs,
        votes: Us
      } = ss;
      const {
        t: Hs
      } = (0, ns.D)(), Bs = (0, os.usePurchasesAllowed)(), Ms = vs > 1, ys = !Ms && Bs && (0, Ss.b)(Date.now()), es = (0, KQ.i)(vQ, Us.getView()), {
        isTouchScreen: Ns,
        openInGameMenuName: cs,
        openEverythingMenuName: Gs
      } = (0, Rs.o)(["isTouchScreen", "openInGameMenuName", "openEverythingMenuName"]), ks = null !== cs || null !== Gs, hs = (0, DQ.e)();
      (0, wQ.b)(!0, !Ns && !es.hidden && !ks && !hs, "shootingVoteStrip", !0), (0, Ts.useEffect)((() => {
        if (!es.hidden && !Ns) return document.body.classList.add(HQ), () => {
          document.body.classList.remove(HQ)
        }
      }), [es.hidden, Ns]);
      const Zs = null !== (Qs = null !== (fs = es.pending) && void 0 !== fs ? fs : null === (ws = Fs.find((ss => ss[6]))) || void 0 === ws ? void 0 : ws[0]) && void 0 !== Qs ? Qs : null,
        Ls = null !== (Ds = null === (ls = Fs.find((ss => ss[0] === Zs))) || void 0 === ls ? void 0 : ls[1]) && void 0 !== Ds ? Ds : null;
      return es.hidden ? (0, Cs.jsxs)("button", {
        type: "button",
        className: "ShootingVoteChip",
        "data-over-keys": "",
        ...(0, lQ.f)((() => {
          Us.setHidden(!1)
        }), "pointerup"),
        children: [(0, Cs.jsx)("span", {
          className: "ShootingVoteChipLabel",
          children: Hs("shootingLobby:mapVote")
        }), (0, Cs.jsx)("span", {
          className: "ShootingVoteChipVote",
          children: null !== Ls && void 0 !== Ls ? Ls : Hs("shootingLobby:notVoted")
        }), !Ns && (0, Cs.jsxs)("span", {
          className: "ShootingVoteChipShop",
          children: [Hs("shootingLobby:voteInShop"), (0, Cs.jsx)(TQ.e, {
            noaAction: "OpenShop",
            padHidesKey: !0
          })]
        }), (0, Cs.jsx)(Os.e, {
          name: "angle-up"
        })]
      }) : (0, Cs.jsxs)("div", {
        className: as()("ShootingVoteStrip", {
          Touch: Ns
        }),
        "data-over-keys": "",
        children: [(0, Cs.jsxs)("div", {
          className: "ShootingVoteHeader",
          children: [(0, Cs.jsx)("span", {
            className: "ShootingVoteTitle",
            children: Hs(Ns && ys ? "shootingLobby:mapVote" : "shootingLobby:voteTitle")
          }), (0, Cs.jsx)("span", {
            className: "ShootingVoteHint",
            children: Hs("shootingLobby:voteHint")
          }), ys && (0, Cs.jsxs)(As.z, {
            className: "ShootingVoteHyper",
            touchPressOn: "pointerup",
            onClick: () => {
              (0, QQ.l)("mapVotes", "hyperLimit")
            },
            children: [(0, Cs.jsx)(sQ.e, {}), Hs(Ns ? "shootingLobby:hyperUpsellShort" : "shootingLobby:hyperUpsell", {
              weight: Ps.d
            })]
          }), (0, Cs.jsxs)("button", {
            type: "button",
            className: "ShootingVoteHide",
            ...(0, lQ.f)((() => {
              Us.setHidden(!0)
            }), "pointerup"),
            children: [Hs("shootingLobby:hide"), (0, Cs.jsx)(Os.e, {
              name: "angle-down"
            })]
          })]
        }), (0, Cs.jsx)("div", {
          className: "ShootingVoteCards",
          children: Fs.map(((ss, Qs) => (0, Cs.jsx)(BQ, {
            map: ss,
            chance: Ks(Fs, Qs),
            mine: Zs === ss[0],
            doubleVote: Ms,
            onVote: Us.vote,
            showHeads: !Ns
          }, ss[0])))
        })]
      })
    }

    function BQ(ss) {
      let {
        map: Qs,
        chance: fs,
        mine: ws,
        doubleVote: Ds,
        onVote: Ks,
        showHeads: ls
      } = ss;
      const {
        t: Fs
      } = (0, ns.D)(), [vs, Us, Hs, Bs, As, , , Ms, ys] = Qs, [es, Ns] = (0, Ts.useState)(!1);
      return (0, Cs.jsxs)("button", {
        type: "button",
        className: as()("ShootingMapCard", {
          Mine: ws
        }),
        "aria-pressed": ws,
        ...(0, lQ.f)((() => {
          ws || Ks(vs)
        }), "pointerup"),
        children: [(0, Cs.jsxs)("div", {
          className: "ShootingMapCardImage",
          children: [null !== ys && (0, Cs.jsx)(fQ.e, {
            game: {
              schematicId: ys
            }
          }), null === ys && !es && (0, Cs.jsx)("img", {
            alt: "",
            src: `/textures/games/shooting/${Hs}`,
            onError: () => {
              Ns(!0)
            }
          }), As && (0, Cs.jsx)("span", {
            className: "ShootingMapCardNew",
            children: Fs("shootingLobby:new")
          }), "normal" !== Bs && (0, Cs.jsx)("span", {
            className: "ShootingMapCardMutation",
            children: Fs(ds[Bs])
          }), ws && (0, Cs.jsx)("span", {
            className: "ShootingMapCardCheck",
            children: (0, Cs.jsx)(Os.e, {
              name: "check"
            })
          })]
        }), (0, Cs.jsxs)("div", {
          className: "ShootingMapCardInfo",
          children: [(0, Cs.jsx)("span", {
            className: "ShootingMapCardName",
            children: Us
          }), ws && Ds && (0, Cs.jsxs)("span", {
            className: "ShootingMapCardHyper",
            title: Fs("shootingLobby:hyperVote", {
              weight: Ps.d
            }),
            children: [(0, Cs.jsx)(sQ.e, {}), Fs("shootingLobby:hyperVoteMark", {
              weight: Ps.d
            })]
          }), (0, Cs.jsxs)("span", {
            className: "ShootingMapCardVotes",
            children: [Ms.length, (0, Cs.jsx)(Os.e, {
              name: "user"
            })]
          })]
        }), (0, Cs.jsx)("div", {
          className: "ShootingMapCardBar",
          children: (0, Cs.jsx)("i", {
            style: {
              width: `${fs}%`
            }
          })
        }), (0, Cs.jsxs)("div", {
          className: "ShootingMapCardFooter",
          children: [ls && (0, Cs.jsx)(OQ, {
            voters: Ms
          }), (0, Cs.jsx)("span", {
            className: "ShootingMapCardChance",
            children: Fs("shootingLobby:chance", {
              percent: fs
            })
          })]
        })]
      })
    }

    function OQ(ss) {
      let {
        voters: Qs
      } = ss;
      const fs = (0, Bs.f)("players");
      return (0, Cs.jsx)("span", {
        className: "ShootingMapCardHeads",
        children: Qs.slice(0, 8).map((ss => {
          var Qs;
          return (null === (Qs = fs.byId[ss]) || void 0 === Qs ? void 0 : Qs.cosmetics) && (0, Cs.jsx)(ps, {
            playerId: ss
          }, ss)
        }))
      })
    }

    function AQ(ss) {
      var Qs;
      let {
        store: fs,
        votes: Ts,
        variation: ws
      } = ss;
      const Ds = Es(fs, "lobby"),
        Ks = (0, Bs.f)("localPlayerAlive"),
        ls = (0, Bs.e)("connectedGame", (ss => ss.replay));
      if ("lobby" !== Ds.wire[0] || ls) return null;
      const Fs = Ds.wire;
      return (0, Cs.jsxs)(Cs.Fragment, {
        children: [(0, Cs.jsx)(MQ, {
          wire: Fs,
          startsAt: Ds.startsAt,
          variation: ws
        }), Ks && Fs[9].length > 0 && (0, Cs.jsx)(Ws.f, {
          children: (0, Cs.jsx)(aQ, {
            maps: Fs[9],
            myVoteWeight: null !== (Qs = Fs[10]) && void 0 !== Qs ? Qs : 1,
            votes: Ts
          })
        })]
      })
    }
    const MQ = (0, Ts.memo)((function(ss) {
      let {
        wire: Qs,
        startsAt: fs,
        variation: ws
      } = ss;
      const {
        t: Ds
      } = (0, ns.D)(), [Ks, ls] = (0, Ts.useState)(null), [Fs, vs] = (0, Ts.useState)(null), Us = (0, Xs.n)(Ks, Fs), [, Hs, , as, Bs, As, Ms, ys, es] = Qs, {
        isTouchScreen: Ns
      } = (0, Rs.o)(["isTouchScreen"]);
      return (0, Cs.jsx)("div", {
        ref: vs,
        className: "ShootingLobbyStatusContainer",
        style: null === Us ? void 0 : {
          top: Us
        },
        children: (0, Cs.jsxs)("div", {
          ref: ls,
          className: "ShootingLobbyStatus",
          children: [(0, Cs.jsx)(yQ, {
            waiting: "waiting" === Hs,
            startsAt: fs
          }), "tdm" === ws && (0, Cs.jsxs)("div", {
            className: "ShootingLobbyTeams",
            children: [(0, Cs.jsx)(eQ, {
              team: "Blue",
              count: Ms,
              cap: ys,
              mine: "Blue" === es
            }), (0, Cs.jsx)("span", {
              className: "ShootingLobbyTeamHint",
              children: Ds(Ns ? "shootingLobby:teamHintTouch" : "" === es ? "shootingLobby:teamHintPick" : "shootingLobby:teamHintSwitch")
            }), (0, Cs.jsx)(eQ, {
              team: "Red",
              count: As,
              cap: ys,
              mine: "Red" === es
            })]
          }), "ffa" === ws && (0, Cs.jsx)("div", {
            className: "ShootingLobbyTeams",
            children: (0, Cs.jsxs)("span", {
              className: "ShootingLobbyPlayers",
              children: [(0, Cs.jsx)(Os.e, {
                name: "user-group"
              }), Ds("shootingLobby:players", {
                count: as,
                max: Bs
              })]
            })
          })]
        })
      })
    }));

    function yQ(ss) {
      let {
        waiting: Qs,
        startsAt: fs
      } = ss;
      const {
        t: Ts
      } = (0, ns.D)(), ws = (0, es.i)(Qs ? 0 : fs);
      return (0, Cs.jsxs)("div", {
        className: "ShootingLobbyCountdown",
        children: [Qs && (0, Cs.jsx)("span", {
          className: "ShootingLobbyCountdownLabel",
          children: Ts("shootingLobby:waiting")
        }), !Qs && (0, Cs.jsxs)(Cs.Fragment, {
          children: [(0, Cs.jsx)("span", {
            className: "ShootingLobbyCountdownLabel",
            children: Ts("shootingLobby:startingIn")
          }), (0, Cs.jsx)("span", {
            className: as()("ShootingLobbyCountdownTime", {
              Soon: ws < 10
            }),
            children: (0, es.c)(ws)
          })]
        })]
      })
    }

    function eQ(ss) {
      let {
        team: Qs,
        count: fs,
        cap: Ts,
        mine: ws
      } = ss;
      const {
        t: Ds
      } = (0, ns.D)();
      return (0, Cs.jsxs)("span", {
        className: as()("ShootingLobbyTeam", {
          Mine: ws,
          Full: fs >= Ts
        }),
        style: Zs(Qs, "tdm"),
        children: [Ds(Ls[Qs]), (0, Cs.jsx)("span", {
          className: "ShootingLobbyTeamCount",
          children: Ds("shootingLobby:teamCount", {
            count: fs,
            cap: Ts
          })
        })]
      })
    }
    var nQ = fs(38620),
      NQ = fs(1921),
      cQ = fs(2137);
    const GQ = "--cubeWarfareKillfeedOffset",
      jQ = (0, Ts.memo)((function(ss) {
        let {
          wire: Qs,
          endsAt: fs,
          leaderboard: ws
        } = ss;
        const {
          t: Ds
        } = (0, ns.D)(), {
          isTouchScreen: Ks
        } = (0, Rs.o)(["isTouchScreen"]), [ls, Fs] = (0, Ts.useState)(null), [vs, Us] = (0, Ts.useState)(null), Hs = (0, Xs.n)(vs, ls, Ks);
        ! function(ss, Qs) {
          (0, Ts.useLayoutEffect)((() => {
            if (!ss || null === Qs) return;
            let fs = null;
            const Ts = ss => {
                fs = ss, null === ss ? document.body.style.removeProperty(GQ) : document.body.style.setProperty(GQ, `${ss}px`)
              },
              ws = () => {
                var Qs;
                const ws = document.querySelector(".InGameUi .Killfeed");
                if (!ws) return void Ts(null);
                const Ds = .3 * (0, NQ.getRemInPx)(),
                  Ks = ws.getBoundingClientRect().top - (null !== (Qs = fs) && void 0 !== Qs ? Qs : Ds);
                Ts(Math.max(Math.ceil(Ds), Math.ceil(ss.getBoundingClientRect().bottom + Xs.d - Ks)))
              },
              Ds = new ResizeObserver(ws);
            Ds.observe(ss);
            const Ks = document.querySelector(`.InGameUi .${Xs.i}`);
            return Ks && Ds.observe(Ks), ws(), window.addEventListener("resize", ws), () => {
              Ds.disconnect(), window.removeEventListener("resize", ws), Ts(null)
            }
          }), [ss, Qs])
        }(ls, Hs);
        const [, , as, Bs, , Os, As, Ms, ys, es, Ns] = Qs, cs = Os > 0 ? Ds("cubeWarfareHud:firstTo", {
          target: Os
        }) : Ds("cubeWarfareHud:timeLeft");
        return (0, Cs.jsxs)("div", {
          ref: Fs,
          className: "CubeWarfareScoreBarContainer",
          style: null === Hs ? void 0 : {
            top: Hs
          },
          children: [(0, Cs.jsxs)("div", {
            ref: Us,
            className: "CubeWarfareScoreBar",
            children: ["tdm" === es[0] && (0, Cs.jsx)(kQ, {
              myTeam: As,
              redScore: es[1],
              blueScore: es[2],
              leaderboard: ws,
              target: "diamonds" === Bs ? Os : 0,
              clock: (0, Cs.jsx)(CQ, {
                endsAt: fs,
                label: cs
              })
            }), "ffa" === es[0] && (0, Cs.jsx)(hQ, {
              myTeam: As,
              myScore: ys,
              myRank: es[1],
              playerCount: es[2],
              leader: es[3],
              second: es[4],
              spectating: Ms,
              target: Os,
              clock: (0, Cs.jsx)(CQ, {
                endsAt: fs,
                label: cs
              })
            })]
          }), null !== Ns && (0, Cs.jsxs)("div", {
            className: "CubeWarfareScoreLine SmallTextBold",
            children: [(0, Cs.jsx)("span", {
              children: Ds("cubeWarfareHud:gungameKills", {
                kills: Ns[0],
                target: Os
              })
            }), "" !== Ns[2] && (0, Cs.jsxs)(Cs.Fragment, {
              children: [(0, Cs.jsx)("span", {
                "aria-hidden": !0,
                children: "\xb7"
              }), (0, Cs.jsx)("span", {
                children: Ds("cubeWarfareHud:nextWeapon")
              }), (0, Cs.jsx)("span", {
                className: "CubeWarfareScoreLineItem",
                children: (0, Cs.jsx)(cQ.e, {
                  itemName: Ns[2],
                  amount: 0,
                  gunTransform: "none"
                })
              })]
            })]
          }), null === Ns && "diamonds" === Bs && (0, Cs.jsxs)("div", {
            className: "CubeWarfareScoreLine SmallTextBold",
            children: [(0, Cs.jsx)("span", {
              className: "CubeWarfareScoreLineItem",
              children: (0, Cs.jsx)(cQ.e, {
                itemName: "Diamond",
                amount: 0
              })
            }), (0, Cs.jsx)("span", {
              children: Ds("cubeWarfareHud:collectDiamonds")
            })]
          }), null === Ns && "diamonds" !== Bs && "tdm" === as && !Ms && (0, Cs.jsxs)("div", {
            className: "CubeWarfareScoreLine SmallTextBold",
            children: [(0, Cs.jsx)("span", {
              children: Ds("cubeWarfareHud:yourScore")
            }), (0, Cs.jsx)("b", {
              children: ys
            })]
          })]
        })
      }));

    function CQ(ss) {
      let {
        endsAt: Qs,
        label: fs
      } = ss;
      const Ts = (0, es.i)(Qs);
      return (0, Cs.jsxs)("div", {
        className: "CubeWarfareClock",
        children: [(0, Cs.jsx)("div", {
          className: as()("CubeWarfareClockTime", {
            Urgent: Ts < 60
          }),
          children: (0, es.c)(Ts)
        }), (0, Cs.jsx)("div", {
          className: "CubeWarfareClockLabel",
          children: fs
        })]
      })
    }

    function kQ(ss) {
      const {
        t: Qs
      } = (0, ns.D)(), fs = Qs => ss.leaderboard.filter((ss => ss[2] === Qs)), Ts = {
        team: "Red",
        name: Qs(Ls.Red),
        score: ss.redScore,
        members: fs("Red")
      }, ws = {
        team: "Blue",
        name: Qs(Ls.Blue),
        score: ss.blueScore,
        members: fs("Blue")
      }, [Ds, Ks] = "Blue" === ss.myTeam ? [ws, Ts] : [Ts, ws], ls = (fs, Ts) => (0, Cs.jsxs)("div", {
        className: as()("CubeWarfareSide", Ts, `Team-${fs.team}`, {
          Mine: fs.team === ss.myTeam
        }),
        style: Zs(fs.team, "tdm"),
        children: [fs.team === ss.myTeam && (0, Cs.jsx)("span", {
          className: "CubeWarfareYouTag",
          children: Qs("shootingOverlays:you")
        }), (0, Cs.jsx)("div", {
          className: "CubeWarfareHeads",
          children: fs.members.map((ss => {
            let [Qs, , , , , , fs] = ss;
            return (0, Cs.jsx)("span", {
              className: as()("CubeWarfareHead", {
                Dead: !fs
              }),
              children: (0, Cs.jsx)(ps, {
                playerId: Qs
              })
            }, Qs)
          }))
        }), (0, Cs.jsxs)("div", {
          className: "CubeWarfareSideText",
          children: [(0, Cs.jsx)("div", {
            className: "CubeWarfareSideName",
            children: (0, Cs.jsx)("span", {
              className: "CubeWarfareSideLabel",
              children: fs.name
            })
          }), (0, Cs.jsx)("div", {
            className: "CubeWarfareSideScore SmallTextBold",
            children: fs.score
          })]
        }), (0, Cs.jsx)(ZQ, {
          score: fs.score,
          target: ss.target
        })]
      });
      return (0, Cs.jsxs)(Cs.Fragment, {
        children: [ls(Ds, "Left"), ss.clock, ls(Ks, "Right")]
      })
    }

    function hQ(ss) {
      var Qs;
      const {
        t: fs
      } = (0, ns.D)(), Ts = Is(), ws = null !== (Qs = ss.second) && void 0 !== Qs ? Qs : ss.spectating || ss.playerCount > 1 ? ss.leader : null;
      return (0, Cs.jsxs)(Cs.Fragment, {
        children: [!ss.spectating && (0, Cs.jsxs)("div", {
          className: as()("CubeWarfareSide", "Left", "Mine", "Ffa"),
          style: {
            "--team": (0, Ns.Cb)(ss.myTeam)
          },
          children: [(0, Cs.jsx)("span", {
            className: "CubeWarfareYouTag",
            children: fs("shootingOverlays:you")
          }), (0, Cs.jsxs)("div", {
            className: "CubeWarfareSideText",
            children: [(0, Cs.jsx)("div", {
              className: "CubeWarfareSideName",
              children: (0, Cs.jsx)("span", {
                className: "CubeWarfareSideLabel",
                children: fs("cubeWarfareHud:rank", {
                  rank: ss.myRank
                })
              })
            }), (0, Cs.jsx)("div", {
              className: "CubeWarfareSideScore SmallTextBold",
              children: ss.myScore
            })]
          }), (0, Cs.jsx)(ZQ, {
            score: ss.myScore,
            target: ss.target
          })]
        }), ss.clock, null !== ws && (0, Cs.jsxs)("div", {
          className: as()("CubeWarfareSide", "Right", "Ffa"),
          children: [(0, Cs.jsxs)("div", {
            className: "CubeWarfareSideText",
            children: [(0, Cs.jsxs)("div", {
              className: "CubeWarfareSideName",
              children: [(0, Cs.jsx)("span", {
                className: "CubeWarfareSideLabel",
                children: null !== ss.second ? fs("cubeWarfareHud:second") : fs("cubeWarfareHud:leader")
              }), (0, Cs.jsx)("span", {
                className: "CubeWarfareSideWho",
                children: Ts(ws[1])
              })]
            }), (0, Cs.jsx)("div", {
              className: "CubeWarfareSideScore SmallTextBold",
              children: ws[2]
            })]
          }), (0, Cs.jsx)(ZQ, {
            score: ws[2],
            target: ss.target
          })]
        })]
      })
    }

    function ZQ(ss) {
      let {
        score: Qs,
        target: fs
      } = ss;
      return (0, Cs.jsx)("div", {
        className: as()("CubeWarfareStrip", {
          Progress: fs > 0
        }),
        children: fs > 0 && (0, Cs.jsx)("i", {
          style: {
            transform: `scaleX(${Math.min(1,Qs/fs)})`
          }
        })
      })
    }
    const LQ = (0, Ts.memo)((function(ss) {
      let {
        wire: Qs
      } = ss;
      const {
        isTouchScreen: fs
      } = (0, Rs.o)(["isTouchScreen"]);
      return fs ? (0, Cs.jsx)("div", {
        className: "CubeWarfarePerkColumnTouch",
        children: (0, Cs.jsx)(dQ, {
          wire: Qs,
          touch: !0
        })
      }) : (0, Cs.jsx)(Ws.f, {
        placement: "bottomLeft",
        children: (0, Cs.jsx)(dQ, {
          wire: Qs
        })
      })
    }));

    function dQ(ss) {
      let {
        wire: Qs,
        touch: fs = !1
      } = ss;
      const {
        t: Ts
      } = (0, ns.D)(), ws = Qs[11], Ds = Qs[12], Ks = Ds.findIndex((ss => {
        let [, Qs] = ss;
        return ws < Qs
      }));
      return (0, Cs.jsxs)("div", {
        className: "CubeWarfarePerkColumn",
        children: [(0, Cs.jsxs)("div", {
          className: "CubeWarfarePerkPoints SmallTextBold",
          children: [(0, Cs.jsx)(Os.e, {
            name: "crosshairs"
          }), ws]
        }), Ds.map(((ss, Qs) => {
          let [ls, Fs, vs, Us, Hs] = ss;
          const Bs = ws >= Fs,
            As = 0 === Qs ? 0 : Ds[Qs - 1][1],
            Ms = Bs ? 1 : Qs === Ks ? Math.max(0, (ws - As) / (Fs - As)) : 0;
          return (0, Cs.jsxs)("div", {
            className: as()("CubeWarfarePerk", {
              Active: Hs,
              Reached: Bs,
              Next: Qs === Ks
            }),
            children: [(0, Cs.jsxs)("div", {
              className: "CubeWarfarePerkTile",
              children: [!Bs && (0, Cs.jsx)("div", {
                className: "CubeWarfarePerkFill",
                style: {
                  transform: `scaleY(${Ms})`
                }
              }), (0, Cs.jsx)(Os.e, {
                name: Us || "lock"
              })]
            }), (0, Cs.jsxs)("div", {
              className: "CubeWarfarePerkText SmallTextBold",
              children: [(0, Cs.jsx)("span", {
                className: "CubeWarfarePerkName",
                children: vs || Ts("cubeWarfareHud:tier", {
                  tier: ls
                })
              }), (0, Cs.jsxs)("small", {
                children: [Bs && Ts(Hs ? "cubeWarfareHud:active" : "cubeWarfareHud:noPerk"), !Bs && !fs && Ts("cubeWarfareHud:toGo", {
                  count: Fs - ws
                }), !Bs && fs && (0, Cs.jsxs)(Cs.Fragment, {
                  children: [(0, Cs.jsx)(Os.e, {
                    name: "crosshairs"
                  }), " ", Fs]
                })]
              })]
            })]
          }, ls)
        }))]
      })
    }

    function tQ(ss) {
      const [, Qs] = (0, Ts.useReducer)((ss => ss + 1), 0);
      (0, Ts.useEffect)((() => {
        const fs = ss - performance.now();
        if (0 === ss || fs <= 0) return;
        const Ts = window.setTimeout(Qs, fs);
        return () => {
          window.clearTimeout(Ts)
        }
      }), [ss])
    }
    const JQ = ["", "", "cubeWarfareHud:doubleKill", "cubeWarfareHud:tripleKill", "cubeWarfareHud:quadKill", "cubeWarfareHud:rampage"];

    function rQ(ss) {
      let {
        store: Qs
      } = ss;
      const fs = xQ(Es(Qs, "kill"), 2500),
        Ts = Is();
      return fs ? (0, Cs.jsx)(IQ, {
        victimName: Ts(fs.wire[2]),
        headshot: fs.wire[4],
        killsThisLife: fs.wire[5],
        gold: fs.wire[6]
      }, fs.seq) : null
    }

    function uQ(ss) {
      let {
        store: Qs
      } = ss;
      const fs = xQ(Es(Qs, "tier"), 3500);
      return fs ? (0, Cs.jsx)(pQ, {
        tier: fs.wire[1],
        perk: fs.wire[2],
        icon: fs.wire[3]
      }, fs.seq) : null
    }

    function IQ(ss) {
      let {
        victimName: Qs,
        headshot: fs,
        killsThisLife: Ts,
        gold: ws
      } = ss;
      const {
        t: Ds
      } = (0, ns.D)(), Ks = JQ[Math.min(Ts, JQ.length - 1)];
      return (0, Cs.jsxs)("div", {
        className: "CubeWarfareKillPop",
        children: [Ks && (0, Cs.jsx)("div", {
          className: "CubeWarfareMultiKill SmallTextBold",
          children: Ds(Ks)
        }), (0, Cs.jsxs)("div", {
          className: "CubeWarfareKillLine SmallTextBold",
          children: [(0, Cs.jsx)("span", {
            className: "CubeWarfareKillTag",
            children: Ds("cubeWarfareHud:eliminated")
          }), (0, Cs.jsx)("span", {
            className: "CubeWarfareKillName",
            children: Qs
          })]
        }), (0, Cs.jsxs)("div", {
          className: "CubeWarfareKillRewards",
          children: [ws > 0 && (0, Cs.jsxs)("span", {
            className: "CubeWarfareReward Gold SmallTextBold",
            children: [`+${ws}`, (0, Cs.jsx)(Os.e, {
              name: "coins",
              className: "CubeWarfareCoin"
            })]
          }), fs && (0, Cs.jsxs)("span", {
            className: "CubeWarfareReward Headshot SmallTextBold",
            children: [(0, Cs.jsx)(Os.e, {
              name: "crosshairs"
            }), Ds("shootingOverlays:headshot")]
          })]
        })]
      })
    }

    function pQ(ss) {
      let {
        tier: Qs,
        perk: fs,
        icon: Ts
      } = ss;
      const {
        t: ws
      } = (0, ns.D)();
      return (0, Cs.jsxs)("div", {
        className: "CubeWarfareTierBanner",
        children: [(0, Cs.jsx)("div", {
          className: "CubeWarfareTierIcon",
          children: (0, Cs.jsx)(Os.e, {
            name: Ts || "crosshairs"
          })
        }), (0, Cs.jsxs)("div", {
          children: [(0, Cs.jsx)("div", {
            className: "CubeWarfareTierTitle",
            children: ws("cubeWarfareHud:tierReached", {
              tier: Qs
            })
          }), (0, Cs.jsx)("div", {
            className: "CubeWarfareTierPerk SmallTextBold",
            children: fs ? ws("cubeWarfareHud:perkActive", {
              perk: fs
            }) : ws("cubeWarfareHud:noPerk")
          })]
        })]
      })
    }

    function xQ(ss, Qs) {
      return tQ(ss ? ss.at + Qs : 0), ss && performance.now() - ss.at < Qs ? ss : null
    }
    var qQ = fs(3519);

    function mQ() {
      var ss, Qs;
      const fs = null === (ss = (0, qQ.i)("currencyAmounts")) || void 0 === ss || null === (Qs = ss.gold) || void 0 === Qs ? void 0 : Qs.amount,
        [ws, Ds] = (0, Ts.useState)(0),
        Ks = (0, Ts.useRef)(fs);
      return (0, Ts.useEffect)((() => {
        void 0 !== fs && void 0 !== Ks.current && fs > Ks.current && Ds((ss => ss + 1)), Ks.current = fs
      }), [fs]), void 0 === fs ? null : (0, Cs.jsx)(Ws.f, {
        placement: "statBars",
        children: (0, Cs.jsxs)("div", {
          className: as()("CubeWarfareWallet SmallTextBold", {
            Bump: ws > 0
          }),
          children: [(0, Cs.jsx)(Os.e, {
            name: "coins",
            className: "CubeWarfareCoin"
          }), fs]
        }, ws)
      })
    }

    function iQ(ss) {
      let {
        endsAt: Qs
      } = ss;
      return 0 === Qs ? null : (0, Cs.jsx)(EQ, {
        endsAt: Qs
      }, Qs)
    }

    function VQ(ss) {
      let {
        endsAt: Qs
      } = ss;
      return tQ(Qs), Qs <= performance.now() ? null : (0, Cs.jsx)("div", {
        className: "CubeWarfareProtectionEdge"
      })
    }

    function EQ(ss) {
      let {
        endsAt: Qs
      } = ss;
      const {
        t: fs
      } = (0, ns.D)(), [ws] = (0, Ts.useState)((() => Math.max(0, Qs - performance.now())));
      return tQ(Qs), Qs <= performance.now() ? null : (0, Cs.jsxs)("div", {
        className: "CubeWarfareProtection",
        children: [(0, Cs.jsx)(Os.e, {
          name: "shield-halved",
          className: "CubeWarfareProtectionIcon"
        }), (0, Cs.jsxs)("div", {
          className: "CubeWarfareProtectionText SmallTextBold",
          children: [fs("cubeWarfareHud:spawnProtected"), (0, Cs.jsx)("small", {
            children: fs("cubeWarfareHud:spawnProtectedHint")
          })]
        }), (0, Cs.jsx)("div", {
          className: "CubeWarfareProtectionDrain",
          style: {
            "--cubeWarfareDrainMs": `${ws}ms`
          }
        })]
      })
    }

    function zQ(ss) {
      let {
        place: Qs,
        hidden: fs = !1,
        children: Ts
      } = ss;
      return "OverHotbar" !== Qs ? (0, Cs.jsx)("div", {
        className: as()("CubeWarfareCentreSlot", Qs, {
          Hidden: fs
        }),
        children: Ts
      }) : (0, Cs.jsx)(Ws.f, {
        children: (0, Cs.jsx)("div", {
          className: "CubeWarfareOverHotbar",
          children: (0, Cs.jsx)("div", {
            className: "CubeWarfareCentreSlot OverHotbar",
            children: Ts
          })
        })
      })
    }
    const YQ = ss => {
      var Qs;
      const fs = null === (Qs = ss.attributes.customAttributes) || void 0 === Qs ? void 0 : Qs.shotsLeft;
      return "number" === typeof fs && ss.clipSize ? (0, Cs.jsx)(gQ, {
        item: ss,
        shotsLeft: fs,
        clipSize: ss.clipSize
      }) : null
    };

    function gQ(ss) {
      let {
        item: Qs,
        shotsLeft: fs,
        clipSize: ws
      } = ss;
      const {
        t: Ds
      } = (0, ns.D)(), Ks = function(ss, Qs, fs) {
        const [ws, Ds] = (0, Ts.useState)(null), Ks = (0, Ts.useRef)(ss), ls = (0, Ts.useRef)(0);
        return (0, KQ.f)("middleScreenBarInitiate", (ss => {
          let {
            duration: fs
          } = ss;
          fs >= 400 && Ks.current < Qs && Ds({
            key: ++ls.current,
            ms: fs
          })
        })), (0, KQ.f)("middleScreenBarRemove", (() => {
          Ds(null)
        })), (0, Ts.useEffect)((() => {
          const Qs = ss > Ks.current;
          Ks.current = ss, Qs && Ds(null)
        }), [ss]), (0, Ts.useEffect)((() => {
          Ds(null)
        }), [fs]), (0, Ts.useEffect)((() => {
          if (!ws) return;
          const ss = window.setTimeout((() => {
            Ds(null)
          }), ws.ms);
          return () => {
            window.clearTimeout(ss)
          }
        }), [ws]), ws
      }(fs, ws, Qs.instance), ls = fs <= Math.ceil(.25 * ws);
      return (0, Cs.jsx)(Ws.f, {
        placement: "statBars",
        children: (0, Cs.jsxs)("div", {
          className: as()("CubeWarfareAmmo", {
            Low: ls,
            Reloading: null !== Ks
          }),
          children: [null === Ks && (0, Cs.jsxs)(Cs.Fragment, {
            children: [(0, Cs.jsx)("span", {
              className: "CubeWarfareAmmoMag SmallTextBold",
              children: fs
            }), (0, Cs.jsx)("span", {
              className: "CubeWarfareAmmoClip SmallTextBold",
              children: `/ ${ws}`
            })]
          }), null !== Ks && (0, Cs.jsxs)("span", {
            className: "CubeWarfareAmmoReloading SmallTextBold",
            children: [Ds("cubeWarfareHud:reloading"), (0, Cs.jsx)("i", {
              className: "CubeWarfareAmmoReloadBar",
              style: {
                "--cubeWarfareReloadMs": `${Ks.ms}ms`
              }
            }, Ks.key)]
          }), (0, Cs.jsx)("span", {
            className: "CubeWarfareAmmoGun",
            children: (0, Cs.jsx)(cQ.e, {
              itemName: Qs.name,
              amount: 0,
              gunTransform: "none"
            })
          }), ls && null === Ks && (0, Cs.jsx)(TQ.e, {
            noaAction: "ReloadGun",
            className: "CubeWarfareAmmoKey",
            padHidesKey: !0
          })]
        })
      })
    }

    function bQ(ss) {
      let {
        store: Qs
      } = ss;
      const fs = Es(Qs, "hud"),
        ws = Es(Qs, "leaderboard"),
        Ds = (0, Bs.e)("connectedGame", (ss => ss.replay));
      ! function(ss) {
        (0, Ts.useEffect)((() => {
          const Qs = (0, nQ.l)({
              headshot: (Qs, fs) => {
                var Ts;
                const ws = performance.now(),
                  Ds = ss.get("killfeed").findLast((ss => {
                    let {
                      at: Ts,
                      wire: Ds
                    } = ss;
                    return Ds[0] === Qs && Ds[1] === fs && ws - Ts < 3e3
                  }));
                return null !== (Ts = null === Ds || void 0 === Ds ? void 0 : Ds.wire[3]) && void 0 !== Ts && Ts
              },
              streakLabel: ss => `\xd7${ss}`
            }),
            fs = (0, nQ.j)(YQ);
          return () => {
            Qs(), fs()
          }
        }), [ss])
      }(Qs);
      const Ks = fs.wire;
      if (!Ks || "match" !== Ks[1] || Ds) return null;
      const ls = !Ks[7];
      return (0, Cs.jsxs)("div", {
        className: "CubeWarfareHud",
        children: [(0, Cs.jsx)(jQ, {
          wire: Ks,
          endsAt: fs.endsAt,
          leaderboard: ws
        }), ls && (0, Cs.jsxs)(Cs.Fragment, {
          children: [(0, Cs.jsx)(LQ, {
            wire: Ks
          }), (0, Cs.jsx)(WQ, {
            store: Qs,
            protectionEndsAt: fs.spawnProtectionEndsAt
          }), (0, Cs.jsx)(mQ, {}), (0, Cs.jsx)(VQ, {
            endsAt: fs.spawnProtectionEndsAt
          })]
        })]
      })
    }

    function WQ(ss) {
      let {
        store: Qs,
        protectionEndsAt: fs
      } = ss;
      const {
        isTouchScreen: Ts
      } = (0, Rs.o)(["isTouchScreen"]), ws = (0, KQ.i)("aimingOverlay", "none"), Ds = (0, Cs.jsx)(iQ, {
        endsAt: fs
      }), Ks = (0, Cs.jsx)(uQ, {
        store: Qs
      }), ls = (0, Cs.jsx)(rQ, {
        store: Qs
      });
      if (!Ts) return (0, Cs.jsxs)(zQ, {
        place: "OverHotbar",
        children: [Ds, Ks, ls]
      });
      const Fs = "sniper" === ws;
      return (0, Cs.jsxs)(Cs.Fragment, {
        children: [(0, Cs.jsxs)(zQ, {
          place: "AboveCrosshair",
          hidden: Fs,
          children: [Ds, ls]
        }), (0, Cs.jsx)(zQ, {
          place: "BelowCrosshair",
          hidden: Fs,
          children: Ks
        })]
      })
    }
    var XQ = fs(340);
    const RQ = 2 * Math.PI * 19;

    function PQ(ss) {
      var Qs, fs;
      let {
        store: ws,
        variation: Ds,
        state: Ks
      } = ss;
      const {
        t: ls
      } = (0, ns.D)(), Fs = Es(ws, "death"), vs = Es(ws, "leaderboard"), Us = Is(), Hs = (0, Ts.useRef)(performance.now()), as = (0, Ts.useRef)(Ks.alive);
      !Ks.alive && as.current && (Hs.current = performance.now()), as.current = Ks.alive;
      const Bs = (0, Ts.useRef)(null);
      Fs && Fs.at >= Hs.current - 3e3 && (Bs.current = {
        diedAt: Hs.current,
        wire: Fs.wire
      });
      const Ms = (null === (Qs = Bs.current) || void 0 === Qs ? void 0 : Qs.diedAt) === Hs.current ? Bs.current.wire : null,
        [, ys, es, Ns, cs, Gs, Zs, Ls, ds] = null !== Ms && void 0 !== Ms ? Ms : [],
        ts = "player" === ys && "" !== es,
        rs = null === (fs = vs.find((ss => ss[0] === es))) || void 0 === fs ? void 0 : fs[2];
      return (0, Cs.jsxs)("div", {
        className: "ShootingDeathCard",
        style: {
          "--killer": ts && rs ? hs(rs, Ds) : void 0
        },
        children: [(0, Cs.jsxs)("div", {
          className: "ShootingDeathKiller",
          children: [ts && (0, Cs.jsx)("div", {
            className: "ShootingDeathHead",
            children: (0, Cs.jsx)(ps, {
              playerId: es
            })
          }), !ts && (0, Cs.jsx)("div", {
            className: "ShootingDeathHead ShootingDeathSkull",
            children: (0, Cs.jsx)(Os.e, {
              name: "skull"
            })
          }), (0, Cs.jsxs)("div", {
            className: "ShootingDeathWho",
            children: [ts && (0, Cs.jsxs)(Cs.Fragment, {
              children: [(0, Cs.jsx)("div", {
                className: "ShootingDeathEyebrow SmallTextBold",
                children: ls(`${ks}killedBy`)
              }), (0, Cs.jsx)("div", {
                className: "ShootingDeathName FullyFancyText",
                children: Us(null !== Ns && void 0 !== Ns ? Ns : "")
              })]
            }), !ts && (0, Cs.jsx)("div", {
              className: "ShootingDeathName FullyFancyText",
              children: ls(oQ(ys))
            }), cs && (0, Cs.jsxs)("div", {
              className: "ShootingDeathWeapon SmallTextBold",
              children: [(0, Cs.jsx)("span", {
                className: "ShootingDeathGun",
                children: (0, Cs.jsx)(cQ.e, {
                  itemName: cs,
                  amount: 0,
                  gunTransform: "none"
                })
              }), (0, Cs.jsx)("span", {
                children: cs
              }), Gs && (0, Cs.jsxs)("span", {
                className: "ShootingDeathHeadshot",
                children: [(0, Cs.jsx)(Os.e, {
                  name: "crosshairs"
                }), " ", ls(`${ks}headshot`)]
              })]
            })]
          }), (0, Cs.jsx)(SQ, {
            secondsLeft: Ks.secondsLeft,
            totalSeconds: Ks.totalSeconds,
            alive: Ks.alive
          })]
        }), Ms && (0, Cs.jsxs)("div", {
          className: "ShootingDeathLife",
          children: [(0, Cs.jsx)(xs, {
            value: String(Zs),
            label: ls(`${ks}killsThisLife`)
          }), (0, Cs.jsx)(xs, {
            icon: "crosshairs",
            value: String(Ls),
            label: ls(`${ks}streakPoints`)
          }), (0, Cs.jsx)(xs, {
            icon: "coins",
            value: `+${ds}`,
            label: ls(`${ks}goldEarned`),
            gold: !0
          })]
        }), (0, Cs.jsxs)("div", {
          className: "ShootingDeathActions",
          children: [(0, Cs.jsx)(As.h, {
            className: "ShootingDeathLoadout",
            onClick: () => {
              Rs.d.set({
                openEverythingMenuName: XQ.p.SHOP
              })
            },
            touchPressOn: "pointerup",
            children: (0, Cs.jsxs)("span", {
              className: "ShootingDeathLoadoutText",
              children: [ls(`${ks}changeLoadout`), (0, Cs.jsx)(TQ.e, {
                noaAction: "OpenShop",
                padHidesKey: !0
              })]
            })
          }), (0, Cs.jsx)("div", {
            className: "ShootingDeathStatus FullyFancyText",
            children: Ks.status
          })]
        })]
      })
    }

    function oQ(ss) {
      switch (ss) {
        case "self":
          return `${ks}diedSelf`;
        case "void":
          return `${ks}diedVoid`;
        default:
          return "respawnPage:youDied"
      }
    }

    function SQ(ss) {
      let {
        secondsLeft: Qs,
        totalSeconds: fs,
        alive: Ts
      } = ss;
      const ws = Ts || Qs <= 0,
        Ds = fs > 0 ? Math.min(1, Qs / fs) : 0;
      return (0, Cs.jsxs)("div", {
        className: "ShootingDeathRing",
        children: [(0, Cs.jsxs)("svg", {
          viewBox: "0 0 44 44",
          children: [(0, Cs.jsx)("circle", {
            className: "ShootingDeathRingTrack",
            cx: "22",
            cy: "22",
            r: 19
          }), (0, Cs.jsx)("circle", {
            className: "ShootingDeathRingFill",
            cx: "22",
            cy: "22",
            r: 19,
            strokeDasharray: RQ,
            strokeDashoffset: RQ * (1 - (ws ? 0 : Ds))
          })]
        }), (0, Cs.jsxs)("b", {
          className: "FullyFancyText",
          children: [ws && (0, Cs.jsx)(Os.e, {
            name: "check"
          }), !ws && Qs]
        })]
      })
    }
    const sf = [1, 0, 2],
      Qf = [`${ks}place1`, `${ks}place2`, `${ks}place3`],
      ff = [`${ks}place1Short`, `${ks}place2Short`, `${ks}place3Short`],
      Tf = {
        streak: `${ks}reasonTimeUp_streak`,
        diamonds: `${ks}reasonTimeUp_diamonds`,
        kills: `${ks}reasonTimeUp_kills`
      },
      wf = {
        streak: null,
        diamonds: `${ks}reasonTarget_diamonds`,
        kills: `${ks}reasonTarget_kills`
      };

    function Df(ss) {
      let {
        store: Qs
      } = ss;
      const fs = Es(Qs, "roundEnd"),
        Ts = Es(Qs, "hud").wire,
        ws = (0, Bs.f)("localPlayerAlive"),
        Ds = (0, es.i)(fs.lobbyAt),
        Ks = (0, Bs.e)("connectedGame", (ss => ss.replay));
      return "roundEnd" !== fs.wire[0] || !Ts || !ws || Ds <= 0 || Ks ? null : (0, Cs.jsx)(Kf, {
        wire: fs.wire,
        hud: Ts,
        lobbyAt: fs.lobbyAt,
        secondsLeft: Ds
      }, fs.lobbyAt)
    }
    const Kf = (0, Ts.memo)((function(ss) {
      let {
        wire: Qs,
        hud: fs,
        lobbyAt: ws,
        secondsLeft: Ds
      } = ss;
      const {
        t: Ks
      } = (0, ns.D)(), [ls] = (0, Ts.useState)((() => Math.max(0, ws - performance.now()))), Fs = Is(), [, vs, Us, Hs, , Bs, Os, As, Ms, ys, , es, Ns, cs, Gs, hs, ds, ts] = Qs, [, , rs, ps, , qs, ms, is] = fs, Vs = "tdm" === rs, Es = ss => ss === ms ? Ks(`${ks}teamYours`, {
        team: Ks(Ls[ss])
      }) : Ks(Ls[ss]);
      return (0, Cs.jsxs)("div", {
        className: as()("ShootingResults", "win" === vs ? "Won" : "Lost"),
        style: {
          "--lobbyMs": `${ts}ms`,
          "--lobbyElapsedMs": `${Math.max(0,ts-ls)}ms`
        },
        children: [(0, Cs.jsx)("div", {
          className: "ShootingResultsTitle FullyFancyText",
          children: lf(Ks, Qs, Vs, is, Fs)
        }), (0, Cs.jsxs)("div", {
          className: "ShootingResultsScore FullyFancyText",
          children: [Vs && (0, Cs.jsxs)(Cs.Fragment, {
            children: [(0, Cs.jsx)("span", {
              className: "ShootingResultsTeam",
              children: Es("Red")
            }), (0, Cs.jsx)("b", {
              style: Zs("Red", "tdm"),
              children: As
            }), (0, Cs.jsx)("span", {
              className: "ShootingResultsDash",
              children: "\u2013"
            }), (0, Cs.jsx)("b", {
              style: Zs("Blue", "tdm"),
              children: Ms
            }), (0, Cs.jsx)("span", {
              className: "ShootingResultsTeam",
              children: Es("Blue")
            })]
          }), !Vs && ("win" === vs || "" !== Bs) && (0, Cs.jsxs)(Cs.Fragment, {
            children: [(0, Cs.jsx)("span", {
              className: "ShootingResultsTeam",
              children: "win" === vs ? Ks(`${ks}youWonWith`) : Ks(`${ks}playerWonWith`, {
                name: Fs(Bs)
              })
            }), (0, Cs.jsx)("b", {
              style: Zs(Hs, "ffa"),
              children: ys
            })]
          })]
        }), (0, Cs.jsx)("div", {
          className: "ShootingResultsWhy SmallTextBold",
          children: Ff(Ks, Os, Vs, us(ps), qs)
        }), es.length > 0 && (0, Cs.jsx)("div", {
          className: "ShootingResultsPodium",
          children: sf.filter((ss => ss < es.length)).map((ss => (0, Cs.jsx)(vf, {
            entry: es[ss],
            place: ss,
            mvp: es[ss][0] === Ns,
            tdm: Vs
          }, ss)))
        }), !is && (0, Cs.jsxs)("div", {
          className: "ShootingResultsYou",
          children: [(0, Cs.jsx)(xs, {
            value: String(cs),
            label: Ks(`${ks}kills`)
          }), (0, Cs.jsx)(xs, {
            value: String(Gs),
            label: Ks(`${ks}deaths`)
          }), (0, Cs.jsx)(xs, {
            icon: "crosshairs",
            value: String(hs),
            label: Ks(`${ks}bestStreak`)
          }), (0, Cs.jsx)(xs, {
            icon: "coins",
            value: `+${ds}`,
            label: Ks(`${ks}goldEarned`),
            gold: !0
          })]
        }), (0, Cs.jsxs)("div", {
          className: "ShootingResultsNext SmallTextBold",
          children: [(0, Cs.jsx)("span", {
            children: Ks(`${ks}backToLobby`, {
              seconds: String(Ds)
            })
          }), (0, Cs.jsx)("span", {
            className: "ShootingResultsBar",
            children: (0, Cs.jsx)("i", {})
          })]
        })]
      })
    }));

    function lf(ss, Qs, fs, Ts, ws) {
      const [, Ds, Ks, ls, , Fs] = Qs;
      return Ts && fs ? ss(`${ks}teamWins`, {
        team: ts(ls) ? ss(Ls[ls]) : ls
      }) : Ts ? "" === Fs ? ss(`${ks}matchOver`) : ss(`${ks}playerWins`, {
        name: ws(Fs)
      }) : "win" === Ds ? ss(`${ks}victory`) : fs || 0 === Ks ? ss(`${ks}defeat`) : Ks <= Qf.length ? ss(Qf[Ks - 1]) : ss(`${ks}placeNth`, {
        place: String(Ks)
      })
    }

    function Ff(ss, Qs, fs, Ts, ws) {
      switch (Qs) {
        case "timeUp":
          return ss(Tf[Ts]);
        case "target": {
          const Qs = wf[Ts];
          return Qs && ws > 0 ? ss(Qs, {
            target: String(ws)
          }) : ss(`${ks}reasonTarget`)
        }
        case "lastTeam":
          return ss(fs ? `${ks}reasonLastTeam` : `${ks}reasonLastPlayer`)
      }
    }

    function vf(ss) {
      let {
        entry: Qs,
        place: fs,
        mvp: Ts,
        tdm: ws
      } = ss;
      const {
        t: Ds
      } = (0, ns.D)(), Ks = Is(), [ls, Fs, vs, Us, Hs] = Qs, As = (0, Bs.f)("players").localId;
      return (0, Cs.jsxs)("div", {
        className: as()("ShootingPodiumCard", `Place${fs+1}`, {
          Mvp: Ts,
          Mine: ls === As,
          Team: ws
        }),
        style: ws ? Zs(vs, "tdm") : void 0,
        children: [Ts && (0, Cs.jsx)("span", {
          className: "ShootingPodiumCrown",
          children: (0, Cs.jsx)(Os.e, {
            name: "crown"
          })
        }), (0, Cs.jsx)("div", {
          className: "ShootingPodiumHead",
          children: (0, Cs.jsx)(ps, {
            playerId: ls
          })
        }), (0, Cs.jsxs)("div", {
          className: "ShootingPodiumPlace SmallTextBold",
          children: [Ds(ff[fs]), Ts && ` \xb7 ${Ds(`${ks}mvp`)}`]
        }), (0, Cs.jsx)("div", {
          className: "ShootingPodiumName SmallTextBold",
          children: Ks(Fs)
        }), (0, Cs.jsx)("div", {
          className: "ShootingPodiumStats SmallTextBold",
          children: Ds(`${ks}podiumStats`, {
            kills: String(Us),
            score: String(Hs)
          })
        })]
      })
    }

    function Uf(ss) {
      var Qs, fs;
      let {
        store: ws,
        variation: Ds
      } = ss;
      const Ks = "lobby" !== (null !== (Qs = null === (fs = Es(ws, "hud").wire) || void 0 === fs ? void 0 : fs[1]) && void 0 !== Qs ? Qs : "lobby");
      return (0, Ts.useEffect)((() => {
        if (!Ks) return;
        const ss = (0, Fs.A)(Fs.y);
        return () => {
          ss(), (0, Fs.k)()
        }
      }), [Ks]), (0, Ts.useEffect)((() => (0, Fs.H)((ss => (0, Cs.jsx)(PQ, {
        store: ws,
        variation: Ds,
        state: ss
      })))), [ws, Ds]), (0, Cs.jsx)(Df, {
        store: ws
      })
    }

    function Hf(ss) {
      return (0, Cs.jsxs)(Cs.Fragment, {
        children: [(0, Cs.jsx)(bQ, {
          ...ss
        }), (0, Cs.jsx)(Uf, {
          ...ss
        }), (0, Cs.jsx)(AQ, {
          ...ss
        })]
      })
    }
    const af = "CubeWarfareUi",
      Bf = "CubeWarfareFfa",
      Of = function(ss, Qs, fs, Ds) {
        let {
          localPlayerId: Ks
        } = Ds;
        const Hs = new Vs,
          as = "tdm" === fs ? "tdm" : "ffa";
        let Bs = null,
          Os = null,
          As = null;
        return {
          onCreate: ss => {
            document.body.classList.add(af), document.body.classList.toggle(Bf, "ffa" === as), Os = new Us.c(ss, Ks), As = new UQ((ss => {
              ls.k.oU(vQ, ss, !0)
            }), (Qs => {
              ss.sendCommand(Qs)
            })), Bs = (0, Fs.L)((0, Ts.createElement)(Ts.Fragment, null, (0, Ts.createElement)(vs.d, {
              controller: Os
            }), (0, Ts.createElement)(Hf, {
              store: Hs,
              votes: As,
              variation: as
            })), {
              content: (0, Ts.createElement)(gs, {
                store: Hs,
                variation: as
              })
            })
          },
          onClose: () => {
            var ss, Qs, fs;
            document.body.classList.remove(af, Bf), null === (ss = Bs) || void 0 === ss || ss(), Bs = null, null === (Qs = Os) || void 0 === Qs || Qs.dispose(), Os = null, null === (fs = As) || void 0 === fs || fs.dispose(), As = null
          },
          onAfterRender: (ss, Qs) => {
            var fs;
            null === (fs = Os) || void 0 === fs || fs.frame(Qs.cameraHeading)
          },
          onReceivedMessageFromServer: (ss, Qs) => {
            var fs;
            (Hs.GH(ss, Qs), ss === ws) && (null === (fs = As) || void 0 === fs || fs.onLobby(Hs.get("lobby").wire))
          }
        }
      }
  },
  41496: (ss, Qs, fs) => {
    fs.d(Qs, {
      d: () => Ds
    });
    var Ts = fs(53),
      ws = fs(1357);
    const Ds = (0, Ts.memo)((function(ss) {
      let {
        controller: Qs
      } = ss;
      return (0, ws.jsxs)("div", {
        className: "DamageFeedback",
        ref: Qs.bindElement,
        children: [(0, ws.jsx)("div", {
          className: "DamageFeedbackLow",
          children: (0, ws.jsx)("div", {
            className: "DamageFeedbackShade"
          })
        }), (0, ws.jsx)("div", {
          className: "DamageFeedbackArcs"
        })]
      })
    }))
  },
  41493: (ss, Qs, fs) => {
    fs.d(Qs, {
      c: () => ls
    });
    var Ts = fs(28);
    const ws = "DamageFeedbackArcsShown",
      Ds = .45,
      Ks = .2;
    class ls {
      constructor(ss, Qs) {
        let {
          arcs: fs = !0,
          edgeGlow: ws = !0,
          lowHealthShade: Ds = !0,
          enabled: Ks = !0
        } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        this.api = ss, this.localPlayerId = Qs, this.root = null, this.lowLayer = null, this.arcLayer = null, this.arcs = [], this.flashes = [], this.lastHealthPool = null, this.lastDrop = {
          frac: 0,
          at: -1 / 0
        }, this.maxHealth = null, this.Aw = 1, this.dead = !1, this.enabled = void 0, this.parts = void 0, this.cameraHeading = 0, this.token = void 0, this.readHealth = NaN, this.readShield = NaN, this.readMaxHealth = NaN, this.bindElement = ss => {
          var Qs, fs;
          this.clearHits(), this.root = ss, this.lowLayer = null !== (Qs = null === ss || void 0 === ss ? void 0 : ss.querySelector(".DamageFeedbackLow")) && void 0 !== Qs ? Qs : null, this.arcLayer = null !== (fs = null === ss || void 0 === ss ? void 0 : ss.querySelector(".DamageFeedbackArcs")) && void 0 !== fs ? fs : null, this.showRoot(), this.drawLow()
        }, this.parts = {
          arcs: fs,
          edgeGlow: ws,
          lowHealthShade: Ds
        }, this.enabled = Ks, this.token = Ts.k.subscribe("damagedByOtherPlayer", (ss => {
          let {
            direction: Qs,
            Bw: fs
          } = ss;
          this.onHurt(Qs, fs)
        })), this.syncHealth(), this.showCustomDamage()
      }
      JG(ss) {
        ss !== this.enabled && (this.enabled = ss, this.showCustomDamage(), ss || this.clearHits(), this.showRoot())
      }
      frame(ss) {
        this.syncHealth(), this.cameraHeading = ss;
        for (const Qs of this.arcs) this.drawArcAngle(Qs)
      }
      dispose() {
        Ts.k.unsubscribe(this.token), this.clearHits(), document.body.classList.remove(ws)
      }
      showCustomDamage() {
        document.body.classList.toggle(ws, this.enabled && this.parts.arcs)
      }
      showRoot() {
        this.root && (this.root.style.display = this.enabled ? "" : "none")
      }
      syncHealth() {
        const ss = this.api.getClientOption(this.localPlayerId, "_health"),
          Qs = this.api.getClientOption(this.localPlayerId, "_shield"),
          fs = this.api.getClientOption(this.localPlayerId, "_totalMaxHealth");
        if (Object.is(ss, this.readHealth) && Object.is(Qs, this.readShield) && Object.is(fs, this.readMaxHealth)) return;
        if (this.readHealth = ss, this.readShield = Qs, this.readMaxHealth = fs, null === ss || void 0 === ss || !fs) return this.lastHealthPool = null, this.maxHealth = null, this.Aw = 1, this.dead = !1, void this.drawLow();
        const Ts = ss + (null !== Qs && void 0 !== Qs ? Qs : 0);
        if (null !== this.lastHealthPool && Ts < this.lastHealthPool) {
          const ss = performance.now(),
            Qs = (this.lastHealthPool - Ts) / fs;
          this.lastDrop = ss - this.lastDrop.at < 300 ? {
            frac: this.lastDrop.frac + Qs,
            at: this.lastDrop.at
          } : {
            frac: Qs,
            at: ss
          }
        }
        this.dead = ss <= 0, this.dead && this.clearHits(), this.lastHealthPool = Ts, this.maxHealth = fs, this.Aw = ss > 0 ? ss / fs : 1, this.drawLow()
      }
      onHurt(ss, Qs) {
        if (this.syncHealth(), this.dead || !this.enabled) return;
        const fs = Math.min(1, this.takeDamageFrac(Qs) / .3);
        null !== ss && this.parts.arcs && this.showArc(ss, fs), this.parts.edgeGlow && this.flashEdge(null === ss ? null : ss - this.cameraHeading, .4 + .6 * fs)
      }
      takeDamageFrac(ss) {
        if (void 0 !== ss && this.maxHealth) return ss / this.maxHealth;
        if (performance.now() - this.lastDrop.at >= 300) return .12;
        const {
          frac: Qs
        } = this.lastDrop;
        return this.lastDrop = {
          frac: 0,
          at: -1 / 0
        }, Qs
      }
      drawLow() {
        if (!this.lowLayer || !this.parts.lowHealthShade) return;
        const ss = vs((Ds - this.Aw) / .25),
          Qs = vs((Ks - this.Aw) / .15000000000000002),
          fs = this.Aw < Ds;
        this.lowLayer.classList.toggle("Active", fs), this.lowLayer.classList.toggle("Critical", this.Aw < Ks), this.lowLayer.style.opacity = String(fs ? .55 + .3 * ss + .15 * Qs : 0)
      }
      showArc(ss, Qs) {
        var fs, Ts;
        if (!this.arcLayer) return;
        let ws = this.arcs.find((Qs => Fs(Qs.direction, ss) < .6));
        if (!ws) {
          const Qs = document.createElement("div");
          Qs.className = "DamageFeedbackArc", Qs.appendChild(document.createElement("div")).className = "DamageFeedbackArcBand", this.arcLayer.appendChild(Qs), ws = {
            element: Qs,
            direction: ss,
            drawnAngle: null,
            fade: null,
            pop: null
          }, this.arcs.push(ws)
        }
        ws.direction = ss, this.drawArcAngle(ws);
        const Ds = ws.fade ? Number(getComputedStyle(ws.element).opacity) : 0;
        null === (fs = ws.fade) || void 0 === fs || fs.cancel(), null === (Ts = ws.pop) || void 0 === Ts || Ts.cancel(), ws.element.style.opacity = "1";
        const Ks = ws.element.animate([{
          opacity: Ds
        }, {
          opacity: 1
        }], 144);
        ws.fade = Ks, ws.pop = ws.element.animate([{
          scale: 1.1 + (1.16 - 1.1) * Qs
        }, {
          scale: 1
        }], {
          duration: 160,
          easing: "cubic-bezier(0.2, 0.7, 0.3, 1)"
        });
        const ls = ws;
        Ks.onfinish = () => {
          if (ls.fade !== Ks) return;
          const ss = ls.element.animate([{
            opacity: 1
          }, {
            opacity: 0
          }], {
            delay: 936,
            duration: 864,
            easing: "cubic-bezier(0.4, 0, 0.7, 1)",
            fill: "forwards"
          });
          ss.startTime = Ks.startTime, ls.fade = ss, ss.onfinish = () => {
            ls.fade === ss && (ls.element.remove(), Us(this.arcs, ls))
          }
        }
      }
      drawArcAngle(ss) {
        const Qs = ss.direction - this.cameraHeading;
        (null === ss.drawnAngle || Math.abs(Qs - ss.drawnAngle) > .005) && (ss.drawnAngle = Qs, ss.element.style.rotate = `${Qs}rad`)
      }
      flashEdge(ss, Qs) {
        var fs, Ts, ws;
        if (!this.root) return;
        let Ds = this.flashes.find((Qs => null === Qs.angle || null === ss ? Qs.angle === ss : Fs(Qs.angle, ss) < .5));
        if (!Ds) {
          const Qs = document.createElement("div");
          Qs.className = "DamageFeedbackFlash";
          const fs = Qs.appendChild(document.createElement("div"));
          fs.className = "DamageFeedbackFlashGlow", this.root.insertBefore(Qs, this.arcLayer), Ds = {
            element: Qs,
            glow: fs,
            angle: ss,
            level: 0,
            animation: null
          }, this.flashes.push(Ds)
        }
        const Ks = null === (fs = Ds.animation) || void 0 === fs || null === (Ts = fs.effect) || void 0 === Ts ? void 0 : Ts.getComputedTiming().progress,
          ls = null === Ks || void 0 === Ks ? 0 : Ds.level * (1 - Ks);
        Ds.level = Math.min(1, Math.max(Qs, ls + .6 * Qs)), Ds.angle = ss;
        const {
          x: vs,
          y: Hs,
          rx: as,
          ry: Bs
        } = function(ss, Qs) {
          const fs = window.innerWidth,
            Ts = window.innerHeight;
          if (null === ss) return {
            x: fs / 2,
            y: Ts / 2,
            rx: 0,
            ry: 0
          };
          const ws = Math.sin(ss),
            Ds = -Math.cos(ss),
            Ks = fs / 2 / Math.max(1e-6, Math.abs(ws)),
            ls = Ts / 2 / Math.max(1e-6, Math.abs(Ds)),
            Fs = Math.min(Ks, ls),
            vs = Math.round(fs / 2 + ws * Fs),
            Us = Math.round(Ts / 2 + Ds * Fs),
            Hs = Ts / 100 * (.85 + .25 * Qs),
            as = Ks <= ls,
            Bs = Math.round((as ? 30 : 74) * Hs),
            Os = Math.round((as ? 58 : 26) * Hs);
          return {
            x: vs,
            y: Us,
            rx: Bs,
            ry: Os
          }
        }(ss, Ds.level), {
          style: Os
        } = Ds.glow;
        Ds.glow.classList.toggle("Everywhere", null === ss), Os.setProperty("--glowX", `${vs}px`), Os.setProperty("--glowY", `${Hs}px`), Os.setProperty("--glowRx", `${as}px`), Os.setProperty("--glowRy", `${Bs}px`), Ds.element.style.transformOrigin = `${vs}px ${Hs}px`, null === (ws = Ds.animation) || void 0 === ws || ws.cancel();
        const As = Ds.element.animate([{
          opacity: 0,
          scale: .82,
          easing: "cubic-bezier(0.2, 0.8, 0.3, 1)"
        }, {
          opacity: Ds.level,
          scale: 1,
          offset: .12,
          easing: "linear"
        }, {
          opacity: .8 * Ds.level,
          offset: .38,
          easing: "cubic-bezier(0.4, 0, 0.7, 1)"
        }, {
          opacity: 0,
          scale: .92
        }], {
          duration: 520 + 180 * Ds.level
        });
        Ds.animation = As;
        const Ms = Ds;
        As.onfinish = () => {
          Ms.animation === As && (Ms.element.remove(), Us(this.flashes, Ms))
        }
      }
      clearHits() {
        for (const Ts of this.arcs) {
          var ss, Qs;
          null === (ss = Ts.fade) || void 0 === ss || ss.cancel(), Ts.fade = null, null === (Qs = Ts.pop) || void 0 === Qs || Qs.cancel(), Ts.element.remove()
        }
        this.arcs.length = 0;
        for (const Ts of this.flashes) {
          var fs;
          null === (fs = Ts.animation) || void 0 === fs || fs.cancel(), Ts.element.remove()
        }
        this.flashes.length = 0
      }
    }

    function Fs(ss, Qs) {
      return Math.abs(Math.atan2(Math.sin(ss - Qs), Math.cos(ss - Qs)))
    }

    function vs(ss) {
      return Math.max(0, Math.min(1, ss))
    }

    function Us(ss, Qs) {
      const fs = ss.indexOf(Qs); - 1 !== fs && ss.splice(fs, 1)
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);