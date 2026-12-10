export const id = 11;
export const ids = [11];
export const modules = {
  40554: (ff, tf, If) => {
    If.d(tf, {
      b: () => nf
    });
    var bf = If(11218),
      ef = If(2455),
      Lf = If(1761);

    function nf(ff) {
      (0, ef.c)("shotDamageToShow", ff);
      const tf = (0, bf.h)(ff);
      (0, Lf.e)("yourAttackHit", tf), (0, Lf.e)("localGunHitmarker", ff), (0, Lf.e)("damagedByOtherPlayer", tf)
    }
  },
  40497: (ff, tf, If) => {
    If.d(tf, {
      e: () => af
    });
    var bf = If(111),
      ef = If(22),
      Lf = If(2455),
      nf = If(1622),
      Ef = If(1845);

    function af() {
      const ff = (0, Ef.useNavigatePreserveSearch)(),
        {
          gameNameWithVariation: tf,
          review: If
        } = (0, Lf.i)("connectedGame");
      return () => {
        If ? (0, Ef.navigateToHomePage)() : (0, nf.bb)((() => {
          (0, ef.j)("inGameReplay"), ff((0, bf.b)(tf))
        }), "video_start")
      }
    }
  },
  42494: (ff, tf, If) => {
    function bf(ff) {
      return "CubeBlock" === ff || "SlabBlock" === ff || "StairsBlock" === ff
    }

    function ef(ff) {
      return bf(ff) || "TwoDBlock" === ff
    }
    If.d(tf, {
      c: () => bf,
      e: () => ef
    })
  },
  11354: (ff, tf, If) => {
    If.d(tf, {
      e: () => af
    });
    var bf = If(22),
      ef = If(2744),
      Lf = If(1641),
      nf = If(1708),
      Ef = If(5989);
    const af = async () => {
      if ((0, nf.i)()) {
        if (!0 !== await Lf.NotificationProvider.showPromptPopup({
            title: "controller:menusLeaveGameTitle",
            confirmText: "controller:menusLeaveGameLeave",
            cancelText: "controller:menusLeaveGameStay",
            destructive: !0
          }).getResult() || "inGame" !== bf.c.get("gameState")) return
      }
      const ff = await (0, Ef.d)();
      "stay" !== ff && "inGame" === bf.c.get("gameState") && ("save" === ff && (0, Ef.j)(), (0, ef.h)())
    }
  },
  64147: (ff, tf, If) => {
    If.r(tf), If.d(tf, {
      default: () => Ht
    });
    var bf = If(77);
    const ef = "bedwarsLobby";
    var Lf = If(3982),
      nf = If(64155),
      Ef = If(64164),
      af = If(1293),
      df = If.n(af),
      sf = If(440),
      Df = If(429),
      zf = If(716),
      uf = If(22),
      Xf = If(11354),
      of = If(2455),
      Cf = If(1686),
      wf = If(2373),
      Uf = If(1768),
      Jf = If(1379),
      rf = If(64178),
      Tf = If(64183),
      Of = If(2535),
      kf = If(40519),
      Kf = If(64185),
      lf = If(37446),
      Bf = If(1474);
    const Qf = "bedwarsOverlays:",
      Yf = {
        void: `${Qf}diedVoid`,
        fall: `${Qf}diedFall`,
        mob: `${Qf}diedMob`,
        other: "respawnPage:youDied"
      };

    function Af(ff, tf) {
      return ff(Yf["player" === tf ? "other" : tf])
    }

    function Sf(ff, tf) {
      const [, If, bf, ef, Lf] = tf;
      return "spectated" === If ? "" === ef ? ff(`${Qf}matchOver`) : ff(`${Qf}teamWins`, {
        team: (0, lf.m)(ff, ef)
      }) : "win" === If ? ff(`${Qf}victory`) : 0 === bf || Lf.length <= 2 ? ff(`${Qf}defeat`) : ff(`${Qf}placeTitle`, {
        place: String(bf)
      })
    }

    function Vf(ff) {
      var tf;
      const If = null === (tf = (0, Kf.f)(ff, "hud").wire) || void 0 === tf ? void 0 : tf[0],
        {
          wire: bf,
          lobbyAt: ef
        } = (0, Kf.f)(ff, "roundEnd"),
        Lf = (0, kf.f)(ef) > 0;
      return "ended" === If && "roundEnd" === bf[0] && "spectated" !== bf[1] && Lf ? bf : null
    }

    function jf(ff) {
      let {
        result: tf
      } = ff;
      const {
        t: If
      } = (0, Jf.B)(), bf = tf[3];
      return (0, Bf.jsxs)("div", {
        className: df()("BedwarsResultHeading", {
          Won: "win" === tf[1]
        }),
        children: [(0, Bf.jsx)("div", {
          className: "BedwarsResultHeadingTitle FullyFancyText",
          children: Sf(If, tf)
        }), "" !== bf && (0, Bf.jsx)("div", {
          className: "BedwarsResultHeadingWinner SmallTextBold",
          style: (0, lf.n)(bf),
          children: If(`${Qf}teamWins`, {
            team: (0, lf.m)(If, bf)
          })
        })]
      })
    }

    function Rf(ff) {
      let {
        team: tf,
        gone: If = !1
      } = ff;
      return (0, Bf.jsx)("span", {
        className: df()("BedwarsBedIcon", {
          Gone: If
        }),
        children: (0, Bf.jsx)(Of.c, {
          itemName: (0, lf.f)(tf),
          amount: 0
        })
      })
    }

    function Pf(ff) {
      var tf;
      let {
        store: If,
        variation: bf
      } = ff;
      const {
        t: ef
      } = (0, Jf.B)(), nf = (0, Kf.f)(If, "leaderboard"), Ef = (0, Kf.f)(If, "spectators"), af = (0, Tf.t)(), [, Df = "", zf = "", of = "", , wf = []] = null !== (tf = (0, Kf.f)(If, "hud").wire) && void 0 !== tf ? tf : [], Of = wf.filter((ff => ff[3] > 0)), kf = (0, lf.y)(Of, of);
      return (0, Bf.jsx)(rf.i, {
        titleId: "bedwarsBoardTitle",
        title: ef(`${Qf}mode_${null!==bf&&void 0!==bf?bf:"4v4v4v4"}`),
        className: df()("BedwarsBoard", {
          BedwarsBoardCols3: mf(wf.length)
        }),
        leading: (0, Bf.jsxs)(Uf.V, {
          className: "BedwarsBoardLeave",
          onClick: () => {
            (0, Xf.e)()
          },
          children: [(0, Bf.jsx)(Cf.b, {
            name: "arrow-left"
          }), " ", ef(`${Qf}leave`)]
        }),
        meta: (0, Bf.jsxs)(Bf.Fragment, {
          children: [Df && (0, Bf.jsx)("span", {
            children: Df
          }), zf && (0, Bf.jsx)("span", {
            className: "BedwarsBoardMutation",
            children: zf
          })]
        }),
        footer: (0, Bf.jsxs)(Bf.Fragment, {
          children: [(0, Bf.jsx)("span", {
            className: "BedwarsBoardWatching",
            children: Ef.length > 0 && (0, Bf.jsxs)(Bf.Fragment, {
              children: [(0, Bf.jsx)(Cf.b, {
                name: "eye"
              }), " ", ef(`${Qf}watching`, {
                count: Ef.length
              }), " ", (0, Bf.jsx)("span", {
                className: "BedwarsBoardWatchingNames",
                children: Ef.map(af).join(", ")
              })]
            })
          }), (0, Bf.jsx)(Uf.i, {
            onClick: () => {
              (0, Lf.o)(), uf.c.set({
                openEverythingMenuName: sf.r.LOBBY_LEADERBOARD
              })
            },
            children: ef(`${Qf}lobbyAndPlayers`)
          })]
        }),
        children: kf.map((ff => (0, Bf.jsx)(yf, {
          team: ff,
          mine: ff[0] === of,
          rows: nf.filter((tf => tf[2] === ff[0]))
        }, ff[0])))
      })
    }

    function yf(ff) {
      let {
        team: [tf, If, bf, , ef],
        mine: Lf,
        rows: nf
      } = ff;
      const {
        t: Ef
      } = (0, Jf.B)(), af = (0, Tf.t)(), sf = (0, Tf.m)(), Df = (0, of.i)("lobbyLeaderboardRows"), zf = (0, of.i)("players"), uf = [{
        key: "name",
        header: (0, Bf.jsxs)("span", {
          className: "MatchBoardTeam",
          children: [(0, Bf.jsxs)("span", {
            className: "BedwarsBoardTeamName",
            children: [(0, Bf.jsx)(Rf, {
              team: tf,
              gone: "gone" === If
            }), (0, lf.m)(Ef, tf), Lf && (0, Bf.jsxs)("span", {
              className: "MatchBoardYou",
              children: [" \xb7 ", Ef(`${Qf}you`)]
            })]
          }), (0, Bf.jsxs)("span", {
            className: "BedwarsBoardBed",
            children: ["gone" !== If && (0, Bf.jsxs)(Bf.Fragment, {
              children: [(0, Bf.jsx)(Cf.b, {
                name: "check"
              }), " ", Ef(`${Qf}bed`)]
            }), "gone" === If && !ef && Ef(`${Qf}alive`, {
              players: String(bf)
            }), "gone" === If && ef && Ef(`${Qf}out`)]
          })]
        })
      }, {
        key: "kills",
        header: (0, Bf.jsx)("abbr", {
          title: Ef(`${Qf}kills`),
          children: Ef(`${Qf}killsShort`)
        })
      }, {
        key: "finalKills",
        header: (0, Bf.jsx)("abbr", {
          title: Ef(`${Qf}finalKills`),
          children: Ef(`${Qf}finalKillsShort`)
        })
      }, {
        key: "beds",
        header: (0, Bf.jsx)("abbr", {
          title: Ef(`${Qf}bedsBroken`),
          children: Ef(`${Qf}bedsShort`)
        })
      }];
      return (0, Bf.jsx)(rf.g, {
        className: df()("BedwarsBoardCard", {
          Mine: Lf
        }),
        columns: uf,
        teamStyle: (0, lf.n)(tf),
        rows: nf,
        getRowKey: ff => ff[0],
        renderRow: ff => {
          let [tf, If, , bf, ef, Lf, nf] = ff;
          return (0, Bf.jsx)(rf.d, {
            playerId: tf,
            name: hf(zf.byId[tf], af(If)),
            mine: tf === sf,
            dead: "alive" !== nf,
            note: vf(Df[tf]),
            values: [bf, ef, Lf]
          })
        }
      })
    }

    function mf(ff) {
      return 3 === ff || 5 === ff || 6 === ff
    }

    function hf(ff, tf) {
      var If;
      if ((null === ff || void 0 === ff ? void 0 : ff.name) !== tf) return tf;
      const bf = null === (If = ff.cosmetics) || void 0 === If ? void 0 : If.nameColour;
      return (0, Bf.jsx)(wf.d, {
        text: (0, Df.m)(ff.ranks, tf, bf === zf.d ? void 0 : bf)
      })
    }

    function vf(ff) {
      var tf, If;
      const bf = null === ff || void 0 === ff || null === (tf = ff.values) || void 0 === tf ? void 0 : tf.rank,
        ef = null === ff || void 0 === ff || null === (If = ff.values) || void 0 === If ? void 0 : If.mmrDisplay;
      return void 0 === bf || void 0 === ef ? null : (0, Bf.jsxs)(Bf.Fragment, {
        children: [(0, Bf.jsx)(wf.d, {
          text: bf
        }), " \xb7 ", (0, Bf.jsx)(wf.d, {
          text: ef
        })]
      })
    }
    var Nf = If(64191);
    const Gf = ["bedDestroyed", "teamEliminated", "upgrade", "alarm", "death"];

    function Zf(ff) {
      return `bedwars:${ff}`
    }
    class xf extends Kf.b {
      constructor() {
        super(Zf, {
          hud: {
            wire: null,
            scheduleAt: [],
            shrinkAt: 0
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
          spectators: [],
          finalKills: [],
          bedDestroyed: null,
          teamEliminated: null,
          eliminations: [],
          upgrade: null,
          alarm: null,
          death: null
        })
      }
      Fs(ff, tf) {
        switch (ff) {
          case "bedwarsHud":
            return this.receiveHud(tf), !0;
          case ef: {
            const ff = tf;
            return this.set("lobby", {
              wire: ff,
              startsAt: "lobby" === ff[0] ? (0, Nf.c)(ff[2], this.get("lobby").startsAt) : 0
            }), !0
          }
          case "bedwarsRoundEnd": {
            const ff = tf;
            return this.set("roundEnd", {
              wire: ff,
              lobbyAt: "roundEnd" === ff[0] ? performance.now() + ff[9] : 0
            }), !0
          }
          case "bedwarsLeaderboard": {
            const [ff, If] = tf;
            return this.set("leaderboard", ff), this.set("spectators", If), !0
          }
          case "bedwarsEvent":
            return this.receiveEvent(tf), !0;
          default:
            return !1
        }
      }
      receiveHud(ff) {
        var tf;
        const If = this.get("hud"),
          bf = (null === (tf = If.wire) || void 0 === tf ? void 0 : tf[0]) === ff[0];
        if (If.wire && !bf && "lobby" === ff[0]) {
          for (const ff of Gf) this.set(ff, null);
          this.set("eliminations", [])
        }
        const ef = new Map(bf && If.wire ? If.wire[6].map(((ff, tf) => {
            let [bf] = ff;
            return [bf, If.scheduleAt[tf]]
          })) : []),
          [Lf, nf] = ff[7];
        this.set("hud", {
          wire: ff,
          scheduleAt: ff[6].map((ff => {
            var tf;
            let [If, bf] = ff;
            return (0, Nf.c)(bf, null !== (tf = ef.get(If)) && void 0 !== tf ? tf : 0)
          })),
          shrinkAt: "scheduled" === Lf ? (0, Nf.c)(nf, If.shrinkAt) : 0
        })
      }
      receiveEvent(ff) {
        switch (ff[0]) {
          case "finalKill":
            this.set("finalKills", [...this.get("finalKills").slice(-11), this.entry(ff)]);
            break;
          case "bedDestroyed":
            this.set("bedDestroyed", this.entry(ff));
            break;
          case "teamEliminated": {
            const tf = this.entry(ff);
            this.set("teamEliminated", tf), this.set("eliminations", [...this.get("eliminations"), tf]);
            break
          }
          case "upgrade":
            this.set("upgrade", this.entry(ff));
            break;
          case "alarm":
            this.set("alarm", this.entry(ff));
            break;
          case "death":
            this.set("death", this.entry(ff))
        }
      }
    }
    var Mf = If(64197),
      Wf = If(64206),
      qf = If(64208);

    function gf(ff) {
      let {
        store: tf,
        votes: If
      } = ff;
      const bf = (0, Kf.f)(tf, "lobby");
      if ("lobby" !== bf.wire[0]) return null;
      const ef = bf.wire;
      return (0, Bf.jsx)(Mf.b, {
        status: (0, Bf.jsx)(pf, {
          wire: ef,
          startsAt: bf.startsAt
        }),
        cards: ef[7].length > 0 && (0, Bf.jsx)(qf.c, {
          maps: ef[7],
          myVoteWeight: ef[8],
          mapAdd: ef[9],
          votes: If,
          imageDir: "bedwars",
          className: "BedwarsVoteStrip",
          mutationLabel: ff => "" === ff ? null : ff
        })
      })
    }
    const pf = (0, bf.memo)((function(ff) {
      let {
        wire: tf,
        startsAt: If
      } = ff;
      const [, bf, , ef, Lf, nf, Ef] = tf, {
        t: af
      } = (0, Jf.B)();
      return (0, Bf.jsxs)(Wf.l, {
        waiting: "waiting" === bf,
        startsAt: If,
        children: [nf.length > 0 && (0, Bf.jsxs)("span", {
          className: "BedwarsLobbyTeams",
          children: [(0, Bf.jsx)("span", {
            className: "BedwarsLobbyPads",
            children: nf.map((ff => {
              let [tf, If, bf] = ff;
              return (0, Bf.jsx)(Wf.e, {
                className: "BedwarsLobbyPad",
                label: Ef === tf ? (0, lf.m)(af, tf) : void 0,
                title: (0, lf.m)(af, tf),
                count: If,
                cap: bf,
                mine: Ef === tf,
                style: (0, lf.n)(tf)
              }, tf)
            }))
          }), (0, Bf.jsx)(Wf.p, {
            onPad: "" !== Ef
          })]
        }), 0 === nf.length && (0, Bf.jsx)(Wf.i, {
          count: ef,
          max: Lf
        })]
      })
    }));
    var Ff = If(1761),
      Hf = If(40323),
      ft = If(37571),
      tt = If(1297),
      It = If(1153),
      bt = If(64214),
      et = If(64222);
    const Lt = {
      offsetVar: "--clientGameToastsOffset",
      gapRem: .6,
      find: ff => {
        const tf = document.querySelector(ft.l);
        return tf && (0, ft.v)(tf, ff) ? tf : null
      },
      watch: ft.l
    };
    var nt = If(64228);

    function Et(ff) {
      let {
        moments: tf
      } = ff;
      const {
        t: If
      } = (0, Jf.B)(), {
        isTouchScreen: bf
      } = (0, uf.m)(["isTouchScreen"]), {
        bedLost: ef,
        stamp: Lf
      } = tf;
      return (0, Bf.jsxs)(Bf.Fragment, {
        children: [null !== ef && (0, Bf.jsx)("div", {
          className: "BedwarsBedLostEdge"
        }, ef), null !== Lf && (0, Bf.jsx)(nt.c, {
          place: bf ? "BelowCrosshair" : "OverHotbar",
          children: (0, Bf.jsxs)("div", {
            className: "BedwarsFinalKillStamp",
            children: [(0, Bf.jsxs)("b", {
              className: "SmallTextBold",
              children: [(0, Bf.jsx)(Cf.b, {
                name: "skull"
              }), If(`${lf.e}finalKill`)]
            }), (0, Bf.jsx)("span", {
              className: "SmallTextBold",
              children: Lf.victimName
            })]
          }, Lf.id)
        })]
      })
    }

    function dt(ff) {
      let {
        myTeam: tf
      } = ff;
      const {
        t: If
      } = (0, Jf.B)();
      return (0, Bf.jsxs)("div", {
        className: "BedwarsBedLostBanner",
        children: [(0, Bf.jsxs)("div", {
          className: "BedwarsBedLostTitle FullyFancyText",
          children: [(0, Bf.jsx)("span", {
            className: "BedwarsBedLostItem",
            children: (0, Bf.jsx)(Of.c, {
              itemName: (0, lf.f)(tf),
              amount: 0
            })
          }), If(`${lf.e}yourBedDestroyed`)]
        }), (0, Bf.jsx)("div", {
          className: "BedwarsBedLostSub SmallTextBold",
          children: If(`${lf.e}noMoreRespawns`)
        })]
      })
    }

    function ct(ff) {
      let {
        hud: tf,
        wire: If,
        moments: ef,
        onToastsUnder: Lf
      } = ff;
      const [nf, Ef] = (0, bf.useState)(null), [af, df] = (0, bf.useState)(null), {
        top: sf
      } = (0, ft.G)(af, nf), {
        isTouchScreen: Df
      } = (0, uf.m)(["isTouchScreen"]), zf = (0, It.k)(tt.l) && Df;
      (0, bt.d)(af, sf),
      function(ff, tf, If) {
        (0, et.d)(ff, tf, Lt, If && (ff => {
          If(null !== ff && (0, ft.z)(ff.part, ff.rect))
        }))
      }(af, sf, Lf);
      const [, , , Xf, , of, Cf, wf] = If, Uf = null !== ef.toast && (0, Bf.jsx)(Xt, {
        toast: ef.toast
      }, `toast-${ef.toast.id}`), Jf = "scheduled" === wf[0] && (0 === Cf.length || tf.shrinkAt < tf.scheduleAt[0]);
      return (0, Bf.jsxs)("div", {
        ref: Ef,
        className: "BedwarsTopHud",
        style: null === sf ? void 0 : {
          top: sf
        },
        children: [(0, Bf.jsxs)("div", {
          ref: df,
          className: "BedwarsTopStatus",
          children: [(0, Bf.jsx)("div", {
            className: "BedwarsTeamStrip",
            children: (0, lf.y)(of, Xf).map((ff => (0, Bf.jsx)(st, {
              team: ff,
              mine: ff[0] === Xf,
              flashing: ef.flashes.has(ff[0])
            }, ff[0])))
          }), (0, Bf.jsxs)("div", {
            className: "BedwarsPhaseRow",
            children: [Cf.length > 0 && !Jf && (0, Bf.jsx)(Dt, {
              phase: Cf[0][0],
              endsAt: tf.scheduleAt[0]
            }), "collapsing" === wf[0] && (0, Bf.jsx)(zt, {
              endsAt: 0
            }), Jf && (0, Bf.jsx)(zt, {
              endsAt: tf.shrinkAt
            })]
          }), zf && (0, Bf.jsxs)("div", {
            className: "BedwarsToastSlot",
            children: [(0, Bf.jsx)(Xt, {
              toast: ut,
              sizer: !0
            }), Uf]
          })]
        }), null !== ef.bedLost && (0, Bf.jsx)(dt, {
          myTeam: Xf
        }, `bed-${ef.bedLost}`), !zf && Uf]
      })
    }

    function st(ff) {
      let {
        team: tf,
        mine: If,
        flashing: bf
      } = ff;
      const {
        t: ef
      } = (0, Jf.B)(), {
        isTouchScreen: Lf
      } = (0, uf.m)(["isTouchScreen"]), [nf, Ef, af, sf, Df] = tf, zf = "gone" !== Ef;
      return (0, Bf.jsxs)("div", {
        className: df()("BedwarsTeamChip", {
          Mine: If,
          Out: Df,
          NoBed: !zf && !Df,
          Flash: bf
        }),
        style: (0, lf.n)(nf),
        children: [Df && (0, Bf.jsx)(Cf.b, {
          name: "xmark",
          className: "BedwarsTeamChipX"
        }), !Df && zf && (0, Bf.jsx)("span", {
          className: "BedwarsTeamChipBed",
          children: (0, Bf.jsx)(Of.c, {
            itemName: (0, lf.f)(nf),
            amount: 0
          })
        }), !Df && !zf && (0, Bf.jsx)("span", {
          className: "BedwarsTeamChipCount",
          children: af
        }), !Df && sf > 1 && (0, Bf.jsx)("span", {
          className: "BedwarsTeamChipPips",
          children: Array.from({
            length: sf
          }, ((ff, tf) => (0, Bf.jsx)("i", {
            className: df()({
              On: tf < af
            })
          }, tf)))
        }), If && !Lf && (0, Bf.jsx)("span", {
          className: "BedwarsYouTag",
          children: ef(`${lf.e}you`)
        })]
      })
    }

    function Dt(ff) {
      let {
        phase: tf,
        endsAt: If
      } = ff;
      const {
        t: bf
      } = (0, Jf.B)(), ef = (0, kf.f)(If), Lf = (0, lf.t)(tf);
      return (0, Bf.jsxs)("div", {
        className: df()("BedwarsPhaseChip SmallTextBold", {
          Red: "bedsGone" === tf,
          Pulse: ef <= 10
        }),
        children: [null !== Lf && (0, Bf.jsx)("span", {
          className: "BedwarsPhaseItem",
          children: (0, Bf.jsx)(Of.c, {
            itemName: Lf,
            amount: 0
          })
        }), null === Lf && (0, Bf.jsx)(Cf.b, {
          name: "shield-halved",
          className: "BedwarsPhaseIcon"
        }), (0, Bf.jsx)("span", {
          children: (0, lf.i)(bf, tf)
        }), (0, Bf.jsx)("b", {
          children: (0, kf.b)(ef)
        })]
      })
    }

    function zt(ff) {
      let {
        endsAt: tf
      } = ff;
      const {
        t: If
      } = (0, Jf.B)(), bf = (0, kf.f)(tf);
      return (0, Bf.jsxs)("div", {
        className: df()("BedwarsPhaseChip Red SmallTextBold", {
          Pulse: 0 !== tf && bf <= 10
        }),
        children: [(0, Bf.jsx)(Cf.b, {
          name: "triangle-exclamation",
          className: "BedwarsPhaseIcon"
        }), (0, Bf.jsx)("span", {
          children: If(0 === tf ? `${lf.e}arenaCollapsing` : `${lf.e}arenaCollapse`)
        }), 0 !== tf && (0, Bf.jsx)("b", {
          children: (0, kf.b)(bf)
        })]
      })
    }
    const ut = {
      id: 0,
      at: 0,
      accent: {
        tone: "Red"
      },
      iconItem: (0, lf.f)("Red"),
      title: "\xa0",
      sub: ""
    };

    function Xt(ff) {
      let {
        toast: tf,
        sizer: If = !1
      } = ff;
      const {
        accent: bf,
        iconItem: ef,
        icon: Lf = "arrow-up",
        title: nf,
        sub: Ef
      } = tf, af = "team" in bf ? bf.team : null;
      return (0, Bf.jsxs)("div", {
        className: df()("BedwarsToast SmallTextBold", "tone" in bf ? bf.tone : "Team", {
          BedwarsToastSizer: If
        }),
        style: null === af ? void 0 : (0, lf.n)(af),
        "aria-hidden": If || void 0,
        children: [null !== ef && (0, Bf.jsx)("span", {
          className: "BedwarsToastItem",
          children: (0, Bf.jsx)(Of.c, {
            itemName: ef,
            amount: 0
          })
        }), null === ef && (0, Bf.jsx)(Cf.b, {
          name: Lf,
          className: "BedwarsToastIcon"
        }), (0, Bf.jsx)("span", {
          className: "BedwarsToastTitle",
          children: nf
        }), "" !== Ef && (0, Bf.jsx)("span", {
          className: "BedwarsToastSub",
          children: Ef
        })]
      })
    }
    var ot = If(3952),
      Ct = If(40495),
      wt = If(64232);
    const Ut = "BedwarsWalletAboveBars";
    let Jt = 1;

    function rt() {
      const ff = (0, ot.j)("currencyAmounts");
      return ff ? (0, Bf.jsx)(Ct.i, {
        placement: "statBars",
        children: (0, Bf.jsx)(Tt, {
          currencies: ff
        })
      }) : null
    }

    function Tt(ff) {
      let {
        currencies: tf
      } = ff;
      const [If, ef] = (0, bf.useState)(null), [Lf, nf] = (0, bf.useState)(null), Ef = function(ff, tf) {
        const [If, ef] = (0, bf.useState)(!1);
        return (0, bf.useLayoutEffect)((() => {
          const If = null === ff || void 0 === ff ? void 0 : ff.closest(".BottomScreenStatBarList");
          if (!ff || !tf || !If) return;
          const bf = () => {
            const bf = If.getBoundingClientRect(),
              Lf = If.querySelector(".BottomScreenStatBarWrapper"),
              nf = bf.left + tf.getBoundingClientRect().width,
              Ef = Lf ? Lf.getBoundingClientRect().left - 8 : bf.right;
            ef(Ef - nf < ff.scrollWidth)
          };
          bf();
          const Lf = new ResizeObserver(bf);
          Lf.observe(If), Lf.observe(ff), Lf.observe(tf);
          const nf = new MutationObserver(bf);
          return nf.observe(If, {
            childList: !0
          }), () => {
            Lf.disconnect(), nf.disconnect()
          }
        }), [ff, tf]), (0, bf.useEffect)((() => (document.body.classList.toggle(Ut, If), () => {
          document.body.classList.remove(Ut)
        })), [If]), If
      }(If, Lf), af = function(ff) {
        const tf = (0, of.g)("inventory", lf.q),
          If = (0, bf.useRef)(!1);
        null === tf ? If.current = !1 : !If.current && (0, lf.s)(ff, tf) && (If.current = !0);
        const ef = If.current ? tf : null;
        return (0, bf.useMemo)((() => (0, lf.A)(ff, ef)), [ff, ef])
      }(tf), Df = function(ff) {
        var tf, If;
        const {
          openEverythingMenuName: ef
        } = (0, uf.m)(["openEverythingMenuName"]), Lf = ef === sf.r.SHOP, [nf, Ef] = (0, bf.useState)([]), af = (0, bf.useRef)({}), df = (0, bf.useRef)({}), Df = (0, bf.useRef)(0);
        (0, bf.useEffect)((() => {
          let tf = !1;
          for (const bf of lf.b) {
            const ef = ff[bf],
              nf = af.current[bf];
            var If;
            if (af.current[bf] = ef, void 0 !== nf && ef > nf && !Lf) df.current[bf] = (null !== (If = df.current[bf]) && void 0 !== If ? If : 0) + ef - nf, tf = !0
          }
          tf && (window.clearTimeout(Df.current), Df.current = window.setTimeout((() => {
            const ff = performance.now(),
              tf = lf.b.flatMap((tf => {
                var If;
                const bf = null !== (If = df.current[tf]) && void 0 !== If ? If : 0;
                return bf > 0 ? [{
                  id: Jt++,
                  currency: tf,
                  amount: bf,
                  until: ff + 1200
                }] : []
              }));
            df.current = {}, Ef((If => [...If.filter((tf => {
              let {
                until: If
              } = tf;
              return If > ff
            })), ...tf]))
          }), 600))
        }), [ff, Lf]), (0, bf.useEffect)((() => () => {
          window.clearTimeout(Df.current)
        }), []);
        const zf = performance.now(),
          Xf = nf.filter((ff => {
            let {
              until: tf
            } = ff;
            return tf > zf
          }));
        return (0, wt.e)(null !== (tf = null === (If = Xf[0]) || void 0 === If ? void 0 : If.until) && void 0 !== tf ? tf : 0), Xf
      }((0, bf.useMemo)((() => (0, lf.A)(tf, null)), [tf]));
      return (0, Bf.jsxs)(Bf.Fragment, {
        children: [(0, Bf.jsx)("span", {
          ref: nf,
          className: "BedwarsWalletReach"
        }), (0, Bf.jsx)("div", {
          ref: ef,
          className: df()("BedwarsWallet", {
            AboveBars: Ef
          }),
          children: lf.b.map((ff => {
            const tf = af[ff];
            return (0, Bf.jsxs)("div", {
              className: df()("BedwarsWalletChip", {
                Zero: 0 === tf
              }),
              children: [(0, Bf.jsx)("span", {
                className: "BedwarsWalletIcon",
                children: (0, Bf.jsx)(Of.c, {
                  itemName: ff,
                  amount: 0
                })
              }), (0, Bf.jsx)("span", {
                className: "BedwarsWalletAmount SmallTextBold",
                children: tf
              }), Df.filter((tf => tf.currency === ff)).map((ff => (0, Bf.jsx)("span", {
                className: "BedwarsWalletFloater SmallTextBold",
                children: `+${ff.amount}`
              }, ff.id)))]
            }, ff)
          }))
        })]
      })
    }
    var Ot = If(40554),
      kt = If(64239);
    const Kt = {
      shown: null,
      waiting: []
    };

    function lt(ff) {
      if (ff.length <= 4) return ff;
      const tf = ff.reduce(((ff, tf) => tf.at < ff.at ? tf : ff));
      return ff.filter((ff => ff !== tf))
    }
    let Bt = 1;

    function Qt(ff, tf) {
      var If, ef;
      const {
        t: Lf
      } = (0, Jf.B)(), nf = (0, Tf.t)(), Ef = (0, Tf.m)(), [af, df] = (0, bf.useState)(Kt), sf = (0, bf.useRef)(0), Df = (0, bf.useRef)(0);
      (0, bf.useEffect)((() => {
        if (tf) return () => {
          Df.current = performance.now()
        }
      }), [tf]);
      const [, zf] = (0, bf.useReducer)((ff => ff + 1), 0), [uf, Xf] = (0, bf.useState)(new Map), [Cf, wf] = (0, bf.useState)(null), [Uf, rf] = (0, bf.useState)(null), Of = (0, bf.useRef)(null);
      Of.current ??= Yt(ff.get("hud"));
      const kf = ff => {
        const tf = performance.now();
        df((If => function(ff, tf) {
          return {
            ...ff,
            waiting: lt([...ff.waiting, tf])
          }
        }(If, {
          ...ff,
          id: Bt++,
          at: tf
        })))
      };
      (0, Ot.b)((() => {
        const ff = performance.now(),
          tf = sf.current <= ff;
        sf.current = ff + 4e3, tf && zf()
      }));
      const Kf = ff => {
          Xf((tf => new Map(tf).set(ff, performance.now() + 1600)))
        },
        Bf = (0, bf.useRef)(null);
      (0, of.c)("localPlayerAliveSet", (tf => {
        var If;
        if (!tf) return void(Bf.current ??= performance.now());
        const bf = ff.get("death"),
          ef = Bf.current;
        if (Bf.current = null, null === ef || !bf || !(0, kt.d)(bf.at, ef)) return;
        const [, Ef, af, Df, zf, uf, , , Xf] = bf.wire;
        if (Xf || "match" !== (null === (If = ff.get("hud").wire) || void 0 === If ? void 0 : If[0])) return;
        const of = "player" === Ef && "" !== af, Cf = {
          id: Bt++,
          at: performance.now(),
          accent: of ? {
            team: zf
          } : {
            tone: "Red"
          },
          iconItem: of && "" !== uf ? uf : null,
          icon: "skull",
          title: of ? Lf("respawnPage:killedBy", {
            name: nf(Df)
          }) : Af(Lf, Ef),
          sub: of ? uf : "" === Df ? "" : Lf(`${Qf}lastHitBy`, {
            name: nf(Df)
          })
        };
        sf.current = 0, df((ff => function(ff, tf) {
          return {
            shown: {
              toast: tf,
              until: tf.at + 3e3
            },
            waiting: ff.waiting
          }
        }(ff, Cf)))
      })), (0, Ff.e)(Zf("bedDestroyed"), (ff => {
        if (!ff) return;
        const [, tf, If, , bf, , ef] = ff.wire;
        ef ? wf({
          until: performance.now() + 2500,
          value: ff.seq
        }) : (Kf(tf), "phase" !== If && kf({
          accent: {
            team: tf
          },
          iconItem: (0, lf.f)(tf),
          title: Lf(`${lf.e}bedDestroyed`, {
            team: (0, lf.m)(Lf, tf)
          }),
          sub: "" === bf ? "" : Lf(`${lf.e}byPlayer`, {
            name: nf(bf)
          })
        }))
      })), (0, Ff.e)(Zf("teamEliminated"), (tf => {
        var If;
        const bf = null === (If = ff.get("hud").wire) || void 0 === If ? void 0 : If[3];
        if (!tf || tf.wire[1] === bf) return;
        const ef = tf.wire[1];
        Kf(ef), kf({
          accent: {
            team: ef
          },
          iconItem: (0, lf.f)(ef),
          title: Lf(`${lf.e}teamEliminated`, {
            team: (0, lf.m)(Lf, ef)
          }),
          sub: ""
        })
      })), (0, Ff.e)(Zf("finalKills"), (ff => {
        const tf = ff.at(-1);
        tf && tf.wire[1] === Ef && rf({
          until: performance.now() + 1800,
          value: {
            id: tf.seq,
            victimName: nf(tf.wire[5])
          }
        })
      })), (0, Ff.e)(Zf("upgrade"), (ff => {
        if (!ff) return;
        const [, tf, If, bf, ef] = ff.wire;
        if (tf === Ef) return;
        const af = (0, lf.o)(Lf, bf, ef);
        kf({
          accent: {
            tone: "Cyan"
          },
          iconItem: null,
          title: "" === tf ? Lf(`${lf.e}upgradeFree`, {
            upgrade: af
          }) : Lf(`${lf.e}upgradeBought`, {
            name: nf(If),
            upgrade: af
          }),
          sub: ""
        })
      })), (0, Ff.e)(Zf("hud"), (ff => {
        var tf;
        const If = Yt(ff),
          bf = performance.now();
        if ("match" === (null === (tf = ff.wire) || void 0 === tf ? void 0 : tf[0]))
          for (const [nf, Ef] of null !== (ef = Of.current) && void 0 !== ef ? ef : []) {
            var ef;
            !If.has(nf) && Ef <= bf + 2e3 && kf({
              accent: {
                tone: "bedsGone" === nf ? "Red" : "Cyan"
              },
              iconItem: (0, lf.t)(nf),
              title: (0, lf.i)(Lf, nf),
              sub: Lf(`${lf.e}phaseReached_${nf}`)
            })
          }
        Of.current = If
      }));
      const Yf = performance.now(),
        Sf = sf.current > Yf,
        Vf = Sf || tf,
        {
          shown: jf
        } = af,
        Rf = null !== jf && jf.until > Yf;
      (0, bf.useEffect)((() => {
        const ff = performance.now();
        df((If => function(ff, tf, If) {
          const {
            shown: bf,
            waiting: ef
          } = ff, Lf = null !== bf && bf.until > tf;
          if (If > tf) return Lf ? {
            shown: null,
            waiting: lt([bf.toast, ...ef])
          } : ff;
          if (Lf) return ff;
          const nf = ef.filter((ff => {
            let {
              at: bf
            } = ff;
            return tf - Math.max(bf, If) < 15e3
          }));
          if (0 === nf.length) return null === bf && 0 === ef.length ? ff : Kt;
          const [Ef, ...af] = nf;
          return {
            shown: {
              toast: Ef,
              until: tf + (af.length > 0 ? 2e3 : 3e3)
            },
            waiting: af
          }
        }(If, ff, tf ? 1 / 0 : Math.max(sf.current, Df.current))))
      }), [af, Rf, Sf, tf]);
      const Pf = new Map([...uf].filter((ff => {
          let [, tf] = ff;
          return tf > Yf
        }))),
        yf = [Rf ? jf.until : 0, ...Pf.values(), null !== (If = null === Cf || void 0 === Cf ? void 0 : Cf.until) && void 0 !== If ? If : 0, null !== (ef = null === Uf || void 0 === Uf ? void 0 : Uf.until) && void 0 !== ef ? ef : 0, Sf && af.waiting.length > 0 ? sf.current : 0].filter((ff => ff > Yf));
      return (0, wt.e)(yf.length > 0 ? Math.min(...yf) : 0), {
        toast: Rf && !Vf ? jf.toast : null,
        flashes: Pf,
        bedLost: Cf && Cf.until > Yf ? Cf.value : null,
        stamp: Uf && Uf.until > Yf ? Uf.value : null
      }
    }

    function Yt(ff) {
      var tf, If;
      return new Map((null !== (tf = null === (If = ff.wire) || void 0 === If ? void 0 : If[6]) && void 0 !== tf ? tf : []).map(((tf, If) => {
        let [bf] = tf;
        return [bf, ff.scheduleAt[If]]
      })))
    }

    function At(ff) {
      let {
        store: tf
      } = ff;
      const If = (0, Kf.f)(tf, "hud"),
        ef = (0, Tf.p)(),
        [Lf, nf] = (0, bf.useState)(!1),
        Ef = Qt(tf, Lf),
        {
          t: af
        } = (0, Jf.B)();
      ! function(ff, tf) {
        (0, bf.useEffect)((() => (0, Hf.t)({
          mark: (If, bf) => function(ff, tf, If, bf) {
            const ef = null === tf.victim.id ? (0, lf.u)(tf.withItem) : null;
            if (null !== ef) return {
              tag: null,
              className: "BedwarsBedRow",
              victimName: bf(`${lf.e}bedRow`, {
                team: (0, lf.m)(bf, ef)
              })
            };
            const Lf = tf.killer.id !== tf.victim.id && ff.get("leaderboard").some((ff => {
              let [If] = ff;
              return If === tf.killer.id
            }));
            return ff.get("finalKills").some((ff => {
              let {
                at: bf,
                wire: ef
              } = ff;
              return ef[4] === tf.victim.id && (!Lf || ef[1] === tf.killer.id) && Math.abs(bf - If) < 1e3
            })) ? {
              tag: bf(`${lf.e}finalTag`),
              className: null,
              victimName: null
            } : null
          }(ff, If, bf, tf)
        })), [ff, tf]), (0, Ff.e)(Zf("finalKills"), Hf.p)
      }(tf, af);
      const df = If.wire;
      if (!df || "match" !== df[0] || ef) return null;
      const sf = df[4];
      return (0, Bf.jsxs)("div", {
        className: "BedwarsHud",
        children: [(0, Bf.jsx)(ct, {
          hud: If,
          wire: df,
          moments: Ef,
          onToastsUnder: nf
        }), !sf && (0, Bf.jsxs)(Bf.Fragment, {
          children: [(0, Bf.jsx)(rt, {}), (0, Bf.jsx)(Et, {
            moments: Ef
          })]
        })]
      })
    }
    var St = If(64248),
      Vt = If(37562),
      jt = If(64254);

    function Rt(ff) {
      var tf;
      let {
        store: If,
        state: bf
      } = ff;
      const {
        t: ef
      } = (0, Jf.B)(), Lf = (0, Tf.t)(), nf = (0, kt.g)((0, Kf.f)(If, "death"), bf.alive), Ef = (0, Kf.f)(If, "hud").wire, af = Vf(If);
      (0, Vt.e)(bf.showing);
      const [, sf = "other", Df = "", zf = "", uf = "", Xf = "", of = []] = null !== nf && void 0 !== nf ? nf : [], Cf = "player" === sf && "" !== Df, wf = null === Ef || void 0 === Ef || null === (tf = Ef[5].find((ff => {
        let [tf] = ff;
        return tf === Ef[3]
      }))) || void 0 === tf ? void 0 : tf[1], Uf = Cf && (0, Bf.jsxs)(Bf.Fragment, {
        children: [Xf && (0, Bf.jsxs)(Bf.Fragment, {
          children: [(0, Bf.jsx)("span", {
            className: "BedwarsDeathItem",
            children: (0, Bf.jsx)(Of.c, {
              itemName: Xf,
              amount: 0
            })
          }), (0, Bf.jsx)("span", {
            children: Xf
          }), (0, Bf.jsx)("span", {
            children: "\xb7"
          })]
        }), (0, Bf.jsx)(Rf, {
          team: uf
        }), (0, Bf.jsx)("span", {
          children: (0, lf.m)(ef, uf)
        })]
      }), rf = !Cf && "" !== zf && ef(`${Qf}lastHitBy`, {
        name: Lf(zf)
      });
      return (0, Bf.jsxs)("div", {
        className: "BedwarsDeathCard MatchDeathCard",
        style: Cf ? (0, lf.n)(uf) : void 0,
        children: [af && (0, Bf.jsx)("div", {
          className: "BedwarsDeathResult",
          children: (0, Bf.jsx)(jf, {
            result: af
          })
        }), (0, Bf.jsx)(jt.c, {
          killerId: Cf ? Df : null,
          eyebrow: Cf && ef(`${Qf}killedBy`),
          title: Cf ? Lf(zf) : Af(ef, sf),
          detail: Uf || rf,
          state: bf
        }), (0, Bf.jsxs)("div", {
          className: "BedwarsDeathLife",
          children: [Ef && wf && (0, Bf.jsxs)("span", {
            className: df()("BedwarsDeathChip SmallTextBold", "gone" === wf ? "Bad" : "Good"),
            children: [(0, Bf.jsx)(Rf, {
              team: Ef[3],
              gone: "gone" === wf
            }), ef("gone" === wf ? `${Qf}bedGoneLastLife` : `${Qf}bedSafe`)]
          }), nf && of.map((ff => (0, Bf.jsx)(Pt, {
            loss: ff
          }, ff[0]))), nf && 0 === of.length && (0, Bf.jsx)("span", {
            className: "BedwarsDeathChip SmallTextBold Dim",
            children: ef(`${Qf}nothingLost`)
          })]
        }), (0, Bf.jsx)("div", {
          className: "BedwarsDeathStatus FullyFancyText",
          children: bf.status
        })]
      })
    }

    function Pt(ff) {
      let {
        loss: [tf, If, bf]
      } = ff;
      const {
        t: ef
      } = (0, Jf.B)();
      return (0, Bf.jsxs)("span", {
        className: "BedwarsDeathChip SmallTextBold",
        children: ["" !== bf && (0, Bf.jsx)("span", {
          className: "BedwarsDeathItem",
          children: (0, Bf.jsx)(Of.c, {
            itemName: `${bf} ${tf}`,
            amount: 0
          })
        }), ef(`${Qf}tool_${tf}`), ": ", (0, Bf.jsx)("s", {
          children: If
        }), "" !== bf && ` \u2192 ${bf}`]
      })
    }

    function yt(ff) {
      var tf;
      let {
        store: If,
        actions: bf,
        showing: ef
      } = ff;
      const {
        t: Lf
      } = (0, Jf.B)(), nf = (0, Kf.f)(If, "hud").wire, Ef = (0, Kf.f)(If, "eliminations"), af = (0, Kf.f)(If, "leaderboard"), df = Vf(If), sf = (0, Tf.m)(), Df = null !== nf && (null !== df || "match" === nf[0] && nf[4]) && "" !== nf[3];
      if ((0, Vt.e)(ef && Df), !nf || !Df) return (0, Bf.jsx)(Bf.Fragment, {
        children: bf
      });
      const zf = nf[3],
        uf = null === (tf = Ef.find((ff => ff.wire[1] === zf))) || void 0 === tf ? void 0 : tf.wire,
        Xf = af.find((ff => ff[0] === sf));
      return (0, Bf.jsxs)("div", {
        className: "BedwarsEliminated",
        children: [(0, Bf.jsxs)("div", {
          className: "BedwarsEliminatedCard",
          children: [df && (0, Bf.jsx)(jf, {
            result: df
          }), !df && (0, Bf.jsxs)(Bf.Fragment, {
            children: [(0, Bf.jsxs)("div", {
              className: "BedwarsEliminatedTitle FullyFancyText",
              children: [(0, Bf.jsx)(Cf.b, {
                name: "skull"
              }), Lf(`${Qf}eliminated`)]
            }), (0, Bf.jsxs)("div", {
              className: "BedwarsEliminatedPlace FullyFancyText",
              children: [uf && (0, Bf.jsxs)(Bf.Fragment, {
                children: ["#", uf[2], " ", (0, Bf.jsx)("span", {
                  children: Lf(`${Qf}ofTeams`, {
                    teams: String(uf[3])
                  })
                })]
              }), !uf && (0, Bf.jsx)("span", {
                children: Lf(`${Qf}teamPlaysOn`)
              })]
            })]
          }), Xf && (0, Bf.jsxs)("div", {
            className: "BedwarsEliminatedStats",
            children: [(0, Bf.jsx)(Tf.k, {
              value: String(Xf[4]),
              label: Lf(`${Qf}finalKills`)
            }), (0, Bf.jsx)(Tf.k, {
              value: String(Xf[5]),
              label: Lf(`${Qf}bedsBroken`)
            }), (0, Bf.jsx)(Tf.k, {
              value: String(Xf[3]),
              label: Lf(`${Qf}kills`)
            })]
          })]
        }), (0, Bf.jsx)("div", {
          className: "BedwarsEliminatedActions",
          children: bf
        })]
      })
    }
    var mt = If(2744),
      ht = If(37515),
      vt = If(5980),
      Nt = If(40497),
      Gt = If(37375),
      Zt = If(6271),
      xt = If(64259);

    function it(ff) {
      var tf;
      let {
        store: If
      } = ff;
      const ef = (0, Kf.f)(If, "roundEnd"),
        [Lf, , , nf = ""] = null !== (tf = (0, Kf.f)(If, "hud").wire) && void 0 !== tf ? tf : [],
        Ef = (0, of.i)("localPlayerAlive"),
        af = (0, kf.f)(ef.lobbyAt),
        df = (0, Tf.p)(),
        [sf, Df] = (0, bf.useState)(0),
        {
          isUiHidden: zf
        } = (0, uf.m)(["isUiHidden"]),
        Xf = !1 === (0, vt.l)(),
        Cf = "roundEnd" === ef.wire[0] && "ended" === Lf && Ef && af > 0 && !df && sf !== ef.lobbyAt && !zf && Xf;
      return (0, Vt.o)(Cf), (0, Bf.jsx)(Gt.c, {
        showing: Cf,
        globallyUniqueKey: "BedwarsResults",
        children: "roundEnd" === ef.wire[0] && (0, Bf.jsx)(Mt, {
          wire: ef.wire,
          myTeam: nf,
          secondsLeft: af,
          close: () => {
            Df(ef.lobbyAt)
          }
        })
      })
    }

    function Mt(ff) {
      let {
        wire: tf,
        myTeam: If,
        secondsLeft: ef,
        close: Lf
      } = ff;
      const {
        t: nf
      } = (0, Jf.B)(), Ef = (0, Nt.e)(), af = (0, ht.i)(), [sf] = (0, bf.useState)((() => performance.now())), Df = (0, Vt.k)(sf), [, zf, , uf, Xf, of, wf, rf, Of, kf] = tf;
      return (0, Bf.jsx)(Zt.e, {
        close: Lf,
        togglePointerLock: !1,
        closeOnPressBackground: !1,
        className: "BedwarsResultsScreen MatchResultsScreen",
        children: (0, Bf.jsxs)("section", {
          className: df()("BedwarsResults", "win" === zf ? "Won" : "Lost"),
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "bedwarsResultsTitle",
          children: [(0, Bf.jsxs)("header", {
            id: "bedwarsResultsTitle",
            className: "BedwarsResultsTop",
            children: [(0, Bf.jsx)(Tf.h, {
              children: Sf(nf, tf)
            }), "spectated" !== zf && "" !== uf && (0, Bf.jsx)("div", {
              className: "BedwarsResultsWhy SmallTextBold",
              style: (0, lf.n)(uf),
              children: nf(`${Qf}teamWins`, {
                team: (0, lf.m)(nf, uf)
              })
            })]
          }), (0, Bf.jsxs)("div", {
            className: "BedwarsResultsMid",
            children: [of && (0, Bf.jsx)(Wt, {
              mvp: of
            }), "spectated" !== zf && (0, Bf.jsxs)("div", {
              className: "BedwarsResultsYou",
              children: [(0, Bf.jsx)(Tf.k, {
                value: String(rf),
                label: nf(`${Qf}finalKills`)
              }), (0, Bf.jsx)(Tf.k, {
                value: String(Of),
                label: nf(`${Qf}bedsBroken`)
              }), (0, Bf.jsx)(Tf.k, {
                value: String(wf),
                label: nf(`${Qf}kills`)
              })]
            }), Xf.length > 0 && (0, Bf.jsx)("ol", {
              className: "BedwarsResultsPlaces",
              children: Xf.map((ff => (0, Bf.jsx)(qt, {
                entry: ff,
                mine: ff[0] === If && "spectated" !== zf
              }, ff[0])))
            })]
          }), (0, Bf.jsxs)("div", {
            className: "BedwarsResultsActions",
            children: [(0, Bf.jsxs)(Uf.V, {
              onClick: mt.h,
              disabled: !Df,
              touchPressOn: "pointerup",
              children: [(0, Bf.jsx)(Cf.b, {
                name: "door-open"
              }), " ", nf(`${Qf}leave`)]
            }), (0, Bf.jsx)(Uf.i, {
              onClick: Lf,
              disabled: !Df,
              touchPressOn: "pointerup",
              children: nf("sessionBasedGame:stayInLobby")
            }), (0, Bf.jsxs)(Uf.q, {
              className: "BedwarsResultsPlayAgain",
              onClick: Ef,
              disabled: !Df,
              padDefaultFocus: !0,
              touchPressOn: "pointerup",
              children: [(0, Bf.jsx)(xt.d, {
                secondsLeft: ef,
                totalSeconds: Math.round(kf / 1e3),
                done: !1
              }), nf("respawnPage:playAgain")]
            })]
          }), null !== af && (0, Bf.jsx)(ht.g, {
            offer: af
          })]
        })
      })
    }

    function Wt(ff) {
      let {
        mvp: [tf, If, bf, , , ef, Lf]
      } = ff;
      const {
        t: nf
      } = (0, Jf.B)(), Ef = (0, Tf.t)();
      return (0, Bf.jsxs)("div", {
        className: "BedwarsResultsMvp",
        style: (0, lf.n)(bf),
        children: [(0, Bf.jsx)("span", {
          className: "BedwarsResultsCrown",
          children: (0, Bf.jsx)(Cf.b, {
            name: "crown"
          })
        }), (0, Bf.jsx)("div", {
          className: "BedwarsResultsMvpHead",
          children: (0, Bf.jsx)(Tf.e, {
            playerId: tf
          })
        }), (0, Bf.jsx)("div", {
          className: "BedwarsResultsMvpLabel SmallTextBold",
          children: nf(`${Qf}mvp`)
        }), (0, Bf.jsx)("div", {
          className: "BedwarsResultsMvpName SmallTextBold",
          children: Ef(If)
        }), (0, Bf.jsx)("div", {
          className: "BedwarsResultsMvpStats SmallTextBold",
          children: nf(`${Qf}mvpStats`, {
            finalKills: String(ef),
            beds: String(Lf)
          })
        })]
      })
    }

    function qt(ff) {
      let {
        entry: [tf, If],
        mine: bf
      } = ff;
      const {
        t: ef
      } = (0, Jf.B)();
      return (0, Bf.jsxs)("li", {
        className: df()("BedwarsResultsPlace SmallTextBold", {
          Mine: bf
        }),
        style: (0, lf.n)(tf),
        children: [(0, Bf.jsxs)("span", {
          className: "BedwarsResultsPlaceNumber",
          children: ["#", If]
        }), (0, Bf.jsx)(Rf, {
          team: tf
        }), (0, Bf.jsx)("span", {
          className: "BedwarsResultsPlaceTeam",
          children: (0, lf.m)(ef, tf)
        })]
      })
    }

    function gt(ff) {
      var tf, If;
      let {
        store: ef
      } = ff;
      const nf = "lobby" !== (null !== (tf = null === (If = (0, Kf.f)(ef, "hud").wire) || void 0 === If ? void 0 : If[0]) && void 0 !== tf ? tf : "lobby");
      return (0, St.d)(nf), (0, bf.useEffect)((() => {
        const ff = (0, Lf.P)((ff => (0, Bf.jsx)(Rt, {
            store: ef,
            state: ff
          })), {
            closesOnRespawn: !0
          }),
          tf = (0, Lf.J)(((ff, tf) => (0, Bf.jsx)(yt, {
            store: ef,
            actions: ff,
            showing: tf
          })));
        return () => {
          ff(), tf()
        }
      }), [ef]), (0, Bf.jsx)(it, {
        store: ef
      })
    }

    function pt(ff) {
      return (0, Bf.jsxs)(Bf.Fragment, {
        children: [(0, Bf.jsx)(At, {
          ...ff
        }), (0, Bf.jsx)(gt, {
          ...ff
        }), (0, Bf.jsx)(gf, {
          ...ff
        })]
      })
    }
    const Ft = "BedwarsUi",
      Ht = function(ff, tf, If) {
        let af;
        const df = new xf;
        let sf = null,
          Df = null;
        return {
          plugins: {
            placeAgainstBeds: (0, nf.b)()
          },
          onCreate: ff => {
            af = ff, document.body.classList.add(Ft), Df = (0, Ef.c)(af), sf = (0, Lf.R)((0, bf.createElement)(pt, {
              store: df,
              votes: Df
            }), {
              content: (0, bf.createElement)(Pf, {
                store: df,
                variation: If
              })
            })
          },
          onClose: () => {
            var ff, tf;
            document.body.classList.remove(Ft), null === (ff = sf) || void 0 === ff || ff(), sf = null, null === (tf = Df) || void 0 === tf || tf.dispose(), Df = null
          },
          onReceivedMessageFromServer: (ff, tf) => {
            if (df.Fs(ff, tf), ff === ef) {
              var If;
              const ff = df.get("lobby").wire;
              null === (If = Df) || void 0 === If || If.onCards("lobby" === ff[0] ? ff[7] : [])
            }
          },
          onPlayerAltAction: (ff, tf, If, bf, ef, Lf) => {
            ((ff, tf) => {
              if (!tf || "Mesh" !== af.getEntityType(tf)) return;
              const If = af.getEntityName(tf);
              "Upgrades" === If ? af.openShop(ff, !1, "Upgrades") : "Items" === If && af.openShop(ff, !1, "Recommended")
            })(ff, Lf)
          }
        }
      }
  },
  37446: (ff, tf, If) => {
    If.d(tf, {
      A: () => wf,
      b: () => Lf,
      e: () => ef,
      f: () => Ef,
      i: () => Df,
      m: () => df,
      n: () => nf,
      o: () => Xf,
      q: () => of,
      s: () => Uf,
      t: () => zf,
      u: () => af,
      y: () => sf
    });
    var bf = If(452);
    const ef = "bedwarsHud:",
      Lf = ["Coal", "Iron Bar", "Diamond", "Moonstone"];

    function nf(ff) {
      if ("" !== ff) return {
        "--team": (0, bf.V)(ff),
        "--teamText": (0, bf.W)(ff)
      }
    }

    function Ef(ff) {
      return `${(0,bf.R)(ff)} Bed`
    }

    function af(ff) {
      const tf = /^_?(\w+) Bed$/.exec(ff);
      return tf ? (0, bf.H)(tf[1]) : null
    }

    function df(ff, tf) {
      return ff(`${ef}team_${tf}`)
    }

    function sf(ff, tf) {
      return [...ff.filter((ff => {
        let [If] = ff;
        return If === tf
      })), ...ff.filter((ff => {
        let [If] = ff;
        return If !== tf
      }))]
    }

    function Df(ff, tf) {
      return ff(`${ef}phase_${tf}`)
    }

    function zf(ff) {
      switch (ff) {
        case "moonstone2":
        case "moonstone3":
          return "Moonstone";
        case "diamond2":
        case "diamond3":
          return "Diamond";
        case "bedsGone":
          return "Red Bed";
        case "unfortifyBeds":
          return null
      }
    }
    const uf = new Set(["armour", "damage", "generator"]);

    function Xf(ff, tf, If) {
      return uf.has(tf) ? ff(`${ef}upgrade_${tf}`, {
        level: (0, bf.L)(If)
      }) : ff("alarm" === tf && If >= 2 ? `${ef}upgrade_recallAlarm` : `${ef}upgrade_${tf}`)
    }

    function of(ff) {
      return ff.chest ? null : Lf.map((tf => {
        let If = 0;
        for (const ef of ff.player) {
          var bf;
          if ((null === ef || void 0 === ef ? void 0 : ef.name) === tf) If += null !== (bf = ef.amount) && void 0 !== bf ? bf : 1
        }
        return If
      })).join(",")
    }

    function Cf(ff) {
      return ff.split(",").map(Number)
    }

    function wf(ff, tf) {
      const If = null === tf ? void 0 : Cf(tf);
      return Object.fromEntries(Lf.map(((tf, bf) => {
        var ef;
        const Lf = ff[tf],
          nf = null !== (ef = null === Lf || void 0 === Lf ? void 0 : Lf.amount) && void 0 !== ef ? ef : 0,
          Ef = null === Lf || void 0 === Lf ? void 0 : Lf.inventoryAmount;
        return [tf, If && void 0 !== Ef ? Math.max(0, nf + If[bf] - Ef) : nf]
      })))
    }

    function Uf(ff, tf) {
      const If = Cf(tf);
      return Lf.every(((tf, bf) => {
        var ef;
        return (null === (ef = ff[tf]) || void 0 === ef ? void 0 : ef.inventoryAmount) === If[bf]
      }))
    }
  },
  64155: (ff, tf, If) => {
    If.d(tf, {
      b: () => Ef
    });
    var bf = If(452),
      ef = If(40763),
      Lf = If(42494);
    const nf = ["Leaf Bed", "_Leaf Bed Head", ...bf.Mc.flatMap((ff => [`${ff} Bed`, `_${ff} Bed Head`, `${ff} Strongbed`, `_${ff} Strongbed Head`]))];

    function Ef() {
      let ff;
      return {
        onCreate(tf) {
          ff = tf
        },
        altVetoBlocks: nf,
        onPlayerAttemptAltAction(tf, If, bf, nf, Ef, af) {
          var df;
          if ((0, ef.c)(ff.getMetaInfo(Ef).rootName) && !ff.isEntityInteractable(af) && (0, Lf.e)(null === (df = ff.Tm(tf)) || void 0 === df ? void 0 : df.typeObj.type)) return "preventAction"
        }
      }
    }
  },
  40763: (ff, tf, If) => {
    function bf(ff) {
      return ff.includes("Leaf Bed")
    }

    function ef(ff) {
      return / Bed(?: Head)?(?:\||$)/.test(ff) && !bf(ff)
    }

    function Lf(ff) {
      return ff.includes(" Strongbed")
    }

    function nf(ff) {
      return bf(ff) || ef(ff) || Lf(ff)
    }
    If.d(tf, {
      c: () => nf,
      e: () => bf,
      i: () => Lf,
      j: () => ef
    })
  }
};
Object.freeze(modules);
for (const ff in modules) Object.freeze(modules[ff]);