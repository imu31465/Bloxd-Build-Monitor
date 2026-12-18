export const id = 297;
export const ids = [297];
export const modules = {
  39107: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      d: () => Se,
      e: () => je,
      h: () => Ze
    });
    var Me = Ne(64),
      qe = Ne(449),
      ye = Ne(4262),
      Ye = Ne(1623),
      te = Ne(1974),
      le = Ne(1874),
      se = Ne(1535),
      Qe = Ne(23),
      xe = Ne(1389),
      Re = Ne(39109),
      Le = Ne(39111),
      me = Ne(39135);
    const he = ["", "postMatch:potgKill", "postMatch:potgDoubleKill", "postMatch:potgTripleKill", "postMatch:potgQuadKill"];

    function ue(ee, Pe) {
      const Ne = 0 === ee.kills ? null : Pe(1 === ee.kills && ee.finalKill ? "postMatch:potgFinalKill" : he[Math.min(ee.kills, he.length - 1)]);
      if (0 === ee.beds) return null !== Ne && void 0 !== Ne ? Ne : "";
      if (null === Ne) return 1 === ee.beds ? Pe("postMatch:potgBedBreak") : Pe("postMatch:potgBedBreaks", {
        count: String(ee.beds)
      });
      const Me = 1 === ee.beds ? Pe("postMatch:potgBedBreakJoined") : Pe("postMatch:potgBedBreaks", {
        count: String(ee.beds)
      });
      return Pe("postMatch:potgKillsAndBeds", {
        kills: Ne,
        beds: Me
      })
    }
    var He = Ne(39142),
      Xe = Ne(1411);
    let de = null;
    const Ve = new Set;

    function Fe() {
      const ee = Ze(),
        Pe = function() {
          const [ee, Pe] = (0, Me.useState)(de);
          return (0, Me.useEffect)((() => {
            const ee = () => {
              Pe(de)
            };
            return Ve.add(ee), ee(), () => {
              Ve.delete(ee)
            }
          }), []), ee
        }(),
        Ne = (0, He.j)(),
        qe = (0, Re.b)(),
        {
          isUiHidden: ye
        } = (0, Qe.m)(["isUiHidden"]);
      return null === ee || Pe === ee.key || Ne || qe || ye ? null : ee
    }

    function Se() {
      const ee = Fe(),
        Pe = function() {
          const {
            isTouchScreen: ee,
            menuStack: Pe
          } = (0, Qe.m)(["isTouchScreen", "menuStack"]);
          return !ee && (0, xe.g)(Pe) && !(0, xe.j)(Pe, qe.k.SHOP) && !(0, xe.j)(Pe, qe.k.WORLD_CODE)
        }(),
        {
          crosshairGameView: Ne
        } = (0, Qe.m)(["crosshairGameView"]);
      return null === ee || !Pe || Ne ? null : (0, Xe.jsx)("div", {
        className: "MatchReplayMenuRow",
        children: (0, Xe.jsx)(je, {
          offer: ee,
          close: () => {
            ! function(ee) {
              de = ee;
              for (const Pe of Ve) Pe()
            }(ee.key)
          }
        })
      })
    }

    function Ze() {
      const ee = (0, ye.j)("matchReplay");
      return null !== ee && (0, Le.e)(ee.key) ? null : ee
    }

    function je(ee) {
      let {
        offer: Pe,
        close: Ne
      } = ee;
      const {
        t: Me
      } = (0, se.D)();
      return (0, Xe.jsxs)(Ye.e, {
        level: 2,
        surface: "hud",
        className: "MatchReplayCard",
        children: [null !== Pe.play && (0, Xe.jsxs)("div", {
          className: "MatchReplayCardText",
          children: [(0, Xe.jsx)("div", {
            className: "MatchReplayCardTitle SmallTextBold",
            children: Me("postMatch:playOfTheGame", {
              name: Pe.play.name
            })
          }), (0, Xe.jsx)("div", {
            className: "MatchReplayCardPlay SmallTextLight",
            children: ue(Pe.play, Me)
          })]
        }), (0, Xe.jsxs)(te.i, {
          className: "MatchReplayCardWatch",
          onClick: () => {
            var ee, Ne;
            (0, Le.k)(Pe.key, null !== (ee = null === (Ne = Pe.play) || void 0 === Ne ? void 0 : Ne.playerEntityId) && void 0 !== ee ? ee : null).catch(me.f)
          },
          analyticsClick: {
            id: "post_match.watch_replay"
          },
          touchPressOn: "pointerup",
          children: [(0, Xe.jsx)(le.b, {
            name: "play"
          }), " ", null !== Pe.play ? Me("postMatch:watch") : Me("postMatch:watchMatch")]
        }), void 0 !== Ne && (0, Xe.jsx)(te.l, {
          className: "MatchReplayCardClose",
          onClick: Ne,
          touchPressOn: "pointerup"
        })]
      })
    }
  },
  42057: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      b: () => Ye
    });
    var Me = Ne(12713),
      qe = Ne(2705),
      ye = Ne(1966);

    function Ye(ee) {
      (0, qe.d)("shotDamageToShow", ee);
      const Pe = (0, Me.j)(ee);
      (0, ye.i)("yourAttackHit", Pe), (0, ye.i)("localGunHitmarker", ee), (0, ye.i)("damagedByOtherPlayer", Pe)
    }
  },
  41988: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      d: () => le
    });
    var Me = Ne(120),
      qe = Ne(23),
      ye = Ne(2705),
      Ye = Ne(1802),
      te = Ne(2028);

    function le() {
      const ee = (0, te.useNavigatePreserveSearch)(),
        {
          gameNameWithVariation: Pe,
          review: Ne
        } = (0, ye.m)("connectedGame");
      return () => {
        Ne ? (0, te.navigateToHomePage)() : (0, Ye.sb)((() => {
          (0, qe.l)("inGameReplay"), ee((0, Me.c)(Pe))
        }), "video_start")
      }
    }
  },
  44637: (ee, Pe, Ne) => {
    function Me(ee) {
      return "CubeBlock" === ee || "SlabBlock" === ee || "StairsBlock" === ee
    }

    function qe(ee) {
      return Me(ee) || "TwoDBlock" === ee
    }
    Ne.d(Pe, {
      b: () => Me,
      f: () => qe
    })
  },
  65892: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      c: () => bP
    });
    var Me = Ne(64);
    const qe = "bedwarsLobby";
    var ye = Ne(4286),
      Ye = Ne(65899),
      te = Ne(1373),
      le = Ne.n(te),
      se = Ne(449),
      Qe = Ne(437),
      xe = Ne(738),
      Re = Ne(1381),
      Le = Ne(12851),
      me = Ne(2705),
      he = Ne(1874),
      ue = Ne(2610),
      He = Ne(1974),
      Xe = Ne(1535),
      de = Ne(65905),
      Ve = Ne(65913),
      Fe = Ne(2814),
      Se = Ne(42015),
      Ze = Ne(65917),
      je = Ne(38947),
      Ke = Ne(1411);
    const ze = "bedwarsOverlays:",
      We = {
        void: `${ze}diedVoid`,
        fall: `${ze}diedFall`,
        mob: `${ze}diedMob`,
        other: "respawnPage:youDied"
      };

    function ke(ee, Pe) {
      return ee(We["player" === Pe ? "other" : Pe])
    }

    function De(ee, Pe) {
      const [, Ne, Me, qe, ye] = Pe;
      return "spectated" === Ne ? "" === qe ? ee(`${ze}matchOver`) : ee(`${ze}teamWins`, {
        team: (0, je.l)(ee, qe)
      }) : "win" === Ne ? ee(`${ze}victory`) : 0 === Me || ye.length <= 2 ? ee(`${ze}defeat`) : ee(`${ze}placeTitle`, {
        place: String(Me)
      })
    }

    function Je(ee) {
      var Pe;
      const Ne = null === (Pe = (0, Ze.f)(ee, "hud").wire) || void 0 === Pe ? void 0 : Pe[0],
        {
          wire: Me,
          lobbyAt: qe
        } = (0, Ze.f)(ee, "roundEnd"),
        ye = (0, Se.j)(qe) > 0;
      return "ended" === Ne && "roundEnd" === Me[0] && "spectated" !== Me[1] && ye ? Me : null
    }

    function ve(ee) {
      let {
        result: Pe
      } = ee;
      const {
        t: Ne
      } = (0, Xe.D)(), Me = Pe[3];
      return (0, Ke.jsxs)("div", {
        className: le()("BedwarsResultHeading", {
          Won: "win" === Pe[1]
        }),
        children: [(0, Ke.jsx)("div", {
          className: "BedwarsResultHeadingTitle FullyFancyText",
          children: De(Ne, Pe)
        }), "" !== Me && (0, Ke.jsx)("div", {
          className: "BedwarsResultHeadingWinner SmallTextBold",
          style: (0, je.m)(Me),
          children: Ne(`${ze}teamWins`, {
            team: (0, je.l)(Ne, Me)
          })
        })]
      })
    }

    function pe(ee) {
      let {
        team: Pe,
        gone: Ne = !1
      } = ee;
      return (0, Ke.jsx)("span", {
        className: le()("BedwarsBedIcon", {
          Gone: Ne
        }),
        children: (0, Ke.jsx)(Fe.c, {
          itemName: (0, je.j)(Pe),
          amount: 0
        })
      })
    }

    function Ae(ee) {
      var Pe;
      let {
        store: Ne,
        titleKey: Me
      } = ee;
      const {
        t: qe
      } = (0, Xe.D)(), Ye = (0, Ze.f)(Ne, "leaderboard"), te = (0, Ze.f)(Ne, "spectators"), Qe = (0, Ve.l)(), [, xe = "", me = "", ue = "", , Fe = []] = null !== (Pe = (0, Ze.f)(Ne, "hud").wire) && void 0 !== Pe ? Pe : [], Se = Fe.filter((ee => ee[3] > 0)), We = (0, je.D)(Se, ue);
      return (0, Ke.jsx)(de.h, {
        titleId: "bedwarsBoardTitle",
        title: qe(`${ze}${Me}`),
        className: le()("BedwarsBoard", {
          BedwarsBoardCols3: Ue(Fe.length)
        }),
        leading: (0, Ke.jsxs)(He.R, {
          className: "BedwarsBoardLeave",
          onClick: () => {
            (0, Le.b)()
          },
          children: [(0, Ke.jsx)(he.b, {
            name: "arrow-left"
          }), " ", qe(`${ze}leave`)]
        }),
        meta: (0, Ke.jsxs)(Ke.Fragment, {
          children: [xe && (0, Ke.jsx)("span", {
            children: xe
          }), me && (0, Ke.jsx)("span", {
            className: "BedwarsBoardMutation",
            children: me
          })]
        }),
        footer: (0, Ke.jsxs)(Ke.Fragment, {
          children: [(0, Ke.jsx)("span", {
            className: "BedwarsBoardWatching",
            children: te.length > 0 && (0, Ke.jsxs)(Ke.Fragment, {
              children: [(0, Ke.jsx)(he.b, {
                name: "eye"
              }), " ", qe(`${ze}watching`, {
                count: te.length
              }), " ", (0, Ke.jsx)("span", {
                className: "BedwarsBoardWatchingNames",
                children: te.map(Qe).join(", ")
              })]
            })
          }), (0, Ke.jsx)(He.e, {
            onClick: () => {
              (0, ye.n)(), Re.h.openPage(se.k.LOBBY_LEADERBOARD)
            },
            children: qe(`${ze}lobbyAndPlayers`)
          })]
        }),
        children: We.map((ee => (0, Ke.jsx)(ne, {
          team: ee,
          mine: ee[0] === ue,
          rows: Ye.filter((Pe => Pe[2] === ee[0]))
        }, ee[0])))
      })
    }

    function ne(ee) {
      let {
        team: [Pe, Ne, Me, , qe],
        mine: ye,
        rows: Ye
      } = ee;
      const {
        t: te
      } = (0, Xe.D)(), se = (0, Ve.l)(), Qe = (0, Ve.g)(), xe = (0, me.m)("lobbyLeaderboardRows"), Re = (0, me.m)("players"), Le = [{
        key: "name",
        header: (0, Ke.jsxs)("span", {
          className: "MatchBoardTeam",
          children: [(0, Ke.jsxs)("span", {
            className: "BedwarsBoardTeamName",
            children: [(0, Ke.jsx)(pe, {
              team: Pe,
              gone: "gone" === Ne
            }), (0, je.l)(te, Pe), ye && (0, Ke.jsxs)("span", {
              className: "MatchBoardYou",
              children: [" \xb7 ", te(`${ze}you`)]
            })]
          }), (0, Ke.jsxs)("span", {
            className: "BedwarsBoardBed",
            children: ["gone" !== Ne && (0, Ke.jsxs)(Ke.Fragment, {
              children: [(0, Ke.jsx)(he.b, {
                name: "check"
              }), " ", te(`${ze}bed`)]
            }), "gone" === Ne && !qe && te(`${ze}alive`, {
              players: String(Me)
            }), "gone" === Ne && qe && te(`${ze}out`)]
          })]
        })
      }, {
        key: "kills",
        header: (0, Ke.jsx)("abbr", {
          title: te(`${ze}kills`),
          children: te(`${ze}killsShort`)
        })
      }, {
        key: "finalKills",
        header: (0, Ke.jsx)("abbr", {
          title: te(`${ze}finalKills`),
          children: te(`${ze}finalKillsShort`)
        })
      }, {
        key: "beds",
        header: (0, Ke.jsx)("abbr", {
          title: te(`${ze}bedsBroken`),
          children: te(`${ze}bedsShort`)
        })
      }];
      return (0, Ke.jsx)(de.e, {
        card: !0,
        className: le()("BedwarsBoardCard", {
          Mine: ye
        }),
        columns: Le,
        teamStyle: (0, je.m)(Pe),
        rows: Ye,
        getRowKey: ee => ee[0],
        renderRow: ee => {
          let [Pe, Ne, , Me, qe, ye, Ye] = ee;
          return (0, Ke.jsx)(de.c, {
            playerId: Pe,
            name: we(Re.byId[Pe], se(Ne)),
            mine: Pe === Qe,
            dead: "alive" !== Ye,
            note: Ee(xe[Pe]),
            values: [Me, qe, ye]
          })
        }
      })
    }

    function Ue(ee) {
      return 3 === ee || 5 === ee || 6 === ee
    }

    function we(ee, Pe) {
      var Ne;
      if ((null === ee || void 0 === ee ? void 0 : ee.name) !== Pe) return Pe;
      const Me = null === (Ne = ee.cosmetics) || void 0 === Ne ? void 0 : Ne.nameColour;
      return (0, Ke.jsx)(ue.b, {
        text: (0, Qe.l)(ee.ranks, Pe, Me === xe.c ? void 0 : Me)
      })
    }

    function Ee(ee) {
      var Pe, Ne;
      const Me = null === ee || void 0 === ee || null === (Pe = ee.values) || void 0 === Pe ? void 0 : Pe.rank,
        qe = null === ee || void 0 === ee || null === (Ne = ee.values) || void 0 === Ne ? void 0 : Ne.mmrDisplay;
      return void 0 === Me || void 0 === qe ? null : (0, Ke.jsxs)(Ke.Fragment, {
        children: [(0, Ke.jsx)(ue.b, {
          text: Me
        }), " \xb7 ", (0, Ke.jsx)(ue.b, {
          text: qe
        })]
      })
    }
    var Te = Ne(65923);
    const oe = ["bedDestroyed", "teamEliminated", "upgrade", "alarm", "death"];

    function ge(ee) {
      return `bedwars:${ee}`
    }
    class Ge extends Ze.c {
      constructor() {
        super(ge, {
          hud: {
            wire: null,
            scheduleAt: [],
            shrinkAt: 0,
            matchEventAt: 0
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
      qR(ee, Pe) {
        switch (ee) {
          case "bedwarsHud":
            return this.receiveHud(Pe), !0;
          case qe: {
            const ee = Pe;
            return this.set("lobby", {
              wire: ee,
              startsAt: "lobby" === ee[0] ? (0, Te.b)(ee[2], this.get("lobby").startsAt) : 0
            }), !0
          }
          case "bedwarsRoundEnd": {
            const ee = Pe;
            return this.set("roundEnd", {
              wire: ee,
              lobbyAt: "roundEnd" === ee[0] ? performance.now() + ee[9] : 0
            }), !0
          }
          case "bedwarsLeaderboard": {
            const [ee, Ne] = Pe;
            return this.set("leaderboard", ee), this.set("spectators", Ne), !0
          }
          case "bedwarsEvent":
            return this.receiveEvent(Pe), !0;
          default:
            return !1
        }
      }
      receiveHud(ee) {
        var Pe, Ne;
        const Me = this.get("hud"),
          qe = (null === (Pe = Me.wire) || void 0 === Pe ? void 0 : Pe[0]) === ee[0];
        if (Me.wire && !qe && "lobby" === ee[0]) {
          for (const ee of oe) this.set(ee, null);
          this.set("eliminations", [])
        }
        const ye = new Map(qe && Me.wire ? Me.wire[6].map(((ee, Pe) => {
            let [Ne] = ee;
            return [Ne, Me.scheduleAt[Pe]]
          })) : []),
          [Ye, te] = ee[7],
          le = ee[8],
          se = qe ? null === (Ne = Me.wire) || void 0 === Ne ? void 0 : Ne[8] : null,
          Qe = null !== le && (null === se || void 0 === se ? void 0 : se[0]) === le[0] && se[1] === le[1];
        this.set("hud", {
          wire: ee,
          scheduleAt: ee[6].map((ee => {
            var Pe;
            let [Ne, Me] = ee;
            return (0, Te.b)(Me, null !== (Pe = ye.get(Ne)) && void 0 !== Pe ? Pe : 0)
          })),
          shrinkAt: "scheduled" === Ye ? (0, Te.b)(te, Me.shrinkAt) : 0,
          matchEventAt: null === le ? 0 : (0, Te.b)(le[2], Qe ? Me.matchEventAt : 0)
        })
      }
      receiveEvent(ee) {
        switch (ee[0]) {
          case "finalKill":
            this.set("finalKills", [...this.get("finalKills").slice(-11), this.entry(ee)]);
            break;
          case "bedDestroyed":
            this.set("bedDestroyed", this.entry(ee));
            break;
          case "teamEliminated": {
            const Pe = this.entry(ee);
            this.set("teamEliminated", Pe), this.set("eliminations", [...this.get("eliminations"), Pe]);
            break
          }
          case "upgrade":
            this.set("upgrade", this.entry(ee));
            break;
          case "alarm":
            this.set("alarm", this.entry(ee));
            break;
          case "death":
            this.set("death", this.entry(ee))
        }
      }
    }
    var re = Ne(65928),
      Be = Ne(65935),
      Ce = Ne(65956);

    function fe(ee) {
      let {
        store: Pe,
        votes: Ne,
        mode: Me
      } = ee;
      const qe = (0, Ze.f)(Pe, "lobby");
      if ("lobby" !== qe.wire[0]) return null;
      const ye = qe.wire;
      return (0, Ke.jsx)(re.b, {
        status: (0, Ke.jsx)(Ie, {
          wire: ye,
          startsAt: qe.startsAt
        }),
        cards: ye[7].length > 0 && (0, Ke.jsx)(Ce.d, {
          maps: ye[7],
          myVoteWeight: ye[8],
          mapAdd: ye[9],
          votes: Ne,
          imageDir: Me.mapImageDir,
          className: "BedwarsVoteStrip",
          mutationLabel: ee => "" === ee ? null : ee
        })
      })
    }
    const Ie = (0, Me.memo)((function(ee) {
      let {
        wire: Pe,
        startsAt: Ne
      } = ee;
      const [, Me, , qe, ye, Ye, te] = Pe, {
        t: le
      } = (0, Xe.D)();
      return (0, Ke.jsxs)(Be.k, {
        waiting: "waiting" === Me,
        startsAt: Ne,
        children: [Ye.length > 0 && (0, Ke.jsxs)("span", {
          className: "BedwarsLobbyTeams",
          children: [(0, Ke.jsx)("span", {
            className: "BedwarsLobbyPads",
            children: Ye.map((ee => {
              let [Pe, Ne, Me] = ee;
              return (0, Ke.jsx)(Be.d, {
                className: "BedwarsLobbyPad",
                label: te === Pe ? (0, je.l)(le, Pe) : void 0,
                title: (0, je.l)(le, Pe),
                count: Ne,
                cap: Me,
                mine: te === Pe,
                style: (0, je.m)(Pe)
              }, Pe)
            }))
          }), (0, Ke.jsx)(Be.m, {
            onPad: "" !== te
          })]
        }), 0 === Ye.length && (0, Ke.jsx)(Be.g, {
          count: qe,
          max: ye
        })]
      })
    }));
    var ie = Ne(1966),
      Oe = Ne(41820),
      ce = Ne(23),
      ae = Ne(2793),
      be = Ne(1623),
      eP = Ne(42034),
      PP = Ne(1449),
      NP = Ne(1159),
      MP = Ne(65964),
      qP = Ne(65942),
      yP = Ne(65967);

    function YP(ee) {
      let {
        moments: Pe
      } = ee;
      const {
        t: Ne
      } = (0, Xe.D)(), {
        isTouchScreen: Me
      } = (0, ce.m)(["isTouchScreen"]), {
        bedLost: qe,
        stamp: ye
      } = Pe;
      return (0, Ke.jsxs)(Ke.Fragment, {
        children: [null !== qe && (0, Ke.jsx)("div", {
          className: "BedwarsBedLostEdge"
        }, qe), null !== ye && (0, Ke.jsx)(yP.d, {
          place: Me ? "BelowCrosshair" : "OverHotbar",
          children: (0, Ke.jsxs)("div", {
            className: "BedwarsFinalKillStamp",
            children: [(0, Ke.jsxs)(be.e, {
              as: "b",
              level: 3,
              className: "BedwarsFinalKillLabel SmallTextBold",
              children: [(0, Ke.jsx)(he.b, {
                name: "skull"
              }), Ne(`${je.i}finalKill`)]
            }), (0, Ke.jsx)("span", {
              className: "SmallTextBold",
              children: ye.victimName
            })]
          }, ye.id)
        })]
      })
    }

    function tP(ee) {
      let {
        myTeam: Pe
      } = ee;
      const {
        t: Ne
      } = (0, Xe.D)();
      return (0, Ke.jsxs)("div", {
        className: "BedwarsBedLostBanner",
        children: [(0, Ke.jsxs)("div", {
          className: "BedwarsBedLostTitle FullyFancyText",
          children: [(0, Ke.jsx)("span", {
            className: "BedwarsBedLostItem",
            children: (0, Ke.jsx)(Fe.c, {
              itemName: (0, je.j)(Pe),
              amount: 0
            })
          }), Ne(`${je.i}yourBedDestroyed`)]
        }), (0, Ke.jsx)("div", {
          className: "BedwarsBedLostSub SmallTextBold",
          children: Ne(`${je.i}noMoreRespawns`)
        })]
      })
    }

    function lP(ee) {
      let {
        hud: Pe,
        wire: Ne,
        moments: qe,
        matchEvents: ye,
        onToastsUnder: Ye
      } = ee;
      const [te, se] = (0, Me.useState)(null), [Qe, xe] = (0, Me.useState)(null), {
        top: Re
      } = (0, eP.E)(Qe, te), {
        isTouchScreen: Le
      } = (0, ce.m)(["isTouchScreen"]), me = (0, NP.l)(PP.k) && Le;
      (0, MP.c)(Qe, Re), (0, qP.e)(Qe, Re, Ye);
      const [, , , he, , ue, He, Xe, de] = Ne, Ve = null !== qe.toast && (0, Ke.jsx)(mP, {
        toast: qe.toast
      }, `toast-${qe.toast.id}`), Fe = "scheduled" === Xe[0] && (0 === He.length || Pe.shrinkAt < Pe.scheduleAt[0]);
      return (0, Ke.jsxs)("div", {
        ref: se,
        className: "BedwarsTopHud",
        style: null === Re ? void 0 : {
          top: Re
        },
        children: [(0, Ke.jsxs)("div", {
          ref: xe,
          className: "BedwarsTopStatus",
          children: [(0, Ke.jsx)("div", {
            className: "BedwarsTeamStrip",
            children: (0, je.D)(ue, he).map((ee => (0, Ke.jsx)(sP, {
              team: ee,
              mine: ee[0] === he,
              flashing: qe.flashes.has(ee[0])
            }, ee[0])))
          }), (0, Ke.jsxs)("div", {
            className: le()("BedwarsPhaseRow", {
              Events: ye
            }),
            children: [He.length > 0 && !Fe && (0, Ke.jsx)(QP, {
              phase: He[0][0],
              endsAt: Pe.scheduleAt[0]
            }), "collapsing" === Xe[0] && (0, Ke.jsx)(RP, {
              endsAt: 0
            }), Fe && (0, Ke.jsx)(RP, {
              endsAt: Pe.shrinkAt
            }), null !== de && (0, Ke.jsx)(xP, {
              matchEvent: de,
              endsAt: Pe.matchEventAt
            })]
          }), me && (0, Ke.jsxs)("div", {
            className: "BedwarsToastSlot",
            children: [(0, Ke.jsx)(mP, {
              toast: LP,
              sizer: !0
            }), Ve]
          })]
        }), null !== qe.bedLost && (0, Ke.jsx)(tP, {
          myTeam: he
        }, `bed-${qe.bedLost}`), !me && Ve]
      })
    }

    function sP(ee) {
      let {
        team: Pe,
        mine: Ne,
        flashing: Me
      } = ee;
      const {
        t: qe
      } = (0, Xe.D)(), {
        isTouchScreen: ye
      } = (0, ce.m)(["isTouchScreen"]), [Ye, te, se, Qe, xe] = Pe, Re = "gone" !== te;
      return (0, Ke.jsxs)(be.e, {
        level: 3,
        className: le()("BedwarsTeamChip", {
          Mine: Ne,
          Out: xe,
          NoBed: !Re && !xe,
          Flash: Me
        }),
        style: (0, je.m)(Ye),
        children: [xe && (0, Ke.jsx)(he.b, {
          name: "xmark",
          className: "BedwarsTeamChipX"
        }), !xe && Re && (0, Ke.jsx)("span", {
          className: "BedwarsTeamChipBed",
          children: (0, Ke.jsx)(Fe.c, {
            itemName: (0, je.j)(Ye),
            amount: 0
          })
        }), !xe && !Re && (0, Ke.jsx)("span", {
          className: "BedwarsTeamChipCount",
          children: se
        }), !xe && Qe > 1 && (0, Ke.jsx)("span", {
          className: "BedwarsTeamChipPips",
          children: Array.from({
            length: Qe
          }, ((ee, Pe) => (0, Ke.jsx)("i", {
            className: le()({
              On: Pe < se
            })
          }, Pe)))
        }), Ne && !ye && (0, Ke.jsx)("span", {
          className: "BedwarsYouTag",
          children: qe(`${je.i}you`)
        })]
      })
    }

    function QP(ee) {
      let {
        phase: Pe,
        endsAt: Ne
      } = ee;
      const {
        t: Me
      } = (0, Xe.D)(), qe = (0, Se.j)(Ne), ye = (0, je.A)(Pe);
      return (0, Ke.jsxs)(be.e, {
        level: 3,
        surface: "hud",
        className: le()("BedwarsPhaseChip SmallTextBold", {
          Red: "bedsGone" === Pe,
          Pulse: qe <= 10
        }),
        children: [null !== ye && (0, Ke.jsx)("span", {
          className: "BedwarsPhaseItem",
          children: (0, Ke.jsx)(Fe.c, {
            itemName: ye,
            amount: 0
          })
        }), null === ye && (0, Ke.jsx)(he.b, {
          name: (0, je.w)(Pe),
          className: "BedwarsPhaseIcon"
        }), (0, Ke.jsx)("span", {
          children: (0, je.k)(Me, Pe)
        }), (0, Ke.jsx)("b", {
          children: (0, Se.d)(qe)
        })]
      })
    }

    function xP(ee) {
      let {
        matchEvent: Pe,
        endsAt: Ne
      } = ee;
      const {
        t: Me
      } = (0, Xe.D)(), qe = (0, Se.j)(Ne), [ye, Ye, , te, se] = Pe, Qe = Me(`${je.i}matchEvent_${ye}`), xe = "running" === Ye;
      return (0, Ke.jsxs)(be.e, {
        level: 3,
        surface: "hud",
        className: le()("BedwarsPhaseChip BedwarsEventChip SmallTextBold", {
          Pulse: !xe && qe <= 10
        }),
        style: {
          "--event": se
        },
        children: [(0, Ke.jsx)("span", {
          className: "BedwarsEventIcon",
          children: (0, Ke.jsx)(ae.e, {
            icon: te,
            style: {
              color: se,
              fontSize: "1em"
            }
          })
        }), !xe && (0, Ke.jsx)("span", {
          children: Me(`${je.i}matchEventIn`, {
            name: Qe
          })
        }), xe && (0, Ke.jsxs)(Ke.Fragment, {
          children: [(0, Ke.jsx)("span", {
            className: "BedwarsEventName",
            children: Qe
          }), (0, Ke.jsx)(he.b, {
            name: "shield-halved",
            className: "BedwarsEventSafeIcon"
          }), (0, Ke.jsx)("span", {
            className: "BedwarsEventSafe",
            children: Me(`${je.i}bedsSafe`)
          })]
        }), (0, Ke.jsx)("b", {
          children: (0, Se.d)(qe)
        })]
      })
    }

    function RP(ee) {
      let {
        endsAt: Pe
      } = ee;
      const {
        t: Ne
      } = (0, Xe.D)(), Me = (0, Se.j)(Pe);
      return (0, Ke.jsxs)(be.e, {
        level: 3,
        surface: "hud",
        className: le()("BedwarsPhaseChip Red SmallTextBold", {
          Pulse: 0 !== Pe && Me <= 10
        }),
        children: [(0, Ke.jsx)(he.b, {
          name: "triangle-exclamation",
          className: "BedwarsPhaseIcon"
        }), (0, Ke.jsx)("span", {
          children: Ne(0 === Pe ? `${je.i}arenaCollapsing` : `${je.i}arenaCollapse`)
        }), 0 !== Pe && (0, Ke.jsx)("b", {
          children: (0, Se.d)(Me)
        })]
      })
    }
    const LP = {
      id: 0,
      at: 0,
      accent: {
        tone: "Red"
      },
      iconItem: (0, je.j)("Red"),
      title: "\xa0",
      sub: ""
    };

    function mP(ee) {
      let {
        toast: Pe,
        sizer: Ne = !1
      } = ee;
      const {
        accent: Me,
        iconItem: qe,
        icon: ye = "arrow-up",
        title: Ye,
        sub: te
      } = Pe, se = "team" in Me ? Me.team : null;
      return (0, Ke.jsxs)(be.e, {
        level: 3,
        surface: "hud",
        className: le()("BedwarsToast SmallTextBold", "tone" in Me ? Me.tone : "Team", {
          BedwarsToastSizer: Ne
        }),
        style: null === se ? void 0 : (0, je.m)(se),
        "aria-hidden": Ne || void 0,
        children: [null !== qe && (0, Ke.jsx)("span", {
          className: "BedwarsToastItem",
          children: (0, Ke.jsx)(Fe.c, {
            itemName: qe,
            amount: 0
          })
        }), null === qe && (0, Ke.jsx)(he.b, {
          name: ye,
          className: "BedwarsToastIcon"
        }), (0, Ke.jsx)("span", {
          className: "BedwarsToastTitle",
          children: Ye
        }), "" !== te && (0, Ke.jsx)("span", {
          className: "BedwarsToastSub",
          children: te
        })]
      })
    }
    var hP = Ne(1389),
      uP = Ne(4262),
      HP = Ne(41984),
      XP = Ne(65973);
    const dP = "BedwarsWalletAboveBars";
    let VP = 1;

    function FP() {
      const ee = (0, uP.j)("currencyAmounts");
      return ee ? (0, Ke.jsx)(HP.f, {
        placement: "statBars",
        children: (0, Ke.jsx)(SP, {
          currencies: ee
        })
      }) : null
    }

    function SP(ee) {
      let {
        currencies: Pe
      } = ee;
      const [Ne, qe] = (0, Me.useState)(null), [ye, Ye] = (0, Me.useState)(null), te = function(ee, Pe) {
        const [Ne, qe] = (0, Me.useState)(!1);
        return (0, Me.useLayoutEffect)((() => {
          const Ne = null === ee || void 0 === ee ? void 0 : ee.closest(".BottomScreenStatBarList");
          if (!ee || !Pe || !Ne) return;
          const Me = () => {
            const Me = Ne.getBoundingClientRect(),
              ye = Ne.querySelector(".BottomScreenStatBarWrapper"),
              Ye = Me.left + Pe.getBoundingClientRect().width,
              te = ye ? ye.getBoundingClientRect().left - 8 : Me.right;
            qe(te - Ye < ee.scrollWidth)
          };
          Me();
          const ye = new ResizeObserver(Me);
          ye.observe(Ne), ye.observe(ee), ye.observe(Pe);
          const Ye = new MutationObserver(Me);
          return Ye.observe(Ne, {
            childList: !0
          }), () => {
            ye.disconnect(), Ye.disconnect()
          }
        }), [ee, Pe]), (0, Me.useEffect)((() => (document.body.classList.toggle(dP, Ne), () => {
          document.body.classList.remove(dP)
        })), [Ne]), Ne
      }(Ne, ye), Qe = function(ee) {
        const Pe = (0, me.i)("inventory", je.u),
          Ne = (0, Me.useRef)(!1);
        null === Pe ? Ne.current = !1 : !Ne.current && (0, je.v)(ee, Pe) && (Ne.current = !0);
        const qe = Ne.current ? Pe : null;
        return (0, Me.useMemo)((() => (0, je.E)(ee, qe)), [ee, qe])
      }(Pe), xe = function(ee) {
        var Pe, Ne;
        const qe = (0, hP.j)((0, Re.n)(), se.k.SHOP),
          [ye, Ye] = (0, Me.useState)([]),
          te = (0, Me.useRef)({}),
          le = (0, Me.useRef)({}),
          Qe = (0, Me.useRef)(0);
        (0, Me.useEffect)((() => {
          let Pe = !1;
          for (const Me of je.e) {
            const ye = ee[Me],
              Ye = te.current[Me];
            var Ne;
            if (te.current[Me] = ye, void 0 !== Ye && ye > Ye && !qe) le.current[Me] = (null !== (Ne = le.current[Me]) && void 0 !== Ne ? Ne : 0) + ye - Ye, Pe = !0
          }
          Pe && (window.clearTimeout(Qe.current), Qe.current = window.setTimeout((() => {
            const ee = performance.now(),
              Pe = je.e.flatMap((Pe => {
                var Ne;
                const Me = null !== (Ne = le.current[Pe]) && void 0 !== Ne ? Ne : 0;
                return Me > 0 ? [{
                  id: VP++,
                  currency: Pe,
                  amount: Me,
                  until: ee + 1200
                }] : []
              }));
            le.current = {}, Ye((Ne => [...Ne.filter((Pe => {
              let {
                until: Ne
              } = Pe;
              return Ne > ee
            })), ...Pe]))
          }), 600))
        }), [ee, qe]), (0, Me.useEffect)((() => () => {
          window.clearTimeout(Qe.current)
        }), []);
        const xe = performance.now(),
          Le = ye.filter((ee => {
            let {
              until: Pe
            } = ee;
            return Pe > xe
          }));
        return (0, XP.c)(null !== (Pe = null === (Ne = Le[0]) || void 0 === Ne ? void 0 : Ne.until) && void 0 !== Pe ? Pe : 0), Le
      }((0, Me.useMemo)((() => (0, je.E)(Pe, null)), [Pe]));
      return (0, Ke.jsxs)(Ke.Fragment, {
        children: [(0, Ke.jsx)("span", {
          ref: Ye,
          className: "BedwarsWalletReach"
        }), (0, Ke.jsx)("div", {
          ref: qe,
          className: le()("BedwarsWallet", {
            AboveBars: te
          }),
          children: je.e.map((ee => {
            const Pe = Qe[ee];
            return (0, Ke.jsxs)(be.e, {
              level: 3,
              surface: "hud",
              className: le()("BedwarsWalletChip", {
                Zero: 0 === Pe
              }),
              children: [(0, Ke.jsx)("span", {
                className: "BedwarsWalletIcon",
                children: (0, Ke.jsx)(Fe.c, {
                  itemName: ee,
                  amount: 0
                })
              }), (0, Ke.jsx)("span", {
                className: "BedwarsWalletAmount SmallTextBold",
                children: Pe
              }), xe.filter((Pe => Pe.currency === ee)).map((ee => (0, Ke.jsx)("span", {
                className: "BedwarsWalletFloater SmallTextBold",
                children: `+${ee.amount}`
              }, ee.id)))]
            }, ee)
          }))
        })]
      })
    }
    var ZP = Ne(42057),
      jP = Ne(65979);
    const KP = {
      shown: null,
      waiting: []
    };

    function zP(ee) {
      if (ee.length <= 4) return ee;
      const Pe = ee.reduce(((ee, Pe) => Pe.at < ee.at ? Pe : ee));
      return ee.filter((ee => ee !== Pe))
    }
    let WP = 1;

    function kP(ee, Pe) {
      var Ne, qe;
      const {
        t: ye
      } = (0, Xe.D)(), Ye = (0, Ve.l)(), te = (0, Ve.g)(), [le, se] = (0, Me.useState)(KP), Qe = (0, Me.useRef)(0), xe = (0, Me.useRef)(0);
      (0, Me.useEffect)((() => {
        if (Pe) return () => {
          xe.current = performance.now()
        }
      }), [Pe]);
      const [, Re] = (0, Me.useReducer)((ee => ee + 1), 0), [Le, he] = (0, Me.useState)(new Map), [ue, He] = (0, Me.useState)(null), [de, Fe] = (0, Me.useState)(null), Se = (0, Me.useRef)(null);
      Se.current ??= DP(ee.get("hud"));
      const Ze = ee => {
        const Pe = performance.now();
        se((Ne => function(ee, Pe) {
          return {
            ...ee,
            waiting: zP([...ee.waiting, Pe])
          }
        }(Ne, {
          ...ee,
          id: WP++,
          at: Pe
        })))
      };
      (0, ZP.b)((() => {
        const ee = performance.now(),
          Pe = Qe.current <= ee;
        Qe.current = ee + 4e3, Pe && Re()
      }));
      const Ke = ee => {
          he((Pe => new Map(Pe).set(ee, performance.now() + 1600)))
        },
        We = (0, Me.useRef)(null);
      (0, me.d)("localPlayerAliveSet", (Pe => {
        var Ne;
        if (!Pe) return void(We.current ??= performance.now());
        const Me = ee.get("death"),
          qe = We.current;
        if (We.current = null, null === qe || !Me || !(0, jP.d)(Me.at, qe)) return;
        const [, te, le, xe, Re, Le, , , me] = Me.wire;
        if (me || "match" !== (null === (Ne = ee.get("hud").wire) || void 0 === Ne ? void 0 : Ne[0])) return;
        const he = "player" === te && "" !== le,
          ue = {
            id: WP++,
            at: performance.now(),
            accent: he ? {
              team: Re
            } : {
              tone: "Red"
            },
            iconItem: he && "" !== Le ? Le : null,
            icon: "skull",
            title: he ? ye("respawnPage:killedBy", {
              name: Ye(xe)
            }) : ke(ye, te),
            sub: he ? Le : "" === xe ? "" : ye(`${ze}lastHitBy`, {
              name: Ye(xe)
            })
          };
        Qe.current = 0, se((ee => function(ee, Pe) {
          return {
            shown: {
              toast: Pe,
              until: Pe.at + 3e3
            },
            waiting: ee.waiting
          }
        }(ee, ue)))
      })), (0, ie.i)(ge("bedDestroyed"), (ee => {
        if (!ee) return;
        const [, Pe, Ne, , Me, , qe] = ee.wire;
        qe ? He({
          until: performance.now() + 2500,
          value: ee.seq
        }) : (Ke(Pe), "phase" !== Ne && Ze({
          accent: {
            team: Pe
          },
          iconItem: (0, je.j)(Pe),
          title: ye(`${je.i}bedDestroyed`, {
            team: (0, je.l)(ye, Pe)
          }),
          sub: "" === Me ? "" : ye(`${je.i}byPlayer`, {
            name: Ye(Me)
          })
        }))
      })), (0, ie.i)(ge("teamEliminated"), (Pe => {
        var Ne;
        const Me = null === (Ne = ee.get("hud").wire) || void 0 === Ne ? void 0 : Ne[3];
        if (!Pe || Pe.wire[1] === Me) return;
        const qe = Pe.wire[1];
        Ke(qe), Ze({
          accent: {
            team: qe
          },
          iconItem: (0, je.j)(qe),
          title: ye(`${je.i}teamEliminated`, {
            team: (0, je.l)(ye, qe)
          }),
          sub: ""
        })
      })), (0, ie.i)(ge("finalKills"), (ee => {
        const Pe = ee.at(-1);
        Pe && Pe.wire[1] === te && Fe({
          until: performance.now() + 1800,
          value: {
            id: Pe.seq,
            victimName: Ye(Pe.wire[5])
          }
        })
      })), (0, ie.i)(ge("upgrade"), (ee => {
        if (!ee) return;
        const [, Pe, Ne, Me, qe] = ee.wire;
        if (Pe === te) return;
        const le = (0, je.q)(ye, Me, qe);
        Ze({
          accent: {
            tone: "Cyan"
          },
          iconItem: null,
          title: "" === Pe ? ye(`${je.i}upgradeFree`, {
            upgrade: le
          }) : ye(`${je.i}upgradeBought`, {
            name: Ye(Ne),
            upgrade: le
          }),
          sub: ""
        })
      })), (0, ie.i)(ge("hud"), (ee => {
        var Pe;
        const Ne = DP(ee),
          Me = performance.now();
        if ("match" === (null === (Pe = ee.wire) || void 0 === Pe ? void 0 : Pe[0]))
          for (const [Ye, te] of null !== (qe = Se.current) && void 0 !== qe ? qe : []) {
            var qe;
            !Ne.has(Ye) && te <= Me + 2e3 && Ze({
              accent: {
                tone: "bedsGone" === Ye ? "Red" : "Cyan"
              },
              iconItem: (0, je.A)(Ye),
              title: (0, je.k)(ye, Ye),
              sub: ye(`${je.i}phaseReached_${Ye}`)
            })
          }
        Se.current = Ne
      }));
      const De = performance.now(),
        Je = Qe.current > De,
        ve = Je || Pe,
        {
          shown: pe
        } = le,
        Ae = null !== pe && pe.until > De;
      (0, Me.useEffect)((() => {
        const ee = performance.now();
        se((Ne => function(ee, Pe, Ne) {
          const {
            shown: Me,
            waiting: qe
          } = ee, ye = null !== Me && Me.until > Pe;
          if (Ne > Pe) return ye ? {
            shown: null,
            waiting: zP([Me.toast, ...qe])
          } : ee;
          if (ye) return ee;
          const Ye = qe.filter((ee => {
            let {
              at: Me
            } = ee;
            return Pe - Math.max(Me, Ne) < 15e3
          }));
          if (0 === Ye.length) return null === Me && 0 === qe.length ? ee : KP;
          const [te, ...le] = Ye;
          return {
            shown: {
              toast: te,
              until: Pe + (le.length > 0 ? 2e3 : 3e3)
            },
            waiting: le
          }
        }(Ne, ee, Pe ? 1 / 0 : Math.max(Qe.current, xe.current))))
      }), [le, Ae, Je, Pe]);
      const ne = new Map([...Le].filter((ee => {
          let [, Pe] = ee;
          return Pe > De
        }))),
        Ue = [Ae ? pe.until : 0, ...ne.values(), null !== (Ne = null === ue || void 0 === ue ? void 0 : ue.until) && void 0 !== Ne ? Ne : 0, null !== (qe = null === de || void 0 === de ? void 0 : de.until) && void 0 !== qe ? qe : 0, Je && le.waiting.length > 0 ? Qe.current : 0].filter((ee => ee > De));
      return (0, XP.c)(Ue.length > 0 ? Math.min(...Ue) : 0), {
        toast: Ae && !ve ? pe.toast : null,
        flashes: ne,
        bedLost: ue && ue.until > De ? ue.value : null,
        stamp: de && de.until > De ? de.value : null
      }
    }

    function DP(ee) {
      var Pe, Ne;
      return new Map((null !== (Pe = null === (Ne = ee.wire) || void 0 === Ne ? void 0 : Ne[6]) && void 0 !== Pe ? Pe : []).map(((Pe, Ne) => {
        let [Me] = Pe;
        return [Me, ee.scheduleAt[Ne]]
      })))
    }

    function JP(ee) {
      let {
        store: Pe,
        mode: Ne
      } = ee;
      const qe = (0, Ze.f)(Pe, "hud"),
        ye = (0, Ve.j)(),
        [Ye, te] = (0, Me.useState)(!1),
        le = kP(Pe, Ye),
        {
          t: se
        } = (0, Xe.D)();
      ! function(ee, Pe) {
        (0, Me.useEffect)((() => (0, Oe.w)({
          mark: (Ne, Me) => function(ee, Pe, Ne, Me) {
            const qe = null === Pe.victim.id ? (0, je.C)(Pe.withItem) : null;
            if (null !== qe) return {
              tag: null,
              className: "BedwarsBedRow",
              victimName: Me(`${je.i}bedRow`, {
                team: (0, je.l)(Me, qe)
              })
            };
            const ye = Pe.killer.id !== Pe.victim.id && ee.get("leaderboard").some((ee => {
              let [Ne] = ee;
              return Ne === Pe.killer.id
            }));
            return ee.get("finalKills").some((ee => {
              let {
                at: Me,
                wire: qe
              } = ee;
              return qe[4] === Pe.victim.id && (!ye || qe[1] === Pe.killer.id) && Math.abs(Me - Ne) < 1e3
            })) ? {
              tag: Me(`${je.i}finalTag`),
              className: null,
              victimName: null
            } : null
          }(ee, Ne, Me, Pe)
        })), [ee, Pe]), (0, ie.i)(ge("finalKills"), Oe.p)
      }(Pe, se);
      const Qe = qe.wire;
      if (!Qe || "match" !== Qe[0] || ye) return null;
      const xe = Qe[4];
      return (0, Ke.jsxs)("div", {
        className: "BedwarsHud",
        children: [(0, Ke.jsx)(lP, {
          hud: qe,
          wire: Qe,
          moments: le,
          matchEvents: Ne.matchEvents,
          onToastsUnder: te
        }), !xe && (0, Ke.jsxs)(Ke.Fragment, {
          children: [Ne.wallet && (0, Ke.jsx)(FP, {}), (0, Ke.jsx)(YP, {
            moments: le
          })]
        })]
      })
    }
    var vP = Ne(65988),
      pP = Ne(39142),
      AP = Ne(65993);

    function nP(ee) {
      var Pe;
      let {
        store: Ne,
        state: Me,
        noTierLossKey: qe
      } = ee;
      const {
        t: ye
      } = (0, Xe.D)(), Ye = (0, Ve.l)(), te = (0, jP.f)((0, Ze.f)(Ne, "death"), Me.alive), se = (0, Ze.f)(Ne, "hud").wire, Qe = Je(Ne);
      (0, pP.f)(Me.showing);
      const [, xe = "other", Re = "", Le = "", me = "", he = "", ue = []] = null !== te && void 0 !== te ? te : [], He = "player" === xe && "" !== Re, de = null === se || void 0 === se || null === (Pe = se[5].find((ee => {
        let [Pe] = ee;
        return Pe === se[3]
      }))) || void 0 === Pe ? void 0 : Pe[1], Se = He && (0, Ke.jsxs)(Ke.Fragment, {
        children: [he && (0, Ke.jsxs)(Ke.Fragment, {
          children: [(0, Ke.jsx)("span", {
            className: "BedwarsDeathItem",
            children: (0, Ke.jsx)(Fe.c, {
              itemName: he,
              amount: 0
            })
          }), (0, Ke.jsx)("span", {
            className: "BedwarsDeathWeapon",
            children: he
          }), (0, Ke.jsx)("span", {
            children: "\xb7"
          })]
        }), (0, Ke.jsx)(pe, {
          team: me
        }), (0, Ke.jsx)("span", {
          children: (0, je.l)(ye, me)
        })]
      }), We = !He && "" !== Le && ye(`${ze}lastHitBy`, {
        name: Ye(Le)
      });
      return (0, Ke.jsxs)("div", {
        className: "BedwarsDeathCard MatchDeathCard",
        style: He ? (0, je.m)(me) : void 0,
        children: [Qe && (0, Ke.jsx)(be.e, {
          level: 3,
          surface: "panel",
          className: "BedwarsDeathResult",
          children: (0, Ke.jsx)(ve, {
            result: Qe
          })
        }), (0, Ke.jsx)(AP.e, {
          killerId: He ? Re : null,
          eyebrow: He && ye(`${ze}killedBy`),
          title: He ? Ye(Le) : ke(ye, xe),
          detail: Se || We,
          state: Me
        }), (0, Ke.jsxs)("div", {
          className: "BedwarsDeathLife",
          children: [se && de && (0, Ke.jsxs)(be.e, {
            as: "span",
            level: 3,
            surface: "card",
            className: le()("BedwarsDeathChip SmallTextBold", "gone" === de ? "Bad" : "Good"),
            children: [(0, Ke.jsx)(pe, {
              team: se[3],
              gone: "gone" === de
            }), ye("gone" === de ? `${ze}bedGoneLastLife` : `${ze}bedSafe`)]
          }), te && ue.map((ee => (0, Ke.jsx)(UP, {
            loss: ee
          }, ee[0]))), te && 0 === ue.length && (0, Ke.jsx)(be.e, {
            as: "span",
            level: 3,
            surface: "card",
            className: "BedwarsDeathChip SmallTextBold Dim",
            children: ye(`${ze}${qe}`)
          })]
        }), (0, Ke.jsx)("div", {
          className: "BedwarsDeathStatus FullyFancyText",
          children: Me.status
        })]
      })
    }

    function UP(ee) {
      let {
        loss: [Pe, Ne, Me]
      } = ee;
      const {
        t: qe
      } = (0, Xe.D)();
      return (0, Ke.jsxs)(be.e, {
        as: "span",
        level: 3,
        surface: "card",
        className: "BedwarsDeathChip SmallTextBold",
        children: ["" !== Me && (0, Ke.jsx)("span", {
          className: "BedwarsDeathItem",
          children: (0, Ke.jsx)(Fe.c, {
            itemName: `${Me} ${Pe}`,
            amount: 0
          })
        }), qe(`${ze}tool_${Pe}`), ": ", (0, Ke.jsx)("s", {
          children: Ne
        }), "" !== Me && ` \u2192 ${Me}`]
      })
    }

    function wP(ee) {
      var Pe;
      let {
        store: Ne,
        actions: qe,
        showing: ye
      } = ee;
      const {
        t: Ye
      } = (0, Xe.D)(), te = (0, Ze.f)(Ne, "hud").wire, le = (0, Ze.f)(Ne, "eliminations"), se = (0, Ze.f)(Ne, "leaderboard"), Qe = Je(Ne), xe = (0, Ve.g)(), [Re, Le] = (0, Me.useState)(null);
      (0, Me.useLayoutEffect)((() => {
        const ee = null === Re || void 0 === Re ? void 0 : Re.parentElement;
        if (!Re || !ee) return;
        const Pe = () => {
          ee.style.setProperty("--bwCardWidth", `${Re.offsetWidth+1}px`);
          const Pe = [...ee.querySelectorAll(".RespawnActionLabel")].some((ee => ee.offsetHeight > 1.6 * parseFloat(getComputedStyle(ee).fontSize)));
          ee.classList.toggle("BedwarsEliminatedWrapped", Pe)
        };
        Pe();
        const Ne = new ResizeObserver(Pe);
        Ne.observe(Re), Ne.observe(ee);
        const Me = ee.querySelector(".BedwarsEliminatedActions");
        return Me && Ne.observe(Me), () => {
          Ne.disconnect()
        }
      }), [Re]);
      const me = null !== te && (null !== Qe || "match" === te[0] && te[4]) && "" !== te[3];
      if ((0, pP.f)(ye && me), !te || !me) return (0, Ke.jsx)(Ke.Fragment, {
        children: qe
      });
      const ue = te[3],
        He = null === (Pe = le.find((ee => ee.wire[1] === ue))) || void 0 === Pe ? void 0 : Pe.wire,
        de = se.find((ee => ee[0] === xe));
      return (0, Ke.jsxs)("div", {
        className: "BedwarsEliminated",
        children: [(0, Ke.jsxs)(be.e, {
          level: 3,
          surface: "panel",
          ref: Le,
          className: "BedwarsEliminatedCard",
          children: [Qe && (0, Ke.jsx)(ve, {
            result: Qe
          }), !Qe && (0, Ke.jsxs)(Ke.Fragment, {
            children: [(0, Ke.jsxs)("div", {
              className: "BedwarsEliminatedTitle FullyFancyText",
              children: [(0, Ke.jsx)(he.b, {
                name: "skull"
              }), Ye(`${ze}eliminated`)]
            }), (0, Ke.jsxs)("div", {
              className: "BedwarsEliminatedPlace FullyFancyText",
              children: [He && (0, Ke.jsxs)(Ke.Fragment, {
                children: ["#", He[2], " ", (0, Ke.jsx)("span", {
                  children: Ye(`${ze}ofTeams`, {
                    teams: String(He[3])
                  })
                })]
              }), !He && (0, Ke.jsx)("span", {
                children: Ye(`${ze}teamPlaysOn`)
              })]
            })]
          }), de && (0, Ke.jsxs)("div", {
            className: "BedwarsEliminatedStats",
            children: [(0, Ke.jsx)(Ve.e, {
              surface: "card",
              value: String(de[4]),
              label: Ye(`${ze}finalKills`)
            }), (0, Ke.jsx)(Ve.e, {
              surface: "card",
              value: String(de[5]),
              label: Ye(`${ze}bedsBroken`)
            }), (0, Ke.jsx)(Ve.e, {
              surface: "card",
              value: String(de[3]),
              label: Ye(`${ze}kills`)
            })]
          })]
        }), (0, Ke.jsx)("div", {
          className: "BedwarsEliminatedActions",
          children: qe
        })]
      })
    }
    var EP = Ne(3044),
      TP = Ne(39107),
      oP = Ne(6686),
      gP = Ne(41988),
      GP = Ne(38885),
      rP = Ne(7031),
      BP = Ne(66e3);

    function CP(ee) {
      var Pe;
      let {
        store: Ne
      } = ee;
      const qe = (0, Ze.f)(Ne, "roundEnd"),
        [ye, , , Ye = ""] = null !== (Pe = (0, Ze.f)(Ne, "hud").wire) && void 0 !== Pe ? Pe : [],
        te = (0, me.m)("localPlayerAlive"),
        le = (0, Se.j)(qe.lobbyAt),
        se = (0, Ve.j)(),
        [Qe, xe] = (0, Me.useState)(0),
        {
          isUiHidden: Re
        } = (0, ce.m)(["isUiHidden"]),
        Le = !1 === (0, oP.n)(),
        he = "roundEnd" === qe.wire[0] && "ended" === ye && te && le > 0 && !se && Qe !== qe.lobbyAt && !Re && Le;
      return (0, pP.p)(he), (0, Ke.jsx)(GP.d, {
        showing: he,
        globallyUniqueKey: "BedwarsResults",
        children: "roundEnd" === qe.wire[0] && (0, Ke.jsx)(fP, {
          wire: qe.wire,
          myTeam: Ye,
          secondsLeft: le,
          close: () => {
            xe(qe.lobbyAt)
          }
        })
      })
    }

    function fP(ee) {
      let {
        wire: Pe,
        myTeam: Ne,
        secondsLeft: qe,
        close: ye
      } = ee;
      const {
        t: Ye
      } = (0, Xe.D)(), te = (0, gP.d)(), se = (0, TP.h)(), [Qe] = (0, Me.useState)((() => performance.now())), xe = (0, pP.n)(Qe), [, Re, , Le, me, ue, de, Fe, Se, Ze] = Pe;
      return (0, Ke.jsx)(rP.c, {
        close: ye,
        togglePointerLock: !1,
        closeOnPressBackground: !1,
        className: "BedwarsResultsScreen MatchResultsScreen",
        children: (0, Ke.jsxs)("section", {
          className: le()("BedwarsResults", "win" === Re ? "Won" : "Lost"),
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "bedwarsResultsTitle",
          children: [(0, Ke.jsxs)("header", {
            id: "bedwarsResultsTitle",
            className: "BedwarsResultsTop",
            children: [(0, Ke.jsx)(Ve.d, {
              children: De(Ye, Pe)
            }), "spectated" !== Re && "" !== Le && (0, Ke.jsx)("div", {
              className: "BedwarsResultsWhy SmallTextBold",
              style: (0, je.m)(Le),
              children: Ye(`${ze}teamWins`, {
                team: (0, je.l)(Ye, Le)
              })
            })]
          }), (0, Ke.jsxs)("div", {
            className: "BedwarsResultsMid",
            children: [ue && (0, Ke.jsx)(IP, {
              mvp: ue
            }), "spectated" !== Re && (0, Ke.jsxs)("div", {
              className: "BedwarsResultsYou",
              children: [(0, Ke.jsx)(Ve.e, {
                surface: "hud",
                value: String(Fe),
                label: Ye(`${ze}finalKills`)
              }), (0, Ke.jsx)(Ve.e, {
                surface: "hud",
                value: String(Se),
                label: Ye(`${ze}bedsBroken`)
              }), (0, Ke.jsx)(Ve.e, {
                surface: "hud",
                value: String(de),
                label: Ye(`${ze}kills`)
              })]
            }), me.length > 0 && (0, Ke.jsx)("ol", {
              className: "BedwarsResultsPlaces",
              children: me.map((ee => (0, Ke.jsx)(iP, {
                entry: ee,
                mine: ee[0] === Ne && "spectated" !== Re
              }, ee[0])))
            })]
          }), (0, Ke.jsxs)("div", {
            className: "BedwarsResultsActions",
            children: [(0, Ke.jsxs)(He.R, {
              onClick: EP.g,
              disabled: !xe,
              touchPressOn: "pointerup",
              children: [(0, Ke.jsx)(he.b, {
                name: "door-open"
              }), " ", Ye(`${ze}leave`)]
            }), (0, Ke.jsx)(He.e, {
              onClick: ye,
              disabled: !xe,
              touchPressOn: "pointerup",
              children: Ye("sessionBasedGame:stayInLobby")
            }), (0, Ke.jsxs)(He.m, {
              className: "BedwarsResultsPlayAgain",
              onClick: te,
              disabled: !xe,
              padDefaultFocus: !0,
              touchPressOn: "pointerup",
              children: [(0, Ke.jsx)(BP.d, {
                secondsLeft: qe,
                totalSeconds: Math.round(Ze / 1e3),
                done: !1
              }), Ye("respawnPage:playAgain")]
            })]
          }), null !== se && (0, Ke.jsx)(TP.e, {
            offer: se
          })]
        })
      })
    }

    function IP(ee) {
      let {
        mvp: [Pe, Ne, Me, , , qe, ye]
      } = ee;
      const {
        t: Ye
      } = (0, Xe.D)(), te = (0, Ve.l)();
      return (0, Ke.jsxs)(be.e, {
        level: 3,
        surface: "panel",
        className: "BedwarsResultsMvp",
        style: (0, je.m)(Me),
        children: [(0, Ke.jsx)("span", {
          className: "BedwarsResultsCrown",
          children: (0, Ke.jsx)(he.b, {
            name: "crown"
          })
        }), (0, Ke.jsx)("div", {
          className: "BedwarsResultsMvpHead",
          children: (0, Ke.jsx)(Ve.b, {
            playerId: Pe
          })
        }), (0, Ke.jsx)("div", {
          className: "BedwarsResultsMvpLabel SmallTextBold",
          children: Ye(`${ze}mvp`)
        }), (0, Ke.jsx)("div", {
          className: "BedwarsResultsMvpName SmallTextBold",
          children: te(Ne)
        }), (0, Ke.jsx)("div", {
          className: "BedwarsResultsMvpStats SmallTextBold",
          children: Ye(`${ze}mvpStats`, {
            finalKills: String(qe),
            beds: String(ye)
          })
        })]
      })
    }

    function iP(ee) {
      let {
        entry: [Pe, Ne],
        mine: Me
      } = ee;
      const {
        t: qe
      } = (0, Xe.D)();
      return (0, Ke.jsxs)("li", {
        className: le()("BedwarsResultsPlace SmallTextBold", {
          Mine: Me
        }),
        style: (0, je.m)(Pe),
        children: [(0, Ke.jsxs)("span", {
          className: "BedwarsResultsPlaceNumber",
          children: ["#", Ne]
        }), (0, Ke.jsx)(pe, {
          team: Pe
        }), (0, Ke.jsx)("span", {
          className: "BedwarsResultsPlaceTeam",
          children: (0, je.l)(qe, Pe)
        })]
      })
    }

    function OP(ee) {
      var Pe, Ne;
      let {
        store: qe,
        mode: Ye
      } = ee;
      const te = "lobby" !== (null !== (Pe = null === (Ne = (0, Ze.f)(qe, "hud").wire) || void 0 === Ne ? void 0 : Ne[0]) && void 0 !== Pe ? Pe : "lobby");
      return (0, vP.b)(te), (0, Me.useEffect)((() => {
        const ee = (0, ye.O)((ee => (0, Ke.jsx)(nP, {
            store: qe,
            state: ee,
            noTierLossKey: Ye.noTierLossKey
          })), {
            closesOnRespawn: !0
          }),
          Pe = (0, ye.F)(((ee, Pe) => (0, Ke.jsx)(wP, {
            store: qe,
            actions: ee,
            showing: Pe
          })));
        return () => {
          ee(), Pe()
        }
      }), [qe, Ye.noTierLossKey]), (0, Ke.jsx)(CP, {
        store: qe
      })
    }

    function cP(ee) {
      return (0, Ke.jsxs)(Ke.Fragment, {
        children: [(0, Ke.jsx)(JP, {
          ...ee
        }), (0, Ke.jsx)(OP, {
          ...ee
        }), (0, Ke.jsx)(fe, {
          ...ee
        })]
      })
    }
    const aP = "BedwarsUi";
    class bP {
      constructor(ee) {
        this.mode = ee, this.store = new Ge, this.votes = null, this.unregisterUi = null
      }
      open(ee) {
        let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        document.body.classList.add(aP);
        const Ne = (0, Ye.f)(ee);
        this.votes = Ne, this.unregisterUi = (0, ye.P)((0, Me.createElement)(Me.Fragment, null, (0, Me.createElement)(cP, {
          store: this.store,
          votes: Ne,
          mode: this.mode
        }), Pe), {
          content: (0, Me.createElement)(Ae, {
            store: this.store,
            titleKey: this.mode.boardTitleKey
          })
        })
      }
      close() {
        var ee, Pe;
        document.body.classList.remove(aP), null === (ee = this.unregisterUi) || void 0 === ee || ee.call(this), this.unregisterUi = null, null === (Pe = this.votes) || void 0 === Pe || Pe.dispose(), this.votes = null
      }
      qR(ee, Pe) {
        if (this.store.qR(ee, Pe) && ee === qe) {
          var Ne;
          const ee = this.store.get("lobby").wire;
          null === (Ne = this.votes) || void 0 === Ne || Ne.onCards("lobby" === ee[0] ? ee[7] : [])
        }
      }
    }
  },
  38947: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      A: () => Re,
      C: () => le,
      D: () => Qe,
      E: () => Xe,
      e: () => ye,
      i: () => qe,
      j: () => te,
      k: () => xe,
      l: () => se,
      m: () => Ye,
      q: () => he,
      u: () => ue,
      v: () => de,
      w: () => Le
    });
    var Me = Ne(459);
    const qe = "bedwarsHud:",
      ye = ["Coal", "Iron Bar", "Diamond", "Moonstone"];

    function Ye(ee) {
      if ("" !== ee) return {
        "--team": (0, Me.V)(ee),
        "--teamText": (0, Me.W)(ee)
      }
    }

    function te(ee) {
      return `${(0,Me.R)(ee)} Bed`
    }

    function le(ee) {
      const Pe = /^_?(\w+) Bed$/.exec(ee);
      return Pe ? (0, Me.F)(Pe[1]) : null
    }

    function se(ee, Pe) {
      return ee(`${qe}team_${Pe}`)
    }

    function Qe(ee, Pe) {
      return [...ee.filter((ee => {
        let [Ne] = ee;
        return Ne === Pe
      })), ...ee.filter((ee => {
        let [Ne] = ee;
        return Ne !== Pe
      }))]
    }

    function xe(ee, Pe) {
      return ee(`${qe}phase_${Pe}`)
    }

    function Re(ee) {
      switch (ee) {
        case "moonstone2":
        case "moonstone3":
          return "Moonstone";
        case "diamond2":
        case "diamond3":
          return "Diamond";
        case "centreGensRare":
          return "Rare Lucky Block";
        case "outerGensSuper":
          return "Super Lucky Block";
        case "bedsGone":
          return "Red Bed";
        case "unfortifyBeds":
        case "slowerRespawns":
          return null
      }
    }

    function Le(ee) {
      return "slowerRespawns" === ee ? "hourglass" : "shield-halved"
    }
    const me = new Set(["armour", "damage", "generator", "fortune", "bedTrap"]);

    function he(ee, Pe, Ne) {
      return me.has(Pe) ? ee(`${qe}upgrade_${Pe}`, {
        level: (0, Me.H)(Ne)
      }) : ee("alarm" === Pe && Ne >= 2 ? `${qe}upgrade_recallAlarm` : `${qe}upgrade_${Pe}`)
    }

    function ue(ee) {
      return ee.chest ? null : ye.map((Pe => {
        let Ne = 0;
        for (const qe of ee.player) {
          var Me;
          if ((null === qe || void 0 === qe ? void 0 : qe.name) === Pe) Ne += null !== (Me = qe.amount) && void 0 !== Me ? Me : 1
        }
        return Ne
      })).join(",")
    }

    function He(ee) {
      return ee.split(",").map(Number)
    }

    function Xe(ee, Pe) {
      const Ne = null === Pe ? void 0 : He(Pe);
      return Object.fromEntries(ye.map(((Pe, Me) => {
        var qe;
        const ye = ee[Pe],
          Ye = null !== (qe = null === ye || void 0 === ye ? void 0 : ye.amount) && void 0 !== qe ? qe : 0,
          te = null === ye || void 0 === ye ? void 0 : ye.inventoryAmount;
        return [Pe, Ne && void 0 !== te ? Math.max(0, Ye + Ne[Me] - te) : Ye]
      })))
    }

    function de(ee, Pe) {
      const Ne = He(Pe);
      return ye.every(((Pe, Me) => {
        var qe;
        return (null === (qe = ee[Pe]) || void 0 === qe ? void 0 : qe.inventoryAmount) === Ne[Me]
      }))
    }
  },
  65889: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      c: () => te
    });
    var Me = Ne(459),
      qe = Ne(42311),
      ye = Ne(44637);
    const Ye = ["Leaf Bed", "_Leaf Bed Head", ...Me.zc.flatMap((ee => [`${ee} Bed`, `_${ee} Bed Head`, `${ee} Strongbed`, `_${ee} Strongbed Head`]))];

    function te() {
      let ee;
      return {
        onCreate(Pe) {
          ee = Pe
        },
        altVetoBlocks: Ye,
        onPlayerAttemptAltAction(Pe, Ne, Me, Ye, te, le) {
          var se;
          if ((0, qe.c)(ee.getMetaInfo(te).rootName) && !ee.isEntityInteractable(le) && (0, ye.f)(null === (se = ee.yE(Pe)) || void 0 === se ? void 0 : se.typeObj.type)) return "preventAction"
        }
      }
    }
  },
  42311: (ee, Pe, Ne) => {
    function Me(ee) {
      return ee.includes("Leaf Bed")
    }

    function qe(ee) {
      return / Bed(?: Head)?(?:\||$)/.test(ee) && !Me(ee)
    }

    function ye(ee) {
      return ee.includes(" Strongbed")
    }

    function Ye(ee) {
      return Me(ee) || qe(ee) || ye(ee)
    }
    Ne.d(Pe, {
      c: () => Ye,
      f: () => Me,
      g: () => ye,
      h: () => qe
    })
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);