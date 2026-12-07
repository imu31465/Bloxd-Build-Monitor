export const id = 247;
export const ids = [247];
export const modules = {
  36858: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      c: () => Vb,
      e: () => Sb,
      h: () => Hb
    });
    var Yb = Qb(73);
    const Vb = new class {
      constructor() {
        this.inFlight = new Map, this.landings = new Map, this.listeners = new Set
      }
      getInFlight(bb) {
        var Lb;
        return null !== (Lb = this.inFlight.get(bb)) && void 0 !== Lb ? Lb : 0
      }
      setInFlight(bb, Lb) {
        this.getInFlight(bb) !== Lb && (this.inFlight.set(bb, Lb), this.notify())
      }
      subscribe(bb) {
        return this.listeners.add(bb), () => {
          this.listeners.delete(bb)
        }
      }
      getLanding(bb) {
        var Lb, Qb;
        return null !== (Lb = null === (Qb = this.landings.get(bb)) || void 0 === Qb ? void 0 : Qb.at(-1)) && void 0 !== Lb ? Lb : null
      }
      hasLanding(bb, Lb) {
        var Qb, Yb;
        return null !== (Qb = null === (Yb = this.landings.get(bb)) || void 0 === Yb ? void 0 : Yb.includes(Lb)) && void 0 !== Qb && Qb
      }
      addLanding(bb, Lb) {
        var Qb;
        const Yb = null !== (Qb = this.landings.get(bb)) && void 0 !== Qb ? Qb : [];
        return this.landings.set(bb, [...Yb, Lb]), this.notify(), () => {
          this.landings.set(bb, this.landings.get(bb).filter((bb => bb !== Lb))), this.notify()
        }
      }
      notify() {
        for (const bb of this.listeners) bb()
      }
    };

    function Hb(bb, Lb) {
      const [Qb, Hb] = (0, Yb.useState)((() => Vb.getInFlight(bb)));
      return (0, Yb.useLayoutEffect)((() => {
        const Lb = () => {
          Hb(Vb.getInFlight(bb))
        };
        return Lb(), Vb.subscribe(Lb)
      }), [bb]), Math.max(0, Lb - Qb)
    }

    function Sb(bb, Lb) {
      let Qb = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
      (0, Yb.useLayoutEffect)((() => {
        if (Qb) return Vb.addLanding(bb, Lb.current)
      }), [bb, Lb, Qb])
    }
  },
  43268: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      e: () => Vb
    });
    var Yb = Qb(43274);
    async function Vb() {
      const {
        averageColors: bb
      } = await Qb.e(262).then((() => Qb(37066)));
      return new Yb.e(bb)
    }
  },
  43249: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      b: () => fb
    });
    var Yb = Qb(40237),
      Vb = Qb(1477),
      Hb = Qb(1518),
      Sb = Qb(42103),
      rb = Qb(42185);
    class fb {
      constructor(bb, Lb) {
        var Qb;
        this.classes = bb, this.distanceKey = Lb, this.markers = new Map, this.refs = new Map, this.viewport = {
          width: window.innerWidth,
          height: window.innerHeight
        }, this.render = null, this.lG = !1, this.xJ = () => {
          this.viewport = {
            width: window.innerWidth,
            height: window.innerHeight
          }
        }, window.addEventListener("resize", this.xJ), null === (Qb = window.visualViewport) || void 0 === Qb || Qb.addEventListener("resize", this.xJ)
      }
      bindMarker(bb) {
        const Lb = this.refs.get(bb);
        if (Lb) return Lb;
        const Qb = Lb => {
          var Yb;
          null === (Yb = this.markers.get(bb)) || void 0 === Yb || Yb.stopObserving(), this.markers.delete(bb), Lb && !this.lG ? (this.markers.set(bb, this.mount(Lb)), this.refs.set(bb, Qb)) : this.refs.delete(bb)
        };
        return this.refs.set(bb, Qb), Qb
      }
      hasMarkers() {
        return this.markers.size > 0
      }
      setRender(bb) {
        this.render = bb
      }
      update(bb, Lb, Qb, Yb, Vb) {
        const Hb = this.markers.get(bb);
        Hb && (Hb.target ??= [0, 0, 0], Hb.target[0] = Lb, Hb.target[1] = Qb, Hb.target[2] = Yb, this.place(Hb), this.Ub(Hb, Vb && Math.hypot(Lb - Vb[0], Qb - Vb[1], Yb - Vb[2])))
      }
      toggleClass(bb, Lb, Qb) {
        var Yb;
        null === (Yb = this.markers.get(bb)) || void 0 === Yb || Yb.root.classList.toggle(Lb, Qb)
      }
      dispose() {
        var bb;
        this.lG = !0, window.removeEventListener("resize", this.xJ), null === (bb = window.visualViewport) || void 0 === bb || bb.removeEventListener("resize", this.xJ);
        for (const Lb of this.markers.values()) Lb.stopObserving();
        this.markers.clear(), this.refs.clear(), this.render = null
      }
      place(bb) {
        const {
          render: Lb,
          viewport: Qb
        } = this;
        if (!Lb || !bb.target) return;
        const Yb = (50 - Lb.screenBandPct.y) / 100 * Qb.height,
          Vb = {
            x: bb.halfSize.width + 8,
            top: bb.halfSize.height + 8,
            bottom: bb.halfSize.height + bb.labelsBelow + Yb
          },
          Hb = Lb.projectWorldPosToViewport(bb.target),
          fb = null !== Hb && void 0 !== Hb ? Hb : Lb.projectWorldPosToScreenPos(bb.target),
          mb = (0, rb.b)({
            x: fb.x,
            y: fb.y,
            text: Hb
          }, Vb, Qb);
        (0, Sb.d)(bb.root, Math.round(100 * mb.x) / 100, Math.round(100 * mb.y) / 100)
      }
      Ub(bb, Lb) {
        if (null === Lb) return void(null !== bb.metres && (bb.metres = null, bb.distance.textContent = ""));
        const Qb = Date.now();
        (null === bb.metres || (0, Yb.b)(Lb, bb.metres, bb.metresShownAt)) && (bb.metres = Math.round(Lb), bb.metresShownAt = Qb, bb.distance.textContent = (0, Vb.A)(Hb.f.get().getCurrentLanguageCode(), this.distanceKey, {
          distance: String(bb.metres)
        }))
      }
      mount(bb) {
        const Lb = {
            root: bb,
            distance: bb.querySelector(`.${this.classes.distance}`),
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
          Qb = bb.querySelector(`.${this.classes.labels}`),
          Yb = new ResizeObserver((() => {
            Lb.halfSize = {
              width: Math.max(bb.offsetWidth, Qb.offsetWidth) / 2,
              height: bb.offsetHeight / 2
            }, Lb.labelsBelow = Qb.offsetTop + Qb.offsetHeight - bb.offsetHeight, this.place(Lb)
          }));
        return Yb.observe(bb, {
          box: "border-box"
        }), Yb.observe(Qb, {
          box: "border-box"
        }), Lb.stopObserving = () => {
          Yb.disconnect()
        }, Lb
      }
    }
  },
  43254: (bb, Lb, Qb) => {
    Qb.r(Lb), Qb.d(Lb, {
      default: () => US
    });
    const Yb = ["market", "demolition", "mining", "woodcutting", "farming"];
    var Vb = Qb(73),
      Hb = Qb(30),
      Sb = Qb(42331),
      rb = Qb(3861),
      fb = Qb(3852),
      mb = Qb(43249),
      Ab = Qb(4423);
    const Fb = "greenvilleBackpackView";
    class wb {
      constructor(bb, Lb) {
        this.YF = bb, this.onCentredBurst = Lb, this.view = null, this.arrivalToken = 0, this.showToken = 0, this.unloadToken = 0, this.burstTimer = null
      }
      getView() {
        return this.view
      }
      JF(bb) {
        if ("hide" === bb[0]) this.view = null;
        else if ("show" === bb[0]) {
          var Lb, Qb;
          const [, Yb, Vb, Hb, Sb] = bb;
          this.view = {
            bag: Yb,
            capacity: Vb,
            shardsPerItem: Hb,
            pile: Sb.flatMap((bb => {
              let [Lb, Qb] = bb;
              return Array(Qb).fill(Lb)
            })),
            total: Sb.reduce(((bb, Lb) => {
              let [, Qb] = Lb;
              return bb + Qb
            }), 0),
            contents: Sb,
            arrival: null,
            showToken: ++this.showToken,
            unload: null !== (Lb = null === (Qb = this.view) || void 0 === Qb ? void 0 : Qb.unload) && void 0 !== Lb ? Lb : null
          }
        } else {
          if (null === this.view) return void console.warn(`[greenville] backpack ${bb[0]} with no backpack shown`);
          if ("unload" === bb[0]) {
            const Lb = this.view.total >= this.view.capacity && !(0, Ab.d)();
            this.view = {
              ...this.view,
              unload: {
                token: ++this.unloadToken,
                items: bb[1],
                bursting: Lb
              }
            }, Lb && this.startBurst()
          } else {
            var Yb, Vb;
            const Lb = bb[1],
              Qb = this.view.contents.find((bb => {
                let [Qb] = bb;
                return Qb === Lb
              })),
              Hb = this.view.contents.filter((bb => {
                let [Qb] = bb;
                return Qb !== Lb
              })),
              Sb = null !== (Yb = null === Qb || void 0 === Qb ? void 0 : Qb[1]) && void 0 !== Yb ? Yb : 0,
              rb = null !== (Vb = null === Qb || void 0 === Qb ? void 0 : Qb[2]) && void 0 !== Vb ? Vb : 0;
            "shard" === bb[0] ? this.view = {
              ...this.view,
              contents: [...Hb, [Lb, Sb, rb + 1]]
            } : this.view = {
              ...this.view,
              total: this.view.total + 1,
              contents: [...Hb, [Lb, Sb + 1, 0]],
              pile: [...this.view.pile, Lb],
              arrival: {
                item: Lb,
                token: ++this.arrivalToken,
                fromShards: rb > 0
              }
            }
          }
        }
        this.YF(this.view)
      }
      dispose() {
        null !== this.burstTimer && (window.clearTimeout(this.burstTimer), this.burstTimer = null)
      }
      startBurst() {
        this.dispose(), this.onCentredBurst(900), this.burstTimer = window.setTimeout((() => {
          var bb;
          this.burstTimer = null;
          const Lb = null === (bb = this.view) || void 0 === bb ? void 0 : bb.unload;
          Lb && (this.view = {
            ...this.view,
            unload: {
              ...Lb,
              bursting: !1
            }
          }, this.YF(this.view))
        }), 900)
      }
    }
    var Xb = Qb(1385),
      Gb = Qb.n(Xb),
      Tb = Qb(40172),
      kb = Qb(2556),
      ib = Qb(4639),
      ab = Qb(1804);
    const lb = Qb.p + "static/media/basketBack.894735b1b96ae0c08f802076fbc78da3.svg";
    const Nb = Qb.p + "static/media/basketFront.2576af8c356cd306a74d58a5622f450e.svg";
    var sb = Qb(1569);
    const xb = {
        rucksack: {
          className: "Rucksack",
          back: "data:image/png;base64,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",
          front: null
        },
        basket: {
          className: "Basket",
          back: lb,
          front: Nb
        }
      },
      zb = [
        [12, 21, -8],
        [37, 21, 5],
        [62, 21, -4],
        [24, 8, 9],
        [50, 8, -6]
      ],
      Pb = (0, Vb.forwardRef)((function(bb, Lb) {
        let {
          bag: Qb,
          contents: Yb,
          pile: Vb,
          capacity: Hb,
          full: Sb,
          children: rb
        } = bb;
        const fb = xb[Qb];
        return (0, sb.jsxs)("div", {
          ref: Lb,
          className: Gb()("GreenvilleBackpackBag", fb.className, {
            Full: Sb
          }),
          children: [rb, (0, sb.jsx)("img", {
            className: "GreenvilleBackpackArt",
            src: fb.back,
            alt: "",
            draggable: !1
          }), "rucksack" === Qb && (0, sb.jsx)(Jb, {
            contents: Yb,
            capacity: Hb
          }), "basket" === Qb && (0, sb.jsx)(eb, {
            pile: Vb
          }), null !== fb.front && (0, sb.jsx)("img", {
            className: "GreenvilleBackpackArt",
            src: fb.front,
            alt: "",
            draggable: !1
          })]
        })
      }));

    function gb() {
      for (const {
          back: bb,
          front: Lb
        }
        of Object.values(xb))
        for (const Qb of null === Lb ? [bb] : [bb, Lb]) {
          const bb = new Image;
          bb.src = Qb, bb.decode().catch((bb => {
            console.error("[greenville] bag art failed to load", Qb, bb)
          }))
        }
    }

    function Jb(bb) {
      let {
        contents: Lb,
        capacity: Qb
      } = bb;
      const Yb = [...Lb].sort(((bb, Lb) => {
        let [Qb] = bb, [Yb] = Lb;
        return Qb.localeCompare(Yb)
      }));
      let Vb = 0;
      return (0, sb.jsx)("div", {
        className: "GreenvilleBackpackWindow",
        children: Yb.map((bb => {
          let [Lb, Yb] = bb;
          const Hb = Math.min(1 - Vb, Yb / Qb),
            Sb = (0, sb.jsx)(Kb, {
              item: Lb,
              below: Vb,
              share: Hb
            }, Lb);
          return Vb += Hb, Sb
        }))
      })
    }

    function eb(bb) {
      let {
        pile: Lb
      } = bb;
      return (0, sb.jsx)(sb.Fragment, {
        children: Lb.map(((bb, Lb) => {
          const [Qb, Yb, Vb] = zb[Lb];
          return (0, sb.jsx)("div", {
            className: "GreenvilleBasketGood",
            style: {
              left: `${Qb}%`,
              top: `${Yb}%`,
              rotate: `${Vb}deg`
            },
            children: (0, sb.jsx)(kb.c, {
              itemName: bb,
              amount: 0
            })
          }, Lb)
        }))
      })
    }
    const Kb = (0, Vb.memo)((function(bb) {
      let {
        item: Lb,
        below: Qb,
        share: Yb
      } = bb;
      return (0, sb.jsx)("div", {
        className: "GreenvilleBackpackOre",
        style: {
          bottom: `calc(var(--rise) * ${Qb})`,
          height: `calc(var(--rise) * ${Yb} + var(--slant))`
        },
        children: Array.from({
          length: 18
        }, ((bb, Qb) => (0, sb.jsx)("div", {
          className: "GreenvilleBackpackOreTile",
          children: (0, sb.jsx)(kb.c, {
            itemName: Lb,
            amount: 0
          })
        }, Qb)))
      })
    }));
    var pb = Qb(90),
      Mb = Qb(23),
      ob = Qb(2370),
      jb = Qb(1477);
    const Ib = [{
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

    function Eb(bb, Lb) {
      const Qb = bb.getBoundingClientRect(),
        Yb = Lb.left + Lb.width / 2 - (Qb.left + Qb.width / 2);
      return bb.animate([{
        transform: `translate(${Yb}px, ${Lb.bottom-Qb.bottom}px) scale(${Lb.width/Qb.width})`
      }, {
        transform: "none"
      }], {
        duration: 480,
        easing: "cubic-bezier(0.34, 1.35, 0.64, 1)"
      })
    }

    function Ob(bb) {
      let {
        view: Lb,
        bursting: Qb,
        leaving: Yb,
        bagRef: Hb,
        cornerBag: Sb,
        leftFrom: rb
      } = bb;
      const {
        t: fb
      } = (0, jb.F)(), {
        isTouchScreen: mb
      } = (0, Mb.m)(["isTouchScreen"]), Fb = (0, Vb.useRef)(null), wb = (0, Vb.useRef)(Qb).current;
      return (0, Vb.useLayoutEffect)((() => {
        const bb = Fb.current,
          Lb = wb || (0, Ab.d)() ? null : Eb(bb, Sb.current.getBoundingClientRect());
        return () => {
          rb.current = bb.getBoundingClientRect(), null === Lb || void 0 === Lb || Lb.cancel()
        }
      }), [wb, Sb, rb]), (0, Vb.useLayoutEffect)((() => {
        if (!Qb || (0, Ab.d)()) return;
        const bb = Hb.current.animate(Ib, {
          duration: 520,
          easing: "ease-out"
        });
        return () => {
          bb.cancel()
        }
      }), [Qb, Hb]), (0, pb.createPortal)((0, sb.jsxs)("div", {
        className: Gb()("GreenvilleBackpackSpotlight", {
          Basket: "basket" === Lb.bag,
          Bursting: Qb,
          Leaving: Yb
        }),
        role: "status",
        children: [(0, sb.jsx)("span", {
          className: "GreenvilleBackpackSpotlightTitle FullyFancyText",
          children: fb("basket" === Lb.bag ? "greenvilleGame:basketFull" : "greenvilleGame:backpackFull")
        }), (0, sb.jsxs)("div", {
          className: "GreenvilleBackpackSpotlightStage",
          children: [(0, sb.jsx)("div", {
            className: "GreenvilleBackpackSpotlightGlow"
          }), (0, sb.jsx)("div", {
            className: "GreenvilleBackpackSpotlightRing"
          }), (0, sb.jsx)("div", {
            ref: Fb,
            className: "GreenvilleBackpackSpotlightMover",
            children: (0, sb.jsx)(Pb, {
              ref: Hb,
              bag: Lb.bag,
              contents: Lb.contents,
              pile: Lb.pile,
              capacity: Lb.capacity,
              full: !Qb
            })
          })]
        }), (0, sb.jsxs)("div", {
          className: "GreenvilleBackpackSpotlightPrompt SmallTextBold",
          children: ["basket" === Lb.bag && fb("greenvilleGame:basketReturnClerk"), "rucksack" === Lb.bag && mb && fb("greenvilleGame:backpackReturnSurfaceTouch"), "rucksack" === Lb.bag && !mb && (0, sb.jsxs)(sb.Fragment, {
            children: [(0, sb.jsx)(ob.b, {
              noaAction: "SpecialAction2"
            }), fb("greenvilleGame:backpackReturnSurface")]
          })]
        })]
      }), document.body)
    }
    var Bb = Qb(2415),
      hb = Qb(43263);
    const tb = [{
      transform: "scale(1.3)"
    }, {
      transform: "scale(1)"
    }];
    let Cb = 1;

    function qb(bb) {
      let {
        x: Lb,
        y: Qb
      } = bb;
      return {
        x: Math.min(Math.max(Lb, 32), window.innerWidth - 32),
        y: Math.min(Math.max(Qb, 32), window.innerHeight - 32)
      }
    }

    function ub(bb) {
      let {
        unload: Lb,
        from: Qb
      } = bb;
      const Yb = (0, ib.e)(),
        [Hb, Sb] = (0, Vb.useState)([]),
        [rb, fb] = (0, Vb.useState)([]),
        mb = (0, Vb.useRef)(null),
        Fb = (0, Vb.useRef)(null === Lb || void 0 === Lb ? void 0 : Lb.token);
      (0, Vb.useLayoutEffect)((() => {
        if (null !== Lb && Lb.token !== Fb.current && (Fb.current = Lb.token, !Yb && !(0, Ab.d)())) {
          const bb = function(bb, Lb) {
            const Qb = Math.max(1, Math.min(4, Math.floor(14 / bb.items.length))),
              Yb = [];
            for (const [Hb, Sb] of bb.items) {
              const bb = Math.min(Sb, Qb);
              for (let Lb = 0; Lb < bb; Lb++) Yb.push({
                item: Hb,
                gain: Lb === bb - 1 ? Sb : null
              })
            }
            const Vb = {
              x: Lb.left + Lb.width / 2,
              y: Lb.top + .55 * Lb.height
            };
            return Yb.map(((bb, Qb) => {
              let {
                item: Hb,
                gain: Sb
              } = bb;
              const rb = (240 * (Qb + .5) / Yb.length - 210 + 16 * (Math.random() - .5)) * Math.PI / 180,
                fb = Lb.height * (.6 + .35 * Math.random());
              return {
                id: Cb++,
                item: Hb,
                order: Qb,
                from: Vb,
                burstTo: qb({
                  x: Vb.x + Math.cos(rb) * fb,
                  y: Vb.y + Math.sin(rb) * fb
                }),
                spinDeg: 540 * (Math.random() - .5),
                gain: Sb
              }
            }))
          }(Lb, Qb.current.getBoundingClientRect());
          Sb((Lb => [...Lb, ...bb]))
        }
      }), [Lb]), (0, Vb.useEffect)((() => () => {
        var bb;
        null === (bb = mb.current) || void 0 === bb || bb.cancel()
      }), []);
      const wb = (0, Vb.useCallback)(((bb, Lb) => {
          var Qb;
          null !== Lb && void 0 !== Lb && Lb.slot && (null === (Qb = mb.current) || void 0 === Qb || Qb.cancel(), mb.current = Lb.element.animate(tb, {
            duration: 200,
            easing: "ease-out"
          }));
          if (null !== Lb && null !== bb.gain) {
            const Qb = Lb.element.getBoundingClientRect(),
              Yb = {
                id: bb.id,
                item: bb.item,
                count: bb.gain,
                at: {
                  x: Qb.left + Qb.width / 2,
                  y: Qb.top
                }
              };
            fb((bb => [...bb, Yb]))
          }
          Sb((Lb => Lb.filter((Lb => Lb.id !== bb.id))))
        }), []),
        Xb = (0, Vb.useCallback)((bb => {
          fb((Lb => Lb.filter((Lb => Lb.id !== bb))))
        }), []);
      return (0, pb.createPortal)((0, sb.jsxs)(sb.Fragment, {
        children: [Hb.map((bb => (0, sb.jsx)(yb, {
          flight: bb,
          onLanded: wb
        }, bb.id))), rb.map((bb => (0, sb.jsxs)("div", {
          className: "GreenvilleBackpackGain SmallTextBold",
          style: {
            left: bb.at.x,
            top: bb.at.y
          },
          onAnimationEnd: () => {
            Xb(bb.id)
          },
          children: ["+", bb.count, (0, sb.jsx)("div", {
            className: "GreenvilleBackpackGainIcon",
            children: (0, sb.jsx)(kb.c, {
              itemName: bb.item,
              amount: 0
            })
          })]
        }, bb.id)))]
      }), document.body)
    }

    function cb(bb, Lb, Qb) {
      let {
        x: Yb,
        y: Vb
      } = bb;
      return `translate(${Yb}px, ${Vb}px) scale(${Lb}) rotate(${Qb}deg)`
    }

    function yb(bb) {
      let {
        flight: Lb,
        onLanded: Qb
      } = bb;
      const Yb = (0, Vb.useRef)(null);
      return (0, Vb.useEffect)((() => {
        const {
          from: bb,
          burstTo: Vb,
          spinDeg: Hb,
          order: Sb
        } = Lb, rb = Yb.current, fb = rb.animate([{
          transform: cb(bb, .4, 0),
          opacity: 0
        }, {
          opacity: 1,
          offset: .2
        }, {
          transform: cb(Vb, 1.3, Hb),
          opacity: 1
        }], {
          duration: 420,
          delay: 15 * Sb,
          easing: "cubic-bezier(0.15, 0.85, 0.3, 1)",
          fill: "both"
        });
        let mb = null;
        return fb.onfinish = () => {
          const bb = function(bb) {
            const Lb = Bb.gameBridge.latest("hotbar").items.findIndex((Lb => (null === Lb || void 0 === Lb ? void 0 : Lb.name) === bb)),
              Qb = -1 === Lb ? null : (0, hb.b)(Lb);
            if (null !== Qb) return {
              element: Qb,
              slot: !0
            };
            const Yb = document.querySelector(".HotBar");
            return null === Yb ? null : {
              element: Yb,
              slot: !1
            }
          }(Lb.item);
          if (null === bb) return void Qb(Lb, null);
          const Yb = bb.element.getBoundingClientRect();
          mb = rb.animate([{
            transform: cb(Vb, 1.3, Hb),
            easing: "ease-out"
          }, {
            transform: cb({
              x: Vb.x,
              y: Vb.y - 24
            }, 1.4, 1.1 * Hb),
            offset: .3,
            easing: "cubic-bezier(0.55, 0, 1, 0.45)"
          }, {
            transform: cb({
              x: Yb.left + Yb.width / 2,
              y: Yb.top + Yb.height / 2
            }, .6, 0)
          }], {
            duration: 460,
            delay: 140 + 60 * Sb,
            fill: "both"
          }), mb.onfinish = () => {
            Qb(Lb, bb)
          }
        }, () => {
          fb.onfinish = null, fb.cancel(), null !== mb && (mb.onfinish = null, mb.cancel())
        }
      }), [Lb, Qb]), (0, sb.jsx)("div", {
        ref: Yb,
        className: "GreenvilleBackpackFlyingOut",
        children: (0, sb.jsx)(kb.c, {
          itemName: Lb.item,
          amount: 0
        })
      })
    }
    const Wb = 1800,
      Db = [{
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
      Ub = [{
        transform: "scale(1.3)"
      }, {
        transform: "scale(1)"
      }];
    let Zb = 1;

    function nb(bb) {
      let {
        controller: Lb
      } = bb;
      (0, ab.h)(Fb, null), (0, Vb.useEffect)(gb, []);
      const Qb = Lb.getView();
      return null === Qb ? null : (0, sb.jsx)(Tb.e, {
        placement: "bottomLeft",
        children: (0, sb.jsx)(vb, {
          view: Qb
        })
      })
    }

    function vb(bb) {
      let {
        view: Lb
      } = bb;
      const Qb = (0, ib.e)(),
        [Yb, Hb] = (0, Vb.useState)([]),
        Sb = (0, Vb.useRef)(null),
        rb = (0, Vb.useRef)(null),
        fb = (0, Vb.useRef)(null),
        mb = (0, Vb.useRef)(null),
        Fb = (0, Vb.useRef)([]),
        wb = (0, Vb.useRef)({
          arrival: Lb.arrival,
          showToken: Lb.showToken
        }),
        {
          arrival: Xb,
          showToken: Tb,
          unload: ab
        } = Lb,
        lb = null !== ab && ab.bursting;
      (0, Vb.useLayoutEffect)((() => {
        var bb;
        if (Tb !== wb.current.showToken) Hb([]);
        else if (null !== Xb && Xb.token !== (null === (bb = wb.current.arrival) || void 0 === bb ? void 0 : bb.token) && !(0, Ab.d)()) {
          const bb = {
            id: Zb++,
            item: Xb.item,
            fromShards: Xb.fromShards,
            driftEm: 1.4 * (Math.random() - .5),
            spinDeg: 70 * (Math.random() - .5)
          };
          Hb((Lb => Lb.length < 6 ? [...Lb, bb] : Lb))
        }
        wb.current = {
          arrival: Xb,
          showToken: Tb
        }
      }), [Xb, Tb]), (0, Vb.useEffect)((() => () => {
        for (const bb of Fb.current) bb.cancel()
      }), []);
      const Nb = (0, Vb.useCallback)((() => {
          for (const bb of Fb.current) bb.cancel();
          Fb.current = [Sb.current.animate(Db, {
            duration: 300,
            easing: "ease-out"
          }), mb.current.animate(Ub, {
            duration: 220,
            easing: "ease-out"
          })]
        }), []),
        xb = (0, Vb.useCallback)((bb => {
          Hb((Lb => Lb.filter((Lb => Lb.id !== bb)))), Nb()
        }), [Nb]),
        zb = Lb.total - Yb.length,
        gb = zb >= Lb.capacity,
        Jb = function(bb) {
          const [Lb, Qb] = (0, Vb.useState)(null);
          return (0, Vb.useLayoutEffect)((() => {
            if (!bb) return void Qb(null);
            Qb("shown");
            const Lb = window.setTimeout((() => {
                Qb("leaving")
              }), Wb),
              Yb = window.setTimeout((() => {
                Qb(null)
              }), 2050);
            return () => {
              window.clearTimeout(Lb), window.clearTimeout(Yb)
            }
          }), [bb]), Lb
        }("basket" === Lb.bag && gb),
        eb = !Qb && ("basket" === Lb.bag ? null !== Jb : gb || lb);
      (0, Vb.useLayoutEffect)((() => {
        const bb = fb.current;
        if (eb || null === bb) return;
        if (fb.current = null, (0, Ab.d)()) return;
        const Lb = Eb(Sb.current, bb);
        return () => {
          Lb.cancel()
        }
      }), [eb]);
      const Kb = Lb.contents.map((bb => {
          let [Qb, Vb, Hb] = bb;
          const Sb = Yb.filter((bb => bb.item === Qb)),
            rb = Sb.some((bb => bb.fromShards));
          return [Qb, Vb - Sb.length, rb ? Lb.shardsPerItem : Hb]
        })),
        pb = Kb.filter((bb => {
          let [, Lb, Qb] = bb;
          return Lb > 0 || Qb > 0
        })).reverse().slice(0, 4);
      return (0, sb.jsxs)("div", {
        className: Gb()("GreenvilleBackpack", {
          Basket: "basket" === Lb.bag,
          Away: eb
        }),
        children: [(0, sb.jsxs)("div", {
          className: "GreenvilleBackpackCount SmallTextBold",
          children: [(0, sb.jsx)("span", {
            ref: mb,
            className: Gb()("GreenvilleBackpackTotal", {
              Full: gb
            }),
            children: zb
          }), (0, sb.jsxs)("span", {
            className: "GreenvilleBackpackCapacity",
            children: ["/ ", Lb.capacity]
          })]
        }), (0, sb.jsxs)("div", {
          className: "GreenvilleBackpackRow",
          children: [(0, sb.jsx)(Pb, {
            ref: Sb,
            bag: Lb.bag,
            contents: Kb,
            pile: Lb.pile.slice(0, Lb.pile.length - Yb.length),
            capacity: Lb.capacity,
            full: gb,
            children: Yb.map((bb => (0, sb.jsx)(db, {
              drop: bb,
              onLanded: xb
            }, bb.id)))
          }), eb && (0, sb.jsx)(Ob, {
            view: Lb,
            bursting: lb,
            leaving: "leaving" === Jb,
            bagRef: rb,
            cornerBag: Sb,
            leftFrom: fb
          }), (0, sb.jsx)(ub, {
            unload: ab,
            from: eb ? rb : Sb
          }), (0, sb.jsx)("div", {
            className: "GreenvilleBackpackInfo",
            children: pb.length > 0 && (0, sb.jsx)("div", {
              className: "GreenvilleBackpackTallies",
              children: pb.map((bb => {
                let [Qb, Yb, Vb] = bb;
                return (0, sb.jsxs)("div", {
                  className: "GreenvilleBackpackTally",
                  children: [(0, sb.jsx)("div", {
                    className: "GreenvilleBackpackTallyIcon",
                    children: (0, sb.jsx)(kb.c, {
                      itemName: Qb,
                      amount: 0
                    })
                  }), Yb > 0 && (0, sb.jsxs)("span", {
                    className: "SmallTextBold",
                    children: ["\xd7", Yb]
                  }), Vb > 0 && (0, sb.jsx)(Rb, {
                    shards: Vb,
                    shardsPerItem: Lb.shardsPerItem
                  })]
                }, Qb)
              }))
            })
          })]
        })]
      })
    }

    function Rb(bb) {
      let {
        shards: Lb,
        shardsPerItem: Qb
      } = bb;
      return (0, sb.jsx)("div", {
        className: "GreenvilleBackpackShards",
        children: Array.from({
          length: Qb
        }, ((bb, Qb) => (0, sb.jsx)("span", {
          className: Gb()("GreenvilleBackpackShard", {
            Filled: Qb < Lb
          })
        }, Qb)))
      })
    }

    function db(bb) {
      let {
        drop: Lb,
        onLanded: Qb
      } = bb;
      const Yb = (0, Vb.useRef)(null);
      return (0, Vb.useLayoutEffect)((() => {
        const {
          driftEm: bb,
          spinDeg: Vb
        } = Lb, Hb = Yb.current.animate([{
          transform: `translate(${bb}em, -3.2em) rotate(${Vb}deg) scale(1.2)`,
          opacity: 0
        }, {
          transform: `translate(${.7*bb}em, -2.4em) rotate(${.7*Vb}deg) scale(1.1)`,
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
        return Hb.onfinish = () => {
          Qb(Lb.id)
        }, () => {
          Hb.onfinish = null, Hb.cancel()
        }
      }), [Lb, Qb]), (0, sb.jsx)("div", {
        ref: Yb,
        className: "GreenvilleBackpackFalling",
        children: (0, sb.jsx)(kb.c, {
          itemName: Lb.item,
          amount: 0
        })
      })
    }
    var bL = Qb(36869),
      LL = Qb(3813),
      QL = Qb(36858);
    const YL = "gold",
      VL = "Gold Coin";

    function HL() {
      var bb, Lb;
      return null !== (bb = null === (Lb = (0, LL.j)("currencyAmounts")) || void 0 === Lb ? void 0 : Lb[YL].amount) && void 0 !== bb ? bb : 0
    }
    const SL = [{
        transform: "scale(1.18)"
      }, {
        transform: "scale(1)"
      }],
      rL = [{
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
    let fL = 1;

    function mL(bb) {
      var Lb;
      let {
        sounds: Qb
      } = bb;
      const Yb = null === (Lb = (0, LL.j)("currencyAmounts")) || void 0 === Lb ? void 0 : Lb[YL];
      return !Yb || Yb.hidden ? null : (0, sb.jsx)(AL, {
        gold: Yb.amount,
        sounds: Qb
      })
    }

    function AL(bb) {
      let {
        gold: Lb,
        sounds: Qb
      } = bb;
      const Yb = (0, ib.e)(),
        [Hb, Sb] = (0, Vb.useState)([]),
        rb = (0, Vb.useRef)(null),
        fb = (0, Vb.useRef)(null),
        mb = (0, Vb.useRef)(null),
        Fb = (0, Vb.useRef)(null),
        wb = (0, Vb.useRef)(Lb);
      (0, Vb.useLayoutEffect)((() => {
        const bb = Lb - wb.current;
        if (wb.current = Lb, !(bb <= 0) && (Qb.onGain(), !Yb && !(0, Ab.d)())) {
          const Lb = function(bb) {
            const Lb = Math.max(1, Math.min(8, Math.floor(bb))),
              Qb = Math.floor(bb / Lb),
              Yb = [];
            for (let Vb = 0; Vb < Lb; Vb++) {
              const Hb = -Math.PI / 2 + (1 === Lb ? 0 : 2.4 * (Vb / (Lb - 1) - .5)) + .3 * (Math.random() - .5),
                Sb = 40 + 35 * Math.random();
              Yb.push({
                id: fL++,
                burst: {
                  x: Math.cos(Hb) * Sb,
                  y: Math.sin(Hb) * Sb
                },
                gold: Vb === Lb - 1 ? bb - Qb * (Lb - 1) : Qb,
                delayMs: 45 * Vb,
                step: Vb,
                steps: Lb
              })
            }
            return Yb
          }(bb);
          Sb((bb => [...bb, ...Lb.slice(0, Math.max(0, 24 - bb.length))]))
        }
      }), [Lb]), (0, Vb.useEffect)((() => () => {
        var bb;
        null === (bb = mb.current) || void 0 === bb || bb.cancel()
      }), []), (0, Vb.useLayoutEffect)((() => () => {
        QL.c.setInFlight(YL, 0)
      }), []);
      const Xb = (0, Vb.useCallback)(((bb, Lb) => {
          Fb.current = Lb, Qb.onCoinLanded(bb.step, bb.steps), Sb((Lb => Lb.filter((Lb => {
            let {
              id: Qb
            } = Lb;
            return Qb !== bb.id
          }))))
        }), [Qb]),
        Gb = Hb.length,
        Tb = (0, Vb.useRef)(Gb);
      (0, Vb.useEffect)((() => {
        var bb, Lb;
        Gb < Tb.current && (null === (bb = mb.current) || void 0 === bb || bb.cancel(), mb.current = (null !== (Lb = Fb.current) && void 0 !== Lb ? Lb : rb.current).animate(0 === Gb ? rL : SL, {
          duration: 0 === Gb ? 380 : 160,
          easing: "ease-out"
        }));
        Tb.current = Gb
      }), [Gb]);
      const ab = Hb.reduce(((bb, Lb) => bb + Lb.gold), 0);
      return (0, Vb.useLayoutEffect)((() => {
        QL.c.setInFlight(YL, ab)
      }), [ab]), (0, sb.jsxs)(sb.Fragment, {
        children: [(0, sb.jsx)("div", {
          className: "GreenvilleGoldPurse",
          children: (0, sb.jsxs)("div", {
            ref: rb,
            className: "GreenvilleGoldPurseBody",
            children: [(0, sb.jsx)("span", {
              ref: fb,
              className: "GreenvilleGoldPurseIcon",
              children: (0, sb.jsx)(kb.c, {
                itemName: VL,
                amount: 0
              })
            }), (0, sb.jsx)("span", {
              className: "GreenvilleGoldPurseAmount SmallTextBold",
              children: (0, bL.i)(Math.max(0, Lb - ab))
            })]
          })
        }), (0, pb.createPortal)(Hb.map((bb => (0, sb.jsx)(FL, {
          coin: bb,
          target: fb,
          onLanded: Xb
        }, bb.id))), document.body)]
      })
    }

    function FL(bb) {
      let {
        coin: Lb,
        target: Qb,
        onLanded: Yb
      } = bb;
      const Hb = (0, Vb.useRef)(null),
        [Sb] = (0, Vb.useState)((() => QL.c.getLanding(YL))),
        [rb, fb] = (0, Vb.useState)(null !== Sb);
      return (0, Vb.useEffect)((() => {
        const bb = (null !== Sb && void 0 !== Sb ? Sb : Qb.current).getBoundingClientRect(),
          {
            burst: Vb
          } = Lb,
          rb = window.innerWidth / 2,
          mb = window.innerHeight / 2,
          Ab = bb.left + bb.width / 2,
          Fb = bb.top + bb.height / 2,
          wb = Hb.current.animate([{
            transform: `translate(${rb}px, ${mb}px) scale(0.3)`,
            opacity: 0,
            easing: "ease-out"
          }, {
            transform: `translate(${rb+.7*Vb.x}px, ${mb+.7*Vb.y}px) scale(1.25)`,
            opacity: 1,
            offset: .15,
            easing: "ease-out"
          }, {
            transform: `translate(${rb+Vb.x}px, ${mb+Vb.y}px) scale(1)`,
            offset: .35,
            easing: "ease-in-out"
          }, {
            transform: `translate(${rb+Vb.x}px, ${mb+Vb.y+6}px) scale(1)`,
            offset: .45,
            easing: "cubic-bezier(0.55, 0, 1, 0.45)"
          }, {
            transform: `translate(${Ab}px, ${Fb}px) scale(0.6)`,
            opacity: 1
          }], {
            duration: 950,
            delay: Lb.delayMs,
            fill: "both"
          });
        let Xb = wb;
        Xb.onfinish = () => {
          Yb(Lb, Sb)
        };
        const Gb = QL.c.subscribe((() => {
          var bb;
          if (null === Sb || Xb !== wb || QL.c.hasLanding(YL, Sb)) return;
          const Vb = Qb.current.getBoundingClientRect();
          wb.commitStyles(), Xb = Hb.current.animate([{
            transform: `translate(${Vb.left+Vb.width/2}px, ${Vb.top+Vb.height/2}px) scale(0.6)`,
            opacity: 1
          }], {
            duration: Math.max(150, 950 + Lb.delayMs - Number(null !== (bb = wb.currentTime) && void 0 !== bb ? bb : 0)),
            easing: "ease-in",
            fill: "both"
          }), Xb.onfinish = () => {
            Yb(Lb, null)
          }, wb.onfinish = null, wb.cancel(), fb(!1)
        }));
        return () => {
          Gb(), Xb.onfinish = null, Xb.cancel()
        }
      }), [Lb, Qb, Sb, Yb]), (0, sb.jsx)("div", {
        ref: Hb,
        className: Gb()("GreenvilleGoldCoin", {
          IntoMenu: rb
        }),
        children: (0, sb.jsx)(kb.c, {
          itemName: VL,
          amount: 0
        })
      })
    }
    var wL = Qb(42085);
    class XL {
      constructor(bb) {
        this.onTimedOut = bb, this.timer = null, this.onTimeout = () => {
          this.timer = null, this.onTimedOut()
        }
      }
      start() {
        let bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : wL.d;
        this.timer ??= setTimeout(this.onTimeout, bb)
      }
      restart() {
        this.stop(), this.start()
      }
      stop() {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null)
      }
    }
    class GL {
      constructor(bb, Lb) {
        this.send = bb, this.onAnswersTimedOut = Lb, this.unanswered = [], this.nextId = 0, this.answerTimer = void 0, this.onAnswerTimeout = () => {
          const bb = performance.now();
          for (; this.unanswered.length > 0 && bb - this.unanswered[0].sentAtMs >= wL.d;) this.unanswered.shift();
          this.waitForOldest(), this.onAnswersTimedOut()
        }, this.answerTimer = new XL(this.onAnswerTimeout)
      }
      getPending() {
        return this.unanswered.map((bb => {
          let {
            request: Lb
          } = bb;
          return Lb
        }))
      }
      sF() {
        return 0 === this.unanswered.length
      }
      push(bb) {
        const Lb = this.nextId++;
        this.unanswered.push({
          request: bb,
          id: Lb,
          sentAtMs: performance.now()
        }), this.answerTimer.start(), this.send(bb, Lb)
      }
      takeAnswer(bb) {
        const Lb = this.unanswered.findIndex((Lb => Lb.id === bb));
        if (-1 === Lb) return null;
        const {
          request: Qb
        } = this.unanswered[Lb];
        return this.unanswered.splice(0, Lb + 1), this.waitForOldest(), Qb
      }
      clear() {
        this.unanswered = [], this.answerTimer.stop()
      }
      waitForOldest() {
        this.answerTimer.stop(), this.unanswered.length > 0 && this.answerTimer.start(Math.max(0, this.unanswered[0].sentAtMs + wL.d - performance.now()))
      }
    }
    class TL {
      constructor(bb, Lb, Qb) {
        this.confirmed = bb, this.send = Lb, this.onAnswersTimedOut = Qb, this.sent = void 0, this.zA = void 0, this.nextId = 0, this.answerTimer = void 0, this.onAnswerTimeout = () => {
          this.sendHeld() || this.onAnswersTimedOut()
        }, this.answerTimer = new XL(this.onAnswerTimeout)
      }
      confirm(bb) {
        this.confirmed = bb
      }
      getLastPending() {
        var bb, Lb;
        return null !== (bb = this.zA) && void 0 !== bb ? bb : null === (Lb = this.sent) || void 0 === Lb ? void 0 : Lb.wX
      }
      getLatest() {
        var bb;
        return null !== (bb = this.getLastPending()) && void 0 !== bb ? bb : this.confirmed
      }
      sF() {
        return void 0 === this.sent
      }
      push(bb) {
        void 0 === this.sent ? this.sendPick(bb) : this.zA = bb
      }
      takeAnswer(bb, Lb) {
        var Qb;
        this.confirmed = Lb, bb === (null === (Qb = this.sent) || void 0 === Qb ? void 0 : Qb.id) && (this.answerTimer.stop(), this.sendHeld())
      }
      clear() {
        this.sent = void 0, this.zA = void 0, this.answerTimer.stop()
      }
      sendPick(bb) {
        this.sent = {
          wX: bb,
          id: this.nextId++
        }, this.answerTimer.restart(), this.send(bb, this.sent.id)
      }
      sendHeld() {
        const bb = this.zA;
        return this.sent = void 0, this.zA = void 0, void 0 !== bb && bb !== this.confirmed && (this.sendPick(bb), !0)
      }
    }
    class kL {
      constructor(bb, Lb, Qb) {
        this.closed = bb, this.YF = Lb, this.menu = Qb, this.view = void 0, this.dismiss = () => {
          this.closePanel() && this.menu.dismiss()
        }, this.onMenuClosed = () => {
          this.closePanel()
        }, this.view = bb
      }
      getView() {
        return this.view
      }
      show(bb) {
        this.set(bb), this.menu.open(this)
      }
      close() {
        this.closePanel() && this.menu.close()
      }
      set(bb) {
        this.view = bb, this.YF(bb)
      }
      closePanel() {
        return !!this.view.open && (this.dropPresses(), this.set(this.closed), !0)
      }
    }
    const iL = "greenvilleDepotView",
      aL = {
        open: !1,
        explosives: [],
        picked: 0,
        selected: 0,
        level: 1,
        line: "demolitionDepotIntro"
      };
    class lL extends kL {
      constructor(bb, Lb, Qb) {
        super(aL, bb, Lb), this.picks = void 0, this.select = bb => {
          this.set({
            ...this.getView(),
            selected: bb
          })
        }, this.wX = bb => {
          const Lb = this.getView();
          bb !== Lb.picked && (this.picks.push(bb), this.set({
            ...Lb,
            picked: bb,
            line: "demolitionGrubnikPicked"
          }))
        }, this.onAnswersTimedOut = () => {
          const bb = this.getView();
          bb.open && this.set({
            ...bb,
            picked: this.picks.getLatest()
          })
        }, this.picks = new TL(0, Qb, this.onAnswersTimedOut)
      }
      JF(bb) {
        if ("openDepot" === bb[0]) {
          const Lb = bb[4];
          null !== Lb && this.picks.takeAnswer(Lb, bb[2]);
          const Qb = this.getView();
          if (null !== Lb && !Qb.open) return;
          this.picks.confirm(bb[2]);
          const Yb = this.picks.getLatest(),
            Vb = !Qb.open;
          this.show({
            open: !0,
            explosives: bb[1],
            picked: Yb,
            selected: Vb ? Yb : Qb.selected,
            level: bb[3],
            line: Vb ? "demolitionDepotIntro" : Qb.line
          })
        } else "closeDepot" !== bb[0] && "hide" !== bb[0] || this.close()
      }
      dropPresses() {
        this.picks.clear()
      }
    }
    var NL = Qb(1729),
      sL = Qb(1811),
      xL = Qb(36829),
      zL = Qb(5354),
      PL = Qb(2367),
      gL = Qb(6106);

    function JL(bb) {
      var Lb;
      let {
        item: Qb,
        className: Yb
      } = bb;
      return (0, sb.jsx)(PL.d, {
        className: Yb,
        text: null !== (Lb = (0, xL.displayNameOf)((0, zL.c)(Qb))) && void 0 !== Lb ? Lb : Qb
      })
    }

    function eL(bb) {
      let {
        item: Lb
      } = bb;
      return (0, sb.jsx)(kb.c, {
        itemName: Lb,
        amount: 0
      })
    }

    function KL(bb) {
      let {
        open: Lb,
        onDismiss: Qb,
        title: Yb,
        className: Vb,
        headerExtra: Hb,
        tabs: Sb,
        status: rb,
        children: fb
      } = bb;
      const mb = `${Vb}Title`;
      return (0, sb.jsx)(gL.d, {
        show: Lb,
        close: Qb,
        togglePointerLock: !1,
        ignorePressesAsShown: !0,
        className: "GreenvilleBoardOverlay",
        children: (0, sb.jsxs)("section", {
          className: Gb()("GreenvilleBoard", Vb),
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": mb,
          children: [(0, sb.jsxs)("header", {
            className: "GreenvilleBoardHeader",
            children: [(0, sb.jsx)("h2", {
              id: mb,
              className: "VisuallyHidden",
              children: Yb
            }), Hb, (0, sb.jsx)(sL.j, {
              onClick: Qb
            })]
          }), Sb, (0, sb.jsx)("div", {
            className: "GreenvilleBoardBody",
            children: fb
          }), rb && (0, sb.jsxs)("footer", {
            className: "GreenvilleBoardStatus",
            children: [(0, sb.jsx)("span", {
              className: "GreenvilleBoardSpeaker",
              children: rb.speaker
            }), rb.line]
          })]
        })
      })
    }

    function pL(bb) {
      let {
        tabs: Lb,
        selected: Qb,
        onSelect: Yb
      } = bb;
      return (0, sb.jsx)("nav", {
        className: "GreenvilleBoardTabs",
        "data-pad-tabs": "1",
        children: Lb.map((bb => {
          const Lb = bb.id === Qb;
          return (0, sb.jsxs)("button", {
            type: "button",
            className: Gb()("GreenvilleBoardTab", {
              Selected: Lb
            }),
            "aria-pressed": Lb,
            "data-pad-tab": !0,
            "data-pad-selected": Lb ? "true" : void 0,
            onClick: () => {
              Yb(bb.id)
            },
            children: [bb.label, bb.badge]
          }, bb.id)
        }))
      })
    }

    function ML(bb) {
      let {
        className: Lb,
        roomy: Qb = !1,
        children: Yb
      } = bb;
      return (0, sb.jsx)("div", {
        className: Gb()("GreenvilleBoardTiles", Lb, {
          Roomy: Qb
        }),
        style: Qb ? {
          "--tile-columns": (Hb = Vb.Children.count(Yb), Hb <= 3 ? Hb : Math.min(4, Math.ceil(Hb / 2)))
        } : void 0,
        "data-pad-select-on-focus": !0,
        children: Yb
      });
      var Hb
    }

    function oL(bb) {
      let {
        icon: Lb,
        name: Qb,
        selected: Yb,
        locked: Vb = !1,
        className: Hb,
        onSelect: Sb,
        children: rb
      } = bb;
      return (0, sb.jsxs)("button", {
        type: "button",
        className: Gb()("GreenvilleBoardTile", Hb, {
          Selected: Yb,
          Locked: Vb
        }),
        "aria-pressed": Yb,
        "data-pad-default-focus": Yb || void 0,
        onClick: Sb,
        children: [(0, sb.jsx)("span", {
          className: "GreenvilleBoardTileIcon",
          children: Lb
        }), (0, sb.jsx)("span", {
          className: "GreenvilleBoardTileName",
          children: Qb
        }), rb]
      })
    }

    function jL(bb) {
      let {
        icon: Lb,
        name: Qb,
        badges: Yb,
        children: Vb
      } = bb;
      return (0, sb.jsxs)("section", {
        className: "GreenvilleBoardDetail",
        children: [(0, sb.jsxs)("header", {
          className: "GreenvilleBoardDetailHeader",
          children: [(0, sb.jsx)("span", {
            className: "GreenvilleBoardDetailHero",
            children: (0, sb.jsx)("span", {
              className: "GreenvilleBoardDetailIcon",
              children: Lb
            })
          }), (0, sb.jsxs)("div", {
            className: "GreenvilleBoardDetailHeading",
            children: [(0, sb.jsx)("h3", {
              children: Qb
            }), Yb && (0, sb.jsx)("span", {
              className: "GreenvilleBoardDetailBadges",
              children: Yb
            })]
          })]
        }), Vb]
      })
    }

    function IL(bb) {
      let {
        level: Lb
      } = bb;
      const {
        t: Qb
      } = (0, jb.F)();
      return (0, sb.jsxs)("span", {
        className: "GreenvilleBoardBadge Muted",
        children: [(0, sb.jsx)(NL.b, {
          name: "lock"
        }), Qb("greenvilleGame:boardLevelBadge", {
          level: Lb
        })]
      })
    }

    function EL() {
      const {
        t: bb
      } = (0, jb.F)();
      return (0, sb.jsx)("span", {
        className: "GreenvilleBoardBadge",
        children: bb("greenvilleGame:demolitionDepotPicked")
      })
    }

    function OL(bb) {
      let {
        line: Lb,
        picked: Qb,
        level: Yb
      } = bb;
      const Vb = Lb[3];
      return (0, sb.jsxs)(sb.Fragment, {
        children: [Qb && (0, sb.jsx)(EL, {}), Vb > Yb && (0, sb.jsx)(IL, {
          level: Vb
        })]
      })
    }

    function BL(bb) {
      let {
        view: Lb,
        controller: Qb
      } = bb;
      const {
        t: Yb
      } = (0, jb.F)(), Vb = Lb.selected, Hb = Lb.explosives[Vb], [Sb, rb, fb, mb, Ab] = Hb, Fb = Vb === Lb.picked, wb = mb > Lb.level;
      return (0, sb.jsxs)(jL, {
        icon: (0, sb.jsx)(eL, {
          item: Sb
        }),
        name: Yb(`greenvilleGame:${rb}`),
        badges: wb && (0, sb.jsx)(IL, {
          level: mb
        }),
        children: [(0, sb.jsx)("p", {
          className: "GreenvilleBoardDescription",
          children: Yb(`greenvilleGame:${fb}`)
        }), (0, sb.jsx)("p", {
          className: "GreenvilleDepotStencil",
          children: Yb("greenvilleGame:demolitionDepotMaxLive", {
            count: Ab
          })
        }), (0, sb.jsxs)("div", {
          className: "GreenvilleBoardActions",
          children: [Fb && (0, sb.jsx)("span", {
            className: "GreenvilleDepotLoaded",
            children: Yb("greenvilleGame:demolitionDepotPicked")
          }), !Fb && (0, sb.jsx)(sL.e, {
            disabled: wb,
            onClick: () => {
              Qb.wX(Vb)
            },
            children: Yb("greenvilleGame:demolitionDepotLoad")
          }), wb && (0, sb.jsx)("span", {
            className: "GreenvilleBoardHint",
            children: Yb("greenvilleGame:demolitionDepotLocked", {
              level: mb
            })
          })]
        })]
      })
    }

    function hL(bb) {
      let {
        controller: Lb
      } = bb;
      const Qb = (0, ab.h)(iL, Lb.getView()),
        {
          t: Yb
        } = (0, jb.F)();
      return 0 === Qb.explosives.length ? null : (0, sb.jsxs)(KL, {
        open: Qb.open,
        onDismiss: Lb.dismiss,
        title: Yb("greenvilleGame:demolitionDepotTitle"),
        className: "GreenvilleDepotBoard",
        headerExtra: (0, sb.jsx)("span", {
          className: "GreenvilleBoardLevel",
          children: Yb("greenvilleGame:demolitionDepotLevel", {
            level: Qb.level
          })
        }),
        status: {
          speaker: Yb("greenvilleGame:demolitionGrubnikName"),
          line: Yb(`greenvilleGame:${Qb.line}`)
        },
        children: [(0, sb.jsx)(ML, {
          roomy: !0,
          children: Qb.explosives.map(((bb, Vb) => {
            const [Hb, Sb, rb, fb, mb] = bb;
            return (0, sb.jsxs)(oL, {
              icon: (0, sb.jsx)(eL, {
                item: Hb
              }),
              name: Yb(`greenvilleGame:${Sb}`),
              selected: Vb === Qb.selected,
              locked: fb > Qb.level,
              className: Gb()("GreenvilleDepotCrate", {
                Picked: Vb === Qb.picked
              }),
              onSelect: () => {
                Lb.select(Vb)
              },
              children: [(0, sb.jsx)(OL, {
                line: bb,
                picked: Vb === Qb.picked,
                level: Qb.level
              }), (0, sb.jsx)("span", {
                className: "GreenvilleDepotStencil",
                children: Yb("greenvilleGame:demolitionDepotMaxLive", {
                  count: mb
                })
              }), (0, sb.jsx)("span", {
                className: "GreenvilleDepotBlurb",
                children: Yb(`greenvilleGame:${rb}`)
              })]
            }, Hb)
          }))
        }), (0, sb.jsx)(BL, {
          view: Qb,
          controller: Lb
        })]
      })
    }
    const tL = "greenvilleGarageView",
      CL = {
        open: !1,
        cars: [],
        out: null,
        awaiting: !1,
        selected: null,
        line: "dealershipGarageIntro"
      };
    class qL extends kL {
      constructor(bb, Lb, Qb) {
        super(CL, bb, Lb), this.picks = void 0, this.select = bb => {
          this.set({
            ...this.getView(),
            selected: bb
          })
        }, this.wX = bb => {
          bb !== this.picks.getLastPending() && (this.picks.push(bb), this.set({
            ...this.getView(),
            out: bb,
            awaiting: !this.picks.sF(),
            line: "dealershipGarageTip"
          }))
        }, this.onAnswersTimedOut = () => {
          const bb = this.getView();
          bb.open && this.set({
            ...bb,
            out: this.picks.getLatest(),
            awaiting: !this.picks.sF()
          })
        }, this.picks = new TL(null, Qb, this.onAnswersTimedOut)
      }
      JF(bb) {
        if ("open" === bb[0]) {
          var Lb;
          const Qb = bb[3];
          null !== Qb && this.picks.takeAnswer(Qb, bb[2]);
          const Yb = this.getView();
          if (null !== Qb && !Yb.open) return;
          this.picks.confirm(bb[2]);
          const Vb = bb[1],
            Hb = this.picks.getLatest(),
            Sb = !Yb.open;
          this.show({
            open: !0,
            cars: Vb,
            out: Hb,
            awaiting: !this.picks.sF(),
            selected: Sb ? null !== (Lb = null !== Hb && void 0 !== Hb ? Hb : Vb[0]) && void 0 !== Lb ? Lb : null : Yb.selected,
            line: Sb ? "dealershipGarageIntro" : Yb.line
          })
        } else this.close()
      }
      dropPresses() {
        this.picks.clear()
      }
    }

    function uL() {
      const {
        t: bb
      } = (0, jb.F)();
      return (0, sb.jsx)("span", {
        className: "GreenvilleBoardBadge",
        children: bb("greenvilleGame:dealershipGarageOut")
      })
    }

    function cL(bb) {
      let {
        car: Lb,
        out: Qb,
        awaiting: Yb,
        controller: Vb
      } = bb;
      const {
        t: Hb
      } = (0, jb.F)();
      return (0, sb.jsx)(jL, {
        icon: (0, sb.jsx)(eL, {
          item: Lb
        }),
        name: (0, sb.jsx)(JL, {
          item: Lb
        }),
        children: (0, sb.jsxs)("div", {
          className: "GreenvilleBoardActions",
          children: [Qb && (0, sb.jsx)("span", {
            className: "GreenvilleGarageOutStamp",
            children: Hb("greenvilleGame:dealershipGarageOut")
          }), (0, sb.jsx)(sL.e, {
            disabled: Qb && Yb,
            onClick: () => {
              Vb.wX(Lb)
            },
            children: Hb(Qb ? "greenvilleGame:dealershipGarageBringBack" : "greenvilleGame:dealershipGarageTakeOut")
          })]
        })
      })
    }

    function yL(bb) {
      let {
        controller: Lb
      } = bb;
      const Qb = (0, ab.h)(tL, Lb.getView()),
        {
          t: Yb
        } = (0, jb.F)(),
        Vb = 0 === Qb.cars.length;
      return (0, sb.jsxs)(KL, {
        open: Qb.open,
        onDismiss: Lb.dismiss,
        title: Yb("greenvilleGame:dealershipGarageTitle"),
        className: "GreenvilleGarageBoard",
        status: {
          speaker: Yb("greenvilleGame:dealershipDelName"),
          line: Yb(Vb ? "greenvilleGame:dealershipGarageEmpty" : `greenvilleGame:${Qb.line}`)
        },
        children: [!Vb && (0, sb.jsx)(ML, {
          roomy: !0,
          children: Qb.cars.map((bb => {
            const Yb = bb === Qb.out;
            return (0, sb.jsx)(oL, {
              icon: (0, sb.jsx)(eL, {
                item: bb
              }),
              name: (0, sb.jsx)(JL, {
                item: bb
              }),
              selected: bb === Qb.selected,
              className: Gb()("GreenvilleGarageBay", {
                Out: Yb
              }),
              onSelect: () => {
                Lb.select(bb)
              },
              children: Yb && (0, sb.jsx)(uL, {})
            }, bb)
          }))
        }), null !== Qb.selected && (0, sb.jsx)(cL, {
          car: Qb.selected,
          out: Qb.selected === Qb.out,
          awaiting: Qb.awaiting,
          controller: Lb
        })]
      })
    }
    const WL = {
        kind: "intro"
      },
      DL = {
        open: !1,
        orders: [],
        tracked: null,
        sellLines: [],
        level: 1,
        delivering: [],
        tab: "orders",
        selectedSlot: 0,
        selectedWood: 0,
        line: WL
      };

    function UL(bb) {
      let [Lb, Qb, Yb, Vb, Hb, Sb] = bb;
      return {
        slot: Lb,
        titleKey: Qb,
        items: Yb,
        exp: Vb,
        gold: Hb,
        sA: Sb,
        ready: Yb.every((bb => {
          let [, Lb, Qb] = bb;
          return Qb >= Lb
        }))
      }
    }

    function ZL(bb, Lb) {
      return "sell" === Lb.action ? function(bb, Lb) {
        const Qb = bb.sellLines.map((bb => {
          const [Qb, , Yb] = bb;
          return null !== Lb && Lb !== Qb ? bb : [Qb, 0, Yb]
        }));
        return {
          ...bb,
          sellLines: Qb
        }
      }(bb, Lb.item) : "accept" === Lb.action ? function(bb, Lb) {
        var Qb;
        const Yb = bb.orders[Lb];
        return {
          ...bb,
          tracked: null !== (Qb = bb.tracked) && void 0 !== Qb ? Qb : Lb,
          orders: bb.orders.map((bb => bb === Yb ? {
            ...bb,
            sA: !0
          } : bb)),
          sellLines: bb.sellLines.map((bb => {
            const [Lb, Qb, Vb] = bb, Hb = Yb.items.find((bb => {
              let [Qb] = bb;
              return Qb === Lb
            }));
            return void 0 === Hb ? bb : [Lb, Math.max(0, Qb - Hb[1]), Vb]
          }))
        }
      }(bb, Lb.slot) : "track" === Lb.action ? {
        ...bb,
        tracked: Lb.slot
      } : {
        ...bb,
        delivering: [...bb.delivering, Lb.slot]
      }
    }
    const nL = "greenvilleLumberMillView",
      vL = "greenvilleLumberTrackerView";
    class RL extends kL {
      constructor(bb, Lb, Qb, Yb) {
        super(DL, bb, Qb), this.publishTracker = Lb, this.board = null, this.commands = void 0, this.tracker = null, this.tab = "orders", this.selectedSlot = 0, this.selectedWood = 0, this.line = WL, this.selectTab = bb => {
          this.tab = bb, this.set({
            ...this.getView(),
            tab: bb
          })
        }, this.selectOrder = bb => {
          this.selectedSlot = bb, this.set({
            ...this.getView(),
            selectedSlot: bb
          })
        }, this.selectWood = bb => {
          this.selectedWood = bb, this.set({
            ...this.getView(),
            selectedWood: bb
          })
        }, this.accept = bb => {
          this.findOrder(bb).sA || this.queue({
            action: "accept",
            slot: bb
          })
        }, this.track = bb => {
          this.getView().tracked !== bb && this.findOrder(bb).sA && this.queue({
            action: "track",
            slot: bb
          })
        }, this.deliver = bb => {
          const Lb = this.findOrder(bb);
          Lb.sA && Lb.ready && !this.getView().delivering.includes(bb) && this.queue({
            action: "deliver",
            slot: bb
          })
        }, this.sell = bb => {
          this.getView().sellLines.some((Lb => {
            let [Qb, Yb] = Lb;
            return Yb > 0 && (null === bb || bb === Qb)
          })) && this.queue({
            action: "sell",
            item: bb
          })
        }, this.onAnswersTimedOut = () => {
          this.getView().open && this.set(this.getBoardView())
        }, this.commands = new GL(((bb, Lb) => {
          Yb(function(bb, Lb) {
            return "sell" === bb.action ? {
              lumberAction: "sell",
              lumberSellItem: bb.item,
              greenvilleLumberRequestId: Lb
            } : {
              lumberAction: bb.action,
              lumberSlot: bb.slot,
              greenvilleLumberRequestId: Lb
            }
          }(bb, Lb))
        }), this.onAnswersTimedOut)
      }
      getTracker() {
        return this.tracker
      }
      JF(bb) {
        if ("open" === bb[0]) {
          const Qb = bb[5],
            Yb = null === Qb ? null : this.commands.takeAnswer(Qb),
            Vb = !this.getView().open;
          if (null !== Qb && Vb) return;
          if (Vb) this.onReopened(bb);
          else if (null !== Yb) {
            var Lb;
            this.line = null !== (Lb = function(bb, Lb, Qb) {
              if ("deliver" === bb.action) {
                const [, Yb] = Lb[1][bb.slot];
                return Qb[1][bb.slot][5] ? null : {
                  kind: "delivered",
                  titleKey: Yb
                }
              }
              if ("sell" !== bb.action) return null;
              let Yb = 0;
              return Lb[3].forEach(((Lb, Vb) => {
                let [Hb, Sb] = Lb;
                null !== bb.item && bb.item !== Hb || (Yb += Math.max(0, Sb - Qb[3][Vb][1]))
              })), Yb > 0 ? {
                kind: "bought",
                count: Yb
              } : null
            }(Yb, this.board, bb)) && void 0 !== Lb ? Lb : this.line
          }
          this.board = bb, this.show(this.getBoardView())
        } else "close" === bb[0] ? this.close() : (this.tracker = null === bb[1] ? null : UL(bb[1]), this.publishTracker(this.tracker))
      }
      dropPresses() {
        this.commands.clear(), this.board = null
      }
      findOrder(bb) {
        return this.getView().orders.find((Lb => Lb.slot === bb))
      }
      onReopened(bb) {
        let [, Lb, , Qb] = bb;
        const Yb = Lb.map(UL).find((bb => bb.sA && bb.ready)),
          Vb = Qb.findIndex((bb => {
            let [, Lb] = bb;
            return Lb > 0
          }));
        void 0 === Yb && -1 !== Vb || (this.tab = "orders"), void 0 !== Yb && (this.selectedSlot = Yb.slot), -1 === Vb || this.selectedWood < Qb.length && Qb[this.selectedWood][1] > 0 || (this.selectedWood = Vb), this.line = WL
      }
      getBoardView() {
        const [, bb, Lb, Qb, Yb] = this.board;
        let Vb = {
          open: !0,
          orders: bb.map(UL),
          tracked: Lb,
          sellLines: Qb,
          level: Yb,
          delivering: [],
          tab: this.tab,
          selectedSlot: this.selectedSlot,
          selectedWood: this.selectedWood,
          line: this.line
        };
        for (const Hb of this.commands.getPending()) Vb = ZL(Vb, Hb);
        return Vb
      }
      queue(bb) {
        this.commands.push(bb), this.set(this.getBoardView())
      }
    }
    var dL = Qb(1710),
      bQ = Qb(2476);

    function LQ(bb) {
      let {
        amount: Lb,
        fullAmount: Qb = Lb,
        item: Yb = VL,
        zA: Vb,
        inTile: Hb = !1,
        iconRef: Sb
      } = bb;
      return (0, sb.jsx)(dL.d, {
        delayShow: 200,
        hoverOnly: Hb,
        placement: "top",
        tooltipClassName: "GreenvilleChipTooltipBox",
        tooltipInner: (0, sb.jsx)(QQ, {
          item: Yb,
          amount: Lb,
          zA: Vb
        }),
        children: (0, sb.jsxs)("span", {
          className: Gb()("GreenvilleBoardChip", {
            Short: void 0 !== Vb && Vb < Lb
          }),
          children: [(0, sb.jsx)("span", {
            ref: Sb,
            className: "GreenvilleBoardChipIcon",
            children: (0, sb.jsx)(eL, {
              item: Yb
            })
          }), Qb > Lb && (0, sb.jsx)("s", {
            className: "GreenvilleBoardChipFull",
            children: Qb.toLocaleString()
          }), Lb.toLocaleString()]
        })
      })
    }

    function QQ(bb) {
      let {
        item: Lb,
        amount: Qb,
        zA: Yb
      } = bb;
      const {
        t: Vb
      } = (0, jb.F)(), Hb = (0, bQ.f)("itemInfo", (bb => bb[Lb]));
      return (0, sb.jsxs)("div", {
        className: "GreenvilleChipTooltip",
        children: [(0, sb.jsxs)("div", {
          className: "GreenvilleChipTooltipHeader",
          children: [(0, sb.jsx)("span", {
            className: "GreenvilleChipTooltipIcon",
            children: (0, sb.jsx)(eL, {
              item: Lb
            })
          }), (0, sb.jsx)(JL, {
            item: Lb,
            className: "GreenvilleChipTooltipName"
          })]
        }), void 0 !== (null === Hb || void 0 === Hb ? void 0 : Hb.description) && (0, sb.jsx)(PL.d, {
          text: Hb.description,
          className: "GreenvilleChipTooltipDescription"
        }), void 0 !== Yb && (0, sb.jsxs)("div", {
          className: Gb()("GreenvilleChipTooltipHeld", {
            Short: Yb < Qb
          }),
          children: [(0, sb.jsx)("span", {
            className: "GreenvilleChipTooltipLabel",
            children: Vb("greenvilleGame:boardYouHave")
          }), (0, sb.jsxs)("span", {
            className: "GreenvilleChipTooltipCount",
            children: [(0, sb.jsx)("span", {
              className: "GreenvilleChipTooltipHeldAmount",
              children: Yb.toLocaleString()
            }), ` / ${Qb.toLocaleString()}`]
          }), (0, sb.jsx)("span", {
            className: "GreenvilleChipTooltipMeter",
            children: (0, sb.jsx)("span", {
              style: {
                width: (Qb > 0 ? 100 * Math.min(1, Yb / Qb) : 100) + "%"
              }
            })
          })]
        })]
      })
    }

    function YQ(bb) {
      let {
        children: Lb
      } = bb;
      const Qb = (0, Vb.useRef)(null);
      (0, QL.e)(YL, Qb);
      const Yb = (0, QL.h)(YL, HL());
      return (0, sb.jsxs)("div", {
        className: "GreenvilleBoardWallet",
        children: [Lb, (0, sb.jsx)(LQ, {
          amount: Yb,
          iconRef: Qb
        })]
      })
    }

    function VQ(bb, Lb, Qb) {
      const Yb = (0, Vb.useRef)({
          slot: bb,
          sA: Lb
        }),
        Hb = (0, Vb.useRef)(-1 / 0);
      return (0, Vb.useLayoutEffect)((() => {
        Yb.current.slot === bb && Yb.current.sA && !Lb && (Hb.current = performance.now()), Yb.current = {
          slot: bb,
          sA: Lb
        }
      }), [bb, Lb]), () => {
        performance.now() - Hb.current >= 500 && Qb(bb)
      }
    }
    const HQ = {
      New: "lumberBoardStateNew",
      Accepted: "lumberBoardStateAccepted",
      Tracking: "lumberBoardTracking",
      Ready: "lumberBoardStateReady"
    };

    function SQ(bb, Lb) {
      return bb.sA ? bb.ready ? "Ready" : bb.slot === Lb ? "Tracking" : "Accepted" : "New"
    }

    function rQ(bb) {
      let {
        state: Lb
      } = bb;
      const {
        t: Qb
      } = (0, jb.F)();
      return (0, sb.jsx)("span", {
        className: Gb()("GreenvilleBoardBadge GreenvilleLumberState", Lb, {
          Muted: "Accepted" === Lb
        }),
        children: Qb(`greenvilleGame:${HQ[Lb]}`)
      })
    }

    function fQ(bb) {
      let {
        order: Lb
      } = bb;
      return (0, sb.jsx)("span", {
        className: "GreenvilleLumberNeeds",
        children: Lb.items.map((bb => {
          let [Lb, Qb, Yb] = bb;
          const Vb = Yb >= Qb;
          return (0, sb.jsxs)("span", {
            className: Gb()("GreenvilleLumberNeed", {
              Met: Vb
            }),
            children: [(0, sb.jsx)("span", {
              className: "GreenvilleLumberNeedIcon",
              children: (0, sb.jsx)(eL, {
                item: Lb
              })
            }), (0, sb.jsx)(JL, {
              item: Lb,
              className: "GreenvilleLumberNeedName"
            }), (0, sb.jsxs)("span", {
              className: "GreenvilleLumberNeedCount",
              children: [Math.min(Yb, Qb).toLocaleString(), "/", Qb.toLocaleString()]
            }), (0, sb.jsx)("span", {
              className: "GreenvilleLumberNeedTick",
              "aria-hidden": "true",
              children: Vb && "\u2713"
            })]
          }, Lb)
        }))
      })
    }

    function mQ(bb) {
      let {
        order: Lb,
        inTile: Qb = !1
      } = bb;
      const {
        t: Yb
      } = (0, jb.F)();
      return (0, sb.jsxs)("span", {
        className: "GreenvilleLumberReward",
        children: [(0, sb.jsx)(LQ, {
          amount: Lb.gold,
          inTile: Qb
        }), (0, sb.jsx)("span", {
          className: "GreenvilleLumberExp",
          children: Yb("greenvilleGame:boardExpGain", {
            exp: Lb.exp
          })
        })]
      })
    }

    function AQ(bb) {
      let {
        view: Lb,
        order: Qb,
        controller: Yb
      } = bb;
      const {
        t: Vb
      } = (0, jb.F)(), {
        slot: Hb,
        items: Sb,
        sA: rb,
        ready: fb
      } = Qb, mb = VQ(Hb, rb, Yb.accept), Ab = Sb.reduce(((bb, Lb) => {
        let [, Qb, Yb] = Lb;
        return bb + Math.max(0, Qb - Yb)
      }), 0);
      return (0, sb.jsxs)("div", {
        className: "GreenvilleBoardActions",
        children: [!rb && (0, sb.jsx)(sL.e, {
          onClick: mb,
          children: Vb("greenvilleGame:lumberBoardAccept")
        }), rb && (0, sb.jsx)(sL.m, {
          disabled: !fb,
          loading: Lb.delivering.includes(Hb),
          onClick: () => {
            Yb.deliver(Hb)
          },
          children: Vb("greenvilleGame:lumberBoardDeliver")
        }), rb && !fb && (0, sb.jsx)("span", {
          className: "GreenvilleBoardHint",
          children: Vb("greenvilleGame:lumberBoardDeliverMissing", {
            count: Ab
          })
        }), rb && Hb !== Lb.tracked && (0, sb.jsx)(sL.ab, {
          onClick: () => {
            Yb.track(Hb)
          },
          children: Vb("greenvilleGame:lumberBoardTrack")
        })]
      })
    }

    function FQ(bb) {
      let {
        view: Lb,
        controller: Qb
      } = bb;
      const {
        t: Yb
      } = (0, jb.F)(), Vb = Lb.orders[Lb.selectedSlot], Hb = SQ(Vb, Lb.tracked), Sb = Vb.sA && Vb.slot === Lb.tracked;
      return (0, sb.jsxs)(jL, {
        icon: (0, sb.jsx)(eL, {
          item: Vb.items[0][0]
        }),
        name: Yb(`greenvilleGame:${Vb.titleKey}`),
        badges: (0, sb.jsxs)(sb.Fragment, {
          children: [(0, sb.jsx)(rQ, {
            state: Hb
          }), Sb && "Ready" === Hb && (0, sb.jsx)(rQ, {
            state: "Tracking"
          })]
        }),
        children: [(0, sb.jsx)(fQ, {
          order: Vb
        }), (0, sb.jsx)("dl", {
          className: "GreenvilleBoardFacts",
          children: (0, sb.jsxs)("div", {
            children: [(0, sb.jsx)("dt", {
              children: Yb("greenvilleGame:lumberBoardReward")
            }), (0, sb.jsx)("dd", {
              children: (0, sb.jsx)(mQ, {
                order: Vb
              })
            })]
          })
        }), (0, sb.jsx)(AQ, {
          view: Lb,
          order: Vb,
          controller: Qb
        })]
      })
    }

    function wQ(bb) {
      let {
        view: Lb,
        controller: Qb
      } = bb;
      const {
        t: Yb
      } = (0, jb.F)();
      return (0, sb.jsxs)(sb.Fragment, {
        children: [(0, sb.jsx)(ML, {
          className: "GreenvilleLumberTickets",
          roomy: !0,
          children: Lb.orders.map((bb => {
            const Vb = SQ(bb, Lb.tracked);
            return (0, sb.jsxs)(oL, {
              icon: (0, sb.jsx)(eL, {
                item: bb.items[0][0]
              }),
              name: Yb(`greenvilleGame:${bb.titleKey}`),
              selected: bb.slot === Lb.selectedSlot,
              className: Gb()("GreenvilleLumberTicket", Vb),
              onSelect: () => {
                Qb.selectOrder(bb.slot)
              },
              children: [(0, sb.jsx)(rQ, {
                state: Vb
              }), (0, sb.jsx)(fQ, {
                order: bb
              }), (0, sb.jsx)(mQ, {
                order: bb,
                inTile: !0
              })]
            }, bb.slot)
          }))
        }), (0, sb.jsx)(FQ, {
          view: Lb,
          controller: Qb
        })]
      })
    }

    function XQ(bb) {
      let {
        item: Lb
      } = bb;
      return (0, sb.jsx)("span", {
        className: "GreenvilleLumberLogEnd",
        children: (0, sb.jsx)(eL, {
          item: Lb
        })
      })
    }

    function GQ(bb) {
      let {
        view: Lb,
        controller: Qb
      } = bb;
      const {
        t: Yb
      } = (0, jb.F)(), [Vb, Hb, Sb] = Lb.sellLines[Lb.selectedWood], rb = function(bb, Lb) {
        let Qb = 0,
          Yb = 0;
        for (const Vb of bb.orders)
          if (Vb.sA)
            for (const [bb, Hb, Sb] of Vb.items) bb === Lb && (Qb += Hb, Yb = Sb);
        return Math.min(Qb, Yb)
      }(Lb, Vb), fb = Lb.sellLines.some((bb => {
        let [, Lb] = bb;
        return Lb > 0
      }));
      return (0, sb.jsxs)(jL, {
        icon: (0, sb.jsx)(XQ, {
          item: Vb
        }),
        name: (0, sb.jsx)(JL, {
          item: Vb
        }),
        badges: Hb > 0 && (0, sb.jsx)("span", {
          className: "GreenvilleBoardBadge",
          children: Yb("greenvilleGame:lumberBoardSellHeld", {
            count: Hb
          })
        }),
        children: [(0, sb.jsxs)("dl", {
          className: "GreenvilleBoardFacts",
          children: [(0, sb.jsxs)("div", {
            children: [(0, sb.jsx)("dt", {
              children: Yb("greenvilleGame:boardYouHave")
            }), (0, sb.jsx)("dd", {
              children: (rb + Hb).toLocaleString()
            })]
          }), (0, sb.jsxs)("div", {
            children: [(0, sb.jsx)("dt", {
              children: Yb("greenvilleGame:lumberBoardSellKept")
            }), (0, sb.jsx)("dd", {
              children: rb.toLocaleString()
            })]
          }), (0, sb.jsxs)("div", {
            children: [(0, sb.jsx)("dt", {
              children: Yb("greenvilleGame:lumberBoardSellSpare")
            }), (0, sb.jsx)("dd", {
              className: Gb()("GreenvilleLumberSpare", {
                None: 0 === Hb
              }),
              children: Hb.toLocaleString()
            })]
          }), (0, sb.jsxs)("div", {
            children: [(0, sb.jsx)("dt", {
              children: Yb("greenvilleGame:lumberBoardSellEach")
            }), (0, sb.jsx)("dd", {
              children: (0, sb.jsx)(LQ, {
                amount: Sb
              })
            })]
          })]
        }), (0, sb.jsxs)("div", {
          className: "GreenvilleBoardActions",
          children: [(0, sb.jsxs)(sL.m, {
            disabled: 0 === Hb,
            onClick: () => {
              Qb.sell(Vb)
            },
            children: [Hb > 0 && Yb("greenvilleGame:lumberBoardSell", {
              count: Hb
            }), 0 === Hb && Yb(rb > 0 ? "greenvilleGame:lumberBoardSellKeptAll" : "greenvilleGame:lumberBoardSellNone")]
          }), (0, sb.jsx)(sL.e, {
            disabled: !fb,
            onClick: () => {
              Qb.sell(null)
            },
            children: Yb("greenvilleGame:lumberBoardSellAll")
          })]
        })]
      })
    }

    function TQ(bb) {
      let {
        view: Lb,
        controller: Qb
      } = bb;
      const {
        t: Yb
      } = (0, jb.F)();
      return (0, sb.jsxs)(sb.Fragment, {
        children: [(0, sb.jsx)(ML, {
          className: "GreenvilleLumberWoodPile",
          children: Lb.sellLines.map(((bb, Vb) => {
            let [Hb, Sb, rb] = bb;
            return (0, sb.jsxs)(oL, {
              icon: (0, sb.jsx)(XQ, {
                item: Hb
              }),
              name: (0, sb.jsx)(JL, {
                item: Hb
              }),
              selected: Vb === Lb.selectedWood,
              className: Gb()("GreenvilleLumberWood", {
                Spare: Sb > 0
              }),
              onSelect: () => {
                Qb.selectWood(Vb)
              },
              children: [Sb > 0 && (0, sb.jsx)("span", {
                className: "GreenvilleBoardBadge",
                children: Yb("greenvilleGame:lumberBoardSellHeld", {
                  count: Sb
                })
              }), (0, sb.jsx)(LQ, {
                amount: rb,
                inTile: !0
              })]
            }, Hb)
          }))
        }), (0, sb.jsx)(GQ, {
          view: Lb,
          controller: Qb
        })]
      })
    }

    function kQ(bb) {
      let {
        controller: Lb
      } = bb;
      const Qb = (0, ab.h)(nL, Lb.getView()),
        {
          t: Yb
        } = (0, jb.F)(),
        Vb = function(bb) {
          const {
            t: Lb
          } = (0, jb.F)();
          return "delivered" === bb.kind ? Lb("greenvilleGame:lumberTimbertoothThanks", {
            order: Lb(`greenvilleGame:${bb.titleKey}`)
          }) : "bought" === bb.kind ? Lb("greenvilleGame:lumberTimbertoothBought", {
            count: bb.count
          }) : Lb("greenvilleGame:lumberBoardIntro")
        }(Qb.line);
      if (0 === Qb.orders.length) return null;
      const Hb = Qb.orders.filter((bb => bb.sA && bb.ready)).length,
        Sb = Qb.sellLines.reduce(((bb, Lb) => {
          let [, Qb] = Lb;
          return bb + Qb
        }), 0);
      return (0, sb.jsxs)(KL, {
        open: Qb.open,
        onDismiss: Lb.dismiss,
        title: Yb("greenvilleGame:lumberBoardTitle"),
        className: "GreenvilleLumberBoard",
        headerExtra: (0, sb.jsx)(YQ, {
          children: (0, sb.jsx)("span", {
            className: "GreenvilleBoardLevel",
            children: Yb("greenvilleGame:lumberBoardLevel", {
              level: Qb.level
            })
          })
        }),
        tabs: (0, sb.jsx)(pL, {
          tabs: [{
            id: "orders",
            label: Yb("greenvilleGame:lumberBoardOrders"),
            badge: Hb > 0 && (0, sb.jsx)("span", {
              className: "GreenvilleBoardBadge Ready",
              children: Yb("greenvilleGame:lumberBoardReadyCount", {
                count: Hb
              })
            })
          }, {
            id: "sell",
            label: Yb("greenvilleGame:lumberBoardSellHeading"),
            badge: Sb > 0 && (0, sb.jsx)("span", {
              className: "GreenvilleBoardBadge",
              children: Yb("greenvilleGame:lumberBoardSellHeld", {
                count: Sb
              })
            })
          }],
          selected: Qb.tab,
          onSelect: Lb.selectTab
        }),
        status: {
          speaker: Yb("greenvilleGame:lumberTimbertoothName"),
          line: Vb
        },
        children: ["orders" === Qb.tab && (0, sb.jsx)(wQ, {
          view: Qb,
          controller: Lb
        }), "sell" === Qb.tab && (0, sb.jsx)(TQ, {
          view: Qb,
          controller: Lb
        })]
      })
    }

    function iQ(bb) {
      let {
        controller: Lb
      } = bb;
      (0, ab.h)(vL, null);
      const {
        t: Qb
      } = (0, jb.F)(), Yb = Lb.getTracker();
      return null === Yb ? null : (0, sb.jsxs)("div", {
        className: "GreenvilleTrackerCard",
        children: [(0, sb.jsx)("strong", {
          className: "GreenvilleTrackerTitle",
          children: Qb(`greenvilleGame:${Yb.titleKey}`)
        }), (0, sb.jsx)("ul", {
          className: "GreenvilleTrackerRows",
          children: Yb.items.map((bb => {
            let [Lb, Qb, Yb] = bb;
            return (0, sb.jsxs)("li", {
              className: Gb()("GreenvilleTrackerRow", {
                Done: Yb >= Qb
              }),
              children: [(0, sb.jsx)("span", {
                className: "GreenvilleTrackerIcon",
                "aria-hidden": "true",
                children: (0, sb.jsx)(kb.c, {
                  itemName: Lb,
                  amount: 0
                })
              }), (0, sb.jsx)(JL, {
                item: Lb,
                className: "GreenvilleTrackerLabel"
              }), (0, sb.jsxs)("span", {
                className: "GreenvilleTrackerValue",
                children: [Math.min(Yb, Qb), "/", Qb]
              })]
            }, Lb)
          }))
        }), Yb.ready && (0, sb.jsx)("div", {
          className: "GreenvilleTrackerReady",
          role: "status",
          children: Qb("greenvilleGame:lumberTrackerReady")
        })]
      })
    }
    const aQ = "greenvilleOreBuyerView",
      lQ = {
        open: !1,
        lines: [],
        selected: 0,
        level: 1
      };
    class NQ extends kL {
      constructor(bb, Lb, Qb) {
        super(lQ, bb, Lb), this.sales = void 0, this.serverLines = [], this.select = bb => {
          this.set({
            ...this.getView(),
            selected: bb
          })
        }, this.sell = bb => {
          this.getView().lines.some((Lb => {
            let [Qb, , , Yb] = Lb;
            return Yb > 0 && (null === bb || bb === Qb)
          })) && (this.sales.push(bb), this.set({
            ...this.getView(),
            lines: this.getLines()
          }))
        }, this.onAnswersTimedOut = () => {
          const bb = this.getView();
          bb.open && this.set({
            ...bb,
            lines: this.getLines()
          })
        }, this.sales = new GL(Qb, this.onAnswersTimedOut)
      }
      JF(bb) {
        if ("close" !== bb[0]) {
          const [, Lb, Qb] = bb, Yb = "open" === bb[0] ? bb[3] : null;
          null !== Yb && this.sales.takeAnswer(Yb);
          const Vb = this.getView();
          if ((null !== Yb || "refresh" === bb[0]) && !Vb.open) return;
          this.serverLines = Lb;
          const Hb = Lb.findIndex((bb => bb[3] > 0));
          this.show({
            open: !0,
            lines: this.getLines(),
            selected: Vb.open ? Vb.selected : Math.max(0, Hb),
            level: Qb
          })
        } else this.close()
      }
      dropPresses() {
        this.sales.clear()
      }
      getLines() {
        const bb = this.sales.getPending();
        return this.serverLines.map((Lb => {
          const [Qb, Yb, Vb, , Hb] = Lb;
          return bb.some((bb => null === bb || bb === Qb)) ? [Qb, Yb, Vb, 0, Hb] : Lb
        }))
      }
    }

    function sQ(bb) {
      let {
        line: Lb,
        level: Qb
      } = bb;
      const {
        t: Yb
      } = (0, jb.F)(), [, , Vb, Hb, Sb] = Lb;
      return (0, sb.jsxs)(sb.Fragment, {
        children: [Hb > 0 && (0, sb.jsx)("span", {
          className: "GreenvilleBoardBadge",
          children: Yb("greenvilleGame:oreBuyerHeld", {
            count: Hb
          })
        }), Vb > Qb && (0, sb.jsxs)("span", {
          className: "GreenvilleBoardBadge Muted",
          children: [(0, sb.jsx)(NL.b, {
            name: "lock"
          }), Yb("greenvilleGame:boardLevelBadge", {
            level: Vb
          })]
        }), Vb <= Qb && Sb && (0, sb.jsx)("span", {
          className: "GreenvilleBoardBadge GreenvilleOreRare",
          children: Yb("greenvilleGame:oreBuyerRare")
        })]
      })
    }

    function xQ(bb) {
      let {
        line: Lb
      } = bb;
      return (0, sb.jsx)("span", {
        className: "GreenvilleOreSample",
        children: (0, sb.jsx)(eL, {
          item: Lb[0]
        })
      })
    }

    function zQ(bb) {
      let {
        view: Lb,
        controller: Qb
      } = bb;
      const {
        t: Yb
      } = (0, jb.F)(), Vb = Lb.lines[Lb.selected], [Hb, Sb, rb, fb, mb] = Vb, Ab = rb > Lb.level, Fb = Lb.lines.some((bb => bb[3] > 0));
      return (0, sb.jsxs)(jL, {
        icon: (0, sb.jsx)(xQ, {
          line: Vb
        }),
        name: (0, sb.jsx)(JL, {
          item: Hb
        }),
        badges: (0, sb.jsx)(sQ, {
          line: Vb,
          level: Lb.level
        }),
        children: [(0, sb.jsxs)("dl", {
          className: "GreenvilleBoardFacts",
          children: [(0, sb.jsxs)("div", {
            children: [(0, sb.jsx)("dt", {
              children: Yb("greenvilleGame:boardYouHave")
            }), (0, sb.jsx)("dd", {
              className: Gb()("GreenvilleOreHeld", {
                None: 0 === fb
              }),
              children: fb.toLocaleString()
            })]
          }), (0, sb.jsxs)("div", {
            children: [(0, sb.jsx)("dt", {
              children: Yb("greenvilleGame:oreBuyerPriceEach")
            }), (0, sb.jsx)("dd", {
              children: (0, sb.jsx)(LQ, {
                amount: Sb
              })
            })]
          })]
        }), mb && (0, sb.jsx)("p", {
          className: "GreenvilleBoardDescription",
          children: Yb("greenvilleGame:oreBuyerLegendary")
        }), Ab && (0, sb.jsxs)(sb.Fragment, {
          children: [(0, sb.jsx)("p", {
            className: "GreenvilleBoardHint",
            children: Yb("greenvilleGame:oreBuyerLocked", {
              level: rb
            })
          }), (0, sb.jsx)("p", {
            className: "GreenvilleBoardDescription",
            children: Yb("greenvilleGame:oreBuyerTip")
          })]
        }), (0, sb.jsxs)("div", {
          className: "GreenvilleBoardActions",
          children: [(0, sb.jsxs)(sL.m, {
            disabled: 0 === fb,
            onClick: () => {
              Qb.sell(Hb)
            },
            children: [fb > 0 && Yb("greenvilleGame:oreBuyerSell", {
              count: fb
            }), 0 === fb && Yb("greenvilleGame:oreBuyerSellNone")]
          }), (0, sb.jsx)(sL.e, {
            disabled: !Fb,
            onClick: () => {
              Qb.sell(null)
            },
            children: Yb("greenvilleGame:oreBuyerSellAll")
          })]
        })]
      })
    }

    function PQ(bb) {
      let {
        controller: Lb
      } = bb;
      const Qb = (0, ab.h)(aQ, Lb.getView()),
        {
          t: Yb
        } = (0, jb.F)();
      return 0 === Qb.lines.length ? null : (0, sb.jsxs)(KL, {
        open: Qb.open,
        onDismiss: Lb.dismiss,
        title: Yb("greenvilleGame:oreBuyerTitle"),
        className: "GreenvilleOreBuyerBoard",
        headerExtra: (0, sb.jsx)(YQ, {
          children: (0, sb.jsx)("span", {
            className: "GreenvilleBoardLevel",
            children: Yb("greenvilleGame:oreBuyerLevel", {
              level: Qb.level
            })
          })
        }),
        status: {
          speaker: Yb("greenvilleGame:oreBuyerName"),
          line: Yb("greenvilleGame:oreBuyerGreet")
        },
        children: [(0, sb.jsx)(ML, {
          roomy: !0,
          children: Qb.lines.map(((bb, Yb) => {
            const [Vb, Hb, Sb, rb, fb] = bb;
            return (0, sb.jsxs)(oL, {
              icon: (0, sb.jsx)(xQ, {
                line: bb
              }),
              name: (0, sb.jsx)(JL, {
                item: Vb
              }),
              selected: Yb === Qb.selected,
              locked: Sb > Qb.level && 0 === rb,
              className: Gb()("GreenvilleOreTile", {
                Legendary: fb
              }),
              onSelect: () => {
                Lb.select(Yb)
              },
              children: [(0, sb.jsx)(sQ, {
                line: bb,
                level: Qb.level
              }), (0, sb.jsx)(LQ, {
                amount: Hb,
                inTile: !0
              })]
            }, Vb)
          }))
        }), (0, sb.jsx)(zQ, {
          view: Qb,
          controller: Lb
        })]
      })
    }
    const gQ = {
      kind: "greet"
    };

    function JQ(bb) {
      return bb.every((bb => {
        let [, , Lb, Qb] = bb;
        return Qb >= Lb
      }))
    }

    function eQ(bb) {
      let [Lb, Qb, Yb, Vb, Hb, Sb] = bb;
      return {
        slot: Lb,
        nameKey: Qb,
        needs: Yb,
        exp: Vb,
        gold: Hb,
        sA: Sb,
        ready: JQ(Yb)
      }
    }

    function KQ(bb, Lb) {
      let [, , Qb, Yb] = bb;
      return Lb ? Qb : Qb - Yb
    }

    function pQ(bb, Lb) {
      let [Qb, Yb] = bb;
      return Qb === Lb.item && null !== Yb === Lb.golden
    }

    function MQ(bb, Lb) {
      return (Lb.golden ? bb.goldenLines : bb.sellLines).find((bb => pQ(bb, Lb)))
    }

    function oQ(bb, Lb) {
      return "sell" === Lb.action ? EQ(function(bb, Lb, Qb) {
        const Yb = bb => {
          if (null !== Lb && !pQ(bb, Lb)) return bb;
          const [Yb, Vb, Hb, Sb, rb] = bb;
          return [Yb, Vb, Hb - KQ(bb, Qb), Qb ? 0 : Sb, rb]
        };
        return {
          ...bb,
          sellLines: bb.sellLines.map(Yb),
          goldenLines: jQ(bb.goldenLines.map(Yb))
        }
      }(bb, Lb.kind, Lb.all)) : "accept" === Lb.action ? function(bb, Lb) {
        var Qb;
        const {
          needs: Yb
        } = bb.orders[Lb], Vb = bb => {
          const [Lb, Qb, Vb, Hb, Sb] = bb, rb = IQ(Yb, bb);
          return rb ? [Lb, Qb, Vb, Math.min(Vb, Hb + rb[2]), Sb] : bb
        };
        return {
          ...bb,
          tracked: null !== (Qb = bb.tracked) && void 0 !== Qb ? Qb : Lb,
          orders: bb.orders.map((bb => bb.slot === Lb ? {
            ...bb,
            sA: !0
          } : bb)),
          sellLines: bb.sellLines.map(Vb),
          goldenLines: bb.goldenLines.map(Vb)
        }
      }(bb, Lb.slot) : "track" === Lb.action ? {
        ...bb,
        tracked: Lb.slot
      } : EQ(function(bb, Lb) {
        const {
          needs: Qb
        } = bb.orders[Lb], Yb = bb => {
          const [Lb, Yb, Vb, Hb, Sb] = bb, rb = IQ(Qb, bb);
          return rb ? [Lb, Yb, Vb - rb[2], Hb - rb[2], Sb] : bb
        };
        return {
          ...bb,
          sellLines: bb.sellLines.map(Yb),
          goldenLines: jQ(bb.goldenLines.map(Yb)),
          delivering: [...bb.delivering, Lb]
        }
      }(bb, Lb.slot))
    }

    function jQ(bb) {
      return bb.filter((bb => {
        let [, , Lb] = bb;
        return Lb > 0
      }))
    }

    function IQ(bb, Lb) {
      let [Qb, Yb] = Lb;
      return bb.find((bb => {
        let [Lb, Vb] = bb;
        return Lb === Qb && Vb === Yb
      }))
    }

    function EQ(bb) {
      const Lb = (Lb, Qb) => {
          const Yb = (null === Qb ? bb.sellLines : bb.goldenLines).find((bb => {
            let [Qb] = bb;
            return Qb === Lb
          }));
          return Yb ? Yb[2] : 0
        },
        Qb = bb.orders.map((Qb => {
          if (bb.delivering.includes(Qb.slot)) return Qb;
          const Yb = Qb.needs.map((bb => {
            let [Qb, Yb, Vb] = bb;
            return [Qb, Yb, Vb, Lb(Qb, Yb)]
          }));
          return {
            ...Qb,
            needs: Yb,
            ready: JQ(Yb)
          }
        }));
      return {
        ...bb,
        orders: Qb
      }
    }

    function OQ(bb) {
      let [, , , Lb, Qb] = bb;
      return [...Lb, ...Qb].reduce(((bb, Lb) => {
        let [, , Qb] = Lb;
        return bb + Qb
      }), 0)
    }
    const BQ = "greenvilleFarmBoardView",
      hQ = "greenvilleFarmTrackerView",
      tQ = {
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
        line: gQ
      };
    class CQ extends kL {
      constructor(bb, Lb, Qb, Yb) {
        super(tQ, bb, Qb), this.publishTracker = Lb, this.board = null, this.commands = void 0, this.tracker = null, this.tab = "orders", this.selectedOrder = 0, this.selectedProduce = null, this.line = gQ, this.selectTab = bb => {
          this.tab = bb, this.set(this.getBoardView())
        }, this.selectOrder = bb => {
          this.selectedOrder = bb, this.set(this.getBoardView())
        }, this.selectProduce = bb => {
          this.selectedProduce = bb, this.set(this.getBoardView())
        }, this.accept = bb => {
          this.getView().orders[bb].sA || this.queue({
            action: "accept",
            slot: bb
          })
        }, this.track = bb => {
          const Lb = this.getView();
          Lb.tracked !== bb && Lb.orders[bb].sA && this.queue({
            action: "track",
            slot: bb
          })
        }, this.deliver = bb => {
          const Lb = this.getView(),
            Qb = Lb.orders[bb];
          Qb.sA && Qb.ready && !Lb.delivering.includes(bb) && this.queue({
            action: "deliver",
            slot: bb
          })
        }, this.sell = (bb, Lb) => {
          this.queueSale({
            item: bb,
            golden: Lb
          }, !1)
        }, this.sellSpare = () => {
          this.queueSale(null, !1)
        }, this.sellAll = () => {
          this.queueSale(null, !0)
        }, this.onAnswersTimedOut = () => {
          this.getView().open && this.set(this.settleView())
        }, this.commands = new GL(((bb, Lb) => {
          Yb(function(bb, Lb) {
            return "sell" !== bb.action ? {
              farmAction: bb.action,
              farmSlot: bb.slot,
              greenvilleFarmRequestId: Lb
            } : bb.all ? {
              farmAction: "sellAll",
              greenvilleFarmRequestId: Lb
            } : null === bb.kind ? {
              farmAction: "sell",
              farmSellItem: null,
              greenvilleFarmRequestId: Lb
            } : {
              farmAction: bb.kind.golden ? "sellGolden" : "sell",
              farmSellItem: bb.kind.item,
              greenvilleFarmRequestId: Lb
            }
          }(bb, Lb))
        }), this.onAnswersTimedOut)
      }
      getTracker() {
        return this.tracker
      }
      JF(bb) {
        if ("open" === bb[0]) {
          const Qb = bb[7],
            Yb = null === Qb ? null : this.commands.takeAnswer(Qb),
            Vb = !this.getView().open;
          if (null !== Qb && Vb) return;
          const Hb = this.board;
          if (this.board = bb, Vb) this.onReopened();
          else if (null !== Yb) {
            var Lb;
            this.line = null !== (Lb = function(bb, Lb, Qb) {
              const Yb = Qb[6] - Lb[6];
              if (Yb <= 0) return null;
              if ("deliver" === bb.action) return {
                kind: "delivered",
                nameKey: Lb[1][bb.slot][1],
                gold: Yb
              };
              const Vb = OQ(Lb) - OQ(Qb);
              return "sell" === bb.action && Vb > 0 ? {
                kind: "sold",
                count: Vb,
                gold: Yb
              } : null
            }(Yb, Hb, bb)) && void 0 !== Lb ? Lb : this.line
          }
          this.show(this.settleView())
        } else "close" === bb[0] ? this.close() : (this.tracker = null === bb[1] ? null : eQ(bb[1]), this.publishTracker(this.tracker))
      }
      dropPresses() {
        this.commands.clear(), this.board = null
      }
      onReopened() {
        this.line = gQ;
        const bb = this.toView(this.board).orders.find((bb => bb.sA && bb.ready));
        bb && (this.tab = "orders", this.selectedOrder = bb.slot)
      }
      queueSale(bb, Lb) {
        const {
          sellLines: Qb,
          goldenLines: Yb
        } = this.getView();
        [...Qb, ...Yb].some((Qb => KQ(Qb, Lb) > 0 && (null === bb || pQ(Qb, bb)))) && this.queue({
          action: "sell",
          kind: bb,
          all: Lb
        })
      }
      toView(bb) {
        let [, Lb, Qb, Yb, Vb, Hb] = bb;
        return {
          open: !0,
          orders: Lb.map(eQ),
          tracked: Qb,
          sellLines: Yb,
          goldenLines: Vb,
          level: Hb,
          delivering: [],
          tab: this.tab,
          selectedOrder: this.selectedOrder,
          selectedProduce: this.selectedProduce,
          line: this.line
        }
      }
      getBoardView() {
        let bb = this.toView(this.board);
        for (const Lb of this.commands.getPending()) bb = oQ(bb, Lb);
        return {
          ...bb,
          selectedProduce: this.pickProduce(bb)
        }
      }
      settleView() {
        const bb = this.getBoardView();
        return this.commands.sF() && (this.selectedProduce = bb.selectedProduce), bb
      }
      pickProduce(bb) {
        var Lb, Qb;
        const Yb = this.selectedProduce;
        if (Yb && MQ(bb, Yb)) return Yb;
        if (Yb) return {
          item: Yb.item,
          golden: !1
        };
        const [Vb, Hb] = null !== (Lb = null !== (Qb = bb.goldenLines[0]) && void 0 !== Qb ? Qb : bb.sellLines.find((bb => {
          let [, , Lb] = bb;
          return Lb > 0
        }))) && void 0 !== Lb ? Lb : bb.sellLines[0];
        return {
          item: Vb,
          golden: null !== Hb
        }
      }
      queue(bb) {
        this.commands.push(bb), this.set(this.getBoardView())
      }
    }
    var qQ = Qb(1830);

    function uQ() {
      const bb = (0, Vb.useRef)(null);
      return (0, qQ.e)(bb), (0, sb.jsx)("span", {
        ref: bb,
        className: "GreenvilleFarmSparkle",
        "aria-hidden": "true"
      })
    }

    function cQ(bb) {
      let {
        item: Lb,
        golden: Qb
      } = bb;
      return (0, sb.jsx)("span", {
        className: Gb()("GreenvilleFarmProduce", {
          Golden: Qb
        }),
        children: (0, sb.jsx)(eL, {
          item: Lb
        })
      })
    }

    function yQ(bb) {
      let {
        item: Lb,
        goldenNameKey: Qb
      } = bb;
      const {
        t: Yb
      } = (0, jb.F)();
      return null !== Qb ? (0, sb.jsx)("span", {
        className: "GreenvilleFarmGoldenName",
        children: Yb(Qb)
      }) : (0, sb.jsx)(JL, {
        item: Lb
      })
    }
    const WQ = {
      New: "greenvilleGame:farmBoardNew",
      Accepted: "greenvilleGame:farmBoardAccepted",
      Tracking: "greenvilleGame:farmOrderTracking",
      Ready: "greenvilleGame:farmBoardReady"
    };

    function DQ(bb, Lb) {
      return bb.sA ? bb.ready ? "Ready" : Lb ? "Tracking" : "Accepted" : "New"
    }

    function UQ(bb) {
      return bb.needs.some((bb => {
        let [, Lb] = bb;
        return null !== Lb
      }))
    }

    function ZQ(bb) {
      let {
        order: Lb
      } = bb;
      const [Qb, Yb] = Lb.needs[0];
      return (0, sb.jsx)(cQ, {
        item: Qb,
        golden: null !== Yb
      })
    }

    function nQ(bb) {
      let {
        state: Lb
      } = bb;
      const {
        t: Qb
      } = (0, jb.F)();
      return (0, sb.jsx)("span", {
        className: Gb()("GreenvilleBoardBadge GreenvilleFarmState", Lb),
        children: Qb(WQ[Lb])
      })
    }

    function vQ(bb) {
      let {
        needs: Lb
      } = bb;
      return (0, sb.jsx)("span", {
        className: "GreenvilleFarmNeeds",
        children: Lb.map((bb => {
          let [Lb, Qb, Yb, Vb] = bb;
          const Hb = Vb >= Yb;
          return (0, sb.jsxs)("span", {
            className: Gb()("GreenvilleFarmNeed", {
              Met: Hb,
              Golden: null !== Qb
            }),
            children: [(0, sb.jsx)("span", {
              className: "GreenvilleFarmNeedIcon",
              children: (0, sb.jsx)(cQ, {
                item: Lb,
                golden: null !== Qb
              })
            }), (0, sb.jsx)("span", {
              className: "GreenvilleFarmNeedName",
              children: (0, sb.jsx)(yQ, {
                item: Lb,
                goldenNameKey: Qb
              })
            }), (0, sb.jsxs)("span", {
              className: "GreenvilleFarmNeedCount",
              children: [Hb && "\u2713 ", Math.min(Vb, Yb), "/", Yb]
            })]
          }, `${Lb}|${Qb}`)
        }))
      })
    }

    function RQ(bb) {
      let {
        order: Lb,
        inTile: Qb = !1
      } = bb;
      const {
        t: Yb
      } = (0, jb.F)();
      return (0, sb.jsxs)("span", {
        className: "GreenvilleFarmReward",
        children: [(0, sb.jsx)(LQ, {
          amount: Lb.gold,
          inTile: Qb
        }), (0, sb.jsx)("span", {
          className: "GreenvilleFarmExp",
          children: Yb("greenvilleGame:boardExpGain", {
            exp: Lb.exp
          })
        })]
      })
    }

    function dQ(bb) {
      let {
        view: Lb,
        controller: Qb
      } = bb;
      const {
        t: Yb
      } = (0, jb.F)(), Vb = Lb.orders[Lb.selectedOrder], {
        slot: Hb,
        nameKey: Sb,
        needs: rb,
        sA: fb,
        ready: mb
      } = Vb, Ab = Hb === Lb.tracked, Fb = VQ(Hb, fb, Qb.accept), wb = rb.reduce(((bb, Lb) => {
        let [, , Qb, Yb] = Lb;
        return bb + Math.max(0, Qb - Yb)
      }), 0);
      return (0, sb.jsxs)(jL, {
        icon: (0, sb.jsx)(ZQ, {
          order: Vb
        }),
        name: Yb(Sb),
        badges: (0, sb.jsxs)(sb.Fragment, {
          children: [(0, sb.jsx)(nQ, {
            state: DQ(Vb, Ab)
          }), UQ(Vb) && (0, sb.jsx)("span", {
            className: "GreenvilleBoardBadge GreenvilleFarmGoldenBadge",
            children: Yb("greenvilleGame:farmBoardGolden")
          })]
        }),
        children: [(0, sb.jsx)(vQ, {
          needs: rb
        }), (0, sb.jsx)("dl", {
          className: "GreenvilleBoardFacts",
          children: (0, sb.jsxs)("div", {
            children: [(0, sb.jsx)("dt", {
              children: Yb("greenvilleGame:farmBoardReward")
            }), (0, sb.jsx)("dd", {
              children: (0, sb.jsx)(RQ, {
                order: Vb
              })
            })]
          })
        }), (0, sb.jsxs)("div", {
          className: "GreenvilleBoardActions",
          children: [!fb && (0, sb.jsx)(sL.e, {
            onClick: Fb,
            children: Yb("greenvilleGame:farmOrderAccept")
          }), fb && Ab && (0, sb.jsxs)("span", {
            className: "GreenvilleFarmTracking",
            children: [(0, sb.jsx)(NL.b, {
              name: "crosshairs"
            }), Yb("greenvilleGame:farmOrderTracking")]
          }), fb && !Ab && (0, sb.jsx)(sL.ab, {
            onClick: () => {
              Qb.track(Hb)
            },
            children: Yb("greenvilleGame:farmOrderTrack")
          }), fb && (0, sb.jsx)(sL.m, {
            disabled: !mb,
            loading: Lb.delivering.includes(Hb),
            onClick: () => {
              Qb.deliver(Hb)
            },
            children: Yb("greenvilleGame:farmOrderDeliver")
          }), fb && !mb && (0, sb.jsx)("span", {
            className: "GreenvilleBoardHint",
            children: Yb("greenvilleGame:farmBoardMissing", {
              count: wb
            })
          })]
        })]
      })
    }

    function bY(bb) {
      let {
        view: Lb,
        controller: Qb
      } = bb;
      const {
        t: Yb
      } = (0, jb.F)();
      return (0, sb.jsxs)(sb.Fragment, {
        children: [(0, sb.jsx)(ML, {
          roomy: !0,
          children: Lb.orders.map((bb => (0, sb.jsxs)(oL, {
            icon: (0, sb.jsx)(ZQ, {
              order: bb
            }),
            name: Yb(bb.nameKey),
            selected: bb.slot === Lb.selectedOrder,
            className: Gb()("GreenvilleFarmBasket", {
              WantsGolden: UQ(bb)
            }),
            onSelect: () => {
              Qb.selectOrder(bb.slot)
            },
            children: [(0, sb.jsx)(nQ, {
              state: DQ(bb, bb.slot === Lb.tracked)
            }), (0, sb.jsx)(vQ, {
              needs: bb.needs
            }), (0, sb.jsx)(RQ, {
              order: bb,
              inTile: !0
            })]
          }, bb.slot)))
        }), (0, sb.jsx)(dQ, {
          view: Lb,
          controller: Qb
        })]
      })
    }

    function LY(bb) {
      let {
        line: Lb,
        selected: Qb,
        onSelect: Yb
      } = bb;
      const [Vb, Hb, Sb, , rb] = Lb, fb = null !== Hb;
      return (0, sb.jsxs)(oL, {
        icon: (0, sb.jsx)(cQ, {
          item: Vb,
          golden: fb
        }),
        name: (0, sb.jsx)(yQ, {
          item: Vb,
          goldenNameKey: Hb
        }),
        selected: Qb,
        className: Gb()("GreenvilleFarmCrate", {
          Golden: fb,
          Empty: 0 === Sb
        }),
        onSelect: Yb,
        children: [fb && (0, sb.jsx)(uQ, {}), Sb > 0 && (0, sb.jsxs)("span", {
          className: "GreenvilleBoardBadge GreenvilleFarmHeld",
          children: ["\xd7", Sb]
        }), (0, sb.jsx)(LQ, {
          amount: rb,
          inTile: !0
        })]
      })
    }

    function QY(bb) {
      let {
        view: Lb,
        controller: Qb
      } = bb;
      const {
        t: Yb
      } = (0, jb.F)(), Vb = [...Lb.sellLines, ...Lb.goldenLines], Hb = Vb.some((bb => KQ(bb, !1) > 0)), Sb = Vb.some((bb => KQ(bb, !0) > 0));
      return (0, sb.jsxs)("div", {
        className: "GreenvilleFarmSign",
        children: [(0, sb.jsx)("h3", {
          className: "GreenvilleFarmSignBoard",
          children: Yb("greenvilleGame:farmBoardPrices")
        }), (0, sb.jsxs)("div", {
          className: "GreenvilleFarmSignActions",
          children: [(0, sb.jsx)(sL.e, {
            disabled: !Hb,
            onClick: Qb.sellSpare,
            children: Yb("greenvilleGame:farmStallSellSurplus")
          }), (0, sb.jsx)(sL.S, {
            disabled: !Sb,
            onClick: Qb.sellAll,
            children: Yb("greenvilleGame:farmStallSellAll")
          })]
        })]
      })
    }

    function YY(bb) {
      let {
        line: Lb,
        controller: Qb
      } = bb;
      const {
        t: Yb
      } = (0, jb.F)(), [Vb, Hb, Sb, rb, fb] = Lb, mb = null !== Hb, Ab = KQ(Lb, !1);
      return (0, sb.jsxs)(jL, {
        icon: (0, sb.jsx)(cQ, {
          item: Vb,
          golden: mb
        }),
        name: (0, sb.jsx)(yQ, {
          item: Vb,
          goldenNameKey: Hb
        }),
        badges: mb && (0, sb.jsx)("span", {
          className: "GreenvilleBoardBadge GreenvilleFarmGoldenBadge",
          children: Yb("greenvilleGame:farmBoardGolden")
        }),
        children: [mb && (0, sb.jsx)("p", {
          className: "GreenvilleBoardDescription",
          children: Yb("greenvilleGame:farmBoardGoldenBlurb")
        }), (0, sb.jsxs)("dl", {
          className: "GreenvilleBoardFacts",
          children: [(0, sb.jsxs)("div", {
            children: [(0, sb.jsx)("dt", {
              children: Yb("greenvilleGame:boardYouHave")
            }), (0, sb.jsx)("dd", {
              children: Sb
            })]
          }), rb > 0 && (0, sb.jsxs)("div", {
            children: [(0, sb.jsx)("dt", {
              children: Yb("greenvilleGame:farmBoardKept")
            }), (0, sb.jsx)("dd", {
              children: rb
            })]
          }), (0, sb.jsxs)("div", {
            children: [(0, sb.jsx)("dt", {
              children: Yb("greenvilleGame:farmBoardSpare")
            }), (0, sb.jsx)("dd", {
              children: Ab
            })]
          }), (0, sb.jsxs)("div", {
            children: [(0, sb.jsx)("dt", {
              children: Yb("greenvilleGame:farmBoardPriceEach")
            }), (0, sb.jsx)("dd", {
              children: (0, sb.jsx)(LQ, {
                amount: fb
              })
            })]
          })]
        }), (0, sb.jsxs)("div", {
          className: "GreenvilleBoardActions",
          children: [Ab > 0 && (0, sb.jsx)(sL.m, {
            onClick: () => {
              Qb.sell(Vb, mb)
            },
            children: Yb("greenvilleGame:farmBoardSell", {
              count: Ab
            })
          }), 0 === Sb && (0, sb.jsx)("span", {
            className: "GreenvilleBoardHint",
            children: Yb("greenvilleGame:farmStallNothing")
          }), Sb > 0 && 0 === Ab && (0, sb.jsx)("span", {
            className: "GreenvilleBoardHint",
            children: Yb("greenvilleGame:farmBoardAllKept")
          })]
        })]
      })
    }

    function VY(bb) {
      let {
        view: Lb,
        produce: Qb,
        controller: Yb
      } = bb;
      const {
        t: Vb
      } = (0, jb.F)(), Hb = bb => {
        const [Lb, Vb] = bb;
        return (0, sb.jsx)(LY, {
          line: bb,
          selected: pQ(bb, Qb),
          onSelect: () => {
            Yb.selectProduce({
              item: Lb,
              golden: null !== Vb
            })
          }
        }, `${Lb}|${null!==Vb}`)
      };
      return (0, sb.jsxs)(sb.Fragment, {
        children: [(0, sb.jsxs)(ML, {
          children: [(0, sb.jsx)(QY, {
            view: Lb,
            controller: Yb
          }), Lb.goldenLines.length > 0 && (0, sb.jsxs)(sb.Fragment, {
            children: [(0, sb.jsx)("h4", {
              className: "GreenvilleFarmSection Golden",
              children: Vb("greenvilleGame:farmBoardGoldenCrops")
            }), Lb.goldenLines.map(Hb), (0, sb.jsx)("hr", {
              className: "GreenvilleFarmSection"
            })]
          }), Lb.sellLines.map(Hb)]
        }), (0, sb.jsx)(YY, {
          line: MQ(Lb, Qb),
          controller: Yb
        })]
      })
    }

    function HY(bb) {
      let {
        controller: Lb
      } = bb;
      const Qb = (0, ab.h)(BQ, Lb.getView()),
        {
          t: Yb
        } = (0, jb.F)(),
        Vb = function(bb) {
          const {
            t: Lb
          } = (0, jb.F)();
          return "delivered" === bb.kind ? Lb("greenvilleGame:tillieDelivered", {
            order: Lb(bb.nameKey),
            gold: bb.gold
          }) : "sold" === bb.kind ? Lb("greenvilleGame:tillieSold", {
            count: bb.count,
            gold: bb.gold
          }) : Lb("greenvilleGame:tillieGreet")
        }(Qb.line),
        Hb = Qb.selectedProduce;
      if (null === Hb) return null;
      const Sb = function(bb) {
        return bb.orders.filter((bb => bb.sA && bb.ready)).length
      }(Qb);
      return (0, sb.jsxs)(KL, {
        open: Qb.open,
        onDismiss: Lb.dismiss,
        title: Yb("greenvilleGame:farmBoardTitle"),
        className: "GreenvilleFarmBoard",
        headerExtra: (0, sb.jsx)(YQ, {
          children: (0, sb.jsx)("span", {
            className: "GreenvilleBoardLevel",
            children: Yb("greenvilleGame:farmBoardLevel", {
              level: Qb.level
            })
          })
        }),
        tabs: (0, sb.jsx)(pL, {
          tabs: [{
            id: "orders",
            label: Yb("greenvilleGame:farmBoardOrdersTab"),
            badge: Sb > 0 && (0, sb.jsx)("span", {
              className: "GreenvilleBoardBadge GreenvilleFarmReadyBadge",
              children: Yb("greenvilleGame:farmBoardReadyCount", {
                count: Sb
              })
            })
          }, {
            id: "stall",
            label: Yb("greenvilleGame:farmBoardStallTab")
          }],
          selected: Qb.tab,
          onSelect: Lb.selectTab
        }),
        status: {
          speaker: Yb("greenvilleGame:farmTillieName"),
          line: Vb
        },
        children: ["orders" === Qb.tab && (0, sb.jsx)(bY, {
          view: Qb,
          controller: Lb
        }), "stall" === Qb.tab && (0, sb.jsx)(VY, {
          view: Qb,
          produce: Hb,
          controller: Lb
        })]
      })
    }
    var SY = Qb(42091);

    function rY(bb) {
      let {
        controller: Lb
      } = bb;
      (0, ab.h)(hQ, null);
      const {
        t: Qb
      } = (0, jb.F)(), Yb = Lb.getTracker();
      return null === Yb ? null : (0, sb.jsxs)("div", {
        className: "GreenvilleTrackerCard",
        children: [(0, sb.jsx)("strong", {
          className: "GreenvilleTrackerTitle",
          children: Qb(Yb.nameKey)
        }), (0, sb.jsx)("ul", {
          className: "GreenvilleTrackerRows",
          children: Yb.needs.map((bb => {
            let [Lb, Yb, Vb, Hb] = bb;
            return (0, sb.jsxs)("li", {
              className: Gb()("GreenvilleTrackerRow", {
                Done: Hb >= Vb,
                Golden: null !== Yb
              }),
              children: [(0, sb.jsx)("span", {
                className: "GreenvilleTrackerIcon",
                "aria-hidden": "true",
                children: (0, sb.jsx)(kb.c, {
                  itemName: Lb,
                  amount: 0
                })
              }), (0, sb.jsx)("span", {
                className: "GreenvilleTrackerLabel",
                children: null === Yb ? (0, SY.g)(Qb, Lb) : Qb(Yb)
              }), (0, sb.jsxs)("span", {
                className: "GreenvilleTrackerValue",
                children: [Math.min(Hb, Vb), "/", Vb]
              })]
            }, `${Lb}|${Yb}`)
          }))
        }), Yb.ready && (0, sb.jsx)("div", {
          className: "GreenvilleTrackerReady",
          role: "status",
          children: Qb("greenvilleGame:farmOrderReady")
        })]
      })
    }
    const fY = "greenvillePlaceView",
      mY = "greenvilleMoodView";
    class AY {
      constructor(bb, Lb) {
        this.publishPlace = bb, this.publishMood = Lb, this.place = null, this.mood = null
      }
      getPlace() {
        return this.place
      }
      getMood() {
        return this.mood
      }
      JF(bb) {
        const Lb = performance.now();
        switch (bb[0]) {
          case "hudMood": {
            const [, Qb, Yb, Vb, Hb, Sb, rb] = bb;
            return this.mood = {
              energy: Qb,
              earningsPercent: Yb,
              breakEvenEnergy: Vb,
              restedEndsAt: Hb > 0 ? Lb + Hb : 0,
              adBoosted: Sb,
              luckPercent: rb
            }, void this.publishMood(this.mood)
          }
          case "hudTown": {
            const [Lb, Qb, Yb] = bb;
            this.place = {
              kind: Lb,
              place: Qb,
              levels: Yb
            };
            break
          }
          case "hudJob": {
            const [Lb, Qb, Yb, Vb, Hb, Sb, rb, fb, mb] = bb;
            this.place = {
              kind: Lb,
              place: Qb,
              job: Yb,
              level: Vb,
              expInto: Hb,
              expNeeded: Sb,
              status: null === rb ? null : FY(rb),
              next: null === fb ? null : {
                item: fb[0],
                nameKey: fb[1],
                level: fb[2]
              },
              stats: mb.map((bb => {
                let [Lb, Qb, Yb, Vb] = bb;
                return {
                  stat: Lb,
                  value: Qb,
                  max: Yb,
                  boosted: Vb
                }
              }))
            };
            break
          }
          case "hudHome": {
            const [Qb, Yb, Vb, Hb, Sb, rb, fb, mb, Ab] = bb;
            this.place = {
              kind: Qb,
              houseName: Yb,
              ownerName: Vb,
              isOwner: Hb,
              visitorsAllowed: Sb,
              pvp: rb,
              parkour: fb,
              runStartedAt: mb < 0 ? null : this.getRunStart(Lb - mb),
              bestTimes: Ab.map((bb => {
                let [Lb, Qb] = bb;
                return {
                  playerName: Lb,
                  seconds: Qb
                }
              }))
            };
            break
          }
          case "hudSpleef": {
            const [Lb, Qb, Yb] = bb;
            this.place = {
              kind: Lb,
              eliminations: Qb,
              wins: Yb
            };
            break
          }
        }
        this.publishPlace(this.place)
      }
      getRunStart(bb) {
        var Lb;
        const Qb = "hudHome" === (null === (Lb = this.place) || void 0 === Lb ? void 0 : Lb.kind) ? this.place.runStartedAt : null;
        return null !== Qb && Math.abs(Qb - bb) < 500 ? Qb : bb
      }
    }

    function FY(bb) {
      switch (bb[0]) {
        case "hudTier":
          return {
            kind: bb[0], tierKey: bb[1], locked: bb[2]
          };
        case "hudBay":
          return {
            kind: bb[0], materialKey: bb[1], objectKey: bb[2], percent: bb[3]
          };
        case "hudBayEmpty":
          return {
            kind: bb[0]
          };
        case "hudFarmTier":
          return {
            kind: bb[0], goldenPercent: bb[1]
          }
      }
    }
    var wY = Qb(5472),
      XY = Qb(1395),
      GY = Qb(1241),
      TY = Qb(39712),
      kY = Qb(1529),
      iY = Qb(901);
    const aY = JSON.parse('{"e":{"constructionSiteA":{"name":"Construction Site A"},"quarry":{"name":"The Quarry","skill":"Mining"},"industry":{"name":"Demolition Yard","skill":"Demolition"},"market":{"name":"Market Street","skill":"Market"},"lumberMill":{"name":"Lumber Mill","skill":"Woodcutting"},"farm":{"name":"Greenville Farm","skill":"Farming"},"constructionSiteB":{"name":"Construction Site B"},"dealership":{"name":"Wheeler\'s Wheels"},"postOffice":{"name":"Post Office & Diner"},"station":{"name":"The Station"},"docks":{"name":"The Docks"}},"g":[[{"kind":"residential","name":"Hillside"},{"kind":"district","district":"quarry"},{"kind":"district","district":"industry"},{"kind":"residential","name":"Ridgeview"}],[{"kind":"residential","name":"Willow Gardens"},{"kind":"district","district":"constructionSiteA"},{"kind":"district","district":"market"},{"kind":"residential","name":"Maple Row"}],[{"kind":"residential","name":"Birchwood"},{"kind":"district","district":"farm"},{"kind":"district","district":"lumberMill"},{"kind":"district","district":"dealership"}],[{"kind":"residential","name":"Seaview"},{"kind":"district","district":"constructionSiteB"},{"kind":"residential","name":"Harbour Terrace"},{"kind":"residential","name":"Lighthouse Point"}]]}'),
      lY = iY.f.aF,
      NY = 1e3 * lY,
      sY = lY,
      xY = sY + 2 * lY,
      zY = 4 * xY + sY;

    function PY(bb, Lb, Qb) {
      return Lb >= bb.x0 && Lb <= bb.x1 && Qb >= bb.z0 && Qb <= bb.z1
    }
    const gY = aY.g,
      JY = Object.fromEntries(Object.entries(aY.e).map((bb => {
        let [Lb, {
          name: Qb
        }] = bb;
        return [Lb, Qb]
      })));

    function eY(bb, Lb) {
      return [NY + sY + bb * xY, NY + sY + Lb * xY]
    }

    function KY() {
      const bb = [];
      gY.forEach(((Lb, Qb) => {
        Lb.forEach(((Lb, Yb) => {
          if ("residential" !== Lb.kind) return;
          const [Vb, Hb] = eY(Yb, Qb);
          for (const [Qb, Sb, rb] of [
              [0, 0, "north"],
              [1, 0, "north"],
              [0, 1, "south"],
              [1, 1, "south"]
            ]) bb.push({
            chunk: [Vb / lY + Qb, 0, Hb / lY + Sb],
            facing: rb,
            neighbourhood: Lb.name
          })
        }))
      }));
      const Lb = NY + zY / 2,
        Qb = bb => {
          let {
            chunk: Qb
          } = bb;
          return Math.hypot(Qb[0] * lY + lY / 2 - Lb, Qb[2] * lY + lY / 2 - Lb)
        };
      return bb.sort(((bb, Lb) => Qb(bb) - Qb(Lb)))
    }
    const pY = {
        market: "Crate",
        demolition: "Moonstone Explosive",
        mining: "Iron Pickaxe",
        woodcutting: "Iron Axe",
        farming: "Wheat"
      },
      MY = {
        earningPower: "greenvilleGame:marketEarningPower",
        power: "greenvilleGame:demolitionPower",
        points: "greenvilleGame:demolitionPoints",
        depth: "greenvilleGame:miningDepth",
        value: "greenvilleGame:miningValue",
        backpack: "greenvilleGame:miningBackpack",
        luck: "greenvilleGame:luck"
      };

    function oY(bb, Lb) {
      switch (Lb) {
        case "quarry":
          return JY.quarry;
        case "demolitionYard":
          return JY.industry;
        case "marketStreet":
          return JY.market;
        case "farm":
          return JY.farm;
        case "lumberMill":
          return JY.lumberMill;
        case "supermarket":
          return bb("greenvilleGame:market");
        case "demolition":
        case "mining":
        case "woodcutting":
        case "farming":
          return bb(`greenvilleGame:${Lb}`)
      }
    }

    function jY(bb) {
      let {
        controller: Lb,
        children: Qb
      } = bb;
      (0, ab.h)(fY, null);
      const [Yb, Hb] = (0, Vb.useState)(null), [Sb, rb] = (0, Vb.useState)(null);
      (0, wY.n)(Sb, ".RightElements"),
      function(bb) {
        const Lb = (0, TY.f)(Tb.r),
          Qb = (0, GY.r)(XY.h);
        (0, Vb.useLayoutEffect)((() => {
          if (!bb || null === Lb || !Qb) return;
          const Yb = new ResizeObserver((() => {
            bb.style.setProperty("--greenville-top-bar-below", `${Math.ceil(Lb-bb.getBoundingClientRect().top)}px`)
          }));
          return Yb.observe(bb, {
            box: "border-box"
          }), () => {
            Yb.disconnect(), bb.style.removeProperty("--greenville-top-bar-below")
          }
        }), [bb, Lb, Qb])
      }(Yb);
      const fb = Lb.getPlace(),
        mb = "hudTown" === (null === fb || void 0 === fb ? void 0 : fb.kind) ? fb : null;
      return (0, sb.jsx)(Tb.e, {
        placement: "topRight",
        children: (0, sb.jsx)("div", {
          ref: Hb,
          className: "GreenvilleHudColumn",
          children: (0, sb.jsxs)("div", {
            ref: rb,
            className: "GreenvilleHudColumnStack",
            children: [Qb, mb && (0, sb.jsx)(EY, {
              levels: mb.levels
            }), "hudJob" === (null === fb || void 0 === fb ? void 0 : fb.kind) && (0, sb.jsx)(OY, {
              job: fb
            }), "hudHome" === (null === fb || void 0 === fb ? void 0 : fb.kind) && fb.bestTimes.length > 0 && (0, sb.jsx)(BY, {
              home: fb
            }), "hudSpleef" === (null === fb || void 0 === fb ? void 0 : fb.kind) && (0, sb.jsx)("div", {
              className: "GreenvilleTrackerCard",
              children: (0, sb.jsx)(IY, {
                rows: [
                  ["greenvilleGame:spleefEliminations", fb.eliminations],
                  ["greenvilleGame:spleefWins", fb.wins]
                ]
              })
            })]
          })
        })
      })
    }

    function IY(bb) {
      let {
        rows: Lb
      } = bb;
      const {
        t: Qb
      } = (0, jb.F)();
      return (0, sb.jsx)("ul", {
        className: "GreenvilleTrackerRows",
        children: Lb.map((bb => {
          let [Lb, Yb] = bb;
          return (0, sb.jsxs)("li", {
            className: "GreenvilleTrackerRow",
            children: [(0, sb.jsx)("span", {
              className: "GreenvilleTrackerLabel",
              children: Qb(Lb)
            }), (0, sb.jsx)("span", {
              className: "GreenvilleTrackerValue",
              children: (0, bL.i)(Yb)
            })]
          }, Lb)
        }))
      })
    }

    function EY(bb) {
      let {
        levels: Lb
      } = bb;
      const {
        t: Qb
      } = (0, jb.F)();
      return (0, sb.jsxs)("div", {
        className: "GreenvilleTrackerCard GreenvilleJobsStrip",
        children: [(0, sb.jsx)("strong", {
          className: "GreenvilleTrackerTitle",
          children: Qb("greenvilleGame:jobs")
        }), (0, sb.jsx)("ul", {
          className: "GreenvilleJobsStripJobs",
          children: Yb.map(((bb, Yb) => {
            const Vb = Lb[Yb],
              Hb = Qb(`greenvilleGame:${bb}`);
            return (0, sb.jsxs)("li", {
              className: Gb()("GreenvilleJobsStripJob", {
                Max: Vb >= 50
              }),
              "aria-label": Qb("greenvilleGame:jobLevel", {
                job: Hb,
                level: Vb
              }),
              children: [(0, sb.jsx)("span", {
                className: "GreenvilleJobsStripIcon",
                "aria-hidden": "true",
                children: (0, sb.jsx)(kb.c, {
                  itemName: pY[bb],
                  amount: 0
                })
              }), (0, sb.jsx)("span", {
                className: "GreenvilleJobsStripName",
                "aria-hidden": "true",
                children: Hb
              }), (0, sb.jsx)("span", {
                className: "GreenvilleJobsStripLevel",
                "aria-hidden": "true",
                children: Qb("greenvilleGame:levelShort", {
                  level: Vb
                })
              })]
            }, bb)
          }))
        })]
      })
    }

    function OY(bb) {
      let {
        job: {
          stats: Lb,
          next: Qb
        }
      } = bb;
      const {
        t: Yb
      } = (0, jb.F)();
      return (0, sb.jsxs)(sb.Fragment, {
        children: [Lb.length > 0 && (0, sb.jsx)("div", {
          className: "GreenvilleTrackerCard",
          children: (0, sb.jsx)("ul", {
            className: "GreenvilleTrackerRows",
            children: Lb.map((bb => {
              let {
                stat: Lb,
                value: Qb,
                max: Vb,
                boosted: Hb
              } = bb;
              return (0, sb.jsxs)("li", {
                className: "GreenvilleTrackerRow",
                children: [(0, sb.jsx)("span", {
                  className: "GreenvilleTrackerLabel",
                  children: Yb(MY[Lb])
                }), (0, sb.jsxs)("span", {
                  className: Gb()("GreenvilleTrackerValue", {
                    Boosted: Hb
                  }),
                  children: [(0, bL.i)(Qb), null !== Vb && `/${(0,bL.i)(Vb)}`]
                })]
              }, Lb)
            }))
          })
        }), null !== Qb && (0, sb.jsxs)("div", {
          className: "GreenvilleTrackerCard GreenvilleNextUnlock",
          children: [(0, sb.jsx)("span", {
            className: "GreenvilleNextUnlockEyebrow",
            children: Yb("greenvilleGame:nextUnlock")
          }), (0, sb.jsxs)("div", {
            className: "GreenvilleNextUnlockBody",
            children: [(0, sb.jsx)("span", {
              className: "GreenvilleNextUnlockIcon",
              "aria-hidden": "true",
              children: (0, sb.jsx)(kb.c, {
                itemName: Qb.item,
                amount: 0
              })
            }), (0, sb.jsxs)("span", {
              className: "GreenvilleNextUnlockText",
              children: [(0, sb.jsx)("strong", {
                className: "GreenvilleNextUnlockName",
                children: Yb(Qb.nameKey)
              }), (0, sb.jsx)("span", {
                className: "GreenvilleNextUnlockLevel",
                children: Yb("greenvilleGame:unlockAtLevel", {
                  level: Qb.level
                })
              })]
            })]
          })]
        })]
      })
    }

    function BY(bb) {
      let {
        home: Lb
      } = bb;
      const {
        t: Qb,
        selectedLanguage: Yb
      } = (0, jb.F)(), Vb = (0, bQ.g)("hiddenPlayerNames");
      return (0, sb.jsxs)("div", {
        className: "GreenvilleTrackerCard",
        children: [(0, sb.jsxs)("strong", {
          className: "GreenvilleTrackerTitle GreenvilleBestTimesTitle",
          children: [(0, sb.jsx)(NL.b, {
            name: "trophy"
          }), Qb("greenvilleGame:parkourBestTimes")]
        }), (0, sb.jsx)("ol", {
          className: "GreenvilleTrackerRows",
          children: Lb.bestTimes.slice(0, 3).map(((bb, Lb) => {
            let {
              playerName: Hb,
              seconds: Sb
            } = bb;
            return (0, sb.jsxs)("li", {
              className: Gb()("GreenvilleTrackerRow GreenvilleBestTime", {
                First: 0 === Lb
              }),
              children: [(0, sb.jsx)("span", {
                className: "GreenvilleBestTimeRank",
                children: Lb + 1
              }), (0, sb.jsx)("span", {
                className: "GreenvilleTrackerLabel",
                children: (0, kY.g)(Hb, Vb)
              }), (0, sb.jsx)("span", {
                className: "GreenvilleTrackerValue",
                children: Qb("greenvilleGame:parkourTime", {
                  seconds: Sb.toLocaleString(Yb.code, {
                    minimumFractionDigits: 1,
                    maximumFractionDigits: 1
                  })
                })
              })]
            }, `${Lb}|${Hb}`)
          }))
        })]
      })
    }
    const hY = "greenvilleLevelUpsView";
    class tY {
      constructor(bb) {
        this.publishReveals = bb, this.reveals = [], this.token = 0, this.holdTimer = null, this.heldAfterToken = 0, this.holdFor = bb => {
          var Lb, Qb;
          this.dispose(), this.heldAfterToken = null !== (Lb = null === (Qb = this.reveals[0]) || void 0 === Qb ? void 0 : Qb.token) && void 0 !== Lb ? Lb : this.token, this.holdTimer = window.setTimeout((() => {
            this.holdTimer = null, this.publishReveals(this.getReveals())
          }), bb)
        }, this.celebrate = (bb, Lb) => {
          this.setReveals([...this.reveals, {
            kind: "celebration",
            celebration: bb,
            gold: Lb,
            token: ++this.token
          }])
        }, this.revealed = bb => {
          this.setReveals(this.reveals.filter((Lb => Lb.token !== bb)))
        }
      }
      getReveals() {
        return null === this.holdTimer ? this.reveals : this.reveals.filter((bb => bb.token <= this.heldAfterToken))
      }
      dispose() {
        null !== this.holdTimer && (window.clearTimeout(this.holdTimer), this.holdTimer = null)
      }
      JF(bb) {
        const [Lb, Qb, Yb] = bb;
        this.setReveals([...this.reveals, {
          kind: "levelUp",
          job: Lb,
          level: Qb,
          unlocks: Yb.map((bb => {
            let [Lb, Qb, Yb] = bb;
            return {
              item: Lb,
              nameKey: Qb,
              level: Yb
            }
          })),
          token: ++this.token
        }])
      }
      setReveals(bb) {
        this.reveals = bb, this.publishReveals(this.getReveals())
      }
    }
    const CY = [{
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
      qY = {
        movedIn: "greenvilleGame:tutCelebrateMovedIn",
        firstGold: "greenvilleGame:tutCelebrateFirstGold",
        firstCar: "greenvilleGame:tutCelebrateFirstCar",
        lessonDone: "greenvilleGame:tutCelebrateLessonDone"
      },
      uY = Array.from({
        length: 16
      }, ((bb, Lb) => ({
        "--angle": 360 * Lb / 16 + Lb % 3 * 7 + "deg",
        "--distance": 5 + Lb % 4 * 1.2 + "rem",
        "--delay": Lb % 5 * 30 + "ms"
      })));

    function cY(bb) {
      let {
        controller: Lb
      } = bb;
      (0, ab.h)(hY, null);
      const Qb = Lb.getReveals();
      return 0 === Qb.length ? null : (0, pb.createPortal)((0, sb.jsx)(yY, {
        reveal: Qb[0],
        onDone: Lb.revealed
      }, Qb[0].token), document.body)
    }

    function yY(bb) {
      let {
        reveal: Lb,
        onDone: Qb
      } = bb;
      const {
        t: Yb
      } = (0, jb.F)(), Hb = (0, Vb.useRef)(null), Sb = "levelUp" === Lb.kind ? Lb.unlocks : [], rb = 0 === Sb.length ? 2600 : 4200;
      return (0, Vb.useLayoutEffect)((() => {
        const bb = document.querySelector(".GreenvilleTopBar");
        bb && Hb.current.style.setProperty("--top-bar-bottom", `${bb.getBoundingClientRect().bottom}px`)
      }), []), (0, Vb.useEffect)((() => {
        const bb = Hb.current.animate(CY, {
          duration: rb,
          fill: "both"
        });
        return bb.onfinish = () => {
          Qb(Lb.token)
        }, () => {
          bb.onfinish = null, bb.cancel()
        }
      }), [Lb, rb, Qb]), (0, sb.jsxs)("div", {
        ref: Hb,
        className: Gb()("GreenvilleLevelUpReveal", {
          Plain: 0 === Sb.length
        }),
        style: {
          "--reveal-ms": `${rb}ms`,
          "--unlock-count": Sb.length
        },
        role: "status",
        children: [Sb.length > 0 && (0, sb.jsx)("div", {
          className: "GreenvilleLevelUpRevealStage",
          "aria-hidden": "true",
          children: (0, sb.jsxs)("div", {
            className: "GreenvilleLevelUpRevealMover",
            children: [(0, sb.jsx)("div", {
              className: "GreenvilleLevelUpRevealRays"
            }), (0, sb.jsx)("div", {
              className: "GreenvilleLevelUpRevealGlow"
            }), (0, sb.jsx)("div", {
              className: "GreenvilleLevelUpRevealSparks",
              children: uY.map(((bb, Lb) => (0, sb.jsx)("span", {
                style: bb
              }, Lb)))
            }), (0, sb.jsx)("div", {
              className: "GreenvilleLevelUpRevealIcon",
              children: Sb.map((bb => (0, sb.jsx)("div", {
                className: "GreenvilleLevelUpRevealItem",
                children: (0, sb.jsx)(kb.c, {
                  itemName: bb.item,
                  amount: 0
                })
              }, `${bb.level}|${bb.nameKey}`)))
            })]
          })
        }), (0, sb.jsxs)("div", {
          className: "GreenvilleLevelUpRevealText",
          children: ["levelUp" === Lb.kind && (0, sb.jsx)(WY, {
            levelUp: Lb
          }), "celebration" === Lb.kind && (0, sb.jsx)("span", {
            className: "GreenvilleLevelUpRevealName FullyFancyText",
            children: Yb(qY[Lb.celebration], {
              gold: (0, bL.i)(Lb.gold)
            })
          })]
        })]
      })
    }

    function WY(bb) {
      let {
        levelUp: {
          job: Lb,
          level: Qb,
          unlocks: Yb
        }
      } = bb;
      const {
        t: Vb
      } = (0, jb.F)(), Hb = Vb(`greenvilleGame:${Lb}`);
      return (0, sb.jsxs)(sb.Fragment, {
        children: [Yb.length > 0 && (0, sb.jsxs)(sb.Fragment, {
          children: [(0, sb.jsx)("span", {
            className: "GreenvilleLevelUpRevealHeading SmallTextBold",
            children: Vb("greenvilleGame:levelUpUnlockHeading", {
              job: Hb,
              level: 1 === Yb.length ? Yb[0].level : Qb
            })
          }), (0, sb.jsx)("span", {
            className: "GreenvilleLevelUpRevealNames",
            children: Yb.map((bb => (0, sb.jsx)("span", {
              className: "GreenvilleLevelUpRevealName FullyFancyText",
              children: Vb(bb.nameKey)
            }, `${bb.level}|${bb.nameKey}`)))
          })]
        }), 0 === Yb.length && (0, sb.jsxs)(sb.Fragment, {
          children: [(0, sb.jsx)("span", {
            className: "GreenvilleLevelUpRevealHeading SmallTextBold",
            children: Vb("greenvilleGame:levelUpHeading")
          }), (0, sb.jsx)("span", {
            className: "GreenvilleLevelUpRevealName FullyFancyText",
            children: Vb("greenvilleGame:jobLevel", {
              job: Hb,
              level: Qb
            })
          })]
        })]
      })
    }
    const DY = "greenvilleMarketView";

    function UY(bb) {
      return bb.map((bb => {
        let [Lb, Qb, Yb, Vb, Hb, Sb] = bb;
        return {
          key: `${Lb}|${Qb}|${Yb}|${Vb}|${Hb}`,
          icon: Lb,
          target: [Qb, Yb, Vb],
          item: Hb,
          label: Sb
        }
      }))
    }

    function ZY(bb, Lb) {
      return Lb > 0 ? bb + Lb : 0
    }
    class nY {
      constructor(bb) {
        this.YF = bb, this.view = null
      }
      getView() {
        return this.view
      }
      JF(bb) {
        const Lb = performance.now();
        switch (bb[0]) {
          case "hide":
            this.view = null;
            break;
          case "marketPick": {
            const [Qb, Yb, Vb, Hb, Sb, rb] = bb;
            this.view = {
              job: {
                kind: Qb,
                goods: Yb,
                shelves: Hb,
                speedyEndsAt: ZY(Lb, Sb),
                onTimeEndsAt: ZY(Lb, rb)
              },
              waypoints: UY(Vb)
            };
            break
          }
          case "marketStock": {
            const [Qb, Yb, Vb, Hb, Sb] = bb;
            this.view = {
              job: {
                kind: Qb,
                goods: Yb,
                shelves: [],
                speedyEndsAt: ZY(Lb, Hb),
                onTimeEndsAt: ZY(Lb, Sb)
              },
              waypoints: UY(Vb)
            };
            break
          }
          case "marketDeliver": {
            const [Qb, Yb, Vb, Hb, Sb, rb] = bb;
            this.view = {
              job: {
                kind: Qb,
                parcelsLeft: Yb,
                delivered: Vb,
                gold: Hb,
                endsAt: Lb + rb
              },
              waypoints: UY(Sb)
            };
            break
          }
        }
        this.YF(this.view)
      }
    }
    var vY = Qb(40198);
    const RY = [{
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

    function dY(bb) {
      var Lb;
      let {
        controller: Qb
      } = bb;
      (0, ab.h)(DY, null);
      const Yb = null === (Lb = Qb.getView()) || void 0 === Lb ? void 0 : Lb.job;
      return "marketDeliver" !== (null === Yb || void 0 === Yb ? void 0 : Yb.kind) ? null : (0, sb.jsx)(Tb.e, {
        placement: "topCentre",
        children: (0, sb.jsx)(bV, {
          endsAt: Yb.endsAt,
          delivered: Yb.delivered
        })
      })
    }

    function bV(bb) {
      let {
        endsAt: Lb,
        delivered: Qb
      } = bb;
      const {
        t: Yb
      } = (0, jb.F)(), Hb = (0, vY.h)(Lb), Sb = (0, Vb.useRef)(null), rb = (0, Vb.useRef)(null), fb = (0, Vb.useRef)({
        endsAt: Lb,
        delivered: Qb
      }), [mb, Fb] = (0, Vb.useState)(null);
      return (0, Vb.useLayoutEffect)((() => {
        const bb = Qb > fb.current.delivered ? Math.round((Lb - fb.current.endsAt) / 1e3) : 0;
        var Yb;
        (fb.current = {
          endsAt: Lb,
          delivered: Qb
        }, bb <= 0) || (Fb((Lb => {
          var Qb;
          return {
            seconds: bb,
            token: (null !== (Qb = null === Lb || void 0 === Lb ? void 0 : Lb.token) && void 0 !== Qb ? Qb : 0) + 1
          }
        })), (0, Ab.d)() || (null === (Yb = rb.current) || void 0 === Yb || Yb.cancel(), rb.current = Sb.current.animate(RY, {
          duration: 420,
          easing: "ease-out"
        })))
      }), [Lb, Qb]), (0, Vb.useEffect)((() => () => {
        var bb;
        null === (bb = rb.current) || void 0 === bb || bb.cancel()
      }), []), (0, sb.jsxs)("div", {
        className: Gb()("GreenvilleMarketCountdown Market", {
          Urgent: Hb < 10
        }),
        role: "timer",
        children: [(0, sb.jsx)("div", {
          ref: Sb,
          className: "GreenvilleMarketCountdownTime FullyFancyText",
          children: (0, vY.c)(Hb)
        }), null !== mb && (0, sb.jsx)("div", {
          className: "GreenvilleMarketCountdownAdded FullyFancyText",
          onAnimationEnd: () => {
            Fb(null)
          },
          children: Yb("greenvilleGame:marketCountdownAdded", {
            seconds: mb.seconds
          })
        }, mb.token)]
      })
    }

    function LV(bb) {
      var Lb;
      let {
        controller: Qb
      } = bb;
      (0, ab.h)(DY, null);
      const Yb = null === (Lb = Qb.getView()) || void 0 === Lb ? void 0 : Lb.job;
      return Yb ? (0, sb.jsxs)("div", {
        className: "GreenvilleTrackerCard",
        children: ["marketDeliver" === Yb.kind && (0, sb.jsx)(VV, {
          shift: Yb
        }), "marketDeliver" !== Yb.kind && (0, sb.jsx)(QV, {
          task: Yb
        })]
      }) : null
    }

    function QV(bb) {
      let {
        task: Lb
      } = bb;
      const {
        t: Qb
      } = (0, jb.F)(), Yb = "marketPick" === Lb.kind && Lb.goods.every((bb => {
        let [, Lb] = bb;
        return 0 === Lb
      }));
      return (0, sb.jsxs)(sb.Fragment, {
        children: [(0, sb.jsx)("strong", {
          className: "GreenvilleTrackerTitle",
          children: Qb("marketPick" === Lb.kind ? "greenvilleGame:marketPanelOrder" : "greenvilleGame:marketPanelCrate")
        }), (0, sb.jsx)("ul", {
          className: "GreenvilleTrackerRows",
          children: Lb.goods.map((bb => {
            let [Lb, Yb, Vb] = bb;
            return (0, sb.jsxs)("li", {
              className: Gb()("GreenvilleTrackerRow", {
                Done: 0 === Yb
              }),
              children: [(0, sb.jsx)("span", {
                className: "GreenvilleTrackerIcon",
                "aria-hidden": "true",
                children: (0, sb.jsx)(kb.c, {
                  itemName: Lb,
                  amount: 0
                })
              }), (0, sb.jsx)("span", {
                className: "GreenvilleTrackerLabel",
                children: (0, SY.g)(Qb, Lb)
              }), (0, sb.jsxs)("span", {
                className: "GreenvilleTrackerValue",
                children: [Vb - Yb, "/", Vb]
              })]
            }, Lb)
          }))
        }), Yb && (0, sb.jsx)("div", {
          className: "GreenvilleTrackerReady",
          role: "status",
          children: Qb("greenvilleGame:marketPanelReturn")
        }), (0, sb.jsx)(YV, {
          speedyEndsAt: Lb.speedyEndsAt,
          onTimeEndsAt: Lb.onTimeEndsAt
        })]
      })
    }

    function YV(bb) {
      let {
        speedyEndsAt: Lb,
        onTimeEndsAt: Qb
      } = bb;
      const {
        t: Yb
      } = (0, jb.F)(), Vb = (0, vY.h)(Lb), Hb = (0, vY.h)(Qb);
      return Vb > 0 ? (0, sb.jsx)("div", {
        className: "GreenvilleTrackerTip",
        children: Yb("greenvilleGame:marketPanelSpeedy", {
          seconds: Vb
        })
      }) : Hb > 0 ? (0, sb.jsx)("div", {
        className: "GreenvilleTrackerTip OnTime",
        children: Yb("greenvilleGame:marketPanelOnTime", {
          seconds: Hb
        })
      }) : null
    }

    function VV(bb) {
      let {
        shift: Lb
      } = bb;
      const {
        t: Qb
      } = (0, jb.F)();
      return (0, sb.jsxs)(sb.Fragment, {
        children: [(0, sb.jsx)("strong", {
          className: "GreenvilleTrackerTitle",
          children: Qb("greenvilleGame:marketPanelDeliveries")
        }), (0, sb.jsxs)("ul", {
          className: "GreenvilleTrackerRows",
          children: [(0, sb.jsxs)("li", {
            className: "GreenvilleTrackerRow",
            children: [(0, sb.jsx)("span", {
              className: "GreenvilleTrackerLabel",
              children: Qb("greenvilleGame:marketPanelParcels")
            }), (0, sb.jsx)("span", {
              className: "GreenvilleTrackerValue",
              children: Lb.parcelsLeft
            })]
          }), (0, sb.jsxs)("li", {
            className: "GreenvilleTrackerRow",
            children: [(0, sb.jsx)("span", {
              className: "GreenvilleTrackerLabel",
              children: Qb("greenvilleGame:marketPanelDelivered")
            }), (0, sb.jsx)("span", {
              className: "GreenvilleTrackerValue",
              children: Lb.delivered
            })]
          }), (0, sb.jsxs)("li", {
            className: "GreenvilleTrackerRow",
            children: [(0, sb.jsx)("span", {
              className: "GreenvilleTrackerLabel",
              children: Qb("greenvilleGame:marketPanelEarned")
            }), (0, sb.jsx)("span", {
              className: "GreenvilleTrackerIcon",
              "aria-hidden": "true",
              children: (0, sb.jsx)(kb.c, {
                itemName: "Gold Coin",
                amount: 0
              })
            }), (0, sb.jsx)("span", {
              className: "GreenvilleTrackerValue Gold",
              children: (0, bL.i)(Lb.gold)
            })]
          })]
        }), 0 === Lb.parcelsLeft && (0, sb.jsx)("div", {
          className: "GreenvilleTrackerReady",
          role: "status",
          children: Qb("greenvilleGame:marketPanelBackToBay")
        })]
      })
    }
    var HV = Qb(42140);
    const SV = [1, .8, .2],
      rV = .02,
      fV = [];
    class mV {
      constructor(bb, Lb) {
        this.api = bb, this.market = Lb, this.shelves = fV, this.goods = new Map
      }
      frame() {
        var bb;
        const Lb = null === (bb = this.market.getView()) || void 0 === bb ? void 0 : bb.job,
          Qb = "marketPick" === (null === Lb || void 0 === Lb ? void 0 : Lb.kind) ? Lb.shelves : fV;
        if (Qb !== this.shelves) {
          this.shelves = Qb;
          for (const [bb, Lb] of this.goods) {
            Qb.some((Lb => {
              let [Qb] = Lb;
              return Qb === bb
            })) || (this.disposeMeshes(Lb), this.goods.delete(bb))
          }
          for (const [bb, Lb] of Qb) this.goods.has(bb) || this.goods.set(bb, [this.buildMesh(Lb, !1), this.buildMesh(Lb, !0)])
        }
      }
      dispose() {
        for (const bb of this.goods.values()) this.disposeMeshes(bb);
        this.goods.clear(), this.shelves = fV
      }
      buildMesh(bb, Lb) {
        const Qb = [bb[0], bb[1], bb[2]],
          Yb = [],
          Vb = [];
        for (let Hb = 0; Hb < bb.length; Hb += 6) {
          const Sb = [bb[Hb] - Qb[0] - rV, bb[Hb + 1] - Qb[1] - rV, bb[Hb + 2] - Qb[2] - rV],
            rb = [bb[Hb + 3] - Qb[0] + rV, bb[Hb + 4] - Qb[1] + rV, bb[Hb + 5] - Qb[2] + rV],
            fb = [rb[0] - Sb[0], rb[1] - Sb[1], rb[2] - Sb[2]],
            mb = [(Sb[0] + rb[0]) / 2, (Sb[1] + rb[1]) / 2, (Sb[2] + rb[2]) / 2];
          Lb ? (0, HV.c)(Yb, Vb, mb, fb, .06) : (0, HV.h)(Yb, Vb, mb, fb)
        }
        return this.api.createGameMesh({
          positions: Yb,
          indices: Vb
        }, {
          rgb: SV,
          alpha: Lb ? .85 : .14
        }, Qb)
      }
      disposeMeshes(bb) {
        for (const Lb of bb) this.api.disposeGameMesh(Lb)
      }
    }
    const AV = {
        marketShelf: "cart-shopping",
        marketHouse: "house",
        marketDepot: "truck"
      },
      FV = {
        marketShelf: "shelf",
        marketHouse: "house",
        marketDepot: "plain"
      };

    function wV(bb) {
      let {
        market: Lb,
        markers: Qb
      } = bb;
      (0, ab.h)(DY, null);
      const Yb = Lb.getView();
      if (null === Yb || void 0 === Yb || !Yb.waypoints.length) return null;
      const {
        job: Vb,
        waypoints: Hb
      } = Yb, Sb = "marketDeliver" === Vb.kind ? [] : Vb.goods;
      return (0, sb.jsx)("div", {
        className: "GreenvilleMarketWaypoints",
        children: Hb.map((bb => {
          var Lb, Yb;
          return (0, sb.jsx)(XV, {
            waypoint: bb,
            left: null !== (Lb = null === (Yb = Sb.find((Lb => {
              let [Qb] = Lb;
              return Qb === bb.item
            }))) || void 0 === Yb ? void 0 : Yb[1]) && void 0 !== Lb ? Lb : null,
            bind: Qb.waypoints.bindMarker(bb.key)
          }, bb.key)
        }))
      })
    }

    function XV(bb) {
      let {
        waypoint: {
          icon: Lb,
          item: Qb,
          label: Yb
        },
        left: Vb,
        bind: Hb
      } = bb;
      return (0, sb.jsxs)(GV, {
        bind: Hb,
        look: FV[Lb],
        label: Yb,
        children: [null !== Qb && (0, sb.jsx)("span", {
          className: "GreenvilleMarketWaypointItem",
          children: (0, sb.jsx)(kb.c, {
            itemName: Qb,
            amount: 0
          })
        }), null !== Vb && (0, sb.jsxs)("span", {
          className: "GreenvilleMarketWaypointCount SmallTextBold",
          children: ["\xd7", Vb]
        }), null === Qb && (0, sb.jsx)(NL.b, {
          name: AV[Lb]
        })]
      })
    }

    function GV(bb) {
      let {
        bind: Lb,
        look: Qb,
        label: Yb,
        extra: Vb,
        children: Hb
      } = bb;
      return (0, sb.jsxs)("div", {
        ref: Lb,
        className: Gb()("GreenvilleMarketWaypoint", {
          House: "house" === Qb,
          Shelf: "shelf" === Qb
        }),
        children: ["house" === Qb && (0, sb.jsx)(TV, {}), (0, sb.jsx)("div", {
          className: "GreenvilleMarketWaypointBadge",
          children: Hb
        }), Vb, (0, sb.jsxs)("div", {
          className: "GreenvilleMarketWaypointLabels",
          children: [null !== Yb && (0, sb.jsx)("span", {
            className: "GreenvilleMarketWaypointLabel SmallTextBold",
            children: Yb
          }), (0, sb.jsx)("span", {
            className: "GreenvilleMarketWaypointDistance SmallTextBold"
          })]
        })]
      })
    }

    function TV() {
      const bb = (0, Vb.useRef)(null);
      return (0, qQ.e)(bb), (0, sb.jsx)("span", {
        ref: bb,
        className: "GreenvilleMarketWaypointPulse"
      })
    }
    const kV = {
      labels: "GreenvilleMarketWaypointLabels",
      distance: "GreenvilleMarketWaypointDistance"
    };
    class iV {
      constructor(bb) {
        this.market = bb, this.waypoints = new mb.b(kV, "greenvilleGame:marketDistance")
      }
      frame(bb, Lb) {
        this.waypoints.setRender(bb);
        const Qb = this.market.getView();
        if (Qb && this.waypoints.hasMarkers())
          for (const {
              key: Yb,
              icon: Vb,
              target: Hb
            }
            of Qb.waypoints) {
            const [bb, Sb, rb] = Hb;
            if (this.waypoints.update(Yb, bb, Sb + 1, rb, Lb), "marketShelf" === Vb && "marketPick" === Qb.job.kind) {
              const Qb = null !== Lb && Math.hypot(bb - Lb[0], rb - Lb[2]) < 6;
              this.waypoints.toggleClass(Yb, "Near", Qb)
            }
          }
      }
    }
    const aV = "greenvilleMapView",
      lV = {
        open: !1
      };
    class NV extends kL {
      constructor(bb, Lb, Qb) {
        super(lV, bb, Lb), this.nav = Qb, this.open = () => {
          this.show({
            open: !0
          })
        }
      }
      dropPresses() {}
      set(bb) {
        super.set(bb), this.nav.setFullMapOpen(bb.open)
      }
    }
    var sV = Qb(42309),
      xV = Qb(42297);
    const zV = {
      Street: "St",
      Avenue: "Ave",
      Road: "Rd",
      Lane: "Ln"
    };

    function PV(bb, Lb) {
      return Lb.map(((Lb, Qb) => {
        const Yb = Lb.lastIndexOf(" "),
          Vb = Lb.slice(Yb + 1);
        let Hb = zV[Vb];
        return void 0 === Hb && (console.warn(`Greenville street "${Lb}" has no suffix abbreviation`), Hb = Vb), {
          axis: bb,
          line: Qb,
          name: Lb,
          shortName: Lb.slice(0, Yb),
          suffix: Hb
        }
      }))
    }
    const gV = {
        eastWest: PV("eastWest", ["Hillcrest Road", "Oak Street", "Main Street", "Elm Street", "Harbour Road"]),
        northSouth: PV("northSouth", ["Willow Lane", "Birch Avenue", "Market Street", "Maple Avenue", "Station Road"])
      },
      JV = {
        kind: "outside"
      };

    function eV(bb, Lb, Qb) {
      return 100 * (bb + 1) + Lb + (Qb ? 1 : 0)
    }

    function KV(bb, Lb, Qb, Yb) {
      return {
        x0: NY + bb,
        z0: NY + Lb,
        x1: NY + bb + Qb - 1,
        z1: NY + Lb + Yb - 1
      }
    }
    let pV = null;

    function MV(bb, Lb, Qb, Yb) {
      if (Yb && "outside" !== Yb.kind) {
        const {
          box: Qb
        } = Yb;
        if (!PY(Qb, bb, Lb) && PY({
            x0: Qb.x0 - 2,
            z0: Qb.z0 - 2,
            x1: Qb.x1 + 2,
            z1: Qb.z1 + 2
          }, bb, Lb)) return Yb
      }
      return function(bb, Lb, Qb) {
        const {
          eastWest: Yb,
          northSouth: Vb
        } = gV;
        switch (bb.kind) {
          case "outside":
            return JV;
          case "street": {
            const Lb = bb.segment * xY + sY,
              Qb = bb.line * xY;
            return {
              kind: "street",
              box: "eastWest" === bb.axis ? KV(Lb, Qb, xY - sY, sY) : KV(Qb, Lb, sY, xY - sY),
              street: gV[bb.axis][bb.line],
              block: 100 * (bb.segment + 1)
            }
          }
          case "junction": {
            const Hb = KV(bb.column * xY, bb.row * xY, sY, sY),
              Sb = [Yb[bb.row], Vb[bb.column]],
              rb = "street" === (null === Qb || void 0 === Qb ? void 0 : Qb.kind) ? Qb.street : "junction" === (null === Qb || void 0 === Qb ? void 0 : Qb.kind) ? Qb.along : null,
              fb = rb && Sb.includes(rb) ? rb : Math.abs(Math.sin(Lb)) > Math.abs(Math.cos(Lb)) ? Sb[0] : Sb[1];
            return {
              kind: "junction",
              box: Hb,
              along: fb,
              cross: fb === Sb[0] ? Sb[1] : Sb[0]
            }
          }
          case "plot": {
            const Lb = bb.column * xY + sY + bb.dx * sY,
              Qb = bb.row * xY + sY + bb.dz * sY,
              Vb = 0 === bb.dz;
            return {
              kind: "plot",
              box: KV(Lb, Qb, sY, sY),
              plotId: (Hb = (NY + Lb) / sY, Sb = (NY + Qb) / sY, pV || (pV = new Map(KY().map(((bb, Lb) => {
                let {
                  chunk: Qb
                } = bb;
                return [`${Qb[0]},${Qb[2]}`, Lb + 1]
              })))), pV.get(`${Hb},${Sb}`)),
              number: eV(bb.column, 0 === bb.dx ? 30 : 70, Vb),
              street: Yb[Vb ? bb.row : bb.row + 1],
              neighbourhood: bb.neighbourhood
            }
          }
          case "tile": {
            const {
              column: Lb,
              row: Qb,
              district: Vb
            } = bb;
            return {
              kind: "tile",
              box: KV(Lb * xY + sY, Qb * xY + sY, xY - sY, xY - sY),
              district: Vb,
              number: eV(Lb, 50, !0),
              street: Yb[Qb]
            }
          }
        }
        var Hb, Sb
      }(function(bb, Lb) {
        const Qb = bb - NY,
          Yb = Lb - NY;
        if (Qb < 0 || Yb < 0 || Qb >= zY || Yb >= zY) return {
          kind: "outside"
        };
        const Vb = Math.floor(Qb / xY),
          Hb = Math.floor(Yb / xY),
          Sb = Qb - Vb * xY - sY,
          rb = Yb - Hb * xY - sY;
        if (Sb < 0 && rb < 0) return {
          kind: "junction",
          column: Vb,
          row: Hb
        };
        if (rb < 0) return {
          kind: "street",
          axis: "eastWest",
          line: Hb,
          segment: Vb
        };
        if (Sb < 0) return {
          kind: "street",
          axis: "northSouth",
          line: Vb,
          segment: Hb
        };
        const fb = gY[Hb][Vb];
        return "residential" === fb.kind ? {
          kind: "plot",
          column: Vb,
          row: Hb,
          dx: Math.floor(Sb / sY),
          dz: Math.floor(rb / sY),
          neighbourhood: fb.name
        } : {
          kind: "tile",
          column: Vb,
          row: Hb,
          district: fb.district
        }
      }(bb, Lb), Qb, Yb)
    }

    function oV(bb) {
      switch (bb.kind) {
        case "outside":
          return "outside";
        case "junction":
          return `junction|${bb.along.name}|${bb.cross.name}`;
        case "plot":
        case "tile":
          return `${bb.kind}|${bb.number}|${bb.street.name}`;
        case "street":
          return `street|${bb.block}|${bb.street.name}`
      }
    }
    const jV = iY.f.aF,
      IV = {
        origin: NY,
        size: zY,
        uQ: -2 * jV,
        cQ: 4 * jV
      },
      EV = new Set(["quarry", "industry"]);
    const OV = {
        origin: 1562 * jV,
        size: 13 * jV,
        uQ: 0,
        cQ: 5 * jV
      },
      BV = Qb.p + "static/media/greenvilleSewers.9ca15fd9e781052910dd.png";
    var hV = Qb(42211),
      tV = Qb(42301),
      CV = Qb(43274),
      qV = Qb(43268),
      uV = Qb(941);
    const cV = iY.f.aF;
    class yV {
      constructor(bb, Lb, Qb) {
        this.api = bb, this.map = Lb, this.canvas = document.createElement("canvas"), this.context = this.canvas.getContext("2d"), this.image = this.context.createImageData(cV, cV), this.columns = void 0, this.lowestLayer = void 0, this.layers = void 0, this.plots = void 0, this.baked = null, this.lG = !1, this.ids = new Uint16Array(cV * cV), this.tops = new Int32Array(cV * cV), this.edgeIds = new Uint16Array(cV), this.edgeTops = new Int32Array(cV), this.heights = void 0, this.versions = void 0, this.current = void 0, this.stale = void 0, this.painted = void 0, this.order = [], this.focus = {
          column: -1,
          row: -1
        }, this.colours = null, this.host = null, this.timer = null, this.cancelIdle = null, this.pass = bb => {
          this.cancelIdle = null;
          let Lb = !1;
          const Qb = performance.now();
          let Yb = !0;
          if (this.colours && this.host && this.host.clientWidth > 0)
            for (const Vb of this.order) {
              if (!this.readVersions(Vb)) continue;
              const Hb = !bb.didTimeout && bb.timeRemaining() < 2;
              if (!Yb && (Hb || performance.now() - Qb > 6)) {
                Lb = !0;
                break
              }
              Yb = !1, this.versions.set(this.current, Vb * this.layers), this.paint(Vb % this.columns, Math.floor(Vb / this.columns), this.colours.lookup, this.colours.drawn)
            }
          this.schedule(Lb ? 0 : 500)
        };
        const {
          origin: Yb,
          size: Vb,
          uQ: Hb,
          cQ: Sb
        } = Lb.area;
        this.columns = Vb / cV, this.lowestLayer = Hb / cV, this.layers = (Sb - Hb) / cV, this.plots = new Set(Qb.map((bb => {
          let {
            chunkX: Lb,
            chunkZ: Qb
          } = bb;
          return Qb * this.columns + Lb
        }))), this.heights = new Int32Array(Vb * Vb).fill(CV.f), this.versions = new Float64Array(this.columns * this.columns * this.layers).fill(NaN), this.current = new Float64Array(this.layers), this.stale = new Uint8Array(this.columns * this.columns), this.painted = new Uint8Array(this.columns * this.columns), this.canvas.width = Vb, this.canvas.height = Vb, this.canvas.className = "GreenvilleNavMapTerrain", 0 !== Qb.length ? (this.focusOn(Yb + Vb / 2, Yb + Vb / 2), Promise.all([(0, qV.e)(), this.drawBakedMap()]).then((bb => {
          let [Lb] = bb;
          this.colours = {
            lookup: Lb,
            drawn: Lb.getDrawnIds()
          }
        }), (bb => {
          console.error("Greenville map: block colours failed to load", bb)
        })), this.schedule(0)) : this.drawBakedMap()
      }
      mount(bb) {
        this.host = bb, null === bb || void 0 === bb || bb.replaceChildren(this.canvas)
      }
      focusOn(bb, Lb) {
        const {
          columns: Qb
        } = this, {
          origin: Yb
        } = this.map.area, Vb = Math.min(Qb - 1, Math.max(0, Math.floor((bb - Yb) / cV))), Hb = Math.min(Qb - 1, Math.max(0, Math.floor((Lb - Yb) / cV)));
        Vb === this.focus.column && Hb === this.focus.row || (this.focus = {
          column: Vb,
          row: Hb
        }, this.order = [...this.plots].sort(((bb, Lb) => Math.hypot(bb % Qb - Vb, Math.floor(bb / Qb) - Hb) - Math.hypot(Lb % Qb - Vb, Math.floor(Lb / Qb) - Hb))))
      }
      forget(bb, Lb) {
        const Qb = Lb * this.columns + bb;
        this.stale[Qb] = 1, this.versions.fill(NaN, Qb * this.layers, (Qb + 1) * this.layers)
      }
      dispose() {
        var bb, Lb;
        null !== this.timer && clearTimeout(this.timer), null === (bb = this.cancelIdle) || void 0 === bb || bb.call(this), this.host = null, this.lG = !0, null === (Lb = this.baked) || void 0 === Lb || Lb.close(), this.baked = null
      }
      async drawBakedMap() {
        try {
          const bb = await fetch(this.map.imageUrl);
          if (!bb.ok) throw new Error(`HTTP ${bb.status}`);
          const Lb = await createImageBitmap(await bb.blob(), {
            colorSpaceConversion: "none"
          });
          if (this.lG) return void Lb.close();
          this.baked = Lb, this.context.drawImage(Lb, 0, 0)
        } catch (bb) {
          console.error("Greenville map: the baked map failed to load", bb)
        }
      }
      schedule(bb) {
        this.timer = setTimeout((() => {
          this.timer = null, this.cancelIdle = (0, uV.c)(this.pass, {
            timeoutMs: 1e3
          })
        }), bb)
      }
      readVersions(bb) {
        const {
          origin: Lb
        } = this.map.area, Qb = Lb / cV + bb % this.columns, Yb = Lb / cV + Math.floor(bb / this.columns);
        let Vb = !1;
        for (let Sb = 0; Sb < this.layers; Sb++) {
          var Hb;
          const Lb = null !== (Hb = this.api.getChunkVersion(Qb, this.lowestLayer + Sb, Yb)) && void 0 !== Hb ? Hb : 0;
          this.current[Sb] = Lb, Vb ||= Lb !== this.versions[bb * this.layers + Sb]
        }
        return Vb
      }
      repaintIfPainted(bb, Lb) {
        const Qb = Lb * this.columns + bb;
        bb < this.columns && Lb < this.columns && 1 === this.painted[Qb] && this.versions.fill(NaN, Qb * this.layers, (Qb + 1) * this.layers)
      }
      storeHeights(bb, Lb) {
        const {
          size: Qb
        } = this.map.area;
        let Yb = !1,
          Vb = !1;
        for (let Hb = 0; Hb < this.ids.length; Hb++) {
          const Sb = Hb % cV,
            rb = Math.floor(Hb / cV),
            fb = (Lb * cV + rb) * Qb + bb * cV + Sb,
            mb = 0 === this.ids[Hb] ? CV.f : this.tops[Hb];
          this.heights[fb] !== mb && (Yb ||= Sb === cV - 1, Vb ||= rb === cV - 1, this.heights[fb] = mb)
        }
        Yb && this.repaintIfPainted(bb + 1, Lb), Vb && this.repaintIfPainted(bb, Lb + 1)
      }
      readEdgeHeights(bb, Lb, Qb, Yb, Vb) {
        const {
          origin: Hb,
          size: Sb,
          uQ: rb,
          cQ: fb
        } = this.map.area;
        this.api.readColumnTops(bb, Lb, Qb, Yb, rb, fb, Vb, this.edgeIds, this.edgeTops);
        const mb = Qb - bb;
        for (let Ab = 0; Ab < cV; Ab++) {
          const Qb = (Lb - Hb + Math.floor(Ab / mb)) * Sb + bb - Hb + Ab % mb;
          this.heights[Qb] = 0 === this.edgeIds[Ab] ? CV.f : this.edgeTops[Ab]
        }
      }
      paint(bb, Lb, Qb, Yb) {
        const {
          origin: Vb,
          size: Hb,
          uQ: Sb,
          cQ: rb
        } = this.map.area, fb = Lb * this.columns + bb, mb = 1 === this.stale[fb];
        this.stale[fb] = 0;
        const Ab = Vb + bb * cV,
          Fb = Vb + Lb * cV,
          wb = Hb - (bb + 1) * cV,
          {
            ids: Xb,
            tops: Gb,
            heights: Tb
          } = this;
        if (0 === this.current[0 - this.lowestLayer]) return void(mb && (this.context.clearRect(wb, Lb * cV, cV, cV), this.baked && this.context.drawImage(this.baked, wb, Lb * cV, cV, cV, wb, Lb * cV, cV, cV), Xb.fill(0), this.storeHeights(bb, Lb)));
        this.painted[fb] = 1, this.api.readColumnTops(Ab, Fb, Ab + cV, Fb + cV, Sb, rb, Yb, Xb, Gb), this.storeHeights(bb, Lb), this.plots.has(fb - 1) || this.readEdgeHeights(Ab - 1, Fb, Ab, Fb + cV, Yb), this.plots.has(fb - this.columns) || this.readEdgeHeights(Ab, Fb - 1, Ab + cV, Fb, Yb);
        const kb = this.image.data;
        for (let ib = 0; ib < cV; ib++)
          for (let Yb = 0; Yb < cV; Yb++) {
            const Vb = 4 * (ib * cV + cV - 1 - Yb),
              Sb = Xb[ib * cV + Yb];
            if (0 === Sb) {
              kb[Vb + 3] = 0;
              continue
            }
            const rb = bb * cV + Yb,
              fb = Lb * cV + ib;
            Qb.drawPixel(kb, Vb, Sb, Gb[ib * cV + Yb], Tb[(fb - 1) * Hb + rb], Tb[fb * Hb + rb - 1])
          }
        this.context.putImageData(this.image, wb, Lb * cV)
      }
    }
    const WV = 5 * Math.PI / 180,
      DV = {
        u: NaN,
        v: NaN,
        left: NaN,
        top: NaN,
        scale: NaN,
        heading: NaN
      };
    class UV {
      constructor(bb) {
        this.onTerrainHost = bb, this.terrainHost = null, this.IF = null, this.worldResize = null, this.worldPx = {
          width: 0,
          height: 0
        }, this.arrowTrack = null, this.arrow = null, this.written = {
          ...DV
        }, this.goalTrack = null, this.goal = null, this.mountTerrain = bb => {
          this.terrainHost = bb, this.onTerrainHost()
        }, this.mountWorld = bb => {
          var Lb;
          this.IF = bb, this.written = {
            ...DV
          }, null === (Lb = this.worldResize) || void 0 === Lb || Lb.disconnect(), this.worldResize = null, bb && (this.worldResize = new ResizeObserver((bb => {
            let [Lb] = bb;
            this.worldPx = {
              width: Lb.contentRect.width,
              height: Lb.contentRect.height
            }, this.written.scale = NaN
          })), this.worldResize.observe(bb))
        }, this.mountArrow = bb => {
          var Lb;
          this.arrowTrack = bb, this.arrow = null !== (Lb = null === bb || void 0 === bb ? void 0 : bb.querySelector(".GreenvilleNavArrow")) && void 0 !== Lb ? Lb : null, this.written = {
            ...DV
          }
        }, this.mountGoal = bb => {
          this.goalTrack = bb, bb && (bb.hidden = null === this.goal), this.written.left = NaN
        }
      }
      setGoal(bb) {
        this.goal = bb, this.goalTrack && (this.goalTrack.hidden = null === bb), this.written.left = NaN
      }
      write(bb, Lb, Qb, Yb, Vb, Hb, Sb) {
        const {
          IF: rb,
          arrowTrack: fb,
          arrow: mb,
          written: Ab
        } = this;
        if (!rb || !fb || !mb) return;
        const Fb = Math.abs(Math.atan2(Math.sin(Qb - Ab.heading), Math.cos(Qb - Ab.heading))),
          wb = Hb !== Ab.scale,
          {
            width: Xb,
            height: Gb
          } = this.worldPx,
          Tb = wb || !(Math.hypot((Yb - Ab.left) * Xb, (Vb - Ab.top) * Gb) < 1),
          kb = wb || !(Math.hypot(bb - Ab.u, Lb - Ab.v) * Math.min(Xb, Gb) * Hb < 1);
        Tb && (this.written.left = Yb, this.written.top = Vb, rb.style.transform = `translate(${100*Yb}%, ${100*Vb}%) scale(${Hb})`, this.writeGoal(Yb, Vb, Hb)), kb && (this.written.u = bb, this.written.v = Lb, fb.style.transform = `translate(${100*bb}%, ${100*Lb}%)`), (wb || Fb >= WV) && (mb.style.transform = `translate(-50%, -50%) scale(${1/Hb}) rotate(${180+180*Qb/Math.PI}deg)`, this.written.heading = Qb), wb && (rb.style.setProperty("--greenville-map-unzoom", String(1 / Hb)), rb.style.setProperty("--greenville-map-fade", String(Sb)), this.written.scale = Hb)
      }
      writeGoal(bb, Lb, Qb) {
        const {
          goal: Yb,
          goalTrack: Vb
        } = this;
        if (!Yb || !Vb) return;
        const Hb = bb + Yb[0] * Qb - .5,
          Sb = Lb + Yb[1] * Qb - .5,
          rb = Math.min(1, .4 / Math.max(Math.abs(Hb), Math.abs(Sb)));
        Vb.style.transform = `translate(${100*(.5+Hb*rb)}%, ${100*(.5+Sb*rb)}%)`
      }
    }
    const ZV = "greenvilleNavAddress",
      nV = "greenvilleNavPlots",
      vV = "greenvilleNavMarkers",
      RV = {
        kind: "outside"
      };
    class dV {
      constructor(bb, Lb, Qb, Yb) {
        this.map = bb, this.publishAddress = Lb, this.publishPlots = Qb, this.publishMarkers = Yb, this.address = RV, this.addressKey = oV(RV), this.block = {
          x: NaN,
          y: NaN,
          z: NaN
        }, this.inSewers = !1, this.plots = void 0, this.markers = [], this.terrain = null, this.minimap = void 0, this.homeGate = null, this.fullMap = void 0, this.fullMapOpen = !1, this.fullMapZoom = tV.g, this.zoom = 0, this.lastFrameMs = NaN, this.reducedMotion = null, this.logLocalScale = void 0, this.placeTerrain = () => {
          this.terrain.mount(this.fullMapOpen && this.fullMap.terrainHost ? this.fullMap.terrainHost : this.minimap.terrainHost)
        }, this.minimap = new UV(this.placeTerrain), this.fullMap = new UV(this.placeTerrain);
        const {
          origin: Vb,
          size: Hb
        } = bb.area;
        this.logLocalScale = Math.log(Hb / 80), this.plots = {
          plots: (bb.city ? KY() : []).map(((bb, Lb) => {
            let {
              chunk: Qb,
              facing: Yb
            } = bb;
            return {
              plotId: Lb + 1,
              chunkX: Qb[0] - Vb / iY.f.aF,
              chunkZ: Qb[2] - Vb / iY.f.aF,
              facing: Yb,
              state: "vacant",
              mine: !1
            }
          })),
          animate: !1
        }
      }
      start(bb) {
        this.terrain = new yV(bb, this.map, this.plots.plots)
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
      setGoal(bb) {
        const {
          origin: Lb,
          size: Qb
        } = this.map.area;
        this.minimap.setGoal(bb && [(Lb + Qb - bb.x) / Qb, (bb.z - Lb) / Qb])
      }
      JF(bb) {
        const Lb = [...this.plots.plots];
        for (const [Hb, Sb, rb] of "plotsAll" === bb[0] ? bb[1] : [bb[1]]) {
          const bb = Lb[Hb - 1];
          var Qb;
          if (bb.state === Sb && bb.mine === rb || (Lb[Hb - 1] = {
              ...bb,
              state: Sb,
              mine: rb
            }), bb.state !== Sb) null === (Qb = this.terrain) || void 0 === Qb || Qb.forget(bb.chunkX, bb.chunkZ)
        }
        this.plots = {
          plots: Lb,
          animate: "plotsOne" === bb[0]
        };
        const Yb = Lb.find((bb => bb.mine)),
          Vb = this.map.area.origin / iY.f.aF;
        this.homeGate = Yb ? function(bb, Lb, Qb) {
          const Yb = bb[0] * lY,
            Vb = bb[2] * lY,
            Hb = lY / 2 + .5;
          return "north" === Lb ? [Yb + Hb, Vb - Qb] : [Yb + lY - Hb, Vb + lY + Qb]
        }([Yb.chunkX + Vb, 0, Yb.chunkZ + Vb], Yb.facing, 1) : null, this.publishPlots(this.plots)
      }
      receiveMarkers(bb) {
        this.markers = bb.map((bb => {
          const [Lb, Qb] = [this.toMapUnits(bb[2]), this.toMapUnits(bb[3])];
          return "mapPlace" === bb[0] ? {
            kind: "place",
            place: bb[1],
            x: Lb,
            z: Qb
          } : {
            kind: "npc",
            face: null === bb[1] ? "npc" : `npc_${bb[1]}`,
            x: Lb,
            z: Qb
          }
        })), this.publishMarkers(this.markers)
      }
      setFullMapOpen(bb) {
        bb !== this.fullMapOpen && (this.fullMapOpen = bb, this.fullMapZoom = tV.g, this.placeTerrain())
      }
      setFullMapZoom(bb) {
        this.fullMapZoom = bb
      }
      frame(bb, Lb, Qb) {
        if (!Lb) return;
        const Yb = Math.floor(Lb[0]),
          Vb = Math.floor(Lb[1]),
          Hb = Math.floor(Lb[2]),
          {
            origin: Sb,
            size: rb
          } = this.map.area;
        if (Yb !== this.block.x || Vb !== this.block.y || Hb !== this.block.z) {
          Yb === this.block.x && Hb === this.block.z || (this.terrain.focusOn(Yb, Hb), this.address = MV(Yb, Hb, bb.cameraHeading, this.address)), this.block = {
            x: Yb,
            y: Vb,
            z: Hb
          };
          const Lb = this.map.city && (fb = this.address, mb = Vb, Ab = this.inSewers, !(mb >= (Ab ? -1 : -3)) && ("street" === fb.kind || "junction" === fb.kind || "tile" === fb.kind && !EV.has(fb.district))),
            Qb = oV(this.address);
          Qb === this.addressKey && Lb === this.inSewers || (this.addressKey = Qb, this.inSewers = Lb, this.publishAddress(this.address))
        }
        var fb, mb, Ab;
        const Fb = performance.now(),
          wb = function(bb, Lb, Qb, Yb) {
            return !bb || Yb || "tile" === Lb.kind && "quarry" === Lb.district ? 1 : Qb || "plot" !== Lb.kind && "tile" !== Lb.kind ? 0 : 1
          }(this.map.city, this.address, Qb, this.inSewers);
        if (this.zoom !== wb) {
          this.reducedMotion ??= window.matchMedia("(prefers-reduced-motion: reduce)");
          const bb = this.reducedMotion.matches ? 1 : 1 - Math.exp(-(Fb - this.lastFrameMs) / 150);
          this.zoom += (wb - this.zoom) * (Number.isNaN(bb) ? 1 : bb), Math.abs(wb - this.zoom) < .002 && (this.zoom = wb)
        }
        this.lastFrameMs = Fb;
        const Xb = (Sb + rb - Lb[0]) / rb,
          Gb = (Lb[2] - Sb) / rb,
          Tb = bb.cameraHeading;
        if (this.fullMapOpen) {
          const {
            zoom: bb,
            x: Lb,
            y: Qb
          } = this.fullMapZoom;
          this.fullMap.write(Xb, Gb, Tb, Lb, Qb, bb, 0)
        } else if (this.isMapShown()) {
          const bb = Math.exp(this.zoom * this.logLocalScale),
            Lb = Xb + (.5 - Xb) * this.zoom - Xb * bb,
            Qb = Gb + (.5 - Gb) * this.zoom - Gb * bb;
          this.minimap.write(Xb, Gb, Tb, Lb, Qb, bb, this.zoom)
        }
      }
      toMapUnits(bb) {
        return (bb - this.map.area.origin) / iY.f.aF
      }
    }
    const bH = zY / iY.f.aF,
      LH = `matrix(-1 0 0 1 ${bH} 0)`,
      QH = .08,
      YH = [{
        transform: "scaleY(0)"
      }, {
        transform: "scaleY(1)"
      }],
      VH = [{
        opacity: 1
      }, {
        opacity: 0
      }],
      HH = {
        quarry: pY.mining,
        industry: pY.demolition,
        market: pY.market,
        lumberMill: pY.woodcutting,
        farm: pY.farming,
        dealership: "Light Blue Car"
      },
      SH = {
        drillBay: pY.mining,
        vanBay: "Yellow Kart",
        carPickup: "Light Blue Car",
        demolitionPit: pY.demolition,
        farmField: pY.farming,
        woods: pY.woodcutting
      },
      rH = gY.flatMap(((bb, Lb) => bb.map(((bb, Qb) => ({
        tile: bb,
        x: 1 + 3 * Qb,
        z: 1 + 3 * Lb
      }))))),
      fH = rH.flatMap((bb => {
        let {
          tile: Lb,
          x: Qb,
          z: Yb
        } = bb;
        return "residential" === Lb.kind ? [] : [{
          tile: Lb,
          x: Qb,
          z: Yb
        }]
      })),
      mH = rH.flatMap((bb => {
        let {
          tile: Lb,
          x: Qb,
          z: Yb
        } = bb;
        return "residential" === Lb.kind ? [{
          name: Lb.name,
          x: Qb,
          z: Yb
        }] : []
      })),
      AH = [...gV.eastWest, ...gV.northSouth],
      FH = {
        "--greenville-sewers-fog": 32 / (2 * zY) * 100 + "%"
      },
      wH = {
        "--greenville-map-tile": 2 / bH * 100 + "cqw"
      };

    function XH(bb, Lb) {
      return {
        left: (bH - bb) / bH * 100 + "%",
        top: Lb / bH * 100 + "%"
      }
    }

    function GH(bb) {
      let {
        axis: Lb,
        line: Qb
      } = bb;
      const Yb = .3,
        Vb = 3 * Qb + Yb,
        Hb = bH - .6;
      return "eastWest" === Lb ? {
        x: Yb,
        y: Vb,
        width: Hb,
        height: .4
      } : {
        x: Vb,
        y: Yb,
        width: .4,
        height: Hb
      }
    }

    function TH(bb) {
      let {
        controller: Lb,
        full: Qb = !1
      } = bb;
      const Yb = Qb ? Lb.fullMap : Lb.minimap;
      (0, ab.h)(nV, null), (0, ab.h)(ZV, null);
      const Vb = Lb.isInSewers(),
        {
          plots: Hb,
          animate: Sb
        } = Lb.getPlots(),
        {
          city: rb
        } = Lb.map;
      return (0, sb.jsxs)("div", {
        className: Gb()("GreenvilleNavMap", {
          Full: Qb,
          Sewers: Vb
        }),
        style: Qb ? wH : void 0,
        children: [(0, sb.jsx)("div", {
          className: "GreenvilleNavMapWorld",
          ref: Yb.mountWorld,
          children: (0, sb.jsxs)("div", {
            className: "GreenvilleNavMapPlane",
            children: [rb && (0, sb.jsx)("svg", {
              className: "GreenvilleNavMapPlan",
              viewBox: `0 0 ${bH} ${bH}`,
              preserveAspectRatio: "none",
              shapeRendering: "crispEdges",
              children: (0, sb.jsxs)("g", {
                transform: LH,
                children: [(0, sb.jsx)("rect", {
                  className: "GreenvilleNavGround",
                  width: bH,
                  height: bH
                }), AH.map((bb => (0, sb.jsx)("rect", {
                  className: "GreenvilleNavRoad",
                  ...GH(bb)
                }, bb.name))), fH.map((bb => {
                  let {
                    tile: Lb,
                    x: Qb,
                    z: Yb
                  } = bb;
                  return (0, sb.jsx)("rect", {
                    className: "GreenvilleNavDistrict",
                    "data-district": Lb.district,
                    x: Qb,
                    y: Yb,
                    width: 2,
                    height: 2
                  }, Lb.district)
                })), Hb.map((bb => (0, sb.jsx)(aH, {
                  plot: bb,
                  animate: Sb
                }, bb.plotId)))]
              })
            }), (0, sb.jsx)("div", {
              className: "GreenvilleNavMapTerrainHost",
              ref: Yb.mountTerrain
            }), rb && (0, sb.jsxs)(sb.Fragment, {
              children: [(0, sb.jsx)("svg", {
                className: "GreenvilleNavMapLots",
                viewBox: `0 0 ${bH} ${bH}`,
                preserveAspectRatio: "none",
                children: (0, sb.jsx)("g", {
                  transform: LH,
                  children: Hb.map((bb => (0, sb.jsx)("rect", {
                    className: Gb()("GreenvilleNavLot", {
                      Vacant: "vacant" === bb.state,
                      Loading: "loading" === bb.state,
                      Mine: bb.mine
                    }),
                    x: bb.chunkX + QH,
                    y: bb.chunkZ + QH,
                    width: .84,
                    height: .84
                  }, bb.plotId)))
                })
              }), Vb && (0, sb.jsx)("img", {
                className: "GreenvilleNavSewers",
                src: BV,
                alt: "",
                draggable: !1
              }), fH.map((bb => {
                let {
                  tile: Lb,
                  x: Qb,
                  z: Yb
                } = bb;
                const Vb = HH[Lb.district];
                return Vb && (0, sb.jsx)("span", {
                  className: "GreenvilleNavPin GreenvilleNavLandmark",
                  style: XH(Qb + 1, Yb + 1),
                  children: (0, sb.jsx)(kb.c, {
                    itemName: Vb,
                    amount: 0
                  })
                }, Lb.district)
              })), Qb && (0, sb.jsx)(kH, {}), (0, sb.jsx)(iH, {
                controller: Lb
              })]
            }), (0, sb.jsxs)("div", {
              className: "GreenvilleNavArrowTrack",
              ref: Yb.mountArrow,
              children: [Vb && (0, sb.jsx)("div", {
                className: "GreenvilleNavSewersFog",
                style: FH
              }), (0, sb.jsx)("div", {
                className: "GreenvilleNavArrow",
                children: (0, sb.jsx)("svg", {
                  viewBox: "-1 -1 2 2",
                  children: (0, sb.jsx)("polygon", {
                    points: "0,-0.8 0.62,0.62 0,0.28 -0.62,0.62"
                  })
                })
              })]
            }), Hb.map((bb => bb.mine && (0, sb.jsx)("span", {
              className: "GreenvilleNavPin GreenvilleNavHome",
              style: XH(bb.chunkX + .5, bb.chunkZ + ("north" === bb.facing ? 0 : 1)),
              children: (0, sb.jsx)(NL.b, {
                name: "house"
              })
            }, bb.plotId)))]
          })
        }), !Qb && (0, sb.jsx)("div", {
          className: "GreenvilleNavGoalTrack",
          ref: Lb.minimap.mountGoal,
          children: (0, sb.jsx)("span", {
            className: "GreenvilleNavPin GreenvilleNavGoal",
            children: (0, sb.jsx)(NL.b, {
              name: "flag"
            })
          })
        })]
      })
    }

    function kH() {
      return (0, sb.jsxs)(sb.Fragment, {
        children: [fH.map((bb => {
          let {
            tile: Lb,
            x: Qb,
            z: Yb
          } = bb;
          return (0, sb.jsx)("span", {
            className: Gb()("GreenvilleNavPlaceName SmallTextBold", {
              UnderLandmark: Lb.district in HH
            }),
            style: XH(Qb + 1, Yb + 1),
            children: JY[Lb.district]
          }, Lb.district)
        })), mH.map((bb => {
          let {
            name: Lb,
            x: Qb,
            z: Yb
          } = bb;
          return (0, sb.jsx)("span", {
            className: "GreenvilleNavPlaceName Neighbourhood SmallTextLight",
            style: XH(Qb + 1, Yb + 1),
            children: Lb
          }, Lb)
        }))]
      })
    }

    function iH(bb) {
      let {
        controller: Lb
      } = bb;
      return (0, ab.h)(vV, null), (0, sb.jsx)(sb.Fragment, {
        children: Lb.getMarkers().map(((bb, Lb) => (0, sb.jsxs)("span", {
          className: "GreenvilleNavPin GreenvilleNavMarker",
          style: XH(bb.x, bb.z),
          children: ["npc" === bb.kind && (0, sb.jsx)(hV.e, {
            icon: bb.face
          }), "place" === bb.kind && (0, sb.jsx)(kb.c, {
            itemName: SH[bb.place],
            amount: 0
          })]
        }, Lb)))
      })
    }
    const aH = (0, Vb.memo)((function(bb) {
      let {
        plot: Lb,
        animate: Qb
      } = bb;
      const Yb = (0, Vb.useRef)(null),
        Hb = (0, Vb.useRef)(Lb.state),
        Sb = (0, Vb.useRef)(null);
      return (0, Vb.useLayoutEffect)((() => {
        var bb;
        const Vb = Hb.current;
        Hb.current = Lb.state, Vb !== Lb.state && (null === (bb = Sb.current) || void 0 === bb || bb.cancel(), Qb && !(0, Ab.d)() && ("built" === Lb.state ? Sb.current = Yb.current.animate(YH, {
          duration: 300,
          easing: "ease-out"
        }) : "vacant" === Lb.state && (Sb.current = Yb.current.animate(VH, {
          duration: 400,
          easing: "ease-in"
        }))))
      }), [Lb.state]), (0, Vb.useEffect)((() => () => {
        var bb;
        null === (bb = Sb.current) || void 0 === bb || bb.cancel()
      }), []), (0, sb.jsxs)(sb.Fragment, {
        children: [(0, sb.jsx)("rect", {
          className: "GreenvilleNavPlotGrass",
          x: Lb.chunkX + QH,
          y: Lb.chunkZ + QH,
          width: .84,
          height: .84
        }), (0, sb.jsx)("rect", {
          ref: Yb,
          className: Gb()("GreenvilleNavPlotRoof", {
            Loading: "loading" === Lb.state,
            Built: "built" === Lb.state,
            Mine: Lb.mine
          }),
          x: Lb.chunkX + QH,
          y: Lb.chunkZ + QH,
          width: .84,
          height: .84
        })]
      })
    }));

    function lH(bb) {
      let {
        controller: Lb,
        nav: Qb
      } = bb;
      const Yb = (0, ab.h)(aV, Lb.getView()),
        {
          t: Hb
        } = (0, jb.F)(),
        Sb = (0, Vb.useRef)(null);
      return (0, sb.jsx)(KL, {
        open: Yb.open,
        onDismiss: Lb.dismiss,
        title: Hb("greenvilleGame:map"),
        className: "GreenvilleMapBoard",
        children: (0, sb.jsxs)("div", {
          ref: Sb,
          className: "GreenvilleMapFrame",
          children: [(0, sb.jsx)(TH, {
            controller: Qb,
            full: !0
          }), (0, sb.jsx)(NH, {
            frame: Sb,
            nav: Qb
          })]
        })
      })
    }

    function NH(bb) {
      let {
        frame: Lb,
        nav: Qb
      } = bb;
      const {
        t: Yb
      } = (0, jb.F)(), Hb = (0, xV.e)(Lb, !0, "", 1);
      return (0, Vb.useEffect)((() => {
        Qb.setFullMapZoom(Hb.view)
      }), [Qb, Hb.view]), (0, sb.jsx)(sV.b, {
        zoom: Hb,
        zoomInLabel: Yb("greenvilleGame:mapZoomIn"),
        zoomOutLabel: Yb("greenvilleGame:mapZoomOut")
      })
    }
    var sH = Qb(1845);

    function xH(bb) {
      let {
        controller: Lb,
        onOpen: Qb
      } = bb;
      const [Yb, Hb] = (0, Vb.useState)((() => Lb.isMapShown()));
      (0, ab.d)(ZV, (() => {
        Hb(Lb.isMapShown())
      }));
      const Sb = (0, ib.e)(),
        {
          isTouchScreen: rb
        } = (0, Mb.m)(["isTouchScreen"]),
        {
          t: fb
        } = (0, jb.F)(),
        [mb, Ab] = (0, Vb.useState)(null);
      return function(bb) {
        (0, Vb.useLayoutEffect)((() => {
          if (!bb) return;
          const Lb = bb.closest(".GreenvilleHudColumnStack"),
            Qb = new ResizeObserver((() => {
              bb.offsetWidth > 0 && Lb.style.setProperty("--greenville-map-width", `${bb.offsetWidth}px`)
            }));
          return Qb.observe(bb), () => {
            Qb.disconnect()
          }
        }), [bb])
      }(mb), (0, sb.jsx)("div", {
        className: Gb()("GreenvilleNavRoom", {
          Hidden: Sb || !Yb
        }),
        children: (0, sb.jsxs)("button", {
          ref: Ab,
          type: "button",
          className: "GreenvilleNav",
          "aria-label": fb("greenvilleGame:map"),
          ...(0, sH.f)(Qb, "pointerup"),
          onMouseDown: bb => {
            bb.preventDefault()
          },
          children: [(0, sb.jsx)(TH, {
            controller: Lb
          }), (0, sb.jsxs)("span", {
            className: "GreenvilleNavOpenHint",
            children: [rb && (0, sb.jsx)(NL.b, {
              name: "expand",
              className: "GreenvilleNavExpandIcon"
            }), !rb && (0, sb.jsx)(ob.b, {
              noaAction: "OpenTasksAndLeaderboard",
              padHidesKey: !0
            })]
          })]
        })
      })
    }
    const zH = Qb.p + "static/media/greenvilleCity.eadd76d06b8dfb594e19.png",
      PH = Qb.p + "static/media/greenvilleGrove.71253c8c4ae6c9cacba5.png",
      gH = {
        area: IV,
        imageUrl: zH,
        city: !0
      },
      JH = {
        area: OV,
        imageUrl: PH,
        city: !1
      };

    function eH(bb) {
      return bb >= 75 ? "face-smile" : bb >= 50 ? "face-diagonal-mouth" : bb >= 25 ? "face-worried" : "face-dizzy"
    }

    function KH(bb) {
      const Lb = Math.round(bb);
      return `${Lb>0?"+":""}${Lb}%`
    }

    function pH(bb) {
      let {
        controller: Lb
      } = bb;
      (0, ab.h)(mY, null);
      const Qb = Lb.getMood();
      return Qb ? (0, sb.jsx)(Tb.e, {
        placement: "statBars",
        children: (0, sb.jsx)(MH, {
          mood: Qb
        })
      }) : null
    }

    function MH(bb) {
      let {
        mood: Lb
      } = bb;
      const {
        t: Qb
      } = (0, jb.F)(), Yb = function(bb) {
        const [, Lb] = (0, Vb.useState)(0);
        return (0, Vb.useEffect)((() => {
          const Qb = bb - performance.now();
          if (Qb <= 0) return;
          const Yb = window.setTimeout((() => {
            Lb((bb => bb + 1))
          }), Qb);
          return () => {
            window.clearTimeout(Yb)
          }
        }), [bb]), bb > performance.now()
      }(Lb.restedEndsAt), {
        energy: Hb,
        breakEvenEnergy: Sb,
        luckPercent: rb
      } = Lb, fb = null !== rb && void 0 !== rb ? rb : Lb.earningsPercent;
      return (0, sb.jsxs)("div", {
        className: Gb()("GreenvilleMoodChip", {
          Exhausted: Hb < 25,
          Rested: Yb,
          Tired: !Yb && Hb < Sb && Hb >= 25,
          Drained: !Yb && Hb < 25
        }),
        role: "img",
        "aria-label": Qb("greenvilleGame:moodEnergyLabel", {
          energy: Math.round(Hb)
        }),
        children: [(0, sb.jsx)(NL.b, {
          name: eH(Hb),
          className: "GreenvilleMoodChipFace"
        }), Yb && (0, sb.jsx)("span", {
          className: "GreenvilleMoodChipZz",
          children: Qb("greenvilleGame:moodRestedGlyph")
        }), (0, sb.jsxs)("div", {
          className: "GreenvilleMoodChipMeter",
          style: {
            "--greenville-break-even": `${Sb}%`
          },
          children: [(0, sb.jsx)("div", {
            className: "GreenvilleMoodChipBar",
            children: (0, sb.jsx)("div", {
              className: "GreenvilleMoodChipFill",
              style: {
                transform: `scaleX(${Math.min(100,Math.max(0,Hb))/100})`
              }
            })
          }), (0, sb.jsx)("div", {
            className: "GreenvilleMoodChipTick"
          })]
        }), null === rb && (0, sb.jsx)("span", {
          className: "GreenvilleMoodChipCoin",
          "aria-hidden": "true",
          children: (0, sb.jsx)(kb.c, {
            itemName: "Gold Coin",
            amount: 0
          })
        }), (0, sb.jsxs)("span", {
          className: Gb()("GreenvilleMoodChipEarnings", {
            Positive: Math.round(fb) > 0,
            Negative: Math.round(fb) < 0
          }),
          children: [null !== rb && (0, sb.jsx)("span", {
            className: "GreenvilleMoodChipLuck",
            children: Qb("greenvilleGame:luck")
          }), KH(fb)]
        }), Lb.adBoosted && (0, sb.jsx)("span", {
          className: "GreenvilleMoodChipBoost",
          children: (0, sb.jsx)(NL.b, {
            name: "bolt"
          })
        })]
      })
    }

    function oH(bb) {
      let {
        controller: Lb
      } = bb;
      (0, ab.h)(fY, null);
      const Qb = Lb.getPlace();
      return "hudHome" !== (null === Qb || void 0 === Qb ? void 0 : Qb.kind) || null === Qb.runStartedAt ? null : (0, sb.jsx)(Tb.e, {
        placement: "topCentre",
        children: (0, sb.jsx)(jH, {
          startedAt: Qb.runStartedAt
        })
      })
    }

    function jH(bb) {
      let {
        startedAt: Lb
      } = bb;
      const Qb = Math.max(0, Math.floor(-(0, vY.g)(Lb)));
      return (0, sb.jsx)("div", {
        className: "GreenvilleMarketCountdown",
        role: "timer",
        children: (0, sb.jsxs)("div", {
          className: "GreenvilleMarketCountdownTime FullyFancyText",
          children: [Math.floor(Qb / 60), ":", String(Qb % 60).padStart(2, "0")]
        })
      })
    }
    const IH = "greenvilleSmugglerView",
      EH = {
        open: !1,
        deals: [],
        soldOutSlots: [],
        selected: 0,
        rotatesAtMs: 0,
        statusKey: null,
        boughtSlot: null
      };
    class OH extends kL {
      constructor(bb, Lb, Qb, Yb) {
        super(EH, bb, Lb), this.onBought = Yb, this.purchases = void 0, this.day = 0, this.select = bb => {
          this.set({
            ...this.getView(),
            selected: bb
          })
        }, this.buy = bb => {
          const Lb = this.getView();
          Lb.open && this.purchases.sF() && !Lb.soldOutSlots.includes(bb) && this.purchases.push([this.day, bb])
        }, this.purchases = new GL(((bb, Lb) => {
          let [Yb, Vb] = bb;
          Qb(Yb, Vb, Lb)
        }), (() => {}))
      }
      JF(bb) {
        if ("close" === bb[0]) return void this.close();
        const [Lb, Qb, Yb, Vb, Hb, Sb] = bb;
        null !== Sb && this.purchases.takeAnswer(Sb[0]);
        const rb = this.getView();
        if ("update" === Lb && !rb.open) return;
        this.day = Qb;
        const fb = Yb.findIndex(((bb, Lb) => !Hb.includes(Lb)));
        let mb = "update" === Lb ? rb : EH;
        if (null !== Sb) {
          const [, bb, Lb] = Sb;
          mb = {
            statusKey: null === bb ? Lb : "greenvilleGame:smugglerBought",
            boughtSlot: bb
          }
        }
        const Ab = {
          open: !0,
          deals: Yb,
          soldOutSlots: Hb,
          selected: rb.open ? rb.selected : Math.max(0, fb),
          rotatesAtMs: Date.now() + Vb,
          statusKey: mb.statusKey,
          boughtSlot: mb.boughtSlot
        };
        "open" === Lb ? this.show(Ab) : this.set(Ab), null !== Sb && null !== Sb[1] && this.onBought()
      }
      dropPresses() {
        this.purchases.clear()
      }
    }
    var BH = Qb(42323);
    const hH = {
      rotatesSoon: "greenvilleGame:smugglerRotatesSoon",
      rotatesMinutes: "greenvilleGame:smugglerRotatesMinutes",
      rotatesHours: "greenvilleGame:smugglerRotatesHours"
    };

    function tH(bb) {
      let {
        deal: Lb
      } = bb;
      const {
        t: Qb
      } = (0, jb.F)(), [Yb, Vb] = Lb;
      return (0, sb.jsxs)(sb.Fragment, {
        children: [(0, sb.jsx)(JL, {
          item: Yb
        }), Vb > 1 && ` ${Qb("greenvilleGame:smugglerAmount",{amount:Vb})}`]
      })
    }

    function CH(bb, Lb) {
      return bb.boughtSlot === Lb ? "bought" : bb.soldOutSlots.includes(Lb) ? "soldOut" : "forSale"
    }

    function qH(bb) {
      let [, , Lb, Qb] = bb;
      return Lb < Qb
    }

    function uH(bb) {
      let {
        state: Lb,
        deal: Qb
      } = bb;
      const {
        t: Yb
      } = (0, jb.F)();
      return (0, sb.jsxs)(sb.Fragment, {
        children: ["bought" === Lb && (0, sb.jsx)("span", {
          className: "GreenvilleBoardBadge",
          children: Yb("greenvilleGame:smugglerJustBought")
        }), "soldOut" === Lb && (0, sb.jsx)("span", {
          className: "GreenvilleBoardBadge Muted",
          children: Yb("greenvilleGame:smugglerSoldOut")
        }), "forSale" === Lb && qH(Qb) && (0, sb.jsxs)("span", {
          className: "GreenvilleBoardBadge",
          children: [(0, sb.jsx)(NL.b, {
            name: "cloud-fog"
          }), Yb("greenvilleGame:smugglerFogSale")]
        })]
      })
    }
    const cH = {
      forSale: "greenvilleGame:smugglerBuy",
      bought: "greenvilleGame:smugglerJustBought",
      soldOut: "greenvilleGame:smugglerSoldOut"
    };

    function yH(bb) {
      let {
        view: Lb,
        gold: Qb,
        controller: Yb
      } = bb;
      const {
        t: Vb
      } = (0, jb.F)(), Hb = Lb.selected, Sb = Lb.deals[Hb], [rb, , fb, mb] = Sb, Ab = CH(Lb, Hb), Fb = fb > Qb;
      return (0, sb.jsxs)(jL, {
        icon: (0, sb.jsx)(eL, {
          item: rb
        }),
        name: (0, sb.jsx)(tH, {
          deal: Sb
        }),
        badges: (0, sb.jsx)(uH, {
          state: Ab,
          deal: Sb
        }),
        children: [(0, sb.jsx)("dl", {
          className: "GreenvilleBoardFacts",
          children: (0, sb.jsxs)("div", {
            children: [(0, sb.jsx)("dt", {
              children: Vb("greenvilleGame:smugglerPrice")
            }), (0, sb.jsx)("dd", {
              children: (0, sb.jsx)(LQ, {
                amount: fb,
                fullAmount: "forSale" === Ab ? mb : fb,
                zA: "forSale" === Ab ? Qb : void 0
              })
            })]
          })
        }), (0, sb.jsxs)("div", {
          className: "GreenvilleBoardActions",
          children: ["forSale" === Ab && Fb && (0, sb.jsx)("span", {
            className: "GreenvilleBoardHint",
            children: Vb("greenvilleGame:smugglerRefusedMissingGold")
          }), (0, sb.jsx)(sL.m, {
            disabled: "forSale" !== Ab || Fb,
            onClick: () => {
              Yb.buy(Hb)
            },
            children: Vb(cH[Ab])
          })]
        })]
      })
    }

    function WH(bb) {
      var Lb;
      let {
        controller: Qb
      } = bb;
      const Yb = (0, ab.h)(IH, Qb.getView()),
        Vb = HL(),
        {
          t: Hb
        } = (0, jb.F)(),
        Sb = (0, BH.b)(hH, Yb.rotatesAtMs, Yb.open);
      return 0 === Yb.deals.length ? null : (0, sb.jsxs)(KL, {
        open: Yb.open,
        onDismiss: Qb.dismiss,
        title: Hb("greenvilleGame:smugglerTitle"),
        className: "GreenvilleSmugglerBoard",
        headerExtra: (0, sb.jsx)(YQ, {
          children: (0, sb.jsx)("span", {
            className: "GreenvilleBoardLevel",
            children: Sb
          })
        }),
        status: {
          speaker: Hb("greenvilleGame:smugglerName"),
          line: Hb(null !== (Lb = Yb.statusKey) && void 0 !== Lb ? Lb : "greenvilleGame:smugglerIntro")
        },
        children: [(0, sb.jsx)(ML, {
          roomy: !0,
          children: Yb.deals.map(((bb, Lb) => {
            const [Hb, , Sb] = bb, rb = CH(Yb, Lb);
            return (0, sb.jsxs)(oL, {
              icon: (0, sb.jsx)(eL, {
                item: Hb
              }),
              name: (0, sb.jsx)(tH, {
                deal: bb
              }),
              selected: Lb === Yb.selected,
              locked: "soldOut" === rb,
              className: Gb()("GreenvilleSmugglerPocket", {
                Bought: "bought" === rb
              }),
              onSelect: () => {
                Qb.select(Lb)
              },
              children: [(0, sb.jsx)(uH, {
                state: rb,
                deal: bb
              }), (0, sb.jsx)(LQ, {
                amount: Sb,
                zA: "forSale" === rb ? Vb : void 0,
                inTile: !0
              })]
            }, Lb)
          }))
        }), (0, sb.jsx)(yH, {
          view: Yb,
          gold: Vb,
          controller: Qb
        })]
      })
    }
    var DH = Qb(37009);
    const UH = [{
        transform: "translateY(100%)",
        opacity: 0
      }, {
        transform: "translateY(0)",
        opacity: 1
      }],
      ZH = [{
        transform: "translateY(-100%)",
        opacity: 0
      }, {
        transform: "translateY(0)",
        opacity: 1
      }];

    function nH(bb) {
      return bb ? `${bb.number}|${bb.street.name}` : ""
    }

    function vH(bb) {
      let {
        address: Lb,
        large: Qb,
        rootRef: Yb
      } = bb;
      const Hb = function(bb) {
          switch (bb.kind) {
            case "junction":
              return [{
                street: bb.along,
                number: null
              }, {
                street: bb.cross,
                number: null
              }];
            case "plot":
            case "tile":
              return [{
                street: bb.street,
                number: bb.number
              }, null];
            case "street":
              return [{
                street: bb.street,
                number: bb.block
              }, null]
          }
        }(Lb),
        Sb = Qb && "plot" === Lb.kind ? Lb.neighbourhood : null,
        rb = (0, Vb.useRef)(null),
        fb = (0, Vb.useRef)(null),
        mb = (0, Vb.useRef)(Hb),
        Fb = (0, Vb.useRef)({
          large: Qb,
          top: 0,
          height: 0
        }),
        wb = (0, Vb.useRef)([]),
        Xb = (0, Vb.useRef)(null);
      (0, Vb.useLayoutEffect)((() => {
        const bb = mb.current;
        if (mb.current = Hb, (0, Ab.d)()) return;
        const Lb = [];
        if (nH(bb[0]) !== nH(Hb[0]) && Lb.push(rb.current.animate(UH, {
            duration: 180,
            easing: "ease-out"
          })), Hb[1] && !bb[1] && Lb.push(fb.current.animate(ZH, {
            duration: 220,
            easing: "ease-out"
          })), Lb.length > 0) {
          for (const bb of wb.current) bb.cancel();
          wb.current = Lb
        }
      }), [nH(Hb[0]), nH(Hb[1])]), (0, Vb.useLayoutEffect)((() => {
        var bb;
        const Lb = Yb.current,
          Vb = Fb.current;
        Fb.current = {
          large: Qb,
          top: Lb.offsetTop,
          height: Lb.offsetHeight
        }, Vb.large === Qb || 0 === Vb.height || 0 === Lb.offsetHeight || (0, Ab.d)() || (null === (bb = Xb.current) || void 0 === bb || bb.cancel(), Xb.current = Lb.animate([{
          transform: `translateY(${Vb.top-Lb.offsetTop}px) scale(${Vb.height/Lb.offsetHeight})`
        }, {
          transform: "none"
        }], {
          duration: 260,
          easing: "ease-out"
        }))
      }), [Qb, Sb, nH(Hb[0]), nH(Hb[1])]), (0, Vb.useEffect)((() => {
        const bb = Yb.current,
          Lb = new ResizeObserver((() => {
            Fb.current = {
              ...Fb.current,
              top: bb.offsetTop,
              height: bb.offsetHeight
            }
          }));
        return Lb.observe(bb.parentElement), () => {
          var bb;
          Lb.disconnect();
          for (const Lb of wb.current) Lb.cancel();
          null === (bb = Xb.current) || void 0 === bb || bb.cancel()
        }
      }), [Yb]);
      const [Tb, kb] = Hb;
      return (0, sb.jsxs)("div", {
        ref: Yb,
        className: Gb()("GreenvilleNavSign", {
          Large: Qb
        }),
        children: [(0, sb.jsxs)("div", {
          className: "GreenvilleNavBlade",
          children: [null !== Sb && (0, sb.jsx)("span", {
            className: "GreenvilleNavHeader",
            children: Sb
          }), (0, sb.jsx)(RH, {
            blade: Tb,
            textRef: rb
          })]
        }), kb && (0, sb.jsx)("div", {
          ref: fb,
          className: "GreenvilleNavBlade",
          children: (0, sb.jsx)(RH, {
            blade: kb
          })
        })]
      })
    }

    function RH(bb) {
      let {
        blade: Lb,
        textRef: Qb
      } = bb;
      return (0, sb.jsxs)("span", {
        ref: Qb,
        className: "GreenvilleNavBladeText",
        children: [null !== Lb.number && (0, sb.jsx)("span", {
          className: "GreenvilleNavNumber",
          children: Lb.number
        }), (0, sb.jsxs)("span", {
          className: "GreenvilleNavStreet",
          children: [Lb.street.shortName, " ", (0, sb.jsx)("span", {
            className: "GreenvilleNavSuffix",
            children: Lb.street.suffix
          })]
        })]
      })
    }
    const dH = "4rem",
      bS = `translateY(${dH}) scale(1.4)`,
      LS = [{
        transform: bS,
        opacity: 0
      }, {
        transform: bS,
        opacity: 1,
        offset: .12
      }, {
        transform: bS,
        opacity: 1,
        offset: .7,
        easing: "ease-in-out"
      }, {
        transform: "none",
        opacity: 1
      }],
      QS = [{
        opacity: 0
      }, {
        opacity: 1
      }];

    function YS(bb) {
      var Lb;
      let {
        controller: Qb,
        nav: Yb
      } = bb;
      (0, ab.h)(fY, null), (0, ab.h)(ZV, null);
      const {
        t: Hb
      } = (0, jb.F)(), Sb = (0, ib.e)(), rb = (0, Vb.useRef)(null), fb = (0, Vb.useRef)(null), mb = (0, Vb.useRef)(null), Fb = (0, Vb.useRef)(null), wb = (0, Vb.useRef)(null), Xb = (0, Vb.useRef)(null), Gb = (0, bQ.g)("hiddenPlayerNames"), [kb, lb] = (0, Vb.useState)(null), {
        top: Nb,
        bottom: xb,
        belowToasts: zb
      } = (0, DH.m)(kb, kb, !1, !0), Pb = Qb.getPlace(), gb = Yb.getAddress(), Jb = Yb.isInSewers(), eb = Pb && function(bb, Lb, Qb, Yb, Vb) {
        if (Yb) return {
          key: "sewers",
          name: bb("greenvilleGame:placeSewers"),
          eyebrow: null
        };
        switch (Lb.kind) {
          case "hudTown":
            return "city" !== Lb.place ? {
              key: Lb.place,
              name: bb(`greenvilleGame:${Lb.place}`),
              eyebrow: null
            } : "tile" === Qb.kind ? {
              key: `place|${JY[Qb.district]}`,
              name: JY[Qb.district],
              eyebrow: null
            } : "outside" === Qb.kind ? {
              key: "city|outside",
              name: bb("greenvilleGame:placeGreenville"),
              eyebrow: null
            } : null;
          case "hudJob": {
            const Qb = oY(bb, Lb.place);
            return {
              key: `place|${Qb}`,
              name: Qb,
              eyebrow: null
            }
          }
          case "hudHome": {
            const Qb = Lb.isOwner ? bb("greenvilleGame:placeYourHouse") : bb("greenvilleGame:homePlayersHouse", {
                player: (0, kY.g)(Lb.ownerName, Vb)
              }),
              Yb = `home|${Lb.ownerName}|${Lb.houseName}`;
            return null === Lb.houseName ? {
              key: Yb,
              name: Qb,
              eyebrow: null
            } : {
              key: Yb,
              name: Lb.houseName,
              eyebrow: Qb
            }
          }
          case "hudSpleef":
            return {
              key: "spleef", name: bb("greenvilleGame:placeSpleef"), eyebrow: null
            }
        }
      }(Hb, Pb, gb, Jb, Gb), Kb = eb ? eb.key : null;
      (0, Vb.useLayoutEffect)((() => {
        var bb, Lb, Qb, Yb;
        if (null === Kb) return null === (Qb = Fb.current) || void 0 === Qb || Qb.cancel(), void(null === (Yb = wb.current) || void 0 === Yb || Yb.cancel());
        if (rb.current === Kb) return;
        if (rb.current = Kb, Sb) return;
        const Vb = (0, Ab.d)();
        null === (bb = Fb.current) || void 0 === bb || bb.cancel(), Fb.current = fb.current.animate(Vb ? QS : LS, {
          duration: Vb ? 400 : 2200
        }), null === (Lb = wb.current) || void 0 === Lb || Lb.cancel(), !Vb && mb.current && (wb.current = mb.current.animate(function(bb) {
          const Lb = `0 calc(${dH} + ${(1.4-1)*bb}px)`;
          return [{
            translate: "0 0",
            easing: "ease-out"
          }, {
            translate: Lb,
            offset: .12
          }, {
            translate: Lb,
            offset: .7,
            easing: "ease-in-out"
          }, {
            translate: "0 0"
          }]
        }(fb.current.offsetHeight), {
          duration: 2200
        }))
      }), [Kb]), (0, Vb.useLayoutEffect)((() => () => {
        var bb, Lb;
        null === (bb = Fb.current) || void 0 === bb || bb.cancel(), null === (Lb = wb.current) || void 0 === Lb || Lb.cancel(), Tb.r.set(null)
      }), []);
      const pb = kb && xb;
      if ((0, Vb.useLayoutEffect)((() => {
          Tb.r.set(pb)
        }), [pb]), !Pb) return null;
      let Mb = "outside" === gb.kind || Jb ? null : gb;
      return !eb || "plot" !== gb.kind && "tile" !== gb.kind ? eb && Mb && (null === (Lb = Xb.current) || void 0 === Lb ? void 0 : Lb.key) === eb.key && (Mb = Xb.current.address) : Xb.current = {
        key: eb.key,
        address: gb
      }, (0, sb.jsxs)("div", {
        ref: lb,
        className: "GreenvilleTopBar",
        style: {
          "--greenville-top-clearance": null === Nb ? void 0 : `${Nb}px`,
          "--greenville-toasts-clearance": null === zb ? void 0 : `${zb}px`
        },
        children: [eb && (0, sb.jsx)(VS, {
          title: eb,
          tagRef: fb,
          job: Jb || "hudJob" !== Pb.kind ? null : Pb,
          home: Jb || "hudHome" !== Pb.kind ? null : Pb,
          sewers: Jb
        }), Mb && (0, sb.jsx)(vH, {
          address: Mb,
          large: !eb,
          rootRef: mb
        })]
      })
    }

    function VS(bb) {
      let {
        title: Lb,
        tagRef: Qb,
        job: Yb,
        home: Vb,
        sewers: Hb
      } = bb;
      return (0, sb.jsxs)("div", {
        ref: Qb,
        className: Gb()("GreenvillePlaceTag", {
          Sewers: Hb
        }),
        role: "status",
        children: [null !== Lb.eyebrow && (0, sb.jsx)("span", {
          className: "GreenvillePlaceTagEyebrow",
          children: Lb.eyebrow
        }), (0, sb.jsx)("strong", {
          className: "GreenvillePlaceTagName",
          children: Lb.name
        }), Yb && (0, sb.jsx)(HS, {
          job: Yb
        }), Vb && (0, sb.jsx)(rS, {
          home: Vb
        })]
      })
    }

    function HS(bb) {
      let {
        job: Lb
      } = bb;
      const {
        t: Qb
      } = (0, jb.F)(), {
        level: Yb,
        expInto: Vb,
        expNeeded: Hb
      } = Lb, Sb = 0 === Hb;
      return (0, sb.jsxs)("div", {
        className: "GreenvillePlaceTagRow",
        children: [(0, sb.jsx)("span", {
          className: "GreenvillePlaceTagJob",
          "aria-hidden": "true",
          children: (0, sb.jsx)(kb.c, {
            itemName: pY[Lb.job],
            amount: 0
          })
        }), (0, sb.jsx)("span", {
          className: "GreenvillePlaceTagLevel",
          children: Qb("greenvilleGame:levelShort", {
            level: Yb
          })
        }), (0, sb.jsx)("div", {
          className: "GreenvillePlaceTagBar",
          role: "progressbar",
          "aria-valuemin": 0,
          "aria-valuemax": 100,
          "aria-valuenow": Sb ? 100 : Math.round(Vb / Hb * 100),
          children: (0, sb.jsx)("div", {
            className: "GreenvillePlaceTagBarFill",
            style: {
              transform: `scaleX(${Sb?1:Math.min(1,Vb/Hb)})`
            }
          })
        }), !Sb && (0, sb.jsxs)("span", {
          className: "GreenvillePlaceTagExp",
          children: [(0, bL.i)(Vb), "/", (0, bL.i)(Hb)]
        }), Sb && (0, sb.jsx)("span", {
          className: "GreenvillePlaceTagMax",
          children: Qb("greenvilleGame:levelMax")
        }), null !== Lb.status && (0, sb.jsx)(SS, {
          status: Lb.status
        })]
      })
    }

    function SS(bb) {
      let {
        status: Lb
      } = bb;
      const {
        t: Qb
      } = (0, jb.F)();
      switch (Lb.kind) {
        case "hudTier":
          return (0, sb.jsxs)("span", {
            className: Gb()("GreenvillePlaceChip", {
              Locked: Lb.locked
            }),
            children: [Lb.locked && (0, sb.jsx)(NL.b, {
              name: "lock"
            }), Qb(`greenvilleGame:${Lb.tierKey}`)]
          });
        case "hudBay":
          return (0, sb.jsxs)("span", {
            className: "GreenvillePlaceChip",
            children: [Qb("greenvilleGame:demolitionBayObject", {
              material: Qb(`greenvilleGame:${Lb.materialKey}`),
              object: Qb(`greenvilleGame:${Lb.objectKey}`)
            }), (0, sb.jsx)("span", {
              className: "GreenvillePlaceChipBar",
              children: (0, sb.jsx)("span", {
                className: "GreenvillePlaceChipBarFill",
                style: {
                  transform: `scaleX(${Lb.percent/100})`
                }
              })
            })]
          });
        case "hudBayEmpty":
          return (0, sb.jsx)("span", {
            className: "GreenvillePlaceChip",
            children: Qb("greenvilleGame:demolitionYardIncoming")
          });
        case "hudFarmTier":
          return (0, sb.jsx)("span", {
            className: "GreenvillePlaceChip Golden",
            children: Qb("greenvilleGame:farmGoldenChance", {
              percent: Lb.goldenPercent
            })
          })
      }
    }

    function rS(bb) {
      let {
        home: Lb
      } = bb;
      const {
        t: Qb
      } = (0, jb.F)();
      return Lb.pvp || Lb.parkour || !Lb.visitorsAllowed ? (0, sb.jsxs)("div", {
        className: "GreenvillePlaceTagRow GreenvillePlaceTagChips",
        children: [Lb.pvp && (0, sb.jsx)("span", {
          className: "GreenvillePlaceChip Danger",
          children: Qb("greenvilleGame:houseChipPvp")
        }), Lb.parkour && (0, sb.jsx)("span", {
          className: "GreenvillePlaceChip",
          children: Qb("greenvilleGame:houseChipParkour")
        }), !Lb.visitorsAllowed && (0, sb.jsxs)("span", {
          className: "GreenvillePlaceChip Locked",
          children: [(0, sb.jsx)(NL.b, {
            name: "lock"
          }), Qb("greenvilleGame:houseChipVisitorsOff")]
        })]
      }) : null
    }
    const fS = "greenvilleTutorialView",
      mS = "target",
      AS = "home",
      FS = wL.d + 1e4,
      wS = {
        card: null,
        picker: null,
        homeMarker: !1
      };

    function XS(bb) {
      return null === bb ? "" : "jobs" === bb.kind ? bb.kind : `${bb.owner}|${bb.lineKey}|${bb.action}`
    }
    class GS {
      constructor(bb, Lb, Qb, Yb, Vb) {
        this.markers = bb, this.YF = Lb, this.send = Qb, this.celebrate = Yb, this.nav = Vb, this.view = wS, this.tries = void 0, this.confirmedHouse = "", this.pressed = new Map, this.moveInTimer = null, this.go = () => {
          this.press({
            tutorialAction: "go",
            tutorialPlace: null
          })
        }, this.goTo = bb => {
          this.press({
            tutorialAction: "go",
            tutorialPlace: bb
          })
        }, this.skip = bb => {
          this.press({
            tutorialAction: "skip",
            tutorialOwner: bb
          })
        }, this.wX = bb => {
          const Lb = this.view.picker;
          null === Lb || Lb.movingIn || bb === this.getLatestHouse() || (this.tries.push(bb), this.set({
            ...this.view,
            picker: {
              ...Lb,
              selected: this.getLatestHouse()
            }
          }))
        }, this.moveIn = () => {
          const bb = this.view.picker;
          null === bb || bb.movingIn || (this.send({
            tutorialAction: "movein"
          }), this.moveInTimer = setTimeout(this.onMoveInTimedOut, FS), this.set({
            ...this.view,
            picker: {
              ...bb,
              movingIn: !0
            }
          }))
        }, this.showLatestPick = () => {
          const bb = this.view.picker;
          null !== bb && this.set({
            ...this.view,
            picker: {
              ...bb,
              selected: this.getLatestHouse()
            }
          })
        }, this.onMoveInTimedOut = () => {
          this.moveInTimer = null;
          const bb = this.view.picker;
          null !== bb && void 0 !== bb && bb.movingIn && (console.warn("Greenville: the server never closed the house picker after Move in"), this.dropPickerPresses(), this.set({
            ...this.view,
            picker: {
              ...bb,
              selected: this.getLatestHouse(),
              movingIn: !1
            }
          }))
        }, this.tries = new GL(((bb, Lb) => {
          Qb({
            tutorialAction: "try",
            tutorialHouse: bb,
            greenvilleHouseTryRequestId: Lb
          })
        }), this.showLatestPick)
      }
      getView() {
        return this.view
      }
      JF(bb) {
        switch (bb[0]) {
          case "tutCard": {
            const [, Lb, Qb, Yb, Vb, Hb, Sb, rb, fb] = bb;
            this.setCard({
              kind: "step",
              owner: Lb,
              lineKey: Qb,
              byDevice: Yb,
              count: Vb,
              goal: Hb,
              action: Sb,
              target: rb && {
                x: rb[0],
                y: rb[1],
                z: rb[2],
                labelKey: rb[3]
              },
              skippable: fb
            });
            break
          }
          case "tutJobs":
            this.setCard({
              kind: "jobs",
              places: bb[1]
            });
            break;
          case "tutHidden":
            this.setCard(null);
            break;
          case "tutPicker": {
            var Lb;
            const [, Qb, Yb, Vb] = bb, Hb = this.view.picker;
            null !== Vb && this.tries.takeAnswer(Vb), this.confirmedHouse = Yb, this.set({
              ...this.view,
              picker: {
                houses: Qb.map((bb => {
                  let [Lb, Qb, Yb] = bb;
                  return {
                    schemName: Lb,
                    icon: Qb,
                    titleKey: Yb
                  }
                })),
                selected: this.getLatestHouse(),
                movingIn: null !== (Lb = null === Hb || void 0 === Hb ? void 0 : Hb.movingIn) && void 0 !== Lb && Lb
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
            this.celebrate(bb[1], bb[2]);
            break;
          case "tutHomeMarker":
            this.set({
              ...this.view,
              homeMarker: bb[1]
            })
        }
      }
      getTarget() {
        const bb = this.view.card;
        return "step" === (null === bb || void 0 === bb ? void 0 : bb.kind) ? bb.target : null
      }
      getShownHome() {
        if (!this.view.homeMarker) return null;
        const bb = this.nav.getHomeGate(),
          Lb = this.getTarget();
        return null === bb || Lb && Math.hypot(Lb.x - bb[0], Lb.z - bb[1]) < 12 ? null : bb
      }
      frame(bb, Lb) {
        if (this.markers.setRender(bb), !this.markers.hasMarkers()) return;
        const Qb = this.getTarget();
        Qb && this.markers.update(mS, Qb.x, Qb.y + 1, Qb.z, Lb);
        const Yb = Lb && this.getShownHome();
        Yb && this.markers.update(AS, Yb[0], 2, Yb[1], Lb)
      }
      dispose() {
        this.dropPickerPresses(), this.forgetPresses(), this.markers.dispose()
      }
      setCard(bb) {
        XS(bb) !== XS(this.view.card) && this.forgetPresses(), this.set({
          ...this.view,
          card: bb
        });
        const Lb = this.getTarget();
        this.nav.setGoal(Lb && {
          x: Lb.x,
          z: Lb.z
        })
      }
      set(bb) {
        this.view = bb, this.YF(bb)
      }
      press(bb) {
        const Lb = JSON.stringify(bb);
        this.pressed.has(Lb) || (this.pressed.set(Lb, setTimeout((() => {
          this.pressed.delete(Lb)
        }), 3e3)), this.send(bb))
      }
      forgetPresses() {
        for (const bb of this.pressed.values()) clearTimeout(bb);
        this.pressed.clear()
      }
      dropPickerPresses() {
        this.tries.clear(), null !== this.moveInTimer && (clearTimeout(this.moveInTimer), this.moveInTimer = null)
      }
      getLatestHouse() {
        var bb;
        return null !== (bb = this.tries.getPending().at(-1)) && void 0 !== bb ? bb : this.confirmedHouse
      }
    }
    const TS = "GreenvilleHousePickerTitle";

    function kS() {}

    function iS(bb) {
      let {
        controller: Lb
      } = bb;
      (0, ab.h)(fS, null);
      const Qb = Lb.getView().picker;
      return (0, sb.jsx)(gL.d, {
        show: null !== Qb,
        forcePointerUnlock: null !== Qb,
        close: kS,
        globallyUniqueKey: "greenvilleHousePicker",
        escDoesExit: !1,
        closeOnPressBackground: !1,
        padBackCloses: !1,
        doGameplayStartStopOnShow: !0,
        cameraKeeper: !0,
        ignorePressesAsShown: !0,
        className: "GreenvilleHousePickerOverlay",
        children: null !== Qb && (0, sb.jsx)(aS, {
          picker: Qb,
          controller: Lb
        })
      })
    }

    function aS(bb) {
      let {
        picker: Lb,
        controller: Qb
      } = bb;
      const {
        t: Yb
      } = (0, jb.F)();
      return (0, sb.jsxs)("section", {
        className: "GreenvilleHousePicker",
        role: "dialog",
        "aria-modal": "true",
        "aria-labelledby": TS,
        children: [(0, sb.jsx)("h2", {
          id: TS,
          className: "GreenvilleHousePickerTitle",
          children: Yb("greenvilleGame:tutPickerTitle")
        }), (0, sb.jsx)("div", {
          className: "GreenvilleHousePickerHouses",
          children: Lb.houses.map((bb => {
            let {
              schemName: Vb,
              icon: Hb,
              titleKey: Sb
            } = bb;
            const rb = Vb === Lb.selected;
            return (0, sb.jsxs)("button", {
              type: "button",
              className: Gb()("GreenvilleHousePickerHouse", {
                Selected: rb
              }),
              "aria-pressed": rb,
              disabled: Lb.movingIn,
              "data-pad-default-focus": rb || void 0,
              onClick: () => {
                Qb.wX(Vb)
              },
              children: [(0, sb.jsx)("img", {
                src: `/textures/games/greenville/${Hb}`,
                alt: "",
                draggable: !1
              }), (0, sb.jsx)("span", {
                className: "GreenvilleHousePickerHouseName",
                children: Yb(`greenvilleGame:${Sb}`)
              })]
            }, Vb)
          }))
        }), (0, sb.jsx)(sL.m, {
          className: "GreenvilleHousePickerMoveIn",
          loading: Lb.movingIn,
          onClick: Qb.moveIn,
          children: Yb("greenvilleGame:tutPickerMoveIn")
        })]
      })
    }
    var lS = Qb(42097),
      NS = Qb(2025),
      sS = Qb(2751),
      xS = Qb(5716);

    function zS(bb, Lb, Qb, Yb, Hb) {
      const Sb = Hb ? null : Yb,
        {
          isTouchScreen: rb
        } = (0, Mb.m)(["isTouchScreen"]),
        fb = (0, ib.e)(),
        mb = (0, Vb.useRef)(1 / 0),
        Ab = Lb => () => {
          performance.now() >= mb.current && !(0, NS.o)() && null === bb.getView().picker && Lb()
        },
        Fb = !rb && !fb && (null !== Qb || null !== Sb),
        wb = (0, xS.h)("hudCard", Fb ? {
          yes: Qb && Ab(Qb),
          no: Sb && Ab(Sb)
        } : null);
      return (0, Vb.useLayoutEffect)((() => {
        mb.current = wb ? performance.now() + sS.w : 1 / 0
      }), [wb, Lb]), wb
    }

    function PS(bb) {
      let {
        keyCode: Lb
      } = bb;
      return (0, sb.jsx)(ob.b, {
        className: "GreenvilleTutorialCardKey",
        keyCode: Lb,
        padHidesKey: !0
      })
    }
    const gS = {
        farm: "farming",
        lumberMill: "woodcutting",
        quarry: "mining",
        marketStreet: "market",
        demolitionYard: "demolition"
      },
      JS = new TY.d;

    function eS() {
      const [bb, Lb] = (0, Vb.useState)(null);
      return (0, Vb.useLayoutEffect)((() => bb ? JS.claim(bb) : void 0), [bb]), (0, sb.jsx)("div", {
        ref: Lb,
        className: "GreenvilleTutorialCardSlot"
      })
    }

    function KS(bb) {
      let {
        controller: Lb
      } = bb;
      (0, ab.h)(fS, null);
      const Qb = (0, GY.r)(XY.h),
        Yb = (0, Tb.u)("topCentre"),
        Hb = (0, TY.f)(JS),
        Sb = Qb ? Hb : Yb,
        [rb] = (0, Vb.useState)((() => {
          const bb = document.createElement("div");
          return bb.style.display = "contents", bb
        }));
      (0, Vb.useLayoutEffect)((() => {
        if (Sb) return Sb.append(rb), () => {
          rb.remove()
        }
      }), [Sb, rb]);
      const fb = Lb.getView().card;
      return Sb && (0, pb.createPortal)((0, sb.jsxs)(sb.Fragment, {
        children: ["step" === (null === fb || void 0 === fb ? void 0 : fb.kind) && (0, sb.jsx)(pS, {
          card: fb,
          controller: Lb,
          wide: !Qb
        }), "jobs" === (null === fb || void 0 === fb ? void 0 : fb.kind) && (0, sb.jsx)(MS, {
          card: fb,
          controller: Lb,
          wide: !Qb
        })]
      }), rb)
    }

    function pS(bb) {
      let {
        card: Lb,
        controller: Qb,
        wide: Yb
      } = bb;
      const {
        t: Vb
      } = (0, jb.F)(), {
        isTouchScreen: Hb
      } = (0, Mb.m)(["isTouchScreen"]), Sb = Vb(`greenvilleGame:${Lb.lineKey}${Lb.byDevice&&Hb?"Touch":""}`, {
        count: (0, bL.i)(Lb.count),
        goal: (0, bL.i)(Lb.goal),
        target: Lb.target && Vb(Lb.target.labelKey)
      }), rb = Lb.goal > 0, fb = Lb.skippable ? () => {
        Qb.skip(Lb.owner)
      } : null, mb = jS(), Ab = zS(Qb, XS(Lb), "go" === Lb.action ? Qb.go : null, fb, mb.compact), Fb = "go" === Lb.action && (0, sb.jsxs)(sL.m, {
        className: "GreenvilleTutorialCardGo",
        touchPressOn: "pointerup",
        onClick: Qb.go,
        children: [Vb("greenvilleGame:tutGo"), Ab && (0, sb.jsx)(PS, {
          keyCode: "KeyY"
        })]
      });
      return (0, sb.jsx)(IS, {
        wide: Yb,
        fold: mb,
        heading: (0, sb.jsxs)(sb.Fragment, {
          children: [(0, sb.jsx)("span", {
            className: "GreenvilleTutorialCardLine",
            children: Sb
          }), rb && (0, sb.jsxs)("span", {
            className: "GreenvilleTutorialCardCount",
            children: [(0, bL.i)(Math.min(Lb.count, Lb.goal)), "/", (0, bL.i)(Lb.goal)]
          })]
        }),
        compactAction: Fb,
        body: rb && (0, sb.jsx)("div", {
          className: "GreenvilleTutorialCardBar",
          "aria-hidden": "true",
          children: (0, sb.jsx)("span", {
            style: {
              width: `${Math.min(100,100*Lb.count/Lb.goal)}%`
            }
          })
        }),
        actions: (Fb || fb) && (0, sb.jsxs)(sb.Fragment, {
          children: [Fb, fb && (0, sb.jsx)(oS, {
            owner: Lb.owner,
            skip: fb,
            showKey: Ab
          })]
        })
      })
    }

    function MS(bb) {
      let {
        card: Lb,
        controller: Qb,
        wide: Yb
      } = bb;
      const {
        t: Vb
      } = (0, jb.F)(), Hb = () => {
        Qb.skip("guide")
      }, Sb = jS(), rb = zS(Qb, XS(Lb), null, Hb, Sb.compact);
      return (0, sb.jsx)(IS, {
        wide: Yb,
        fold: Sb,
        jobs: !0,
        heading: (0, sb.jsx)("span", {
          className: "GreenvilleTutorialCardLine",
          children: Vb("greenvilleGame:tutJobsTitle")
        }),
        body: (0, sb.jsx)("ul", {
          className: "GreenvilleTutorialCardJobs",
          children: Lb.places.map((bb => (0, sb.jsxs)("li", {
            className: "GreenvilleTutorialCardJob",
            children: [(0, sb.jsx)("span", {
              className: "GreenvilleTutorialCardJobIcon",
              "aria-hidden": "true",
              children: (0, sb.jsx)(kb.c, {
                itemName: pY[gS[bb]],
                amount: 0
              })
            }), (0, sb.jsx)("span", {
              className: "GreenvilleTutorialCardJobName",
              children: oY(Vb, bb)
            }), (0, sb.jsx)(sL.m, {
              className: "GreenvilleTutorialCardGo",
              touchPressOn: "pointerup",
              onClick: () => {
                Qb.goTo(bb)
              },
              children: Vb("greenvilleGame:tutGo")
            })]
          }, bb)))
        }),
        actions: (0, sb.jsx)(oS, {
          owner: "guide",
          skip: Hb,
          showKey: rb
        })
      })
    }

    function oS(bb) {
      let {
        owner: Lb,
        skip: Qb,
        showKey: Yb
      } = bb;
      const {
        t: Vb
      } = (0, jb.F)();
      return (0, sb.jsxs)(sL.f, {
        className: "GreenvilleTutorialCardSkip",
        touchPressOn: "pointerup",
        onClick: Qb,
        children: [Vb("guide" === Lb ? "greenvilleGame:tutSkip" : "greenvilleGame:tutKnowThis"), Yb && (0, sb.jsx)(PS, {
          keyCode: "KeyX"
        })]
      })
    }

    function jS() {
      const bb = (0, lS.d)(),
        [Lb, Qb] = (0, Vb.useState)(!1);
      return {
        phone: bb,
        expanded: Lb,
        setExpanded: Qb,
        compact: bb && !Lb
      }
    }

    function IS(bb) {
      let {
        wide: Lb,
        fold: {
          phone: Qb,
          expanded: Yb,
          setExpanded: Vb,
          compact: Hb
        },
        jobs: Sb = !1,
        heading: rb,
        compactAction: fb,
        body: mb,
        actions: Ab
      } = bb;
      return (0, sb.jsxs)("div", {
        className: Gb()("GreenvilleTrackerCard GreenvilleTutorialCard", {
          Wide: Lb,
          Jobs: Sb,
          Compact: Hb
        }),
        children: [(0, sb.jsxs)("div", {
          className: "GreenvilleTutorialCardMain",
          children: [(0, sb.jsxs)("div", {
            className: "GreenvilleTutorialCardHead",
            children: [Qb && (0, sb.jsxs)("button", {
              type: "button",
              className: "GreenvilleTutorialCardToggle",
              "aria-expanded": Yb,
              ...(0, sH.f)((() => {
                Vb(!Yb)
              }), "pointerup"),
              children: [rb, (0, sb.jsx)("span", {
                className: "GreenvilleTutorialCardChevron",
                "aria-hidden": "true",
                children: Yb ? "\u25b4" : "\u25be"
              })]
            }), !Qb && rb, Hb && fb]
          }), !Hb && mb]
        }), !Hb && Ab && (0, sb.jsx)("div", {
          className: "GreenvilleTutorialCardActions",
          children: Ab
        })]
      })
    }

    function ES(bb) {
      let {
        controller: Lb
      } = bb;
      (0, ab.h)(fS, null), (0, ab.h)(nV, null);
      const {
        isTouchScreen: Qb
      } = (0, Mb.m)(["isTouchScreen"]), {
        t: Yb
      } = (0, jb.F)(), Vb = Lb.getTarget(), Hb = Lb.getShownHome();
      return null === Vb && null === Hb ? null : (0, sb.jsxs)("div", {
        className: "GreenvilleMarketWaypoints",
        children: [null !== Vb && (0, sb.jsx)(GV, {
          bind: Lb.markers.bindMarker(mS),
          look: "house",
          label: Yb(Vb.labelKey),
          extra: Qb && (0, sb.jsx)(NL.b, {
            name: "hand-back-point-up",
            className: "SmallTextBold TouchTutorialIcon GreenvilleTutorialHand"
          }),
          children: (0, sb.jsx)(NL.b, {
            name: "flag"
          })
        }), null !== Hb && (0, sb.jsx)(GV, {
          bind: Lb.markers.bindMarker(AS),
          look: "house",
          label: Yb("greenvilleGame:tutMarkHome"),
          children: (0, sb.jsx)(NL.b, {
            name: "house"
          })
        })]
      })
    }
    var OS = Qb(43295),
      BS = Qb(43303);
    class hS {
      constructor(bb, Lb, Qb) {
        this.api = bb, this.localPlayerId = Lb, this.muffle = Qb, this.flash = document.createElement("div"), this.flashAnimation = null, this.thunders = new Set, this.flash.className = "GreenvilleLightningFlash", document.body.append(this.flash), bb.preloadSounds(["thunderRain"])
      }
      strike(bb, Lb, Qb) {
        const Yb = this.api.getCameraPosition(),
          Vb = Math.hypot(Yb[0] - bb, Yb[2] - Lb);
        if (Vb > 160) return;
        if ("underground" !== this.muffle()) {
          var Hb;
          const bb = .55 * (1 - .6 * Vb / 160) * (Qb ? .35 : 1);
          null === (Hb = this.flashAnimation) || void 0 === Hb || Hb.cancel(), this.flashAnimation = this.flash.animate([{
            opacity: 0
          }, {
            opacity: bb,
            offset: .2
          }, {
            opacity: 0
          }], {
            duration: 450,
            easing: "ease-out"
          })
        }
        const Sb = setTimeout((() => {
          this.thunders.delete(Sb), this.api.playSound(this.localPlayerId, "thunderRain", .7 * (1 - Vb / 160), .9 + .2 * Math.random()).setMuffle(this.muffle())
        }), Vb / 60 * 1e3);
        this.thunders.add(Sb)
      }
      dispose() {
        var bb;
        null === (bb = this.flashAnimation) || void 0 === bb || bb.cancel(), this.flash.remove();
        for (const Lb of this.thunders) clearTimeout(Lb);
        this.thunders.clear()
      }
    }
    const tS = {
        rain: {
          style: BS.e,
          rate: .6
        },
        storm: {
          style: BS.e,
          rate: 1
        },
        snow: {
          style: {
            ...BS.f,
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
      CS = "greenvilleWeatherView";
    class qS {
      constructor(bb, Lb, Qb) {
        this.api = bb, this.localPlayerId = Lb, this.name = Qb, this.sound = null, bb.preloadSounds([Qb])
      }
      set(bb, Lb) {
        0 === bb ? this.stop() : this.sound ? this.sound.setRelativeVolume(bb).setMuffle(Lb) : this.sound = this.api.playSound(this.localPlayerId, this.name, bb, 1, void 0, !0).setMuffle(Lb)
      }
      stop() {
        var bb;
        null === (bb = this.sound) || void 0 === bb || bb.stop(), this.sound = null
      }
    }
    class uS {
      constructor(bb, Lb, Qb) {
        this.api = bb, this.localPlayerId = Lb, this.publishWeather = Qb, this.weather = "clear", this.shown = "clear", this.strength = 0, this.lastMs = 0, this.precipitation = null, this.rain = void 0, this.roofPatter = void 0, this.inSewers = !1, this.inCabin = !1, this.lightning = void 0, this.lightning = new hS(bb, Lb, (() => this.muffle())), this.rain = new qS(bb, Lb, "rainLoop"), this.roofPatter = new qS(bb, Lb, "rainOnRoofLoop"), bb.prepareSoundMuffle("underground")
      }
      JF(bb) {
        if ("weather" === bb[0]) this.weather = bb[1], this.publishWeather(this.weather);
        else if ("lightning" === bb[0]) {
          var Lb, Qb;
          this.lightning.strike(bb[1], bb[2], null !== (Lb = null === (Qb = this.precipitation) || void 0 === Qb ? void 0 : Qb.isRoofed()) && void 0 !== Lb && Lb)
        } else this.inCabin = bb[1]
      }
      getWeather() {
        return this.weather
      }
      frame(bb, Lb) {
        this.inSewers = Lb;
        const Qb = performance.now(),
          Yb = 0 === this.lastMs ? 0 : Math.min(Qb - this.lastMs, 250);
        if (this.lastMs = Qb, this.shown !== this.weather && 0 === this.strength) {
          var Vb, Hb;
          this.shown = this.weather;
          const bb = null === (Vb = tS[this.shown]) || void 0 === Vb ? void 0 : Vb.style;
          var Sb;
          if (bb && bb !== (null === (Hb = this.precipitation) || void 0 === Hb ? void 0 : Hb.style)) null === (Sb = this.precipitation) || void 0 === Sb || Sb.dispose(), this.precipitation = new OS.d(this.api, bb)
        }
        const rb = this.shown === this.weather && "clear" !== this.shown ? 1 : 0;
        this.strength = rb > this.strength ? Math.min(rb, this.strength + Yb / 2e4) : Math.max(rb, this.strength - Yb / 2e4);
        const fb = tS[this.shown];
        fb && this.precipitation.onAfterRender(bb, this.strength * fb.rate);
        const mb = (null === fb || void 0 === fb ? void 0 : fb.style) === BS.e ? this.strength * fb.rate : 0;
        this.rain.set(.35 * mb, this.muffle()), this.roofPatter.set("cabin" === this.muffle() ? .4 * mb : 0, null)
      }
      dispose() {
        var bb;
        null === (bb = this.precipitation) || void 0 === bb || bb.dispose(), this.precipitation = null, this.rain.stop(), this.roofPatter.stop(), this.lightning.dispose()
      }
      muffle() {
        return this.inSewers ? "underground" : this.inCabin ? "cabin" : null
      }
    }
    const cS = {
        farmGold: 1,
        oreGold: 1,
        deliveryGold: 1,
        regrowTimeScale: 1,
        smugglerPrice: 1
      },
      yS = {
        clear: cS,
        rain: {
          ...cS,
          farmGold: 1.2,
          regrowTimeScale: .6
        },
        storm: {
          ...cS,
          deliveryGold: 1.5
        },
        snow: {
          ...cS,
          oreGold: 1.3,
          deliveryGold: 1.3,
          regrowTimeScale: 1.4
        },
        fog: {
          ...cS,
          smugglerPrice: .75
        }
      },
      WS = {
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

    function DS(bb) {
      let {
        controller: Lb
      } = bb;
      (0, ab.h)(CS, null);
      const {
        t: Qb
      } = (0, jb.F)(), Yb = Lb ? Lb.getWeather() : "clear";
      if ("clear" === Yb) return null;
      const {
        modifier: Vb,
        icon: Hb,
        nameKey: Sb,
        perkKey: rb,
        perk: fb
      } = WS[Yb], mb = Qb(rb, {
        percent: Math.round(100 * Math.abs(yS[Yb][fb] - 1))
      });
      return (0, sb.jsx)(Tb.e, {
        placement: "statBars",
        children: (0, sb.jsxs)("div", {
          className: Gb()("GreenvilleWeatherChip", Vb),
          role: "img",
          "aria-label": `${Qb(Sb)}: ${mb}`,
          children: [(0, sb.jsx)(NL.b, {
            name: Hb,
            className: "GreenvilleWeatherChipIcon"
          }), (0, sb.jsx)("span", {
            className: "GreenvilleWeatherChipPerk",
            children: mb
          })]
        })
      })
    }
    const US = function(bb, Lb, Qb, Yb) {
      let Ab, {
        localPlayerId: Xb
      } = Yb;
      const Gb = new tY((bb => {
          Hb.i.YF(hY, bb)
        })),
        Tb = new wb((bb => {
          Hb.i.YF(Fb, bb)
        }), Gb.holdFor),
        kb = {
          onGain: () => {
            Ab.playSound(Xb, "rpgHandleCoins1", .5, .9 + .3 * Math.random())
          },
          onCoinLanded: (bb, Lb) => {
            Ab.playSound(Xb, "pickUp", .3, 1 + .5 * bb / Math.max(1, Lb - 1))
          }
        },
        ib = [],
        ab = {
          open: bb => {
            for (const Lb of ib) Lb !== bb && Lb.onMenuClosed();
            (0, fb.B)()
          },
          close: fb.m,
          dismiss: fb.o
        },
        lb = new NQ((bb => {
          Hb.i.YF(aQ, bb)
        }), ab, ((bb, Lb) => {
          Ab.sendMessageToServer("greenvilleOreSell", {
            oreSellItem: bb,
            greenvilleOreSellRequestId: Lb
          })
        })),
        Nb = new lL((bb => {
          Hb.i.YF(iL, bb)
        }), ab, ((bb, Lb) => {
          Ab.sendMessageToServer("greenvilleDemolitionPick", {
            demolitionIndex: bb,
            greenvilleDemolitionPickRequestId: Lb
          })
        })),
        sb = new qL((bb => {
          Hb.i.YF(tL, bb)
        }), ab, ((bb, Lb) => {
          Ab.sendMessageToServer("greenvilleGaragePick", {
            garageCar: bb,
            greenvilleGaragePickRequestId: Lb
          })
        })),
        xb = new nY((bb => {
          Hb.i.YF(DY, bb)
        })),
        zb = new AY((bb => {
          Hb.i.YF(fY, bb)
        }), (bb => {
          Hb.i.YF(mY, bb)
        })),
        Pb = new dV(function(bb) {
          return "profIsland" === bb ? JH : gH
        }(Qb), (bb => {
          Hb.i.YF(ZV, bb)
        }), (bb => {
          Hb.i.YF(nV, bb)
        }), (bb => {
          Hb.i.YF(vV, bb)
        })),
        gb = new NV((bb => {
          Hb.i.YF(aV, bb)
        }), ab, Pb);
      let Jb = null,
        eb = null,
        Kb = null,
        pb = null;
      const Mb = new RL((bb => {
          Hb.i.YF(nL, bb)
        }), (bb => {
          Hb.i.YF(vL, bb)
        }), ab, (bb => {
          Ab.sendMessageToServer("greenvilleLumberAction", bb)
        })),
        ob = new CQ((bb => {
          Hb.i.YF(BQ, bb)
        }), (bb => {
          Hb.i.YF(hQ, bb)
        }), ab, (bb => {
          Ab.sendMessageToServer("greenvilleFarmAction", bb)
        })),
        jb = new OH((bb => {
          Hb.i.YF(IH, bb)
        }), ab, ((bb, Lb, Qb) => {
          Ab.sendMessageToServer("greenvilleSmuggle", {
            smugglerDay: bb,
            smugglerSlot: Lb,
            greenvilleSmuggleRequestId: Qb
          })
        }), (() => {
          (0, Sb.b)(Ab, Xb)
        }));
      ib.push(lb, Nb, sb, Mb, ob, jb, gb);
      let Ib = null,
        Eb = null,
        Ob = null;
      return {
        onCreate: bb => {
          Ab = bb, Pb.start(bb), Jb = new iV(xb), eb = new mV(bb, xb), pb = Qb ? null : new uS(bb, Xb, (bb => {
            Hb.i.YF(CS, bb)
          })), Kb = new GS(new mb.b(kV, "greenvilleGame:marketDistance"), (bb => {
            Hb.i.YF(fS, bb)
          }), (Lb => {
            bb.sendMessageToServer("greenvilleTutorialAction", Lb)
          }), Gb.celebrate, Pb), Ib = (0, fb.J)((0, Vb.createElement)(Vb.Fragment, null, (0, Vb.createElement)(YS, {
            controller: zb,
            nav: Pb
          }), (0, Vb.createElement)(nb, {
            controller: Tb
          }), (0, Vb.createElement)(cY, {
            controller: Gb
          }), (0, Vb.createElement)(wV, {
            market: xb,
            markers: Jb
          }), (0, Vb.createElement)(ES, {
            controller: Kb
          }), (0, Vb.createElement)(iS, {
            controller: Kb
          }), (0, Vb.createElement)(dY, {
            controller: xb
          }), (0, Vb.createElement)(KS, {
            controller: Kb
          }), (0, Vb.createElement)(pH, {
            controller: zb
          }), (0, Vb.createElement)(DS, {
            controller: pb
          }), (0, Vb.createElement)(jY, {
            controller: zb
          }, (0, Vb.createElement)(eS), (0, Vb.createElement)(xH, {
            controller: Pb,
            onOpen: gb.open
          }), (0, Vb.createElement)(mL, {
            sounds: kb
          }), (0, Vb.createElement)(rY, {
            controller: ob
          }), (0, Vb.createElement)(LV, {
            controller: xb
          }), (0, Vb.createElement)(iQ, {
            controller: Mb
          })), (0, Vb.createElement)(oH, {
            controller: zb
          })), {
            content: (0, Vb.createElement)(Vb.Fragment, null, (0, Vb.createElement)(PQ, {
              controller: lb
            }), (0, Vb.createElement)(hL, {
              controller: Nb
            }), (0, Vb.createElement)(yL, {
              controller: sb
            }), (0, Vb.createElement)(kQ, {
              controller: Mb
            }), (0, Vb.createElement)(HY, {
              controller: ob
            }), (0, Vb.createElement)(WH, {
              controller: jb
            }), (0, Vb.createElement)(lH, {
              controller: gb,
              nav: Pb
            })),
            onClose: () => {
              for (const bb of ib) bb.onMenuClosed()
            }
          }), Eb = (0, fb.H)(gb.open), Ob = (0, rb.v)({
            id: "greenvilleMap",
            labelKey: "greenvilleGame:map",
            icon: {
              kind: "item",
              name: "Compass"
            },
            panel: !0,
            onClick: gb.open
          })
        },
        onClose: () => {
          var bb;
          Ib(), Eb(), Ob(), Pb.dispose(), Gb.dispose(), Tb.dispose(), lb.dropPresses(), Nb.dropPresses(), sb.dropPresses(), Jb.waypoints.dispose(), eb.dispose(), Mb.dropPresses(), ob.dropPresses(), Kb.dispose(), jb.dropPresses(), null === (bb = pb) || void 0 === bb || bb.dispose()
        },
        onAfterRender: (bb, Lb) => {
          var Qb;
          const Yb = Ab.getPositionView(Xb);
          Jb.frame(Lb, Yb), eb.frame(), Kb.frame(Lb, Yb), Pb.frame(Lb, Yb, Ab.isLocalPlayerInVehicle()), null === (Qb = pb) || void 0 === Qb || Qb.frame(Lb.cameraPosition, Pb.isInSewers())
        },
        onReceivedMessageFromServer: (bb, Lb) => {
          "greenvilleBackpack" === bb ? Tb.JF(Lb) : "greenvilleOreBuyer" === bb ? lb.JF(Lb) : "greenvilleLumberMill" === bb ? Mb.JF(Lb) : "greenvilleDemolition" === bb ? Nb.JF(Lb) : "greenvilleGarage" === bb ? sb.JF(Lb) : "greenvilleFarmBoard" === bb ? ob.JF(Lb) : "greenvilleSmuggler" === bb ? jb.JF(Lb) : "greenvilleMarket" === bb ? xb.JF(Lb) : "greenvilleHud" === bb ? zb.JF(Lb) : "greenvilleLevelUp" === bb ? Gb.JF(Lb) : "greenvillePlots" === bb ? Pb.JF(Lb) : "greenvilleMapMarkers" === bb ? Pb.receiveMarkers(Lb) : "greenvilleTutorial" === bb ? Kb.JF(Lb) : "greenvilleWeather" === bb && pb.JF(Lb)
        }
      }
    }
  },
  43295: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      d: () => Vb
    });
    var Yb = Qb(111);
    class Vb {
      constructor(bb, Lb) {
        this.api = bb, this.style = Lb, this.tier = void 0, this.boxHalfExtents = void 0, this.system = null, this.at = [0, 0, 0], this.last = [0, 0, 0], this.budget = 0, this.lastMs = 0, this.roofed = !1, this.nextRoofCheckMs = 0, this.tier = (0, Yb.isMobile)() ? Lb.touch : Lb.desktop;
        const {
          half: Qb,
          low: Vb,
          high: Hb
        } = Lb.box;
        this.boxHalfExtents = [Qb, (Hb - Vb) / 2, Qb]
      }
      onAfterRender(bb) {
        let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        const Qb = performance.now(),
          Yb = 0 === this.lastMs ? 0 : Math.min(Qb - this.lastMs, 250) / 1e3;
        this.lastMs = Qb;
        const {
          half: Vb,
          low: Hb,
          high: Sb
        } = this.style.box, rb = Math.hypot(bb[0] - this.last[0], bb[1] - this.last[1], bb[2] - this.last[2]) > Vb;
        if (this.last[0] = bb[0], this.last[1] = bb[1], this.last[2] = bb[2], rb && this.dispose(), (rb || Qb >= this.nextRoofCheckMs) && (this.nextRoofCheckMs = Qb + 250, this.roofed = this.hasRoof(bb)), !this.api.particlesEnabled()) return void this.dispose();
        const fb = this.tier.perS * Lb;
        if (this.roofed || fb <= 0) return void(this.budget = 0);
        const mb = this.at;
        let Ab;
        mb[0] = bb[0], mb[1] = bb[1] + (Hb + Sb) / 2, mb[2] = bb[2], this.system ? (this.budget = Math.min(this.budget + fb * Yb, fb / 4), Ab = Math.floor(this.budget), this.budget -= Ab) : (this.system = this.api.createParticles({
          ...this.style.particles,
          capacity: this.tier.capacity,
          emitRate: 0
        }, {
          pos: mb,
          half: this.boxHalfExtents
        }), Ab = this.style.prefill ? Math.floor(this.tier.capacity / 2) : 0), Ab > 0 && (this.system.moveTo(mb, this.boxHalfExtents), this.system.emit(Ab))
      }
      isRoofed() {
        return this.roofed
      }
      dispose() {
        var bb;
        null === (bb = this.system) || void 0 === bb || bb.dispose(), this.system = null
      }
      hasRoof(bb) {
        let [Lb, Qb, Yb] = bb;
        const Vb = Math.floor(Lb),
          Hb = Math.floor(Yb);
        let Sb = 0;
        for (let rb = Math.floor(Qb) + 1; rb <= Math.floor(Qb) + this.style.box.high; rb++)
          if (Sb = this.api.isSolidToPlayerBlockId(this.api.getBlockId(Vb, rb, Hb)) ? Sb + 1 : 0, Sb >= this.style.roofThickness) return !0;
        return !1
      }
    }
  },
  43263: (bb, Lb, Qb) => {
    function Yb(bb) {
      return document.querySelector(`.HotBar [data-inven-idx="${bb}"]`)
    }
    Qb.d(Lb, {
      b: () => Yb
    })
  },
  43303: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      e: () => Fb,
      f: () => fb
    });
    var Yb = Qb(3524),
      Vb = Qb(42176);

    function Hb(bb, Lb, Qb, Yb) {
      let [Vb, Hb, Sb] = bb;
      return [{
        timeFraction: 0,
        minColor: [Vb, Hb, Sb, 0]
      }, {
        timeFraction: Qb,
        minColor: [Vb, Hb, Sb, Lb]
      }, {
        timeFraction: Yb,
        minColor: [Vb, Hb, Sb, Lb]
      }, {
        timeFraction: 1,
        minColor: [Vb, Hb, Sb, 0]
      }]
    }
    const Sb = [8, 12],
      rb = .3,
      fb = {
        box: {
          half: 20,
          low: -2,
          high: 16
        },
        desktop: {
          capacity: 900,
          perS: 80
        },
        touch: {
          capacity: 360,
          perS: 34
        },
        particles: {
          texture: {
            kind: "smokePuff"
          },
          minLifeTime: Sb[0] / Vb.d,
          maxLifeTime: Sb[1] / Vb.d,
          minEmitPower: 1.1 * Vb.d * .8,
          maxEmitPower: 1.1 * Vb.d * 1.2,
          minSize: .05,
          maxSize: .13,
          gravity: [0, 0, 0],
          dir1: [-.3, -1, -.3],
          dir2: [rb, -1, rb],
          colorGradients: Hb([245, 250, 255], .9, .12, .85),
          blendMode: Yb.g.Standard
        },
        prefill: !0,
        roofThickness: 4
      },
      mb = [.9, 1.2],
      Ab = [.04, .1],
      Fb = {
        box: {
          half: 16,
          low: -2,
          high: 14
        },
        desktop: {
          capacity: 1200,
          perS: 900
        },
        touch: {
          capacity: 480,
          perS: 360
        },
        particles: {
          texture: "square_particle",
          minLifeTime: mb[0] / Vb.d,
          maxLifeTime: mb[1] / Vb.d,
          minEmitPower: 14 * Vb.d * .9,
          maxEmitPower: 14 * Vb.d * 1.1,
          minSize: .04,
          maxSize: .07,
          gravity: [0, 0, 0],
          dir1: [Ab[0], -1, Ab[0]],
          dir2: [Ab[1], -1, Ab[1]],
          colorGradients: Hb([190, 210, 235], .6, .08, .9),
          blendMode: Yb.g.Standard
        },
        prefill: !1,
        roofThickness: 1
      }
  },
  43274: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      e: () => rb,
      f: () => Sb
    });
    var Yb = Qb(11506);
    const Vb = {
        Water: [63, 118, 228],
        Lava: [232, 110, 30]
      },
      Hb = [150, 150, 150],
      Sb = -2147483648;
    class rb {
      constructor(bb) {
        this.averages = bb, this.byId = new Map
      }
      get(bb) {
        var Lb, Qb, Sb, rb, fb;
        const mb = this.byId.get(bb);
        if (void 0 !== mb) return mb;
        const Ab = null !== (Lb = null === (Qb = Yb.f[bb]) || void 0 === Qb ? void 0 : Qb.name) && void 0 !== Lb ? Lb : "",
          Fb = Ab.split("|")[0],
          wb = null !== (Sb = this.averages[Ab]) && void 0 !== Sb ? Sb : this.averages[Fb],
          Xb = null !== (rb = null !== (fb = null === wb || void 0 === wb ? void 0 : wb[0]) && void 0 !== fb ? fb : Vb[Fb]) && void 0 !== rb ? rb : 0 === (null === wb || void 0 === wb ? void 0 : wb.length) ? null : Hb;
        return this.byId.set(bb, Xb), Xb
      }
      getDrawnIds() {
        const bb = new Uint8Array(65536);
        for (let Lb = 1; Lb < 65536; Lb++) void 0 !== Yb.f[Lb] && null !== this.get(Lb) && (bb[Lb] = 1);
        return bb
      }
      drawPixel(bb, Lb, Qb, Yb, Vb, Hb) {
        const rb = function(bb, Lb, Qb) {
            const Yb = bb - Lb + (bb - Qb);
            return Math.max(.65, Math.min(1.2, .97 + .055 * Yb))
          }(Yb, Vb === Sb ? Yb : Vb, Hb === Sb ? Yb : Hb),
          fb = this.get(Qb);
        bb[Lb] = fb[0] * rb, bb[Lb + 1] = fb[1] * rb, bb[Lb + 2] = fb[2] * rb, bb[Lb + 3] = 255
      }
    }
  }
};
Object.freeze(modules);
for (const bb in modules) Object.freeze(modules[bb]);