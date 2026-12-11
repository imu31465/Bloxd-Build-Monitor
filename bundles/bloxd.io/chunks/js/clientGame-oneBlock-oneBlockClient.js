export const id = 28;
export const ids = [28];
export const modules = {
  37679: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      B: () => bx,
      c: () => dx,
      f: () => Sx,
      g: () => jx,
      h: () => Yx,
      j: () => fx,
      m: () => cx,
      o: () => Tx,
      q: () => px,
      t: () => Gx,
      u: () => ux,
      v: () => ax,
      z: () => hx
    });
    var Kx = Hx(76),
      rx = Hx(4629),
      vx = Hx(4149),
      Bx = Hx(30),
      ox = Hx(6116);
    const fx = 8,
      cx = "InGameHeaderContainer",
      Tx = "TopRightElements",
      px = "TopRightAlerts";

    function hx(xx) {
      const [Ex] = (0, rx.d)(), [Hx, vx] = (0, Kx.useState)(!1);
      return (0, Kx.useLayoutEffect)((() => {
        if (!xx) return;
        const Ex = document.querySelector(`.${cx}`),
          Hx = document.querySelector(`.${Tx}`),
          Kx = () => {
            const Kx = xx.getBoundingClientRect(),
              rx = Ex ? Ex.getBoundingClientRect().right : 0,
              Bx = Hx ? Hx.getBoundingClientRect().left : window.innerWidth,
              ox = Kx.left < rx + fx,
              cx = Kx.right > Bx - fx;
            vx(ox || cx)
          };
        Kx();
        const rx = new ResizeObserver(Kx);
        return rx.observe(xx), Ex && rx.observe(Ex), Hx && rx.observe(Hx), () => {
          rx.disconnect()
        }
      }), [xx, Ex]), Hx
    }
    const Px = `.InGameUi .${cx}`,
      Zx = [Px, ".InGameUi .TopRightIcons", ".InGameUi .TopRightElementsRight"],
      jx = `.InGameUi .${Tx}`,
      Yx = `${jx} .${ox.d}`,
      Sx = "cornerPushed",
      dx = 1e3;

    function Gx(xx, Ex, Hx) {
      for (const Kx of Hx) Ex.includes(Kx) || xx.observe(Kx);
      for (const Kx of Ex) Hx.includes(Kx) || xx.unobserve(Kx);
      return Hx
    }

    function ux(xx, Ex) {
      return Rx(xx).some((xx => tx(xx, Ex)))
    }

    function ax(xx, Ex) {
      return Rx(xx).some((xx => {
        var Hx;
        return xx.getBoundingClientRect().bottom > Ex.top && 0 !== (null === (Hx = xx.closest(`.${ox.h}-exit`)) || void 0 === Hx ? void 0 : Hx.getBoundingClientRect().height) && tx(xx, Ex)
      }))
    }

    function Rx(xx) {
      return Array.from(xx.querySelectorAll(`:scope > .${ox.h} .NotificationToast`))
    }

    function tx(xx, Ex) {
      const Hx = xx.getBoundingClientRect(),
        Kx = new DOMMatrixReadOnly(getComputedStyle(xx).transform).m41;
      return Hx.width > 0 && Ex.left < Hx.right - Kx + fx && Ex.right > Hx.left - Kx - fx
    }
    const Ax = {
      top: null,
      bottom: null,
      belowToasts: null
    };

    function bx(xx) {
      let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : xx,
        Hx = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        rx = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const [ox, cx] = (0, Kx.useState)(Ax), Tx = (0, Kx.useRef)(null);
      return (0, Kx.useLayoutEffect)((() => {
        if (!xx) return;
        const Kx = new ResizeObserver((() => {
          Rx()
        }));
        Kx.observe(xx), Ex && Ex !== xx && Kx.observe(Ex);
        let ox = [],
          hx = null;

        function Sx(xx, Ex, Hx) {
          cx((Kx => Kx.top === xx && Kx.bottom === Ex && Kx.belowToasts === Hx ? Kx : {
            top: xx,
            bottom: Ex,
            belowToasts: Hx
          }))
        }

        function ax(xx) {
          var Hx, Kx;
          const rx = null !== (Hx = null === Ex || void 0 === Ex || null === (Kx = Ex.offsetParent) || void 0 === Kx ? void 0 : Kx.getBoundingClientRect().top) && void 0 !== Hx ? Hx : 0;
          return Math.ceil(xx + fx / 2) - Math.round(rx)
        }

        function Rx() {
          var Ex;
          const vx = xx.getBoundingClientRect(),
            Bx = Math.ceil(vx.bottom),
            cx = function() {
              var xx, Ex;
              const Hx = Zx.map((xx => document.querySelector(xx))).filter((xx => null !== xx));
              hx = rx ? document.querySelector(Yx) : null;
              const vx = null === (xx = hx) || void 0 === xx ? void 0 : xx.closest(jx),
                Bx = null === (Ex = hx) || void 0 === Ex ? void 0 : Ex.closest(`.${px}`);
              return ox = Gx(Kx, ox, hx && vx && Bx ? [...Hx, hx, vx, Bx] : Hx), Hx
            }(),
            Tx = function(xx) {
              if (!hx) return null;
              const Ex = hx.getBoundingClientRect();
              return Ex.height <= 0 ? null : ux(hx, xx) ? ax(Ex.bottom) : null
            }(vx),
            dx = cx.filter((xx => {
              const Ex = xx.getBoundingClientRect();
              return Ex.width > 0 && Ex.height > 0 && vx.left < Ex.right + fx && vx.right > Ex.left - fx
            }));
          if (0 === dx.length && !Hx) return void Sx(null, Bx, Tx);
          const Rx = cx.find((xx => xx.matches(Px)));
          Sx(ax(Math.max(null !== (Ex = null === Rx || void 0 === Rx ? void 0 : Rx.getBoundingClientRect().bottom) && void 0 !== Ex ? Ex : 0, ...dx.map((xx => xx.getBoundingClientRect().bottom)))), Bx, Tx)
        }
        Tx.current = Rx;
        const tx = setInterval(Rx, dx);
        Rx(), window.addEventListener("resize", Rx);
        const Ax = (0, Bx.p)(vx.h, Rx);
        return () => {
          Tx.current = null, Kx.disconnect(), clearInterval(tx), window.removeEventListener("resize", Rx), Ax()
        }
      }), [xx, Ex, Hx, rx]), (0, Kx.useLayoutEffect)((() => {
        var xx;
        null === (xx = Tx.current) || void 0 === xx || xx.call(Tx)
      }), [ox.top, ox.belowToasts]), ox
    }
  },
  64141: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      c: () => fx,
      f: () => Bx,
      i: () => ox,
      l: () => cx,
      m: () => px,
      n: () => hx,
      o: () => Tx
    });
    const Kx = [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1],
      rx = [0, 1, 2, 0, 2, 3],
      vx = [4, 5];

    function Bx(xx, Ex, Hx, Kx, rx) {
      for (let Bx = 0; Bx < 6; Bx++) vx.includes(Bx) === rx && Px(xx, Ex, Hx, Kx, Bx)
    }

    function ox(xx, Ex, Hx, Kx) {
      for (let rx = 0; rx < 6; rx++) Px(xx, Ex, Hx, Kx, rx)
    }

    function fx(xx, Ex, Hx, Kx, rx) {
      for (let vx = 0; vx < 3; vx++) {
        const [Bx, fx] = [(vx + 1) % 3, (vx + 2) % 3];
        for (const cx of [-1, 1])
          for (const Tx of [-1, 1]) {
            const px = [Hx[0], Hx[1], Hx[2]];
            px[Bx] += cx * Kx[Bx] / 2, px[fx] += Tx * Kx[fx] / 2;
            const hx = [rx, rx, rx];
            hx[vx] = Kx[vx] + rx, ox(xx, Ex, px, hx)
          }
      }
    }

    function cx(xx, Ex, Hx, vx, Bx) {
      for (let ox = 0; ox < 6; ox++)
        for (const fx of [0, 1]) {
          const [cx, Tx, px] = [fx + 2, fx + 1, (fx + 3) % 4], hx = xx.length / 3;
          for (const [Ex, rx] of [
              [fx, Tx],
              [cx, Tx],
              [cx, px],
              [fx, px]
            ])
            for (let fx = 0; fx < 3; fx++) {
              const cx = Kx[3 * (4 * ox + Ex) + fx],
                Tx = Kx[3 * (4 * ox + rx) + fx];
              xx.push((cx + (Tx - cx) * Bx) * vx / 2 + Hx[fx])
            }
          for (const xx of rx) Ex.push(hx + xx)
        }
    }

    function Tx(xx, Ex, Hx) {
      const Kx = [Ex[0] - xx[0], Ex[1] - xx[1], Ex[2] - xx[2]],
        rx = [(xx[0] + Ex[0]) / 2, (xx[1] + Ex[1]) / 2, (xx[2] + Ex[2]) / 2],
        vx = [];
      for (let Bx = 0; Bx < 3; Bx++) {
        const ox = (Bx + 1) % 3,
          fx = (Bx + 2) % 3;
        for (const cx of [xx[ox], Ex[ox]])
          for (const Tx of [xx[fx], Ex[fx]]) {
            const xx = [0, 0, 0],
              Ex = [Hx, Hx, Hx];
            xx[Bx] = rx[Bx], Ex[Bx] = Kx[Bx] + Hx, xx[ox] = cx, xx[fx] = Tx, vx.push([xx, Ex])
          }
      }
      return vx
    }

    function px(xx, Ex, Hx) {
      const Kx = Ex[0][0],
        rx = [],
        vx = [];
      for (const [Bx, fx] of Ex) ox(rx, vx, [Bx[0] - Kx[0], Bx[1] - Kx[1], Bx[2] - Kx[2]], fx);
      return xx.createGameMesh({
        positions: rx,
        indices: vx
      }, Hx, Kx)
    }

    function hx(xx, Ex, Hx, Kx) {
      const rx = [],
        vx = [];
      for (const [Bx, fx, cx, Tx, px, hx] of Ex) ox(rx, vx, [Tx + .5, px + .5, hx + .5], [Bx, fx, cx]);
      return xx.createGameMesh({
        positions: rx,
        indices: vx
      }, Hx, Kx)
    }

    function Px(xx, Ex, Hx, vx, Bx) {
      let [ox, fx, cx] = Hx, [Tx, px, hx] = vx;
      const Px = xx.length / 3;
      for (let rx = 4 * Bx; rx < 4 * Bx + 4; rx++) xx.push(Kx[3 * rx] * Tx / 2 + ox, Kx[3 * rx + 1] * px / 2 + fx, Kx[3 * rx + 2] * hx / 2 + cx);
      for (const Kx of rx) Ex.push(Px + Kx)
    }
  },
  64638: (xx, Ex, Hx) => {
    Hx.r(Ex), Hx.d(Ex, {
      default: () => Vx
    });
    var Kx = Hx(76),
      rx = Hx(4058),
      vx = Hx(64643);
    const Bx = [1, .62, .05],
      ox = [.35, .45, .55, .65, .55, .45].map((xx => ({
        size: .85,
        alpha: xx,
        crossed: !1
      })));
    class fx {
      constructor(xx) {
        this.api = xx, this.cells = [], this.meshes = void 0, this.pulseMs = 0, this.shown = "", this.meshes = new vx.l(xx)
      }
      Lp(xx) {
        this.cells = xx, this.shown = "", 0 === xx.length && this.meshes.dispose()
      }
      afterRender(xx) {
        if (0 === this.cells.length) return;
        this.pulseMs += xx;
        const Ex = ox[Math.floor(this.pulseMs / 160) % ox.length],
          Hx = new vx.j,
          Kx = [];
        for (let vx = 0; vx < this.cells.length; vx += 3) {
          const [xx, rx, ox] = [this.cells[vx], this.cells[vx + 1], this.cells[vx + 2]];
          this.api.isBlockInLoadedChunk(xx, rx, ox) && 0 === this.api.getBlockId(xx, rx, ox) && (Hx.add(xx, rx, ox, Bx, Ex), Kx.push(xx, rx, ox))
        }
        const rx = `${ox.indexOf(Ex)}|${Kx.join(",")}`;
        rx !== this.shown && (this.shown = rx, this.meshes.show(Hx.toArray()))
      }
      dispose() {
        this.meshes.dispose(), this.cells = []
      }
    }
    var cx = Hx(30),
      Tx = Hx(64284);
    const px = "obQuestCardChanged",
      hx = "obBlockPop",
      Px = "obPhaseParty";
    class Zx {
      constructor(xx) {
        this.getOneBlockPos = xx, this.card = ["none"], this.pointer = null, this.pending = null, this.holdTimeout = null
      }
      getCard() {
        return this.card
      }
      receiveCard(xx) {
        null === this.holdTimeout ? (this.card = xx, cx.l.ap(px, xx, !0), "task" === xx[0] && xx[4] && (this.holdTimeout = setTimeout((() => {
          this.holdTimeout = null;
          const xx = this.pending;
          this.pending = null, null !== xx && this.receiveCard(xx)
        }), 1e3))) : this.pending = xx
      }
      dispose() {
        null !== this.holdTimeout && (clearTimeout(this.holdTimeout), this.holdTimeout = null), this.pending = null
      }
      receivePop(xx) {
        cx.l.ap(hx, xx, !0)
      }
      receiveParty(xx) {
        cx.l.ap(Px, xx, !0)
      }
      setPointer(xx) {
        this.pointer = xx
      }
      afterRender(xx) {
        const Ex = this.pointer;
        if (null === Ex) return;
        const Hx = this.getOneBlockPos(),
          Kx = null === Hx ? null : xx.projectWorldPosToViewport([Hx[0] + .5, Hx[1] + 1.9, Hx[2] + .5]),
          rx = null !== Kx && Kx.x >= 0 && Kx.x <= 100 && Kx.y >= 0 && Kx.y <= 100;
        (0, Tx.d)(Ex, !rx), rx && (0, Tx.b)(Ex, Math.round(100 * Kx.x) / 100, Math.round(100 * Kx.y) / 100)
      }
    }
    var jx = Hx(2557),
      Yx = Hx(1766),
      Sx = Hx(1391),
      dx = Hx(1482);
    let Gx = 1;

    function ux() {
      const [xx, Ex] = (0, Kx.useState)([]), [Hx, rx] = (0, Kx.useState)(null);
      return (0, Yx.g)(hx, (() => {
        const xx = {
          id: Gx++,
          driftRem: 6 * (Math.random() - .5)
        };
        Ex((Ex => [...Ex.slice(-4), xx])), setTimeout((() => {
          Ex((Ex => Ex.filter((Ex => Ex.id !== xx.id))))
        }), 900)
      })), (0, Yx.g)(Px, (xx => {
        rx({
          id: Gx++,
          wire: xx
        })
      })), (0, dx.jsxs)(dx.Fragment, {
        children: [(0, dx.jsx)("div", {
          className: "OBBlockPops",
          children: xx.map((xx => (0, dx.jsx)("div", {
            className: "OBBlockPop",
            style: {
              "--ob-pop-drift": `${xx.driftRem}rem`
            },
            children: (0, dx.jsx)("span", {
              className: "OBBlockPopPlus",
              children: "+1"
            })
          }, xx.id)))
        }), null !== Hx && (0, dx.jsx)(Rx, {
          wire: Hx.wire,
          onDone: () => {
            rx((xx => (null === xx || void 0 === xx ? void 0 : xx.id) === Hx.id ? null : xx))
          }
        }, Hx.id)]
      })
    }
    const ax = {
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
      Moon: "oneblockGame:phaseMoon",
      Canyon: "oneblockGame:phaseCanyon",
      Abyss: "oneblockGame:phaseAbyss"
    };

    function Rx(xx) {
      let {
        wire: Ex,
        onDone: Hx
      } = xx;
      const {
        t: rx
      } = (0, Sx.J)(), [vx, Bx, ox, fx] = Ex, cx = Object.hasOwn(ax, vx) ? rx(ax[vx]) : vx, Tx = (0, Kx.useRef)(Hx);
      return Tx.current = Hx, (0, Kx.useEffect)((() => {
        const xx = setTimeout((() => {
          Tx.current()
        }), 5200);
        return () => {
          clearTimeout(xx)
        }
      }), []), (0, dx.jsxs)("div", {
        className: "OBPhaseParty",
        role: "status",
        children: [(0, dx.jsx)("div", {
          className: "OBPhasePartyConfetti",
          children: Array.from({
            length: 26
          }, ((xx, Ex) => (0, dx.jsx)("span", {
            style: {
              "--ob-confetti-x": 37 * Ex % 100 + "%",
              "--ob-confetti-delay": Ex % 7 * 90 + "ms",
              "--ob-confetti-spin": "" + (Ex % 2 === 0 ? 1 : -1)
            }
          }, Ex)))
        }), (0, dx.jsxs)("div", {
          className: "OBPhasePartyPanel",
          style: {
            "--ob-phase-colour": Bx
          },
          children: [(0, dx.jsx)("div", {
            className: "OBPhasePartyTitle",
            children: rx("oneblockGame:obPartyUnlocked", {
              phase: cx
            })
          }), ox.length > 0 && (0, dx.jsxs)("div", {
            className: "OBPhasePartyNew",
            children: [(0, dx.jsx)("span", {
              className: "OBPhasePartyNewLabel",
              children: rx("oneblockGame:obPartyNewBlocks")
            }), ox.map((xx => (0, dx.jsx)("span", {
              className: "OBPhasePartyBlock",
              children: (0, dx.jsx)(jx.e, {
                itemName: xx,
                amount: 1
              })
            }, xx)))]
          }), fx && (0, dx.jsxs)("div", {
            className: "OBPhasePartyGift",
            children: [(0, dx.jsx)("span", {
              className: "OBPhasePartyBlock",
              children: (0, dx.jsx)(jx.e, {
                itemName: "Chest",
                amount: 1
              })
            }), rx("oneblockGame:obPartyGift")]
          })]
        })]
      })
    }
    var tx = Hx(1311),
      Ax = Hx.n(tx),
      bx = Hx(37679);
    const Qx = {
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

    function nx(xx) {
      let {
        hud: Ex
      } = xx;
      const Hx = (0, Yx.j)(px, Ex.getCard());
      if ("none" === Hx[0] || void 0 === Qx[Hx[1]]) return null;
      const [, Kx, rx, vx, Bx, ox, fx, cx, Tx, hx] = Hx;
      return (0, dx.jsxs)(dx.Fragment, {
        children: [(0, dx.jsx)(wx, {
          task: Qx[Kx],
          progress: rx,
          goal: vx,
          completed: Bx,
          mineFirst: ox,
          pickBlockKey: hx,
          plains: "reach_plains" === Kx ? null : {
            blocksMined: fx,
            plainsAt: cx
          },
          touch: Tx
        }, Kx), "mine_1" === Kx && 0 === rx && !Bx && (0, dx.jsx)(Fx, {
          hud: Ex
        })]
      })
    }

    function wx(xx) {
      let {
        task: Ex,
        progress: Hx,
        goal: rx,
        completed: vx,
        mineFirst: Bx,
        pickBlockKey: ox,
        plains: fx,
        touch: cx
      } = xx;
      const {
        t: Tx
      } = (0, Sx.J)(), [px, hx] = (0, Kx.useState)(null), Px = (0, bx.z)(px);
      let Zx = Tx(cx && Ex.touchKey ? Ex.touchKey : Ex.key);
      return null !== ox ? Zx = Tx("oneblockGame:obPickABlock", {
        key: ox
      }) : Bx > 0 && (Zx = Tx("oneblockGame:obMineFirst", {
        count: Bx
      })), (0, dx.jsx)("div", {
        className: Ax()("OBQuestCardContainer", {
          Below: Px
        }),
        children: (0, dx.jsxs)("div", {
          ref: hx,
          className: Ax()("OBQuestCard", {
            Completed: vx,
            Short: Bx > 0 || null !== ox
          }),
          role: "status",
          children: [(0, dx.jsxs)("span", {
            className: "OBQuestCardIcon",
            children: [(0, dx.jsx)(jx.e, {
              itemName: Ex.icon,
              amount: 1
            }), vx && (0, dx.jsx)("span", {
              className: "OBQuestCardTick"
            })]
          }), (0, dx.jsxs)("div", {
            className: "OBQuestCardBody",
            children: [(0, dx.jsx)("div", {
              className: "OBQuestCardLine SmallTextBold",
              children: Zx
            }), rx > 1 && (0, dx.jsx)(Dx, {
              className: "OBQuestCardTaskBar",
              progress: Hx,
              goal: rx
            }), null !== fx && fx.blocksMined < fx.plainsAt && (0, dx.jsxs)("div", {
              className: "OBQuestCardPlains",
              children: [(0, dx.jsx)("span", {
                className: "OBQuestCardPlainsLabel",
                children: Tx("oneblockGame:obCardPlainsIn", {
                  count: fx.plainsAt - fx.blocksMined
                })
              }), (0, dx.jsx)(Dx, {
                className: "OBQuestCardPlainsBar",
                progress: fx.blocksMined,
                goal: fx.plainsAt,
                hideCount: !0
              })]
            })]
          }), vx && (0, dx.jsx)("span", {
            className: "OBQuestCardBurst"
          })]
        })
      })
    }

    function Dx(xx) {
      let {
        className: Ex,
        progress: Hx,
        goal: Kx,
        hideCount: rx = !1
      } = xx;
      const vx = Math.min(Hx, Kx);
      return (0, dx.jsxs)("div", {
        className: Ax()("OBQuestCardBar", Ex),
        children: [(0, dx.jsx)("div", {
          className: "OBQuestCardBarTrack",
          role: "progressbar",
          "aria-valuemin": 0,
          "aria-valuemax": Kx,
          "aria-valuenow": vx,
          children: (0, dx.jsx)("div", {
            className: "OBQuestCardBarFill",
            style: {
              transform: `scaleX(${Kx>0?vx/Kx:0})`
            }
          })
        }), !rx && (0, dx.jsxs)("span", {
          className: "OBQuestCardBarCount",
          children: [vx, "/", Kx]
        })]
      })
    }

    function Fx(xx) {
      let {
        hud: Ex
      } = xx;
      return (0, dx.jsx)("div", {
        ref: xx => {
          Ex.setPointer(xx)
        },
        className: "OBBlockPointer",
        hidden: !0,
        children: (0, dx.jsx)("span", {
          className: "OBBlockPointerArrow"
        })
      })
    }
    const Xx = {
      Maverick: "Portal Config",
      "Bling Bling": "Bank",
      Fred: "Farmer",
      Spencer: "Painter's Guild",
      Lorenzo: "Monster Hunter's Guild",
      Gill: "Farmer's Guild",
      Wren: "Travelling Trader"
    };
    const qx = 6400;

    function gx(xx, Ex) {
      const Hx = Math.ceil((xx - 3200) / qx);
      if (Hx !== Math.ceil((Ex - 3200) / qx) || Hx <= 0) return null;
      const Kx = Hx * qx + 6;
      return [Kx, 10, Kx]
    }
    const Vx = function(xx, Ex, Hx, vx) {
      let Bx, {
          localPlayerId: ox
        } = vx,
        cx = [],
        Tx = null,
        px = null;
      const hx = new Zx((() => {
        const xx = Bx.getPositionView(ox);
        return null === xx ? null : gx(xx[0], xx[2])
      }));
      return {
        onCreate: xx => {
          Bx = xx, Tx = new fx(Bx), px = (0, rx.O)((0, Kx.createElement)(Kx.Fragment, null, (0, Kx.createElement)(nx, {
            hud: hx
          }), (0, Kx.createElement)(ux)))
        },
        onClose: () => {
          var xx, Ex;
          null === (xx = px) || void 0 === xx || xx(), hx.dispose(), null === (Ex = Tx) || void 0 === Ex || Ex.dispose(), Tx = null
        },
        onReceivedMessageFromServer: (xx, Ex) => {
          if ("oneBlockNextBlocks" === xx) cx = Ex.blocks.map((xx => Bx.blockNameToBlockId(xx)));
          else if ("obQuestCard" === xx) hx.receiveCard(Ex);
          else if ("obGhostLedge" === xx) {
            var Hx;
            null === (Hx = Tx) || void 0 === Hx || Hx.Lp(Ex)
          } else "obBlockPop" === xx ? hx.receivePop(Ex) : "obPhaseParty" === xx && hx.receiveParty(Ex)
        },
        onAfterRender: (xx, Ex) => {
          var Hx;
          null === (Hx = Tx) || void 0 === Hx || Hx.afterRender(xx), hx.afterRender(Ex)
        },
        zp: () => {
          if (0 === cx.length) return;
          const xx = Bx.getPositionView(ox),
            Ex = gx(xx[0], xx[2]);
          if (!Ex) return;
          const [Hx, Kx, rx] = Ex;
          if (Bx.isBlockInLoadedChunk(Hx, Kx, rx) && 0 === Bx.getBlockId(Hx, Kx, rx)) {
            const xx = cx.shift();
            Bx.setBlockId(Hx, Kx, rx, xx)
          }
        },
        onPlayerAltAction: (xx, Ex, Hx, Kx, rx, vx) => {
          ! function(xx, Ex, Hx, Kx) {
            if (!Hx || "Mesh" !== xx.getEntityType(Hx)) return !1;
            const rx = Xx[xx.getEntityName(Hx)];
            !!rx && xx.openShop(Ex, Kx, rx)
          }(Bx, xx, vx, !1)
        }
      }
    }
  },
  64643: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      d: () => ox,
      g: () => fx,
      i: () => Bx,
      j: () => cx,
      l: () => Tx
    });
    var Kx = Hx(64645),
      rx = Hx(64141);
    const vx = .35,
      Bx = {
        size: .9,
        alpha: .35,
        crossed: !1
      },
      ox = {
        size: 1.04,
        alpha: .45,
        crossed: !0
      },
      fx = [.95, .2, .15];
    class cx {
      constructor() {
        this.groups = []
      }
      add(xx, Ex, Hx, rx, vx) {
        let Bx = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : Kx.d;
        for (const Kx of this.groups)
          if (hx(Kx, rx, vx)) return Kx.cells.push(xx, Ex, Hx), void Kx.boxes.push(Bx);
        this.groups.push({
          rgb: rx,
          look: vx,
          cells: [xx, Ex, Hx],
          boxes: [Bx]
        })
      }
      toArray() {
        return this.groups
      }
    }
    class Tx {
      constructor(xx) {
        this.api = xx, this.shown = []
      }
      show(xx) {
        const Ex = [];
        for (const Hx of xx) {
          const xx = this.shown.findIndex((xx => {
            let {
              group: Ex
            } = xx;
            return hx(Ex, Hx.rgb, Hx.look) && Px(Ex, Hx)
          })); - 1 === xx ? Ex.push(this.build(Hx)) : (Ex.push(this.shown[xx]), this.shown.splice(xx, 1))
        }
        this.dispose(), this.shown = Ex
      }
      dispose() {
        for (const {
            meshes: xx
          }
          of this.shown)
          for (const Ex of xx) this.api.disposeGameMesh(Ex);
        this.shown = []
      }
      build(xx) {
        const {
          rgb: Ex,
          look: Hx,
          boxes: Kx
        } = xx, Bx = [Ex[0] + (1 - Ex[0]) * vx, Ex[1] + (1 - Ex[1]) * vx, Ex[2] + (1 - Ex[2]) * vx], ox = [this.buildMesh(xx.cells, Ex, Hx.alpha, ((xx, Ex, rx, vx) => {
          px(xx, Ex, rx, Kx[vx], Hx.size, !1)
        })), this.buildMesh(xx.cells, Bx, Hx.alpha, ((xx, Ex, rx, vx) => {
          px(xx, Ex, rx, Kx[vx], Hx.size, !0)
        }))];
        return Hx.crossed && ox.push(this.buildMesh(xx.cells, Ex, .9, ((xx, Ex, Kx) => {
          (0, rx.l)(xx, Ex, Kx, Hx.size + .01, .12)
        }))), {
          group: xx,
          meshes: ox
        }
      }
      buildMesh(xx, Ex, Hx, Kx) {
        const rx = [xx[0], xx[1], xx[2]],
          vx = [],
          Bx = [];
        for (let ox = 0; ox < xx.length; ox += 3) Kx(vx, Bx, [xx[ox] - rx[0] + .5, xx[ox + 1] - rx[1] + .5, xx[ox + 2] - rx[2] + .5], ox / 3);
        return this.api.createGameMesh({
          positions: vx,
          indices: Bx
        }, {
          rgb: [Ex[0], Ex[1], Ex[2]],
          alpha: Hx
        }, rx)
      }
    }

    function px(xx, Ex, Hx, Kx, vx, Bx) {
      for (let ox = 0; ox < Kx.length; ox += 6) {
        const fx = [0, 0, 0],
          cx = [0, 0, 0];
        for (let xx = 0; xx < 3; xx++) fx[xx] = Hx[xx] + ((Kx[ox + xx] + Kx[ox + xx + 3]) / 2 - .5) * vx, cx[xx] = (Kx[ox + xx + 3] - Kx[ox + xx]) * vx;
        (0, rx.f)(xx, Ex, fx, cx, Bx)
      }
    }

    function hx(xx, Ex, Hx) {
      return xx.rgb[0] === Ex[0] && xx.rgb[1] === Ex[1] && xx.rgb[2] === Ex[2] && xx.look === Hx
    }

    function Px(xx, Ex) {
      if (xx.cells.length !== Ex.cells.length) return !1;
      for (let Hx = 0; Hx < xx.cells.length; Hx++)
        if (xx.cells[Hx] !== Ex.cells[Hx]) return !1;
      return xx.boxes.every(((xx, Hx) => xx === Ex.boxes[Hx]))
    }
  },
  64284: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      b: () => Bx,
      d: () => vx
    });
    const Kx = new WeakMap;

    function rx(xx) {
      let Ex = Kx.get(xx);
      return Ex || (Ex = {
        hidden: xx.hidden,
        x: NaN,
        y: NaN
      }, Kx.set(xx, Ex)), Ex
    }

    function vx(xx, Ex) {
      const Hx = rx(xx);
      Hx.hidden !== Ex && (Hx.hidden = Ex, xx.hidden = Ex)
    }

    function Bx(xx, Ex, Hx) {
      const Kx = rx(xx);
      Kx.x === Ex && Kx.y === Hx || (Kx.x = Ex, Kx.y = Hx, xx.style.translate = `${Ex}vw ${Hx}vh`)
    }
  },
  64645: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      d: () => Bx,
      g: () => px
    });
    var Kx = Hx(12047),
      rx = Hx(12082),
      vx = Hx(12101);
    const Bx = [0, 0, 0, 1, 1, 1],
      ox = (0, rx.d)([
        [2, 0, 2, 6, 6, 6]
      ]),
      fx = (0, rx.d)([
        [3, 0, 3, 5, 5, 5]
      ]),
      cx = (0, rx.d)([
        [3, 3, 3, 5, 8, 5]
      ]),
      Tx = [0, 1, 2, 3].map((xx => (0, rx.d)((0, rx.l)([
        [3, 2, 0, 5, 7, 3]
      ], xx))));

    function px(xx) {
      const {
        sj: Ex,
        model: Hx,
        blockModel: rx,
        meta: px
      } = Kx.h[xx];
      return void 0 !== Ex ? Ex : "CentreCross" === Hx ? ox : null !== rx && void 0 !== rx && rx.startsWith("torch") ? px.halfblockPlacement === vx.e.side ? Tx[px.rot - 1] : px.halfblockPlacement === vx.e.top ? cx : fx : Bx
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);