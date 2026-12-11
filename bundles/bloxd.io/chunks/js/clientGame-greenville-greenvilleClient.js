export const id = 23;
export const ids = [23];
export const modules = {
  37529: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      e: () => rx,
      f: () => Bx,
      i: () => vx
    });
    var Kx = Hx(76);
    const rx = new class {
      constructor() {
        this.inFlight = new Map, this.landings = new Map, this.listeners = new Set
      }
      getInFlight(xx) {
        var Ex;
        return null !== (Ex = this.inFlight.get(xx)) && void 0 !== Ex ? Ex : 0
      }
      setInFlight(xx, Ex) {
        this.getInFlight(xx) !== Ex && (this.inFlight.set(xx, Ex), this.notify())
      }
      subscribe(xx) {
        return this.listeners.add(xx), () => {
          this.listeners.delete(xx)
        }
      }
      getLanding(xx) {
        var Ex, Hx;
        return null !== (Ex = null === (Hx = this.landings.get(xx)) || void 0 === Hx ? void 0 : Hx.at(-1)) && void 0 !== Ex ? Ex : null
      }
      hasLanding(xx, Ex) {
        var Hx, Kx;
        return null !== (Hx = null === (Kx = this.landings.get(xx)) || void 0 === Kx ? void 0 : Kx.includes(Ex)) && void 0 !== Hx && Hx
      }
      addLanding(xx, Ex) {
        var Hx;
        const Kx = null !== (Hx = this.landings.get(xx)) && void 0 !== Hx ? Hx : [];
        return this.landings.set(xx, [...Kx, Ex]), this.notify(), () => {
          this.landings.set(xx, this.landings.get(xx).filter((xx => xx !== Ex))), this.notify()
        }
      }
      notify() {
        for (const xx of this.listeners) xx()
      }
    };

    function vx(xx, Ex) {
      const [Hx, vx] = (0, Kx.useState)((() => rx.getInFlight(xx)));
      return (0, Kx.useLayoutEffect)((() => {
        const Ex = () => {
          vx(rx.getInFlight(xx))
        };
        return Ex(), rx.subscribe(Ex)
      }), [xx]), Math.max(0, Ex - Hx)
    }

    function Bx(xx, Ex) {
      let Hx = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
      (0, Kx.useLayoutEffect)((() => {
        if (Hx) return rx.addLanding(xx, Ex.current)
      }), [xx, Ex, Hx])
    }
  },
  40751: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      d: () => rx
    });
    const Kx = [{
      maxDist: 30,
      timeBetweenSoftChecks: 1e3,
      softUpdateDist: 2,
      hardUpdateDist: 10
    }, {
      maxDist: 200,
      timeBetweenSoftChecks: 2e3,
      softUpdateDist: 5,
      hardUpdateDist: 20
    }, {
      maxDist: 1 / 0,
      timeBetweenSoftChecks: 5e3,
      softUpdateDist: 30,
      hardUpdateDist: 100
    }];

    function rx(xx, Ex, Hx) {
      const rx = Math.abs(xx - Ex),
        vx = Date.now() - Hx;
      for (const Bx of Kx)
        if (xx < Bx.maxDist) return rx >= Bx.hardUpdateDist || vx > Bx.timeBetweenSoftChecks && rx >= Bx.softUpdateDist;
      return !1
    }
  },
  41332: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      e: () => rx
    });
    var Kx = Hx(41335);
    async function rx() {
      const {
        averageColors: xx
      } = await Hx.e(10).then((() => Hx(37714)));
      return new Kx.b(xx)
    }
  },
  64506: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      b: () => fx
    });
    var Kx = Hx(40751),
      rx = Hx(1391),
      vx = Hx(1435),
      Bx = Hx(64284),
      ox = Hx(64514);
    class fx {
      constructor(xx, Ex) {
        var Hx;
        this.classes = xx, this.distanceKey = Ex, this.markers = new Map, this.refs = new Map, this.viewport = {
          width: window.innerWidth,
          height: window.innerHeight
        }, this.render = null, this.hP = !1, this.pG = () => {
          this.viewport = {
            width: window.innerWidth,
            height: window.innerHeight
          }
        }, window.addEventListener("resize", this.pG), null === (Hx = window.visualViewport) || void 0 === Hx || Hx.addEventListener("resize", this.pG)
      }
      bindMarker(xx) {
        const Ex = this.refs.get(xx);
        if (Ex) return Ex;
        const Hx = Ex => {
          var Kx;
          null === (Kx = this.markers.get(xx)) || void 0 === Kx || Kx.stopObserving(), this.markers.delete(xx), Ex && !this.hP ? (this.markers.set(xx, this.mount(Ex)), this.refs.set(xx, Hx)) : this.refs.delete(xx)
        };
        return this.refs.set(xx, Hx), Hx
      }
      hasMarkers() {
        return this.markers.size > 0
      }
      setRender(xx) {
        this.render = xx
      }
      update(xx, Ex, Hx, Kx, rx) {
        const vx = this.markers.get(xx);
        vx && (vx.target ??= [0, 0, 0], vx.target[0] = Ex, vx.target[1] = Hx, vx.target[2] = Kx, this.place(vx), this.QK(vx, rx && Math.hypot(Ex - rx[0], Hx - rx[1], Kx - rx[2])))
      }
      toggleClass(xx, Ex, Hx) {
        var Kx;
        null === (Kx = this.markers.get(xx)) || void 0 === Kx || Kx.root.classList.toggle(Ex, Hx)
      }
      dispose() {
        var xx;
        this.hP = !0, window.removeEventListener("resize", this.pG), null === (xx = window.visualViewport) || void 0 === xx || xx.removeEventListener("resize", this.pG);
        for (const Ex of this.markers.values()) Ex.stopObserving();
        this.markers.clear(), this.refs.clear(), this.render = null
      }
      place(xx) {
        const {
          render: Ex,
          viewport: Hx
        } = this;
        if (!Ex || !xx.target) return;
        const Kx = (50 - Ex.screenBandPct.y) / 100 * Hx.height,
          rx = {
            x: xx.halfSize.width + 8,
            top: xx.halfSize.height + 8,
            bottom: xx.halfSize.height + xx.labelsBelow + Kx
          },
          vx = Ex.projectWorldPosToViewport(xx.target),
          fx = null !== vx && void 0 !== vx ? vx : Ex.projectWorldPosToScreenPos(xx.target),
          cx = (0, ox.d)({
            x: fx.x,
            y: fx.y,
            text: vx
          }, rx, Hx);
        (0, Bx.b)(xx.root, Math.round(100 * cx.x) / 100, Math.round(100 * cx.y) / 100)
      }
      QK(xx, Ex) {
        if (null === Ex) return void(null !== xx.metres && (xx.metres = null, xx.distance.textContent = ""));
        const Hx = Date.now();
        (null === xx.metres || (0, Kx.d)(Ex, xx.metres, xx.metresShownAt)) && (xx.metres = Math.round(Ex), xx.metresShownAt = Hx, xx.distance.textContent = (0, rx.E)(vx.c.get().getCurrentLanguageCode(), this.distanceKey, {
          distance: String(xx.metres)
        }))
      }
      mount(xx) {
        const Ex = {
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
          Hx = xx.querySelector(`.${this.classes.labels}`),
          Kx = new ResizeObserver((() => {
            Ex.halfSize = {
              width: Math.max(xx.offsetWidth, Hx.offsetWidth) / 2,
              height: xx.offsetHeight / 2
            }, Ex.labelsBelow = Hx.offsetTop + Hx.offsetHeight - xx.offsetHeight, this.place(Ex)
          }));
        return Kx.observe(xx, {
          box: "border-box"
        }), Kx.observe(Hx, {
          box: "border-box"
        }), Ex.stopObserving = () => {
          Kx.disconnect()
        }, Ex
      }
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
  64270: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      b: () => Bx,
      e: () => ox
    });
    var Kx = Hx(468),
      rx = Hx(37493),
      vx = Hx(5728);

    function Bx(xx) {
      const Ex = (0, vx.b)(xx);
      return (0, Kx.Yb)(xx, void 0 === Ex ? void 0 : (0, rx.displayNameOf)(Ex))
    }

    function ox(xx, Ex) {
      return xx(Bx(Ex))
    }
  },
  64525: (xx, Ex, Hx) => {
    Hx.r(Ex), Hx.d(Ex, {
      default: () => iB
    });
    const Kx = ["market", "demolition", "mining", "woodcutting", "farming"];
    var rx = Hx(76),
      vx = Hx(30),
      Bx = Hx(64533),
      ox = Hx(4066),
      fx = Hx(4058),
      cx = Hx(64506),
      Tx = Hx(4631);
    const px = "greenvilleBackpackView";
    class hx {
      constructor(xx, Ex) {
        this.ap = xx, this.onCentredBurst = Ex, this.view = null, this.arrivalToken = 0, this.showToken = 0, this.unloadToken = 0, this.burstTimer = null
      }
      getView() {
        return this.view
      }
      Lp(xx) {
        if ("hide" === xx[0]) this.view = null;
        else if ("show" === xx[0]) {
          var Ex, Hx;
          const [, Kx, rx, vx, Bx] = xx;
          this.view = {
            bag: Kx,
            capacity: rx,
            shardsPerItem: vx,
            pile: Bx.flatMap((xx => {
              let [Ex, Hx] = xx;
              return Array(Hx).fill(Ex)
            })),
            total: Bx.reduce(((xx, Ex) => {
              let [, Hx] = Ex;
              return xx + Hx
            }), 0),
            contents: Bx,
            arrival: null,
            showToken: ++this.showToken,
            unload: null !== (Ex = null === (Hx = this.view) || void 0 === Hx ? void 0 : Hx.unload) && void 0 !== Ex ? Ex : null
          }
        } else {
          if (null === this.view) return void console.warn(`[greenville] backpack ${xx[0]} with no backpack shown`);
          if ("unload" === xx[0]) {
            const Ex = this.view.total >= this.view.capacity && !(0, Tx.b)();
            this.view = {
              ...this.view,
              unload: {
                token: ++this.unloadToken,
                items: xx[1],
                bursting: Ex
              }
            }, Ex && this.startBurst()
          } else {
            var Kx, rx;
            const Ex = xx[1],
              Hx = this.view.contents.find((xx => {
                let [Hx] = xx;
                return Hx === Ex
              })),
              vx = this.view.contents.filter((xx => {
                let [Hx] = xx;
                return Hx !== Ex
              })),
              Bx = null !== (Kx = null === Hx || void 0 === Hx ? void 0 : Hx[1]) && void 0 !== Kx ? Kx : 0,
              ox = null !== (rx = null === Hx || void 0 === Hx ? void 0 : Hx[2]) && void 0 !== rx ? rx : 0;
            "shard" === xx[0] ? this.view = {
              ...this.view,
              contents: [...vx, [Ex, Bx, ox + 1]]
            } : this.view = {
              ...this.view,
              total: this.view.total + 1,
              contents: [...vx, [Ex, Bx + 1, 0]],
              pile: [...this.view.pile, Ex],
              arrival: {
                item: Ex,
                token: ++this.arrivalToken,
                fromShards: ox > 0
              }
            }
          }
        }
        this.ap(this.view)
      }
      dispose() {
        null !== this.burstTimer && (window.clearTimeout(this.burstTimer), this.burstTimer = null)
      }
      startBurst() {
        this.dispose(), this.onCentredBurst(900), this.burstTimer = window.setTimeout((() => {
          var xx;
          this.burstTimer = null;
          const Ex = null === (xx = this.view) || void 0 === xx ? void 0 : xx.unload;
          Ex && (this.view = {
            ...this.view,
            unload: {
              ...Ex,
              bursting: !1
            }
          }, this.ap(this.view))
        }), 900)
      }
    }
    var Px = Hx(1311),
      Zx = Hx.n(Px),
      jx = Hx(40687),
      Yx = Hx(2557),
      Sx = Hx(4921),
      dx = Hx(1766);
    const Gx = Hx.p + "static/media/basketBack.894735b1b96ae0c08f802076fbc78da3.svg";
    const ux = Hx.p + "static/media/basketFront.2576af8c356cd306a74d58a5622f450e.svg";
    var ax = Hx(1482);
    const Rx = {
        rucksack: {
          className: "Rucksack",
          back: "data:image/png;base64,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",
          front: null
        },
        basket: {
          className: "Basket",
          back: Gx,
          front: ux
        }
      },
      tx = [
        [12, 21, -8],
        [37, 21, 5],
        [62, 21, -4],
        [24, 8, 9],
        [50, 8, -6]
      ],
      Ax = (0, rx.forwardRef)((function(xx, Ex) {
        let {
          bag: Hx,
          contents: Kx,
          pile: rx,
          capacity: vx,
          full: Bx,
          children: ox
        } = xx;
        const fx = Rx[Hx];
        return (0, ax.jsxs)("div", {
          ref: Ex,
          className: Zx()("GreenvilleBackpackBag", fx.className, {
            Full: Bx
          }),
          children: [ox, (0, ax.jsx)("img", {
            className: "GreenvilleBackpackArt",
            src: fx.back,
            alt: "",
            draggable: !1
          }), "rucksack" === Hx && (0, ax.jsx)(Qx, {
            contents: Kx,
            capacity: vx
          }), "basket" === Hx && (0, ax.jsx)(nx, {
            pile: rx
          }), null !== fx.front && (0, ax.jsx)("img", {
            className: "GreenvilleBackpackArt",
            src: fx.front,
            alt: "",
            draggable: !1
          })]
        })
      }));

    function bx() {
      for (const {
          back: xx,
          front: Ex
        }
        of Object.values(Rx))
        for (const Hx of null === Ex ? [xx] : [xx, Ex]) {
          const xx = new Image;
          xx.src = Hx, xx.decode().catch((xx => {
            console.error("[greenville] bag art failed to load", Hx, xx)
          }))
        }
    }

    function Qx(xx) {
      let {
        contents: Ex,
        capacity: Hx
      } = xx;
      const Kx = [...Ex].sort(((xx, Ex) => {
        let [Hx] = xx, [Kx] = Ex;
        return Hx.localeCompare(Kx)
      }));
      let rx = 0;
      return (0, ax.jsx)("div", {
        className: "GreenvilleBackpackWindow",
        children: Kx.map((xx => {
          let [Ex, Kx] = xx;
          const vx = Math.min(1 - rx, Kx / Hx),
            Bx = (0, ax.jsx)(wx, {
              item: Ex,
              below: rx,
              share: vx
            }, Ex);
          return rx += vx, Bx
        }))
      })
    }

    function nx(xx) {
      let {
        pile: Ex
      } = xx;
      return (0, ax.jsx)(ax.Fragment, {
        children: Ex.map(((xx, Ex) => {
          const [Hx, Kx, rx] = tx[Ex];
          return (0, ax.jsx)("div", {
            className: "GreenvilleBasketGood",
            style: {
              left: `${Hx}%`,
              top: `${Kx}%`,
              rotate: `${rx}deg`
            },
            children: (0, ax.jsx)(Yx.e, {
              itemName: xx,
              amount: 0
            })
          }, Ex)
        }))
      })
    }
    const wx = (0, rx.memo)((function(xx) {
      let {
        item: Ex,
        below: Hx,
        share: Kx
      } = xx;
      return (0, ax.jsx)("div", {
        className: "GreenvilleBackpackOre",
        style: {
          bottom: `calc(var(--rise) * ${Hx})`,
          height: `calc(var(--rise) * ${Kx} + var(--slant))`
        },
        children: Array.from({
          length: 18
        }, ((xx, Hx) => (0, ax.jsx)("div", {
          className: "GreenvilleBackpackOreTile",
          children: (0, ax.jsx)(Yx.e, {
            itemName: Ex,
            amount: 0
          })
        }, Hx)))
      })
    }));
    var Dx = Hx(89),
      Fx = Hx(25),
      Xx = Hx(2398),
      qx = Hx(1391);
    const gx = [{
      transform: "scale(1)"
    }, {
      transform: "scale(1.18, 0.78)",
      offset: .2
    }, {
      transform: "scale(0.88, 1.22) rotate(-5deg)",
      offset: .45
    }, {
      transform: "scale(1.05, 0.96) rotate(3deg)",
      offset: .7
    }, {
      transform: "scale(1)"
    }];

    function Vx(xx, Ex) {
      const Hx = xx.getBoundingClientRect(),
        Kx = Ex.left + Ex.width / 2 - (Hx.left + Hx.width / 2);
      return xx.animate([{
        transform: `translate(${Kx}px, ${Ex.bottom-Hx.bottom}px) scale(${Ex.width/Hx.width})`
      }, {
        transform: "none"
      }], {
        duration: 480,
        easing: "cubic-bezier(0.34, 1.35, 0.64, 1)"
      })
    }

    function Ix(xx) {
      let {
        view: Ex,
        bursting: Hx,
        leaving: Kx,
        bagRef: vx,
        cornerBag: Bx,
        leftFrom: ox
      } = xx;
      const {
        t: fx
      } = (0, qx.J)(), {
        isTouchScreen: cx
      } = (0, Fx.j)(["isTouchScreen"]), px = (0, rx.useRef)(null), hx = (0, rx.useRef)(Hx).current;
      return (0, rx.useLayoutEffect)((() => {
        const xx = px.current,
          Ex = hx || (0, Tx.b)() ? null : Vx(xx, Bx.current.getBoundingClientRect());
        return () => {
          ox.current = xx.getBoundingClientRect(), null === Ex || void 0 === Ex || Ex.cancel()
        }
      }), [hx, Bx, ox]), (0, rx.useLayoutEffect)((() => {
        if (!Hx || (0, Tx.b)()) return;
        const xx = vx.current.animate(gx, {
          duration: 520,
          easing: "ease-out"
        });
        return () => {
          xx.cancel()
        }
      }), [Hx, vx]), (0, Dx.createPortal)((0, ax.jsxs)("div", {
        className: Zx()("GreenvilleBackpackSpotlight", {
          Basket: "basket" === Ex.bag,
          Bursting: Hx,
          Leaving: Kx
        }),
        role: "status",
        children: [(0, ax.jsx)("span", {
          className: "GreenvilleBackpackSpotlightTitle FullyFancyText",
          children: fx("basket" === Ex.bag ? "greenvilleGame:basketFull" : "greenvilleGame:backpackFull")
        }), (0, ax.jsxs)("div", {
          className: "GreenvilleBackpackSpotlightStage",
          children: [(0, ax.jsx)("div", {
            className: "GreenvilleBackpackSpotlightGlow"
          }), (0, ax.jsx)("div", {
            className: "GreenvilleBackpackSpotlightRing"
          }), (0, ax.jsx)("div", {
            ref: px,
            className: "GreenvilleBackpackSpotlightMover",
            children: (0, ax.jsx)(Ax, {
              ref: vx,
              bag: Ex.bag,
              contents: Ex.contents,
              pile: Ex.pile,
              capacity: Ex.capacity,
              full: !Hx
            })
          })]
        }), (0, ax.jsxs)("div", {
          className: "GreenvilleBackpackSpotlightPrompt SmallTextBold",
          children: ["basket" === Ex.bag && fx("greenvilleGame:basketReturnClerk"), "rucksack" === Ex.bag && cx && fx("greenvilleGame:backpackReturnSurfaceTouch"), "rucksack" === Ex.bag && !cx && (0, ax.jsxs)(ax.Fragment, {
            children: [(0, ax.jsx)(Xx.c, {
              noaAction: "SpecialAction2"
            }), fx("greenvilleGame:backpackReturnSurface")]
          })]
        })]
      }), document.body)
    }
    var lx = Hx(2437),
      yx = Hx(64541);
    const Ux = [{
      transform: "scale(1.3)"
    }, {
      transform: "scale(1)"
    }];
    let kx = 1;

    function Mx(xx) {
      let {
        x: Ex,
        y: Hx
      } = xx;
      return {
        x: Math.min(Math.max(Ex, 32), window.innerWidth - 32),
        y: Math.min(Math.max(Hx, 32), window.innerHeight - 32)
      }
    }

    function Jx(xx) {
      let {
        unload: Ex,
        from: Hx
      } = xx;
      const Kx = (0, Sx.b)(),
        [vx, Bx] = (0, rx.useState)([]),
        [ox, fx] = (0, rx.useState)([]),
        cx = (0, rx.useRef)(null),
        px = (0, rx.useRef)(null === Ex || void 0 === Ex ? void 0 : Ex.token);
      (0, rx.useLayoutEffect)((() => {
        if (null !== Ex && Ex.token !== px.current && (px.current = Ex.token, !Kx && !(0, Tx.b)())) {
          const xx = function(xx, Ex) {
            const Hx = Math.max(1, Math.min(4, Math.floor(14 / xx.items.length))),
              Kx = [];
            for (const [vx, Bx] of xx.items) {
              const xx = Math.min(Bx, Hx);
              for (let Ex = 0; Ex < xx; Ex++) Kx.push({
                item: vx,
                gain: Ex === xx - 1 ? Bx : null
              })
            }
            const rx = {
              x: Ex.left + Ex.width / 2,
              y: Ex.top + .55 * Ex.height
            };
            return Kx.map(((xx, Hx) => {
              let {
                item: vx,
                gain: Bx
              } = xx;
              const ox = (240 * (Hx + .5) / Kx.length - 210 + 16 * (Math.random() - .5)) * Math.PI / 180,
                fx = Ex.height * (.6 + .35 * Math.random());
              return {
                id: kx++,
                item: vx,
                order: Hx,
                from: rx,
                burstTo: Mx({
                  x: rx.x + Math.cos(ox) * fx,
                  y: rx.y + Math.sin(ox) * fx
                }),
                spinDeg: 540 * (Math.random() - .5),
                gain: Bx
              }
            }))
          }(Ex, Hx.current.getBoundingClientRect());
          Bx((Ex => [...Ex, ...xx]))
        }
      }), [Ex]), (0, rx.useEffect)((() => () => {
        var xx;
        null === (xx = cx.current) || void 0 === xx || xx.cancel()
      }), []);
      const hx = (0, rx.useCallback)(((xx, Ex) => {
          var Hx;
          null !== Ex && void 0 !== Ex && Ex.slot && (null === (Hx = cx.current) || void 0 === Hx || Hx.cancel(), cx.current = Ex.element.animate(Ux, {
            duration: 200,
            easing: "ease-out"
          }));
          if (null !== Ex && null !== xx.gain) {
            const Hx = Ex.element.getBoundingClientRect(),
              Kx = {
                id: xx.id,
                item: xx.item,
                count: xx.gain,
                at: {
                  x: Hx.left + Hx.width / 2,
                  y: Hx.top
                }
              };
            fx((xx => [...xx, Kx]))
          }
          Bx((Ex => Ex.filter((Ex => Ex.id !== xx.id))))
        }), []),
        Px = (0, rx.useCallback)((xx => {
          fx((Ex => Ex.filter((Ex => Ex.id !== xx))))
        }), []);
      return (0, Dx.createPortal)((0, ax.jsxs)(ax.Fragment, {
        children: [vx.map((xx => (0, ax.jsx)(mx, {
          flight: xx,
          onLanded: hx
        }, xx.id))), ox.map((xx => (0, ax.jsxs)("div", {
          className: "GreenvilleBackpackGain SmallTextBold",
          style: {
            left: xx.at.x,
            top: xx.at.y
          },
          onAnimationEnd: () => {
            Px(xx.id)
          },
          children: ["+", xx.count, (0, ax.jsx)("div", {
            className: "GreenvilleBackpackGainIcon",
            children: (0, ax.jsx)(Yx.e, {
              itemName: xx.item,
              amount: 0
            })
          })]
        }, xx.id)))]
      }), document.body)
    }

    function ex(xx, Ex, Hx) {
      let {
        x: Kx,
        y: rx
      } = xx;
      return `translate(${Kx}px, ${rx}px) scale(${Ex}) rotate(${Hx}deg)`
    }

    function mx(xx) {
      let {
        flight: Ex,
        onLanded: Hx
      } = xx;
      const Kx = (0, rx.useRef)(null);
      return (0, rx.useEffect)((() => {
        const {
          from: xx,
          burstTo: rx,
          spinDeg: vx,
          order: Bx
        } = Ex, ox = Kx.current, fx = ox.animate([{
          transform: ex(xx, .4, 0),
          opacity: 0
        }, {
          opacity: 1,
          offset: .2
        }, {
          transform: ex(rx, 1.3, vx),
          opacity: 1
        }], {
          duration: 420,
          delay: 15 * Bx,
          easing: "cubic-bezier(0.15, 0.85, 0.3, 1)",
          fill: "both"
        });
        let cx = null;
        return fx.onfinish = () => {
          const xx = function(xx) {
            const Ex = lx.gameBridge.latest("hotbar").items.findIndex((Ex => (null === Ex || void 0 === Ex ? void 0 : Ex.name) === xx)),
              Hx = -1 === Ex ? null : (0, yx.d)(Ex);
            if (null !== Hx) return {
              element: Hx,
              slot: !0
            };
            const Kx = document.querySelector(".HotBar");
            return null === Kx ? null : {
              element: Kx,
              slot: !1
            }
          }(Ex.item);
          if (null === xx) return void Hx(Ex, null);
          const Kx = xx.element.getBoundingClientRect();
          cx = ox.animate([{
            transform: ex(rx, 1.3, vx),
            easing: "ease-out"
          }, {
            transform: ex({
              x: rx.x,
              y: rx.y - 24
            }, 1.4, 1.1 * vx),
            offset: .3,
            easing: "cubic-bezier(0.55, 0, 1, 0.45)"
          }, {
            transform: ex({
              x: Kx.left + Kx.width / 2,
              y: Kx.top + Kx.height / 2
            }, .6, 0)
          }], {
            duration: 460,
            delay: 140 + 60 * Bx,
            fill: "both"
          }), cx.onfinish = () => {
            Hx(Ex, xx)
          }
        }, () => {
          fx.onfinish = null, fx.cancel(), null !== cx && (cx.onfinish = null, cx.cancel())
        }
      }), [Ex, Hx]), (0, ax.jsx)("div", {
        ref: Kx,
        className: "GreenvilleBackpackFlyingOut",
        children: (0, ax.jsx)(Yx.e, {
          itemName: Ex.item,
          amount: 0
        })
      })
    }
    const Lx = 1800,
      Ox = [{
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
      Wx = [{
        transform: "scale(1.3)"
      }, {
        transform: "scale(1)"
      }];
    let ix = 1;

    function zx(xx) {
      let {
        controller: Ex
      } = xx;
      (0, dx.j)(px, null), (0, rx.useEffect)(bx, []);
      const Hx = Ex.getView();
      return null === Hx ? null : (0, ax.jsx)(jx.g, {
        placement: "bottomLeft",
        children: (0, ax.jsx)(Nx, {
          view: Hx
        })
      })
    }

    function Nx(xx) {
      let {
        view: Ex
      } = xx;
      const Hx = (0, Sx.b)(),
        [Kx, vx] = (0, rx.useState)([]),
        Bx = (0, rx.useRef)(null),
        ox = (0, rx.useRef)(null),
        fx = (0, rx.useRef)(null),
        cx = (0, rx.useRef)(null),
        px = (0, rx.useRef)([]),
        hx = (0, rx.useRef)({
          arrival: Ex.arrival,
          showToken: Ex.showToken
        }),
        {
          arrival: Px,
          showToken: jx,
          unload: dx
        } = Ex,
        Gx = null !== dx && dx.bursting;
      (0, rx.useLayoutEffect)((() => {
        var xx;
        if (jx !== hx.current.showToken) vx([]);
        else if (null !== Px && Px.token !== (null === (xx = hx.current.arrival) || void 0 === xx ? void 0 : xx.token) && !(0, Tx.b)()) {
          const xx = {
            id: ix++,
            item: Px.item,
            fromShards: Px.fromShards,
            driftEm: 1.4 * (Math.random() - .5),
            spinDeg: 70 * (Math.random() - .5)
          };
          vx((Ex => Ex.length < 6 ? [...Ex, xx] : Ex))
        }
        hx.current = {
          arrival: Px,
          showToken: jx
        }
      }), [Px, jx]), (0, rx.useEffect)((() => () => {
        for (const xx of px.current) xx.cancel()
      }), []);
      const ux = (0, rx.useCallback)((() => {
          for (const xx of px.current) xx.cancel();
          px.current = [Bx.current.animate(Ox, {
            duration: 300,
            easing: "ease-out"
          }), cx.current.animate(Wx, {
            duration: 220,
            easing: "ease-out"
          })]
        }), []),
        Rx = (0, rx.useCallback)((xx => {
          vx((Ex => Ex.filter((Ex => Ex.id !== xx)))), ux()
        }), [ux]),
        tx = Ex.total - Kx.length,
        bx = tx >= Ex.capacity,
        Qx = function(xx) {
          const [Ex, Hx] = (0, rx.useState)(null);
          return (0, rx.useLayoutEffect)((() => {
            if (!xx) return void Hx(null);
            Hx("shown");
            const Ex = window.setTimeout((() => {
                Hx("leaving")
              }), Lx),
              Kx = window.setTimeout((() => {
                Hx(null)
              }), 2050);
            return () => {
              window.clearTimeout(Ex), window.clearTimeout(Kx)
            }
          }), [xx]), Ex
        }("basket" === Ex.bag && bx),
        nx = !Hx && ("basket" === Ex.bag ? null !== Qx : bx || Gx);
      (0, rx.useLayoutEffect)((() => {
        const xx = fx.current;
        if (nx || null === xx) return;
        if (fx.current = null, (0, Tx.b)()) return;
        const Ex = Vx(Bx.current, xx);
        return () => {
          Ex.cancel()
        }
      }), [nx]);
      const wx = Ex.contents.map((xx => {
          let [Hx, rx, vx] = xx;
          const Bx = Kx.filter((xx => xx.item === Hx)),
            ox = Bx.some((xx => xx.fromShards));
          return [Hx, rx - Bx.length, ox ? Ex.shardsPerItem : vx]
        })),
        Dx = wx.filter((xx => {
          let [, Ex, Hx] = xx;
          return Ex > 0 || Hx > 0
        })).reverse().slice(0, 4);
      return (0, ax.jsxs)("div", {
        className: Zx()("GreenvilleBackpack", {
          Basket: "basket" === Ex.bag,
          Away: nx
        }),
        children: [(0, ax.jsxs)("div", {
          className: "GreenvilleBackpackCount SmallTextBold",
          children: [(0, ax.jsx)("span", {
            ref: cx,
            className: Zx()("GreenvilleBackpackTotal", {
              Full: bx
            }),
            children: tx
          }), (0, ax.jsxs)("span", {
            className: "GreenvilleBackpackCapacity",
            children: ["/ ", Ex.capacity]
          })]
        }), (0, ax.jsxs)("div", {
          className: "GreenvilleBackpackRow",
          children: [(0, ax.jsx)(Ax, {
            ref: Bx,
            bag: Ex.bag,
            contents: wx,
            pile: Ex.pile.slice(0, Ex.pile.length - Kx.length),
            capacity: Ex.capacity,
            full: bx,
            children: Kx.map((xx => (0, ax.jsx)(sx, {
              drop: xx,
              onLanded: Rx
            }, xx.id)))
          }), nx && (0, ax.jsx)(Ix, {
            view: Ex,
            bursting: Gx,
            leaving: "leaving" === Qx,
            bagRef: ox,
            cornerBag: Bx,
            leftFrom: fx
          }), (0, ax.jsx)(Jx, {
            unload: dx,
            from: nx ? ox : Bx
          }), (0, ax.jsx)("div", {
            className: "GreenvilleBackpackInfo",
            children: Dx.length > 0 && (0, ax.jsx)("div", {
              className: "GreenvilleBackpackTallies",
              children: Dx.map((xx => {
                let [Hx, Kx, rx] = xx;
                return (0, ax.jsxs)("div", {
                  className: "GreenvilleBackpackTally",
                  children: [(0, ax.jsx)("div", {
                    className: "GreenvilleBackpackTallyIcon",
                    children: (0, ax.jsx)(Yx.e, {
                      itemName: Hx,
                      amount: 0
                    })
                  }), Kx > 0 && (0, ax.jsxs)("span", {
                    className: "SmallTextBold",
                    children: ["\xd7", Kx]
                  }), rx > 0 && (0, ax.jsx)(Cx, {
                    shards: rx,
                    shardsPerItem: Ex.shardsPerItem
                  })]
                }, Hx)
              }))
            })
          })]
        })]
      })
    }

    function Cx(xx) {
      let {
        shards: Ex,
        shardsPerItem: Hx
      } = xx;
      return (0, ax.jsx)("div", {
        className: "GreenvilleBackpackShards",
        children: Array.from({
          length: Hx
        }, ((xx, Hx) => (0, ax.jsx)("span", {
          className: Zx()("GreenvilleBackpackShard", {
            Filled: Hx < Ex
          })
        }, Hx)))
      })
    }

    function sx(xx) {
      let {
        drop: Ex,
        onLanded: Hx
      } = xx;
      const Kx = (0, rx.useRef)(null);
      return (0, rx.useLayoutEffect)((() => {
        const {
          driftEm: xx,
          spinDeg: rx
        } = Ex, vx = Kx.current.animate([{
          transform: `translate(${xx}em, -3.2em) rotate(${rx}deg) scale(1.2)`,
          opacity: 0
        }, {
          transform: `translate(${.7*xx}em, -2.4em) rotate(${.7*rx}deg) scale(1.1)`,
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
        return vx.onfinish = () => {
          Hx(Ex.id)
        }, () => {
          vx.onfinish = null, vx.cancel()
        }
      }), [Ex, Hx]), (0, ax.jsx)("div", {
        ref: Kx,
        className: "GreenvilleBackpackFalling",
        children: (0, ax.jsx)(Yx.e, {
          itemName: Ex.item,
          amount: 0
        })
      })
    }
    var xE = Hx(37539),
      EE = Hx(4028),
      HE = Hx(1475),
      KE = Hx(37529);
    const rE = "gold",
      vE = "Gold Coin";

    function BE() {
      var xx, Ex;
      return null !== (xx = null === (Ex = (0, EE.l)("currencyAmounts")) || void 0 === Ex ? void 0 : Ex[rE].amount) && void 0 !== xx ? xx : 0
    }
    const oE = [{
        transform: "scale(1.18)"
      }, {
        transform: "scale(1)"
      }],
      fE = [{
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
    let cE = 1;

    function TE(xx) {
      var Ex;
      let {
        sounds: Hx
      } = xx;
      const Kx = null === (Ex = (0, EE.l)("currencyAmounts")) || void 0 === Ex ? void 0 : Ex[rE];
      return !Kx || Kx.hidden ? null : (0, ax.jsx)(pE, {
        gold: Kx.amount,
        sounds: Hx
      })
    }

    function pE(xx) {
      let {
        gold: Ex,
        sounds: Hx
      } = xx;
      const Kx = (0, Sx.b)(),
        [vx, Bx] = (0, rx.useState)([]),
        ox = (0, rx.useRef)(null),
        fx = (0, rx.useRef)(null),
        cx = (0, rx.useRef)(null),
        px = (0, rx.useRef)(null),
        hx = (0, rx.useRef)(Ex);
      (0, rx.useLayoutEffect)((() => {
        const xx = Ex - hx.current;
        if (hx.current = Ex, !(xx <= 0) && (Hx.onGain(), !Kx && !(0, Tx.b)())) {
          const Ex = function(xx) {
            const Ex = Math.max(1, Math.min(8, Math.floor(xx))),
              Hx = Math.floor(xx / Ex),
              Kx = [];
            for (let rx = 0; rx < Ex; rx++) {
              const vx = -Math.PI / 2 + (1 === Ex ? 0 : 2.4 * (rx / (Ex - 1) - .5)) + .3 * (Math.random() - .5),
                Bx = 40 + 35 * Math.random();
              Kx.push({
                id: cE++,
                burst: {
                  x: Math.cos(vx) * Bx,
                  y: Math.sin(vx) * Bx
                },
                gold: rx === Ex - 1 ? xx - Hx * (Ex - 1) : Hx,
                delayMs: 45 * rx,
                step: rx,
                steps: Ex
              })
            }
            return Kx
          }(xx);
          Bx((xx => [...xx, ...Ex.slice(0, Math.max(0, 24 - xx.length))]))
        }
      }), [Ex]), (0, rx.useEffect)((() => () => {
        var xx;
        null === (xx = cx.current) || void 0 === xx || xx.cancel()
      }), []), (0, rx.useLayoutEffect)((() => () => {
        KE.e.setInFlight(rE, 0)
      }), []);
      const Px = (0, rx.useCallback)(((xx, Ex) => {
          px.current = Ex, Hx.onCoinLanded(xx.step, xx.steps), Bx((Ex => Ex.filter((Ex => {
            let {
              id: Hx
            } = Ex;
            return Hx !== xx.id
          }))))
        }), [Hx]),
        Zx = vx.length,
        jx = (0, rx.useRef)(Zx);
      (0, rx.useEffect)((() => {
        var xx, Ex;
        Zx < jx.current && (null === (xx = cx.current) || void 0 === xx || xx.cancel(), cx.current = (null !== (Ex = px.current) && void 0 !== Ex ? Ex : ox.current).animate(0 === Zx ? fE : oE, {
          duration: 0 === Zx ? 380 : 160,
          easing: "ease-out"
        }));
        jx.current = Zx
      }), [Zx]);
      const dx = vx.reduce(((xx, Ex) => xx + Ex.gold), 0);
      return (0, rx.useLayoutEffect)((() => {
        KE.e.setInFlight(rE, dx)
      }), [dx]), (0, ax.jsxs)(ax.Fragment, {
        children: [(0, ax.jsx)(HE.b, {
          level: 3,
          surface: "hud",
          className: "GreenvilleGoldPurse",
          children: (0, ax.jsxs)("div", {
            ref: ox,
            className: "GreenvilleGoldPurseBody",
            children: [(0, ax.jsx)("span", {
              ref: fx,
              className: "GreenvilleGoldPurseIcon",
              children: (0, ax.jsx)(Yx.e, {
                itemName: vE,
                amount: 0
              })
            }), (0, ax.jsx)("span", {
              className: "GreenvilleGoldPurseAmount SmallTextBold",
              children: (0, xE.d)(Math.max(0, Ex - dx))
            })]
          })
        }), (0, Dx.createPortal)(vx.map((xx => (0, ax.jsx)(hE, {
          coin: xx,
          target: fx,
          onLanded: Px
        }, xx.id))), document.body)]
      })
    }

    function hE(xx) {
      let {
        coin: Ex,
        target: Hx,
        onLanded: Kx
      } = xx;
      const vx = (0, rx.useRef)(null),
        [Bx] = (0, rx.useState)((() => KE.e.getLanding(rE))),
        [ox, fx] = (0, rx.useState)(null !== Bx);
      return (0, rx.useEffect)((() => {
        const xx = (null !== Bx && void 0 !== Bx ? Bx : Hx.current).getBoundingClientRect(),
          {
            burst: rx
          } = Ex,
          ox = window.innerWidth / 2,
          cx = window.innerHeight / 2,
          Tx = xx.left + xx.width / 2,
          px = xx.top + xx.height / 2,
          hx = vx.current.animate([{
            transform: `translate(${ox}px, ${cx}px) scale(0.3)`,
            opacity: 0,
            easing: "ease-out"
          }, {
            transform: `translate(${ox+.7*rx.x}px, ${cx+.7*rx.y}px) scale(1.25)`,
            opacity: 1,
            offset: .15,
            easing: "ease-out"
          }, {
            transform: `translate(${ox+rx.x}px, ${cx+rx.y}px) scale(1)`,
            offset: .35,
            easing: "ease-in-out"
          }, {
            transform: `translate(${ox+rx.x}px, ${cx+rx.y+6}px) scale(1)`,
            offset: .45,
            easing: "cubic-bezier(0.55, 0, 1, 0.45)"
          }, {
            transform: `translate(${Tx}px, ${px}px) scale(0.6)`,
            opacity: 1
          }], {
            duration: 950,
            delay: Ex.delayMs,
            fill: "both"
          });
        let Px = hx;
        Px.onfinish = () => {
          Kx(Ex, Bx)
        };
        const Zx = KE.e.subscribe((() => {
          var xx;
          if (null === Bx || Px !== hx || KE.e.hasLanding(rE, Bx)) return;
          const rx = Hx.current.getBoundingClientRect();
          hx.commitStyles(), Px = vx.current.animate([{
            transform: `translate(${rx.left+rx.width/2}px, ${rx.top+rx.height/2}px) scale(0.6)`,
            opacity: 1
          }], {
            duration: Math.max(150, 950 + Ex.delayMs - Number(null !== (xx = hx.currentTime) && void 0 !== xx ? xx : 0)),
            easing: "ease-in",
            fill: "both"
          }), Px.onfinish = () => {
            Kx(Ex, null)
          }, hx.onfinish = null, hx.cancel(), fx(!1)
        }));
        return () => {
          Zx(), Px.onfinish = null, Px.cancel()
        }
      }), [Ex, Hx, Bx, Kx]), (0, ax.jsx)("div", {
        ref: vx,
        className: Zx()("GreenvilleGoldCoin", {
          IntoMenu: ox
        }),
        children: (0, ax.jsx)(Yx.e, {
          itemName: vE,
          amount: 0
        })
      })
    }
    var PE = Hx(44395);
    class ZE {
      constructor(xx) {
        this.onTimedOut = xx, this.timer = null, this.onTimeout = () => {
          this.timer = null, this.onTimedOut()
        }
      }
      start() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : PE.c;
        this.timer ??= setTimeout(this.onTimeout, xx)
      }
      restart() {
        this.stop(), this.start()
      }
      stop() {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null)
      }
    }
    class jE {
      constructor(xx, Ex) {
        this.send = xx, this.onAnswersTimedOut = Ex, this.unanswered = [], this.nextId = 0, this.answerTimer = void 0, this.onAnswerTimeout = () => {
          const xx = performance.now();
          for (; this.unanswered.length > 0 && xx - this.unanswered[0].sentAtMs >= PE.c;) this.unanswered.shift();
          this.waitForOldest(), this.onAnswersTimedOut()
        }, this.answerTimer = new ZE(this.onAnswerTimeout)
      }
      getPending() {
        return this.unanswered.map((xx => {
          let {
            request: Ex
          } = xx;
          return Ex
        }))
      }
      kp() {
        return 0 === this.unanswered.length
      }
      push(xx) {
        const Ex = this.nextId++;
        this.unanswered.push({
          request: xx,
          id: Ex,
          sentAtMs: performance.now()
        }), this.answerTimer.start(), this.send(xx, Ex)
      }
      takeAnswer(xx) {
        const Ex = this.unanswered.findIndex((Ex => Ex.id === xx));
        if (-1 === Ex) return null;
        const {
          request: Hx
        } = this.unanswered[Ex];
        return this.unanswered.splice(0, Ex + 1), this.waitForOldest(), Hx
      }
      clear() {
        this.unanswered = [], this.answerTimer.stop()
      }
      waitForOldest() {
        this.answerTimer.stop(), this.unanswered.length > 0 && this.answerTimer.start(Math.max(0, this.unanswered[0].sentAtMs + PE.c - performance.now()))
      }
    }
    class YE {
      constructor(xx, Ex, Hx) {
        this.confirmed = xx, this.send = Ex, this.onAnswersTimedOut = Hx, this.sent = void 0, this.held = void 0, this.nextId = 0, this.answerTimer = void 0, this.onAnswerTimeout = () => {
          this.sendHeld() || this.onAnswersTimedOut()
        }, this.answerTimer = new ZE(this.onAnswerTimeout)
      }
      confirm(xx) {
        this.confirmed = xx
      }
      getLastPending() {
        var xx, Ex;
        return null !== (xx = this.held) && void 0 !== xx ? xx : null === (Ex = this.sent) || void 0 === Ex ? void 0 : Ex.PP
      }
      getLatest() {
        var xx;
        return null !== (xx = this.getLastPending()) && void 0 !== xx ? xx : this.confirmed
      }
      kp() {
        return void 0 === this.sent
      }
      push(xx) {
        void 0 === this.sent ? this.sendPick(xx) : this.held = xx
      }
      takeAnswer(xx, Ex) {
        var Hx;
        this.confirmed = Ex, xx === (null === (Hx = this.sent) || void 0 === Hx ? void 0 : Hx.id) && (this.answerTimer.stop(), this.sendHeld())
      }
      clear() {
        this.sent = void 0, this.held = void 0, this.answerTimer.stop()
      }
      sendPick(xx) {
        this.sent = {
          PP: xx,
          id: this.nextId++
        }, this.answerTimer.restart(), this.send(xx, this.sent.id)
      }
      sendHeld() {
        const xx = this.held;
        return this.sent = void 0, this.held = void 0, void 0 !== xx && xx !== this.confirmed && (this.sendPick(xx), !0)
      }
    }
    class SE {
      constructor(xx, Ex, Hx) {
        this.closed = xx, this.ap = Ex, this.menu = Hx, this.view = void 0, this.dismiss = () => {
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
        this.view = xx, this.ap(xx)
      }
      closePanel() {
        return !!this.view.open && (this.dropPresses(), this.set(this.closed), !0)
      }
    }
    const dE = "greenvilleDepotView",
      GE = {
        open: !1,
        explosives: [],
        picked: 0,
        selected: 0,
        level: 1,
        line: "demolitionDepotIntro"
      };
    class uE extends SE {
      constructor(xx, Ex, Hx) {
        super(GE, xx, Ex), this.picks = void 0, this.select = xx => {
          this.set({
            ...this.getView(),
            selected: xx
          })
        }, this.PP = xx => {
          const Ex = this.getView();
          xx !== Ex.picked && (this.picks.push(xx), this.set({
            ...Ex,
            picked: xx,
            line: "demolitionGrubnikPicked"
          }))
        }, this.onAnswersTimedOut = () => {
          const xx = this.getView();
          xx.open && this.set({
            ...xx,
            picked: this.picks.getLatest()
          })
        }, this.picks = new YE(0, Hx, this.onAnswersTimedOut)
      }
      Lp(xx) {
        if ("openDepot" === xx[0]) {
          const Ex = xx[4];
          null !== Ex && this.picks.takeAnswer(Ex, xx[2]);
          const Hx = this.getView();
          if (null !== Ex && !Hx.open) return;
          this.picks.confirm(xx[2]);
          const Kx = this.picks.getLatest(),
            rx = !Hx.open;
          this.show({
            open: !0,
            explosives: xx[1],
            picked: Kx,
            selected: rx ? Kx : Hx.selected,
            level: xx[3],
            line: rx ? "demolitionDepotIntro" : Hx.line
          })
        } else "closeDepot" !== xx[0] && "hide" !== xx[0] || this.close()
      }
      dropPresses() {
        this.picks.clear()
      }
    }
    var aE = Hx(1700),
      RE = Hx(1772),
      tE = Hx(37493),
      AE = Hx(5728),
      bE = Hx(2395),
      QE = Hx(6412);

    function nE(xx) {
      var Ex;
      let {
        item: Hx,
        className: Kx
      } = xx;
      return (0, ax.jsx)(bE.c, {
        className: Kx,
        text: null !== (Ex = (0, tE.displayNameOf)((0, AE.b)(Hx))) && void 0 !== Ex ? Ex : Hx
      })
    }

    function wE(xx) {
      let {
        item: Ex
      } = xx;
      return (0, ax.jsx)(Yx.e, {
        itemName: Ex,
        amount: 0
      })
    }

    function DE(xx) {
      let {
        open: Ex,
        onDismiss: Hx,
        title: Kx,
        className: rx,
        headerExtra: vx,
        tabs: Bx,
        status: ox,
        children: fx
      } = xx;
      const cx = `${rx}Title`;
      return (0, ax.jsx)(QE.b, {
        show: Ex,
        close: Hx,
        togglePointerLock: !1,
        ignorePressesAsShown: !0,
        className: "GreenvilleBoardOverlay",
        children: (0, ax.jsxs)("section", {
          className: Zx()("GreenvilleBoard", rx),
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": cx,
          children: [(0, ax.jsxs)("header", {
            className: "GreenvilleBoardHeader",
            children: [(0, ax.jsx)("h2", {
              id: cx,
              className: "VisuallyHidden",
              children: Kx
            }), vx, (0, ax.jsx)(RE.k, {
              onClick: Hx
            })]
          }), Bx, (0, ax.jsx)("div", {
            className: "GreenvilleBoardBody",
            children: fx
          }), ox && (0, ax.jsxs)("footer", {
            className: "GreenvilleBoardStatus",
            children: [(0, ax.jsx)("span", {
              className: "GreenvilleBoardSpeaker",
              children: ox.speaker
            }), ox.line]
          })]
        })
      })
    }

    function FE(xx) {
      let {
        tabs: Ex,
        selected: Hx,
        onSelect: Kx
      } = xx;
      return (0, ax.jsx)("nav", {
        className: "GreenvilleBoardTabs",
        "data-pad-tabs": "1",
        children: Ex.map((xx => {
          const Ex = xx.id === Hx;
          return (0, ax.jsxs)("button", {
            type: "button",
            className: Zx()("GreenvilleBoardTab", {
              Selected: Ex
            }),
            "aria-pressed": Ex,
            "data-pad-tab": !0,
            "data-pad-selected": Ex ? "true" : void 0,
            onClick: () => {
              Kx(xx.id)
            },
            children: [xx.label, xx.badge]
          }, xx.id)
        }))
      })
    }

    function XE(xx) {
      let {
        className: Ex,
        roomy: Hx = !1,
        children: Kx
      } = xx;
      return (0, ax.jsx)("div", {
        className: Zx()("GreenvilleBoardTiles", Ex, {
          Roomy: Hx
        }),
        style: Hx ? {
          "--tile-columns": (vx = rx.Children.count(Kx), vx <= 3 ? vx : Math.min(4, Math.ceil(vx / 2)))
        } : void 0,
        "data-pad-select-on-focus": !0,
        children: Kx
      });
      var vx
    }

    function qE(xx) {
      let {
        icon: Ex,
        name: Hx,
        selected: Kx,
        locked: rx = !1,
        className: vx,
        onSelect: Bx,
        children: ox
      } = xx;
      return (0, ax.jsxs)("button", {
        type: "button",
        className: Zx()("GreenvilleBoardTile", vx, {
          Selected: Kx,
          Locked: rx
        }),
        "aria-pressed": Kx,
        "data-pad-default-focus": Kx || void 0,
        onClick: Bx,
        children: [(0, ax.jsx)("span", {
          className: "GreenvilleBoardTileIcon",
          children: Ex
        }), (0, ax.jsx)("span", {
          className: "GreenvilleBoardTileName",
          children: Hx
        }), ox]
      })
    }

    function gE(xx) {
      let {
        icon: Ex,
        name: Hx,
        badges: Kx,
        children: rx
      } = xx;
      return (0, ax.jsxs)("section", {
        className: "GreenvilleBoardDetail",
        children: [(0, ax.jsxs)("header", {
          className: "GreenvilleBoardDetailHeader",
          children: [(0, ax.jsx)("span", {
            className: "GreenvilleBoardDetailHero",
            children: (0, ax.jsx)("span", {
              className: "GreenvilleBoardDetailIcon",
              children: Ex
            })
          }), (0, ax.jsxs)("div", {
            className: "GreenvilleBoardDetailHeading",
            children: [(0, ax.jsx)("h3", {
              children: Hx
            }), Kx && (0, ax.jsx)("span", {
              className: "GreenvilleBoardDetailBadges",
              children: Kx
            })]
          })]
        }), rx]
      })
    }

    function VE(xx) {
      let {
        level: Ex
      } = xx;
      const {
        t: Hx
      } = (0, qx.J)();
      return (0, ax.jsxs)("span", {
        className: "GreenvilleBoardBadge Muted",
        children: [(0, ax.jsx)(aE.c, {
          name: "lock"
        }), Hx("greenvilleGame:boardLevelBadge", {
          level: Ex
        })]
      })
    }

    function IE() {
      const {
        t: xx
      } = (0, qx.J)();
      return (0, ax.jsx)("span", {
        className: "GreenvilleBoardBadge",
        children: xx("greenvilleGame:demolitionDepotPicked")
      })
    }

    function lE(xx) {
      let {
        line: Ex,
        picked: Hx,
        level: Kx
      } = xx;
      const rx = Ex[3];
      return (0, ax.jsxs)(ax.Fragment, {
        children: [Hx && (0, ax.jsx)(IE, {}), rx > Kx && (0, ax.jsx)(VE, {
          level: rx
        })]
      })
    }

    function yE(xx) {
      let {
        view: Ex,
        controller: Hx
      } = xx;
      const {
        t: Kx
      } = (0, qx.J)(), rx = Ex.selected, vx = Ex.explosives[rx], [Bx, ox, fx, cx, Tx] = vx, px = rx === Ex.picked, hx = cx > Ex.level;
      return (0, ax.jsxs)(gE, {
        icon: (0, ax.jsx)(wE, {
          item: Bx
        }),
        name: Kx(`greenvilleGame:${ox}`),
        badges: hx && (0, ax.jsx)(VE, {
          level: cx
        }),
        children: [(0, ax.jsx)("p", {
          className: "GreenvilleBoardDescription",
          children: Kx(`greenvilleGame:${fx}`)
        }), (0, ax.jsx)("p", {
          className: "GreenvilleDepotStencil",
          children: Kx("greenvilleGame:demolitionDepotMaxLive", {
            count: Tx
          })
        }), (0, ax.jsxs)("div", {
          className: "GreenvilleBoardActions",
          children: [px && (0, ax.jsx)("span", {
            className: "GreenvilleDepotLoaded",
            children: Kx("greenvilleGame:demolitionDepotPicked")
          }), !px && (0, ax.jsx)(RE.f, {
            disabled: hx,
            onClick: () => {
              Hx.PP(rx)
            },
            children: Kx("greenvilleGame:demolitionDepotLoad")
          }), hx && (0, ax.jsx)("span", {
            className: "GreenvilleBoardHint",
            children: Kx("greenvilleGame:demolitionDepotLocked", {
              level: cx
            })
          })]
        })]
      })
    }

    function UE(xx) {
      let {
        controller: Ex
      } = xx;
      const Hx = (0, dx.j)(dE, Ex.getView()),
        {
          t: Kx
        } = (0, qx.J)();
      return 0 === Hx.explosives.length ? null : (0, ax.jsxs)(DE, {
        open: Hx.open,
        onDismiss: Ex.dismiss,
        title: Kx("greenvilleGame:demolitionDepotTitle"),
        className: "GreenvilleDepotBoard",
        headerExtra: (0, ax.jsx)("span", {
          className: "GreenvilleBoardLevel",
          children: Kx("greenvilleGame:demolitionDepotLevel", {
            level: Hx.level
          })
        }),
        status: {
          speaker: Kx("greenvilleGame:demolitionGrubnikName"),
          line: Kx(`greenvilleGame:${Hx.line}`)
        },
        children: [(0, ax.jsx)(XE, {
          roomy: !0,
          children: Hx.explosives.map(((xx, rx) => {
            const [vx, Bx, ox, fx, cx] = xx;
            return (0, ax.jsxs)(qE, {
              icon: (0, ax.jsx)(wE, {
                item: vx
              }),
              name: Kx(`greenvilleGame:${Bx}`),
              selected: rx === Hx.selected,
              locked: fx > Hx.level,
              className: Zx()("GreenvilleDepotCrate", {
                Picked: rx === Hx.picked
              }),
              onSelect: () => {
                Ex.select(rx)
              },
              children: [(0, ax.jsx)(lE, {
                line: xx,
                picked: rx === Hx.picked,
                level: Hx.level
              }), (0, ax.jsx)("span", {
                className: "GreenvilleDepotStencil",
                children: Kx("greenvilleGame:demolitionDepotMaxLive", {
                  count: cx
                })
              }), (0, ax.jsx)("span", {
                className: "GreenvilleDepotBlurb",
                children: Kx(`greenvilleGame:${ox}`)
              })]
            }, vx)
          }))
        }), (0, ax.jsx)(yE, {
          view: Hx,
          controller: Ex
        })]
      })
    }
    const kE = "greenvilleGarageView",
      ME = {
        open: !1,
        cars: [],
        out: null,
        awaiting: !1,
        selected: null,
        line: "dealershipGarageIntro"
      };
    class JE extends SE {
      constructor(xx, Ex, Hx) {
        super(ME, xx, Ex), this.picks = void 0, this.select = xx => {
          this.set({
            ...this.getView(),
            selected: xx
          })
        }, this.PP = xx => {
          xx !== this.picks.getLastPending() && (this.picks.push(xx), this.set({
            ...this.getView(),
            out: xx,
            awaiting: !this.picks.kp(),
            line: "dealershipGarageTip"
          }))
        }, this.onAnswersTimedOut = () => {
          const xx = this.getView();
          xx.open && this.set({
            ...xx,
            out: this.picks.getLatest(),
            awaiting: !this.picks.kp()
          })
        }, this.picks = new YE(null, Hx, this.onAnswersTimedOut)
      }
      Lp(xx) {
        if ("open" === xx[0]) {
          var Ex;
          const Hx = xx[3];
          null !== Hx && this.picks.takeAnswer(Hx, xx[2]);
          const Kx = this.getView();
          if (null !== Hx && !Kx.open) return;
          this.picks.confirm(xx[2]);
          const rx = xx[1],
            vx = this.picks.getLatest(),
            Bx = !Kx.open;
          this.show({
            open: !0,
            cars: rx,
            out: vx,
            awaiting: !this.picks.kp(),
            selected: Bx ? null !== (Ex = null !== vx && void 0 !== vx ? vx : rx[0]) && void 0 !== Ex ? Ex : null : Kx.selected,
            line: Bx ? "dealershipGarageIntro" : Kx.line
          })
        } else this.close()
      }
      dropPresses() {
        this.picks.clear()
      }
    }

    function eE() {
      const {
        t: xx
      } = (0, qx.J)();
      return (0, ax.jsx)("span", {
        className: "GreenvilleBoardBadge",
        children: xx("greenvilleGame:dealershipGarageOut")
      })
    }

    function mE(xx) {
      let {
        car: Ex,
        out: Hx,
        awaiting: Kx,
        controller: rx
      } = xx;
      const {
        t: vx
      } = (0, qx.J)();
      return (0, ax.jsx)(gE, {
        icon: (0, ax.jsx)(wE, {
          item: Ex
        }),
        name: (0, ax.jsx)(nE, {
          item: Ex
        }),
        children: (0, ax.jsxs)("div", {
          className: "GreenvilleBoardActions",
          children: [Hx && (0, ax.jsx)("span", {
            className: "GreenvilleGarageOutStamp",
            children: vx("greenvilleGame:dealershipGarageOut")
          }), (0, ax.jsx)(RE.f, {
            disabled: Hx && Kx,
            onClick: () => {
              rx.PP(Ex)
            },
            children: vx(Hx ? "greenvilleGame:dealershipGarageBringBack" : "greenvilleGame:dealershipGarageTakeOut")
          })]
        })
      })
    }

    function LE(xx) {
      let {
        controller: Ex
      } = xx;
      const Hx = (0, dx.j)(kE, Ex.getView()),
        {
          t: Kx
        } = (0, qx.J)(),
        rx = 0 === Hx.cars.length;
      return (0, ax.jsxs)(DE, {
        open: Hx.open,
        onDismiss: Ex.dismiss,
        title: Kx("greenvilleGame:dealershipGarageTitle"),
        className: "GreenvilleGarageBoard",
        status: {
          speaker: Kx("greenvilleGame:dealershipDelName"),
          line: Kx(rx ? "greenvilleGame:dealershipGarageEmpty" : `greenvilleGame:${Hx.line}`)
        },
        children: [!rx && (0, ax.jsx)(XE, {
          roomy: !0,
          children: Hx.cars.map((xx => {
            const Kx = xx === Hx.out;
            return (0, ax.jsx)(qE, {
              icon: (0, ax.jsx)(wE, {
                item: xx
              }),
              name: (0, ax.jsx)(nE, {
                item: xx
              }),
              selected: xx === Hx.selected,
              className: Zx()("GreenvilleGarageBay", {
                Out: Kx
              }),
              onSelect: () => {
                Ex.select(xx)
              },
              children: Kx && (0, ax.jsx)(eE, {})
            }, xx)
          }))
        }), null !== Hx.selected && (0, ax.jsx)(mE, {
          car: Hx.selected,
          out: Hx.selected === Hx.out,
          awaiting: Hx.awaiting,
          controller: Ex
        })]
      })
    }
    const OE = {
        kind: "intro"
      },
      WE = {
        open: !1,
        orders: [],
        tracked: null,
        sellLines: [],
        level: 1,
        delivering: [],
        tab: "orders",
        selectedSlot: 0,
        selectedWood: 0,
        line: OE
      };

    function iE(xx) {
      let [Ex, Hx, Kx, rx, vx, Bx] = xx;
      return {
        slot: Ex,
        titleKey: Hx,
        items: Kx,
        exp: rx,
        gold: vx,
        Eo: Bx,
        ready: Kx.every((xx => {
          let [, Ex, Hx] = xx;
          return Hx >= Ex
        }))
      }
    }

    function zE(xx, Ex) {
      return "sell" === Ex.action ? function(xx, Ex) {
        const Hx = xx.sellLines.map((xx => {
          const [Hx, , Kx] = xx;
          return null !== Ex && Ex !== Hx ? xx : [Hx, 0, Kx]
        }));
        return {
          ...xx,
          sellLines: Hx
        }
      }(xx, Ex.item) : "accept" === Ex.action ? function(xx, Ex) {
        var Hx;
        const Kx = xx.orders[Ex];
        return {
          ...xx,
          tracked: null !== (Hx = xx.tracked) && void 0 !== Hx ? Hx : Ex,
          orders: xx.orders.map((xx => xx === Kx ? {
            ...xx,
            Eo: !0
          } : xx)),
          sellLines: xx.sellLines.map((xx => {
            const [Ex, Hx, rx] = xx, vx = Kx.items.find((xx => {
              let [Hx] = xx;
              return Hx === Ex
            }));
            return void 0 === vx ? xx : [Ex, Math.max(0, Hx - vx[1]), rx]
          }))
        }
      }(xx, Ex.slot) : "track" === Ex.action ? {
        ...xx,
        tracked: Ex.slot
      } : {
        ...xx,
        delivering: [...xx.delivering, Ex.slot]
      }
    }
    const NE = "greenvilleLumberMillView",
      CE = "greenvilleLumberTrackerView";
    class sE extends SE {
      constructor(xx, Ex, Hx, Kx) {
        super(WE, xx, Hx), this.publishTracker = Ex, this.board = null, this.commands = void 0, this.tracker = null, this.tab = "orders", this.selectedSlot = 0, this.selectedWood = 0, this.line = OE, this.selectTab = xx => {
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
          this.findOrder(xx).Eo || this.queue({
            action: "accept",
            slot: xx
          })
        }, this.track = xx => {
          this.getView().tracked !== xx && this.findOrder(xx).Eo && this.queue({
            action: "track",
            slot: xx
          })
        }, this.deliver = xx => {
          const Ex = this.findOrder(xx);
          Ex.Eo && Ex.ready && !this.getView().delivering.includes(xx) && this.queue({
            action: "deliver",
            slot: xx
          })
        }, this.sell = xx => {
          this.getView().sellLines.some((Ex => {
            let [Hx, Kx] = Ex;
            return Kx > 0 && (null === xx || xx === Hx)
          })) && this.queue({
            action: "sell",
            item: xx
          })
        }, this.onAnswersTimedOut = () => {
          this.getView().open && this.set(this.getBoardView())
        }, this.commands = new jE(((xx, Ex) => {
          Kx(function(xx, Ex) {
            return "sell" === xx.action ? {
              lumberAction: "sell",
              lumberSellItem: xx.item,
              greenvilleLumberRequestId: Ex
            } : {
              lumberAction: xx.action,
              lumberSlot: xx.slot,
              greenvilleLumberRequestId: Ex
            }
          }(xx, Ex))
        }), this.onAnswersTimedOut)
      }
      getTracker() {
        return this.tracker
      }
      Lp(xx) {
        if ("open" === xx[0]) {
          const Hx = xx[5],
            Kx = null === Hx ? null : this.commands.takeAnswer(Hx),
            rx = !this.getView().open;
          if (null !== Hx && rx) return;
          if (rx) this.onReopened(xx);
          else if (null !== Kx) {
            var Ex;
            this.line = null !== (Ex = function(xx, Ex, Hx) {
              if ("deliver" === xx.action) {
                const [, Kx] = Ex[1][xx.slot];
                return Hx[1][xx.slot][5] ? null : {
                  kind: "delivered",
                  titleKey: Kx
                }
              }
              if ("sell" !== xx.action) return null;
              let Kx = 0;
              return Ex[3].forEach(((Ex, rx) => {
                let [vx, Bx] = Ex;
                null !== xx.item && xx.item !== vx || (Kx += Math.max(0, Bx - Hx[3][rx][1]))
              })), Kx > 0 ? {
                kind: "bought",
                count: Kx
              } : null
            }(Kx, this.board, xx)) && void 0 !== Ex ? Ex : this.line
          }
          this.board = xx, this.show(this.getBoardView())
        } else "close" === xx[0] ? this.close() : (this.tracker = null === xx[1] ? null : iE(xx[1]), this.publishTracker(this.tracker))
      }
      dropPresses() {
        this.commands.clear(), this.board = null
      }
      findOrder(xx) {
        return this.getView().orders.find((Ex => Ex.slot === xx))
      }
      onReopened(xx) {
        let [, Ex, , Hx] = xx;
        const Kx = Ex.map(iE).find((xx => xx.Eo && xx.ready)),
          rx = Hx.findIndex((xx => {
            let [, Ex] = xx;
            return Ex > 0
          }));
        void 0 === Kx && -1 !== rx || (this.tab = "orders"), void 0 !== Kx && (this.selectedSlot = Kx.slot), -1 === rx || this.selectedWood < Hx.length && Hx[this.selectedWood][1] > 0 || (this.selectedWood = rx), this.line = OE
      }
      getBoardView() {
        const [, xx, Ex, Hx, Kx] = this.board;
        let rx = {
          open: !0,
          orders: xx.map(iE),
          tracked: Ex,
          sellLines: Hx,
          level: Kx,
          delivering: [],
          tab: this.tab,
          selectedSlot: this.selectedSlot,
          selectedWood: this.selectedWood,
          line: this.line
        };
        for (const vx of this.commands.getPending()) rx = zE(rx, vx);
        return rx
      }
      queue(xx) {
        this.commands.push(xx), this.set(this.getBoardView())
      }
    }
    var xH = Hx(1670),
      EH = Hx(2487);

    function HH(xx) {
      let {
        amount: Ex,
        fullAmount: Hx = Ex,
        item: Kx = vE,
        held: rx,
        inTile: vx = !1,
        iconRef: Bx
      } = xx;
      return (0, ax.jsx)(xH.g, {
        delayShow: 200,
        hoverOnly: vx,
        placement: "top",
        tooltipClassName: "GreenvilleChipTooltipBox",
        tooltipInner: (0, ax.jsx)(KH, {
          item: Kx,
          amount: Ex,
          held: rx
        }),
        children: (0, ax.jsxs)("span", {
          className: Zx()("GreenvilleBoardChip", {
            Short: void 0 !== rx && rx < Ex
          }),
          children: [(0, ax.jsx)("span", {
            ref: Bx,
            className: "GreenvilleBoardChipIcon",
            children: (0, ax.jsx)(wE, {
              item: Kx
            })
          }), Hx > Ex && (0, ax.jsx)("s", {
            className: "GreenvilleBoardChipFull",
            children: Hx.toLocaleString()
          }), Ex.toLocaleString()]
        })
      })
    }

    function KH(xx) {
      let {
        item: Ex,
        amount: Hx,
        held: Kx
      } = xx;
      const {
        t: rx
      } = (0, qx.J)(), vx = (0, EH.l)("itemInfo", (xx => xx[Ex]));
      return (0, ax.jsxs)("div", {
        className: "GreenvilleChipTooltip",
        children: [(0, ax.jsxs)("div", {
          className: "GreenvilleChipTooltipHeader",
          children: [(0, ax.jsx)("span", {
            className: "GreenvilleChipTooltipIcon",
            children: (0, ax.jsx)(wE, {
              item: Ex
            })
          }), (0, ax.jsx)(nE, {
            item: Ex,
            className: "GreenvilleChipTooltipName"
          })]
        }), void 0 !== (null === vx || void 0 === vx ? void 0 : vx.description) && (0, ax.jsx)(bE.c, {
          text: vx.description,
          className: "GreenvilleChipTooltipDescription"
        }), void 0 !== Kx && (0, ax.jsxs)("div", {
          className: Zx()("GreenvilleChipTooltipHeld", {
            Short: Kx < Hx
          }),
          children: [(0, ax.jsx)("span", {
            className: "GreenvilleChipTooltipLabel",
            children: rx("greenvilleGame:boardYouHave")
          }), (0, ax.jsxs)("span", {
            className: "GreenvilleChipTooltipCount",
            children: [(0, ax.jsx)("span", {
              className: "GreenvilleChipTooltipHeldAmount",
              children: Kx.toLocaleString()
            }), ` / ${Hx.toLocaleString()}`]
          }), (0, ax.jsx)("span", {
            className: "GreenvilleChipTooltipMeter",
            children: (0, ax.jsx)("span", {
              style: {
                width: (Hx > 0 ? 100 * Math.min(1, Kx / Hx) : 100) + "%"
              }
            })
          })]
        })]
      })
    }

    function rH(xx) {
      let {
        children: Ex
      } = xx;
      const Hx = (0, rx.useRef)(null);
      (0, KE.f)(rE, Hx);
      const Kx = (0, KE.i)(rE, BE());
      return (0, ax.jsxs)("div", {
        className: "GreenvilleBoardWallet",
        children: [Ex, (0, ax.jsx)(HH, {
          amount: Kx,
          iconRef: Hx
        })]
      })
    }

    function vH(xx, Ex, Hx) {
      const Kx = (0, rx.useRef)({
          slot: xx,
          Eo: Ex
        }),
        vx = (0, rx.useRef)(-1 / 0);
      return (0, rx.useLayoutEffect)((() => {
        Kx.current.slot === xx && Kx.current.Eo && !Ex && (vx.current = performance.now()), Kx.current = {
          slot: xx,
          Eo: Ex
        }
      }), [xx, Ex]), () => {
        performance.now() - vx.current >= 500 && Hx(xx)
      }
    }
    const BH = {
      New: "lumberBoardStateNew",
      Accepted: "lumberBoardStateAccepted",
      Tracking: "lumberBoardTracking",
      Ready: "lumberBoardStateReady"
    };

    function oH(xx, Ex) {
      return xx.Eo ? xx.ready ? "Ready" : xx.slot === Ex ? "Tracking" : "Accepted" : "New"
    }

    function fH(xx) {
      let {
        state: Ex
      } = xx;
      const {
        t: Hx
      } = (0, qx.J)();
      return (0, ax.jsx)("span", {
        className: Zx()("GreenvilleBoardBadge GreenvilleLumberState", Ex, {
          Muted: "Accepted" === Ex
        }),
        children: Hx(`greenvilleGame:${BH[Ex]}`)
      })
    }

    function cH(xx) {
      let {
        order: Ex
      } = xx;
      return (0, ax.jsx)("span", {
        className: "GreenvilleLumberNeeds",
        children: Ex.items.map((xx => {
          let [Ex, Hx, Kx] = xx;
          const rx = Kx >= Hx;
          return (0, ax.jsxs)("span", {
            className: Zx()("GreenvilleLumberNeed", {
              Met: rx
            }),
            children: [(0, ax.jsx)("span", {
              className: "GreenvilleLumberNeedIcon",
              children: (0, ax.jsx)(wE, {
                item: Ex
              })
            }), (0, ax.jsx)(nE, {
              item: Ex,
              className: "GreenvilleLumberNeedName"
            }), (0, ax.jsxs)("span", {
              className: "GreenvilleLumberNeedCount",
              children: [Math.min(Kx, Hx).toLocaleString(), "/", Hx.toLocaleString()]
            }), (0, ax.jsx)("span", {
              className: "GreenvilleLumberNeedTick",
              "aria-hidden": "true",
              children: rx && "\u2713"
            })]
          }, Ex)
        }))
      })
    }

    function TH(xx) {
      let {
        order: Ex,
        inTile: Hx = !1
      } = xx;
      const {
        t: Kx
      } = (0, qx.J)();
      return (0, ax.jsxs)("span", {
        className: "GreenvilleLumberReward",
        children: [(0, ax.jsx)(HH, {
          amount: Ex.gold,
          inTile: Hx
        }), (0, ax.jsx)("span", {
          className: "GreenvilleLumberExp",
          children: Kx("greenvilleGame:boardExpGain", {
            exp: Ex.exp
          })
        })]
      })
    }

    function pH(xx) {
      let {
        view: Ex,
        order: Hx,
        controller: Kx
      } = xx;
      const {
        t: rx
      } = (0, qx.J)(), {
        slot: vx,
        items: Bx,
        Eo: ox,
        ready: fx
      } = Hx, cx = vH(vx, ox, Kx.accept), Tx = Bx.reduce(((xx, Ex) => {
        let [, Hx, Kx] = Ex;
        return xx + Math.max(0, Hx - Kx)
      }), 0);
      return (0, ax.jsxs)("div", {
        className: "GreenvilleBoardActions",
        children: [!ox && (0, ax.jsx)(RE.f, {
          onClick: cx,
          children: rx("greenvilleGame:lumberBoardAccept")
        }), ox && (0, ax.jsx)(RE.m, {
          disabled: !fx,
          loading: Ex.delivering.includes(vx),
          onClick: () => {
            Kx.deliver(vx)
          },
          children: rx("greenvilleGame:lumberBoardDeliver")
        }), ox && !fx && (0, ax.jsx)("span", {
          className: "GreenvilleBoardHint",
          children: rx("greenvilleGame:lumberBoardDeliverMissing", {
            count: Tx
          })
        }), ox && vx !== Ex.tracked && (0, ax.jsx)(RE.ab, {
          onClick: () => {
            Kx.track(vx)
          },
          children: rx("greenvilleGame:lumberBoardTrack")
        })]
      })
    }

    function hH(xx) {
      let {
        view: Ex,
        controller: Hx
      } = xx;
      const {
        t: Kx
      } = (0, qx.J)(), rx = Ex.orders[Ex.selectedSlot], vx = oH(rx, Ex.tracked), Bx = rx.Eo && rx.slot === Ex.tracked;
      return (0, ax.jsxs)(gE, {
        icon: (0, ax.jsx)(wE, {
          item: rx.items[0][0]
        }),
        name: Kx(`greenvilleGame:${rx.titleKey}`),
        badges: (0, ax.jsxs)(ax.Fragment, {
          children: [(0, ax.jsx)(fH, {
            state: vx
          }), Bx && "Ready" === vx && (0, ax.jsx)(fH, {
            state: "Tracking"
          })]
        }),
        children: [(0, ax.jsx)(cH, {
          order: rx
        }), (0, ax.jsx)("dl", {
          className: "GreenvilleBoardFacts",
          children: (0, ax.jsxs)("div", {
            children: [(0, ax.jsx)("dt", {
              children: Kx("greenvilleGame:lumberBoardReward")
            }), (0, ax.jsx)("dd", {
              children: (0, ax.jsx)(TH, {
                order: rx
              })
            })]
          })
        }), (0, ax.jsx)(pH, {
          view: Ex,
          order: rx,
          controller: Hx
        })]
      })
    }

    function PH(xx) {
      let {
        view: Ex,
        controller: Hx
      } = xx;
      const {
        t: Kx
      } = (0, qx.J)();
      return (0, ax.jsxs)(ax.Fragment, {
        children: [(0, ax.jsx)(XE, {
          className: "GreenvilleLumberTickets",
          roomy: !0,
          children: Ex.orders.map((xx => {
            const rx = oH(xx, Ex.tracked);
            return (0, ax.jsxs)(qE, {
              icon: (0, ax.jsx)(wE, {
                item: xx.items[0][0]
              }),
              name: Kx(`greenvilleGame:${xx.titleKey}`),
              selected: xx.slot === Ex.selectedSlot,
              className: Zx()("GreenvilleLumberTicket", rx),
              onSelect: () => {
                Hx.selectOrder(xx.slot)
              },
              children: [(0, ax.jsx)(fH, {
                state: rx
              }), (0, ax.jsx)(cH, {
                order: xx
              }), (0, ax.jsx)(TH, {
                order: xx,
                inTile: !0
              })]
            }, xx.slot)
          }))
        }), (0, ax.jsx)(hH, {
          view: Ex,
          controller: Hx
        })]
      })
    }

    function ZH(xx) {
      let {
        item: Ex
      } = xx;
      return (0, ax.jsx)("span", {
        className: "GreenvilleLumberLogEnd",
        children: (0, ax.jsx)(wE, {
          item: Ex
        })
      })
    }

    function jH(xx) {
      let {
        view: Ex,
        controller: Hx
      } = xx;
      const {
        t: Kx
      } = (0, qx.J)(), [rx, vx, Bx] = Ex.sellLines[Ex.selectedWood], ox = function(xx, Ex) {
        let Hx = 0,
          Kx = 0;
        for (const rx of xx.orders)
          if (rx.Eo)
            for (const [xx, vx, Bx] of rx.items) xx === Ex && (Hx += vx, Kx = Bx);
        return Math.min(Hx, Kx)
      }(Ex, rx), fx = Ex.sellLines.some((xx => {
        let [, Ex] = xx;
        return Ex > 0
      }));
      return (0, ax.jsxs)(gE, {
        icon: (0, ax.jsx)(ZH, {
          item: rx
        }),
        name: (0, ax.jsx)(nE, {
          item: rx
        }),
        badges: vx > 0 && (0, ax.jsx)("span", {
          className: "GreenvilleBoardBadge",
          children: Kx("greenvilleGame:lumberBoardSellHeld", {
            count: vx
          })
        }),
        children: [(0, ax.jsxs)("dl", {
          className: "GreenvilleBoardFacts",
          children: [(0, ax.jsxs)("div", {
            children: [(0, ax.jsx)("dt", {
              children: Kx("greenvilleGame:boardYouHave")
            }), (0, ax.jsx)("dd", {
              children: (ox + vx).toLocaleString()
            })]
          }), (0, ax.jsxs)("div", {
            children: [(0, ax.jsx)("dt", {
              children: Kx("greenvilleGame:lumberBoardSellKept")
            }), (0, ax.jsx)("dd", {
              children: ox.toLocaleString()
            })]
          }), (0, ax.jsxs)("div", {
            children: [(0, ax.jsx)("dt", {
              children: Kx("greenvilleGame:lumberBoardSellSpare")
            }), (0, ax.jsx)("dd", {
              className: Zx()("GreenvilleLumberSpare", {
                None: 0 === vx
              }),
              children: vx.toLocaleString()
            })]
          }), (0, ax.jsxs)("div", {
            children: [(0, ax.jsx)("dt", {
              children: Kx("greenvilleGame:lumberBoardSellEach")
            }), (0, ax.jsx)("dd", {
              children: (0, ax.jsx)(HH, {
                amount: Bx
              })
            })]
          })]
        }), (0, ax.jsxs)("div", {
          className: "GreenvilleBoardActions",
          children: [(0, ax.jsxs)(RE.m, {
            disabled: 0 === vx,
            onClick: () => {
              Hx.sell(rx)
            },
            children: [vx > 0 && Kx("greenvilleGame:lumberBoardSell", {
              count: vx
            }), 0 === vx && Kx(ox > 0 ? "greenvilleGame:lumberBoardSellKeptAll" : "greenvilleGame:lumberBoardSellNone")]
          }), (0, ax.jsx)(RE.f, {
            disabled: !fx,
            onClick: () => {
              Hx.sell(null)
            },
            children: Kx("greenvilleGame:lumberBoardSellAll")
          })]
        })]
      })
    }

    function YH(xx) {
      let {
        view: Ex,
        controller: Hx
      } = xx;
      const {
        t: Kx
      } = (0, qx.J)();
      return (0, ax.jsxs)(ax.Fragment, {
        children: [(0, ax.jsx)(XE, {
          className: "GreenvilleLumberWoodPile",
          children: Ex.sellLines.map(((xx, rx) => {
            let [vx, Bx, ox] = xx;
            return (0, ax.jsxs)(qE, {
              icon: (0, ax.jsx)(ZH, {
                item: vx
              }),
              name: (0, ax.jsx)(nE, {
                item: vx
              }),
              selected: rx === Ex.selectedWood,
              className: Zx()("GreenvilleLumberWood", {
                Spare: Bx > 0
              }),
              onSelect: () => {
                Hx.selectWood(rx)
              },
              children: [Bx > 0 && (0, ax.jsx)("span", {
                className: "GreenvilleBoardBadge",
                children: Kx("greenvilleGame:lumberBoardSellHeld", {
                  count: Bx
                })
              }), (0, ax.jsx)(HH, {
                amount: ox,
                inTile: !0
              })]
            }, vx)
          }))
        }), (0, ax.jsx)(jH, {
          view: Ex,
          controller: Hx
        })]
      })
    }

    function SH(xx) {
      let {
        controller: Ex
      } = xx;
      const Hx = (0, dx.j)(NE, Ex.getView()),
        {
          t: Kx
        } = (0, qx.J)(),
        rx = function(xx) {
          const {
            t: Ex
          } = (0, qx.J)();
          return "delivered" === xx.kind ? Ex("greenvilleGame:lumberTimbertoothThanks", {
            order: Ex(`greenvilleGame:${xx.titleKey}`)
          }) : "bought" === xx.kind ? Ex("greenvilleGame:lumberTimbertoothBought", {
            count: xx.count
          }) : Ex("greenvilleGame:lumberBoardIntro")
        }(Hx.line);
      if (0 === Hx.orders.length) return null;
      const vx = Hx.orders.filter((xx => xx.Eo && xx.ready)).length,
        Bx = Hx.sellLines.reduce(((xx, Ex) => {
          let [, Hx] = Ex;
          return xx + Hx
        }), 0);
      return (0, ax.jsxs)(DE, {
        open: Hx.open,
        onDismiss: Ex.dismiss,
        title: Kx("greenvilleGame:lumberBoardTitle"),
        className: "GreenvilleLumberBoard",
        headerExtra: (0, ax.jsx)(rH, {
          children: (0, ax.jsx)("span", {
            className: "GreenvilleBoardLevel",
            children: Kx("greenvilleGame:lumberBoardLevel", {
              level: Hx.level
            })
          })
        }),
        tabs: (0, ax.jsx)(FE, {
          tabs: [{
            id: "orders",
            label: Kx("greenvilleGame:lumberBoardOrders"),
            badge: vx > 0 && (0, ax.jsx)("span", {
              className: "GreenvilleBoardBadge Ready",
              children: Kx("greenvilleGame:lumberBoardReadyCount", {
                count: vx
              })
            })
          }, {
            id: "sell",
            label: Kx("greenvilleGame:lumberBoardSellHeading"),
            badge: Bx > 0 && (0, ax.jsx)("span", {
              className: "GreenvilleBoardBadge",
              children: Kx("greenvilleGame:lumberBoardSellHeld", {
                count: Bx
              })
            })
          }],
          selected: Hx.tab,
          onSelect: Ex.selectTab
        }),
        status: {
          speaker: Kx("greenvilleGame:lumberTimbertoothName"),
          line: rx
        },
        children: ["orders" === Hx.tab && (0, ax.jsx)(PH, {
          view: Hx,
          controller: Ex
        }), "sell" === Hx.tab && (0, ax.jsx)(YH, {
          view: Hx,
          controller: Ex
        })]
      })
    }

    function dH(xx) {
      let {
        controller: Ex
      } = xx;
      (0, dx.j)(CE, null);
      const {
        t: Hx
      } = (0, qx.J)(), Kx = Ex.getTracker();
      return null === Kx ? null : (0, ax.jsxs)(HE.b, {
        level: 3,
        surface: "hud",
        className: "GreenvilleTrackerCard",
        children: [(0, ax.jsx)("strong", {
          className: "GreenvilleTrackerTitle",
          children: Hx(`greenvilleGame:${Kx.titleKey}`)
        }), (0, ax.jsx)("ul", {
          className: "GreenvilleTrackerRows",
          children: Kx.items.map((xx => {
            let [Ex, Hx, Kx] = xx;
            return (0, ax.jsxs)("li", {
              className: Zx()("GreenvilleTrackerRow", {
                Done: Kx >= Hx
              }),
              children: [(0, ax.jsx)("span", {
                className: "GreenvilleTrackerIcon",
                "aria-hidden": "true",
                children: (0, ax.jsx)(Yx.e, {
                  itemName: Ex,
                  amount: 0
                })
              }), (0, ax.jsx)(nE, {
                item: Ex,
                className: "GreenvilleTrackerLabel"
              }), (0, ax.jsxs)("span", {
                className: "GreenvilleTrackerValue",
                children: [Math.min(Kx, Hx), "/", Hx]
              })]
            }, Ex)
          }))
        }), Kx.ready && (0, ax.jsx)("div", {
          className: "GreenvilleTrackerReady",
          role: "status",
          children: Hx("greenvilleGame:lumberTrackerReady")
        })]
      })
    }
    const GH = "greenvilleOreBuyerView",
      uH = {
        open: !1,
        lines: [],
        selected: 0,
        level: 1
      };
    class aH extends SE {
      constructor(xx, Ex, Hx) {
        super(uH, xx, Ex), this.sales = void 0, this.serverLines = [], this.select = xx => {
          this.set({
            ...this.getView(),
            selected: xx
          })
        }, this.sell = xx => {
          this.getView().lines.some((Ex => {
            let [Hx, , , Kx] = Ex;
            return Kx > 0 && (null === xx || xx === Hx)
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
        }, this.sales = new jE(Hx, this.onAnswersTimedOut)
      }
      Lp(xx) {
        if ("close" !== xx[0]) {
          const [, Ex, Hx] = xx, Kx = "open" === xx[0] ? xx[3] : null;
          null !== Kx && this.sales.takeAnswer(Kx);
          const rx = this.getView();
          if ((null !== Kx || "refresh" === xx[0]) && !rx.open) return;
          this.serverLines = Ex;
          const vx = Ex.findIndex((xx => xx[3] > 0));
          this.show({
            open: !0,
            lines: this.getLines(),
            selected: rx.open ? rx.selected : Math.max(0, vx),
            level: Hx
          })
        } else this.close()
      }
      dropPresses() {
        this.sales.clear()
      }
      getLines() {
        const xx = this.sales.getPending();
        return this.serverLines.map((Ex => {
          const [Hx, Kx, rx, , vx] = Ex;
          return xx.some((xx => null === xx || xx === Hx)) ? [Hx, Kx, rx, 0, vx] : Ex
        }))
      }
    }

    function RH(xx) {
      let {
        line: Ex,
        level: Hx
      } = xx;
      const {
        t: Kx
      } = (0, qx.J)(), [, , rx, vx, Bx] = Ex;
      return (0, ax.jsxs)(ax.Fragment, {
        children: [vx > 0 && (0, ax.jsx)("span", {
          className: "GreenvilleBoardBadge",
          children: Kx("greenvilleGame:oreBuyerHeld", {
            count: vx
          })
        }), rx > Hx && (0, ax.jsxs)("span", {
          className: "GreenvilleBoardBadge Muted",
          children: [(0, ax.jsx)(aE.c, {
            name: "lock"
          }), Kx("greenvilleGame:boardLevelBadge", {
            level: rx
          })]
        }), rx <= Hx && Bx && (0, ax.jsx)("span", {
          className: "GreenvilleBoardBadge GreenvilleOreRare",
          children: Kx("greenvilleGame:oreBuyerRare")
        })]
      })
    }

    function tH(xx) {
      let {
        line: Ex
      } = xx;
      return (0, ax.jsx)("span", {
        className: "GreenvilleOreSample",
        children: (0, ax.jsx)(wE, {
          item: Ex[0]
        })
      })
    }

    function AH(xx) {
      let {
        view: Ex,
        controller: Hx
      } = xx;
      const {
        t: Kx
      } = (0, qx.J)(), rx = Ex.lines[Ex.selected], [vx, Bx, ox, fx, cx] = rx, Tx = ox > Ex.level, px = Ex.lines.some((xx => xx[3] > 0));
      return (0, ax.jsxs)(gE, {
        icon: (0, ax.jsx)(tH, {
          line: rx
        }),
        name: (0, ax.jsx)(nE, {
          item: vx
        }),
        badges: (0, ax.jsx)(RH, {
          line: rx,
          level: Ex.level
        }),
        children: [(0, ax.jsxs)("dl", {
          className: "GreenvilleBoardFacts",
          children: [(0, ax.jsxs)("div", {
            children: [(0, ax.jsx)("dt", {
              children: Kx("greenvilleGame:boardYouHave")
            }), (0, ax.jsx)("dd", {
              className: Zx()("GreenvilleOreHeld", {
                None: 0 === fx
              }),
              children: fx.toLocaleString()
            })]
          }), (0, ax.jsxs)("div", {
            children: [(0, ax.jsx)("dt", {
              children: Kx("greenvilleGame:oreBuyerPriceEach")
            }), (0, ax.jsx)("dd", {
              children: (0, ax.jsx)(HH, {
                amount: Bx
              })
            })]
          })]
        }), cx && (0, ax.jsx)("p", {
          className: "GreenvilleBoardDescription",
          children: Kx("greenvilleGame:oreBuyerLegendary")
        }), Tx && (0, ax.jsxs)(ax.Fragment, {
          children: [(0, ax.jsx)("p", {
            className: "GreenvilleBoardHint",
            children: Kx("greenvilleGame:oreBuyerLocked", {
              level: ox
            })
          }), (0, ax.jsx)("p", {
            className: "GreenvilleBoardDescription",
            children: Kx("greenvilleGame:oreBuyerTip")
          })]
        }), (0, ax.jsxs)("div", {
          className: "GreenvilleBoardActions",
          children: [(0, ax.jsxs)(RE.m, {
            disabled: 0 === fx,
            onClick: () => {
              Hx.sell(vx)
            },
            children: [fx > 0 && Kx("greenvilleGame:oreBuyerSell", {
              count: fx
            }), 0 === fx && Kx("greenvilleGame:oreBuyerSellNone")]
          }), (0, ax.jsx)(RE.f, {
            disabled: !px,
            onClick: () => {
              Hx.sell(null)
            },
            children: Kx("greenvilleGame:oreBuyerSellAll")
          })]
        })]
      })
    }

    function bH(xx) {
      let {
        controller: Ex
      } = xx;
      const Hx = (0, dx.j)(GH, Ex.getView()),
        {
          t: Kx
        } = (0, qx.J)();
      return 0 === Hx.lines.length ? null : (0, ax.jsxs)(DE, {
        open: Hx.open,
        onDismiss: Ex.dismiss,
        title: Kx("greenvilleGame:oreBuyerTitle"),
        className: "GreenvilleOreBuyerBoard",
        headerExtra: (0, ax.jsx)(rH, {
          children: (0, ax.jsx)("span", {
            className: "GreenvilleBoardLevel",
            children: Kx("greenvilleGame:oreBuyerLevel", {
              level: Hx.level
            })
          })
        }),
        status: {
          speaker: Kx("greenvilleGame:oreBuyerName"),
          line: Kx("greenvilleGame:oreBuyerGreet")
        },
        children: [(0, ax.jsx)(XE, {
          roomy: !0,
          children: Hx.lines.map(((xx, Kx) => {
            const [rx, vx, Bx, ox, fx] = xx;
            return (0, ax.jsxs)(qE, {
              icon: (0, ax.jsx)(tH, {
                line: xx
              }),
              name: (0, ax.jsx)(nE, {
                item: rx
              }),
              selected: Kx === Hx.selected,
              locked: Bx > Hx.level && 0 === ox,
              className: Zx()("GreenvilleOreTile", {
                Legendary: fx
              }),
              onSelect: () => {
                Ex.select(Kx)
              },
              children: [(0, ax.jsx)(RH, {
                line: xx,
                level: Hx.level
              }), (0, ax.jsx)(HH, {
                amount: vx,
                inTile: !0
              })]
            }, rx)
          }))
        }), (0, ax.jsx)(AH, {
          view: Hx,
          controller: Ex
        })]
      })
    }
    const QH = {
      kind: "greet"
    };

    function nH(xx) {
      return xx.every((xx => {
        let [, , Ex, Hx] = xx;
        return Hx >= Ex
      }))
    }

    function wH(xx) {
      let [Ex, Hx, Kx, rx, vx, Bx] = xx;
      return {
        slot: Ex,
        nameKey: Hx,
        needs: Kx,
        exp: rx,
        gold: vx,
        Eo: Bx,
        ready: nH(Kx)
      }
    }

    function DH(xx, Ex) {
      let [, , Hx, Kx] = xx;
      return Ex ? Hx : Hx - Kx
    }

    function FH(xx, Ex) {
      let [Hx, Kx] = xx;
      return Hx === Ex.item && null !== Kx === Ex.golden
    }

    function XH(xx, Ex) {
      return (Ex.golden ? xx.goldenLines : xx.sellLines).find((xx => FH(xx, Ex)))
    }

    function qH(xx, Ex) {
      return "sell" === Ex.action ? IH(function(xx, Ex, Hx) {
        const Kx = xx => {
          if (null !== Ex && !FH(xx, Ex)) return xx;
          const [Kx, rx, vx, Bx, ox] = xx;
          return [Kx, rx, vx - DH(xx, Hx), Hx ? 0 : Bx, ox]
        };
        return {
          ...xx,
          sellLines: xx.sellLines.map(Kx),
          goldenLines: gH(xx.goldenLines.map(Kx))
        }
      }(xx, Ex.kind, Ex.all)) : "accept" === Ex.action ? function(xx, Ex) {
        var Hx;
        const {
          needs: Kx
        } = xx.orders[Ex], rx = xx => {
          const [Ex, Hx, rx, vx, Bx] = xx, ox = VH(Kx, xx);
          return ox ? [Ex, Hx, rx, Math.min(rx, vx + ox[2]), Bx] : xx
        };
        return {
          ...xx,
          tracked: null !== (Hx = xx.tracked) && void 0 !== Hx ? Hx : Ex,
          orders: xx.orders.map((xx => xx.slot === Ex ? {
            ...xx,
            Eo: !0
          } : xx)),
          sellLines: xx.sellLines.map(rx),
          goldenLines: xx.goldenLines.map(rx)
        }
      }(xx, Ex.slot) : "track" === Ex.action ? {
        ...xx,
        tracked: Ex.slot
      } : IH(function(xx, Ex) {
        const {
          needs: Hx
        } = xx.orders[Ex], Kx = xx => {
          const [Ex, Kx, rx, vx, Bx] = xx, ox = VH(Hx, xx);
          return ox ? [Ex, Kx, rx - ox[2], vx - ox[2], Bx] : xx
        };
        return {
          ...xx,
          sellLines: xx.sellLines.map(Kx),
          goldenLines: gH(xx.goldenLines.map(Kx)),
          delivering: [...xx.delivering, Ex]
        }
      }(xx, Ex.slot))
    }

    function gH(xx) {
      return xx.filter((xx => {
        let [, , Ex] = xx;
        return Ex > 0
      }))
    }

    function VH(xx, Ex) {
      let [Hx, Kx] = Ex;
      return xx.find((xx => {
        let [Ex, rx] = xx;
        return Ex === Hx && rx === Kx
      }))
    }

    function IH(xx) {
      const Ex = (Ex, Hx) => {
          const Kx = (null === Hx ? xx.sellLines : xx.goldenLines).find((xx => {
            let [Hx] = xx;
            return Hx === Ex
          }));
          return Kx ? Kx[2] : 0
        },
        Hx = xx.orders.map((Hx => {
          if (xx.delivering.includes(Hx.slot)) return Hx;
          const Kx = Hx.needs.map((xx => {
            let [Hx, Kx, rx] = xx;
            return [Hx, Kx, rx, Ex(Hx, Kx)]
          }));
          return {
            ...Hx,
            needs: Kx,
            ready: nH(Kx)
          }
        }));
      return {
        ...xx,
        orders: Hx
      }
    }

    function lH(xx) {
      let [, , , Ex, Hx] = xx;
      return [...Ex, ...Hx].reduce(((xx, Ex) => {
        let [, , Hx] = Ex;
        return xx + Hx
      }), 0)
    }
    const yH = "greenvilleFarmBoardView",
      UH = "greenvilleFarmTrackerView",
      kH = {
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
        line: QH
      };
    class MH extends SE {
      constructor(xx, Ex, Hx, Kx) {
        super(kH, xx, Hx), this.publishTracker = Ex, this.board = null, this.commands = void 0, this.tracker = null, this.tab = "orders", this.selectedOrder = 0, this.selectedProduce = null, this.line = QH, this.selectTab = xx => {
          this.tab = xx, this.set(this.getBoardView())
        }, this.selectOrder = xx => {
          this.selectedOrder = xx, this.set(this.getBoardView())
        }, this.selectProduce = xx => {
          this.selectedProduce = xx, this.set(this.getBoardView())
        }, this.accept = xx => {
          this.getView().orders[xx].Eo || this.queue({
            action: "accept",
            slot: xx
          })
        }, this.track = xx => {
          const Ex = this.getView();
          Ex.tracked !== xx && Ex.orders[xx].Eo && this.queue({
            action: "track",
            slot: xx
          })
        }, this.deliver = xx => {
          const Ex = this.getView(),
            Hx = Ex.orders[xx];
          Hx.Eo && Hx.ready && !Ex.delivering.includes(xx) && this.queue({
            action: "deliver",
            slot: xx
          })
        }, this.sell = (xx, Ex) => {
          this.queueSale({
            item: xx,
            golden: Ex
          }, !1)
        }, this.sellSpare = () => {
          this.queueSale(null, !1)
        }, this.sellAll = () => {
          this.queueSale(null, !0)
        }, this.onAnswersTimedOut = () => {
          this.getView().open && this.set(this.settleView())
        }, this.commands = new jE(((xx, Ex) => {
          Kx(function(xx, Ex) {
            return "sell" !== xx.action ? {
              farmAction: xx.action,
              farmSlot: xx.slot,
              greenvilleFarmRequestId: Ex
            } : xx.all ? {
              farmAction: "sellAll",
              greenvilleFarmRequestId: Ex
            } : null === xx.kind ? {
              farmAction: "sell",
              farmSellItem: null,
              greenvilleFarmRequestId: Ex
            } : {
              farmAction: xx.kind.golden ? "sellGolden" : "sell",
              farmSellItem: xx.kind.item,
              greenvilleFarmRequestId: Ex
            }
          }(xx, Ex))
        }), this.onAnswersTimedOut)
      }
      getTracker() {
        return this.tracker
      }
      Lp(xx) {
        if ("open" === xx[0]) {
          const Hx = xx[7],
            Kx = null === Hx ? null : this.commands.takeAnswer(Hx),
            rx = !this.getView().open;
          if (null !== Hx && rx) return;
          const vx = this.board;
          if (this.board = xx, rx) this.onReopened();
          else if (null !== Kx) {
            var Ex;
            this.line = null !== (Ex = function(xx, Ex, Hx) {
              const Kx = Hx[6] - Ex[6];
              if (Kx <= 0) return null;
              if ("deliver" === xx.action) return {
                kind: "delivered",
                nameKey: Ex[1][xx.slot][1],
                gold: Kx
              };
              const rx = lH(Ex) - lH(Hx);
              return "sell" === xx.action && rx > 0 ? {
                kind: "sold",
                count: rx,
                gold: Kx
              } : null
            }(Kx, vx, xx)) && void 0 !== Ex ? Ex : this.line
          }
          this.show(this.settleView())
        } else "close" === xx[0] ? this.close() : (this.tracker = null === xx[1] ? null : wH(xx[1]), this.publishTracker(this.tracker))
      }
      dropPresses() {
        this.commands.clear(), this.board = null
      }
      onReopened() {
        this.line = QH;
        const xx = this.toView(this.board).orders.find((xx => xx.Eo && xx.ready));
        xx && (this.tab = "orders", this.selectedOrder = xx.slot)
      }
      queueSale(xx, Ex) {
        const {
          sellLines: Hx,
          goldenLines: Kx
        } = this.getView();
        [...Hx, ...Kx].some((Hx => DH(Hx, Ex) > 0 && (null === xx || FH(Hx, xx)))) && this.queue({
          action: "sell",
          kind: xx,
          all: Ex
        })
      }
      toView(xx) {
        let [, Ex, Hx, Kx, rx, vx] = xx;
        return {
          open: !0,
          orders: Ex.map(wH),
          tracked: Hx,
          sellLines: Kx,
          goldenLines: rx,
          level: vx,
          delivering: [],
          tab: this.tab,
          selectedOrder: this.selectedOrder,
          selectedProduce: this.selectedProduce,
          line: this.line
        }
      }
      getBoardView() {
        let xx = this.toView(this.board);
        for (const Ex of this.commands.getPending()) xx = qH(xx, Ex);
        return {
          ...xx,
          selectedProduce: this.pickProduce(xx)
        }
      }
      settleView() {
        const xx = this.getBoardView();
        return this.commands.kp() && (this.selectedProduce = xx.selectedProduce), xx
      }
      pickProduce(xx) {
        var Ex, Hx;
        const Kx = this.selectedProduce;
        if (Kx && XH(xx, Kx)) return Kx;
        if (Kx) return {
          item: Kx.item,
          golden: !1
        };
        const [rx, vx] = null !== (Ex = null !== (Hx = xx.goldenLines[0]) && void 0 !== Hx ? Hx : xx.sellLines.find((xx => {
          let [, , Ex] = xx;
          return Ex > 0
        }))) && void 0 !== Ex ? Ex : xx.sellLines[0];
        return {
          item: rx,
          golden: null !== vx
        }
      }
      queue(xx) {
        this.commands.push(xx), this.set(this.getBoardView())
      }
    }
    var JH = Hx(1790);

    function eH() {
      const xx = (0, rx.useRef)(null);
      return (0, JH.b)(xx), (0, ax.jsx)("span", {
        ref: xx,
        className: "GreenvilleFarmSparkle",
        "aria-hidden": "true"
      })
    }

    function mH(xx) {
      let {
        item: Ex,
        golden: Hx
      } = xx;
      return (0, ax.jsx)("span", {
        className: Zx()("GreenvilleFarmProduce", {
          Golden: Hx
        }),
        children: (0, ax.jsx)(wE, {
          item: Ex
        })
      })
    }

    function LH(xx) {
      let {
        item: Ex,
        goldenNameKey: Hx
      } = xx;
      const {
        t: Kx
      } = (0, qx.J)();
      return null !== Hx ? (0, ax.jsx)("span", {
        className: "GreenvilleFarmGoldenName",
        children: Kx(Hx)
      }) : (0, ax.jsx)(nE, {
        item: Ex
      })
    }
    const OH = {
      New: "greenvilleGame:farmBoardNew",
      Accepted: "greenvilleGame:farmBoardAccepted",
      Tracking: "greenvilleGame:farmOrderTracking",
      Ready: "greenvilleGame:farmBoardReady"
    };

    function WH(xx, Ex) {
      return xx.Eo ? xx.ready ? "Ready" : Ex ? "Tracking" : "Accepted" : "New"
    }

    function iH(xx) {
      return xx.needs.some((xx => {
        let [, Ex] = xx;
        return null !== Ex
      }))
    }

    function zH(xx) {
      let {
        order: Ex
      } = xx;
      const [Hx, Kx] = Ex.needs[0];
      return (0, ax.jsx)(mH, {
        item: Hx,
        golden: null !== Kx
      })
    }

    function NH(xx) {
      let {
        state: Ex
      } = xx;
      const {
        t: Hx
      } = (0, qx.J)();
      return (0, ax.jsx)("span", {
        className: Zx()("GreenvilleBoardBadge GreenvilleFarmState", Ex),
        children: Hx(OH[Ex])
      })
    }

    function CH(xx) {
      let {
        needs: Ex
      } = xx;
      return (0, ax.jsx)("span", {
        className: "GreenvilleFarmNeeds",
        children: Ex.map((xx => {
          let [Ex, Hx, Kx, rx] = xx;
          const vx = rx >= Kx;
          return (0, ax.jsxs)("span", {
            className: Zx()("GreenvilleFarmNeed", {
              Met: vx,
              Golden: null !== Hx
            }),
            children: [(0, ax.jsx)("span", {
              className: "GreenvilleFarmNeedIcon",
              children: (0, ax.jsx)(mH, {
                item: Ex,
                golden: null !== Hx
              })
            }), (0, ax.jsx)("span", {
              className: "GreenvilleFarmNeedName",
              children: (0, ax.jsx)(LH, {
                item: Ex,
                goldenNameKey: Hx
              })
            }), (0, ax.jsxs)("span", {
              className: "GreenvilleFarmNeedCount",
              children: [vx && "\u2713 ", Math.min(rx, Kx), "/", Kx]
            })]
          }, `${Ex}|${Hx}`)
        }))
      })
    }

    function sH(xx) {
      let {
        order: Ex,
        inTile: Hx = !1
      } = xx;
      const {
        t: Kx
      } = (0, qx.J)();
      return (0, ax.jsxs)("span", {
        className: "GreenvilleFarmReward",
        children: [(0, ax.jsx)(HH, {
          amount: Ex.gold,
          inTile: Hx
        }), (0, ax.jsx)("span", {
          className: "GreenvilleFarmExp",
          children: Kx("greenvilleGame:boardExpGain", {
            exp: Ex.exp
          })
        })]
      })
    }

    function xK(xx) {
      let {
        view: Ex,
        controller: Hx
      } = xx;
      const {
        t: Kx
      } = (0, qx.J)(), rx = Ex.orders[Ex.selectedOrder], {
        slot: vx,
        nameKey: Bx,
        needs: ox,
        Eo: fx,
        ready: cx
      } = rx, Tx = vx === Ex.tracked, px = vH(vx, fx, Hx.accept), hx = ox.reduce(((xx, Ex) => {
        let [, , Hx, Kx] = Ex;
        return xx + Math.max(0, Hx - Kx)
      }), 0);
      return (0, ax.jsxs)(gE, {
        icon: (0, ax.jsx)(zH, {
          order: rx
        }),
        name: Kx(Bx),
        badges: (0, ax.jsxs)(ax.Fragment, {
          children: [(0, ax.jsx)(NH, {
            state: WH(rx, Tx)
          }), iH(rx) && (0, ax.jsx)("span", {
            className: "GreenvilleBoardBadge GreenvilleFarmGoldenBadge",
            children: Kx("greenvilleGame:farmBoardGolden")
          })]
        }),
        children: [(0, ax.jsx)(CH, {
          needs: ox
        }), (0, ax.jsx)("dl", {
          className: "GreenvilleBoardFacts",
          children: (0, ax.jsxs)("div", {
            children: [(0, ax.jsx)("dt", {
              children: Kx("greenvilleGame:farmBoardReward")
            }), (0, ax.jsx)("dd", {
              children: (0, ax.jsx)(sH, {
                order: rx
              })
            })]
          })
        }), (0, ax.jsxs)("div", {
          className: "GreenvilleBoardActions",
          children: [!fx && (0, ax.jsx)(RE.f, {
            onClick: px,
            children: Kx("greenvilleGame:farmOrderAccept")
          }), fx && Tx && (0, ax.jsxs)("span", {
            className: "GreenvilleFarmTracking",
            children: [(0, ax.jsx)(aE.c, {
              name: "crosshairs"
            }), Kx("greenvilleGame:farmOrderTracking")]
          }), fx && !Tx && (0, ax.jsx)(RE.ab, {
            onClick: () => {
              Hx.track(vx)
            },
            children: Kx("greenvilleGame:farmOrderTrack")
          }), fx && (0, ax.jsx)(RE.m, {
            disabled: !cx,
            loading: Ex.delivering.includes(vx),
            onClick: () => {
              Hx.deliver(vx)
            },
            children: Kx("greenvilleGame:farmOrderDeliver")
          }), fx && !cx && (0, ax.jsx)("span", {
            className: "GreenvilleBoardHint",
            children: Kx("greenvilleGame:farmBoardMissing", {
              count: hx
            })
          })]
        })]
      })
    }

    function EK(xx) {
      let {
        view: Ex,
        controller: Hx
      } = xx;
      const {
        t: Kx
      } = (0, qx.J)();
      return (0, ax.jsxs)(ax.Fragment, {
        children: [(0, ax.jsx)(XE, {
          roomy: !0,
          children: Ex.orders.map((xx => (0, ax.jsxs)(qE, {
            icon: (0, ax.jsx)(zH, {
              order: xx
            }),
            name: Kx(xx.nameKey),
            selected: xx.slot === Ex.selectedOrder,
            className: Zx()("GreenvilleFarmBasket", {
              WantsGolden: iH(xx)
            }),
            onSelect: () => {
              Hx.selectOrder(xx.slot)
            },
            children: [(0, ax.jsx)(NH, {
              state: WH(xx, xx.slot === Ex.tracked)
            }), (0, ax.jsx)(CH, {
              needs: xx.needs
            }), (0, ax.jsx)(sH, {
              order: xx,
              inTile: !0
            })]
          }, xx.slot)))
        }), (0, ax.jsx)(xK, {
          view: Ex,
          controller: Hx
        })]
      })
    }

    function HK(xx) {
      let {
        line: Ex,
        selected: Hx,
        onSelect: Kx
      } = xx;
      const [rx, vx, Bx, , ox] = Ex, fx = null !== vx;
      return (0, ax.jsxs)(qE, {
        icon: (0, ax.jsx)(mH, {
          item: rx,
          golden: fx
        }),
        name: (0, ax.jsx)(LH, {
          item: rx,
          goldenNameKey: vx
        }),
        selected: Hx,
        className: Zx()("GreenvilleFarmCrate", {
          Golden: fx,
          Empty: 0 === Bx
        }),
        onSelect: Kx,
        children: [fx && (0, ax.jsx)(eH, {}), Bx > 0 && (0, ax.jsxs)("span", {
          className: "GreenvilleBoardBadge GreenvilleFarmHeld",
          children: ["\xd7", Bx]
        }), (0, ax.jsx)(HH, {
          amount: ox,
          inTile: !0
        })]
      })
    }

    function KK(xx) {
      let {
        view: Ex,
        controller: Hx
      } = xx;
      const {
        t: Kx
      } = (0, qx.J)(), rx = [...Ex.sellLines, ...Ex.goldenLines], vx = rx.some((xx => DH(xx, !1) > 0)), Bx = rx.some((xx => DH(xx, !0) > 0));
      return (0, ax.jsxs)("div", {
        className: "GreenvilleFarmSign",
        children: [(0, ax.jsx)("h3", {
          className: "GreenvilleFarmSignBoard",
          children: Kx("greenvilleGame:farmBoardPrices")
        }), (0, ax.jsxs)("div", {
          className: "GreenvilleFarmSignActions",
          children: [(0, ax.jsx)(RE.f, {
            disabled: !vx,
            onClick: Hx.sellSpare,
            children: Kx("greenvilleGame:farmStallSellSurplus")
          }), (0, ax.jsx)(RE.W, {
            disabled: !Bx,
            onClick: Hx.sellAll,
            children: Kx("greenvilleGame:farmStallSellAll")
          })]
        })]
      })
    }

    function rK(xx) {
      let {
        line: Ex,
        controller: Hx
      } = xx;
      const {
        t: Kx
      } = (0, qx.J)(), [rx, vx, Bx, ox, fx] = Ex, cx = null !== vx, Tx = DH(Ex, !1);
      return (0, ax.jsxs)(gE, {
        icon: (0, ax.jsx)(mH, {
          item: rx,
          golden: cx
        }),
        name: (0, ax.jsx)(LH, {
          item: rx,
          goldenNameKey: vx
        }),
        badges: cx && (0, ax.jsx)("span", {
          className: "GreenvilleBoardBadge GreenvilleFarmGoldenBadge",
          children: Kx("greenvilleGame:farmBoardGolden")
        }),
        children: [cx && (0, ax.jsx)("p", {
          className: "GreenvilleBoardDescription",
          children: Kx("greenvilleGame:farmBoardGoldenBlurb")
        }), (0, ax.jsxs)("dl", {
          className: "GreenvilleBoardFacts",
          children: [(0, ax.jsxs)("div", {
            children: [(0, ax.jsx)("dt", {
              children: Kx("greenvilleGame:boardYouHave")
            }), (0, ax.jsx)("dd", {
              children: Bx
            })]
          }), ox > 0 && (0, ax.jsxs)("div", {
            children: [(0, ax.jsx)("dt", {
              children: Kx("greenvilleGame:farmBoardKept")
            }), (0, ax.jsx)("dd", {
              children: ox
            })]
          }), (0, ax.jsxs)("div", {
            children: [(0, ax.jsx)("dt", {
              children: Kx("greenvilleGame:farmBoardSpare")
            }), (0, ax.jsx)("dd", {
              children: Tx
            })]
          }), (0, ax.jsxs)("div", {
            children: [(0, ax.jsx)("dt", {
              children: Kx("greenvilleGame:farmBoardPriceEach")
            }), (0, ax.jsx)("dd", {
              children: (0, ax.jsx)(HH, {
                amount: fx
              })
            })]
          })]
        }), (0, ax.jsxs)("div", {
          className: "GreenvilleBoardActions",
          children: [Tx > 0 && (0, ax.jsx)(RE.m, {
            onClick: () => {
              Hx.sell(rx, cx)
            },
            children: Kx("greenvilleGame:farmBoardSell", {
              count: Tx
            })
          }), 0 === Bx && (0, ax.jsx)("span", {
            className: "GreenvilleBoardHint",
            children: Kx("greenvilleGame:farmStallNothing")
          }), Bx > 0 && 0 === Tx && (0, ax.jsx)("span", {
            className: "GreenvilleBoardHint",
            children: Kx("greenvilleGame:farmBoardAllKept")
          })]
        })]
      })
    }

    function vK(xx) {
      let {
        view: Ex,
        produce: Hx,
        controller: Kx
      } = xx;
      const {
        t: rx
      } = (0, qx.J)(), vx = xx => {
        const [Ex, rx] = xx;
        return (0, ax.jsx)(HK, {
          line: xx,
          selected: FH(xx, Hx),
          onSelect: () => {
            Kx.selectProduce({
              item: Ex,
              golden: null !== rx
            })
          }
        }, `${Ex}|${null!==rx}`)
      };
      return (0, ax.jsxs)(ax.Fragment, {
        children: [(0, ax.jsxs)(XE, {
          children: [(0, ax.jsx)(KK, {
            view: Ex,
            controller: Kx
          }), Ex.goldenLines.length > 0 && (0, ax.jsxs)(ax.Fragment, {
            children: [(0, ax.jsx)("h4", {
              className: "GreenvilleFarmSection Golden",
              children: rx("greenvilleGame:farmBoardGoldenCrops")
            }), Ex.goldenLines.map(vx), (0, ax.jsx)("hr", {
              className: "GreenvilleFarmSection"
            })]
          }), Ex.sellLines.map(vx)]
        }), (0, ax.jsx)(rK, {
          line: XH(Ex, Hx),
          controller: Kx
        })]
      })
    }

    function BK(xx) {
      let {
        controller: Ex
      } = xx;
      const Hx = (0, dx.j)(yH, Ex.getView()),
        {
          t: Kx
        } = (0, qx.J)(),
        rx = function(xx) {
          const {
            t: Ex
          } = (0, qx.J)();
          return "delivered" === xx.kind ? Ex("greenvilleGame:tillieDelivered", {
            order: Ex(xx.nameKey),
            gold: xx.gold
          }) : "sold" === xx.kind ? Ex("greenvilleGame:tillieSold", {
            count: xx.count,
            gold: xx.gold
          }) : Ex("greenvilleGame:tillieGreet")
        }(Hx.line),
        vx = Hx.selectedProduce;
      if (null === vx) return null;
      const Bx = function(xx) {
        return xx.orders.filter((xx => xx.Eo && xx.ready)).length
      }(Hx);
      return (0, ax.jsxs)(DE, {
        open: Hx.open,
        onDismiss: Ex.dismiss,
        title: Kx("greenvilleGame:farmBoardTitle"),
        className: "GreenvilleFarmBoard",
        headerExtra: (0, ax.jsx)(rH, {
          children: (0, ax.jsx)("span", {
            className: "GreenvilleBoardLevel",
            children: Kx("greenvilleGame:farmBoardLevel", {
              level: Hx.level
            })
          })
        }),
        tabs: (0, ax.jsx)(FE, {
          tabs: [{
            id: "orders",
            label: Kx("greenvilleGame:farmBoardOrdersTab"),
            badge: Bx > 0 && (0, ax.jsx)("span", {
              className: "GreenvilleBoardBadge GreenvilleFarmReadyBadge",
              children: Kx("greenvilleGame:farmBoardReadyCount", {
                count: Bx
              })
            })
          }, {
            id: "stall",
            label: Kx("greenvilleGame:farmBoardStallTab")
          }],
          selected: Hx.tab,
          onSelect: Ex.selectTab
        }),
        status: {
          speaker: Kx("greenvilleGame:farmTillieName"),
          line: rx
        },
        children: ["orders" === Hx.tab && (0, ax.jsx)(EK, {
          view: Hx,
          controller: Ex
        }), "stall" === Hx.tab && (0, ax.jsx)(vK, {
          view: Hx,
          produce: vx,
          controller: Ex
        })]
      })
    }
    var oK = Hx(64270);

    function fK(xx) {
      let {
        controller: Ex
      } = xx;
      (0, dx.j)(UH, null);
      const {
        t: Hx
      } = (0, qx.J)(), Kx = Ex.getTracker();
      return null === Kx ? null : (0, ax.jsxs)(HE.b, {
        level: 3,
        surface: "hud",
        className: "GreenvilleTrackerCard",
        children: [(0, ax.jsx)("strong", {
          className: "GreenvilleTrackerTitle",
          children: Hx(Kx.nameKey)
        }), (0, ax.jsx)("ul", {
          className: "GreenvilleTrackerRows",
          children: Kx.needs.map((xx => {
            let [Ex, Kx, rx, vx] = xx;
            return (0, ax.jsxs)("li", {
              className: Zx()("GreenvilleTrackerRow", {
                Done: vx >= rx,
                Golden: null !== Kx
              }),
              children: [(0, ax.jsx)("span", {
                className: "GreenvilleTrackerIcon",
                "aria-hidden": "true",
                children: (0, ax.jsx)(Yx.e, {
                  itemName: Ex,
                  amount: 0
                })
              }), (0, ax.jsx)("span", {
                className: "GreenvilleTrackerLabel",
                children: null === Kx ? (0, oK.e)(Hx, Ex) : Hx(Kx)
              }), (0, ax.jsxs)("span", {
                className: "GreenvilleTrackerValue",
                children: [Math.min(vx, rx), "/", rx]
              })]
            }, `${Ex}|${Kx}`)
          }))
        }), Kx.ready && (0, ax.jsx)("div", {
          className: "GreenvilleTrackerReady",
          role: "status",
          children: Hx("greenvilleGame:farmOrderReady")
        })]
      })
    }
    const cK = "greenvillePlaceView",
      TK = "greenvilleMoodView";
    class pK {
      constructor(xx, Ex) {
        this.publishPlace = xx, this.publishMood = Ex, this.place = null, this.mood = null
      }
      getPlace() {
        return this.place
      }
      getMood() {
        return this.mood
      }
      Lp(xx) {
        const Ex = performance.now();
        switch (xx[0]) {
          case "hudMood": {
            const [, Hx, Kx, rx, vx, Bx, ox] = xx;
            return this.mood = {
              energy: Hx,
              earningsPercent: Kx,
              breakEvenEnergy: rx,
              restedEndsAt: vx > 0 ? Ex + vx : 0,
              adBoosted: Bx,
              luckPercent: ox
            }, void this.publishMood(this.mood)
          }
          case "hudTown": {
            const [Ex, Hx, Kx] = xx;
            this.place = {
              kind: Ex,
              place: Hx,
              levels: Kx
            };
            break
          }
          case "hudJob": {
            const [Ex, Hx, Kx, rx, vx, Bx, ox, fx, cx] = xx;
            this.place = {
              kind: Ex,
              place: Hx,
              job: Kx,
              level: rx,
              expInto: vx,
              expNeeded: Bx,
              status: null === ox ? null : hK(ox),
              next: null === fx ? null : {
                item: fx[0],
                nameKey: fx[1],
                level: fx[2]
              },
              stats: cx.map((xx => {
                let [Ex, Hx, Kx, rx] = xx;
                return {
                  stat: Ex,
                  value: Hx,
                  max: Kx,
                  boosted: rx
                }
              }))
            };
            break
          }
          case "hudHome": {
            const [Hx, Kx, rx, vx, Bx, ox, fx, cx, Tx] = xx;
            this.place = {
              kind: Hx,
              houseName: Kx,
              ownerName: rx,
              isOwner: vx,
              visitorsAllowed: Bx,
              pvp: ox,
              parkour: fx,
              runStartedAt: cx < 0 ? null : this.getRunStart(Ex - cx),
              bestTimes: Tx.map((xx => {
                let [Ex, Hx] = xx;
                return {
                  playerName: Ex,
                  seconds: Hx
                }
              }))
            };
            break
          }
          case "hudSpleef": {
            const [Ex, Hx, Kx] = xx;
            this.place = {
              kind: Ex,
              eliminations: Hx,
              wins: Kx
            };
            break
          }
        }
        this.publishPlace(this.place)
      }
      getRunStart(xx) {
        var Ex;
        const Hx = "hudHome" === (null === (Ex = this.place) || void 0 === Ex ? void 0 : Ex.kind) ? this.place.runStartedAt : null;
        return null !== Hx && Math.abs(Hx - xx) < 500 ? Hx : xx
      }
    }

    function hK(xx) {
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
    var PK = Hx(5866),
      ZK = Hx(1319),
      jK = Hx(1124),
      YK = Hx(40256),
      SK = Hx(1452),
      dK = Hx(873);
    const GK = JSON.parse('{"e":{"constructionSiteA":{"name":"Construction Site A"},"quarry":{"name":"The Quarry","skill":"Mining"},"industry":{"name":"Demolition Yard","skill":"Demolition"},"market":{"name":"Market Street","skill":"Market"},"lumberMill":{"name":"Lumber Mill","skill":"Woodcutting"},"farm":{"name":"Greenville Farm","skill":"Farming"},"constructionSiteB":{"name":"Construction Site B"},"dealership":{"name":"Wheeler\'s Wheels"},"postOffice":{"name":"Post Office & Diner"},"station":{"name":"The Station"},"docks":{"name":"The Docks"}},"h":[[{"kind":"residential","name":"Hillside"},{"kind":"district","district":"quarry"},{"kind":"district","district":"industry"},{"kind":"residential","name":"Ridgeview"}],[{"kind":"residential","name":"Willow Gardens"},{"kind":"district","district":"constructionSiteA"},{"kind":"district","district":"market"},{"kind":"residential","name":"Maple Row"}],[{"kind":"residential","name":"Birchwood"},{"kind":"district","district":"farm"},{"kind":"district","district":"lumberMill"},{"kind":"district","district":"dealership"}],[{"kind":"residential","name":"Seaview"},{"kind":"district","district":"constructionSiteB"},{"kind":"residential","name":"Harbour Terrace"},{"kind":"residential","name":"Lighthouse Point"}]]}'),
      uK = dK.f.lp,
      aK = 1e3 * uK,
      RK = uK,
      tK = RK + 2 * uK,
      AK = 4 * tK + RK;

    function bK(xx, Ex, Hx) {
      return Ex >= xx.x0 && Ex <= xx.x1 && Hx >= xx.z0 && Hx <= xx.z1
    }
    const QK = GK.h,
      nK = Object.fromEntries(Object.entries(GK.e).map((xx => {
        let [Ex, {
          name: Hx
        }] = xx;
        return [Ex, Hx]
      })));

    function wK(xx, Ex) {
      return [aK + RK + xx * tK, aK + RK + Ex * tK]
    }

    function DK() {
      const xx = [];
      QK.forEach(((Ex, Hx) => {
        Ex.forEach(((Ex, Kx) => {
          if ("residential" !== Ex.kind) return;
          const [rx, vx] = wK(Kx, Hx);
          for (const [Hx, Bx, ox] of [
              [0, 0, "north"],
              [1, 0, "north"],
              [0, 1, "south"],
              [1, 1, "south"]
            ]) xx.push({
            chunk: [rx / uK + Hx, 0, vx / uK + Bx],
            facing: ox,
            neighbourhood: Ex.name
          })
        }))
      }));
      const Ex = aK + AK / 2,
        Hx = xx => {
          let {
            chunk: Hx
          } = xx;
          return Math.hypot(Hx[0] * uK + uK / 2 - Ex, Hx[2] * uK + uK / 2 - Ex)
        };
      return xx.sort(((xx, Ex) => Hx(xx) - Hx(Ex)))
    }
    const FK = {
        market: "Crate",
        demolition: "Moonstone Explosive",
        mining: "Iron Pickaxe",
        woodcutting: "Iron Axe",
        farming: "Wheat"
      },
      XK = {
        earningPower: "greenvilleGame:marketEarningPower",
        power: "greenvilleGame:demolitionPower",
        points: "greenvilleGame:demolitionPoints",
        depth: "greenvilleGame:miningDepth",
        value: "greenvilleGame:miningValue",
        backpack: "greenvilleGame:miningBackpack",
        luck: "greenvilleGame:luck"
      };

    function qK(xx, Ex) {
      switch (Ex) {
        case "quarry":
          return nK.quarry;
        case "demolitionYard":
          return nK.industry;
        case "marketStreet":
          return nK.market;
        case "farm":
          return nK.farm;
        case "lumberMill":
          return nK.lumberMill;
        case "supermarket":
          return xx("greenvilleGame:market");
        case "demolition":
        case "mining":
        case "woodcutting":
        case "farming":
          return xx(`greenvilleGame:${Ex}`)
      }
    }

    function gK(xx) {
      let {
        controller: Ex,
        children: Hx
      } = xx;
      (0, dx.j)(cK, null);
      const [Kx, vx] = (0, rx.useState)(null), [Bx, ox] = (0, rx.useState)(null);
      (0, PK.r)(Bx, ".RightElements"),
      function(xx) {
        const Ex = (0, YK.i)(jx.n),
          Hx = (0, jK.o)(ZK.j);
        (0, rx.useLayoutEffect)((() => {
          if (!xx || null === Ex || !Hx) return;
          const Kx = new ResizeObserver((() => {
            xx.style.setProperty("--greenville-top-bar-below", `${Math.ceil(Ex-xx.getBoundingClientRect().top)}px`)
          }));
          return Kx.observe(xx, {
            box: "border-box"
          }), () => {
            Kx.disconnect(), xx.style.removeProperty("--greenville-top-bar-below")
          }
        }), [xx, Ex, Hx])
      }(Kx);
      const fx = Ex.getPlace(),
        cx = "hudTown" === (null === fx || void 0 === fx ? void 0 : fx.kind) ? fx : null;
      return (0, ax.jsx)(jx.g, {
        placement: "topRight",
        children: (0, ax.jsx)("div", {
          ref: vx,
          className: "GreenvilleHudColumn",
          children: (0, ax.jsxs)("div", {
            ref: ox,
            className: "GreenvilleHudColumnStack",
            children: [Hx, cx && (0, ax.jsx)(IK, {
              levels: cx.levels
            }), "hudJob" === (null === fx || void 0 === fx ? void 0 : fx.kind) && (0, ax.jsx)(lK, {
              job: fx
            }), "hudHome" === (null === fx || void 0 === fx ? void 0 : fx.kind) && fx.bestTimes.length > 0 && (0, ax.jsx)(yK, {
              home: fx
            }), "hudSpleef" === (null === fx || void 0 === fx ? void 0 : fx.kind) && (0, ax.jsx)(HE.b, {
              level: 3,
              surface: "hud",
              className: "GreenvilleTrackerCard",
              children: (0, ax.jsx)(VK, {
                rows: [
                  ["greenvilleGame:spleefEliminations", fx.eliminations],
                  ["greenvilleGame:spleefWins", fx.wins]
                ]
              })
            })]
          })
        })
      })
    }

    function VK(xx) {
      let {
        rows: Ex
      } = xx;
      const {
        t: Hx
      } = (0, qx.J)();
      return (0, ax.jsx)("ul", {
        className: "GreenvilleTrackerRows",
        children: Ex.map((xx => {
          let [Ex, Kx] = xx;
          return (0, ax.jsxs)("li", {
            className: "GreenvilleTrackerRow",
            children: [(0, ax.jsx)("span", {
              className: "GreenvilleTrackerLabel",
              children: Hx(Ex)
            }), (0, ax.jsx)("span", {
              className: "GreenvilleTrackerValue",
              children: (0, xE.d)(Kx)
            })]
          }, Ex)
        }))
      })
    }

    function IK(xx) {
      let {
        levels: Ex
      } = xx;
      const {
        t: Hx
      } = (0, qx.J)();
      return (0, ax.jsxs)(HE.b, {
        level: 3,
        surface: "hud",
        className: "GreenvilleTrackerCard GreenvilleJobsStrip",
        children: [(0, ax.jsx)("strong", {
          className: "GreenvilleTrackerTitle",
          children: Hx("greenvilleGame:jobs")
        }), (0, ax.jsx)("ul", {
          className: "GreenvilleJobsStripJobs",
          children: Kx.map(((xx, Kx) => {
            const rx = Ex[Kx],
              vx = Hx(`greenvilleGame:${xx}`);
            return (0, ax.jsxs)("li", {
              className: Zx()("GreenvilleJobsStripJob", {
                Max: rx >= 50
              }),
              "aria-label": Hx("greenvilleGame:jobLevel", {
                job: vx,
                level: rx
              }),
              children: [(0, ax.jsx)("span", {
                className: "GreenvilleJobsStripIcon",
                "aria-hidden": "true",
                children: (0, ax.jsx)(Yx.e, {
                  itemName: FK[xx],
                  amount: 0
                })
              }), (0, ax.jsx)("span", {
                className: "GreenvilleJobsStripName",
                "aria-hidden": "true",
                children: vx
              }), (0, ax.jsx)("span", {
                className: "GreenvilleJobsStripLevel",
                "aria-hidden": "true",
                children: Hx("greenvilleGame:levelShort", {
                  level: rx
                })
              })]
            }, xx)
          }))
        })]
      })
    }

    function lK(xx) {
      let {
        job: {
          stats: Ex,
          next: Hx
        }
      } = xx;
      const {
        t: Kx
      } = (0, qx.J)();
      return (0, ax.jsxs)(ax.Fragment, {
        children: [Ex.length > 0 && (0, ax.jsx)(HE.b, {
          level: 3,
          surface: "hud",
          className: "GreenvilleTrackerCard",
          children: (0, ax.jsx)("ul", {
            className: "GreenvilleTrackerRows",
            children: Ex.map((xx => {
              let {
                stat: Ex,
                value: Hx,
                max: rx,
                boosted: vx
              } = xx;
              return (0, ax.jsxs)("li", {
                className: "GreenvilleTrackerRow",
                children: [(0, ax.jsx)("span", {
                  className: "GreenvilleTrackerLabel",
                  children: Kx(XK[Ex])
                }), (0, ax.jsxs)("span", {
                  className: Zx()("GreenvilleTrackerValue", {
                    Boosted: vx
                  }),
                  children: [(0, xE.d)(Hx), null !== rx && `/${(0,xE.d)(rx)}`]
                })]
              }, Ex)
            }))
          })
        }), null !== Hx && (0, ax.jsxs)(HE.b, {
          level: 3,
          surface: "hud",
          className: "GreenvilleTrackerCard GreenvilleNextUnlock",
          children: [(0, ax.jsx)("span", {
            className: "GreenvilleNextUnlockEyebrow",
            children: Kx("greenvilleGame:nextUnlock")
          }), (0, ax.jsxs)("div", {
            className: "GreenvilleNextUnlockBody",
            children: [(0, ax.jsx)("span", {
              className: "GreenvilleNextUnlockIcon",
              "aria-hidden": "true",
              children: (0, ax.jsx)(Yx.e, {
                itemName: Hx.item,
                amount: 0
              })
            }), (0, ax.jsxs)("span", {
              className: "GreenvilleNextUnlockText",
              children: [(0, ax.jsx)("strong", {
                className: "GreenvilleNextUnlockName",
                children: Kx(Hx.nameKey)
              }), (0, ax.jsx)("span", {
                className: "GreenvilleNextUnlockLevel",
                children: Kx("greenvilleGame:unlockAtLevel", {
                  level: Hx.level
                })
              })]
            })]
          })]
        })]
      })
    }

    function yK(xx) {
      let {
        home: Ex
      } = xx;
      const {
        t: Hx,
        selectedLanguage: Kx
      } = (0, qx.J)(), rx = (0, EH.m)("hiddenPlayerNames");
      return (0, ax.jsxs)(HE.b, {
        level: 3,
        surface: "hud",
        className: "GreenvilleTrackerCard",
        children: [(0, ax.jsxs)("strong", {
          className: "GreenvilleTrackerTitle GreenvilleBestTimesTitle",
          children: [(0, ax.jsx)(aE.c, {
            name: "trophy"
          }), Hx("greenvilleGame:parkourBestTimes")]
        }), (0, ax.jsx)("ol", {
          className: "GreenvilleTrackerRows",
          children: Ex.bestTimes.slice(0, 3).map(((xx, Ex) => {
            let {
              playerName: vx,
              seconds: Bx
            } = xx;
            return (0, ax.jsxs)("li", {
              className: Zx()("GreenvilleTrackerRow GreenvilleBestTime", {
                First: 0 === Ex
              }),
              children: [(0, ax.jsx)("span", {
                className: "GreenvilleBestTimeRank",
                children: Ex + 1
              }), (0, ax.jsx)("span", {
                className: "GreenvilleTrackerLabel",
                children: (0, SK.f)(vx, rx)
              }), (0, ax.jsx)("span", {
                className: "GreenvilleTrackerValue",
                children: Hx("greenvilleGame:parkourTime", {
                  seconds: Bx.toLocaleString(Kx.code, {
                    minimumFractionDigits: 1,
                    maximumFractionDigits: 1
                  })
                })
              })]
            }, `${Ex}|${vx}`)
          }))
        })]
      })
    }
    const UK = "greenvilleLevelUpsView";
    class kK {
      constructor(xx) {
        this.publishReveals = xx, this.reveals = [], this.token = 0, this.holdTimer = null, this.heldAfterToken = 0, this.holdFor = xx => {
          var Ex, Hx;
          this.dispose(), this.heldAfterToken = null !== (Ex = null === (Hx = this.reveals[0]) || void 0 === Hx ? void 0 : Hx.token) && void 0 !== Ex ? Ex : this.token, this.holdTimer = window.setTimeout((() => {
            this.holdTimer = null, this.publishReveals(this.getReveals())
          }), xx)
        }, this.celebrate = (xx, Ex) => {
          this.setReveals([...this.reveals, {
            kind: "celebration",
            celebration: xx,
            gold: Ex,
            token: ++this.token
          }])
        }, this.revealed = xx => {
          this.setReveals(this.reveals.filter((Ex => Ex.token !== xx)))
        }
      }
      getReveals() {
        return null === this.holdTimer ? this.reveals : this.reveals.filter((xx => xx.token <= this.heldAfterToken))
      }
      dispose() {
        null !== this.holdTimer && (window.clearTimeout(this.holdTimer), this.holdTimer = null)
      }
      Lp(xx) {
        const [Ex, Hx, Kx] = xx;
        this.setReveals([...this.reveals, {
          kind: "levelUp",
          job: Ex,
          level: Hx,
          unlocks: Kx.map((xx => {
            let [Ex, Hx, Kx] = xx;
            return {
              item: Ex,
              nameKey: Hx,
              level: Kx
            }
          })),
          token: ++this.token
        }])
      }
      setReveals(xx) {
        this.reveals = xx, this.publishReveals(this.getReveals())
      }
    }
    const MK = [{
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
      JK = {
        movedIn: "greenvilleGame:tutCelebrateMovedIn",
        firstGold: "greenvilleGame:tutCelebrateFirstGold",
        firstCar: "greenvilleGame:tutCelebrateFirstCar",
        lessonDone: "greenvilleGame:tutCelebrateLessonDone"
      },
      eK = Array.from({
        length: 16
      }, ((xx, Ex) => ({
        "--angle": 360 * Ex / 16 + Ex % 3 * 7 + "deg",
        "--distance": 5 + Ex % 4 * 1.2 + "rem",
        "--delay": Ex % 5 * 30 + "ms"
      })));

    function mK(xx) {
      let {
        controller: Ex
      } = xx;
      (0, dx.j)(UK, null);
      const Hx = Ex.getReveals();
      return 0 === Hx.length ? null : (0, Dx.createPortal)((0, ax.jsx)(LK, {
        reveal: Hx[0],
        onDone: Ex.revealed
      }, Hx[0].token), document.body)
    }

    function LK(xx) {
      let {
        reveal: Ex,
        onDone: Hx
      } = xx;
      const {
        t: Kx
      } = (0, qx.J)(), vx = (0, rx.useRef)(null), Bx = "levelUp" === Ex.kind ? Ex.unlocks : [], ox = 0 === Bx.length ? 2600 : 4200;
      return (0, rx.useLayoutEffect)((() => {
        const xx = document.querySelector(".GreenvilleTopBar");
        xx && vx.current.style.setProperty("--top-bar-bottom", `${xx.getBoundingClientRect().bottom}px`)
      }), []), (0, rx.useEffect)((() => {
        const xx = vx.current.animate(MK, {
          duration: ox,
          fill: "both"
        });
        return xx.onfinish = () => {
          Hx(Ex.token)
        }, () => {
          xx.onfinish = null, xx.cancel()
        }
      }), [Ex, ox, Hx]), (0, ax.jsxs)("div", {
        ref: vx,
        className: Zx()("GreenvilleLevelUpReveal", {
          Plain: 0 === Bx.length
        }),
        style: {
          "--reveal-ms": `${ox}ms`,
          "--unlock-count": Bx.length
        },
        role: "status",
        children: [Bx.length > 0 && (0, ax.jsx)("div", {
          className: "GreenvilleLevelUpRevealStage",
          "aria-hidden": "true",
          children: (0, ax.jsxs)("div", {
            className: "GreenvilleLevelUpRevealMover",
            children: [(0, ax.jsx)("div", {
              className: "GreenvilleLevelUpRevealRays"
            }), (0, ax.jsx)("div", {
              className: "GreenvilleLevelUpRevealGlow"
            }), (0, ax.jsx)("div", {
              className: "GreenvilleLevelUpRevealSparks",
              children: eK.map(((xx, Ex) => (0, ax.jsx)("span", {
                style: xx
              }, Ex)))
            }), (0, ax.jsx)("div", {
              className: "GreenvilleLevelUpRevealIcon",
              children: Bx.map((xx => (0, ax.jsx)("div", {
                className: "GreenvilleLevelUpRevealItem",
                children: (0, ax.jsx)(Yx.e, {
                  itemName: xx.item,
                  amount: 0
                })
              }, `${xx.level}|${xx.nameKey}`)))
            })]
          })
        }), (0, ax.jsxs)("div", {
          className: "GreenvilleLevelUpRevealText",
          children: ["levelUp" === Ex.kind && (0, ax.jsx)(OK, {
            levelUp: Ex
          }), "celebration" === Ex.kind && (0, ax.jsx)("span", {
            className: "GreenvilleLevelUpRevealName FullyFancyText",
            children: Kx(JK[Ex.celebration], {
              gold: (0, xE.d)(Ex.gold)
            })
          })]
        })]
      })
    }

    function OK(xx) {
      let {
        levelUp: {
          job: Ex,
          level: Hx,
          unlocks: Kx
        }
      } = xx;
      const {
        t: rx
      } = (0, qx.J)(), vx = rx(`greenvilleGame:${Ex}`);
      return (0, ax.jsxs)(ax.Fragment, {
        children: [Kx.length > 0 && (0, ax.jsxs)(ax.Fragment, {
          children: [(0, ax.jsx)("span", {
            className: "GreenvilleLevelUpRevealHeading SmallTextBold",
            children: rx("greenvilleGame:levelUpUnlockHeading", {
              job: vx,
              level: 1 === Kx.length ? Kx[0].level : Hx
            })
          }), (0, ax.jsx)("span", {
            className: "GreenvilleLevelUpRevealNames",
            children: Kx.map((xx => (0, ax.jsx)("span", {
              className: "GreenvilleLevelUpRevealName FullyFancyText",
              children: rx(xx.nameKey)
            }, `${xx.level}|${xx.nameKey}`)))
          })]
        }), 0 === Kx.length && (0, ax.jsxs)(ax.Fragment, {
          children: [(0, ax.jsx)("span", {
            className: "GreenvilleLevelUpRevealHeading SmallTextBold",
            children: rx("greenvilleGame:levelUpHeading")
          }), (0, ax.jsx)("span", {
            className: "GreenvilleLevelUpRevealName FullyFancyText",
            children: rx("greenvilleGame:jobLevel", {
              job: vx,
              level: Hx
            })
          })]
        })]
      })
    }
    const WK = "greenvilleMarketView";

    function iK(xx) {
      return xx.map((xx => {
        let [Ex, Hx, Kx, rx, vx, Bx] = xx;
        return {
          key: `${Ex}|${Hx}|${Kx}|${rx}|${vx}`,
          icon: Ex,
          target: [Hx, Kx, rx],
          item: vx,
          label: Bx
        }
      }))
    }

    function zK(xx, Ex) {
      return Ex > 0 ? xx + Ex : 0
    }
    class NK {
      constructor(xx) {
        this.ap = xx, this.view = null
      }
      getView() {
        return this.view
      }
      Lp(xx) {
        const Ex = performance.now();
        switch (xx[0]) {
          case "hide":
            this.view = null;
            break;
          case "marketPick": {
            const [Hx, Kx, rx, vx, Bx, ox] = xx;
            this.view = {
              job: {
                kind: Hx,
                goods: Kx,
                shelves: vx,
                speedyEndsAt: zK(Ex, Bx),
                onTimeEndsAt: zK(Ex, ox)
              },
              waypoints: iK(rx)
            };
            break
          }
          case "marketStock": {
            const [Hx, Kx, rx, vx, Bx] = xx;
            this.view = {
              job: {
                kind: Hx,
                goods: Kx,
                shelves: [],
                speedyEndsAt: zK(Ex, vx),
                onTimeEndsAt: zK(Ex, Bx)
              },
              waypoints: iK(rx)
            };
            break
          }
          case "marketDeliver": {
            const [Hx, Kx, rx, vx, Bx, ox] = xx;
            this.view = {
              job: {
                kind: Hx,
                parcelsLeft: Kx,
                delivered: rx,
                gold: vx,
                endsAt: Ex + ox
              },
              waypoints: iK(Bx)
            };
            break
          }
        }
        this.ap(this.view)
      }
    }
    var CK = Hx(40722);
    const sK = [{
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

    function xr(xx) {
      var Ex;
      let {
        controller: Hx
      } = xx;
      (0, dx.j)(WK, null);
      const Kx = null === (Ex = Hx.getView()) || void 0 === Ex ? void 0 : Ex.job;
      return "marketDeliver" !== (null === Kx || void 0 === Kx ? void 0 : Kx.kind) ? null : (0, ax.jsx)(jx.g, {
        placement: "topCentre",
        children: (0, ax.jsx)(Er, {
          endsAt: Kx.endsAt,
          delivered: Kx.delivered
        })
      })
    }

    function Er(xx) {
      let {
        endsAt: Ex,
        delivered: Hx
      } = xx;
      const {
        t: Kx
      } = (0, qx.J)(), vx = (0, CK.i)(Ex), Bx = (0, rx.useRef)(null), ox = (0, rx.useRef)(null), fx = (0, rx.useRef)({
        endsAt: Ex,
        delivered: Hx
      }), [cx, px] = (0, rx.useState)(null);
      return (0, rx.useLayoutEffect)((() => {
        const xx = Hx > fx.current.delivered ? Math.round((Ex - fx.current.endsAt) / 1e3) : 0;
        var Kx;
        (fx.current = {
          endsAt: Ex,
          delivered: Hx
        }, xx <= 0) || (px((Ex => {
          var Hx;
          return {
            seconds: xx,
            token: (null !== (Hx = null === Ex || void 0 === Ex ? void 0 : Ex.token) && void 0 !== Hx ? Hx : 0) + 1
          }
        })), (0, Tx.b)() || (null === (Kx = ox.current) || void 0 === Kx || Kx.cancel(), ox.current = Bx.current.animate(sK, {
          duration: 420,
          easing: "ease-out"
        })))
      }), [Ex, Hx]), (0, rx.useEffect)((() => () => {
        var xx;
        null === (xx = ox.current) || void 0 === xx || xx.cancel()
      }), []), (0, ax.jsxs)("div", {
        className: Zx()("GreenvilleMarketCountdown Market", {
          Urgent: vx < 10
        }),
        role: "timer",
        children: [(0, ax.jsx)("div", {
          ref: Bx,
          className: "GreenvilleMarketCountdownTime FullyFancyText",
          children: (0, CK.d)(vx)
        }), null !== cx && (0, ax.jsx)("div", {
          className: "GreenvilleMarketCountdownAdded FullyFancyText",
          onAnimationEnd: () => {
            px(null)
          },
          children: Kx("greenvilleGame:marketCountdownAdded", {
            seconds: cx.seconds
          })
        }, cx.token)]
      })
    }

    function Hr(xx) {
      var Ex;
      let {
        controller: Hx
      } = xx;
      (0, dx.j)(WK, null);
      const Kx = null === (Ex = Hx.getView()) || void 0 === Ex ? void 0 : Ex.job;
      return Kx ? (0, ax.jsxs)(HE.b, {
        level: 3,
        surface: "hud",
        className: "GreenvilleTrackerCard",
        children: ["marketDeliver" === Kx.kind && (0, ax.jsx)(vr, {
          shift: Kx
        }), "marketDeliver" !== Kx.kind && (0, ax.jsx)(Kr, {
          task: Kx
        })]
      }) : null
    }

    function Kr(xx) {
      let {
        task: Ex
      } = xx;
      const {
        t: Hx
      } = (0, qx.J)(), Kx = "marketPick" === Ex.kind && Ex.goods.every((xx => {
        let [, Ex] = xx;
        return 0 === Ex
      }));
      return (0, ax.jsxs)(ax.Fragment, {
        children: [(0, ax.jsx)("strong", {
          className: "GreenvilleTrackerTitle",
          children: Hx("marketPick" === Ex.kind ? "greenvilleGame:marketPanelOrder" : "greenvilleGame:marketPanelCrate")
        }), (0, ax.jsx)("ul", {
          className: "GreenvilleTrackerRows",
          children: Ex.goods.map((xx => {
            let [Ex, Kx, rx] = xx;
            return (0, ax.jsxs)("li", {
              className: Zx()("GreenvilleTrackerRow", {
                Done: 0 === Kx
              }),
              children: [(0, ax.jsx)("span", {
                className: "GreenvilleTrackerIcon",
                "aria-hidden": "true",
                children: (0, ax.jsx)(Yx.e, {
                  itemName: Ex,
                  amount: 0
                })
              }), (0, ax.jsx)("span", {
                className: "GreenvilleTrackerLabel",
                children: (0, oK.e)(Hx, Ex)
              }), (0, ax.jsxs)("span", {
                className: "GreenvilleTrackerValue",
                children: [rx - Kx, "/", rx]
              })]
            }, Ex)
          }))
        }), Kx && (0, ax.jsx)("div", {
          className: "GreenvilleTrackerReady",
          role: "status",
          children: Hx("greenvilleGame:marketPanelReturn")
        }), (0, ax.jsx)(rr, {
          speedyEndsAt: Ex.speedyEndsAt,
          onTimeEndsAt: Ex.onTimeEndsAt
        })]
      })
    }

    function rr(xx) {
      let {
        speedyEndsAt: Ex,
        onTimeEndsAt: Hx
      } = xx;
      const {
        t: Kx
      } = (0, qx.J)(), rx = (0, CK.i)(Ex), vx = (0, CK.i)(Hx);
      return rx > 0 ? (0, ax.jsx)("div", {
        className: "GreenvilleTrackerTip",
        children: Kx("greenvilleGame:marketPanelSpeedy", {
          seconds: rx
        })
      }) : vx > 0 ? (0, ax.jsx)("div", {
        className: "GreenvilleTrackerTip OnTime",
        children: Kx("greenvilleGame:marketPanelOnTime", {
          seconds: vx
        })
      }) : null
    }

    function vr(xx) {
      let {
        shift: Ex
      } = xx;
      const {
        t: Hx
      } = (0, qx.J)();
      return (0, ax.jsxs)(ax.Fragment, {
        children: [(0, ax.jsx)("strong", {
          className: "GreenvilleTrackerTitle",
          children: Hx("greenvilleGame:marketPanelDeliveries")
        }), (0, ax.jsxs)("ul", {
          className: "GreenvilleTrackerRows",
          children: [(0, ax.jsxs)("li", {
            className: "GreenvilleTrackerRow",
            children: [(0, ax.jsx)("span", {
              className: "GreenvilleTrackerLabel",
              children: Hx("greenvilleGame:marketPanelParcels")
            }), (0, ax.jsx)("span", {
              className: "GreenvilleTrackerValue",
              children: Ex.parcelsLeft
            })]
          }), (0, ax.jsxs)("li", {
            className: "GreenvilleTrackerRow",
            children: [(0, ax.jsx)("span", {
              className: "GreenvilleTrackerLabel",
              children: Hx("greenvilleGame:marketPanelDelivered")
            }), (0, ax.jsx)("span", {
              className: "GreenvilleTrackerValue",
              children: Ex.delivered
            })]
          }), (0, ax.jsxs)("li", {
            className: "GreenvilleTrackerRow",
            children: [(0, ax.jsx)("span", {
              className: "GreenvilleTrackerLabel",
              children: Hx("greenvilleGame:marketPanelEarned")
            }), (0, ax.jsx)("span", {
              className: "GreenvilleTrackerIcon",
              "aria-hidden": "true",
              children: (0, ax.jsx)(Yx.e, {
                itemName: "Gold Coin",
                amount: 0
              })
            }), (0, ax.jsx)("span", {
              className: "GreenvilleTrackerValue Gold",
              children: (0, xE.d)(Ex.gold)
            })]
          })]
        }), 0 === Ex.parcelsLeft && (0, ax.jsx)("div", {
          className: "GreenvilleTrackerReady",
          role: "status",
          children: Hx("greenvilleGame:marketPanelBackToBay")
        })]
      })
    }
    var Br = Hx(64141);
    const or = [1, .8, .2],
      fr = .02,
      cr = [];
    class Tr {
      constructor(xx, Ex) {
        this.api = xx, this.market = Ex, this.shelves = cr, this.goods = new Map
      }
      frame() {
        var xx;
        const Ex = null === (xx = this.market.getView()) || void 0 === xx ? void 0 : xx.job,
          Hx = "marketPick" === (null === Ex || void 0 === Ex ? void 0 : Ex.kind) ? Ex.shelves : cr;
        if (Hx !== this.shelves) {
          this.shelves = Hx;
          for (const [xx, Ex] of this.goods) {
            Hx.some((Ex => {
              let [Hx] = Ex;
              return Hx === xx
            })) || (this.disposeMeshes(Ex), this.goods.delete(xx))
          }
          for (const [xx, Ex] of Hx) this.goods.has(xx) || this.goods.set(xx, [this.buildMesh(Ex, !1), this.buildMesh(Ex, !0)])
        }
      }
      dispose() {
        for (const xx of this.goods.values()) this.disposeMeshes(xx);
        this.goods.clear(), this.shelves = cr
      }
      buildMesh(xx, Ex) {
        const Hx = [xx[0], xx[1], xx[2]],
          Kx = [],
          rx = [];
        for (let vx = 0; vx < xx.length; vx += 6) {
          const Bx = [xx[vx] - Hx[0] - fr, xx[vx + 1] - Hx[1] - fr, xx[vx + 2] - Hx[2] - fr],
            ox = [xx[vx + 3] - Hx[0] + fr, xx[vx + 4] - Hx[1] + fr, xx[vx + 5] - Hx[2] + fr],
            fx = [ox[0] - Bx[0], ox[1] - Bx[1], ox[2] - Bx[2]],
            cx = [(Bx[0] + ox[0]) / 2, (Bx[1] + ox[1]) / 2, (Bx[2] + ox[2]) / 2];
          Ex ? (0, Br.c)(Kx, rx, cx, fx, .06) : (0, Br.i)(Kx, rx, cx, fx)
        }
        return this.api.createGameMesh({
          positions: Kx,
          indices: rx
        }, {
          rgb: or,
          alpha: Ex ? .85 : .14
        }, Hx)
      }
      disposeMeshes(xx) {
        for (const Ex of xx) this.api.disposeGameMesh(Ex)
      }
    }
    const pr = {
        marketShelf: "cart-shopping",
        marketHouse: "house",
        marketDepot: "truck"
      },
      hr = {
        marketShelf: "shelf",
        marketHouse: "house",
        marketDepot: "plain"
      };

    function Pr(xx) {
      let {
        market: Ex,
        markers: Hx
      } = xx;
      (0, dx.j)(WK, null);
      const Kx = Ex.getView();
      if (null === Kx || void 0 === Kx || !Kx.waypoints.length) return null;
      const {
        job: rx,
        waypoints: vx
      } = Kx, Bx = "marketDeliver" === rx.kind ? [] : rx.goods;
      return (0, ax.jsx)("div", {
        className: "GreenvilleMarketWaypoints",
        children: vx.map((xx => {
          var Ex, Kx;
          return (0, ax.jsx)(Zr, {
            waypoint: xx,
            left: null !== (Ex = null === (Kx = Bx.find((Ex => {
              let [Hx] = Ex;
              return Hx === xx.item
            }))) || void 0 === Kx ? void 0 : Kx[1]) && void 0 !== Ex ? Ex : null,
            bind: Hx.waypoints.bindMarker(xx.key)
          }, xx.key)
        }))
      })
    }

    function Zr(xx) {
      let {
        waypoint: {
          icon: Ex,
          item: Hx,
          label: Kx
        },
        left: rx,
        bind: vx
      } = xx;
      return (0, ax.jsxs)(jr, {
        bind: vx,
        look: hr[Ex],
        label: Kx,
        children: [null !== Hx && (0, ax.jsx)("span", {
          className: "GreenvilleMarketWaypointItem",
          children: (0, ax.jsx)(Yx.e, {
            itemName: Hx,
            amount: 0
          })
        }), null !== rx && (0, ax.jsxs)("span", {
          className: "GreenvilleMarketWaypointCount SmallTextBold",
          children: ["\xd7", rx]
        }), null === Hx && (0, ax.jsx)(aE.c, {
          name: pr[Ex]
        })]
      })
    }

    function jr(xx) {
      let {
        bind: Ex,
        look: Hx,
        label: Kx,
        extra: rx,
        children: vx
      } = xx;
      return (0, ax.jsxs)("div", {
        ref: Ex,
        className: Zx()("GreenvilleMarketWaypoint", {
          House: "house" === Hx,
          Shelf: "shelf" === Hx
        }),
        children: ["house" === Hx && (0, ax.jsx)(Yr, {}), (0, ax.jsx)(HE.b, {
          level: "plain" === Hx ? 2 : 3,
          surface: "hud",
          className: "GreenvilleMarketWaypointBadge",
          children: vx
        }), rx, (0, ax.jsxs)("div", {
          className: "GreenvilleMarketWaypointLabels",
          children: [null !== Kx && (0, ax.jsx)("span", {
            className: "GreenvilleMarketWaypointLabel SmallTextBold",
            children: Kx
          }), (0, ax.jsx)("span", {
            className: "GreenvilleMarketWaypointDistance SmallTextBold"
          })]
        })]
      })
    }

    function Yr() {
      const xx = (0, rx.useRef)(null);
      return (0, JH.b)(xx), (0, ax.jsx)("span", {
        ref: xx,
        className: "GreenvilleMarketWaypointPulse"
      })
    }
    const Sr = {
      labels: "GreenvilleMarketWaypointLabels",
      distance: "GreenvilleMarketWaypointDistance"
    };
    class dr {
      constructor(xx) {
        this.market = xx, this.waypoints = new cx.b(Sr, "greenvilleGame:marketDistance")
      }
      frame(xx, Ex) {
        this.waypoints.setRender(xx);
        const Hx = this.market.getView();
        if (Hx && this.waypoints.hasMarkers())
          for (const {
              key: Kx,
              icon: rx,
              target: vx
            }
            of Hx.waypoints) {
            const [xx, Bx, ox] = vx;
            if (this.waypoints.update(Kx, xx, Bx + 1, ox, Ex), "marketShelf" === rx && "marketPick" === Hx.job.kind) {
              const Hx = null !== Ex && Math.hypot(xx - Ex[0], ox - Ex[2]) < 6;
              this.waypoints.toggleClass(Kx, "Near", Hx)
            }
          }
      }
    }
    const Gr = "greenvilleMapView",
      ur = {
        open: !1
      };
    class ar extends SE {
      constructor(xx, Ex, Hx) {
        super(ur, xx, Ex), this.nav = Hx, this.open = () => {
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
    var Rr = Hx(64548),
      tr = Hx(64561);
    const Ar = {
      Street: "St",
      Avenue: "Ave",
      Road: "Rd",
      Lane: "Ln"
    };

    function br(xx, Ex) {
      return Ex.map(((Ex, Hx) => {
        const Kx = Ex.lastIndexOf(" "),
          rx = Ex.slice(Kx + 1);
        let vx = Ar[rx];
        return void 0 === vx && (console.warn(`Greenville street "${Ex}" has no suffix abbreviation`), vx = rx), {
          axis: xx,
          line: Hx,
          name: Ex,
          shortName: Ex.slice(0, Kx),
          suffix: vx
        }
      }))
    }
    const Qr = {
        eastWest: br("eastWest", ["Hillcrest Road", "Oak Street", "Main Street", "Elm Street", "Harbour Road"]),
        northSouth: br("northSouth", ["Willow Lane", "Birch Avenue", "Market Street", "Maple Avenue", "Station Road"])
      },
      nr = {
        kind: "outside"
      };

    function wr(xx, Ex, Hx) {
      return 100 * (xx + 1) + Ex + (Hx ? 1 : 0)
    }

    function Dr(xx, Ex, Hx, Kx) {
      return {
        x0: aK + xx,
        z0: aK + Ex,
        x1: aK + xx + Hx - 1,
        z1: aK + Ex + Kx - 1
      }
    }
    let Fr = null;

    function Xr(xx, Ex, Hx, Kx) {
      if (Kx && "outside" !== Kx.kind) {
        const {
          box: Hx
        } = Kx;
        if (!bK(Hx, xx, Ex) && bK({
            x0: Hx.x0 - 2,
            z0: Hx.z0 - 2,
            x1: Hx.x1 + 2,
            z1: Hx.z1 + 2
          }, xx, Ex)) return Kx
      }
      return function(xx, Ex, Hx) {
        const {
          eastWest: Kx,
          northSouth: rx
        } = Qr;
        switch (xx.kind) {
          case "outside":
            return nr;
          case "street": {
            const Ex = xx.segment * tK + RK,
              Hx = xx.line * tK;
            return {
              kind: "street",
              box: "eastWest" === xx.axis ? Dr(Ex, Hx, tK - RK, RK) : Dr(Hx, Ex, RK, tK - RK),
              street: Qr[xx.axis][xx.line],
              block: 100 * (xx.segment + 1)
            }
          }
          case "junction": {
            const vx = Dr(xx.column * tK, xx.row * tK, RK, RK),
              Bx = [Kx[xx.row], rx[xx.column]],
              ox = "street" === (null === Hx || void 0 === Hx ? void 0 : Hx.kind) ? Hx.street : "junction" === (null === Hx || void 0 === Hx ? void 0 : Hx.kind) ? Hx.along : null,
              fx = ox && Bx.includes(ox) ? ox : Math.abs(Math.sin(Ex)) > Math.abs(Math.cos(Ex)) ? Bx[0] : Bx[1];
            return {
              kind: "junction",
              box: vx,
              along: fx,
              cross: fx === Bx[0] ? Bx[1] : Bx[0]
            }
          }
          case "plot": {
            const Ex = xx.column * tK + RK + xx.dx * RK,
              Hx = xx.row * tK + RK + xx.dz * RK,
              rx = 0 === xx.dz;
            return {
              kind: "plot",
              box: Dr(Ex, Hx, RK, RK),
              plotId: (vx = (aK + Ex) / RK, Bx = (aK + Hx) / RK, Fr || (Fr = new Map(DK().map(((xx, Ex) => {
                let {
                  chunk: Hx
                } = xx;
                return [`${Hx[0]},${Hx[2]}`, Ex + 1]
              })))), Fr.get(`${vx},${Bx}`)),
              number: wr(xx.column, 0 === xx.dx ? 30 : 70, rx),
              street: Kx[rx ? xx.row : xx.row + 1],
              neighbourhood: xx.neighbourhood
            }
          }
          case "tile": {
            const {
              column: Ex,
              row: Hx,
              district: rx
            } = xx;
            return {
              kind: "tile",
              box: Dr(Ex * tK + RK, Hx * tK + RK, tK - RK, tK - RK),
              district: rx,
              number: wr(Ex, 50, !0),
              street: Kx[Hx]
            }
          }
        }
        var vx, Bx
      }(function(xx, Ex) {
        const Hx = xx - aK,
          Kx = Ex - aK;
        if (Hx < 0 || Kx < 0 || Hx >= AK || Kx >= AK) return {
          kind: "outside"
        };
        const rx = Math.floor(Hx / tK),
          vx = Math.floor(Kx / tK),
          Bx = Hx - rx * tK - RK,
          ox = Kx - vx * tK - RK;
        if (Bx < 0 && ox < 0) return {
          kind: "junction",
          column: rx,
          row: vx
        };
        if (ox < 0) return {
          kind: "street",
          axis: "eastWest",
          line: vx,
          segment: rx
        };
        if (Bx < 0) return {
          kind: "street",
          axis: "northSouth",
          line: rx,
          segment: vx
        };
        const fx = QK[vx][rx];
        return "residential" === fx.kind ? {
          kind: "plot",
          column: rx,
          row: vx,
          dx: Math.floor(Bx / RK),
          dz: Math.floor(ox / RK),
          neighbourhood: fx.name
        } : {
          kind: "tile",
          column: rx,
          row: vx,
          district: fx.district
        }
      }(xx, Ex), Hx, Kx)
    }

    function qr(xx) {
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
    const gr = dK.f.lp,
      Vr = {
        origin: aK,
        size: AK,
        lK: -2 * gr,
        yK: 4 * gr
      },
      Ir = new Set(["quarry", "industry"]);
    const lr = {
        origin: 1562 * gr,
        size: 13 * gr,
        lK: 0,
        yK: 5 * gr
      },
      yr = Hx.p + "static/media/greenvilleSewers.9ca15fd9e781052910dd.png";
    var Ur = Hx(64567),
      kr = Hx(64557),
      Mr = Hx(41335),
      Jr = Hx(41332),
      er = Hx(891);
    const mr = dK.f.lp;
    class Lr {
      constructor(xx, Ex, Hx) {
        this.api = xx, this.map = Ex, this.canvas = document.createElement("canvas"), this.context = this.canvas.getContext("2d"), this.image = this.context.createImageData(mr, mr), this.columns = void 0, this.lowestLayer = void 0, this.layers = void 0, this.plots = void 0, this.baked = null, this.hP = !1, this.ids = new Uint16Array(mr * mr), this.tops = new Int32Array(mr * mr), this.edgeIds = new Uint16Array(mr), this.edgeTops = new Int32Array(mr), this.heights = void 0, this.versions = void 0, this.current = void 0, this.stale = void 0, this.painted = void 0, this.order = [], this.focus = {
          column: -1,
          row: -1
        }, this.colours = null, this.host = null, this.timer = null, this.cancelIdle = null, this.pass = xx => {
          this.cancelIdle = null;
          let Ex = !1;
          const Hx = performance.now();
          let Kx = !0;
          if (this.colours && this.host && this.host.clientWidth > 0)
            for (const rx of this.order) {
              if (!this.readVersions(rx)) continue;
              const vx = !xx.didTimeout && xx.timeRemaining() < 2;
              if (!Kx && (vx || performance.now() - Hx > 6)) {
                Ex = !0;
                break
              }
              Kx = !1, this.versions.set(this.current, rx * this.layers), this.paint(rx % this.columns, Math.floor(rx / this.columns), this.colours.lookup, this.colours.drawn)
            }
          this.schedule(Ex ? 0 : 500)
        };
        const {
          origin: Kx,
          size: rx,
          lK: vx,
          yK: Bx
        } = Ex.area;
        this.columns = rx / mr, this.lowestLayer = vx / mr, this.layers = (Bx - vx) / mr, this.plots = new Set(Hx.map((xx => {
          let {
            chunkX: Ex,
            chunkZ: Hx
          } = xx;
          return Hx * this.columns + Ex
        }))), this.heights = new Int32Array(rx * rx).fill(Mr.c), this.versions = new Float64Array(this.columns * this.columns * this.layers).fill(NaN), this.current = new Float64Array(this.layers), this.stale = new Uint8Array(this.columns * this.columns), this.painted = new Uint8Array(this.columns * this.columns), this.canvas.width = rx, this.canvas.height = rx, this.canvas.className = "GreenvilleNavMapTerrain", 0 !== Hx.length ? (this.focusOn(Kx + rx / 2, Kx + rx / 2), Promise.all([(0, Jr.e)(), this.drawBakedMap()]).then((xx => {
          let [Ex] = xx;
          this.colours = {
            lookup: Ex,
            drawn: Ex.getDrawnIds()
          }
        }), (xx => {
          console.error("Greenville map: block colours failed to load", xx)
        })), this.schedule(0)) : this.drawBakedMap()
      }
      mount(xx) {
        this.host = xx, null === xx || void 0 === xx || xx.replaceChildren(this.canvas)
      }
      focusOn(xx, Ex) {
        const {
          columns: Hx
        } = this, {
          origin: Kx
        } = this.map.area, rx = Math.min(Hx - 1, Math.max(0, Math.floor((xx - Kx) / mr))), vx = Math.min(Hx - 1, Math.max(0, Math.floor((Ex - Kx) / mr)));
        rx === this.focus.column && vx === this.focus.row || (this.focus = {
          column: rx,
          row: vx
        }, this.order = [...this.plots].sort(((xx, Ex) => Math.hypot(xx % Hx - rx, Math.floor(xx / Hx) - vx) - Math.hypot(Ex % Hx - rx, Math.floor(Ex / Hx) - vx))))
      }
      forget(xx, Ex) {
        const Hx = Ex * this.columns + xx;
        this.stale[Hx] = 1, this.versions.fill(NaN, Hx * this.layers, (Hx + 1) * this.layers)
      }
      dispose() {
        var xx, Ex;
        null !== this.timer && clearTimeout(this.timer), null === (xx = this.cancelIdle) || void 0 === xx || xx.call(this), this.host = null, this.hP = !0, null === (Ex = this.baked) || void 0 === Ex || Ex.close(), this.baked = null
      }
      async drawBakedMap() {
        try {
          const xx = await fetch(this.map.imageUrl);
          if (!xx.ok) throw new Error(`HTTP ${xx.status}`);
          const Ex = await createImageBitmap(await xx.blob(), {
            colorSpaceConversion: "none"
          });
          if (this.hP) return void Ex.close();
          this.baked = Ex, this.context.drawImage(Ex, 0, 0)
        } catch (xx) {
          console.error("Greenville map: the baked map failed to load", xx)
        }
      }
      schedule(xx) {
        this.timer = setTimeout((() => {
          this.timer = null, this.cancelIdle = (0, er.e)(this.pass, {
            timeoutMs: 1e3
          })
        }), xx)
      }
      readVersions(xx) {
        const {
          origin: Ex
        } = this.map.area, Hx = Ex / mr + xx % this.columns, Kx = Ex / mr + Math.floor(xx / this.columns);
        let rx = !1;
        for (let Bx = 0; Bx < this.layers; Bx++) {
          var vx;
          const Ex = null !== (vx = this.api.getChunkVersion(Hx, this.lowestLayer + Bx, Kx)) && void 0 !== vx ? vx : 0;
          this.current[Bx] = Ex, rx ||= Ex !== this.versions[xx * this.layers + Bx]
        }
        return rx
      }
      repaintIfPainted(xx, Ex) {
        const Hx = Ex * this.columns + xx;
        xx < this.columns && Ex < this.columns && 1 === this.painted[Hx] && this.versions.fill(NaN, Hx * this.layers, (Hx + 1) * this.layers)
      }
      storeHeights(xx, Ex) {
        const {
          size: Hx
        } = this.map.area;
        let Kx = !1,
          rx = !1;
        for (let vx = 0; vx < this.ids.length; vx++) {
          const Bx = vx % mr,
            ox = Math.floor(vx / mr),
            fx = (Ex * mr + ox) * Hx + xx * mr + Bx,
            cx = 0 === this.ids[vx] ? Mr.c : this.tops[vx];
          this.heights[fx] !== cx && (Kx ||= Bx === mr - 1, rx ||= ox === mr - 1, this.heights[fx] = cx)
        }
        Kx && this.repaintIfPainted(xx + 1, Ex), rx && this.repaintIfPainted(xx, Ex + 1)
      }
      readEdgeHeights(xx, Ex, Hx, Kx, rx) {
        const {
          origin: vx,
          size: Bx,
          lK: ox,
          yK: fx
        } = this.map.area;
        this.api.readColumnTops(xx, Ex, Hx, Kx, ox, fx, rx, this.edgeIds, this.edgeTops);
        const cx = Hx - xx;
        for (let Tx = 0; Tx < mr; Tx++) {
          const Hx = (Ex - vx + Math.floor(Tx / cx)) * Bx + xx - vx + Tx % cx;
          this.heights[Hx] = 0 === this.edgeIds[Tx] ? Mr.c : this.edgeTops[Tx]
        }
      }
      paint(xx, Ex, Hx, Kx) {
        const {
          origin: rx,
          size: vx,
          lK: Bx,
          yK: ox
        } = this.map.area, fx = Ex * this.columns + xx, cx = 1 === this.stale[fx];
        this.stale[fx] = 0;
        const Tx = rx + xx * mr,
          px = rx + Ex * mr,
          hx = vx - (xx + 1) * mr,
          {
            ids: Px,
            tops: Zx,
            heights: jx
          } = this;
        if (0 === this.current[0 - this.lowestLayer]) return void(cx && (this.context.clearRect(hx, Ex * mr, mr, mr), this.baked && this.context.drawImage(this.baked, hx, Ex * mr, mr, mr, hx, Ex * mr, mr, mr), Px.fill(0), this.storeHeights(xx, Ex)));
        this.painted[fx] = 1, this.api.readColumnTops(Tx, px, Tx + mr, px + mr, Bx, ox, Kx, Px, Zx), this.storeHeights(xx, Ex), this.plots.has(fx - 1) || this.readEdgeHeights(Tx - 1, px, Tx, px + mr, Kx), this.plots.has(fx - this.columns) || this.readEdgeHeights(Tx, px - 1, Tx + mr, px, Kx);
        const Yx = this.image.data;
        for (let Sx = 0; Sx < mr; Sx++)
          for (let Kx = 0; Kx < mr; Kx++) {
            const rx = 4 * (Sx * mr + mr - 1 - Kx),
              Bx = Px[Sx * mr + Kx];
            if (0 === Bx) {
              Yx[rx + 3] = 0;
              continue
            }
            const ox = xx * mr + Kx,
              fx = Ex * mr + Sx;
            Hx.drawPixel(Yx, rx, Bx, Zx[Sx * mr + Kx], jx[(fx - 1) * vx + ox], jx[fx * vx + ox - 1])
          }
        this.context.putImageData(this.image, hx, Ex * mr)
      }
    }
    const Or = 5 * Math.PI / 180,
      Wr = {
        u: NaN,
        v: NaN,
        left: NaN,
        top: NaN,
        scale: NaN,
        heading: NaN
      };
    class ir {
      constructor(xx) {
        this.onTerrainHost = xx, this.terrainHost = null, this.xh = null, this.worldResize = null, this.worldPx = {
          width: 0,
          height: 0
        }, this.arrowTrack = null, this.arrow = null, this.written = {
          ...Wr
        }, this.goalTrack = null, this.goal = null, this.mountTerrain = xx => {
          this.terrainHost = xx, this.onTerrainHost()
        }, this.mountWorld = xx => {
          var Ex;
          this.xh = xx, this.written = {
            ...Wr
          }, null === (Ex = this.worldResize) || void 0 === Ex || Ex.disconnect(), this.worldResize = null, xx && (this.worldResize = new ResizeObserver((xx => {
            let [Ex] = xx;
            this.worldPx = {
              width: Ex.contentRect.width,
              height: Ex.contentRect.height
            }, this.written.scale = NaN
          })), this.worldResize.observe(xx))
        }, this.mountArrow = xx => {
          var Ex;
          this.arrowTrack = xx, this.arrow = null !== (Ex = null === xx || void 0 === xx ? void 0 : xx.querySelector(".GreenvilleNavArrow")) && void 0 !== Ex ? Ex : null, this.written = {
            ...Wr
          }
        }, this.mountGoal = xx => {
          this.goalTrack = xx, xx && (xx.hidden = null === this.goal), this.written.left = NaN
        }
      }
      setGoal(xx) {
        this.goal = xx, this.goalTrack && (this.goalTrack.hidden = null === xx), this.written.left = NaN
      }
      write(xx, Ex, Hx, Kx, rx, vx, Bx) {
        const {
          xh: ox,
          arrowTrack: fx,
          arrow: cx,
          written: Tx
        } = this;
        if (!ox || !fx || !cx) return;
        const px = Math.abs(Math.atan2(Math.sin(Hx - Tx.heading), Math.cos(Hx - Tx.heading))),
          hx = vx !== Tx.scale,
          {
            width: Px,
            height: Zx
          } = this.worldPx,
          jx = hx || !(Math.hypot((Kx - Tx.left) * Px, (rx - Tx.top) * Zx) < 1),
          Yx = hx || !(Math.hypot(xx - Tx.u, Ex - Tx.v) * Math.min(Px, Zx) * vx < 1);
        jx && (this.written.left = Kx, this.written.top = rx, ox.style.transform = `translate(${100*Kx}%, ${100*rx}%) scale(${vx})`, this.writeGoal(Kx, rx, vx)), Yx && (this.written.u = xx, this.written.v = Ex, fx.style.transform = `translate(${100*xx}%, ${100*Ex}%)`), (hx || px >= Or) && (cx.style.transform = `translate(-50%, -50%) scale(${1/vx}) rotate(${180+180*Hx/Math.PI}deg)`, this.written.heading = Hx), hx && (ox.style.setProperty("--greenville-map-unzoom", String(1 / vx)), ox.style.setProperty("--greenville-map-fade", String(Bx)), this.written.scale = vx)
      }
      writeGoal(xx, Ex, Hx) {
        const {
          goal: Kx,
          goalTrack: rx
        } = this;
        if (!Kx || !rx) return;
        const vx = xx + Kx[0] * Hx - .5,
          Bx = Ex + Kx[1] * Hx - .5,
          ox = Math.min(1, .4 / Math.max(Math.abs(vx), Math.abs(Bx)));
        rx.style.transform = `translate(${100*(.5+vx*ox)}%, ${100*(.5+Bx*ox)}%)`
      }
    }
    const zr = "greenvilleNavAddress",
      Nr = "greenvilleNavPlots",
      Cr = "greenvilleNavMarkers",
      sr = {
        kind: "outside"
      };
    class xv {
      constructor(xx, Ex, Hx, Kx) {
        this.map = xx, this.publishAddress = Ex, this.publishPlots = Hx, this.publishMarkers = Kx, this.address = sr, this.addressKey = qr(sr), this.block = {
          x: NaN,
          y: NaN,
          z: NaN
        }, this.inSewers = !1, this.plots = void 0, this.markers = [], this.terrain = null, this.minimap = void 0, this.homeGate = null, this.fullMap = void 0, this.fullMapOpen = !1, this.fullMapZoom = kr.h, this.zoom = 0, this.lastFrameMs = NaN, this.reducedMotion = null, this.logLocalScale = void 0, this.placeTerrain = () => {
          this.terrain.mount(this.fullMapOpen && this.fullMap.terrainHost ? this.fullMap.terrainHost : this.minimap.terrainHost)
        }, this.minimap = new ir(this.placeTerrain), this.fullMap = new ir(this.placeTerrain);
        const {
          origin: rx,
          size: vx
        } = xx.area;
        this.logLocalScale = Math.log(vx / 80), this.plots = {
          plots: (xx.city ? DK() : []).map(((xx, Ex) => {
            let {
              chunk: Hx,
              facing: Kx
            } = xx;
            return {
              plotId: Ex + 1,
              chunkX: Hx[0] - rx / dK.f.lp,
              chunkZ: Hx[2] - rx / dK.f.lp,
              facing: Kx,
              state: "vacant",
              mine: !1
            }
          })),
          animate: !1
        }
      }
      start(xx) {
        this.terrain = new Lr(xx, this.map, this.plots.plots)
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
          origin: Ex,
          size: Hx
        } = this.map.area;
        this.minimap.setGoal(xx && [(Ex + Hx - xx.x) / Hx, (xx.z - Ex) / Hx])
      }
      Lp(xx) {
        const Ex = [...this.plots.plots];
        for (const [vx, Bx, ox] of "plotsAll" === xx[0] ? xx[1] : [xx[1]]) {
          const xx = Ex[vx - 1];
          var Hx;
          if (xx.state === Bx && xx.mine === ox || (Ex[vx - 1] = {
              ...xx,
              state: Bx,
              mine: ox
            }), xx.state !== Bx) null === (Hx = this.terrain) || void 0 === Hx || Hx.forget(xx.chunkX, xx.chunkZ)
        }
        this.plots = {
          plots: Ex,
          animate: "plotsOne" === xx[0]
        };
        const Kx = Ex.find((xx => xx.mine)),
          rx = this.map.area.origin / dK.f.lp;
        this.homeGate = Kx ? function(xx, Ex, Hx) {
          const Kx = xx[0] * uK,
            rx = xx[2] * uK,
            vx = uK / 2 + .5;
          return "north" === Ex ? [Kx + vx, rx - Hx] : [Kx + uK - vx, rx + uK + Hx]
        }([Kx.chunkX + rx, 0, Kx.chunkZ + rx], Kx.facing, 1) : null, this.publishPlots(this.plots)
      }
      receiveMarkers(xx) {
        this.markers = xx.map((xx => {
          const [Ex, Hx] = [this.toMapUnits(xx[2]), this.toMapUnits(xx[3])];
          return "mapPlace" === xx[0] ? {
            kind: "place",
            place: xx[1],
            x: Ex,
            z: Hx
          } : {
            kind: "npc",
            face: null === xx[1] ? "npc" : `npc_${xx[1]}`,
            x: Ex,
            z: Hx
          }
        })), this.publishMarkers(this.markers)
      }
      setFullMapOpen(xx) {
        xx !== this.fullMapOpen && (this.fullMapOpen = xx, this.fullMapZoom = kr.h, this.placeTerrain())
      }
      setFullMapZoom(xx) {
        this.fullMapZoom = xx
      }
      frame(xx, Ex, Hx) {
        if (!Ex) return;
        const Kx = Math.floor(Ex[0]),
          rx = Math.floor(Ex[1]),
          vx = Math.floor(Ex[2]),
          {
            origin: Bx,
            size: ox
          } = this.map.area;
        if (Kx !== this.block.x || rx !== this.block.y || vx !== this.block.z) {
          Kx === this.block.x && vx === this.block.z || (this.terrain.focusOn(Kx, vx), this.address = Xr(Kx, vx, xx.cameraHeading, this.address)), this.block = {
            x: Kx,
            y: rx,
            z: vx
          };
          const Ex = this.map.city && (fx = this.address, cx = rx, Tx = this.inSewers, !(cx >= (Tx ? -1 : -3)) && ("street" === fx.kind || "junction" === fx.kind || "tile" === fx.kind && !Ir.has(fx.district))),
            Hx = qr(this.address);
          Hx === this.addressKey && Ex === this.inSewers || (this.addressKey = Hx, this.inSewers = Ex, this.publishAddress(this.address))
        }
        var fx, cx, Tx;
        const px = performance.now(),
          hx = function(xx, Ex, Hx, Kx) {
            return !xx || Kx || "tile" === Ex.kind && "quarry" === Ex.district ? 1 : Hx || "plot" !== Ex.kind && "tile" !== Ex.kind ? 0 : 1
          }(this.map.city, this.address, Hx, this.inSewers);
        if (this.zoom !== hx) {
          this.reducedMotion ??= window.matchMedia("(prefers-reduced-motion: reduce)");
          const xx = this.reducedMotion.matches ? 1 : 1 - Math.exp(-(px - this.lastFrameMs) / 150);
          this.zoom += (hx - this.zoom) * (Number.isNaN(xx) ? 1 : xx), Math.abs(hx - this.zoom) < .002 && (this.zoom = hx)
        }
        this.lastFrameMs = px;
        const Px = (Bx + ox - Ex[0]) / ox,
          Zx = (Ex[2] - Bx) / ox,
          jx = xx.cameraHeading;
        if (this.fullMapOpen) {
          const {
            zoom: xx,
            x: Ex,
            y: Hx
          } = this.fullMapZoom;
          this.fullMap.write(Px, Zx, jx, Ex, Hx, xx, 0)
        } else if (this.isMapShown()) {
          const xx = Math.exp(this.zoom * this.logLocalScale),
            Ex = Px + (.5 - Px) * this.zoom - Px * xx,
            Hx = Zx + (.5 - Zx) * this.zoom - Zx * xx;
          this.minimap.write(Px, Zx, jx, Ex, Hx, xx, this.zoom)
        }
      }
      toMapUnits(xx) {
        return (xx - this.map.area.origin) / dK.f.lp
      }
    }
    const Ev = AK / dK.f.lp,
      Hv = `matrix(-1 0 0 1 ${Ev} 0)`,
      Kv = .08,
      rv = [{
        transform: "scaleY(0)"
      }, {
        transform: "scaleY(1)"
      }],
      vv = [{
        opacity: 1
      }, {
        opacity: 0
      }],
      Bv = {
        quarry: FK.mining,
        industry: FK.demolition,
        market: FK.market,
        lumberMill: FK.woodcutting,
        farm: FK.farming,
        dealership: "Light Blue Car"
      },
      ov = {
        drillBay: FK.mining,
        vanBay: "Yellow Kart",
        carPickup: "Light Blue Car",
        demolitionPit: FK.demolition,
        farmField: FK.farming,
        woods: FK.woodcutting
      },
      fv = QK.flatMap(((xx, Ex) => xx.map(((xx, Hx) => ({
        tile: xx,
        x: 1 + 3 * Hx,
        z: 1 + 3 * Ex
      }))))),
      cv = fv.flatMap((xx => {
        let {
          tile: Ex,
          x: Hx,
          z: Kx
        } = xx;
        return "residential" === Ex.kind ? [] : [{
          tile: Ex,
          x: Hx,
          z: Kx
        }]
      })),
      Tv = fv.flatMap((xx => {
        let {
          tile: Ex,
          x: Hx,
          z: Kx
        } = xx;
        return "residential" === Ex.kind ? [{
          name: Ex.name,
          x: Hx,
          z: Kx
        }] : []
      })),
      pv = [...Qr.eastWest, ...Qr.northSouth],
      hv = {
        "--greenville-sewers-fog": 32 / (2 * AK) * 100 + "%"
      },
      Pv = {
        "--greenville-map-tile": 2 / Ev * 100 + "cqw"
      };

    function Zv(xx, Ex) {
      return {
        left: (Ev - xx) / Ev * 100 + "%",
        top: Ex / Ev * 100 + "%"
      }
    }

    function jv(xx) {
      let {
        axis: Ex,
        line: Hx
      } = xx;
      const Kx = .3,
        rx = 3 * Hx + Kx,
        vx = Ev - .6;
      return "eastWest" === Ex ? {
        x: Kx,
        y: rx,
        width: vx,
        height: .4
      } : {
        x: rx,
        y: Kx,
        width: .4,
        height: vx
      }
    }

    function Yv(xx) {
      let {
        controller: Ex,
        full: Hx = !1
      } = xx;
      const Kx = Hx ? Ex.fullMap : Ex.minimap;
      (0, dx.j)(Nr, null), (0, dx.j)(zr, null);
      const rx = Ex.isInSewers(),
        {
          plots: vx,
          animate: Bx
        } = Ex.getPlots(),
        {
          city: ox
        } = Ex.map;
      return (0, ax.jsxs)("div", {
        className: Zx()("GreenvilleNavMap", {
          Full: Hx,
          Sewers: rx
        }),
        style: Hx ? Pv : void 0,
        children: [(0, ax.jsx)("div", {
          className: "GreenvilleNavMapWorld",
          ref: Kx.mountWorld,
          children: (0, ax.jsxs)("div", {
            className: "GreenvilleNavMapPlane",
            children: [ox && (0, ax.jsx)("svg", {
              className: "GreenvilleNavMapPlan",
              viewBox: `0 0 ${Ev} ${Ev}`,
              preserveAspectRatio: "none",
              shapeRendering: "crispEdges",
              children: (0, ax.jsxs)("g", {
                transform: Hv,
                children: [(0, ax.jsx)("rect", {
                  className: "GreenvilleNavGround",
                  width: Ev,
                  height: Ev
                }), pv.map((xx => (0, ax.jsx)("rect", {
                  className: "GreenvilleNavRoad",
                  ...jv(xx)
                }, xx.name))), cv.map((xx => {
                  let {
                    tile: Ex,
                    x: Hx,
                    z: Kx
                  } = xx;
                  return (0, ax.jsx)("rect", {
                    className: "GreenvilleNavDistrict",
                    "data-district": Ex.district,
                    x: Hx,
                    y: Kx,
                    width: 2,
                    height: 2
                  }, Ex.district)
                })), vx.map((xx => (0, ax.jsx)(Gv, {
                  plot: xx,
                  animate: Bx
                }, xx.plotId)))]
              })
            }), (0, ax.jsx)("div", {
              className: "GreenvilleNavMapTerrainHost",
              ref: Kx.mountTerrain
            }), ox && (0, ax.jsxs)(ax.Fragment, {
              children: [(0, ax.jsx)("svg", {
                className: "GreenvilleNavMapLots",
                viewBox: `0 0 ${Ev} ${Ev}`,
                preserveAspectRatio: "none",
                children: (0, ax.jsx)("g", {
                  transform: Hv,
                  children: vx.map((xx => (0, ax.jsx)("rect", {
                    className: Zx()("GreenvilleNavLot", {
                      Vacant: "vacant" === xx.state,
                      Loading: "loading" === xx.state,
                      Mine: xx.mine
                    }),
                    x: xx.chunkX + Kv,
                    y: xx.chunkZ + Kv,
                    width: .84,
                    height: .84
                  }, xx.plotId)))
                })
              }), rx && (0, ax.jsx)("img", {
                className: "GreenvilleNavSewers",
                src: yr,
                alt: "",
                draggable: !1
              }), cv.map((xx => {
                let {
                  tile: Ex,
                  x: Hx,
                  z: Kx
                } = xx;
                const rx = Bv[Ex.district];
                return rx && (0, ax.jsx)("span", {
                  className: "GreenvilleNavPin GreenvilleNavLandmark",
                  style: Zv(Hx + 1, Kx + 1),
                  children: (0, ax.jsx)(Yx.e, {
                    itemName: rx,
                    amount: 0
                  })
                }, Ex.district)
              })), Hx && (0, ax.jsx)(Sv, {}), (0, ax.jsx)(dv, {
                controller: Ex
              })]
            }), (0, ax.jsxs)("div", {
              className: "GreenvilleNavArrowTrack",
              ref: Kx.mountArrow,
              children: [rx && (0, ax.jsx)("div", {
                className: "GreenvilleNavSewersFog",
                style: hv
              }), (0, ax.jsx)("div", {
                className: "GreenvilleNavArrow",
                children: (0, ax.jsx)("svg", {
                  viewBox: "-1 -1 2 2",
                  children: (0, ax.jsx)("polygon", {
                    points: "0,-0.8 0.62,0.62 0,0.28 -0.62,0.62"
                  })
                })
              })]
            }), vx.map((xx => xx.mine && (0, ax.jsx)("span", {
              className: "GreenvilleNavPin GreenvilleNavHome",
              style: Zv(xx.chunkX + .5, xx.chunkZ + ("north" === xx.facing ? 0 : 1)),
              children: (0, ax.jsx)(aE.c, {
                name: "house"
              })
            }, xx.plotId)))]
          })
        }), !Hx && (0, ax.jsx)("div", {
          className: "GreenvilleNavGoalTrack",
          ref: Ex.minimap.mountGoal,
          children: (0, ax.jsx)("span", {
            className: "GreenvilleNavPin GreenvilleNavGoal",
            children: (0, ax.jsx)(aE.c, {
              name: "flag"
            })
          })
        })]
      })
    }

    function Sv() {
      return (0, ax.jsxs)(ax.Fragment, {
        children: [cv.map((xx => {
          let {
            tile: Ex,
            x: Hx,
            z: Kx
          } = xx;
          return (0, ax.jsx)("span", {
            className: Zx()("GreenvilleNavPlaceName SmallTextBold", {
              UnderLandmark: Ex.district in Bv
            }),
            style: Zv(Hx + 1, Kx + 1),
            children: nK[Ex.district]
          }, Ex.district)
        })), Tv.map((xx => {
          let {
            name: Ex,
            x: Hx,
            z: Kx
          } = xx;
          return (0, ax.jsx)("span", {
            className: "GreenvilleNavPlaceName Neighbourhood SmallTextLight",
            style: Zv(Hx + 1, Kx + 1),
            children: Ex
          }, Ex)
        }))]
      })
    }

    function dv(xx) {
      let {
        controller: Ex
      } = xx;
      return (0, dx.j)(Cr, null), (0, ax.jsx)(ax.Fragment, {
        children: Ex.getMarkers().map(((xx, Ex) => (0, ax.jsxs)("span", {
          className: "GreenvilleNavPin GreenvilleNavMarker",
          style: Zv(xx.x, xx.z),
          children: ["npc" === xx.kind && (0, ax.jsx)(Ur.e, {
            icon: xx.face
          }), "place" === xx.kind && (0, ax.jsx)(Yx.e, {
            itemName: ov[xx.place],
            amount: 0
          })]
        }, Ex)))
      })
    }
    const Gv = (0, rx.memo)((function(xx) {
      let {
        plot: Ex,
        animate: Hx
      } = xx;
      const Kx = (0, rx.useRef)(null),
        vx = (0, rx.useRef)(Ex.state),
        Bx = (0, rx.useRef)(null);
      return (0, rx.useLayoutEffect)((() => {
        var xx;
        const rx = vx.current;
        vx.current = Ex.state, rx !== Ex.state && (null === (xx = Bx.current) || void 0 === xx || xx.cancel(), Hx && !(0, Tx.b)() && ("built" === Ex.state ? Bx.current = Kx.current.animate(rv, {
          duration: 300,
          easing: "ease-out"
        }) : "vacant" === Ex.state && (Bx.current = Kx.current.animate(vv, {
          duration: 400,
          easing: "ease-in"
        }))))
      }), [Ex.state]), (0, rx.useEffect)((() => () => {
        var xx;
        null === (xx = Bx.current) || void 0 === xx || xx.cancel()
      }), []), (0, ax.jsxs)(ax.Fragment, {
        children: [(0, ax.jsx)("rect", {
          className: "GreenvilleNavPlotGrass",
          x: Ex.chunkX + Kv,
          y: Ex.chunkZ + Kv,
          width: .84,
          height: .84
        }), (0, ax.jsx)("rect", {
          ref: Kx,
          className: Zx()("GreenvilleNavPlotRoof", {
            Loading: "loading" === Ex.state,
            Built: "built" === Ex.state,
            Mine: Ex.mine
          }),
          x: Ex.chunkX + Kv,
          y: Ex.chunkZ + Kv,
          width: .84,
          height: .84
        })]
      })
    }));

    function uv(xx) {
      let {
        controller: Ex,
        nav: Hx
      } = xx;
      const Kx = (0, dx.j)(Gr, Ex.getView()),
        {
          t: vx
        } = (0, qx.J)(),
        Bx = (0, rx.useRef)(null);
      return (0, ax.jsx)(DE, {
        open: Kx.open,
        onDismiss: Ex.dismiss,
        title: vx("greenvilleGame:map"),
        className: "GreenvilleMapBoard",
        children: (0, ax.jsxs)("div", {
          ref: Bx,
          className: "GreenvilleMapFrame",
          children: [(0, ax.jsx)(Yv, {
            controller: Hx,
            full: !0
          }), (0, ax.jsx)(av, {
            frame: Bx,
            nav: Hx
          })]
        })
      })
    }

    function av(xx) {
      let {
        frame: Ex,
        nav: Hx
      } = xx;
      const {
        t: Kx
      } = (0, qx.J)(), vx = (0, tr.d)(Ex, !0, "", 1);
      return (0, rx.useEffect)((() => {
        Hx.setFullMapZoom(vx.view)
      }), [Hx, vx.view]), (0, ax.jsx)(Rr.d, {
        zoom: vx,
        zoomInLabel: Kx("greenvilleGame:mapZoomIn"),
        zoomOutLabel: Kx("greenvilleGame:mapZoomOut")
      })
    }
    var Rv = Hx(1803);

    function tv(xx) {
      let {
        controller: Ex,
        onOpen: Hx
      } = xx;
      const [Kx, vx] = (0, rx.useState)((() => Ex.isMapShown()));
      (0, dx.g)(zr, (() => {
        vx(Ex.isMapShown())
      }));
      const Bx = (0, Sx.b)(),
        {
          isTouchScreen: ox
        } = (0, Fx.j)(["isTouchScreen"]),
        {
          t: fx
        } = (0, qx.J)(),
        [cx, Tx] = (0, rx.useState)(null);
      return function(xx) {
        (0, rx.useLayoutEffect)((() => {
          if (!xx) return;
          const Ex = xx.closest(".GreenvilleHudColumnStack"),
            Hx = new ResizeObserver((() => {
              xx.offsetWidth > 0 && Ex.style.setProperty("--greenville-map-width", `${xx.offsetWidth}px`)
            }));
          return Hx.observe(xx), () => {
            Hx.disconnect()
          }
        }), [xx])
      }(cx), (0, ax.jsx)("div", {
        className: Zx()("GreenvilleNavRoom", {
          Hidden: Bx || !Kx
        }),
        children: (0, ax.jsxs)(HE.b, {
          as: "button",
          level: 3,
          surface: "hud",
          ref: Tx,
          type: "button",
          className: "GreenvilleNav",
          "aria-label": fx("greenvilleGame:map"),
          ...(0, Rv.f)(Hx, "pointerup"),
          onMouseDown: xx => {
            xx.preventDefault()
          },
          children: [(0, ax.jsx)(Yv, {
            controller: Ex
          }), (0, ax.jsxs)("span", {
            className: "GreenvilleNavOpenHint",
            children: [ox && (0, ax.jsx)(aE.c, {
              name: "expand",
              className: "GreenvilleNavExpandIcon"
            }), !ox && (0, ax.jsx)(Xx.c, {
              noaAction: "OpenTasksAndLeaderboard",
              padHidesKey: !0
            })]
          })]
        })
      })
    }
    const Av = Hx.p + "static/media/greenvilleCity.eadd76d06b8dfb594e19.png",
      bv = Hx.p + "static/media/greenvilleGrove.71253c8c4ae6c9cacba5.png",
      Qv = {
        area: Vr,
        imageUrl: Av,
        city: !0
      },
      nv = {
        area: lr,
        imageUrl: bv,
        city: !1
      };

    function wv(xx) {
      return xx >= 75 ? "face-smile" : xx >= 50 ? "face-diagonal-mouth" : xx >= 25 ? "face-worried" : "face-dizzy"
    }

    function Dv(xx) {
      const Ex = Math.round(xx);
      return `${Ex>0?"+":""}${Ex}%`
    }

    function Fv(xx) {
      let {
        controller: Ex
      } = xx;
      (0, dx.j)(TK, null);
      const Hx = Ex.getMood();
      return Hx ? (0, ax.jsx)(jx.g, {
        placement: "statBars",
        children: (0, ax.jsx)(Xv, {
          mood: Hx
        })
      }) : null
    }

    function Xv(xx) {
      let {
        mood: Ex
      } = xx;
      const {
        t: Hx
      } = (0, qx.J)(), Kx = function(xx) {
        const [, Ex] = (0, rx.useState)(0);
        return (0, rx.useEffect)((() => {
          const Hx = xx - performance.now();
          if (Hx <= 0) return;
          const Kx = window.setTimeout((() => {
            Ex((xx => xx + 1))
          }), Hx);
          return () => {
            window.clearTimeout(Kx)
          }
        }), [xx]), xx > performance.now()
      }(Ex.restedEndsAt), {
        energy: vx,
        breakEvenEnergy: Bx,
        luckPercent: ox
      } = Ex, fx = null !== ox && void 0 !== ox ? ox : Ex.earningsPercent;
      return (0, ax.jsxs)("div", {
        className: Zx()("GreenvilleMoodChip", {
          Exhausted: vx < 25,
          Rested: Kx,
          Tired: !Kx && vx < Bx && vx >= 25,
          Drained: !Kx && vx < 25
        }),
        role: "img",
        "aria-label": Hx("greenvilleGame:moodEnergyLabel", {
          energy: Math.round(vx)
        }),
        children: [(0, ax.jsx)(aE.c, {
          name: wv(vx),
          className: "GreenvilleMoodChipFace"
        }), Kx && (0, ax.jsx)("span", {
          className: "GreenvilleMoodChipZz",
          children: Hx("greenvilleGame:moodRestedGlyph")
        }), (0, ax.jsxs)("div", {
          className: "GreenvilleMoodChipMeter",
          style: {
            "--greenville-break-even": `${Bx}%`
          },
          children: [(0, ax.jsx)("div", {
            className: "GreenvilleMoodChipBar",
            children: (0, ax.jsx)("div", {
              className: "GreenvilleMoodChipFill",
              style: {
                transform: `scaleX(${Math.min(100,Math.max(0,vx))/100})`
              }
            })
          }), (0, ax.jsx)("div", {
            className: "GreenvilleMoodChipTick"
          })]
        }), null === ox && (0, ax.jsx)("span", {
          className: "GreenvilleMoodChipCoin",
          "aria-hidden": "true",
          children: (0, ax.jsx)(Yx.e, {
            itemName: "Gold Coin",
            amount: 0
          })
        }), (0, ax.jsxs)("span", {
          className: Zx()("GreenvilleMoodChipEarnings", {
            Positive: Math.round(fx) > 0,
            Negative: Math.round(fx) < 0
          }),
          children: [null !== ox && (0, ax.jsx)("span", {
            className: "GreenvilleMoodChipLuck",
            children: Hx("greenvilleGame:luck")
          }), Dv(fx)]
        }), Ex.adBoosted && (0, ax.jsx)("span", {
          className: "GreenvilleMoodChipBoost",
          children: (0, ax.jsx)(aE.c, {
            name: "bolt"
          })
        })]
      })
    }

    function qv(xx) {
      let {
        controller: Ex
      } = xx;
      (0, dx.j)(cK, null);
      const Hx = Ex.getPlace();
      return "hudHome" !== (null === Hx || void 0 === Hx ? void 0 : Hx.kind) || null === Hx.runStartedAt ? null : (0, ax.jsx)(jx.g, {
        placement: "topCentre",
        children: (0, ax.jsx)(gv, {
          startedAt: Hx.runStartedAt
        })
      })
    }

    function gv(xx) {
      let {
        startedAt: Ex
      } = xx;
      const Hx = Math.max(0, Math.floor(-(0, CK.f)(Ex)));
      return (0, ax.jsx)("div", {
        className: "GreenvilleMarketCountdown",
        role: "timer",
        children: (0, ax.jsxs)("div", {
          className: "GreenvilleMarketCountdownTime FullyFancyText",
          children: [Math.floor(Hx / 60), ":", String(Hx % 60).padStart(2, "0")]
        })
      })
    }
    const Vv = "greenvilleSmugglerView",
      Iv = {
        open: !1,
        deals: [],
        soldOutSlots: [],
        selected: 0,
        rotatesAtMs: 0,
        statusKey: null,
        boughtSlot: null
      };
    class lv extends SE {
      constructor(xx, Ex, Hx, Kx) {
        super(Iv, xx, Ex), this.onBought = Kx, this.purchases = void 0, this.day = 0, this.select = xx => {
          this.set({
            ...this.getView(),
            selected: xx
          })
        }, this.buy = xx => {
          const Ex = this.getView();
          Ex.open && this.purchases.kp() && !Ex.soldOutSlots.includes(xx) && this.purchases.push([this.day, xx])
        }, this.purchases = new jE(((xx, Ex) => {
          let [Kx, rx] = xx;
          Hx(Kx, rx, Ex)
        }), (() => {}))
      }
      Lp(xx) {
        if ("close" === xx[0]) return void this.close();
        const [Ex, Hx, Kx, rx, vx, Bx] = xx;
        null !== Bx && this.purchases.takeAnswer(Bx[0]);
        const ox = this.getView();
        if ("update" === Ex && !ox.open) return;
        this.day = Hx;
        const fx = Kx.findIndex(((xx, Ex) => !vx.includes(Ex)));
        let cx = "update" === Ex ? ox : Iv;
        if (null !== Bx) {
          const [, xx, Ex] = Bx;
          cx = {
            statusKey: null === xx ? Ex : "greenvilleGame:smugglerBought",
            boughtSlot: xx
          }
        }
        const Tx = {
          open: !0,
          deals: Kx,
          soldOutSlots: vx,
          selected: ox.open ? ox.selected : Math.max(0, fx),
          rotatesAtMs: Date.now() + rx,
          statusKey: cx.statusKey,
          boughtSlot: cx.boughtSlot
        };
        "open" === Ex ? this.show(Tx) : this.set(Tx), null !== Bx && null !== Bx[1] && this.onBought()
      }
      dropPresses() {
        this.purchases.clear()
      }
    }
    var yv = Hx(64597);
    const Uv = {
      rotatesSoon: "greenvilleGame:smugglerRotatesSoon",
      rotatesMinutes: "greenvilleGame:smugglerRotatesMinutes",
      rotatesHours: "greenvilleGame:smugglerRotatesHours"
    };

    function kv(xx) {
      let {
        deal: Ex
      } = xx;
      const {
        t: Hx
      } = (0, qx.J)(), [Kx, rx] = Ex;
      return (0, ax.jsxs)(ax.Fragment, {
        children: [(0, ax.jsx)(nE, {
          item: Kx
        }), rx > 1 && ` ${Hx("greenvilleGame:smugglerAmount",{amount:rx})}`]
      })
    }

    function Mv(xx, Ex) {
      return xx.boughtSlot === Ex ? "bought" : xx.soldOutSlots.includes(Ex) ? "soldOut" : "forSale"
    }

    function Jv(xx) {
      let [, , Ex, Hx] = xx;
      return Ex < Hx
    }

    function ev(xx) {
      let {
        state: Ex,
        deal: Hx
      } = xx;
      const {
        t: Kx
      } = (0, qx.J)();
      return (0, ax.jsxs)(ax.Fragment, {
        children: ["bought" === Ex && (0, ax.jsx)("span", {
          className: "GreenvilleBoardBadge",
          children: Kx("greenvilleGame:smugglerJustBought")
        }), "soldOut" === Ex && (0, ax.jsx)("span", {
          className: "GreenvilleBoardBadge Muted",
          children: Kx("greenvilleGame:smugglerSoldOut")
        }), "forSale" === Ex && Jv(Hx) && (0, ax.jsxs)("span", {
          className: "GreenvilleBoardBadge",
          children: [(0, ax.jsx)(aE.c, {
            name: "cloud-fog"
          }), Kx("greenvilleGame:smugglerFogSale")]
        })]
      })
    }
    const mv = {
      forSale: "greenvilleGame:smugglerBuy",
      bought: "greenvilleGame:smugglerJustBought",
      soldOut: "greenvilleGame:smugglerSoldOut"
    };

    function Lv(xx) {
      let {
        view: Ex,
        gold: Hx,
        controller: Kx
      } = xx;
      const {
        t: rx
      } = (0, qx.J)(), vx = Ex.selected, Bx = Ex.deals[vx], [ox, , fx, cx] = Bx, Tx = Mv(Ex, vx), px = fx > Hx;
      return (0, ax.jsxs)(gE, {
        icon: (0, ax.jsx)(wE, {
          item: ox
        }),
        name: (0, ax.jsx)(kv, {
          deal: Bx
        }),
        badges: (0, ax.jsx)(ev, {
          state: Tx,
          deal: Bx
        }),
        children: [(0, ax.jsx)("dl", {
          className: "GreenvilleBoardFacts",
          children: (0, ax.jsxs)("div", {
            children: [(0, ax.jsx)("dt", {
              children: rx("greenvilleGame:smugglerPrice")
            }), (0, ax.jsx)("dd", {
              children: (0, ax.jsx)(HH, {
                amount: fx,
                fullAmount: "forSale" === Tx ? cx : fx,
                held: "forSale" === Tx ? Hx : void 0
              })
            })]
          })
        }), (0, ax.jsxs)("div", {
          className: "GreenvilleBoardActions",
          children: ["forSale" === Tx && px && (0, ax.jsx)("span", {
            className: "GreenvilleBoardHint",
            children: rx("greenvilleGame:smugglerRefusedMissingGold")
          }), (0, ax.jsx)(RE.m, {
            disabled: "forSale" !== Tx || px,
            onClick: () => {
              Kx.buy(vx)
            },
            children: rx(mv[Tx])
          })]
        })]
      })
    }

    function Ov(xx) {
      var Ex;
      let {
        controller: Hx
      } = xx;
      const Kx = (0, dx.j)(Vv, Hx.getView()),
        rx = BE(),
        {
          t: vx
        } = (0, qx.J)(),
        Bx = (0, yv.c)(Uv, Kx.rotatesAtMs, Kx.open);
      return 0 === Kx.deals.length ? null : (0, ax.jsxs)(DE, {
        open: Kx.open,
        onDismiss: Hx.dismiss,
        title: vx("greenvilleGame:smugglerTitle"),
        className: "GreenvilleSmugglerBoard",
        headerExtra: (0, ax.jsx)(rH, {
          children: (0, ax.jsx)("span", {
            className: "GreenvilleBoardLevel",
            children: Bx
          })
        }),
        status: {
          speaker: vx("greenvilleGame:smugglerName"),
          line: vx(null !== (Ex = Kx.statusKey) && void 0 !== Ex ? Ex : "greenvilleGame:smugglerIntro")
        },
        children: [(0, ax.jsx)(XE, {
          roomy: !0,
          children: Kx.deals.map(((xx, Ex) => {
            const [vx, , Bx] = xx, ox = Mv(Kx, Ex);
            return (0, ax.jsxs)(qE, {
              icon: (0, ax.jsx)(wE, {
                item: vx
              }),
              name: (0, ax.jsx)(kv, {
                deal: xx
              }),
              selected: Ex === Kx.selected,
              locked: "soldOut" === ox,
              className: Zx()("GreenvilleSmugglerPocket", {
                Bought: "bought" === ox
              }),
              onSelect: () => {
                Hx.select(Ex)
              },
              children: [(0, ax.jsx)(ev, {
                state: ox,
                deal: xx
              }), (0, ax.jsx)(HH, {
                amount: Bx,
                held: "forSale" === ox ? rx : void 0,
                inTile: !0
              })]
            }, Ex)
          }))
        }), (0, ax.jsx)(Lv, {
          view: Kx,
          gold: rx,
          controller: Hx
        })]
      })
    }
    var Wv = Hx(37679);
    const iv = [{
        transform: "translateY(100%)",
        opacity: 0
      }, {
        transform: "translateY(0)",
        opacity: 1
      }],
      zv = [{
        transform: "translateY(-100%)",
        opacity: 0
      }, {
        transform: "translateY(0)",
        opacity: 1
      }];

    function Nv(xx) {
      return xx ? `${xx.number}|${xx.street.name}` : ""
    }

    function Cv(xx) {
      let {
        address: Ex,
        large: Hx,
        rootRef: Kx
      } = xx;
      const vx = function(xx) {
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
        }(Ex),
        Bx = Hx && "plot" === Ex.kind ? Ex.neighbourhood : null,
        ox = (0, rx.useRef)(null),
        fx = (0, rx.useRef)(null),
        cx = (0, rx.useRef)(vx),
        px = (0, rx.useRef)({
          large: Hx,
          top: 0,
          height: 0
        }),
        hx = (0, rx.useRef)([]),
        Px = (0, rx.useRef)(null);
      (0, rx.useLayoutEffect)((() => {
        const xx = cx.current;
        if (cx.current = vx, (0, Tx.b)()) return;
        const Ex = [];
        if (Nv(xx[0]) !== Nv(vx[0]) && Ex.push(ox.current.animate(iv, {
            duration: 180,
            easing: "ease-out"
          })), vx[1] && !xx[1] && Ex.push(fx.current.animate(zv, {
            duration: 220,
            easing: "ease-out"
          })), Ex.length > 0) {
          for (const xx of hx.current) xx.cancel();
          hx.current = Ex
        }
      }), [Nv(vx[0]), Nv(vx[1])]), (0, rx.useLayoutEffect)((() => {
        var xx;
        const Ex = Kx.current,
          rx = px.current;
        px.current = {
          large: Hx,
          top: Ex.offsetTop,
          height: Ex.offsetHeight
        }, rx.large === Hx || 0 === rx.height || 0 === Ex.offsetHeight || (0, Tx.b)() || (null === (xx = Px.current) || void 0 === xx || xx.cancel(), Px.current = Ex.animate([{
          transform: `translateY(${rx.top-Ex.offsetTop}px) scale(${rx.height/Ex.offsetHeight})`
        }, {
          transform: "none"
        }], {
          duration: 260,
          easing: "ease-out"
        }))
      }), [Hx, Bx, Nv(vx[0]), Nv(vx[1])]), (0, rx.useEffect)((() => {
        const xx = Kx.current,
          Ex = new ResizeObserver((() => {
            px.current = {
              ...px.current,
              top: xx.offsetTop,
              height: xx.offsetHeight
            }
          }));
        return Ex.observe(xx.parentElement), () => {
          var xx;
          Ex.disconnect();
          for (const Ex of hx.current) Ex.cancel();
          null === (xx = Px.current) || void 0 === xx || xx.cancel()
        }
      }), [Kx]);
      const [jx, Yx] = vx;
      return (0, ax.jsxs)("div", {
        ref: Kx,
        className: Zx()("GreenvilleNavSign", {
          Large: Hx
        }),
        children: [(0, ax.jsxs)(HE.b, {
          level: 3,
          className: "GreenvilleNavBlade",
          children: [null !== Bx && (0, ax.jsx)("span", {
            className: "GreenvilleNavHeader",
            children: Bx
          }), (0, ax.jsx)(sv, {
            blade: jx,
            textRef: ox
          })]
        }), Yx && (0, ax.jsx)(HE.b, {
          level: 3,
          ref: fx,
          className: "GreenvilleNavBlade",
          children: (0, ax.jsx)(sv, {
            blade: Yx
          })
        })]
      })
    }

    function sv(xx) {
      let {
        blade: Ex,
        textRef: Hx
      } = xx;
      return (0, ax.jsxs)("span", {
        ref: Hx,
        className: "GreenvilleNavBladeText",
        children: [null !== Ex.number && (0, ax.jsx)("span", {
          className: "GreenvilleNavNumber",
          children: Ex.number
        }), (0, ax.jsxs)("span", {
          className: "GreenvilleNavStreet",
          children: [Ex.street.shortName, " ", (0, ax.jsx)("span", {
            className: "GreenvilleNavSuffix",
            children: Ex.street.suffix
          })]
        })]
      })
    }
    const xB = "4rem",
      EB = `translateY(${xB}) scale(1.4)`,
      HB = [{
        transform: EB,
        opacity: 0
      }, {
        transform: EB,
        opacity: 1,
        offset: .12
      }, {
        transform: EB,
        opacity: 1,
        offset: .7,
        easing: "ease-in-out"
      }, {
        transform: "none",
        opacity: 1
      }],
      KB = [{
        opacity: 0
      }, {
        opacity: 1
      }];

    function rB(xx) {
      var Ex;
      let {
        controller: Hx,
        nav: Kx
      } = xx;
      (0, dx.j)(cK, null), (0, dx.j)(zr, null);
      const {
        t: vx
      } = (0, qx.J)(), Bx = (0, Sx.b)(), ox = (0, rx.useRef)(null), fx = (0, rx.useRef)(null), cx = (0, rx.useRef)(null), px = (0, rx.useRef)(null), hx = (0, rx.useRef)(null), Px = (0, rx.useRef)(null), Zx = (0, EH.m)("hiddenPlayerNames"), [Yx, Gx] = (0, rx.useState)(null), {
        top: ux,
        bottom: Rx,
        belowToasts: tx
      } = (0, Wv.B)(Yx, Yx, !1, !0), Ax = Hx.getPlace(), bx = Kx.getAddress(), Qx = Kx.isInSewers(), nx = Ax && function(xx, Ex, Hx, Kx, rx) {
        if (Kx) return {
          key: "sewers",
          name: xx("greenvilleGame:placeSewers"),
          eyebrow: null
        };
        switch (Ex.kind) {
          case "hudTown":
            return "city" !== Ex.place ? {
              key: Ex.place,
              name: xx(`greenvilleGame:${Ex.place}`),
              eyebrow: null
            } : "tile" === Hx.kind ? {
              key: `place|${nK[Hx.district]}`,
              name: nK[Hx.district],
              eyebrow: null
            } : "outside" === Hx.kind ? {
              key: "city|outside",
              name: xx("greenvilleGame:placeGreenville"),
              eyebrow: null
            } : null;
          case "hudJob": {
            const Hx = qK(xx, Ex.place);
            return {
              key: `place|${Hx}`,
              name: Hx,
              eyebrow: null
            }
          }
          case "hudHome": {
            const Hx = Ex.isOwner ? xx("greenvilleGame:placeYourHouse") : xx("greenvilleGame:homePlayersHouse", {
                player: (0, SK.f)(Ex.ownerName, rx)
              }),
              Kx = `home|${Ex.ownerName}|${Ex.houseName}`;
            return null === Ex.houseName ? {
              key: Kx,
              name: Hx,
              eyebrow: null
            } : {
              key: Kx,
              name: Ex.houseName,
              eyebrow: Hx
            }
          }
          case "hudSpleef":
            return {
              key: "spleef", name: xx("greenvilleGame:placeSpleef"), eyebrow: null
            }
        }
      }(vx, Ax, bx, Qx, Zx), wx = nx ? nx.key : null;
      (0, rx.useLayoutEffect)((() => {
        var xx, Ex, Hx, Kx;
        if (null === wx) return null === (Hx = px.current) || void 0 === Hx || Hx.cancel(), void(null === (Kx = hx.current) || void 0 === Kx || Kx.cancel());
        if (ox.current === wx) return;
        if (ox.current = wx, Bx) return;
        const rx = (0, Tx.b)();
        null === (xx = px.current) || void 0 === xx || xx.cancel(), px.current = fx.current.animate(rx ? KB : HB, {
          duration: rx ? 400 : 2200
        }), null === (Ex = hx.current) || void 0 === Ex || Ex.cancel(), !rx && cx.current && (hx.current = cx.current.animate(function(xx) {
          const Ex = `0 calc(${xB} + ${(1.4-1)*xx}px)`;
          return [{
            translate: "0 0",
            easing: "ease-out"
          }, {
            translate: Ex,
            offset: .12
          }, {
            translate: Ex,
            offset: .7,
            easing: "ease-in-out"
          }, {
            translate: "0 0"
          }]
        }(fx.current.offsetHeight), {
          duration: 2200
        }))
      }), [wx]), (0, rx.useLayoutEffect)((() => () => {
        var xx, Ex;
        null === (xx = px.current) || void 0 === xx || xx.cancel(), null === (Ex = hx.current) || void 0 === Ex || Ex.cancel(), jx.n.set(null)
      }), []);
      const Dx = Yx && Rx;
      if ((0, rx.useLayoutEffect)((() => {
          jx.n.set(Dx)
        }), [Dx]), !Ax) return null;
      let Fx = "outside" === bx.kind || Qx ? null : bx;
      return !nx || "plot" !== bx.kind && "tile" !== bx.kind ? nx && Fx && (null === (Ex = Px.current) || void 0 === Ex ? void 0 : Ex.key) === nx.key && (Fx = Px.current.address) : Px.current = {
        key: nx.key,
        address: bx
      }, (0, ax.jsxs)("div", {
        ref: Gx,
        className: "GreenvilleTopBar",
        style: {
          "--greenville-top-clearance": null === ux ? void 0 : `${ux}px`,
          "--greenville-toasts-clearance": null === tx ? void 0 : `${tx}px`
        },
        children: [nx && (0, ax.jsx)(vB, {
          title: nx,
          tagRef: fx,
          job: Qx || "hudJob" !== Ax.kind ? null : Ax,
          home: Qx || "hudHome" !== Ax.kind ? null : Ax,
          sewers: Qx
        }), Fx && (0, ax.jsx)(Cv, {
          address: Fx,
          large: !nx,
          rootRef: cx
        })]
      })
    }

    function vB(xx) {
      let {
        title: Ex,
        tagRef: Hx,
        job: Kx,
        home: rx,
        sewers: vx
      } = xx;
      return (0, ax.jsxs)(HE.b, {
        level: 3,
        surface: "hud",
        ref: Hx,
        className: Zx()("GreenvillePlaceTag", {
          Sewers: vx
        }),
        role: "status",
        children: [null !== Ex.eyebrow && (0, ax.jsx)("span", {
          className: "GreenvillePlaceTagEyebrow",
          children: Ex.eyebrow
        }), (0, ax.jsx)("strong", {
          className: "GreenvillePlaceTagName",
          children: Ex.name
        }), Kx && (0, ax.jsx)(BB, {
          job: Kx
        }), rx && (0, ax.jsx)(fB, {
          home: rx
        })]
      })
    }

    function BB(xx) {
      let {
        job: Ex
      } = xx;
      const {
        t: Hx
      } = (0, qx.J)(), {
        level: Kx,
        expInto: rx,
        expNeeded: vx
      } = Ex, Bx = 0 === vx;
      return (0, ax.jsxs)("div", {
        className: "GreenvillePlaceTagRow",
        children: [(0, ax.jsx)("span", {
          className: "GreenvillePlaceTagJob",
          "aria-hidden": "true",
          children: (0, ax.jsx)(Yx.e, {
            itemName: FK[Ex.job],
            amount: 0
          })
        }), (0, ax.jsx)("span", {
          className: "GreenvillePlaceTagLevel",
          children: Hx("greenvilleGame:levelShort", {
            level: Kx
          })
        }), (0, ax.jsx)("div", {
          className: "GreenvillePlaceTagBar",
          role: "progressbar",
          "aria-valuemin": 0,
          "aria-valuemax": 100,
          "aria-valuenow": Bx ? 100 : Math.round(rx / vx * 100),
          children: (0, ax.jsx)("div", {
            className: "GreenvillePlaceTagBarFill",
            style: {
              transform: `scaleX(${Bx?1:Math.min(1,rx/vx)})`
            }
          })
        }), !Bx && (0, ax.jsxs)("span", {
          className: "GreenvillePlaceTagExp",
          children: [(0, xE.d)(rx), "/", (0, xE.d)(vx)]
        }), Bx && (0, ax.jsx)("span", {
          className: "GreenvillePlaceTagMax",
          children: Hx("greenvilleGame:levelMax")
        }), null !== Ex.status && (0, ax.jsx)(oB, {
          status: Ex.status
        })]
      })
    }

    function oB(xx) {
      let {
        status: Ex
      } = xx;
      const {
        t: Hx
      } = (0, qx.J)();
      switch (Ex.kind) {
        case "hudTier":
          return (0, ax.jsxs)("span", {
            className: Zx()("GreenvillePlaceChip", {
              Locked: Ex.locked
            }),
            children: [Ex.locked && (0, ax.jsx)(aE.c, {
              name: "lock"
            }), Hx(`greenvilleGame:${Ex.tierKey}`)]
          });
        case "hudBay":
          return (0, ax.jsxs)("span", {
            className: "GreenvillePlaceChip",
            children: [Hx("greenvilleGame:demolitionBayObject", {
              material: Hx(`greenvilleGame:${Ex.materialKey}`),
              object: Hx(`greenvilleGame:${Ex.objectKey}`)
            }), (0, ax.jsx)("span", {
              className: "GreenvillePlaceChipBar",
              children: (0, ax.jsx)("span", {
                className: "GreenvillePlaceChipBarFill",
                style: {
                  transform: `scaleX(${Ex.percent/100})`
                }
              })
            })]
          });
        case "hudBayEmpty":
          return (0, ax.jsx)("span", {
            className: "GreenvillePlaceChip",
            children: Hx("greenvilleGame:demolitionYardIncoming")
          });
        case "hudFarmTier":
          return (0, ax.jsx)("span", {
            className: "GreenvillePlaceChip Golden",
            children: Hx("greenvilleGame:farmGoldenChance", {
              percent: Ex.goldenPercent
            })
          })
      }
    }

    function fB(xx) {
      let {
        home: Ex
      } = xx;
      const {
        t: Hx
      } = (0, qx.J)();
      return Ex.pvp || Ex.parkour || !Ex.visitorsAllowed ? (0, ax.jsxs)("div", {
        className: "GreenvillePlaceTagRow GreenvillePlaceTagChips",
        children: [Ex.pvp && (0, ax.jsx)("span", {
          className: "GreenvillePlaceChip Danger",
          children: Hx("greenvilleGame:houseChipPvp")
        }), Ex.parkour && (0, ax.jsx)("span", {
          className: "GreenvillePlaceChip",
          children: Hx("greenvilleGame:houseChipParkour")
        }), !Ex.visitorsAllowed && (0, ax.jsxs)("span", {
          className: "GreenvillePlaceChip Locked",
          children: [(0, ax.jsx)(aE.c, {
            name: "lock"
          }), Hx("greenvilleGame:houseChipVisitorsOff")]
        })]
      }) : null
    }
    const cB = "greenvilleTutorialView",
      TB = "target",
      pB = "home",
      hB = PE.c + 1e4,
      PB = {
        card: null,
        picker: null,
        homeMarker: !1
      };

    function ZB(xx) {
      return null === xx ? "" : "jobs" === xx.kind ? xx.kind : `${xx.owner}|${xx.lineKey}|${xx.action}`
    }
    class jB {
      constructor(xx, Ex, Hx, Kx, rx) {
        this.markers = xx, this.ap = Ex, this.send = Hx, this.celebrate = Kx, this.nav = rx, this.view = PB, this.tries = void 0, this.confirmedHouse = "", this.pressed = new Map, this.moveInTimer = null, this.go = () => {
          this.press({
            tutorialAction: "go",
            tutorialPlace: null
          })
        }, this.goTo = xx => {
          this.press({
            tutorialAction: "go",
            tutorialPlace: xx
          })
        }, this.skip = xx => {
          this.press({
            tutorialAction: "skip",
            tutorialOwner: xx
          })
        }, this.PP = xx => {
          const Ex = this.view.picker;
          null === Ex || Ex.movingIn || xx === this.getLatestHouse() || (this.tries.push(xx), this.set({
            ...this.view,
            picker: {
              ...Ex,
              selected: this.getLatestHouse()
            }
          }))
        }, this.moveIn = () => {
          const xx = this.view.picker;
          null === xx || xx.movingIn || (this.send({
            tutorialAction: "movein"
          }), this.moveInTimer = setTimeout(this.onMoveInTimedOut, hB), this.set({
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
              selected: this.getLatestHouse()
            }
          })
        }, this.onMoveInTimedOut = () => {
          this.moveInTimer = null;
          const xx = this.view.picker;
          null !== xx && void 0 !== xx && xx.movingIn && (console.warn("Greenville: the server never closed the house picker after Move in"), this.dropPickerPresses(), this.set({
            ...this.view,
            picker: {
              ...xx,
              selected: this.getLatestHouse(),
              movingIn: !1
            }
          }))
        }, this.tries = new jE(((xx, Ex) => {
          Hx({
            tutorialAction: "try",
            tutorialHouse: xx,
            greenvilleHouseTryRequestId: Ex
          })
        }), this.showLatestPick)
      }
      getView() {
        return this.view
      }
      Lp(xx) {
        switch (xx[0]) {
          case "tutCard": {
            const [, Ex, Hx, Kx, rx, vx, Bx, ox, fx] = xx;
            this.setCard({
              kind: "step",
              owner: Ex,
              lineKey: Hx,
              byDevice: Kx,
              count: rx,
              goal: vx,
              action: Bx,
              target: ox && {
                x: ox[0],
                y: ox[1],
                z: ox[2],
                labelKey: ox[3]
              },
              skippable: fx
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
            var Ex;
            const [, Hx, Kx, rx] = xx, vx = this.view.picker;
            null !== rx && this.tries.takeAnswer(rx), this.confirmedHouse = Kx, this.set({
              ...this.view,
              picker: {
                houses: Hx.map((xx => {
                  let [Ex, Hx, Kx] = xx;
                  return {
                    schemName: Ex,
                    icon: Hx,
                    titleKey: Kx
                  }
                })),
                selected: this.getLatestHouse(),
                movingIn: null !== (Ex = null === vx || void 0 === vx ? void 0 : vx.movingIn) && void 0 !== Ex && Ex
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
          Ex = this.getTarget();
        return null === xx || Ex && Math.hypot(Ex.x - xx[0], Ex.z - xx[1]) < 12 ? null : xx
      }
      frame(xx, Ex) {
        if (this.markers.setRender(xx), !this.markers.hasMarkers()) return;
        const Hx = this.getTarget();
        Hx && this.markers.update(TB, Hx.x, Hx.y + 1, Hx.z, Ex);
        const Kx = Ex && this.getShownHome();
        Kx && this.markers.update(pB, Kx[0], 2, Kx[1], Ex)
      }
      dispose() {
        this.dropPickerPresses(), this.forgetPresses(), this.markers.dispose()
      }
      setCard(xx) {
        ZB(xx) !== ZB(this.view.card) && this.forgetPresses(), this.set({
          ...this.view,
          card: xx
        });
        const Ex = this.getTarget();
        this.nav.setGoal(Ex && {
          x: Ex.x,
          z: Ex.z
        })
      }
      set(xx) {
        this.view = xx, this.ap(xx)
      }
      press(xx) {
        const Ex = JSON.stringify(xx);
        this.pressed.has(Ex) || (this.pressed.set(Ex, setTimeout((() => {
          this.pressed.delete(Ex)
        }), 3e3)), this.send(xx))
      }
      forgetPresses() {
        for (const xx of this.pressed.values()) clearTimeout(xx);
        this.pressed.clear()
      }
      dropPickerPresses() {
        this.tries.clear(), null !== this.moveInTimer && (clearTimeout(this.moveInTimer), this.moveInTimer = null)
      }
      getLatestHouse() {
        var xx;
        return null !== (xx = this.tries.getPending().at(-1)) && void 0 !== xx ? xx : this.confirmedHouse
      }
    }
    const YB = "GreenvilleHousePickerTitle";

    function SB() {}

    function dB(xx) {
      let {
        controller: Ex
      } = xx;
      (0, dx.j)(cB, null);
      const Hx = Ex.getView().picker;
      return (0, ax.jsx)(QE.b, {
        show: null !== Hx,
        forcePointerUnlock: null !== Hx,
        close: SB,
        globallyUniqueKey: "greenvilleHousePicker",
        escDoesExit: !1,
        closeOnPressBackground: !1,
        padBackCloses: !1,
        doGameplayStartStopOnShow: !0,
        cameraKeeper: !0,
        ignorePressesAsShown: !0,
        className: "GreenvilleHousePickerOverlay",
        children: null !== Hx && (0, ax.jsx)(GB, {
          picker: Hx,
          controller: Ex
        })
      })
    }

    function GB(xx) {
      let {
        picker: Ex,
        controller: Hx
      } = xx;
      const {
        t: Kx
      } = (0, qx.J)();
      return (0, ax.jsxs)(HE.b, {
        as: "section",
        level: 3,
        surface: "panel",
        className: "GreenvilleHousePicker",
        role: "dialog",
        "aria-modal": "true",
        "aria-labelledby": YB,
        children: [(0, ax.jsx)("h2", {
          id: YB,
          className: "GreenvilleHousePickerTitle",
          children: Kx("greenvilleGame:tutPickerTitle")
        }), (0, ax.jsx)("div", {
          className: "GreenvilleHousePickerHouses",
          children: Ex.houses.map((xx => {
            let {
              schemName: rx,
              icon: vx,
              titleKey: Bx
            } = xx;
            const ox = rx === Ex.selected;
            return (0, ax.jsxs)("button", {
              type: "button",
              className: Zx()("GreenvilleHousePickerHouse", {
                Selected: ox
              }),
              "aria-pressed": ox,
              disabled: Ex.movingIn,
              "data-pad-default-focus": ox || void 0,
              onClick: () => {
                Hx.PP(rx)
              },
              children: [(0, ax.jsx)("img", {
                src: `/textures/games/greenville/${vx}`,
                alt: "",
                draggable: !1
              }), (0, ax.jsx)("span", {
                className: "GreenvilleHousePickerHouseName",
                children: Kx(`greenvilleGame:${Bx}`)
              })]
            }, rx)
          }))
        }), (0, ax.jsx)(RE.m, {
          className: "GreenvilleHousePickerMoveIn",
          loading: Ex.movingIn,
          onClick: Hx.moveIn,
          children: Kx("greenvilleGame:tutPickerMoveIn")
        })]
      })
    }
    var uB = Hx(64276),
      aB = Hx(1987),
      RB = Hx(2812),
      tB = Hx(6105);

    function AB(xx, Ex, Hx, Kx, vx) {
      const Bx = vx ? null : Kx,
        {
          isTouchScreen: ox
        } = (0, Fx.j)(["isTouchScreen"]),
        fx = (0, Sx.b)(),
        cx = (0, rx.useRef)(1 / 0),
        Tx = Ex => () => {
          performance.now() >= cx.current && !(0, aB.r)() && null === xx.getView().picker && Ex()
        },
        px = !ox && !fx && (null !== Hx || null !== Bx),
        hx = (0, tB.d)("hudCard", px ? {
          yes: Hx && Tx(Hx),
          no: Bx && Tx(Bx)
        } : null);
      return (0, rx.useLayoutEffect)((() => {
        cx.current = hx ? performance.now() + RB.s : 1 / 0
      }), [hx, Ex]), hx
    }

    function bB(xx) {
      let {
        keyCode: Ex
      } = xx;
      return (0, ax.jsx)(Xx.c, {
        className: "GreenvilleTutorialCardKey",
        keyCode: Ex,
        padHidesKey: !0
      })
    }
    const QB = {
        farm: "farming",
        lumberMill: "woodcutting",
        quarry: "mining",
        marketStreet: "market",
        demolitionYard: "demolition"
      },
      nB = new YK.e;

    function wB() {
      const [xx, Ex] = (0, rx.useState)(null);
      return (0, rx.useLayoutEffect)((() => xx ? nB.claim(xx) : void 0), [xx]), (0, ax.jsx)("div", {
        ref: Ex,
        className: "GreenvilleTutorialCardSlot"
      })
    }

    function DB(xx) {
      let {
        controller: Ex
      } = xx;
      (0, dx.j)(cB, null);
      const Hx = (0, jK.o)(ZK.j),
        Kx = (0, jx.p)("topCentre"),
        vx = (0, YK.i)(nB),
        Bx = Hx ? vx : Kx,
        [ox] = (0, rx.useState)((() => {
          const xx = document.createElement("div");
          return xx.style.display = "contents", xx
        }));
      (0, rx.useLayoutEffect)((() => {
        if (Bx) return Bx.append(ox), () => {
          ox.remove()
        }
      }), [Bx, ox]);
      const fx = Ex.getView().card;
      return Bx && (0, Dx.createPortal)((0, ax.jsxs)(ax.Fragment, {
        children: ["step" === (null === fx || void 0 === fx ? void 0 : fx.kind) && (0, ax.jsx)(FB, {
          card: fx,
          controller: Ex,
          wide: !Hx
        }), "jobs" === (null === fx || void 0 === fx ? void 0 : fx.kind) && (0, ax.jsx)(XB, {
          card: fx,
          controller: Ex,
          wide: !Hx
        })]
      }), ox)
    }

    function FB(xx) {
      let {
        card: Ex,
        controller: Hx,
        wide: Kx
      } = xx;
      const {
        t: rx
      } = (0, qx.J)(), {
        isTouchScreen: vx
      } = (0, Fx.j)(["isTouchScreen"]), Bx = rx(`greenvilleGame:${Ex.lineKey}${Ex.byDevice&&vx?"Touch":""}`, {
        count: (0, xE.d)(Ex.count),
        goal: (0, xE.d)(Ex.goal),
        target: Ex.target && rx(Ex.target.labelKey)
      }), ox = Ex.goal > 0, fx = Ex.skippable ? () => {
        Hx.skip(Ex.owner)
      } : null, cx = gB(), Tx = AB(Hx, ZB(Ex), "go" === Ex.action ? Hx.go : null, fx, cx.compact), px = "go" === Ex.action && (0, ax.jsxs)(RE.m, {
        className: "GreenvilleTutorialCardGo",
        touchPressOn: "pointerup",
        onClick: Hx.go,
        children: [rx("greenvilleGame:tutGo"), Tx && (0, ax.jsx)(bB, {
          keyCode: "KeyY"
        })]
      });
      return (0, ax.jsx)(VB, {
        wide: Kx,
        fold: cx,
        heading: (0, ax.jsxs)(ax.Fragment, {
          children: [(0, ax.jsx)("span", {
            className: "GreenvilleTutorialCardLine",
            children: Bx
          }), ox && (0, ax.jsxs)("span", {
            className: "GreenvilleTutorialCardCount",
            children: [(0, xE.d)(Math.min(Ex.count, Ex.goal)), "/", (0, xE.d)(Ex.goal)]
          })]
        }),
        compactAction: px,
        body: ox && (0, ax.jsx)("div", {
          className: "GreenvilleTutorialCardBar",
          "aria-hidden": "true",
          children: (0, ax.jsx)("span", {
            style: {
              width: `${Math.min(100,100*Ex.count/Ex.goal)}%`
            }
          })
        }),
        actions: (px || fx) && (0, ax.jsxs)(ax.Fragment, {
          children: [px, fx && (0, ax.jsx)(qB, {
            owner: Ex.owner,
            skip: fx,
            showKey: Tx
          })]
        })
      })
    }

    function XB(xx) {
      let {
        card: Ex,
        controller: Hx,
        wide: Kx
      } = xx;
      const {
        t: rx
      } = (0, qx.J)(), vx = () => {
        Hx.skip("guide")
      }, Bx = gB(), ox = AB(Hx, ZB(Ex), null, vx, Bx.compact);
      return (0, ax.jsx)(VB, {
        wide: Kx,
        fold: Bx,
        jobs: !0,
        heading: (0, ax.jsx)("span", {
          className: "GreenvilleTutorialCardLine",
          children: rx("greenvilleGame:tutJobsTitle")
        }),
        body: (0, ax.jsx)("ul", {
          className: "GreenvilleTutorialCardJobs",
          children: Ex.places.map((xx => (0, ax.jsxs)("li", {
            className: "GreenvilleTutorialCardJob",
            children: [(0, ax.jsx)("span", {
              className: "GreenvilleTutorialCardJobIcon",
              "aria-hidden": "true",
              children: (0, ax.jsx)(Yx.e, {
                itemName: FK[QB[xx]],
                amount: 0
              })
            }), (0, ax.jsx)("span", {
              className: "GreenvilleTutorialCardJobName",
              children: qK(rx, xx)
            }), (0, ax.jsx)(RE.m, {
              className: "GreenvilleTutorialCardGo",
              touchPressOn: "pointerup",
              onClick: () => {
                Hx.goTo(xx)
              },
              children: rx("greenvilleGame:tutGo")
            })]
          }, xx)))
        }),
        actions: (0, ax.jsx)(qB, {
          owner: "guide",
          skip: vx,
          showKey: ox
        })
      })
    }

    function qB(xx) {
      let {
        owner: Ex,
        skip: Hx,
        showKey: Kx
      } = xx;
      const {
        t: rx
      } = (0, qx.J)();
      return (0, ax.jsxs)(RE.i, {
        className: "GreenvilleTutorialCardSkip",
        touchPressOn: "pointerup",
        onClick: Hx,
        children: [rx("guide" === Ex ? "greenvilleGame:tutSkip" : "greenvilleGame:tutKnowThis"), Kx && (0, ax.jsx)(bB, {
          keyCode: "KeyX"
        })]
      })
    }

    function gB() {
      const xx = (0, uB.e)(),
        [Ex, Hx] = (0, rx.useState)(!1);
      return {
        phone: xx,
        expanded: Ex,
        setExpanded: Hx,
        compact: xx && !Ex
      }
    }

    function VB(xx) {
      let {
        wide: Ex,
        fold: {
          phone: Hx,
          expanded: Kx,
          setExpanded: rx,
          compact: vx
        },
        jobs: Bx = !1,
        heading: ox,
        compactAction: fx,
        body: cx,
        actions: Tx
      } = xx;
      return (0, ax.jsxs)(HE.b, {
        level: 3,
        surface: "hud",
        className: Zx()("GreenvilleTrackerCard GreenvilleTutorialCard", {
          Wide: Ex,
          Jobs: Bx,
          Compact: vx
        }),
        children: [(0, ax.jsxs)("div", {
          className: "GreenvilleTutorialCardMain",
          children: [(0, ax.jsxs)("div", {
            className: "GreenvilleTutorialCardHead",
            children: [Hx && (0, ax.jsxs)("button", {
              type: "button",
              className: "GreenvilleTutorialCardToggle",
              "aria-expanded": Kx,
              ...(0, Rv.f)((() => {
                rx(!Kx)
              }), "pointerup"),
              children: [ox, (0, ax.jsx)("span", {
                className: "GreenvilleTutorialCardChevron",
                "aria-hidden": "true",
                children: Kx ? "\u25b4" : "\u25be"
              })]
            }), !Hx && ox, vx && fx]
          }), !vx && cx]
        }), !vx && Tx && (0, ax.jsx)("div", {
          className: "GreenvilleTutorialCardActions",
          children: Tx
        })]
      })
    }

    function IB(xx) {
      let {
        controller: Ex
      } = xx;
      (0, dx.j)(cB, null), (0, dx.j)(Nr, null);
      const {
        isTouchScreen: Hx
      } = (0, Fx.j)(["isTouchScreen"]), {
        t: Kx
      } = (0, qx.J)(), rx = Ex.getTarget(), vx = Ex.getShownHome();
      return null === rx && null === vx ? null : (0, ax.jsxs)("div", {
        className: "GreenvilleMarketWaypoints",
        children: [null !== rx && (0, ax.jsx)(jr, {
          bind: Ex.markers.bindMarker(TB),
          look: "house",
          label: Kx(rx.labelKey),
          extra: Hx && (0, ax.jsx)(aE.c, {
            name: "hand-back-point-up",
            className: "SmallTextBold TouchTutorialIcon GreenvilleTutorialHand"
          }),
          children: (0, ax.jsx)(aE.c, {
            name: "flag"
          })
        }), null !== vx && (0, ax.jsx)(jr, {
          bind: Ex.markers.bindMarker(pB),
          look: "house",
          label: Kx("greenvilleGame:tutMarkHome"),
          children: (0, ax.jsx)(aE.c, {
            name: "house"
          })
        })]
      })
    }
    var lB = Hx(64599),
      yB = Hx(64604);
    class UB {
      constructor(xx, Ex, Hx) {
        this.api = xx, this.localPlayerId = Ex, this.muffle = Hx, this.flash = document.createElement("div"), this.flashAnimation = null, this.thunders = new Set, this.flash.className = "GreenvilleLightningFlash", document.body.append(this.flash), xx.preloadSounds(["thunderRain"])
      }
      strike(xx, Ex, Hx) {
        const Kx = this.api.getCameraPosition(),
          rx = Math.hypot(Kx[0] - xx, Kx[2] - Ex);
        if (rx > 160) return;
        if ("underground" !== this.muffle()) {
          var vx;
          const xx = .55 * (1 - .6 * rx / 160) * (Hx ? .35 : 1);
          null === (vx = this.flashAnimation) || void 0 === vx || vx.cancel(), this.flashAnimation = this.flash.animate([{
            opacity: 0
          }, {
            opacity: xx,
            offset: .2
          }, {
            opacity: 0
          }], {
            duration: 450,
            easing: "ease-out"
          })
        }
        const Bx = setTimeout((() => {
          this.thunders.delete(Bx), this.api.playSound(this.localPlayerId, "thunderRain", .7 * (1 - rx / 160), .9 + .2 * Math.random()).setMuffle(this.muffle())
        }), rx / 60 * 1e3);
        this.thunders.add(Bx)
      }
      dispose() {
        var xx;
        null === (xx = this.flashAnimation) || void 0 === xx || xx.cancel(), this.flash.remove();
        for (const Ex of this.thunders) clearTimeout(Ex);
        this.thunders.clear()
      }
    }
    const kB = {
        rain: {
          style: yB.b,
          rate: .6
        },
        storm: {
          style: yB.b,
          rate: 1
        },
        snow: {
          style: {
            ...yB.d,
            desktop: {
              capacity: 1200,
              perS: 110
            },
            prefill: !1,
            roofThickness: 1
          },
          rate: 1
        }
      },
      MB = "greenvilleWeatherView";
    class JB {
      constructor(xx, Ex, Hx) {
        this.api = xx, this.localPlayerId = Ex, this.name = Hx, this.sound = null, xx.preloadSounds([Hx])
      }
      set(xx, Ex) {
        0 === xx ? this.stop() : this.sound ? this.sound.setRelativeVolume(xx).setMuffle(Ex) : this.sound = this.api.playSound(this.localPlayerId, this.name, xx, 1, void 0, !0).setMuffle(Ex)
      }
      stop() {
        var xx;
        null === (xx = this.sound) || void 0 === xx || xx.stop(), this.sound = null
      }
    }
    class eB {
      constructor(xx, Ex, Hx) {
        this.api = xx, this.localPlayerId = Ex, this.publishWeather = Hx, this.weather = "clear", this.shown = "clear", this.strength = 0, this.lastMs = 0, this.precipitation = null, this.rain = void 0, this.roofPatter = void 0, this.inSewers = !1, this.inCabin = !1, this.lightning = void 0, this.lightning = new UB(xx, Ex, (() => this.muffle())), this.rain = new JB(xx, Ex, "rainLoop"), this.roofPatter = new JB(xx, Ex, "rainOnRoofLoop"), xx.prepareSoundMuffle("underground")
      }
      Lp(xx) {
        if ("weather" === xx[0]) this.weather = xx[1], this.publishWeather(this.weather);
        else if ("lightning" === xx[0]) {
          var Ex, Hx;
          this.lightning.strike(xx[1], xx[2], null !== (Ex = null === (Hx = this.precipitation) || void 0 === Hx ? void 0 : Hx.isRoofed()) && void 0 !== Ex && Ex)
        } else this.inCabin = xx[1]
      }
      getWeather() {
        return this.weather
      }
      frame(xx, Ex) {
        this.inSewers = Ex;
        const Hx = performance.now(),
          Kx = 0 === this.lastMs ? 0 : Math.min(Hx - this.lastMs, 250);
        if (this.lastMs = Hx, this.shown !== this.weather && 0 === this.strength) {
          var rx, vx;
          this.shown = this.weather;
          const xx = null === (rx = kB[this.shown]) || void 0 === rx ? void 0 : rx.style;
          var Bx;
          if (xx && xx !== (null === (vx = this.precipitation) || void 0 === vx ? void 0 : vx.style)) null === (Bx = this.precipitation) || void 0 === Bx || Bx.dispose(), this.precipitation = new lB.e(this.api, xx)
        }
        const ox = this.shown === this.weather && "clear" !== this.shown ? 1 : 0;
        this.strength = ox > this.strength ? Math.min(ox, this.strength + Kx / 2e4) : Math.max(ox, this.strength - Kx / 2e4);
        const fx = kB[this.shown];
        fx && this.precipitation.onAfterRender(xx, this.strength * fx.rate);
        const cx = (null === fx || void 0 === fx ? void 0 : fx.style) === yB.b ? this.strength * fx.rate : 0;
        this.rain.set(.35 * cx, this.muffle()), this.roofPatter.set("cabin" === this.muffle() ? .4 * cx : 0, null)
      }
      dispose() {
        var xx;
        null === (xx = this.precipitation) || void 0 === xx || xx.dispose(), this.precipitation = null, this.rain.stop(), this.roofPatter.stop(), this.lightning.dispose()
      }
      muffle() {
        return this.inSewers ? "underground" : this.inCabin ? "cabin" : null
      }
    }
    const mB = {
        farmGold: 1,
        oreGold: 1,
        deliveryGold: 1,
        regrowTimeScale: 1,
        smugglerPrice: 1
      },
      LB = {
        clear: mB,
        rain: {
          ...mB,
          farmGold: 1.2,
          regrowTimeScale: .6
        },
        storm: {
          ...mB,
          deliveryGold: 1.5
        },
        snow: {
          ...mB,
          oreGold: 1.3,
          deliveryGold: 1.3,
          regrowTimeScale: 1.4
        },
        fog: {
          ...mB,
          smugglerPrice: .75
        }
      },
      OB = {
        rain: {
          modifier: "Rain",
          icon: "cloud-rain",
          nameKey: "greenvilleGame:weatherRain",
          perkKey: "greenvilleGame:weatherPerkRain",
          perk: "farmGold"
        },
        storm: {
          modifier: "Storm",
          icon: "cloud-bolt",
          nameKey: "greenvilleGame:weatherStorm",
          perkKey: "greenvilleGame:weatherPerkStorm",
          perk: "deliveryGold"
        },
        snow: {
          modifier: "Snow",
          icon: "cloud-snow",
          nameKey: "greenvilleGame:weatherSnow",
          perkKey: "greenvilleGame:weatherPerkSnow",
          perk: "oreGold"
        },
        fog: {
          modifier: "Fog",
          icon: "cloud-fog",
          nameKey: "greenvilleGame:weatherFog",
          perkKey: "greenvilleGame:weatherPerkFog",
          perk: "smugglerPrice"
        }
      };

    function WB(xx) {
      let {
        controller: Ex
      } = xx;
      (0, dx.j)(MB, null);
      const {
        t: Hx
      } = (0, qx.J)(), Kx = Ex ? Ex.getWeather() : "clear";
      if ("clear" === Kx) return null;
      const {
        modifier: rx,
        icon: vx,
        nameKey: Bx,
        perkKey: ox,
        perk: fx
      } = OB[Kx], cx = Hx(ox, {
        percent: Math.round(100 * Math.abs(LB[Kx][fx] - 1))
      });
      return (0, ax.jsx)(jx.g, {
        placement: "statBars",
        children: (0, ax.jsxs)("div", {
          className: Zx()("GreenvilleWeatherChip", rx),
          role: "img",
          "aria-label": `${Hx(Bx)}: ${cx}`,
          children: [(0, ax.jsx)(aE.c, {
            name: vx,
            className: "GreenvilleWeatherChipIcon"
          }), (0, ax.jsx)("span", {
            className: "GreenvilleWeatherChipPerk",
            children: cx
          })]
        })
      })
    }
    const iB = function(xx, Ex, Hx, Kx) {
      let Tx, {
        localPlayerId: Px
      } = Kx;
      const Zx = new kK((xx => {
          vx.l.ap(UK, xx)
        })),
        jx = new hx((xx => {
          vx.l.ap(px, xx)
        }), Zx.holdFor),
        Yx = {
          onGain: () => {
            Tx.playSound(Px, "rpgHandleCoins1", .5, .9 + .3 * Math.random())
          },
          onCoinLanded: (xx, Ex) => {
            Tx.playSound(Px, "pickUp", .3, 1 + .5 * xx / Math.max(1, Ex - 1))
          }
        },
        Sx = [],
        dx = {
          open: xx => {
            for (const Ex of Sx) Ex !== xx && Ex.onMenuClosed();
            (0, fx.D)()
          },
          close: fx.n,
          dismiss: fx.r
        },
        Gx = new aH((xx => {
          vx.l.ap(GH, xx)
        }), dx, ((xx, Ex) => {
          Tx.sendMessageToServer("greenvilleOreSell", {
            oreSellItem: xx,
            greenvilleOreSellRequestId: Ex
          })
        })),
        ux = new uE((xx => {
          vx.l.ap(dE, xx)
        }), dx, ((xx, Ex) => {
          Tx.sendMessageToServer("greenvilleDemolitionPick", {
            demolitionIndex: xx,
            greenvilleDemolitionPickRequestId: Ex
          })
        })),
        ax = new JE((xx => {
          vx.l.ap(kE, xx)
        }), dx, ((xx, Ex) => {
          Tx.sendMessageToServer("greenvilleGaragePick", {
            garageCar: xx,
            greenvilleGaragePickRequestId: Ex
          })
        })),
        Rx = new NK((xx => {
          vx.l.ap(WK, xx)
        })),
        tx = new pK((xx => {
          vx.l.ap(cK, xx)
        }), (xx => {
          vx.l.ap(TK, xx)
        })),
        Ax = new xv(function(xx) {
          return "profIsland" === xx ? nv : Qv
        }(Hx), (xx => {
          vx.l.ap(zr, xx)
        }), (xx => {
          vx.l.ap(Nr, xx)
        }), (xx => {
          vx.l.ap(Cr, xx)
        })),
        bx = new ar((xx => {
          vx.l.ap(Gr, xx)
        }), dx, Ax);
      let Qx = null,
        nx = null,
        wx = null,
        Dx = null;
      const Fx = new sE((xx => {
          vx.l.ap(NE, xx)
        }), (xx => {
          vx.l.ap(CE, xx)
        }), dx, (xx => {
          Tx.sendMessageToServer("greenvilleLumberAction", xx)
        })),
        Xx = new MH((xx => {
          vx.l.ap(yH, xx)
        }), (xx => {
          vx.l.ap(UH, xx)
        }), dx, (xx => {
          Tx.sendMessageToServer("greenvilleFarmAction", xx)
        })),
        qx = new lv((xx => {
          vx.l.ap(Vv, xx)
        }), dx, ((xx, Ex, Hx) => {
          Tx.sendMessageToServer("greenvilleSmuggle", {
            smugglerDay: xx,
            smugglerSlot: Ex,
            greenvilleSmuggleRequestId: Hx
          })
        }), (() => {
          (0, Bx.c)(Tx, Px)
        }));
      Sx.push(Gx, ux, ax, Fx, Xx, qx, bx);
      let gx = null,
        Vx = null,
        Ix = null;
      return {
        onCreate: xx => {
          Tx = xx, Ax.start(xx), Qx = new dr(Rx), nx = new Tr(xx, Rx), Dx = Hx ? null : new eB(xx, Px, (xx => {
            vx.l.ap(MB, xx)
          })), wx = new jB(new cx.b(Sr, "greenvilleGame:marketDistance"), (xx => {
            vx.l.ap(cB, xx)
          }), (Ex => {
            xx.sendMessageToServer("greenvilleTutorialAction", Ex)
          }), Zx.celebrate, Ax), gx = (0, fx.O)((0, rx.createElement)(rx.Fragment, null, (0, rx.createElement)(rB, {
            controller: tx,
            nav: Ax
          }), (0, rx.createElement)(zx, {
            controller: jx
          }), (0, rx.createElement)(mK, {
            controller: Zx
          }), (0, rx.createElement)(Pr, {
            market: Rx,
            markers: Qx
          }), (0, rx.createElement)(IB, {
            controller: wx
          }), (0, rx.createElement)(dB, {
            controller: wx
          }), (0, rx.createElement)(xr, {
            controller: Rx
          }), (0, rx.createElement)(DB, {
            controller: wx
          }), (0, rx.createElement)(Fv, {
            controller: tx
          }), (0, rx.createElement)(WB, {
            controller: Dx
          }), (0, rx.createElement)(gK, {
            controller: tx
          }, (0, rx.createElement)(wB), (0, rx.createElement)(tv, {
            controller: Ax,
            onOpen: bx.open
          }), (0, rx.createElement)(TE, {
            sounds: Yx
          }), (0, rx.createElement)(fK, {
            controller: Xx
          }), (0, rx.createElement)(Hr, {
            controller: Rx
          }), (0, rx.createElement)(dH, {
            controller: Fx
          })), (0, rx.createElement)(qv, {
            controller: tx
          })), {
            content: (0, rx.createElement)(rx.Fragment, null, (0, rx.createElement)(bH, {
              controller: Gx
            }), (0, rx.createElement)(UE, {
              controller: ux
            }), (0, rx.createElement)(LE, {
              controller: ax
            }), (0, rx.createElement)(SH, {
              controller: Fx
            }), (0, rx.createElement)(BK, {
              controller: Xx
            }), (0, rx.createElement)(Ov, {
              controller: qx
            }), (0, rx.createElement)(uv, {
              controller: bx,
              nav: Ax
            })),
            onClose: () => {
              for (const xx of Sx) xx.onMenuClosed()
            }
          }), Vx = (0, fx.K)(bx.open), Ix = (0, ox.x)({
            id: "greenvilleMap",
            labelKey: "greenvilleGame:map",
            icon: {
              kind: "item",
              name: "Compass"
            },
            panel: !0,
            onClick: bx.open
          })
        },
        onClose: () => {
          var xx;
          gx(), Vx(), Ix(), Ax.dispose(), Zx.dispose(), jx.dispose(), Gx.dropPresses(), ux.dropPresses(), ax.dropPresses(), Qx.waypoints.dispose(), nx.dispose(), Fx.dropPresses(), Xx.dropPresses(), wx.dispose(), qx.dropPresses(), null === (xx = Dx) || void 0 === xx || xx.dispose()
        },
        onAfterRender: (xx, Ex) => {
          var Hx;
          const Kx = Tx.getPositionView(Px);
          Qx.frame(Ex, Kx), nx.frame(), wx.frame(Ex, Kx), Ax.frame(Ex, Kx, Tx.isLocalPlayerInVehicle()), null === (Hx = Dx) || void 0 === Hx || Hx.frame(Ex.cameraPosition, Ax.isInSewers())
        },
        onReceivedMessageFromServer: (xx, Ex) => {
          "greenvilleBackpack" === xx ? jx.Lp(Ex) : "greenvilleOreBuyer" === xx ? Gx.Lp(Ex) : "greenvilleLumberMill" === xx ? Fx.Lp(Ex) : "greenvilleDemolition" === xx ? ux.Lp(Ex) : "greenvilleGarage" === xx ? ax.Lp(Ex) : "greenvilleFarmBoard" === xx ? Xx.Lp(Ex) : "greenvilleSmuggler" === xx ? qx.Lp(Ex) : "greenvilleMarket" === xx ? Rx.Lp(Ex) : "greenvilleHud" === xx ? tx.Lp(Ex) : "greenvilleLevelUp" === xx ? Zx.Lp(Ex) : "greenvillePlots" === xx ? Ax.Lp(Ex) : "greenvilleMapMarkers" === xx ? Ax.receiveMarkers(Ex) : "greenvilleTutorial" === xx ? wx.Lp(Ex) : "greenvilleWeather" === xx && Dx.Lp(Ex)
        }
      }
    }
  },
  64541: (xx, Ex, Hx) => {
    function Kx(xx) {
      return document.querySelector(`.HotBar [data-inven-idx="${xx}"]`)
    }
    Hx.d(Ex, {
      d: () => Kx
    })
  },
  64276: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      b: () => vx,
      e: () => ox,
      h: () => Bx
    });
    var Kx = Hx(1131);
    const rx = "(max-height: 420px), (max-width: 650px)";

    function vx() {
      return (0, Kx.e)(rx)
    }

    function Bx(xx) {
      return (0, Kx.j)(rx, xx)
    }

    function ox() {
      return (0, Kx.h)(rx)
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
  41335: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      b: () => ox,
      c: () => Bx
    });
    var Kx = Hx(12047);
    const rx = {
        Water: [63, 118, 228],
        Lava: [232, 110, 30]
      },
      vx = [150, 150, 150],
      Bx = -2147483648;
    class ox {
      constructor(xx) {
        this.averages = xx, this.byId = new Map
      }
      get(xx) {
        var Ex, Hx, Bx, ox, fx;
        const cx = this.byId.get(xx);
        if (void 0 !== cx) return cx;
        const Tx = null !== (Ex = null === (Hx = Kx.h[xx]) || void 0 === Hx ? void 0 : Hx.name) && void 0 !== Ex ? Ex : "",
          px = Tx.split("|")[0],
          hx = null !== (Bx = this.averages[Tx]) && void 0 !== Bx ? Bx : this.averages[px],
          Px = null !== (ox = null !== (fx = null === hx || void 0 === hx ? void 0 : hx[0]) && void 0 !== fx ? fx : rx[px]) && void 0 !== ox ? ox : 0 === (null === hx || void 0 === hx ? void 0 : hx.length) ? null : vx;
        return this.byId.set(xx, Px), Px
      }
      getDrawnIds() {
        const xx = new Uint8Array(65536);
        for (let Ex = 1; Ex < 65536; Ex++) void 0 !== Kx.h[Ex] && null !== this.get(Ex) && (xx[Ex] = 1);
        return xx
      }
      drawPixel(xx, Ex, Hx, Kx, rx, vx) {
        const ox = function(xx, Ex, Hx) {
            const Kx = xx - Ex + (xx - Hx);
            return Math.max(.65, Math.min(1.2, .97 + .055 * Kx))
          }(Kx, rx === Bx ? Kx : rx, vx === Bx ? Kx : vx),
          fx = this.get(Hx);
        xx[Ex] = fx[0] * ox, xx[Ex + 1] = fx[1] * ox, xx[Ex + 2] = fx[2] * ox, xx[Ex + 3] = 255
      }
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);