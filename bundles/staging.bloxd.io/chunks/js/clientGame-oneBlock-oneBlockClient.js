export const id = 25;
export const ids = [25];
export const modules = {
  36131: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      b: () => Jx,
      f: () => tx,
      j: () => Sx,
      n: () => Dx,
      o: () => Ix
    });
    var rx = Ox(64),
      Kx = Ox(4603),
      hx = Ox(3735),
      cx = Ox(21);
    const Jx = 8,
      tx = "InGameHeaderContainer",
      Sx = "TopRightElements";

    function Dx(xx) {
      const [Hx] = (0, Kx.e)(), [Ox, hx] = (0, rx.useState)(!1);
      return (0, rx.useLayoutEffect)((() => {
        if (!xx) return;
        const Hx = document.querySelector(`.${tx}`),
          Ox = document.querySelector(`.${Sx}`),
          rx = () => {
            const rx = xx.getBoundingClientRect(),
              Kx = Hx ? Hx.getBoundingClientRect().right : 0,
              cx = Ox ? Ox.getBoundingClientRect().left : window.innerWidth,
              tx = rx.left < Kx + Jx,
              Sx = rx.right > cx - Jx;
            hx(tx || Sx)
          };
        rx();
        const Kx = new ResizeObserver(rx);
        return Kx.observe(xx), Hx && Kx.observe(Hx), Ox && Kx.observe(Ox), () => {
          Kx.disconnect()
        }
      }), [xx, Hx]), Ox
    }
    const ox = `.InGameUi .${tx}`,
      ix = [ox, ".InGameUi .TopRightIcons", ".InGameUi .TopRightElementsRight"],
      Xx = 1e3;

    function Ix(xx) {
      let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : xx,
        Ox = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const [Kx, tx] = (0, rx.useState)(null);
      return (0, rx.useLayoutEffect)((() => {
        if (!xx) return;
        const rx = new ResizeObserver((() => {
          Sx()
        }));
        rx.observe(xx), Hx && Hx !== xx && rx.observe(Hx);
        let Kx = [];

        function Sx() {
          var hx, cx, Sx;
          const Dx = xx.getBoundingClientRect(),
            Xx = function() {
              const xx = ix.map((xx => document.querySelector(xx))).filter((xx => null !== xx));
              for (const Hx of xx) Kx.includes(Hx) || rx.observe(Hx);
              for (const Hx of Kx) xx.includes(Hx) || rx.unobserve(Hx);
              return Kx = xx, xx
            }(),
            Ix = Xx.filter((xx => {
              const Hx = xx.getBoundingClientRect();
              return Hx.width > 0 && Hx.height > 0 && Dx.left < Hx.right + Jx && Dx.right > Hx.left - Jx
            }));
          if (0 === Ix.length && !Ox) return void tx(null);
          const jx = Xx.find((xx => xx.matches(ox))),
            Nx = Math.max(null !== (hx = null === jx || void 0 === jx ? void 0 : jx.getBoundingClientRect().bottom) && void 0 !== hx ? hx : 0, ...Ix.map((xx => xx.getBoundingClientRect().bottom))),
            Ax = null !== (cx = null === Hx || void 0 === Hx || null === (Sx = Hx.offsetParent) || void 0 === Sx ? void 0 : Sx.getBoundingClientRect().top) && void 0 !== cx ? cx : 0;
          tx(Math.ceil(Nx + Jx / 2) - Math.round(Ax))
        }
        const Dx = setInterval(Sx, Xx);
        Sx(), window.addEventListener("resize", Sx);
        const Ix = (0, cx.m)(hx.f, Sx);
        return () => {
          rx.disconnect(), clearInterval(Dx), window.removeEventListener("resize", Sx), Ix()
        }
      }), [xx, Hx, Ox]), Kx
    }
  },
  40871: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      b: () => cx,
      f: () => Jx,
      g: () => tx
    });
    const rx = [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1],
      Kx = [0, 1, 2, 0, 2, 3],
      hx = [4, 5];

    function cx(xx, Hx, Ox, rx, Kx) {
      for (let cx = 0; cx < 6; cx++) hx.includes(cx) === Kx && Sx(xx, Hx, Ox, rx, cx)
    }

    function Jx(xx, Hx, Ox, rx) {
      for (let Kx = 0; Kx < 6; Kx++) Sx(xx, Hx, Ox, rx, Kx)
    }

    function tx(xx, Hx, Ox, hx, cx) {
      for (let Jx = 0; Jx < 6; Jx++)
        for (const tx of [0, 1]) {
          const [Sx, Dx, ox] = [tx + 2, tx + 1, (tx + 3) % 4], ix = xx.length / 3;
          for (const [Hx, Kx] of [
              [tx, Dx],
              [Sx, Dx],
              [Sx, ox],
              [tx, ox]
            ])
            for (let tx = 0; tx < 3; tx++) {
              const Sx = rx[3 * (4 * Jx + Hx) + tx],
                Dx = rx[3 * (4 * Jx + Kx) + tx];
              xx.push((Sx + (Dx - Sx) * cx) * hx / 2 + Ox[tx])
            }
          for (const xx of Kx) Hx.push(ix + xx)
        }
    }

    function Sx(xx, Hx, Ox, hx, cx) {
      let [Jx, tx, Sx] = Ox, [Dx, ox, ix] = hx;
      const Xx = xx.length / 3;
      for (let Kx = 4 * cx; Kx < 4 * cx + 4; Kx++) xx.push(rx[3 * Kx] * Dx / 2 + Jx, rx[3 * Kx + 1] * ox / 2 + tx, rx[3 * Kx + 2] * ix / 2 + Sx);
      for (const rx of Kx) Hx.push(Xx + rx)
    }
  },
  41921: (xx, Hx, Ox) => {
    Ox.r(Hx), Ox.d(Hx, {
      default: () => nx
    });
    var rx = Ox(64),
      Kx = Ox(3663),
      hx = Ox(41924);
    const cx = [1, .62, .05],
      Jx = [.35, .45, .55, .65, .55, .45].map((xx => ({
        size: .85,
        alpha: xx,
        crossed: !1
      })));
    class tx {
      constructor(xx) {
        this.api = xx, this.cells = [], this.meshes = void 0, this.pulseMs = 0, this.shown = "", this.meshes = new hx.l(xx)
      }
      ko(xx) {
        this.cells = xx, this.shown = "", 0 === xx.length && this.meshes.dispose()
      }
      afterRender(xx) {
        if (0 === this.cells.length) return;
        this.pulseMs += xx;
        const Hx = Jx[Math.floor(this.pulseMs / 160) % Jx.length],
          Ox = new hx.i,
          rx = [];
        for (let hx = 0; hx < this.cells.length; hx += 3) {
          const [xx, Kx, Jx] = [this.cells[hx], this.cells[hx + 1], this.cells[hx + 2]];
          this.api.isBlockInLoadedChunk(xx, Kx, Jx) && 0 === this.api.getBlockId(xx, Kx, Jx) && (Ox.add(xx, Kx, Jx, cx, Hx), rx.push(xx, Kx, Jx))
        }
        const Kx = `${Jx.indexOf(Hx)}|${rx.join(",")}`;
        Kx !== this.shown && (this.shown = Kx, this.meshes.show(Ox.toArray()))
      }
      dispose() {
        this.meshes.dispose(), this.cells = []
      }
    }
    var Sx = Ox(21),
      Dx = Ox(40841);
    const ox = "obQuestCardChanged",
      ix = "obBlockPop",
      Xx = "obPhaseParty";
    class Ix {
      constructor(xx) {
        this.getOneBlockPos = xx, this.card = ["none"], this.pointer = null, this.pending = null, this.holdTimeout = null
      }
      getCard() {
        return this.card
      }
      receiveCard(xx) {
        null === this.holdTimeout ? (this.card = xx, Sx.j.ao(ox, xx, !0), "task" === xx[0] && xx[4] && (this.holdTimeout = setTimeout((() => {
          this.holdTimeout = null;
          const xx = this.pending;
          this.pending = null, null !== xx && this.receiveCard(xx)
        }), 1e3))) : this.pending = xx
      }
      dispose() {
        null !== this.holdTimeout && (clearTimeout(this.holdTimeout), this.holdTimeout = null), this.pending = null
      }
      receivePop(xx) {
        Sx.j.ao(ix, xx, !0)
      }
      receiveParty(xx) {
        Sx.j.ao(Xx, xx, !0)
      }
      setPointer(xx) {
        this.pointer = xx
      }
      afterRender(xx) {
        const Hx = this.pointer;
        if (null === Hx) return;
        const Ox = this.getOneBlockPos(),
          rx = null === Ox ? null : xx.projectWorldPosToViewport([Ox[0] + .5, Ox[1] + 1.9, Ox[2] + .5]),
          Kx = null !== rx && rx.x >= 0 && rx.x <= 100 && rx.y >= 0 && rx.y <= 100;
        (0, Dx.f)(Hx, !Kx), Kx && (0, Dx.b)(Hx, Math.round(100 * rx.x) / 100, Math.round(100 * rx.y) / 100)
      }
    }
    var jx = Ox(2302),
      Nx = Ox(1770),
      Ax = Ox(1360),
      fx = Ox(1484);
    let Tx = 1;

    function ax() {
      const [xx, Hx] = (0, rx.useState)([]), [Ox, Kx] = (0, rx.useState)(null);
      return (0, Nx.e)(ix, (() => {
        const xx = {
          id: Tx++,
          driftRem: 6 * (Math.random() - .5)
        };
        Hx((Hx => [...Hx.slice(-4), xx])), setTimeout((() => {
          Hx((Hx => Hx.filter((Hx => Hx.id !== xx.id))))
        }), 900)
      })), (0, Nx.e)(Xx, (xx => {
        Kx({
          id: Tx++,
          wire: xx
        })
      })), (0, fx.jsxs)(fx.Fragment, {
        children: [(0, fx.jsx)("div", {
          className: "OBBlockPops",
          children: xx.map((xx => (0, fx.jsx)("div", {
            className: "OBBlockPop",
            style: {
              "--ob-pop-drift": `${xx.driftRem}rem`
            },
            children: (0, fx.jsx)("span", {
              className: "OBBlockPopPlus",
              children: "+1"
            })
          }, xx.id)))
        }), null !== Ox && (0, fx.jsx)(zx, {
          wire: Ox.wire,
          onDone: () => {
            Kx((xx => (null === xx || void 0 === xx ? void 0 : xx.id) === Ox.id ? null : xx))
          }
        }, Ox.id)]
      })
    }
    const Px = {
      Forest: "oneblockGame:phaseForest",
      Plains: "oneblockGame:phasePlains",
      Hills: "oneblockGame:phaseHills",
      Village: "oneblockGame:phaseVillage",
      Ocean: "oneblockGame:phaseOcean",
      Blossom: "oneblockGame:phaseBlossom",
      Caves: "oneblockGame:phaseCaves",
      Jungle: "oneblockGame:phaseJungle",
      Desert: "oneblockGame:phaseDesert",
      Ruins: "oneblockGame:phaseRuins",
      Swamp: "oneblockGame:phaseSwamp",
      Dungeon: "oneblockGame:phaseDungeon",
      Frozen: "oneblockGame:phaseFrozen",
      Mountains: "oneblockGame:phaseMountains",
      Rainbow: "oneblockGame:phaseRainbow",
      Volcano: "oneblockGame:phaseVolcano",
      Moon: "oneblockGame:phaseMoon"
    };

    function zx(xx) {
      let {
        wire: Hx,
        onDone: Ox
      } = xx;
      const {
        t: Kx
      } = (0, Ax.D)(), [hx, cx, Jx, tx] = Hx, Sx = Object.hasOwn(Px, hx) ? Kx(Px[hx]) : hx, Dx = (0, rx.useRef)(Ox);
      return Dx.current = Ox, (0, rx.useEffect)((() => {
        const xx = setTimeout((() => {
          Dx.current()
        }), 5200);
        return () => {
          clearTimeout(xx)
        }
      }), []), (0, fx.jsxs)("div", {
        className: "OBPhaseParty",
        role: "status",
        children: [(0, fx.jsx)("div", {
          className: "OBPhasePartyConfetti",
          children: Array.from({
            length: 26
          }, ((xx, Hx) => (0, fx.jsx)("span", {
            style: {
              "--ob-confetti-x": 37 * Hx % 100 + "%",
              "--ob-confetti-delay": Hx % 7 * 90 + "ms",
              "--ob-confetti-spin": "" + (Hx % 2 === 0 ? 1 : -1)
            }
          }, Hx)))
        }), (0, fx.jsxs)("div", {
          className: "OBPhasePartyPanel",
          style: {
            "--ob-phase-colour": cx
          },
          children: [(0, fx.jsx)("div", {
            className: "OBPhasePartyTitle",
            children: Kx("oneblockGame:obPartyUnlocked", {
              phase: Sx
            })
          }), Jx.length > 0 && (0, fx.jsxs)("div", {
            className: "OBPhasePartyNew",
            children: [(0, fx.jsx)("span", {
              className: "OBPhasePartyNewLabel",
              children: Kx("oneblockGame:obPartyNewBlocks")
            }), Jx.map((xx => (0, fx.jsx)("span", {
              className: "OBPhasePartyBlock",
              children: (0, fx.jsx)(jx.b, {
                itemName: xx,
                amount: 1
              })
            }, xx)))]
          }), tx && (0, fx.jsxs)("div", {
            className: "OBPhasePartyGift",
            children: [(0, fx.jsx)("span", {
              className: "OBPhasePartyBlock",
              children: (0, fx.jsx)(jx.b, {
                itemName: "Chest",
                amount: 1
              })
            }), Kx("oneblockGame:obPartyGift")]
          })]
        })]
      })
    }
    var Wx = Ox(1271),
      Yx = Ox.n(Wx),
      Fx = Ox(36131);
    const ux = {
      mine_1: {
        icon: "Wood Pickaxe",
        key: "oneblockGame:obCardMineFirst",
        touchKey: "oneblockGame:obCardMineFirstTouch"
      },
      mine_5: {
        icon: "Wood Pickaxe",
        key: "oneblockGame:obCardMine"
      },
      mine_10: {
        icon: "Wood Pickaxe",
        key: "oneblockGame:obCardMine"
      },
      collect_dirt: {
        icon: "Dirt",
        key: "oneblockGame:obCardCollect"
      },
      place_5: {
        icon: "Dirt",
        key: "oneblockGame:obPlaceHint",
        touchKey: "oneblockGame:obPlaceHintTouch"
      },
      place_3: {
        icon: "Dirt",
        key: "oneblockGame:obPlaceHint",
        touchKey: "oneblockGame:obPlaceHintTouch"
      },
      reach_plains: {
        icon: "Grass Block",
        key: "oneblockGame:obCardPlains"
      },
      collect_coins: {
        icon: "Gold Coin",
        key: "oneblockGame:obCardCoins"
      }
    };

    function dx(xx) {
      let {
        hud: Hx
      } = xx;
      const Ox = (0, Nx.i)(ox, Hx.getCard());
      if ("none" === Ox[0] || void 0 === ux[Ox[1]]) return null;
      const [, rx, Kx, hx, cx, Jx, tx, Sx, Dx, ix] = Ox;
      return (0, fx.jsxs)(fx.Fragment, {
        children: [(0, fx.jsx)(Gx, {
          task: ux[rx],
          progress: Kx,
          goal: hx,
          completed: cx,
          mineFirst: Jx,
          pickBlockKey: ix,
          plains: "reach_plains" === rx ? null : {
            blocksMined: tx,
            plainsAt: Sx
          },
          touch: Dx
        }, rx), "mine_1" === rx && 0 === Kx && !cx && (0, fx.jsx)(Mx, {
          hud: Hx
        })]
      })
    }

    function Gx(xx) {
      let {
        task: Hx,
        progress: Ox,
        goal: Kx,
        completed: hx,
        mineFirst: cx,
        pickBlockKey: Jx,
        plains: tx,
        touch: Sx
      } = xx;
      const {
        t: Dx
      } = (0, Ax.D)(), [ox, ix] = (0, rx.useState)(null), Xx = (0, Fx.n)(ox);
      let Ix = Dx(Sx && Hx.touchKey ? Hx.touchKey : Hx.key);
      return null !== Jx ? Ix = Dx("oneblockGame:obPickABlock", {
        key: Jx
      }) : cx > 0 && (Ix = Dx("oneblockGame:obMineFirst", {
        count: cx
      })), (0, fx.jsx)("div", {
        className: Yx()("OBQuestCardContainer", {
          Below: Xx
        }),
        children: (0, fx.jsxs)("div", {
          ref: ix,
          className: Yx()("OBQuestCard", {
            Completed: hx,
            Short: cx > 0 || null !== Jx
          }),
          role: "status",
          children: [(0, fx.jsxs)("span", {
            className: "OBQuestCardIcon",
            children: [(0, fx.jsx)(jx.b, {
              itemName: Hx.icon,
              amount: 1
            }), hx && (0, fx.jsx)("span", {
              className: "OBQuestCardTick"
            })]
          }), (0, fx.jsxs)("div", {
            className: "OBQuestCardBody",
            children: [(0, fx.jsx)("div", {
              className: "OBQuestCardLine SmallTextBold",
              children: Ix
            }), Kx > 1 && (0, fx.jsx)(bx, {
              className: "OBQuestCardTaskBar",
              progress: Ox,
              goal: Kx
            }), null !== tx && tx.blocksMined < tx.plainsAt && (0, fx.jsxs)("div", {
              className: "OBQuestCardPlains",
              children: [(0, fx.jsx)("span", {
                className: "OBQuestCardPlainsLabel",
                children: Dx("oneblockGame:obCardPlainsIn", {
                  count: tx.plainsAt - tx.blocksMined
                })
              }), (0, fx.jsx)(bx, {
                className: "OBQuestCardPlainsBar",
                progress: tx.blocksMined,
                goal: tx.plainsAt,
                hideCount: !0
              })]
            })]
          }), hx && (0, fx.jsx)("span", {
            className: "OBQuestCardBurst"
          })]
        })
      })
    }

    function bx(xx) {
      let {
        className: Hx,
        progress: Ox,
        goal: rx,
        hideCount: Kx = !1
      } = xx;
      const hx = Math.min(Ox, rx);
      return (0, fx.jsxs)("div", {
        className: Yx()("OBQuestCardBar", Hx),
        children: [(0, fx.jsx)("div", {
          className: "OBQuestCardBarTrack",
          role: "progressbar",
          "aria-valuemin": 0,
          "aria-valuemax": rx,
          "aria-valuenow": hx,
          children: (0, fx.jsx)("div", {
            className: "OBQuestCardBarFill",
            style: {
              transform: `scaleX(${rx>0?hx/rx:0})`
            }
          })
        }), !Kx && (0, fx.jsxs)("span", {
          className: "OBQuestCardBarCount",
          children: [hx, "/", rx]
        })]
      })
    }

    function Mx(xx) {
      let {
        hud: Hx
      } = xx;
      return (0, fx.jsx)("div", {
        ref: xx => {
          Hx.setPointer(xx)
        },
        className: "OBBlockPointer",
        hidden: !0,
        children: (0, fx.jsx)("span", {
          className: "OBBlockPointerArrow"
        })
      })
    }
    const Qx = {
      Maverick: "Portal Config",
      "Bling Bling": "Bank",
      Fred: "Farmer",
      Spencer: "Painter's Guild",
      Lorenzo: "Monster Hunter's Guild",
      Gill: "Farmer's Guild",
      Wren: "Travelling Trader"
    };
    const mx = 6400;

    function sx(xx, Hx) {
      const Ox = Math.ceil((xx - 3200) / mx);
      if (Ox !== Math.ceil((Hx - 3200) / mx) || Ox <= 0) return null;
      const rx = Ox * mx + 6;
      return [rx, 10, rx]
    }
    const nx = function(xx, Hx, Ox, hx) {
      let cx, {
          localPlayerId: Jx
        } = hx,
        Sx = [],
        Dx = null,
        ox = null;
      const ix = new Ix((() => {
        const xx = cx.getPositionView(Jx);
        return null === xx ? null : sx(xx[0], xx[2])
      }));
      return {
        onCreate: xx => {
          cx = xx, Dx = new tx(cx), ox = (0, Kx.L)((0, rx.createElement)(rx.Fragment, null, (0, rx.createElement)(dx, {
            hud: ix
          }), (0, rx.createElement)(ax)))
        },
        onClose: () => {
          var xx, Hx;
          null === (xx = ox) || void 0 === xx || xx(), ix.dispose(), null === (Hx = Dx) || void 0 === Hx || Hx.dispose(), Dx = null
        },
        onReceivedMessageFromServer: (xx, Hx) => {
          if ("oneBlockNextBlocks" === xx) Sx = Hx.blocks.map((xx => cx.blockNameToBlockId(xx)));
          else if ("obQuestCard" === xx) ix.receiveCard(Hx);
          else if ("obGhostLedge" === xx) {
            var Ox;
            null === (Ox = Dx) || void 0 === Ox || Ox.ko(Hx)
          } else "obBlockPop" === xx ? ix.receivePop(Hx) : "obPhaseParty" === xx && ix.receiveParty(Hx)
        },
        onAfterRender: (xx, Hx) => {
          var Ox;
          null === (Ox = Dx) || void 0 === Ox || Ox.afterRender(xx), ix.afterRender(Hx)
        },
        xi: () => {
          if (0 === Sx.length) return;
          const xx = cx.getPositionView(Jx),
            Hx = sx(xx[0], xx[2]);
          if (!Hx) return;
          const [Ox, rx, Kx] = Hx;
          if (cx.isBlockInLoadedChunk(Ox, rx, Kx) && 0 === cx.getBlockId(Ox, rx, Kx)) {
            const xx = Sx.shift();
            cx.setBlockId(Ox, rx, Kx, xx)
          }
        },
        onPlayerAltAction: (xx, Hx, Ox, rx, Kx, hx) => {
          ! function(xx, Hx, Ox, rx) {
            if (!Ox || "Mesh" !== xx.getEntityType(Ox)) return !1;
            const Kx = Qx[xx.getEntityName(Ox)];
            !!Kx && xx.openShop(Hx, rx, Kx)
          }(cx, xx, hx, !1)
        }
      }
    }
  },
  41924: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      b: () => Jx,
      c: () => tx,
      g: () => cx,
      i: () => Sx,
      l: () => Dx
    });
    var rx = Ox(41932),
      Kx = Ox(40871);
    const hx = .35,
      cx = {
        size: .9,
        alpha: .35,
        crossed: !1
      },
      Jx = {
        size: 1.04,
        alpha: .45,
        crossed: !0
      },
      tx = [.95, .2, .15];
    class Sx {
      constructor() {
        this.groups = []
      }
      add(xx, Hx, Ox, Kx, hx) {
        let cx = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : rx.d;
        for (const rx of this.groups)
          if (ix(rx, Kx, hx)) return rx.cells.push(xx, Hx, Ox), void rx.boxes.push(cx);
        this.groups.push({
          rgb: Kx,
          look: hx,
          cells: [xx, Hx, Ox],
          boxes: [cx]
        })
      }
      toArray() {
        return this.groups
      }
    }
    class Dx {
      constructor(xx) {
        this.api = xx, this.shown = []
      }
      show(xx) {
        const Hx = [];
        for (const Ox of xx) {
          const xx = this.shown.findIndex((xx => {
            let {
              group: Hx
            } = xx;
            return ix(Hx, Ox.rgb, Ox.look) && Xx(Hx, Ox)
          })); - 1 === xx ? Hx.push(this.build(Ox)) : (Hx.push(this.shown[xx]), this.shown.splice(xx, 1))
        }
        this.dispose(), this.shown = Hx
      }
      dispose() {
        for (const {
            meshes: xx
          }
          of this.shown)
          for (const Hx of xx) this.api.disposeGameMesh(Hx);
        this.shown = []
      }
      build(xx) {
        const {
          rgb: Hx,
          look: Ox,
          boxes: rx
        } = xx, cx = [Hx[0] + (1 - Hx[0]) * hx, Hx[1] + (1 - Hx[1]) * hx, Hx[2] + (1 - Hx[2]) * hx], Jx = [this.buildMesh(xx.cells, Hx, Ox.alpha, ((xx, Hx, Kx, hx) => {
          ox(xx, Hx, Kx, rx[hx], Ox.size, !1)
        })), this.buildMesh(xx.cells, cx, Ox.alpha, ((xx, Hx, Kx, hx) => {
          ox(xx, Hx, Kx, rx[hx], Ox.size, !0)
        }))];
        return Ox.crossed && Jx.push(this.buildMesh(xx.cells, Hx, .9, ((xx, Hx, rx) => {
          (0, Kx.g)(xx, Hx, rx, Ox.size + .01, .12)
        }))), {
          group: xx,
          meshes: Jx
        }
      }
      buildMesh(xx, Hx, Ox, rx) {
        const Kx = [xx[0], xx[1], xx[2]],
          hx = [],
          cx = [];
        for (let Jx = 0; Jx < xx.length; Jx += 3) rx(hx, cx, [xx[Jx] - Kx[0] + .5, xx[Jx + 1] - Kx[1] + .5, xx[Jx + 2] - Kx[2] + .5], Jx / 3);
        return this.api.createGameMesh({
          positions: hx,
          indices: cx
        }, {
          rgb: [Hx[0], Hx[1], Hx[2]],
          alpha: Ox
        }, Kx)
      }
    }

    function ox(xx, Hx, Ox, rx, hx, cx) {
      for (let Jx = 0; Jx < rx.length; Jx += 6) {
        const tx = [0, 0, 0],
          Sx = [0, 0, 0];
        for (let xx = 0; xx < 3; xx++) tx[xx] = Ox[xx] + ((rx[Jx + xx] + rx[Jx + xx + 3]) / 2 - .5) * hx, Sx[xx] = (rx[Jx + xx + 3] - rx[Jx + xx]) * hx;
        (0, Kx.b)(xx, Hx, tx, Sx, cx)
      }
    }

    function ix(xx, Hx, Ox) {
      return xx.rgb[0] === Hx[0] && xx.rgb[1] === Hx[1] && xx.rgb[2] === Hx[2] && xx.look === Ox
    }

    function Xx(xx, Hx) {
      if (xx.cells.length !== Hx.cells.length) return !1;
      for (let Ox = 0; Ox < xx.cells.length; Ox++)
        if (xx.cells[Ox] !== Hx.cells[Ox]) return !1;
      return xx.boxes.every(((xx, Ox) => xx === Hx.boxes[Ox]))
    }
  },
  40841: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      b: () => cx,
      f: () => hx
    });
    const rx = new WeakMap;

    function Kx(xx) {
      let Hx = rx.get(xx);
      return Hx || (Hx = {
        hidden: xx.hidden,
        x: NaN,
        y: NaN
      }, rx.set(xx, Hx)), Hx
    }

    function hx(xx, Hx) {
      const Ox = Kx(xx);
      Ox.hidden !== Hx && (Ox.hidden = Hx, xx.hidden = Hx)
    }

    function cx(xx, Hx, Ox) {
      const rx = Kx(xx);
      rx.x === Hx && rx.y === Ox || (rx.x = Hx, rx.y = Ox, xx.style.translate = `${Hx}vw ${Ox}vh`)
    }
  },
  41932: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      d: () => cx,
      e: () => ox
    });
    var rx = Ox(10785),
      Kx = Ox(10814),
      hx = Ox(10824);
    const cx = [0, 0, 0, 1, 1, 1],
      Jx = (0, Kx.c)([
        [2, 0, 2, 6, 6, 6]
      ]),
      tx = (0, Kx.c)([
        [3, 0, 3, 5, 5, 5]
      ]),
      Sx = (0, Kx.c)([
        [3, 3, 3, 5, 8, 5]
      ]),
      Dx = [0, 1, 2, 3].map((xx => (0, Kx.c)((0, Kx.k)([
        [3, 2, 0, 5, 7, 3]
      ], xx))));

    function ox(xx) {
      const {
        MN: Hx,
        model: Ox,
        blockModel: Kx,
        meta: ox
      } = rx.i[xx];
      return void 0 !== Hx ? Hx : "CentreCross" === Ox ? Jx : null !== Kx && void 0 !== Kx && Kx.startsWith("torch") ? ox.halfblockPlacement === hx.e.side ? Dx[ox.rot - 1] : ox.halfblockPlacement === hx.e.top ? Sx : tx : cx
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);