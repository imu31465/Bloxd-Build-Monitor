export const id = 282;
export const ids = [282];
export const modules = {
  41104: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      e: () => sJ
    });
    const eJ = 1e3;

    function sJ(JJ, ZJ) {
      const cJ = performance.now() + JJ;
      return 0 !== ZJ && Math.abs(cJ - ZJ) < eJ ? ZJ : cJ
    }
  },
  41256: (JJ, ZJ, cJ) => {
    cJ.r(ZJ), cJ.d(ZJ, {
      default: () => Pc
    });
    var eJ = cJ(45);
    const sJ = "shootingLobby",
      nJ = {
        Red: "#fc6464",
        Blue: "#4f94f1"
      };

    function WJ(JJ, ZJ) {
      const cJ = JJ.reduce(((JJ, ZJ) => JJ + ZJ[5]), 0);
      return 0 === cJ ? 0 === JJ.length ? 0 : Math.round(100 / JJ.length) : Math.round(JJ[ZJ][5] / cJ * 100)
    }
    var PJ = cJ(18),
      xJ = cJ(3511),
      FJ = cJ(41101),
      iJ = cJ(41096),
      hJ = cJ(1116),
      SJ = cJ.n(hJ),
      RJ = cJ(2132),
      CJ = cJ(1409),
      tJ = cJ(1536),
      gJ = cJ(5337),
      pJ = cJ(5791),
      qJ = cJ(38197),
      jJ = cJ(1201),
      IJ = cJ(378),
      wJ = cJ(3380),
      LJ = cJ(1294),
      AJ = cJ(1317);
    const bJ = "shootingOverlays:";

    function EJ(JJ, ZJ) {
      var cJ;
      return "tdm" === ZJ && zJ(JJ) ? nJ[JJ] : null !== (cJ = (0, IJ.xb)(JJ)) && void 0 !== cJ ? cJ : "#ffffff"
    }

    function HJ(JJ, ZJ) {
      return {
        "--team": EJ(JJ, ZJ)
      }
    }
    const aJ = {
        Red: `${bJ}teamRed`,
        Blue: `${bJ}teamBlue`
      },
      vJ = {
        diamonds: `${bJ}mutation_diamonds`,
        explosives: `${bJ}mutation_explosives`,
        gungame: `${bJ}mutation_gungame`
      };

    function zJ(JJ) {
      return Object.hasOwn(nJ, JJ)
    }
    const QJ = {
      normal: "streak",
      explosives: "streak",
      diamonds: "diamonds",
      gungame: "kills"
    };

    function VJ(JJ) {
      return QJ[JJ]
    }

    function GJ() {
      const JJ = (0, RJ.g)("hiddenPlayerNames");
      return (0, eJ.useCallback)((ZJ => "" === ZJ ? "" : (0, LJ.f)(ZJ, JJ)), [JJ])
    }

    function kJ(JJ) {
      var ZJ;
      let {
        playerId: cJ
      } = JJ;
      const eJ = null === (ZJ = (0, RJ.g)("players").byId[cJ]) || void 0 === ZJ ? void 0 : ZJ.cosmetics;
      return (0, AJ.jsx)(wJ.b, {
        cosmetics: null !== eJ && void 0 !== eJ ? eJ : {}
      })
    }

    function dJ(JJ) {
      let {
        icon: ZJ,
        value: cJ,
        label: eJ,
        gold: sJ = !1
      } = JJ;
      return (0, AJ.jsxs)("div", {
        className: "ShootingStat",
        children: [(0, AJ.jsxs)("b", {
          className: SJ()("FullyFancyText", {
            Gold: sJ
          }),
          children: [ZJ && (0, AJ.jsx)(CJ.e, {
            name: ZJ
          }), cJ]
        }), (0, AJ.jsx)("span", {
          className: "SmallTextBold",
          children: eJ
        })]
      })
    }
    var MJ = cJ(1475),
      YJ = cJ(41104);

    function uJ(JJ) {
      return `shooting:${JJ}`
    }
    class OJ {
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
      get(JJ) {
        return this.slices[JJ]
      }
      yh(JJ, ZJ) {
        switch (JJ) {
          case "shootingHud":
            return this.receiveHud(ZJ), !0;
          case sJ: {
            const JJ = ZJ;
            return this.set("lobby", {
              wire: JJ,
              startsAt: "lobby" === JJ[0] ? (0, YJ.e)(JJ[2], this.slices.lobby.startsAt) : 0
            }), !0
          }
          case "shootingRoundEnd": {
            const JJ = ZJ;
            return this.set("roundEnd", {
              wire: JJ,
              lobbyAt: "roundEnd" === JJ[0] ? performance.now() + JJ[17] : 0
            }), !0
          }
          case "shootingLeaderboard":
            return this.set("leaderboard", ZJ), !0;
          case "shootingKillfeed": {
            const JJ = {
              seq: ++this.seq,
              at: performance.now(),
              wire: ZJ
            };
            return this.set("killfeed", [...this.slices.killfeed.slice(-11), JJ]), !0
          }
          case "shootingEvent":
            return this.receiveEvent(ZJ), !0;
          default:
            return !1
        }
      }
      receiveHud(JJ) {
        var ZJ;
        const cJ = this.slices.hud,
          eJ = (null === (ZJ = cJ.wire) || void 0 === ZJ ? void 0 : ZJ[1]) === JJ[1];
        cJ.wire && !eJ && (this.set("kill", null), this.set("tier", null), this.set("death", null)), this.set("hud", {
          wire: JJ,
          endsAt: (0, YJ.e)(JJ[4], eJ ? cJ.endsAt : 0),
          spawnProtectionEndsAt: 0 === JJ[13] ? 0 : (0, YJ.e)(JJ[13], cJ.spawnProtectionEndsAt)
        })
      }
      receiveEvent(JJ) {
        const ZJ = {
          seq: ++this.seq,
          at: performance.now()
        };
        switch (JJ[0]) {
          case "kill":
            this.set("kill", {
              ...ZJ,
              wire: JJ
            });
            break;
          case "tier":
            this.set("tier", {
              ...ZJ,
              wire: JJ
            });
            break;
          case "death":
            this.set("death", {
              ...ZJ,
              wire: JJ
            })
        }
      }
      set(JJ, ZJ) {
        this.slices[JJ] = ZJ, PJ.j.ph(uJ(JJ), ZJ, !0)
      }
    }

    function KJ(JJ, ZJ) {
      return (0, MJ.e)(uJ(ZJ), (() => JJ.get(ZJ)))
    }
    const lJ = ["Red", "Blue"],
      NJ = {
        streak: `${bJ}scoreIs_streak`,
        diamonds: `${bJ}scoreIs_diamonds`,
        kills: `${bJ}scoreIs_kills`
      };

    function yJ(JJ) {
      var ZJ;
      let {
        store: cJ,
        variation: eJ
      } = JJ;
      const {
        t: sJ
      } = (0, jJ.y)(), nJ = KJ(cJ, "leaderboard"), WJ = KJ(cJ, "hud"), [, PJ = "lobby", , FJ = "normal", , , iJ = "", , , hJ = null] = null !== (ZJ = WJ.wire) && void 0 !== ZJ ? ZJ : [], pJ = (0, qJ.h)("match" === PJ ? WJ.endsAt : 0), IJ = (0, RJ.g)("players").localId, wJ = "tdm" === eJ, LJ = "normal" === FJ ? null : vJ[FJ], EJ = "Blue" === iJ ? [...lJ].reverse() : lJ, HJ = JJ => "tdm" !== (null === hJ || void 0 === hJ ? void 0 : hJ[0]) ? 0 : "Red" === JJ ? hJ[1] : hJ[2];
      return (0, AJ.jsx)(gJ.e, {
        close: xJ.r,
        togglePointerLock: !1,
        className: "ShootingBoardOverlay",
        children: (0, AJ.jsxs)("section", {
          className: SJ()("ShootingBoard", {
            ShootingBoardFfa: !wJ
          }),
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "shootingBoardTitle",
          children: [(0, AJ.jsxs)("header", {
            className: "ShootingBoardHeader",
            children: [(0, AJ.jsxs)("h2", {
              id: "shootingBoardTitle",
              className: "SmallTextBold",
              children: [(0, AJ.jsx)(CJ.e, {
                name: "list"
              }), sJ(wJ ? `${bJ}teamDeathmatch` : `${bJ}freeForAll`)]
            }), (0, AJ.jsxs)("div", {
              className: "ShootingBoardMeta SmallTextBold",
              children: [LJ && (0, AJ.jsx)("span", {
                children: sJ(LJ)
              }), "match" === PJ && (0, AJ.jsxs)("span", {
                children: [(0, AJ.jsx)(CJ.e, {
                  name: "stopwatch"
                }), " ", (0, qJ.c)(pJ)]
              })]
            }), (0, AJ.jsx)(tJ.m, {
              className: "ShootingBoardClose",
              onClick: xJ.r
            })]
          }), (0, AJ.jsxs)("div", {
            className: "ShootingBoardColumns",
            children: [wJ && EJ.map((JJ => (0, AJ.jsx)(DJ, {
              title: sJ(aJ[JJ]),
              team: {
                id: JJ,
                score: HJ(JJ),
                mine: JJ === iJ
              },
              rows: nJ.filter((ZJ => ZJ[2] === JJ)),
              localId: IJ
            }, JJ))), !wJ && (0, AJ.jsx)(DJ, {
              title: sJ(`${bJ}players`),
              team: null,
              rows: nJ,
              localId: IJ
            })]
          }), (0, AJ.jsxs)("footer", {
            className: "ShootingBoardFooter SmallTextBold",
            children: [(0, AJ.jsx)("span", {
              children: sJ(NJ[VJ(FJ)])
            }), (0, AJ.jsx)("span", {
              children: sJ(`${bJ}kdLegend`)
            })]
          })]
        })
      })
    }

    function DJ(JJ) {
      let {
        title: ZJ,
        team: cJ,
        rows: eJ,
        localId: sJ
      } = JJ;
      const {
        t: nJ
      } = (0, jJ.y)(), WJ = GJ(), PJ = [{
        key: "name",
        header: (0, AJ.jsxs)("span", {
          className: "ShootingBoardTeam",
          children: [(0, AJ.jsxs)("span", {
            children: [ZJ, (null === cJ || void 0 === cJ ? void 0 : cJ.mine) && (0, AJ.jsxs)("span", {
              className: "ShootingBoardYou",
              children: [" \xb7 ", nJ(`${bJ}you`)]
            })]
          }), cJ && (0, AJ.jsx)("b", {
            children: cJ.score
          })]
        })
      }, {
        key: "kills",
        header: (0, AJ.jsx)("abbr", {
          title: nJ(`${bJ}kills`),
          children: nJ(`${bJ}killsShort`)
        })
      }, {
        key: "deaths",
        header: (0, AJ.jsx)("abbr", {
          title: nJ(`${bJ}deaths`),
          children: nJ(`${bJ}deathsShort`)
        })
      }, {
        key: "score",
        header: nJ(`${bJ}score`)
      }];
      return (0, AJ.jsx)("div", {
        className: "ShootingBoardColumn",
        style: cJ ? HJ(cJ.id, "tdm") : void 0,
        children: (0, AJ.jsx)(pJ.c, {
          className: SJ()("ShootingBoardTable", {
            Team: cJ
          }),
          columns: PJ,
          rows: eJ,
          getRowKey: JJ => JJ[0],
          renderRow: (JJ, ZJ) => {
            const [eJ, nJ, PJ, xJ, FJ, iJ, hJ] = JJ, RJ = ZJ + 1;
            return (0, AJ.jsxs)("tr", {
              className: SJ()({
                Mine: eJ === sJ,
                Dead: !hJ
              }),
              style: cJ ? void 0 : HJ(PJ, "ffa"),
              children: [(0, AJ.jsx)("td", {
                children: (0, AJ.jsxs)("span", {
                  className: "ShootingBoardName",
                  children: [!cJ && (0, AJ.jsx)("span", {
                    className: SJ()("ShootingBoardPlace", `Place${RJ}`),
                    children: RJ
                  }), (0, AJ.jsx)(kJ, {
                    playerId: eJ
                  }), (0, AJ.jsx)("span", {
                    className: "ShootingBoardNameText",
                    children: WJ(nJ)
                  })]
                })
              }), (0, AJ.jsx)("td", {
                children: xJ
              }), (0, AJ.jsx)("td", {
                children: FJ
              }), (0, AJ.jsx)("td", {
                className: "ShootingBoardScore",
                children: iJ
              })]
            })
          }
        })
      })
    }
    var BJ = cJ(38177),
      rJ = cJ(38239),
      mJ = cJ(16),
      fJ = cJ(5787),
      XJ = cJ(2143),
      UJ = cJ(5353),
      TJ = cJ(3742),
      oJ = cJ(1532),
      JZ = cJ(1564),
      ZZ = cJ(40090);
    const cZ = "shooting:vote";
    class eZ {
      constructor(JJ, ZJ) {
        let cJ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new ZZ.b;
        this.ph = JJ, this.sendCommand = ZJ, this.pacer = cJ, this.view = {
          hidden: !1,
          pending: null
        }, this.unsent = !1, this.cardsKey = "", this.pendingTimer = null, this.unsubscribePacer = void 0, this.vote = JJ => {
          this.unsent = !0, this.set({
            ...this.view,
            pending: JJ
          }), this.flush()
        }, this.setHidden = JJ => {
          this.set({
            ...this.view,
            hidden: JJ
          })
        }, this.flush = () => {
          const JJ = this.view.pending;
          this.unsent && null !== JJ && this.pacer.tryStart() && (this.unsent = !1, this.sendCommand(`mapvote ${JJ}`), this.clearPendingTimer(), this.pendingTimer = setTimeout((() => {
            this.pendingTimer = null, this.unsent || this.view.pending !== JJ || this.set({
              ...this.view,
              pending: null
            })
          }), 5e3))
        }, this.unsubscribePacer = cJ.subscribe(this.flush)
      }
      getView() {
        return this.view
      }
      onLobby(JJ) {
        const ZJ = "lobby" === JJ[0] ? JJ[9] : [],
          cJ = ZJ.map((JJ => JJ[0])).join("\n");
        if (cJ !== this.cardsKey) return this.cardsKey = cJ, this.unsent = !1, void this.set({
          hidden: !1,
          pending: null
        });
        const eJ = this.view.pending;
        if (null === eJ) return;
        const sJ = ZJ.find((JJ => JJ[0] === eJ));
        (!sJ || sJ[6] && !this.unsent) && (this.unsent = !1, this.set({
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
      set(JJ) {
        this.view = JJ, this.ph(JJ)
      }
    }
    const sZ = "ShootingVoteStripOpen";

    function nZ(JJ) {
      var ZJ, cJ, sJ, nJ, PJ;
      let {
        maps: xJ,
        votes: FJ
      } = JJ;
      const {
        t: iJ
      } = (0, jJ.y)(), hJ = (0, oJ.h)(cZ, FJ.getView()), {
        isTouchScreen: RJ,
        openInGameMenuName: tJ,
        openEverythingMenuName: gJ
      } = (0, mJ.n)(["isTouchScreen", "openInGameMenuName", "openEverythingMenuName"]), pJ = null !== tJ || null !== gJ, qJ = (0, TJ.e)();
      (0, UJ.c)(!0, !RJ && !hJ.hidden && !pJ && !qJ, "shootingVoteStrip", !0), (0, eJ.useEffect)((() => {
        if (!hJ.hidden && !RJ) return document.body.classList.add(sZ), () => {
          document.body.classList.remove(sZ)
        }
      }), [hJ.hidden, RJ]);
      const IJ = null !== (ZJ = null !== (cJ = hJ.pending) && void 0 !== cJ ? cJ : null === (sJ = xJ.find((JJ => JJ[6]))) || void 0 === sJ ? void 0 : sJ[0]) && void 0 !== ZJ ? ZJ : null,
        wJ = null !== (nJ = null === (PJ = xJ.find((JJ => JJ[0] === IJ))) || void 0 === PJ ? void 0 : PJ[1]) && void 0 !== nJ ? nJ : null;
      return hJ.hidden ? (0, AJ.jsxs)("button", {
        type: "button",
        className: "ShootingVoteChip",
        "data-over-keys": "",
        ...(0, JZ.g)((() => {
          FJ.setHidden(!1)
        }), "pointerup"),
        children: [(0, AJ.jsx)("span", {
          className: "ShootingVoteChipLabel",
          children: iJ("shootingLobby:mapVote")
        }), (0, AJ.jsx)("span", {
          className: "ShootingVoteChipVote",
          children: null !== wJ && void 0 !== wJ ? wJ : iJ("shootingLobby:notVoted")
        }), !RJ && (0, AJ.jsxs)("span", {
          className: "ShootingVoteChipShop",
          children: [iJ("shootingLobby:voteInShop"), (0, AJ.jsx)(XJ.b, {
            noaAction: "OpenShop",
            padHidesKey: !0
          })]
        }), (0, AJ.jsx)(CJ.e, {
          name: "angle-up"
        })]
      }) : (0, AJ.jsxs)("div", {
        className: SJ()("ShootingVoteStrip", {
          Touch: RJ
        }),
        "data-over-keys": "",
        children: [(0, AJ.jsxs)("div", {
          className: "ShootingVoteHeader",
          children: [(0, AJ.jsx)("span", {
            className: "ShootingVoteTitle",
            children: iJ("shootingLobby:voteTitle")
          }), (0, AJ.jsx)("span", {
            className: "ShootingVoteHint",
            children: iJ("shootingLobby:voteHint")
          }), (0, AJ.jsxs)("button", {
            type: "button",
            className: "ShootingVoteHide",
            ...(0, JZ.g)((() => {
              FJ.setHidden(!0)
            }), "pointerup"),
            children: [iJ("shootingLobby:hide"), (0, AJ.jsx)(CJ.e, {
              name: "angle-down"
            })]
          })]
        }), (0, AJ.jsx)("div", {
          className: "ShootingVoteCards",
          children: xJ.map(((JJ, ZJ) => (0, AJ.jsx)(WZ, {
            map: JJ,
            chance: WJ(xJ, ZJ),
            mine: IJ === JJ[0],
            onVote: FJ.vote,
            showHeads: !RJ
          }, JJ[0])))
        })]
      })
    }

    function WZ(JJ) {
      let {
        map: ZJ,
        chance: cJ,
        mine: sJ,
        onVote: nJ,
        showHeads: WJ
      } = JJ;
      const {
        t: PJ
      } = (0, jJ.y)(), [xJ, FJ, iJ, hJ, RJ, tJ, , gJ, pJ] = ZJ, [qJ, IJ] = (0, eJ.useState)(!1);
      return (0, AJ.jsxs)("button", {
        type: "button",
        className: SJ()("ShootingMapCard", {
          Mine: sJ
        }),
        "aria-pressed": sJ,
        ...(0, JZ.g)((() => {
          sJ || nJ(xJ)
        }), "pointerup"),
        children: [(0, AJ.jsxs)("div", {
          className: "ShootingMapCardImage",
          children: [null !== pJ && (0, AJ.jsx)(fJ.d, {
            game: {
              schematicId: pJ
            }
          }), null === pJ && !qJ && (0, AJ.jsx)("img", {
            alt: "",
            src: `/textures/games/shooting/${iJ}`,
            onError: () => {
              IJ(!0)
            }
          }), RJ && (0, AJ.jsx)("span", {
            className: "ShootingMapCardNew",
            children: PJ("shootingLobby:new")
          }), "normal" !== hJ && (0, AJ.jsx)("span", {
            className: "ShootingMapCardMutation",
            children: PJ(vJ[hJ])
          }), sJ && (0, AJ.jsx)("span", {
            className: "ShootingMapCardCheck",
            children: (0, AJ.jsx)(CJ.e, {
              name: "check"
            })
          })]
        }), (0, AJ.jsxs)("div", {
          className: "ShootingMapCardInfo",
          children: [(0, AJ.jsx)("span", {
            className: "ShootingMapCardName",
            children: FJ
          }), (0, AJ.jsxs)("span", {
            className: "ShootingMapCardVotes",
            children: [tJ, (0, AJ.jsx)(CJ.e, {
              name: "user"
            })]
          })]
        }), (0, AJ.jsx)("div", {
          className: "ShootingMapCardBar",
          children: (0, AJ.jsx)("i", {
            style: {
              width: `${cJ}%`
            }
          })
        }), (0, AJ.jsxs)("div", {
          className: "ShootingMapCardFooter",
          children: [WJ && (0, AJ.jsx)(PZ, {
            voters: gJ
          }), (0, AJ.jsx)("span", {
            className: "ShootingMapCardChance",
            children: PJ("shootingLobby:chance", {
              percent: cJ
            })
          })]
        })]
      })
    }

    function PZ(JJ) {
      let {
        voters: ZJ
      } = JJ;
      const cJ = (0, RJ.g)("players");
      return (0, AJ.jsx)("span", {
        className: "ShootingMapCardHeads",
        children: ZJ.slice(0, 8).map((JJ => {
          var ZJ;
          return (null === (ZJ = cJ.byId[JJ]) || void 0 === ZJ ? void 0 : ZJ.cosmetics) && (0, AJ.jsx)(kJ, {
            playerId: JJ
          }, JJ)
        }))
      })
    }

    function xZ(JJ) {
      let {
        store: ZJ,
        votes: cJ,
        variation: eJ
      } = JJ;
      const sJ = KJ(ZJ, "lobby"),
        nJ = (0, RJ.g)("localPlayerAlive"),
        WJ = (0, RJ.d)("connectedGame", (JJ => JJ.replay));
      if ("lobby" !== sJ.wire[0] || WJ) return null;
      const PJ = sJ.wire;
      return (0, AJ.jsxs)(AJ.Fragment, {
        children: [(0, AJ.jsx)(FZ, {
          wire: PJ,
          startsAt: sJ.startsAt,
          variation: eJ
        }), nJ && PJ[9].length > 0 && (0, AJ.jsx)(BJ.g, {
          children: (0, AJ.jsx)(nZ, {
            maps: PJ[9],
            votes: cJ
          })
        })]
      })
    }
    const FZ = (0, eJ.memo)((function(JJ) {
      let {
        wire: ZJ,
        startsAt: cJ,
        variation: sJ
      } = JJ;
      const {
        t: nJ
      } = (0, jJ.y)(), [WJ, PJ] = (0, eJ.useState)(null), [xJ, FJ] = (0, eJ.useState)(null), iJ = (0, rJ.o)(WJ, xJ), [, hJ, , SJ, RJ, tJ, gJ, pJ, qJ] = ZJ, {
        isTouchScreen: IJ
      } = (0, mJ.n)(["isTouchScreen"]);
      return (0, AJ.jsx)("div", {
        ref: FJ,
        className: "ShootingLobbyStatusContainer",
        style: null === iJ ? void 0 : {
          top: iJ
        },
        children: (0, AJ.jsxs)("div", {
          ref: PJ,
          className: "ShootingLobbyStatus",
          children: [(0, AJ.jsx)(iZ, {
            waiting: "waiting" === hJ,
            startsAt: cJ
          }), "tdm" === sJ && (0, AJ.jsxs)("div", {
            className: "ShootingLobbyTeams",
            children: [(0, AJ.jsx)(hZ, {
              team: "Blue",
              count: gJ,
              cap: pJ,
              mine: "Blue" === qJ
            }), (0, AJ.jsx)("span", {
              className: "ShootingLobbyTeamHint",
              children: nJ(IJ ? "shootingLobby:teamHintTouch" : "" === qJ ? "shootingLobby:teamHintPick" : "shootingLobby:teamHintSwitch")
            }), (0, AJ.jsx)(hZ, {
              team: "Red",
              count: tJ,
              cap: pJ,
              mine: "Red" === qJ
            })]
          }), "ffa" === sJ && (0, AJ.jsx)("div", {
            className: "ShootingLobbyTeams",
            children: (0, AJ.jsxs)("span", {
              className: "ShootingLobbyPlayers",
              children: [(0, AJ.jsx)(CJ.e, {
                name: "user-group"
              }), nJ("shootingLobby:players", {
                count: SJ,
                max: RJ
              })]
            })
          })]
        })
      })
    }));

    function iZ(JJ) {
      let {
        waiting: ZJ,
        startsAt: cJ
      } = JJ;
      const {
        t: eJ
      } = (0, jJ.y)(), sJ = (0, qJ.h)(ZJ ? 0 : cJ);
      return (0, AJ.jsxs)("div", {
        className: "ShootingLobbyCountdown",
        children: [ZJ && (0, AJ.jsx)("span", {
          className: "ShootingLobbyCountdownLabel",
          children: eJ("shootingLobby:waiting")
        }), !ZJ && (0, AJ.jsxs)(AJ.Fragment, {
          children: [(0, AJ.jsx)("span", {
            className: "ShootingLobbyCountdownLabel",
            children: eJ("shootingLobby:startingIn")
          }), (0, AJ.jsx)("span", {
            className: SJ()("ShootingLobbyCountdownTime", {
              Soon: sJ < 10
            }),
            children: (0, qJ.c)(sJ)
          })]
        })]
      })
    }

    function hZ(JJ) {
      let {
        team: ZJ,
        count: cJ,
        cap: eJ,
        mine: sJ
      } = JJ;
      const {
        t: nJ
      } = (0, jJ.y)();
      return (0, AJ.jsxs)("span", {
        className: SJ()("ShootingLobbyTeam", {
          Mine: sJ,
          Full: cJ >= eJ
        }),
        style: HJ(ZJ, "tdm"),
        children: [nJ(aJ[ZJ]), (0, AJ.jsx)("span", {
          className: "ShootingLobbyTeamCount",
          children: nJ("shootingLobby:teamCount", {
            count: cJ,
            cap: eJ
          })
        })]
      })
    }
    var SZ = cJ(38109),
      RZ = cJ(1880),
      CZ = cJ(2072);
    const tZ = "--cubeWarfareKillfeedOffset",
      gZ = (0, eJ.memo)((function(JJ) {
        let {
          wire: ZJ,
          endsAt: cJ,
          leaderboard: sJ
        } = JJ;
        const {
          t: nJ
        } = (0, jJ.y)(), {
          isTouchScreen: WJ
        } = (0, mJ.n)(["isTouchScreen"]), [PJ, xJ] = (0, eJ.useState)(null), [FJ, iJ] = (0, eJ.useState)(null), hJ = (0, rJ.o)(FJ, PJ, WJ);
        ! function(JJ, ZJ) {
          (0, eJ.useLayoutEffect)((() => {
            if (!JJ || null === ZJ) return;
            let cJ = null;
            const eJ = JJ => {
                cJ = JJ, null === JJ ? document.body.style.removeProperty(tZ) : document.body.style.setProperty(tZ, `${JJ}px`)
              },
              sJ = () => {
                var ZJ;
                const sJ = document.querySelector(".InGameUi .Killfeed");
                if (!sJ) return void eJ(null);
                const nJ = .3 * (0, RZ.getRemInPx)(),
                  WJ = sJ.getBoundingClientRect().top - (null !== (ZJ = cJ) && void 0 !== ZJ ? ZJ : nJ);
                eJ(Math.max(Math.ceil(nJ), Math.ceil(JJ.getBoundingClientRect().bottom + rJ.e - WJ)))
              },
              nJ = new ResizeObserver(sJ);
            nJ.observe(JJ);
            const WJ = document.querySelector(`.InGameUi .${rJ.i}`);
            return WJ && nJ.observe(WJ), sJ(), window.addEventListener("resize", sJ), () => {
              nJ.disconnect(), window.removeEventListener("resize", sJ), eJ(null)
            }
          }), [JJ, ZJ])
        }(PJ, hJ);
        const [, , SJ, RJ, , CJ, tJ, gJ, pJ, qJ, IJ] = ZJ, wJ = CJ > 0 ? nJ("cubeWarfareHud:firstTo", {
          target: CJ
        }) : nJ("cubeWarfareHud:timeLeft");
        return (0, AJ.jsxs)("div", {
          ref: xJ,
          className: "CubeWarfareScoreBarContainer",
          style: null === hJ ? void 0 : {
            top: hJ
          },
          children: [(0, AJ.jsxs)("div", {
            ref: iJ,
            className: "CubeWarfareScoreBar",
            children: ["tdm" === qJ[0] && (0, AJ.jsx)(qZ, {
              myTeam: tJ,
              redScore: qJ[1],
              blueScore: qJ[2],
              leaderboard: sJ,
              target: "diamonds" === RJ ? CJ : 0,
              clock: (0, AJ.jsx)(pZ, {
                endsAt: cJ,
                label: wJ
              })
            }), "ffa" === qJ[0] && (0, AJ.jsx)(jZ, {
              myTeam: tJ,
              myScore: pJ,
              myRank: qJ[1],
              playerCount: qJ[2],
              leader: qJ[3],
              second: qJ[4],
              spectating: gJ,
              target: CJ,
              clock: (0, AJ.jsx)(pZ, {
                endsAt: cJ,
                label: wJ
              })
            })]
          }), null !== IJ && (0, AJ.jsxs)("div", {
            className: "CubeWarfareScoreLine SmallTextBold",
            children: [(0, AJ.jsx)("span", {
              children: nJ("cubeWarfareHud:gungameKills", {
                kills: IJ[0],
                target: CJ
              })
            }), "" !== IJ[2] && (0, AJ.jsxs)(AJ.Fragment, {
              children: [(0, AJ.jsx)("span", {
                "aria-hidden": !0,
                children: "\xb7"
              }), (0, AJ.jsx)("span", {
                children: nJ("cubeWarfareHud:nextWeapon")
              }), (0, AJ.jsx)("span", {
                className: "CubeWarfareScoreLineItem",
                children: (0, AJ.jsx)(CZ.b, {
                  itemName: IJ[2],
                  amount: 0,
                  gunTransform: "none"
                })
              })]
            })]
          }), null === IJ && "diamonds" === RJ && (0, AJ.jsxs)("div", {
            className: "CubeWarfareScoreLine SmallTextBold",
            children: [(0, AJ.jsx)("span", {
              className: "CubeWarfareScoreLineItem",
              children: (0, AJ.jsx)(CZ.b, {
                itemName: "Diamond",
                amount: 0
              })
            }), (0, AJ.jsx)("span", {
              children: nJ("cubeWarfareHud:collectDiamonds")
            })]
          }), null === IJ && "diamonds" !== RJ && "tdm" === SJ && !gJ && (0, AJ.jsxs)("div", {
            className: "CubeWarfareScoreLine SmallTextBold",
            children: [(0, AJ.jsx)("span", {
              children: nJ("cubeWarfareHud:yourScore")
            }), (0, AJ.jsx)("b", {
              children: pJ
            })]
          })]
        })
      }));

    function pZ(JJ) {
      let {
        endsAt: ZJ,
        label: cJ
      } = JJ;
      const eJ = (0, qJ.h)(ZJ);
      return (0, AJ.jsxs)("div", {
        className: "CubeWarfareClock",
        children: [(0, AJ.jsx)("div", {
          className: SJ()("CubeWarfareClockTime", {
            Urgent: eJ < 60
          }),
          children: (0, qJ.c)(eJ)
        }), (0, AJ.jsx)("div", {
          className: "CubeWarfareClockLabel",
          children: cJ
        })]
      })
    }

    function qZ(JJ) {
      const {
        t: ZJ
      } = (0, jJ.y)(), cJ = ZJ => JJ.leaderboard.filter((JJ => JJ[2] === ZJ)), eJ = {
        team: "Red",
        name: ZJ(aJ.Red),
        score: JJ.redScore,
        members: cJ("Red")
      }, sJ = {
        team: "Blue",
        name: ZJ(aJ.Blue),
        score: JJ.blueScore,
        members: cJ("Blue")
      }, [nJ, WJ] = "Blue" === JJ.myTeam ? [sJ, eJ] : [eJ, sJ], PJ = (cJ, eJ) => (0, AJ.jsxs)("div", {
        className: SJ()("CubeWarfareSide", eJ, `Team-${cJ.team}`, {
          Mine: cJ.team === JJ.myTeam
        }),
        style: HJ(cJ.team, "tdm"),
        children: [cJ.team === JJ.myTeam && (0, AJ.jsx)("span", {
          className: "CubeWarfareYouTag",
          children: ZJ("shootingOverlays:you")
        }), (0, AJ.jsx)("div", {
          className: "CubeWarfareHeads",
          children: cJ.members.map((JJ => {
            let [ZJ, , , , , , cJ] = JJ;
            return (0, AJ.jsx)("span", {
              className: SJ()("CubeWarfareHead", {
                Dead: !cJ
              }),
              children: (0, AJ.jsx)(kJ, {
                playerId: ZJ
              })
            }, ZJ)
          }))
        }), (0, AJ.jsxs)("div", {
          className: "CubeWarfareSideText",
          children: [(0, AJ.jsx)("div", {
            className: "CubeWarfareSideName",
            children: (0, AJ.jsx)("span", {
              className: "CubeWarfareSideLabel",
              children: cJ.name
            })
          }), (0, AJ.jsx)("div", {
            className: "CubeWarfareSideScore SmallTextBold",
            children: cJ.score
          })]
        }), (0, AJ.jsx)(IZ, {
          score: cJ.score,
          target: JJ.target
        })]
      });
      return (0, AJ.jsxs)(AJ.Fragment, {
        children: [PJ(nJ, "Left"), JJ.clock, PJ(WJ, "Right")]
      })
    }

    function jZ(JJ) {
      var ZJ;
      const {
        t: cJ
      } = (0, jJ.y)(), eJ = GJ(), sJ = null !== (ZJ = JJ.second) && void 0 !== ZJ ? ZJ : JJ.spectating || JJ.playerCount > 1 ? JJ.leader : null;
      return (0, AJ.jsxs)(AJ.Fragment, {
        children: [!JJ.spectating && (0, AJ.jsxs)("div", {
          className: SJ()("CubeWarfareSide", "Left", "Mine", "Ffa"),
          style: {
            "--team": (0, IJ.xb)(JJ.myTeam)
          },
          children: [(0, AJ.jsx)("span", {
            className: "CubeWarfareYouTag",
            children: cJ("shootingOverlays:you")
          }), (0, AJ.jsxs)("div", {
            className: "CubeWarfareSideText",
            children: [(0, AJ.jsx)("div", {
              className: "CubeWarfareSideName",
              children: (0, AJ.jsx)("span", {
                className: "CubeWarfareSideLabel",
                children: cJ("cubeWarfareHud:rank", {
                  rank: JJ.myRank
                })
              })
            }), (0, AJ.jsx)("div", {
              className: "CubeWarfareSideScore SmallTextBold",
              children: JJ.myScore
            })]
          }), (0, AJ.jsx)(IZ, {
            score: JJ.myScore,
            target: JJ.target
          })]
        }), JJ.clock, null !== sJ && (0, AJ.jsxs)("div", {
          className: SJ()("CubeWarfareSide", "Right", "Ffa"),
          children: [(0, AJ.jsxs)("div", {
            className: "CubeWarfareSideText",
            children: [(0, AJ.jsxs)("div", {
              className: "CubeWarfareSideName",
              children: [(0, AJ.jsx)("span", {
                className: "CubeWarfareSideLabel",
                children: null !== JJ.second ? cJ("cubeWarfareHud:second") : cJ("cubeWarfareHud:leader")
              }), (0, AJ.jsx)("span", {
                className: "CubeWarfareSideWho",
                children: eJ(sJ[1])
              })]
            }), (0, AJ.jsx)("div", {
              className: "CubeWarfareSideScore SmallTextBold",
              children: sJ[2]
            })]
          }), (0, AJ.jsx)(IZ, {
            score: sJ[2],
            target: JJ.target
          })]
        })]
      })
    }

    function IZ(JJ) {
      let {
        score: ZJ,
        target: cJ
      } = JJ;
      return (0, AJ.jsx)("div", {
        className: SJ()("CubeWarfareStrip", {
          Progress: cJ > 0
        }),
        children: cJ > 0 && (0, AJ.jsx)("i", {
          style: {
            transform: `scaleX(${Math.min(1,ZJ/cJ)})`
          }
        })
      })
    }
    const wZ = (0, eJ.memo)((function(JJ) {
      let {
        wire: ZJ
      } = JJ;
      const {
        isTouchScreen: cJ
      } = (0, mJ.n)(["isTouchScreen"]);
      return cJ ? (0, AJ.jsx)("div", {
        className: "CubeWarfarePerkColumnTouch",
        children: (0, AJ.jsx)(LZ, {
          wire: ZJ,
          touch: !0
        })
      }) : (0, AJ.jsx)(BJ.g, {
        placement: "bottomLeft",
        children: (0, AJ.jsx)(LZ, {
          wire: ZJ
        })
      })
    }));

    function LZ(JJ) {
      let {
        wire: ZJ,
        touch: cJ = !1
      } = JJ;
      const {
        t: eJ
      } = (0, jJ.y)(), sJ = ZJ[11], nJ = ZJ[12], WJ = nJ.findIndex((JJ => {
        let [, ZJ] = JJ;
        return sJ < ZJ
      }));
      return (0, AJ.jsxs)("div", {
        className: "CubeWarfarePerkColumn",
        children: [(0, AJ.jsxs)("div", {
          className: "CubeWarfarePerkPoints SmallTextBold",
          children: [(0, AJ.jsx)(CJ.e, {
            name: "crosshairs"
          }), sJ]
        }), nJ.map(((JJ, ZJ) => {
          let [PJ, xJ, FJ, iJ, hJ] = JJ;
          const RJ = sJ >= xJ,
            tJ = 0 === ZJ ? 0 : nJ[ZJ - 1][1],
            gJ = RJ ? 1 : ZJ === WJ ? Math.max(0, (sJ - tJ) / (xJ - tJ)) : 0;
          return (0, AJ.jsxs)("div", {
            className: SJ()("CubeWarfarePerk", {
              Active: hJ,
              Reached: RJ,
              Next: ZJ === WJ
            }),
            children: [(0, AJ.jsxs)("div", {
              className: "CubeWarfarePerkTile",
              children: [!RJ && (0, AJ.jsx)("div", {
                className: "CubeWarfarePerkFill",
                style: {
                  transform: `scaleY(${gJ})`
                }
              }), (0, AJ.jsx)(CJ.e, {
                name: iJ || "lock"
              })]
            }), (0, AJ.jsxs)("div", {
              className: "CubeWarfarePerkText SmallTextBold",
              children: [(0, AJ.jsx)("span", {
                className: "CubeWarfarePerkName",
                children: FJ || eJ("cubeWarfareHud:tier", {
                  tier: PJ
                })
              }), (0, AJ.jsxs)("small", {
                children: [RJ && eJ(hJ ? "cubeWarfareHud:active" : "cubeWarfareHud:noPerk"), !RJ && !cJ && eJ("cubeWarfareHud:toGo", {
                  count: xJ - sJ
                }), !RJ && cJ && (0, AJ.jsxs)(AJ.Fragment, {
                  children: [(0, AJ.jsx)(CJ.e, {
                    name: "crosshairs"
                  }), " ", xJ]
                })]
              })]
            })]
          }, PJ)
        }))]
      })
    }

    function AZ(JJ) {
      const [, ZJ] = (0, eJ.useReducer)((JJ => JJ + 1), 0);
      (0, eJ.useEffect)((() => {
        const cJ = JJ - performance.now();
        if (0 === JJ || cJ <= 0) return;
        const eJ = window.setTimeout(ZJ, cJ);
        return () => {
          window.clearTimeout(eJ)
        }
      }), [JJ])
    }
    const bZ = ["", "", "cubeWarfareHud:doubleKill", "cubeWarfareHud:tripleKill", "cubeWarfareHud:quadKill", "cubeWarfareHud:rampage"];

    function EZ(JJ) {
      let {
        store: ZJ
      } = JJ;
      const cJ = zZ(KJ(ZJ, "kill"), 2500),
        eJ = GJ();
      return cJ ? (0, AJ.jsx)(aZ, {
        victimName: eJ(cJ.wire[2]),
        headshot: cJ.wire[4],
        killsThisLife: cJ.wire[5],
        gold: cJ.wire[6]
      }, cJ.seq) : null
    }

    function HZ(JJ) {
      let {
        store: ZJ
      } = JJ;
      const cJ = zZ(KJ(ZJ, "tier"), 3500);
      return cJ ? (0, AJ.jsx)(vZ, {
        tier: cJ.wire[1],
        perk: cJ.wire[2],
        icon: cJ.wire[3]
      }, cJ.seq) : null
    }

    function aZ(JJ) {
      let {
        victimName: ZJ,
        headshot: cJ,
        killsThisLife: eJ,
        gold: sJ
      } = JJ;
      const {
        t: nJ
      } = (0, jJ.y)(), WJ = bZ[Math.min(eJ, bZ.length - 1)];
      return (0, AJ.jsxs)("div", {
        className: "CubeWarfareKillPop",
        children: [WJ && (0, AJ.jsx)("div", {
          className: "CubeWarfareMultiKill SmallTextBold",
          children: nJ(WJ)
        }), (0, AJ.jsxs)("div", {
          className: "CubeWarfareKillLine SmallTextBold",
          children: [(0, AJ.jsx)("span", {
            className: "CubeWarfareKillTag",
            children: nJ("cubeWarfareHud:eliminated")
          }), (0, AJ.jsx)("span", {
            className: "CubeWarfareKillName",
            children: ZJ
          })]
        }), (0, AJ.jsxs)("div", {
          className: "CubeWarfareKillRewards",
          children: [sJ > 0 && (0, AJ.jsxs)("span", {
            className: "CubeWarfareReward Gold SmallTextBold",
            children: [`+${sJ}`, (0, AJ.jsx)(CJ.e, {
              name: "coins",
              className: "CubeWarfareCoin"
            })]
          }), cJ && (0, AJ.jsxs)("span", {
            className: "CubeWarfareReward Headshot SmallTextBold",
            children: [(0, AJ.jsx)(CJ.e, {
              name: "crosshairs"
            }), nJ("shootingOverlays:headshot")]
          })]
        })]
      })
    }

    function vZ(JJ) {
      let {
        tier: ZJ,
        perk: cJ,
        icon: eJ
      } = JJ;
      const {
        t: sJ
      } = (0, jJ.y)();
      return (0, AJ.jsxs)("div", {
        className: "CubeWarfareTierBanner",
        children: [(0, AJ.jsx)("div", {
          className: "CubeWarfareTierIcon",
          children: (0, AJ.jsx)(CJ.e, {
            name: eJ || "crosshairs"
          })
        }), (0, AJ.jsxs)("div", {
          children: [(0, AJ.jsx)("div", {
            className: "CubeWarfareTierTitle",
            children: sJ("cubeWarfareHud:tierReached", {
              tier: ZJ
            })
          }), (0, AJ.jsx)("div", {
            className: "CubeWarfareTierPerk SmallTextBold",
            children: cJ ? sJ("cubeWarfareHud:perkActive", {
              perk: cJ
            }) : sJ("cubeWarfareHud:noPerk")
          })]
        })]
      })
    }

    function zZ(JJ, ZJ) {
      return AZ(JJ ? JJ.at + ZJ : 0), JJ && performance.now() - JJ.at < ZJ ? JJ : null
    }
    var QZ = cJ(3482);

    function VZ() {
      var JJ, ZJ;
      const cJ = null === (JJ = (0, QZ.h)("currencyAmounts")) || void 0 === JJ || null === (ZJ = JJ.gold) || void 0 === ZJ ? void 0 : ZJ.amount,
        [sJ, nJ] = (0, eJ.useState)(0),
        WJ = (0, eJ.useRef)(cJ);
      return (0, eJ.useEffect)((() => {
        void 0 !== cJ && void 0 !== WJ.current && cJ > WJ.current && nJ((JJ => JJ + 1)), WJ.current = cJ
      }), [cJ]), void 0 === cJ ? null : (0, AJ.jsx)(BJ.g, {
        placement: "statBars",
        children: (0, AJ.jsxs)("div", {
          className: SJ()("CubeWarfareWallet SmallTextBold", {
            Bump: sJ > 0
          }),
          children: [(0, AJ.jsx)(CJ.e, {
            name: "coins",
            className: "CubeWarfareCoin"
          }), cJ]
        }, sJ)
      })
    }

    function GZ(JJ) {
      let {
        endsAt: ZJ
      } = JJ;
      return 0 === ZJ ? null : (0, AJ.jsx)(dZ, {
        endsAt: ZJ
      }, ZJ)
    }

    function kZ(JJ) {
      let {
        endsAt: ZJ
      } = JJ;
      return AZ(ZJ), ZJ <= performance.now() ? null : (0, AJ.jsx)("div", {
        className: "CubeWarfareProtectionEdge"
      })
    }

    function dZ(JJ) {
      let {
        endsAt: ZJ
      } = JJ;
      const {
        t: cJ
      } = (0, jJ.y)(), [sJ] = (0, eJ.useState)((() => Math.max(0, ZJ - performance.now())));
      return AZ(ZJ), ZJ <= performance.now() ? null : (0, AJ.jsxs)("div", {
        className: "CubeWarfareProtection",
        children: [(0, AJ.jsx)(CJ.e, {
          name: "shield-halved",
          className: "CubeWarfareProtectionIcon"
        }), (0, AJ.jsxs)("div", {
          className: "CubeWarfareProtectionText SmallTextBold",
          children: [cJ("cubeWarfareHud:spawnProtected"), (0, AJ.jsx)("small", {
            children: cJ("cubeWarfareHud:spawnProtectedHint")
          })]
        }), (0, AJ.jsx)("div", {
          className: "CubeWarfareProtectionDrain",
          style: {
            "--cubeWarfareDrainMs": `${sJ}ms`
          }
        })]
      })
    }

    function MZ(JJ) {
      let {
        place: ZJ,
        hidden: cJ = !1,
        children: eJ
      } = JJ;
      return "OverHotbar" !== ZJ ? (0, AJ.jsx)("div", {
        className: SJ()("CubeWarfareCentreSlot", ZJ, {
          Hidden: cJ
        }),
        children: eJ
      }) : (0, AJ.jsx)(BJ.g, {
        children: (0, AJ.jsx)("div", {
          className: "CubeWarfareOverHotbar",
          children: (0, AJ.jsx)("div", {
            className: "CubeWarfareCentreSlot OverHotbar",
            children: eJ
          })
        })
      })
    }
    const YZ = JJ => {
      var ZJ;
      const cJ = null === (ZJ = JJ.attributes.customAttributes) || void 0 === ZJ ? void 0 : ZJ.shotsLeft;
      return "number" === typeof cJ && JJ.clipSize ? (0, AJ.jsx)(uZ, {
        item: JJ,
        shotsLeft: cJ,
        clipSize: JJ.clipSize
      }) : null
    };

    function uZ(JJ) {
      let {
        item: ZJ,
        shotsLeft: cJ,
        clipSize: sJ
      } = JJ;
      const {
        t: nJ
      } = (0, jJ.y)(), WJ = function(JJ, ZJ, cJ) {
        const [sJ, nJ] = (0, eJ.useState)(null), WJ = (0, eJ.useRef)(JJ), PJ = (0, eJ.useRef)(0);
        return (0, oJ.f)("middleScreenBarInitiate", (JJ => {
          let {
            duration: cJ
          } = JJ;
          cJ >= 400 && WJ.current < ZJ && nJ({
            key: ++PJ.current,
            ms: cJ
          })
        })), (0, oJ.f)("middleScreenBarRemove", (() => {
          nJ(null)
        })), (0, eJ.useEffect)((() => {
          const ZJ = JJ > WJ.current;
          WJ.current = JJ, ZJ && nJ(null)
        }), [JJ]), (0, eJ.useEffect)((() => {
          nJ(null)
        }), [cJ]), (0, eJ.useEffect)((() => {
          if (!sJ) return;
          const JJ = window.setTimeout((() => {
            nJ(null)
          }), sJ.ms);
          return () => {
            window.clearTimeout(JJ)
          }
        }), [sJ]), sJ
      }(cJ, sJ, ZJ.instance), PJ = cJ <= Math.ceil(.25 * sJ);
      return (0, AJ.jsx)(BJ.g, {
        placement: "statBars",
        children: (0, AJ.jsxs)("div", {
          className: SJ()("CubeWarfareAmmo", {
            Low: PJ,
            Reloading: null !== WJ
          }),
          children: [null === WJ && (0, AJ.jsxs)(AJ.Fragment, {
            children: [(0, AJ.jsx)("span", {
              className: "CubeWarfareAmmoMag SmallTextBold",
              children: cJ
            }), (0, AJ.jsx)("span", {
              className: "CubeWarfareAmmoClip SmallTextBold",
              children: `/ ${sJ}`
            })]
          }), null !== WJ && (0, AJ.jsxs)("span", {
            className: "CubeWarfareAmmoReloading SmallTextBold",
            children: [nJ("cubeWarfareHud:reloading"), (0, AJ.jsx)("i", {
              className: "CubeWarfareAmmoReloadBar",
              style: {
                "--cubeWarfareReloadMs": `${WJ.ms}ms`
              }
            }, WJ.key)]
          }), (0, AJ.jsx)("span", {
            className: "CubeWarfareAmmoGun",
            children: (0, AJ.jsx)(CZ.b, {
              itemName: ZJ.name,
              amount: 0,
              gunTransform: "none"
            })
          }), PJ && null === WJ && (0, AJ.jsx)(XJ.b, {
            noaAction: "ReloadGun",
            className: "CubeWarfareAmmoKey",
            padHidesKey: !0
          })]
        })
      })
    }

    function OZ(JJ) {
      let {
        store: ZJ
      } = JJ;
      const cJ = KJ(ZJ, "hud"),
        sJ = KJ(ZJ, "leaderboard"),
        nJ = (0, RJ.d)("connectedGame", (JJ => JJ.replay));
      ! function(JJ) {
        (0, eJ.useEffect)((() => {
          const ZJ = (0, SZ.p)({
              headshot: (ZJ, cJ) => {
                var eJ;
                const sJ = performance.now(),
                  nJ = JJ.get("killfeed").findLast((JJ => {
                    let {
                      at: eJ,
                      wire: nJ
                    } = JJ;
                    return nJ[0] === ZJ && nJ[1] === cJ && sJ - eJ < 3e3
                  }));
                return null !== (eJ = null === nJ || void 0 === nJ ? void 0 : nJ.wire[3]) && void 0 !== eJ && eJ
              },
              streakLabel: JJ => `\xd7${JJ}`
            }),
            cJ = (0, SZ.m)(YZ);
          return () => {
            ZJ(), cJ()
          }
        }), [JJ])
      }(ZJ);
      const WJ = cJ.wire;
      if (!WJ || "match" !== WJ[1] || nJ) return null;
      const PJ = !WJ[7];
      return (0, AJ.jsxs)("div", {
        className: "CubeWarfareHud",
        children: [(0, AJ.jsx)(gZ, {
          wire: WJ,
          endsAt: cJ.endsAt,
          leaderboard: sJ
        }), PJ && (0, AJ.jsxs)(AJ.Fragment, {
          children: [(0, AJ.jsx)(wZ, {
            wire: WJ
          }), (0, AJ.jsx)(KZ, {
            store: ZJ,
            protectionEndsAt: cJ.spawnProtectionEndsAt
          }), (0, AJ.jsx)(VZ, {}), (0, AJ.jsx)(kZ, {
            endsAt: cJ.spawnProtectionEndsAt
          })]
        })]
      })
    }

    function KZ(JJ) {
      let {
        store: ZJ,
        protectionEndsAt: cJ
      } = JJ;
      const {
        isTouchScreen: eJ
      } = (0, mJ.n)(["isTouchScreen"]), sJ = (0, oJ.h)("aimingOverlay", "none"), nJ = (0, AJ.jsx)(GZ, {
        endsAt: cJ
      }), WJ = (0, AJ.jsx)(HZ, {
        store: ZJ
      }), PJ = (0, AJ.jsx)(EZ, {
        store: ZJ
      });
      if (!eJ) return (0, AJ.jsxs)(MZ, {
        place: "OverHotbar",
        children: [nJ, WJ, PJ]
      });
      const xJ = "sniper" === sJ;
      return (0, AJ.jsxs)(AJ.Fragment, {
        children: [(0, AJ.jsxs)(MZ, {
          place: "AboveCrosshair",
          hidden: xJ,
          children: [nJ, PJ]
        }), (0, AJ.jsx)(MZ, {
          place: "BelowCrosshair",
          hidden: xJ,
          children: WJ
        })]
      })
    }
    var lZ = cJ(365);
    const NZ = 2 * Math.PI * 19;

    function yZ(JJ) {
      var ZJ, cJ;
      let {
        store: sJ,
        variation: nJ,
        state: WJ
      } = JJ;
      const {
        t: PJ
      } = (0, jJ.y)(), xJ = KJ(sJ, "death"), FJ = KJ(sJ, "leaderboard"), iJ = GJ(), hJ = (0, eJ.useRef)(performance.now()), SJ = (0, eJ.useRef)(WJ.alive);
      !WJ.alive && SJ.current && (hJ.current = performance.now()), SJ.current = WJ.alive;
      const RJ = (0, eJ.useRef)(null);
      xJ && xJ.at >= hJ.current - 3e3 && (RJ.current = {
        diedAt: hJ.current,
        wire: xJ.wire
      });
      const gJ = (null === (ZJ = RJ.current) || void 0 === ZJ ? void 0 : ZJ.diedAt) === hJ.current ? RJ.current.wire : null,
        [, pJ, qJ, IJ, wJ, LJ, HJ, aJ, vJ] = null !== gJ && void 0 !== gJ ? gJ : [],
        zJ = "player" === pJ && "" !== qJ,
        QJ = null === (cJ = FJ.find((JJ => JJ[0] === qJ))) || void 0 === cJ ? void 0 : cJ[2];
      return (0, AJ.jsxs)("div", {
        className: "ShootingDeathCard",
        style: {
          "--killer": zJ && QJ ? EJ(QJ, nJ) : void 0
        },
        children: [(0, AJ.jsxs)("div", {
          className: "ShootingDeathKiller",
          children: [zJ && (0, AJ.jsx)("div", {
            className: "ShootingDeathHead",
            children: (0, AJ.jsx)(kJ, {
              playerId: qJ
            })
          }), !zJ && (0, AJ.jsx)("div", {
            className: "ShootingDeathHead ShootingDeathSkull",
            children: (0, AJ.jsx)(CJ.e, {
              name: "skull"
            })
          }), (0, AJ.jsxs)("div", {
            className: "ShootingDeathWho",
            children: [zJ && (0, AJ.jsxs)(AJ.Fragment, {
              children: [(0, AJ.jsx)("div", {
                className: "ShootingDeathEyebrow SmallTextBold",
                children: PJ(`${bJ}killedBy`)
              }), (0, AJ.jsx)("div", {
                className: "ShootingDeathName FullyFancyText",
                children: iJ(null !== IJ && void 0 !== IJ ? IJ : "")
              })]
            }), !zJ && (0, AJ.jsx)("div", {
              className: "ShootingDeathName FullyFancyText",
              children: PJ(DZ(pJ))
            }), wJ && (0, AJ.jsxs)("div", {
              className: "ShootingDeathWeapon SmallTextBold",
              children: [(0, AJ.jsx)("span", {
                className: "ShootingDeathGun",
                children: (0, AJ.jsx)(CZ.b, {
                  itemName: wJ,
                  amount: 0,
                  gunTransform: "none"
                })
              }), (0, AJ.jsx)("span", {
                children: wJ
              }), LJ && (0, AJ.jsxs)("span", {
                className: "ShootingDeathHeadshot",
                children: [(0, AJ.jsx)(CJ.e, {
                  name: "crosshairs"
                }), " ", PJ(`${bJ}headshot`)]
              })]
            })]
          }), (0, AJ.jsx)(BZ, {
            secondsLeft: WJ.secondsLeft,
            totalSeconds: WJ.totalSeconds,
            alive: WJ.alive
          })]
        }), gJ && (0, AJ.jsxs)("div", {
          className: "ShootingDeathLife",
          children: [(0, AJ.jsx)(dJ, {
            value: String(HJ),
            label: PJ(`${bJ}killsThisLife`)
          }), (0, AJ.jsx)(dJ, {
            icon: "crosshairs",
            value: String(aJ),
            label: PJ(`${bJ}streakPoints`)
          }), (0, AJ.jsx)(dJ, {
            icon: "coins",
            value: `+${vJ}`,
            label: PJ(`${bJ}goldEarned`),
            gold: !0
          })]
        }), (0, AJ.jsxs)("div", {
          className: "ShootingDeathActions",
          children: [(0, AJ.jsx)(tJ.e, {
            className: "ShootingDeathLoadout",
            onClick: () => {
              mJ.d.set({
                openEverythingMenuName: lZ.o.SHOP
              })
            },
            touchPressOn: "pointerup",
            children: (0, AJ.jsxs)("span", {
              className: "ShootingDeathLoadoutText",
              children: [PJ(`${bJ}changeLoadout`), (0, AJ.jsx)(XJ.b, {
                noaAction: "OpenShop",
                padHidesKey: !0
              })]
            })
          }), (0, AJ.jsx)("div", {
            className: "ShootingDeathStatus FullyFancyText",
            children: WJ.status
          })]
        })]
      })
    }

    function DZ(JJ) {
      switch (JJ) {
        case "self":
          return `${bJ}diedSelf`;
        case "void":
          return `${bJ}diedVoid`;
        default:
          return "respawnPage:youDied"
      }
    }

    function BZ(JJ) {
      let {
        secondsLeft: ZJ,
        totalSeconds: cJ,
        alive: eJ
      } = JJ;
      const sJ = eJ || ZJ <= 0,
        nJ = cJ > 0 ? Math.min(1, ZJ / cJ) : 0;
      return (0, AJ.jsxs)("div", {
        className: "ShootingDeathRing",
        children: [(0, AJ.jsxs)("svg", {
          viewBox: "0 0 44 44",
          children: [(0, AJ.jsx)("circle", {
            className: "ShootingDeathRingTrack",
            cx: "22",
            cy: "22",
            r: 19
          }), (0, AJ.jsx)("circle", {
            className: "ShootingDeathRingFill",
            cx: "22",
            cy: "22",
            r: 19,
            strokeDasharray: NZ,
            strokeDashoffset: NZ * (1 - (sJ ? 0 : nJ))
          })]
        }), (0, AJ.jsxs)("b", {
          className: "FullyFancyText",
          children: [sJ && (0, AJ.jsx)(CJ.e, {
            name: "check"
          }), !sJ && ZJ]
        })]
      })
    }
    const rZ = [1, 0, 2],
      mZ = [`${bJ}place1`, `${bJ}place2`, `${bJ}place3`],
      fZ = [`${bJ}place1Short`, `${bJ}place2Short`, `${bJ}place3Short`],
      XZ = {
        streak: `${bJ}reasonTimeUp_streak`,
        diamonds: `${bJ}reasonTimeUp_diamonds`,
        kills: `${bJ}reasonTimeUp_kills`
      },
      UZ = {
        streak: null,
        diamonds: `${bJ}reasonTarget_diamonds`,
        kills: `${bJ}reasonTarget_kills`
      };

    function TZ(JJ) {
      let {
        store: ZJ
      } = JJ;
      const cJ = KJ(ZJ, "roundEnd"),
        eJ = KJ(ZJ, "hud").wire,
        sJ = (0, RJ.g)("localPlayerAlive"),
        nJ = (0, qJ.h)(cJ.lobbyAt),
        WJ = (0, RJ.d)("connectedGame", (JJ => JJ.replay));
      return "roundEnd" !== cJ.wire[0] || !eJ || !sJ || nJ <= 0 || WJ ? null : (0, AJ.jsx)(oZ, {
        wire: cJ.wire,
        hud: eJ,
        lobbyAt: cJ.lobbyAt,
        secondsLeft: nJ
      }, cJ.lobbyAt)
    }
    const oZ = (0, eJ.memo)((function(JJ) {
      let {
        wire: ZJ,
        hud: cJ,
        lobbyAt: sJ,
        secondsLeft: nJ
      } = JJ;
      const {
        t: WJ
      } = (0, jJ.y)(), [PJ] = (0, eJ.useState)((() => Math.max(0, sJ - performance.now()))), xJ = GJ(), [, FJ, iJ, hJ, , RJ, CJ, tJ, gJ, pJ, , qJ, IJ, wJ, LJ, EJ, vJ, zJ] = ZJ, [, , QJ, kJ, , MJ, YJ, uJ] = cJ, OJ = "tdm" === QJ, KJ = JJ => JJ === YJ ? WJ(`${bJ}teamYours`, {
        team: WJ(aJ[JJ])
      }) : WJ(aJ[JJ]);
      return (0, AJ.jsxs)("div", {
        className: SJ()("ShootingResults", "win" === FJ ? "Won" : "Lost"),
        style: {
          "--lobbyMs": `${zJ}ms`,
          "--lobbyElapsedMs": `${Math.max(0,zJ-PJ)}ms`
        },
        children: [(0, AJ.jsx)("div", {
          className: "ShootingResultsTitle FullyFancyText",
          children: Jc(WJ, ZJ, OJ, uJ, xJ)
        }), (0, AJ.jsxs)("div", {
          className: "ShootingResultsScore FullyFancyText",
          children: [OJ && (0, AJ.jsxs)(AJ.Fragment, {
            children: [(0, AJ.jsx)("span", {
              className: "ShootingResultsTeam",
              children: KJ("Red")
            }), (0, AJ.jsx)("b", {
              style: HJ("Red", "tdm"),
              children: tJ
            }), (0, AJ.jsx)("span", {
              className: "ShootingResultsDash",
              children: "\u2013"
            }), (0, AJ.jsx)("b", {
              style: HJ("Blue", "tdm"),
              children: gJ
            }), (0, AJ.jsx)("span", {
              className: "ShootingResultsTeam",
              children: KJ("Blue")
            })]
          }), !OJ && ("win" === FJ || "" !== RJ) && (0, AJ.jsxs)(AJ.Fragment, {
            children: [(0, AJ.jsx)("span", {
              className: "ShootingResultsTeam",
              children: "win" === FJ ? WJ(`${bJ}youWonWith`) : WJ(`${bJ}playerWonWith`, {
                name: xJ(RJ)
              })
            }), (0, AJ.jsx)("b", {
              style: HJ(hJ, "ffa"),
              children: pJ
            })]
          })]
        }), (0, AJ.jsx)("div", {
          className: "ShootingResultsWhy SmallTextBold",
          children: Zc(WJ, CJ, OJ, VJ(kJ), MJ)
        }), qJ.length > 0 && (0, AJ.jsx)("div", {
          className: "ShootingResultsPodium",
          children: rZ.filter((JJ => JJ < qJ.length)).map((JJ => (0, AJ.jsx)(cc, {
            entry: qJ[JJ],
            place: JJ,
            mvp: qJ[JJ][0] === IJ,
            tdm: OJ
          }, JJ)))
        }), !uJ && (0, AJ.jsxs)("div", {
          className: "ShootingResultsYou",
          children: [(0, AJ.jsx)(dJ, {
            value: String(wJ),
            label: WJ(`${bJ}kills`)
          }), (0, AJ.jsx)(dJ, {
            value: String(LJ),
            label: WJ(`${bJ}deaths`)
          }), (0, AJ.jsx)(dJ, {
            icon: "crosshairs",
            value: String(EJ),
            label: WJ(`${bJ}bestStreak`)
          }), (0, AJ.jsx)(dJ, {
            icon: "coins",
            value: `+${vJ}`,
            label: WJ(`${bJ}goldEarned`),
            gold: !0
          })]
        }), (0, AJ.jsxs)("div", {
          className: "ShootingResultsNext SmallTextBold",
          children: [(0, AJ.jsx)("span", {
            children: WJ(`${bJ}backToLobby`, {
              seconds: String(nJ)
            })
          }), (0, AJ.jsx)("span", {
            className: "ShootingResultsBar",
            children: (0, AJ.jsx)("i", {})
          })]
        })]
      })
    }));

    function Jc(JJ, ZJ, cJ, eJ, sJ) {
      const [, nJ, WJ, PJ, , xJ] = ZJ;
      return eJ && cJ ? JJ(`${bJ}teamWins`, {
        team: zJ(PJ) ? JJ(aJ[PJ]) : PJ
      }) : eJ ? "" === xJ ? JJ(`${bJ}matchOver`) : JJ(`${bJ}playerWins`, {
        name: sJ(xJ)
      }) : "win" === nJ ? JJ(`${bJ}victory`) : cJ || 0 === WJ ? JJ(`${bJ}defeat`) : WJ <= mZ.length ? JJ(mZ[WJ - 1]) : JJ(`${bJ}placeNth`, {
        place: String(WJ)
      })
    }

    function Zc(JJ, ZJ, cJ, eJ, sJ) {
      switch (ZJ) {
        case "timeUp":
          return JJ(XZ[eJ]);
        case "target": {
          const ZJ = UZ[eJ];
          return ZJ && sJ > 0 ? JJ(ZJ, {
            target: String(sJ)
          }) : JJ(`${bJ}reasonTarget`)
        }
        case "lastTeam":
          return JJ(cJ ? `${bJ}reasonLastTeam` : `${bJ}reasonLastPlayer`)
      }
    }

    function cc(JJ) {
      let {
        entry: ZJ,
        place: cJ,
        mvp: eJ,
        tdm: sJ
      } = JJ;
      const {
        t: nJ
      } = (0, jJ.y)(), WJ = GJ(), [PJ, xJ, FJ, iJ, hJ] = ZJ, tJ = (0, RJ.g)("players").localId;
      return (0, AJ.jsxs)("div", {
        className: SJ()("ShootingPodiumCard", `Place${cJ+1}`, {
          Mvp: eJ,
          Mine: PJ === tJ,
          Team: sJ
        }),
        style: sJ ? HJ(FJ, "tdm") : void 0,
        children: [eJ && (0, AJ.jsx)("span", {
          className: "ShootingPodiumCrown",
          children: (0, AJ.jsx)(CJ.e, {
            name: "crown"
          })
        }), (0, AJ.jsx)("div", {
          className: "ShootingPodiumHead",
          children: (0, AJ.jsx)(kJ, {
            playerId: PJ
          })
        }), (0, AJ.jsxs)("div", {
          className: "ShootingPodiumPlace SmallTextBold",
          children: [nJ(fZ[cJ]), eJ && ` \xb7 ${nJ(`${bJ}mvp`)}`]
        }), (0, AJ.jsx)("div", {
          className: "ShootingPodiumName SmallTextBold",
          children: WJ(xJ)
        }), (0, AJ.jsx)("div", {
          className: "ShootingPodiumStats SmallTextBold",
          children: nJ(`${bJ}podiumStats`, {
            kills: String(iJ),
            score: String(hJ)
          })
        })]
      })
    }

    function ec(JJ) {
      var ZJ, cJ;
      let {
        store: sJ,
        variation: nJ
      } = JJ;
      const WJ = "lobby" !== (null !== (ZJ = null === (cJ = KJ(sJ, "hud").wire) || void 0 === cJ ? void 0 : cJ[1]) && void 0 !== ZJ ? ZJ : "lobby");
      return (0, eJ.useEffect)((() => {
        if (!WJ) return;
        const JJ = (0, xJ.G)(xJ.C);
        return () => {
          JJ(), (0, xJ.n)()
        }
      }), [WJ]), (0, eJ.useEffect)((() => (0, xJ.M)((JJ => (0, AJ.jsx)(yZ, {
        store: sJ,
        variation: nJ,
        state: JJ
      })))), [sJ, nJ]), (0, AJ.jsx)(TZ, {
        store: sJ
      })
    }

    function sc(JJ) {
      return (0, AJ.jsxs)(AJ.Fragment, {
        children: [(0, AJ.jsx)(OZ, {
          ...JJ
        }), (0, AJ.jsx)(ec, {
          ...JJ
        }), (0, AJ.jsx)(xZ, {
          ...JJ
        })]
      })
    }
    const nc = "CubeWarfareUi",
      Wc = "CubeWarfareFfa",
      Pc = function(JJ, ZJ, cJ, nJ) {
        let {
          localPlayerId: WJ
        } = nJ;
        const hJ = new OJ,
          SJ = "tdm" === cJ ? "tdm" : "ffa";
        let RJ = null,
          CJ = null,
          tJ = null;
        return {
          onCreate: JJ => {
            document.body.classList.add(nc), document.body.classList.toggle(Wc, "ffa" === SJ), CJ = new iJ.c(JJ, WJ), tJ = new eZ((JJ => {
              PJ.j.ph(cZ, JJ, !0)
            }), (ZJ => {
              JJ.sendCommand(ZJ)
            })), RJ = (0, xJ.P)((0, eJ.createElement)(eJ.Fragment, null, (0, eJ.createElement)(FJ.e, {
              controller: CJ
            }), (0, eJ.createElement)(sc, {
              store: hJ,
              votes: tJ,
              variation: SJ
            })), {
              content: (0, eJ.createElement)(yJ, {
                store: hJ,
                variation: SJ
              })
            })
          },
          onClose: () => {
            var JJ, ZJ, cJ;
            document.body.classList.remove(nc, Wc), null === (JJ = RJ) || void 0 === JJ || JJ(), RJ = null, null === (ZJ = CJ) || void 0 === ZJ || ZJ.dispose(), CJ = null, null === (cJ = tJ) || void 0 === cJ || cJ.dispose(), tJ = null
          },
          onAfterRender: (JJ, ZJ) => {
            var cJ;
            null === (cJ = CJ) || void 0 === cJ || cJ.frame(ZJ.cameraHeading)
          },
          onReceivedMessageFromServer: (JJ, ZJ) => {
            var cJ;
            (hJ.yh(JJ, ZJ), JJ === sJ) && (null === (cJ = tJ) || void 0 === cJ || cJ.onLobby(hJ.get("lobby").wire))
          }
        }
      }
  },
  41101: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      e: () => nJ
    });
    var eJ = cJ(45),
      sJ = cJ(1317);
    const nJ = (0, eJ.memo)((function(JJ) {
      let {
        controller: ZJ
      } = JJ;
      return (0, sJ.jsxs)("div", {
        className: "DamageFeedback",
        ref: ZJ.bindElement,
        children: [(0, sJ.jsx)("div", {
          className: "DamageFeedbackLow",
          children: (0, sJ.jsx)("div", {
            className: "DamageFeedbackShade"
          })
        }), (0, sJ.jsx)("div", {
          className: "DamageFeedbackArcs"
        })]
      })
    }))
  },
  41096: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      c: () => PJ
    });
    var eJ = cJ(18);
    const sJ = "DamageFeedbackArcsShown",
      nJ = .45,
      WJ = .2;
    class PJ {
      constructor(JJ, ZJ) {
        let {
          arcs: cJ = !0,
          edgeGlow: sJ = !0,
          lowHealthShade: nJ = !0,
          enabled: WJ = !0
        } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        this.api = JJ, this.localPlayerId = ZJ, this.root = null, this.lowLayer = null, this.arcLayer = null, this.arcs = [], this.flashes = [], this.lastHealthPool = null, this.lastDrop = {
          frac: 0,
          at: -1 / 0
        }, this.maxHealth = null, this.Bs = 1, this.dead = !1, this.enabled = void 0, this.parts = void 0, this.cameraHeading = 0, this.token = void 0, this.readHealth = NaN, this.readShield = NaN, this.readMaxHealth = NaN, this.bindElement = JJ => {
          var ZJ, cJ;
          this.clearHits(), this.root = JJ, this.lowLayer = null !== (ZJ = null === JJ || void 0 === JJ ? void 0 : JJ.querySelector(".DamageFeedbackLow")) && void 0 !== ZJ ? ZJ : null, this.arcLayer = null !== (cJ = null === JJ || void 0 === JJ ? void 0 : JJ.querySelector(".DamageFeedbackArcs")) && void 0 !== cJ ? cJ : null, this.showRoot(), this.drawLow()
        }, this.parts = {
          arcs: cJ,
          edgeGlow: sJ,
          lowHealthShade: nJ
        }, this.enabled = WJ, this.token = eJ.j.subscribe("damagedByOtherPlayer", (JJ => {
          let {
            direction: ZJ,
            ys: cJ
          } = JJ;
          this.onHurt(ZJ, cJ)
        })), this.syncHealth(), this.showCustomDamage()
      }
      Xw(JJ) {
        JJ !== this.enabled && (this.enabled = JJ, this.showCustomDamage(), JJ || this.clearHits(), this.showRoot())
      }
      frame(JJ) {
        this.syncHealth(), this.cameraHeading = JJ;
        for (const ZJ of this.arcs) this.drawArcAngle(ZJ)
      }
      dispose() {
        eJ.j.unsubscribe(this.token), this.clearHits(), document.body.classList.remove(sJ)
      }
      showCustomDamage() {
        document.body.classList.toggle(sJ, this.enabled && this.parts.arcs)
      }
      showRoot() {
        this.root && (this.root.style.display = this.enabled ? "" : "none")
      }
      syncHealth() {
        const JJ = this.api.getClientOption(this.localPlayerId, "_health"),
          ZJ = this.api.getClientOption(this.localPlayerId, "_shield"),
          cJ = this.api.getClientOption(this.localPlayerId, "_totalMaxHealth");
        if (Object.is(JJ, this.readHealth) && Object.is(ZJ, this.readShield) && Object.is(cJ, this.readMaxHealth)) return;
        if (this.readHealth = JJ, this.readShield = ZJ, this.readMaxHealth = cJ, null === JJ || void 0 === JJ || !cJ) return this.lastHealthPool = null, this.maxHealth = null, this.Bs = 1, this.dead = !1, void this.drawLow();
        const eJ = JJ + (null !== ZJ && void 0 !== ZJ ? ZJ : 0);
        if (null !== this.lastHealthPool && eJ < this.lastHealthPool) {
          const JJ = performance.now(),
            ZJ = (this.lastHealthPool - eJ) / cJ;
          this.lastDrop = JJ - this.lastDrop.at < 300 ? {
            frac: this.lastDrop.frac + ZJ,
            at: this.lastDrop.at
          } : {
            frac: ZJ,
            at: JJ
          }
        }
        this.dead = JJ <= 0, this.dead && this.clearHits(), this.lastHealthPool = eJ, this.maxHealth = cJ, this.Bs = JJ > 0 ? JJ / cJ : 1, this.drawLow()
      }
      onHurt(JJ, ZJ) {
        if (this.syncHealth(), this.dead || !this.enabled) return;
        const cJ = Math.min(1, this.takeDamageFrac(ZJ) / .3);
        null !== JJ && this.parts.arcs && this.showArc(JJ, cJ), this.parts.edgeGlow && this.flashEdge(null === JJ ? null : JJ - this.cameraHeading, .4 + .6 * cJ)
      }
      takeDamageFrac(JJ) {
        if (void 0 !== JJ && this.maxHealth) return JJ / this.maxHealth;
        if (performance.now() - this.lastDrop.at >= 300) return .12;
        const {
          frac: ZJ
        } = this.lastDrop;
        return this.lastDrop = {
          frac: 0,
          at: -1 / 0
        }, ZJ
      }
      drawLow() {
        if (!this.lowLayer || !this.parts.lowHealthShade) return;
        const JJ = FJ((nJ - this.Bs) / .25),
          ZJ = FJ((WJ - this.Bs) / .15000000000000002),
          cJ = this.Bs < nJ;
        this.lowLayer.classList.toggle("Active", cJ), this.lowLayer.classList.toggle("Critical", this.Bs < WJ), this.lowLayer.style.opacity = String(cJ ? .55 + .3 * JJ + .15 * ZJ : 0)
      }
      showArc(JJ, ZJ) {
        var cJ, eJ;
        if (!this.arcLayer) return;
        let sJ = this.arcs.find((ZJ => xJ(ZJ.direction, JJ) < .6));
        if (!sJ) {
          const ZJ = document.createElement("div");
          ZJ.className = "DamageFeedbackArc", ZJ.appendChild(document.createElement("div")).className = "DamageFeedbackArcBand", this.arcLayer.appendChild(ZJ), sJ = {
            element: ZJ,
            direction: JJ,
            drawnAngle: null,
            fade: null,
            pop: null
          }, this.arcs.push(sJ)
        }
        sJ.direction = JJ, this.drawArcAngle(sJ);
        const nJ = sJ.fade ? Number(getComputedStyle(sJ.element).opacity) : 0;
        null === (cJ = sJ.fade) || void 0 === cJ || cJ.cancel(), null === (eJ = sJ.pop) || void 0 === eJ || eJ.cancel(), sJ.element.style.opacity = "1";
        const WJ = sJ.element.animate([{
          opacity: nJ
        }, {
          opacity: 1
        }], 144);
        sJ.fade = WJ, sJ.pop = sJ.element.animate([{
          scale: 1.1 + (1.16 - 1.1) * ZJ
        }, {
          scale: 1
        }], {
          duration: 160,
          easing: "cubic-bezier(0.2, 0.7, 0.3, 1)"
        });
        const PJ = sJ;
        WJ.onfinish = () => {
          if (PJ.fade !== WJ) return;
          const JJ = PJ.element.animate([{
            opacity: 1
          }, {
            opacity: 0
          }], {
            delay: 936,
            duration: 864,
            easing: "cubic-bezier(0.4, 0, 0.7, 1)",
            fill: "forwards"
          });
          JJ.startTime = WJ.startTime, PJ.fade = JJ, JJ.onfinish = () => {
            PJ.fade === JJ && (PJ.element.remove(), iJ(this.arcs, PJ))
          }
        }
      }
      drawArcAngle(JJ) {
        const ZJ = JJ.direction - this.cameraHeading;
        (null === JJ.drawnAngle || Math.abs(ZJ - JJ.drawnAngle) > .005) && (JJ.drawnAngle = ZJ, JJ.element.style.rotate = `${ZJ}rad`)
      }
      flashEdge(JJ, ZJ) {
        var cJ, eJ, sJ;
        if (!this.root) return;
        let nJ = this.flashes.find((ZJ => null === ZJ.angle || null === JJ ? ZJ.angle === JJ : xJ(ZJ.angle, JJ) < .5));
        if (!nJ) {
          const ZJ = document.createElement("div");
          ZJ.className = "DamageFeedbackFlash";
          const cJ = ZJ.appendChild(document.createElement("div"));
          cJ.className = "DamageFeedbackFlashGlow", this.root.insertBefore(ZJ, this.arcLayer), nJ = {
            element: ZJ,
            glow: cJ,
            angle: JJ,
            level: 0,
            animation: null
          }, this.flashes.push(nJ)
        }
        const WJ = null === (cJ = nJ.animation) || void 0 === cJ || null === (eJ = cJ.effect) || void 0 === eJ ? void 0 : eJ.getComputedTiming().progress,
          PJ = null === WJ || void 0 === WJ ? 0 : nJ.level * (1 - WJ);
        nJ.level = Math.min(1, Math.max(ZJ, PJ + .6 * ZJ)), nJ.angle = JJ;
        const {
          x: FJ,
          y: hJ,
          rx: SJ,
          ry: RJ
        } = function(JJ, ZJ) {
          const cJ = window.innerWidth,
            eJ = window.innerHeight;
          if (null === JJ) return {
            x: cJ / 2,
            y: eJ / 2,
            rx: 0,
            ry: 0
          };
          const sJ = Math.sin(JJ),
            nJ = -Math.cos(JJ),
            WJ = cJ / 2 / Math.max(1e-6, Math.abs(sJ)),
            PJ = eJ / 2 / Math.max(1e-6, Math.abs(nJ)),
            xJ = Math.min(WJ, PJ),
            FJ = Math.round(cJ / 2 + sJ * xJ),
            iJ = Math.round(eJ / 2 + nJ * xJ),
            hJ = eJ / 100 * (.85 + .25 * ZJ),
            SJ = WJ <= PJ,
            RJ = Math.round((SJ ? 30 : 74) * hJ),
            CJ = Math.round((SJ ? 58 : 26) * hJ);
          return {
            x: FJ,
            y: iJ,
            rx: RJ,
            ry: CJ
          }
        }(JJ, nJ.level), {
          style: CJ
        } = nJ.glow;
        nJ.glow.classList.toggle("Everywhere", null === JJ), CJ.setProperty("--glowX", `${FJ}px`), CJ.setProperty("--glowY", `${hJ}px`), CJ.setProperty("--glowRx", `${SJ}px`), CJ.setProperty("--glowRy", `${RJ}px`), nJ.element.style.transformOrigin = `${FJ}px ${hJ}px`, null === (sJ = nJ.animation) || void 0 === sJ || sJ.cancel();
        const tJ = nJ.element.animate([{
          opacity: 0,
          scale: .82,
          easing: "cubic-bezier(0.2, 0.8, 0.3, 1)"
        }, {
          opacity: nJ.level,
          scale: 1,
          offset: .12,
          easing: "linear"
        }, {
          opacity: .8 * nJ.level,
          offset: .38,
          easing: "cubic-bezier(0.4, 0, 0.7, 1)"
        }, {
          opacity: 0,
          scale: .92
        }], {
          duration: 520 + 180 * nJ.level
        });
        nJ.animation = tJ;
        const gJ = nJ;
        tJ.onfinish = () => {
          gJ.animation === tJ && (gJ.element.remove(), iJ(this.flashes, gJ))
        }
      }
      clearHits() {
        for (const eJ of this.arcs) {
          var JJ, ZJ;
          null === (JJ = eJ.fade) || void 0 === JJ || JJ.cancel(), eJ.fade = null, null === (ZJ = eJ.pop) || void 0 === ZJ || ZJ.cancel(), eJ.element.remove()
        }
        this.arcs.length = 0;
        for (const eJ of this.flashes) {
          var cJ;
          null === (cJ = eJ.animation) || void 0 === cJ || cJ.cancel(), eJ.element.remove()
        }
        this.flashes.length = 0
      }
    }

    function xJ(JJ, ZJ) {
      return Math.abs(Math.atan2(Math.sin(JJ - ZJ), Math.cos(JJ - ZJ)))
    }

    function FJ(JJ) {
      return Math.max(0, Math.min(1, JJ))
    }

    function iJ(JJ, ZJ) {
      const cJ = JJ.indexOf(ZJ); - 1 !== cJ && JJ.splice(cJ, 1)
    }
  }
};
Object.freeze(modules);
for (const JJ in modules) Object.freeze(modules[JJ]);