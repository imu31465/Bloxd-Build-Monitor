export const id = 11;
export const ids = [11];
export const modules = {
  40541: (rr, Wr, or) => {
    or.d(Wr, {
      b: () => Zr
    });
    var mr = or(11242),
      xr = or(2376),
      Vr = or(1725);

    function Zr(rr) {
      (0, xr.c)("shotDamageToShow", rr);
      const Wr = (0, mr.h)(rr);
      (0, Vr.e)("yourAttackHit", Wr), (0, Vr.e)("localGunHitmarker", rr), (0, Vr.e)("damagedByOtherPlayer", Wr)
    }
  },
  40490: (rr, Wr, or) => {
    or.d(Wr, {
      b: () => Rr
    });
    var mr = or(119),
      xr = or(20),
      Vr = or(2376),
      Zr = or(1574),
      dr = or(1806);

    function Rr() {
      const rr = (0, dr.useNavigatePreserveSearch)(),
        {
          gameNameWithVariation: Wr,
          review: or
        } = (0, Vr.j)("connectedGame");
      return () => {
        or ? (0, dr.navigateToHomePage)() : (0, Zr.fb)((() => {
          (0, xr.o)("inGameReplay"), rr((0, mr.b)(Wr))
        }), "video_start")
      }
    }
  },
  42503: (rr, Wr, or) => {
    function mr(rr) {
      return "CubeBlock" === rr || "SlabBlock" === rr || "StairsBlock" === rr
    }

    function xr(rr) {
      return mr(rr) || "TwoDBlock" === rr
    }
    or.d(Wr, {
      e: () => mr,
      f: () => xr
    })
  },
  11374: (rr, Wr, or) => {
    or.d(Wr, {
      d: () => Rr
    });
    var mr = or(20),
      xr = or(2652),
      Vr = or(1604),
      Zr = or(1667),
      dr = or(6002);
    const Rr = async () => {
      if ((0, Zr.k)()) {
        if (!0 !== await Vr.NotificationProvider.showPromptPopup({
            title: "controller:menusLeaveGameTitle",
            confirmText: "controller:menusLeaveGameLeave",
            cancelText: "controller:menusLeaveGameStay",
            destructive: !0
          }).getResult() || "inGame" !== mr.d.get("gameState")) return
      }
      const rr = await (0, dr.c)();
      "stay" !== rr && "inGame" === mr.d.get("gameState") && ("save" === rr && (0, dr.k)(), (0, xr.h)())
    }
  },
  63931: (rr, Wr, or) => {
    or.r(Wr), or.d(Wr, {
      default: () => yW
    });
    var mr = or(68);
    const xr = "bedwarsLobby";
    var Vr = or(3976),
      Zr = or(63936),
      dr = or(63940),
      Rr = or(1247),
      gr = or.n(Rr),
      Xr = or(412),
      nr = or(400),
      Sr = or(682),
      Er = or(20),
      Br = or(11374),
      Nr = or(2376),
      Ur = or(1644),
      zr = or(2286),
      Dr = or(1733),
      pr = or(1329),
      Kr = or(63952),
      Lr = or(63960),
      lr = or(2439),
      Qr = or(40518),
      Fr = or(63969),
      ar = or(37459),
      Cr = or(1425);
    const Ar = "bedwarsOverlays:",
      fr = {
        void: `${Ar}diedVoid`,
        fall: `${Ar}diedFall`,
        mob: `${Ar}diedMob`,
        other: "respawnPage:youDied"
      };

    function wr(rr, Wr) {
      return rr(fr["player" === Wr ? "other" : Wr])
    }

    function Or(rr, Wr) {
      const [, or, mr, xr, Vr] = Wr;
      return "spectated" === or ? "" === xr ? rr(`${Ar}matchOver`) : rr(`${Ar}teamWins`, {
        team: (0, ar.k)(rr, xr)
      }) : "win" === or ? rr(`${Ar}victory`) : 0 === mr || Vr.length <= 2 ? rr(`${Ar}defeat`) : rr(`${Ar}placeTitle`, {
        place: String(mr)
      })
    }

    function kr(rr) {
      var Wr;
      const or = null === (Wr = (0, Fr.h)(rr, "hud").wire) || void 0 === Wr ? void 0 : Wr[0],
        {
          wire: mr,
          lobbyAt: xr
        } = (0, Fr.h)(rr, "roundEnd"),
        Vr = (0, Qr.i)(xr) > 0;
      return "ended" === or && "roundEnd" === mr[0] && "spectated" !== mr[1] && Vr ? mr : null
    }

    function hr(rr) {
      let {
        result: Wr
      } = rr;
      const {
        t: or
      } = (0, pr.v)(), mr = Wr[3];
      return (0, Cr.jsxs)("div", {
        className: gr()("BedwarsResultHeading", {
          Won: "win" === Wr[1]
        }),
        children: [(0, Cr.jsx)("div", {
          className: "BedwarsResultHeadingTitle FullyFancyText",
          children: Or(or, Wr)
        }), "" !== mr && (0, Cr.jsx)("div", {
          className: "BedwarsResultHeadingWinner SmallTextBold",
          style: (0, ar.l)(mr),
          children: or(`${Ar}teamWins`, {
            team: (0, ar.k)(or, mr)
          })
        })]
      })
    }

    function cr(rr) {
      let {
        team: Wr,
        gone: or = !1
      } = rr;
      return (0, Cr.jsx)("span", {
        className: gr()("BedwarsBedIcon", {
          Gone: or
        }),
        children: (0, Cr.jsx)(lr.b, {
          itemName: (0, ar.g)(Wr),
          amount: 0
        })
      })
    }

    function br(rr) {
      var Wr;
      let {
        store: or,
        variation: mr
      } = rr;
      const {
        t: xr
      } = (0, pr.v)(), Zr = (0, Fr.h)(or, "leaderboard"), dr = (0, Fr.h)(or, "spectators"), Rr = (0, Lr.p)(), [, nr = "", Sr = "", Nr = "", , zr = []] = null !== (Wr = (0, Fr.h)(or, "hud").wire) && void 0 !== Wr ? Wr : [], lr = zr.filter((rr => rr[3] > 0)), Qr = (0, ar.u)(lr, Nr);
      return (0, Cr.jsx)(Kr.f, {
        titleId: "bedwarsBoardTitle",
        title: xr(`${Ar}mode_${null!==mr&&void 0!==mr?mr:"4v4v4v4"}`),
        className: gr()("BedwarsBoard", {
          BedwarsBoardCols3: tr(zr.length)
        }),
        leading: (0, Cr.jsxs)(Dr.T, {
          className: "BedwarsBoardLeave",
          onClick: () => {
            (0, Br.d)()
          },
          children: [(0, Cr.jsx)(Ur.e, {
            name: "arrow-left"
          }), " ", xr(`${Ar}leave`)]
        }),
        meta: (0, Cr.jsxs)(Cr.Fragment, {
          children: [nr && (0, Cr.jsx)("span", {
            children: nr
          }), Sr && (0, Cr.jsx)("span", {
            className: "BedwarsBoardMutation",
            children: Sr
          })]
        }),
        footer: (0, Cr.jsxs)(Cr.Fragment, {
          children: [(0, Cr.jsx)("span", {
            className: "BedwarsBoardWatching",
            children: dr.length > 0 && (0, Cr.jsxs)(Cr.Fragment, {
              children: [(0, Cr.jsx)(Ur.e, {
                name: "eye"
              }), " ", xr(`${Ar}watching`, {
                count: dr.length
              }), " ", (0, Cr.jsx)("span", {
                className: "BedwarsBoardWatchingNames",
                children: dr.map(Rr).join(", ")
              })]
            })
          }), (0, Cr.jsx)(Dr.e, {
            onClick: () => {
              (0, Vr.l)(), Er.d.set({
                openEverythingMenuName: Xr.o.LOBBY_LEADERBOARD
              })
            },
            children: xr(`${Ar}lobbyAndPlayers`)
          })]
        }),
        children: Qr.map((rr => (0, Cr.jsx)(Gr, {
          team: rr,
          mine: rr[0] === Nr,
          rows: Zr.filter((Wr => Wr[2] === rr[0]))
        }, rr[0])))
      })
    }

    function Gr(rr) {
      let {
        team: [Wr, or, mr, , xr],
        mine: Vr,
        rows: Zr
      } = rr;
      const {
        t: dr
      } = (0, pr.v)(), Rr = (0, Lr.p)(), Xr = (0, Lr.k)(), nr = (0, Nr.j)("lobbyLeaderboardRows"), Sr = (0, Nr.j)("players"), Er = [{
        key: "name",
        header: (0, Cr.jsxs)("span", {
          className: "MatchBoardTeam",
          children: [(0, Cr.jsxs)("span", {
            className: "BedwarsBoardTeamName",
            children: [(0, Cr.jsx)(cr, {
              team: Wr,
              gone: "gone" === or
            }), (0, ar.k)(dr, Wr), Vr && (0, Cr.jsxs)("span", {
              className: "MatchBoardYou",
              children: [" \xb7 ", dr(`${Ar}you`)]
            })]
          }), (0, Cr.jsxs)("span", {
            className: "BedwarsBoardBed",
            children: ["gone" !== or && (0, Cr.jsxs)(Cr.Fragment, {
              children: [(0, Cr.jsx)(Ur.e, {
                name: "check"
              }), " ", dr(`${Ar}bed`)]
            }), "gone" === or && !xr && dr(`${Ar}alive`, {
              players: String(mr)
            }), "gone" === or && xr && dr(`${Ar}out`)]
          })]
        })
      }, {
        key: "kills",
        header: (0, Cr.jsx)("abbr", {
          title: dr(`${Ar}kills`),
          children: dr(`${Ar}killsShort`)
        })
      }, {
        key: "finalKills",
        header: (0, Cr.jsx)("abbr", {
          title: dr(`${Ar}finalKills`),
          children: dr(`${Ar}finalKillsShort`)
        })
      }, {
        key: "beds",
        header: (0, Cr.jsx)("abbr", {
          title: dr(`${Ar}bedsBroken`),
          children: dr(`${Ar}bedsShort`)
        })
      }];
      return (0, Cr.jsx)(Kr.e, {
        className: gr()("BedwarsBoardCard", {
          Mine: Vr
        }),
        columns: Er,
        teamStyle: (0, ar.l)(Wr),
        rows: Zr,
        getRowKey: rr => rr[0],
        renderRow: rr => {
          let [Wr, or, , mr, xr, Vr, Zr] = rr;
          return (0, Cr.jsx)(Kr.d, {
            playerId: Wr,
            name: er(Sr.byId[Wr], Rr(or)),
            mine: Wr === Xr,
            dead: "alive" !== Zr,
            note: Ir(nr[Wr]),
            values: [mr, xr, Vr]
          })
        }
      })
    }

    function tr(rr) {
      return 3 === rr || 5 === rr || 6 === rr
    }

    function er(rr, Wr) {
      var or;
      if ((null === rr || void 0 === rr ? void 0 : rr.name) !== Wr) return Wr;
      const mr = null === (or = rr.cosmetics) || void 0 === or ? void 0 : or.nameColour;
      return (0, Cr.jsx)(zr.d, {
        text: (0, nr.o)(rr.ranks, Wr, mr === Sr.e ? void 0 : mr)
      })
    }

    function Ir(rr) {
      var Wr, or;
      const mr = null === rr || void 0 === rr || null === (Wr = rr.values) || void 0 === Wr ? void 0 : Wr.rank,
        xr = null === rr || void 0 === rr || null === (or = rr.values) || void 0 === or ? void 0 : or.mmrDisplay;
      return void 0 === mr || void 0 === xr ? null : (0, Cr.jsxs)(Cr.Fragment, {
        children: [(0, Cr.jsx)(zr.d, {
          text: mr
        }), " \xb7 ", (0, Cr.jsx)(zr.d, {
          text: xr
        })]
      })
    }
    var vr = or(63976);
    const Mr = ["bedDestroyed", "teamEliminated", "upgrade", "alarm", "death"];

    function Jr(rr) {
      return `bedwars:${rr}`
    }
    class qr extends Fr.e {
      constructor() {
        super(Jr, {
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
      Tn(rr, Wr) {
        switch (rr) {
          case "bedwarsHud":
            return this.receiveHud(Wr), !0;
          case xr: {
            const rr = Wr;
            return this.set("lobby", {
              wire: rr,
              startsAt: "lobby" === rr[0] ? (0, vr.d)(rr[2], this.get("lobby").startsAt) : 0
            }), !0
          }
          case "bedwarsRoundEnd": {
            const rr = Wr;
            return this.set("roundEnd", {
              wire: rr,
              lobbyAt: "roundEnd" === rr[0] ? performance.now() + rr[9] : 0
            }), !0
          }
          case "bedwarsLeaderboard": {
            const [rr, or] = Wr;
            return this.set("leaderboard", rr), this.set("spectators", or), !0
          }
          case "bedwarsEvent":
            return this.receiveEvent(Wr), !0;
          default:
            return !1
        }
      }
      receiveHud(rr) {
        var Wr;
        const or = this.get("hud"),
          mr = (null === (Wr = or.wire) || void 0 === Wr ? void 0 : Wr[0]) === rr[0];
        if (or.wire && !mr && "lobby" === rr[0]) {
          for (const rr of Mr) this.set(rr, null);
          this.set("eliminations", [])
        }
        const xr = new Map(mr && or.wire ? or.wire[6].map(((rr, Wr) => {
            let [mr] = rr;
            return [mr, or.scheduleAt[Wr]]
          })) : []),
          [Vr, Zr] = rr[7];
        this.set("hud", {
          wire: rr,
          scheduleAt: rr[6].map((rr => {
            var Wr;
            let [or, mr] = rr;
            return (0, vr.d)(mr, null !== (Wr = xr.get(or)) && void 0 !== Wr ? Wr : 0)
          })),
          shrinkAt: "scheduled" === Vr ? (0, vr.d)(Zr, or.shrinkAt) : 0
        })
      }
      receiveEvent(rr) {
        switch (rr[0]) {
          case "finalKill":
            this.set("finalKills", [...this.get("finalKills").slice(-11), this.entry(rr)]);
            break;
          case "bedDestroyed":
            this.set("bedDestroyed", this.entry(rr));
            break;
          case "teamEliminated": {
            const Wr = this.entry(rr);
            this.set("teamEliminated", Wr), this.set("eliminations", [...this.get("eliminations"), Wr]);
            break
          }
          case "upgrade":
            this.set("upgrade", this.entry(rr));
            break;
          case "alarm":
            this.set("alarm", this.entry(rr));
            break;
          case "death":
            this.set("death", this.entry(rr))
        }
      }
    }
    var Hr = or(63983),
      ur = or(63986),
      Tr = or(63993);

    function Yr(rr) {
      let {
        store: Wr,
        votes: or
      } = rr;
      const mr = (0, Fr.h)(Wr, "lobby");
      if ("lobby" !== mr.wire[0]) return null;
      const xr = mr.wire;
      return (0, Cr.jsx)(Hr.c, {
        status: (0, Cr.jsx)(sr, {
          wire: xr,
          startsAt: mr.startsAt
        }),
        cards: xr[7].length > 0 && (0, Cr.jsx)(Tr.d, {
          maps: xr[7],
          myVoteWeight: xr[8],
          mapAdd: xr[9],
          votes: or,
          imageDir: "bedwars",
          className: "BedwarsVoteStrip",
          mutationLabel: rr => "" === rr ? null : rr
        })
      })
    }
    const sr = (0, mr.memo)((function(rr) {
      let {
        wire: Wr,
        startsAt: or
      } = rr;
      const [, mr, , xr, Vr, Zr, dr] = Wr, {
        t: Rr
      } = (0, pr.v)();
      return (0, Cr.jsxs)(ur.g, {
        waiting: "waiting" === mr,
        startsAt: or,
        children: [Zr.length > 0 && (0, Cr.jsxs)("span", {
          className: "BedwarsLobbyTeams",
          children: [(0, Cr.jsx)("span", {
            className: "BedwarsLobbyPads",
            children: Zr.map((rr => {
              let [Wr, or, mr] = rr;
              return (0, Cr.jsx)(ur.d, {
                className: "BedwarsLobbyPad",
                label: dr === Wr ? (0, ar.k)(Rr, Wr) : void 0,
                title: (0, ar.k)(Rr, Wr),
                count: or,
                cap: mr,
                mine: dr === Wr,
                style: (0, ar.l)(Wr)
              }, Wr)
            }))
          }), (0, Cr.jsx)(ur.j, {
            onPad: "" !== dr
          })]
        }), 0 === Zr.length && (0, Cr.jsx)(ur.f, {
          count: xr,
          max: Vr
        })]
      })
    }));
    var yr = or(1725),
      ir = or(40308),
      Pr = or(37595),
      jr = or(1259),
      rW = or(1090),
      WW = or(64002),
      oW = or(64007);
    const mW = {
      offsetVar: "--clientGameToastsOffset",
      gapRem: .6,
      find: rr => {
        const Wr = document.querySelector(Pr.o);
        return Wr && (0, Pr.z)(Wr, rr) ? Wr : null
      },
      watch: Pr.o
    };
    var xW = or(64015);

    function VW(rr) {
      let {
        moments: Wr
      } = rr;
      const {
        t: or
      } = (0, pr.v)(), {
        isTouchScreen: mr
      } = (0, Er.s)(["isTouchScreen"]), {
        bedLost: xr,
        stamp: Vr
      } = Wr;
      return (0, Cr.jsxs)(Cr.Fragment, {
        children: [null !== xr && (0, Cr.jsx)("div", {
          className: "BedwarsBedLostEdge"
        }, xr), null !== Vr && (0, Cr.jsx)(xW.d, {
          place: mr ? "BelowCrosshair" : "OverHotbar",
          children: (0, Cr.jsxs)("div", {
            className: "BedwarsFinalKillStamp",
            children: [(0, Cr.jsxs)("b", {
              className: "SmallTextBold",
              children: [(0, Cr.jsx)(Ur.e, {
                name: "skull"
              }), or(`${ar.e}finalKill`)]
            }), (0, Cr.jsx)("span", {
              className: "SmallTextBold",
              children: Vr.victimName
            })]
          }, Vr.id)
        })]
      })
    }

    function ZW(rr) {
      let {
        myTeam: Wr
      } = rr;
      const {
        t: or
      } = (0, pr.v)();
      return (0, Cr.jsxs)("div", {
        className: "BedwarsBedLostBanner",
        children: [(0, Cr.jsxs)("div", {
          className: "BedwarsBedLostTitle FullyFancyText",
          children: [(0, Cr.jsx)("span", {
            className: "BedwarsBedLostItem",
            children: (0, Cr.jsx)(lr.b, {
              itemName: (0, ar.g)(Wr),
              amount: 0
            })
          }), or(`${ar.e}yourBedDestroyed`)]
        }), (0, Cr.jsx)("div", {
          className: "BedwarsBedLostSub SmallTextBold",
          children: or(`${ar.e}noMoreRespawns`)
        })]
      })
    }

    function dW(rr) {
      let {
        hud: Wr,
        wire: or,
        moments: xr,
        onToastsUnder: Vr
      } = rr;
      const [Zr, dr] = (0, mr.useState)(null), [Rr, gr] = (0, mr.useState)(null), {
        top: Xr
      } = (0, Pr.G)(Rr, Zr), {
        isTouchScreen: nr
      } = (0, Er.s)(["isTouchScreen"]), Sr = (0, rW.i)(jr.g) && nr;
      (0, WW.b)(Rr, Xr),
      function(rr, Wr, or) {
        (0, oW.b)(rr, Wr, mW, or && (rr => {
          or(null !== rr && (0, Pr.A)(rr.part, rr.rect))
        }))
      }(Rr, Xr, Vr);
      const [, , , Br, , Nr, Ur, zr] = or, Dr = null !== xr.toast && (0, Cr.jsx)(SW, {
        toast: xr.toast
      }, `toast-${xr.toast.id}`), pr = "scheduled" === zr[0] && (0 === Ur.length || Wr.shrinkAt < Wr.scheduleAt[0]);
      return (0, Cr.jsxs)("div", {
        ref: dr,
        className: "BedwarsTopHud",
        style: null === Xr ? void 0 : {
          top: Xr
        },
        children: [(0, Cr.jsxs)("div", {
          ref: gr,
          className: "BedwarsTopStatus",
          children: [(0, Cr.jsx)("div", {
            className: "BedwarsTeamStrip",
            children: (0, ar.u)(Nr, Br).map((rr => (0, Cr.jsx)(RW, {
              team: rr,
              mine: rr[0] === Br,
              flashing: xr.flashes.has(rr[0])
            }, rr[0])))
          }), (0, Cr.jsxs)("div", {
            className: "BedwarsPhaseRow",
            children: [Ur.length > 0 && !pr && (0, Cr.jsx)(gW, {
              phase: Ur[0][0],
              endsAt: Wr.scheduleAt[0]
            }), "collapsing" === zr[0] && (0, Cr.jsx)(XW, {
              endsAt: 0
            }), pr && (0, Cr.jsx)(XW, {
              endsAt: Wr.shrinkAt
            })]
          }), Sr && (0, Cr.jsxs)("div", {
            className: "BedwarsToastSlot",
            children: [(0, Cr.jsx)(SW, {
              toast: nW,
              sizer: !0
            }), Dr]
          })]
        }), null !== xr.bedLost && (0, Cr.jsx)(ZW, {
          myTeam: Br
        }, `bed-${xr.bedLost}`), !Sr && Dr]
      })
    }

    function RW(rr) {
      let {
        team: Wr,
        mine: or,
        flashing: mr
      } = rr;
      const {
        t: xr
      } = (0, pr.v)(), {
        isTouchScreen: Vr
      } = (0, Er.s)(["isTouchScreen"]), [Zr, dr, Rr, Xr, nr] = Wr, Sr = "gone" !== dr;
      return (0, Cr.jsxs)("div", {
        className: gr()("BedwarsTeamChip", {
          Mine: or,
          Out: nr,
          NoBed: !Sr && !nr,
          Flash: mr
        }),
        style: (0, ar.l)(Zr),
        children: [nr && (0, Cr.jsx)(Ur.e, {
          name: "xmark",
          className: "BedwarsTeamChipX"
        }), !nr && Sr && (0, Cr.jsx)("span", {
          className: "BedwarsTeamChipBed",
          children: (0, Cr.jsx)(lr.b, {
            itemName: (0, ar.g)(Zr),
            amount: 0
          })
        }), !nr && !Sr && (0, Cr.jsx)("span", {
          className: "BedwarsTeamChipCount",
          children: Rr
        }), !nr && Xr > 1 && (0, Cr.jsx)("span", {
          className: "BedwarsTeamChipPips",
          children: Array.from({
            length: Xr
          }, ((rr, Wr) => (0, Cr.jsx)("i", {
            className: gr()({
              On: Wr < Rr
            })
          }, Wr)))
        }), or && !Vr && (0, Cr.jsx)("span", {
          className: "BedwarsYouTag",
          children: xr(`${ar.e}you`)
        })]
      })
    }

    function gW(rr) {
      let {
        phase: Wr,
        endsAt: or
      } = rr;
      const {
        t: mr
      } = (0, pr.v)(), xr = (0, Qr.i)(or), Vr = (0, ar.s)(Wr);
      return (0, Cr.jsxs)("div", {
        className: gr()("BedwarsPhaseChip SmallTextBold", {
          Red: "bedsGone" === Wr,
          Pulse: xr <= 10
        }),
        children: [null !== Vr && (0, Cr.jsx)("span", {
          className: "BedwarsPhaseItem",
          children: (0, Cr.jsx)(lr.b, {
            itemName: Vr,
            amount: 0
          })
        }), null === Vr && (0, Cr.jsx)(Ur.e, {
          name: "shield-halved",
          className: "BedwarsPhaseIcon"
        }), (0, Cr.jsx)("span", {
          children: (0, ar.h)(mr, Wr)
        }), (0, Cr.jsx)("b", {
          children: (0, Qr.d)(xr)
        })]
      })
    }

    function XW(rr) {
      let {
        endsAt: Wr
      } = rr;
      const {
        t: or
      } = (0, pr.v)(), mr = (0, Qr.i)(Wr);
      return (0, Cr.jsxs)("div", {
        className: gr()("BedwarsPhaseChip Red SmallTextBold", {
          Pulse: 0 !== Wr && mr <= 10
        }),
        children: [(0, Cr.jsx)(Ur.e, {
          name: "triangle-exclamation",
          className: "BedwarsPhaseIcon"
        }), (0, Cr.jsx)("span", {
          children: or(0 === Wr ? `${ar.e}arenaCollapsing` : `${ar.e}arenaCollapse`)
        }), 0 !== Wr && (0, Cr.jsx)("b", {
          children: (0, Qr.d)(mr)
        })]
      })
    }
    const nW = {
      id: 0,
      at: 0,
      accent: {
        tone: "Red"
      },
      iconItem: (0, ar.g)("Red"),
      title: "\xa0",
      sub: ""
    };

    function SW(rr) {
      let {
        toast: Wr,
        sizer: or = !1
      } = rr;
      const {
        accent: mr,
        iconItem: xr,
        icon: Vr = "arrow-up",
        title: Zr,
        sub: dr
      } = Wr, Rr = "team" in mr ? mr.team : null;
      return (0, Cr.jsxs)("div", {
        className: gr()("BedwarsToast SmallTextBold", "tone" in mr ? mr.tone : "Team", {
          BedwarsToastSizer: or
        }),
        style: null === Rr ? void 0 : (0, ar.l)(Rr),
        "aria-hidden": or || void 0,
        children: [null !== xr && (0, Cr.jsx)("span", {
          className: "BedwarsToastItem",
          children: (0, Cr.jsx)(lr.b, {
            itemName: xr,
            amount: 0
          })
        }), null === xr && (0, Cr.jsx)(Ur.e, {
          name: Vr,
          className: "BedwarsToastIcon"
        }), (0, Cr.jsx)("span", {
          className: "BedwarsToastTitle",
          children: Zr
        }), "" !== dr && (0, Cr.jsx)("span", {
          className: "BedwarsToastSub",
          children: dr
        })]
      })
    }
    var EW = or(3951),
      BW = or(40486),
      NW = or(64018);
    const UW = "BedwarsWalletAboveBars";
    let zW = 1;

    function DW() {
      const rr = (0, EW.n)("currencyAmounts");
      return rr ? (0, Cr.jsx)(BW.d, {
        placement: "statBars",
        children: (0, Cr.jsx)(pW, {
          currencies: rr
        })
      }) : null
    }

    function pW(rr) {
      let {
        currencies: Wr
      } = rr;
      const [or, xr] = (0, mr.useState)(null), [Vr, Zr] = (0, mr.useState)(null), dr = function(rr, Wr) {
        const [or, xr] = (0, mr.useState)(!1);
        return (0, mr.useLayoutEffect)((() => {
          const or = null === rr || void 0 === rr ? void 0 : rr.closest(".BottomScreenStatBarList");
          if (!rr || !Wr || !or) return;
          const mr = () => {
            const mr = or.getBoundingClientRect(),
              Vr = or.querySelector(".BottomScreenStatBarWrapper"),
              Zr = mr.left + Wr.getBoundingClientRect().width,
              dr = Vr ? Vr.getBoundingClientRect().left - 8 : mr.right;
            xr(dr - Zr < rr.scrollWidth)
          };
          mr();
          const Vr = new ResizeObserver(mr);
          Vr.observe(or), Vr.observe(rr), Vr.observe(Wr);
          const Zr = new MutationObserver(mr);
          return Zr.observe(or, {
            childList: !0
          }), () => {
            Vr.disconnect(), Zr.disconnect()
          }
        }), [rr, Wr]), (0, mr.useEffect)((() => (document.body.classList.toggle(UW, or), () => {
          document.body.classList.remove(UW)
        })), [or]), or
      }(or, Vr), Rr = function(rr) {
        const Wr = (0, Nr.h)("inventory", ar.n),
          or = (0, mr.useRef)(!1);
        null === Wr ? or.current = !1 : !or.current && (0, ar.q)(rr, Wr) && (or.current = !0);
        const xr = or.current ? Wr : null;
        return (0, mr.useMemo)((() => (0, ar.v)(rr, xr)), [rr, xr])
      }(Wr), nr = function(rr) {
        var Wr, or;
        const {
          openEverythingMenuName: xr
        } = (0, Er.s)(["openEverythingMenuName"]), Vr = xr === Xr.o.SHOP, [Zr, dr] = (0, mr.useState)([]), Rr = (0, mr.useRef)({}), gr = (0, mr.useRef)({}), nr = (0, mr.useRef)(0);
        (0, mr.useEffect)((() => {
          let Wr = !1;
          for (const mr of ar.c) {
            const xr = rr[mr],
              Zr = Rr.current[mr];
            var or;
            if (Rr.current[mr] = xr, void 0 !== Zr && xr > Zr && !Vr) gr.current[mr] = (null !== (or = gr.current[mr]) && void 0 !== or ? or : 0) + xr - Zr, Wr = !0
          }
          Wr && (window.clearTimeout(nr.current), nr.current = window.setTimeout((() => {
            const rr = performance.now(),
              Wr = ar.c.flatMap((Wr => {
                var or;
                const mr = null !== (or = gr.current[Wr]) && void 0 !== or ? or : 0;
                return mr > 0 ? [{
                  id: zW++,
                  currency: Wr,
                  amount: mr,
                  until: rr + 1200
                }] : []
              }));
            gr.current = {}, dr((or => [...or.filter((Wr => {
              let {
                until: or
              } = Wr;
              return or > rr
            })), ...Wr]))
          }), 600))
        }), [rr, Vr]), (0, mr.useEffect)((() => () => {
          window.clearTimeout(nr.current)
        }), []);
        const Sr = performance.now(),
          Br = Zr.filter((rr => {
            let {
              until: Wr
            } = rr;
            return Wr > Sr
          }));
        return (0, NW.e)(null !== (Wr = null === (or = Br[0]) || void 0 === or ? void 0 : or.until) && void 0 !== Wr ? Wr : 0), Br
      }((0, mr.useMemo)((() => (0, ar.v)(Wr, null)), [Wr]));
      return (0, Cr.jsxs)(Cr.Fragment, {
        children: [(0, Cr.jsx)("span", {
          ref: Zr,
          className: "BedwarsWalletReach"
        }), (0, Cr.jsx)("div", {
          ref: xr,
          className: gr()("BedwarsWallet", {
            AboveBars: dr
          }),
          children: ar.c.map((rr => {
            const Wr = Rr[rr];
            return (0, Cr.jsxs)("div", {
              className: gr()("BedwarsWalletChip", {
                Zero: 0 === Wr
              }),
              children: [(0, Cr.jsx)("span", {
                className: "BedwarsWalletIcon",
                children: (0, Cr.jsx)(lr.b, {
                  itemName: rr,
                  amount: 0
                })
              }), (0, Cr.jsx)("span", {
                className: "BedwarsWalletAmount SmallTextBold",
                children: Wr
              }), nr.filter((Wr => Wr.currency === rr)).map((rr => (0, Cr.jsx)("span", {
                className: "BedwarsWalletFloater SmallTextBold",
                children: `+${rr.amount}`
              }, rr.id)))]
            }, rr)
          }))
        })]
      })
    }
    var KW = or(40541),
      LW = or(64027);
    const lW = {
      shown: null,
      waiting: []
    };

    function QW(rr) {
      if (rr.length <= 4) return rr;
      const Wr = rr.reduce(((rr, Wr) => Wr.at < rr.at ? Wr : rr));
      return rr.filter((rr => rr !== Wr))
    }
    let FW = 1;

    function aW(rr, Wr) {
      var or, xr;
      const {
        t: Vr
      } = (0, pr.v)(), Zr = (0, Lr.p)(), dr = (0, Lr.k)(), [Rr, gr] = (0, mr.useState)(lW), Xr = (0, mr.useRef)(0), nr = (0, mr.useRef)(0);
      (0, mr.useEffect)((() => {
        if (Wr) return () => {
          nr.current = performance.now()
        }
      }), [Wr]);
      const [, Sr] = (0, mr.useReducer)((rr => rr + 1), 0), [Er, Br] = (0, mr.useState)(new Map), [Ur, zr] = (0, mr.useState)(null), [Dr, Kr] = (0, mr.useState)(null), lr = (0, mr.useRef)(null);
      lr.current ??= CW(rr.get("hud"));
      const Qr = rr => {
        const Wr = performance.now();
        gr((or => function(rr, Wr) {
          return {
            ...rr,
            waiting: QW([...rr.waiting, Wr])
          }
        }(or, {
          ...rr,
          id: FW++,
          at: Wr
        })))
      };
      (0, KW.b)((() => {
        const rr = performance.now(),
          Wr = Xr.current <= rr;
        Xr.current = rr + 4e3, Wr && Sr()
      }));
      const Fr = rr => {
          Br((Wr => new Map(Wr).set(rr, performance.now() + 1600)))
        },
        Cr = (0, mr.useRef)(null);
      (0, Nr.c)("localPlayerAliveSet", (Wr => {
        var or;
        if (!Wr) return void(Cr.current ??= performance.now());
        const mr = rr.get("death"),
          xr = Cr.current;
        if (Cr.current = null, null === xr || !mr || !(0, LW.d)(mr.at, xr)) return;
        const [, dr, Rr, nr, Sr, Er, , , Br] = mr.wire;
        if (Br || "match" !== (null === (or = rr.get("hud").wire) || void 0 === or ? void 0 : or[0])) return;
        const Nr = "player" === dr && "" !== Rr,
          Ur = {
            id: FW++,
            at: performance.now(),
            accent: Nr ? {
              team: Sr
            } : {
              tone: "Red"
            },
            iconItem: Nr && "" !== Er ? Er : null,
            icon: "skull",
            title: Nr ? Vr("respawnPage:killedBy", {
              name: Zr(nr)
            }) : wr(Vr, dr),
            sub: Nr ? Er : "" === nr ? "" : Vr(`${Ar}lastHitBy`, {
              name: Zr(nr)
            })
          };
        Xr.current = 0, gr((rr => function(rr, Wr) {
          return {
            shown: {
              toast: Wr,
              until: Wr.at + 3e3
            },
            waiting: rr.waiting
          }
        }(rr, Ur)))
      })), (0, yr.e)(Jr("bedDestroyed"), (rr => {
        if (!rr) return;
        const [, Wr, or, , mr, , xr] = rr.wire;
        xr ? zr({
          until: performance.now() + 2500,
          value: rr.seq
        }) : (Fr(Wr), "phase" !== or && Qr({
          accent: {
            team: Wr
          },
          iconItem: (0, ar.g)(Wr),
          title: Vr(`${ar.e}bedDestroyed`, {
            team: (0, ar.k)(Vr, Wr)
          }),
          sub: "" === mr ? "" : Vr(`${ar.e}byPlayer`, {
            name: Zr(mr)
          })
        }))
      })), (0, yr.e)(Jr("teamEliminated"), (Wr => {
        var or;
        const mr = null === (or = rr.get("hud").wire) || void 0 === or ? void 0 : or[3];
        if (!Wr || Wr.wire[1] === mr) return;
        const xr = Wr.wire[1];
        Fr(xr), Qr({
          accent: {
            team: xr
          },
          iconItem: (0, ar.g)(xr),
          title: Vr(`${ar.e}teamEliminated`, {
            team: (0, ar.k)(Vr, xr)
          }),
          sub: ""
        })
      })), (0, yr.e)(Jr("finalKills"), (rr => {
        const Wr = rr.at(-1);
        Wr && Wr.wire[1] === dr && Kr({
          until: performance.now() + 1800,
          value: {
            id: Wr.seq,
            victimName: Zr(Wr.wire[5])
          }
        })
      })), (0, yr.e)(Jr("upgrade"), (rr => {
        if (!rr) return;
        const [, Wr, or, mr, xr] = rr.wire;
        if (Wr === dr) return;
        const Rr = (0, ar.m)(Vr, mr, xr);
        Qr({
          accent: {
            tone: "Cyan"
          },
          iconItem: null,
          title: "" === Wr ? Vr(`${ar.e}upgradeFree`, {
            upgrade: Rr
          }) : Vr(`${ar.e}upgradeBought`, {
            name: Zr(or),
            upgrade: Rr
          }),
          sub: ""
        })
      })), (0, yr.e)(Jr("hud"), (rr => {
        var Wr;
        const or = CW(rr),
          mr = performance.now();
        if ("match" === (null === (Wr = rr.wire) || void 0 === Wr ? void 0 : Wr[0]))
          for (const [Zr, dr] of null !== (xr = lr.current) && void 0 !== xr ? xr : []) {
            var xr;
            !or.has(Zr) && dr <= mr + 2e3 && Qr({
              accent: {
                tone: "bedsGone" === Zr ? "Red" : "Cyan"
              },
              iconItem: (0, ar.s)(Zr),
              title: (0, ar.h)(Vr, Zr),
              sub: Vr(`${ar.e}phaseReached_${Zr}`)
            })
          }
        lr.current = or
      }));
      const fr = performance.now(),
        Or = Xr.current > fr,
        kr = Or || Wr,
        {
          shown: hr
        } = Rr,
        cr = null !== hr && hr.until > fr;
      (0, mr.useEffect)((() => {
        const rr = performance.now();
        gr((or => function(rr, Wr, or) {
          const {
            shown: mr,
            waiting: xr
          } = rr, Vr = null !== mr && mr.until > Wr;
          if (or > Wr) return Vr ? {
            shown: null,
            waiting: QW([mr.toast, ...xr])
          } : rr;
          if (Vr) return rr;
          const Zr = xr.filter((rr => {
            let {
              at: mr
            } = rr;
            return Wr - Math.max(mr, or) < 15e3
          }));
          if (0 === Zr.length) return null === mr && 0 === xr.length ? rr : lW;
          const [dr, ...Rr] = Zr;
          return {
            shown: {
              toast: dr,
              until: Wr + (Rr.length > 0 ? 2e3 : 3e3)
            },
            waiting: Rr
          }
        }(or, rr, Wr ? 1 / 0 : Math.max(Xr.current, nr.current))))
      }), [Rr, cr, Or, Wr]);
      const br = new Map([...Er].filter((rr => {
          let [, Wr] = rr;
          return Wr > fr
        }))),
        Gr = [cr ? hr.until : 0, ...br.values(), null !== (or = null === Ur || void 0 === Ur ? void 0 : Ur.until) && void 0 !== or ? or : 0, null !== (xr = null === Dr || void 0 === Dr ? void 0 : Dr.until) && void 0 !== xr ? xr : 0, Or && Rr.waiting.length > 0 ? Xr.current : 0].filter((rr => rr > fr));
      return (0, NW.e)(Gr.length > 0 ? Math.min(...Gr) : 0), {
        toast: cr && !kr ? hr.toast : null,
        flashes: br,
        bedLost: Ur && Ur.until > fr ? Ur.value : null,
        stamp: Dr && Dr.until > fr ? Dr.value : null
      }
    }

    function CW(rr) {
      var Wr, or;
      return new Map((null !== (Wr = null === (or = rr.wire) || void 0 === or ? void 0 : or[6]) && void 0 !== Wr ? Wr : []).map(((Wr, or) => {
        let [mr] = Wr;
        return [mr, rr.scheduleAt[or]]
      })))
    }

    function AW(rr) {
      let {
        store: Wr
      } = rr;
      const or = (0, Fr.h)(Wr, "hud"),
        xr = (0, Lr.o)(),
        [Vr, Zr] = (0, mr.useState)(!1),
        dr = aW(Wr, Vr),
        {
          t: Rr
        } = (0, pr.v)();
      ! function(rr, Wr) {
        (0, mr.useEffect)((() => (0, ir.w)({
          mark: (or, mr) => function(rr, Wr, or, mr) {
            const xr = null === Wr.victim.id ? (0, ar.t)(Wr.withItem) : null;
            if (null !== xr) return {
              tag: null,
              className: "BedwarsBedRow",
              victimName: mr(`${ar.e}bedRow`, {
                team: (0, ar.k)(mr, xr)
              })
            };
            const Vr = Wr.killer.id !== Wr.victim.id && rr.get("leaderboard").some((rr => {
              let [or] = rr;
              return or === Wr.killer.id
            }));
            return rr.get("finalKills").some((rr => {
              let {
                at: mr,
                wire: xr
              } = rr;
              return xr[4] === Wr.victim.id && (!Vr || xr[1] === Wr.killer.id) && Math.abs(mr - or) < 1e3
            })) ? {
              tag: mr(`${ar.e}finalTag`),
              className: null,
              victimName: null
            } : null
          }(rr, or, mr, Wr)
        })), [rr, Wr]), (0, yr.e)(Jr("finalKills"), ir.p)
      }(Wr, Rr);
      const gr = or.wire;
      if (!gr || "match" !== gr[0] || xr) return null;
      const Xr = gr[4];
      return (0, Cr.jsxs)("div", {
        className: "BedwarsHud",
        children: [(0, Cr.jsx)(dW, {
          hud: or,
          wire: gr,
          moments: dr,
          onToastsUnder: Zr
        }), !Xr && (0, Cr.jsxs)(Cr.Fragment, {
          children: [(0, Cr.jsx)(DW, {}), (0, Cr.jsx)(VW, {
            moments: dr
          })]
        })]
      })
    }
    var fW = or(64033),
      wW = or(37590),
      OW = or(64040);

    function kW(rr) {
      var Wr;
      let {
        store: or,
        state: mr
      } = rr;
      const {
        t: xr
      } = (0, pr.v)(), Vr = (0, Lr.p)(), Zr = (0, LW.g)((0, Fr.h)(or, "death"), mr.alive), dr = (0, Fr.h)(or, "hud").wire, Rr = kr(or);
      (0, wW.g)(mr.showing);
      const [, Xr = "other", nr = "", Sr = "", Er = "", Br = "", Nr = []] = null !== Zr && void 0 !== Zr ? Zr : [], Ur = "player" === Xr && "" !== nr, zr = null === dr || void 0 === dr || null === (Wr = dr[5].find((rr => {
        let [Wr] = rr;
        return Wr === dr[3]
      }))) || void 0 === Wr ? void 0 : Wr[1], Dr = Ur && (0, Cr.jsxs)(Cr.Fragment, {
        children: [Br && (0, Cr.jsxs)(Cr.Fragment, {
          children: [(0, Cr.jsx)("span", {
            className: "BedwarsDeathItem",
            children: (0, Cr.jsx)(lr.b, {
              itemName: Br,
              amount: 0
            })
          }), (0, Cr.jsx)("span", {
            children: Br
          }), (0, Cr.jsx)("span", {
            children: "\xb7"
          })]
        }), (0, Cr.jsx)(cr, {
          team: Er
        }), (0, Cr.jsx)("span", {
          children: (0, ar.k)(xr, Er)
        })]
      }), Kr = !Ur && "" !== Sr && xr(`${Ar}lastHitBy`, {
        name: Vr(Sr)
      });
      return (0, Cr.jsxs)("div", {
        className: "BedwarsDeathCard MatchDeathCard",
        style: Ur ? (0, ar.l)(Er) : void 0,
        children: [Rr && (0, Cr.jsx)("div", {
          className: "BedwarsDeathResult",
          children: (0, Cr.jsx)(hr, {
            result: Rr
          })
        }), (0, Cr.jsx)(OW.c, {
          killerId: Ur ? nr : null,
          eyebrow: Ur && xr(`${Ar}killedBy`),
          title: Ur ? Vr(Sr) : wr(xr, Xr),
          detail: Dr || Kr,
          state: mr
        }), (0, Cr.jsxs)("div", {
          className: "BedwarsDeathLife",
          children: [dr && zr && (0, Cr.jsxs)("span", {
            className: gr()("BedwarsDeathChip SmallTextBold", "gone" === zr ? "Bad" : "Good"),
            children: [(0, Cr.jsx)(cr, {
              team: dr[3],
              gone: "gone" === zr
            }), xr("gone" === zr ? `${Ar}bedGoneLastLife` : `${Ar}bedSafe`)]
          }), Zr && Nr.map((rr => (0, Cr.jsx)(hW, {
            loss: rr
          }, rr[0]))), Zr && 0 === Nr.length && (0, Cr.jsx)("span", {
            className: "BedwarsDeathChip SmallTextBold Dim",
            children: xr(`${Ar}nothingLost`)
          })]
        }), (0, Cr.jsx)("div", {
          className: "BedwarsDeathStatus FullyFancyText",
          children: mr.status
        })]
      })
    }

    function hW(rr) {
      let {
        loss: [Wr, or, mr]
      } = rr;
      const {
        t: xr
      } = (0, pr.v)();
      return (0, Cr.jsxs)("span", {
        className: "BedwarsDeathChip SmallTextBold",
        children: ["" !== mr && (0, Cr.jsx)("span", {
          className: "BedwarsDeathItem",
          children: (0, Cr.jsx)(lr.b, {
            itemName: `${mr} ${Wr}`,
            amount: 0
          })
        }), xr(`${Ar}tool_${Wr}`), ": ", (0, Cr.jsx)("s", {
          children: or
        }), "" !== mr && ` \u2192 ${mr}`]
      })
    }

    function cW(rr) {
      var Wr;
      let {
        store: or,
        actions: mr,
        showing: xr
      } = rr;
      const {
        t: Vr
      } = (0, pr.v)(), Zr = (0, Fr.h)(or, "hud").wire, dr = (0, Fr.h)(or, "eliminations"), Rr = (0, Fr.h)(or, "leaderboard"), gr = kr(or), Xr = (0, Lr.k)(), nr = null !== Zr && (null !== gr || "match" === Zr[0] && Zr[4]) && "" !== Zr[3];
      if ((0, wW.g)(xr && nr), !Zr || !nr) return (0, Cr.jsx)(Cr.Fragment, {
        children: mr
      });
      const Sr = Zr[3],
        Er = null === (Wr = dr.find((rr => rr.wire[1] === Sr))) || void 0 === Wr ? void 0 : Wr.wire,
        Br = Rr.find((rr => rr[0] === Xr));
      return (0, Cr.jsxs)("div", {
        className: "BedwarsEliminated",
        children: [(0, Cr.jsxs)("div", {
          className: "BedwarsEliminatedCard",
          children: [gr && (0, Cr.jsx)(hr, {
            result: gr
          }), !gr && (0, Cr.jsxs)(Cr.Fragment, {
            children: [(0, Cr.jsxs)("div", {
              className: "BedwarsEliminatedTitle FullyFancyText",
              children: [(0, Cr.jsx)(Ur.e, {
                name: "skull"
              }), Vr(`${Ar}eliminated`)]
            }), (0, Cr.jsxs)("div", {
              className: "BedwarsEliminatedPlace FullyFancyText",
              children: [Er && (0, Cr.jsxs)(Cr.Fragment, {
                children: ["#", Er[2], " ", (0, Cr.jsx)("span", {
                  children: Vr(`${Ar}ofTeams`, {
                    teams: String(Er[3])
                  })
                })]
              }), !Er && (0, Cr.jsx)("span", {
                children: Vr(`${Ar}teamPlaysOn`)
              })]
            })]
          }), Br && (0, Cr.jsxs)("div", {
            className: "BedwarsEliminatedStats",
            children: [(0, Cr.jsx)(Lr.j, {
              value: String(Br[4]),
              label: Vr(`${Ar}finalKills`)
            }), (0, Cr.jsx)(Lr.j, {
              value: String(Br[5]),
              label: Vr(`${Ar}bedsBroken`)
            }), (0, Cr.jsx)(Lr.j, {
              value: String(Br[3]),
              label: Vr(`${Ar}kills`)
            })]
          })]
        }), (0, Cr.jsx)("div", {
          className: "BedwarsEliminatedActions",
          children: mr
        })]
      })
    }
    var bW = or(2652),
      GW = or(37536),
      tW = or(5981),
      eW = or(40490),
      IW = or(37380),
      vW = or(6268),
      MW = or(64042);

    function JW(rr) {
      var Wr;
      let {
        store: or
      } = rr;
      const xr = (0, Fr.h)(or, "roundEnd"),
        [Vr, , , Zr = ""] = null !== (Wr = (0, Fr.h)(or, "hud").wire) && void 0 !== Wr ? Wr : [],
        dr = (0, Nr.j)("localPlayerAlive"),
        Rr = (0, Qr.i)(xr.lobbyAt),
        gr = (0, Lr.o)(),
        [Xr, nr] = (0, mr.useState)(0),
        {
          isUiHidden: Sr
        } = (0, Er.s)(["isUiHidden"]),
        Br = !1 === (0, tW.i)(),
        Ur = "roundEnd" === xr.wire[0] && "ended" === Vr && dr && Rr > 0 && !gr && Xr !== xr.lobbyAt && !Sr && Br;
      return (0, wW.l)(Ur), (0, Cr.jsx)(IW.b, {
        showing: Ur,
        globallyUniqueKey: "BedwarsResults",
        children: "roundEnd" === xr.wire[0] && (0, Cr.jsx)(qW, {
          wire: xr.wire,
          myTeam: Zr,
          secondsLeft: Rr,
          close: () => {
            nr(xr.lobbyAt)
          }
        })
      })
    }

    function qW(rr) {
      let {
        wire: Wr,
        myTeam: or,
        secondsLeft: xr,
        close: Vr
      } = rr;
      const {
        t: Zr
      } = (0, pr.v)(), dr = (0, eW.b)(), Rr = (0, GW.n)(), [Xr] = (0, mr.useState)((() => performance.now())), nr = (0, wW.k)(Xr), [, Sr, , Er, Br, Nr, zr, Kr, lr, Qr] = Wr;
      return (0, Cr.jsx)(vW.c, {
        close: Vr,
        togglePointerLock: !1,
        closeOnPressBackground: !1,
        className: "BedwarsResultsScreen MatchResultsScreen",
        children: (0, Cr.jsxs)("section", {
          className: gr()("BedwarsResults", "win" === Sr ? "Won" : "Lost"),
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "bedwarsResultsTitle",
          children: [(0, Cr.jsxs)("header", {
            id: "bedwarsResultsTitle",
            className: "BedwarsResultsTop",
            children: [(0, Cr.jsx)(Lr.h, {
              children: Or(Zr, Wr)
            }), "spectated" !== Sr && "" !== Er && (0, Cr.jsx)("div", {
              className: "BedwarsResultsWhy SmallTextBold",
              style: (0, ar.l)(Er),
              children: Zr(`${Ar}teamWins`, {
                team: (0, ar.k)(Zr, Er)
              })
            })]
          }), (0, Cr.jsxs)("div", {
            className: "BedwarsResultsMid",
            children: [Nr && (0, Cr.jsx)(HW, {
              mvp: Nr
            }), "spectated" !== Sr && (0, Cr.jsxs)("div", {
              className: "BedwarsResultsYou",
              children: [(0, Cr.jsx)(Lr.j, {
                value: String(Kr),
                label: Zr(`${Ar}finalKills`)
              }), (0, Cr.jsx)(Lr.j, {
                value: String(lr),
                label: Zr(`${Ar}bedsBroken`)
              }), (0, Cr.jsx)(Lr.j, {
                value: String(zr),
                label: Zr(`${Ar}kills`)
              })]
            }), Br.length > 0 && (0, Cr.jsx)("ol", {
              className: "BedwarsResultsPlaces",
              children: Br.map((rr => (0, Cr.jsx)(uW, {
                entry: rr,
                mine: rr[0] === or && "spectated" !== Sr
              }, rr[0])))
            })]
          }), (0, Cr.jsxs)("div", {
            className: "BedwarsResultsActions",
            children: [(0, Cr.jsxs)(Dr.T, {
              onClick: bW.h,
              disabled: !nr,
              touchPressOn: "pointerup",
              children: [(0, Cr.jsx)(Ur.e, {
                name: "door-open"
              }), " ", Zr(`${Ar}leave`)]
            }), (0, Cr.jsx)(Dr.e, {
              onClick: Vr,
              disabled: !nr,
              touchPressOn: "pointerup",
              children: Zr("sessionBasedGame:stayInLobby")
            }), (0, Cr.jsxs)(Dr.n, {
              className: "BedwarsResultsPlayAgain",
              onClick: dr,
              disabled: !nr,
              padDefaultFocus: !0,
              touchPressOn: "pointerup",
              children: [(0, Cr.jsx)(MW.e, {
                secondsLeft: xr,
                totalSeconds: Math.round(Qr / 1e3),
                done: !1
              }), Zr("respawnPage:playAgain")]
            })]
          }), null !== Rr && (0, Cr.jsx)(GW.k, {
            offer: Rr
          })]
        })
      })
    }

    function HW(rr) {
      let {
        mvp: [Wr, or, mr, , , xr, Vr]
      } = rr;
      const {
        t: Zr
      } = (0, pr.v)(), dr = (0, Lr.p)();
      return (0, Cr.jsxs)("div", {
        className: "BedwarsResultsMvp",
        style: (0, ar.l)(mr),
        children: [(0, Cr.jsx)("span", {
          className: "BedwarsResultsCrown",
          children: (0, Cr.jsx)(Ur.e, {
            name: "crown"
          })
        }), (0, Cr.jsx)("div", {
          className: "BedwarsResultsMvpHead",
          children: (0, Cr.jsx)(Lr.e, {
            playerId: Wr
          })
        }), (0, Cr.jsx)("div", {
          className: "BedwarsResultsMvpLabel SmallTextBold",
          children: Zr(`${Ar}mvp`)
        }), (0, Cr.jsx)("div", {
          className: "BedwarsResultsMvpName SmallTextBold",
          children: dr(or)
        }), (0, Cr.jsx)("div", {
          className: "BedwarsResultsMvpStats SmallTextBold",
          children: Zr(`${Ar}mvpStats`, {
            finalKills: String(xr),
            beds: String(Vr)
          })
        })]
      })
    }

    function uW(rr) {
      let {
        entry: [Wr, or],
        mine: mr
      } = rr;
      const {
        t: xr
      } = (0, pr.v)();
      return (0, Cr.jsxs)("li", {
        className: gr()("BedwarsResultsPlace SmallTextBold", {
          Mine: mr
        }),
        style: (0, ar.l)(Wr),
        children: [(0, Cr.jsxs)("span", {
          className: "BedwarsResultsPlaceNumber",
          children: ["#", or]
        }), (0, Cr.jsx)(cr, {
          team: Wr
        }), (0, Cr.jsx)("span", {
          className: "BedwarsResultsPlaceTeam",
          children: (0, ar.k)(xr, Wr)
        })]
      })
    }

    function TW(rr) {
      var Wr, or;
      let {
        store: xr
      } = rr;
      const Zr = "lobby" !== (null !== (Wr = null === (or = (0, Fr.h)(xr, "hud").wire) || void 0 === or ? void 0 : or[0]) && void 0 !== Wr ? Wr : "lobby");
      return (0, fW.d)(Zr), (0, mr.useEffect)((() => {
        const rr = (0, Vr.O)((rr => (0, Cr.jsx)(kW, {
            store: xr,
            state: rr
          })), {
            closesOnRespawn: !0
          }),
          Wr = (0, Vr.E)(((rr, Wr) => (0, Cr.jsx)(cW, {
            store: xr,
            actions: rr,
            showing: Wr
          })));
        return () => {
          rr(), Wr()
        }
      }), [xr]), (0, Cr.jsx)(JW, {
        store: xr
      })
    }

    function YW(rr) {
      return (0, Cr.jsxs)(Cr.Fragment, {
        children: [(0, Cr.jsx)(AW, {
          ...rr
        }), (0, Cr.jsx)(TW, {
          ...rr
        }), (0, Cr.jsx)(Yr, {
          ...rr
        })]
      })
    }
    const sW = "BedwarsUi",
      yW = function(rr, Wr, or) {
        let Rr;
        const gr = new qr;
        let Xr = null,
          nr = null;
        return {
          plugins: {
            placeAgainstBeds: (0, Zr.e)()
          },
          onCreate: rr => {
            Rr = rr, document.body.classList.add(sW), nr = (0, dr.e)(Rr), Xr = (0, Vr.P)((0, mr.createElement)(YW, {
              store: gr,
              votes: nr
            }), {
              content: (0, mr.createElement)(br, {
                store: gr,
                variation: or
              })
            })
          },
          onClose: () => {
            var rr, Wr;
            document.body.classList.remove(sW), null === (rr = Xr) || void 0 === rr || rr(), Xr = null, null === (Wr = nr) || void 0 === Wr || Wr.dispose(), nr = null
          },
          onReceivedMessageFromServer: (rr, Wr) => {
            if (gr.Tn(rr, Wr), rr === xr) {
              var or;
              const rr = gr.get("lobby").wire;
              null === (or = nr) || void 0 === or || or.onCards("lobby" === rr[0] ? rr[7] : [])
            }
          },
          onPlayerAltAction: (rr, Wr, or, mr, xr, Vr) => {
            ((rr, Wr) => {
              if (!Wr || "Mesh" !== Rr.getEntityType(Wr)) return;
              const or = Rr.getEntityName(Wr);
              "Upgrades" === or ? Rr.openShop(rr, !1, "Upgrades") : "Items" === or && Rr.openShop(rr, !1, "Recommended")
            })(rr, Vr)
          }
        }
      }
  },
  37459: (rr, Wr, or) => {
    or.d(Wr, {
      c: () => Vr,
      e: () => xr,
      g: () => dr,
      h: () => nr,
      k: () => gr,
      l: () => Zr,
      m: () => Br,
      n: () => Nr,
      q: () => Dr,
      s: () => Sr,
      t: () => Rr,
      u: () => Xr,
      v: () => zr
    });
    var mr = or(423);
    const xr = "bedwarsHud:",
      Vr = ["Coal", "Iron Bar", "Diamond", "Moonstone"];

    function Zr(rr) {
      if ("" !== rr) return {
        "--team": (0, mr.ab)(rr),
        "--teamText": (0, mr.eb)(rr)
      }
    }

    function dr(rr) {
      return `${(0,mr._)(rr)} Bed`
    }

    function Rr(rr) {
      const Wr = /^_?(\w+) Bed$/.exec(rr);
      return Wr ? (0, mr.O)(Wr[1]) : null
    }

    function gr(rr, Wr) {
      return rr(`${xr}team_${Wr}`)
    }

    function Xr(rr, Wr) {
      return [...rr.filter((rr => {
        let [or] = rr;
        return or === Wr
      })), ...rr.filter((rr => {
        let [or] = rr;
        return or !== Wr
      }))]
    }

    function nr(rr, Wr) {
      return rr(`${xr}phase_${Wr}`)
    }

    function Sr(rr) {
      switch (rr) {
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
    const Er = new Set(["armour", "damage", "generator"]);

    function Br(rr, Wr, or) {
      return Er.has(Wr) ? rr(`${xr}upgrade_${Wr}`, {
        level: (0, mr.S)(or)
      }) : rr("alarm" === Wr && or >= 2 ? `${xr}upgrade_recallAlarm` : `${xr}upgrade_${Wr}`)
    }

    function Nr(rr) {
      return rr.chest ? null : Vr.map((Wr => {
        let or = 0;
        for (const xr of rr.player) {
          var mr;
          if ((null === xr || void 0 === xr ? void 0 : xr.name) === Wr) or += null !== (mr = xr.amount) && void 0 !== mr ? mr : 1
        }
        return or
      })).join(",")
    }

    function Ur(rr) {
      return rr.split(",").map(Number)
    }

    function zr(rr, Wr) {
      const or = null === Wr ? void 0 : Ur(Wr);
      return Object.fromEntries(Vr.map(((Wr, mr) => {
        var xr;
        const Vr = rr[Wr],
          Zr = null !== (xr = null === Vr || void 0 === Vr ? void 0 : Vr.amount) && void 0 !== xr ? xr : 0,
          dr = null === Vr || void 0 === Vr ? void 0 : Vr.inventoryAmount;
        return [Wr, or && void 0 !== dr ? Math.max(0, Zr + or[mr] - dr) : Zr]
      })))
    }

    function Dr(rr, Wr) {
      const or = Ur(Wr);
      return Vr.every(((Wr, mr) => {
        var xr;
        return (null === (xr = rr[Wr]) || void 0 === xr ? void 0 : xr.inventoryAmount) === or[mr]
      }))
    }
  },
  63936: (rr, Wr, or) => {
    or.d(Wr, {
      e: () => dr
    });
    var mr = or(423),
      xr = or(40756),
      Vr = or(42503);
    const Zr = ["Leaf Bed", "_Leaf Bed Head", ...mr.Oc.flatMap((rr => [`${rr} Bed`, `_${rr} Bed Head`, `${rr} Strongbed`, `_${rr} Strongbed Head`]))];

    function dr() {
      let rr;
      return {
        onCreate(Wr) {
          rr = Wr
        },
        altVetoBlocks: Zr,
        onPlayerAttemptAltAction(Wr, or, mr, Zr, dr, Rr) {
          var gr;
          if ((0, xr.e)(rr.getMetaInfo(dr).rootName) && !rr.isEntityInteractable(Rr) && (0, Vr.f)(null === (gr = rr.iH(Wr)) || void 0 === gr ? void 0 : gr.typeObj.type)) return "preventAction"
        }
      }
    }
  },
  40756: (rr, Wr, or) => {
    function mr(rr) {
      return rr.includes("Leaf Bed")
    }

    function xr(rr) {
      return / Bed(?: Head)?(?:\||$)/.test(rr) && !mr(rr)
    }

    function Vr(rr) {
      return rr.includes(" Strongbed")
    }

    function Zr(rr) {
      return mr(rr) || xr(rr) || Vr(rr)
    }
    or.d(Wr, {
      e: () => Zr,
      h: () => mr,
      l: () => Vr,
      n: () => xr
    })
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);