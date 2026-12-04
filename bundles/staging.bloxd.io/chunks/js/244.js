export const id = 244;
export const ids = [244];
export const modules = {
  36479: (ss, Ms, qs) => {
    qs.d(Ms, {
      c: () => as,
      f: () => bs,
      i: () => Ys
    });
    var Ps = qs(60);
    const as = new class {
      constructor() {
        this.inFlight = new Map, this.landings = new Map, this.listeners = new Set
      }
      getInFlight(ss) {
        var Ms;
        return null !== (Ms = this.inFlight.get(ss)) && void 0 !== Ms ? Ms : 0
      }
      setInFlight(ss, Ms) {
        this.getInFlight(ss) !== Ms && (this.inFlight.set(ss, Ms), this.notify())
      }
      subscribe(ss) {
        return this.listeners.add(ss), () => {
          this.listeners.delete(ss)
        }
      }
      getLanding(ss) {
        var Ms, qs;
        return null !== (Ms = null === (qs = this.landings.get(ss)) || void 0 === qs ? void 0 : qs.at(-1)) && void 0 !== Ms ? Ms : null
      }
      hasLanding(ss, Ms) {
        var qs, Ps;
        return null !== (qs = null === (Ps = this.landings.get(ss)) || void 0 === Ps ? void 0 : Ps.includes(Ms)) && void 0 !== qs && qs
      }
      addLanding(ss, Ms) {
        var qs;
        const Ps = null !== (qs = this.landings.get(ss)) && void 0 !== qs ? qs : [];
        return this.landings.set(ss, [...Ps, Ms]), this.notify(), () => {
          this.landings.set(ss, this.landings.get(ss).filter((ss => ss !== Ms))), this.notify()
        }
      }
      notify() {
        for (const ss of this.listeners) ss()
      }
    };

    function Ys(ss, Ms) {
      const [qs, Ys] = (0, Ps.useState)((() => as.getInFlight(ss)));
      return (0, Ps.useLayoutEffect)((() => {
        const Ms = () => {
          Ys(as.getInFlight(ss))
        };
        return Ms(), as.subscribe(Ms)
      }), [ss]), Math.max(0, Ms - qs)
    }

    function bs(ss, Ms) {
      let qs = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
      (0, Ps.useLayoutEffect)((() => {
        if (qs) return as.addLanding(ss, Ms.current)
      }), [ss, Ms, qs])
    }
  },
  42677: (ss, Ms, qs) => {
    qs.d(Ms, {
      b: () => as
    });
    var Ps = qs(42681);
    async function as() {
      const {
        averageColors: ss
      } = await qs.e(259).then((() => qs(36648)));
      return new Ps.d(ss)
    }
  },
  42648: (ss, Ms, qs) => {
    qs.d(Ms, {
      b: () => vs
    });
    var Ps = qs(39669),
      as = qs(1467),
      Ys = qs(1511),
      bs = qs(41551),
      gs = qs(41594);
    class vs {
      constructor(ss, Ms) {
        var qs;
        this.classes = ss, this.distanceKey = Ms, this.markers = new Map, this.refs = new Map, this.viewport = {
          width: window.innerWidth,
          height: window.innerHeight
        }, this.render = null, this.kB = !1, this.pG = () => {
          this.viewport = {
            width: window.innerWidth,
            height: window.innerHeight
          }
        }, window.addEventListener("resize", this.pG), null === (qs = window.visualViewport) || void 0 === qs || qs.addEventListener("resize", this.pG)
      }
      bindMarker(ss) {
        const Ms = this.refs.get(ss);
        if (Ms) return Ms;
        const qs = Ms => {
          var Ps;
          null === (Ps = this.markers.get(ss)) || void 0 === Ps || Ps.stopObserving(), this.markers.delete(ss), Ms && !this.kB ? (this.markers.set(ss, this.mount(Ms)), this.refs.set(ss, qs)) : this.refs.delete(ss)
        };
        return this.refs.set(ss, qs), qs
      }
      hasMarkers() {
        return this.markers.size > 0
      }
      setRender(ss) {
        this.render = ss
      }
      update(ss, Ms, qs, Ps, as) {
        const Ys = this.markers.get(ss);
        Ys && (Ys.target ??= [0, 0, 0], Ys.target[0] = Ms, Ys.target[1] = qs, Ys.target[2] = Ps, this.place(Ys), this.Pq(Ys, as && Math.hypot(Ms - as[0], qs - as[1], Ps - as[2])))
      }
      toggleClass(ss, Ms, qs) {
        var Ps;
        null === (Ps = this.markers.get(ss)) || void 0 === Ps || Ps.root.classList.toggle(Ms, qs)
      }
      dispose() {
        var ss;
        this.kB = !0, window.removeEventListener("resize", this.pG), null === (ss = window.visualViewport) || void 0 === ss || ss.removeEventListener("resize", this.pG);
        for (const Ms of this.markers.values()) Ms.stopObserving();
        this.markers.clear(), this.refs.clear(), this.render = null
      }
      place(ss) {
        const {
          render: Ms,
          viewport: qs
        } = this;
        if (!Ms || !ss.target) return;
        const Ps = (50 - Ms.screenBandPct.y) / 100 * qs.height,
          as = {
            x: ss.halfSize.width + 8,
            top: ss.halfSize.height + 8,
            bottom: ss.halfSize.height + ss.labelsBelow + Ps
          },
          Ys = Ms.projectWorldPosToViewport(ss.target),
          vs = null !== Ys && void 0 !== Ys ? Ys : Ms.projectWorldPosToScreenPos(ss.target),
          Fs = (0, gs.e)({
            x: vs.x,
            y: vs.y,
            text: Ys
          }, as, qs);
        (0, bs.e)(ss.root, Math.round(100 * Fs.x) / 100, Math.round(100 * Fs.y) / 100)
      }
      Pq(ss, Ms) {
        if (null === Ms) return void(null !== ss.metres && (ss.metres = null, ss.distance.textContent = ""));
        const qs = Date.now();
        (null === ss.metres || (0, Ps.d)(Ms, ss.metres, ss.metresShownAt)) && (ss.metres = Math.round(Ms), ss.metresShownAt = qs, ss.distance.textContent = (0, as.B)(Ys.f.get().getCurrentLanguageCode(), this.distanceKey, {
          distance: String(ss.metres)
        }))
      }
      mount(ss) {
        const Ms = {
            root: ss,
            distance: ss.querySelector(`.${this.classes.distance}`),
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
          qs = ss.querySelector(`.${this.classes.labels}`),
          Ps = new ResizeObserver((() => {
            Ms.halfSize = {
              width: Math.max(ss.offsetWidth, qs.offsetWidth) / 2,
              height: ss.offsetHeight / 2
            }, Ms.labelsBelow = qs.offsetTop + qs.offsetHeight - ss.offsetHeight, this.place(Ms)
          }));
        return Ps.observe(ss, {
          box: "border-box"
        }), Ps.observe(qs, {
          box: "border-box"
        }), Ms.stopObserving = () => {
          Ps.disconnect()
        }, Ms
      }
    }
  },
  42664: (ss, Ms, qs) => {
    qs.r(Ms), qs.d(Ms, {
      default: () => wb
    });
    const Ps = ["market", "demolition", "mining", "woodcutting", "farming"];
    var as = qs(60),
      Ys = qs(28),
      bs = qs(41756),
      gs = qs(3844),
      vs = qs(3841),
      Fs = qs(42648),
      zs = qs(4925);
    const Xs = "greenvilleBackpackView";
    class ds {
      constructor(ss, Ms) {
        this.ez = ss, this.onCentredBurst = Ms, this.view = null, this.arrivalToken = 0, this.showToken = 0, this.unloadToken = 0, this.burstTimer = null
      }
      getView() {
        return this.view
      }
      BX(ss) {
        if ("hide" === ss[0]) this.view = null;
        else if ("show" === ss[0]) {
          var Ms, qs;
          const [, Ps, as, Ys, bs] = ss;
          this.view = {
            bag: Ps,
            capacity: as,
            shardsPerItem: Ys,
            pile: bs.flatMap((ss => {
              let [Ms, qs] = ss;
              return Array(qs).fill(Ms)
            })),
            total: bs.reduce(((ss, Ms) => {
              let [, qs] = Ms;
              return ss + qs
            }), 0),
            contents: bs,
            arrival: null,
            showToken: ++this.showToken,
            unload: null !== (Ms = null === (qs = this.view) || void 0 === qs ? void 0 : qs.unload) && void 0 !== Ms ? Ms : null
          }
        } else {
          if (null === this.view) return void console.warn(`[greenville] backpack ${ss[0]} with no backpack shown`);
          if ("unload" === ss[0]) {
            const Ms = this.view.total >= this.view.capacity && !(0, zs.d)();
            this.view = {
              ...this.view,
              unload: {
                token: ++this.unloadToken,
                items: ss[1],
                bursting: Ms
              }
            }, Ms && this.startBurst()
          } else {
            var Ps, as;
            const Ms = ss[1],
              qs = this.view.contents.find((ss => {
                let [qs] = ss;
                return qs === Ms
              })),
              Ys = this.view.contents.filter((ss => {
                let [qs] = ss;
                return qs !== Ms
              })),
              bs = null !== (Ps = null === qs || void 0 === qs ? void 0 : qs[1]) && void 0 !== Ps ? Ps : 0,
              gs = null !== (as = null === qs || void 0 === qs ? void 0 : qs[2]) && void 0 !== as ? as : 0;
            "shard" === ss[0] ? this.view = {
              ...this.view,
              contents: [...Ys, [Ms, bs, gs + 1]]
            } : this.view = {
              ...this.view,
              total: this.view.total + 1,
              contents: [...Ys, [Ms, bs + 1, 0]],
              pile: [...this.view.pile, Ms],
              arrival: {
                item: Ms,
                token: ++this.arrivalToken,
                fromShards: gs > 0
              }
            }
          }
        }
        this.ez(this.view)
      }
      dispose() {
        null !== this.burstTimer && (window.clearTimeout(this.burstTimer), this.burstTimer = null)
      }
      startBurst() {
        this.dispose(), this.onCentredBurst(900), this.burstTimer = window.setTimeout((() => {
          var ss;
          this.burstTimer = null;
          const Ms = null === (ss = this.view) || void 0 === ss ? void 0 : ss.unload;
          Ms && (this.view = {
            ...this.view,
            unload: {
              ...Ms,
              bursting: !1
            }
          }, this.ez(this.view))
        }), 900)
      }
    }
    var os = qs(1345),
      Bs = qs.n(os),
      Os = qs(39585),
      is = qs(2500),
      Ds = qs(4107),
      ts = qs(1777);
    const Gs = qs.p + "static/media/basketBack.894735b1b96ae0c08f802076fbc78da3.svg";
    const Zs = qs.p + "static/media/basketFront.2576af8c356cd306a74d58a5622f450e.svg";
    var Us = qs(1552);
    const Qs = {
        rucksack: {
          className: "Rucksack",
          back: "data:image/png;base64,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",
          front: null
        },
        basket: {
          className: "Basket",
          back: Gs,
          front: Zs
        }
      },
      Ws = [
        [12, 21, -8],
        [37, 21, 5],
        [62, 21, -4],
        [24, 8, 9],
        [50, 8, -6]
      ],
      Es = (0, as.forwardRef)((function(ss, Ms) {
        let {
          bag: qs,
          contents: Ps,
          pile: as,
          capacity: Ys,
          full: bs,
          children: gs
        } = ss;
        const vs = Qs[qs];
        return (0, Us.jsxs)("div", {
          ref: Ms,
          className: Bs()("GreenvilleBackpackBag", vs.className, {
            Full: bs
          }),
          children: [gs, (0, Us.jsx)("img", {
            className: "GreenvilleBackpackArt",
            src: vs.back,
            alt: "",
            draggable: !1
          }), "rucksack" === qs && (0, Us.jsx)(Ss, {
            contents: Ps,
            capacity: Ys
          }), "basket" === qs && (0, Us.jsx)(ps, {
            pile: as
          }), null !== vs.front && (0, Us.jsx)("img", {
            className: "GreenvilleBackpackArt",
            src: vs.front,
            alt: "",
            draggable: !1
          })]
        })
      }));

    function cs() {
      for (const {
          back: ss,
          front: Ms
        }
        of Object.values(Qs))
        for (const qs of null === Ms ? [ss] : [ss, Ms]) {
          const ss = new Image;
          ss.src = qs, ss.decode().catch((ss => {
            console.error("[greenville] bag art failed to load", qs, ss)
          }))
        }
    }

    function Ss(ss) {
      let {
        contents: Ms,
        capacity: qs
      } = ss;
      const Ps = [...Ms].sort(((ss, Ms) => {
        let [qs] = ss, [Ps] = Ms;
        return qs.localeCompare(Ps)
      }));
      let as = 0;
      return (0, Us.jsx)("div", {
        className: "GreenvilleBackpackWindow",
        children: Ps.map((ss => {
          let [Ms, Ps] = ss;
          const Ys = Math.min(1 - as, Ps / qs),
            bs = (0, Us.jsx)(Hs, {
              item: Ms,
              below: as,
              share: Ys
            }, Ms);
          return as += Ys, bs
        }))
      })
    }

    function ps(ss) {
      let {
        pile: Ms
      } = ss;
      return (0, Us.jsx)(Us.Fragment, {
        children: Ms.map(((ss, Ms) => {
          const [qs, Ps, as] = Ws[Ms];
          return (0, Us.jsx)("div", {
            className: "GreenvilleBasketGood",
            style: {
              left: `${qs}%`,
              top: `${Ps}%`,
              rotate: `${as}deg`
            },
            children: (0, Us.jsx)(is.b, {
              itemName: ss,
              amount: 0
            })
          }, Ms)
        }))
      })
    }
    const Hs = (0, as.memo)((function(ss) {
      let {
        item: Ms,
        below: qs,
        share: Ps
      } = ss;
      return (0, Us.jsx)("div", {
        className: "GreenvilleBackpackOre",
        style: {
          bottom: `calc(var(--rise) * ${qs})`,
          height: `calc(var(--rise) * ${Ps} + var(--slant))`
        },
        children: Array.from({
          length: 18
        }, ((ss, qs) => (0, Us.jsx)("div", {
          className: "GreenvilleBackpackOreTile",
          children: (0, Us.jsx)(is.b, {
            itemName: Ms,
            amount: 0
          })
        }, qs)))
      })
    }));
    var Ks = qs(74),
      ns = qs(25),
      Is = qs(2336),
      ks = qs(1467);
    const xs = [{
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

    function Ls(ss, Ms) {
      const qs = ss.getBoundingClientRect(),
        Ps = Ms.left + Ms.width / 2 - (qs.left + qs.width / 2);
      return ss.animate([{
        transform: `translate(${Ps}px, ${Ms.bottom-qs.bottom}px) scale(${Ms.width/qs.width})`
      }, {
        transform: "none"
      }], {
        duration: 480,
        easing: "cubic-bezier(0.34, 1.35, 0.64, 1)"
      })
    }

    function Ts(ss) {
      let {
        view: Ms,
        bursting: qs,
        leaving: Ps,
        bagRef: Ys,
        cornerBag: bs,
        leftFrom: gs
      } = ss;
      const {
        t: vs
      } = (0, ks.H)(), {
        isTouchScreen: Fs
      } = (0, ns.p)(["isTouchScreen"]), Xs = (0, as.useRef)(null), ds = (0, as.useRef)(qs).current;
      return (0, as.useLayoutEffect)((() => {
        const ss = Xs.current,
          Ms = ds || (0, zs.d)() ? null : Ls(ss, bs.current.getBoundingClientRect());
        return () => {
          gs.current = ss.getBoundingClientRect(), null === Ms || void 0 === Ms || Ms.cancel()
        }
      }), [ds, bs, gs]), (0, as.useLayoutEffect)((() => {
        if (!qs || (0, zs.d)()) return;
        const ss = Ys.current.animate(xs, {
          duration: 520,
          easing: "ease-out"
        });
        return () => {
          ss.cancel()
        }
      }), [qs, Ys]), (0, Ks.createPortal)((0, Us.jsxs)("div", {
        className: Bs()("GreenvilleBackpackSpotlight", {
          Basket: "basket" === Ms.bag,
          Bursting: qs,
          Leaving: Ps
        }),
        role: "status",
        children: [(0, Us.jsx)("span", {
          className: "GreenvilleBackpackSpotlightTitle FullyFancyText",
          children: vs("basket" === Ms.bag ? "greenvilleGame:basketFull" : "greenvilleGame:backpackFull")
        }), (0, Us.jsxs)("div", {
          className: "GreenvilleBackpackSpotlightStage",
          children: [(0, Us.jsx)("div", {
            className: "GreenvilleBackpackSpotlightGlow"
          }), (0, Us.jsx)("div", {
            className: "GreenvilleBackpackSpotlightRing"
          }), (0, Us.jsx)("div", {
            ref: Xs,
            className: "GreenvilleBackpackSpotlightMover",
            children: (0, Us.jsx)(Es, {
              ref: Ys,
              bag: Ms.bag,
              contents: Ms.contents,
              pile: Ms.pile,
              capacity: Ms.capacity,
              full: !qs
            })
          })]
        }), (0, Us.jsxs)("div", {
          className: "GreenvilleBackpackSpotlightPrompt SmallTextBold",
          children: ["basket" === Ms.bag && vs("greenvilleGame:basketReturnClerk"), "rucksack" === Ms.bag && Fs && vs("greenvilleGame:backpackReturnSurfaceTouch"), "rucksack" === Ms.bag && !Fs && (0, Us.jsxs)(Us.Fragment, {
            children: [(0, Us.jsx)(Is.e, {
              noaAction: "SpecialAction2"
            }), vs("greenvilleGame:backpackReturnSurface")]
          })]
        })]
      }), document.body)
    }
    var ls = qs(2375),
      As = qs(42670);
    const fs = [{
      transform: "scale(1.3)"
    }, {
      transform: "scale(1)"
    }];
    let Rs = 1;

    function ys(ss) {
      let {
        x: Ms,
        y: qs
      } = ss;
      return {
        x: Math.min(Math.max(Ms, 32), window.innerWidth - 32),
        y: Math.min(Math.max(qs, 32), window.innerHeight - 32)
      }
    }

    function Cs(ss) {
      let {
        unload: Ms,
        from: qs
      } = ss;
      const Ps = (0, Ds.c)(),
        [Ys, bs] = (0, as.useState)([]),
        [gs, vs] = (0, as.useState)([]),
        Fs = (0, as.useRef)(null),
        Xs = (0, as.useRef)(null === Ms || void 0 === Ms ? void 0 : Ms.token);
      (0, as.useLayoutEffect)((() => {
        if (null !== Ms && Ms.token !== Xs.current && (Xs.current = Ms.token, !Ps && !(0, zs.d)())) {
          const ss = function(ss, Ms) {
            const qs = Math.max(1, Math.min(4, Math.floor(14 / ss.items.length))),
              Ps = [];
            for (const [Ys, bs] of ss.items) {
              const ss = Math.min(bs, qs);
              for (let Ms = 0; Ms < ss; Ms++) Ps.push({
                item: Ys,
                gain: Ms === ss - 1 ? bs : null
              })
            }
            const as = {
              x: Ms.left + Ms.width / 2,
              y: Ms.top + .55 * Ms.height
            };
            return Ps.map(((ss, qs) => {
              let {
                item: Ys,
                gain: bs
              } = ss;
              const gs = (240 * (qs + .5) / Ps.length - 210 + 16 * (Math.random() - .5)) * Math.PI / 180,
                vs = Ms.height * (.6 + .35 * Math.random());
              return {
                id: Rs++,
                item: Ys,
                order: qs,
                from: as,
                burstTo: ys({
                  x: as.x + Math.cos(gs) * vs,
                  y: as.y + Math.sin(gs) * vs
                }),
                spinDeg: 540 * (Math.random() - .5),
                gain: bs
              }
            }))
          }(Ms, qs.current.getBoundingClientRect());
          bs((Ms => [...Ms, ...ss]))
        }
      }), [Ms]), (0, as.useEffect)((() => () => {
        var ss;
        null === (ss = Fs.current) || void 0 === ss || ss.cancel()
      }), []);
      const ds = (0, as.useCallback)(((ss, Ms) => {
          var qs;
          null !== Ms && void 0 !== Ms && Ms.slot && (null === (qs = Fs.current) || void 0 === qs || qs.cancel(), Fs.current = Ms.element.animate(fs, {
            duration: 200,
            easing: "ease-out"
          }));
          if (null !== Ms && null !== ss.gain) {
            const qs = Ms.element.getBoundingClientRect(),
              Ps = {
                id: ss.id,
                item: ss.item,
                count: ss.gain,
                at: {
                  x: qs.left + qs.width / 2,
                  y: qs.top
                }
              };
            vs((ss => [...ss, Ps]))
          }
          bs((Ms => Ms.filter((Ms => Ms.id !== ss.id))))
        }), []),
        os = (0, as.useCallback)((ss => {
          vs((Ms => Ms.filter((Ms => Ms.id !== ss))))
        }), []);
      return (0, Ks.createPortal)((0, Us.jsxs)(Us.Fragment, {
        children: [Ys.map((ss => (0, Us.jsx)(hs, {
          flight: ss,
          onLanded: ds
        }, ss.id))), gs.map((ss => (0, Us.jsxs)("div", {
          className: "GreenvilleBackpackGain SmallTextBold",
          style: {
            left: ss.at.x,
            top: ss.at.y
          },
          onAnimationEnd: () => {
            os(ss.id)
          },
          children: ["+", ss.count, (0, Us.jsx)("div", {
            className: "GreenvilleBackpackGainIcon",
            children: (0, Us.jsx)(is.b, {
              itemName: ss.item,
              amount: 0
            })
          })]
        }, ss.id)))]
      }), document.body)
    }

    function es(ss, Ms, qs) {
      let {
        x: Ps,
        y: as
      } = ss;
      return `translate(${Ps}px, ${as}px) scale(${Ms}) rotate(${qs}deg)`
    }

    function hs(ss) {
      let {
        flight: Ms,
        onLanded: qs
      } = ss;
      const Ps = (0, as.useRef)(null);
      return (0, as.useEffect)((() => {
        const {
          from: ss,
          burstTo: as,
          spinDeg: Ys,
          order: bs
        } = Ms, gs = Ps.current, vs = gs.animate([{
          transform: es(ss, .4, 0),
          opacity: 0
        }, {
          opacity: 1,
          offset: .2
        }, {
          transform: es(as, 1.3, Ys),
          opacity: 1
        }], {
          duration: 420,
          delay: 15 * bs,
          easing: "cubic-bezier(0.15, 0.85, 0.3, 1)",
          fill: "both"
        });
        let Fs = null;
        return vs.onfinish = () => {
          const ss = function(ss) {
            const Ms = ls.gameBridge.latest("hotbar").items.findIndex((Ms => (null === Ms || void 0 === Ms ? void 0 : Ms.name) === ss)),
              qs = -1 === Ms ? null : (0, As.e)(Ms);
            if (null !== qs) return {
              element: qs,
              slot: !0
            };
            const Ps = document.querySelector(".HotBar");
            return null === Ps ? null : {
              element: Ps,
              slot: !1
            }
          }(Ms.item);
          if (null === ss) return void qs(Ms, null);
          const Ps = ss.element.getBoundingClientRect();
          Fs = gs.animate([{
            transform: es(as, 1.3, Ys),
            easing: "ease-out"
          }, {
            transform: es({
              x: as.x,
              y: as.y - 24
            }, 1.4, 1.1 * Ys),
            offset: .3,
            easing: "cubic-bezier(0.55, 0, 1, 0.45)"
          }, {
            transform: es({
              x: Ps.left + Ps.width / 2,
              y: Ps.top + Ps.height / 2
            }, .6, 0)
          }], {
            duration: 460,
            delay: 140 + 60 * bs,
            fill: "both"
          }), Fs.onfinish = () => {
            qs(Ms, ss)
          }
        }, () => {
          vs.onfinish = null, vs.cancel(), null !== Fs && (Fs.onfinish = null, Fs.cancel())
        }
      }), [Ms, qs]), (0, Us.jsx)("div", {
        ref: Ps,
        className: "GreenvilleBackpackFlyingOut",
        children: (0, Us.jsx)(is.b, {
          itemName: Ms.item,
          amount: 0
        })
      })
    }
    const Ns = 1800,
      us = [{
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
      Vs = [{
        transform: "scale(1.3)"
      }, {
        transform: "scale(1)"
      }];
    let ws = 1;

    function rs(ss) {
      let {
        controller: Ms
      } = ss;
      (0, ts.i)(Xs, null), (0, as.useEffect)(cs, []);
      const qs = Ms.getView();
      return null === qs ? null : (0, Us.jsx)(Os.g, {
        placement: "bottomLeft",
        children: (0, Us.jsx)(ms, {
          view: qs
        })
      })
    }

    function ms(ss) {
      let {
        view: Ms
      } = ss;
      const qs = (0, Ds.c)(),
        [Ps, Ys] = (0, as.useState)([]),
        bs = (0, as.useRef)(null),
        gs = (0, as.useRef)(null),
        vs = (0, as.useRef)(null),
        Fs = (0, as.useRef)(null),
        Xs = (0, as.useRef)([]),
        ds = (0, as.useRef)({
          arrival: Ms.arrival,
          showToken: Ms.showToken
        }),
        {
          arrival: os,
          showToken: Os,
          unload: ts
        } = Ms,
        Gs = null !== ts && ts.bursting;
      (0, as.useLayoutEffect)((() => {
        var ss;
        if (Os !== ds.current.showToken) Ys([]);
        else if (null !== os && os.token !== (null === (ss = ds.current.arrival) || void 0 === ss ? void 0 : ss.token) && !(0, zs.d)()) {
          const ss = {
            id: ws++,
            item: os.item,
            fromShards: os.fromShards,
            driftEm: 1.4 * (Math.random() - .5),
            spinDeg: 70 * (Math.random() - .5)
          };
          Ys((Ms => Ms.length < 6 ? [...Ms, ss] : Ms))
        }
        ds.current = {
          arrival: os,
          showToken: Os
        }
      }), [os, Os]), (0, as.useEffect)((() => () => {
        for (const ss of Xs.current) ss.cancel()
      }), []);
      const Zs = (0, as.useCallback)((() => {
          for (const ss of Xs.current) ss.cancel();
          Xs.current = [bs.current.animate(us, {
            duration: 300,
            easing: "ease-out"
          }), Fs.current.animate(Vs, {
            duration: 220,
            easing: "ease-out"
          })]
        }), []),
        Qs = (0, as.useCallback)((ss => {
          Ys((Ms => Ms.filter((Ms => Ms.id !== ss)))), Zs()
        }), [Zs]),
        Ws = Ms.total - Ps.length,
        cs = Ws >= Ms.capacity,
        Ss = function(ss) {
          const [Ms, qs] = (0, as.useState)(null);
          return (0, as.useLayoutEffect)((() => {
            if (!ss) return void qs(null);
            qs("shown");
            const Ms = window.setTimeout((() => {
                qs("leaving")
              }), Ns),
              Ps = window.setTimeout((() => {
                qs(null)
              }), 2050);
            return () => {
              window.clearTimeout(Ms), window.clearTimeout(Ps)
            }
          }), [ss]), Ms
        }("basket" === Ms.bag && cs),
        ps = !qs && ("basket" === Ms.bag ? null !== Ss : cs || Gs);
      (0, as.useLayoutEffect)((() => {
        const ss = vs.current;
        if (ps || null === ss) return;
        if (vs.current = null, (0, zs.d)()) return;
        const Ms = Ls(bs.current, ss);
        return () => {
          Ms.cancel()
        }
      }), [ps]);
      const Hs = Ms.contents.map((ss => {
          let [qs, as, Ys] = ss;
          const bs = Ps.filter((ss => ss.item === qs)),
            gs = bs.some((ss => ss.fromShards));
          return [qs, as - bs.length, gs ? Ms.shardsPerItem : Ys]
        })),
        Ks = Hs.filter((ss => {
          let [, Ms, qs] = ss;
          return Ms > 0 || qs > 0
        })).reverse().slice(0, 4);
      return (0, Us.jsxs)("div", {
        className: Bs()("GreenvilleBackpack", {
          Basket: "basket" === Ms.bag,
          Away: ps
        }),
        children: [(0, Us.jsxs)("div", {
          className: "GreenvilleBackpackCount SmallTextBold",
          children: [(0, Us.jsx)("span", {
            ref: Fs,
            className: Bs()("GreenvilleBackpackTotal", {
              Full: cs
            }),
            children: Ws
          }), (0, Us.jsxs)("span", {
            className: "GreenvilleBackpackCapacity",
            children: ["/ ", Ms.capacity]
          })]
        }), (0, Us.jsxs)("div", {
          className: "GreenvilleBackpackRow",
          children: [(0, Us.jsx)(Es, {
            ref: bs,
            bag: Ms.bag,
            contents: Hs,
            pile: Ms.pile.slice(0, Ms.pile.length - Ps.length),
            capacity: Ms.capacity,
            full: cs,
            children: Ps.map((ss => (0, Us.jsx)(MM, {
              drop: ss,
              onLanded: Qs
            }, ss.id)))
          }), ps && (0, Us.jsx)(Ts, {
            view: Ms,
            bursting: Gs,
            leaving: "leaving" === Ss,
            bagRef: gs,
            cornerBag: bs,
            leftFrom: vs
          }), (0, Us.jsx)(Cs, {
            unload: ts,
            from: ps ? gs : bs
          }), (0, Us.jsx)("div", {
            className: "GreenvilleBackpackInfo",
            children: Ks.length > 0 && (0, Us.jsx)("div", {
              className: "GreenvilleBackpackTallies",
              children: Ks.map((ss => {
                let [qs, Ps, as] = ss;
                return (0, Us.jsxs)("div", {
                  className: "GreenvilleBackpackTally",
                  children: [(0, Us.jsx)("div", {
                    className: "GreenvilleBackpackTallyIcon",
                    children: (0, Us.jsx)(is.b, {
                      itemName: qs,
                      amount: 0
                    })
                  }), Ps > 0 && (0, Us.jsxs)("span", {
                    className: "SmallTextBold",
                    children: ["\xd7", Ps]
                  }), as > 0 && (0, Us.jsx)(sM, {
                    shards: as,
                    shardsPerItem: Ms.shardsPerItem
                  })]
                }, qs)
              }))
            })
          })]
        })]
      })
    }

    function sM(ss) {
      let {
        shards: Ms,
        shardsPerItem: qs
      } = ss;
      return (0, Us.jsx)("div", {
        className: "GreenvilleBackpackShards",
        children: Array.from({
          length: qs
        }, ((ss, qs) => (0, Us.jsx)("span", {
          className: Bs()("GreenvilleBackpackShard", {
            Filled: qs < Ms
          })
        }, qs)))
      })
    }

    function MM(ss) {
      let {
        drop: Ms,
        onLanded: qs
      } = ss;
      const Ps = (0, as.useRef)(null);
      return (0, as.useLayoutEffect)((() => {
        const {
          driftEm: ss,
          spinDeg: as
        } = Ms, Ys = Ps.current.animate([{
          transform: `translate(${ss}em, -3.2em) rotate(${as}deg) scale(1.2)`,
          opacity: 0
        }, {
          transform: `translate(${.7*ss}em, -2.4em) rotate(${.7*as}deg) scale(1.1)`,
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
        return Ys.onfinish = () => {
          qs(Ms.id)
        }, () => {
          Ys.onfinish = null, Ys.cancel()
        }
      }), [Ms, qs]), (0, Us.jsx)("div", {
        ref: Ps,
        className: "GreenvilleBackpackFalling",
        children: (0, Us.jsx)(is.b, {
          itemName: Ms.item,
          amount: 0
        })
      })
    }
    var qM = qs(36488),
      PM = qs(3819),
      aM = qs(36479);
    const YM = "gold",
      bM = "Gold Coin";

    function gM() {
      var ss, Ms;
      return null !== (ss = null === (Ms = (0, PM.i)("currencyAmounts")) || void 0 === Ms ? void 0 : Ms[YM].amount) && void 0 !== ss ? ss : 0
    }
    const vM = [{
        transform: "scale(1.18)"
      }, {
        transform: "scale(1)"
      }],
      FM = [{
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
    let zM = 1;

    function XM(ss) {
      var Ms;
      let {
        sounds: qs
      } = ss;
      const Ps = null === (Ms = (0, PM.i)("currencyAmounts")) || void 0 === Ms ? void 0 : Ms[YM];
      return !Ps || Ps.hidden ? null : (0, Us.jsx)(dM, {
        gold: Ps.amount,
        sounds: qs
      })
    }

    function dM(ss) {
      let {
        gold: Ms,
        sounds: qs
      } = ss;
      const Ps = (0, Ds.c)(),
        [Ys, bs] = (0, as.useState)([]),
        gs = (0, as.useRef)(null),
        vs = (0, as.useRef)(null),
        Fs = (0, as.useRef)(null),
        Xs = (0, as.useRef)(null),
        ds = (0, as.useRef)(Ms);
      (0, as.useLayoutEffect)((() => {
        const ss = Ms - ds.current;
        if (ds.current = Ms, !(ss <= 0) && (qs.onGain(), !Ps && !(0, zs.d)())) {
          const Ms = function(ss) {
            const Ms = Math.max(1, Math.min(8, Math.floor(ss))),
              qs = Math.floor(ss / Ms),
              Ps = [];
            for (let as = 0; as < Ms; as++) {
              const Ys = -Math.PI / 2 + (1 === Ms ? 0 : 2.4 * (as / (Ms - 1) - .5)) + .3 * (Math.random() - .5),
                bs = 40 + 35 * Math.random();
              Ps.push({
                id: zM++,
                burst: {
                  x: Math.cos(Ys) * bs,
                  y: Math.sin(Ys) * bs
                },
                gold: as === Ms - 1 ? ss - qs * (Ms - 1) : qs,
                delayMs: 45 * as,
                step: as,
                steps: Ms
              })
            }
            return Ps
          }(ss);
          bs((ss => [...ss, ...Ms.slice(0, Math.max(0, 24 - ss.length))]))
        }
      }), [Ms]), (0, as.useEffect)((() => () => {
        var ss;
        null === (ss = Fs.current) || void 0 === ss || ss.cancel()
      }), []), (0, as.useLayoutEffect)((() => () => {
        aM.c.setInFlight(YM, 0)
      }), []);
      const os = (0, as.useCallback)(((ss, Ms) => {
          Xs.current = Ms, qs.onCoinLanded(ss.step, ss.steps), bs((Ms => Ms.filter((Ms => {
            let {
              id: qs
            } = Ms;
            return qs !== ss.id
          }))))
        }), [qs]),
        Bs = Ys.length,
        Os = (0, as.useRef)(Bs);
      (0, as.useEffect)((() => {
        var ss, Ms;
        Bs < Os.current && (null === (ss = Fs.current) || void 0 === ss || ss.cancel(), Fs.current = (null !== (Ms = Xs.current) && void 0 !== Ms ? Ms : gs.current).animate(0 === Bs ? FM : vM, {
          duration: 0 === Bs ? 380 : 160,
          easing: "ease-out"
        }));
        Os.current = Bs
      }), [Bs]);
      const ts = Ys.reduce(((ss, Ms) => ss + Ms.gold), 0);
      return (0, as.useLayoutEffect)((() => {
        aM.c.setInFlight(YM, ts)
      }), [ts]), (0, Us.jsxs)(Us.Fragment, {
        children: [(0, Us.jsx)("div", {
          className: "GreenvilleGoldPurse",
          children: (0, Us.jsxs)("div", {
            ref: gs,
            className: "GreenvilleGoldPurseBody",
            children: [(0, Us.jsx)("span", {
              ref: vs,
              className: "GreenvilleGoldPurseIcon",
              children: (0, Us.jsx)(is.b, {
                itemName: bM,
                amount: 0
              })
            }), (0, Us.jsx)("span", {
              className: "GreenvilleGoldPurseAmount SmallTextBold",
              children: (0, qM.h)(Math.max(0, Ms - ts))
            })]
          })
        }), (0, Ks.createPortal)(Ys.map((ss => (0, Us.jsx)(oM, {
          coin: ss,
          target: vs,
          onLanded: os
        }, ss.id))), document.body)]
      })
    }

    function oM(ss) {
      let {
        coin: Ms,
        target: qs,
        onLanded: Ps
      } = ss;
      const Ys = (0, as.useRef)(null),
        [bs] = (0, as.useState)((() => aM.c.getLanding(YM))),
        [gs, vs] = (0, as.useState)(null !== bs);
      return (0, as.useEffect)((() => {
        const ss = (null !== bs && void 0 !== bs ? bs : qs.current).getBoundingClientRect(),
          {
            burst: as
          } = Ms,
          gs = window.innerWidth / 2,
          Fs = window.innerHeight / 2,
          zs = ss.left + ss.width / 2,
          Xs = ss.top + ss.height / 2,
          ds = Ys.current.animate([{
            transform: `translate(${gs}px, ${Fs}px) scale(0.3)`,
            opacity: 0,
            easing: "ease-out"
          }, {
            transform: `translate(${gs+.7*as.x}px, ${Fs+.7*as.y}px) scale(1.25)`,
            opacity: 1,
            offset: .15,
            easing: "ease-out"
          }, {
            transform: `translate(${gs+as.x}px, ${Fs+as.y}px) scale(1)`,
            offset: .35,
            easing: "ease-in-out"
          }, {
            transform: `translate(${gs+as.x}px, ${Fs+as.y+6}px) scale(1)`,
            offset: .45,
            easing: "cubic-bezier(0.55, 0, 1, 0.45)"
          }, {
            transform: `translate(${zs}px, ${Xs}px) scale(0.6)`,
            opacity: 1
          }], {
            duration: 950,
            delay: Ms.delayMs,
            fill: "both"
          });
        let os = ds;
        os.onfinish = () => {
          Ps(Ms, bs)
        };
        const Bs = aM.c.subscribe((() => {
          var ss;
          if (null === bs || os !== ds || aM.c.hasLanding(YM, bs)) return;
          const as = qs.current.getBoundingClientRect();
          ds.commitStyles(), os = Ys.current.animate([{
            transform: `translate(${as.left+as.width/2}px, ${as.top+as.height/2}px) scale(0.6)`,
            opacity: 1
          }], {
            duration: Math.max(150, 950 + Ms.delayMs - Number(null !== (ss = ds.currentTime) && void 0 !== ss ? ss : 0)),
            easing: "ease-in",
            fill: "both"
          }), os.onfinish = () => {
            Ps(Ms, null)
          }, ds.onfinish = null, ds.cancel(), vs(!1)
        }));
        return () => {
          Bs(), os.onfinish = null, os.cancel()
        }
      }), [Ms, qs, bs, Ps]), (0, Us.jsx)("div", {
        ref: Ys,
        className: Bs()("GreenvilleGoldCoin", {
          IntoMenu: gs
        }),
        children: (0, Us.jsx)(is.b, {
          itemName: bM,
          amount: 0
        })
      })
    }
    var BM = qs(41539);
    class OM {
      constructor(ss) {
        this.onTimedOut = ss, this.timer = null, this.onTimeout = () => {
          this.timer = null, this.onTimedOut()
        }
      }
      start() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : BM.b;
        this.timer ??= setTimeout(this.onTimeout, ss)
      }
      restart() {
        this.stop(), this.start()
      }
      stop() {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null)
      }
    }
    class JM {
      constructor(ss, Ms) {
        this.send = ss, this.onAnswersTimedOut = Ms, this.unanswered = [], this.nextId = 0, this.answerTimer = void 0, this.onAnswerTimeout = () => {
          const ss = performance.now();
          for (; this.unanswered.length > 0 && ss - this.unanswered[0].sentAtMs >= BM.b;) this.unanswered.shift();
          this.waitForOldest(), this.onAnswersTimedOut()
        }, this.answerTimer = new OM(this.onAnswerTimeout)
      }
      getPending() {
        return this.unanswered.map((ss => {
          let {
            request: Ms
          } = ss;
          return Ms
        }))
      }
      FX() {
        return 0 === this.unanswered.length
      }
      push(ss) {
        const Ms = this.nextId++;
        this.unanswered.push({
          request: ss,
          id: Ms,
          sentAtMs: performance.now()
        }), this.answerTimer.start(), this.send(ss, Ms)
      }
      takeAnswer(ss) {
        const Ms = this.unanswered.findIndex((Ms => Ms.id === ss));
        if (-1 === Ms) return null;
        const {
          request: qs
        } = this.unanswered[Ms];
        return this.unanswered.splice(0, Ms + 1), this.waitForOldest(), qs
      }
      clear() {
        this.unanswered = [], this.answerTimer.stop()
      }
      waitForOldest() {
        this.answerTimer.stop(), this.unanswered.length > 0 && this.answerTimer.start(Math.max(0, this.unanswered[0].sentAtMs + BM.b - performance.now()))
      }
    }
    class iM {
      constructor(ss, Ms, qs) {
        this.confirmed = ss, this.send = Ms, this.onAnswersTimedOut = qs, this.sent = void 0, this.fb = void 0, this.nextId = 0, this.answerTimer = void 0, this.onAnswerTimeout = () => {
          this.sendHeld() || this.onAnswersTimedOut()
        }, this.answerTimer = new OM(this.onAnswerTimeout)
      }
      confirm(ss) {
        this.confirmed = ss
      }
      getLastPending() {
        var ss, Ms;
        return null !== (ss = this.fb) && void 0 !== ss ? ss : null === (Ms = this.sent) || void 0 === Ms ? void 0 : Ms.Jo
      }
      getLatest() {
        var ss;
        return null !== (ss = this.getLastPending()) && void 0 !== ss ? ss : this.confirmed
      }
      FX() {
        return void 0 === this.sent
      }
      push(ss) {
        void 0 === this.sent ? this.sendPick(ss) : this.fb = ss
      }
      takeAnswer(ss, Ms) {
        var qs;
        this.confirmed = Ms, ss === (null === (qs = this.sent) || void 0 === qs ? void 0 : qs.id) && (this.answerTimer.stop(), this.sendHeld())
      }
      clear() {
        this.sent = void 0, this.fb = void 0, this.answerTimer.stop()
      }
      sendPick(ss) {
        this.sent = {
          Jo: ss,
          id: this.nextId++
        }, this.answerTimer.restart(), this.send(ss, this.sent.id)
      }
      sendHeld() {
        const ss = this.fb;
        return this.sent = void 0, this.fb = void 0, void 0 !== ss && ss !== this.confirmed && (this.sendPick(ss), !0)
      }
    }
    class DM {
      constructor(ss, Ms, qs) {
        this.closed = ss, this.ez = Ms, this.menu = qs, this.view = void 0, this.dismiss = () => {
          this.closePanel() && this.menu.dismiss()
        }, this.onMenuClosed = () => {
          this.closePanel()
        }, this.view = ss
      }
      getView() {
        return this.view
      }
      show(ss) {
        this.set(ss), this.menu.open(this)
      }
      close() {
        this.closePanel() && this.menu.close()
      }
      set(ss) {
        this.view = ss, this.ez(ss)
      }
      closePanel() {
        return !!this.view.open && (this.dropPresses(), this.set(this.closed), !0)
      }
    }
    const tM = "greenvilleDepotView",
      GM = {
        open: !1,
        explosives: [],
        picked: 0,
        selected: 0,
        level: 1,
        line: "demolitionDepotIntro"
      };
    class ZM extends DM {
      constructor(ss, Ms, qs) {
        super(GM, ss, Ms), this.picks = void 0, this.select = ss => {
          this.set({
            ...this.getView(),
            selected: ss
          })
        }, this.Jo = ss => {
          const Ms = this.getView();
          ss !== Ms.picked && (this.picks.push(ss), this.set({
            ...Ms,
            picked: ss,
            line: "demolitionGrubnikPicked"
          }))
        }, this.onAnswersTimedOut = () => {
          const ss = this.getView();
          ss.open && this.set({
            ...ss,
            picked: this.picks.getLatest()
          })
        }, this.picks = new iM(0, qs, this.onAnswersTimedOut)
      }
      BX(ss) {
        if ("openDepot" === ss[0]) {
          const Ms = ss[4];
          null !== Ms && this.picks.takeAnswer(Ms, ss[2]);
          const qs = this.getView();
          if (null !== Ms && !qs.open) return;
          this.picks.confirm(ss[2]);
          const Ps = this.picks.getLatest(),
            as = !qs.open;
          this.show({
            open: !0,
            explosives: ss[1],
            picked: Ps,
            selected: as ? Ps : qs.selected,
            level: ss[3],
            line: as ? "demolitionDepotIntro" : qs.line
          })
        } else "closeDepot" !== ss[0] && "hide" !== ss[0] || this.close()
      }
      dropPresses() {
        this.picks.clear()
      }
    }
    var UM = qs(1713),
      QM = qs(1785),
      WM = qs(36453),
      EM = qs(5124),
      cM = qs(2334),
      SM = qs(5876);

    function pM(ss) {
      var Ms;
      let {
        item: qs,
        className: Ps
      } = ss;
      return (0, Us.jsx)(cM.c, {
        className: Ps,
        text: null !== (Ms = (0, WM.displayNameOf)((0, EM.e)(qs))) && void 0 !== Ms ? Ms : qs
      })
    }

    function HM(ss) {
      let {
        item: Ms
      } = ss;
      return (0, Us.jsx)(is.b, {
        itemName: Ms,
        amount: 0
      })
    }

    function KM(ss) {
      let {
        open: Ms,
        onDismiss: qs,
        title: Ps,
        className: as,
        headerExtra: Ys,
        tabs: bs,
        status: gs,
        children: vs
      } = ss;
      const Fs = `${as}Title`;
      return (0, Us.jsx)(SM.b, {
        show: Ms,
        close: qs,
        togglePointerLock: !1,
        ignorePressesAsShown: !0,
        className: "GreenvilleBoardOverlay",
        children: (0, Us.jsxs)("section", {
          className: Bs()("GreenvilleBoard", as),
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": Fs,
          children: [(0, Us.jsxs)("header", {
            className: "GreenvilleBoardHeader",
            children: [(0, Us.jsx)("h2", {
              id: Fs,
              className: "VisuallyHidden",
              children: Ps
            }), Ys, (0, Us.jsx)(QM.f, {
              onClick: qs
            })]
          }), bs, (0, Us.jsx)("div", {
            className: "GreenvilleBoardBody",
            children: vs
          }), gs && (0, Us.jsxs)("footer", {
            className: "GreenvilleBoardStatus",
            children: [(0, Us.jsx)("span", {
              className: "GreenvilleBoardSpeaker",
              children: gs.speaker
            }), gs.line]
          })]
        })
      })
    }

    function nM(ss) {
      let {
        tabs: Ms,
        selected: qs,
        onSelect: Ps
      } = ss;
      return (0, Us.jsx)("nav", {
        className: "GreenvilleBoardTabs",
        "data-pad-tabs": "1",
        children: Ms.map((ss => {
          const Ms = ss.id === qs;
          return (0, Us.jsxs)("button", {
            type: "button",
            className: Bs()("GreenvilleBoardTab", {
              Selected: Ms
            }),
            "aria-pressed": Ms,
            "data-pad-tab": !0,
            "data-pad-selected": Ms ? "true" : void 0,
            onClick: () => {
              Ps(ss.id)
            },
            children: [ss.label, ss.badge]
          }, ss.id)
        }))
      })
    }

    function IM(ss) {
      let {
        className: Ms,
        roomy: qs = !1,
        children: Ps
      } = ss;
      return (0, Us.jsx)("div", {
        className: Bs()("GreenvilleBoardTiles", Ms, {
          Roomy: qs
        }),
        style: qs ? {
          "--tile-columns": (Ys = as.Children.count(Ps), Ys <= 3 ? Ys : Math.min(4, Math.ceil(Ys / 2)))
        } : void 0,
        "data-pad-select-on-focus": !0,
        children: Ps
      });
      var Ys
    }

    function kM(ss) {
      let {
        icon: Ms,
        name: qs,
        selected: Ps,
        locked: as = !1,
        className: Ys,
        onSelect: bs,
        children: gs
      } = ss;
      return (0, Us.jsxs)("button", {
        type: "button",
        className: Bs()("GreenvilleBoardTile", Ys, {
          Selected: Ps,
          Locked: as
        }),
        "aria-pressed": Ps,
        "data-pad-default-focus": Ps || void 0,
        onClick: bs,
        children: [(0, Us.jsx)("span", {
          className: "GreenvilleBoardTileIcon",
          children: Ms
        }), (0, Us.jsx)("span", {
          className: "GreenvilleBoardTileName",
          children: qs
        }), gs]
      })
    }

    function xM(ss) {
      let {
        icon: Ms,
        name: qs,
        badges: Ps,
        children: as
      } = ss;
      return (0, Us.jsxs)("section", {
        className: "GreenvilleBoardDetail",
        children: [(0, Us.jsxs)("header", {
          className: "GreenvilleBoardDetailHeader",
          children: [(0, Us.jsx)("span", {
            className: "GreenvilleBoardDetailHero",
            children: (0, Us.jsx)("span", {
              className: "GreenvilleBoardDetailIcon",
              children: Ms
            })
          }), (0, Us.jsxs)("div", {
            className: "GreenvilleBoardDetailHeading",
            children: [(0, Us.jsx)("h3", {
              children: qs
            }), Ps && (0, Us.jsx)("span", {
              className: "GreenvilleBoardDetailBadges",
              children: Ps
            })]
          })]
        }), as]
      })
    }

    function LM(ss) {
      let {
        level: Ms
      } = ss;
      const {
        t: qs
      } = (0, ks.H)();
      return (0, Us.jsxs)("span", {
        className: "GreenvilleBoardBadge Muted",
        children: [(0, Us.jsx)(UM.c, {
          name: "lock"
        }), qs("greenvilleGame:boardLevelBadge", {
          level: Ms
        })]
      })
    }

    function TM() {
      const {
        t: ss
      } = (0, ks.H)();
      return (0, Us.jsx)("span", {
        className: "GreenvilleBoardBadge",
        children: ss("greenvilleGame:demolitionDepotPicked")
      })
    }

    function lM(ss) {
      let {
        line: Ms,
        picked: qs,
        level: Ps
      } = ss;
      const as = Ms[3];
      return (0, Us.jsxs)(Us.Fragment, {
        children: [qs && (0, Us.jsx)(TM, {}), as > Ps && (0, Us.jsx)(LM, {
          level: as
        })]
      })
    }

    function AM(ss) {
      let {
        view: Ms,
        controller: qs
      } = ss;
      const {
        t: Ps
      } = (0, ks.H)(), as = Ms.selected, Ys = Ms.explosives[as], [bs, gs, vs, Fs, zs] = Ys, Xs = as === Ms.picked, ds = Fs > Ms.level;
      return (0, Us.jsxs)(xM, {
        icon: (0, Us.jsx)(HM, {
          item: bs
        }),
        name: Ps(`greenvilleGame:${gs}`),
        badges: ds && (0, Us.jsx)(LM, {
          level: Fs
        }),
        children: [(0, Us.jsx)("p", {
          className: "GreenvilleBoardDescription",
          children: Ps(`greenvilleGame:${vs}`)
        }), (0, Us.jsx)("p", {
          className: "GreenvilleDepotStencil",
          children: Ps("greenvilleGame:demolitionDepotMaxLive", {
            count: zs
          })
        }), (0, Us.jsxs)("div", {
          className: "GreenvilleBoardActions",
          children: [Xs && (0, Us.jsx)("span", {
            className: "GreenvilleDepotLoaded",
            children: Ps("greenvilleGame:demolitionDepotPicked")
          }), !Xs && (0, Us.jsx)(QM.c, {
            disabled: ds,
            onClick: () => {
              qs.Jo(as)
            },
            children: Ps("greenvilleGame:demolitionDepotLoad")
          }), ds && (0, Us.jsx)("span", {
            className: "GreenvilleBoardHint",
            children: Ps("greenvilleGame:demolitionDepotLocked", {
              level: Fs
            })
          })]
        })]
      })
    }

    function fM(ss) {
      let {
        controller: Ms
      } = ss;
      const qs = (0, ts.i)(tM, Ms.getView()),
        {
          t: Ps
        } = (0, ks.H)();
      return 0 === qs.explosives.length ? null : (0, Us.jsxs)(KM, {
        open: qs.open,
        onDismiss: Ms.dismiss,
        title: Ps("greenvilleGame:demolitionDepotTitle"),
        className: "GreenvilleDepotBoard",
        headerExtra: (0, Us.jsx)("span", {
          className: "GreenvilleBoardLevel",
          children: Ps("greenvilleGame:demolitionDepotLevel", {
            level: qs.level
          })
        }),
        status: {
          speaker: Ps("greenvilleGame:demolitionGrubnikName"),
          line: Ps(`greenvilleGame:${qs.line}`)
        },
        children: [(0, Us.jsx)(IM, {
          roomy: !0,
          children: qs.explosives.map(((ss, as) => {
            const [Ys, bs, gs, vs, Fs] = ss;
            return (0, Us.jsxs)(kM, {
              icon: (0, Us.jsx)(HM, {
                item: Ys
              }),
              name: Ps(`greenvilleGame:${bs}`),
              selected: as === qs.selected,
              locked: vs > qs.level,
              className: Bs()("GreenvilleDepotCrate", {
                Picked: as === qs.picked
              }),
              onSelect: () => {
                Ms.select(as)
              },
              children: [(0, Us.jsx)(lM, {
                line: ss,
                picked: as === qs.picked,
                level: qs.level
              }), (0, Us.jsx)("span", {
                className: "GreenvilleDepotStencil",
                children: Ps("greenvilleGame:demolitionDepotMaxLive", {
                  count: Fs
                })
              }), (0, Us.jsx)("span", {
                className: "GreenvilleDepotBlurb",
                children: Ps(`greenvilleGame:${gs}`)
              })]
            }, Ys)
          }))
        }), (0, Us.jsx)(AM, {
          view: qs,
          controller: Ms
        })]
      })
    }
    const RM = "greenvilleGarageView",
      yM = {
        open: !1,
        cars: [],
        out: null,
        awaiting: !1,
        selected: null,
        line: "dealershipGarageIntro"
      };
    class CM extends DM {
      constructor(ss, Ms, qs) {
        super(yM, ss, Ms), this.picks = void 0, this.select = ss => {
          this.set({
            ...this.getView(),
            selected: ss
          })
        }, this.Jo = ss => {
          ss !== this.picks.getLastPending() && (this.picks.push(ss), this.set({
            ...this.getView(),
            out: ss,
            awaiting: !this.picks.FX(),
            line: "dealershipGarageTip"
          }))
        }, this.onAnswersTimedOut = () => {
          const ss = this.getView();
          ss.open && this.set({
            ...ss,
            out: this.picks.getLatest(),
            awaiting: !this.picks.FX()
          })
        }, this.picks = new iM(null, qs, this.onAnswersTimedOut)
      }
      BX(ss) {
        if ("open" === ss[0]) {
          var Ms;
          const qs = ss[3];
          null !== qs && this.picks.takeAnswer(qs, ss[2]);
          const Ps = this.getView();
          if (null !== qs && !Ps.open) return;
          this.picks.confirm(ss[2]);
          const as = ss[1],
            Ys = this.picks.getLatest(),
            bs = !Ps.open;
          this.show({
            open: !0,
            cars: as,
            out: Ys,
            awaiting: !this.picks.FX(),
            selected: bs ? null !== (Ms = null !== Ys && void 0 !== Ys ? Ys : as[0]) && void 0 !== Ms ? Ms : null : Ps.selected,
            line: bs ? "dealershipGarageIntro" : Ps.line
          })
        } else this.close()
      }
      dropPresses() {
        this.picks.clear()
      }
    }

    function eM() {
      const {
        t: ss
      } = (0, ks.H)();
      return (0, Us.jsx)("span", {
        className: "GreenvilleBoardBadge",
        children: ss("greenvilleGame:dealershipGarageOut")
      })
    }

    function hM(ss) {
      let {
        car: Ms,
        out: qs,
        awaiting: Ps,
        controller: as
      } = ss;
      const {
        t: Ys
      } = (0, ks.H)();
      return (0, Us.jsx)(xM, {
        icon: (0, Us.jsx)(HM, {
          item: Ms
        }),
        name: (0, Us.jsx)(pM, {
          item: Ms
        }),
        children: (0, Us.jsxs)("div", {
          className: "GreenvilleBoardActions",
          children: [qs && (0, Us.jsx)("span", {
            className: "GreenvilleGarageOutStamp",
            children: Ys("greenvilleGame:dealershipGarageOut")
          }), (0, Us.jsx)(QM.c, {
            disabled: qs && Ps,
            onClick: () => {
              as.Jo(Ms)
            },
            children: Ys(qs ? "greenvilleGame:dealershipGarageBringBack" : "greenvilleGame:dealershipGarageTakeOut")
          })]
        })
      })
    }

    function NM(ss) {
      let {
        controller: Ms
      } = ss;
      const qs = (0, ts.i)(RM, Ms.getView()),
        {
          t: Ps
        } = (0, ks.H)(),
        as = 0 === qs.cars.length;
      return (0, Us.jsxs)(KM, {
        open: qs.open,
        onDismiss: Ms.dismiss,
        title: Ps("greenvilleGame:dealershipGarageTitle"),
        className: "GreenvilleGarageBoard",
        status: {
          speaker: Ps("greenvilleGame:dealershipDelName"),
          line: Ps(as ? "greenvilleGame:dealershipGarageEmpty" : `greenvilleGame:${qs.line}`)
        },
        children: [!as && (0, Us.jsx)(IM, {
          roomy: !0,
          children: qs.cars.map((ss => {
            const Ps = ss === qs.out;
            return (0, Us.jsx)(kM, {
              icon: (0, Us.jsx)(HM, {
                item: ss
              }),
              name: (0, Us.jsx)(pM, {
                item: ss
              }),
              selected: ss === qs.selected,
              className: Bs()("GreenvilleGarageBay", {
                Out: Ps
              }),
              onSelect: () => {
                Ms.select(ss)
              },
              children: Ps && (0, Us.jsx)(eM, {})
            }, ss)
          }))
        }), null !== qs.selected && (0, Us.jsx)(hM, {
          car: qs.selected,
          out: qs.selected === qs.out,
          awaiting: qs.awaiting,
          controller: Ms
        })]
      })
    }
    const uM = {
        kind: "intro"
      },
      VM = {
        open: !1,
        orders: [],
        tracked: null,
        sellLines: [],
        level: 1,
        delivering: [],
        tab: "orders",
        selectedSlot: 0,
        selectedWood: 0,
        line: uM
      };

    function wM(ss) {
      let [Ms, qs, Ps, as, Ys, bs] = ss;
      return {
        slot: Ms,
        titleKey: qs,
        items: Ps,
        exp: as,
        gold: Ys,
        ug: bs,
        ready: Ps.every((ss => {
          let [, Ms, qs] = ss;
          return qs >= Ms
        }))
      }
    }

    function rM(ss, Ms) {
      return "sell" === Ms.action ? function(ss, Ms) {
        const qs = ss.sellLines.map((ss => {
          const [qs, , Ps] = ss;
          return null !== Ms && Ms !== qs ? ss : [qs, 0, Ps]
        }));
        return {
          ...ss,
          sellLines: qs
        }
      }(ss, Ms.item) : "accept" === Ms.action ? function(ss, Ms) {
        var qs;
        const Ps = ss.orders[Ms];
        return {
          ...ss,
          tracked: null !== (qs = ss.tracked) && void 0 !== qs ? qs : Ms,
          orders: ss.orders.map((ss => ss === Ps ? {
            ...ss,
            ug: !0
          } : ss)),
          sellLines: ss.sellLines.map((ss => {
            const [Ms, qs, as] = ss, Ys = Ps.items.find((ss => {
              let [qs] = ss;
              return qs === Ms
            }));
            return void 0 === Ys ? ss : [Ms, Math.max(0, qs - Ys[1]), as]
          }))
        }
      }(ss, Ms.slot) : "track" === Ms.action ? {
        ...ss,
        tracked: Ms.slot
      } : {
        ...ss,
        delivering: [...ss.delivering, Ms.slot]
      }
    }
    const jM = "greenvilleLumberMillView",
      mM = "greenvilleLumberTrackerView";
    class sq extends DM {
      constructor(ss, Ms, qs, Ps) {
        super(VM, ss, qs), this.publishTracker = Ms, this.board = null, this.commands = void 0, this.tracker = null, this.tab = "orders", this.selectedSlot = 0, this.selectedWood = 0, this.line = uM, this.selectTab = ss => {
          this.tab = ss, this.set({
            ...this.getView(),
            tab: ss
          })
        }, this.selectOrder = ss => {
          this.selectedSlot = ss, this.set({
            ...this.getView(),
            selectedSlot: ss
          })
        }, this.selectWood = ss => {
          this.selectedWood = ss, this.set({
            ...this.getView(),
            selectedWood: ss
          })
        }, this.accept = ss => {
          this.findOrder(ss).ug || this.queue({
            action: "accept",
            slot: ss
          })
        }, this.track = ss => {
          this.getView().tracked !== ss && this.findOrder(ss).ug && this.queue({
            action: "track",
            slot: ss
          })
        }, this.deliver = ss => {
          const Ms = this.findOrder(ss);
          Ms.ug && Ms.ready && !this.getView().delivering.includes(ss) && this.queue({
            action: "deliver",
            slot: ss
          })
        }, this.sell = ss => {
          this.getView().sellLines.some((Ms => {
            let [qs, Ps] = Ms;
            return Ps > 0 && (null === ss || ss === qs)
          })) && this.queue({
            action: "sell",
            item: ss
          })
        }, this.onAnswersTimedOut = () => {
          this.getView().open && this.set(this.getBoardView())
        }, this.commands = new JM(((ss, Ms) => {
          Ps(function(ss, Ms) {
            return "sell" === ss.action ? {
              lumberAction: "sell",
              lumberSellItem: ss.item,
              greenvilleLumberRequestId: Ms
            } : {
              lumberAction: ss.action,
              lumberSlot: ss.slot,
              greenvilleLumberRequestId: Ms
            }
          }(ss, Ms))
        }), this.onAnswersTimedOut)
      }
      getTracker() {
        return this.tracker
      }
      BX(ss) {
        if ("open" === ss[0]) {
          const qs = ss[5],
            Ps = null === qs ? null : this.commands.takeAnswer(qs),
            as = !this.getView().open;
          if (null !== qs && as) return;
          if (as) this.onReopened(ss);
          else if (null !== Ps) {
            var Ms;
            this.line = null !== (Ms = function(ss, Ms, qs) {
              if ("deliver" === ss.action) {
                const [, Ps] = Ms[1][ss.slot];
                return qs[1][ss.slot][5] ? null : {
                  kind: "delivered",
                  titleKey: Ps
                }
              }
              if ("sell" !== ss.action) return null;
              let Ps = 0;
              return Ms[3].forEach(((Ms, as) => {
                let [Ys, bs] = Ms;
                null !== ss.item && ss.item !== Ys || (Ps += Math.max(0, bs - qs[3][as][1]))
              })), Ps > 0 ? {
                kind: "bought",
                count: Ps
              } : null
            }(Ps, this.board, ss)) && void 0 !== Ms ? Ms : this.line
          }
          this.board = ss, this.show(this.getBoardView())
        } else "close" === ss[0] ? this.close() : (this.tracker = null === ss[1] ? null : wM(ss[1]), this.publishTracker(this.tracker))
      }
      dropPresses() {
        this.commands.clear(), this.board = null
      }
      findOrder(ss) {
        return this.getView().orders.find((Ms => Ms.slot === ss))
      }
      onReopened(ss) {
        let [, Ms, , qs] = ss;
        const Ps = Ms.map(wM).find((ss => ss.ug && ss.ready)),
          as = qs.findIndex((ss => {
            let [, Ms] = ss;
            return Ms > 0
          }));
        void 0 === Ps && -1 !== as || (this.tab = "orders"), void 0 !== Ps && (this.selectedSlot = Ps.slot), -1 === as || this.selectedWood < qs.length && qs[this.selectedWood][1] > 0 || (this.selectedWood = as), this.line = uM
      }
      getBoardView() {
        const [, ss, Ms, qs, Ps] = this.board;
        let as = {
          open: !0,
          orders: ss.map(wM),
          tracked: Ms,
          sellLines: qs,
          level: Ps,
          delivering: [],
          tab: this.tab,
          selectedSlot: this.selectedSlot,
          selectedWood: this.selectedWood,
          line: this.line
        };
        for (const Ys of this.commands.getPending()) as = rM(as, Ys);
        return as
      }
      queue(ss) {
        this.commands.push(ss), this.set(this.getBoardView())
      }
    }
    var Mq = qs(1679),
      qq = qs(2431);

    function Pq(ss) {
      let {
        amount: Ms,
        fullAmount: qs = Ms,
        item: Ps = bM,
        fb: as,
        inTile: Ys = !1,
        iconRef: bs
      } = ss;
      return (0, Us.jsx)(Mq.f, {
        delayShow: 200,
        hoverOnly: Ys,
        placement: "top",
        tooltipClassName: "GreenvilleChipTooltipBox",
        tooltipInner: (0, Us.jsx)(aq, {
          item: Ps,
          amount: Ms,
          fb: as
        }),
        children: (0, Us.jsxs)("span", {
          className: Bs()("GreenvilleBoardChip", {
            Short: void 0 !== as && as < Ms
          }),
          children: [(0, Us.jsx)("span", {
            ref: bs,
            className: "GreenvilleBoardChipIcon",
            children: (0, Us.jsx)(HM, {
              item: Ps
            })
          }), qs > Ms && (0, Us.jsx)("s", {
            className: "GreenvilleBoardChipFull",
            children: qs.toLocaleString()
          }), Ms.toLocaleString()]
        })
      })
    }

    function aq(ss) {
      let {
        item: Ms,
        amount: qs,
        fb: Ps
      } = ss;
      const {
        t: as
      } = (0, ks.H)(), Ys = (0, qq.f)("itemInfo", (ss => ss[Ms]));
      return (0, Us.jsxs)("div", {
        className: "GreenvilleChipTooltip",
        children: [(0, Us.jsxs)("div", {
          className: "GreenvilleChipTooltipHeader",
          children: [(0, Us.jsx)("span", {
            className: "GreenvilleChipTooltipIcon",
            children: (0, Us.jsx)(HM, {
              item: Ms
            })
          }), (0, Us.jsx)(pM, {
            item: Ms,
            className: "GreenvilleChipTooltipName"
          })]
        }), void 0 !== (null === Ys || void 0 === Ys ? void 0 : Ys.description) && (0, Us.jsx)(cM.c, {
          text: Ys.description,
          className: "GreenvilleChipTooltipDescription"
        }), void 0 !== Ps && (0, Us.jsxs)("div", {
          className: Bs()("GreenvilleChipTooltipHeld", {
            Short: Ps < qs
          }),
          children: [(0, Us.jsx)("span", {
            className: "GreenvilleChipTooltipLabel",
            children: as("greenvilleGame:boardYouHave")
          }), (0, Us.jsxs)("span", {
            className: "GreenvilleChipTooltipCount",
            children: [(0, Us.jsx)("span", {
              className: "GreenvilleChipTooltipHeldAmount",
              children: Ps.toLocaleString()
            }), ` / ${qs.toLocaleString()}`]
          }), (0, Us.jsx)("span", {
            className: "GreenvilleChipTooltipMeter",
            children: (0, Us.jsx)("span", {
              style: {
                width: (qs > 0 ? 100 * Math.min(1, Ps / qs) : 100) + "%"
              }
            })
          })]
        })]
      })
    }

    function Yq(ss) {
      let {
        children: Ms
      } = ss;
      const qs = (0, as.useRef)(null);
      (0, aM.f)(YM, qs);
      const Ps = (0, aM.i)(YM, gM());
      return (0, Us.jsxs)("div", {
        className: "GreenvilleBoardWallet",
        children: [Ms, (0, Us.jsx)(Pq, {
          amount: Ps,
          iconRef: qs
        })]
      })
    }

    function bq(ss, Ms, qs) {
      const Ps = (0, as.useRef)({
          slot: ss,
          ug: Ms
        }),
        Ys = (0, as.useRef)(-1 / 0);
      return (0, as.useLayoutEffect)((() => {
        Ps.current.slot === ss && Ps.current.ug && !Ms && (Ys.current = performance.now()), Ps.current = {
          slot: ss,
          ug: Ms
        }
      }), [ss, Ms]), () => {
        performance.now() - Ys.current >= 500 && qs(ss)
      }
    }
    const gq = {
      New: "lumberBoardStateNew",
      Accepted: "lumberBoardStateAccepted",
      Tracking: "lumberBoardTracking",
      Ready: "lumberBoardStateReady"
    };

    function vq(ss, Ms) {
      return ss.ug ? ss.ready ? "Ready" : ss.slot === Ms ? "Tracking" : "Accepted" : "New"
    }

    function Fq(ss) {
      let {
        state: Ms
      } = ss;
      const {
        t: qs
      } = (0, ks.H)();
      return (0, Us.jsx)("span", {
        className: Bs()("GreenvilleBoardBadge GreenvilleLumberState", Ms, {
          Muted: "Accepted" === Ms
        }),
        children: qs(`greenvilleGame:${gq[Ms]}`)
      })
    }

    function zq(ss) {
      let {
        order: Ms
      } = ss;
      return (0, Us.jsx)("span", {
        className: "GreenvilleLumberNeeds",
        children: Ms.items.map((ss => {
          let [Ms, qs, Ps] = ss;
          const as = Ps >= qs;
          return (0, Us.jsxs)("span", {
            className: Bs()("GreenvilleLumberNeed", {
              Met: as
            }),
            children: [(0, Us.jsx)("span", {
              className: "GreenvilleLumberNeedIcon",
              children: (0, Us.jsx)(HM, {
                item: Ms
              })
            }), (0, Us.jsx)(pM, {
              item: Ms,
              className: "GreenvilleLumberNeedName"
            }), (0, Us.jsxs)("span", {
              className: "GreenvilleLumberNeedCount",
              children: [Math.min(Ps, qs).toLocaleString(), "/", qs.toLocaleString()]
            }), (0, Us.jsx)("span", {
              className: "GreenvilleLumberNeedTick",
              "aria-hidden": "true",
              children: as && "\u2713"
            })]
          }, Ms)
        }))
      })
    }

    function Xq(ss) {
      let {
        order: Ms,
        inTile: qs = !1
      } = ss;
      const {
        t: Ps
      } = (0, ks.H)();
      return (0, Us.jsxs)("span", {
        className: "GreenvilleLumberReward",
        children: [(0, Us.jsx)(Pq, {
          amount: Ms.gold,
          inTile: qs
        }), (0, Us.jsx)("span", {
          className: "GreenvilleLumberExp",
          children: Ps("greenvilleGame:boardExpGain", {
            exp: Ms.exp
          })
        })]
      })
    }

    function dq(ss) {
      let {
        view: Ms,
        order: qs,
        controller: Ps
      } = ss;
      const {
        t: as
      } = (0, ks.H)(), {
        slot: Ys,
        items: bs,
        ug: gs,
        ready: vs
      } = qs, Fs = bq(Ys, gs, Ps.accept), zs = bs.reduce(((ss, Ms) => {
        let [, qs, Ps] = Ms;
        return ss + Math.max(0, qs - Ps)
      }), 0);
      return (0, Us.jsxs)("div", {
        className: "GreenvilleBoardActions",
        children: [!gs && (0, Us.jsx)(QM.c, {
          onClick: Fs,
          children: as("greenvilleGame:lumberBoardAccept")
        }), gs && (0, Us.jsx)(QM.j, {
          disabled: !vs,
          loading: Ms.delivering.includes(Ys),
          onClick: () => {
            Ps.deliver(Ys)
          },
          children: as("greenvilleGame:lumberBoardDeliver")
        }), gs && !vs && (0, Us.jsx)("span", {
          className: "GreenvilleBoardHint",
          children: as("greenvilleGame:lumberBoardDeliverMissing", {
            count: zs
          })
        }), gs && Ys !== Ms.tracked && (0, Us.jsx)(QM.P, {
          onClick: () => {
            Ps.track(Ys)
          },
          children: as("greenvilleGame:lumberBoardTrack")
        })]
      })
    }

    function oq(ss) {
      let {
        view: Ms,
        controller: qs
      } = ss;
      const {
        t: Ps
      } = (0, ks.H)(), as = Ms.orders[Ms.selectedSlot], Ys = vq(as, Ms.tracked), bs = as.ug && as.slot === Ms.tracked;
      return (0, Us.jsxs)(xM, {
        icon: (0, Us.jsx)(HM, {
          item: as.items[0][0]
        }),
        name: Ps(`greenvilleGame:${as.titleKey}`),
        badges: (0, Us.jsxs)(Us.Fragment, {
          children: [(0, Us.jsx)(Fq, {
            state: Ys
          }), bs && "Ready" === Ys && (0, Us.jsx)(Fq, {
            state: "Tracking"
          })]
        }),
        children: [(0, Us.jsx)(zq, {
          order: as
        }), (0, Us.jsx)("dl", {
          className: "GreenvilleBoardFacts",
          children: (0, Us.jsxs)("div", {
            children: [(0, Us.jsx)("dt", {
              children: Ps("greenvilleGame:lumberBoardReward")
            }), (0, Us.jsx)("dd", {
              children: (0, Us.jsx)(Xq, {
                order: as
              })
            })]
          })
        }), (0, Us.jsx)(dq, {
          view: Ms,
          order: as,
          controller: qs
        })]
      })
    }

    function Bq(ss) {
      let {
        view: Ms,
        controller: qs
      } = ss;
      const {
        t: Ps
      } = (0, ks.H)();
      return (0, Us.jsxs)(Us.Fragment, {
        children: [(0, Us.jsx)(IM, {
          className: "GreenvilleLumberTickets",
          roomy: !0,
          children: Ms.orders.map((ss => {
            const as = vq(ss, Ms.tracked);
            return (0, Us.jsxs)(kM, {
              icon: (0, Us.jsx)(HM, {
                item: ss.items[0][0]
              }),
              name: Ps(`greenvilleGame:${ss.titleKey}`),
              selected: ss.slot === Ms.selectedSlot,
              className: Bs()("GreenvilleLumberTicket", as),
              onSelect: () => {
                qs.selectOrder(ss.slot)
              },
              children: [(0, Us.jsx)(Fq, {
                state: as
              }), (0, Us.jsx)(zq, {
                order: ss
              }), (0, Us.jsx)(Xq, {
                order: ss,
                inTile: !0
              })]
            }, ss.slot)
          }))
        }), (0, Us.jsx)(oq, {
          view: Ms,
          controller: qs
        })]
      })
    }

    function Oq(ss) {
      let {
        item: Ms
      } = ss;
      return (0, Us.jsx)("span", {
        className: "GreenvilleLumberLogEnd",
        children: (0, Us.jsx)(HM, {
          item: Ms
        })
      })
    }

    function Jq(ss) {
      let {
        view: Ms,
        controller: qs
      } = ss;
      const {
        t: Ps
      } = (0, ks.H)(), [as, Ys, bs] = Ms.sellLines[Ms.selectedWood], gs = function(ss, Ms) {
        let qs = 0,
          Ps = 0;
        for (const as of ss.orders)
          if (as.ug)
            for (const [ss, Ys, bs] of as.items) ss === Ms && (qs += Ys, Ps = bs);
        return Math.min(qs, Ps)
      }(Ms, as), vs = Ms.sellLines.some((ss => {
        let [, Ms] = ss;
        return Ms > 0
      }));
      return (0, Us.jsxs)(xM, {
        icon: (0, Us.jsx)(Oq, {
          item: as
        }),
        name: (0, Us.jsx)(pM, {
          item: as
        }),
        badges: Ys > 0 && (0, Us.jsx)("span", {
          className: "GreenvilleBoardBadge",
          children: Ps("greenvilleGame:lumberBoardSellHeld", {
            count: Ys
          })
        }),
        children: [(0, Us.jsxs)("dl", {
          className: "GreenvilleBoardFacts",
          children: [(0, Us.jsxs)("div", {
            children: [(0, Us.jsx)("dt", {
              children: Ps("greenvilleGame:boardYouHave")
            }), (0, Us.jsx)("dd", {
              children: (gs + Ys).toLocaleString()
            })]
          }), (0, Us.jsxs)("div", {
            children: [(0, Us.jsx)("dt", {
              children: Ps("greenvilleGame:lumberBoardSellKept")
            }), (0, Us.jsx)("dd", {
              children: gs.toLocaleString()
            })]
          }), (0, Us.jsxs)("div", {
            children: [(0, Us.jsx)("dt", {
              children: Ps("greenvilleGame:lumberBoardSellSpare")
            }), (0, Us.jsx)("dd", {
              className: Bs()("GreenvilleLumberSpare", {
                None: 0 === Ys
              }),
              children: Ys.toLocaleString()
            })]
          }), (0, Us.jsxs)("div", {
            children: [(0, Us.jsx)("dt", {
              children: Ps("greenvilleGame:lumberBoardSellEach")
            }), (0, Us.jsx)("dd", {
              children: (0, Us.jsx)(Pq, {
                amount: bs
              })
            })]
          })]
        }), (0, Us.jsxs)("div", {
          className: "GreenvilleBoardActions",
          children: [(0, Us.jsxs)(QM.j, {
            disabled: 0 === Ys,
            onClick: () => {
              qs.sell(as)
            },
            children: [Ys > 0 && Ps("greenvilleGame:lumberBoardSell", {
              count: Ys
            }), 0 === Ys && Ps(gs > 0 ? "greenvilleGame:lumberBoardSellKeptAll" : "greenvilleGame:lumberBoardSellNone")]
          }), (0, Us.jsx)(QM.c, {
            disabled: !vs,
            onClick: () => {
              qs.sell(null)
            },
            children: Ps("greenvilleGame:lumberBoardSellAll")
          })]
        })]
      })
    }

    function iq(ss) {
      let {
        view: Ms,
        controller: qs
      } = ss;
      const {
        t: Ps
      } = (0, ks.H)();
      return (0, Us.jsxs)(Us.Fragment, {
        children: [(0, Us.jsx)(IM, {
          className: "GreenvilleLumberWoodPile",
          children: Ms.sellLines.map(((ss, as) => {
            let [Ys, bs, gs] = ss;
            return (0, Us.jsxs)(kM, {
              icon: (0, Us.jsx)(Oq, {
                item: Ys
              }),
              name: (0, Us.jsx)(pM, {
                item: Ys
              }),
              selected: as === Ms.selectedWood,
              className: Bs()("GreenvilleLumberWood", {
                Spare: bs > 0
              }),
              onSelect: () => {
                qs.selectWood(as)
              },
              children: [bs > 0 && (0, Us.jsx)("span", {
                className: "GreenvilleBoardBadge",
                children: Ps("greenvilleGame:lumberBoardSellHeld", {
                  count: bs
                })
              }), (0, Us.jsx)(Pq, {
                amount: gs,
                inTile: !0
              })]
            }, Ys)
          }))
        }), (0, Us.jsx)(Jq, {
          view: Ms,
          controller: qs
        })]
      })
    }

    function Dq(ss) {
      let {
        controller: Ms
      } = ss;
      const qs = (0, ts.i)(jM, Ms.getView()),
        {
          t: Ps
        } = (0, ks.H)(),
        as = function(ss) {
          const {
            t: Ms
          } = (0, ks.H)();
          return "delivered" === ss.kind ? Ms("greenvilleGame:lumberTimbertoothThanks", {
            order: Ms(`greenvilleGame:${ss.titleKey}`)
          }) : "bought" === ss.kind ? Ms("greenvilleGame:lumberTimbertoothBought", {
            count: ss.count
          }) : Ms("greenvilleGame:lumberBoardIntro")
        }(qs.line);
      if (0 === qs.orders.length) return null;
      const Ys = qs.orders.filter((ss => ss.ug && ss.ready)).length,
        bs = qs.sellLines.reduce(((ss, Ms) => {
          let [, qs] = Ms;
          return ss + qs
        }), 0);
      return (0, Us.jsxs)(KM, {
        open: qs.open,
        onDismiss: Ms.dismiss,
        title: Ps("greenvilleGame:lumberBoardTitle"),
        className: "GreenvilleLumberBoard",
        headerExtra: (0, Us.jsx)(Yq, {
          children: (0, Us.jsx)("span", {
            className: "GreenvilleBoardLevel",
            children: Ps("greenvilleGame:lumberBoardLevel", {
              level: qs.level
            })
          })
        }),
        tabs: (0, Us.jsx)(nM, {
          tabs: [{
            id: "orders",
            label: Ps("greenvilleGame:lumberBoardOrders"),
            badge: Ys > 0 && (0, Us.jsx)("span", {
              className: "GreenvilleBoardBadge Ready",
              children: Ps("greenvilleGame:lumberBoardReadyCount", {
                count: Ys
              })
            })
          }, {
            id: "sell",
            label: Ps("greenvilleGame:lumberBoardSellHeading"),
            badge: bs > 0 && (0, Us.jsx)("span", {
              className: "GreenvilleBoardBadge",
              children: Ps("greenvilleGame:lumberBoardSellHeld", {
                count: bs
              })
            })
          }],
          selected: qs.tab,
          onSelect: Ms.selectTab
        }),
        status: {
          speaker: Ps("greenvilleGame:lumberTimbertoothName"),
          line: as
        },
        children: ["orders" === qs.tab && (0, Us.jsx)(Bq, {
          view: qs,
          controller: Ms
        }), "sell" === qs.tab && (0, Us.jsx)(iq, {
          view: qs,
          controller: Ms
        })]
      })
    }

    function tq(ss) {
      let {
        controller: Ms
      } = ss;
      (0, ts.i)(mM, null);
      const {
        t: qs
      } = (0, ks.H)(), Ps = Ms.getTracker();
      return null === Ps ? null : (0, Us.jsxs)("div", {
        className: "GreenvilleTrackerCard",
        children: [(0, Us.jsx)("strong", {
          className: "GreenvilleTrackerTitle",
          children: qs(`greenvilleGame:${Ps.titleKey}`)
        }), (0, Us.jsx)("ul", {
          className: "GreenvilleTrackerRows",
          children: Ps.items.map((ss => {
            let [Ms, qs, Ps] = ss;
            return (0, Us.jsxs)("li", {
              className: Bs()("GreenvilleTrackerRow", {
                Done: Ps >= qs
              }),
              children: [(0, Us.jsx)("span", {
                className: "GreenvilleTrackerIcon",
                "aria-hidden": "true",
                children: (0, Us.jsx)(is.b, {
                  itemName: Ms,
                  amount: 0
                })
              }), (0, Us.jsx)(pM, {
                item: Ms,
                className: "GreenvilleTrackerLabel"
              }), (0, Us.jsxs)("span", {
                className: "GreenvilleTrackerValue",
                children: [Math.min(Ps, qs), "/", qs]
              })]
            }, Ms)
          }))
        }), Ps.ready && (0, Us.jsx)("div", {
          className: "GreenvilleTrackerReady",
          role: "status",
          children: qs("greenvilleGame:lumberTrackerReady")
        })]
      })
    }
    const Gq = "greenvilleOreBuyerView",
      Zq = {
        open: !1,
        lines: [],
        selected: 0,
        level: 1
      };
    class Uq extends DM {
      constructor(ss, Ms, qs) {
        super(Zq, ss, Ms), this.sales = void 0, this.serverLines = [], this.select = ss => {
          this.set({
            ...this.getView(),
            selected: ss
          })
        }, this.sell = ss => {
          this.getView().lines.some((Ms => {
            let [qs, , , Ps] = Ms;
            return Ps > 0 && (null === ss || ss === qs)
          })) && (this.sales.push(ss), this.set({
            ...this.getView(),
            lines: this.getLines()
          }))
        }, this.onAnswersTimedOut = () => {
          const ss = this.getView();
          ss.open && this.set({
            ...ss,
            lines: this.getLines()
          })
        }, this.sales = new JM(qs, this.onAnswersTimedOut)
      }
      BX(ss) {
        if ("close" !== ss[0]) {
          const [, Ms, qs] = ss, Ps = "open" === ss[0] ? ss[3] : null;
          null !== Ps && this.sales.takeAnswer(Ps);
          const as = this.getView();
          if ((null !== Ps || "refresh" === ss[0]) && !as.open) return;
          this.serverLines = Ms;
          const Ys = Ms.findIndex((ss => ss[3] > 0));
          this.show({
            open: !0,
            lines: this.getLines(),
            selected: as.open ? as.selected : Math.max(0, Ys),
            level: qs
          })
        } else this.close()
      }
      dropPresses() {
        this.sales.clear()
      }
      getLines() {
        const ss = this.sales.getPending();
        return this.serverLines.map((Ms => {
          const [qs, Ps, as, , Ys] = Ms;
          return ss.some((ss => null === ss || ss === qs)) ? [qs, Ps, as, 0, Ys] : Ms
        }))
      }
    }

    function Qq(ss) {
      let {
        line: Ms,
        level: qs
      } = ss;
      const {
        t: Ps
      } = (0, ks.H)(), [, , as, Ys, bs] = Ms;
      return (0, Us.jsxs)(Us.Fragment, {
        children: [Ys > 0 && (0, Us.jsx)("span", {
          className: "GreenvilleBoardBadge",
          children: Ps("greenvilleGame:oreBuyerHeld", {
            count: Ys
          })
        }), as > qs && (0, Us.jsxs)("span", {
          className: "GreenvilleBoardBadge Muted",
          children: [(0, Us.jsx)(UM.c, {
            name: "lock"
          }), Ps("greenvilleGame:boardLevelBadge", {
            level: as
          })]
        }), as <= qs && bs && (0, Us.jsx)("span", {
          className: "GreenvilleBoardBadge GreenvilleOreRare",
          children: Ps("greenvilleGame:oreBuyerRare")
        })]
      })
    }

    function Wq(ss) {
      let {
        line: Ms
      } = ss;
      return (0, Us.jsx)("span", {
        className: "GreenvilleOreSample",
        children: (0, Us.jsx)(HM, {
          item: Ms[0]
        })
      })
    }

    function Eq(ss) {
      let {
        view: Ms,
        controller: qs
      } = ss;
      const {
        t: Ps
      } = (0, ks.H)(), as = Ms.lines[Ms.selected], [Ys, bs, gs, vs, Fs] = as, zs = gs > Ms.level, Xs = Ms.lines.some((ss => ss[3] > 0));
      return (0, Us.jsxs)(xM, {
        icon: (0, Us.jsx)(Wq, {
          line: as
        }),
        name: (0, Us.jsx)(pM, {
          item: Ys
        }),
        badges: (0, Us.jsx)(Qq, {
          line: as,
          level: Ms.level
        }),
        children: [(0, Us.jsxs)("dl", {
          className: "GreenvilleBoardFacts",
          children: [(0, Us.jsxs)("div", {
            children: [(0, Us.jsx)("dt", {
              children: Ps("greenvilleGame:boardYouHave")
            }), (0, Us.jsx)("dd", {
              className: Bs()("GreenvilleOreHeld", {
                None: 0 === vs
              }),
              children: vs.toLocaleString()
            })]
          }), (0, Us.jsxs)("div", {
            children: [(0, Us.jsx)("dt", {
              children: Ps("greenvilleGame:oreBuyerPriceEach")
            }), (0, Us.jsx)("dd", {
              children: (0, Us.jsx)(Pq, {
                amount: bs
              })
            })]
          })]
        }), Fs && (0, Us.jsx)("p", {
          className: "GreenvilleBoardDescription",
          children: Ps("greenvilleGame:oreBuyerLegendary")
        }), zs && (0, Us.jsxs)(Us.Fragment, {
          children: [(0, Us.jsx)("p", {
            className: "GreenvilleBoardHint",
            children: Ps("greenvilleGame:oreBuyerLocked", {
              level: gs
            })
          }), (0, Us.jsx)("p", {
            className: "GreenvilleBoardDescription",
            children: Ps("greenvilleGame:oreBuyerTip")
          })]
        }), (0, Us.jsxs)("div", {
          className: "GreenvilleBoardActions",
          children: [(0, Us.jsxs)(QM.j, {
            disabled: 0 === vs,
            onClick: () => {
              qs.sell(Ys)
            },
            children: [vs > 0 && Ps("greenvilleGame:oreBuyerSell", {
              count: vs
            }), 0 === vs && Ps("greenvilleGame:oreBuyerSellNone")]
          }), (0, Us.jsx)(QM.c, {
            disabled: !Xs,
            onClick: () => {
              qs.sell(null)
            },
            children: Ps("greenvilleGame:oreBuyerSellAll")
          })]
        })]
      })
    }

    function cq(ss) {
      let {
        controller: Ms
      } = ss;
      const qs = (0, ts.i)(Gq, Ms.getView()),
        {
          t: Ps
        } = (0, ks.H)();
      return 0 === qs.lines.length ? null : (0, Us.jsxs)(KM, {
        open: qs.open,
        onDismiss: Ms.dismiss,
        title: Ps("greenvilleGame:oreBuyerTitle"),
        className: "GreenvilleOreBuyerBoard",
        headerExtra: (0, Us.jsx)(Yq, {
          children: (0, Us.jsx)("span", {
            className: "GreenvilleBoardLevel",
            children: Ps("greenvilleGame:oreBuyerLevel", {
              level: qs.level
            })
          })
        }),
        status: {
          speaker: Ps("greenvilleGame:oreBuyerName"),
          line: Ps("greenvilleGame:oreBuyerGreet")
        },
        children: [(0, Us.jsx)(IM, {
          roomy: !0,
          children: qs.lines.map(((ss, Ps) => {
            const [as, Ys, bs, gs, vs] = ss;
            return (0, Us.jsxs)(kM, {
              icon: (0, Us.jsx)(Wq, {
                line: ss
              }),
              name: (0, Us.jsx)(pM, {
                item: as
              }),
              selected: Ps === qs.selected,
              locked: bs > qs.level && 0 === gs,
              className: Bs()("GreenvilleOreTile", {
                Legendary: vs
              }),
              onSelect: () => {
                Ms.select(Ps)
              },
              children: [(0, Us.jsx)(Qq, {
                line: ss,
                level: qs.level
              }), (0, Us.jsx)(Pq, {
                amount: Ys,
                inTile: !0
              })]
            }, as)
          }))
        }), (0, Us.jsx)(Eq, {
          view: qs,
          controller: Ms
        })]
      })
    }
    const Sq = {
      kind: "greet"
    };

    function pq(ss) {
      return ss.every((ss => {
        let [, , Ms, qs] = ss;
        return qs >= Ms
      }))
    }

    function Hq(ss) {
      let [Ms, qs, Ps, as, Ys, bs] = ss;
      return {
        slot: Ms,
        nameKey: qs,
        needs: Ps,
        exp: as,
        gold: Ys,
        ug: bs,
        ready: pq(Ps)
      }
    }

    function Kq(ss, Ms) {
      let [, , qs, Ps] = ss;
      return Ms ? qs : qs - Ps
    }

    function nq(ss, Ms) {
      let [qs, Ps] = ss;
      return qs === Ms.item && null !== Ps === Ms.golden
    }

    function Iq(ss, Ms) {
      return (Ms.golden ? ss.goldenLines : ss.sellLines).find((ss => nq(ss, Ms)))
    }

    function kq(ss, Ms) {
      return "sell" === Ms.action ? Tq(function(ss, Ms, qs) {
        const Ps = ss => {
          if (null !== Ms && !nq(ss, Ms)) return ss;
          const [Ps, as, Ys, bs, gs] = ss;
          return [Ps, as, Ys - Kq(ss, qs), qs ? 0 : bs, gs]
        };
        return {
          ...ss,
          sellLines: ss.sellLines.map(Ps),
          goldenLines: xq(ss.goldenLines.map(Ps))
        }
      }(ss, Ms.kind, Ms.all)) : "accept" === Ms.action ? function(ss, Ms) {
        var qs;
        const {
          needs: Ps
        } = ss.orders[Ms], as = ss => {
          const [Ms, qs, as, Ys, bs] = ss, gs = Lq(Ps, ss);
          return gs ? [Ms, qs, as, Math.min(as, Ys + gs[2]), bs] : ss
        };
        return {
          ...ss,
          tracked: null !== (qs = ss.tracked) && void 0 !== qs ? qs : Ms,
          orders: ss.orders.map((ss => ss.slot === Ms ? {
            ...ss,
            ug: !0
          } : ss)),
          sellLines: ss.sellLines.map(as),
          goldenLines: ss.goldenLines.map(as)
        }
      }(ss, Ms.slot) : "track" === Ms.action ? {
        ...ss,
        tracked: Ms.slot
      } : Tq(function(ss, Ms) {
        const {
          needs: qs
        } = ss.orders[Ms], Ps = ss => {
          const [Ms, Ps, as, Ys, bs] = ss, gs = Lq(qs, ss);
          return gs ? [Ms, Ps, as - gs[2], Ys - gs[2], bs] : ss
        };
        return {
          ...ss,
          sellLines: ss.sellLines.map(Ps),
          goldenLines: xq(ss.goldenLines.map(Ps)),
          delivering: [...ss.delivering, Ms]
        }
      }(ss, Ms.slot))
    }

    function xq(ss) {
      return ss.filter((ss => {
        let [, , Ms] = ss;
        return Ms > 0
      }))
    }

    function Lq(ss, Ms) {
      let [qs, Ps] = Ms;
      return ss.find((ss => {
        let [Ms, as] = ss;
        return Ms === qs && as === Ps
      }))
    }

    function Tq(ss) {
      const Ms = (Ms, qs) => {
          const Ps = (null === qs ? ss.sellLines : ss.goldenLines).find((ss => {
            let [qs] = ss;
            return qs === Ms
          }));
          return Ps ? Ps[2] : 0
        },
        qs = ss.orders.map((qs => {
          if (ss.delivering.includes(qs.slot)) return qs;
          const Ps = qs.needs.map((ss => {
            let [qs, Ps, as] = ss;
            return [qs, Ps, as, Ms(qs, Ps)]
          }));
          return {
            ...qs,
            needs: Ps,
            ready: pq(Ps)
          }
        }));
      return {
        ...ss,
        orders: qs
      }
    }

    function lq(ss) {
      let [, , , Ms, qs] = ss;
      return [...Ms, ...qs].reduce(((ss, Ms) => {
        let [, , qs] = Ms;
        return ss + qs
      }), 0)
    }
    const Aq = "greenvilleFarmBoardView",
      fq = "greenvilleFarmTrackerView",
      Rq = {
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
        line: Sq
      };
    class yq extends DM {
      constructor(ss, Ms, qs, Ps) {
        super(Rq, ss, qs), this.publishTracker = Ms, this.board = null, this.commands = void 0, this.tracker = null, this.tab = "orders", this.selectedOrder = 0, this.selectedProduce = null, this.line = Sq, this.selectTab = ss => {
          this.tab = ss, this.set(this.getBoardView())
        }, this.selectOrder = ss => {
          this.selectedOrder = ss, this.set(this.getBoardView())
        }, this.selectProduce = ss => {
          this.selectedProduce = ss, this.set(this.getBoardView())
        }, this.accept = ss => {
          this.getView().orders[ss].ug || this.queue({
            action: "accept",
            slot: ss
          })
        }, this.track = ss => {
          const Ms = this.getView();
          Ms.tracked !== ss && Ms.orders[ss].ug && this.queue({
            action: "track",
            slot: ss
          })
        }, this.deliver = ss => {
          const Ms = this.getView(),
            qs = Ms.orders[ss];
          qs.ug && qs.ready && !Ms.delivering.includes(ss) && this.queue({
            action: "deliver",
            slot: ss
          })
        }, this.sell = (ss, Ms) => {
          this.queueSale({
            item: ss,
            golden: Ms
          }, !1)
        }, this.sellSpare = () => {
          this.queueSale(null, !1)
        }, this.sellAll = () => {
          this.queueSale(null, !0)
        }, this.onAnswersTimedOut = () => {
          this.getView().open && this.set(this.settleView())
        }, this.commands = new JM(((ss, Ms) => {
          Ps(function(ss, Ms) {
            return "sell" !== ss.action ? {
              farmAction: ss.action,
              farmSlot: ss.slot,
              greenvilleFarmRequestId: Ms
            } : ss.all ? {
              farmAction: "sellAll",
              greenvilleFarmRequestId: Ms
            } : null === ss.kind ? {
              farmAction: "sell",
              farmSellItem: null,
              greenvilleFarmRequestId: Ms
            } : {
              farmAction: ss.kind.golden ? "sellGolden" : "sell",
              farmSellItem: ss.kind.item,
              greenvilleFarmRequestId: Ms
            }
          }(ss, Ms))
        }), this.onAnswersTimedOut)
      }
      getTracker() {
        return this.tracker
      }
      BX(ss) {
        if ("open" === ss[0]) {
          const qs = ss[7],
            Ps = null === qs ? null : this.commands.takeAnswer(qs),
            as = !this.getView().open;
          if (null !== qs && as) return;
          const Ys = this.board;
          if (this.board = ss, as) this.onReopened();
          else if (null !== Ps) {
            var Ms;
            this.line = null !== (Ms = function(ss, Ms, qs) {
              const Ps = qs[6] - Ms[6];
              if (Ps <= 0) return null;
              if ("deliver" === ss.action) return {
                kind: "delivered",
                nameKey: Ms[1][ss.slot][1],
                gold: Ps
              };
              const as = lq(Ms) - lq(qs);
              return "sell" === ss.action && as > 0 ? {
                kind: "sold",
                count: as,
                gold: Ps
              } : null
            }(Ps, Ys, ss)) && void 0 !== Ms ? Ms : this.line
          }
          this.show(this.settleView())
        } else "close" === ss[0] ? this.close() : (this.tracker = null === ss[1] ? null : Hq(ss[1]), this.publishTracker(this.tracker))
      }
      dropPresses() {
        this.commands.clear(), this.board = null
      }
      onReopened() {
        this.line = Sq;
        const ss = this.toView(this.board).orders.find((ss => ss.ug && ss.ready));
        ss && (this.tab = "orders", this.selectedOrder = ss.slot)
      }
      queueSale(ss, Ms) {
        const {
          sellLines: qs,
          goldenLines: Ps
        } = this.getView();
        [...qs, ...Ps].some((qs => Kq(qs, Ms) > 0 && (null === ss || nq(qs, ss)))) && this.queue({
          action: "sell",
          kind: ss,
          all: Ms
        })
      }
      toView(ss) {
        let [, Ms, qs, Ps, as, Ys] = ss;
        return {
          open: !0,
          orders: Ms.map(Hq),
          tracked: qs,
          sellLines: Ps,
          goldenLines: as,
          level: Ys,
          delivering: [],
          tab: this.tab,
          selectedOrder: this.selectedOrder,
          selectedProduce: this.selectedProduce,
          line: this.line
        }
      }
      getBoardView() {
        let ss = this.toView(this.board);
        for (const Ms of this.commands.getPending()) ss = kq(ss, Ms);
        return {
          ...ss,
          selectedProduce: this.pickProduce(ss)
        }
      }
      settleView() {
        const ss = this.getBoardView();
        return this.commands.FX() && (this.selectedProduce = ss.selectedProduce), ss
      }
      pickProduce(ss) {
        var Ms, qs;
        const Ps = this.selectedProduce;
        if (Ps && Iq(ss, Ps)) return Ps;
        if (Ps) return {
          item: Ps.item,
          golden: !1
        };
        const [as, Ys] = null !== (Ms = null !== (qs = ss.goldenLines[0]) && void 0 !== qs ? qs : ss.sellLines.find((ss => {
          let [, , Ms] = ss;
          return Ms > 0
        }))) && void 0 !== Ms ? Ms : ss.sellLines[0];
        return {
          item: as,
          golden: null !== Ys
        }
      }
      queue(ss) {
        this.commands.push(ss), this.set(this.getBoardView())
      }
    }
    var Cq = qs(1800);

    function eq() {
      const ss = (0, as.useRef)(null);
      return (0, Cq.b)(ss), (0, Us.jsx)("span", {
        ref: ss,
        className: "GreenvilleFarmSparkle",
        "aria-hidden": "true"
      })
    }

    function hq(ss) {
      let {
        item: Ms,
        golden: qs
      } = ss;
      return (0, Us.jsx)("span", {
        className: Bs()("GreenvilleFarmProduce", {
          Golden: qs
        }),
        children: (0, Us.jsx)(HM, {
          item: Ms
        })
      })
    }

    function Nq(ss) {
      let {
        item: Ms,
        goldenNameKey: qs
      } = ss;
      const {
        t: Ps
      } = (0, ks.H)();
      return null !== qs ? (0, Us.jsx)("span", {
        className: "GreenvilleFarmGoldenName",
        children: Ps(qs)
      }) : (0, Us.jsx)(pM, {
        item: Ms
      })
    }
    const uq = {
      New: "greenvilleGame:farmBoardNew",
      Accepted: "greenvilleGame:farmBoardAccepted",
      Tracking: "greenvilleGame:farmOrderTracking",
      Ready: "greenvilleGame:farmBoardReady"
    };

    function Vq(ss, Ms) {
      return ss.ug ? ss.ready ? "Ready" : Ms ? "Tracking" : "Accepted" : "New"
    }

    function wq(ss) {
      return ss.needs.some((ss => {
        let [, Ms] = ss;
        return null !== Ms
      }))
    }

    function rq(ss) {
      let {
        order: Ms
      } = ss;
      const [qs, Ps] = Ms.needs[0];
      return (0, Us.jsx)(hq, {
        item: qs,
        golden: null !== Ps
      })
    }

    function jq(ss) {
      let {
        state: Ms
      } = ss;
      const {
        t: qs
      } = (0, ks.H)();
      return (0, Us.jsx)("span", {
        className: Bs()("GreenvilleBoardBadge GreenvilleFarmState", Ms),
        children: qs(uq[Ms])
      })
    }

    function mq(ss) {
      let {
        needs: Ms
      } = ss;
      return (0, Us.jsx)("span", {
        className: "GreenvilleFarmNeeds",
        children: Ms.map((ss => {
          let [Ms, qs, Ps, as] = ss;
          const Ys = as >= Ps;
          return (0, Us.jsxs)("span", {
            className: Bs()("GreenvilleFarmNeed", {
              Met: Ys,
              Golden: null !== qs
            }),
            children: [(0, Us.jsx)("span", {
              className: "GreenvilleFarmNeedIcon",
              children: (0, Us.jsx)(hq, {
                item: Ms,
                golden: null !== qs
              })
            }), (0, Us.jsx)("span", {
              className: "GreenvilleFarmNeedName",
              children: (0, Us.jsx)(Nq, {
                item: Ms,
                goldenNameKey: qs
              })
            }), (0, Us.jsxs)("span", {
              className: "GreenvilleFarmNeedCount",
              children: [Ys && "\u2713 ", Math.min(as, Ps), "/", Ps]
            })]
          }, `${Ms}|${qs}`)
        }))
      })
    }

    function sP(ss) {
      let {
        order: Ms,
        inTile: qs = !1
      } = ss;
      const {
        t: Ps
      } = (0, ks.H)();
      return (0, Us.jsxs)("span", {
        className: "GreenvilleFarmReward",
        children: [(0, Us.jsx)(Pq, {
          amount: Ms.gold,
          inTile: qs
        }), (0, Us.jsx)("span", {
          className: "GreenvilleFarmExp",
          children: Ps("greenvilleGame:boardExpGain", {
            exp: Ms.exp
          })
        })]
      })
    }

    function MP(ss) {
      let {
        view: Ms,
        controller: qs
      } = ss;
      const {
        t: Ps
      } = (0, ks.H)(), as = Ms.orders[Ms.selectedOrder], {
        slot: Ys,
        nameKey: bs,
        needs: gs,
        ug: vs,
        ready: Fs
      } = as, zs = Ys === Ms.tracked, Xs = bq(Ys, vs, qs.accept), ds = gs.reduce(((ss, Ms) => {
        let [, , qs, Ps] = Ms;
        return ss + Math.max(0, qs - Ps)
      }), 0);
      return (0, Us.jsxs)(xM, {
        icon: (0, Us.jsx)(rq, {
          order: as
        }),
        name: Ps(bs),
        badges: (0, Us.jsxs)(Us.Fragment, {
          children: [(0, Us.jsx)(jq, {
            state: Vq(as, zs)
          }), wq(as) && (0, Us.jsx)("span", {
            className: "GreenvilleBoardBadge GreenvilleFarmGoldenBadge",
            children: Ps("greenvilleGame:farmBoardGolden")
          })]
        }),
        children: [(0, Us.jsx)(mq, {
          needs: gs
        }), (0, Us.jsx)("dl", {
          className: "GreenvilleBoardFacts",
          children: (0, Us.jsxs)("div", {
            children: [(0, Us.jsx)("dt", {
              children: Ps("greenvilleGame:farmBoardReward")
            }), (0, Us.jsx)("dd", {
              children: (0, Us.jsx)(sP, {
                order: as
              })
            })]
          })
        }), (0, Us.jsxs)("div", {
          className: "GreenvilleBoardActions",
          children: [!vs && (0, Us.jsx)(QM.c, {
            onClick: Xs,
            children: Ps("greenvilleGame:farmOrderAccept")
          }), vs && zs && (0, Us.jsxs)("span", {
            className: "GreenvilleFarmTracking",
            children: [(0, Us.jsx)(UM.c, {
              name: "crosshairs"
            }), Ps("greenvilleGame:farmOrderTracking")]
          }), vs && !zs && (0, Us.jsx)(QM.P, {
            onClick: () => {
              qs.track(Ys)
            },
            children: Ps("greenvilleGame:farmOrderTrack")
          }), vs && (0, Us.jsx)(QM.j, {
            disabled: !Fs,
            loading: Ms.delivering.includes(Ys),
            onClick: () => {
              qs.deliver(Ys)
            },
            children: Ps("greenvilleGame:farmOrderDeliver")
          }), vs && !Fs && (0, Us.jsx)("span", {
            className: "GreenvilleBoardHint",
            children: Ps("greenvilleGame:farmBoardMissing", {
              count: ds
            })
          })]
        })]
      })
    }

    function qP(ss) {
      let {
        view: Ms,
        controller: qs
      } = ss;
      const {
        t: Ps
      } = (0, ks.H)();
      return (0, Us.jsxs)(Us.Fragment, {
        children: [(0, Us.jsx)(IM, {
          roomy: !0,
          children: Ms.orders.map((ss => (0, Us.jsxs)(kM, {
            icon: (0, Us.jsx)(rq, {
              order: ss
            }),
            name: Ps(ss.nameKey),
            selected: ss.slot === Ms.selectedOrder,
            className: Bs()("GreenvilleFarmBasket", {
              WantsGolden: wq(ss)
            }),
            onSelect: () => {
              qs.selectOrder(ss.slot)
            },
            children: [(0, Us.jsx)(jq, {
              state: Vq(ss, ss.slot === Ms.tracked)
            }), (0, Us.jsx)(mq, {
              needs: ss.needs
            }), (0, Us.jsx)(sP, {
              order: ss,
              inTile: !0
            })]
          }, ss.slot)))
        }), (0, Us.jsx)(MP, {
          view: Ms,
          controller: qs
        })]
      })
    }

    function PP(ss) {
      let {
        line: Ms,
        selected: qs,
        onSelect: Ps
      } = ss;
      const [as, Ys, bs, , gs] = Ms, vs = null !== Ys;
      return (0, Us.jsxs)(kM, {
        icon: (0, Us.jsx)(hq, {
          item: as,
          golden: vs
        }),
        name: (0, Us.jsx)(Nq, {
          item: as,
          goldenNameKey: Ys
        }),
        selected: qs,
        className: Bs()("GreenvilleFarmCrate", {
          Golden: vs,
          Empty: 0 === bs
        }),
        onSelect: Ps,
        children: [vs && (0, Us.jsx)(eq, {}), bs > 0 && (0, Us.jsxs)("span", {
          className: "GreenvilleBoardBadge GreenvilleFarmHeld",
          children: ["\xd7", bs]
        }), (0, Us.jsx)(Pq, {
          amount: gs,
          inTile: !0
        })]
      })
    }

    function aP(ss) {
      let {
        view: Ms,
        controller: qs
      } = ss;
      const {
        t: Ps
      } = (0, ks.H)(), as = [...Ms.sellLines, ...Ms.goldenLines], Ys = as.some((ss => Kq(ss, !1) > 0)), bs = as.some((ss => Kq(ss, !0) > 0));
      return (0, Us.jsxs)("div", {
        className: "GreenvilleFarmSign",
        children: [(0, Us.jsx)("h3", {
          className: "GreenvilleFarmSignBoard",
          children: Ps("greenvilleGame:farmBoardPrices")
        }), (0, Us.jsxs)("div", {
          className: "GreenvilleFarmSignActions",
          children: [(0, Us.jsx)(QM.c, {
            disabled: !Ys,
            onClick: qs.sellSpare,
            children: Ps("greenvilleGame:farmStallSellSurplus")
          }), (0, Us.jsx)(QM.J, {
            disabled: !bs,
            onClick: qs.sellAll,
            children: Ps("greenvilleGame:farmStallSellAll")
          })]
        })]
      })
    }

    function YP(ss) {
      let {
        line: Ms,
        controller: qs
      } = ss;
      const {
        t: Ps
      } = (0, ks.H)(), [as, Ys, bs, gs, vs] = Ms, Fs = null !== Ys, zs = Kq(Ms, !1);
      return (0, Us.jsxs)(xM, {
        icon: (0, Us.jsx)(hq, {
          item: as,
          golden: Fs
        }),
        name: (0, Us.jsx)(Nq, {
          item: as,
          goldenNameKey: Ys
        }),
        badges: Fs && (0, Us.jsx)("span", {
          className: "GreenvilleBoardBadge GreenvilleFarmGoldenBadge",
          children: Ps("greenvilleGame:farmBoardGolden")
        }),
        children: [Fs && (0, Us.jsx)("p", {
          className: "GreenvilleBoardDescription",
          children: Ps("greenvilleGame:farmBoardGoldenBlurb")
        }), (0, Us.jsxs)("dl", {
          className: "GreenvilleBoardFacts",
          children: [(0, Us.jsxs)("div", {
            children: [(0, Us.jsx)("dt", {
              children: Ps("greenvilleGame:boardYouHave")
            }), (0, Us.jsx)("dd", {
              children: bs
            })]
          }), gs > 0 && (0, Us.jsxs)("div", {
            children: [(0, Us.jsx)("dt", {
              children: Ps("greenvilleGame:farmBoardKept")
            }), (0, Us.jsx)("dd", {
              children: gs
            })]
          }), (0, Us.jsxs)("div", {
            children: [(0, Us.jsx)("dt", {
              children: Ps("greenvilleGame:farmBoardSpare")
            }), (0, Us.jsx)("dd", {
              children: zs
            })]
          }), (0, Us.jsxs)("div", {
            children: [(0, Us.jsx)("dt", {
              children: Ps("greenvilleGame:farmBoardPriceEach")
            }), (0, Us.jsx)("dd", {
              children: (0, Us.jsx)(Pq, {
                amount: vs
              })
            })]
          })]
        }), (0, Us.jsxs)("div", {
          className: "GreenvilleBoardActions",
          children: [zs > 0 && (0, Us.jsx)(QM.j, {
            onClick: () => {
              qs.sell(as, Fs)
            },
            children: Ps("greenvilleGame:farmBoardSell", {
              count: zs
            })
          }), 0 === bs && (0, Us.jsx)("span", {
            className: "GreenvilleBoardHint",
            children: Ps("greenvilleGame:farmStallNothing")
          }), bs > 0 && 0 === zs && (0, Us.jsx)("span", {
            className: "GreenvilleBoardHint",
            children: Ps("greenvilleGame:farmBoardAllKept")
          })]
        })]
      })
    }

    function bP(ss) {
      let {
        view: Ms,
        produce: qs,
        controller: Ps
      } = ss;
      const {
        t: as
      } = (0, ks.H)(), Ys = ss => {
        const [Ms, as] = ss;
        return (0, Us.jsx)(PP, {
          line: ss,
          selected: nq(ss, qs),
          onSelect: () => {
            Ps.selectProduce({
              item: Ms,
              golden: null !== as
            })
          }
        }, `${Ms}|${null!==as}`)
      };
      return (0, Us.jsxs)(Us.Fragment, {
        children: [(0, Us.jsxs)(IM, {
          children: [(0, Us.jsx)(aP, {
            view: Ms,
            controller: Ps
          }), Ms.goldenLines.length > 0 && (0, Us.jsxs)(Us.Fragment, {
            children: [(0, Us.jsx)("h4", {
              className: "GreenvilleFarmSection Golden",
              children: as("greenvilleGame:farmBoardGoldenCrops")
            }), Ms.goldenLines.map(Ys), (0, Us.jsx)("hr", {
              className: "GreenvilleFarmSection"
            })]
          }), Ms.sellLines.map(Ys)]
        }), (0, Us.jsx)(YP, {
          line: Iq(Ms, qs),
          controller: Ps
        })]
      })
    }

    function gP(ss) {
      let {
        controller: Ms
      } = ss;
      const qs = (0, ts.i)(Aq, Ms.getView()),
        {
          t: Ps
        } = (0, ks.H)(),
        as = function(ss) {
          const {
            t: Ms
          } = (0, ks.H)();
          return "delivered" === ss.kind ? Ms("greenvilleGame:tillieDelivered", {
            order: Ms(ss.nameKey),
            gold: ss.gold
          }) : "sold" === ss.kind ? Ms("greenvilleGame:tillieSold", {
            count: ss.count,
            gold: ss.gold
          }) : Ms("greenvilleGame:tillieGreet")
        }(qs.line),
        Ys = qs.selectedProduce;
      if (null === Ys) return null;
      const bs = function(ss) {
        return ss.orders.filter((ss => ss.ug && ss.ready)).length
      }(qs);
      return (0, Us.jsxs)(KM, {
        open: qs.open,
        onDismiss: Ms.dismiss,
        title: Ps("greenvilleGame:farmBoardTitle"),
        className: "GreenvilleFarmBoard",
        headerExtra: (0, Us.jsx)(Yq, {
          children: (0, Us.jsx)("span", {
            className: "GreenvilleBoardLevel",
            children: Ps("greenvilleGame:farmBoardLevel", {
              level: qs.level
            })
          })
        }),
        tabs: (0, Us.jsx)(nM, {
          tabs: [{
            id: "orders",
            label: Ps("greenvilleGame:farmBoardOrdersTab"),
            badge: bs > 0 && (0, Us.jsx)("span", {
              className: "GreenvilleBoardBadge GreenvilleFarmReadyBadge",
              children: Ps("greenvilleGame:farmBoardReadyCount", {
                count: bs
              })
            })
          }, {
            id: "stall",
            label: Ps("greenvilleGame:farmBoardStallTab")
          }],
          selected: qs.tab,
          onSelect: Ms.selectTab
        }),
        status: {
          speaker: Ps("greenvilleGame:farmTillieName"),
          line: as
        },
        children: ["orders" === qs.tab && (0, Us.jsx)(qP, {
          view: qs,
          controller: Ms
        }), "stall" === qs.tab && (0, Us.jsx)(bP, {
          view: qs,
          produce: Ys,
          controller: Ms
        })]
      })
    }
    var vP = qs(41543);

    function FP(ss) {
      let {
        controller: Ms
      } = ss;
      (0, ts.i)(fq, null);
      const {
        t: qs
      } = (0, ks.H)(), Ps = Ms.getTracker();
      return null === Ps ? null : (0, Us.jsxs)("div", {
        className: "GreenvilleTrackerCard",
        children: [(0, Us.jsx)("strong", {
          className: "GreenvilleTrackerTitle",
          children: qs(Ps.nameKey)
        }), (0, Us.jsx)("ul", {
          className: "GreenvilleTrackerRows",
          children: Ps.needs.map((ss => {
            let [Ms, Ps, as, Ys] = ss;
            return (0, Us.jsxs)("li", {
              className: Bs()("GreenvilleTrackerRow", {
                Done: Ys >= as,
                Golden: null !== Ps
              }),
              children: [(0, Us.jsx)("span", {
                className: "GreenvilleTrackerIcon",
                "aria-hidden": "true",
                children: (0, Us.jsx)(is.b, {
                  itemName: Ms,
                  amount: 0
                })
              }), (0, Us.jsx)("span", {
                className: "GreenvilleTrackerLabel",
                children: null === Ps ? (0, vP.g)(qs, Ms) : qs(Ps)
              }), (0, Us.jsxs)("span", {
                className: "GreenvilleTrackerValue",
                children: [Math.min(Ys, as), "/", as]
              })]
            }, `${Ms}|${Ps}`)
          }))
        }), Ps.ready && (0, Us.jsx)("div", {
          className: "GreenvilleTrackerReady",
          role: "status",
          children: qs("greenvilleGame:farmOrderReady")
        })]
      })
    }
    const zP = "greenvillePlaceView",
      XP = "greenvilleMoodView";
    class dP {
      constructor(ss, Ms) {
        this.publishPlace = ss, this.publishMood = Ms, this.place = null, this.mood = null
      }
      getPlace() {
        return this.place
      }
      getMood() {
        return this.mood
      }
      BX(ss) {
        const Ms = performance.now();
        switch (ss[0]) {
          case "hudMood": {
            const [, qs, Ps, as, Ys, bs, gs] = ss;
            return this.mood = {
              energy: qs,
              earningsPercent: Ps,
              breakEvenEnergy: as,
              restedEndsAt: Ys > 0 ? Ms + Ys : 0,
              adBoosted: bs,
              luckPercent: gs
            }, void this.publishMood(this.mood)
          }
          case "hudTown": {
            const [Ms, qs, Ps] = ss;
            this.place = {
              kind: Ms,
              place: qs,
              levels: Ps
            };
            break
          }
          case "hudJob": {
            const [Ms, qs, Ps, as, Ys, bs, gs, vs, Fs] = ss;
            this.place = {
              kind: Ms,
              place: qs,
              job: Ps,
              level: as,
              expInto: Ys,
              expNeeded: bs,
              status: null === gs ? null : oP(gs),
              next: null === vs ? null : {
                item: vs[0],
                nameKey: vs[1],
                level: vs[2]
              },
              stats: Fs.map((ss => {
                let [Ms, qs, Ps, as] = ss;
                return {
                  stat: Ms,
                  value: qs,
                  max: Ps,
                  boosted: as
                }
              }))
            };
            break
          }
          case "hudHome": {
            const [qs, Ps, as, Ys, bs, gs, vs, Fs, zs] = ss;
            this.place = {
              kind: qs,
              houseName: Ps,
              ownerName: as,
              isOwner: Ys,
              visitorsAllowed: bs,
              pvp: gs,
              parkour: vs,
              runStartedAt: Fs < 0 ? null : this.getRunStart(Ms - Fs),
              bestTimes: zs.map((ss => {
                let [Ms, qs] = ss;
                return {
                  playerName: Ms,
                  seconds: qs
                }
              }))
            };
            break
          }
          case "hudSpleef": {
            const [Ms, qs, Ps] = ss;
            this.place = {
              kind: Ms,
              eliminations: qs,
              wins: Ps
            };
            break
          }
        }
        this.publishPlace(this.place)
      }
      getRunStart(ss) {
        var Ms;
        const qs = "hudHome" === (null === (Ms = this.place) || void 0 === Ms ? void 0 : Ms.kind) ? this.place.runStartedAt : null;
        return null !== qs && Math.abs(qs - ss) < 500 ? qs : ss
      }
    }

    function oP(ss) {
      switch (ss[0]) {
        case "hudTier":
          return {
            kind: ss[0], tierKey: ss[1], locked: ss[2]
          };
        case "hudBay":
          return {
            kind: ss[0], materialKey: ss[1], objectKey: ss[2], percent: ss[3]
          };
        case "hudBayEmpty":
          return {
            kind: ss[0]
          };
        case "hudFarmTier":
          return {
            kind: ss[0], goldenPercent: ss[1]
          }
      }
    }
    var BP = qs(5226),
      OP = qs(1359),
      JP = qs(1208),
      iP = qs(39587),
      DP = qs(1519),
      tP = qs(902);
    const GP = JSON.parse('{"b":{"constructionSiteA":{"name":"Construction Site A"},"quarry":{"name":"The Quarry","skill":"Mining"},"industry":{"name":"Demolition Yard","skill":"Demolition"},"market":{"name":"Market Street","skill":"Market"},"lumberMill":{"name":"Lumber Mill","skill":"Woodcutting"},"farm":{"name":"Greenville Farm","skill":"Farming"},"constructionSiteB":{"name":"Construction Site B"},"dealership":{"name":"Wheeler\'s Wheels"},"postOffice":{"name":"Post Office & Diner"},"station":{"name":"The Station"},"docks":{"name":"The Docks"}},"f":[[{"kind":"residential","name":"Hillside"},{"kind":"district","district":"quarry"},{"kind":"district","district":"industry"},{"kind":"residential","name":"Ridgeview"}],[{"kind":"residential","name":"Willow Gardens"},{"kind":"district","district":"constructionSiteA"},{"kind":"district","district":"market"},{"kind":"residential","name":"Maple Row"}],[{"kind":"residential","name":"Birchwood"},{"kind":"district","district":"farm"},{"kind":"district","district":"lumberMill"},{"kind":"district","district":"dealership"}],[{"kind":"residential","name":"Seaview"},{"kind":"district","district":"constructionSiteB"},{"kind":"residential","name":"Harbour Terrace"},{"kind":"residential","name":"Lighthouse Point"}]]}'),
      ZP = tP.f.bX,
      UP = 1e3 * ZP,
      QP = ZP,
      WP = QP + 2 * ZP,
      EP = 4 * WP + QP;

    function cP(ss, Ms, qs) {
      return Ms >= ss.x0 && Ms <= ss.x1 && qs >= ss.z0 && qs <= ss.z1
    }
    const SP = GP.f,
      pP = Object.fromEntries(Object.entries(GP.b).map((ss => {
        let [Ms, {
          name: qs
        }] = ss;
        return [Ms, qs]
      })));

    function HP(ss, Ms) {
      return [UP + QP + ss * WP, UP + QP + Ms * WP]
    }

    function KP() {
      const ss = [];
      SP.forEach(((Ms, qs) => {
        Ms.forEach(((Ms, Ps) => {
          if ("residential" !== Ms.kind) return;
          const [as, Ys] = HP(Ps, qs);
          for (const [qs, bs, gs] of [
              [0, 0, "north"],
              [1, 0, "north"],
              [0, 1, "south"],
              [1, 1, "south"]
            ]) ss.push({
            chunk: [as / ZP + qs, 0, Ys / ZP + bs],
            facing: gs,
            neighbourhood: Ms.name
          })
        }))
      }));
      const Ms = UP + EP / 2,
        qs = ss => {
          let {
            chunk: qs
          } = ss;
          return Math.hypot(qs[0] * ZP + ZP / 2 - Ms, qs[2] * ZP + ZP / 2 - Ms)
        };
      return ss.sort(((ss, Ms) => qs(ss) - qs(Ms)))
    }
    const nP = {
        market: "Crate",
        demolition: "Moonstone Explosive",
        mining: "Iron Pickaxe",
        woodcutting: "Iron Axe",
        farming: "Wheat"
      },
      IP = {
        earningPower: "greenvilleGame:marketEarningPower",
        power: "greenvilleGame:demolitionPower",
        points: "greenvilleGame:demolitionPoints",
        depth: "greenvilleGame:miningDepth",
        value: "greenvilleGame:miningValue",
        backpack: "greenvilleGame:miningBackpack",
        luck: "greenvilleGame:luck"
      };

    function kP(ss, Ms) {
      switch (Ms) {
        case "quarry":
          return pP.quarry;
        case "demolitionYard":
          return pP.industry;
        case "marketStreet":
          return pP.market;
        case "farm":
          return pP.farm;
        case "lumberMill":
          return pP.lumberMill;
        case "supermarket":
          return ss("greenvilleGame:market");
        case "demolition":
        case "mining":
        case "woodcutting":
        case "farming":
          return ss(`greenvilleGame:${Ms}`)
      }
    }

    function xP(ss) {
      let {
        controller: Ms,
        children: qs
      } = ss;
      (0, ts.i)(zP, null);
      const [Ps, Ys] = (0, as.useState)(null), [bs, gs] = (0, as.useState)(null);
      (0, BP.m)(bs, ".RightElements"),
      function(ss) {
        const Ms = (0, iP.e)(Os.n),
          qs = (0, JP.p)(OP.g);
        (0, as.useLayoutEffect)((() => {
          if (!ss || null === Ms || !qs) return;
          const Ps = new ResizeObserver((() => {
            ss.style.setProperty("--greenville-top-bar-below", `${Math.ceil(Ms-ss.getBoundingClientRect().top)}px`)
          }));
          return Ps.observe(ss, {
            box: "border-box"
          }), () => {
            Ps.disconnect(), ss.style.removeProperty("--greenville-top-bar-below")
          }
        }), [ss, Ms, qs])
      }(Ps);
      const vs = Ms.getPlace(),
        Fs = "hudTown" === (null === vs || void 0 === vs ? void 0 : vs.kind) ? vs : null;
      return (0, Us.jsx)(Os.g, {
        placement: "topRight",
        children: (0, Us.jsx)("div", {
          ref: Ys,
          className: "GreenvilleHudColumn",
          children: (0, Us.jsxs)("div", {
            ref: gs,
            className: "GreenvilleHudColumnStack",
            children: [qs, Fs && (0, Us.jsx)(TP, {
              levels: Fs.levels
            }), "hudJob" === (null === vs || void 0 === vs ? void 0 : vs.kind) && (0, Us.jsx)(lP, {
              job: vs
            }), "hudHome" === (null === vs || void 0 === vs ? void 0 : vs.kind) && vs.bestTimes.length > 0 && (0, Us.jsx)(AP, {
              home: vs
            }), "hudSpleef" === (null === vs || void 0 === vs ? void 0 : vs.kind) && (0, Us.jsx)("div", {
              className: "GreenvilleTrackerCard",
              children: (0, Us.jsx)(LP, {
                rows: [
                  ["greenvilleGame:spleefEliminations", vs.eliminations],
                  ["greenvilleGame:spleefWins", vs.wins]
                ]
              })
            })]
          })
        })
      })
    }

    function LP(ss) {
      let {
        rows: Ms
      } = ss;
      const {
        t: qs
      } = (0, ks.H)();
      return (0, Us.jsx)("ul", {
        className: "GreenvilleTrackerRows",
        children: Ms.map((ss => {
          let [Ms, Ps] = ss;
          return (0, Us.jsxs)("li", {
            className: "GreenvilleTrackerRow",
            children: [(0, Us.jsx)("span", {
              className: "GreenvilleTrackerLabel",
              children: qs(Ms)
            }), (0, Us.jsx)("span", {
              className: "GreenvilleTrackerValue",
              children: (0, qM.h)(Ps)
            })]
          }, Ms)
        }))
      })
    }

    function TP(ss) {
      let {
        levels: Ms
      } = ss;
      const {
        t: qs
      } = (0, ks.H)();
      return (0, Us.jsxs)("div", {
        className: "GreenvilleTrackerCard GreenvilleJobsStrip",
        children: [(0, Us.jsx)("strong", {
          className: "GreenvilleTrackerTitle",
          children: qs("greenvilleGame:jobs")
        }), (0, Us.jsx)("ul", {
          className: "GreenvilleJobsStripJobs",
          children: Ps.map(((ss, Ps) => {
            const as = Ms[Ps],
              Ys = qs(`greenvilleGame:${ss}`);
            return (0, Us.jsxs)("li", {
              className: Bs()("GreenvilleJobsStripJob", {
                Max: as >= 50
              }),
              "aria-label": qs("greenvilleGame:jobLevel", {
                job: Ys,
                level: as
              }),
              children: [(0, Us.jsx)("span", {
                className: "GreenvilleJobsStripIcon",
                "aria-hidden": "true",
                children: (0, Us.jsx)(is.b, {
                  itemName: nP[ss],
                  amount: 0
                })
              }), (0, Us.jsx)("span", {
                className: "GreenvilleJobsStripName",
                "aria-hidden": "true",
                children: Ys
              }), (0, Us.jsx)("span", {
                className: "GreenvilleJobsStripLevel",
                "aria-hidden": "true",
                children: qs("greenvilleGame:levelShort", {
                  level: as
                })
              })]
            }, ss)
          }))
        })]
      })
    }

    function lP(ss) {
      let {
        job: {
          stats: Ms,
          next: qs
        }
      } = ss;
      const {
        t: Ps
      } = (0, ks.H)();
      return (0, Us.jsxs)(Us.Fragment, {
        children: [Ms.length > 0 && (0, Us.jsx)("div", {
          className: "GreenvilleTrackerCard",
          children: (0, Us.jsx)("ul", {
            className: "GreenvilleTrackerRows",
            children: Ms.map((ss => {
              let {
                stat: Ms,
                value: qs,
                max: as,
                boosted: Ys
              } = ss;
              return (0, Us.jsxs)("li", {
                className: "GreenvilleTrackerRow",
                children: [(0, Us.jsx)("span", {
                  className: "GreenvilleTrackerLabel",
                  children: Ps(IP[Ms])
                }), (0, Us.jsxs)("span", {
                  className: Bs()("GreenvilleTrackerValue", {
                    Boosted: Ys
                  }),
                  children: [(0, qM.h)(qs), null !== as && `/${(0,qM.h)(as)}`]
                })]
              }, Ms)
            }))
          })
        }), null !== qs && (0, Us.jsxs)("div", {
          className: "GreenvilleTrackerCard GreenvilleNextUnlock",
          children: [(0, Us.jsx)("span", {
            className: "GreenvilleNextUnlockEyebrow",
            children: Ps("greenvilleGame:nextUnlock")
          }), (0, Us.jsxs)("div", {
            className: "GreenvilleNextUnlockBody",
            children: [(0, Us.jsx)("span", {
              className: "GreenvilleNextUnlockIcon",
              "aria-hidden": "true",
              children: (0, Us.jsx)(is.b, {
                itemName: qs.item,
                amount: 0
              })
            }), (0, Us.jsxs)("span", {
              className: "GreenvilleNextUnlockText",
              children: [(0, Us.jsx)("strong", {
                className: "GreenvilleNextUnlockName",
                children: Ps(qs.nameKey)
              }), (0, Us.jsx)("span", {
                className: "GreenvilleNextUnlockLevel",
                children: Ps("greenvilleGame:unlockAtLevel", {
                  level: qs.level
                })
              })]
            })]
          })]
        })]
      })
    }

    function AP(ss) {
      let {
        home: Ms
      } = ss;
      const {
        t: qs,
        selectedLanguage: Ps
      } = (0, ks.H)(), as = (0, qq.h)("hiddenPlayerNames");
      return (0, Us.jsxs)("div", {
        className: "GreenvilleTrackerCard",
        children: [(0, Us.jsxs)("strong", {
          className: "GreenvilleTrackerTitle GreenvilleBestTimesTitle",
          children: [(0, Us.jsx)(UM.c, {
            name: "trophy"
          }), qs("greenvilleGame:parkourBestTimes")]
        }), (0, Us.jsx)("ol", {
          className: "GreenvilleTrackerRows",
          children: Ms.bestTimes.slice(0, 3).map(((ss, Ms) => {
            let {
              playerName: Ys,
              seconds: bs
            } = ss;
            return (0, Us.jsxs)("li", {
              className: Bs()("GreenvilleTrackerRow GreenvilleBestTime", {
                First: 0 === Ms
              }),
              children: [(0, Us.jsx)("span", {
                className: "GreenvilleBestTimeRank",
                children: Ms + 1
              }), (0, Us.jsx)("span", {
                className: "GreenvilleTrackerLabel",
                children: (0, DP.d)(Ys, as)
              }), (0, Us.jsx)("span", {
                className: "GreenvilleTrackerValue",
                children: qs("greenvilleGame:parkourTime", {
                  seconds: bs.toLocaleString(Ps.code, {
                    minimumFractionDigits: 1,
                    maximumFractionDigits: 1
                  })
                })
              })]
            }, `${Ms}|${Ys}`)
          }))
        })]
      })
    }
    const fP = "greenvilleLevelUpsView";
    class RP {
      constructor(ss) {
        this.publishReveals = ss, this.reveals = [], this.token = 0, this.holdTimer = null, this.heldAfterToken = 0, this.holdFor = ss => {
          var Ms, qs;
          this.dispose(), this.heldAfterToken = null !== (Ms = null === (qs = this.reveals[0]) || void 0 === qs ? void 0 : qs.token) && void 0 !== Ms ? Ms : this.token, this.holdTimer = window.setTimeout((() => {
            this.holdTimer = null, this.publishReveals(this.getReveals())
          }), ss)
        }, this.celebrate = (ss, Ms) => {
          this.setReveals([...this.reveals, {
            kind: "celebration",
            celebration: ss,
            gold: Ms,
            token: ++this.token
          }])
        }, this.revealed = ss => {
          this.setReveals(this.reveals.filter((Ms => Ms.token !== ss)))
        }
      }
      getReveals() {
        return null === this.holdTimer ? this.reveals : this.reveals.filter((ss => ss.token <= this.heldAfterToken))
      }
      dispose() {
        null !== this.holdTimer && (window.clearTimeout(this.holdTimer), this.holdTimer = null)
      }
      BX(ss) {
        const [Ms, qs, Ps] = ss;
        this.setReveals([...this.reveals, {
          kind: "levelUp",
          job: Ms,
          level: qs,
          unlocks: Ps.map((ss => {
            let [Ms, qs, Ps] = ss;
            return {
              item: Ms,
              nameKey: qs,
              level: Ps
            }
          })),
          token: ++this.token
        }])
      }
      setReveals(ss) {
        this.reveals = ss, this.publishReveals(this.getReveals())
      }
    }
    const yP = [{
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
      CP = {
        movedIn: "greenvilleGame:tutCelebrateMovedIn",
        firstGold: "greenvilleGame:tutCelebrateFirstGold",
        firstCar: "greenvilleGame:tutCelebrateFirstCar",
        lessonDone: "greenvilleGame:tutCelebrateLessonDone"
      },
      eP = Array.from({
        length: 16
      }, ((ss, Ms) => ({
        "--angle": 360 * Ms / 16 + Ms % 3 * 7 + "deg",
        "--distance": 5 + Ms % 4 * 1.2 + "rem",
        "--delay": Ms % 5 * 30 + "ms"
      })));

    function hP(ss) {
      let {
        controller: Ms
      } = ss;
      (0, ts.i)(fP, null);
      const qs = Ms.getReveals();
      return 0 === qs.length ? null : (0, Ks.createPortal)((0, Us.jsx)(NP, {
        reveal: qs[0],
        onDone: Ms.revealed
      }, qs[0].token), document.body)
    }

    function NP(ss) {
      let {
        reveal: Ms,
        onDone: qs
      } = ss;
      const {
        t: Ps
      } = (0, ks.H)(), Ys = (0, as.useRef)(null), bs = "levelUp" === Ms.kind ? Ms.unlocks : [], gs = 0 === bs.length ? 2600 : 4200;
      return (0, as.useLayoutEffect)((() => {
        const ss = document.querySelector(".GreenvilleTopBar");
        ss && Ys.current.style.setProperty("--top-bar-bottom", `${ss.getBoundingClientRect().bottom}px`)
      }), []), (0, as.useEffect)((() => {
        const ss = Ys.current.animate(yP, {
          duration: gs,
          fill: "both"
        });
        return ss.onfinish = () => {
          qs(Ms.token)
        }, () => {
          ss.onfinish = null, ss.cancel()
        }
      }), [Ms, gs, qs]), (0, Us.jsxs)("div", {
        ref: Ys,
        className: Bs()("GreenvilleLevelUpReveal", {
          Plain: 0 === bs.length
        }),
        style: {
          "--reveal-ms": `${gs}ms`,
          "--unlock-count": bs.length
        },
        role: "status",
        children: [bs.length > 0 && (0, Us.jsx)("div", {
          className: "GreenvilleLevelUpRevealStage",
          "aria-hidden": "true",
          children: (0, Us.jsxs)("div", {
            className: "GreenvilleLevelUpRevealMover",
            children: [(0, Us.jsx)("div", {
              className: "GreenvilleLevelUpRevealRays"
            }), (0, Us.jsx)("div", {
              className: "GreenvilleLevelUpRevealGlow"
            }), (0, Us.jsx)("div", {
              className: "GreenvilleLevelUpRevealSparks",
              children: eP.map(((ss, Ms) => (0, Us.jsx)("span", {
                style: ss
              }, Ms)))
            }), (0, Us.jsx)("div", {
              className: "GreenvilleLevelUpRevealIcon",
              children: bs.map((ss => (0, Us.jsx)("div", {
                className: "GreenvilleLevelUpRevealItem",
                children: (0, Us.jsx)(is.b, {
                  itemName: ss.item,
                  amount: 0
                })
              }, `${ss.level}|${ss.nameKey}`)))
            })]
          })
        }), (0, Us.jsxs)("div", {
          className: "GreenvilleLevelUpRevealText",
          children: ["levelUp" === Ms.kind && (0, Us.jsx)(uP, {
            levelUp: Ms
          }), "celebration" === Ms.kind && (0, Us.jsx)("span", {
            className: "GreenvilleLevelUpRevealName FullyFancyText",
            children: Ps(CP[Ms.celebration], {
              gold: (0, qM.h)(Ms.gold)
            })
          })]
        })]
      })
    }

    function uP(ss) {
      let {
        levelUp: {
          job: Ms,
          level: qs,
          unlocks: Ps
        }
      } = ss;
      const {
        t: as
      } = (0, ks.H)(), Ys = as(`greenvilleGame:${Ms}`);
      return (0, Us.jsxs)(Us.Fragment, {
        children: [Ps.length > 0 && (0, Us.jsxs)(Us.Fragment, {
          children: [(0, Us.jsx)("span", {
            className: "GreenvilleLevelUpRevealHeading SmallTextBold",
            children: as("greenvilleGame:levelUpUnlockHeading", {
              job: Ys,
              level: 1 === Ps.length ? Ps[0].level : qs
            })
          }), (0, Us.jsx)("span", {
            className: "GreenvilleLevelUpRevealNames",
            children: Ps.map((ss => (0, Us.jsx)("span", {
              className: "GreenvilleLevelUpRevealName FullyFancyText",
              children: as(ss.nameKey)
            }, `${ss.level}|${ss.nameKey}`)))
          })]
        }), 0 === Ps.length && (0, Us.jsxs)(Us.Fragment, {
          children: [(0, Us.jsx)("span", {
            className: "GreenvilleLevelUpRevealHeading SmallTextBold",
            children: as("greenvilleGame:levelUpHeading")
          }), (0, Us.jsx)("span", {
            className: "GreenvilleLevelUpRevealName FullyFancyText",
            children: as("greenvilleGame:jobLevel", {
              job: Ys,
              level: qs
            })
          })]
        })]
      })
    }
    const VP = "greenvilleMarketView";

    function wP(ss) {
      return ss.map((ss => {
        let [Ms, qs, Ps, as, Ys, bs] = ss;
        return {
          key: `${Ms}|${qs}|${Ps}|${as}|${Ys}`,
          icon: Ms,
          target: [qs, Ps, as],
          item: Ys,
          label: bs
        }
      }))
    }

    function rP(ss, Ms) {
      return Ms > 0 ? ss + Ms : 0
    }
    class jP {
      constructor(ss) {
        this.ez = ss, this.view = null
      }
      getView() {
        return this.view
      }
      BX(ss) {
        const Ms = performance.now();
        switch (ss[0]) {
          case "hide":
            this.view = null;
            break;
          case "marketPick": {
            const [qs, Ps, as, Ys, bs, gs] = ss;
            this.view = {
              job: {
                kind: qs,
                goods: Ps,
                shelves: Ys,
                speedyEndsAt: rP(Ms, bs),
                onTimeEndsAt: rP(Ms, gs)
              },
              waypoints: wP(as)
            };
            break
          }
          case "marketStock": {
            const [qs, Ps, as, Ys, bs] = ss;
            this.view = {
              job: {
                kind: qs,
                goods: Ps,
                shelves: [],
                speedyEndsAt: rP(Ms, Ys),
                onTimeEndsAt: rP(Ms, bs)
              },
              waypoints: wP(as)
            };
            break
          }
          case "marketDeliver": {
            const [qs, Ps, as, Ys, bs, gs] = ss;
            this.view = {
              job: {
                kind: qs,
                parcelsLeft: Ps,
                delivered: as,
                gold: Ys,
                endsAt: Ms + gs
              },
              waypoints: wP(bs)
            };
            break
          }
        }
        this.ez(this.view)
      }
    }
    var mP = qs(39622);
    const sa = [{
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

    function Ma(ss) {
      var Ms;
      let {
        controller: qs
      } = ss;
      (0, ts.i)(VP, null);
      const Ps = null === (Ms = qs.getView()) || void 0 === Ms ? void 0 : Ms.job;
      return "marketDeliver" !== (null === Ps || void 0 === Ps ? void 0 : Ps.kind) ? null : (0, Us.jsx)(Os.g, {
        placement: "topCentre",
        children: (0, Us.jsx)(qa, {
          endsAt: Ps.endsAt,
          delivered: Ps.delivered
        })
      })
    }

    function qa(ss) {
      let {
        endsAt: Ms,
        delivered: qs
      } = ss;
      const {
        t: Ps
      } = (0, ks.H)(), Ys = (0, mP.l)(Ms), bs = (0, as.useRef)(null), gs = (0, as.useRef)(null), vs = (0, as.useRef)({
        endsAt: Ms,
        delivered: qs
      }), [Fs, Xs] = (0, as.useState)(null);
      return (0, as.useLayoutEffect)((() => {
        const ss = qs > vs.current.delivered ? Math.round((Ms - vs.current.endsAt) / 1e3) : 0;
        var Ps;
        (vs.current = {
          endsAt: Ms,
          delivered: qs
        }, ss <= 0) || (Xs((Ms => {
          var qs;
          return {
            seconds: ss,
            token: (null !== (qs = null === Ms || void 0 === Ms ? void 0 : Ms.token) && void 0 !== qs ? qs : 0) + 1
          }
        })), (0, zs.d)() || (null === (Ps = gs.current) || void 0 === Ps || Ps.cancel(), gs.current = bs.current.animate(sa, {
          duration: 420,
          easing: "ease-out"
        })))
      }), [Ms, qs]), (0, as.useEffect)((() => () => {
        var ss;
        null === (ss = gs.current) || void 0 === ss || ss.cancel()
      }), []), (0, Us.jsxs)("div", {
        className: Bs()("GreenvilleMarketCountdown Market", {
          Urgent: Ys < 10
        }),
        role: "timer",
        children: [(0, Us.jsx)("div", {
          ref: bs,
          className: "GreenvilleMarketCountdownTime FullyFancyText",
          children: (0, mP.d)(Ys)
        }), null !== Fs && (0, Us.jsx)("div", {
          className: "GreenvilleMarketCountdownAdded FullyFancyText",
          onAnimationEnd: () => {
            Xs(null)
          },
          children: Ps("greenvilleGame:marketCountdownAdded", {
            seconds: Fs.seconds
          })
        }, Fs.token)]
      })
    }

    function Pa(ss) {
      var Ms;
      let {
        controller: qs
      } = ss;
      (0, ts.i)(VP, null);
      const Ps = null === (Ms = qs.getView()) || void 0 === Ms ? void 0 : Ms.job;
      return Ps ? (0, Us.jsxs)("div", {
        className: "GreenvilleTrackerCard",
        children: ["marketDeliver" === Ps.kind && (0, Us.jsx)(ba, {
          shift: Ps
        }), "marketDeliver" !== Ps.kind && (0, Us.jsx)(aa, {
          task: Ps
        })]
      }) : null
    }

    function aa(ss) {
      let {
        task: Ms
      } = ss;
      const {
        t: qs
      } = (0, ks.H)(), Ps = "marketPick" === Ms.kind && Ms.goods.every((ss => {
        let [, Ms] = ss;
        return 0 === Ms
      }));
      return (0, Us.jsxs)(Us.Fragment, {
        children: [(0, Us.jsx)("strong", {
          className: "GreenvilleTrackerTitle",
          children: qs("marketPick" === Ms.kind ? "greenvilleGame:marketPanelOrder" : "greenvilleGame:marketPanelCrate")
        }), (0, Us.jsx)("ul", {
          className: "GreenvilleTrackerRows",
          children: Ms.goods.map((ss => {
            let [Ms, Ps, as] = ss;
            return (0, Us.jsxs)("li", {
              className: Bs()("GreenvilleTrackerRow", {
                Done: 0 === Ps
              }),
              children: [(0, Us.jsx)("span", {
                className: "GreenvilleTrackerIcon",
                "aria-hidden": "true",
                children: (0, Us.jsx)(is.b, {
                  itemName: Ms,
                  amount: 0
                })
              }), (0, Us.jsx)("span", {
                className: "GreenvilleTrackerLabel",
                children: (0, vP.g)(qs, Ms)
              }), (0, Us.jsxs)("span", {
                className: "GreenvilleTrackerValue",
                children: [as - Ps, "/", as]
              })]
            }, Ms)
          }))
        }), Ps && (0, Us.jsx)("div", {
          className: "GreenvilleTrackerReady",
          role: "status",
          children: qs("greenvilleGame:marketPanelReturn")
        }), (0, Us.jsx)(Ya, {
          speedyEndsAt: Ms.speedyEndsAt,
          onTimeEndsAt: Ms.onTimeEndsAt
        })]
      })
    }

    function Ya(ss) {
      let {
        speedyEndsAt: Ms,
        onTimeEndsAt: qs
      } = ss;
      const {
        t: Ps
      } = (0, ks.H)(), as = (0, mP.l)(Ms), Ys = (0, mP.l)(qs);
      return as > 0 ? (0, Us.jsx)("div", {
        className: "GreenvilleTrackerTip",
        children: Ps("greenvilleGame:marketPanelSpeedy", {
          seconds: as
        })
      }) : Ys > 0 ? (0, Us.jsx)("div", {
        className: "GreenvilleTrackerTip OnTime",
        children: Ps("greenvilleGame:marketPanelOnTime", {
          seconds: Ys
        })
      }) : null
    }

    function ba(ss) {
      let {
        shift: Ms
      } = ss;
      const {
        t: qs
      } = (0, ks.H)();
      return (0, Us.jsxs)(Us.Fragment, {
        children: [(0, Us.jsx)("strong", {
          className: "GreenvilleTrackerTitle",
          children: qs("greenvilleGame:marketPanelDeliveries")
        }), (0, Us.jsxs)("ul", {
          className: "GreenvilleTrackerRows",
          children: [(0, Us.jsxs)("li", {
            className: "GreenvilleTrackerRow",
            children: [(0, Us.jsx)("span", {
              className: "GreenvilleTrackerLabel",
              children: qs("greenvilleGame:marketPanelParcels")
            }), (0, Us.jsx)("span", {
              className: "GreenvilleTrackerValue",
              children: Ms.parcelsLeft
            })]
          }), (0, Us.jsxs)("li", {
            className: "GreenvilleTrackerRow",
            children: [(0, Us.jsx)("span", {
              className: "GreenvilleTrackerLabel",
              children: qs("greenvilleGame:marketPanelDelivered")
            }), (0, Us.jsx)("span", {
              className: "GreenvilleTrackerValue",
              children: Ms.delivered
            })]
          }), (0, Us.jsxs)("li", {
            className: "GreenvilleTrackerRow",
            children: [(0, Us.jsx)("span", {
              className: "GreenvilleTrackerLabel",
              children: qs("greenvilleGame:marketPanelEarned")
            }), (0, Us.jsx)("span", {
              className: "GreenvilleTrackerIcon",
              "aria-hidden": "true",
              children: (0, Us.jsx)(is.b, {
                itemName: "Gold Coin",
                amount: 0
              })
            }), (0, Us.jsx)("span", {
              className: "GreenvilleTrackerValue Gold",
              children: (0, qM.h)(Ms.gold)
            })]
          })]
        }), 0 === Ms.parcelsLeft && (0, Us.jsx)("div", {
          className: "GreenvilleTrackerReady",
          role: "status",
          children: qs("greenvilleGame:marketPanelBackToBay")
        })]
      })
    }
    var ga = qs(41571);
    const va = [1, .8, .2],
      Fa = .02,
      za = [];
    class Xa {
      constructor(ss, Ms) {
        this.api = ss, this.market = Ms, this.shelves = za, this.goods = new Map
      }
      frame() {
        var ss;
        const Ms = null === (ss = this.market.getView()) || void 0 === ss ? void 0 : ss.job,
          qs = "marketPick" === (null === Ms || void 0 === Ms ? void 0 : Ms.kind) ? Ms.shelves : za;
        if (qs !== this.shelves) {
          this.shelves = qs;
          for (const [ss, Ms] of this.goods) {
            qs.some((Ms => {
              let [qs] = Ms;
              return qs === ss
            })) || (this.disposeMeshes(Ms), this.goods.delete(ss))
          }
          for (const [ss, Ms] of qs) this.goods.has(ss) || this.goods.set(ss, [this.buildMesh(Ms, !1), this.buildMesh(Ms, !0)])
        }
      }
      dispose() {
        for (const ss of this.goods.values()) this.disposeMeshes(ss);
        this.goods.clear(), this.shelves = za
      }
      buildMesh(ss, Ms) {
        const qs = [ss[0], ss[1], ss[2]],
          Ps = [],
          as = [];
        for (let Ys = 0; Ys < ss.length; Ys += 6) {
          const bs = [ss[Ys] - qs[0] - Fa, ss[Ys + 1] - qs[1] - Fa, ss[Ys + 2] - qs[2] - Fa],
            gs = [ss[Ys + 3] - qs[0] + Fa, ss[Ys + 4] - qs[1] + Fa, ss[Ys + 5] - qs[2] + Fa],
            vs = [gs[0] - bs[0], gs[1] - bs[1], gs[2] - bs[2]],
            Fs = [(bs[0] + gs[0]) / 2, (bs[1] + gs[1]) / 2, (bs[2] + gs[2]) / 2];
          Ms ? (0, ga.c)(Ps, as, Fs, vs, .06) : (0, ga.i)(Ps, as, Fs, vs)
        }
        return this.api.createGameMesh({
          positions: Ps,
          indices: as
        }, {
          rgb: va,
          alpha: Ms ? .85 : .14
        }, qs)
      }
      disposeMeshes(ss) {
        for (const Ms of ss) this.api.disposeGameMesh(Ms)
      }
    }
    const da = {
        marketShelf: "cart-shopping",
        marketHouse: "house",
        marketDepot: "truck"
      },
      oa = {
        marketShelf: "shelf",
        marketHouse: "house",
        marketDepot: "plain"
      };

    function Ba(ss) {
      let {
        market: Ms,
        markers: qs
      } = ss;
      (0, ts.i)(VP, null);
      const Ps = Ms.getView();
      if (null === Ps || void 0 === Ps || !Ps.waypoints.length) return null;
      const {
        job: as,
        waypoints: Ys
      } = Ps, bs = "marketDeliver" === as.kind ? [] : as.goods;
      return (0, Us.jsx)("div", {
        className: "GreenvilleMarketWaypoints",
        children: Ys.map((ss => {
          var Ms, Ps;
          return (0, Us.jsx)(Oa, {
            waypoint: ss,
            left: null !== (Ms = null === (Ps = bs.find((Ms => {
              let [qs] = Ms;
              return qs === ss.item
            }))) || void 0 === Ps ? void 0 : Ps[1]) && void 0 !== Ms ? Ms : null,
            bind: qs.waypoints.bindMarker(ss.key)
          }, ss.key)
        }))
      })
    }

    function Oa(ss) {
      let {
        waypoint: {
          icon: Ms,
          item: qs,
          label: Ps
        },
        left: as,
        bind: Ys
      } = ss;
      return (0, Us.jsxs)(Ja, {
        bind: Ys,
        look: oa[Ms],
        label: Ps,
        children: [null !== qs && (0, Us.jsx)("span", {
          className: "GreenvilleMarketWaypointItem",
          children: (0, Us.jsx)(is.b, {
            itemName: qs,
            amount: 0
          })
        }), null !== as && (0, Us.jsxs)("span", {
          className: "GreenvilleMarketWaypointCount SmallTextBold",
          children: ["\xd7", as]
        }), null === qs && (0, Us.jsx)(UM.c, {
          name: da[Ms]
        })]
      })
    }

    function Ja(ss) {
      let {
        bind: Ms,
        look: qs,
        label: Ps,
        extra: as,
        children: Ys
      } = ss;
      return (0, Us.jsxs)("div", {
        ref: Ms,
        className: Bs()("GreenvilleMarketWaypoint", {
          House: "house" === qs,
          Shelf: "shelf" === qs
        }),
        children: ["house" === qs && (0, Us.jsx)(ia, {}), (0, Us.jsx)("div", {
          className: "GreenvilleMarketWaypointBadge",
          children: Ys
        }), as, (0, Us.jsxs)("div", {
          className: "GreenvilleMarketWaypointLabels",
          children: [null !== Ps && (0, Us.jsx)("span", {
            className: "GreenvilleMarketWaypointLabel SmallTextBold",
            children: Ps
          }), (0, Us.jsx)("span", {
            className: "GreenvilleMarketWaypointDistance SmallTextBold"
          })]
        })]
      })
    }

    function ia() {
      const ss = (0, as.useRef)(null);
      return (0, Cq.b)(ss), (0, Us.jsx)("span", {
        ref: ss,
        className: "GreenvilleMarketWaypointPulse"
      })
    }
    const Da = {
      labels: "GreenvilleMarketWaypointLabels",
      distance: "GreenvilleMarketWaypointDistance"
    };
    class ta {
      constructor(ss) {
        this.market = ss, this.waypoints = new Fs.b(Da, "greenvilleGame:marketDistance")
      }
      frame(ss, Ms) {
        this.waypoints.setRender(ss);
        const qs = this.market.getView();
        if (qs && this.waypoints.hasMarkers())
          for (const {
              key: Ps,
              icon: as,
              target: Ys
            }
            of qs.waypoints) {
            const [ss, bs, gs] = Ys;
            if (this.waypoints.update(Ps, ss, bs + 1, gs, Ms), "marketShelf" === as && "marketPick" === qs.job.kind) {
              const qs = null !== Ms && Math.hypot(ss - Ms[0], gs - Ms[2]) < 6;
              this.waypoints.toggleClass(Ps, "Near", qs)
            }
          }
      }
    }
    const Ga = "greenvilleMapView",
      Za = {
        open: !1
      };
    class Ua extends DM {
      constructor(ss, Ms, qs) {
        super(Za, ss, Ms), this.nav = qs, this.open = () => {
          this.show({
            open: !0
          })
        }
      }
      dropPresses() {}
      set(ss) {
        super.set(ss), this.nav.setFullMapOpen(ss.open)
      }
    }
    var Qa = qs(41734),
      Wa = qs(41719);
    const Ea = {
      Street: "St",
      Avenue: "Ave",
      Road: "Rd",
      Lane: "Ln"
    };

    function ca(ss, Ms) {
      return Ms.map(((Ms, qs) => {
        const Ps = Ms.lastIndexOf(" "),
          as = Ms.slice(Ps + 1);
        let Ys = Ea[as];
        return void 0 === Ys && (console.warn(`Greenville street "${Ms}" has no suffix abbreviation`), Ys = as), {
          axis: ss,
          line: qs,
          name: Ms,
          shortName: Ms.slice(0, Ps),
          suffix: Ys
        }
      }))
    }
    const Sa = {
        eastWest: ca("eastWest", ["Hillcrest Road", "Oak Street", "Main Street", "Elm Street", "Harbour Road"]),
        northSouth: ca("northSouth", ["Willow Lane", "Birch Avenue", "Market Street", "Maple Avenue", "Station Road"])
      },
      pa = {
        kind: "outside"
      };

    function Ha(ss, Ms, qs) {
      return 100 * (ss + 1) + Ms + (qs ? 1 : 0)
    }

    function Ka(ss, Ms, qs, Ps) {
      return {
        x0: UP + ss,
        z0: UP + Ms,
        x1: UP + ss + qs - 1,
        z1: UP + Ms + Ps - 1
      }
    }
    let na = null;

    function Ia(ss, Ms, qs, Ps) {
      if (Ps && "outside" !== Ps.kind) {
        const {
          box: qs
        } = Ps;
        if (!cP(qs, ss, Ms) && cP({
            x0: qs.x0 - 2,
            z0: qs.z0 - 2,
            x1: qs.x1 + 2,
            z1: qs.z1 + 2
          }, ss, Ms)) return Ps
      }
      return function(ss, Ms, qs) {
        const {
          eastWest: Ps,
          northSouth: as
        } = Sa;
        switch (ss.kind) {
          case "outside":
            return pa;
          case "street": {
            const Ms = ss.segment * WP + QP,
              qs = ss.line * WP;
            return {
              kind: "street",
              box: "eastWest" === ss.axis ? Ka(Ms, qs, WP - QP, QP) : Ka(qs, Ms, QP, WP - QP),
              street: Sa[ss.axis][ss.line],
              block: 100 * (ss.segment + 1)
            }
          }
          case "junction": {
            const Ys = Ka(ss.column * WP, ss.row * WP, QP, QP),
              bs = [Ps[ss.row], as[ss.column]],
              gs = "street" === (null === qs || void 0 === qs ? void 0 : qs.kind) ? qs.street : "junction" === (null === qs || void 0 === qs ? void 0 : qs.kind) ? qs.along : null,
              vs = gs && bs.includes(gs) ? gs : Math.abs(Math.sin(Ms)) > Math.abs(Math.cos(Ms)) ? bs[0] : bs[1];
            return {
              kind: "junction",
              box: Ys,
              along: vs,
              cross: vs === bs[0] ? bs[1] : bs[0]
            }
          }
          case "plot": {
            const Ms = ss.column * WP + QP + ss.dx * QP,
              qs = ss.row * WP + QP + ss.dz * QP,
              as = 0 === ss.dz;
            return {
              kind: "plot",
              box: Ka(Ms, qs, QP, QP),
              plotId: (Ys = (UP + Ms) / QP, bs = (UP + qs) / QP, na || (na = new Map(KP().map(((ss, Ms) => {
                let {
                  chunk: qs
                } = ss;
                return [`${qs[0]},${qs[2]}`, Ms + 1]
              })))), na.get(`${Ys},${bs}`)),
              number: Ha(ss.column, 0 === ss.dx ? 30 : 70, as),
              street: Ps[as ? ss.row : ss.row + 1],
              neighbourhood: ss.neighbourhood
            }
          }
          case "tile": {
            const {
              column: Ms,
              row: qs,
              district: as
            } = ss;
            return {
              kind: "tile",
              box: Ka(Ms * WP + QP, qs * WP + QP, WP - QP, WP - QP),
              district: as,
              number: Ha(Ms, 50, !0),
              street: Ps[qs]
            }
          }
        }
        var Ys, bs
      }(function(ss, Ms) {
        const qs = ss - UP,
          Ps = Ms - UP;
        if (qs < 0 || Ps < 0 || qs >= EP || Ps >= EP) return {
          kind: "outside"
        };
        const as = Math.floor(qs / WP),
          Ys = Math.floor(Ps / WP),
          bs = qs - as * WP - QP,
          gs = Ps - Ys * WP - QP;
        if (bs < 0 && gs < 0) return {
          kind: "junction",
          column: as,
          row: Ys
        };
        if (gs < 0) return {
          kind: "street",
          axis: "eastWest",
          line: Ys,
          segment: as
        };
        if (bs < 0) return {
          kind: "street",
          axis: "northSouth",
          line: as,
          segment: Ys
        };
        const vs = SP[Ys][as];
        return "residential" === vs.kind ? {
          kind: "plot",
          column: as,
          row: Ys,
          dx: Math.floor(bs / QP),
          dz: Math.floor(gs / QP),
          neighbourhood: vs.name
        } : {
          kind: "tile",
          column: as,
          row: Ys,
          district: vs.district
        }
      }(ss, Ms), qs, Ps)
    }

    function ka(ss) {
      switch (ss.kind) {
        case "outside":
          return "outside";
        case "junction":
          return `junction|${ss.along.name}|${ss.cross.name}`;
        case "plot":
        case "tile":
          return `${ss.kind}|${ss.number}|${ss.street.name}`;
        case "street":
          return `street|${ss.block}|${ss.street.name}`
      }
    }
    const xa = tP.f.bX,
      La = {
        origin: UP,
        size: EP,
        nP: -2 * xa,
        IP: 4 * xa
      },
      Ta = new Set(["quarry", "industry"]);
    const la = {
        origin: 1562 * xa,
        size: 13 * xa,
        nP: 0,
        IP: 5 * xa
      },
      Aa = qs.p + "static/media/greenvilleSewers.9ca15fd9e781052910dd.png";
    var fa = qs(41624),
      Ra = qs(41728),
      ya = qs(42681),
      Ca = qs(42677),
      ea = qs(933);
    const ha = tP.f.bX;
    class Na {
      constructor(ss, Ms, qs) {
        this.api = ss, this.map = Ms, this.canvas = document.createElement("canvas"), this.context = this.canvas.getContext("2d"), this.image = this.context.createImageData(ha, ha), this.columns = void 0, this.lowestLayer = void 0, this.layers = void 0, this.plots = void 0, this.baked = null, this.kB = !1, this.ids = new Uint16Array(ha * ha), this.tops = new Int32Array(ha * ha), this.edgeIds = new Uint16Array(ha), this.edgeTops = new Int32Array(ha), this.heights = void 0, this.versions = void 0, this.current = void 0, this.stale = void 0, this.painted = void 0, this.order = [], this.focus = {
          column: -1,
          row: -1
        }, this.colours = null, this.host = null, this.timer = null, this.cancelIdle = null, this.pass = ss => {
          this.cancelIdle = null;
          let Ms = !1;
          const qs = performance.now();
          let Ps = !0;
          if (this.colours && this.host && this.host.clientWidth > 0)
            for (const as of this.order) {
              if (!this.readVersions(as)) continue;
              const Ys = !ss.didTimeout && ss.timeRemaining() < 2;
              if (!Ps && (Ys || performance.now() - qs > 6)) {
                Ms = !0;
                break
              }
              Ps = !1, this.versions.set(this.current, as * this.layers), this.paint(as % this.columns, Math.floor(as / this.columns), this.colours.lookup, this.colours.drawn)
            }
          this.schedule(Ms ? 0 : 500)
        };
        const {
          origin: Ps,
          size: as,
          nP: Ys,
          IP: bs
        } = Ms.area;
        this.columns = as / ha, this.lowestLayer = Ys / ha, this.layers = (bs - Ys) / ha, this.plots = new Set(qs.map((ss => {
          let {
            chunkX: Ms,
            chunkZ: qs
          } = ss;
          return qs * this.columns + Ms
        }))), this.heights = new Int32Array(as * as).fill(ya.e), this.versions = new Float64Array(this.columns * this.columns * this.layers).fill(NaN), this.current = new Float64Array(this.layers), this.stale = new Uint8Array(this.columns * this.columns), this.painted = new Uint8Array(this.columns * this.columns), this.canvas.width = as, this.canvas.height = as, this.canvas.className = "GreenvilleNavMapTerrain", 0 !== qs.length ? (this.focusOn(Ps + as / 2, Ps + as / 2), Promise.all([(0, Ca.b)(), this.drawBakedMap()]).then((ss => {
          let [Ms] = ss;
          this.colours = {
            lookup: Ms,
            drawn: Ms.getDrawnIds()
          }
        }), (ss => {
          console.error("Greenville map: block colours failed to load", ss)
        })), this.schedule(0)) : this.drawBakedMap()
      }
      mount(ss) {
        this.host = ss, null === ss || void 0 === ss || ss.replaceChildren(this.canvas)
      }
      focusOn(ss, Ms) {
        const {
          columns: qs
        } = this, {
          origin: Ps
        } = this.map.area, as = Math.min(qs - 1, Math.max(0, Math.floor((ss - Ps) / ha))), Ys = Math.min(qs - 1, Math.max(0, Math.floor((Ms - Ps) / ha)));
        as === this.focus.column && Ys === this.focus.row || (this.focus = {
          column: as,
          row: Ys
        }, this.order = [...this.plots].sort(((ss, Ms) => Math.hypot(ss % qs - as, Math.floor(ss / qs) - Ys) - Math.hypot(Ms % qs - as, Math.floor(Ms / qs) - Ys))))
      }
      forget(ss, Ms) {
        const qs = Ms * this.columns + ss;
        this.stale[qs] = 1, this.versions.fill(NaN, qs * this.layers, (qs + 1) * this.layers)
      }
      dispose() {
        var ss, Ms;
        null !== this.timer && clearTimeout(this.timer), null === (ss = this.cancelIdle) || void 0 === ss || ss.call(this), this.host = null, this.kB = !0, null === (Ms = this.baked) || void 0 === Ms || Ms.close(), this.baked = null
      }
      async drawBakedMap() {
        try {
          const ss = await fetch(this.map.imageUrl);
          if (!ss.ok) throw new Error(`HTTP ${ss.status}`);
          const Ms = await createImageBitmap(await ss.blob(), {
            colorSpaceConversion: "none"
          });
          if (this.kB) return void Ms.close();
          this.baked = Ms, this.context.drawImage(Ms, 0, 0)
        } catch (ss) {
          console.error("Greenville map: the baked map failed to load", ss)
        }
      }
      schedule(ss) {
        this.timer = setTimeout((() => {
          this.timer = null, this.cancelIdle = (0, ea.c)(this.pass, {
            timeoutMs: 1e3
          })
        }), ss)
      }
      readVersions(ss) {
        const {
          origin: Ms
        } = this.map.area, qs = Ms / ha + ss % this.columns, Ps = Ms / ha + Math.floor(ss / this.columns);
        let as = !1;
        for (let bs = 0; bs < this.layers; bs++) {
          var Ys;
          const Ms = null !== (Ys = this.api.getChunkVersion(qs, this.lowestLayer + bs, Ps)) && void 0 !== Ys ? Ys : 0;
          this.current[bs] = Ms, as ||= Ms !== this.versions[ss * this.layers + bs]
        }
        return as
      }
      repaintIfPainted(ss, Ms) {
        const qs = Ms * this.columns + ss;
        ss < this.columns && Ms < this.columns && 1 === this.painted[qs] && this.versions.fill(NaN, qs * this.layers, (qs + 1) * this.layers)
      }
      storeHeights(ss, Ms) {
        const {
          size: qs
        } = this.map.area;
        let Ps = !1,
          as = !1;
        for (let Ys = 0; Ys < this.ids.length; Ys++) {
          const bs = Ys % ha,
            gs = Math.floor(Ys / ha),
            vs = (Ms * ha + gs) * qs + ss * ha + bs,
            Fs = 0 === this.ids[Ys] ? ya.e : this.tops[Ys];
          this.heights[vs] !== Fs && (Ps ||= bs === ha - 1, as ||= gs === ha - 1, this.heights[vs] = Fs)
        }
        Ps && this.repaintIfPainted(ss + 1, Ms), as && this.repaintIfPainted(ss, Ms + 1)
      }
      readEdgeHeights(ss, Ms, qs, Ps, as) {
        const {
          origin: Ys,
          size: bs,
          nP: gs,
          IP: vs
        } = this.map.area;
        this.api.readColumnTops(ss, Ms, qs, Ps, gs, vs, as, this.edgeIds, this.edgeTops);
        const Fs = qs - ss;
        for (let zs = 0; zs < ha; zs++) {
          const qs = (Ms - Ys + Math.floor(zs / Fs)) * bs + ss - Ys + zs % Fs;
          this.heights[qs] = 0 === this.edgeIds[zs] ? ya.e : this.edgeTops[zs]
        }
      }
      paint(ss, Ms, qs, Ps) {
        const {
          origin: as,
          size: Ys,
          nP: bs,
          IP: gs
        } = this.map.area, vs = Ms * this.columns + ss, Fs = 1 === this.stale[vs];
        this.stale[vs] = 0;
        const zs = as + ss * ha,
          Xs = as + Ms * ha,
          ds = Ys - (ss + 1) * ha,
          {
            ids: os,
            tops: Bs,
            heights: Os
          } = this;
        if (0 === this.current[0 - this.lowestLayer]) return void(Fs && (this.context.clearRect(ds, Ms * ha, ha, ha), this.baked && this.context.drawImage(this.baked, ds, Ms * ha, ha, ha, ds, Ms * ha, ha, ha), os.fill(0), this.storeHeights(ss, Ms)));
        this.painted[vs] = 1, this.api.readColumnTops(zs, Xs, zs + ha, Xs + ha, bs, gs, Ps, os, Bs), this.storeHeights(ss, Ms), this.plots.has(vs - 1) || this.readEdgeHeights(zs - 1, Xs, zs, Xs + ha, Ps), this.plots.has(vs - this.columns) || this.readEdgeHeights(zs, Xs - 1, zs + ha, Xs, Ps);
        const is = this.image.data;
        for (let Ds = 0; Ds < ha; Ds++)
          for (let Ps = 0; Ps < ha; Ps++) {
            const as = 4 * (Ds * ha + ha - 1 - Ps),
              bs = os[Ds * ha + Ps];
            if (0 === bs) {
              is[as + 3] = 0;
              continue
            }
            const gs = ss * ha + Ps,
              vs = Ms * ha + Ds;
            qs.drawPixel(is, as, bs, Bs[Ds * ha + Ps], Os[(vs - 1) * Ys + gs], Os[vs * Ys + gs - 1])
          }
        this.context.putImageData(this.image, ds, Ms * ha)
      }
    }
    const ua = 5 * Math.PI / 180,
      Va = {
        u: NaN,
        v: NaN,
        left: NaN,
        top: NaN,
        scale: NaN,
        heading: NaN
      };
    class wa {
      constructor(ss) {
        this.onTerrainHost = ss, this.terrainHost = null, this.ZX = null, this.worldResize = null, this.worldPx = {
          width: 0,
          height: 0
        }, this.arrowTrack = null, this.arrow = null, this.written = {
          ...Va
        }, this.goalTrack = null, this.goal = null, this.mountTerrain = ss => {
          this.terrainHost = ss, this.onTerrainHost()
        }, this.mountWorld = ss => {
          var Ms;
          this.ZX = ss, this.written = {
            ...Va
          }, null === (Ms = this.worldResize) || void 0 === Ms || Ms.disconnect(), this.worldResize = null, ss && (this.worldResize = new ResizeObserver((ss => {
            let [Ms] = ss;
            this.worldPx = {
              width: Ms.contentRect.width,
              height: Ms.contentRect.height
            }, this.written.scale = NaN
          })), this.worldResize.observe(ss))
        }, this.mountArrow = ss => {
          var Ms;
          this.arrowTrack = ss, this.arrow = null !== (Ms = null === ss || void 0 === ss ? void 0 : ss.querySelector(".GreenvilleNavArrow")) && void 0 !== Ms ? Ms : null, this.written = {
            ...Va
          }
        }, this.mountGoal = ss => {
          this.goalTrack = ss, ss && (ss.hidden = null === this.goal), this.written.left = NaN
        }
      }
      setGoal(ss) {
        this.goal = ss, this.goalTrack && (this.goalTrack.hidden = null === ss), this.written.left = NaN
      }
      write(ss, Ms, qs, Ps, as, Ys, bs) {
        const {
          ZX: gs,
          arrowTrack: vs,
          arrow: Fs,
          written: zs
        } = this;
        if (!gs || !vs || !Fs) return;
        const Xs = Math.abs(Math.atan2(Math.sin(qs - zs.heading), Math.cos(qs - zs.heading))),
          ds = Ys !== zs.scale,
          {
            width: os,
            height: Bs
          } = this.worldPx,
          Os = ds || !(Math.hypot((Ps - zs.left) * os, (as - zs.top) * Bs) < 1),
          is = ds || !(Math.hypot(ss - zs.u, Ms - zs.v) * Math.min(os, Bs) * Ys < 1);
        Os && (this.written.left = Ps, this.written.top = as, gs.style.transform = `translate(${100*Ps}%, ${100*as}%) scale(${Ys})`, this.writeGoal(Ps, as, Ys)), is && (this.written.u = ss, this.written.v = Ms, vs.style.transform = `translate(${100*ss}%, ${100*Ms}%)`), (ds || Xs >= ua) && (Fs.style.transform = `translate(-50%, -50%) scale(${1/Ys}) rotate(${180+180*qs/Math.PI}deg)`, this.written.heading = qs), ds && (gs.style.setProperty("--greenville-map-unzoom", String(1 / Ys)), gs.style.setProperty("--greenville-map-fade", String(bs)), this.written.scale = Ys)
      }
      writeGoal(ss, Ms, qs) {
        const {
          goal: Ps,
          goalTrack: as
        } = this;
        if (!Ps || !as) return;
        const Ys = ss + Ps[0] * qs - .5,
          bs = Ms + Ps[1] * qs - .5,
          gs = Math.min(1, .4 / Math.max(Math.abs(Ys), Math.abs(bs)));
        as.style.transform = `translate(${100*(.5+Ys*gs)}%, ${100*(.5+bs*gs)}%)`
      }
    }
    const ra = "greenvilleNavAddress",
      ja = "greenvilleNavPlots",
      ma = "greenvilleNavMarkers",
      sY = {
        kind: "outside"
      };
    class MY {
      constructor(ss, Ms, qs, Ps) {
        this.map = ss, this.publishAddress = Ms, this.publishPlots = qs, this.publishMarkers = Ps, this.address = sY, this.addressKey = ka(sY), this.block = {
          x: NaN,
          y: NaN,
          z: NaN
        }, this.inSewers = !1, this.plots = void 0, this.markers = [], this.terrain = null, this.minimap = void 0, this.homeGate = null, this.fullMap = void 0, this.fullMapOpen = !1, this.fullMapZoom = Ra.f, this.zoom = 0, this.lastFrameMs = NaN, this.reducedMotion = null, this.logLocalScale = void 0, this.placeTerrain = () => {
          this.terrain.mount(this.fullMapOpen && this.fullMap.terrainHost ? this.fullMap.terrainHost : this.minimap.terrainHost)
        }, this.minimap = new wa(this.placeTerrain), this.fullMap = new wa(this.placeTerrain);
        const {
          origin: as,
          size: Ys
        } = ss.area;
        this.logLocalScale = Math.log(Ys / 80), this.plots = {
          plots: (ss.city ? KP() : []).map(((ss, Ms) => {
            let {
              chunk: qs,
              facing: Ps
            } = ss;
            return {
              plotId: Ms + 1,
              chunkX: qs[0] - as / tP.f.bX,
              chunkZ: qs[2] - as / tP.f.bX,
              facing: Ps,
              state: "vacant",
              mine: !1
            }
          })),
          animate: !1
        }
      }
      start(ss) {
        this.terrain = new Na(ss, this.map, this.plots.plots)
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
      setGoal(ss) {
        const {
          origin: Ms,
          size: qs
        } = this.map.area;
        this.minimap.setGoal(ss && [(Ms + qs - ss.x) / qs, (ss.z - Ms) / qs])
      }
      BX(ss) {
        const Ms = [...this.plots.plots];
        for (const [Ys, bs, gs] of "plotsAll" === ss[0] ? ss[1] : [ss[1]]) {
          const ss = Ms[Ys - 1];
          var qs;
          if (ss.state === bs && ss.mine === gs || (Ms[Ys - 1] = {
              ...ss,
              state: bs,
              mine: gs
            }), ss.state !== bs) null === (qs = this.terrain) || void 0 === qs || qs.forget(ss.chunkX, ss.chunkZ)
        }
        this.plots = {
          plots: Ms,
          animate: "plotsOne" === ss[0]
        };
        const Ps = Ms.find((ss => ss.mine)),
          as = this.map.area.origin / tP.f.bX;
        this.homeGate = Ps ? function(ss, Ms, qs) {
          const Ps = ss[0] * ZP,
            as = ss[2] * ZP,
            Ys = ZP / 2 + .5;
          return "north" === Ms ? [Ps + Ys, as - qs] : [Ps + ZP - Ys, as + ZP + qs]
        }([Ps.chunkX + as, 0, Ps.chunkZ + as], Ps.facing, 1) : null, this.publishPlots(this.plots)
      }
      receiveMarkers(ss) {
        this.markers = ss.map((ss => {
          const [Ms, qs] = [this.toMapUnits(ss[2]), this.toMapUnits(ss[3])];
          return "mapPlace" === ss[0] ? {
            kind: "place",
            place: ss[1],
            x: Ms,
            z: qs
          } : {
            kind: "npc",
            face: null === ss[1] ? "npc" : `npc_${ss[1]}`,
            x: Ms,
            z: qs
          }
        })), this.publishMarkers(this.markers)
      }
      setFullMapOpen(ss) {
        ss !== this.fullMapOpen && (this.fullMapOpen = ss, this.fullMapZoom = Ra.f, this.placeTerrain())
      }
      setFullMapZoom(ss) {
        this.fullMapZoom = ss
      }
      frame(ss, Ms, qs) {
        if (!Ms) return;
        const Ps = Math.floor(Ms[0]),
          as = Math.floor(Ms[1]),
          Ys = Math.floor(Ms[2]),
          {
            origin: bs,
            size: gs
          } = this.map.area;
        if (Ps !== this.block.x || as !== this.block.y || Ys !== this.block.z) {
          Ps === this.block.x && Ys === this.block.z || (this.terrain.focusOn(Ps, Ys), this.address = Ia(Ps, Ys, ss.cameraHeading, this.address)), this.block = {
            x: Ps,
            y: as,
            z: Ys
          };
          const Ms = this.map.city && (vs = this.address, Fs = as, zs = this.inSewers, !(Fs >= (zs ? -1 : -3)) && ("street" === vs.kind || "junction" === vs.kind || "tile" === vs.kind && !Ta.has(vs.district))),
            qs = ka(this.address);
          qs === this.addressKey && Ms === this.inSewers || (this.addressKey = qs, this.inSewers = Ms, this.publishAddress(this.address))
        }
        var vs, Fs, zs;
        const Xs = performance.now(),
          ds = function(ss, Ms, qs, Ps) {
            return !ss || Ps || "tile" === Ms.kind && "quarry" === Ms.district ? 1 : qs || "plot" !== Ms.kind && "tile" !== Ms.kind ? 0 : 1
          }(this.map.city, this.address, qs, this.inSewers);
        if (this.zoom !== ds) {
          this.reducedMotion ??= window.matchMedia("(prefers-reduced-motion: reduce)");
          const ss = this.reducedMotion.matches ? 1 : 1 - Math.exp(-(Xs - this.lastFrameMs) / 150);
          this.zoom += (ds - this.zoom) * (Number.isNaN(ss) ? 1 : ss), Math.abs(ds - this.zoom) < .002 && (this.zoom = ds)
        }
        this.lastFrameMs = Xs;
        const os = (bs + gs - Ms[0]) / gs,
          Bs = (Ms[2] - bs) / gs,
          Os = ss.cameraHeading;
        if (this.fullMapOpen) {
          const {
            zoom: ss,
            x: Ms,
            y: qs
          } = this.fullMapZoom;
          this.fullMap.write(os, Bs, Os, Ms, qs, ss, 0)
        } else if (this.isMapShown()) {
          const ss = Math.exp(this.zoom * this.logLocalScale),
            Ms = os + (.5 - os) * this.zoom - os * ss,
            qs = Bs + (.5 - Bs) * this.zoom - Bs * ss;
          this.minimap.write(os, Bs, Os, Ms, qs, ss, this.zoom)
        }
      }
      toMapUnits(ss) {
        return (ss - this.map.area.origin) / tP.f.bX
      }
    }
    const qY = EP / tP.f.bX,
      PY = `matrix(-1 0 0 1 ${qY} 0)`,
      aY = .08,
      YY = [{
        transform: "scaleY(0)"
      }, {
        transform: "scaleY(1)"
      }],
      bY = [{
        opacity: 1
      }, {
        opacity: 0
      }],
      gY = {
        quarry: nP.mining,
        industry: nP.demolition,
        market: nP.market,
        lumberMill: nP.woodcutting,
        farm: nP.farming,
        dealership: "Light Blue Car"
      },
      vY = {
        drillBay: nP.mining,
        vanBay: "Yellow Kart",
        carPickup: "Light Blue Car",
        demolitionPit: nP.demolition,
        farmField: nP.farming,
        woods: nP.woodcutting
      },
      FY = SP.flatMap(((ss, Ms) => ss.map(((ss, qs) => ({
        tile: ss,
        x: 1 + 3 * qs,
        z: 1 + 3 * Ms
      }))))),
      zY = FY.flatMap((ss => {
        let {
          tile: Ms,
          x: qs,
          z: Ps
        } = ss;
        return "residential" === Ms.kind ? [] : [{
          tile: Ms,
          x: qs,
          z: Ps
        }]
      })),
      XY = FY.flatMap((ss => {
        let {
          tile: Ms,
          x: qs,
          z: Ps
        } = ss;
        return "residential" === Ms.kind ? [{
          name: Ms.name,
          x: qs,
          z: Ps
        }] : []
      })),
      dY = [...Sa.eastWest, ...Sa.northSouth],
      oY = {
        "--greenville-sewers-fog": 32 / (2 * EP) * 100 + "%"
      },
      BY = {
        "--greenville-map-tile": 2 / qY * 100 + "cqw"
      };

    function OY(ss, Ms) {
      return {
        left: (qY - ss) / qY * 100 + "%",
        top: Ms / qY * 100 + "%"
      }
    }

    function JY(ss) {
      let {
        axis: Ms,
        line: qs
      } = ss;
      const Ps = .3,
        as = 3 * qs + Ps,
        Ys = qY - .6;
      return "eastWest" === Ms ? {
        x: Ps,
        y: as,
        width: Ys,
        height: .4
      } : {
        x: as,
        y: Ps,
        width: .4,
        height: Ys
      }
    }

    function iY(ss) {
      let {
        controller: Ms,
        full: qs = !1
      } = ss;
      const Ps = qs ? Ms.fullMap : Ms.minimap;
      (0, ts.i)(ja, null), (0, ts.i)(ra, null);
      const as = Ms.isInSewers(),
        {
          plots: Ys,
          animate: bs
        } = Ms.getPlots(),
        {
          city: gs
        } = Ms.map;
      return (0, Us.jsxs)("div", {
        className: Bs()("GreenvilleNavMap", {
          Full: qs,
          Sewers: as
        }),
        style: qs ? BY : void 0,
        children: [(0, Us.jsx)("div", {
          className: "GreenvilleNavMapWorld",
          ref: Ps.mountWorld,
          children: (0, Us.jsxs)("div", {
            className: "GreenvilleNavMapPlane",
            children: [gs && (0, Us.jsx)("svg", {
              className: "GreenvilleNavMapPlan",
              viewBox: `0 0 ${qY} ${qY}`,
              preserveAspectRatio: "none",
              shapeRendering: "crispEdges",
              children: (0, Us.jsxs)("g", {
                transform: PY,
                children: [(0, Us.jsx)("rect", {
                  className: "GreenvilleNavGround",
                  width: qY,
                  height: qY
                }), dY.map((ss => (0, Us.jsx)("rect", {
                  className: "GreenvilleNavRoad",
                  ...JY(ss)
                }, ss.name))), zY.map((ss => {
                  let {
                    tile: Ms,
                    x: qs,
                    z: Ps
                  } = ss;
                  return (0, Us.jsx)("rect", {
                    className: "GreenvilleNavDistrict",
                    "data-district": Ms.district,
                    x: qs,
                    y: Ps,
                    width: 2,
                    height: 2
                  }, Ms.district)
                })), Ys.map((ss => (0, Us.jsx)(GY, {
                  plot: ss,
                  animate: bs
                }, ss.plotId)))]
              })
            }), (0, Us.jsx)("div", {
              className: "GreenvilleNavMapTerrainHost",
              ref: Ps.mountTerrain
            }), gs && (0, Us.jsxs)(Us.Fragment, {
              children: [(0, Us.jsx)("svg", {
                className: "GreenvilleNavMapLots",
                viewBox: `0 0 ${qY} ${qY}`,
                preserveAspectRatio: "none",
                children: (0, Us.jsx)("g", {
                  transform: PY,
                  children: Ys.map((ss => (0, Us.jsx)("rect", {
                    className: Bs()("GreenvilleNavLot", {
                      Vacant: "vacant" === ss.state,
                      Loading: "loading" === ss.state,
                      Mine: ss.mine
                    }),
                    x: ss.chunkX + aY,
                    y: ss.chunkZ + aY,
                    width: .84,
                    height: .84
                  }, ss.plotId)))
                })
              }), as && (0, Us.jsx)("img", {
                className: "GreenvilleNavSewers",
                src: Aa,
                alt: "",
                draggable: !1
              }), zY.map((ss => {
                let {
                  tile: Ms,
                  x: qs,
                  z: Ps
                } = ss;
                const as = gY[Ms.district];
                return as && (0, Us.jsx)("span", {
                  className: "GreenvilleNavPin GreenvilleNavLandmark",
                  style: OY(qs + 1, Ps + 1),
                  children: (0, Us.jsx)(is.b, {
                    itemName: as,
                    amount: 0
                  })
                }, Ms.district)
              })), qs && (0, Us.jsx)(DY, {}), (0, Us.jsx)(tY, {
                controller: Ms
              })]
            }), (0, Us.jsxs)("div", {
              className: "GreenvilleNavArrowTrack",
              ref: Ps.mountArrow,
              children: [as && (0, Us.jsx)("div", {
                className: "GreenvilleNavSewersFog",
                style: oY
              }), (0, Us.jsx)("div", {
                className: "GreenvilleNavArrow",
                children: (0, Us.jsx)("svg", {
                  viewBox: "-1 -1 2 2",
                  children: (0, Us.jsx)("polygon", {
                    points: "0,-0.8 0.62,0.62 0,0.28 -0.62,0.62"
                  })
                })
              })]
            }), Ys.map((ss => ss.mine && (0, Us.jsx)("span", {
              className: "GreenvilleNavPin GreenvilleNavHome",
              style: OY(ss.chunkX + .5, ss.chunkZ + ("north" === ss.facing ? 0 : 1)),
              children: (0, Us.jsx)(UM.c, {
                name: "house"
              })
            }, ss.plotId)))]
          })
        }), !qs && (0, Us.jsx)("div", {
          className: "GreenvilleNavGoalTrack",
          ref: Ms.minimap.mountGoal,
          children: (0, Us.jsx)("span", {
            className: "GreenvilleNavPin GreenvilleNavGoal",
            children: (0, Us.jsx)(UM.c, {
              name: "flag"
            })
          })
        })]
      })
    }

    function DY() {
      return (0, Us.jsxs)(Us.Fragment, {
        children: [zY.map((ss => {
          let {
            tile: Ms,
            x: qs,
            z: Ps
          } = ss;
          return (0, Us.jsx)("span", {
            className: Bs()("GreenvilleNavPlaceName SmallTextBold", {
              UnderLandmark: Ms.district in gY
            }),
            style: OY(qs + 1, Ps + 1),
            children: pP[Ms.district]
          }, Ms.district)
        })), XY.map((ss => {
          let {
            name: Ms,
            x: qs,
            z: Ps
          } = ss;
          return (0, Us.jsx)("span", {
            className: "GreenvilleNavPlaceName Neighbourhood SmallTextLight",
            style: OY(qs + 1, Ps + 1),
            children: Ms
          }, Ms)
        }))]
      })
    }

    function tY(ss) {
      let {
        controller: Ms
      } = ss;
      return (0, ts.i)(ma, null), (0, Us.jsx)(Us.Fragment, {
        children: Ms.getMarkers().map(((ss, Ms) => (0, Us.jsxs)("span", {
          className: "GreenvilleNavPin GreenvilleNavMarker",
          style: OY(ss.x, ss.z),
          children: ["npc" === ss.kind && (0, Us.jsx)(fa.b, {
            icon: ss.face
          }), "place" === ss.kind && (0, Us.jsx)(is.b, {
            itemName: vY[ss.place],
            amount: 0
          })]
        }, Ms)))
      })
    }
    const GY = (0, as.memo)((function(ss) {
      let {
        plot: Ms,
        animate: qs
      } = ss;
      const Ps = (0, as.useRef)(null),
        Ys = (0, as.useRef)(Ms.state),
        bs = (0, as.useRef)(null);
      return (0, as.useLayoutEffect)((() => {
        var ss;
        const as = Ys.current;
        Ys.current = Ms.state, as !== Ms.state && (null === (ss = bs.current) || void 0 === ss || ss.cancel(), qs && !(0, zs.d)() && ("built" === Ms.state ? bs.current = Ps.current.animate(YY, {
          duration: 300,
          easing: "ease-out"
        }) : "vacant" === Ms.state && (bs.current = Ps.current.animate(bY, {
          duration: 400,
          easing: "ease-in"
        }))))
      }), [Ms.state]), (0, as.useEffect)((() => () => {
        var ss;
        null === (ss = bs.current) || void 0 === ss || ss.cancel()
      }), []), (0, Us.jsxs)(Us.Fragment, {
        children: [(0, Us.jsx)("rect", {
          className: "GreenvilleNavPlotGrass",
          x: Ms.chunkX + aY,
          y: Ms.chunkZ + aY,
          width: .84,
          height: .84
        }), (0, Us.jsx)("rect", {
          ref: Ps,
          className: Bs()("GreenvilleNavPlotRoof", {
            Loading: "loading" === Ms.state,
            Built: "built" === Ms.state,
            Mine: Ms.mine
          }),
          x: Ms.chunkX + aY,
          y: Ms.chunkZ + aY,
          width: .84,
          height: .84
        })]
      })
    }));

    function ZY(ss) {
      let {
        controller: Ms,
        nav: qs
      } = ss;
      const Ps = (0, ts.i)(Ga, Ms.getView()),
        {
          t: Ys
        } = (0, ks.H)(),
        bs = (0, as.useRef)(null);
      return (0, Us.jsx)(KM, {
        open: Ps.open,
        onDismiss: Ms.dismiss,
        title: Ys("greenvilleGame:map"),
        className: "GreenvilleMapBoard",
        children: (0, Us.jsxs)("div", {
          ref: bs,
          className: "GreenvilleMapFrame",
          children: [(0, Us.jsx)(iY, {
            controller: qs,
            full: !0
          }), (0, Us.jsx)(UY, {
            frame: bs,
            nav: qs
          })]
        })
      })
    }

    function UY(ss) {
      let {
        frame: Ms,
        nav: qs
      } = ss;
      const {
        t: Ps
      } = (0, ks.H)(), Ys = (0, Wa.d)(Ms, !0, "", 1);
      return (0, as.useEffect)((() => {
        qs.setFullMapZoom(Ys.view)
      }), [qs, Ys.view]), (0, Us.jsx)(Qa.b, {
        zoom: Ys,
        zoomInLabel: Ps("greenvilleGame:mapZoomIn"),
        zoomOutLabel: Ps("greenvilleGame:mapZoomOut")
      })
    }
    var QY = qs(1812);

    function WY(ss) {
      let {
        controller: Ms,
        onOpen: qs
      } = ss;
      const [Ps, Ys] = (0, as.useState)((() => Ms.isMapShown()));
      (0, ts.f)(ra, (() => {
        Ys(Ms.isMapShown())
      }));
      const bs = (0, Ds.c)(),
        {
          isTouchScreen: gs
        } = (0, ns.p)(["isTouchScreen"]),
        {
          t: vs
        } = (0, ks.H)(),
        [Fs, zs] = (0, as.useState)(null);
      return function(ss) {
        (0, as.useLayoutEffect)((() => {
          if (!ss) return;
          const Ms = ss.closest(".GreenvilleHudColumnStack"),
            qs = new ResizeObserver((() => {
              ss.offsetWidth > 0 && Ms.style.setProperty("--greenville-map-width", `${ss.offsetWidth}px`)
            }));
          return qs.observe(ss), () => {
            qs.disconnect()
          }
        }), [ss])
      }(Fs), (0, Us.jsx)("div", {
        className: Bs()("GreenvilleNavRoom", {
          Hidden: bs || !Ps
        }),
        children: (0, Us.jsxs)("button", {
          ref: zs,
          type: "button",
          className: "GreenvilleNav",
          "aria-label": vs("greenvilleGame:map"),
          ...(0, QY.h)(qs, "pointerup"),
          onMouseDown: ss => {
            ss.preventDefault()
          },
          children: [(0, Us.jsx)(iY, {
            controller: Ms
          }), (0, Us.jsxs)("span", {
            className: "GreenvilleNavOpenHint",
            children: [gs && (0, Us.jsx)(UM.c, {
              name: "expand",
              className: "GreenvilleNavExpandIcon"
            }), !gs && (0, Us.jsx)(Is.e, {
              noaAction: "OpenTasksAndLeaderboard",
              padHidesKey: !0
            })]
          })]
        })
      })
    }
    const EY = qs.p + "static/media/greenvilleCity.eadd76d06b8dfb594e19.png",
      cY = qs.p + "static/media/greenvilleGrove.71253c8c4ae6c9cacba5.png",
      SY = {
        area: La,
        imageUrl: EY,
        city: !0
      },
      pY = {
        area: la,
        imageUrl: cY,
        city: !1
      };

    function HY(ss) {
      return ss >= 75 ? "face-smile" : ss >= 50 ? "face-diagonal-mouth" : ss >= 25 ? "face-worried" : "face-dizzy"
    }

    function KY(ss) {
      const Ms = Math.round(ss);
      return `${Ms>0?"+":""}${Ms}%`
    }

    function nY(ss) {
      let {
        controller: Ms
      } = ss;
      (0, ts.i)(XP, null);
      const qs = Ms.getMood();
      return qs ? (0, Us.jsx)(Os.g, {
        placement: "statBars",
        children: (0, Us.jsx)(IY, {
          mood: qs
        })
      }) : null
    }

    function IY(ss) {
      let {
        mood: Ms
      } = ss;
      const {
        t: qs
      } = (0, ks.H)(), Ps = function(ss) {
        const [, Ms] = (0, as.useState)(0);
        return (0, as.useEffect)((() => {
          const qs = ss - performance.now();
          if (qs <= 0) return;
          const Ps = window.setTimeout((() => {
            Ms((ss => ss + 1))
          }), qs);
          return () => {
            window.clearTimeout(Ps)
          }
        }), [ss]), ss > performance.now()
      }(Ms.restedEndsAt), {
        energy: Ys,
        breakEvenEnergy: bs,
        luckPercent: gs
      } = Ms, vs = null !== gs && void 0 !== gs ? gs : Ms.earningsPercent;
      return (0, Us.jsxs)("div", {
        className: Bs()("GreenvilleMoodChip", {
          Exhausted: Ys < 25,
          Rested: Ps,
          Tired: !Ps && Ys < bs && Ys >= 25,
          Drained: !Ps && Ys < 25
        }),
        role: "img",
        "aria-label": qs("greenvilleGame:moodEnergyLabel", {
          energy: Math.round(Ys)
        }),
        children: [(0, Us.jsx)(UM.c, {
          name: HY(Ys),
          className: "GreenvilleMoodChipFace"
        }), Ps && (0, Us.jsx)("span", {
          className: "GreenvilleMoodChipZz",
          children: qs("greenvilleGame:moodRestedGlyph")
        }), (0, Us.jsxs)("div", {
          className: "GreenvilleMoodChipMeter",
          style: {
            "--greenville-break-even": `${bs}%`
          },
          children: [(0, Us.jsx)("div", {
            className: "GreenvilleMoodChipBar",
            children: (0, Us.jsx)("div", {
              className: "GreenvilleMoodChipFill",
              style: {
                transform: `scaleX(${Math.min(100,Math.max(0,Ys))/100})`
              }
            })
          }), (0, Us.jsx)("div", {
            className: "GreenvilleMoodChipTick"
          })]
        }), null === gs && (0, Us.jsx)("span", {
          className: "GreenvilleMoodChipCoin",
          "aria-hidden": "true",
          children: (0, Us.jsx)(is.b, {
            itemName: "Gold Coin",
            amount: 0
          })
        }), (0, Us.jsxs)("span", {
          className: Bs()("GreenvilleMoodChipEarnings", {
            Positive: Math.round(vs) > 0,
            Negative: Math.round(vs) < 0
          }),
          children: [null !== gs && (0, Us.jsx)("span", {
            className: "GreenvilleMoodChipLuck",
            children: qs("greenvilleGame:luck")
          }), KY(vs)]
        }), Ms.adBoosted && (0, Us.jsx)("span", {
          className: "GreenvilleMoodChipBoost",
          children: (0, Us.jsx)(UM.c, {
            name: "bolt"
          })
        })]
      })
    }

    function kY(ss) {
      let {
        controller: Ms
      } = ss;
      (0, ts.i)(zP, null);
      const qs = Ms.getPlace();
      return "hudHome" !== (null === qs || void 0 === qs ? void 0 : qs.kind) || null === qs.runStartedAt ? null : (0, Us.jsx)(Os.g, {
        placement: "topCentre",
        children: (0, Us.jsx)(xY, {
          startedAt: qs.runStartedAt
        })
      })
    }

    function xY(ss) {
      let {
        startedAt: Ms
      } = ss;
      const qs = Math.max(0, Math.floor(-(0, mP.h)(Ms)));
      return (0, Us.jsx)("div", {
        className: "GreenvilleMarketCountdown",
        role: "timer",
        children: (0, Us.jsxs)("div", {
          className: "GreenvilleMarketCountdownTime FullyFancyText",
          children: [Math.floor(qs / 60), ":", String(qs % 60).padStart(2, "0")]
        })
      })
    }
    const LY = "greenvilleSmugglerView",
      TY = {
        open: !1,
        deals: [],
        soldOutSlots: [],
        selected: 0,
        rotatesAtMs: 0,
        statusKey: null,
        boughtSlot: null
      };
    class lY extends DM {
      constructor(ss, Ms, qs, Ps) {
        super(TY, ss, Ms), this.onBought = Ps, this.purchases = void 0, this.day = 0, this.select = ss => {
          this.set({
            ...this.getView(),
            selected: ss
          })
        }, this.buy = ss => {
          const Ms = this.getView();
          Ms.open && this.purchases.FX() && !Ms.soldOutSlots.includes(ss) && this.purchases.push([this.day, ss])
        }, this.purchases = new JM(((ss, Ms) => {
          let [Ps, as] = ss;
          qs(Ps, as, Ms)
        }), (() => {}))
      }
      BX(ss) {
        if ("close" === ss[0]) return void this.close();
        const [Ms, qs, Ps, as, Ys, bs] = ss;
        null !== bs && this.purchases.takeAnswer(bs[0]);
        const gs = this.getView();
        if ("update" === Ms && !gs.open) return;
        this.day = qs;
        const vs = Ps.findIndex(((ss, Ms) => !Ys.includes(Ms)));
        let Fs = "update" === Ms ? gs : TY;
        if (null !== bs) {
          const [, ss, Ms] = bs;
          Fs = {
            statusKey: null === ss ? Ms : "greenvilleGame:smugglerBought",
            boughtSlot: ss
          }
        }
        const zs = {
          open: !0,
          deals: Ps,
          soldOutSlots: Ys,
          selected: gs.open ? gs.selected : Math.max(0, vs),
          rotatesAtMs: Date.now() + as,
          statusKey: Fs.statusKey,
          boughtSlot: Fs.boughtSlot
        };
        "open" === Ms ? this.show(zs) : this.set(zs), null !== bs && null !== bs[1] && this.onBought()
      }
      dropPresses() {
        this.purchases.clear()
      }
    }
    var AY = qs(41749);
    const fY = {
      rotatesSoon: "greenvilleGame:smugglerRotatesSoon",
      rotatesMinutes: "greenvilleGame:smugglerRotatesMinutes",
      rotatesHours: "greenvilleGame:smugglerRotatesHours"
    };

    function RY(ss) {
      let {
        deal: Ms
      } = ss;
      const {
        t: qs
      } = (0, ks.H)(), [Ps, as] = Ms;
      return (0, Us.jsxs)(Us.Fragment, {
        children: [(0, Us.jsx)(pM, {
          item: Ps
        }), as > 1 && ` ${qs("greenvilleGame:smugglerAmount",{amount:as})}`]
      })
    }

    function yY(ss, Ms) {
      return ss.boughtSlot === Ms ? "bought" : ss.soldOutSlots.includes(Ms) ? "soldOut" : "forSale"
    }

    function CY(ss) {
      let [, , Ms, qs] = ss;
      return Ms < qs
    }

    function eY(ss) {
      let {
        state: Ms,
        deal: qs
      } = ss;
      const {
        t: Ps
      } = (0, ks.H)();
      return (0, Us.jsxs)(Us.Fragment, {
        children: ["bought" === Ms && (0, Us.jsx)("span", {
          className: "GreenvilleBoardBadge",
          children: Ps("greenvilleGame:smugglerJustBought")
        }), "soldOut" === Ms && (0, Us.jsx)("span", {
          className: "GreenvilleBoardBadge Muted",
          children: Ps("greenvilleGame:smugglerSoldOut")
        }), "forSale" === Ms && CY(qs) && (0, Us.jsxs)("span", {
          className: "GreenvilleBoardBadge",
          children: [(0, Us.jsx)(UM.c, {
            name: "cloud-fog"
          }), Ps("greenvilleGame:smugglerFogSale")]
        })]
      })
    }
    const hY = {
      forSale: "greenvilleGame:smugglerBuy",
      bought: "greenvilleGame:smugglerJustBought",
      soldOut: "greenvilleGame:smugglerSoldOut"
    };

    function NY(ss) {
      let {
        view: Ms,
        gold: qs,
        controller: Ps
      } = ss;
      const {
        t: as
      } = (0, ks.H)(), Ys = Ms.selected, bs = Ms.deals[Ys], [gs, , vs, Fs] = bs, zs = yY(Ms, Ys), Xs = vs > qs;
      return (0, Us.jsxs)(xM, {
        icon: (0, Us.jsx)(HM, {
          item: gs
        }),
        name: (0, Us.jsx)(RY, {
          deal: bs
        }),
        badges: (0, Us.jsx)(eY, {
          state: zs,
          deal: bs
        }),
        children: [(0, Us.jsx)("dl", {
          className: "GreenvilleBoardFacts",
          children: (0, Us.jsxs)("div", {
            children: [(0, Us.jsx)("dt", {
              children: as("greenvilleGame:smugglerPrice")
            }), (0, Us.jsx)("dd", {
              children: (0, Us.jsx)(Pq, {
                amount: vs,
                fullAmount: "forSale" === zs ? Fs : vs,
                fb: "forSale" === zs ? qs : void 0
              })
            })]
          })
        }), (0, Us.jsxs)("div", {
          className: "GreenvilleBoardActions",
          children: ["forSale" === zs && Xs && (0, Us.jsx)("span", {
            className: "GreenvilleBoardHint",
            children: as("greenvilleGame:smugglerRefusedMissingGold")
          }), (0, Us.jsx)(QM.j, {
            disabled: "forSale" !== zs || Xs,
            onClick: () => {
              Ps.buy(Ys)
            },
            children: as(hY[zs])
          })]
        })]
      })
    }

    function uY(ss) {
      var Ms;
      let {
        controller: qs
      } = ss;
      const Ps = (0, ts.i)(LY, qs.getView()),
        as = gM(),
        {
          t: Ys
        } = (0, ks.H)(),
        bs = (0, AY.b)(fY, Ps.rotatesAtMs, Ps.open);
      return 0 === Ps.deals.length ? null : (0, Us.jsxs)(KM, {
        open: Ps.open,
        onDismiss: qs.dismiss,
        title: Ys("greenvilleGame:smugglerTitle"),
        className: "GreenvilleSmugglerBoard",
        headerExtra: (0, Us.jsx)(Yq, {
          children: (0, Us.jsx)("span", {
            className: "GreenvilleBoardLevel",
            children: bs
          })
        }),
        status: {
          speaker: Ys("greenvilleGame:smugglerName"),
          line: Ys(null !== (Ms = Ps.statusKey) && void 0 !== Ms ? Ms : "greenvilleGame:smugglerIntro")
        },
        children: [(0, Us.jsx)(IM, {
          roomy: !0,
          children: Ps.deals.map(((ss, Ms) => {
            const [Ys, , bs] = ss, gs = yY(Ps, Ms);
            return (0, Us.jsxs)(kM, {
              icon: (0, Us.jsx)(HM, {
                item: Ys
              }),
              name: (0, Us.jsx)(RY, {
                deal: ss
              }),
              selected: Ms === Ps.selected,
              locked: "soldOut" === gs,
              className: Bs()("GreenvilleSmugglerPocket", {
                Bought: "bought" === gs
              }),
              onSelect: () => {
                qs.select(Ms)
              },
              children: [(0, Us.jsx)(eY, {
                state: gs,
                deal: ss
              }), (0, Us.jsx)(Pq, {
                amount: bs,
                fb: "forSale" === gs ? as : void 0,
                inTile: !0
              })]
            }, Ms)
          }))
        }), (0, Us.jsx)(NY, {
          view: Ps,
          gold: as,
          controller: qs
        })]
      })
    }
    var VY = qs(36604);
    const wY = [{
        transform: "translateY(100%)",
        opacity: 0
      }, {
        transform: "translateY(0)",
        opacity: 1
      }],
      rY = [{
        transform: "translateY(-100%)",
        opacity: 0
      }, {
        transform: "translateY(0)",
        opacity: 1
      }];

    function jY(ss) {
      return ss ? `${ss.number}|${ss.street.name}` : ""
    }

    function mY(ss) {
      let {
        address: Ms,
        large: qs,
        rootRef: Ps
      } = ss;
      const Ys = function(ss) {
          switch (ss.kind) {
            case "junction":
              return [{
                street: ss.along,
                number: null
              }, {
                street: ss.cross,
                number: null
              }];
            case "plot":
            case "tile":
              return [{
                street: ss.street,
                number: ss.number
              }, null];
            case "street":
              return [{
                street: ss.street,
                number: ss.block
              }, null]
          }
        }(Ms),
        bs = qs && "plot" === Ms.kind ? Ms.neighbourhood : null,
        gs = (0, as.useRef)(null),
        vs = (0, as.useRef)(null),
        Fs = (0, as.useRef)(Ys),
        Xs = (0, as.useRef)({
          large: qs,
          top: 0,
          height: 0
        }),
        ds = (0, as.useRef)([]),
        os = (0, as.useRef)(null);
      (0, as.useLayoutEffect)((() => {
        const ss = Fs.current;
        if (Fs.current = Ys, (0, zs.d)()) return;
        const Ms = [];
        if (jY(ss[0]) !== jY(Ys[0]) && Ms.push(gs.current.animate(wY, {
            duration: 180,
            easing: "ease-out"
          })), Ys[1] && !ss[1] && Ms.push(vs.current.animate(rY, {
            duration: 220,
            easing: "ease-out"
          })), Ms.length > 0) {
          for (const ss of ds.current) ss.cancel();
          ds.current = Ms
        }
      }), [jY(Ys[0]), jY(Ys[1])]), (0, as.useLayoutEffect)((() => {
        var ss;
        const Ms = Ps.current,
          as = Xs.current;
        Xs.current = {
          large: qs,
          top: Ms.offsetTop,
          height: Ms.offsetHeight
        }, as.large === qs || 0 === as.height || 0 === Ms.offsetHeight || (0, zs.d)() || (null === (ss = os.current) || void 0 === ss || ss.cancel(), os.current = Ms.animate([{
          transform: `translateY(${as.top-Ms.offsetTop}px) scale(${as.height/Ms.offsetHeight})`
        }, {
          transform: "none"
        }], {
          duration: 260,
          easing: "ease-out"
        }))
      }), [qs, bs, jY(Ys[0]), jY(Ys[1])]), (0, as.useEffect)((() => {
        const ss = Ps.current,
          Ms = new ResizeObserver((() => {
            Xs.current = {
              ...Xs.current,
              top: ss.offsetTop,
              height: ss.offsetHeight
            }
          }));
        return Ms.observe(ss.parentElement), () => {
          var ss;
          Ms.disconnect();
          for (const Ms of ds.current) Ms.cancel();
          null === (ss = os.current) || void 0 === ss || ss.cancel()
        }
      }), [Ps]);
      const [Os, is] = Ys;
      return (0, Us.jsxs)("div", {
        ref: Ps,
        className: Bs()("GreenvilleNavSign", {
          Large: qs
        }),
        children: [(0, Us.jsxs)("div", {
          className: "GreenvilleNavBlade",
          children: [null !== bs && (0, Us.jsx)("span", {
            className: "GreenvilleNavHeader",
            children: bs
          }), (0, Us.jsx)(sb, {
            blade: Os,
            textRef: gs
          })]
        }), is && (0, Us.jsx)("div", {
          ref: vs,
          className: "GreenvilleNavBlade",
          children: (0, Us.jsx)(sb, {
            blade: is
          })
        })]
      })
    }

    function sb(ss) {
      let {
        blade: Ms,
        textRef: qs
      } = ss;
      return (0, Us.jsxs)("span", {
        ref: qs,
        className: "GreenvilleNavBladeText",
        children: [null !== Ms.number && (0, Us.jsx)("span", {
          className: "GreenvilleNavNumber",
          children: Ms.number
        }), (0, Us.jsxs)("span", {
          className: "GreenvilleNavStreet",
          children: [Ms.street.shortName, " ", (0, Us.jsx)("span", {
            className: "GreenvilleNavSuffix",
            children: Ms.street.suffix
          })]
        })]
      })
    }
    const Mb = "4rem",
      qb = `translateY(${Mb}) scale(1.4)`,
      Pb = [{
        transform: qb,
        opacity: 0
      }, {
        transform: qb,
        opacity: 1,
        offset: .12
      }, {
        transform: qb,
        opacity: 1,
        offset: .7,
        easing: "ease-in-out"
      }, {
        transform: "none",
        opacity: 1
      }],
      ab = [{
        opacity: 0
      }, {
        opacity: 1
      }];

    function Yb(ss) {
      var Ms;
      let {
        controller: qs,
        nav: Ps
      } = ss;
      (0, ts.i)(zP, null), (0, ts.i)(ra, null);
      const {
        t: Ys
      } = (0, ks.H)(), bs = (0, Ds.c)(), gs = (0, as.useRef)(null), vs = (0, as.useRef)(null), Fs = (0, as.useRef)(null), Xs = (0, as.useRef)(null), ds = (0, as.useRef)(null), os = (0, as.useRef)(null), Bs = (0, qq.h)("hiddenPlayerNames"), [is, Gs] = (0, as.useState)(null), {
        top: Zs,
        bottom: Qs
      } = (0, VY.o)(is), Ws = qs.getPlace(), Es = Ps.getAddress(), cs = Ps.isInSewers(), Ss = Ws && function(ss, Ms, qs, Ps, as) {
        if (Ps) return {
          key: "sewers",
          name: ss("greenvilleGame:placeSewers"),
          eyebrow: null
        };
        switch (Ms.kind) {
          case "hudTown":
            return "city" !== Ms.place ? {
              key: Ms.place,
              name: ss(`greenvilleGame:${Ms.place}`),
              eyebrow: null
            } : "tile" === qs.kind ? {
              key: `place|${pP[qs.district]}`,
              name: pP[qs.district],
              eyebrow: null
            } : "outside" === qs.kind ? {
              key: "city|outside",
              name: ss("greenvilleGame:placeGreenville"),
              eyebrow: null
            } : null;
          case "hudJob": {
            const qs = kP(ss, Ms.place);
            return {
              key: `place|${qs}`,
              name: qs,
              eyebrow: null
            }
          }
          case "hudHome": {
            const qs = Ms.isOwner ? ss("greenvilleGame:placeYourHouse") : ss("greenvilleGame:homePlayersHouse", {
                player: (0, DP.d)(Ms.ownerName, as)
              }),
              Ps = `home|${Ms.ownerName}|${Ms.houseName}`;
            return null === Ms.houseName ? {
              key: Ps,
              name: qs,
              eyebrow: null
            } : {
              key: Ps,
              name: Ms.houseName,
              eyebrow: qs
            }
          }
          case "hudSpleef":
            return {
              key: "spleef", name: ss("greenvilleGame:placeSpleef"), eyebrow: null
            }
        }
      }(Ys, Ws, Es, cs, Bs), ps = Ss ? Ss.key : null;
      (0, as.useLayoutEffect)((() => {
        var ss, Ms, qs, Ps;
        if (null === ps) return null === (qs = Xs.current) || void 0 === qs || qs.cancel(), void(null === (Ps = ds.current) || void 0 === Ps || Ps.cancel());
        if (gs.current === ps) return;
        if (gs.current = ps, bs) return;
        const as = (0, zs.d)();
        null === (ss = Xs.current) || void 0 === ss || ss.cancel(), Xs.current = vs.current.animate(as ? ab : Pb, {
          duration: as ? 400 : 2200
        }), null === (Ms = ds.current) || void 0 === Ms || Ms.cancel(), !as && Fs.current && (ds.current = Fs.current.animate(function(ss) {
          const Ms = `0 calc(${Mb} + ${(1.4-1)*ss}px)`;
          return [{
            translate: "0 0",
            easing: "ease-out"
          }, {
            translate: Ms,
            offset: .12
          }, {
            translate: Ms,
            offset: .7,
            easing: "ease-in-out"
          }, {
            translate: "0 0"
          }]
        }(vs.current.offsetHeight), {
          duration: 2200
        }))
      }), [ps]), (0, as.useLayoutEffect)((() => () => {
        var ss, Ms;
        null === (ss = Xs.current) || void 0 === ss || ss.cancel(), null === (Ms = ds.current) || void 0 === Ms || Ms.cancel(), Os.n.set(null)
      }), []);
      const Hs = is && Qs;
      if ((0, as.useLayoutEffect)((() => {
          Os.n.set(Hs)
        }), [Hs]), !Ws) return null;
      let Ks = "outside" === Es.kind || cs ? null : Es;
      return !Ss || "plot" !== Es.kind && "tile" !== Es.kind ? Ss && Ks && (null === (Ms = os.current) || void 0 === Ms ? void 0 : Ms.key) === Ss.key && (Ks = os.current.address) : os.current = {
        key: Ss.key,
        address: Es
      }, (0, Us.jsxs)("div", {
        ref: Gs,
        className: "GreenvilleTopBar",
        style: null === Zs ? void 0 : {
          "--greenville-top-clearance": `${Zs}px`
        },
        children: [Ss && (0, Us.jsx)(bb, {
          title: Ss,
          tagRef: vs,
          job: cs || "hudJob" !== Ws.kind ? null : Ws,
          home: cs || "hudHome" !== Ws.kind ? null : Ws,
          sewers: cs
        }), Ks && (0, Us.jsx)(mY, {
          address: Ks,
          large: !Ss,
          rootRef: Fs
        })]
      })
    }

    function bb(ss) {
      let {
        title: Ms,
        tagRef: qs,
        job: Ps,
        home: as,
        sewers: Ys
      } = ss;
      return (0, Us.jsxs)("div", {
        ref: qs,
        className: Bs()("GreenvillePlaceTag", {
          Sewers: Ys
        }),
        role: "status",
        children: [null !== Ms.eyebrow && (0, Us.jsx)("span", {
          className: "GreenvillePlaceTagEyebrow",
          children: Ms.eyebrow
        }), (0, Us.jsx)("strong", {
          className: "GreenvillePlaceTagName",
          children: Ms.name
        }), Ps && (0, Us.jsx)(gb, {
          job: Ps
        }), as && (0, Us.jsx)(Fb, {
          home: as
        })]
      })
    }

    function gb(ss) {
      let {
        job: Ms
      } = ss;
      const {
        t: qs
      } = (0, ks.H)(), {
        level: Ps,
        expInto: as,
        expNeeded: Ys
      } = Ms, bs = 0 === Ys;
      return (0, Us.jsxs)("div", {
        className: "GreenvillePlaceTagRow",
        children: [(0, Us.jsx)("span", {
          className: "GreenvillePlaceTagJob",
          "aria-hidden": "true",
          children: (0, Us.jsx)(is.b, {
            itemName: nP[Ms.job],
            amount: 0
          })
        }), (0, Us.jsx)("span", {
          className: "GreenvillePlaceTagLevel",
          children: qs("greenvilleGame:levelShort", {
            level: Ps
          })
        }), (0, Us.jsx)("div", {
          className: "GreenvillePlaceTagBar",
          role: "progressbar",
          "aria-valuemin": 0,
          "aria-valuemax": 100,
          "aria-valuenow": bs ? 100 : Math.round(as / Ys * 100),
          children: (0, Us.jsx)("div", {
            className: "GreenvillePlaceTagBarFill",
            style: {
              transform: `scaleX(${bs?1:Math.min(1,as/Ys)})`
            }
          })
        }), !bs && (0, Us.jsxs)("span", {
          className: "GreenvillePlaceTagExp",
          children: [(0, qM.h)(as), "/", (0, qM.h)(Ys)]
        }), bs && (0, Us.jsx)("span", {
          className: "GreenvillePlaceTagMax",
          children: qs("greenvilleGame:levelMax")
        }), null !== Ms.status && (0, Us.jsx)(vb, {
          status: Ms.status
        })]
      })
    }

    function vb(ss) {
      let {
        status: Ms
      } = ss;
      const {
        t: qs
      } = (0, ks.H)();
      switch (Ms.kind) {
        case "hudTier":
          return (0, Us.jsxs)("span", {
            className: Bs()("GreenvillePlaceChip", {
              Locked: Ms.locked
            }),
            children: [Ms.locked && (0, Us.jsx)(UM.c, {
              name: "lock"
            }), qs(`greenvilleGame:${Ms.tierKey}`)]
          });
        case "hudBay":
          return (0, Us.jsxs)("span", {
            className: "GreenvillePlaceChip",
            children: [qs("greenvilleGame:demolitionBayObject", {
              material: qs(`greenvilleGame:${Ms.materialKey}`),
              object: qs(`greenvilleGame:${Ms.objectKey}`)
            }), (0, Us.jsx)("span", {
              className: "GreenvillePlaceChipBar",
              children: (0, Us.jsx)("span", {
                className: "GreenvillePlaceChipBarFill",
                style: {
                  transform: `scaleX(${Ms.percent/100})`
                }
              })
            })]
          });
        case "hudBayEmpty":
          return (0, Us.jsx)("span", {
            className: "GreenvillePlaceChip",
            children: qs("greenvilleGame:demolitionYardIncoming")
          });
        case "hudFarmTier":
          return (0, Us.jsx)("span", {
            className: "GreenvillePlaceChip Golden",
            children: qs("greenvilleGame:farmGoldenChance", {
              percent: Ms.goldenPercent
            })
          })
      }
    }

    function Fb(ss) {
      let {
        home: Ms
      } = ss;
      const {
        t: qs
      } = (0, ks.H)();
      return Ms.pvp || Ms.parkour || !Ms.visitorsAllowed ? (0, Us.jsxs)("div", {
        className: "GreenvillePlaceTagRow GreenvillePlaceTagChips",
        children: [Ms.pvp && (0, Us.jsx)("span", {
          className: "GreenvillePlaceChip Danger",
          children: qs("greenvilleGame:houseChipPvp")
        }), Ms.parkour && (0, Us.jsx)("span", {
          className: "GreenvillePlaceChip",
          children: qs("greenvilleGame:houseChipParkour")
        }), !Ms.visitorsAllowed && (0, Us.jsxs)("span", {
          className: "GreenvillePlaceChip Locked",
          children: [(0, Us.jsx)(UM.c, {
            name: "lock"
          }), qs("greenvilleGame:houseChipVisitorsOff")]
        })]
      }) : null
    }
    const zb = "greenvilleTutorialView",
      Xb = "target",
      db = "home",
      ob = BM.b + 1e4,
      Bb = {
        card: null,
        picker: null,
        homeMarker: !1
      };

    function Ob(ss) {
      return null === ss ? "" : "jobs" === ss.kind ? ss.kind : `${ss.owner}|${ss.lineKey}|${ss.action}`
    }
    class Jb {
      constructor(ss, Ms, qs, Ps, as) {
        this.markers = ss, this.ez = Ms, this.send = qs, this.celebrate = Ps, this.nav = as, this.view = Bb, this.tries = void 0, this.confirmedHouse = "", this.pressed = new Map, this.moveInTimer = null, this.go = () => {
          this.press({
            tutorialAction: "go",
            tutorialPlace: null
          })
        }, this.goTo = ss => {
          this.press({
            tutorialAction: "go",
            tutorialPlace: ss
          })
        }, this.skip = ss => {
          this.press({
            tutorialAction: "skip",
            tutorialOwner: ss
          })
        }, this.Jo = ss => {
          const Ms = this.view.picker;
          null === Ms || Ms.movingIn || ss === this.getLatestHouse() || (this.tries.push(ss), this.set({
            ...this.view,
            picker: {
              ...Ms,
              selected: this.getLatestHouse()
            }
          }))
        }, this.moveIn = () => {
          const ss = this.view.picker;
          null === ss || ss.movingIn || (this.send({
            tutorialAction: "movein"
          }), this.moveInTimer = setTimeout(this.onMoveInTimedOut, ob), this.set({
            ...this.view,
            picker: {
              ...ss,
              movingIn: !0
            }
          }))
        }, this.showLatestPick = () => {
          const ss = this.view.picker;
          null !== ss && this.set({
            ...this.view,
            picker: {
              ...ss,
              selected: this.getLatestHouse()
            }
          })
        }, this.onMoveInTimedOut = () => {
          this.moveInTimer = null;
          const ss = this.view.picker;
          null !== ss && void 0 !== ss && ss.movingIn && (console.warn("Greenville: the server never closed the house picker after Move in"), this.dropPickerPresses(), this.set({
            ...this.view,
            picker: {
              ...ss,
              selected: this.getLatestHouse(),
              movingIn: !1
            }
          }))
        }, this.tries = new JM(((ss, Ms) => {
          qs({
            tutorialAction: "try",
            tutorialHouse: ss,
            greenvilleHouseTryRequestId: Ms
          })
        }), this.showLatestPick)
      }
      getView() {
        return this.view
      }
      BX(ss) {
        switch (ss[0]) {
          case "tutCard": {
            const [, Ms, qs, Ps, as, Ys, bs, gs, vs] = ss;
            this.setCard({
              kind: "step",
              owner: Ms,
              lineKey: qs,
              byDevice: Ps,
              count: as,
              goal: Ys,
              action: bs,
              target: gs && {
                x: gs[0],
                y: gs[1],
                z: gs[2],
                labelKey: gs[3]
              },
              skippable: vs
            });
            break
          }
          case "tutJobs":
            this.setCard({
              kind: "jobs",
              places: ss[1]
            });
            break;
          case "tutHidden":
            this.setCard(null);
            break;
          case "tutPicker": {
            var Ms;
            const [, qs, Ps, as] = ss, Ys = this.view.picker;
            null !== as && this.tries.takeAnswer(as), this.confirmedHouse = Ps, this.set({
              ...this.view,
              picker: {
                houses: qs.map((ss => {
                  let [Ms, qs, Ps] = ss;
                  return {
                    schemName: Ms,
                    icon: qs,
                    titleKey: Ps
                  }
                })),
                selected: this.getLatestHouse(),
                movingIn: null !== (Ms = null === Ys || void 0 === Ys ? void 0 : Ys.movingIn) && void 0 !== Ms && Ms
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
            this.celebrate(ss[1], ss[2]);
            break;
          case "tutHomeMarker":
            this.set({
              ...this.view,
              homeMarker: ss[1]
            })
        }
      }
      getTarget() {
        const ss = this.view.card;
        return "step" === (null === ss || void 0 === ss ? void 0 : ss.kind) ? ss.target : null
      }
      getShownHome() {
        if (!this.view.homeMarker) return null;
        const ss = this.nav.getHomeGate(),
          Ms = this.getTarget();
        return null === ss || Ms && Math.hypot(Ms.x - ss[0], Ms.z - ss[1]) < 12 ? null : ss
      }
      frame(ss, Ms) {
        if (this.markers.setRender(ss), !this.markers.hasMarkers()) return;
        const qs = this.getTarget();
        qs && this.markers.update(Xb, qs.x, qs.y + 1, qs.z, Ms);
        const Ps = Ms && this.getShownHome();
        Ps && this.markers.update(db, Ps[0], 2, Ps[1], Ms)
      }
      dispose() {
        this.dropPickerPresses(), this.forgetPresses(), this.markers.dispose()
      }
      setCard(ss) {
        Ob(ss) !== Ob(this.view.card) && this.forgetPresses(), this.set({
          ...this.view,
          card: ss
        });
        const Ms = this.getTarget();
        this.nav.setGoal(Ms && {
          x: Ms.x,
          z: Ms.z
        })
      }
      set(ss) {
        this.view = ss, this.ez(ss)
      }
      press(ss) {
        const Ms = JSON.stringify(ss);
        this.pressed.has(Ms) || (this.pressed.set(Ms, setTimeout((() => {
          this.pressed.delete(Ms)
        }), 3e3)), this.send(ss))
      }
      forgetPresses() {
        for (const ss of this.pressed.values()) clearTimeout(ss);
        this.pressed.clear()
      }
      dropPickerPresses() {
        this.tries.clear(), null !== this.moveInTimer && (clearTimeout(this.moveInTimer), this.moveInTimer = null)
      }
      getLatestHouse() {
        var ss;
        return null !== (ss = this.tries.getPending().at(-1)) && void 0 !== ss ? ss : this.confirmedHouse
      }
    }
    const ib = "GreenvilleHousePickerTitle";

    function Db() {}

    function tb(ss) {
      let {
        controller: Ms
      } = ss;
      (0, ts.i)(zb, null);
      const qs = Ms.getView().picker;
      return (0, Us.jsx)(SM.b, {
        show: null !== qs,
        forcePointerUnlock: null !== qs,
        close: Db,
        globallyUniqueKey: "greenvilleHousePicker",
        escDoesExit: !1,
        closeOnPressBackground: !1,
        padBackCloses: !1,
        doGameplayStartStopOnShow: !0,
        cameraKeeper: !0,
        ignorePressesAsShown: !0,
        className: "GreenvilleHousePickerOverlay",
        children: null !== qs && (0, Us.jsx)(Gb, {
          picker: qs,
          controller: Ms
        })
      })
    }

    function Gb(ss) {
      let {
        picker: Ms,
        controller: qs
      } = ss;
      const {
        t: Ps
      } = (0, ks.H)();
      return (0, Us.jsxs)("section", {
        className: "GreenvilleHousePicker",
        role: "dialog",
        "aria-modal": "true",
        "aria-labelledby": ib,
        children: [(0, Us.jsx)("h2", {
          id: ib,
          className: "GreenvilleHousePickerTitle",
          children: Ps("greenvilleGame:tutPickerTitle")
        }), (0, Us.jsx)("div", {
          className: "GreenvilleHousePickerHouses",
          children: Ms.houses.map((ss => {
            let {
              schemName: as,
              icon: Ys,
              titleKey: bs
            } = ss;
            const gs = as === Ms.selected;
            return (0, Us.jsxs)("button", {
              type: "button",
              className: Bs()("GreenvilleHousePickerHouse", {
                Selected: gs
              }),
              "aria-pressed": gs,
              disabled: Ms.movingIn,
              "data-pad-default-focus": gs || void 0,
              onClick: () => {
                qs.Jo(as)
              },
              children: [(0, Us.jsx)("img", {
                src: `/textures/games/greenville/${Ys}`,
                alt: "",
                draggable: !1
              }), (0, Us.jsx)("span", {
                className: "GreenvilleHousePickerHouseName",
                children: Ps(`greenvilleGame:${bs}`)
              })]
            }, as)
          }))
        }), (0, Us.jsx)(QM.j, {
          className: "GreenvilleHousePickerMoveIn",
          loading: Ms.movingIn,
          onClick: qs.moveIn,
          children: Ps("greenvilleGame:tutPickerMoveIn")
        })]
      })
    }
    var Zb = qs(41548),
      Ub = qs(1985),
      Qb = qs(5515),
      Wb = qs(5499);

    function Eb(ss, Ms, qs, Ps, Ys) {
      const bs = Ys ? null : Ps,
        {
          isTouchScreen: gs
        } = (0, ns.p)(["isTouchScreen"]),
        vs = (0, Ds.c)(),
        Fs = (0, as.useRef)(1 / 0),
        zs = Ms => () => {
          performance.now() >= Fs.current && !(0, Ub.p)() && null === ss.getView().picker && Ms()
        },
        Xs = !gs && !vs && (null !== qs || null !== bs),
        ds = (0, Wb.e)("hudCard", Xs ? {
          yes: qs && zs(qs),
          no: bs && zs(bs)
        } : null);
      return (0, as.useLayoutEffect)((() => {
        Fs.current = ds ? performance.now() + Qb.t : 1 / 0
      }), [ds, Ms]), ds
    }

    function cb(ss) {
      let {
        keyCode: Ms
      } = ss;
      return (0, Us.jsx)(Is.e, {
        className: "GreenvilleTutorialCardKey",
        keyCode: Ms,
        padHidesKey: !0
      })
    }
    const Sb = {
        farm: "farming",
        lumberMill: "woodcutting",
        quarry: "mining",
        marketStreet: "market",
        demolitionYard: "demolition"
      },
      pb = new iP.c;

    function Hb() {
      const [ss, Ms] = (0, as.useState)(null);
      return (0, as.useLayoutEffect)((() => ss ? pb.claim(ss) : void 0), [ss]), (0, Us.jsx)("div", {
        ref: Ms,
        className: "GreenvilleTutorialCardSlot"
      })
    }

    function Kb(ss) {
      let {
        controller: Ms
      } = ss;
      (0, ts.i)(zb, null);
      const qs = (0, JP.p)(OP.g),
        Ps = (0, Os.q)("topCentre"),
        Ys = (0, iP.e)(pb),
        bs = qs ? Ys : Ps,
        [gs] = (0, as.useState)((() => {
          const ss = document.createElement("div");
          return ss.style.display = "contents", ss
        }));
      (0, as.useLayoutEffect)((() => {
        if (bs) return bs.append(gs), () => {
          gs.remove()
        }
      }), [bs, gs]);
      const vs = Ms.getView().card;
      return bs && (0, Ks.createPortal)((0, Us.jsxs)(Us.Fragment, {
        children: ["step" === (null === vs || void 0 === vs ? void 0 : vs.kind) && (0, Us.jsx)(nb, {
          card: vs,
          controller: Ms,
          wide: !qs
        }), "jobs" === (null === vs || void 0 === vs ? void 0 : vs.kind) && (0, Us.jsx)(Ib, {
          card: vs,
          controller: Ms,
          wide: !qs
        })]
      }), gs)
    }

    function nb(ss) {
      let {
        card: Ms,
        controller: qs,
        wide: Ps
      } = ss;
      const {
        t: as
      } = (0, ks.H)(), {
        isTouchScreen: Ys
      } = (0, ns.p)(["isTouchScreen"]), bs = as(`greenvilleGame:${Ms.lineKey}${Ms.byDevice&&Ys?"Touch":""}`, {
        count: (0, qM.h)(Ms.count),
        goal: (0, qM.h)(Ms.goal),
        target: Ms.target && as(Ms.target.labelKey)
      }), gs = Ms.goal > 0, vs = Ms.skippable ? () => {
        qs.skip(Ms.owner)
      } : null, Fs = xb(), zs = Eb(qs, Ob(Ms), "go" === Ms.action ? qs.go : null, vs, Fs.compact), Xs = "go" === Ms.action && (0, Us.jsxs)(QM.j, {
        className: "GreenvilleTutorialCardGo",
        touchPressOn: "pointerup",
        onClick: qs.go,
        children: [as("greenvilleGame:tutGo"), zs && (0, Us.jsx)(cb, {
          keyCode: "KeyY"
        })]
      });
      return (0, Us.jsx)(Lb, {
        wide: Ps,
        fold: Fs,
        heading: (0, Us.jsxs)(Us.Fragment, {
          children: [(0, Us.jsx)("span", {
            className: "GreenvilleTutorialCardLine",
            children: bs
          }), gs && (0, Us.jsxs)("span", {
            className: "GreenvilleTutorialCardCount",
            children: [(0, qM.h)(Math.min(Ms.count, Ms.goal)), "/", (0, qM.h)(Ms.goal)]
          })]
        }),
        compactAction: Xs,
        body: gs && (0, Us.jsx)("div", {
          className: "GreenvilleTutorialCardBar",
          "aria-hidden": "true",
          children: (0, Us.jsx)("span", {
            style: {
              width: `${Math.min(100,100*Ms.count/Ms.goal)}%`
            }
          })
        }),
        actions: (Xs || vs) && (0, Us.jsxs)(Us.Fragment, {
          children: [Xs, vs && (0, Us.jsx)(kb, {
            owner: Ms.owner,
            skip: vs,
            showKey: zs
          })]
        })
      })
    }

    function Ib(ss) {
      let {
        card: Ms,
        controller: qs,
        wide: Ps
      } = ss;
      const {
        t: as
      } = (0, ks.H)(), Ys = () => {
        qs.skip("guide")
      }, bs = xb(), gs = Eb(qs, Ob(Ms), null, Ys, bs.compact);
      return (0, Us.jsx)(Lb, {
        wide: Ps,
        fold: bs,
        jobs: !0,
        heading: (0, Us.jsx)("span", {
          className: "GreenvilleTutorialCardLine",
          children: as("greenvilleGame:tutJobsTitle")
        }),
        body: (0, Us.jsx)("ul", {
          className: "GreenvilleTutorialCardJobs",
          children: Ms.places.map((ss => (0, Us.jsxs)("li", {
            className: "GreenvilleTutorialCardJob",
            children: [(0, Us.jsx)("span", {
              className: "GreenvilleTutorialCardJobIcon",
              "aria-hidden": "true",
              children: (0, Us.jsx)(is.b, {
                itemName: nP[Sb[ss]],
                amount: 0
              })
            }), (0, Us.jsx)("span", {
              className: "GreenvilleTutorialCardJobName",
              children: kP(as, ss)
            }), (0, Us.jsx)(QM.j, {
              className: "GreenvilleTutorialCardGo",
              touchPressOn: "pointerup",
              onClick: () => {
                qs.goTo(ss)
              },
              children: as("greenvilleGame:tutGo")
            })]
          }, ss)))
        }),
        actions: (0, Us.jsx)(kb, {
          owner: "guide",
          skip: Ys,
          showKey: gs
        })
      })
    }

    function kb(ss) {
      let {
        owner: Ms,
        skip: qs,
        showKey: Ps
      } = ss;
      const {
        t: as
      } = (0, ks.H)();
      return (0, Us.jsxs)(QM.d, {
        className: "GreenvilleTutorialCardSkip",
        touchPressOn: "pointerup",
        onClick: qs,
        children: [as("guide" === Ms ? "greenvilleGame:tutSkip" : "greenvilleGame:tutKnowThis"), Ps && (0, Us.jsx)(cb, {
          keyCode: "KeyX"
        })]
      })
    }

    function xb() {
      const ss = (0, Zb.g)(),
        [Ms, qs] = (0, as.useState)(!1);
      return {
        phone: ss,
        expanded: Ms,
        setExpanded: qs,
        compact: ss && !Ms
      }
    }

    function Lb(ss) {
      let {
        wide: Ms,
        fold: {
          phone: qs,
          expanded: Ps,
          setExpanded: as,
          compact: Ys
        },
        jobs: bs = !1,
        heading: gs,
        compactAction: vs,
        body: Fs,
        actions: zs
      } = ss;
      return (0, Us.jsxs)("div", {
        className: Bs()("GreenvilleTrackerCard GreenvilleTutorialCard", {
          Wide: Ms,
          Jobs: bs,
          Compact: Ys
        }),
        children: [(0, Us.jsxs)("div", {
          className: "GreenvilleTutorialCardMain",
          children: [(0, Us.jsxs)("div", {
            className: "GreenvilleTutorialCardHead",
            children: [qs && (0, Us.jsxs)("button", {
              type: "button",
              className: "GreenvilleTutorialCardToggle",
              "aria-expanded": Ps,
              ...(0, QY.h)((() => {
                as(!Ps)
              }), "pointerup"),
              children: [gs, (0, Us.jsx)("span", {
                className: "GreenvilleTutorialCardChevron",
                "aria-hidden": "true",
                children: Ps ? "\u25b4" : "\u25be"
              })]
            }), !qs && gs, Ys && vs]
          }), !Ys && Fs]
        }), !Ys && zs && (0, Us.jsx)("div", {
          className: "GreenvilleTutorialCardActions",
          children: zs
        })]
      })
    }

    function Tb(ss) {
      let {
        controller: Ms
      } = ss;
      (0, ts.i)(zb, null), (0, ts.i)(ja, null);
      const {
        isTouchScreen: qs
      } = (0, ns.p)(["isTouchScreen"]), {
        t: Ps
      } = (0, ks.H)(), as = Ms.getTarget(), Ys = Ms.getShownHome();
      return null === as && null === Ys ? null : (0, Us.jsxs)("div", {
        className: "GreenvilleMarketWaypoints",
        children: [null !== as && (0, Us.jsx)(Ja, {
          bind: Ms.markers.bindMarker(Xb),
          look: "house",
          label: Ps(as.labelKey),
          extra: qs && (0, Us.jsx)(UM.c, {
            name: "hand-back-point-up",
            className: "SmallTextBold TouchTutorialIcon GreenvilleTutorialHand"
          }),
          children: (0, Us.jsx)(UM.c, {
            name: "flag"
          })
        }), null !== Ys && (0, Us.jsx)(Ja, {
          bind: Ms.markers.bindMarker(db),
          look: "house",
          label: Ps("greenvilleGame:tutMarkHome"),
          children: (0, Us.jsx)(UM.c, {
            name: "house"
          })
        })]
      })
    }
    var lb = qs(42702),
      Ab = qs(42708);
    class fb {
      constructor(ss, Ms, qs) {
        this.api = ss, this.localPlayerId = Ms, this.muffle = qs, this.flash = document.createElement("div"), this.flashAnimation = null, this.thunders = new Set, this.flash.className = "GreenvilleLightningFlash", document.body.append(this.flash), ss.preloadSounds(["thunderRain"])
      }
      strike(ss, Ms, qs) {
        const Ps = this.api.getCameraPosition(),
          as = Math.hypot(Ps[0] - ss, Ps[2] - Ms);
        if (as > 160) return;
        if ("underground" !== this.muffle()) {
          var Ys;
          const ss = .55 * (1 - .6 * as / 160) * (qs ? .35 : 1);
          null === (Ys = this.flashAnimation) || void 0 === Ys || Ys.cancel(), this.flashAnimation = this.flash.animate([{
            opacity: 0
          }, {
            opacity: ss,
            offset: .2
          }, {
            opacity: 0
          }], {
            duration: 450,
            easing: "ease-out"
          })
        }
        const bs = setTimeout((() => {
          this.thunders.delete(bs), this.api.playSound(this.localPlayerId, "thunderRain", .7 * (1 - as / 160), .9 + .2 * Math.random()).setMuffle(this.muffle())
        }), as / 60 * 1e3);
        this.thunders.add(bs)
      }
      dispose() {
        var ss;
        null === (ss = this.flashAnimation) || void 0 === ss || ss.cancel(), this.flash.remove();
        for (const Ms of this.thunders) clearTimeout(Ms);
        this.thunders.clear()
      }
    }
    const Rb = {
        rain: {
          style: Ab.e,
          rate: .6
        },
        storm: {
          style: Ab.e,
          rate: 1
        },
        snow: {
          style: {
            ...Ab.h,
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
      yb = "greenvilleWeatherView";
    class Cb {
      constructor(ss, Ms, qs) {
        this.api = ss, this.localPlayerId = Ms, this.name = qs, this.sound = null, ss.preloadSounds([qs])
      }
      set(ss, Ms) {
        0 === ss ? this.stop() : this.sound ? this.sound.setRelativeVolume(ss).setMuffle(Ms) : this.sound = this.api.playSound(this.localPlayerId, this.name, ss, 1, void 0, !0).setMuffle(Ms)
      }
      stop() {
        var ss;
        null === (ss = this.sound) || void 0 === ss || ss.stop(), this.sound = null
      }
    }
    class eb {
      constructor(ss, Ms, qs) {
        this.api = ss, this.localPlayerId = Ms, this.publishWeather = qs, this.weather = "clear", this.shown = "clear", this.strength = 0, this.lastMs = 0, this.precipitation = null, this.rain = void 0, this.roofPatter = void 0, this.inSewers = !1, this.inCabin = !1, this.lightning = void 0, this.lightning = new fb(ss, Ms, (() => this.muffle())), this.rain = new Cb(ss, Ms, "rainLoop"), this.roofPatter = new Cb(ss, Ms, "rainOnRoofLoop"), ss.prepareSoundMuffle("underground")
      }
      BX(ss) {
        if ("weather" === ss[0]) this.weather = ss[1], this.publishWeather(this.weather);
        else if ("lightning" === ss[0]) {
          var Ms, qs;
          this.lightning.strike(ss[1], ss[2], null !== (Ms = null === (qs = this.precipitation) || void 0 === qs ? void 0 : qs.isRoofed()) && void 0 !== Ms && Ms)
        } else this.inCabin = ss[1]
      }
      getWeather() {
        return this.weather
      }
      frame(ss, Ms) {
        this.inSewers = Ms;
        const qs = performance.now(),
          Ps = 0 === this.lastMs ? 0 : Math.min(qs - this.lastMs, 250);
        if (this.lastMs = qs, this.shown !== this.weather && 0 === this.strength) {
          var as, Ys;
          this.shown = this.weather;
          const ss = null === (as = Rb[this.shown]) || void 0 === as ? void 0 : as.style;
          var bs;
          if (ss && ss !== (null === (Ys = this.precipitation) || void 0 === Ys ? void 0 : Ys.style)) null === (bs = this.precipitation) || void 0 === bs || bs.dispose(), this.precipitation = new lb.b(this.api, ss)
        }
        const gs = this.shown === this.weather && "clear" !== this.shown ? 1 : 0;
        this.strength = gs > this.strength ? Math.min(gs, this.strength + Ps / 2e4) : Math.max(gs, this.strength - Ps / 2e4);
        const vs = Rb[this.shown];
        vs && this.precipitation.onAfterRender(ss, this.strength * vs.rate);
        const Fs = (null === vs || void 0 === vs ? void 0 : vs.style) === Ab.e ? this.strength * vs.rate : 0;
        this.rain.set(.35 * Fs, this.muffle()), this.roofPatter.set("cabin" === this.muffle() ? .4 * Fs : 0, null)
      }
      dispose() {
        var ss;
        null === (ss = this.precipitation) || void 0 === ss || ss.dispose(), this.precipitation = null, this.rain.stop(), this.roofPatter.stop(), this.lightning.dispose()
      }
      muffle() {
        return this.inSewers ? "underground" : this.inCabin ? "cabin" : null
      }
    }
    const hb = {
        farmGold: 1,
        oreGold: 1,
        deliveryGold: 1,
        regrowTimeScale: 1,
        smugglerPrice: 1
      },
      Nb = {
        clear: hb,
        rain: {
          ...hb,
          farmGold: 1.2,
          regrowTimeScale: .6
        },
        storm: {
          ...hb,
          deliveryGold: 1.5
        },
        snow: {
          ...hb,
          oreGold: 1.3,
          deliveryGold: 1.3,
          regrowTimeScale: 1.4
        },
        fog: {
          ...hb,
          smugglerPrice: .75
        }
      },
      ub = {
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

    function Vb(ss) {
      let {
        controller: Ms
      } = ss;
      (0, ts.i)(yb, null);
      const {
        t: qs
      } = (0, ks.H)(), Ps = Ms ? Ms.getWeather() : "clear";
      if ("clear" === Ps) return null;
      const {
        modifier: as,
        icon: Ys,
        nameKey: bs,
        perkKey: gs,
        perk: vs
      } = ub[Ps], Fs = qs(gs, {
        percent: Math.round(100 * Math.abs(Nb[Ps][vs] - 1))
      });
      return (0, Us.jsx)(Os.g, {
        placement: "statBars",
        children: (0, Us.jsxs)("div", {
          className: Bs()("GreenvilleWeatherChip", as),
          role: "img",
          "aria-label": `${qs(bs)}: ${Fs}`,
          children: [(0, Us.jsx)(UM.c, {
            name: Ys,
            className: "GreenvilleWeatherChipIcon"
          }), (0, Us.jsx)("span", {
            className: "GreenvilleWeatherChipPerk",
            children: Fs
          })]
        })
      })
    }
    const wb = function(ss, Ms, qs, Ps) {
      let zs, {
        localPlayerId: os
      } = Ps;
      const Bs = new RP((ss => {
          Ys.l.ez(fP, ss)
        })),
        Os = new ds((ss => {
          Ys.l.ez(Xs, ss)
        }), Bs.holdFor),
        is = {
          onGain: () => {
            zs.playSound(os, "rpgHandleCoins1", .5, .9 + .3 * Math.random())
          },
          onCoinLanded: (ss, Ms) => {
            zs.playSound(os, "pickUp", .3, 1 + .5 * ss / Math.max(1, Ms - 1))
          }
        },
        Ds = [],
        ts = {
          open: ss => {
            for (const Ms of Ds) Ms !== ss && Ms.onMenuClosed();
            (0, vs.A)()
          },
          close: vs.n,
          dismiss: vs.o
        },
        Gs = new Uq((ss => {
          Ys.l.ez(Gq, ss)
        }), ts, ((ss, Ms) => {
          zs.sendMessageToServer("greenvilleOreSell", {
            oreSellItem: ss,
            greenvilleOreSellRequestId: Ms
          })
        })),
        Zs = new ZM((ss => {
          Ys.l.ez(tM, ss)
        }), ts, ((ss, Ms) => {
          zs.sendMessageToServer("greenvilleDemolitionPick", {
            demolitionIndex: ss,
            greenvilleDemolitionPickRequestId: Ms
          })
        })),
        Us = new CM((ss => {
          Ys.l.ez(RM, ss)
        }), ts, ((ss, Ms) => {
          zs.sendMessageToServer("greenvilleGaragePick", {
            garageCar: ss,
            greenvilleGaragePickRequestId: Ms
          })
        })),
        Qs = new jP((ss => {
          Ys.l.ez(VP, ss)
        })),
        Ws = new dP((ss => {
          Ys.l.ez(zP, ss)
        }), (ss => {
          Ys.l.ez(XP, ss)
        })),
        Es = new MY(function(ss) {
          return "profIsland" === ss ? pY : SY
        }(qs), (ss => {
          Ys.l.ez(ra, ss)
        }), (ss => {
          Ys.l.ez(ja, ss)
        }), (ss => {
          Ys.l.ez(ma, ss)
        })),
        cs = new Ua((ss => {
          Ys.l.ez(Ga, ss)
        }), ts, Es);
      let Ss = null,
        ps = null,
        Hs = null,
        Ks = null;
      const ns = new sq((ss => {
          Ys.l.ez(jM, ss)
        }), (ss => {
          Ys.l.ez(mM, ss)
        }), ts, (ss => {
          zs.sendMessageToServer("greenvilleLumberAction", ss)
        })),
        Is = new yq((ss => {
          Ys.l.ez(Aq, ss)
        }), (ss => {
          Ys.l.ez(fq, ss)
        }), ts, (ss => {
          zs.sendMessageToServer("greenvilleFarmAction", ss)
        })),
        ks = new lY((ss => {
          Ys.l.ez(LY, ss)
        }), ts, ((ss, Ms, qs) => {
          zs.sendMessageToServer("greenvilleSmuggle", {
            smugglerDay: ss,
            smugglerSlot: Ms,
            greenvilleSmuggleRequestId: qs
          })
        }), (() => {
          (0, bs.e)(zs, os)
        }));
      Ds.push(Gs, Zs, Us, ns, Is, ks, cs);
      let xs = null,
        Ls = null,
        Ts = null;
      return {
        onCreate: ss => {
          zs = ss, Es.start(ss), Ss = new ta(Qs), ps = new Xa(ss, Qs), Ks = qs ? null : new eb(ss, os, (ss => {
            Ys.l.ez(yb, ss)
          })), Hs = new Jb(new Fs.b(Da, "greenvilleGame:marketDistance"), (ss => {
            Ys.l.ez(zb, ss)
          }), (Ms => {
            ss.sendMessageToServer("greenvilleTutorialAction", Ms)
          }), Bs.celebrate, Es), xs = (0, vs.L)((0, as.createElement)(as.Fragment, null, (0, as.createElement)(Yb, {
            controller: Ws,
            nav: Es
          }), (0, as.createElement)(rs, {
            controller: Os
          }), (0, as.createElement)(hP, {
            controller: Bs
          }), (0, as.createElement)(Ba, {
            market: Qs,
            markers: Ss
          }), (0, as.createElement)(Tb, {
            controller: Hs
          }), (0, as.createElement)(tb, {
            controller: Hs
          }), (0, as.createElement)(Ma, {
            controller: Qs
          }), (0, as.createElement)(Kb, {
            controller: Hs
          }), (0, as.createElement)(nY, {
            controller: Ws
          }), (0, as.createElement)(Vb, {
            controller: Ks
          }), (0, as.createElement)(xP, {
            controller: Ws
          }, (0, as.createElement)(Hb), (0, as.createElement)(WY, {
            controller: Es,
            onOpen: cs.open
          }), (0, as.createElement)(XM, {
            sounds: is
          }), (0, as.createElement)(FP, {
            controller: Is
          }), (0, as.createElement)(Pa, {
            controller: Qs
          }), (0, as.createElement)(tq, {
            controller: ns
          })), (0, as.createElement)(kY, {
            controller: Ws
          })), {
            content: (0, as.createElement)(as.Fragment, null, (0, as.createElement)(cq, {
              controller: Gs
            }), (0, as.createElement)(fM, {
              controller: Zs
            }), (0, as.createElement)(NM, {
              controller: Us
            }), (0, as.createElement)(Dq, {
              controller: ns
            }), (0, as.createElement)(gP, {
              controller: Is
            }), (0, as.createElement)(uY, {
              controller: ks
            }), (0, as.createElement)(ZY, {
              controller: cs,
              nav: Es
            })),
            onClose: () => {
              for (const ss of Ds) ss.onMenuClosed()
            }
          }), Ls = (0, vs.I)(cs.open), Ts = (0, gs.u)({
            id: "greenvilleMap",
            labelKey: "greenvilleGame:map",
            icon: {
              kind: "item",
              name: "Compass"
            },
            panel: !0,
            onClick: cs.open
          })
        },
        onClose: () => {
          var ss;
          xs(), Ls(), Ts(), Es.dispose(), Bs.dispose(), Os.dispose(), Gs.dropPresses(), Zs.dropPresses(), Us.dropPresses(), Ss.waypoints.dispose(), ps.dispose(), ns.dropPresses(), Is.dropPresses(), Hs.dispose(), ks.dropPresses(), null === (ss = Ks) || void 0 === ss || ss.dispose()
        },
        onAfterRender: (ss, Ms) => {
          var qs;
          const Ps = zs.getPositionView(os);
          Ss.frame(Ms, Ps), ps.frame(), Hs.frame(Ms, Ps), Es.frame(Ms, Ps, zs.isLocalPlayerInVehicle()), null === (qs = Ks) || void 0 === qs || qs.frame(Ms.cameraPosition, Es.isInSewers())
        },
        onReceivedMessageFromServer: (ss, Ms) => {
          "greenvilleBackpack" === ss ? Os.BX(Ms) : "greenvilleOreBuyer" === ss ? Gs.BX(Ms) : "greenvilleLumberMill" === ss ? ns.BX(Ms) : "greenvilleDemolition" === ss ? Zs.BX(Ms) : "greenvilleGarage" === ss ? Us.BX(Ms) : "greenvilleFarmBoard" === ss ? Is.BX(Ms) : "greenvilleSmuggler" === ss ? ks.BX(Ms) : "greenvilleMarket" === ss ? Qs.BX(Ms) : "greenvilleHud" === ss ? Ws.BX(Ms) : "greenvilleLevelUp" === ss ? Bs.BX(Ms) : "greenvillePlots" === ss ? Es.BX(Ms) : "greenvilleMapMarkers" === ss ? Es.receiveMarkers(Ms) : "greenvilleTutorial" === ss ? Hs.BX(Ms) : "greenvilleWeather" === ss && Ks.BX(Ms)
        }
      }
    }
  },
  42266: (ss, Ms, qs) => {
    qs.d(Ms, {
      b: () => Ps,
      c: () => Ys
    });
    const Ps = 1 / .6,
      as = {
        kind: "smokePuff"
      };
    class Ys {
      constructor(ss, Ms, qs) {
        this.style = ss, this.capacity = Ms, this.half = qs, this.particles = null, this.lastFrame = -1
      }
      emit(ss, Ms, qs) {
        let Ys = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.style.count;
        return qs !== this.lastFrame && (this.lastFrame = qs, this.particles || (this.particles = ss.createParticles(function(ss, Ms) {
          const [
            [qs, Ys, bs],
            [gs, vs, Fs]
          ] = ss.colours;
          return {
            texture: ss.soft ? as : "square_particle",
            capacity: Ms,
            minLifeTime: ss.life[0] / Ps,
            maxLifeTime: ss.life[1] / Ps,
            minEmitPower: ss.power[0] * Ps,
            maxEmitPower: ss.power[1] * Ps,
            minSize: ss.size[0],
            maxSize: ss.size[1],
            emitRate: 0,
            gravity: [0, ss.lift * Ps * Ps, 0],
            dir1: [-ss.spread, 1, -ss.spread],
            dir2: [ss.spread, 1, ss.spread],
            colorGradients: [{
              timeFraction: 0,
              minColor: [qs, Ys, bs, ss.alpha],
              maxColor: [gs, vs, Fs, ss.alpha]
            }, {
              timeFraction: 1,
              minColor: [qs, Ys, bs, 0],
              maxColor: [gs, vs, Fs, 0]
            }],
            blendMode: ss.blendMode
          }
        }(this.style, this.capacity), {
          pos: Ms,
          half: this.half
        })), this.particles.moveTo(Ms, this.half), this.particles.emit(Ys), !0)
      }
      dispose() {
        var ss;
        null === (ss = this.particles) || void 0 === ss || ss.stop(), this.particles = null
      }
    }
  },
  42702: (ss, Ms, qs) => {
    qs.d(Ms, {
      b: () => as
    });
    var Ps = qs(90);
    class as {
      constructor(ss, Ms) {
        this.api = ss, this.style = Ms, this.tier = void 0, this.boxHalfExtents = void 0, this.system = null, this.at = [0, 0, 0], this.last = [0, 0, 0], this.budget = 0, this.lastMs = 0, this.roofed = !1, this.nextRoofCheckMs = 0, this.tier = (0, Ps.isMobile)() ? Ms.touch : Ms.desktop;
        const {
          half: qs,
          low: as,
          high: Ys
        } = Ms.box;
        this.boxHalfExtents = [qs, (Ys - as) / 2, qs]
      }
      onAfterRender(ss) {
        let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        const qs = performance.now(),
          Ps = 0 === this.lastMs ? 0 : Math.min(qs - this.lastMs, 250) / 1e3;
        this.lastMs = qs;
        const {
          half: as,
          low: Ys,
          high: bs
        } = this.style.box, gs = Math.hypot(ss[0] - this.last[0], ss[1] - this.last[1], ss[2] - this.last[2]) > as;
        if (this.last[0] = ss[0], this.last[1] = ss[1], this.last[2] = ss[2], gs && this.dispose(), (gs || qs >= this.nextRoofCheckMs) && (this.nextRoofCheckMs = qs + 250, this.roofed = this.hasRoof(ss)), !this.api.particlesEnabled()) return void this.dispose();
        const vs = this.tier.perS * Ms;
        if (this.roofed || vs <= 0) return void(this.budget = 0);
        const Fs = this.at;
        let zs;
        Fs[0] = ss[0], Fs[1] = ss[1] + (Ys + bs) / 2, Fs[2] = ss[2], this.system ? (this.budget = Math.min(this.budget + vs * Ps, vs / 4), zs = Math.floor(this.budget), this.budget -= zs) : (this.system = this.api.createParticles({
          ...this.style.particles,
          capacity: this.tier.capacity,
          emitRate: 0
        }, {
          pos: Fs,
          half: this.boxHalfExtents
        }), zs = this.style.prefill ? Math.floor(this.tier.capacity / 2) : 0), zs > 0 && (this.system.moveTo(Fs, this.boxHalfExtents), this.system.emit(zs))
      }
      isRoofed() {
        return this.roofed
      }
      dispose() {
        var ss;
        null === (ss = this.system) || void 0 === ss || ss.dispose(), this.system = null
      }
      hasRoof(ss) {
        let [Ms, qs, Ps] = ss;
        const as = Math.floor(Ms),
          Ys = Math.floor(Ps);
        let bs = 0;
        for (let gs = Math.floor(qs) + 1; gs <= Math.floor(qs) + this.style.box.high; gs++)
          if (bs = this.api.isSolidToPlayerBlockId(this.api.getBlockId(as, gs, Ys)) ? bs + 1 : 0, bs >= this.style.roofThickness) return !0;
        return !1
      }
    }
  },
  42670: (ss, Ms, qs) => {
    function Ps(ss) {
      return document.querySelector(`.HotBar [data-inven-idx="${ss}"]`)
    }
    qs.d(Ms, {
      e: () => Ps
    })
  },
  42708: (ss, Ms, qs) => {
    qs.d(Ms, {
      e: () => Xs,
      h: () => vs
    });
    var Ps = qs(3373),
      as = qs(42266);

    function Ys(ss, Ms, qs, Ps) {
      let [as, Ys, bs] = ss;
      return [{
        timeFraction: 0,
        minColor: [as, Ys, bs, 0]
      }, {
        timeFraction: qs,
        minColor: [as, Ys, bs, Ms]
      }, {
        timeFraction: Ps,
        minColor: [as, Ys, bs, Ms]
      }, {
        timeFraction: 1,
        minColor: [as, Ys, bs, 0]
      }]
    }
    const bs = [8, 12],
      gs = .3,
      vs = {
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
          minLifeTime: bs[0] / as.b,
          maxLifeTime: bs[1] / as.b,
          minEmitPower: 1.1 * as.b * .8,
          maxEmitPower: 1.1 * as.b * 1.2,
          minSize: .05,
          maxSize: .13,
          gravity: [0, 0, 0],
          dir1: [-.3, -1, -.3],
          dir2: [gs, -1, gs],
          colorGradients: Ys([245, 250, 255], .9, .12, .85),
          blendMode: Ps.c.Standard
        },
        prefill: !0,
        roofThickness: 4
      },
      Fs = [.9, 1.2],
      zs = [.04, .1],
      Xs = {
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
          minLifeTime: Fs[0] / as.b,
          maxLifeTime: Fs[1] / as.b,
          minEmitPower: 14 * as.b * .9,
          maxEmitPower: 14 * as.b * 1.1,
          minSize: .04,
          maxSize: .07,
          gravity: [0, 0, 0],
          dir1: [zs[0], -1, zs[0]],
          dir2: [zs[1], -1, zs[1]],
          colorGradients: Ys([190, 210, 235], .6, .08, .9),
          blendMode: Ps.c.Standard
        },
        prefill: !1,
        roofThickness: 1
      }
  },
  42681: (ss, Ms, qs) => {
    qs.d(Ms, {
      d: () => gs,
      e: () => bs
    });
    var Ps = qs(11282);
    const as = {
        Water: [63, 118, 228],
        Lava: [232, 110, 30]
      },
      Ys = [150, 150, 150],
      bs = -2147483648;
    class gs {
      constructor(ss) {
        this.averages = ss, this.byId = new Map
      }
      get(ss) {
        var Ms, qs, bs, gs, vs;
        const Fs = this.byId.get(ss);
        if (void 0 !== Fs) return Fs;
        const zs = null !== (Ms = null === (qs = Ps.i[ss]) || void 0 === qs ? void 0 : qs.name) && void 0 !== Ms ? Ms : "",
          Xs = zs.split("|")[0],
          ds = null !== (bs = this.averages[zs]) && void 0 !== bs ? bs : this.averages[Xs],
          os = null !== (gs = null !== (vs = null === ds || void 0 === ds ? void 0 : ds[0]) && void 0 !== vs ? vs : as[Xs]) && void 0 !== gs ? gs : 0 === (null === ds || void 0 === ds ? void 0 : ds.length) ? null : Ys;
        return this.byId.set(ss, os), os
      }
      getDrawnIds() {
        const ss = new Uint8Array(65536);
        for (let Ms = 1; Ms < 65536; Ms++) void 0 !== Ps.i[Ms] && null !== this.get(Ms) && (ss[Ms] = 1);
        return ss
      }
      drawPixel(ss, Ms, qs, Ps, as, Ys) {
        const gs = function(ss, Ms, qs) {
            const Ps = ss - Ms + (ss - qs);
            return Math.max(.65, Math.min(1.2, .97 + .055 * Ps))
          }(Ps, as === bs ? Ps : as, Ys === bs ? Ps : Ys),
          vs = this.get(qs);
        ss[Ms] = vs[0] * gs, ss[Ms + 1] = vs[1] * gs, ss[Ms + 2] = vs[2] * gs, ss[Ms + 3] = 255
      }
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);