export const id = 229;
export const ids = [229];
export const modules = {
  36005: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      c: () => Kx,
      e: () => cx,
      i: () => hx
    });
    var rx = Ox(64);
    const Kx = new class {
      constructor() {
        this.inFlight = new Map, this.landings = new Map, this.listeners = new Set
      }
      getInFlight(xx) {
        var Hx;
        return null !== (Hx = this.inFlight.get(xx)) && void 0 !== Hx ? Hx : 0
      }
      setInFlight(xx, Hx) {
        this.getInFlight(xx) !== Hx && (this.inFlight.set(xx, Hx), this.notify())
      }
      subscribe(xx) {
        return this.listeners.add(xx), () => {
          this.listeners.delete(xx)
        }
      }
      getLanding(xx) {
        var Hx, Ox;
        return null !== (Hx = null === (Ox = this.landings.get(xx)) || void 0 === Ox ? void 0 : Ox.at(-1)) && void 0 !== Hx ? Hx : null
      }
      hasLanding(xx, Hx) {
        var Ox, rx;
        return null !== (Ox = null === (rx = this.landings.get(xx)) || void 0 === rx ? void 0 : rx.includes(Hx)) && void 0 !== Ox && Ox
      }
      addLanding(xx, Hx) {
        var Ox;
        const rx = null !== (Ox = this.landings.get(xx)) && void 0 !== Ox ? Ox : [];
        return this.landings.set(xx, [...rx, Hx]), this.notify(), () => {
          this.landings.set(xx, this.landings.get(xx).filter((xx => xx !== Hx))), this.notify()
        }
      }
      notify() {
        for (const xx of this.listeners) xx()
      }
    };

    function hx(xx, Hx) {
      const [Ox, hx] = (0, rx.useState)((() => Kx.getInFlight(xx)));
      return (0, rx.useLayoutEffect)((() => {
        const Hx = () => {
          hx(Kx.getInFlight(xx))
        };
        return Hx(), Kx.subscribe(Hx)
      }), [xx]), Math.max(0, Hx - Ox)
    }

    function cx(xx, Hx) {
      let Ox = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
      (0, rx.useLayoutEffect)((() => {
        if (Ox) return Kx.addLanding(xx, Hx.current)
      }), [xx, Hx, Ox])
    }
  },
  41868: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      e: () => Kx
    });
    var rx = Ox(41874);
    async function Kx() {
      const {
        averageColors: xx
      } = await Ox.e(239).then((() => Ox(36166)));
      return new rx.e(xx)
    }
  },
  41840: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      c: () => tx
    });
    var rx = Ox(39096),
      Kx = Ox(1360),
      hx = Ox(1430),
      cx = Ox(40841),
      Jx = Ox(40902);
    class tx {
      constructor(xx, Hx) {
        var Ox;
        this.classes = xx, this.distanceKey = Hx, this.markers = new Map, this.refs = new Map, this.viewport = {
          width: window.innerWidth,
          height: window.innerHeight
        }, this.render = null, this.wI = !1, this.cW = () => {
          this.viewport = {
            width: window.innerWidth,
            height: window.innerHeight
          }
        }, window.addEventListener("resize", this.cW), null === (Ox = window.visualViewport) || void 0 === Ox || Ox.addEventListener("resize", this.cW)
      }
      bindMarker(xx) {
        const Hx = this.refs.get(xx);
        if (Hx) return Hx;
        const Ox = Hx => {
          var rx;
          null === (rx = this.markers.get(xx)) || void 0 === rx || rx.stopObserving(), this.markers.delete(xx), Hx && !this.wI ? (this.markers.set(xx, this.mount(Hx)), this.refs.set(xx, Ox)) : this.refs.delete(xx)
        };
        return this.refs.set(xx, Ox), Ox
      }
      hasMarkers() {
        return this.markers.size > 0
      }
      setRender(xx) {
        this.render = xx
      }
      update(xx, Hx, Ox, rx, Kx) {
        const hx = this.markers.get(xx);
        hx && (hx.target ??= [0, 0, 0], hx.target[0] = Hx, hx.target[1] = Ox, hx.target[2] = rx, this.place(hx), this.pH(hx, Kx && Math.hypot(Hx - Kx[0], Ox - Kx[1], rx - Kx[2])))
      }
      dispose() {
        var xx;
        this.wI = !0, window.removeEventListener("resize", this.cW), null === (xx = window.visualViewport) || void 0 === xx || xx.removeEventListener("resize", this.cW);
        for (const Hx of this.markers.values()) Hx.stopObserving();
        this.markers.clear(), this.refs.clear(), this.render = null
      }
      place(xx) {
        const {
          render: Hx,
          viewport: Ox
        } = this;
        if (!Hx || !xx.target) return;
        const rx = (50 - Hx.screenBandPct.y) / 100 * Ox.height,
          Kx = {
            x: xx.halfSize.width + 8,
            top: xx.halfSize.height + 8,
            bottom: xx.halfSize.height + xx.labelsBelow + rx
          },
          hx = Hx.projectWorldPosToViewport(xx.target),
          tx = null !== hx && void 0 !== hx ? hx : Hx.projectWorldPosToScreenPos(xx.target),
          Sx = (0, Jx.c)({
            x: tx.x,
            y: tx.y,
            text: hx
          }, Kx, Ox);
        (0, cx.b)(xx.root, Math.round(100 * Sx.x) / 100, Math.round(100 * Sx.y) / 100)
      }
      pH(xx, Hx) {
        if (null === Hx) return void(null !== xx.metres && (xx.metres = null, xx.distance.textContent = ""));
        const Ox = Date.now();
        (null === xx.metres || (0, rx.e)(Hx, xx.metres, xx.metresShownAt)) && (xx.metres = Math.round(Hx), xx.metresShownAt = Ox, xx.distance.textContent = (0, Kx.z)(hx.f.get().getCurrentLanguageCode(), this.distanceKey, {
          distance: String(xx.metres)
        }))
      }
      mount(xx) {
        const Hx = {
            root: xx,
            distance: xx.querySelector(`.${this.classes.distance}`),
            halfSize: {
              width: 0,
              height: 0
            },
            labelsBelow: 0,
            target: null,
            metres: null,
            metresShownAt: 0,
            stopObserving: () => {}
          },
          Ox = xx.querySelector(`.${this.classes.labels}`),
          rx = new ResizeObserver((() => {
            Hx.halfSize = {
              width: Math.max(xx.offsetWidth, Ox.offsetWidth) / 2,
              height: xx.offsetHeight / 2
            }, Hx.labelsBelow = Ox.offsetTop + Ox.offsetHeight - xx.offsetHeight, this.place(Hx)
          }));
        return rx.observe(xx, {
          box: "border-box"
        }), rx.observe(Ox, {
          box: "border-box"
        }), Hx.stopObserving = () => {
          rx.disconnect()
        }, Hx
      }
    }
  },
  41856: (xx, Hx, Ox) => {
    Ox.r(Hx), Ox.d(Hx, {
      default: () => Ch
    });
    const rx = "ore sell",
      Kx = "lumber ",
      hx = "farm ",
      cx = ["market", "demolition", "mining", "woodcutting", "farming"],
      Jx = "tutorial ";
    var tx = Ox(64),
      Sx = Ox(21),
      Dx = Ox(40924),
      ox = Ox(41030),
      ix = Ox(3667),
      Xx = Ox(3663),
      Ix = Ox(41840);
    const jx = "greenvilleBackpackView";
    class Nx {
      constructor(xx) {
        this.ao = xx, this.view = null, this.arrivalToken = 0, this.showToken = 0
      }
      getView() {
        return this.view
      }
      ko(xx) {
        if ("hide" === xx[0]) this.view = null;
        else if ("show" === xx[0]) {
          const Hx = xx[3];
          this.view = {
            ji: xx[1],
            shardsPerItem: xx[2],
            total: Hx.reduce(((xx, Hx) => {
              let [, Ox] = Hx;
              return xx + Ox
            }), 0),
            contents: Hx,
            arrival: null,
            showToken: ++this.showToken
          }
        } else {
          if (null === this.view) return void console.warn(`[greenville] backpack ${xx[0]} with no backpack shown`);
          {
            var Hx, Ox;
            const rx = xx[1],
              Kx = this.view.contents.find((xx => {
                let [Hx] = xx;
                return Hx === rx
              })),
              hx = this.view.contents.filter((xx => {
                let [Hx] = xx;
                return Hx !== rx
              })),
              cx = null !== (Hx = null === Kx || void 0 === Kx ? void 0 : Kx[1]) && void 0 !== Hx ? Hx : 0,
              Jx = null !== (Ox = null === Kx || void 0 === Kx ? void 0 : Kx[2]) && void 0 !== Ox ? Ox : 0;
            "shard" === xx[0] ? this.view = {
              ...this.view,
              contents: [...hx, [rx, cx, Jx + 1]]
            } : this.view = {
              ...this.view,
              total: this.view.total + 1,
              contents: [...hx, [rx, cx + 1, 0]],
              arrival: {
                item: rx,
                token: ++this.arrivalToken,
                fromShards: Jx > 0
              }
            }
          }
        }
        this.ao(this.view)
      }
    }
    var Ax = Ox(1271),
      fx = Ox.n(Ax),
      Tx = Ox(17),
      ax = Ox(39046),
      Px = Ox(2302),
      zx = Ox(1770),
      Wx = Ox(2379),
      Yx = Ox(1360);
    const Fx = "data:image/png;base64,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";
    var ux = Ox(1484);
    const dx = (0, tx.forwardRef)((function(xx, Hx) {
      let {
        contents: Ox,
        ji: rx,
        full: Kx,
        children: hx
      } = xx;
      const cx = [...Ox].sort(((xx, Hx) => {
        let [Ox] = xx, [rx] = Hx;
        return Ox.localeCompare(rx)
      }));
      let Jx = 0;
      return (0, ux.jsxs)("div", {
        ref: Hx,
        className: "GreenvilleBackpackBag",
        children: [hx, (0, ux.jsx)("img", {
          className: fx()("GreenvilleBackpackArt", {
            Full: Kx
          }),
          src: Fx,
          alt: "",
          draggable: !1
        }), (0, ux.jsx)("div", {
          className: "GreenvilleBackpackWindow",
          children: cx.map((xx => {
            let [Hx, Ox] = xx;
            const Kx = Math.min(1 - Jx, Ox / rx),
              hx = (0, ux.jsx)(bx, {
                item: Hx,
                below: Jx,
                share: Kx
              }, Hx);
            return Jx += Kx, hx
          }))
        })]
      })
    }));

    function Gx() {
      const xx = new Image;
      xx.src = Fx, xx.decode().catch((xx => {
        console.error("[greenville] backpack art failed to load", xx)
      }))
    }
    const bx = (0, tx.memo)((function(xx) {
        let {
          item: Hx,
          below: Ox,
          share: rx
        } = xx;
        return (0, ux.jsx)("div", {
          className: "GreenvilleBackpackOre",
          style: {
            bottom: `calc(var(--rise) * ${Ox})`,
            height: `calc(var(--rise) * ${rx} + var(--slant))`
          },
          children: Array.from({
            length: 18
          }, ((xx, Ox) => (0, ux.jsx)("div", {
            className: "GreenvilleBackpackOreTile",
            children: (0, ux.jsx)(Px.b, {
              itemName: Hx,
              amount: 0
            })
          }, Ox)))
        })
      })),
      Mx = [{
        transform: "scale(1)"
      }, {
        transform: "scale(1.12, 0.86)",
        offset: .3
      }, {
        transform: "scale(0.96, 1.05)",
        offset: .65
      }, {
        transform: "scale(1)"
      }],
      Qx = [{
        transform: "scale(1.3)"
      }, {
        transform: "scale(1)"
      }];
    let mx = 1;

    function sx(xx) {
      let {
        controller: Hx
      } = xx;
      (0, zx.i)(jx, null), (0, tx.useEffect)(Gx, []);
      const Ox = Hx.getView();
      return null === Ox ? null : (0, ux.jsx)(ax.d, {
        placement: "bottomLeft",
        children: (0, ux.jsx)(nx, {
          view: Ox
        })
      })
    }

    function nx(xx) {
      let {
        view: Hx
      } = xx;
      const {
        t: Ox
      } = (0, Yx.D)(), {
        isTouchScreen: rx
      } = (0, Tx.k)(["isTouchScreen"]), [Kx, hx] = (0, tx.useState)([]), cx = (0, tx.useRef)(null), Jx = (0, tx.useRef)(null), Sx = (0, tx.useRef)([]), Dx = (0, tx.useRef)({
        arrival: Hx.arrival,
        showToken: Hx.showToken
      }), {
        arrival: ox,
        showToken: ix
      } = Hx;
      (0, tx.useLayoutEffect)((() => {
        var xx;
        if (ix !== Dx.current.showToken) hx([]);
        else if (null !== ox && ox.token !== (null === (xx = Dx.current.arrival) || void 0 === xx ? void 0 : xx.token) && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
          const xx = {
            id: mx++,
            item: ox.item,
            fromShards: ox.fromShards,
            driftEm: 1.4 * (Math.random() - .5),
            spinDeg: 70 * (Math.random() - .5)
          };
          hx((Hx => Hx.length < 6 ? [...Hx, xx] : Hx))
        }
        Dx.current = {
          arrival: ox,
          showToken: ix
        }
      }), [ox, ix]), (0, tx.useEffect)((() => () => {
        for (const xx of Sx.current) xx.cancel()
      }), []);
      const Xx = (0, tx.useCallback)((() => {
          for (const xx of Sx.current) xx.cancel();
          Sx.current = [cx.current.animate(Mx, {
            duration: 300,
            easing: "ease-out"
          }), Jx.current.animate(Qx, {
            duration: 220,
            easing: "ease-out"
          })]
        }), []),
        Ix = (0, tx.useCallback)((xx => {
          hx((Hx => Hx.filter((Hx => Hx.id !== xx)))), Xx()
        }), [Xx]),
        jx = Hx.total - Kx.length,
        Nx = jx >= Hx.ji,
        Ax = Hx.contents.map((xx => {
          let [Ox, rx, hx] = xx;
          const cx = Kx.filter((xx => xx.item === Ox)),
            Jx = cx.some((xx => xx.fromShards));
          return [Ox, rx - cx.length, Jx ? Hx.shardsPerItem : hx]
        })),
        ax = Ax.filter((xx => {
          let [, Hx, Ox] = xx;
          return Hx > 0 || Ox > 0
        })).reverse().slice(0, 4),
        zx = (0, Wx.t)("SpecialAction2");
      return (0, ux.jsxs)("div", {
        className: "GreenvilleBackpack",
        children: [(0, ux.jsxs)("div", {
          className: "GreenvilleBackpackCount SmallTextBold",
          children: [(0, ux.jsx)("span", {
            ref: Jx,
            className: fx()("GreenvilleBackpackTotal", {
              Full: Nx
            }),
            children: jx
          }), (0, ux.jsxs)("span", {
            className: "GreenvilleBackpackCapacity",
            children: ["/ ", Hx.ji]
          })]
        }), (0, ux.jsxs)("div", {
          className: "GreenvilleBackpackRow",
          children: [(0, ux.jsx)(dx, {
            ref: cx,
            contents: Ax,
            ji: Hx.ji,
            full: Nx,
            children: Kx.map((xx => (0, ux.jsx)(ex, {
              drop: xx,
              onLanded: Ix
            }, xx.id)))
          }), (0, ux.jsxs)("div", {
            className: "GreenvilleBackpackInfo",
            children: [ax.length > 0 && (0, ux.jsx)("div", {
              className: "GreenvilleBackpackTallies",
              children: ax.map((xx => {
                let [Ox, rx, Kx] = xx;
                return (0, ux.jsxs)("div", {
                  className: "GreenvilleBackpackTally",
                  children: [(0, ux.jsx)("div", {
                    className: "GreenvilleBackpackTallyIcon",
                    children: (0, ux.jsx)(Px.b, {
                      itemName: Ox,
                      amount: 0
                    })
                  }), rx > 0 && (0, ux.jsxs)("span", {
                    className: "SmallTextBold",
                    children: ["\xd7", rx]
                  }), Kx > 0 && (0, ux.jsx)(lx, {
                    shards: Kx,
                    shardsPerItem: Hx.shardsPerItem
                  })]
                }, Ox)
              }))
            }), Nx && (0, ux.jsxs)("div", {
              className: "GreenvilleBackpackFullLine",
              role: "status",
              children: [(0, ux.jsx)("span", {
                className: "GreenvilleBackpackFullTitle SmallTextBold",
                children: Ox("greenvilleGame:backpackFull")
              }), rx && (0, ux.jsx)("span", {
                className: "SmallTextLight",
                children: Ox("greenvilleGame:backpackReturnTouch")
              }), !rx && null !== zx && (0, ux.jsx)("span", {
                className: "SmallTextLight",
                children: Ox("greenvilleGame:backpackReturnDesktop", {
                  key: (0, Wx.r)(zx)
                })
              })]
            })]
          })]
        })]
      })
    }

    function lx(xx) {
      let {
        shards: Hx,
        shardsPerItem: Ox
      } = xx;
      return (0, ux.jsx)("div", {
        className: "GreenvilleBackpackShards",
        children: Array.from({
          length: Ox
        }, ((xx, Ox) => (0, ux.jsx)("span", {
          className: fx()("GreenvilleBackpackShard", {
            Filled: Ox < Hx
          })
        }, Ox)))
      })
    }

    function ex(xx) {
      let {
        drop: Hx,
        onLanded: Ox
      } = xx;
      const rx = (0, tx.useRef)(null);
      return (0, tx.useLayoutEffect)((() => {
        const {
          driftEm: xx,
          spinDeg: Kx
        } = Hx, hx = rx.current.animate([{
          transform: `translate(${xx}em, -3.2em) rotate(${Kx}deg) scale(1.2)`,
          opacity: 0
        }, {
          transform: `translate(${.7*xx}em, -2.4em) rotate(${.7*Kx}deg) scale(1.1)`,
          opacity: 1,
          offset: .25
        }, {
          transform: "translate(0, 0.3em) rotate(0deg) scale(0.7)",
          opacity: 1,
          offset: .85
        }, {
          transform: "translate(0, 1em) scale(0.5)",
          opacity: 1
        }], {
          duration: 420,
          easing: "cubic-bezier(0.55, 0, 1, 0.45)"
        });
        return hx.onfinish = () => {
          Ox(Hx.id)
        }, () => {
          hx.onfinish = null, hx.cancel()
        }
      }), [Hx, Ox]), (0, ux.jsx)("div", {
        ref: rx,
        className: "GreenvilleBackpackFalling",
        children: (0, ux.jsx)(Px.b, {
          itemName: Hx.item,
          amount: 0
        })
      })
    }
    var px = Ox(83),
      Ex = Ox(36014),
      Rx = Ox(3633),
      Ux = Ox(3906),
      qx = Ox(36005);
    const Lx = "gold",
      Vx = "Gold Coin";

    function wx() {
      var xx, Hx;
      return null !== (xx = null === (Hx = (0, Rx.k)("currencyAmounts")) || void 0 === Hx ? void 0 : Hx[Lx].amount) && void 0 !== xx ? xx : 0
    }
    const Bx = [{
        transform: "scale(1.18)"
      }, {
        transform: "scale(1)"
      }],
      Zx = [{
        transform: "scale(1)",
        filter: "brightness(1)"
      }, {
        transform: "scale(1.3)",
        filter: "brightness(1.5)",
        offset: .3
      }, {
        transform: "scale(1)",
        filter: "brightness(1)"
      }];
    let gx = 1;

    function Cx(xx) {
      var Hx;
      let {
        sounds: Ox
      } = xx;
      const rx = null === (Hx = (0, Rx.k)("currencyAmounts")) || void 0 === Hx ? void 0 : Hx[Lx];
      return !rx || rx.hidden ? null : (0, ux.jsx)(kx, {
        gold: rx.amount,
        sounds: Ox
      })
    }

    function kx(xx) {
      let {
        gold: Hx,
        sounds: Ox
      } = xx;
      const rx = (0, Ux.e)(),
        [Kx, hx] = (0, tx.useState)([]),
        cx = (0, tx.useRef)(null),
        Jx = (0, tx.useRef)(null),
        Sx = (0, tx.useRef)(null),
        Dx = (0, tx.useRef)(null),
        ox = (0, tx.useRef)(Hx);
      (0, tx.useLayoutEffect)((() => {
        const xx = Hx - ox.current;
        if (ox.current = Hx, !(xx <= 0) && (Ox.onGain(), !rx && !window.matchMedia("(prefers-reduced-motion: reduce)").matches)) {
          const Hx = function(xx) {
            const Hx = Math.max(1, Math.min(8, Math.floor(xx))),
              Ox = Math.floor(xx / Hx),
              rx = [];
            for (let Kx = 0; Kx < Hx; Kx++) {
              const hx = -Math.PI / 2 + (1 === Hx ? 0 : 2.4 * (Kx / (Hx - 1) - .5)) + .3 * (Math.random() - .5),
                cx = 40 + 35 * Math.random();
              rx.push({
                id: gx++,
                burst: {
                  x: Math.cos(hx) * cx,
                  y: Math.sin(hx) * cx
                },
                gold: Kx === Hx - 1 ? xx - Ox * (Hx - 1) : Ox,
                delayMs: 45 * Kx,
                step: Kx,
                steps: Hx
              })
            }
            return rx
          }(xx);
          hx((xx => [...xx, ...Hx.slice(0, Math.max(0, 24 - xx.length))]))
        }
      }), [Hx]), (0, tx.useEffect)((() => () => {
        var xx;
        null === (xx = Sx.current) || void 0 === xx || xx.cancel()
      }), []), (0, tx.useLayoutEffect)((() => () => {
        qx.c.setInFlight(Lx, 0)
      }), []);
      const ix = (0, tx.useCallback)(((xx, Hx) => {
          Dx.current = Hx, Ox.onCoinLanded(xx.step, xx.steps), hx((Hx => Hx.filter((Hx => {
            let {
              id: Ox
            } = Hx;
            return Ox !== xx.id
          }))))
        }), [Ox]),
        Xx = Kx.length,
        Ix = (0, tx.useRef)(Xx);
      (0, tx.useEffect)((() => {
        var xx, Hx;
        Xx < Ix.current && (null === (xx = Sx.current) || void 0 === xx || xx.cancel(), Sx.current = (null !== (Hx = Dx.current) && void 0 !== Hx ? Hx : cx.current).animate(0 === Xx ? Zx : Bx, {
          duration: 0 === Xx ? 380 : 160,
          easing: "ease-out"
        }));
        Ix.current = Xx
      }), [Xx]);
      const jx = Kx.reduce(((xx, Hx) => xx + Hx.gold), 0);
      return (0, tx.useLayoutEffect)((() => {
        qx.c.setInFlight(Lx, jx)
      }), [jx]), (0, ux.jsxs)(ux.Fragment, {
        children: [(0, ux.jsx)("div", {
          className: "GreenvilleGoldPurse",
          children: (0, ux.jsxs)("div", {
            ref: cx,
            className: "GreenvilleGoldPurseBody",
            children: [(0, ux.jsx)("span", {
              ref: Jx,
              className: "GreenvilleGoldPurseIcon",
              children: (0, ux.jsx)(Px.b, {
                itemName: Vx,
                amount: 0
              })
            }), (0, ux.jsx)("span", {
              className: "GreenvilleGoldPurseAmount SmallTextBold",
              children: (0, Ex.g)(Math.max(0, Hx - jx))
            })]
          })
        }), (0, px.createPortal)(Kx.map((xx => (0, ux.jsx)(yx, {
          coin: xx,
          target: Jx,
          onLanded: ix
        }, xx.id))), document.body)]
      })
    }

    function yx(xx) {
      let {
        coin: Hx,
        target: Ox,
        onLanded: rx
      } = xx;
      const Kx = (0, tx.useRef)(null),
        [hx] = (0, tx.useState)((() => qx.c.getLanding(Lx))),
        [cx, Jx] = (0, tx.useState)(null !== hx);
      return (0, tx.useEffect)((() => {
        const xx = (null !== hx && void 0 !== hx ? hx : Ox.current).getBoundingClientRect(),
          {
            burst: cx
          } = Hx,
          tx = window.innerWidth / 2,
          Sx = window.innerHeight / 2,
          Dx = xx.left + xx.width / 2,
          ox = xx.top + xx.height / 2,
          ix = Kx.current.animate([{
            transform: `translate(${tx}px, ${Sx}px) scale(0.3)`,
            opacity: 0,
            easing: "ease-out"
          }, {
            transform: `translate(${tx+.7*cx.x}px, ${Sx+.7*cx.y}px) scale(1.25)`,
            opacity: 1,
            offset: .15,
            easing: "ease-out"
          }, {
            transform: `translate(${tx+cx.x}px, ${Sx+cx.y}px) scale(1)`,
            offset: .35,
            easing: "ease-in-out"
          }, {
            transform: `translate(${tx+cx.x}px, ${Sx+cx.y+6}px) scale(1)`,
            offset: .45,
            easing: "cubic-bezier(0.55, 0, 1, 0.45)"
          }, {
            transform: `translate(${Dx}px, ${ox}px) scale(0.6)`,
            opacity: 1
          }], {
            duration: 950,
            delay: Hx.delayMs,
            fill: "both"
          });
        let Xx = ix;
        Xx.onfinish = () => {
          rx(Hx, hx)
        };
        const Ix = qx.c.subscribe((() => {
          var xx;
          if (null === hx || Xx !== ix || qx.c.hasLanding(Lx, hx)) return;
          const cx = Ox.current.getBoundingClientRect();
          ix.commitStyles(), Xx = Kx.current.animate([{
            transform: `translate(${cx.left+cx.width/2}px, ${cx.top+cx.height/2}px) scale(0.6)`,
            opacity: 1
          }], {
            duration: Math.max(150, 950 + Hx.delayMs - Number(null !== (xx = ix.currentTime) && void 0 !== xx ? xx : 0)),
            easing: "ease-in",
            fill: "both"
          }), Xx.onfinish = () => {
            rx(Hx, null)
          }, ix.onfinish = null, ix.cancel(), Jx(!1)
        }));
        return () => {
          Ix(), Xx.onfinish = null, Xx.cancel()
        }
      }), [Hx, Ox, hx, rx]), (0, ux.jsx)("div", {
        ref: Kx,
        className: fx()("GreenvilleGoldCoin", {
          IntoMenu: cx
        }),
        children: (0, ux.jsx)(Px.b, {
          itemName: Vx,
          amount: 0
        })
      })
    }
    class vx {
      constructor(xx, Hx, Ox) {
        this.pacer = xx, this.send = Hx, this.onAnswersTimedOut = Ox, this.queued = [], this.unanswered = [], this.answerTimer = null, this.flushing = !1, this.flush = () => {
          if (!this.flushing) {
            this.flushing = !0;
            try {
              for (; this.queued.length > 0 && this.pacer.tryStart();) {
                const xx = this.queued.shift();
                this.unanswered.push(xx), this.answerTimer ??= setTimeout(this.onAnswerTimeout, 15e3), this.send(xx)
              }
            } finally {
              this.flushing = !1
            }
          }
        }, this.onAnswerTimeout = () => {
          this.answerTimer = null, this.unanswered = [], this.onAnswersTimedOut()
        }, xx.subscribe(this.flush)
      }
      getPending() {
        return [...this.unanswered, ...this.queued]
      }
      Vo() {
        return 0 === this.unanswered.length && 0 === this.queued.length
      }
      getLastSent() {
        return this.unanswered.at(-1)
      }
      getLastPending() {
        var xx;
        return null !== (xx = this.queued.at(-1)) && void 0 !== xx ? xx : this.unanswered.at(-1)
      }
      push(xx) {
        this.queued.push(xx), this.flush()
      }
      dropWaiting() {
        const xx = this.queued.length > 0;
        return this.queued = [], xx
      }
      takeAnswer() {
        var xx;
        const Hx = null !== (xx = this.unanswered.shift()) && void 0 !== xx ? xx : null;
        return this.stopAnswerTimer(), this.unanswered.length > 0 && (this.answerTimer = setTimeout(this.onAnswerTimeout, 15e3)), Hx
      }
      clear() {
        this.queued = [], this.unanswered = [], this.stopAnswerTimer()
      }
      stopAnswerTimer() {
        null !== this.answerTimer && (clearTimeout(this.answerTimer), this.answerTimer = null)
      }
    }
    class xH {
      constructor(xx, Hx, Ox, rx) {
        this.confirmed = xx, this.picks = void 0, this.picks = new vx(Hx, Ox, rx)
      }
      confirm(xx) {
        this.confirmed = xx
      }
      getLastPending() {
        return this.picks.getLastPending()
      }
      getLatest() {
        var xx;
        return null !== (xx = this.getLastPending()) && void 0 !== xx ? xx : this.confirmed
      }
      Vo() {
        return this.picks.Vo()
      }
      pushLatest(xx) {
        var Hx;
        const Ox = null !== (Hx = this.picks.getLastSent()) && void 0 !== Hx ? Hx : this.confirmed;
        this.picks.dropWaiting() && xx === Ox || this.picks.push(xx)
      }
      takeAnswer() {
        this.picks.takeAnswer()
      }
      clear() {
        this.picks.clear()
      }
    }
    class HH {
      constructor(xx, Hx, Ox) {
        this.closed = xx, this.ao = Hx, this.menu = Ox, this.view = void 0, this.dismiss = () => {
          this.closePanel() && this.menu.dismiss()
        }, this.onMenuClosed = () => {
          this.closePanel()
        }, this.view = xx
      }
      getView() {
        return this.view
      }
      show(xx) {
        this.set(xx), this.menu.open(this)
      }
      close() {
        this.closePanel() && this.menu.close()
      }
      set(xx) {
        this.view = xx, this.ao(xx)
      }
      closePanel() {
        return !!this.view.open && (this.dropPresses(), this.set(this.closed), !0)
      }
    }
    const OH = "greenvilleDepotView",
      rH = {
        open: !1,
        explosives: [],
        picked: 0,
        selected: 0,
        level: 1,
        line: "demolitionDepotIntro"
      };
    class KH extends HH {
      constructor(xx, Hx, Ox, rx) {
        super(rH, xx, Hx), this.picks = void 0, this.select = xx => {
          this.set({
            ...this.getView(),
            selected: xx
          })
        }, this.EX = xx => {
          const Hx = this.getView();
          xx !== Hx.picked && (this.picks.pushLatest(xx), this.set({
            ...Hx,
            picked: xx,
            line: "demolitionGrubnikPicked"
          }))
        }, this.onAnswersTimedOut = () => {
          const xx = this.getView();
          xx.open && this.set({
            ...xx,
            picked: this.picks.getLatest()
          })
        }, this.picks = new xH(0, rx, Ox, this.onAnswersTimedOut)
      }
      ko(xx) {
        if ("openDepot" === xx[0]) {
          const Hx = xx[4];
          Hx && this.picks.takeAnswer();
          const Ox = this.getView();
          if (Hx && !Ox.open) return;
          this.picks.confirm(xx[2]);
          const rx = this.picks.getLatest(),
            Kx = !Ox.open;
          this.show({
            open: !0,
            explosives: xx[1],
            picked: rx,
            selected: Kx ? rx : Ox.selected,
            level: xx[3],
            line: Kx ? "demolitionDepotIntro" : Ox.line
          })
        } else "closeDepot" !== xx[0] && "hide" !== xx[0] || this.close()
      }
      dropPresses() {
        this.picks.clear()
      }
    }
    var hH = Ox(1641),
      cH = Ox(1778),
      JH = Ox(35985),
      tH = Ox(4787),
      SH = Ox(2290),
      DH = Ox(5633);

    function oH(xx) {
      var Hx;
      let {
        item: Ox,
        className: rx
      } = xx;
      return (0, ux.jsx)(SH.e, {
        className: rx,
        text: null !== (Hx = (0, JH.displayNameOf)((0, tH.e)(Ox))) && void 0 !== Hx ? Hx : Ox
      })
    }

    function iH(xx) {
      let {
        item: Hx
      } = xx;
      return (0, ux.jsx)(Px.b, {
        itemName: Hx,
        amount: 0
      })
    }

    function XH(xx) {
      let {
        open: Hx,
        onDismiss: Ox,
        title: rx,
        className: Kx,
        headerExtra: hx,
        tabs: cx,
        status: Jx,
        children: tx
      } = xx;
      const Sx = `${Kx}Title`;
      return (0, ux.jsx)(DH.e, {
        show: Hx,
        close: Ox,
        togglePointerLock: !1,
        ignorePressesAsShown: !0,
        className: "GreenvilleBoardOverlay",
        children: (0, ux.jsxs)("section", {
          className: fx()("GreenvilleBoard", Kx),
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": Sx,
          children: [(0, ux.jsxs)("header", {
            className: "GreenvilleBoardHeader",
            children: [(0, ux.jsx)("h2", {
              id: Sx,
              className: "VisuallyHidden",
              children: rx
            }), hx, (0, ux.jsx)(cH.j, {
              onClick: Ox
            })]
          }), cx, (0, ux.jsx)("div", {
            className: "GreenvilleBoardBody",
            children: tx
          }), Jx && (0, ux.jsxs)("footer", {
            className: "GreenvilleBoardStatus",
            children: [(0, ux.jsx)("span", {
              className: "GreenvilleBoardSpeaker",
              children: Jx.speaker
            }), Jx.line]
          })]
        })
      })
    }

    function IH(xx) {
      let {
        tabs: Hx,
        selected: Ox,
        onSelect: rx
      } = xx;
      return (0, ux.jsx)("nav", {
        className: "GreenvilleBoardTabs",
        "data-pad-tabs": "1",
        children: Hx.map((xx => {
          const Hx = xx.id === Ox;
          return (0, ux.jsxs)("button", {
            type: "button",
            className: fx()("GreenvilleBoardTab", {
              Selected: Hx
            }),
            "aria-pressed": Hx,
            "data-pad-tab": !0,
            "data-pad-selected": Hx ? "true" : void 0,
            onClick: () => {
              rx(xx.id)
            },
            children: [xx.label, xx.badge]
          }, xx.id)
        }))
      })
    }

    function jH(xx) {
      let {
        className: Hx,
        roomy: Ox = !1,
        children: rx
      } = xx;
      return (0, ux.jsx)("div", {
        className: fx()("GreenvilleBoardTiles", Hx, {
          Roomy: Ox
        }),
        style: Ox ? {
          "--tile-columns": (Kx = tx.Children.count(rx), Kx <= 3 ? Kx : Math.min(4, Math.ceil(Kx / 2)))
        } : void 0,
        "data-pad-select-on-focus": !0,
        children: rx
      });
      var Kx
    }

    function NH(xx) {
      let {
        icon: Hx,
        name: Ox,
        selected: rx,
        locked: Kx = !1,
        className: hx,
        onSelect: cx,
        children: Jx
      } = xx;
      return (0, ux.jsxs)("button", {
        type: "button",
        className: fx()("GreenvilleBoardTile", hx, {
          Selected: rx,
          Locked: Kx
        }),
        "aria-pressed": rx,
        "data-pad-default-focus": rx || void 0,
        onClick: cx,
        children: [(0, ux.jsx)("span", {
          className: "GreenvilleBoardTileIcon",
          children: Hx
        }), (0, ux.jsx)("span", {
          className: "GreenvilleBoardTileName",
          children: Ox
        }), Jx]
      })
    }

    function AH(xx) {
      let {
        icon: Hx,
        name: Ox,
        badges: rx,
        children: Kx
      } = xx;
      return (0, ux.jsxs)("section", {
        className: "GreenvilleBoardDetail",
        children: [(0, ux.jsxs)("header", {
          className: "GreenvilleBoardDetailHeader",
          children: [(0, ux.jsx)("span", {
            className: "GreenvilleBoardDetailHero",
            children: (0, ux.jsx)("span", {
              className: "GreenvilleBoardDetailIcon",
              children: Hx
            })
          }), (0, ux.jsxs)("div", {
            className: "GreenvilleBoardDetailHeading",
            children: [(0, ux.jsx)("h3", {
              children: Ox
            }), rx && (0, ux.jsx)("span", {
              className: "GreenvilleBoardDetailBadges",
              children: rx
            })]
          })]
        }), Kx]
      })
    }

    function fH(xx) {
      let {
        level: Hx
      } = xx;
      const {
        t: Ox
      } = (0, Yx.D)();
      return (0, ux.jsxs)("span", {
        className: "GreenvilleBoardBadge Muted",
        children: [(0, ux.jsx)(hH.e, {
          name: "lock"
        }), Ox("greenvilleGame:boardLevelBadge", {
          level: Hx
        })]
      })
    }

    function TH() {
      const {
        t: xx
      } = (0, Yx.D)();
      return (0, ux.jsx)("span", {
        className: "GreenvilleBoardBadge",
        children: xx("greenvilleGame:demolitionDepotPicked")
      })
    }

    function aH(xx) {
      let {
        line: Hx,
        picked: Ox,
        level: rx
      } = xx;
      const Kx = Hx[3];
      return (0, ux.jsxs)(ux.Fragment, {
        children: [Ox && (0, ux.jsx)(TH, {}), Kx > rx && (0, ux.jsx)(fH, {
          level: Kx
        })]
      })
    }

    function PH(xx) {
      let {
        view: Hx,
        controller: Ox
      } = xx;
      const {
        t: rx
      } = (0, Yx.D)(), Kx = Hx.selected, hx = Hx.explosives[Kx], [cx, Jx, tx, Sx, Dx] = hx, ox = Kx === Hx.picked, ix = Sx > Hx.level;
      return (0, ux.jsxs)(AH, {
        icon: (0, ux.jsx)(iH, {
          item: cx
        }),
        name: rx(`greenvilleGame:${Jx}`),
        badges: ix && (0, ux.jsx)(fH, {
          level: Sx
        }),
        children: [(0, ux.jsx)("p", {
          className: "GreenvilleBoardDescription",
          children: rx(`greenvilleGame:${tx}`)
        }), (0, ux.jsx)("p", {
          className: "GreenvilleDepotStencil",
          children: rx("greenvilleGame:demolitionDepotMaxLive", {
            count: Dx
          })
        }), (0, ux.jsxs)("div", {
          className: "GreenvilleBoardActions",
          children: [ox && (0, ux.jsx)("span", {
            className: "GreenvilleDepotLoaded",
            children: rx("greenvilleGame:demolitionDepotPicked")
          }), !ox && (0, ux.jsx)(cH.g, {
            disabled: ix,
            onClick: () => {
              Ox.EX(Kx)
            },
            children: rx("greenvilleGame:demolitionDepotLoad")
          }), ix && (0, ux.jsx)("span", {
            className: "GreenvilleBoardHint",
            children: rx("greenvilleGame:demolitionDepotLocked", {
              level: Sx
            })
          })]
        })]
      })
    }

    function zH(xx) {
      let {
        controller: Hx
      } = xx;
      const Ox = (0, zx.i)(OH, Hx.getView()),
        {
          t: rx
        } = (0, Yx.D)();
      return 0 === Ox.explosives.length ? null : (0, ux.jsxs)(XH, {
        open: Ox.open,
        onDismiss: Hx.dismiss,
        title: rx("greenvilleGame:demolitionDepotTitle"),
        className: "GreenvilleDepotBoard",
        headerExtra: (0, ux.jsx)("span", {
          className: "GreenvilleBoardLevel",
          children: rx("greenvilleGame:demolitionDepotLevel", {
            level: Ox.level
          })
        }),
        status: {
          speaker: rx("greenvilleGame:demolitionGrubnikName"),
          line: rx(`greenvilleGame:${Ox.line}`)
        },
        children: [(0, ux.jsx)(jH, {
          roomy: !0,
          children: Ox.explosives.map(((xx, Kx) => {
            const [hx, cx, Jx, tx, Sx] = xx;
            return (0, ux.jsxs)(NH, {
              icon: (0, ux.jsx)(iH, {
                item: hx
              }),
              name: rx(`greenvilleGame:${cx}`),
              selected: Kx === Ox.selected,
              locked: tx > Ox.level,
              className: fx()("GreenvilleDepotCrate", {
                Picked: Kx === Ox.picked
              }),
              onSelect: () => {
                Hx.select(Kx)
              },
              children: [(0, ux.jsx)(aH, {
                line: xx,
                picked: Kx === Ox.picked,
                level: Ox.level
              }), (0, ux.jsx)("span", {
                className: "GreenvilleDepotStencil",
                children: rx("greenvilleGame:demolitionDepotMaxLive", {
                  count: Sx
                })
              }), (0, ux.jsx)("span", {
                className: "GreenvilleDepotBlurb",
                children: rx(`greenvilleGame:${Jx}`)
              })]
            }, hx)
          }))
        }), (0, ux.jsx)(PH, {
          view: Ox,
          controller: Hx
        })]
      })
    }
    const WH = "greenvilleGarageView",
      YH = {
        open: !1,
        cars: [],
        out: null,
        awaiting: !1,
        selected: null,
        line: "dealershipGarageIntro"
      };
    class FH extends HH {
      constructor(xx, Hx, Ox, rx) {
        super(YH, xx, Hx), this.picks = void 0, this.select = xx => {
          this.set({
            ...this.getView(),
            selected: xx
          })
        }, this.EX = xx => {
          xx !== this.picks.getLastPending() && (this.picks.pushLatest(xx), this.set({
            ...this.getView(),
            out: xx,
            awaiting: !this.picks.Vo(),
            line: "dealershipGarageTip"
          }))
        }, this.onAnswersTimedOut = () => {
          const xx = this.getView();
          xx.open && this.set({
            ...xx,
            out: this.picks.getLatest(),
            awaiting: !this.picks.Vo()
          })
        }, this.picks = new xH(null, rx, Ox, this.onAnswersTimedOut)
      }
      ko(xx) {
        if ("open" === xx[0]) {
          var Hx;
          const Ox = xx[3];
          Ox && this.picks.takeAnswer();
          const rx = this.getView();
          if (Ox && !rx.open) return;
          this.picks.confirm(xx[2]);
          const Kx = xx[1],
            hx = this.picks.getLatest(),
            cx = !rx.open;
          this.show({
            open: !0,
            cars: Kx,
            out: hx,
            awaiting: !this.picks.Vo(),
            selected: cx ? null !== (Hx = null !== hx && void 0 !== hx ? hx : Kx[0]) && void 0 !== Hx ? Hx : null : rx.selected,
            line: cx ? "dealershipGarageIntro" : rx.line
          })
        } else this.close()
      }
      dropPresses() {
        this.picks.clear()
      }
    }

    function uH() {
      const {
        t: xx
      } = (0, Yx.D)();
      return (0, ux.jsx)("span", {
        className: "GreenvilleBoardBadge",
        children: xx("greenvilleGame:dealershipGarageOut")
      })
    }

    function dH(xx) {
      let {
        car: Hx,
        out: Ox,
        awaiting: rx,
        controller: Kx
      } = xx;
      const {
        t: hx
      } = (0, Yx.D)();
      return (0, ux.jsx)(AH, {
        icon: (0, ux.jsx)(iH, {
          item: Hx
        }),
        name: (0, ux.jsx)(oH, {
          item: Hx
        }),
        children: (0, ux.jsxs)("div", {
          className: "GreenvilleBoardActions",
          children: [Ox && (0, ux.jsx)("span", {
            className: "GreenvilleGarageOutStamp",
            children: hx("greenvilleGame:dealershipGarageOut")
          }), (0, ux.jsx)(cH.g, {
            disabled: Ox && rx,
            onClick: () => {
              Kx.EX(Hx)
            },
            children: hx(Ox ? "greenvilleGame:dealershipGarageBringBack" : "greenvilleGame:dealershipGarageTakeOut")
          })]
        })
      })
    }

    function GH(xx) {
      let {
        controller: Hx
      } = xx;
      const Ox = (0, zx.i)(WH, Hx.getView()),
        {
          t: rx
        } = (0, Yx.D)(),
        Kx = 0 === Ox.cars.length;
      return (0, ux.jsxs)(XH, {
        open: Ox.open,
        onDismiss: Hx.dismiss,
        title: rx("greenvilleGame:dealershipGarageTitle"),
        className: "GreenvilleGarageBoard",
        status: {
          speaker: rx("greenvilleGame:dealershipDelName"),
          line: rx(Kx ? "greenvilleGame:dealershipGarageEmpty" : `greenvilleGame:${Ox.line}`)
        },
        children: [!Kx && (0, ux.jsx)(jH, {
          roomy: !0,
          children: Ox.cars.map((xx => {
            const rx = xx === Ox.out;
            return (0, ux.jsx)(NH, {
              icon: (0, ux.jsx)(iH, {
                item: xx
              }),
              name: (0, ux.jsx)(oH, {
                item: xx
              }),
              selected: xx === Ox.selected,
              className: fx()("GreenvilleGarageBay", {
                Out: rx
              }),
              onSelect: () => {
                Hx.select(xx)
              },
              children: rx && (0, ux.jsx)(uH, {})
            }, xx)
          }))
        }), null !== Ox.selected && (0, ux.jsx)(dH, {
          car: Ox.selected,
          out: Ox.selected === Ox.out,
          awaiting: Ox.awaiting,
          controller: Hx
        })]
      })
    }
    const bH = {
        kind: "intro"
      },
      MH = {
        open: !1,
        orders: [],
        tracked: null,
        sellLines: [],
        level: 1,
        delivering: [],
        tab: "orders",
        selectedSlot: 0,
        selectedWood: 0,
        line: bH
      };

    function QH(xx) {
      let [Hx, Ox, rx, Kx, hx, cx] = xx;
      return {
        slot: Hx,
        titleKey: Ox,
        items: rx,
        exp: Kx,
        gold: hx,
        St: cx,
        ready: rx.every((xx => {
          let [, Hx, Ox] = xx;
          return Ox >= Hx
        }))
      }
    }

    function mH(xx, Hx) {
      return "sell" === Hx.action ? function(xx, Hx) {
        const Ox = xx.sellLines.map((xx => {
          const [Ox, , rx] = xx;
          return null !== Hx && Hx !== Ox ? xx : [Ox, 0, rx]
        }));
        return {
          ...xx,
          sellLines: Ox
        }
      }(xx, Hx.item) : "accept" === Hx.action ? function(xx, Hx) {
        var Ox;
        const rx = xx.orders[Hx];
        return {
          ...xx,
          tracked: null !== (Ox = xx.tracked) && void 0 !== Ox ? Ox : Hx,
          orders: xx.orders.map((xx => xx === rx ? {
            ...xx,
            St: !0
          } : xx)),
          sellLines: xx.sellLines.map((xx => {
            const [Hx, Ox, Kx] = xx, hx = rx.items.find((xx => {
              let [Ox] = xx;
              return Ox === Hx
            }));
            return void 0 === hx ? xx : [Hx, Math.max(0, Ox - hx[1]), Kx]
          }))
        }
      }(xx, Hx.slot) : "track" === Hx.action ? {
        ...xx,
        tracked: Hx.slot
      } : {
        ...xx,
        delivering: [...xx.delivering, Hx.slot]
      }
    }
    const sH = "greenvilleLumberMillView",
      nH = "greenvilleLumberTrackerView";
    class lH extends HH {
      constructor(xx, Hx, Ox, rx, hx) {
        super(MH, xx, Ox), this.publishTracker = Hx, this.board = null, this.commands = void 0, this.tracker = null, this.tab = "orders", this.selectedSlot = 0, this.selectedWood = 0, this.line = bH, this.selectTab = xx => {
          this.tab = xx, this.set({
            ...this.getView(),
            tab: xx
          })
        }, this.selectOrder = xx => {
          this.selectedSlot = xx, this.set({
            ...this.getView(),
            selectedSlot: xx
          })
        }, this.selectWood = xx => {
          this.selectedWood = xx, this.set({
            ...this.getView(),
            selectedWood: xx
          })
        }, this.accept = xx => {
          this.findOrder(xx).St || this.queue({
            action: "accept",
            slot: xx
          })
        }, this.track = xx => {
          this.getView().tracked !== xx && this.findOrder(xx).St && this.queue({
            action: "track",
            slot: xx
          })
        }, this.deliver = xx => {
          const Hx = this.findOrder(xx);
          Hx.St && Hx.ready && !this.getView().delivering.includes(xx) && this.queue({
            action: "deliver",
            slot: xx
          })
        }, this.sell = xx => {
          this.getView().sellLines.some((Hx => {
            let [Ox, rx] = Hx;
            return rx > 0 && (null === xx || xx === Ox)
          })) && this.queue({
            action: "sell",
            item: xx
          })
        }, this.onAnswersTimedOut = () => {
          this.getView().open && this.set(this.getBoardView())
        }, this.commands = new vx(hx, (xx => {
          rx(function(xx) {
            return "sell" === xx.action ? null === xx.item ? `${Kx}sell` : `${Kx}sell ${xx.item}` : `${Kx}${xx.action} ${xx.slot}`
          }(xx))
        }), this.onAnswersTimedOut)
      }
      getTracker() {
        return this.tracker
      }
      ko(xx) {
        if ("open" === xx[0]) {
          const Ox = xx[5],
            rx = Ox ? this.commands.takeAnswer() : null,
            Kx = !this.getView().open;
          if (Ox && Kx) return;
          if (Kx) this.onReopened(xx);
          else if (null !== rx) {
            var Hx;
            this.line = null !== (Hx = function(xx, Hx, Ox) {
              if ("deliver" === xx.action) {
                const [, rx] = Hx[1][xx.slot];
                return Ox[1][xx.slot][5] ? null : {
                  kind: "delivered",
                  titleKey: rx
                }
              }
              if ("sell" !== xx.action) return null;
              let rx = 0;
              return Hx[3].forEach(((Hx, Kx) => {
                let [hx, cx] = Hx;
                null !== xx.item && xx.item !== hx || (rx += Math.max(0, cx - Ox[3][Kx][1]))
              })), rx > 0 ? {
                kind: "bought",
                count: rx
              } : null
            }(rx, this.board, xx)) && void 0 !== Hx ? Hx : this.line
          }
          this.board = xx, this.show(this.getBoardView())
        } else "close" === xx[0] ? this.close() : (this.tracker = null === xx[1] ? null : QH(xx[1]), this.publishTracker(this.tracker))
      }
      dropPresses() {
        this.commands.clear(), this.board = null
      }
      findOrder(xx) {
        return this.getView().orders.find((Hx => Hx.slot === xx))
      }
      onReopened(xx) {
        let [, Hx, , Ox] = xx;
        const rx = Hx.map(QH).find((xx => xx.St && xx.ready)),
          Kx = Ox.findIndex((xx => {
            let [, Hx] = xx;
            return Hx > 0
          }));
        void 0 === rx && -1 !== Kx || (this.tab = "orders"), void 0 !== rx && (this.selectedSlot = rx.slot), -1 === Kx || this.selectedWood < Ox.length && Ox[this.selectedWood][1] > 0 || (this.selectedWood = Kx), this.line = bH
      }
      getBoardView() {
        const [, xx, Hx, Ox, rx] = this.board;
        let Kx = {
          open: !0,
          orders: xx.map(QH),
          tracked: Hx,
          sellLines: Ox,
          level: rx,
          delivering: [],
          tab: this.tab,
          selectedSlot: this.selectedSlot,
          selectedWood: this.selectedWood,
          line: this.line
        };
        for (const hx of this.commands.getPending()) Kx = mH(Kx, hx);
        return Kx
      }
      queue(xx) {
        this.commands.push(xx), this.set(this.getBoardView())
      }
    }
    var eH = Ox(1672),
      pH = Ox(2355);

    function EH(xx) {
      let {
        amount: Hx,
        item: Ox = Vx,
        UJ: rx,
        inTile: Kx = !1,
        iconRef: hx
      } = xx;
      return (0, ux.jsx)(eH.e, {
        delayShow: 200,
        hoverOnly: Kx,
        placement: "top",
        tooltipClassName: "GreenvilleChipTooltipBox",
        tooltipInner: (0, ux.jsx)(RH, {
          item: Ox,
          amount: Hx,
          UJ: rx
        }),
        children: (0, ux.jsxs)("span", {
          className: fx()("GreenvilleBoardChip", {
            Short: void 0 !== rx && rx < Hx
          }),
          children: [(0, ux.jsx)("span", {
            ref: hx,
            className: "GreenvilleBoardChipIcon",
            children: (0, ux.jsx)(iH, {
              item: Ox
            })
          }), Hx.toLocaleString()]
        })
      })
    }

    function RH(xx) {
      let {
        item: Hx,
        amount: Ox,
        UJ: rx
      } = xx;
      const {
        t: Kx
      } = (0, Yx.D)(), hx = (0, pH.g)("itemInfo", (xx => xx[Hx]));
      return (0, ux.jsxs)("div", {
        className: "GreenvilleChipTooltip",
        children: [(0, ux.jsxs)("div", {
          className: "GreenvilleChipTooltipHeader",
          children: [(0, ux.jsx)("span", {
            className: "GreenvilleChipTooltipIcon",
            children: (0, ux.jsx)(iH, {
              item: Hx
            })
          }), (0, ux.jsx)(oH, {
            item: Hx,
            className: "GreenvilleChipTooltipName"
          })]
        }), void 0 !== (null === hx || void 0 === hx ? void 0 : hx.description) && (0, ux.jsx)(SH.e, {
          text: hx.description,
          className: "GreenvilleChipTooltipDescription"
        }), void 0 !== rx && (0, ux.jsxs)("div", {
          className: fx()("GreenvilleChipTooltipHeld", {
            Short: rx < Ox
          }),
          children: [(0, ux.jsx)("span", {
            className: "GreenvilleChipTooltipLabel",
            children: Kx("greenvilleGame:boardYouHave")
          }), (0, ux.jsxs)("span", {
            className: "GreenvilleChipTooltipCount",
            children: [(0, ux.jsx)("span", {
              className: "GreenvilleChipTooltipHeldAmount",
              children: rx.toLocaleString()
            }), ` / ${Ox.toLocaleString()}`]
          }), (0, ux.jsx)("span", {
            className: "GreenvilleChipTooltipMeter",
            children: (0, ux.jsx)("span", {
              style: {
                width: (Ox > 0 ? 100 * Math.min(1, rx / Ox) : 100) + "%"
              }
            })
          })]
        })]
      })
    }

    function UH(xx) {
      let {
        children: Hx
      } = xx;
      const Ox = (0, tx.useRef)(null);
      (0, qx.e)(Lx, Ox);
      const rx = (0, qx.i)(Lx, wx());
      return (0, ux.jsxs)("div", {
        className: "GreenvilleBoardWallet",
        children: [Hx, (0, ux.jsx)(EH, {
          amount: rx,
          iconRef: Ox
        })]
      })
    }

    function qH(xx, Hx, Ox) {
      const rx = (0, tx.useRef)({
          slot: xx,
          St: Hx
        }),
        Kx = (0, tx.useRef)(-1 / 0);
      return (0, tx.useLayoutEffect)((() => {
        rx.current.slot === xx && rx.current.St && !Hx && (Kx.current = performance.now()), rx.current = {
          slot: xx,
          St: Hx
        }
      }), [xx, Hx]), () => {
        performance.now() - Kx.current >= 500 && Ox(xx)
      }
    }
    const LH = {
      New: "lumberBoardStateNew",
      Accepted: "lumberBoardStateAccepted",
      Tracking: "lumberBoardTracking",
      Ready: "lumberBoardStateReady"
    };

    function VH(xx, Hx) {
      return xx.St ? xx.ready ? "Ready" : xx.slot === Hx ? "Tracking" : "Accepted" : "New"
    }

    function wH(xx) {
      let {
        state: Hx
      } = xx;
      const {
        t: Ox
      } = (0, Yx.D)();
      return (0, ux.jsx)("span", {
        className: fx()("GreenvilleBoardBadge GreenvilleLumberState", Hx, {
          Muted: "Accepted" === Hx
        }),
        children: Ox(`greenvilleGame:${LH[Hx]}`)
      })
    }

    function BH(xx) {
      let {
        order: Hx
      } = xx;
      return (0, ux.jsx)("span", {
        className: "GreenvilleLumberNeeds",
        children: Hx.items.map((xx => {
          let [Hx, Ox, rx] = xx;
          const Kx = rx >= Ox;
          return (0, ux.jsxs)("span", {
            className: fx()("GreenvilleLumberNeed", {
              Met: Kx
            }),
            children: [(0, ux.jsx)("span", {
              className: "GreenvilleLumberNeedIcon",
              children: (0, ux.jsx)(iH, {
                item: Hx
              })
            }), (0, ux.jsx)(oH, {
              item: Hx,
              className: "GreenvilleLumberNeedName"
            }), (0, ux.jsxs)("span", {
              className: "GreenvilleLumberNeedCount",
              children: [Math.min(rx, Ox).toLocaleString(), "/", Ox.toLocaleString()]
            }), (0, ux.jsx)("span", {
              className: "GreenvilleLumberNeedTick",
              "aria-hidden": "true",
              children: Kx && "\u2713"
            })]
          }, Hx)
        }))
      })
    }

    function ZH(xx) {
      let {
        order: Hx,
        inTile: Ox = !1
      } = xx;
      const {
        t: rx
      } = (0, Yx.D)();
      return (0, ux.jsxs)("span", {
        className: "GreenvilleLumberReward",
        children: [(0, ux.jsx)(EH, {
          amount: Hx.gold,
          inTile: Ox
        }), (0, ux.jsx)("span", {
          className: "GreenvilleLumberExp",
          children: rx("greenvilleGame:boardExpGain", {
            exp: Hx.exp
          })
        })]
      })
    }

    function gH(xx) {
      let {
        view: Hx,
        order: Ox,
        controller: rx
      } = xx;
      const {
        t: Kx
      } = (0, Yx.D)(), {
        slot: hx,
        items: cx,
        St: Jx,
        ready: tx
      } = Ox, Sx = qH(hx, Jx, rx.accept), Dx = cx.reduce(((xx, Hx) => {
        let [, Ox, rx] = Hx;
        return xx + Math.max(0, Ox - rx)
      }), 0);
      return (0, ux.jsxs)("div", {
        className: "GreenvilleBoardActions",
        children: [!Jx && (0, ux.jsx)(cH.g, {
          onClick: Sx,
          children: Kx("greenvilleGame:lumberBoardAccept")
        }), Jx && (0, ux.jsx)(cH.l, {
          disabled: !tx,
          loading: Hx.delivering.includes(hx),
          onClick: () => {
            rx.deliver(hx)
          },
          children: Kx("greenvilleGame:lumberBoardDeliver")
        }), Jx && !tx && (0, ux.jsx)("span", {
          className: "GreenvilleBoardHint",
          children: Kx("greenvilleGame:lumberBoardDeliverMissing", {
            count: Dx
          })
        }), Jx && hx !== Hx.tracked && (0, ux.jsx)(cH.R, {
          onClick: () => {
            rx.track(hx)
          },
          children: Kx("greenvilleGame:lumberBoardTrack")
        })]
      })
    }

    function CH(xx) {
      let {
        view: Hx,
        controller: Ox
      } = xx;
      const {
        t: rx
      } = (0, Yx.D)(), Kx = Hx.orders[Hx.selectedSlot], hx = VH(Kx, Hx.tracked), cx = Kx.St && Kx.slot === Hx.tracked;
      return (0, ux.jsxs)(AH, {
        icon: (0, ux.jsx)(iH, {
          item: Kx.items[0][0]
        }),
        name: rx(`greenvilleGame:${Kx.titleKey}`),
        badges: (0, ux.jsxs)(ux.Fragment, {
          children: [(0, ux.jsx)(wH, {
            state: hx
          }), cx && "Ready" === hx && (0, ux.jsx)(wH, {
            state: "Tracking"
          })]
        }),
        children: [(0, ux.jsx)(BH, {
          order: Kx
        }), (0, ux.jsx)("dl", {
          className: "GreenvilleBoardFacts",
          children: (0, ux.jsxs)("div", {
            children: [(0, ux.jsx)("dt", {
              children: rx("greenvilleGame:lumberBoardReward")
            }), (0, ux.jsx)("dd", {
              children: (0, ux.jsx)(ZH, {
                order: Kx
              })
            })]
          })
        }), (0, ux.jsx)(gH, {
          view: Hx,
          order: Kx,
          controller: Ox
        })]
      })
    }

    function kH(xx) {
      let {
        view: Hx,
        controller: Ox
      } = xx;
      const {
        t: rx
      } = (0, Yx.D)();
      return (0, ux.jsxs)(ux.Fragment, {
        children: [(0, ux.jsx)(jH, {
          className: "GreenvilleLumberTickets",
          roomy: !0,
          children: Hx.orders.map((xx => {
            const Kx = VH(xx, Hx.tracked);
            return (0, ux.jsxs)(NH, {
              icon: (0, ux.jsx)(iH, {
                item: xx.items[0][0]
              }),
              name: rx(`greenvilleGame:${xx.titleKey}`),
              selected: xx.slot === Hx.selectedSlot,
              className: fx()("GreenvilleLumberTicket", Kx),
              onSelect: () => {
                Ox.selectOrder(xx.slot)
              },
              children: [(0, ux.jsx)(wH, {
                state: Kx
              }), (0, ux.jsx)(BH, {
                order: xx
              }), (0, ux.jsx)(ZH, {
                order: xx,
                inTile: !0
              })]
            }, xx.slot)
          }))
        }), (0, ux.jsx)(CH, {
          view: Hx,
          controller: Ox
        })]
      })
    }

    function yH(xx) {
      let {
        item: Hx
      } = xx;
      return (0, ux.jsx)("span", {
        className: "GreenvilleLumberLogEnd",
        children: (0, ux.jsx)(iH, {
          item: Hx
        })
      })
    }

    function vH(xx) {
      let {
        view: Hx,
        controller: Ox
      } = xx;
      const {
        t: rx
      } = (0, Yx.D)(), [Kx, hx, cx] = Hx.sellLines[Hx.selectedWood], Jx = function(xx, Hx) {
        let Ox = 0,
          rx = 0;
        for (const Kx of xx.orders)
          if (Kx.St)
            for (const [xx, hx, cx] of Kx.items) xx === Hx && (Ox += hx, rx = cx);
        return Math.min(Ox, rx)
      }(Hx, Kx), tx = Hx.sellLines.some((xx => {
        let [, Hx] = xx;
        return Hx > 0
      }));
      return (0, ux.jsxs)(AH, {
        icon: (0, ux.jsx)(yH, {
          item: Kx
        }),
        name: (0, ux.jsx)(oH, {
          item: Kx
        }),
        badges: hx > 0 && (0, ux.jsx)("span", {
          className: "GreenvilleBoardBadge",
          children: rx("greenvilleGame:lumberBoardSellHeld", {
            count: hx
          })
        }),
        children: [(0, ux.jsxs)("dl", {
          className: "GreenvilleBoardFacts",
          children: [(0, ux.jsxs)("div", {
            children: [(0, ux.jsx)("dt", {
              children: rx("greenvilleGame:boardYouHave")
            }), (0, ux.jsx)("dd", {
              children: (Jx + hx).toLocaleString()
            })]
          }), (0, ux.jsxs)("div", {
            children: [(0, ux.jsx)("dt", {
              children: rx("greenvilleGame:lumberBoardSellKept")
            }), (0, ux.jsx)("dd", {
              children: Jx.toLocaleString()
            })]
          }), (0, ux.jsxs)("div", {
            children: [(0, ux.jsx)("dt", {
              children: rx("greenvilleGame:lumberBoardSellSpare")
            }), (0, ux.jsx)("dd", {
              className: fx()("GreenvilleLumberSpare", {
                None: 0 === hx
              }),
              children: hx.toLocaleString()
            })]
          }), (0, ux.jsxs)("div", {
            children: [(0, ux.jsx)("dt", {
              children: rx("greenvilleGame:lumberBoardSellEach")
            }), (0, ux.jsx)("dd", {
              children: (0, ux.jsx)(EH, {
                amount: cx
              })
            })]
          })]
        }), (0, ux.jsxs)("div", {
          className: "GreenvilleBoardActions",
          children: [(0, ux.jsxs)(cH.l, {
            disabled: 0 === hx,
            onClick: () => {
              Ox.sell(Kx)
            },
            children: [hx > 0 && rx("greenvilleGame:lumberBoardSell", {
              count: hx
            }), 0 === hx && rx(Jx > 0 ? "greenvilleGame:lumberBoardSellKeptAll" : "greenvilleGame:lumberBoardSellNone")]
          }), (0, ux.jsx)(cH.g, {
            disabled: !tx,
            onClick: () => {
              Ox.sell(null)
            },
            children: rx("greenvilleGame:lumberBoardSellAll")
          })]
        })]
      })
    }

    function xO(xx) {
      let {
        view: Hx,
        controller: Ox
      } = xx;
      const {
        t: rx
      } = (0, Yx.D)();
      return (0, ux.jsxs)(ux.Fragment, {
        children: [(0, ux.jsx)(jH, {
          className: "GreenvilleLumberWoodPile",
          children: Hx.sellLines.map(((xx, Kx) => {
            let [hx, cx, Jx] = xx;
            return (0, ux.jsxs)(NH, {
              icon: (0, ux.jsx)(yH, {
                item: hx
              }),
              name: (0, ux.jsx)(oH, {
                item: hx
              }),
              selected: Kx === Hx.selectedWood,
              className: fx()("GreenvilleLumberWood", {
                Spare: cx > 0
              }),
              onSelect: () => {
                Ox.selectWood(Kx)
              },
              children: [cx > 0 && (0, ux.jsx)("span", {
                className: "GreenvilleBoardBadge",
                children: rx("greenvilleGame:lumberBoardSellHeld", {
                  count: cx
                })
              }), (0, ux.jsx)(EH, {
                amount: Jx,
                inTile: !0
              })]
            }, hx)
          }))
        }), (0, ux.jsx)(vH, {
          view: Hx,
          controller: Ox
        })]
      })
    }

    function HO(xx) {
      let {
        controller: Hx
      } = xx;
      const Ox = (0, zx.i)(sH, Hx.getView()),
        {
          t: rx
        } = (0, Yx.D)(),
        Kx = function(xx) {
          const {
            t: Hx
          } = (0, Yx.D)();
          return "delivered" === xx.kind ? Hx("greenvilleGame:lumberTimbertoothThanks", {
            order: Hx(`greenvilleGame:${xx.titleKey}`)
          }) : "bought" === xx.kind ? Hx("greenvilleGame:lumberTimbertoothBought", {
            count: xx.count
          }) : Hx("greenvilleGame:lumberBoardIntro")
        }(Ox.line);
      if (0 === Ox.orders.length) return null;
      const hx = Ox.orders.filter((xx => xx.St && xx.ready)).length,
        cx = Ox.sellLines.reduce(((xx, Hx) => {
          let [, Ox] = Hx;
          return xx + Ox
        }), 0);
      return (0, ux.jsxs)(XH, {
        open: Ox.open,
        onDismiss: Hx.dismiss,
        title: rx("greenvilleGame:lumberBoardTitle"),
        className: "GreenvilleLumberBoard",
        headerExtra: (0, ux.jsx)(UH, {
          children: (0, ux.jsx)("span", {
            className: "GreenvilleBoardLevel",
            children: rx("greenvilleGame:lumberBoardLevel", {
              level: Ox.level
            })
          })
        }),
        tabs: (0, ux.jsx)(IH, {
          tabs: [{
            id: "orders",
            label: rx("greenvilleGame:lumberBoardOrders"),
            badge: hx > 0 && (0, ux.jsx)("span", {
              className: "GreenvilleBoardBadge Ready",
              children: rx("greenvilleGame:lumberBoardReadyCount", {
                count: hx
              })
            })
          }, {
            id: "sell",
            label: rx("greenvilleGame:lumberBoardSellHeading"),
            badge: cx > 0 && (0, ux.jsx)("span", {
              className: "GreenvilleBoardBadge",
              children: rx("greenvilleGame:lumberBoardSellHeld", {
                count: cx
              })
            })
          }],
          selected: Ox.tab,
          onSelect: Hx.selectTab
        }),
        status: {
          speaker: rx("greenvilleGame:lumberTimbertoothName"),
          line: Kx
        },
        children: ["orders" === Ox.tab && (0, ux.jsx)(kH, {
          view: Ox,
          controller: Hx
        }), "sell" === Ox.tab && (0, ux.jsx)(xO, {
          view: Ox,
          controller: Hx
        })]
      })
    }

    function OO(xx) {
      let {
        controller: Hx
      } = xx;
      (0, zx.i)(nH, null);
      const {
        t: Ox
      } = (0, Yx.D)(), rx = Hx.getTracker();
      return null === rx ? null : (0, ux.jsxs)("div", {
        className: "GreenvilleTrackerCard",
        children: [(0, ux.jsx)("strong", {
          className: "GreenvilleTrackerTitle",
          children: Ox(`greenvilleGame:${rx.titleKey}`)
        }), (0, ux.jsx)("ul", {
          className: "GreenvilleTrackerRows",
          children: rx.items.map((xx => {
            let [Hx, Ox, rx] = xx;
            return (0, ux.jsxs)("li", {
              className: fx()("GreenvilleTrackerRow", {
                Done: rx >= Ox
              }),
              children: [(0, ux.jsx)("span", {
                className: "GreenvilleTrackerIcon",
                "aria-hidden": "true",
                children: (0, ux.jsx)(Px.b, {
                  itemName: Hx,
                  amount: 0
                })
              }), (0, ux.jsx)(oH, {
                item: Hx,
                className: "GreenvilleTrackerLabel"
              }), (0, ux.jsxs)("span", {
                className: "GreenvilleTrackerValue",
                children: [Math.min(rx, Ox), "/", Ox]
              })]
            }, Hx)
          }))
        }), rx.ready && (0, ux.jsx)("div", {
          className: "GreenvilleTrackerReady",
          role: "status",
          children: Ox("greenvilleGame:lumberTrackerReady")
        })]
      })
    }
    const rO = "greenvilleOreBuyerView",
      KO = {
        open: !1,
        lines: [],
        selected: 0,
        level: 1
      };
    class hO extends HH {
      constructor(xx, Hx, Ox, rx) {
        super(KO, xx, Hx), this.sales = void 0, this.serverLines = [], this.select = xx => {
          this.set({
            ...this.getView(),
            selected: xx
          })
        }, this.sell = xx => {
          this.getView().lines.some((Hx => {
            let [Ox, , , , rx] = Hx;
            return rx > 0 && (null === xx || xx === Ox)
          })) && (this.sales.push(xx), this.set({
            ...this.getView(),
            lines: this.getLines()
          }))
        }, this.onAnswersTimedOut = () => {
          const xx = this.getView();
          xx.open && this.set({
            ...xx,
            lines: this.getLines()
          })
        }, this.sales = new vx(rx, Ox, this.onAnswersTimedOut)
      }
      ko(xx) {
        if ("close" !== xx[0]) {
          const [, Hx, Ox] = xx, rx = "open" === xx[0] && xx[3];
          rx && this.sales.takeAnswer();
          const Kx = this.getView();
          if ((rx || "refresh" === xx[0]) && !Kx.open) return;
          this.serverLines = Hx;
          const hx = Hx.findIndex((xx => xx[4] > 0));
          this.show({
            open: !0,
            lines: this.getLines(),
            selected: Kx.open ? Kx.selected : Math.max(0, hx),
            level: Ox
          })
        } else this.close()
      }
      dropPresses() {
        this.sales.clear()
      }
      getLines() {
        const xx = this.sales.getPending();
        return this.serverLines.map((Hx => {
          const [Ox, rx, Kx, hx, , cx] = Hx;
          return xx.some((xx => null === xx || xx === Ox)) ? [Ox, rx, Kx, hx, 0, cx] : Hx
        }))
      }
    }

    function cO(xx) {
      let {
        line: Hx,
        level: Ox
      } = xx;
      const {
        t: rx
      } = (0, Yx.D)(), [, , , Kx, hx, cx] = Hx;
      return (0, ux.jsxs)(ux.Fragment, {
        children: [hx > 0 && (0, ux.jsx)("span", {
          className: "GreenvilleBoardBadge",
          children: rx("greenvilleGame:oreBuyerHeld", {
            count: hx
          })
        }), Kx > Ox && (0, ux.jsxs)("span", {
          className: "GreenvilleBoardBadge Muted",
          children: [(0, ux.jsx)(hH.e, {
            name: "lock"
          }), rx("greenvilleGame:boardLevelBadge", {
            level: Kx
          })]
        }), Kx <= Ox && cx && (0, ux.jsx)("span", {
          className: "GreenvilleBoardBadge GreenvilleOreRare",
          children: rx("greenvilleGame:oreBuyerRare")
        })]
      })
    }

    function JO(xx) {
      let {
        line: Hx
      } = xx;
      return (0, ux.jsx)("span", {
        className: "GreenvilleOreSample",
        children: (0, ux.jsx)(iH, {
          item: Hx[0]
        })
      })
    }

    function tO(xx) {
      let {
        view: Hx,
        controller: Ox
      } = xx;
      const {
        t: rx
      } = (0, Yx.D)(), Kx = Hx.lines[Hx.selected], [hx, cx, Jx, tx, Sx, Dx] = Kx, ox = tx > Hx.level, ix = Hx.lines.some((xx => xx[4] > 0));
      return (0, ux.jsxs)(AH, {
        icon: (0, ux.jsx)(JO, {
          line: Kx
        }),
        name: (0, ux.jsx)(oH, {
          item: hx
        }),
        badges: (0, ux.jsx)(cO, {
          line: Kx,
          level: Hx.level
        }),
        children: [(0, ux.jsxs)("dl", {
          className: "GreenvilleBoardFacts",
          children: [(0, ux.jsxs)("div", {
            children: [(0, ux.jsx)("dt", {
              children: rx("greenvilleGame:boardYouHave")
            }), (0, ux.jsx)("dd", {
              className: fx()("GreenvilleOreHeld", {
                None: 0 === Sx
              }),
              children: Sx.toLocaleString()
            })]
          }), (0, ux.jsxs)("div", {
            children: [(0, ux.jsx)("dt", {
              children: rx("greenvilleGame:oreBuyerPriceEach")
            }), (0, ux.jsx)("dd", {
              children: (0, ux.jsx)(EH, {
                amount: cx
              })
            })]
          }), (0, ux.jsxs)("div", {
            children: [(0, ux.jsx)("dt", {
              children: rx("greenvilleGame:oreBuyerExpEach")
            }), (0, ux.jsxs)("dd", {
              className: "GreenvilleOreExp",
              children: ["+", Jx]
            })]
          })]
        }), Dx && (0, ux.jsx)("p", {
          className: "GreenvilleBoardDescription",
          children: rx("greenvilleGame:oreBuyerLegendary")
        }), ox && (0, ux.jsxs)(ux.Fragment, {
          children: [(0, ux.jsx)("p", {
            className: "GreenvilleBoardHint",
            children: rx("greenvilleGame:oreBuyerLocked", {
              level: tx
            })
          }), (0, ux.jsx)("p", {
            className: "GreenvilleBoardDescription",
            children: rx("greenvilleGame:oreBuyerTip")
          })]
        }), (0, ux.jsxs)("div", {
          className: "GreenvilleBoardActions",
          children: [(0, ux.jsxs)(cH.l, {
            disabled: 0 === Sx,
            onClick: () => {
              Ox.sell(hx)
            },
            children: [Sx > 0 && rx("greenvilleGame:oreBuyerSell", {
              count: Sx
            }), 0 === Sx && rx("greenvilleGame:oreBuyerSellNone")]
          }), (0, ux.jsx)(cH.g, {
            disabled: !ix,
            onClick: () => {
              Ox.sell(null)
            },
            children: rx("greenvilleGame:oreBuyerSellAll")
          })]
        })]
      })
    }

    function SO(xx) {
      let {
        controller: Hx
      } = xx;
      const Ox = (0, zx.i)(rO, Hx.getView()),
        {
          t: rx
        } = (0, Yx.D)();
      return 0 === Ox.lines.length ? null : (0, ux.jsxs)(XH, {
        open: Ox.open,
        onDismiss: Hx.dismiss,
        title: rx("greenvilleGame:oreBuyerTitle"),
        className: "GreenvilleOreBuyerBoard",
        headerExtra: (0, ux.jsx)(UH, {
          children: (0, ux.jsx)("span", {
            className: "GreenvilleBoardLevel",
            children: rx("greenvilleGame:oreBuyerLevel", {
              level: Ox.level
            })
          })
        }),
        status: {
          speaker: rx("greenvilleGame:oreBuyerName"),
          line: rx("greenvilleGame:oreBuyerGreet")
        },
        children: [(0, ux.jsx)(jH, {
          roomy: !0,
          children: Ox.lines.map(((xx, Kx) => {
            const [hx, cx, Jx, tx, Sx, Dx] = xx;
            return (0, ux.jsxs)(NH, {
              icon: (0, ux.jsx)(JO, {
                line: xx
              }),
              name: (0, ux.jsx)(oH, {
                item: hx
              }),
              selected: Kx === Ox.selected,
              locked: tx > Ox.level && 0 === Sx,
              className: fx()("GreenvilleOreTile", {
                Legendary: Dx
              }),
              onSelect: () => {
                Hx.select(Kx)
              },
              children: [(0, ux.jsx)(cO, {
                line: xx,
                level: Ox.level
              }), (0, ux.jsxs)("span", {
                className: "GreenvilleOrePrice",
                children: [(0, ux.jsx)(EH, {
                  amount: cx,
                  inTile: !0
                }), (0, ux.jsx)("span", {
                  className: "GreenvilleOreExp",
                  children: rx("greenvilleGame:boardExpGain", {
                    exp: Jx
                  })
                })]
              })]
            }, hx)
          }))
        }), (0, ux.jsx)(tO, {
          view: Ox,
          controller: Hx
        })]
      })
    }
    const DO = {
      kind: "greet"
    };

    function oO(xx) {
      return xx.every((xx => {
        let [, , Hx, Ox] = xx;
        return Ox >= Hx
      }))
    }

    function iO(xx) {
      let [Hx, Ox, rx, Kx, hx, cx] = xx;
      return {
        slot: Hx,
        nameKey: Ox,
        needs: rx,
        exp: Kx,
        gold: hx,
        St: cx,
        ready: oO(rx)
      }
    }

    function XO(xx, Hx) {
      let [, , Ox, rx] = xx;
      return Hx ? Ox : Ox - rx
    }

    function IO(xx, Hx) {
      let [Ox, rx] = xx;
      return Ox === Hx.item && null !== rx === Hx.golden
    }

    function jO(xx, Hx) {
      return (Hx.golden ? xx.goldenLines : xx.sellLines).find((xx => IO(xx, Hx)))
    }

    function NO(xx, Hx) {
      return "sell" === Hx.action ? TO(function(xx, Hx, Ox) {
        const rx = xx => {
          if (null !== Hx && !IO(xx, Hx)) return xx;
          const [rx, Kx, hx, cx, Jx] = xx;
          return [rx, Kx, hx - XO(xx, Ox), Ox ? 0 : cx, Jx]
        };
        return {
          ...xx,
          sellLines: xx.sellLines.map(rx),
          goldenLines: AO(xx.goldenLines.map(rx))
        }
      }(xx, Hx.kind, Hx.all)) : "accept" === Hx.action ? function(xx, Hx) {
        var Ox;
        const {
          needs: rx
        } = xx.orders[Hx], Kx = xx => {
          const [Hx, Ox, Kx, hx, cx] = xx, Jx = fO(rx, xx);
          return Jx ? [Hx, Ox, Kx, Math.min(Kx, hx + Jx[2]), cx] : xx
        };
        return {
          ...xx,
          tracked: null !== (Ox = xx.tracked) && void 0 !== Ox ? Ox : Hx,
          orders: xx.orders.map((xx => xx.slot === Hx ? {
            ...xx,
            St: !0
          } : xx)),
          sellLines: xx.sellLines.map(Kx),
          goldenLines: xx.goldenLines.map(Kx)
        }
      }(xx, Hx.slot) : "track" === Hx.action ? {
        ...xx,
        tracked: Hx.slot
      } : TO(function(xx, Hx) {
        const {
          needs: Ox
        } = xx.orders[Hx], rx = xx => {
          const [Hx, rx, Kx, hx, cx] = xx, Jx = fO(Ox, xx);
          return Jx ? [Hx, rx, Kx - Jx[2], hx - Jx[2], cx] : xx
        };
        return {
          ...xx,
          sellLines: xx.sellLines.map(rx),
          goldenLines: AO(xx.goldenLines.map(rx)),
          delivering: [...xx.delivering, Hx]
        }
      }(xx, Hx.slot))
    }

    function AO(xx) {
      return xx.filter((xx => {
        let [, , Hx] = xx;
        return Hx > 0
      }))
    }

    function fO(xx, Hx) {
      let [Ox, rx] = Hx;
      return xx.find((xx => {
        let [Hx, Kx] = xx;
        return Hx === Ox && Kx === rx
      }))
    }

    function TO(xx) {
      const Hx = (Hx, Ox) => {
          const rx = (null === Ox ? xx.sellLines : xx.goldenLines).find((xx => {
            let [Ox] = xx;
            return Ox === Hx
          }));
          return rx ? rx[2] : 0
        },
        Ox = xx.orders.map((Ox => {
          if (xx.delivering.includes(Ox.slot)) return Ox;
          const rx = Ox.needs.map((xx => {
            let [Ox, rx, Kx] = xx;
            return [Ox, rx, Kx, Hx(Ox, rx)]
          }));
          return {
            ...Ox,
            needs: rx,
            ready: oO(rx)
          }
        }));
      return {
        ...xx,
        orders: Ox
      }
    }

    function aO(xx) {
      let [, , , Hx, Ox] = xx;
      return [...Hx, ...Ox].reduce(((xx, Hx) => {
        let [, , Ox] = Hx;
        return xx + Ox
      }), 0)
    }
    const PO = "greenvilleFarmBoardView",
      zO = "greenvilleFarmTrackerView",
      WO = {
        open: !1,
        orders: [],
        tracked: null,
        sellLines: [],
        goldenLines: [],
        level: 1,
        delivering: [],
        tab: "orders",
        selectedOrder: 0,
        selectedProduce: null,
        line: DO
      };
    class YO extends HH {
      constructor(xx, Hx, Ox, rx, Kx) {
        super(WO, xx, Ox), this.publishTracker = Hx, this.board = null, this.commands = void 0, this.tracker = null, this.tab = "orders", this.selectedOrder = 0, this.selectedProduce = null, this.line = DO, this.selectTab = xx => {
          this.tab = xx, this.set(this.getBoardView())
        }, this.selectOrder = xx => {
          this.selectedOrder = xx, this.set(this.getBoardView())
        }, this.selectProduce = xx => {
          this.selectedProduce = xx, this.set(this.getBoardView())
        }, this.accept = xx => {
          this.getView().orders[xx].St || this.queue({
            action: "accept",
            slot: xx
          })
        }, this.track = xx => {
          const Hx = this.getView();
          Hx.tracked !== xx && Hx.orders[xx].St && this.queue({
            action: "track",
            slot: xx
          })
        }, this.deliver = xx => {
          const Hx = this.getView(),
            Ox = Hx.orders[xx];
          Ox.St && Ox.ready && !Hx.delivering.includes(xx) && this.queue({
            action: "deliver",
            slot: xx
          })
        }, this.sell = (xx, Hx) => {
          this.queueSale({
            item: xx,
            golden: Hx
          }, !1)
        }, this.sellSpare = () => {
          this.queueSale(null, !1)
        }, this.sellAll = () => {
          this.queueSale(null, !0)
        }, this.onAnswersTimedOut = () => {
          this.getView().open && this.set(this.settleView())
        }, this.commands = new vx(Kx, (xx => {
          rx(function(xx) {
            return "sell" !== xx.action ? `${hx}${xx.action} ${xx.slot}` : xx.all ? `${hx}sellAll` : null === xx.kind ? `${hx}sell` : `${hx}${xx.kind.golden?"sellGolden":"sell"} ${xx.kind.item}`
          }(xx))
        }), this.onAnswersTimedOut)
      }
      getTracker() {
        return this.tracker
      }
      ko(xx) {
        if ("open" === xx[0]) {
          const Ox = xx[7],
            rx = Ox ? this.commands.takeAnswer() : null,
            Kx = !this.getView().open;
          if (Ox && Kx) return;
          const hx = this.board;
          if (this.board = xx, Kx) this.onReopened();
          else if (null !== rx) {
            var Hx;
            this.line = null !== (Hx = function(xx, Hx, Ox) {
              const rx = Ox[6] - Hx[6];
              if (rx <= 0) return null;
              if ("deliver" === xx.action) return {
                kind: "delivered",
                nameKey: Hx[1][xx.slot][1],
                gold: rx
              };
              const Kx = aO(Hx) - aO(Ox);
              return "sell" === xx.action && Kx > 0 ? {
                kind: "sold",
                count: Kx,
                gold: rx
              } : null
            }(rx, hx, xx)) && void 0 !== Hx ? Hx : this.line
          }
          this.show(this.settleView())
        } else "close" === xx[0] ? this.close() : (this.tracker = null === xx[1] ? null : iO(xx[1]), this.publishTracker(this.tracker))
      }
      dropPresses() {
        this.commands.clear(), this.board = null
      }
      onReopened() {
        this.line = DO;
        const xx = this.toView(this.board).orders.find((xx => xx.St && xx.ready));
        xx && (this.tab = "orders", this.selectedOrder = xx.slot)
      }
      queueSale(xx, Hx) {
        const {
          sellLines: Ox,
          goldenLines: rx
        } = this.getView();
        [...Ox, ...rx].some((Ox => XO(Ox, Hx) > 0 && (null === xx || IO(Ox, xx)))) && this.queue({
          action: "sell",
          kind: xx,
          all: Hx
        })
      }
      toView(xx) {
        let [, Hx, Ox, rx, Kx, hx] = xx;
        return {
          open: !0,
          orders: Hx.map(iO),
          tracked: Ox,
          sellLines: rx,
          goldenLines: Kx,
          level: hx,
          delivering: [],
          tab: this.tab,
          selectedOrder: this.selectedOrder,
          selectedProduce: this.selectedProduce,
          line: this.line
        }
      }
      getBoardView() {
        let xx = this.toView(this.board);
        for (const Hx of this.commands.getPending()) xx = NO(xx, Hx);
        return {
          ...xx,
          selectedProduce: this.pickProduce(xx)
        }
      }
      settleView() {
        const xx = this.getBoardView();
        return this.commands.Vo() && (this.selectedProduce = xx.selectedProduce), xx
      }
      pickProduce(xx) {
        var Hx, Ox;
        const rx = this.selectedProduce;
        if (rx && jO(xx, rx)) return rx;
        if (rx) return {
          item: rx.item,
          golden: !1
        };
        const [Kx, hx] = null !== (Hx = null !== (Ox = xx.goldenLines[0]) && void 0 !== Ox ? Ox : xx.sellLines.find((xx => {
          let [, , Hx] = xx;
          return Hx > 0
        }))) && void 0 !== Hx ? Hx : xx.sellLines[0];
        return {
          item: Kx,
          golden: null !== hx
        }
      }
      queue(xx) {
        this.commands.push(xx), this.set(this.getBoardView())
      }
    }
    var FO = Ox(1656);

    function uO() {
      const xx = (0, tx.useRef)(null);
      return (0, FO.e)(xx), (0, ux.jsx)("span", {
        ref: xx,
        className: "GreenvilleFarmSparkle",
        "aria-hidden": "true"
      })
    }

    function dO(xx) {
      let {
        item: Hx,
        golden: Ox
      } = xx;
      return (0, ux.jsx)("span", {
        className: fx()("GreenvilleFarmProduce", {
          Golden: Ox
        }),
        children: (0, ux.jsx)(iH, {
          item: Hx
        })
      })
    }

    function GO(xx) {
      let {
        item: Hx,
        goldenNameKey: Ox
      } = xx;
      const {
        t: rx
      } = (0, Yx.D)();
      return null !== Ox ? (0, ux.jsx)("span", {
        className: "GreenvilleFarmGoldenName",
        children: rx(Ox)
      }) : (0, ux.jsx)(oH, {
        item: Hx
      })
    }
    const bO = {
      New: "greenvilleGame:farmBoardNew",
      Accepted: "greenvilleGame:farmBoardAccepted",
      Tracking: "greenvilleGame:farmOrderTracking",
      Ready: "greenvilleGame:farmBoardReady"
    };

    function MO(xx, Hx) {
      return xx.St ? xx.ready ? "Ready" : Hx ? "Tracking" : "Accepted" : "New"
    }

    function QO(xx) {
      return xx.needs.some((xx => {
        let [, Hx] = xx;
        return null !== Hx
      }))
    }

    function mO(xx) {
      let {
        order: Hx
      } = xx;
      const [Ox, rx] = Hx.needs[0];
      return (0, ux.jsx)(dO, {
        item: Ox,
        golden: null !== rx
      })
    }

    function sO(xx) {
      let {
        state: Hx
      } = xx;
      const {
        t: Ox
      } = (0, Yx.D)();
      return (0, ux.jsx)("span", {
        className: fx()("GreenvilleBoardBadge GreenvilleFarmState", Hx),
        children: Ox(bO[Hx])
      })
    }

    function nO(xx) {
      let {
        needs: Hx
      } = xx;
      return (0, ux.jsx)("span", {
        className: "GreenvilleFarmNeeds",
        children: Hx.map((xx => {
          let [Hx, Ox, rx, Kx] = xx;
          const hx = Kx >= rx;
          return (0, ux.jsxs)("span", {
            className: fx()("GreenvilleFarmNeed", {
              Met: hx,
              Golden: null !== Ox
            }),
            children: [(0, ux.jsx)("span", {
              className: "GreenvilleFarmNeedIcon",
              children: (0, ux.jsx)(dO, {
                item: Hx,
                golden: null !== Ox
              })
            }), (0, ux.jsx)("span", {
              className: "GreenvilleFarmNeedName",
              children: (0, ux.jsx)(GO, {
                item: Hx,
                goldenNameKey: Ox
              })
            }), (0, ux.jsxs)("span", {
              className: "GreenvilleFarmNeedCount",
              children: [hx && "\u2713 ", Math.min(Kx, rx), "/", rx]
            })]
          }, `${Hx}|${Ox}`)
        }))
      })
    }

    function lO(xx) {
      let {
        order: Hx,
        inTile: Ox = !1
      } = xx;
      const {
        t: rx
      } = (0, Yx.D)();
      return (0, ux.jsxs)("span", {
        className: "GreenvilleFarmReward",
        children: [(0, ux.jsx)(EH, {
          amount: Hx.gold,
          inTile: Ox
        }), (0, ux.jsx)("span", {
          className: "GreenvilleFarmExp",
          children: rx("greenvilleGame:boardExpGain", {
            exp: Hx.exp
          })
        })]
      })
    }

    function eO(xx) {
      let {
        view: Hx,
        controller: Ox
      } = xx;
      const {
        t: rx
      } = (0, Yx.D)(), Kx = Hx.orders[Hx.selectedOrder], {
        slot: hx,
        nameKey: cx,
        needs: Jx,
        St: tx,
        ready: Sx
      } = Kx, Dx = hx === Hx.tracked, ox = qH(hx, tx, Ox.accept), ix = Jx.reduce(((xx, Hx) => {
        let [, , Ox, rx] = Hx;
        return xx + Math.max(0, Ox - rx)
      }), 0);
      return (0, ux.jsxs)(AH, {
        icon: (0, ux.jsx)(mO, {
          order: Kx
        }),
        name: rx(cx),
        badges: (0, ux.jsxs)(ux.Fragment, {
          children: [(0, ux.jsx)(sO, {
            state: MO(Kx, Dx)
          }), QO(Kx) && (0, ux.jsx)("span", {
            className: "GreenvilleBoardBadge GreenvilleFarmGoldenBadge",
            children: rx("greenvilleGame:farmBoardGolden")
          })]
        }),
        children: [(0, ux.jsx)(nO, {
          needs: Jx
        }), (0, ux.jsx)("dl", {
          className: "GreenvilleBoardFacts",
          children: (0, ux.jsxs)("div", {
            children: [(0, ux.jsx)("dt", {
              children: rx("greenvilleGame:farmBoardReward")
            }), (0, ux.jsx)("dd", {
              children: (0, ux.jsx)(lO, {
                order: Kx
              })
            })]
          })
        }), (0, ux.jsxs)("div", {
          className: "GreenvilleBoardActions",
          children: [!tx && (0, ux.jsx)(cH.g, {
            onClick: ox,
            children: rx("greenvilleGame:farmOrderAccept")
          }), tx && Dx && (0, ux.jsxs)("span", {
            className: "GreenvilleFarmTracking",
            children: [(0, ux.jsx)(hH.e, {
              name: "crosshairs"
            }), rx("greenvilleGame:farmOrderTracking")]
          }), tx && !Dx && (0, ux.jsx)(cH.R, {
            onClick: () => {
              Ox.track(hx)
            },
            children: rx("greenvilleGame:farmOrderTrack")
          }), tx && (0, ux.jsx)(cH.l, {
            disabled: !Sx,
            loading: Hx.delivering.includes(hx),
            onClick: () => {
              Ox.deliver(hx)
            },
            children: rx("greenvilleGame:farmOrderDeliver")
          }), tx && !Sx && (0, ux.jsx)("span", {
            className: "GreenvilleBoardHint",
            children: rx("greenvilleGame:farmBoardMissing", {
              count: ix
            })
          })]
        })]
      })
    }

    function pO(xx) {
      let {
        view: Hx,
        controller: Ox
      } = xx;
      const {
        t: rx
      } = (0, Yx.D)();
      return (0, ux.jsxs)(ux.Fragment, {
        children: [(0, ux.jsx)(jH, {
          roomy: !0,
          children: Hx.orders.map((xx => (0, ux.jsxs)(NH, {
            icon: (0, ux.jsx)(mO, {
              order: xx
            }),
            name: rx(xx.nameKey),
            selected: xx.slot === Hx.selectedOrder,
            className: fx()("GreenvilleFarmBasket", {
              WantsGolden: QO(xx)
            }),
            onSelect: () => {
              Ox.selectOrder(xx.slot)
            },
            children: [(0, ux.jsx)(sO, {
              state: MO(xx, xx.slot === Hx.tracked)
            }), (0, ux.jsx)(nO, {
              needs: xx.needs
            }), (0, ux.jsx)(lO, {
              order: xx,
              inTile: !0
            })]
          }, xx.slot)))
        }), (0, ux.jsx)(eO, {
          view: Hx,
          controller: Ox
        })]
      })
    }

    function EO(xx) {
      let {
        line: Hx,
        selected: Ox,
        onSelect: rx
      } = xx;
      const [Kx, hx, cx, , Jx] = Hx, tx = null !== hx;
      return (0, ux.jsxs)(NH, {
        icon: (0, ux.jsx)(dO, {
          item: Kx,
          golden: tx
        }),
        name: (0, ux.jsx)(GO, {
          item: Kx,
          goldenNameKey: hx
        }),
        selected: Ox,
        className: fx()("GreenvilleFarmCrate", {
          Golden: tx,
          Empty: 0 === cx
        }),
        onSelect: rx,
        children: [tx && (0, ux.jsx)(uO, {}), cx > 0 && (0, ux.jsxs)("span", {
          className: "GreenvilleBoardBadge GreenvilleFarmHeld",
          children: ["\xd7", cx]
        }), (0, ux.jsx)(EH, {
          amount: Jx,
          inTile: !0
        })]
      })
    }

    function RO(xx) {
      let {
        view: Hx,
        controller: Ox
      } = xx;
      const {
        t: rx
      } = (0, Yx.D)(), Kx = [...Hx.sellLines, ...Hx.goldenLines], hx = Kx.some((xx => XO(xx, !1) > 0)), cx = Kx.some((xx => XO(xx, !0) > 0));
      return (0, ux.jsxs)("div", {
        className: "GreenvilleFarmSign",
        children: [(0, ux.jsx)("h3", {
          className: "GreenvilleFarmSignBoard",
          children: rx("greenvilleGame:farmBoardPrices")
        }), (0, ux.jsxs)("div", {
          className: "GreenvilleFarmSignActions",
          children: [(0, ux.jsx)(cH.g, {
            disabled: !hx,
            onClick: Ox.sellSpare,
            children: rx("greenvilleGame:farmStallSellSurplus")
          }), (0, ux.jsx)(cH.M, {
            disabled: !cx,
            onClick: Ox.sellAll,
            children: rx("greenvilleGame:farmStallSellAll")
          })]
        })]
      })
    }

    function UO(xx) {
      let {
        line: Hx,
        controller: Ox
      } = xx;
      const {
        t: rx
      } = (0, Yx.D)(), [Kx, hx, cx, Jx, tx] = Hx, Sx = null !== hx, Dx = XO(Hx, !1);
      return (0, ux.jsxs)(AH, {
        icon: (0, ux.jsx)(dO, {
          item: Kx,
          golden: Sx
        }),
        name: (0, ux.jsx)(GO, {
          item: Kx,
          goldenNameKey: hx
        }),
        badges: Sx && (0, ux.jsx)("span", {
          className: "GreenvilleBoardBadge GreenvilleFarmGoldenBadge",
          children: rx("greenvilleGame:farmBoardGolden")
        }),
        children: [Sx && (0, ux.jsx)("p", {
          className: "GreenvilleBoardDescription",
          children: rx("greenvilleGame:farmBoardGoldenBlurb")
        }), (0, ux.jsxs)("dl", {
          className: "GreenvilleBoardFacts",
          children: [(0, ux.jsxs)("div", {
            children: [(0, ux.jsx)("dt", {
              children: rx("greenvilleGame:boardYouHave")
            }), (0, ux.jsx)("dd", {
              children: cx
            })]
          }), Jx > 0 && (0, ux.jsxs)("div", {
            children: [(0, ux.jsx)("dt", {
              children: rx("greenvilleGame:farmBoardKept")
            }), (0, ux.jsx)("dd", {
              children: Jx
            })]
          }), (0, ux.jsxs)("div", {
            children: [(0, ux.jsx)("dt", {
              children: rx("greenvilleGame:farmBoardSpare")
            }), (0, ux.jsx)("dd", {
              children: Dx
            })]
          }), (0, ux.jsxs)("div", {
            children: [(0, ux.jsx)("dt", {
              children: rx("greenvilleGame:farmBoardPriceEach")
            }), (0, ux.jsx)("dd", {
              children: (0, ux.jsx)(EH, {
                amount: tx
              })
            })]
          })]
        }), (0, ux.jsxs)("div", {
          className: "GreenvilleBoardActions",
          children: [Dx > 0 && (0, ux.jsx)(cH.l, {
            onClick: () => {
              Ox.sell(Kx, Sx)
            },
            children: rx("greenvilleGame:farmBoardSell", {
              count: Dx
            })
          }), 0 === cx && (0, ux.jsx)("span", {
            className: "GreenvilleBoardHint",
            children: rx("greenvilleGame:farmStallNothing")
          }), cx > 0 && 0 === Dx && (0, ux.jsx)("span", {
            className: "GreenvilleBoardHint",
            children: rx("greenvilleGame:farmBoardAllKept")
          })]
        })]
      })
    }

    function qO(xx) {
      let {
        view: Hx,
        produce: Ox,
        controller: rx
      } = xx;
      const {
        t: Kx
      } = (0, Yx.D)(), hx = xx => {
        const [Hx, Kx] = xx;
        return (0, ux.jsx)(EO, {
          line: xx,
          selected: IO(xx, Ox),
          onSelect: () => {
            rx.selectProduce({
              item: Hx,
              golden: null !== Kx
            })
          }
        }, `${Hx}|${null!==Kx}`)
      };
      return (0, ux.jsxs)(ux.Fragment, {
        children: [(0, ux.jsxs)(jH, {
          children: [(0, ux.jsx)(RO, {
            view: Hx,
            controller: rx
          }), Hx.goldenLines.length > 0 && (0, ux.jsxs)(ux.Fragment, {
            children: [(0, ux.jsx)("h4", {
              className: "GreenvilleFarmSection Golden",
              children: Kx("greenvilleGame:farmBoardGoldenCrops")
            }), Hx.goldenLines.map(hx), (0, ux.jsx)("hr", {
              className: "GreenvilleFarmSection"
            })]
          }), Hx.sellLines.map(hx)]
        }), (0, ux.jsx)(UO, {
          line: jO(Hx, Ox),
          controller: rx
        })]
      })
    }

    function LO(xx) {
      let {
        controller: Hx
      } = xx;
      const Ox = (0, zx.i)(PO, Hx.getView()),
        {
          t: rx
        } = (0, Yx.D)(),
        Kx = function(xx) {
          const {
            t: Hx
          } = (0, Yx.D)();
          return "delivered" === xx.kind ? Hx("greenvilleGame:tillieDelivered", {
            order: Hx(xx.nameKey),
            gold: xx.gold
          }) : "sold" === xx.kind ? Hx("greenvilleGame:tillieSold", {
            count: xx.count,
            gold: xx.gold
          }) : Hx("greenvilleGame:tillieGreet")
        }(Ox.line),
        hx = Ox.selectedProduce;
      if (null === hx) return null;
      const cx = function(xx) {
        return xx.orders.filter((xx => xx.St && xx.ready)).length
      }(Ox);
      return (0, ux.jsxs)(XH, {
        open: Ox.open,
        onDismiss: Hx.dismiss,
        title: rx("greenvilleGame:farmBoardTitle"),
        className: "GreenvilleFarmBoard",
        headerExtra: (0, ux.jsx)(UH, {
          children: (0, ux.jsx)("span", {
            className: "GreenvilleBoardLevel",
            children: rx("greenvilleGame:farmBoardLevel", {
              level: Ox.level
            })
          })
        }),
        tabs: (0, ux.jsx)(IH, {
          tabs: [{
            id: "orders",
            label: rx("greenvilleGame:farmBoardOrdersTab"),
            badge: cx > 0 && (0, ux.jsx)("span", {
              className: "GreenvilleBoardBadge GreenvilleFarmReadyBadge",
              children: rx("greenvilleGame:farmBoardReadyCount", {
                count: cx
              })
            })
          }, {
            id: "stall",
            label: rx("greenvilleGame:farmBoardStallTab")
          }],
          selected: Ox.tab,
          onSelect: Hx.selectTab
        }),
        status: {
          speaker: rx("greenvilleGame:farmTillieName"),
          line: Kx
        },
        children: ["orders" === Ox.tab && (0, ux.jsx)(pO, {
          view: Ox,
          controller: Hx
        }), "stall" === Ox.tab && (0, ux.jsx)(qO, {
          view: Ox,
          produce: hx,
          controller: Hx
        })]
      })
    }
    var VO = Ox(40827);

    function wO(xx) {
      let {
        controller: Hx
      } = xx;
      (0, zx.i)(zO, null);
      const {
        t: Ox
      } = (0, Yx.D)(), rx = Hx.getTracker();
      return null === rx ? null : (0, ux.jsxs)("div", {
        className: "GreenvilleTrackerCard",
        children: [(0, ux.jsx)("strong", {
          className: "GreenvilleTrackerTitle",
          children: Ox(rx.nameKey)
        }), (0, ux.jsx)("ul", {
          className: "GreenvilleTrackerRows",
          children: rx.needs.map((xx => {
            let [Hx, rx, Kx, hx] = xx;
            return (0, ux.jsxs)("li", {
              className: fx()("GreenvilleTrackerRow", {
                Done: hx >= Kx,
                Golden: null !== rx
              }),
              children: [(0, ux.jsx)("span", {
                className: "GreenvilleTrackerIcon",
                "aria-hidden": "true",
                children: (0, ux.jsx)(Px.b, {
                  itemName: Hx,
                  amount: 0
                })
              }), (0, ux.jsx)("span", {
                className: "GreenvilleTrackerLabel",
                children: null === rx ? (0, VO.e)(Ox, Hx) : Ox(rx)
              }), (0, ux.jsxs)("span", {
                className: "GreenvilleTrackerValue",
                children: [Math.min(hx, Kx), "/", Kx]
              })]
            }, `${Hx}|${rx}`)
          }))
        }), rx.ready && (0, ux.jsx)("div", {
          className: "GreenvilleTrackerReady",
          role: "status",
          children: Ox("greenvilleGame:farmOrderReady")
        })]
      })
    }
    const BO = "greenvillePlaceView",
      ZO = "greenvilleMoodView";
    class gO {
      constructor(xx, Hx) {
        this.publishPlace = xx, this.publishMood = Hx, this.place = null, this.mood = null
      }
      getPlace() {
        return this.place
      }
      getMood() {
        return this.mood
      }
      ko(xx) {
        const Hx = performance.now();
        switch (xx[0]) {
          case "hudMood": {
            const [, Ox, rx, Kx, hx, cx, Jx] = xx;
            return this.mood = {
              energy: Ox,
              earningsPercent: rx,
              breakEvenEnergy: Kx,
              restedEndsAt: hx > 0 ? Hx + hx : 0,
              adBoosted: cx,
              luckPercent: Jx
            }, void this.publishMood(this.mood)
          }
          case "hudTown": {
            const [Hx, Ox, rx] = xx;
            this.place = {
              kind: Hx,
              place: Ox,
              levels: rx
            };
            break
          }
          case "hudJob": {
            const [Hx, Ox, rx, Kx, hx, cx, Jx, tx, Sx] = xx;
            this.place = {
              kind: Hx,
              place: Ox,
              job: rx,
              level: Kx,
              expInto: hx,
              expNeeded: cx,
              status: null === Jx ? null : CO(Jx),
              next: null === tx ? null : {
                item: tx[0],
                nameKey: tx[1],
                level: tx[2]
              },
              stats: Sx.map((xx => {
                let [Hx, Ox, rx, Kx] = xx;
                return {
                  stat: Hx,
                  value: Ox,
                  max: rx,
                  boosted: Kx
                }
              }))
            };
            break
          }
          case "hudHome": {
            const [Ox, rx, Kx, hx, cx, Jx, tx, Sx, Dx] = xx;
            this.place = {
              kind: Ox,
              houseName: rx,
              ownerName: Kx,
              isOwner: hx,
              visitorsAllowed: cx,
              pvp: Jx,
              parkour: tx,
              runStartedAt: Sx < 0 ? null : this.getRunStart(Hx - Sx),
              bestTimes: Dx.map((xx => {
                let [Hx, Ox] = xx;
                return {
                  playerName: Hx,
                  seconds: Ox
                }
              }))
            };
            break
          }
          case "hudSpleef": {
            const [Hx, Ox, rx] = xx;
            this.place = {
              kind: Hx,
              eliminations: Ox,
              wins: rx
            };
            break
          }
        }
        this.publishPlace(this.place)
      }
      getRunStart(xx) {
        var Hx;
        const Ox = "hudHome" === (null === (Hx = this.place) || void 0 === Hx ? void 0 : Hx.kind) ? this.place.runStartedAt : null;
        return null !== Ox && Math.abs(Ox - xx) < 500 ? Ox : xx
      }
    }

    function CO(xx) {
      switch (xx[0]) {
        case "hudTier":
          return {
            kind: xx[0], tierKey: xx[1], locked: xx[2]
          };
        case "hudBay":
          return {
            kind: xx[0], materialKey: xx[1], objectKey: xx[2], percent: xx[3]
          };
        case "hudBayEmpty":
          return {
            kind: xx[0]
          };
        case "hudFarmTier":
          return {
            kind: xx[0], goldenPercent: xx[1]
          }
      }
    }
    var kO = Ox(4945),
      yO = Ox(1444),
      vO = Ox(212);
    const xr = JSON.parse('{"d":{"constructionSiteA":{"name":"Construction Site A"},"quarry":{"name":"The Quarry","skill":"Mining"},"industry":{"name":"Demolition Yard","skill":"Demolition"},"market":{"name":"Market Street","skill":"Market"},"lumberMill":{"name":"Lumber Mill","skill":"Woodcutting"},"farm":{"name":"Greenville Farm","skill":"Farming"},"constructionSiteB":{"name":"Construction Site B"},"dealership":{"name":"Wheeler\'s Wheels"},"postOffice":{"name":"Post Office & Diner"},"station":{"name":"The Station"},"docks":{"name":"The Docks"}},"f":[[{"kind":"residential","name":"Hillside"},{"kind":"district","district":"quarry"},{"kind":"district","district":"industry"},{"kind":"residential","name":"Ridgeview"}],[{"kind":"residential","name":"Willow Gardens"},{"kind":"district","district":"constructionSiteA"},{"kind":"district","district":"market"},{"kind":"residential","name":"Maple Row"}],[{"kind":"residential","name":"Birchwood"},{"kind":"district","district":"farm"},{"kind":"district","district":"lumberMill"},{"kind":"district","district":"dealership"}],[{"kind":"residential","name":"Seaview"},{"kind":"district","district":"constructionSiteB"},{"kind":"residential","name":"Harbour Terrace"},{"kind":"residential","name":"Lighthouse Point"}]]}'),
      Hr = vO.i.Ro,
      Or = 1e3 * Hr,
      rr = Hr,
      Kr = rr + 2 * Hr,
      hr = 4 * Kr + rr;

    function cr(xx, Hx, Ox) {
      return Hx >= xx.x0 && Hx <= xx.x1 && Ox >= xx.z0 && Ox <= xx.z1
    }
    const Jr = xr.f,
      tr = Object.fromEntries(Object.entries(xr.d).map((xx => {
        let [Hx, {
          name: Ox
        }] = xx;
        return [Hx, Ox]
      })));

    function Sr(xx, Hx) {
      return [Or + rr + xx * Kr, Or + rr + Hx * Kr]
    }

    function Dr() {
      const xx = [];
      Jr.forEach(((Hx, Ox) => {
        Hx.forEach(((Hx, rx) => {
          if ("residential" !== Hx.kind) return;
          const [Kx, hx] = Sr(rx, Ox);
          for (const [Ox, cx, Jx] of [
              [0, 0, "north"],
              [1, 0, "north"],
              [0, 1, "south"],
              [1, 1, "south"]
            ]) xx.push({
            chunk: [Kx / Hr + Ox, 0, hx / Hr + cx],
            facing: Jx,
            neighbourhood: Hx.name
          })
        }))
      }));
      const Hx = Or + hr / 2,
        Ox = xx => {
          let {
            chunk: Ox
          } = xx;
          return Math.hypot(Ox[0] * Hr + Hr / 2 - Hx, Ox[2] * Hr + Hr / 2 - Hx)
        };
      return xx.sort(((xx, Hx) => Ox(xx) - Ox(Hx)))
    }
    const or = {
        market: "Crate",
        demolition: "Moonstone Explosive",
        mining: "Iron Pickaxe",
        woodcutting: "Iron Axe",
        farming: "Wheat"
      },
      ir = {
        earningPower: "greenvilleGame:marketEarningPower",
        power: "greenvilleGame:demolitionPower",
        points: "greenvilleGame:demolitionPoints",
        depth: "greenvilleGame:miningDepth",
        value: "greenvilleGame:miningValue",
        backpack: "greenvilleGame:miningBackpack",
        luck: "greenvilleGame:luck"
      };

    function Xr(xx, Hx) {
      switch (Hx) {
        case "quarry":
          return tr.quarry;
        case "demolitionYard":
          return tr.industry;
        case "marketStreet":
          return tr.market;
        case "farm":
          return tr.farm;
        case "lumberMill":
          return tr.lumberMill;
        case "supermarket":
          return xx("greenvilleGame:market");
        case "demolition":
        case "mining":
        case "woodcutting":
        case "farming":
          return xx(`greenvilleGame:${Hx}`)
      }
    }

    function Ir(xx) {
      let {
        controller: Hx,
        children: Ox
      } = xx;
      (0, zx.i)(BO, null);
      const [rx, Kx] = (0, tx.useState)(null);
      (0, kO.h)(rx, ".RightElements");
      const hx = Hx.getPlace();
      return (0, ux.jsx)(ax.d, {
        placement: "topRight",
        children: (0, ux.jsx)("div", {
          className: "GreenvilleHudColumn",
          children: (0, ux.jsxs)("div", {
            ref: Kx,
            className: "GreenvilleHudColumnStack",
            children: [Ox, "hudTown" === (null === hx || void 0 === hx ? void 0 : hx.kind) && (0, ux.jsx)(Nr, {
              levels: hx.levels
            }), "hudJob" === (null === hx || void 0 === hx ? void 0 : hx.kind) && (0, ux.jsx)(Ar, {
              job: hx
            }), "hudHome" === (null === hx || void 0 === hx ? void 0 : hx.kind) && hx.bestTimes.length > 0 && (0, ux.jsx)(fr, {
              home: hx
            }), "hudSpleef" === (null === hx || void 0 === hx ? void 0 : hx.kind) && (0, ux.jsx)("div", {
              className: "GreenvilleTrackerCard",
              children: (0, ux.jsx)(jr, {
                rows: [
                  ["greenvilleGame:spleefEliminations", hx.eliminations],
                  ["greenvilleGame:spleefWins", hx.wins]
                ]
              })
            })]
          })
        })
      })
    }

    function jr(xx) {
      let {
        rows: Hx
      } = xx;
      const {
        t: Ox
      } = (0, Yx.D)();
      return (0, ux.jsx)("ul", {
        className: "GreenvilleTrackerRows",
        children: Hx.map((xx => {
          let [Hx, rx] = xx;
          return (0, ux.jsxs)("li", {
            className: "GreenvilleTrackerRow",
            children: [(0, ux.jsx)("span", {
              className: "GreenvilleTrackerLabel",
              children: Ox(Hx)
            }), (0, ux.jsx)("span", {
              className: "GreenvilleTrackerValue",
              children: (0, Ex.g)(rx)
            })]
          }, Hx)
        }))
      })
    }

    function Nr(xx) {
      let {
        levels: Hx
      } = xx;
      const {
        t: Ox
      } = (0, Yx.D)();
      return (0, ux.jsxs)("div", {
        className: "GreenvilleTrackerCard GreenvilleJobsStrip",
        children: [(0, ux.jsx)("strong", {
          className: "GreenvilleTrackerTitle",
          children: Ox("greenvilleGame:jobs")
        }), (0, ux.jsx)("ul", {
          className: "GreenvilleJobsStripJobs",
          children: cx.map(((xx, rx) => {
            const Kx = Hx[rx];
            return (0, ux.jsxs)("li", {
              className: fx()("GreenvilleJobsStripJob", {
                Max: Kx >= 50
              }),
              "aria-label": Ox("greenvilleGame:jobLevel", {
                job: Ox(`greenvilleGame:${xx}`),
                level: Kx
              }),
              children: [(0, ux.jsx)("span", {
                className: "GreenvilleJobsStripIcon",
                "aria-hidden": "true",
                children: (0, ux.jsx)(Px.b, {
                  itemName: or[xx],
                  amount: 0
                })
              }), (0, ux.jsx)("span", {
                className: "GreenvilleJobsStripLevel",
                "aria-hidden": "true",
                children: Ox("greenvilleGame:levelShort", {
                  level: Kx
                })
              })]
            }, xx)
          }))
        })]
      })
    }

    function Ar(xx) {
      let {
        job: {
          stats: Hx,
          next: Ox
        }
      } = xx;
      const {
        t: rx
      } = (0, Yx.D)();
      return (0, ux.jsxs)(ux.Fragment, {
        children: [Hx.length > 0 && (0, ux.jsx)("div", {
          className: "GreenvilleTrackerCard",
          children: (0, ux.jsx)("ul", {
            className: "GreenvilleTrackerRows",
            children: Hx.map((xx => {
              let {
                stat: Hx,
                value: Ox,
                max: Kx,
                boosted: hx
              } = xx;
              return (0, ux.jsxs)("li", {
                className: "GreenvilleTrackerRow",
                children: [(0, ux.jsx)("span", {
                  className: "GreenvilleTrackerLabel",
                  children: rx(ir[Hx])
                }), (0, ux.jsxs)("span", {
                  className: fx()("GreenvilleTrackerValue", {
                    Boosted: hx
                  }),
                  children: [(0, Ex.g)(Ox), null !== Kx && `/${(0,Ex.g)(Kx)}`]
                })]
              }, Hx)
            }))
          })
        }), null !== Ox && (0, ux.jsxs)("div", {
          className: "GreenvilleTrackerCard GreenvilleNextUnlock",
          children: [(0, ux.jsx)("span", {
            className: "GreenvilleNextUnlockEyebrow",
            children: rx("greenvilleGame:nextUnlock")
          }), (0, ux.jsxs)("div", {
            className: "GreenvilleNextUnlockBody",
            children: [(0, ux.jsx)("span", {
              className: "GreenvilleNextUnlockIcon",
              "aria-hidden": "true",
              children: (0, ux.jsx)(Px.b, {
                itemName: Ox.item,
                amount: 0
              })
            }), (0, ux.jsxs)("span", {
              className: "GreenvilleNextUnlockText",
              children: [(0, ux.jsx)("strong", {
                className: "GreenvilleNextUnlockName",
                children: rx(Ox.nameKey)
              }), (0, ux.jsx)("span", {
                className: "GreenvilleNextUnlockLevel",
                children: rx("greenvilleGame:unlockAtLevel", {
                  level: Ox.level
                })
              })]
            })]
          })]
        })]
      })
    }

    function fr(xx) {
      let {
        home: Hx
      } = xx;
      const {
        t: Ox,
        selectedLanguage: rx
      } = (0, Yx.D)(), Kx = (0, pH.i)("hiddenPlayerNames");
      return (0, ux.jsxs)("div", {
        className: "GreenvilleTrackerCard",
        children: [(0, ux.jsxs)("strong", {
          className: "GreenvilleTrackerTitle GreenvilleBestTimesTitle",
          children: [(0, ux.jsx)(hH.e, {
            name: "trophy"
          }), Ox("greenvilleGame:parkourBestTimes")]
        }), (0, ux.jsx)("ol", {
          className: "GreenvilleTrackerRows",
          children: Hx.bestTimes.slice(0, 3).map(((xx, Hx) => {
            let {
              playerName: hx,
              seconds: cx
            } = xx;
            return (0, ux.jsxs)("li", {
              className: fx()("GreenvilleTrackerRow GreenvilleBestTime", {
                First: 0 === Hx
              }),
              children: [(0, ux.jsx)("span", {
                className: "GreenvilleBestTimeRank",
                children: Hx + 1
              }), (0, ux.jsx)("span", {
                className: "GreenvilleTrackerLabel",
                children: (0, yO.f)(hx, Kx)
              }), (0, ux.jsx)("span", {
                className: "GreenvilleTrackerValue",
                children: Ox("greenvilleGame:parkourTime", {
                  seconds: cx.toLocaleString(rx.code, {
                    minimumFractionDigits: 1,
                    maximumFractionDigits: 1
                  })
                })
              })]
            }, `${Hx}|${hx}`)
          }))
        })]
      })
    }
    const Tr = "greenvilleLevelUpsView";
    class ar {
      constructor(xx) {
        this.publishReveals = xx, this.reveals = [], this.token = 0, this.celebrate = (xx, Hx) => {
          this.setReveals([...this.reveals, {
            kind: "celebration",
            celebration: xx,
            gold: Hx,
            token: ++this.token
          }])
        }, this.revealed = xx => {
          this.setReveals(this.reveals.filter((Hx => Hx.token !== xx)))
        }
      }
      getReveals() {
        return this.reveals
      }
      ko(xx) {
        const [Hx, Ox, rx] = xx;
        this.setReveals([...this.reveals, {
          kind: "levelUp",
          job: Hx,
          level: Ox,
          unlocks: rx.map((xx => {
            let [Hx, Ox, rx] = xx;
            return {
              item: Hx,
              nameKey: Ox,
              level: rx
            }
          })),
          token: ++this.token
        }])
      }
      setReveals(xx) {
        this.reveals = xx, this.publishReveals(xx)
      }
    }
    const Pr = [{
        opacity: 0
      }, {
        opacity: 1,
        offset: .04
      }, {
        opacity: 1,
        offset: .9
      }, {
        opacity: 0
      }],
      zr = {
        movedIn: "greenvilleGame:tutCelebrateMovedIn",
        firstGold: "greenvilleGame:tutCelebrateFirstGold",
        firstCar: "greenvilleGame:tutCelebrateFirstCar",
        lessonDone: "greenvilleGame:tutCelebrateLessonDone"
      },
      Wr = Array.from({
        length: 16
      }, ((xx, Hx) => ({
        "--angle": 360 * Hx / 16 + Hx % 3 * 7 + "deg",
        "--distance": 5 + Hx % 4 * 1.2 + "rem",
        "--delay": Hx % 5 * 30 + "ms"
      })));

    function Yr(xx) {
      let {
        controller: Hx
      } = xx;
      (0, zx.i)(Tr, null);
      const Ox = Hx.getReveals();
      return 0 === Ox.length ? null : (0, px.createPortal)((0, ux.jsx)(Fr, {
        reveal: Ox[0],
        onDone: Hx.revealed
      }, Ox[0].token), document.body)
    }

    function Fr(xx) {
      let {
        reveal: Hx,
        onDone: Ox
      } = xx;
      const {
        t: rx
      } = (0, Yx.D)(), Kx = (0, tx.useRef)(null), hx = "levelUp" === Hx.kind ? Hx.unlocks : [], cx = 0 === hx.length ? 2600 : 4200;
      return (0, tx.useLayoutEffect)((() => {
        const xx = document.querySelector(".GreenvilleTopBar");
        xx && Kx.current.style.setProperty("--top-bar-bottom", `${xx.getBoundingClientRect().bottom}px`)
      }), []), (0, tx.useEffect)((() => {
        const xx = Kx.current.animate(Pr, {
          duration: cx,
          fill: "both"
        });
        return xx.onfinish = () => {
          Ox(Hx.token)
        }, () => {
          xx.onfinish = null, xx.cancel()
        }
      }), [Hx, cx, Ox]), (0, ux.jsxs)("div", {
        ref: Kx,
        className: fx()("GreenvilleLevelUpReveal", {
          Plain: 0 === hx.length
        }),
        style: {
          "--reveal-ms": `${cx}ms`,
          "--unlock-count": hx.length
        },
        role: "status",
        children: [hx.length > 0 && (0, ux.jsx)("div", {
          className: "GreenvilleLevelUpRevealStage",
          "aria-hidden": "true",
          children: (0, ux.jsxs)("div", {
            className: "GreenvilleLevelUpRevealMover",
            children: [(0, ux.jsx)("div", {
              className: "GreenvilleLevelUpRevealRays"
            }), (0, ux.jsx)("div", {
              className: "GreenvilleLevelUpRevealGlow"
            }), (0, ux.jsx)("div", {
              className: "GreenvilleLevelUpRevealSparks",
              children: Wr.map(((xx, Hx) => (0, ux.jsx)("span", {
                style: xx
              }, Hx)))
            }), (0, ux.jsx)("div", {
              className: "GreenvilleLevelUpRevealIcon",
              children: hx.map((xx => (0, ux.jsx)("div", {
                className: "GreenvilleLevelUpRevealItem",
                children: (0, ux.jsx)(Px.b, {
                  itemName: xx.item,
                  amount: 0
                })
              }, `${xx.level}|${xx.nameKey}`)))
            })]
          })
        }), (0, ux.jsxs)("div", {
          className: "GreenvilleLevelUpRevealText",
          children: ["levelUp" === Hx.kind && (0, ux.jsx)(ur, {
            levelUp: Hx
          }), "celebration" === Hx.kind && (0, ux.jsx)("span", {
            className: "GreenvilleLevelUpRevealName FullyFancyText",
            children: rx(zr[Hx.celebration], {
              gold: (0, Ex.g)(Hx.gold)
            })
          })]
        })]
      })
    }

    function ur(xx) {
      let {
        levelUp: {
          job: Hx,
          level: Ox,
          unlocks: rx
        }
      } = xx;
      const {
        t: Kx
      } = (0, Yx.D)(), hx = Kx(`greenvilleGame:${Hx}`);
      return (0, ux.jsxs)(ux.Fragment, {
        children: [rx.length > 0 && (0, ux.jsxs)(ux.Fragment, {
          children: [(0, ux.jsx)("span", {
            className: "GreenvilleLevelUpRevealHeading SmallTextBold",
            children: Kx("greenvilleGame:levelUpUnlockHeading", {
              job: hx,
              level: 1 === rx.length ? rx[0].level : Ox
            })
          }), (0, ux.jsx)("span", {
            className: "GreenvilleLevelUpRevealNames",
            children: rx.map((xx => (0, ux.jsx)("span", {
              className: "GreenvilleLevelUpRevealName FullyFancyText",
              children: Kx(xx.nameKey)
            }, `${xx.level}|${xx.nameKey}`)))
          })]
        }), 0 === rx.length && (0, ux.jsxs)(ux.Fragment, {
          children: [(0, ux.jsx)("span", {
            className: "GreenvilleLevelUpRevealHeading SmallTextBold",
            children: Kx("greenvilleGame:levelUpHeading")
          }), (0, ux.jsx)("span", {
            className: "GreenvilleLevelUpRevealName FullyFancyText",
            children: Kx("greenvilleGame:jobLevel", {
              job: hx,
              level: Ox
            })
          })]
        })]
      })
    }
    const dr = "greenvilleMarketView";

    function Gr(xx) {
      return xx.map((xx => {
        let [Hx, Ox, rx, Kx, hx, cx] = xx;
        return {
          key: `${Hx}|${Ox}|${rx}|${Kx}|${hx}`,
          icon: Hx,
          target: [Ox, rx, Kx],
          item: hx,
          label: cx
        }
      }))
    }
    class br {
      constructor(xx) {
        this.ao = xx, this.view = null
      }
      getView() {
        return this.view
      }
      ko(xx) {
        const Hx = performance.now();
        switch (xx[0]) {
          case "hide":
            this.view = null;
            break;
          case "marketIdle":
            this.view = {
              job: null,
              waypoints: Gr(xx[1])
            };
            break;
          case "marketPick":
          case "marketStock": {
            const [Ox, rx, Kx, hx] = xx;
            this.view = {
              job: {
                kind: Ox,
                goods: rx,
                tipEndsAt: hx > 0 ? Hx + hx : 0
              },
              waypoints: Gr(Kx)
            };
            break
          }
          case "marketDeliver": {
            const [Ox, rx, Kx, hx, cx, Jx] = xx;
            this.view = {
              job: {
                kind: Ox,
                parcelsLeft: rx,
                delivered: Kx,
                gold: hx,
                endsAt: Hx + Jx
              },
              waypoints: Gr(cx)
            };
            break
          }
        }
        this.ao(this.view)
      }
    }
    var Mr = Ox(39061);
    const Qr = [{
      transform: "scale(1)",
      filter: "brightness(1)"
    }, {
      transform: "scale(1.35)",
      filter: "brightness(1.4)",
      offset: .3
    }, {
      transform: "scale(1)",
      filter: "brightness(1)"
    }];

    function mr(xx) {
      var Hx;
      let {
        controller: Ox
      } = xx;
      (0, zx.i)(dr, null);
      const rx = null === (Hx = Ox.getView()) || void 0 === Hx ? void 0 : Hx.job;
      return "marketDeliver" !== (null === rx || void 0 === rx ? void 0 : rx.kind) ? null : (0, ux.jsx)(sr, {
        endsAt: rx.endsAt,
        delivered: rx.delivered
      })
    }

    function sr(xx) {
      let {
        endsAt: Hx,
        delivered: Ox
      } = xx;
      const {
        t: rx
      } = (0, Yx.D)(), Kx = Math.max(0, Math.ceil((0, Mr.g)(Hx))), hx = (0, tx.useRef)(null), cx = (0, tx.useRef)(null), Jx = (0, tx.useRef)({
        endsAt: Hx,
        delivered: Ox
      }), [Sx, Dx] = (0, tx.useState)(null);
      (0, tx.useLayoutEffect)((() => {
        const xx = Ox > Jx.current.delivered ? Math.round((Hx - Jx.current.endsAt) / 1e3) : 0;
        var rx;
        (Jx.current = {
          endsAt: Hx,
          delivered: Ox
        }, xx <= 0) || (Dx((Hx => {
          var Ox;
          return {
            seconds: xx,
            token: (null !== (Ox = null === Hx || void 0 === Hx ? void 0 : Hx.token) && void 0 !== Ox ? Ox : 0) + 1
          }
        })), window.matchMedia("(prefers-reduced-motion: reduce)").matches || (null === (rx = cx.current) || void 0 === rx || rx.cancel(), cx.current = hx.current.animate(Qr, {
          duration: 420,
          easing: "ease-out"
        })))
      }), [Hx, Ox]), (0, tx.useEffect)((() => () => {
        var xx;
        null === (xx = cx.current) || void 0 === xx || xx.cancel()
      }), []);
      const ox = Math.floor(Kx / 60);
      return (0, ux.jsxs)("div", {
        className: fx()("GreenvilleMarketCountdown", {
          Urgent: Kx < 10
        }),
        role: "timer",
        children: [(0, ux.jsxs)("div", {
          ref: hx,
          className: "GreenvilleMarketCountdownTime FullyFancyText",
          children: [ox, ":", String(Kx % 60).padStart(2, "0")]
        }), null !== Sx && (0, ux.jsx)("div", {
          className: "GreenvilleMarketCountdownAdded FullyFancyText",
          onAnimationEnd: () => {
            Dx(null)
          },
          children: rx("greenvilleGame:marketCountdownAdded", {
            seconds: Sx.seconds
          })
        }, Sx.token)]
      })
    }

    function nr(xx) {
      var Hx;
      let {
        controller: Ox
      } = xx;
      (0, zx.i)(dr, null);
      const rx = null === (Hx = Ox.getView()) || void 0 === Hx ? void 0 : Hx.job;
      return rx ? (0, ux.jsxs)("div", {
        className: "GreenvilleTrackerCard",
        children: ["marketDeliver" === rx.kind && (0, ux.jsx)(pr, {
          shift: rx
        }), "marketDeliver" !== rx.kind && (0, ux.jsx)(lr, {
          task: rx
        })]
      }) : null
    }

    function lr(xx) {
      let {
        task: Hx
      } = xx;
      const {
        t: Ox
      } = (0, Yx.D)(), rx = "marketPick" === Hx.kind && Hx.goods.every((xx => {
        let [, Hx] = xx;
        return 0 === Hx
      }));
      return (0, ux.jsxs)(ux.Fragment, {
        children: [(0, ux.jsx)("strong", {
          className: "GreenvilleTrackerTitle",
          children: Ox("marketPick" === Hx.kind ? "greenvilleGame:marketPanelOrder" : "greenvilleGame:marketPanelCrate")
        }), (0, ux.jsx)("ul", {
          className: "GreenvilleTrackerRows",
          children: Hx.goods.map((xx => {
            let [Hx, rx, Kx] = xx;
            return (0, ux.jsxs)("li", {
              className: fx()("GreenvilleTrackerRow", {
                Done: 0 === rx
              }),
              children: [(0, ux.jsx)("span", {
                className: "GreenvilleTrackerIcon",
                "aria-hidden": "true",
                children: (0, ux.jsx)(Px.b, {
                  itemName: Hx,
                  amount: 0
                })
              }), (0, ux.jsx)("span", {
                className: "GreenvilleTrackerLabel",
                children: (0, VO.e)(Ox, Hx)
              }), (0, ux.jsxs)("span", {
                className: "GreenvilleTrackerValue",
                children: [Kx - rx, "/", Kx]
              })]
            }, Hx)
          }))
        }), rx && (0, ux.jsx)("div", {
          className: "GreenvilleTrackerReady",
          role: "status",
          children: Ox("greenvilleGame:marketPanelReturn")
        }), !rx && 0 !== Hx.tipEndsAt && (0, ux.jsx)(er, {
          endsAt: Hx.tipEndsAt
        })]
      })
    }

    function er(xx) {
      let {
        endsAt: Hx
      } = xx;
      const {
        t: Ox
      } = (0, Yx.D)(), rx = Math.ceil((0, Mr.g)(Hx));
      return rx <= 0 ? null : (0, ux.jsx)("div", {
        className: "GreenvilleTrackerTip",
        children: Ox("greenvilleGame:marketPanelTip", {
          seconds: rx
        })
      })
    }

    function pr(xx) {
      let {
        shift: Hx
      } = xx;
      const {
        t: Ox
      } = (0, Yx.D)();
      return (0, ux.jsxs)(ux.Fragment, {
        children: [(0, ux.jsx)("strong", {
          className: "GreenvilleTrackerTitle",
          children: Ox("greenvilleGame:marketPanelDeliveries")
        }), (0, ux.jsxs)("ul", {
          className: "GreenvilleTrackerRows",
          children: [(0, ux.jsxs)("li", {
            className: "GreenvilleTrackerRow",
            children: [(0, ux.jsx)("span", {
              className: "GreenvilleTrackerLabel",
              children: Ox("greenvilleGame:marketPanelParcels")
            }), (0, ux.jsx)("span", {
              className: "GreenvilleTrackerValue",
              children: Hx.parcelsLeft
            })]
          }), (0, ux.jsxs)("li", {
            className: "GreenvilleTrackerRow",
            children: [(0, ux.jsx)("span", {
              className: "GreenvilleTrackerLabel",
              children: Ox("greenvilleGame:marketPanelDelivered")
            }), (0, ux.jsx)("span", {
              className: "GreenvilleTrackerValue",
              children: Hx.delivered
            })]
          }), (0, ux.jsxs)("li", {
            className: "GreenvilleTrackerRow",
            children: [(0, ux.jsx)("span", {
              className: "GreenvilleTrackerLabel",
              children: Ox("greenvilleGame:marketPanelEarned")
            }), (0, ux.jsx)("span", {
              className: "GreenvilleTrackerIcon",
              "aria-hidden": "true",
              children: (0, ux.jsx)(Px.b, {
                itemName: "Gold Coin",
                amount: 0
              })
            }), (0, ux.jsx)("span", {
              className: "GreenvilleTrackerValue Gold",
              children: (0, Ex.g)(Hx.gold)
            })]
          })]
        }), 0 === Hx.parcelsLeft && (0, ux.jsx)("div", {
          className: "GreenvilleTrackerReady",
          role: "status",
          children: Ox("greenvilleGame:marketPanelBackToBay")
        })]
      })
    }
    const Er = {
      marketNpc: "comment-dots",
      marketShelf: "cart-shopping",
      marketHouse: "house",
      marketDepot: "truck"
    };

    function Rr(xx) {
      var Hx;
      let {
        market: Ox,
        markers: rx
      } = xx;
      (0, zx.i)(dr, null);
      const Kx = null === (Hx = Ox.getView()) || void 0 === Hx ? void 0 : Hx.waypoints;
      return null !== Kx && void 0 !== Kx && Kx.length ? (0, ux.jsx)("div", {
        className: "GreenvilleMarketWaypoints",
        children: Kx.map((xx => (0, ux.jsx)(Ur, {
          waypoint: xx,
          bind: rx.waypoints.bindMarker(xx.key)
        }, xx.key)))
      }) : null
    }

    function Ur(xx) {
      let {
        waypoint: {
          icon: Hx,
          item: Ox,
          label: rx
        },
        bind: Kx
      } = xx;
      return (0, ux.jsxs)(qr, {
        bind: Kx,
        house: "marketHouse" === Hx,
        label: rx,
        children: [null !== Ox && (0, ux.jsx)("span", {
          className: "GreenvilleMarketWaypointItem",
          children: (0, ux.jsx)(Px.b, {
            itemName: Ox,
            amount: 0
          })
        }), null === Ox && (0, ux.jsx)(hH.e, {
          name: Er[Hx]
        })]
      })
    }

    function qr(xx) {
      let {
        bind: Hx,
        house: Ox,
        label: rx,
        extra: Kx,
        children: hx
      } = xx;
      return (0, ux.jsxs)("div", {
        ref: Hx,
        className: fx()("GreenvilleMarketWaypoint", {
          House: Ox
        }),
        children: [Ox && (0, ux.jsx)(Lr, {}), (0, ux.jsx)("div", {
          className: "GreenvilleMarketWaypointBadge",
          children: hx
        }), Kx, (0, ux.jsxs)("div", {
          className: "GreenvilleMarketWaypointLabels",
          children: [null !== rx && (0, ux.jsx)("span", {
            className: "GreenvilleMarketWaypointLabel SmallTextBold",
            children: rx
          }), (0, ux.jsx)("span", {
            className: "GreenvilleMarketWaypointDistance SmallTextBold"
          })]
        })]
      })
    }

    function Lr() {
      const xx = (0, tx.useRef)(null);
      return (0, FO.e)(xx), (0, ux.jsx)("span", {
        ref: xx,
        className: "GreenvilleMarketWaypointPulse"
      })
    }
    const Vr = {
      labels: "GreenvilleMarketWaypointLabels",
      distance: "GreenvilleMarketWaypointDistance"
    };
    class wr {
      constructor(xx) {
        this.market = xx, this.waypoints = new Ix.c(Vr, "greenvilleGame:marketDistance")
      }
      frame(xx, Hx) {
        this.waypoints.setRender(xx);
        const Ox = this.market.getView();
        if (Ox && this.waypoints.hasMarkers())
          for (const {
              key: rx,
              target: Kx
            }
            of Ox.waypoints) this.waypoints.update(rx, Kx[0], Kx[1] + 1, Kx[2], Hx)
      }
    }
    const Br = "greenvilleMapView",
      Zr = {
        open: !1
      };
    class gr extends HH {
      constructor(xx, Hx, Ox) {
        super(Zr, xx, Hx), this.nav = Ox, this.open = () => {
          this.show({
            open: !0
          })
        }
      }
      dropPresses() {}
      set(xx) {
        super.set(xx), this.nav.setFullMapOpen(xx.open)
      }
    }
    var Cr = Ox(41019),
      kr = Ox(41005);
    const yr = {
      Street: "St",
      Avenue: "Ave",
      Road: "Rd",
      Lane: "Ln"
    };

    function vr(xx, Hx) {
      return Hx.map(((Hx, Ox) => {
        const rx = Hx.lastIndexOf(" "),
          Kx = Hx.slice(rx + 1);
        let hx = yr[Kx];
        return void 0 === hx && (console.warn(`Greenville street "${Hx}" has no suffix abbreviation`), hx = Kx), {
          axis: xx,
          line: Ox,
          name: Hx,
          shortName: Hx.slice(0, rx),
          suffix: hx
        }
      }))
    }
    const xK = {
        eastWest: vr("eastWest", ["Hillcrest Road", "Oak Street", "Main Street", "Elm Street", "Harbour Road"]),
        northSouth: vr("northSouth", ["Willow Lane", "Birch Avenue", "Market Street", "Maple Avenue", "Station Road"])
      },
      HK = {
        kind: "outside"
      };

    function OK(xx, Hx, Ox) {
      return 100 * (xx + 1) + Hx + (Ox ? 1 : 0)
    }

    function rK(xx, Hx, Ox, rx) {
      return {
        x0: Or + xx,
        z0: Or + Hx,
        x1: Or + xx + Ox - 1,
        z1: Or + Hx + rx - 1
      }
    }
    let KK = null;

    function hK(xx, Hx, Ox, rx) {
      if (rx && "outside" !== rx.kind) {
        const {
          box: Ox
        } = rx;
        if (!cr(Ox, xx, Hx) && cr({
            x0: Ox.x0 - 2,
            z0: Ox.z0 - 2,
            x1: Ox.x1 + 2,
            z1: Ox.z1 + 2
          }, xx, Hx)) return rx
      }
      return function(xx, Hx, Ox) {
        const {
          eastWest: rx,
          northSouth: Kx
        } = xK;
        switch (xx.kind) {
          case "outside":
            return HK;
          case "street": {
            const Hx = xx.segment * Kr + rr,
              Ox = xx.line * Kr;
            return {
              kind: "street",
              box: "eastWest" === xx.axis ? rK(Hx, Ox, Kr - rr, rr) : rK(Ox, Hx, rr, Kr - rr),
              street: xK[xx.axis][xx.line],
              block: 100 * (xx.segment + 1)
            }
          }
          case "junction": {
            const hx = rK(xx.column * Kr, xx.row * Kr, rr, rr),
              cx = [rx[xx.row], Kx[xx.column]],
              Jx = "street" === (null === Ox || void 0 === Ox ? void 0 : Ox.kind) ? Ox.street : "junction" === (null === Ox || void 0 === Ox ? void 0 : Ox.kind) ? Ox.along : null,
              tx = Jx && cx.includes(Jx) ? Jx : Math.abs(Math.sin(Hx)) > Math.abs(Math.cos(Hx)) ? cx[0] : cx[1];
            return {
              kind: "junction",
              box: hx,
              along: tx,
              cross: tx === cx[0] ? cx[1] : cx[0]
            }
          }
          case "plot": {
            const Hx = xx.column * Kr + rr + xx.dx * rr,
              Ox = xx.row * Kr + rr + xx.dz * rr,
              Kx = 0 === xx.dz;
            return {
              kind: "plot",
              box: rK(Hx, Ox, rr, rr),
              plotId: (hx = (Or + Hx) / rr, cx = (Or + Ox) / rr, KK || (KK = new Map(Dr().map(((xx, Hx) => {
                let {
                  chunk: Ox
                } = xx;
                return [`${Ox[0]},${Ox[2]}`, Hx + 1]
              })))), KK.get(`${hx},${cx}`)),
              number: OK(xx.column, 0 === xx.dx ? 30 : 70, Kx),
              street: rx[Kx ? xx.row : xx.row + 1],
              neighbourhood: xx.neighbourhood
            }
          }
          case "tile": {
            const {
              column: Hx,
              row: Ox,
              district: Kx
            } = xx;
            return {
              kind: "tile",
              box: rK(Hx * Kr + rr, Ox * Kr + rr, Kr - rr, Kr - rr),
              district: Kx,
              number: OK(Hx, 50, !0),
              street: rx[Ox]
            }
          }
        }
        var hx, cx
      }(function(xx, Hx) {
        const Ox = xx - Or,
          rx = Hx - Or;
        if (Ox < 0 || rx < 0 || Ox >= hr || rx >= hr) return {
          kind: "outside"
        };
        const Kx = Math.floor(Ox / Kr),
          hx = Math.floor(rx / Kr),
          cx = Ox - Kx * Kr - rr,
          Jx = rx - hx * Kr - rr;
        if (cx < 0 && Jx < 0) return {
          kind: "junction",
          column: Kx,
          row: hx
        };
        if (Jx < 0) return {
          kind: "street",
          axis: "eastWest",
          line: hx,
          segment: Kx
        };
        if (cx < 0) return {
          kind: "street",
          axis: "northSouth",
          line: Kx,
          segment: hx
        };
        const tx = Jr[hx][Kx];
        return "residential" === tx.kind ? {
          kind: "plot",
          column: Kx,
          row: hx,
          dx: Math.floor(cx / rr),
          dz: Math.floor(Jx / rr),
          neighbourhood: tx.name
        } : {
          kind: "tile",
          column: Kx,
          row: hx,
          district: tx.district
        }
      }(xx, Hx), Ox, rx)
    }

    function cK(xx) {
      switch (xx.kind) {
        case "outside":
          return "outside";
        case "junction":
          return `junction|${xx.along.name}|${xx.cross.name}`;
        case "plot":
        case "tile":
          return `${xx.kind}|${xx.number}|${xx.street.name}`;
        case "street":
          return `street|${xx.block}|${xx.street.name}`
      }
    }
    const JK = vO.i.Ro,
      tK = {
        origin: Or,
        size: hr,
        HO: -2 * JK,
        OO: 4 * JK
      },
      SK = new Set(["quarry", "industry"]);
    const DK = {
        origin: 1562 * JK,
        size: 13 * JK,
        HO: 0,
        OO: 5 * JK
      },
      oK = Ox.p + "static/media/greenvilleSewers.9ca15fd9e781052910dd.png";
    var iK = Ox(40928),
      XK = Ox(41012),
      IK = Ox(41874),
      jK = Ox(41868),
      NK = Ox(279);
    const AK = vO.i.Ro;
    class fK {
      constructor(xx, Hx, Ox) {
        this.api = xx, this.map = Hx, this.canvas = document.createElement("canvas"), this.context = this.canvas.getContext("2d"), this.image = this.context.createImageData(AK, AK), this.columns = void 0, this.lowestLayer = void 0, this.layers = void 0, this.plots = void 0, this.baked = null, this.wI = !1, this.ids = new Uint16Array(AK * AK), this.tops = new Int32Array(AK * AK), this.edgeIds = new Uint16Array(AK), this.edgeTops = new Int32Array(AK), this.heights = void 0, this.versions = void 0, this.current = void 0, this.stale = void 0, this.painted = void 0, this.order = [], this.focus = {
          column: -1,
          row: -1
        }, this.colours = null, this.host = null, this.timer = null, this.cancelIdle = null, this.pass = xx => {
          this.cancelIdle = null;
          let Hx = !1;
          const Ox = performance.now();
          let rx = !0;
          if (this.colours && this.host && this.host.clientWidth > 0)
            for (const Kx of this.order) {
              if (!this.readVersions(Kx)) continue;
              const hx = !xx.didTimeout && xx.timeRemaining() < 2;
              if (!rx && (hx || performance.now() - Ox > 6)) {
                Hx = !0;
                break
              }
              rx = !1, this.versions.set(this.current, Kx * this.layers), this.paint(Kx % this.columns, Math.floor(Kx / this.columns), this.colours.lookup, this.colours.drawn)
            }
          this.schedule(Hx ? 0 : 500)
        };
        const {
          origin: rx,
          size: Kx,
          HO: hx,
          OO: cx
        } = Hx.area;
        this.columns = Kx / AK, this.lowestLayer = hx / AK, this.layers = (cx - hx) / AK, this.plots = new Set(Ox.map((xx => {
          let {
            chunkX: Hx,
            chunkZ: Ox
          } = xx;
          return Ox * this.columns + Hx
        }))), this.heights = new Int32Array(Kx * Kx).fill(IK.h), this.versions = new Float64Array(this.columns * this.columns * this.layers).fill(NaN), this.current = new Float64Array(this.layers), this.stale = new Uint8Array(this.columns * this.columns), this.painted = new Uint8Array(this.columns * this.columns), this.canvas.width = Kx, this.canvas.height = Kx, this.canvas.className = "GreenvilleNavMapTerrain", 0 !== Ox.length ? (this.focusOn(rx + Kx / 2, rx + Kx / 2), Promise.all([(0, jK.e)(), this.drawBakedMap()]).then((xx => {
          let [Hx] = xx;
          this.colours = {
            lookup: Hx,
            drawn: Hx.getDrawnIds()
          }
        }), (xx => {
          console.error("Greenville map: block colours failed to load", xx)
        })), this.schedule(0)) : this.drawBakedMap()
      }
      mount(xx) {
        this.host = xx, null === xx || void 0 === xx || xx.replaceChildren(this.canvas)
      }
      focusOn(xx, Hx) {
        const {
          columns: Ox
        } = this, {
          origin: rx
        } = this.map.area, Kx = Math.min(Ox - 1, Math.max(0, Math.floor((xx - rx) / AK))), hx = Math.min(Ox - 1, Math.max(0, Math.floor((Hx - rx) / AK)));
        Kx === this.focus.column && hx === this.focus.row || (this.focus = {
          column: Kx,
          row: hx
        }, this.order = [...this.plots].sort(((xx, Hx) => Math.hypot(xx % Ox - Kx, Math.floor(xx / Ox) - hx) - Math.hypot(Hx % Ox - Kx, Math.floor(Hx / Ox) - hx))))
      }
      forget(xx, Hx) {
        const Ox = Hx * this.columns + xx;
        this.stale[Ox] = 1, this.versions.fill(NaN, Ox * this.layers, (Ox + 1) * this.layers)
      }
      dispose() {
        var xx, Hx;
        null !== this.timer && clearTimeout(this.timer), null === (xx = this.cancelIdle) || void 0 === xx || xx.call(this), this.host = null, this.wI = !0, null === (Hx = this.baked) || void 0 === Hx || Hx.close(), this.baked = null
      }
      async drawBakedMap() {
        try {
          const xx = await fetch(this.map.imageUrl);
          if (!xx.ok) throw new Error(`HTTP ${xx.status}`);
          const Hx = await createImageBitmap(await xx.blob(), {
            colorSpaceConversion: "none"
          });
          if (this.wI) return void Hx.close();
          this.baked = Hx, this.context.drawImage(Hx, 0, 0)
        } catch (xx) {
          console.error("Greenville map: the baked map failed to load", xx)
        }
      }
      schedule(xx) {
        this.timer = setTimeout((() => {
          this.timer = null, this.cancelIdle = (0, NK.b)(this.pass, {
            timeoutMs: 1e3
          })
        }), xx)
      }
      readVersions(xx) {
        const {
          origin: Hx
        } = this.map.area, Ox = Hx / AK + xx % this.columns, rx = Hx / AK + Math.floor(xx / this.columns);
        let Kx = !1;
        for (let cx = 0; cx < this.layers; cx++) {
          var hx;
          const Hx = null !== (hx = this.api.getChunkVersion(Ox, this.lowestLayer + cx, rx)) && void 0 !== hx ? hx : 0;
          this.current[cx] = Hx, Kx ||= Hx !== this.versions[xx * this.layers + cx]
        }
        return Kx
      }
      repaintIfPainted(xx, Hx) {
        const Ox = Hx * this.columns + xx;
        xx < this.columns && Hx < this.columns && 1 === this.painted[Ox] && this.versions.fill(NaN, Ox * this.layers, (Ox + 1) * this.layers)
      }
      storeHeights(xx, Hx) {
        const {
          size: Ox
        } = this.map.area;
        let rx = !1,
          Kx = !1;
        for (let hx = 0; hx < this.ids.length; hx++) {
          const cx = hx % AK,
            Jx = Math.floor(hx / AK),
            tx = (Hx * AK + Jx) * Ox + xx * AK + cx,
            Sx = 0 === this.ids[hx] ? IK.h : this.tops[hx];
          this.heights[tx] !== Sx && (rx ||= cx === AK - 1, Kx ||= Jx === AK - 1, this.heights[tx] = Sx)
        }
        rx && this.repaintIfPainted(xx + 1, Hx), Kx && this.repaintIfPainted(xx, Hx + 1)
      }
      readEdgeHeights(xx, Hx, Ox, rx, Kx) {
        const {
          origin: hx,
          size: cx,
          HO: Jx,
          OO: tx
        } = this.map.area;
        this.api.readColumnTops(xx, Hx, Ox, rx, Jx, tx, Kx, this.edgeIds, this.edgeTops);
        const Sx = Ox - xx;
        for (let Dx = 0; Dx < AK; Dx++) {
          const Ox = (Hx - hx + Math.floor(Dx / Sx)) * cx + xx - hx + Dx % Sx;
          this.heights[Ox] = 0 === this.edgeIds[Dx] ? IK.h : this.edgeTops[Dx]
        }
      }
      paint(xx, Hx, Ox, rx) {
        const {
          origin: Kx,
          size: hx,
          HO: cx,
          OO: Jx
        } = this.map.area, tx = Hx * this.columns + xx, Sx = 1 === this.stale[tx];
        this.stale[tx] = 0;
        const Dx = Kx + xx * AK,
          ox = Kx + Hx * AK,
          ix = hx - (xx + 1) * AK,
          {
            ids: Xx,
            tops: Ix,
            heights: jx
          } = this;
        if (0 === this.current[0 - this.lowestLayer]) return void(Sx && (this.context.clearRect(ix, Hx * AK, AK, AK), this.baked && this.context.drawImage(this.baked, ix, Hx * AK, AK, AK, ix, Hx * AK, AK, AK), Xx.fill(0), this.storeHeights(xx, Hx)));
        this.painted[tx] = 1, this.api.readColumnTops(Dx, ox, Dx + AK, ox + AK, cx, Jx, rx, Xx, Ix), this.storeHeights(xx, Hx), this.plots.has(tx - 1) || this.readEdgeHeights(Dx - 1, ox, Dx, ox + AK, rx), this.plots.has(tx - this.columns) || this.readEdgeHeights(Dx, ox - 1, Dx + AK, ox, rx);
        const Nx = this.image.data;
        for (let Ax = 0; Ax < AK; Ax++)
          for (let rx = 0; rx < AK; rx++) {
            const Kx = 4 * (Ax * AK + AK - 1 - rx),
              cx = Xx[Ax * AK + rx];
            if (0 === cx) {
              Nx[Kx + 3] = 0;
              continue
            }
            const Jx = xx * AK + rx,
              tx = Hx * AK + Ax;
            Ox.drawPixel(Nx, Kx, cx, Ix[Ax * AK + rx], jx[(tx - 1) * hx + Jx], jx[tx * hx + Jx - 1])
          }
        this.context.putImageData(this.image, ix, Hx * AK)
      }
    }
    const TK = 5 * Math.PI / 180,
      aK = {
        u: NaN,
        v: NaN,
        left: NaN,
        top: NaN,
        scale: NaN,
        heading: NaN
      };
    class PK {
      constructor(xx) {
        this.onTerrainHost = xx, this.terrainHost = null, this.Ki = null, this.worldResize = null, this.worldPx = {
          width: 0,
          height: 0
        }, this.arrowTrack = null, this.arrow = null, this.written = {
          ...aK
        }, this.goalTrack = null, this.goal = null, this.mountTerrain = xx => {
          this.terrainHost = xx, this.onTerrainHost()
        }, this.mountWorld = xx => {
          var Hx;
          this.Ki = xx, this.written = {
            ...aK
          }, null === (Hx = this.worldResize) || void 0 === Hx || Hx.disconnect(), this.worldResize = null, xx && (this.worldResize = new ResizeObserver((xx => {
            let [Hx] = xx;
            this.worldPx = {
              width: Hx.contentRect.width,
              height: Hx.contentRect.height
            }, this.written.scale = NaN
          })), this.worldResize.observe(xx))
        }, this.mountArrow = xx => {
          var Hx;
          this.arrowTrack = xx, this.arrow = null !== (Hx = null === xx || void 0 === xx ? void 0 : xx.querySelector(".GreenvilleNavArrow")) && void 0 !== Hx ? Hx : null, this.written = {
            ...aK
          }
        }, this.mountGoal = xx => {
          this.goalTrack = xx, xx && (xx.hidden = null === this.goal), this.written.left = NaN
        }
      }
      setGoal(xx) {
        this.goal = xx, this.goalTrack && (this.goalTrack.hidden = null === xx), this.written.left = NaN
      }
      write(xx, Hx, Ox, rx, Kx, hx, cx) {
        const {
          Ki: Jx,
          arrowTrack: tx,
          arrow: Sx,
          written: Dx
        } = this;
        if (!Jx || !tx || !Sx) return;
        const ox = Math.abs(Math.atan2(Math.sin(Ox - Dx.heading), Math.cos(Ox - Dx.heading))),
          ix = hx !== Dx.scale,
          {
            width: Xx,
            height: Ix
          } = this.worldPx,
          jx = ix || !(Math.hypot((rx - Dx.left) * Xx, (Kx - Dx.top) * Ix) < 1),
          Nx = ix || !(Math.hypot(xx - Dx.u, Hx - Dx.v) * Math.min(Xx, Ix) * hx < 1);
        jx && (this.written.left = rx, this.written.top = Kx, Jx.style.transform = `translate(${100*rx}%, ${100*Kx}%) scale(${hx})`, this.writeGoal(rx, Kx, hx)), Nx && (this.written.u = xx, this.written.v = Hx, tx.style.transform = `translate(${100*xx}%, ${100*Hx}%)`), (ix || ox >= TK) && (Sx.style.transform = `translate(-50%, -50%) scale(${1/hx}) rotate(${180+180*Ox/Math.PI}deg)`, this.written.heading = Ox), ix && (Jx.style.setProperty("--greenville-map-unzoom", String(1 / hx)), Jx.style.setProperty("--greenville-map-fade", String(cx)), this.written.scale = hx)
      }
      writeGoal(xx, Hx, Ox) {
        const {
          goal: rx,
          goalTrack: Kx
        } = this;
        if (!rx || !Kx) return;
        const hx = xx + rx[0] * Ox - .5,
          cx = Hx + rx[1] * Ox - .5,
          Jx = Math.min(1, .4 / Math.max(Math.abs(hx), Math.abs(cx)));
        Kx.style.transform = `translate(${100*(.5+hx*Jx)}%, ${100*(.5+cx*Jx)}%)`
      }
    }
    const zK = "greenvilleNavAddress",
      WK = "greenvilleNavPlots",
      YK = "greenvilleNavMarkers",
      FK = {
        kind: "outside"
      };
    class uK {
      constructor(xx, Hx, Ox, rx) {
        this.map = xx, this.publishAddress = Hx, this.publishPlots = Ox, this.publishMarkers = rx, this.address = FK, this.addressKey = cK(FK), this.block = {
          x: NaN,
          y: NaN,
          z: NaN
        }, this.inSewers = !1, this.plots = void 0, this.markers = [], this.terrain = null, this.minimap = void 0, this.homeGate = null, this.fullMap = void 0, this.fullMapOpen = !1, this.fullMapZoom = XK.g, this.zoom = 0, this.lastFrameMs = NaN, this.reducedMotion = null, this.logLocalScale = void 0, this.placeTerrain = () => {
          this.terrain.mount(this.fullMapOpen && this.fullMap.terrainHost ? this.fullMap.terrainHost : this.minimap.terrainHost)
        }, this.minimap = new PK(this.placeTerrain), this.fullMap = new PK(this.placeTerrain);
        const {
          origin: Kx,
          size: hx
        } = xx.area;
        this.logLocalScale = Math.log(hx / 80), this.plots = {
          plots: (xx.city ? Dr() : []).map(((xx, Hx) => {
            let {
              chunk: Ox,
              facing: rx
            } = xx;
            return {
              plotId: Hx + 1,
              chunkX: Ox[0] - Kx / vO.i.Ro,
              chunkZ: Ox[2] - Kx / vO.i.Ro,
              facing: rx,
              state: "vacant",
              mine: !1
            }
          })),
          animate: !1
        }
      }
      start(xx) {
        this.terrain = new fK(xx, this.map, this.plots.plots)
      }
      dispose() {
        this.terrain.dispose()
      }
      getAddress() {
        return this.address
      }
      isInSewers() {
        return this.inSewers
      }
      isMapShown() {
        return !this.map.city || "outside" !== this.address.kind
      }
      getPlots() {
        return this.plots
      }
      getMarkers() {
        return this.markers
      }
      getHomeGate() {
        return this.homeGate
      }
      setGoal(xx) {
        const {
          origin: Hx,
          size: Ox
        } = this.map.area;
        this.minimap.setGoal(xx && [(Hx + Ox - xx.x) / Ox, (xx.z - Hx) / Ox])
      }
      ko(xx) {
        const Hx = [...this.plots.plots];
        for (const [hx, cx, Jx] of "plotsAll" === xx[0] ? xx[1] : [xx[1]]) {
          const xx = Hx[hx - 1];
          var Ox;
          if (xx.state === cx && xx.mine === Jx || (Hx[hx - 1] = {
              ...xx,
              state: cx,
              mine: Jx
            }), xx.state !== cx) null === (Ox = this.terrain) || void 0 === Ox || Ox.forget(xx.chunkX, xx.chunkZ)
        }
        this.plots = {
          plots: Hx,
          animate: "plotsOne" === xx[0]
        };
        const rx = Hx.find((xx => xx.mine)),
          Kx = this.map.area.origin / vO.i.Ro;
        this.homeGate = rx ? function(xx, Hx, Ox) {
          const rx = xx[0] * Hr,
            Kx = xx[2] * Hr,
            hx = Hr / 2 + .5;
          return "north" === Hx ? [rx + hx, Kx - Ox] : [rx + Hr - hx, Kx + Hr + Ox]
        }([rx.chunkX + Kx, 0, rx.chunkZ + Kx], rx.facing, 1) : null, this.publishPlots(this.plots)
      }
      receiveMarkers(xx) {
        this.markers = xx.map((xx => {
          const [Hx, Ox] = [this.toMapUnits(xx[2]), this.toMapUnits(xx[3])];
          return "mapPlace" === xx[0] ? {
            kind: "place",
            place: xx[1],
            x: Hx,
            z: Ox
          } : {
            kind: "npc",
            face: null === xx[1] ? "npc" : `npc_${xx[1]}`,
            x: Hx,
            z: Ox
          }
        })), this.publishMarkers(this.markers)
      }
      setFullMapOpen(xx) {
        xx !== this.fullMapOpen && (this.fullMapOpen = xx, this.fullMapZoom = XK.g, this.placeTerrain())
      }
      setFullMapZoom(xx) {
        this.fullMapZoom = xx
      }
      frame(xx, Hx, Ox) {
        if (!Hx) return;
        const rx = Math.floor(Hx[0]),
          Kx = Math.floor(Hx[1]),
          hx = Math.floor(Hx[2]),
          {
            origin: cx,
            size: Jx
          } = this.map.area;
        if (rx !== this.block.x || Kx !== this.block.y || hx !== this.block.z) {
          rx === this.block.x && hx === this.block.z || (this.terrain.focusOn(rx, hx), this.address = hK(rx, hx, xx.cameraHeading, this.address)), this.block = {
            x: rx,
            y: Kx,
            z: hx
          };
          const Hx = this.map.city && (tx = this.address, Sx = Kx, Dx = this.inSewers, !(Sx >= (Dx ? -1 : -3)) && ("street" === tx.kind || "junction" === tx.kind || "tile" === tx.kind && !SK.has(tx.district))),
            Ox = cK(this.address);
          Ox === this.addressKey && Hx === this.inSewers || (this.addressKey = Ox, this.inSewers = Hx, this.publishAddress(this.address))
        }
        var tx, Sx, Dx;
        const ox = performance.now(),
          ix = function(xx, Hx, Ox, rx) {
            return !xx || rx || "tile" === Hx.kind && "quarry" === Hx.district ? 1 : Ox || "plot" !== Hx.kind && "tile" !== Hx.kind ? 0 : 1
          }(this.map.city, this.address, Ox, this.inSewers);
        if (this.zoom !== ix) {
          this.reducedMotion ??= window.matchMedia("(prefers-reduced-motion: reduce)");
          const xx = this.reducedMotion.matches ? 1 : 1 - Math.exp(-(ox - this.lastFrameMs) / 150);
          this.zoom += (ix - this.zoom) * (Number.isNaN(xx) ? 1 : xx), Math.abs(ix - this.zoom) < .002 && (this.zoom = ix)
        }
        this.lastFrameMs = ox;
        const Xx = (cx + Jx - Hx[0]) / Jx,
          Ix = (Hx[2] - cx) / Jx,
          jx = xx.cameraHeading;
        if (this.fullMapOpen) {
          const {
            zoom: xx,
            x: Hx,
            y: Ox
          } = this.fullMapZoom;
          this.fullMap.write(Xx, Ix, jx, Hx, Ox, xx, 0)
        } else if (this.isMapShown()) {
          const xx = Math.exp(this.zoom * this.logLocalScale),
            Hx = Xx + (.5 - Xx) * this.zoom - Xx * xx,
            Ox = Ix + (.5 - Ix) * this.zoom - Ix * xx;
          this.minimap.write(Xx, Ix, jx, Hx, Ox, xx, this.zoom)
        }
      }
      toMapUnits(xx) {
        return (xx - this.map.area.origin) / vO.i.Ro
      }
    }
    const dK = hr / vO.i.Ro,
      GK = `matrix(-1 0 0 1 ${dK} 0)`,
      bK = .08,
      MK = [{
        transform: "scaleY(0)"
      }, {
        transform: "scaleY(1)"
      }],
      QK = [{
        opacity: 1
      }, {
        opacity: 0
      }],
      mK = {
        quarry: or.mining,
        industry: or.demolition,
        market: or.market,
        lumberMill: or.woodcutting,
        farm: or.farming,
        dealership: "Light Blue Car"
      },
      sK = {
        drillBay: or.mining,
        vanBay: "Yellow Kart",
        carPickup: "Light Blue Car",
        demolitionPit: or.demolition,
        farmField: or.farming,
        woods: or.woodcutting
      },
      nK = Jr.flatMap(((xx, Hx) => xx.map(((xx, Ox) => ({
        tile: xx,
        x: 1 + 3 * Ox,
        z: 1 + 3 * Hx
      }))))),
      lK = nK.flatMap((xx => {
        let {
          tile: Hx,
          x: Ox,
          z: rx
        } = xx;
        return "residential" === Hx.kind ? [] : [{
          tile: Hx,
          x: Ox,
          z: rx
        }]
      })),
      eK = nK.flatMap((xx => {
        let {
          tile: Hx,
          x: Ox,
          z: rx
        } = xx;
        return "residential" === Hx.kind ? [{
          name: Hx.name,
          x: Ox,
          z: rx
        }] : []
      })),
      pK = [...xK.eastWest, ...xK.northSouth],
      EK = {
        "--greenville-sewers-fog": 32 / (2 * hr) * 100 + "%"
      },
      RK = {
        "--greenville-map-tile": 2 / dK * 100 + "cqw"
      };

    function UK(xx, Hx) {
      return {
        left: (dK - xx) / dK * 100 + "%",
        top: Hx / dK * 100 + "%"
      }
    }

    function qK(xx) {
      let {
        axis: Hx,
        line: Ox
      } = xx;
      const rx = .3,
        Kx = 3 * Ox + rx,
        hx = dK - .6;
      return "eastWest" === Hx ? {
        x: rx,
        y: Kx,
        width: hx,
        height: .4
      } : {
        x: Kx,
        y: rx,
        width: .4,
        height: hx
      }
    }

    function LK(xx) {
      let {
        controller: Hx,
        full: Ox = !1
      } = xx;
      const rx = Ox ? Hx.fullMap : Hx.minimap;
      (0, zx.i)(WK, null), (0, zx.i)(zK, null);
      const Kx = Hx.isInSewers(),
        {
          plots: hx,
          animate: cx
        } = Hx.getPlots(),
        {
          city: Jx
        } = Hx.map;
      return (0, ux.jsxs)("div", {
        className: fx()("GreenvilleNavMap", {
          Full: Ox,
          Sewers: Kx
        }),
        style: Ox ? RK : void 0,
        children: [(0, ux.jsx)("div", {
          className: "GreenvilleNavMapWorld",
          ref: rx.mountWorld,
          children: (0, ux.jsxs)("div", {
            className: "GreenvilleNavMapPlane",
            children: [Jx && (0, ux.jsx)("svg", {
              className: "GreenvilleNavMapPlan",
              viewBox: `0 0 ${dK} ${dK}`,
              preserveAspectRatio: "none",
              shapeRendering: "crispEdges",
              children: (0, ux.jsxs)("g", {
                transform: GK,
                children: [(0, ux.jsx)("rect", {
                  className: "GreenvilleNavGround",
                  width: dK,
                  height: dK
                }), pK.map((xx => (0, ux.jsx)("rect", {
                  className: "GreenvilleNavRoad",
                  ...qK(xx)
                }, xx.name))), lK.map((xx => {
                  let {
                    tile: Hx,
                    x: Ox,
                    z: rx
                  } = xx;
                  return (0, ux.jsx)("rect", {
                    className: "GreenvilleNavDistrict",
                    "data-district": Hx.district,
                    x: Ox,
                    y: rx,
                    width: 2,
                    height: 2
                  }, Hx.district)
                })), hx.map((xx => (0, ux.jsx)(BK, {
                  plot: xx,
                  animate: cx
                }, xx.plotId)))]
              })
            }), (0, ux.jsx)("div", {
              className: "GreenvilleNavMapTerrainHost",
              ref: rx.mountTerrain
            }), Jx && (0, ux.jsxs)(ux.Fragment, {
              children: [(0, ux.jsx)("svg", {
                className: "GreenvilleNavMapLots",
                viewBox: `0 0 ${dK} ${dK}`,
                preserveAspectRatio: "none",
                children: (0, ux.jsx)("g", {
                  transform: GK,
                  children: hx.map((xx => (0, ux.jsx)("rect", {
                    className: fx()("GreenvilleNavLot", {
                      Vacant: "vacant" === xx.state,
                      Loading: "loading" === xx.state,
                      Mine: xx.mine
                    }),
                    x: xx.chunkX + bK,
                    y: xx.chunkZ + bK,
                    width: .84,
                    height: .84
                  }, xx.plotId)))
                })
              }), Kx && (0, ux.jsx)("img", {
                className: "GreenvilleNavSewers",
                src: oK,
                alt: "",
                draggable: !1
              }), lK.map((xx => {
                let {
                  tile: Hx,
                  x: Ox,
                  z: rx
                } = xx;
                const Kx = mK[Hx.district];
                return Kx && (0, ux.jsx)("span", {
                  className: "GreenvilleNavPin GreenvilleNavLandmark",
                  style: UK(Ox + 1, rx + 1),
                  children: (0, ux.jsx)(Px.b, {
                    itemName: Kx,
                    amount: 0
                  })
                }, Hx.district)
              })), Ox && (0, ux.jsx)(VK, {}), (0, ux.jsx)(wK, {
                controller: Hx
              })]
            }), (0, ux.jsxs)("div", {
              className: "GreenvilleNavArrowTrack",
              ref: rx.mountArrow,
              children: [Kx && (0, ux.jsx)("div", {
                className: "GreenvilleNavSewersFog",
                style: EK
              }), (0, ux.jsx)("div", {
                className: "GreenvilleNavArrow",
                children: (0, ux.jsx)("svg", {
                  viewBox: "-1 -1 2 2",
                  children: (0, ux.jsx)("polygon", {
                    points: "0,-0.8 0.62,0.62 0,0.28 -0.62,0.62"
                  })
                })
              })]
            }), hx.map((xx => xx.mine && (0, ux.jsx)("span", {
              className: "GreenvilleNavPin GreenvilleNavHome",
              style: UK(xx.chunkX + .5, xx.chunkZ + ("north" === xx.facing ? 0 : 1)),
              children: (0, ux.jsx)(hH.e, {
                name: "house"
              })
            }, xx.plotId)))]
          })
        }), !Ox && (0, ux.jsx)("div", {
          className: "GreenvilleNavGoalTrack",
          ref: Hx.minimap.mountGoal,
          children: (0, ux.jsx)("span", {
            className: "GreenvilleNavPin GreenvilleNavGoal",
            children: (0, ux.jsx)(hH.e, {
              name: "flag"
            })
          })
        })]
      })
    }

    function VK() {
      return (0, ux.jsxs)(ux.Fragment, {
        children: [lK.map((xx => {
          let {
            tile: Hx,
            x: Ox,
            z: rx
          } = xx;
          return (0, ux.jsx)("span", {
            className: fx()("GreenvilleNavPlaceName SmallTextBold", {
              UnderLandmark: Hx.district in mK
            }),
            style: UK(Ox + 1, rx + 1),
            children: tr[Hx.district]
          }, Hx.district)
        })), eK.map((xx => {
          let {
            name: Hx,
            x: Ox,
            z: rx
          } = xx;
          return (0, ux.jsx)("span", {
            className: "GreenvilleNavPlaceName Neighbourhood SmallTextLight",
            style: UK(Ox + 1, rx + 1),
            children: Hx
          }, Hx)
        }))]
      })
    }

    function wK(xx) {
      let {
        controller: Hx
      } = xx;
      return (0, zx.i)(YK, null), (0, ux.jsx)(ux.Fragment, {
        children: Hx.getMarkers().map(((xx, Hx) => (0, ux.jsxs)("span", {
          className: "GreenvilleNavPin GreenvilleNavMarker",
          style: UK(xx.x, xx.z),
          children: ["npc" === xx.kind && (0, ux.jsx)(iK.c, {
            icon: xx.face
          }), "place" === xx.kind && (0, ux.jsx)(Px.b, {
            itemName: sK[xx.place],
            amount: 0
          })]
        }, Hx)))
      })
    }
    const BK = (0, tx.memo)((function(xx) {
      let {
        plot: Hx,
        animate: Ox
      } = xx;
      const rx = (0, tx.useRef)(null),
        Kx = (0, tx.useRef)(Hx.state),
        hx = (0, tx.useRef)(null);
      return (0, tx.useLayoutEffect)((() => {
        var xx;
        const cx = Kx.current;
        Kx.current = Hx.state, cx !== Hx.state && (null === (xx = hx.current) || void 0 === xx || xx.cancel(), Ox && !window.matchMedia("(prefers-reduced-motion: reduce)").matches && ("built" === Hx.state ? hx.current = rx.current.animate(MK, {
          duration: 300,
          easing: "ease-out"
        }) : "vacant" === Hx.state && (hx.current = rx.current.animate(QK, {
          duration: 400,
          easing: "ease-in"
        }))))
      }), [Hx.state]), (0, tx.useEffect)((() => () => {
        var xx;
        null === (xx = hx.current) || void 0 === xx || xx.cancel()
      }), []), (0, ux.jsxs)(ux.Fragment, {
        children: [(0, ux.jsx)("rect", {
          className: "GreenvilleNavPlotGrass",
          x: Hx.chunkX + bK,
          y: Hx.chunkZ + bK,
          width: .84,
          height: .84
        }), (0, ux.jsx)("rect", {
          ref: rx,
          className: fx()("GreenvilleNavPlotRoof", {
            Loading: "loading" === Hx.state,
            Built: "built" === Hx.state,
            Mine: Hx.mine
          }),
          x: Hx.chunkX + bK,
          y: Hx.chunkZ + bK,
          width: .84,
          height: .84
        })]
      })
    }));

    function ZK(xx) {
      let {
        controller: Hx,
        nav: Ox
      } = xx;
      const rx = (0, zx.i)(Br, Hx.getView()),
        {
          t: Kx
        } = (0, Yx.D)(),
        hx = (0, tx.useRef)(null);
      return (0, ux.jsx)(XH, {
        open: rx.open,
        onDismiss: Hx.dismiss,
        title: Kx("greenvilleGame:map"),
        className: "GreenvilleMapBoard",
        children: (0, ux.jsxs)("div", {
          ref: hx,
          className: "GreenvilleMapFrame",
          children: [(0, ux.jsx)(LK, {
            controller: Ox,
            full: !0
          }), (0, ux.jsx)(gK, {
            frame: hx,
            nav: Ox
          })]
        })
      })
    }

    function gK(xx) {
      let {
        frame: Hx,
        nav: Ox
      } = xx;
      const {
        t: rx
      } = (0, Yx.D)(), Kx = (0, kr.e)(Hx, !0, "", 1);
      return (0, tx.useEffect)((() => {
        Ox.setFullMapZoom(Kx.view)
      }), [Ox, Kx.view]), (0, ux.jsx)(Cr.e, {
        zoom: Kx,
        zoomInLabel: rx("greenvilleGame:mapZoomIn"),
        zoomOutLabel: rx("greenvilleGame:mapZoomOut")
      })
    }
    var CK = Ox(2368),
      kK = Ox(1796);

    function yK(xx) {
      let {
        controller: Hx,
        onOpen: Ox
      } = xx;
      const [rx, Kx] = (0, tx.useState)((() => Hx.isMapShown()));
      (0, zx.e)(zK, (() => {
        Kx(Hx.isMapShown())
      }));
      const hx = (0, Ux.e)(),
        {
          isTouchScreen: cx
        } = (0, Tx.k)(["isTouchScreen"]),
        {
          t: Jx
        } = (0, Yx.D)(),
        [Sx, Dx] = (0, tx.useState)(null);
      return function(xx) {
        (0, tx.useLayoutEffect)((() => {
          if (!xx) return;
          const Hx = xx.closest(".GreenvilleHudColumnStack"),
            Ox = new ResizeObserver((() => {
              xx.offsetWidth > 0 && Hx.style.setProperty("--greenville-map-width", `${xx.offsetWidth}px`)
            }));
          return Ox.observe(xx), () => {
            Ox.disconnect()
          }
        }), [xx])
      }(Sx), (0, ux.jsx)("div", {
        className: fx()("GreenvilleNavRoom", {
          Hidden: hx || !rx
        }),
        children: (0, ux.jsxs)("button", {
          ref: Dx,
          type: "button",
          className: "GreenvilleNav",
          "aria-label": Jx("greenvilleGame:map"),
          ...(0, kK.d)(Ox, "pointerup"),
          onMouseDown: xx => {
            xx.preventDefault()
          },
          children: [(0, ux.jsx)(LK, {
            controller: Hx
          }), (0, ux.jsxs)("span", {
            className: "GreenvilleNavOpenHint",
            children: [cx && (0, ux.jsx)(hH.e, {
              name: "expand",
              className: "GreenvilleNavExpandIcon"
            }), !cx && (0, ux.jsx)(CK.e, {
              noaAction: "OpenTasksAndLeaderboard",
              padHidesKey: !0
            })]
          })]
        })
      })
    }
    const vK = Ox.p + "static/media/greenvilleCity.eadd76d06b8dfb594e19.png",
      xh = Ox.p + "static/media/greenvilleGrove.71253c8c4ae6c9cacba5.png",
      Hh = {
        area: tK,
        imageUrl: vK,
        city: !0
      },
      Oh = {
        area: DK,
        imageUrl: xh,
        city: !1
      };

    function rh(xx) {
      return xx >= 75 ? "face-smile" : xx >= 50 ? "face-diagonal-mouth" : xx >= 25 ? "face-worried" : "face-dizzy"
    }

    function Kh(xx) {
      const Hx = Math.round(xx);
      return `${Hx>0?"+":""}${Hx}%`
    }

    function hh(xx) {
      let {
        controller: Hx
      } = xx;
      (0, zx.i)(ZO, null);
      const Ox = Hx.getMood();
      return Ox ? (0, ux.jsx)(ax.d, {
        placement: "statBars",
        children: (0, ux.jsx)(ch, {
          mood: Ox
        })
      }) : null
    }

    function ch(xx) {
      let {
        mood: Hx
      } = xx;
      const {
        t: Ox
      } = (0, Yx.D)(), rx = function(xx) {
        const [, Hx] = (0, tx.useState)(0);
        return (0, tx.useEffect)((() => {
          const Ox = xx - performance.now();
          if (Ox <= 0) return;
          const rx = window.setTimeout((() => {
            Hx((xx => xx + 1))
          }), Ox);
          return () => {
            window.clearTimeout(rx)
          }
        }), [xx]), xx > performance.now()
      }(Hx.restedEndsAt), {
        energy: Kx,
        breakEvenEnergy: hx,
        luckPercent: cx
      } = Hx, Jx = null !== cx && void 0 !== cx ? cx : Hx.earningsPercent;
      return (0, ux.jsxs)("div", {
        className: fx()("GreenvilleMoodChip", {
          Exhausted: Kx < 25,
          Rested: rx,
          Tired: !rx && Kx < hx && Kx >= 25,
          Drained: !rx && Kx < 25
        }),
        role: "img",
        "aria-label": Ox("greenvilleGame:moodEnergyLabel", {
          energy: Math.round(Kx)
        }),
        children: [(0, ux.jsx)(hH.e, {
          name: rh(Kx),
          className: "GreenvilleMoodChipFace"
        }), rx && (0, ux.jsx)("span", {
          className: "GreenvilleMoodChipZz",
          children: Ox("greenvilleGame:moodRestedGlyph")
        }), (0, ux.jsxs)("div", {
          className: "GreenvilleMoodChipMeter",
          style: {
            "--greenville-break-even": `${hx}%`
          },
          children: [(0, ux.jsx)("div", {
            className: "GreenvilleMoodChipBar",
            children: (0, ux.jsx)("div", {
              className: "GreenvilleMoodChipFill",
              style: {
                transform: `scaleX(${Math.min(100,Math.max(0,Kx))/100})`
              }
            })
          }), (0, ux.jsx)("div", {
            className: "GreenvilleMoodChipTick"
          })]
        }), null === cx && (0, ux.jsx)("span", {
          className: "GreenvilleMoodChipCoin",
          "aria-hidden": "true",
          children: (0, ux.jsx)(Px.b, {
            itemName: "Gold Coin",
            amount: 0
          })
        }), (0, ux.jsxs)("span", {
          className: fx()("GreenvilleMoodChipEarnings", {
            Positive: Math.round(Jx) > 0,
            Negative: Math.round(Jx) < 0
          }),
          children: [null !== cx && (0, ux.jsx)("span", {
            className: "GreenvilleMoodChipLuck",
            children: Ox("greenvilleGame:luck")
          }), Kh(Jx)]
        }), Hx.adBoosted && (0, ux.jsx)("span", {
          className: "GreenvilleMoodChipBoost",
          children: (0, ux.jsx)(hH.e, {
            name: "bolt"
          })
        })]
      })
    }

    function Jh(xx) {
      let {
        controller: Hx
      } = xx;
      (0, zx.i)(BO, null);
      const Ox = Hx.getPlace();
      return "hudHome" !== (null === Ox || void 0 === Ox ? void 0 : Ox.kind) || null === Ox.runStartedAt ? null : (0, ux.jsx)(th, {
        startedAt: Ox.runStartedAt
      })
    }

    function th(xx) {
      let {
        startedAt: Hx
      } = xx;
      const Ox = Math.max(0, Math.floor(-(0, Mr.g)(Hx)));
      return (0, ux.jsx)("div", {
        className: "GreenvilleMarketCountdown",
        role: "timer",
        children: (0, ux.jsxs)("div", {
          className: "GreenvilleMarketCountdownTime FullyFancyText",
          children: [Math.floor(Ox / 60), ":", String(Ox % 60).padStart(2, "0")]
        })
      })
    }
    const Sh = "greenvilleSmugglerView",
      Dh = {
        open: !1,
        deals: [],
        soldOutSlots: [],
        rotatesAtMs: 0,
        pending: !1,
        status: null,
        boughtSlot: null,
        boughtCount: 0
      };
    class oh extends HH {
      constructor(xx, Hx, Ox, rx, Kx) {
        super(Dh, xx, Hx), this.onBought = Kx, this.purchases = void 0, this.day = 0, this.buy = xx => {
          const Hx = this.getView();
          !Hx.open || Hx.pending || Hx.soldOutSlots.includes(xx) || (this.purchases.push([this.day, xx]), this.set({
            ...Hx,
            pending: !0
          }))
        }, this.syncPending = () => {
          const xx = this.getView();
          xx.open && this.set({
            ...xx,
            pending: !this.purchases.Vo()
          })
        }, this.purchases = new vx(rx, (xx => {
          let [Hx, rx] = xx;
          Ox(Hx, rx)
        }), this.syncPending)
      }
      ko(xx) {
        if ("close" === xx[0]) return void this.close();
        const [, Hx, Ox, rx, Kx, hx] = xx;
        null !== hx && this.purchases.takeAnswer();
        const cx = this.getView();
        if (null !== hx && !cx.open) return;
        this.day = Hx;
        const [Jx, tx] = null !== hx && void 0 !== hx ? hx : [null, null], Sx = {
          open: !0,
          deals: Ox,
          soldOutSlots: Kx,
          rotatesAtMs: Date.now() + rx,
          pending: !this.purchases.Vo(),
          status: this.getStatus(Jx, tx),
          boughtSlot: Jx,
          boughtCount: cx.boughtCount + (null === Jx ? 0 : 1)
        };
        null === hx ? this.show(Sx) : this.set(Sx), null !== Jx && this.onBought()
      }
      dropPresses() {
        this.purchases.clear()
      }
      getStatus(xx, Hx) {
        return null !== xx ? {
          tone: "bought",
          key: "greenvilleGame:smugglerBought"
        } : null === Hx ? null : {
          tone: "refused",
          key: Hx
        }
      }
    }
    var ih = Ox(41023);
    const Xh = {
      title: "greenvilleGame:smugglerTitle",
      intro: "greenvilleGame:smugglerIntro",
      buy: "greenvilleGame:smugglerBuy",
      justBought: "greenvilleGame:smugglerJustBought",
      soldOut: "greenvilleGame:smugglerSoldOut",
      amount: "greenvilleGame:smugglerAmount",
      rotatesSoon: "greenvilleGame:smugglerRotatesSoon",
      rotatesMinutes: "greenvilleGame:smugglerRotatesMinutes",
      rotatesHours: "greenvilleGame:smugglerRotatesHours"
    };

    function Ih(xx) {
      let {
        controller: Hx
      } = xx;
      const Ox = (0, zx.i)(Sh, Hx.getView()),
        rx = wx(),
        {
          t: Kx
        } = (0, Yx.D)();
      return (0, ux.jsx)(ih.e, {
        keys: Xh,
        open: Ox.open,
        onDismiss: Hx.dismiss,
        wallet: [{
          itemName: Vx,
          amount: rx
        }],
        deals: Ox.deals.map(((xx, Hx) => {
          let [Kx, hx, cx] = xx;
          return {
            slot: Hx,
            itemName: Kx,
            displayName: (0, ux.jsx)(oH, {
              item: Kx
            }),
            enchantmentTier: null,
            amount: hx,
            prices: [{
              itemName: Vx,
              amount: cx,
              owned: rx
            }],
            soldOut: Ox.soldOutSlots.includes(Hx),
            justBought: Ox.boughtSlot === Hx
          }
        })),
        rotatesAtMs: Ox.rotatesAtMs,
        status: null === Ox.status ? null : {
          tone: Ox.status.tone,
          text: Kx(Ox.status.key)
        },
        pending: Ox.pending,
        boughtCount: Ox.boughtCount,
        onBuy: Hx.buy
      })
    }
    const jh = [{
        transform: "translateY(100%)",
        opacity: 0
      }, {
        transform: "translateY(0)",
        opacity: 1
      }],
      Nh = [{
        transform: "translateY(-100%)",
        opacity: 0
      }, {
        transform: "translateY(0)",
        opacity: 1
      }];

    function Ah(xx) {
      return xx ? `${xx.number}|${xx.street.name}` : ""
    }

    function fh(xx) {
      let {
        address: Hx,
        large: Ox,
        rootRef: rx
      } = xx;
      const Kx = function(xx) {
          switch (xx.kind) {
            case "junction":
              return [{
                street: xx.along,
                number: null
              }, {
                street: xx.cross,
                number: null
              }];
            case "plot":
            case "tile":
              return [{
                street: xx.street,
                number: xx.number
              }, null];
            case "street":
              return [{
                street: xx.street,
                number: xx.block
              }, null]
          }
        }(Hx),
        hx = Ox && "plot" === Hx.kind ? Hx.neighbourhood : null,
        cx = (0, tx.useRef)(null),
        Jx = (0, tx.useRef)(null),
        Sx = (0, tx.useRef)(Kx),
        Dx = (0, tx.useRef)({
          large: Ox,
          top: 0,
          height: 0
        }),
        ox = (0, tx.useRef)([]),
        ix = (0, tx.useRef)(null);
      (0, tx.useLayoutEffect)((() => {
        const xx = Sx.current;
        if (Sx.current = Kx, window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
        const Hx = [];
        if (Ah(xx[0]) !== Ah(Kx[0]) && Hx.push(cx.current.animate(jh, {
            duration: 180,
            easing: "ease-out"
          })), Kx[1] && !xx[1] && Hx.push(Jx.current.animate(Nh, {
            duration: 220,
            easing: "ease-out"
          })), Hx.length > 0) {
          for (const xx of ox.current) xx.cancel();
          ox.current = Hx
        }
      }), [Ah(Kx[0]), Ah(Kx[1])]), (0, tx.useLayoutEffect)((() => {
        var xx;
        const Hx = rx.current,
          Kx = Dx.current;
        Dx.current = {
          large: Ox,
          top: Hx.offsetTop,
          height: Hx.offsetHeight
        }, Kx.large === Ox || 0 === Kx.height || 0 === Hx.offsetHeight || window.matchMedia("(prefers-reduced-motion: reduce)").matches || (null === (xx = ix.current) || void 0 === xx || xx.cancel(), ix.current = Hx.animate([{
          transform: `translateY(${Kx.top-Hx.offsetTop}px) scale(${Kx.height/Hx.offsetHeight})`
        }, {
          transform: "none"
        }], {
          duration: 260,
          easing: "ease-out"
        }))
      }), [Ox, hx, Ah(Kx[0]), Ah(Kx[1])]), (0, tx.useEffect)((() => {
        const xx = rx.current,
          Hx = new ResizeObserver((() => {
            Dx.current = {
              ...Dx.current,
              top: xx.offsetTop,
              height: xx.offsetHeight
            }
          }));
        return Hx.observe(xx.parentElement), () => {
          var xx;
          Hx.disconnect();
          for (const Hx of ox.current) Hx.cancel();
          null === (xx = ix.current) || void 0 === xx || xx.cancel()
        }
      }), [rx]);
      const [Xx, Ix] = Kx;
      return (0, ux.jsxs)("div", {
        ref: rx,
        className: fx()("GreenvilleNavSign", {
          Large: Ox
        }),
        children: [(0, ux.jsxs)("div", {
          className: "GreenvilleNavBlade",
          children: [null !== hx && (0, ux.jsx)("span", {
            className: "GreenvilleNavHeader",
            children: hx
          }), (0, ux.jsx)(Th, {
            blade: Xx,
            textRef: cx
          })]
        }), Ix && (0, ux.jsx)("div", {
          ref: Jx,
          className: "GreenvilleNavBlade",
          children: (0, ux.jsx)(Th, {
            blade: Ix
          })
        })]
      })
    }

    function Th(xx) {
      let {
        blade: Hx,
        textRef: Ox
      } = xx;
      return (0, ux.jsxs)("span", {
        ref: Ox,
        className: "GreenvilleNavBladeText",
        children: [null !== Hx.number && (0, ux.jsx)("span", {
          className: "GreenvilleNavNumber",
          children: Hx.number
        }), (0, ux.jsxs)("span", {
          className: "GreenvilleNavStreet",
          children: [Hx.street.shortName, " ", (0, ux.jsx)("span", {
            className: "GreenvilleNavSuffix",
            children: Hx.street.suffix
          })]
        })]
      })
    }
    const ah = "4rem",
      Ph = `translateY(${ah}) scale(1.4)`,
      zh = [{
        transform: Ph,
        opacity: 0
      }, {
        transform: Ph,
        opacity: 1,
        offset: .12
      }, {
        transform: Ph,
        opacity: 1,
        offset: .7,
        easing: "ease-in-out"
      }, {
        transform: "none",
        opacity: 1
      }],
      Wh = [{
        opacity: 0
      }, {
        opacity: 1
      }];

    function Yh(xx) {
      var Hx;
      let {
        controller: Ox,
        nav: rx
      } = xx;
      (0, zx.i)(BO, null), (0, zx.i)(zK, null);
      const {
        t: Kx
      } = (0, Yx.D)(), hx = (0, Ux.e)(), cx = (0, tx.useRef)(null), Jx = (0, tx.useRef)(null), Sx = (0, tx.useRef)(null), Dx = (0, tx.useRef)(null), ox = (0, tx.useRef)(null), ix = (0, tx.useRef)(null), Xx = (0, pH.i)("hiddenPlayerNames"), Ix = Ox.getPlace(), jx = rx.getAddress(), Nx = rx.isInSewers(), Ax = Ix && function(xx, Hx, Ox, rx, Kx) {
        if (rx) return {
          key: "sewers",
          name: xx("greenvilleGame:placeSewers"),
          eyebrow: null
        };
        switch (Hx.kind) {
          case "hudTown":
            return "city" !== Hx.place ? {
              key: Hx.place,
              name: xx(`greenvilleGame:${Hx.place}`),
              eyebrow: null
            } : "tile" === Ox.kind ? {
              key: `place|${tr[Ox.district]}`,
              name: tr[Ox.district],
              eyebrow: null
            } : "outside" === Ox.kind ? {
              key: "city|outside",
              name: xx("greenvilleGame:placeGreenville"),
              eyebrow: null
            } : null;
          case "hudJob": {
            const Ox = Xr(xx, Hx.place);
            return {
              key: `place|${Ox}`,
              name: Ox,
              eyebrow: null
            }
          }
          case "hudHome": {
            const Ox = Hx.isOwner ? xx("greenvilleGame:placeYourHouse") : xx("greenvilleGame:homePlayersHouse", {
                player: (0, yO.f)(Hx.ownerName, Kx)
              }),
              rx = `home|${Hx.ownerName}|${Hx.houseName}`;
            return null === Hx.houseName ? {
              key: rx,
              name: Ox,
              eyebrow: null
            } : {
              key: rx,
              name: Hx.houseName,
              eyebrow: Ox
            }
          }
          case "hudSpleef":
            return {
              key: "spleef", name: xx("greenvilleGame:placeSpleef"), eyebrow: null
            }
        }
      }(Kx, Ix, jx, Nx, Xx), fx = Ax ? Ax.key : null;
      if ((0, tx.useLayoutEffect)((() => {
          var xx, Hx, Ox, rx;
          if (null === fx) return null === (Ox = Dx.current) || void 0 === Ox || Ox.cancel(), void(null === (rx = ox.current) || void 0 === rx || rx.cancel());
          if (cx.current === fx) return;
          if (cx.current = fx, hx) return;
          const Kx = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
          null === (xx = Dx.current) || void 0 === xx || xx.cancel(), Dx.current = Jx.current.animate(Kx ? Wh : zh, {
            duration: Kx ? 400 : 2200
          }), null === (Hx = ox.current) || void 0 === Hx || Hx.cancel(), !Kx && Sx.current && (ox.current = Sx.current.animate(function(xx) {
            const Hx = `0 calc(${ah} + ${(1.4-1)*xx}px)`;
            return [{
              translate: "0 0",
              easing: "ease-out"
            }, {
              translate: Hx,
              offset: .12
            }, {
              translate: Hx,
              offset: .7,
              easing: "ease-in-out"
            }, {
              translate: "0 0"
            }]
          }(Jx.current.offsetHeight), {
            duration: 2200
          }))
        }), [fx]), (0, tx.useEffect)((() => () => {
          var xx, Hx;
          null === (xx = Dx.current) || void 0 === xx || xx.cancel(), null === (Hx = ox.current) || void 0 === Hx || Hx.cancel()
        }), []), !Ix) return null;
      let Tx = "outside" === jx.kind || Nx ? null : jx;
      return !Ax || "plot" !== jx.kind && "tile" !== jx.kind ? Ax && Tx && (null === (Hx = ix.current) || void 0 === Hx ? void 0 : Hx.key) === Ax.key && (Tx = ix.current.address) : ix.current = {
        key: Ax.key,
        address: jx
      }, (0, ux.jsxs)("div", {
        className: "GreenvilleTopBar",
        children: [Ax && (0, ux.jsx)(Fh, {
          title: Ax,
          tagRef: Jx,
          job: Nx || "hudJob" !== Ix.kind ? null : Ix,
          home: Nx || "hudHome" !== Ix.kind ? null : Ix,
          sewers: Nx
        }), Tx && (0, ux.jsx)(fh, {
          address: Tx,
          large: !Ax,
          rootRef: Sx
        })]
      })
    }

    function Fh(xx) {
      let {
        title: Hx,
        tagRef: Ox,
        job: rx,
        home: Kx,
        sewers: hx
      } = xx;
      return (0, ux.jsxs)("div", {
        ref: Ox,
        className: fx()("GreenvillePlaceTag", {
          Sewers: hx
        }),
        role: "status",
        children: [null !== Hx.eyebrow && (0, ux.jsx)("span", {
          className: "GreenvillePlaceTagEyebrow",
          children: Hx.eyebrow
        }), (0, ux.jsx)("strong", {
          className: "GreenvillePlaceTagName",
          children: Hx.name
        }), rx && (0, ux.jsx)(uh, {
          job: rx
        }), Kx && (0, ux.jsx)(Gh, {
          home: Kx
        })]
      })
    }

    function uh(xx) {
      let {
        job: Hx
      } = xx;
      const {
        t: Ox
      } = (0, Yx.D)(), {
        level: rx,
        expInto: Kx,
        expNeeded: hx
      } = Hx, cx = 0 === hx;
      return (0, ux.jsxs)("div", {
        className: "GreenvillePlaceTagRow",
        children: [(0, ux.jsx)("span", {
          className: "GreenvillePlaceTagJob",
          "aria-hidden": "true",
          children: (0, ux.jsx)(Px.b, {
            itemName: or[Hx.job],
            amount: 0
          })
        }), (0, ux.jsx)("span", {
          className: "GreenvillePlaceTagLevel",
          children: Ox("greenvilleGame:levelShort", {
            level: rx
          })
        }), (0, ux.jsx)("div", {
          className: "GreenvillePlaceTagBar",
          role: "progressbar",
          "aria-valuemin": 0,
          "aria-valuemax": 100,
          "aria-valuenow": cx ? 100 : Math.round(Kx / hx * 100),
          children: (0, ux.jsx)("div", {
            className: "GreenvillePlaceTagBarFill",
            style: {
              transform: `scaleX(${cx?1:Math.min(1,Kx/hx)})`
            }
          })
        }), !cx && (0, ux.jsxs)("span", {
          className: "GreenvillePlaceTagExp",
          children: [(0, Ex.g)(Kx), "/", (0, Ex.g)(hx)]
        }), cx && (0, ux.jsx)("span", {
          className: "GreenvillePlaceTagMax",
          children: Ox("greenvilleGame:levelMax")
        }), null !== Hx.status && (0, ux.jsx)(dh, {
          status: Hx.status
        })]
      })
    }

    function dh(xx) {
      let {
        status: Hx
      } = xx;
      const {
        t: Ox
      } = (0, Yx.D)();
      switch (Hx.kind) {
        case "hudTier":
          return (0, ux.jsxs)("span", {
            className: fx()("GreenvillePlaceChip", {
              Locked: Hx.locked
            }),
            children: [Hx.locked && (0, ux.jsx)(hH.e, {
              name: "lock"
            }), Ox(`greenvilleGame:${Hx.tierKey}`)]
          });
        case "hudBay":
          return (0, ux.jsxs)("span", {
            className: "GreenvillePlaceChip",
            children: [Ox("greenvilleGame:demolitionBayObject", {
              material: Ox(`greenvilleGame:${Hx.materialKey}`),
              object: Ox(`greenvilleGame:${Hx.objectKey}`)
            }), (0, ux.jsx)("span", {
              className: "GreenvillePlaceChipBar",
              children: (0, ux.jsx)("span", {
                className: "GreenvillePlaceChipBarFill",
                style: {
                  transform: `scaleX(${Hx.percent/100})`
                }
              })
            })]
          });
        case "hudBayEmpty":
          return (0, ux.jsx)("span", {
            className: "GreenvillePlaceChip",
            children: Ox("greenvilleGame:demolitionYardIncoming")
          });
        case "hudFarmTier":
          return (0, ux.jsx)("span", {
            className: "GreenvillePlaceChip Golden",
            children: Ox("greenvilleGame:farmGoldenChance", {
              percent: Hx.goldenPercent
            })
          })
      }
    }

    function Gh(xx) {
      let {
        home: Hx
      } = xx;
      const {
        t: Ox
      } = (0, Yx.D)();
      return Hx.pvp || Hx.parkour || !Hx.visitorsAllowed ? (0, ux.jsxs)("div", {
        className: "GreenvillePlaceTagRow GreenvillePlaceTagChips",
        children: [Hx.pvp && (0, ux.jsx)("span", {
          className: "GreenvillePlaceChip Danger",
          children: Ox("greenvilleGame:houseChipPvp")
        }), Hx.parkour && (0, ux.jsx)("span", {
          className: "GreenvillePlaceChip",
          children: Ox("greenvilleGame:houseChipParkour")
        }), !Hx.visitorsAllowed && (0, ux.jsxs)("span", {
          className: "GreenvillePlaceChip Locked",
          children: [(0, ux.jsx)(hH.e, {
            name: "lock"
          }), Ox("greenvilleGame:houseChipVisitorsOff")]
        })]
      }) : null
    }
    const bh = "greenvilleTutorialView",
      Mh = "target",
      Qh = "home",
      mh = `${Jx}go`,
      sh = {
        card: null,
        picker: null,
        homeMarker: !1
      };

    function nh(xx) {
      return null === xx ? "" : "jobs" === xx.kind ? xx.kind : `${xx.owner}|${xx.lineKey}|${xx.action}`
    }
    class lh {
      constructor(xx, Hx, Ox, rx, Kx, hx) {
        this.markers = xx, this.ao = Hx, this.send = Ox, this.pacer = rx, this.celebrate = Kx, this.nav = hx, this.view = sh, this.picks = void 0, this.waiting = [], this.pressed = new Map, this.moveInTimer = null, this.flushing = !1, this.unsubscribePacer = void 0, this.go = () => {
          this.press(mh)
        }, this.goTo = xx => {
          this.waiting = this.waiting.filter((xx => {
            let {
              command: Hx
            } = xx;
            return !Hx.startsWith(`${mh} `)
          })), this.press(`${mh} ${xx}`)
        }, this.skip = xx => {
          this.press(`${Jx}skip ${xx}`)
        }, this.EX = xx => {
          const Hx = this.view.picker;
          null === Hx || Hx.movingIn || xx === this.picks.getLatest() || (this.picks.pushLatest(xx), this.set({
            ...this.view,
            picker: {
              ...Hx,
              selected: this.picks.getLatest()
            }
          }))
        }, this.moveIn = () => {
          const xx = this.view.picker;
          null === xx || xx.movingIn || (this.queue({
            command: `${Jx}movein`,
            picker: !0
          }), this.moveInTimer = setTimeout(this.onMoveInTimedOut, 15e3), this.set({
            ...this.view,
            picker: {
              ...xx,
              movingIn: !0
            }
          }))
        }, this.showLatestPick = () => {
          const xx = this.view.picker;
          null !== xx && this.set({
            ...this.view,
            picker: {
              ...xx,
              selected: this.picks.getLatest()
            }
          })
        }, this.onMoveInTimedOut = () => {
          this.moveInTimer = null;
          const xx = this.view.picker;
          null !== xx && void 0 !== xx && xx.movingIn && (console.warn("Greenville: the server never closed the house picker after Move in"), this.dropPickerPresses(), this.set({
            ...this.view,
            picker: {
              ...xx,
              selected: this.picks.getLatest(),
              movingIn: !1
            }
          }))
        }, this.flush = () => {
          if (!this.flushing) {
            for (this.flushing = !0; this.waiting.length > 0 && this.pacer.tryStart();) this.send(this.waiting.shift().command);
            this.flushing = !1
          }
        }, this.picks = new xH("", rx, (xx => {
          Ox(`${Jx}try ${xx}`)
        }), this.showLatestPick), this.unsubscribePacer = rx.subscribe(this.flush)
      }
      getView() {
        return this.view
      }
      ko(xx) {
        switch (xx[0]) {
          case "tutCard": {
            const [, Hx, Ox, rx, Kx, hx, cx, Jx, tx] = xx;
            this.setCard({
              kind: "step",
              owner: Hx,
              lineKey: Ox,
              byDevice: rx,
              count: Kx,
              goal: hx,
              action: cx,
              target: Jx && {
                x: Jx[0],
                y: Jx[1],
                z: Jx[2],
                labelKey: Jx[3]
              },
              skippable: tx
            });
            break
          }
          case "tutJobs":
            this.setCard({
              kind: "jobs",
              places: xx[1]
            });
            break;
          case "tutHidden":
            this.setCard(null);
            break;
          case "tutPicker": {
            var Hx;
            const [, Ox, rx, Kx] = xx, hx = this.view.picker;
            Kx && this.picks.takeAnswer(), this.picks.confirm(rx), this.set({
              ...this.view,
              picker: {
                houses: Ox.map((xx => {
                  let [Hx, Ox, rx] = xx;
                  return {
                    schemName: Hx,
                    icon: Ox,
                    titleKey: rx
                  }
                })),
                selected: this.picks.getLatest(),
                movingIn: null !== (Hx = null === hx || void 0 === hx ? void 0 : hx.movingIn) && void 0 !== Hx && Hx
              }
            });
            break
          }
          case "tutPickerClosed":
            this.dropPickerPresses(), this.set({
              ...this.view,
              picker: null
            });
            break;
          case "tutCelebrate":
            this.celebrate(xx[1], xx[2]);
            break;
          case "tutHomeMarker":
            this.set({
              ...this.view,
              homeMarker: xx[1]
            })
        }
      }
      getTarget() {
        const xx = this.view.card;
        return "step" === (null === xx || void 0 === xx ? void 0 : xx.kind) ? xx.target : null
      }
      getShownHome() {
        if (!this.view.homeMarker) return null;
        const xx = this.nav.getHomeGate(),
          Hx = this.getTarget();
        return null === xx || Hx && Math.hypot(Hx.x - xx[0], Hx.z - xx[1]) < 12 ? null : xx
      }
      frame(xx, Hx) {
        if (this.markers.setRender(xx), !this.markers.hasMarkers()) return;
        const Ox = this.getTarget();
        Ox && this.markers.update(Mh, Ox.x, Ox.y + 1, Ox.z, Hx);
        const rx = Hx && this.getShownHome();
        rx && this.markers.update(Qh, rx[0], 2, rx[1], Hx)
      }
      dispose() {
        this.dropPickerPresses(), this.forgetPresses(), this.waiting = [], this.unsubscribePacer(), this.markers.dispose()
      }
      setCard(xx) {
        nh(xx) !== nh(this.view.card) && (this.forgetPresses(), this.waiting = this.waiting.filter((xx => {
          let {
            picker: Hx
          } = xx;
          return Hx
        }))), this.set({
          ...this.view,
          card: xx
        });
        const Hx = this.getTarget();
        this.nav.setGoal(Hx && {
          x: Hx.x,
          z: Hx.z
        })
      }
      set(xx) {
        this.view = xx, this.ao(xx)
      }
      press(xx) {
        const Hx = this.waiting.some((Hx => Hx.command === xx));
        this.pressed.has(xx) || Hx || (this.pressed.set(xx, setTimeout((() => {
          this.pressed.delete(xx)
        }), 3e3)), this.queue({
          command: xx,
          picker: !1
        }))
      }
      forgetPresses() {
        for (const xx of this.pressed.values()) clearTimeout(xx);
        this.pressed.clear()
      }
      queue(xx) {
        this.waiting.push(xx), this.flush()
      }
      dropPickerPresses() {
        this.picks.clear(), this.waiting = this.waiting.filter((xx => {
          let {
            picker: Hx
          } = xx;
          return !Hx
        })), null !== this.moveInTimer && (clearTimeout(this.moveInTimer), this.moveInTimer = null)
      }
    }
    const eh = "GreenvilleHousePickerTitle";

    function ph() {}

    function Eh(xx) {
      let {
        controller: Hx
      } = xx;
      (0, zx.i)(bh, null);
      const Ox = Hx.getView().picker;
      return (0, ux.jsx)(DH.e, {
        show: null !== Ox,
        forcePointerUnlock: null !== Ox,
        close: ph,
        globallyUniqueKey: "greenvilleHousePicker",
        escDoesExit: !1,
        closeOnPressBackground: !1,
        padBackCloses: !1,
        doGameplayStartStopOnShow: !0,
        cameraKeeper: !0,
        ignorePressesAsShown: !0,
        className: "GreenvilleHousePickerOverlay",
        children: null !== Ox && (0, ux.jsx)(Rh, {
          picker: Ox,
          controller: Hx
        })
      })
    }

    function Rh(xx) {
      let {
        picker: Hx,
        controller: Ox
      } = xx;
      const {
        t: rx
      } = (0, Yx.D)();
      return (0, ux.jsxs)("section", {
        className: "GreenvilleHousePicker",
        role: "dialog",
        "aria-modal": "true",
        "aria-labelledby": eh,
        children: [(0, ux.jsx)("h2", {
          id: eh,
          className: "GreenvilleHousePickerTitle",
          children: rx("greenvilleGame:tutPickerTitle")
        }), (0, ux.jsx)("div", {
          className: "GreenvilleHousePickerHouses",
          children: Hx.houses.map((xx => {
            let {
              schemName: Kx,
              icon: hx,
              titleKey: cx
            } = xx;
            const Jx = Kx === Hx.selected;
            return (0, ux.jsxs)("button", {
              type: "button",
              className: fx()("GreenvilleHousePickerHouse", {
                Selected: Jx
              }),
              "aria-pressed": Jx,
              disabled: Hx.movingIn,
              "data-pad-default-focus": Jx || void 0,
              onClick: () => {
                Ox.EX(Kx)
              },
              children: [(0, ux.jsx)("img", {
                src: `/textures/games/greenville/${hx}`,
                alt: "",
                draggable: !1
              }), (0, ux.jsx)("span", {
                className: "GreenvilleHousePickerHouseName",
                children: rx(`greenvilleGame:${cx}`)
              })]
            }, Kx)
          }))
        }), (0, ux.jsx)(cH.l, {
          className: "GreenvilleHousePickerMoveIn",
          loading: Hx.movingIn,
          onClick: Ox.moveIn,
          children: rx("greenvilleGame:tutPickerMoveIn")
        })]
      })
    }
    var Uh = Ox(40834);
    const qh = {
      farm: "farming",
      lumberMill: "woodcutting",
      quarry: "mining",
      marketStreet: "market",
      demolitionYard: "demolition"
    };

    function Lh(xx) {
      let {
        controller: Hx,
        hud: Ox
      } = xx;
      (0, zx.i)(bh, null);
      const rx = Hx.getView().card;
      return (0, ux.jsxs)(ux.Fragment, {
        children: ["step" === (null === rx || void 0 === rx ? void 0 : rx.kind) && (0, ux.jsx)(Vh, {
          card: rx,
          controller: Hx,
          hud: Ox
        }), "jobs" === (null === rx || void 0 === rx ? void 0 : rx.kind) && (0, ux.jsx)(wh, {
          card: rx,
          controller: Hx
        })]
      })
    }

    function Vh(xx) {
      let {
        card: Hx,
        controller: Ox,
        hud: rx
      } = xx;
      const {
        t: Kx
      } = (0, Yx.D)(), {
        isTouchScreen: hx
      } = (0, Tx.k)(["isTouchScreen"]);
      (0, zx.i)(BO, null);
      const cx = rx.getPlace(),
        Jx = "hudJob" === (null === cx || void 0 === cx ? void 0 : cx.kind) && "quarry" === cx.place,
        tx = Kx(`greenvilleGame:${Hx.lineKey}${Hx.byDevice&&hx?"Touch":""}`, {
          count: (0, Ex.g)(Hx.count),
          goal: (0, Ex.g)(Hx.goal),
          target: Hx.target && Kx(Hx.target.labelKey)
        }),
        Sx = Hx.goal > 0,
        Dx = "go" === Hx.action && (0, ux.jsxs)(cH.l, {
          className: "GreenvilleTutorialCardGo",
          touchPressOn: "pointerup",
          onClick: Ox.go,
          children: [Kx("greenvilleGame:tutGo"), !hx && !Jx && (0, ux.jsx)(CK.e, {
            className: "GreenvilleTutorialCardKey",
            noaAction: "SpecialAction2",
            padHidesKey: !0
          })]
        });
      return (0, ux.jsxs)(Zh, {
        heading: (0, ux.jsxs)(ux.Fragment, {
          children: [(0, ux.jsx)("span", {
            className: "GreenvilleTutorialCardLine",
            children: tx
          }), Sx && (0, ux.jsxs)("span", {
            className: "GreenvilleTutorialCardCount",
            children: [(0, Ex.g)(Math.min(Hx.count, Hx.goal)), "/", (0, Ex.g)(Hx.goal)]
          })]
        }),
        compactAction: Dx,
        children: [Sx && (0, ux.jsx)("div", {
          className: "GreenvilleTutorialCardBar",
          "aria-hidden": "true",
          children: (0, ux.jsx)("span", {
            style: {
              width: `${Math.min(100,100*Hx.count/Hx.goal)}%`
            }
          })
        }), (Dx || Hx.skippable) && (0, ux.jsxs)("div", {
          className: "GreenvilleTutorialCardActions",
          children: [Dx, Hx.skippable && (0, ux.jsx)(Bh, {
            owner: Hx.owner,
            controller: Ox
          })]
        })]
      })
    }

    function wh(xx) {
      let {
        card: Hx,
        controller: Ox
      } = xx;
      const {
        t: rx
      } = (0, Yx.D)();
      return (0, ux.jsxs)(Zh, {
        heading: (0, ux.jsx)("span", {
          className: "GreenvilleTutorialCardLine",
          children: rx("greenvilleGame:tutJobsTitle")
        }),
        children: [(0, ux.jsx)("ul", {
          className: "GreenvilleTutorialCardJobs",
          children: Hx.places.map((xx => (0, ux.jsxs)("li", {
            className: "GreenvilleTutorialCardJob",
            children: [(0, ux.jsx)("span", {
              className: "GreenvilleTutorialCardJobIcon",
              "aria-hidden": "true",
              children: (0, ux.jsx)(Px.b, {
                itemName: or[qh[xx]],
                amount: 0
              })
            }), (0, ux.jsx)("span", {
              className: "GreenvilleTutorialCardJobName",
              children: Xr(rx, xx)
            }), (0, ux.jsx)(cH.l, {
              className: "GreenvilleTutorialCardGo",
              touchPressOn: "pointerup",
              onClick: () => {
                Ox.goTo(xx)
              },
              children: rx("greenvilleGame:tutGo")
            })]
          }, xx)))
        }), (0, ux.jsx)("div", {
          className: "GreenvilleTutorialCardActions",
          children: (0, ux.jsx)(Bh, {
            owner: "guide",
            controller: Ox
          })
        })]
      })
    }

    function Bh(xx) {
      let {
        owner: Hx,
        controller: Ox
      } = xx;
      const {
        t: rx
      } = (0, Yx.D)();
      return (0, ux.jsx)(cH.h, {
        className: "GreenvilleTutorialCardSkip",
        touchPressOn: "pointerup",
        onClick: () => {
          Ox.skip(Hx)
        },
        children: rx("guide" === Hx ? "greenvilleGame:tutSkip" : "greenvilleGame:tutKnowThis")
      })
    }

    function Zh(xx) {
      let {
        heading: Hx,
        compactAction: Ox,
        children: rx
      } = xx;
      const Kx = (0, Uh.e)(),
        [hx, cx] = (0, tx.useState)(!1),
        Jx = Kx && !hx;
      return (0, ux.jsxs)("div", {
        className: fx()("GreenvilleTrackerCard GreenvilleTutorialCard", {
          Compact: Jx
        }),
        children: [(0, ux.jsxs)("div", {
          className: "GreenvilleTutorialCardHead",
          children: [Kx && (0, ux.jsxs)("button", {
            type: "button",
            className: "GreenvilleTutorialCardToggle",
            "aria-expanded": hx,
            ...(0, kK.d)((() => {
              cx(!hx)
            }), "pointerup"),
            children: [Hx, (0, ux.jsx)("span", {
              className: "GreenvilleTutorialCardChevron",
              "aria-hidden": "true",
              children: hx ? "\u25b4" : "\u25be"
            })]
          }), !Kx && Hx, Jx && Ox]
        }), !Jx && rx]
      })
    }

    function gh(xx) {
      let {
        controller: Hx
      } = xx;
      (0, zx.i)(bh, null), (0, zx.i)(WK, null);
      const {
        isTouchScreen: Ox
      } = (0, Tx.k)(["isTouchScreen"]), {
        t: rx
      } = (0, Yx.D)(), Kx = Hx.getTarget(), hx = Hx.getShownHome();
      return null === Kx && null === hx ? null : (0, ux.jsxs)("div", {
        className: "GreenvilleMarketWaypoints",
        children: [null !== Kx && (0, ux.jsx)(qr, {
          bind: Hx.markers.bindMarker(Mh),
          house: !0,
          label: rx(Kx.labelKey),
          extra: Ox && (0, ux.jsx)(hH.e, {
            name: "hand-back-point-up",
            className: "SmallTextBold TouchTutorialIcon GreenvilleTutorialHand"
          }),
          children: (0, ux.jsx)(hH.e, {
            name: "flag"
          })
        }), null !== hx && (0, ux.jsx)(qr, {
          bind: Hx.markers.bindMarker(Qh),
          house: !0,
          label: rx("greenvilleGame:tutMarkHome"),
          children: (0, ux.jsx)(hH.e, {
            name: "house"
          })
        })]
      })
    }
    const Ch = function(xx, Hx, Ox, Kx) {
      let hx, {
        localPlayerId: cx
      } = Kx;
      const Jx = new Nx((xx => {
          Sx.j.ao(jx, xx)
        })),
        Ax = new ar((xx => {
          Sx.j.ao(Tr, xx)
        })),
        fx = {
          onGain: () => {
            hx.playSound(cx, "rpgHandleCoins1", .5, .9 + .3 * Math.random())
          },
          onCoinLanded: (xx, Hx) => {
            hx.playSound(cx, "pickUp", .3, 1 + .5 * xx / Math.max(1, Hx - 1))
          }
        },
        Tx = [],
        ax = {
          open: xx => {
            for (const Hx of Tx) Hx !== xx && Hx.onMenuClosed();
            (0, Xx.z)()
          },
          close: Xx.k,
          dismiss: Xx.m
        },
        Px = new Dx.d,
        zx = new hO((xx => {
          Sx.j.ao(rO, xx)
        }), ax, (xx => {
          hx.sendCommand(null === xx ? rx : `${rx} ${xx}`)
        }), Px),
        Wx = new KH((xx => {
          Sx.j.ao(OH, xx)
        }), ax, (xx => {
          hx.sendCommand(`demolition pick ${xx}`)
        }), Px),
        Yx = new FH((xx => {
          Sx.j.ao(WH, xx)
        }), ax, (xx => {
          hx.sendCommand(`garage pick ${xx}`)
        }), Px),
        Fx = new br((xx => {
          Sx.j.ao(dr, xx)
        })),
        ux = new gO((xx => {
          Sx.j.ao(BO, xx)
        }), (xx => {
          Sx.j.ao(ZO, xx)
        })),
        dx = new uK(function(xx) {
          return "profIsland" === xx ? Oh : Hh
        }(Ox), (xx => {
          Sx.j.ao(zK, xx)
        }), (xx => {
          Sx.j.ao(WK, xx)
        }), (xx => {
          Sx.j.ao(YK, xx)
        })),
        Gx = new gr((xx => {
          Sx.j.ao(Br, xx)
        }), ax, dx);
      let bx = null,
        Mx = null;
      const Qx = new lH((xx => {
          Sx.j.ao(sH, xx)
        }), (xx => {
          Sx.j.ao(nH, xx)
        }), ax, (xx => {
          hx.sendCommand(xx)
        }), Px),
        mx = new YO((xx => {
          Sx.j.ao(PO, xx)
        }), (xx => {
          Sx.j.ao(zO, xx)
        }), ax, (xx => {
          hx.sendCommand(xx)
        }), Px),
        nx = new oh((xx => {
          Sx.j.ao(Sh, xx)
        }), ax, ((xx, Hx) => {
          hx.sendCommand(`smuggle ${xx} ${Hx}`)
        }), Px, (() => {
          (0, ox.d)(hx, cx)
        }));
      Tx.push(zx, Wx, Yx, Qx, mx, nx, Gx);
      let lx = null,
        ex = null,
        px = null;
      return {
        onCreate: xx => {
          hx = xx, dx.start(xx), bx = new wr(Fx), Mx = new lh(new Ix.c(Vr, "greenvilleGame:marketDistance"), (xx => {
            Sx.j.ao(bh, xx)
          }), (Hx => {
            xx.sendCommand(Hx)
          }), Px, Ax.celebrate, dx), lx = (0, Xx.L)((0, tx.createElement)(tx.Fragment, null, (0, tx.createElement)(sx, {
            controller: Jx
          }), (0, tx.createElement)(Yr, {
            controller: Ax
          }), (0, tx.createElement)(Rr, {
            market: Fx,
            markers: bx
          }), (0, tx.createElement)(gh, {
            controller: Mx
          }), (0, tx.createElement)(Eh, {
            controller: Mx
          }), (0, tx.createElement)(mr, {
            controller: Fx
          }), (0, tx.createElement)(Yh, {
            controller: ux,
            nav: dx
          }), (0, tx.createElement)(hh, {
            controller: ux
          }), (0, tx.createElement)(Ir, {
            controller: ux
          }, (0, tx.createElement)(Lh, {
            controller: Mx,
            hud: ux
          }), (0, tx.createElement)(Cx, {
            sounds: fx
          }), (0, tx.createElement)(yK, {
            controller: dx,
            onOpen: Gx.open
          }), (0, tx.createElement)(wO, {
            controller: mx
          }), (0, tx.createElement)(nr, {
            controller: Fx
          }), (0, tx.createElement)(OO, {
            controller: Qx
          })), (0, tx.createElement)(Jh, {
            controller: ux
          })), {
            content: (0, tx.createElement)(tx.Fragment, null, (0, tx.createElement)(SO, {
              controller: zx
            }), (0, tx.createElement)(zH, {
              controller: Wx
            }), (0, tx.createElement)(GH, {
              controller: Yx
            }), (0, tx.createElement)(HO, {
              controller: Qx
            }), (0, tx.createElement)(LO, {
              controller: mx
            }), (0, tx.createElement)(Ih, {
              controller: nx
            }), (0, tx.createElement)(ZK, {
              controller: Gx,
              nav: dx
            })),
            onClose: () => {
              for (const xx of Tx) xx.onMenuClosed()
            }
          }), ex = (0, Xx.F)(Gx.open), px = (0, ix.v)({
            id: "greenvilleMap",
            labelKey: "greenvilleGame:map",
            icon: {
              kind: "item",
              name: "Compass"
            },
            panel: !0,
            onClick: Gx.open
          })
        },
        onClose: () => {
          lx(), ex(), px(), dx.dispose(), zx.dropPresses(), Wx.dropPresses(), Yx.dropPresses(), bx.waypoints.dispose(), Qx.dropPresses(), mx.dropPresses(), Mx.dispose(), nx.dropPresses(), Px.dispose()
        },
        onAfterRender: (xx, Hx) => {
          const Ox = hx.getPositionView(cx);
          bx.frame(Hx, Ox), Mx.frame(Hx, Ox), dx.frame(Hx, Ox, hx.isLocalPlayerInVehicle())
        },
        onReceivedMessageFromServer: (xx, Hx) => {
          "greenvilleBackpack" === xx ? Jx.ko(Hx) : "greenvilleOreBuyer" === xx ? zx.ko(Hx) : "greenvilleLumberMill" === xx ? Qx.ko(Hx) : "greenvilleDemolition" === xx ? Wx.ko(Hx) : "greenvilleGarage" === xx ? Yx.ko(Hx) : "greenvilleFarmBoard" === xx ? mx.ko(Hx) : "greenvilleSmuggler" === xx ? nx.ko(Hx) : "greenvilleMarket" === xx ? Fx.ko(Hx) : "greenvilleHud" === xx ? ux.ko(Hx) : "greenvilleLevelUp" === xx ? Ax.ko(Hx) : "greenvillePlots" === xx ? dx.ko(Hx) : "greenvilleMapMarkers" === xx ? dx.receiveMarkers(Hx) : "greenvilleTutorial" === xx && Mx.ko(Hx)
        }
      }
    }
  },
  41874: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      e: () => Jx,
      h: () => cx
    });
    var rx = Ox(10785);
    const Kx = {
        Water: [63, 118, 228],
        Lava: [232, 110, 30]
      },
      hx = [150, 150, 150],
      cx = -2147483648;
    class Jx {
      constructor(xx) {
        this.averages = xx, this.byId = new Map
      }
      get(xx) {
        var Hx, Ox, cx, Jx, tx;
        const Sx = this.byId.get(xx);
        if (void 0 !== Sx) return Sx;
        const Dx = null !== (Hx = null === (Ox = rx.i[xx]) || void 0 === Ox ? void 0 : Ox.name) && void 0 !== Hx ? Hx : "",
          ox = Dx.split("|")[0],
          ix = null !== (cx = this.averages[Dx]) && void 0 !== cx ? cx : this.averages[ox],
          Xx = null !== (Jx = null !== (tx = null === ix || void 0 === ix ? void 0 : ix[0]) && void 0 !== tx ? tx : Kx[ox]) && void 0 !== Jx ? Jx : 0 === (null === ix || void 0 === ix ? void 0 : ix.length) ? null : hx;
        return this.byId.set(xx, Xx), Xx
      }
      getDrawnIds() {
        const xx = new Uint8Array(65536);
        for (let Hx = 1; Hx < 65536; Hx++) void 0 !== rx.i[Hx] && null !== this.get(Hx) && (xx[Hx] = 1);
        return xx
      }
      drawPixel(xx, Hx, Ox, rx, Kx, hx) {
        const Jx = function(xx, Hx, Ox) {
            const rx = xx - Hx + (xx - Ox);
            return Math.max(.65, Math.min(1.2, .97 + .055 * rx))
          }(rx, Kx === cx ? rx : Kx, hx === cx ? rx : hx),
          tx = this.get(Ox);
        xx[Hx] = tx[0] * Jx, xx[Hx + 1] = tx[1] * Jx, xx[Hx + 2] = tx[2] * Jx, xx[Hx + 3] = 255
      }
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);