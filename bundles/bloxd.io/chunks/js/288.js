export const id = 288;
export const ids = [288];
export const modules = {
  41832: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      e: () => Kx
    });
    const rx = 1e3;

    function Kx(xx, Hx) {
      const Ox = performance.now() + xx;
      return 0 !== Hx && Math.abs(Ox - Hx) < rx ? Hx : Ox
    }
  },
  42030: (xx, Hx, Ox) => {
    Ox.r(Hx), Ox.d(Hx, {
      default: () => iO
    });
    var rx = Ox(64);
    const Kx = "shootingLobby",
      hx = {
        Red: "#fc6464",
        Blue: "#4f94f1"
      };

    function cx(xx, Hx) {
      const Ox = xx.reduce(((xx, Hx) => xx + Hx[5]), 0);
      return 0 === Ox ? 0 === xx.length ? 0 : Math.round(100 / xx.length) : Math.round(xx[Hx][5] / Ox * 100)
    }
    var Jx = Ox(21),
      tx = Ox(3663),
      Sx = Ox(41830),
      Dx = Ox(41825),
      ox = Ox(1271),
      ix = Ox.n(ox),
      Xx = Ox(2355),
      Ix = Ox(1641),
      jx = Ox(1778),
      Nx = Ox(5633),
      Ax = Ox(6092),
      fx = Ox(39061),
      Tx = Ox(1360),
      ax = Ox(409),
      Px = Ox(3536),
      zx = Ox(1444),
      Wx = Ox(1484);
    const Yx = "shootingOverlays:";

    function Fx(xx, Hx) {
      var Ox;
      return "tdm" === Hx && bx(xx) ? hx[xx] : null !== (Ox = (0, ax.rb)(xx)) && void 0 !== Ox ? Ox : "#ffffff"
    }

    function ux(xx, Hx) {
      return {
        "--team": Fx(xx, Hx)
      }
    }
    const dx = {
        Red: `${Yx}teamRed`,
        Blue: `${Yx}teamBlue`
      },
      Gx = {
        diamonds: `${Yx}mutation_diamonds`,
        explosives: `${Yx}mutation_explosives`,
        gungame: `${Yx}mutation_gungame`
      };

    function bx(xx) {
      return Object.hasOwn(hx, xx)
    }
    const Mx = {
      normal: "streak",
      explosives: "streak",
      diamonds: "diamonds",
      gungame: "kills"
    };

    function Qx(xx) {
      return Mx[xx]
    }

    function mx() {
      const xx = (0, Xx.i)("hiddenPlayerNames");
      return (0, rx.useCallback)((Hx => "" === Hx ? "" : (0, zx.f)(Hx, xx)), [xx])
    }

    function sx(xx) {
      var Hx;
      let {
        playerId: Ox
      } = xx;
      const rx = null === (Hx = (0, Xx.i)("players").byId[Ox]) || void 0 === Hx ? void 0 : Hx.cosmetics;
      return (0, Wx.jsx)(Px.b, {
        cosmetics: null !== rx && void 0 !== rx ? rx : {}
      })
    }

    function nx(xx) {
      let {
        icon: Hx,
        value: Ox,
        label: rx,
        gold: Kx = !1
      } = xx;
      return (0, Wx.jsxs)("div", {
        className: "ShootingStat",
        children: [(0, Wx.jsxs)("b", {
          className: ix()("FullyFancyText", {
            Gold: Kx
          }),
          children: [Hx && (0, Wx.jsx)(Ix.e, {
            name: Hx
          }), Ox]
        }), (0, Wx.jsx)("span", {
          className: "SmallTextBold",
          children: rx
        })]
      })
    }
    var lx = Ox(1707),
      ex = Ox(41832);

    function px(xx) {
      return `shooting:${xx}`
    }
    class Ex {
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
      get(xx) {
        return this.slices[xx]
      }
      ko(xx, Hx) {
        switch (xx) {
          case "shootingHud":
            return this.receiveHud(Hx), !0;
          case Kx: {
            const xx = Hx;
            return this.set("lobby", {
              wire: xx,
              startsAt: "lobby" === xx[0] ? (0, ex.e)(xx[2], this.slices.lobby.startsAt) : 0
            }), !0
          }
          case "shootingRoundEnd": {
            const xx = Hx;
            return this.set("roundEnd", {
              wire: xx,
              lobbyAt: "roundEnd" === xx[0] ? performance.now() + xx[17] : 0
            }), !0
          }
          case "shootingLeaderboard":
            return this.set("leaderboard", Hx), !0;
          case "shootingKillfeed": {
            const xx = {
              seq: ++this.seq,
              at: performance.now(),
              wire: Hx
            };
            return this.set("killfeed", [...this.slices.killfeed.slice(-11), xx]), !0
          }
          case "shootingEvent":
            return this.receiveEvent(Hx), !0;
          default:
            return !1
        }
      }
      receiveHud(xx) {
        var Hx;
        const Ox = this.slices.hud,
          rx = (null === (Hx = Ox.wire) || void 0 === Hx ? void 0 : Hx[1]) === xx[1];
        Ox.wire && !rx && (this.set("kill", null), this.set("tier", null), this.set("death", null)), this.set("hud", {
          wire: xx,
          endsAt: (0, ex.e)(xx[4], rx ? Ox.endsAt : 0),
          spawnProtectionEndsAt: 0 === xx[13] ? 0 : (0, ex.e)(xx[13], Ox.spawnProtectionEndsAt)
        })
      }
      receiveEvent(xx) {
        const Hx = {
          seq: ++this.seq,
          at: performance.now()
        };
        switch (xx[0]) {
          case "kill":
            this.set("kill", {
              ...Hx,
              wire: xx
            });
            break;
          case "tier":
            this.set("tier", {
              ...Hx,
              wire: xx
            });
            break;
          case "death":
            this.set("death", {
              ...Hx,
              wire: xx
            })
        }
      }
      set(xx, Hx) {
        this.slices[xx] = Hx, Jx.j.ao(px(xx), Hx, !0)
      }
    }

    function Rx(xx, Hx) {
      return (0, lx.d)(px(Hx), (() => xx.get(Hx)))
    }
    const Ux = ["Red", "Blue"],
      qx = {
        streak: `${Yx}scoreIs_streak`,
        diamonds: `${Yx}scoreIs_diamonds`,
        kills: `${Yx}scoreIs_kills`
      };

    function Lx(xx) {
      var Hx;
      let {
        store: Ox,
        variation: rx
      } = xx;
      const {
        t: Kx
      } = (0, Tx.D)(), hx = Rx(Ox, "leaderboard"), cx = Rx(Ox, "hud"), [, Jx = "lobby", , Sx = "normal", , , Dx = "", , , ox = null] = null !== (Hx = cx.wire) && void 0 !== Hx ? Hx : [], Ax = (0, fx.k)("match" === Jx ? cx.endsAt : 0), ax = (0, Xx.i)("players").localId, Px = "tdm" === rx, zx = "normal" === Sx ? null : Gx[Sx], Fx = "Blue" === Dx ? [...Ux].reverse() : Ux, ux = xx => "tdm" !== (null === ox || void 0 === ox ? void 0 : ox[0]) ? 0 : "Red" === xx ? ox[1] : ox[2];
      return (0, Wx.jsx)(Nx.e, {
        close: tx.m,
        togglePointerLock: !1,
        className: "ShootingBoardOverlay",
        children: (0, Wx.jsxs)("section", {
          className: ix()("ShootingBoard", {
            ShootingBoardFfa: !Px
          }),
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "shootingBoardTitle",
          children: [(0, Wx.jsxs)("header", {
            className: "ShootingBoardHeader",
            children: [(0, Wx.jsxs)("h2", {
              id: "shootingBoardTitle",
              className: "SmallTextBold",
              children: [(0, Wx.jsx)(Ix.e, {
                name: "list"
              }), Kx(Px ? `${Yx}teamDeathmatch` : `${Yx}freeForAll`)]
            }), (0, Wx.jsxs)("div", {
              className: "ShootingBoardMeta SmallTextBold",
              children: [zx && (0, Wx.jsx)("span", {
                children: Kx(zx)
              }), "match" === Jx && (0, Wx.jsxs)("span", {
                children: [(0, Wx.jsx)(Ix.e, {
                  name: "stopwatch"
                }), " ", (0, fx.e)(Ax)]
              })]
            }), (0, Wx.jsx)(jx.j, {
              className: "ShootingBoardClose",
              onClick: tx.m
            })]
          }), (0, Wx.jsxs)("div", {
            className: "ShootingBoardColumns",
            children: [Px && Fx.map((xx => (0, Wx.jsx)(Vx, {
              title: Kx(dx[xx]),
              team: {
                id: xx,
                score: ux(xx),
                mine: xx === Dx
              },
              rows: hx.filter((Hx => Hx[2] === xx)),
              localId: ax
            }, xx))), !Px && (0, Wx.jsx)(Vx, {
              title: Kx(`${Yx}players`),
              team: null,
              rows: hx,
              localId: ax
            })]
          }), (0, Wx.jsxs)("footer", {
            className: "ShootingBoardFooter SmallTextBold",
            children: [(0, Wx.jsx)("span", {
              children: Kx(qx[Qx(Sx)])
            }), (0, Wx.jsx)("span", {
              children: Kx(`${Yx}kdLegend`)
            })]
          })]
        })
      })
    }

    function Vx(xx) {
      let {
        title: Hx,
        team: Ox,
        rows: rx,
        localId: Kx
      } = xx;
      const {
        t: hx
      } = (0, Tx.D)(), cx = mx(), Jx = [{
        key: "name",
        header: (0, Wx.jsxs)("span", {
          className: "ShootingBoardTeam",
          children: [(0, Wx.jsxs)("span", {
            children: [Hx, (null === Ox || void 0 === Ox ? void 0 : Ox.mine) && (0, Wx.jsxs)("span", {
              className: "ShootingBoardYou",
              children: [" \xb7 ", hx(`${Yx}you`)]
            })]
          }), Ox && (0, Wx.jsx)("b", {
            children: Ox.score
          })]
        })
      }, {
        key: "kills",
        header: (0, Wx.jsx)("abbr", {
          title: hx(`${Yx}kills`),
          children: hx(`${Yx}killsShort`)
        })
      }, {
        key: "deaths",
        header: (0, Wx.jsx)("abbr", {
          title: hx(`${Yx}deaths`),
          children: hx(`${Yx}deathsShort`)
        })
      }, {
        key: "score",
        header: hx(`${Yx}score`)
      }];
      return (0, Wx.jsx)("div", {
        className: "ShootingBoardColumn",
        style: Ox ? ux(Ox.id, "tdm") : void 0,
        children: (0, Wx.jsx)(Ax.d, {
          className: ix()("ShootingBoardTable", {
            Team: Ox
          }),
          columns: Jx,
          rows: rx,
          getRowKey: xx => xx[0],
          renderRow: (xx, Hx) => {
            const [rx, hx, Jx, tx, Sx, Dx, ox] = xx, Xx = Hx + 1;
            return (0, Wx.jsxs)("tr", {
              className: ix()({
                Mine: rx === Kx,
                Dead: !ox
              }),
              style: Ox ? void 0 : ux(Jx, "ffa"),
              children: [(0, Wx.jsx)("td", {
                children: (0, Wx.jsxs)("span", {
                  className: "ShootingBoardName",
                  children: [!Ox && (0, Wx.jsx)("span", {
                    className: ix()("ShootingBoardPlace", `Place${Xx}`),
                    children: Xx
                  }), (0, Wx.jsx)(sx, {
                    playerId: rx
                  }), (0, Wx.jsx)("span", {
                    className: "ShootingBoardNameText",
                    children: cx(hx)
                  })]
                })
              }), (0, Wx.jsx)("td", {
                children: tx
              }), (0, Wx.jsx)("td", {
                children: Sx
              }), (0, Wx.jsx)("td", {
                className: "ShootingBoardScore",
                children: Dx
              })]
            })
          }
        })
      })
    }
    var wx = Ox(39046),
      Bx = Ox(36131),
      Zx = Ox(17),
      gx = Ox(3381),
      Cx = Ox(3260),
      kx = Ox(3330),
      yx = Ox(3269),
      vx = Ox(3349),
      xH = Ox(6084),
      HH = Ox(2368),
      OH = Ox(5646),
      rH = Ox(3906),
      KH = Ox(1770),
      hH = Ox(1796),
      cH = Ox(40924);
    const JH = "shooting:vote";
    class tH {
      constructor(xx, Hx) {
        let Ox = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new cH.d;
        this.ao = xx, this.sendCommand = Hx, this.pacer = Ox, this.view = {
          hidden: !1,
          pending: null
        }, this.unsent = !1, this.cardsKey = "", this.pendingTimer = null, this.unsubscribePacer = void 0, this.vote = xx => {
          this.unsent = !0, this.set({
            ...this.view,
            pending: xx
          }), this.flush()
        }, this.setHidden = xx => {
          this.set({
            ...this.view,
            hidden: xx
          })
        }, this.flush = () => {
          const xx = this.view.pending;
          this.unsent && null !== xx && this.pacer.tryStart() && (this.unsent = !1, this.sendCommand(`mapvote ${xx}`), this.clearPendingTimer(), this.pendingTimer = setTimeout((() => {
            this.pendingTimer = null, this.unsent || this.view.pending !== xx || this.set({
              ...this.view,
              pending: null
            })
          }), 5e3))
        }, this.unsubscribePacer = Ox.subscribe(this.flush)
      }
      getView() {
        return this.view
      }
      onLobby(xx) {
        const Hx = "lobby" === xx[0] ? xx[9] : [],
          Ox = Hx.map((xx => xx[0])).join("\n");
        if (Ox !== this.cardsKey) return this.cardsKey = Ox, this.unsent = !1, void this.set({
          hidden: !1,
          pending: null
        });
        const rx = this.view.pending;
        if (null === rx) return;
        const Kx = Hx.find((xx => xx[0] === rx));
        (!Kx || Kx[6] && !this.unsent) && (this.unsent = !1, this.set({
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
      set(xx) {
        this.view = xx, this.ao(xx)
      }
    }
    const SH = "ShootingVoteStripOpen";

    function DH(xx) {
      var Hx, Ox, Kx, hx, Jx;
      let {
        maps: tx,
        myVoteWeight: Sx,
        votes: Dx
      } = xx;
      const {
        t: ox
      } = (0, Tx.D)(), Xx = (0, Cx.usePurchasesAllowed)(), Nx = Sx > 1, Ax = !Nx && Xx && (0, kx.c)(Date.now()), fx = (0, KH.i)(JH, Dx.getView()), {
        isTouchScreen: ax,
        openInGameMenuName: Px,
        openEverythingMenuName: zx
      } = (0, Zx.k)(["isTouchScreen", "openInGameMenuName", "openEverythingMenuName"]), Yx = null !== Px || null !== zx, Fx = (0, rH.e)();
      (0, OH.b)(!0, !ax && !fx.hidden && !Yx && !Fx, "shootingVoteStrip", !0), (0, rx.useEffect)((() => {
        if (!fx.hidden && !ax) return document.body.classList.add(SH), () => {
          document.body.classList.remove(SH)
        }
      }), [fx.hidden, ax]);
      const ux = null !== (Hx = null !== (Ox = fx.pending) && void 0 !== Ox ? Ox : null === (Kx = tx.find((xx => xx[6]))) || void 0 === Kx ? void 0 : Kx[0]) && void 0 !== Hx ? Hx : null,
        dx = null !== (hx = null === (Jx = tx.find((xx => xx[0] === ux))) || void 0 === Jx ? void 0 : Jx[1]) && void 0 !== hx ? hx : null;
      return fx.hidden ? (0, Wx.jsxs)("button", {
        type: "button",
        className: "ShootingVoteChip",
        "data-over-keys": "",
        ...(0, hH.d)((() => {
          Dx.setHidden(!1)
        }), "pointerup"),
        children: [(0, Wx.jsx)("span", {
          className: "ShootingVoteChipLabel",
          children: ox("shootingLobby:mapVote")
        }), (0, Wx.jsx)("span", {
          className: "ShootingVoteChipVote",
          children: null !== dx && void 0 !== dx ? dx : ox("shootingLobby:notVoted")
        }), !ax && (0, Wx.jsxs)("span", {
          className: "ShootingVoteChipShop",
          children: [ox("shootingLobby:voteInShop"), (0, Wx.jsx)(HH.e, {
            noaAction: "OpenShop",
            padHidesKey: !0
          })]
        }), (0, Wx.jsx)(Ix.e, {
          name: "angle-up"
        })]
      }) : (0, Wx.jsxs)("div", {
        className: ix()("ShootingVoteStrip", {
          Touch: ax
        }),
        "data-over-keys": "",
        children: [(0, Wx.jsxs)("div", {
          className: "ShootingVoteHeader",
          children: [(0, Wx.jsx)("span", {
            className: "ShootingVoteTitle",
            children: ox(ax && Ax ? "shootingLobby:mapVote" : "shootingLobby:voteTitle")
          }), (0, Wx.jsx)("span", {
            className: "ShootingVoteHint",
            children: ox("shootingLobby:voteHint")
          }), Ax && (0, Wx.jsxs)(jx.s, {
            className: "ShootingVoteHyper",
            touchPressOn: "pointerup",
            onClick: () => {
              (0, vx.p)("mapVotes", "hyperLimit")
            },
            children: [(0, Wx.jsx)(yx.b, {}), ox(ax ? "shootingLobby:hyperUpsellShort" : "shootingLobby:hyperUpsell", {
              weight: gx.e
            })]
          }), (0, Wx.jsxs)("button", {
            type: "button",
            className: "ShootingVoteHide",
            ...(0, hH.d)((() => {
              Dx.setHidden(!0)
            }), "pointerup"),
            children: [ox("shootingLobby:hide"), (0, Wx.jsx)(Ix.e, {
              name: "angle-down"
            })]
          })]
        }), (0, Wx.jsx)("div", {
          className: "ShootingVoteCards",
          children: tx.map(((xx, Hx) => (0, Wx.jsx)(oH, {
            map: xx,
            chance: cx(tx, Hx),
            mine: ux === xx[0],
            doubleVote: Nx,
            onVote: Dx.vote,
            showHeads: !ax
          }, xx[0])))
        })]
      })
    }

    function oH(xx) {
      let {
        map: Hx,
        chance: Ox,
        mine: Kx,
        doubleVote: hx,
        onVote: cx,
        showHeads: Jx
      } = xx;
      const {
        t: tx
      } = (0, Tx.D)(), [Sx, Dx, ox, Xx, jx, , , Nx, Ax] = Hx, [fx, ax] = (0, rx.useState)(!1);
      return (0, Wx.jsxs)("button", {
        type: "button",
        className: ix()("ShootingMapCard", {
          Mine: Kx
        }),
        "aria-pressed": Kx,
        ...(0, hH.d)((() => {
          Kx || cx(Sx)
        }), "pointerup"),
        children: [(0, Wx.jsxs)("div", {
          className: "ShootingMapCardImage",
          children: [null !== Ax && (0, Wx.jsx)(xH.d, {
            game: {
              schematicId: Ax
            }
          }), null === Ax && !fx && (0, Wx.jsx)("img", {
            alt: "",
            src: `/textures/games/shooting/${ox}`,
            onError: () => {
              ax(!0)
            }
          }), jx && (0, Wx.jsx)("span", {
            className: "ShootingMapCardNew",
            children: tx("shootingLobby:new")
          }), "normal" !== Xx && (0, Wx.jsx)("span", {
            className: "ShootingMapCardMutation",
            children: tx(Gx[Xx])
          }), Kx && (0, Wx.jsx)("span", {
            className: "ShootingMapCardCheck",
            children: (0, Wx.jsx)(Ix.e, {
              name: "check"
            })
          })]
        }), (0, Wx.jsxs)("div", {
          className: "ShootingMapCardInfo",
          children: [(0, Wx.jsx)("span", {
            className: "ShootingMapCardName",
            children: Dx
          }), Kx && hx && (0, Wx.jsxs)("span", {
            className: "ShootingMapCardHyper",
            title: tx("shootingLobby:hyperVote", {
              weight: gx.e
            }),
            children: [(0, Wx.jsx)(yx.b, {}), tx("shootingLobby:hyperVoteMark", {
              weight: gx.e
            })]
          }), (0, Wx.jsxs)("span", {
            className: "ShootingMapCardVotes",
            children: [Nx.length, (0, Wx.jsx)(Ix.e, {
              name: "user"
            })]
          })]
        }), (0, Wx.jsx)("div", {
          className: "ShootingMapCardBar",
          children: (0, Wx.jsx)("i", {
            style: {
              width: `${Ox}%`
            }
          })
        }), (0, Wx.jsxs)("div", {
          className: "ShootingMapCardFooter",
          children: [Jx && (0, Wx.jsx)(iH, {
            voters: Nx
          }), (0, Wx.jsx)("span", {
            className: "ShootingMapCardChance",
            children: tx("shootingLobby:chance", {
              percent: Ox
            })
          })]
        })]
      })
    }

    function iH(xx) {
      let {
        voters: Hx
      } = xx;
      const Ox = (0, Xx.i)("players");
      return (0, Wx.jsx)("span", {
        className: "ShootingMapCardHeads",
        children: Hx.slice(0, 8).map((xx => {
          var Hx;
          return (null === (Hx = Ox.byId[xx]) || void 0 === Hx ? void 0 : Hx.cosmetics) && (0, Wx.jsx)(sx, {
            playerId: xx
          }, xx)
        }))
      })
    }

    function XH(xx) {
      var Hx;
      let {
        store: Ox,
        votes: rx,
        variation: Kx
      } = xx;
      const hx = Rx(Ox, "lobby"),
        cx = (0, Xx.i)("localPlayerAlive"),
        Jx = (0, Xx.g)("connectedGame", (xx => xx.replay));
      if ("lobby" !== hx.wire[0] || Jx) return null;
      const tx = hx.wire;
      return (0, Wx.jsxs)(Wx.Fragment, {
        children: [(0, Wx.jsx)(IH, {
          wire: tx,
          startsAt: hx.startsAt,
          variation: Kx
        }), cx && tx[9].length > 0 && (0, Wx.jsx)(wx.d, {
          children: (0, Wx.jsx)(DH, {
            maps: tx[9],
            myVoteWeight: null !== (Hx = tx[10]) && void 0 !== Hx ? Hx : 1,
            votes: rx
          })
        })]
      })
    }
    const IH = (0, rx.memo)((function(xx) {
      let {
        wire: Hx,
        startsAt: Ox,
        variation: Kx
      } = xx;
      const {
        t: hx
      } = (0, Tx.D)(), [cx, Jx] = (0, rx.useState)(null), [tx, Sx] = (0, rx.useState)(null), Dx = (0, Bx.o)(cx, tx), [, ox, , ix, Xx, jx, Nx, Ax, fx] = Hx, {
        isTouchScreen: ax
      } = (0, Zx.k)(["isTouchScreen"]);
      return (0, Wx.jsx)("div", {
        ref: Sx,
        className: "ShootingLobbyStatusContainer",
        style: null === Dx ? void 0 : {
          top: Dx
        },
        children: (0, Wx.jsxs)("div", {
          ref: Jx,
          className: "ShootingLobbyStatus",
          children: [(0, Wx.jsx)(jH, {
            waiting: "waiting" === ox,
            startsAt: Ox
          }), "tdm" === Kx && (0, Wx.jsxs)("div", {
            className: "ShootingLobbyTeams",
            children: [(0, Wx.jsx)(NH, {
              team: "Blue",
              count: Nx,
              cap: Ax,
              mine: "Blue" === fx
            }), (0, Wx.jsx)("span", {
              className: "ShootingLobbyTeamHint",
              children: hx(ax ? "shootingLobby:teamHintTouch" : "" === fx ? "shootingLobby:teamHintPick" : "shootingLobby:teamHintSwitch")
            }), (0, Wx.jsx)(NH, {
              team: "Red",
              count: jx,
              cap: Ax,
              mine: "Red" === fx
            })]
          }), "ffa" === Kx && (0, Wx.jsx)("div", {
            className: "ShootingLobbyTeams",
            children: (0, Wx.jsxs)("span", {
              className: "ShootingLobbyPlayers",
              children: [(0, Wx.jsx)(Ix.e, {
                name: "user-group"
              }), hx("shootingLobby:players", {
                count: ix,
                max: Xx
              })]
            })
          })]
        })
      })
    }));

    function jH(xx) {
      let {
        waiting: Hx,
        startsAt: Ox
      } = xx;
      const {
        t: rx
      } = (0, Tx.D)(), Kx = (0, fx.k)(Hx ? 0 : Ox);
      return (0, Wx.jsxs)("div", {
        className: "ShootingLobbyCountdown",
        children: [Hx && (0, Wx.jsx)("span", {
          className: "ShootingLobbyCountdownLabel",
          children: rx("shootingLobby:waiting")
        }), !Hx && (0, Wx.jsxs)(Wx.Fragment, {
          children: [(0, Wx.jsx)("span", {
            className: "ShootingLobbyCountdownLabel",
            children: rx("shootingLobby:startingIn")
          }), (0, Wx.jsx)("span", {
            className: ix()("ShootingLobbyCountdownTime", {
              Soon: Kx < 10
            }),
            children: (0, fx.e)(Kx)
          })]
        })]
      })
    }

    function NH(xx) {
      let {
        team: Hx,
        count: Ox,
        cap: rx,
        mine: Kx
      } = xx;
      const {
        t: hx
      } = (0, Tx.D)();
      return (0, Wx.jsxs)("span", {
        className: ix()("ShootingLobbyTeam", {
          Mine: Kx,
          Full: Ox >= rx
        }),
        style: ux(Hx, "tdm"),
        children: [hx(dx[Hx]), (0, Wx.jsx)("span", {
          className: "ShootingLobbyTeamCount",
          children: hx("shootingLobby:teamCount", {
            count: Ox,
            cap: rx
          })
        })]
      })
    }
    var AH = Ox(38972),
      fH = Ox(2082),
      TH = Ox(2302);
    const aH = "--cubeWarfareKillfeedOffset",
      PH = (0, rx.memo)((function(xx) {
        let {
          wire: Hx,
          endsAt: Ox,
          leaderboard: Kx
        } = xx;
        const {
          t: hx
        } = (0, Tx.D)(), {
          isTouchScreen: cx
        } = (0, Zx.k)(["isTouchScreen"]), [Jx, tx] = (0, rx.useState)(null), [Sx, Dx] = (0, rx.useState)(null), ox = (0, Bx.o)(Sx, Jx, cx);
        ! function(xx, Hx) {
          (0, rx.useLayoutEffect)((() => {
            if (!xx || null === Hx) return;
            let Ox = null;
            const rx = xx => {
                Ox = xx, null === xx ? document.body.style.removeProperty(aH) : document.body.style.setProperty(aH, `${xx}px`)
              },
              Kx = () => {
                var Hx;
                const Kx = document.querySelector(".InGameUi .Killfeed");
                if (!Kx) return void rx(null);
                const hx = .3 * (0, fH.getRemInPx)(),
                  cx = Kx.getBoundingClientRect().top - (null !== (Hx = Ox) && void 0 !== Hx ? Hx : hx);
                rx(Math.max(Math.ceil(hx), Math.ceil(xx.getBoundingClientRect().bottom + Bx.b - cx)))
              },
              hx = new ResizeObserver(Kx);
            hx.observe(xx);
            const cx = document.querySelector(`.InGameUi .${Bx.j}`);
            return cx && hx.observe(cx), Kx(), window.addEventListener("resize", Kx), () => {
              hx.disconnect(), window.removeEventListener("resize", Kx), rx(null)
            }
          }), [xx, Hx])
        }(Jx, ox);
        const [, , ix, Xx, , Ix, jx, Nx, Ax, fx, ax] = Hx, Px = Ix > 0 ? hx("cubeWarfareHud:firstTo", {
          target: Ix
        }) : hx("cubeWarfareHud:timeLeft");
        return (0, Wx.jsxs)("div", {
          ref: tx,
          className: "CubeWarfareScoreBarContainer",
          style: null === ox ? void 0 : {
            top: ox
          },
          children: [(0, Wx.jsxs)("div", {
            ref: Dx,
            className: "CubeWarfareScoreBar",
            children: ["tdm" === fx[0] && (0, Wx.jsx)(WH, {
              myTeam: jx,
              redScore: fx[1],
              blueScore: fx[2],
              leaderboard: Kx,
              target: "diamonds" === Xx ? Ix : 0,
              clock: (0, Wx.jsx)(zH, {
                endsAt: Ox,
                label: Px
              })
            }), "ffa" === fx[0] && (0, Wx.jsx)(YH, {
              myTeam: jx,
              myScore: Ax,
              myRank: fx[1],
              playerCount: fx[2],
              leader: fx[3],
              second: fx[4],
              spectating: Nx,
              target: Ix,
              clock: (0, Wx.jsx)(zH, {
                endsAt: Ox,
                label: Px
              })
            })]
          }), null !== ax && (0, Wx.jsxs)("div", {
            className: "CubeWarfareScoreLine SmallTextBold",
            children: [(0, Wx.jsx)("span", {
              children: hx("cubeWarfareHud:gungameKills", {
                kills: ax[0],
                target: Ix
              })
            }), "" !== ax[2] && (0, Wx.jsxs)(Wx.Fragment, {
              children: [(0, Wx.jsx)("span", {
                "aria-hidden": !0,
                children: "\xb7"
              }), (0, Wx.jsx)("span", {
                children: hx("cubeWarfareHud:nextWeapon")
              }), (0, Wx.jsx)("span", {
                className: "CubeWarfareScoreLineItem",
                children: (0, Wx.jsx)(TH.b, {
                  itemName: ax[2],
                  amount: 0,
                  gunTransform: "none"
                })
              })]
            })]
          }), null === ax && "diamonds" === Xx && (0, Wx.jsxs)("div", {
            className: "CubeWarfareScoreLine SmallTextBold",
            children: [(0, Wx.jsx)("span", {
              className: "CubeWarfareScoreLineItem",
              children: (0, Wx.jsx)(TH.b, {
                itemName: "Diamond",
                amount: 0
              })
            }), (0, Wx.jsx)("span", {
              children: hx("cubeWarfareHud:collectDiamonds")
            })]
          }), null === ax && "diamonds" !== Xx && "tdm" === ix && !Nx && (0, Wx.jsxs)("div", {
            className: "CubeWarfareScoreLine SmallTextBold",
            children: [(0, Wx.jsx)("span", {
              children: hx("cubeWarfareHud:yourScore")
            }), (0, Wx.jsx)("b", {
              children: Ax
            })]
          })]
        })
      }));

    function zH(xx) {
      let {
        endsAt: Hx,
        label: Ox
      } = xx;
      const rx = (0, fx.k)(Hx);
      return (0, Wx.jsxs)("div", {
        className: "CubeWarfareClock",
        children: [(0, Wx.jsx)("div", {
          className: ix()("CubeWarfareClockTime", {
            Urgent: rx < 60
          }),
          children: (0, fx.e)(rx)
        }), (0, Wx.jsx)("div", {
          className: "CubeWarfareClockLabel",
          children: Ox
        })]
      })
    }

    function WH(xx) {
      const {
        t: Hx
      } = (0, Tx.D)(), Ox = Hx => xx.leaderboard.filter((xx => xx[2] === Hx)), rx = {
        team: "Red",
        name: Hx(dx.Red),
        score: xx.redScore,
        members: Ox("Red")
      }, Kx = {
        team: "Blue",
        name: Hx(dx.Blue),
        score: xx.blueScore,
        members: Ox("Blue")
      }, [hx, cx] = "Blue" === xx.myTeam ? [Kx, rx] : [rx, Kx], Jx = (Ox, rx) => (0, Wx.jsxs)("div", {
        className: ix()("CubeWarfareSide", rx, `Team-${Ox.team}`, {
          Mine: Ox.team === xx.myTeam
        }),
        style: ux(Ox.team, "tdm"),
        children: [Ox.team === xx.myTeam && (0, Wx.jsx)("span", {
          className: "CubeWarfareYouTag",
          children: Hx("shootingOverlays:you")
        }), (0, Wx.jsx)("div", {
          className: "CubeWarfareHeads",
          children: Ox.members.map((xx => {
            let [Hx, , , , , , Ox] = xx;
            return (0, Wx.jsx)("span", {
              className: ix()("CubeWarfareHead", {
                Dead: !Ox
              }),
              children: (0, Wx.jsx)(sx, {
                playerId: Hx
              })
            }, Hx)
          }))
        }), (0, Wx.jsxs)("div", {
          className: "CubeWarfareSideText",
          children: [(0, Wx.jsx)("div", {
            className: "CubeWarfareSideName",
            children: (0, Wx.jsx)("span", {
              className: "CubeWarfareSideLabel",
              children: Ox.name
            })
          }), (0, Wx.jsx)("div", {
            className: "CubeWarfareSideScore SmallTextBold",
            children: Ox.score
          })]
        }), (0, Wx.jsx)(FH, {
          score: Ox.score,
          target: xx.target
        })]
      });
      return (0, Wx.jsxs)(Wx.Fragment, {
        children: [Jx(hx, "Left"), xx.clock, Jx(cx, "Right")]
      })
    }

    function YH(xx) {
      var Hx;
      const {
        t: Ox
      } = (0, Tx.D)(), rx = mx(), Kx = null !== (Hx = xx.second) && void 0 !== Hx ? Hx : xx.spectating || xx.playerCount > 1 ? xx.leader : null;
      return (0, Wx.jsxs)(Wx.Fragment, {
        children: [!xx.spectating && (0, Wx.jsxs)("div", {
          className: ix()("CubeWarfareSide", "Left", "Mine", "Ffa"),
          style: {
            "--team": (0, ax.rb)(xx.myTeam)
          },
          children: [(0, Wx.jsx)("span", {
            className: "CubeWarfareYouTag",
            children: Ox("shootingOverlays:you")
          }), (0, Wx.jsxs)("div", {
            className: "CubeWarfareSideText",
            children: [(0, Wx.jsx)("div", {
              className: "CubeWarfareSideName",
              children: (0, Wx.jsx)("span", {
                className: "CubeWarfareSideLabel",
                children: Ox("cubeWarfareHud:rank", {
                  rank: xx.myRank
                })
              })
            }), (0, Wx.jsx)("div", {
              className: "CubeWarfareSideScore SmallTextBold",
              children: xx.myScore
            })]
          }), (0, Wx.jsx)(FH, {
            score: xx.myScore,
            target: xx.target
          })]
        }), xx.clock, null !== Kx && (0, Wx.jsxs)("div", {
          className: ix()("CubeWarfareSide", "Right", "Ffa"),
          children: [(0, Wx.jsxs)("div", {
            className: "CubeWarfareSideText",
            children: [(0, Wx.jsxs)("div", {
              className: "CubeWarfareSideName",
              children: [(0, Wx.jsx)("span", {
                className: "CubeWarfareSideLabel",
                children: null !== xx.second ? Ox("cubeWarfareHud:second") : Ox("cubeWarfareHud:leader")
              }), (0, Wx.jsx)("span", {
                className: "CubeWarfareSideWho",
                children: rx(Kx[1])
              })]
            }), (0, Wx.jsx)("div", {
              className: "CubeWarfareSideScore SmallTextBold",
              children: Kx[2]
            })]
          }), (0, Wx.jsx)(FH, {
            score: Kx[2],
            target: xx.target
          })]
        })]
      })
    }

    function FH(xx) {
      let {
        score: Hx,
        target: Ox
      } = xx;
      return (0, Wx.jsx)("div", {
        className: ix()("CubeWarfareStrip", {
          Progress: Ox > 0
        }),
        children: Ox > 0 && (0, Wx.jsx)("i", {
          style: {
            transform: `scaleX(${Math.min(1,Hx/Ox)})`
          }
        })
      })
    }
    const uH = (0, rx.memo)((function(xx) {
      let {
        wire: Hx
      } = xx;
      const {
        isTouchScreen: Ox
      } = (0, Zx.k)(["isTouchScreen"]);
      return Ox ? (0, Wx.jsx)("div", {
        className: "CubeWarfarePerkColumnTouch",
        children: (0, Wx.jsx)(dH, {
          wire: Hx,
          touch: !0
        })
      }) : (0, Wx.jsx)(wx.d, {
        placement: "bottomLeft",
        children: (0, Wx.jsx)(dH, {
          wire: Hx
        })
      })
    }));

    function dH(xx) {
      let {
        wire: Hx,
        touch: Ox = !1
      } = xx;
      const {
        t: rx
      } = (0, Tx.D)(), Kx = Hx[11], hx = Hx[12], cx = hx.findIndex((xx => {
        let [, Hx] = xx;
        return Kx < Hx
      }));
      return (0, Wx.jsxs)("div", {
        className: "CubeWarfarePerkColumn",
        children: [(0, Wx.jsxs)("div", {
          className: "CubeWarfarePerkPoints SmallTextBold",
          children: [(0, Wx.jsx)(Ix.e, {
            name: "crosshairs"
          }), Kx]
        }), hx.map(((xx, Hx) => {
          let [Jx, tx, Sx, Dx, ox] = xx;
          const Xx = Kx >= tx,
            jx = 0 === Hx ? 0 : hx[Hx - 1][1],
            Nx = Xx ? 1 : Hx === cx ? Math.max(0, (Kx - jx) / (tx - jx)) : 0;
          return (0, Wx.jsxs)("div", {
            className: ix()("CubeWarfarePerk", {
              Active: ox,
              Reached: Xx,
              Next: Hx === cx
            }),
            children: [(0, Wx.jsxs)("div", {
              className: "CubeWarfarePerkTile",
              children: [!Xx && (0, Wx.jsx)("div", {
                className: "CubeWarfarePerkFill",
                style: {
                  transform: `scaleY(${Nx})`
                }
              }), (0, Wx.jsx)(Ix.e, {
                name: Dx || "lock"
              })]
            }), (0, Wx.jsxs)("div", {
              className: "CubeWarfarePerkText SmallTextBold",
              children: [(0, Wx.jsx)("span", {
                className: "CubeWarfarePerkName",
                children: Sx || rx("cubeWarfareHud:tier", {
                  tier: Jx
                })
              }), (0, Wx.jsxs)("small", {
                children: [Xx && rx(ox ? "cubeWarfareHud:active" : "cubeWarfareHud:noPerk"), !Xx && !Ox && rx("cubeWarfareHud:toGo", {
                  count: tx - Kx
                }), !Xx && Ox && (0, Wx.jsxs)(Wx.Fragment, {
                  children: [(0, Wx.jsx)(Ix.e, {
                    name: "crosshairs"
                  }), " ", tx]
                })]
              })]
            })]
          }, Jx)
        }))]
      })
    }

    function GH(xx) {
      const [, Hx] = (0, rx.useReducer)((xx => xx + 1), 0);
      (0, rx.useEffect)((() => {
        const Ox = xx - performance.now();
        if (0 === xx || Ox <= 0) return;
        const rx = window.setTimeout(Hx, Ox);
        return () => {
          window.clearTimeout(rx)
        }
      }), [xx])
    }
    const bH = ["", "", "cubeWarfareHud:doubleKill", "cubeWarfareHud:tripleKill", "cubeWarfareHud:quadKill", "cubeWarfareHud:rampage"];

    function MH(xx) {
      let {
        store: Hx
      } = xx;
      const Ox = nH(Rx(Hx, "kill"), 2500),
        rx = mx();
      return Ox ? (0, Wx.jsx)(mH, {
        victimName: rx(Ox.wire[2]),
        headshot: Ox.wire[4],
        killsThisLife: Ox.wire[5],
        gold: Ox.wire[6]
      }, Ox.seq) : null
    }

    function QH(xx) {
      let {
        store: Hx
      } = xx;
      const Ox = nH(Rx(Hx, "tier"), 3500);
      return Ox ? (0, Wx.jsx)(sH, {
        tier: Ox.wire[1],
        perk: Ox.wire[2],
        icon: Ox.wire[3]
      }, Ox.seq) : null
    }

    function mH(xx) {
      let {
        victimName: Hx,
        headshot: Ox,
        killsThisLife: rx,
        gold: Kx
      } = xx;
      const {
        t: hx
      } = (0, Tx.D)(), cx = bH[Math.min(rx, bH.length - 1)];
      return (0, Wx.jsxs)("div", {
        className: "CubeWarfareKillPop",
        children: [cx && (0, Wx.jsx)("div", {
          className: "CubeWarfareMultiKill SmallTextBold",
          children: hx(cx)
        }), (0, Wx.jsxs)("div", {
          className: "CubeWarfareKillLine SmallTextBold",
          children: [(0, Wx.jsx)("span", {
            className: "CubeWarfareKillTag",
            children: hx("cubeWarfareHud:eliminated")
          }), (0, Wx.jsx)("span", {
            className: "CubeWarfareKillName",
            children: Hx
          })]
        }), (0, Wx.jsxs)("div", {
          className: "CubeWarfareKillRewards",
          children: [Kx > 0 && (0, Wx.jsxs)("span", {
            className: "CubeWarfareReward Gold SmallTextBold",
            children: [`+${Kx}`, (0, Wx.jsx)(Ix.e, {
              name: "coins",
              className: "CubeWarfareCoin"
            })]
          }), Ox && (0, Wx.jsxs)("span", {
            className: "CubeWarfareReward Headshot SmallTextBold",
            children: [(0, Wx.jsx)(Ix.e, {
              name: "crosshairs"
            }), hx("shootingOverlays:headshot")]
          })]
        })]
      })
    }

    function sH(xx) {
      let {
        tier: Hx,
        perk: Ox,
        icon: rx
      } = xx;
      const {
        t: Kx
      } = (0, Tx.D)();
      return (0, Wx.jsxs)("div", {
        className: "CubeWarfareTierBanner",
        children: [(0, Wx.jsx)("div", {
          className: "CubeWarfareTierIcon",
          children: (0, Wx.jsx)(Ix.e, {
            name: rx || "crosshairs"
          })
        }), (0, Wx.jsxs)("div", {
          children: [(0, Wx.jsx)("div", {
            className: "CubeWarfareTierTitle",
            children: Kx("cubeWarfareHud:tierReached", {
              tier: Hx
            })
          }), (0, Wx.jsx)("div", {
            className: "CubeWarfareTierPerk SmallTextBold",
            children: Ox ? Kx("cubeWarfareHud:perkActive", {
              perk: Ox
            }) : Kx("cubeWarfareHud:noPerk")
          })]
        })]
      })
    }

    function nH(xx, Hx) {
      return GH(xx ? xx.at + Hx : 0), xx && performance.now() - xx.at < Hx ? xx : null
    }
    var lH = Ox(3633);

    function eH() {
      var xx, Hx;
      const Ox = null === (xx = (0, lH.k)("currencyAmounts")) || void 0 === xx || null === (Hx = xx.gold) || void 0 === Hx ? void 0 : Hx.amount,
        [Kx, hx] = (0, rx.useState)(0),
        cx = (0, rx.useRef)(Ox);
      return (0, rx.useEffect)((() => {
        void 0 !== Ox && void 0 !== cx.current && Ox > cx.current && hx((xx => xx + 1)), cx.current = Ox
      }), [Ox]), void 0 === Ox ? null : (0, Wx.jsx)(wx.d, {
        placement: "statBars",
        children: (0, Wx.jsxs)("div", {
          className: ix()("CubeWarfareWallet SmallTextBold", {
            Bump: Kx > 0
          }),
          children: [(0, Wx.jsx)(Ix.e, {
            name: "coins",
            className: "CubeWarfareCoin"
          }), Ox]
        }, Kx)
      })
    }

    function pH(xx) {
      let {
        endsAt: Hx
      } = xx;
      return 0 === Hx ? null : (0, Wx.jsx)(RH, {
        endsAt: Hx
      }, Hx)
    }

    function EH(xx) {
      let {
        endsAt: Hx
      } = xx;
      return GH(Hx), Hx <= performance.now() ? null : (0, Wx.jsx)("div", {
        className: "CubeWarfareProtectionEdge"
      })
    }

    function RH(xx) {
      let {
        endsAt: Hx
      } = xx;
      const {
        t: Ox
      } = (0, Tx.D)(), [Kx] = (0, rx.useState)((() => Math.max(0, Hx - performance.now())));
      return GH(Hx), Hx <= performance.now() ? null : (0, Wx.jsxs)("div", {
        className: "CubeWarfareProtection",
        children: [(0, Wx.jsx)(Ix.e, {
          name: "shield-halved",
          className: "CubeWarfareProtectionIcon"
        }), (0, Wx.jsxs)("div", {
          className: "CubeWarfareProtectionText SmallTextBold",
          children: [Ox("cubeWarfareHud:spawnProtected"), (0, Wx.jsx)("small", {
            children: Ox("cubeWarfareHud:spawnProtectedHint")
          })]
        }), (0, Wx.jsx)("div", {
          className: "CubeWarfareProtectionDrain",
          style: {
            "--cubeWarfareDrainMs": `${Kx}ms`
          }
        })]
      })
    }

    function UH(xx) {
      let {
        place: Hx,
        hidden: Ox = !1,
        children: rx
      } = xx;
      return "OverHotbar" !== Hx ? (0, Wx.jsx)("div", {
        className: ix()("CubeWarfareCentreSlot", Hx, {
          Hidden: Ox
        }),
        children: rx
      }) : (0, Wx.jsx)(wx.d, {
        children: (0, Wx.jsx)("div", {
          className: "CubeWarfareOverHotbar",
          children: (0, Wx.jsx)("div", {
            className: "CubeWarfareCentreSlot OverHotbar",
            children: rx
          })
        })
      })
    }
    const qH = xx => {
      var Hx;
      const Ox = null === (Hx = xx.attributes.customAttributes) || void 0 === Hx ? void 0 : Hx.shotsLeft;
      return "number" === typeof Ox && xx.clipSize ? (0, Wx.jsx)(LH, {
        item: xx,
        shotsLeft: Ox,
        clipSize: xx.clipSize
      }) : null
    };

    function LH(xx) {
      let {
        item: Hx,
        shotsLeft: Ox,
        clipSize: Kx
      } = xx;
      const {
        t: hx
      } = (0, Tx.D)(), cx = function(xx, Hx, Ox) {
        const [Kx, hx] = (0, rx.useState)(null), cx = (0, rx.useRef)(xx), Jx = (0, rx.useRef)(0);
        return (0, KH.e)("middleScreenBarInitiate", (xx => {
          let {
            duration: Ox
          } = xx;
          Ox >= 400 && cx.current < Hx && hx({
            key: ++Jx.current,
            ms: Ox
          })
        })), (0, KH.e)("middleScreenBarRemove", (() => {
          hx(null)
        })), (0, rx.useEffect)((() => {
          const Hx = xx > cx.current;
          cx.current = xx, Hx && hx(null)
        }), [xx]), (0, rx.useEffect)((() => {
          hx(null)
        }), [Ox]), (0, rx.useEffect)((() => {
          if (!Kx) return;
          const xx = window.setTimeout((() => {
            hx(null)
          }), Kx.ms);
          return () => {
            window.clearTimeout(xx)
          }
        }), [Kx]), Kx
      }(Ox, Kx, Hx.instance), Jx = Ox <= Math.ceil(.25 * Kx);
      return (0, Wx.jsx)(wx.d, {
        placement: "statBars",
        children: (0, Wx.jsxs)("div", {
          className: ix()("CubeWarfareAmmo", {
            Low: Jx,
            Reloading: null !== cx
          }),
          children: [null === cx && (0, Wx.jsxs)(Wx.Fragment, {
            children: [(0, Wx.jsx)("span", {
              className: "CubeWarfareAmmoMag SmallTextBold",
              children: Ox
            }), (0, Wx.jsx)("span", {
              className: "CubeWarfareAmmoClip SmallTextBold",
              children: `/ ${Kx}`
            })]
          }), null !== cx && (0, Wx.jsxs)("span", {
            className: "CubeWarfareAmmoReloading SmallTextBold",
            children: [hx("cubeWarfareHud:reloading"), (0, Wx.jsx)("i", {
              className: "CubeWarfareAmmoReloadBar",
              style: {
                "--cubeWarfareReloadMs": `${cx.ms}ms`
              }
            }, cx.key)]
          }), (0, Wx.jsx)("span", {
            className: "CubeWarfareAmmoGun",
            children: (0, Wx.jsx)(TH.b, {
              itemName: Hx.name,
              amount: 0,
              gunTransform: "none"
            })
          }), Jx && null === cx && (0, Wx.jsx)(HH.e, {
            noaAction: "ReloadGun",
            className: "CubeWarfareAmmoKey",
            padHidesKey: !0
          })]
        })
      })
    }

    function VH(xx) {
      let {
        store: Hx
      } = xx;
      const Ox = Rx(Hx, "hud"),
        Kx = Rx(Hx, "leaderboard"),
        hx = (0, Xx.g)("connectedGame", (xx => xx.replay));
      ! function(xx) {
        (0, rx.useEffect)((() => {
          const Hx = (0, AH.k)({
              headshot: (Hx, Ox) => {
                var rx;
                const Kx = performance.now(),
                  hx = xx.get("killfeed").findLast((xx => {
                    let {
                      at: rx,
                      wire: hx
                    } = xx;
                    return hx[0] === Hx && hx[1] === Ox && Kx - rx < 3e3
                  }));
                return null !== (rx = null === hx || void 0 === hx ? void 0 : hx.wire[3]) && void 0 !== rx && rx
              },
              streakLabel: xx => `\xd7${xx}`
            }),
            Ox = (0, AH.g)(qH);
          return () => {
            Hx(), Ox()
          }
        }), [xx])
      }(Hx);
      const cx = Ox.wire;
      if (!cx || "match" !== cx[1] || hx) return null;
      const Jx = !cx[7];
      return (0, Wx.jsxs)("div", {
        className: "CubeWarfareHud",
        children: [(0, Wx.jsx)(PH, {
          wire: cx,
          endsAt: Ox.endsAt,
          leaderboard: Kx
        }), Jx && (0, Wx.jsxs)(Wx.Fragment, {
          children: [(0, Wx.jsx)(uH, {
            wire: cx
          }), (0, Wx.jsx)(wH, {
            store: Hx,
            protectionEndsAt: Ox.spawnProtectionEndsAt
          }), (0, Wx.jsx)(eH, {}), (0, Wx.jsx)(EH, {
            endsAt: Ox.spawnProtectionEndsAt
          })]
        })]
      })
    }

    function wH(xx) {
      let {
        store: Hx,
        protectionEndsAt: Ox
      } = xx;
      const {
        isTouchScreen: rx
      } = (0, Zx.k)(["isTouchScreen"]), Kx = (0, KH.i)("aimingOverlay", "none"), hx = (0, Wx.jsx)(pH, {
        endsAt: Ox
      }), cx = (0, Wx.jsx)(QH, {
        store: Hx
      }), Jx = (0, Wx.jsx)(MH, {
        store: Hx
      });
      if (!rx) return (0, Wx.jsxs)(UH, {
        place: "OverHotbar",
        children: [hx, cx, Jx]
      });
      const tx = "sniper" === Kx;
      return (0, Wx.jsxs)(Wx.Fragment, {
        children: [(0, Wx.jsxs)(UH, {
          place: "AboveCrosshair",
          hidden: tx,
          children: [hx, Jx]
        }), (0, Wx.jsx)(UH, {
          place: "BelowCrosshair",
          hidden: tx,
          children: cx
        })]
      })
    }
    var BH = Ox(390);
    const ZH = 2 * Math.PI * 19;

    function gH(xx) {
      var Hx, Ox;
      let {
        store: Kx,
        variation: hx,
        state: cx
      } = xx;
      const {
        t: Jx
      } = (0, Tx.D)(), tx = Rx(Kx, "death"), Sx = Rx(Kx, "leaderboard"), Dx = mx(), ox = (0, rx.useRef)(performance.now()), ix = (0, rx.useRef)(cx.alive);
      !cx.alive && ix.current && (ox.current = performance.now()), ix.current = cx.alive;
      const Xx = (0, rx.useRef)(null);
      tx && tx.at >= ox.current - 3e3 && (Xx.current = {
        diedAt: ox.current,
        wire: tx.wire
      });
      const Nx = (null === (Hx = Xx.current) || void 0 === Hx ? void 0 : Hx.diedAt) === ox.current ? Xx.current.wire : null,
        [, Ax, fx, ax, Px, zx, ux, dx, Gx] = null !== Nx && void 0 !== Nx ? Nx : [],
        bx = "player" === Ax && "" !== fx,
        Mx = null === (Ox = Sx.find((xx => xx[0] === fx))) || void 0 === Ox ? void 0 : Ox[2];
      return (0, Wx.jsxs)("div", {
        className: "ShootingDeathCard",
        style: {
          "--killer": bx && Mx ? Fx(Mx, hx) : void 0
        },
        children: [(0, Wx.jsxs)("div", {
          className: "ShootingDeathKiller",
          children: [bx && (0, Wx.jsx)("div", {
            className: "ShootingDeathHead",
            children: (0, Wx.jsx)(sx, {
              playerId: fx
            })
          }), !bx && (0, Wx.jsx)("div", {
            className: "ShootingDeathHead ShootingDeathSkull",
            children: (0, Wx.jsx)(Ix.e, {
              name: "skull"
            })
          }), (0, Wx.jsxs)("div", {
            className: "ShootingDeathWho",
            children: [bx && (0, Wx.jsxs)(Wx.Fragment, {
              children: [(0, Wx.jsx)("div", {
                className: "ShootingDeathEyebrow SmallTextBold",
                children: Jx(`${Yx}killedBy`)
              }), (0, Wx.jsx)("div", {
                className: "ShootingDeathName FullyFancyText",
                children: Dx(null !== ax && void 0 !== ax ? ax : "")
              })]
            }), !bx && (0, Wx.jsx)("div", {
              className: "ShootingDeathName FullyFancyText",
              children: Jx(CH(Ax))
            }), Px && (0, Wx.jsxs)("div", {
              className: "ShootingDeathWeapon SmallTextBold",
              children: [(0, Wx.jsx)("span", {
                className: "ShootingDeathGun",
                children: (0, Wx.jsx)(TH.b, {
                  itemName: Px,
                  amount: 0,
                  gunTransform: "none"
                })
              }), (0, Wx.jsx)("span", {
                children: Px
              }), zx && (0, Wx.jsxs)("span", {
                className: "ShootingDeathHeadshot",
                children: [(0, Wx.jsx)(Ix.e, {
                  name: "crosshairs"
                }), " ", Jx(`${Yx}headshot`)]
              })]
            })]
          }), (0, Wx.jsx)(kH, {
            secondsLeft: cx.secondsLeft,
            totalSeconds: cx.totalSeconds,
            alive: cx.alive
          })]
        }), Nx && (0, Wx.jsxs)("div", {
          className: "ShootingDeathLife",
          children: [(0, Wx.jsx)(nx, {
            value: String(ux),
            label: Jx(`${Yx}killsThisLife`)
          }), (0, Wx.jsx)(nx, {
            icon: "crosshairs",
            value: String(dx),
            label: Jx(`${Yx}streakPoints`)
          }), (0, Wx.jsx)(nx, {
            icon: "coins",
            value: `+${Gx}`,
            label: Jx(`${Yx}goldEarned`),
            gold: !0
          })]
        }), (0, Wx.jsxs)("div", {
          className: "ShootingDeathActions",
          children: [(0, Wx.jsx)(jx.g, {
            className: "ShootingDeathLoadout",
            onClick: () => {
              Zx.b.set({
                openEverythingMenuName: BH.m.SHOP
              })
            },
            touchPressOn: "pointerup",
            children: (0, Wx.jsxs)("span", {
              className: "ShootingDeathLoadoutText",
              children: [Jx(`${Yx}changeLoadout`), (0, Wx.jsx)(HH.e, {
                noaAction: "OpenShop",
                padHidesKey: !0
              })]
            })
          }), (0, Wx.jsx)("div", {
            className: "ShootingDeathStatus FullyFancyText",
            children: cx.status
          })]
        })]
      })
    }

    function CH(xx) {
      switch (xx) {
        case "self":
          return `${Yx}diedSelf`;
        case "void":
          return `${Yx}diedVoid`;
        default:
          return "respawnPage:youDied"
      }
    }

    function kH(xx) {
      let {
        secondsLeft: Hx,
        totalSeconds: Ox,
        alive: rx
      } = xx;
      const Kx = rx || Hx <= 0,
        hx = Ox > 0 ? Math.min(1, Hx / Ox) : 0;
      return (0, Wx.jsxs)("div", {
        className: "ShootingDeathRing",
        children: [(0, Wx.jsxs)("svg", {
          viewBox: "0 0 44 44",
          children: [(0, Wx.jsx)("circle", {
            className: "ShootingDeathRingTrack",
            cx: "22",
            cy: "22",
            r: 19
          }), (0, Wx.jsx)("circle", {
            className: "ShootingDeathRingFill",
            cx: "22",
            cy: "22",
            r: 19,
            strokeDasharray: ZH,
            strokeDashoffset: ZH * (1 - (Kx ? 0 : hx))
          })]
        }), (0, Wx.jsxs)("b", {
          className: "FullyFancyText",
          children: [Kx && (0, Wx.jsx)(Ix.e, {
            name: "check"
          }), !Kx && Hx]
        })]
      })
    }
    const yH = [1, 0, 2],
      vH = [`${Yx}place1`, `${Yx}place2`, `${Yx}place3`],
      xO = [`${Yx}place1Short`, `${Yx}place2Short`, `${Yx}place3Short`],
      HO = {
        streak: `${Yx}reasonTimeUp_streak`,
        diamonds: `${Yx}reasonTimeUp_diamonds`,
        kills: `${Yx}reasonTimeUp_kills`
      },
      OO = {
        streak: null,
        diamonds: `${Yx}reasonTarget_diamonds`,
        kills: `${Yx}reasonTarget_kills`
      };

    function rO(xx) {
      let {
        store: Hx
      } = xx;
      const Ox = Rx(Hx, "roundEnd"),
        rx = Rx(Hx, "hud").wire,
        Kx = (0, Xx.i)("localPlayerAlive"),
        hx = (0, fx.k)(Ox.lobbyAt),
        cx = (0, Xx.g)("connectedGame", (xx => xx.replay));
      return "roundEnd" !== Ox.wire[0] || !rx || !Kx || hx <= 0 || cx ? null : (0, Wx.jsx)(KO, {
        wire: Ox.wire,
        hud: rx,
        lobbyAt: Ox.lobbyAt,
        secondsLeft: hx
      }, Ox.lobbyAt)
    }
    const KO = (0, rx.memo)((function(xx) {
      let {
        wire: Hx,
        hud: Ox,
        lobbyAt: Kx,
        secondsLeft: hx
      } = xx;
      const {
        t: cx
      } = (0, Tx.D)(), [Jx] = (0, rx.useState)((() => Math.max(0, Kx - performance.now()))), tx = mx(), [, Sx, Dx, ox, , Xx, Ix, jx, Nx, Ax, , fx, ax, Px, zx, Fx, Gx, bx] = Hx, [, , Mx, sx, , lx, ex, px] = Ox, Ex = "tdm" === Mx, Rx = xx => xx === ex ? cx(`${Yx}teamYours`, {
        team: cx(dx[xx])
      }) : cx(dx[xx]);
      return (0, Wx.jsxs)("div", {
        className: ix()("ShootingResults", "win" === Sx ? "Won" : "Lost"),
        style: {
          "--lobbyMs": `${bx}ms`,
          "--lobbyElapsedMs": `${Math.max(0,bx-Jx)}ms`
        },
        children: [(0, Wx.jsx)("div", {
          className: "ShootingResultsTitle FullyFancyText",
          children: hO(cx, Hx, Ex, px, tx)
        }), (0, Wx.jsxs)("div", {
          className: "ShootingResultsScore FullyFancyText",
          children: [Ex && (0, Wx.jsxs)(Wx.Fragment, {
            children: [(0, Wx.jsx)("span", {
              className: "ShootingResultsTeam",
              children: Rx("Red")
            }), (0, Wx.jsx)("b", {
              style: ux("Red", "tdm"),
              children: jx
            }), (0, Wx.jsx)("span", {
              className: "ShootingResultsDash",
              children: "\u2013"
            }), (0, Wx.jsx)("b", {
              style: ux("Blue", "tdm"),
              children: Nx
            }), (0, Wx.jsx)("span", {
              className: "ShootingResultsTeam",
              children: Rx("Blue")
            })]
          }), !Ex && ("win" === Sx || "" !== Xx) && (0, Wx.jsxs)(Wx.Fragment, {
            children: [(0, Wx.jsx)("span", {
              className: "ShootingResultsTeam",
              children: "win" === Sx ? cx(`${Yx}youWonWith`) : cx(`${Yx}playerWonWith`, {
                name: tx(Xx)
              })
            }), (0, Wx.jsx)("b", {
              style: ux(ox, "ffa"),
              children: Ax
            })]
          })]
        }), (0, Wx.jsx)("div", {
          className: "ShootingResultsWhy SmallTextBold",
          children: cO(cx, Ix, Ex, Qx(sx), lx)
        }), fx.length > 0 && (0, Wx.jsx)("div", {
          className: "ShootingResultsPodium",
          children: yH.filter((xx => xx < fx.length)).map((xx => (0, Wx.jsx)(JO, {
            entry: fx[xx],
            place: xx,
            mvp: fx[xx][0] === ax,
            tdm: Ex
          }, xx)))
        }), !px && (0, Wx.jsxs)("div", {
          className: "ShootingResultsYou",
          children: [(0, Wx.jsx)(nx, {
            value: String(Px),
            label: cx(`${Yx}kills`)
          }), (0, Wx.jsx)(nx, {
            value: String(zx),
            label: cx(`${Yx}deaths`)
          }), (0, Wx.jsx)(nx, {
            icon: "crosshairs",
            value: String(Fx),
            label: cx(`${Yx}bestStreak`)
          }), (0, Wx.jsx)(nx, {
            icon: "coins",
            value: `+${Gx}`,
            label: cx(`${Yx}goldEarned`),
            gold: !0
          })]
        }), (0, Wx.jsxs)("div", {
          className: "ShootingResultsNext SmallTextBold",
          children: [(0, Wx.jsx)("span", {
            children: cx(`${Yx}backToLobby`, {
              seconds: String(hx)
            })
          }), (0, Wx.jsx)("span", {
            className: "ShootingResultsBar",
            children: (0, Wx.jsx)("i", {})
          })]
        })]
      })
    }));

    function hO(xx, Hx, Ox, rx, Kx) {
      const [, hx, cx, Jx, , tx] = Hx;
      return rx && Ox ? xx(`${Yx}teamWins`, {
        team: bx(Jx) ? xx(dx[Jx]) : Jx
      }) : rx ? "" === tx ? xx(`${Yx}matchOver`) : xx(`${Yx}playerWins`, {
        name: Kx(tx)
      }) : "win" === hx ? xx(`${Yx}victory`) : Ox || 0 === cx ? xx(`${Yx}defeat`) : cx <= vH.length ? xx(vH[cx - 1]) : xx(`${Yx}placeNth`, {
        place: String(cx)
      })
    }

    function cO(xx, Hx, Ox, rx, Kx) {
      switch (Hx) {
        case "timeUp":
          return xx(HO[rx]);
        case "target": {
          const Hx = OO[rx];
          return Hx && Kx > 0 ? xx(Hx, {
            target: String(Kx)
          }) : xx(`${Yx}reasonTarget`)
        }
        case "lastTeam":
          return xx(Ox ? `${Yx}reasonLastTeam` : `${Yx}reasonLastPlayer`)
      }
    }

    function JO(xx) {
      let {
        entry: Hx,
        place: Ox,
        mvp: rx,
        tdm: Kx
      } = xx;
      const {
        t: hx
      } = (0, Tx.D)(), cx = mx(), [Jx, tx, Sx, Dx, ox] = Hx, jx = (0, Xx.i)("players").localId;
      return (0, Wx.jsxs)("div", {
        className: ix()("ShootingPodiumCard", `Place${Ox+1}`, {
          Mvp: rx,
          Mine: Jx === jx,
          Team: Kx
        }),
        style: Kx ? ux(Sx, "tdm") : void 0,
        children: [rx && (0, Wx.jsx)("span", {
          className: "ShootingPodiumCrown",
          children: (0, Wx.jsx)(Ix.e, {
            name: "crown"
          })
        }), (0, Wx.jsx)("div", {
          className: "ShootingPodiumHead",
          children: (0, Wx.jsx)(sx, {
            playerId: Jx
          })
        }), (0, Wx.jsxs)("div", {
          className: "ShootingPodiumPlace SmallTextBold",
          children: [hx(xO[Ox]), rx && ` \xb7 ${hx(`${Yx}mvp`)}`]
        }), (0, Wx.jsx)("div", {
          className: "ShootingPodiumName SmallTextBold",
          children: cx(tx)
        }), (0, Wx.jsx)("div", {
          className: "ShootingPodiumStats SmallTextBold",
          children: hx(`${Yx}podiumStats`, {
            kills: String(Dx),
            score: String(ox)
          })
        })]
      })
    }

    function tO(xx) {
      var Hx, Ox;
      let {
        store: Kx,
        variation: hx
      } = xx;
      const cx = "lobby" !== (null !== (Hx = null === (Ox = Rx(Kx, "hud").wire) || void 0 === Ox ? void 0 : Ox[1]) && void 0 !== Hx ? Hx : "lobby");
      return (0, rx.useEffect)((() => {
        if (!cx) return;
        const xx = (0, tx.B)(tx.z);
        return () => {
          xx(), (0, tx.k)()
        }
      }), [cx]), (0, rx.useEffect)((() => (0, tx.H)((xx => (0, Wx.jsx)(gH, {
        store: Kx,
        variation: hx,
        state: xx
      })))), [Kx, hx]), (0, Wx.jsx)(rO, {
        store: Kx
      })
    }

    function SO(xx) {
      return (0, Wx.jsxs)(Wx.Fragment, {
        children: [(0, Wx.jsx)(VH, {
          ...xx
        }), (0, Wx.jsx)(tO, {
          ...xx
        }), (0, Wx.jsx)(XH, {
          ...xx
        })]
      })
    }
    const DO = "CubeWarfareUi",
      oO = "CubeWarfareFfa",
      iO = function(xx, Hx, Ox, hx) {
        let {
          localPlayerId: cx
        } = hx;
        const ox = new Ex,
          ix = "tdm" === Ox ? "tdm" : "ffa";
        let Xx = null,
          Ix = null,
          jx = null;
        return {
          onCreate: xx => {
            document.body.classList.add(DO), document.body.classList.toggle(oO, "ffa" === ix), Ix = new Dx.c(xx, cx), jx = new tH((xx => {
              Jx.j.ao(JH, xx, !0)
            }), (Hx => {
              xx.sendCommand(Hx)
            })), Xx = (0, tx.L)((0, rx.createElement)(rx.Fragment, null, (0, rx.createElement)(Sx.b, {
              controller: Ix
            }), (0, rx.createElement)(SO, {
              store: ox,
              votes: jx,
              variation: ix
            })), {
              content: (0, rx.createElement)(Lx, {
                store: ox,
                variation: ix
              })
            })
          },
          onClose: () => {
            var xx, Hx, Ox;
            document.body.classList.remove(DO, oO), null === (xx = Xx) || void 0 === xx || xx(), Xx = null, null === (Hx = Ix) || void 0 === Hx || Hx.dispose(), Ix = null, null === (Ox = jx) || void 0 === Ox || Ox.dispose(), jx = null
          },
          onAfterRender: (xx, Hx) => {
            var Ox;
            null === (Ox = Ix) || void 0 === Ox || Ox.frame(Hx.cameraHeading)
          },
          onReceivedMessageFromServer: (xx, Hx) => {
            var Ox;
            (ox.ko(xx, Hx), xx === Kx) && (null === (Ox = jx) || void 0 === Ox || Ox.onLobby(ox.get("lobby").wire))
          }
        }
      }
  },
  41830: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      b: () => hx
    });
    var rx = Ox(64),
      Kx = Ox(1484);
    const hx = (0, rx.memo)((function(xx) {
      let {
        controller: Hx
      } = xx;
      return (0, Kx.jsxs)("div", {
        className: "DamageFeedback",
        ref: Hx.bindElement,
        children: [(0, Kx.jsx)("div", {
          className: "DamageFeedbackLow",
          children: (0, Kx.jsx)("div", {
            className: "DamageFeedbackShade"
          })
        }), (0, Kx.jsx)("div", {
          className: "DamageFeedbackArcs"
        })]
      })
    }))
  },
  41825: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      c: () => Jx
    });
    var rx = Ox(21);
    const Kx = "DamageFeedbackArcsShown",
      hx = .45,
      cx = .2;
    class Jx {
      constructor(xx, Hx) {
        let {
          arcs: Ox = !0,
          edgeGlow: Kx = !0,
          lowHealthShade: hx = !0,
          enabled: cx = !0
        } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        this.api = xx, this.localPlayerId = Hx, this.root = null, this.lowLayer = null, this.arcLayer = null, this.arcs = [], this.flashes = [], this.lastHealthPool = null, this.lastDrop = {
          frac: 0,
          at: -1 / 0
        }, this.maxHealth = null, this.oK = 1, this.dead = !1, this.enabled = void 0, this.parts = void 0, this.cameraHeading = 0, this.token = void 0, this.readHealth = NaN, this.readShield = NaN, this.readMaxHealth = NaN, this.bindElement = xx => {
          var Hx, Ox;
          this.clearHits(), this.root = xx, this.lowLayer = null !== (Hx = null === xx || void 0 === xx ? void 0 : xx.querySelector(".DamageFeedbackLow")) && void 0 !== Hx ? Hx : null, this.arcLayer = null !== (Ox = null === xx || void 0 === xx ? void 0 : xx.querySelector(".DamageFeedbackArcs")) && void 0 !== Ox ? Ox : null, this.showRoot(), this.drawLow()
        }, this.parts = {
          arcs: Ox,
          edgeGlow: Kx,
          lowHealthShade: hx
        }, this.enabled = cx, this.token = rx.j.subscribe("damagedByOtherPlayer", (xx => {
          let {
            direction: Hx,
            SK: Ox
          } = xx;
          this.onHurt(Hx, Ox)
        })), this.syncHealth(), this.showCustomDamage()
      }
      aY(xx) {
        xx !== this.enabled && (this.enabled = xx, this.showCustomDamage(), xx || this.clearHits(), this.showRoot())
      }
      frame(xx) {
        this.syncHealth(), this.cameraHeading = xx;
        for (const Hx of this.arcs) this.drawArcAngle(Hx)
      }
      dispose() {
        rx.j.unsubscribe(this.token), this.clearHits(), document.body.classList.remove(Kx)
      }
      showCustomDamage() {
        document.body.classList.toggle(Kx, this.enabled && this.parts.arcs)
      }
      showRoot() {
        this.root && (this.root.style.display = this.enabled ? "" : "none")
      }
      syncHealth() {
        const xx = this.api.getClientOption(this.localPlayerId, "_health"),
          Hx = this.api.getClientOption(this.localPlayerId, "_shield"),
          Ox = this.api.getClientOption(this.localPlayerId, "_totalMaxHealth");
        if (Object.is(xx, this.readHealth) && Object.is(Hx, this.readShield) && Object.is(Ox, this.readMaxHealth)) return;
        if (this.readHealth = xx, this.readShield = Hx, this.readMaxHealth = Ox, null === xx || void 0 === xx || !Ox) return this.lastHealthPool = null, this.maxHealth = null, this.oK = 1, this.dead = !1, void this.drawLow();
        const rx = xx + (null !== Hx && void 0 !== Hx ? Hx : 0);
        if (null !== this.lastHealthPool && rx < this.lastHealthPool) {
          const xx = performance.now(),
            Hx = (this.lastHealthPool - rx) / Ox;
          this.lastDrop = xx - this.lastDrop.at < 300 ? {
            frac: this.lastDrop.frac + Hx,
            at: this.lastDrop.at
          } : {
            frac: Hx,
            at: xx
          }
        }
        this.dead = xx <= 0, this.dead && this.clearHits(), this.lastHealthPool = rx, this.maxHealth = Ox, this.oK = xx > 0 ? xx / Ox : 1, this.drawLow()
      }
      onHurt(xx, Hx) {
        if (this.syncHealth(), this.dead || !this.enabled) return;
        const Ox = Math.min(1, this.takeDamageFrac(Hx) / .3);
        null !== xx && this.parts.arcs && this.showArc(xx, Ox), this.parts.edgeGlow && this.flashEdge(null === xx ? null : xx - this.cameraHeading, .4 + .6 * Ox)
      }
      takeDamageFrac(xx) {
        if (void 0 !== xx && this.maxHealth) return xx / this.maxHealth;
        if (performance.now() - this.lastDrop.at >= 300) return .12;
        const {
          frac: Hx
        } = this.lastDrop;
        return this.lastDrop = {
          frac: 0,
          at: -1 / 0
        }, Hx
      }
      drawLow() {
        if (!this.lowLayer || !this.parts.lowHealthShade) return;
        const xx = Sx((hx - this.oK) / .25),
          Hx = Sx((cx - this.oK) / .15000000000000002),
          Ox = this.oK < hx;
        this.lowLayer.classList.toggle("Active", Ox), this.lowLayer.classList.toggle("Critical", this.oK < cx), this.lowLayer.style.opacity = String(Ox ? .55 + .3 * xx + .15 * Hx : 0)
      }
      showArc(xx, Hx) {
        var Ox, rx;
        if (!this.arcLayer) return;
        let Kx = this.arcs.find((Hx => tx(Hx.direction, xx) < .6));
        if (!Kx) {
          const Hx = document.createElement("div");
          Hx.className = "DamageFeedbackArc", Hx.appendChild(document.createElement("div")).className = "DamageFeedbackArcBand", this.arcLayer.appendChild(Hx), Kx = {
            element: Hx,
            direction: xx,
            drawnAngle: null,
            fade: null,
            pop: null
          }, this.arcs.push(Kx)
        }
        Kx.direction = xx, this.drawArcAngle(Kx);
        const hx = Kx.fade ? Number(getComputedStyle(Kx.element).opacity) : 0;
        null === (Ox = Kx.fade) || void 0 === Ox || Ox.cancel(), null === (rx = Kx.pop) || void 0 === rx || rx.cancel(), Kx.element.style.opacity = "1";
        const cx = Kx.element.animate([{
          opacity: hx
        }, {
          opacity: 1
        }], 144);
        Kx.fade = cx, Kx.pop = Kx.element.animate([{
          scale: 1.1 + (1.16 - 1.1) * Hx
        }, {
          scale: 1
        }], {
          duration: 160,
          easing: "cubic-bezier(0.2, 0.7, 0.3, 1)"
        });
        const Jx = Kx;
        cx.onfinish = () => {
          if (Jx.fade !== cx) return;
          const xx = Jx.element.animate([{
            opacity: 1
          }, {
            opacity: 0
          }], {
            delay: 936,
            duration: 864,
            easing: "cubic-bezier(0.4, 0, 0.7, 1)",
            fill: "forwards"
          });
          xx.startTime = cx.startTime, Jx.fade = xx, xx.onfinish = () => {
            Jx.fade === xx && (Jx.element.remove(), Dx(this.arcs, Jx))
          }
        }
      }
      drawArcAngle(xx) {
        const Hx = xx.direction - this.cameraHeading;
        (null === xx.drawnAngle || Math.abs(Hx - xx.drawnAngle) > .005) && (xx.drawnAngle = Hx, xx.element.style.rotate = `${Hx}rad`)
      }
      flashEdge(xx, Hx) {
        var Ox, rx, Kx;
        if (!this.root) return;
        let hx = this.flashes.find((Hx => null === Hx.angle || null === xx ? Hx.angle === xx : tx(Hx.angle, xx) < .5));
        if (!hx) {
          const Hx = document.createElement("div");
          Hx.className = "DamageFeedbackFlash";
          const Ox = Hx.appendChild(document.createElement("div"));
          Ox.className = "DamageFeedbackFlashGlow", this.root.insertBefore(Hx, this.arcLayer), hx = {
            element: Hx,
            glow: Ox,
            angle: xx,
            level: 0,
            animation: null
          }, this.flashes.push(hx)
        }
        const cx = null === (Ox = hx.animation) || void 0 === Ox || null === (rx = Ox.effect) || void 0 === rx ? void 0 : rx.getComputedTiming().progress,
          Jx = null === cx || void 0 === cx ? 0 : hx.level * (1 - cx);
        hx.level = Math.min(1, Math.max(Hx, Jx + .6 * Hx)), hx.angle = xx;
        const {
          x: Sx,
          y: ox,
          rx: ix,
          ry: Xx
        } = function(xx, Hx) {
          const Ox = window.innerWidth,
            rx = window.innerHeight;
          if (null === xx) return {
            x: Ox / 2,
            y: rx / 2,
            rx: 0,
            ry: 0
          };
          const Kx = Math.sin(xx),
            hx = -Math.cos(xx),
            cx = Ox / 2 / Math.max(1e-6, Math.abs(Kx)),
            Jx = rx / 2 / Math.max(1e-6, Math.abs(hx)),
            tx = Math.min(cx, Jx),
            Sx = Math.round(Ox / 2 + Kx * tx),
            Dx = Math.round(rx / 2 + hx * tx),
            ox = rx / 100 * (.85 + .25 * Hx),
            ix = cx <= Jx,
            Xx = Math.round((ix ? 30 : 74) * ox),
            Ix = Math.round((ix ? 58 : 26) * ox);
          return {
            x: Sx,
            y: Dx,
            rx: Xx,
            ry: Ix
          }
        }(xx, hx.level), {
          style: Ix
        } = hx.glow;
        hx.glow.classList.toggle("Everywhere", null === xx), Ix.setProperty("--glowX", `${Sx}px`), Ix.setProperty("--glowY", `${ox}px`), Ix.setProperty("--glowRx", `${ix}px`), Ix.setProperty("--glowRy", `${Xx}px`), hx.element.style.transformOrigin = `${Sx}px ${ox}px`, null === (Kx = hx.animation) || void 0 === Kx || Kx.cancel();
        const jx = hx.element.animate([{
          opacity: 0,
          scale: .82,
          easing: "cubic-bezier(0.2, 0.8, 0.3, 1)"
        }, {
          opacity: hx.level,
          scale: 1,
          offset: .12,
          easing: "linear"
        }, {
          opacity: .8 * hx.level,
          offset: .38,
          easing: "cubic-bezier(0.4, 0, 0.7, 1)"
        }, {
          opacity: 0,
          scale: .92
        }], {
          duration: 520 + 180 * hx.level
        });
        hx.animation = jx;
        const Nx = hx;
        jx.onfinish = () => {
          Nx.animation === jx && (Nx.element.remove(), Dx(this.flashes, Nx))
        }
      }
      clearHits() {
        for (const rx of this.arcs) {
          var xx, Hx;
          null === (xx = rx.fade) || void 0 === xx || xx.cancel(), rx.fade = null, null === (Hx = rx.pop) || void 0 === Hx || Hx.cancel(), rx.element.remove()
        }
        this.arcs.length = 0;
        for (const rx of this.flashes) {
          var Ox;
          null === (Ox = rx.animation) || void 0 === Ox || Ox.cancel(), rx.element.remove()
        }
        this.flashes.length = 0
      }
    }

    function tx(xx, Hx) {
      return Math.abs(Math.atan2(Math.sin(xx - Hx), Math.cos(xx - Hx)))
    }

    function Sx(xx) {
      return Math.max(0, Math.min(1, xx))
    }

    function Dx(xx, Hx) {
      const Ox = xx.indexOf(Hx); - 1 !== Ox && xx.splice(Ox, 1)
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);