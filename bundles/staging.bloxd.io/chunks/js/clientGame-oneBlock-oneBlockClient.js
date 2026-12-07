export const id = 27;
export const ids = [27];
export const modules = {
  37116: (xx, px, gx) => {
    gx.d(px, {
      c: () => fx,
      f: () => zx,
      i: () => kx,
      m: () => sx,
      p: () => ax,
      q: () => dx
    });
    var Zx = gx(74),
      Px = gx(4462),
      Ux = gx(3995),
      bx = gx(32),
      Fx = gx(5741);
    const fx = 8,
      zx = "InGameHeaderContainer",
      kx = "TopRightElements",
      sx = "TopRightAlerts";

    function ax(xx) {
      const [px] = (0, Px.c)(), [gx, Ux] = (0, Zx.useState)(!1);
      return (0, Zx.useLayoutEffect)((() => {
        if (!xx) return;
        const px = document.querySelector(`.${zx}`),
          gx = document.querySelector(`.${kx}`),
          Zx = () => {
            const Zx = xx.getBoundingClientRect(),
              Px = px ? px.getBoundingClientRect().right : 0,
              bx = gx ? gx.getBoundingClientRect().left : window.innerWidth,
              Fx = Zx.left < Px + fx,
              zx = Zx.right > bx - fx;
            Ux(Fx || zx)
          };
        Zx();
        const Px = new ResizeObserver(Zx);
        return Px.observe(xx), px && Px.observe(px), gx && Px.observe(gx), () => {
          Px.disconnect()
        }
      }), [xx, px]), gx
    }
    const wx = `.InGameUi .${zx}`,
      Nx = [wx, ".InGameUi .TopRightIcons", ".InGameUi .TopRightElementsRight"],
      lx = `.InGameUi .${kx}`,
      Ix = `${lx} .${Fx.d}`,
      cx = 1e3,
      vx = {
        top: null,
        bottom: null,
        belowToasts: null
      };

    function dx(xx) {
      let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : xx,
        gx = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        Px = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const [Fx, zx] = (0, Zx.useState)(vx), kx = (0, Zx.useRef)(null);
      return (0, Zx.useLayoutEffect)((() => {
        if (!xx) return;
        const Zx = new ResizeObserver((() => {
          Yx()
        }));
        Zx.observe(xx), px && px !== xx && Zx.observe(px);
        let Fx = [],
          ax = null;

        function vx(xx, px, gx) {
          zx((Zx => Zx.top === xx && Zx.bottom === px && Zx.belowToasts === gx ? Zx : {
            top: xx,
            bottom: px,
            belowToasts: gx
          }))
        }

        function dx(xx) {
          var gx, Zx;
          const Px = null !== (gx = null === px || void 0 === px || null === (Zx = px.offsetParent) || void 0 === Zx ? void 0 : Zx.getBoundingClientRect().top) && void 0 !== gx ? gx : 0;
          return Math.ceil(xx + fx / 2) - Math.round(Px)
        }

        function Yx() {
          var px;
          const Ux = xx.getBoundingClientRect(),
            bx = Math.ceil(Ux.bottom),
            zx = function() {
              var xx, px;
              const gx = Nx.map((xx => document.querySelector(xx))).filter((xx => null !== xx));
              ax = Px ? document.querySelector(Ix) : null;
              const Ux = null === (xx = ax) || void 0 === xx ? void 0 : xx.closest(lx),
                bx = null === (px = ax) || void 0 === px ? void 0 : px.closest(`.${sx}`),
                fx = ax && Ux && bx ? [...gx, ax, Ux, bx] : gx;
              for (const Px of fx) Fx.includes(Px) || Zx.observe(Px);
              for (const Px of Fx) fx.includes(Px) || Zx.unobserve(Px);
              return Fx = fx, gx
            }(),
            kx = function(xx) {
              if (!ax) return null;
              const px = ax.getBoundingClientRect();
              return px.height <= 0 ? null : Array.from(ax.querySelectorAll(".NotificationToast")).some((px => {
                const gx = px.getBoundingClientRect();
                return gx.width > 0 && xx.left < gx.right + fx && xx.right > gx.left - fx
              })) ? dx(px.bottom) : null
            }(Ux),
            cx = zx.filter((xx => {
              const px = xx.getBoundingClientRect();
              return px.width > 0 && px.height > 0 && Ux.left < px.right + fx && Ux.right > px.left - fx
            }));
          if (0 === cx.length && !gx) return void vx(null, bx, kx);
          const Yx = zx.find((xx => xx.matches(wx)));
          vx(dx(Math.max(null !== (px = null === Yx || void 0 === Yx ? void 0 : Yx.getBoundingClientRect().bottom) && void 0 !== px ? px : 0, ...cx.map((xx => xx.getBoundingClientRect().bottom)))), bx, kx)
        }
        kx.current = Yx;
        const qx = setInterval(Yx, cx);
        Yx(), window.addEventListener("resize", Yx);
        const hx = (0, bx.n)(Ux.h, Yx);
        return () => {
          kx.current = null, Zx.disconnect(), clearInterval(qx), window.removeEventListener("resize", Yx), hx()
        }
      }), [xx, px, gx, Px]), (0, Zx.useLayoutEffect)((() => {
        var xx;
        null === (xx = kx.current) || void 0 === xx || xx.call(kx)
      }), [Fx.top, Fx.belowToasts]), Fx
    }
  },
  42174: (xx, px, gx) => {
    gx.d(px, {
      d: () => fx,
      f: () => bx,
      i: () => Fx,
      k: () => zx,
      o: () => sx,
      r: () => ax,
      v: () => kx
    });
    const Zx = [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1],
      Px = [0, 1, 2, 0, 2, 3],
      Ux = [4, 5];

    function bx(xx, px, gx, Zx, Px) {
      for (let bx = 0; bx < 6; bx++) Ux.includes(bx) === Px && wx(xx, px, gx, Zx, bx)
    }

    function Fx(xx, px, gx, Zx) {
      for (let Px = 0; Px < 6; Px++) wx(xx, px, gx, Zx, Px)
    }

    function fx(xx, px, gx, Zx, Px) {
      for (let Ux = 0; Ux < 3; Ux++) {
        const [bx, fx] = [(Ux + 1) % 3, (Ux + 2) % 3];
        for (const zx of [-1, 1])
          for (const kx of [-1, 1]) {
            const sx = [gx[0], gx[1], gx[2]];
            sx[bx] += zx * Zx[bx] / 2, sx[fx] += kx * Zx[fx] / 2;
            const ax = [Px, Px, Px];
            ax[Ux] = Zx[Ux] + Px, Fx(xx, px, sx, ax)
          }
      }
    }

    function zx(xx, px, gx, Ux, bx) {
      for (let Fx = 0; Fx < 6; Fx++)
        for (const fx of [0, 1]) {
          const [zx, kx, sx] = [fx + 2, fx + 1, (fx + 3) % 4], ax = xx.length / 3;
          for (const [px, Px] of [
              [fx, kx],
              [zx, kx],
              [zx, sx],
              [fx, sx]
            ])
            for (let fx = 0; fx < 3; fx++) {
              const zx = Zx[3 * (4 * Fx + px) + fx],
                kx = Zx[3 * (4 * Fx + Px) + fx];
              xx.push((zx + (kx - zx) * bx) * Ux / 2 + gx[fx])
            }
          for (const xx of Px) px.push(ax + xx)
        }
    }

    function kx(xx, px, gx) {
      const Zx = [px[0] - xx[0], px[1] - xx[1], px[2] - xx[2]],
        Px = [(xx[0] + px[0]) / 2, (xx[1] + px[1]) / 2, (xx[2] + px[2]) / 2],
        Ux = [];
      for (let bx = 0; bx < 3; bx++) {
        const Fx = (bx + 1) % 3,
          fx = (bx + 2) % 3;
        for (const zx of [xx[Fx], px[Fx]])
          for (const kx of [xx[fx], px[fx]]) {
            const xx = [0, 0, 0],
              px = [gx, gx, gx];
            xx[bx] = Px[bx], px[bx] = Zx[bx] + gx, xx[Fx] = zx, xx[fx] = kx, Ux.push([xx, px])
          }
      }
      return Ux
    }

    function sx(xx, px, gx) {
      const Zx = px[0][0],
        Px = [],
        Ux = [];
      for (const [bx, fx] of px) Fx(Px, Ux, [bx[0] - Zx[0], bx[1] - Zx[1], bx[2] - Zx[2]], fx);
      return xx.createGameMesh({
        positions: Px,
        indices: Ux
      }, gx, Zx)
    }

    function ax(xx, px, gx, Zx) {
      const Px = [],
        Ux = [];
      for (const [bx, fx, zx, kx, sx, ax] of px) Fx(Px, Ux, [kx + .5, sx + .5, ax + .5], [bx, fx, zx]);
      return xx.createGameMesh({
        positions: Px,
        indices: Ux
      }, gx, Zx)
    }

    function wx(xx, px, gx, Ux, bx) {
      let [Fx, fx, zx] = gx, [kx, sx, ax] = Ux;
      const wx = xx.length / 3;
      for (let Px = 4 * bx; Px < 4 * bx + 4; Px++) xx.push(Zx[3 * Px] * kx / 2 + Fx, Zx[3 * Px + 1] * sx / 2 + fx, Zx[3 * Px + 2] * ax / 2 + zx);
      for (const Zx of Px) px.push(wx + Zx)
    }
  },
  43376: (xx, px, gx) => {
    gx.r(px), gx.d(px, {
      default: () => Jx
    });
    var Zx = gx(74),
      Px = gx(3903),
      Ux = gx(43384);
    const bx = [1, .62, .05],
      Fx = [.35, .45, .55, .65, .55, .45].map((xx => ({
        size: .85,
        alpha: xx,
        crossed: !1
      })));
    class fx {
      constructor(xx) {
        this.api = xx, this.cells = [], this.meshes = void 0, this.pulseMs = 0, this.shown = "", this.meshes = new Ux.p(xx)
      }
      Ls(xx) {
        this.cells = xx, this.shown = "", 0 === xx.length && this.meshes.dispose()
      }
      afterRender(xx) {
        if (0 === this.cells.length) return;
        this.pulseMs += xx;
        const px = Fx[Math.floor(this.pulseMs / 160) % Fx.length],
          gx = new Ux.m,
          Zx = [];
        for (let Ux = 0; Ux < this.cells.length; Ux += 3) {
          const [xx, Px, Fx] = [this.cells[Ux], this.cells[Ux + 1], this.cells[Ux + 2]];
          this.api.isBlockInLoadedChunk(xx, Px, Fx) && 0 === this.api.getBlockId(xx, Px, Fx) && (gx.add(xx, Px, Fx, bx, px), Zx.push(xx, Px, Fx))
        }
        const Px = `${Fx.indexOf(px)}|${Zx.join(",")}`;
        Px !== this.shown && (this.shown = Px, this.meshes.show(gx.toArray()))
      }
      dispose() {
        this.meshes.dispose(), this.cells = []
      }
    }
    var zx = gx(32),
      kx = gx(42150);
    const sx = "obQuestCardChanged",
      ax = "obBlockPop",
      wx = "obPhaseParty";
    class Nx {
      constructor(xx) {
        this.getOneBlockPos = xx, this.card = ["none"], this.pointer = null, this.pending = null, this.holdTimeout = null
      }
      getCard() {
        return this.card
      }
      receiveCard(xx) {
        null === this.holdTimeout ? (this.card = xx, zx.m.Ak(sx, xx, !0), "task" === xx[0] && xx[4] && (this.holdTimeout = setTimeout((() => {
          this.holdTimeout = null;
          const xx = this.pending;
          this.pending = null, null !== xx && this.receiveCard(xx)
        }), 1e3))) : this.pending = xx
      }
      dispose() {
        null !== this.holdTimeout && (clearTimeout(this.holdTimeout), this.holdTimeout = null), this.pending = null
      }
      receivePop(xx) {
        zx.m.Ak(ax, xx, !0)
      }
      receiveParty(xx) {
        zx.m.Ak(wx, xx, !0)
      }
      setPointer(xx) {
        this.pointer = xx
      }
      afterRender(xx) {
        const px = this.pointer;
        if (null === px) return;
        const gx = this.getOneBlockPos(),
          Zx = null === gx ? null : xx.projectWorldPosToViewport([gx[0] + .5, gx[1] + 1.9, gx[2] + .5]),
          Px = null !== Zx && Zx.x >= 0 && Zx.x <= 100 && Zx.y >= 0 && Zx.y <= 100;
        (0, kx.g)(px, !Px), Px && (0, kx.c)(px, Math.round(100 * Zx.x) / 100, Math.round(100 * Zx.y) / 100)
      }
    }
    var lx = gx(2556),
      Ix = gx(1764),
      cx = gx(1429),
      vx = gx(1526);
    let dx = 1;

    function Yx() {
      const [xx, px] = (0, Zx.useState)([]), [gx, Px] = (0, Zx.useState)(null);
      return (0, Ix.g)(ax, (() => {
        const xx = {
          id: dx++,
          driftRem: 6 * (Math.random() - .5)
        };
        px((px => [...px.slice(-4), xx])), setTimeout((() => {
          px((px => px.filter((px => px.id !== xx.id))))
        }), 900)
      })), (0, Ix.g)(wx, (xx => {
        Px({
          id: dx++,
          wire: xx
        })
      })), (0, vx.jsxs)(vx.Fragment, {
        children: [(0, vx.jsx)("div", {
          className: "OBBlockPops",
          children: xx.map((xx => (0, vx.jsx)("div", {
            className: "OBBlockPop",
            style: {
              "--ob-pop-drift": `${xx.driftRem}rem`
            },
            children: (0, vx.jsx)("span", {
              className: "OBBlockPopPlus",
              children: "+1"
            })
          }, xx.id)))
        }), null !== gx && (0, vx.jsx)(hx, {
          wire: gx.wire,
          onDone: () => {
            Px((xx => (null === xx || void 0 === xx ? void 0 : xx.id) === gx.id ? null : xx))
          }
        }, gx.id)]
      })
    }
    const qx = {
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

    function hx(xx) {
      let {
        wire: px,
        onDone: gx
      } = xx;
      const {
        t: Px
      } = (0, cx.D)(), [Ux, bx, Fx, fx] = px, zx = Object.hasOwn(qx, Ux) ? Px(qx[Ux]) : Ux, kx = (0, Zx.useRef)(gx);
      return kx.current = gx, (0, Zx.useEffect)((() => {
        const xx = setTimeout((() => {
          kx.current()
        }), 5200);
        return () => {
          clearTimeout(xx)
        }
      }), []), (0, vx.jsxs)("div", {
        className: "OBPhaseParty",
        role: "status",
        children: [(0, vx.jsx)("div", {
          className: "OBPhasePartyConfetti",
          children: Array.from({
            length: 26
          }, ((xx, px) => (0, vx.jsx)("span", {
            style: {
              "--ob-confetti-x": 37 * px % 100 + "%",
              "--ob-confetti-delay": px % 7 * 90 + "ms",
              "--ob-confetti-spin": "" + (px % 2 === 0 ? 1 : -1)
            }
          }, px)))
        }), (0, vx.jsxs)("div", {
          className: "OBPhasePartyPanel",
          style: {
            "--ob-phase-colour": bx
          },
          children: [(0, vx.jsx)("div", {
            className: "OBPhasePartyTitle",
            children: Px("oneblockGame:obPartyUnlocked", {
              phase: zx
            })
          }), Fx.length > 0 && (0, vx.jsxs)("div", {
            className: "OBPhasePartyNew",
            children: [(0, vx.jsx)("span", {
              className: "OBPhasePartyNewLabel",
              children: Px("oneblockGame:obPartyNewBlocks")
            }), Fx.map((xx => (0, vx.jsx)("span", {
              className: "OBPhasePartyBlock",
              children: (0, vx.jsx)(lx.d, {
                itemName: xx,
                amount: 1
              })
            }, xx)))]
          }), fx && (0, vx.jsxs)("div", {
            className: "OBPhasePartyGift",
            children: [(0, vx.jsx)("span", {
              className: "OBPhasePartyBlock",
              children: (0, vx.jsx)(lx.d, {
                itemName: "Chest",
                amount: 1
              })
            }), Px("oneblockGame:obPartyGift")]
          })]
        })]
      })
    }
    var nx = gx(1352),
      ox = gx.n(nx),
      Lx = gx(37116);
    const Tx = {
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

    function Cx(xx) {
      let {
        hud: px
      } = xx;
      const gx = (0, Ix.h)(sx, px.getCard());
      if ("none" === gx[0] || void 0 === Tx[gx[1]]) return null;
      const [, Zx, Px, Ux, bx, Fx, fx, zx, kx, ax] = gx;
      return (0, vx.jsxs)(vx.Fragment, {
        children: [(0, vx.jsx)(Hx, {
          task: Tx[Zx],
          progress: Px,
          goal: Ux,
          completed: bx,
          mineFirst: Fx,
          pickBlockKey: ax,
          plains: "reach_plains" === Zx ? null : {
            blocksMined: fx,
            plainsAt: zx
          },
          touch: kx
        }, Zx), "mine_1" === Zx && 0 === Px && !bx && (0, vx.jsx)(ex, {
          hud: px
        })]
      })
    }

    function Hx(xx) {
      let {
        task: px,
        progress: gx,
        goal: Px,
        completed: Ux,
        mineFirst: bx,
        pickBlockKey: Fx,
        plains: fx,
        touch: zx
      } = xx;
      const {
        t: kx
      } = (0, cx.D)(), [sx, ax] = (0, Zx.useState)(null), wx = (0, Lx.p)(sx);
      let Nx = kx(zx && px.touchKey ? px.touchKey : px.key);
      return null !== Fx ? Nx = kx("oneblockGame:obPickABlock", {
        key: Fx
      }) : bx > 0 && (Nx = kx("oneblockGame:obMineFirst", {
        count: bx
      })), (0, vx.jsx)("div", {
        className: ox()("OBQuestCardContainer", {
          Below: wx
        }),
        children: (0, vx.jsxs)("div", {
          ref: ax,
          className: ox()("OBQuestCard", {
            Completed: Ux,
            Short: bx > 0 || null !== Fx
          }),
          role: "status",
          children: [(0, vx.jsxs)("span", {
            className: "OBQuestCardIcon",
            children: [(0, vx.jsx)(lx.d, {
              itemName: px.icon,
              amount: 1
            }), Ux && (0, vx.jsx)("span", {
              className: "OBQuestCardTick"
            })]
          }), (0, vx.jsxs)("div", {
            className: "OBQuestCardBody",
            children: [(0, vx.jsx)("div", {
              className: "OBQuestCardLine SmallTextBold",
              children: Nx
            }), Px > 1 && (0, vx.jsx)(Bx, {
              className: "OBQuestCardTaskBar",
              progress: gx,
              goal: Px
            }), null !== fx && fx.blocksMined < fx.plainsAt && (0, vx.jsxs)("div", {
              className: "OBQuestCardPlains",
              children: [(0, vx.jsx)("span", {
                className: "OBQuestCardPlainsLabel",
                children: kx("oneblockGame:obCardPlainsIn", {
                  count: fx.plainsAt - fx.blocksMined
                })
              }), (0, vx.jsx)(Bx, {
                className: "OBQuestCardPlainsBar",
                progress: fx.blocksMined,
                goal: fx.plainsAt,
                hideCount: !0
              })]
            })]
          }), Ux && (0, vx.jsx)("span", {
            className: "OBQuestCardBurst"
          })]
        })
      })
    }

    function Bx(xx) {
      let {
        className: px,
        progress: gx,
        goal: Zx,
        hideCount: Px = !1
      } = xx;
      const Ux = Math.min(gx, Zx);
      return (0, vx.jsxs)("div", {
        className: ox()("OBQuestCardBar", px),
        children: [(0, vx.jsx)("div", {
          className: "OBQuestCardBarTrack",
          role: "progressbar",
          "aria-valuemin": 0,
          "aria-valuemax": Zx,
          "aria-valuenow": Ux,
          children: (0, vx.jsx)("div", {
            className: "OBQuestCardBarFill",
            style: {
              transform: `scaleX(${Zx>0?Ux/Zx:0})`
            }
          })
        }), !Px && (0, vx.jsxs)("span", {
          className: "OBQuestCardBarCount",
          children: [Ux, "/", Zx]
        })]
      })
    }

    function ex(xx) {
      let {
        hud: px
      } = xx;
      return (0, vx.jsx)("div", {
        ref: xx => {
          px.setPointer(xx)
        },
        className: "OBBlockPointer",
        hidden: !0,
        children: (0, vx.jsx)("span", {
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
    const yx = 6400;

    function Dx(xx, px) {
      const gx = Math.ceil((xx - 3200) / yx);
      if (gx !== Math.ceil((px - 3200) / yx) || gx <= 0) return null;
      const Zx = gx * yx + 6;
      return [Zx, 10, Zx]
    }
    const Jx = function(xx, px, gx, Ux) {
      let bx, {
          localPlayerId: Fx
        } = Ux,
        zx = [],
        kx = null,
        sx = null;
      const ax = new Nx((() => {
        const xx = bx.getPositionView(Fx);
        return null === xx ? null : Dx(xx[0], xx[2])
      }));
      return {
        onCreate: xx => {
          bx = xx, kx = new fx(bx), sx = (0, Px.W)((0, Zx.createElement)(Zx.Fragment, null, (0, Zx.createElement)(Cx, {
            hud: ax
          }), (0, Zx.createElement)(Yx)))
        },
        onClose: () => {
          var xx, px;
          null === (xx = sx) || void 0 === xx || xx(), ax.dispose(), null === (px = kx) || void 0 === px || px.dispose(), kx = null
        },
        onReceivedMessageFromServer: (xx, px) => {
          if ("oneBlockNextBlocks" === xx) zx = px.blocks.map((xx => bx.blockNameToBlockId(xx)));
          else if ("obQuestCard" === xx) ax.receiveCard(px);
          else if ("obGhostLedge" === xx) {
            var gx;
            null === (gx = kx) || void 0 === gx || gx.Ls(px)
          } else "obBlockPop" === xx ? ax.receivePop(px) : "obPhaseParty" === xx && ax.receiveParty(px)
        },
        onAfterRender: (xx, px) => {
          var gx;
          null === (gx = kx) || void 0 === gx || gx.afterRender(xx), ax.afterRender(px)
        },
        Hs: () => {
          if (0 === zx.length) return;
          const xx = bx.getPositionView(Fx),
            px = Dx(xx[0], xx[2]);
          if (!px) return;
          const [gx, Zx, Px] = px;
          if (bx.isBlockInLoadedChunk(gx, Zx, Px) && 0 === bx.getBlockId(gx, Zx, Px)) {
            const xx = zx.shift();
            bx.setBlockId(gx, Zx, Px, xx)
          }
        },
        onPlayerAltAction: (xx, px, gx, Zx, Px, Ux) => {
          ! function(xx, px, gx, Zx) {
            if (!gx || "Mesh" !== xx.getEntityType(gx)) return !1;
            const Px = Xx[xx.getEntityName(gx)];
            !!Px && xx.openShop(px, Zx, Px)
          }(bx, xx, Ux, !1)
        }
      }
    }
  },
  43384: (xx, px, gx) => {
    gx.d(px, {
      d: () => Fx,
      h: () => fx,
      l: () => bx,
      m: () => zx,
      p: () => kx
    });
    var Zx = gx(43393),
      Px = gx(42174);
    const Ux = .35,
      bx = {
        size: .9,
        alpha: .35,
        crossed: !1
      },
      Fx = {
        size: 1.04,
        alpha: .45,
        crossed: !0
      },
      fx = [.95, .2, .15];
    class zx {
      constructor() {
        this.groups = []
      }
      add(xx, px, gx, Px, Ux) {
        let bx = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : Zx.d;
        for (const Zx of this.groups)
          if (ax(Zx, Px, Ux)) return Zx.cells.push(xx, px, gx), void Zx.boxes.push(bx);
        this.groups.push({
          rgb: Px,
          look: Ux,
          cells: [xx, px, gx],
          boxes: [bx]
        })
      }
      toArray() {
        return this.groups
      }
    }
    class kx {
      constructor(xx) {
        this.api = xx, this.shown = []
      }
      show(xx) {
        const px = [];
        for (const gx of xx) {
          const xx = this.shown.findIndex((xx => {
            let {
              group: px
            } = xx;
            return ax(px, gx.rgb, gx.look) && wx(px, gx)
          })); - 1 === xx ? px.push(this.build(gx)) : (px.push(this.shown[xx]), this.shown.splice(xx, 1))
        }
        this.dispose(), this.shown = px
      }
      dispose() {
        for (const {
            meshes: xx
          }
          of this.shown)
          for (const px of xx) this.api.disposeGameMesh(px);
        this.shown = []
      }
      build(xx) {
        const {
          rgb: px,
          look: gx,
          boxes: Zx
        } = xx, bx = [px[0] + (1 - px[0]) * Ux, px[1] + (1 - px[1]) * Ux, px[2] + (1 - px[2]) * Ux], Fx = [this.buildMesh(xx.cells, px, gx.alpha, ((xx, px, Px, Ux) => {
          sx(xx, px, Px, Zx[Ux], gx.size, !1)
        })), this.buildMesh(xx.cells, bx, gx.alpha, ((xx, px, Px, Ux) => {
          sx(xx, px, Px, Zx[Ux], gx.size, !0)
        }))];
        return gx.crossed && Fx.push(this.buildMesh(xx.cells, px, .9, ((xx, px, Zx) => {
          (0, Px.k)(xx, px, Zx, gx.size + .01, .12)
        }))), {
          group: xx,
          meshes: Fx
        }
      }
      buildMesh(xx, px, gx, Zx) {
        const Px = [xx[0], xx[1], xx[2]],
          Ux = [],
          bx = [];
        for (let Fx = 0; Fx < xx.length; Fx += 3) Zx(Ux, bx, [xx[Fx] - Px[0] + .5, xx[Fx + 1] - Px[1] + .5, xx[Fx + 2] - Px[2] + .5], Fx / 3);
        return this.api.createGameMesh({
          positions: Ux,
          indices: bx
        }, {
          rgb: [px[0], px[1], px[2]],
          alpha: gx
        }, Px)
      }
    }

    function sx(xx, px, gx, Zx, Ux, bx) {
      for (let Fx = 0; Fx < Zx.length; Fx += 6) {
        const fx = [0, 0, 0],
          zx = [0, 0, 0];
        for (let xx = 0; xx < 3; xx++) fx[xx] = gx[xx] + ((Zx[Fx + xx] + Zx[Fx + xx + 3]) / 2 - .5) * Ux, zx[xx] = (Zx[Fx + xx + 3] - Zx[Fx + xx]) * Ux;
        (0, Px.f)(xx, px, fx, zx, bx)
      }
    }

    function ax(xx, px, gx) {
      return xx.rgb[0] === px[0] && xx.rgb[1] === px[1] && xx.rgb[2] === px[2] && xx.look === gx
    }

    function wx(xx, px) {
      if (xx.cells.length !== px.cells.length) return !1;
      for (let gx = 0; gx < xx.cells.length; gx++)
        if (xx.cells[gx] !== px.cells[gx]) return !1;
      return xx.boxes.every(((xx, gx) => xx === px.boxes[gx]))
    }
  },
  42150: (xx, px, gx) => {
    gx.d(px, {
      c: () => bx,
      g: () => Ux
    });
    const Zx = new WeakMap;

    function Px(xx) {
      let px = Zx.get(xx);
      return px || (px = {
        hidden: xx.hidden,
        x: NaN,
        y: NaN
      }, Zx.set(xx, px)), px
    }

    function Ux(xx, px) {
      const gx = Px(xx);
      gx.hidden !== px && (gx.hidden = px, xx.hidden = px)
    }

    function bx(xx, px, gx) {
      const Zx = Px(xx);
      Zx.x === px && Zx.y === gx || (Zx.x = px, Zx.y = gx, xx.style.translate = `${px}vw ${gx}vh`)
    }
  },
  43393: (xx, px, gx) => {
    gx.d(px, {
      d: () => bx,
      e: () => sx
    });
    var Zx = gx(11659),
      Px = gx(11687),
      Ux = gx(11705);
    const bx = [0, 0, 0, 1, 1, 1],
      Fx = (0, Px.e)([
        [2, 0, 2, 6, 6, 6]
      ]),
      fx = (0, Px.e)([
        [3, 0, 3, 5, 5, 5]
      ]),
      zx = (0, Px.e)([
        [3, 3, 3, 5, 8, 5]
      ]),
      kx = [0, 1, 2, 3].map((xx => (0, Px.e)((0, Px.n)([
        [3, 2, 0, 5, 7, 3]
      ], xx))));

    function sx(xx) {
      const {
        nI: px,
        model: gx,
        blockModel: Px,
        meta: sx
      } = Zx.i[xx];
      return void 0 !== px ? px : "CentreCross" === gx ? Fx : null !== Px && void 0 !== Px && Px.startsWith("torch") ? sx.halfblockPlacement === Ux.d.side ? kx[sx.rot - 1] : sx.halfblockPlacement === Ux.d.top ? zx : fx : bx
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);