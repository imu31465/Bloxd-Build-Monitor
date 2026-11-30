export const id = 288;
export const ids = [288];
export const modules = {
  41628: (CC, DC, lC) => {
    lC.d(DC, {
      c: () => aC
    });
    const oC = 1e3;

    function aC(CC, DC) {
      const lC = performance.now() + CC;
      return 0 !== DC && Math.abs(lC - DC) < oC ? DC : lC
    }
  },
  41837: (CC, DC, lC) => {
    lC.r(DC), lC.d(DC, {
      default: () => hl
    });
    var oC = lC(81);
    const aC = "shootingLobby",
      PC = {
        Red: "#fc6464",
        Blue: "#4f94f1"
      };

    function AC(CC, DC) {
      const lC = CC.reduce(((CC, DC) => CC + DC[5]), 0);
      return 0 === lC ? 0 === CC.length ? 0 : Math.round(100 / CC.length) : Math.round(CC[DC][5] / lC * 100)
    }
    var KC = lC(29),
      LC = lC(3597),
      vC = lC(41620),
      bC = lC(41611),
      cC = lC(1214),
      hC = lC.n(cC),
      kC = lC(2256),
      QC = lC(1581),
      rC = lC(1700),
      yC = lC(5584),
      iC = lC(6056),
      XC = lC(38770),
      RC = lC(1312),
      EC = lC(382),
      xC = lC(3468),
      nC = lC(1396),
      wC = lC(1431);
    const uC = "shootingOverlays:";

    function jC(CC, DC) {
      var lC;
      return "tdm" === DC && ZC(CC) ? PC[CC] : null !== (lC = (0, EC.rb)(CC)) && void 0 !== lC ? lC : "#ffffff"
    }

    function SC(CC, DC) {
      return {
        "--team": jC(CC, DC)
      }
    }
    const BC = {
        Red: `${uC}teamRed`,
        Blue: `${uC}teamBlue`
      },
      sC = {
        diamonds: `${uC}mutation_diamonds`,
        explosives: `${uC}mutation_explosives`,
        gungame: `${uC}mutation_gungame`
      };

    function ZC(CC) {
      return Object.hasOwn(PC, CC)
    }
    const UC = {
      normal: "streak",
      explosives: "streak",
      diamonds: "diamonds",
      gungame: "kills"
    };

    function TC(CC) {
      return UC[CC]
    }

    function dC() {
      const CC = (0, kC.g)("hiddenPlayerNames");
      return (0, oC.useCallback)((DC => "" === DC ? "" : (0, nC.f)(DC, CC)), [CC])
    }

    function MC(CC) {
      var DC;
      let {
        playerId: lC
      } = CC;
      const oC = null === (DC = (0, kC.g)("players").byId[lC]) || void 0 === DC ? void 0 : DC.cosmetics;
      return (0, wC.jsx)(xC.c, {
        cosmetics: null !== oC && void 0 !== oC ? oC : {}
      })
    }

    function IC(CC) {
      let {
        icon: DC,
        value: lC,
        label: oC,
        gold: aC = !1
      } = CC;
      return (0, wC.jsxs)("div", {
        className: "ShootingStat",
        children: [(0, wC.jsxs)("b", {
          className: hC()("FullyFancyText", {
            Gold: aC
          }),
          children: [DC && (0, wC.jsx)(QC.b, {
            name: DC
          }), lC]
        }), (0, wC.jsx)("span", {
          className: "SmallTextBold",
          children: oC
        })]
      })
    }
    var eC = lC(1644),
      qC = lC(41628);

    function tC(CC) {
      return `shooting:${CC}`
    }
    class FC {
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
      get(CC) {
        return this.slices[CC]
      }
      nc(CC, DC) {
        switch (CC) {
          case "shootingHud":
            return this.receiveHud(DC), !0;
          case aC: {
            const CC = DC;
            return this.set("lobby", {
              wire: CC,
              startsAt: "lobby" === CC[0] ? (0, qC.c)(CC[2], this.slices.lobby.startsAt) : 0
            }), !0
          }
          case "shootingRoundEnd": {
            const CC = DC;
            return this.set("roundEnd", {
              wire: CC,
              lobbyAt: "roundEnd" === CC[0] ? performance.now() + CC[17] : 0
            }), !0
          }
          case "shootingLeaderboard":
            return this.set("leaderboard", DC), !0;
          case "shootingKillfeed": {
            const CC = {
              seq: ++this.seq,
              at: performance.now(),
              wire: DC
            };
            return this.set("killfeed", [...this.slices.killfeed.slice(-11), CC]), !0
          }
          case "shootingEvent":
            return this.receiveEvent(DC), !0;
          default:
            return !1
        }
      }
      receiveHud(CC) {
        var DC;
        const lC = this.slices.hud,
          oC = (null === (DC = lC.wire) || void 0 === DC ? void 0 : DC[1]) === CC[1];
        lC.wire && !oC && (this.set("kill", null), this.set("tier", null), this.set("death", null)), this.set("hud", {
          wire: CC,
          endsAt: (0, qC.c)(CC[4], oC ? lC.endsAt : 0),
          spawnProtectionEndsAt: 0 === CC[13] ? 0 : (0, qC.c)(CC[13], lC.spawnProtectionEndsAt)
        })
      }
      receiveEvent(CC) {
        const DC = {
          seq: ++this.seq,
          at: performance.now()
        };
        switch (CC[0]) {
          case "kill":
            this.set("kill", {
              ...DC,
              wire: CC
            });
            break;
          case "tier":
            this.set("tier", {
              ...DC,
              wire: CC
            });
            break;
          case "death":
            this.set("death", {
              ...DC,
              wire: CC
            })
        }
      }
      set(CC, DC) {
        this.slices[CC] = DC, KC.h.zb(tC(CC), DC, !0)
      }
    }

    function JC(CC, DC) {
      return (0, eC.c)(tC(DC), (() => CC.get(DC)))
    }
    const OC = ["Red", "Blue"],
      VC = {
        streak: `${uC}scoreIs_streak`,
        diamonds: `${uC}scoreIs_diamonds`,
        kills: `${uC}scoreIs_kills`
      };

    function HC(CC) {
      var DC;
      let {
        store: lC,
        variation: oC
      } = CC;
      const {
        t: aC
      } = (0, RC.E)(), PC = JC(lC, "leaderboard"), AC = JC(lC, "hud"), [, KC = "lobby", , vC = "normal", , , bC = "", , , cC = null] = null !== (DC = AC.wire) && void 0 !== DC ? DC : [], iC = (0, XC.i)("match" === KC ? AC.endsAt : 0), EC = (0, kC.g)("players").localId, xC = "tdm" === oC, nC = "normal" === vC ? null : sC[vC], jC = "Blue" === bC ? [...OC].reverse() : OC, SC = CC => "tdm" !== (null === cC || void 0 === cC ? void 0 : cC[0]) ? 0 : "Red" === CC ? cC[1] : cC[2];
      return (0, wC.jsx)(yC.e, {
        close: LC.l,
        togglePointerLock: !1,
        className: "ShootingBoardOverlay",
        children: (0, wC.jsxs)("section", {
          className: hC()("ShootingBoard", {
            ShootingBoardFfa: !xC
          }),
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "shootingBoardTitle",
          children: [(0, wC.jsxs)("header", {
            className: "ShootingBoardHeader",
            children: [(0, wC.jsxs)("h2", {
              id: "shootingBoardTitle",
              className: "SmallTextBold",
              children: [(0, wC.jsx)(QC.b, {
                name: "list"
              }), aC(xC ? `${uC}teamDeathmatch` : `${uC}freeForAll`)]
            }), (0, wC.jsxs)("div", {
              className: "ShootingBoardMeta SmallTextBold",
              children: [nC && (0, wC.jsx)("span", {
                children: aC(nC)
              }), "match" === KC && (0, wC.jsxs)("span", {
                children: [(0, wC.jsx)(QC.b, {
                  name: "stopwatch"
                }), " ", (0, XC.d)(iC)]
              })]
            }), (0, wC.jsx)(rC.i, {
              className: "ShootingBoardClose",
              onClick: LC.l
            })]
          }), (0, wC.jsxs)("div", {
            className: "ShootingBoardColumns",
            children: [xC && jC.map((CC => (0, wC.jsx)(WC, {
              title: aC(BC[CC]),
              team: {
                id: CC,
                score: SC(CC),
                mine: CC === bC
              },
              rows: PC.filter((DC => DC[2] === CC)),
              localId: EC
            }, CC))), !xC && (0, wC.jsx)(WC, {
              title: aC(`${uC}players`),
              team: null,
              rows: PC,
              localId: EC
            })]
          }), (0, wC.jsxs)("footer", {
            className: "ShootingBoardFooter SmallTextBold",
            children: [(0, wC.jsx)("span", {
              children: aC(VC[TC(vC)])
            }), (0, wC.jsx)("span", {
              children: aC(`${uC}kdLegend`)
            })]
          })]
        })
      })
    }

    function WC(CC) {
      let {
        title: DC,
        team: lC,
        rows: oC,
        localId: aC
      } = CC;
      const {
        t: PC
      } = (0, RC.E)(), AC = dC(), KC = [{
        key: "name",
        header: (0, wC.jsxs)("span", {
          className: "ShootingBoardTeam",
          children: [(0, wC.jsxs)("span", {
            children: [DC, (null === lC || void 0 === lC ? void 0 : lC.mine) && (0, wC.jsxs)("span", {
              className: "ShootingBoardYou",
              children: [" \xb7 ", PC(`${uC}you`)]
            })]
          }), lC && (0, wC.jsx)("b", {
            children: lC.score
          })]
        })
      }, {
        key: "kills",
        header: (0, wC.jsx)("abbr", {
          title: PC(`${uC}kills`),
          children: PC(`${uC}killsShort`)
        })
      }, {
        key: "deaths",
        header: (0, wC.jsx)("abbr", {
          title: PC(`${uC}deaths`),
          children: PC(`${uC}deathsShort`)
        })
      }, {
        key: "score",
        header: PC(`${uC}score`)
      }];
      return (0, wC.jsx)("div", {
        className: "ShootingBoardColumn",
        style: lC ? SC(lC.id, "tdm") : void 0,
        children: (0, wC.jsx)(iC.c, {
          className: hC()("ShootingBoardTable", {
            Team: lC
          }),
          columns: KC,
          rows: oC,
          getRowKey: CC => CC[0],
          renderRow: (CC, DC) => {
            const [oC, PC, KC, LC, vC, bC, cC] = CC, kC = DC + 1;
            return (0, wC.jsxs)("tr", {
              className: hC()({
                Mine: oC === aC,
                Dead: !cC
              }),
              style: lC ? void 0 : SC(KC, "ffa"),
              children: [(0, wC.jsx)("td", {
                children: (0, wC.jsxs)("span", {
                  className: "ShootingBoardName",
                  children: [!lC && (0, wC.jsx)("span", {
                    className: hC()("ShootingBoardPlace", `Place${kC}`),
                    children: kC
                  }), (0, wC.jsx)(MC, {
                    playerId: oC
                  }), (0, wC.jsx)("span", {
                    className: "ShootingBoardNameText",
                    children: AC(PC)
                  })]
                })
              }), (0, wC.jsx)("td", {
                children: LC
              }), (0, wC.jsx)("td", {
                children: vC
              }), (0, wC.jsx)("td", {
                className: "ShootingBoardScore",
                children: bC
              })]
            })
          }
        })
      })
    }
    var mC = lC(38756),
      fC = lC(35967),
      GC = lC(22),
      gC = lC(3324),
      zC = lC(3200),
      YC = lC(3285),
      NC = lC(3221),
      pC = lC(3306),
      CD = lC(6051),
      DD = lC(2267),
      lD = lC(5593),
      oD = lC(3875),
      aD = lC(1692),
      PD = lC(1721),
      AD = lC(40654);
    const KD = "shooting:vote";
    class LD {
      constructor(CC, DC) {
        let lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new AD.b;
        this.zb = CC, this.sendCommand = DC, this.pacer = lC, this.view = {
          hidden: !1,
          pending: null
        }, this.unsent = !1, this.cardsKey = "", this.pendingTimer = null, this.unsubscribePacer = void 0, this.vote = CC => {
          this.unsent = !0, this.set({
            ...this.view,
            pending: CC
          }), this.flush()
        }, this.setHidden = CC => {
          this.set({
            ...this.view,
            hidden: CC
          })
        }, this.flush = () => {
          const CC = this.view.pending;
          this.unsent && null !== CC && this.pacer.tryStart() && (this.unsent = !1, this.sendCommand(`mapvote ${CC}`), this.clearPendingTimer(), this.pendingTimer = setTimeout((() => {
            this.pendingTimer = null, this.unsent || this.view.pending !== CC || this.set({
              ...this.view,
              pending: null
            })
          }), 5e3))
        }, this.unsubscribePacer = lC.subscribe(this.flush)
      }
      getView() {
        return this.view
      }
      onLobby(CC) {
        const DC = "lobby" === CC[0] ? CC[9] : [],
          lC = DC.map((CC => CC[0])).join("\n");
        if (lC !== this.cardsKey) return this.cardsKey = lC, this.unsent = !1, void this.set({
          hidden: !1,
          pending: null
        });
        const oC = this.view.pending;
        if (null === oC) return;
        const aC = DC.find((CC => CC[0] === oC));
        (!aC || aC[6] && !this.unsent) && (this.unsent = !1, this.set({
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
      set(CC) {
        this.view = CC, this.zb(CC)
      }
    }
    const vD = "ShootingVoteStripOpen";

    function bD(CC) {
      var DC, lC, aC, PC, KC;
      let {
        maps: LC,
        myVoteWeight: vC,
        votes: bC
      } = CC;
      const {
        t: cC
      } = (0, RC.E)(), kC = (0, zC.usePurchasesAllowed)(), yC = vC > 1, iC = !yC && kC && (0, YC.e)(Date.now()), XC = (0, aD.k)(KD, bC.getView()), {
        isTouchScreen: EC,
        openInGameMenuName: xC,
        openEverythingMenuName: nC
      } = (0, GC.n)(["isTouchScreen", "openInGameMenuName", "openEverythingMenuName"]), uC = null !== xC || null !== nC, jC = (0, oD.c)();
      (0, lD.c)(!0, !EC && !XC.hidden && !uC && !jC, "shootingVoteStrip", !0), (0, oC.useEffect)((() => {
        if (!XC.hidden && !EC) return document.body.classList.add(vD), () => {
          document.body.classList.remove(vD)
        }
      }), [XC.hidden, EC]);
      const SC = null !== (DC = null !== (lC = XC.pending) && void 0 !== lC ? lC : null === (aC = LC.find((CC => CC[6]))) || void 0 === aC ? void 0 : aC[0]) && void 0 !== DC ? DC : null,
        BC = null !== (PC = null === (KC = LC.find((CC => CC[0] === SC))) || void 0 === KC ? void 0 : KC[1]) && void 0 !== PC ? PC : null;
      return XC.hidden ? (0, wC.jsxs)("button", {
        type: "button",
        className: "ShootingVoteChip",
        "data-over-keys": "",
        ...(0, PD.f)((() => {
          bC.setHidden(!1)
        }), "pointerup"),
        children: [(0, wC.jsx)("span", {
          className: "ShootingVoteChipLabel",
          children: cC("shootingLobby:mapVote")
        }), (0, wC.jsx)("span", {
          className: "ShootingVoteChipVote",
          children: null !== BC && void 0 !== BC ? BC : cC("shootingLobby:notVoted")
        }), !EC && (0, wC.jsxs)("span", {
          className: "ShootingVoteChipShop",
          children: [cC("shootingLobby:voteInShop"), (0, wC.jsx)(DD.d, {
            noaAction: "OpenShop",
            padHidesKey: !0
          })]
        }), (0, wC.jsx)(QC.b, {
          name: "angle-up"
        })]
      }) : (0, wC.jsxs)("div", {
        className: hC()("ShootingVoteStrip", {
          Touch: EC
        }),
        "data-over-keys": "",
        children: [(0, wC.jsxs)("div", {
          className: "ShootingVoteHeader",
          children: [(0, wC.jsx)("span", {
            className: "ShootingVoteTitle",
            children: cC(EC && iC ? "shootingLobby:mapVote" : "shootingLobby:voteTitle")
          }), (0, wC.jsx)("span", {
            className: "ShootingVoteHint",
            children: cC("shootingLobby:voteHint")
          }), iC && (0, wC.jsxs)(rC.s, {
            className: "ShootingVoteHyper",
            touchPressOn: "pointerup",
            onClick: () => {
              (0, pC.m)("mapVotes", "hyperLimit")
            },
            children: [(0, wC.jsx)(NC.b, {}), cC(EC ? "shootingLobby:hyperUpsellShort" : "shootingLobby:hyperUpsell", {
              weight: gC.b
            })]
          }), (0, wC.jsxs)("button", {
            type: "button",
            className: "ShootingVoteHide",
            ...(0, PD.f)((() => {
              bC.setHidden(!0)
            }), "pointerup"),
            children: [cC("shootingLobby:hide"), (0, wC.jsx)(QC.b, {
              name: "angle-down"
            })]
          })]
        }), (0, wC.jsx)("div", {
          className: "ShootingVoteCards",
          children: LC.map(((CC, DC) => (0, wC.jsx)(cD, {
            map: CC,
            chance: AC(LC, DC),
            mine: SC === CC[0],
            doubleVote: yC,
            onVote: bC.vote,
            showHeads: !EC
          }, CC[0])))
        })]
      })
    }

    function cD(CC) {
      let {
        map: DC,
        chance: lC,
        mine: aC,
        doubleVote: PC,
        onVote: AC,
        showHeads: KC
      } = CC;
      const {
        t: LC
      } = (0, RC.E)(), [vC, bC, cC, kC, rC, , , yC, iC] = DC, [XC, EC] = (0, oC.useState)(!1);
      return (0, wC.jsxs)("button", {
        type: "button",
        className: hC()("ShootingMapCard", {
          Mine: aC
        }),
        "aria-pressed": aC,
        ...(0, PD.f)((() => {
          aC || AC(vC)
        }), "pointerup"),
        children: [(0, wC.jsxs)("div", {
          className: "ShootingMapCardImage",
          children: [null !== iC && (0, wC.jsx)(CD.d, {
            game: {
              schematicId: iC
            }
          }), null === iC && !XC && (0, wC.jsx)("img", {
            alt: "",
            src: `/textures/games/shooting/${cC}`,
            onError: () => {
              EC(!0)
            }
          }), rC && (0, wC.jsx)("span", {
            className: "ShootingMapCardNew",
            children: LC("shootingLobby:new")
          }), "normal" !== kC && (0, wC.jsx)("span", {
            className: "ShootingMapCardMutation",
            children: LC(sC[kC])
          }), aC && (0, wC.jsx)("span", {
            className: "ShootingMapCardCheck",
            children: (0, wC.jsx)(QC.b, {
              name: "check"
            })
          })]
        }), (0, wC.jsxs)("div", {
          className: "ShootingMapCardInfo",
          children: [(0, wC.jsx)("span", {
            className: "ShootingMapCardName",
            children: bC
          }), aC && PC && (0, wC.jsxs)("span", {
            className: "ShootingMapCardHyper",
            title: LC("shootingLobby:hyperVote", {
              weight: gC.b
            }),
            children: [(0, wC.jsx)(NC.b, {}), LC("shootingLobby:hyperVoteMark", {
              weight: gC.b
            })]
          }), (0, wC.jsxs)("span", {
            className: "ShootingMapCardVotes",
            children: [yC.length, (0, wC.jsx)(QC.b, {
              name: "user"
            })]
          })]
        }), (0, wC.jsx)("div", {
          className: "ShootingMapCardBar",
          children: (0, wC.jsx)("i", {
            style: {
              width: `${lC}%`
            }
          })
        }), (0, wC.jsxs)("div", {
          className: "ShootingMapCardFooter",
          children: [KC && (0, wC.jsx)(hD, {
            voters: yC
          }), (0, wC.jsx)("span", {
            className: "ShootingMapCardChance",
            children: LC("shootingLobby:chance", {
              percent: lC
            })
          })]
        })]
      })
    }

    function hD(CC) {
      let {
        voters: DC
      } = CC;
      const lC = (0, kC.g)("players");
      return (0, wC.jsx)("span", {
        className: "ShootingMapCardHeads",
        children: DC.slice(0, 8).map((CC => {
          var DC;
          return (null === (DC = lC.byId[CC]) || void 0 === DC ? void 0 : DC.cosmetics) && (0, wC.jsx)(MC, {
            playerId: CC
          }, CC)
        }))
      })
    }

    function kD(CC) {
      var DC;
      let {
        store: lC,
        votes: oC,
        variation: aC
      } = CC;
      const PC = JC(lC, "lobby"),
        AC = (0, kC.g)("localPlayerAlive"),
        KC = (0, kC.e)("connectedGame", (CC => CC.replay));
      if ("lobby" !== PC.wire[0] || KC) return null;
      const LC = PC.wire;
      return (0, wC.jsxs)(wC.Fragment, {
        children: [(0, wC.jsx)(QD, {
          wire: LC,
          startsAt: PC.startsAt,
          variation: aC
        }), AC && LC[9].length > 0 && (0, wC.jsx)(mC.f, {
          children: (0, wC.jsx)(bD, {
            maps: LC[9],
            myVoteWeight: null !== (DC = LC[10]) && void 0 !== DC ? DC : 1,
            votes: oC
          })
        })]
      })
    }
    const QD = (0, oC.memo)((function(CC) {
      let {
        wire: DC,
        startsAt: lC,
        variation: aC
      } = CC;
      const {
        t: PC
      } = (0, RC.E)(), [AC, KC] = (0, oC.useState)(null), [LC, vC] = (0, oC.useState)(null), bC = (0, fC.o)(AC, LC), [, cC, , hC, kC, rC, yC, iC, XC] = DC, {
        isTouchScreen: EC
      } = (0, GC.n)(["isTouchScreen"]);
      return (0, wC.jsx)("div", {
        ref: vC,
        className: "ShootingLobbyStatusContainer",
        style: null === bC ? void 0 : {
          top: bC
        },
        children: (0, wC.jsxs)("div", {
          ref: KC,
          className: "ShootingLobbyStatus",
          children: [(0, wC.jsx)(rD, {
            waiting: "waiting" === cC,
            startsAt: lC
          }), "tdm" === aC && (0, wC.jsxs)("div", {
            className: "ShootingLobbyTeams",
            children: [(0, wC.jsx)(yD, {
              team: "Blue",
              count: yC,
              cap: iC,
              mine: "Blue" === XC
            }), (0, wC.jsx)("span", {
              className: "ShootingLobbyTeamHint",
              children: PC(EC ? "shootingLobby:teamHintTouch" : "" === XC ? "shootingLobby:teamHintPick" : "shootingLobby:teamHintSwitch")
            }), (0, wC.jsx)(yD, {
              team: "Red",
              count: rC,
              cap: iC,
              mine: "Red" === XC
            })]
          }), "ffa" === aC && (0, wC.jsx)("div", {
            className: "ShootingLobbyTeams",
            children: (0, wC.jsxs)("span", {
              className: "ShootingLobbyPlayers",
              children: [(0, wC.jsx)(QC.b, {
                name: "user-group"
              }), PC("shootingLobby:players", {
                count: hC,
                max: kC
              })]
            })
          })]
        })
      })
    }));

    function rD(CC) {
      let {
        waiting: DC,
        startsAt: lC
      } = CC;
      const {
        t: oC
      } = (0, RC.E)(), aC = (0, XC.i)(DC ? 0 : lC);
      return (0, wC.jsxs)("div", {
        className: "ShootingLobbyCountdown",
        children: [DC && (0, wC.jsx)("span", {
          className: "ShootingLobbyCountdownLabel",
          children: oC("shootingLobby:waiting")
        }), !DC && (0, wC.jsxs)(wC.Fragment, {
          children: [(0, wC.jsx)("span", {
            className: "ShootingLobbyCountdownLabel",
            children: oC("shootingLobby:startingIn")
          }), (0, wC.jsx)("span", {
            className: hC()("ShootingLobbyCountdownTime", {
              Soon: aC < 10
            }),
            children: (0, XC.d)(aC)
          })]
        })]
      })
    }

    function yD(CC) {
      let {
        team: DC,
        count: lC,
        cap: oC,
        mine: aC
      } = CC;
      const {
        t: PC
      } = (0, RC.E)();
      return (0, wC.jsxs)("span", {
        className: hC()("ShootingLobbyTeam", {
          Mine: aC,
          Full: lC >= oC
        }),
        style: SC(DC, "tdm"),
        children: [PC(BC[DC]), (0, wC.jsx)("span", {
          className: "ShootingLobbyTeamCount",
          children: PC("shootingLobby:teamCount", {
            count: lC,
            cap: oC
          })
        })]
      })
    }
    var iD = lC(38683),
      XD = lC(2004),
      RD = lC(2203);
    const ED = "--cubeWarfareKillfeedOffset",
      xD = (0, oC.memo)((function(CC) {
        let {
          wire: DC,
          endsAt: lC,
          leaderboard: aC
        } = CC;
        const {
          t: PC
        } = (0, RC.E)(), {
          isTouchScreen: AC
        } = (0, GC.n)(["isTouchScreen"]), [KC, LC] = (0, oC.useState)(null), [vC, bC] = (0, oC.useState)(null), cC = (0, fC.o)(vC, KC, AC);
        ! function(CC, DC) {
          (0, oC.useLayoutEffect)((() => {
            if (!CC || null === DC) return;
            let lC = null;
            const oC = CC => {
                lC = CC, null === CC ? document.body.style.removeProperty(ED) : document.body.style.setProperty(ED, `${CC}px`)
              },
              aC = () => {
                var DC;
                const aC = document.querySelector(".InGameUi .Killfeed");
                if (!aC) return void oC(null);
                const PC = .3 * (0, XD.getRemInPx)(),
                  AC = aC.getBoundingClientRect().top - (null !== (DC = lC) && void 0 !== DC ? DC : PC);
                oC(Math.max(Math.ceil(PC), Math.ceil(CC.getBoundingClientRect().bottom + fC.e - AC)))
              },
              PC = new ResizeObserver(aC);
            PC.observe(CC);
            const AC = document.querySelector(`.InGameUi .${fC.j}`);
            return AC && PC.observe(AC), aC(), window.addEventListener("resize", aC), () => {
              PC.disconnect(), window.removeEventListener("resize", aC), oC(null)
            }
          }), [CC, DC])
        }(KC, cC);
        const [, , hC, kC, , QC, rC, yC, iC, XC, EC] = DC, xC = QC > 0 ? PC("cubeWarfareHud:firstTo", {
          target: QC
        }) : PC("cubeWarfareHud:timeLeft");
        return (0, wC.jsxs)("div", {
          ref: LC,
          className: "CubeWarfareScoreBarContainer",
          style: null === cC ? void 0 : {
            top: cC
          },
          children: [(0, wC.jsxs)("div", {
            ref: bC,
            className: "CubeWarfareScoreBar",
            children: ["tdm" === XC[0] && (0, wC.jsx)(wD, {
              myTeam: rC,
              redScore: XC[1],
              blueScore: XC[2],
              leaderboard: aC,
              target: "diamonds" === kC ? QC : 0,
              clock: (0, wC.jsx)(nD, {
                endsAt: lC,
                label: xC
              })
            }), "ffa" === XC[0] && (0, wC.jsx)(uD, {
              myTeam: rC,
              myScore: iC,
              myRank: XC[1],
              playerCount: XC[2],
              leader: XC[3],
              second: XC[4],
              spectating: yC,
              target: QC,
              clock: (0, wC.jsx)(nD, {
                endsAt: lC,
                label: xC
              })
            })]
          }), null !== EC && (0, wC.jsxs)("div", {
            className: "CubeWarfareScoreLine SmallTextBold",
            children: [(0, wC.jsx)("span", {
              children: PC("cubeWarfareHud:gungameKills", {
                kills: EC[0],
                target: QC
              })
            }), "" !== EC[2] && (0, wC.jsxs)(wC.Fragment, {
              children: [(0, wC.jsx)("span", {
                "aria-hidden": !0,
                children: "\xb7"
              }), (0, wC.jsx)("span", {
                children: PC("cubeWarfareHud:nextWeapon")
              }), (0, wC.jsx)("span", {
                className: "CubeWarfareScoreLineItem",
                children: (0, wC.jsx)(RD.c, {
                  itemName: EC[2],
                  amount: 0,
                  gunTransform: "none"
                })
              })]
            })]
          }), null === EC && "diamonds" === kC && (0, wC.jsxs)("div", {
            className: "CubeWarfareScoreLine SmallTextBold",
            children: [(0, wC.jsx)("span", {
              className: "CubeWarfareScoreLineItem",
              children: (0, wC.jsx)(RD.c, {
                itemName: "Diamond",
                amount: 0
              })
            }), (0, wC.jsx)("span", {
              children: PC("cubeWarfareHud:collectDiamonds")
            })]
          }), null === EC && "diamonds" !== kC && "tdm" === hC && !yC && (0, wC.jsxs)("div", {
            className: "CubeWarfareScoreLine SmallTextBold",
            children: [(0, wC.jsx)("span", {
              children: PC("cubeWarfareHud:yourScore")
            }), (0, wC.jsx)("b", {
              children: iC
            })]
          })]
        })
      }));

    function nD(CC) {
      let {
        endsAt: DC,
        label: lC
      } = CC;
      const oC = (0, XC.i)(DC);
      return (0, wC.jsxs)("div", {
        className: "CubeWarfareClock",
        children: [(0, wC.jsx)("div", {
          className: hC()("CubeWarfareClockTime", {
            Urgent: oC < 60
          }),
          children: (0, XC.d)(oC)
        }), (0, wC.jsx)("div", {
          className: "CubeWarfareClockLabel",
          children: lC
        })]
      })
    }

    function wD(CC) {
      const {
        t: DC
      } = (0, RC.E)(), lC = DC => CC.leaderboard.filter((CC => CC[2] === DC)), oC = {
        team: "Red",
        name: DC(BC.Red),
        score: CC.redScore,
        members: lC("Red")
      }, aC = {
        team: "Blue",
        name: DC(BC.Blue),
        score: CC.blueScore,
        members: lC("Blue")
      }, [PC, AC] = "Blue" === CC.myTeam ? [aC, oC] : [oC, aC], KC = (lC, oC) => (0, wC.jsxs)("div", {
        className: hC()("CubeWarfareSide", oC, `Team-${lC.team}`, {
          Mine: lC.team === CC.myTeam
        }),
        style: SC(lC.team, "tdm"),
        children: [lC.team === CC.myTeam && (0, wC.jsx)("span", {
          className: "CubeWarfareYouTag",
          children: DC("shootingOverlays:you")
        }), (0, wC.jsx)("div", {
          className: "CubeWarfareHeads",
          children: lC.members.map((CC => {
            let [DC, , , , , , lC] = CC;
            return (0, wC.jsx)("span", {
              className: hC()("CubeWarfareHead", {
                Dead: !lC
              }),
              children: (0, wC.jsx)(MC, {
                playerId: DC
              })
            }, DC)
          }))
        }), (0, wC.jsxs)("div", {
          className: "CubeWarfareSideText",
          children: [(0, wC.jsx)("div", {
            className: "CubeWarfareSideName",
            children: (0, wC.jsx)("span", {
              className: "CubeWarfareSideLabel",
              children: lC.name
            })
          }), (0, wC.jsx)("div", {
            className: "CubeWarfareSideScore SmallTextBold",
            children: lC.score
          })]
        }), (0, wC.jsx)(jD, {
          score: lC.score,
          target: CC.target
        })]
      });
      return (0, wC.jsxs)(wC.Fragment, {
        children: [KC(PC, "Left"), CC.clock, KC(AC, "Right")]
      })
    }

    function uD(CC) {
      var DC;
      const {
        t: lC
      } = (0, RC.E)(), oC = dC(), aC = null !== (DC = CC.second) && void 0 !== DC ? DC : CC.spectating || CC.playerCount > 1 ? CC.leader : null;
      return (0, wC.jsxs)(wC.Fragment, {
        children: [!CC.spectating && (0, wC.jsxs)("div", {
          className: hC()("CubeWarfareSide", "Left", "Mine", "Ffa"),
          style: {
            "--team": (0, EC.rb)(CC.myTeam)
          },
          children: [(0, wC.jsx)("span", {
            className: "CubeWarfareYouTag",
            children: lC("shootingOverlays:you")
          }), (0, wC.jsxs)("div", {
            className: "CubeWarfareSideText",
            children: [(0, wC.jsx)("div", {
              className: "CubeWarfareSideName",
              children: (0, wC.jsx)("span", {
                className: "CubeWarfareSideLabel",
                children: lC("cubeWarfareHud:rank", {
                  rank: CC.myRank
                })
              })
            }), (0, wC.jsx)("div", {
              className: "CubeWarfareSideScore SmallTextBold",
              children: CC.myScore
            })]
          }), (0, wC.jsx)(jD, {
            score: CC.myScore,
            target: CC.target
          })]
        }), CC.clock, null !== aC && (0, wC.jsxs)("div", {
          className: hC()("CubeWarfareSide", "Right", "Ffa"),
          children: [(0, wC.jsxs)("div", {
            className: "CubeWarfareSideText",
            children: [(0, wC.jsxs)("div", {
              className: "CubeWarfareSideName",
              children: [(0, wC.jsx)("span", {
                className: "CubeWarfareSideLabel",
                children: null !== CC.second ? lC("cubeWarfareHud:second") : lC("cubeWarfareHud:leader")
              }), (0, wC.jsx)("span", {
                className: "CubeWarfareSideWho",
                children: oC(aC[1])
              })]
            }), (0, wC.jsx)("div", {
              className: "CubeWarfareSideScore SmallTextBold",
              children: aC[2]
            })]
          }), (0, wC.jsx)(jD, {
            score: aC[2],
            target: CC.target
          })]
        })]
      })
    }

    function jD(CC) {
      let {
        score: DC,
        target: lC
      } = CC;
      return (0, wC.jsx)("div", {
        className: hC()("CubeWarfareStrip", {
          Progress: lC > 0
        }),
        children: lC > 0 && (0, wC.jsx)("i", {
          style: {
            transform: `scaleX(${Math.min(1,DC/lC)})`
          }
        })
      })
    }
    const SD = (0, oC.memo)((function(CC) {
      let {
        wire: DC
      } = CC;
      const {
        isTouchScreen: lC
      } = (0, GC.n)(["isTouchScreen"]);
      return lC ? (0, wC.jsx)("div", {
        className: "CubeWarfarePerkColumnTouch",
        children: (0, wC.jsx)(BD, {
          wire: DC,
          touch: !0
        })
      }) : (0, wC.jsx)(mC.f, {
        placement: "bottomLeft",
        children: (0, wC.jsx)(BD, {
          wire: DC
        })
      })
    }));

    function BD(CC) {
      let {
        wire: DC,
        touch: lC = !1
      } = CC;
      const {
        t: oC
      } = (0, RC.E)(), aC = DC[11], PC = DC[12], AC = PC.findIndex((CC => {
        let [, DC] = CC;
        return aC < DC
      }));
      return (0, wC.jsxs)("div", {
        className: "CubeWarfarePerkColumn",
        children: [(0, wC.jsxs)("div", {
          className: "CubeWarfarePerkPoints SmallTextBold",
          children: [(0, wC.jsx)(QC.b, {
            name: "crosshairs"
          }), aC]
        }), PC.map(((CC, DC) => {
          let [KC, LC, vC, bC, cC] = CC;
          const kC = aC >= LC,
            rC = 0 === DC ? 0 : PC[DC - 1][1],
            yC = kC ? 1 : DC === AC ? Math.max(0, (aC - rC) / (LC - rC)) : 0;
          return (0, wC.jsxs)("div", {
            className: hC()("CubeWarfarePerk", {
              Active: cC,
              Reached: kC,
              Next: DC === AC
            }),
            children: [(0, wC.jsxs)("div", {
              className: "CubeWarfarePerkTile",
              children: [!kC && (0, wC.jsx)("div", {
                className: "CubeWarfarePerkFill",
                style: {
                  transform: `scaleY(${yC})`
                }
              }), (0, wC.jsx)(QC.b, {
                name: bC || "lock"
              })]
            }), (0, wC.jsxs)("div", {
              className: "CubeWarfarePerkText SmallTextBold",
              children: [(0, wC.jsx)("span", {
                className: "CubeWarfarePerkName",
                children: vC || oC("cubeWarfareHud:tier", {
                  tier: KC
                })
              }), (0, wC.jsxs)("small", {
                children: [kC && oC(cC ? "cubeWarfareHud:active" : "cubeWarfareHud:noPerk"), !kC && !lC && oC("cubeWarfareHud:toGo", {
                  count: LC - aC
                }), !kC && lC && (0, wC.jsxs)(wC.Fragment, {
                  children: [(0, wC.jsx)(QC.b, {
                    name: "crosshairs"
                  }), " ", LC]
                })]
              })]
            })]
          }, KC)
        }))]
      })
    }

    function sD(CC) {
      const [, DC] = (0, oC.useReducer)((CC => CC + 1), 0);
      (0, oC.useEffect)((() => {
        const lC = CC - performance.now();
        if (0 === CC || lC <= 0) return;
        const oC = window.setTimeout(DC, lC);
        return () => {
          window.clearTimeout(oC)
        }
      }), [CC])
    }
    const ZD = ["", "", "cubeWarfareHud:doubleKill", "cubeWarfareHud:tripleKill", "cubeWarfareHud:quadKill", "cubeWarfareHud:rampage"];

    function UD(CC) {
      let {
        store: DC
      } = CC;
      const lC = ID(JC(DC, "kill"), 2500),
        oC = dC();
      return lC ? (0, wC.jsx)(dD, {
        victimName: oC(lC.wire[2]),
        headshot: lC.wire[4],
        killsThisLife: lC.wire[5],
        gold: lC.wire[6]
      }, lC.seq) : null
    }

    function TD(CC) {
      let {
        store: DC
      } = CC;
      const lC = ID(JC(DC, "tier"), 3500);
      return lC ? (0, wC.jsx)(MD, {
        tier: lC.wire[1],
        perk: lC.wire[2],
        icon: lC.wire[3]
      }, lC.seq) : null
    }

    function dD(CC) {
      let {
        victimName: DC,
        headshot: lC,
        killsThisLife: oC,
        gold: aC
      } = CC;
      const {
        t: PC
      } = (0, RC.E)(), AC = ZD[Math.min(oC, ZD.length - 1)];
      return (0, wC.jsxs)("div", {
        className: "CubeWarfareKillPop",
        children: [AC && (0, wC.jsx)("div", {
          className: "CubeWarfareMultiKill SmallTextBold",
          children: PC(AC)
        }), (0, wC.jsxs)("div", {
          className: "CubeWarfareKillLine SmallTextBold",
          children: [(0, wC.jsx)("span", {
            className: "CubeWarfareKillTag",
            children: PC("cubeWarfareHud:eliminated")
          }), (0, wC.jsx)("span", {
            className: "CubeWarfareKillName",
            children: DC
          })]
        }), (0, wC.jsxs)("div", {
          className: "CubeWarfareKillRewards",
          children: [aC > 0 && (0, wC.jsxs)("span", {
            className: "CubeWarfareReward Gold SmallTextBold",
            children: [`+${aC}`, (0, wC.jsx)(QC.b, {
              name: "coins",
              className: "CubeWarfareCoin"
            })]
          }), lC && (0, wC.jsxs)("span", {
            className: "CubeWarfareReward Headshot SmallTextBold",
            children: [(0, wC.jsx)(QC.b, {
              name: "crosshairs"
            }), PC("shootingOverlays:headshot")]
          })]
        })]
      })
    }

    function MD(CC) {
      let {
        tier: DC,
        perk: lC,
        icon: oC
      } = CC;
      const {
        t: aC
      } = (0, RC.E)();
      return (0, wC.jsxs)("div", {
        className: "CubeWarfareTierBanner",
        children: [(0, wC.jsx)("div", {
          className: "CubeWarfareTierIcon",
          children: (0, wC.jsx)(QC.b, {
            name: oC || "crosshairs"
          })
        }), (0, wC.jsxs)("div", {
          children: [(0, wC.jsx)("div", {
            className: "CubeWarfareTierTitle",
            children: aC("cubeWarfareHud:tierReached", {
              tier: DC
            })
          }), (0, wC.jsx)("div", {
            className: "CubeWarfareTierPerk SmallTextBold",
            children: lC ? aC("cubeWarfareHud:perkActive", {
              perk: lC
            }) : aC("cubeWarfareHud:noPerk")
          })]
        })]
      })
    }

    function ID(CC, DC) {
      return sD(CC ? CC.at + DC : 0), CC && performance.now() - CC.at < DC ? CC : null
    }
    var eD = lC(3564);

    function qD() {
      var CC, DC;
      const lC = null === (CC = (0, eD.h)("currencyAmounts")) || void 0 === CC || null === (DC = CC.gold) || void 0 === DC ? void 0 : DC.amount,
        [aC, PC] = (0, oC.useState)(0),
        AC = (0, oC.useRef)(lC);
      return (0, oC.useEffect)((() => {
        void 0 !== lC && void 0 !== AC.current && lC > AC.current && PC((CC => CC + 1)), AC.current = lC
      }), [lC]), void 0 === lC ? null : (0, wC.jsx)(mC.f, {
        placement: "statBars",
        children: (0, wC.jsxs)("div", {
          className: hC()("CubeWarfareWallet SmallTextBold", {
            Bump: aC > 0
          }),
          children: [(0, wC.jsx)(QC.b, {
            name: "coins",
            className: "CubeWarfareCoin"
          }), lC]
        }, aC)
      })
    }

    function tD(CC) {
      let {
        endsAt: DC
      } = CC;
      return 0 === DC ? null : (0, wC.jsx)(JD, {
        endsAt: DC
      }, DC)
    }

    function FD(CC) {
      let {
        endsAt: DC
      } = CC;
      return sD(DC), DC <= performance.now() ? null : (0, wC.jsx)("div", {
        className: "CubeWarfareProtectionEdge"
      })
    }

    function JD(CC) {
      let {
        endsAt: DC
      } = CC;
      const {
        t: lC
      } = (0, RC.E)(), [aC] = (0, oC.useState)((() => Math.max(0, DC - performance.now())));
      return sD(DC), DC <= performance.now() ? null : (0, wC.jsxs)("div", {
        className: "CubeWarfareProtection",
        children: [(0, wC.jsx)(QC.b, {
          name: "shield-halved",
          className: "CubeWarfareProtectionIcon"
        }), (0, wC.jsxs)("div", {
          className: "CubeWarfareProtectionText SmallTextBold",
          children: [lC("cubeWarfareHud:spawnProtected"), (0, wC.jsx)("small", {
            children: lC("cubeWarfareHud:spawnProtectedHint")
          })]
        }), (0, wC.jsx)("div", {
          className: "CubeWarfareProtectionDrain",
          style: {
            "--cubeWarfareDrainMs": `${aC}ms`
          }
        })]
      })
    }

    function OD(CC) {
      let {
        place: DC,
        hidden: lC = !1,
        children: oC
      } = CC;
      return "OverHotbar" !== DC ? (0, wC.jsx)("div", {
        className: hC()("CubeWarfareCentreSlot", DC, {
          Hidden: lC
        }),
        children: oC
      }) : (0, wC.jsx)(mC.f, {
        children: (0, wC.jsx)("div", {
          className: "CubeWarfareOverHotbar",
          children: (0, wC.jsx)("div", {
            className: "CubeWarfareCentreSlot OverHotbar",
            children: oC
          })
        })
      })
    }
    const VD = CC => {
      var DC;
      const lC = null === (DC = CC.attributes.customAttributes) || void 0 === DC ? void 0 : DC.shotsLeft;
      return "number" === typeof lC && CC.clipSize ? (0, wC.jsx)(HD, {
        item: CC,
        shotsLeft: lC,
        clipSize: CC.clipSize
      }) : null
    };

    function HD(CC) {
      let {
        item: DC,
        shotsLeft: lC,
        clipSize: aC
      } = CC;
      const {
        t: PC
      } = (0, RC.E)(), AC = function(CC, DC, lC) {
        const [aC, PC] = (0, oC.useState)(null), AC = (0, oC.useRef)(CC), KC = (0, oC.useRef)(0);
        return (0, aD.h)("middleScreenBarInitiate", (CC => {
          let {
            duration: lC
          } = CC;
          lC >= 400 && AC.current < DC && PC({
            key: ++KC.current,
            ms: lC
          })
        })), (0, aD.h)("middleScreenBarRemove", (() => {
          PC(null)
        })), (0, oC.useEffect)((() => {
          const DC = CC > AC.current;
          AC.current = CC, DC && PC(null)
        }), [CC]), (0, oC.useEffect)((() => {
          PC(null)
        }), [lC]), (0, oC.useEffect)((() => {
          if (!aC) return;
          const CC = window.setTimeout((() => {
            PC(null)
          }), aC.ms);
          return () => {
            window.clearTimeout(CC)
          }
        }), [aC]), aC
      }(lC, aC, DC.instance), KC = lC <= Math.ceil(.25 * aC);
      return (0, wC.jsx)(mC.f, {
        placement: "statBars",
        children: (0, wC.jsxs)("div", {
          className: hC()("CubeWarfareAmmo", {
            Low: KC,
            Reloading: null !== AC
          }),
          children: [null === AC && (0, wC.jsxs)(wC.Fragment, {
            children: [(0, wC.jsx)("span", {
              className: "CubeWarfareAmmoMag SmallTextBold",
              children: lC
            }), (0, wC.jsx)("span", {
              className: "CubeWarfareAmmoClip SmallTextBold",
              children: `/ ${aC}`
            })]
          }), null !== AC && (0, wC.jsxs)("span", {
            className: "CubeWarfareAmmoReloading SmallTextBold",
            children: [PC("cubeWarfareHud:reloading"), (0, wC.jsx)("i", {
              className: "CubeWarfareAmmoReloadBar",
              style: {
                "--cubeWarfareReloadMs": `${AC.ms}ms`
              }
            }, AC.key)]
          }), (0, wC.jsx)("span", {
            className: "CubeWarfareAmmoGun",
            children: (0, wC.jsx)(RD.c, {
              itemName: DC.name,
              amount: 0,
              gunTransform: "none"
            })
          }), KC && null === AC && (0, wC.jsx)(DD.d, {
            noaAction: "ReloadGun",
            className: "CubeWarfareAmmoKey",
            padHidesKey: !0
          })]
        })
      })
    }

    function WD(CC) {
      let {
        store: DC
      } = CC;
      const lC = JC(DC, "hud"),
        aC = JC(DC, "leaderboard"),
        PC = (0, kC.e)("connectedGame", (CC => CC.replay));
      ! function(CC) {
        (0, oC.useEffect)((() => {
          const DC = (0, iD.m)({
              headshot: (DC, lC) => {
                var oC;
                const aC = performance.now(),
                  PC = CC.get("killfeed").findLast((CC => {
                    let {
                      at: oC,
                      wire: PC
                    } = CC;
                    return PC[0] === DC && PC[1] === lC && aC - oC < 3e3
                  }));
                return null !== (oC = null === PC || void 0 === PC ? void 0 : PC.wire[3]) && void 0 !== oC && oC
              },
              streakLabel: CC => `\xd7${CC}`
            }),
            lC = (0, iD.j)(VD);
          return () => {
            DC(), lC()
          }
        }), [CC])
      }(DC);
      const AC = lC.wire;
      if (!AC || "match" !== AC[1] || PC) return null;
      const KC = !AC[7];
      return (0, wC.jsxs)("div", {
        className: "CubeWarfareHud",
        children: [(0, wC.jsx)(xD, {
          wire: AC,
          endsAt: lC.endsAt,
          leaderboard: aC
        }), KC && (0, wC.jsxs)(wC.Fragment, {
          children: [(0, wC.jsx)(SD, {
            wire: AC
          }), (0, wC.jsx)(mD, {
            store: DC,
            protectionEndsAt: lC.spawnProtectionEndsAt
          }), (0, wC.jsx)(qD, {}), (0, wC.jsx)(FD, {
            endsAt: lC.spawnProtectionEndsAt
          })]
        })]
      })
    }

    function mD(CC) {
      let {
        store: DC,
        protectionEndsAt: lC
      } = CC;
      const {
        isTouchScreen: oC
      } = (0, GC.n)(["isTouchScreen"]), aC = (0, aD.k)("aimingOverlay", "none"), PC = (0, wC.jsx)(tD, {
        endsAt: lC
      }), AC = (0, wC.jsx)(TD, {
        store: DC
      }), KC = (0, wC.jsx)(UD, {
        store: DC
      });
      if (!oC) return (0, wC.jsxs)(OD, {
        place: "OverHotbar",
        children: [PC, AC, KC]
      });
      const LC = "sniper" === aC;
      return (0, wC.jsxs)(wC.Fragment, {
        children: [(0, wC.jsxs)(OD, {
          place: "AboveCrosshair",
          hidden: LC,
          children: [PC, KC]
        }), (0, wC.jsx)(OD, {
          place: "BelowCrosshair",
          hidden: LC,
          children: AC
        })]
      })
    }
    var fD = lC(368);
    const GD = 2 * Math.PI * 19;

    function gD(CC) {
      var DC, lC;
      let {
        store: aC,
        variation: PC,
        state: AC
      } = CC;
      const {
        t: KC
      } = (0, RC.E)(), LC = JC(aC, "death"), vC = JC(aC, "leaderboard"), bC = dC(), cC = (0, oC.useRef)(performance.now()), hC = (0, oC.useRef)(AC.alive);
      !AC.alive && hC.current && (cC.current = performance.now()), hC.current = AC.alive;
      const kC = (0, oC.useRef)(null);
      LC && LC.at >= cC.current - 3e3 && (kC.current = {
        diedAt: cC.current,
        wire: LC.wire
      });
      const yC = (null === (DC = kC.current) || void 0 === DC ? void 0 : DC.diedAt) === cC.current ? kC.current.wire : null,
        [, iC, XC, EC, xC, nC, SC, BC, sC] = null !== yC && void 0 !== yC ? yC : [],
        ZC = "player" === iC && "" !== XC,
        UC = null === (lC = vC.find((CC => CC[0] === XC))) || void 0 === lC ? void 0 : lC[2];
      return (0, wC.jsxs)("div", {
        className: "ShootingDeathCard",
        style: {
          "--killer": ZC && UC ? jC(UC, PC) : void 0
        },
        children: [(0, wC.jsxs)("div", {
          className: "ShootingDeathKiller",
          children: [ZC && (0, wC.jsx)("div", {
            className: "ShootingDeathHead",
            children: (0, wC.jsx)(MC, {
              playerId: XC
            })
          }), !ZC && (0, wC.jsx)("div", {
            className: "ShootingDeathHead ShootingDeathSkull",
            children: (0, wC.jsx)(QC.b, {
              name: "skull"
            })
          }), (0, wC.jsxs)("div", {
            className: "ShootingDeathWho",
            children: [ZC && (0, wC.jsxs)(wC.Fragment, {
              children: [(0, wC.jsx)("div", {
                className: "ShootingDeathEyebrow SmallTextBold",
                children: KC(`${uC}killedBy`)
              }), (0, wC.jsx)("div", {
                className: "ShootingDeathName FullyFancyText",
                children: bC(null !== EC && void 0 !== EC ? EC : "")
              })]
            }), !ZC && (0, wC.jsx)("div", {
              className: "ShootingDeathName FullyFancyText",
              children: KC(zD(iC))
            }), xC && (0, wC.jsxs)("div", {
              className: "ShootingDeathWeapon SmallTextBold",
              children: [(0, wC.jsx)("span", {
                className: "ShootingDeathGun",
                children: (0, wC.jsx)(RD.c, {
                  itemName: xC,
                  amount: 0,
                  gunTransform: "none"
                })
              }), (0, wC.jsx)("span", {
                children: xC
              }), nC && (0, wC.jsxs)("span", {
                className: "ShootingDeathHeadshot",
                children: [(0, wC.jsx)(QC.b, {
                  name: "crosshairs"
                }), " ", KC(`${uC}headshot`)]
              })]
            })]
          }), (0, wC.jsx)(YD, {
            secondsLeft: AC.secondsLeft,
            totalSeconds: AC.totalSeconds,
            alive: AC.alive
          })]
        }), yC && (0, wC.jsxs)("div", {
          className: "ShootingDeathLife",
          children: [(0, wC.jsx)(IC, {
            value: String(SC),
            label: KC(`${uC}killsThisLife`)
          }), (0, wC.jsx)(IC, {
            icon: "crosshairs",
            value: String(BC),
            label: KC(`${uC}streakPoints`)
          }), (0, wC.jsx)(IC, {
            icon: "coins",
            value: `+${sC}`,
            label: KC(`${uC}goldEarned`),
            gold: !0
          })]
        }), (0, wC.jsxs)("div", {
          className: "ShootingDeathActions",
          children: [(0, wC.jsx)(rC.f, {
            className: "ShootingDeathLoadout",
            onClick: () => {
              GC.e.set({
                openEverythingMenuName: fD.n.SHOP
              })
            },
            touchPressOn: "pointerup",
            children: (0, wC.jsxs)("span", {
              className: "ShootingDeathLoadoutText",
              children: [KC(`${uC}changeLoadout`), (0, wC.jsx)(DD.d, {
                noaAction: "OpenShop",
                padHidesKey: !0
              })]
            })
          }), (0, wC.jsx)("div", {
            className: "ShootingDeathStatus FullyFancyText",
            children: AC.status
          })]
        })]
      })
    }

    function zD(CC) {
      switch (CC) {
        case "self":
          return `${uC}diedSelf`;
        case "void":
          return `${uC}diedVoid`;
        default:
          return "respawnPage:youDied"
      }
    }

    function YD(CC) {
      let {
        secondsLeft: DC,
        totalSeconds: lC,
        alive: oC
      } = CC;
      const aC = oC || DC <= 0,
        PC = lC > 0 ? Math.min(1, DC / lC) : 0;
      return (0, wC.jsxs)("div", {
        className: "ShootingDeathRing",
        children: [(0, wC.jsxs)("svg", {
          viewBox: "0 0 44 44",
          children: [(0, wC.jsx)("circle", {
            className: "ShootingDeathRingTrack",
            cx: "22",
            cy: "22",
            r: 19
          }), (0, wC.jsx)("circle", {
            className: "ShootingDeathRingFill",
            cx: "22",
            cy: "22",
            r: 19,
            strokeDasharray: GD,
            strokeDashoffset: GD * (1 - (aC ? 0 : PC))
          })]
        }), (0, wC.jsxs)("b", {
          className: "FullyFancyText",
          children: [aC && (0, wC.jsx)(QC.b, {
            name: "check"
          }), !aC && DC]
        })]
      })
    }
    const ND = [1, 0, 2],
      pD = [`${uC}place1`, `${uC}place2`, `${uC}place3`],
      Cl = [`${uC}place1Short`, `${uC}place2Short`, `${uC}place3Short`],
      Dl = {
        streak: `${uC}reasonTimeUp_streak`,
        diamonds: `${uC}reasonTimeUp_diamonds`,
        kills: `${uC}reasonTimeUp_kills`
      },
      ll = {
        streak: null,
        diamonds: `${uC}reasonTarget_diamonds`,
        kills: `${uC}reasonTarget_kills`
      };

    function ol(CC) {
      let {
        store: DC
      } = CC;
      const lC = JC(DC, "roundEnd"),
        oC = JC(DC, "hud").wire,
        aC = (0, kC.g)("localPlayerAlive"),
        PC = (0, XC.i)(lC.lobbyAt),
        AC = (0, kC.e)("connectedGame", (CC => CC.replay));
      return "roundEnd" !== lC.wire[0] || !oC || !aC || PC <= 0 || AC ? null : (0, wC.jsx)(al, {
        wire: lC.wire,
        hud: oC,
        lobbyAt: lC.lobbyAt,
        secondsLeft: PC
      }, lC.lobbyAt)
    }
    const al = (0, oC.memo)((function(CC) {
      let {
        wire: DC,
        hud: lC,
        lobbyAt: aC,
        secondsLeft: PC
      } = CC;
      const {
        t: AC
      } = (0, RC.E)(), [KC] = (0, oC.useState)((() => Math.max(0, aC - performance.now()))), LC = dC(), [, vC, bC, cC, , kC, QC, rC, yC, iC, , XC, EC, xC, nC, jC, sC, ZC] = DC, [, , UC, MC, , eC, qC, tC] = lC, FC = "tdm" === UC, JC = CC => CC === qC ? AC(`${uC}teamYours`, {
        team: AC(BC[CC])
      }) : AC(BC[CC]);
      return (0, wC.jsxs)("div", {
        className: hC()("ShootingResults", "win" === vC ? "Won" : "Lost"),
        style: {
          "--lobbyMs": `${ZC}ms`,
          "--lobbyElapsedMs": `${Math.max(0,ZC-KC)}ms`
        },
        children: [(0, wC.jsx)("div", {
          className: "ShootingResultsTitle FullyFancyText",
          children: Pl(AC, DC, FC, tC, LC)
        }), (0, wC.jsxs)("div", {
          className: "ShootingResultsScore FullyFancyText",
          children: [FC && (0, wC.jsxs)(wC.Fragment, {
            children: [(0, wC.jsx)("span", {
              className: "ShootingResultsTeam",
              children: JC("Red")
            }), (0, wC.jsx)("b", {
              style: SC("Red", "tdm"),
              children: rC
            }), (0, wC.jsx)("span", {
              className: "ShootingResultsDash",
              children: "\u2013"
            }), (0, wC.jsx)("b", {
              style: SC("Blue", "tdm"),
              children: yC
            }), (0, wC.jsx)("span", {
              className: "ShootingResultsTeam",
              children: JC("Blue")
            })]
          }), !FC && ("win" === vC || "" !== kC) && (0, wC.jsxs)(wC.Fragment, {
            children: [(0, wC.jsx)("span", {
              className: "ShootingResultsTeam",
              children: "win" === vC ? AC(`${uC}youWonWith`) : AC(`${uC}playerWonWith`, {
                name: LC(kC)
              })
            }), (0, wC.jsx)("b", {
              style: SC(cC, "ffa"),
              children: iC
            })]
          })]
        }), (0, wC.jsx)("div", {
          className: "ShootingResultsWhy SmallTextBold",
          children: Al(AC, QC, FC, TC(MC), eC)
        }), XC.length > 0 && (0, wC.jsx)("div", {
          className: "ShootingResultsPodium",
          children: ND.filter((CC => CC < XC.length)).map((CC => (0, wC.jsx)(Kl, {
            entry: XC[CC],
            place: CC,
            mvp: XC[CC][0] === EC,
            tdm: FC
          }, CC)))
        }), !tC && (0, wC.jsxs)("div", {
          className: "ShootingResultsYou",
          children: [(0, wC.jsx)(IC, {
            value: String(xC),
            label: AC(`${uC}kills`)
          }), (0, wC.jsx)(IC, {
            value: String(nC),
            label: AC(`${uC}deaths`)
          }), (0, wC.jsx)(IC, {
            icon: "crosshairs",
            value: String(jC),
            label: AC(`${uC}bestStreak`)
          }), (0, wC.jsx)(IC, {
            icon: "coins",
            value: `+${sC}`,
            label: AC(`${uC}goldEarned`),
            gold: !0
          })]
        }), (0, wC.jsxs)("div", {
          className: "ShootingResultsNext SmallTextBold",
          children: [(0, wC.jsx)("span", {
            children: AC(`${uC}backToLobby`, {
              seconds: String(PC)
            })
          }), (0, wC.jsx)("span", {
            className: "ShootingResultsBar",
            children: (0, wC.jsx)("i", {})
          })]
        })]
      })
    }));

    function Pl(CC, DC, lC, oC, aC) {
      const [, PC, AC, KC, , LC] = DC;
      return oC && lC ? CC(`${uC}teamWins`, {
        team: ZC(KC) ? CC(BC[KC]) : KC
      }) : oC ? "" === LC ? CC(`${uC}matchOver`) : CC(`${uC}playerWins`, {
        name: aC(LC)
      }) : "win" === PC ? CC(`${uC}victory`) : lC || 0 === AC ? CC(`${uC}defeat`) : AC <= pD.length ? CC(pD[AC - 1]) : CC(`${uC}placeNth`, {
        place: String(AC)
      })
    }

    function Al(CC, DC, lC, oC, aC) {
      switch (DC) {
        case "timeUp":
          return CC(Dl[oC]);
        case "target": {
          const DC = ll[oC];
          return DC && aC > 0 ? CC(DC, {
            target: String(aC)
          }) : CC(`${uC}reasonTarget`)
        }
        case "lastTeam":
          return CC(lC ? `${uC}reasonLastTeam` : `${uC}reasonLastPlayer`)
      }
    }

    function Kl(CC) {
      let {
        entry: DC,
        place: lC,
        mvp: oC,
        tdm: aC
      } = CC;
      const {
        t: PC
      } = (0, RC.E)(), AC = dC(), [KC, LC, vC, bC, cC] = DC, rC = (0, kC.g)("players").localId;
      return (0, wC.jsxs)("div", {
        className: hC()("ShootingPodiumCard", `Place${lC+1}`, {
          Mvp: oC,
          Mine: KC === rC,
          Team: aC
        }),
        style: aC ? SC(vC, "tdm") : void 0,
        children: [oC && (0, wC.jsx)("span", {
          className: "ShootingPodiumCrown",
          children: (0, wC.jsx)(QC.b, {
            name: "crown"
          })
        }), (0, wC.jsx)("div", {
          className: "ShootingPodiumHead",
          children: (0, wC.jsx)(MC, {
            playerId: KC
          })
        }), (0, wC.jsxs)("div", {
          className: "ShootingPodiumPlace SmallTextBold",
          children: [PC(Cl[lC]), oC && ` \xb7 ${PC(`${uC}mvp`)}`]
        }), (0, wC.jsx)("div", {
          className: "ShootingPodiumName SmallTextBold",
          children: AC(LC)
        }), (0, wC.jsx)("div", {
          className: "ShootingPodiumStats SmallTextBold",
          children: PC(`${uC}podiumStats`, {
            kills: String(bC),
            score: String(cC)
          })
        })]
      })
    }

    function Ll(CC) {
      var DC, lC;
      let {
        store: aC,
        variation: PC
      } = CC;
      const AC = "lobby" !== (null !== (DC = null === (lC = JC(aC, "hud").wire) || void 0 === lC ? void 0 : lC[1]) && void 0 !== DC ? DC : "lobby");
      return (0, oC.useEffect)((() => {
        if (!AC) return;
        const CC = (0, LC.z)(LC.x);
        return () => {
          CC(), (0, LC.k)()
        }
      }), [AC]), (0, oC.useEffect)((() => (0, LC.E)((CC => (0, wC.jsx)(gD, {
        store: aC,
        variation: PC,
        state: CC
      })))), [aC, PC]), (0, wC.jsx)(ol, {
        store: aC
      })
    }

    function vl(CC) {
      return (0, wC.jsxs)(wC.Fragment, {
        children: [(0, wC.jsx)(WD, {
          ...CC
        }), (0, wC.jsx)(Ll, {
          ...CC
        }), (0, wC.jsx)(kD, {
          ...CC
        })]
      })
    }
    const bl = "CubeWarfareUi",
      cl = "CubeWarfareFfa",
      hl = function(CC, DC, lC, PC) {
        let {
          localPlayerId: AC
        } = PC;
        const cC = new FC,
          hC = "tdm" === lC ? "tdm" : "ffa";
        let kC = null,
          QC = null,
          rC = null;
        return {
          onCreate: CC => {
            document.body.classList.add(bl), document.body.classList.toggle(cl, "ffa" === hC), QC = new bC.c(CC, AC), rC = new LD((CC => {
              KC.h.zb(KD, CC, !0)
            }), (DC => {
              CC.sendCommand(DC)
            })), kC = (0, LC.I)((0, oC.createElement)(oC.Fragment, null, (0, oC.createElement)(vC.c, {
              controller: QC
            }), (0, oC.createElement)(vl, {
              store: cC,
              votes: rC,
              variation: hC
            })), {
              content: (0, oC.createElement)(HC, {
                store: cC,
                variation: hC
              })
            })
          },
          onClose: () => {
            var CC, DC, lC;
            document.body.classList.remove(bl, cl), null === (CC = kC) || void 0 === CC || CC(), kC = null, null === (DC = QC) || void 0 === DC || DC.dispose(), QC = null, null === (lC = rC) || void 0 === lC || lC.dispose(), rC = null
          },
          onAfterRender: (CC, DC) => {
            var lC;
            null === (lC = QC) || void 0 === lC || lC.frame(DC.cameraHeading)
          },
          onReceivedMessageFromServer: (CC, DC) => {
            var lC;
            (cC.nc(CC, DC), CC === aC) && (null === (lC = rC) || void 0 === lC || lC.onLobby(cC.get("lobby").wire))
          }
        }
      }
  },
  41620: (CC, DC, lC) => {
    lC.d(DC, {
      c: () => PC
    });
    var oC = lC(81),
      aC = lC(1431);
    const PC = (0, oC.memo)((function(CC) {
      let {
        controller: DC
      } = CC;
      return (0, aC.jsxs)("div", {
        className: "DamageFeedback",
        ref: DC.bindElement,
        children: [(0, aC.jsx)("div", {
          className: "DamageFeedbackLow",
          children: (0, aC.jsx)("div", {
            className: "DamageFeedbackShade"
          })
        }), (0, aC.jsx)("div", {
          className: "DamageFeedbackArcs"
        })]
      })
    }))
  },
  41611: (CC, DC, lC) => {
    lC.d(DC, {
      c: () => KC
    });
    var oC = lC(29);
    const aC = "DamageFeedbackArcsShown",
      PC = .45,
      AC = .2;
    class KC {
      constructor(CC, DC) {
        let {
          arcs: lC = !0,
          edgeGlow: aC = !0,
          lowHealthShade: PC = !0,
          enabled: AC = !0
        } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        this.api = CC, this.localPlayerId = DC, this.root = null, this.lowLayer = null, this.arcLayer = null, this.arcs = [], this.flashes = [], this.lastHealthPool = null, this.lastDrop = {
          frac: 0,
          at: -1 / 0
        }, this.maxHealth = null, this.ka = 1, this.dead = !1, this.enabled = void 0, this.parts = void 0, this.cameraHeading = 0, this.token = void 0, this.readHealth = NaN, this.readShield = NaN, this.readMaxHealth = NaN, this.bindElement = CC => {
          var DC, lC;
          this.clearHits(), this.root = CC, this.lowLayer = null !== (DC = null === CC || void 0 === CC ? void 0 : CC.querySelector(".DamageFeedbackLow")) && void 0 !== DC ? DC : null, this.arcLayer = null !== (lC = null === CC || void 0 === CC ? void 0 : CC.querySelector(".DamageFeedbackArcs")) && void 0 !== lC ? lC : null, this.showRoot(), this.drawLow()
        }, this.parts = {
          arcs: lC,
          edgeGlow: aC,
          lowHealthShade: PC
        }, this.enabled = AC, this.token = oC.h.subscribe("damagedByOtherPlayer", (CC => {
          let {
            direction: DC,
            ca: lC
          } = CC;
          this.onHurt(DC, lC)
        })), this.syncHealth(), this.showCustomDamage()
      }
      fn(CC) {
        CC !== this.enabled && (this.enabled = CC, this.showCustomDamage(), CC || this.clearHits(), this.showRoot())
      }
      frame(CC) {
        this.syncHealth(), this.cameraHeading = CC;
        for (const DC of this.arcs) this.drawArcAngle(DC)
      }
      dispose() {
        oC.h.unsubscribe(this.token), this.clearHits(), document.body.classList.remove(aC)
      }
      showCustomDamage() {
        document.body.classList.toggle(aC, this.enabled && this.parts.arcs)
      }
      showRoot() {
        this.root && (this.root.style.display = this.enabled ? "" : "none")
      }
      syncHealth() {
        const CC = this.api.getClientOption(this.localPlayerId, "_health"),
          DC = this.api.getClientOption(this.localPlayerId, "_shield"),
          lC = this.api.getClientOption(this.localPlayerId, "_totalMaxHealth");
        if (Object.is(CC, this.readHealth) && Object.is(DC, this.readShield) && Object.is(lC, this.readMaxHealth)) return;
        if (this.readHealth = CC, this.readShield = DC, this.readMaxHealth = lC, null === CC || void 0 === CC || !lC) return this.lastHealthPool = null, this.maxHealth = null, this.ka = 1, this.dead = !1, void this.drawLow();
        const oC = CC + (null !== DC && void 0 !== DC ? DC : 0);
        if (null !== this.lastHealthPool && oC < this.lastHealthPool) {
          const CC = performance.now(),
            DC = (this.lastHealthPool - oC) / lC;
          this.lastDrop = CC - this.lastDrop.at < 300 ? {
            frac: this.lastDrop.frac + DC,
            at: this.lastDrop.at
          } : {
            frac: DC,
            at: CC
          }
        }
        this.dead = CC <= 0, this.dead && this.clearHits(), this.lastHealthPool = oC, this.maxHealth = lC, this.ka = CC > 0 ? CC / lC : 1, this.drawLow()
      }
      onHurt(CC, DC) {
        if (this.syncHealth(), this.dead || !this.enabled) return;
        const lC = Math.min(1, this.takeDamageFrac(DC) / .3);
        null !== CC && this.parts.arcs && this.showArc(CC, lC), this.parts.edgeGlow && this.flashEdge(null === CC ? null : CC - this.cameraHeading, .4 + .6 * lC)
      }
      takeDamageFrac(CC) {
        if (void 0 !== CC && this.maxHealth) return CC / this.maxHealth;
        if (performance.now() - this.lastDrop.at >= 300) return .12;
        const {
          frac: DC
        } = this.lastDrop;
        return this.lastDrop = {
          frac: 0,
          at: -1 / 0
        }, DC
      }
      drawLow() {
        if (!this.lowLayer || !this.parts.lowHealthShade) return;
        const CC = vC((PC - this.ka) / .25),
          DC = vC((AC - this.ka) / .15000000000000002),
          lC = this.ka < PC;
        this.lowLayer.classList.toggle("Active", lC), this.lowLayer.classList.toggle("Critical", this.ka < AC), this.lowLayer.style.opacity = String(lC ? .55 + .3 * CC + .15 * DC : 0)
      }
      showArc(CC, DC) {
        var lC, oC;
        if (!this.arcLayer) return;
        let aC = this.arcs.find((DC => LC(DC.direction, CC) < .6));
        if (!aC) {
          const DC = document.createElement("div");
          DC.className = "DamageFeedbackArc", DC.appendChild(document.createElement("div")).className = "DamageFeedbackArcBand", this.arcLayer.appendChild(DC), aC = {
            element: DC,
            direction: CC,
            drawnAngle: null,
            fade: null,
            pop: null
          }, this.arcs.push(aC)
        }
        aC.direction = CC, this.drawArcAngle(aC);
        const PC = aC.fade ? Number(getComputedStyle(aC.element).opacity) : 0;
        null === (lC = aC.fade) || void 0 === lC || lC.cancel(), null === (oC = aC.pop) || void 0 === oC || oC.cancel(), aC.element.style.opacity = "1";
        const AC = aC.element.animate([{
          opacity: PC
        }, {
          opacity: 1
        }], 144);
        aC.fade = AC, aC.pop = aC.element.animate([{
          scale: 1.1 + (1.16 - 1.1) * DC
        }, {
          scale: 1
        }], {
          duration: 160,
          easing: "cubic-bezier(0.2, 0.7, 0.3, 1)"
        });
        const KC = aC;
        AC.onfinish = () => {
          if (KC.fade !== AC) return;
          const CC = KC.element.animate([{
            opacity: 1
          }, {
            opacity: 0
          }], {
            delay: 936,
            duration: 864,
            easing: "cubic-bezier(0.4, 0, 0.7, 1)",
            fill: "forwards"
          });
          CC.startTime = AC.startTime, KC.fade = CC, CC.onfinish = () => {
            KC.fade === CC && (KC.element.remove(), bC(this.arcs, KC))
          }
        }
      }
      drawArcAngle(CC) {
        const DC = CC.direction - this.cameraHeading;
        (null === CC.drawnAngle || Math.abs(DC - CC.drawnAngle) > .005) && (CC.drawnAngle = DC, CC.element.style.rotate = `${DC}rad`)
      }
      flashEdge(CC, DC) {
        var lC, oC, aC;
        if (!this.root) return;
        let PC = this.flashes.find((DC => null === DC.angle || null === CC ? DC.angle === CC : LC(DC.angle, CC) < .5));
        if (!PC) {
          const DC = document.createElement("div");
          DC.className = "DamageFeedbackFlash";
          const lC = DC.appendChild(document.createElement("div"));
          lC.className = "DamageFeedbackFlashGlow", this.root.insertBefore(DC, this.arcLayer), PC = {
            element: DC,
            glow: lC,
            angle: CC,
            level: 0,
            animation: null
          }, this.flashes.push(PC)
        }
        const AC = null === (lC = PC.animation) || void 0 === lC || null === (oC = lC.effect) || void 0 === oC ? void 0 : oC.getComputedTiming().progress,
          KC = null === AC || void 0 === AC ? 0 : PC.level * (1 - AC);
        PC.level = Math.min(1, Math.max(DC, KC + .6 * DC)), PC.angle = CC;
        const {
          x: vC,
          y: cC,
          rx: hC,
          ry: kC
        } = function(CC, DC) {
          const lC = window.innerWidth,
            oC = window.innerHeight;
          if (null === CC) return {
            x: lC / 2,
            y: oC / 2,
            rx: 0,
            ry: 0
          };
          const aC = Math.sin(CC),
            PC = -Math.cos(CC),
            AC = lC / 2 / Math.max(1e-6, Math.abs(aC)),
            KC = oC / 2 / Math.max(1e-6, Math.abs(PC)),
            LC = Math.min(AC, KC),
            vC = Math.round(lC / 2 + aC * LC),
            bC = Math.round(oC / 2 + PC * LC),
            cC = oC / 100 * (.85 + .25 * DC),
            hC = AC <= KC,
            kC = Math.round((hC ? 30 : 74) * cC),
            QC = Math.round((hC ? 58 : 26) * cC);
          return {
            x: vC,
            y: bC,
            rx: kC,
            ry: QC
          }
        }(CC, PC.level), {
          style: QC
        } = PC.glow;
        PC.glow.classList.toggle("Everywhere", null === CC), QC.setProperty("--glowX", `${vC}px`), QC.setProperty("--glowY", `${cC}px`), QC.setProperty("--glowRx", `${hC}px`), QC.setProperty("--glowRy", `${kC}px`), PC.element.style.transformOrigin = `${vC}px ${cC}px`, null === (aC = PC.animation) || void 0 === aC || aC.cancel();
        const rC = PC.element.animate([{
          opacity: 0,
          scale: .82,
          easing: "cubic-bezier(0.2, 0.8, 0.3, 1)"
        }, {
          opacity: PC.level,
          scale: 1,
          offset: .12,
          easing: "linear"
        }, {
          opacity: .8 * PC.level,
          offset: .38,
          easing: "cubic-bezier(0.4, 0, 0.7, 1)"
        }, {
          opacity: 0,
          scale: .92
        }], {
          duration: 520 + 180 * PC.level
        });
        PC.animation = rC;
        const yC = PC;
        rC.onfinish = () => {
          yC.animation === rC && (yC.element.remove(), bC(this.flashes, yC))
        }
      }
      clearHits() {
        for (const oC of this.arcs) {
          var CC, DC;
          null === (CC = oC.fade) || void 0 === CC || CC.cancel(), oC.fade = null, null === (DC = oC.pop) || void 0 === DC || DC.cancel(), oC.element.remove()
        }
        this.arcs.length = 0;
        for (const oC of this.flashes) {
          var lC;
          null === (lC = oC.animation) || void 0 === lC || lC.cancel(), oC.element.remove()
        }
        this.flashes.length = 0
      }
    }

    function LC(CC, DC) {
      return Math.abs(Math.atan2(Math.sin(CC - DC), Math.cos(CC - DC)))
    }

    function vC(CC) {
      return Math.max(0, Math.min(1, CC))
    }

    function bC(CC, DC) {
      const lC = CC.indexOf(DC); - 1 !== lC && CC.splice(lC, 1)
    }
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);