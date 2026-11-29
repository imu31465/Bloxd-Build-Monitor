export const id = 282;
export const ids = [282];
export const modules = {
  41120: (XX, RX, CX) => {
    CX.d(RX, {
      d: () => aX
    });
    const fX = 1e3;

    function aX(XX, RX) {
      const CX = performance.now() + XX;
      return 0 !== RX && Math.abs(CX - RX) < fX ? RX : CX
    }
  },
  41312: (XX, RX, CX) => {
    CX.r(RX), CX.d(RX, {
      default: () => oC
    });
    var fX = CX(58);
    const aX = "shootingLobby",
      nX = {
        Red: "#fc6464",
        Blue: "#4f94f1"
      };

    function AX(XX, RX) {
      const CX = XX.reduce(((XX, RX) => XX + RX[5]), 0);
      return 0 === CX ? 0 === XX.length ? 0 : Math.round(100 / XX.length) : Math.round(XX[RX][5] / CX * 100)
    }
    var oX = CX(27),
      iX = CX(3483),
      LX = CX(41111),
      cX = CX(41103),
      dX = CX(1189),
      hX = CX.n(dX),
      PX = CX(2188),
      GX = CX(1482),
      NX = CX(1590),
      eX = CX(5233),
      bX = CX(5647),
      QX = CX(38142),
      TX = CX(1275),
      uX = CX(395),
      jX = CX(3374),
      SX = CX(1344),
      zX = CX(1373);
    const WX = "shootingOverlays:";

    function ZX(XX, RX) {
      var CX;
      return "tdm" === RX && VX(XX) ? nX[XX] : null !== (CX = (0, uX.Db)(XX)) && void 0 !== CX ? CX : "#ffffff"
    }

    function JX(XX, RX) {
      return {
        "--team": ZX(XX, RX)
      }
    }
    const pX = {
        Red: `${WX}teamRed`,
        Blue: `${WX}teamBlue`
      },
      BX = {
        diamonds: `${WX}mutation_diamonds`,
        explosives: `${WX}mutation_explosives`,
        gungame: `${WX}mutation_gungame`
      };

    function VX(XX) {
      return Object.hasOwn(nX, XX)
    }
    const MX = {
      normal: "streak",
      explosives: "streak",
      diamonds: "diamonds",
      gungame: "kills"
    };

    function UX(XX) {
      return MX[XX]
    }

    function FX() {
      const XX = (0, PX.h)("hiddenPlayerNames");
      return (0, fX.useCallback)((RX => "" === RX ? "" : (0, SX.e)(RX, XX)), [XX])
    }

    function xX(XX) {
      var RX;
      let {
        playerId: CX
      } = XX;
      const fX = null === (RX = (0, PX.h)("players").byId[CX]) || void 0 === RX ? void 0 : RX.cosmetics;
      return (0, zX.jsx)(jX.c, {
        cosmetics: null !== fX && void 0 !== fX ? fX : {}
      })
    }

    function yX(XX) {
      let {
        icon: RX,
        value: CX,
        label: fX,
        gold: aX = !1
      } = XX;
      return (0, zX.jsxs)("div", {
        className: "ShootingStat",
        children: [(0, zX.jsxs)("b", {
          className: hX()("FullyFancyText", {
            Gold: aX
          }),
          children: [RX && (0, zX.jsx)(GX.c, {
            name: RX
          }), CX]
        }), (0, zX.jsx)("span", {
          className: "SmallTextBold",
          children: fX
        })]
      })
    }
    var kX = CX(1541),
      mX = CX(41120);

    function vX(XX) {
      return `shooting:${XX}`
    }
    class KX {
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
      get(XX) {
        return this.slices[XX]
      }
      ld(XX, RX) {
        switch (XX) {
          case "shootingHud":
            return this.receiveHud(RX), !0;
          case aX: {
            const XX = RX;
            return this.set("lobby", {
              wire: XX,
              startsAt: "lobby" === XX[0] ? (0, mX.d)(XX[2], this.slices.lobby.startsAt) : 0
            }), !0
          }
          case "shootingRoundEnd": {
            const XX = RX;
            return this.set("roundEnd", {
              wire: XX,
              lobbyAt: "roundEnd" === XX[0] ? performance.now() + XX[17] : 0
            }), !0
          }
          case "shootingLeaderboard":
            return this.set("leaderboard", RX), !0;
          case "shootingKillfeed": {
            const XX = {
              seq: ++this.seq,
              at: performance.now(),
              wire: RX
            };
            return this.set("killfeed", [...this.slices.killfeed.slice(-11), XX]), !0
          }
          case "shootingEvent":
            return this.receiveEvent(RX), !0;
          default:
            return !1
        }
      }
      receiveHud(XX) {
        var RX;
        const CX = this.slices.hud,
          fX = (null === (RX = CX.wire) || void 0 === RX ? void 0 : RX[1]) === XX[1];
        CX.wire && !fX && (this.set("kill", null), this.set("tier", null), this.set("death", null)), this.set("hud", {
          wire: XX,
          endsAt: (0, mX.d)(XX[4], fX ? CX.endsAt : 0),
          spawnProtectionEndsAt: 0 === XX[13] ? 0 : (0, mX.d)(XX[13], CX.spawnProtectionEndsAt)
        })
      }
      receiveEvent(XX) {
        const RX = {
          seq: ++this.seq,
          at: performance.now()
        };
        switch (XX[0]) {
          case "kill":
            this.set("kill", {
              ...RX,
              wire: XX
            });
            break;
          case "tier":
            this.set("tier", {
              ...RX,
              wire: XX
            });
            break;
          case "death":
            this.set("death", {
              ...RX,
              wire: XX
            })
        }
      }
      set(XX, RX) {
        this.slices[XX] = RX, oX.j.ed(vX(XX), RX, !0)
      }
    }

    function qX(XX, RX) {
      return (0, kX.b)(vX(RX), (() => XX.get(RX)))
    }
    const lX = ["Red", "Blue"],
      YX = {
        streak: `${WX}scoreIs_streak`,
        diamonds: `${WX}scoreIs_diamonds`,
        kills: `${WX}scoreIs_kills`
      };

    function DX(XX) {
      var RX;
      let {
        store: CX,
        variation: fX
      } = XX;
      const {
        t: aX
      } = (0, TX.E)(), nX = qX(CX, "leaderboard"), AX = qX(CX, "hud"), [, oX = "lobby", , LX = "normal", , , cX = "", , , dX = null] = null !== (RX = AX.wire) && void 0 !== RX ? RX : [], bX = (0, QX.i)("match" === oX ? AX.endsAt : 0), uX = (0, PX.h)("players").localId, jX = "tdm" === fX, SX = "normal" === LX ? null : BX[LX], ZX = "Blue" === cX ? [...lX].reverse() : lX, JX = XX => "tdm" !== (null === dX || void 0 === dX ? void 0 : dX[0]) ? 0 : "Red" === XX ? dX[1] : dX[2];
      return (0, zX.jsx)(eX.b, {
        close: iX.i,
        togglePointerLock: !1,
        className: "ShootingBoardOverlay",
        children: (0, zX.jsxs)("section", {
          className: hX()("ShootingBoard", {
            ShootingBoardFfa: !jX
          }),
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "shootingBoardTitle",
          children: [(0, zX.jsxs)("header", {
            className: "ShootingBoardHeader",
            children: [(0, zX.jsxs)("h2", {
              id: "shootingBoardTitle",
              className: "SmallTextBold",
              children: [(0, zX.jsx)(GX.c, {
                name: "list"
              }), aX(jX ? `${WX}teamDeathmatch` : `${WX}freeForAll`)]
            }), (0, zX.jsxs)("div", {
              className: "ShootingBoardMeta SmallTextBold",
              children: [SX && (0, zX.jsx)("span", {
                children: aX(SX)
              }), "match" === oX && (0, zX.jsxs)("span", {
                children: [(0, zX.jsx)(GX.c, {
                  name: "stopwatch"
                }), " ", (0, QX.c)(bX)]
              })]
            }), (0, zX.jsx)(NX.j, {
              className: "ShootingBoardClose",
              onClick: iX.i
            })]
          }), (0, zX.jsxs)("div", {
            className: "ShootingBoardColumns",
            children: [jX && ZX.map((XX => (0, zX.jsx)(IX, {
              title: aX(pX[XX]),
              team: {
                id: XX,
                score: JX(XX),
                mine: XX === cX
              },
              rows: nX.filter((RX => RX[2] === XX)),
              localId: uX
            }, XX))), !jX && (0, zX.jsx)(IX, {
              title: aX(`${WX}players`),
              team: null,
              rows: nX,
              localId: uX
            })]
          }), (0, zX.jsxs)("footer", {
            className: "ShootingBoardFooter SmallTextBold",
            children: [(0, zX.jsx)("span", {
              children: aX(YX[UX(LX)])
            }), (0, zX.jsx)("span", {
              children: aX(`${WX}kdLegend`)
            })]
          })]
        })
      })
    }

    function IX(XX) {
      let {
        title: RX,
        team: CX,
        rows: fX,
        localId: aX
      } = XX;
      const {
        t: nX
      } = (0, TX.E)(), AX = FX(), oX = [{
        key: "name",
        header: (0, zX.jsxs)("span", {
          className: "ShootingBoardTeam",
          children: [(0, zX.jsxs)("span", {
            children: [RX, (null === CX || void 0 === CX ? void 0 : CX.mine) && (0, zX.jsxs)("span", {
              className: "ShootingBoardYou",
              children: [" \xb7 ", nX(`${WX}you`)]
            })]
          }), CX && (0, zX.jsx)("b", {
            children: CX.score
          })]
        })
      }, {
        key: "kills",
        header: (0, zX.jsx)("abbr", {
          title: nX(`${WX}kills`),
          children: nX(`${WX}killsShort`)
        })
      }, {
        key: "deaths",
        header: (0, zX.jsx)("abbr", {
          title: nX(`${WX}deaths`),
          children: nX(`${WX}deathsShort`)
        })
      }, {
        key: "score",
        header: nX(`${WX}score`)
      }];
      return (0, zX.jsx)("div", {
        className: "ShootingBoardColumn",
        style: CX ? JX(CX.id, "tdm") : void 0,
        children: (0, zX.jsx)(bX.b, {
          className: hX()("ShootingBoardTable", {
            Team: CX
          }),
          columns: oX,
          rows: fX,
          getRowKey: XX => XX[0],
          renderRow: (XX, RX) => {
            const [fX, nX, oX, iX, LX, cX, dX] = XX, PX = RX + 1;
            return (0, zX.jsxs)("tr", {
              className: hX()({
                Mine: fX === aX,
                Dead: !dX
              }),
              style: CX ? void 0 : JX(oX, "ffa"),
              children: [(0, zX.jsx)("td", {
                children: (0, zX.jsxs)("span", {
                  className: "ShootingBoardName",
                  children: [!CX && (0, zX.jsx)("span", {
                    className: hX()("ShootingBoardPlace", `Place${PX}`),
                    children: PX
                  }), (0, zX.jsx)(xX, {
                    playerId: fX
                  }), (0, zX.jsx)("span", {
                    className: "ShootingBoardNameText",
                    children: AX(nX)
                  })]
                })
              }), (0, zX.jsx)("td", {
                children: iX
              }), (0, zX.jsx)("td", {
                children: LX
              }), (0, zX.jsx)("td", {
                className: "ShootingBoardScore",
                children: cX
              })]
            })
          }
        })
      })
    }
    var wX = CX(38128),
      HX = CX(38196),
      sX = CX(23),
      OX = CX(5640),
      gX = CX(2204),
      EX = CX(5241),
      tX = CX(3692),
      rX = CX(1585),
      XR = CX(1616),
      RR = CX(40117);
    const CR = "shooting:vote";
    class fR {
      constructor(XX, RX) {
        let CX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new RR.e;
        this.ed = XX, this.sendCommand = RX, this.pacer = CX, this.view = {
          hidden: !1,
          pending: null
        }, this.unsent = !1, this.cardsKey = "", this.pendingTimer = null, this.unsubscribePacer = void 0, this.vote = XX => {
          this.unsent = !0, this.set({
            ...this.view,
            pending: XX
          }), this.flush()
        }, this.setHidden = XX => {
          this.set({
            ...this.view,
            hidden: XX
          })
        }, this.flush = () => {
          const XX = this.view.pending;
          this.unsent && null !== XX && this.pacer.tryStart() && (this.unsent = !1, this.sendCommand(`mapvote ${XX}`), this.clearPendingTimer(), this.pendingTimer = setTimeout((() => {
            this.pendingTimer = null, this.unsent || this.view.pending !== XX || this.set({
              ...this.view,
              pending: null
            })
          }), 5e3))
        }, this.unsubscribePacer = CX.subscribe(this.flush)
      }
      getView() {
        return this.view
      }
      onLobby(XX) {
        const RX = "lobby" === XX[0] ? XX[9] : [],
          CX = RX.map((XX => XX[0])).join("\n");
        if (CX !== this.cardsKey) return this.cardsKey = CX, this.unsent = !1, void this.set({
          hidden: !1,
          pending: null
        });
        const fX = this.view.pending;
        if (null === fX) return;
        const aX = RX.find((XX => XX[0] === fX));
        (!aX || aX[6] && !this.unsent) && (this.unsent = !1, this.set({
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
      set(XX) {
        this.view = XX, this.ed(XX)
      }
    }
    const aR = "ShootingVoteStripOpen";

    function nR(XX) {
      var RX, CX, aX, nX, oX;
      let {
        maps: iX,
        votes: LX
      } = XX;
      const {
        t: cX
      } = (0, TX.E)(), dX = (0, rX.d)(CR, LX.getView()), {
        isTouchScreen: PX,
        openInGameMenuName: NX,
        openEverythingMenuName: eX
      } = (0, sX.n)(["isTouchScreen", "openInGameMenuName", "openEverythingMenuName"]), bX = null !== NX || null !== eX, QX = (0, tX.e)();
      (0, EX.d)(!0, !PX && !dX.hidden && !bX && !QX, "shootingVoteStrip", !0), (0, fX.useEffect)((() => {
        if (!dX.hidden && !PX) return document.body.classList.add(aR), () => {
          document.body.classList.remove(aR)
        }
      }), [dX.hidden, PX]);
      const uX = null !== (RX = null !== (CX = dX.pending) && void 0 !== CX ? CX : null === (aX = iX.find((XX => XX[6]))) || void 0 === aX ? void 0 : aX[0]) && void 0 !== RX ? RX : null,
        jX = null !== (nX = null === (oX = iX.find((XX => XX[0] === uX))) || void 0 === oX ? void 0 : oX[1]) && void 0 !== nX ? nX : null;
      return dX.hidden ? (0, zX.jsxs)("button", {
        type: "button",
        className: "ShootingVoteChip",
        "data-over-keys": "",
        ...(0, XR.i)((() => {
          LX.setHidden(!1)
        }), "pointerup"),
        children: [(0, zX.jsx)("span", {
          className: "ShootingVoteChipLabel",
          children: cX("shootingLobby:mapVote")
        }), (0, zX.jsx)("span", {
          className: "ShootingVoteChipVote",
          children: null !== jX && void 0 !== jX ? jX : cX("shootingLobby:notVoted")
        }), !PX && (0, zX.jsxs)("span", {
          className: "ShootingVoteChipShop",
          children: [cX("shootingLobby:voteInShop"), (0, zX.jsx)(gX.b, {
            noaAction: "OpenShop",
            padHidesKey: !0
          })]
        }), (0, zX.jsx)(GX.c, {
          name: "angle-up"
        })]
      }) : (0, zX.jsxs)("div", {
        className: hX()("ShootingVoteStrip", {
          Touch: PX
        }),
        "data-over-keys": "",
        children: [(0, zX.jsxs)("div", {
          className: "ShootingVoteHeader",
          children: [(0, zX.jsx)("span", {
            className: "ShootingVoteTitle",
            children: cX("shootingLobby:voteTitle")
          }), (0, zX.jsx)("span", {
            className: "ShootingVoteHint",
            children: cX("shootingLobby:voteHint")
          }), (0, zX.jsxs)("button", {
            type: "button",
            className: "ShootingVoteHide",
            ...(0, XR.i)((() => {
              LX.setHidden(!0)
            }), "pointerup"),
            children: [cX("shootingLobby:hide"), (0, zX.jsx)(GX.c, {
              name: "angle-down"
            })]
          })]
        }), (0, zX.jsx)("div", {
          className: "ShootingVoteCards",
          children: iX.map(((XX, RX) => (0, zX.jsx)(AR, {
            map: XX,
            chance: AX(iX, RX),
            mine: uX === XX[0],
            onVote: LX.vote,
            showHeads: !PX
          }, XX[0])))
        })]
      })
    }

    function AR(XX) {
      let {
        map: RX,
        chance: CX,
        mine: aX,
        onVote: nX,
        showHeads: AX
      } = XX;
      const {
        t: oX
      } = (0, TX.E)(), [iX, LX, cX, dX, PX, NX, , eX, bX] = RX, [QX, uX] = (0, fX.useState)(!1);
      return (0, zX.jsxs)("button", {
        type: "button",
        className: hX()("ShootingMapCard", {
          Mine: aX
        }),
        "aria-pressed": aX,
        ...(0, XR.i)((() => {
          aX || nX(iX)
        }), "pointerup"),
        children: [(0, zX.jsxs)("div", {
          className: "ShootingMapCardImage",
          children: [null !== bX && (0, zX.jsx)(OX.e, {
            game: {
              schematicId: bX
            }
          }), null === bX && !QX && (0, zX.jsx)("img", {
            alt: "",
            src: `/textures/games/shooting/${cX}`,
            onError: () => {
              uX(!0)
            }
          }), PX && (0, zX.jsx)("span", {
            className: "ShootingMapCardNew",
            children: oX("shootingLobby:new")
          }), "normal" !== dX && (0, zX.jsx)("span", {
            className: "ShootingMapCardMutation",
            children: oX(BX[dX])
          }), aX && (0, zX.jsx)("span", {
            className: "ShootingMapCardCheck",
            children: (0, zX.jsx)(GX.c, {
              name: "check"
            })
          })]
        }), (0, zX.jsxs)("div", {
          className: "ShootingMapCardInfo",
          children: [(0, zX.jsx)("span", {
            className: "ShootingMapCardName",
            children: LX
          }), (0, zX.jsxs)("span", {
            className: "ShootingMapCardVotes",
            children: [NX, (0, zX.jsx)(GX.c, {
              name: "user"
            })]
          })]
        }), (0, zX.jsx)("div", {
          className: "ShootingMapCardBar",
          children: (0, zX.jsx)("i", {
            style: {
              width: `${CX}%`
            }
          })
        }), (0, zX.jsxs)("div", {
          className: "ShootingMapCardFooter",
          children: [AX && (0, zX.jsx)(oR, {
            voters: eX
          }), (0, zX.jsx)("span", {
            className: "ShootingMapCardChance",
            children: oX("shootingLobby:chance", {
              percent: CX
            })
          })]
        })]
      })
    }

    function oR(XX) {
      let {
        voters: RX
      } = XX;
      const CX = (0, PX.h)("players");
      return (0, zX.jsx)("span", {
        className: "ShootingMapCardHeads",
        children: RX.slice(0, 8).map((XX => {
          var RX;
          return (null === (RX = CX.byId[XX]) || void 0 === RX ? void 0 : RX.cosmetics) && (0, zX.jsx)(xX, {
            playerId: XX
          }, XX)
        }))
      })
    }

    function iR(XX) {
      let {
        store: RX,
        votes: CX,
        variation: fX
      } = XX;
      const aX = qX(RX, "lobby"),
        nX = (0, PX.h)("localPlayerAlive"),
        AX = (0, PX.g)("connectedGame", (XX => XX.replay));
      if ("lobby" !== aX.wire[0] || AX) return null;
      const oX = aX.wire;
      return (0, zX.jsxs)(zX.Fragment, {
        children: [(0, zX.jsx)(LR, {
          wire: oX,
          startsAt: aX.startsAt,
          variation: fX
        }), nX && oX[9].length > 0 && (0, zX.jsx)(wX.c, {
          children: (0, zX.jsx)(nR, {
            maps: oX[9],
            votes: CX
          })
        })]
      })
    }
    const LR = (0, fX.memo)((function(XX) {
      let {
        wire: RX,
        startsAt: CX,
        variation: aX
      } = XX;
      const {
        t: nX
      } = (0, TX.E)(), [AX, oX] = (0, fX.useState)(null), [iX, LX] = (0, fX.useState)(null), cX = (0, HX.p)(AX, iX), [, dX, , hX, PX, NX, eX, bX, QX] = RX, {
        isTouchScreen: uX
      } = (0, sX.n)(["isTouchScreen"]);
      return (0, zX.jsx)("div", {
        ref: LX,
        className: "ShootingLobbyStatusContainer",
        style: null === cX ? void 0 : {
          top: cX
        },
        children: (0, zX.jsxs)("div", {
          ref: oX,
          className: "ShootingLobbyStatus",
          children: [(0, zX.jsx)(cR, {
            waiting: "waiting" === dX,
            startsAt: CX
          }), "tdm" === aX && (0, zX.jsxs)("div", {
            className: "ShootingLobbyTeams",
            children: [(0, zX.jsx)(dR, {
              team: "Blue",
              count: eX,
              cap: bX,
              mine: "Blue" === QX
            }), (0, zX.jsx)("span", {
              className: "ShootingLobbyTeamHint",
              children: nX(uX ? "shootingLobby:teamHintTouch" : "" === QX ? "shootingLobby:teamHintPick" : "shootingLobby:teamHintSwitch")
            }), (0, zX.jsx)(dR, {
              team: "Red",
              count: NX,
              cap: bX,
              mine: "Red" === QX
            })]
          }), "ffa" === aX && (0, zX.jsx)("div", {
            className: "ShootingLobbyTeams",
            children: (0, zX.jsxs)("span", {
              className: "ShootingLobbyPlayers",
              children: [(0, zX.jsx)(GX.c, {
                name: "user-group"
              }), nX("shootingLobby:players", {
                count: hX,
                max: PX
              })]
            })
          })]
        })
      })
    }));

    function cR(XX) {
      let {
        waiting: RX,
        startsAt: CX
      } = XX;
      const {
        t: fX
      } = (0, TX.E)(), aX = (0, QX.i)(RX ? 0 : CX);
      return (0, zX.jsxs)("div", {
        className: "ShootingLobbyCountdown",
        children: [RX && (0, zX.jsx)("span", {
          className: "ShootingLobbyCountdownLabel",
          children: fX("shootingLobby:waiting")
        }), !RX && (0, zX.jsxs)(zX.Fragment, {
          children: [(0, zX.jsx)("span", {
            className: "ShootingLobbyCountdownLabel",
            children: fX("shootingLobby:startingIn")
          }), (0, zX.jsx)("span", {
            className: hX()("ShootingLobbyCountdownTime", {
              Soon: aX < 10
            }),
            children: (0, QX.c)(aX)
          })]
        })]
      })
    }

    function dR(XX) {
      let {
        team: RX,
        count: CX,
        cap: fX,
        mine: aX
      } = XX;
      const {
        t: nX
      } = (0, TX.E)();
      return (0, zX.jsxs)("span", {
        className: hX()("ShootingLobbyTeam", {
          Mine: aX,
          Full: CX >= fX
        }),
        style: JX(RX, "tdm"),
        children: [nX(pX[RX]), (0, zX.jsx)("span", {
          className: "ShootingLobbyTeamCount",
          children: nX("shootingLobby:teamCount", {
            count: CX,
            cap: fX
          })
        })]
      })
    }
    var hR = CX(38062),
      PR = CX(1926),
      GR = CX(2124);
    const NR = "--cubeWarfareKillfeedOffset",
      eR = (0, fX.memo)((function(XX) {
        let {
          wire: RX,
          endsAt: CX,
          leaderboard: aX
        } = XX;
        const {
          t: nX
        } = (0, TX.E)(), {
          isTouchScreen: AX
        } = (0, sX.n)(["isTouchScreen"]), [oX, iX] = (0, fX.useState)(null), [LX, cX] = (0, fX.useState)(null), dX = (0, HX.p)(LX, oX, AX);
        ! function(XX, RX) {
          (0, fX.useLayoutEffect)((() => {
            if (!XX || null === RX) return;
            let CX = null;
            const fX = XX => {
                CX = XX, null === XX ? document.body.style.removeProperty(NR) : document.body.style.setProperty(NR, `${XX}px`)
              },
              aX = () => {
                var RX;
                const aX = document.querySelector(".InGameUi .Killfeed");
                if (!aX) return void fX(null);
                const nX = .3 * (0, PR.getRemInPx)(),
                  AX = aX.getBoundingClientRect().top - (null !== (RX = CX) && void 0 !== RX ? RX : nX);
                fX(Math.max(Math.ceil(nX), Math.ceil(XX.getBoundingClientRect().bottom + HX.d - AX)))
              },
              nX = new ResizeObserver(aX);
            nX.observe(XX);
            const AX = document.querySelector(`.InGameUi .${HX.k}`);
            return AX && nX.observe(AX), aX(), window.addEventListener("resize", aX), () => {
              nX.disconnect(), window.removeEventListener("resize", aX), fX(null)
            }
          }), [XX, RX])
        }(oX, dX);
        const [, , hX, PX, , GX, NX, eX, bX, QX, uX] = RX, jX = GX > 0 ? nX("cubeWarfareHud:firstTo", {
          target: GX
        }) : nX("cubeWarfareHud:timeLeft");
        return (0, zX.jsxs)("div", {
          ref: iX,
          className: "CubeWarfareScoreBarContainer",
          style: null === dX ? void 0 : {
            top: dX
          },
          children: [(0, zX.jsxs)("div", {
            ref: cX,
            className: "CubeWarfareScoreBar",
            children: ["tdm" === QX[0] && (0, zX.jsx)(QR, {
              myTeam: NX,
              redScore: QX[1],
              blueScore: QX[2],
              leaderboard: aX,
              target: "diamonds" === PX ? GX : 0,
              clock: (0, zX.jsx)(bR, {
                endsAt: CX,
                label: jX
              })
            }), "ffa" === QX[0] && (0, zX.jsx)(TR, {
              myTeam: NX,
              myScore: bX,
              myRank: QX[1],
              playerCount: QX[2],
              leader: QX[3],
              second: QX[4],
              spectating: eX,
              target: GX,
              clock: (0, zX.jsx)(bR, {
                endsAt: CX,
                label: jX
              })
            })]
          }), null !== uX && (0, zX.jsxs)("div", {
            className: "CubeWarfareScoreLine SmallTextBold",
            children: [(0, zX.jsx)("span", {
              children: nX("cubeWarfareHud:gungameKills", {
                kills: uX[0],
                target: GX
              })
            }), "" !== uX[2] && (0, zX.jsxs)(zX.Fragment, {
              children: [(0, zX.jsx)("span", {
                "aria-hidden": !0,
                children: "\xb7"
              }), (0, zX.jsx)("span", {
                children: nX("cubeWarfareHud:nextWeapon")
              }), (0, zX.jsx)("span", {
                className: "CubeWarfareScoreLineItem",
                children: (0, zX.jsx)(GR.b, {
                  itemName: uX[2],
                  amount: 0,
                  gunTransform: "none"
                })
              })]
            })]
          }), null === uX && "diamonds" === PX && (0, zX.jsxs)("div", {
            className: "CubeWarfareScoreLine SmallTextBold",
            children: [(0, zX.jsx)("span", {
              className: "CubeWarfareScoreLineItem",
              children: (0, zX.jsx)(GR.b, {
                itemName: "Diamond",
                amount: 0
              })
            }), (0, zX.jsx)("span", {
              children: nX("cubeWarfareHud:collectDiamonds")
            })]
          }), null === uX && "diamonds" !== PX && "tdm" === hX && !eX && (0, zX.jsxs)("div", {
            className: "CubeWarfareScoreLine SmallTextBold",
            children: [(0, zX.jsx)("span", {
              children: nX("cubeWarfareHud:yourScore")
            }), (0, zX.jsx)("b", {
              children: bX
            })]
          })]
        })
      }));

    function bR(XX) {
      let {
        endsAt: RX,
        label: CX
      } = XX;
      const fX = (0, QX.i)(RX);
      return (0, zX.jsxs)("div", {
        className: "CubeWarfareClock",
        children: [(0, zX.jsx)("div", {
          className: hX()("CubeWarfareClockTime", {
            Urgent: fX < 60
          }),
          children: (0, QX.c)(fX)
        }), (0, zX.jsx)("div", {
          className: "CubeWarfareClockLabel",
          children: CX
        })]
      })
    }

    function QR(XX) {
      const {
        t: RX
      } = (0, TX.E)(), CX = RX => XX.leaderboard.filter((XX => XX[2] === RX)), fX = {
        team: "Red",
        name: RX(pX.Red),
        score: XX.redScore,
        members: CX("Red")
      }, aX = {
        team: "Blue",
        name: RX(pX.Blue),
        score: XX.blueScore,
        members: CX("Blue")
      }, [nX, AX] = "Blue" === XX.myTeam ? [aX, fX] : [fX, aX], oX = (CX, fX) => (0, zX.jsxs)("div", {
        className: hX()("CubeWarfareSide", fX, `Team-${CX.team}`, {
          Mine: CX.team === XX.myTeam
        }),
        style: JX(CX.team, "tdm"),
        children: [CX.team === XX.myTeam && (0, zX.jsx)("span", {
          className: "CubeWarfareYouTag",
          children: RX("shootingOverlays:you")
        }), (0, zX.jsx)("div", {
          className: "CubeWarfareHeads",
          children: CX.members.map((XX => {
            let [RX, , , , , , CX] = XX;
            return (0, zX.jsx)("span", {
              className: hX()("CubeWarfareHead", {
                Dead: !CX
              }),
              children: (0, zX.jsx)(xX, {
                playerId: RX
              })
            }, RX)
          }))
        }), (0, zX.jsxs)("div", {
          className: "CubeWarfareSideText",
          children: [(0, zX.jsx)("div", {
            className: "CubeWarfareSideName",
            children: (0, zX.jsx)("span", {
              className: "CubeWarfareSideLabel",
              children: CX.name
            })
          }), (0, zX.jsx)("div", {
            className: "CubeWarfareSideScore SmallTextBold",
            children: CX.score
          })]
        }), (0, zX.jsx)(uR, {
          score: CX.score,
          target: XX.target
        })]
      });
      return (0, zX.jsxs)(zX.Fragment, {
        children: [oX(nX, "Left"), XX.clock, oX(AX, "Right")]
      })
    }

    function TR(XX) {
      var RX;
      const {
        t: CX
      } = (0, TX.E)(), fX = FX(), aX = null !== (RX = XX.second) && void 0 !== RX ? RX : XX.spectating || XX.playerCount > 1 ? XX.leader : null;
      return (0, zX.jsxs)(zX.Fragment, {
        children: [!XX.spectating && (0, zX.jsxs)("div", {
          className: hX()("CubeWarfareSide", "Left", "Mine", "Ffa"),
          style: {
            "--team": (0, uX.Db)(XX.myTeam)
          },
          children: [(0, zX.jsx)("span", {
            className: "CubeWarfareYouTag",
            children: CX("shootingOverlays:you")
          }), (0, zX.jsxs)("div", {
            className: "CubeWarfareSideText",
            children: [(0, zX.jsx)("div", {
              className: "CubeWarfareSideName",
              children: (0, zX.jsx)("span", {
                className: "CubeWarfareSideLabel",
                children: CX("cubeWarfareHud:rank", {
                  rank: XX.myRank
                })
              })
            }), (0, zX.jsx)("div", {
              className: "CubeWarfareSideScore SmallTextBold",
              children: XX.myScore
            })]
          }), (0, zX.jsx)(uR, {
            score: XX.myScore,
            target: XX.target
          })]
        }), XX.clock, null !== aX && (0, zX.jsxs)("div", {
          className: hX()("CubeWarfareSide", "Right", "Ffa"),
          children: [(0, zX.jsxs)("div", {
            className: "CubeWarfareSideText",
            children: [(0, zX.jsxs)("div", {
              className: "CubeWarfareSideName",
              children: [(0, zX.jsx)("span", {
                className: "CubeWarfareSideLabel",
                children: null !== XX.second ? CX("cubeWarfareHud:second") : CX("cubeWarfareHud:leader")
              }), (0, zX.jsx)("span", {
                className: "CubeWarfareSideWho",
                children: fX(aX[1])
              })]
            }), (0, zX.jsx)("div", {
              className: "CubeWarfareSideScore SmallTextBold",
              children: aX[2]
            })]
          }), (0, zX.jsx)(uR, {
            score: aX[2],
            target: XX.target
          })]
        })]
      })
    }

    function uR(XX) {
      let {
        score: RX,
        target: CX
      } = XX;
      return (0, zX.jsx)("div", {
        className: hX()("CubeWarfareStrip", {
          Progress: CX > 0
        }),
        children: CX > 0 && (0, zX.jsx)("i", {
          style: {
            transform: `scaleX(${Math.min(1,RX/CX)})`
          }
        })
      })
    }
    const jR = (0, fX.memo)((function(XX) {
      let {
        wire: RX
      } = XX;
      const {
        isTouchScreen: CX
      } = (0, sX.n)(["isTouchScreen"]);
      return CX ? (0, zX.jsx)("div", {
        className: "CubeWarfarePerkColumnTouch",
        children: (0, zX.jsx)(SR, {
          wire: RX,
          touch: !0
        })
      }) : (0, zX.jsx)(wX.c, {
        placement: "bottomLeft",
        children: (0, zX.jsx)(SR, {
          wire: RX
        })
      })
    }));

    function SR(XX) {
      let {
        wire: RX,
        touch: CX = !1
      } = XX;
      const {
        t: fX
      } = (0, TX.E)(), aX = RX[11], nX = RX[12], AX = nX.findIndex((XX => {
        let [, RX] = XX;
        return aX < RX
      }));
      return (0, zX.jsxs)("div", {
        className: "CubeWarfarePerkColumn",
        children: [(0, zX.jsxs)("div", {
          className: "CubeWarfarePerkPoints SmallTextBold",
          children: [(0, zX.jsx)(GX.c, {
            name: "crosshairs"
          }), aX]
        }), nX.map(((XX, RX) => {
          let [oX, iX, LX, cX, dX] = XX;
          const PX = aX >= iX,
            NX = 0 === RX ? 0 : nX[RX - 1][1],
            eX = PX ? 1 : RX === AX ? Math.max(0, (aX - NX) / (iX - NX)) : 0;
          return (0, zX.jsxs)("div", {
            className: hX()("CubeWarfarePerk", {
              Active: dX,
              Reached: PX,
              Next: RX === AX
            }),
            children: [(0, zX.jsxs)("div", {
              className: "CubeWarfarePerkTile",
              children: [!PX && (0, zX.jsx)("div", {
                className: "CubeWarfarePerkFill",
                style: {
                  transform: `scaleY(${eX})`
                }
              }), (0, zX.jsx)(GX.c, {
                name: cX || "lock"
              })]
            }), (0, zX.jsxs)("div", {
              className: "CubeWarfarePerkText SmallTextBold",
              children: [(0, zX.jsx)("span", {
                className: "CubeWarfarePerkName",
                children: LX || fX("cubeWarfareHud:tier", {
                  tier: oX
                })
              }), (0, zX.jsxs)("small", {
                children: [PX && fX(dX ? "cubeWarfareHud:active" : "cubeWarfareHud:noPerk"), !PX && !CX && fX("cubeWarfareHud:toGo", {
                  count: iX - aX
                }), !PX && CX && (0, zX.jsxs)(zX.Fragment, {
                  children: [(0, zX.jsx)(GX.c, {
                    name: "crosshairs"
                  }), " ", iX]
                })]
              })]
            })]
          }, oX)
        }))]
      })
    }

    function zR(XX) {
      const [, RX] = (0, fX.useReducer)((XX => XX + 1), 0);
      (0, fX.useEffect)((() => {
        const CX = XX - performance.now();
        if (0 === XX || CX <= 0) return;
        const fX = window.setTimeout(RX, CX);
        return () => {
          window.clearTimeout(fX)
        }
      }), [XX])
    }
    const WR = ["", "", "cubeWarfareHud:doubleKill", "cubeWarfareHud:tripleKill", "cubeWarfareHud:quadKill", "cubeWarfareHud:rampage"];

    function ZR(XX) {
      let {
        store: RX
      } = XX;
      const CX = VR(qX(RX, "kill"), 2500),
        fX = FX();
      return CX ? (0, zX.jsx)(pR, {
        victimName: fX(CX.wire[2]),
        headshot: CX.wire[4],
        killsThisLife: CX.wire[5],
        gold: CX.wire[6]
      }, CX.seq) : null
    }

    function JR(XX) {
      let {
        store: RX
      } = XX;
      const CX = VR(qX(RX, "tier"), 3500);
      return CX ? (0, zX.jsx)(BR, {
        tier: CX.wire[1],
        perk: CX.wire[2],
        icon: CX.wire[3]
      }, CX.seq) : null
    }

    function pR(XX) {
      let {
        victimName: RX,
        headshot: CX,
        killsThisLife: fX,
        gold: aX
      } = XX;
      const {
        t: nX
      } = (0, TX.E)(), AX = WR[Math.min(fX, WR.length - 1)];
      return (0, zX.jsxs)("div", {
        className: "CubeWarfareKillPop",
        children: [AX && (0, zX.jsx)("div", {
          className: "CubeWarfareMultiKill SmallTextBold",
          children: nX(AX)
        }), (0, zX.jsxs)("div", {
          className: "CubeWarfareKillLine SmallTextBold",
          children: [(0, zX.jsx)("span", {
            className: "CubeWarfareKillTag",
            children: nX("cubeWarfareHud:eliminated")
          }), (0, zX.jsx)("span", {
            className: "CubeWarfareKillName",
            children: RX
          })]
        }), (0, zX.jsxs)("div", {
          className: "CubeWarfareKillRewards",
          children: [aX > 0 && (0, zX.jsxs)("span", {
            className: "CubeWarfareReward Gold SmallTextBold",
            children: [`+${aX}`, (0, zX.jsx)(GX.c, {
              name: "coins",
              className: "CubeWarfareCoin"
            })]
          }), CX && (0, zX.jsxs)("span", {
            className: "CubeWarfareReward Headshot SmallTextBold",
            children: [(0, zX.jsx)(GX.c, {
              name: "crosshairs"
            }), nX("shootingOverlays:headshot")]
          })]
        })]
      })
    }

    function BR(XX) {
      let {
        tier: RX,
        perk: CX,
        icon: fX
      } = XX;
      const {
        t: aX
      } = (0, TX.E)();
      return (0, zX.jsxs)("div", {
        className: "CubeWarfareTierBanner",
        children: [(0, zX.jsx)("div", {
          className: "CubeWarfareTierIcon",
          children: (0, zX.jsx)(GX.c, {
            name: fX || "crosshairs"
          })
        }), (0, zX.jsxs)("div", {
          children: [(0, zX.jsx)("div", {
            className: "CubeWarfareTierTitle",
            children: aX("cubeWarfareHud:tierReached", {
              tier: RX
            })
          }), (0, zX.jsx)("div", {
            className: "CubeWarfareTierPerk SmallTextBold",
            children: CX ? aX("cubeWarfareHud:perkActive", {
              perk: CX
            }) : aX("cubeWarfareHud:noPerk")
          })]
        })]
      })
    }

    function VR(XX, RX) {
      return zR(XX ? XX.at + RX : 0), XX && performance.now() - XX.at < RX ? XX : null
    }
    var MR = CX(3460);

    function UR() {
      var XX, RX;
      const CX = null === (XX = (0, MR.k)("currencyAmounts")) || void 0 === XX || null === (RX = XX.gold) || void 0 === RX ? void 0 : RX.amount,
        [aX, nX] = (0, fX.useState)(0),
        AX = (0, fX.useRef)(CX);
      return (0, fX.useEffect)((() => {
        void 0 !== CX && void 0 !== AX.current && CX > AX.current && nX((XX => XX + 1)), AX.current = CX
      }), [CX]), void 0 === CX ? null : (0, zX.jsx)(wX.c, {
        placement: "statBars",
        children: (0, zX.jsxs)("div", {
          className: hX()("CubeWarfareWallet SmallTextBold", {
            Bump: aX > 0
          }),
          children: [(0, zX.jsx)(GX.c, {
            name: "coins",
            className: "CubeWarfareCoin"
          }), CX]
        }, aX)
      })
    }

    function FR(XX) {
      let {
        endsAt: RX
      } = XX;
      return 0 === RX ? null : (0, zX.jsx)(yR, {
        endsAt: RX
      }, RX)
    }

    function xR(XX) {
      let {
        endsAt: RX
      } = XX;
      return zR(RX), RX <= performance.now() ? null : (0, zX.jsx)("div", {
        className: "CubeWarfareProtectionEdge"
      })
    }

    function yR(XX) {
      let {
        endsAt: RX
      } = XX;
      const {
        t: CX
      } = (0, TX.E)(), [aX] = (0, fX.useState)((() => Math.max(0, RX - performance.now())));
      return zR(RX), RX <= performance.now() ? null : (0, zX.jsxs)("div", {
        className: "CubeWarfareProtection",
        children: [(0, zX.jsx)(GX.c, {
          name: "shield-halved",
          className: "CubeWarfareProtectionIcon"
        }), (0, zX.jsxs)("div", {
          className: "CubeWarfareProtectionText SmallTextBold",
          children: [CX("cubeWarfareHud:spawnProtected"), (0, zX.jsx)("small", {
            children: CX("cubeWarfareHud:spawnProtectedHint")
          })]
        }), (0, zX.jsx)("div", {
          className: "CubeWarfareProtectionDrain",
          style: {
            "--cubeWarfareDrainMs": `${aX}ms`
          }
        })]
      })
    }

    function kR(XX) {
      let {
        place: RX,
        hidden: CX = !1,
        children: fX
      } = XX;
      return "OverHotbar" !== RX ? (0, zX.jsx)("div", {
        className: hX()("CubeWarfareCentreSlot", RX, {
          Hidden: CX
        }),
        children: fX
      }) : (0, zX.jsx)(wX.c, {
        children: (0, zX.jsx)("div", {
          className: "CubeWarfareOverHotbar",
          children: (0, zX.jsx)("div", {
            className: "CubeWarfareCentreSlot OverHotbar",
            children: fX
          })
        })
      })
    }
    const mR = XX => {
      var RX;
      const CX = null === (RX = XX.attributes.customAttributes) || void 0 === RX ? void 0 : RX.shotsLeft;
      return "number" === typeof CX && XX.clipSize ? (0, zX.jsx)(vR, {
        item: XX,
        shotsLeft: CX,
        clipSize: XX.clipSize
      }) : null
    };

    function vR(XX) {
      let {
        item: RX,
        shotsLeft: CX,
        clipSize: aX
      } = XX;
      const {
        t: nX
      } = (0, TX.E)(), AX = function(XX, RX, CX) {
        const [aX, nX] = (0, fX.useState)(null), AX = (0, fX.useRef)(XX), oX = (0, fX.useRef)(0);
        return (0, rX.c)("middleScreenBarInitiate", (XX => {
          let {
            duration: CX
          } = XX;
          CX >= 400 && AX.current < RX && nX({
            key: ++oX.current,
            ms: CX
          })
        })), (0, rX.c)("middleScreenBarRemove", (() => {
          nX(null)
        })), (0, fX.useEffect)((() => {
          const RX = XX > AX.current;
          AX.current = XX, RX && nX(null)
        }), [XX]), (0, fX.useEffect)((() => {
          nX(null)
        }), [CX]), (0, fX.useEffect)((() => {
          if (!aX) return;
          const XX = window.setTimeout((() => {
            nX(null)
          }), aX.ms);
          return () => {
            window.clearTimeout(XX)
          }
        }), [aX]), aX
      }(CX, aX, RX.instance), oX = CX <= Math.ceil(.25 * aX);
      return (0, zX.jsx)(wX.c, {
        placement: "statBars",
        children: (0, zX.jsxs)("div", {
          className: hX()("CubeWarfareAmmo", {
            Low: oX,
            Reloading: null !== AX
          }),
          children: [null === AX && (0, zX.jsxs)(zX.Fragment, {
            children: [(0, zX.jsx)("span", {
              className: "CubeWarfareAmmoMag SmallTextBold",
              children: CX
            }), (0, zX.jsx)("span", {
              className: "CubeWarfareAmmoClip SmallTextBold",
              children: `/ ${aX}`
            })]
          }), null !== AX && (0, zX.jsxs)("span", {
            className: "CubeWarfareAmmoReloading SmallTextBold",
            children: [nX("cubeWarfareHud:reloading"), (0, zX.jsx)("i", {
              className: "CubeWarfareAmmoReloadBar",
              style: {
                "--cubeWarfareReloadMs": `${AX.ms}ms`
              }
            }, AX.key)]
          }), (0, zX.jsx)("span", {
            className: "CubeWarfareAmmoGun",
            children: (0, zX.jsx)(GR.b, {
              itemName: RX.name,
              amount: 0,
              gunTransform: "none"
            })
          }), oX && null === AX && (0, zX.jsx)(gX.b, {
            noaAction: "ReloadGun",
            className: "CubeWarfareAmmoKey",
            padHidesKey: !0
          })]
        })
      })
    }

    function KR(XX) {
      let {
        store: RX
      } = XX;
      const CX = qX(RX, "hud"),
        aX = qX(RX, "leaderboard"),
        nX = (0, PX.g)("connectedGame", (XX => XX.replay));
      ! function(XX) {
        (0, fX.useEffect)((() => {
          const RX = (0, hR.q)({
              headshot: (RX, CX) => {
                var fX;
                const aX = performance.now(),
                  nX = XX.get("killfeed").findLast((XX => {
                    let {
                      at: fX,
                      wire: nX
                    } = XX;
                    return nX[0] === RX && nX[1] === CX && aX - fX < 3e3
                  }));
                return null !== (fX = null === nX || void 0 === nX ? void 0 : nX.wire[3]) && void 0 !== fX && fX
              },
              streakLabel: XX => `\xd7${XX}`
            }),
            CX = (0, hR.n)(mR);
          return () => {
            RX(), CX()
          }
        }), [XX])
      }(RX);
      const AX = CX.wire;
      if (!AX || "match" !== AX[1] || nX) return null;
      const oX = !AX[7];
      return (0, zX.jsxs)("div", {
        className: "CubeWarfareHud",
        children: [(0, zX.jsx)(eR, {
          wire: AX,
          endsAt: CX.endsAt,
          leaderboard: aX
        }), oX && (0, zX.jsxs)(zX.Fragment, {
          children: [(0, zX.jsx)(jR, {
            wire: AX
          }), (0, zX.jsx)(qR, {
            store: RX,
            protectionEndsAt: CX.spawnProtectionEndsAt
          }), (0, zX.jsx)(UR, {}), (0, zX.jsx)(xR, {
            endsAt: CX.spawnProtectionEndsAt
          })]
        })]
      })
    }

    function qR(XX) {
      let {
        store: RX,
        protectionEndsAt: CX
      } = XX;
      const {
        isTouchScreen: fX
      } = (0, sX.n)(["isTouchScreen"]), aX = (0, rX.d)("aimingOverlay", "none"), nX = (0, zX.jsx)(FR, {
        endsAt: CX
      }), AX = (0, zX.jsx)(JR, {
        store: RX
      }), oX = (0, zX.jsx)(ZR, {
        store: RX
      });
      if (!fX) return (0, zX.jsxs)(kR, {
        place: "OverHotbar",
        children: [nX, AX, oX]
      });
      const iX = "sniper" === aX;
      return (0, zX.jsxs)(zX.Fragment, {
        children: [(0, zX.jsxs)(kR, {
          place: "AboveCrosshair",
          hidden: iX,
          children: [nX, oX]
        }), (0, zX.jsx)(kR, {
          place: "BelowCrosshair",
          hidden: iX,
          children: AX
        })]
      })
    }
    var lR = CX(381);
    const YR = 2 * Math.PI * 19;

    function DR(XX) {
      var RX, CX;
      let {
        store: aX,
        variation: nX,
        state: AX
      } = XX;
      const {
        t: oX
      } = (0, TX.E)(), iX = qX(aX, "death"), LX = qX(aX, "leaderboard"), cX = FX(), dX = (0, fX.useRef)(performance.now()), hX = (0, fX.useRef)(AX.alive);
      !AX.alive && hX.current && (dX.current = performance.now()), hX.current = AX.alive;
      const PX = (0, fX.useRef)(null);
      iX && iX.at >= dX.current - 3e3 && (PX.current = {
        diedAt: dX.current,
        wire: iX.wire
      });
      const eX = (null === (RX = PX.current) || void 0 === RX ? void 0 : RX.diedAt) === dX.current ? PX.current.wire : null,
        [, bX, QX, uX, jX, SX, JX, pX, BX] = null !== eX && void 0 !== eX ? eX : [],
        VX = "player" === bX && "" !== QX,
        MX = null === (CX = LX.find((XX => XX[0] === QX))) || void 0 === CX ? void 0 : CX[2];
      return (0, zX.jsxs)("div", {
        className: "ShootingDeathCard",
        style: {
          "--killer": VX && MX ? ZX(MX, nX) : void 0
        },
        children: [(0, zX.jsxs)("div", {
          className: "ShootingDeathKiller",
          children: [VX && (0, zX.jsx)("div", {
            className: "ShootingDeathHead",
            children: (0, zX.jsx)(xX, {
              playerId: QX
            })
          }), !VX && (0, zX.jsx)("div", {
            className: "ShootingDeathHead ShootingDeathSkull",
            children: (0, zX.jsx)(GX.c, {
              name: "skull"
            })
          }), (0, zX.jsxs)("div", {
            className: "ShootingDeathWho",
            children: [VX && (0, zX.jsxs)(zX.Fragment, {
              children: [(0, zX.jsx)("div", {
                className: "ShootingDeathEyebrow SmallTextBold",
                children: oX(`${WX}killedBy`)
              }), (0, zX.jsx)("div", {
                className: "ShootingDeathName FullyFancyText",
                children: cX(null !== uX && void 0 !== uX ? uX : "")
              })]
            }), !VX && (0, zX.jsx)("div", {
              className: "ShootingDeathName FullyFancyText",
              children: oX(IR(bX))
            }), jX && (0, zX.jsxs)("div", {
              className: "ShootingDeathWeapon SmallTextBold",
              children: [(0, zX.jsx)("span", {
                className: "ShootingDeathGun",
                children: (0, zX.jsx)(GR.b, {
                  itemName: jX,
                  amount: 0,
                  gunTransform: "none"
                })
              }), (0, zX.jsx)("span", {
                children: jX
              }), SX && (0, zX.jsxs)("span", {
                className: "ShootingDeathHeadshot",
                children: [(0, zX.jsx)(GX.c, {
                  name: "crosshairs"
                }), " ", oX(`${WX}headshot`)]
              })]
            })]
          }), (0, zX.jsx)(wR, {
            secondsLeft: AX.secondsLeft,
            totalSeconds: AX.totalSeconds,
            alive: AX.alive
          })]
        }), eX && (0, zX.jsxs)("div", {
          className: "ShootingDeathLife",
          children: [(0, zX.jsx)(yX, {
            value: String(JX),
            label: oX(`${WX}killsThisLife`)
          }), (0, zX.jsx)(yX, {
            icon: "crosshairs",
            value: String(pX),
            label: oX(`${WX}streakPoints`)
          }), (0, zX.jsx)(yX, {
            icon: "coins",
            value: `+${BX}`,
            label: oX(`${WX}goldEarned`),
            gold: !0
          })]
        }), (0, zX.jsxs)("div", {
          className: "ShootingDeathActions",
          children: [(0, zX.jsx)(NX.d, {
            className: "ShootingDeathLoadout",
            onClick: () => {
              sX.d.set({
                openEverythingMenuName: lR.p.SHOP
              })
            },
            touchPressOn: "pointerup",
            children: (0, zX.jsxs)("span", {
              className: "ShootingDeathLoadoutText",
              children: [oX(`${WX}changeLoadout`), (0, zX.jsx)(gX.b, {
                noaAction: "OpenShop",
                padHidesKey: !0
              })]
            })
          }), (0, zX.jsx)("div", {
            className: "ShootingDeathStatus FullyFancyText",
            children: AX.status
          })]
        })]
      })
    }

    function IR(XX) {
      switch (XX) {
        case "self":
          return `${WX}diedSelf`;
        case "void":
          return `${WX}diedVoid`;
        default:
          return "respawnPage:youDied"
      }
    }

    function wR(XX) {
      let {
        secondsLeft: RX,
        totalSeconds: CX,
        alive: fX
      } = XX;
      const aX = fX || RX <= 0,
        nX = CX > 0 ? Math.min(1, RX / CX) : 0;
      return (0, zX.jsxs)("div", {
        className: "ShootingDeathRing",
        children: [(0, zX.jsxs)("svg", {
          viewBox: "0 0 44 44",
          children: [(0, zX.jsx)("circle", {
            className: "ShootingDeathRingTrack",
            cx: "22",
            cy: "22",
            r: 19
          }), (0, zX.jsx)("circle", {
            className: "ShootingDeathRingFill",
            cx: "22",
            cy: "22",
            r: 19,
            strokeDasharray: YR,
            strokeDashoffset: YR * (1 - (aX ? 0 : nX))
          })]
        }), (0, zX.jsxs)("b", {
          className: "FullyFancyText",
          children: [aX && (0, zX.jsx)(GX.c, {
            name: "check"
          }), !aX && RX]
        })]
      })
    }
    const HR = [1, 0, 2],
      sR = [`${WX}place1`, `${WX}place2`, `${WX}place3`],
      OR = [`${WX}place1Short`, `${WX}place2Short`, `${WX}place3Short`],
      gR = {
        streak: `${WX}reasonTimeUp_streak`,
        diamonds: `${WX}reasonTimeUp_diamonds`,
        kills: `${WX}reasonTimeUp_kills`
      },
      ER = {
        streak: null,
        diamonds: `${WX}reasonTarget_diamonds`,
        kills: `${WX}reasonTarget_kills`
      };

    function tR(XX) {
      let {
        store: RX
      } = XX;
      const CX = qX(RX, "roundEnd"),
        fX = qX(RX, "hud").wire,
        aX = (0, PX.h)("localPlayerAlive"),
        nX = (0, QX.i)(CX.lobbyAt),
        AX = (0, PX.g)("connectedGame", (XX => XX.replay));
      return "roundEnd" !== CX.wire[0] || !fX || !aX || nX <= 0 || AX ? null : (0, zX.jsx)(rR, {
        wire: CX.wire,
        hud: fX,
        lobbyAt: CX.lobbyAt,
        secondsLeft: nX
      }, CX.lobbyAt)
    }
    const rR = (0, fX.memo)((function(XX) {
      let {
        wire: RX,
        hud: CX,
        lobbyAt: aX,
        secondsLeft: nX
      } = XX;
      const {
        t: AX
      } = (0, TX.E)(), [oX] = (0, fX.useState)((() => Math.max(0, aX - performance.now()))), iX = FX(), [, LX, cX, dX, , PX, GX, NX, eX, bX, , QX, uX, jX, SX, ZX, BX, VX] = RX, [, , MX, xX, , kX, mX, vX] = CX, KX = "tdm" === MX, qX = XX => XX === mX ? AX(`${WX}teamYours`, {
        team: AX(pX[XX])
      }) : AX(pX[XX]);
      return (0, zX.jsxs)("div", {
        className: hX()("ShootingResults", "win" === LX ? "Won" : "Lost"),
        style: {
          "--lobbyMs": `${VX}ms`,
          "--lobbyElapsedMs": `${Math.max(0,VX-oX)}ms`
        },
        children: [(0, zX.jsx)("div", {
          className: "ShootingResultsTitle FullyFancyText",
          children: XC(AX, RX, KX, vX, iX)
        }), (0, zX.jsxs)("div", {
          className: "ShootingResultsScore FullyFancyText",
          children: [KX && (0, zX.jsxs)(zX.Fragment, {
            children: [(0, zX.jsx)("span", {
              className: "ShootingResultsTeam",
              children: qX("Red")
            }), (0, zX.jsx)("b", {
              style: JX("Red", "tdm"),
              children: NX
            }), (0, zX.jsx)("span", {
              className: "ShootingResultsDash",
              children: "\u2013"
            }), (0, zX.jsx)("b", {
              style: JX("Blue", "tdm"),
              children: eX
            }), (0, zX.jsx)("span", {
              className: "ShootingResultsTeam",
              children: qX("Blue")
            })]
          }), !KX && ("win" === LX || "" !== PX) && (0, zX.jsxs)(zX.Fragment, {
            children: [(0, zX.jsx)("span", {
              className: "ShootingResultsTeam",
              children: "win" === LX ? AX(`${WX}youWonWith`) : AX(`${WX}playerWonWith`, {
                name: iX(PX)
              })
            }), (0, zX.jsx)("b", {
              style: JX(dX, "ffa"),
              children: bX
            })]
          })]
        }), (0, zX.jsx)("div", {
          className: "ShootingResultsWhy SmallTextBold",
          children: RC(AX, GX, KX, UX(xX), kX)
        }), QX.length > 0 && (0, zX.jsx)("div", {
          className: "ShootingResultsPodium",
          children: HR.filter((XX => XX < QX.length)).map((XX => (0, zX.jsx)(CC, {
            entry: QX[XX],
            place: XX,
            mvp: QX[XX][0] === uX,
            tdm: KX
          }, XX)))
        }), !vX && (0, zX.jsxs)("div", {
          className: "ShootingResultsYou",
          children: [(0, zX.jsx)(yX, {
            value: String(jX),
            label: AX(`${WX}kills`)
          }), (0, zX.jsx)(yX, {
            value: String(SX),
            label: AX(`${WX}deaths`)
          }), (0, zX.jsx)(yX, {
            icon: "crosshairs",
            value: String(ZX),
            label: AX(`${WX}bestStreak`)
          }), (0, zX.jsx)(yX, {
            icon: "coins",
            value: `+${BX}`,
            label: AX(`${WX}goldEarned`),
            gold: !0
          })]
        }), (0, zX.jsxs)("div", {
          className: "ShootingResultsNext SmallTextBold",
          children: [(0, zX.jsx)("span", {
            children: AX(`${WX}backToLobby`, {
              seconds: String(nX)
            })
          }), (0, zX.jsx)("span", {
            className: "ShootingResultsBar",
            children: (0, zX.jsx)("i", {})
          })]
        })]
      })
    }));

    function XC(XX, RX, CX, fX, aX) {
      const [, nX, AX, oX, , iX] = RX;
      return fX && CX ? XX(`${WX}teamWins`, {
        team: VX(oX) ? XX(pX[oX]) : oX
      }) : fX ? "" === iX ? XX(`${WX}matchOver`) : XX(`${WX}playerWins`, {
        name: aX(iX)
      }) : "win" === nX ? XX(`${WX}victory`) : CX || 0 === AX ? XX(`${WX}defeat`) : AX <= sR.length ? XX(sR[AX - 1]) : XX(`${WX}placeNth`, {
        place: String(AX)
      })
    }

    function RC(XX, RX, CX, fX, aX) {
      switch (RX) {
        case "timeUp":
          return XX(gR[fX]);
        case "target": {
          const RX = ER[fX];
          return RX && aX > 0 ? XX(RX, {
            target: String(aX)
          }) : XX(`${WX}reasonTarget`)
        }
        case "lastTeam":
          return XX(CX ? `${WX}reasonLastTeam` : `${WX}reasonLastPlayer`)
      }
    }

    function CC(XX) {
      let {
        entry: RX,
        place: CX,
        mvp: fX,
        tdm: aX
      } = XX;
      const {
        t: nX
      } = (0, TX.E)(), AX = FX(), [oX, iX, LX, cX, dX] = RX, NX = (0, PX.h)("players").localId;
      return (0, zX.jsxs)("div", {
        className: hX()("ShootingPodiumCard", `Place${CX+1}`, {
          Mvp: fX,
          Mine: oX === NX,
          Team: aX
        }),
        style: aX ? JX(LX, "tdm") : void 0,
        children: [fX && (0, zX.jsx)("span", {
          className: "ShootingPodiumCrown",
          children: (0, zX.jsx)(GX.c, {
            name: "crown"
          })
        }), (0, zX.jsx)("div", {
          className: "ShootingPodiumHead",
          children: (0, zX.jsx)(xX, {
            playerId: oX
          })
        }), (0, zX.jsxs)("div", {
          className: "ShootingPodiumPlace SmallTextBold",
          children: [nX(OR[CX]), fX && ` \xb7 ${nX(`${WX}mvp`)}`]
        }), (0, zX.jsx)("div", {
          className: "ShootingPodiumName SmallTextBold",
          children: AX(iX)
        }), (0, zX.jsx)("div", {
          className: "ShootingPodiumStats SmallTextBold",
          children: nX(`${WX}podiumStats`, {
            kills: String(cX),
            score: String(dX)
          })
        })]
      })
    }

    function fC(XX) {
      var RX, CX;
      let {
        store: aX,
        variation: nX
      } = XX;
      const AX = "lobby" !== (null !== (RX = null === (CX = qX(aX, "hud").wire) || void 0 === CX ? void 0 : CX[1]) && void 0 !== RX ? RX : "lobby");
      return (0, fX.useEffect)((() => {
        if (!AX) return;
        const XX = (0, iX.B)(iX.x);
        return () => {
          XX(), (0, iX.h)()
        }
      }), [AX]), (0, fX.useEffect)((() => (0, iX.G)((XX => (0, zX.jsx)(DR, {
        store: aX,
        variation: nX,
        state: XX
      })))), [aX, nX]), (0, zX.jsx)(tR, {
        store: aX
      })
    }

    function aC(XX) {
      return (0, zX.jsxs)(zX.Fragment, {
        children: [(0, zX.jsx)(KR, {
          ...XX
        }), (0, zX.jsx)(fC, {
          ...XX
        }), (0, zX.jsx)(iR, {
          ...XX
        })]
      })
    }
    const nC = "CubeWarfareUi",
      AC = "CubeWarfareFfa",
      oC = function(XX, RX, CX, nX) {
        let {
          localPlayerId: AX
        } = nX;
        const dX = new KX,
          hX = "tdm" === CX ? "tdm" : "ffa";
        let PX = null,
          GX = null,
          NX = null;
        return {
          onCreate: XX => {
            document.body.classList.add(nC), document.body.classList.toggle(AC, "ffa" === hX), GX = new cX.e(XX, AX), NX = new fR((XX => {
              oX.j.ed(CR, XX, !0)
            }), (RX => {
              XX.sendCommand(RX)
            })), PX = (0, iX.J)((0, fX.createElement)(fX.Fragment, null, (0, fX.createElement)(LX.d, {
              controller: GX
            }), (0, fX.createElement)(aC, {
              store: dX,
              votes: NX,
              variation: hX
            })), {
              content: (0, fX.createElement)(DX, {
                store: dX,
                variation: hX
              })
            })
          },
          onClose: () => {
            var XX, RX, CX;
            document.body.classList.remove(nC, AC), null === (XX = PX) || void 0 === XX || XX(), PX = null, null === (RX = GX) || void 0 === RX || RX.dispose(), GX = null, null === (CX = NX) || void 0 === CX || CX.dispose(), NX = null
          },
          onAfterRender: (XX, RX) => {
            var CX;
            null === (CX = GX) || void 0 === CX || CX.frame(RX.cameraHeading)
          },
          onReceivedMessageFromServer: (XX, RX) => {
            var CX;
            (dX.ld(XX, RX), XX === aX) && (null === (CX = NX) || void 0 === CX || CX.onLobby(dX.get("lobby").wire))
          }
        }
      }
  },
  41111: (XX, RX, CX) => {
    CX.d(RX, {
      d: () => nX
    });
    var fX = CX(58),
      aX = CX(1373);
    const nX = (0, fX.memo)((function(XX) {
      let {
        controller: RX
      } = XX;
      return (0, aX.jsxs)("div", {
        className: "DamageFeedback",
        ref: RX.bindElement,
        children: [(0, aX.jsx)("div", {
          className: "DamageFeedbackLow",
          children: (0, aX.jsx)("div", {
            className: "DamageFeedbackShade"
          })
        }), (0, aX.jsx)("div", {
          className: "DamageFeedbackArcs"
        })]
      })
    }))
  },
  41103: (XX, RX, CX) => {
    CX.d(RX, {
      e: () => oX
    });
    var fX = CX(27);
    const aX = "DamageFeedbackArcsShown",
      nX = .45,
      AX = .2;
    class oX {
      constructor(XX, RX) {
        let {
          arcs: CX = !0,
          edgeGlow: aX = !0,
          lowHealthShade: nX = !0,
          enabled: AX = !0
        } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        this.api = XX, this.localPlayerId = RX, this.root = null, this.lowLayer = null, this.arcLayer = null, this.arcs = [], this.flashes = [], this.lastHealthPool = null, this.lastDrop = {
          frac: 0,
          at: -1 / 0
        }, this.maxHealth = null, this.va = 1, this.dead = !1, this.enabled = void 0, this.parts = void 0, this.cameraHeading = 0, this.token = void 0, this.readHealth = NaN, this.readShield = NaN, this.readMaxHealth = NaN, this.bindElement = XX => {
          var RX, CX;
          this.clearHits(), this.root = XX, this.lowLayer = null !== (RX = null === XX || void 0 === XX ? void 0 : XX.querySelector(".DamageFeedbackLow")) && void 0 !== RX ? RX : null, this.arcLayer = null !== (CX = null === XX || void 0 === XX ? void 0 : XX.querySelector(".DamageFeedbackArcs")) && void 0 !== CX ? CX : null, this.showRoot(), this.drawLow()
        }, this.parts = {
          arcs: CX,
          edgeGlow: aX,
          lowHealthShade: nX
        }, this.enabled = AX, this.token = fX.j.subscribe("damagedByOtherPlayer", (XX => {
          let {
            direction: RX,
            ka: CX
          } = XX;
          this.onHurt(RX, CX)
        })), this.syncHealth(), this.showCustomDamage()
      }
      OW(XX) {
        XX !== this.enabled && (this.enabled = XX, this.showCustomDamage(), XX || this.clearHits(), this.showRoot())
      }
      frame(XX) {
        this.syncHealth(), this.cameraHeading = XX;
        for (const RX of this.arcs) this.drawArcAngle(RX)
      }
      dispose() {
        fX.j.unsubscribe(this.token), this.clearHits(), document.body.classList.remove(aX)
      }
      showCustomDamage() {
        document.body.classList.toggle(aX, this.enabled && this.parts.arcs)
      }
      showRoot() {
        this.root && (this.root.style.display = this.enabled ? "" : "none")
      }
      syncHealth() {
        const XX = this.api.getClientOption(this.localPlayerId, "_health"),
          RX = this.api.getClientOption(this.localPlayerId, "_shield"),
          CX = this.api.getClientOption(this.localPlayerId, "_totalMaxHealth");
        if (Object.is(XX, this.readHealth) && Object.is(RX, this.readShield) && Object.is(CX, this.readMaxHealth)) return;
        if (this.readHealth = XX, this.readShield = RX, this.readMaxHealth = CX, null === XX || void 0 === XX || !CX) return this.lastHealthPool = null, this.maxHealth = null, this.va = 1, this.dead = !1, void this.drawLow();
        const fX = XX + (null !== RX && void 0 !== RX ? RX : 0);
        if (null !== this.lastHealthPool && fX < this.lastHealthPool) {
          const XX = performance.now(),
            RX = (this.lastHealthPool - fX) / CX;
          this.lastDrop = XX - this.lastDrop.at < 300 ? {
            frac: this.lastDrop.frac + RX,
            at: this.lastDrop.at
          } : {
            frac: RX,
            at: XX
          }
        }
        this.dead = XX <= 0, this.dead && this.clearHits(), this.lastHealthPool = fX, this.maxHealth = CX, this.va = XX > 0 ? XX / CX : 1, this.drawLow()
      }
      onHurt(XX, RX) {
        if (this.syncHealth(), this.dead || !this.enabled) return;
        const CX = Math.min(1, this.takeDamageFrac(RX) / .3);
        null !== XX && this.parts.arcs && this.showArc(XX, CX), this.parts.edgeGlow && this.flashEdge(null === XX ? null : XX - this.cameraHeading, .4 + .6 * CX)
      }
      takeDamageFrac(XX) {
        if (void 0 !== XX && this.maxHealth) return XX / this.maxHealth;
        if (performance.now() - this.lastDrop.at >= 300) return .12;
        const {
          frac: RX
        } = this.lastDrop;
        return this.lastDrop = {
          frac: 0,
          at: -1 / 0
        }, RX
      }
      drawLow() {
        if (!this.lowLayer || !this.parts.lowHealthShade) return;
        const XX = LX((nX - this.va) / .25),
          RX = LX((AX - this.va) / .15000000000000002),
          CX = this.va < nX;
        this.lowLayer.classList.toggle("Active", CX), this.lowLayer.classList.toggle("Critical", this.va < AX), this.lowLayer.style.opacity = String(CX ? .55 + .3 * XX + .15 * RX : 0)
      }
      showArc(XX, RX) {
        var CX, fX;
        if (!this.arcLayer) return;
        let aX = this.arcs.find((RX => iX(RX.direction, XX) < .6));
        if (!aX) {
          const RX = document.createElement("div");
          RX.className = "DamageFeedbackArc", RX.appendChild(document.createElement("div")).className = "DamageFeedbackArcBand", this.arcLayer.appendChild(RX), aX = {
            element: RX,
            direction: XX,
            drawnAngle: null,
            fade: null,
            pop: null
          }, this.arcs.push(aX)
        }
        aX.direction = XX, this.drawArcAngle(aX);
        const nX = aX.fade ? Number(getComputedStyle(aX.element).opacity) : 0;
        null === (CX = aX.fade) || void 0 === CX || CX.cancel(), null === (fX = aX.pop) || void 0 === fX || fX.cancel(), aX.element.style.opacity = "1";
        const AX = aX.element.animate([{
          opacity: nX
        }, {
          opacity: 1
        }], 144);
        aX.fade = AX, aX.pop = aX.element.animate([{
          scale: 1.1 + (1.16 - 1.1) * RX
        }, {
          scale: 1
        }], {
          duration: 160,
          easing: "cubic-bezier(0.2, 0.7, 0.3, 1)"
        });
        const oX = aX;
        AX.onfinish = () => {
          if (oX.fade !== AX) return;
          const XX = oX.element.animate([{
            opacity: 1
          }, {
            opacity: 0
          }], {
            delay: 936,
            duration: 864,
            easing: "cubic-bezier(0.4, 0, 0.7, 1)",
            fill: "forwards"
          });
          XX.startTime = AX.startTime, oX.fade = XX, XX.onfinish = () => {
            oX.fade === XX && (oX.element.remove(), cX(this.arcs, oX))
          }
        }
      }
      drawArcAngle(XX) {
        const RX = XX.direction - this.cameraHeading;
        (null === XX.drawnAngle || Math.abs(RX - XX.drawnAngle) > .005) && (XX.drawnAngle = RX, XX.element.style.rotate = `${RX}rad`)
      }
      flashEdge(XX, RX) {
        var CX, fX, aX;
        if (!this.root) return;
        let nX = this.flashes.find((RX => null === RX.angle || null === XX ? RX.angle === XX : iX(RX.angle, XX) < .5));
        if (!nX) {
          const RX = document.createElement("div");
          RX.className = "DamageFeedbackFlash";
          const CX = RX.appendChild(document.createElement("div"));
          CX.className = "DamageFeedbackFlashGlow", this.root.insertBefore(RX, this.arcLayer), nX = {
            element: RX,
            glow: CX,
            angle: XX,
            level: 0,
            animation: null
          }, this.flashes.push(nX)
        }
        const AX = null === (CX = nX.animation) || void 0 === CX || null === (fX = CX.effect) || void 0 === fX ? void 0 : fX.getComputedTiming().progress,
          oX = null === AX || void 0 === AX ? 0 : nX.level * (1 - AX);
        nX.level = Math.min(1, Math.max(RX, oX + .6 * RX)), nX.angle = XX;
        const {
          x: LX,
          y: dX,
          rx: hX,
          ry: PX
        } = function(XX, RX) {
          const CX = window.innerWidth,
            fX = window.innerHeight;
          if (null === XX) return {
            x: CX / 2,
            y: fX / 2,
            rx: 0,
            ry: 0
          };
          const aX = Math.sin(XX),
            nX = -Math.cos(XX),
            AX = CX / 2 / Math.max(1e-6, Math.abs(aX)),
            oX = fX / 2 / Math.max(1e-6, Math.abs(nX)),
            iX = Math.min(AX, oX),
            LX = Math.round(CX / 2 + aX * iX),
            cX = Math.round(fX / 2 + nX * iX),
            dX = fX / 100 * (.85 + .25 * RX),
            hX = AX <= oX,
            PX = Math.round((hX ? 30 : 74) * dX),
            GX = Math.round((hX ? 58 : 26) * dX);
          return {
            x: LX,
            y: cX,
            rx: PX,
            ry: GX
          }
        }(XX, nX.level), {
          style: GX
        } = nX.glow;
        nX.glow.classList.toggle("Everywhere", null === XX), GX.setProperty("--glowX", `${LX}px`), GX.setProperty("--glowY", `${dX}px`), GX.setProperty("--glowRx", `${hX}px`), GX.setProperty("--glowRy", `${PX}px`), nX.element.style.transformOrigin = `${LX}px ${dX}px`, null === (aX = nX.animation) || void 0 === aX || aX.cancel();
        const NX = nX.element.animate([{
          opacity: 0,
          scale: .82,
          easing: "cubic-bezier(0.2, 0.8, 0.3, 1)"
        }, {
          opacity: nX.level,
          scale: 1,
          offset: .12,
          easing: "linear"
        }, {
          opacity: .8 * nX.level,
          offset: .38,
          easing: "cubic-bezier(0.4, 0, 0.7, 1)"
        }, {
          opacity: 0,
          scale: .92
        }], {
          duration: 520 + 180 * nX.level
        });
        nX.animation = NX;
        const eX = nX;
        NX.onfinish = () => {
          eX.animation === NX && (eX.element.remove(), cX(this.flashes, eX))
        }
      }
      clearHits() {
        for (const fX of this.arcs) {
          var XX, RX;
          null === (XX = fX.fade) || void 0 === XX || XX.cancel(), fX.fade = null, null === (RX = fX.pop) || void 0 === RX || RX.cancel(), fX.element.remove()
        }
        this.arcs.length = 0;
        for (const fX of this.flashes) {
          var CX;
          null === (CX = fX.animation) || void 0 === CX || CX.cancel(), fX.element.remove()
        }
        this.flashes.length = 0
      }
    }

    function iX(XX, RX) {
      return Math.abs(Math.atan2(Math.sin(XX - RX), Math.cos(XX - RX)))
    }

    function LX(XX) {
      return Math.max(0, Math.min(1, XX))
    }

    function cX(XX, RX) {
      const CX = XX.indexOf(RX); - 1 !== CX && XX.splice(CX, 1)
    }
  }
};
Object.freeze(modules);
for (const XX in modules) Object.freeze(modules[XX]);